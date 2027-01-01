(function (global) {
  "use strict";
  var reduce = global.matchMedia && global.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function ensureCanvas() {
    var canvas = document.getElementById("fx");
    if (canvas) return canvas;
    canvas = document.createElement("canvas");
    canvas.id = "fx";
    canvas.setAttribute("aria-hidden", "true");
    document.body.appendChild(canvas);
    return canvas;
  }

  var canvas = ensureCanvas();
  var ctx = canvas.getContext("2d");
  var bits = [];
  function resize() {
    canvas.width = global.innerWidth;
    canvas.height = global.innerHeight;
  }
  global.addEventListener("resize", resize);
  resize();

  function burst() {
    if (reduce) return;
    var colors = ["#E4396E", "#F7931E", "#68648C", "#F6C4D4", "#20252B"];
    for (var i = 0; i < 80; i++) {
      bits.push({
        x: global.innerWidth / 2,
        y: global.innerHeight / 3,
        vx: (Math.random() - 0.5) * 10,
        vy: Math.random() * -8 - 2,
        g: 0.18,
        life: 70 + Math.random() * 30,
        c: colors[i % colors.length],
        s: 4 + Math.random() * 5
      });
    }
  }

  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    bits = bits.filter(function (p) { return p.life > 0; });
    bits.forEach(function (p) {
      p.vy += p.g;
      p.x += p.vx;
      p.y += p.vy;
      p.life--;
      ctx.fillStyle = p.c;
      ctx.fillRect(p.x, p.y, p.s, p.s * 1.4);
    });
    global.requestAnimationFrame(tick);
  }
  tick();

  function bindTilt(root) {
    if (reduce) return;
    Array.prototype.forEach.call((root || document).querySelectorAll(".card, .tilt"), function (card) {
      if (card.dataset.tiltBound) return;
      card.dataset.tiltBound = "1";
      card.classList.add("tilt-ready");
      card.addEventListener("mousemove", function (e) {
        var r = card.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = "rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 8) + "deg) translateY(-3px)";
      });
      card.addEventListener("mouseleave", function () { card.style.transform = ""; });
    });
  }

  var observer = new MutationObserver(function () { bindTilt(document); });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  bindTilt(document);

  var clocks = {};
  function countdown(id, seconds) {
    if (!clocks[id]) clocks[id] = { start: Date.now(), seconds: seconds || 30 };
    var elapsed = Math.floor((Date.now() - clocks[id].start) / 1000);
    return Math.max(0, clocks[id].seconds - elapsed);
  }
  function resetCountdown(id, seconds) {
    clocks[id] = { start: Date.now(), seconds: seconds || 30 };
  }
  function timerHtml(left, total) {
    var circ = 2 * Math.PI * 46;
    var frac = total ? left / total : 0;
    return '<div class="live-timer"><svg width="108" height="108" viewBox="0 0 108 108"><circle cx="54" cy="54" r="46" fill="none" stroke="#F0EEF6" stroke-width="8"/><circle cx="54" cy="54" r="46" fill="none" stroke="#E4396E" stroke-width="8" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + (circ * (1 - frac)) + '"/></svg><b>' + left + "</b></div>";
  }

  global.Reach = { burst: burst, bindTilt: bindTilt, reduce: reduce, countdown: countdown, resetCountdown: resetCountdown, timerHtml: timerHtml };
})(window);
