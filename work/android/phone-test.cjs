const {chromium}=require('playwright-core'),path=require('path'),fs=require('fs'),assert=require('node:assert/strict');
process.chdir(__dirname);
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--no-first-run','--disable-background-networking']});
 const errors=[];
 try{
 const p=await b.newPage({hasTouch:true,isMobile:true,deviceScaleFactor:1.25,viewport:{width:390,height:825},reducedMotion:'reduce'});
 p.setDefaultTimeout(8000);
 p.on('pageerror',e=>{errors.push(e.message);console.log('pageerror',e.message)});
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())});
 const url=require('url').pathToFileURL(path.resolve('build/island.html')).href;
 await p.context().setOffline(true);
 await p.addInitScript(()=>{
   window.IslandAndroid={
    progress:()=>sessionStorage.getItem('study')||'',
    keep:s=>{sessionStorage.setItem('study',s);return true},
    started:()=>window.booted=true,
    copy:s=>window.copied=s,
    exportBackup:()=>window.download=sessionStorage.getItem('study'),
    importBackup:()=>{window.willImport=true},
    takeBackup:()=>window.download
   }
 });
 const click=async a=>p.locator('[data-act="'+a+'"]:visible').first().tap();
 const shot=name=>p.screenshot({path:'build/'+name+'.png'});
 const screen=()=>p.evaluate(()=>address());
 const back=()=>p.evaluate(()=>islandBack());
 const db=()=>p.evaluate(()=>JSON.parse(IslandAndroid.progress()));
 await p.goto(url);
 assert(await p.evaluate(()=>new Promise(resolve=>{const img=new Image();img.onload=()=>resolve(img.naturalWidth>1000);img.onerror=()=>resolve(false);img.src='hills.png'})));
 assert(await p.evaluate(()=>!!window.booted));
 assert.equal(await p.locator('.brand span').innerText(),'码小课');
 assert((await p.title()).includes('码小课'));
 await click('settings');
 assert.equal(await p.locator('.appInfo').innerText(),'码小课 · 安卓版 1.0.1');
 await click('close');
 await shot('start');
 await p.locator('.start').tap();
 assert.equal(await screen(),'learn:3-0');
 await click('lab');await click('step:1');await p.locator('dialog .copy').tap();
 assert.match(await p.evaluate(()=>window.copied),/Happy coding!/);
 assert(await back());assert.equal(await screen(),'learn:3-0');
 await click('learn:1-0');
 await click('copy');assert.match(await p.evaluate(()=>window.copied),/std::cout/);
 await click('star:1-0');
 await p.locator('.noteBox summary').tap();await p.locator('textarea').fill('安卓测试✍ <h2>不会变成代码</h2>');await p.locator('textarea').blur();
 await click('choose:1-0:1');await click('submit:1-0');
 assert.deepEqual((await db()).wrong,['1-0']);
 await click('retry:1-0');await click('choose:1-0:0');await click('submit:1-0');
 assert((await db()).done['1-0']);assert.equal((await db()).wrong.length,0);
 await p.reload();assert.equal(await screen(),'home');
 assert.equal((await db()).stars[0],'1-0');
 await click('notes');await p.locator('.notelink').tap();
 assert((await p.locator('textarea').inputValue()).includes('安卓测试'));
 assert(await back());assert.equal(await screen(),'notes');
 assert(await back());assert.equal(await screen(),'home');assert(!(await back()));
 await p.evaluate(()=>launchIsland('daily'));assert.equal(await screen(),'daily');
 const today=await p.evaluate(()=>today);
 for(const i of [2,1,0,3])await click('lang:'+i);
 await click('choose:'+today+':0');await click('submit:'+today);
 assert.equal((await db()).solved[today],today);
 await click('plan');await click('editPlan');await click('option:focus:0');await click('option:pace:3');await click('option:day:6');await click('savePlan');
 assert.equal((await db()).focus,0);assert.equal((await db()).pace,3);
 await p.evaluate(()=>launchIsland('resume'));assert.equal(await screen(),'learn:0-0');
 await click('settings');await p.fill('#nickname','小林');await p.locator('#wrapCode').uncheck();await click('saveName');
 assert.equal((await db()).wrapCode,false);
 await click('settings');await click('export');
 await p.fill('#nickname','新用户');await click('saveName');await click('settings');await click('import');
 await p.evaluate(()=>readIslandBackup());await click('restore');assert.equal((await db()).name,'小林');
 const legacy=JSON.parse(fs.readFileSync('../test-backup.json','utf8'));
 await p.evaluate(s=>{window.download=s;readIslandBackup()},JSON.stringify(legacy));await click('restore');assert.equal((await db()).name,legacy.name);
 await p.evaluate(()=>{window.download='invalid';readIslandBackup()});assert(await p.locator('#error').innerText());await back();
 await click('search');await p.fill('#query','指针');await p.locator('.searchRow').first().tap();
 assert((await screen()).startsWith('learn:0-'));
 console.log('Android UI and mock native bridge passed: backup/restore, notes, quiz/retry, plan, language, navigation, shortcuts.');
 const report=await p.evaluate(()=>{
   const result=[];
   for(const x of lessons){jump('learn:'+x.id);if(!document.querySelector('.reading .code')||!document.querySelector('.quiz'))result.push(x.id)}
   for(let n=0;n<31;n++){
     for(let i=0;i<4;i++){const d=challenge(offset(today,-n),i);if(!d.code||!d.opts[0])result.push(d.id)}
   }
   return result
 });
 assert.deepEqual(report,[]);
 for(const w of [320,360,390,430,720]){
   await p.setViewportSize({width:w,height:825});
   for(const route of ['home','courses','course:0','learn:2-0','learn:1-17','archive','plan','daily','notes']){
     const dims=await p.evaluate(s=>{jump(s);return [innerWidth,document.documentElement.scrollWidth,...Array.from(document.querySelectorAll('pre'),e=>e.scrollWidth-e.clientWidth)]},route);
     if(dims[1]-dims[0]>1||dims.slice(2).some(n=>n>2))errors.push('overflow '+w+' '+route+' '+JSON.stringify(dims));
     if(w===390&&route==='learn:1-17')await shot('lesson');
   }
 }
 assert.deepEqual(errors,[]);console.log('All 72 lessons, 124 daily challenge samples, 45 layouts verified.');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
