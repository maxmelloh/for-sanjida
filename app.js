const W=window.WISH,$=(s,r=document)=>r.querySelector(s);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let n=0;
// Place an item: landscape [x,y,w], portrait [x,y,w], html, class, rotation, tag, attributes
const I=(l,p,html,cls='',r=0,tag='div',attr='')=>`<${tag} ${attr} class="i pop ${cls}" style="--x:${l[0]};--y:${l[1]};--w:${l[2]};--px:${p[0]};--py:${p[1]};--pw:${p[2]};--r:${r}deg;--n:${n++%9}">${html}</${tag}>`;
const B=(l,p,t,go,cls='')=>I(l,p,esc(t),'btn '+cls,0,'button',go?`data-go="${go}"`:'');
const photo=(k,scene,alt)=>`<div class="ph">${SCENE[scene]}<img src="${esc(W.photos[k])}" alt="${esc(alt)}" onerror="this.remove()"></div>`;
const pol=(k,s,c)=>`${photo(k,s,c)}<p class="hand">${esc(c)}</p>`;
const page=(id,bg,wash,b)=>`<section class="page ${bg}" id="${id}">${wash?'<div class="wash"></div>':''}<div class="stage">${b}</div></section>`;
const names=`${W.shortName} & ${W.fromShort}`;
const days=['S','M','T','W','T','F','S'].map(d=>`<span><b>${d}</b></span>`).join('')+'<span></span>'.repeat(5)+Array.from({length:31},(_,i)=>`<span class="d${i+1}">${i+1}</span>`).join('');

