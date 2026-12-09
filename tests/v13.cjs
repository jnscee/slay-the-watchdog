const fs=require('node:fs'),assert=require('node:assert/strict')
const code=['data','engine','strategy'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8')).join('\n')
function test(){
 for(let h=0;h<=1;h++)for(let k=0;k<7;k++){
  newRun(h,0,77);beginFight('boss');let b=G.b
  linkPlay({path:paths[h][(k+1)%7]});startTurn();linkPlay({path:paths[h][k]})
  assert(b.linkUsed);assert.equal(b.lead,null);assert(b.history[0].includes(links13[h][k][0]))
  linkPlay({path:paths[h][k]});assert.equal(b.lead,null)
  startTurn();linkPlay({path:paths[h][k]});linkPlay({path:paths[h][k]});assert.equal(b.bank,1)
 }
 for(let i=0;i<19;i++){
  newRun(0,0,1104);G.act=Math.min(3,Math.floor((i<10?i:i-10)/3));G.boss=i<10?i:0;beginFight(i<10?'boss':'elite')
  let b=G.b,e=b.foes[0];if(i>=10)e.rule=i-10
  assert.equal(challenge(e),null);b.turn=2;assert.equal(challenge(e).name,trials[i][0])
  b.firstType='스킬';b.riposte=b.alternate=b.fulfilled=true;b.hand=[];b.attacks=i===17?1:2;b.played=i===14?3:i===4?4:2;b.block=15;b.energy=i===15?0:1;e.weak=1;alive().forEach(x=>x.mark=1)
  assert(challenge(e).met,'counter '+i);assert.equal(intent(e).k,'hit')
 }
 for(let j of [0,3,6])for(let k=0;k<2;k++){
  newRun(0,0,555);G.act=(EVENT_ACTS[sideStart+j+1+k]||[0])[0];makeMap();G.event=sideStart+j;G.screen='event';resolveEvent(k);G.map[0][0]=G.map[0][0]||{type:'event',next:[]};G.map[0][0].type='event';assert(enterNode(0,0));assert.equal(G.event,sideStart+j+1+k)
 }
 for(let i of [0,1,2]){
  newRun(1,0,144);beginFight('fight');G.potions=[1,2,3];assert(blend(i));assert.deepEqual(G.potions,[3]);assert(!blend(i))
 }
 for(let j=0;j<suites.length;j++){newRun(0,0,55);G.relics=suiteItems[j].slice(0,2);assert(suiteOn(j))}
 newRun(1,0,989);G.screen='map';G.map[0][0].type='shop';enterNode(0,0);assert.equal(G.shop.filter(x=>x.sale).length,1);G.potions=[1,2];assert(tradeIn(0));assert(!tradeIn(0))
 for(let y of [4]){let a=G.map[y].filter(n=>n.sign);assert.equal(a.length,2);assert(G.map[y-1].some(n=>a.every(d=>n.next.includes(d.x))))}
 const id=CARD.findIndex(d=>d.name==='인쇄 원판')
 beginFight('boss');G.b.hand=[newCard(id),newCard(id),newCard(1)];assert.deepEqual(manipulation(0).cards.map(c=>c.id),[1])
 const result=computeCase(0,1,130047*199217>>>0,3,2,47,true);assert(result.steps>0)
 console.log('PASS: 14 links, 19 counters, 6 follow-ups, 3 blends, 5 suites, trade, forks, replication regression')
}
Function('assert',code+';DUO_BOSS=false;('+test.toString()+')()')(assert)
