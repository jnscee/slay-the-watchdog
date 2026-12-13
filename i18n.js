'use strict'
// 2.0 — 번역판(English · 日本語). 게임 코드는 한국어 그대로 두고, 화면에 그려진 글자를 사전으로 바꾼다.
// · 사전은 i18n/keys.js(한국어 열쇠 배열)와 i18n/<언어>.js(같은 순서의 번역 배열)다. 한국어로 할 때에는 읽지 않는다.
// · 열쇠는 숫자를 #으로 바꾼 글자다. 번역문의 #은 차례대로, {1} {2}는 순서를 바꿀 때 쓴다.
// · 글자와 태그가 섞인 칸은 태그를 ⟦0⟧ ⟦1⟧로 바꾼 열쇠('@'로 시작)로 통째로 바꾼다.
// · 규칙(i18n/<언어>.js의 rules)은 [정규식, 번역 틀]이고 $1…은 다시 번역해서 넣는다.
// · 사전에 없는 글자는 한국어로 남고 I18N.miss에 모인다(tools/i18n_harvest 가 이것을 읽는다).
const I18N=(()=>{
 const LANGS={ko:'한국어',en:'English',ja:'日本語'}
 const HAN=/[가-힣]/
 let lang='ko',dict=null,rules=[],ready=false
 const miss=new Map(),seen=new Map()
 const pick=()=>{
   try{const q=new URLSearchParams(location.search).get('lang');if(q&&(LANGS[q]||q==='xx'))return q}catch{}
   try{const p=read('lang',null);if(p&&LANGS[p])return p}catch{}
   const n=(navigator.language||'ko').toLowerCase()
   return n.startsWith('ko')?'ko':n.startsWith('ja')?'ja':'en'
 }
 const norm=s=>s.replace(/\d+(?:\.\d+)?/g,'#')
 const nums=s=>s.match(/\d+(?:\.\d+)?/g)||[]
 const fill=(t,ns)=>{let i=0;const o=t.replace(/\{(\d)\}|#/g,(m,k)=>k?(ns[k-1]??''):(ns[i++]??''));return lang==='en'?o.replace(/(\d+) ([A-Za-z ]+?)\(s\)/g,(m,n,w)=>n+' '+w+(n==='1'?'':'s')):o}
 let quiet=0
 function fromDict(core){
   if(!dict)return null
   let v=dict.get(core);if(v!=null)return v
   const k=norm(core);if(k!==core){v=dict.get(k);if(v!=null)return fill(v,nums(core))}
   return null
 }
 function fromRules(core){
   for(const [re,tpl] of rules){const m=re.exec(core);if(m){let ok=true;const out=tpl.replace(/\$(\d)/g,(x,i)=>{const t=trCore(m[i]||'');if(t==null)ok=false;return t??(m[i]||'')});return ok||!quiet?out:null}}
   return null
 }
 const SENT=/((?<=[.!?…。])\s+)/
 const COMMA=/(,\s+)/
 const SPLITS=[/(\s+·\s+)/,/(　+)/,/(\n+)/,SENT,/(\s+\/\s+)/,COMMA,/(·)/]
 // 나눠서 옮기기. 모든 조각이 옮겨져야 성공이다. 나눌 수 있었는지는 split.tried로 알린다.
 function split(core){
   split.tried=false
   for(const sp of SPLITS){
     if(sp===SENT&&/[“”"「」]/.test(core))continue
     if(sp===COMMA&&!core.split(COMMA).every((p,i)=>i%2||/\d\)?$/.test(p.trim())))continue
     const parts=core.split(sp);if(parts.length<3)continue
     split.tried=true
     let ok=true;const res=parts.map((p,i)=>{if(i%2)return p;if(!HAN.test(p))return p;const lead=p.match(/^\s*/)[0],tail=p.match(/\s*$/)[0],c=p.trim();const t=trCore(c);if(t==null){ok=false;return p}return lead+t+tail})
     if(ok)return (lang==='ja'?res.map((p,i)=>i%2?(sp===COMMA?'、':sp===SENT?'':p):p):res).join('')
     return null
   }
   return null
 }
 function trCore(core){
   if(!HAN.test(core))return core
   if(seen.has(core))return seen.get(core)
   let out=fromDict(core),leaf=true
   if(out==null){
     const plus=/^(.+?)(\+{1,2})$/.exec(core)
     if(plus){const t=trCore(plus[1]);if(t!=null)out=t+plus[2];leaf=false}
     else{
       quiet++;try{out=split(core);if(out==null)out=fromRules(core)}finally{quiet--}
       if(out==null){out=split(core);if(split.tried)leaf=false;else{out=fromRules(core);if(out!=null)leaf=false}}
     }
   }
   if(out==null&&leaf&&!quiet){if(!miss.has(core))miss.set(core,norm(core))}
   if(out!=null||!quiet){if(seen.size<20000)seen.set(core,out)}
   return out
 }
 function tr(s){
   if(lang==='ko'||!s||!HAN.test(s))return s
   const lead=s.match(/^\s*/)[0],tail=s.match(/\s*$/)[0],core=s.slice(lead.length,s.length-tail.length)
   const t=trCore(core);return t==null?s:lead+t+tail
 }
 // 글자와 태그가 섞인 칸: 태그를 ⟦n⟧으로 바꾼 열쇠
 const INLINE=new Set(['B','STRONG','I','EM','U','SMALL','SPAN','MARK','BR','WBR','SUP','SUB'])
 function mixed(el){
   let text=false,child=false
   for(const n of el.childNodes){if(n.nodeType===3){if(HAN.test(n.nodeValue))text=true}else if(n.nodeType===1){if(!INLINE.has(n.tagName))return false;if(n.children.length&&[...n.querySelectorAll('*')].some(x=>!INLINE.has(x.tagName)))return false;child=true}}
   return text&&child
 }
 function trMixed(el){
   const tags=[],html=el.innerHTML.replace(/<[^>]+>/g,m=>{tags.push(m);return '⟦'+(tags.length-1)+'⟧'})
   const core=html.trim(),key='@'+norm(core)
   let v=dict?dict.get(key):null
   if(v==null){for(const [re,tpl] of rules){if(re.source.startsWith('^@')){const m=re.exec('@'+core);if(m){v=tpl.replace(/\$(\d)/g,(x,i)=>(trCore(m[i]||'')??(m[i]||'')));break}}}if(v==null){if(!miss.has('@'+core))miss.set('@'+core,key);return false}}
   else v=fill(v,nums(core.replace(/⟦\d+⟧/g,'')))
   el.innerHTML=v.replace(/⟦(\d+)⟧/g,(m,i)=>tags[i]||'')
   return true
 }
 const SKIP='script,style,textarea,[data-noi18n]'
 const ATTRS=['aria-label','title','placeholder','alt']
 function walk(root){
   if(lang==='ko'||!root)return
   if(root.nodeType===3){const p=root.parentElement;if(p&&!p.closest(SKIP)){const t=tr(root.nodeValue);if(t!==root.nodeValue)root.nodeValue=t}return}
   if(root.nodeType!==1||root.closest(SKIP))return
   const els=[root,...root.querySelectorAll('*')]
   const done=new Set()
   for(const el of els){
     if(el.closest(SKIP))continue
     let under=false;for(let p=el.parentElement;p&&p!==root.parentElement;p=p.parentElement)if(done.has(p)){under=true;break}
     if(under)continue
     for(const a of ATTRS){const v=el.getAttribute(a);if(v&&HAN.test(v)){const t=tr(v);if(t!==v)el.setAttribute(a,t)}}
     if(mixed(el)&&trMixed(el)){done.add(el);continue}
     for(const n of el.childNodes)if(n.nodeType===3&&HAN.test(n.nodeValue)){const t=tr(n.nodeValue);if(t!==n.nodeValue)n.nodeValue=t}
   }
 }
 let obs=null
 function watch(){
   if(obs||lang==='ko'||typeof MutationObserver==='undefined')return
   obs=new MutationObserver(list=>{
     for(const m of list){
       if(m.type==='characterData')walk(m.target)
       else if(m.type==='attributes'){const v=m.target.getAttribute(m.attributeName);if(v&&HAN.test(v)){const t=tr(v);if(t!==v)m.target.setAttribute(m.attributeName,t)}}
       else for(const n of m.addedNodes)walk(n)
     }
   })
   obs.observe(document.documentElement,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTRS})
 }
 function load(cb){
   if(lang==='ko'||lang==='xx'){ready=true;dict=lang==='xx'?new Map():null;cb&&cb();return}
   const v=(document.currentScript&&document.currentScript.src.split('?v=')[1])||''
   const add=(src,next)=>{const s=document.createElement('script');s.src=src+(v?'?v='+v:'');s.onload=next;s.onerror=next;document.head.append(s)}
   add('i18n/keys.js',()=>add('i18n/'+lang+'.js',()=>{
     const keys=window.I18N_KEYS||[],pack=(window.I18N_PACK||{})[lang]||{values:[],rules:[]}
     dict=new Map();keys.forEach((k,i)=>{const t=pack.values[i];if(t!=null&&t!=='')dict.set(k,t)})
     rules=(pack.rules||[]).map(([re,tpl])=>[new RegExp(re),tpl])
     ready=true;seen.clear();miss.clear();walk(document.documentElement);try{document.title=pack.title||document.title}catch{}
     window.dispatchEvent(new Event("pgo-language-ready"))
     cb&&cb()
   }))
 }
 function init(){
   lang=pick()
   try{document.documentElement.lang=lang==='xx'?'en':lang}catch{}
   if(lang==='ja'){
     // 한글 웹폰트(프리텐다드·고운바탕)를 빼고 일본어 글꼴을 쓴다. 한글 글꼴에 든 한자가 가나와 섞여 보이지 않게 한다.
     try{for(const l of [...document.querySelectorAll('link[rel="stylesheet"]')])if(/pretendard|Gowun/i.test(l.href))l.remove()
       const f=document.createElement('link');f.rel='stylesheet';f.href='https://fonts.googleapis.com/css2?family=Noto+Serif+JP:wght@500;700&family=Noto+Sans+JP:wght@400;600&display=swap';document.head.append(f)}catch{}
   }
   if(lang!=='ko'){watch();load()}
 }
 function set(l){
   if(!LANGS[l]||l===lang)return
   if(!write('lang',l)){closeModal();return}
   try{const u=new URL(location.href);u.searchParams.delete('lang');location.replace(u.toString())}catch{location.reload()}
 }
 if(typeof document!=='undefined')init()
 return {get lang(){return lang},get ready(){return ready},LANGS,tr,walk,set,miss,norm}
})()
