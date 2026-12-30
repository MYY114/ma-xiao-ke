const languages = ['C 语言','C++','C#','Python'], versions = ['C11','C++17','C# 10 · .NET 6+','Python 3.9+'];
const chapterNames = ['起步与变量','运算与判断','循环控制','函数与序列'];
const catalogs = [
 ['指针与内存','结构体与字符串'],
 ['引用与容器','类与标准算法'],
 ['类型与属性','集合与查询'],
 ['常用数据结构','地道的 Python']
].map(x=>chapterNames.concat(x));
const courses = [[],[],[],[]];
const nl = '\n';
function source(l, body, extra='', headers=''){
  const pad = body.split(nl).map(s=>'    '+s).join(nl);
  if(l===3) return (extra? extra+'\n\n':'') + body;
  if(l===2) return 'using System;\n'+headers+'\n'+body+(extra?'\n\n'+extra:'');
  return (l?'#include <iostream>\n':'#include <stdio.h>\n')+headers+'\n'+(extra?extra+'\n\n':'')+(l?'int main()':'int main(void)')+' {\n'+pad+'\n    return 0;\n}';
}
const stmt = (l,x,fmt='%d')=>['printf("'+fmt+'\\n", '+x+');',"std::cout << "+x+" << '\\n';",'Console.WriteLine('+x+');','print('+x+')'][l];
function make(l,title,intro,detail,code,output,question,opts,why){
  const id=l+'-'+courses[l].length;
  courses[l].push({id,l,i:courses[l].length,title,intro,detail,code,output:String(output),question,opts:opts.split('|'),why});
}
function shared(title,intro,tips,examples,out,q,answers,why){
  const pick=(v,i)=>Array.isArray(v)?v[i]:v;
  for(let l=0;l<4;l++) make(l,title,intro,pick(tips,l),pick(examples,l),out,pick(q,l),pick(answers,l),pick(why,l));
}
const inAll = f=>languages.map((_,l)=>f(l));
const interactive = (l,name,v)=>l===3?name+' = '+v:'int '+name+' = '+v+';';
const rangeLoop=(l,n,line,start=0)=>l===3?'for i in range('+start+', '+n+'):\n    '+line.replaceAll(nl,'\n    '):'for (int i = '+start+'; i < '+n+'; i++) {\n    '+line.replaceAll(nl,'\n    ')+'\n}';
shared('你好，世界','程序可以把结果写到屏幕上。先从最小的例子开始，找到引号里的文字，试着把它换成自己的名字。',[
 '程序从 main 开始。stdio.h 声明了输出函数 printf，\\n 表示换行。末尾的 return 0 表示正常结束。',
 '程序从 main 开始。iostream 提供标准输出流 std::cout，<< 把右边的内容送到这个流，最后输出换行符。',
 '这里使用顶级语句。using System 让你直接写 Console，WriteLine 会输出括号里的内容并换行。语句末尾加分号。',
 'Python 从上到下执行这行代码。print 是内置函数，引号把字符组成字符串，显示时不会印出两侧引号。'
],inAll(l=>source(l,l===0?'printf("Hello, world!\\n");':stmt(l,'"Hello, world!"'))),'Hello, world!',
 '把引号内的 Hello, world! 换成 2 + 3，保留引号和换行，屏幕会显示什么？','2 + 3|5|"2 + 3"','引号内的字符按原样显示。只有把加法写在字符串外面，程序才会计算它。');
shared('变量与赋值','变量给数据起了一个可重复使用的名字。赋值时先算右边的表达式，再用结果更新左边的变量。',[
 'int 声明整型变量。第二行读出旧分数 6，加 4 后写回 score。printf 的 %d 负责把整数按十进制形式输出。',
 'int 限定 score 存放整数。更新变量时只写名字，再次写 int 会在同一个作用域里重复声明。',
 'int 声明整数变量。先赋初值再使用，后续赋值会替换旧值。相等判断要使用两个等号。',
 '第一次赋值把名字 score 绑定到整数 6。第二行计算出一个新整数 10，再让 score 指向它。'
],inAll(l=>source(l,interactive(l,'score',6)+'\nscore = score + 4'+(l===3?'':';')+'\n'+stmt(l,'score'))),10,
 '若把初始值改为 9，其余代码不变，最终分数是多少？','13|9|10','赋值会根据当前值重新计算。新的初始值是 9，执行一次加 4 后得到 13。');
