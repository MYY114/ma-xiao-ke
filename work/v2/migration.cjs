const {begin}=require('./engtest.cjs'),assert=require('node:assert/strict');
begin(async p=>{
 const old={version:1,name:'小白',focus:0,pace:3,days:[1,2,4],extra:true,done:{'0-2':'2026-12-11','1-3':'2026-12-20','3-6':'2026-12-10'},notes:{'0-2':'这里是我的笔记','1-4':'C++'},stars:['0-4','2-11'],solved:{'2026-12-12':'2026-12-12'},wrong:['1-2','2026-12-24'],latest:'1-3',viewed:[],recent:{0:'0-2',1:'1-3'},wrapCode:false};
 await p.evaluate(x=>localStorage.setItem('demo',JSON.stringify(x)),old);await p.reload();
 const bundle=await p.evaluate(()=>{save();return JSON.parse(localStorage.getItem('demo'))});
 assert.equal(bundle.focus,0);assert.equal(bundle.version,2);const s=bundle.profiles;
 assert.deepEqual(s[0].notes,{'0-2':'这里是我的笔记'});assert.deepEqual(s[0].done,{'0-2':'2026-12-11'});assert.deepEqual(s[0].stars,['0-4']);assert.equal(s[0].pace,3);
 assert.deepEqual(s[0].legacySolved,old.solved);
 assert.equal(s[1].notes['1-4'],'C++');assert.deepEqual(s[1].wrong,['1-2']);assert.deepEqual(s[1].done,{'1-3':'2026-12-20'});
 assert.deepEqual(s[2].stars,['2-11']);assert.equal(s[3].done['3-6'],'2026-12-10');
 for(const prof of s){assert.equal(prof.wrapCode,false);assert.equal(prof.name,old.name)}
 const result=await p.evaluate(()=>{
  let count=0,coverage=[];
  for(let l=0;l<4;l++){
   db=profiles[l];tabLang=l;
   for(let x of courses[l]){jump('learn:'+x.id);if(!document.querySelector('.pit')||!document.querySelector('.code')||!document.querySelector('.quiz')||document.querySelector('main').innerText.includes('undefined'))throw Error('problem '+x.id);count++}
   const ids=new Set();
   for(let d=0;d<36;d++){jump('daily:'+offset(today,-d));ids.add(editor.q.index);if(!$('#source')||$('.option'))throw Error('daily');}
   coverage.push(ids.size)
  }
  return {count,coverage}
 });
 assert.deepEqual(result,{count:216,coverage:[36,36,36,36]});
 console.log('PASS migration, lessons and daily coverage',result);
}).catch(e=>{console.error(e);process.exitCode=1})
