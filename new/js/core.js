/* Core: state, formatting, navigation, charts, sheets, loaders */
const DEF = { phase:1, club:true, clubPh:1, stw:0, ov:{}, rm:'ready', rmDeal:true, rmPms:true,
  user:'full', alloc:'none', acc:false, aif:'none', esop:'tracked', fam:'joined', demat:true, tier:'platinum',
  mkt:'open', mood:'up', time:'auto', us:'added', aa:'active', orders:false, hide:false, offer:'showing', call:'none',
  net:'normal', loader:'normal', nri:false, evt:'open', milestone:false, queue:false,
  /* one section each, see states.js */
  sipLow:true, promo:false, park:true, launch:false, rounds:'open', ipo:'open', pfr:2, glo:'open', pick:'alphagrep', bsk:'none', bnk:'fast', risk:'auto',
  mem:'active', city:'Mumbai', tbl:'open', code:'valid', passes:2, cur:'INR', season:false, taxs:12750, goals:1, nom:false, t_stk:true, t_mf:true, t_nps:true, t_bank:true, t_gold:true,
  pol:'file', term:'test', hlth:'none', spd:'normal', fab:'label', stI:false, gsip:false, bh:true, bsip:false, fdh:false, fdw:'no', fdk:false, nriS:'none', nrc:'UAE' };
let S = structuredClone(DEF);
try { Object.assign(S, JSON.parse(localStorage.getItem('billionsV3') || '{}')); } catch (e) {}
const save = () => { try { localStorage.setItem('billionsV3', JSON.stringify(S)); } catch (e) {} };
const U = {}; // per-screen view state: tabs, filters, form values. Not saved.
const P = {}, A = {}; // screens and actions

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
const ic = (n, c = '') => `<svg class="i ${c}" viewBox="0 0 256 256" aria-hidden="true"><path d="${ICONS[n] || ICONS.question}"/></svg>`;
/* a small isometric tower, n floors high. The app's own way to show progress and rank */
const iso = (n, s = 28, c = 'currentColor') => { const H = 17 + n * 7; return `<svg width="${s}" height="${s * H / 34}" viewBox="0 0 34 ${H}" aria-hidden="true">${Array.from({ length:n }, (_, k) => { const w = 16 - k * 1.5, h = w / 2, y = H - 9 - k * 7; return `<path d="M${17 - w} ${y}L17 ${y + h}V${y + h - 5}L${17 - w} ${y - 5}Z" fill="color-mix(in srgb,${c} 70%,#000)"/><path d="M${17 + w} ${y}L17 ${y + h}V${y + h - 5}L${17 + w} ${y - 5}Z" fill="color-mix(in srgb,${c} 46%,#000)"/><path d="M17 ${y - 5 - h}L${17 + w} ${y - 5}L17 ${y - 5 + h}L${17 - w} ${y - 5}Z" fill="${c}"/>`; }).join('')}</svg>`; };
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
  const c = o.color || (o.dark ? 'var(--b3)' : 'var(--b1)'), g = 'g' + el.id;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}"><defs><linearGradient id="${g}" x1="0" y1="0" x2="0" y2="1"><stop stop-color="${c}" stop-opacity="${o.dark ? .4 : .2}"/><stop offset="1" stop-color="${c}" stop-opacity="0"/></linearGradient></defs>
  ${o.lo ? `<path d="${line(o.hi)}L${o.lo.map((v, i) => X(i).toFixed(1) + ' ' + Y(v).toFixed(1)).reverse().join('L')}Z" fill="${c}" opacity=".14"/>` : `<path d="${line(o.data)}L${W} ${H}L0 ${H}Z" fill="url(#${g})"/>`}
  ${o.cmp ? `<path d="${line(o.cmp)}" fill="none" stroke="${o.dark ? '#ffffff66' : 'var(--off)'}" stroke-width="1.5" stroke-dasharray="3 3"/>` : ''}
  <path class="ln" d="${line(o.data)}" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"/>
  ${(o.marks || []).map(m => `<circle cx="${X(m.i)}" cy="${Y(o.data[m.i])}" r="4" fill="${o.dark ? 'var(--n1)' : 'var(--page)'}" stroke="${c}" stroke-width="2"/>`).join('')}
  <g class="cur" opacity="0"><line y1="0" y2="${H}" stroke="${o.dark ? '#ffffff80' : 'var(--ink)'}" stroke-width="1" stroke-dasharray="2 3"/><circle r="5" fill="${c}" stroke="#fff" stroke-width="2"/></g></svg>`;
  const ln = el.querySelector('.ln'), len = ln.getTotalLength(); if (!el.closest('.still')) ln.style.cssText = `stroke-dasharray:${len};stroke-dashoffset:${len};transition:stroke-dashoffset 1s var(--ease)`; requestAnimationFrame(() => requestAnimationFrame(() => ln.style.strokeDashoffset = 0));
  const cur = el.querySelector('.cur'); let act = false;
  const mv = e => { const b = el.getBoundingClientRect(), f = Math.min(1, Math.max(0, (e.clientX - b.left) / b.width)), i = Math.round(f * (o.data.length - 1)); cur.setAttribute('opacity', 1); cur.children[0].setAttribute('x1', X(i)); cur.children[0].setAttribute('x2', X(i)); cur.children[1].setAttribute('cx', X(i)); cur.children[1].setAttribute('cy', Y(o.data[i])); o.on && o.on(i, o.data[i], el); };
  el.addEventListener('pointerdown', e => { act = true; el.setPointerCapture(e.pointerId); mv(e); });
  el.addEventListener('pointermove', e => { if (act || e.pointerType === 'mouse') mv(e); });
  const end = () => { act = false; cur.setAttribute('opacity', 0); o.off && o.off(el); };
  el.addEventListener('pointerup', end); el.addEventListener('pointercancel', end); el.addEventListener('pointerleave', end);
}
const spark = (seed, p, w = 64, h = 28) => { const d = series(seed, 24, 100, p, 3), lo = Math.min(...d), hi = Math.max(...d); return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d.map((v, i) => (i ? 'L' : 'M') + (i / 23 * w).toFixed(1) + ' ' + (h - 2 - (v - lo) / (hi - lo) * (h - 4)).toFixed(1)).join('')}" fill="none" stroke="${p < 0 ? '#e2422b' : 'var(--b1)'}" stroke-width="1.5"/></svg>`; };
const BL = ['var(--d1)', 'var(--b1)', 'var(--b2)', 'var(--b3)', 'var(--b4)', 'var(--off)', 'var(--off2)'];
const split = (rows, id) => `<div class="bar" data-bar="${id}">${rows.map((r, i) => `<i data-a="bar|${id}:${i}" style="flex:${r[1]} 1 0;background:${r[2] || BL[i % BL.length]}" title="${esc(r[0])}"></i>`).join('')}</div>`;
A.bar = v => { const [id, i] = v.split(':'), b = $(`#pages .pg:not(.off) [data-bar="${id}"]`), was = b.children[i].classList.contains('on'); [...b.children].forEach(x => x.classList.remove('on')); b.classList.toggle('dim', !was); if (!was) b.children[i].classList.add('on'); };

