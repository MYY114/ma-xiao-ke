const fs=require('fs'),path=require('path');
process.chdir(__dirname);
const read=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const appName=read('app/src/main/res/values/strings.xml').match(/name="app_name">([^<]+)/)[1];
const version=read('app/src/main/AndroidManifest.xml').match(/android:versionName="([^"]+)"/)[1];
const options=read('../build.cjs').match(/const icons='([^']+)'/)[1].split(' ');
options.push('square-terminal');
const glyphs=Object.fromEntries(options.map(name=>[name,read('../node_modules/lucide-static/icons/'+name+'.svg').split(/<svg[^>]*>/)[1].split('</svg>')[0].trim()]));
const css=':root{--hero:url(hills.png)}\n'+(read('../style.css')+'\n'+read('../responsive.css')+'\n'+read('phone.css')).replaceAll('url(__ART__)','var(--hero)');
let js=['lessons','advanced','v2/curriculum','v2/middle','v2/last','v2/foundations','art','main','personal'].map(n=>read('../'+n+'.js')).join('\n');
function edit(a,b){
 if(!js.includes(a))throw Error('Cannot patch '+a);
 js=js.replace(a,()=>b);
}
function between(a,b,replacement){
 let start=js.indexOf(a),end=js.indexOf(b,start+1);
 if(start<0||end<0)throw Error('Cannot patch '+a);
 js=js.slice(0,start)+replacement+'\n'+js.slice(end);
}
edit("String(s??'')","String(s==null?'':s)");
edit('String(lesson(v)?.l)===k&&!!lesson(v)','!!lesson(v)&&String(lesson(v).l)===k');
edit('courses.flat()','[].concat(...courses)');
edit('dialog.replaceChildren()', "dialog.innerHTML=''");
edit("const storeKey='codisle:1';", "const device=window.IslandAndroid;");
edit("localStorage.getItem(storeKey)", "device.progress()");
edit('localStorage.setItem(storeKey,JSON.stringify(db));saveOK=true','saveOK=device.keep(JSON.stringify(db));if(!saveOK)throw Error()');
edit('浏览器不允许保存，请在个人设置中导出备份','手机存储空间不足，请导出学习记录');
edit("latest:'',viewed:[],recent:{}", "latest:'',viewed:[],recent:{},wrapCode:true");
edit("const out=blank();for(const k", "const out=blank();out.wrapCode=s.wrapCode!==false;if(lesson(s.latest))out.latest=s.latest;for(const k");
between('const address=','function shell()',read('navigation.js'));
edit('function draw(scroll=true){',"function draw(scroll=true){\n document.body.classList.toggle('softWrap',db.wrapCode!==false);");
edit('学习记录、计划与笔记保存在当前浏览器。更换浏览器、移动文件或清除数据前，请先导出备份。','进度和笔记保存在这台手机上。卸载或更换手机前，请先导出备份。也可以导入网页版导出的 JSON 文件。');
edit('<p class="sub">进度和笔记','<label class="checkLine"><input id="wrapCode" type="checkbox" $'+"{db.wrapCode!==false?'checked':''}"+'> 长代码自动换行</label><p class="sub">进度和笔记');
edit('<input type="file" id="file" accept=".json,application/json" hidden>','');
edit("case 'saveName':db.name=", "case 'saveName':db.wrapCode=$('#wrapCode').checked;db.name=");
edit("case 'import':$('#file').click();break;","case 'import':device.importBackup();break;");
edit("id=\"error\" role=\"alert\"></div>",'id="error" role="alert"></div><p class="appInfo">'+appName+' · 安卓版 '+version+'</p>');
between("function backup(){","let imported;","function backup(){save();if(saveOK)device.exportBackup()}");
between(" try{await navigator.clipboard", "document.addEventListener('click'", " device.copy(code);\n}");
between("document.addEventListener('change'", "document.addEventListener('keydown'", '');
between("window.addEventListener('hashchange'", "function rollover()", '');
js=js.slice(0,js.indexOf("window.addEventListener('storage'"))+read('bridge.js');
js=require('../v2/assemble.cjs')(js,read);
js=js.replaceAll('码上岛',appName).replaceAll('Code Island','Happy coding!');
const compatibility="if(!String.prototype.replaceAll)String.prototype.replaceAll=function (s,r){return this.split(s).join(r)};\n";
js=compatibility+'const glyphs='+JSON.stringify(glyphs)+';\n'+js;
new Function(js);
for(const marker of ['location.hash','localStorage.','navigator.clipboard','浏览器','??','?.'])if(js.includes(marker))throw Error(marker);
const html='<!doctype html><html lang="zh-CN"><head><meta charset="utf-8">'+
 '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; worker-src \'self\'; style-src \'unsafe-inline\'; img-src \'self\'; base-uri \'none\'; form-action \'none\'">'+
 '<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>'+appName+'</title><style>'+css+'\n'+read('../v2/mobile.css')+'</style></head>'+
 '<body><div id="app"><p style="margin:35vh 26px;text-align:center;color:#385195">正在准备课程…</p></div><dialog id="modal"></dialog><div id="toast" role="status" aria-live="polite"></div>'+
 '<!-- Lucide SVG icons\n'+read('../node_modules/lucide-static/LICENSE')+'\n--><script>'+js+'</script></body></html>';
fs.mkdirSync('app/src/main/assets',{recursive:true});
fs.copyFileSync('../v2/runner.js','app/src/main/assets/engine/runner.js');
fs.copyFileSync('../hills.png','app/src/main/assets/hills.png');
fs.writeFileSync('app/src/main/assets/island.html',html);
console.log('Offline Android UI',Buffer.byteLength(html),'bytes');
