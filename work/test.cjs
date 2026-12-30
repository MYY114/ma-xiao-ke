const {chromium}=require('playwright-core'),path=require('path'),assert=require('node:assert/strict'),{pathToFileURL}=require('url');
(async()=>{
 const b=await chromium.launch({channel:'msedge',headless:true,args:['--disable-background-networking','--no-first-run']});
 try{
 const p=await b.newPage({viewport:{width:1366,height:835},acceptDownloads:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(15000);
 const errors=[];p.on('pageerror',e=>{errors.push(e.message);console.log('ERROR',e.message)});
 const url=pathToFileURL(path.resolve(__dirname,'../outputs/码上岛.html')).href;
 await p.goto(url);
 const db=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('codisle:1')));
 const click=async a=>await p.locator('[data-act="'+a+'"]:visible').first().click();
 const waitPage=async a=>p.waitForSelector('main.'+a);
 const go=async a=>{await p.evaluate(s=>location.hash=s,a);await p.waitForFunction(s=>document.querySelector('main.'+s.split(':')[0])&&location.hash==='#'+s,a);await p.waitForTimeout(70)};
 const shot=async name=>p.screenshot({path:path.resolve(__dirname,name+'.png'),fullPage:true});
 await shot('desktop');await p.locator('.start').click();await waitPage('learn');
 await click('lab');await click('step:1');assert.equal(await p.locator('dialog samp').innerText(),'Code Island');await shot('lab');await click('close');
 const total=await p.evaluate(()=>{let t=0;for(const x of lessons.filter(x=>x.i<12)){const [,min,max,v]=labs[x.i];const view=experiment(x,v);if(view.code!==x.code||view.output!==x.output)throw Error('Mismatch '+x.id);for(let n=min;n<=max;n++){const test=experiment(x,n);if(n!==v&&x.code===test.code)throw Error('Not updated '+x.id);t++}}return t});
 console.log('Experiments checked',total)
 await click('star:3-0');
 await p.locator('.noteBox summary').click();await p.locator('[data-note]').fill('变量 <test> & "Python" 测试');
 await click('learn:1-0');await p.locator('[data-note="1-0"]').waitFor({state:'attached'});assert((await p.locator('pre').innerText()).includes('std::cout'));
 await click('learn:3-0');await p.locator('[data-note="3-0"]').waitFor({state:'attached'});
 await click('choose:3-0:1');await click('submit:3-0');
 assert.deepEqual((await db()).wrong,['3-0']);await click('notes');await waitPage('notes');await click('notes:wrong');await p.locator('.noteItem .link').click();await waitPage('learn');
 assert.equal(await p.locator('.explain').count(),0);await click('choose:3-0:0');await click('submit:3-0');
 assert((await db()).done['3-0']);assert.equal((await db()).wrong.length,0);
 await p.reload();assert((await p.locator('[data-note]').inputValue()).includes('<test>'));
 await click('home');await waitPage('home');assert((await p.locator('.start').getAttribute('data-act'))==='learn:3-1');
 assert((await p.locator('.streak').innerText()).includes('1'));
 console.log('Lesson, multi-language view, bookmarks, notes, mistake review & progress passed');
 await click('daily');await waitPage('daily');const today=await p.evaluate(()=>today);
 for(const l of [0,1,2,3])await click('lang:'+l);
 await click('choose:'+today+':0');await click('submit:'+today);assert((await db()).solved[today]===today);
 await click('archive');await waitPage('archive');assert.equal(await p.locator('.listRow').count(),18);
 await p.locator('.listRow').nth(1).click();await waitPage('daily');const day=new URL(p.url()).hash.split(':')[1];
 await click('choose:'+day+':0');await click('submit:'+day);
 assert((await p.locator('.streak strong').innerText())==='1');
 await click('plan');await waitPage('plan');await click('editPlan');await click('option:focus:1');await click('option:pace:3');await click('option:day:6');await click('savePlan');
 assert.equal((await db()).focus,1);assert.equal((await db()).pace,3);assert.equal((await db()).days.length,6);
 console.log('Daily, make-up, streak and schedule passed');
 await click('search');await p.fill('#query','指针');assert((await p.locator('.searchRow').count())>1);await p.locator('.searchRow').first().click();await waitPage('learn');
 await click('settings');await p.fill('#nickname','小岛');await click('saveName');await click('settings');
 const download=p.waitForEvent('download');await click('export');const dest=path.resolve(__dirname,'test-backup.json');await (await download).saveAs(dest);
 await p.fill('#nickname','小明');await click('saveName');await click('settings');await p.setInputFiles('#file',dest);await click('restore');await waitPage('home');
 assert.equal((await db()).name,'小岛');assert.equal((await db()).stars[0],'3-0');
 console.log('Search and export/import passed');
 await p.evaluate(()=>localStorage.clear());await p.reload();
 for(const width of [320,390,550,768,950,1120,1440]){
   await p.setViewportSize({width,height:840});
   for(const r of ['home','courses','course:1','learn:0-17','learn:2-17','daily','plan','archive','notes']){
      await go(r);
      const diff=await p.evaluate(()=>document.documentElement.scrollWidth-window.innerWidth);
      if(diff>1)errors.push('Overflow '+width+' '+r+' '+diff);
      if(width===390&&r==='home')await shot('mobile');
      if(width===390&&r==='learn:0-17')await shot('mobLesson');
   }
 }
 assert.deepEqual(errors,[]);console.log('All layout checks passed');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
