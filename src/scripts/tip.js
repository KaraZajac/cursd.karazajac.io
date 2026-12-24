// One tooltip for the whole page.
//  - Any element with data-tip shows it on hover and keyboard focus (the values are also in
//    the tables, so the tip never gates). Its lines are the value (data-tip), a title
//    (data-tip-title) and what is below it: names (data-tip-who), figures (data-tip-sub),
//    a note (data-tip-note). An empty data-tip takes the title of the record drawn after it.
//  - A figure[data-rolling] gets a crosshair that snaps to the nearest week.
// Text goes in with textContent only: titles come from the data files. The other languages
// translate the attributes on the page, and the sentences written here through say().
import { locale, num, say } from './say.js';

const tip = document.getElementById('tip');

function fill(value, title, ...subs) {
  tip.replaceChildren();
  const add = (cls, text) => {
    if (text == null || text === '') return;
    const el = document.createElement('div');
    el.className = cls;
    el.dir = 'auto';
    el.textContent = text;
    tip.append(el);
  };
  add('t-value', value);
  add('t-title', title);
  for (const line of subs) add('t-sub', line);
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

// A long note ends at a word, not in the middle of one. Other languages need more room than English.
const MOST = locale === 'en-US' ? 140 : 190;
const short = (note) => (!note || note.length <= MOST + 10 ? note : `${note.slice(0, MOST + 1).replace(/\s+\S*$/, '').slice(0, MOST)}…`);

function show(el, x, y) {
  const d = el.dataset;
  const sub = [d.tipWho, d.tipSub].filter(Boolean).join(' · ');
  fill(d.tip || el.nextElementSibling?.dataset.title, d.tipTitle, sub, short(d.tipNote));
  place(x, y);
}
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

// 17 Nov 2026 in English, as everywhere on the site; the other languages in their own way
function date(day) {
  const d = new Date(day * 864e5);
  const as = (options) => d.toLocaleDateString(locale, { timeZone: 'UTC', ...options });
  return locale === 'en-US' ? `${d.getUTCDate()} ${as({ month: 'short' })} ${d.getUTCFullYear()}`
    : as({ day: 'numeric', month: locale === 'vi' ? 'long' : 'short', year: 'numeric' });
}

// ---- crosshair on rolling-score charts
for (const fig of document.querySelectorAll('figure[data-rolling]')) {
  const svg = fig.querySelector('svg');
  const cfg = JSON.parse(fig.getAttribute('data-rolling'));
  const pts = cfg.points; // [[x, y, last day of the window, score, outages or cyber events], ...], x and y in viewBox units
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
    fill(
      say("Score {score}", { score: num(p[3]) }),
      say("{n} days to {date}##the stretch of days that ends on this date", { n: cfg.days, date: date(p[2]) }),
      cfg.cyber ? say(p[4] === 1 ? "{n} significant cyber event" : "{n} significant cyber events", { n: p[4] })
        : say(p[4] === 1 ? "{n} significant outage" : "{n} significant outages", { n: p[4] }),
    );
    place(clientX, clientY);
  };
  const leave = () => { line.setAttribute('visibility', 'hidden'); dot.setAttribute('visibility', 'hidden'); hide(); };
  svg.addEventListener('pointermove', (ev) => move(ev.clientX, ev.clientY));
  svg.addEventListener('pointerleave', leave);
}
