// 14.0 회귀 검사 — 7.0 공명, 8.0 파훼·공략, 9.0 불꽃 강적, 10.0 약상자·단골 할인, 11.0 회수 명부, 13.0 승천과 유산
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../dist/'
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(dir+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=JSON.parse(JSON.stringify(d));return true},$=()=>({}),$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 render=()=>{}
 // 7.0 공명: 5장 이상 1단계, 9장 이상 2단계
 for(let h=0;h<2;h++)for(let j=0;j<7;j++){
  const id=CARD.findIndex(c=>c.hero===h&&c.path===paths[h][j]&&c.rarity>0)
  newRun(h,0,700+j);G.deck=G.deck.concat(Array.from({length:4},()=>newCard(id)));assert.equal(resonanceOf()[j],0)
  G.deck.push(newCard(id));assert.equal(resonanceOf()[j],1);G.deck=G.deck.concat(Array.from({length:4},()=>newCard(id)));assert.equal(resonanceOf()[j],2)
  beginFight('fight');assert.equal(G.b.reso[j],2);assert(G.b.history.some(t=>t.startsWith('공명 · '+paths[h][j])))
 }
 {const id=CARD.findIndex(c=>c.hero===0&&c.path==='계약'&&c.rarity>0);newRun(0,0,720);const base=(beginFight('fight'),G.b.energy);newRun(0,0,720);for(let k=0;k<5;k++)G.deck.push(newCard(id));beginFight('fight');assert.equal(G.b.energy,base+1,'계약 공명 에너지')}
 // 8.0 파훼: 특수 행동 턴에 두 번 조건 충족 → 행동 불가와 취약 2
 newRun(0,0,730);G.loc='boss';beginFight('boss');G.hp=G.max=999;const boss=G.b.foes[0];boss.hp=boss.max=9999
 let broke=false
 for(let t=0;t<14&&!broke;t++){const c=challenge(boss);if(c){G.b.hand=[];boss.broke=boss.broke||0;const before=boss.broke;
   // 강제로 조건 충족 상태를 만든다
   const orig=challenge;challenge=e=>({...orig(e),met:true});endTurn();challenge=orig
   if(before===1){assert.equal(boss.broke,0);assert(boss.vul>=1);broke=true}}else{G.b.hand=[];G.b.block=999;endTurn()}}
 assert(broke,'stagger triggered')
 assert.equal(bossTips.length,10);assert.equal(eliteTips.length,9)
 // 9.0 불꽃 강적: 막마다 하나, 체력 25% 증가, 보상 유물
 for(let s=1;s<=30;s++){newRun(s%2,0,740+s);makeMap();assert.equal(G.map.flat().filter(n=>n.blaze).length,G.map.flat().some(n=>n.type==='elite'&&!n.sign)?1:0)}
 newRun(0,0,777);G.floor=4;G.loc='elite';G.blaze=false;beginFight('elite');const hp0=G.b.foes[0].max
 newRun(0,0,777);G.floor=4;G.loc='elite';G.blaze=true;beginFight('elite');assert.equal(G.b.foes[0].max,Math.ceil(hp0*1.25))
 const relicsBefore=G.relics.length;G.b.foes.forEach(e=>e.hp=0);checkEnd();assert(G.reward.bonus);assert.equal(G.relics.length,relicsBefore+1);assert.equal(G.blaze,false)
 // 10.0 약상자 확장과 단골 할인
 newRun(1,0,790);G.money=999;const n=G.map[0][0];G.map[0]=[{...n,type:'shop',x:0,next:n.next}];G.screen='map';G.floor=-1;assert(enterNode(0,0))
 const belt=G.shop.findIndex(v=>v.kind==='belt');assert(belt>0);assert.equal(G.shop.at(-1).kind,'remove')
 buy(0);const price=G.shop[2].price;const msg=buy(belt);assert(msg.includes('단골 할인'));assert.equal(G.shop[2].price,Math.ceil(price*.85))
 assert.equal(potionCap(),4);G.potions=[1,2,3];assert.notEqual(buy(G.shop.findIndex(v=>v.kind==='potion'&&!v.sold)),'소지품이 가득 찼습니다')
 // 11.0 회수 명부 연속 사건
 const chain=sideStart+9;assert.equal(EVENTS[chain][0],'회수 명부의 빈칸');assert.equal(sideArt.length,18)
 newRun(0,0,800);G.event=chain;G.screen='event';resolveEvent(0);assert.equal(G.follow,chain+1)
 G.event=chain+1;G.screen='event';const deckN=G.deck.length,max=G.max;resolveEvent(1);assert.equal(G.deck.length,deckN-2);assert.equal(G.max,max-4)
 G.event=chain+2;G.screen='event';assert.equal(resolveEvent(0),'그렐의 도전');assert.equal(G.screen,'combat')
 // 13.0 승천에서는 유산의 체력·금화·유물 강화를 끈다
 legacy.lv[0]={hp:3,gold:3,relic:1,potion:1};view='choose';hero=0;difficulty=0;dailyDay=0
 asc=5;begin();assert.equal(G.max,HERO[0].hp);assert.equal(G.money,99-30);assert.equal(G.relics.length,1);assert.equal(G.potions.length,2,'시작 소지품 1개 + 상비 약상자 1개');
 asc=0;begin();assert.equal(G.max,HERO[0].hp+9);assert.equal(G.money,99+75);assert.equal(G.relics.length,2)
 // 인포그래픽
 G.screen='defeat';assert((finish().match(/meterbar/g)||[]).length===5)
 console.log('PASS: resonance tiers ×14, stagger, tips, blaze elites, belt, loyalty, reaper chain, ascension legacy rule, results infographic')
}
Function('assert',mocks+files.join('\n')+';DUO_BOSS=false;('+test.toString()+')()')(assert)