shared('基础数据类型','同一个数值可以有不同的表示方式。用整数记录个数，用浮点数记录可能含小数的长度。注意浮点数可能带有舍入误差。',[
 'double 可以保存带小数的值。整数 count 与它相乘时会转换为 double，%.1f 让结果保留一位小数。',
 'double 与 int 相乘得到 double。这里让编译器根据初始表达式推导 auto 变量的类型。',
 'double 用于双精度浮点数。乘法中 int 会提升为 double，var 会在编译时推断出 total 的类型。',
 '整数是 int，带小数点的数通常是 float。它们混合相乘得到 float，直接用名字接收计算结果。'
],inAll(l=>source(l,interactive(l,'count',3)+'\n'+(l===3?'length = 2.5\ntotal = count * length':'double length = 2.5;\n'+['double','auto','var'][l]+' total = count * length;')+'\n'+stmt(l,'total','%.1f'))),'7.5',
 '把 length 改为 1.5，计算结果是多少？','4.5|3|4','count 仍为 3，与 1.5 相乘得到 4.5，小数部分会保留。');
shared('整除与取余','把 17 枚硬币按每袋 5 枚来分。商告诉你能装满几袋，余数告诉你剩几枚。取余运算符是 %。',[
 '两个正整数用 / 相除会去掉小数部分。17 / 5 得 3，17 % 5 得 2。除数不能为零。',
 '两边都是整数时，/ 的结果也是整数，向零截断。余数可以通过 17 - 3 × 5 算出。',
 '整数相除得到整数商。用 % 检查一个数能否整除另一个数，例如 n % 2 == 0 可以判断偶数。',
 '用 // 向下取整，用 / 得到普通除法的结果。对于非负整数，17 // 5 得 3，余下的 2 可以用 % 取出。'
],inAll(l=>source(l,interactive(l,'coins',17)+nl+stmt(l,'coins '+(l===3?'//':'/')+' 5')+nl+stmt(l,'coins % 5'))),'3\n2','如果有 23 枚硬币，每袋仍装 5 枚，最后剩下几枚？','3|4|5','装满 4 袋需要 20 枚，23 - 20 = 3，所以 23 % 5 得到 3。');
shared('条件分支','条件语句让程序按情况走不同的路径。先找比较符号，再想一想刚好等于边界的值会走哪条路。',[
 '条件非零时执行 if 块，否则执行 else 块。>= 包含相等的情况。puts 输出一个字符串并换行。',
 '比较表达式会产生布尔值。条件为真时运行第一个花括号中的语句，然后跳过 else。',
 'if 括号里需要布尔表达式。两个分支只会进入其中一个，之后继续执行分支后面的代码。',
 '条件后面要加冒号。同一级的语句要有一致的缩进，通常用四个空格，else 与 if 对齐。'
],inAll(l=>source(l,interactive(l,'score',60)+nl+(l===3?'if score >= 60:\n    print("pass")\nelse:\n    print("retry")':'if (score >= 60) {\n    '+(l===0?'puts("pass");':stmt(l,'"pass"'))+'\n} else {\n    '+(l===0?'puts("retry");':stmt(l,'"retry"'))+'\n}'))),'pass',
 '把 >= 改成 >，score 仍等于 60，会输出什么？','retry|pass|两行都输出','60 并不大于 60，条件为假，所以只执行 else 分支。');
