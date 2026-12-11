#!/usr/bin/env python3
# 번역 사전 만들기: i18n/keys.json(모은 한국어 열쇠) + i18n/t/*.txt(번호⇥일본어⇥영어) + i18n/t/extra*.txt(한국어⇥일본어⇥영어)
# → dist/i18n/keys.js, ja.js, en.js.  i18n/rules.json = {"ja":[[정규식,틀]...],"en":[...]}
import json,os,re,glob,sys
R=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
keys=json.load(open(R+'/i18n/keys.json',encoding='utf8'))
tr={}
bad=0
for f in sorted(glob.glob(R+'/i18n/t/*.txt')):
    extra=os.path.basename(f).startswith('extra')
    for n,line in enumerate(open(f,encoding='utf8').read().split('\n')):
        if not line.strip() or line.startswith('//'):continue
        p=line.split('\t')
        if len(p)!=3:print('열 수 오류',f,n+1,line[:60]);bad+=1;continue
        k=(p[0] if extra else keys[int(p[0])]).replace('⏎','\n')
        tr[k]=(p[1].replace('⏎','\n'),p[2].replace('⏎','\n'))
# 마침표가 붙은 꼴과 안 붙은 꼴을 서로 만들어 둔다
for k,(ja,en) in list(tr.items()):
    if k.endswith('.') and not k.endswith('..'):
        b=k[:-1]
        if b not in tr:tr[b]=(ja[:-1] if ja.endswith('。') else ja, en[:-1] if en.endswith('.') else en)
    elif re.search(r'(니다|시오|\))$',k):
        b=k+'.'
        if b not in tr:tr[b]=(ja if ja.endswith(('。','」','！','？')) else ja+'。', en if en.endswith(('.','!','?','"')) else en+'.')
# 자리 수 검사: 열쇠의 # 개수보다 번역의 자리가 많으면 안 된다
for k,(ja,en) in tr.items():
    n=k.count('#') if not k.startswith('@') else len(re.findall(r'(?<!⟦)#(?!⟧)',k))
    for lang,t in (('ja',ja),('en',en)):
        used=len(re.findall(r'#',t))+0
        idx=[int(x) for x in re.findall(r'\{(\d)\}',t)]
        if (idx and max(idx)>n) or (not idx and used>n):print('자리 오류',lang,k[:50],'|',t[:50]);bad+=1
rules={'ja':[],'en':[]}
rp=R+'/i18n/rules.json'
if os.path.exists(rp):rules=json.load(open(rp,encoding='utf8'))
ks=list(tr)
os.makedirs(R+'/dist/i18n',exist_ok=True)
open(R+'/dist/i18n/keys.js','w',encoding='utf8').write('window.I18N_KEYS='+json.dumps(ks,ensure_ascii=False,separators=(',',':'))+'\n')
T={'ja':'ファントムハイヴ：グランドオーダー','en':'Phantomhive: Grand Order'}
for i,lang in enumerate(('ja','en')):
    pack={'title':T[lang],'values':[tr[k][i] for k in ks],'rules':rules.get(lang,[])}
    open(R+'/dist/i18n/%s.js'%lang,'w',encoding='utf8').write('(window.I18N_PACK=window.I18N_PACK||{}).%s=%s\n'%(lang,json.dumps(pack,ensure_ascii=False,separators=(',',':'))))
print(len(ks),'열쇠, 오류',bad,[os.path.getsize(R+'/dist/i18n/%s.js'%x)//1024 for x in ('keys','ja','en')],'KB')
