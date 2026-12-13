
'use strict'
const $=s=>document.querySelector(s)
const $$=s=>[...document.querySelectorAll(s)]
// 13.3 — 휴대폰의 '동작 줄이기'·절전 설정 때문에 연출이 통째로 꺼지던 문제를 고친다.
// 연출은 기본으로 켜고, 설정 화면에서 직접 끈 경우에만 끈다(이전 저장값은 한 번 되돌린다).
const prefs={sfx:70,music:32,mute:false,fx:true,fast:false,...read('prefs',{})}
if(prefs.fxv!==133){prefs.fx=true;prefs.fxv=133;write('prefs',prefs)}
const coarse=matchMedia('(pointer:coarse)')
let lite=false,PART_CAP=420
let ctx,noisebuf,beat=0,musicClock
const chords=[[50,57,62,65,69,74],[46,53,58,62,65,69],[43,50,55,58,62,67],[45,52,57,61,64,69],[50,57,62,65,69,74],[48,55,60,64,67,72],[46,53,58,62,65,70],[45,52,57,61,64,69]]
// 13.2 — 배경음악 파일. 화면 종류마다 파일을 지정하고, 같은 파일이면 끊김 없이 이어서 재생한다.
// 파일이 없거나 불러오지 못하면 그 화면에서는 기존 합성 음악으로 돌아간다.
// 17.0 — 배경 음악: 화면마다 곡을 고르고, 주소 목록의 앞에서부터 재생한다. 불러오지 못한 주소는 건너뛴다.
// 아티팩트는 외부 음원을 막으므로 게임 안 파일(art/*.mp3)이 대신 재생된다. 공개 저장소에는 게임 안 파일이 없다.
const BGM_HOST='https://pub-c0954cee5b6a4971833a3b23234b92ba.r2.dev/'
const bgmFiles={
 menu:[BGM_HOST+'Caldea%20(Babylonia%20Version)%20-%20Fate_Grand%20Order.mp3','art/menu.mp3'],
 play:[BGM_HOST+'The%20Gathering%20of%20Heroes%20-BATTLE%201-%20-%20Haga%20Keita.mp3','art/bgm.mp3'],
 boss:[BGM_HOST+'Iron%20Dignity%20-FATAL%20BATTLE%201-%20-%20Haga%20Keita.mp3','art/bgm.mp3'],
 // 1.46 — 라우의 골동품점(상점)
 shop:[BGM_HOST+'Suikoden%20Tierkreis%20OST%20-%20D3%20-%2004.%20The%20Married%20Moana%20-%20Skytherius.mp3','art/bgm.mp3'],
 // 1.65 — 소유자가 정한 곡. map1~map8: 장마다 전투 밖(지도·사건·휴식·이야기)에서 나오는 곡.
 // fight2: 2장의 일반 전투, elite: 강적전, bossAgni: 아그니, finale: 숨은 보스 시엘 팬텀하이브, reward: 전투 뒤 보상 화면.
 map1:[BGM_HOST+"The%20Mist%20City%20London%20-%20Haga%20Keita.mp3",'art/bgm.mp3'],
 map2:[BGM_HOST+"%5BFGO%5D%20Indra's%20Grand%20Trial%20Event%20-%20Menu_Shop%20BGM%20-%20Yorizura.mp3",'art/bgm.mp3'],
 map3:[BGM_HOST+"%5BFGO%5D%20Halloween%20Rising%20!%20Event%20-%20Map%20BGM%20-%20Yorizura.mp3",'art/bgm.mp3'],
 map4:[BGM_HOST+"Eternal%20Madness%20Empire%20Septem%20-%20Haga%20Keita.mp3",'art/bgm.mp3'],
 map5:[BGM_HOST+"Lion's%20Round%20Table%20-Sword%20of%20the%20Gods%20Shall%20Be%20Eliminated-%20-%20Haga%20Keita.mp3",'art/bgm.mp3'],
 map6:[BGM_HOST+"Hundred%20Years'%20War%20of%20the%20Evil%20Dragons%20Orleans%20-%20Haga%20Keita.mp3",'art/bgm.mp3'],
 map7:[BGM_HOST+"The%20Time%20of%20Birth%20Hath%20Come%20-The%20Four%20Devoting%20Pillars-%20-%20Haga%20Keita.mp3",'art/bgm.mp3'],
 map8:[BGM_HOST+"The%20Grand%20Temple%20of%20Time%20Solomon.mp3",'art/bgm.mp3'],
 fight2:[BGM_HOST+"%E3%80%90FGO%E3%80%91%E3%82%A4%E3%83%B3%E3%83%89%E3%83%A9%E3%81%AE%E5%A4%A7%E8%A9%A6%E7%B7%B4%20Indra%20Event%20Battle%20theme%20bgm%20-%20kagayaelle.mp3",'art/bgm.mp3'],
 elite:[BGM_HOST+"%E3%82%A4%E3%82%B0%E3%83%8B%E3%83%83%E3%82%B7%E3%83%A7%E3%83%B3%EF%BD%9EBATTLE%202%EF%BD%9E%20-%20R2%E4%B9%97.mp3",'art/bgm.mp3'],
 bossAgni:[BGM_HOST+"%5BFGO%5D%20Indra's%20Grand%20Trial%20Event%20-%20Grand%20Battle%20BGM%20-%20Yorizura.mp3",'art/bgm.mp3'],
 finale:[BGM_HOST+"Fate%20-GRAND%20BATTLE-%20-%20Haga%20Keita.mp3",'art/bgm.mp3'],
 reward:[BGM_HOST+"Victory%20-BATTLE%20FINISH-%20-%20Haga%20Keita.mp3",'art/bgm.mp3']
},tracks={}
function bgmKey(){
 if(typeof view==='undefined'||view!=='game'||!G||['victory','defeat'].includes(G.screen))return 'menu'
 if(G.screen==='shop')return 'shop'
 if(G.screen==='reward')return 'reward'
 const has=k=>bgmFiles[k]?k:null,ch=Math.min(G.act||0,7)+1
 if(G.screen==='combat'&&G.b){
  const b=G.b
  if(b.kind==='boss')return b.boss===9?'finale':b.boss===3?'bossAgni':'boss'
  if(b.kind==='elite')return 'elite'
  // 일일 도전은 적이 온 장(b.arc)의 전투 곡을 쓴다.
  return has('fight'+((b.arc??ch-1)+1))||'play'
 }
 return G.dailyMap?'play':has('map'+ch)||'play'
}
// 지금 판에서 곧 나올 수 있는 곡의 열쇠(미리 풀어 둘 곡). 곡이 많아져서 전부를 한꺼번에 불러오지 않는다.
function bgmNear(){
 const k=['menu',bgmKey()]
 if(typeof view!=='undefined'&&view==='game'&&G){const ch=Math.min(G.act||0,7)+1;k.push('play','boss','elite','shop','reward','map'+ch,'fight'+ch);if(ch===2||G.dailyMap)k.push('bossAgni');if(ch===8)k.push('finale')}
 return [...new Set(k)].filter(x=>bgmFiles[x])
}
function bgmSync(){
 try{
  const on=!!ctx&&!prefs.mute&&prefs.music>0&&!document.hidden
  const src=bgmFiles[bgmKey()].find(u=>!tracks[u]?.failed)
  if(on&&src&&!tracks[src]){const t=tracks[src]={el:new Audio(src)};t.el.loop=true;t.el.preload='auto';t.el.addEventListener('error',()=>{t.failed=true;t.el.pause();setTimeout(bgmSync,50)})}
  let ok=false
  for(const [s,t] of Object.entries(tracks)){
   t.el.volume=Math.min(1,prefs.music/100*.75)
   if(on&&s===src&&!t.failed){ok=true;if(!t.unlocking)t.el.muted=false;if(t.el.paused)t.el.play().catch(()=>{})}
   else if(!t.el.paused&&!t.unlocking)t.el.pause()
  }
  return ok
 }catch{return false}
}
// 1.45 — 아이폰(사파리)은 손가락으로 누른 순간에 재생을 시작한 소리만 나중에 스스로 틀 수 있다. 보스 음악은 전투 화면으로 넘어간 뒤(타이머)에
// 처음 틀어지므로 막혔다. 누를 때마다 아직 풀리지 않은 곡을 소리 없이 한 번 틀었다가 멈춰서 미리 풀어 둔다.
function bgmUnlock(){
 try{
  if(prefs.mute||!(prefs.music>0))return
  const now=bgmFiles[bgmKey()].find(u=>!tracks[u]?.failed)
  for(const list of bgmNear().map(k=>bgmFiles[k])){
   const src=list.find(u=>!tracks[u]?.failed);if(!src||src===now)continue
   let t=tracks[src]
   if(!t){t=tracks[src]={el:new Audio(src)};t.el.loop=true;t.el.preload='auto';t.el.addEventListener('error',()=>{t.failed=true;t.el.pause();setTimeout(bgmSync,50)})}
   if(t.unlocked||t.unlocking||!t.el.paused)continue
   t.unlocking=true;t.el.muted=true
   const done=ok=>{t.unlocking=false;t.unlocked=ok;const cur=bgmFiles[bgmKey()].find(u=>!tracks[u]?.failed);if(cur!==src){t.el.pause();try{t.el.currentTime=0}catch{}}t.el.muted=false}
   const pr=t.el.play();if(pr&&pr.then)pr.then(()=>done(true),()=>done(false));else done(true)
  }
 }catch{}
}
function audio(){
 bgmUnlock()
 try{if(!ctx){ctx=new (window.AudioContext||window.webkitAudioContext)();noisebuf=ctx.createBuffer(1,ctx.sampleRate*.45,ctx.sampleRate);let v=noisebuf.getChannelData(0);for(let i=0;i<v.length;i++)v[i]=Math.random()*2-1;musicClock=setInterval(musicTick,265)}if(ctx.state==='suspended')ctx.resume()}catch{}
 bgmSync()
}
function tone(f,end,dur,volume,type='sine',delay=0,music=false){
 if(!ctx||prefs.mute||document.hidden)return
 const vol=volume*(music?prefs.music:prefs.sfx)/100;if(!vol)return
 const t=ctx.currentTime+delay,gain=ctx.createGain(),noisy=type==='noise'
 let o=noisy?ctx.createBufferSource():ctx.createOscillator(),filter=noisy?ctx.createBiquadFilter():null
 if(noisy){o.buffer=noisebuf;filter.type='bandpass';filter.Q.value=1.3;o.connect(filter);filter.connect(gain)}
 else{o.type=type;o.connect(gain)}
 let freq=(filter||o).frequency;freq.setValueAtTime(f,t);freq.exponentialRampToValueAtTime(Math.max(1,end),t+dur)
 gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(vol,t+(music?.025:.004));gain.gain.exponentialRampToValueAtTime(.0001,t+dur)
 gain.connect(ctx.destination);o.start(t);o.stop(t+dur+.01)
}
function musicTick(){
 if(bgmSync())return
 if(!ctx||document.hidden||prefs.mute||!prefs.music)return
 let b=beat++%64,d=b%8,combat=G?.screen==='combat',ch=chords[Math.floor(b/8)],f=i=>440*Math.pow(2,(ch[i]-69+([0,3,-2,-5][G?.act]||0))/12)
 if(combat&&G.b?.kind==='boss'){if(d%2===0)tone(f(0)/4,f(0)/4,.66,.18,'triangle',0,true);if(d===7)tone(f(2)*1.5,f(2)*1.5,.85,.07,'sine',0,true)}
 if(!d){tone(f(0)/2,f(0)/2,2.6,.19,'triangle',0,true);for(let i of [1,2,3])tone(f(i),f(i),2.8,.054,'sine',.04*i,true)}
 let n=[2,3,4,5,4,3,1,3][d]
 if(combat||d%2===0||b%16===7){tone(f(n),f(n),1.2,.085,'sine',0,true);tone(f(n)*2.001,f(n)*2,.48,.015,'triangle',.005,true)}
 if(combat&&!(d%2))tone(108,41,.29,.15,'sine',0,true)
}
function sound(k){
 if(!ctx||prefs.mute)return
 const bell=(f,d=.4,v=.11,t=0)=>{tone(f,f,d,v,'sine',t);tone(f*2.01,f*2,d*.4,v*.25,'sine',t)}
 switch(k){
  case 'paper':tone(4200,670,.17,.14,'noise');bell(988,.3,.055,.08);break
  case 'pledge':[440,659,880,1319].forEach((f,i)=>bell(f,.54,.09,.065*i));break
  case 'seal':[196,294,392,587,784].forEach((f,i)=>bell(f,1.4,.11,.09*i));break
  case 'omen':[220,164,110].forEach((f,i)=>tone(f,f*.96,1.2,.14,'triangle',i*.16));break
  case 'click':tone(1250,480,.065,.04,'triangle');tone(3200,1800,.05,.08,'noise');break
  case 'pick':tone(600,3800,.14,.16,'noise');bell(740,.23,.075);bell(1108,.3,.055,.05);break
  case 'cancel':tone(440,240,.13,.09,'triangle');break
  case 'hit':tone(7200,210,.23,.43,'noise');tone(215,40,.22,.23,'triangle',.045);tone(1480,110,.12,.08,'sawtooth');break
  case 'combo':for(let i=0;i<3;i++){tone(5000,210,.18,.32,'noise',.08*i);bell([740,988,1480][i],.32,.09,.08*i)}break
  case 'block':bell(622,.65);bell(932,.55,.075,.04);tone(170,80,.2,.18,'triangle');break
  case 'harm':tone(220,38,.34,.44,'triangle');tone(710,90,.28,.32,'noise');break
  case 'turn':tone(2000,300,.24,.22,'noise');bell(392,.6);bell(587,.5,.09,.12);break
  case 'power':case 'treasure':case 'win':(k==='win'?[293,370,440,587,740,880]:[587,880,1175]).forEach((f,i)=>bell(f,.84,.1,i*.088));break
  case 'start':tone(146,146,1.4,.1,'triangle');[293.66,440,659.25,880].forEach((f,i)=>bell(f,1.1,.12,i*.09));break
  case 'bad':tone(166,96,.24,.13,'triangle');break
  case 'defeat':[330,294,220,147].forEach((f,i)=>bell(f,1.4,.1,i*.19));break
 }
}
const canvas=$('#fx'),pen=canvas.getContext('2d')
let W,H,ratio,parts=[],aim=null,prevTime=0,dirty=true,aimDrawn=0
function size(){
 const w=Math.max(1,innerWidth),h=Math.max(1,innerHeight)
 const light=!!prefs.lowPower||coarse.matches||w<760
 const cap=prefs.lowPower?110:light?260:420
 const r=Math.min(prefs.lowPower ? .65 : 1,Math.sqrt((prefs.lowPower?900000:2600000)/(w*h)))
 if(w===W&&h===H&&ratio===r&&lite===light&&PART_CAP===cap)return
 W=w;H=h;ratio=r;lite=light;PART_CAP=cap
 canvas.width=Math.max(1,Math.round(W*r));canvas.height=Math.max(1,Math.round(H*r))
 pen.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);dirty=true
 ambientDom()
}
// 19.3 — 떠다니는 먼지와 꽃잎은 캔버스에서 빼고 CSS 애니메이션 요소로 그린다.
// 캔버스를 매 프레임 전체 화면으로 다시 그리던 것이 렉의 주된 원인이었다. 이제 캔버스는 연출이 있을 때만 그린다.
function ambientDom(){
 let box=document.getElementById('ambient')
 if(!box){box=document.createElement('div');box.id='ambient';box.setAttribute('aria-hidden','true');document.body.append(box)}
 const n=Math.round(Math.min(lite?6:12,W/60))
 box.innerHTML=Array.from({length:n},(_,i)=>{const petal=i%5===0,d=(petal?18:24)+Math.random()*18;return '<i class="'+(petal?'petal':'mote')+'" style="left:'+(Math.random()*100).toFixed(1)+'%;--s:'+(petal?1:(.6+Math.random()*1.6)).toFixed(2)+';--sway:'+((Math.random()-.5)*60).toFixed(0)+'px;animation-duration:'+d.toFixed(1)+'s;animation-delay:-'+(Math.random()*d).toFixed(1)+'s"></i>'}).join('')
}
size()
coarse.addEventListener?.('change',size)
window.visualViewport?.addEventListener('resize',()=>requestAnimationFrame(size))
function center(el){if(!el)return [W/2,H/2];const b=el.getBoundingClientRect();return [b.left+b.width/2,b.top+b.height/2]}
const palette={damage:'#ff5b6e',heavy:'#ff3355',block:'#6fd3ff',heal:'#7affc2',status:'#a98bff',combo:'#ff3f63',gold:'#ffce73',click:'#d9c38f',pick:'#8fb8ff',kill:'#ffffff'}
const scale=n=>Math.round(n*(prefs.lowPower?.36:lite?.7:1))
// 1.75 — 연출 예산: 이펙트가 겹치면(연타 · 전체 공격 · 여러 적) 입자 수를 줄이고 큰 섬광 · 충격파 · 베기 자국을 더 만들지 않는다.
// 원인: 타격 하나가 입자 100개쯤 + 화면 절반을 덮는 섬광(매 프레임 큰 그러데이션) + 그림자 번짐(shadowBlur)을 만들어서, 10타쯤 겹치면 입자 2,000개와 큰 섬광 10여 장을 매 프레임 그렸다.

