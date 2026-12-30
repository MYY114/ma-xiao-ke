from pathlib import Path
import os,json,subprocess,re
os.chdir(Path(__file__).parent)
samples=json.load(open('samples.json',encoding='utf8'))
zig=Path('compilers/ziglang/zig.exe').resolve()
cache=Path('verify').resolve()
os.environ.update(ZIG_GLOBAL_CACHE_DIR=str(cache/'globalcache'),ZIG_LOCAL_CACHE_DIR=str(cache/'localcache'))
os.chdir(cache)
for l,ext,compiler,std in [(0,'c','cc','c11'),(1,'cpp','c++','c++17')]:
    headers=set()
    units=[]
    calls=[]
    expected=[]
    for i,record in enumerate(x for x in samples if x['l']==l):
        code=record['code']
        headers.update(re.findall('#include .*',code))
        code=re.sub('#include .*','',code)
        code=code.replace('int main(',f'int test{i}(').replace('struct Item',f'struct Item{i}').replace('struct Point',f'struct Point{i}')
        units.append(code)
        calls.append(f'if(test{i}()) return 1;')
        expected.append(record['output'])
    program=Path('check.'+ext)
    program.write_text('\n'.join(sorted(headers)+units+['int main(void) {']+calls+['return 0;}']))
    exe=cache/(ext+'.exe')
    subprocess.run([zig,compiler,'-std='+std,'-O0',str(program),'-o',exe],check=True)
    actual=subprocess.check_output([exe],text=True).strip()
    assert actual=='\n'.join(expected),ext
    print(ext,len(expected),'verified',flush=True)
