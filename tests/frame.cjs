'use strict'
const fs=require('node:fs'),assert=require('node:assert/strict')
const src=fs.readFileSync(__dirname+'/../dist/effects.js','utf8')
const script=src.slice(src.indexOf('let nextFX='),src.indexOf('\nrequestAnimationFrame(paint)'))
// Feed exactly one second of display callbacks to the real canvas scheduler.
const simulate=Function('hz','lowPower',`
 const requestAnimationFrame=()=>{},document={hidden:false},prefs={lowPower}
 const pen=new Proxy({},{get:()=>()=>{}})
 const dot={type:'spark',x:0,y:0,vx:100,vy:0,age:0,dur:2,r:1,col:'#fff'}
 const W=1024,H=768,PART_CAP=420,lite=false
 let parts=[dot],dirty=true,prevTime=1000,aim=null,strain=0,frames=0
 ${script}
 for(let i=1;i<=hz;i++){
  const before=prevTime
  paint(1000+1000*i/hz)
  if(prevTime!==before)frames++
 }
 return {frames,age:dot.age,distance:dot.x}
`)
for(const low of [false,true]){
 const reference=simulate(60,low)
 for(const hz of [60,75,90,120,144,165,240,360,1000]){
  const fx=simulate(hz,low)
  assert.equal(fx.frames,low?30:60,hz+' Hz')
  assert(Math.abs(fx.age-1)<.001)
  assert(Math.abs(fx.distance-reference.distance)<.5)
 }
}
console.log('PASS: FX timing, motion and low power at 60–1000 Hz')
