const {begin}=require('./engtest.cjs'),assert=require('node:assert/strict');
begin(async p=>{
 p.setDefaultTimeout(4500);
 const click=async a=>p.locator('[data-act="'+a+'"]').first().click();
 const shot=async s=>p.screenshot({path:__dirname+'/'+s+'.png'});
 const code=async s=>p.fill('#source',s);
 const grade=async (action='grade')=>{
  await click(action);await p.waitForFunction(()=>!job,null,{timeout:105000});
  const msg=await p.innerText('#verdict');console.log(msg.slice(0,250));return msg;
 };
 const solve=async()=>{await code(await p.evaluate(()=>courses[db.focus][editor.q.i].code));assert.match(await grade(),/全部通过/)};
 await click('daily');
 await code('print(-99)');assert.match(await grade(),/输出不符/);await shot('wrong');
 assert.equal(await p.evaluate(()=>db.wrong.length),1);assert.equal(await p.evaluate(()=>!!db.solved[today]),false);
 await click('failedInput');await solve();await shot('correct');
 assert.equal(await p.evaluate(()=>db.wrong.length),0);
 await click('courses');await click('learn:3-18');await click('practice:3-18');
 await code('print(int(input())+int(input()))');await p.fill('#stdin','35\n-4');
 assert.match(await grade('runCode'),/31/);assert.equal(await p.evaluate(()=>!!db.done['3-18']),false);
 await solve();assert.equal(await p.evaluate(()=>!!db.done['3-18']),true);
 await click('compiler');await code('print(');assert.match(await grade('runCode'),/SyntaxError/);
 await code('while True: pass');await click('runCode');await click('stopCode');assert.match(await p.innerText('#verdict'),/已停止/);
 await code("print('仅 Python')");
 for(const l of [0,1,2]){
  await click('languages');await click('switchTo:'+l);await click('daily');assert.equal(await p.evaluate(()=>!!db.solved[today]),false);
  await solve();
 }
 await click('languages');await click('switchTo:3');await click('compiler');assert.equal(await p.inputValue('#source'),"print('仅 Python')");
 await click('settings');await click('export');
 await p.evaluate(()=>window.readIslandBackup());await click('restore');await p.reload();
 assert.equal(await p.evaluate(()=>profiles.filter(s=>s.solved[today]).length),4);
 assert.equal(await p.evaluate(()=>db.focus),3);assert.equal(await p.evaluate(()=>db.done['3-18']),await p.evaluate(()=>today));
 console.log('ALL UI JUDGING AND RESTORE PASSED');
}).catch(e=>{console.error(e);process.exitCode=1})
