const fs=require('node:fs'),assert=require('node:assert/strict')
const data=['data','engine'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8')).join('\n')
function suite(){
 const id=n=>CARD.findIndex(c=>c.name===n)
 function start(name){
  newRun(0,0,719);G.boss=2;beginFight('boss');let b=G.b
  b.order=6;b.hand=[newCard(id(name)),newCard(0),newCard(1)];b.energy=5;b.draw=[newCard(0),newCard(1),newCard(2)];return b
 }
 for(let h of [0,1]){
  assert.equal(pools[h].core.length,h?101:107);assert.equal(new Set([...pools[h].core,...pools[h].side]).size,174)
  for(let r=1;r<=3;r++)for(let src of ['core','side','neutral']){
   newRun(h,0,221);const card=rollCard(r,[],src);assert.equal(spec(card).rarity,r);assert(src==='neutral'?card.id>=neutral:pools[h][src].includes(card.id))
  }
 }
 // 20.7 — 방해 카드: 의심·악몽은 쓸 수 없고, 족쇄는 비용 1로 써서 없앤다. 의심은 손에 남으면 약화 1.
 {let b=start('족쇄');assert(useCard(0,0));assert(b.exile.some(c=>c.id===SHACKLE));b=start('악몽');assert(!useCard(0,0))}
 // 첫 공격에 상태 이상이 없는 보스. 턴 종료 전후의 [약화, 취약, 가호]를 비교한다.
 const smoke=id('매운 연기')
 for(const [hand,before,after] of [
  [[DOUBT],                 [0,0,0],[1,0,0]],
  [[smoke],                 [0,0,0],[0,1,0]],
  [[DOUBT,smoke],           [0,0,0],[1,1,0]],
  [[DOUBT,DOUBT,smoke,smoke],[0,0,0],[2,2,0]],
  [[],                      [2,1,1],[1,0,1]],
  [[DOUBT,smoke],           [1,3,0],[1,3,0]],
  [[DOUBT,smoke],           [0,0,1],[0,1,0]],
  [[smoke,DOUBT],           [0,0,1],[1,0,0]],
  [[DOUBT,smoke],           [2,1,2],[1,0,0]]
 ]){
  const b=start('의심')
  b.hand=hand.map(i=>newCard(i))
  b.draw=Array.from({length:5},()=>newCard(0))
  ;[b.weak,b.vul,b.ward]=before
  for(let i=0;i<b.hand.length;i++)assert(!useCard(i,0))
  endTurn()
  assert.deepEqual([b.weak,b.vul,b.ward],after,JSON.stringify({hand,before}))
  assert.deepEqual(b.discard.map(c=>c.id),hand)
 }
 // 가호가 의심을 먼저 막고, 매운 연기와 적의 저주가 각각 취약 1을 더한다.
 {
  const b=start('의심')
  b.boss=0;b.ward=1;b.hand=[newCard(DOUBT),newCard(smoke)]
  assert.equal(intent(b.foes[0]).k,'curse')
  endTurn()
  assert.deepEqual([b.weak,b.vul,b.ward],[0,2,0])
 }
 console.log('PASS: doubt/smoke, duration stacking, hand order and ward consumption')
 for(let i=neutral;i<DOUBT;i++)for(let up of [false,true]){
  let b=start(CARD[i].name);b.hand[0].up=up;b.discard.push(newCard(1));assert(useCard(0,0,[1]));assert(!desc(newCard(i,up)).includes('undefined'));endTurn()
 }
 let b=start('세 수 앞');let before=JSON.stringify(G);assert.deepEqual(manipulation(0).cards.map(c=>c.id),[2,1,0]);assert.equal(before,JSON.stringify(G));useCard(0,0,[2,0]);assert.equal(b.hand.at(-1).id,0);assert.equal(b.draw.at(-1).id,2)
 b=start('밀랍 봉인');useCard(0,0,[1]);assert(b.exile.some(c=>c.id===1))
 b=start('인쇄 원판');useCard(0,0,[1]);assert(b.hand.at(-1).temporary);assert.equal(cost(b.hand.at(-1)),0)
 b=start('보류된 편지');useCard(0,0,[1]);endTurn();assert.equal(b.hand[0].id,1);assert(!b.hand[0].held)
 b=start('기억의 서랍');b.discard=[newCard(3),newCard(2)];useCard(0,0,[1]);assert.equal(b.hand.at(-1).id,2)
 b=start('장부 수정');useCard(0,0,[0]);assert.equal(cost(b.hand[0]),0)
 for(let i=0;i<4;i++){newRun(1,0,333);setDaily(20261207);bless(i);const snap=JSON.stringify(G);newRun(1,0,333);setDaily(20261207);bless(i);assert.equal(snap,JSON.stringify(G))}
 let seen=new Set(),elite=new Set(),campania=new Set(),druittChapters=new Set()
 for(let a=0;a<LAST;a++)for(let i=0;i<60;i++){
  newRun(1,0,19921*i+1);G.act=a;G.floor=i%7;beginFight('fight');for(let e of alive()){seen.add(e.id);assert(habits[e.habit]);assert(Number.isFinite(intent(e).total))}
  beginFight('elite');elite.add(G.b.foes[0].rule)
  const name=G.b.foes[0].name
  if(ACTS[a][0]==='호화 여객선 캄파니아호')campania.add(name)
  if(name==='드루이트 자작')druittChapters.add(a+1)
 }
 assert.deepEqual(druittChapters,new Set([1,5]))
 for(const name of ['리안 스토커','로널드 녹스','아우로라 학회 신도','드루이트 자작'])assert(campania.has(name),name)
 {const kept=new Set(ARCS.flatMap((arc,a)=>arc.foes.map(f=>a*10+f[1])));assert.equal(kept.size,51);for(const id of seen)assert(kept.has(id),'removed foe '+id);assert.equal(seen.size,kept.size,'foes '+seen.size)}assert.equal(elite.size,9)
 for(let h of [0,1])for(let i=castStart;i<castStart+10;i++){
  newRun(h,0,100);G.relics.push(2,3,4,5);bless(2);G.event=i;assert.equal(eventView().length,6);assert(resolveEvent(2))
 }
 newRun(0,0,311,20);G.act=LAST-1;G.loc='boss';makeMap();G.finale=true;beginFight('boss');hurt(G.b.foes[0],G.b.foes[0].hp,true,true);assert.equal(G.b.foes[0].hp,160);assert(!finished());hurt(G.b.foes[0],999,true,true);checkEnd();assert(finished())
 console.log('PASS: 80 enemy templates over 8 acts, 9 elite rules, neutral cards, deck operations, daily replay, branching events, ascension 20')
}
Function('assert',data+';DUO_BOSS=false;('+suite.toString()+')()')(assert)
