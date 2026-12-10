'use strict'
const fs = require('node:fs')
const path = require('node:path')
const assert = require('node:assert/strict')
const code = ['data.js','engine.js'].map(name=>fs.readFileSync(path.join(__dirname,'..','dist',name),'utf8')).join('\n')
const tests = function(){
  assert.equal(CARD.length,380)
  assert.equal(new Set(CARD.map(c=>c.name)).size,380)
  for(let i=0;i<THREAD;i++)for(let up of [false,true]){
    newRun(CARD[i].hero,0,903+i)
    G.act=2
    beginFight('boss')
    let b=G.b,c=newCard(i,up)
    b.hand=[c];b.energy=5;b.clue=5;b.played=2
    for(let f of spec(c).fx)assert.ok(PLAIN[f[0]],f[0])
    assert(!desc(c).includes('undefined'))
    if(spec(c).target){let snapshot=JSON.stringify(G);assert.equal(useCard(0,-1),false);assert.equal(JSON.stringify(G),snapshot)}
    assert(useCard(0,0))
    assert.equal(b.played,3)
    assert(!JSON.stringify(G).includes('NaN'))
    assert(b.energy>=0&&b.foes[0].hp>=0&&G.hp>0)
    endTurn()
    assert(b.hand.length<=10)
    assert(G.hp>=0&&G.hp<=G.max)
  }
  for(let seed=1;seed<=300;seed++){
    newRun(seed%2,0,seed*15943)
    for(let a=0;a<LAST;a++){
      G.act=a;makeMap()
      assert.equal(G.map.length,8)
      G.map.slice(0,-1).forEach((r,i)=>{
        for(let n of r){assert(n.next.length);for(let j of n.next)assert(G.map[i+1][j])}
        for(let n of G.map[i+1])assert(r.some(x=>x.next.includes(n.x)))
      })
      assert.equal(G.map[7][0].type,'boss')
    }
  }
  for(let h of [0,1]){
    newRun(h,0,63);G.screen='map';enterNode(0,0)
    let b=G.b,s=JSON.stringify(G)
    endTurn();const after=JSON.stringify(G);G=JSON.parse(s);endTurn();assert.equal(JSON.stringify(G),after)
    for(let i=0;i<potions.length;i++){beginFight('boss');G.potions=[i];usePotion(0);assert.equal(G.potions.length,0)}
    G.b.foes[0].hp=0;checkEnd();assert.equal(G.screen,'reward');assert.equal(new Set(G.reward.cards.map(x=>x.id)).size,3)
    leaveReward();assert.equal(G.screen,'map')
    G.loc='boss';G.act=LAST-1;beginFight('boss');assert.equal(G.b.foes[0].name,'블라바트 스카이');G.b.foes[0].hp=0;checkEnd();assert.equal(G.act,LAST-1);assert(G.interlude);assert.equal(G.screen,'story');assert.equal(storyLines(),STORY_FINALE);startFinale();assert(G.b.finale&&G.b.boss===9);assert.equal(G.b.foes[0].name,'시엘 팬텀하이브');G.b.foes[0].phase=true;G.b.foes[0].hp=0;checkEnd();assert.equal(G.act,LAST);assert.equal(G.screen,'story')
    newRun(h,0,187);G.screen='map';G.map[0][0].type='shop';enterNode(0,0);let cash=G.money;buy(0);assert.equal(G.deck.length,11);assert.equal(G.money,cash-G.shop[0].price);buy(0);assert.equal(G.deck.length,11)
    G.money=200;buy(G.shop.length-1);trimDeck(0);assert.equal(G.deck.length,10);assert.equal(G.money,140)
    G.screen='map';G.map[1][G.map[0][0].next[0]].type='event';enterNode(1,G.map[0][0].next[0]);assert.equal(G.screen,'event')
    G.hp=1;G.relics.push(11);beginFight('elite');loseHp(5);assert(G.hp>0&&!has(11));loseHp(500);checkEnd();assert.equal(G.screen,'defeat')
  }
  assert.equal(new Set(CARD.map(c=>JSON.stringify(c.fx))).size,380)
  assert.equal(new Set(relics.map(r=>r[0])).size,200)
  assert.equal(potions.length,30);assert.equal(EVENTS.length,87)
  for(let j=0;j<EVENTS.length;j++)for(let k=0;k<2;k++){
    newRun(0,0,500+j);G.money=130;G.event=j;G.screen='event'
    assert(resolveEvent(k),'event '+j+' option '+k)
    assert(['map','remove','combat'].includes(G.screen))
  }
  for(let i=22;i<BR;i++){
    newRun(i%2,0,i);beginFight('boss');grantRelic(i)
    proc(relics[i][3]);assert(G.b.history.some(x=>x.includes(relics[i][0])))
  }
  console.log('PASS: 704 card variants, 900 route graphs, both characters, save round trips, inventory, shop, boss, victory and defeat')
}
Function('assert',code+'\n;DUO_BOSS=false;('+tests.toString()+')()')(assert)
