from pathlib import Path
import os,shutil
os.chdir(Path(__file__).parent)
assets=Path('../android/app/src/main/assets')
engine=assets/'engine'
def cp(src,dst):
 dst=engine/dst
 dst.parent.mkdir(exist_ok=True,parents=True)
 shutil.copyfile(src,dst)
for f in Path('clang/gen').glob('*'): cp(f,'clang/'+f.name)
for f in Path('browser_wasi_shim/dist').glob('*.js'): cp(f,'wasi/'+f.name)
for f in Path('pyodide').glob('*'):
 if f.name in ['pyodide.asm.js','pyodide.asm.wasm','pyodide.mjs','pyodide.js','python_stdlib.zip','pyodide-lock.json']:cp(f,'py/'+f.name)
for f in Path('core').rglob('*'):
 if f.suffix in ('.dll','.dat','.wasm') or f.name in ['dotnet.js','dotnet.native.js','dotnet.runtime.js','initializeWasmSharpModule.js']:
  cp(f,'cs/'+str(f.relative_to('core')))
import re
dot=(engine/'cs/dotnet.js')
dot.write_text(re.sub(r'^import (\w+) from "(\./[^"]+)";',r'const \1=new URL("\2",import.meta.url).href;',dot.read_text('utf8'),flags=re.M),encoding='utf8')
cp('runner.js','runner.js')
cp('core/LICENSE','licenses/WasmSharp.txt')
cp('browser_wasi_shim/LICENSE-MIT','licenses/browser-wasi-shim.txt')
print(sum(f.stat().st_size for f in engine.rglob('*') if f.is_file()))
