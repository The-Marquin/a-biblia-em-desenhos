/* Grava os sinais do VLibras em clipes, a partir de ferramentas/devocional/glosas.json.
   Uso, na raiz do projeto: node ferramentas/devocional/gravar_libras.js PORTA PARTE DE_QUANTAS
   Ex.: node ferramentas/devocional/gravar_libras.js 9951 0 1      (uma janela só)
   Só alguns: SO=v-joao-3-16,p-0 node ferramentas/devocional/gravar_libras.js 9951 0 1
   Pula os clipes que já existem: apague o .mp4 para refazer. Precisa de internet, Edge e ffmpeg. */
const {spawn,execFileSync}=require('child_process'),fs=require('fs'),path=require('path'),http=require('http'),S=path.join(require('os').tmpdir(),'bd-libras'),SAIDA=path.join(__dirname,'../../midia/devocional/libras');fs.mkdirSync(S,{recursive:true});
const PORTA=+process.argv[2],K=+process.argv[3],DE=+process.argv[4],LIM=+process.argv[5]||999,ini=Date.now(),SEG=+process.argv[6]||9e9;
const GL=JSON.parse(fs.readFileSync(path.join(__dirname,'glosas.json'),'utf8'));let L=Object.entries(GL).map(x=>[x[0],x[1].glosa]);if(process.env.SO)L=L.filter(x=>process.env.SO.split(',').includes(x[0]));
fs.mkdirSync(SAIDA,{recursive:true});L=L.filter((x,i)=>i%DE===K&&!fs.existsSync(SAIDA+'/'+x[0]+'.mp4')).slice(0,LIM);
const srv=http.createServer((q,r)=>{r.setHeader('content-type','text/html');r.end('<!doctype html><meta charset=utf-8><title>Libras</title><body><div vw class="enabled"><div vw-access-button class="active"></div><div vw-plugin-wrapper><div class="vw-plugin-top-wrapper"></div></div></div><script src="https://vlibras.gov.br/app/vlibras-plugin.js"><\/script><script>new window.VLibras.Widget("https://vlibras.gov.br/app")<\/script>')}).listen(PORTA+1000);
const perfil=S+'/p'+PORTA+Date.now(),W=ms=>new Promise(r=>setTimeout(r,ms));
const ed=spawn('C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',['--headless=new','--enable-unsafe-swiftshader','--disable-background-timer-throttling','--disable-renderer-backgrounding','--remote-debugging-port='+PORTA,'--user-data-dir='+perfil,'--no-first-run','--window-size=360,600','about:blank'],{stdio:'ignore'});
const fim=()=>{ed.kill();srv.close();setTimeout(()=>process.exit(0),600)};
(async()=>{let t;for(let i=0;i<60&&!t;i++){await W(300);try{t=(await(await fetch('http://127.0.0.1:'+PORTA+'/json')).json()).find(x=>x.type==='page')}catch(e){}}
const ws=new WebSocket(t.webSocketDebuggerUrl);await new Promise(r=>ws.onopen=r);let n=0,Q=null;const e={};
const c=(method,params={})=>new Promise(r=>{e[++n]=r;ws.send(JSON.stringify({id:n,method,params}))});
ws.onmessage=m=>{const d=JSON.parse(m.data);if(d.id)e[d.id](d.result);else if(d.method==='Page.screencastFrame'){c('Page.screencastFrameAck',{sessionId:d.params.sessionId});if(Q)Q.push([d.params.metadata.timestamp,d.params.data])}};
const js=async x=>{const r=await c('Runtime.evaluate',{expression:x,awaitPromise:true,returnByValue:true});return r.result?.value??r.exceptionDetails?.exception?.description};
await c('Page.enable');await c('Emulation.setFocusEmulationEnabled',{enabled:true});await c('Emulation.setDeviceMetricsOverride',{width:360,height:600,deviceScaleFactor:1,mobile:false});await c('Page.navigate',{url:'http://localhost:'+(PORTA+1000)+'/'});await W(2500);await js('VLibrasWidget.open()');
console.log('pronto',await js("(async()=>{for(let i=0;i<600;i++){if(window.plugin&&plugin.player&&plugin.player.isLoaded)return i/10;await new Promise(r=>setTimeout(r,100))}return 'nao'})()"));
await W(12000);
console.log('aquece',await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),t0=Date.now();vlibras.translateAndPlay('Oi.');await w(1500);while(Date.now()-t0<40000&&plugin.player.status==='playing')await w(50);if(${process.env.LEG?'!':''}plugin.player.showSubtitles)plugin.player.toggleSubtitles();await w(600);return (Date.now()-t0)/1000+' '+plugin.player.status+' leg='+plugin.player.showSubtitles})()`));
if(!await js("!!document.getElementById('vlibras-app-root')")){console.log('O VLibras não abriu. Confira a internet e tente de novo.');return fim()}
const caixa=JSON.parse(await js("(()=>{const b=document.getElementById('vlibras-app-root').shadowRoot.querySelector('iframe').getBoundingClientRect();return JSON.stringify([b.x,b.y,b.width,b.height])})()"));console.log('caixa',caixa.join());
const info=fs.existsSync(S+'/infob'+(process.env.LEG||'')+K+'.json')?JSON.parse(fs.readFileSync(S+'/infob'+(process.env.LEG||'')+K+'.json')):{};
for(const [id,tx] of L){if(Date.now()-ini>SEG*1000)break;Q=[];await c('Page.startScreencast',{format:'jpeg',quality:92,everyNthFrame:3});
 const r=JSON.parse(await js(`(async()=>{const w=ms=>new Promise(r=>setTimeout(r,ms)),V=window.vlibras,t0=Date.now(),g0=plugin.player.gloss;plugin.player.play(${JSON.stringify(tx)});let a=0,b=0,z=0;while(Date.now()-t0<80000){const p=plugin.player;if(!a&&p.gloss!==g0&&p.status==='playing')a=Date.now();if(a&&p.status!=='playing'){if(!z)z=Date.now();if(Date.now()-z>350){b=z;break}}else z=0;await w(30)}return JSON.stringify({a,b,g:plugin.player.gloss,st:plugin.player.status})})()`));
 await W(250);await c('Page.stopScreencast');const q=Q;Q=null;if(!r.a||!r.b||r.b-r.a<2500){console.log('FALHOU',id,JSON.stringify(r));continue}
 const f=q.filter(x=>x[0]*1000>=r.a-120&&x[0]*1000<=r.b+200),dir=S+'/q'+PORTA;fs.rmSync(dir,{recursive:true,force:true});fs.mkdirSync(dir);
 let l='';f.forEach((x,i)=>{fs.writeFileSync(dir+'/'+i+'.jpg',Buffer.from(x[1],'base64'));l+="file '"+i+".jpg'\nduration "+(i<f.length-1?f[i+1][0]-x[0]:.07).toFixed(4)+'\n'});fs.writeFileSync(dir+'/l.txt',l);
 const [x,y,w]=caixa.map(Math.round),h=246;execFileSync('ffmpeg',['-y','-v','error','-f','concat','-i',dir+'/l.txt','-vf',`crop=${w}:${h}:${x}:${y},scale=288:-2,fps=15`,'-an','-c:v','libx264','-profile:v','main','-preset','slow','-crf','27','-pix_fmt','yuv420p','-movflags','+faststart','-map_metadata','-1',SAIDA+'/'+id+'.mp4']);
 info[id]={d:(r.b-r.a)/1000,g:r.g,n:f.length};fs.writeFileSync(S+'/infob'+(process.env.LEG||'')+K+'.json',JSON.stringify(info));console.log(id,info[id].d.toFixed(1)+'s',f.length+' quadros',(fs.statSync(SAIDA+'/'+id+'.mp4').size/1024|0)+'KB',r.g)}
fim()})()
