const fs=require('node:fs'),assert=require('node:assert/strict')
const files=['data','engine','ui'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8'))
files[2]=files[2].split("document.addEventListener('input'")[0]
const mocks="const read=(k,d)=>d,$=()=>({}),matchMedia=()=>({matches:false}),prefs={};"
function check(){
 function ok(text){assert(!text.includes('undefined')&&!text.includes('NaN'),text.slice(0,140))}
 for(let h=0;h<2;h++){
  hero=h;ok(choose());newRun(h)
  for(let i=0;i<10;i++){
   G.act=Math.floor(i/3);G.hidden=i===9;makeMap();G.boss=i;G.line=0
   ok(story());ok(mapPage());ok(hud());G.loc='boss';beginFight('boss');ok(combat())
   if(i<6){for(const e of G.b.foes.slice())hurt(e,1000,true,true);checkEnd();ok(reward())}
  }
 }
 for(let i=0;i<CARD.length;i++)ok(card(newCard(i)))
 // 일일 도전에서는 진행 중인 장과 적이 온 장이 다를 수 있다.
 const name='드루이트 자작'
 const shared={...ARC_ELITE_LINES[4][name]}
 assert.match(shared.start,/황제\(카이저\)/)
 for(const k of ['start','half','low','down'])assert.match(shared[k],/\S/,k)
 for(const h of [0,1]){
  newRun(h,0,105);G.dailyMap=true;G.dailyArc=0;G.b={kind:'elite',arc:4}
  const ship=foeLineSet({name},0)
  assert.deepEqual(ship,shared)
  G.act=G.dailyArc=4;G.b.arc=0
  const first=foeLineSet({name},0)
  assert.deepEqual(first,{start:VS_LINES[name].start[h],half:ELITE_LINES[name][1],low:ELITE_LOW[name],down:ELITE_LINES[name][2]})
  for(const k of ['half','low','down'])assert.notEqual(ship[k],first[k],k)
 }
 console.log('PASS: hero selection, maps, story, 10 combat renders, rewards, 365 cards')
}
function checkBattleArt(){
 const bossArt=['boss-grell','boss-agni','boss-joker','boss-grey','boss-undertaker','boss-undertaker-school','boss-hilde','cast-blavat']
 const assets=new Set()
 for(const [hero,file] of ['player-ciel','player-sebastian'].entries()){
  newRun(hero,0,1220);beginFight('fight')
  assert.ok(battleArtUrl(file).startsWith('art/'+file+'.webp?v='))
  assert.ok(combat().includes('src="'+battleArtUrl(file)+'"'))
  assets.add(file)
 }
 const numbered=(type,id)=>type+'-'+String(id).padStart(2,'0')
 function expectArt(enemy,expected){
  assert.equal(enemyArt(enemy),expected,enemy.name)
  assets.add(expected)
 }
 for(let chapter=0;chapter<LAST;chapter++){
  newRun(0,0,1221);G.act=chapter;makeMap()
  for(let pattern=0;pattern<19;pattern++){
   const kind=pattern===18?'boss':pattern>=12?'elite':'fight'
   G.floor=pattern<3?1:4
   G.visitedFights=Array.from({length:19},(_,i)=>19*chapter+i).filter(i=>i!==19*chapter+pattern)
   beginFight(kind);assert.equal(G.b.pattern,pattern)
   for(const e of G.b.foes){
    if(kind==='boss')expectArt(e,e.partner?CAST_ART[e.name]:bossArt[chapter])
    else if(CAST_ART[e.name])expectArt(e,CAST_ART[e.name])
    else if(kind==='elite'&&e.idx===0)expectArt(e,numbered('elite',chapter*3+pattern%3))
    else expectArt(e,numbered('foe',e.id))
   }
  }
 }
 G.b.foes[0].hp=0;checkEnd();assert(G.interlude);assert.equal(storyLines(),STORY_FINALE);startFinale()
 const finalBoss=G.b.foes[0];assert.equal(finalBoss.name,'시엘 팬텀하이브')
 hurt(finalBoss,finalBoss.hp+10,true,true)
 assert.equal(finalBoss.hp,120);expectArt(finalBoss,'boss-real-ciel')
 for(const [eventId,expected] of [[64,'boss-grell'],[86,'boss-agni']]){
  G.event=eventId;resolveEvent(0);expectArt(G.b.foes[0],expected)
 }
 G.act=2;beginFight('fight')
 const parent=G.b.foes[0]
 spawn(parent,parent.name+'의 분신',5);expectArt(G.b.foes.at(-1),CAST_ART[parent.name]||numbered('foe',parent.id))
 spawn(parent,'그림자 하수인',5);expectArt(G.b.foes.at(-1),'summon-shadow')
 for(const file of Object.values(CAST_ART))assets.add(file)
 for(const file of assets)assert(hasArt(file),'Missing battle sprite: '+file+'.webp')
 console.log('PASS: combat art for 8 chapters, 80 ordinary enemies, 24 elites, event duels, summons and both heroes')
}
const hasArt=file=>fs.existsSync(__dirname+'/../dist/art/'+file+'.webp')
Function('assert','hasArt',mocks+files.join('\n')+';('+check.toString()+')();('+checkBattleArt.toString()+')()')(assert,hasArt)
