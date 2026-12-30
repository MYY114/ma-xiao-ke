import shutil,json,hashlib,base64,re,subprocess,os
from pathlib import Path
from zipfile import ZipFile
os.chdir(Path(__file__).parent)
d=Path('../android/app/src/main/assets/engine/sharp')
d.mkdir(exist_ok=True)
sdk=Path('C:/Program Files/dotnet/sdk/9.0.317/Roslyn/bincore')
names='System.Private.CoreLib System.Runtime.InteropServices.JavaScript System.Runtime System.Console System.Collections System.Collections.Concurrent System.Collections.Immutable System.Collections.NonGeneric System.Collections.Specialized System.ComponentModel System.ComponentModel.Primitives System.ComponentModel.TypeConverter System.Text.RegularExpressions System.Memory System.Private.Uri System.Runtime.Extensions System.Runtime.InteropServices System.Runtime.Loader System.Threading System.Threading.Tasks System.Threading.Thread System.Threading.ThreadPool System.Threading.Tasks.Parallel System.Diagnostics.Debug System.Diagnostics.Tracing System.Diagnostics.StackTrace System.Security.Cryptography System.Reflection.Metadata System.Reflection System.Reflection.Emit System.Reflection.Primitives System.Text.Encoding.Extensions System.Text.Encoding System.Text.Encoding.CodePages System.IO.Compression System.IO.FileSystem System.IO System.Linq System.Linq.Expressions System.ObjectModel System.Runtime.Numerics System.Numerics.Vectors System.Numerics System.Globalization System.Private.Xml System.Xml.ReaderWriter System.Xml.XDocument System.Private.Xml.Linq System.Runtime.CompilerServices.Unsafe System.Resources.ResourceManager System.Buffers System.ValueTuple System.Net.Primitives System.Net.Http System.Net.Requests System.Diagnostics.FileVersionInfo System.Diagnostics.Process System.Diagnostics.TraceSource System.Threading.Timer System.Runtime.Intrinsics System System.Console System.Text.Json mscorlib netstandard'.split()
names.extend('System.IO.MemoryMappedFiles System.Text.Encoding.CodePages System.Linq.Parallel System.Xml.Linq System.Runtime.Serialization.Primitives System.Xml.XmlDocument System.Reflection.Extensions System.Reflection.Emit.ILGeneration System.Reflection.Emit.Lightweight System.Threading.Channels System.Runtime.Serialization.Json System.Diagnostics.Tools System.ComponentModel.EventBasedAsync System.Diagnostics.DiagnosticSource System.Diagnostics.Contracts System.Diagnostics.FileVersionInfo'.split())
with ZipFile('net.zip') as z:
 for f in z.namelist():
  n=Path(f).name
  if n in ('dotnet.native.js','dotnet.runtime.js','dotnet.native.wasm') or (n.endswith('.dll') and n[:-4] in names):(d/n).write_bytes(z.read(f))
for n in ['Microsoft.CodeAnalysis','Microsoft.CodeAnalysis.CSharp']:shutil.copyfile(sdk/(n+'.dll'),d/(n+'.dll'))
for data in Path('core').glob('*.dat'):shutil.copy(data,d)
subprocess.run(['dotnet',sdk/'csc.dll','-nologo','-nowarn:1701,1702','-noconfig','-nostdlib','-target:exe','-out:'+str(d/'Study.dll'),*['-r:'+str(f) for f in d.glob('*.dll') if f.name!='Study.dll'],'Study.cs'],check=True)
js=Path('core/dotnet.js').read_text('utf8')
js=js[:js.index('import dotnet_native_wasm')]+js[js.index('var e=!1;const t=async'):]
def item(f):
 return {"virtualPath":f.name,"name":f.name,"integrity":"sha256-"+base64.b64encode(hashlib.sha256(f.read_bytes()).digest()).decode(),"resolvedUrl":"#"+f.name}
cfg={'mainAssemblyName':'Study','resources':{'jsModuleNative':[{'name':'dotnet.native.js','moduleExports':'$native'}],'jsModuleRuntime':[{'name':'dotnet.runtime.js','moduleExports':'$runtime'}],'wasmNative':[item(d/'dotnet.native.wasm')],'icu':[item(f) for f in d.glob('*.dat')],'coreAssembly':[],'assembly':[],'satelliteResources':{}},'debugLevel':0,'linkerEnabled':False}
for f in d.glob('*.dll'):
 cfg['resources']['coreAssembly' if f.stem in names[:2] else 'assembly'].append(item(f))
rep=json.dumps(cfg).replace('"$native"','dotnet_native_js').replace('"$runtime"','dotnet_runtime_js')
rep=re.sub(r'"#([^"]+)"',r'new URL("./\1",import.meta.url).href',rep)
js=js[:js.index('/*json-start*/')]+rep+js[js.index('/*json-end*/'):]
(d/'dotnet.js').write_text(js,encoding='utf8')
