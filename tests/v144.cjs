// 14.4 회귀 검사 — 품위·가호, 적 성향(소환·분열·오염), 휴식처 유물, 시드 입력, 커스텀 모드, 업적, 통계 화면
const fs=require('node:fs'),assert=require('node:assert/strict')
const dir=__dirname+'/../dist/'
const files=['data','engine','strategy','ui'].map(f=>fs.readFileSync(dir+f+'.js','utf8').split("document.addEventListener('input'")[0])
const mocks=`const store={},read=(k,d)=>store[k]??d,write=(k,d)=>{store[k]=JSON.parse(JSON.stringify(d));return true},$=()=>null,$$=()=>[],matchMedia=()=>({matches:false}),prefs={},document={hidden:false,querySelector:()=>null,createElement:()=>({})},setTimeout=()=>0,clearTimeout=()=>{},sound=()=>{},sendCard=()=>{},flourish=()=>{},talk=()=>{},toast=()=>{},animate=()=>{};`
function test(){
 render=()=>{};changeScene=s=>{G.screen=s};dialog=()=>{};closeModal=()=>{}
 // 가호: 약화·취약·기절을 한 번씩 막는다
 newRun(0,0,1441);G.floor=3;beginFight('fight');const e=G.b.foes[0];e.ward=1;e.weak=0
 assert(warded(e,'weak'));assert.equal(e.ward,0);assert(!warded(e,'weak'));assert(!warded({ward:3},'bleed'))
 G.b.ward=1;G.b.weak=0;debuffPlayer('weak',2);assert.equal(G.b.weak,0);assert.equal(G.b.ward,0);debuffPlayer('vul',2);assert.equal(G.b.vul,2)
 // 2막부터 강적·보스는 가호 1, 1막은 없음
 newRun(0,0,1442);G.act=2;G.floor=4;beginFight('elite');assert.equal(G.b.foes[0].ward,1)
 newRun(0,0,1442);G.act=0;G.floor=4;beginFight('elite');assert(!(G.b.foes[0].ward>0))
 // 물약 27·28
 newRun(0,0,1443);beginFight('fight');G.potions=[27,28];usePotion(0);assert.equal(G.b.ward,2);usePotion(0);assert.equal(G.b.dex,2)
 // 성향: 2막 일반 전투에 일정 비율로 붙고 1막에는 없다
 let traits={},seen=0
 for(let s=1;s<=400;s++){newRun(s%2,0,s*313);G.act=2;G.floor=3;beginFight('fight');for(const f of G.b.foes){seen++;if(f.trait)traits[f.trait]=(traits[f.trait]||0)+1}}
 const rate=Object.values(traits).reduce((a,b)=>a+b,0)/seen;assert(rate>.12&&rate<.32,'trait rate '+rate);for(const k of ['summon','split','pollute'])assert(traits[k]>10,k)
 for(let s=1;s<=100;s++){newRun(0,0,s*17);G.act=0;G.floor=3;beginFight('fight');assert(G.b.foes.every(f=>!f.trait))}
 // 분열: 절반 아래로 내려가면 남은 체력을 나눈 분신
 newRun(0,0,1444);G.act=2;G.floor=3;beginFight('fight');G.b.foes.splice(1);const s0=G.b.foes[0];s0.trait='split';s0.block=0;s0.ward=0;const n0=G.b.foes.length
 hurt(s0,Math.ceil(s0.max*.6),true);assert.equal(G.b.foes.length,n0+1);const twin=G.b.foes.at(-1);assert(twin.minion&&twin.name.endsWith('의 분신')&&twin.hp>0&&!twin.trait);assert.equal(twin.idx,G.b.foes.length-1)
 hurt(s0,1,true);assert.equal(G.b.foes.length,n0+1,'한 번만 분열')
 // 소환: 하수인은 네 명을 넘지 않는다
 newRun(0,0,1445);G.act=2;G.floor=3;beginFight('fight');for(let k=0;k<6;k++)spawn(G.b.foes[0],'그림자 하수인',10);assert(alive().length>=4)
 // 오염 실제 전투: 얽힌 실이 섞인다
 let polluted=false
 for(let s=1;s<=40&&!polluted;s++){newRun(0,0,s*991);G.act=2;G.floor=3;beginFight('fight');G.b.foes.forEach(f=>f.trait='pollute');G.hp=G.max=999;for(let t=0;t<4&&G.screen==='combat';t++){endTurn();if(G.b.draw.concat(G.b.discard,G.b.hand).some(c=>c.id===THREAD))polluted=true}}
 assert(polluted,'pollute adds thread')
 // 휴식처 유물: 일반 유물 주머니에 들어가고 휴식처 선택지가 생긴다
 assert.deepEqual(restRelics,[BR+13,BR+14,BR+15]);for(const r of restRelics)assert(relics[r]&&relics[r][1].length>8)
 newRun(0,0,1446);G.relics.push(BR+13,BR+14,BR+15);G.screen='rest';view='game'
 const html=room();assert(html.includes('파헤치기')&&html.includes('단련')&&html.includes('참회'))
 const nr=G.relics.length;act('dig');assert.equal(G.relics.length,nr+1);assert.equal(G.screen,'map')
 G.screen='rest';act('drill');assert.equal(G.drill,1);beginFight('fight');assert.equal(G.b.strength,1)
 G.screen='rest';const nd=G.deck.length;act('repent');assert.equal(G.screen,'remove');details=0;act('confirmModify');assert.equal(G.deck.length,nd-1);assert.equal(G.screen,'map')
 // 시드: 문자 시드는 항상 같은 수, 같은 시드는 같은 지도
 assert.equal(seedValue('7K3Q9'),parseInt('7K3Q9',36));assert.equal(seedValue('블랙 서약'),seedValue('블랙 서약'));assert.notEqual(seedValue('A서약'),seedValue('B서약'));assert.equal(seedValue('  '),null)
 assert.equal(seedValue(seedCode(123456789)),123456789)
 const mapOf=()=>JSON.stringify(G.map.map(r=>r.map(n=>n.type)))
 view='choose';customSeed='NOCT';customMods=[];hero=0;difficulty=0;asc=0;dailyDay=0;act('begin');const m1=mapOf();assert(G.seeded);assert.equal(G.origin,seedValue('NOCT'))
 view='choose';act('begin');assert.equal(mapOf(),m1)
 customSeed='';view='choose';act('begin');assert(!G.seeded)
 // 커스텀 모드
 view='choose';customMods=['rich','glass','polished','cursed','hunt'];act('begin')
 assert.deepEqual(G.custom,customMods);assert(G.money>=399-30);assert.equal(G.max,Math.ceil(HERO[0].hp/2));assert.equal(G.deck.filter(c=>c.id===DEBT).length,3);assert(G.deck.filter(c=>c.id!==DEBT).every(c=>c.up))
 assert(G.map.flat().filter(n=>n.type==='elite').every(n=>n.blaze))
 G.floor=3;beginFight('fight');assert.equal(G.b.strength,2)
 view='choose';customMods=['chaos'];act('begin');assert.equal(G.deck.length,10)
 view='choose';customMods=['reso'];act('begin');assert.deepEqual(resoNeed(),[3,6]);customMods=[]
 // 업적·제외 규칙
 assert(ACHV.length>=15);for(const [, ,,req] of MODS)assert(!req||ACHV.some(a=>a[0]===req))
 for(const k in achv)delete achv[k]
 view='choose';customMods=['rich'];act('begin');G.screen='victory';checkAchv();assert(!achv.firstWin,'커스텀 승리는 업적 제외')
 customMods=[];customSeed='';view='choose';act('begin');G.money=600;checkAchv();assert(achv.rich);G.screen='victory';G.assisted=false;checkAchv();assert(achv.firstWin&&achv.winCiel)
 assert(achvPage().includes('첫 계약 이행'));assert(customPage().includes('유리 대포'))
 // 새 말 풀이
 for(const t of ['품위','가호','소환','분열','오염','시드','업적','커스텀 모드'])assert(TERMS[t],t)
 // 통계 화면
 let shown='';dialog=(k,t,h)=>{shown=h};reportPage();assert(shown.includes('statcard')&&shown.includes('statbar'))
 // 오토가 휴식처 유물을 쓴다
 newRun(0,0,1447);G.relics.push(BR+13);G.hp=G.max;G.screen='rest';assert.deepEqual(nextAuto(0),['dig'])
 // 15.0 — 문장형 카드 설명, 감성 문구 정리, 처음 보는 말은 눌러야 넘어감
 for(let i=0;i<CARD.length;i++)for(const up of [false,true]){const t=desc(newCard(i,up));assert(!t.includes('#')&&!t.includes('undefined'),CARD[i].name);assert(/[.]$/.test(t),CARD[i].name)}
 for(const c of CARD)for(const [k] of c.fx)assert(PLAIN_LONG[k],k)
 assert(desc(newCard(CARD.findIndex(c=>c.fx.some(f=>f[0]==='predict')))).match(/\d+/g).length>=2)
 assert(!/“/.test(title()))
 newRun(0,0,9);G.screen='defeat';view='game';assert(!room().includes('안개에 잠겼다'))
 // 15.0.2 — 설명 말투는 합쇼체(~습니다, ~십시오). 인물 대사(data.js 이야기·사건 따옴표)는 예외.
 for(const [, ,t] of ACHV)assert(/니다$/.test(t),t)
 for(const h of HERO)assert(!/세요/.test(h.bio),h.bio)
 // 16.3 — 원작 등장 시점: 윌리엄·소마·아그니·사신 그렐은 2막부터, 스네이크는 5막부터, 마담 레드는 1막에서만
 const seenAt={}
 const acc=accessible;accessible=()=>true
 for(let a=0;a<LAST;a++)for(let r=0;r<160;r++){newRun(r%2,0,9000+a*1000+r);G.act=a;makeMap();const x=G.map[2].findIndex(Boolean);G.map[2][x].type='event';G.screen='map';enterNode(2,x);if(G.screen==='event'){(seenAt[G.event]??=new Set).add(a)}}
 accessible=acc
 for(const [i,[lo,hi]] of Object.entries(EVENT_ACTS))for(const a of seenAt[i]||[])assert(a>=lo&&a<=hi,EVENTS[i][0]+' '+a)
 for(const i of [65,63,62])assert(!(seenAt[i]||new Set).has(0),EVENTS[i][0])
 assert(!(seenAt[63]||new Set).has(3));assert(seenAt[63]?.size,'snake appears later')
 G.act=1;G.follow=82;assert(!eventOpen(82))
 console.log('PASS: ward/dex, traits summon·split·pollute, rest relics, seed input, custom mode ×7, achievements, stats page')
}
Function('assert',mocks+files.join('\n')+';('+test.toString()+')()')(assert)
{const uiSrc=require('fs').readFileSync(dir+'ui.js','utf8');assert(!/[가-힣](세요|어요|아요|까요)(?=[.!?'"`<)\s·,])/.test(uiSrc.replace(/“[^”]*”/g,'')),'ui 해요체');console.log('PASS: 설명 말투 합쇼체')}
