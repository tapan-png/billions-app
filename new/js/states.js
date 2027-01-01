/* Section states: settings the control panel offers on each screen, and what they change.
   build() passes every screen through tweak(), so the screens themselves stay simple. At its default a setting changes nothing. */
const TW = {}, CURX = { INR:[1, '₹'], USD:[83.8, '$'], AED:[22.8, 'AED '], GBP:[106, '£'] }, CURN = { INR:'Rupees', USD:'US dollars', AED:'UAE dirhams', GBP:'British pounds' };
const add = (e, where, h) => { if (e) e.insertAdjacentHTML(where, h); };
const secBy = (t, txt) => [...t.querySelectorAll('.sec')].find(s => { const h = s.querySelector('.h span'); return h && h.textContent.startsWith(txt); });
const rowBy = (t, txt) => [...t.querySelectorAll('.li')].find(s => s.textContent.includes(txt));
const swap = (t, a, b) => { const w = document.createTreeWalker(t, 4); while (w.nextNode()) if (w.currentNode.data.includes(a)) w.currentNode.data = w.currentNode.data.split(a).join(b); };
const bar = (icon, t, d, cta, to, c = 'b') => `<button class="fresh ${c}" ${to.includes('|') ? 'data-a' : 'data-go'}="${to}"><span class="fic">${ic(icon)}</span><span class="w1"><b>${t}</b><span>${d}</span></span><em>${cta}</em></button>`;
const quiet = (icon, t, d, cta, to) => `<div class="card gr mt16"><span style="color:var(--b1)">${ic(icon, 's24')}</span><b class="m mt12" style="display:block;font-size:16px">${t}</b><p class="sub mt4">${d}</p><button class="btn s t au mt16" ${to.includes('|') ? 'data-a' : 'data-go'}="${to}">${cta}</button></div>`;
/* rupees to another currency, for Portfolio only. Works on finished text, so every figure on the page moves together */
const fxOne = (m, n, u) => { const [r, s] = CURX[S.cur], v = parseFloat(n.replace(/,/g, '')) * (u === 'Cr' ? 1e7 : u === 'L' ? 1e5 : 1) / r; return s + (v >= 1e6 ? trim(v / 1e6, 2) + 'M' : v >= 1e4 ? Math.round(v / 1e3) + 'k' : Math.round(v).toLocaleString('en-US')); };
const fxH = h => S.cur === 'INR' ? h : h.replace(/<i>₹<\/i>(<span class="cnt">)?([\d.,]*\d)(?: ?(Cr|L)\b)?/g, (m, a, n, u) => { const x = fxOne(m, n, u), s = CURX[S.cur][1]; return `<i>${s}</i>${a || ''}${x.slice(s.length)}`; }).replace(/₹([\d.,]*\d)(?: ?(Cr|L)\b)?/g, fxOne).replace(/<i>₹<\/i>/g, `<i>${CURX[S.cur][1]}</i>`).replace(/₹ ?••••/g, CURX[S.cur][1] + '••••');
const FXP = /^(Portfolio|Class|Allocation|Goal)$/;
function tweak(key, r) {
  const i = key.indexOf(':'), n = i < 0 ? key : key.slice(0, i), a = i < 0 ? '' : key.slice(i + 1);
  if (TW[n]) { const t = document.createElement('template'); t.innerHTML = r.html; TW[n](t.content, a, r); r.html = t.innerHTML; }
  if (r.cut) { const t = document.createElement('template'); t.innerHTML = r.html; [...t.content.querySelectorAll('[data-sec-id],[data-part]')].forEach(e => { if ((e.dataset.secId || e.dataset.part) !== r.cut) e.remove(); }); r.html = t.innerHTML; }
  if (S.cur !== 'INR' && FXP.test(n)) { r.html = fxH(r.html); const m = r.mount; r.mount = el => { if (m && S.cur === 'INR') m(el); }; }
  return r;
}
const hasPlan = () => S.alloc === 'invested' || S.alloc === 'due';
const tracked = id => S['t_' + id] == null || S['t_' + id] === true;
const NOTR = [['stk', 'Shares and ETFs', 'Shares', 'Flow:find:0', 'chart-line-up'], ['mf', 'Mutual funds', 'Mutual funds', 'Flow:mf', 'chart-pie-slice'], ['nps', 'NPS', 'NPS', 'Flow:find:0', 'umbrella'], ['bank', 'Bank accounts', 'Banks', 'Flow:bank', 'bank'], ['gold', 'Gold', 'Others', 'Flow:manual', 'coins']];
const CIT = { Mumbai:'Lower Parel, Mumbai', Bengaluru:'Indiranagar, Bengaluru', 'Delhi NCR':'Mehrauli, Delhi NCR' };
const tblN = () => ({ open:4, few:1, full:0, invite:4 }[S.tbl]);

