(function () {
  'use strict';

  /* ── Mobile nav ── */
  var ham = document.getElementById('ham');
  var mobileNav = document.getElementById('mobileNav');
  function closeNav() {
    ham.classList.remove('open');
    mobileNav.classList.remove('open');
  }
  window.closeNav = closeNav;
  ham.addEventListener('click', function () {
    ham.classList.toggle('open');
    mobileNav.classList.toggle('open');
  });
  document.addEventListener('click', function (e) {
    if (!ham.contains(e.target) && !mobileNav.contains(e.target)) closeNav();
  });

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── Scroll reveal ── */
  var targets = document.querySelectorAll(
    '.section-inner > *, .edu-card, .project-card, .cert-card, .about-grid > div'
  );
  if ('IntersectionObserver' in window && !reduced) {
    document.documentElement.classList.add('js');
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
  }

  /* ── Cursor snake ── */
  var canvas = document.getElementById('snake');
  var touchOnly = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (!canvas || reduced || touchOnly) return;
  var ctx = canvas.getContext('2d');
  var N = 40;
  var W = 0, H = 0, dpr = 1;
  var pts = [];
  for (var k = 0; k < N; k++) pts.push({ x: 0, y: 0 });
  var mouse = { x: 0, y: 0 };
  var started = false, running = true;
  var speed = 0, t = 0;

  function resize() {
    dpr = window.devicePixelRatio || 1;
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  function onMove(x, y) {
    mouse.x = x; mouse.y = y;
    if (!started) {
      started = true;
      for (var i = 0; i < N; i++) { pts[i].x = x; pts[i].y = y; }
    }
  }
  window.addEventListener('mousemove', function (e) { onMove(e.clientX, e.clientY); }, { passive: true });
  window.addEventListener('touchmove', function (e) {
    var tt = e.touches[0];
    if (tt) onMove(tt.clientX, tt.clientY);
  }, { passive: true });
  document.addEventListener('visibilitychange', function () {
    running = !document.hidden;
    if (running) requestAnimationFrame(frame);
  });

  // Offset each point perpendicular to the path.
  function waved(amp, freq, phase) {
    var out = [];
    for (var i = 0; i < N; i++) {
      var a = pts[Math.max(i - 1, 0)], b = pts[Math.min(i + 1, N - 1)];
      var dx = b.x - a.x, dy = b.y - a.y;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var off = Math.sin(t * freq + i * 0.45 + phase) * amp * (i / N);
      out.push({ x: pts[i].x + (-dy / len) * off, y: pts[i].y + (dx / len) * off });
    }
    return out;
  }

  function curve(p, from, to) {
    ctx.beginPath();
    ctx.moveTo(p[from].x, p[from].y);
    for (var i = from + 1; i < to; i++) {
      var mx = (p[i].x + p[i + 1].x) / 2, my = (p[i].y + p[i + 1].y) / 2;
      ctx.quadraticCurveTo(p[i].x, p[i].y, mx, my);
    }
    ctx.lineTo(p[to].x, p[to].y);
  }

  function frame() {
    if (!running) return;
    requestAnimationFrame(frame);
    ctx.clearRect(0, 0, W, H);
    if (!started) return;

    t += 0.12;
    pts[0].x += (mouse.x - pts[0].x) * 0.5;
    pts[0].y += (mouse.y - pts[0].y) * 0.5;
    for (var i = 1; i < N; i++) {
      pts[i].x += (pts[i - 1].x - pts[i].x) * 0.35;
      pts[i].y += (pts[i - 1].y - pts[i].y) * 0.35;
    }
    var d = Math.hypot(mouse.x - pts[0].x, mouse.y - pts[0].y);
    speed += (d - speed) * 0.15;
    var amp = Math.min(8, 2 + speed * 0.3);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Teal ghost line
    var g = waved(amp * 1.8, 0.6, 1.5);
    ctx.strokeStyle = 'rgba(20,184,166,0.25)';
    ctx.lineWidth = 1.5;
    curve(g, 0, N - 1);
    ctx.stroke();

    // Body, drawn in short segments so width and alpha taper
    var p = waved(amp, 1, 0);
    var SEG = 3;
    for (var s = 0; s < N - 1; s += SEG) {
      var e = Math.min(s + SEG, N - 1);
      var f = s / (N - 1);
      ctx.strokeStyle = 'rgba(59,130,246,' + (1 - f * 0.9).toFixed(3) + ')';
      ctx.lineWidth = 3 - 2.5 * f;
      curve(p, s, e);
      ctx.stroke();
    }

    // Head marker
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 9, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(20,184,166,0.4)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(pts[0].x, pts[0].y, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#3b82f6';
    ctx.fill();
  }
  requestAnimationFrame(frame);
})();
