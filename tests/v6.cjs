const fs=require('node:fs'),assert=require('node:assert/strict')
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=d;return true},$=()=>({}),matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{};`
function test(){
 render=()=>{if(G.screen==='combat')currentEntry();save()};fightFeedback=()=>{updateEntry();render()}
 view='game';let calls=0,wins=0
 for(let h=0;h<2;h++)for(let style=0;style<3;style++)for(let j=0;j<12;j++){
  newRun(h,0,3143+j);bless(j%4);autoStyle=style
  let actions=0
  // 15.1 — 판 전체 오토는 없다. 전투는 '이번 전투만' 오토가, 전투 밖 선택은 사람 대신 전략 함수가 고른다.
  // 1.52 — 이어하기: 짝수 판은 장 처음부터 한 번 다시 하고, 홀수 판은 바로 끝낸다.
  let retries=0
  while(!['victory','defeat'].includes(G.screen)||canRetry()){
   assert(++actions<5000,'stall '+G.screen);calls++
   if(canRetry()){assert(!G.recorded&&saved===G);if(j%2){act('endRun');assert(G.recorded)}else{const a0=G.act;act('chapterRetry');retries++;assert(G.retried&&!G.ckpt&&G.screen==='map'&&G.act===a0&&G.hp>0&&!G.b)}continue}
   if(G.screen==='combat'){autoMode='fight';for(let k=0;k<400&&autoMode&&G.screen==='combat';k++)tickAuto();stopAuto()}
   else{const m=nextAuto(style),[a,i]=m;if(a==='skipStory')nextStory(true);else if(a==='alter'){details=i;act('confirmModify')}else act(...m)}
  }
  assert(['victory','defeat'].includes(G.screen),G.screen)
  assert(retries<=1);assert(G.assisted&&G.recorded);if(G.screen==='victory')wins++
  assert.equal(unlocks[h],0)
 }
 assert.equal(ledger().heroes[0].n,0)
 const prior=JSON.stringify(G)
 const a=compareCase(0,84389,2);assert.deepEqual(a,compareCase(0,84389,2));assert.equal(JSON.stringify(G),prior)
 records=[{ruleset:13,hero:0,diff:0,time:Date.now()+10,win:true,journal:[{enemy:'시험',hp:25,end:14,choice:5,offers:[4,5,6]}]}]
 assert.equal(ledger().heroes[0].n,1);assert.equal(ledger().heroes[0].n,1)
 newRun(0,0,7117);bless(1);G.screen='map';act('aiBattle');tickAuto();assert.equal(G.screen,'map');act(...nextAuto(1));assert.equal(G.screen,'combat');stopAuto()
 const snap=JSON.stringify(G);nextAuto(1);assert.equal(JSON.stringify(G),snap)
 autoMode='fight';for(let i=0;i<100&&autoMode;i++)tickAuto()
 assert.equal(G.screen,'reward');assert(!autoMode);assert(G.reward.cards.length)
 console.log('PASS: 72 runs with battle-only auto, '+calls+' actions, '+wins+' wins, pause at reward, comparison, stats and unlock isolation')
 // 안개 사냥개의 연속 두 공격(8, 10). 새 취약은 두 번째 공격부터, 기존 취약은 첫 공격에도 적용된다.
 for(const mode of ['','fight','battle'])for(const oldVul of [0,1]){
  newRun(1,0,1);G.screen='map';assert(enterNode(0,0))
  const b=G.b,e=b.foes[0]
  b.hand=[newCard(DOUBT),newCard(HEX0+1)]
  b.vul=oldVul
  // 2턴에 은식기 한 장만 사용 가능. 버린 방해 카드는 3턴까지 다시 뽑지 않는다.
  b.draw=Array.from({length:9},()=>newCard(THREAD))
  b.draw.push(newCard(34))
  autoMode=mode
  function finishTurn(damage){
   const hp=G.hp,turn=b.turn
   assert.equal(intent(e).total,damage)
   assert.equal(forecast().loss,damage)
   if(mode)tickAuto();else act('end')
   assert.equal(b.turn,turn+1)
   assert.equal(hp-G.hp,damage)
  }
  finishTurn(oldVul?12:8)
  assert.deepEqual([b.weak,b.vul],[1,1])
  const hp=e.hp
  if(mode)tickAuto();else{selected=0;act('foe',0)}
  assert.equal(hp-e.hp,4) // 약화로 은식기 피해 6 → 4
  finishTurn(15)
  assert.deepEqual([b.weak,b.vul],[0,0])
  assert.equal(!!G.assisted,!!mode)
  stopAuto()
 }
 console.log('PASS: manual, fight and battle auto; forecast, actual HP loss, weakened attack and expiry')
}
Function('assert',mocks+files.join('\n')+';('+test.toString()+')()')(assert)
