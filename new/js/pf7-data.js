const phPf = () => Math.min(4, phaseOf('portfolio'));
/* Portfolio data. One list of holdings feeds every total, list and chart, so each phase and user state always adds up.
   A holding is either bought on Billions (bn) or tracked from somewhere else (ext). key says which link brings it in. */
const EXT_STATES = { s:'stk', m:'mf', n:'nps', b:'bank' };
const early7 = () => phPf() === 1 || S.user === 'ext';   /* phase 1, or someone who hasn't invested here: funds and shares are all held elsewhere */
/* class, name, lakh, gain %, today %, 1 year %, source, held with, key, logo or item, extra */
const Z = 'Zerodha', IC = 'ICICI Direct', CM = 'CAMS', KF = 'KFintech';
/* a few odd rupees on each amount, so the exact figure looks like a real one. Too small to change any rounded figure */
const odd7 = (n, v) => v < 1 && !ten7() ? v : v + ([...n].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 881, 7) * (v >= 10 ? 3 : 1) - 440) / L;
function rows7() {
  const e = early7(), ph = phPf(), R = ten7() ? trows7(e) : !est7() ? lrows7(e) : [
    ['stk', 'HDFC Bank', 23.4, null, .9, 14.2, 0, Z, 's', '#hdfcbank'], ['stk', 'Infosys', 16.7, null, 1.3, 8.6, 0, Z, 's', '#infy'], ['stk', 'Titan', 11.2, null, .4, 6.1, 0, Z, 's', '#titan'], ['stk', 'Larsen & Toubro', 9.6, null, -.6, 11.8, 0, Z, 's', 'lt'], ['stk', 'ICICI Bank', 8.9, null, 1.1, 17.4, 0, Z, 's', 'icicibank'], ['stk', 'Coal India', 7.3, null, -.8, -4.2, 0, Z, 's', 'coalindia'], ['stk', 'Muthoot Finance', 6.4, null, 2.1, 38.5, 0, Z, 's', 'muthoot'], ['stk', 'Embassy REIT', 4.5, null, .1, 9.3, 0, Z, 's', 'embassy'],
    [S.gt ? 'gold' : 'stk', 'Nippon Gold ETF', 4.3, null, -.2, 41, 0, Z, 's', 'nippon'], ['stk', 'Nippon Nifty 50 ETF', 3.7, null, .5, 11.1, 0, Z, 's', 'nippon'],
    ...(e ? [['stk', 'Kotak Mahindra Bank', 12.4, null, .3, 7.7, 0, IC, 's'], ['stk', 'Asian Paints', 9.8, null, -1.2, -9.6, 0, IC, 's'], ['stk', 'Trent', 8.2, null, 1.8, -12.4, 0, IC, 's'], ['stk', 'Tata Motors', 6.6, null, .7, 3.9, 0, IC, 's']]
      : [['stk', 'Banking Leaders', 14.9, 21.4, .9, 14.5, 1, 'Dhan', '', '~squares-four', 'bk:0'], ['stk', 'Consumption Compounders', 9.3, 14.2, -.3, 8.1, 1, 'Dhan', '', '~squares-four', 'bk:1'], ['stk', 'Asian Paints', 7.2, null, -1.2, -9.6, 0, IC, 's'],
        ph > 2 ? ['pre', 'NSE India', 5.6, S.bp ? 38.2 : null, null, null, 0, IC, 's', '', 'bp'] : ['stk', 'Trent', 5.6, null, 1.8, -12.4, 0, IC, 's']]),
    ['mf', 'Parag Parikh Flexi Cap', 28.4, 57.8, .6, 16.9, !e, CM, 'm', '#ppfas'], ['mf', 'ICICI Prudential Multi-Asset', 21.6, 32.7, .2, 15.4, !e, CM, 'm', '#icicimulti'], ['mf', 'HDFC Flexi Cap', 21.2, 46.2, .7, 18.1, 0, CM, 'm', '#hdfcflexi'], ['mf', 'Nippon India Small Cap', 20, 57.3, 1.1, 4.8, !e, KF, 'm', '#nippon'], ['mf', 'Mirae Asset Large Cap', 16.8, 40, .4, 8.7, 0, KF, 'm', '#mirae'], ['mf', 'HDFC Corporate Bond', 9.4, 16, .02, 7.6, 0, CM, 'm', '#hdfcbond'],
    ...(!e && S.tpg === 2 && S.tp !== 'none' ? [['mf', 'HDFC Balanced Advantage', 11.2, 16.7, .3, 13.4, 1, CM, 'm', 'hdfcbank'], ['mf', 'ICICI Prudential Corporate Bond', 7.3, 14.1, .04, 7.9, 1, CM, 'm', 'icicibank']] : []),
    ['sif', 'Altiva Hybrid Long-Short', 14.4, 8.4, .12, 8.4, !e, KF, 'm', 'edelweiss'],
    ['pms', 'Carnelian Contra', 54.2, 8.4, -.3, 8.4, 1, 'Carnelian', '', 'carnelian', '#carnelian'],
    ['pvt', 'Vivriti Diversified Bond Fund II', 28, 12, null, null, 1, 'Billions', '', 'vivriti', 'Deal:5'], ['pvt', 'India Business Excellence Fund IV', 20, 31, null, null, 1, 'Billions', '', 'motilal', 'Deal:6'],
    ['us', 'NVIDIA', 9.8, 133, 2.4, 48, 1, 'US wallet', '', '#nvda'], ['us', 'Apple', 8.1, 35, .8, 12.2, 1, 'US wallet', '', '#aapl'], ['us', 'Alphabet', 7.4, 41, 1.2, 29.6, 1, 'US wallet', '', 'google'], ['us', 'Microsoft', 6.1, 18, .9, 14.4, 1, 'US wallet', '', 'microsoft'], ['us', 'TSMC', 3.4, 52, 1.9, 37.1, 1, 'US wallet', '', 'tsmc'], ['us', 'Amazon', 2.8, -4.2, -.5, -3.1, 1, 'US wallet', '', 'amazon'],
    ['nps', 'Tier 1, HDFC Pension', 31.4, 62, .38, 11.2, 0, 'Protean', 'n', 'hdfcbank'], ['nps', 'Tier 2, HDFC Pension', 4.8, 19, .38, 10.4, 0, 'Protean', 'n', 'hdfcbank'],
    ['sup', 'Rapido', 7.2, 44, null, null, 1, 'Billions', '', 'rapido', 'Deal:0'], ['sup', 'Loop Health', 6, 20, null, null, 1, 'Billions', '', 'loophealth', 'Deal:1'], ['sup', 'Atomberg', 5.5, 10, null, null, 1, 'Billions', '', 'atomberg', 'Deal:2'], ['sup', 'Even Healthcare', 4, 0, null, null, 1, 'Billions', '', 'even', 'Deal:3'], ['sup', 'Halo', 1.5, -70, null, null, 1, 'Billions', '', '', 'Deal:4'],
    ['gold', 'Sovereign gold bonds', 14.6, 62, -.21, 44, 0, Z, 's', '~coins'], ['gold', 'HDFC Gold Fund', 9.3, 41, -.21, 41, 0, CM, 'm', 'hdfcbank'],
    ['bank', 'HDFC Bank •• 8821', 18.38, null, null, null, 0, 'HDFC Bank', 'b', '@HDFC Bank', 'Txns'], ['bank', 'ICICI Bank •• 4410', .42, null, null, null, 0, 'ICICI Bank', 'b', '@ICICI Bank', 'Txns'],
    ['pre', 'PhonePe', 9.6, 35.2, null, null, 1, 'Billions', '', 'phonepe', '#nse'], ['bond', 'REC Ltd 2031', 4, 7.4, .02, 7.35, 0, Z, 's', 'rec'],
    ...(ph > 1 ? [['fd', 'HDFC FD, matures Mar 2028', 6.2, 7.1, null, 7.1, 0, 'HDFC Bank', 'b', '@HDFC Bank'], ['fd', 'Suryoday FD, matures Sep 2027', 3.5, 8, null, 8, 0, 'Suryoday', 'b', 'suryoday']] : []),
    ...(ph > 1 && S.epf ? [['epf', 'EPF, two employers', 22.6, null, null, 8.25, 0, 'EPFO', '', '~umbrella']] : []), ...(ph > 1 && S.prop ? [['re', 'Powai flat', 240, null, null, null, 0, 'Added by you', '', '~house-line']] : [])];
  return R.map(r => ({ c:r[0] === 'stk' && S.pmst === true && r[7] === Z && S.t_stk === true ? 'zz' : r[0], n:r[1], v:Math.round((ten7() && r[0] === 'bank' ? r[2] : ['bank', 're'].includes(r[0]) ? odd7(r[7] + r[0], r[2]) : odd7(r[1], r[2])) * L), g:r[3], p:r[4], y:r[5], bn:!!r[6], at:r[7], k:EXT_STATES[r[8]], lo:r[9] || '', x:r[10] || (r[9]?.[0] === '#' ? r[9] : '') }));
}
let _hk = '', _hv = [];
const hold7_p = (every) => { if (isNew()) return []; const k = [S.lv, phPf(), S.user, S.only && !every, S.gt, S.bp, S.epf, S.prop, S.tpg, S.tp === 'none', S.pmst, S.t_stk, S.t_mf, S.t_nps, S.t_bank].join(); if (k === _hk) return _hv;
  let a = rows7(); const z = a.filter(h => h.c === 'zz'); a = a.filter(h => h.c !== 'zz');
  if (z.length) a.push({ c:'pms', n:'AlphaGrep Multi-Factor', v:z.reduce((s, h) => s + h.v, 0), g:null, p:.7, y:11.2, bn:false, at:Z, k:'stk', lo:'alphagrep', x:'' });
  a = a.filter(h => h.bn ? S.user !== 'ext' : S.user !== 'billions' && !(S.only && !every) && (!h.k || S['t_' + h.k] === true)); _hk = k; return _hv = a; };
