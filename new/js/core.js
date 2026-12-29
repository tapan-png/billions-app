/* Core: state, formatting, navigation, charts, sheets, loaders */
const DEF = { phase:1, club:true, clubPh:1, stw:0, ov:{}, rm:'ready', rmDeal:true, rmPms:true,
  user:'full', alloc:'none', acc:false, demat:true, tier:'platinum',
  mkt:'open', mood:'up', time:'auto', us:'new', aa:'active', orders:false, hide:false, offer:'showing', call:'none',
  net:'normal', loader:'normal', nri:false, evt:'open', milestone:false, queue:false };
let S = structuredClone(DEF);
try { Object.assign(S, JSON.parse(localStorage.getItem('billionsV2') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('billionsV2', JSON.stringify(S)); } catch (e) {} };
const U = {}; // per-screen view state: tabs, filters, form values. Not saved.
const P = {}, A = {}; // screens and actions

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[n] || ICONS.question}"/></svg>`;
const chess = (n, s = 28, c = 'currentColor') => `<svg width="${s}" height="${s}" viewBox="${CHESS[n][0]}" fill="${c}" aria-hidden="true"><path d="${CHESS[n][1]}"/></svg>`;
const num = n => Math.round(n).toLocaleString('en-IN');
const L = 1e5, CR = 1e7;
const trim = (n, d) => n.toFixed(d).replace(/\.0+$/, '').replace(/(\.\d*[1-9])0+$/, '$1');
const inr = n => { const a = Math.abs(n), s = n < 0 ? '−' : ''; return s + (a >= CR ? '₹' + trim(a / CR, 2) + ' Cr' : a >= L ? '₹' + trim(a / L, a >= 1e6 ? 1 : 2) + ' L' : '₹' + num(a)); };
const full = n => '₹' + num(n);
const usd = (n, d = 2) => '$' + n.toLocaleString('en-US', { minimumFractionDigits:d, maximumFractionDigits:d });
const mask = (s) => S.hide ? '₹ ••••' : s;
const chg = (p, amt) => `<span class="${p < 0 ? 'dn' : 'up'} m num"><span class="tri ${p < 0 ? 'dn' : ''}"></span>${amt ? (S.hide ? '••••' : amt) + ' (' + Math.abs(p).toFixed(2) + '%)' : Math.abs(p).toFixed(p % 1 ? 2 : 1) + '%'}</span>`;
const big = (n, c = '') => { const t = inr(n).replace('₹', ''); return `<div class="big ${c}"><i>₹</i><span class="cnt">${S.hide ? '••••' : t}</span></div>`; };
const TODAY = new Date(2026, 11, 29);
const day = (o, f = { day:'numeric', month:'short' }) => new Date(2026, 11, 29 + o).toLocaleDateString('en-IN', f);
const wday = o => day(o, { weekday:'short', day:'numeric', month:'short' });
const fv = (p, r, y) => p * Math.pow(1 + r / 100, y);
const sipFv = (m, r, y, step = 0) => { let v = 0, a = m; const i = r / 1200; for (let k = 0; k < y; k++) { for (let j = 0; j < 12; j++) v = (v + a) * (1 + i); a *= 1 + step / 100; } return v; };
const phaseOf = sec => S.ov[sec] || PHASEMAP[sec][S.phase - 1];
const PHASEMAP = { home:[1,2,3,3,3], managed:[1,1,2,3,3], global:[1,1,2,2,2], allocate:[1,1,2,2,2], portfolio:[1,2,3,4,4], profile:[1,2,2,2,2], insurance:[3,3,3,3,4] };
const isNew = () => S.user === 'new';