/* ---------- section colours: every page, sheet and loader takes the palette of the section it belongs to ---------- */
const TH = { Metals:'gold', Property:'terra', Esop:'esop', EsGrant:'esop', EsTax:'esop', EsLeave:'esop', EsWords:'esop', Pool:'esop', Private:'private', PastDeals:'private', PastDeal:'private', Startups:'private', Deal:'private', Office:'club', AddUsd:'global', Wallets:'global', Screen:'', RD:'', InsPlan:'teal', PmsFees:'', Drawdowns:'private', Global:'global', Brands:'global', Country:'global', Movers:'global', MarketHours:'global', CorpActs:'global', UsNews:'global', AiStack:'global', Theme:'global', WorldMap:'global', Club:'club', Event:'club', Ticket:'club', ClubStory:'club', Live:'club', ClubCard:'club', ClubPass:'club', Perks:'club', Member:'club', Office:'club', Opening:'club', Saved:'club', Gold:'gold', Silver:'silver', Realty:'terra', Insurance:'teal', Policy:'teal', Quotes:'teal', PlanDetail:'teal', InsTrack:'teal', Journey:'dusk', Tiers:'', Milestone:'dusk', Allocate:'dusk', Risk:'dusk', RiskResult:'dusk', PlanAmt:'dusk', PlanMix:'dusk', Plans:'dusk', PlanOrder:'dusk', Rebalance:'dusk', PlanNotes:'dusk', PlanCompare:'dusk', PlanChanges:'dusk', PlanWithdraw:'dusk' };
const KTH = { deal:'private', gdeal:'private', pre:'private', pfund:'private', us:'global', usetf:'global', gfund:'global', gold:'gold', silver:'silver', reit:'terra' };
const FTH = { esop:'esop', pooljoin:'esop', poolsell:'esop', esbuy:'esop', accredit:'private', angel:'private', interest:'private', us:'global', usbank:'global', addusd:'global', wdusd:'global', pass:'club', vault:'gold', goldsip:'gold', term:'teal', health:'teal', claim:'teal', policy:'teal' };
const themeOf = key => { const [n, a = ''] = key.split(':'), id = a.split(',')[0]; if (n === 'Item' || n === 'Commit' || n === 'Committed' || n === 'Order' || n === 'Compare' || n === 'BookCall') return KTH[(ITEMS.find(x => x.id === id) || {}).kind] || ''; if (n === 'List') return KTH[(LISTS[id] || LISTS.mf)[1].split(',')[0]] || ''; if (n === 'Flow') return FTH[id] || ''; if (n === 'Class') return { us:'global', sup:'private', pvt:'private', pre:'private', gold:'gold' }[id] || ''; return TH[n] || ''; };
const thc = key => { const t = themeOf(key); return t ? ' t-' + t : ''; };

