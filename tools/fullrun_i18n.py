import asyncio,json,time,sys
LANG=sys.argv[1];HERO=int(sys.argv[2]);SEED=sys.argv[3]
from playwright.async_api import async_playwright
# 덱 직접 선택 오토로 한 판 전체를 진행한다. 멈춘 선택은 실제 화면 버튼을 눌러 고른다.
CLICK="""(()=>{const c=nextAuto(autoStyle);if(!c)return null;const [a,i]=c;
 if(a==='skipStory'){const sk=document.querySelector('[data-a="skip"]');if(sk){sk.click();return 'dom:skip'}nextStory(true);return 'act:skip'}
 if(a==='alter'){const el=document.querySelector('[data-a="modify"][data-i="'+i+'"]');if(el){el.click();const ok=document.querySelector('[data-a="confirmModify"]');if(ok){ok.click();return 'dom:alter'}}details=i;act('confirmModify');return 'act:alter'}
 const y=c[3];let el=[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>(i==null||e.dataset.i==String(i))&&(y==null||e.dataset.y==String(y)));
 if(el&&!el.disabled){el.click();return 'dom:'+a}act(a,i);return 'act:'+a})()"""
async def run(b,name,vp,m,hero,seed):
  pg=await (await b.new_context(viewport=vp,is_mobile=m,has_touch=m)).new_page();errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)+(e.stack or '')[:200]))
  await pg.goto('http://127.0.0.1:8080/?lang='+LANG);await pg.wait_for_timeout(400)
  await pg.evaluate("coach.on=false;saveCoach();autoPace=2;prefs.fx=false")
  await pg.click('[data-a="new"]');await pg.wait_for_timeout(300)
  await pg.evaluate(f"hero={hero};difficulty=-1;customSeed='{seed}';render(false)")
  await pg.click('[data-a="begin"]');await pg.wait_for_timeout(600)
  await pg.evaluate("act('aiBattle')")
  t0=time.time();clicks={};screens=set();last=None
  while time.time()-t0<560:
    await pg.wait_for_timeout(300)
    s=await pg.evaluate("[G?.screen,deckDecision(),!!document.querySelector('.modal.open,.modal[open],dialog[open]'),autoMode,G?.act,G?.steps]")
    screens.add(s[0])
    if s[0] in ('victory','defeat'):break
    if s[0]=='blessing':
      await pg.click('[data-a="bless"][data-i="0"]');clicks['dom:bless']=1;continue
    if s[1]:
      if s[2]:await pg.evaluate("closeModal()")
      r=await pg.evaluate(CLICK);clicks[r]=clicks.get(r,0)+1
      await pg.wait_for_timeout(250)
      if not await pg.evaluate("autoMode"):await pg.evaluate("act('aiBattle')")
    elif not s[3]:await pg.evaluate("act('aiBattle')")
  res=await pg.evaluate("[G.screen,G.act,G.steps,G.deck.length,G.relics.length,G.hp,seedCode(G.origin),G.seeded]")
  await pg.screenshot(path=f'out193/i18n-{name}.png')
  json.dump(await pg.evaluate("[...I18N.miss.entries()].filter(x=>x[0][0]!=='@')"),open(f'/home/claude/i18n/run-{name}.json','w'),ensure_ascii=False)
  print(json.dumps({'name':name,'result':res,'sec':round(time.time()-t0),'screens':sorted(x for x in screens if x),'clicks':clicks,'errors':errs},ensure_ascii=False))
async def main():
  async with async_playwright() as p:
    b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    await run(b,f'{LANG}-{HERO}-{SEED}',{'width':1440,'height':900},False,HERO,SEED)
    await b.close()
asyncio.run(main())