shared('组合多个条件','判断一个数是否落在指定区间，需要同时检查下界与上界。先算每个比较的真假，再用逻辑运算把它们连起来。',[
 '&& 要求两边都为真，|| 要求至少一边为真。左侧条件为假时，&& 会跳过右侧。结果用整数 1 或 0 表示。',
 '&& 表示逻辑与，|| 表示逻辑或。左侧为假时，&& 不再检查右侧。这里用条件运算符把真假转换为 1 或 0。',
 '&& 两侧都是布尔表达式。条件运算符会在成立时选取问号后的值，否则选取冒号后的值。',
 'and 要求两个比较都成立，or 只要求其中一个成立。Python 也支持连写 9 <= hour < 17，int 把真假转成 1 或 0。'
],inAll(l=>source(l,interactive(l,'hour',12)+nl+stmt(l,l===3?'int(hour >= 9 and hour < 17)':l===0?'hour >= 9 && hour < 17':'((hour >= 9 && hour < 17) ? 1 : 0)'))),1,
 '以下哪一个 hour 的值会使结果等于 1？','9|8|17','下界 9 包含在内，上界 17 排除在外，因此 9 至 16 的整数都符合要求。');
shared('for 循环','当重复次数明确时，用 for 循环驱动一段代码。把每一轮的计数值写在纸上，很容易发现多一次或少一次的问题。',[
 '先把 i 初始化为 0。每次执行循环体前检查 i < 3，执行后再用 i++ 增加 1。最后的 3 不会被输出。',
 'for 括号里的三部分分别是初始化、继续条件和每轮结束时的更新。计数变量 i 的作用域限制在循环里。',
 '每次进入循环前都要满足 i < 3。循环体结束后执行 i++，所以这段代码依次输出 0、1、2。',
 'range(0, 3) 包含起点 0，排除终点 3。每次循环把下一个值赋给 i，再执行缩进的代码。'
],inAll(l=>source(l,rangeLoop(l,3,stmt(l,'i')))),'0\n1\n2',
 '把起点从 0 改成 1，终点仍排除 3，会输出几行？','2 行|1 行|3 行','只有 1 和 2 会进入循环体，每次输出一行。');
shared('while 循环','如果只知道停止条件，可以在每一轮之前检查它。下面让数字从 3 开始倒数，检查条件、输出数字、减少 1，直到数字变成 0。',[
 '循环体会更新 n。删掉 n -= 1 会让条件一直为真，输出无法自行停止。',
 'while 先判断条件，可能一次也不执行。复合赋值 n -= 1 等价于将 n - 1 赋给 n。',
 'while 接收一个布尔条件。注意把更新 n 的语句放进花括号内，让条件有机会变为假。',
 '缩进的两行都属于循环体。若把 n -= 1 移到缩进外面，n 就无法在循环过程中减少。'
],inAll(l=>source(l,interactive(l,'n',3)+nl+(l===3?'while n > 0:\n    print(n)\n    n -= 1':'while (n > 0) {\n    '+stmt(l,'n')+'\n    n -= 1;\n}'))),'3\n2\n1',
 '如果 n 一开始就是 0，循环体会执行几次？','0 次|1 次|无限次','while 在循环体之前就会检查条件。第一次比较 0 > 0 为假，直接跳过。');
