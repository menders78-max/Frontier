import {build} from 'esbuild'
import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
const test=process.argv.includes('--test')
await build({entryPoints:['src/main.js'],bundle:true,outfile:test?'tests/game.js':'frontier.js',format:'iife',target:'es2021',minify:true,define:{__TEST__:String(test)},legalComments:'eof'})
mkdirSync('assets',{recursive:true})
for(const [font,key] of [['cinzel','600-normal'],['cinzel','800-normal'],['eb-garamond','400-italic'],['source-sans-3','400-normal'],['source-sans-3','600-normal']]){
 const file=font+'-latin-'+key+'.woff2'
 copyFileSync('node_modules/@fontsource/'+font+'/files/'+file,'assets/'+file)
}
const licenses=['three','lucide','@fontsource/cinzel','@fontsource/eb-garamond','@fontsource/source-sans-3'].map(name=>name+'\n'+readFileSync('node_modules/'+name+'/LICENSE','utf8'))
writeFileSync('assets/licenses.txt',licenses.join('\n\n'))


// A second distribution of the same bundle, with assets embedded for offline use.
if(!test){
 const css=readFileSync('src/style.css','utf8').replace(/url\(\.\.\/assets\/([\w.-]+)\)/g,(_,name)=>{
  const mime=name.endsWith('.woff2')?'font/woff2':'image/jpeg'
  return 'url(data:'+mime+';base64,'+readFileSync('assets/'+name).toString('base64')+')'
 })
 const code=readFileSync('frontier.js','utf8').replace(/<\/script/gi,'<\\/script')
 const html=readFileSync('index.html','utf8')
  .replace('<link rel="stylesheet" href="src/style.css">',()=>'<style>'+css+'</style>')
  .replace('<script defer src="frontier.js"></script>','')
  .replace('</body>',()=>'<script>'+code+'\n</script><script type="text/plain" id="licenses">'+licenses.join('\n\n')+'</script></body>')
 writeFileSync('Frontier-0.1.html',html)
}
