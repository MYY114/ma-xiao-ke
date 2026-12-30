let editor=null;
const marks=['缩进','退格','(',')','[',']','{','}',':',';','=','+','-','*','/','%','<','>','"',"'",'!','&','|','_','#','\\',',','.'];
const normalize=s=>String(s).replace(/\r\n?/g,nl).replace(/[ \t]+$/gm,'').replace(/\n+$/,'');
function editorPage(){
 const l=db.focus;
 const sample=page==='try',isDay=page==='daily',graded=isDay||page==='practice';
 const d=isDay&&checkDay(route[1])&&route[1]<=today?route[1]:today;
 const x=isDay?challenge(d):lesson(route[1]);
 if((sample||page==='practice')&&(!x||x.l!==l||(!sample&&!x.practice)))return showCourse(l);
 const q=graded?questions[x.index]:null;
 const key=isDay?'daily:'+d:address(),test=x&&x.tests?x.tests[0]:null;
 const template=sample?x.code:!graded?courses[l][0].code:source(l,l===3?'# 在这里编写程序\n':l===2?'// 在这里编写程序\n':'// 在这里编写程序\n', '',l===1?'#include <vector>\n#include <string>\n':l===0?'#include <string.h>\n':'');
 const seed={code:template,input:test?test.input:''};
 editor={key,x,q,d,isDay,l,seed};
 const buf=db.drafts[key]||seed;
 const passed=graded&&(isDay?db.solved[d]:db.done[x.id]);
 const title=isDay?d===today?'每日一题':'往期练习':sample?'运行示例':graded?'编程练习':'编译器';
 const headingText=isDay?cnDay(d)+' · 周'+days[weekday(d)]:x?section(x.i)+' · '+x.title:languages[l]+' · 本地离线运行';
 return `${x&&!isDay?back('learn:'+x.id,'回到小节'):''}
 <div class="worktitle row between"><div><h1>${title}</h1><small>${headingText}</small></div>${isDay?link('archive','往期题目'):compact('helpCode','lightbulb','使用说明')}</div>
 ${graded?`<article class="panel problem">
 <div class="row between"><h2>${q.title}</h2><span id="badge" class="chip ${!passed&&q.level!=='基础'?'amber':''}">${passed?'已通过':q.level}</span></div>
 <p>${esc(q.desc)}</p><p class="io"><b>输入格式</b>　${esc(q.io)}</p>${examples(test)}
 <details class="hint"><summary>${icon('lightbulb',16)}解题提示</summary><p>${esc(q.hint)}</p></details>
 </article>`:''}
 <section class="panel ide"><div class="board">
 <div class="edBar row between"><strong>${icon('square-terminal',17)} main.${['c','cpp','cs','py'][l]}</strong>
 <div>${compact('editorCopy','copy','复制代码')}${compact('resetCode','rotate-ccw','还原代码')}</div></div>
 <textarea aria-label="代码编辑器" id="source" spellcheck="false" autocorrect="off" autocapitalize="off" autocomplete="off" maxlength="12000" wrap="${db.wrapCode?'soft':'off'}" style="height:${Math.min(430,Math.max(graded?155:255,buf.code.split(nl).length*23+30))}px">${esc(buf.code)}</textarea>
 <div class="symbols">${marks.map((m,i)=>button('insert:'+i,esc(m))).join('')}</div></div>
 <div class="console"><div class="row between"><label for="stdin">标准输入</label>${test?button('sampleInput','填入样例','link'):'<small>按程序读取顺序填写</small>'}</div>
 <textarea id="stdin" aria-label="标准输入" spellcheck="false" autocapitalize="off" maxlength="3000" placeholder="无需输入时留空" rows="${Math.min(5,Math.max(2,buf.input.split(nl).length))}">${esc(buf.input)}</textarea>
 <div class="row" id="controls">${button('runCode',icon('play',16)+'运行',graded?'outline':'primary')}${graded?button('grade',icon('circle-check',17)+'提交判题','primary'):''}${button('stopCode','停止运行','primary danger','hidden')}</div>
 <div id="verdict" role="status" aria-live="polite"><p class="quiet">${graded?'运行使用上方输入。提交会独立测试 '+q.tests.length+' 组数据，全部通过才算完成。':'运行后在这里查看输出。代码草稿自动保存在本机。'}</p></div></div></section>
 ${graded?`<div class="footnote">${link('learn:'+l+'-'+q.i,'学习相关小节')}${link('helpCode','判题说明')}</div>`:''}`;
}
function remember(){
 if(!$('#source'))return;
 const k=editor.key;
 delete db.drafts[k];db.drafts[k]={code:$('#source').value,input:$('#stdin').value};
 const keys=Object.keys(db.drafts);
 if(keys.length>40)delete db.drafts[keys[0]];
 save();
}
function lockEditor(lock){
 for(const b of document.querySelectorAll('.ide button'))b.disabled=lock&&b.dataset.act!=='stopCode';
 for(const b of document.querySelectorAll('#controls button'))b.hidden=(b.dataset.act==='stopCode')!==lock;
 $('#stdin').readOnly=lock;$('#source').readOnly=lock;
}
function endRun(){
 if(!job)return;
 clearTimeout(job.timer);job.worker.terminate();job.port.close();job=null;
 if($('#source'))lockEditor(false);
}
function report(html,cls='',scroll=false){
 const el=$('#verdict');el.className=cls;el.innerHTML=html;
 if(scroll)requestAnimationFrame(()=>el.scrollIntoView({block:'nearest'}));
}
function errorReport(s){
 endRun();report('<b>未完成运行</b><pre>'+esc(s)+'</pre>','fail',true);
}
function compareOutputs(e,results){
 const {q,x,d,isDay,l}=e;
 const list=q.tests.map((t,i)=>({...t,actual:results[i].text,ok:normalize(results[i].text)===normalize(t.expected)}));
 const good=list.filter(t=>t.ok).length,bad=list.find(t=>!t.ok);
 const id=isDay?d:x.id;
 db.wrong=db.wrong.filter(k=>k!==id);
 if(bad)db.wrong.unshift(id);
 else{
  const book=isDay?db.solved:db.done;
  if(!book[id])book[id]=today;
  $('#badge').textContent='已通过';$('#badge').className='chip';
  const flame=$('.streak strong');if(flame)flame.textContent=streak();
 }
 save();
 const counter=`<b>${bad?'输出不符':'全部通过'} · ${good} / ${list.length}</b>`;
 const next=courses[l][q.i+1];
 if(!bad){
  report(counter+'<p>'+(isDay?d===today?'今日挑战已完成。':'已记录本次补练。':'本小节已完成，学习进度已更新。')+'</p>'+link(isDay?'archive':next?'learn:'+next.id:'courses',isDay?'继续练习':next?'学习下一节':'返回目录'),'success',true);
 }else{
  report(counter+`<p>第 ${list.indexOf(bad)+1} 组输入</p><pre>${esc(bad.input)}</pre><div class="samples"><div><b>期望输出</b><pre>${esc(bad.expected)}</pre></div><div><b>实际输出</b><pre>${esc(bad.actual||'（无输出）')}</pre></div></div>${button('failedInput','用这组输入调试','link')}`,'fail',true);
  e.failed=bad.input;
 }
}
function execute(grade){
 if(job||!$('#source')||(!editor.q&&grade))return;
 const code=$('#source').value;
 if(!code.trim()){toast('请先输入代码');return}
 const e=editor,inputs=grade?e.q.tests.map(t=>t.input):[$('#stdin').value];
 const results=[];
 try{
  const worker=new Worker('engine/runner.js',{type:'module'}),channel=new MessageChannel();
  const running=job={worker,port:channel.port1};
  function timer(ms){
   clearTimeout(running.timer);
   running.timer=setTimeout(()=>{if(running===job)errorReport('运行超时，请检查循环和输入，或关闭其他应用后重试。')},ms)
  }
  lockEditor(true);timer(90000);
  report('<b>正在载入本地编译环境…</b>','busy',true);
  const unsupported='无法载入离线编译器，请检查 Android 系统 WebView 是否为较新版本。';
  worker.onerror=event=>{if(job===running)errorReport(unsupported+nl+(event.message||''))};
  channel.port1.onmessage=event=>{
   if(job!==running)return;
   const v=event.data;
   if(v.error){errorReport(v.error);return}
   if(v.label){
    if(v.index>=0)timer(8000);else if(v.label.includes('Roslyn'))timer(45000);
    report('<b>'+esc(v.label)+'…</b>','busy');
   }
   if(v.result)results[v.index]=v.result;
   if(v.finished){
    endRun();
    if(results.filter(Boolean).length!==inputs.length){errorReport('程序提前结束，请检查输入。');return}
    if(grade){compareOutputs(e,results);return}
    const r=results[0];
    const first=e.q&&e.q.tests.find(t=>normalize(t.input)===normalize(inputs[0]));
    const label=first?normalize(first.expected)===normalize(r.text)?'输出一致 · 仍需提交判题':'输出不符':'运行结果';
    report('<b>'+label+'</b><pre>'+esc(r.text||'（无输出）')+'</pre>'+(first&&label==='输出不符'?'<p>期望输出</p><pre>'+esc(first.expected)+'</pre>':'')+(r.note?'<pre>'+esc(r.note)+'</pre>':''),'ran',true);
   }
  };
  worker.postMessage({lang:e.l,code,inputs},[channel.port2]);
 }catch(err){errorReport('无法启动本地编译器，请更新系统 WebView。'+nl+err.message)}
}
function insertSymbol(i){
 const el=$('#source');if(!el||el.readOnly)return;
 let a=el.selectionStart,b=el.selectionEnd;
 const start=el.value.slice(0,a).split('\n').pop();
 const s=i===0?'    ':i===1?'':marks[i];
 if(i===1&&a===b&&a)a-=start.endsWith('    ')?4:1;
 if(el.value.length-(b-a)+s.length>el.maxLength)return;
 el.focus();el.setRangeText(s,a,b,'end');el.dispatchEvent(new Event('input',{bubbles:true}));
}
document.addEventListener('input',e=>{
 if(e.target.id==='source'||e.target.id==='stdin'){
  if(e.target.id==='source'&&e.inputType==='insertLineBreak'&&!e.isComposing){
   const el=e.target,pos=el.selectionStart,prev=el.value.slice(0,pos-1).split(nl).pop();
   const indent=prev.match(/^[ \t]*/)[0]+(/[{:]\s*$/.test(prev)?'    ':'');
   if(el.value.length+indent.length<=el.maxLength)el.setRangeText(indent,pos,pos,'end');
  }
  remember();
  if($('#verdict').className)report('<p class="quiet">内容已修改，请重新运行。</p>');
 }
});
document.addEventListener('keydown',e=>{if(e.target.id==='source'&&e.key==='Tab'){e.preventDefault();insertSymbol(0)}});
document.addEventListener('mousedown',e=>{if(e.target.closest('.symbols button'))e.preventDefault()});
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]');if(!b)return;
 const [cmd,v]=b.dataset.act.split(':');
 switch(cmd){
  case 'languages':chooseLanguage();break;
  case 'switchTo':
   closeModal();if(Number(v)===db.focus)return;
   endRun();db=profiles[+v];tabLang=db.focus;chosen={};feedback={};save();jump('home');toast('已切换至 '+languages[db.focus]);break;
  case 'insert':insertSymbol(+v);break;
  case 'sampleInput':case 'failedInput':
   $('#stdin').value=cmd==='failedInput'?editor.failed:editor.seed.input;remember();report('输入已更新，请重新运行。');break;
  case 'runCode':execute(false);break;
  case 'grade':execute(true);break;
  case 'stopCode':endRun();report('已停止，代码已保留。');break;
  case 'editorCopy':device.copy($('#source').value);break;
  case 'resetCode':modal('还原代码和输入？','<p class="intro">当前草稿会被初始内容替换。</p><div class="actions">'+button('close','取消','outline')+button('doRestore','还原','primary danger')+'</div>');break;
  case 'doRestore':delete db.drafts[editor.key];save();closeModal();draw(false);break;
  case 'helpCode':modal('运行与判题','<p class="intro">程序在手机上离线执行。请先填好标准输入，再点运行。不能在程序运行中继续输入。每个语言保留最近 40 份草稿。</p><p class="intro">提交会用多组输入核对标准输出，忽略行尾空格和末尾换行，保留行首空格和中间的换行。输出中不要加提示语。</p><p class="intro">适合短小的控制台程序。输出最多约 16 KB，超时可手动停止。C++ 环境关闭了异常处理，暂不支持安装额外依赖。</p>');break;
 }
});
