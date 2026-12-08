// 13.2 승천 진단 — 영웅별·막별 패배 원인과 자동 전략 편향을 분리해 기록한다.
// 사용 예)
//   node tests/asc-diag.cjs                         기본: 승천 10~16, 시드 묶음 3개, 120판, 13.1·13.2 전략 비교
//   ASC=15 SEEDS=92000,310000,520000,730000 N=200 POLICY=legacy,current,combat,reward node tests/asc-diag.cjs
//   DIFF=0 ASC=0,20 node tests/asc-diag.cjs        일반 난이도·승천 20 부작용 비교
//   HERORELICS=0 ...                                 주인공 전용 보스 유물 제외 대조군
// 출력은 한 줄에 한 칸(영웅×승천×시드 묶음×전략)인 JSONL이며 마지막 줄에 묶음 요약이 붙는다.
// 주의: 자동 전략의 승률이다. 실제 사람의 승률로 해석하지 않는다.
const fs=require('node:fs'),path=require('node:path')
const code=['data','engine','strategy'].map(n=>fs.readFileSync(path.resolve(__dirname,'../dist/'+n+'.js'),'utf8')).join('\n')
const env=process.env
const opt={
 asc:(env.ASC||'10,11,12,13,14,15,16').split(',').map(Number),
 seeds:(env.SEEDS||'92000,310000,520000').split(',').map(Number),
 n:Number(env.N||120),
 policies:(env.POLICY||'legacy,current').split(','),
 diff:Number(env.DIFF||0),
 heroes:(env.HEROES||'0,1').split(',').map(Number),
 heroRelics:env.HERORELICS!=='0'
}
function harness(opt,print){
// HERORELICS=0: 13.2 주인공 전용 보스 유물을 보스 보상에서 제외한 대조군
if(!opt.heroRelics)heroBossRelics.forEach(list=>list.length=0)
// ---------- 원본 함수 보관 ----------
const base={selectMove,scoreCard}
let sim=0,run=null,fight=null
const wrap=(fn,before,after)=>function(...a){if(!sim&&before)before(...a);const r=fn.apply(this,a);if(!sim&&after)after(r,...a);return r}
// 전투 시작: 직전 전투를 닫고 새 기록을 연다.
beginFight=wrap(beginFight,null,(_,kind)=>{
 fight={act:G.act,kind,boss:G.b.boss,rule:G.b.foes[0].rule??null,startHp:G.hp,max:G.max,dmg:0,turns:0,waste:0,clueEnd:0,clueCap:0,trials:0,trialsMet:0,fulfilled:false,potions:0}
 run.fights.push(fight)
})
endTurn=wrap(endTurn,()=>{
 if(G.screen!=='combat'||!fight)return
 const b=G.b
 fight.turns++;fight.waste+=b.energy;fight.clueEnd+=b.clue;if(b.clue>=9)fight.clueCap++
 for(const e of alive()){const t=challenge(e);if(t){fight.trials++;if(t.met)fight.trialsMet++}}
},()=>{if(fight&&G.b)fight.fulfilled=fight.fulfilled||!!G.b.fulfilled})
loseHp=wrap(loseHp,n=>{if(fight&&G.screen==='combat')fight.dmg+=Math.min(n,G.hp)})
usePotion=wrap(usePotion,()=>{if(fight)fight.potions++})
selectMove=function(style){sim++;try{return policy.select(style)}finally{sim--}}
scoreCard=function(c){return policy.score(c)}
// ---------- 전략 변형 ----------
// legacy: 13.1 오토(12개 효과 키만 평가, 예고 피해 변화 미반영). current: 13.2 오토.
// combat/reward: 전투 판단과 보상 평가 중 하나만 13.2로 바꾼 대조군. 게임 규칙은 바꾸지 않는다.
const policies={legacy:{select:legacySelectMove,score:legacyScoreCard},current:{select:base.selectMove,score:base.scoreCard},
 combat:{select:base.selectMove,score:legacyScoreCard},reward:{select:legacySelectMove,score:base.scoreCard}}
policies.base=policies.legacy;policies.aware=policies.current
let policy=policies.current
// ---------- 실행 ----------
const wilson=(w,n)=>{if(!n)return [0,0];const z=1.96,p=w/n,d=1+z*z/n,c=p+z*z/(2*n),m=z*Math.sqrt(p*(1-p)/n+z*z/(4*n*n));return [+((c-m)/d).toFixed(3),+((c+m)/d).toFixed(3)]}
const out=[]
for(const pol of opt.policies){
 policy=policies[pol];if(!policy)throw Error('알 수 없는 전략 '+pol)
 for(const a of opt.asc)for(const seedBase of opt.seeds)for(const h of opt.heroes){
  const cell={h,hero:HERO[h].short,a,diff:opt.diff,seeds:seedBase,policy:pol,n:opt.n,wins:0,
   deathAct:Array(9).fill(0),deathKind:{fight:0,elite:0,boss:0},deathBoss:{},deathElite:{},
   actDmg:Array.from({length:9},()=>[0,0]),kindDmg:{fight:[0,0],elite:[0,0],boss:[0,0]},bossHpIn:Array.from({length:9},()=>[0,0]),
   waste:0,turns:0,clueEnd:0,clueCap:0,trials:0,trialsMet:0,orderFights:0,orderMet:0,deck:0,potions:0,upgrades:0,steps:0}
  for(let s=1;s<=opt.n;s++){
   run={fights:[]};fight=null
   const r=computeCase(h,opt.diff,((s+seedBase)*199217>>>0)||1,s%4,s%3,s,false,undefined,undefined,undefined,undefined,a)
   cell.wins+=Number(r.win);cell.steps+=r.steps;cell.deck+=G.deck.length;cell.upgrades+=G.deck.filter(c=>c.up).length
   for(const f of run.fights){
    cell.actDmg[f.act][0]+=f.dmg;cell.actDmg[f.act][1]++
    cell.kindDmg[f.kind][0]+=f.dmg;cell.kindDmg[f.kind][1]++
    if(f.kind==='boss'&&f.act<3){cell.bossHpIn[f.act][0]+=f.startHp/f.max;cell.bossHpIn[f.act][1]++}
    cell.waste+=f.waste;cell.turns+=f.turns;cell.clueEnd+=f.clueEnd;cell.clueCap+=f.clueCap;cell.trials+=f.trials;cell.trialsMet+=f.trialsMet;cell.potions+=f.potions
    if(f.turns){cell.orderFights++;if(f.fulfilled)cell.orderMet++}
   }
   if(!r.win){
    const f=run.fights.at(-1)
    cell.deathAct[G.act]++
    if(f){cell.deathKind[f.kind]++;if(f.kind==='boss')cell.deathBoss[f.boss]=(cell.deathBoss[f.boss]||0)+1;if(f.kind==='elite')cell.deathElite[f.rule]=(cell.deathElite[f.rule]||0)+1}
   }
  }
  const per=(x,n)=>n?+(x/n).toFixed(2):0
  const row={h,hero:cell.hero,a,diff:cell.diff,seeds:seedBase,policy:pol,n:cell.n,wins:cell.wins,rate:per(cell.wins,cell.n),ci:wilson(cell.wins,cell.n),
   deathAct:cell.deathAct,deathKind:cell.deathKind,deathBoss:cell.deathBoss,deathElite:cell.deathElite,
   dmgPerFightByAct:cell.actDmg.slice(0,8).map(([d,n])=>per(d,n)),dmgPerFight:Object.fromEntries(Object.entries(cell.kindDmg).map(([k,[d,n]])=>[k,per(d,n)])),
   bossEntryHp:cell.bossHpIn.map(([x,n])=>per(x,n)),
   bias:{wasteEnergyPerTurn:per(cell.waste,cell.turns),clueLeftPerTurn:per(cell.clueEnd,cell.turns),clueCapTurns:per(cell.clueCap,cell.turns),
    trialMetRate:per(cell.trialsMet,cell.trials),orderRate:per(cell.orderMet,cell.orderFights),deck:per(cell.deck,cell.n),upgrades:per(cell.upgrades,cell.n),potionsPerRun:per(cell.potions,cell.n)},
   steps:per(cell.steps,cell.n)}
  out.push(row);print(row)
 }
}
// 묶음 요약: 승천·전략별로 시드 묶음을 합쳐 격차와 시드 간 일관성을 본다.
const groups={}
for(const r of out){const k=r.policy+'/'+r.a;(groups[k]??={policy:r.policy,a:r.a,ciel:[0,0],seb:[0,0],perSeed:[]});const g=groups[k];g[r.h?'seb':'ciel'][0]+=r.wins;g[r.h?'seb':'ciel'][1]+=r.n}
for(const r of out)if(r.h===1){const c=out.find(x=>x.h===0&&x.a===r.a&&x.seeds===r.seeds&&x.policy===r.policy);if(c)groups[r.policy+'/'+r.a].perSeed.push(+(r.rate-c.rate).toFixed(3))}
for(const g of Object.values(groups)){
 const [cw,cn]=g.ciel,[sw,sn]=g.seb
 print({summary:true,policy:g.policy,a:g.a,ciel:cw+'/'+cn,seb:sw+'/'+sn,cielCI:wilson(cw,cn),sebCI:wilson(sw,sn),gap:+(sw/sn-cw/cn).toFixed(3),gapBySeedSet:g.perSeed,sameSignAllSeeds:g.perSeed.every(x=>x>0)||g.perSeed.every(x=>x<0)})
}
}
Function('require','process','opt','print',code+'\n;('+harness.toString()+')(opt,print)')(require,process,opt,r=>console.log(JSON.stringify(r)))
