'use strict';
/* DealRadar — filtering, search, sort and rendering for the hand-checked deals in data.js. */

const DEALS = window.DEALS || [];
const state = { q: '', cat: 'All', store: 'All', disc: 0, sort: 'discount' };

const $ = (id) => document.getElementById(id);
const money = (n) => '$' + (Number.isInteger(n) ? n.toLocaleString('en-US') : n.toFixed(2));

function discount(d) { return Math.round((1 - d.sale / d.regular) * 100); }
function verdict(d) {
  const off = discount(d);
  if (off >= 40) return { key: 'real', label: 'REAL DEAL', cls: 'b-real', rank: 0 };
  if (off >= 25) return { key: 'solid', label: 'SOLID', cls: 'b-solid', rank: 1 };
  return { key: 'mild', label: 'MILD', cls: 'b-mild', rank: 2 };
}

function counts(key) {
  const m = new Map();
  for (const d of DEALS) m.set(d[key], (m.get(d[key]) || 0) + 1);
  return [...m.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
}

function chipRow(el, values, current, onPick, allLabel) {
  el.innerHTML = '';
  const mk = (label, val, n) => {
    const b = document.createElement('button');
    b.className = 'chip' + (current === val ? ' on' : '');
    b.innerHTML = n == null ? label : `${label} <span class="n">${n}</span>`;
    b.onclick = () => { onPick(val); render(); };
    el.appendChild(b);
  };
  mk(allLabel, 'All', DEALS.length);
  for (const [v, n] of values) mk(v, v, n);
}

function card(d) {
  const off = discount(d), v = verdict(d);
  const el = document.createElement('article');
  el.className = 'card';
  el.innerHTML = `
    <div class="c-top"><h3></h3><span class="off">−${off}%</span></div>
    <div class="prices"><span class="sale">${money(d.sale)}</span><span class="was">${money(d.regular)}</span><span class="save">Save ${money(d.regular - d.sale)}</span></div>
    <div class="meta"><span class="store"></span><span>·</span><span class="cat"></span></div>
    <div><span class="badge ${v.cls}">${v.label}</span></div>
    <p class="note"></p>
    <span class="checked">Price checked ${d.checked} · source cross-read before listing</span>
    <a class="go" target="_blank" rel="noopener">See it at the store →</a>`;
  el.querySelector('h3').textContent = d.product;
  el.querySelector('.store').textContent = d.store;
  el.querySelector('.cat').textContent = d.category;
  el.querySelector('.note').textContent = d.note || '';
  el.querySelector('a.go').href = d.url;
  return el;
}

function filtered() {
  const q = state.q.trim().toLowerCase();
  let rows = DEALS.filter((d) =>
    (state.cat === 'All' || d.category === state.cat) &&
    (state.store === 'All' || d.store === state.store) &&
    discount(d) >= state.disc &&
    (!q || (d.product + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)));
  const by = {
    discount: (a, b) => discount(b) - discount(a) || (b.regular - b.sale) - (a.regular - a.sale),
    savings: (a, b) => (b.regular - b.sale) - (a.regular - a.sale),
    priceAsc: (a, b) => a.sale - b.sale,
    priceDesc: (a, b) => b.sale - a.sale,
    verdict: (a, b) => verdict(a).rank - verdict(b).rank || discount(b) - discount(a),
  };
  return rows.sort(by[state.sort]);
}

function render() {
  chipRow($('catChips'), counts('category'), state.cat, (v) => (state.cat = v), 'All categories');
  chipRow($('storeChips'), counts('store'), state.store, (v) => (state.store = v), 'All stores');
  const discEl = $('discChips');
  discEl.innerHTML = '';
  for (const [label, val] of [['Any discount', 0], ['25%+ off', 25], ['40%+ off', 40], ['50%+ off', 50]]) {
    const b = document.createElement('button');
    b.className = 'chip' + (state.disc === val ? ' on' : '');
    b.textContent = label;
    b.onclick = () => { state.disc = val; render(); };
    discEl.appendChild(b);
  }

  const rows = filtered();
  const grid = $('grid');
  grid.innerHTML = '';
  for (const d of rows) grid.appendChild(card(d));
  $('empty').hidden = rows.length > 0;
  const real = rows.filter((d) => verdict(d).key === 'real').length;
  $('resultLine').textContent = `${rows.length} checked deal${rows.length === 1 ? '' : 's'} shown · ${real} rated REAL DEAL`;
}

function renderChrome() {
  const stores = new Set(DEALS.map((d) => d.store)).size;
  const avg = Math.round(DEALS.reduce((s, d) => s + discount(d), 0) / DEALS.length);
  const best = Math.max(...DEALS.map(discount));
  $('topStats').innerHTML =
    `<span class="stat"><b>${DEALS.length}</b> deals checked</span>` +
    `<span class="stat"><b>${stores}</b> stores</span>` +
    `<span class="stat">avg <b>${avg}%</b> off</span>` +
    `<span class="stat">best <b>${best}%</b> off</span>`;
  $('footStats').textContent = `${DEALS.length} deals · ${stores} stores · every price opened and checked by hand`;
  $('checkedStamp').textContent = window.CHECKED_AT || '';

  const seen = new Set();
  const top = [...DEALS].sort((a, b) => discount(b) - discount(a)).filter((d) => {
    if (seen.has(d.category)) return false;
    seen.add(d.category);
    return true;
  }).slice(0, 3);
  $('heroCards').innerHTML = '';
  for (const d of top) {
    const el = document.createElement('div');
    el.className = 'hero-card';
    el.innerHTML = `<span class="hc-k">Top steal · ${d.category}</span><h3></h3>
      <div class="hc-p"><span class="hc-sale">${money(d.sale)}</span><span class="hc-was">${money(d.regular)}</span><span class="hc-off">−${discount(d)}%</span></div>
      <div class="hc-meta">at <b></b> · checked ${d.checked}</div>
      <a target="_blank" rel="noopener">Grab this deal →</a>`;
    el.querySelector('h3').textContent = d.product;
    el.querySelector('.hc-meta b').textContent = d.store;
    el.querySelector('a').href = d.url;
    $('heroCards').appendChild(el);
  }
}

$('q').addEventListener('input', (e) => { state.q = e.target.value; render(); });
$('sort').addEventListener('change', (e) => { state.sort = e.target.value; render(); });
renderChrome();
render();
