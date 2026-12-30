const extraChapters=['标准输入与数位','分支与区间','循环与整数算法','序列扫描与状态','频次表与前缀和','顺序与二分查找','基础排序','双指针与滑动窗口','文本与字符','栈与队列','二维网格','动态规划入门'];
for(const c of catalogs)c.push(...extraChapters);
const questions=[];
const total=54;
function program(l,body){
 const py=l===3,cpp=l===1,cs=l===2;
 const lines=[];
 let prev=0;
 function sub(s){
  s=s.replaceAll('LEN',["(int)strlen(s)","(int)s.size()","s.Length","len(s)"][l]);
  if(py)return s.replaceAll(' && ',' and ').replaceAll(' || ',' or ').replaceAll(' / ',' // ').replace(/'([a-zA-Z0-9])'/g,"'$1'").replace(/CH\(([^)]+)\)/g,'ord($1)');
  return s.replaceAll('CH(','(');
 }
 function push(depth,line){lines.push('    '.repeat(depth)+line)}
 for(const raw of body.trimEnd().split('\n')){
   if(!raw.trim())continue;
   const depth=raw.length-raw.trimStart().length,s=raw.trim(),[op,key,...rest]=s.split(' ');
   if(!py)while(prev>depth)push(--prev,'}');
   let line;
   if(['if','else','elif','while','for'].includes(op)){
     if(op==='for'){
       let [a,b]=rest;
       line=py?`for ${key} in range(${a}, ${b}):`:`for (int ${key} = ${a}; ${key} < ${b}; ++${key}) {`;
     }else if(op==='else')line=py?'else:':'else {';
     else line=py?s+':':(op==='elif'?'else if':op)+' ('+s.slice(op.length+1)+') {';
     push(depth,sub(line));prev=depth+1;continue
   }
   if(op==='read'){
     line=['int '+key+';\nscanf("%d", &'+key+');','int '+key+';\nstd::cin >> '+key+';','int '+key+' = int.Parse(Console.ReadLine());',key+' = int(input())'][l];
   }else if(op==='list'){
     const n=key;
     line=[`int a[101];\nfor (int idx = 0; idx < ${n}; ++idx) {\n    scanf("%d", &a[idx]);\n}`,`std::vector<int> a(${n});\nfor (int &v : a) {\n    std::cin >> v;\n}`,`int[] a = new int[${n}];\nfor (int idx = 0; idx < ${n}; ++idx) {\n    a[idx] = int.Parse(Console.ReadLine());\n}`,`a = [int(input()) for _ in range(${n})]`][l];
   }else if(op==='word'){
     line=['char s[102];\nscanf("%101s", s);','std::string s;\nstd::cin >> s;','string s = Console.ReadLine();','s = input()'][l];
   }else if(op==='array'){
     let size=rest[0];
     line=[`int ${key}[${size}] = {0};`,`std::vector<int> ${key}(${size}, 0);`,`int[] ${key} = new int[${size}];`,`${key} = [0] * ${size}`][l];
   }else if(op==='show')line=stmt(l,'('+sub(s.slice(5))+')');
   else line=sub((py?s.replace(/^int /,''):s+';'));
   line.split(nl).forEach(t=>push(depth,t));prev=depth;
 }
 if(!py)while(prev>0)push(--prev,'}');
 return source(l,lines.join(nl),'',l===0&&body.includes('word')?'#include <string.h>\n':cpp?((body.includes('list')||body.includes('array')?'#include <vector>\n':'')+(body.includes('word')?'#include <string>\n':'')):'');
}
function task(title,name,desc,io,concept,walk,pit,hint,more,cases,answer,body){
 const index=questions.length,i=index+18;
 const tests=cases.map(a=>({input:a.flat().join(nl),expected:String(answer(...a))}));
 const topic={index,i,title,name,desc,io,concept,walk,pit,hint,more,tests,body,tag:extraChapters[Math.floor(index/3)],level:index<12?'基础':index<24?'进阶':'挑战'};
 questions.push(topic);
 for(let l=0;l<4;l++){
  courses[l].push({...topic,title:name,id:l+'-'+i,l,code:program(l,body),intro:concept,detail:walk,output:tests[0].expected,question:desc,practice:true});
 }
}
const nums='所有整数各占一行。';
const seqIO='首行读入 n（1 到 100），接下来 n 行每行一个整数，范围为 -1000 到 1000。';
const seqCases=[[4,[3,-1,3,2]],[1,[-8]],[5,[1,2,3,4,5]],[5,[3,3,3,3,3]],[6,[-3,-2,-4,-1,-6,-1]],[6,[0,3,0,-2,1,5]]];
const digs=n=>[...String(n)].map(Number);
const digitsIO='输入一个 0 到 999999 之间的整数。';
const digitCases=[[3052],[0],[7],[100000],[999999],[10020]];
const txtIO='输入一行非空字符串，最多 100 个字符，不含空格。';
const addAll=a=>a.reduce((p,n)=>p+n,0);
task('两袋苹果','读取两个变量','把两袋苹果合并，输出苹果总数。','逐行输入两个整数 a、b，均在 0 到 10000 之间。只输出一行总数。',
'程序的输入和输出有约定。第一个被读出的整数存入 a，第二个存入 b。变量名只在程序内部有意义，判题时输入里不会出现变量名或等号。先确认要读的数量和类型，再决定用什么表达式。',
'样例的两行分别是 7 和 5。读第一行后只知道第一袋的数量，读第二行后才能相加。先算 7 + 5 得到 12，再把 12 作为一行送到标准输出。把两行交换，结果也应相同。',
'读到的文本如果没有转成整数，拼接后可能得到 75。输出“总数为 12”也不符合只输出数字的要求。','先读两次整数。把两个变量相加，然后只打印一次。','把第二袋改成送出的数量，先预测 a 小于 b 时会有什么结果。',[[7,5],[0,0],[0,42],[29,11],[10000,10000],[56,1]],(a,b)=>a+b,
`read a
read b
show a + b`);
task('时间拆分','商和余数的分工','把总秒数换算成完整的分钟数和余下的秒数。','输入一个非负整数 t（不超过 86400）。第一行输出分钟，第二行输出余秒。',
'每分钟恰好 60 秒。对非负整数做整除，可以得到分完的完整组数。再取余，就得到还不够组成一组的部分。这两个结果满足 t = 分钟 × 60 + 余秒，同时余秒一定小于 60。',
'125 秒可以拿走两个整分钟。先算 125 整除 60 得 2，再算 125 对 60 取余得 5。逆向检查 2 × 60 + 5 = 125。对 60 秒应输出 1 和 0，不能漏掉第二行。',
'如果先把 t 更新成分钟数，再用它取余，原来的秒数已经丢失。两个表达式都应该读取原值。','完整组数用整数商，剩余量用余数。','扩展到时、分、秒。算完小时后，分钟应从剩余秒数中取得。',[[125],[0],[59],[60],[3601],[86400]],n=>Math.floor(n/60)+'\n'+n%60,
`read t
show t / 60
show t % 60`);
task('百位上的数字','按位置提取数位','输出整数的百位，不足三位按 0 处理。',digitsIO,
'十进制里每移动一位，权重就变化十倍。要观察百位，可以先通过整除 100 抹去十位和个位，使百位移动到个位，再通过对 10 取余保留这个新个位。',
'3052 整除 100 得 30，再对 10 取余得到 0。再试 7816，去掉末两位后剩 78，只留下 8。输入 7 时第一步已经是 0，不需要为短数字单独写分支。',
'只用 n % 100 会留下最后两位；只用 n / 100 还会带上千位及更高的部分。','先移位，再取个位。','如果想取千位，哪一个除数要改？用 1007 验证。',[...digitCases,[7816],[123]],n=>Math.floor(n/100)%10,
`read n
int shifted = n / 100
show shifted % 10`);
task('上下限修正','分支的互斥与覆盖','把传感器读数限制在 0 到 100 之间。小于 0 输出 0，大于 100 输出 100，否则原样输出。','输入一个整数 x，范围为 -10000 到 10000。',
'把数轴切成三个互不重叠的区域。先排除左侧与右侧，剩余就是包含两个端点的有效区间。使用连续分支能保证每次运行只有一条路径负责输出。',
'输入 135 时，第一次判断小于 0 不成立，第二次判断大于 100 成立，输出 100。输入 0 或 100 时，两次比较都为假，直接走最后一个分支。',
'两个独立的 if 后面只跟一个 else，可能让负数先输出 0，又输出原值。画出每条路径能帮助发现重复输出。','只在超出边界时修正，中间区间保留原值。','将范围改成 -20 到 50，把两个端点和端点外相邻的数都试一次。',[[135],[-30],[0],[42],[100],[101]],x=>Math.max(0,Math.min(100,x)),
`read x
if x < 0
 show 0
elif x > 100
 show 100
else
 show x`);
