// 13.3 회귀 검사 — 유산(인장·강화·유품), 계통 비공개, 모바일 연출 수정, 테마 이미지
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../dist/'
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(dir+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=JSON.parse(JSON.stringify(d));return true},$=()=>({}),$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 render=()=>{}
 // 처음에는 계통 이름을 보여 주지 않는다.
 hero=0;view='choose'
 const page=choose()
 assert(!page.includes('덱 계통'));for(const p of ['체스','정보','모략','팬텀사','번견'])assert(!page.includes(p),'choose hides '+p)
 assert(!page.includes("data-a=\"paths\""))
 assert(pathsPage(0).includes('발견 0 / 7')&&!pathsPage(0).includes('<h3>'+paths[0][0]+'</h3>'))
 // 판 진행 중 얻은 카드의 계통은 기록된다.
 newRun(0,0,501);view='game';const pc=CARD.findIndex(c=>c.hero===0&&c.path===paths[0][2]);G.deck.push(newCard(pc));save()
 assert(found(0,2));assert(pathsPage(0).includes('<h3>'+paths[0][2]+'</h3>'))
 // 패배 시 인장 지급, 유품 선택, 다음 판에 적용
 G.steps=12;G.act=1;G.stats.elites=2;G.screen='defeat';save()
 const gain=G.sealGain;assert.equal(gain,Math.round(12+6+12));assert.equal(legacy.seals[0],gain);assert.equal(legacy.runs[0],1)
 save();assert.equal(legacy.seals[0],gain,'awarded once')
 act('bequest',G.deck.length-1);assert.deepEqual(legacy.keep[0],[{id:pc,up:false}])
 act('bequest',0);assert.equal(legacy.keep[0].length,1,'limit 1');assert.equal(legacy.keep[0][0].id,G.deck[0].id)
 act('bequest',0);assert.equal(legacy.keep[0].length,0,'toggle off');act('bequest',G.deck.length-1)
 assert(finish().includes('인장 +'+gain))
 // 강화 구매
 legacy.seals[0]=500
 const buy=key=>act('buyLegacy',legacyShop.findIndex(r=>r[0]===key),undefined,0)
 buy('hp');buy('hp');buy('gold');buy('potion');buy('trim');buy('relic');buy('bequest')
 assert.deepEqual(legacy.lv[0],{hp:2,gold:1,potion:1,trim:1,relic:1,bequest:1});assert.equal(legacy.seals[0],500-20-35-15-40-45-90-60)
 buy('potion');assert.equal(legacy.lv[0].potion,1,'max level')
 // 다음 판: 체력·금화·소지품·덱·유물·유품
 view='choose';hero=0;difficulty=0;asc=0;dailyDay=0;begin()
 const base=JSON.parse(JSON.stringify((()=>{newRun(0,0,G.origin,0);return G})()))
 view='choose';legacy.keep[0]=[{id:pc,up:true}];begin()
 assert.equal(G.max,HERO[0].hp+6);assert.equal(G.money,99+25)
 assert.equal(G.potions.length,2);assert.equal(G.relics.length,2)
 assert.equal(G.deck.length,HERO[0].deck.length-1+1);assert(G.deck.some(c=>c.id===pc&&c.up))
 assert.deepEqual(legacy.keep[0],[],'bequest consumed');assert(G.legacy.keep.includes(pc))
 // 통계: 유산을 쓴 판은 ledger13 대상이 아니다.
 G.screen='victory';G.journal=[{x:1}];save();assert.equal(records[0].legacy,true);assert(!eligible(records[0]))
 // 일일 도전은 강화와 유품을 쓰지 않는다.
 legacy.keep[0]=[{id:pc,up:false}];view='choose';dailyDay=20261208;begin();assert.equal(G.max,HERO[0].hp);assert.equal(legacy.keep[0].length,1);dailyDay=0
 console.log('PASS: legacy seals, upgrades, bequest carry-over, daily exclusion, ledger exclusion, hidden deck paths')
}
Function('assert',mocks+files.join('\n')+';('+test.toString()+')()')(assert)
// 모바일 연출·테마 자원
const css=fs.readFileSync(dir+'style.css','utf8'),fx=fs.readFileSync(dir+'effects.js','utf8')
assert(/#fx\{width:100%;height:100%/.test(css),'canvas stretches to viewport')
assert(fx.includes("fx:true")&&fx.includes('fxv!==133'),'fx on by default on phones')
for(const f of ['ui-damask','ui-frame','ui-divider','ui-plate'])assert(fs.statSync(dir+'art/'+f+'.webp').size>500,f)
assert(css.includes('url(art/ui-frame.webp)')&&css.includes('url(art/ui-damask.webp)'))
console.log('PASS: mobile FX canvas sizing, default FX, Victorian theme assets')