/* ---------- seeded series ---------- */
const rng = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return () => { h += 0x6D2B79F5; let t = Math.imul(h ^ h >>> 15, 1 | h); t ^= t + Math.imul(t ^ t >>> 7, 61 | t); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
function series(seed, n, end, pct, vol = 1) { const r = rng(seed), a = [0]; for (let i = 1; i < n; i++) a.push(a[i - 1] + (r() - .5) * vol); const d = a[n - 1]; const start = end / (1 + pct / 100), sc = Math.abs(end - start) * .22 / Math.sqrt(n) * 2.2 + end * .0015 * vol; return a.map((v, i) => start + (end - start) * i / (n - 1) + (v - d * i / (n - 1)) * sc); }

/* ---------- charts ---------- */
const CH = {}; let chN = 0;
function chart(o) { const id = 'c' + (++chN); CH[id] = o; return `<div class="ch" id="${id}" style="height:${o.h || 180}px" role="img" aria-label="${esc(o.label || 'Chart')}"></div>`; }
function drawChart(el) {
  const o = CH[el.id]; if (!o || el.dataset.d) return; el.dataset.d = 1;
  const W = el.clientWidth || 362, H = o.h || 180, all = [o.data, ...(o.cmp ? [o.cmp] : [])], lo = Math.min(...all.flat(), ...(o.lo || [])), hi = Math.max(...all.flat(), ...(o.hi || [])), pad = 14;
  const X = i => i / (o.data.length - 1) * W, Y = v => H - pad - (v - lo) / ((hi - lo) || 1) * (H - pad * 2);
  const line = d => d.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).join('');
  const c = o.color || (o.dark ? '#4fc6f7' : '#0157b3'), g = 'g' + el.id;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c}" stop-opacity="${o.dark ? .4 : .2}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>
  ${o.lo ? `<path d="${line(o.hi)}L${o.lo.map((v, i) => X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).reverse().join('L')}Z" fill="${c}" opacity=".14"/>` : `<path d="${line(o.data)}L${W} ${H}L0 ${H}Z" fill="url(#${g})"/>`}
  ${o.cmp ? `<path d="${line(o.cmp)}" fill="none" stroke="${o.dark ? '#ffffff66' : '#b9bec6'}" stroke-width="1.5" stroke-dasharray="3 3"/>` : ''}
  <path class="ln" d="${line(o.data)}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>
  ${(o.marks || []).map(m => `<circle cx="${X(m.i)}" cy="${Y(o.data[m.i])}" r="4" fill="${o.dark ? '#00122d' : '#fff'}" stroke="${c}" stroke-width="2"/>`).join('')}
  <g class="cur" opacity="0"><line y1="0" y2="${H}" stroke="${o.dark ? '#ffffff80' : '#00122d'}" stroke-width="1" stroke-dasharray="2 3"/><circle r="5" fill="${c}" stroke="#fff" stroke-width="2"/></g></svg>`;
  const ln = el.querySelector('.ln'), len = ln.getTotalLength(); ln.style.cssText = `stroke-dasharray:${len};stroke-dashoffset:${len};transition:stroke-dashoffset 1s var(--ease)`; requestAnimationFrame(() => requestAnimationFrame(() => ln.style.strokeDashoffset = 0));
  const cur = el.querySelector('.cur'); let act = false;
  const mv = e => { const b = el.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), i = Math.round(f * (o.data.length - 1)); cur.setAttribute('opacity', 1); cur.children[0].setAttribute('x1', X(i)); cur.children[0].setAttribute('x2', X(i)); cur.children[1].setAttribute('cx', X(i)); cur.children[1].setAttribute('cy', Y(o.data[i])); o.on && o.on(i, o.data[i], el); };
  el.addEventListener('pointerdown', e => { act = true; el.setPointerCapture(e.pointerId); mv(e); });
  el.addEventListener('pointermove', e => { if (act || e.pointerType === 'mouse') mv(e); });
  const end = () => { act = false; cur.setAttribute('opacity', 0); o.off && o.off(el); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', end);
}
const spark = (seed, p, w = 64, h = 28) => { const d = series(seed, 24, 100, p, 3), lo = Math.min(...d), hi = Math.max(...d); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d.map((v, i) => (i ? 'L' : 'M') + (i / 23 * w).toFixed(1) + ' ' + (h - 2 - (v - lo) / (hi - lo) * (h - 4)).toFixed(1)).join('')}" fill="none" stroke="${p < 0 ? '#e2422b' : '#0157b3'}" stroke-width="1.5"/></svg>`; };
const BL = ['#00122d', '#0157b3', '#1596e1', '#4fc6f7', '#96cff0', '#c3cad3', '#8093a8'];
const split = (rows, id) => `<div class="bar" data-bar="${id}">${rows.map((r, i) => `<i data-a="bar|${id}:${i}" style="flex:${r[1]} 1 0;background:${r[2] || BL[i % BL.length]}" title="${esc(r[0])}"></i>`).join('')}</div>`;
A.bar = v => { const [id, i] = v.split(':'), b = $(`#pages .pg:not(.off) [data-bar="${id}"]`), was = b.children[i].classList.contains('on'); [...b.children].forEach(x => x.classList.remove('on')); b.classList.toggle('dim', !was); if (!was) b.children[i].classList.add('on'); };

