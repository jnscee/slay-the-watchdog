const fs=require('node:fs'),path=require('node:path')
const code=['data','engine','strategy'].map(n=>fs.readFileSync(path.resolve(__dirname,'../dist/'+n+'.js'),'utf8')).join('\n')
const play=function(){

const assert=require('node:assert/strict')
const used=new Set(),fights=new Set(),events=new Set(),items=new Set()
const hidden=!!process.env.HIDDEN,stats={offers:{},picks:{},builds:{},elites:{},cards:{},bosses:{},relics:{},paths:{},deaths:{},hidden:0,clear:0}
function tally(obj,id,win){let a=obj[id]??=[0,0];a[0]++;if(win)a[1]++}
const count=Number(process.argv[2]||120),offset=Number(process.argv[3]||0)
for(let h=0;h<2;h++)for(let diff of [-1,0,1]){
 let wins=0,avg=0,deaths={},n=count,styles=[0,0,0],loss=[0,0,0,0]
 for(let seed=1;seed<=n;seed++){
  const style=seed%3,{chosenCards}=computeCase(h,diff,((offset+seed)*199217>>>0)||1,seed%4,style,seed,hidden,stats,used,fights,events)
  const win=finished()
  if(!win&&G.loc==='elite')tally(stats.elites,G.b.foes[0].rule,false)
  for(let id of chosenCards)tally(stats.picks,id,win)
  const freq={}
  for(let c of G.deck){const tag=spec(c).path;if(tag&&tag!=='공용')freq[tag]=(freq[tag]||0)+1}
  const top=Object.entries(freq).sort((a,b)=>b[1]-a[1])[0]
  tally(stats.builds,[h,diff,top&&top[1]>=3?top[0]:'혼합'].join('/'),win)
  if(G.hidden){stats.hidden++;if(win)stats.clear++}
  if(!win){tally(stats.deaths,G.act+'-'+G.loc,false);if(G.loc==='boss')tally(stats.bosses,G.b.boss,false)}
  else tally(stats.bosses,G.b.boss,true)
  for(let id of new Set(G.deck.map(c=>c.id)))tally(stats.cards,id,win)
  for(let id of G.relics)tally(stats.relics,id,win)
  for(let tag of new Set(G.deck.map(c=>spec(c).path).filter(Boolean)))tally(stats.paths,tag,win)
  G.relics.forEach(r=>items.add(r));if(finished())styles[style]++;else loss[G.act]++;wins+=(finished());avg+=G.steps;if(G.hp<=0)deaths[G.steps]=(deaths[G.steps]||0)+1
 }
 console.log(JSON.stringify({h,diff,wins,n,avg:+(avg/n).toFixed(2),styles,loss}))
}


if(!process.env.STATS&&count>=1200){
 const low=Object.entries(stats.offers).filter(([,n])=>n>=50).map(([i,n])=>[CARD[i].name,n,stats.picks[i]?.[0]||0]).sort((a,b)=>a[2]/a[1]-b[2]/b[1]).slice(0,8)
 const gear=Object.entries(stats.relics).filter(([i,n])=>i>=2&&n[0]>=100).map(([i,[n,w]])=>[relics[i][0],n,w]).sort((a,b)=>a[2]/a[1]-b[2]/b[1])
 console.error(JSON.stringify({builds:stats.builds,leastPicked:low,relicExtremes:gear.slice(0,4).concat(gear.slice(-4)),bosses:stats.bosses,elite:stats.elites}))
}
if(process.env.STATS)require('node:fs').writeFileSync(process.env.STATS,JSON.stringify(stats))
console.log(JSON.stringify({used:used.size,fights:fights.size,events:events.size,relics:items.size,offset}))
}
Function('require','process',code+'\n;('+play.toString()+')()')(require,process)
