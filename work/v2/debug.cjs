const {chromium}=require('playwright-core'),path=require('path'),fs=require('fs'),http=require('http');
const root=path.resolve(__dirname,'../android/app/src/main/assets');
const server=http.createServer((req,res)=>{
 const name=decodeURIComponent(req.url.split('?')[0]).slice(1),file=path.resolve(root,name||'island.html');
 if(process.env.TRACE)console.log(name);
 if(!file.startsWith(root+path.sep)||!fs.existsSync(file)||!fs.statSync(file).isFile()){ console.log("missing",name);res.writeHead(404).end();return }
 const ext=path.extname(file);res.writeHead(200,{'Content-Type':({'.js':'text/javascript','.mjs':'text/javascript','.wasm':'application/wasm','.json':'application/json','.html':'text/html','.png':'image/png'})[ext]||'application/octet-stream','Content-Length':fs.statSync(file).size});fs.createReadStream(file).pipe(res)
});
const programs=['#include <stdio.h>\nint main(){int a; scanf("%d",&a);printf("%d\\n",a*a);return 0;}','#include <iostream>\nusing namespace std;\nint main(){int n;cin>>n;cout<<n*n<<endl;}','using System;\nint n = int.Parse(Console.ReadLine());\nConsole.WriteLine(n*n);','n=int(input())\nprint(n*n)'];
async function begin(fn){
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 let b;try{
 b=await chromium.launch({channel:'msedge',headless:true,args:['--no-first-run','--disable-background-networking']});
 const p=await b.newPage({viewport:{width:390,height:830},isMobile:true,hasTouch:true,reducedMotion:'reduce'});
 if(process.env.TRACE)p.on('console',m=>console.log(m.text().slice(0,140)));
 p.on('console',m=>{if(m.type()==='error'||m.type()==='warning'||(m.text().includes('TRACE')||m.text().includes('MONO')&&!/(Loaded:|ttempting|instantiate_asset|Downloaded|Throttling)/.test(m.text())))console.log(m.text().slice(0,360))});p.on('pageerror',e=>console.log('Page Error',e.message.slice(0,300)));
 await p.addInitScript(()=>window.IslandAndroid={progress:()=>localStorage.getItem('demo')||'',keep:v=>{localStorage.setItem('demo',v);return true},started:()=>window.booted=true,copy:s=>window.copied=s,takeBackup:()=>window.backup,exportBackup:()=>window.backup=localStorage.getItem('demo'),importBackup:()=>{}});
 await p.goto('http://127.0.0.1:'+server.address().port+'/');
 await fn(p);
 }finally{if(b)await b.close();server.close()}
}
async function test(p,lang,code,inputs){
 return await p.evaluate(data=>new Promise(resolve=>{
  const w=new Worker('engine/runner.js',{type:'module'}),channel=new MessageChannel();let out=[];
  const end=v=>{clearTimeout(timer);w.terminate();resolve(v)};
  const timer=setTimeout(()=>end('timeout'),18500);
  channel.port1.onmessage=e=>{let v=e.data;if(v.label)console.log('TRACE',v.label);else out.push(v);if(v.error||v.finished)end(out)};
  w.onerror=e=>end('worker error '+e.message);w.postMessage(data,[channel.port2]);
 }),{lang,code,inputs})
}
module.exports={begin,test,programs};
if(require.main===module)begin(async p=>{
 const args=process.argv.slice(2);
 for(const l of (args.length?args.map(Number):[2,3,0,1])){
 console.time('L'+l);console.log(l,JSON.stringify(await test(p,l,programs[l],['5','-3','0'])));console.timeEnd('L'+l)}
}).catch(e=>{console.error(e);process.exitCode=1});
