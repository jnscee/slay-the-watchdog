
'use strict'
let G=null
const NODES={unknown:['미지','question'],fight:['전투','swords'],elite:['강적','skull'],rest:['휴식','cup'],shop:['상점','bag'],event:['사건','question'],treasure:['보물','chest'],boss:['보스','crown']}
const encNames=[['안개의 사냥개','시체 인형','도굴꾼 까마귀','황동 파수꾼','가면 신사','침묵의 천사'],['유리 사냥개','춤추는 자동인형','왕립 전령','태엽 경비병','곡예단장','밀랍 성상'],['종탑의 파수견','종지기의 딸','자정의 까마귀','시계탑 수문장','검은 성가대장','거짓된 성상']]
const fmt=(n)=>String(n).padStart(2,'0')
const spec=(c)=>CARD[c.id], cost=c=>Math.max(0,(c.up?spec(c).plusCost:spec(c).cost)-(c.discount||0))
// 17.5 — 한 카드에 '피해를 N 줍니다'가 두 번 나오면 두 번째부터는 '이어서 한 번 더'를 붙여 따로 때리는 타격임을 밝힌다.
function desc(c){const fx=spec(c).fx,ex=fx.filter(f=>f[0]==='exhaust');let hits=0;return fx.filter(f=>f[0]!=='exhaust').concat(ex).map(([k,a,b])=>{let t=(PLAIN_LONG[k]||PLAIN[k]).replaceAll('#',c.up?b:a)+'.';if(t.startsWith('피해를 ')&&hits++)t='이어서 한 번 더 '+t;return t}).join(' ')}
function descShort(c){return spec(c).fx.map(([k,a,b])=>PLAIN[k].replaceAll('#',c.up?b:a)).join(' · ')}
const newCard=(id,up=false)=>({id,up})
function rand(){let x=G.seed;x^=x<<13;x^=x>>>17;x^=x<<5;G.seed=x>>>0;return G.seed/4294967296}
const pick=a=>a[Math.floor(rand()*a.length)]
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(rand()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const has=i=>G.relics.includes(i)
// 1.74 — 적이 카드 사용 도중에 회복하면(체력 절반 아래의 회복 등) e.gain에 적어, 예상 피해가 회복량만큼 줄어 음수로 보이지 않게 한다.
function foeHeal(e,n){const hp=e.hp;e.hp=Math.min(e.max,e.hp+n);e.gain=(e.gain||0)+e.hp-hp}
function heal(n){const hp=G.hp;G.hp=Math.min(G.max,G.hp+n);return G.hp-hp}
function newRun(h,diff=0,seed=(Math.random()*4294967295>>>0)||2026,asc=0){
 const hp=HERO[h].hp+(diff<0?14:0)
 G={ruleset:13,journal:[],asc,keys:[],hero:h,diff,hp,max:hp,money:99,relics:[h],potions:[0],deck:HERO[h].deck.map(i=>newCard(i)),act:0,seed,origin:seed,screen:'story',line:0,stats:{kills:0,elites:0,plays:0,turns:0,damage:0,gold:0},events:[],log:[],steps:0,removed:0}
 if(asc>=5)G.money-=30
 if(asc>=10)G.deck.push(newCard(DEBT))
 if(asc>=15)G.potions=[]
 // 13.0(14.1) — 승천 6: 체력 90%로 시작한다.
 if(asc>=6)G.hp=Math.round(G.max*.9)
 makeMap()
}
// 16.0 — 8장. tierOf는 그림·규칙 단계(0~2), lvl은 장이 진행될수록 커지는 수치 보정이다.
const tierOf=a=>ARCS[Math.min(a,LAST-1)].src
const lvl=a=>Math.min(7,a*.75)
function makeMap(){
 G.boss=ARCS[G.dailyMap&&G.dailyBoss!=null?G.dailyBoss:Math.min(G.act,LAST-1)].kit
 G.floor=-1;G.path=[];G.loc=null;G.map=[]
 // 20.0 — 한 장은 8지점(7 + 보스)이다. 두 장을 이으면 슬레이 더 스파이어의 한 막과 비슷한 흐름이 된다:
 // 홀수 장(앞 절반)은 전투로 시작해 5번째 지점부터 강적이 나오고, 짝수 장(뒤 절반)은 보물로 시작해 강적이 더 자주 나온다. 보스 앞은 언제나 휴식이다.
 const second=G.act%2===1
 const routes=G.dailyMap?[['fight','fight','fight'],['fight','unknown','event'],['treasure','treasure'],['elite','shop','fight'],['unknown','elite','event'],['shop','elite','rest'],['rest','rest'],['boss']]
 :second?[['treasure','treasure','treasure'],['fight','unknown','fight','event'],['elite','shop','fight','unknown'],['fight','event','elite'],['shop','elite','unknown','rest'],['elite','fight','event'],['rest','rest'],['boss']]
 :[['fight','fight','fight'],['fight','unknown','fight','event'],['unknown','fight','shop'],['fight','event','unknown','fight'],['elite','shop','rest','fight'],['elite','fight','unknown'],['rest','rest'],['boss']]
 if(!G.dailyMap){
  // 9.0(14.3) — 장마다 다른 성격: 사건, 상점, 강적과 휴식이 조금 더 자주 나온다.
  const theme=[['unknown','event','event','rest','fight'],['unknown','shop','event','rest','elite','fight'],['unknown','elite','rest','elite','fight']][G.act%3]
  for(let i of [2,3,5])if(rand()<.6)routes[i][0]=pick(theme)
 }
 routes.forEach((r,y)=>{
   const row=shuffle(r).map((type,x)=>({type,x,y,p:(x+.5)/r.length+(rand()-.5)*.06,next:[]}))
   const prev=G.map.at(-1)
   if(prev){
    const link=(a,b)=>{if(!a.next.includes(b.x))a.next.push(b.x)}
    const near=(a,list)=>list.slice().sort((b,c)=>Math.abs(a.p-b.p)-Math.abs(a.p-c.p))[0]
    for(const a of prev){link(a,near(a,row));for(const b of row)if(Math.abs(a.p-b.p)<.32&&rand()<.62)link(a,b)}
    for(const b of row)link(near(b,prev),b)
   if(y===4&&!G.dailyMap){
    const x=Math.floor(rand()*(row.length-1)),risk=row[x],calm=row[x+1]
    risk.type=second?'elite':'fight';risk.sign='red'
    calm.type=pick(['shop','event','rest']);calm.sign='blue'
    for(const from of prev)if(from.next.includes(x)||from.next.includes(x+1)){link(from,risk);link(from,calm)}
   }
   }
   G.map.push(row)
 })
   // 9.0(14.3) — 지도 다듬기: 앞 4줄에는 강적이 없고, 이어진 두 지점이 같은 휴식·상점·강적이 되지 않게 바꾼다(보스 앞 휴식 줄과 갈림길은 제외).
 {
  const last=G.map.length-2
  G.map.slice(0,G.dailyMap?3:second?1:4).flat().forEach(n=>{if(n.type==='elite'&&!n.sign)n.type='fight'})
  for(let y=1;y<G.map.length-1;y++)if(y!==last)for(const n of G.map[y]){
   if(n.sign||!['rest','shop','elite'].includes(n.type))continue
   if(G.map[y-1].some(p=>p.next.includes(n.x)&&p.type===n.type))n.type=n.type==='elite'?'fight':pick(['fight','event','unknown'])
  }
 }
 // 9.0(14) — 장마다 강적 하나가 '불꽃'으로 표시된다. 체력 25%·힘 +1, 이기면 유물 1개와 금화 40을 더 준다.
 {const list=G.map.flat().filter(n=>n.type==='elite'&&!n.sign);if(list.length)pick(list).blaze=true;if(G.allBlaze)list.forEach(n=>n.blaze=true)}
 // 13.0(14.1) — 승천 1: 장마다 일반 전투 하나가 강적으로 바뀐다.
 if(G.asc>=1){const list=G.map.slice(2,6).flat().filter(n=>n.type==='fight'&&!n.sign);if(list.length)pick(list).type='elite'}
}
function accessible(n){return n.y===G.floor+1&&(n.y===0||G.map[G.floor][G.path[G.floor]].next.includes(n.x))}
const CIEL_LEAN=.3,CIEL_MATE=.12
function cielNeed(){
 const n=ks=>G.deck.filter(c=>CARD[c.id].fx.some(f=>ks.includes(f[0]))).length
 const gen=n(['clue']),sp=n(CIEL_SPEND),dl=n(CIEL_DELAY),bu=n(CIEL_BURST),need=[]
 // 반지가 매 턴 통찰을 주므로 통찰을 쓰는 카드는 언제나 두 장은 있어야 하고, 통찰을 얻는 카드 두 장마다 한 장이 더 필요하다.
 if(sp<Math.max(2,Math.ceil(gen/2)))need.push(...CIEL_SPEND)
 if(bu&&dl<3)need.push(...CIEL_DELAY)
 if(dl>=2&&!bu)need.push(...CIEL_BURST)
 for(const [build,pay,per] of CIEL_PAIRS){const b=n(build),p=n(pay);if(b>=2&&p<Math.ceil(b/per))need.push(...pay);if(p>=1&&b<2)need.push(...build)}
 return need.length?need:null
}
// 1.88 — 세바스찬의 짝 보정: 마성을 쌓는 카드가 2장 이상인데 마성만큼 효과를 내는 카드가 모자라면 그쪽이, 효과를 내는 카드만 있고 쌓는 카드가 2장 미만이면 쌓는 쪽이 기본 보상에 SEB_LEAN 확률로 기운다.
const SEB_LEAN=.15
function sebNeed(){
 const n=ks=>G.deck.filter(c=>CARD[c.id].fx.some(f=>ks.includes(f[0]))).length,need=[]
 for(const [build,pay,per] of SEB_PAIRS){const b=n(build),p=n(pay);if(b>=2&&p<Math.ceil(b/per))need.push(...pay);if(p>=1&&b<2)need.push(...build)}
 return need.length?need:null
}
function rollCard(rar=0,exclude=[],source="core"){
 const t=rand()
 rar=rar||(t<.12?3:t<.46?2:1)
 const pool=pools[G.hero]
 let ids=source==='neutral'?CARD.map((_,i)=>i).slice(neutral).filter(i=>CARD[i].hero===2):pool[source]
 const byR=i=>CARD[i].rarity===rar&&!exclude.includes(i)
 let list=ids.filter(byR)
 if(!list.length)list=pool.core.filter(byR)
 let id=pick(list)
 if(source==='core'&&rand()<.26){
  const tags=G.deck.map(c=>spec(c).path).filter(Boolean)
  const match=list.filter(i=>tags.includes(CARD[i].path))
  if(match.length)id=pick(match)
 }
 // 1.53 — 시엘: 덱에 모자란 짝(통찰을 쓰는 카드, 예약 피해, 체크메이트)이 있으면 보상 카드가 그쪽으로 기운다.
 // 1.70 — 예약 피해 카드가 2장 이상인데 터뜨릴 카드(체크메이트)가 없으면, 등급과 상관없이 CIEL_MATE 확률로 체크메이트가 나온다(희귀 1장뿐이라 등급을 맞추면 거의 나오지 않았다).
 if(source==='core'&&G.hero===0){const need=cielNeed(),mate=need&&need.includes('burst')?pool.core.filter(i=>!exclude.includes(i)&&CARD[i].fx.some(f=>f[0]==='burst')):[]
  if(mate.length&&rand()<CIEL_MATE){id=pick(mate);rar=CARD[id].rarity}
  else if(need&&rand()<CIEL_LEAN){const m=list.filter(i=>CARD[i].fx.some(f=>need.includes(f[0])));if(m.length)id=pick(m)}}
 if(source==='core'&&G.hero===1){const need=sebNeed();if(need&&rand()<SEB_LEAN){const m=list.filter(i=>CARD[i].fx.some(f=>need.includes(f[0])));if(m.length)id=pick(m)}}
 return newCard(id,rar<3&&rand()<Math.min(.5,G.act*.07))
}
function rollRelic(exclude=[]){return pick(relics.map((_,i)=>i).filter(i=>(i>1&&i<BR||restRelics.includes(i))&&!has(i)&&!exclude.includes(i)))}
function grantRelic(i){if(i!=null&&!has(i)){G.relics.push(i);if(i===BR+2){G.money+=220;G.deck.push(newCard(DEBT))}if(i===BR+5){G.max=Math.max(1,G.max-9);G.hp=Math.min(G.hp,G.max)}return relics[i][0]}G.money+=60;return '금화 +60'}
function price(v){return Math.round(v*(G.dailyRule===1?1.2:1)*(G.asc>=8?1.15:1)*(has(19)?.75:1))}
function enterNode(y,x){
 const n=G.map[y]?.[x];if(!n||!accessible(n)||G.screen!=='map')return false
 G.sign=n.sign||null;G.blaze=!!n.blaze
 if(G.sign==='blue'){heal(4);if(G.act%3===1)G.scope=Math.max(G.scope||0,1)}
 G.path.push(x);G.floor=y;G.steps++;G.loc=n.type==='unknown'?pick(['event','event','fight','shop','treasure']):n.type;G.screen=G.loc
 if(n.type==='unknown')n.type=G.loc
 if(['fight','elite','boss'].includes(n.type))beginFight(n.type)
 if(n.type==='event'){
  let pool=EVENTS.map((_,i)=>i).filter(i=>i<chainStart&&(i<9||i%3===G.act%3)&&!G.events.includes(i)&&eventOpen(i))
  const cast=Array.from({length:10},(_,i)=>castStart+i).filter(i=>!G.events.includes(i)&&eventOpen(i))
  if(!G.events.includes(chainStart))pool.push(chainStart)
  const serial=[0,3,6,9,12,15].map(i=>sideStart+i).filter(i=>!G.events.includes(i)&&eventOpen(i))
  if(G.follow!=null&&!eventOpen(G.follow))G.follow=null
  G.event=G.follow??(serial.length&&!G.trace&&rand()<.26?pick(serial):null)??(G.trace?chainStart+1:pick(cast.length&&(rand()<.48||!pool.length)?cast:pool.length?pool:[0,1,2]))
  G.follow=null;G.trace=false;G.events.push(G.event)
 }
 if(n.type==='shop'){
   if(has(ABACUS))G.money+=30
   const items=[],chosen=[]
   for(let r of [1,1,2,2,3]){const c=rollCard(r,chosen,chosen.length===1?'neutral':'side');chosen.push(c.id);items.push({kind:'card',c,price:price([0,42,69,107][r])})}
   let a=rollRelic(),b=rollRelic([a])
   for(let i of [a,b])if(i!=null)items.push({kind:'relic',i,price:price(126)})
   {const own=shopRelics.filter(i=>!has(i));if(own.length)items.push({kind:'relic',i:pick(own),price:price(150),exclusive:true})}
   for(let i of shuffle(potions.map((_,i)=>i)).slice(0,2))items.push({kind:'potion',i,price:price(32)})
   if(!G.belt)items.push({kind:'belt',price:price(70)});items.push({kind:'remove',price:price(60+20*(G.removed||0))});G.shop=items;G.shopBuys=0;G.traded=false;const sale=pick(items.slice(0,5));sale.sale=true;sale.price=Math.ceil(sale.price*.65)
 }
 if(n.type==='treasure'){G.treasure=rollRelic()}
 return true
}
function resolveEvent(k){
 const a=eventView()[k+2];if(!a)return
 let msg=''
 if(a[2].startsWith('lead')){
  const j=Number(a[2].slice(4)),hp=j%3===1
  G.follow=sideStart+j+1
  if(hp)heal(6);else G.money+=20
  G.screen='map';return '다음 사건 · '+EVENTS[G.follow][0]
 }
 switch(a[2]){
 case 'smuggle':case 'garden':case 'curry':G.follow=castStart+10+['smuggle','garden','curry'].indexOf(a[2]);msg='다음 사건 · '+EVENTS[G.follow][0];break
 case 'purge':{let count=G.deck.length;G.deck=G.deck.filter(c=>c.id!==DEBT);if(count===G.deck.length||!G.deck.length)G.deck.push(newCard(neutral+5));msg=count===G.deck.length-1?'밀랍 봉인 획득':'저주 정화';break}
 case 'secret':G.deck.push(rollCard(2,[],'neutral'),newCard(DEBT));G.deck.at(-2).up=true;msg='비밀과 저주 획득';break
 case 'steps':{let set=G.deck.filter(c=>!c.up&&spec(c).fx.some(([k])=>k==='guard')).slice(0,2);for(let c of set)c.up=true;msg=set.length+'장 강화';break}
 case 'scope':G.scope=3;msg='조준 준비';break
 case 'supper':heal(8);G.ahead=(G.ahead||0)+1;msg='야식 준비';break
 case 'bet':if(rand()<.5){G.money+=115;msg='금화 +115'}else{G.deck.push(newCard(DEBT));msg='미납된 대가 획득'}break
 case 'neutral':G.deck.push(rollCard(0,[],'neutral'));msg=spec(G.deck.at(-1)).name+' 획득';break
 case 'duel':G.loc='elite';beginFight('elite');G.b.duel=true;G.b.foes[0].name='그렐 서트클리프';G.b.foes[0].id=30;G.b.foes[0].strength++;return '그렐의 도전'
 case 'file':{let j=G.deck.findIndex(c=>!spec(c).rarity&&c.id!==DEBT);if(j<0)j=G.deck.length;G.deck[j]=rollCard(2,[],'side');G.deck[j].up=true;msg=spec(G.deck[j]).name+'+';break}
 case 'share':G.money+=95;msg='금화 +95';break
 case 'sample':G.deck.push(rollCard(3,[],'side'));G.deck.at(-1).up=true;msg=spec(G.deck.at(-1)).name+'+';break
 case 'keepsake':msg=grantRelic(rollRelic());break
 case 'bloom':G.max+=5;heal(12);msg='장미의 축복';break
 case 'feastFull':heal(G.max);msg='체력 완전 회복';break
 case 'parcel':G.parcel=3;msg='카레 3접시';break
 case 'personal':if(G.hero){G.deck.push(newCard(neutral+1,true));msg='인쇄 원판+'}else{G.money+=35;G.ahead=1;msg='금화 +35 · 다음 전투 에너지 +1'}break
 case 'heir':G.deck.push(newCard(neutral+2,true));msg='기억의 서랍+';break
 case 'trace':if(G.money<20)return;G.money-=20;G.trace=true;msg='다음 사건에서 열쇠의 주인을 찾습니다';break
 case 'ring':G.deck.push(newCard(DEBT));msg=grantRelic(rollRelic())+' · 미납된 대가 획득';break
 case 'full':if(G.money<30)return;G.money-=30;msg='체력 +'+heal(G.max);break
 case 'quality':{if(G.money<45)return;G.money-=45;let c=rollCard(2,[],"side");c.up=true;G.deck.push(c);msg=spec(c).name+'+ 획득';break}
 case 'ahead':G.ahead=2;msg='다음 전투 에너지 +2';break
 case 'shelter':G.shelter=16;msg='다음 전투 방어도 +16';break
 case 'loan':if(G.max<=3)return;G.max-=3;G.hp=Math.min(G.max,G.hp);G.money+=95;msg='금화 +95';break
 case 'tonic':{if(G.potions.length>=potionCap())return;let id=Math.floor(rand()*potions.length);G.potions.push(id);msg=potions[id][0]+' 획득';break}
 case 'swap':{let i=Math.floor(rand()*G.deck.length),old=G.deck[i];let c=rollCard(0,[old.id]);c.up=old.up;G.deck[i]=c;msg=spec(old).name+' → '+spec(c).name;break}
 case 'copy':G.deck.push({...G.deck.at(-1)});msg=spec(G.deck.at(-1)).name+' 복제';break
 case 'upgrade':{let c=pick(G.deck.filter(c=>!c.up&&c.id!==DEBT));if(c){c.up=true;msg=spec(c).name+' 강화'}else{G.money+=35;msg='모두 강화되어 금화 35 획득'}break}
 case 'pet':if(G.hp<=5)return;G.hp-=5;msg=grantRelic(rollRelic())+' 획득';break
 case 'buy':if(G.money<38)return;G.money-=38;msg=grantRelic(rollRelic())+' 획득';break
 case 'rare':{if(G.hp<=6)return;G.hp-=6;let c=rollCard(3,[],"side");G.deck.push(c);msg=spec(c).name+' 획득';break}
 case 'max':G.max+=5;heal(5);msg='최대 체력 +5';break
 case 'pharma':{if(G.money<40)return;G.money-=40;let n=0;while(n<2&&G.potions.length<potionCap()){G.potions.push(Math.floor(rand()*potions.length));n++}msg='소지품 '+n+'개 획득';break}
 case 'gift':{const c=rollCard(2,[],'neutral');c.up=true;G.deck.push(c);msg=spec(c).name+'+ 획득';break}
 case 'spar':G.loc='elite';beginFight('elite');G.b.duel=true;G.b.foes[0].name='아그니';G.b.foes[0].strength++;return '아그니와 대련'
 case 'reap':{if(G.max<=4)return;let n=0;for(let k=0;k<2;k++){const j=G.deck.findIndex(c=>!spec(c).rarity&&c.id!==DEBT);if(j>=0&&G.deck.length>2){G.deck.splice(j,1);n++}}G.max-=4;G.hp=Math.min(G.hp,G.max);msg='기본 카드 '+n+'장 회수 · 최대 체력 −4';break}
 case 'money':G.money+=48;msg='금화 +48';break
 case 'heal':msg='체력 +'+heal(14);break
 case 'remove':if(G.deck.length<2)return;G.screen='remove';return 'remove'
 }
 G.screen='map';return msg
}
// 10.0(14) — 약상자 확장(소지품 4칸)과 단골 할인(한 상점에서 두 번째 구매 뒤 남은 물건 15% 할인).
const potionCap=()=>3+(G.belt?1:0)
function buy(i){
 let it=G.shop[i];if(!it||it.sold||G.money<it.price)return
 if(it.kind==='belt'){if(G.belt)return;G.belt=true;it.sold=true;G.money-=it.price;return loyal('약상자 확장 · 소지품 4칸')}
 if(it.kind==='remove'){if(G.deck.length<2)return;G.screen='remove';return 'remove'}
 if(it.kind==='potion'&&G.potions.length>=potionCap())return '소지품이 가득 찼습니다'
 if(it.kind==='relic')grantRelic(it.i)
 if(it.kind==='card'){if(has(BR+11))it.c.up=true;G.deck.push(it.c)}
 if(it.kind==='potion')G.potions.push(it.i)
 it.sold=true;G.money-=it.price;return loyal('구매 완료')
}
function loyal(msg){
 G.shopBuys=(G.shopBuys||0)+1
 if(G.shopBuys===2){for(const v of G.shop)if(!v.sold&&v.kind!=='remove')v.price=Math.ceil(v.price*.85);return msg+' · 단골 할인 15%'}
 return msg
}
function trimDeck(i){
 if(G.deck.length<2||!G.deck[i])return
 if(G.loc==='shop'){let it=G.shop.at(-1);if(it.sold||G.money<it.price)return;it.sold=true;G.money-=it.price;G.removed++;G.screen='shop'}
 else G.screen='map'
 G.deck.splice(i,1)
}
const enemies=[
 [['hit',7],['hit',9],['buff',2]],
 [['weak',2],['multi',4,2],['hit',8]],
 [['hit',6],['guard',7],['multi',3,3]],
 [['armor',7,6],['heavy',15],['buff',3]],
 [['curse',5,2],['multi',5,2],['guard',8],['heavy',16]],
 [['multi',3,3],['buff',2],['curse',7,2],['heavy',18]]
]
// 그렐 : 마담 레드 체력 비율(보스 기본 체력에 곱한다)
const DUO_HP=[.6,.25]
// 1.28 — 난이도 조정(소유자: 주변 사람들이 두 주인공 모두 첫 판에 깬다). 일반·악몽에서 장을 넘길 때 돌아오는 체력을 줄이고(일반, 일반 승천 2 이상, 악몽 순서), 3장부터 보스와 강적의 체력을 올린다. 이야기 난이도는 그대로다.
const CHAPTER_HEAL=[.45,.35,0],WALL_FROM=2,WALL_HP=1.15
// 1.31 — 악몽의 압박: 적 성향·가호·방해 카드가 한 장 일찍, 성향 확률 35%, 3장부터 적의 힘 +1 추가
// 1.34 — 일반·악몽에서 적 전체의 압박: 4장부터 힘 +1, 7장부터 힘 +2, 4장부터 모든 적의 체력 ×1.1
const FOE_STR=[3,6],FOE_HP_FROM=3,FOE_HP=1.1
// 1.71 — 일반 전투에서 적이 둘 이상이면 장에 따라 붙는 힘을 절반만 받는다(힘은 타격마다 붙어서, 적이 둘이고 여러 번 때리는 후반 일반 전투가 강적·보스보다 훨씬 아팠다).
const PACK_STR=.5
// 같은 조건(일반 전투, 적 둘 이상)에서 적의 공격 피해에 곱하는 값. 장 번호(0부터) 순서. 3장부터 일반 전투의 턴당 피해가 강적·보스를 넘어서던 것을 강적보다 조금 높은 선으로 맞춘다.
const PACK_HIT=[1,1,.85,.85,.85,.7,.7,.7]
// 1.35 — 마지막 보스(거울): 통찰이 spend 이상이면 전부 써서 통찰마다 perClue 피해, 명령은 3턴 동안 체력 goal 깎기
const MIRROR={spend:5,perClue:2,goal:12,markCap:5}
// 1.41 — 캄파니아호 언더테이커의 데스 사이즈: 최대 체력의 이 비율까지 회복
const SCYTHE_HEAL=.8,JOKER_MARK=3,JOKER_UP=5,JOKER_CALL=4
const NM_EARLY=1,NM_TRAIT=.35,NM_STR_FROM=2
// 장마다 오르는 체력·강적 체력·공격의 배율(data.js의 성장 상수와 같은 식). 일일 도전에서 다른 장의 적을 오늘의 단계에 맞출 때 쓴다.
const GROW_HP=a=>1+.07*a+.04*a*a,GROW_EL=a=>1+.06*a+.035*a*a,GROW_HIT=a=>1+.03*a+.018*a*a
// 검사 코드가 보스 하나만 있는 전투를 가정할 때 끄는 스위치(게임에서는 항상 켜 둔다).
let DUO_BOSS=true
function beginFight(kind){
 G.screen='combat'
 const boss=kind==='boss',elite=kind==='elite',arc=Math.min(G.act,LAST-1)
 // 1.62 — 숨은 보스전(G.finale): 8장 보스 다음에 이어지는 싸움. 규칙·이름·체력은 FINALE의 것을 쓴다.
 const fin=boss&&!!G.finale&&!G.dailyMap;G.finale=false
 // 1.10 — 일일 도전은 싸움마다 여덟 장 가운데 한 장의 적을 무작위로 불러온다(src). 세기는 오늘의 단계(arc)에 맞춘다.
 const src=G.dailyMap?(boss?G.dailyBoss??arc:Math.floor(rand()*LAST)):arc,a=tierOf(src),L=lvl(arc)
 const fitHp=GROW_HP(arc)/GROW_HP(src),fitEl=GROW_EL(arc)/GROW_EL(src),fitHit=GROW_HIT(arc)/GROW_HIT(src)
 const pattern=encounter(kind,src)
 const rank=a*3+pattern%3,erank=src*3+pattern%3
 // 1.56 — 강적 자리에 이름이 여럿이면 같은 확률로 한 명이 선다(ELITE_POOL). 수치와 행동은 그 자리의 것을 쓴다.
 const eliteName=elite?(ELITE_POOL[erank].length>1?pick(ELITE_POOL[erank]):ELITE_POOL[erank][0]):null,twinName=elite?ELITE_PAIR[eliteName]:null
 // 남기지 않은 틀은 남긴 적으로 돌려 보내고, 한 전투에 같은 적이 겹치면 그 장의 다음 적으로 바꾼다.
 const canon=ids=>{const out=[],pool=ARCS[src].foes.map(f=>src*10+f[1]);for(const raw of ids){let id=FOE_CANON[raw]??raw;for(let n=0;out.includes(id)&&n<pool.length;n++)id=pool[(pool.indexOf(id)+1)%pool.length];out.push(id)}return out}
 // 18.5 — 1장 보스전은 그렐과 마담 레드가 함께 나온다(둘을 모두 쓰러뜨려야 끝난다). 마담 레드는 '가면 쓴 귀부인' 자리의 행동을 쓴다.
 const duo=boss&&src===0&&DUO_BOSS
 let units=boss?(duo?[[4,3,5,5][a],6]:[[4,3,5,5][a]]):elite?canon(rank===1||twinName?[src*10+9,src*10+2]:[sentinels[erank][1]]):canon(lineups[pattern].map(i=>10*src+i))
 const B=G.b={kind,pattern,turn:0,hand:[],draw:shuffle(G.deck.map(c=>({...c}))),discard:[],exile:[],block:0,energy:0,played:0,skill:0,clue:0,pow:{},strength:(has(5)?1:0)+(has(21)?2:0)+(G.diff<0?1:0),weak:0,vul:0,counter:0,keep:0,next:0,foes:[],feedback:[],last:'',history:[],arc:src}
 if(!boss&&!elite&&units.length>1&&G.diff>=0)B.pack=PACK_HIT[arc]
 units.forEach((id,i)=>{
  const lead=boss&&!i,side=boss&&i>0,twin=twinName
  const hp=Math.round((lead?(fin?FINALE.hp:ARCS[arc].hp)*(duo?DUO_HP[0]:1):side?ARCS[arc].hp*DUO_HP[1]:twin?sentinels[erank][2]*.6*fitEl:elite&&!i?sentinels[erank][2]*fitEl:district[id][1]*fitHp*(units.length>1?.74:1))*(G.diff<0?.88:G.diff>0?1.32:1.20)*(G.diff>=0&&arc>=FOE_HP_FROM?FOE_HP:1)*(G.diff>=0&&arc>=WALL_FROM&&(lead||side||elite&&!i||twin)?WALL_HP:1)*(G.dailyMap?DAILY_HARD[0]-DAILY_EASE*arc:1))
  const mode=boss?0:(a+Math.floor(pattern/3)+i)%3
  B.foes.push({id,mode,street:!lead,partner:side||undefined,habit:lead||elite&&!i?null:district[id][3],art:lead?null:district[id][4],hs:src!==arc&&!lead?fitHit:undefined,name:lead?ACTS[src][2]:side?'마담 레드':elite&&!i?eliteName:twin&&i===1?twin:district[id][0],hp,max:hp,block:0,strength:((has(14)?1:0)+(elite&&a!==1?1:0)+Math.max(0,G.diff)+(G.diff>0&&arc>=NM_STR_FROM?1:0)+Math.floor(((G.diff>=0?Number(arc>=FOE_STR[0])+Number(arc>=FOE_STR[1]):0)+(G.diff<0?0:Math.round(L)+(L>=1?1:0)))*(!boss&&!elite&&units.length>1?PACK_STR:1))),mark:0,weak:has(10)?2:0,vul:has(15)?2:0,bleed:0,stun:0,phase:false,index:boss||elite?0:pick([0,0,1]),idx:i})
 })
 // 짝으로 나온 마담 레드는 힘 보정 없이 시작한다(둘이 함께 때리는 만큼 한 명의 피해를 낮춘다).
 for(const e of B.foes)if(e.partner)e.strength=0
 B.order=pick([0,1,2,3,4,5,7,...(G.deck.some(c=>c.up)?[6]:[])]);B.tally=0;B.count=0;B.clean=true;B.crew=B.shade=B.delay=B.reserve=0
 if(G.scope>0){for(let e of B.foes)e.mark+=2;G.scope--}
 if(has(SNAKE)){const t=pick(B.foes);if(!warded(t,'weak'))t.weak+=2;t.mark+=1}
 if(has(BR+5))B.strength+=3
 B.strength+=(G.drill||0)+(G.glass?2:0)
 for(let e of B.foes){
  e.max=e.hp=Math.ceil(e.hp*(1+(G.asc||0)*.008))
  e.strength+=(G.dailyMap?DAILY_HARD[1]:0)+Number(G.dailyRule===0)+(has(BR+3)?1:0)+Math.floor((G.asc||0)/8)
  if(G.asc>=20&&boss)e.strength+=2
 }
 B.boss=boss?(fin?FINALE.kit:G.boss??ARCS[src].kit):null
 if(boss)B.foes[0].name=fin?FINALE.name:ACTS[src][2]
 if(fin)B.finale=true
 if(G.asc>=4&&elite)B.foes[0].block+=5
 if(G.asc>=9&&boss)B.foes[0].block+=10
 if(G.asc>=13&&elite)B.discard.push(newCard(THREAD))
 if(G.asc>=16&&boss)B.discard.push(newCard(THREAD))
 if(G.sign==='red')for(const e of B.foes){e.strength+=2;e.block+=6}
 if((elite||boss)&&arc>=2-(G.diff>0?NM_EARLY:0))B.foes[0].ward=1
 // 1.33 — 장별 방해 카드는 슬레이 더 스파이어처럼 정해진 적의 정해진 행동에 붙는다: 보스와 강적의 첫째 적, 일반 적 가운데 장마다 세 종(HEX_FOES).
 // 그 적의 행동 주기에서 정해진 차례(보스는 네 번에 한 번, 나머지는 세 번에 한 번, 처음은 둘째 행동)에 버린 더미로 1장이 들어온다. 막아도 들어온다.
 B.foes.forEach((e,i)=>{if(!e.partner&&(boss||elite?i===0:HEX_FOES.includes(e.id%10)))e.hexer=boss?4:3})
 // 14.4 — 적 행동 유형 확장: 2장부터 일반 적 일부가 소환·분열·오염 성질을 갖는다.
 if(kind==='fight'&&arc>=2-(G.diff>0?NM_EARLY:0))for(const e of B.foes)if(rand()<(G.diff>0?NM_TRAIT:.22))e.trait=pick(['summon','split','pollute'])
 if(G.blaze&&elite)for(const e of B.foes){e.max=e.hp=Math.ceil(e.hp*(G.asc>=3?1.4:1.25));e.strength+=1}
 if(elite)B.foes[0].rule=a*3+pattern%3
 startTurn()
}
const alive=()=>G.b.foes.filter(e=>e.hp>0)
function note(text){const b=G.b;b.history.unshift(text);b.history=b.history.slice(0,40)}
function fx(who,text,kind='gold'){G.b.feedback.push({who,text,kind})}
function draw(n){
 let b=G.b
 while(n-->0&&b.hand.length<10){
  if(!b.draw.length){if(!b.discard.length)break;b.draw=shuffle(b.discard);b.discard=[];b.reshuffles=(b.reshuffles||0)+1;if(b.reshuffles===1)proc(15);if(!b.draw.length||b.hand.length>=10)break}
  b.hand.push(b.draw.pop())
  if(b.hand.at(-1).id===NIGHTMARE&&b.energy>0){b.energy--;fx(-1,'악몽 · 에너지 −1','status')}
  // 1.32 — 장별 방해 카드 가운데 뽑을 때 일어나는 것
  {const hid=b.hand.at(-1).id-HEX0
   if(hid===2){const pool=b.hand.slice(0,-1).filter(c=>c.id<DOUBT);if(pool.length){const c=pick(pool);b.hand.splice(b.hand.indexOf(c),1);b.discard.push(c);fx(-1,'눈속임 · '+spec(c).name+' 버림','status')}}
   if(hid===4){loseHp(2);fx(-1,'물린 자국','status')}
   if(hid===6)debuffPlayer('weak',1)}
 }
}
function intent(e){
 if(e.stun)return {k:'stun',n:0,t:0,total:0}
 const a=lvl(Math.min(G.act,LAST-1)),b=G.b,boss=b.kind==='boss'
 const patterns=boss&&e.minion?enemies[0]:boss?SCORE[b.boss??ARCS[Math.min(G.act,LAST-1)].kit]:e.street?(e.rule!=null?eliteMoves[e.rule]:streetMoves[e.id]):e.mode===1?tactics[e.id]:e.mode===2?[enemies[e.id][0],tactics[e.id][2],tactics[e.id][1],enemies[e.id][1]]:enemies[e.id]
 let [k,n,t=1]=patterns[e.index%patterns.length]
 if(e.hs&&!boss&&(k==='hit'||k==='heavy'||k==='multi'||k==='curse'))n=Math.max(1,Math.round(n*e.hs))
 // 20.0 — 아그니 '삼사라': 절반 아래에서는 단일 공격이 두 번 타격이 된다.
 if(b.boss===3&&e.half&&!e.minion&&(k==='hit'||k==='heavy')){n=Math.round(n*.6);k='multi';t=2}
 if(G.asc>=(boss?19:e.rule!=null?18:17)&&e.index%4===2){k='armor';n=Math.round(10+a*2);t=9}
 const special=challenge(e)
 if(special){
  k=special.met?'hit':special.k
  n=special.met?(boss?10:7):k==='multi'?(boss?6:4):(boss?14:10)
  t=k==='multi'?2:k==='armor'?8:1
 }
 if(e.habit==='hunt'&&e.hp<=e.max/2||e.habit==='tune'&&alive().length>1)n+=2
 if(k==='buff'||k==='guard'||k==='weak')return {k,n:k==='guard'?Math.round(n+a*3):n,t,total:0}
 // 1.35 — 마지막 장의 보스는 시엘과 같은 방식으로 싸운다: 주인공에게 쌓인 표식만큼 타격마다 피해가 늘고, 통찰이 5 이상이면 전부 써서 이번 공격이 강해진다.
 if(b.boss===9&&!e.minion){n+=(b.mark||0);if((e.clue||0)>=MIRROR.spend)n+=Math.ceil((e.clue||0)*MIRROR.perClue/(k==='multi'?t:1))}
 // 1.42 — 조커의 '공격 +7'은 공격 전체에 한 번 붙는다(여러 번 때리는 공격은 타격 수로 나눈다).
 let dmg=(b.boss===5&&!e.minion&&b.turn%3===0&&!e.vul&&(e.mark||0)<JOKER_MARK?Math.round(JOKER_UP/(k==='multi'?t:1)):0)+(b.boss===0&&b.attacks>=3?5:0)+n-(b.foes.length>1?1:0)+Math.round(k==='multi'?a:a*2)+(b.kind==='elite'?2:0)+e.strength+(G.diff<0?0:(boss?2:1))
 dmg=Math.max(1,Math.floor(dmg*(b.pack||1)*(e.weak?.75:1)*(b.vul?1.5:1)))
 return {k,n:dmg,t,total:dmg*(k==='multi'?t:1)}
}
function startTurn(){
 let b=G.b,p=b.pow
 if([2,5].includes(b.order)&&!b.fulfilled)b.count=0;b.turn++;G.stats.turns++;b.played=0;b.skill=0;b.shieldUsed=false
 b.block=(b.keep?b.block:0)+(p.barrier||0)+(b.turn===1?((has(4)?10:0)+(has(21)?6:0)):0);b.keep=0
 b.energy=3+Number(G.dailyRule===0&&b.turn===1)+Number(has(BR))+Number(has(BR+1))+b.next+(p.recur||0)+(has(3)&&b.turn===1?1:0)+(has(9)&&b.turn%3===0?1:0)+(has(14)?1:0)+Number(has(BR+6))+Number(has(BR+9));b.next=0
 b.counter=(has(BR+7)?Math.min(20,b.counter||0):0)+(p.retaliate||0)+(has(20)?3:0)
 if(b.boss===6&&b.turn===4)fx(0,'짙어지는 가스','status')
 b.clue=Math.min(9,b.clue+(G.hero===0&&!has(BR+6)?1:0)+(p.focus||0))
 for(let e of alive())e.mark+=p.opening||0
 if(b.turn===1){b.block+=G.shelter||0;b.energy+=G.ahead||0;G.shelter=0;G.ahead=0}
 // 1.27 — 시엘의 반지를 낮췄다(소유자: 시엘이 세바스찬보다 훨씬 쉽다): 첫 턴 방어도 8 → 6, 전체 표식은 매 턴이 아니라 홀수 턴마다, 에너지는 3턴이 아니라 4턴마다.
 if(G.hero===0){if(b.turn===1)b.block+=6;if(has(BR+8)){const low=alive().sort((x,y)=>x.hp-y.hp||x.idx-y.idx)[0];if(low)low.mark+=2}else if(b.turn%2===1)alive().forEach(e=>e.mark++);if(b.turn%4===0&&!has(BR+6))b.energy++}
 b.lastType=null;b.linkUsed=false;b.alternate=b.riposte=false;b.firstType=null;b.chain={}
 for(let e of alive()){
  if(e.rule===0)e.block+=5
  switch(e.habit){
  case 'escape':if(b.turn===1)e.block+=6;break
  case 'shield':e.block+=4;break
  case 'waltz':if(b.turn%2)e.block+=7;break
  case 'porcelain':if(e.hp<=e.max/2)e.vul++;break
  case 'hymn':if(!(b.turn%2))for(let t of alive())if(t!==e)t.hp=Math.min(t.max,t.hp+7);break
  case 'hour':if(!(b.turn%3))e.strength+=2;break
  case 'prayer':if(!(b.turn%2))e.bleed=Math.floor(e.bleed/2);break
  case 'lamp':if(!(b.turn%2))e.strength++;break
  case 'star':if(!intent(e).total)e.block+=9;break
  }
 }
 b.attacks=0;b.free=b.costly=b.exhausted=false
 b.block+=b.reserve||0;b.reserve=0
 if(b.delay){for(let foe of alive())hurt(foe,b.delay,true);b.delay=0}
 b.clean=!b.wounded;b.wounded=false
 draw(5-Number(has(BR+1))+2*Number(has(BR+3))+(p.poise||0)+(has(7)&&b.turn===1?2:0)+(b.bank||0));b.bank=0
 if(b.turn===1){if(suiteOn(2))draw(1);if(suiteOn(3))b.counter+=4;if(suiteOn(4))b.block+=5;if(suiteOn(5))for(const e of alive())e.mark+=2;if(has(BR+10))b.block+=6;resonate()}
 if(b.turn===2&&suiteOn(1))b.energy++
 if(b.boss===8&&b.hand.length)b.hand[0]={...b.hand[0],seized:true}
 if(b.turn<=3)proc(b.turn-1)
 if(b.turn%4===0)proc(3)
 if(G.hp<=G.max/2&&!b.low){b.low=true;proc(11)}
 if(b.turn===5)proc(13)
 if(b.turn===1&&b.kind!=='fight')proc(14)
 note(`${b.turn}턴 시작 · 에너지 ${b.energy}`)
}
function hurt(e,n,raw=false,pierce=false){
 if(!e||e.hp<=0)return
 const b=G.b
 const dmg=Math.max(0,raw?n:Math.floor((n+b.strength+e.mark)*(b.weak?.75:1)*(e.vul?1.5:1)))
 const absorb=pierce?0:Math.min(e.block,dmg)
 e.block-=absorb;let lost=Math.min(e.hp,dmg-absorb);e.hp-=lost;G.stats.damage+=lost
 fx(e.idx,lost?'−'+lost:'방어',lost?'damage':'block')
 if(!e.hp&&b.boss===9&&!e.phase){e.hp=G.asc>=20?160:120;e.phase=true;fx(e.idx,'계약 갱신');note('두 번째 서약');return}
 if(e.habit==='sacrifice'&&e.hp<=e.max/2&&!e.phase){e.phase=true;e.strength+=4}
 if(!e.hp){if(e.loot&&b.turn<=3)G.money+=e.loot;for(let other of alive())if(other.rule===1||other.habit==='grief')other.strength+=3;G.stats.kills++;if(suiteOn(6))heal(2);if(!b.firstKill){b.firstKill=true;proc(12)}note(e.name+' 격파')}
 else if(e.rule===5&&e.hp<=e.max/2&&!e.phase){e.phase=true;e.strength+=2;fx(e.idx,'격앙 · 힘 +2');note('강적 격앙 · 힘 +2')}
 phaseTwo(e)
 if(e.trait==='split'&&!e.splitDone&&e.hp>0&&e.hp<=e.max/2&&alive().length<4){e.splitDone=true;const half=Math.ceil(e.hp/2);e.hp-=half;spawn({...e,trait:null},e.name+'의 분신',half);fx(e.idx,'분열','status')}
}
function loseHp(n){
 if(n<=0)return
 G.b.wounded=true;G.hp=Math.max(0,G.hp-n);fx(-1,'−'+n,'damage')
 if(!G.hp&&has(11)){G.relics.splice(G.relics.indexOf(11),1);heal(Math.ceil(G.max*.4));fx(-1,'부활','heal')}
}
function guard(n){G.b.block+=n;fx(-1,'+'+n,'block')}
function useCard(i,j,picks=[]){
 const b=G.b,c=b.hand[i],e=b.foes[j]
 if(G.screen!=='combat'||!c||cost(c)>b.energy||spec(c).target&&(!e||!e.hp))return false
 const data=spec(c)
 const plan=manipulation(i)
 if(c.id===THREAD||c.id===DEBT||c.id===DOUBT||c.id===NIGHTMARE||c.id>=HEX0&&c.id!==HEX0+5||data.fx.some(([k,a])=>(k==='lose'&&G.hp<=a)||(k==='spend'&&G.money<a)))return false
 delete c.held;delete c.seized;b.feedback=[];b.hand.splice(i,1);b.energy-=cost(c);b.played++;G.stats.plays++;b.last=data.name
 note(`${data.name}${c.up?'+':''}${data.target?' · '+e.name:''}`)
 if(plan)applyPlan(plan,picks)
 if(!b.fulfilled&&b.turn<=3&&b.order!=null){
  if(b.order===5)b.count=data.type==='파워'?0:b.lastType&&b.lastType!==data.type&&b.lastType!=='파워'?b.count+1:1
  if(b.order===6&&c.up)b.count=3
  if(b.order===2)b.count=b.played
  else if(data.type===['공격','스킬'][b.order])b.count++
  if(b.count>=3)fulfill()
 }
 const all=(fn)=>alive().forEach(fn),p=b.pow
 if(data.type==='스킬'&&++b.skill===1&&p.economy){b.energy+=p.economy;fx(-1,'에너지 +'+p.economy)}
 for(const [k,a,d] of data.fx){
  let n=c.up?d:a
  switch(k){
   case 'stack':case 'toss':case 'hold':case 'banish':case 'fetch':case 'reshape':case 'replica':case 'reduce':break
   case 'allIn':{let x=b.energy;b.energy=0;if(x)all(t=>hurt(t,n*x));break}
   case 'link':hurt(e,(e.mark+e.bleed)*n);break
   case 'delay':case 'reserve':b[k]=(b[k]||0)+n;break
   // 1.26 — 체크메이트: 걸어 둔 예약 피해의 n%를 지금 바로 모든 적에게 주고 예약을 비운다.
   case 'burst':if(b.delay){const d=Math.round(b.delay*n/100);b.delay=0;all(t=>hurt(t,d,true));fx(-1,'체크메이트 · '+d,'combo')}break
   case 'crew':b.crew=Math.min(5,(b.crew||0)+n);break
   case 'escort':guard(n*(b.crew||0));break
   case 'rally':if(b.crew)hurt(e,n*b.crew);break
   case 'predict':if(intent(e).total)guard(n);else hurt(e,n);break
   case 'pledge':if(b.clue>=2){b.clue-=2;hurt(e,n)}else hurt(e,Math.floor(n/2));break
   case 'expose':{let m=e.mark;e.mark=0;if(m)hurt(e,m*n);break}
   case 'profit':case 'dividend':{let m=Math.min(5,Math.floor(G.money/30));if(m)k==='profit'?hurt(e,m*n):guard(m*n);break}
   case 'spend':G.money-=n;break
   case 'execute':case 'feast':if(e.hp>0&&e.hp<=n){hurt(e,e.hp,true,true);if(k==='feast'&&!e.hp){G.max++;heal(1)}}break
   case 'silver':while(n--&&b.hand.length<10)b.hand.push(newCard(SPOON));break
   case 'flawless':if(b.clean)guard(n);break
   case 'precise':hurt(e,n+(b.clean?5:0));break
   case 'shade':b.shade=Math.min(6,(b.shade||0)+n);break
   case 'abyss':if(b.shade)hurt(e,b.shade*n);break
   case 'veil':guard(n*(b.shade||0));break
   case 'returnHit':if(b.counter)hurt(e,b.counter*n);break
   case 'punctual':hurt(e,n+(!b.energy?6:0));break
   case 'duty':hurt(e,n+(b.fulfilled?7:0));break
   case 'read':if(b.clue>=2)guard(n);break
   case 'handhit':hurt(e,b.hand.length*n);break
   case 'armorhit':hurt(e,n+b.block);break
   case 'ambush':if(b.played===1)hurt(e,n);break
   case 'payback':{let attack=intent(e).total;hurt(e,n);if(attack)hurt(e,n);break}
   case 'recover':recoverCards(n);break
   case 'bank':b.bank=(b.bank||0)+n;break
   case 'cycle':redraw(n);break
   case 'clean':b.weak=b.vul=0;break
   case 'leech':if(!e.hp)heal(n);break
   case 'strength':b.strength+=n;break
   case 'refill':draw(n-b.hand.length);break
   case 'empty':if(!b.hand.length)b.energy+=n;break
   case 'grow':all(t=>t.bleed*=n);break
   case 'doubleCounter':b.counter*=2;break
   case 'riposte':b.counter+=Math.floor(b.block/2);break
   case 'hit':hurt(e,n);break
   case 'twice':case 'triple':case 'rush':case 'hunt':{let cnt=k==='rush'?b.played:k==='hunt'?(e.mark?2:1):k==='twice'?2:3;while(cnt-->0)hurt(e,n);break}
   case 'sweep':all(t=>hurt(t,n));break
   case 'pierce':hurt(e,n,false,true);break
   case 'blood':hurt(e,n+e.bleed*2);break
   case 'echo':all(t=>hurt(t,b.played*n));break
   case 'guard':guard(n+(has(8)?2:0)+(b.dex||0));break
   case 'mark':case 'weak':case 'vul':case 'bleed':case 'stun':if(warded(e,k))break;e[k]+=n;fx(e.idx,PLAIN[k].replace('#',n),'status');break
   case 'markAll':case 'bleedAll':case 'weakAll':case 'vulAll':all(t=>{if(warded(t,k.slice(0,-3)))return;t[k.slice(0,-3)]+=n;fx(t.idx,PLAIN[k].replace('#',n),'status')});break
   case 'clue':b.clue=Math.min(9,b.clue+n);fx(-1,'통찰 +'+n);break
   case 'fin':case 'verdict':{let l=k==='fin'?Math.min(b.clue,3):b.clue;b.clue-=l;if(l){if(k==='fin')hurt(e,n*l);else all(t=>hurt(t,n*l));b.strength+=p.method||0;fx(-1,'명령 · '+l)}break}
   case 'plan':if(b.clue)guard(b.clue*n);break
   case 'draw':draw(n);break
   case 'discard':while(n--&&b.hand.length)b.discard.push(...b.hand.splice(Math.floor(rand()*b.hand.length),1));break
   case 'lose':loseHp(n);break
   case 'gold':G.money+=n;fx(-1,'금화 +'+n);break
   case 'next':case 'energy':case 'keep':b[k]+=n;fx(-1,PLAIN[k].replace('#',n));break
   case 'strip':e.block=0;break
   case 'dodge':case 'counter':b.counter+=n;fx(-1,'반격 +'+n);break
   case 'chain':if(b.played>=3)hurt(e,n);break
   case 'grace':if(b.played>=3)guard(n);break
   case 'heal':fx(-1,'+'+heal(n),'heal');break
   case 'shackle':case 'hx5':break
   case 'exhaust':break
   default:p[k]=(p[k]||0)+n;fx(-1,data.name,'status')
  }
 }
 if(b.played%3===0){
   if(G.hero===1){if(has(BR+7)){b.counter+=3;fx(-1,'반격 +3','combo')}else{all(t=>hurt(t,3,true));fx(-1,'추격!','combo')}}
   if(p.momentum)guard(p.momentum)
   if(b.played===3&&p.bloodlust)b.strength+=p.bloodlust
 }
 if(b.order===3&&b.block>=12||b.order===4&&!b.energy)fulfill()
 if(b.played===1)b.firstType=data.type
 if(b.lastType&&b.lastType!==data.type)b.alternate=true
 if(b.lastType==='스킬'&&data.type==='공격')b.riposte=true
 react(data)
 procCard(data,c)
 linkPlay(data)
 resonanceChain(data,e)
 if(has(13)&&b.played%4===0)draw(1)
 if(c.temporary||data.type==='파워'||data.fx.some(([k])=>k==='exhaust'))b.exile.push(c);else b.discard.push(c)
 checkEnd();return true
}
function endTurn(){
 if(G.screen!=='combat')return
 const b=G.b;b.feedback=[]
 // 20.0 — 기숙학교의 언더테이커 '벌점'
 if(b.boss===8&&b.played>=5){b.discard.push(newCard(THREAD));fx(0,'벌점','status')}
 if(b.boss===0&&b.attacks>=3&&alive().length)fx(0,'빈틈 찌르기 +5','status')
 // 8.0(14) — 파훼. 특수 행동 턴에 대응 조건을 두 번 채우면 그 턴 기절과 취약 2.
 for(const e of alive()){const t=challenge(e);if(t?.met){e.broke=(e.broke||0)+1;if(e.broke>=breakNeed()){e.broke=0;e.stun=Math.max(e.stun,1);e.vul+=2;fx(e.idx,'파훼!','combo');b.staggered=(b.staggered||0)+1;G.stats.breaks=(G.stats.breaks||0)+1;const extra=breakBonus(e);note(e.name+' 파훼 · 기절, 취약 2'+(extra?' · '+extra:''))}}}
 const intents=b.foes.map(intent)
 // 이번 공격은 예고한 피해로 확정한다. 기존 효과만 1턴 줄이고 손패의 새 효과는 다음 턴까지 남긴다.
 b.weak=Math.max(0,b.weak-1);b.vul=Math.max(0,b.vul-1)
 let held=[]
 if(has(BR+9)){const left=b.hand.filter(c=>!(c.held&&!c.seized)&&c.id!==THREAD&&c.id!==DEBT&&c.id<DOUBT).length;if(left){loseHp(left);note('악마의 계약서 · 체력 −'+left)}}
 for(let c of b.hand){if(c.held&&!c.seized){delete c.held;held.push(c);continue}if(c.seized||c.id===THREAD||c.id===NIGHTMARE||c.id===HEX0+2||c.id===HEX0+4||c.id===HEX0+6)b.exile.push(c);else b.discard.push(c);if(c.id===DEBT)loseHp(2);if(c.id===DOUBT)debuffPlayer('weak',1);if(c.id===HEX0)loseHp(2);if(c.id===HEX0+1)debuffPlayer('vul',1);if(c.id===HEX0+3){b.next--;fx(-1,'누명 · 다음 턴 에너지 −1','status')}if(c.id===HEX0+7){loseHp(3);for(const e of alive())e.hp=Math.min(e.max,e.hp+3);fx(-1,'채혈','status')}}
 b.hand=held
 if(!G.hp){checkEnd();return}
 if(b.boss===1&&b.turn%2===0)b.discard.push(newCard(THREAD))
 if(b.boss===7&&!b.block)b.foes[0].strength+=2
 if(b.turn===2&&alive().some(e=>e.rule===3))b.discard.push(newCard(THREAD),newCard(THREAD))
 if(has(16)&&!b.block)guard(6)
 for(let e of alive()){
   let {k,n,t}=intents[e.idx];e.block=0
   if(e.bleed){hurt(e,e.bleed,true,true);e.bleed--;if(!e.hp)continue}
   if(k==='weak'){debuffPlayer('weak',n);if(hexOn('doubt')){b.discard.push(newCard(DOUBT));fx(-1,'의심','status')}}
   else if(k==='buff'){e.strength+=n;fx(e.idx,'힘 +'+n)}
   else if(k==='guard'){e.block+=n;fx(e.idx,'+'+n,'block')}
   else if(k==='stun'){e.stun--;fx(e.idx,'기절')}
   else{
    let cnt=k==='multi'?t:1
    while(cnt-->0&&e.hp&&G.hp){
     let h=Math.min(b.block,n);b.block-=h
     let lost=n-h
     if(lost&&has(12)&&!b.shieldUsed){lost=Math.max(0,lost-3);b.shieldUsed=true}
     if(lost)loseHp(lost);else fx(-1,'방어','block')
     if(lost&&b.boss===9&&!e.minion)e.ordHit=(e.ordHit||0)+lost
     b.cut=!!lost
     note(e.name+' · 피해 '+lost)
     if(lost&&e.habit==='coin'&&e.loot==null){e.loot=Math.min(8,G.money);G.money-=e.loot}
     if(lost&&e.habit==='drain')e.hp=Math.min(e.max,e.hp+3)
     if(lost&&e.rule===6)e.hp=Math.min(e.max,e.hp+5)
     if(b.counter&&G.hp&&!(e.rule===7&&b.turn%3===0))hurt(e,b.counter,true)
    }
    if(k==='curse'&&e.hp){debuffPlayer('vul',t);if(hexOn('shackle')){b.draw.splice(Math.floor(rand()*(b.draw.length+1)),0,newCard(SHACKLE));fx(-1,'족쇄','status')}}
    // 20.0 — 캄파니아호의 언더테이커 '시네마틱 레코드'
    if(b.boss===1&&k==='heavy'&&b.cut&&b.draw.length){b.exile.push(b.draw.pop());fx(-1,'기록 절단','status')}
    if(k==='armor'&&e.hp)e.block+=t
   }
   if(k==='heavy'&&e.habit==='charge')e.strength+=2
   if(e.habit==='chime'&&b.turn%3===0||e.habit==='sew'&&b.turn===2)b.discard.push(newCard(THREAD))
   if(k!=='stun'&&hexDue(e)&&e.hp){b.discard.push(newCard(hexCard()));fx(-1,spec({id:hexCard()}).name,'status');note(e.name+' · '+spec({id:hexCard()}).name+' 1장')}
   if(k!=='stun')e.index++
   bossExtra(e,k)
   if(e.hp&&e.trait==='pollute'&&k!=='stun'&&(k==='hit'||k==='multi'||k==='heavy'||k==='curse'||k==='armor')){b.draw.splice(Math.floor(rand()*(b.draw.length+1)),0,newCard(THREAD));fx(e.idx,'오염','status')}
   if(e.hp&&e.trait==='summon'&&b.turn%3===0&&alive().length<4)spawn(e,'그림자 하수인',Math.round(6+G.act*3))
   for(let key of ['mark','vul','weak'])e[key]=Math.max(0,e[key]-1)
   if(!G.hp)break
 }
 if(b.order===7&&!b.wounded&&G.hp)fulfill()
 if(!b.wounded&&b.pow.pristine)b.strength+=b.pow.pristine
 if(!checkEnd()){startTurn();checkEnd()}
}
function usePotion(i){
 const id=G.potions[i],b=G.b
 if(G.screen!=='combat'||id==null)return
 b.feedback=[];G.potions.splice(i,1)
 if(id===0)fx(-1,'+'+heal(16),'heal')
 if(id===1)b.energy+=2
 if(id===2)alive().forEach(e=>hurt(e,18,true))
 if(id===3)guard(20)
 if(id===4)draw(3)
 if(id===5)b.strength+=3
 if(id>=6)extraPotion(id)
 teaBonus();note(potions[id][0]+' 사용');checkEnd()
}
function checkEnd(){
 if(!G.hp){G.screen='defeat';return true}
 if(alive().length)return false
 let b=G.b,boss=b.kind==='boss',elite=b.kind==='elite'
 if(elite)G.stats.elites++
 if(G.parcel>0){heal(8);G.parcel--}
 if(b.duel)grantRelic(rollRelic())
 // 20.0 — 일일 도전은 그 장의 보스를 쓰러뜨리면 바로 끝난다.
 if(boss&&G.dailyMap){G.act=LAST;G.screen='victory';return true}
 // 1.62 — 8장의 보스(블라바트)를 쓰러뜨리면 숨은 보스가 나온다: 체력을 조금 돌려받고 이야기를 본 뒤 바로 이어서 싸운다.
 if(boss&&G.act===LAST-1&&!b.finale){heal(Math.ceil(G.max*FINALE.heal));G.interlude=true;G.unmasked=true;G.line=0;G.screen='story';return true}
 if(boss&&G.act===LAST-1){G.screen='story';G.act++;G.line=0;return true}
 let cash=(boss?85:elite?42:16)+Math.floor(rand()*10)+(has(6)?15:0)
 if(G.sign==='red')cash+=45
 let bonusRed=G.sign==='red'&&G.act%3===2
 let bonus=null
 if(bonusRed){bonus=grantRelic(rollRelic());bonusRed=false}
 if(elite&&G.blaze){cash+=40;bonus=grantRelic(rollRelic());G.blaze=false;G.stats.blaze=(G.stats.blaze||0)+1}
 let cards=[]
 for(let i=0;i<3;i++)cards.push(rollCard(boss?3:elite&&i===0?2:0,cards.map(c=>c.id),elite&&i===0?'side':i===2&&rand()<.19?'neutral':'core'))
 if(G.sign==='red'){cards[0].up=true;if(elite)cards[1].up=true}
 if(G.cursedRun)cards.forEach(c=>c.up=true)
 let choices=[]
 if(elite||boss)for(let i=0;i<(boss?3:1);i++){let id=rollRelic(choices);if(id!=null)choices.push(id)}
 if(boss)choices=shuffle([0,1,2,3,4,5].map(i=>BR+i).concat(heroBossRelics[G.hero]).filter(i=>!has(i))).slice(0,3)
 if(!elite&&!boss&&has(BR+4))cards=[]
 if(G.asc>=7&&!boss&&!elite)cash=Math.max(0,cash-5)
 G.reward={cash,cards,choices,potion:rand()<.36?Math.floor(rand()*potions.length):null,heal:has(2)?heal(5):0,bonus}
 G.money+=cash;G.stats.gold+=cash;G.screen='reward'
 return true
}
function leaveReward(){
 if(G.loc==='boss'){
   G.act++;G.line=0;G.screen='story'
   // 16.0 — 저택 살인사건(4장)을 마치면 스네이크가 합류한다.
   if(G.act===4&&!has(SNAKE)){grantRelic(SNAKE);G.snake=true}
   if(G.act<LAST){heal(G.diff>0?Math.ceil((G.max-G.hp)*CHAPTER_HEAL[2]):G.diff===0?Math.ceil((G.max-G.hp)*(G.asc>=2?CHAPTER_HEAL[1]:CHAPTER_HEAL[0])):G.max);makeMap()}
 }else G.screen='map'
 G.b=null;G.reward=null
}


function recoverCards(n){let b=G.b;while(n--&&b.discard.length&&b.hand.length<10)b.hand.push(b.discard.pop())}
function redraw(n){let b=G.b,r=shuffle(b.hand).slice(0,n);b.hand=b.hand.filter(c=>!r.includes(c));let len=b.hand.length+r.length;draw(r.length);b.discard.push(...r);draw(len-b.hand.length)}
function extraPotion(id){
 let b=G.b,all=f=>alive().forEach(f)
 switch(id){
 case 24:b.strength+=1;guard(8);break
 case 27:b.ward=(b.ward||0)+2;fx(-1,'가호 2','block');break
 case 28:b.dex=(b.dex||0)+2;fx(-1,'품위 2','block');break
 case 29:b.energy+=1;guard(10);break
 case 25:all(t=>{t.vul+=2;t.mark+=2});break
 case 26:draw(2);b.energy+=1;break
 case 6:all(t=>t.weak+=2);break
 case 7:all(t=>t.bleed+=8);break
 case 8:b.weak=b.vul=0;break
 case 9:b.next+=3;break
 case 10:b.counter+=14;break
 case 11:heal(8);guard(9);break
 case 12:all(t=>t.vul+=2);break
 case 13:redraw(10);break
 case 14:b.strength+=2;guard(6);break
 case 15:all(t=>hurt(t,10,true));draw(1);break
 case 16:recoverCards(2);break
 case 17:b.keep=1;break
 case 18:if(G.hero)b.counter+=10;else b.clue=Math.min(9,b.clue+5);break
 case 19:b.energy++;draw(2);break
 case 20:G.max+=4;heal(4);break
 case 21:all(t=>{t.block=0;hurt(t,9,true)});break
 case 22:all(t=>t.strength=Math.max(0,t.strength-2));break
 case 23:b.bank=(b.bank||0)+3;break
 }
 fx(-1,potions[id][0],'status')
}
function proc(key){
 const b=G.b
 for(let id of G.relics){
  const [name,,,t,j]=relics[id]
  if(t!==key)continue
  let all=f=>alive().forEach(f)
  for(const [op,n] of j)switch(op){
   case 'g':guard(n);break
   case 's':b.strength+=n;break
   case 'd':draw(n);break
   case 'h':heal(n);break
   case 'w':all(e=>e.weak+=n);break
   case 'c':b.counter+=n;break
   case 'b':all(e=>e.bleed+=n);break
   case 'n':b.next+=n;break
   case 'v':all(e=>e.vul+=n);break
   case 'a':all(e=>hurt(e,n,true));break
   case 'm':all(e=>e.mark+=n);break
   case 'r':b.reserve=(b.reserve||0)+n;break
   case 't':b.bank=(b.bank||0)+n;break
   case 'k':b.keep=1;break
   case 'i':if(G.hero)b.shade=Math.min(6,(b.shade||0)+n);else b.clue=Math.min(9,b.clue+n);break
   case 'j':if(!G.hero){b.crew=Math.min(5,(b.crew||0)+n);break}
   case 'q':for(let i=0;i<n&&b.hand.length<10;i++)b.hand.push(newCard(SPOON));break
   case 'f':recoverCards(n);break
   case 'z':b.energy+=n;break
   case 'o':G.money+=n;break
   case 'u':{let card=b.hand.filter(c=>cost(c)<90&&cost(c)>0).sort((a,b)=>cost(b)-cost(a))[0];if(card)b.hand[b.hand.indexOf(card)]={...card,discount:(card.discount||0)+n};break}
   case 'p':b.strength+=n*(1+[...b.draw,...b.hand,...b.discard].filter(c=>c.id===DEBT||c.id===THREAD||c.id>=DOUBT).length);break
   case 'l':guard(n*Math.min(10,Math.floor(G.money/40)*2));break
   case 'y':all(e=>hurt(e,n*b.exile.length,true));break
  }
  note(name+' · '+relics[id][1]);fx(-1,name,'status')
 }
}
function procCard(d,c){
 let b=G.b
 if(d.type==='공격'&&++b.attacks===2)proc(4)
 if(d.type==='스킬'&&b.skill===2)proc(5)
 if(d.type==='파워')proc(6)
 if(d.fx.some(([k])=>k==='exhaust')&&!b.exhausted){b.exhausted=true;proc(7)}
 if(b.played===4)proc(8)
 if(cost(c)>=2&&!b.costly){b.costly=true;proc(9)}
 if(!cost(c)&&!b.free){b.free=true;proc(10)}
}
const lineups=[[0],[1],[2],[0,3],[1,4],[2,5],[3,6],[4,7],[5,8],[9],[6],[7],[3,0],[4,1],[5,2],[3,2],[4,0],[5,1]]
const tactics=[
 [['hit',8],['guard',7],['multi',3,2],['buff',1]],
 [['weak',1],['hit',9],['curse',4,1],['hit',7]],
 [['multi',3,2],['armor',6,6],['guard',6],['heavy',12]],
 [['armor',6,4],['weak',1],['hit',10],['multi',3,2]],
 [['curse',5,1],['buff',1],['multi',4,2],['guard',6]],
 [['guard',7],['heavy',12],['hit',7],['weak',1]]
]
function encounter(kind,a){
 let ids=kind==='boss'?[18]:kind==='elite'?[12,13,14,15,16,17]:G.floor<2?[0,1,2]:[3,4,5,6,7,8,9,10,11]
 G.visitedFights??=[]
 let available=ids.filter(i=>!G.visitedFights.includes(a*19+i))
 let v=pick(available.length?available:ids)
 G.visitedFights.push(a*19+v)
 return v
}


function react(data){
 const b=G.b,e=b.foes[0]
 b.tally=(b.tally||0)+1
 for(let f of alive()){
  if(f.habit==='statue'&&f.stun){f.stun=0;f.weak+=2}
  if(f.habit==='gear'&&b.played%3===0)f.block+=4
  if(f.habit==='mask'&&b.lastType===data.type)f.block+=3
  if(f.habit==='balance'&&data.type==='공격'&&b.attacks===1)f.block+=6
  if(f.habit==='joke'&&data.type==='파워')b.discard.push(newCard(THREAD))
  if(data.type==='스킬'&&b.skill===1){if(f.habit==='mirror')f.block+=6;if(f.habit==='rumour'&&!f.rumour){f.rumour=true;f.block+=5}}
 }
 if(!e.hp){b.lastType=data.type;return}
 if(e.rule===2&&data.type==='파워'&&!e.triggered){e.strength+=2;e.triggered=true}
 if(e.rule===4&&b.played===4)e.block+=12
 if(e.rule===8&&e.stun){e.stun=0;e.weak+=2}
 switch(b.boss){
 case 0:if(b.lastType===data.type)e.block+=5;break
 case 2:if(data.type==='스킬'&&b.skill===2)e.strength++;break
 case 3:if(b.tally%10===0){b.energy=0;e.strength++;fx(0,'과부하')};break
 case 4:if(data.type==='공격'&&!b.attacks&&!e.weak&&b.firstType!=='스킬')e.block+=9;break
 case 6:if(b.played>=gasFrom())loseHp(2);break
 case 9:if(e.phase&&b.played===4)e.strength+=2;break
 }
 b.lastType=data.type
}

function takeKey(k){
 G.keys??=[]
 return false // 16.0 — 비밀장은 없앴다.
 if(G.keys.includes(k)||G.act>=3)return false
 if(k===0&&G.screen==='rest'||k===1&&G.screen==='treasure'){G.screen='map'}
 else if(k===2&&G.screen==='reward'&&G.loc==='elite'&&G.reward.choices.length){G.reward.choices=[]}
 else return false
 G.keys.push(k);return true
}
// 1.62 — 숨은 보스 등장 이야기가 끝났을 때 부른다: 바로 그 보스전으로 들어간다.
function startFinale(){G.interlude=false;G.finale=true;G.loc='boss';beginFight('boss')}
function storyLines(){
 if(G.interlude)return STORY_FINALE
 const i=Math.min(G.act,LAST),o=STORY_SOURCE[i]
 // 원작 대사가 들어 있으면 그 장은 원작 대사로 보여 준다.
 return o&&o.lines.length?o.lines.map(l=>[l[0],l[1]]):STORY[i]
}
function finished(){return G.act>=LAST}

function manipulation(i){
 let b=G.b,c=b.hand[i],op=spec(c).fx[0]
 if(!chooseOps.includes(op[0]))return null
 let [k,a,u]=op,n=c.up?u:a
 let cards=k==='stack'?b.draw.slice(-n).reverse():k==='fetch'?b.discard.slice():b.hand.filter((_,j)=>j!==i)
 if(k==='replica')cards=cards.filter(t=>!spec(t).fx.some(([key])=>key==='replica'))
 return {k,n,cards}
}
function applyPlan({k,n,cards},picks){
 let b=G.b
 if(['hold','banish','fetch','reshape'].includes(k))guard(n)
 if(k==='stack'){
  let order=[...new Set([...picks,...cards.map((_,j)=>j)])].filter(j=>cards[j])
  b.draw.splice(b.draw.length-cards.length,cards.length,...order.map(j=>cards[j]).reverse());return
 }
 let t=cards[picks[0]??0]
 if(!t)return
 let j=b.hand.indexOf(t)
 if(k==='fetch'){if(b.hand.length<10)b.hand.push(...b.discard.splice(b.discard.indexOf(t),1));return}
 if(k==='toss'){b.discard.push(...b.hand.splice(j,1));draw(n)}
 if(k==='banish')b.exile.push(...b.hand.splice(j,1))
 if(k==='hold')b.hand[j]={...t,held:true}
 if(k==='replica'&&b.hand.length<10)b.hand.push({...t,discount:(t.discount||0)+n,temporary:true,seized:false,held:false})
 if(k==='reduce')b.hand[j]={...t,discount:(t.discount||0)+n}
 if(k==='reshape')b.hand[j]={...rollCard(0,[t.id],'side'),up:true}
}

function eventView(){
 let ev=EVENTS[G.event].slice()
 if(G.event>=castStart&&G.event<castStart+10){
  // 1.12 — 덧붙는 선택지의 설명을 문장으로 풀어 쓴다(무엇을 얻는지, 왜 이 선택지가 나왔는지).
  ev.push(G.hero?['집사의 재량','공용 카드 「인쇄 원판+」를 덱에 넣습니다. 손패 1장을 복제하는 카드입니다.','personal']:['백작의 거래','금화를 35 받고, 다음 전투의 첫 턴에 에너지를 1 더 얻습니다.','personal'])
  if(G.relics.length>=5&&G.deck.some(c=>c.up))ev.push(['가문의 증표 제시','공용 카드 「기억의 서랍+」를 덱에 넣습니다. 버린 카드 1장을 손으로 가져오고 방어도를 7 얻는 카드입니다. 유물이 5개 이상이고 강화한 카드가 있을 때에만 나오는 선택지입니다.','heir'])
 }
 return ev
}
function fulfill(){
 let b=G.b;if(b.fulfilled||b.turn>3)return
 b.count=3;b.fulfilled=true;fx(-1,'명령 이행','combo');note('계약 이행 · '+orders[b.order])
 if(b.order===7){b.next++;b.bank=(b.bank||0)+1;return}
 if(G.hero)draw(1);else{b.clue=Math.min(9,b.clue+2);guard(7);b.energy++}
}
function bless(i){
 if(G.blessing!=null||!blessings[i])return
 G.blessing=i
 if(i===0)G.money+=75
 if(i===1){G.max-=5;G.hp=G.max;grantRelic(rollRelic())}
 if(i===2)for(let id of [G.hero*34,G.hero*34+1])G.deck.find(c=>c.id===id).up=true
 if(i===3){let c=rollCard(3,[],'neutral');c.up=true;G.deck.push(c,newCard(DEBT))}
 // 일일 도전은 모든 장의 적이 섞이므로 장 도입 이야기를 건너뛴다.
 G.screen=G.dailyMap?'map':'story'
}
// 20.0 — 일일 도전은 8지점짜리 판이다. 날짜가 오늘의 단계(8개가 차례로 돈다. 준비된 덱의 크기와 적의 세기)와 조건(3개)을 정하고,
// 1.10부터 적은 장을 가리지 않고 섞여 나온다(싸움마다 무작위 장, 보스도 시드로 뽑은 한 명).
// 그 장에 맞는 '준비된 덱'(카드·강화·유물·최대 체력)을 시드로 뽑아 준다. 시드가 같으므로 누구나 같은 덱으로 시작한다.
// 한 장만 하는 판은 지치기 전에 끝나므로 적을 더 세게 둔다: 체력 ×(1.6 − 0.04×장), 힘 +2. (오토 측정: /home/claude/play/daily_sim.cjs)
const DAILY_HARD=[1.6,2],DAILY_EASE=.04
const DAILY_KIT=a=>({cards:Math.round(2+a*3.5),ups:Math.round(1+a*2.5),relics:Math.round(1+a*1.3),hp:a*6,trim:Math.min(3,a>>1)})
function setDaily(day){
 G.daily=day;G.dailyRule=Number(day)%3;G.dailyMap=true
 const arc=G.dailyArc=Number(day)%LAST,kit=DAILY_KIT(arc)
 G.act=arc;G.dailyBoss=Math.floor(rand()*LAST)
 for(let i=0;i<kit.trim;i++){const k=G.deck.findIndex(c=>c.id===G.hero*34);if(k>=0)G.deck.splice(k,1)}
 const got=[];for(let i=0;i<kit.cards;i++){const c=rollCard(i%4===3?3:i%2?2:1,got);got.push(c.id);G.deck.push(c)}
 for(let i=0;i<kit.ups;i++){const list=G.deck.filter(c=>!c.up&&c.id!==DEBT);if(list.length)pick(list).up=true}
 for(let i=0;i<kit.relics;i++)grantRelic(rollRelic([BR+2,BR+5]))
 if(arc>=4)grantRelic(SNAKE)
 G.max+=kit.hp;G.hp=G.max
 if(G.dailyRule===1)G.money=180
 if(G.dailyRule===2)G.deck.push(newCard(neutral+3,true),newCard(neutral+4,true),newCard(DEBT))
 makeMap()
}

// 7.0 — the second discipline resolves the pair, even across a turn boundary.
// 7.0(14) — 계통 공명. 같은 계통 카드가 덱에 5장 이상이면 전투 첫 턴에 그 계통의 효과가 발동하고, 9장 이상이면 두 배가 된다.
const resonance13=[
 [['체스','카드 1장 뽑기','draw',1],['명령','통찰 +2','clue',2],['정보','모든 적 표식 +2','mark',2],['계약','에너지 +1','energy',1],['모략','모든 적 약화 1','weak',1],['팬텀사','방어도 6','block',6],['번견','모든 적 취약 1','vul',1]],
 [['은식기','카드 1장 뽑기','draw',1],['완벽','방어도 6','block',6],['악마','힘 +1','strength',1],['포식','모든 적 출혈 3','bleed',3],['반격','반격 5','counter',5],['시간 관리','에너지 +1','energy',1],['계약 이행','체력 3 회복','heal',3]]]
const resoNeed=()=>G?.resoTest?[3,6]:G?.asc>=11?[6,10]:[5,9]
function resonanceOf(deck=G.deck,h=G.hero){
 const n=paths[h].map(()=>0)
 for(const c of deck){const p=paths[h].indexOf(spec(c).path);if(p>=0)n[p]+=spec(c).fx.some(([k])=>k==='attune')?2:1}
 const [a,b]=resoNeed()
 return n.map(v=>v>=b?2:v>=a?1:0)
}
function resonate(){
 const b=G.b,tiers=resonanceOf();b.reso=tiers
 tiers.forEach((tier,j)=>{
  if(!tier)return
  const [,,k,n]=resonance13[G.hero][j],v=n*tier
  if(k==='draw')draw(v);if(k==='clue')b.clue=Math.min(9,b.clue+v);if(k==='energy')b.energy+=v;if(k==='block')b.block+=v
  if(k==='strength')b.strength+=v;if(k==='counter')b.counter+=v;if(k==='heal')heal(v)
  for(const e of alive()){if(k==='mark')e.mark+=v;if(k==='weak')e.weak+=v;if(k==='vul')e.vul+=v;if(k==='bleed')e.bleed+=v}
  if(tier>1)G.stats.reso2=(G.stats.reso2||0)+1
  note('공명 · '+paths[G.hero][j]+(tier>1?' Ⅱ':''));fx(-1,'공명 · '+paths[G.hero][j],'combo')
 })
}
const links13=[
 [['포석','다음 턴 전체 피해 5'],['집합','사용인 +1, 방어도 3'],['교차 검증','통찰 +2, 1장 뽑기'],['대리 집행','통찰 2 소모 시 전체 피해 10, 부족하면 통찰 +1'],['위장','전체 표식 +2'],['재투자','금화 30당 방어도 1, 최대 6. 1장 뽑기'],['추적','적 전체에 표식당 관통 피해 2, 최대 10']],
 [['추가 급사','전체 피해 3, 1장 뽑기'],['흰 장갑','방어도 4, 직전 턴 무피해 시 추가 4'],['현신','마성 +2'],['시식','체력 절반 이하인 적 전체에 관통 피해 8'],['되받기','반격 +4'],['정각','에너지가 0이면 에너지 1, 남았다면 1장 뽑기'],['서약의 대가','명령 달성 시 전체 피해 7, 미달성 시 방어도 4']]]
function linkHint(d){
 const b=G.b,k=paths[G.hero].indexOf(d.path)
 if(k<0)return ''
 if(b.linkUsed)return '다음 턴부터 새 연계'
 return b.lead==null?'연계 시작 · '+d.path:b.lead===k?'같은 계통 · 다음 턴 1장 추가 뽑기':links13[G.hero][k].join(' · ')
}
// 7.0(14.1) — 공명 보너스. 공명 중인 계통의 카드를 한 턴에 두 번째로 낼 때부터 공격은 추가 피해, 그 밖은 방어도를 2×단계만큼 얻는다.
function resonanceChain(d,e){
 const b=G.b,k=paths[G.hero].indexOf(d.path),tier=b.reso?.[k]
 if(k<0||!tier)return
 b.chain=b.chain||{};b.chain[k]=(b.chain[k]||0)+1
 if(b.chain[k]<2)return
 const v=2*tier
 if(d.type==='공격'){const t=e&&e.hp>0?e:alive()[0];if(t)hurt(t,v,true)}else guard(v)
 fx(-1,'공명 보너스 +'+v,'combo')
}
function linkPlay(d){
 const b=G.b,k=paths[G.hero].indexOf(d.path)
 if(k<0||b.linkUsed)return
 if(b.lead==null){b.lead=k;return}
 const same=b.lead===k,title=same?'정밀한 반복':links13[G.hero][k][0]
 b.lead=null;b.linkUsed=true;note('연계 · '+title);fx(-1,title,'combo')
 if(same){b.bank=(b.bank||0)+1;return}
 const all=n=>alive().forEach(e=>hurt(e,n,true))
 switch(k+7*G.hero){
 case 0:b.delay=(b.delay||0)+5;break
 case 1:b.crew=Math.min(5,(b.crew||0)+1);guard(3);break
 case 2:b.clue=Math.min(9,b.clue+2);draw(1);break
 case 3:if(b.clue>=2){b.clue-=2;all(10)}else b.clue++;break
 case 4:alive().forEach(e=>e.mark+=2);break
 case 5:guard(Math.min(6,Math.floor(G.money/30)));draw(1);break
 case 6:alive().filter(e=>e.mark).forEach(e=>hurt(e,Math.min(10,e.mark*2),true,true));break
 case 7:all(3);draw(1);break
 case 8:guard(b.clean?8:4);break
 case 9:b.shade=Math.min(6,(b.shade||0)+2);break
 case 10:alive().filter(e=>e.hp<=e.max/2).forEach(e=>hurt(e,8,true,true));break
 case 11:b.counter+=4;break
 case 12:if(!b.energy)b.energy++;else draw(1);break
 case 13:if(b.fulfilled)all(7);else guard(4)
 }
}

// 8.0 — announced moves are recalculated after every play.
const trials=[
 ['가면 파열','서로 다른 유형을 연속 사용','heavy'],['실 끊기','공격 2장 사용','multi'],['백지 부고','스킬을 쓰지 않고 2장 사용','curse'],
 ['역회전','에너지 1 이상 남기고 2장 사용','armor'],['어긋난 궤도','카드를 4장 이상 사용','multi'],['착지 지점','방어도 10 확보','heavy'],
 ['침묵의 마디','카드를 1~2장만 사용','curse'],['멎은 종','방어도 12 확보','heavy'],['압수 해제','압수 예정 카드를 손에서 제거','armor'],['마지막 조항','명령 달성 또는 계통 연계 발동','multi'],
 ['방패 틈','스킬 후 공격','armor'],['행렬 분산','동료가 없거나 모든 적에 표식','multi'],['입장권','첫 카드로 스킬 사용','heavy'],
 ['매듭 풀기','손패를 2장 이하로 줄이기','curse'],['가짜 표','카드를 정확히 3장 사용','armor'],['동력 차단','에너지를 전부 소모','heavy'],
 ['금식','방어도 8 확보','multi'],['무음','공격을 1장만 사용','curse'],['교대','서로 다른 유형을 연속 사용','heavy']]
// 8.0(14.1) — 보스별 파훼 보너스와 2단계 행동. 승천 12부터 파훼에 조건 3회가 필요하다.
const breakNeed=()=>G.asc>=12?3:2
const breakBonusText=['가면이 벗겨져 방어도를 모두 잃습니다','버린 더미의 얽힌 실을 모두 끊습니다','부고가 찢겨 힘 2를 잃습니다','태엽이 풀려 누적 장수가 0이 됩니다','별의 가호가 끊겨 약화 3을 받습니다','곡예단장이 떨어져 다음 턴도 행동하지 못합니다','성가가 끊겨 체력 8을 회복합니다','종이 멎어 힘 2를 잃습니다','압수가 풀리고 카드 2장을 뽑습니다','계약서가 찢겨 취약 3을 더 받습니다']
function breakBonus(e){
 const b=G.b,i=b.boss;if(i==null){e.block=0;return '방어도 소멸'}
 if(i===0)e.block=0
 if(i===1){b.discard=b.discard.filter(c=>c.id!==THREAD);b.draw=b.draw.filter(c=>c.id!==THREAD)}
 if(i===2||i===7)e.strength=Math.max(0,e.strength-2)
 if(i===3)b.tally=0
 if(i===4)e.weak+=3
 if(i===5)e.stun+=1
 if(i===6)heal(8)
 if(i===8){for(const c of b.hand)delete c.seized;draw(2)}
 if(i===9)e.vul+=3
 return breakBonusText[i]
}
// 보스·강적은 체력이 처음 절반 아래로 내려가면 2단계에 들어간다(힘 +1, 방어도 8).
// 8.0(14.2) — 보스마다 다른 2단계 행동. 강적 본체는 공통 2단계(힘 +1, 방어도 8).
const phaseMoves=[
 ['가면 교체','방어도 15를 얻고 몸에 남은 표식을 모두 지웁니다.'],
 ['데스 사이즈','버린 더미에 얽힌 실 2장을 넣고 힘 +1. 바로 다음 차례에 데스 사이즈를 꺼내 체력을 최대 체력의 80%까지 회복하고 힘 +3.'],
 ['검은 날개','주인공에게 약화 2.'],
 ['과열','힘 +2.'],
 ['유성우','방어도 20.'],
 ['그물 없는 곡예','주인공에게 취약 2.'],
 ['성가 합창','최대 체력의 30%를 회복하고 힘 +3.'],
 ['만종','힘 +1, 주인공 손패 1장을 무작위로 버립니다.'],
 ['금서','뽑을 더미에 얽힌 실 1장을 섞고 방어도 30, 힘 +3. 비자르 돌 둘을 불러냅니다.'],
 ['계약의 여백','힘 +4, 방어도 20.']]
function phaseTwo(e){
 const b=G.b;if(!e||e.minion||e.hp<=0||e.half||e.hp>e.max/2||!(b.kind==='boss'||b.kind==='elite'&&e.idx===0))return
 e.half=true
 const i=b.kind==='boss'?b.boss:null,[name]=i!=null?phaseMoves[i]:['격앙']
 if(i==null||i===9){e.strength+=i===9?4:1;e.block+=i===9?20:8}
 if(i===0){e.block+=15;e.mark=0}
 if(i===1){b.discard.push(newCard(THREAD),newCard(THREAD));e.strength+=1;e.scythe=1}
 if(i===2)debuffPlayer('weak',2)
 if(i===3)e.strength+=2
 if(i===4)e.block+=20
 if(i===5)debuffPlayer('vul',2)
 if(i===6){foeHeal(e,Math.round(e.max*.3));e.strength+=3}
 if(i===7){e.strength+=1;if(b.hand.length){const k=Math.floor(rand()*b.hand.length);b.discard.push(...b.hand.splice(k,1))}}
 if(i===8){b.draw.splice(Math.floor(rand()*(b.draw.length+1)),0,newCard(THREAD));e.block+=30;e.strength+=3;for(let n=0;n<2&&alive().length<4;n++){spawn(e,'비자르 돌',Math.round(e.max*.08));const m=b.foes.at(-1);m.strength=Math.max(0,e.strength-4);m.street=true;m.id=0}}
 if(hexOn(b.kind==='boss'?'bossNight':'eliteNight')){b.draw.splice(Math.floor(rand()*(b.draw.length+1)),0,newCard(NIGHTMARE));fx(-1,'악몽','status')}
 // 1.61 — 화면에는 '2단계'라는 말을 쓰지 않는다. 피드백에는 phase 표시를 붙여 연출이 알아보게 한다.
 fx(e.idx,name,'status');b.feedback.at(-1).phase=1;note(e.name+' · '+name+'(체력 절반 아래)');b.phaseName=name
 if(i===3)fx(e.idx,'삼사라','status')
}
// 14.4 — 상태 효과 확장. 품위: 카드로 얻는 방어도 +N(이번 전투). 가호: 약화·취약·기절을 한 번 막는다.
function spawn(src,name,hp){
 const b=G.b,i=b.foes.length
 b.foes.push({...src,name,hp,max:hp,block:0,strength:src.strength,mark:0,weak:0,vul:0,bleed:0,stun:0,phase:false,half:false,broke:0,trait:null,habit:null,rule:null,index:0,idx:i,minion:true})
 fx(i,'등장','status');note(name+' 등장')
}
function warded(e,k){if(!['weak','vul','stun'].includes(k)||!(e.ward>0))return false;e.ward--;fx(e.idx,'가호','block');return true}
function debuffPlayer(k,n){const b=G.b;if(b.ward>0){b.ward--;fx(-1,'가호','block');return}b[k]+=n;fx(-1,(k==='weak'?'약화 ':'취약 ')+n,'status')}
// 20.0 — 보스의 고유 기믹 가운데 적 차례에 일어나는 것들.
const gasFrom=()=>(G.b.turn||1)>3?3:4
function bossExtra(e,k){
 const b=G.b;if(b.kind!=='boss'||e.minion||e.partner||!e.hp||!G.hp)return
 // 1.62 — 블라바트 '별의 축복': 3턴마다 방어도 10, 주인공에게 약화 1.
 if(b.boss===4&&b.turn%3===0){e.block+=10;fx(e.idx,'별의 축복','status');debuffPlayer('weak',1);note(e.name+' 별의 축복')}
 if(b.boss===5&&b.turn%JOKER_CALL===0&&alive().length<3){spawn(e,'곡예 단원',Math.round(12+G.act*3));const m=b.foes.at(-1);m.strength=0;m.street=true;m.id=0}
 if(b.boss===9){
  // 통찰: 공격에 썼으면 비우고, 매 턴 1 모은다. 표식: 홀수 턴마다 주인공에게 1. 명령: 3턴 동안 주인공의 체력을 MIRROR.goal 이상 깎으면 통찰 +2·사용인 +1. 사용인: 수마다 방어도 3.
  if((e.clue||0)>=MIRROR.spend&&(k==='hit'||k==='heavy'||k==='multi'||k==='curse'||k==='armor')){fx(e.idx,'통찰 '+e.clue+' 소모','status');e.clue=0}
  e.clue=Math.min(9,(e.clue||0)+1)
  if(b.turn%2===1&&(b.mark||0)<MIRROR.markCap){b.mark=(b.mark||0)+1;fx(-1,'표식 1','status')}
  if(b.turn%3===0){
   if((e.ordHit||0)>=MIRROR.goal){e.clue=Math.min(9,e.clue+2);e.crew=Math.min(5,(e.crew||0)+1);fx(e.idx,'명령 달성 · 통찰 +2 · 사용인 +1','status');note(e.name+' 명령 달성')}
   else{fx(e.idx,'명령 실패','block');note(e.name+' 명령 실패')}
   e.ordHit=0
  }
  if(e.crew){e.block+=3*e.crew;fx(e.idx,'+'+3*e.crew,'block')}
  // 수혈: 3턴마다 주인공의 체력 4를 빼앗아 8을 회복한다(방어도로 막을 수 없다).
  if(b.turn%3===0&&G.hp){loseHp(4);e.hp=Math.min(e.max,e.hp+8);fx(e.idx,'수혈','status');note(e.name+' 수혈 · 체력 −4')}
 }
 // 1.32 — 캄파니아호의 언더테이커: 2단계에 들어간 바로 다음 차례에 데스 사이즈를 꺼낸다(한 번).
 if(b.boss===1&&e.scythe===1){e.scythe=2;e.hp=Math.max(e.hp,Math.round(e.max*SCYTHE_HEAL));e.strength+=3;fx(e.idx,'데스 사이즈 · 힘 +3','status');fx(e.idx,'체력 회복','heal');note(e.name+' 데스 사이즈 · 체력 '+Math.round(SCYTHE_HEAL*100)+'%까지 회복 · 힘 +3')}
 if(b.boss===7){
  const red=b.foes.find(x=>x.partner)
  if(red&&!red.hp&&!e.rage){e.rage=true;e.strength+=3;fx(e.idx,'공모 · 힘 +3','status')}
  if(red&&red.hp&&e.hp<=e.max/2&&!e.mended){e.mended=true;foeHeal(e,15);fx(e.idx,'+15','heal')}
 }
}
// 20.7 — 방해 카드를 주는 장인지(HEX_FROM)
// 1.31 — 악몽 난이도에서는 방해 카드가 한 장 일찍 나온다.
// 1.32 — 지금 싸우는 적이 온 장의 방해 카드
const hexCard=()=>HEX0+(G.b?.arc??Math.min(G.act,LAST-1))
const hexDue=e=>!!e.hexer&&!e.minion&&!e.stun&&e.index%e.hexer===1
const hexOn=k=>Math.min(G.act,LAST-1)>=HEX_FROM[k]-(G.diff>0?NM_EARLY:0)
function trialId(e){return G.b.boss??(e.rule==null?-1:e.rule+10)}
function challenge(e){
 const b=G.b,i=trialId(e)
 if(i<0||e.minion||e.stun||b.turn<2||(b.turn-2)%(G.asc>=14?3:4))return null
 const met=[b.alternate,b.attacks>=2,!b.skill&&b.played>=2,b.energy>=1&&b.played>=2,b.played>=4,b.block>=10,b.played===1||b.played===2,b.block>=12,!b.hand.some(c=>c.seized),b.fulfilled||b.linkUsed,b.riposte,alive().length===1||alive().every(t=>t.mark),b.firstType==='스킬',b.hand.length<=2,b.played===3,!b.energy,b.block>=8,b.attacks===1,b.alternate][i]
 const [name,goal,k]=trials[i]
 return {name,goal,k,met:!!met}
}
function trialText(e){
 const t=challenge(e)
 return t?(t.met?'✓ ':'◇ ')+t.name+' · '+t.goal:''
}

// 10.0
const suites=[
 ['세 시의 다과회',/찻잔|홍차|설탕|과자|비스킷|트레이|우유|접시|스푼|포크|타르트|사탕|잼|찻주전자|식기|차시|숟가락/,'첫 소지품 사용 시 체력 4 회복'],
 ['종탑의 약속',/시계|초침|태엽|톱니|분침|종탑|종$|방울|모래시계|시각|시간|악보/,'2턴에 에너지 +1'],
 ['여왕의 서신',/편지|봉인|밀서|우표|편지|서류|장부|깃펜|펜촉|증서|유언|수첩|엽서|초대장|잉크|문서|청구서|공책|책갈피/,'첫 턴에 카드 1장 추가'],
 ['장미 정원',/장미|꽃|백합|화분|온실|정원|열매|잎|부케|화관|꽃다발|라벤더/,'첫 턴에 반격 4'],
 ['왕실 의장',/왕관|보석|브로치|반지|훈장|귀걸이|목걸이|리본|장갑|단추|타이핀|레이스|모자|구두|맨틀|망토/,'첫 턴에 방어도 5'],
 // 10.0(14.1) — 새 유물 조합
 ['체스판의 전술',/체스|나이트|비숍|룩$|퀸$|킹$/,'첫 턴 모든 적 표식 2'],
 ['장의사의 진열장',/해골|장의사|묘비|조화 한|빈 관|유언장/,'적을 쓰러뜨릴 때마다 체력 2 회복']]
const suiteItems=suites.map(([,re])=>relics.flatMap(([name],i)=>re.test(name)?[i]:[]))
const suiteOn=i=>suiteItems[i].filter(has).length>=2
function blend(i){
 if(G.screen!=='combat'||G.potions.length<2||![0,1,2].includes(i))return false
 G.potions.splice(0,2);let b=G.b;b.feedback=[]
 if(i===0){guard(18);fx(-1,'+'+heal(10),'heal')}
 if(i===1){b.energy+=2;draw(2)}
 if(i===2)for(let e of alive()){e.vul+=2;hurt(e,12,true)}
 teaBonus();note('조합 · '+['로열 밀크티','더블 에스프레소','석류 펀치'][i]);checkEnd();return true
}
function teaBonus(){if(!G.b.tea&&suiteOn(0)){G.b.tea=true;fx(-1,'다과회 +'+heal(4),'heal')}}
function tradeIn(i){
 if(G.screen!=='shop'||G.traded||G.potions[i]==null)return false
 G.potions.splice(i,1);G.money+=18;G.traded=true;return true
}
