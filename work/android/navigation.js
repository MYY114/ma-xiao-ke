let currentScreen='home',previousScreens=[];
const address=()=>currentScreen;
function goToScreen(target,scroll){
 currentScreen=target;
 draw(false);
 window.scrollTo(0,scroll||0);
 if(page==='learn'&&$('.now'))$('.sidemenu').scrollTop=$('.now').offsetTop-100;
}
function jump(a){
 const last=previousScreens[previousScreens.length-1];
 if(a===currentScreen){goToScreen(a);return}
 const screen=a.split(':')[0];
 if(screen==='home'){
   previousScreens=[];
 }else if(['courses','notes','plan','daily'].includes(a)){
   previousScreens=[{key:'home',top:currentScreen==='home'?window.scrollY:0}];
 }else if(last&&last.key===a){
   goToScreen(a,previousScreens.pop().top);return;
 }else if(!(screen==='learn'&&page==='learn')&&!(screen==='notes'&&page==='notes')){
   previousScreens.push({key:currentScreen,top:window.scrollY});
   if(previousScreens.length>30)previousScreens.splice(1,1);
 }
 goToScreen(a);
}
window.islandBack=()=>{
 if(dialog.open){closeModal();return true}
 if(currentScreen==='home')return false;
 const prev=previousScreens.pop();
 goToScreen(prev?prev.key:'home',prev?prev.top:0);
 return true;
};
window.launchIsland=(intent)=>{
 closeModal();
 previousScreens=[{key:'home',top:0}];
 const mostRecent=lesson(db.latest);
 const l=mostRecent&&!db.done[mostRecent.id]?mostRecent.l:db.focus;
 goToScreen(intent==='daily'?'daily':completeCount(l)===18?'courses':'learn:'+nextUp(l).id);
};
