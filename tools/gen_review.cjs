// 장면 점검표(review.html)를 만든다: 장마다 주인공 옷·배경 음악·도입 이야기·보스·강적·일반 적·방해 카드가 지금 게임에 어떻게 들어가 있는지 한 화면에 보인다.
// 사용: node tools/gen_review.cjs [출력 파일] [그림 폴더 주소]. 기본은 저장소 맨 위의 review.html(그림 주소 dist/art/). 게임(dist)에는 넣지 않는다.
// 게임 코드를 그대로 읽어 만들므로, 내용을 바꾼 뒤 다시 실행한다. 쓰인 그림 이름은 <출력 파일>.files.json에 적는다.
const fs=require('node:fs'),path=require('node:path')
const dist=path.resolve(__dirname,'../dist')
const OUT=path.resolve(process.argv[2]||path.resolve(__dirname,'../review.html')),ART=process.argv[3]||'dist/art/'
const files=['data','engine','ui'].map(f=>fs.readFileSync(dist+'/'+f+'.js','utf8'))
files[2]=files[2].split("document.addEventListener('input'")[0]
const fxsrc=fs.readFileSync(dist+'/effects.js','utf8')
const BGM=Function(fxsrc.match(/const BGM_HOST=.*\n/)[0]+fxsrc.match(/const bgmFiles=\{[\s\S]*?\n\}/)[0]+';return bgmFiles')()
const mocks="const read=(k,d)=>d,$=()=>({}),matchMedia=()=>({matches:false}),prefs={};"
const collect=function(){
 const art=n=>CAST_ART[n],out={build:BUILD,ver:VERSION,chapters:[],heroes:HERO.map(h=>h.short)}
 const boss=(name,kit,lines,vs,hp)=>({name,art:BOSS_BATTLE_ART[kit],rule:bosses[kit].slice(1),trial:trials[kit].slice(0,2),half:phaseMoves[kit],extra:BOSS_EXTRA[kit],tip:bossTips[kit],lines,vs:vs||{},hp})
 for(let c=0;c<LAST;c++){
  const kit=ARCS[c].kit
  out.chapters.push({n:c+1,title:actTitle(c),sub:ACT_TITLE[c][2],orig:ACTS[c][0],
   outfit:[0,1].map(h=>PLAYER_OUTFIT[h][c]||PLAYER_BATTLE_ART[h]),custom:[0,1].map(h=>!!PLAYER_OUTFIT[h][c]),
   story:STORY[c],hex:spec({id:HEX0+c}).name,hexDesc:desc({id:HEX0+c,up:0}),
   boss:boss(ACTS[c][2],kit,BOSS_LINES[c],VS_LINES['boss'+c],ARCS[c].hp),
   partner:c===0?{name:'마담 레드',art:CAST_ART['마담 레드'],lines:PARTNER_LINES['마담 레드'],vs:VS_LINES['마담 레드']||{}}:null,
   elites:[0,1,2].map(k=>ELITE_POOL[c*3+k].map(n=>({name:n,art:art(n)||rosterArt('elite',c*3+k),pair:ELITE_PAIR[n]?{name:ELITE_PAIR[n],art:art(ELITE_PAIR[n])}:null,lines:ELITE_LINES[n]||[],low:ELITE_LOW[n]||'',vs:VS_LINES[n]||{}}))),
   foes:ARCS[c].foes.map(([n,i])=>({name:n,art:art(n)||rosterArt('foe',c*10+i),hexer:HEX_FOES.includes(i),line:FOE_LINES[n]||''}))})
 }
 out.finale={story:STORY_FINALE.map(l=>[l[0].trim(),l[1],l[2]||'']),boss:boss(FINALE.name,FINALE.kit,BOSS_LINES[LAST],VS_LINES['boss'+LAST],FINALE.hp),heal:FINALE.heal}
 out.ending=STORY[LAST]
 return out
}
let D
Function('emit',mocks+files.join('\n')+';emit(('+collect.toString()+')())')(d=>D=d)
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const used=new Set()
let seq=0
const chk=key=>`<label class="ck"><input type="checkbox" data-k="${esc(key)}"><span>확인</span></label>`
const pic=(file,label,note='')=>{used.add(file);return `<figure><div class="pic"><img loading="lazy" src="${ART}${file}.webp" alt=""></div><figcaption><b>${esc(label)}</b>${note?`<small>${esc(note)}</small>`:''}</figcaption></figure>`}
const song=k=>{const u=BGM[k]?.[0];if(!u)return ['(없음)',''];return [decodeURIComponent(u.split('/').pop()).replace(/\.mp3$/,''),u]}
const bgmRow=(where,k,note='')=>{const [name,u]=song(k);return `<tr><th>${esc(where)}</th><td><b>${esc(name)}</b>${note?` <small>${esc(note)}</small>`:''}${u?`<div class="au"><audio controls preload="none" src="${esc(u)}"></audio><a href="${esc(u)}" target="_blank" rel="noopener">새 창에서 듣기</a></div>`:''}</td></tr>`}
const CUE={dark:'어둠',enter:'어두워지며 등장 · 불길한 소리',jolt:'화면 흔들림 · 시엘이 움찔',blue:'푸른 빛 · 종소리',white:'흰 섬광 · 강한 흔들림',violet:'보랏빛 섬광 · 계약음',tremble:'글자 떨림',hush:'글자가 천천히 나타남',big:'큰 굵은 글자',pale:'시엘 초상이 바램',lift:'어둠이 걷힘',bow:'고개 숙임 · 암전'}
const lines=(L,who2)=>`<ol class="talk">${L.map(l=>`<li><b class="${/세바스찬/.test(l[0])?'s':/^시엘\??$/.test(l[0])?'c':'o'}">${esc(who2&&l[0]==='시엘'?'시엘?':l[0])}</b><span>${esc(l[1])}${l[2]?`<em>${esc(l[2].split(' ').map(c=>CUE[c]||c).join(' · '))}</em>`:''}</span></li>`).join('')}</ol>`
const vsText=(vs,k)=>vs?.[k]?['시엘','세바스찬'].map((h,i)=>vs[k][i]?`<i>${h}에게</i> ${esc(vs[k][i])}`:'').filter(Boolean).join('<br>'):''
const say=(label,common,vs,k)=>{const v=vsText(vs,k);return common||v?`<tr><th>${label}</th><td>${common?esc(common):''}${common&&v?'<br>':''}${v}</td></tr>`:''}
const bossCard=(b,key,tag='보스',extraNote='')=>{
 const [st,half,low,gim,down]=b.lines
 return `<div class="unit boss"><div class="u-pic">${pic(b.art,b.name,tag)}</div><div class="u-body"><h4>${esc(tag)} · ${esc(b.name)} ${chk(key)}</h4>${extraNote?`<p class="note">${extraNote}</p>`:''}
 <table class="kv"><tr><th>기본 체력</th><td>${b.hp} <small>(난이도·승천 보정 전)</small></td></tr><tr><th>규칙 · ${esc(b.rule[0])}</th><td>${esc(b.rule[1])}</td></tr><tr><th>특수 행동 · ${esc(b.trial[0])}</th><td>대응 조건: ${esc(b.trial[1])}</td></tr><tr><th>체력 절반 아래 · ${esc(b.half[0])}</th><td>${esc(b.half[1])}</td></tr>${b.extra?`<tr><th>고유 기믹 · ${esc(b.extra[0])}</th><td>${esc(b.extra[1])}</td></tr>`:''}<tr><th>공략 문구</th><td>${esc(b.tip)}</td></tr></table>
 <table class="kv say">${say('시작',st,b.vs,'start')}${say(tag==='숨은 보스'?'부활할 때':'체력 절반 아래',half,b.vs,'half')}${say('체력 30% 아래',low,b.vs,'low')}${say('고유 기믹',gim,b.vs,'gim')}${say('쓰러질 때',down,b.vs,'down')}</table></div></div>`}
