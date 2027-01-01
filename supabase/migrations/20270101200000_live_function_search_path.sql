-- Follow-up: match production.
-- On Supabase, pgcrypto functions such as gen_random_bytes and digest live in the
-- extensions schema. These live_* functions need extensions on the search path.

alter function public.live_hash(text) set search_path = public, extensions;
alter function public.live_new_code() set search_path = public, extensions;
alter function public.live_cleanup_expired() set search_path = public, extensions;
alter function public.live_is_host(uuid, text) set search_path = public, extensions;
alter function public.live_participant_id(uuid, text) set search_path = public, extensions;
alter function public.live_create_session(text, integer, jsonb) set search_path = public, extensions;
alter function public.live_join(text, text) set search_path = public, extensions;
alter function public.live_host_push(uuid, text, uuid) set search_path = public, extensions;
alter function public.live_host_control(uuid, text, text) set search_path = public, extensions;
alter function public.live_submit(uuid, text, integer, text) set search_path = public, extensions;
alter function public.live_public_state(text, text) set search_path = public, extensions;
alter function public.live_host_snapshot(uuid, text) set search_path = public, extensions;
