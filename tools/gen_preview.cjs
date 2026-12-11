// 장면 미리보기 아티팩트용 폴더를 만든다: dist를 복사하고(mp3 제외) index.html에 tools/preview.js를 덧붙인다.
// 사용: node tools/gen_preview.cjs <출력 폴더>. 올릴 파일 목록은 <출력 폴더>/files.json에 적는다.
const fs=require('node:fs'),path=require('node:path')
const dist=path.resolve(__dirname,'../dist'),out=path.resolve(process.argv[2]||'/home/claude/preview')
fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out+'/art',{recursive:true})
const list=[]
for(const f of fs.readdirSync(dist))if(f!=='art'&&f!=='i18n'&&!/^index\.html$/.test(f)){fs.copyFileSync(dist+'/'+f,out+'/'+f);list.push(f)}
fs.mkdirSync(out+'/i18n',{recursive:true});for(const f of fs.readdirSync(dist+'/i18n')){fs.copyFileSync(dist+'/i18n/'+f,out+'/i18n/'+f);list.push('i18n/'+f)}
for(const f of fs.readdirSync(dist+'/art'))if(!/\.mp3$/.test(f)){fs.copyFileSync(dist+'/art/'+f,out+'/art/'+f);list.push('art/'+f)}
fs.copyFileSync(path.resolve(__dirname,'preview.js'),out+'/preview.js');list.push('preview.js')
let h=fs.readFileSync(dist+'/index.html','utf8');if(!h.includes('</body>'))throw Error('index.html')
h=h.replace('</body>','<script src="preview.js"></script></body>').replace(/<title>[^<]*<\/title>/,'<title>장면 미리보기 · 팬텀하이브: 그랜드 오더</title>')
fs.writeFileSync(out+'/index.html',h);list.push('index.html')
fs.writeFileSync(out+'/files.json',JSON.stringify(list.map(f=>({as:f,path:out+'/'+f}))))
console.log('preview',out,list.length,'files')