const src7 = h => h.bn ? 'On Billions' : h.at;
const acc7_p = () => new Set(hold7_p(1).filter(h => !h.bn && h.at !== 'Added by you' && h.at !== 'Suryoday').map(h => h.at)).size + (S.t_bank === true && S.user !== 'billions' ? 1 : 0);
const AS7 = Object.fromEntries(ASSETS.map(a => [a.id, { ...a, bk:{ ...a.bk }, v0:Object.values(a.bk).reduce((s, v) => s + v, 0) }]));
ASSETS.push({ id:'epf', name:'EPF', icon:'umbrella', v:0, p:0, src:'ext', bk:{ debt:1 } }, { id:'re', name:'Property', icon:'house-line', v:0, p:0, src:'ext', bk:{ re:1 } });
BASE.epf = [1, { debt:1 }]; BASE.re = [1, { re:1 }];
let _ak = '', _av = [];
assets = () => { const h = hold7_p(); if (_ak === _hk && _av.length) return isNew() ? [] : _av; _ak = _hk; const by = {}; h.forEach(x => (by[x.c] = by[x.c] || []).push(x));
  return _av = ASSETS.filter(a => by[a.id]).map(a => { const hs = by[a.id], v = hs.reduce((s, x) => s + x.v, 0), b = AS7[a.id] || { bk:a.bk, v0:1 }, p = hs.reduce((s, x) => s + x.v * (x.p || 0), 0) / v; return { ...a, v, p, hs, bn:hs.filter(x => x.bn).reduce((s, x) => s + x.v, 0), bk:ten7() && BK10[a.id] ? Object.fromEntries(Object.entries(BK10[a.id]).map(([k, q]) => [k, q * v / L])) : a.id === 'pms' ? { eq:v / L } : a.id === 'gold' ? { gold:v / L } : Object.fromEntries(Object.entries(b.bk).map(([k, q]) => [k, q / b.v0 * v / L])) }; }); };
