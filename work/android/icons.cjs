const fs=require('node:fs'),path=require('node:path');
const {grids,palette}=Function(fs.readFileSync(path.join(__dirname,'../art.js'),'utf8')+'\nreturn {grids,palette}')();
const out=path.join(__dirname,'app/src/main/res/drawable');fs.mkdirSync(out,{recursive:true});
const mascot=[
 '..KK.........KK..',
 '..KOK.......KOK..',
 '..KpOKKKKKKKOpK..',
 '..KpOOOWWWOOOpK..',
 '.KOOOOOWWWOOOWWK.',
 '.KOOWWWWWWWWWWWK.',
 'KWWWWWWWWWWWWWWWK',
 'KWWWKKWWWWWKKWWWK',
 'KWWWKKWWKWWKKWWWK',
 'KWppWWKWKWKWWppWK',
 '.KWWWWWKWKWWWWWK.',
 '..KKFFFFFFFFFKK..',
 '...KBBBBBBBBBK...',
 '...KDDDDDDDDDK...',
 '....KKKKKKKKK....'
];
function sprite(name,rows,size){
 const width=Math.max(...rows.map(row=>row.length))*size;
 const ox=(108-width)/2,oy=(108-rows.length*size)/2;
 const colors={};
 rows.forEach((row,i)=>{
  const parts=row.match(/(.)\1*/g);let x=ox;
  for(const s of parts){
   const color=palette[s[0]],w=s.length*size;
   if(color)(colors[color]??=[]).push('M'+x+','+(oy+i*size)+'h'+w+'v'+size+'h-'+w+'z');
   x+=w;
  }
 });
 const cartoon=name==='launcher'?'<path android:fillColor="#FFA625" android:pathData="M28,24h3v4h4v3h-4v4h-3v-4h-4v-3h4zM80,58h3v3h3v3h-3v3h-3v-3h-3v-3h3z"/>\n':'';
 const v='<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="108dp" android:height="108dp" android:viewportWidth="108" android:viewportHeight="108">\n'+cartoon+Object.entries(colors).map(([col,p])=>'<path android:fillColor="'+col+'" android:pathData="'+p.join('')+'"/>').join('\n')+'\n</vector>\n';
 fs.writeFileSync(path.join(out,name+'.xml'),v);
}
sprite('launcher',mascot,3);sprite('learn',grids.book,3);sprite('daily',grids.trophy,3);
