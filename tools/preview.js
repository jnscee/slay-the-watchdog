// 장면 미리보기(소유자용 아티팩트에만 넣는다. 게임 dist에는 넣지 않는다): 실제 게임 화면으로 원하는 장면에 바로 들어간다.
// tools/gen_preview.cjs가 dist를 복사하고 index.html 끝에 이 파일을 덧붙인다.
(()=>{
 // 게임의 CSS가 닿지 않도록 그림자 DOM 안에 그린다.
 const css=`:host{position:fixed;left:8px;bottom:4px;z-index:9999;font:13px/1.45 'Pretendard Variable',system-ui,sans-serif;color:#e8e6f0}
 *{box-sizing:border-box}button,select{font:inherit;color:#e8e6f0;background:#1a2150;border:1px solid #5b6499;border-radius:3px;padding:4px 9px;cursor:pointer;margin:0}
 button:hover{border-color:#e6cf9a;color:#e6cf9a}.tg{background:#e6cf9a;color:#0b0f26;font-weight:700;border-color:#e6cf9a}.tg:hover{color:#0b0f26}
 .box{background:#0b0f26f5;border:1px solid #c9a86a;border-radius:4px;padding:10px 12px;margin-bottom:6px;width:min(360px,calc(100vw - 16px));max-height:calc(100dvh - 60px);overflow:auto}
 h5{margin:10px 0 5px;font-size:12px;color:#e6cf9a;font-weight:700}h5:first-child{margin-top:0}.row{display:flex;flex-wrap:wrap;gap:5px;align-items:center}
 .row select{flex:1;min-width:0}p{margin:8px 0 0;font-size:11px;color:#9aa3d0}.on{border-color:#e6cf9a;color:#e6cf9a}.bar{display:flex;gap:5px;flex-wrap:wrap;align-items:center}.bar button{padding:2px 8px;font-size:12px}.bar button:not(.tg){background:#0b0f26e6}`
 const host=document.createElement('div');host.id='pv';document.body.append(host)
 const el=host.attachShadow({mode:'open'})
 let open=true,H=0,C=0
 const ready=()=>{try{coach.on=false}catch{};try{closeModal()}catch{}}
 const run=()=>{ready();newRun(H,0,(Math.random()*4e9)>>>0,0);bless(0);G.preview=true;G.noRetry=true;G.act=C;makeMap();G.floor=-1;G.max=G.hp=300;view='game';selected=-1}
 const show=()=>{open=false;render();draw()}
 const fight=kind=>{G.loc=kind;beginFight(kind);G.screen='combat';startEntry();show();setTimeout(()=>{try{foeLines(0)}catch{}},400)}
 const scenes={
  story(){run();G.screen='story';G.line=0;show()},
  map(){run();G.screen='map';show()},
  fight(){run();G.visitedFights=[0,1,2];fight('fight')},
  elite(name){run();for(let i=0;i<60;i++){G.loc='elite';beginFight('elite');if(!name||G.b.foes.some(e=>e.name===name))break}G.screen='combat';startEntry();show();setTimeout(()=>{try{foeLines(0)}catch{}},400)},
  boss(){run();fight('boss')},
  shop(){run();G.loc='shop';try{enterShop?.()}catch{};if(G.screen!=='shop'){G.screen='map'}show()},
  finaleStory(){C=LAST-1;run();G.interlude=true;G.unmasked=true;G.line=0;G.screen='story';show()},
  finale(){C=LAST-1;run();G.unmasked=true;startFinale();G.screen='combat';startEntry();show();setTimeout(()=>{try{foeLines(0)}catch{}},400)},
  ending(){C=LAST-1;run();G.unmasked=true;G.act=LAST;G.line=0;G.screen='story';show()}
 }
 // 전투 중 상태를 바꿔 대사와 기믹을 본다
 const lead=()=>G?.b?.foes.find(e=>e.hp>0&&!e.minion)
 const cut=ratio=>{const e=lead();if(!e||G.screen!=='combat')return;const to=Math.max(1,Math.floor(e.max*ratio));if(e.hp>to)hurt(e,e.hp-to,true,true);after()}
 const kill=()=>{if(G.screen!=='combat'||!G.b)return;G.b.foes.forEach(e=>{if(e.hp>0)hurt(e,e.hp,true,true)});after()}
 const after=()=>{const done=checkEnd();render();try{if(!done)fightFeedback('hit',true)}catch{};try{if(!done)foeLines(1)}catch{};draw()}
 const turn=()=>{if(G.screen!=='combat')return;G.hp=G.max;endTurn();const done=checkEnd();render();try{if(!done)fightFeedback('hit',true)}catch{};draw()}
 function draw(){
  const elites=typeof ELITE_POOL!=='undefined'?[0,1,2].flatMap(k=>ELITE_POOL[C*3+k]):[]
  const X=`<button data-x="half">적 체력 절반 아래</button><button data-x="low">30% 아래</button><button data-x="kill">쓰러뜨리기</button><button data-x="turn">턴 넘기기</button>`
  el.innerHTML=`<style>${css}</style>`+(open?`<div class="box">
   <h5>주인공 · 장</h5><div class="row"><button data-h="0" class="${H===0?'on':''}">시엘</button><button data-h="1" class="${H===1?'on':''}">세바스찬</button><select data-c>${ACTS.map((a,i)=>`<option value="${i}" ${i===C?'selected':''}>${i+1}장 ${actTitle(i)}</option>`).join('')}</select></div>
   <h5>이 장의 장면</h5><div class="row"><button data-s="story">도입 이야기</button><button data-s="map">지도</button><button data-s="fight">일반 전투</button><button data-s="boss">보스전</button></div>
   <div class="row" style="margin-top:5px"><select data-e>${elites.map(n=>`<option>${n}</option>`).join('')}</select><button data-s="elite">강적전</button></div>
   <h5>8장 뒤</h5><div class="row"><button data-s="finaleStory">숨은 보스 이야기</button><button data-s="finale">숨은 보스전</button><button data-s="ending">엔딩</button></div>
   <h5>전투 중에 눌러 보기</h5><div class="row">${X}</div>
   <p>실제 게임 화면입니다. 체력은 300으로 시작하고 '턴 넘기기'는 체력을 채운 뒤 넘깁니다. 일반 전투와 강적은 누를 때마다 다시 뽑습니다. 장면에 들어가면 이 창은 접히고, 전투 중에는 아래 줄에 단추가 남습니다.</p></div>`:'')+`<div class="bar"><button class="tg" data-t>${open?'닫기':'장면 미리보기'}</button>${!open&&typeof G!=='undefined'&&G&&G.screen==='combat'&&view==='game'?X:''}</div>`
 }
 el.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;e.stopPropagation()
  try{audio()}catch{}
  if(b.dataset.t!=null){open=!open;draw();return}
  if(b.dataset.h!=null){H=+b.dataset.h;draw();return}
  if(b.dataset.s){const n=b.dataset.s==='elite'?el.querySelector('[data-e]')?.value:undefined;scenes[b.dataset.s](n);return}
  if(b.dataset.x==='half')cut(.49);else if(b.dataset.x==='low')cut(.29);else if(b.dataset.x==='kill')kill();else if(b.dataset.x==='turn')turn()
 },true)
 el.addEventListener('change',e=>{if(e.target.matches('[data-c]')){C=+e.target.value;draw()}},true)
 for(const t of ['pointerdown','pointerup','mousedown','mouseup','contextmenu','keydown'])host.addEventListener(t,e=>e.stopPropagation())
 draw()
})()