/* ---------- navigation ---------- */
let tab = 'Home', stack = [],  booted = false;
const cur = () => stack[stack.length - 1];
function build(key) {
  const i = key.indexOf(':'), name = i < 0 ? key : key.slice(0, i), arg = i < 0 ? '' : key.slice(i + 1);
  const r = tweak(key, P[name](arg)), el = document.createElement('div'); el.className = 'pg' + (r.dark ? ' dark' : '') + (r.tab ? ' tab' : '') + (r.cls ? ' ' + r.cls : '') + thc(key); el.dataset.key = key;
  el.innerHTML = (r.title != null ? `<div class="hd ${r.float ? 'fl' + (r.sbw ? ' lt' : '') : ''}"><button data-a="back" aria-label="Back">${ic(r.close ? 'x' : 'arrow-left', 's24')}</button><div class="t">${r.title}</div>${r.right || '<span></span>'}</div>` : '') + `<div class="sc">${r.html}</div>` + (r.foot ? `<div class="ft">${r.foot}</div>` : '') + (r.dock ? `<div class="dock">${r.dock}</div>` : '') + (r.over || '');
  el._r = r; return el;
}
function live(el) {
  el.querySelectorAll('.inv5').forEach(t => { const b = t.querySelector('[aria-pressed=true]'); if (b) t.scrollLeft = b.offsetLeft - t.clientWidth / 2 + b.offsetWidth / 2; });
  el.querySelectorAll('.ch').forEach(drawChart); el.querySelectorAll('input[type=range]').forEach(rv);
  const sc = el.querySelector('.sc'); let last = 0;
  if (!sc._b) { sc._b = 1; sc.addEventListener('scroll', () => { const y = sc.scrollTop, r = el._r; sb(el); if (y < 700) el.querySelectorAll('[data-px]').forEach(e => e.style.transform = `translate3d(0,${Math.max(0, y) * e.dataset.px}px,0)`); const fl = el.querySelector('.hd.fl'); if (fl) fl.classList.toggle('on', y > (r.hero || 40)); if (r.tab) { const h = y > last + 4 && y > 80 && y < sc.scrollHeight - sc.clientHeight - 60; if (Math.abs(y - last) > 4) { $('#tabs').classList.toggle('hide', h); const dk = el.querySelector('.dock'); dk && dk.classList.toggle('on', h); const f = $('#fab'); f && f.classList.toggle('hide', h); } last = y; } }); if (el._r.tab) pull(el, sc); }
  el._r.mount && el._r.mount(el); sb(el);
}
const rv = e => e.style.setProperty('--v', (e.value - e.min) / (e.max - e.min) * 100 + '%');
function sb(el) { const y = el.querySelector('.sc').scrollTop, r = el._r; const w = r.dark || el.classList.contains('t-private') || (r.sbw && y < (r.hero || 40)); $('#sbar').classList.toggle('w', !!w); $('#home').classList.toggle('w', !!r.dark || el.classList.contains('t-private')); }
/* pages: a pushed page slides over while the one beneath drifts back and dims; tabs cross-slide in the direction you moved */
const once = (el, c, ms, f) => { el.classList.add(c); setTimeout(() => { el.classList.remove(c); f && f(); }, ms); };
function show(el, anim) { $('#pages').append(el); if (anim) { once(el, anim, 520); once(el, 'enter', 1000); } live(el); chromeUi(); }
function go(key) {
  closeSheet(); const prev = cur(); if (prev && prev.dataset.key === key) return refresh();
  const el = build(key), up = el._r.up; stack.push(el); if (prev) prev.classList.add(up ? 'sunk' : 'under'); show(el, up ? 'in-u' : 'in-r'); setTimeout(() => { if (prev && cur() !== prev) prev.classList.add('off'); }, 500);
}
function back(n = 1) {
  closeSheet(); if (stack.length < 2) { const c = cur(); if (c && !c._r.tab && !c.dataset.key.startsWith('Onb')) home(rootKey(rootFor(c.dataset.key))); return; } const el = stack.pop(); while (--n > 0 && stack.length > 1) stack.pop().remove();
  const p = cur(); p.classList.remove('off'); if (p._dirty) refresh(); const q = cur(); void q.offsetWidth; q.classList.remove('under', 'sunk'); el.style.transform = ''; el.classList.add(el._r.up ? 'out-u' : 'out-r'); setTimeout(() => el.remove(), 420); sb(q); chromeUi();
}
const ORD = ['Home', 'Private', 'Managed', 'Global', 'Funds', 'Metals', 'Fixed', 'Property', 'Allocate', 'Club', 'Portfolio'];
function home(key) {
  closeSheet(); const olds = stack, o = olds.pop(), d = o ? ORD.indexOf(key.split(':')[0]) - ORD.indexOf(o.dataset.key.split(':')[0]) : 0; olds.forEach(e => e.remove()); tab = tabOf(key); const el = build(key); stack = [el];
  $('#tabs').classList.remove('hide'); show(el, d > 0 ? 'in-tr' : d < 0 ? 'in-tl' : 'in-f'); if (o) { slideInd(o, el); o.classList.add(d > 0 ? 'out-tl' : d < 0 ? 'out-tr' : 'out-f'); setTimeout(() => o.remove(), 300); } if (S.net !== 'normal' && booted) skeleton(el); }
