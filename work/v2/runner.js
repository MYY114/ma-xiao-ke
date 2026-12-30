/* One worker per submission. Only this closure owns the return port. */
self.onmessage=async ({data,ports})=>{
 const send=value=>ports[0].postMessage(value);
 const {lang,code,inputs}=data;
 const enc=new TextEncoder(),dec=new TextDecoder();
 const limit=16384;
 const stage=(label,index=-1)=>send({label,index});
 function outbox(){
   const chunks=[];let count=0;
   return {write(data){if(!data)return;count+=data.length;if(count>limit)throw Error('输出超过 16 KB，请检查循环或减少打印。');chunks.push(data.slice())},
    read(){const bytes=new Uint8Array(count);let p=0;for(const chunk of chunks){bytes.set(chunk,p);p+=chunk.length}return dec.decode(bytes)}};
 }
 function failure(s){throw Error(String(s).slice(0,3000))}
 let run,phase='准备运行环境';
 try{
   stage(phase);
   if(lang===0||lang===1){
    const {runClang}=await import('./clang/bundle.js');
    const {WASI,OpenFile,File,ConsoleStdout}=await import('./wasi/index.js');
    phase='编译';stage('Clang 正在编译');
    const warn=outbox(),file=lang?'main.cpp':'main.c';let compiled;
    try{
     compiled=await runClang([lang?'clang++':'clang',lang?'-std=c++17':'-std=c11',...(lang?['-fno-exceptions']:[]),'-fno-color-diagnostics','-O0',file,'-o','run.wasm'],{[file]:code},{stderr:warn.write,stdout:warn.write});
    }catch(e){failure(warn.read()||e.message||'编译失败')}
    const program=await WebAssembly.compile(compiled['run.wasm']);
    run=async input=>{
     const out=outbox(),err=outbox();
     const io=new WASI(['main'],[],[new OpenFile(new File(enc.encode(input))),new ConsoleStdout(out.write),new ConsoleStdout(err.write)],{debug:false});
     const instance=await WebAssembly.instantiate(program,{wasi_snapshot_preview1:io.wasiImport});
     const exit=io.start(instance);
     if(exit)failure(err.read()||'程序退出码 '+exit);
     return {text:out.read(),note:(warn.read()+err.read()).slice(0,1000)};
    };
   }else if(lang===2){
self.dotnetSidecar=true;
    const {dotnet}=await import('./sharp/dotnet.js');
    const api=await dotnet.create(),fs=api.Module.FS;
    const res=api.getConfig().resources;
    const refs=res.coreAssembly.concat(res.assembly).filter(x=>/^(System|mscorlib|netstandard)/.test(x.name));
    await Promise.all(refs.map(async f=>{
      const data=await fetch(new URL('sharp/'+f.name,self.location.href));
      fs.writeFile('/'+f.name,new Uint8Array(await data.arrayBuffer()));
    }));
    fs.writeFile('/refs',refs.map(f=>f.name).join('\n'));
    fs.writeFile('/main.cs',code);
    inputs.forEach((s,i)=>fs.writeFile('/in'+i,s&&!s.endsWith('\n')?s+'\n':s));
    phase='编译';stage('Roslyn 正在编译并执行');
    const exit=await api.runMain('Study',[String(inputs.length)]);
    const read=name=>fs.readFile('/'+name,{encoding:'utf8'});
    if(exit){phase=exit===1?'编译':'运行';failure(read('problem'))}
    inputs.forEach((s,i)=>send({result:{text:read('out'+i),note:read('err'+i)},index:i}));
    send({finished:true});return;

   }else{
    const {loadPyodide}=await import('./py/pyodide.mjs');
    const py=await loadPyodide({indexURL:new URL('py/',self.location.href).href,fullStdLib:false});
    phase='语法检查';py.globals.set('_source',code);
    py.runPython("import sys, io, contextlib, traceback\n_program=compile(_source,'main.py','exec')\nclass _Stream(io.StringIO):\n    def write(self, s):\n        if self.tell()+len(s)>16384: raise RuntimeError('输出超过 16 KB')\n        return super().write(s)");
    run=async input=>{
      py.globals.set('_input',input);
      const text=py.runPython("sys.stdin=io.StringIO(_input)\n_out=_Stream()\nwith contextlib.redirect_stdout(_out), contextlib.redirect_stderr(_Stream()):\n    try:\n        exec(_program,{'__name__':'__main__'})\n    except SystemExit as e:\n        if e.code: raise RuntimeError(str(e.code))\n_out.getvalue()");
      return {text,note:''};
    };
   }
   for(let i=0;i<inputs.length;i++){
    phase='运行';stage('运行 '+(i+1)+' / '+inputs.length,i);
    const input=inputs[i].replace(/\r\n?/g,'\n');
    const result=await run(input&&!input.endsWith('\n')?input+'\n':input);
    send({result,index:i});
   }
   send({finished:true});
 }catch(e){
   let problem=String(e.message||e);
   if(lang===3&&problem.includes('File "main.py"'))problem=problem.slice(problem.indexOf('File "main.py"'));
   send({error:phase+'出错\n'+problem.slice(0,2600)});
 }
};
