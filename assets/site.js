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

// Hero logo animation: Client, then Technology team, then one goal, then GoTandem
(function () {
  var host = document.querySelector('.lockup[data-anim]');
  if (!host || !host.animate) return;
  var ar = document.documentElement.lang === 'ar';
  var T = ar ? { c: 'العميل', cs: 'رؤيتك وأهدافك', t: 'الفريق التقني', ts: 'مهندسونا', g: 'هدف واحد', tag: 'فريقان. واتجاه واحد.', aria: 'شعار جو تاندم: العميل والفريق التقني يتجهان معًا نحو هدف واحد' }
             : { c: 'Client', cs: 'Your vision and goals', t: 'Technology team', ts: 'Our engineers', g: 'ONE GOAL', tag: 'Two teams. One direction.', aria: 'GoTandem logo: the client and the technology team move together toward one goal' };
  var F = ar ? "'IBM Plex Sans Arabic',sans-serif" : 'Manrope,sans-serif', M = 'Manrope,sans-serif';
  var N = '#0E2A3B', G = '#C8963E', TL = '#8FC3C9', MU = '#8FA3B0';
  var P = 'fill="none" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"';
  var svg =
    '<svg class="gt-anim-svg" viewBox="0 0 640 300" role="img" aria-label="' + T.aria + '"><title>' + T.aria + '</title>' +
    '<rect width="640" height="300" fill="' + N + '"/>' +
    '<path class="ar1" d="M205 132 Q 255 150 284 146" fill="none" stroke="' + TL + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"/>' +
    '<path class="ar2" d="M435 132 Q 385 150 356 146" fill="none" stroke="' + TL + '" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1 2"/>' +
    '<g class="goal" style="transform-origin:320px 140px"><circle cx="320" cy="140" r="28" fill="none" stroke="' + TL + '" stroke-width="3"/><circle cx="320" cy="140" r="16" fill="none" stroke="' + TL + '" stroke-width="3"/><circle cx="320" cy="140" r="6" fill="' + TL + '"/></g>' +
    '<text class="glab" x="320" y="194" text-anchor="middle" fill="' + TL + '" font-family="' + F + '" font-weight="700" font-size="14" letter-spacing="' + (ar ? 0 : 1.5) + '">' + T.g + '</text>' +
    '<g class="cl" style="transform-origin:150px 115px"><circle cx="150" cy="95" r="44" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="2"/><circle cx="150" cy="80" r="13" fill="#fff"/><path d="M126 120 a24 24 0 0 1 48 0 Z" fill="#fff"/><path d="M150 101 l4 6 -4 13 -4 -13 Z" fill="' + N + '"/>' +
    '<text x="150" y="172" text-anchor="middle" font-family="' + F + '" font-weight="800" font-size="26" fill="#fff">' + T.c + '</text><text x="150" y="194" text-anchor="middle" font-family="' + F + '" font-weight="500" font-size="13" fill="' + MU + '">' + T.cs + '</text></g>' +
    '<g class="tm" style="transform-origin:490px 115px"><circle cx="490" cy="95" r="44" fill="none" stroke="' + G + '" stroke-opacity=".35" stroke-width="2"/>' +
    '<circle cx="468" cy="86" r="9" fill="' + G + '" fill-opacity=".6"/><path d="M452 116 a16 16 0 0 1 32 0 Z" fill="' + G + '" fill-opacity=".6"/><circle cx="512" cy="86" r="9" fill="' + G + '" fill-opacity=".6"/><path d="M496 116 a16 16 0 0 1 32 0 Z" fill="' + G + '" fill-opacity=".6"/>' +
    '<circle cx="490" cy="80" r="12" fill="' + G + '"/><path d="M468 120 a22 22 0 0 1 44 0 Z" fill="' + G + '"/><rect x="512" y="52" width="34" height="20" rx="6" fill="' + TL + '"/><text x="529" y="67" text-anchor="middle" font-family="monospace" font-weight="700" font-size="12" fill="' + N + '">&lt;/&gt;</text>' +
    '<text x="490" y="172" text-anchor="middle" font-family="' + F + '" font-weight="800" font-size="26" fill="' + G + '">' + T.t + '</text><text x="490" y="194" text-anchor="middle" font-family="' + F + '" font-weight="500" font-size="13" fill="' + MU + '">' + T.ts + '</text></g>' +
    '<g class="mpos" transform="translate(190,148)"><g transform="translate(-60,-60)"><path class="arc" d="M88.3 31.7 A40 40 0 1 0 100 60" stroke="#fff" ' + P + '/><path class="bar" d="M54 60 H100" stroke="' + G + '" ' + P + '/><path class="stem" d="M77 62 V78" stroke="' + G + '" ' + P + '/></g></g>' +
    '<g class="word"><text x="262" y="160" font-family="' + M + '" font-size="48" letter-spacing="0.5"><tspan fill="' + TL + '" font-weight="500">Go</tspan><tspan fill="#fff" font-weight="800">Tandem</tspan></text></g>' +
    '<g class="tag"><text x="264" y="196"' + (ar ? ' direction="rtl" text-anchor="end"' : '') + ' fill="' + G + '" font-family="' + F + '" font-weight="600" font-size="' + (ar ? 18 : 15) + '" letter-spacing="' + (ar ? 0 : 1.5) + '">' + T.tag + '</text></g></svg>';
  var box = document.createElement('div');
  box.className = 'gt-anim';
  box.innerHTML = svg;
  host.parentNode.replaceChild(box, host);
  var s = box.querySelector('svg'), q = function (c) { return s.querySelector(c); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function A(e, k, o) { o.fill = 'both'; o.easing = o.easing || 'cubic-bezier(.2,.7,.2,1)'; return e.animate(k, o); }
  function draw(e, d, t) { A(e, [{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: .97, opacity: 1, offset: .04 }, { strokeDashoffset: 0, opacity: 1 }], { duration: d, delay: t }); }
  function fin(e, t) { A(e, [{ opacity: 0, transform: 'translateX(-14px)' }, { opacity: 1, transform: 'translateX(0px)' }], { duration: 650, delay: t }); }
  function hide(e) { e.style.opacity = 0; }
  function finalState() {
    ['.cl', '.tm', '.goal', '.glab', '.ar1', '.ar2'].forEach(function (c) { hide(q(c)); });
  }
  function play() {
    s.querySelectorAll('*').forEach(function (e) { e.getAnimations().forEach(function (a) { a.cancel(); }); });
    var io = 'cubic-bezier(.6,0,.3,1)';
    A(q('.cl'), [{ opacity: 0, transform: 'translate(0px,16px) scale(1)' }, { opacity: 1, transform: 'translate(0px,0px) scale(1)', offset: .2 }, { opacity: 1, transform: 'translate(0px,0px) scale(1)', offset: .75 }, { opacity: 0, transform: 'translate(170px,25px) scale(.25)' }], { duration: 4000, easing: 'linear' });
    A(q('.tm'), [{ opacity: 0, transform: 'translate(0px,16px) scale(1)' }, { opacity: 1, transform: 'translate(0px,0px) scale(1)', offset: .23 }, { opacity: 1, transform: 'translate(0px,0px) scale(1)', offset: .73 }, { opacity: 0, transform: 'translate(-170px,25px) scale(.25)' }], { duration: 3100, delay: 900, easing: 'linear' });
    A(q('.goal'), [{ opacity: 0, transform: 'scale(0)' }, { opacity: 1, transform: 'scale(1.15)', offset: .12 }, { opacity: 1, transform: 'scale(1)', offset: .2 }, { opacity: 1, transform: 'scale(1)', offset: .8 }, { opacity: 0, transform: 'scale(2.2)' }], { duration: 2500, delay: 1900, easing: 'ease-out' });
    A(q('.glab'), [{ opacity: 0 }, { opacity: 1, offset: .2 }, { opacity: 1, offset: .7 }, { opacity: 0 }], { duration: 1900, delay: 2000 });
    [q('.ar1'), q('.ar2')].forEach(function (a, i) { A(a, [{ strokeDashoffset: 1, opacity: 0 }, { strokeDashoffset: .97, opacity: 1, offset: .04 }, { strokeDashoffset: 0, opacity: 1, offset: .5 }, { strokeDashoffset: 0, opacity: 1, offset: .72 }, { strokeDashoffset: 0, opacity: 0 }], { duration: 1300, delay: 2300 + i * 150 }); });
    A(q('.mpos'), [{ transform: 'translate(320px,140px)' }, { transform: 'translate(320px,140px)', offset: .01 }, { transform: 'translate(190px,148px)' }], { duration: 750, delay: 5100, easing: io });
    draw(q('.arc'), 700, 4000); draw(q('.bar'), 350, 4550); draw(q('.stem'), 250, 4800);
    fin(q('.word'), 5450); fin(q('.tag'), 5750);
  }
  if (reduce) { finalState(); return; }
  s.style.cursor = 'pointer';
  s.addEventListener('click', play);
  var go = function () { play(); };
  (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(go, go);
})();
