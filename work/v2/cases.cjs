const {begin,test}=require('./engtest.cjs'),fs=require('fs');
const courses=Function(['lessons','advanced','v2/curriculum','v2/middle','v2/last'].map(f=>fs.readFileSync(__dirname+'/../'+f+'.js','utf8')).join('\n')+'\nreturn courses')();
begin(async p=>{
 for(const lang of [3,2,0,1]){
  let all=courses[lang].slice(18),code='',main='',inputs=[],answers=[],which=[];
  for(let x of all){
   const i=x.i;
   if(lang===3)code+='def task'+i+'():\n    '+x.code.replaceAll('\n','\n    ')+'\n';
   else if(lang===2)code+='static void task'+i+'(){\n'+x.code.split('\n').slice(1).join('\n')+'\n}\n';
   else code+=x.code.replace('int main(','int task'+i+'(')+'\n';
   for(let c of x.tests){inputs.push(c.input);for(let line of c.expected.split(String.fromCharCode(10))){answers.push(line);which.push([x.title,c.input])}main+='task'+i+'()'+(lang===3?'':';')+'\n'}
  }
  const src=lang===3?code+main:lang===2?'using System;\n'+code+main:code+'int main(){\n'+main+'return 0;\n}';
  const ret=await test(p,lang,src,[inputs.join('\n')]);
  if(!ret[0].result){console.log('failed',lang,JSON.stringify(ret).slice(0,1000));process.exitCode=1;continue}
  const actual=ret[0].result.text.trim().split(/\r?\n/);let failed=0;
  answers.forEach((x,i)=>{if(actual[i]!==x&&++failed<8)console.log('wrong',which[i],actual[i],x)});
  console.log(lang,actual.length,answers.length,'failed',failed);if(failed)process.exitCode=1;
 }
}).catch(e=>{console.error(e);process.exitCode=1})
