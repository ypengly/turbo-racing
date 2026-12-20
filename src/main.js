const $=q=>document.querySelector(q),C=$('#c');let X=C.getContext('2d'),W,H,DRAW=140;
function rs(){W=C.width=innerWidth;H=C.height=innerHeight}onresize=rs;rs();
let S={};try{S=JSON.parse(localStorage.turbo)||{}}catch(e){}
S=Object.assign({coins:300,xp:0,owned:[0],sel:0,col:{},upg:{},best:{},music:1,sfx:1,q:1,wins:0,daily:'',spoil:{}},S);
const save=()=>{try{localStorage.turbo=JSON.stringify(S)}catch(e){}};
const SL=200,CB=800,RW=600,CAMH=500;
const CARS=[
{n:'Rookie GT',c:'#38f',t:11000,a:1,h:1,n2:1,p:0},{n:'Street Fox',c:'#fa3',t:11600,a:1.05,h:1.1,n2:1,p:500},
{n:'Muscle Beast',c:'#e33',t:12300,a:1.2,h:.85,n2:1,p:900},{n:'Apex S',c:'#3e8',t:12600,a:1.15,h:1.15,n2:1.1,p:1500},
{n:'Viper-X',c:'#a4f',t:13200,a:1.2,h:1.1,n2:1.2,p:2600},{n:'Phantom',c:'#eee',t:13800,a:1.3,h:1.2,n2:1.2,p:4200},
{n:'Hyper Nova',c:'#f0a',t:14400,a:1.4,h:1.25,n2:1.3,p:6500},{n:'GP Rocket',c:'#ee0',t:15000,a:1.5,h:1.35,n2:1.4,p:9000}];
CARS.forEach(c=>c.n=c.n2?c.n:c.n);
const TR=[
{n:'Sunset City',sk:['#ff7a3d','#ffd27a'],g:['#2c3d2c','#324832'],r:['#444','#4b4b4b'],o:'bld',cv:1,hy:700,seed:3},
{n:'Neon Highway',sk:['#05010f','#4a0a7b'],g:['#080818','#0c0c24'],r:['#222','#272733'],o:'pole',cv:.8,hy:300,seed:7,neon:1},
{n:'Desert Storm',sk:['#4aa8ff','#ffe2a8'],g:['#d9a65a','#cf9c50'],r:['#555','#5d5d5d'],o:'cact',cv:1.2,hy:1000,seed:11},
{n:'Snow Valley',sk:['#9bc4e8','#f0f6ff'],g:['#eef3f8','#dde7f0'],r:['#555','#5b5b5b'],o:'tree',cv:1.3,hy:1200,seed:19,snow:1},
{n:'Forest Run',sk:['#5fb8ff','#d8f0ff'],g:['#2c6b2c','#327532'],r:['#3c3c3c','#444'],o:'tree',cv:1.2,hy:900,seed:23}];
const NAMES={quick:'QUICK RACE',time:'TIME ATTACK',champ:'CHAMPIONSHIP',elim:'ELIMINATION',drift:'DRIFT CHALLENGE'};
const up=(i,k)=>(S.upg[i]||{})[k]||0;
const stats=i=>{const c=CARS[i];return{t:c.t*(1+.04*up(i,'eng')),a:c.a*(1+.1*up(i,'eng')),h:c.h*(1+.07*up(i,'tir')),n:c.n2*(1+.15*up(i,'nit'))}};
let seg=[],N=0,L=0,mini=[],R=null,P_=0,MODE='quick',SEL={t:0,d:1},CP=null,gi=0;
const K={};
function build(t){let r=t.seed*9973;const rnd=()=>(r=(r*16807)%2147483647)/2147483647;seg=[];let pc=0;
 while(seg.length<1800){const len=50+rnd()*90|0,c=[0,0,0,1.5,-1.5,2.5,-2.5,3.5,-3.5][rnd()*9|0]*t.cv;for(let j=0;j<len;j++)seg.push({c:pc+(c-pc)*Math.min(1,j/25)});pc=c}
 N=seg.length;L=N*SL;let h=0,x=0,y=0,raw=[];
 seg.forEach((s,i)=>{s.y=t.hy*(.5*Math.sin(i/N*12.566)+.3*Math.sin(i/N*31.4));s.o=i%9==0?{s:i%18==0?-1:1,x:1.3+rnd()*1.4,z:.5+rnd()*.7}:null;
  h+=s.c*.004;x+=Math.cos(h);y+=Math.sin(h);if(i%12==0)raw.push([x,y])});
 const xs=raw.map(p=>p[0]),ys=raw.map(p=>p[1]),mx=Math.min(...xs),my=Math.min(...ys),k=Math.min(100/(Math.max(...xs)-mx||1),70/(Math.max(...ys)-my||1));
 mini=raw.map(p=>[10+(p[0]-mx)*k,10+(p[1]-my)*k])}