const eliteCard=(e,key,slot,alt)=>`<div class="unit"><div class="u-pic">${pic(e.art,e.name,'강적')}${e.pair?pic(e.pair.art,e.pair.name,'한 조'):''}</div><div class="u-body"><h4>강적 자리 ${slot} · ${esc(e.name)}${e.pair?' 와 '+esc(e.pair.name):''} ${chk(key)}</h4>${alt?`<p class="note">이 자리에는 ${alt}명이 같은 확률로 번갈아 나옵니다.</p>`:''}<table class="kv say">${say('시작',e.lines[0],e.vs,'start')}${say('체력 절반 아래',e.lines[1],e.vs,'half')}${say('체력 30% 아래',e.low,e.vs,'low')}${say('쓰러질 때',e.lines[2],e.vs,'down')}</table></div></div>`
const block=(title,key,body)=>`<div class="blk"><h3>${esc(title)} ${key?chk(key):''}</h3>${body}</div>`
let h='',nav=''
D.chapters.forEach(c=>{
 const id='c'+c.n,K=s=>id+'.'+s
 nav+=`<a href="#${id}">${c.n}장</a>`
 let b=''
 b+=block('주인공의 옷',K('outfit'),`<div class="pics">${c.outfit.map((f,i)=>pic(f,D.heroes[i],c.custom[i]?'이 장 전용 옷':'기본 옷')).join('')}</div>`)
 const mapKey=BGM['map'+c.n]?'map'+c.n:'play',fightKey=BGM['fight'+c.n]?'fight'+c.n:'play',bossKey=c.boss.art==='boss-agni'?'bossAgni':'boss'
 b+=block('배경 음악',K('bgm'),`<table class="kv">${bgmRow('전투 밖(지도·사건·휴식·이야기)',mapKey,BGM['map'+c.n]?'':'이 장의 곡 주소가 없어 기본 게임 곡이 나옵니다')}${bgmRow('일반 전투',fightKey,BGM['fight'+c.n]?'':'기본 전투 곡')}${bgmRow('강적전','elite')}${bgmRow('보스전',bossKey,bossKey==='boss'?'기본 보스 곡':'')}</table>`)
 b+=block('도입 이야기',K('story'),lines(c.story))
 b+=block('보스','',bossCard(c.boss,K('boss'))+(c.partner?`<div class="unit"><div class="u-pic">${pic(c.partner.art,c.partner.name,'보스의 짝')}</div><div class="u-body"><h4>보스의 짝 · ${esc(c.partner.name)} ${chk(K('partner'))}</h4><table class="kv say">${say('시작',c.partner.lines[0],c.partner.vs,'start')}${say('쓰러질 때',c.partner.lines[1],c.partner.vs,'down')}</table></div></div>`:''))
 b+=block('강적','',c.elites.map((pool,k)=>pool.map(e=>eliteCard(e,K('elite.'+e.name),k+1,pool.length>1?pool.length:0)).join('')).join(''))
 b+=block('일반 적 '+c.foes.length+'종',K('foes'),`<div class="pics">${c.foes.map(f=>pic(f.art,f.name,(f.hexer?'방해 카드를 줌':'')+(f.line?(f.hexer?' · ':'')+'대사: '+f.line:''))).join('')}</div>`)
 b+=block('이 장의 방해 카드',K('hex'),`<p><b>${esc(c.hex)}</b> — ${esc(c.hexDesc)}</p>`)
 if(c.n===D.chapters.length){
  b+=block('숨은 보스 등장 이야기',K('finaleStory'),`<p class="note">보스를 쓰러뜨리면 최대 체력의 ${Math.round(D.finale.heal*100)}%를 돌려받고 이 이야기가 나온 뒤 바로 숨은 보스전으로 들어갑니다. 이 이야기부터 주인공 시엘의 이름은 '시엘?'로 보입니다.</p>`+lines(D.finale.story))
  b+=block('숨은 보스','',bossCard(D.finale.boss,K('finaleBoss'),'숨은 보스','적 정보 창의 등급은 ???로 보입니다. 한 번 부활합니다.')+`<table class="kv">${bgmRow('숨은 보스전','finale')}</table>`)
  b+=block('엔딩 이야기',K('ending'),lines(D.ending,true))
 }
 h+=`<section id="${id}"><header><span>${c.n}장</span><h2>${esc(c.title)}</h2><small>${esc(c.sub)} · 원작 편: ${esc(c.orig)}</small></header>${b}</section>`
})
const common=`<section id="common"><header><span>공통</span><h2>모든 장에 걸친 것</h2></header>${block('배경 음악','common.bgm',`<table class="kv">${bgmRow('타이틀·결과 화면','menu')}${bgmRow('기본 게임 곡(곡이 없는 장의 전투 밖, 일일 도전)','play')}${bgmRow('기본 전투 곡 자리와 같음','play')}${bgmRow('기본 보스 곡','boss')}${bgmRow('강적전','elite')}${bgmRow('상점(라우의 골동품점)','shop')}${bgmRow('전투 뒤 보상 화면','reward')}</table>`)}${block('주인공의 기본 옷','common.outfit',`<div class="pics">${pic('player-ciel',D.heroes[0],'기본 옷')}${pic('player-sebastian',D.heroes[1],'기본 옷')}</div>`)}</section>`
const css=`:root{color-scheme:dark}*{box-sizing:border-box}body{margin:0;background:#0b0f26;color:#e8e6f0;font:15px/1.6 'Pretendard Variable',Pretendard,system-ui,sans-serif}
.top{position:sticky;top:0;z-index:5;background:#0b0f26f2;border-bottom:1px solid #c9a86a55;padding:10px 18px;display:flex;gap:14px;align-items:center;flex-wrap:wrap}
.top h1{margin:0;font-size:17px;color:#e6cf9a}.top nav{display:flex;gap:6px;flex-wrap:wrap}.top nav a{color:#cfd6ff;text-decoration:none;border:1px solid #5b6499;padding:2px 10px;border-radius:3px;font-size:13px}.top nav a:hover{border-color:#e6cf9a;color:#e6cf9a}
.top .prog{margin-left:auto;font-size:13px;color:#b9c0e6}.top button{background:none;border:1px solid #5b6499;color:#cfd6ff;padding:2px 10px;border-radius:3px;cursor:pointer;font:inherit;font-size:13px}
main{max-width:1180px;margin:0 auto;padding:18px}.lead{color:#b9c0e6;margin:6px 0 22px}
section{margin:0 0 44px;scroll-margin-top:64px}section>header{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;border-bottom:2px solid #c9a86a;padding-bottom:6px;margin-bottom:14px}
section>header span{color:#0b0f26;background:#e6cf9a;font-weight:700;padding:1px 10px;border-radius:2px}section>header h2{margin:0;font-size:22px}section>header small{color:#9aa3d0}
.blk{background:#121838;border:1px solid #2c3566;border-radius:4px;padding:12px 14px;margin:0 0 12px}.blk.done{border-color:#4f9d6f;background:#10231f}
.blk>h3{margin:0 0 8px;font-size:15px;color:#e6cf9a;display:flex;align-items:center;gap:10px}
.ck{margin-left:auto;display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:400;color:#b9c0e6;cursor:pointer;white-space:nowrap}.ck input{width:16px;height:16px;accent-color:#4f9d6f}
.pics{display:grid;grid-template-columns:repeat(auto-fill,minmax(118px,1fr));gap:10px}figure{margin:0;text-align:center}.pic{background:linear-gradient(#232b5c,#161c40);border:1px solid #2c3566;border-radius:3px;aspect-ratio:600/760;display:grid;place-items:center;overflow:hidden}.pic img{width:100%;height:100%;object-fit:contain}
figcaption{font-size:12px;padding-top:4px}figcaption b{display:block}figcaption small{display:block;color:#9aa3d0}
.unit{display:grid;grid-template-columns:auto 1fr;gap:14px;padding:10px 0;border-top:1px dashed #2c3566}.unit:first-of-type{border-top:0}.u-pic{display:flex;gap:8px}.u-pic figure{width:112px}.unit.boss .u-pic figure{width:140px}
.u-body h4{margin:0 0 6px;font-size:15px;display:flex;align-items:center;gap:10px}.unit.done h4{color:#7fd3a0}
.kv{border-collapse:collapse;width:100%;margin:0 0 8px}.kv th{text-align:left;vertical-align:top;width:230px;color:#b9c0e6;font-weight:600;padding:4px 10px 4px 0;border-top:1px solid #222a57}.kv td{padding:4px 0;border-top:1px solid #222a57}.kv small{color:#9aa3d0}.kv i{color:#9aa3d0;font-style:normal;font-size:12px;border:1px solid #3a437a;padding:0 5px;border-radius:2px;margin-right:4px}
.kv.say th{width:130px}.au{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-top:4px}.au audio{height:30px;max-width:320px}.au a{color:#9db4ff;font-size:12px}
.talk{margin:0;padding-left:26px}.talk li{padding:3px 0}.talk b{display:inline-block;min-width:118px}.talk b.c{color:#8fc1ff}.talk b.s{color:#e6cf9a}.talk b.o{color:#ff9db0}.talk em{display:block;font-style:normal;font-size:12px;color:#c7a4ff;margin-left:122px}
.note{color:#b9c0e6;margin:0 0 8px;font-size:13px}
@media(max-width:700px){.unit{grid-template-columns:1fr}.kv th{width:120px}.talk b{min-width:0;margin-right:8px}.talk em{margin-left:0}}`
const js=`(()=>{const KEY='gho-review-v1';let S={};try{S=JSON.parse(localStorage.getItem(KEY)||'{}')}catch(e){}
const boxes=[...document.querySelectorAll('input[data-k]')],prog=document.querySelector('.prog b');
const paint=()=>{boxes.forEach(b=>{b.checked=!!S[b.dataset.k];(b.closest('.unit')||b.closest('.blk')).classList.toggle('done',b.checked)});prog.textContent=boxes.filter(b=>b.checked).length+' / '+boxes.length};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
boxes.forEach(b=>b.addEventListener('change',()=>{S[b.dataset.k]=b.checked;save();paint()}));
document.querySelector('#reset').addEventListener('click',()=>{S={};save();paint()});paint()})()`
const html=`<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>장면 점검표 · 팬텀하이브: 그랜드 오더</title><style>${css}</style></head><body>
<div class="top"><h1>장면 점검표</h1><nav><a href="#common">공통</a>${nav}</nav><span class="prog">확인 <b></b></span><button id="reset">표시 지우기</button></div>
<main><p class="lead">빌드 ${esc(D.build)} 기준입니다. 게임 코드를 그대로 읽어 만든 화면이라, 여기 보이는 것이 지금 게임에 들어 있는 내용입니다. 항목마다 '확인'을 누르면 이 브라우저에 표시가 남습니다. 음악은 재생 단추가 막힌 환경에서는 '새 창에서 듣기'를 쓰십시오.</p>${common}${h}</main><script>${js}</script></body></html>`
fs.writeFileSync(OUT,html);fs.writeFileSync(OUT+'.files.json',JSON.stringify([...used]))
console.log('review',OUT,html.length,'bytes,',used.size,'images')
