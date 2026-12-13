'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=['data','engine','storage'].map(name=>fs.readFileSync(__dirname+'/../dist/'+name+'.js','utf8')).join('\n')
const open=Function('localStorage','crypto',src+'\nreturn {SaveStore,read,write,run(h){newRun(h,0,4242);G.screen="map";enterNode(0,0);return G}}')
const slots=new Map()
let fault=Infinity
const local={
 get length(){return slots.size},key(i){return [...slots.keys()][i]},
 getItem(k){return slots.get(k)??null},
 setItem(k,v){if(--fault===0)throw Error('simulated quota');slots.set(k,v)},
 removeItem(k){slots.delete(k)}
}
const crypto=require('node:crypto').webcrypto
const app=open(local,crypto)
const backup=data=>({app:'phantomhive-go',v:1,date:20261213,build:'1.95',data})
const store=app.SaveStore
app.write('run',app.run(0))
app.write('prefs',{fxv:133,sfx:350,music:-20,fx:'false',mute:'false'})
app.write('autoPace',50)
assert.equal(app.read('prefs').sfx,100)
assert.equal(app.read('prefs').music,0)
assert.equal(app.read('prefs').mute,false)
assert.equal(app.read('prefs').fx,true)
assert.equal(app.read('autoPace'),1)
const old=new Map(slots),valid=app.run(1)
const good=backup({run:JSON.stringify(valid),lang:'"ja"',records:'[]'})
for(const broken of [
 {...good,v:99},backup({}),backup({run:'{'}),backup({run:'{}'}),backup({notAGameKey:'1'}),
 ...[{hero:99},{map:null},{deck:[{id:99999}]},{b:{...valid.b,hand:null}},{screen:'missing'},{hp:-1},{ckpt:'{'}].map(delta=>backup({run:JSON.stringify({...valid,...delta})}))
]){
 assert.equal(store.replace(broken),false)
 assert.deepEqual(slots,old)
}
// Fail the staging flag, each staged write and the pointer commit independently.
for(let i=1;i<=5;i++){
 fault=i
 assert.equal(store.replace(good),false)
 assert.deepEqual(slots,old)
 assert.equal(app.read('run').hero,0)
}
fault=Infinity
assert.equal(store.replace(good),true)
assert.equal(app.write('run',null),false)
const fresh=open(local,crypto)
assert.deepEqual(fresh.read('run'),JSON.parse(good.data.run))
assert.equal(fresh.read('lang'),'ja')
assert.equal(fresh.read('prefs',null),null)
assert.deepEqual(fresh.SaveStore.snapshot(),good.data)
const active=local.getItem('pgo.active')
local.setItem(active+'run','{"hero":100}')
assert.equal(fresh.read('run',null),null)
assert(fresh.write('run',valid))
assert([...slots.keys()].some(k=>k.startsWith('pgo.recovery.')&&slots.get(k)==='{"hero":100}'))
assert.equal(fresh.read('run').hero,1)
assert(fresh.SaveStore.replace(backup({run:JSON.stringify(app.run(0))})))
assert.equal(open(local,crypto).read('run').hero,0)
// A failed write must not substitute the last stored turn for the live one.
slots.clear()
{
 const tab=open(local,crypto),s=tab.SaveStore,run=tab.run(0),notices=[]
 s.watch(()=>notices.push(s.unsaved))
 assert(tab.write('run',run))
 for(const turn of [2,3]){
  run.b.turn=turn
  fault=1
  assert.equal(tab.write('run',run),false)
  assert.equal(tab.read('run').b.turn,1)
  assert.equal(JSON.parse(s.snapshot().run).b.turn,turn)
 }
 fault=1
 assert.equal(s.retry(),false)
 assert(s.runPending)
 fault=1
 assert.equal(tab.write('autoPace',1),false)
 fault=2
 assert.equal(s.retry(),false)
 assert(!s.runPending&&s.unsaved)
 assert.equal(open(local,crypto).read('run').b.turn,3)
 fault=Infinity
 assert(s.retry())
 assert.equal(notices.at(-1),false)
 assert.equal(tab.read('autoPace'),1)
}
// Recover a damaged pointer or a valid-looking pointer with no data.
const alt='pgo.'+'a'.repeat(32)+'.',missing='pgo.'+'b'.repeat(32)+'.'
for(const ptr of ['broken',missing,null]){
 for(const prefix of ['nocturne.',alt]){
  slots.clear()
  if(ptr!==null)slots.set('pgo.active',ptr)
  slots.set(prefix+'run',good.data.run)
  slots.set('pgo.recovery.1234.run',good.data.run)
  slots.set('another.game.run',good.data.run)
  const tab=open(local,crypto)
  assert.equal(tab.read('run').hero,1)
  assert.equal(local.getItem('pgo.active'),prefix===alt?alt:null)
  assert.equal(tab.SaveStore.snapshot().run,good.data.run)
  assert(tab.write('run',tab.run(0)))
  assert.equal(open(local,crypto).read('run').hero,0)
  assert(tab.SaveStore.replace(good))
  assert.equal(open(local,crypto).read('run').hero,1)
 }
}
// Missing marker and a broken legacy preference left behind after import.
slots.clear()
slots.set('nocturne.prefs','{')
slots.set(alt+'run',good.data.run)
assert.equal(open(local,crypto).read('run').hero,1)
assert.equal(local.getItem('pgo.active'),alt)
assert.equal(slots.get('nocturne.prefs'),'{')
// A valid active save with no current game takes precedence over old runs.
slots.clear()
slots.set(alt+'records','[]')
slots.set('nocturne.run',good.data.run)
slots.set('pgo.active',alt)
assert.equal(open(local,crypto).read('run',null),null)
// Multiple candidates require a choice. Never silently merge or delete them.
slots.set(alt+'run',JSON.stringify(app.run(0)))
slots.set('pgo.active','broken')
{
 const before=new Map(slots),tab=open(local,crypto),other=open(local,crypto)
 const s=tab.SaveStore
 assert.equal(s.choices.length,2)
 assert.equal(tab.write('run',null),false)
 assert.equal(s.replace(good),false)
 assert.throws(()=>s.snapshot())
 assert.deepEqual(slots,before)
 assert(s.choose(s.choices.findIndex(c=>c.run?.hero===0)))
 assert.equal(other.SaveStore.choose(0),false)
 assert.equal(open(local,crypto).read('run').hero,0)
 assert.equal(slots.get('nocturne.run'),good.data.run)
}
// A tab with a failed save may export, but may not retry into a different slot.
{
 const tab=open(local,crypto)
 fault=1
 assert.equal(tab.write('run',valid),false)
 fault=Infinity
 slots.delete('pgo.active')
 const before=new Map(slots)
 assert.equal(tab.SaveStore.retry(),false)
 assert.equal(tab.SaveStore.replace(good),false)
 assert.equal(JSON.parse(tab.SaveStore.snapshot().run).hero,1)
 assert.deepEqual(slots,before)
}
console.log('PASS: legacy saves, validation, settings, atomic import, rollback, stale tabs, recovery, pending exports and retry')

