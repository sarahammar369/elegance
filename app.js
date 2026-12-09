let done={},tab='Home',q='';try{done=JSON.parse(localStorage.gh||'{}')}catch(e){}
const $=s=>document.querySelector(s),e=s=>s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const links=t=>{const x=encodeURIComponent(t);return `<div class="links"><a class="a" target="_blank" rel="noopener" href="https://www.google.com/search?q=${x}">🔎 Search</a><a class="a" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${x}">▶ Videos</a></div>`};
const box=(k,t)=>`<label><input type="checkbox" data-k="${e(k)}" ${done[k]?'checked':''}><span>${e(t)}</span></label>`;
function area(tb,s,i){const keys=[];let h=s.n?`<p><i>${e(s.n)}</i></p>`:'';const topic=s.t.replace(/^(Day|DAY) \d+ — /,'');
s.r.forEach(r=>{if(r[0]=='h')h+=`<h3>${e(r[1])}</h3>`;else if(r[0]=='p')h+=`<p>${e(r[1])}</p>`;else{const k=tb+'|'+s.t+'|'+r[1];keys.push(k);h+=`<div class="row">${box(k,r[1])}${r[2]?`<div class="d">${e(r[2])}</div><div class="d" dir="auto">${e(r[3])}</div>`:''}${links('how to '+r[1]+' '+topic)}</div>`}});
if(s.day){const k=tb+'|'+s.t;keys.push(k);h+=`<div class="row">${box(k,'I completed this visualization')}</div>`}
h+=`<div class="row"><p class="d">Learn about this whole area</p>${links(topic+(tb=='30 days'?' visualization':' for women'))}</div>`;
const n=keys.filter(k=>done[k]).length;return `<details data-i="${i}"><summary>${e(s.t)} <small>${keys.length?n+'/'+keys.length:''}</small></summary>${h}</details>`}
function draw(){const open=[...document.querySelectorAll('details[open]')].map(d=>d.dataset.i);
$('nav').innerHTML=['Home',...Object.keys(D),'Values','YouTube'].map(t=>`<button class="${t==tab?'on':''}">${t}</button>`).join('');
if(tab=='Values')return vals();if(tab=='YouTube')return yt();let h='';if(tab=='Home'){h=`<blockquote>${e(INTRO)}</blockquote>`+Object.entries(D).map(([t,v])=>{let all=0,n=0;v.forEach(s=>{s.r.forEach(r=>{if(r[0]=='c'){all++;n+=!!done[t+'|'+s.t+'|'+r[1]]}});if(s.day){all++;n+=!!done[t+'|'+s.t]}});return `<blockquote><button data-go="${t}">${t}</button> ${n} of ${all} checked</blockquote>`}).join('')}
else h=D[tab].map((s,i)=>(s.t+JSON.stringify(s.r)).toLowerCase().includes(q)?area(tab,s,i):'').join('')||'<p>No matches. Try another word.</p>';
$('main').innerHTML=(tab=='Home'?'':`<input type="search" placeholder="Find in ${tab}" value="${e(q)}">`)+'<div id="l">'+h+'</div>';open.forEach(i=>{const d=$(`details[data-i="${i}"]`);if(d)d.open=true})}
function go(t){tab=t;q='';$('main').innerHTML='';draw();scrollTo(0,Math.min(scrollY,$('header').offsetHeight))}
const VG=[['Personal values','Integrity|Honesty|Self-respect|Authenticity|Discipline|Responsibility|Independence|Courage|Humility|Self-awareness'],['Emotional values','Empathy|Compassion|Patience|Forgiveness|Gratitude|Kindness|Emotional maturity|Inner peace|Loyalty|Understanding'],['Social values','Respect|Trust|Generosity|Fairness|Justice|Cooperation|Open-mindedness|Family|Friendship|Community'],['Ambition and success','Excellence|Growth|Creativity|Innovation|Persistence|Achievement|Financial independence|Leadership|Competence'],['Spiritual and philosophical values','Wisdom|Purpose|Faith|Meaning|Balance|Simplicity|Freedom|Contentment|Truth|Legacy'],['Lifestyle values','Health|Adventure|Beauty|Comfort|Stability|Curiosity|Learning|Family time|Quality of life|Personal growth']];
let V={p:[],a:[],t:0};try{V=JSON.parse(localStorage.ghv)||V}catch(e){}
function rank(){let n=0;const first=(x,y)=>{if(n==V.a.length)throw [x,y];return V.a[n++]===0};const sort=l=>{if(l.length<2)return l;const m=l.length>>1,x=sort(l.slice(0,m)),y=sort(l.slice(m)),o=[];while(o.length<10&&(x.length||y.length))o.push(!y.length||x.length&&first(x[0],y[0])?x.shift():y.shift());return o};try{return{top:sort([...V.p])}}catch(pair){if(!Array.isArray(pair))throw pair;return{pair,n}}}
const M=Object.fromEntries(`Integrity~Doing right even unseen~You return extra change.
Honesty~Telling the truth kindly~You admit you forgot.
Self-respect~Treating yourself as worthy~You leave when insulted.
Authenticity~Being your real self~You share your true opinion.
Discipline~Acting beyond your mood~You study though tired.
Responsibility~Owning your actions~You fix your own mistake.
Independence~Standing on your own~You solve a problem yourself.
Courage~Acting despite fear~You speak up in a meeting.
Humility~Staying open and modest~You ask to be taught.
Self-awareness~Knowing your feelings and patterns~You notice you are irritable from hunger.
Empathy~Feeling with others~You sense a friend is hurting.
Compassion~Caring enough to help~You bring a sick neighbor food.
Patience~Waiting calmly~You let someone finish slowly.
Forgiveness~Releasing resentment, keeping boundaries~You stop replaying an old argument.
Gratitude~Noticing the good~You thank someone for a small favor.
Kindness~Being gentle and helpful~You encourage a nervous colleague.
Emotional maturity~Responding, not reacting~You pause before replying in anger.
Inner peace~Calm within~You rest without solving everything tonight.
Loyalty~Standing by people~You defend an absent friend.
Understanding~Seeking the other view~You ask why before judging.
Respect~Honoring others~You listen without interrupting.
Trust~Relying and being reliable~You keep a secret.
Generosity~Giving freely~You share your time.
Fairness~Treating people evenly~You split credit properly.
Justice~Standing for what is right~You object to mistreatment.
Cooperation~Working together~You help the team finish.
Open-mindedness~Considering new ideas~You try an unfamiliar approach.
Family~Caring for relatives~You call your parents.
Friendship~Nurturing close bonds~You remember a birthday.
Community~Belonging and contributing~You volunteer locally.
Excellence~Doing your best work~You polish a report before sending.
Growth~Improving over time~You ask for feedback.
Creativity~Making something new~You design your own card.
Innovation~Finding better ways~You simplify a slow process.
Persistence~Continuing after setbacks~You apply again after rejection.
Achievement~Reaching goals~You finish a course.
Financial independence~Supporting yourself~You save every month.
Leadership~Guiding by example~You take the first step.
Competence~Being skilled and capable~You master your tools.
Wisdom~Using knowledge well~You wait before a big decision.
Purpose~Having a reason and direction~You choose work that matters to you.
Faith~Trusting in something greater~You pray or hope in hard times.
Meaning~Finding significance~You teach what helped you.
Balance~Giving each area its place~You stop work to rest.
Simplicity~Keeping what matters~You declutter your desk.
Freedom~Choosing your own path~You plan your own day.
Contentment~Enjoying enough~You savor a quiet tea.
Truth~Seeking what is real~You check a rumor first.
Legacy~Leaving something lasting~You pass on a family recipe.
Health~Caring for body and mind~You sleep on time.
Adventure~Seeking new experiences~You visit a new city.
Beauty~Appreciating loveliness~You arrange fresh flowers.
Comfort~Feeling at ease~You make a cozy corner.
Stability~Steady and secure life~You keep an emergency fund.
Curiosity~Wanting to know~You ask how things work.
Learning~Gaining knowledge or skill~You practice a language.
Family time~Being present together~You eat dinner without phones.
Quality of life~Living well day to day~You shorten a tiring commute.
Personal growth~Becoming a better self~You change an unhelpful habit.`.split('\n').map(l=>{const [k,...v]=l.split('~');return[k,v]}));
const mean=x=>M[x]?`<span class="d" style="display:block;margin:6px 0;line-height:1.5">${M[x][0]}.<br><i>Example: ${M[x][1]}</i></span>`:'';
const btn=(v,t,on)=>`<button data-v="${v}" style="white-space:normal;${on?'background:var(--gold);color:#2b1f17;font-weight:700':''}">${t}</button>`;
function vals(){let h;if(!V.t){const open=[...document.querySelectorAll('details[open]')].map(d=>d.dataset.i),fresh=!document.querySelector('details[data-i^=v]');h=`<blockquote>Tap the 20 values that matter most to you. Chosen: ${V.p.length} of 20.</blockquote>`+(V.p.length==20?btn('start','Start the test',1):'')+VG.map((g,i)=>`<details data-i="v${i}" ${(fresh?!i:open.includes('v'+i))?'open':''}><summary>${g[0]} <small>${g[1].split('|').filter(x=>V.p.includes(x)).length} chosen</small></summary>${g[1].split('|').map(x=>`<div class="row">${btn(x,(V.p.includes(x)?'✓ ':'')+x,V.p.includes(x))}${mean(x)}${links(x+' personal value')}</div>`).join('')}</details>`).join('')}
else{const r=rank();if(r.pair)h=`<blockquote>Which matters more to you? Choice ${r.n+1}, usually around 50 to 60 in all.</blockquote>`+r.pair.map((x,i)=>`<p style="text-align:center;font-size:22px;margin:16px 0">${btn('a'+i,x)}${mean(x)}</p>`).join('')+`<p>${r.n?btn('undo','Undo last choice'):''} ${btn('back','Change my 20')}</p>`;else{const list=(a,s)=>a.map((x,i)=>`<div class="row"><b>${s+i}. ${x}</b>${mean(x)}${links(x+' personal value')}</div>`).join('');h=`<details open><summary>My top 5</summary>${list(r.top.slice(0,5),1)}</details><details open><summary>The rest of my top 10</summary>${list(r.top.slice(5),6)}</details>${btn('undo','Undo last choice')} ${btn('start','Retake the test')} ${btn('back','Change my 20')}`}}$('main').innerHTML=h}
function act(v){if(v=='start'){V.t=1;V.a=[]}else if(v=='a0'||v=='a1')V.a.push(+v[1]);else if(v=='undo')V.a.pop();else if(v=='back'){V.t=0;V.a=[]}else{if(V.p.includes(v))V.p=V.p.filter(x=>x!=v);else if(V.p.length<20)V.p.push(v);V.a=[]}try{localStorage.ghv=JSON.stringify(V)}catch(e){}draw()}
const YD=[['Etiquette and refinement',[['Beaumont Etiquette','Modern etiquette and manners with Myka Meier'],['William Hanson','British etiquette expert, polite and clear'],['The Emily Post Institute','Classic American etiquette guidance']]],
['Personal style and fashion',[['Justine Leconte','Wardrobe building and timeless style from a fashion designer'],['Jenn Im','Everyday style and outfit ideas'],['Alyssa Beltempo','Practical styling advice']]],
['Makeup',[['Lisa Eldridge','Elegant, natural and classic makeup'],['Wayne Goss','Technique, brushes and polished application'],['NikkieTutorials','Makeup tutorials and trends']]],
['Skincare and self-care',[['Dr Dray','Dermatologist skincare advice'],['Lab Muffin Beauty Science','Science behind beauty products'],['Hyram','Skincare basics and routines']]],
['Femininity and emotional growth',[['Jillian Turecki','Relationships, self-worth and healthy boundaries'],['The Holistic Psychologist','Emotional healing and self-awareness']]],
['Communication and presence',[['Charisma on Command','Charisma, body language and presence'],['Vanessa Van Edwards','Science of People: communication and social skills'],['Jefferson Fisher','Calm, clear communication and arguing well']]],
['Confidence, habits and lifestyle',[['Mel Robbins','Confidence, habits and mindset'],['Lavendaire','Intentional living and personal growth'],['Ali Abdaal','Productivity, learning and habits']]]];
let Y;try{Y=JSON.parse(localStorage.ghy)}catch(e){}if(!Y||!Y.c)Y={c:JSON.parse(JSON.stringify(YD)),v:[]};
const IN='width:100%;font:inherit;background:#1e1610;color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:10px;margin:6px 0';
const yb=(a,t,i,j)=>`<button data-y="${a}" data-i="${i??''}" data-j="${j??''}" style="padding:3px 14px;font-size:13px">${t}</button>`;
function yt(){const open=[...document.querySelectorAll('details[open]')].map(d=>d.dataset.k),fresh=!document.querySelector('details[data-k]'),op=k=>fresh?k=='add':open.includes(k);
const cat=Y.c.map((c,i)=>`<details data-k="c${i}" ${op('c'+i)?'open':''}><summary>${e(c[0])} <small>${c[1].length} channels</small></summary>${c[1].map((x,j)=>`<div class="row"><b>${e(x[0])}</b> ${yb('rc','✕ Remove',i,j)}<div class="d" style="margin-left:0">${e(x[1])}</div><div class="links" style="margin-left:0"><a class="a" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${encodeURIComponent(x[0]+' channel')}">▶ Open on YouTube</a><a class="a" target="_blank" rel="noopener" href="https://www.google.com/search?q=${encodeURIComponent(x[0]+' youtube channel')}">🔎 Search</a></div></div>`).join('')||'<p>No channels here.</p>'}</details>`).join('');
const vids=Y.v.map((v,i)=>`<div class="row"><b>${e(v.t)}</b><div class="links" style="margin-left:0"><a class="a" target="_blank" rel="noopener" href="${e(v.u)}">▶ Watch</a>${yb('wv',v.w?'✓ Watched':'Mark watched',i)}${yb('rv','✕ Remove',i)}</div></div>`).join('')||'<p>No saved videos yet.</p>';
$('main').innerHTML=`<blockquote>Channels to learn elegance, style, makeup, femininity and communication. Remove any you do not want, add your own, and save videos to watch later.</blockquote>
<details data-k="add" ${op('add')?'open':''}><summary>Add a channel</summary><input id="yn" style="${IN}" placeholder="Channel name"><select id="yc" style="${IN}">${Y.c.map((c,i)=>`<option value="${i}">${e(c[0])}</option>`).join('')}</select>${yb('ac','Add to this category')}</details>
<details data-k="save" ${op('save')?'open':''}><summary>Save a video <small>${Y.v.length} saved</small></summary><input id="yt" style="${IN}" placeholder="Title (optional)"><input id="yu" style="${IN}" placeholder="Paste the video link (https://...)"><p id="ym" class="d" style="margin-left:0"></p>${yb('av','Save video')}</details>
<details data-k="vids" ${op('vids')?'open':''}><summary>My saved videos <small>${Y.v.length}</small></summary>${vids}</details>${cat}<p>${yb('rs','Restore removed suggestions')}</p>`}
function yact(a,i,j){i=+i;j=+j;const c=Y.c;if(a=='rc')c[i][1].splice(j,1);
else if(a=='ac'){const n=$('#yn').value.trim();if(!n)return;c[+$('#yc').value][1].push([n,'Added by me'])}
else if(a=='av'){const u=$('#yu').value.trim();if(!/^https?:\/\//i.test(u)){$('#ym').textContent='Paste a full link that starts with https://';return}Y.v.unshift({u,t:$('#yt').value.trim()||u,w:0})}
else if(a=='rv')Y.v.splice(i,1);else if(a=='wv')Y.v[i].w=!Y.v[i].w;
else if(a=='rs')YD.forEach(d=>{let t=c.find(x=>x[0]==d[0]);if(!t){t=[d[0],[]];c.push(t)}d[1].forEach(z=>{if(!c.some(x=>x[1].some(y=>y[0]==z[0])))t[1].push(z)})});
try{localStorage.ghy=JSON.stringify(Y)}catch(e){}draw()}
document.addEventListener('click',ev=>{const b=ev.target.closest('button');if(b&&b.dataset.v!==undefined)return act(b.dataset.v);if(b&&b.dataset.y!==undefined)return yact(b.dataset.y,b.dataset.i,b.dataset.j);if(b)go(b.dataset.go||b.textContent)});
document.addEventListener('change',ev=>{const k=ev.target.dataset.k;if(!k)return;done[k]=ev.target.checked;try{localStorage.gh=JSON.stringify(done)}catch(e){}
const d=ev.target.closest('details'),a=[...d.querySelectorAll('[data-k]')];d.querySelector('small').textContent=a.filter(x=>x.checked).length+'/'+a.length});
document.addEventListener('input',ev=>{if(ev.target.type!='search')return;q=ev.target.value.toLowerCase();$('#l').innerHTML=D[tab].map((s,i)=>(s.t+JSON.stringify(s.r)).toLowerCase().includes(q)?area(tab,s,i):'').join('')||'<p>No matches. Try another word.</p>'});
addEventListener('scroll',()=>$('#ph').style.opacity=Math.max(.3,1-scrollY/700),{passive:true});draw()
if('serviceWorker' in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