let strain=0 // 프레임이 밀리면 올라가는 값(0~1). 1에 가까울수록 연출을 아낀다.
const fxAlive=type=>{let n=0;for(const p of parts)if(p.type===type)n++;return n}
function fxBudget(){const load=parts.length/PART_CAP;return Math.max(.18,Math.min(1,1.15-load))*(1-strain*.6)}
function burst(x,y,kind='click',power=1){
 if(!prefs.fx)return
 const col=palette[kind]||'#e2c98b',big=kind==='heavy'||kind==='combo'||kind==='kill',q=fxBudget(),busy=q<.6
 let count=Math.round(scale(kind==='click'?12:big?64:30)*q)
 for(let i=0;i<count;i++){
  let a=Math.random()*Math.PI*2,v=(Math.random()*.8+.2)*(kind==='click'?80:big?300:210)*power
  parts.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a),age:0,dur:.3+Math.random()*.5,col,r:1+Math.random()*2.4,type:'spark'})
 }
 parts.push({x,y,age:0,dur:.42,r:kind==='click'?30:big?130:84,type:'ring',col})
 if(kind==='click'){trimParts();return}
 if(!prefs.lowPower&&strain<.65&&fxAlive('flash')<2)parts.push({x,y,age:0,dur:big?.5:.32,r:big?Math.min(W,H)*.55:Math.min(W,H)*.28,type:'flash',col})
 if(!prefs.lowPower&&fxAlive('shock')<3)parts.push({x,y,age:.02,dur:.55,r:big?190:120,type:'shock',col})
 for(let i=0;i<Math.round(scale(big?26:12)*q);i++){let a=-Math.PI/2+(Math.random()-.5)*2.4,v=60+Math.random()*(big?260:160);parts.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a),age:0,dur:.7+Math.random()*.7,col,r:1.6+Math.random()*2.6,type:'ember'})}
 if((kind==='damage'||big)&&fxAlive('slash')<4)for(let i=0;i<(big&&!busy?4:2);i++)parts.push({x,y,age:-i*.05,dur:.3,r:Math.min(W*.2,big?240:170),a:(Math.random()-.5)*2.4,type:'slash',col})
 if(big&&!busy)for(let i=0;i<scale(14);i++){let a=Math.random()*7,v=120+Math.random()*240;parts.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a),age:0,dur:.6+Math.random()*.5,col,r:5+Math.random()*7,spin:(Math.random()-.5)*14,type:'shard'})}
 if(parts.length>PART_CAP)trimParts()
}
// 한도를 넘으면 오래된 불씨와 불꽃부터 버린다(섬광 · 충격파 같은 큰 모양은 남긴다).
function trimParts(){let over=parts.length-PART_CAP;if(over<=0)return;parts=parts.filter(p=>!(over>0&&(p.type==='spark'||p.type==='ember')&&over--));if(parts.length>PART_CAP)parts.splice(0,parts.length-PART_CAP)}
// 불씨와 섬광은 색마다 한 번만 그려 둔 그림(64px)을 늘려 찍는다(매 프레임 그러데이션을 새로 만들지 않는다).
const glowCache={}
function glow(col,core){const k=col+core;if(glowCache[k])return glowCache[k];const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),g=x.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(core,col);g.addColorStop(1,'#0000');x.fillStyle=g;x.fillRect(0,0,64,64);return glowCache[k]=c}
// 처치: 시엘은 푸른 체스 조각과 왕관, 세바스찬은 검은 깃털과 붉은 꽃잎
function finale(x,y,h=G?.hero??0){
 if(!prefs.fx)return
 burst(x,y,'kill',1.15)
 const seb=h===1
 for(let i=0;i<scale(seb?30:24);i++){let a=Math.random()*7,v=90+Math.random()*260;parts.push({x,y,vx:v*Math.cos(a),vy:v*Math.sin(a)-120,age:0,dur:1.1+Math.random()*.9,col:seb?(i%3?'#120c18':'#b3123a'):(i%2?'#8fd2ff':'#e8f6ff'),r:6+Math.random()*7,spin:(Math.random()-.5)*8,type:seb?'feather':'shard'})}
 parts.push({x,y,age:.05,dur:.9,r:Math.min(W,H)*.7,type:'flash',col:seb?'#ff2d55':'#7fc8ff'})
 shake(12)
}
let shakeAt=0
function shake(power=6){
 if(!prefs.fx||prefs.lowPower)return
 const now=performance.now();if(now-shakeAt<220)return;shakeAt=now
 const el=$('.battle')||$('#app');if(!el)return
 const p=Math.min(16,power),k=[]
 for(let i=0;i<7;i++){const f=1-i/7;k.push({translate:`${((i%2?1:-1)*p*f).toFixed(1)}px ${((Math.random()-.5)*p*f).toFixed(1)}px`})}
 k.push({translate:'0 0'})
 el.animate(k,{duration:prefs.fast?180:320,easing:'ease-out'})
}
// 카드가 날아가는 동안 혜성 꼬리를 남긴다.
function comet(x0,y0,x1,y1,col,ms){
 if(!prefs.fx)return
 parts.push({x:x0,y:y0,x0,y0,x1,y1,age:0,dur:ms/1000,col,type:'comet',r:7})
}
// Carry the fractional frame interval across callbacks instead of rounding
// 144 Hz down to every third refresh. Only the FX layer is throttled.
let nextFX=0,frameStep=0
function paint(t){
 if(!parts.length&&!aim&&!dirty){
  prevTime=nextFX=0;strain=Math.max(0,strain-.05)
  setTimeout(()=>requestAnimationFrame(paint),50);return
 }
 requestAnimationFrame(paint)
 if(document.hidden){prevTime=nextFX=0;return}
 const step=1000/(prefs.lowPower||strain>=.65?30:60)
 if(step!==frameStep||t<prevTime||t-prevTime>150){nextFX=0;frameStep=step}
 if(!nextFX)nextFX=prevTime?prevTime+step:t
 if(t+.35<nextFX)return
 nextFX+=step*Math.max(1,Math.floor((t+.35-nextFX)/step)+1)
 const gap=prevTime?t-prevTime:step,dt=Math.min(.1,gap/1000)
 prevTime=t
 strain=gap>step+12?Math.min(1,strain+.14):Math.max(0,strain-.025)
 const drag97=Math.pow(.97,dt*60),drag96=Math.pow(.96,dt*60),drag95=Math.pow(.95,dt*60)
 const glowOK=!lite&&strain<.3&&parts.length<160,sb=n=>glowOK?n:0
 // 그릴 것이 없으면 캔버스를 건드리지 않는다(마지막으로 한 번만 지운다).
 if(!parts.length&&!aim){if(dirty){pen.clearRect(0,0,W,H);dirty=false}return}
 dirty=true
 // 조준선만 떠 있을 때에는 초당 12번만 다시 그린다(점선이 흐르는 정도면 충분하고, 전체 화면 캔버스를 매 프레임 올리지 않는다).
 if(!parts.length&&aim){if(t-aimDrawn<80)return;aimDrawn=t}
 pen.clearRect(0,0,W,H)
 const born=[]
 parts=parts.filter(p=>(p.age+=dt)<p.dur)
 for(let o of parts){
  if(o.age<0)continue
  let f=o.age/o.dur;pen.save()
  if(o.type==='flash'){
   pen.globalCompositeOperation='lighter';pen.globalAlpha=(1-f)**2*.55;pen.drawImage(glow(o.col,.18),o.x-o.r,o.y-o.r,o.r*2,o.r*2);pen.restore();continue
  }
  if(o.type==='comet'){
   const e=1-(1-f)**2,mx=(o.x0+o.x1)/2,my=Math.min(o.y0,o.y1)-90,u=1-e
   const nx=u*u*o.x0+2*u*e*mx+e*e*o.x1,ny=u*u*o.y0+2*u*e*my+e*e*o.y1
   for(let k=0;k<(lite||strain>.3||parts.length>PART_CAP*.7?1:4);k++)born.push({x:nx+(Math.random()-.5)*8,y:ny+(Math.random()-.5)*8,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*40,age:0,dur:.28+Math.random()*.22,col:o.col,r:2+Math.random()*2.5,type:'ember'})
   pen.globalCompositeOperation='lighter';pen.fillStyle='#fff';pen.shadowColor=o.col;pen.shadowBlur=sb(18);pen.beginPath();pen.arc(nx,ny,o.r*(1-f*.4),0,7);pen.fill();pen.restore();continue
  }
  pen.translate(o.x,o.y);pen.globalAlpha=1-f
  pen.globalCompositeOperation=o.type==='feather'?'source-over':'lighter';pen.strokeStyle=o.col;pen.fillStyle=o.col
  if(o.type==='spark'){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=drag97;o.vy+=160*dt;pen.rotate(Math.atan2(o.vy,o.vx));pen.beginPath();pen.ellipse(0,0,o.r*3.2,o.r*.55,0,0,7);pen.fill()}
  if(o.type==='ember'){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=drag96;o.vy+=40*dt;pen.drawImage(glow(o.col,.3),-o.r*3,-o.r*3,o.r*6,o.r*6)}
  if(o.type==='ring'){pen.lineWidth=2.6*(1-f);pen.beginPath();pen.arc(0,0,o.r*Math.sqrt(f),0,7);pen.stroke();pen.rotate(f);pen.strokeRect(-o.r*f*.6,-o.r*f*.6,o.r*f*1.2,o.r*f*1.2)}
  if(o.type==='shock'){pen.lineWidth=14*(1-f)+1;pen.globalAlpha=(1-f)*.8;pen.shadowColor=o.col;pen.shadowBlur=sb(20);pen.beginPath();pen.arc(0,0,o.r*(1-(1-f)**3),0,7);pen.stroke()}
  if(o.type==='slash'){pen.rotate(o.a);pen.shadowColor=o.col;pen.shadowBlur=sb(22);pen.fillStyle='#fff3f0';pen.beginPath();pen.moveTo(-o.r,2);pen.quadraticCurveTo(0,-26*(1-f),o.r,-2);pen.quadraticCurveTo(0,20*(1-f),-o.r,2);pen.fill()}
  if(o.type==='shard'){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=drag97;o.vy+=220*dt;pen.rotate(o.age*o.spin);pen.globalAlpha=(1-f)*.95;pen.beginPath();pen.moveTo(0,-o.r);pen.lineTo(o.r*.55,o.r*.5);pen.lineTo(-o.r*.6,o.r*.35);pen.closePath();pen.fill();pen.strokeStyle='#ffffffaa';pen.lineWidth=1;pen.stroke()}
  if(o.type==='hex'){pen.globalAlpha=(1-f)*.9;pen.lineWidth=3*(1-f)+1;pen.shadowColor=o.col;pen.shadowBlur=sb(16);pen.rotate(f*.6);pen.beginPath();for(let k=0;k<6;k++){const a=k/6*Math.PI*2,r=o.r*(.7+.3*Math.sin(f*Math.PI));pen.lineTo(Math.cos(a)*r,Math.sin(a)*r)}pen.closePath();pen.stroke();pen.globalAlpha=(1-f)*.18;pen.fill()}
  if(o.type==='pillar'){const g=pen.createLinearGradient(0,0,0,-H*.8);g.addColorStop(0,o.col);g.addColorStop(1,'#0000');pen.globalAlpha=Math.sin(f*Math.PI)*.55;pen.fillStyle=g;const w=o.r*(1-f*.4);pen.fillRect(-w/2,-H*.8,w,H*.8)}
  if(o.type==='star'){o.y+=o.vy*dt;pen.rotate(o.age*4);pen.globalAlpha=Math.sin(f*Math.PI);pen.fillStyle='#fff';pen.beginPath();for(let k=0;k<8;k++){const r=k%2?o.r*.35:o.r*1.6,a=k/8*Math.PI*2;pen.lineTo(Math.cos(a)*r,Math.sin(a)*r)}pen.closePath();pen.fill()}
  if(o.type==='ray'){pen.rotate(o.a);const g=pen.createLinearGradient(0,0,o.r,0);g.addColorStop(0,'#fff');g.addColorStop(1,'#0000');pen.strokeStyle=g;pen.globalAlpha=(1-f);pen.lineWidth=3*(1-f)+1;pen.beginPath();pen.moveTo(o.r*.15*f,0);pen.lineTo(o.r*(.4+f*.6),0);pen.stroke()}
  if(o.type==='feather'){o.x+=o.vx*dt;o.y+=o.vy*dt;o.vx*=drag95;o.vy=o.vy*drag95+60*dt;pen.rotate(Math.sin(o.age*3+o.spin)*1.2+o.spin);const r=o.r*1.6;pen.beginPath();pen.moveTo(0,-r);pen.quadraticCurveTo(r*.45,0,0,r);pen.quadraticCurveTo(-r*.45,0,0,-r);pen.fill();pen.strokeStyle='#ffffff30';pen.beginPath();pen.moveTo(0,-r);pen.lineTo(0,r);pen.stroke()}
  pen.restore()
 }
 if(born.length)parts.push(...born)
 if(parts.length>PART_CAP)trimParts()
 if(aim){let [x,y,a,b]=aim;pen.save();pen.lineWidth=2;pen.setLineDash([5,7]);pen.lineDashOffset=-t/33;pen.strokeStyle='#ffe5a3';pen.shadowColor='#ffe5a3';pen.shadowBlur=8;pen.beginPath();pen.moveTo(x,y);pen.quadraticCurveTo(x,y-160,a,b);pen.stroke();pen.setLineDash([]);pen.beginPath();pen.arc(a,b,18,0,7);pen.stroke();pen.restore()}
}
requestAnimationFrame(paint)
let tt
function toast(s){if(!s)return;const box=$('#toast');box.textContent=s;box.className='on';clearTimeout(tt);tt=setTimeout(()=>box.className='',1900)}
function animate(el,frames,duration=350,delay=0){if(el&&prefs.fx)el.animate(frames,{duration:duration*(prefs.fast?.55:1),delay,easing:'cubic-bezier(.2,.72,.24,1)'})}
const floatLanes={},floatRects={}
// 피격 흔들림 중에 재면 위치가 어긋나므로, 글자가 떠 있는 동안에는 처음 잰 자리를 쓴다.
function floatRect(who,el,life){const now=performance.now(),c=floatRects[who];if(c&&c.until>now){c.until=Math.max(c.until,now+life);return c.r}const r=el.getBoundingClientRect();floatRects[who]={r,until:now+life};return r}
function floatSlot(key,life){const now=performance.now(),arr=floatLanes[key]||(floatLanes[key]=[]);let k=arr.findIndex(t=>t<now);if(k<0)k=arr.length;arr[k]=now+life;return k}
function fly(items){
 // 같은 대상에게 피해 숫자가 다섯 개를 넘으면 합계 하나로 묶는다.
 const hits={};for(const it of items)if(it.kind==='damage'&&/^[−\-]\d+$/.test(String(it.text)))(hits[it.who]=hits[it.who]||[]).push(it)
 for(const k in hits)if(hits[k].length>5){const sum=hits[k].reduce((a,it)=>a+(parseInt(String(it.text).replace(/[^0-9]/g,''))||0),0),first=hits[k][0];items=items.filter(it=>!hits[k].includes(it)||it===first).map(it=>it===first?{...it,text:'−'+sum}:it);items.push({who:first.who,text:hits[k].length+'연타',kind:'combo'})}
 let count={}
 for(const it of items){
  const target=it.who<0?$('.player .sprite'):$(`.foe[data-i="${it.who}"] .sprite`)
  if(!target)continue
  const i=count[it.who]||0;count[it.who]=i+1
  const text=String(it.text),isNum=/^[−+\-]?\d+$/.test(text)
  const n=parseInt(text.replace(/[^0-9]/g,''))||0,heavy=it.kind==='damage'&&n>=12
  const small=innerWidth<700,life=1450+Math.min(i,6)*60,rect=floatRect(it.who,target,life)
  const x=rect.left+rect.width/2,y=rect.top+rect.height/2
  let el=document.createElement('b');el.className='float '+it.kind+(isNum?'':' label')+(heavy?' heavy':'');el.textContent=text
  // 14.4.1 — 숫자와 글자를 대상별로 따로 줄 세우고, 떠 있는 동안 그 자리를 비워 둔다.
  const slot=floatSlot(it.who+(isNum?':n':':t'),life)
  let fx_,fy_
  const lrow=small?28:32,lift=(small?24:32)+(rect.height<230?10:0),ceil=(document.querySelector('.hud')?.getBoundingClientRect().bottom||0)+6,room=Math.floor((rect.top-lift-ceil)/lrow)+1,cramped=(slot%4)>=room
  const spread=Math.max(small?32:44,Math.min(rect.width*.24,small?40:60))
  const side=it.who<0||rect.left<innerWidth*.3?'r':'l'
  if(isNum){const rows=rect.height<230?2:3,lap=slot%(rows*4),gap=small?44:72,outer=lap>=rows*2
   if(!outer){fx_=x+(lap%2?1:-1)*spread;fy_=y+(small?12:20)-Math.floor(lap/2)*gap}
   else{const o=lap-rows*2;fx_=x+(side==='r'?-1:1)*spread*2.15;fy_=y+(small?4:8)-o*gap*.75}}
  else{fx_=x;fy_=cramped?Math.max(ceil,rect.top)+(small?4:8)+((slot%4)-Math.max(0,room))*lrow:rect.top-lift-(slot%4)*lrow;el.style.maxWidth=Math.max(96,rect.width+(small?16:40))+'px';if(cramped){el.dataset.side=side;el.style.maxWidth=(small?132:170)+'px'}}
  el.style.cssText+=`left:${fx_}px;top:${fy_}px;animation-delay:${Math.min(i,6)*.055}s`
  document.body.append(el)
  if(isNum){const w=el.offsetWidth*.58;el.style.left=Math.max(w+2,Math.min(innerWidth-w-2,fx_))+'px'}
  if(!isNum){const w=el.offsetWidth/2;if(el.dataset.side){const edge=spread+(small?30:46);fx_=el.dataset.side==='r'?x+edge+w:x-edge-w}el.style.left=Math.max(w+4,Math.min(innerWidth-w-4,fx_))+'px'}
  setTimeout(()=>el.remove(),life)
  burst(x,y,heavy?'heavy':it.kind,heavy?1+Math.min(1,n/40):1)
  if(it.kind==='damage'){
   // 같은 대상의 피격 번쩍임은 0.14초에 한 번만 건다(연타마다 필터 애니메이션을 겹치지 않는다).
   const hitNow=performance.now();if(!(hitNow-(+target.dataset.hitAt||0)<140)){target.dataset.hitAt=hitNow;animate(target,[{filter:it.who<0?'sepia(1) saturate(8) hue-rotate(-40deg) brightness(1.4)':'brightness(3) saturate(0)',translate:'0 0',scale:1.06},{translate:`${it.who<0?-22:22}px 0`,scale:.96},{translate:'0 0',scale:1}],heavy?420:340)}
   if(heavy||it.who<0)shake(heavy?Math.min(16,4+n/3):5)
   if(it.who>=0&&G?.b?.foes?.[it.who]&&!G.b.foes[it.who].hp&&!target.dataset.fin){target.dataset.fin=1;setTimeout(()=>finale(x,y),90)}
  }
 }
}


