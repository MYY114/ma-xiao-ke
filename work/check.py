from pathlib import Path
import os, io, contextlib,json,subprocess
os.chdir(Path(__file__).parent)
samples=json.load(open('samples.json',encoding='utf-8'))
for item in [x for x in samples if x['l']==3]:
    out=io.StringIO()
    with contextlib.redirect_stdout(out):
        exec(item['code'],{})
    assert out.getvalue().strip()==item['output'],item
print("Python samples passed",flush=True)
root=Path('verify').resolve()
root.mkdir(exist_ok=True)
os.chdir(root)
os.environ.update(DOTNET_CLI_HOME=str(root),DOTNET_CLI_TELEMETRY_OPTOUT='1',DOTNET_NOLOGO='true')
Path('check.csproj').write_text('<Project Sdk="Microsoft.NET.Sdk"><PropertyGroup><OutputType>Exe</OutputType><TargetFramework>net9.0</TargetFramework><LangVersion>10.0</LangVersion><NuGetAudit>false</NuGetAudit></PropertyGroup></Project>')
units=[]
checks=[]
for i,item in enumerate(x for x in samples if x['l']==2):
    code=item['code']
    before,body=code.split('\n\n',1)
    main,_,extra=body.partition('\n\n')
    if extra.startswith('static '): main,extra=body,''
    units.append('namespace Test%d {\n%s\npublic class Run {public static void Demo(){\n%s\n}}\n%s\n}'%(i,before,main,extra))
    checks.append('s.GetStringBuilder().Clear(); Test%d.Run.Demo(); if(s.ToString().Replace("\\r","").Trim()!=%s)throw new System.Exception("Mismatch %d");'%(i,json.dumps(item['output']),i))
Path('Program.cs').write_text('using System;\nclass Program { static void Main() { var s=new System.IO.StringWriter(); Console.SetOut(s);\n'+'\n'.join(checks)+'}}\n'+'\n'.join(units))
subprocess.run(['dotnet','run','--project','check.csproj'],check=True)
print('C# samples passed',flush=True)