const tabOf = k => /^(Private|Managed|Global|Funds|Metals|Fixed|Property)/.test(k) ? 'Invest' : k.split(':')[0];
/* the line under a tab strip slides from the old tab to the new one */
function slideInd(o, el) { const a = o.querySelectorAll('.tb'), b = el.querySelectorAll('.tb'); b.forEach((t, i) => { const x = a[i] && a[i].querySelector('[aria-pressed=true]'), y = t.querySelector('[aria-pressed=true]'); if (!x || !y || a[i].children.length !== t.children.length || x.offsetLeft === y.offsetLeft) return; y.style.cssText += `;--fx:${x.offsetLeft - y.offsetLeft}px;--fw:${x.offsetWidth / y.offsetWidth}`; y.classList.add('mv'); }); }
const plain = h => h.replace(/id="c\d+"/g, '');
function refresh(all) {
  const o = cur(); if (!o) return; const y = o.querySelector('.sc').scrollTop, xs = [...o.querySelectorAll('.rail,.pills,.scr2')].map(e => e.scrollLeft), el = build(o.dataset.key), t = document.createElement('template'); t.innerHTML = o._r.html;
  [...el.querySelector('.sc').children].forEach((c, i) => { const p = t.content.children[i]; c.classList.add(p && plain(p.outerHTML) === plain(c.outerHTML) ? 'still' : 'swap'); });
  const was = [...o.querySelectorAll('.pill,.opt,.rg button,.seg2 button')].map(e => e.getAttribute('aria-pressed')); o.replaceWith(el); stack[stack.length - 1] = el; [...el.querySelectorAll('.pill,.opt,.rg button,.seg2 button')].forEach((e, i) => { if (e.getAttribute('aria-pressed') === 'true' && was[i] === 'false') e.classList.add('pk'); });
  el.querySelectorAll('.rail,.pills,.scr2').forEach((e, i) => { e.style.scrollSnapType = 'none'; e.scrollLeft = xs[i] || 0; e.style.scrollSnapType = ''; }); el.querySelector('.sc').scrollTop = y; o._gone = 1; live(el); if (all !== false) stack.slice(0, -1).forEach(e => e._dirty = true); chromeUi();
  const tb = [...t.content.querySelectorAll('.tb')]; el.querySelectorAll('.tb').forEach((b, i) => { if (!tb[i]) return; const k = [...tb[i].children].findIndex(e => e.getAttribute('aria-pressed') === 'true'), n = b.querySelector('[aria-pressed=true]'), x = b.children[k]; if (!x || !n || x === n) return; n.style.cssText += `;--fx:${x.offsetLeft - n.offsetLeft}px;--fw:${x.offsetWidth / n.offsetWidth}`; n.classList.add('mv'); });
}
/* bottom bar: line icons that stand up into isometric blocks when selected, with a soft glow that follows */
const TABI = { Home:'house', Invest:'chart-bar', Allocate:'stack', Club:'tree-palm', Portfolio:'briefcase' };
const iq = (x, y, z) => [(16 + (x - y) * .866).toFixed(1), (18 + (x + y) * .5 - z).toFixed(1)].join(' '), face = (c, ...p) => `<path class="${c}" d="M${p.map(q => iq(...q)).join('L')}Z"/>`;
const boxy = (x, y, z, w, d, h) => face('f2', [x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]) + face('f3', [x + w, y + d, z], [x + w, y, z], [x + w, y, z + h], [x + w, y + d, z + h]) + face('f1', [x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]);
const ISO = {
  Home:[face('f2', [0, 11, 0], [11, 11, 0], [11, 11, 6], [0, 11, 6]) + face('f3', [11, 11, 0], [11, 0, 0], [11, 0, 6], [11, 5.5, 11.5], [11, 11, 6]) + face('f4', [11, 7.4, 0], [11, 3.6, 0], [11, 3.6, 4.6], [11, 7.4, 4.6]), face('f1', [-.8, 12, 5.4], [11.8, 12, 5.4], [11.8, 5.5, 12.2], [-.8, 5.5, 12.2])],
  Invest:[boxy(-.5, 3, 0, 3.6, 5, 4.5), boxy(3.9, 3, 0, 3.6, 5, 9), boxy(8.3, 3, 0, 3.6, 5, 14)],
  Allocate:[boxy(0, 0, -1, 11, 11, 2.6), boxy(0, 0, 4, 11, 11, 2.6), boxy(0, 0, 9, 11, 11, 2.6)],
  Club:[boxy(0, 0, -1, 11, 11, 2.4), `<path d="M15.6 21.6C16.6 17 16.2 13 15.2 9.6" class="tr"/><path class="f1" d="M15.2 9.8C11.500 5.800 7.200 6.200 5.200 10 8.400 8.400 11.600 8.600 15.200 9.800ZM15.200 9.800C18 5 22.800 4.800 25.600 8.200 22 7.600 18.800 8.200 15.200 9.800ZM15.200 9.800C12.800 11 11 13.400 10.800 16.400 12.800 14 14 12 15.200 9.800Z"/><path class="f3" d="M15.200 9.800C18.600 10.400 21 12.800 21.400 16.200 19.200 13.600 17.400 11.800 15.200 9.800ZM15.200 9.800C13.600 6 14.600 3 17.600 1.800 16.800 4.600 16.200 7 15.200 9.800Z"/>`],
  Portfolio:[boxy(0, 2.5, 0, 12.5, 6, 9) + face('f4', [5, 8.5, 4], [7.6, 8.5, 4], [7.6, 8.5, 6.4], [5, 8.5, 6.4]), `<path d="M${iq(4, 5.5, 9)}L${iq(4, 5.5, 12)}L${iq(8.500, 5.500, 12)}L${iq(8.500, 5.500, 9)}" class="tr"/>`] };
