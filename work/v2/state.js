const checkDay=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s))&&stamp(new Date(s+'T12:00:00'))===s&&s>='1970-01-01';
const ints=(i,max)=>Number.isInteger(i)&&i>=0&&i<max;
let profiles=[];
function unpack(s){
 const old=s.version===1;
 if(!old&&(s.version!==2||!Array.isArray(s.profiles)||s.profiles.length!==4))throw Error();
 if(!ints(s.focus,4))throw Error();
 const rows=languages.map((_,l)=>{
   const src=old?s:s.profiles[l],v=validate(src),same=k=>!!lesson(k)&&lesson(k).l===l;
   v.focus=l;
   for(const key of ['done','notes'])v[key]=Object.fromEntries(Object.entries(v[key]).filter(([k])=>same(k)));
   v.stars=v.stars.filter(same);
   v.wrong=v.wrong.filter(k=>same(k)||(!old&&checkDay(k)));
   if(old){v.solved={};v.legacySolved=l===s.focus?src.solved:{}}
   else v.legacySolved=Object.fromEntries(Object.entries(src.legacySolved||{}).filter(([k,d])=>checkDay(k)&&checkDay(d)));
   if(!same(v.latest))v.latest='';
   v.recent=same(v.recent[l])?{[l]:v.recent[l]}:{};
   v.drafts={};
   for(const [key,item] of Object.entries(src.drafts||{}).slice(-40)){
    if(!/^(compiler|daily:\d{4}-\d\d-\d\d|(try|practice):[0-3]-\d+)$/.test(key)||typeof item.code!=='string'||typeof item.input!=='string')continue;
    v.drafts[key]={code:item.code.slice(0,12000),input:item.input.slice(0,3000)};
   }
   return v;
 });
 return {focus:s.focus,profiles:rows};
}
function installBundle(b){profiles=b.profiles;db=profiles[b.focus]}
try{const raw=device.progress();installBundle(unpack(raw?JSON.parse(raw):blank()))}
catch{installBundle(unpack(blank()));saveOK=false}
function save(){
 try{
  for(const v of profiles){v.name=db.name;v.wrapCode=db.wrapCode}
  saveOK=device.keep(JSON.stringify({version:2,focus:db.focus,profiles}));
  if(!saveOK)throw Error();
 }catch{saveOK=false;toast('手机存储空间不足，请导出学习记录')}
}
