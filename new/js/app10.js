/* ---------- the ₹10 L person, on the pages outside Home, Invest and Portfolio ----------
   Home, Invest and Portfolio bring their own version. Everyone else sees these pages exactly as before. */
wrap10();
[['LD', LD], ['CV6', CV6], ['BACK', BACK], ['NT', NT], ['TKLV', TKLV], ['BODY6', BODY6], ['PV7', PV7], ['TL7', TL7], ['W6', W6]].forEach(([k, o]) => { if (T10[k]) o.ten = T10[k]; });
const TENSIP = 15000, sipMo = () => isTen() ? TENSIP : 110000, planV = ph => (isTen() ? 5.8 : ph > 1 ? 84.4 : 26.4) * L, eqTen = o => isTen() ? .89 : o;
const tenRm = () => [[it('ppfas'), 50000, 'You asked where a bonus could go. You own this one already.'], ...(S.rmPms ? [[it('hdfcbond'), 30000, 'You asked what a debt fund looks like. This is one.']] : [])];
/* words and amounts on each page: [find, put] */
const TENT = {
  Milestone:[['2 years and 7 months', '4 years and 10 months']],
  RMProfile:[['You talked about school fees and retiring at 52', 'You talked about a first home and your ESOPs'], ['she read all 45', 'she read all nine'], ['Mutual funds and PMS, with reasons', 'Mutual funds, with reasons']],
  RmBasket:[['sleep well, and be done by 52', 'keep it simple, and get to ₹50 L'], ['I’ve swapped one fund and lowered the PMS amount since we spoke.', 'I’ve swapped one fund since we spoke.']],
  StReport:[['A strong year, with a few funds behind', 'A steady year, built by your SIPs'], ['Your PMS has kept turnover low.', 'All 36 SIPs went through.'], ['Mirae Large Cap has trailed three years running. Three funds do one fund’s job, and you pay ₹38,000 a year extra for it.', 'Two flexi cap funds hold many of the same shares. HDFC Bank is in both, and you own it directly too.'], ['Look at the fund switch', 'Look at the two funds you asked about']],
  StBasket:[['ICICI Prudential Large Cap Fund', 'ICICI Prudential Large Cap Fund'], ['Switch from Mirae', 'You asked about large caps'], ['₹16.8 L', '₹50,000'], ['₹10 L', '₹30,000']],
  StHistory:[['What does ₹14 L earn in savings?', 'What does ₹2 L earn in savings?']],
  Steward:[['What does ₹14 L earn in savings?', 'What does ₹2 L earn in savings?', 1]],
  Demat:[['18.4', '3.2'], [/Shares held(.*?)6</, 'Shares held$1&4<'.replace('&', '')]],
  Rebalance:[['₹1,840', '₹210'], ['₹4.4 L', '₹30,000']],
  PlanChanges:[['₹3.8 L', '₹42,000'], ['₹6,120', '₹680']],
  PlanWithdraw:[['max="40"', 'max="5"'], [/₹18,400|₹24,900|₹4,200/, m => ({ '₹18,400':'₹1,150', '₹24,900':'₹1,640', '₹4,200':'₹310' })[m]]],
  Allocate:[['Two people, same ₹50 L', 'Two people, same ₹10 L', 1], ['₹1.42 Cr', '₹28.4 L', 1], ['₹1.28 Cr', '₹25.6 L', 1]],
  RiskResult:[[/Today you hold about 64% in shares[^<]*/, 'Today you hold about 89% in shares, counting your funds.']],
  Profile:[['>₹5 L<', '>₹0<'], ['4 SIPs', '3 SIPs', 1]],
  Associates:[[/<button class="li tap" data-go="Associate:1">.*?<\/button>/s, '']],
  'Flow:us':[['₹48,00,000', '₹18,00,000', 1]]
};
const TMISS = new Set();
const swapT = (k, r) => { const [n, a] = k.split(':'), t = TENT[n + ':' + a] || TENT[n]; if (!t || !isTen()) return r; for (const [f, to, opt] of t) { let hit = 0; ['html', 'foot'].forEach(q => { if (!r[q]) return; const b = f instanceof RegExp ? r[q].replace(new RegExp(f.source, f.flags.includes('g') ? f.flags : f.flags + 'g'), to) : r[q].split(f).join(to); if (b !== r[q] || f === to) hit = 1; r[q] = b; }); if (!hit && !opt) TMISS.add(k + ' ' + f); } return r; };
Object.keys(P).forEach(n => { const o = P[n]; P[n] = a => { const r = o(a); if (!isTen() || !r) return r; swapT(n + (a ? ':' + a : ''), r); return r; }; });