function flourish(label,h=G.hero){
 if(!prefs.fx)return
 const line=document.createElement('div')
 line.className='cutin cf cut'+(h?1:0)
 // 1.81 — 컷인은 타이틀 그림(art/title.webp)에서 그 주인공의 얼굴 자리를 잘라 쓴다(자리는 style.css의 --ex·--ey).
 const face=document.createElement('span');face.className='cutwin'
 const pic=document.createElement('img');pic.src='art/title.webp?v='+(typeof ART_VER!=='undefined'?ART_VER:'');pic.alt='';pic.className='cutface';face.append(pic)
 const name=document.createElement('b');name.textContent=label
 line.append(face,name);document.body.append(line)
 line.addEventListener('animationend',()=>line.remove(),{once:true})
 setTimeout(()=>line.remove(),1500)
}
// 1.58 — 보스의 기믹 연출: 화면 오른쪽에서 들어오는 붉은 띠에 기믹 이름과 한 줄 풀이를 보인다.
// 그 전투에서 처음 일어날 때에는 풀이까지 길게, 그다음부터는 이름만 짧게 보인다. 연출을 꺼 두면 알림 글로 대신한다.
// long: true = 풀이까지 3.4초, 'mid' = 풀이까지 2.2초(되풀이되는 특수 행동 예고), false = 이름만 1.3초. tag는 띠 위의 작은 글자.
function gimmickCut(title,text,long=true,tag0='보스의 기믹'){
 if(!prefs.fx){if(long&&typeof toast==='function')toast(title+' · '+text);return}
 document.querySelectorAll('.gimcut').forEach(x=>x.remove())
 const line=document.createElement('div')
 line.className='gimcut'+(long&&text?(long==='mid'?' mid':' long'):'')+(tag0.includes('특수')?' trial':'')
 const tag=document.createElement('small');tag.textContent=tag0
 const name=document.createElement('b');name.textContent=title
 line.append(tag,name)
 if(long&&text){const p=document.createElement('span');p.textContent=text;line.append(p)}
 document.body.append(line)
 line.addEventListener('animationend',()=>line.remove(),{once:true})
 setTimeout(()=>line.remove(),long===true?3600:long?2400:1500)
}
function sendCard(i,j,kind){
 const el=$$('.hand .card')[i]
 if(!prefs.fx||!el)return
 const pos=el.getBoundingClientRect(),copy=el.cloneNode(true)
 const [x,y]=center(kind==='공격'?($(`.foe[data-i="${j}"] .sprite`)||$('.foe:not(.fallen) .sprite')):$('.player .sprite'))
 copy.removeAttribute('data-a');copy.className=copy.className.replace('selected','').replace('held','');copy.style.cssText+=`;position:fixed;top:${pos.top}px;left:${pos.left}px;width:${pos.width}px;height:${pos.height}px;z-index:30;pointer-events:none;`
 document.body.append(copy)
 const dx=x-pos.left-pos.width/2,dy=y-pos.top-pos.height/2
 comet(pos.left+pos.width/2,pos.top+pos.height/2,x,y,cardTint??(kind==='공격'?'#ff7a8e':kind==='스킬'?'#7fc8ff':'#c8a6ff'),prefs.fast?160:330)
 copy.animate([{transform:'scale(1)',opacity:.96},{transform:`translate(${dx*.44}px,${dy*.62}px) rotate(-9deg) scale(.77)`,filter:'brightness(1.8)',opacity:.86,offset:.48},{transform:`translate(${dx}px,${dy}px) rotate(15deg) scale(.08)`,filter:'brightness(3)',opacity:0}],{duration:prefs.fast?140:305,easing:'ease-out',fill:'forwards'}).onfinish=()=>copy.remove()
}
function talk(){
 return // 15.0 — 전투 시작 대사는 띄우지 않는다(감성 문구 정리).
 if(G?.screen!=='combat'||prefs.fast)return
 const b=G.b
 if(b.kind==='fight'&&G.floor!==0)return
 const lines=G.act===3?['내 식탁에 앉으려면 먼저 허락을 받았어야지.','손님께서는 이제 일어나 주시겠습니까?']:b.kind==='boss'?[['초대에 응해 줬으니, 이젠 얼굴을 보여.', '가면은 제가 벗겨 드리죠.'],['시계 하나에 요란한 장치를 해 뒀군.', '태엽을 조금 풀어 드릴까요?'],['열세 번째 종은 울리지 못하게 해.', '시간을 지키는 것도 집사의 소양이지요.']][G.act]:b.kind==='elite'?['시간 끌지 마, 세바스찬.','네. 차가 식기 전에 끝내죠.']:[['쫓아가. 단서는 저 녀석이 갖고 있어.', '발자국이 제법 선명하군요.'],['저게 폐장한 박람회장이라고?', '도련님, 아직 손님이 남은 모양입니다.'],['종이 울리기 전에 꼭대기까지 간다.', '그럼 지름길로 모시겠습니다.']][G.act]
 const line=document.createElement('div');line.className='battlequote'
 line.textContent=lines[G.hero];$('.battle').append(line)
 setTimeout(()=>line.remove(),3000)
}


