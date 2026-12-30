from pathlib import Path
from xml.etree import ElementTree as ET
import os,subprocess,shutil,sys,zipfile
os.chdir(Path(__file__).resolve().parent)
tools=Path('tools').resolve()
bt=tools/'android-15'
android=tools/'android-35/android.jar'
jdk=tools/'jdk17.0.21_1/bin'
java=jdk/'java.exe'
aapt=bt/'aapt2.exe'
app=Path('app/src/main')
work=Path('build')
keys=Path('signing')
for p in [work/'java',work/'dex',keys]:
    p.mkdir(exist_ok=True,parents=True)
os.environ['JAVA_HOME']=str(jdk.parent)
def run(*args):
    print('>>',Path(args[0]).name,flush=True)
    subprocess.run([str(a) for a in args],check=True)
if '--resign' not in sys.argv:
    run(aapt,'compile','--dir',app/'res','-o',work/'res.zip')
    run(aapt,'link','-o',work/'resources.apk','-I',android,'--manifest',app/'AndroidManifest.xml',
        '--min-sdk-version','26','--target-sdk-version','35','-A',app/'assets',work/'res.zip')
    run(jdk/'javac.exe','-encoding','UTF-8','-g:none','-source','8','-target','8','-bootclasspath',str(android)+os.pathsep+str(bt/'core-lambda-stubs.jar'),'-d',work/'java',*(app/'java').rglob('*.java'))
    run(java,'-Xmx512m','-cp',bt/'lib/d8.jar','com.android.tools.r8.D8','--release','--min-api','26','--lib',android,'--output',work/'dex',*(work/'java').rglob('*.class'))
    shutil.copyfile(work/'resources.apk',work/'package.apk')
    with zipfile.ZipFile(work/'package.apk','a') as apk:
        apk.write(work/'dex/classes.dex','classes.dex',compress_type=zipfile.ZIP_STORED)
    run(bt/'zipalign.exe','-f','4',work/'package.apk',work/'aligned.apk')
with zipfile.ZipFile(work/'aligned.apk') as aligned:
    assert aligned.read('assets/island.html')==(app/'assets/island.html').read_bytes()
    assert aligned.read('classes.dex')==(work/'dex/classes.dex').read_bytes()
key=keys/'island.p12'
if not key.exists():
    run(jdk/'keytool.exe','-genkeypair','-noprompt','-keystore',key,'-alias','island','-storetype','PKCS12','-storepass:env','ISLAND_STORE_PASS','-keypass:env','ISLAND_STORE_PASS',
        '-keyalg','RSA','-keysize','3072','-sigalg','SHA256withRSA','-validity','12000','-dname','CN=Island Learning Offline,OU=Android,O=Island Learning')
signer=bt/'lib/apksigner.jar'
signed=work/'island-v2.apk'
run(java,'-jar',signer,'sign','--ks',key,'--ks-key-alias','island','--ks-pass','env:ISLAND_STORE_PASS','--v4-signing-enabled','false','--out',signed,work/'aligned.apk')
run(java,'-jar',signer,'verify','--verbose','--print-certs',signed)
run(bt/'zipalign.exe','-c','4',signed)
run(aapt,'dump','badging',signed)
run(aapt,'dump','permissions',signed)
with zipfile.ZipFile(signed) as apk:
    assert not apk.testzip()
    assert apk.read('assets/island.html')==(app/'assets/island.html').read_bytes()
    assert apk.read('assets/hills.png')==(app/'assets/hills.png').read_bytes()
    for name in ['island.html','hills.png']:
        (work/name).write_bytes(apk.read('assets/'+name))
    assert apk.read('classes.dex').startswith(b'dex\n')
    assert b'app/mashangdao/study/StudyActivity;' in apk.read('classes.dex')
    assert all(k in apk.namelist() for k in ['AndroidManifest.xml','resources.arsc','res/xml/shortcuts.xml'])
    engine = [x for x in (app/'assets/engine').rglob('*') if x.is_file()]
    for x in engine:
        assert apk.read(x.relative_to(app).as_posix()) == x.read_bytes(), x
    print('Verified all',len(engine),'engine files')
label=ET.parse(app/'res/values/strings.xml').find("string[@name='app_name']").text
version=ET.parse(app/'AndroidManifest.xml').getroot().get('{http://schemas.android.com/apk/res/android}versionName')
dest=Path('../../outputs')/f'{label}-{version}.apk'
dest.parent.mkdir(parents=True,exist_ok=True)
shutil.copyfile(signed,dest)
print('APK bytes',dest.stat().st_size)
