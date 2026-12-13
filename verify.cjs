const fs=require('node:fs'), path=require('node:path'), {execFileSync}=require('node:child_process')
process.chdir(__dirname)
for(const file of ['index.html','style.css','data.js','engine.js','strategy.js','storage.js','effects.js','i18n.js','ui.js','art/noto-serif-kr-700.woff2','art/noto-serif-kr-license.txt']){
 if(!fs.statSync(path.join('dist',file)).size)throw Error(file)
 if(file.endsWith('.js'))execFileSync(process.execPath,['--check','dist/'+file],{stdio:'inherit'})
}
for(const suite of ['engine','rules','screens','v4','v5','v6','v13','v131','v132','v133','v14','v141','v142','v143','v144','storage','frame'])execFileSync(process.execPath,['tests/'+suite+'.cjs'],{stdio:'inherit'})
console.log('All seventeen suites passed.')
