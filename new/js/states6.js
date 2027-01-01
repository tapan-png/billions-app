/* Every state Home can be in. One is on at a time; V.hs holds it. Loaded before v6.js, which draws them.
   id:[group, name, what the person sees, levels, the part of Home it changes] */
const INV7 = ['start', 'ten', 'grow', 'est', 'hni'], ALL7 = ['new', ...INV7], RM7 = ['est', 'hni'];
const ST7 = {
  usual:['Every day', 'Usual', 'Everything has loaded', ALL7],
  closed:['Every day', 'Indian market holiday', 'Says so, then flips to what global did today', ALL7],
  usclosed:['Every day', 'US market holiday', 'Says so, then flips to what India did today', ALL7],
  night:['Every day', 'Late evening', 'The day is over, so the brief wraps it up', ALL7],
  hide:['Every day', 'Amounts hidden', 'After tapping the eye', INV7],
  acct:['Every day', 'Another account', 'After switching, the name says whose it is', INV7],
  siplow:['Every day', 'SIP running short', 'The bank is ₹8,000 short, and it says so first', ['ten']],
  order:['Every day', 'Orders in progress', 'A count on the Orders chip', INV7, '.chipr'],
  mile:['Every day', 'Milestone reached', 'A card opens the row, just this once', ['ten', 'est']],
  nset:['Getting started', 'Account half set up', 'The next step sits under the welcome', ['new']],
  nkyc:['Getting started', 'KYC being checked', 'Nothing to do but wait, and it says so', ['new']],
  nprob:['Getting started', 'KYC needs a fix', 'What went wrong, and the way to fix it', ['new']],
  npart:['Getting started', 'Two moves done', 'Finished ones drop down and stay ticked', ['new'], '.mv7s'],
  nget:['Getting started', 'Gathering holdings', 'Accounts linked, values still arriving', ['new']],
  bn:['What’s tracked', 'Only on Billions', 'The total says it isn’t everything', INV7],
  ext:['What’s tracked', 'Only elsewhere', 'Tracks here, hasn’t invested here yet', INV7],
  nobank:['What’s tracked', 'No bank linked', 'Cash shows wallets, and offers to link', INV7],
  aaup:['What’s tracked', 'Bank refreshing', 'The last value stays while it updates', INV7],
  part:['What’s tracked', 'One bank didn’t answer', 'The rest still shows', INV7],
  aaold:['What’s tracked', 'Access expired', 'Old values say how old they are', INV7],
  esopen:['Offers and people', 'ESOP sale open', 'A window to sell, with its price and last day', ['ten'], '.eo7'],
  load:['Loading and trouble', 'First load', 'Shapes hold the place, nothing jumps', ALL7],
  off:['Loading and trouble', 'Offline', 'Says so once, and keeps what it has', ALL7],
  err:['Loading and trouble', 'Couldn’t load', 'Calm words, a retry, and things that still work', ALL7],
  nopvt:['Offers and people', 'No rounds open', 'Private says so, and offers a reminder', ALL7, '.no7'],
  rmnew:['Offers and people', 'New manager', 'First hello', RM7, '.rm7'],
  rmcall:['Offers and people', 'Call booked', 'When it is, and how to move it', RM7, '.rm7'],
  rmrev:['Offers and people', 'Reviewing', 'How far along the review is', RM7, '.rm7'],
  rmchg:['Offers and people', 'Review ready', 'What Ananya found in the funds', RM7, '.rm7'] };
V.hs = 'usual';
const is7 = (...k) => k.includes(V.hs), stOk = (k, l = V.lv) => !!ST7[k] && ST7[k][3].includes(l), stFor = l => Object.keys(ST7).filter(k => stOk(k, l));

/* set the app's own settings for the state on show. Runs after every setLevel */
function applySt() { if (!stOk(V.hs)) V.hs = 'usual';
  S.hide = is7('hide'); S.orders = is7('order'); S.milestone = is7('mile'); S.mkt = is7('usclosed') ? 'holiday' : 'open'; S.time = is7('night') ? 'night' : 'auto';
  S.aa = is7('aaup') ? 'updating' : is7('aaold') ? 'expired' : 'active'; S.rounds = is7('nopvt') ? 'none' : 'open'; S.ipo = S.rounds; S.pfr = is7('nopvt') ? 0 : 2; S.glo = S.rounds; S.sipLow = (V.lv === 'est' || is7('siplow')) && V.tk !== 'none' && !is7('bn', 'nobank');
  if (is7('bn')) S.user = 'billions'; if (is7('ext')) S.user = 'ext';
  const r = { rmnew:'new', rmcall:'call', rmrev:'review', rmchg:'changes' }[V.hs]; if (r) S.rm = r;
  if (is7('nobank')) ASSETS.find(a => a.id === 'bank').v = 0;
  const w = { ten:.18, start:.06, grow:.4, est:20.1, hni:20 }[V.lv], b = { ten:.18, start:.8, grow:6, est:18.8, hni:190 }[V.lv];
  if (is7('bn', 'nobank')) CASH = [w, () => 'In your wallets']; if (V.lv === 'ten' && bankT()) CASH = [(wlt()[0] + wlt()[2]) / L + bankT(), () => is7('siplow') ? '₹7,000 in ICICI' : 'Bank and wallets']; if (is7('ext')) CASH = [b, () => V.lv === 'ten' ? 'In your wallets' : 'In your bank']; }