{ const o = P.RmChanges; P.RmChanges = a => { const r = o(a); if (!isTen()) return r; const t = document.createElement('template'); t.innerHTML = r.html; const c = [...t.content.querySelectorAll('.card')]; c[0].remove(); c[1].remove(); t.content.querySelector('.sub').textContent = 'One move. The tax on it is about ₹900.'; const d = c[3].querySelector('p'); d.textContent = 'One fund fewer to follow. Both are flexi cap funds, and many of their largest holdings are the same.'; c[3].querySelector('b').textContent = 'What changes'; r.html = t.innerHTML; return r; }; }
{ const o = P.Forecast; P.Forecast = a => isTen() ? P.Future(a) : o(a); }
{ const o = P.Drawdowns; P.Drawdowns = a => isTen() && S.aif !== 'done' ? { title:'Angel fund', html:empty('vault', 'Nothing called yet', 'Once you join a fund, each call for money shows here with its date.') } : o(a); }
{ const o = A.rmGo; A.rmGo = () => isTen() ? load({ steps:['Placing your orders', 'Telling Ananya'], quiz:1 }, () => success({ k:'Orders placed', t:'That’s a plan in motion', d:'Ananya will check in once everything settles.', amt:tenRm().reduce((t, x) => t + x[1], 0), steps:[['Mutual fund orders', 'Today'], ['Units in your name', 'In 2 working days']], to:'Portfolio' })) : o(); }

/* lists and starting numbers that pages read directly. Swapped when the person changes, and put back for everyone else */
const TENL = [
  [GOALS, [['A first home', 'house-line', 2033, .2, .015], ['A long break', 'airplane-tilt', 2030, .05, .005], ['Stop working at 60', 'umbrella', 2057, 7, .038]]],
  [CHAP, [CHAP[0], CHAP[1],
    ['June 2024', 'The day you did nothing', 'Election results. The market fell 6% before lunch. You opened the app twice, closed it twice, and went for a walk.', 'It came back in three trading days', 3.2 * L, 2],
    ['April 2025', 'A raise, and a habit', 'The new salary landed on a Tuesday. By Friday your SIPs had gone from ₹8,000 to ₹15,000, before you could miss the difference.', 'Three SIPs, one date', 5.1 * L, 3],
    ['February 2026', 'The phone in your hand', 'You bought a little Apple, then a fund that owns 500 American companies. It felt odd to own the maker of the thing you were holding.', 'First US shares', 7.4 * L, 4],
    ['November 2026', 'Ten', '₹10 L. The first lakh took fourteen months. The last one took under three, with your SIPs doing most of the lifting.', 'You became an Operator', 10 * L, 5]]],
  [MILES, [MILES[0], MILES[1], { ...MILES[2], v:3.2 * L }, { y:'Apr 2025', t:'SIPs up to ₹15,000', d:'From ₹8,000 a month, in the week of your raise.', v:5.1 * L, ic:'arrows-clockwise' }, { y:'Feb 2026', t:'First US shares', d:'Apple, then the Vanguard S&P 500 ETF.', v:7.4 * L, ic:'globe' }, { y:'Nov 2026', t:'Crossed ₹10 L', d:'The first lakh took 14 months. The last took under three.', v:10 * L, ic:'trophy' }]],
  [RPT['For your tax return'], RPT['For your tax return'].map(x => x[0] === 'Dividends and interest' ? [x[0], '₹4,120 this year', x[2]] : x)],
  [RPT.Costs, [['Fees paid', '₹6,900, item by item', 'fy'], ['What Billions earned', 'Commission from your funds', 'fy']]],
  [SQ.sip, [SQ.sip[0], () => `On <b class="m">5 January</b>: ₹15,000 across your three funds, by autopay from HDFC Bank.`, 'See your SIPs', 'Orders']],
  [SQ.risk, [SQ.risk[0], () => `About 89% of your money is in shares, counting your funds. A 2020-style crash would take about <b class="m">${inr(total() * .34)}</b> off for 8 months.`, 'Run the storm test', 'Storm']],
  [SQ.idle, ['What does ₹2 L earn in savings?', () => `About ₹500 a month at 3%. Liquid funds have paid about 6.8% this year, which would be around ₹1,130. They’re mutual funds, so the value can move.`, SQ.idle[2], SQ.idle[3]]],
  [SQ.dup, [SQ.dup[0], () => `Your two flexi cap funds share <b class="m">38%</b> of the same stocks. HDFC Bank is in both, and you own it directly too.`, 'Open the X-ray', 'Xray']],
  ...Object.entries({ sip:[15000, 15, 12, 10], lump:[100000, 10, 12], wd:[50 * L, 30000, 9], fire:[36, 60000, 15000, 11], home:[80 * L, 7, 20, 11], emi:[50 * L, 20, 8.5, 1], term:[18 * L, 50000, 20, 0] }).map(([k, d]) => [CAL[k][2], CAL[k][2].map((q, i) => { const z = [...q]; z[4] = d[i]; if (k === 'fire' && i === 2) z[3] = 5000; return z; })])
].map(([a, t]) => [a, t, [...a]]);
const TENU = { pa:3, pwv:1 }; let wasTen = false;
/* called whenever the person changes */
const tenOn = () => { if (isTen() === wasTen) return; wasTen = isTen(); TENL.forEach(([a, t, o]) => a.splice(0, a.length, ...(wasTen ? t : o))); Object.keys(U).filter(k => /^cal/.test(k)).forEach(k => delete U[k]); Object.entries(TENU).forEach(([k, v]) => { if (wasTen) U[k] = v; else delete U[k]; }); delete U.chat; };