shared('跳过与退出','continue 会跳过当前轮剩下的语句，break 会直接结束当前这层循环。观察两处判断分别挡住了哪些数字。',[
 '遇到 continue 后，for 仍会执行 i++ 并再次判断条件。遇到 break 后就会离开循环。',
 '当 i 等于 2 时转到下一轮。等于 4 时直接退出，因此后面的 5 也不会输出。',
 '两个 if 各自只控制一条语句。先处理要跳过的值，再在到达停止值时退出。',
 'continue 后直接从 range 里取下一个值。break 发生时，即使范围中还剩下 5 也不会继续。'
],inAll(l=>source(l,rangeLoop(l,6,l===3?'if i == 2:\n    continue\nif i == 4:\n    break\nprint(i)':'if (i == 2) continue;\nif (i == 4) break;\n'+stmt(l,'i'),1))),'1\n3','把 break 换成 continue 后，最后输出的数字是什么？','5|4|3','2 和 4 都会被跳过，其余轮次照常运行，排除终点 6 之前的最后一个数是 5。');
const doubleDefs=['int twice(int x) {\n    return x * 2;\n}','int twice(int x) {\n    return x * 2;\n}','static int Twice(int x) {\n    return x * 2;\n}','def twice(x):\n    return x * 2'];
shared('函数与返回值','用函数封装一段可以反复使用的计算。调用时传入实际的值，函数内部通过参数接收它，再把结果返回调用处。',[
 '开头的 int 是返回类型，括号中的 int x 指定参数类型。把函数定义放在 main 之前，调用时编译器便知道它的声明。',
 '调用 twice 时参数 x 接收传入整数的副本。return 结束本次调用，并把整数结果交给输出流。',
 '这是一个局部函数，可以写在调用它的顶级语句后面。Twice 使用大写开头的命名，返回类型和参数类型都是 int。',
 '用 def 定义函数。执行到 return 时，函数结束并交回结果。print 负责显示这个返回值。'
],inAll(l=>source(l,stmt(l,l===2?'Twice(4)':'twice(4)'),doubleDefs[l])),8,
 '先把 3 传给函数，再把返回值传给同一个函数，最终得到多少？','12|6|9','内层调用先得到 6，外层调用再把 6 乘以 2，得到 12。');
const items=(l,values,name='a')=>['int '+name+'[] = { '+values+' };','int '+name+'[] = { '+values+' };','int[] '+name+' = { '+values+' };',name+' = ['+values+']'][l];
shared('序列与下标','把同类数据按顺序放在一起，可以通过位置读取其中一个元素。这里的下标从 0 开始，所以第二个元素的下标是 1。',[
 '数组 a 内有三个连续存放的 int。合法下标为 0、1、2。在 C 中访问范围外的元素会导致未定义行为。',
 '这里用内置数组保存三个整数，编译器可以从初始值推导长度。下标必须小于长度，访问越界会导致未定义行为。',
 'int[] 表示整数数组。a.Length 为 3，最后一个合法下标为 a.Length - 1。越界会抛出异常。',
 '列表用方括号建立。len(a) 返回长度 3。还可以用负下标从末尾数，a[-1] 取到最后一个元素。'
],inAll(l=>source(l,items(l,'8, 5, 9')+nl+stmt(l,'a[1]'))),5,
 '想取出数字 9，应使用哪个表达式？','a[2]|a[3]|a[0]','9 是第三个元素，下标为 3 - 1 = 2。');
shared('遍历与累加','把累加器初始化为 0，每访问一个元素就加上它。完成循环后，累加器里存放的就是整个序列的和。',[
 'sizeof a 是完整数组的字节数，除以单个元素的大小得到个数。这里的 a 是本地数组，不能把这个公式套用到指针参数上。',
 '范围 for 会把每个元素依次复制给 x，不需要手动处理下标。total += x 把这一项加入累计值。',
 'foreach 依次读出数组里的每一个整数，临时变量 x 代表当前元素。把输出放在循环外就只会显示最终结果。',
 'for x in a 直接遍历元素。注意最后的 print 已经取消缩进，因此只执行一次。'
],inAll(l=>source(l,items(l,'2, 4, 7')+nl+interactive(l,'total',0)+nl+['for (size_t i = 0; i < sizeof a / sizeof a[0]; i++) {\n    total += a[i];\n}','for (int x : a) {\n    total += x;\n}','foreach (int x in a) {\n    total += x;\n}','for x in a:\n    total += x'][l]+nl+stmt(l,'total'))),13,
 '若把 total 的初始值改成 1，最终会输出多少？','14|13|7','初始值也会参与累计，1 + 2 + 4 + 7 = 14。');
