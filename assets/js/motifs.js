/* ==========================================================
   Animated research motifs.
   Every element with class "motif" and a data-motif name gets a
   <canvas> with a small live simulation drawn into it:

     sandpile        Bak–Tang–Wiesenfeld sandpile growing from the centre
     kuramoto        Kuramoto oscillators; coupling slowly rises and falls
     chimera         coherent half + incoherent half of an oscillator ring
     lorenz          Lorenz attractor traced by a moving point
     hysteresis      explosive synchronization: forward / backward branches
     powerlaw        avalanche-size histogram building up on log–log axes
     star            coupled star networks with pulsing hubs
     interdependent  two networks with dependency links; failures cascade
     generalized     drive and response signals locked by y = Φ(x)

   Animations pause when off screen and stop for visitors who
   have "reduce motion" turned on.
   ========================================================== */
(function () {
  'use strict';
  var reduce = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };
  var PAL = {
    light: { a: '#0f766e', b: '#d97706', ink: '#0f172a', soft: '#94a3b8', cells: ['rgba(0,0,0,0)', '#99f6e4', '#14b8a6', '#0f766e'] },
    dark:  { a: '#5eead4', b: '#f59e0b', ink: '#cbd5e1', soft: '#335b78', cells: ['rgba(0,0,0,0)', '#2b6b80', '#14b8a6', '#5eead4'] }
  };
  function gauss() { var u = 1 - Math.random(), v = Math.random(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  function dot(c, x, y, r, col) { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 2 * Math.PI); c.fill(); }
  function line(c, pts, col, w, dash) {
    c.strokeStyle = col; c.lineWidth = w; c.setLineDash(dash || []); c.beginPath();
    pts.forEach(function (p, i) { if (i) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); });
    c.stroke(); c.setLineDash([]);
  }
  function label(c, t, x, y, col, size, align) { c.fillStyle = col; c.font = (size || 12) + 'px "IBM Plex Mono", monospace'; c.textAlign = align || 'left'; c.fillText(t, x, y); }

  var MOTIFS = {};

  /* ---------- Sandpile (BTW, threshold 4) ---------- */
  MOTIFS.sandpile = function () {
    var N = 41, z, stack = [];
    function reset() { z = new Uint8Array(N * N); }
    reset();
    function add(i) {
      z[i]++; stack.push(i);
      while (stack.length) {
        var k = stack.pop();
        while (z[k] >= 4) {
          z[k] -= 4;
          var x = k % N, y = (k - x) / N;
          if (x === 0 || y === 0 || x === N - 1 || y === N - 1) { reset(); stack.length = 0; return; }
          [k - 1, k + 1, k - N, k + N].forEach(function (n) { z[n]++; if (z[n] >= 4) stack.push(n); });
        }
      }
    }
    var c0 = (N * N - 1) / 2;
    return {
      step: function () { for (var g = 0; g < 6; g++) add(c0); },
      draw: function (c, w, h, p) {
        var s = Math.min(w, h) / N, ox = (w - s * N) / 2, oy = (h - s * N) / 2;
        for (var i = 0; i < N * N; i++) {
          if (!z[i]) continue;
          c.fillStyle = p.cells[z[i]];
          c.fillRect(ox + (i % N) * s + 0.5, oy + Math.floor(i / N) * s + 0.5, s - 1, s - 1);
        }
      },
      warm: 220
    };
  };

  /* ---------- Kuramoto ---------- */
  MOTIFS.kuramoto = function () {
    var N = 28, th = [], om = [], t = 0, r = 0, psi = 0, K = 0;
    for (var i = 0; i < N; i++) { th.push(Math.random() * 2 * Math.PI); om.push(0.45 * gauss()); }
    return {
      step: function (dt) {
        t += dt; K = 1.25 * (1 - Math.cos(t * 0.22));         // 0 … 2.5 and back (Kc ≈ 0.7)
        var cx = 0, sy = 0;
        for (var i = 0; i < N; i++) { cx += Math.cos(th[i]); sy += Math.sin(th[i]); }
        r = Math.hypot(cx, sy) / N; psi = Math.atan2(sy, cx);
        for (var j = 0; j < N; j++) th[j] += dt * (om[j] + K * r * Math.sin(psi - th[j]));
      },
      draw: function (c, w, h, p) {
        var R = Math.min(w, h) * 0.38, x0 = w / 2, y0 = h / 2;
        c.strokeStyle = p.soft; c.lineWidth = 1; c.beginPath(); c.arc(x0, y0, R, 0, 2 * Math.PI); c.stroke();
        for (var i = 0; i < N; i++) dot(c, x0 + R * Math.cos(th[i]), y0 + R * Math.sin(th[i]), Math.max(3, R * 0.07), om[i] > 0 ? p.a : p.b);
        line(c, [[x0, y0], [x0 + R * r * Math.cos(psi), y0 + R * r * Math.sin(psi)]], p.ink, 2);
        dot(c, x0, y0, 3, p.ink);
        label(c, 'r = ' + r.toFixed(2), x0, y0 + R + 18, p.ink, Math.max(11, R * 0.14), 'center');
      },
      warm: 60
    };
  };

  /* ---------- Chimera (coherent | incoherent) ---------- */
  MOTIFS.chimera = function () {
    var N = 48, th = [], om = [], t = 0;
    for (var i = 0; i < N; i++) { th.push(i < N / 2 ? 0.1 * gauss() : Math.random() * 6.28); om.push(i < N / 2 ? 1.6 : 1.6 + 1.1 * gauss()); }
    return {
      step: function (dt) {
        t += dt;
        for (var i = 0; i < N; i++) {
          if (i < N / 2) th[i] = 1.6 * t + 0.08 * Math.sin(0.7 * t + i * 0.3);
          else th[i] += dt * (om[i] + 0.6 * gauss());
        }
      },
      draw: function (c, w, h, p) {
        var bw = w / N, mid = h / 2;
        for (var i = 0; i < N; i++) {
          var a = (0.15 + 0.85 * (1 + Math.sin(th[i])) / 2) * h * 0.46;
          c.fillStyle = i < N / 2 ? p.a : p.b;
          c.fillRect(i * bw + bw * 0.25, mid - a, bw * 0.5, 2 * a);
        }
      }
    };
  };

  /* ---------- Lorenz attractor ---------- */
  MOTIFS.lorenz = function () {
    var s = [1, 1, 20], trail = [], MAX = 1400;
    function f(v) { return [10 * (v[1] - v[0]), v[0] * (28 - v[2]) - v[1], v[0] * v[1] - 8 / 3 * v[2]]; }
    function rk4(v, d) {
      var k1 = f(v), a = v.map(function (x, i) { return x + d / 2 * k1[i]; }), k2 = f(a),
          b = v.map(function (x, i) { return x + d / 2 * k2[i]; }), k3 = f(b),
          e = v.map(function (x, i) { return x + d * k3[i]; }), k4 = f(e);
      return v.map(function (x, i) { return x + d / 6 * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]); });
    }
    return {
      step: function () { for (var i = 0; i < 4; i++) { s = rk4(s, 0.006); trail.push([s[0], s[2]]); } if (trail.length > MAX) trail.splice(0, trail.length - MAX); },
      draw: function (c, w, h, p) {
        var sx = w / 48, sy = h / 54, X = function (q) { return [w / 2 + q[0] * sx, h - (q[1] - 1) * sy]; };
        var seg = 8, n = trail.length;
        for (var k = 0; k < seg; k++) {
          var part = trail.slice(Math.floor(k * n / seg), Math.floor((k + 1) * n / seg) + 1).map(X);
          c.globalAlpha = 0.15 + 0.85 * (k + 1) / seg; line(c, part, p.a, 1.2);
        }
        c.globalAlpha = 1; if (n) { var q = X(trail[n - 1]); dot(c, q[0], q[1], 3.5, p.b); }
      },
      warm: 340
    };
  };

  /* ---------- Hysteresis loop (explosive synchronization) ---------- */
  MOTIFS.hysteresis = function () {
    var ph = 0, LF = 0.66, LB = 0.36;
    function fwd(l) { return l < LF ? 0.06 + 0.06 * l : 0.82 + 0.15 * (l - LF) / (1 - LF); }
    function bwd(l) { return l > LB ? 0.78 + 0.19 * (l - LB) / (1 - LB) : 0.06 + 0.06 * l; }
    return {
      step: function (dt) { ph = (ph + dt * 0.12) % 2; },
      draw: function (c, w, h, p) {
        var L = 34, B = h - 28, T = 18, R = w - 16;
        var X = function (l) { return L + l * (R - L); }, Y = function (r) { return B - r * (B - T); };
        line(c, [[L, T - 6], [L, B], [R + 6, B]], p.ink, 1.2);
        label(c, 'r', L - 16, T + 4, p.ink, 13); label(c, 'λ', R, B + 20, p.ink, 13, 'right');
        var F = [], Bk = [];
        for (var i = 0; i <= 100; i++) {
          var l = i / 100;
          if (l > LF && F.length && F[F.length - 1][0] < X(LF)) { F.push([X(LF), Y(fwd(LF - 1e-6))], [X(LF), Y(fwd(LF))]); }
          if (l > LB && Bk.length && Bk[Bk.length - 1][0] < X(LB)) { Bk.push([X(LB), Y(bwd(LB - 1e-6))], [X(LB), Y(bwd(LB))]); }
          F.push([X(l), Y(fwd(l))]); Bk.push([X(l), Y(bwd(l))]);
        }
        line(c, F, p.a, 2.2); line(c, Bk, p.b, 2.2, [6, 5]);
        label(c, 'λf', X(LF), B + 16, p.a, 11, 'center'); label(c, 'λb', X(LB), B + 16, p.b, 11, 'center');
        var forward = ph < 1, lam = forward ? ph : 2 - ph, rr = forward ? fwd(lam) : bwd(lam);
        dot(c, X(lam), Y(rr), 6, forward ? p.a : p.b);
        c.globalAlpha = 0.25; dot(c, X(lam), Y(rr), 12, forward ? p.a : p.b); c.globalAlpha = 1;
      }
    };
  };

  /* ---------- Power-law avalanche histogram ---------- */
  MOTIFS.powerlaw = function () {
    var bins = new Float64Array(22), n = 0, TAU = 1.5;
    return {
      step: function () {
        for (var k = 0; k < 40; k++) {
          var s = Math.pow(1 - Math.random(), -1 / (TAU - 1));          // P(s) ~ s^-τ, s ≥ 1
          var b = Math.floor(Math.log10(s) * 4); if (b < bins.length) bins[b]++; n++;
        }
        if (n > 60000) { bins.fill(0); n = 0; }
      },
      draw: function (c, w, h, p) {
        var L = 30, B = h - 24, T = 14, R = w - 12;
        line(c, [[L, T], [L, B], [R, B]], p.ink, 1.2);
        label(c, 'log s', R, B + 18, p.ink, 11, 'right'); label(c, 'log P', L + 4, T + 4, p.ink, 11);
        line(c, [[L + 6, T + 6], [R - 6, B - 6]], p.soft, 1.2, [4, 4]);
        for (var b = 0; b < bins.length; b++) {
          if (!bins[b]) continue;
          var lo = Math.pow(10, b / 4), wdt = Math.pow(10, (b + 1) / 4) - lo;
          var dens = Math.log10(bins[b] / (n * wdt));                    // log P(s), from 0 down to ~ -8
          var x = L + 6 + (b / (bins.length - 1)) * (R - L - 12), y = T + 6 + (-dens / 8.2) * (B - T - 12);
          if (y < B) dot(c, x, y, 3.5, b % 2 ? p.b : p.a);
        }
        label(c, 'P(s) ~ s^-τ', R - 4, T + 18, p.a, 12, 'right');
      },
      warm: 30
    };
  };

  /* ---------- Coupled star networks ---------- */
  MOTIFS.star = function () {
    var hubs = [{ x: 0.45, y: 0.42, n: 9, R: 0.3 }, { x: 0.86, y: 0.76, n: 5, R: 0.16 }], nodes = [], t = 0;
    hubs.forEach(function (H, k) {
      for (var i = 0; i < H.n; i++) { var a = 2 * Math.PI * i / H.n + k; nodes.push({ h: k, a: a, ph: Math.random() * 6.28, om: 1 + 0.4 * gauss() }); }
    });
    return {
      step: function (dt) { t += dt; nodes.forEach(function (n) { n.ph += dt * (n.om + 1.2 * Math.sin(1.3 * t - n.ph)); }); },
      draw: function (c, w, h, p) {
        var S = Math.min(w, h);
        function pos(n) { var H = hubs[n.h]; return [H.x * w + Math.cos(n.a) * H.R * S, H.y * h + Math.sin(n.a) * H.R * S]; }
        c.globalAlpha = 0.5;
        nodes.forEach(function (n) { var q = pos(n); line(c, [[hubs[n.h].x * w, hubs[n.h].y * h], q], p.soft, 1); });
        line(c, [[hubs[0].x * w, hubs[0].y * h], [hubs[1].x * w, hubs[1].y * h]], p.soft, 1.5);
        c.globalAlpha = 1;
        nodes.forEach(function (n, i) { var q = pos(n); c.globalAlpha = 0.55 + 0.45 * Math.sin(n.ph); dot(c, q[0], q[1], S * 0.012 + 2, i % 3 ? p.a : p.b); });
        hubs.forEach(function (H, k) { c.globalAlpha = 0.6 + 0.4 * Math.sin(1.3 * t + k); dot(c, H.x * w, H.y * h, S * (k ? 0.025 : 0.035), p.a); });
        c.globalAlpha = 1;
      }
    };
  };

  /* ---------- Interdependent networks with cascades ---------- */
  MOTIFS.interdependent = function () {
    var A = [[0.15, 0.3], [0.32, 0.18], [0.28, 0.5], [0.12, 0.66], [0.36, 0.78]],
        Bn = [[0.66, 0.24], [0.86, 0.2], [0.8, 0.52], [0.64, 0.6], [0.88, 0.8]],
        EA = [[0, 1], [1, 2], [0, 2], [2, 3], [3, 4], [2, 4]], EB = [[0, 1], [1, 2], [0, 3], [2, 3], [2, 4], [3, 4]],
        down = [0, 0, 0, 0, 0, 0, 0, 0, 0, 0], t = 0, next = 1.5;
    return {
      step: function (dt) {
        t += dt; down = down.map(function (d) { return Math.max(0, d - dt); });
        if (t > next) {                                    // a node in A fails, its partner in B follows
          var i = Math.floor(Math.random() * 5); down[i] = 2.4; next = t + 2.8;
          setTimeout(function () { down[5 + i] = 2; down[5 + (i + 1) % 5] = 1.6; }, 500);
        }
      },
      draw: function (c, w, h, p) {
        var P = function (q) { return [q[0] * w, q[1] * h]; };
        EA.forEach(function (e) { line(c, [P(A[e[0]]), P(A[e[1]])], p.a, 1.4); });
        EB.forEach(function (e) { line(c, [P(Bn[e[0]]), P(Bn[e[1]])], p.b, 1.4); });
        c.globalAlpha = 0.6; for (var i = 0; i < 5; i++) line(c, [P(A[i]), P(Bn[i])], p.soft, 1, [4, 4]); c.globalAlpha = 1;
        var r = Math.min(w, h) * 0.035 + 2;
        A.forEach(function (q, i) { dot(c, q[0] * w, q[1] * h, r, down[i] > 0 ? p.soft : p.a); });
        Bn.forEach(function (q, i) { dot(c, q[0] * w, q[1] * h, r, down[5 + i] > 0 ? p.soft : p.b); });
      }
    };
  };

  /* ---------- Generalized synchronization: drive x(t), response y = Φ(x) ---------- */
  MOTIFS.generalized = function () {
    var s = [1, 1, 20], xs = [], MAX = 260;
    return {
      step: function () {
        for (var i = 0; i < 3; i++) {
          var d = 0.008, x = s[0], y = s[1], z = s[2];
          s = [x + d * 10 * (y - x), y + d * (x * (28 - z) - y), z + d * (x * y - 8 / 3 * z)];
        }
        xs.push(s[0] / 20); if (xs.length > MAX) xs.shift();
      },
      draw: function (c, w, h, p) {
        var top = [], bot = [], n = xs.length;
        for (var i = 0; i < n; i++) {
          var X = (i / (MAX - 1)) * w, phi = Math.tanh(2 * xs[i]) * 0.9;
          top.push([X, h * 0.27 - xs[i] * h * 0.2]); bot.push([X, h * 0.73 - phi * h * 0.2]);
        }
        line(c, top, p.a, 1.6); line(c, bot, p.b, 1.6);
        label(c, 'x(t)', 6, 14, p.a, 11); label(c, 'y = Φ(x)', 6, h * 0.5 + 14, p.b, 11);
      },
      warm: 300
    };
  };

  /* ---------- Engine ---------- */
  var items = [];
  function setup(el) {
    var make = MOTIFS[el.getAttribute('data-motif')]; if (!make) return;
    var cv = document.createElement('canvas'); el.appendChild(cv);
    var it = { el: el, cv: cv, c: cv.getContext('2d'), m: make(), pal: PAL[el.getAttribute('data-theme')] || PAL.light, w: 0, h: 0, visible: true };
    for (var i = 0; i < (it.m.warm || 0); i++) it.m.step(0.03);
    function size() {
      var r = el.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
      it.w = r.width; it.h = r.height; cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr);
      it.c.setTransform(dpr, 0, 0, dpr, 0, 0); render(it);
    }
    if (window.ResizeObserver) new ResizeObserver(size).observe(el); else window.addEventListener('resize', size);
    size(); items.push(it);
  }
  function render(it) { if (!it.w || !it.h) return; it.c.clearRect(0, 0, it.w, it.h); it.m.draw(it.c, it.w, it.h, it.pal); }

  var last = 0, raf = 0;
  function frame(ts) {
    var dt = Math.min(0.05, (ts - (last || ts)) / 1000); last = ts;
    items.forEach(function (it) { if (it.visible) { it.m.step(dt * 1.2); render(it); } });
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf && !reduce.matches) { last = 0; raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; items.forEach(render); }

  function init() {
    document.querySelectorAll('.motif[data-motif]').forEach(setup);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { items.forEach(function (it) { if (it.el === e.target) it.visible = e.isIntersecting; }); }); });
      items.forEach(function (it) { io.observe(it.el); });
    }
    if (reduce.addEventListener) reduce.addEventListener('change', function () { reduce.matches ? stop() : start(); });
    document.addEventListener('visibilitychange', function () { document.hidden ? stop() : start(); });
    start();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
