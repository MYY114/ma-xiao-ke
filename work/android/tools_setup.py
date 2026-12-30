from pathlib import Path
import hashlib,zipfile
tools=Path(__file__).resolve().parent/'tools'
for name,chk in [('build-tools_r35_windows.zip','af059bb67cf7786f45ee0db85e2d24985df1b4b6'),('platform-35_r02.zip','0bb560a90a7a2cbd0dd8348224d518b638fe7949'),('amazon-corretto-17.0.21.1.2-windows-x64-jdk.zip','2c8f079d861a42574718085186dccd0a15376dd6922f6abd395b4be436d780c2')]:
 f=tools/name
 with f.open('rb') as handle: assert hashlib.file_digest(handle,'sha256' if len(chk)==64 else 'sha1').hexdigest()==chk
 print(f,'validated',flush=True)
 with zipfile.ZipFile(f) as z:
  for path in z.namelist():
   inner=path.split('/',1)[-1]
   if name.startswith('build') and inner not in ['aapt.exe','aapt2.exe','zipalign.exe','lib/apksigner.jar','lib/d8.jar','libwinpthread-1.dll','dexdump.exe']:continue
   if name.startswith('platform') and inner!='android.jar':continue
   if name.startswith('amazon') and (not inner.startswith(('conf/','lib/','bin/','legal/','LICENSE','release')) or inner.endswith(('.pdb','src.zip'))):continue
   z.extract(path,tools)
