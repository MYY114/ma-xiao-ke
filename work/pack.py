from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
import json,os
os.chdir(Path(__file__).parent)
samples=json.load(open('samples.json',encoding='utf-8'))[:72]
names=['C','CPP','CSharp','Python']
langs=['C 语言','C++','C#','Python']
exts=['c','cpp','cs','py']
hints=['把程序打印的文字改成自己的名字。','改动初始分数，再预测新分数。','把长度换成 3.5，比较整数和小数一起计算的结果。','改变硬币数量，检查商和余数是否符合预期。','分别输入 59、60、61 作为初始分数，检查边界。','让 hour 等于区间两端的数字，看看会输出什么。','把循环的起始值改为 1，观察输出了几行。','把每次减少的量改为 2，推演结束条件。','交换 break 和 continue 的位置，再逐轮推演。','让函数改为返回原数的三倍。','给序列添加第四个元素，再读取最后一项。','统计所有偶数元素的和。']
guide="""码上岛  /  72 个编程示例

先打开「码上岛.html」学习，想动手时再解压这个文件包。
按语言、章号和节号查找源码。例如 Python/02/03.py 对应 Python 第 2 章第 3 节。
一次只运行一个示例。每个源文件开头都有中文练习提示，末尾有预期输出。

建议的练习方法
1. 先遮住预期输出，手算结果。
2. 在自己的编辑器中运行文件，比较预测与实际输出。
3. 改动一个条件或一个数，再试一次。把发生变化的原因写进小节笔记。
4. 前四章可在应用里切换语言，比较实现同一件事的不同语法。

在 Windows 终端中使用
以下命令从解压目录开始执行。只需准备正在学习的语言所对应的工具。
C 语言示例需要支持 C11 的编译器。以 GCC 为例
    gcc -std=c11 C/01/01.c -o lesson-c.exe
    .\\lesson-c.exe
C++ 示例使用 C++17。以 G++ 为例
    g++ -std=c++17 CPP/01/01.cpp -o lesson-cpp.exe
    .\\lesson-cpp.exe
C# 示例使用 .NET 6 或更高版本的顶级语句。请在装有 .NET SDK 的电脑上操作
    dotnet new console -n IslandDemo
    将 CSharp/01/01.cs 的内容粘贴到 IslandDemo/Program.cs，替换默认代码，再运行
    dotnet run --project IslandDemo
    下一节只需再替换 Program.cs 中的代码。请勿将所有 .cs 文件放在同一项目中编译。
Python 示例使用 Python 3.9 或更高版本
    python Python/01/01.py
    若使用 Windows Python 启动器，也可以输入 py -3 Python/01/01.py

源码索引
"""
def txt(s): return s.replace('\n','\r\n').encode('utf-8-sig')
archive=Path('../outputs/码上岛-72节示例源码.zip')
with ZipFile(archive,'w',ZIP_DEFLATED) as z:
    for x in samples:
        l,i=x['l'],x['i']
        if i==0:guide+='\n'+langs[l]+'\n'
        file=f'{names[l]}/{i//3+1:02d}/{i%3+1:02d}.{exts[l]}'
        section=f'{i//3+1}.{i%3+1}'
        guide+='  '+section+'  '+x['title']+'    '+file+'\n'
        line='# ' if l==3 else '// '
        practice=hints[i] if i<len(hints) else x['question']
        body=line+langs[l]+'  '+section+'  '+x['title']+'\n'+line+'动手试试  '+practice+'\n\n'+x['code']+'\n\n'+line+'预期输出\n'+''.join(line+v+'\n' for v in x['output'].split('\n'))
        z.writestr(file,txt(body))
    z.writestr('使用说明与课程索引.txt',txt(guide))
    z.writestr('关于插图.txt',txt('首页插图已内嵌在「码上岛.html」中，使用内置 ImageGen 生成。\n\n完整提示词\n\n'+Path('prompt.txt').read_text(encoding='utf8')))
with ZipFile(archive) as z:
    assert not z.testzip() and len(z.namelist())==74
    for f in z.namelist():
        if f.endswith('py'):
            compile(z.read(f),f,'exec')
    print('Zip verified',archive.stat().st_size)
