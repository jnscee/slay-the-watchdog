const fs=require('node:fs'),assert=require('node:assert/strict')
const code=['data','engine'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8')).join('\n')
function tests(){
 for(let h of [0,1]){
  assert.equal(paths[h].length,7)
  assert.equal(CARD.filter(c=>c.hero===h&&c.path).length,122+(h?0:1))
  for(let a=0;a<=20;a++){
   newRun(h,0,110203,a);beginFight('fight')
   assert.equal(G.deck.length,10+Number(a>=10))
   assert.equal(G.potions.length,Number(a<15))
   assert.equal(G.money,a>=5?69:99)
  }
  for(let i=0;i<10;i++){
   newRun(h,0,1301+i);G.act=Math.min(Math.floor(i*LAST/10),LAST-1);G.boss=i;G.loc='boss';beginFight('boss')
   assert.equal(G.b.foes[0].name,ACTS[G.act][2]);assert(intent(G.b.foes[0]).total>=0)
   G=JSON.parse(JSON.stringify(G));let b=G.b,e=b.foes[0];b.energy=99;b.hand=[newCard(h?34:0),newCard(h?34:0)]
   assert(useCard(0,0));assert(useCard(0,0))
   if(i===0)assert.equal(e.block,5)
   if(i===9){hurt(e,e.hp,true,true);assert.equal(e.hp,120);assert(e.phase)}
  }
  // 16.0 — 8막: 막마다 정해진 보스, 비밀막 없음, 마지막 막의 시엘을 두 번 쓰러뜨리면 엔딩.
  newRun(h,0,481);G.screen='rest';assert(!takeKey(0))
  for(let a=0;a<LAST;a++){newRun(h,0,600+a);G.act=a;makeMap();G.loc='boss';beginFight('boss');assert.equal(G.b.boss,ARCS[a].kit);assert.equal(G.b.foes[0].name,ACTS[a][2]);assert.equal(G.b.foes[0].max,Math.round(ARCS[a].hp*1.2*(a>=FOE_HP_FROM?FOE_HP:1)*(a>=WALL_FROM?WALL_HP:1)))}
  // 18.5 — 1장 보스전은 그렐과 마담 레드가 함께 나오고, 둘을 모두 쓰러뜨려야 끝난다.
  DUO_BOSS=true;newRun(h,0,481);G.act=0;G.loc='boss';beginFight('boss')
  assert.deepEqual(G.b.foes.map(e=>e.name),[ACTS[0][2],'마담 레드']);assert(G.b.foes[1].partner&&G.b.foes[1].street&&!G.b.foes[0].street)
  assert.equal(G.b.foes[0].max,Math.round(ARCS[0].hp*DUO_HP[0]*1.2));assert.equal(G.b.foes[1].max,Math.round(ARCS[0].hp*DUO_HP[1]*1.2))
  hurt(G.b.foes[0],999,true,true);checkEnd();assert.equal(G.screen,'combat');hurt(G.b.foes[1],999,true,true);checkEnd();assert.notEqual(G.screen,'combat')
  newRun(h,0,484);G.act=1;G.loc='boss';beginFight('boss');assert.equal(G.b.foes.length,1);DUO_BOSS=false
  newRun(h,0,482);G.act=3;G.loc='boss';beginFight('boss');hurt(G.b.foes[0],999,true,true);checkEnd();leaveReward();assert.equal(G.act,4);assert(has(SNAKE)&&G.snake);assert.equal(G.screen,'story');assert.equal(storyLines(),STORY[4])
  newRun(h,0,483);G.act=LAST-1;G.loc='boss';G.finale=true;beginFight('boss');hurt(G.b.foes[0],G.b.foes[0].hp,true,true);assert(!finished());hurt(G.b.foes[0],G.b.foes[0].hp,true,true);checkEnd();assert(finished());assert.equal(storyLines(),STORY[LAST])
  newRun(h,0,79);grantRelic(BR+2);assert.equal(G.money,319);beginFight('fight');G.b.hand=[newCard(DEBT),newCard(THREAD)];assert(!useCard(0,0));assert(!useCard(1,0));G.b.block=100;let hp=G.hp;endTurn();assert.equal(G.hp,hp-2);assert(G.b.exile.some(c=>c.id===THREAD))
 }
 console.log('PASS: orders, card paths, ascension 0–20, 10 bosses, 8 acts, snake joins, true-Ciel ending, curse, status')
}
Function('assert',code+';DUO_BOSS=false;('+tests.toString()+')()')(assert)
