const fs=require('node:fs'),assert=require('node:assert/strict')
const code=['data','engine','strategy'].map(f=>fs.readFileSync(__dirname+'/../dist/'+f+'.js','utf8')).join('\n')
function suite(){
 for(const a of [0,5,10,15,20])for(let h=0;h<2;h++){
  let wins=0,total=0,n=120
  for(let s=1;s<=n;s++){
   const r=computeCase(h,0,(s+92000)*199217>>>0,s%4,s%3,s,false,undefined,undefined,undefined,undefined,a)
   assert.equal(G.asc,a);wins+=Number(r.win);total+=r.steps
  }
  console.log(JSON.stringify({h,a,n,wins,avg:+(total/n).toFixed(2)}))
 }
}
Function('assert',code+';('+suite.toString()+')()')(assert)