let tabSig = '';
function chromeUi() {
  const c = cur(), r = c._r, t = $('#tabs'), names = ['Home', 'Invest', ...(S.phase > 1 ? ['Allocate'] : []), ...(S.club ? ['Club'] : []), 'Portfolio']; t.classList.toggle('gone', !r.tab); t.inert = !r.tab;
  if (tabSig !== names.join()) { tabSig = names.join(); t.innerHTML = `<i class="gl" style="width:${100 / names.length}%"></i>` + names.map(n => `<button data-a="tab|${n}"><span class="ico">${ic(TABI[n], 'fl')}<svg class="is" viewBox="0 0 32 32" aria-hidden="true">${ISO[n].map((g, k) => `<g style="--k:${k}">${g}</g>`).join('')}</svg></span>${n}</button>`).join(''); }
  if (r.tab) { t.className = c.className.match(/t-\w+/)?.[0] || ''; t.firstElementChild.style.transform = `translateX(${names.indexOf(tab) * 100}%)`; [...t.querySelectorAll('button')].forEach((b, k) => b.setAttribute('aria-current', names[k] === tab)); }
  $('#edge').hidden = stack.length < 2 || !!r.noswipe;
  let f = $('#fab'); f && f.remove(); if (S.stw && S.fab !== 'off' && r.tab && (tab === 'Home' || tab === 'Portfolio')) $('#screen').insertAdjacentHTML('beforeend', `<button id="fab" class="${S.fab}" aria-label="Ask Steward" data-go="Steward">${ic('star-four-f')}${S.fab === 'icon' ? '' : 'Ask Steward'}</button>`);
  if (window.syncPanel) syncPanel();
}
A.tab = n => home(n === 'Invest' ? (U.inv || 'Private') : n);
A.back = () => cur()._r.onBack ? cur()._r.onBack() : back();
A.set = v => { const i = v.indexOf('='); U[v.slice(0, i)] = v.slice(i + 1); refresh(false); };
A.st = v => { const i = v.indexOf('='); let x = v.slice(i + 1); S[v.slice(0, i)] = x === 'true' ? true : x === 'false' ? false : x; save(); refresh(); };
A.toast = m => toast(m);
A.close = () => closeSheet();
A.tog = (k, el) => { U[k] = !on(k, el.dataset.d === '1'); el.setAttribute('aria-pressed', U[k]); };
/* a flow can end on an inner page: put the right tab beneath it, so Back always leads somewhere */
const rootFor = k => ({ private:'Private', global:'Global', club:'Club', gold:'Metals', silver:'Metals', terra:'Property', esop:'Portfolio', dusk:'Allocate' })[themeOf(k)] || tab || 'Home';
const rootKey = r => r === 'Invest' ? U.inv || 'Private' : ORD.includes(r) ? r : 'Home';
A.finish = k => { k = k || 'Portfolio'; stack.slice(0, -1).forEach(e => e.remove()); stack = stack.slice(-1); if (ORD.includes(k.split(':')[0])) return home(k); home(rootKey(rootFor(k))); go(k); };
const on = (k, d) => k in U ? U[k] : d;
const tog = (k, d) => `<button class="tog" data-a="tog|${k}" data-d="${d ? 1 : 0}" aria-pressed="${!!on(k, d)}" aria-label="Toggle"></button>`;
document.addEventListener('click', e => { const t = e.target.closest('[data-a],[data-go]'); if (!t || t.disabled) return; if (t.dataset.go) return go(t.dataset.go); const s = t.dataset.a, i = s.indexOf('|'), f = i < 0 ? s : s.slice(0, i); A[f] && A[f](i < 0 ? '' : s.slice(i + 1), t); });
document.addEventListener('input', e => { if (e.target.type === 'range') rv(e.target); const k = e.target.dataset.in; if (k) { U[k] = e.target.type === 'range' ? +e.target.value : e.target.value; const f = I[e.target.dataset.fn]; f && f(e.target); } });
const I = {};