const inv7 = h => h.g == null ? null : h.v / (1 + h.g / 100);
/* everything, whatever the Billions-only switch says */
const all7 = f => { const o = S.only; S.only = false; const r = f(); S.only = o; return r; };

/* after someone links accounts */
const got7 = () => { if (S.user === 'new') S.user = 'ext'; else if (S.user === 'billions') S.user = 'full'; S.t_stk = S.t_mf = S.t_nps = S.t_bank = true; };
[['mf', 'mf'], ['shares', 'stk'], ['bank', 'bank'], ['nps', 'nps']].forEach(([f, k]) => { const o = FL[f].end; FL[f].end = () => { if (isNew() || S.user === 'billions') S.t_stk = S.t_mf = S.t_nps = S.t_bank = false; S['t_' + k] = true; const w = S.user; o(); if (w === 'billions') S.user = 'full'; if (U.ok) U.ok.d = w === 'new' ? `That’s ${inr(total())} so far. Add the rest whenever you like.` : 'Your total has been updated.'; save(); cur()?.dataset.key === 'Success' && refresh(); }; });

/* ---------- what you owe ---------- */
const LO7 = () => lo7().map(x => ({ ...x, out:x.mine ? x.out : odd7(x.n, x.out) }));
const lo7 = () => ten7() ? tlo7() : lv7() === 'start' ? [] : lv7() === 'grow' ? [{ id:'car', n:'Car loan', by:'ICICI Bank', out:6.4, orig:12, r:9.2, emi:24800, ch:3, ic:'car', day:5, from:'ICICI Bank •• 4410', late:S.late }] : lv7() === 'hni' ? [{ id:'home', n:'Home loan', by:'HDFC Bank', out:180, orig:250, r:8.4, emi:280000, ch:0, ic:'house-line', day:5, from:'HDFC Bank •• 8821' }] : [{ id:'home', n:'Home loan', by:'HDFC Bank', out:46.4, orig:60, r:8.5, emi:52400, ch:0, ic:'house-line', day:5, from:'HDFC Bank •• 8821' }, { id:'car', n:'Car loan', by:'ICICI Bank', out:6.4, orig:12, r:9.2, emi:24800, ch:3, ic:'car', day:5, from:'ICICI Bank •• 4410', late:S.late },
  ...(S.user === 'ext' ? [] : [{ id:'laf', n:'Loan against funds', by:'Billions', bn:1, out:8, orig:10, r:10.5, emi:21500, ch:0, ic:'stack', day:5, from:'ICICI Bank •• 4410' }]), ...(S.ml ? [{ id:'fam', n:'Loan from a friend', by:'Added by you', out:5, orig:5, r:0, emi:0, ch:0, ic:'hand-coins', mine:1 }] : [])];
