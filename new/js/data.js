/* Sample data. All names, prices and returns are illustrative. */
const ME = { name:'Rohan Mehta', first:'Rohan', ini:'RM', phone:'+91 98200 41187', no:'04281' };
const ASSETS = [ // id, name, icon, value, today %, where it can be bought on Billions, buckets
  ['stk','Stocks & ETFs','chart-line-up',133*L,.66,'ext',{eq:124.2,gold:4.3,re:4.5}], ['mf','Mutual funds','chart-pie-slice',117.4*L,.5,'ext',{eq:98,debt:9.4,alt:6.8,gold:3.2}],
  ['pms','PMS','briefcase',54.2*L,-.3,'bn',{eq:54.2}], ['pvt','Private funds','vault',48*L,0,'bn',{alt:48}], ['us','US stocks','globe',37.6*L,1.41,'bn',{eq:37.6}], ['nps','NPS','umbrella',36.2*L,.38,'ext',{eq:26.8,debt:9.4}],
  ['sup','Startups','lightning-f',24.2*L,0,'bn',{alt:24.2}], ['gold','Gold','coins',23.9*L,-.21,'ext',{gold:23.9}], ['bank','Bank accounts','bank',18.8*L,0,'ext',{cash:18.8}], ['sif','SIFs','scales',14.4*L,.12,'ext',{alt:14.4}],
  ['fd','Fixed deposits','lock-simple',9.7*L,.02,'ext',{debt:9.7}], ['pre','Pre-IPO','hourglass-high',9.6*L,0,'bn',{alt:9.6}], ['bond','Bonds','file-text',4*L,.02,'ext',{debt:4}]
].map(([id,name,icon,v,p,src,bk]) => ({ id,name,icon,v,p,src,bk }));
let assets = () => isNew() ? [] : ASSETS.filter(a => a.v > 0 && !(a.id === 'mf' && ['off', 'none'].includes(S.mft))).filter(a => S.user === 'billions' ? a.src === 'bn' : (S.user === 'full' || a.src === 'ext') && tracked(a.id));
const total = () => assets().reduce((t,a) => t + a.v, 0);
const today = () => dayOf7(assets().reduce((t,a) => t + a.v * a.p / 100, 0)) * (S.mood === 'down' ? -1.6 : S.mood === 'flat' ? .06 : 1);
const todayP = () => total() ? today() / total() * 100 : 0;

