-- Live Session schema for AI Empowerment 2.0
-- Run this once in the Supabase SQL Editor.
-- Safe to re-run: objects are created only if missing where practical.

create extension if not exists pgcrypto;

do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'anon') then
    create role anon nologin;
  end if;
  if not exists (select 1 from pg_roles where rolname = 'authenticated') then
    create role authenticated nologin;
  end if;
end $$;

create table if not exists public.live_sessions (
  id uuid primary key default gen_random_uuid(),
  join_code text not null unique,
  track text not null check (track in ('a', 'b', 'mix')),
  module_id integer,
  status text not null default 'lobby' check (status in ('lobby', 'live', 'ended')),
  locked boolean not null default false,
  reveal_answer boolean not null default false,
  current_question_id uuid,
  created_at timestamptz not null default now(),
  expires_at timestamptz not null default (now() + interval '24 hours')
);

create table if not exists public.live_session_secrets (
  session_id uuid primary key references public.live_sessions(id) on delete cascade,
  host_token_hash text not null
);

create table if not exists public.live_participants (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.live_sessions(id) on delete cascade,
  display_name text not null,
  score integer not null default 0,
  joined_at timestamptz not null default now(),
  unique (session_id, display_name)
);

create table if not exists public.live_participant_secrets (
  participant_id uuid primary key references public.live_participants(id) on delete cascade,
  token_hash text not null
);

create table if not exists public.live_questions (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.live_sessions(id) on delete cascade,
  bank_id text not null,
  position integer not null,
  qtype text not null check (qtype in ('mcq', 'tf', 'scenario', 'poll', 'open')),
  prompt text not null,
  options jsonb,
  correct_index integer,
  explain text,
  model_answer text,
  checklist jsonb,
  time_limit_sec integer not null default 30,
  points integer not null default 500,
  status text not null default 'queued' check (status in ('queued', 'active', 'closed')),
  pushed_at timestamptz,
  unique (session_id, bank_id)
);

create table if not exists public.live_answers (
  id uuid primary key default gen_random_uuid(),
  session_id uuid not null references public.live_sessions(id) on delete cascade,
  question_id uuid not null references public.live_questions(id) on delete cascade,
  participant_id uuid not null references public.live_participants(id) on delete cascade,
  answer_index integer,
  answer_text text,
  is_correct boolean,
  points integer not null default 0,
  answered_at timestamptz not null default now(),
  unique (question_id, participant_id)
);

create index if not exists live_sessions_code_idx on public.live_sessions (join_code);
create index if not exists live_sessions_expires_idx on public.live_sessions (expires_at);
create index if not exists live_participants_session_idx on public.live_participants (session_id);
create index if not exists live_questions_session_idx on public.live_questions (session_id, position);
create index if not exists live_answers_session_idx on public.live_answers (session_id, question_id);
create index if not exists live_answers_participant_idx on public.live_answers (participant_id);

alter table public.live_sessions enable row level security;
alter table public.live_session_secrets enable row level security;
alter table public.live_participants enable row level security;
alter table public.live_participant_secrets enable row level security;
alter table public.live_questions enable row level security;
alter table public.live_answers enable row level security;

alter table public.live_sessions force row level security;
alter table public.live_session_secrets force row level security;
alter table public.live_participants force row level security;
alter table public.live_participant_secrets force row level security;
alter table public.live_questions force row level security;
alter table public.live_answers force row level security;

create or replace function public.live_hash(p_token text)
returns text
language sql
immutable
as $$
  select encode(digest(coalesce(p_token, ''), 'sha256'), 'hex');
$$;

create or replace function public.live_new_code()
returns text
language plpgsql
as $$
declare
  alphabet text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
  i integer;
begin
  loop
    code := '';
    for i in 1..6 loop
      code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.live_sessions s where s.join_code = code and s.expires_at > now());
  end loop;
  return code;
end;
$$;

create or replace function public.live_cleanup_expired()
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  delete from public.live_sessions where expires_at <= now();
  get diagnostics n = row_count;
  return n;
end;
$$;

create or replace function public.live_is_host(p_session uuid, p_token text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.live_session_secrets sec
    join public.live_sessions s on s.id = sec.session_id
    where sec.session_id = p_session
      and sec.host_token_hash = public.live_hash(p_token)
      and s.expires_at > now()
  );
$$;

create or replace function public.live_participant_id(p_session uuid, p_token text)
returns uuid
language sql
stable
security definer
set search_path = public
as $$
  select p.id
  from public.live_participants p
  join public.live_participant_secrets sec on sec.participant_id = p.id
  join public.live_sessions s on s.id = p.session_id
  where p.session_id = p_session
    and sec.token_hash = public.live_hash(p_token)
    and s.expires_at > now()
  limit 1;
