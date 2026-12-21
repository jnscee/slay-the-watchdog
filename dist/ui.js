
'use strict'
const iconPaths={
 // 18.4 — 상태·자원 아이콘(24칸 선 아이콘)
 st_block:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',st_strength:'M6.5 6.5v11M17.5 6.5v11M3 9v6M21 9v6M6.5 12h11',st_weak:'M23 18l-9.5-9.5-5 5L1 6M17 18h6v-6',st_vul:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12.5 6l-2.5 4.5 4 2.5-2.5 5',st_mark:'M22 12h-4M6 12H2M12 6V2M12 22v-4M5 12a7 7 0 1 0 14 0 7 7 0 1 0-14 0',st_bleed:'M12 2.7l5.7 5.6a8 8 0 1 1-11.3 0z',st_counter:'M1 4v6h6M3.5 15a9 9 0 1 0 2.1-9.4L1 10',st_stun:'M4 5h7l-7 8h7M14 12h6l-6 7h6',st_dex:'M20.2 7.8a5.4 5.4 0 0 0-7.6-7.6L5 7.8V19h11.2zM16 8L2 22M17.5 15H9',st_ward:'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM12 8v8M8 12h8',st_trait:'M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z',st_power:'M12 2l3 7h7l-5.5 4.5 2 7.5-6.5-4.5L5.5 21l2-7.5L2 9h7z',
 eye:'M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12zM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0',users:'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M5 7a4 4 0 1 0 8 0 4 4 0 1 0-8 0M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8',bolt:'M13 2L3 14h9l-1 8 10-12h-9l1-8z',hourglass:'M6 2h12M6 22h12M6 2c0 6 6 6 6 10s-6 4-6 10M18 2c0 6-6 6-6 10s6 4 6 10',flag:'M4 22V4M4 4h13l-2 4 2 4H4',gift:'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z',alert:'M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01',bulb:'M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z',layers:'M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5',
 swords:'M3 3l4 1 12 13-2 2L4 7zM14 20l6-6m-2 4 3 3M3 21l7-7m-6 0 6 6m4-10 3-6 4-1-1 4-5 5',
 deck:'M5 5h13v17H5zM9 2h12v16M11.5 9l3 4-3 4-3-4z',
 book:'M12 6C8 3 6 3 2 4v15c4-1 6-1 10 2 4-3 6-3 10-2V4c-4-1-6-1-10 2v15',
 crown:'M3 7l5 5 4-9 4 9 5-5-2 11H5zM6 21h12M12 12v2',
 heart:'M12 21C9 18 2 14 2 8a5 5 0 0 1 10-1A5 5 0 0 1 22 8c0 6-7 10-10 13Z',
 gear:'M9 3l1-2h4l1 3 3 1 3-1 2 4-2 2v4l2 2-2 4-3-1-3 1-1 3h-4l-1-3-3-1-3 1-2-4 2-2v-4L1 8l2-4 3 1zM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0',
 audio:'M3 9h4l6-5v16l-6-5H3zM16 8q4 4 0 8M19 5q7 7 0 14',
 mute:'M3 9h4l6-5v16l-6-5H3zM16 9l6 6m0-6-6 6',
 question:'M8 8a4 4 0 1 1 6 3.5Q12 13 12 15m0 4v.1',
 info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 11v6m0-10v.1',
 star:'M12 1l2.3 8.7L23 12l-8.7 2.3L12 23l-2.3-8.7L1 12l8.7-2.3z',
 mail:'M2 5h20v14H2zM2 6l10 8L22 6M2 19l7-7m6 0 7 7',
 gem:'M2 9l5-6h10l5 6-10 12zM2 9h20M7 3l5 18 5-18',
 clock:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0M9 2h6m-3 0v4m0 3v5l4 2M5 5l2 2m12-2-2 2',
 key:'M14 12a5.5 5.5 0 1 0-2-2L2 20l2 2 3-3 2 2 2-2-2-2 5-5',
 feather:'M2 22l15-15M6 18C1 11 14 0 22 2c1 4-2 11-6 15l-6 1 1-3-5 3z',
 shield:'M12 2Q8 5 3 5c0 10 3 14 9 17 6-3 9-7 9-17q-5 0-9-3zM12 6v11',
 bell:'M3 18h18l-3-4V9a6 6 0 0 0-12 0v5zM10 21h4',
 rose:'M12 21C-5 15 1 2 9 5 14-1 22 6 20 11c4 6-3 10-8 10zM8 9q7-6 9 1c0 7-10 10-11 2q0-5 8-1l-3 3',
 cup:'M3 9h15v3a7 7 0 0 1-7 7H9a6 6 0 0 1-6-6zM18 10h2q5 3-3 6M2 21h18M7 6q-2-2 0-4m5 4q-2-2 0-4',
 moon:'M20 16A10 10 0 0 1 8 3a10 10 0 1 0 12 13zM17 3v6m-3-3h6',
 coin:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 5l5 7-5 7-5-7z',
 chest:'M3 10V7q0-3 4-3h10q4 0 4 3v3m-18 0h18v10H3zM7 4v16M17 4v16M11 10h2v4h-2z',
 bag:'M8 7 6 2l6 2 6-2-2 5M7 8h10q12 14-5 14T7 8zM12 11v7m3-6q-7-2-5 2t4 3',
 skull:'M7 17Q2 16 3 10a9 8 0 1 1 18 0q1 6-4 7v4H7zM7 11l3 1-2 2zm10 0-3 1 2 2zM10 21v-3m4 3v-3',
 knight:'M5 19Q5 13 12 10l-5 2-4-2 6-7 5 1 1-3q6 6 4 18H5zM3 22h18M10 7h1',
 map:'M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17m6-14v17',
 close:'M5 5l14 14M19 5 5 19',flask:'M9 3h6m-5 0v6L4 19q0 2 3 2h10q3 0 3-2L14 9V3M7 14h10',
 flame:'M12 22C4 22 1 14 7 8l1 5q5-6 3-11 15 12 5 19z',
 play:'M6 3l14 9-14 9z',home:'M2 11l10-9 10 9M5 9v12h14V9M10 21v-7h4v7',
 expand:'M3 9V3h6m6 0h6v6m0 6v6h-6M9 21H3v-6',
 log:'M5 4h14v17H5zM9 8h6m-6 4h6m-6 4h4'
}
const ic=(n,cl='')=>`<svg aria-hidden="true" class="ico ${cl}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${iconPaths[n]||iconPaths.star}"/></svg>`
const btn=(act,label,cl='',extra='')=>`<button class="${cl}" data-a="${act}" ${extra}>${label}</button>`
const round=(a,icon,label)=>btn(a,ic(icon),'circle',`title="${label}" aria-label="${label}"`)
const ornament=`<span class="orn"><i></i>✦<i></i></span>`
const fleur=`<svg class="fleur" viewBox="0 0 340 48" fill="none" stroke="currentColor" stroke-width="1.25"><g id="leftscroll"><path d="M2 31h115q30 0 34-10t-9-10c-16 0-8 16-1 10M41 28h52q21 0 31-7M105 36q44 0 51-14M157 25q-1 9-14 14"/><path fill="currentColor" d="M12 31l8-3 13 3-13 3zM90 28l21-7 20-2-17 5zM126 36l16 1-19 5z"/></g><use href="#leftscroll" transform="translate(340) scale(-1 1)"/><path d="M170 3l4 10 9 6-4 11-9 13-9-13-4-11 9-6zM170 9v27m-9-15h18"/><path fill="currentColor" d="M170 14l5 8-5 9-5-9z"/></svg>`
const pathHelp=[
 ['이번 턴의 에너지를 다음 턴 전체 피해와 방어도에 투자합니다.','사용인을 최대 5명까지 모아 인원에 비례하는 공격과 방어도를 펼칩니다.','상대가 공격을 예고할 때는 방어하고, 빈틈을 보이면 피해를 줍니다.','통찰을 모으고 체력을 걸어 세바스찬에게 큰 수를 맡깁니다.','표식을 쌓아 여러 번 공격한 뒤 남은 표식을 한꺼번에 지웁니다.','금화 30마다 배당과 공격이 강해집니다. 금화 150에서 최대치에 이릅니다.','처형 기준까지 체력을 낮추고 마무리합니다. 방어도를 무시합니다.'],
 ['비용이 0인 은수저를 만들어 추격을 앞당깁니다. 손패가 가득 차면 생성되지 않습니다.','직전 턴에 체력을 잃지 않으면 추가 효과를 얻습니다. 첫 턴부터 유효합니다.','마성을 최대 6까지 모은 뒤 공격과 방어 양쪽에 활용합니다.','적의 체력을 포식 기준까지 낮추면 처치와 함께 최대 체력이 1 증가합니다.','방어도를 쌓아 반격으로 바꾸거나, 반격 수치를 직접 공격에 사용합니다.','카드 비용으로 에너지를 남김없이 썼을 때 추가 피해를 줍니다.','세 번째 턴 안에 시엘의 명령을 완수하면 전투가 끝날 때까지 이행 카드가 강화됩니다.']]
