// 14.2 회귀 검사 — 용어 통일, 용어집과 밑줄 설명, 보스별 2단계, 파훼 컷인
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../dist/'
const src=['data','engine','strategy','ui'].map(f=>fs.readFileSync(dir+f+'.js','utf8'))
const files=src.map(s=>s.split("document.addEventListener('input'")[0])
// 금지어: 같은 뜻의 다른 낱말
const all=src.join('\n')
for(const [bad,good] of [['행동 불가','기절'],['물약','소지품'],['공명 연쇄','공명 보너스'],['공략 조건','대응 조건'],['시련','대응 조건']])assert(!all.includes(bad),bad+' → '+good)
assert(!/방어 \d/.test(all),'방어 N → 방어도 N')
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=JSON.parse(JSON.stringify(d));return true},$=()=>({}),$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 render=()=>{}
 assert(Object.keys(TERMS).length>=45)
 for(const k of ['표식','통찰','추격','마성','사용인','공명','파훼','대응 조건','유품','인장','유산'])assert(TERMS[k],k)
 // 밑줄은 버튼과 제목 안에는 넣지 않고, 같은 낱말은 한 번만
 const out=kw('<p>표식 2와 표식 3</p><button>표식 버튼</button><h3>통찰</h3><p>통찰</p>')
 assert.equal((out.match(/class="kw"/g)||[]).length,2);assert(out.includes('<button>표식 버튼</button>'));assert(out.includes('<h3>통찰</h3>'))
 assert(glossaryPage().includes('<dt>파훼</dt>'))
 // 엘리트 규칙 이름이 추격과 겹치지 않는다
 assert(!eliteRules.some(r=>r[0]==='추격'))
 // 보스별 2단계
 assert.equal(phaseMoves.length,10)
 const check=[(e,b)=>e.block>=15&&e.mark===0,(e,b)=>b.discard.filter(c=>c.id===THREAD).length>=2,(e,b)=>b.weak>=2,(e,b,s)=>e.strength===s+2,(e,b)=>e.block>=20,(e,b)=>b.vul>=2,(e,b,s,hp)=>e.hp>hp,(e,b,s)=>e.strength===s+1,(e,b)=>b.draw.some(c=>c.id===THREAD),(e,b,s)=>e.strength===s+3]
 for(let i=0;i<10;i++){newRun(0,0,1000+i);G.boss=i;G.loc='boss';beginFight('boss');const b=G.b,e=b.foes[0];e.mark=3;e.block=0;b.weak=0;b.vul=0;const s=e.strength;e.hp=Math.floor(e.max/2)-5;const hp=e.hp;phaseTwo(e);assert(e.half);assert(check[i](e,b,s,hp),'phase '+i);assert.equal(b.phaseName,phaseMoves[i][0])}
 console.log('PASS: unified terms, '+Object.keys(TERMS).length+' glossary terms, keyword markup, 10 boss phase moves')
}
Function('assert',mocks+files.join('\n')+';DUO_BOSS=false;('+test.toString()+')()')(assert)
const fx=fs.readFileSync(dir+'effects.js','utf8');assert(fx.includes('function breakCut')&&!fx.includes('breakLines')&&!/“/.test(fx))
console.log('PASS: break cut-in')