$$;

create or replace function public.live_create_session(p_track text, p_module integer, p_questions jsonb)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  sid uuid;
  code text;
  token text;
  item jsonb;
  pos integer := 0;
begin
  perform public.live_cleanup_expired();
  if p_track not in ('a', 'b', 'mix') then
    raise exception 'Invalid track';
  end if;
  if p_questions is null or jsonb_typeof(p_questions) <> 'array' or jsonb_array_length(p_questions) < 1 then
    raise exception 'Pick at least one question';
  end if;
  code := public.live_new_code();
  token := encode(gen_random_bytes(24), 'hex');
  insert into public.live_sessions (join_code, track, module_id)
  values (code, p_track, p_module)
  returning id into sid;
  insert into public.live_session_secrets (session_id, host_token_hash)
  values (sid, public.live_hash(token));
  for item in select * from jsonb_array_elements(p_questions)
  loop
    pos := pos + 1;
    insert into public.live_questions (
      session_id, bank_id, position, qtype, prompt, options, correct_index, explain, model_answer, checklist, time_limit_sec, points
    ) values (
      sid,
      item->>'id',
      pos,
      item->>'type',
      item->>'prompt',
      item->'options',
      nullif(item->>'correct', '')::int,
      item->>'explain',
      item->>'model',
      item->'checklist',
      coalesce((item->>'time')::int, 30),
      coalesce((item->>'points')::int, 500)
    );
  end loop;
  return jsonb_build_object('session_id', sid, 'join_code', code, 'host_token', token);
end;
$$;