const F = (id,name,kind,cat,o) => ({ id,name,kind,cat,ini:name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase(),...o });
const HUE = ['var(--b1)','var(--n1)','var(--b2)','var(--b1d)','#3a6ea5','#0b2a52'];
const ITEMS = [
  // PMS
  F('alphagrep','Multi-Factor Quant','pms','Small & midcap',{by:'AlphaGrep',r:24.5,r1:11.2,r5:22.1,bm:16.2,min:50*L,aum:'₹859 Cr',risk:'High',d:'Buys small caps before institutions do, guided by 500+ quantitative signals.',why:['Beat the market in 7 of its 9 calendar years','Same team and signals since launch','Moves to cash when valuations run hot'],off:1}),
  F('carnelian','Contra (CCPS)','pms','Multicap',{by:'Carnelian',r:28.5,r1:14.1,r5:23.4,bm:16.2,min:50*L,aum:'₹4,120 Cr',risk:'High',d:'Buys good companies the market has fallen out of love with, and waits for the turn.',why:['Finds turnarounds early, sells into strength','Concentrated: about 25 stocks','Founders invest their own money alongside yours']}),
  F('alchemy','Smart Alpha 250','pms','Large & midcap',{by:'Alchemy',r:21,r1:9.6,r5:19.2,bm:15.4,min:50*L,aum:'₹1,240 Cr',risk:'Moderately high',d:'Rules-based picks from India’s 250 largest companies.',why:['A rulebook, not a star manager','Rebalances every month','Lower falls than midcap peers']}),
  F('equitree','Emerging Opportunities','pms','Small cap',{by:'Equitree',r:31.78,r1:8.2,r5:26.1,bm:22.4,min:CR,aum:'₹910 Cr',risk:'Very high',d:'Owns 15 to 18 small manufacturers and exporters, held for years.',why:['Deep work on companies few analysts cover','Low churn keeps taxes down','Best suited to 5+ year money']}),
  F('capitalmind','CM Mutual Fund Basket','pms','Hybrid',{by:'CapitalMind',r:17,r1:8.8,r5:15.1,bm:12.8,min:50*L,aum:'₹620 Cr',risk:'Moderate',d:'A managed basket of mutual funds across equity, debt and gold.',why:['One account, three asset classes','Smoothest ride on this list','Rebalanced for you']}),
  // Mutual funds
  F('ppfas','Parag Parikh Flexi Cap Fund','mf','Flexi cap',{by:'PPFAS',r:19.6,r1:11.2,r5:22.3,bm:16.2,min:1000,price:92.41,p:.42,score:91,risk:'Very high',held:28.4*L,inv:18*L,d:'Indian and global leaders bought with patience.'}),
  F('hdfcflexi','HDFC Flexi Cap Fund','mf','Flexi cap',{by:'HDFC',r:21,r1:10.4,r5:23.8,bm:16.2,min:500,price:1918.2,p:.51,score:89,risk:'Very high',held:21.2*L,inv:14.5*L,d:'A large flexi cap fund with a value tilt.'}),
  F('icicilarge','ICICI Prudential Large Cap Fund','mf','Large cap',{by:'ICICI',r:17.4,r1:8.4,r5:18.9,bm:14.3,min:500,price:112.6,p:.38,score:86,risk:'Very high',d:'India’s 100 biggest companies, actively picked.'}),
  F('motilal','Motilal Oswal Midcap Fund','mf','Mid cap',{by:'Motilal Oswal',r:25.8,r1:6.1,r5:27.2,bm:20.1,min:500,price:104.9,p:-.22,score:84,risk:'Very high',d:'A concentrated bet on about 30 mid-sized companies.'}),
  F('nippon','Nippon India Small Cap Fund','mf','Small cap',{by:'Nippon',r:23.9,r1:2.8,r5:29.4,bm:21.6,min:100,price:178.3,p:-.31,score:82,risk:'Very high',held:20*L,inv:12.7*L,d:'A widely spread small cap fund. Best for 7+ years.'}),
  F('icicimulti','ICICI Prudential Multi-Asset Fund','mf','Hybrid',{by:'ICICI',r:18.7,r1:12.9,r5:20.4,bm:13.4,min:500,price:812.4,p:.12,score:88,risk:'High',held:21.6*L,inv:16.3*L,d:'Equity, debt and gold in one fund.'}),
  F('mirae','Mirae Asset Large Cap Fund','mf','Large cap',{by:'Mirae',r:12.9,r1:5.2,r5:14.6,bm:14.3,min:500,price:118.2,p:.3,score:61,risk:'Very high',held:16.8*L,inv:12*L,d:'A steady large cap fund that has lagged lately.'}),
  F('hdfcbond','HDFC Corporate Bond Fund','mf','Debt',{by:'HDFC',r:7.6,r1:8.1,r5:6.4,bm:7.1,min:100,price:33.1,p:.02,score:80,risk:'Low',held:9.4*L,inv:8.1*L,d:'High-rated company bonds.'}),
  // SIF and Cat III
  F('altiva','Altiva Hybrid Long-Short Fund','sif','Hybrid long-short',{by:'Edelweiss',r:8.4,r1:8.4,bm:6.1,min:10*L,price:10.84,p:.06,risk:'Moderate',d:'Can short up to 25% of the fund, which can soften falls.',ret:'Since launch'}),
  F('qsif','qSIF Equity Long-Short Fund','sif','Equity long-short',{by:'Quant',r:7.1,r1:7.1,bm:6.1,min:10*L,price:10.71,p:.11,risk:'High',d:'Backs winners and bets against weak companies.',ret:'Since launch'}),
  F('avendus','Absolute Return Fund','cat3','Long-short',{by:'Avendus',r:11.8,r1:10.2,bm:7.1,min:CR,risk:'Moderate',aum:'₹2,400 Cr',d:'Aims for steady returns whichever way markets go.'}),
  F('altacura','AI Absolute Return Fund','cat3','Quant',{by:'Alta Cura',r:13.6,r1:12.4,bm:7.1,min:CR,risk:'Moderate',aum:'₹1,100 Cr',d:'Machine-run positions, balanced long and short.'}),
  // Indian stocks and ETFs
  F('lt','Larsen & Toubro','stk','Capital goods',{by:'NSE',r:24.1,r1:19,bm:14.3,price:3540,p:.82,risk:'Moderate',d:'India’s largest builder, with almost 3 years of orders in hand.'}),
  F('hdfcbank','HDFC Bank','stk','Banks',{by:'NSE',r:12.4,r1:16.2,bm:14.3,price:1952.4,p:2.1,risk:'Moderate',held:23.4*L,inv:16.1*L,d:'India’s largest private bank.'}),
  F('infy','Infosys','stk','IT',{by:'NSE',r:6.2,r1:3.4,bm:14.3,price:1672,p:1.4,risk:'Moderate',held:16.7*L,inv:13.2*L,d:'Global IT services, paid mostly in dollars.'}),
  F('coal','Coal India','stk','Power',{by:'NSE',r:22.7,r1:4.1,bm:14.3,price:381,p:.3,risk:'High',d:'India’s largest coal miner, and a steady dividend payer.'}),
  F('titan','Titan','stk','Consumer',{by:'NSE',r:10.8,r1:12,bm:14.3,price:3812,p:1.1,risk:'Moderate',held:11.2*L,inv:8.4*L,d:'Jewellery and watches, from Tanishq to Fastrack.'}),
  F('goldbees','Nippon India ETF Gold BeES','gold','Gold ETF',{by:'Nippon',r:18.2,r1:14.8,bm:15,price:101.2,p:.3,min:102,risk:'Moderate',aum:'₹22,400 Cr',d:'Pure gold, bought like a share.'}),
  F('hdfcgold','HDFC Gold ETF','gold','Gold ETF',{by:'HDFC',r:18.4,r1:14.9,bm:15,price:104.1,p:.3,min:105,risk:'Moderate',aum:'₹9,800 Cr',d:'99.5% pure gold held in a vault.'}),
  F('silverbees','Nippon India Silver ETF','silver','Silver ETF',{by:'Nippon',r:21.7,r1:22.4,bm:15,price:148.6,p:-.6,min:150,risk:'High',aum:'₹8,200 Cr',d:'Silver moves more than gold, in both directions.'}),
  F('embassy','Embassy Office Parks REIT','reit','Office REIT',{by:'NSE',r:9.8,r1:12.2,bm:7.1,price:412.3,p:.2,min:413,risk:'Moderate',yld:'5.9%',d:'Own a slice of 14 office parks and collect rent.'}),
  F('nexus','Nexus Select Trust','reit','Mall REIT',{by:'NSE',r:13.1,r1:15.4,bm:7.1,price:158.4,p:.4,min:159,risk:'Moderate',yld:'5.6%',d:'19 malls across 15 cities.'}),
  // US
  F('nvda','NVIDIA','us','Semiconductors',{by:'NASDAQ',tk:'NVDA',r:62,r1:38,bm:17,price:125.53,p:2.61,risk:'High',held:9.8*L,inv:4.2*L,d:'Designs the chips that train most AI models.'}),
  F('aapl','Apple','us','Phones and computers',{by:'NASDAQ',tk:'AAPL',r:21,r1:14,bm:17,price:342.56,p:1.9,risk:'Moderate',held:8.1*L,inv:6*L,d:'iPhones, Macs and a fast-growing services business.'}),
  F('googl','Alphabet','us','Search and video',{by:'NASDAQ',tk:'GOOGL',r:28,r1:31,bm:17,price:251.3,p:.88,risk:'Moderate',d:'Search, YouTube, Android and cloud.'}),
  F('amzn','Amazon','us','Shopping and cloud',{by:'NASDAQ',tk:'AMZN',r:24,r1:12,bm:17,price:226.5,p:.62,risk:'Moderate',d:'The parcel at your door and the servers behind it.'}),
  F('wmt','Walmart','us','Retail',{by:'NYSE',tk:'WMT',r:19,r1:16,bm:17,price:235.67,p:.84,risk:'Low',d:'The world’s largest retailer, and the owner of Flipkart.'}),
  F('sbux','Starbucks','us','Coffee',{by:'NASDAQ',tk:'SBUX',r:2,r1:-6,bm:17,price:84.5,p:.31,risk:'Moderate',d:'About 40,000 cafés around the world.'}),
  F('ko','Coca-Cola','us','Soft drinks',{by:'NYSE',tk:'KO',r:7,r1:9,bm:17,price:69.8,p:.18,risk:'Low',d:'Sold in more than 200 countries.'}),
  F('tsla','Tesla','us','Electric cars',{by:'NASDAQ',tk:'TSLA',r:18,r1:22,bm:17,price:345.82,p:7.64,risk:'High',d:'Electric cars, batteries and robotaxis.'}),
  F('amd','AMD','us','Semiconductors',{by:'NASDAQ',tk:'AMD',r:30,r1:21,bm:17,price:214.6,p:.94,risk:'High',d:'NVIDIA’s closest rival in AI chips.'}),
  F('msft','Microsoft','us','Software and cloud',{by:'NASDAQ',tk:'MSFT',r:22,r1:16,bm:17,price:512.4,p:.71,risk:'Moderate',d:'Windows, Office and the Azure cloud.'}),
  F('tsm','TSMC','us','Chip factories',{by:'NYSE',tk:'TSM',r:36,r1:31,bm:17,price:246.1,p:1.12,risk:'High',d:'Makes most of the world’s advanced chips.'}),
  F('asml','ASML','us','Chip machines',{by:'NASDAQ',tk:'ASML',r:14,r1:18,bm:17,price:942.8,p:.45,risk:'High',d:'The only maker of the machines that print the smallest chips.'}),
  F('ant','Anthropic','us','AI research',{by:'Sample listing',tk:'ANT',r:.01,r1:8.5,bm:17,price:88.91,p:8.5,risk:'High',d:'Builds the Claude AI models. Shown as a sample listing in this prototype.'}),
  F('vgt','Vanguard Information Technology ETF','usetf','Technology',{by:'NYSE Arca',tk:'VGT',r:27.1,r1:28.05,bm:16,price:742.1,p:1.2,risk:'High',d:'About 300 US technology companies in one trade.'}),
  F('arkk','ARK Innovation','usetf','Innovation',{by:'NYSE Arca',tk:'ARKK',r:31.4,r1:56.12,bm:16,price:84.2,p:2.1,risk:'Very high',d:'A concentrated bet on companies that lose money today.'}),
  F('xlk','State Street Technology Select Sector SPDR','usetf','Technology',{by:'NYSE Arca',tk:'XLK',r:26.4,r1:30.65,bm:16,price:281.6,p:1.1,risk:'High',d:'The technology slice of the S&P 500.'}),
  F('aiq','Global X AI & Technology','usetf','AI',{by:'NASDAQ',tk:'AIQ',r:25.8,r1:32.38,bm:16,price:51.3,p:1.4,risk:'High',d:'Companies that build AI or run on it.'}),
  F('voo','Vanguard S&P 500 ETF','usetf','US market',{by:'NYSE Arca',tk:'VOO',r:19.4,r1:17,bm:16,price:635.54,p:0.34,risk:'Moderate',d:'America’s 500 biggest companies in one trade.'}),
  F('vt','Vanguard Total World ETF','usetf','World',{by:'NYSE Arca',tk:'VT',r:16.2,r1:16,bm:16,price:141.2,p:.5,risk:'Moderate',d:'The whole world in one fund.'}),
  F('qqq','Invesco QQQ','usetf','Tech',{by:'NASDAQ',tk:'QQQ',r:25.1,r1:28.05,bm:16,price:618.4,p:1.1,risk:'High',d:'Big tech, in one trade.'}),
  F('gift500','Parag Parikh S&P 500 Fund (IFSC)','gfund','US market',{by:'PPFAS Gift',r:17.8,r1:16.4,bm:17,price:14.2,p:.6,min:500,usd:1,risk:'Moderate',d:'A dollar fund from GIFT City. America’s 500 biggest companies in one.'}),
  F('giftworld','DSP Global Equity Fund','gfund','World',{by:'DSP',r:15.1,r1:14.8,bm:16,price:12.7,p:.4,min:5000,usd:1,risk:'Moderate',d:'30 to 50 large companies from around the world, picked by hand.'}),
  // US baskets: equal parts of US shares already in this list
  F('ubrands','Everyday Brands','usbsk','Consumer',{by:'Billions',r:12.6,r1:10.2,bm:16,min:100,usd:1,n:5,risk:'Moderate',d:'Shops, drinks and phones people buy in good years and bad.',in:['wmt','ko','sbux','amzn','aapl']}),
  F('uchips','Chip Makers','usbsk','Technology',{by:'Billions',r:31.2,r1:27.4,bm:16,min:100,usd:1,n:4,risk:'Very high',d:'The companies that design chips, and the ones that print them.',in:['nvda','amd','tsm','asml']}),
  F('uaistack','The AI Stack','usbsk','AI',{by:'Billions',r:27.8,r1:22.6,bm:16,min:150,usd:1,n:6,risk:'High',d:'From the chip to the app, one company or two at every step.',in:['nvda','tsm','asml','msft','amzn','googl']}),
  F('ubig','American Giants','usbsk','Large companies',{by:'Billions',r:21.4,r1:18.1,bm:16,min:150,usd:1,n:6,risk:'High',d:'Six of the largest names listed in the US, in equal parts.',in:['aapl','msft','nvda','amzn','googl','wmt']}),
  // Baskets
  F('leaders','India Leaders 15','basket','Core',{by:'Billions',r:15.8,r1:9.4,bm:14.3,min:18400,n:15,fee:'Free',risk:'Low',d:'Fifteen of India’s largest, most consistent companies, equal-weighted.'}),
  F('defence','Defence & Aerospace','basket','Thematic',{by:'Billions',r:48.2,r1:21.6,bm:14.3,min:42600,n:10,fee:'₹499/qtr',risk:'High',d:'Companies building India’s planes, ships and radars.'}),
  F('ev','EV & Mobility','basket','Thematic',{by:'Billions',r:26.1,r1:4.2,bm:14.3,min:31200,n:12,fee:'₹499/qtr',risk:'High',d:'Electric car and scooter makers, and their suppliers.'}),
  F('psu','PSU Dividend','basket','Dividend',{by:'Billions',r:29.4,r1:7.8,bm:14.3,min:22400,n:12,fee:'₹399/qtr',risk:'Moderate',d:'State-owned companies with steady payouts.'}),
  F('momentum','Momentum 20 Algo','algo','Algo',{by:'Billions',r:33.6,r1:12.4,bm:14.3,min:50000,n:20,fee:'₹999/qtr',risk:'High',d:'Rules buy strength each week and step aside when trends break.'}),
  // Private
  F('kairo','Connect & Heal','deal','Health tech · Growth',{by:'Co-invest',min:5*L,raise:'₹18 Cr',val:'Not shared',fill:72,close:6,risk:'Very high',d:'One health plan for staff and their families: checkups, doctors, tests and medicines, paid for by employers.',why:['Novo Holdings put in $50 million in December 2026','Runs five accredited labs, and is opening family clinics','Founded in 2016 in Bengaluru']}),
  F('verdant','Smart Joules','deal','Climate tech · Series B',{by:'Co-invest',min:5*L,raise:'₹6 Cr',val:'Not shared',fill:45,close:12,risk:'Very high',d:'Cuts energy bills for large buildings, with no money up front.',why:['Says it has saved customers about ₹266 Cr on energy','Its $10 million Series B was led by SBI Ventures','Founded in 2014']}),
  F('paylane','Ambak','deal','Fintech · Series A',{by:'Co-invest',min:5*L,raise:'₹10 Cr',val:'Not shared',fill:28,close:18,risk:'Very high',d:'Helps home buyers and loan agents find and close a home loan.',why:['₹9,000 Cr of home loans in the year to March 2026','Over 20,000 partners and 80 lenders in 13 cities','Z47 and Quona Capital led its $15 million Series A']}),
  F('lattice','Databricks','gdeal','US data and AI company',{by:'Secondary via SPV',min:10000,usd:1,raise:'$40M',val:'$236B',fill:61,close:9,risk:'Very high',d:'Software companies use to store their data and build AI on it.',why:['Yearly revenue pace passed $8 billion, up over 70%','Over 20,000 customers, including 70% of the Fortune 500','Raised $4 billion in December 2026, led by TPG']}),
  F('zenvolt','Battery Smart','pre','EV battery swapping',{by:'Unlisted',price:428,min:21400,risk:'High',lock:'6-month lock-in after listing',d:'Electric rickshaw and scooter drivers swap an empty battery for a full one.',why:['Draft papers filed with SEBI for a ₹1,650 Cr IPO','About 1,310 swap stations in over 80 cities','Revenue up 33% to ₹315 Cr in the year to March 2026']}),
  F('nse','PhonePe','pre','Payments',{by:'Unlisted',price:2080,min:2*L,risk:'High',held:9.6*L,inv:7.1*L,lock:'6-month lock-in after listing',d:'India’s largest UPI app, before it lists.',why:['Handles about 48% of UPI payments by value','25.9 crore people use it every month','Its IPO was put on hold once in 2026']}),
  F('crescent','Vivriti Diversified Bond Fund III','pfund','Category II AIF',{by:'Vivriti',r:14.2,min:CR,close:21,fill:64,risk:'Moderately high',d:'Lends to mid-sized Indian companies to grow, buy or refinance.',why:['The fund before it closed at ₹2,200 Cr','That fund has made 24 loans so far','Aims to raise ₹2,500 Cr']}),
  F('northarc','India Business Excellence Fund V','pfund','Category II AIF',{by:'Motilal Oswal Alternates',r:22.4,min:CR,close:40,fill:38,risk:'High',d:'Buys stakes in mid-sized private companies.',why:['Consumer, finance, health, manufacturing and technology','Already owns a part of Lahori Zeera and Vistaar Finance','The team put in about 10% of the money']}),
  // Bonds and FDs
  F('rec','REC Ltd 2031','bond','Corporate · AAA',{by:'CRISIL AAA',y:7.35,min:10018,term:'4.1 yrs',risk:'Low',fill:76,d:'Government-owned lender to India’s power sector.'}),
  F('gsec','Govt of India 2033','bond','Government',{by:'Sovereign',y:6.58,min:10000,term:'6.8 yrs',risk:'Lowest',fill:22,d:'Backed by the Government of India.'}),
  F('muthoot','Muthoot Finance 2029','bond','Corporate · AA+',{by:'CRISIL AA+',y:8.45,min:1000,term:'2.6 yrs',risk:'Moderate',fill:58,d:'Gold loan company. Interest paid monthly.'}),
  F('suryoday','Suryoday SFB','fd','Small finance bank',{by:'Highest rate',y:8,min:1000,risk:'Low',d:'8.00% for 3 years. Insured up to ₹5 L by DICGC.'}),
  F('icicifd','ICICI Bank','fd','Big bank',{by:'Most trusted',y:6.5,min:10000,risk:'Lowest',d:'6.50% for 3 years at one of India’s largest banks.'}),
  F('unity','Unity SFB','fd','Small finance bank',{by:'No penalty',y:7.9,min:1000,risk:'Low',d:'7.90% for 3 years, and you can break it without a penalty.'}),
  F('nre','Suryoday NRE FD','fd','NRE deposit',{by:'Tax-free in India',y:7.9,min:10000,risk:'Low',nri:1,d:'For NRIs. Interest is tax-free in India and can go back abroad.'})
];
ITEMS.forEach((x, i) => x.c = HUE[i % HUE.length]);
const MORE7 = {}, it = id => ITEMS.find(x => x.id === id) || MORE7[id], of = (...k) => ITEMS.filter(x => k.includes(x.kind));
const lg = (x, c = '') => LOGO[x.id] ? `<img class="lg ${c}" src="img/l-${LOGO[x.id]}.png" alt="">` : `<span class="lg ${c}" style="background:${BRC[x.id] || x.c}">${x.ini}</span>`;
const pr = x => x.price == null ? '' : (['us','usetf','gfund'].includes(x.kind) ? usd(x.price) : '₹' + x.price.toLocaleString('en-IN', { minimumFractionDigits:x.price % 1 ? 2 : 0 }));
const KIND = { pms:'PMS', mf:'Mutual fund', sif:'SIF', cat3:'Cat III AIF', stk:'Indian stock', gold:'Gold ETF', silver:'Silver ETF', reit:'REIT', us:'US stock', usetf:'US ETF', gfund:'GIFT fund', usbsk:'US basket', basket:'Stock basket', algo:'Algo basket', deal:'Startup', gdeal:'Global round', pre:'Pre-IPO', pfund:'Private fund', bond:'Bond', fd:'Fixed deposit' };

