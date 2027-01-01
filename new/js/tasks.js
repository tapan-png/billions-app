/* Everything that can appear under "Needs you", from Tapan's list of 31 December 2026.
   id:[type, phase, icon, title, line, main action, where it goes, other actions]
   type: live (a call now), block, due, call, setup, info. Only setup tasks marked Not now or Hide, and news, can be put away */
const TK = {
  /* KYC and account */
  setup:['setup', 1, 'user-circle', 'Finish setting up your account', 'Your bank and a nominee are left', 'Continue', 'Onb:bank'],
  kycname:['block', 1, 'identification-card', 'Your name doesn’t match', 'PAN and Aadhaar spell it differently', 'Fix details', 'Account'],
  kycpan:['block', 1, 'scan', 'We couldn’t read your PAN photo', 'Take it again in good light', 'Upload', 'toast|Your camera would open here'],
  panlink:['block', 1, 'link', 'Link your PAN to Aadhaar', 'Your PAN is inactive until you do', 'How to link', 'Help'],
  bankver:['block', 1, 'bank', 'We couldn’t verify your bank', 'HDFC •• 8821. Try a ₹1 transfer again', 'Verify again', 'Flow:addbank'],
  kycrev:['info', 1, 'hourglass', 'Your KYC is being checked', 'Usually done in a day. We’ll tell you', '', ''],
  kycdue:['due', 1, 'arrows-clockwise', 'Update your KYC', 'It’s due by 15 January', 'Update', 'Account'],
  nominee:['setup', 1, 'identification-card', 'Add a nominee', 'Or choose not to have one. Takes a minute', 'Add nominee', 'Flow:nominee', ['Not now']],
  risk:['setup', 1, 'gauge', 'Your risk profile is over a year old', 'Seven questions, two minutes', 'Retake', 'Risk', ['Not now']],
  /* Demat, with Dhan */
  demat:['setup', 1, 'cards', 'Open a demat account', 'You need one for PMS and baskets', 'Open account', 'Flow:demat', ['Not now']],
  dematgo:['setup', 1, 'cards', 'Finish your demat application', 'You’ve filled it in, but not sent it', 'Continue', 'Flow:demat', ['Not now']],
  dematfix:['block', 1, 'signature', 'Sign your demat form again', 'The signature wasn’t clear', 'Fix', 'Flow:demat'],
  dematok:['info', 1, 'check-circle', 'Your demat account is ready', 'You can now open a PMS', 'Explore PMS', 'inv|Managed'],
  ddpi:['setup', 2, 'lock-key-open', 'Let baskets sell without an OTP', 'Needed each time a basket rebalances', 'Allow', 'Flow:ddpi', ['Not now']],
  /* Accreditation */
  accr:['setup', 1, 'medal', 'You may qualify as accredited', 'What you track has crossed ₹7.5 Cr', 'Check', 'Flow:accredit', ['Not now']],
  accrdue:['due', 1, 'medal', 'Your accreditation ends on 20 January', 'Renew it to stay in private deals', 'Renew', 'Flow:accredit'],
  /* PMS */
  pmssign:['due', 1, 'signature', 'Sign your AlphaGrep agreement', 'By 3 PM today, to start this week', 'Sign', 'Flow:pms'],
  pmstop:['block', 1, 'warning-circle', 'Your PMS top-up didn’t go through', '₹10 L to Carnelian. Nothing was taken', 'Try again', 'Flow:addmoney'],
  pmsrep:['info', 1, 'file-text', 'Your PMS report is ready', 'Carnelian, October to December', 'View', 'Reports'],
  /* Startups and private funds */
  spv:['due', 1, 'rocket-launch', 'Finish investing in Connect & Heal', 'Papers to sign by 4 January', 'Continue', 'Item:kairo'],
  units:['info', 1, 'check-circle', 'You now own a part of Atomberg', 'Your units have been allotted', 'View', 'Deal:2'],
  capcall:['due', 1, 'vault', 'Capital call due 8 January', 'Vivriti Bond Fund III, ₹25 L', 'Pay', 'Drawdowns'],
  /* US stocks and US Wallet */
  fatca:['block', 1, 'globe', 'Your FATCA form is missing', 'US stocks stay locked until it’s in', 'Complete', 'Flow:us'],
  uswal:['block', 1, 'wallet', 'Your US Wallet transfer failed', '₹84,100 is back in HDFC •• 8821', 'Check', 'Wallets'],
  lrs:['info', 1, 'gauge', 'Your overseas limit is nearly used', '$212,000 of $250,000 this year', 'Learn more', 'Help'],
  /* Expert calls */
  calllater:['call', 1, 'phone', 'Vipul Jain, tomorrow at 4 PM', 'About AlphaGrep PMS. 30 minutes', 'Reschedule', 'BookCall:alphagrep', ['Cancel call']],
  callsoon:['live', 1, 'phone', 'Vipul Jain, in 40 minutes', 'About AlphaGrep PMS. 30 minutes', 'Join', 'toast|The call would open here', ['Copy link', 'Reschedule', 'Cancel call']],
  callnow:['live', 1, 'phone', 'Vipul Jain is on the call', 'Started 2 minutes ago', 'Join', 'toast|The call would open here', ['Reschedule', 'Cancel call']],
  callmiss:['call', 1, 'phone', 'You missed your call with Vipul', 'Yesterday, 4 PM', 'Book again', 'BookCall:alphagrep'],
  /* Tracking */
  linkbn:['setup', 1, 'plugs', 'See what you own elsewhere', 'Link banks, funds and shares', 'Link accounts', 'Link', ['Not now']],
  linknew:['setup', 1, 'plugs', 'See everything in one place', 'PAN and phone number. Two minutes', 'Link accounts', 'Link'],
  aasoon:['due', 1, 'clock', 'Account access ends in 5 days', 'Renew it to keep your values fresh', 'Renew', 'Consent'],
  aagone:['block', 1, 'wifi-slash', 'Your values are 34 days old', 'Account access has ended', 'Renew access', 'Consent'],
  mfc:['setup', 1, 'arrows-clockwise', 'Refresh 4 funds', 'From MF Central, 2 days ago', 'Refresh', 'FipOtp:mf', ['Hide']],
  bankno:['setup', 1, 'bank', 'Yes Bank didn’t respond', 'The rest of your accounts are linked', 'Try again', 'FipOtp:1', ['Hide']],
  goldold:['setup', 1, 'coins', 'Update the value of your gold', 'Last changed six months ago', 'Update', 'Flow:manual', ['Hide']],
  /* SIPs */
  sipshort:['due', 1, 'warning-circle', '5 Jan SIP may bounce', 'ICICI is ₹8,000 short', 'Add money', 'Flow:addmoney'],
  mandate:['block', 1, 'credit-card', 'Your SIP autopay was declined', 'ICICI turned it down', 'Set up again', 'Banks'],
  /* Mutual funds and SIFs */
  ordrej:['block', 2, 'warning-circle', 'Your fund order didn’t go in', 'It reached us after the 3 PM cut-off', 'Place again', 'Orders'],
  allot:['info', 2, 'check-circle', 'Your fund units are in', 'Parag Parikh Flexi Cap, 541 units', '', ''],
  /* Allocate */
  plannew:['setup', 2, 'chart-donut', 'Get a plan for your money', 'A few questions, five minutes', 'Start Allocate', 'tab|Allocate'],
  planno:['setup', 2, 'chart-donut', 'You don’t have a plan yet', 'See how your funds could fit together', 'Open Allocate', 'tab|Allocate', ['Hide']],
  rebal:['due', 2, 'scales', 'Your plan has changed', 'You updated your risk profile', 'Review changes', 'Rebalance'],
  /* FDs, family, tax */
  fdend:['due', 3, 'lock-simple', 'Your FD ends on 12 January', 'Suryoday, ₹3.5 L', 'See options', 'FD'],
  famgo:['setup', 3, 'users-three', 'Finish adding Aditi', 'Waiting for the OTP', 'Continue', 'MemWait', ['Hide']],
  famstop:['info', 3, 'users-three', 'Suresh stopped sharing with you', 'Your family total leaves their money out', '', ''],
  harvest:['due', 3, 'percent', 'Use your losses before 31 March', 'They can lower tax on your gains', 'See how', 'TaxTip'],
  cgain:['info', 3, 'file-text', 'Your capital gains statement is ready', 'April to December', 'Download', 'Reports'] };
/* what a person at each level would plausibly see on one day */
const TKLV = { new:['setup', 'kycrev', 'plannew'], start:['kycdue', 'nominee', 'mfc', 'planno'], grow:['fatca', 'aasoon', 'nominee', 'risk', 'mfc', 'dematok'], est:['sipshort', 'spv', 'nominee', 'mfc', 'goldold', 'pmsrep'], hni:['callsoon', 'capcall', 'accrdue', 'risk', 'famgo', 'cgain'] };