// Character choreography. Detached effects persist through a hand redraw.
function gesture(x,y,glyph,color,frames,ms,delay=0){
 if(!prefs.fx)return
 const el=document.createElement('span')
 el.className='gesture';el.textContent=glyph
 Object.assign(el.style,{left:x+'px',top:y+'px',color})
 document.body.append(el)
 el.animate(frames,{duration:ms*(prefs.fast?.5:1),delay:delay*(prefs.fast?.5:1),fill:'both',easing:'ease-out'}).onfinish=()=>el.remove()
}
function signature(kind,list){
 const el=$('.player .sprite'),seb=G.hero===1
 if(!el)return
 if(kind!=='hit'){animate(el,[{translate:'0 0'},{translate:'0 -9px',filter:'brightness(1.45)'},{translate:'0 0'}],380);return}
 const [x,y]=center(el),j=list.find(t=>t.who>=0&&t.kind==='damage')?.who??0
 const [tx,ty]=center($('.foe[data-i="'+j+'"] .sprite')||$('.foe .sprite'))
 afterimage(seb?Math.max(40,(tx-x)*.5):30)
 if(seb){
  tone(1250,120,.21,.16,'noise')
  const dx=(tx-x)*.73
  animate(el,[{translate:'0 0'},{translate:'-8px 4px',rotate:'-4deg',offset:.13},{translate:dx+'px -11px',rotate:'12deg',offset:.38},{translate:dx+'px 0',offset:.52},{translate:'0 0',rotate:'0deg'}],410)
  for(let i=0;i<3;i++)gesture(tx,ty+(i-1)*14,'━','#ffc9e2',[{transform:'rotate(-32deg) scaleX(.1)',opacity:0},{transform:'rotate(-32deg) scaleX(3.6)',opacity:1},{transform:'translate(24px,-12px) rotate(-32deg) scaleX(.2)',opacity:0}],265,80+i*48)
 }else{
  tone(1240,830,.23,.075,'triangle')
  animate(el,[{rotate:'0deg'},{rotate:'-5deg',translate:'-6px 0'},{rotate:'3deg',translate:'16px -2px'},{rotate:'0deg',translate:'0 0'}],410)
  gesture(tx,ty,'♛','#d8f5ff',[{transform:'translateY(-64px) scale(.3)',opacity:0},{transform:'translateY(0) scale(1.1)',opacity:1,offset:.52},{transform:'scale(1.8)',opacity:0}],460)
  gesture(tx,ty,'◎','#94dfff',[{transform:'scale(2.5)',opacity:0},{transform:'scale(1.3)',opacity:1},{transform:'scale(.6)',opacity:0}],380)
 }
}
function salute(){
 const el=$('.player .sprite');if(!el)return
 const [x,y]=center(el),seb=G.hero===1
 el.style.transformOrigin='50% 86%'
 animate(el,seb?[{rotate:'0deg'},{rotate:'17deg',translate:'9px 7px',offset:.42},{rotate:'16deg',offset:.7},{rotate:'0deg'}]:[{translate:'0 0'},{translate:'-12px -8px',rotate:'-4deg'},{translate:'-12px 0',rotate:'0deg'}],680,prefs.fast?110:345)
 for(let i=0;i<5;i++)gesture(x+Math.cos(i*1.257)*58,y+Math.sin(i*1.257)*52,seb?'❀':'✦',seb?'#ff9bb0':'#ffe8a0',[{opacity:0,transform:'scale(.15)'},{opacity:1,transform:'translateY(-15px) scale(.55)'},{opacity:0,transform:'translateY(-48px) rotate(95deg) scale(.12)'}],540,295+42*i)
 ;(seb?[392,466,587]:[659,988,1318]).forEach((f,i)=>tone(f,f,.38,.045,'sine',.18+.08*i))
}

