'use strict'
// A backup is written to a fresh namespace. One pointer change commits it.
// Existing 1.95 saves stay in place until a successful import.
const SaveStore=(()=>{
 const marker='pgo.active',original='nocturne.'
 const current=()=>localStorage.getItem(marker)
 const namespace=/^pgo\.[a-f0-9]{32}\.$/
 const object=v=>v!==null&&typeof v==='object'&&!Array.isArray(v)
 const int=(n,lo=0,hi=Number.MAX_SAFE_INTEGER)=>Number.isSafeInteger(n)&&n>=lo&&n<=hi
 const pair=(a,test)=>Array.isArray(a)&&a.length===2&&a.every(x=>test(x))
 const list=(a,test)=>Array.isArray(a)&&a.every(x=>test(x))
 const card=c=>object(c)&&int(c.id,0,CARD.length-1)&&!!CARD[c.id]
 const relic=i=>int(i,0,relics.length-1)&&!!relics[i]
 const potion=i=>int(i,0,potions.length-1)
 const hero=h=>h===0||h===1
 const validKey=k=>/^(run|prefs|lang|autoPace|autoStyle|records|asc3|achv14|coach14|ledger13|legacy13|best\d{8})$/.test(k)
 const screens=new Set('blessing story map combat reward shop event treasure rest upgrade remove defeat victory'.split(' '))
 const journal=a=>a==null||list(a,r=>object(r)&&object(r.cards)&&typeof r.enemy==='string'&&
  Object.keys(r.cards).every(id=>int(+id,0,CARD.length-1))&&(r.offers==null||list(r.offers,id=>int(id,0,CARD.length-1))))
 function validRun(g,checkpoint=false){
  if(!object(g)||!hero(g.hero)||!int(g.act,0,LAST)||!screens.has(g.screen)||!int(g.diff,-1,1)||
     !int(g.max,1)||!int(g.hp,0,g.max)||!int(g.money)||!int(g.seed,0,4294967295)||!object(g.stats)||
     !list(g.deck,card)||!g.deck.length||!list(g.relics,relic)||!list(g.potions,potion)||!journal(g.journal)||
     !Array.isArray(g.events)||!Array.isArray(g.log)||!Array.isArray(g.path)||!Array.isArray(g.map)||
     !int(g.map.length,2,64)||!int(g.floor,-1,g.map.length-1)||!int(g.asc??0,0,20))return false
  if(g.act===LAST&&!['story','victory'].includes(g.screen))return false
  if(!g.map.every((row,y)=>Array.isArray(row)&&row.length>0&&row.length<=32&&row.every((n,x)=>
     object(n)&&n.y===y&&n.x===x&&Object.hasOwn(NODES,n.type)&&Number.isFinite(n.p)&&
     list(n.next,i=>int(i,0,(g.map[y+1]?.length||0)-1)))&&(y>g.floor||int(g.path[y],0,row.length-1))))return false
  if(g.custom!=null&&!list(g.custom,k=>['rich','glass','polished','cursed','reso','hunt','chaos'].includes(k)))return false
  if(g.legacy&&(!object(g.legacy.lv)||!Array.isArray(g.legacy.keep)))return false
  if(g.ckpt!=null){
   if(checkpoint||typeof g.ckpt!=='string')return false
   const cp=JSON.parse(g.ckpt)
   if(!validRun({...cp,screen:'map'},true)||cp.hero!==g.hero)return false
  }
  if(g.screen==='story'){
   const lines=g.interlude?STORY_FINALE:STORY_SOURCE[g.act]?.lines?.length?STORY_SOURCE[g.act].lines:STORY[g.act]
   if(!int(g.line,0,lines.length-1))return false
  }
  if(g.screen==='combat'){
   const b=g.b
   if(!object(b)||!['fight','elite','boss'].includes(b.kind)||!int(b.turn)||!int(b.energy)||
    !['hand','draw','discard','exile'].every(k=>list(b[k],card))||!object(b.pow)||
    !Array.isArray(b.history)||!Array.isArray(b.feedback)||!Array.isArray(b.foes)||!b.foes.length||
    !b.foes.every((f,i)=>object(f)&&f.idx===i&&typeof f.name==='string'&&int(f.max,1)&&int(f.hp,0,f.max))||
    !b.foes.some(f=>f.hp>0))return false
  }
  if(g.screen==='reward'&&(!list(g.reward?.cards,card)||!list(g.reward.choices,relic)||
      (g.reward.potion!=null&&!potion(g.reward.potion))))return false
  if(g.screen==='event'&&!int(g.event,0,EVENTS.length-1))return false
  if(g.screen==='treasure'&&g.treasure!=null&&!relic(g.treasure))return false
  if(g.screen==='shop'||(g.screen==='remove'&&g.loc==='shop')){
   if(!Array.isArray(g.shop)||g.shop.length<5||!g.shop.every((v,i)=>object(v)&&int(v.price)&&
    (i<5?v.kind==='card'&&card(v.c):v.kind==='relic'?relic(v.i):v.kind==='potion'?potion(v.i):['remove','belt'].includes(v.kind))))return false
  }
  return true
 }
 function preferences(v){
  const p={sfx:70,music:32,mute:false,fx:true,fast:false,noCardHelp:false,relicShut:false,largeText:false,lowPower:false}
  if(object(v)){
   for(const k of ['music','sfx'])if(Number.isFinite(v[k]))p[k]=Math.min(100,Math.max(0,Math.round(v[k])))
   for(const k of Object.keys(p))if(typeof p[k]==='boolean'&&typeof v[k]==='boolean')p[k]=v[k]
   if(v.fxv===133)p.fxv=133
  }
  return p
 }
 function decode(k,raw){
  if(!validKey(k)||typeof raw!=='string')throw Error('key')
  const v=JSON.parse(raw,(key,x)=>{
   if(['__proto__','prototype','constructor'].includes(key)||/[<>]/.test(key)||
    (typeof x==='string'&&x.includes('<'))||(typeof x==='number'&&!Number.isFinite(x)))throw Error('value')
   return x
  })
  if(k==='prefs')return preferences(v)
  if(k==='autoPace'||k==='autoStyle')return int(v,0,2)?v:(k==='autoPace'?1:0)
  const ok=k==='run'?validRun(v):
   k==='lang'?['ko','en','ja'].includes(v):
   k==='asc3'?pair(v,x=>int(x,0,20)):
   k==='records'?list(v,r=>object(r)&&hero(r.hero)&&journal(r.journal)&&(r.deck==null||list(r.deck,card))&&(r.relics==null||list(r.relics,relic))):
   k==='legacy13'?object(v)&&pair(v.seals,int)&&pair(v.lv,object)&&pair(v.keep,a=>list(a,card))&&pair(v.runs,int)&&pair(v.found,int):
   k==='ledger13'?object(v)&&pair(v.heroes,h=>object(h)&&Array.isArray(h.loss)&&object(h.foes)&&object(h.choices)):
   k==='coach14'?object(v)&&object(v.done)&&typeof v.on==='boolean'&&(v.learned==null||object(v.learned)):
   k==='achv14'?object(v):int(v)
  if(!ok)throw Error('invalid '+k)
  return v
 }
 // A missing pointer is normal for pre-import saves. Never treat a random
 // string, a recovery copy or another game's storage as a save namespace.
 let root=original,token,repaired=false,choices=[],notify=null
 const damaged=new Set(),pending=new Map()
 function scan(){
  token=current()
  const recognized=token===null||namespace.test(token)
  if(recognized&&token!==null)root=token
  const groups=new Map()
  for(let i=0;i<localStorage.length;i++){
   const key=localStorage.key(i),split=key?.lastIndexOf('.')
   if(!key||split<0)continue
   const prefix=key.slice(0,split+1),k=key.slice(split+1)
   if((prefix!==original&&!namespace.test(prefix))||!validKey(k))continue
   if(!groups.has(prefix))groups.set(prefix,[])
   groups.get(prefix).push(k)
  }
  // With no alternative, let normal reads handle invalid entries.
  if(recognized&&groups.size===1&&groups.has(root))return
  const found=[]
  for(const [prefix,keys] of groups){
   let run=null,records=0,valid=false
   for(const key of keys){
    try{
     const value=decode(key,localStorage.getItem(prefix+key))
     // An active save without a run is still authoritative. Unreadable
     // leftovers alone must not hide a healthy save in another slot.
     if(recognized&&prefix===root)return
     if(key==='run')run=value
     if(key==='records')records=value.length
     valid=true
    }catch{}
   }
   if(valid)found.push({prefix,run,records})
  }
  if(found.length>1){choices=found;return}
  if(found.length)root=found[0].prefix
  else if(recognized)return
  repaired=true
  reconnect()
 }
 function reconnect(){
  if(current()!==token)return false
  const desired=root===original?null:root
  if(desired===token)return true
  if(desired===null)localStorage.removeItem(marker)
  else localStorage.setItem(marker,desired)
  token=desired
  return current()===desired
 }
 function choose(index){
  const entry=choices[index]
  if(!entry)return false
  try{
   if(current()!==token)return false
   // Keep all other candidates intact. A reload reads only the chosen save.
   const desired=entry.prefix===original?null:entry.prefix
   if(desired===null)localStorage.removeItem(marker)
   else localStorage.setItem(marker,desired)
   return current()===desired
  }catch{return false}
 }
 try{scan()}catch{}
 function read(k,def){
  if(choices.length)return def
  try{const raw=localStorage.getItem(root+k);if(raw==null)return def
   try{return decode(k,raw)}catch{damaged.add(k)}
  }catch{}
  return def
 }
 function commit(k,raw){
  if(!reconnect())return false
  if(damaged.has(k)){
   const old=localStorage.getItem(root+k)
   if(old!=null)localStorage.setItem('pgo.recovery.'+Date.now()+'.'+k,old)
   damaged.delete(k)
  }
  if(raw===null)localStorage.removeItem(root+k)
  else localStorage.setItem(root+k,raw)
  return localStorage.getItem(root+k)===raw
 }
 function write(k,v){
  if(choices.length||!validKey(k))return false
  let raw
  try{raw=v==null?null:JSON.stringify(v)}catch{return false}
  let ok=false
  try{ok=commit(k,raw)}catch{}
  if(ok){if(pending.delete(k))notify?.()}
  else{const first=!pending.has(k);pending.set(k,raw);if(first)notify?.()}
  return ok
 }
 function retry(){
  // Progress first. Never retry into a namespace selected by another tab.
  const keys=[...pending.keys()].sort((a,b)=>Number(b==='run')-Number(a==='run'))
  for(const k of keys)try{if(commit(k,pending.get(k)))pending.delete(k)}catch{}
  notify?.()
  return !pending.size
 }
 function snapshot(){
  const data={}
  if(choices.length)throw Error('choose a save')
  try{
   if(current()!==token)throw Error('stale')
   for(let i=0;i<localStorage.length;i++){
    const key=localStorage.key(i)
    if(!key?.startsWith(root))continue
    const k=key.slice(root.length)
    if(!validKey(k))continue
    const raw=localStorage.getItem(key)
    try{data[k]=JSON.stringify(decode(k,raw))}catch{damaged.add(k)}
   }
  }catch(err){if(!pending.size)throw err}
  // Export this tab's latest state even if the browser refused a write.
  for(const [k,raw] of pending){
   if(raw===null)delete data[k]
   else data[k]=JSON.stringify(decode(k,raw))
  }
  return data
 }
 function validate(d){
  if(!object(d)||d.app!=='phantomhive-go'||d.v!==1||!object(d.data)||
     !Object.keys(d.data).length||!/^\d{8}$/.test(String(d.date))||!/^\d+(\.\d+)*$/.test(String(d.build)))return null
  const data={}
  for(const [k,raw] of Object.entries(d.data))data[k]=JSON.stringify(decode(k,raw))
  return {app:d.app,v:1,date:Number(d.date),build:String(d.build),data}
 }
 function replace(input){
  let next,keys=[]
  try{
   const d=validate(input)
   if(!d||choices.length||current()!==token)return false
   const bytes=crypto.getRandomValues(new Uint8Array(16))
   next='pgo.'+Array.from(bytes,b=>b.toString(16).padStart(2,'0')).join('')+'.'
   const previous=Object.keys(snapshot())
   for(const [k,raw] of Object.entries(d.data)){
    keys.push(next+k)
    localStorage.setItem(next+k,raw)
    if(localStorage.getItem(next+k)!==raw)throw Error('write failed')
   }
   if(current()!==token)throw Error('stale')
   localStorage.setItem(marker,next)
   pending.clear()
   // The old document must not write to the newly selected save before reload.
   for(const k of previous)try{localStorage.removeItem(root+k)}catch{}
   return true
  }catch{
   for(const key of keys)try{localStorage.removeItem(key)}catch{}
   return false
  }
 }
 return {read,write,snapshot,validate,replace,damaged,marker,choices,choose,repaired,retry,
  get unsaved(){return pending.size>0},get runPending(){return pending.has('run')},
  watch(fn){notify=fn;notify()}}
})()
const {read,write}=SaveStore
