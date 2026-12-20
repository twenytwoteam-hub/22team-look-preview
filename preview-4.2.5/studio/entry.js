(()=>{
'use strict';
const q=new URLSearchParams(location.search),lang=['fa','ar','en'].includes(q.get('lang'))?q.get('lang'):'fa', qs='?lang='+lang;
const home=document.getElementById('studio-return');
if(home){home.href=window.D425_PORTABLE?qs:'../'+qs; home.textContent={fa:'‹ صفحهٔ اصلی استودیو',en:'‹ Studio home',ar:'‹ الصفحة الرئيسية'}[lang]}
const entry=q.get('entry');
if(!['describe','camera','video','pro','guide'].includes(entry))return;
const root=document.getElementById('root');let step=0;
function enter(){
 if(!step){
  const node=entry==='describe'?root.querySelector('[data-testid="guided-start"]'):entry==='guide'?root.querySelector('.homeActions button:nth-child(2)'):entry==='camera'?root.querySelector('.homeActions button:first-child'):root.querySelector('.mediaRoutes>button:nth-child(2)');
  if(!node)return;
  step=1;node.click();if(entry!=='pro')watch.disconnect();return;
 }
 if(entry==='pro'){
  const node=[...root.querySelectorAll('.easyHeader button')].find(x=>/^(Pro|حرفه[‌\s]*ای|احترافي|احترافية|احترافـي)$/i.test(x.textContent.trim()));
  if(node){watch.disconnect();node.click();}
 }
}
const watch=new MutationObserver(enter);watch.observe(root,{childList:true,subtree:true});enter();setTimeout(()=>watch.disconnect(),5000);
})();