$('#app').innerHTML=[
page('gift','gingham',0,
 I([4,3,13],[4,5,16],ART.scribble,'',-12)+
 I([20,9,72],[8,24,74],`For ${esc(W.shortName)}`,'serif s8',0,'h1')+
 I([20,20,72],[8,35,74],esc(W.fullName),'hand s4 blue')+
 I([10,36,56],[12,88,66],`<div>${svg('0 0 600 380',`<rect x="3" y="3" width="594" height="374" fill="#e9dcc4" ${S}/>`)}</div><div class="note serif s6">2027</div><div class="front">${svg('0 0 600 380',`<path d="M3 3L300 214 597 3V377H3Z" fill="#fff8ea" ${S}/><path d="M3 377L236 170M597 377L364 170" fill="none" ${S}/>`)}</div><div class="flap">${svg('0 0 600 380',`<path d="M3 3H597L300 230Z" fill="#fffaf0" ${S}/><circle cx="300" cy="212" r="42" fill="#dd4b39" ${S}/>${heart('#b8382a',277,192,.46)}`)}</div>`,'env',0,'button','id="env" aria-label="Open the envelope"')+
 I([94,12,40],[46,42,38],ART.hug)+
 I([138,10,16],[70,8,15],`<div class="card serif s4 c blue" style="padding:22% 0">2027</div>`,'',6)+
 I([100,52,50],[8,52,40],'Please accept this gift','bold s6')+
 I([72,55,24],[36,78,16],ART.arrow)+
 I([102,71,34],[25,139,40],'Tap to open','btn',0,'button','id="open"')+
 I([140,66,14],[74,136,13],ART.star,'',10)),
page('letter','paper',1,
 I([8,8,24],[5,4,22],ART.tulips,'',-10)+
 I([28,34,40],[27,114,30],ART.cat)+I([6,58,22],[64,120,22],ART.bear,'',-6)+
 I([78,8,74],[6,20,78],`<h2 class="serif s6">${esc(W.letterTitle)}</h2>${W.letter.map(p=>`<p>${esc(p)}</p>`).join('')}<div class="hand s6 blue" style="margin-top:3%">${esc(W.fromShort)}</div>`,'card letter',0,'div','id="letterCard" tabindex="0" role="region" aria-label="Your letter"')+I([101,75,28],[29,137,34],'Scroll to read more','more',0,'div','id="more" aria-hidden="true"')+
 I([98,5,34],[28,17,34],'','tape',-1)+I([143,3,12],[74,8,12],ART.heart,'',14)+
 B([98,81,34],[26,148,38],'Continue','ask')),
page('ask','gingham',0,
 I([6,36,48],[14,96,60],ART.wed)+I([4,6,24],[4,14,26],'','tape',32)+
 I([60,16,90],[6,30,78],`<h2 class="bold s8" style="padding:7% 8% 30%">${esc(W.question)}</h2>`,'card')+
 B([68,54,34],[12,74,32],'Yes','year')+B([108,54,24],[52,74,24],'No','oops','light')+
 I([128,3,28],[60,10,26],ART.burst,'',8)+I([112,78,40],[24,142,42],'choose wisely!','hand s4 c',-3)),
page('oops','gingham',0,
 I([62,8,36],[23,34,44],ART.duck)+I([20,54,120],[4,92,82],'Oh no, try again?','bold s8 c',0,'h2')+B([61,70,38],[24,118,42],'Try again','ask')),
page('year','paper',1,
 I([8,8,66],[13,8,64],`<div class="lace">${lace()}${photo('together','night','The two of us')}</div>`)+
 I([80,12,70],[8,80,74],`<div style="padding:7% 8% 9%"><h2 class="serif" style="font-size:calc(7.6*var(--u));white-space:nowrap">Happy New Year</h2><div class="bold s14 blue">2027</div><div class="bold s3">${esc(names)}</div></div>`,'card')+
 I([78,8,22],[6,77,22],'','tape b',-14)+I([4,62,22],[4,130,20],ART.cat,'',-5)+I([140,58,15],[70,130,15],ART.tulips,'',10)+
 B([98,78,34],[27,146,38],'Continue','january')),
page('january','paper',1,
 I([8,8,64],[7,8,76],`<h2>January 2027</h2><div>${days}</div>`,'card cal')+
 I([92,10,42],[25,92,40],photo('january','snow','Us in January'),'pol',4)+I([98,6,22],[33,89,22],'','tape',-8)+
 I([82,64,46],[8,81,50],'January','serif s8')+I([130,66,9],[58,80,9],ART.heart,'',10)+
 I([74,75,60],[5,139,80],'365 new days, and one favourite person.','hand s4 c')+
 I([138,42,18],[70,118,15],ART.tulips,'',8)+B([20,80,34],[26,147,38],'Continue','song')),
page('song','paper',1,
 I([30,5,100],[5,8,80],'A song for you','serif s8 c',0,'h2')+
 I([20,20,50],[17,25,56],ART.vinyl,'rec',0,'button','id="rec" aria-label="Play or pause the song"')+I([58,18,22],[66,24,20],`<div class="arm">${ART.arm}</div>`)+
 I([88,24,58],[8,84,74],`<div id="spot" hidden><div></div></div><div class="bold s6" id="tune">Auld Lang Syne</div><div class="hand s4 blue" style="margin:3% 0 6%">Press play, close your eyes, think of us.</div><div class="bar"><i id="prog"></i></div>`)+
 I([88,56,28],[24,121,42],'Play','btn light',0,'button','id="play"')+
 I([6,56,22],[4,122,18],ART.grey)+I([132,58,22],[68,122,18],ART.cat)+B([63,78,34],[26,140,38],'Continue','pictures')),
page('pictures','paper',1,
 I([8,5,90],[6,6,78],'In my imagination','bold s8 imag',0,'h2')+
 I([10,24,40],[4,24,40],pol('one','night',W.captions[0]),'pol',-5)+I([60,17,40],[45,50,40],pol('two','hug',W.captions[1]),'pol',3)+I([110,23,40],[5,84,42],pol('three','flowers',W.captions[2]),'pol',-2)+
 I([20,20,20],[12,20,20],'','tape',-9)+I([70,14,20],[56,47,20],'','tape b',5)+I([120,19,20],[14,81,20],'','tape g',-4)+
 I([132,74,20],[58,118,22],ART.camera,'',8)+B([63,79,34],[26,144,38],'Continue','memories')),
page('memories','paper',1,
 I([8,5,90],[6,6,78],'More of us','bold s8',0,'h2')+
 I([10,24,40],[4,23,40],pol('four','hug',W.moreCaptions[0]),'pol',-5)+I([60,13,40],[45,46,41],pol('five','night',W.moreCaptions[1]),'pol tall',2)+I([110,23,40],[5,85,41],pol('six','flowers',W.moreCaptions[2]),'pol',5)+
 I([20,20,20],[12,19,20],'','tape',-9)+I([70,10,20],[56,43,20],'','tape b',4)+I([120,19,20],[14,82,20],'','tape g',-4)+
 I([142,8,11],[72,18,12],ART.heart,'',12)+B([63,79,34],[26,144,38],'Continue','coupons')),
page('coupons','paper',1,
 I([8,5,90],[6,8,78],'A gift for you','bold s8 blue',0,'h2')+I([8,16,70],[6,19,78],'Tap the gift, then tap a coupon to use it.','hand s4')+
 I([60,18,40],[22,30,46],ART.gift,'',0,'button','id="box" aria-label="Open the gift"')+
 W.coupons.slice(0,3).map((c,i)=>I([[6,57,108][i],59,46],[8,[82,102,122][i],74],`<span>${esc(c)}</span><span class="hand">Expires: never</span>`,'coupon',0,'button').replace('i pop','i')).join('')+
 I([120,24,22],[4,54,18],ART.bear,'',6)+I([16,30,14],[74,50,12],ART.star,'',-10)+B([63,80,34],[26,146,38],'Continue','award')),
page('award','gingham',0,
 I([24,5,112],[5,18,80],`<div class="s2 blue bold">Certificate of love</div><h2 class="bold s6" style="margin-top:2%">${esc(W.award)}</h2><div class="serif s8 blue" style="margin:4% 0 3%">${esc(W.fullName)}</div><p class="s2" style="max-width:34em;line-height:1.5">${esc(W.awardFor)}</p><div class="sig"><div><b class="hand">${esc(W.fromShort)}</b>Signed</div><div><b class="hand">1 January 2027</b>Date</div></div>`,'cert')+
 I([129,46,20],[70,113,16],ART.rosette)+I([5,50,24],[3,122,22],ART.bear,'',-5)+I([8,6,14],[6,4,12],ART.heart,'',-12)+B([63,80,34],[26,142,38],'Continue','night')),
page('night','night',0,
 I([10,10,84],[6,12,78],'Another year,<br>same us','serif s14 white',0,'h2').replace('s14','s14 big')+
 I([10,54,80],[6,48,78],esc(names),'bold s4 white')+
 I([10,62,80],[6,56,78],`Happy New Year, ${esc(W.fullName)}. With love, ${esc(W.fromFull)}`,'hand s4 white')+
 I([98,12,54],[16,74,58],`<div class="lace">${lace()}${photo('last','hug','Us')}</div>`)+
 I([88,60,22],[4,122,20],ART.cat,'',-4)+B([10,76,34],[26,146,38],'Start again','gift','light'))
].join('');