/* ---------- things worth knowing: used in loaders, skeletons and pull to refresh ---------- */
const sipT = sipFv(10000, 12, 20), s25 = sipFv(10000, 12, 35), s35 = sipFv(10000, 12, 25), stepT = sipFv(10000, 12, 20, 10), fee = fv(CR, 12, 20) - fv(CR, 11, 20);
const TIPS = [
  { t:'The rule of 72', d:'Divide 72 by your yearly return. At 12%, money doubles in about 6 years.', v:'double' },
  { t:'Boring wins', d:`₹10,000 a month for 20 years at 12% becomes about ${inr(sipT)}. You’d have put in ₹24 L.`, v:'grow' },
  { t:'Ten years is worth crores', d:`₹10,000 a month until 60 at 12%: start at 25 for ${inr(s25)}, start at 35 for ${inr(s35)}.`, v:'two' },
  { t:'A 50% fall needs a 100% rise', d:'That’s why losing less often beats winning more.', v:'fall' },
  { t:'What 1% costs', d:`On ₹1 Cr over 20 years, earning 11% instead of 12% leaves you with ${inr(fee)} less.`, v:'two' },
  { t:'Raise your SIP with your salary', d:`Step a ₹10,000 SIP up 10% a year and 20 years at 12% ends near ${inr(stepT)}, not ${inr(sipT)}.`, v:'grow' },
  { t:'The quiet tax', d:'At 6% inflation, ₹1 Cr buys about half as much in 12 years.', v:'fall' },
  { t:'Born in 1875', d:'The BSE is Asia’s oldest stock exchange. Its brokers first met under a banyan tree in Mumbai.', v:'city' },
  { t:'The Sensex began at 100', d:'Its base year is 1978–79. Every point since then is growth on that 100.', v:'grow' },
  { t:'₹ is younger than you think', d:'The rupee sign was adopted in 2010, designed by D. Udaya Kumar.', v:'coin' },
  { t:'India’s first fund', d:'Unit Trust of India launched US-64 in 1964. It was the only fund house for over 20 years.', v:'city' },
  { t:'Six months first', d:'Keep six months of expenses in cash. It’s what lets the rest of your money stay invested.', v:'coin' }
];
const QUIZ = [
  { q:'Can ₹1 L at 12% become ₹10 L in 20 years?', a:['Not quite','Yes, just about'], c:1, w:`It becomes ${inr(fv(L, 12, 20))}. Growth does most of its work in the last few years.` },
  { q:'Your fund falls 20%. What gets you back to even?', a:['A 20% rise','A 25% rise'], c:1, w:'₹100 falls to ₹80. You need ₹20 on ₹80, which is 25%.' },
  { q:'Which grows more in 30 years: ₹5,000 a month from today, or ₹10,000 a month from year 10?', a:['₹5,000 today','₹10,000 later'], c:0, w:`At 12%: ${inr(sipFv(5000, 12, 30))} against ${inr(sipFv(10000, 12, 20))}. Time beats twice the money.` },
  { q:'How much of a bank’s FD is insured?', a:['All of it','Up to ₹5 L'], c:1, w:'DICGC insures ₹5 lakh per depositor per bank, interest included.' },
  { q:'Which is taxed on sale: gains over ₹1.25 L a year on listed shares, held over a year?', a:['Yes, taxed','No, tax-free'], c:0, w:'Long-term gains above ₹1.25 L a year are taxed at 12.5%. Below it, nothing.' }
];
const MILES = [ // the financial journey, oldest first
  { y:'Jan 2022', t:'First investment', d:'₹5,000 in a flexi cap fund. It is worth ₹8,940 today.', v:5000, ic:'plant' },
  { y:'Mar 2023', t:'Crossed ₹1 L', d:'It took 14 months. The next lakh took four.', v:L, ic:'flag' },
  { y:'Jun 2024', t:'Held through a 6% fall', d:'Election results day. You didn’t sell. It came back in three trading days.', v:12*L, ic:'shield-check' },
  { y:'Sep 2025', t:'First PMS', d:'₹50 L with Carnelian. Your money got its own manager.', v:1.4*CR, ic:'briefcase' },
  { y:'Mar 2026', t:'Backed a startup', d:'₹5 L in Rapido, now marked up 44%.', v:2.6*CR, ic:'rocket-launch' },
  { y:'Oct 2026', t:'Crossed ₹5 Cr', d:'Your last ₹1 Cr came five times faster than your first.', v:5*CR, ic:'trophy' }
];
const LEVELS = [ ['Starter',1,'₹0 to ₹10 L',0], ['Operator',2,'₹10 L to ₹1 Cr',10*L], ['Strategist',3,'₹1 Cr to ₹5 Cr',CR], ['Insider',4,'₹5 Cr to ₹25 Cr',5*CR], ['Architect',5,'₹25 Cr and above',25*CR] ];
const level = () => { const t = total(); let i = 0; LEVELS.forEach((l, k) => { if (t >= l[3]) i = k; }); return i; };
