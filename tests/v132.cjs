// 13.2 회귀 검사 — 주인공 전용 보스 유물, 예상 피해 표시, 오토 평가식 교체
const fs=require('node:fs'),assert=require('node:assert/strict')
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=d;return true},$=()=>({}),$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 const [LAMP,KERCHIEF,BELL,CONTRACT]=[BR+6,BR+7,BR+8,BR+9]
 assert.equal(relics.length,199);assert.deepEqual(heroBossRelics,[[LAMP,BELL],[KERCHIEF,CONTRACT]])
 for(const i of [LAMP,KERCHIEF,BELL,CONTRACT])assert(relics[i][1].startsWith(i===LAMP||i===BELL?'시엘 전용':'세바스찬 전용'))
 // 일반·강적·보물·상점 풀에는 보스 유물이 나오지 않는다.
 newRun(0,0,11);for(let k=0;k<400;k++){const r=rollRelic();assert(r<BR||restRelics.includes(r))}
 // 보스 보상은 해당 주인공 전용 유물만 제시한다.
 for(let h=0;h<2;h++){
  const seen=new Set()
  for(let s=1;s<=160;s++){newRun(h,0,9000+s);G.loc='boss';beginFight('boss');G.b.foes[0].hp=0;checkEnd();G.reward.choices.forEach(i=>seen.add(i));assert.equal(G.reward.choices.length,3)}
  for(const i of heroBossRelics[h])assert(seen.has(i),'offer '+i)
  for(const i of heroBossRelics[1-h])assert(!seen.has(i),'foreign '+i)
 }
 // 서재의 램프: 에너지 +1, 턴 시작 통찰 없음
 newRun(0,0,77);G.relics.push(LAMP);beginFight('fight');assert.equal(G.b.clue,0);const e0=G.b.energy
 newRun(0,0,77);beginFight('fight');assert.equal(G.b.clue,1);assert.equal(e0,G.b.energy+1)
 for(const own of [true,false]){newRun(0,0,76);if(own)G.relics.push(LAMP);beginFight('fight');G.hp=G.max=999;for(let k=0;k<2&&G.screen==='combat';k++){G.b.hand=[];G.b.block=999;endTurn()}if(G.screen==='combat')assert.equal(G.b.energy,own?4:3,'third turn energy')}
 // 추적의 종소리: 자동 표식이 가장 약한 적 하나에 2
 newRun(0,0,78);G.relics.push(BELL);G.floor=4;beginFight('fight');{const fs=alive().slice().sort((x,y)=>x.hp-y.hp||x.idx-y.idx);assert.equal(fs[0].mark,2);fs.slice(1).forEach(e=>assert.equal(e.mark,0));const blk=G.b.block
 newRun(0,0,78);G.floor=4;beginFight('fight');assert(alive().every(e=>e.mark===1));assert.equal(G.b.block,blk)}
 // 흰 손수건: 반격 유지(최대 20), 추격이 반격 +3으로 바뀜
 for(const own of [true,false]){
  newRun(1,0,79);if(own)G.relics.push(KERCHIEF);beginFight('fight');G.hp=G.max=999;G.b.counter=17;G.b.hand=[];G.b.block=999;endTurn();if(own)assert.equal(G.b.counter,17);else assert(G.b.counter<17)
  if(own){alive().forEach(e=>{e.hp=e.max=500});G.b.counter=40;G.b.hand=[];G.b.block=999;endTurn();assert.equal(G.b.counter,20)}
  G.b.hand=[newCard(36),newCard(36),newCard(36)];G.b.played=0;G.b.energy=9;alive().forEach(e=>{e.hp=e.max=500})
  const before=G.b.counter;for(let k=0;k<3;k++)assert(useCard(0,alive()[0].idx))
  assert.equal(G.b.feedback.some(f=>f.text==='추격!'),!own);if(own)assert.equal(G.b.counter,before+3)
 }
 // 악마의 계약서: 에너지 +1, 남은 손패 1장당 체력 1
 newRun(1,0,80);G.relics.push(CONTRACT);beginFight('fight');const en=G.b.energy;newRun(1,0,80);beginFight('fight');assert.equal(en,G.b.energy+1)
 newRun(1,0,81);G.relics.push(CONTRACT);beginFight('fight');G.b.block=999;G.b.hand=[newCard(34),newCard(35),{...newCard(36),held:true},newCard(THREAD),newCard(DEBT)];G.hp=50;endTurn();assert.equal(G.hp,50-2-2)
 // 예상 피해: 다단 공격과 방어도를 순서대로 계산한다.
 view='game';newRun(0,0,82);beginFight('fight');G.b.hand=[];const t=alive().map(intent)
 G.b.block=0;let raw=t.reduce((s,x)=>s+x.total,0);assert.equal(forecast().loss,raw)
 G.b.block=999;assert.equal(forecast().loss,0);G.b.hand=[newCard(DEBT)];assert.equal(forecast().loss,2)
 G.b.block=0;G.b.hand=[];G.hp=1;if(raw)assert(forecastTag().includes('치명'))
 assert(combat().includes('forecast')||!raw)
 // 오토 평가식: 13.1식을 보존하고, 13.2식은 시엘 계통 효과(표식·사용인)를 1점 이상으로 평가한다.
 assert.equal(typeof legacyScoreCard,'function');assert.equal(typeof legacySelectMove,'function')
 const byKey=k=>CARD.findIndex(c=>c.hero===0&&c.fx.length===1&&c.fx[0][0]===k)
 for(const k of ['markAll','crew'])if(byKey(k)>=0)assert(scoreCard(newCard(byKey(k)))>legacyScoreCard(newCard(byKey(k))),k)
 // 전용 보스 유물을 들고 전체 오토가 멈추지 않는다.
 const plainRun=newRun
 for(let h=0;h<2;h++)for(const r of heroBossRelics[h]){
  newRun=(...a)=>{plainRun(...a);G.relics.push(r)}
  try{for(let s=1;s<=6;s++){const res=computeCase(h,0,600+s,s%4,s%3,s,false,undefined,undefined,undefined,undefined,0);assert(res.steps>0&&has(r))}}
  finally{newRun=plainRun}
 }
 console.log('PASS: 4 hero boss relics, offers by hero, lamp, bell, kerchief, contract, damage forecast, auto scoring')
}
Function('assert',mocks+files.join('\n')+';DUO_BOSS=false;('+test.toString()+')()')(assert)
