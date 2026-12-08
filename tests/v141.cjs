// 14.1 회귀 검사 — 7단계 2차: 공명 카드·연쇄·미리보기, 보스별 파훼·2단계, 위험도·경로 예측·막별 갈림길, 유물 조합·상점 전용 유물·새 소지품, 연속 사건 2편, 카드별 연출, 승천 1·6·12
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../dist/'
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(dir+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=JSON.parse(JSON.stringify(d));return true},$=()=>({}),$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 render=()=>{}
 // 7.0 공명 카드: 2장으로 센다, 공명 연쇄, 보상 미리보기
 const att=CARD.map((c,i)=>c.fx.some(([k])=>k==='attune')?i:-1).filter(i=>i>=0);assert.equal(att.length,4)
 for(const id of att)assert(pools[CARD[id].hero].core.includes(id)&&CARD[id].draft)
 newRun(0,0,900);const chess=att[0];G.deck.push(newCard(chess),newCard(chess));assert.equal(resonanceOf()[0],0);G.deck.push(newCard(chess));assert.equal(resonanceOf()[0],1)
 assert(resoBadge(newCard(chess),'takeCard').includes('공명'))
 beginFight('fight');G.b.hand=[newCard(chess),newCard(chess)];G.b.energy=9;const blk=G.b.block;useCard(0,0);assert.equal(G.b.block,blk);useCard(0,0);assert.equal(G.b.block,blk+2,'chain block')
 // 중립 보상에는 주인공 카드가 섞이지 않는다
 for(let k=0;k<200;k++)assert.equal(CARD[rollCard(0,[],'neutral').id].hero,2)
 // 8.0 보스별 파훼 보너스, 승천 12의 조건 3회, 2단계
 for(let i=0;i<10;i++){newRun(0,0,910+i);G.boss=i;G.loc='boss';beginFight('boss');const e=G.b.foes[0];e.block=30;e.strength=4;assert(breakBonus(e)===breakBonusText[i])}
 newRun(0,0,920);G.asc=12;assert.equal(breakNeed(),3);G.asc=0;assert.equal(breakNeed(),2)
 newRun(0,0,921);G.loc='elite';G.floor=4;beginFight('elite');{const e=G.b.foes[0],s=e.strength;hurt(e,Math.ceil(e.hp/2)+1,true,true);assert(e.half);assert.equal(e.strength,s+1)}
 // 9.0 위험도, 경로 예측, 막별 갈림길
 newRun(0,0,930);G.screen='map';assert.equal(riskOf({type:'elite',sign:'red'}),3);assert.equal(riskOf({type:'rest'}),0)
 const f=routeForecast();assert(f.length>=1&&f.every(r=>r.count.elite>=0))
 newRun(0,0,931);G.act=1;makeMap();G.screen='map';G.floor=-1;G.scope=0;{const row=G.map[0];row[0].sign='blue';row[0].type='rest';enterNode(0,0);assert.equal(G.scope,1)}
 newRun(0,0,932);G.act=2;G.sign='red';G.loc='fight';beginFight('fight');const rel=G.relics.length;G.b.foes.forEach(e=>e.hp=0);checkEnd();assert(G.reward.bonus);assert.equal(G.relics.length,rel+1)
 // 13.0 승천 1·6
 newRun(0,0,940,1);G.act=0;makeMap();assert(G.map.flat().filter(n=>n.type==='elite').length>=1)
 newRun(0,0,941,6);assert.equal(G.hp,Math.round(G.max*.9));newRun(0,0,941,5);assert.equal(G.hp,G.max)
 // 10.0 새 유물 조합, 상점 전용 유물, 새 소지품
 assert.equal(suites.length,7)
 newRun(0,0,950);G.relics=suiteItems[5].slice(0,2);beginFight('fight');assert(alive().every(e=>e.mark>=2))
 newRun(1,0,951);G.relics=suiteItems[6].slice(0,2);beginFight('fight');G.hp=10;alive()[0].block=0;hurt(alive()[0],999,true,true);assert.equal(G.hp,12)
 assert.equal(shopRelics.length,3);for(let k=0;k<200;k++)assert(!shopRelics.includes(rollRelic()))
 newRun(0,0,952);G.money=999;{const n=G.map[0][0];G.map[0]=[{...n,type:'shop',x:0,next:n.next}];G.screen='map';G.floor=-1;enterNode(0,0)}
 const ex=G.shop.findIndex(v=>v.exclusive);assert(ex>0);G.shop[ex].i=BR+11;buy(ex);assert(has(BR+11));G.shop[0].c.up=false;buy(0);assert(G.deck.at(-1).up)
 newRun(0,0,953);G.relics.push(BR+10);beginFight('fight');assert.equal(G.b.block,8+6)
 for(const [id,check] of [[24,()=>G.b.strength===1&&G.b.block>=8],[25,()=>alive().every(e=>e.vul>=2&&e.mark>=2)],[26,()=>G.b.hand.length===7]]){newRun(0,0,960+id);beginFight('fight');G.b.block=0;G.b.strength=0;alive().forEach(e=>{e.vul=0;e.mark=0});G.potions=[id];usePotion(0);if(G.screen==='combat')assert(check(),'potion '+id)}
 // 11.0 연속 사건 2편
 for(const [start,actions] of [[sideStart+12,['pharma','keepsake']],[sideStart+15,['spar','gift']]]){
  newRun(0,0,970);G.event=start;G.screen='event';resolveEvent(0);assert.equal(G.follow,start+1)
  G.event=start;G.screen='event';resolveEvent(1);assert.equal(G.follow,start+2)
 }
 newRun(0,0,971);G.money=100;G.potions=[];G.event=sideStart+13;G.screen='event';resolveEvent(1);assert.equal(G.money,60);assert.equal(G.potions.length,2)
 newRun(0,0,972);G.event=sideStart+17;G.screen='event';assert.equal(resolveEvent(0),'아그니와 대련');assert.equal(G.b.foes[0].name,'아그니')
 newRun(0,0,973);G.event=sideStart+17;G.screen='event';const dn=G.deck.length;resolveEvent(1);assert.equal(G.deck.length,dn+1);assert(G.deck.at(-1).up)
 assert.equal(sideArt.length,18)
 console.log('PASS: attune cards, resonance chain, preview badge, per-boss break, phase two, risk/routes, act forks, A1/A6/A12, 7 suites, shop relics, 3 potions, 2 event chains')
}
Function('assert',mocks+files.join('\n')+';DUO_BOSS=false;('+test.toString()+')()')(assert)
const fx=fs.readFileSync(dir+'effects.js','utf8')
for(const k of ['function cardSignature','function afterimage',"type==='ray'"])assert(fx.includes(k),k)
console.log('PASS: per-card signature FX, hero afterimage')