// All recognized fields, including a daily score not read by the current UI.
const profile={
 lang:'"ko"',asc3:'[7,4]',records:'[{"hero":0,"time":123}]',run:good.data.run,
 legacy13:JSON.stringify({seals:[23,9],lv:[{},{}],keep:[[],[]],runs:[3,2],found:[1,0]}),
 ledger13:JSON.stringify({last:123,heroes:[0,1].map(()=>({loss:[],foes:{},choices:{}}))}),
 achv14:'{"asc5":456}',coach14:'{"on":true,"done":{}}',best20261213:'789',
 autoPace:'1',autoStyle:'2',prefs:'{"music":41,"fxv":133}'
}
function reset(prefix='nocturne.',data=profile){
 slots.clear()
 fault=Infinity
 if(prefix!=='nocturne.')slots.set('pgo.active',prefix)
 for(const [k,v] of Object.entries(data))slots.set(prefix+k,v)
 slots.set('elsewhere.run','unrelated')
 slots.set('pgo.recovery.123.run','recovery')
}
const packet=s=>s.backup('1.97',20261213)
const replacement=backup({lang:'"en"',asc3:'[1,2]',records:'[{"hero":1}]'})
for(const prefix of ['nocturne.',alt])for(const exportFirst of [true,false]){
 reset(prefix)
 const a=open(local,crypto),s=a.SaveStore
 assert(a.write('best20261214',999))
 const b=open(local,crypto)
 fault=1
 assert.equal(a.write('prefs',{music:87}),false)
 const before=exportFirst?packet(s):null
 assert(b.SaveStore.replace(replacement))
 assert(!slots.has(prefix+'run'))
 const other=new Map(slots)
 const after=packet(s)
 if(before)assert.deepEqual(after,before)
 assert.equal(after.kind,'full')
 assert.deepEqual(s.validate(after),after)
 for(const [k,v] of Object.entries(profile))if(k!=='prefs')assert.equal(after.data[k],v,k)
 assert.equal(after.data.best20261214,'999')
 assert.equal(JSON.parse(after.data.prefs).music,87)
 assert.equal(a.read('asc3')[0],7)
 assert.equal(s.retry(),false)
 assert.equal(s.replace(after),false)
 assert.equal(a.write('run',null),false)
 assert(!('run' in s.snapshot()))
 assert.equal(s.snapshot().records,profile.records)
 assert.deepEqual(slots,other)
 assert.deepEqual(open(local,crypto).SaveStore.snapshot(),replacement.data)
 assert(open(local,crypto).SaveStore.replace(after))
 assert.deepEqual(open(local,crypto).SaveStore.snapshot(),after.data)
 assert.equal(slots.get('elsewhere.run'),'unrelated')
 assert.equal(slots.get('pgo.recovery.123.run'),'recovery')
}
console.log('PASS: tab-local quota backup before/after replacement, cold export, both roots, daily scores, tombstones, round trip')

