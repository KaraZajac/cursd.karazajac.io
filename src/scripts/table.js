// Filter and sort the outage tables. Rows carry their values in data- attributes.
import { say } from './say.js';

for (const table of document.querySelectorAll('table[data-filterable]')) {
  const form = document.querySelector(`form[data-filters-for="${table.id}"]`);
  const body = table.tBodies[0];
  const rows = [...body.rows];
  const out = form?.querySelector('output');

  const apply = () => {
    if (!form) return;
    const f = new FormData(form);
    const q = String(f.get('q') ?? '').trim().toLowerCase().split(/\s+/).filter(Boolean);
    const sev = Number(f.get('sev') ?? 2);
    // every other control filters on the row's data attribute of the same name
    const picks = [...f.entries()].filter(([k, v]) => k !== 'q' && k !== 'sev' && v !== '');
    let shown = 0;
    for (const r of rows) {
      const d = r.dataset;
      const ok = Number(d.sev) >= sev && q.every((w) => d.text.includes(w))
        && picks.every(([k, v]) => String(d[k] ?? '').split(' ').includes(v));
      r.hidden = !ok;
      if (ok) shown++;
    }
    if (!out) return;
    const n = rows.length, all = shown === n;
    out.textContent = table.dataset.catalog === 'cyber'
      ? all ? say("{n} cyber events", { n }) : say("{shown} of {n} cyber events", { shown, n })
      : all ? say("{n} outages", { n }) : say("{shown} of {n} outages", { shown, n });
  };
  form?.addEventListener('input', apply);
  form?.addEventListener('change', apply);

  // a link to one outage opens it, and clears filters that would hide it
  const open = () => {
    const id = decodeURIComponent(location.hash.slice(1));
    const row = id && document.getElementById(id);
    if (!row || !rows.includes(row)) return;
    if (row.hidden && form) { form.reset(); apply(); }
    row.querySelector('details')?.setAttribute('open', '');
    row.scrollIntoView({ block: 'center' });
  };
  window.addEventListener('hashchange', open);
  open();

  for (const th of table.tHead.rows[0].cells) {
    const key = th.dataset.key;
    const btn = th.querySelector('button');
    if (!key || !btn) continue;
    btn.addEventListener('click', () => {
      const dir = th.getAttribute('aria-sort') === 'descending' ? 'ascending' : 'descending';
      for (const c of table.tHead.rows[0].cells) c.removeAttribute('aria-sort');
      th.setAttribute('aria-sort', dir);
      const val = (r) => {
        const v = r.dataset[key];
        if (key === 'date') return v;
        return v === '' ? -Infinity : Number(v);
      };
      const sorted = [...rows].sort((a, b) => {
        const x = val(a), y = val(b);
        const c = x < y ? -1 : x > y ? 1 : (a.dataset.date < b.dataset.date ? 1 : -1);
        return dir === 'ascending' ? c : -c;
      });
      body.append(...sorted);
    });
  }
}
