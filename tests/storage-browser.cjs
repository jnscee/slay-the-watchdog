'use strict'
// Optional integration test. Playwright injects only the local dist files.
// Each run uses an isolated, disposable browser context with native storage.
const path=require('node:path'),assert=require('node:assert/strict')
const {chromium}=require('playwright')
const url='http://localhost:44178/'
async function main(){
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||undefined})
 try{
  console.log('Chromium',browser.version())
  const ctx=await browser.newContext({locale:'ko-KR'}),errors=[]
  ctx.on('page',p=>p.on('pageerror',e=>errors.push(e.message)))
  await ctx.route('**/*',r=>{
   const u=new URL(r.request().url()),file=u.pathname.slice(1)||'index.html'
   if(u.origin!==new URL(url).origin||!/^([a-z]+\/)?[a-z]+\.(js|css|html)$/.test(file))return r.abort()
   return r.fulfill({path:path.join(__dirname,'../dist',file)})
  })
  const tab=async()=>{const p=await ctx.newPage();await p.goto(url);return p}
  const encode=d=>'PGO'+d.v+':'+Buffer.from(JSON.stringify(d)).toString('base64')
  const preview=async (p,text)=>p.evaluate(text=>{
   act('saveImport')
   document.querySelector('#importBox').value=text
   act('importCheck')
   return {modal,action:document.querySelector('[data-a="importApply"]')?.textContent}
  },text)
  const apply=async p=>{
   await Promise.all([p.waitForEvent('load',{timeout:8000}),p.locator('[data-a="importApply"]').click()])
  }
  const a=await tab()
  await a.evaluate(()=>{
   newRun(0,0,4242);G.screen='map';enterNode(0,0)
   for(const [k,v] of Object.entries({run:G,lang:'ko',records:[{hero:0,time:123}],asc3:[7,4],
    legacy13:{seals:[12,3],lv:[{},{}],keep:[[],[]],found:[0,0],runs:[2,1]},best20261213:900,
    achv14:{firstWin:123},prefs:{fxv:133}}))localStorage.setItem('nocturne.'+k,JSON.stringify(v))
  })
  await a.reload()
  const b=await tab()
  const quota=await a.evaluate(()=>{
   // Fill the actual Chromium origin quota, then grow an existing setting.
   let n=0
   for(let step=2**23;step>=1;step/=2){
    try{localStorage.setItem('test.fill','x'.repeat(n+step));n+=step}
    catch(e){if(e.name!=='QuotaExceededError')throw e}
   }
   return {fill:n,wrote:write('prefs',{...prefs,music:87}),pending:SaveStore.unsaved}
  })
  console.log('quota',quota)
  assert(quota.fill>0&&!quota.wrote&&quota.pending)
  const exportTab=async p=>p.evaluate(()=>{
   act('saveExport')
   const text=document.querySelector('#exportBox').value
   const d=unpackSave(text)
   closeModal()
   return d
  })
  const before=await exportTab(a)
  console.log('before',Object.keys(before.data).sort(),before.data.asc3,JSON.parse(before.data.prefs).music)
  await a.evaluate(()=>localStorage.removeItem('test.fill'))
  const replacement={app:'phantomhive-go',v:1,date:20261213,build:'1.97',data:{lang:'"ja"',records:'[{"hero":1}]',asc3:'[1,2]'}}
  assert.equal((await preview(b,encode(replacement))).modal,'importConfirm')
  const summary=await b.locator('.dialogcontent').textContent()
  await apply(b)
  await a.waitForFunction(()=>localStorage.getItem('pgo.active')&&!localStorage.getItem('nocturne.records'))
  const after=await exportTab(a)
  console.log('after',Object.keys(after.data).sort(),after.data.asc3,JSON.parse(after.data.prefs).music)
  console.log('accepted by validate',await a.evaluate(d=>!!SaveStore.validate(d),after))
  assert.deepEqual(Object.keys(after.data).sort(),Object.keys(before.data).sort())
  assert.deepEqual(after.data,before.data)
  assert(summary.includes('승천 7 / 4')&&summary.includes('교체하면 사라지는 항목'))
  assert.equal(after.kind,'full')
  assert.equal(after.data.asc3,'[7,4]')
  assert.equal(JSON.parse(after.data.prefs).music,87)
  assert.equal(await a.evaluate(()=>SaveStore.retry()),false)
  assert.equal(await a.evaluate(()=>SaveStore.conflict),true)
  assert.equal(await a.locator('#save-warning [data-a=saveExport]').isVisible(),true)
  assert.equal(await b.evaluate(()=>read('lang')),'ja')
  assert.deepEqual(await b.evaluate(()=>read('asc3')),[1,2])
  await a.close()
  console.log('PASS: native quota failure, UI backup replacement, stale export, retry blocked')
  assert.equal((await preview(b,encode(after))).modal,'importConfirm')
  await apply(b)
  assert.deepEqual(await b.evaluate(()=>SaveStore.snapshot()),after.data)
  const settings={...replacement,data:{prefs:'{"music":9,"fxv":133}'}}
  const check=await preview(b,encode(settings))
  assert.equal(check.action,'설정만 적용')
  await apply(b)
  const restored=await b.evaluate(()=>SaveStore.snapshot())
  assert.equal(JSON.parse(restored.prefs).music,9)
  assert.deepEqual({...restored,prefs:after.data.prefs},after.data)
  console.log('PASS: PGO1 legacy import, PGO2 round trip, settings-only import keeps progress')

  await b.evaluate(()=>act('resume'))
  assert.equal(await b.evaluate(()=>G.screen),'combat')
  const c=await tab()
  assert(await b.evaluate(()=>write('asc3',[8,5])))
  await c.waitForFunction(()=>SaveStore.conflict)
  assert.equal(await c.evaluate(()=>write('asc3',[7,6])),false)
  assert.equal(await c.evaluate(()=>SaveStore.retry()),false)
  assert.equal((await exportTab(c)).data.asc3,'[7,6]')
  const turn=await c.evaluate(()=>{
   act('resume')
   G.b.turn+=2
   save()
   return G.b.turn
  })
  const live=await exportTab(c)
  assert.equal(live.kind,'full')
  assert.equal(JSON.parse(live.data.run).b.turn,turn)
  assert.equal(live.data.records,after.data.records)
  assert.notEqual(await b.evaluate(()=>read('run').b.turn),turn)
  assert.deepEqual(await b.evaluate(()=>read('asc3')),[8,5])
  await c.close()
  console.log('PASS: same-slot conflict, isolated export and live combat turn')

  // Both tabs confirm imports against the same starting slot. The second
  // confirmation must recheck the pointer even without a storage event.
  const d=await tab()
  const left={...replacement,data:{asc3:'[10,1]',lang:'"ko"',records:'[{"hero":0}]'}}
  const right={...replacement,data:{asc3:'[1,10]',lang:'"ko"',records:'[{"hero":1}]'}}
  for(const [page,input] of [[b,left],[d,right]]){
   assert.equal((await preview(page,encode(input))).modal,'importConfirm')
  }
  const wins=await Promise.all([b,d].map(p=>p.evaluate(async()=>{
   await confirmImport(importData)
   return locked
  })))
  assert.equal(wins.filter(Boolean).length,1)
  const winner=wins[0]?left:right
  await b.close()
  await d.close()
  const e=await tab()
  const committed=await e.evaluate(()=>SaveStore.snapshot())
  assert.equal(committed.asc3,winner.data.asc3)
  assert.equal(committed.records,winner.data.records)
  console.log('PASS: simultaneous import confirmations have one winner')

  await e.evaluate(()=>localStorage.setItem(localStorage.getItem('pgo.active')+'records','{'))
  await e.reload()
  const damaged=await e.evaluate(()=>{
   act('saveExport')
   return {heading:document.querySelector('.dialoghead h2').textContent,
    text:document.querySelector('#exportBox').value,marker:localStorage.getItem('pgo.active')}
  })
  assert.equal(damaged.heading,'부분 복구본')
  assert.equal((await preview(e,damaged.text)).modal,'import')
  assert.equal(await e.locator('[data-a=importApply]').count(),0)
  assert.equal(await e.evaluate(()=>localStorage.getItem('pgo.active')),damaged.marker)
  assert.equal(await e.evaluate(()=>localStorage.getItem(localStorage.getItem('pgo.active')+'records')),'{')
  assert.deepEqual(errors,[])
  console.log('PASS: partial export labeled, replacement blocked, damaged original preserved')
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