{
 reset()
 const a=open(local,crypto),s=a.SaveStore,b=open(local,crypto)
 const before=new Map(slots)
 fault=1
 assert.equal(a.write('records',[{hero:1}]),false)
 assert.equal(s.replace(replacement),false)
 assert(s.unsaved)
 assert.deepEqual(slots,before)
 assert(b.write('asc3',[8,5]))
 const changed=new Map(slots)
 // No storage event has fired in this mock. Even a different key must be guarded.
 assert.equal(a.write('run',a.run(0)),false)
 assert.equal(s.retry(),false)
 assert(s.conflict)
 assert.equal(s.snapshot().asc3,profile.asc3)
 assert.equal(s.snapshot().records,'[{"hero":1}]')
 assert.equal(JSON.parse(s.snapshot().run).hero,0)
 assert.deepEqual(slots,changed)
 assert.equal(s.replace(good),false)
 assert.deepEqual(slots,changed)
}
{
 reset()
 const a=open(local,crypto),b=open(local,crypto)
 assert(b.write('best20261214',123))
 const disk=new Map(slots)
 assert.equal(a.SaveStore.replace(good),false)
 assert.deepEqual(slots,disk)
}
{
 reset()
 let blocked=true
 const a=open(new Proxy(local,{get(t,k){
  if(k==='removeItem')return key=>{if(blocked)throw Error('blocked delete');t.removeItem(key)}
  return t[k]
 }}),crypto)
 assert.equal(a.write('run',null),false)
 assert(!('run' in a.SaveStore.snapshot()))
 assert(slots.has('nocturne.run'))
 blocked=false
 assert(a.SaveStore.retry())
 assert(!slots.has('nocturne.run'))
 assert(!('run' in a.SaveStore.snapshot()))
 assert.equal(a.SaveStore.snapshot().asc3,profile.asc3)
}
console.log('PASS: competing writes to the same slot, retry isolation, pending import guard, failed deletion and retry')