/* ---------- navigation ---------- */
let tab = 'Home', stack = [], pageN = 0, booted = false;
const roots = {};
const cur = () => stack[stack.length - 1];
function build(key) {
  const i = key.indexOf(':'), name = i < 0 ? key : key.slice(0, i), arg = i < 0 ? '' : key.slice(i + 1);
  const r = P[name](arg), el = document.createElement('div'); el.className = 'pg' + (r.dark ? ' dark' : '') + (r.tab ? ' tab' : '') + (r.cls ? ' ' + r.cls : ''); el.dataset.key = key;
  el.innerHTML = (r.title != null ? `<div class="hd ${r.float ? 'fl' + (r.sbw ? ' lt' : '') : ''}"><button data-a="back" aria-label="Back">${ic(r.close ? 'x' : 'arrow-left', 's24')}</button><div class="t">${r.title}</div>${r.right || '<span></span>'}</div>` : '') + `<div class="sc">${r.html}</div>` + (r.foot ? `<div class="ft">${r.foot}</div>` : '') + (r.over || '');
  el._r = r; return el;
}
function live(el) {
  el.querySelectorAll('.ch').forEach(drawChart); el.querySelectorAll('input[type=range]').forEach(rv);
  const sc = el.querySelector('.sc'); let last = 0;
  if (!sc._b) { sc._b = 1; sc.addEventListener('scroll', () => { const y = sc.scrollTop, r = el._r; sb(el); const fl = el.querySelector('.hd.fl'); if (fl) fl.classList.toggle('on', y > (r.hero || 40)); if (r.tab) { const h = y > last + 4 && y > 80 && y < sc.scrollHeight - sc.clientHeight - 60; if (Math.abs(y - last) > 4) { $('#tabs').classList.toggle('hide', h); const f = $('#fab'); f && f.classList.toggle('hide', h); } last = y; } }); if (el._r.tab) pull(el, sc); }
  el._r.mount && el._r.mount(el); sb(el);
}
const rv = e => e.style.setProperty('--v', (e.value - e.min) / (e.max - e.min) * 100 + '%');
function sb(el) { const y = el.querySelector('.sc').scrollTop, r = el._r; const w = r.dark || (r.sbw && y < (r.hero || 40)); $('#sbar').classList.toggle('w', !!w); $('#home').classList.toggle('w', !!r.dark); }
function show(el, anim) { const box = $('#pages'); box.append(el); if (anim) { el.classList.add(anim); el.addEventListener('animationend', () => el.classList.remove(anim), { once:true }); } live(el); chromeUi(); }
function go(key) {
  closeSheet(); const prev = cur(); if (prev && prev.dataset.key === key) return refresh();
  const el = build(key); stack.push(el); show(el, el._r.up ? 'in-u' : 'in-r'); setTimeout(() => { if (prev && cur() !== prev) prev.classList.add('off'); }, 430);
}
function back(n = 1) {
  closeSheet(); if (stack.length < 2) return; const el = stack.pop(); while (--n > 0 && stack.length > 1) stack.pop().remove();
  const p = cur(); p.classList.remove('off'); if (p._dirty) refresh(); el.classList.add('out-r'); el.addEventListener('animationend', () => el.remove(), { once:true }); setTimeout(() => el.remove(), 500); sb(p); chromeUi();
}
function home(key) { // clear the stack and land on a tab
  closeSheet(); stack.forEach(e => e.remove()); tab = tabOf(key); const el = build(key); stack = [el]; const first = !roots[key]; roots[key] = 1; show(el, 'in-f'); $('#tabs').classList.remove('hide'); if (first && booted) skeleton(el); }
