(()=>{
'use strict';
const q=new URLSearchParams(location.search);
const text={
 fa:['نسخهٔ آزمایشی · ۴.۲.۵','رنگی که توی ذهنته رو بساز.','از یک عکس الهام بگیر و رنگش رو برای عکس یا ویدیوی خودت بساز.','ساخت لوک از رفرنس','بگو چه حال‌وهوایی می‌خوای','ابزارهای استودیو','ادیت عکس','کالر ویدیو','لوک‌های دوربین','گالری لوک‌ها','محیط حرفه‌ای','راهنمای رنگ'],
 en:['DESIGN PREVIEW · 4.2.5','Make the colour you have in mind.','Take colour cues from a reference and make a look for your own photo or video.','Build from a reference','Describe a look','Studio tools','Edit Photo','Colour Video','Camera Looks','Look Gallery','Pro Workspace','Colour Guide'],
 ar:['نسخة تجريبية · ٤.٢.٥','اصنع اللون الذي تتخيله.','استلهم ألوان صورة مرجعية واصنع لوكاً لصورتك أو فيديوك.','اصنع لوكاً من مرجع','صِف اللوك الذي تريده','أدوات الاستوديو','تحرير الصور','تلوين الفيديو','لوكات الكاميرا','معرض اللوكات','مساحة العمل الاحترافية','دليل الألوان']
};
const lang=Object.hasOwn(text,q.get('lang'))?q.get('lang'):'fa', w=text[lang], $=id=>document.getElementById(id);
document.documentElement.lang=lang;document.documentElement.dir=lang==='en'?'ltr':'rtl';
['cover-issue','cover-title','cover-desc','launch-auto','launch-describe','cover-tools-title'].forEach((id,i)=>{$(id).textContent=w[i]});
const goto=(base,params={})=>base+'?'+new URLSearchParams({lang,...params}).toString();
$('launch-auto').href=goto('./auto/');$('launch-describe').href=goto('./studio/',{entry:'describe'});
$('open-pro').href=goto('./studio/',{entry:'pro'});$('open-pro').textContent=w[10];$('open-guide').textContent=w[11];
const icons=[
 '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="m3 16 6-5 5 4 2-2 5 3"/><circle cx="15.5" cy="8.5" r="1.5"/>',
 '<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m10 9 5 3-5 3z"/>',
 '<path d="M7 6l1-2h8l1 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"/><circle cx="12" cy="13" r="3.3"/>',
 '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'
];
const entries=[{view:'photo'},{entry:'video'},{entry:'camera'},{view:'gallery'}];
for(let i=0;i<4;i++){const a=document.createElement('a');a.href=goto('./studio/',entries[i]);a.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">'+icons[i]+'</svg><span></span>';a.lastElementChild.textContent=w[6+i];$('tool-choices').append(a);}
for(const [id,label] of [['fa','فا'],['en','EN'],['ar','ع']]){const a=document.createElement('a');a.href='?lang='+id;a.lang=id;a.textContent=label;a.setAttribute('aria-label',{fa:'فارسی',en:'English',ar:'العربية'}[id]);if(id===lang)a.setAttribute('aria-current','page');$('cover-languages').append(a);}
})();
