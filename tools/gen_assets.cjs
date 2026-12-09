// 그래픽 소스 목록(dist/assets.html)을 만든다: 어떤 그림 파일이 게임의 어디에 쓰이는지 한 화면에 보인다.
// 사용: node tools/gen_assets.cjs [출력 파일] [그림 폴더 주소]
//   기본은 저장소 맨 위의 assets.html(그림 주소 dist/art/)이다. 게임(dist)에는 넣지 않으므로 깃허브 페이지에 올라가지 않는다.
//   게임 코드를 그대로 읽어 계산하므로, 적·카드·유물을 바꾼 뒤 다시 실행한다.
const fs=require('node:fs'),path=require('node:path')
const dist=path.resolve(__dirname,'../dist')
const OUT=path.resolve(process.argv[2]||path.resolve(__dirname,'../assets.html')),ART=process.argv[3]||'dist/art/'
const files=['data','engine','ui'].map(f=>fs.readFileSync(dist+'/'+f+'.js','utf8'))
files[2]=files[2].split("document.addEventListener('input'")[0]
const mocks="const read=(k,d)=>d,$=()=>({}),matchMedia=()=>({matches:false}),prefs={};"
const collect=function(){
 const out={chapters:[],cards:[],relics:[],events:[],heroes:HERO.map(h=>h.short)}
 const art=n=>CAST_ART[n]
 for(let c=0;c<LAST;c++){
  const kit=ARCS[c].kit
  out.chapters.push({title:(c+1)+'장 '+actTitle(c),orig:ACTS[c][0],
   boss:[[ACTS[c][2],BOSS_BATTLE_ART[kit]]].concat(c===0?[['마담 레드(1장 보스의 짝)',CAST_ART['마담 레드']]]:[]),
   elites:[0,1,2].flatMap(k=>ELITE_POOL[c*3+k].flatMap((n,j)=>[[n+(ELITE_POOL[c*3+k].length>1?' (강적 자리 '+(k+1)+')':''),art(n)||rosterArt('elite',c*3+k)]].concat(ELITE_PAIR[n]?[[ELITE_PAIR[n]+'('+n+'와 한 조)',art(ELITE_PAIR[n])]]:[]))),
   foes:ARCS[c].foes.map(([n,i])=>[n,art(n)||rosterArt('foe',c*10+i)])})
 }
 for(let id=0;id<CARD.length;id++){const d=spec({id}),[sheet,tile]=illustration({id});out.cards.push([d.name,d.hero,sheet,tile,sheet==='hex'?4:id>=68?8:4])}
 for(let i=0;i<relics.length;i++){const k=relicArt[i]??i;out.relics.push([relics[i][0],'folio'+(5+Math.floor(k/64)),k%64])}
 const all=EVENTS.concat(typeof CAST_EVENTS!=='undefined'?[]:[])
 for(let i=0;i<EVENTS.length;i++){const cast=i>=castStart;out.events.push([EVENTS[i][0],cast?'cast':'cards',i>=sideStart?sideArt[i-sideStart]:cast?i-castStart:[15,2,11,7,13,4,12,1,5][i%9]])}
 out.fit=SPRITE_FIT;out.castSet=[...CAST_BATTLE_ART]
 return out
}
let D
Function('emit',mocks+files.join('\n')+';emit(('+collect.toString()+')())')(d=>D=d)
const artDir=dist+'/art',all=fs.readdirSync(artDir).filter(f=>/\.(webp|png|jpg|svg)$/.test(f)).map(f=>f.replace(/\.\w+$/,''))
const used=new Map()
const use=(file,where)=>{if(!file)return;if(!used.has(file))used.set(file,[]);used.get(file).push(where)}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const fig=(file,label,note='')=>`<figure class="a" data-q="${esc((file+' '+label+' '+note).toLowerCase())}"><div class="pic"><img loading="lazy" src="${ART}${file}.webp" alt=""></div><figcaption><b>${esc(label)}</b><code>art/${file}.webp</code>${note?`<small>${esc(note)}</small>`:''}</figcaption></figure>`
const tile=(sheet,grid,t,label)=>`<figure class="a t" data-q="${esc((sheet+' '+label).toLowerCase())}"><div class="pic"><i style="background-image:url(${ART}${sheet}.webp);background-size:${grid*100}% ${grid*100}%;background-position:${(t%grid)*100/(grid-1)}% ${Math.floor(t/grid)*100/(grid-1)}%"></i></div><figcaption><b>${esc(label)}</b><code>${sheet}.webp · ${Math.floor(t/grid)+1}행 ${t%grid+1}열</code></figcaption></figure>`
let h=''
const sec=(title,desc,body)=>{h+=`<section><h2>${esc(title)}</h2>${desc?`<p>${desc}</p>`:''}<div class="grid">${body}</div></section>`}
// 1) 전투: 주인공
sec('전투 · 주인공','전투 화면 왼쪽에 서는 그림입니다. 600×760 공용 판(바닥과 축척이 같은 판)입니다.',[['player-ciel',D.heroes[0]+' · 기본 옷'],['player-ciel-campania',D.heroes[0]+' · 5장'],['player-ciel-school',D.heroes[0]+' · 6장 교복'],['player-sebastian',D.heroes[1]+' · 기본 옷'],['player-sebastian-school',D.heroes[1]+' · 6장']].map(([f,l])=>{use(f,'전투 주인공');return fig(f,l)}).join(''))
// 2) 장별
D.chapters.forEach(c=>{
 const size=f=>D.castSet.includes(f)?'인물 판 600×760':'일반 그림 · 몸 높이 '+(D.fit[f]??1)
 sec('전투 · '+c.title,'원작 편: '+esc(c.orig)+'. 보스 → 강적 3 → 일반 적 10 순서입니다.',
  c.boss.map(([n,f])=>{use(f,c.title+' 보스');return fig(f,'보스 · '+n,size(f))}).join('')+
  c.elites.map(([n,f])=>{use(f,c.title+' 강적');return fig(f,'강적 · '+n,size(f))}).join('')+
  c.foes.map(([n,f])=>{use(f,c.title+' 일반 적');return fig(f,n,size(f))}).join(''))
})
use('summon-shadow','소환수');use('summon-acrobat','소환수');use('foe-bizarre-student','소환수')
sec('전투 · 소환수','3장부터 "소환" 성향의 적이 부르는 그림자 하수인입니다.',fig('summon-shadow','그림자 하수인','일반 그림 · 몸 높이 '+(D.fit['summon-shadow']??1)))
// 3) 배경·화면
const scenes=[['title','타이틀·승리·패배 화면 배경'],['whitechapel','배경 · 1장, 7장'],['expo','배경 · 2장, 3장, 5장'],['hall','배경 · 4장, 6장, 8장, 주인공 선택 화면(기본 배경)'],['h0','시엘 초상 · 주인공 선택, 이야기 화면'],['h1','세바스찬 초상 · 주인공 선택, 이야기 화면'],['e2','브라우저 탭 아이콘(파비콘)'],['ui-damask','UI 무늬(다마스크) · 판 배경'],['ui-divider','UI 구분 장식 · 제목 아래'],['ui-plate','UI 금속판 · 큰 버튼 바탕'],['ui-frame','UI 액자 테두리']]
sec('배경과 화면 그림','',scenes.map(([f,l])=>{use(f,l);return all.includes(f)?fig(f,l):''}).join(''))
// 4) 사건
use('cast','사건 인물 초상 시트');use('cards','사건·방 그림 시트')
sec('사건 그림','사건 화면 위쪽의 그림입니다. 인물 사건은 cast.webp(4×4), 그 밖의 사건은 cards.webp(4×4)의 한 칸을 씁니다. cast.webp 4행 2열(시엘)은 전투의 "시엘의 명령" 말풍선 얼굴로도 씁니다. cards.webp는 휴식(1행 1열 등)·상점·보물 화면에도 씁니다.',fig('cast','인물 초상 시트(4×4)')+fig('cards','사건·방 그림 시트(4×4)')+D.events.map(([n,s,t])=>tile(s,4,t,n)).join(''))
// 5) 카드
const sheets=[...new Set(D.cards.map(c=>c[2]))]
sheets.forEach(s=>use(s,'카드 그림 시트'))
sec('카드 그림 시트','카드 앞면의 그림은 아래 시트의 한 칸입니다. cielA·cielB·sebA·sebB·cards는 4×4, folio0~4는 8×8입니다.',sheets.map(s=>fig(s,'카드 시트 '+s,D.cards.filter(c=>c[2]===s).length+'장')).join(''))
sec('카드별 그림','',D.cards.map(([n,hero,s,t,g])=>tile(s,g,t,n+(hero===2?' (공용)':hero===0?' (시엘)':hero===1?' (세바스찬)':''))).join(''))
// 6) 유물
const rs=[...new Set(D.relics.map(r=>r[1]))];rs.forEach(s=>use(s,'유물 아이콘 시트'))
sec('유물 아이콘','유물 아이콘은 folio5~7(8×8)의 한 칸입니다.',rs.map(s=>fig(s,'유물 시트 '+s)).join('')+D.relics.map(([n,s,t])=>tile(s,8,t,n)).join(''))
// 7) 그 밖의 참조와 쓰지 않는 파일
const text=['ui.js','style.css','effects.js','index.html','engine.js','data.js'].map(f=>fs.readFileSync(dist+'/'+f,'utf8')).join('\n')
const rest=all.filter(f=>!used.has(f)),direct=rest.filter(f=>text.includes('art/'+f+'.')),unused=rest.filter(f=>!direct.includes(f))
if(direct.length)sec('그 밖에 코드가 직접 부르는 그림','',direct.map(f=>fig(f,f)).join(''))
if(unused.length)sec('지금 쓰이지 않는 그림','게임 화면 어디에도 나오지 않습니다. 예전 가안 그림이거나 아직 연결하지 않은 그림입니다.',unused.map(f=>fig(f,f,f==='cast-snake'||f==='cast-sieglinde'?'아군 쪽 인물이라 아직 연결하지 않음':'')).join(''))
const page=`<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>그래픽 소스 목록 · 팬텀하이브: 그랜드 오더</title>
<style>
:root{color-scheme:dark}*{box-sizing:border-box}
body{margin:0;background:#12162b;color:#ece6d6;font:15px/1.5 'Pretendard Variable',Pretendard,-apple-system,'Apple SD Gothic Neo','Malgun Gothic',sans-serif}
header{position:sticky;top:0;z-index:5;display:flex;flex-wrap:wrap;gap:10px 18px;align-items:center;padding:12px 20px;background:#12162bf2;border-bottom:1px solid #e6cb9155;backdrop-filter:blur(8px)}
header h1{margin:0;font-size:18px;color:#fbefd3}header span{font-size:13px;opacity:.75}
header input{flex:1;min-width:200px;max-width:420px;padding:8px 12px;border-radius:8px;border:1px solid #e6cb9166;background:#0b0f22;color:inherit;font:inherit}
nav{display:flex;flex-wrap:wrap;gap:6px;padding:10px 20px}nav a{font-size:13px;color:#e6cb91;text-decoration:none;padding:3px 10px;border:1px solid #e6cb9144;border-radius:999px}nav a:hover{background:#e6cb9122}
section{padding:8px 20px 24px}h2{margin:18px 0 4px;font-size:18px;color:#fbefd3;scroll-margin-top:70px}section>p{margin:0 0 12px;font-size:13px;opacity:.8;max-width:920px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px}
.a{margin:0;border:1px solid #e6cb9133;border-radius:8px;background:#1a2040;overflow:hidden}
.pic{height:170px;display:grid;place-items:center;background:conic-gradient(#2a3058 25%,#232849 0 50%,#2a3058 0 75%,#232849 0) 0 0/20px 20px}
.pic img{max-width:100%;max-height:170px;object-fit:contain}
.a.t .pic{height:120px}.a.t .pic i{display:block;height:104px;aspect-ratio:1;background-repeat:no-repeat;border-radius:4px}
figcaption{padding:8px 10px;display:grid;gap:2px}figcaption b{font-size:13px;word-break:keep-all}
code{font:12px/1.4 ui-monospace,Menlo,Consolas,monospace;color:#9cc4ff;word-break:break-all;cursor:pointer}code:hover{text-decoration:underline}
small{font-size:11px;opacity:.7}.hide{display:none}
#tip{position:fixed;left:50%;bottom:20px;translate:-50% 0;background:#e6cb91;color:#141a33;padding:6px 14px;border-radius:999px;font-size:13px;opacity:0;transition:opacity .2s;pointer-events:none}#tip.on{opacity:1}
</style></head><body>
<header><h1>그래픽 소스 목록</h1><span>그림 ${all.length}개 · 사용 ${all.length-unused.length}개 · 미사용 ${unused.length}개 · 파일 이름을 누르면 복사됩니다</span><input id="q" type="search" placeholder="이름이나 파일 이름으로 찾기 (예: 그렐, foe-07, folio5)"></header>
<nav id="nav"></nav>${h}<div id="tip">복사했습니다</div>
<script>
const secs=[...document.querySelectorAll('section')];secs.forEach((s,i)=>{s.id='s'+i;const a=document.createElement('a');a.href='#s'+i;a.textContent=s.querySelector('h2').textContent;nav.append(a)})
q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();for(const f of document.querySelectorAll('.a'))f.classList.toggle('hide',!!v&&!f.dataset.q.includes(v));for(const s of secs)s.classList.toggle('hide',!!v&&!s.querySelector('.a:not(.hide)'))})
document.addEventListener('click',e=>{const c=e.target.closest('code');if(!c)return;try{navigator.clipboard.writeText(c.textContent)}catch{};tip.classList.add('on');setTimeout(()=>tip.classList.remove('on'),900)})
</script></body></html>`
fs.writeFileSync(OUT,page)
console.log('assets.html',(page.length/1024|0)+'KB','그림',all.length,'사용',all.length-unused.length,'미사용',unused.length,'직접 참조',direct.join(','))
console.log('미사용:',unused.join(' '))
