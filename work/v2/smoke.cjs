const {begin}=require('./engtest.cjs'),assert=require('node:assert/strict');
begin(async p=>{
 p.setDefaultTimeout(4000);
 const click=async a=>p.locator('[data-act="'+a+'"]').first().click();
 const shot=async s=>p.screenshot({path:__dirname+'/'+s+'.png'});
 console.log(await p.evaluate(()=>[window.booted,document.body.innerText.slice(0,400)]));await shot('home');
 assert(await p.evaluate(()=>window.booted));
 await click('languages');await shot('switch');await click('switchTo:0');await click('courses');
 assert.equal(await p.locator('.chaptergrid .chapter').count(),18);
 await click('learn:0-18');await shot('read');await click('try:0-18');await shot('sample');console.log('sample',await p.locator('#source').inputValue());
 await click('home');await click('daily');await shot('day');console.log('daily',await p.locator('main').innerText());
 await click('compiler');await shot('free');
 await click('plan');await click('editPlan');await click('option:pace:4');await click('savePlan');await click('languages');await click('switchTo:3');
 assert.equal(await p.evaluate(()=>db.pace),2);
 await p.reload();assert.equal(await p.evaluate(()=>db.focus),3);
 await click('languages');await click('switchTo:0');assert.equal(await p.evaluate(()=>db.pace),4);
 for(let w of [320,390,600,780]){
  await p.setViewportSize({width:w,height:810});
  const over=await p.evaluate(()=>{
   let issues=[];
   for(let a of ['home','courses','learn:0-0','learn:0-49','learn:0-12','daily','plan','compiler','notes','practice:0-51','archive','try:0-22']){
    jump(a);if(document.documentElement.scrollWidth>innerWidth+1)issues.push(a+' '+document.documentElement.scrollWidth);
   }return issues;
  });
  console.log('overflow',w,over);
 }
}).catch(e=>{console.error(e);process.exitCode=1})
