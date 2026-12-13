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
// Fail each staged write and the actual commit independently.
for(let i=1;i<=4;i++){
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