// 12.0 — draw the hero's discipline along an arc from hand to target.
const emblems13=['♞','♜','◇','✧','♟','♛','♠','✦','❀','✶','◆','✣','◷','✵','✧']
const tints13=['#bddeff','#f6dda8','#91fff2','#c1a6ff','#ababff','#ffde75','#f28baf','#f6f1ff','#ffe5b9','#ff5382','#f28da4','#a4d6ff','#ffd570','#ffbadd','#ede5ff']
function cardFlourish(c,target){
 const d=spec(c),h=G.hero,p=paths[h].indexOf(d.path)
 const id=p<0?(d.hero===2?14:(c.id%7)+7*h):p+7*h
 const player=$('.player .sprite'),[x,y]=center(player)
 const goals=d.fx.some(([k])=>['sweep','allIn'].includes(k))?$$('.foe .sprite'):[$('.foe[data-i="'+target+'"] .sprite')||$('.foe .sprite')]
 const f=(h?294:440)*Math.pow(2,[0,2,3,5,7,8,10,12][id%8]/12)
 tone(f,f*(c.up?2:1.5),.17,.045,h?'triangle':'sine',.025)
 if(!prefs.fx)return
 const count=2+d.rarity+Number(!!c.up),color=tints13[id],sign=emblems13[id]
 const ring=d.type!=='공격'&&!d.target
 for(const goal of ring?[player]:goals){
  const [u,v]=center(goal)
  for(let i=0;i<count;i++){
   const angle=(c.id*137.5+i*360/count)*Math.PI/180,dx=Math.cos(angle),dy=Math.sin(angle),r=35+(c.id%6)*5
   const start=ring?[dx*r*1.7,dy*r*1.7]:[x-u,y-v]
   const mid=ring?[dx*r,dy*r]:[(x-u)*.4+dx*r,(y-v)*.4+dy*r-22]
   const end=ring?[dy*r*.4,-dx*r*.4]:[dx*14,dy*14]
   const pose=([a,b],s,t,opacity)=>({transform:'translate('+a+'px,'+b+'px) rotate('+t+'deg) scale('+s+')',opacity})
   gesture(u,v,i===0?sign:'✦',color,[pose(start,.1,-60,0),pose(mid,i?.26:.58,0,.98),pose(end,.1,70,0)],390+i*17,i*36)
  }
 }
 if(ring)animate(player,h?[{rotate:'0deg'},{rotate:'10deg',translate:'-8px 0'},{rotate:'0deg'}]:[{scale:1},{scale:1.06,filter:'brightness(1.6)'},{scale:1}],390)
 if(d.rarity===3||G.b.linkUsed&&G.b.feedback.some(t=>t.kind==='combo'))gesture(x,y-52,sign,color,[{opacity:0,transform:'scale(.1)'},{opacity:1,transform:'scale(1.2)'},{opacity:0,transform:'translateY(-45px) scale(.6)'}],570)
}

