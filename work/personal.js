function planner(){
 const {goal,count}=todayWork();
 const tasks=courses[db.focus].filter(x=>db.done[x.id]===today);
 const future=courses[db.focus].filter(x=>!db.done[x.id]);
 const first=nextUp(db.focus);
 future.sort((a,b)=>(b===first)-(a===first));
 const dates=[];
 for(let i=0;i<49&&dates.length<5;i++)if(isPlanned(offset(today,i)))dates.push(offset(today,i));
 const planRows=dates.map(d=>{
   const sections=d===today?[...tasks,...future.splice(0,Math.max(0,goal-count))]:future.splice(0,db.pace);
   if(!sections.length&&!db.extra)return '';
   return `<div class="schedule"><strong>${d===today?'今天':cnDay(d)}<small>周${days[weekday(d)]}</small></strong><div>${sections.map(x=>button('learn:'+x.id,icon(db.done[x.id]?'circle-check':'circle',16)+section(x.i)+'　'+x.title,'scheduled '+(db.done[x.id]?'done':''))).join('')}
   ${db.extra?(d===today?button('daily',icon(db.solved[d]?'circle-check':'circle',16)+'每日一题','scheduled '+(db.solved[d]?'done':'')):'<span class="scheduled">'+icon('circle',16)+'每日一题</span>'):''}</div></div>`;
 }).join('');
 return titleblock('学习计划','答对随堂练习即可完成小节。未学完的内容会自动顺延。',button('editPlan',icon('sliders-horizontal',17)+'调整计划','primary'))+
 `<div class="planning"><div><div class="panel banner"><div class="row">${logo(db.focus,53)}<div><h2>${languages[db.focus]}</h2><p>每周 ${db.days.length} 天 · 每天 ${db.pace} 小节 · ${dateEta()}</p></div></div>${ring(percent(db.focus))}</div>
 <div class="panel spaced">${heading('近期安排','book',link('course:'+db.focus,'课程目录'))}${planRows||'<p class="sub">已学完这门课程，调整计划就可以开始新课程。</p>'}</div></div>
 <div><div class="panel week">${heading('本周学习','cal')}${weekstrip(today)}<div class="tasks">${taskRows()}</div></div>
 <div class="panel stats"><h3>学习记录</h3><div class="row between">${[['连续学习',streak(),'天'],['学完小节',Object.keys(db.done).length,'节'],['每日答对',Object.keys(db.solved).length,'题']].map(([title,v,u])=>'<div><strong>'+v+'</strong> '+u+'<small>'+title+'</small></div>').join('')}</div></div>
 <p class="sub">学完小节或答对当天的每日一题，即可点亮当天。补练不会改变往日的打卡记录。</p></div></div>`;
}
function notebook(tab){
 const sets=[['notes','笔记',Object.keys(db.notes).reverse()],['stars','收藏',db.stars],['wrong','错题',db.wrong]];
 const cur=sets.find(i=>i[0]===tab)||sets[0];
 return titleblock('我的笔记','在课程中记录想法、收藏小节，或重新练习答错的题目。',compact('search','search','搜索笔记'))+
 '<div class="tabs">'+sets.map(([id,label,items])=>button('notes:'+id,label+' ('+items.length+')',id===cur[0]?'on':'')).join('')+'</div>'+
 (cur[2].length?'<div class="notelist">'+cur[2].map(id=>{
   let x=lesson(id),d=x?null:challenge(id,tabLang);
   return `<div class="panel noteItem">${button(x?'learn:'+id:'daily:'+id,(x?logo(x.l,36):pixel('trophy',34))+'<div><strong>'+esc(x?info(x):cnDay(id)+' · '+d.title)+'</strong><p>'+esc(tab==='wrong'?(x||d).question:db.notes[id]||x.intro)+'</p></div>','notelink')}${tab==='wrong'?link(x?'learn:'+id:'daily:'+id,'再练一次'):tab==='stars'?star(id):compact('deleteNote:'+id,'trash-2','删除笔记')}</div>`;
 }).join('')+'</div>':`<div class="panel empty">${pixel('cat',58)}<h3>${({notes:'还没有笔记',stars:'还没有收藏',wrong:'暂时没有需要重练的题目'})[cur[0]]}</h3><p>${({notes:'在小节的「我的笔记」里写下想法，这里就会自动收录。',stars:'在小节标题旁点击书签，就能快速回到那一节。',wrong:'答错的题目会自动出现在这里，答对后自动移出。'})[cur[0]]}</p>${primary(cur[0]==='wrong'?'daily':'courses',cur[0]==='wrong'?'每日一题':'浏览课程')}</div>`);
}
const dialog=$('#modal');
function modal(title,body,cls=''){
 if(dialog.contains($('#toast')))document.body.append($('#toast'));
 dialog.className=cls;
 dialog.innerHTML=`<div class="row between"><h2>${title}</h2>${compact('close','x','关闭')}</div>${body}`;
 if(!dialog.open)dialog.showModal();
 document.body.classList.add('modalOpen');
}
function closeModal(){if(dialog.open)dialog.close();document.body.classList.remove('modalOpen')}
dialog.addEventListener('close',()=>{if(!dialog.open){document.body.classList.remove('modalOpen');if(dialog.contains($('#toast')))document.body.append($('#toast'));dialog.replaceChildren()}});
dialog.addEventListener('click',e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal()}});
function editPlan(){
 modal('调整学习计划',`<div class="fields">
 <label>主修课程</label><div class="choices languages">${languages.map((s,l)=>button('option:focus:'+l,logo(l,23)+s,draft.focus===l?'on':'')).join('')}</div>
 <label>每天的小节数</label><div class="choices">${[1,2,3,4].map(n=>button('option:pace:'+n,n+' 节',draft.pace===n?'on':'')).join('')}</div>
 <label>每周学习日</label><div class="choices">${days.map((v,i)=>button('option:day:'+i,v,draft.days.includes(i)?'on':'')).join('')}</div>
 <label class="checkLine"><input id="extra" type="checkbox" ${draft.extra?'checked':''}> 把每日一题加入计划</label></div>
 <p class="sub">学习计划从今天开始。切换课程会保留原有进度。</p>
 <div class="actions">${button('close','取消','outline')}${button('savePlan','保存计划','primary')}</div>`);
}
function viewDate(d){
 const future=d>today;
 const x=lessons.filter(x=>db.done[x.id]===d);
 modal(cnDay(d)+' · 周'+days[weekday(d)],`<p class="intro">${future?isPlanned(d)?languages[db.focus]+' · 计划学习 '+db.pace+' 小节'+(db.extra?'，完成每日一题。':'。'):'休息日，可以自由学习。':x.length?'这一天学完了 '+x.length+' 个小节。':'这一天还没有学完的小节。'}</p>
 ${future?'':x.map(x=>link('learn:'+x.id,info(x))).join('')+'<div class="spaced">'+link('daily:'+d,'每日一题 · '+(db.solved[d]?(db.solved[d]===d?'已答对':'已补练'):'去练习'))+'</div>'}
 <div class="actions">${primary('plan','查看学习计划')}</div>`);
}
function openSearch(){
 modal('搜索课程与笔记','<div class="searchField">'+icon('search')+'<input type="search" id="query" placeholder="试试「循环」「指针」或「Python」" autocomplete="off"></div><div id="results"></div>','searchModal');
 search('');$('#query').focus();
}
function search(s){
 let terms=s.toLowerCase().trim().split(/\s+/);
 const found=lessons.filter(x=>terms.every(v=>[info(x),catalogs[x.l][Math.floor(x.i/3)],x.intro,x.detail,db.notes[x.id]||''].join(' ').toLowerCase().includes(v)));
 $('#results').innerHTML=(s.trim()?'<p class="sub">找到 '+found.length+' 个小节</p>':'<p class="sub">推荐学习</p>')+
 (s.trim()?found:languages.map((_,l)=>nextUp(l))).map(x=>button('learn:'+x.id,logo(x.l,26)+esc(info(x))+icon('chevron-right',15),'searchRow')).join('')+(found.length?'':'<p>换个关键词试试。</p>');
}
function settings(){
 modal('个人设置',`<div class="fields"><label for="nickname">昵称</label><input id="nickname" maxlength="8" value="${esc(db.name)}" placeholder="同学"><p class="sub">学习记录、计划与笔记保存在当前浏览器。更换浏览器、移动文件或清除数据前，请先导出备份。</p>
 <div class="row wrap">${button('export',icon('download',16)+'导出备份','outline')}${button('import',icon('upload',16)+'导入备份','outline')}</div>
 <input type="file" id="file" accept=".json,application/json" hidden><div id="error" role="alert"></div>
 </div><div class="actions">${button('close','取消','outline')}${button('saveName','保存设置','primary')}</div>`)
}
function backup(){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([JSON.stringify(db,null,2)],{type:'application/json'}));
 a.href=url;a.download='码上岛-'+today+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),3000);
}
let imported;
const ints=(i,max)=>Number.isInteger(i)&&i>=0&&i<max;
function validate(s){
 const ensure=b=>{if(!b)throw new Error('文件不是有效的码上岛备份')};
 const keys=(obj,f)=>{ensure(obj&&typeof obj==='object'&&!Array.isArray(obj));Object.entries(obj).forEach(([k,v])=>ensure(f(k,v)))};
 ensure(s.version===1&&typeof s.name==='string'&&s.name.length<=8&&ints(s.focus,4)&&ints(s.pace-1,4)&&typeof s.extra==='boolean');
 ensure(Array.isArray(s.days)&&s.days.length>0&&new Set(s.days).size===s.days.length&&s.days.every(i=>ints(i,7)));
 ensure(Array.isArray(s.stars)&&s.stars.every(lesson)&&Array.isArray(s.wrong)&&s.wrong.every(k=>lesson(k)||checkDay(k)));
 keys(s.notes,(k,v)=>lesson(k)&&typeof v==='string'&&v.length<=5000);
 keys(s.done,(k,v)=>lesson(k)&&checkDay(v));keys(s.solved,(k,v)=>checkDay(k)&&checkDay(v));
 keys(s.recent,(k,v)=>String(lesson(v)?.l)===k&&!!lesson(v));
 const out=blank();for(const k of ['name','focus','pace','days','extra','stars','wrong','notes','done','solved','recent'])out[k]=s[k];return out;
}
async function importFile(file){
 if(!file)return;
 try{
  if(file.size>4000000)throw new Error();
  imported=validate(JSON.parse(await file.text()));
  modal('恢复备份',`<p class="intro">备份包含 ${Object.keys(imported.done).length} 条小节进度、${Object.keys(imported.solved).length} 道每日一题记录和 ${Object.keys(imported.notes).length} 篇笔记。导入将覆盖当前记录，请先确认已保留需要的数据。</p><div class="actions">${button('close','取消','outline')}${button('restore','确认恢复','primary')}</div>`);
 }catch{if($('#error'))$('#error').textContent='无法读取此文件，请选择由码上岛导出的 JSON 备份。'}
}
function redrawQuiz(x){
 const d=!lesson(x.id);
 $('.quiz').outerHTML=quiz(x,d);
 if($('.quiz .explain'))$('.quiz .explain').scrollIntoView({block:'nearest',behavior:'smooth'});
}
function setAnswer(id){
 const x=lesson(id)||challenge(id,tabLang);if(!chosen[id])return;
 const win=chosen[id]===x.opts[0];
 feedback[id]=win?'ok':'bad';db.wrong=db.wrong.filter(k=>k!==id);
 if(win){
   if(lesson(id))db.done[id]=today;
   else db.solved[id]=today;
   save();draw(false);
   $('.quiz .actions').scrollIntoView({block:'nearest',behavior:'smooth'});
   toast(lesson(id)?'小节已完成，进度已更新':id===today?'今日挑战完成！':'补练完成！');
 }else{
   db.wrong.unshift(id);save();redrawQuiz(x)
 }
}
async function copyCode(){
 const code=dialog.open&&dialog.className==='lab'?experiment(activeLab.x,activeLab.value).code:page==='learn'?lesson(route[1]).code:challenge(route[1]||today,tabLang).code;
 try{await navigator.clipboard.writeText(code);toast('代码已复制')}
 catch{
  const t=document.createElement('textarea');t.value=code;t.style.position='fixed';t.style.top='0';document.body.append(t);t.select();const ok=document.execCommand('copy');t.remove();toast(ok?'代码已复制':'请选中代码手动复制')
 }
}
document.addEventListener('click',e=>{
 const trigger=e.target.closest('[data-act]');if(!trigger)return;
 const a=trigger.dataset.act,[cmd,v,w]=a.split(':'),n=Number(v);
 if(['home','courses','course','learn','daily','archive','plan','notes'].includes(cmd)){
   if(page==='notes'&&route[1]==='wrong'){delete chosen[v];delete feedback[v]}
   closeModal();jump(a);return;
 }
 switch(cmd){
  case 'settings':settings();break;
  case 'saveName':db.name=$('#nickname').value.trim()||'同学';save();closeModal();draw(false);toast('设置已保存');break;
  case 'export':backup();break;
  case 'import':$('#file').click();break;
  case 'restore':db=imported;chosen={};feedback={};tabLang=db.focus;save();closeModal();jump('home');toast('学习记录已恢复');break;
  case 'search':openSearch();break;
  case 'close':closeModal();break;
  case 'focus':db.focus=n;tabLang=n;save();draw(false);toast('已将 '+languages[n]+' 设为计划课程');break;
  case 'editPlan':draft={focus:db.focus,pace:db.pace,extra:db.extra,days:[...db.days]};editPlan();break;
  case 'option':
    draft.extra=$('#extra').checked;
    if(v==='day'){
      if(draft.days.includes(+w)){if(draft.days.length===1){toast('请至少保留一个学习日');return}draft.days=draft.days.filter(i=>i!==+w)}
      else draft.days.push(+w)
    }else draft[v]=+w;
    editPlan();break;
  case 'savePlan':draft.extra=$('#extra').checked;Object.assign(db,draft);save();tabLang=db.focus;closeModal();draw(false);toast('学习计划已更新');break;
  case 'date':viewDate(v);break;
  case 'star':{
   const on=!db.stars.includes(v);
   db.stars=on?[v,...db.stars]:db.stars.filter(k=>k!==v);save();
   if(page==='learn')trigger.outerHTML=star(v);else draw(false);
   toast(on?'已添加到「我的笔记 · 收藏」':'已取消收藏');break;
  }
  case 'deleteNote':modal('删除这篇笔记？','<p class="intro">只会删除笔记文字，课程进度和收藏会保留。</p><div class="actions">'+button('close','取消','outline')+button('confirmDelete:'+v,'确认删除','primary danger')+'</div>');break;
  case 'confirmDelete':delete db.notes[v];save();closeModal();draw(false);break;
  case 'lang':tabLang=n;reveals[route[1]||today]=$('.hint').open;draw(false);break;
  case 'lab':openLab();break;
  case 'step':$('#param').value=activeLab.value+n;refreshLab();break;
  case 'copy':copyCode();break;
  case 'choose':{const x=lesson(v)||challenge(v,tabLang);chosen[v]=x.opts[+w];delete feedback[v];redrawQuiz(x);break}
  case 'retry':delete chosen[v];delete feedback[v];redrawQuiz(lesson(v)||challenge(v,tabLang));break;
  case 'submit':setAnswer(v);break;
 }
});
document.addEventListener('input',e=>{
 const t=e.target;
 if(t.id==='query')search(t.value);
 if(t.id==='param')refreshLab();
 if(t.dataset.note){
  const id=t.dataset.note;
  if(t.value.trim())db.notes[id]=t.value;else delete db.notes[id];
  save();$('#saveHint').textContent=saveOK?'已保存':'保存失败';
 }
});
document.addEventListener('change',e=>{if(e.target.id==='file')importFile(e.target.files[0])});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.id==='nickname')document.querySelector('[data-act="saveName"]').click();
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();openSearch()}
});
window.addEventListener('hashchange',()=>{closeModal();draw();if(page==='learn'&&$('.now')){const el=$('.now');$('.sidemenu').scrollTop=el.offsetTop-150}});
function rollover(){
 const d=stamp(new Date());
 if(today!==d&&!dialog.open){today=d;draw(false)}
}
setInterval(rollover,30000);
window.addEventListener('focus',rollover);
window.addEventListener('storage',e=>{if(e.key===storeKey&&e.newValue&&!dialog.open){try{db=validate(JSON.parse(e.newValue));draw(false)}catch{}}});
draw();
