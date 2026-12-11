import asyncio,sys,json
from playwright.async_api import async_playwright
exec(open('s174.py').read().split('async def main')[0].replace("sys.argv[3] if len(sys.argv)>3 else '0'","'0'"))
LANG=sys.argv[1]
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page(viewport={'width':1440,'height':900});errs=[]
        pg.on('pageerror',lambda e:errs.append(str(e)[:300]))
        await pg.goto('http://127.0.0.1:8080/?lang='+LANG);await pg.wait_for_timeout(1200);await pg.evaluate(INIT)
        for key,js in STEPS:
            if js:
                try: await pg.evaluate(js)
                except Exception as e: errs.append(key+str(e)[:100])
            await pg.wait_for_timeout(350)
            if key=='pick': await pg.screenshot(path=f'out193/i18-{LANG}-kw.png');print('kw',await pg.evaluate("[...document.querySelectorAll('.kw')].slice(0,12).map(e=>e.textContent)"))
            if key=='shop':
                out=[]
                for j in range(12):
                    await pg.evaluate(f"lauExplain({j})");await pg.wait_for_timeout(120)
                    out.append(await pg.evaluate("document.querySelector('.lau-say')?.innerText"))
                # 모든 유물·카드의 풀이에 한글이 남는지
                bad=await pg.evaluate("""(()=>{const bad=[],L=I18N.lang;for(let i=0;i<relics.length;i++){const t=lauExplainL({kind:'relic',i,price:0},relics[i][0],'');if(/[가-힣]/.test(t))bad.push(t)}for(let i=0;i<potions.length;i++){const t=lauExplainL({kind:'potion',i,price:0},potions[i][0],'');if(/[가-힣]/.test(t))bad.push(t)}const cs=[];for(let id=0;id<CARD.length;id++){const c={id,up:false};const t=lauExplainL({kind:'card',c,price:0},spec(c).name,desc(c));if(/[가-힣]/.test(t))bad.push(t);else cs.push(t)}return {bad:bad.slice(0,15),n:bad.length,sample:[cs[5],cs[60],cs[200],cs[300],lauExplainL({kind:'relic',i:30,price:0},relics[30][0],''),lauExplainL({kind:'relic',i:100,price:0},relics[100][0],''),lauExplainL({kind:'relic',i:150,price:0},relics[150][0],'')],masu:cs.filter(t=>/ます|ません/.test(t)).slice(0,12)}})()""")
                print(json.dumps(out,ensure_ascii=False,indent=0));print(json.dumps(bad,ensure_ascii=False,indent=0));break
        print(errs);await b.close()
asyncio.run(main())
