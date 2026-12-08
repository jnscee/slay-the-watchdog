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
   if(i<6){hurt(G.b.foes[0],1000,true,true);checkEnd();ok(reward())}
  }
 }
 for(let i=0;i<CARD.length;i++)ok(card(newCard(i)))
 console.log('PASS: hero selection, maps, story, 10 combat renders, rewards, 365 cards')
}
Function('assert',mocks+files.join('\n')+';('+check.toString()+')()')(assert)