const ids=[...document.querySelectorAll('.page')].map(p=>p.id),prev={letter:'gift',ask:'letter',oops:'ask',year:'ask',january:'year',song:'january',pictures:'song',memories:'pictures',coupons:'memories',award:'coupons',night:'award'};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
let cur='',noes=0;
function show(){const id=ids.includes(location.hash.slice(1))?location.hash.slice(1):'gift';if(id===cur)return;
 if(cur)$('#'+cur).classList.remove('on');cur=id;$('#'+id).classList.add('on');$('#back').hidden=id==='gift';
 if(id==='gift'){$('#env').classList.remove('open');busy=0}
 if(id==='letter'){$('#letterCard').scrollTop=0;more()}
 if(id==='oops')noes++;
 if(id==='ask'){$('#ask [data-go=year]').style.scale=1+Math.min(noes,4)*.07}
 if(id==='year')confetti();if(id==='night')fireworks()}
const more=()=>{const l=$('#letterCard');$('#more').classList.toggle('gone',l.scrollTop+l.clientHeight>l.scrollHeight-30)};$('#letterCard').addEventListener('scroll',more);addEventListener('resize',more);
let busy=0;const go=id=>location.hash=id;
addEventListener('hashchange',show);
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)go(b.dataset.go)});
$('#back').onclick=()=>go(prev[cur]);
const open=()=>{if(busy)return;busy=1;$('#env').classList.add('open');setTimeout(()=>{if(cur==='gift')go('letter')},still?300:1700)};
$('#env').onclick=$('#open').onclick=open;
$('#box').onclick=()=>{if(!$('#coupons').classList.contains('opened')){$('#coupons').classList.add('opened');confetti(50)}};
document.querySelectorAll('.coupon').forEach(c=>c.onclick=()=>{c.classList.toggle('used');c.lastElementChild.textContent=c.classList.contains('used')?`Used! Ask ${W.fromShort}`:'Expires: never'});

// Confetti and fireworks share one canvas, and the loop stops when nothing is moving.
const cv=$('#fx'),cx=cv.getContext('2d');let P=[],raf=0,last=0,vw,vh;
const size=()=>{const d=Math.min(devicePixelRatio||1,1.5);vw=innerWidth;vh=innerHeight;cv.width=vw*d;cv.height=vh*d;cx.setTransform(d,0,0,d,0,0)};size();addEventListener('resize',size);
const rnd=(a,b)=>a+Math.random()*(b-a),COL=['#ffd764','#f58ca2','#ef9dab','#ffffff','#ef7f45'];
function confetti(k=110){if(still)return;for(let i=0;i<k;i++)P.push({x:vw/2+rnd(-60,60),y:vh*.55,vx:rnd(-7,7),vy:rnd(-13,-4),g:.24,l:1,d:.008,c:COL[i%5],s:rnd(5,10),q:1,a:rnd(0,6)});run()}
function burst(){const x=rnd(.08,.92)*vw,y=rnd(.08,.5)*vh,c=COL[Math.random()*5|0];for(let i=0;i<54;i++){const a=i/54*6.283,s=rnd(1.4,4.6);P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,g:.035,l:1,d:rnd(.01,.018),c,s:2.2})}}
function fireworks(){if(still){for(let i=0;i<5;i++)burst();P.forEach(p=>{cx.fillStyle=p.c;cx.fillRect(p.x+p.vx*22,p.y+p.vy*22,3,3)});P=[];return}last=0;run()}
function run(){if(!raf)raf=requestAnimationFrame(tick)}
function tick(t){raf=0;cx.clearRect(0,0,vw,vh);if(cur==='night'&&t-last>620){last=t;burst()}
 for(const p of P){const ox=p.x,oy=p.y;p.vx*=.985;p.vy=p.vy*.985+p.g;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;cx.globalAlpha=Math.max(p.l,0);
  if(p.q){p.a+=.12;cx.save();cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()}
  else{cx.strokeStyle=p.c;cx.lineWidth=p.s;cx.beginPath();cx.moveTo(ox-p.vx*2,oy-p.vy*2);cx.lineTo(p.x,p.y);cx.stroke()}}
 cx.globalAlpha=1;P=P.filter(p=>p.l>0&&p.y<vh+20);if(P.length||cur==='night')run()}

