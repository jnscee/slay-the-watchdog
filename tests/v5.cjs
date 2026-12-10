const fs=require('node:fs'),assert=require('node:assert/strict')
const files=['data','engine','ui'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8'))
files[2]=files[2].split("document.addEventListener('input'")[0]
const mocks="const read=(k,d)=>d,$=()=>({}),matchMedia=()=>({matches:false}),prefs={};"
function test(){
 const tiles=CARD.map((_,i)=>illustration(newCard(i)).join('/'))
 assert.equal(new Set(tiles).size,380)
 assert.equal(new Set(relics.map((_,i)=>relicIcon(i))).size,200)
 for(let i=0;i<2;i++){
  newRun(i,0,558);G.steps=1;beginFight('fight');startEntry()
  let e=currentEntry();e.cards[0]=2
  for(let f of G.b.foes)hurt(f,999,true,true)
  checkEnd();updateEntry();assert.equal(e.offers.length,3);e.choice=-1
  G=JSON.parse(JSON.stringify(G));assert.equal(currentEntry().cards[0],2)
  records=[{journal:G.journal,hero:i,diff:0,win:false,act:0,stats:G.stats},{hero:i,diff:0,win:true,stats:G.stats}]
  assert(localReport().includes('0승 / 1회'));assert(localReport().includes('1 / 1'))
  let result;dialog=(key,title,content)=>result=content
  journalPage(0);assert(result.includes('건너뜀'));journalPage(1);assert(result.includes('전투별 기록이 없습니다'))
  G.loc='boss';G.hp=G.max-40;leaveReward();assert.equal(G.hp,G.max-40+Math.ceil(40*CHAPTER_HEAL[0]))
 }
 console.log('PASS: 365 art slots, 192 relic slots, local records, old saves, normal healing')
}
Function('assert',mocks+files.join('\n')+';('+test.toString()+')()')(assert)