/* whose account is open. Rohan's is the usual one; V.ac says which family member when it isn't */
V.ac = 1; const ME0 = { ...ME }, acc7 = () => is7('acct') ? V.ac : 0;
const applyAc = () => { const i = acc7(), f = FAM[i]; Object.assign(ME, ME0); if (V.lv === 'start') FAM[0][2] = .042; if (V.lv === 'grow') FAM[0][2] = .68; if (!i) return;
  const k = f[2] * CR / total(), c = cashT() * k; Object.assign(ME, { name:f[0] + ' Mehta', first:f[0], ini:f[3] }); ASSETS.forEach(a => { a.v *= k; a.bk = Object.fromEntries(Object.entries(a.bk).map(([n, x]) => [n, x * k])); }); ITEMS.forEach(x => { if (x.held) { x.held *= k; x.inv *= k; } }); CASH = [c, () => 'In the bank']; S.rm = 'off'; S.sipLow = false; };
const setLv = l => { setLevel(l); applySt(); setTen(); applyAc(); };
const who7 = () => V.lv === 'new' ? `<span class="wh7"><b>${esc(ME.name)}</b></span>` : `<button class="wh7" data-a="who7" aria-label="${esc(ME.name)}. Switch account"><b><span>${esc(ME.name)}</span>${ic('caret-down', 's16')}</b>${acc7() ? `<small>${FAM[acc7()][1]}’s account</small>` : ''}</button>`;
A.who7 = () => sheet('Switch account', `<div class="ws7">${FAM.slice(0, 3).map((f, i) => `<button class="r5" data-a="ac7|${i}" aria-pressed="${i === acc7()}">${face2(f, 40)}<span class="w1"><b>${f[0]} Mehta</b><small>${i ? f[1] : 'You'}</small></span><b class="num">${mask(inr(f[2] * CR))}</b><i>${i === acc7() ? ic('check') : ''}</i></button>`).join('')}<button class="r5" data-go="AddMember"><span class="ai">${ic('plus')}</span><span class="w1"><b>Add a family member</b><small>They choose what you can see</small></span>${ic('caret-right', 's16')}</button></div>`);

/* new user: one plain list of what's left, in any order (Tapan, 31 Dec, from the full app prototype) */
const MV7 = { mown:['setup', 1, 'link-simple', 'Add what you own', 'See everything in one place', 'Add', 'Link'], mrisk:['setup', 1, 'gauge', 'Find your risk style', '7 questions, 90 seconds', 'Start', 'Risk'], mfirst:['setup', 1, 'plant', 'Make your first investment', 'From ₹100', 'See funds', 'List:mf'], mgoal:['setup', 1, 'target', 'Set a goal', 'Know what it’s all for', 'Set', 'Calc:fire'] };
const done7 = () => is7('npart') ? ['mrisk', 'mgoal'] : is7('nget') ? ['mown'] : [];
const stat7 = () => ({ nset:'setup', nkyc:'kycrev', nprob:'kycpan' }[V.hs]);
const day7 = () => is7('acct') ? [] : V.lv === 'new' ? [stat7(), ...Object.keys(MV7).filter(k => !done7().includes(k))].filter(Boolean)
  : [...(is7('aaold') ? ['aagone'] : is7('siplow') ? ['sipshort'] : []), ...TKLV[V.lv].filter(k => !(NOT7[V.hs] || []).includes(k)), ...(is7('bn') ? ['linkbn'] : is7('part') ? ['bankno'] : [])];