function start(c){build(TR[c.t]);const st=stats(S.sel),sk=[.8,.88,.96,1.04][c.diff|0],cols=['#f44','#4f8','#fc3','#a6f','#4cf','#f8a','#fff'];
 R={cfg:c,st,tot:0,z:0,sp:c.demo?9000:0,px:0,nit:40,t:c.demo?0:-3,cd:9,time:0,lap:1,lapT:0,best:1e9,ds:0,dd:0,dm:1,fin:0,parts:[],sh:0,bg:0,ais:[],dr:0,hit:0,boost:0};
 for(let i=0;i<c.ai;i++)R.ais.push({id:i,tot:(i+1)*260+(i%2)*60,x:i%2?.45:-.45,lane:i%2?.45:-.45,v:0,top:(10400+c.t*400+i*170)*sk,c:cols[i%7],sp:i%3==0,nt:0,out:0,fin:0});
 P_=0}
/* audio */
let AC,eo,eg;
function au(){if(AC){AC.resume&&AC.resume();return}try{AC=new(window.AudioContext||webkitAudioContext)();eo=AC.createOscillator();eg=AC.createGain();eo.type='sawtooth';eo.connect(eg);eg.connect(AC.destination);eg.gain.value=0;eo.start()}catch(e){}}
function beep(f,d=.15,t='square',v=.08){if(!AC||!S.sfx)return;const o=AC.createOscillator(),g=AC.createGain();o.type=t;o.frequency.value=f;g.gain.setValueAtTime(v,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+d)}
const NT=[110,110,165,131,110,147,165,196];let ni=0;
setInterval(()=>{if(!AC||!S.music)return;const f=NT[ni++%8];const o=AC.createOscillator(),g=AC.createGain();o.type='sawtooth';o.frequency.value=f*(ni%16>7?1.5:1);g.gain.setValueAtTime(.035,AC.currentTime);g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+.2);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.2)},220);
/* input */
const KM={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r',Space:'h',ShiftLeft:'n',ShiftRight:'n'};
addEventListener('keydown',e=>{if(KM[e.code]){K[KM[e.code]]=1;e.preventDefault()}if(e.code=='Escape')pauseT()});
addEventListener('keyup',e=>{if(KM[e.code])K[KM[e.code]]=0});
document.querySelectorAll('.t').forEach(b=>{const k=b.dataset.k;b.addEventListener('pointerdown',e=>{e.preventDefault();au();K[k]=1;b.setPointerCapture(e.pointerId)});['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>K[k]=0))});
/* ui helpers */
const ui=h=>{const u=$('#ui');u.innerHTML=h;u.style.display=h?'flex':'none'};
const msg=t=>{const m=$('#msg');m.textContent=t;m.style.animation='none';m.offsetHeight;m.style.animation=''};
const fmt=t=>{const m=t/60|0;return m+':'+(t%60).toFixed(2).padStart(5,'0')};
const lvl=()=>1+(S.xp/250|0);
function demo(){start({t:Math.random()*5|0,laps:99,ai:0,demo:1});$('#hud').style.display='none';$('#hud').classList.remove('on')}
function menu(){demo();P_=0;ui(`<h1>TURBO RACING</h1><div style="color:#aab">LVL ${lvl()} · 🪙 ${S.coins}</div>
<button class=b onclick="au();setup('quick')">QUICK RACE</button><button class=b onclick="au();setup('time')">TIME ATTACK</button><button class=b onclick="au();setup('champ')">CHAMPIONSHIP</button><button class=b onclick="au();setup('elim')">ELIMINATION</button><button class=b onclick="au();setup('drift')">DRIFT CHALLENGE</button>
<div class=row><button class="b s" style="min-width:150px" onclick="garage()">GARAGE</button><button class="b s" style="min-width:150px" onclick="upgr()">UPGRADES</button></div>
<div class=row><button class="b s" style="min-width:150px" onclick="prof()">PROFILE</button><button class="b s" style="min-width:150px" onclick="sett()">SETTINGS</button></div>`)}
function setup(m){MODE=m;const tk=m=='champ'?'<div style="color:#aab">3 races: '+TR.slice(0,3).map(t=>t.n).join(' → ')+'</div>':'<div class=row>'+TR.map((t,i)=>`<button class="chip ${SEL.t==i?'on':''}" onclick="SEL.t=${i};setup(MODE)">${t.n}</button>`).join('')+'</div>';
 const df=m=='time'||m=='drift'?'':'<div class=row>'+['Easy','Normal','Hard','Expert'].map((d,i)=>`<button class="chip ${SEL.d==i?'on':''}" onclick="SEL.d=${i};setup(MODE)">${d}</button>`).join('')+'</div>';
 const hint={quick:'2 laps vs 5 AI. Win for the biggest reward.',time:'Beat gold, silver and bronze target times.',champ:'Collect points over 3 races.',elim:'3 laps. Last place is cut at the end of each of the first two laps.',drift:'60 seconds. Reach 4000 drift points.'}[m];
 ui(`<h2>${NAMES[m]}</h2><div style="color:#aab">${hint}</div>${tk}${df}<p>Car: <b>${CARS[S.sel].n}</b></p><button class=b onclick="go()">START</button><button class="b s" onclick="menu()">BACK</button>`)}
function go(){au();const m=MODE,c={mode:m,t:SEL.t,laps:2,ai:m=='quick'?5:0,diff:SEL.d};
 if(m=='drift'){c.laps=99}if(m=='elim'){c.ai=5;c.laps=3}
 if(m=='champ'){if(!CP||CP.done)CP={i:0,pts:0,ap:Array(5).fill(0),done:0};c.t=CP.i;c.ai=5}
 start(c);ui('');$('#hud').style.display='block';$('#hud').classList.add('on');K.u=K.d=K.l=K.r=K.h=K.n=0}
function pauseT(){if(!R||R.cfg.demo||R.fin||R.t<-.01&&0)return;P_=!P_;ui(P_?`<h2>PAUSED</h2><button class=b onclick="pauseT()">RESUME</button><button class="b s" onclick="P_=0;menu()">QUIT TO MENU</button>`:'')}
/* race logic */
function step(dt){const r=R,c=r.cfg,st=r.st;
 if(c.demo){r.tot+=r.sp*dt;r.z=r.tot%L;r.px=Math.sin(r.tot/9000)*.4;r.bg+=seg[r.z/SL|0].c*dt*.02;return}
 if(r.t<0){r.t+=dt;const n=Math.ceil(-r.t);if(n!==r.cd){r.cd=n;if(n>0){msg(n);beep(440,.2)}}if(r.t>=0){msg('GO!');beep(880,.4)}return}
 r.time+=dt;const d=c.diff|0,idx=r.z/SL|0,cv=seg[idx].c,sp=r.sp/12000,stv=(K.r?1:0)-(K.l?1:0);
 const auto=r.fin;let thr=!auto&&K.u,brk=!auto&&K.d;
 const boost=!auto&&K.n&&r.nit>0&&r.sp>1500;r.boost=boost;
 const top=st.t*(boost?1.35:1),ac=st.a*5000*(boost?2.2:1);
 if(thr){r.sp+=ac*Math.max(0,1-r.sp/top)*dt}else r.sp-=1500*dt;
 if(r.sp>top)r.sp+=(top-r.sp)*dt*.9;
 if(brk)r.sp-=9000*dt;if(auto)r.sp-=r.sp*dt*.7;
 const dr=!auto&&K.h&&stv!=0&&r.sp>4500;r.dr=dr;
 if(Math.abs(r.px)>1&&r.sp>top*.45)r.sp-=5000*dt;
 r.sp=Math.max(0,r.sp);
 r.px+=dt*2.6*sp*stv*st.h*(dr?1.5:1)-dt*2*sp*sp*cv*.2*(dr?.35:1);
 if(dr){r.dd+=dt;r.dm=1+Math.floor(r.dd)*.5;const p=dt*sp*80*r.dm;r.ds+=p;r.nit=Math.min(100,r.nit+14*dt);r.sp-=700*dt;
  if(Math.random()<.6)r.parts.push({x:W/2+(Math.random()<.5?-1:1)*W*.07,y:H*.8,vx:(Math.random()-.5)*60,vy:-20,l:.8,r:10,c:'200,200,200'});
  if((r.tk=(r.tk||0)+dt)>.15){r.tk=0;beep(900,.1,'triangle',.02)}}
 else if(r.dd>0){r.dd=0;r.dm=1}
 if(boost){r.nit-=35/st.n*dt;r.sh=1;if(!r.nb){r.nb=1;beep(200,.5,'sawtooth',.12);msg('NITRO!')}}else{r.nb=0;r.nit=Math.min(100,r.nit+4*sp*dt);r.sh=Math.max(0,r.sh-dt*3)}
 if(Math.abs(r.px)>2.3){r.px=Math.sign(r.px)*2.3;r.sp*=.6;r.dd=0;r.dm=1;spark(r);beep(80,.2,'sawtooth',.15)}
 r.tot+=r.sp*dt;r.z=r.tot%L;r.bg+=cv*sp*dt*.03;
 const nl=Math.floor(r.tot/L)+1;
 if(nl>r.lap&&c.mode!='drift'){const lt=r.time-r.lapT;r.lapT=r.time;if(lt<r.best)r.best=lt;r.lap=nl;
  if(nl>c.laps){finish();}else{
   if(c.mode=='elim'){const act=r.ais.filter(a=>!a.out),last=act.reduce((m,a)=>a.tot<m.tot?a:m,act[0]);if(last&&last.tot<r.tot){last.out=1;msg('P'+(act.length+1)+' CUT')}else{finish(1);}}
   else msg(nl==c.laps?'FINAL LAP':'LAP COMPLETE');beep(660,.3)}}
 if(c.mode=='drift'&&r.time>=60)finish();
 r.ais.forEach(a=>{if(a.out)return;const i=(a.tot%L/SL|0),cu=Math.abs(seg[(i+12)%N].c);let tv=a.top*(1-Math.min(.3,cu*.07));
  if(a.nt>0){a.nt-=dt;tv*=1.22}else if(Math.random()<.0015*(1+d))a.nt=1.6;
  if(c.t>1&&Math.random()<.0004*(1+d))a.v*=.75;
  a.v+=(tv-a.v)*Math.min(1,dt*1.1);a.tot+=a.v*dt;
  let tx=a.lane,dz=r.tot-a.tot;if(dz>0&&dz<700&&Math.abs(a.x-r.px)<.4)tx=a.x+(a.x>r.px?.5:-.5);
  r.ais.forEach(o=>{const q=o.tot-a.tot;if(o!==a&&!o.out&&q>0&&q<500&&Math.abs(o.x-a.x)<.35){tx=a.x+(a.x>o.x?.5:-.5);a.v=Math.min(a.v,o.v*1.02)}});
  tx=Math.max(-.85,Math.min(.85,tx));a.x+=(tx-a.x)*Math.min(1,dt*2.5);
  const dzz=a.tot-r.tot,dx=a.x-r.px;
  if(Math.abs(dzz)<260&&Math.abs(dx)<.32){r.px+=(dx>0?-1:1)*dt*3;a.x+=(dx>0?1:-1)*dt*3;if(dzz>0)r.sp=Math.min(r.sp,a.v*.95);else a.v=Math.min(a.v,r.sp*.95);
   if(r.hit<=0){r.hit=.4;spark(r);beep(90,.15,'sawtooth',.12);r.dd=0;r.dm=1}}});
 r.hit-=dt;
 r.parts.forEach(p=>{p.x+=p.vx*dt;p.y+=p.vy*dt;p.l-=dt});r.parts=r.parts.filter(p=>p.l>0)}
function spark(r){for(let i=0;i<14;i++)R.parts.push({x:W/2+(Math.random()-.5)*W*.2,y:H*.78,vx:(Math.random()-.5)*400,vy:-Math.random()*300,l:.5,r:3,c:'255,210,60'})}
function finish(lose){const r=R,c=r.cfg;if(r.fin)return;r.fin=1;
 let pos=lose?r.ais.length+1:1+r.ais.filter(a=>!a.out&&a.tot>r.tot).length,coins=0,xp=40,extra='';
 const T=TR[c.t];
 if(c.mode=='time'){const tm=r.time,len=c.laps*L,med=tm<=len/9800?'GOLD':tm<=len/8800?'SILVER':tm<=len/7800?'BRONZE':'NONE';coins={GOLD:400,SILVER:250,BRONZE:150,NONE:60}[med];xp=60;extra=`Medal: <b>${med}</b>`;
  if(!S.best[T.n]||tm<S.best[T.n]){S.best[T.n]=tm;extra+=' · NEW RECORD!'}}
 else if(c.mode=='drift'){coins=Math.floor(r.ds/12);xp=40+Math.floor(r.ds/50);extra=r.ds>=4000?'Target reached!':'Target: 4000'}
 else{coins=[400,250,150,100,60,40][pos-1]||30;xp=40+(7-pos)*15;if(pos==1){S.wins++;msg('VICTORY!');[523,659,784,1047].forEach((f,i)=>setTimeout(()=>beep(f,.3,'triangle',.1),i*140))}else msg('FINISH!');
  if(c.mode=='elim'&&!lose)coins+=200;
  if(c.mode=='champ'){const all=[{p:1,t:r.tot}].concat(r.ais.map(a=>({a,t:a.tot}))).sort((a,b)=>b.t-a.t);all.forEach((e,i)=>{const pt=[10,7,5,4,3,2][i]||1;if(e.p)CP.pts+=pt;else CP.ap[e.a.id]+=pt});
   const top=Math.max(...CP.ap);CP.i++;if(CP.i>=3){CP.done=1;const w=CP.pts>=top;extra=w?'🏆 CHAMPION! +1000 coins':'Final: '+CP.pts+' pts (best rival '+top+')';if(w)coins+=1000}else extra=`Points: ${CP.pts} (best rival ${top}) · Race ${CP.i+1}/3 next`}}
 coins+=Math.floor(r.ds/40);const l0=lvl();S.coins+=coins;S.xp+=xp;save();const lu=lvl()>l0?'<div style="color:#fd0">LEVEL UP!</div>':'';
 setTimeout(()=>{if(R!==r)return;$('#hud').style.display='none';ui(`<h2>${c.mode=='drift'?'RESULTS':'FINISHED: P'+pos}</h2>${lu}<div>Time <b>${fmt(r.time)}</b> · Best lap <b>${r.best<1e8?fmt(r.best):'-'}</b></div><div>Drift score <b>${Math.floor(r.ds)}</b></div><div>${extra}</div><div>+<b>${coins}</b> 🪙 · +<b>${xp}</b> XP</div>
 <button class=b onclick="go()">${c.mode=='champ'&&!CP.done?'NEXT RACE':'RACE AGAIN'}</button><button class="b s" onclick="garage()">GARAGE</button><button class="b s" onclick="menu()">MAIN MENU</button>`)},1600)}
/* rendering */
const rr=(x,y,w,h,c,r=3)=>{X.fillStyle=c;X.beginPath();X.roundRect(x,y,w,h,r);X.fill()};
function car(x,y,w,col,a,sp,fl,br){const h=w*.5;X.save();X.translate(x,y);X.rotate(a);X.fillStyle='#0007';X.beginPath();X.ellipse(0,0,w*.56,h*.13,0,0,7);X.fill();
 rr(-w*.5,-h*.34,w*.17,h*.34,'#111');rr(w*.33,-h*.34,w*.17,h*.34,'#111');
 if(sp){rr(-w*.46,-h*1.12,w*.92,h*.1,'#222');rr(-w*.4,-h*1.02,w*.06,h*.4,'#222');rr(w*.34,-h*1.02,w*.06,h*.4,'#222')}
 rr(-w*.46,-h*.7,w*.92,h*.5,col,w*.06);rr(-w*.3,-h*1.0,w*.6,h*.38,'#0c1828',w*.08);
 rr(-w*.42,-h*.55,w*.2,h*.1,br?'#f22':'#a00');rr(w*.22,-h*.55,w*.2,h*.1,br?'#f22':'#a00');
 if(fl){X.fillStyle='#4cf';[-1,1].forEach(s=>{X.beginPath();X.arc(s*w*.25,-h*.25,w*.07*(1+Math.random()*.6),0,7);X.fill()})}X.restore()}
const quad=(a,b,k,c)=>{X.fillStyle=c;X.beginPath();X.moveTo(a.x-a.w*k,a.y);X.lineTo(a.x+a.w*k,a.y);X.lineTo(b.x+b.w*k,b.y);X.lineTo(b.x-b.w*k,b.y);X.fill()};
function obj(a,o,T){const sx=a.x+o.s*o.x*a.w,z=a.w*o.z*.6;if(z<2)return;X.save();
 if(T.o=='bld'||T.o=='pole'&&0){X.fillStyle=`hsl(${o.x*90|0},20%,35%)`;X.fillRect(sx-z/2,a.y-z*2,z,z*2);X.fillStyle='#fd8a';X.fillRect(sx-z*.3,a.y-z*1.7,z*.6,z*.2)}
 else if(T.o=='pole'){X.fillStyle='#667';X.fillRect(sx-z*.03,a.y-z*2,z*.06,z*2);X.fillStyle=o.x>2?'#0ff':'#f0f';X.beginPath();X.arc(sx,a.y-z*2,z*.15,0,7);X.fill()}
 else if(T.o=='cact'){X.fillStyle='#2f8a3a';X.fillRect(sx-z*.08,a.y-z*1.3,z*.16,z*1.3);X.fillRect(sx-z*.3,a.y-z*.9,z*.22,z*.1);X.fillRect(sx-z*.3,a.y-z*1.1,z*.1,z*.3)}
 else{X.fillStyle='#5a3a1a';X.fillRect(sx-z*.05,a.y-z*.5,z*.1,z*.5);X.fillStyle=T.snow?'#dfeaff':'#1e7a2e';X.beginPath();X.moveTo(sx-z*.4,a.y-z*.4);X.lineTo(sx+z*.4,a.y-z*.4);X.lineTo(sx,a.y-z*1.6);X.fill()}
 X.restore()}
function render(){const r=R,T=TR[r.cfg.t];X.setTransform(1,0,0,1,0,0);
 const U=Math.min(W,H*1.6)*.5,V=Math.max(U,H*.5),hz=H*.42;if(r.sh)X.translate((Math.random()-.5)*r.sh*8,(Math.random()-.5)*r.sh*8);
 let g=X.createLinearGradient(0,0,0,hz);g.addColorStop(0,T.sk[0]);g.addColorStop(1,T.sk[1]);X.fillStyle=g;X.fillRect(-20,-20,W+40,H+40);
 X.fillStyle=T.neon?'#ff3df0':'#fff8';X.beginPath();X.arc(W*.72,hz-H*.12,H*.07,0,7);X.fill();
 X.fillStyle=T.g[0];X.beginPath();X.moveTo(0,hz);for(let i=0;i<=24;i++)X.lineTo(i*W/24,hz-(18+22*Math.abs(Math.sin(i*.9+r.bg+T.seed)))*H/600);X.lineTo(W,hz);X.fill();X.fillRect(0,hz,W,H);
 const idx=r.z/SL|0,bp=r.z%SL/SL,s0=seg[idx],s1=seg[(idx+1)%N],camX=r.px*RW,camY=CAMH+s0.y+(s1.y-s0.y)*bp,P=[];let x=0,dx=-s0.c*.35*bp;
 for(let n=0;n<=DRAW;n++){const s=seg[(idx+n)%N],z=n*SL-bp*SL+CB,sc=.84/z;P.push({x:W/2+sc*(x-camX)*U,y:hz+sc*(camY-s.y)*V,w:sc*RW*U});x+=dx;dx+=s.c*.35}
 const B=[];r.ais.forEach(a=>{if(a.out)return;let d=((a.tot-r.tot)%L+L)%L;if(d>L/2)d-=L;const n=d/SL|0;if(d>0&&n<DRAW)(B[n]=B[n]||[]).push(a)});
 for(let n=DRAW-1;n>=0;n--){const a=P[n],b=P[n+1],i=(idx+n)%N,s=seg[i],e=(i>>2)&1;
  if(b.y<a.y){X.fillStyle=T.g[e];X.fillRect(0,b.y,W,a.y-b.y+1);quad(a,b,1.12,e?'#e22':'#fff');quad(a,b,1,i<3?(i==1?'#fff':'#111'):T.r[e]);if(e&&i>=3)quad(a,b,.02,'#ddd');if(T.neon)quad(a,b,1.14,e?'#0ff3':'#f0f3')}
  if(s.o)obj(a,s.o,T);
  (B[n]||[]).forEach(q=>car(a.x+q.x*a.w,a.y,a.w*.43,q.c,0,q.sp,q.nt>0,0))}
 const py=hz+.84/CB*CAMH*V,pw=.84/CB*260*U,stv=(K.r?1:0)-(K.l?1:0),bob=Math.sin(r.tot/60)*r.sp/12000*2;
 car(W/2,py+bob,pw,S.col[S.sel]||CARS[S.sel].c,stv*(r.dr?.22:.06),S.spoil[S.sel],r.boost,K.d);
 if(r.boost){X.strokeStyle='#8cf9';X.lineWidth=2;for(let i=0;i<16;i++){const an=Math.random()*6.28,r1=Math.min(W,H)*(.3+Math.random()*.2);X.beginPath();X.moveTo(W/2+Math.cos(an)*r1,H*.45+Math.sin(an)*r1);X.lineTo(W/2+Math.cos(an)*r1*1.5,H*.45+Math.sin(an)*r1*1.5);X.stroke()}}
 r.parts.forEach(p=>{X.fillStyle=`rgba(${p.c},${Math.max(0,p.l)})`;X.beginPath();X.arc(p.x,p.y,p.r*(p.r>5?1.5-p.l:1),0,7);X.fill()});
 if(r.cfg.demo)return;
 const c=r.cfg,rank=1+r.ais.filter(a=>!a.out&&a.tot>r.tot).length;
 $('#tl').textContent=c.mode=='drift'?'DRIFT':`P${rank}/${r.ais.filter(a=>!a.out).length+1}  LAP ${Math.min(r.lap,c.laps)}/${c.laps}`;
 $('#tm').textContent=c.mode=='drift'?Math.max(0,60-r.time).toFixed(0)+'s':fmt(r.time);
 $('#sp').innerHTML=Math.round(r.sp/50)+'<small style="font-size:14px"> KM/H</small>';$('#nb').style.width=r.nit+'%';
 $('#ds').textContent=r.ds>0||c.mode=='drift'?`DRIFT ${Math.floor(r.ds)} ×${r.dm.toFixed(1)}`:'';
 const m=$('#mm').getContext('2d');m.clearRect(0,0,120,90);m.strokeStyle='#fff7';m.lineWidth=3;m.beginPath();mini.forEach((p,i)=>i?m.lineTo(p[0],p[1]):m.moveTo(p[0],p[1]));m.stroke();
 const dot=(t,col)=>{const p=mini[Math.floor((t%L+L)%L/L*mini.length)%mini.length];m.fillStyle=col;m.beginPath();m.arc(p[0],p[1],4,0,7);m.fill()};r.ais.forEach(a=>!a.out&&dot(a.tot,a.c));dot(r.tot,'#fff');
 if(eg){eg.gain.value=S.sfx&&!P_&&r.t>=-1?.035:0;const g2=r.sp/12000;eo.frequency.value=55+((g2*5)%1)*110+g2*60}}
/* garage / upgrades / profile / settings */
const bar=(l,v,m)=>`<div class=st><span>${l}</span><div style="flex:1;background:#223;border-radius:4px"><i style="width:${Math.min(100,v/m*100)}%"></i></div></div>`;
const SW=['#38f','#e33','#3e8','#fa3','#a4f','#f0a','#ee0','#eee'];
function garage(){gi=gi??S.sel;const c=CARS[gi],own=S.owned.includes(gi),st=stats(gi);
 ui(`<h2>GARAGE</h2><canvas id=gc width=300 height=170 style="max-width:90vw"></canvas><div class=row><button class=chip onclick="gi=(gi+7)%8;garage()">◀</button><b style="min-width:120px">${c.n}</b><button class=chip onclick="gi=(gi+1)%8;garage()">▶</button></div>
 ${bar('Top speed',st.t,15500)}${bar('Acceleration',st.a,1.9)}${bar('Handling',st.h,1.8)}${bar('Nitro',st.n,1.9)}
 ${own?`<div class=row>${SW.map(k=>`<div class=sw style="background:${k}" onclick="S.col[${gi}]='${k}';save();garage()"></div>`).join('')}<button class=chip onclick="S.spoil[${gi}]=!S.spoil[${gi}];save();garage()">Spoiler: ${S.spoil[gi]?'ON':'OFF'}</button></div>`:''}
 ${own?(gi==S.sel?'<div style="color:#0f8">SELECTED</div>':`<button class=b onclick="S.sel=gi;save();garage()">SELECT</button>`):`<button class=b onclick="buy()">BUY · ${c.p} 🪙</button>`}
 <div style="color:#aab">🪙 ${S.coins}</div><button class="b s" onclick="menu()">BACK</button>`)}
function buy(){const c=CARS[gi];if(S.coins>=c.p){S.coins-=c.p;S.owned.push(gi);S.sel=gi;save()}else beep(120,.3);garage()}
function upgr(){const i=S.sel,c=CARS[i];const rows=[['eng','Engine + Turbo','Top speed',k=>Math.round(c.t*(1+.04*k)/50)+' km/h'],['nit','Nitro system','Nitro power',k=>Math.round(c.n2*(1+.15*k)*100)+'%'],['tir','Tires + Suspension','Handling',k=>Math.round(c.h*(1+.07*k)*100)]];
 ui(`<h2>UPGRADES · ${c.n}</h2>${rows.map(([k,n,l,f])=>{const v=up(i,k),cost=200*(v+1);return`<div class=row style="gap:14px"><b style="width:150px;text-align:left">${n}<br><small style="color:#aab">Lv ${v}/5</small></b><span style="width:140px">${l}: ${f(v)}${v<5?' → <b style="color:#0ff">'+f(v+1)+'</b>':''}</span>${v<5?`<button class=chip onclick="doUp('${k}',${cost})">${cost} 🪙</button>`:'<b>MAX</b>'}</div>`}).join('')}<div style="color:#aab">🪙 ${S.coins}</div><button class="b s" onclick="menu()">BACK</button>`)}
function doUp(k,cost){if(S.coins<cost){beep(120,.3);return}S.coins-=cost;(S.upg[S.sel]=S.upg[S.sel]||{})[k]=up(S.sel,k)+1;save();beep(800,.2);upgr()}
function prof(){const td=new Date().toDateString(),can=S.daily!=td;
 ui(`<h2>PLAYER PROFILE</h2><div>Level <b>${lvl()}</b> · XP ${S.xp%250}/250</div><div>🪙 ${S.coins} · Wins ${S.wins} · Cars ${S.owned.length}/8</div>
 <div style="color:#aab">Best times (time attack)</div>${TR.map(t=>`<div>${t.n}: ${S.best[t.n]?fmt(S.best[t.n]):'-'}</div>`).join('')}
 <button class=b ${can?'':'disabled style="opacity:.4"'} onclick="S.daily='${td}';S.coins+=250;save();prof()">${can?'DAILY REWARD +250 🪙':'DAILY CLAIMED'}</button><button class="b s" onclick="menu()">BACK</button>`)}
function sett(){ui(`<h2>SETTINGS</h2><div class=row><button class="chip ${S.music?'on':''}" onclick="S.music=!S.music;save();sett()">Music ${S.music?'ON':'OFF'}</button><button class="chip ${S.sfx?'on':''}" onclick="S.sfx=!S.sfx;save();sett()">Sound FX ${S.sfx?'ON':'OFF'}</button></div>
 <div class=row><button class="chip ${S.q?'on':''}" onclick="S.q=!S.q;DRAW=S.q?140:70;save();sett()">Graphics: ${S.q?'HIGH':'LOW'}</button></div>
 <div style="color:#aab;max-width:340px">Keys: W/↑ gas · S/↓ brake · A/D steer · Space drift · Shift nitro · Esc pause</div><button class="b s" onclick="menu()">BACK</button>`)}
/* loop */
let last=0;function loop(t){requestAnimationFrame(loop);const dt=Math.min(.05,(t-last)/1000||0);last=t;
 if(R){if(!P_)step(dt);render()}
 const gc=$('#gc');if(gc){const x=gc.getContext('2d'),old=X;X=x;x.clearRect(0,0,300,170);const gg=x.createLinearGradient(0,0,0,170);gg.addColorStop(0,'#1a1030');gg.addColorStop(1,'#050510');x.fillStyle=gg;x.fillRect(0,0,300,170);
  x.save();x.translate(150,0);x.scale(.78+.22*Math.cos(t/900),1);x.translate(-150,0);car(150,135,190,S.col[gi]||CARS[gi].c,0,S.spoil[gi],0,0);x.restore();X=old}}
DRAW=S.q?140:70;menu();requestAnimationFrame(loop);
