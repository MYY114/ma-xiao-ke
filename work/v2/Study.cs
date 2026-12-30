using System;
using System.IO;
using System.Linq;
using System.Text;
using System.Reflection;
using System.Threading.Tasks;
using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
public class Study {
 sealed class Limited:TextWriter {
    readonly StringBuilder b=new StringBuilder();
    public override Encoding Encoding=>Encoding.UTF8;
    public override void Write(char c){if(b.Length>=16384)throw new Exception("输出超过 16 KB");b.Append(c);}
    public override string ToString()=>b.ToString();
 }
 public static int Main(string[] args) {
   try {
    var src=File.ReadAllText("/main.cs");
    var tree=CSharpSyntaxTree.ParseText(src,path:"main.cs");
    var refs=File.ReadAllLines("/refs").Where(x=>x.Length>0).Select(x=>MetadataReference.CreateFromFile("/"+x));
    var cp=CSharpCompilation.Create("Practice",new[]{tree},refs,new CSharpCompilationOptions(OutputKind.ConsoleApplication,concurrentBuild:false));
    using var ms=new MemoryStream();
    var emit=cp.Emit(ms);
    if(!emit.Success){
      File.WriteAllText("/problem",string.Join("\n",emit.Diagnostics.Where(d=>d.Severity==DiagnosticSeverity.Error).Take(6)));
      return 1;
    }
    var image=ms.ToArray();
    var old=Console.Out;var stdin=TextReader.Null;var err=Console.Error;
    for(int i=0;i<int.Parse(args[0]);i++){
      var stdout=new Limited();
      var e=new Limited();
      try {
        var entry=Assembly.Load(image).EntryPoint;
        Console.SetOut(stdout);Console.SetError(e);
        Console.SetIn(new StringReader(File.ReadAllText("/in"+i)));
        var ret=entry.Invoke(null,entry.GetParameters().Length==0?null:new object[]{new string[0]});
        if(ret is Task t) t.GetAwaiter().GetResult();
        if(ret is int n&&n!=0)throw new Exception("程序退出码 "+n);
        File.WriteAllText("/out"+i,stdout.ToString());
        File.WriteAllText("/err"+i,e.ToString());
      }catch(Exception ex){
        File.WriteAllText("/problem","第 "+(i+1)+" 组数据\n"+ex.GetBaseException().Message);return 2;
      }finally{Console.SetIn(stdin);Console.SetOut(old);Console.SetError(err);}
    }
    return 0;
   }catch(Exception ex){File.WriteAllText("/problem",ex.ToString());return 3;}
 }
}