// 12.0(14) — 카드 유형별 전용 연출. 공격은 베기, 스킬은 육각 방패, 파워는 금빛 기둥, 강화 카드는 별빛이 더해진다.
let cardTint=null
function typeFx(c,target){
 if(!prefs.fx||!G?.b)return
 const d=spec(c),player=$('.player .sprite');if(!player)return
 const [x,y]=center(player),col=cardTint||'#9fc3ff'
 if(d.type==='스킬'){
  parts.push({x,y,age:0,dur:.6,r:86,type:'hex',col})
  for(let i=0;i<scale(14);i++){const a=i/14*Math.PI*2;parts.push({x:x+Math.cos(a)*80,y:y+Math.sin(a)*80,vx:-Math.cos(a)*40,vy:-Math.sin(a)*40,age:0,dur:.5,col,r:2,type:'ember'})}
 }
 if(d.type==='파워'){
  parts.push({x,y:y+60,age:0,dur:.9,r:70,type:'pillar',col:'#ffd98a'})
  for(let i=0;i<scale(26);i++)parts.push({x:x+(Math.random()-.5)*90,y:y+50,vx:(Math.random()-.5)*20,vy:-120-Math.random()*200,age:0,dur:.8+Math.random()*.6,col:'#ffe3a0',r:1.8+Math.random()*2,type:'ember'})
  shake(4)
 }
 if(c.up)for(let i=0;i<scale(10);i++)parts.push({x:x+(Math.random()-.5)*120,y:y-40+(Math.random()-.5)*120,vx:0,vy:-30,age:-i*.03,dur:.55,col:'#fff7d6',r:3,type:'star'})
}
function pathTint(c){
 try{const d=spec(c),p=paths[G.hero].indexOf(d.path);cardTint=p<0?null:tints13[p+7*G.hero]}catch{cardTint=null}
}
// 적이 공격할 때 앞으로 달려드는 동작
function lunge(i){
 const el=$(`.foe[data-i="${i}"] .sprite`);if(!el)return
 animate(el,[{translate:'0 0'},{translate:'14px -6px',offset:.25},{translate:'-46px 4px',filter:'brightness(1.5)',offset:.5},{translate:'0 0'}],380)
}