/* ---------- sheet and toast ---------- */
function sheet(title, html, right = '') { closeSheet(); $('#screen').insertAdjacentHTML('beforeend', `<div id="veil" class="veil" data-a="close"></div><div id="sheet" class="sheet ${cur() ? cur().className.match(/t-\w+/)?.[0] || '' : ''}" role="dialog" aria-label="${esc(title)}"><div class="grab"><div class="gb"></div><div class="sh"><h2>${title}</h2>${right}<button class="ic" data-a="close" aria-label="Close">${ic('x')}</button></div></div><div class="sb">${html}</div></div>`); const s = $('#sheet'); s.querySelectorAll('.ch').forEach(drawChart); s.querySelectorAll('input[type=range]').forEach(rv);
  let y0 = null, d = 0; const g = s.querySelector('.grab'); g.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; y0 = e.clientY; g.setPointerCapture(e.pointerId); s.style.transition = 'none'; s.style.animation = 'none'; }); g.addEventListener('pointermove', e => { if (y0 === null) return; d = Math.max(0, e.clientY - y0); s.style.transform = `translateY(${d}px)`; }); const up = () => { if (y0 === null) return; y0 = null; s.style.transition = ''; if (d > 80) closeSheet(); else s.style.transform = ''; d = 0; }; g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up); }
