// One tooltip for the whole page.
//  - Any element with data-tip='{"v":"value","t":"title","s":["line", ...]}' shows it on
//    hover and keyboard focus (the values are also in the tables, so the tip never gates).
//  - A figure[data-rolling] gets a crosshair that snaps to the nearest week.
// Text goes in with textContent only: titles come from the data files.

const tip = document.getElementById('tip');

function fill(data) {
  tip.replaceChildren();
  const add = (cls, text) => {
    if (text == null || text === '') return;
    const el = document.createElement('div');
    el.className = cls;
    el.textContent = text;
    tip.append(el);
  };
  add('t-value', data.v);
  add('t-title', data.t);
  for (const line of data.s ?? []) add('t-sub', line);
}

function place(x, y) {
  tip.hidden = false;
  const r = tip.getBoundingClientRect();
  let left = x + 14, top = y + 14;
  if (left + r.width > window.innerWidth - 8) left = x - r.width - 14;
  if (left < 8) left = 8;
  if (top + r.height > window.innerHeight - 8) top = y - r.height - 14;
  if (top < 8) top = 8;
  tip.style.left = `${left}px`;
  tip.style.top = `${top}px`;
}

function parse(el) {
  const raw = el.getAttribute('data-tip');
  try { return JSON.parse(raw); } catch { return { t: raw }; }
}

function show(el, x, y) { fill(parse(el)); place(x, y); }
function hide() { tip.hidden = true; }

document.addEventListener('pointerover', (ev) => {
  const el = ev.target.closest?.('[data-tip]');
  if (el) show(el, ev.clientX, ev.clientY);
});
document.addEventListener('pointermove', (ev) => {
  const el = ev.target.closest?.('[data-tip]');
  if (el) place(ev.clientX, ev.clientY);
});
document.addEventListener('pointerout', (ev) => {
  const el = ev.target.closest?.('[data-tip]');
  if (el && !el.contains(ev.relatedTarget)) hide();
});
document.addEventListener('focusin', (ev) => {
  const el = ev.target.closest?.('[data-tip]');
  if (!el) return;
  const r = el.getBoundingClientRect();
  show(el, r.left + r.width / 2, r.top + r.height / 2);
});
document.addEventListener('focusout', hide);
window.addEventListener('scroll', hide, { passive: true });

// ---- crosshair on rolling-score charts
for (const fig of document.querySelectorAll('figure[data-rolling]')) {
  const svg = fig.querySelector('svg');
  const cfg = JSON.parse(fig.getAttribute('data-rolling'));
  const pts = cfg.points; // [[x, y, label, value, sub], ...] in viewBox units
  const line = svg.querySelector('.xhair');
  const dot = svg.querySelector('.xdot');
  const move = (clientX, clientY) => {
    const box = svg.getBoundingClientRect();
    const vx = ((clientX - box.left) / box.width) * cfg.w;
    if (vx < cfg.x0 - 10 || vx > cfg.x1 + 10) { leave(); return; }
    let lo = 0, hi = pts.length - 1;
    while (hi - lo > 1) { const mid = (lo + hi) >> 1; if (pts[mid][0] < vx) lo = mid; else hi = mid; }
    const p = Math.abs(pts[lo][0] - vx) <= Math.abs(pts[hi][0] - vx) ? pts[lo] : pts[hi];
    line.setAttribute('x1', p[0]); line.setAttribute('x2', p[0]);
    line.setAttribute('visibility', 'visible');
    dot.setAttribute('cx', p[0]); dot.setAttribute('cy', p[1]);
    dot.setAttribute('visibility', 'visible');
    fill({ v: p[3], t: p[2], s: p[4] ? [p[4]] : [] });
    place(clientX, clientY);
  };
  const leave = () => { line.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); hide(); };
  svg.addEventListener('pointermove', (ev) => move(ev.clientX, ev.clientY));
  svg.addEventListener('pointerleave', leave);
}
