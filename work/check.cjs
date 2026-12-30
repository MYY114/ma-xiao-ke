const fs=require('fs'),path=require('path'),assert=require('assert');
process.chdir(__dirname);
const {lessons,challenge}=Function(['lessons','advanced','daily'].map(k=>fs.readFileSync(k+'.js','utf8')).join('\n')+'\nreturn {lessons:courses.flat(),challenge}')();
const all=[...lessons];const examples=[];
for(let i=0;i<270;i++){
 const d=new Date(Date.UTC(2026,11,29-i)).toISOString().slice(0,10);
 for(let l=0;l<4;l++){
   const x=challenge(d,l);
   assert.equal(x.opts.length,4);
   assert.equal(new Set(x.opts).size,4);
   if(i<18)all.push({...x,output:x.opts[0]});
   examples.push({...x,output:x.opts[0]})
 }
}
for(const x of all){
 assert(x.code&&!x.code.includes('undefined')&&x.title&&x.question&&x.why&&x.opts.length>=3);
}
console.log('Verified data structure',all.length,examples.length);
fs.writeFileSync('samples.json',JSON.stringify([...lessons,...examples]));
fs.writeFileSync('review.txt',all.map(x=>x.id+' '+x.title+'\n'+x.code+'\n'+x.output+'\n').join('\n'))