create or replace function public.live_join(p_code text, p_name text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  sid uuid;
  pid uuid;
  token text;
  clean text;
begin
  perform public.live_cleanup_expired();
  clean := left(trim(p_name), 40);
  if clean is null or clean = '' then
    raise exception 'Enter a display name';
  end if;
  select id into sid from public.live_sessions
  where join_code = upper(trim(p_code)) and expires_at > now() and status <> 'ended';
  if sid is null then
    raise exception 'Session not found or expired';
  end if;
  token := encode(gen_random_bytes(24), 'hex');
  insert into public.live_participants (session_id, display_name)
  values (sid, clean)
  returning id into pid;
  insert into public.live_participant_secrets (participant_id, token_hash)
  values (pid, public.live_hash(token));
  return jsonb_build_object('session_id', sid, 'participant_id', pid, 'participant_token', token, 'display_name', clean);
exception
  when unique_violation then
    raise exception 'That display name is already in this session';
end;
$$;

create or replace function public.live_host_push(p_session uuid, p_token text, p_question uuid)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
begin
  if not public.live_is_host(p_session, p_token) then
    raise exception 'Host token rejected';
  end if;
  update public.live_questions set status = 'closed' where session_id = p_session and status = 'active';
  update public.live_questions
    set status = 'active', pushed_at = now()
    where id = p_question and session_id = p_session;
  update public.live_sessions
    set status = 'live', locked = false, reveal_answer = false, current_question_id = p_question
    where id = p_session;
  return public.live_host_snapshot(p_session, p_token);
end;
$$;

create or replace function public.live_host_control(p_session uuid, p_token text, p_action text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  next_id uuid;
begin
  if not public.live_is_host(p_session, p_token) then
    raise exception 'Host token rejected';
  end if;
  if p_action = 'lock' then
    update public.live_sessions set locked = true where id = p_session;
  elsif p_action = 'unlock' then
    update public.live_sessions set locked = false where id = p_session;
  elsif p_action = 'reveal' then
    update public.live_sessions set reveal_answer = true, locked = true where id = p_session;
  elsif p_action = 'end' then
    update public.live_sessions set status = 'ended', locked = true where id = p_session;
    update public.live_questions set status = 'closed' where session_id = p_session and status = 'active';
  elsif p_action = 'next' then
    select q.id into next_id
    from public.live_questions q
    where q.session_id = p_session and q.status = 'queued'
    order by q.position
    limit 1;
    if next_id is null then
      update public.live_sessions set status = 'ended', locked = true where id = p_session;
    else
      return public.live_host_push(p_session, p_token, next_id);
    end if;
  else
    raise exception 'Unknown action';
  end if;
  return public.live_host_snapshot(p_session, p_token);
end;
$$;

create or replace function public.live_submit(
  p_session uuid,
  p_token text,
  p_answer_index integer,
  p_answer_text text
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  pid uuid;
  sess public.live_sessions%rowtype;
  ques public.live_questions%rowtype;
  correct boolean;
  earned integer := 0;
  elapsed numeric;
  limit_sec integer;
begin
  pid := public.live_participant_id(p_session, p_token);
  if pid is null then
    raise exception 'Join the session first';
  end if;
  select * into sess from public.live_sessions where id = p_session;
  if sess.status <> 'live' or sess.locked or sess.expires_at <= now() then
    raise exception 'Answers are locked';
  end if;
  select * into ques from public.live_questions where id = sess.current_question_id;
  if ques.id is null or ques.status <> 'active' then
    raise exception 'No active question';
  end if;
  if exists (select 1 from public.live_answers where question_id = ques.id and participant_id = pid) then
    raise exception 'Already answered';
  end if;
  if ques.qtype in ('mcq', 'tf', 'scenario', 'poll') and p_answer_index is null then
    raise exception 'Choose an answer';
  end if;
  if ques.qtype = 'open' and length(trim(coalesce(p_answer_text, ''))) < 1 then
    raise exception 'Write an answer';
  end if;
  if ques.qtype in ('mcq', 'tf', 'scenario') then
    correct := p_answer_index = ques.correct_index;
    if correct then
      limit_sec := greatest(ques.time_limit_sec, 1);
      elapsed := extract(epoch from (now() - ques.pushed_at));
      earned := ques.points + greatest(0, round(ques.points * 0.5 * (1 - least(elapsed, limit_sec) / limit_sec)));
    end if;
  elsif ques.qtype in ('poll', 'open') then
    correct := null;
    earned := ques.points;
  end if;
  insert into public.live_answers (session_id, question_id, participant_id, answer_index, answer_text, is_correct, points)
  values (p_session, ques.id, pid, p_answer_index, nullif(trim(p_answer_text), ''), correct, earned);
  update public.live_participants set score = score + earned where id = pid;
  return jsonb_build_object('points', earned, 'score', (select score from public.live_participants where id = pid));
end;
$$;

create or replace function public.live_public_state(p_code text, p_participant_token text default null)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  sess public.live_sessions%rowtype;
  ques public.live_questions%rowtype;
  pid uuid;
  my_answer public.live_answers%rowtype;
begin
  select * into sess from public.live_sessions
  where join_code = upper(trim(p_code)) and expires_at > now();
  if sess.id is null then
    raise exception 'Session not found or expired';
  end if;
  if sess.current_question_id is not null then
    select * into ques from public.live_questions where id = sess.current_question_id;
  end if;
  if p_participant_token is not null then
    pid := public.live_participant_id(sess.id, p_participant_token);
    if pid is not null and ques.id is not null then
      select * into my_answer from public.live_answers where question_id = ques.id and participant_id = pid;
    end if;
  end if;
  return jsonb_build_object(
    'session_id', sess.id,
    'join_code', sess.join_code,
    'status', sess.status,
    'locked', sess.locked,
    'reveal_answer', sess.reveal_answer,
    'track', sess.track,
    'module_id', sess.module_id,
    'participant_count', (select count(*) from public.live_participants where session_id = sess.id),
    'score', case when pid is null then null else (select score from public.live_participants where id = pid) end,
    'question', case when ques.id is null then null else jsonb_build_object(
      'id', ques.id,
      'type', ques.qtype,
      'prompt', ques.prompt,
      'options', ques.options,
      'time', ques.time_limit_sec,
      'points', ques.points,
      'position', ques.position,
      'correct', case when sess.reveal_answer then ques.correct_index else null end,
      'explain', case when sess.reveal_answer then ques.explain else null end,
      'model', case when sess.reveal_answer then ques.model_answer else null end,
      'checklist', case when sess.reveal_answer then ques.checklist else null end
    ) end,
    'my_answer', case when my_answer.id is null then null else jsonb_build_object(
      'answer_index', my_answer.answer_index,
      'answer_text', my_answer.answer_text,
      'points', my_answer.points,
      'is_correct', case when sess.reveal_answer then my_answer.is_correct else null end
    ) end
  );
end;
$$;

create or replace function public.live_host_snapshot(p_session uuid, p_token text)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  sess public.live_sessions%rowtype;
begin
  if not public.live_is_host(p_session, p_token) then
    raise exception 'Host token rejected';
  end if;
  select * into sess from public.live_sessions where id = p_session;
  return jsonb_build_object(
    'session', jsonb_build_object(
      'id', sess.id,
      'join_code', sess.join_code,
      'status', sess.status,
      'locked', sess.locked,
      'reveal_answer', sess.reveal_answer,
      'track', sess.track,
      'module_id', sess.module_id,
      'current_question_id', sess.current_question_id,
      'expires_at', sess.expires_at
    ),
    'participants', coalesce((
      select jsonb_agg(jsonb_build_object('id', p.id, 'display_name', p.display_name, 'score', p.score) order by p.score desc, p.joined_at)
      from public.live_participants p where p.session_id = p_session
    ), '[]'::jsonb),
    'questions', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', q.id, 'bank_id', q.bank_id, 'position', q.position, 'type', q.qtype, 'prompt', q.prompt,
        'options', q.options, 'correct', q.correct_index, 'explain', q.explain, 'model', q.model_answer,
        'checklist', q.checklist, 'time', q.time_limit_sec, 'points', q.points, 'status', q.status
      ) order by q.position)
      from public.live_questions q where q.session_id = p_session
    ), '[]'::jsonb),
    'answers', coalesce((
      select jsonb_agg(jsonb_build_object(
        'id', a.id, 'question_id', a.question_id, 'participant_id', a.participant_id,
        'display_name', p.display_name, 'answer_index', a.answer_index, 'answer_text', a.answer_text,
        'is_correct', a.is_correct, 'points', a.points, 'answered_at', a.answered_at
      ) order by a.answered_at)
      from public.live_answers a
      join public.live_participants p on p.id = a.participant_id
      where a.session_id = p_session
    ), '[]'::jsonb)
  );
