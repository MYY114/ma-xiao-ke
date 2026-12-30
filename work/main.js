'use strict';
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const pad=n=>String(n).padStart(2,'0');
const stamp=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
let today=stamp(new Date());
function offset(day,n){
 const d=new Date(day+'T12:00:00');d.setDate(d.getDate()+n);return stamp(d);
}
const weekday=day=>(new Date(day+'T12:00:00').getDay()+6)%7;
const cnDay=d=>Number(d.slice(5,7))+' 月 '+Number(d.slice(-2))+' 日';
const days=[...'一二三四五六日'];
const section=i=>Math.floor(i/3)+1+'.'+(i%3+1);
const lessons=courses.flat(), lesson=id=>lessons.find(x=>x.id===id);
const storeKey='codisle:1';
const blank=()=>({version:1,name:'同学',focus:3,pace:2,days:[0,1,2,3,4,5,6],extra:true,done:{},notes:{},stars:[],solved:{},wrong:[],latest:'',viewed:[],recent:{}});
let db=blank(),saveOK=true;
try{const raw=localStorage.getItem(storeKey);if(raw)db={...db,...JSON.parse(raw)}}catch{saveOK=false}
function save(){
 try{localStorage.setItem(storeKey,JSON.stringify(db));saveOK=true}catch{saveOK=false;toast('浏览器不允许保存，请在个人设置中导出备份')}
}
let messageTimer;
function toast(s){const el=$('#toast');(dialog.open?dialog:document.body).append(el);el.textContent=s;el.classList.add('show');clearTimeout(messageTimer);messageTimer=setTimeout(()=>el.classList.remove('show'),2700)}
const completeCount=l=>courses[l].filter(x=>db.done[x.id]).length;
const percent=l=>Math.round(100*completeCount(l)/courses[l].length);
const doneOn=d=>Object.values(db.done).filter(day=>d===day).length;
const active=d=>doneOn(d)>0||db.solved[d]===d;
function streak(){
 let n=0,d=active(today)?today:offset(today,-1);
 while(active(d)&&n<100000){n++;d=offset(d,-1)}
 return n;
}
const isPlanned=d=>db.days.includes(weekday(d));
function nextUp(l){
 const read=lesson(db.recent[l]);
 return read&&!db.done[read.id]?read:courses[l].find(x=>!db.done[x.id])||courses[l][0];
}
function todayWork(d=today){
 const count=courses[db.focus].filter(x=>db.done[x.id]===d).length;
 const goal=Math.min(db.pace,18-completeCount(db.focus)+count);
 return {count,goal,ok:count>=goal&&(!db.extra||!!db.solved[d])};
}
function dateEta(){
 let remaining=18-completeCount(db.focus),date=today;
 if(!remaining)return '已学完';
 remaining-=isPlanned(today)?Math.max(0,db.pace-todayWork().count):0;
 for(let i=0;i<130&&remaining>0;i++){
   date=offset(date,1);if(isPlanned(date))remaining-=db.pace;
 }
 return date===today?'预计今天学完':'预计 '+cnDay(date)+' 学完';
}
const button=(a,h,cls='',attr='')=>`<button type="button" class="${cls}" data-act="${a}" ${attr}>${h}</button>`;
const compact=(a,name,label,cls='')=>button(a,icon(name,19),'iconBtn '+cls,'title="'+label+'" aria-label="'+label+'"');
const link=(a,h)=>button(a,h+icon('chevron-right',16),'link');
const primary=(a,h)=>button(a,h+icon('arrow-right',17),'primary');
const ring=(p)=>`<span class="ring" style="--p:${p}%"><b>${p}%</b></span>`;
const progress=(p)=>`<div class="bar"><i style="width:${p}%"></i></div>`;
const star=(id)=>compact('star:'+id,'bookmark',db.stars.includes(id)?'取消收藏':'收藏小节',db.stars.includes(id)?'selected':'');
const navigation=[['home','学习首页','house'],['courses','课程中心','book-open'],['daily','每日一题','trophy'],['plan','学习计划','calendar-days'],['notes','我的笔记','notebook-pen']];
let route=[],page,group,tabLang=db.focus,chosen={},feedback={},reveals={},draft,detailDate=today;
const address=()=>location.hash.slice(1)||'home';
function jump(a){
 if(address()===a){draw();window.scrollTo(0,0)}
 else location.hash=a;
}
function shell(){
 const navItems=navigation.map(([id,name,ic])=>button(id,icon(ic,20)+name,group===id?'navsel':'',group===id?'aria-current="page"':'')).join('');
 return `<header><div class="container topbar">
 ${button('home',pixel('island',43)+'<span>码上岛</span>','brand')}
 <nav aria-label="主导航">${navItems}</nav>
 <div class="tools">${compact('search','search','搜索课程与笔记','search')}
 <span class="divider"></span>${button('plan',pixel('flame',22)+'<strong>'+streak()+'</strong> 天','streak','title="连续学习天数"')}
 ${button('settings','<span class="avatar">'+pixel('cat',27)+'</span>'+icon('chevron-down',15),'profile','aria-label="个人设置与备份"')}</div>
 </div></header>`;
}
function draw(scroll=true){
 route=address().split(':');page=route[0];group=({learn:'courses',course:'courses',archive:'daily'})[page]||page;
 if(!navigation.some(n=>n[0]===group)){page=group='home'}
 let body;
 if(page==='home')body=home();
 if(page==='courses')body=allCourses();
 if(page==='course')body=showCourse(+route[1]);
 if(page==='learn')body=reader(lesson(route[1]));
 if(page==='daily')body=dailyPage(route[1]||today);
 if(page==='archive')body=archive();
 if(page==='plan')body=planner();
 if(page==='notes')body=notebook(route[1]||'notes');
 $('#app').innerHTML=shell()+`<main class="container ${page}">${!saveOK?'<div class="warn">进度暂时只能保存在当前页面，请在个人设置中导出备份。</div>':''}${body}</main>`;
 document.title=navigation.find(n=>n[0]===group)[1]+' · 码上岛';
 if(scroll)window.scrollTo(0,0);
}
const heading=(name,ico,act='')=>`<div class="heading"><h2>${pixel(ico,26)}${name}</h2>${act}</div>`;
const titleblock=(title,desc,action='')=>`<div class="titleblock"><div><h1>${title}</h1><p>${desc}</p></div>${action}</div>`;
const info=(x)=>languages[x.l]+' · '+section(x.i)+' '+x.title;
function courseCards(full=false){
 return `<div class="coursesGrid">${languages.map((name,l)=>{
 const p=percent(l),x=nextUp(l),num=completeCount(l);
 return button('course:'+l,`<div class="row">
 ${logo(l,51)}<div class="meta"><h3>${name}</h3><span>6 章 <em>·</em> 18 小节</span></div>${icon('chevron-right',18)}</div>
 ${full?'<p>'+['从整数运算到指针与结构体','从循环到容器与标准算法','从基础语法到类与 LINQ','从缩进规则到字典与推导式'][l]+'</p>':''}
 <div class="percent"><span>${num?'已完成 '+num+' 小节':'未开始'}</span><strong>${p}%</strong></div>
 ${progress(p)}${full?'<div class="nextline">'+(p===100?'重新学习':num?'继续学习':'从这里开始')+'<b>'+section(x.i)+' '+x.title+'</b></div>':''}`,'panel courseCard','style="--accent:'+colors[l]+'"')
 }).join('')}</div>`;
}
function home(){
 const hours=new Date().getHours(),hello=hours<6?'夜深了':hours<11?'早上好':hours<14?'中午好':hours<18?'下午好':'晚上好';
 const {count,goal,ok}=todayWork(),l=db.focus,x=nextUp(l),d=challenge(today,tabLang);
 const todo=goal-count,need=db.extra&&!db.solved[today],rest=!isPlanned(today);
 let greeting=rest?'今天是休息日，可以自由学习。':ok?'今天的计划已完成，给自己一点掌声吧！':(todo>0?'今天'+(count?'还需':'计划')+'学习 '+todo+' 小节'+(need?'，<span class="goal">完成 1 道挑战。</span>':'。'):'再完成每日一题，就能达成今天的目标了。');
 let target=!rest&&!ok&&todo<=0&&need?'daily':completeCount(l)===18?'courses':'learn:'+x.id;
 let cta=target==='daily'?'去挑战':target==='courses'?'选择课程':db.recent[l]||completeCount(l)?'继续学习':'开始学习';
 return `<section class="hero"><div>
 <h1>${hello}，${esc(db.name)}！${pixel('sparkle',36)}</h1>
 <p>${greeting}</p>
 ${button(target,icon('play',16)+cta,'primary start')}
 </div></section>
 <section class="mycourses">${heading('我的课程','book',link('courses','全部课程'))}${courseCards()}</section>
 <section class="lower">
 <div class="panel today">${heading('每日一题','trophy',link('archive','往期题目'))}
 <div class="teaser"><div class="topic"><div class="tags"><span class="chip ${d.level==='进阶'?'amber':''}">${d.level}</span><span>${d.tag}</span></div>
 <h3>${d.title}</h3><p>${d.desc}</p>
 ${primary('daily',db.solved[today]?'查看解析':'开始挑战')}</div>${chest()}</div></div>
 <div class="panel week">${heading('学习计划','cal',link('plan','查看计划'))}
 ${weekstrip(today)}
 <div class="tasks">${taskRows()}</div>
 </div></section>`;
}
function weekstrip(day){
 const first=offset(day,-weekday(day));
 return '<div class="weekstrip">'+days.map((w,i)=>{
 const d=offset(first,i-weekday(first)),sel=d===day;
 return button('date:'+d,`<span>周${w}</span><b>${active(d)?icon('check',16):+d.slice(-2)}</b>`,(sel?'current ':'')+(active(d)?'activeDay ':'')+(isPlanned(d)?'':'off'),'title="'+d+'"');
 }).join('')+'</div>';
}
function taskRows(d=today){
 let {count,goal}=todayWork(d);
 const l=db.focus;
 if(!isPlanned(d))return `<p class="rest">今天是休息日，已完成 ${doneOn(d)} 小节。${link('courses','自由学习')}</p>`;
 return button('learn:'+nextUp(l).id,icon(count>=goal?'circle-check':'circle',17)+languages[l]+' · '+(goal?'学习 '+goal+' 个小节':'全部小节已完成')+'<b>'+Math.min(count,goal)+' / '+goal+'</b>','task '+(count>=goal?'done':''))+(db.extra?button('daily',icon(db.solved[d]?'circle-check':'circle',17)+'完成每日一题<b>'+(db.solved[d]?1:0)+' / 1</b>','task '+(db.solved[d]?'done':'')):'');
}
function allCourses(){
 let n=Object.keys(db.done).length;
 return titleblock('课程中心','4 门语言 · 24 章 · 72 小节',button('search',icon('search')+'搜索课程','outline'))+courseCards(true)+`<section class="panel spaced">
 ${heading('同一知识点，四种写法','book')}
 <p class="sub">前四章可以随时切换语言，对照代码和讲解。已学完 ${n} / 72 小节。</p>
 <div class="matrix">${chapterNames.map((cn,j)=>`<div><h4>第 ${j+1} 章 · ${cn}</h4>${[0,1,2].map(i=>{const x=courses[db.focus][j*3+i];return button('learn:'+x.id,section(x.i)+'　'+x.title+icon('chevron-right',14),'matrixrow')}).join('')}</div>`).join('')}</div></section>`;
}
function lessonRows(l,id){
 return catalogs[l].map((n,i)=>`<div class="chapter"><h4>第 ${i+1} 章　${n}</h4>${courses[l].slice(i*3,i*3+3).map(x=>button('learn:'+x.id,icon(db.done[x.id]?'circle-check':'circle',16)+'<span>'+section(x.i)+'　'+x.title+'</span>'+icon('chevron-right',15),'lessonRow '+(db.done[x.id]?'passed ':'')+(id===x.id?'now':''))).join('')}</div>`).join('');
}
const back=(a,s)=>button(a,icon('arrow-left',16)+s,'back');
function showCourse(l){
 if(!courses[l])return allCourses();
 return back('courses','课程中心')+`<section class="panel banner"><div class="row">${logo(l,60)}<div><h1>${languages[l]}</h1><p>${versions[l]}　·　已学 ${completeCount(l)} / 18 小节</p></div></div>
 <div class="row">${db.focus===l?'<span class="accentText">当前计划</span>':button('focus:'+l,'设为计划课程','outline')}${primary('learn:'+nextUp(l).id,percent(l)===100?'重新学习':completeCount(l)||db.recent[l]?'继续学习':'开始学习')}</div></section>
 <div class="chaptergrid">${lessonRows(l)}</div>`;
}
const keyword=/\b(?:int|double|string|float|char|bool|for|if|in|else|while|continue|break|return|void|new|struct|class|var|public|private|static|using|auto|foreach|const|def|try|except|and|or|out|size_t|get|set)\b/;
function highlight(line){
 return line.split(/("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|#[a-z]+|\b[A-Za-z_]\w*\b|\b\d+(?:\.\d+)?\b)/g).map((s,i)=>{
 if(i%2===0)return esc(s);
 let type=/^['"]/.test(s)?'str':keyword.test(s)||s.startsWith('#')?'key':/^\d/.test(s)?'num':/^(print|printf|range|Console|WriteLine|puts|cout|main|std|len|sizeof|Add|Sum|Where)$/.test(s)?'func':'';
 return type?'<span class="'+type+'">'+esc(s)+'</span>':esc(s)
 }).join('');
}
function codeBox(x,showOutput=false,lab=false){
 const play=showOutput&&x.i<12&&!lab?button('lab',icon('sliders-horizontal',14)+'动手试试','copy experiment'):'';
 return `<div class="code"><div class="codeHead"><span>${versions[x.l]}</span><div class="row">${play}${button('copy',icon('copy',15)+'复制代码','copy')}</div></div><pre tabindex="0"><code>${x.code.split(nl).map((s,i)=>'<span class="cl" data-ln="'+(i+1)+'">'+highlight(s)+'</span>').join('')}</code></pre>
 ${showOutput?'<div class="output"><span>'+(lab?'推演结果':'运行结果')+'</span><samp>'+esc(x.output||'（无输出）')+'</samp></div>':''}</div>`;
}
function quiz(x,isDaily=false){
 const id=x.id,score=isDaily?db.solved[id]:db.done[id],state=feedback[id],good=!!score||state==='ok';
 const list=x.opts.slice();let seed=(isDaily?Number(id.replaceAll('-','')):19*x.i+7*x.l+1)%list.length;list.push(...list.splice(0,seed));
 const wrong=state==='bad'&&!score;
 const next=courses[x.l][x.i+1];
 const proceed=isDaily?button('learn:'+x.l+'-'+x.ref,'复习相关课程','outline')+primary('archive','更多练习'):primary(next?'learn:'+next.id:'course:'+x.l,next?'下一节':'返回课程');
 return `<div class="quiz">
 <div class="row between"><h3>${isDaily?'选择答案':'随堂练习'}</h3>${score?'<span class="chip">'+(isDaily?'已答对':'已完成')+'</span>':''}</div><p>${esc(x.question)}</p>
 <div class="options ${isDaily?'stack':''}">${list.map((s,i)=>button('choose:'+id+':'+x.opts.indexOf(s),'<b>'+String.fromCharCode(65+i)+'</b>'+esc(s),'option '+(good&&s===x.opts[0]?'correct':chosen[id]===s?(wrong?'incorrect':'picked'):''),good?'disabled':'aria-pressed="'+(chosen[id]===s)+'"')).join('')}</div>
 ${good||wrong?`<div class="explain ${wrong?'bad':''}"><strong>${wrong?'再试一次，正确答案是 '+esc(x.opts[0]):'回答正确'}</strong><p>${esc(x.why)}</p></div>`:''}
 <div class="actions">${good?proceed:wrong?button('retry:'+id,icon('rotate-ccw',16)+'重新作答','primary'):button('submit:'+id,'提交答案','primary',chosen[id]===undefined?'disabled':'')}</div></div>`;
}
function langSwitch(l,forLesson){
 return '<div class="seg">'+languages.map((s,i)=>button(forLesson!==undefined?'learn:'+i+'-'+forLesson:'lang:'+i,s,i===l?'on':'')).join('')+'</div>';
}
function reader(x){
 if(!x)return allCourses();
 db.recent[x.l]=x.id;db.latest=x.id;save();
 const {l,id,i}=x;
 return `<div class="bread">${back('course:'+l,languages[l]+' 课程')}<span> / </span>第 ${Math.floor(i/3)+1} 章　${catalogs[l][Math.floor(i/3)]}</div>
 <div class="reading"><aside class="panel"><div class="asideTop">${logo(l,32)}${languages[l]}<small>${completeCount(l)} / 18</small></div><div class="sidemenu">${lessonRows(l,id)}</div></aside>
 <article class="panel"><div class="row between"><h1>${section(i)}　${x.title}</h1>${star(id)}</div>
 <p class="intro">${esc(x.intro)}</p>
 ${i<12?'<div class="compare"><h3>对照学习</h3>'+langSwitch(l,i)+'</div>':'<h3>示例代码</h3>'}
 ${codeBox(x,true)}<h3>代码拆解</h3><p class="intro">${esc(x.detail)}</p>
 <details class="noteBox" ${db.notes[id]?'open':''}><summary>${icon('notebook-pen',17)}我的笔记 <small id="saveHint">${db.notes[id]?'已保存':'自动保存'}</small></summary><textarea maxlength="5000" data-note="${id}" placeholder="写下你的理解，或记一个还没想通的问题…">${esc(db.notes[id])}</textarea></details>
 ${quiz(x)}</article></div>`;
}
const checkDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&stamp(new Date(s+'T12:00:00'))===s&&s>='1970-01-01';
function dailyPage(d){
 if(!checkDay(d)||d>today)d=today;
 const x=challenge(d,tabLang);
 return titleblock(d===today?'每日一题':'往期练习',cnDay(d)+'　·　星期'+days[weekday(d)],link('archive','往期题目'))+
 `<div class="dailygrid"><article class="panel"><div class="row"><h2>${x.title}</h2><span class="chip ${x.level==='进阶'?'amber':''}">${x.level}</span></div>
 <p class="intro">${x.desc}</p>
 ${langSwitch(tabLang)}${codeBox(x)}
 <details class="hint" ${reveals[d]?'open':''}><summary>${icon('lightbulb',17)}解题提示</summary><p>${x.hint}</p></details></article>
 <div class="panel answerCard">${quiz(x,true)}</div></div>`;
}
function archive(){
 return titleblock('往期题目','最近 18 天的每日一题，切换语言即可对照练习。',primary('daily','回到今天'))+`<div class="panel list">${Array.from({length:18},(_,i)=>{
 const d=offset(today,-i),x=challenge(d,tabLang);return button('daily:'+d,`<small>${i?cnDay(d):'今天'}</small><strong>${x.title}</strong><span>${x.tag}</span><em class="${db.solved[d]?'green':''}">${db.solved[d]?'已答对':'去练习'}</em>${icon('chevron-right',16)}`,'listRow')}).join('')}</div>`;
}
