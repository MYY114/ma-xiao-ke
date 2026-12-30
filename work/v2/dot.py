from pathlib import Path
from zipfile import ZipFile
import re,os,base64,hashlib
os.chdir(Path(__file__).parent)
cs=Path('../android/app/src/main/assets/engine/cs')
dot=cs/'dotnet.js'
js=re.sub(r'^import (\w+) from "(\./[^"]+)";',r'const \1=new URL("\2",import.meta.url).href;',Path('core/dotnet.js').read_text('utf8'),flags=re.M)
with ZipFile('net.zip') as z:
 a=[]
 for f in z.namelist():
  n=Path(f).name
  if n in ('dotnet.native.wasm','dotnet.runtime.js','dotnet.native.js'):(cs/n).write_bytes(z.read(f))
  if n in ['LICENSE.TXT','THIRD-PARTY-NOTICES.TXT']:(cs.parent/'licenses'/('dotnet-'+n)).write_bytes(z.read(f))
  if not n.endswith('.dll'):continue
  if n.startswith(('Microsoft.VisualBasic','Microsoft.Win32.Registry','System.Data.','System.Drawing.','System.ServiceModel','System.Transactions','System.Linq.Parallel','System.IO.Pipes','System.Security.AccessControl')):continue
  data=z.read(f)
  (cs/n).write_bytes(data)
  integrity='sha256-'+base64.b64encode(hashlib.sha256(data).digest()).decode()
  if (Path('core')/n).exists():
   js=re.sub('("name": "'+re.escape(n)+r'",\s*"integrity": ")[^"]+',r'\1'+integrity,js)
  else:
   a.append('{"virtualPath":"%s","name":"%s","integrity":"%s","resolvedUrl":new URL("./%s",import.meta.url).href},'%(n,n,integrity,n))
 js=js.replace('"assembly": [','"assembly": [\n'+'\n'.join(a)+'\n',1)
 dot.write_text(js,encoding='utf-8')
 print(len(a),'framework modules restored')
