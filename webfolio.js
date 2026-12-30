/* ADCREWS360 webfolio. All page content that changes on click lives in the lists below. */
{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const small=()=>matchMedia('(max-width:860px)').matches;
const spot=()=>window.WF_SPOT?window.WF_SPOT():location.hash.slice(1);
const press=(list,i)=>list.forEach((b,n)=>b.setAttribute('aria-pressed',n===i));
const fade=el=>{el.classList.remove('fade');void el.offsetWidth;el.classList.add('fade')};

/* ---------- Content ---------- */
const STAGES=[
 {name:'Assess',tag:'Business and operational signals',ask:'What is really happening, who does it affect, and what evidence do we have?',use:'Lean Six Sigma, process redesign, KPI frameworks',did:'At Sandoz, analytics-led process redesign saved $12M and cut backorders 43%.',num:'$12M',cap:'saved in supply chain',to:'story.html#supply'},
 {name:'Frame',tag:'Insights into strategic decisions',ask:'Which choice are we really making, and what does each option trade away?',use:'ROI analysis, investment models, customer segmentation',did:'At Sandoz, pricing and segmentation work added $21M in gross profit.',num:'$21M',cap:'gross profit from pricing',to:'story.html#pricing'},
 {name:'Align',tag:'People, process, priorities',ask:'Does everyone have the same facts, and does each result have an owner?',use:'Data governance, shared KPIs, monthly prioritization reviews',did:'At Sandoz, 5,000+ queries became 200 shared reports across the business.',num:'96%',cap:'fewer report queries',to:'results.html#reports'},
 {name:'Deliver',tag:'Roadmaps and execution',ask:'What can we put in people’s hands early, and what does it unlock next?',use:'Roadmaps, analytics platforms, product-launch analytics',did:'At AmerisourceBergen, a market-insights platform generated $25M in gross profit.',num:'$25M',cap:'from one insights platform',to:'results.html#growth'},
 {name:'Optimize',tag:'Financial impact and measurable results',ask:'Is it still working, and where is the next point of margin?',use:'Forecasting, inventory controls, sourcing strategy',did:'At Fibonacci, overstock costs fell 67% and cost of goods sold fell 38%.',num:'67%',cap:'lower overstock costs',to:'results.html#margin'}];
const COL=['var(--s0)','var(--s1)','var(--s2)','var(--s3)','var(--s4)'];

/* Put the hard call for each case between the quotes after call: and the dashed note goes away. */
const CASES=[
 {id:'growth',call:'',skills:'Business architecture, analytics, executive advisory',ask:'Growth is hiding in our data',who:'AmerisourceBergen, 2018 to 2021',num:'$48M',what:'gross profit growth through NDC expansion and data-informed pricing',
  bars:[['NDC expansion and pricing','$48M',100],['Distribution and supply chain analytics','$27M',56],['Market-insights platform','$25M',52]],note:'Gross profit by initiative.',
  steps:[['The challenge','Customer, product, pricing and distribution information sat apart, so opportunities were hard to see.'],['My role','Internal business architect and strategic consultant to executives, inside Enterprise Data & Analytics.'],['What I did','Designed and deployed a market-insights platform, and turned product, pricing and distribution analysis into recommendations leaders could act on.'],['What changed','Better product and customer visibility, and support for 100+ brand and generic launches.']]},
 {id:'reports',call:'',skills:'Data governance, business intelligence, leading a team',ask:'We have thousands of reports and no clear answer',who:'Sandoz, 2017 to 2018',num:'96%',what:'fewer report queries: 5,000+ became 200',
  dots:1,note:'Each square is 200 queries. The dark one is what was left.',
  steps:[['The challenge','Reporting was spread across 5,000+ SAP BI queries, with inconsistent information.'],['My role','Head of MIS & Analytics, supporting seven business units.'],['What I did','Consolidated reporting into QlikSense, set a five-year data roadmap, and led a data lake joining 100+ sources.'],['What changed','One consistent reporting foundation, and a faster financial close.']]},
 {id:'margin',call:'',skills:'Operations, supply chain, forecasting, go-to-market',ask:'Too much stock, too little margin',who:'Fibonacci, 2021 to 2026',num:'67%',what:'lower overstock costs, with cost of goods sold down 38%',
  bars:[['Overstock costs after','33',33],['Cost of goods sold after','62',62]],note:'Indexed: each started at 100.',
  steps:[['The challenge','A new consumer products business had to grow without tying up cash in inventory.'],['My role','Managing Director, Strategy & Operations. I ran it end to end.'],['What I did','Paired analytics-driven forecasting with inventory controls, and redesigned sourcing and supply chain.'],['What changed','The product launch beat first-month sales targets by 52%.']]}];

const SCENES=[
 {tab:'Five priorities',q:'Five teams each say their project is the top priority. The budget covers two. Where do you start?',
  opts:[['Fund the two with the best ROI','Fast and defensible. But each team wrote its own ROI, so you may be ranking optimism.'],['Give each team a smaller share','Nobody is upset today. Five underfunded projects usually finish as zero results.'],['Agree how value will be judged first','Slower by a week. After that, the ranking is much harder to argue with.']],
  mine:'I would get the five leaders to agree on the yardstick before anyone sees a ranking. Then two get funded properly, and the other three know what would change the answer.',why:'Clarity beats complexity'},
 {tab:'AI by next quarter',q:'The CEO wants an AI tool live by next quarter. Nobody has named the problem it should solve.',
  opts:[['Buy a proven tool and roll it out','You hit the date. Adoption is the risk, because no one asked for it.'],['Hold off until there is an AI strategy','Careful, but the energy fades and so does your seat at the table.'],['Find one painful process and prototype there','Small and quick. It has to be a process people already complain about.']],
  mine:'I would keep the deadline and change the question: which process costs us the most time today? A working prototype in one team teaches us more than a strategy document.',why:'Start with the real problem'},
 {tab:'Quiet resistance',q:'The roadmap is green. But the team has quietly gone back to the old spreadsheet.',
  opts:[['Make the new process mandatory','Usage goes up on paper. The spreadsheet moves somewhere you can’t see it.'],['Run the training again','Helpful if skill is the gap. Often it isn’t.'],['Sit with the people who switched back','Uncomfortable and useful. They know what the design missed.']],
  mine:'I would ask to see the spreadsheet. It is usually the best requirements document in the building. Then I would fix the gap with them and let them show the others.',why:'People make change work'}];

const ROLES=[
 {y:2003,c:0,skill:'Operations and logistics',org:'Early career',t:'Johnson & Johnson (co-op), TruePosition, Cephalon',w:'2003 to 2007',li:['Worked across suppliers, logistics, refurbishment and operations.']},
 {y:2007,c:0,skill:'Enterprise systems',org:'Sandoz (Novartis)',t:'Commercial IT, then global SAP implementation',w:'2007 to 2010',li:['Supported SAP, EDI and Siebel for commercial operations.','Turned business requirements into specifications, testing and working systems.','Joined the global SAP ERP implementation.']},
 {y:2011,c:1,skill:'Operational excellence',org:'Sandoz (Novartis)',t:'Associate Director, Process Improvement & Analytics',w:'2011 to 2014',n:'$12M saved',li:['Cut backorders 43% through analytics-led process redesign.','Raised service levels 20% and forecast accuracy 25%.'],id:'supply'},
 {y:2014,c:1,skill:'Financial and portfolio strategy',org:'Sandoz (Novartis)',t:'Associate Director, Business Planning & Analysis',w:'2014 to 2017',n:'$21M gross profit',li:['Directed financial strategy for a $361M portfolio.','Built the ROI and investment models behind leadership decisions.'],id:'pricing'},
 {y:2017,c:2,skill:'Data strategy and governance',org:'Sandoz (Novartis)',t:'Head of MIS & Analytics',w:'2017 to 2018',n:'96% fewer queries',li:['Consolidated 5,000+ queries into 200 reports.','Set a five-year data roadmap and led a data lake with 100+ sources.'],to:'reports'},
 {y:2018,c:2,skill:'Commercial insight',org:'AmerisourceBergen',t:'Strategic Business Architect, Innovation Solutions',w:'2018 to 2021',n:'$73M+ gross profit',li:['Advised executives across the enterprise on operating models and capabilities.','Designed and deployed the market-insights platform.'],to:'growth'},
 {y:2021,c:3,skill:'Running a business',org:'Fibonacci',t:'Managing Director, Strategy & Operations',w:'2021 to 2026',n:'67% lower overstock costs',li:['Built a consumer products business from concept to market.','Beat first-month launch targets by 52%.'],to:'margin'},
 {y:2026,c:4,skill:'Architecture and transformation',org:'MYR Group',t:'Project Manager, Operations, Business Architecture & Analytics',w:'2026 to present',n:'$60M+ portfolio',li:['Architecting PATHWAY, a multi-year transformation roadmap.','Leading Project360, a shared performance framework.']}];

/* ---------- Header menu ---------- */
const mt=$('.menu-toggle'),nav=$('.nav');
mt.onclick=()=>mt.setAttribute('aria-expanded',nav.classList.toggle('open'));
nav.onclick=e=>{if(e.target.closest('a')){nav.classList.remove('open');mt.setAttribute('aria-expanded','false')}};

const bars=c=>c.dots?`<div class="dots" role="img" aria-label="25 squares, one remaining">${'<i></i>'.repeat(24)}<i class="k"></i></div>`:
 `<div class="bars">${c.bars.map(b=>`<div class="bar"><span>${b[0]}</span><b>${b[1]}</b><i style="--w:${b[2]}%${b[3]?`;--c:${b[3]}`:''}"></i></div>`).join('')}</div>`;

/* ---------- Home dial ---------- */
if($('#dial')){
 const dial=$('#dial'),P=(r,a)=>{a=a*Math.PI/180;return (r*Math.cos(a)).toFixed(2)+' '+(r*Math.sin(a)).toFixed(2)};
 const arc=(r,a,b)=>`M${P(r,a)}A${r} ${r} 0 0 ${b>a?1:0} ${P(r,b)}`;
 let s='<defs><radialGradient id="face"><stop offset="0" stop-color="#0d4258"/><stop offset="1" stop-color="#062235"/></radialGradient>';
 STAGES.forEach((_,i)=>{const m=-90+i*72,low=i===2||i===3;s+=`<path id="tp${i}" d="${low?arc(156,m+33,m-33):arc(144,m-33,m+33)}"/>`});
 s+='</defs><g class="spin" id="ticks">'+Array.from({length:120},(_,i)=>{const a=i*3,l=i%10===0;return `<path d="M${P(186,a)}L${P(l?199:193,a)}" stroke="${l?'#36e0c5':'#6d8b9b'}" stroke-width="${l?2:1}"/>`}).join('')+'</g>';
 STAGES.forEach((t,i)=>{const m=-90+i*72;s+=`<g class="seg" role="button" tabindex="0" aria-pressed="false" aria-label="${t.name}: ${t.tag}"><path class="arc" d="${arc(150,m-34.6,m+34.6)}" fill="none" stroke="${['#0b73ba','#0a7f98','#0a8279','#0a8058','#0a7544'][i]}" stroke-width="44"/><text text-anchor="middle"><textPath href="#tp${i}" startOffset="50%">${t.name}</textPath></text></g>`});
 s+='<circle r="112" fill="url(#face)"/><g class="spin" id="hand"><path d="M0-122L8-108H-8Z" fill="#36e0c5"/></g><text class="big" text-anchor="middle" y="16" id="dnum">360</text><text class="cap" text-anchor="middle" y="44" id="dcap">five stages, one loop</text>';
 dial.innerHTML=s;
 const segs=$$('.seg',dial),panel=$('#stage'),intro=$('#intro');let turn=0,cur=-1;
 const point=i=>{let d=((i*72-turn)%360+540)%360-180;turn+=d;$('#hand').style.transform=`rotate(${turn}deg)`;$('#ticks').style.transform=`rotate(${-turn/2}deg)`};
 const show=i=>{cur=i;dial.classList.toggle('on',i>=0);press(segs,i);
  $('#dnum').textContent=i<0?'360':STAGES[i].num;$('#dcap').textContent=i<0?'five stages, one loop':STAGES[i].cap;
  $('#dhint').textContent=i<0?'Pick a stage to see how I work.':'Pick another stage, or keep going around.';
  if(i<0){panel.hidden=true;intro.hidden=false;point(0);fade(intro);return}
  const t=STAGES[i];point(i);intro.hidden=!small();panel.hidden=false;
  panel.innerHTML=`<h2 tabindex="-1">${t.name}</h2><p class="lead">${t.tag}</p><dl><div><dt>The question I ask</dt><dd>${t.ask}</dd></div><div><dt>What I use</dt><dd>${t.use}</dd></div><div><dt>Where I’ve done it</dt><dd>${t.did}</dd></div></dl><div class="row"><a class="btn" href="${t.to}">${t.to.startsWith('results')?'See the case':'See that role'}</a><button class="btn line" type="button" id="nexts">Next: ${STAGES[(i+1)%5].name}</button><button class="btn line" type="button" id="backs">Close</button></div>`;
  fade(panel);$('#nexts').onclick=()=>{show((i+1)%5);$('#nexts').focus({preventScroll:true})};$('#backs').onclick=()=>show(-1);
  if(small())panel.scrollIntoView({behavior:'smooth',block:'nearest'})};
 segs.forEach((g,i)=>{g.onclick=()=>show(i===cur?-1:i);g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();show(i)}const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(d){e.preventDefault();segs[(i+d+5)%5].focus()}}});
 $('#start').onclick=()=>show(0);
 addEventListener('resize',()=>{if(cur>=0)intro.hidden=!small()});
}

