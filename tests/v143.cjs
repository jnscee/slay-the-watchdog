// 14.3 회귀 검사 — 튜토리얼 안내·처음 보는 말, 지도 생성 다듬기, 승천 3·11 재설계와 단계별 규칙표
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../dist/'
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(dir+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=JSON.parse(JSON.stringify(d));return true},$=()=>null,$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false,querySelector:()=>null,createElement:()=>({})},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 render=()=>{}
 // 지도: 앞 4줄 강적 없음, 이어진 같은 특수 장소 없음(보스 앞 휴식 줄·갈림길 제외), 막별 성격
 const kinds=[{},{},{}]
 for(let s=1;s<=300;s++)for(let a=0;a<3;a++){
  newRun(s%2,0,s*7919);G.act=[0,4,2][a];makeMap()
  G.map.slice(0,4).flat().forEach(n=>assert(n.type!=='elite'||n.sign,'early elite'))
  const last=G.map.length-2
  for(let y=1;y<G.map.length-1;y++)if(y!==last)for(const n of G.map[y])if(!n.sign&&['rest','shop','elite'].includes(n.type))assert(!G.map[y-1].some(p=>p.next.includes(n.x)&&p.type===n.type),'repeat '+n.type)
  for(const n of G.map.flat())kinds[a][n.type]=(kinds[a][n.type]||0)+1
 }
 assert(kinds[0].event/kinds[0].shop>kinds[1].event/kinds[1].shop,'1막은 사건이 더 많다')
 assert(kinds[1].shop>kinds[0].shop,'2막은 상점이 더 많다')
 // 승천 3: 불꽃 강적 40%, 승천 11: 공명 6·10장
 newRun(0,0,1101,0);G.floor=4;G.loc='elite';G.blaze=false;beginFight('elite');const base=G.b.foes[0].max
 newRun(0,0,1101,0);G.floor=4;G.loc='elite';G.blaze=true;beginFight('elite');assert.equal(G.b.foes[0].max,Math.ceil(base*1.25))
 newRun(0,0,1101,3);G.floor=4;G.loc='elite';G.blaze=false;beginFight('elite');const b3=G.b.foes[0].max;newRun(0,0,1101,3);G.floor=4;G.loc='elite';G.blaze=true;beginFight('elite');assert.equal(G.b.foes[0].max,Math.ceil(b3*1.4))
 const id=CARD.findIndex(c=>c.hero===0&&c.path==='체스'&&c.rarity>0)
 newRun(0,0,1102,11);for(let k=0;k<5;k++)G.deck.push(newCard(id));assert.equal(resonanceOf()[0],0);G.deck.push(newCard(id));assert.equal(resonanceOf()[0],1)
 assert(resoBadge(newCard(id),'takeCard').includes('/10'))
 assert.equal(ascRules.length,20)
 // 튜토리얼: 화면별 안내와 용어 풀이 대상
 for(const k of ['blessing','map','combat','reward','rest','shop','event'])assert(COACH[k].length>=1)
 assert.equal(COACH.combat.length,9)
 for(const list of Object.values(COACH))for(const [,title,text] of list)assert(title&&(typeof text==='function'?text():text).length>20)
 assert(coach.on&&typeof coach.done==='object')
 G=null;newRun(0,0,1103);G.screen='combat';view='game';beginFight('fight');for(const e of alive())e.mark=2;learnQueue=[];coach.learned={};showLearn=()=>{};learnScan();assert(learnQueue.includes('표식'));assert(learnQueue.includes('통찰'))
 console.log('PASS: map constraints ×900, act themes, A3 blaze, A11 resonance, 20 ascension rules, tutorial steps, first-time terms')
}
Function('assert',mocks+files.join('\n')+';('+test.toString()+')()')(assert)