/* ---- Home ---- */
TW.Home = t => {
  if (!isNew()) {
    if (!S.sipLow) rowBy(t, 'may bounce')?.remove();
    const need = secBy(t, 'Needs you');
    if (S.esop === 'open') add(need.querySelector('.h').nextElementSibling, 'afterbegin', nav('hand-coins', 'Your Razorpay sale window is open', 'Decide by 15 January', 'Esop'));
    if (S.alloc === 'due') add(need.querySelector('.h').nextElementSibling, 'afterbegin', nav('intersect-three', 'Your mutual fund plan has drifted', 'Shares grew 4 points past the plan', 'Rebalance'));
    if (S.alloc === 'saved') add(need.querySelector('.h').nextElementSibling, 'afterbegin', nav('bookmark-simple', 'Your plan is saved, not started', 'Nothing is invested yet', 'Allocate'));
    if (['paid', 'test', 'repriced'].includes(S.term) && phaseOf('insurance') > 3 && S.term !== 'test') add(need.querySelector('.h').nextElementSibling, 'afterbegin', nav('umbrella', S.term === 'paid' ? 'Book your health check' : 'HDFC Life changed your price', S.term === 'paid' ? 'The last step for your life cover' : 'You can say no and get everything back', 'InsTrack'));
    if (S.t_mf === 'fetch' && S.user === 'full') add(need.querySelector('.h').nextElementSibling, 'afterbegin', nav('arrows-clockwise', 'Fetching your mutual funds', 'Your total will go up when they arrive', 'Linked'));
  }
  if (S.user === 'ext') swap(t, 'On Billions', 'Held elsewhere');
  if (S.pol === 'none') swap(t, 'You’re covered for ₹1 Cr.', 'You don’t have life cover yet.');
  if (S.club) swap(t, 'Sat 10 Jan, Mumbai. 4 seats left.', `Mon 12 Jan, ${S.city}. ${{ open:'4 seats left', few:'1 seat left', full:'Full, with a waitlist', invite:'By invite' }[S.tbl]}.`);
  if (S.promo) { const s = t.querySelector('.rail')?.closest('.sec') || t.firstElementChild; add(s, 'afterend', `<div class="sec t32 promo"><div class="card blue" style="position:relative;padding-right:52px"><b class="m" style="font-size:16px">Bring a friend. You both get ₹2,500 in a fund</b><p class="mt4" style="color:var(--b1dd)">Three of your friends are already here.</p><button class="btn s au mt16" data-go="Invite">Invite someone</button><button data-a="promoX" aria-label="Dismiss" style="position:absolute;right:4px;top:4px;padding:12px">${ic('x', 's16')}</button></div></div>`); }
};
A.promoX = () => { S.promo = false; save(); refresh(); };
const noSip = t => { [...t.querySelectorAll('.card')].filter(c => /may bounce|is ₹8,000 short/.test(c.textContent)).forEach(c => { const s = c.closest('.sec'); s && s.querySelector('.h') && s.querySelectorAll('.card,.li').length === 1 ? s.remove() : c.remove(); }); };
const noNom = t => { rowBy(t, 'Add a nominee')?.remove(); [...t.querySelectorAll('.card')].find(c => c.textContent.includes('have no nominee'))?.remove(); };
TW.Inbox = TW.Todo = t => { if (!S.sipLow) noSip(t); if (S.nom) noNom(t); };
TW.Orders = t => { if (!S.sipLow) { [...t.querySelectorAll('.fresh')].find(x => x.textContent.includes('short'))?.remove(); swap(t, 'Low balance', 'Next'); } };
TW.Cash = t => { if (!S.park) { const r = rowBy(t, 'Billions Park'); if (r) r.querySelector('.cap').textContent = 'Not started'; if (r) r.querySelector('.num').textContent = '₹0'; } if (S.user === 'billions' || !tracked('bank')) { rowBy(t, 'HDFC and ICICI')?.remove(); [...t.querySelectorAll('.card')].find(c => c.textContent.includes('snoozing'))?.remove(); } swap(t, '38.9 L', inr(cashT() * L).slice(1)); };