/* ---------- Results ---------- */
if($('#pick')){
 $('#pick').innerHTML=CASES.map(c=>`<button type="button">${c.ask}<small>${c.who}</small></button>`).join('');
 const bs=$$('#pick button'),out=$('#case');
 const show=(i,go)=>{const c=CASES[i];press(bs,i);
  const li=s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`,call=c.call?li(['The hard call',c.call]):'<li><b>The hard call</b><span class="todo">Andrew: one or two sentences on the toughest decision here, and what you gave up to make it.</span></li>';
  out.innerHTML=`<div><p class="huge">${c.num}</p><p class="what">${c.what}</p>${bars(c)}<p class="fine">${c.note}</p></div><ol class="trail">${li(c.steps[0])}${li(c.steps[1])}${call}${li(c.steps[2])}${li(c.steps[3])}${li(['What it took',c.skills])}</ol>`;
  fade(out);if(go&&small())out.scrollIntoView({behavior:'smooth'})};
 bs.forEach((b,i)=>b.onclick=()=>show(i,1));
 const at=()=>{const i=CASES.findIndex(c=>c.id===spot());if(i>=0)show(i)};
 show(0);at();addEventListener('hashchange',at);
}

/* ---------- Thinking ---------- */
if($('#scen')){
 const tabs=$('#stabs'),q=$('#sq'),op=$('#sopts'),an=$('#sans');
 tabs.innerHTML=SCENES.map(s=>`<button type="button">${s.tab}</button>`).join('');
 const T=$$('button',tabs);
 const show=i=>{const s=SCENES[i];press(T,i);q.textContent=s.q;op.innerHTML=s.opts.map(o=>`<button type="button" aria-pressed="false">${o[0]}</button>`).join('');
  an.innerHTML='<p class="mine">Make a call first. Then I’ll show you mine.</p>';
  $$('button',op).forEach((b,n)=>b.onclick=()=>{press($$('button',op),n);an.innerHTML=`<div><h3>If you do that</h3><p>${s.opts[n][1]}</p></div><div><h3>What I’d do</h3><p class="mine">${s.mine}</p></div><div><h3>The belief behind it</h3><p>${s.why}</p></div><div>${i<2?'<button class="btn" type="button" id="nexsc">Try the next one</button>':'<a class="btn" href="results.html">See how it played out</a>'}</div>`;fade(an);
   if(i<2)$('#nexsc').onclick=()=>{show(i+1);T[i+1].focus({preventScroll:true});$('#scen').scrollIntoView({behavior:'smooth'})};
   if(small())an.scrollIntoView({behavior:'smooth',block:'nearest'})})};
 T.forEach((b,i)=>b.onclick=()=>show(i));show(0);
}

/* ---------- Story ---------- */
if($('#layers')){
 const L=$('#layers'),out=$('#role'),X=y=>(y-2003)/(2027.6-2003)*100;
 $('#years').innerHTML=[2003,2007,2011,2014,2018,2021,2027.6].map(y=>`<span style="left:${X(y)}%">${y>2027?'Today':y}</span>`).join('');
 L.innerHTML=ROLES.map((r,i)=>`<button type="button" style="--x:${X(r.y)}%;--c:${COL[r.c]}"><span></span><b class="${X(r.y)>55?'outr':'in'}">${r.skill}</b></button>`).join('');
 const B=$$('button',L);
 const show=(i,go)=>{const r=ROLES[i];press(B,i);B.forEach((b,n)=>b.classList.toggle('past',n<i));out.style.setProperty('--c',COL[r.c]);
  out.innerHTML=`<div><h2>${r.org}</h2><p>${r.t}</p><p class="meta">${r.w}</p>${r.n?`<p class="num">${r.n}</p>`:''}</div><div><ul>${r.li.map(t=>`<li>${t}</li>`).join('')}</ul>${r.to?`<a class="go" href="results.html#${r.to}">See the case</a>`:''}</div>`;
  fade(out);if(go&&small())out.scrollIntoView({behavior:'smooth',block:'nearest'})};
 B.forEach((b,i)=>b.onclick=()=>show(i,1));show(ROLES.length-1);
 const at=()=>{const i=ROLES.findIndex(r=>r.id&&r.id===spot());if(i>=0){show(i);L.scrollIntoView({block:'center'})}};
 at();addEventListener('hashchange',()=>requestAnimationFrame(at));
}

/* ---------- Contact ---------- */
if($('#sentence')){
 const EMAIL='ADCREWS@gmail.com';
 const PATHS=[
 {tab:'Interview',subject:'Interview request',hint:'a date or meeting link',text:"I'd like to set up [a phone screen|a first interview|a hiring manager interview|a panel interview|a final round|a coffee chat] for [a Business Architecture role|an Enterprise Strategy role|a Transformation role|a Strategy and Operations role|an Innovation role|a leadership role] by [phone call|Teams|video|in person]. We are thinking [this week|next week|in the next two weeks|whenever you are free]."},
 {tab:'Job opportunity',subject:'Job opportunity',hint:'the job description link or details',text:"We have an opening for a [Senior Director|Director|Vice President|Head|Principal] in [Business Architecture|Enterprise Strategy|Transformation|Strategy and Operations|Innovation|Analytics]. It is [hybrid|on-site|remote] and [full-time|contract|contract-to-hire|consulting]. Let's [talk this week|share the job description|set up an interview|compare notes first]."},
 {tab:'Project or advice',subject:'Project or advice',hint:'what is the problem?',text:"We need help with [our strategy|a new system|a messy process|our data|team alignment|a new idea] because [growth has stalled|costs keep climbing|everything is a priority|customers expect more|we keep solving it twice|we see an opportunity]. Let's [grab 30 minutes|sketch it out together|test if it is the right idea]."},
 {tab:'Just saying hello',subject:'Hello',hint:'anything you want to add',text:"I [saw your webfolio|found you on LinkedIn|was referred to you|met you at an event] and would like to [connect|swap ideas|hear about your work|introduce you to someone]."}];
 let path=PATHS[0];const g=i=>document.getElementById(i),sel=()=>$$('select',g('sentence')),val=i=>g(i).value.trim();
 const update=()=>{let n=0;const body=path.text.replace(/\[[^\]]+\]/g,()=>sel()[n++].value),org=val('org');
  const msg=['Dear Andrew,',body,val('note'),['Thank you,',val('name'),org].filter(Boolean).join('\n')].filter(Boolean).join('\n\n');
  const su=encodeURIComponent(path.subject+(org?' | '+org:'')),bo=encodeURIComponent(msg);
  g('email').href=`mailto:${EMAIL}?subject=${su}&body=${bo}`;g('gmail').href=`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${su}&body=${bo}`;g('outlook').href=`https://outlook.live.com/mail/0/deeplink/compose?to=${EMAIL}&subject=${su}&body=${bo}`};
 g('tabs').innerHTML=PATHS.map(p=>`<button type="button">${p.tab}</button>`).join('');const T=$$('button',g('tabs'));
 const show=i=>{path=PATHS[i];press(T,i);g('sentence').innerHTML=path.text.replace(/\[([^\]]+)\]/g,(_,o)=>`<select aria-label="Choose">${o.split('|').map(x=>`<option>${x}</option>`).join('')}</select>`);g('note').placeholder=path.hint;update()};
 T.forEach((b,i)=>b.onclick=()=>show(i));g('sentence').onchange=update;
 ['name','org','note'].forEach(i=>g(i).addEventListener('input',()=>{g(i).removeAttribute('aria-invalid');g('need').textContent='';update()}));
 g('shuffle').onclick=()=>{sel().forEach(s=>{s.selectedIndex=(s.selectedIndex+1+Math.floor(Math.random()*(s.options.length-1)))%s.options.length});update()};
 ['email','gmail','outlook'].forEach(i=>g(i).addEventListener('click',e=>{const miss=['name','org'].filter(f=>!val(f));if(!miss.length)return;e.preventDefault();miss.forEach(f=>g(f).setAttribute('aria-invalid',true));g('need').textContent='Add your name and company first.';g(miss[0]).focus()}));
 show(0);
}
}