end;
$$;

-- Participants and hosts read live state through the functions above.
-- Direct table reads stay closed so correct answers and tokens are not exposed.
revoke all on public.live_sessions from anon, authenticated, public;
revoke all on public.live_session_secrets from anon, authenticated, public;
revoke all on public.live_participants from anon, authenticated, public;
revoke all on public.live_participant_secrets from anon, authenticated, public;
revoke all on public.live_questions from anon, authenticated, public;
revoke all on public.live_answers from anon, authenticated, public;

grant execute on function public.live_create_session(text, integer, jsonb) to anon, authenticated;
grant execute on function public.live_join(text, text) to anon, authenticated;
grant execute on function public.live_host_push(uuid, text, uuid) to anon, authenticated;
grant execute on function public.live_host_control(uuid, text, text) to anon, authenticated;
grant execute on function public.live_submit(uuid, text, integer, text) to anon, authenticated;
grant execute on function public.live_public_state(text, text) to anon, authenticated;
grant execute on function public.live_host_snapshot(uuid, text) to anon, authenticated;
grant execute on function public.live_cleanup_expired() to anon, authenticated;

-- Realtime still needs table SELECT for change events. Allow anon to read
-- non-secret session, participant, and answer rows for unexpired sessions.
-- Correct answers stay off the public question columns granted below.
grant select on public.live_sessions to anon, authenticated;
grant select on public.live_participants to anon, authenticated;
grant select (id, session_id, bank_id, position, qtype, prompt, options, time_limit_sec, points, status, pushed_at)
  on public.live_questions to anon, authenticated;
-- Answers stay off the public Data API. The host reads them through live_host_snapshot.

drop policy if exists live_sessions_read on public.live_sessions;
create policy live_sessions_read on public.live_sessions
  for select to anon, authenticated
  using (expires_at > now());

drop policy if exists live_participants_read on public.live_participants;
create policy live_participants_read on public.live_participants
  for select to anon, authenticated
  using (exists (
    select 1 from public.live_sessions s
    where s.id = session_id and s.expires_at > now()
  ));

drop policy if exists live_questions_read on public.live_questions;
create policy live_questions_read on public.live_questions
  for select to anon, authenticated
  using (
    status in ('active', 'closed')
    and exists (
      select 1 from public.live_sessions s
      where s.id = session_id and s.expires_at > now()
    )
  );

-- No insert/update/delete policies for anon. Writes go through the checked functions.
-- Answer rows are not selectable by anon; live_host_snapshot checks the host token.

do $$ begin
  alter publication supabase_realtime add table public.live_sessions;
exception when undefined_object then null;
when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.live_participants;
exception when undefined_object then null;
when duplicate_object then null;
end $$;
do $$ begin
  alter publication supabase_realtime add table public.live_questions;
exception when undefined_object then null;
when duplicate_object then null;
end $$;
alter table public.live_sessions replica identity full;
alter table public.live_participants replica identity full;
alter table public.live_questions replica identity full;
alter table public.live_answers replica identity full;
