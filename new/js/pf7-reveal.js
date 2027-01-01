/* Family launch. The page slides down once and shows what sits behind it: three short steps on how family tracking works.
   Closing it leaves the people strip where the panel was. State: S.rvl (true until it has been seen) */
const RV7 = [['phone', 'Add someone by phone number', 'Your partner, a parent, a child or an HUF. They get an invite.'], ['eyes', 'They choose what you see', 'Totals only, or every holding. Nobody can move anyone’s money.'], ['users-three', 'See it as one', 'Yours, everyone’s, or one person’s. Always a tap apart.']];
const rvOn = () => S.rvl === true && phPf() > 1 && LV7[lv7()].fam && !isNew() && tab7() === 'Summary' && on('who', '0') === '0';
const rvi = i => `<span class="rvp p${i}">${i ? ic(i > 1 ? 'user' : 'heart', 's24') : 'RM'}</span>`;
const rev7 = () => { const s = +on('rvi', 0); return `<div class="rv7 ${U.rvo ? 'op st' : ''}" id="rv7"><div class="rvb" data-s="${s}"><div class="rvh"><span class="rvn">New</span><b>Your family, in one place</b><button data-a="rvx" aria-label="Close">${ic('x')}</button></div>
  <button class="rvs" data-a="rvg|next" aria-label="Next step"><i class="rvl7"></i>${rvi(0)}${rvi(1)}${rvi(2)}<span class="rvc">${ic('whatsapp-logo', 's14')}Invite</span><span class="rvo"><u></u><em>Totals only</em><em>Every holding</em></span><span class="rvw"><em>You</em><em>Everyone</em><em>Partner</em><em>Parent</em></span></button>
  <div class="rvd">${RV7.map((x, i) => `<button data-a="rvg|${i}" aria-label="Step ${i + 1}" aria-pressed="${i === s}"><i></i></button>`).join('')}</div>
  <div class="rvt" aria-live="polite">${RV7.map((x, i) => `<div class="${i === s ? 'on' : ''}" ${i === s ? '' : 'aria-hidden="true"'}><b>${x[1]}</b><p>${x[2]}</p></div>`).join('')}</div>
  <div class="rvf"><button class="btn w" data-a="rva">Add family</button><button class="rvm" data-a="rvx">Maybe later</button></div></div></div>`; };
const still7 = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
let rvT = 0;
const rvAuto = () => { clearTimeout(rvT); if (still7()) return; rvT = setTimeout(() => { const e = cur()?.querySelector('#rv7.op .rvb'); if (e && +e.dataset.s < 2) A.rvg('next', e, 1); }, 3200); };
A.rvg = (v, el, auto) => { const b = cur().querySelector('#rv7 .rvb'), s = v === 'next' ? (+b.dataset.s + 1) % 3 : +v; U.rvi = s; b.dataset.s = s; b.querySelectorAll('.rvd button').forEach((x, i) => x.setAttribute('aria-pressed', i === s)); b.querySelectorAll('.rvt>div').forEach((x, i) => { x.classList.toggle('on', i === s); i === s ? x.removeAttribute('aria-hidden') : x.setAttribute('aria-hidden', 'true'); }); if (auto) rvAuto(); else { clearTimeout(rvT); b.classList.add('held'); } };
const rvMount = el => { const r = el.querySelector('#rv7'); if (!r || el.closest('#board')) return; if (U.rvo) return; setTimeout(() => { if (!r.isConnected) return; U.rvo = 1; r.classList.add('op'); rvAuto(); }, still7() ? 0 : 900); };
const rvEnd = f => { clearTimeout(rvT); S.rvl = false; delete U.rvo; delete U.rvi; save(); const r = cur().querySelector('#rv7'); if (!r || still7()) { refresh(); f && f(); return; } r.classList.remove('st'); void r.offsetWidth; r.classList.add('cl'); setTimeout(() => { U.rvn = 1; refresh(); delete U.rvn; f && f(); }, 620); };
A.rvx = () => rvEnd(); A.rva = () => rvEnd(() => go('AddMember'));
/* play it again from the panel */
A.rev7 = () => { Object.assign(S, { rvl:true, fam:'none' }); delete U.rvo; delete U.rvi; U.who = '0'; U.ptb = 'Summary'; save(); root7(); };
