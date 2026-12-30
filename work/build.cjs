const fs=require('fs'),path=require('path');
const read=f=>fs.readFileSync(path.join(__dirname,f),'utf8');
const icons='search chevron-down chevron-right arrow-right arrow-left play check bookmark copy rotate-ccw x calendar-days house book-open notebook-pen trophy circle-check circle lightbulb trash-2 sliders-horizontal download upload'.split(' ');
const glyphs=Object.fromEntries(icons.map(name=>[name,read('node_modules/lucide-static/icons/'+name+'.svg').split(/<svg[^>]*>/)[1].split('</svg>')[0].trim()]));
const data=fs.readFileSync(path.join(__dirname,'hills.png')).toString('base64');
const css=':root{--hero:url(data:image/png;base64,'+data+')}\n'+(read('style.css')+'\n'+read('responsive.css')).replaceAll('url(__ART__)','var(--hero)');
const js=['lessons','advanced','daily','art','lab','main','personal'].map(n=>read(n+'.js')).join('\n');
new Function(js);
const html=`<!DOCTYPE html>
<html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="theme-color" content="#3468ee"><meta name="description" content="在码上岛学习 C、C++、C# 与 Python。编程入门课程、每日练习和学习计划，离线使用。">
<title>码上岛 · 编程学习</title>
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'%3E%3Crect fill='%233468ee' width='40' height='40' rx='10'/%3E%3Cpath fill='none' stroke='white' stroke-width='3' d='M15 12L7 20L15 28M25 12L33 20L25 28M23 9L17 31'/%3E%3C/svg%3E">
<style>${css}</style></head><body>
<div id="app"></div><noscript>请启用 JavaScript 以使用码上岛。</noscript><dialog id="modal"></dialog><div id="toast" role="status" aria-live="polite"></div>
<!-- Lucide SVG icons
${read('node_modules/lucide-static/LICENSE')}
-->
<script>
const glyphs=${JSON.stringify(glyphs)};
${js}
</script></body></html>`;
fs.writeFileSync(path.resolve(__dirname,'../outputs/码上岛.html'),html);
console.log('Built',html.length);