/* tasks that couldn't exist in a state: nothing bought here, nothing tracked, no bank to read */
const NOT7 = { aaold:['aasoon'], ext:['spv', 'pmsrep', 'capcall', 'accrdue', 'dematok', 'fatca'], bn:['mfc', 'goldold', 'aasoon', 'sipshort', 'famgo'], nobank:['sipshort', 'aasoon'] };
/* it sits in the first screen, right under the welcome (Tapan, 2 Jan). With every task switched on, the usual Needs you takes its place lower down */
X5.moves = () => V.tk === 'all' ? X5.need() : '';
const top7_h = () => V.lv === 'new' && (V.tk || 'day') === 'day';
const moves7 = () => { const D7 = done7(), a = Object.keys(MV7).filter(k => !D7.includes(k)), n = a.length, wait = is7('nkyc', 'nprob', 'nset');
  return `<div class="sec mv7s">${H(['', 'One small move', 'Two small moves', 'Three small moves', 'Four small moves'][n] + (n < 4 ? ' left' : ''))}<p class="sub">Finish them in any order</p><div class="box5 mt12">${a.map((k, i) => { const x = MV7[k], h = li5(x[2], x[3], k === 'mfirst' && wait ? 'Opens once your account is ready' : x[4], x[6]); return i || stat7() || is7('off') ? h : h.replace(/<svg(?![^]*<svg)[^]*?<\/svg>/, `<em>${x[5]}</em>`); }).join('')}${D7.map(k => `<div class="r5 dn7"><span class="ai">${ic('check')}</span><span class="w1"><b>${MV7[k][3]}</b><small>${k === 'mown' ? 'Linked. Values are on their way' : k === 'mrisk' ? 'You’re a Planner' : 'Retire at 55'}</small></span></div>`).join('')}</div></div>`; };

/* the one line in the banner. Some states take it over; otherwise it's the first task */
const ban7_h = (i, t, d, act, to, c = '') => `<${act ? `button ${tap(to)}` : 'div'} class="nd6 ${act ? 'tap' : ''} ${c}"><span class="ndi">${ic(i)}</span><span class="w1"><b>${m$(t)}</b><small>${m$(d)}</small></span>${act ? `<em>${act}</em>` : ''}</${act ? 'button' : 'div'}>`;
const banSt = () => { if (is7('acct')) return ban7_h('users-three', `${ME.first}’s account`, 'You’re viewing it now', 'Switch back', 'hs7|usual'); const t = k => { const x = task7(k); return ban7_h(x.i, { setup:'Finish your account', kycpan:'Your PAN photo wasn’t clear' }[k] || x.t, x.d, x.act.split(' ')[0], x.to); };
  return is7('off') ? ban7_h('wifi-slash', 'You’re offline', V.lv === 'new' ? 'We’ll pick up where you left off' : 'This is from 9:12 AM', 'Try again', 'hs7|usual')
    : is7('part') ? ban7_h('bank', 'Yes Bank didn’t respond', 'The rest of what you own is here', 'Try again', 'hs7|usual') : is7('aaold') ? ban7_h('wifi-slash', 'Your values are 34 days old', 'Account access has ended', 'Renew', 'Consent')
    : is7('bn') ? ban7_h('plugs', 'See what you own elsewhere', 'Link banks, funds and shares', 'Link', 'Link') : is7('nget') ? ban7_h('arrows-clockwise', 'Gathering your holdings', '12 of 18 found. About two minutes', '', '', 'pg7') : stat7() ? t(stat7()) : ''; };
/* a holiday in one market leaves the other one moving, so the day's change counts only what's open. S.mkt is the US market */
const GL7 = ['us', 'usetf', 'gfund'], shut7_h = x => is7('closed') ? !GL7.includes(x.kind) : is7('usclosed') && GL7.includes(x.kind);
const dayOf7 = all => { if (!is7('closed', 'usclosed')) return all; const g = ITEMS.reduce((t, x) => t + (GL7.includes(x.kind) ? (x.held || 0) * (x.p || 0) / 100 : 0), 0); return is7('closed') ? g : all - g; };
const flip7 = (a, b) => `<span class="fl7"><i>${a}</i><i>${b}</i></span>`;
const line7 = () => is7('closed') ? flip7('Indian markets are closed', move()) : is7('usclosed') ? flip7('US markets are closed', move()) : is7('off') ? 'As of 9:12 AM' : is7('aaold') ? 'Some values are 34 days old' : is7('part') ? 'Without Yes Bank' : is7('bn') ? 'Only what’s on Billions' : is7('ext') ? 'Held outside Billions' : move();
const cash7 = () => is7('aaup') ? '<i class="sp7"></i>Refreshing' : is7('aaold') ? '34 days old' : is7('nobank') ? '<u>Link a bank</u>' : is7('off') ? 'As of 9:12 AM' : CASH ? CASH[1]().replace(' is idle in your bank', ' idle') : m$('₹18.4 L idle');

