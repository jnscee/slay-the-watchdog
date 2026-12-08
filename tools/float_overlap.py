import asyncio,json,sys
from playwright.async_api import async_playwright
JS="""()=>{const els=[...document.querySelectorAll('.float')].filter(e=>+getComputedStyle(e).opacity>.08);const r=els.map(e=>e.getBoundingClientRect());let n=0,worst=0,which=[];
for(let i=0;i<r.length;i++)for(let j=i+1;j<r.length;j++){const a=r[i],b=r[j],w=Math.min(a.right,b.right)-Math.max(a.left,b.left),h=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);if(w>2&&h>2){n++;which.push(els[i].textContent+'×'+els[j].textContent+':'+Math.round(w)+'x'+Math.round(h));worst=Math.max(worst,w*h/Math.min(a.width*a.height,b.width*b.height))}}
const off=r.filter(b=>b.left<0||b.right>innerWidth).length;return {floats:r.length,pairs:n,worst:Math.round(worst*100),off,which,offs:els.filter((e,k)=>r[k].left<0||r[k].right>innerWidth).map(e=>e.textContent)}}"""
SCENE="""(k)=>{const b=G.b;const p=-1,f=b.foes[0].idx,g=(b.foes[1]||b.foes[0]).idx
const lists=[[{who:f,text:'−25',kind:'damage'},{who:f,text:'−7',kind:'damage'},{who:f,text:'−8',kind:'damage'},{who:f,text:'2단계 · 과열',kind:'gold'},{who:-1,text:'추격!',kind:'combo'},{who:-1,text:'통찰 +2',kind:'gold'},{who:f,text:'취약 2',kind:'status'}],
[{who:-1,text:'−15',kind:'damage'},{who:-1,text:'−3',kind:'damage'},{who:-1,text:'갈라진 서약의 반복',kind:'status'},{who:f,text:'+12',kind:'block'},{who:f,text:'힘 +2',kind:'gold'},{who:g,text:'격앙 · 힘 +2',kind:'gold'},{who:g,text:'−6',kind:'damage'}]]
b.feedback=lists[k];fly(b.feedback)}"""
async def main():
  async with async_playwright() as p:
    br=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    out={}
    for name,vp,m in [('m',{'width':390,'height':844},True),('l',{'width':844,'height':390},True),('d',{'width':1280,'height':800},False)]:
      pg=await (await br.new_context(viewport=vp,is_mobile=m,has_touch=m)).new_page()
      await pg.goto('http://127.0.0.1:8080/');await pg.wait_for_timeout(400)
      await pg.evaluate("coach.on=false;saveCoach();newRun(1,0,4242);view='game';G.act=1;beginFight('fight');G.screen='combat';render()")
      await pg.wait_for_timeout(500)
      await pg.evaluate(SCENE,0);await pg.wait_for_timeout(200);await pg.evaluate(SCENE,1);await pg.wait_for_timeout(250)
      out[name]=await pg.evaluate(JS);out[name+"_t"]=await pg.evaluate("[...document.querySelectorAll('.float')].map(e=>{const b=e.getBoundingClientRect();return e.textContent+'@'+Math.round(b.left)+','+Math.round(b.top)+'/'+getComputedStyle(e).opacity.slice(0,4)}).join(' ')");await pg.screenshot(path=f'ov-{name}.png')
    print(json.dumps(out));await br.close()
asyncio.run(main())
