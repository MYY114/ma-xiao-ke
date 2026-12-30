let job=null;
function chooseLanguage(){
 modal('切换学习语言',`<p class="sub">课程、计划、笔记和编程记录按语言分别保存。</p><div class="langList">${languages.map((name,l)=>button('switchTo:'+l,logo(l,39)+'<span><strong>'+name+'</strong><small>已学 '+Object.keys(profiles[l].done).length+' / 54 小节</small></span>'+icon(l===db.focus?'circle-check':'chevron-right',21),l===db.focus?'selected':'')).join('')}</div>`);
}
function courseCards(){
 const l=db.focus,p=percent(l),x=nextUp(l),i=Math.floor(x.i/3);
 return `<div class="panel shelf" style="--accent:${colors[l]}">
 ${button('courses',`<div><strong>第 ${i+1} 章　${catalogs[l][i]}</strong><small>共 18 章 · 已学 ${completeCount(l)} / 54 小节</small></div>${ring(p)}`,'shelfHead')}
 ${courses[l].slice(i*3,i*3+3).map(v=>button('learn:'+v.id,icon(db.done[v.id]?'circle-check':v===x?'play':'circle',16)+'<span>'+section(v.i)+'　'+v.title+'</span>'+icon('chevron-right',15),'lessonRow '+(db.done[v.id]?'passed':v===x?'now':''))).join('')}</div>`;
}
function draw(scroll=true){
 if(job)endRun();
 document.body.classList.toggle('softWrap',db.wrapCode!==false);
 route=address().split(':');page=route[0];group=({learn:'courses',course:'courses',archive:'daily',practice:'courses',try:'compiler'})[page]||page;
 if(!navigation.some(n=>n[0]===group)&&group!=='notes'){page=group='home'}
 let body;
 if(page==='home')body=home();
 if(page==='courses'||page==='course')body=showCourse(db.focus);
 if(page==='learn')body=reader(lesson(route[1]));
 if(['daily','practice','compiler','try'].includes(page))body=editorPage();
 if(page==='archive')body=archive();
 if(page==='plan')body=planner();
 if(page==='notes')body=notebook(route[1]||'notes');
 $('#app').innerHTML=shell()+`<main class="container ${page}">${!saveOK?'<div class="warn">保存失败，请及时导出备份。</div>':''}${body}</main>`;
 document.title=(group==='notes'?'我的笔记':navigation.find(n=>n[0]===group)[1])+' · 码小课';
 if(scroll)window.scrollTo(0,0);
}
function exerciseLink(x){
 const next=courses[x.l][x.i+1],passed=db.done[x.id];
 return `<div class="quiz"><h3>编程练习 ${passed?'<span class="chip">已通过</span>':''}</h3><p>${esc(x.desc)}</p><div class="actions">${button('practice:'+x.id,icon('square-terminal',17)+(passed?'重新练习':'动手写代码'),passed?'outline':'primary')}${passed?primary(next?'learn:'+next.id:'courses',next?'下一节':'返回目录'):''}</div></div>`;
}
function challenge(d){
 const day=Math.floor(Date.parse(d+'T00:00:00Z')/86400000);
 const q=questions[(day*13+db.focus*5)%questions.length];
 return {...q,id:d,l:db.focus,question:q.desc};
}
function archive(){
 return titleblock('往期题目','近 36 天 · 每题都需编写程序',link('daily','回到今天'))+`<div class="panel list">${questions.map((_,i)=>{
 const d=offset(today,-i),x=challenge(d);
 return button('daily:'+d,`<small>${i?cnDay(d):'今天'}</small><strong>${x.title}</strong><span>${x.tag}</span><em class="${db.solved[d]?'green':''}">${db.solved[d]?'已通过':'去练习'}</em>${icon('chevron-right',16)}`,'listRow')}).join('')}</div>`;
}
function examples(test){
 return `<div class="samples">${['输入','输出'].map((t,i)=>`<div><b>样例${t}</b><pre>${esc(i?test.expected:test.input)}</pre></div>`).join('')}</div>`;
}
