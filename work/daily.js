function challenge(day,l){
  const seed=Math.floor(Date.parse(day+'T00:00:00Z')/86400000),t=(seed*7+5)%18, cycle=Math.floor(seed/18);
  const n=4+(cycle*3+t)%5,k=2+(cycle+t)%3,b=n+k,a=[n,2,k,1,b],py=l===3;
  const line=s=>s+(py?'':';'),init=(v,x)=>interactive(l,v,x),loop=(end,s,start=1)=>rangeLoop(l,end,s,start);
  const cond=(test,s)=>py?'if '+test+':\n    '+s:'if ('+test+') '+s;
  const seq=items(l,a.join(', ')), div=py?' // ':' / ';
  const question='这段程序最终会输出什么？';
  let info;
  function build(title,tag,desc,hint,parts,value,other,why,ref,level='简单'){
    const opts = [...new Set([value,...other,value+2,value+1,value-1,value+3])].slice(0,4).map(String);
    info={id:day,l,title,desc,hint,question,tag,code:source(l,[...parts,stmt(l,'result')].join(nl)),opts,why,ref,level};
  }
  const sum=n*(n+1)/2;
  switch(t){
    case 0: build('装满几个盒子','整数运算','把物品平均分装，算算还剩多少件。','余数一定小于每盒的容量。',[init('count',n*k+1),init('result','count % '+k)],1,[n,n*k,k],'一共有 '+(n*k+1)+' 件，每盒装 '+k+' 件，可以装满 '+n+' 盒，还剩下 1 件。',3);break;
    case 1: build('阶梯上的数字','循环','每登一级就加上它的编号，求最后的总和。','从 1 开始，循环不包含结束值。',[init('result',0),loop(n+1,line('result += i'))],sum,[sum-n,sum+1,n],'逐轮累加 1 到 '+n+'，首尾配对可得 '+n+' × '+(n+1)+' ÷ 2 = '+sum+'。',6);break;
    case 2: build('跳过一个数字','循环控制','循环里有一轮被跳过，求最终的累加值。','continue 只会跳过当前这一轮。',[init('result',0),loop(n+1,cond('i == '+k,line('continue'))+nl+line('result += i'))],sum-k,[sum,sum-n,k],'从 1 到 '+n+' 的和是 '+sum+'。遇到 '+k+' 时没有执行加法，减掉这一项就得到 '+(sum-k)+'。',8);break;
    case 3: build('翻倍的星星','循环','星星数量每轮翻一倍，推算循环结束时的数量。','先确定有几轮，再从初始值开始逐次翻倍。',[init('result',k),loop(4,line('result *= 2'),0)],16*k,[8*k,32*k,k+8],'循环变量依次为 0、1、2、3，共翻倍四次。'+k+' × 16 = '+(16*k)+'。',6);break;
    case 4: build('找出最大值','序列','逐一比较一组整数，判断哪个值被保留到最后。','只有找到更大的值时才更新记录。',[seq,init('result','a[0]'),loop(5,cond('a[i] > result',line('result = a[i]')))],b,[n,k,1],'第一项为 '+n+'，中间的数都不大于它，最后一项 '+b+' 才会替换当前最大值。',11);break;
    case 5: build('拆开两位数','整数运算','用整数除法和取余，把一个数拆成十位与个位。','正整数除以 10 的整数商是十位，余数是个位。',[init('x',n*10+k),init('result','x'+div+'10 + x % 10')],n+k,[n,k,n*k],'十位为 '+n+'，个位为 '+k+'，相加得到 '+(n+k)+'。',3);break;
    case 6: {const half=Math.floor(n/2);build('偶数的和','条件分支','只给偶数加分，计算所有轮次结束后的总分。','被 2 整除的数字满足条件。',[init('result',0),loop(n+1,cond('i % 2 == 0',line('result += i')))],half*(half+1),[sum,half,half*half],'符合条件的数是 '+Array.from({length:half},(_,i)=>(i+1)*2).join('、')+'，把这些数加起来得到 '+half*(half+1)+'。',4);break;}
    case 7: build('交换之后','变量','用一个临时变量交换两个数，追踪赋值顺序。','先记录 temp 保存的旧值。',[init('x',b),init('y',k),init('temp','x'),line('x = y'),line('y = temp'),init('result','y - x')],n,[-n,0,b+k],'交换后 y 为 '+b+'，x 为 '+k+'，用 y 减 x 得到 '+n+'。',1);break;
    case 8: {const v=n*k+1;build('倒数到零','循环','每轮减少固定的数量，计算执行的总次数。','最后剩下的 1 仍满足进入循环的条件。',[init('x',v),init('result',0),py?'while x > 0:\n    x -= '+k+'\n    result += 1':'while (x > 0) {\n    x -= '+k+';\n    result += 1;\n}'],n+1,[n,n-1,v],'前 '+n+' 次减法后还剩 1，需要再执行一轮才能让条件为假。共执行 '+(n+1)+' 次。',7,'进阶');break;}
    case 9: build('首尾相加','序列','读取序列两个位置的元素，求它们的和。','五个元素的下标是 0 到 4。',[seq,init('result','a[0] + a[4]')],n+b,[n+1,b,2+b],'下标 0 是 '+n+'，下标 4 是 '+b+'。相加得到 '+(n+b)+'。',10);break;
    case 10: build('中途停止','循环控制','遇到停止条件就退出，找出最后一次更新的值。','先判断再赋值，触发 break 的那轮不会更新结果。',[init('result',0),loop(b+1,cond('i == '+n,line('break'))+nl+line('result = i'))],n-1,[n,b,0],'当 i 等于 '+n+' 时先执行 break，上一次赋值时 i 为 '+(n-1)+'。',8);break;
    case 11: build('更新后的分数','变量','连续两次修改同一个变量，计算最后的得分。','第二次修改用的是第一次修改后的值。',[init('result',n),line('result += '+k),line('result *= 2')],2*b,[n+2*k,2*n+k,b],'先加得到 '+b+'，再将这个结果翻倍得到 '+2*b+'。',1);break;
    case 12: {let val=(n-1)*n/2;build('相邻两项之差','序列','累加相邻元素的差值，看看哪些项会互相抵消。','展开前两项，可以发现同一个数先被加上再被减去。',[seq,init('result',0),loop(5,line('result += a[i] - a[i - 1]'))],k,[0,-k,n+b],'展开后中间三项抵消，只剩 a[4] - a[0]，也就是 '+b+' - '+n+' = '+k+'。',11,'进阶');break;}
    case 13: build('两个条件的交集','逻辑运算','统计落在指定区间内的整数个数。','左端点包含在内，右端点排除在外。',[init('result',0),loop(b+1,cond('i >= '+k+(py?' and ':' && ')+'i < '+b,line('result += 1')))],n,[n+1,n-1,b],'符合条件的是 '+k+' 到 '+(b-1)+'，共 '+b+' - '+k+' = '+n+' 个。',5);break;
    case 14: {const val=k*(k+1)*(2*k+1)/6;build('平方和','循环','把每轮的编号乘以自身，再加进总数。','先算每轮的乘积，最后求和。',[init('result',0),loop(k+1,line('result += i * i'))],val,[k*k,k*(k+1)/2,2*k],'每轮加的是编号的平方。'+Array.from({length:k},(_,i)=>(i+1)**2).join(' + ')+' = '+val+'。',6);break;}
    case 15: build('隐藏的下标','序列','先计算取余表达式，再找出对应的元素。','方括号里面的算式会先求值。',[seq,init('x',b),init('result','a[x % 5]')],a[b%5],[n,k,2,1,b],'先求 '+b+' % 5，得到下标 '+(b%5)+'。从 0 开始数，对应元素是 '+a[b%5]+'。',10);break;
    case 16: {const count=Math.floor(n/2);build('交替加减','循环','按编号的奇偶决定加或减，观察成对的变化。','把相邻的奇数轮与偶数轮配成一组。',[init('result',0),loop(2*count+1,py?'if i % 2 == 0:\n    result += i\nelse:\n    result -= i':'if (i % 2 == 0) result += i;\nelse result -= i;')],count,[-count,0,2*count],'每组先减奇数，再加上比它大 1 的偶数，净增加 1。总共 '+count+' 组。',6,'进阶');break;}
    case 17: build('重排两位数','整数运算','交换十位和个位，重新组合成一个数字。','先提取个位，再乘以 10，把它放到十位。',[init('x',b*10+k>99?n*10+k:b*10+k),init('result','x % 10 * 10 + x'+div+'10')],k*10+(b>9?n:b),[n+k,n*10+k,k*10],'个位 '+k+' 乘以 10 后变成十位，再加上原来的十位 '+(b>9?n:b)+'。',3,'进阶');break;
  }
  return info;
}