const CC7 = [['HDFC Regalia Gold', '4410', .98, 5, '5 Jan', 4900], ['Amex Platinum Travel', '1009', .62, 2.7, '9 Jan', 3100]];
const loans7 = () => { const a = LO7(); return S.cr ? a : a.filter(x => x.mine || x.bn && S.user !== 'ext'); };
const cards7_p = () => S.cr && ten7() ? CCT7 : S.cr && est7() ? CC7 : [];
const owe7 = () => phPf() > 2 && !isNew() ? (loans7().reduce((s, x) => s + x.out, 0) + cards7_p().reduce((s, c) => s + c[2], 0)) * L : 0;
/* months left and interest still to pay, for a balance, a rate and a monthly payment */
const amo7 = (b, r, e) => { if (!r || !e) return [0, 0]; const i = r / 1200; let n = 0, s = 0; while (b > 1 && n < 600) { const k = b * i; s += k; b = b + k - e; n++; } return [n, s]; };
const end7 = n => new Date(2026, 11 + n, 5).toLocaleDateString('en-IN', { month:'short', year:'numeric' });

/* ---------- who it protects ---------- */
const PO7 = [{ g:'Life', n:'HDFC Life Click 2 Protect', t:'Term life', c:100 * L, p:14200, due:'12 Mar 2027', who:'Rohan', till:'Covers till 2050', by:'HDFC Life', ic:'umbrella' }, { g:'Life', n:'LIC Jeevan Anand', t:'Endowment', c:10 * L, p:62000, due:'4 Jan 2027', who:'Rohan', till:'Matures in 2034', by:'LIC', ic:'piggy-bank', f:'₹62,000 a year for ₹10 L of cover' }, { g:'Health', n:'Niva Bupa ReAssure', t:'Family floater', c:15 * L, p:28400, due:'18 Jan 2027', who:'Rohan, Aditi and two children', till:'Renews every year', by:'Niva Bupa', ic:'heartbeat' }, { g:'Health', n:'Group health cover', t:'From your employer', c:5 * L, p:0, due:'', who:'Rohan and Aditi', till:'Renews with your job', by:'Employer', ic:'buildings', f:'Ends if you change jobs' }, { g:'Motor', n:'ICICI Lombard Private Car', t:'Comprehensive, Hyundai Creta', c:11.2 * L, p:18400, due:'14 Feb 2027', who:'MH 02 FN 4410', till:'Renews every year', by:'ICICI Lombard', ic:'car' }];
const pos7 = () => ten7() ? POT7 : PO7;
const pol7 = () => phPf() > 3 && S.pol === 'file' && !isNew() ? pos7() : [];
const cov7 = g => pol7().filter(p => p.g === g).reduce((s, p) => s + p.c, 0);
const ann7 = (y, r = .02) => (1 - Math.pow(1 + r, -y)) / r;
const LIQ = ['stk', 'mf', 'pms', 'us', 'gold', 'bank', 'sif', 'fd', 'bond'];
const need7 = () => { const e = +on('cvE', { start:1, ten:.5, grow:1, est:2, hni:4 }[lv7()]) * L, y = +on('cvY', 25), g = +on('cvG', ten7() ? .2 : 1.2) * CR, l = owe7(), i = on('cvI', true) ? all7(() => assets().filter(a => LIQ.includes(a.id)).reduce((s, a) => s + a.v, 0)) : 0, x = e * 12 * ann7(y); return { x, g, l, i, n:Math.max(0, Math.round((x + g + l - i) / L) * L) }; };
const hneed7 = () => (+on('chC', ten7() ? 15 : 25) + 5 * +on('chK', ten7() ? 0 : 2)) * L;