task('月份天数','多条件与闰年','计算给定年份的二月有多少天。','先输入公历年份 y（1 到 9999）。输出 28 或 29。',
'一般年份能被 4 整除就是闰年，世纪年还要能被 400 整除。把规则拆成两条有效路径：能被 400 整除，或者能被 4 整除但不能被 100 整除。',
'1900 能被 100 整除，却不能被 400 整除，因此两条路径都失败。2000 直接满足第一条。2024 符合第二条，即使它不是世纪年，也有 29 天。',
'只判断 4 会误判 1900。把“排除世纪年”错误地应用到两个分支，又会误判 2000。','把 400 的特殊情况单独放到逻辑或的一侧。','输入年份和月份，区分大小月和二月，设计覆盖全部分支的最少测试。',[[1900],[2000],[2024],[2025],[4],[2100]],y=>y%400===0||y%4===0&&y%100!==0?29:28,
`read y
if y % 400 == 0 || (y % 4 == 0 && y % 100 != 0)
 show 29
else
 show 28`);
task('阶梯电价','分段累加费用','前 100 度每度 5 角，超过 100 度的部分每度 8 角。输出总费用，单位为角。','输入非负整数用电量 n，最多 10000 度。',
'阶梯计价中，每部分按自己的价格结算。先算满第一段的固定费用，再按高档单价计算增量。全程用角保存整数，可以避免货币换算时的小数误差。',
'120 度中前 100 度花 500 角，余下 20 度花 160 角，总计 660 角。核对边界：100 度时为 500，101 度只应多 8 角。',
'直接把 120 乘以 8 会对前 100 度重复加价。超过界限的数量是 n 减去 100。','分别写出 n 不超过 100 时和超过 100 时的表达式。','增加第三档，超过 300 度的部分每度 12 角。算出 301 度的费用。',[[120],[0],[99],[100],[101],[10000]],n=>Math.min(n,100)*5+Math.max(0,n-100)*8,
`read n
int cost = n * 5
if n > 100
 cost = 500 + (n - 100) * 8
show cost`);
task('数字的重量','逐位消去与累加','将一个整数的各位数字相加，输出它们的和。',digitsIO,
'循环适合处理位数未知的数字。每轮对 10 取余获得最后一位，再整除 10 删除它。把已经删除的数字之和放在 total 中，剩余未处理的数字始终保存在 n 中。',
'3052 的个位是 2，加进 total 后剩 305。接着取出 5、0、3，累计值依次为 2、7、7、10。最后 n 变成 0，循环结束。若一开始就是 0，初始化的和已经正确。',
'忘记更新 n 会无限循环；在取出当前位之前先整除，会漏掉原来的个位。','每轮先提取 n % 10，再缩短数字。','把求和改成统计数字 0 的个数。为什么 n 本身等于 0 时要另作处理？',digitCases,n=>addAll(digs(n)),
`read n
int total = 0
while n > 0
 total += n % 10
 n = n / 10
show total`);
task('数字倒放','用乘法构造新数','倒转整数的十进制数位，忽略倒转后的前导零。',digitsIO,
'把一位数字 d 接在已有结果的末尾，相当于先把原结果乘以 10，再加 d。按从低位到高位的顺序取出输入的数字，就能让原本的个位在最终结果中排到最高位。',
'从 3052 开始，结果经过 2、25、250、2503 四个阶段。输入 1200 时，最先取出的两个 0 不会改变初值，随后得到 2 和 21，恰好去掉了前导零。',
'先加 d 再乘 10 会在末尾多出一个零。扩展到大整数时还应检查乘十后是否超出类型范围。','用 result × 10 + 当前位 更新结果。','保留原数再比较反转结果，判断它是否为回文数。',digitCases,n=>Number(digs(n).reverse().join('')),
`read n
int result = 0
while n > 0
 result = result * 10 + n % 10
 n = n / 10
show result`);
task('切成相同长度','辗转相除法','两根绳子都要无剩余地切成等长短段，求最大的段长。','依次输入两个正整数 a 和 b，均不超过 1000000。',
'如果某个数能同时整除 a 和 b，它也能整除 a 减去任意整数倍的 b。反过来，能整除 b 和余数的数也能整除 a。因此可以反复把数对换成 b 与余数，直到第二项为零。',
'对 48 和 18，余数是 12，数对变成 (18,12)。下一轮是 (12,6)，最后是 (6,0)。此时第一项 6 就是答案。每轮新余数严格小于旧除数，所以循环必定停止。',
'先把 a 改成 b 再算余数，会把原始信息覆盖掉。余数必须先暂存在单独变量里。','把一次更新看成同时替换两个变量，使用临时变量保留余数。','先求最大公约数，再用 a 除以它并乘 b 求最小公倍数。考虑数值上界。',[[48,18],[7,13],[5,5],[12,36],[1000,1],[91,35]],function gcd(a,b){return b?gcd(b,a%b):a},
`read a
read b
while b != 0
 int r = a % b
 a = b
 b = r
show a`);
task('气温跨度','同时维护最大与最小值','计算记录中最大值与最小值的差。',seqIO,
'第一项本身就是一个有效的候选值。先让最大值和最小值都等于它。每读一个新值，只可能改变其中一个极值；处理完第 i 项时，两者就准确描述已读前缀的范围。',
'对 3、-1、3、2，开始上下界都是 3。第二项把下界改为 -1，后两项不改变边界，跨度为 3 - (-1) = 4。若只有一个数，两者相等，差自然是 0。',
'把最大值初始设成 0 会破坏全负序列。第一次读取 a[0] 之前也必须确认序列非空。','用第一项初始化两个边界，从下标 1 开始更新。','同时保存最大值第一次出现的下标。比较时应该用大于还是大于等于？',seqCases,(n,a)=>Math.max(...a)-Math.min(...a),
`read n
list n
int low = a[0]
int high = a[0]
for i 1 n
 if a[i] < low
  low = a[i]
 if a[i] > high
  high = a[i]
show high - low`);
task('连续上升的天数','连续区间与状态重置','求最长严格递增的连续区间长度。相等也会打断递增。',seqIO,
'维护两个长度。当前长度指恰好在这一项结束的递增段，历史最长值记录所有已经遇到的段。相邻两项满足递增时延长当前段，否则以新元素为起点重新计为 1。',
'对 3、-1、3、2，当前段长度依次为 1、1、2、1。最后一个长度是 1，历史最长值却是 2。只有一个数的序列也有长度为 1 的有效段。',
'不能跳过不合条件的中间项，那样得到的是非连续子序列。重置为 0 也会漏算新起点。','逐对比较相邻项，当前长度和最佳长度要分开保存。','把条件改成非递减，用 3、3、3 比较两个版本的差异。',seqCases,(n,a)=>{let r=1,h=1;for(let i=1;i<n;i++){r=a[i]>a[i-1]?r+1:1;h=Math.max(h,r)}return h},
`read n
list n
int run = 1
int best = 1
for i 1 n
 if a[i] > a[i - 1]
  run += 1
 else
  run = 1
 if run > best
  best = run
show best`);
task('高于平均值','用整数比较平均数','统计严格大于全体平均值的元素个数。',seqIO,
'第一遍统计总和；第二遍才有足够的信息判定每一项。因为 n 为正，所以 x 大于 total / n 等价于 x × n 大于 total。这样做可以完全避免先整除导致的小数损失。',
'3、-1、3、2 的总和为 7。四项分别乘以 4 得到 12、-4、12、8，有三项严格大于 7。全体相等时每次比较都恰好相等，计数为 0。',
'如果总和为负，不同语言对整数商的舍入规则可能不同。交叉相乘还能使四门语言行为一致，但应确认乘积不会溢出。','先算总和，再比较 a[i] × n 与总和。','改成求不低于平均值的数。用全相等数据判断是否正确处理等号。',seqCases,(n,a)=>a.filter(x=>x*n>addAll(a)).length,
`read n
list n
int total = 0
for i 0 n
 total += a[i]
int count = 0
for i 0 n
 if a[i] * n > total
  count += 1
show count`);
