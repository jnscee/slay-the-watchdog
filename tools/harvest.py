import asyncio,sys,json
from playwright.async_api import async_playwright
exec(open('s174.py').read().split('async def main')[0].replace("sys.argv[3] if len(sys.argv)>3 else '0'","'HH'"))
LANG=sys.argv[1] if len(sys.argv)>1 else 'xx'
OUT=sys.argv[2] if len(sys.argv)>2 else '/home/claude/i18n/miss.json'
STATIC=r"""(async()=>{
 const box=document.createElement('div');box.style.cssText='position:fixed;left:-9999px;top:0;width:900px;visibility:hidden';document.body.append(box)
 const HAN=/[가-힣]/,seen=new Set()
 const put=s=>{if(typeof s!=='string'||!HAN.test(s)||seen.has(s))return;seen.add(s);if(/<[a-z]/i.test(s)){const d=document.createElement('div');d.innerHTML=s;box.append(d)}else{const d=document.createElement('div');d.textContent=s;box.append(d)}}
 const deep=(v,d=0)=>{if(d>7||v==null)return;if(typeof v==='string')return put(v);if(typeof v==='function')return;if(Array.isArray(v))return v.forEach(x=>deep(x,d+1));if(typeof v==='object'){for(const k in v){put(k);deep(v[k],d+1)}}}
 const names='HERO CARD RAR PLAIN PLAIN_LONG relics potions ACT_TITLE ACTS STORY EVENTS paths triggers relicTexts heirlooms butlerSequences bosses BOSS_EXTRA eliteRules orders extraStory district habits sentinels BOSS_LINES BOSS_GIM_NOTE BOSS_GIM_FX PARTNER_LINES ELITE_LINES ELITE_LOW VS_LINES FINALE FINALE_WHO STORY_FINALE FOE_LINES ARCS streetMoves chooseOps blessings orderShort voice dailyRules pathHelp keyNames ORDER_CHIP TRIAL_KIND strategies bossTips eliteTips LAU_LINES ascRules TERMS COACH MODS ACHV legacyShop NODES encNames enemies lineups tactics resonance13 links13 trials breakBonusText phaseMoves suites emblems13'.split(' ')
 for(const n of names){let v;try{v=eval(n)}catch{continue}deep(v)}
 // 막 제목
 try{for(let i=0;i<8;i++){put(actTitle(i));deep(ACT_TITLE[i])}}catch{}
 // 카드: 앞면 전체(일반·강화)
 try{const all=CARD.map((_,id)=>({id,up:false})).concat(CARD.map((_,id)=>({id,up:true})));for(let i=0;i<all.length;i+=40){const d=document.createElement('div');d.innerHTML=cardGrid(all.slice(i,i+40));box.append(d);await new Promise(r=>setTimeout(r,0))}}catch(e){console.error('cards',e)}
 try{const d=document.createElement('div');d.innerHTML=relics.map((_,i)=>relicRow(i)).join('');box.append(d)}catch(e){}
 await new Promise(r=>setTimeout(r,300))
 return seen.size})()"""
RUNS=[]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        errs=[];miss={}
        async def grab(pg):
            for k,v in await pg.evaluate("[...I18N.miss.entries()]"): miss[k]=v
        for hero in ['0','1']:
            pg=await b.new_page(viewport={'width':1440,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)[:200]))
            await pg.goto('http://127.0.0.1:8080/?lang='+LANG);await pg.wait_for_timeout(1200)
            await pg.evaluate(INIT)
            if hero=='0' and LANG=='xx':
                print('static',await pg.evaluate(STATIC));await grab(pg)
            for key,js in STEPS:
                if js:
                    try: await pg.evaluate(js.replace('HH',hero))
                    except Exception as e: errs.append(key+': '+str(e)[:160])
                await pg.wait_for_timeout(350)
            # 더 많은 창
            for js in ["closeModal();act('catalog')","act('mode',0,'relics')","act('mode',0,'potions')","closeModal();act('glossary')","closeModal();act('achv')","closeModal();act('custom')","closeModal();act('report')","closeModal();act('saveExport')","closeModal();act('saveImport')","closeModal();act('sets')","closeModal();act('route')","closeModal();act('mapview')","closeModal();act('relics')","closeModal();G.hp=0;G.screen='defeat';render()","G.noRetry=true;render()","G.screen='victory';render()"]:
                try: await pg.evaluate(js)
                except Exception as e: errs.append(js[:30]+': '+str(e)[:120])
                await pg.wait_for_timeout(300)
            await grab(pg);await pg.close()
        json.dump(list(miss.items()),open(OUT,'w'),ensure_ascii=False,indent=0)
        print(len(miss),errs[:12]);await b.close()
asyncio.run(main())