const tabOf = k => /^(Private|Managed|Global|Funds)/.test(k) ? 'Invest' : k.split(':')[0];
function refresh(all) { const o = cur(); if (!o) return; const y = o.querySelector('.sc').scrollTop, xs = [...o.querySelectorAll('.rail,.pills,.scr2')].map(e => e.scrollLeft); const el = build(o.dataset.key); o.replaceWith(el); stack[stack.length - 1] = el; el.querySelectorAll('.rail,.pills,.scr2').forEach((e, i) => { e.style.scrollSnapType = 'none'; e.scrollLeft = xs[i] || 0; e.style.scrollSnapType = ''; }); el.querySelector('.sc').scrollTop = y; live(el); if (all !== false) stack.slice(0, -1).forEach(e => e._dirty = true); chromeUi(); }
function chromeUi() {
  const r = cur()._r, t = $('#tabs'); t.hidden = !r.tab;
  if (r.tab) t.innerHTML = [['Home', 'house'], ['Invest', 'chart-bar'], ...(S.phase > 1 ? [['Allocate', 'intersect-three']] : []), ...(S.club ? [['Club', 'tree-palm']] : []), ['Portfolio', 'briefcase']].map(([n, i]) => `<button data-a="tab|${n}" aria-current="${tab === n}">${ic(tab === n ? i + '-f' : i)}${n}</button>`).join('');
  let f = $('#fab'); f && f.remove(); if (S.stw && r.tab && (tab === 'Home' || tab === 'Portfolio')) $('#screen').insertAdjacentHTML('beforeend', `<button id="fab" data-go="Steward">${ic('star-four-f')}Ask Steward</button>`);
  if (window.syncPanel) syncPanel();
}
A.tab = n => home(n === 'Invest' ? (U.inv || 'Private') : n);
A.back = () => cur()._r.onBack ? cur()._r.onBack() : back();
A.set = v => { const i = v.indexOf('='); U[v.slice(0, i)] = v.slice(i + 1); refresh(false); };
A.st = v => { const i = v.indexOf('='); let x = v.slice(i + 1); S[v.slice(0, i)] = x === 'true' ? true : x === 'false' ? false : x; save(); refresh(); };
A.toast = m => toast(m);
A.close = () => closeSheet();
A.tog = (k, el) => { U[k] = !on(k, el.dataset.d === '1'); el.setAttribute('aria-pressed', U[k]); };
A.finish = k => { stack.forEach(e => e.remove()); stack = []; home(k || 'Portfolio'); };
const on = (k, d) => k in U ? U[k] : d;
const tog = (k, d) => `<button class="tog" data-a="tog|${k}" data-d="${d ? 1 : 0}" aria-pressed="${!!on(k, d)}" aria-label="Toggle"></button>`;
document.addEventListener('click', e => { const t = e.target.closest('[data-a],[data-go]'); if (!t || t.disabled) return; if (t.dataset.go) return go(t.dataset.go); const s = t.dataset.a, i = s.indexOf('|'), f = i < 0 ? s : s.slice(0, i); A[f] && A[f](i < 0 ? '' : s.slice(i + 1), t); });
document.addEventListener('input', e => { if (e.target.type === 'range') rv(e.target); const k = e.target.dataset.in; if (k) { U[k] = e.target.type === 'range' ? +e.target.value : e.target.value; const f = I[e.target.dataset.fn]; f && f(e.target); } });
const I = {};

/* ---------- sheet and toast ---------- */
function sheet(title, html, right = '') { closeSheet(); $('#screen').insertAdjacentHTML('beforeend', `<div id="veil" data-a="close"></div><div id="sheet" role="dialog" aria-label="${esc(title)}"><div class="gb"></div><div class="sh"><h2>${title}</h2>${right}<button class="ic" data-a="close" aria-label="Close">${ic('x')}</button></div><div class="sb">${html}</div></div>`); $('#sheet').querySelectorAll('.ch').forEach(drawChart); $('#sheet').querySelectorAll('input[type=range]').forEach(rv); }
function closeSheet() { $('#veil')?.remove(); $('#sheet')?.remove(); }
let toT; function toast(m, i = 'check-circle') { $('#toast')?.remove(); $('#screen').insertAdjacentHTML('beforeend', `<div id="toast" role="status">${ic(i)}<span>${esc(m)}</span></div>`); clearTimeout(toT); toT = setTimeout(() => $('#toast')?.remove(), 2600); }