function closeSheet() { const v = $('#veil'), s = $('#sheet'); [v, s].forEach(e => { if (!e) return; e.removeAttribute('id'); e.style.animation = ''; e.classList.add('bye'); setTimeout(() => e.remove(), 280); }); }
let toT; function toast(m, i = 'check-circle') { $('#toast')?.remove(); $('#screen').insertAdjacentHTML('beforeend', `<div id="toast" class="${cur()?._r.tab ? '' : 'low'}" role="status">${ic(i)}<span>${esc(m)}</span></div>`); clearTimeout(toT); toT = setTimeout(() => { const t = $('#toast'); if (t) { t.classList.add('bye'); setTimeout(() => t.remove(), 280); } }, 2600); }
/* swipe from the left edge to go back; the page follows the finger */
{ const e = $('#edge'); let x0 = null, d = 0, el, p, t0; e.addEventListener('pointerdown', v => { if (stack.length < 2) return; x0 = v.clientX; t0 = v.timeStamp; d = 0; el = cur(); p = stack[stack.length - 2]; p.classList.remove('off'); [el, p].forEach(q => q.style.transition = 'none'); e.setPointerCapture(v.pointerId); });
  e.addEventListener('pointermove', v => { if (x0 === null) return; d = Math.max(0, v.clientX - x0) / ($('#screen').getBoundingClientRect().width / $('#screen').offsetWidth); el.style.transform = `translateX(${d}px)`; p.style.transform = `translateX(${-26 + d / 402 * 26}%)`; });
  const up = v => { if (x0 === null) return; x0 = null; [el, p].forEach(q => q.style.transition = ''); p.style.transform = ''; if (d > 130 || (d > 30 && d / (v.timeStamp - t0) > .5)) { el.style.setProperty('--from', d + 'px'); A.back(); } else { el.style.transform = ''; if (d) setTimeout(() => { if (cur() === el) p.classList.add('off'); }, 450); else p.classList.add('off'); } }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up); }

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

/* ---------- only when the control panel says the connection is slow, failing or offline ---------- */
function skeleton(el) {
  const k = document.createElement('div'); k.className = 'skl'; const b = (w, h, m = 12) => `<div class="sk" style="width:${w};height:${h}px;margin-top:${m}px"></div>`;
  k.innerHTML = b('40%', 24, 0) + b('62%', 52, 40) + b('34%', 16) + b('100%', 120, 32) + [1, 2, 3, 4].map(() => `<div class="row g12 mt24"><div class="sk" style="width:40px;height:40px"></div><div class="w1">${b('60%', 14, 0)}${b('36%', 10, 8)}</div><div class="sk" style="width:64px;height:16px"></div></div>`).join('');
  el.append(k); setTimeout(() => { if (S.net === 'error' || S.net === 'offline') { k.innerHTML = netErr(); return; } k.animate([{ opacity:1 }, { opacity:0 }], 260).onfinish = () => k.remove(); }, S.net === 'slow' ? 2600 : 500);
}
const netErr = () => `<div class="col c" style="height:100%;justify-content:center;align-items:center;gap:12px;padding-bottom:120px"><div class="tile b" style="width:72px;height:72px">${ic(S.net === 'offline' ? 'wifi-slash' : 'plugs', 's28')}</div><h2 style="font:300 24px/30px var(--serif)">${S.net === 'offline' ? 'You’re offline' : 'We couldn’t load this'}</h2><p class="sub" style="max-width:270px">${S.net === 'offline' ? 'Your investments keep working without a connection. We’ll catch up when you’re back.' : 'Your money is safe. This is only a loading problem on our side.'}</p><button class="btn s au mt12" data-a="retry">Try again</button></div>`;
A.retry = () => { S.net = 'normal'; save(); home(cur().dataset.key); toast('Back online'); };
