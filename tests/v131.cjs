const fs=require('node:fs'),assert=require('node:assert/strict')
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=d;return true},$=()=>({}),matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{};`
function test(){
 render=()=>{if(G.screen==='combat')currentEntry();save()};fightFeedback=()=>{updateEntry();render()}

 view='game'
 // 15.1 — 전투 오토: 전투가 아닌 화면에서는 아무것도 하지 않고, 전투만 자동으로 진행한다.
 newRun(0,0,7117);bless(1);G.screen='map';act('aiBattle');assert.equal(autoMode,'battle')
 function paused(){
  assert(deckDecision());const snap=JSON.stringify(G)
  for(let j=0;j<10;j++)tickAuto()
  assert.equal(snap,JSON.stringify(G));assert.equal(autoMode,'battle')
 }
 paused()
 act(...nextAuto(0));assert.equal(G.screen,'combat');assert.equal(autoMode,'battle')
 for(let i=0;i<150&&G.screen==='combat';i++)tickAuto()
 assert.equal(G.screen,'reward');assert.equal(autoMode,'battle')
 paused();const c=G.reward.cards[1];G.reward.choices=[4];act('takeCard',1);assert.equal(G.deck.at(-1),c);paused()
 act('takeRelic',4);paused()
 for(let s of ['rest','shop','event','upgrade','remove','story','blessing','treasure']){G.screen=s;paused()}
 G.screen='rest';act('upgrade');paused();details=0;act('confirmModify');assert(G.deck[0].up);assert.equal(G.screen,'map');assert.equal(autoMode,'battle')
 G.screen='reward';G.reward={cards:[c],choices:[7]};const n=G.deck.length;act('skipCard');paused();assert.equal(G.deck.length,n);assert.equal(currentEntry().choice,-1);act('leaveReward');assert.equal(autoMode,'battle')
 G.screen='victory';tickAuto();assert(!autoMode)
 act('aiFight');assert.equal(autoMode,'fight');G.screen='map';tickAuto();assert(!autoMode)
 for(const gone of ['aiRun','aiDeck']){act(gone);assert(!autoMode,gone)}
 console.log('PASS: battle-only auto waits on map, reward, shop, event, rest, upgrade, removal, story; plays combat; fight-only stops; full auto removed')
}
Function('assert',mocks+files.join('\n')+';('+test.toString()+')()')(assert)