{
 reset()
 const s=open(local,crypto).SaveStore,full=packet(s),prior=new Map(slots)
 const truncated=structuredClone(full)
 delete truncated.data.records
 const partial={...full,kind:'partial'}
 delete partial.keys
 const prefsOnly=backup({prefs:'{"music":81}'})
 for(const bad of [truncated,{...full,keys:full.keys.slice(1)},{...full,kind:'other'},
  {...full,keys:full.keys.map(()=>full.keys[0])},{...full,v:1},partial,
  {...partial,kind:'full'},prefsOnly,{...prefsOnly,kind:'partial'},backup({run:'{'})]){
  assert.equal(s.validate(bad),null)
  assert.equal(s.replace(bad),false)
  assert.deepEqual(slots,prior)
 }
 assert.equal(s.inspect(partial).kind,'partial')
 assert.equal(s.inspect(prefsOnly).kind,'settings')
 assert.equal(s.validate(good).kind,'legacy')
 assert(s.restoreSettings(s.inspect(prefsOnly)))
 const restored=open(local,crypto).SaveStore.snapshot()
 assert.equal(JSON.parse(restored.prefs).music,81)
 for(const k of Object.keys(profile))if(k!=='prefs')assert.equal(restored[k],profile[k])
}
{
 reset('nocturne.',{lang:'"ko"',records:'[]'})
 const s=open(local,crypto).SaveStore
 assert.equal(packet(s).kind,'full') // A complete save need not have a run.
 assert(s.validate(packet(s)))
}
for(const broken of ['scan','corrupt','denied']){
 reset()
 if(broken==='corrupt')slots.set('nocturne.records','{')
 const storage=new Proxy(local,{get(target,key){
  if((broken==='scan'&&key==='key')||broken==='denied')throw Error('unreadable')
  return target[key]
 }})
 const a=open(storage,crypto),s=a.SaveStore
 a.read('asc3')
 fault=1
 assert.equal(a.write('prefs',{music:92}),false)
 fault=Infinity
 const data=packet(s)
 assert.equal(data.kind,'partial')
 assert.equal(s.inspect(data).kind,'partial')
 assert.equal(JSON.parse(data.data.prefs).music,92)
 if(broken!=='denied')assert.equal(data.data.asc3,'[7,4]')
 assert.throws(()=>s.snapshot(),/partial/)
 const other=open(local,crypto).SaveStore,prior=new Map(slots)
 assert.equal(other.validate(data),null)
 assert.equal(other.replace(data),false)
 assert.equal(other.restoreSettings(data),false)
 assert.deepEqual(slots,prior)
}
console.log('PASS: manifest mismatch, legacy settings only, sparse saves, failed scan, corrupt data and denied storage')

for(const interference of ['import','write','observer']){
 reset('nocturne.',interference==='observer'?{}:profile)
 const b=open(local,crypto)
 let once=false
 const storage=new Proxy(local,{get(target,key){
  if(key!=='setItem')return target[key]
  return (k,v)=>{
   target.setItem(k,v)
   if(!once&&k.endsWith('.run')){
    once=true
    if(interference==='import')assert(b.SaveStore.replace(replacement))
    if(interference==='write')assert(b.write('asc3',[9,9]))
    if(interference==='observer'){
     const observer=open(local,crypto)
     assert.deepEqual(observer.SaveStore.snapshot(),{})
     assert(!slots.has('pgo.active'))
    }
   }
  }
 }})
 const a=open(storage,crypto)
 assert.equal(a.SaveStore.replace(good),interference==='observer')
 assert(once)
 const root=slots.get('pgo.active')??'nocturne.'
 assert(![...slots.keys()].some(k=>k.endsWith('.staging')))
 for(const k of slots.keys())if(/^pgo\.[a-f0-9]{32}\./.test(k))assert(k.startsWith(root))
 const after=open(local,crypto).SaveStore.snapshot()
 if(interference==='write'){
  assert.equal(after.asc3,'[9,9]')
  assert.equal(after.records,profile.records)
 }else assert.deepEqual(after,interference==='observer'?good.data:replacement.data)
}
console.log('PASS: competing import, competing progress update and observer during staging')

// Quota can block pointer repair before even the first normal read.
{
 reset(alt)
 slots.delete('pgo.active')
 fault=1
 const a=open(local,crypto),s=a.SaveStore
 assert.equal(s.repaired,false)
 assert.equal(a.read('asc3')[0],7)
 fault=1
 assert.equal(a.write('prefs',{music:71}),false)
 assert.equal(packet(s).kind,'full')
 assert.equal(packet(s).data.records,profile.records)
 assert.equal(packet(s).data.run,profile.run)
 assert(s.retry())
 assert.equal(slots.get('pgo.active'),alt)
 assert.equal(open(local,crypto).read('prefs').music,71)
}
// Check the staged inventory again before publication, even when individual
// writes verified. No silent pointer failure may leave a recovery candidate.
for(const failure of ['dropped key','ignored pointer']){
 reset()
 const prior=new Map(slots)
 const storage=new Proxy(local,{get(target,key){
  if(key!=='setItem')return target[key]
  return (k,v)=>{
   if(failure==='ignored pointer'&&k==='pgo.active')return
   target.setItem(k,v)
   if(failure==='dropped key'&&k.endsWith('.run'))slots.delete(k.slice(0,-3)+'lang')
  }
 }})
 assert.equal(open(storage,crypto).SaveStore.replace(good),false)
 assert.deepEqual(slots,prior)
}
console.log('PASS: quota during pointer repair, missing staged entry and ignored pointer rollback')
