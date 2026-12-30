module.exports=(input,read)=>{
 let js=input;
 function change(a,b){
   if(!js.includes(a))throw Error('Missing '+a);
   js=js.replace(a,()=>b);
 }
 function cut(a,b,out=''){
  const i=js.indexOf(a),j=js.indexOf(b,i+1);if(i<0||j<0)throw Error(a+' '+b);
  js=js.slice(0,i)+out+'\n'+js.slice(j);
 }
 cut('const checkDay=', 'function dailyPage');
 cut('const ints=', 'function validate');
 cut('try{const raw=device.progress()', 'let messageTimer;',read('../v2/state.js'));
 cut('const navigation=', 'let route=',"const navigation=[['home','首页','house'],['courses','课程','book-open'],['compiler','编译器','square-terminal'],['daily','每日一题','trophy'],['plan','计划','calendar-days']];");
 cut("${button('home',pixel('island'",'<nav aria-label=',"${button('languages',logo(db.focus,32)+'<strong>'+languages[db.focus]+'</strong>'+icon('chevron-down',16),'langButton','aria-label=\"切换学习语言\"')}");
 change('<div class="tools">','<div class="tools">${compact("notes","notebook-pen","笔记、收藏与错题")}');
 cut('function draw(scroll=true)', 'const heading=');
 cut('function courseCards(', 'function home()');
 change("heading('我的课程','book',link('courses','全部课程'))","heading(languages[db.focus]+' 课程','book',link('courses','全部章节'))");
 change("'查看解析':'开始挑战'","'查看代码':'开始编程'");
 cut('function allCourses(', 'function lessonRows', 'function allCourses(){return showCourse(db.focus)}');
 change("back('courses','课程中心')","back('home','学习首页')");
 cut("${db.focus===l?", "${primary('learn:'+nextUp(l).id",'<span class="accentText">共 18 章</span>');
 cut("const play=showOutput", "return `<div class=\"code\">", "const play=showOutput?button('try:'+x.id,icon('play',14)+'运行示例','copy experiment'):'';");
 change("lab?'推演结果':'运行结果'","'预期输出'");
 cut('function langSwitch(', 'function reader(');
 change('if(!x)return allCourses();','if(!x||x.l!==db.focus)return allCourses();');
 cut('${i<12?', '<details class="noteBox"',`\${x.practice?'<h3>要解决的问题</h3><p class="intro">'+esc(x.desc)+'</p><p class="intro">'+esc(x.io)+'</p>'+examples(x.tests[0]):''}
 <h3>示例代码</h3>\${codeBox(x,true)}
 <h3>\${x.practice?'逐步推演':'代码拆解'}</h3><p class="intro">\${esc(x.detail)}</p>
 \${x.practice?'':'<h3>逐步推演</h3><p class="intro">'+esc(x.walk)+'</p>'}
 <div class="pit"><b>容易出错的地方</b><p>\${esc(x.pit)}</p></div>
 <h3>自己改一改</h3><p class="intro">\${esc(x.more)}</p>
 \${button('try:'+x.id,icon('square-terminal',17)+'在编译器中修改','outline trial')}
 `);
 change('${quiz(x)}</article>','${x.practice?exerciseLink(x):quiz(x)}</article>');
 cut('function dailyPage(', 'function planner()');
 cut('<label>主修课程','<label>每天的小节数');
 change('答对随堂练习即可完成小节。未学完的内容会自动顺延。','通过随堂练习或编程判题即可完成小节。未学完的内容会自动顺延。');
 change('调整计划就可以开始新课程','点击左上角可以切换语言');
 change('试试「循环」「指针」或「Python」','搜索本门课程，如「循环」');
 change('lessons.filter(x=>terms.every','lessons.filter(x=>x.l===db.focus&&terms.every');
 change('languages.map((_,l)=>nextUp(l))','[nextUp(db.focus)]');
 change("['home','courses','course','learn','daily','archive','plan','notes']", "['home','courses','course','learn','daily','archive','plan','notes','compiler','try','practice']");
 change("['courses','notes','plan','daily']","['courses','notes','plan','daily','compiler']");
 change('file.size>4000000','file.size>14000000');
 change('imported=validate(JSON.parse(await file.text()));','imported=unpack(JSON.parse(await file.text()));const countAll=k=>imported.profiles.reduce((sum,v)=>sum+Object.keys(v[k]).length,0);');
 for(const k of ['done','solved','notes'])change('Object.keys(imported.'+k+').length',"countAll('"+k+"')");
 change("case 'restore':db=imported;","case 'restore':installBundle(imported);");
 cut("case 'focus':", "case 'editPlan':");
 cut("case 'lang':", "case 'copy':");
 cut('const code=dialog.open', 'device.copy(code);',"const code=lesson(route[1]).code;");
 change('draw();\ndevice.started();',read('../v2/screens.js')+'\n'+read('../v2/editor.js')+'\ndraw();\ndevice.started();');
 js=js.replaceAll('18-completeCount','total-completeCount').replaceAll('completeCount(l)===18','completeCount(l)===total').replaceAll(' / 18 小节',' / 54 小节').replaceAll(' / 18</small>',' / 54</small>').replaceAll('i<130','i<390');
 return js;
}