/* ---------- counting numbers ---------- */
function countUp(el, to, f = inr, ms = 1100) { const t0 = performance.now(); const st = n => { const k = Math.min(1, (n - t0) / ms), e = 1 - Math.pow(1 - k, 4); el.textContent = f(to * e); if (k < 1 && el.isConnected) requestAnimationFrame(st); }; requestAnimationFrame(st); }
A.hide = () => { S.hide = !S.hide; save(); refresh(); const c = cur().querySelectorAll('.big .cnt'); c.forEach(e => { const t = e.textContent; let k = 0; const g = '0123456789'; const iv = setInterval(() => { e.textContent = t.replace(/[\d•]/g, (ch, i) => i < k ? ch : g[Math.random() * 10 | 0]); if (k++ > t.length) { clearInterval(iv); e.textContent = t; } }, 45); }); };
const eye = () => `<button data-a="hide" aria-label="${S.hide ? 'Show' : 'Hide'} amounts" style="padding:12px;margin:-12px">${ic(S.hide ? 'eye-closed' : 'eye')}</button>`;

/* ---------- pull to refresh: a rupee coin that flips ---------- */
function pull(el, sc) {
  let y0 = null, d = 0; const c = $('#ptr');
  sc.addEventListener('pointerdown', e => { y0 = sc.scrollTop <= 0 ? e.clientY : null; d = 0; });
  sc.addEventListener('pointermove', e => { if (y0 === null || (e.pointerType === 'mouse' && !e.buttons)) return; d = Math.max(0, (e.clientY - y0) * .45); if (d > 6 && sc.scrollTop <= 0) { sc.style.transform = `translateY(${Math.min(d, 90)}px)`; c.style.opacity = Math.min(1, d / 50); c.firstElementChild.style.transform = `rotateY(${d * 6}deg)`; } });
  const up = () => { if (y0 === null) return; y0 = null; sc.style.transition = 'transform .45s var(--ease)'; if (d > 60) { sc.style.transform = 'translateY(70px)'; c.firstElementChild.animate([{ transform:'rotateY(0)' }, { transform:'rotateY(1440deg)' }], { duration:1100, easing:'ease-out' }); setTimeout(() => { sc.style.transform = ''; c.style.opacity = 0; toast(TIPS[Math.random() * TIPS.length | 0].t, 'lightbulb'); }, 1150); } else { sc.style.transform = ''; c.style.opacity = 0; } setTimeout(() => sc.style.transition = '', 1700); };
  sc.addEventListener('pointerup', up); sc.addEventListener('pointercancel', up);
}

/* ---------- skeleton on a tab's first open ---------- */
function skeleton(el) {
  if (S.net === 'normal' && S.loader === 'fast') return; const t = TIPS[pageN++ % TIPS.length];
  const k = document.createElement('div'); k.style.cssText = 'position:absolute;inset:0;background:#fff;z-index:20;padding:calc(var(--sb) + 20px) 20px'; const b = (w, h, m = 12) => `<div class="sk" style="width:${w};height:${h}px;margin-top:${m}px"></div>`;
  k.innerHTML = b('40%', 24, 0) + b('62%', 52, 40) + b('34%', 16) + `<div class="card blue mt32"><div class="row g12">${ic('lightbulb', 's24')}<div><b class="m">${t.t}</b><p class="cap mt4" style="color:#063a6e">${t.d}</p></div></div></div>` + [1, 2, 3, 4].map(() => `<div class="row g12 mt24"><div class="sk" style="width:40px;height:40px"></div><div class="w1">${b('60%', 14, 0)}${b('36%', 10, 8)}</div><div class="sk" style="width:64px;height:16px"></div></div>`).join('');
  el.append(k); $('#sbar').classList.remove('w'); const ms = S.net === 'slow' ? 4200 : 900;
  setTimeout(() => { if (S.net === 'error' || S.net === 'offline') { k.innerHTML = netErr(); return; } k.animate([{ opacity:1 }, { opacity:0 }], 260).onfinish = () => { k.remove(); if (el.isConnected) sb(el); }; }, ms);
}
const netErr = () => `<div class="col c" style="height:100%;justify-content:center;align-items:center;gap:12px;padding-bottom:120px"><div class="tile b" style="width:72px;height:72px">${ic(S.net === 'offline' ? 'wifi-slash' : 'plugs', 's28')}</div><h2 style="font:300 24px/30px var(--serif)">${S.net === 'offline' ? 'You’re offline' : 'We couldn’t load this'}</h2><p class="sub" style="max-width:270px">${S.net === 'offline' ? 'Your investments keep working without a connection. We’ll catch up when you’re back.' : 'Your money is safe. This is only a loading problem on our side.'}</p><button class="btn s au mt12" data-a="retry">Try again</button></div>`;
A.retry = () => { S.net = 'normal'; save(); home(cur().dataset.key); toast('Back online'); };
