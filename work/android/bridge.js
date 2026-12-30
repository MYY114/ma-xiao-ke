window.readIslandBackup=()=>{
 const text=device.takeBackup();
 if(text===null)return;
 if(!dialog.open)settings();
 importFile({size:text.length,text:()=>Promise.resolve(text.replace(/^\uFEFF/,''))});
};
document.addEventListener('focusin',e=>{
 if(e.target.matches('textarea,input[type=text],input[type=search],#nickname')){
    document.body.classList.add('keyboard');
    setTimeout(()=>{if(document.activeElement===e.target)e.target.scrollIntoView({block:'nearest'})},320);
 }
});
document.addEventListener('focusout',()=>document.body.classList.remove('keyboard'));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)rollover()});
draw();
device.started();
