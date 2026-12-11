// GoTandem Technologies — shared site script
(function () {
  var y = document.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = new Date().getFullYear();
  var btn = document.querySelector('.menu-btn'), nav = document.querySelector('.nav');
  if (btn && nav) btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open);
  });
})();

// Hero logo animation: Our client, then Our team, then one goal, then GoTandem.
// Two layouts: wide (tablets and desktops) and tall (phones).
(function () {
  var host = document.querySelector('.lockup[data-anim]');
  if (!host || !host.animate) return;
  var F = 'Manrope,sans-serif', N = '#0E2A3B', G = '#C8963E', TL = '#8FC3C9', MU = '#8FA3B0';
  var ARIA = 'GoTandem logo: our client and our team move together toward one goal';
  var P = 'fill="none" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"';
  var LAY = {
    wide: { w: 640, h: 300, cl: [150, 95], tm: [490, 95], lab: 26, sub: 13, goal: [320, 140], glab: 194,
      a1: 'M205 132 Q 255 150 284 146', a2: 'M435 132 Q 385 150 356 146',
      m0: [320, 140], m1: [190, 148], ms: 1, wx: 262, wy: 160, ws: 48, tx: 264, ty: 196, ts: 15, anchor: 'start' },
    tall: { w: 360, h: 392, cl: [95, 100], tm: [265, 100], lab: 21, sub: 12, goal: [180, 272], glab: 328,
      a1: 'M112 208 Q 128 262 148 270', a2: 'M248 208 Q 232 262 212 270',
      m0: [180, 272], m1: [180, 190], ms: 1.3, wx: 180, wy: 318, ws: 46, tx: 180, ty: 354, ts: 15, anchor: 'middle' }
  };
  function build(L) {
    var c = L.cl, t = L.tm, g = L.goal;
    return '<svg class="gt-anim-svg" viewBox="0 0 ' + L.w + ' ' + L.h + '" role="img" aria-label="' + ARIA + '"><title>' + ARIA + '</title>' +
      '<rect width="' + L.w + '" height="' + L.h + '" fill="' + N + '"/>' +
      '<path class="ar1" d="' + L.a1 + '" fill="none" stroke="' + TL + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"/>' +
      '<path class="ar2" d="' + L.a2 + '" fill="none" stroke="' + TL + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"/>' +
      '<g class="goal" style="transform-origin:' + g[0] + 'px ' + g[1] + 'px"><g transform="translate(' + g[0] + ',' + g[1] + ')"><circle r="28" fill="none" stroke="' + TL + '" stroke-width="3"/><circle r="16" fill="none" stroke="' + TL + '" stroke-width="3"/><circle r="6" fill="' + TL + '"/></g></g>' +
      '<text class="glab" x="' + g[0] + '" y="' + L.glab + '" text-anchor="middle" fill="' + TL + '" font-family="' + F + '" font-weight="700" font-size="14" letter-spacing="1.5">ONE GOAL</text>' +
      '<g class="cl" style="transform-origin:' + c[0] + 'px ' + (c[1] + 20) + 'px"><g transform="translate(' + c[0] + ',' + c[1] + ')">' +
        '<circle r="44" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><circle cy="-15" r="13" fill="#fff"/><path d="M-24 25 a24 24 0 0 1 48 0 Z" fill="#fff"/><path d="M0 6 l4 6 -4 13 -4 -13 Z" fill="' + N + '"/>' +
        '<text y="' + (52 + L.lab) + '" text-anchor="middle" font-family="' + F + '" font-weight="800" font-size="' + L.lab + '" fill="#fff">Our client</text>' +
        '<text y="' + (74 + L.lab) + '" text-anchor="middle" font-family="' + F + '" font-weight="500" font-size="' + L.sub + '" fill="' + MU + '">Your vision and goals</text></g></g>' +
      '<g class="tm" style="transform-origin:' + t[0] + 'px ' + (t[1] + 20) + 'px"><g transform="translate(' + t[0] + ',' + t[1] + ')">' +
        '<circle r="44" fill="none" stroke="' + G + '" stroke-opacity=".35" stroke-width="2"/>' +
        '<circle cx="-22" cy="-9" r="9" fill="' + G + '" fill-opacity=".6"/><path d="M-38 21 a16 16 0 0 1 32 0 Z" fill="' + G + '" fill-opacity=".6"/>' +
        '<circle cx="22" cy="-9" r="9" fill="' + G + '" fill-opacity=".6"/><path d="M6 21 a16 16 0 0 1 32 0 Z" fill="' + G + '" fill-opacity=".6"/>' +
        '<circle cy="-15" r="12" fill="' + G + '"/><path d="M-22 25 a22 22 0 0 1 44 0 Z" fill="' + G + '"/>' +
        '<rect x="22" y="-43" width="34" height="20" rx="6" fill="' + TL + '"/><text x="39" y="-28" text-anchor="middle" font-family="monospace" font-weight="700" font-size="12" fill="' + N + '">&lt;/&gt;</text>' +
        '<text y="' + (52 + L.lab) + '" text-anchor="middle" font-family="' + F + '" font-weight="800" font-size="' + L.lab + '" fill="' + G + '">Our team</text>' +
        '<text y="' + (74 + L.lab) + '" text-anchor="middle" font-family="' + F + '" font-weight="500" font-size="' + L.sub + '" fill="' + MU + '">Our engineers</text></g></g>' +
      '<g class="mpos" transform="translate(' + L.m1[0] + ',' + L.m1[1] + ')"><g transform="scale(' + L.ms + ') translate(-60,-60)">' +
        '<path class="arc" d="M88.3 31.7 A40 40 0 1 0 100 60" stroke="#fff" ' + P + '/><path class="bar" d="M54 60 H100" stroke="' + G + '" ' + P + '/><path class="stem" d="M77 62 V78" stroke="' + G + '" ' + P + '/></g></g>' +
      '<g class="word"><text x="' + L.wx + '" y="' + L.wy + '" text-anchor="' + L.anchor + '" font-family="' + F + '" font-size="' + L.ws + '" letter-spacing="0.5"><tspan fill="' + TL + '" font-weight="500">Go</tspan><tspan fill="#fff" font-weight="800">Tandem</tspan></text></g>' +
      '<g class="tag"><text x="' + L.tx + '" y="' + L.ty + '" text-anchor="' + L.anchor + '" fill="' + G + '" font-family="' + F + '" font-weight="600" font-size="' + L.ts + '" letter-spacing="1.5">Two teams. One direction.</text></g></svg>';
  }
  var box = document.createElement('div');
  box.className = 'gt-anim';
  host.parentNode.replaceChild(box, host);
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mq = window.matchMedia('(max-width: 600px)');
  var s, L;
  function q(c) { return s.querySelector(c); }
  function A(e, k, o) { o.fill = 'both'; o.easing = o.easing || 'cubic-bezier(.2,.7,.2,1)'; return e.animate(k, o); }
  function draw(e, d, t) { A(e, [{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: .97, opacity: 1, offset: .04 }, { strokeDashoffset: 0, opacity: 1 }], { duration: d, delay: t }); }
  function fin(e, t) { A(e, [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'translateY(0px)' }], { duration: 650, delay: t }); }
  function move(e, from, to) {
    var dx = L.goal[0] - from[0], dy = L.goal[1] - (from[1] + 20);
    return [{ opacity: 0, transform: 'translate(0px,16px) scale(1)' }, { opacity: 1, transform: 'translate(0px,0px) scale(1)', offset: to[0] }, { opacity: 1, transform: 'translate(0px,0px) scale(1)', offset: to[1] }, { opacity: 0, transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.25)' }];
  }
  function play() {
    s.querySelectorAll('*').forEach(function (e) { e.getAnimations().forEach(function (a) { a.cancel(); }); });
    A(q('.cl'), move(q('.cl'), L.cl, [.2, .75]), { duration: 4000, easing: 'linear' });
    A(q('.tm'), move(q('.tm'), L.tm, [.23, .73]), { duration: 3100, delay: 900, easing: 'linear' });
    A(q('.goal'), [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.15)', offset: .12 }, { opacity: 1, transform: 'scale(1)', offset: .2 }, { opacity: 1, transform: 'scale(1)', offset: .8 }, { opacity: 0, transform: 'scale(2.2)' }], { duration: 2500, delay: 1900, easing: 'ease-out' });
    A(q('.glab'), [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 1900, delay: 2000 });
    [q('.ar1'), q('.ar2')].forEach(function (a, i) { A(a, [{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: .97, opacity: 1, offset: .04 }, { strokeDashoffset: 0, opacity: 1, offset: .5 }, { strokeDashoffset: 0, opacity: 1, offset: .72 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 1300, delay: 2300 + i * 150 }); });
    var a = 'translate(' + L.m0[0] + 'px,' + L.m0[1] + 'px)';
    A(q('.mpos'), [{ transform: a }, { transform: a, offset: .01 }, { transform: 'translate(' + L.m1[0] + 'px,' + L.m1[1] + 'px)' }], { duration: 750, delay: 5100, easing: 'cubic-bezier(.6,0,.3,1)' });
    draw(q('.arc'), 700, 4000); draw(q('.bar'), 350, 4550); draw(q('.stem'), 250, 4800);
    fin(q('.word'), 5450); fin(q('.tag'), 5750);
  }
  function render(animate) {
    L = mq.matches ? LAY.tall : LAY.wide;
    box.innerHTML = build(L);
    s = box.querySelector('svg');
    if (reduce) { ['.cl', '.tm', '.goal', '.glab', '.ar1', '.ar2'].forEach(function (c) { q(c).style.opacity = 0; }); return; }
    s.style.cursor = 'pointer';
    s.addEventListener('click', play);
    if (animate) play(); else { ['.cl', '.tm', '.goal', '.glab', '.ar1', '.ar2'].forEach(function (c) { q(c).style.opacity = 0; }); }
  }
  var start = function () { render(true); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(start, start);
  var onChange = function () { render(false); };
  if (mq.addEventListener) mq.addEventListener('change', onChange); else if (mq.addListener) mq.addListener(onChange);
})();

// Signature motion: routes draw themselves when seen; the gold T joins the white C on scroll.
(function () {
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var routes = document.querySelectorAll('[data-route]');
  if (reduce || !('IntersectionObserver' in window)) {
    routes.forEach(function (r) { r.classList.add('go'); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('go'); io.unobserve(e.target); } });
    }, { threshold: 0.35 });
    routes.forEach(function (r) { io.observe(r); });
  }
  var mark = document.querySelector('[data-join]');
  if (!mark || reduce) return;
  var t = mark.querySelector('.t-part'), plus = mark.querySelector('.plus'), eq = mark.querySelector('.equals');
  var JOIN = -123; // T moves from beside the C into its place in the G (SVG units)
  var ticking = false;
  function update() {
    ticking = false;
    var r = mark.getBoundingClientRect(), vh = window.innerHeight || 800;
    var p = Math.max(0, Math.min(1, (vh * 0.78 - r.top) / (vh * 0.55)));
    var e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
    t.style.transform = 'translateX(' + (JOIN * e).toFixed(1) + 'px)';
    plus.style.opacity = (0.7 * (1 - Math.min(1, e * 2))).toFixed(2);
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