// Music box: Auld Lang Syne (public domain) as [midi note, beats], or your own file from config.js
const TUNE=[[60,1],[65,1.5],[65,.5],[65,1],[69,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[65,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[74,1],[72,1.5],[69,.5],[69,1],[72,1],[74,3],[74,1],[72,1.5],[69,.5],[69,1],[65,1],[67,1.5],[65,.5],[67,1],[69,1],[65,1.5],[62,.5],[62,1],[60,1],[65,3]];
const CH={F:[53,57,60],C:[48,55,64],B:[46,53,62]},BARS='FCFBFCBFFCFBFCBF',BT=.72,LEN=66*BT;
let ac,out,start,next,playing=false,own=W.song?new Audio(W.song):null;if(own){own.currentTime=W.songStart||0;own.onended=()=>{own.currentTime=W.songStart||0;own.play()};$('#tune').textContent='Our song'}
function note(m,t,v,d){[[1,v],[3,v*.18]].forEach(([k,g])=>{const o=ac.createOscillator(),a=ac.createGain();o.frequency.value=440*2**((m-69)/12)*k;a.gain.setValueAtTime(0,t);a.gain.linearRampToValueAtTime(g,t+.008);a.gain.exponentialRampToValueAtTime(.0004,t+d/k);o.connect(a).connect(out);o.start(t);o.stop(t+d)})}
function loop(t){let b=0;for(const [m,l] of TUNE){note(m+12,t+b*BT,.2,2.2);b+=l}[...BARS].forEach((c,i)=>[0,1,2,1].forEach((k,j)=>note(CH[c][k],t+(1+i*4+j)*BT,.075,1.8)))}
// Spotify player. Visitors not signed in to Spotify get its 30 second preview, which has no "8 seconds in".
let spot=null,jumped=false,frac=0;
const mark=()=>{$('#song').classList.toggle('playing',playing);$('#play').textContent=playing?'Pause':'Play'};
if(W.spotify&&!own){
 window.onSpotifyIframeApiReady=api=>{$('#spot').hidden=false;
  api.createController($('#spot').firstElementChild,{uri:W.spotify,width:'100%',height:innerHeight<760||innerWidth<innerHeight?80:152},c=>{
   c.addListener('ready',()=>{if(ac)return;spot=c;$('#tune').hidden=true});
   c.addListener('playback_update',({data:d})=>{
    if(ac&&!d.isPaused){ac.suspend()}
    playing=!d.isPaused;frac=d.duration?d.position/d.duration:0;mark();
    // Spotify ignores a jump sent before the sound starts, so ask again until it lands.
    if(playing&&!jumped&&d.duration){if(d.duration<=31000||d.position>=W.songStart*1000-300)jumped=true;else if(d.position>0)c.seek(W.songStart)}})})};
 const s=document.createElement('script');s.src='https://open.spotify.com/embed/iframe-api/v1';s.async=true;document.head.append(s)}
async function toggle(){if(spot){spot.togglePlay();return}playing=!playing;
 if(own){try{playing?await own.play():own.pause()}catch{playing=false;$('#tune').textContent='Song file not found. Check config.js'}}
 else{if(!ac){ac=new AudioContext;out=ac.createGain();out.gain.value=.8;out.connect(ac.destination);start=ac.currentTime+.15;next=start+LEN;loop(start)}playing?ac.resume():ac.suspend()}
 mark()}
$('#rec').onclick=$('#play').onclick=toggle;
setInterval(()=>{if(!playing)return;let f;if(spot)f=frac;else if(own)f=own.currentTime/(own.duration||1);else{if(next-ac.currentTime<1){loop(next);start=next;next+=LEN}f=((ac.currentTime-start+LEN)%LEN)/LEN}$('#prog').style.transform=`scaleX(${f})`},250);
show();