/* ---- Private ---- */
TW.Private = t => {
  const s = id => t.querySelector(`[data-sec-id="${id}"]`), clear = (e, h) => { [...e.children].forEach(c => { if (!c.classList.contains('h')) c.remove(); }); const a = e.querySelector('.h a'); a && a.remove(); add(e, 'beforeend', h); };
  if (S.rounds === 'none') clear(s('st'), quiet('rocket-launch', 'No rounds open today', 'About three open each quarter. Read how a round works while you wait.', 'Tell me when one opens', 'toast|We’ll tell you when a round opens'));
  if (S.ipo === 'none') clear(s('pi'), quiet('hourglass', 'Nothing before listing right now', 'Shares come up when early employees or funds sell.', 'Tell me when', 'toast|We’ll tell you when shares come up'));
  if (S.pfr === 0) clear(s('pf'), quiet('vault', 'No fund is raising', 'Most funds raise for a few months, then close for good.', 'Tell me when', 'toast|We’ll tell you when a fund opens'));
  else if (S.pfr === 1) { const r = s('pf').querySelector('.rail'); [...r.children].slice(1).forEach(c => c.remove()); r.children[0].style.width = '100%'; }
  if (S.glo === 'none') clear(s('gl'), quiet('globe', 'No global round open', 'We bring one or two a year.', 'Tell me when', 'toast|We’ll tell you when a global round opens'));
};
/* ---- Managed ---- */
TW.Item = (t, a) => { const x = it(a); if (!x || x.kind !== 'basket' || x.fee === 'Free' || S.bsk === 'none') return; add(t.querySelector('.sec'), 'beforebegin', S.bsk === 'active' ? bar('seal-check', 'You’re subscribed', `${x.fee.replace('/qtr', ' every quarter')}. Renews 14 March`, 'Manage', 'bskM') .replace('data-go="bskM"', 'data-a="bskM"') : bar('clock', 'Your subscription ended on 14 December', 'The shares are still yours. Changes to the basket won’t reach you.', 'Renew', 'bskR', 'a').replace('data-go="bskR"', 'data-a="bskR"')); };
A.bskM = () => sheet('Your subscription', `<div class="mt4">${line('Started', '14 September 2026')}${line('Next payment', '14 March 2027')}${line('Changes so far', '2')}</div><p class="sub mt12">If you cancel, you keep every share. You just won’t hear about changes.</p><button class="btn t mt20" data-a="bskX">Cancel subscription</button>`);
A.bskX = () => { closeSheet(); S.bsk = 'ended'; save(); refresh(); toast('Cancelled. Your shares stay in your demat'); };
A.bskR = () => { S.bsk = 'active'; save(); refresh(); toast('Renewed till 14 March'); };
/* ---- Global: which linked bank can send dollars ---- */
const UB0 = FL.usbank.steps.slice();
const UBK = { fast:[UB0[0], UB0[1]],
  second:[{ t:'choice', h:'Your linked accounts can’t send dollars', s:'You’re the second name on both. The rules want the first name to send it.', o:[['Add an account in my name', 'Any Indian bank works', 'plus'], ['Ask the bank to change it', 'Needs a branch visit, about a week', 'buildings']] }, { t:'info', h:'We’ll send ₹1 to check it', s:'You’ll get it back in a minute.', html:`<div class="card gr mt24">${line('Account', 'Kotak •• 2207')}${line('First name', 'Rohan Mehta')}${line('Limit left this year', '$250,000')}</div>` }],
  none:[{ t:'choice', h:'Which bank sends the dollars?', s:'None of your linked banks do this online yet.', o:[['HDFC Bank', 'Fully online, about 1 day', 'bank'], ['ICICI Bank', 'Fully online, about 1 day', 'bank'], ['Kotak Mahindra', 'Fully online, about 2 days', 'bank'], ['Stay with my bank', 'You’ll fill Form A2 at a branch', 'file-text']] }, { t:'info', h:'We’ll send ₹1 to check it', s:'You’ll get it back in a minute.', html:`<div class="card gr mt24">${line('Account', 'HDFC •• 3360')}${line('Name', 'Rohan Mehta')}${line('Limit left this year', '$250,000')}</div>` }] };
