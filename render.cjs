const {chromium}=require('playwright'),fs=require('fs'),{once}=require('events')
const styles={'Legacy':'legacy','Draws-With-You':'bounce','Draws-With-You-Vertical':'drawsV','Calculus-BC':'bc','AP-Physics':'ap','AP-Chemistry':'ap','AP-Statistics':'ap'}
const cuts=require('./cuts.json'),key=process.argv[2],proof=key==='proof'
if(!proof&&!Object.hasOwn(styles,key))throw Error(Object.keys(styles).join(', '))
const read=f=>fs.readFileSync('assets/'+f,'utf8')
;(async()=>{const b=await chromium.launch()
try{for(const name of proof?Object.keys(styles):[key]){
 const p=await b.newPage(),subject=Object.keys(styles).indexOf(name)-4,vertical=name.endsWith('Vertical')
 const imgs={photo:'panorama.jpg',app:'theto-mark.svg',hyp:subject>=0?subject+'.png':styles[name]==='bc'?'bc.png':'hyp.png'}
 if(vertical)Object.assign(imgs,{blank:'blankboard.png',boardArt:'realboard.png',...Object.fromEntries([0,1,2,3,4].map(i=>['r'+i,'reply'+i+'.png']))})
 for(const k in imgs){const f=imgs[k];imgs[k]='data:image/'+(f.endsWith('svg')?'svg+xml':f.endsWith('jpg')?'jpeg':'png')+';base64,'+fs.readFileSync('assets/'+f,'base64')}
 await p.evaluate(async({globals,imgs})=>{Object.assign(window,globals);for(const [k,src] of Object.entries(imgs)){let im=new Image();im.src=src;await im.decode();window[k]=im}window.replies=[0,1,2,3,4].map(i=>window['r'+i])},{globals:{vertical,subject,mark:read('theto-mark.svg'),raw:read('cell.svg')},imgs})
 for(const f of ['glyph',styles[name]])await p.addScriptTag({path:'templates/'+f+'.js'})
 const frames=Math.round(cuts[name][0]*60)
 for(let i=0;i<frames;i+=proof?30:1){
 const jpg=Buffer.from(await p.evaluate(t=>window.render(t),i/60),'base64')
 if(proof){if(i===Math.floor(frames*.52/30)*30)fs.writeFileSync('previews/'+name+'.jpg',jpg)}
 else if(!process.stdout.write(jpg))await once(process.stdout,'drain')
 }
 await p.close();console.error(name,'OK')
}}finally{await b.close()}})()
