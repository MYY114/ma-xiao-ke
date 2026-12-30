const {chromium}=require('playwright-core'),path=require('path'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking','--no-first-run']});
 try{
 const p=await b.newPage({viewport:{width:1440,height:960}});
 p.on('pageerror',e=>console.log('ERROR',e.message));
 await p.goto(pathToFileURL(path.resolve(__dirname,'../outputs/码上岛.html')).href);
 for(const [w,h,page] of [[1440,960,'home'],[390,850,'home'],[1280,840,'learn:3-0'],[1280,840,'daily'],[1200,860,'plan']]){
  await p.setViewportSize({width:w,height:h});await p.evaluate(s=>location.hash=s,page);await p.waitForTimeout(170);await p.screenshot({path:path.join(__dirname,page.split(':')[0]+w+'.png'),fullPage:true});
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