FL.usbank.steps = () => [...UBK[S.bnk], ...UB0.slice(2)];
/* ---- Funds ---- */
TW.Funds = t => {
  const top = t.querySelector('[data-sec-id="mf"]');
  if (S.launch) add(top, 'beforebegin', '<div data-part="mf" class="mt20">' + bar('sparkle', 'New: Quality 30 Index Fund', 'Opens 4 January. It has no track record yet', 'Read', 'Nfo').replace('margin:', '') + '</div>');
  if (isNew() || S.user === 'billions' || S.t_mf === true) return;
  const n = rowBy(t, 'See how my funds are doing'); if (!n) return;
  n.outerHTML = S.t_mf === 'fetch' ? `<div class="note b mt16">${ic('arrows-clockwise')}<span>Fetching your funds from MF Central. Usually two minutes.</span></div>` : nav('link-simple', 'Bring in the funds you own', 'See them against their own benchmarks', 'Flow:mf');
};
/* ---- Gold, fixed income ---- */
TW.Metals = t => { if (S.gsip) add(t.querySelector('.sec'), 'beforebegin', `<div class="sec t20"><div class="card blue"><div class="row"><div class="w1"><b class="m" style="font-size:16px">Your gold SIP is running</b><p class="mt4" style="color:var(--b1dd)">₹5,000 a month. 3.2 grams so far.</p></div>${iso(2, 40, 'var(--b1)')}</div><div class="row mt16"><button class="btn s t" data-a="gsipX">Pause</button><button class="btn s" data-go="Order:goldbees:sip">Change amount</button></div></div></div>`); };
A.gsipX = () => { S.gsip = false; save(); refresh(); toast('Paused. Your gold stays yours'); };
TW.Fixed = t => {
  const fd = t.querySelector('[data-sec-id="fd"]'), bd = t.querySelector('[data-sec-id="bd"]'), rate = secBy(fd, 'Highest rates');
  if (S.fdh) add(fd, 'afterbegin', `<div class="sec t32">${H('Your deposits', 'See both', 'Class:fd')}<div class="mt4">${[['HDFC Bank', '₹6.2 L at 7.1%', 'Mar 2028', 62], ['Suryoday SFB', '₹3.5 L at 8%', 'Sep 2027', 40]].map(x => `<div class="li"><span class="x"><b>${x[0]}</b><span class="cap">${x[1]}, ends ${x[2]}</span><span class="pr mt8" style="display:block"><i style="width:${x[3]}%"></i></span></span></div>`).join('')}</div></div>`);
  if (S.fdw !== 'no') add(rate.querySelector('.h'), 'afterend', `<div class="note b mt12">${ic('plus')}<span>${S.fdw === 'senior' ? 'You’re 60 or above, so most banks add 0.50% to these rates.' : 'Some banks add 0.10% to these rates for women. Suryoday and Bandhan do.'}</span></div>`);
  if (S.fdk) add(rate, 'beforeend', `<div class="mt12">${nav('video-camera', 'Finish your bank KYC first', 'One 3-minute video call, then every deposit is two taps', 'Flow:bankkyc')}</div>`);
  if (!S.bh) rowBy(bd, 'When my bonds pay')?.remove();
  if (S.bsip) add(bd, 'afterbegin', `<div class="sec t32"><div class="card blue"><b class="m" style="font-size:16px">Your bond SIP is running</b><p class="mt4" style="color:var(--b1dd)">₹10,000 a month. Next one buys REC 2031 on 5 January.</p><div class="row mt16"><button class="btn s t" data-a="bsipX">Pause</button><button class="btn s" data-go="Flow:bondsip">Change</button></div></div></div>`);
};
A.bsipX = () => { S.bsip = false; save(); refresh(); toast('Paused. Your bonds stay yours'); };
flow('bankkyc', 'Bank KYC', [{ t:'info', h:'A short video call', s:'The bank must see you once. It takes about three minutes.', html:`<div class="mt24">${[['identification-card', 'Keep your PAN card near you'], ['sun', 'Sit somewhere bright'], ['map-pin', 'Be in India, with location on']].map(x => `<div class="row g16" style="padding:12px 0"><span class="tile sm b">${ic(x[0])}</span><span>${x[1]}</span></div>`).join('')}</div>`, cta:'Start the call' }, { t:'load', steps:['Finding a free officer', 'Checking your PAN', 'Taking a photo'], ms:2600 }], () => { S.fdk = false; save(); success({ k:'KYC done', t:'The bank knows you now', d:'You can open a deposit in two taps.', to:'Fixed' }); });
/* ---- NRI ---- */
const NRX = { UAE:['UAE', 'India doesn’t tax NRE interest, and the UAE has no personal income tax.', '₹'], US:['the US', 'The US taxes this interest, even though India doesn’t. Fewer Indian funds accept US residents.'], UK:['the UK', 'The UK usually taxes interest you earn anywhere, NRE deposits included.'], SG:['Singapore', 'Singapore usually doesn’t tax people on interest earned abroad.'] };
TW.NRI = t => {
  const s = t.querySelector('.sec'), c = NRX[S.nrc];
  if (S.nriS === 'none') add(s, 'beforebegin', `<div class="sec t32"><div class="card"><b class="m" style="font-size:16px">Start with an NRE account</b><p class="sub mt4">Two documents and a code. Open in 3 working days.</p><button class="btn s au mt16" data-go="Flow:nri">Open one</button></div></div>`);
  if (S.nriS === 'fd') add(s, 'beforebegin', `<div class="sec t32">${H('Your NRE deposits')}<div class="li"><span class="x"><b>HDFC Bank NRE</b><span class="cap">₹12 L at 7.9%, ends Nov 2028</span></span><b class="num up">+₹94,800 a year</b></div></div>`);
  if (S.nriS === 'done') add(s, 'beforebegin', `<div class="sec t32"><div class="note b">${ic('seal-check')}<span>Your NRE account is open. HDFC •• 5518.</span></div></div>`);
  add(secBy(t, 'Deposits'), 'afterbegin', `<div class="note mb16">${ic('globe')}<span>You live in ${c[0]}. ${c[1]} Check with a tax adviser.</span></div>`);
};
/* ---- Allocate ---- */
TW.Allocate = t => {
  if (S.alloc === 'saved') add(t.querySelector('.sec'), 'beforebegin', `<div class="sec t20"><div class="card blue"><div class="row"><div class="w1"><span class="cap" style="color:var(--b1dd)">Saved on 21 December</span><b class="m" style="display:block;font-size:16px">${sty()[0]}, ₹25 L</b><p class="mt4" style="color:var(--b1dd)">Your answers and mix are kept. Prices will be today’s.</p></div>${iso(2, 40, 'var(--b1)')}</div><div class="row mt16"><button class="btn s t" data-a="planDrop">Start over</button><button class="btn s" data-go="PlanMix">Continue</button></div></div></div>`);
};
A.planDrop = () => { S.alloc = 'none'; save(); go('Risk'); };
/* ---- Club ---- */
TW.Club = t => {
  if (S.queue) return;
  if (S.passes !== 2) { const r = rowBy(t, 'passes to give'); if (r) { r.querySelector('b').textContent = S.passes ? 'You have 3 passes to give' : 'You’ve given all your passes'; r.querySelector('.cap').textContent = S.passes ? 'Let a friend skip the queue' : 'Two more on 1 April'; } }
  const h = secBy(t, 'Next up for you'); if (!h) return;
  if (S.mem === 'new') add(h, 'beforebegin', `<div class="sec t32">${H('Your first month', '', '', 'Three easy ways in')}<div class="mt4">${nav('ticket', 'Come to one event', 'The first is the hardest. We’ll introduce you', 'Event:1')}${nav('book-open', 'Read one founder’s story', 'Four minutes', 'ClubStory:0')}${nav('users-three', 'Bring someone you’d sit next to', 'Your first pass', 'ClubPass')}</div></div>`);
  if (S.mem === 'investor') add(h, 'beforebegin', `<div class="sec t32"><button class="card nv tap" data-go="Drawdowns"><span class="cap" style="color:#ffffffa8">For people who backed Rapido</span><b style="display:block;font:300 24px/30px var(--serif);margin-top:6px">The founder answers your questions</b><p class="mt8" style="color:#ffffffb8">14 January, 6:30 PM. 31 investors, no recording.</p></button></div>`);
};
TW.ClubPass = t => { if (S.passes === 2) return; const s = t.querySelector('.sec'), bs = s.querySelectorAll('button'); if (!S.passes) { s.innerHTML = empty('ticket', 'All passes given', 'Kavya and Aman are in because of you. Two more arrive on 1 April.', '<button class="btn s t au" style="margin:20px auto" data-go="Club">Back to Club</button>'); return; } s.querySelector('h1').textContent = 'Three passes. Choose well.'; const c = bs[1].cloneNode(true); c.dataset.a = 'passG|3'; c.innerHTML = c.innerHTML.replace('Club pass 2', 'Club pass 3').replace('Sent', 'Tap to send'); if (on('pg3')) c.innerHTML = c.innerHTML.replace('Tap to send', 'Sent'); s.append(c); };
TW.Event = (t, a, r) => { if (a !== '0' || !['full', 'invite'].includes(S.tbl) || going(0)) return; const f = S.tbl === 'full'; swap(t, '4 seats left', f ? 'Full' : 'By invite'); swap(t, '0 seats left', f ? 'Full' : 'By invite'); r.foot = `<button class="btn" data-a="evW">${on('evw') ? (f ? 'You’re 3rd on the waitlist' : 'You’ve asked to come') : f ? 'Join the waitlist' : 'Ask to be invited'}</button>`; };
A.evW = () => { U.evw = !on('evw'); refresh(); toast(U.evw ? (S.tbl === 'full' ? 'You’re 3rd in line. We’ll message you' : 'Asked. The host replies within a day') : 'Taken off the list'); };
/* codes: an invite or a Club pass can be used up or expired */
const codeBad = () => ({ used:'This code has been used. Ask for a fresh one.', expired:'This code ended on 20 December. Ask for a fresh one.' }[S.code]);
{ const o = A.obn, f = A.flow; A.obn = v => { if (cur().dataset.key === 'Onb:invite' && codeBad()) { U.cerr = 1; refresh(false); return; } delete U.cerr; o(v); }; A.flow = v => { if (v === 'pass:0' && codeBad()) { U.cerr = 1; refresh(false); return; } delete U.cerr; f(v); }; }
const codeN = t => { if (!U.cerr || !codeBad()) return; const i = t.querySelector('input'); add(i && (i.closest('label') || i.parentNode), 'afterend', `<p class="mt12 shk" role="alert" style="color:var(--loss)">${codeBad()}</p>`); };
TW.Onb = (t, a) => { if (a === 'invite') codeN(t); }; TW.Flow = (t, a) => { if (a.startsWith('pass')) codeN(t); };
/* ---- Portfolio ---- */
const GOALS = [['Stop working at 50', 'umbrella', 2040, 12, 2.08], ['Ira’s college', 'book-open', 2036, 1.8, .38], ['A house in Goa', 'house-line', 2031, 2.4, .34]];
P.Goal = i => { const g = GOALS[+i], y = +on('gy' + i, g[2]), n = (y - 2026) * 12, m = (isTen() ? 10 : 11) / 1200, gr = (1 + m) ** n, need = Math.max(0, (g[3] * CR - g[4] * CR * gr) * m / (gr - 1)); return { title:g[0], html:`<div class="sec" style="margin-top:12px"><p class="sub">Set aside so far</p>${big(g[4] * CR)}<p class="sub">of ${mask(inr(g[3] * CR))} by ${y}</p><div class="pr mt16" style="height:12px"><i style="width:${g[4] / g[3] * 100}%"></i></div></div><div class="sec t32"><div class="card gr"><p class="cap">To get there in ${y}</p><b style="font:300 28px/34px var(--serif)">${need ? mask(inr(Math.round(need / 1000) * 1000)) + ' a month' : 'Nothing more to add'}</b><p class="sub mt4">If it grows ${isTen() ? 10 : 11}% a year. It may not.</p><div class="rg mt16">${[-3, 0, 3, 5].map(d => `<button data-a="set|gy${i}=${g[2] + d}" aria-pressed="${y === g[2] + d}">${g[2] + d}</button>`).join('')}</div></div></div><div class="sec">${H('What’s counted')}${(isTen() ? ['mf'] : +i === 0 ? ['nps', 'mf', 'pms'] : +i === 1 ? ['us'] : ['fd', 'gold']).map(k => ASSETS.find(a => a.id === k)).map(a => `<div class="li"><span class="tile sm b">${ic(a.icon)}</span><span class="x"><b>${a.name}</b></span></div>`).join('')}<p class="cap mt12">You choose what counts. Billions doesn’t advise on your whole plan.</p></div>` }; };
const goalSec = () => S.goals ? `<div class="sec">${H('What it’s for')}<div class="mt4">${GOALS.slice(0, S.goals).map((g, i) => `<button class="li tap" data-go="Goal:${i}"><span class="tile sm b">${ic(g[1])}</span><span class="x"><b>${g[0]}</b><span class="cap">${mask(inr(g[4] * CR))} of ${mask(inr(g[3] * CR))}, by ${g[2]}</span><span class="pr mt8" style="display:block"><i style="width:${g[4] / g[3] * 100}%"></i></span></span></button>`).join('')}</div></div>` : `<div class="sec">${H('What it’s for')}<div class="card gr mt16"><b class="m" style="font-size:16px">Give this money a job</b><p class="sub mt4">Pick a date and an amount. We’ll show how far along you are.</p><button class="btn s au mt16" data-go="Calc:fire">Set a goal</button></div></div>`;
const taxC = () => S.taxs / .125;
TW.Portfolio = t => {
  if (isNew()) return; const main = t.querySelector('#nwV');
  if (main) {
    const s = main.closest('.sec');
    if (S.cur !== 'INR' || S.nri) add(s.querySelector('.row'), 'afterend', `<button class="pill mt8" data-a="curS" style="margin-bottom:4px">In ${CURN[S.cur]} ${ic('caret-down', 's12')}</button>`);
    if (S.user === 'ext') { swap(t, 'Net worth', 'What you hold elsewhere'); }
    if (S.season) add(s, 'afterend', bar('percent', `You could still save ${inr(S.taxs)} in tax`, 'Book some profit before 31 March', 'See how', 'TaxTip'));
    if (S.t_mf === 'fetch' && S.user === 'full') add(s, 'afterend', bar('arrows-clockwise', 'Fetching your mutual funds', 'Your total goes up when they arrive', 'View', 'Linked'));
    add(secBy(t, 'Where it could go'), 'beforebegin', goalSec());
  }
  if (S.user !== 'full') return; const out = NOTR.filter(x => !tracked(x[0])); if (!out.length) return;
  swap(t, ', 45 holdings', ''); swap(t, '9 accounts, all healthy', 'Some accounts aren’t linked yet');
  out.forEach(x => { const r = !main && [...t.querySelectorAll('.li')].find(l => l.querySelector('.cap')?.textContent === { stk:'Shares and ETFs', mf:'Mutual funds', nps:'NPS', bank:'Savings and FDs' }[x[0]]); if (r && on('ag', 'type') === 'where') r.remove(); });
  const own = secBy(t, 'What you own') || secBy(t, 'Largest') || (!main && t.querySelector('.sec')), miss = out.filter(x => S['t_' + x[0]] !== 'fetch'); if (own && miss.length) add(own, 'beforeend', `<div class="mt16"><p class="cap">Not linked yet</p>${miss.map(x => nav(x[4], x[1], 'Bring it in to count it', x[3])).join('')}</div>`);
};
A.curS = () => sheet('Show my portfolio in', `<div class="mt4">${Object.keys(CURN).map(k => `<button class="li tap" data-a="curG|${k}"><span class="x"><b>${CURN[k]}</b>${k === 'INR' ? '' : `<span class="cap">1 ${{ USD:'dollar', AED:'dirham', GBP:'pound' }[k]} is ₹${CURX[k][0]}</span>`}</span>${S.cur === k ? ic('check') : ''}</button>`).join('')}</div><p class="cap mt12">Only the display changes. Rates are sample data.</p>`);
A.curG = k => { S.cur = k; save(); closeSheet(); refresh(); };
TW.TaxTip = t => { if (S.taxs === 12750) return; const c = taxC(), used = 125000 - c; swap(t, '₹1.02 L', inr(c)); swap(t, '₹12,750', inr(S.taxs)); swap(t, 'You’ve used ₹23,000.', used ? `You’ve used ${inr(used)}.` : 'You haven’t used any.'); swap(t, '₹23,000', inr(used)); const i = t.querySelector('.pr i'); i && (i.style.width = used / 1250 + '%'); };
TW.Class = (t, a) => { if (a === 'nps' && !S.nom && tracked('nps')) add(t.firstElementChild, 'beforebegin', bar('identification-card', 'Your NPS has no nominee', 'Without one, your family has to prove the claim', 'Add', 'Flow:nominee', 'a')); };
/* ---- Insurance ---- */
const TERM = { none:null, paid:['HDFC Life, ₹2.5 Cr', 'Paid. Book your health check'], test:['HDFC Life, ₹2.5 Cr', 'Health check tomorrow, 8 AM'], repriced:['HDFC Life, ₹2.5 Cr', 'The price changed. Needs your answer'], issued:['HDFC Life, ₹2.5 Cr', 'Active since 27 December'] };
TW.Insurance = t => {
  const s = secBy(t, 'In progress'), L = [S.term !== 'none' && nav(S.term === 'issued' ? 'seal-check' : S.term === 'repriced' ? 'warning-circle' : 'hourglass', ...TERM[S.term], 'InsTrack'), S.hlth !== 'none' && nav(S.hlth === 'issued' ? 'seal-check' : 'hourglass', 'Niva Bupa, ₹25 L for the family', S.hlth === 'issued' ? 'Active since 27 December' : 'The insurer is reading your answers', 'InsTrack:health')].filter(Boolean);
  if (!L.length) s.remove(); else { s.innerHTML = H(['issued', 'none'].includes(S.term) && S.hlth !== 'review' ? 'Bought here' : 'In progress') + L.join(''); }
  if (S.pol === 'none') { const p = secBy(t, 'Your policies'); p.innerHTML = H('Your policies') + quiet('umbrella', 'None on file', 'Add what you have, even from work. The gap above is only as right as this list.', 'Add a policy', 'Flow:policy'); swap(t, 'You have ₹1 Cr. Your family needs about ₹3.4 Cr.', 'Your family would need about ₹3.4 Cr.'); swap(t, '₹15 L for four people. Comfortable for now.', 'No cover on file for the four of you.'); t.querySelectorAll('.t32 .pr i').forEach(i => i.style.width = '0'); }
};
{ const o = P.Portfolio; P.Portfolio = a => { const r = o(a); if (S.pol === 'none' && !isNew() && phaseOf('portfolio') > 3 && on('ptb', 'Summary') === 'Insurance') { const c = r.html.slice(0, r.html.indexOf('<div class="sec')); r.html = c + empty('umbrella', 'No policies on file', 'Add what you have, even cover from work. We’ll show what’s missing.', '<button class="btn s au" style="margin:20px auto" data-go="Flow:policy">Add a policy</button>'); } return r; }; }
{ const o = P.InsTrack; P.InsTrack = a => {
  const base = (nm, bk, sub, st, k, ex = '') => ({ title:'Your application', html:`<div class="sec" style="margin-top:12px"><div class="row">${blg(bk)}<span><b class="m" style="font-size:16px">${nm}</b><span class="cap" style="display:block">${sub}</span></span></div>${ex}<div class="mt32">${stepsH(st, k)}</div></div>` });
  if (a === 'health') return S.hlth === 'issued' ? { ...base('Family health, ₹25 L', 'Niva Bupa', 'Policy active', [['Paid', '₹14,160 for the year'], ['Answers checked', '26 December'], ['Active', 'Health cards are in your inbox']], 3), foot:`<button class="btn" data-a="toast|Saved to your phone’s wallet">Add health cards to wallet</button>` } : S.hlth === 'review' ? base('Family health, ₹25 L', 'Niva Bupa', 'Started 27 December', [['Paid', '₹14,160 for the year'], ['Insurer reads your answers', 'They may call about anything you ticked. Usually 2 working days'], ['Policy in your inbox', 'You then have 30 days to change your mind']], 1) : { title:'Your application', html:empty('heartbeat', 'Nothing in progress', 'When you apply, every step shows here.') };
  if (S.term === 'none') return { title:'Your application', html:empty('umbrella', 'Nothing in progress', 'When you apply, every step shows here.', '<button class="btn s au" style="margin:20px auto" data-go="Insurance">See cover</button>') };
  if (S.term === 'paid') return { ...base('HDFC Life, ₹2.5 Cr', 'HDFC Bank', 'Started 26 December', [['Paid', '₹2,965, 26 Dec'], ['Health check at home', 'Pick a morning. It takes 30 minutes and it’s free'], ['Insurer decides', 'About 5 working days'], ['Policy in your inbox', 'You then have 30 days to change your mind']], 1), foot:`<button class="btn" data-a="insSlot">Pick a morning</button>` };
  if (S.term === 'repriced') return { ...base('HDFC Life, ₹2.5 Cr', 'HDFC Bank', 'Started 26 December', [['Paid', '₹2,965, 26 Dec'], ['Health check at home', 'Done on 29 December'], ['Your answer', 'Open till 12 January'], ['Policy in your inbox', 'As soon as you say yes']], 2, `<div class="card mt24"><b class="m" style="font-size:16px">They’ve asked for ₹3,410 a month</b><p class="sub mt4">Your blood pressure was a little high, so the price went up by ₹445. The cover is the same.</p><div class="mt12">${line('First quote', '₹2,965')}${line('New price', '₹3,410')}</div></div>`), foot:`<div class="row"><button class="btn t" data-a="insNo">No, refund me</button><button class="btn" data-a="insYes">Accept</button></div>` };
  if (S.term === 'issued') return { ...base('HDFC Life, ₹2.5 Cr', 'HDFC Bank', 'Policy active', [['Paid', '₹2,965, 26 Dec'], ['Health check at home', 'All clear'], ['Insurer decides', 'Accepted at the first price'], ['Active', 'You have till 26 January to change your mind']], 4), foot:`<button class="btn" data-a="toast|Policy saved to your files">Download policy</button>` };
  return o(a); }; }
