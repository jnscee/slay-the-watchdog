function saveCycle(){let b=G.b;G={...G,stats:{...G.stats},relics:G.relics.slice(),b:{...b,history:[],feedback:[],pow:{...b.pow},hand:b.hand.map(c=>({...c})),draw:b.draw.slice(),discard:b.discard.slice(),exile:b.exile.slice(),foes:b.foes.map(e=>({...e}))}}}
// 13.2 — 13.1 평가식은 비교용으로 보존한다(tests/asc-diag.cjs의 legacy 전략).
function legacyScoreCard(c){let v=[0,0,1,3][spec(c).rarity]||0;let match=spec(c).fx.map(([k,a])=>k==='draw'?1.4*a:k==='heal'?a*1.8:k==='energy'?1.7*a:k==='guard'?a*.7:k==='sweep'?a*1.4:k==='bleed'?a*1.7:k==='fin'?a*2:k==='hit'?a:k==='clue'?a:k==='twice'?2*a:k==='triple'?3*a:k==='counter'?a*.8:1);return v+match.reduce((a,b)=>a+b,0)-cost(c)*4}
// 13.2 — 모든 효과 키에 같은 원칙(피해 환산 가치)을 적용한다. 13.1은 12개 키만 평가해
// 표식·사용인·예약 피해처럼 시엘 계통에 많은 효과를 1점으로 계산했다(승천 15 진단 참고).
const cardWeight={draw:1.4,heal:1.8,energy:1.7,guard:.7,sweep:1.4,bleed:1.7,fin:2,hit:1,clue:1,twice:2,triple:3,counter:.8,
 exhaust:0,lose:-1,mark:1.5,markAll:2.5,weak:2,vul:2.5,weakAll:3,vulAll:3.5,stun:8,strip:4,barrier:5,focus:6,method:5,opening:5,
 retaliate:3,momentum:2,bloodlust:3,poise:6,recur:10,economy:8,pristine:3,strength:4,next:1.7,bank:1.4,reserve:.6,delay:1.2,burst:.1,
 crew:3,escort:2,rally:2,predict:1,expose:1.5,execute:.5,feast:.5,profit:2,dividend:1.5,gold:.3,hunt:1.6,pierce:1.1,verdict:3,
 pledge:1,plan:2,ambush:.7,chain:.7,grace:.5,silver:4,duty:1.3,shade:2,abyss:3,veil:2,flawless:.6,precise:1.3,punctual:1.2,
 blood:1.5,bleedAll:2.5,echo:2.5,rush:2.5,leech:.3,keep:3,clean:2,riposte:4,returnHit:3,doubleCounter:5,grow:4,dodge:.8,
 cycle:1,recover:1.2,refill:3,handhit:4,armorhit:1.2,payback:1.5,empty:1,discard:-.5,spend:-.2,link:2,allIn:2,
 stack:2,toss:2,hold:2,banish:2,fetch:2,reshape:2,replica:2,reduce:2,attune:2}
