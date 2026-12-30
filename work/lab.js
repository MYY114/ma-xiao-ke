const labs=[
 ['选择要打印的内容',0,3,0,'试试把算式放进引号。输出会保留哪些字符？'],
 ['起始分数',0,20,6,'起始分数每增加 1，最终分数也会增加 1。'],
 ['物品个数',1,12,3,'每份长度是 2.5，看看数量和总长度的关系。'],
 ['硬币数量',0,30,17,'观察从 19 到 20 的变化。第二行的余数回到 0 时，第一行的商会增加。'],
 ['分数',55,65,60,'在 59、60 和 61 之间切换，观察哪一刻结果改变。'],
 ['小时',0,23,12,'对比 9 点和 17 点，留意两个比较符号的区别。'],
 ['循环终点（不包含）',1,8,3,'最后输出的数始终比终点小 1。'],
 ['倒数起点',0,8,3,'把起点调成 0，看看循环体还会不会运行。'],
 ['退出循环的编号',3,6,4,'编号 2 会跳过。把退出编号调成 6，循环也会在到达它之前自然结束。'],
 ['传入函数的数',0,12,4,'返回值总是传入值的两倍。'],
 ['元素下标',0,2,1,'从 0 调到 2，依次读出三个元素。'],
 ['第二项的值',0,12,4,'另外两项合计为 9。改变第二项，观察总和的变化。']
];
const samples=['Hello, world!','Code Island','2 + 3','Hello, cat!'];
function experiment(x,v){
 const {i,l}=x;
 let code=x.code,out;
 const fix=(before,after)=>{code=code.replace(before,after)};
 switch(i){
  case 0:out=samples[v];fix(samples[0],out);break;
  case 1:out=v+4;fix('score = 6','score = '+v);break;
  case 2:out=(v*2.5).toFixed(1);if(l===1||l===2)out=String(Number(out));fix('count = 3','count = '+v);break;
  case 3:out=Math.floor(v/5)+'\n'+v%5;fix('coins = 17','coins = '+v);break;
  case 4:out=v>=60?'pass':'retry';fix('score = 60','score = '+v);break;
  case 5:out=v>=9&&v<17?1:0;fix('hour = 12','hour = '+v);break;
  case 6:out=Array.from({length:v},(_,j)=>j).join(nl);l===3?fix('0, 3)','0, '+v+')'):fix('i < 3','i < '+v);break;
  case 7:out=Array.from({length:v},(_,j)=>v-j).join(nl);fix('n = 3','n = '+v);break;
  case 8:out=[1,3,4,5].filter(a=>a<v).join(nl);fix('i == 4','i == '+v);break;
  case 9:out=v*2;fix('wice(4)','wice('+v+')');break;
  case 10:out=[8,5,9][v];fix('a[1]','a['+v+']');break;
  case 11:out=9+v;fix('2, 4, 7','2, '+v+', 7');break;
 }
 return {...x,code,output:String(out)};
}
let activeLab;
function openLab(){
 const x=lesson(route[1]);
 if(!x||x.i>=12)return;
 const [label,min,max,value,hint]=labs[x.i];activeLab={x,value};
 modal('动手试试',`<p class="sub">${hint}</p>
 <div class="labControl"><label for="param">${label}</label><strong id="labValue"></strong></div>
 <div class="row slider">${button('step:-1','−','outline','aria-label="减小参数"')}<input type="range" id="param" min="${min}" max="${max}" value="${value}">${button('step:1','+','outline','aria-label="增大参数"')}</div>
 <div id="preview"></div><p class="sub">结果由示例规则推算。关闭后会回到原题。</p>`,'lab');
 refreshLab();
}
function refreshLab(){
 const x=activeLab.x;
 activeLab.value=Number($('#param').value);
 const v=activeLab.value,x2=experiment(x,v);
 $('#labValue').textContent=x.i===0?samples[v]:v;
 $('#preview').innerHTML=codeBox(x2,true,true);
 dialog.querySelector('[data-act="step:-1"]').disabled=v===labs[x.i][1];
 dialog.querySelector('[data-act="step:1"]').disabled=v===labs[x.i][2];
}