A.insSlot = () => sheet('Pick a morning', `<p class="sub">Don’t eat for 10 hours before. Water is fine.</p><div class="mt12">${['Tomorrow, 8:00 AM', 'Thu 31 December, 7:30 AM', 'Sat 2 January, 9:00 AM'].map(x => `<button class="li tap" data-a="insPick"><span class="x"><b>${x}</b></span>${ic('caret-right', 's16')}</button>`).join('')}</div>`);
A.insPick = () => { closeSheet(); S.term = 'test'; save(); refresh(); toast('Booked. A nurse will call an hour before'); };
A.insYes = () => load({ steps:['Telling HDFC Life', 'Taking the difference', 'Writing your policy'] }, () => { S.term = 'issued'; save(); success({ k:'Policy active', t:'Your family is covered', d:'₹2.5 Cr, for ₹3,410 a month. The price won’t change again.', to:'Insurance' }); });
A.insNo = () => { S.term = 'none'; save(); back(); toast('₹2,965 will be back in 5 working days'); };
/* ---- Steward ---- */
const spd = () => ({ quick:300, normal:950, slow:5200 }[S.spd]);
TW.Steward = t => {
  const m = U.chat || [];
  if (S.spd === 'slow' && m[m.length - 1] === '…') { const b = t.querySelectorAll('.msg'); add(b[b.length - 1], 'afterend', `<p class="cap mt8" style="animation:fade .5s 1.6s both">Reading a year of transactions. This one takes a moment.</p>`); }
  if (S.stI && !m.length) { const c = t.querySelector('.sec > .c'); c.outerHTML = `<div style="padding:16px 0 8px"><span class="tile b" style="border-radius:50%;width:64px;height:64px">${ic('star-four-f', 's28')}</span><h1 class="mt16" style="font:300 30px/36px var(--serif);text-wrap:balance">Hello. I’m Steward, and I read the boring bits</h1><div class="mt16">${[['eyes', 'I can see your portfolio and explain it'], ['lock-simple', 'I can’t move money without your yes'], ['scales', 'I share facts. For shares or a full plan, ask a registered adviser']].map(x => `<div class="row g16" style="padding:10px 0"><span class="tile sm b">${ic(x[0])}</span><span>${x[1]}</span></div>`).join('')}</div><button class="btn s au mt16" data-a="stOk">Got it</button></div>`; }
};
A.stOk = () => { S.stI = false; save(); refresh(false); };
if (!S.sipLow) SQ.sip = SQ.sip; { const o = SQ.sip.slice(); Object.defineProperty(SQ, 'sip', { enumerable:true, get:() => S.sipLow ? o : [o[0], () => 'On <b class="m">5 January</b>: ₹50,000 into Parag Parikh. Your ICICI account has enough.', 'See my SIPs', 'Orders'] }); }
/* finishing a flow moves the matching state, so the next visit remembers it */
const after = (n, f) => { const e = FL[n].end; FL[n].end = () => { f(); save(); e(); }; };
after('goldsip', () => S.gsip = true); after('bondsip', () => S.bsip = true); after('nri', () => S.nriS = 'done'); after('health', () => S.hlth = 'issued'); after('nominee', () => S.nom = true); after('addmoney', () => S.sipLow = false); after('mf', () => S.t_mf = true);