const flatWeight=new Set(['stun','strip','keep','clean','doubleCounter','refill','stack','toss','hold','banish','fetch','reshape','replica','reduce'])
function scoreCard(c){
 const d=spec(c);let v=[0,0,1,3][d.rarity]||0
 for(const [k,a,b] of d.fx){const n=c.up?b:a,w=cardWeight[k]??1;v+=flatWeight.has(k)?w:w*(n||1)}
 return v-cost(c)*4
}
function legacySelectMove(style){
 if(G.b.played>=40)return
 let b=G.b
 let possible=b.hand.map((c,i)=>{
  if(cost(c)>b.energy||spec(c).fx.some(([k,a])=>k==='lose'&&G.hp<=a))return
  let options=alive().map(e=>{let old=G;saveCycle()
  if(!useCard(i,e.idx)){G=old;return}
  let newg=G;G=old
  let difference=old.b.foes.reduce((a,t,k)=>a+(t.hp-newg.b.foes[k].hp)*1.1+(t.hp&&!newg.b.foes[k].hp?9:0),0)
  let incoming=alive().reduce((s,e)=>s+intent(e).total,0)
  let def=Math.min(Math.max(0,incoming-b.block),newg.b.block-b.block)
  return {i,j:e.idx,value:(difference+def*[1.8,1.05,2.5][style]+(newg.b.clue-b.clue)*1.8+(newg.b.counter-b.counter)*(incoming?1:0)+2*(newg.b.hand.length-b.hand.length+1)+.4+4*(newg.b.energy-b.energy+cost(c))+(spec(c).type==='파워'?10:0)+.2*legacyScoreCard(c))/(cost(c)+.4)}
  }).filter(Boolean)
  return options.sort((a,b)=>b.value-a.value)[0]
 }).filter(Boolean).sort((a,b)=>b.value-a.value)
 return possible[0]
}
const incomingNow=()=>alive().reduce((s,e)=>s+intent(e).total,0)
// 13.2 — 카드를 낸 뒤 다시 계산한 예고 피해(특수 행동 조건 충족 포함)를 반영한다.
function selectMove(style){
 if(G.b.played>=40)return
 const b=G.b,before=incomingNow()
 let best=null
 b.hand.forEach((c,i)=>{
  if(cost(c)>b.energy||spec(c).fx.some(([k,a])=>k==='lose'&&G.hp<=a))return
  for(const e of alive()){
   const old=G;saveCycle()
   if(!useCard(i,e.idx)){G=old;continue}
   const now=G,after=now.screen==='combat'?incomingNow():0;G=old
   const dealt=old.b.foes.reduce((a,t,k)=>a+(t.hp-now.b.foes[k].hp)*1.1+(t.hp&&!now.b.foes[k].hp?9:0),0)
   const def=Math.min(Math.max(0,before-b.block),now.b.block-b.block)
   const avoided=Math.max(0,Math.max(0,before-b.block)-Math.max(0,after-now.b.block)-Math.max(0,def))
   const value=(dealt+def*[1.8,1.05,2.5][style]+avoided*1.4+(now.b.clue-b.clue)*1.8+(now.b.counter-b.counter)*(before?1:0)+2*(now.b.hand.length-b.hand.length+1)+.4+4*(now.b.energy-b.energy+cost(c))+(spec(c).type==='파워'?10:0)+.2*scoreCard(c))/(cost(c)+.4)
   if(!best||value>best.value)best={i,j:e.idx,value}
  }
 })
 return best
}
// Shared by the benchmark and the in-game case comparison.
function computeCase(h,diff,origin,gift,style,seed,hidden=false,stats={offers:{},elites:{},bosses:{}},used=new Set(),fights=new Set(),events=new Set(),ascent=0){
 const assert=ok=>{if(!ok)throw Error('Case simulation failed')}
 const route=[]
 function tally(obj,id,win){let a=obj[id]??=[0,0];a[0]++;if(win)a[1]++}
function turn(style){let b=G.b,opt=selectMove(style);if(opt){used.add(b.hand[opt.i].id);assert(useCard(opt.i,opt.j))}else endTurn()}
  newRun(h,diff,origin,ascent)
  bless(gift);let chosenCards=[];let t=0;while(!finished()&&G.hp>0){
   if(++t>16000)throw Error('Loop '+G.screen)
   if(G.screen==='story'&&G.interlude){startFinale();continue}
   if(G.screen==='story')G.screen='map'
   if(G.screen==='map'){
    let nxt=G.map[G.floor+1].filter(accessible);assert(nxt.length)
    let rank=['rest','unknown','event','treasure','shop','fight','elite','boss'];if(style===1)rank=['elite','fight','unknown','shop','treasure','rest','event','boss']
    if(style===2)rank=['shop','rest','unknown','event','elite','treasure','fight','boss']
    if(hidden){for(let k of ['elite','treasure','rest'])if(!G.keys.includes({elite:2,treasure:1,rest:0}[k]))rank.unshift(k)}
    let node=nxt.sort((a,b)=>rank.indexOf(a.type)-rank.indexOf(b.type))[0];assert(enterNode(node.y,node.x));route.push(G.loc)
   }
   if(G.screen==='combat'){
    fights.add(G.act*19+G.b.pattern)
    if(G.hp<=G.max-16&&G.potions.includes(0))usePotion(G.potions.indexOf(0))
    else if(G.potions.length&&G.loc==='boss')usePotion(0)
    else turn(style)
   }
   if(G.screen==='reward'){
     const r=G.reward
     if(hidden&&G.loc==='elite')takeKey(2)
     if(r.choices.length){let multi=G.loc==='elite'&&has(BR+4);grantRelic(r.choices[0]);if(multi)grantRelic(rollRelic())}
     if(r.potion!=null&&G.potions.length<potionCap())G.potions.push(r.potion)
     for(let c of r.cards)stats.offers[c.id]=(stats.offers[c.id]||0)+1
     if(G.loc==="elite")tally(stats.elites,G.b.foes[0].rule,true)
     let best=r.cards.sort((a,b)=>scoreCard(b)-scoreCard(a))[0];if(best&&scoreCard(best)>=4){G.deck.push(best);chosenCards.push(best.id)}
     if(G.loc==='boss')tally(stats.bosses,G.b.boss,true)
     leaveReward()
   }
   if(G.screen==='treasure'&&!(hidden&&takeKey(1))){grantRelic(G.treasure);G.screen='map'}
   if(G.screen==='rest'&&!(hidden&&takeKey(0))){if(!has(BR)&&G.hp<G.max*.74){heal(Math.ceil(G.max*.3)+(has(17)?12:0));if(has(BR+12)&&G.potions.length<potionCap())G.potions.push(Math.floor(rand()*potions.length))}else if(has(BR+15)&&G.deck.some(c=>c.id===DEBT)&&G.deck.length>1){G.deck.splice(G.deck.findIndex(c=>c.id===DEBT),1)}else if(has(BR+13))grantRelic(rollRelic());else if(has(BR+14)&&(G.drill||0)<2)G.drill=(G.drill||0)+1;else{let u=G.deck.filter(c=>!c.up&&c.id!==DEBT).sort((a,b)=>scoreCard(b)-scoreCard(a))[0];if(u)u.up=true}G.screen='map'}
   if(G.screen==='shop'){for(let i of [5,6,7,8,0,2,4])buy(i);G.screen='map'}
   if(G.screen==='event'){events.add(G.event);if(!resolveEvent((seed+G.steps)%2))G.screen='map';if(G.screen==='remove')trimDeck(0)}
  }

 return {chosenCards,route,win:finished(),steps:G.steps,turns:G.stats.turns,hp:G.hp,deck:G.deck.length,act:G.act,style}
}
function compareCase(h,origin,gift){
 const prior=G
 try{return [0,1,2].map(style=>computeCase(h,0,origin,gift,style,origin%2))}
 finally{G=prior}
}
function nextAuto(style){
 const best=cards=>cards.slice().sort((a,b)=>scoreCard(b)-scoreCard(a))[0]
 switch(G.screen){
 case 'story':return ['skipStory']
 case 'map':{
 const rank=[['rest','unknown','event','treasure','shop','fight','elite','boss'],['elite','fight','unknown','shop','treasure','rest','event','boss'],['shop','rest','unknown','event','elite','treasure','fight','boss']][style]
 const node=G.map[G.floor+1].filter(accessible).sort((a,b)=>rank.indexOf(a.type)-rank.indexOf(b.type))[0]
 return ['node',node.x,'',node.y]}
 case 'combat':{
 if(G.hp<=G.max-16&&G.potions.includes(0))return ['potion',G.potions.indexOf(0)]
 if(G.potions.length&&G.loc==='boss')return ['potion',0]
 const original=G
 try{G=JSON.parse(JSON.stringify({...G,journal:[],log:[]}));const opt=selectMove(style);return opt?['use',opt.i,opt.j]:['end']}finally{G=original}}
 case 'reward':{
 const r=G.reward,c=best(r.cards)
 if(r.choices.length)return ['takeRelic',r.choices[0]]
 if(r.potion!=null&&G.potions.length<potionCap())return ['takePotion']
 return c&&scoreCard(c)>=4?['takeCard',r.cards.indexOf(c)]:['leaveReward']}
 case 'treasure':return ['treasure']
 case 'shop':{
 const i=[5,6,7,8,0,2,4].find(i=>{let it=G.shop[i];return it&&!it.sold&&it.kind!=='remove'&&G.money>=it.price&&(it.kind!=='potion'||G.potions.length<potionCap())})
 return i==null?['return']:['buy',i]}
 case 'event':{
 const i=(G.origin+G.steps)%2,k=eventView()[i+2]?.[2]
 if(!k||G.money<({trace:20,quality:45,full:30,buy:38,pharma:40}[k]||0)||k==='tonic'&&G.potions.length>=potionCap()||k==='pet'&&G.hp<=5||k==='rare'&&G.hp<=6||k==='remove'&&G.deck.length<2||k==='loan'&&G.max<=3)return ['return']
 return ['choice',i]}
 case 'rest':case 'upgrade':{
 if(G.screen==='rest'&&!has(BR)&&G.hp<G.max*.74)return ['heal']
 if(G.screen==='rest'){if(has(BR+15)&&G.deck.some(x=>x.id===DEBT)&&G.deck.length>1)return ['repent'];if(has(BR+13))return ['dig'];if(has(BR+14)&&(G.drill||0)<2)return ['drill']}
 const c=best(G.deck.filter(x=>!x.up&&x.id!==DEBT))
 return c?G.screen==='rest'?['upgrade']:['alter',G.deck.indexOf(c)]:['return']}
 case 'remove':return ['alter',Math.max(0,G.deck.findIndex(c=>c.id===DEBT))]
 }
}
