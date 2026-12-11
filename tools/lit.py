import asyncio,sys,json,re
from playwright.async_api import async_playwright
R='/home/claude/proj/Nocturne-13.1/dist/'
lits=[]
for f in ['engine.js','ui.js','effects.js']:
    s=open(R+f,encoding='utf8').read()
    s=re.sub(r'^\s*//.*$','',s,flags=re.M)
    for m in re.finditer(r"'((?:[^'\\\n]|\\.)*)'|\"((?:[^\"\\\n]|\\.)*)\"|`([^`]*)`",s):
        t=m.group(1) or m.group(2) or m.group(3) or ''
        if not re.search('[가-힣]',t):continue
        # 틀 글자는 ${…}에서 잘라 조각으로
        for piece in re.split(r'\$\{(?:[^{}]|\{[^{}]*\})*\}',t):
            if re.search('[가-힣]',piece):lits.append(piece.replace("\\'","'").replace('\\n','\n'))
lits=list(dict.fromkeys(lits))
JS="""async(L)=>{I18N.miss.clear();const box=document.createElement('div');box.style.cssText='position:fixed;left:-9999px;visibility:hidden';document.body.append(box)
for(const s of L){const d=document.createElement('div');try{if(/<[a-z\\/]/i.test(s))d.innerHTML=s;else d.textContent=s}catch{d.textContent=s}box.append(d)}
await new Promise(r=>setTimeout(r,800));return [...I18N.miss.entries()].filter(x=>x[0][0]!=='@')}"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
        pg=await b.new_page();await pg.goto('http://127.0.0.1:8080/?lang=ja');await pg.wait_for_timeout(1500)
        m=await pg.evaluate(JS,lits)
        json.dump(m,open('/home/claude/i18n/lit.json','w'),ensure_ascii=False)
        print(len(lits),len(m));await b.close()
asyncio.run(main())