let dailyDay=0
function today(){return Number(new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Seoul',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date()).replace(/\D/g,''))}
// 20.0 — 일일 도전은 이겼을 때 남은 체력도 점수가 된다(체력 1당 5점).
function score(){return G.steps*20+G.stats.elites*50+G.stats.kills*5+(G.screen==='victory'?500+(G.daily?G.hp*5:0):0)+0}
function blessingPage(){
 return `<section class="room single"><div class="eventbox"><div class="eventart art castpic" style="--x:100%;--y:100%"></div><article>${header('여왕의 친서','ROYAL WARRANT')}<p>${G.daily?'오늘의 조건 · '+dailyRules[G.dailyRule]:'런던으로 출발하기 전, 하나를 선택하십시오.'}</p>${blessings.map(([t,d],i)=>btn('bless',t+'<small>'+d+'</small>','option','data-i="'+i+'"')).join('')}</article></div></section>`
}
let asc=0,unlocks=read('asc3',[0,0])
const keyNames=['휴식','보석함','강적']
const keyBtn=k=>false&&!G.keys?.includes(k)?btn('key',ic('key')+' '+keyNames[k]+' 보상 포기 · 봉인 해제','quiet padded', 'data-i="'+k+'"'):''
const bossId=()=>G.boss??ARCS[Math.min(G.act,LAST-1)].kit
const ROMAN=['Ⅰ','Ⅱ','Ⅲ','Ⅳ','Ⅴ','Ⅵ','Ⅶ','Ⅷ'],ROMAN_EN=['I','II','III','IV','V','VI','VII','VIII']
const ruleOf=e=>G.b.boss!=null?bosses[G.b.boss].slice(1):eliteRules[e.rule]||habits[e.habit]
const PLAYER_BATTLE_ART=['player-ciel','player-sebastian']
// 1.66 — 장마다 갈아입는 옷(소유자 지시): 주인공 번호 → {장 번호(0부터): 그림}. 없는 장은 기본 옷이다. 일일 도전은 언제나 기본 옷.
const PLAYER_OUTFIT=[{4:'player-ciel-campania',5:'player-ciel-school'},{5:'player-sebastian-school'}]
function playerArt(h=G.hero){return (!G.dailyMap&&PLAYER_OUTFIT[h][Math.min(G.act,LAST-1)])||PLAYER_BATTLE_ART[h]}
const BOSS_BATTLE_ART=[
 'boss-grey','boss-undertaker','boss-agni','boss-agni','cast-blavat', // 2번 규칙은 게임에서 쓰지 않는다(그림만 채워 둔다). 4번은 8장 보스 블라바트 스카이.
 'boss-joker','boss-hilde','boss-grell','boss-undertaker-school','boss-real-ciel'
]
const rosterArt=(kind,id)=>kind+'-'+String(id).padStart(2,'0')
// The named cast shares a 600 × 760 canvas with the same floor and character scale.
const CAST_BATTLE_ART=new Set([
 ...PLAYER_BATTLE_ART,...PLAYER_OUTFIT.flatMap(o=>Object.values(o)),...BOSS_BATTLE_ART.filter(art=>/^(boss-|cast-)/.test(art)),
 // 1.61 — CAST_ART에는 일반 그림(foe-NN·elite-NN)을 빌려 쓰는 이름도 있으므로, 600×760 판으로 받은 그림만 고른다.
 ...Object.values(CAST_ART).filter(a=>/^(cast-|foe-[a-z])/.test(a)),'cast-snake','cast-sieglinde','summon-acrobat','foe-bizarre-student',
 ...[6,7,8,12,15,16,17,18].map(id=>rosterArt('elite',id))
])
// 18.5 — 일반 그림(여백 없이 잘린 foe-NN·elite-NN)은 인물 그림(600×760 공용 판)과 같은 축척으로 맞춘다.
// 값은 어른 남성의 키를 1로 본 몸 높이다. 여기에 없는 그림은 1로 본다. SPRITE_LIFT는 날아다니는 적을 바닥에서 띄우는 높이(자기 키의 %)다.
const SPRITE_FIT={"foe-00":0.6,"foe-01":0.78,"foe-02":0.82,"foe-03":0.8,"foe-04":0.42,"foe-05":0.85,"foe-06":0.97,"foe-07":0.38,"foe-08":0.87,"foe-09":0.97,"foe-10":0.55,"foe-11":0.78,"foe-12":0.42,"foe-13":0.8,"foe-14":0.4,"foe-15":0.9,"foe-16":0.97,"foe-17":0.6,"foe-18":0.83,"foe-19":0.97,"foe-20":0.55,"foe-22":0.5,"foe-25":0.85,"foe-26":0.9,"foe-28":0.92,"foe-29":0.85,"foe-30":0.38,"foe-31":0.85,"foe-32":0.4,"foe-33":0.85,"foe-34":0.95,"foe-35":0.75,"foe-36":1.15,"foe-37":0.82,"foe-38":0.9,"foe-39":0.85,"foe-40":0.42,"foe-41":0.9,"foe-42":0.4,"foe-43":0.85,"foe-44":0.92,"foe-45":1,"foe-46":1.15,"foe-47":0.85,"foe-48":1.05,"foe-49":0.8,"foe-50":0.55,"foe-51":0.81,"foe-52":0.45,"foe-54":0.85,"foe-55":1.05,"foe-56":0.92,"foe-57":0.85,"foe-58":0.82,"foe-59":0.85,"foe-60":0.55,"foe-62":0.5,"foe-63":0.8,"foe-64":0.95,"foe-65":1.05,"foe-66":0.8,"foe-67":0.95,"foe-68":0.81,"foe-70":0.58,"foe-71":0.78,"foe-72":0.55,"foe-75":1.05,"foe-76":0.8,"foe-78":0.9,"elite-00":0.75,"elite-03":0.85,"elite-05":0.9,"elite-10":1,"elite-11":1,"elite-14":0.92,"elite-19":1.0,"elite-20":0.92,"elite-22":1,"elite-23":1,"summon-shadow":0.81,"foe-27":1.0}
const SPRITE_LIFT={"foe-04":55,"foe-14":60,"foe-32":55,"foe-42":55,"foe-72":22}
// 인물 판에서 어른의 키는 판 높이의 0.86, 일반 그림은 그림이 판의 0.955를 채운다.
// 1.84 — 머리 크기 맞춤: 인물 판(600×760) 가운데 얼굴(눈에서 턱까지)이 주인공(약 31px)보다 큰 그림만 줄인다. 없는 그림은 1이다.
// 1.89 — 기준은 시엘의 머리(정수리~턱 84px, 둥근 얼굴)다. 세바스찬의 전투 그림은 머리가 78px에 얼굴이 좁아 작아 보여서 1.12배로 그리고, 머리가 82px 이하로 읽힌 어른 인물은 1.05배로 그린다.
const CAST_FIT={"boss-hilde":0.88,"cast-lau":0.94,"cast-masked-lady":0.95,"summon-acrobat":0.93,"player-sebastian":1.12,"player-sebastian-school":1.12,"boss-agni":1.05,"boss-undertaker":1.05,"boss-undertaker-school":1.05,"cast-anne":1.05,"cast-madam-red":1.05,"cast-snake":1.05,"cast-soma":1.05}
const spriteVars=art=>CAST_BATTLE_ART.has(art)?(CAST_FIT[art]?'--cs:'+CAST_FIT[art]+';':''):'--k:'+((SPRITE_FIT[art]??1)*.86/.955).toFixed(3)+';--lift:'+(SPRITE_LIFT[art]||0)+'%;'
// 타이틀과 설정에 현재 빌드를 표시합니다.
const BUILD='1.99',VERSION=BUILD // 1.95 — 화면에 보이는 판 번호는 빌드 번호 그대로다
const ART_VER='1.94'
function battleArtUrl(art){
 const path='art/'+art+'.webp'
 // 20.6 — 그림을 바꿨을 때 예전 캐시가 보이지 않도록 일반 그림에도 판 번호를 붙인다(그림을 바꾸면 ART_VER를 올린다).
 return path+'?v='+ART_VER
}
const ELITE_BATTLE_ART=new Map(sentinels.map(([name],i)=>[name,rosterArt('elite',i)]))
function enemyArt(e){
 const battle=G.b
 if(e.minion&&e.name==='곡예 단원')return 'summon-acrobat'
 if(e.minion&&e.name==='그림자 하수인')return 'summon-shadow'
 // 1.64 — 6장 보스가 부르는 비자르 돌은 전용 그림(학생 차림)을 쓴다.
 if(e.minion&&e.name==='비자르 돌')return 'foe-bizarre-student'
 if(e.partner&&CAST_ART[e.name])return CAST_ART[e.name]
 if(battle.boss!=null&&!e.minion)return BOSS_BATTLE_ART[battle.boss]
 const base=e.name.replace(/의 분신$/,'')
 if(CAST_ART[base])return CAST_ART[base]
 if(battle.kind==='elite'&&e.idx===0&&!e.minion){
  if(battle.duel&&e.name===bosses[7][0])return BOSS_BATTLE_ART[7]
  if(battle.duel&&e.name===bosses[3][0])return BOSS_BATTLE_ART[3]
  const eliteArt=ELITE_BATTLE_ART.get(e.name)
  if(eliteArt)return eliteArt
 }
 return rosterArt('foe',e.id)
}
const ORDER_CHIP=['공격 카드 3장 사용','스킬 카드 3장 사용','한 턴에 카드 3장 사용','방어도 12 이상 확보','에너지를 남기지 않기','공격과 스킬을 번갈아 3장','강화 카드 1장 사용','한 턴을 무피해로 끝내기']
// 17.5 — 전투 화면 안의 소지품 띠. 칸을 누르면 효과를 확인하고 바로 쓸 수 있다. 빈 칸도 보여서 몇 개까지 들 수 있는지 알 수 있다.
// 1.74 — 소지품 아이콘: 금테 메달 안의 선 그림(찻잔·보석·병·꽃·잉크병·열매·향수·작은 병) + 소지품마다 다른 색. 소지품을 새로 넣으면 POTION_ART에 [모양, 색]을 넣는다(없으면 병).
const POTION_GLYPH={cup:'<path d="M9 17h18v5a9 9 0 0 1-18 0z"/><path d="M27 19h2a3 3 0 0 1 0 6h-3"/><path d="M8 33h20"/><path class="w" d="M14 13c0-2 2-2 2-4M20 13c0-2 2-2 2-4"/>',
 gem:'<path d="M12 12h16l5 7-13 15L7 19z"/><path class="w" d="M7 19h26M15 12l-2 7 7 15 7-15-2-7"/>',
 bottle:'<path d="M16 6h8v6l5 8v11a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V20l5-8z"/><path class="w" d="M15 6h10M11 23h18"/>',
 flower:'<circle cx="20" cy="15" r="4"/><path d="M20 7a4 4 0 0 1 4 4M28 15a4 4 0 0 1-4 4M20 23a4 4 0 0 1-4-4M12 15a4 4 0 0 1 4-4"/><path class="w" d="M20 19v15M20 28c4 0 6-2 7-5M20 31c-4 0-6-2-7-4"/>',
 ink:'<path d="M12 18h16l3 4v9a3 3 0 0 1-3 3H12a3 3 0 0 1-3-3v-9z"/><path d="M15 13h10v5H15z"/><path class="w" d="M29 4L21 15M9 26h22"/>',
 berry:'<circle cx="15" cy="24" r="6"/><circle cx="26" cy="25" r="5"/><circle cx="21" cy="16" r="5"/><path class="w" d="M21 11c0-3 2-5 5-6M21 11c-3-2-6-2-8 0"/>',
 perfume:'<path d="M12 18h16v13a3 3 0 0 1-3 3H15a3 3 0 0 1-3-3z"/><path d="M17 12h6v6h-6z"/><path class="w" d="M23 14h5l3-3M31 14l3 1M31 9l3-2M12 24h16"/>',
 vial:'<path d="M16 6h8M17 6v9l-6 14a3 3 0 0 0 3 5h12a3 3 0 0 0 3-5l-6-14V6"/><path class="w" d="M13 25h14"/>',
 citrus:'<circle cx="20" cy="21" r="11"/><path class="w" d="M20 10v22M9 21h22M12 13l16 16M28 13L12 29"/><path class="w" d="M20 10c1-3 3-4 6-4"/>'}
const POTION_ART=[['cup','#c9744f'],['gem','#5f8fe0'],['bottle','#d9728e'],['flower','#e9e4d6'],['cup','#b98a5a'],['ink','#b3283a'],['bottle','#d9b25a'],['berry','#c93a5e'],['citrus','#e8d96a'],['cup','#6b4630'],['vial','#c9d3e6'],['cup','#e0a94a'],['bottle','#c98aa8'],['cup','#d98a4a'],['citrus','#9fbf5a'],['cup','#3a2a2e'],['cup','#c99a6a'],['vial','#4a4f9a'],['cup','#d6b981'],['vial','#7fd0b0'],['bottle','#f1ead6'],['flower','#f0e6b0'],['bottle','#d99a3a'],['cup','#b0703a'],['cup','#a8603a'],['flower','#3a1f2e'],['bottle','#b97a3a'],['perfume','#b39ae0'],['citrus','#e8c84a'],['gem','#e58fb0']]
function potionIcon(id){const [g,c]=POTION_ART[id]||['bottle','#d6b981'];return '<span class="pico" aria-hidden="true" style="--pc:'+c+'"><svg viewBox="0 0 40 40">'+(POTION_GLYPH[g]||POTION_GLYPH.bottle)+'</svg></span>'}
function belt(){
 const cap=potionCap()
 return '<div class="belt" aria-label="소지품"><small>소지품</small>'+Array.from({length:Math.max(cap,G.potions.length)},(_,i)=>G.potions[i]!=null?btn('item',potionIcon(G.potions[i])+'<span>'+potions[G.potions[i]][0]+'</span>','beltslot','data-i="'+i+'" title="'+potions[G.potions[i]][0]+' · '+potions[G.potions[i]][1]+'"'):'<i class="beltslot empty" aria-hidden="true"></i>').join('')+'</div>'
}
const pips=(n,max)=>'<i class="pips">'+Array.from({length:max},(_,i)=>'<i'+(i<n?' class="on"':'')+'></i>').join('')+'</i>'
// 1.73 — 적의 기믹 인포그래픽(오늘의 명령 창과 지도의 보스 안내 창이 함께 쓴다): 전투 흐름(턴 띠) → 규칙 → 특수 행동(조건을 채우면/못 채우면) → 파훼 → 체력 절반 아래 → 고유 기믹 → 공략.
// 턴 띠에 찍을 주기 기믹(보스 규칙 번호 → [이름, 그 턴에 일어나는지]). 주기가 있는 기믹을 새로 넣으면 여기에도 넣는다.
const FOE_BEATS={4:[['별의 축복',t=>t%3===0]],5:[['공격 강화',t=>t%3===0],['단원 호출',t=>t%4===0]],6:[['짙은 가스',t=>t>=4]],9:[['표식',t=>t%2===1&&t<=9],['수혈',t=>t%3===0]],1:[['얽힌 실',t=>t%2===0]]}
const TRIAL_KIND={heavy:['강타','큰 한 방을 칩니다'],multi:['연타','여러 번 때립니다'],curse:['저주 공격','공격하면서 방해 카드나 상태 이상을 줍니다'],armor:['방어 태세','공격하면서 방어도를 크게 얻습니다']}
// 1.74 — 아치 액자 초상: 그림의 빈 여백을 재서(작은 캔버스) 머리가 액자 위쪽에 오고 몸의 위쪽 절반쯤이 차도록 놓는다. 키가 작은 적은 전신이 들어온다.
function archFit(img){
 try{
  const w=60,hh=76,c=document.createElement('canvas');c.width=w;c.height=hh;const x=c.getContext('2d');x.drawImage(img,0,0,w,hh)
  const d=x.getImageData(0,0,w,hh).data;let top=hh,bot=0,l=w,r=0
  for(let y=0;y<hh;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>40){if(y<top)top=y;if(y>bot)bot=y;if(i<l)l=i;if(i>r)r=i}
  if(bot<=top)return
  const box=img.parentNode.clientHeight,fig=(bot-top+1)/hh,show=Math.min(fig,Math.max(.4,fig*.56)),H=(box-14)/show
  img.style.height=H+'px';img.style.top=(12-top/hh*H)+'px';img.style.left='50%';img.style.translate=(-(l+r+1)/2/w*100)+'% 0'
 }catch(_){}
}
function foeGuide({e=null,rule=null,boss=null,trial=-1,turn=0,hidden=false}){
 // 1.74 — 로맨스판타지풍(와인 벨벳): 아치 액자 초상 → '몇 턴 뒤에 특수 행동' 큰 숫자 → 마름모 턴 띠 → 이렇게 막습니다 → 규칙 → 체력 절반 아래 · 고유 기믹 → 공략. 상자 없이 덩굴 구분선으로 나눈다.
 const per=G.asc>=14?3:4,need=breakNeed(),isBoss=boss!=null,dv='<i class="rf-dv"></i>'
 const lab=(en,ko)=>'<div class="fg-lab"><span class="fg-en">'+en+'</span><span class="fg-ko">'+ko+'</span></div>'
 let h='<section class="fg fg3">'
 const hp=e?Math.max(0,Math.min(100,e.hp/e.max*100)):100
 h+='<div class="fg-por"><div class="fg-arch'+(e?'':' veil')+'">'+(e?'<img src="'+battleArtUrl(enemyArt(e))+'" alt="" onload="archFit(this)">':'<span>?</span>')+'</div><div class="fg-who"><span class="fg-en">'+(isBoss?'Boss':'Elite')+'</span><h3>'+(e?e.name:'이번 장의 보스')+'</h3>'
  +(e?'<div class="fg-life"><i style="width:'+hp+'%"></i></div><span class="fg-hpn">체력 '+e.hp+' / '+e.max+'</span>':'<span class="fg-hpn">이름과 모습은 보스 지점에 도착하면 드러납니다.</span>')+'</div></div>'
 if(trial>=0){
  const beats=isBoss&&FOE_BEATS[boss]||[],turns=Array.from({length:12},(_,i)=>i+1),isSp=t=>t>=2&&(t-2)%per===0
  let left=0;if(turn){let t=turn;while(!isSp(t))t++;left=t-turn}
  h+=dv+'<div class="fg-next">'+(turn?'<span class="fg-en">Special Action</span>'+(left?'<b class="fg-num">'+left+'</b><span class="fg-after">턴 뒤에 특수 행동이 옵니다</span>':'<b class="fg-num ko">이번 턴</b><span class="fg-after">특수 행동이 예고되어 있습니다</span>')
    :'<span class="fg-en">Special Action</span><b class="fg-num">'+per+'</b><span class="fg-after">턴마다 특수 행동이 옵니다 · 처음은 2턴</span>')+'<h4>'+trials[trial][0]+'</h4></div>'
   +'<div class="fg-rail">'+turns.map(t=>{const bs=beats.map((x,k)=>x[1](t)?k:-1).filter(k=>k>=0)
     return '<div class="fg-t'+(isSp(t)?' sp':'')+(t===turn?' now':turn&&t<turn?' past':'')+'"><i class="fg-node"></i><b>'+t+'</b><span class="fg-beats">'+bs.map(k=>'<i class="fg-dot b'+k+'"></i>').join('')+'</span></div>'}).join('')+'</div>'
   +'<div class="fg-key">'+(turn?'<span><i class="fg-node now"></i>지금</span>':'')+'<span><i class="fg-node sp"></i>특수 행동</span>'+beats.map((x,k)=>'<span><i class="fg-dot b'+k+'"></i>'+x[0]+'</span>').join('')+'</div>'
  const [name,goal,k]=trials[trial],kind=TRIAL_KIND[k]||['특수 행동','']
  h+=dv+lab('How to Answer','이렇게 막습니다')+'<div class="fg-cond"><span>그 턴에 '+goal+'</span></div>'
   +'<div class="fg-out ok"><i></i><b><small>채우면</small><span>약한 공격 한 번</span></b><span class="fg-sub">피해 '+(isBoss?10:7)+' 안팎</span></div>'
   +'<div class="fg-out no"><i></i><b><small>못 채우면</small><span>'+kind[0]+'</span></b><span class="fg-sub">'+kind[1]+'</span></div>'
   +'<div class="fg-pl">'+Array.from({length:need},(_,i)=>'<i class="'+(e&&(e.broke||0)>i?'on':'')+'"></i>').join('')+'<span>'+need+'번 채우면 파훼</span><b>기절 1 · 취약 2</b></div>'
   +(isBoss?'<p class="fg-more">'+(hidden?'보스마다 파훼할 때 추가 효과가 있습니다.':'파훼하면 추가로 '+breakBonusText[boss]+'.')+'</p>':'')
 }
 if(rule)h+=dv+lab('Standing Rule','항상 적용되는 규칙')+(rule[0]?'<h4>'+rule[0]+'</h4>':'')+'<p>'+rule[1]+'</p>'
 if(trial>=0){
  const pm=isBoss?phaseMoves[boss]:['격앙','힘 +1, 방어도 8.'],ex=isBoss&&BOSS_EXTRA[boss]
  const half='<div'+(e&&e.half?' class="done"':'')+'>'+lab('Below Half','체력 절반 아래')+'<h4>'+pm[0]+'</h4><p>'+(e&&e.half?'이미 일어났습니다. ':'체력이 절반 아래로 처음 내려가면 ')+pm[1]+(hexOn(isBoss?'bossNight':'eliteNight')?' 뽑을 더미에 악몽 1장이 섞입니다.':'')+'</p></div>'
  h+=dv+(ex?'<div class="fg-two">'+half+'<hr><div>'+lab('Signature','고유 기믹')+'<h4>'+ex[0]+'</h4><p>'+ex[1]+'</p></div></div>':half)
 }else if(isBoss&&BOSS_EXTRA[boss])h+=dv+lab('Signature','고유 기믹')+'<h4>'+BOSS_EXTRA[boss][0]+'</h4><p>'+BOSS_EXTRA[boss][1]+'</p>'
 const tip=isBoss?bossTips[boss]:e&&e.rule!=null?eliteTips[e.rule]:''
 if(tip)h+='<div class="fg-tip"><span class="fg-en">Counsel</span><span class="fg-ko">공략</span><p>'+tip+'</p></div>'
 return h+'</section>'
}
// 18.4 — 오늘의 명령 창: 명령(누가·무엇을·언제까지·보상), 적의 규칙, 특수 행동, 전투 자원을 칸으로 나눠 보인다.
function briefDialog(){
 const b=G.b,e=b.foes[0],r=ruleOf(e),t=trialId(e)
 const turnBased=b.order>=3&&b.order!==5,late=b.turn>3&&!b.fulfilled
 const prize=b.order===7?[['bolt','다음 턴 에너지 +1'],['layers','카드 1장 더 뽑기']]:G.hero?[['layers','카드 1장 뽑기']]:[['eye','통찰 +2'],['st_block','방어도 +7'],['bolt','에너지 +1']]
 const row=(icon,label,body)=>'<div class="bi-row">'+ic(icon)+'<span><em>'+label+'</em>'+body+'</span></div>'
 const tile=(icon,label,n,max)=>'<div class="bi-tile">'+ic(icon)+'<em>'+label+'</em><b>'+n+(max?'<small> / '+max+'</small>':'')+'</b>'+(max?'<i class="bi-bar"><i style="width:'+Math.min(100,n/max*100)+'%"></i></i>':'')+'</div>'
 // 1.74 — 명령서: 영문 소제목 · 시엘의 말 · 할 일 · 기한(마름모 3개) · 진행 · 보상. 상자 없이 가운데 정렬.
 let h='<section class="bi-card bi-order od'+(b.fulfilled?' done':late?' late':'')+'"><div class="od-top"><i class="ordface"></i><div><span class="fg-en">Today&#39;s Order</span><span class="fg-ko">'+cielName()+'의 명령</span></div><span class="od-state">'+(b.fulfilled?'달성':late?'기한 만료':'진행 중')+'</span></div>'
  +'<blockquote>'+(voice[b.order]||'')+'</blockquote><p class="od-goal"><span>3턴 안에 '+(ORDER_CHIP[b.order]||orders[b.order]||'명령 수행')+'</span></p>'
  +'<div class="od-rail">'+[1,2,3].map(n=>'<div class="'+(b.turn>n?'past':b.turn===n?'now':'')+'"><i></i><b>'+n+'턴</b></div>').join('')+'</div>'
  +(turnBased?'':'<div class="od-prog"><span>진행</span>'+[0,1,2].map(i=>'<i'+((b.count||0)>i?' class="on"':'')+'></i>').join('')+'<b>'+(b.count||0)+' / 3</b></div>')
  +'<div class="od-prize"><span class="fg-ko">달성 보상</span><div>'+prize.map(([i,v])=>'<span>'+ic(i)+v+'</span>').join('')+'</div></div></section>'
 if(G.hero===0&&b.turn===1&&!b.played)h+='<section class="bi-card"><h3>명령 바꾸기</h3><p class="bi-note">첫 카드를 내기 전까지 명령을 바꿀 수 있습니다.</p><div class="bi-orders">'+orders.map((o,j)=>j===6&&!G.deck.some(c=>c.up)?'':btn('order',voice[j]+'<small>'+o+'</small>',j===b.order?'option primary':'option','data-i="'+j+'"')).join('')+'</div></section>'
 h+='<i class="rf-dv"></i>'+foeGuide({e,rule:r,boss:b.boss,trial:t,turn:b.turn})
 const res=(icon,label,n,max)=>'<div class="rs-i">'+ic(icon)+'<span>'+label+'</span><b>'+n+(max?'<small> / '+max+'</small>':'')+'</b>'+(max?'<div class="rs-p">'+Array.from({length:max},(_,i)=>'<i'+(i<n?' class="on"':'')+'></i>').join('')+'</div>':'')+'</div>'
 h+='<i class="rf-dv"></i><section class="rs"><div class="fg-lab"><span class="fg-en">Resources</span><span class="fg-ko">전투 자원</span></div><div class="rs-g">'+(G.hero?'':res('eye','통찰',b.clue||0,9))+res('users','사용인',b.crew||0,5)+res('flame','마성',b.shade||0,6)+res('hourglass','다음 턴 전체 피해',b.delay||0)+res('st_block','다음 턴 방어도',b.reserve||0)+'</div></section>'
 return h+btn('links13',ic('book')+'계통 연계표','quiet padded')
}
// 18.8 — 적 정보 창: 그림과 등급·체력 막대, 다음 행동, 지금 걸린 상태(뜻 포함), 성향·규칙을 칸으로 나눠 보인다.
function enemyDialog(e){
 const b=G.b,it=intent(e),lead=e.idx===0&&!e.minion
 const rank=e.minion?'하수인':e.partner?'보스':b.finale&&lead?'???':b.boss!=null&&lead?'보스':b.kind==='elite'&&lead?'강적':'일반'
 const what={weak:'주인공에게 약화 '+it.n+'을 겁니다.',buff:'힘을 '+it.n+' 올립니다.',guard:'방어도 '+it.n+'을 얻습니다.',stun:'기절해서 행동하지 못합니다.',multi:it.n+' 피해로 '+it.t+'번 공격합니다.',curse:it.n+' 피해를 주고 취약 '+it.t+'를 겁니다.',armor:it.n+' 피해를 주고 방어도 '+it.t+'를 얻습니다.',heavy:it.n+' 피해의 강한 공격을 합니다.',hit:it.n+' 피해로 공격합니다.'}[it.k]||''
 const list=[['block','방어도','blue'],['strength','힘',''],['weak','약화','red'],['vul','취약','red'],['mark','표식','blue'],['bleed','출혈','red'],['counter','반격','blue'],['stun','기절','red'],['dex','품위','blue'],['ward','가호','blue']].filter(([k])=>e[k]>0)
 const trait=e.trait?{summon:'소환',split:'분열',pollute:'오염'}[e.trait]:'',rule=ruleOf(e)
 // 20.2 — 유리 대신 불투명한 '조사 서류' 모양: 초상 액자 + 체력 계기, 다음 행동 띠, 상태 칸(2열), 성향·규칙 칸.
 const pct=Math.max(0,Math.round(e.hp/e.max*100))
 return '<div class="ei ei20"><div class="ei-top"><div class="ei-pic"><img style="--tone:'+(e.street?0:[0,38,-42][e.mode||0])+'deg" src="'+battleArtUrl(enemyArt(e))+'" alt=""><span class="ei-rank r-'+(rank==='보스'?'boss':rank==='강적'?'elite':'norm')+'">'+rank+'</span></div><div class="ei-main">'
  +'<div class="ei-hp"><em>'+ic('heart')+'체력</em><b>'+e.hp+'<small> / '+e.max+'</small></b><span class="ei-pct">'+pct+'%</span><i class="ei-bar"><i style="width:'+pct+'%"></i></i></div>'
  +'<div class="ei-next'+(it.total?' atk':'')+'"><em>'+ic('clock')+'다음 행동</em><strong>'+intentText(e)+'</strong><span>'+what+'</span>'+(it.total?'<b class="ei-dmg">'+ic('swords')+'합계 피해 '+it.total+'</b>':'')+'</div></div></div>'
  +'<section class="ei-sec"><h3>'+ic('layers')+'지금 걸린 상태</h3>'+(list.length?'<div class="ei-grid">'+list.map(([k,v,c])=>'<div class="ei-st '+c+'"><i class="ei-ico">'+ic('st_'+k)+'</i><b>'+v+'</b><strong>'+e[k]+'</strong><span>'+(TERMS[v]||'')+'</span></div>').join('')+'</div>':'<p class="ei-none">걸린 상태가 없습니다.</p>')+'</section>'
  +(trait?'<section class="ei-sec ei-note"><h3>'+ic('st_trait')+'성향 · '+trait+'</h3><p>'+(TERMS[trait]||'')+'</p></section>':'')
  +(rule?'<section class="ei-sec ei-note warn"><h3>'+ic('alert')+'규칙 · '+rule[0]+'</h3><p>'+rule[1]+'</p></section>':'')
  +(b.boss!=null&&lead&&BOSS_EXTRA[b.boss]?'<section class="ei-sec ei-note warn"><h3>'+ic('flame')+'고유 기믹 · '+BOSS_EXTRA[b.boss][0]+'</h3><p>'+BOSS_EXTRA[b.boss][1]+'</p></section>':'')
  +(lead&&trialId(e)>=0?btn('brief',ic('skull')+'특수 행동과 공략 보기','primary padded'):'')+'</div>'
}
// 18.9 — 유물 조합 창: 맨 위 요약, 묶음마다 아이콘·이름·상태·두 칸(가진 유물 그림)·효과·가진 유물, 후보 유물 목록은 접어 둔다.
const SUITE_ICON=['cup','clock','mail','rose','crown','knight','skull']
function setsDialog(){
 const rows=suites.map(([name,,effect],j)=>{const own=suiteItems[j].filter(has);return {j,name,effect,own,n:own.length,on:own.length>=2}})
 const on=rows.filter(r=>r.on).length,near=rows.filter(r=>r.n===1).length
 const order=rows.slice().sort((a,b)=>(b.on-a.on)||(b.n-a.n)||(a.j-b.j))
 return '<div class="sx"><div class="sx-sum"><div class="on"><b>'+on+'</b><em>발동 중</em></div><div><b>'+near+'</b><em>1개 더 모으면 발동</em></div><div><b>'+(rows.length-on-near)+'</b><em>아직 없음</em></div></div>'
  +'<p class="sx-note">같은 묶음의 서로 다른 유물 2개를 가지면 그 묶음의 효과가 켜집니다.</p>'
  +order.map(r=>'<section class="sx-card '+(r.on?'on':r.n?'near':'off')+'"><div class="sx-head">'+ic(SUITE_ICON[r.j]||'star')+'<h3>'+r.name+'</h3><span class="sx-state">'+(r.on?'발동 중':r.n?'1개 더 필요':'유물 없음')+'</span></div>'
   +'<div class="sx-body"><div class="sx-slots">'+[0,1].map(k=>r.own[k]!=null?'<i class="sx-slot full" title="'+relics[r.own[k]][0]+'">'+relicIcon(r.own[k])+'</i>':'<i class="sx-slot"></i>').join('<i class="sx-plus">+</i>')+'<i class="sx-eq">→</i></div>'
   +'<div class="sx-effect"><em>조합 효과</em><strong>'+r.effect+'</strong></div></div>'
   +(r.n?'<div class="sx-own"><em>가진 유물</em>'+r.own.map(id=>'<span>'+relics[id][0]+'</span>').join('')+'</div>':'')
   +'<details class="sx-all"><summary>이 묶음의 유물 '+suiteItems[r.j].length+'개 보기</summary><div>'+suiteItems[r.j].map(id=>'<span'+(has(id)?' class="have"':'')+'>'+relics[id][0]+'</span>').join('')+'</div></details></section>').join('')
  +btn('bag',ic('bag')+'소지품과 유물로','quiet padded')+'</div>'
}
function brief(){
 const b=G.b,rule=ruleOf(b.foes[0])
 let stat=[trialText(b.foes[0]),b.boss===3?'태엽 '+b.tally%10+'/10':'',b.boss===6?'가스 '+gasFrom()+'장째부터':'',b.boss===8?'벌점 '+Math.min(5,b.played)+'/5':'',b.boss===9?'명령 '+Math.min(12,b.foes[0].ordHit||0)+'/12 · 통찰 '+(b.foes[0].clue||0)+' · 사용인 '+(b.foes[0].crew||0)+(b.turn%3===0?' · 이번 턴 수혈':''):'',b.boss===0&&b.attacks>=3?'빈틈 +5':'',b.boss===0?b.lastType:'',b.foes[0].broke?'파훼 '+b.foes[0].broke+'/'+breakNeed():''].filter(Boolean).join(' · ')
 // 17.5 — 명령은 시엘의 얼굴이 붙은 말풍선으로 따로 보인다: 누가 내린 명령인지, 무엇을 해야 하는지, 진행, 보상. 적의 규칙과 전투 상태는 그 아래 줄이다.
 const goal=ORDER_CHIP[b.order]||'명령',state=b.fulfilled?'달성':b.turn>3?'기한 만료':b.order>=3&&b.order!==5?'진행 중':(b.count||0)+' / 3'
 const prize=b.order===7?'다음 턴 에너지 +1, 카드 1장 더 뽑기':G.hero?'카드 1장 뽑기':'통찰 +2, 방어도 +7, 에너지 +1'
 const fresh=!b.briefSeen;b.briefSeen=1
 return btn('brief','<span><i class="ordline'+(b.fulfilled?' done':b.turn>3?' late':'')+(fresh?' fresh':'')+'"><i class="ordface"></i><i class="ordbubble"><span class="ow">'+cielName()+'의 명령'+'</span><span class="oq">'+(voice[b.order]||'')+'</span><span class="og">3턴 안에 '+goal+'</span><span class="os">'+(b.fulfilled?'달성 · 보상을 받았습니다':b.turn>3?'기한 만료':'진행 '+state+' · 보상 '+prize)+'</span></i></i>'+(rule?'<i class="ruleline">적의 규칙 · '+rule[0]+'</i>':'')+(stat?'<i class="statline">'+stat+'</i>':'')+'</span>','brief')
}
let view='title',hero=0,difficulty=0,selected=-1,libraryHero=0,libraryType='전체',libraryPlus=false,modal='',locked=false,drag=null,ignoreClick=0,details=null
let records=read('records',[]),saved=read('run',null)
const app=$('#app'),ov=$('#overlay')
const langBar=()=>typeof I18N==='undefined'?'':`<div class="langsw" data-noi18n>${Object.entries(I18N.LANGS).map(([k,n])=>`<button type="button" data-a="lang" data-k="${k}" class="${I18N.lang===k?'on':''}">${n}</button>`).join('')}</div>`
const toolsBar=()=>`<div class="tools">${view==='title'?langBar():''}${round('sound',prefs.mute?'mute':'audio',prefs.mute?'소리 켜기':'소리 끄기')}${round('help','question','게임 방법')}${round('settings','gear','설정')}</div>`
function title(){
 // 15.0 — 타이틀 정리: 장식을 줄이고, 시작 버튼 하나만 크게, 나머지는 작은 유리 타일로 묶는다.
 const tile=(a,icon,label)=>btn(a,ic(icon)+'<span>'+label+'</span>','titletile')
 return `<section class="titlepage t15">${toolsBar()}<div class="brand"><div class="titlemark wd16"><h1>Phantomhive</h1><div class="wd-pre"><i></i><span>Grand Order</span><i></i></div><div class="wd-ko">팬텀하이브: 그랜드 오더</div><div class="wd-sub"><b></b><span>흑집사 비공식 팬게임</span><b></b></div></div>
 <nav class="mainmenu">${saved?btn('resume',`${ic('play')}<span>이어하기<small>${HERO[saved.hero].short} · ${Math.min(LAST,saved.act+1)}장</small></span>`,'mainbtn primary'):''}
 ${btn('new',`${ic('swords')}<span>새 게임</span>`,'mainbtn '+(saved?'':'primary'))}
 <div class="titletiles">${tile('daily','clock','일일 도전')}${tile('legacy','crown','유산')}${tile('catalog','deck','카드 도감')}${tile('records','log','플레이 기록')}</div></nav>
 </div><footer><span>비공식 팬게임</span><span>VER. ${VERSION}</span></footer></section>`
}
function header(name,en){return `<header class="heading"><small>${en}</small><h2>${name}</h2>${ornament}</header>`}
function choose(){
 let h=HERO[hero]
 return `<section class="choose page">${round('title','home','타이틀로')}${header('주인공 선택','SELECT YOUR CHARACTER')}
 <div class="choosebody"><div class="heropicks">${HERO.map((ch,i)=>btn('hero',`<div class="arc"></div><img alt="${ch.name}" src="art/h${i}.webp"><span>${ch.short}</span>`,'portrait '+(hero===i?'chosen':'')+' hero'+i,`data-i="${i}"`)).join('')}</div>
 <div class="profile p19"><header class="pf-head"><small class="eng">${h.en}</small><h2>${h.name}</h2></header>
 <div class="pf-stats"><div class="pf-stat"><em>${ic('heart')}체력</em><b>${h.hp+(difficulty<0?14:0)}</b></div><div class="pf-stat wide"><em>${ic('star')}핵심 능력</em><div class="pf-chips">${h.theme.split(' · ').map(t=>'<span>'+t+'</span>').join('')}</div></div></div>
 <p class="pf-bio">${h.bio}</p>
 <div class="pf-relic"><em>시작 유물</em><div>${relicIcon(hero)}<div><b>${relics[hero][0]}</b><p>${relics[hero][1]}</p></div></div></div>
 <div class="pf-prep">${btn('starter',ic('deck')+'<span><em>시작 덱</em><b>10장 보기</b></span>','pf-tile')}${btn('legacy',ic('crown')+'<span><em>유산</em><b>인장 '+legacy.seals[hero]+'</b></span>','pf-tile')}${btn('seedSet',ic('key')+'<span><em>시드</em><b>'+(customSeed||'무작위')+'</b></span>','pf-tile')}${btn('custom',ic('gear')+'<span><em>커스텀 모드</em><b>'+(customMods.length?customMods.length+'개 적용':'사용 안 함')+'</b></span>','pf-tile')}</div>${legacy.keep[hero]?.length?'<div class="keepnote">유품 · '+legacy.keep[hero].map(c=>spec(c).name+(c.up?'+':'')).join(', ')+'</div>':''}
 <div class="pf-diff"><em>난이도</em><div class="tabs difficulty">${['이야기','일반','악몽'].map((s,i)=>btn('diff',s,i-1===difficulty?'on':'',`data-i="${i-1}"`)).join('')}</div>
 <div class="difftext">${['체력 +14, 힘 +1, 적 체력 12% 감소','적 체력 20% 증가 · 장 사이 잃은 체력의 45% 회복 · 3장부터 보스와 강적의 체력 15% 증가 · 4장부터 적의 체력 10% 증가와 힘 +1(7장부터 +2)','일반의 강화에 더해 적의 힘 +1(3장부터 +2), 체력 32% 증가 · 장 사이 회복 없음 · 적 성향과 방해 카드가 한 장 일찍 등장'][difficulty+1]}</div>
 ${difficulty===0?btn('asc',ic('flame')+'<span><em>승천</em><b>'+asc+' / 20</b></span><i>'+(unlocks[hero]?'단계 선택 〉':'일반 승리 시 해금')+'</i>','pf-tile ascend'):''}</div>
 ${btn('begin','계약 시작','primary wide')}</div></div></section>`
}
let autoMode='',autoTimer,autoBusy=false,autoStyle=read('autoStyle',0),autoPace=read('autoPace',1)
const strategies=['균형','공격','방어']
function deckDecision(){
 // 15.1 — 전투 오토: 전투가 아닌 화면에서는 오토가 기다리고, 선택은 모두 플레이어가 한다.
 if(autoMode!=='battle'||!G||view!=='game')return false
 return G.screen!=='combat'
}
function autoButton(){
 return btn('auto',deckDecision()?'Ⅱ 전투 오토':autoMode?'Ⅱ 정지':'▷ 오토','autobtn '+(autoMode?'running':''),'aria-label="'+(autoMode?'오토 정지':'오토 플레이')+'"')
}
function autoOptions(){
 const tabs=(a,list,idx)=>'<div class="tabs">'+list.map((v,i)=>btn(a,v,i===idx?'on':'','data-i="'+i+'"')).join('')+'</div>'
 dialog('auto','오토 플레이','<div class="autopanel"><p>오토는 전투만 대신 진행합니다. 지도 이동, 카드 보상, 상점, 사건, 휴식은 직접 고릅니다.</p><h3>전투 방침</h3>'+tabs('aiStyle',strategies,autoStyle)+'<p>'+['공격과 방어를 고르게 섞어 카드를 냅니다.','방어보다 적을 빨리 쓰러뜨리는 쪽을 먼저 고릅니다.','받을 피해를 막는 방어도를 먼저 쌓습니다.'][autoStyle]+'</p><h3>진행 속도</h3>'+tabs('aiSpeed',['보통','빠르게','초고속'],autoPace)+btn('aiBattle','전투 오토 <small>끌 때까지 전투마다 자동으로 진행합니다.</small>','option primary')+(G.screen==='combat'?btn('aiFight','이번 전투만 <small>지금 전투가 끝나면 꺼집니다.</small>','option'):'')+'<p>오토가 켜져 있어도 카드를 직접 누르면 오토가 꺼집니다. 오토를 쓴 판은 수동 통계에서 빠집니다.</p></div>')
}
function stopAuto(refresh=true){
 clearTimeout(autoTimer);autoMode=''
 const b=$('.autobtn');if(b)b.outerHTML=autoButton()
 if(refresh&&G&&view==='game'&&!locked&&['reward','shop','event','rest','upgrade','remove'].includes(G.screen))render(false)
}
function tickAuto(){
 clearTimeout(autoTimer)
 if(!autoMode)return
 if(locked||modal||document.hidden){autoTimer=setTimeout(tickAuto,200);return}
 if(!G||view!=='game'||['victory','defeat'].includes(G.screen)||autoMode==='fight'&&G.screen!=='combat'||autoMode!=='fight'&&autoMode!=='battle'){stopAuto();return}
 if(deckDecision()){autoTimer=setTimeout(tickAuto,250);return}
 autoBusy=true
 try{
 const move=nextAuto(autoStyle)
 if(!move){stopAuto();return}
 G.assisted=true
 const [a,i,k]=move
 if(a==='use'){selected=i;arrange=[];play(k,true)}
 else if(a==='skipStory')nextStory(true)
 else if(a==='alter'){details=i;act('confirmModify')}
 else act(...move)
 }catch(err){stopAuto();console.error(err);toast('오토가 멈췄습니다. 직접 조작할 수 있습니다.')}
 finally{autoBusy=false}
 if(autoMode)autoTimer=setTimeout(tickAuto,[1200,550,140][autoPace])
}

function hud(){
 const h=HERO[G.hero],b=G.b
 return `<div class="hud"><div class="vitals"><strong>${heroLabel()}</strong><span class="life">${ic('heart')}${G.hp}<small> / ${G.max}</small></span><span class="money">${ic('coin')}${G.money}</span></div>
 <div class="location">${G.dailyMap?'<span>일일 도전</span> 뒤섞인 사건':`<span>${ROMAN[arcNow()]}장</span> ${actTitle(arcNow())}`} <small>${G.floor+1} / ${G.map.length}</small><i class="actbar"><b style="width:${Math.max(0,(G.floor+1)/G.map.length*100)}%"></b></i></div>
 <div class="hudtools">${G.screen==="blessing"?"":autoButton()}${btn('bag',ic('flask')+G.potions.length,'hudbtn','aria-label="소지품"')}${btn('deck',ic('deck')+G.deck.length,'hudbtn','aria-label="보유 덱"')}${G.screen!=='map'?round('maplook','map','지도 보기'):''}${G.screen!=='combat'?round('help','question','게임 방법'):''}${round('settings','gear','설정')}</div></div>
 ${G.relics.length?`<div class="relicbar rb20 ${prefs.relicShut?'shut':''}">${btn('relicToggle',ic('gem')+'<b>유물 '+G.relics.length+'</b><i class="rb-arrow"></i>','relictoggle',`aria-expanded="${!prefs.relicShut}" aria-label="유물 ${G.relics.length}개 ${prefs.relicShut?'펼치기':'접기'}"`)}${prefs.relicShut?'':G.relics.map((r,i)=>btn('relic',relicIcon(r),'relicmini',`data-i="${r}" title="${relics[r][0]}" aria-label="${relics[r][0]}"`)).join('')}</div>`:''}`
}
function mapBoard(look=false){
 const rows=G.map;let links='',nodes=''
 let vertical=matchMedia('(aspect-ratio < 1/1)').matches
 let pos=n=>vertical?[3+n.p*94,6+n.y*87/(rows.length-1)]:[5.5+n.y*89/(rows.length-1),8+n.p*84]
 for(const row of rows)for(let n of row){
  const [x,y]=pos(n),done=G.path[n.y]===n.x,ok=!look&&accessible(n),here=done&&n.y===G.floor
  for(let i of n.next){
    let [x2,y2]=pos(rows[n.y+1][i]),path=done&&G.path[n.y+1]===i
    links+=`<path class="${path?'traced':here?'nextline':''}" d="M${x*10} ${y*4}L${x2*10} ${y2*4}"/>`
  }
  nodes+=btn('node',`${ic(NODES[n.type][1])}<span>${n.sign==="red"?"◆ ":n.sign==="blue"?"✦ ":n.blaze?"🜂 ":""}${NODES[n.type][0]}</span>`,`node ${n.type} ${n.blaze?'blaze':''} ${n.sign?"sign-"+n.sign:""} ${ok?'active':''} ${done?'done':''} ${here?'here':''} ${n.y<=G.floor&&!done?'missed':''}`,`data-i="${n.x}" data-y="${n.y}" ${riskOf(n)?`data-risk="${'●'.repeat(riskOf(n))}"`:''} style="left:${x}%;top:${y}%" aria-label="${n.y+1}번째 지점 ${NODES[n.type][0]} ${n.sign==="red"?"현상금":n.sign==="blue"?"안식":""}" ${ok?'':'disabled'}`)
 }
 return `<div class="mapscroll"><div class="board ${rows.length>10?"extended":""}"><svg viewBox="0 0 1000 400" preserveAspectRatio="none">${links}</svg>${nodes}</div></div>`
}
// 9.0(14.1) — 위험도 표시와 경로 예측
function riskOf(n){const base={fight:1,elite:2,boss:3}[n.type]||0;return base?Math.min(4,base+(n.sign==='red'||n.blaze?1:0)):0}
function routeForecast(){
 const rows=G.map,starts=rows[G.floor+1]?.filter(accessible)||[]
 return starts.map(s=>{const seen=new Set,q=[s],count={elite:0,rest:0,shop:0,event:0,fight:0};let risk=0
  while(q.length){const n=q.shift(),k=n.y+':'+n.x;if(seen.has(k))continue;seen.add(k);if(count[n.type]!=null)count[n.type]++;risk=Math.max(risk,riskOf(n));for(const x of n.next)if(rows[n.y+1])q.push(rows[n.y+1][x])}
  return {s,count}})
}
function mapPage(){
 return `<section class="maparea"><div class="mapname">${G.dailyMap?`<small class="eng">DAILY CASE　·　${G.daily}</small><h2 class="acttitle"><i>일일 도전</i> 뒤섞인 사건: <span>난이도 ${G.dailyArc+1}단계</span></h2><small class="actsub">모든 장의 적이 섞여 나옵니다</small>`:`<small class="eng">ACT ${ROMAN_EN[G.act]}　·　${ACTS[G.act][1]}</small><h2 class="acttitle"><i>${G.act+1}장</i> ${ACT_TITLE[G.act][0]}: <span>${ACT_TITLE[G.act][1]}</span></h2><small class="actsub">${ACT_TITLE[G.act][2]}</small>`}${G.follow!=null?'<small class="caselead">다음 사건 · '+EVENTS[G.follow][0]+'</small>':''}</div>${mapBoard()}<div class="legend">${btn('road','◆ 갈림길','linkbtn roadlink')} ${btn('blazeInfo','🜂 불꽃 강적','linkbtn')} ${btn('routes','◎ 경로 예측','linkbtn')} <em></em> ${btn('bossGuide',ic('crown')+' 보스 〉','linkbtn')}</div></section>`
}
function illustration(c){
 // 1.61 — 방해 카드 열한 장은 전용 시트(art/hex.webp, 4×4칸)를 쓴다: 0~7 장별 방해 카드, 8 의심, 9 족쇄, 10 악몽.
 if(c.id>=DOUBT)return ['hex',c.id>=HEX0?c.id-HEX0:8+c.id-DOUBT]
 if(c.id>=68)return ['folio'+Math.floor((c.id-68)/64),(c.id-68)%64]
 const i=c.id
 if(i<4)return ['cards',spec(c).art]
 if(i<20)return ['cielA',i-4]
 if(i<34)return ['cielB',i-20]
 if(i<38)return ['cards',[9,10,8,14][i-34]]
 if(i<53)return ['sebA',[0,1,2,3,4,5,6,8,9,10,11,12,13,14,15][i-38]]
 return ['sebB',i-53]
}
function card(c,a='',i=0,cl='',disabled=false){
 const [sheet,tile]=illustration(c),grid=sheet==='hex'?4:c.id>=68?8:4,d=spec(c),sel=selected===i&&a==='hand',cnt=G?.b?.hand.length||1,rot=(i-(cnt-1)/2)*Math.min(3.1,17/cnt)
 const dl=desc(c).length;return `<button class="card h${d.hero} r${d.rarity} ${dl>72?"d3":dl>52?"d2":dl>32?"d1":"d0"} ${sel?'selected':''} ${cl} ${c.up?'plus':''} ${d.draft?'draft':''} ${d.type==='저주'?'curse':d.type==='상태'?'hexed':''}" ${a?`data-a="${a}" data-i="${i}"`:'tabindex="-1"'} style="--sheet:url(art/${sheet}.webp?v=${ART_VER});--size:${grid*100}%;--x:${(tile%grid)*100/(grid-1)}%;--y:${Math.floor(tile/grid)*100/(grid-1)}%;--rot:${rot}deg;--lift:${Math.abs(rot)**1.5*.69}px;--delay:${i*33}ms" ${disabled?'disabled':''}><span class="cost">${d.fx[0][0]==="allIn"?"X":cost(c)>=90?"×":cost(c)}</span><span class="cardname ${d.name.length>=8?"narrow":""}">${d.name}${c.up?'+':''}</span><span class="art"></span><span class="ctype">${c.seized?'압수 예정':c.held?'보존':c.temporary?'복제 · 소멸':d.path?d.path+' · '+d.type:d.type}</span>${resoBadge(c,a)}<span class="desc full">${desc(c)}</span><span class="desc dsum">${descShort(c)}</span><span class="rar">${['◆','◆','◆ ◆','◆ ◆ ◆'][d.rarity]}</span></button>`
}
// 7.0(14.1) — 보상·상점 카드에 지금 덱의 공명 진행도를 미리 보여 준다.
function resoBadge(c,a){
 if(!G||!['take','takeCard','buy'].includes(a))return ''
 const d=spec(c),k=paths[G.hero].indexOf(d.path);if(k<0)return ''
 const n=G.deck.reduce((s,x)=>s+(spec(x).path===d.path?(spec(x).fx.some(([q])=>q==='attune')?2:1):0),0),add=d.fx.some(([q])=>q==='attune')?2:1,next=n+add
 const [lo,hi]=resoNeed()
 return `<span class="resobadge ${next>=lo&&n<lo||next>=hi&&n<hi?'up':''}">공명 ${next}/${next>=lo?hi:lo}${next>=hi?' Ⅱ':next>=lo?' Ⅰ':''}</span>`
}
// Measure translated text only when the hand, viewport or typeface changes.
// Keep the complete text in the selection panel, even on very small cards.
let handFrame=0
function fitHandText(){
 if(handFrame||!$('.hand'))return
 handFrame=requestAnimationFrame(()=>{
  handFrame=0
  const hand=$$('.hand .card')
  for(const el of hand){
   el.removeAttribute('data-compact')
   el.querySelector('.compact-effect')?.remove()
  }
  const changes=[]
  for(const el of hand){
   const full=el.querySelector('.full'),brief=el.querySelector('.dsum')
   const text=full.clientHeight?full:brief
   if(!text.clientHeight)continue
   if(text.scrollHeight<=text.clientHeight+1&&text.scrollWidth<=text.clientWidth+1&&
      text.offsetTop+text.clientHeight<=el.clientHeight-2)continue
   const card=G?.b?.hand[+el.dataset.i]
   if(!card)continue
   const effects=spec(card).fx,points=card.up?2:1
   const label=document.createElement('span')
   label.className='desc compact-effect'
   label.setAttribute('data-noi18n','')
   // These two effects fit in three lines without dropping the spending cap.
   if(effects.length===2&&effects[0][0]==='hit'&&effects[1][0]==='fin'&&el.clientWidth>=60){
    const hit=effects[0][points],bonus=effects[1][points]
    label.textContent=localized('피해 '+hit+'\n+'+bonus+'×통찰\n최대 3개',hit+' DMG\n+'+bonus+'/Insight\nMax 3','ダメージ'+hit+'\n+'+bonus+'×洞察\n最大3')
    label.classList.add('formula')
   }else{
    const lead=brief.textContent.split(' · ')[0].trim()
    const title=localized('효과 보기','Details','効果詳細')
    label.textContent=lead+'\n'+title
   }
   changes.push({el,label})
  }
  for(const {el,label} of changes){
   el.setAttribute('data-compact','')
   el.insertBefore(label,el.querySelector('.rar'))
  }
  const cramped=changes.filter(({el,label})=>label.scrollWidth>label.clientWidth+1||
   label.offsetTop+label.offsetHeight>el.clientHeight-3)
  for(const {label} of cramped){
   label.classList.remove('formula')
   label.textContent=localized('효과 보기','Details','効果詳細')
  }
 })
}
function cardGrid(cards,a='inspect',test=()=>false){return `<div class="cardgrid">${cards.map((c,i)=>card(c,a,i,'',test(c))).join('')}</div>`}
// 1.93 — 시트에 칸이 없는 유물은 낱장 그림을 쓴다(RELIC_FILE: 유물 번호 → 파일).
const RELIC_FILE={[SNAKE]:'relic-snake',[ABACUS]:'relic-abacus'}
function relicIcon(i){if(RELIC_FILE[i])return `<span aria-hidden="true" class="jewel" style="background-image:url(art/${RELIC_FILE[i]}.webp?v=${ART_VER});background-size:cover;background-position:center"></span>`;const k=relicArt[i]??i;return `<span aria-hidden="true" class="jewel ${k!==i?'draft':''}" style="background-image:url(art/folio${5+Math.floor(k/64)}.webp);background-position:${k%8*100/7}% ${Math.floor(k%64/8)*100/7}%"></span>`}
function relicRow(i){return `<div class="relicrow">${relicIcon(i)}<div><b>${relics[i][0]}</b><p>${relics[i][1]}</p></div></div>`}
function story(){
 const s=storyLines()[G.line],cue=(s[2]||'').split(' ').filter(Boolean),who=s[0]==='시엘'?cielName():s[0],h=s[0]==='시엘'||s[0]==='시엘?'||s[0]==='시엘 팬텀하이브'?0:s[0]==='세바스찬'||s[0]==='세바스찬 미카엘리스'?1:-1
 const esc=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;')
 // 16.1 — 시엘·세바스찬이 아닌 인물은 초상 없이 이름판만 보인다.
 if(cue.length&&storyCueAt!==G.line){storyCueAt=G.line;setTimeout(()=>storyCue(cue),40)}
 return `<section class="story ${cue.map(c=>'fx-'+c).join(' ')}"><i class="stfx" aria-hidden="true"></i><i class="stflash" aria-hidden="true"></i><div class="chapter">${finished()?'EPILOGUE':`ACT ${ROMAN_EN[G.act]}`}<h2 class="acttitle">${finished()?'에필로그':`<i>${G.act+1}장</i> ${ACT_TITLE[G.act][0]}: <span>${ACT_TITLE[G.act][1]}</span>`}</h2>${finished()?'':`<small class="actsub">${ACT_TITLE[G.act][2]}</small>`}</div><div class="storyduo" aria-hidden="true"><img src="art/h0.webp" class="sd sd0 ${h===0?'on':'off'}" alt=""><img src="art/h1.webp" class="sd sd1 ${h===1?'on':'off'}" alt=""></div><div class="skip">${btn('skip','건너뛰기','linkbtn')}</div>
 ${btn('line',`<strong>${esc(who)}</strong><p>${esc(s[1])}</p><span class="next">◆</span>`,'speech'+(h<0?' other':''))}</section>`
}
const tag=(txt,cls='',label='')=>`<span class="tag ${cls}"${label?' title="'+label+'" aria-label="'+label+'"':''}>${txt}</span>`
function marks(e,player=false){
 return [['block','방어','blue'],['strength','힘',''],['weak','약화','red'],['vul','취약','red'],['mark','표식','blue'],['bleed','출혈','red'],['counter','반격','blue'],['stun','기절','red'],['dex','품위','blue'],['ward','가호','blue']].filter(([k])=>e[k]>0).map(([k,v,c])=>tag(ic('st_'+k)+'<span class="sn">'+v+'</span><b>'+e[k]+'</b>',c+' st',v)).join('')+(e.trait?tag(ic('st_trait')+'<span class="sn">'+{summon:'소환',split:'분열',pollute:'오염'}[e.trait]+'</span>','purple st'):'')+(player?Object.keys(e.pow).map(k=>tag(ic('st_power')+'<span class="sn">'+(CARD.find(c=>c.fx[0][0]===k)?.name||'파워')+'</span>','purple st')).join(''):'')
}
function intentText(e){
 const {k,n,t,total}=intent(e)
 let label=({weak:'약화 '+n+(hexOn('doubt')?' · 의심':''),buff:'힘 +'+n,guard:'방어도 '+n,stun:'기절',multi:`${n} × ${t}`,curse:`${n} · 취약 ${t}`+(hexOn('shackle')?' · 족쇄':''),armor:`${n} · 방어도 ${t}`,heavy:`강타 ${n}`,hit:`공격 ${n}`})[k]
 if(hexDue(e))label+=' · '+spec({id:hexCard()}).name
 return ic(total?'swords':k==='guard'?'shield':'star')+label
}
// 13.2 — 턴 종료 시 받을 피해 예측. 적의 예고(특수 행동 포함)와 방어도, 손에 남은 저주를 합산한다.
// 8.0(14) — 보스·강적별 공략 요령(창작 문구)
const bossTips=['공격과 스킬을 번갈아 내면 방어도를 주지 않고 가면 파열 대응 조건도 함께 채웁니다.','실이 쌓이기 전에 짧게 끝내는 덱이 유리합니다. 실 끊기 턴에는 공격 2장을 내십시오.','한 턴에 스킬은 한 장까지만 내십시오. 백지 부고 턴에는 공격만 2장 냅니다.','누적 장수를 세어 10장째를 턴의 마지막 카드로 맞추십시오. 역회전 턴에는 에너지 1을 남깁니다.','턴마다 스킬을 먼저 내면 별의 가호가 꺼집니다. 특수 행동이 예고된 턴에는 가벼운 카드로 4장을 채우십시오.','세 번째 턴이 오기 전에 취약을 걸거나 표식을 3 이상 쌓아 두십시오. 착지 지점 턴에는 방어도 10을 확보합니다.','세 장 안에 끝나는 고비용 카드가 강합니다. 침묵의 마디 턴에는 1~2장만 내십시오.','매 턴 방어도를 조금이라도 남기십시오. 멎은 종 턴에는 12를 쌓으면 약공격으로 바뀝니다.','손 왼쪽 카드부터 먼저 쓰거나 보존하십시오. 압수 해제 대응 조건도 같은 방법으로 채웁니다.','3턴 동안 체력을 12 넘게 잃지 않으면 상대의 명령이 실패합니다. 통찰이 5가 되기 전 턴에 방어도를 넉넉히 쌓으십시오. 부활한 뒤에는 한 턴에 세 장까지만 쓰는 편이 안전합니다.']
const eliteTips=['방어도를 넘는 큰 한 방, 또는 출혈·예약 피해처럼 방어도를 거치지 않는 피해가 좋습니다.','본체를 먼저 노리거나 전체 공격으로 함께 마무리해 원한을 피하십시오.','파워 카드는 승부가 기운 뒤로 미루십시오.','두 번째 턴이 끝나기 전에 화력을 모으고, 소멸 카드는 실을 지우는 데 아껴 두십시오.','한 턴에 세 장까지만 쓰거나 네 번째 카드는 공격이 아닌 카드로 고르십시오.','체력 절반 근처에서는 큰 피해를 모아 한 번에 넘겨 쓰러뜨리십시오.','방어도를 넉넉히 쌓아 체력 피해를 막으면 회복도 막힙니다.','세 번째 턴마다 반격이 무시되니 그 턴에는 방어도로 막으십시오.','기절이 통하지 않으니 약화를 겹쳐 피해를 줄이십시오.']
const breakText='특수 행동 턴에 조건을 두 번(승천 12부터 세 번) 채우면 파훼: 그 턴 기절, 취약 2, 보스마다 추가 효과.'
function forecast(){
 const b=G.b;let block=b.block,loss=0
 for(const e of alive()){const t=intent(e);if(!t.total)continue;for(let k=0;k<(t.k==='multi'?t.t:1);k++){const h=Math.min(block,t.n);block-=h;let lost=t.n-h;loss+=lost}}
 const debt=b.hand.filter(c=>c.id===DEBT).length*2+(b.boss===9&&b.turn%3===0&&alive().some(e=>!e.minion)?4:0)
 const contract=has(BR+9)?b.hand.filter(c=>!c.held&&c.id!==THREAD&&c.id!==DEBT&&c.id<DOUBT).length:0
 return {loss:loss+debt+contract,attack:alive().some(e=>intent(e).total)}
}
function forecastTag(){
 const f=forecast()
 if(!f.loss)return f.attack?tag('피해 없음 · 방어 충분','blue forecast'):''
 return tag((f.loss>=G.hp?'치명 · ':'예상 피해 ')+f.loss,'red forecast'+(f.loss>=G.hp?' lethal':''))
}
function preview(j){
 if(selected<0||!G.b.hand[selected])return null
 const old=G,G2=JSON.parse(JSON.stringify(old));G=G2
 try{
  if(manipulation(selected)?.cards.length||!useCard(selected,j))return null
  return {loss:old.b.foes.map((e,i)=>!e.phase&&G.b.foes[i].phase&&G.b.boss===9?'부활':Math.max(0,e.hp-G.b.foes[i].hp+(G.b.foes[i].gain||0)-(e.gain||0))),guard:G.b.block-old.b.block}
 }finally{G=old}
}
function combat(){
 const b=G.b,h=G.hero,n=b.hand.length,c=b.hand[selected],target=c&&spec(c).target,active=c&&cost(c)<=b.energy
 let p=c?preview(alive()[0]?.idx):null
 let foes=b.foes.map((e,j)=>{
  const loss=c&&e.hp?(target?preview(j):p)?.loss[j]:0
  const art=enemyArt(e)
  return `<button class="foe ${e.hp?'':'fallen'} ${target?'targetable':''} ${b.kind}" data-a="foe" data-i="${j}" ${e.hp?'':'disabled'}>
  <span class="intent ${intent(e).total?'attack':''}">${intentText(e)}</span><img draggable="false" class="sprite${CAST_BATTLE_ART.has(art)?' cast-sprite':' fit-sprite'}" style="${spriteVars(art)}--tone:${e.street?0:[0,38,-42][e.mode||0]}deg" src="${battleArtUrl(art)}">
  ${loss?`<span class="prediction">${loss==='부활'?loss:loss>=e.hp?'격파':'−'+loss}</span>`:''}
  <div class="meter"><b>${e.name}</b><div class="hpbar"><i style="width:${e.hp/e.max*100}%"></i><span>${e.hp} / ${e.max}</span></div><div class="marks">${marks(e)}</div></div></button>`
 }).join('')
 // 20.1 — 고른 카드의 안내 창: 비용·이름·종류 한 줄, 효과는 문장마다 한 줄, 연계 안내, 단추 줄.
 const info=c?`<div class="selection sel20${prefs.noCardHelp?' slim':''}"><div class="sel-head">${cost(c)<90?`<i class="sel-cost">${spec(c).fx[0][0]==='allIn'?'X':cost(c)}</i>`:''}<b>${spec(c).name}${c.up?'+':''}</b><span class="sel-type t${['공격','스킬','파워'].indexOf(spec(c).type)}">${spec(c).type}</span>${p?.guard>0?`<span class="sel-chip">${ic('st_block')}방어도 +${p.guard}</span>`:''}</div>${prefs.noCardHelp?btn('effectDetail',localized('효과 보기','Details','効果詳細'),'quiet small'):`<ul class="sel-lines">${desc(c).split(/(?<=\.)\s+/).filter(Boolean).map(l=>'<li>'+kw(l)+'</li>').join('')}</ul>${linkHint(spec(c))?`<p class="sel-link">${ic('layers')}<span>${linkHint(spec(c))}</span></p>`:''}`}<div class="sel-act">${[DEBT,THREAD,DOUBT,NIGHTMARE].includes(c.id)?'<span class="red">사용할 수 없는 카드입니다</span>':!active?'<span class="red">에너지가 부족합니다</span>':target?'<span class="sel-how">'+ic('swords')+'적을 누르면 사용합니다</span>':btn('play','사용','primary small')}${btn('cancel','취소','small quiet')}</div></div>`:''
 return `<section class="battle ${b.kind} ${c?'aiming':''}">
 ${brief()}${belt()}<div class="turnline t18">${btn('history',ic('log')+'<b>'+b.turn+'</b>턴','tl')}<i class="tlsep"></i>${btn('battleInfo',gauges(),'tl')}<i class="tlsep"></i>${btn('help',ic('question'),'tl tlq','aria-label="게임 방법"')}</div>
 <div class="stage"><div class="player hero${h}"><img class="sprite cast-sprite" draggable="false" style="${spriteVars(playerArt(h))}" src="${battleArtUrl(playerArt(h))}"><div class="meter"><b>${heroLabel()}</b><div class="hpbar"><i style="width:${G.hp/G.max*100}%"></i>${(()=>{const l=Math.min(G.hp,forecast().loss);return l?`<em class="ghost" style="left:${(G.hp-l)/G.max*100}%;width:${l/G.max*100}%"></em>`:''})()}<span>${G.hp} / ${G.max}</span></div><div class="marks">${forecastTag()}${marks(b,true)}</div></div></div>
 <div class="foes ${b.foes.length>1?'duo':''}">${foes}</div></div>
 <div class="handarea"><div class="leftctrl"><div class="energy" aria-label="에너지 ${b.energy}"><b>${b.energy}</b><span>에너지</span></div>${btn('draw',`${ic('deck')}뽑을 더미 ${b.draw.length}`,'pile','title="앞으로 뽑을 카드를 봅니다"')}</div>
 <div class="hand" style="--n:${Math.max(n,1)}">${b.hand.map((c,i)=>card(c,'hand',i,cost(c)>b.energy?'dim':'')).join('')||'<p>손에 남은 카드가 없습니다</p>'}</div>
 <div class="rightctrl">${btn('end',ic('hourglass')+'<span><b>턴 종료</b><small>E</small></span>','primary endturn et20'+(b.hand.every(x=>cost(x)>b.energy)?' ready':''))}${btn('discard',`${ic('deck')}버린 더미 ${b.discard.length}`,'pile','title="이미 쓰거나 버린 카드를 봅니다"')}${b.exile.length?btn('exile','소멸 더미 '+b.exile.length,'pile','title="이번 전투에서 사라진 카드를 봅니다"'):''}</div></div>${info}
 </section>`
}


function reward(){
 // 16.6 — 보상 화면 정리: 상점과 같은 한 겹짜리 줄과 구역 제목.
 const r=G.reward,boss=G.loc==='boss'
 const row=(a,i,icon,name,text,tagText,frame)=>btn(a,`<span class="gicon${frame?' jewelframe':''}">${icon}</span><span class="gtext"><b>${name}</b><small>${text}</small></span><span class="price pick">${tagText}</span>`,'good',i!=null?`data-i="${i}"`:'')
 const gains=[`${ic('coin')}<b>+${r.cash}</b><small>금화</small>`].concat(r.heal?[`${ic('heart')}<b>+${r.heal}</b><small>체력</small>`]:[]).concat(r.bonus?[`<small>불꽃 강적 보상 · ${r.bonus}</small>`]:[])
 // 20.2 — 보상 화면: 위에 결과 띠(얻은 금화·체력), 왼쪽 '전리품'(유물·소지품), 오른쪽 '카드 한 장 선택', 아래 단추 줄.
 const kind=boss?'보스 격파':G.loc==='elite'?'강적 격파':'전투 승리'
 const tile=(icon,value,label,cls='')=>`<p class="purse rw-tile ${cls}">${ic(icon)}<b>${value}</b><small>${label}</small></p>`
 const loot=r.choices.length||r.potion!=null
 const step=(n,title,sub)=>`<h3 class="rw-h"><i>${n}</i><span>${title}</span>${sub?`<small>${sub}</small>`:''}</h3>`
 return `<section class="room reward reward16 rw20${loot?'':' solo'}"><header class="rw-head"><small>VICTORY</small><h2>${kind}</h2><div class="gains rw-gains">${tile('coin','+'+r.cash,'금화')}${r.heal?tile('heart','+'+r.heal,'체력','heal'):''}${r.bonus?tile('flame',r.bonus,'불꽃 강적 보상','blaze'):''}</div></header>
 <div class="rw-body">${loot?`<div class="rw-col rw-loot">${step(1,'전리품',r.choices.length>1?'유물은 하나만 고릅니다':'')}
 ${r.choices.length?`<div class="goods16 single">${r.choices.map(i=>row('takeRelic',i,relicIcon(i),relics[i][0],relics[i][1],'선택',true)).join('')}</div>`:''}
 ${G.loc==='elite'&&r.choices.length?keyBtn(2):''}
 ${r.potion!=null?`<div class="goods16 single">${row('takePotion',null,potionIcon(r.potion),potions[r.potion][0],potions[r.potion][1],'받기')}</div>`:''}</div>`:''}
 <div class="rw-col rw-cards">${step(loot?2:1,'카드',r.cards.length?'덱에 넣을 한 장을 고르십시오':'')}${r.cards.length?cardGrid(r.cards,'takeCard'):'<p class="rewardnote rw-empty">'+ic('deck')+'남은 카드 보상이 없습니다.</p>'}</div></div>
 <div class="shopexit rw-foot">${deckDecision()&&r.cards.length?btn('skipCard','카드만 건너뛰기','quiet padded'):''}${deckDecision()&&r.cards.length&&!r.choices.length?'':btn('leaveReward',r.cards.length||r.choices.length?'남은 보상 건너뛰기':boss?'다음 이야기':'지도로 돌아가기','primary padded')}</div></section>`
}
// 1.74 — 라우가 물건을 설명한다(창작 대사. 라우의 말투는 장난스러운 해체: ~야?, ~네, ~줄게. 소유자 지시). 물건에 마우스를 올리거나 누르면 말풍선이 그 물건의 풀이로 바뀌고, 사면 한마디 한다.
const LAU_LINES={hello:[['어서 와, 백작. 오늘은 뭘 찾으러 온 거야?','어라, 백작이잖아. 마침 재미있는 게 들어왔는데, 볼래?','백작이 직접 오다니 별일이네. 천천히 구경해.'],['어라, 집사 군이네. 백작 심부름이야?','집사 군이 고르는 거면 틀림없겠지. 뭐가 필요해?','어서 와, 집사 군. 천천히 구경해.']],
 bought:['좋은 눈이네. 잘 써.','탁월한 선택이야. 더 필요한 건 없어?','매번 고마워. 단골은 언제나 환영이야.'],
 poor:' …근데 금화가 좀 모자란 것 같은데?',sale:' 오늘만 특별히 싸게 줄게.',sold:'그건 벌써 팔렸어. 아쉽게 됐네?',loyal:' 하나 더 사면 남은 건 15% 깎아 줄게.'}
let lauSay={at:-1,t:''},lauAt=-1
const lauPick=a=>a[Math.floor(Math.random()*a.length)] // 게임 난수(rand)를 쓰지 않는다
function lauSpeak(t){lauSay.t=t;const p=$('#lauline');if(!p||p.textContent===t)return;p.textContent=t;p.classList.remove('in');void p.offsetWidth;p.classList.add('in')}
// 소지품은 라우가 문장으로 풀어 말한다(소유자: "체력을 16 회복해 줘." 같은 식으로). 소지품을 새로 넣으면 여기에도 한 줄 넣는다.
const LAU_POTION=['체력을 16 회복해 줘.','에너지를 2 얻어.','모든 적에게 피해를 18 줘.','방어도를 20 얻어.','카드를 3장 뽑아.','이번 전투 동안 힘을 3 얻어.','모든 적에게 약화를 2 걸어.','모든 적에게 출혈을 8 걸어.','약화와 취약을 없애 줘.','다음 턴에 에너지를 3 얻어.','이번 턴에 반격을 14 얻어.','체력을 8 회복하고 방어도를 9 얻어.','모든 적에게 취약을 2 걸어.','손패를 전부 새로 바꿔 줘.','힘을 2, 방어도를 6 얻어.','모든 적에게 피해를 10 주고 카드를 1장 뽑아.','버린 카드를 2장 되찾아 줘.','방어도가 다음 턴까지 남아.','통찰을 5 얻거나 반격을 10 얻어.','에너지를 1 얻고 카드를 2장 뽑아.','최대 체력과 체력이 4 늘어나.','모든 적의 방어도를 없애고 피해를 9 줘.','적의 힘을 2 줄여 줘.','다음 턴에 카드를 3장 더 뽑아.','힘을 1, 방어도를 8 얻어.','모든 적에게 취약 2와 표식 2를 걸어.','카드를 2장 뽑고 에너지를 1 얻어.','가호를 2 얻어.','이번 전투 동안 품위를 2 얻어.','에너지를 1 얻고 방어도를 10 얻어.']
// 유물은 라우가 조사를 살린 반말 문장으로 풀어 말한다(소유자 지시). 손으로 쓴 줄(LAU_RELIC)이 먼저고, '조건 · 효과' 형식의 유물은 lauRelic()이 문장으로 짠다.
const LAU_RELIC={199:'상점에 들어올 때마다 금화를 30 얻어. 자주 올수록 이득이지?',0:'첫 턴에 방어도를 6 얻고, 매 턴 통찰을 1 얻어. 홀수 턴마다 모든 적에게 표식을 1 걸고, 4턴마다 에너지도 1 더 줘.',1:'한 턴에 카드를 3장 쓸 때마다 모든 적에게 피해를 3 줘.',2:'전투에서 이기면 체력을 5 회복해 줘.',3:'첫 턴에 에너지를 1 더 얻어.',4:'전투가 시작되면 방어도를 10 얻어.',5:'전투가 시작되면 힘을 1 얻어.',6:'전투에서 이길 때마다 금화를 15 더 받아.',7:'첫 턴에 카드를 2장 더 뽑아.',8:'카드로 얻는 방어도가 전부 2씩 늘어나.',9:'세 턴마다 에너지를 1 더 얻어.',10:'전투가 시작될 때 모든 적에게 약화가 2 걸려 있어.',11:'전투 중에 쓰러져도 딱 한 번, 최대 체력의 40%로 다시 일어나.',12:'매 턴 처음 받는 체력 피해가 3 줄어들어.',13:'한 턴에 카드를 4장 쓸 때마다 카드를 1장 뽑아.',14:'매 턴 에너지를 1 더 얻어. 대신 적의 힘도 1 올라가니까 조심해.',15:'첫 턴에 모든 적에게 취약을 2 걸어.',16:'턴이 끝날 때 방어도가 하나도 없으면 방어도를 6 얻어.',17:'휴식할 때 체력을 12 더 회복해.',18:'매 턴 카드를 1장 더 뽑아.',19:'상점 가격이 25% 싸져. 나한테는 손해인데 말이야.',20:'공격을 받을 때마다 반격으로 피해를 3 돌려줘.',21:'전투가 시작되면 힘을 2, 방어도를 6 얻어.',
 52:'4턴마다, 가진 금화 40마다 방어도를 2 얻어. 최대 열 번까지야.',53:'4턴마다, 소멸 더미에 쌓인 카드 한 장마다 모든 적에게 피해를 2 줘.',
 182:'매 턴 에너지를 1 더 얻어. 대신 휴식처에서 체력을 회복할 수 없게 돼.',183:'매 턴 에너지를 1 더 얻어. 대신 턴마다 카드를 1장 덜 뽑아.',184:'받자마자 금화를 220 얻지만, 저주 카드도 한 장 따라와.',185:'매 턴 카드를 2장 더 뽑아. 대신 적이 힘 1을 가지고 시작해.',186:'강적을 이기면 유물을 두 개 받아. 대신 일반 전투에서는 카드가 안 나와.',187:'전투가 시작되면 힘을 3 얻어. 대신 최대 체력이 9 줄어들어.',
 192:'내 가게에서만 파는 거야. 매 전투 첫 턴에 방어도를 6 얻어.',193:'내 가게에서만 파는 거야. 여기서 산 카드가 강화된 채로 들어와.',194:'내 가게에서만 파는 거야. 휴식처에서 쉬면 소지품을 1개 얻어.',195:'휴식처에서 \'파헤치기\'를 고르면 유물을 1개 얻을 수 있어.',196:'휴식처에서 \'단련\'을 고르면 이번 판 동안 힘을 1 얻을 수 있어.',197:'휴식처에서 \'참회\'를 고르면 카드를 1장 지울 수 있어.'}
const LAU_WHEN={'첫 턴':'첫 턴에','두 번째 턴':'두 번째 턴에','세 번째 턴':'세 번째 턴에','다섯 번째 턴':'다섯 번째 턴에','4턴마다':'4턴마다','매 턴 두 번째 공격 후':'매 턴 두 번째 공격 카드를 쓰고 나면','매 턴 두 번째 스킬 후':'매 턴 두 번째 스킬 카드를 쓰고 나면','파워 사용 후':'파워 카드를 쓸 때마다','매 턴 첫 소멸 카드 사용 후':'매 턴 처음으로 소멸 카드를 쓰면','매 턴 네 번째 카드 사용 후':'매 턴 네 번째 카드를 쓰면','매 턴 첫 2비용 이상 카드 사용 후':'매 턴 처음으로 비용이 2 이상인 카드를 쓰면','매 턴 첫 0비용 카드 사용 후':'매 턴 처음으로 비용이 0인 카드를 쓰면','체력 절반 이하로 턴 시작 시 최초 1회':'체력이 절반 아래인 채로 턴을 시작하면, 전투마다 한 번','첫 적 처치 후':'전투에서 첫 적을 쓰러뜨리면','강적과 보스전 첫 턴':'강적이나 보스와 싸울 때 첫 턴에','첫 덱 재순환 직후':'덱을 처음 다시 섞을 때'}
// 효과 한 조각 → [말줄기, 끝맺는 꼴, 잇는 꼴]
function lauEffect(t){
 const V={get:['얻어','얻고','얻습니다'],draw:['뽑아','뽑고','뽑습니다'],put:['걸어','걸고','겁니다'],heal:['회복해','회복하고','회복합니다'],hit:['줘','주고','줍니다'],keep:['남아','남고','남습니다'],back:['되찾아','되찾고','되찾습니다']}
 let m
 if(m=t.match(/^다음 턴 방어 \+(\d+)$/))return ['다음 턴에 방어도를 '+m[1],V.get]
 if(m=t.match(/^다음 턴 에너지 \+(\d+)$/))return ['다음 턴에 에너지를 '+m[1]+' 더',V.get]
 if(m=t.match(/^다음 턴 뽑기 \+(\d+)$/))return ['다음 턴에 카드를 '+m[1]+'장 더',V.draw]
 if(m=t.match(/^뽑기 \+(\d+)$/))return ['카드를 '+m[1]+'장 더',V.draw]
 if(m=t.match(/^방어 \+(\d+)$/))return ['방어도를 '+m[1],V.get]
 if(m=t.match(/^회복 \+(\d+)$/))return ['체력을 '+m[1],V.heal]
 if(m=t.match(/^(힘|에너지|반격|금화|은수저) \+(\d+)$/))return [m[1]+(m[1]==='힘'||m[1]==='반격'?'을 ':'를 ')+m[2],V.get]
 if(m=t.match(/^사용인 또는 은수저 \+(\d+)$/))return [(G.hero?'은수저를 ':'사용인을 ')+m[1],V.get]
 if(m=t.match(/^통찰 또는 마성 \+(\d+)$/))return [(G.hero?'마성을 ':'통찰을 ')+m[1],V.get]
 if(m=t.match(/^전체 (약화|취약|표식|출혈) \+(\d+)$/))return ['모든 적에게 '+m[1]+(m[1]==='약화'?'를 ':'을 ')+m[2],V.put]
 if(m=t.match(/^전체 피해 (\d+)$/))return ['모든 적에게 피해를 '+m[1],V.hit]
 if(/^방어도 유지 1$/.test(t))return ['방어도가 다음 턴까지',V.keep]
 if(/^최근 버린 카드 회수 1$/.test(t))return ['가장 최근에 버린 카드를 1장',V.back]
 if(m=t.match(/^손의 최고 비용 카드 전투 중 비용 −(\d+)$/))return ['손에서 가장 비싼 카드의 비용을 이번 전투 동안 '+m[1]+' 줄여',V.hit]
 if(m=t.match(/^\(저주·상태 장수 \+ 1\) × 힘 \+(\d+)$/))return ['덱의 저주와 상태 카드 수에 1을 더한 횟수만큼 힘을 '+m[1]+'씩',V.get]
 return null
}
function lauRelic(i,formal=false){
 if(!formal&&LAU_RELIC[i])return LAU_RELIC[i]
 const txt=relics[i][1],k=txt.indexOf(' · ')
 if(k>0&&LAU_WHEN[txt.slice(0,k)]){
  const fx=txt.slice(k+3).split(', ').map(lauEffect)
  if(fx.every(Boolean)){
   // '모든 적에게 A를 1 걸고, 모든 적에게 B를 1 걸어'는 '모든 적에게 A 1과 B 1을 걸어'로 묶고, '다음 턴까지 남아'는 맨 뒤로 보낸다.
   let list=fx.slice();const put=list.filter(x=>/^모든 적에게 (약화|취약|표식|출혈)[을를] \d+$/.test(x[0]))
   if(put.length===2){const [p,q]=put.map(x=>x[0].match(/^모든 적에게 (\S+?)[을를] (\d+)$/)),jong=c=>(c.charCodeAt(0)-0xAC00)%28,num=n=>'0136780'.includes(String(n).at(-1))&&String(n).at(-1)!=='2'&&String(n).at(-1)!=='4'&&String(n).at(-1)!=='5'&&String(n).at(-1)!=='9'
    const and=num(p[2])?'과':'와',obj=num(q[2])?'을':'를',merged=['모든 적에게 '+p[1]+' '+p[2]+and+' '+q[1]+' '+q[2]+obj,put[0][1]];list=list.filter(x=>!put.includes(x));list.splice(fx.indexOf(put[0]),0,merged)}
   list.sort((x,y)=>(/남$|다음 턴까지$/.test(x[0])?1:0)-(/남$|다음 턴까지$/.test(y[0])?1:0))
   return LAU_WHEN[txt.slice(0,k)]+' '+list.map(([st,v],n)=>st+' '+(n<list.length-1?v[1]:v[formal?2:0])).join(', ')+'.'
  }
 }
 if(formal)return i===52?'4턴마다, 가진 금화 40마다 방어도를 2 얻습니다(최대 10번).':i===53?'4턴마다, 소멸 더미의 카드 한 장마다 모든 적에게 피해를 2 줍니다.':txt
 return lauBanmal(txt,true)
}
// 상점 타일에 적는 풀이(합쇼체 문장, 조사를 빼지 않는다). 라우의 말과는 별개다.
function shopText(v){
 if(typeof I18N!=='undefined'&&I18N.lang!=='ko')return v.kind==='relic'?relics[v.i][1].replace(/^상점 전용\. /,''):v.kind==='remove'?'덱에서 카드 1장을 골라 지웁니다.':v.kind==='belt'?'이번 판 동안 소지품을 4개까지 들 수 있습니다.':potions[v.i][1]
 if(v.kind==='relic')return lauRelic(v.i,true).replace(/^상점 전용\. /,'')
 if(v.kind==='potion'&&LAU_POTION[v.i])return LAU_POTION[v.i].replace(/회복해 줘\.$/,'회복합니다.').replace(/없애 줘\.$/,'없앱니다.').replace(/바꿔 줘\.$/,'바꿉니다.').replace(/되찾아 줘\.$/,'되찾습니다.').replace(/줄여 줘\.$/,'줄입니다.').replace(/줘\.$/,'줍니다.').replace(/얻어\.$/,'얻습니다.').replace(/뽑아\.$/,'뽑습니다.').replace(/걸어\.$/,'겁니다.').replace(/남아\.$/,'남습니다.').replace(/늘어나\.$/,'늘어납니다.')
 return v.kind==='remove'?'덱에서 카드 1장을 골라 지웁니다.':v.kind==='belt'?'이번 판 동안 소지품을 4개까지 들 수 있습니다.':potions[v.i][1]
}
// 풀이 문장(합쇼체)을 라우의 반말로 바꾼다: '~습니다' → '~어/아', '~ㅂ니다' → 해체, 명사로 끝나면 '~(이)야'.
function lauBanmal(t,memo=false){
 const jong=c=>(c.charCodeAt(0)-0xAC00)%28,jung=c=>Math.floor((c.charCodeAt(0)-0xAC00)%588/28),isH=c=>c>='가'&&c<='힣'
 const FIX={쌓입:'쌓여',보입:'보여',높입:'높여',붙입:'붙여',부릅:'불러',고릅:'골라',오릅:'올라',누릅:'눌러',모릅:'몰라',합:'해',됩:'돼',줍:'줘',봅:'봐',옵:'와',겁:'걸어',만듭:'만들어',줄입:'줄여',늘립:'늘려',남깁:'남겨',버립:'버려',가집:'가져',옮깁:'옮겨',입:'이야',집:'져',킵:'켜',립:'려',씁:'써',끕:'꺼',둡:'둬',냅:'내',뺍:'빼',앱:'애',웁:'워',칩:'쳐',깁:'겨',듭:'들어',납:'나',갑:'가',섭:'서',뀝:'뀌어',쉽:'쉬어'}
 t=t.replace(/([가-힣]+)니다/g,(m,w)=>{
  const last=w.at(-1)
  if(last==='습'){const st=w.slice(0,-1),v=jung(st.at(-1));return st+([0,8].includes(v)?'아':'어')}
  for(const k of Object.keys(FIX).sort((x,y)=>y.length-x.length))if(w.endsWith(k))return w.slice(0,-k.length)+FIX[k]
  return m})
 if(!memo||/[어아해돼줘봐와야져려써꺼둬내빼애워쳐겨나가서러라]\.?\)?$/.test(t.trim()))return t // 짧은 메모 형식(유물)일 때만 아래 맺음말을 붙인다
 return t.replace(/\s*·\s*/g,', ').replace(/\.$/,'')+'. 그런 물건이야.'
}
// 1.92 — 번역판의 라우 풀이. 한국어판처럼 라우의 말투로 물건을 풀어 말한다(일본어는 ～よ, 영어는 구어체).
const LAU_L={ja:{when:{'첫 턴':'最初のターンに','두 번째 턴':'2ターン目に','세 번째 턴':'3ターン目に','다섯 번째 턴':'5ターン目に','4턴마다':'4ターンごとに','매 턴 두 번째 공격 후':'毎ターン2枚目のアタックカードを使った後','매 턴 두 번째 스킬 후':'毎ターン2枚目のスキルカードを使った後','파워 사용 후':'パワーカードを使うたびに','매 턴 첫 소멸 카드 사용 후':'毎ターン初めて廃棄カードを使うと','매 턴 네 번째 카드 사용 후':'毎ターン4枚目のカードを使うと','매 턴 첫 2비용 이상 카드 사용 후':'毎ターン初めてコスト2以上のカードを使うと','매 턴 첫 0비용 카드 사용 후':'毎ターン初めてコスト0のカードを使うと','체력 절반 이하로 턴 시작 시 최초 1회':'HPが半分以下でターンを始めると、戦闘ごとに一度だけ','첫 적 처치 후':'戦闘で最初の敵を倒すと','강적과 보스전 첫 턴':'エリートやボスと戦うとき、最初のターンに','첫 덱 재순환 직후':'デッキを初めて混ぜ直すとき'},
  n:{힘:'筋力',에너지:'エナジー',반격:'反撃',금화:'金貨',은수저:'銀の匙',사용인:'使用人',마성:'魔性',통찰:'洞察',약화:'脱力',취약:'弱体',표식:'刻印',출혈:'出血'},
  get:(x,n)=>[x+'を'+n+'もらって',x+'を'+n+'もらえる'],fx:{nb:n=>['次のターンにブロックを'+n+'もらって','次のターンにブロックを'+n+'もらえる'],ne:n=>['次のターンにエナジーを'+n+'多くもらって','次のターンにエナジーを'+n+'多くもらえる'],nd:n=>['次のターンにカードを'+n+'枚多く引いて','次のターンにカードを'+n+'枚多く引ける'],d:n=>['カードを'+n+'枚多く引いて','カードを'+n+'枚多く引ける'],b:n=>['ブロックを'+n+'もらって','ブロックを'+n+'もらえる'],h:n=>['HPを'+n+'回復して','HPを'+n+'回復できる'],put:(x,n)=>['全ての敵に'+x+'を'+n+'かけて','全ての敵に'+x+'を'+n+'かける'],hit:n=>['全ての敵にダメージを'+n+'与えて','全ての敵にダメージを'+n+'与える'],keep:()=>['ブロックが次のターンまで残って','ブロックが次のターンまで残る'],back:()=>['一番最近捨てたカードを1枚取り戻して','一番最近捨てたカードを1枚取り戻せる'],cost:n=>['手札で一番高いカードのコストをこの戦闘の間'+n+'減らして','手札で一番高いカードのコストをこの戦闘の間'+n+'減らせる'],hex:n=>['デッキの呪いと状態カードの枚数に1を足した回数だけ筋力を'+n+'ずつもらって','デッキの呪いと状態カードの枚数に1を足した回数だけ、筋力を'+n+'ずつもらえる']},
  join:(w,l)=>w+'、'+l.map((p,i)=>i<l.length-1?p[0]:p[1]+'よ').join('、')+'。',ask:n=>'「'+n+'」かい？ '},
 en:{when:{'첫 턴':'On turn 1,','두 번째 턴':'On turn 2,','세 번째 턴':'On turn 3,','다섯 번째 턴':'On turn 5,','4턴마다':'Every 4 turns,','매 턴 두 번째 공격 후':'After your second Attack each turn,','매 턴 두 번째 스킬 후':'After your second Skill each turn,','파워 사용 후':'Whenever you play a Power,','매 턴 첫 소멸 카드 사용 후':'The first time you play an Exhaust card each turn,','매 턴 네 번째 카드 사용 후':'On your fourth card each turn,','매 턴 첫 2비용 이상 카드 사용 후':'The first time each turn you play a card costing 2 or more,','매 턴 첫 0비용 카드 사용 후':'The first time each turn you play a 0-cost card,','체력 절반 이하로 턴 시작 시 최초 1회':'Once per fight, when you start a turn at half HP or less,','첫 적 처치 후':'When you take down the first enemy in a fight,','강적과 보스전 첫 턴':'On turn 1 against Elites and bosses,','첫 덱 재순환 직후':'The first time you reshuffle your deck,'},
  n:{힘:'Strength',에너지:'Energy',반격:'Counter',금화:'Gold',은수저:'Silver Spoon',사용인:'Servant',마성:'Malice',통찰:'Insight',약화:'Weak',취약:'Vulnerable',표식:'Mark',출혈:'Bleed'},
  get:(x,n)=>['you get '+n+' '+x],fx:{nb:n=>['you get '+n+' Block next turn'],ne:n=>['you get '+n+' extra Energy next turn'],nd:n=>['you draw '+n+' more next turn'],d:n=>['you draw '+n+' more'],b:n=>['you get '+n+' Block'],h:n=>['you heal '+n+' HP'],put:(x,n)=>['every enemy gets '+n+' '+x],hit:n=>['every enemy takes '+n+' damage'],keep:()=>['your Block lasts into next turn'],back:()=>['you get back your most recently discarded card'],cost:n=>['your priciest card in hand costs '+n+' less for this fight'],hex:n=>['you get '+n+' Strength for each Curse and Status in your deck, plus one more']},
  join:(w,l)=>w+' '+(l.length>1?l.slice(0,-1).map(p=>p[0]).join(', ')+' and '+l.at(-1)[0]:l[0][0])+'.',ask:n=>'“'+n+'”? '}}
function lauEffectL(t,L){
 let m;const f=L.fx,N=L.n
 if(m=t.match(/^다음 턴 방어 \+(\d+)$/))return f.nb(m[1])
 if(m=t.match(/^다음 턴 에너지 \+(\d+)$/))return f.ne(m[1])
 if(m=t.match(/^다음 턴 뽑기 \+(\d+)$/))return f.nd(m[1])
 if(m=t.match(/^뽑기 \+(\d+)$/))return f.d(m[1])
 if(m=t.match(/^방어 \+(\d+)$/))return f.b(m[1])
 if(m=t.match(/^회복 \+(\d+)$/))return f.h(m[1])
 if(m=t.match(/^(힘|에너지|반격|금화|은수저) \+(\d+)$/))return L.get(N[m[1]],m[2])
 if(m=t.match(/^사용인 또는 은수저 \+(\d+)$/))return L.get(N[G.hero?'은수저':'사용인'],m[1])
 if(m=t.match(/^통찰 또는 마성 \+(\d+)$/))return L.get(N[G.hero?'마성':'통찰'],m[1])
 if(m=t.match(/^전체 (약화|취약|표식|출혈) \+(\d+)$/))return f.put(N[m[1]],m[2])
 if(m=t.match(/^전체 피해 (\d+)$/))return f.hit(m[1])
 if(/^방어도 유지 1$/.test(t))return f.keep()
 if(/^최근 버린 카드 회수 1$/.test(t))return f.back()
 if(m=t.match(/^손의 최고 비용 카드 전투 중 비용 −(\d+)$/))return f.cost(m[1])
 if(m=t.match(/^\(저주·상태 장수 \+ 1\) × 힘 \+(\d+)$/))return f.hex(m[1])
 return null
}
// 일본어의 ～ます를 라우의 ～よ로 바꾼다(카드 설명처럼 문장이 여럿인 글).
function lauCasualJa(t){
 return t.replace(/(できま|[一-龥ぁ-んァ-ヶー]+ま)(す|せん)(?=。|$|\()/g,(m,st,end)=>{
  const s=st.slice(0,-1)
  if(end==='せん')return s.replace(/(でき|られ|え|け|せ|て|ね|べ|め|れ|げ)$/,'$1ないよ').replace(/し$/,'さないよ').replace(/り$/,'らないよ').replace(/き$/,'かないよ').replace(/い$/,'わないよ')
  if(/でき$/.test(s))return s+'るよ'
  if(/[一-龥]{2}(され|し)$/.test(s))return s.replace(/し$/,'するよ').replace(/され$/,'されるよ')
  const map={し:'す',き:'く',い:'う',り:'る',び:'ぶ',ち:'つ',み:'む',ぎ:'ぐ',に:'ぬ'},c=s.at(-1)
  return map[c]?s.slice(0,-1)+map[c]+'よ':s+'るよ'
 })
}
function lauExplainL(v,name,text){
 const lang=I18N.lang,L=LAU_L[lang],T=I18N.tr,HAN=/[가-힣]/,cas=x=>lang==='ja'?lauCasualJa(x):x
 let body=''
 if(v.kind==='remove')body=T('덱에서 필요 없는 카드 1장을 지워 줄게.')
 else if(v.kind==='belt')body=T('소지품을 4개까지 들 수 있게 해 줄게.')
 else if(v.kind==='potion')body=LAU_POTION[v.i]?T(LAU_POTION[v.i]):cas(T(potions[v.i][1]))
 else if(v.kind==='relic'){
  const txt=relics[v.i][1],k=txt.indexOf(' · ')
  if(LAU_RELIC[v.i])body=T(LAU_RELIC[v.i])
  else if(k>0&&L.when[txt.slice(0,k)]){const fx=txt.slice(k+3).split(', ').map(x=>lauEffectL(x,L));if(fx.every(Boolean))body=L.join(L.when[txt.slice(0,k)],fx)}
  if(!body||HAN.test(body))body=cas(T(txt))
 }else body=(lang==='en'?'Let me see… ':'')+cas(T(String(text).replace(/<[^>]+>/g,'')))
 const tail=v.price>G.money?LAU_LINES.poor:v.sale?LAU_LINES.sale:G.shopBuys===1?LAU_LINES.loyal:''
 return L.ask(T(name))+body+(tail?' '+T(String(tail).trim()):'')
}
function lauExplain(j){
 const v=G.shop&&G.shop[j];if(!v||G.screen!=='shop')return
 if(v.sold)return lauSpeak(LAU_LINES.sold)
 const name=v.kind==='card'?spec(v.c).name:v.kind==='relic'?relics[v.i][0]:v.kind==='remove'?'카드 제거':v.kind==='belt'?'약상자 확장':potions[v.i][0]
 const text=v.kind==='card'?desc(v.c):v.kind==='relic'?relics[v.i][1]:v.kind==='remove'?'덱에서 필요 없는 카드 1장을 지워 줄게.':v.kind==='belt'?'소지품을 4개까지 들 수 있게 해 줄게.':potions[v.i][1]
 if(typeof I18N!=='undefined'&&I18N.lang!=='ko')return lauSpeak(lauExplainL(v,name,text))
 lauSpeak('「'+name+'」 말이야? '+(v.kind==='remove'||v.kind==='belt'?text:v.kind==='potion'&&LAU_POTION[v.i]?LAU_POTION[v.i]:v.kind==='relic'?lauRelic(v.i):lauBanmal(String(text).replace(/<[^>]+>/g,'')))+(v.price>G.money?LAU_LINES.poor:v.sale?LAU_LINES.sale:G.shopBuys===1?LAU_LINES.loyal:''))
}
// 살 수 없는(disabled) 단추는 포인터 이벤트를 내지 않으므로 좌표로 찾는다.
if(typeof window!=='undefined'&&window.addEventListener)window.addEventListener('pointermove',e=>{if(!G||G.screen!=='shop'||view!=='game'||modal)return;const b=document.elementsFromPoint(e.clientX,e.clientY).find(x=>x.matches&&x.matches('.sh12 [data-a="buy"]'));const j=b?+b.dataset.i:-1;if(j!==lauAt){lauAt=j;if(j>=0)lauExplain(j)}},{passive:true})
function shop(){
 // 1.74 — 상점을 '선반'으로 다시 짰다: 큰 판 하나 안에 카드 선반(5장) / 유물 선반 / 소지품과 서비스 선반. 물건은 세로 타일(메달 아이콘 · 이름 · 짧은 풀이 · 가격표)이고 자세한 풀이는 라우가 말해 준다.
 const it=G.shop
 const state=v=>v.sold?' sold':v.price>G.money?' poor':''
 const price=v=>`<span class="price${v.sale&&!v.sold?' sale':''}${state(v)}">${v.sold?'판매 완료':(v.sale?'<i>특가</i>':'')+ic('coin')+v.price}</span>`
 const tile=(v,j)=>{
  const relic=v.kind==='relic',name=relic?relics[v.i][0]:v.kind==='remove'?'카드 제거':v.kind==='belt'?'약상자 확장':potions[v.i][0]
  const text=shopText(v)
  const icon=relic?'<span class="gicon jewelframe">'+relicIcon(v.i)+'</span>':v.kind==='potion'?potionIcon(v.i):'<span class="pico svc" aria-hidden="true">'+ic(v.kind==='remove'?'deck':'flask')+'</span>'
  return btn('buy',`${v.exclusive?'<em class="sv-only">상점 전용</em>':''}${icon}<b>${name}</b><small>${text}</small>${price(v)}`,'sv-tile'+state(v),`data-i="${j+5}" ${v.sold||G.money<v.price?'disabled':''}`)
 }
 const goods=it.slice(5).map((v,j)=>[v,j]),rel=goods.filter(([v])=>v.kind==='relic'),sun=goods.filter(([v])=>v.kind!=='relic')
 const lab=(en,ko,note,cl,span)=>`<div class="sg-lab ${cl}" style="--span:${span}"><span class="fg-en">${en}</span><h3>${ko}</h3>${note?'<small>'+note+'</small>':''}</div>`
 const left=it.filter(v=>!v.sold).length
 if(lauSay.at!==G.steps){lauSay={at:G.steps,t:lauPick(LAU_LINES.hello[G.hero])}}
 // 1.74 — 상점 격자(.sg): 제목 · 말풍선 · 카드 5칸 · 타일 7칸이 모두 같은 왼쪽 끝과 오른쪽 끝에 맞는다. 카드 줄은 5등분, 아래 줄은 (유물 수 + 소지품·서비스 수)등분이다.
 return `<section class="room shop shop16 sh12 lau sg"><img class="lau-pic" src="art/shop-lau.webp?v=${ART_VER}" alt=""><div class="sg-wrap">
 <header class="sg-head"><div class="sh-title"><small>THE EMPORIUM</small><h2>라우의 골동품점</h2></div><p class="sh-purse">${ic('coin')}<span><small>소지금</small><b>${G.money}</b></span></p></header>
 <div class="lau-say"><b>라우</b><p id="lauline">${lauSay.t}</p></div>
 ${lab('Cards','카드',G.shopBuys>=2?'단골 할인 15% 적용 중':'두 번째로 살 때부터 남은 물건이 15% 할인됩니다.','',5)}
 <div class="sg-cards">${it.slice(0,5).map((v,i)=>`<div class="ware${state(v)}">${card(v.c,'buy',i,'',v.sold||v.price>G.money)}${price(v)}</div>`).join('')}</div>
 <div class="sg-goods" style="--nr:${rel.length};--ns:${sun.length}">${lab('Relics','유물','','r',rel.length)}${rel.map(([v,j])=>tile(v,j).replace('class="sv-tile','class="sv-tile gr')).join('')}${lab('Sundries','소지품과 서비스','남은 물건 '+left+'개','s',sun.length)}${sun.map(([v,j])=>tile(v,j).replace('class="sv-tile','class="sv-tile gs')).join('')}</div>
 <div class="shopexit sh-foot">${!G.traded&&G.potions.length?btn('bag','소지품 매각 · 18금화','quiet padded'):''}${btn('return','상점 나가기','primary padded')}</div></div></section>`
}
function room(){
 const k=G.screen
 if(k==='shop')return shop()
 if(k==='reward')return reward()
 if(k==='upgrade'||k==='remove')return `<section class="room">${header(k==='upgrade'?'강화할 카드 선택':'제거할 카드 선택',k==='upgrade'?'UPGRADE':'REMOVE')}${cardGrid(G.deck,'modify',c=>k==='upgrade'&&(c.up||c.id===DEBT))}${btn('goback','돌아가기','quiet padded')}</section>`
 let contents='',art=11
 if(k==='blessing')return blessingPage()
 if(k==='rest')contents=`${header('잠시의 휴식','A MOMENT OF REST')}<p>체력을 회복하거나 카드 1장을 강화할 수 있습니다. 하나만 고를 수 있습니다.</p>
 ${btn('heal',ic('cup')+`휴식 <small>${has(BR)?"왕관으로 봉인 · ":""}체력 ${Math.ceil(G.max*.3)+(has(17)?12:0)} 회복</small>`,'option',G.hp===G.max||has(BR)?'disabled':'')}
 ${btn('upgrade',ic('star')+'강화 <small>카드 한 장의 효과를 강화합니다</small>','option',G.deck.every(c=>c.up||c.id===DEBT)?'disabled':'')}${has(BR+13)?btn('dig',ic('chest')+'파헤치기 <small>유물 1개를 얻습니다</small>','option'):''}${has(BR+14)?btn('drill',ic('swords')+'단련 <small>이번 판 동안 힘 +1 (지금 +'+(G.drill||0)+')</small>','option'):''}${has(BR+15)?btn('repent',ic('deck')+'참회 <small>카드 1장을 제거합니다</small>','option',G.deck.length<2?'disabled':''):''}${keyBtn(0)}${btn('return','그대로 출발','linkbtn')}`
 if(k==='treasure'){art=1;contents=`${header('봉인된 보석함','TREASURE')}${G.treasure!=null?relicRow(G.treasure):'금화 60개'}${btn('treasure','획득하기','primary wide')}${keyBtn(1)}`}
 if(k==='event'){
  let ev=eventView();art=G.event>=sideStart?sideArt[G.event-sideStart]:G.event>=castStart?G.event-castStart:[15,2,11,7,13,4,12,1,5][G.event%9]
  contents=`${header(ev[0],'ENCOUNTER')}<p>${ev[1]}</p>${ev.slice(2).map(([name,text,k],i)=>btn('choice',`${name}<small>${text}</small>`,'option',`data-i="${i}" ${k==='trace'&&G.money<20||k==='tonic'&&G.potions.length>=potionCap()||k==='quality'&&G.money<45||k==='full'&&G.money<30||k==='buy'&&G.money<38||k==='pharma'&&G.money<40||k==='pet'&&G.hp<=5||k==='rare'&&G.hp<=6||k==='remove'&&G.deck.length<2?'disabled':''}`)).join('')}${btn('return','지나친다','linkbtn')}${btn('glossary','용어집','linkbtn')}`
 }
 return `<section class="room single"><div class="eventbox"><div class="eventart art ${k==="event"&&G.event>=castStart?"castpic":""}" style="--x:${art%4*100/3}%;--y:${Math.floor(art/4)*100/3}%"></div><article>${contents}</article></div></section>`
}
// 1.52 — 이어하기: 장에 들어올 때의 상태(G.ckpt)로 그 장의 첫 지점부터 다시 한다. 한 판에 한 번, 일일 도전에는 없다.
const canRetry=()=>!!G&&G.screen==='defeat'&&!!G.ckpt&&!G.retried&&!G.noRetry&&!G.daily
function checkpoint(){if(!G||G.daily||G.retried)return;const {ckpt,journal,...rest}=G;try{G.ckpt=JSON.stringify(rest)}catch(e){G.ckpt=null}}
function chapterRetry(){if(!canRetry())return;const j=G.journal,pj=G.partialJournal,as=G.assisted;G=JSON.parse(G.ckpt);G.journal=j||[];if(as)G.assisted=true;if(pj)G.partialJournal=true;G.retried=true;G.ckpt=null;G.b=null;G.reward=null;G.screen='map';selected=-1;closeModal();save();render()}
function retryPage(){
 return `<section class="room finale">${header('계약 유예','O N E　M O R E')}<p>${G.act+1}장, ${G.steps}번째 지점에서 체력이 0이 되었습니다.</p><p>${G.act+1}장에 들어올 때의 덱과 유물, 체력으로 이 장의 첫 지점부터 다시 시작할 수 있습니다. 이어하기는 한 판에 한 번만 쓸 수 있습니다.</p>
 <div class="endingbuttons">${btn('deck',ic('deck')+' 지금 덱','quiet padded')}${btn('chapterRetry','이어하기 · '+(G.act+1)+'장 처음부터','primary padded')}${btn('endRun','여기서 끝내기','quiet padded')}</div></section>`
}
function finish(){
 if(canRetry())return retryPage()
 const win=G.screen==='victory'
 return `<section class="room finale">${header(win?'계약 이행':'계약 종료',win?'D A W N':'G A M E　O V E R')}<p>${G.daily?(win?'오늘의 일일 도전을 마쳤습니다. 점수 '+score()+'점.':'일일 도전 '+G.steps+'번째 지점에서 체력이 0이 되어 도전이 끝났습니다. 점수 '+score()+'점.'):win?HERO[G.hero].short+(G.hero?'으로':'로')+' 판을 이겼습니다.':(G.act+1)+'장, '+G.steps+'번째 지점에서 체력이 0이 되어 판이 끝났습니다.'}</p>
 ${G.assisted?'<p>오토 사용 · 수동 통계 제외</p>':''}<p class="seedline">시드 ${seedCode(G.origin)} ${btn('copySeed','복사','quiet small')}${G.custom?' · 커스텀 '+G.custom.map(k=>MODS.find(m=>m[0]===k)[1]).join(', '):''}${G.seeded?' · 시드 지정':''}</p><div class="legacyend"><p>${ic('bell')} 인장 +${G.sealGain||0} · 보유 ${legacy.seals[G.hero]}　${btn('legacy','유산 강화 〉','linkbtn')}</p><p>${(legacy.keep[G.hero]||[]).length?'유품 · '+legacy.keep[G.hero].map(c=>spec(c).name+(c.up?'+':'')).join(', '):'유품을 남기면 다음 판의 시작 덱에 들어갑니다.'}　${btn('bequestPick','유품 고르기 〉','linkbtn')}</p></div>${G.daily?'<p>일일 도전 '+G.daily+' · '+score()+'점</p>':''}<div class="results">${(()=>{const total=G.totalNodes??15*LAST;return [['도달 지점',G.steps+' / '+total,'map',G.steps/total],['처치한 적',G.stats.kills,'swords',Math.min(1,G.stats.kills/40)],['강적',G.stats.elites||0,'crown',Math.min(1,(G.stats.elites||0)/6)],['사용한 카드',G.stats.plays,'deck',Math.min(1,G.stats.plays/400)],['누적 피해',G.stats.damage,'heart',Math.min(1,G.stats.damage/4000)]].map(([l,v,i,p])=>`<div>${ic(i)}<small>${l}</small><b>${v}</b><i class="meterbar"><em style="width:${Math.round(p*100)}%"></em></i></div>`).join('')})()}</div>
 <div class="endingbuttons">${btn('deck',ic('deck')+' 최종 덱','quiet padded')}${G.daily?btn('title','타이틀로','primary padded'):btn('restart','새 게임','primary padded')+btn('title','타이틀로','quiet padded')}</div></section>`
}
function save(){
 if(!G||view!=='game')return
 discover();checkAchv()
 if(['victory','defeat'].includes(G.screen)&&!canRetry()){
  if(!G.recorded){if(!G.custom&&!G.seeded)awardLegacy();else G.sealGain=0;if(G.daily&&!G.assisted)write('best'+G.daily,Math.max(score(),read('best'+G.daily,0)));if(!G.daily&&!G.assisted&&!G.custom&&!G.seeded&&G.screen==='victory'&&G.diff>=0){unlocks[G.hero]=Math.max(unlocks[G.hero],Math.min(20,(G.asc||0)+1));write('asc3',unlocks)}G.recorded=true;records.unshift({ruleset:G.ruleset||6,custom:G.custom||null,seeded:!!G.seeded,legacy:!!(G.legacy&&(Object.values(G.legacy.lv).some(Boolean)||G.legacy.keep.length)),assisted:!!G.assisted,retried:!!G.retried,blessing:G.blessing,journal:G.journal,partial:G.partialJournal,origin:G.origin,act:G.act,daily:G.daily,score:score(),asc:G.asc,hidden:G.hidden,hero:G.hero,diff:G.diff,steps:G.steps,win:G.screen==='victory',time:Date.now(),stats:G.stats,deck:G.deck,relics:G.relics});records=records.slice(0,40);if(!write('records',records))toast('기록을 저장할 공간이 부족합니다.');ledger()}
  saved=null;write('run',null)
 }else{saved=G;write('run',G)}
}
function render(transition=true){
 let screen=view==='game'?G.screen:view
 document.body.dataset.screen=screen
 document.body.dataset.hero=view==='game'&&G?G.hero:view==='library'?libraryHero:hero // 1.74 — 주인공에 따라 판 색이 바뀐다(시엘 남색, 세바스찬 와인)
 // 1.93 — 3·5·6·7·8장은 전용 배경을 쓴다(data-arc). 일일 도전은 장이 섞이므로 예전 배경 그대로다.
 const arcNow=Math.min(G?.act||0,LAST-1),ownBg=view==='game'&&G&&!G.dailyMap&&[2,4,5,6,7].includes(arcNow)
 document.body.dataset.arc=ownBg?arcNow:''
 document.body.dataset.act=ownBg?0:[0,1,1,2,1,2,0,2][arcNow]
 document.body.classList.toggle('reduce',!prefs.fx)
 document.body.classList.toggle('large-text',!!prefs.largeText)
 document.body.classList.toggle('low-power',!!prefs.lowPower)
 const pure=['title','choose','story','victory','defeat'].includes(screen)
 app.innerHTML=(pure?'':hud())+(screen==='title'?title():screen==='choose'?choose():screen==='story'?story():screen==='map'?mapPage():screen==='combat'?combat():['defeat','victory'].includes(screen)?finish():room())
 if(deckDecision()){
  const room=$('.room')
  const note='<div class="picknote" role="status">전투 오토 켜짐 · 선택은 직접 하고, 다음 전투부터 자동으로 진행합니다.</div>'
  if(room)(room.querySelector('article')||room).insertAdjacentHTML('afterbegin',note)
 }
 if(screen==='story'&&autoMode)app.insertAdjacentHTML('beforeend','<div class="storyauto">'+autoButton()+'</div>')
 if(transition)animate($('main>section'),[{opacity:0,translate:'0 8px'},{opacity:1,translate:'0 0'}],310)
 if(screen==='map')scrollMap()
 if(typeof coachCheck==='function')setTimeout(()=>{coachCheck();learnScan()},transition?360:30)
 fitRelics()
 if(screen==='combat'){currentEntry();fitHandText()}
 if(screen==='combat'&&transition)$$('.hand .card').forEach((e,i)=>animate(e,[{translate:'-100px 90px',opacity:0},{translate:'0 0',opacity:1}],240,i*43))
 save()
}
function scrollMap(){let el=$('.mapscroll');if(el){el.scrollLeft=Math.max(0,(G.floor+1)/(G.map.length-1)*el.scrollWidth-el.clientWidth*.34);el.scrollTop=Math.max(0,(G.floor+1)/(G.map.length-1)*el.scrollHeight-el.clientHeight*.34)}}
// 13.0(14.3) — 승천 단계별 규칙(한 줄씩)
const ascRules=['장마다 일반 전투 하나가 강적으로 바뀝니다.','장 사이 회복률이 35%로 줄어듭니다.','불꽃 강적의 체력이 40% 많아집니다(기본 25%).','강적이 방어도 5를 가지고 시작합니다.','시작 금화가 30 줄어듭니다.','체력 90%로 시작합니다.','일반 전투 금화가 5 줄어듭니다.','적의 힘 +1. 상점 물가가 15% 오릅니다.','보스가 방어도 10을 가지고 시작합니다.','시작 덱에 저주 「미납된 대가」 1장이 들어갑니다.','공명에 필요한 카드가 6장·10장으로 늘어납니다.','파훼에 대응 조건 3회가 필요합니다.','강적이 버린 더미에 얽힌 실 1장을 넣습니다.','특수 행동 주기가 4턴에서 3턴으로 짧아집니다.','시작 소지품이 없습니다.','적의 힘 +1(누적 +2). 보스가 버린 더미에 얽힌 실 1장을 넣습니다.','일반 적이 네 행동 중 세 번째에 방어하며 공격합니다.','강적이 네 행동 중 세 번째에 방어하며 공격합니다.','보스가 네 행동 중 세 번째에 방어하며 공격합니다.','보스 힘 +2. 마지막 장의 시엘 팬텀하이브가 부활할 때 체력이 160입니다.']
// 14.2 — 용어집. 게임 안의 낱말은 이 표의 이름으로 통일하고, 밑줄 친 낱말을 누르면 뜻이 뜬다.
const TERMS={
 '피해':'적이나 주인공의 체력을 깎는 수치입니다. 방어도가 먼저 깎입니다.',
 '방어도':'이번 턴에 받는 피해를 먼저 막아 주는 수치입니다. 턴이 바뀌면 사라집니다.',
 '체력':'0이 되면 패배합니다. 전투가 끝나도 회복되지 않습니다.',
 '에너지':'카드를 낼 때 쓰는 자원입니다. 매 턴 3으로 다시 채워집니다.',
 '힘':'공격 카드 피해가 그 수치만큼 늘어납니다.',
 '약화':'공격 피해가 25% 줄어듭니다. 턴마다 1씩 줄어듭니다.',
 '취약':'받는 피해가 50% 늘어납니다. 턴마다 1씩 줄어듭니다.',
 '표식':'시엘의 기본 능력입니다. 표식이 있는 적은 타격마다 표식 수만큼 피해를 더 받습니다.',
 '출혈':'적이 행동할 때 출혈 수만큼 피해를 받고 출혈이 1 줄어듭니다.',
 '기절':'그 턴 동안 적이 행동하지 못합니다.',
 '반격':'적에게 맞을 때마다 반격 수치만큼 되돌려 줍니다.',
 '통찰':'시엘이 모으는 자원입니다(최대 9). 일부 카드가 통찰을 써서 큰 피해를 냅니다.',
 '명령':'시엘의 전투 목표입니다. 3턴 안에 달성하면 보상을 받습니다.',
 '추격':'세바스찬의 기본 능력입니다. 한 턴에 카드를 3장 낼 때마다 모든 적에게 피해 3을 줍니다.',
 '마성':'세바스찬이 전투 중에 쌓는 힘입니다(최대 6). 스스로는 효과가 없고, 「마성 1마다 피해를 줍니다」·「마성 1마다 방어도를 얻습니다」 카드가 쌓인 만큼 강해집니다. 써도 줄어들지 않고 전투가 끝날 때까지 남습니다.',
 '사용인':'시엘을 돕는 저택 사람들입니다. 수에 비례해 공격과 방어도가 강해집니다.',
 '예약 피해':'다음 턴이 시작될 때 모든 적에게 들어가는 피해입니다.',
 '예약 방어도':'다음 턴이 시작될 때 얻는 방어도입니다.',
 '소멸':'낸 뒤 이번 전투에서 사라집니다. 버린 더미로 가지 않습니다.',
 '보존':'턴이 끝나도 버리지 않고 손에 남습니다.',
 '버린 더미':'쓰거나 버린 카드가 모이는 곳입니다. 뽑을 카드가 떨어지면 섞어서 다시 씁니다.',
 '저주':'쓸 수 없거나 손해를 주는 카드입니다. 상점·휴식처·사건에서 지울 수 있습니다.',
 '얽힌 실':'쓸 수 없는 방해 카드입니다. 턴이 끝나면 소멸합니다.',
 '미납된 대가':'손에 남은 채 턴이 끝나면 체력 2를 잃는 저주입니다.',
 '의심':'쓸 수 없는 저주 카드입니다. 손에 남은 채 턴이 끝나면 약화 1을 받습니다. 적이 약화를 걸 때 버린 더미에 들어옵니다.',
 '족쇄':'비용 1을 내고 써야 사라지는 방해 카드입니다. 효과는 없습니다. 2장부터 적이 취약을 거는 공격을 하면 막아 내도 뽑을 더미에 들어옵니다.',
 '악몽':'쓸 수 없는 방해 카드입니다. 뽑으면 에너지 1을 잃고, 턴이 끝나면 소멸합니다. 보스의 체력이 절반 아래로 처음 내려갈 때, 3장부터는 강적의 체력이 절반 아래로 처음 내려갈 때에도 뽑을 더미에 들어옵니다.',
 '핏자국':'1장의 방해 카드입니다. 쓸 수 없고, 손에 남은 채 턴이 끝나면 체력 2를 잃습니다.',
 '매운 연기':'2장의 방해 카드입니다. 쓸 수 없고, 손에 남은 채 턴이 끝나면 취약 1을 받습니다.',
 '눈속임':'3장의 방해 카드입니다. 뽑으면 손에 있는 다른 카드 1장을 무작위로 버리고, 턴이 끝나면 소멸합니다.',
 '누명':'4장의 방해 카드입니다. 쓸 수 없고, 손에 남은 채 턴이 끝나면 다음 턴에 에너지를 1 덜 받습니다.',
 '물린 자국':'5장의 방해 카드입니다. 뽑으면 체력 2를 잃고, 턴이 끝나면 소멸합니다.',
 '반성문':'6장의 방해 카드입니다. 비용 2를 내고 써야 사라지고, 효과는 없습니다.',
 '독안개':'7장의 방해 카드입니다. 뽑으면 약화 1을 받고, 턴이 끝나면 소멸합니다.',
 '채혈':'8장의 방해 카드입니다. 쓸 수 없고, 손에 남은 채 턴이 끝나면 체력 3을 잃고 모든 적이 체력 3을 회복합니다.',
 '장별 방해 카드':'장마다 고유한 방해 카드가 하나씩 있습니다. 보스와 강적, 그리고 일부 일반 적이 정해진 차례의 행동에 붙여서 버린 더미에 1장을 넣습니다. 그 행동의 예고에 카드 이름이 함께 보이고, 방어도로 막아도 들어옵니다. 전투가 끝나면 사라집니다.',
 '압수':'기록관 보스가 손의 카드를 빼앗습니다. 먼저 쓰면 피할 수 있습니다.',
 '계통':'카드의 전략 갈래입니다. 카드를 얻어야 도감에 기록됩니다.',
 '연계':'한 턴에 계통 카드 두 장을 이어 내면 턴마다 한 번 추가 효과가 발동합니다.',
 '공명':'같은 계통 카드가 덱에 5장 이상이면 전투 첫 턴에 효과가 나고, 9장 이상이면 두 배가 됩니다(승천 11부터 6장·10장).',
 '공명 보너스':'공명 중인 계통 카드를 한 턴에 두 번째 낼 때부터 받는 추가 피해 또는 방어도입니다.',
 '특수 행동':'보스와 강적이 몇 턴마다 쓰는 강한 행동입니다. 적 머리 위에 예고됩니다.',
 '대응 조건':'특수 행동 턴에 맞추면 그 행동이 약공격으로 바뀌는 조건입니다.',
 '파훼':'대응 조건을 두 번(승천 12부터 세 번) 맞추면 적이 그 턴 기절하고 취약 2를 받습니다. 보스마다 추가 효과가 있습니다.',
 '강적':'일반 전투보다 강한 적입니다. 이기면 유물을 줍니다.',
 '불꽃 강적':'장마다 하나 있는 더 강한 강적입니다. 이기면 유물 1개와 금화 40을 더 받습니다.',
 '현상금':'◆ 표시 갈림길입니다. 적이 강하지만 보상이 큽니다.',
 '안식':'✦ 표시 갈림길입니다. 들어갈 때 체력을 조금 회복합니다.',
 '소지품':'전투 중에 쓰는 일회용 물건입니다. 기본 3칸입니다.',
 '유물':'가지고 있는 동안 계속 효과를 주는 물건입니다.',
 '유물 조합':'이름이 같은 갈래인 유물을 2개 모으면 추가 효과가 켜집니다.',
 '인장':'판이 끝날 때 받는 영구 재화입니다. 유산 강화에 씁니다.',
 '유산':'인장으로 사는 영구 강화입니다. 주인공별로 저장됩니다.',
 '유품':'판이 끝날 때 골라 다음 판의 시작 덱에 넣는 카드입니다.',
 '승천':'일반 난이도를 깬 뒤 열리는 추가 난이도입니다. 단계마다 규칙이 하나씩 더해집니다.',
 '품위':'이번 전투 동안 카드로 얻는 방어도가 그 수치만큼 늘어납니다.',
 '가호':'약화·취약·기절을 한 번 막아 줍니다. 3장부터 강적과 보스도 가호 1을 가지고 시작합니다.',
 '소환':'세 번째 턴마다 그림자 하수인을 불러내는 적입니다.',
 '분열':'체력이 절반 아래로 내려가면 남은 체력을 나눠 분신을 만드는 적입니다.',
 '오염':'공격할 때마다 뽑을 더미에 얽힌 실을 섞는 적입니다.',
 '시드':'판의 지도와 보상을 정하는 번호입니다. 같은 시드는 같은 판으로 시작합니다.',
 '업적':'특별한 목표를 이루면 기록됩니다. 일부는 커스텀 모드 규칙을 엽니다.',
 '커스텀 모드':'규칙을 골라 즐기는 판입니다. 통계와 해금에는 반영되지 않습니다.',
 '가안':'정식 그림이 나오기 전까지 임시로 쓰는 그림입니다.'
}
const termKeys=Object.keys(TERMS).sort((a,b)=>b.length-a.length)
const termRe=new RegExp('('+termKeys.join('|')+')','g')
function kw(html){if(typeof I18N!=='undefined'&&I18N.lang!=='ko')return html;
 // 태그 밖의 글자만 바꾼다. 한 문장에서 같은 낱말은 처음 한 번만 밑줄을 긋는다.
 // 버튼과 제목 안은 건드리지 않는다(누르면 설명 대신 원래 동작이 일어나야 한다).
 const seen=new Set;let skip=0
 return String(html).split(/(<[^>]+>)/).map(part=>{
  if(part.startsWith('<')){if(/^<(button|h[1-3])\b/i.test(part))skip++;else if(/^<\/(button|h[1-3])>/i.test(part))skip=Math.max(0,skip-1);return part}
  return skip?part:part.replace(termRe,m=>seen.has(m)?m:(seen.add(m),`<u class="kw" data-kw="${m}">${m}</u>`))
 }).join('')
}
function termPop(el){
 document.querySelector('.termpop')?.remove()
 const t=el.dataset.kw,box=document.createElement('div');box.className='termpop';box.setAttribute('data-noi18n','');box.innerHTML=`<b>${t}</b><p>${termText(t)}</p>`
 document.body.append(box)
 const r=el.getBoundingClientRect(),w=Math.min(300,innerWidth-24)
 Object.assign(box.style,{width:w+'px',left:Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px',top:(r.bottom+8+120>innerHeight?r.top-8-box.offsetHeight:r.bottom+8)+'px'})
 setTimeout(()=>addEventListener('pointerdown',()=>box.remove(),{once:true}),0)
}
// 17.5 — 화면에 그려진 글자에서 게임 용어를 찾아 밑줄을 긋는다(버튼·카드 안도 포함). 마우스를 올리면 뜻이 뜬다.
// 누구나 아는 말(피해·체력·에너지 등)은 밑줄을 긋지 않고 용어집에만 둔다.
const TERM_PLAIN=new Set(['피해','체력','에너지','시드','업적','가안'])
// 1.92 — 번역판: 번역된 용어 이름으로 밑줄을 긋고, 풀이도 번역해서 보인다(사전이 준비된 뒤에 한 번 만든다).
let termsL=null,markReL=null
function termsLocal(){
 if(termsL||typeof I18N==='undefined'||I18N.lang==='ko'||!I18N.ready)return termsL
 termsL={};const HAN=/[가-힣]/
 for(const k of termKeys){if(TERM_PLAIN.has(k))continue;const n=I18N.tr(k),d=I18N.tr(TERMS[k]);if(n&&!HAN.test(n)&&d&&!HAN.test(d)&&n.length>1&&!termsL[n])termsL[n]=d}
 const names=Object.keys(termsL).sort((a,b)=>b.length-a.length).map(x=>x.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
 markReL=names.length?new RegExp(I18N.lang==='en'?'(?<![A-Za-z])('+names.join('|')+')(?![A-Za-z])':'('+names.join('|')+')','g'):null
 return termsL
}
const termText=t=>typeof I18N!=='undefined'&&I18N.lang!=='ko'?(termsLocal()||{})[t]:TERMS[t]
const markRe0=new RegExp('('+termKeys.filter(k=>!TERM_PLAIN.has(k)&&k!=='힘').join('|')+'|(?<![가-힣])힘(?![가-힣])|(?<![가-힣])힘(?=[을이은도과의][^가-힣]))','g')
const MARK_SKIP='.kw,.langsw,.lau-say b,[data-noi18n],.ei-st>b,.foesay,.dy-flow,.rc-chips,.cg-mode,.set-row b,.hp-st b,.dy-hero,.lg-stat em,.pf-tile,.pf-style,.actsub,.ordbubble .ow,.ordbubble .oq,.titletile,.tabs,h1,h2,h3,dt,.glossary,.termpop,.titlemark,.hud .location,script,style,textarea,input,.learn b,.coach b,.heading'
function markTerms(root){
 if(!root||typeof document.createTreeWalker!=='function')return
 const markRe=typeof I18N!=='undefined'&&I18N.lang!=='ko'?(termsLocal(),markReL):markRe0;if(!markRe)return
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT),list=[]
 for(let n;n=w.nextNode();){if(n.nodeValue.length>1&&n.parentElement&&!n.parentElement.closest(MARK_SKIP)){markRe.lastIndex=0;if(markRe.test(n.nodeValue))list.push(n)}}
 for(const n of list){
  const seen=new Set,frag=document.createDocumentFragment();let last=0,t=n.nodeValue;markRe.lastIndex=0
  for(let m;m=markRe.exec(t);){
   if(seen.has(m[0]))continue
   seen.add(m[0]);frag.append(t.slice(last,m.index))
   const u=document.createElement('u');u.className='kw';u.dataset.kw=m[0];u.textContent=m[0];frag.append(u);last=m.index+m[0].length
  }
  frag.append(t.slice(last))
  // flex·grid 칸 안에서는 낱말이 따로 떨어진 칸이 되므로, 한 덩어리로 묶어 원래 줄바꿈을 지킨다.
  const disp=getComputedStyle(n.parentElement).display
  if(/flex|grid/.test(disp)){const wrap=document.createElement('span');wrap.className='kwrun';wrap.append(frag);n.replaceWith(wrap)}else n.replaceWith(frag)
 }
}
let markQueued=false
function queueMark(){
 if(markQueued||(typeof I18N!=='undefined'&&I18N.lang!=='ko'&&!I18N.ready))return
 markQueued=true
 requestAnimationFrame(()=>{markQueued=false;try{markTerms(app);markTerms(ov)}catch(err){console.error(err)}})
}
if(typeof MutationObserver==='function'&&typeof requestAnimationFrame==='function'){
 try{const mo=new MutationObserver(queueMark);const mopt={childList:true,subtree:true,characterData:typeof I18N!=='undefined'&&I18N.lang!=='ko'};mo.observe(app,mopt);mo.observe(ov,mopt)}catch{}
 let hoverKw=null
 document.addEventListener('pointerover',e=>{
  if(e.pointerType!=='mouse')return
  const el=e.target.closest?.('.kw')
  if(el===hoverKw)return
  hoverKw=el
  if(el&&termText(el.dataset.kw))termPop(el);else document.querySelector('.termpop')?.remove()
 })
}
// 14.3 — 튜토리얼(화면별 안내 말풍선)과 '처음 보는 말' 풀이. 진행은 coach14에 저장한다.
let coach=read('coach14',null)
if(!coach||typeof coach!=='object')coach={on:true,done:{},learned:{}}
const saveCoach=()=>write('coach14',coach)
// 17.5 — 전투 안내에 소지품 단계(combat8)가 늘었다. 이미 전투 안내를 끝까지 본 사람에게는 다시 띄우지 않는다.
if(coach.done?.combat7&&!coach.done.combat8){coach.done.combat8=true;saveCoach()}
const COACH={
 blessing:[['.eventbox article','여왕의 친서','판을 시작하기 전에 혜택 하나를 고릅니다. 체력, 금화, 유물, 희귀 카드 중 지금 덱에 필요한 것을 고르십시오.']],
 map:[['.board','지도','지점을 하나씩 골라 나아갑니다. 빛나는 지점이 지금 갈 수 있는 곳이고, 장의 끝에는 보스가 있습니다.'],
  ['.legend','지도 읽는 법','칼은 전투, 해골은 강적(강하지만 유물을 줌), 찻잔은 휴식, 주머니는 상점, 상자는 보물, ?는 사건이나 미지입니다. 노드 위의 ●가 많을수록 위험합니다. ◎ 경로 예측을 누르면 앞길에 무엇이 있는지 볼 수 있습니다.']],
 combat:[['.player .meter','체력과 방어도','왼쪽이 주인공입니다. 붉은 막대가 체력이고, 방어도는 이번 턴에 받는 피해를 먼저 막아 줍니다. 방어도는 턴이 바뀌면 사라집니다.'],
  ['.energy','에너지','매 턴 에너지 3으로 시작합니다. 카드 왼쪽 위 숫자가 그 카드를 내는 데 드는 에너지입니다.'],
  ['.hand','손패','카드를 누르면 고르고, 공격 카드는 이어서 적을 누르면 냅니다. 적에게 끌어다 놓아도 됩니다.'],
  ['.foe .intent','적의 예고','적 머리 위의 표시는 다음 행동입니다. 붉은 칸은 공격이고 숫자가 피해입니다.'],
  ['.player .marks','예상 피해','지금 턴을 끝내면 받을 피해입니다. 방어도 카드로 줄이거나, 적을 먼저 쓰러뜨리십시오.'],
  ['.endturn','턴 종료','낼 카드를 다 냈으면 누릅니다. 남은 손패는 버린 더미로 가고, 적이 행동합니다.'],
  ['.brief','주인공의 힘',()=>G.hero?'세바스찬은 한 턴에 카드를 3장 낼 때마다 모든 적에게 피해 3을 주는 추격이 있습니다. 반격은 적에게 맞을 때 그 수치만큼 되돌려 줍니다. 왼쪽 위의 이 칸 맨 윗줄에 시엘의 명령이 뜹니다. 3턴 안에 달성하면 카드 1장을 뽑습니다. 칸을 누르면 적의 특수 행동도 볼 수 있습니다.':'시엘은 매 턴 통찰 1을 모으고, 홀수 턴마다 모든 적에게 표식 1을 남깁니다. 표식이 있는 적은 타격마다 표식 수만큼 피해를 더 받습니다. 왼쪽 위의 이 칸 맨 윗줄에 이번 전투의 명령이 뜹니다. 3턴 안에 달성하면 보상을 받습니다. 칸을 누르면 적의 특수 행동도 볼 수 있습니다.'],
  ['.turnline .circle','모르는 말이 나오면','? 버튼의 용어집에서 모든 용어를 찾아볼 수 있습니다. 밑줄 친 낱말에 마우스를 올리면 바로 뜻이 뜹니다.'],
  ['.belt','소지품','전투 화면의 이 칸에 가진 소지품이 보입니다. 누르면 효과를 확인하고 바로 쓸 수 있습니다. 에너지가 들지 않고, 한 번 쓰면 사라집니다.']],
 reward:[['.reward .cardgrid','카드 보상','덱에 넣을 카드를 한 장 고릅니다. 건너뛰어도 괜찮습니다. 덱이 얇을수록 좋은 카드를 자주 뽑습니다. 카드 아래 공명 표시는 같은 계통 카드가 몇 장 모였는지 알려 줍니다.']],
 rest:[['.room','휴식처','체력을 최대치의 30% 회복하거나, 카드 1장을 강화합니다. 강화한 카드는 이름 뒤에 +가 붙고 더 강해집니다.']],
 shop:[['.merch','상점','카드, 유물, 소지품을 사고 카드를 지울 수 있습니다. 한 상점에서 두 번째로 사면 남은 물건이 15% 싸집니다.']],
 event:[['.eventbox article','사건','선택지마다 대가와 보상이 다릅니다. 아래 작은 글씨를 읽고 고르십시오. 모르는 말은 용어집에 있습니다.']]
}
function coachCheck(){
 document.querySelector('.coach')?.remove();$$('.coachspot').forEach(e=>e.classList.remove('coachspot'))
 if(!coach.on||autoMode&&!deckDecision()||modal||!G||view!=='game')return
 const list=COACH[G.screen];if(!list)return
 const k=list.findIndex((_,i)=>!coach.done[G.screen+i]);if(k<0)return
 const [sel,title,text]=list[k],target=$(sel)
 if(!target){coach.done[G.screen+k]=true;saveCoach();return coachCheck()}
 target.classList.add('coachspot')
 const box=document.createElement('div');box.className='coach'
 box.innerHTML=`<small>안내</small><b></b><p></p><div>${btn('coachNext','확인','primary small')}${btn('coachOff','안내 끄기','quiet small')}</div>`
 box.querySelector('b').textContent=title;box.querySelector('p').textContent=typeof text==='function'?text():text
 document.body.append(box)
 const r=target.getBoundingClientRect(),w=Math.min(340,innerWidth-24),h=box.offsetHeight
 // 화면 아래쪽 대상(손패·주인공)은 말풍선을 위에 띄워 카드를 가리지 않는다.
 const below=r.top+r.height/2<innerHeight*.45&&r.bottom+12+h<innerHeight,top=below?r.bottom+12:Math.max(12,r.top-12-h)
 Object.assign(box.style,{width:w+'px',left:Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px',top:Math.min(innerHeight-h-12,top)+'px'})
}
// 전투·보상 중 처음 나온 용어를 한 번씩 풀어 준다.
let learnQueue=[],learnTimer=0
function learnScan(){
 if(!coach.on||!G||view!=='game')return
 const found=new Set,b=G.b
 if(G.screen==='combat'&&b){
  if(b.block)found.add('방어도');if(b.clue)found.add('통찰');if(b.counter)found.add('반격');if(b.weak)found.add('약화');if(b.vul)found.add('취약');if(b.lead!=null)found.add('연계');if((b.reso||[]).some(Boolean))found.add('공명')
  for(const e of alive()){if(e.mark)found.add('표식');if(e.bleed)found.add('출혈');if(e.weak)found.add('약화');if(e.vul)found.add('취약');if(e.stun)found.add('기절');if(challenge(e))found.add('특수 행동'),found.add('대응 조건');if(e.broke)found.add('파훼')}
  for(const c of b.hand){if(c.id===THREAD)found.add('얽힌 실');if(c.id===DEBT)found.add('미납된 대가');if(c.id===DOUBT)found.add('의심');if(c.id===SHACKLE)found.add('족쇄');if(c.id===NIGHTMARE)found.add('악몽');if(c.id>=HEX0)found.add(spec(c).name);if(c.held)found.add('보존');if(c.seized)found.add('압수');desc(c).replace(termRe,m=>{found.add(m);return m})}
  if(G.hero&&b.played>=3)found.add('추격')
 }
 if(G.screen==='reward')for(const c of G.reward.cards)desc(c).replace(termRe,m=>{found.add(m);return m})
 for(const t of found)if(!coach.learned[t]&&!learnQueue.includes(t))learnQueue.push(t)
 showLearn()
}
function showLearn(){
 if($('.learn')||$('.coach')||!learnQueue.length)return
 const t=learnQueue.shift();coach.learned[t]=true;saveCoach()
 const box=document.createElement('div');box.className='learn';box.innerHTML='<small>처음 보는 말</small><b></b><p></p><em></em>';box.setAttribute('role','button');box.tabIndex=0
 box.querySelector('b').textContent=t;box.querySelector('p').textContent=TERMS[t]
 box.querySelector('em').textContent='확인'
 // 15.0 — 저절로 사라지지 않는다. 직접 눌러야 다음 풀이로 넘어간다.
 const next=e=>{e?.stopPropagation();box.remove();clearTimeout(learnTimer);sound('click');setTimeout(showLearn,120)}
 box.addEventListener('click',next);box.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();next(e)}})
 document.body.append(box);clearTimeout(learnTimer)
}
// 14.4 — 시드 입력, 커스텀 모드, 업적. 시드·커스텀 판은 승천 해금·유산·통계(ledger13)에서 뺀다.
let customSeed='',customMods=[],exportText='',importData=null
// 1.90 — 저장 옮기기. 현재 선택한 저장 영역의 게임 항목을 내보낸다(run·records·prefs·legacy13·achv14·coach14·ledger13·asc3 등).
const SAVE_TAG='PGO2:',OLD_SAVE_TAG='PGO1:'
const localized=(ko,en,ja)=>({en,ja})[typeof I18N==='undefined'?'ko':I18N.lang]||ko
const badSave=()=>localized('저장 데이터가 손상됐거나 지원하지 않는 형식입니다.','Invalid or unsupported save data.','セーブデータが破損しているか、未対応の形式です。')
const fileError=()=>localized('파일을 읽을 수 없습니다. 저장 장치를 확인해 주십시오.','Unable to read the file. Check the drive.','ファイルを読み込めません。保存先を確認してください。')
const MAX_BACKUP=16*1024*1024
function b64enc(t){const b=new TextEncoder().encode(t);let s='';for(let i=0;i<b.length;i+=0x8000)s+=String.fromCharCode.apply(null,b.subarray(i,i+0x8000));return btoa(s)}
function b64dec(t){const s=atob(t),b=new Uint8Array(s.length);for(let i=0;i<s.length;i++)b[i]=s.charCodeAt(i);return new TextDecoder().decode(b)}
// Keep save failures separate from short combat messages. The saved turn
// comes from storage, not from the live game object that advances in memory.
function warnLeaving(e){e.preventDefault();e.returnValue=true}
function saveStatus(){
 const note=$('#save-warning'),failed=SaveStore.unsaved||SaveStore.conflict
 note.hidden=!failed
 document.body.classList.toggle('save-failed',failed)
 removeEventListener('beforeunload',warnLeaving)
 if(!failed){note.replaceChildren();return}
 if(SaveStore.unsaved||view==='game')addEventListener('beforeunload',warnLeaving)
 if(SaveStore.conflict){
  note.innerHTML='<strong>'+localized('다른 탭에서 저장 변경','Save changed','別タブで変更')+'</strong>'+
   '<span>'+localized('이 탭의 기록은 파일로 보관하십시오.','Export this tab before reloading.','再読み込み前に書き出してください。')+'</span>'+
   btn('reloadSave',localized('새로고침','Reload','再読み込み'))+btn('saveExport',localized('내보내기','Export','書き出す'))
  return
 }
 const old=SaveStore.runPending?read('run',null):null
 const turn=old?.screen==='combat'?old.b.turn:null
 const label=SaveStore.runPending?localized('자동 저장 실패','Autosave failed','自動保存失敗'):localized('저장 실패','Save failed','保存失敗')
 const detail=turn==null?'':localized('마지막 저장 '+turn+'턴','Saved turn '+turn,'保存済み '+turn+'ターン')
 note.innerHTML='<strong>'+label+'</strong>'+(detail?'<span>'+detail+'</span>':'')+
  btn('retrySave',localized('재시도','Retry','再試行'))+btn('saveExport',localized('내보내기','Export','書き出す'))
}
function recoveryDialog(){
 const options=SaveStore.choices.map(({run,records},i)=>{
  const info=run?HERO[run.hero].short+' · '+localized((run.act+1)+'장','Act '+(run.act+1),(run.act+1)+'章')+' · HP '+run.hp+
    (run.screen==='combat'?localized(' · '+run.b.turn+'턴',' · Turn '+run.b.turn,' · '+run.b.turn+'ターン'):''):localized('진행 중인 판 없음','No active run','プレイ中のデータなし')
  return btn('recoverSlot','<b>'+ (i+1)+'. '+info+'</b><small>'+localized('기록 '+records+'판',records+' records','記録 '+records+'件')+'</small>','option','data-i="'+i+'"')
 })
 dialog('recover',localized('저장 복구','Recover a save','セーブの復旧'),'<p>'+localized('저장 위치를 확인할 수 없습니다. 사용할 기록을 선택하십시오. 다른 기록은 지우지 않습니다.','Choose the save to reconnect. The other saves will be kept.','使用するセーブを選択してください。他のデータは削除しません。')+'</p>'+options.join(''))
 ov.querySelector('[data-a="close"]')?.remove()
}
function packSave(){
 try{
  const live=view==='game'&&G&&!['victory','defeat'].includes(G.screen)?G:null
  const d=SaveStore.backup(BUILD,today(),live)
  return d?SAVE_TAG+b64enc(JSON.stringify(d)):''
 }catch{return ''}
}
function unpackSave(text){
 try{
  if(typeof text!=='string'||text.length>MAX_BACKUP)return null
  const t=text.replace(/\s+/g,'')
  const version=t.startsWith(SAVE_TAG)?2:t.startsWith(OLD_SAVE_TAG)?1:0
  if(!version)return null
  const d=JSON.parse(b64dec(t.slice(SAVE_TAG.length)))
  return d?.v===version?SaveStore.inspect(d):null
 }catch{return null}
}
const partialNote=()=>localized('일부 항목을 읽지 못했습니다. 이 부분 복구본은 자료 보관용이며 전체 저장으로 불러올 수 없습니다.','Some entries could not be read. This partial recovery file is for reference only and cannot replace a save.','一部の項目を読み込めませんでした。この部分復旧ファイルは保管用で、セーブ全体の置き換えには使えません。')
const saveConflict=()=>localized('이 탭의 기록을 먼저 내보낸 뒤 재시도하거나 새로고침하십시오.','Export this tab first, then retry or reload.','このタブを書き出してから再試行するか、再読み込みしてください。')
function saveInfo(d){
 if(!d)return '저장 없음'
 const get=k=>d.data[k]===undefined?null:JSON.parse(d.data[k])
 const rec=get('records'),leg=get('legacy13'),run=get('run'),levels=get('asc3')
 const parts=['기록 '+(rec?.length??0)+'판']
 if(leg)parts.push('인장 '+leg.seals)
 if(levels)parts.push(localized('승천','Ascension','昇天')+' '+levels.join(' / '))
 parts.push(run?'진행 중인 판 있음('+HERO[run.hero].short+' · '+(Math.min(run.act,LAST-1)+1)+'장)':'진행 중인 판 없음')
 return parts.join(' · ')
}
function applySave(d){
 return d.kind==='settings'?SaveStore.restoreSettings(d):SaveStore.replace(d)
}
async function confirmImport(d){
 locked=true
 stopAuto(false)
 let ok=false
 try{
  // Serialize imports from cooperating browser tabs. The store rechecks the
  // selected slot and its contents inside the lock, including after staging.
  ok=navigator.locks?.request?await navigator.locks.request('pgo.import',()=>applySave(d)):applySave(d)
 }catch{}
 if(ok){
  saveStatus()
  toast('저장을 불러왔습니다. 화면을 다시 엽니다.')
  setTimeout(()=>location.reload(),600)
 }else{
  locked=false
  saveStatus()
  toast(SaveStore.unsaved||SaveStore.conflict?saveConflict():localized('불러오지 못했습니다. 저장 공간과 권한을 확인하십시오.','Import failed. Check storage and permissions.','読み込めませんでした。空き容量と権限を確認してください。'))
 }
}
const seedCode=n=>(n>>>0).toString(36).toUpperCase()
function seedValue(text){
 const t=String(text).trim();if(!t)return null
 if(/^[0-9A-Za-z]{1,7}$/.test(t))return (parseInt(t,36)>>>0)||1
 let h=2166136261;for(const ch of t){h^=ch.codePointAt(0);h=Math.imul(h,16777619)}return (h>>>0)||1
}
const MODS=[
 ['rich','부유한 출발','시작 금화 +300',null],
 ['glass','유리 대포','최대 체력이 절반이 되는 대신 모든 전투에서 힘 +2','firstWin'],
 ['polished','손질된 덱','시작 덱의 카드가 모두 강화된 채로 시작','winCiel'],
 ['cursed','저주받은 판','시작 덱에 미납된 대가 3장, 대신 모든 보상 카드가 강화됨','winSeb'],
 ['reso','공명 실험','공명에 필요한 카드가 3장·6장으로 줄어듦','resoII'],
 ['hunt','보물 사냥','모든 강적이 불꽃 강적','blaze3'],
 ['chaos','무작위 덱','시작 덱을 무작위 카드 10장으로 바꿈','asc5']]
function applyCustom(){
 if(!customMods.length)return
 const on=k=>customMods.includes(k)
 if(on('rich'))G.money+=300
 if(on('glass')){G.max=Math.ceil(G.max/2);G.hp=Math.min(G.hp,G.max);G.glass=true}
 if(on('polished'))G.deck.forEach(c=>{if(c.id!==DEBT)c.up=true})
 if(on('cursed')){G.deck.push(newCard(DEBT),newCard(DEBT),newCard(DEBT));G.cursedRun=true}
 if(on('reso'))G.resoTest=true
 if(on('hunt')){G.allBlaze=true;G.map.flat().forEach(n=>{if(n.type==='elite')n.blaze=true})}
 if(on('chaos'))G.deck=Array.from({length:10},()=>rollCard(0,[],'core'))
 G.custom=customMods.slice()
}
const ACHV=[
 ['firstWin','첫 계약 이행','처음으로 판을 이깁니다'],['winCiel','도련님의 승리','시엘로 이깁니다'],['winSeb','집사의 승리','세바스찬으로 이깁니다'],
 ['asc5','오르는 계단','승천 5 이상에서 이깁니다'],['asc10','높은 탑','승천 10 이상에서 이깁니다'],['asc20','열세 번째 종','승천 20에서 이깁니다'],
 ['snake','스네이크의 합류','4장 팬텀하이브 저택 살인사건을 해결합니다'],['blaze3','불꽃 사냥꾼','한 판에 불꽃 강적 3명을 쓰러뜨립니다'],['break5','수 읽기','한 판에 파훼를 5번 합니다'],
 ['resoII','완전한 공명','공명을 두 배로 발동합니다'],['thin','가벼운 가방','덱 12장 이하로 이깁니다'],['debtWin','빚진 승리','저주를 가진 채 이깁니다'],
 ['rich','저택의 금고','금화 500을 모읍니다'],['daily','오늘의 도전','일일 도전을 끝냅니다'],['tutorial','첫 수업','전투 안내를 끝까지 봅니다'],['legacy','이어진 계약','유품을 들고 판을 시작합니다']]
let achv=read('achv14',null);if(!achv||typeof achv!=='object')achv={}
function unlock(id){if(achv[id])return;achv[id]=Date.now();write('achv14',achv);const a=ACHV.find(x=>x[0]===id);if(a&&typeof toast==='function')toast('업적 달성 · '+a[1])}
function checkAchv(){
 if(!G)return
 const win=G.screen==='victory',end=win||G.screen==='defeat',seeded=G.seeded||G.custom
 if(coach.done?.combat7)unlock('tutorial')
 if(seeded)return
 if(G.money>=500)unlock('rich')
 if((G.stats.reso2||0)>0)unlock('resoII')
 if(G.snake)unlock('snake')
 if((G.stats.blaze||0)>=3)unlock('blaze3')
 if((G.stats.breaks||0)>=5)unlock('break5')
 if(G.legacy?.keep?.length)unlock('legacy')
 if(end&&G.daily)unlock('daily')
 if(win&&!G.assisted&&!seeded&&!G.daily){unlock('firstWin');unlock(G.hero?'winSeb':'winCiel');if(G.asc>=5)unlock('asc5');if(G.asc>=10)unlock('asc10');if(G.asc>=20)unlock('asc20');if(G.deck.length<=12)unlock('thin');if(G.deck.some(c=>c.id===DEBT))unlock('debtWin')}
}
function achvPage(){
 const n=ACHV.filter(a=>achv[a[0]]).length
 return '<p>달성 '+n+' / '+ACHV.length+' · 일부 업적은 커스텀 모드 규칙을 엽니다.</p><div class="achv">'+ACHV.map(([id,name,text])=>{const m=MODS.find(x=>x[3]===id);return '<div class="'+(achv[id]?'on':'')+'"><b>'+(achv[id]?'✦ ':'◇ ')+name+'</b><small>'+text+(m?' · 해금: '+m[1]:'')+'</small></div>'}).join('')+'</div>'
}
function customPage(){
 return '<p>규칙을 골라 판을 시작합니다. 커스텀 판과 시드를 지정한 판은 승천 해금, 인장, 통계에 반영되지 않습니다.</p><div class="mods">'+MODS.map(([k,name,text,req])=>{const open=!req||achv[req],on=customMods.includes(k);return btn('mod','<b>'+(on?'☑ ':'☐ ')+name+'</b><small>'+(open?text:'잠김 · '+ACHV.find(a=>a[0]===req)[1]+' 업적 필요')+'</small>','option'+(on?' primary':''),'data-k="'+k+'" '+(open?'':'disabled'))}).join('')+'</div>'+btn('modClear','모두 끄기','quiet padded')
}
function glossaryPage(){return '<p>게임 화면에서 밑줄 친 낱말에 마우스를 올리면 뜻을 볼 수 있습니다.</p><dl class="glossary">'+Object.entries(TERMS).map(([k,v])=>'<dt>'+k+'</dt><dd>'+v+'</dd>').join('')+'</dl>'}
// 19.3 — 게임 방법: 한 턴의 흐름(4단계) → 화면 읽는 법 → 두 주인공 → 상태 → 알아 둘 규칙 → 지도와 저장 → 단축키
function helpPage(){
 const step=(n,icon,title,text)=>'<div class="hp-step"><i class="hp-n">'+n+'</i>'+ic(icon)+'<b>'+title+'</b><p>'+text+'</p></div>'
 const row=(icon,title,text)=>'<div class="hp-row">'+ic(icon)+'<div><b>'+title+'</b><p>'+text+'</p></div></div>'
 const st=(k,name,text,c)=>'<div class="hp-st '+c+'">'+ic('st_'+k)+'<b>'+name+'</b><span>'+text+'</span></div>'
 const key=(k,t)=>'<div class="hp-key"><kbd>'+k+'</kbd><span>'+t+'</span></div>'
 return '<div class="hp">'
 +'<section class="hp-sec"><h3>'+ic('swords')+'한 턴의 흐름</h3><div class="hp-steps">'
  +step(1,'bolt','턴 시작','에너지 3과 카드 5장으로 시작합니다.')
  +step(2,'deck','카드 내기','카드를 고르고 적을 누릅니다. 대상이 없는 카드는 한 번 더 누르거나 끌어서 냅니다.')
  +step(3,'eye','예상 피해 확인','체력 막대의 빗금이 이번 턴을 끝내면 받을 피해입니다.')
  +step(4,'clock','턴 종료','손패를 모두 버리고 적이 행동합니다. 방어도는 다음 턴에 사라집니다.')+'</div></section>'
 +'<section class="hp-sec"><h3>'+ic('eye')+'화면 읽는 법</h3>'
  +row('coin','카드 왼쪽 위 숫자','카드의 비용입니다. X는 남은 에너지를 전부 씁니다. 손패나 순서를 고르는 카드는 선택 창을 닫으면 비용이 들지 않습니다.')
  +row('alert','적 머리 위 표시','적이 다음에 할 행동입니다.')
  +row('heart','체력 막대의 빗금과 붉은 표시','지금 턴을 끝낼 때 예상되는 피해입니다. 방어도와 손에 남은 저주까지 계산합니다.')
  +row('st_block','방어도','피해를 먼저 흡수하고 다음 턴에 사라집니다.')
  +row('layers','뽑을 카드가 없을 때','버린 카드를 섞어 다시 뽑습니다. 손패 한도는 10장입니다.')+'</section>'
 +'<section class="hp-sec"><h3>'+ic('crown')+'두 가지 전투 방식</h3><div class="hp-heroes">'
  +'<div class="hp-hero"><i class="hp-face f0"></i><b>시엘</b><ul><li>첫 턴에 방어도 6을 얻습니다.</li><li>매 턴 통찰을 1 얻고, 홀수 턴마다 모든 적에게 표식을 1 남깁니다.</li><li>4턴마다 에너지가 1 늘어납니다.</li><li>통찰은 9까지 쌓이며 명령 카드가 씁니다.</li><li>표식 1당 그 적에게 주는 각 공격의 피해가 1 늘어납니다.</li><li>첫 카드를 내기 전에 직접 명령을 정할 수 있습니다.</li></ul></div>'
  +'<div class="hp-hero"><i class="hp-face f1"></i><b>세바스찬</b><ul><li>한 턴에 카드를 3장 쓸 때마다 모든 적에게 3의 추격 피해를 줍니다.</li><li>반격은 방어로 막아 낸 공격에도 매 타격 발동합니다.</li><li>시엘이 내린 명령을 수행합니다.</li></ul></div></div></section>'
 +'<section class="hp-sec"><h3>'+ic('layers')+'효과와 상태</h3>'
  +st('strength','힘','공격 한 번당 피해를 높입니다.','')
  +st('vul','취약','받는 공격 피해가 50% 늘어납니다. 턴마다 1씩 줄어듭니다.','red')
  +st('weak','약화','주는 공격 피해가 25% 줄어듭니다. 턴마다 1씩 줄어듭니다.','red')
  +st('bleed','출혈','적이 행동하기 전에 방어도를 무시하고 피해를 줍니다. 턴마다 1씩 줄어듭니다.','red')
  +st('mark','표식','표식 수만큼 타격 피해가 늘어납니다. 턴마다 1씩 줄어듭니다.','blue')+'</section>'
 +'<section class="hp-sec"><h3>'+ic('info')+'알아 둘 규칙</h3>'
  +row('st_power','파워 카드','이번 전투 내내 효과가 유지됩니다.')
  +row('flame','소멸','소멸한 카드는 전투가 끝나면 돌아옵니다.')
  +row('flag','명령과 적 특성','전투 왼쪽 위에서 확인합니다. 지도 아래의 보스 단추를 누르면 이번 장의 특수 규칙이 보입니다.')
  +row('bag','유물과 소지품','상단 바의 소지품 단추에서 확인합니다. 전투 중에는 화면 오른쪽 칸에서 소지품을 바로 쓸 수 있습니다.')
  +row('users','사용인과 마성','해당 전투 동안 유지됩니다. 은수저는 비용 0, 피해 4의 소멸 카드입니다.')+'</section>'
 +'<section class="hp-sec"><h3>'+ic('map')+'지도와 저장</h3>'
  +row('map','길 고르기','빛나는 지점 중 하나를 선택합니다. 각 장의 끝에서 보스를 쓰러뜨리면 체력을 회복합니다.')
  +row('skull','쓰러지면','다음 도전은 첫 지점부터 시작합니다.')
  +row('key','저장','진행 상황은 이 기기의 지금 브라우저에 자동으로 저장됩니다.')+'</section>'
 +'<section class="hp-sec"><h3>'+ic('gear')+'단축키와 마우스</h3><div class="hp-keys">'+key('1 ~ 9','카드 고르기')+key('E','턴 종료')+key('Esc','취소')+key('Enter','고른 카드 내기')+key('오른쪽 클릭','뒤로 가기')+'</div></section>'
 +btn('glossary',ic('book')+'용어집 보기','quiet padded')+'</div>'
}
// 20.1 — 유물 띠가 여러 줄로 늘어나면 그만큼 방 화면을 아래로 민다(--relicx = 첫 줄을 넘는 높이).
function fitRelics(){
 requestAnimationFrame(()=>{const bar=$('.relicbar'),one=44
  const on=bar&&bar.offsetParent
  document.documentElement.style.setProperty('--relicx',(on?Math.max(0,bar.offsetHeight-one):0)+'px')
  document.documentElement.style.setProperty('--relich',(on?bar.offsetHeight:0)+'px')})
}
// 20.9 — 턴 표시 줄의 주인공 게이지 묶음. 주 게이지(통찰·추격) 아래에 부가 게이지를 모두 쌓는다:
// 시엘은 사용인, 세바스찬은 마성, 그리고 둘 다 연계 대기·예약 피해·예약 방어·공명(있을 때만).
function gauges(){
 const b=G.b,h=G.hero,row=(icon,label,body,cls='')=>'<span class="'+cls+'">'+ic(icon)+label+body+'</span>',num=n=>'<b>'+n+'</b>'
 const rows=h?[has(BR+7)?row('st_counter','반격 유지',num(b.counter)):row('clock','추격',pips(b.played%3,3)+num(b.played%3+' / 3')),row('moon','마성',pips(b.shade||0,6)+num(b.shade||0))]
  :[row('eye','통찰',pips(b.clue,9)+num(b.clue)),row('users','사용인',pips(b.crew||0,5)+num(b.crew||0))]
 if(b.lead!=null)rows.push(row('layers','연계 대기','<i class="tlv">'+paths[h][b.lead]+'</i>','sub'))
 if(b.delay)rows.push(row('hourglass','예약 피해',num(b.delay),'sub'))
 if(b.reserve)rows.push(row('st_block','예약 방어',num(b.reserve),'sub'))
 if((b.reso||[]).some(Boolean))rows.push(row('star','공명','<i class="tlv">'+b.reso.map((t,j)=>t?paths[h][j]+(t>1?'Ⅱ':''):'').filter(Boolean).join('·')+'</i>','sub'))
 return '<span class="tlstack">'+rows.join('')+'</span>'
}
// 20.0 — 지금 진행 중인 장(일일 도전을 이긴 뒤에도 그 장을 가리킨다).
// 1.13 — 마지막 장의 보스(시엘 팬텀하이브)와 마주한 동안에는 플레이어 시엘의 이름이 '시엘?'로 보인다.
// 1.64 — 숨은 보스가 나타난 뒤(G.unmasked)로는 주인공 시엘의 이름을 어디에서나 '시엘?'로 적는다.
function cielName(){return G?.unmasked||G?.screen==='combat'&&G.b?.boss===9?'시엘?':'시엘'}
function heroLabel(){return G.hero===0?cielName():HERO[G.hero].short}
// 이야기 줄의 연출: 소리와 흔들림은 여기서, 화면 효과는 .story.fx-* 클래스가 맡는다. 같은 줄에서 한 번만 일어난다.
let storyCueAt=-1
function storyCue(cue){
 const has=k=>cue.includes(k)
 if(has('enter'))sound('omen')
 if(has('jolt')){sound('harm');shake(9)}
 if(has('blue'))sound('seal')
 if(has('white')){sound('power');shake(14)}
 if(has('pale'))sound('bad')
 if(has('violet')){sound('pledge');shake(5)}
 if(has('bow'))sound('start')
}
function arcNow(){return G.dailyMap?G.dailyArc:Math.min(G.act,LAST-1)}
// 20.0 — 강적·보스의 대사를 머리 위 말풍선으로 띄운다. when: 0 = 전투 시작, 1 = 2단계 진입.
function foeSay(i,text){
 const el=$('.battle .foe[data-i="'+i+'"] .sprite');if(!el||!text)return
 const r=el.getBoundingClientRect(),d=document.createElement('div');d.className='foesay';d.textContent=text
 d.style.left=Math.min(innerWidth-150,Math.max(150,r.left+r.width/2))+'px';d.style.top=Math.max(76,r.top+r.height*.08)+'px'
 document.body.append(d);setTimeout(()=>d.remove(),G?.screen!=='combat'?1700:prefs.fast?2400:3800)
}
// 1.7 — 그 적이 할 수 있는 대사 묶음. 보스: 시작·2단계·체력 30% 아래·고유 기믹·쓰러질 때, 강적: 시작·절반 아래·체력 30% 아래·쓰러질 때.
// VS_LINES에 지금 주인공(시엘 0·세바스찬 1)에게 하는 말이 있으면 그 말로 바꾼다.
function foeLineSet(e,i){
 const b=G.b;if(e.minion)return null
 const vs=(L,key)=>{const v=VS_LINES[key];if(L&&v)for(const k in v){const t=v[k][G.hero?1:0];if(t)L[k]=t}return L}
 if(b.kind==='boss'){
  if(e.partner){const p=PARTNER_LINES[e.name];return p?vs({start:p[0],down:p[1]},e.name):null}
  if(e.street)return null
  const A=b.finale?LAST:b.arc??arcNow(),[start,half,low,gim,down]=BOSS_LINES[A];return vs({start,half,low,gim,down},'boss'+A)
 }
 if(b.kind==='fight')return FOE_LINES[e.name]?{start:FOE_LINES[e.name]}:null
 if(b.kind!=='elite'||i>=2)return null
 const chapterLines=ARC_ELITE_LINES[b.arc??arcNow()]?.[e.name]
 if(chapterLines)return {...chapterLines,start:chapterLines.start[G.hero]}
 const l=ELITE_LINES[e.name]
 return l?vs({start:l[0],half:l[1],low:ELITE_LOW[e.name],down:l[2]},e.name):null
}
// when: 0 = 전투 시작, 1 = 전투 중(행동이 끝날 때마다 조건을 살핀다). 한 번 한 말은 그 전투에서 다시 하지 않는다.
function foeLines(when){
 const b=G?.b;if(!b||b.kind==='fight'&&(when||!b.foes.some(e=>FOE_LINES[e.name])))return
 if(!when){if(G.screen!=='combat')return;$$('.foesay').forEach(x=>x.remove())}
 const fb=(b.feedback||[]).map(it=>String(it.text)),gimFx=b.boss!=null?BOSS_GIM_FX[b.boss]:null
 let k=0
 b.foes.forEach((e,i)=>{
  const L=foeLineSet(e,i);if(!L)return
  if(!e.said||typeof e.said!=='object')e.said={half:!!e.said}
  const last=b.kind==='boss'&&b.boss===9
  const key=!when?(e.hp?'start':null):[
   ['down',!e.hp],
   ['half',e.hp>0&&(last?e.phase:(e.half||e.hp<=e.max/2))],
   ['gim',e.hp>0&&gimFx&&!e.partner&&fb.some(t=>t.includes(gimFx))],
   ['low',e.hp>0&&e.hp<e.max*.3&&!(last&&!e.phase)]
  ].find(([n,ok])=>ok&&L[n]&&!e.said[n])?.[0]
  if(!key||!L[key]||e.said[key])return
  e.said[key]=1;setTimeout(()=>foeSay(i,L[key]),k++*1300)
 })
}
function closeModal(){if(modal==='recover')return;modal='';ov.innerHTML='';ov.className=''}
function dialog(key,title,content,wide=false){
 modal=key;ov.className='open';ov.innerHTML=`<div class="dialog ${wide?'large':''}" role="dialog" aria-modal="true" aria-label="${title}"><div class="dialoghead"><h2>${title}</h2>${round('close','close','닫기')}</div><div class="dialogcontent">${key==='glossary'?content:kw(content)}</div></div>`
}
// 20.8 — 설정 창: 소리(큰 눈금 막대) / 화면과 진행 / 안내. 켜고 끄는 항목과 바로 가기는 2열 타일이고, 켜진 타일은 금색 테두리로 보인다.
// 1.10 — 일일 도전 안내 창(20.8에서 실수로 지워졌던 것을 되살리고, 적이 섞여 나오는 규칙에 맞게 고쳤다).
function dailyPage(){
 const day=today(),h=day%2,best=read('best'+day,0),arc=day%LAST,kit=DAILY_KIT(arc)
 const tile=(icon,label,value)=>'<div class="dy-tile">'+ic(icon)+'<em>'+label+'</em><b>'+value+'</b></div>'
 const note=(icon,text)=>'<div>'+ic(icon)+'<span>'+text+'</span></div>'
 return '<div class="dy"><div class="dy-hero"><i class="hp-face f'+h+'"></i><div><small>DAILY CASE · '+day+'</small><strong>'+HERO[h].short+' · 뒤섞인 사건</strong><span>난이도 '+(arc+1)+'단계 · 모든 장의 적이 섞여 나옵니다</span></div></div>'
  +'<div class="dy-flow"><span>'+ic('deck')+'준비된 덱</span><i></i><span>'+ic('map')+ROWS+'지점</span><i></i><span>'+ic('skull')+'보스</span><i></i><span>'+ic('crown')+'점수</span></div>'
  +'<section class="dy-rule"><em>'+ic('alert')+'오늘의 조건</em><p>'+dailyRules[day%3]+'</p></section>'
  +'<section class="dy-rule"><em>'+ic('gift')+'오늘 지급되는 준비</em><div class="dy-tiles">'+tile('deck','추가 카드',kit.cards+'장')+tile('star','강화',kit.ups+'장')+tile('gem','유물',(kit.relics+(arc>=4?1:0))+'개')+'</div></section>'
  +'<div class="dy-tiles">'+tile('swords','적','체력 +'+Math.round((DAILY_HARD[0]-DAILY_EASE*arc-1)*100)+'% · 힘 +'+DAILY_HARD[1])+tile('heart','점수','남은 체력 ×5')+tile('crown','오늘의 최고 점수',best?best+'점':'기록 없음')+'</div>'
  +'<div class="dy-notes">'+note('clock','서울 자정마다 난이도 단계와 조건이 바뀝니다. 여덟 단계가 차례로 돌아옵니다.')+note('users','같은 날에는 누구나 같은 주인공, 같은 덱, 같은 지도로 시작합니다.')+note('flag','싸움마다 여덟 장의 적 가운데 무작위로 나오고, 마지막 보스도 그날 정해진 한 명입니다. 보스를 쓰러뜨리면 판이 끝나고 점수가 남습니다.')+note('info','유산의 강화와 유품은 적용되지 않습니다.')+'</div>'
  +btn('dailyStart','도전 시작','primary wide','data-i="'+day+'"')+'</div>'
}
function settings(){
 const tile=(a,icon,label,note,on,attrs='')=>btn(a,'<i class="set-ic">'+ic(icon)+'</i><span><b>'+label+'</b><small>'+note+'</small></span>'+(on==null?'<i class="set-go">〉</i>':'<i class="set-state">'+(on?'켜짐':'꺼짐')+'</i><i class="sw'+(on?' on':'')+'"><i></i></i>'),'set-tile'+(on?' on':'')+(on==null?' go':''),attrs+(on==null?'':' aria-pressed="'+!!on+'"'))
 const slider=(k,icon,label)=>`<label class="set-slider"><i class="set-ic">${ic(icon)}</i><span class="set-sl"><span><b>${label}</b><output>${prefs[k]}</output></span><input type="range" data-key="${k}" value="${prefs[k]}" min="0" max="100" aria-label="${label}" style="--v:${prefs[k]}%"></span></label>`
 const sec=(icon,title,sub,body)=>`<section class="set-sec"><h3><i class="set-hic">${ic(icon)}</i><span>${title}<small>${sub}</small></span></h3>${body}</section>`
 dialog('settings','설정',`<div class="settings set19 set20">
 ${sec('audio','소리','효과음과 배경음악의 크기',`<div class="set-sliders">${slider('sfx','bell','효과음')}${slider('music','audio','배경음악')}</div><div class="set-grid one">${tile('pref','mute','음소거','모든 소리를 끕니다',!!prefs.mute,'data-k="mute"')}</div>`)}
 ${sec('star','화면과 진행','전투 화면의 움직임과 안내',`<div class="set-grid">${tile('pref','flame','화면 연출','타격 효과와 화면 흔들림',!!prefs.fx,'data-k="fx"')}${tile('pref','clock','빠른 진행','카드와 적의 동작을 짧게',!!prefs.fast,'data-k="fast"')}${tile('pref','clock',localized('저사양 모드','Low power','軽量モード'),localized('입자와 효과 해상도를 낮춥니다','Reduce particles and effect resolution','粒子数と演出の解像度を抑えます'),!!prefs.lowPower,'data-k="lowPower"')}${tile('pref','book',localized('큰 글자','Large text','文字を拡大'),localized('카드 해설과 대사, 안내를 확대합니다','Enlarge card details, dialogue and tips','カード解説・台詞・案内を拡大します'),!!prefs.largeText,'data-k="largeText"')}${tile('cardHelp','deck','카드 해설','카드를 누르면 효과 풀이 창을 띄웁니다',!prefs.noCardHelp)}${document.documentElement.requestFullscreen?tile('full','expand',document.fullscreenElement?'전체 화면 해제':'전체 화면','브라우저 창을 가득 채웁니다',null):''}</div>`)}
 ${sec('book','안내','처음 하는 분을 위한 도움말',`<div class="set-grid">${tile('coachToggle','info','튜토리얼 안내','처음 보는 화면에서 말풍선으로 알려 줍니다',!!coach.on)}${tile('tutorial','play','튜토리얼 처음부터','안내를 처음 상태로 되돌립니다',null)}${tile('help','question','게임 방법','전투와 화면 읽는 법',null)}${tile('glossary','book','용어집','게임에서 쓰는 말 풀이',null)}</div>`)}
 ${typeof I18N==='undefined'?'':sec('book','언어 · Language · 言語','화면에 보이는 글의 언어',langBar())}
 ${sec('mail','저장 옮기기','다른 기기나 브라우저에서 이어서 하기',`<div class="set-grid">${tile('saveExport','mail','저장 내보내기','기록·유산·진행 중인 판을 글자로 꺼냅니다',null)}${tile('saveImport','deck','저장 불러오기','내보낸 글자를 붙여 넣어 이어서 합니다',null)}</div>`)}
 ${view==='game'?btn('title','저장하고 타이틀로','primary wide'):''}
 <details class="set-credit"><summary>${ic('info')}제작 정보 · VER. ${VERSION}</summary><div><b>팬텀하이브: 그랜드 오더</b><span>《흑집사》 비공식 팬게임 · 원작 枢やな / SQUARE ENIX</span><span>본편과 별개로 창작한 사건과 대사를 담았습니다.</span><span>배경음악 The Gathering of Heroes -BATTLE 1- · 芳賀敬太 · Fate/Grand Order Original Soundtrack I · ℗ 2017 Aniplex Inc.</span><span>Grand Order (Chaldea Orchestra Version, Live) · Fate/Grand Order Orchestra · ℗ 2019 Aniplex Inc.</span></div></details></div>`)
}
let inspectCards=[],lastList=null
function browse(key,ttl,cards){
 inspectCards=cards;lastList=()=>browse(key,ttl,cards);dialog(key,ttl,cards.length?cardGrid(cards):'<p class="empty">카드가 없습니다.</p>',true)
}
let catMode='cards'
function filterGuide(q){
 const token=q.replace(/\s/g,'').toLowerCase()
 let n=0
 for(const x of $$('.guideentries>button,.guideentries>.relicrow')){
   const yes=x.textContent.replace(/\s/g,'').toLowerCase().includes(token)
   x.style.display=yes?'':'none';if(yes)n++
 }
 const out=$('#found');if(out)out.textContent=n+'종'
}
function catalog(){
 const arr=CARD.map((d,i)=>d.hero===libraryHero&&(libraryType==='전체'||libraryType===d.type)?newCard(i,libraryPlus):null).filter(Boolean)
 inspectCards=arr;lastList=catalog
 const entries=catMode==='cards'?cardGrid(arr).replace('class="cardgrid"','class="cardgrid guideentries"'):'<div class="guideentries archiveitems">'+(catMode==='relics'?relics.map((_,i)=>relicRow(i)):potions.map(([name,txt],pi)=>`<div class="relicrow">${potionIcon(pi)}<div><b>${name}</b><p>${txt}</p></div></div>`)).join('')+'</div>'
 const modes=[['cards','카드'],['relics','유물'],['potions','소지품']]
 dialog('catalog','도감',`<div class="guidefilter cg19"><div class="cg-modes">${modes.map(([k,n])=>btn('mode',ic({cards:'deck',relics:'gem',potions:'flask'}[k])+'<span><b>'+n+'</b><small>'+({cards:CARD.length,relics:relics.length,potions:potions.length}[k])+'종</small></span>','cg-mode'+(catMode===k?' on':''),`data-k="${k}"`)).join('')}</div><div class="cg-search">${ic('eye')}<input id="searchGuide" type="search" autocomplete="off" aria-label="이름 또는 효과 검색" placeholder="이름 또는 효과 검색"><small id="found"></small></div>
 ${catMode==='cards'?`<div class="filters cg-filters"><div class="tabs">${[...HERO,{short:'공용'}].map((h,i)=>btn('libhero',h.short,i===libraryHero?'on':'',`data-i="${i}"`)).join('')}</div><div class="tabs">${['전체','공격','스킬','파워'].map(t=>btn('libtype',t,t===libraryType?'on':'',`data-k="${t}"`)).join('')}</div>${btn('libplus',libraryPlus?'강화 카드 ✓':'강화 보기','quiet small')}</div>`:''}</div>${entries}`,true)
 $('#searchGuide').oninput=e=>filterGuide(e.target.value);filterGuide('')

}
function modify(i,readOnly=false){
 const c=readOnly?inspectCards[i]:G.deck[i],rem=!readOnly&&G.screen==='remove'
 details=i
 dialog('detail',spec(c).name,`<div class="compare">${card({...c,up:rem?c.up:false})}${rem?'':card({...c,up:true})}</div><p class="comparetext">${RAR[spec(c).rarity]} · ${spec(c).type}　${rem?'이 카드를 덱에서 제거합니다.':'기본 카드와 강화 카드'}</p>`+(readOnly?btn('listback','목록으로','quiet wide'):btn('confirmModify',rem?'제거 확정':'강화 확정','primary wide')))
}
function showBag(){
 // 1.74 — 소지품과 유물 창: 위에 칸 현황(마름모), 소지품은 메달 아이콘 · 이름 · 효과 · 단추 한 줄, 빈 칸도 보인다. 덩굴 구분선 아래에 유물.
 const cap=potionCap(),n=G.potions.length,fight=G.screen==='combat'
 const row=(p,i)=>`<div class="bg-row">${potionIcon(p)}<div class="bg-tx"><b>${potions[p][0]}</b><span>${potions[p][1]}</span></div><div class="bg-act">${fight?btn('potion','사용','primary small',`data-i="${i}"`):''}${G.screen==='shop'&&!G.traded?btn('trade','매각 +18','primary small','data-i="'+i+'"'):''}${btn('drop','버리기','quiet small',`data-i="${i}"`)}</div></div>`
 const empty='<div class="bg-row empty"><span class="pico none" aria-hidden="true"></span><div class="bg-tx"><span>빈 칸입니다.</span></div></div>'
 dialog('bag','소지품과 유물',`<div class="baglist bag20"><div class="bg-head"><span class="fg-en">Belongings</span><h3>소지품</h3><div class="bg-slots">${Array.from({length:Math.max(cap,n)},(_,i)=>'<i'+(i<n?' class="on"':'')+'></i>').join('')}<b>${n} / ${cap}</b></div></div>
 ${G.potions.map(row).join('')}${Array.from({length:Math.max(0,cap-n)},()=>empty).join('')}
 <p class="bg-note">소지품은 자신의 턴에 에너지 소모 없이 사용할 수 있고, 쓰면 사라집니다.</p>
 <div class="bg-btns">${fight&&n>=2?btn('brew','소지품 두 개 조합','primary padded'):''}</div>
 <i class="rf-dv"></i><div class="bg-head"><span class="fg-en">Relics</span><h3>유물</h3><div class="bg-slots"><b>${G.relics.length}개</b></div></div>
 ${btn('sets','유물 조합 · '+suites.filter((_,i)=>suiteOn(i)).length+'세트 발동 중','quiet padded')}${G.relics.map(relicRow).join('')}</div>`)
}
function startEntry(){
 if(G.journal==null&&G.steps>1)G.partialJournal=true
 const b=G.b
 ;(G.journal??=[]).push({step:G.steps,act:G.act,enemy:b.foes.map(e=>e.name).join(' · '),hp:G.hp,end:G.hp,turn:b.turn,cards:{}})
}
function currentEntry(){
 if(G.journal?.at(-1)?.step!==G.steps)startEntry()
 return G.journal.at(-1)
}
function updateEntry(){
 const row=currentEntry()
 row.end=G.hp
 if(G.doubleDone&&G.b.kind==='boss'&&G.act===2&&!row.second&&G.b.foes[0].name!==row.enemy){row.second=true;startEntry();return}
 row.turn=G.b.turn
 if(G.screen==='reward')row.offers=G.reward.cards.map(c=>c.id)
}
function journalPage(i){
 const r=records[i],j=r.journal||[],hits={}
 for(const e of j)for(const [id,n] of Object.entries(e.cards))hits[id]=(hits[id]||0)+n
 const popular=Object.entries(hits).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([id,n])=>CARD[id].name+' '+n+'회').join(' · ')
 dialog('journal',HERO[r.hero].short+'의 조사 수첩',btn('records','〈 기록 목록','quiet padded')+btn('recordDeck','최종 덱 보기','primary padded','data-i="'+i+'"')+(r.ruleset===13&&r.blessing!=null&&r.origin&&!r.diff&&!r.asc&&!r.daily&&!r.hidden?btn('compareRun','같은 시드로 전략 비교','quiet padded','data-i="'+i+'"'):'')+'<p>카드 사용 '+r.stats.plays+'회 · 처치 '+r.stats.kills+'회 · 강적 '+r.stats.elites+'회</p>'+(j.length?'<h3>자주 사용한 카드</h3><p>'+(popular||'없음')+'</p>'+j.slice().reverse().map(e=>'<div class="logentry"><b>'+(e.act+1)+'장 · '+e.step+'번째 지점　'+e.enemy+'</b><p>'+e.turn+'턴　체력 '+e.hp+' → '+e.end+'</p>'+ (Object.keys(e.cards).length?'<details><summary>사용한 카드 보기</summary><p>'+Object.entries(e.cards).map(([id,n])=>CARD[id].name+' × '+n).join(' · ')+'</p></details>':'')+(e.offers?.length?'<p>보상　'+e.offers.map(id=>id===e.choice?'<b>◆ '+CARD[id].name+'</b>':CARD[id].name).join(' · ')+(e.choice===-1?'　건너뜀':'')+'</p>':'')+'</div>').join(''):'<p>이 도전에는 전투별 기록이 없습니다.</p>'))
}
function localReport(){
 const list=records.filter(r=>r.journal?.length&&!r.partial&&!r.assisted&&!r.daily&&!r.asc&&!r.hidden&&r.diff===0)
 return [0,1].map(h=>{
 const runs=list.filter(r=>r.hero===h),n=runs.length
 if(!n)return ''
 const losses=[0,0,0,0];let total=0,skips=0
 for(const r of runs){if(!r.win)losses[r.act]++;for(const e of r.journal)if(e.choice!=null){total++;if(e.choice===-1)skips++}}
 return '<h3>'+HERO[h].short+'　'+runs.filter(r=>r.win).length+'승 / '+n+'회</h3><p>장별 패배　'+losses.slice(0,3).join(' · ')+'　보상 건너뜀 '+skips+' / '+total+'</p>'
 }).join('')||'<p>집계할 일반 도전이 없습니다.</p>'
}
// 13.3 — 유산 강화나 유품을 쓴 판은 기본 규칙 통계(ledger13)에서 뺀다.
function eligible(r){return r.ruleset===13&&r.journal?.length&&!r.partial&&!r.assisted&&!r.asc&&!r.daily&&!r.hidden&&r.diff===0&&!r.legacy&&!r.custom&&!r.seeded}
function ledger(){
 const db=read('ledger13',{last:0,heroes:[0,1].map(()=>({n:0,w:0,loss:[0,0,0],offers:0,skips:0,foes:{},choices:{}}))})
 let last=db.last
 for(const r of records.slice().reverse()){
  if(!r.time||r.time<=db.last)continue
  last=Math.max(last,r.time)
  if(!eligible(r))continue
  const h=db.heroes[r.hero];h.n++;if(r.win)h.w++;else h.loss[r.act]=(h.loss[r.act]||0)+1
  for(const e of r.journal){
   let f=h.foes[e.enemy]??=[0,0,0];f[0]++;f[1]+=Math.max(0,e.hp-e.end);if(!e.end)f[2]++
   if(e.choice!=null){h.offers++;if(e.choice===-1)h.skips++
    for(const id of e.offers||[]){const pair=h.choices[id]??=[0,0];pair[0]++;if(id===e.choice)pair[1]++}
   }
  }
 }
 if(last>db.last){db.last=last;write('ledger13',db)}
 return db
}
function reportPage(){
 const db=ledger(),all=records.filter(r=>!r.assisted)
 const pct=(w,n)=>n?Math.round(100*w/n):0
 const bar=(name,n,w,cls='')=>'<div class="statrow '+cls+'"><span>'+name+'</span><i class="statbar"><em style="width:'+pct(w,n)+'%"></em></i><b>'+(n?pct(w,n)+'%':'—')+'</b><small>'+(n?w+' / '+n:'기록 없음')+'</small></div>'
 const card=(label,value,sub,icon)=>'<div class="statcard">'+ic(icon)+'<small>'+label+'</small><b>'+value+'</b>'+(sub?'<em>'+sub+'</em>':'')+'</div>'
 const best=Math.max(0,...all.filter(r=>r.win).map(r=>r.asc||0))
 const avg=all.length?Math.round(all.reduce((s,r)=>s+r.steps,0)/all.length):0
 const head='<div class="statcards">'+card('최근 수동 도전',all.length,'기록 최대 40개','clock')+card('승리',all.filter(r=>r.win).length,pct(all.filter(r=>r.win).length,all.length)+'%','crown')+card('평균 도달 지점',avg,(ROWS*LAST)+'지점 중','map')+card('최고 승천 승리',best,'단계','star')+card('업적',ACHV.filter(a=>achv[a[0]]).length,'/ '+ACHV.length,'bell')+'</div>'
 dialog('report','플레이 통계',head+'<p>아래 영웅별 통계는 13.0부터 이 브라우저에서 끝낸 수동 일반 도전만 모읍니다. 오토·일일·승천·커스텀·시드 지정·유산 사용 판은 빠집니다.</p>'+db.heroes.map((h,i)=>{
 const foes=Object.entries(h.foes).sort((a,b)=>b[1][2]-a[1][2]||b[1][1]/b[1][0]-a[1][1]/a[1][0]).slice(0,3)
 const cards=Object.entries(h.choices).sort((a,b)=>b[1][1]-a[1][1]||b[1][0]-a[1][0]).slice(0,5)
 const loss=h.loss.reduce((a,b)=>a+b,0)
 const lossBar=loss?'<div class="lossbar">'+h.loss.map((n,j)=>n?'<i style="flex:'+n+'" class="l'+j+'" title="'+(j+1)+'장 '+n+'패">'+(j+1)+'장 '+n+'</i>':'').join('')+'</div>':''
 return '<section class="ledger"><h3>'+HERO[i].short+'</h3>'+bar('내 승률',h.n,h.w)+bar('오토 검증 16.0',160,[108,91][i],'auto')+(h.n?'<p class="statnote">장별 패배</p>'+lossBar+'<p class="statnote">카드 보상 건너뜀 '+h.skips+' / '+h.offers+'</p><details><summary>고전한 전투와 자주 고른 카드</summary>'+foes.map(([name,[n,d,l]])=>'<p>'+name+'　'+l+'패 / '+n+'전 · 평균 체력 감소 '+(d/n).toFixed(1)+'</p>').join('')+cards.map(([id,[n,w]])=>bar(CARD[id].name,n,w,'small')).join('')+'</details>':'<p>일반 도전을 마치면 내 기록이 표시됩니다.</p>')+'</section>'
 }).join('')+'<p class="statnote">오토 검증은 16.0의 오토 전략으로 영웅마다 160판(시드 묶음 2개)을 돌린 승천 0 결과입니다. 실제 사람의 승률과는 다를 수 있습니다.</p>'+btn('records','기록 목록','quiet padded'),true)
}
function comparePage(i){
 const r=records[i]
 if(!r||r.blessing==null||!r.origin||r.asc||r.diff||r.daily||r.hidden)return
 const runs=compareCase(r.hero,r.origin,r.blessing)
 const line=(n,w,s,t,d)=>'<div class="caseRow"><b>'+n+'</b><span>'+(w?'승리':'패배')+'</span><span>'+s+'지점</span><span>'+t+'턴</span><span>'+d+'장</span></div>'
 dialog('comparison','같은 사건 다시 풀기','<h3>'+HERO[r.hero].short+' · '+blessings[r.blessing][0]+'</h3><p>시드 '+r.origin+'　일반 난이도</p>'+line(r.assisted?'오토 포함':'내 기록',r.win,r.steps,r.stats.turns,r.deck.length)+runs.map(x=>line(strategies[x.style],x.win,x.steps,x.turns,x.deck)).join('')+'<p>같은 시작 조건에서 세 전략으로 한 번씩 진행했습니다. 선택에 따라 이후 경로와 보상은 달라집니다. 마지막 열은 최종 덱 크기입니다.</p>'+btn('journal','조사 수첩으로','quiet padded','data-i="'+i+'"'))
}

// 19.3 — 플레이 기록 창: 요약 칸 → 바로 가기 → 기록 카드(결과 표·주인공·조건 칩·도달 지점 막대·처치·날짜)
function showRecords(){
 const wins=records.filter(r=>r.win).length,total=ROWS*LAST
 const tile=(icon,label,value)=>'<div class="rc-tile">'+ic(icon)+'<em>'+label+'</em><b>'+value+'</b></div>'
 const row=(r,i)=>btn('journal','<i class="rc-res">'+(r.win?'승리':'패배')+'</i><span class="rc-main"><b>'+HERO[r.hero].short+'</b><span class="rc-chips">'+[['이야기','일반','악몽'][r.diff+1],r.asc?'승천 '+r.asc:'',r.daily?'일일 · '+r.score+'점':'',r.assisted?'오토':''].filter(Boolean).map(t=>'<i>'+t+'</i>').join('')+'</span><span class="rc-prog"><i style="width:'+Math.min(100,r.steps/(r.daily?ROWS:total)*100)+'%"></i></span><small>'+r.steps+'번째 지점 · 처치 '+r.stats.kills+'</small></span><small class="rc-date">'+new Date(r.time).toLocaleDateString('ko-KR')+'</small>','record rc-row '+(r.win?'win':'lose'),'data-i="'+i+'"')
 dialog('records','플레이 기록','<div class="rc">'
  +'<div class="rc-tiles">'+tile('log','최근 도전',records.length+'회')+tile('crown','승리',wins+'회')+tile('star','승률',records.length?Math.round(100*wins/records.length)+'%':'—')+tile('bell','업적',ACHV.filter(a=>achv[a[0]]).length+' / '+ACHV.length)+'</div>'
  +'<div class="rc-links">'+btn('report',ic('map')+'플레이 통계','quiet padded')+btn('achv',ic('bell')+'업적','quiet padded')+'</div>'
  +(records.length?'<div class="rc-list">'+records.map(row).join('')+'</div>':'<p class="empty">아직 마친 도전이 없습니다.<br>사건을 끝내면 최종 덱과 전적이 남습니다.</p>')+'</div>')
}


function begin(){
 closeModal();const sv=dailyDay?null:seedValue(customSeed);newRun(hero,difficulty,dailyDay?((dailyDay*199217)>>>0):sv??undefined,difficulty===0?asc:0);if(dailyDay)setDaily(dailyDay);else if(customMods.length){applyCustom();G.seeded=sv!=null}else{applyLegacy();G.seeded=sv!=null}G.screen='blessing';view='game';sound('start');selected=-1;render()
}
// 13.3 — 유산. 판이 끝나면 인장과 유품을 남기고, 다음 판이 그 위에서 시작한다.
// 일일 도전에는 강화와 유품을 적용하지 않는다(인장은 얻는다). 시뮬레이션(computeCase)에는 쓰지 않는다.
const legacyShop=[
 ['hp','단련된 몸','최대 체력 +3',3,[20,35,55]],
 ['gold','저택의 금고','시작 금화 +25',3,[15,30,45]],
 ['potion','상비 약상자','시작 소지품 1개 추가',1,[40]],
 ['trim','정돈된 서랍','시작 덱의 기본 공격 카드 1장 제거',2,[45,80]],
 ['relic','가문의 유물','시작할 때 일반 유물 1개',1,[90]],
 ['bequest','두 번째 유품','유품을 2장까지 남길 수 있음',1,[60]]
]
let legacy=read('legacy13',null)
if(!legacy||!Array.isArray(legacy.seals))legacy={seals:[0,0],lv:[{},{}],keep:[[],[]],found:[0,0],runs:[0,0]}
const saveLegacy=()=>write('legacy13',legacy)
function sealsFor(g){
 const win=g.screen==='victory',bosses=g.daily?(win?1:0):Math.min(4,g.act+(win?1:0))
 return Math.max(1,Math.round((g.steps+3*(g.stats?.elites||0)+12*bosses+(win?30:0))*(1+(g.asc||0)/10)*(g.diff<0?.6:g.diff>0?1.4:1)))
}
function applyLegacy(){
 const h=G.hero,lv=legacy.lv[h]||{}
// 13.0(14) — 승천 1 이상에서는 체력·금화·유물 강화를 적용하지 않는다. 소지품, 덱 정리, 유품은 적용한다.
 const raw=!(G.asc>0)
 if(raw){G.max+=3*(lv.hp||0);G.hp+=3*(lv.hp||0);G.money+=25*(lv.gold||0)}
 if(lv.potion&&G.potions.length<potionCap())G.potions.push(Math.floor(rand()*potions.length))
 for(let k=0;k<(lv.trim||0);k++){const i=G.deck.findIndex(c=>spec(c).rarity===0&&spec(c).type==='공격');if(i>=0)G.deck.splice(i,1)}
 if(raw&&lv.relic)grantRelic(rollRelic())
 const keep=legacy.keep[h]||[]
 for(const c of keep)G.deck.push(newCard(c.id,!!c.up))
 G.legacy={lv:{...lv},keep:keep.map(c=>c.id)}
 legacy.keep[h]=[];saveLegacy()
}
function discover(){
 if(!G)return
 let m=legacy.found[G.hero]|0
 for(const c of G.deck){const p=paths[G.hero].indexOf(spec(c).path);if(p>=0)m|=1<<p}
 if(m!==(legacy.found[G.hero]|0)){legacy.found[G.hero]=m;saveLegacy()}
}
const found=(h,j)=>!!((legacy.found[h]|0)&(1<<j))
function awardLegacy(){
 const n=sealsFor(G);legacy.seals[G.hero]+=n;legacy.runs[G.hero]=(legacy.runs[G.hero]||0)+1;G.sealGain=n;G.bequest=[];saveLegacy()
}
const bequestLimit=h=>1+(legacy.lv[h]?.bequest||0)
// 19.3 — 유산 창: 주인공 탭 → 수치 칸(보유 인장·플레이한 판) → 인장을 얻는 법 → 강화 목록(단계 점 + 값) → 유품
function legacyPage(h){
 const lv=legacy.lv[h]||{},ICON={hp:'heart',gold:'coin',potion:'flask',trim:'deck',relic:'gem'}
 const keep=legacy.keep[h]||[]
 return `<div class="lg"><div class="tabs">${HERO.map((x,i)=>btn('legacyHero',x.short,i===h?'on':'',`data-i="${i}"`)).join('')}</div>
 <div class="lg-stats"><div class="lg-stat main">${ic('bell')}<em>보유 인장</em><b>${legacy.seals[h]}</b></div><div class="lg-stat">${ic('log')}<em>지금까지</em><b>${legacy.runs[h]||0}<small>판</small></b></div></div>
 <section class="lg-how"><h3>${ic('info')}인장을 얻는 법</h3><div class="lg-chips"><span>${ic('map')}도달한 지점</span><span>${ic('skull')}처치한 강적</span><span>${ic('crown')}쓰러뜨린 보스</span><span>${ic('flame')}승천 단계가 높을수록 더</span></div>
 <p>판이 끝날 때마다 인장을 얻습니다. 인장으로 산 강화는 이 주인공의 다음 판부터 계속 적용됩니다.</p><p class="lg-warn">${ic('alert')}<span>승천 1 이상에서는 체력·금화·유물 강화가 꺼지고 소지품·덱 정리·유품만 적용됩니다.</span></p></section>
 <h3 class="lg-title">${ic('star')}강화</h3>
 <div class="legacylist lg-list">${legacyShop.map(([key,name,text,max,cost],i)=>{const l=lv[key]||0,price=cost[l],done=l>=max
  return `<div class="legacyrow lg-row${done?' done':''}">${ic(ICON[key]||'star')}<div class="lg-body"><b>${name}</b><p>${text}</p><span class="lg-lv">${pips(l,max)}<small>${l} / ${max}</small></span></div>${done?'<em class="lg-done">완료</em>':btn('buyLegacy',ic('bell')+'<b>'+price+'</b>','lg-buy',`data-i="${i}" data-y="${h}" ${legacy.seals[h]<price?'disabled':''} aria-label="인장 ${price}으로 구매"`)}</div>`}).join('')}</div>
 <section class="lg-keep"><h3>${ic('chest')}다음 판 유품</h3>${keep.length?'<div class="lg-chips">'+keep.map(c=>'<span>'+spec(c).name+(c.up?'+':'')+'</span>').join('')+'</div>':'<p>유품이 없습니다. 판이 끝나면 최종 덱에서 카드를 골라 다음 판에 가져갈 수 있습니다.</p>'}</section></div>`
}
function pathsPage(h){
 const n=paths[h].filter((_,j)=>found(h,j)).length
 return `<p>계통은 카드를 직접 얻어야 기록됩니다. 발견 ${n} / ${paths[h].length}</p>`+paths[h].map((t,j)=>found(h,j)?'<h3>'+t+'</h3><p>'+pathHelp[h][j]+'</p><p>연계 · '+links13[h][j].join(' · ')+'</p><p>공명 · 덱에 5장 이상이면 첫 턴 '+resonance13[h][j][1]+', 9장 이상이면 두 배</p>':'<h3>???</h3><p>아직 발견하지 못한 계통입니다.</p>').join('')
}
function changeScene(s){closeModal();G.screen=s;selected=-1;render()}
function resetTitle(){closeModal();view='title';G=null;selected=-1;render()}
function nextStory(skip=false){
 if(skip||++G.line>=storyLines().length){
  // 1.62 — 숨은 보스 등장 이야기가 끝나면 바로 그 싸움으로 들어간다.
  if(G.interlude){storyCueAt=-1;closeModal();selected=-1;startFinale();startEntry();render();sound('omen');setTimeout(()=>foeLines(0),500);return}
  if(finished()){changeScene('victory');sound('win')}else{checkpoint();changeScene('map')}
 }else render(false)
}
// 1.58 — 이번 피드백에 보스의 기믹이 들어 있으면 [열쇠, 이름, 풀이]를 돌려준다(2단계, 데스 사이즈, 고유 기믹, 마지막 보스의 명령 달성).
function gimmickCue(list){
 const b=G.b;if(!b||b.boss==null)return null
 const t=list.map(it=>String(it.text)),has=s=>t.some(x=>x.includes(s))
 if(has('데스 사이즈 ·'))return ['scythe','데스 사이즈','체력을 최대 체력의 80%까지 회복하고 힘을 3 얻었습니다. 체력이 절반 아래로 내려간 바로 다음 차례에 한 번 일어납니다.']
 if(list.some(it=>it.phase))return ['phase',b.phaseName||phaseMoves[b.boss]?.[0]||'격앙','보스의 체력이 절반 아래로 내려갔습니다. '+(phaseMoves[b.boss]?.[1]||'')]
 if(b.boss===9&&has('명령 달성'))return ['order','명령 달성','보스가 3턴 동안 체력을 12 이상 깎아서 통찰 2와 사용인 1을 얻었습니다. 사용인 한 명마다 매 턴 방어도를 3 얻습니다.']
 const key=b.boss===3?'삼사라':BOSS_GIM_FX[b.boss],ex=BOSS_EXTRA[b.boss]
 if(key&&ex&&has(key))return ['gim',ex[0],BOSS_GIM_NOTE[b.boss]||ex[1]]
 return null
}
function fightFeedback(fxType,enemyTurn=false){
 updateEntry();const b=G.b,over=G.screen!=='combat',list=b.feedback
 selected=-1;aim=null
 let combo=list.some(it=>it.kind==='combo')
 const broke=list.some(it=>it.text==='파훼!'),phased=list.some(it=>it.phase)
 if(over){locked=true;save()}
 else render(enemyTurn)
 sound(list.some(t=>t.text==='명령 이행')?'pledge':combo?'combo':fxType)
 fly(list)
 setTimeout(()=>foeLines(1),over?80:650)
 if(broke&&typeof breakCut==='function')breakCut(G.hero,$('.foe:not(.fallen) .sprite'))
 else if(phased&&b.boss==null&&typeof flourish==='function')flourish(b.phaseName||'격앙',G.hero)
 {let wait=broke?900:120
  const cue=gimmickCue(list);if(cue&&typeof gimmickCut==='function'){b.gimSeen??={};const first=!b.gimSeen[cue[0]];b.gimSeen[cue[0]]=1;setTimeout(()=>gimmickCut(cue[1],cue[2],first),wait);if(first)sound('omen');wait+=first?3500:1400}
  // 1.59 — 특수 행동 예고: 적의 차례가 끝나고 새 턴이 시작될 때, 이번 턴에 특수 행동이 예고되어 있으면 이름과 대응 조건을 띠로 알린다.
  if(enemyTurn&&!over&&typeof gimmickCut==='function'){const e=alive().find(x=>challenge(x)),t=e&&challenge(e);if(t){b.gimSeen??={};const first=!b.gimSeen.trial;b.gimSeen.trial=1;const turn=b.turn;setTimeout(()=>{if(G&&G.b===b&&b.turn===turn&&G.screen==='combat')gimmickCut(t.name,'대응 조건: '+t.goal+'. 이번 턴에 이 조건을 채우면 약한 공격으로 바뀌고, '+breakNeed()+'번 채우면 파훼로 한 턴 기절합니다. 채우지 못하면 강한 특수 행동을 그대로 받습니다.',first?true:'mid',b.boss!=null?'보스의 특수 행동':'강적의 특수 행동')},wait)}}
 }
 if(enemyTurn&&b.boss!=null&&!over&&b.turn%3===0){sound('omen');burst(...center($('.foe .sprite')),'status')}
 if(enemyTurn){
  $$('.foe:not(.fallen) .sprite').forEach((el,i)=>animate(el,[{translate:'0 0'},{translate:'-36px 0'},{translate:'0 0'}],350,i*90))
  if(list.some(it=>it.who===-1&&it.kind==='damage'))animate($('.battle'),[{translate:'-6px 0'},{translate:'6px 1px'},{translate:'-3px -2px'},{translate:'0 0'}],200)
  if(!over)toast(`제 ${b.turn}턴　·　에너지 ${b.energy}`)
 }else{
  signature(fxType,list)
  if(fxType==='power')burst(...center($('.player .sprite')),'status')
 }
 if(!over&&prefs.fx){
  for(const it of list.filter(x=>x.kind==='damage'||x.kind==='block').slice(0,6)){
   const el=it.who<0?$('.player .sprite'):$('.foe[data-i="'+it.who+'"] .sprite')
   if(el)animate(el,it.kind==='block'?[{filter:'brightness(2) saturate(.3)'},{filter:'brightness(1)'}]:[{translate:'0 0'},{translate:'9px -3px',filter:'brightness(2)'},{translate:'-5px 0'},{translate:'0 0'}],260)
  }
 }
 if(over&&G.screen!=='defeat')salute()
 if(over)setTimeout(()=>{locked=false;sound(G.screen==='defeat'?'defeat':'win');render()},prefs.fast?330:prefs.fx&&G.screen!=='defeat'?1120:620)
}
let arrange=[],waitingTarget
function planDialog(){
 const p=manipulation(selected),stack=p.k==='stack'
 dialog('arrange',stack?'먼저 뽑을 순서대로 선택':'카드 한 장 선택', '<p>'+desc(G.b.hand[selected])+'</p>'+(stack?'<p>선택하지 않은 카드는 기존 순서를 유지합니다.</p>':'')+'<div class="cardgrid">'+p.cards.map((c,i)=>'<div>'+card(c,'planPick',i,'',arrange.includes(i))+'<p>'+(arrange.includes(i)?(arrange.indexOf(i)+1)+'번째':'')+'</p></div>').join('')+'</div>'+(stack?btn('planReset','다시 선택','quiet padded')+btn('planOK','이 순서로 사용','primary padded'):''),true)
}
function play(j,confirmed=false){
 const c=G.b.hand[selected];if(!c)return
 if(!confirmed&&cost(c)<=G.b.energy&&manipulation(selected)?.cards.length){waitingTarget=j;arrange=[];sound('paper');planDialog();return}
 if(!useCard(selected,j,confirmed?arrange:[])){toast(cost(c)>G.b.energy?'에너지가 부족합니다.':'사용 조건을 확인하십시오.');sound('bad');return}
 const row=currentEntry();row.cards[c.id]=(row.cards[c.id]||0)+1
 if(typeof pathTint==="function")pathTint(c);sendCard(selected,j,spec(c).type);if(typeof typeFx==="function")typeFx(c,j);if(typeof cardSignature==="function")cardSignature(c,j)
 if(typeof cardFlourish==="function")cardFlourish(c,j)
 if(G.doubleDone&&G.b.turn===1&&!G.b.played&&G.b.kind==='boss')flourish('두 번째 심판');else if(G.b.feedback.some(t=>t.kind==='combo'))flourish(G.b.feedback.some(t=>t.text==='명령 이행')?'명령 이행':'추격')
 else if(spec(c).rarity===3||G.b.feedback.some(t=>t.text.startsWith('명령 ·')))flourish(spec(c).name)
 fightFeedback(spec(c).type==='공격'?'hit':spec(c).type==='파워'?'power':'block')
}
function selectCard(i){
 const b=G.b,c=b.hand[i];if(!c)return
 if(selected===i){
  if(!spec(c).target){play();return}
  selected=-1;sound('cancel')
 }else{selected=i;sound('pick')}
 render(false)
 if(selected>=0)burst(...center($('.selected')),'pick')
}
function act(a,i,k,y){
 if(locked)return
 if(a==='recoverSlot'){
  if(modal==='recover'&&SaveStore.choose(i))location.reload()
  else toast(localized('저장 공간과 권한을 확인하십시오.','Check browser storage and permissions.','空き容量と権限を確認してください。'))
  return
 }
 if(a==='reloadSave'){location.reload();return}
 if(a==='retrySave'){
  const ok=SaveStore.retry()
  toast(ok?localized('저장했습니다.','Saved.','保存しました。'):localized('공간과 권한을 확인하거나 파일로 내보내십시오.','Check storage and permissions, or export a file.','空き容量と権限を確認するか、ファイルに書き出してください。'))
  return
 }
 if(a==='auto'){if(autoMode)stopAuto();else autoOptions();return}
 if(a==='aiStyle'||a==='aiSpeed'){if(a==='aiStyle')write('autoStyle',autoStyle=i);else write('autoPace',autoPace=i);autoOptions();return}
 if(a==='aiFight'||a==='aiBattle'){closeModal();selected=-1;autoMode=a==='aiBattle'?'battle':'fight';render(false);autoTimer=setTimeout(tickAuto,350);return}
 if(autoMode&&!autoBusy&&(!deckDecision()||a==='title'||a==='restart'))stopAuto()
 if(a==='skipCard'&&deckDecision()&&G.screen==='reward'&&G.reward.cards.length){
  currentEntry().choice=-1;G.reward.cards=[];sound('paper');render(false);return
 }
 if(a==='links13'){dialog('links','계통 연계','<p>계통 카드 두 장으로 턴당 한 번 발동합니다. 첫 계통은 다음 계통 카드를 낼 때까지 유지됩니다. 같은 계통을 잇는 경우 다음 턴에 1장을 더 뽑습니다. 서로 다르면 두 번째 카드의 효과가 발동합니다.</p>'+links13[G.hero].map(([n,t],j)=>found(G.hero,j)?'<h3>'+paths[G.hero][j]+' · '+n+'</h3><p>'+t+'</p>':'<h3>???</h3><p>아직 발견하지 못한 계통입니다.</p>').join(''));return}
 if(a==='paths'){dialog('paths','덱 계통',pathsPage(G&&view==='game'?G.hero:hero));return}
 if(a==='routes'){const list=routeForecast();dialog('routes','경로 예측','<p>지금 갈 수 있는 지점마다, 그 뒤로 이어지는 길에서 만날 수 있는 장소의 수입니다. ● 표시는 위험도입니다(현상금·불꽃 강적은 한 단계 높음).</p><div class="routes"><div><b>출발</b><span>강적</span><span>휴식</span><span>상점</span><span>사건</span><span>전투</span></div>'+list.map(({s,count})=>'<div><b>'+NODES[s.type][0]+(s.sign==='red'?' ◆':s.sign==='blue'?' ✦':s.blaze?' 🜂':'')+'</b>'+['elite','rest','shop','event','fight'].map(k=>'<span>'+count[k]+'</span>').join('')+'</div>').join('')+'</div>'+(G.act%3===1?'<p class="tipline">이 장의 안식 갈림길은 다음 전투 첫 턴에 모든 적 표식 2를 남깁니다.</p>':G.act%3===2?'<p class="tipline">이 장의 현상금 전투는 금화 대신 유물 1개를 더 줍니다.</p>':''));return}
 if(a==='blazeInfo'){dialog('blaze','불꽃 강적','<p>장마다 강적 하나가 불꽃으로 표시됩니다. 체력이 25% 많고 힘이 1 높지만, 이기면 유물 1개와 금화 40을 더 받습니다.</p><p>지도에서 🜂 표시가 붙은 강적입니다.</p>');return}
 if(a==='legacy'){dialog('legacy','유산 · 팬텀하이브 장부',legacyPage(view==='game'&&G?G.hero:hero));return}
 if(a==='legacyHero'){if(view!=='game')hero=i;dialog('legacy','유산 · 팬텀하이브 장부',legacyPage(i));return}
 if(a==='buyLegacy'){const [key,,,max,cost]=legacyShop[i],lv=legacy.lv[y]??={},l=lv[key]||0;if(l<max&&legacy.seals[y]>=cost[l]){legacy.seals[y]-=cost[l];lv[key]=l+1;saveLegacy();sound('gold')}dialog('legacy','유산 · 팬텀하이브 장부',legacyPage(y));if(view==='choose')render(false);return}
 if(a==='bequestPick'){inspectCards=G.deck;dialog('bequest','유품 고르기 · 최대 '+bequestLimit(G.hero)+'장','<p>고른 카드는 다음 '+HERO[G.hero].short+' 판의 시작 덱에 들어갑니다. 다시 누르면 취소합니다.</p><div class="cardgrid">'+G.deck.map((c,j)=>card(c,'bequest',j,(G.bequest||[]).includes(j)?'kept':'')).join('')+'</div>',true);return}
 if(a==='bequest'){const list=G.bequest??=[],at=list.indexOf(i);if(at>=0)list.splice(at,1);else{if(list.length>=bequestLimit(G.hero))list.shift();list.push(i)}legacy.keep[G.hero]=list.map(j=>({id:G.deck[j].id,up:!!G.deck[j].up}));saveLegacy();act('bequestPick');render(false);return}
 if(a==='planReset'){arrange=[];sound('paper');planDialog();return}
 if(a==='planPick'||a==='planOK'){if(a==='planPick'){arrange.push(i);if(manipulation(selected).k==='stack'){planDialog();return}}closeModal();play(waitingTarget,true);return}
 if(a==='asc'){ // 1.74 — 승천 단계 인포그래픽: 고른 단계(큰 숫자) · 적 체력 증가 · 열린 단계 → 단계 고르기(마름모 눈금) → 규칙 사다리(고른 단계까지 금색).
  const open=unlocks[hero],n=ascRules.length
  dialog('asc','승천 단계','<div class="as"><div class="as-top"><div><span class="fg-en">Ascension</span><b class="as-num">'+asc+'</b><span class="fg-ko">'+(asc?'단계':'기본 난이도')+'</span></div><div class="as-sum"><div><span>적 체력</span><b>+'+(asc*.8).toFixed(1).replace('.0','')+'%</b></div><div><span>적용되는 규칙</span><b>'+Math.min(asc,n)+'개</b></div><div><span>열린 단계</span><b>'+open+' / 20</b></div></div></div>'
   +'<div class="as-pick">'+Array.from({length:21},(_,j)=>btn('setAsc','<i></i><span>'+(j||'기본')+'</span>','as-lv'+(j===asc?' now':j<asc?' on':''),'data-i="'+j+'" '+(j>open?'disabled':''))).join('')+'</div>'
   +'<p class="as-note">일반 난이도에서 지금 열린 가장 높은 단계를 깨면 다음 단계가 열립니다. 주인공마다 따로 기록하며, 아래 규칙은 고른 단계까지 모두 겹쳐 적용됩니다.</p><i class="rf-dv"></i>'
   +'<ol class="as-ladder">'+ascRules.map((t,j)=>'<li class="'+(j+1<=asc?'on':'')+(j+1===asc?' now':'')+'"><i></i><b>'+(j+1)+'</b><span>'+t+'</span></li>').join('')+'</ol></div>');return}
 if(a==='setAsc'){asc=i;closeModal();render(false);return}
 if(a==='order'&&G.hero===0&&G.b.turn===1&&!G.b.played&&orders[i]){G.b.order=i;G.b.count=0;closeModal();sound('seal');render(false);return}
 if(a==='brief'){dialog('brief','오늘의 명령',briefDialog());return}
 if(a==='bossGuide'){/* 16.3 — 보스 이름·규칙 이름·그림은 만나기 전까지 감춘다. */dialog('guide','이번 장의 보스','<p class="statnote">누가 기다리는지는 보스 지점에 도착해야 알 수 있습니다.</p>'+foeGuide({rule:[null,bosses[bossId()][2]],boss:bossId(),trial:bossId(),hidden:true}));return}
 if(a==='road'){dialog('road','갈림길','<h3>◆ 현상금</h3><p>적의 힘 +2, 시작 방어도 +6. 승리하면 금화 45를 추가로 받고 첫 보상 카드가 강화됩니다. 강적은 두 번째 카드도 강화됩니다.</p><h3>✦ 안식</h3><p>입장할 때 체력 4(승천 3 이상은 2)를 회복한 뒤 표시된 장소를 이용합니다.</p><h3>장별 규칙</h3><p>2·5·8장 안식: 다음 전투 첫 턴 모든 적 표식 2. 3·6장 현상금: 승리 시 유물 1개 추가.</p><p>모든 장의 5번째와 11번째 지점에 등장합니다. 연결선을 따라 다음 방문 장소를 확인하십시오.</p>');return}
 if(a==='seals'){dialog('seals','열세 번째 방','<p>3장 보스 전에 세 곳의 보상을 한 번씩 포기하면 숨은 4장이 열립니다.</p>'+keyNames.map((n,j)=>'<p>'+(G.keys?.includes(j)?'◆ 해제　':'◇ 미해제　')+n+' · '+['휴식 또는 강화','보석함 유물','강적 유물'][j]+'</p>').join(''));return}
 if(a==='key'){if(takeKey(i)){sound('seal');render();toast('봉인 해제 · '+G.keys.length+'/3')}return}
 if(a==='close'){closeModal();return}
 if(a==='title'){resetTitle();return}
 if(a==='bless'){bless(i);sound('seal');render();return}
 if(a==='daily'){dialog('daily','일일 도전',dailyPage());return}
 if(a==='dailyStart'){dailyDay=i;hero=i%2;difficulty=0;asc=0;closeModal();act('begin');return}
 if(a==='new'){dailyDay=0;hero=0;asc=0;difficulty=0;view='choose';render();return}
 if(a==='resume'){
  if(!saved)return
  try{
   G=saved;if(!G.journal&&G.steps)G.partialJournal=true;dailyDay=G.daily||0;if(G.map.length===10)G.totalNodes=45-5*(G.act+1);G.keys??=[];G.asc??=0;G.boss??=ARCS[Math.min(G.act,LAST-1)].kit;if(G.b){G.b.order??=0;G.b.count??=0;G.b.tally??=G.b.played}if(G.b?.kind==='boss')G.b.boss??=G.boss;selected=-1;view='game';render();sound('start')
  }catch(err){console.error(err);saved=null;SaveStore.damaged.add('run');resetTitle();toast(badSave())}
  return
 }
 if(a==='settings'){settings();return}
 if(a==='help'){dialog('help','게임 방법',helpPage());return}
 if(a==='coachNext'){const k=COACH[G.screen].findIndex((_,i)=>!coach.done[G.screen+i]);if(k>=0)coach.done[G.screen+k]=true;saveCoach();coachCheck();learnScan();return}
 if(a==='coachOff'){coach.on=false;saveCoach();coachCheck();toast('안내를 껐습니다. 설정에서 다시 켤 수 있습니다.');return}
 if(a==='tutorial'){coach={on:true,done:{},learned:{}};saveCoach();closeModal();toast('다음 화면부터 안내를 처음부터 다시 보여 드립니다.');render(false);return}
 if(a==='coachToggle'){coach.on=!coach.on;saveCoach();settings();return}
 if(a==='dig'){if(!has(BR+13)||G.screen!=='rest')return;toast(grantRelic(rollRelic())+' 획득');sound('treasure');changeScene('map');return}
 if(a==='drill'){if(!has(BR+14)||G.screen!=='rest')return;G.drill=(G.drill||0)+1;toast('단련 · 힘 +'+G.drill);sound('power');changeScene('map');return}
 if(a==='repent'){if(!has(BR+15)||G.screen!=='rest'||G.deck.length<2)return;G.loc='rest';changeScene('remove');return}
 if(a==='seedSet'){dialog('seed','시드 입력','<p>같은 시드는 같은 지도와 같은 보상으로 시작합니다. 친구와 같은 판을 겨루거나 다시 도전할 때 쓰십시오. 비워 두면 무작위입니다.</p><input id="seedInput" class="seedinput" maxlength="24" placeholder="예: 7K3Q9" value="'+customSeed.replace(/"/g,'')+'">'+btn('seedApply','적용','primary padded')+btn('seedClear','무작위로','quiet padded'));return}
 if(a==='seedApply'){customSeed=(document.querySelector('#seedInput')?.value||'').trim().slice(0,24);closeModal();render(false);return}
 if(a==='seedClear'){customSeed='';closeModal();render(false);return}
 if(a==='custom'){dialog('custom','커스텀 모드',customPage());return}
 if(a==='mod'){const at=customMods.indexOf(k);if(at>=0)customMods.splice(at,1);else customMods.push(k);dialog('custom','커스텀 모드',customPage());render(false);return}
 if(a==='modClear'){customMods=[];dialog('custom','커스텀 모드',customPage());render(false);return}
 if(a==='achv'){dialog('achv','업적',achvPage());return}
 if(a==='copySeed'){try{navigator.clipboard.writeText(seedCode(G.origin)).then(()=>toast('시드를 복사했습니다'),()=>toast('시드 '+seedCode(G.origin)))}catch{toast('시드 '+seedCode(G.origin))};return}
 if(a==='glossary'){dialog('glossary','용어집',glossaryPage(),true);return}
 if(a==='sound'){prefs.mute=!prefs.mute;write('prefs',prefs);render(false);if(!prefs.mute)sound('pick');return}
 if(a==='cardHelp'){prefs.noCardHelp=!prefs.noCardHelp;write('prefs',prefs);settings();return}
 if(a==='relicToggle'){prefs.relicShut=!prefs.relicShut;write('prefs',prefs);render(false);return}
 if(a==='lang'){if(typeof I18N!=='undefined'&&I18N.lang!==k){if(view==='game'&&G&&!['victory','defeat'].includes(G.screen))save();if(!SaveStore.unsaved)I18N.set(k);else closeModal()}return}
 if(a==='pref'){prefs[k]=!prefs[k];write('prefs',prefs)
  document.body.classList.toggle('reduce',!prefs.fx)
  document.body.classList.toggle('large-text',!!prefs.largeText)
  document.body.classList.toggle('low-power',!!prefs.lowPower)
  if(k==='largeText')fitHandText()
  if(k==='lowPower'||k==='fx'){size();if(!prefs.fx)parts.length=0}
  const pos=$('.dialogcontent')?.scrollTop||0
  settings();if($('.dialogcontent'))$('.dialogcontent').scrollTop=pos
  if(view==='title')render(false);return}
 if(a==='full'){(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).then(settings).catch(()=>toast('전체 화면을 지원하지 않습니다.'));return}
 if(a==='hero'){hero=i;asc=0;sound('pick');render(false);return}
 if(a==='diff'){difficulty=i;render(false);return}
 if(a==='starter'){browse('starter','시작 덱',HERO[hero].deck.map(id=>newCard(id)));return}
 if(a==='begin'){
  if(saved){dialog('confirm','새 계약',`<p>현재 저장된 ${HERO[saved.hero].short}의 진행 상황이 사라집니다. 새 게임을 시작하시겠습니까?</p>${btn('confirmStart','새로 시작','primary wide')}${btn('close','취소','quiet wide')}`);return}
  begin();return
 }
 if(a==='confirmStart'){begin();return}
 if(a==='mode'){catMode=k;catalog();return}
 if(a==='catalog'){catMode='cards';catalog();return}
 if(a==='libhero'){libraryHero=i;catalog();return}
 if(a==='libtype'){libraryType=k;catalog();return}
 if(a==='libplus'){libraryPlus=!libraryPlus;catalog();return}
 if(a==='journal'){journalPage(i);return}
 if(a==='report'){reportPage();return}
 if(a==='compareRun'){comparePage(i);return}
 if(a==='saveExport'){
  exportText=packSave()
  const d=unpackSave(exportText)
  if(!d){toast(badSave());return}
  const partial=d.kind==='partial'
  const heading=partial?localized('부분 복구본','Partial recovery','部分復旧データ'):localized('전체 백업','Full backup','完全バックアップ')
  const help=partial?partialNote():'아래 글자를 모두 복사해서 다른 기기의 「저장 불러오기」에 붙여 넣으십시오. 메모장이나 자신에게 보내는 메시지로 옮기면 됩니다.'
  dialog('export',heading,'<p>'+help+'</p><textarea id="exportBox" class="exportbox" readonly>'+exportText+'</textarea><div class="exportbtns">'+
   btn('exportCopy','전체 복사','primary padded')+(navigator.share?btn('exportShare','공유하기','quiet padded'):'')+btn('exportFile','파일로 저장','quiet padded')+'</div>'+
   '<p class="statnote">'+(partial?localized('보관한 항목','Saved fields','保存項目')+' · '+Object.keys(d.data).join(', '):saveInfo(d))+' · '+Math.ceil(exportText.length/1024)+'KB</p>')
  return
 }
 if(a==='saveImport'){importData=null;dialog('import','저장 불러오기','<p>다른 기기에서 내보낸 글자를 아래 칸에 붙여 넣고 「확인」을 누르십시오.</p><textarea id="importBox" class="exportbox" placeholder="PGO2: / PGO1:" spellcheck="false" autocomplete="off"></textarea><div class="exportbtns">'+btn('importCheck','확인','primary padded')+btn('importPaste','붙여 넣기','quiet padded')+'<label class="quiet padded filebtn">파일에서 읽기<input type="file" id="importFile" accept=".txt,.json,text/plain,application/json"></label></div><p class="statnote">'+localized('다음 화면에서 교체할 내용을 확인하십시오.','Review the changes on the next screen.','次の画面で変更内容を確認してください。')+'</p>');return}
 if(a==='importPaste'){const box=document.querySelector('#importBox');try{navigator.clipboard.readText().then(t=>{if(box&&t)box.value=t},()=>toast('자동으로 붙여 넣을 수 없습니다. 글자 칸을 길게 눌러 붙여 넣어 주십시오.'))}catch{toast('자동으로 붙여 넣을 수 없습니다. 글자 칸을 길게 눌러 붙여 넣어 주십시오.')};return}
 if(a==='importCheck'){
  importData=null
  const d=unpackSave($('#importBox')?.value)
  if(!d){toast(badSave());return}
  if(d.kind==='partial'){toast(partialNote());return}
  if(SaveStore.unsaved||SaveStore.conflict){toast(saveConflict());return}
  importData=d
  const cancel=btn('saveImport','취소','quiet padded')
  if(d.kind==='settings'){
   const message=localized('구형 설정 파일입니다. 기존 기록과 진행 중인 판을 유지하고 설정만 적용합니다.','Legacy settings file. Only settings will change. Your progress and records will be kept.','旧形式の設定ファイルです。記録と進行状況を残し、設定だけを適用します。')
   dialog('importConfirm','저장 불러오기','<p>'+message+'</p><div class="exportbtns">'+btn('importApply',localized('설정만 적용','Apply settings only','設定のみ適用'),'primary padded')+cancel+'</div>')
   return
  }
  const mine=unpackSave(packSave())
  const legacyWarning=localized('구형 백업은 누락 여부를 확인할 수 없습니다.','This legacy backup has no inventory. Missing entries cannot be detected.','旧形式のバックアップは項目の欠落を確認できません。')
  const summary=d.kind==='legacy'?legacyWarning:localized('전체 백업','Full backup','完全バックアップ')
  const names={run:localized('진행 중인 판','Current run','進行中のゲーム'),records:localized('플레이 기록','Records','プレイ記録'),
   asc3:localized('승천','Ascension','昇天'),legacy13:localized('유산','Legacy','遺産'),
   achv14:localized('업적','Achievements','実績'),ledger13:localized('누적 통계','Statistics','累積統計')}
  const missing=Object.keys(names).filter(k=>mine?.data[k]&&!d.data[k]).map(k=>names[k])
  if(Object.keys(mine?.data||{}).some(k=>k.startsWith('best')&&!d.data[k]))missing.push(localized('일일 최고점','Daily best scores','デイリー最高点'))
  const warning=missing.length?'<p>'+localized('교체하면 사라지는 항목','Fields removed by replacement','置き換えで削除される項目')+' · '+missing.join(', ')+'</p>':''
  dialog('importConfirm','저장 불러오기','<p>'+summary+'</p>'+warning+'<div class="imp"><div class="imp-row"><small>불러올 저장</small><b>'+saveInfo(d)+'</b><span>'+
   String(d.date).replace(/^(\d{4})(\d{2})(\d{2})$/,'$1년 $2월 $3일에 내보냄')+' · 빌드 '+d.build+'</span></div><div class="imp-row old"><small>이 기기의 저장(사라집니다)</small><b>'+
   (mine?.kind==='partial'?partialNote():saveInfo(mine))+'</b></div></div><p>불러오면 이 기기의 저장이 위의 「불러올 저장」으로 바뀌고, 되돌릴 수 없습니다. 이 기기의 저장을 남기고 싶으면 먼저 「저장 내보내기」로 꺼내 두십시오.</p><div class="exportbtns">'+
   btn('importApply','이 저장으로 바꾸기','primary padded')+cancel+'</div>')
  return
 }
 if(a==='importApply'){if(importData&&modal==='importConfirm')confirmImport(importData);return}
 if(a==='exportCopy'){const box=document.querySelector('#exportBox');const done=()=>toast(localized('복사했습니다.','Copied.','コピーしました。'));const fallback=()=>{if(box){box.focus();box.select();box.setSelectionRange(0,box.value.length)}let ok=false;try{ok=document.execCommand('copy')}catch{}ok?done():toast('자동 복사가 막혀 있습니다. 글자 칸을 길게 눌러 전체 선택 후 복사해 주십시오.')};try{navigator.clipboard.writeText(exportText).then(done,fallback)}catch{fallback()};return}
 if(a==='exportShare'){try{navigator.share({title:'팬텀하이브: 그랜드 오더 저장',text:exportText}).catch(()=>{})}catch{toast('공유를 열 수 없습니다. 전체 복사를 써 주십시오.')};return}
 if(a==='exportFile'){try{const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([exportText],{type:'text/plain'}));link.download=(unpackSave(exportText)?.kind==='partial'?'phantomhive-partial-':'phantomhive-save-')+today()+'.txt';document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),5000);toast('저장이 시작되지 않으면 전체 복사를 써 주십시오.')}catch{toast('이 화면에서는 파일 저장이 막혀 있습니다. 전체 복사를 써 주십시오.')};return}
 if(a==='records'){showRecords();return}
 if(a==='recordDeck'){browse('olddeck','최종 덱',records[i].deck);return}
 if(a==='inspect'){modify(i,true);return}
 if(a==='listback'){lastList?.();return}
 if(!G)return
 if(a==='line'||a==='skip'){nextStory(a==='skip');return}
 if(a==='chapterRetry'){chapterRetry();return}
 if(a==='endRun'){G.noRetry=true;G.ckpt=null;save();render();return}
 if(a==='restart'){dailyDay=0;hero=G.hero;asc=G.asc||0;difficulty=G.diff;G=null;view='choose';render();return}
 if(a==='deck'){browse('deck',`보유 덱 · ${G.deck.length}장`,G.deck);return}
 if(a==='maplook'){dialog('maplook',(G.act+1)+'장 '+actTitle(G.act),mapBoard(true),true);scrollMap();return}
 if(a==='bag'){showBag();return}
 if(a==='sets'){dialog('sets','유물 조합',setsDialog());return}
 if(a==='trade'){if(tradeIn(i)){closeModal();render(false);toast('매각 · 금화 +18')}return}
 if(a==='brew'){ // 1.76 — 즉석 조합 인포그래픽: 넣는 소지품 두 개(메달 + 이름) → 마름모 화살 → 고를 수 있는 결과 세 장(메달 · 이름 · 효과 칩 · 문장).
  const [p,q]=G.potions,one=id=>'<div class="bw-item">'+potionIcon(id)+'<b>'+potions[id][0]+'</b><span>'+potions[id][1]+'</span></div>'
  const outs=[['cup','#e9d9b8','로열 밀크티',[['st_block','방어도 18'],['heart','체력 +10']],'방어도를 18 얻고 체력을 10 회복합니다.'],['cup','#5a3a26','더블 에스프레소',[['bolt','에너지 +2'],['layers','카드 2장']],'에너지를 2 얻고 카드를 2장 뽑습니다.'],['bottle','#c2364f','석류 펀치',[['st_vul','전체 취약 2'],['swords','전체 피해 12']],'모든 적에게 취약을 2 걸고 피해를 12 줍니다.']]
  dialog('brew','즉석 조합','<div class="bw"><div class="fg-lab"><span class="fg-en">Blend</span><span class="fg-ko">소지품 두 개를 섞어 바로 씁니다</span></div>'
   +'<div class="bw-in">'+one(p)+'<i class="bw-plus"></i>'+one(q)+'</div>'
   +'<div class="bw-flow"><i></i><span>두 개를 모두 소모하고, 아래에서 하나를 골라 즉시 사용합니다</span></div>'
   +'<div class="bw-outs">'+outs.map(([g,c,n,chips,t],j)=>btn('blend','<span class="pico" aria-hidden="true" style="--pc:'+c+'"><svg viewBox="0 0 40 40">'+POTION_GLYPH[g]+'</svg></span><b>'+n+'</b><span class="bw-chips">'+chips.map(([i,v])=>'<em>'+ic(i)+v+'</em>').join('')+'</span><small>'+t+'</small>','bw-out','data-i="'+j+'"')).join('')+'</div>'
   +'<p class="bw-note">에너지를 쓰지 않습니다. 소지품 칸의 앞쪽 두 개가 쓰입니다.</p>'+btn('bag','취소','quiet padded')+'</div>');return}
 if(a==='blend'){if(blend(i)){closeModal();fightFeedback('power')}return}
 if(a==='drop'){dialog('discardPotion','소지품 버리기','<p>'+'‘'+potions[G.potions[i]][0]+'’ 소지품을 버리시겠습니까?</p>'+btn('confirmDrop','버리기','primary wide',`data-i="${i}"`)+btn('bag','취소','quiet wide'));return}
 if(a==='confirmDrop'){G.potions.splice(i,1);save();showBag();render(false);return}
 if(a==='relic'){dialog('relic','보유 유물',G.relics.map(relicRow).join(''));return}
 if(a==='node'){
  if(enterNode(y,i)){if(G.screen==='combat')startEntry();render();if(G.screen==='combat'){sound(G.loc==='boss'?'omen':'turn');talk();setTimeout(()=>foeLines(0),500);if(G.loc==='fight'&&G.floor!==0)toast('전투 시작')}else sound('pick')}
  return
 }
 if(a==='battleInfo'){dialog('battleinfo',HERO[G.hero].theme,relicRow(G.hero)+helpPage());return}
 if(a==='history'){dialog('history','전투 기록',G.b.history.map(t=>`<p class="logentry">${t}</p>`).join(''));return}
 if(['draw','discard','exile'].includes(a)){
  const cards=G.b[a].slice();if(a==='draw')cards.sort((u,v)=>u.id-v.id)
  browse(a,({draw:'뽑을 더미 · 순서 무관',discard:'버린 더미',exile:'소멸 더미'})[a],cards);return
 }
 if(a==='effectDetail'){
  const c=G?.b?.hand[selected]
  if(c)dialog('effectDetail',spec(c).name+(c.up?'+':''),'<p>'+desc(c)+'</p>')
  return
 }
 if(a==='hand'){selectCard(i);return}
 if(a==='foe'){
  if(selected<0){dialog('enemy',G.b.foes[i].name,enemyDialog(G.b.foes[i]))}
  else if(spec(G.b.hand[selected]).target)play(i);else play()
  return
 }
 if(a==='cancel'){selected=-1;sound('cancel');render(false);return}
 if(a==='play'){play();return}
 if(a==='end'){endTurn();fightFeedback(G.b.feedback.some(it=>it.who===-1&&it.kind==='damage')?'harm':'turn',true);return}
 if(a==='item'){const id=G.potions[i];if(id==null||G.screen!=='combat')return;dialog('item',potions[id][0],'<div class="it-top">'+potionIcon(id)+'<p>'+potions[id][1]+'</p></div><p class="tipline">소지품은 전투 중 언제든 에너지 없이 쓸 수 있고, 쓰면 사라집니다.</p>'+btn('potion','지금 사용','primary padded','data-i="'+i+'"')+btn('close','취소','quiet padded'));return}
 if(a==='potion'){closeModal();usePotion(i);fightFeedback('power');return}
 if(a==='takeCard'){const c=G.reward.cards[i];if(c){currentEntry().choice=c.id;G.deck.push(c);G.reward.cards=[];toast(spec(c).name+' 획득');sound('treasure');render(false)}return}
 if(a==='takeRelic'){if(G.reward.choices.includes(i)){let extra=G.loc==='elite'&&has(BR+4);let got=grantRelic(i);toast(got+(extra?' · '+grantRelic(rollRelic()):'')+' 획득');G.reward.choices=[];sound('treasure');render(false)}return}
 if(a==='takePotion'){if(G.potions.length>=potionCap()){toast('소지품이 가득 찼습니다.');return}G.potions.push(G.reward.potion);G.reward.potion=null;sound('treasure');render(false);return}
 if(a==='leaveReward'){if(G.reward.cards.length)currentEntry().choice=-1;leaveReward();render();return}
 if(a==='return'){changeScene('map');return}
 if(a==='heal'){if(has(BR))return;if(has(BR+12)&&G.potions.length<potionCap())G.potions.push(Math.floor(rand()*potions.length));toast('체력 +'+heal(Math.ceil(G.max*.3)+(has(17)?12:0)));sound('power');changeScene('map');return}
 if(a==='upgrade'){changeScene('upgrade');return}
 if(a==='goback'){changeScene(G.loc);return}
 if(a==='modify'){modify(i);return}
 if(a==='confirmModify'){
  let c=G.deck[details],name=spec(c).name
  if(G.screen==='remove'){trimDeck(details);toast(name+' 제거')}
  else{c.up=true;toast(name+' 강화');G.screen='map'}
  closeModal();sound('power');render();return
 }
 if(a==='treasure'){toast(grantRelic(G.treasure)+' 획득');sound('treasure');changeScene('map');return}
 if(a==='choice'){let result=resolveEvent(i);if(G.screen==='combat'){sound('omen');selected=-1;}if(result!=='remove')toast(result);render();return}
 if(a==='buy'){const top=$('.room')?.scrollTop||0;let result=buy(i);if(result!=='remove')toast(result);if(result==='구매 완료')sound('treasure');if(result==='구매 완료')lauSay.t=lauPick(LAU_LINES.bought);render(false);if(G.screen==='shop')$('.room').scrollTop=top;return}
}
document.addEventListener('input',e=>{
 let k=e.target.dataset.key;if(!k)return;prefs[k]=+e.target.value;const o=e.target.closest('label')?.querySelector('output');if(o)o.value=prefs[k];e.target.style.setProperty('--v',prefs[k]+'%');write('prefs',prefs)
})
document.addEventListener('change',e=>{
 if(e.target.dataset.key==='sfx')sound('pick')
 if(e.target.id!=='importFile')return
 const input=e.target,f=input.files?.[0],box=$('#importBox')
 if(!f||!box)return
 importData=null;box.value=''
 if(f.size>MAX_BACKUP){toast(badSave());input.value='';return}
 const reader=new FileReader()
 reader.onload=()=>{if(box.isConnected&&input.files?.[0]===f)box.value=String(reader.result||'')}
 reader.onerror=reader.onabort=()=>{if(box.isConnected&&input.files?.[0]===f){input.value='';toast(fileError())}}
 try{reader.readAsText(f)}catch{toast(fileError())}
})
document.addEventListener('click',e=>{
 const term=e.target.closest('.kw');if(term&&!term.closest('button,[data-a]')){e.preventDefault();termPop(term);return}
 if(autoMode&&e.target.closest('.autobtn')){stopAuto();return}
 if(locked||performance.now()<ignoreClick)return
 let el=e.target.closest('[data-a]')
 if(e.target===ov){closeModal();return}
 if(modal&&!ov.contains(el))return
 if(!el){if(G?.screen==='combat'&&selected>=0&&!modal)act('cancel');return}
 if(el.disabled)return
 audio();sound('click')
 const d=el.dataset;act(d.a,Number(d.i),d.k,Number(d.y))
})
document.addEventListener('pointerdown',e=>{
 if(autoMode||locked||e.button!==0)return
 audio();burst(e.clientX,e.clientY)
 const c=e.target.closest('[data-a="hand"]')
 if(c&&!modal){drag={id:e.pointerId,i:Number(c.dataset.i),x:e.clientX,y:e.clientY,el:c,active:false};c.setPointerCapture(e.pointerId)}
})
document.addEventListener('pointermove',e=>{
 if(!drag||drag.id!==e.pointerId)return
 if(!drag.active&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>12){drag.active=true;drag.el.classList.add('held');sound('pick')}
 if(drag.active){
  aim=[drag.x,drag.y,e.clientX,e.clientY]
  let tgt=document.elementFromPoint(e.clientX,e.clientY)?.closest('.foe')
  $$('.foe').forEach(x=>x.classList.toggle('hoveraim',x===tgt))
 }
})
function release(e){
 if(!drag||drag.id!==e.pointerId)return
 const d=drag;drag=null;aim=null
 if(!d.active)return
 d.el.classList.remove('held');$$('.hoveraim').forEach(x=>x.classList.remove('hoveraim'))
 ignoreClick=performance.now()+180
 let tgt=document.elementFromPoint(e.clientX,e.clientY)?.closest('.foe'),c=G.b.hand[d.i]
 if(e.type!=='pointercancel'&&c&&(spec(c).target?tgt&&!tgt.disabled:e.clientY<$('.handarea').getBoundingClientRect().top)){
  selected=d.i;play(Number(tgt?.dataset.i))
 }else{selected=-1;render(false);sound('cancel')}
}
document.addEventListener('pointerup',release)
document.addEventListener('pointercancel',release)
document.addEventListener('keydown',e=>{
 if(e.target?.tagName==='TEXTAREA'||e.target?.closest?.('#save-warning'))return
 if(e.target?.tagName==='INPUT'){if(e.key==='Enter'&&e.target.id==='seedInput')act('seedApply');return}
 if(autoMode&&(!deckDecision()||e.key==='Escape'&&!modal)){stopAuto();e.preventDefault();return}
 if(locked||e.repeat)return
 if(e.key==='Escape'){if(modal)closeModal();else if(selected>=0)act('cancel');else if(view==='choose')act('title');else settings();return}
 if(modal)return
 if(G?.screen==='story'&&(e.key===' '||e.key==='Enter')){e.preventDefault();nextStory();return}
 if(G?.screen!=='combat')return
 if(/^[1-9]$/.test(e.key))selectCard(+e.key-1)
 if(e.key.toLowerCase()==='e')act('end')
 if(e.key==='Enter'&&selected>=0){e.preventDefault();if(!spec(G.b.hand[selected]).target||alive().length===1)play(alive()[0].idx)}
})
// Share even the width constraint: one broad weapon or a narrow lane scales the whole cast together.
function fitCastSprites(){
 const stage=app.querySelector('.stage')
 if(!stage)return
 let height=Infinity
 for(const image of stage.querySelectorAll('.cast-sprite')){
  if(!image.naturalWidth)continue
  const laneWidth=image.parentElement.getBoundingClientRect().width
  height=Math.min(height,laneWidth*image.naturalHeight/image.naturalWidth)
 }
 if(Number.isFinite(height))stage.style.setProperty('--cast-width-cap',height+'px')
}
app.addEventListener('load',event=>{
 if(event.target.classList?.contains('cast-sprite'))fitCastSprites()
},true)
let layoutFrame=0
function refreshLayout(){
 if(layoutFrame)return
 layoutFrame=requestAnimationFrame(()=>{
  layoutFrame=0;size();fitCastSprites();fitRelics();fitHandText()
 })
}
function cancelAim(){
 if(drag){drag.el.classList.remove('held');drag=null}
 aim=null;$$('.hoveraim').forEach(x=>x.classList.remove('hoveraim'))
}
addEventListener('resize',refreshLayout)
document.fonts?.addEventListener?.('loadingdone',fitHandText)
addEventListener('pgo-language-ready',fitHandText)
addEventListener('blur',cancelAim)
addEventListener('pageshow',refreshLayout)
document.addEventListener('fullscreenchange',()=>{refreshLayout();if(modal==='settings')settings()})
document.addEventListener('visibilitychange',()=>{
 if(document.hidden){cancelAim();ctx?.suspend().catch(()=>{})}
 else{refreshLayout();ctx?.resume().catch(()=>{})}
 bgmSync()
})
addEventListener('storage',ev=>{
 if(ev.storageArea===localStorage&&SaveStore.changed(ev.key)){
  stopAuto(false)
  toast(saveConflict())
 }
})
SaveStore.watch(saveStatus)
if(SaveStore.repaired)toast(localized('저장 위치를 복구했습니다.','Save location restored.','セーブ先を復旧しました。'))
if(SaveStore.damaged.size)toast(localized('손상된 저장 항목을 제외하고 열었습니다.','Skipped damaged save entries.','破損したセーブ項目を除いて開きました。'))
render()
if(SaveStore.choices.length)recoveryDialog()

matchMedia('(aspect-ratio < 1/1)').addEventListener('change',()=>{if(G?.screen==='map')render(false);if(modal==='maplook')act('maplook')})
// 16.9 — 마우스 오른쪽 클릭은 뒤로 가기: 창 닫기 → 처음 보는 말 닫기 → 카드 선택 취소 → 강화·제거 화면에서 돌아가기 → 주인공 선택에서 타이틀로.
// 글자 칸(기록 내보내기, 시드 입력) 안에서는 원래 메뉴를 그대로 둔다. 뒤로 갈 곳이 없으면 아무것도 하지 않는다.
// 17.1: contextmenu가 오지 않는 환경(마우스 제스처 확장 등)을 위해 오른쪽 버튼을 뗄 때에도 같은 동작을 한다.
function goBack(){
 try{
  const learn=document.querySelector('.learn'),tip=document.querySelector('.coach [data-a="coachNext"]')
  if(modal){closeModal();return}
  if(learn){learn.click();return}
  if(tip){tip.click();return}
  if(view==='game'&&G){
   if(selected>=0){act('cancel');return}
   if(G.screen==='upgrade'||G.screen==='remove'){act('goback');return}
  }
  if(view==='choose'){act('title');return}
 }catch(err){console.error(err)}
}
let backDown=0,backDone=0
const backField=e=>['INPUT','TEXTAREA'].includes(e.target?.tagName)
window.addEventListener('contextmenu',e=>{
 if(backField(e))return
 e.preventDefault()
 if(Date.now()-backDone<350)return
 backDone=Date.now();goBack()
},true)
window.addEventListener('pointerdown',e=>{if(e.button===2)backDown=Date.now()},true)
window.addEventListener('pointerup',e=>{
 if(e.button!==2||backField(e))return
 const t=backDown
 setTimeout(()=>{if(backDone<t){backDone=Date.now();goBack()}},120)
},true)
