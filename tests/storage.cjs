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
console.log('PASS: legacy saves, validation, settings, atomic import, rollback, stale tabs, recovery')