/* cards that only some states add to the row */
const mcard7 = at => `<button class="ac ml7" data-go="Milestone" ${at}><span class="ah"><span class="lg">${ic('confetti')}</span><span class="w1"><b>A quiet milestone</b><small>${ic('clock', 's14')}<span>Reached this week</span></small></span></span><span class="aw"><small>Everything you own has crossed</small><strong>${m$(isTen() ? '₹10 L' : '₹5 Cr')}</strong></span><span class="av">${line6({ id:'mile', p:3 }, isTen() ? 'Since May 2024' : 'Since January 2022')}</span><span class="af"><span><small>It took</small><b>${isTen() ? '2 years, 7 months' : '4 years, 9 months'}</b></span><i>${ic('arrow-right')}</i></span></button>`;
const nopv7 = at => `<button class="ac pv no7" data-a="toast|Done. We’ll write when the next one opens" ${at}><span class="ah"><span class="lg">${ic('hourglass')}</span><span class="w1"><b>Private rounds</b><small>${ic('rocket-launch', 's14')}<span>Startups and funds</span></small></span></span><span class="aw"><small>${ic('clock', 's16')}Between rounds</small><strong>Nothing is open right now. The next one usually comes within a few weeks.</strong></span><span class="av"></span><span class="af"><span><small>When one opens</small><b>Let me know</b></span><i>${ic('bell')}</i></span></button>`;
/* what's owned depends on what's tracked */
const SRC7 = { stk:'ext', mf:'ext', sif:'ext' }, mine7_h = r => ['You own this', 'You’re in this', 'From your job', 'Dividend coming'].includes(r);
const keep7 = c => { const src = SRC7[c.x.kind] || 'bn', own = mine7_h(c.w[1]) || c.v > 0;
  if (is7('nopvt') && ['deal', 'gdeal', 'pre', 'pfund'].includes(c.x.kind) && !mine7_h(c.w[1])) return null;
  if (is7('acct') && (own || /^(You|From your|Ananya)/.test(c.w[1]))) { const w = isTen() && W0T[c.x.id] || W0[c.x.id]; return w ? { ...c, w:[w[0], w[1], m$(w[2])], v:0 } : null; }
  if (own && (is7('bn') && src === 'ext' || is7('ext') && src === 'bn')) { const w = isTen() && W0T[c.x.id] || W0[c.x.id]; return w ? { ...c, w:[w[0], w[1], m$(w[2])], v:0 } : null; } return c; };

const sk7 = s => `<i class="sk7" style="${s}"></i>`;
const load7 = () => ({ sbw:1, hero:300, html:`<div class="e1 b6 y-row lv-${V.lv}" aria-busy="true" aria-label="Loading">${top5('on', who7()).replace(/<button class="ic" data-a="hide".*?<\/button>/, '').replace(/<b class="dot">\d+<\/b>/, '')}<div style="padding:8px 20px 0">${sk7('width:112px;height:12px')}${sk7('width:180px;height:36px;margin-top:12px')}${sk7('width:88px;height:12px;margin-top:12px')}${sk7('height:62px;margin-top:20px')}</div></div><div class="gx6 y-row"><div class="rw6 ld7">${[0, 1].map(() => `<div class="ac fn">${sk7('width:40px;height:40px;border-radius:6px')}${sk7('width:70%;height:20px;margin-top:24px')}${sk7('width:50%;height:20px;margin-top:8px')}${sk7('height:72px;margin-top:auto')}${sk7('width:60%;height:12px;margin-top:24px')}</div>`).join('')}</div></div><div class="sec ld7">${[0, 1, 2].map(() => `<div class="row" style="gap:12px;padding:12px 0">${sk7('width:36px;height:36px;border-radius:6px')}<span class="w1">${sk7('width:60%;height:14px')}${sk7('width:40%;height:10px;margin-top:8px')}</span></div>`).join('')}</div>` });
const err7 = () => ({ sbw:1, hero:300, html:`<div class="e1 b6 y-row lv-${V.lv} er7">${top5('on', who7()).replace(/<button class="ic" data-a="hide".*?<\/button>/, '').replace(/<b class="dot">\d+<\/b>/, '')}<div class="hn6"><h1 style="max-width:none">We can’t show your values just now.</h1><p>${V.lv === 'new' ? 'It’s on our side, and we’re on it.' : 'Your money is safe where it is. This is on our side, and we’re on it.'}</p><button class="btn" data-a="hs7|usual">${ic('arrows-clockwise')}Try again</button></div></div><div style="margin-top:-8px">${X5.read()}${X5.tools()}</div>` });
const RMT7 = { new:['Say hello to Ananya', 'She looks after 40 families like yours. A first call takes 30 minutes.', ['Book a first call', 'BookCall:a'], ['Message', 'toast|Opening WhatsApp']],
  call:['Your call is tomorrow at 3 PM', 'Thirty minutes. Ananya will have read your portfolio by then.', ['See call details', 'RMProfile'], ['Reschedule', 'BookCall:a']],
  review:['Ananya is reviewing your funds', '3 of 5 checks are done. She’ll write by Thursday.', ['Follow along', 'RMProfile'], ['Message', 'toast|Opening WhatsApp'], 60],
  changes:['Ananya has looked at your funds', 'One has trailed similar funds. Two hold much the same companies.', ['See her notes', 'RmChanges'], ['Book a call', 'BookCall:a']] };