/* ---------- where it's going ---------- */
/* growth a year assumed before you stop. The ₹10 L person uses 10, the same as Invest */
const gr7 = () => ten7() ? 10 : 11;
const fi7 = () => { const age = +on('fiA', ten7() ? 29 : 36), exp = +on('fiE', LV7[lv7()].exp) * L, sip = +on('fiS', LV7[lv7()].sip) * L, T = S.fire === 'early' ? 40 : +on('fiT', ten7() ? 60 : 50), life = 85, v = all7(total) - (phPf() > 2 ? owe7() : 0), at = r => fv(v, gr7(), r - age) + sipFv(sip, gr7(), r - age), nd = r => exp * 12 * 1.06 ** (r - age) * ann7(life - r, 1.08 / 1.06 - 1);
  let E = null; for (let r = age + 1; r < 76; r++) if (at(r) >= nd(r)) { E = r; break; } let b = at(T), out = null; for (let r = T; r < life; r++) { b = b * 1.08 - exp * 12 * 1.06 ** (r - age); if (b < 0) { out = r; break; } } return { age, exp, sip, T, life, E, out, at, nd, v }; };
const pro7 = (y, r = gr7()) => { const v = all7(total); return fv(v, r, y) + sipFv(+on('fiS', LV7[lv7()].sip) * L, r, y); };

/* ---------- the plan: mutual funds and one SIF, chosen for a goal ---------- */
const TP7 = [{ g:'Retirement', yr:2040, sip:1, at:'12 December', f:[['Parag Parikh Flexi Cap', 'Flexi cap', 28.4, 28, 'ppfas'], ['ICICI Prudential Multi-Asset', 'Multi asset', 21.6, 22, 'icicimulti'], ['Nippon India Small Cap', 'Small cap', 20, 10, 'nippon'], ['Altiva Hybrid Long-Short', 'SIF, hybrid', 14.4, 12, '']], sk:[['UTI Nifty 50 Index', 14, 'You already hold Mirae Asset Large Cap'], ['Kotak Flexicap', 14, 'You already hold HDFC Flexi Cap']],
  d:[['stack', 'Two funds left out', 'Mirae Asset Large Cap and HDFC Flexi Cap, which you hold elsewhere, do the same job.'], ['trend-up', 'More in small companies', 'From 10% to 24%. You’re 14 years away, so there’s time for the swings.'], ['scales', 'A bigger cushion', 'The long-short fund goes from 12% to 17%. It fell less than the market in August.']], pn:2 },
  { g:'Ira’s college', yr:2036, sip:.4, at:'4 December', f:[['HDFC Balanced Advantage', 'Balanced advantage', 11.2, 60, ''], ['ICICI Prudential Corporate Bond', 'Corporate bond', 7.3, 40, '']], sk:[], d:[['hourglass', 'Moves to steadier funds from 2033', 'A year earlier than the model plan, so a late fall touches less of the fees.'], ['coins', 'Company bonds instead of government bonds', 'They swing less when interest rates move.']], pn:1 }];
const TPS7 = () => ten7() ? TPT7 : TP7;
const tpv7 = g => g.f.reduce((s, x) => s + Math.round(odd7(x[0], x[2]) * L), 0);
/* with two goals one is always the model plan and the other tailored */
const tps7 = i => i ? (['tailored', 'rebal'].includes(S.tp) ? 'model' : 'tailored') : S.tp;
FL.manual.end = () => { const h = on('manual0', 'A home or land') === 'A home or land'; if (h) S.prop = true; if (isNew()) S.user = 'ext'; save(); success({ k:'Added', t:h ? ten7() ? 'The plot counts now' : 'The flat counts now' : 'Added', d:h ? `${ten7() ? '₹14 L' : '₹2.4 Cr'}, valued by you. Your total is ${inr(total())}.` : 'We’ll remind you to update its value once a year.', to:'Portfolio' }); };