// 12.0(14.1) — 카드별 전용 연출. 카드 ID로 무늬(6종)·색·입자 수가 정해져 같은 카드는 늘 같은 연출을 보인다.
function cardSignature(c,target){
 if(!prefs.fx||!G?.b)return
 const d=spec(c),id=c.id,kind=id%6,hue=(id*47)%360,col=`hsl(${hue} 85% 72%)`,n=scale(8+d.rarity*5+(c.up?5:0))
 const goal=d.target?($(`.foe[data-i="${target}"] .sprite`)||$('.foe .sprite')):$('.player .sprite');if(!goal)return
 const [x,y]=center(goal),T=.05
 for(let i=0;i<n;i++){
  const a=i/n*Math.PI*2+id
  if(kind===0)parts.push({x,y,vx:Math.cos(a+i*.3)*(60+i*9),vy:Math.sin(a+i*.3)*(60+i*9),age:-i*.012,dur:.7,col,r:2.4,type:'ember'})
  if(kind===1)parts.push({x,y,age:-i*T*.3,dur:.42,r:90+(i%3)*30,a,type:'ray',col})
  if(kind===2)parts.push({x:x+(Math.random()-.5)*160,y:y-170,vx:0,vy:420,age:-i*.03,dur:.5,col,r:4,spin:3,type:'shard'})
  if(kind===3)parts.push({x:x+Math.cos(a)*70,y:y+Math.sin(a)*46,vx:-Math.sin(a)*90,vy:Math.cos(a)*60,age:-i*.02,dur:.6,col,r:3,type:'star'})
  if(kind===4&&i<2)parts.push({x,y,age:i*.08,dur:.32,r:Math.min(W*.22,200),a:i?-.8:.8,type:'slash',col})
  if(kind===5)parts.push({x,y,vx:Math.cos(a)*140,vy:Math.sin(a)*140-60,age:-i*.015,dur:1,col,r:5,spin:i,type:'feather'})
 }
}
// 주인공 잔상: 공격 동작 동안 흐린 실루엣 3겹이 따라간다(전용 공격 자세 원화가 생기기 전까지 쓰는 가안).
function afterimage(dx=40){
 const el=$('.player .sprite');if(!prefs.fx||!el)return
 const r=el.getBoundingClientRect()
 for(let i=1;i<=3;i++){
  const g=el.cloneNode(true);g.className='afterimage';Object.assign(g.style,{left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'})
  document.body.append(g)
  g.animate([{opacity:0,translate:'0 0'},{opacity:.42-i*.1,translate:`${dx*i/3}px 0`,offset:.35},{opacity:0,translate:`${dx*1.1}px 0`}],{duration:(prefs.fast?220:420)+i*40,delay:i*35,easing:'ease-out'}).onfinish=()=>g.remove()
 }
}

// 8.0(14.2) — 파훼 컷인. 화면을 가르는 금빛 띠, '破' 도장, 주인공 대사(창작).
function breakCut(h,target){
 if(!prefs.fx)return
 const [x,y]=center(target)
 burst(x,y,'kill',1.6);shake(15)
 for(let i=0;i<scale(18);i++){const a=i/18*Math.PI*2;parts.push({x,y,age:0,dur:.5,r:120+i%3*40,a,type:'ray',col:'#ffe3a0'})}
 const band=document.createElement('div');band.className='breakcut cut'+h
 band.innerHTML='<i>破</i><b>파훼</b><span></span>';band.querySelector('span').textContent='대응 조건 달성 · 기절 1 · 취약 2'
 document.body.append(band);setTimeout(()=>band.remove(),prefs.fast?900:1600)
 tone(196,98,.5,.2,'triangle');tone(784,1568,.3,.08,'sine',.08)
}
