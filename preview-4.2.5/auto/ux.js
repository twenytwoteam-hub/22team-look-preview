(()=>{
'use strict';
const app=document.querySelector('#auto-reference');
if(!app||app.hidden||!app.querySelector('.ar-main'))return;
const locale=app.lang, q=(s)=>app.querySelector(s), m=q('.ar-main'), inp=q('.ar-inputs'), opt=q('#ar-mode'), genre=q('.ar-genre'), out=q('.ar-export'), notes=q('#ar-note'), preview=q('.ar-previews'), before=q('#ar-vbefore'), after=q('#ar-vafter'), ref=q('#ar-vref'), demo=q('#ar-demo'), variants=q('#ar-variants'), pro=q('#ar-pro');
const words={
 fa:{home:'استودیو',step1:'عکس‌هات رو انتخاب کن',step2:'کاربرد لوک',step3:'قبل و بعد',step4:'ذخیره و دانلود',ref:'افزودن عکس رفرنس',source:'افزودن عکس خودت (اختیاری)',demo:'نمونه رو امتحان کن',pair:'رنگ همهٔ عکس‌ها رو ترکیب کن',pairHint:'بدون تیک، از هر عکس یک لوک جدا ساخته می‌شه.',slider:'مقایسه قبل و بعد',before:'قبل',after:'بعد',format:'جزئیات فایل و راهنمای استفاده',hint:'رفرنس یعنی عکسی که دوست داری رنگش رو بگیری؛ عکس خودت فقط برای دیدن نتیجه‌ست.',download:'دانلود LUT برای تدوین',png:'ذخیره عکس پیش‌نمایش',learn:'راهنمای کار',pro:'تنظیمات دقیق‌تر'},
 en:{home:'Studio home',step1:'Choose your photos',step2:'Use case',step3:'Before and after',step4:'Save and download',ref:'Add reference photos',source:'Add your own photo (optional)',demo:'Try the sample',pair:'Combine colours from all photos',pairHint:'Leave this off to make a separate look per photo.',slider:'Before/after comparison',before:'Before',after:'After',format:'File details and usage',hint:'A reference sets the colour direction. Your own photo is only used to preview the result.',download:'Download LUT for editing',png:'Save preview photo',learn:'Quick guide',pro:'Fine-tune the look'},
 ar:{home:'الاستوديو',step1:'اختر الصور',step2:'استخدام اللوك',step3:'قبل وبعد',step4:'حفظ وتنزيل',ref:'أضف صوراً مرجعية',source:'أضف صورتك (اختياري)',demo:'جرّب العيّنة',pair:'امزج ألوان كل الصور',pairHint:'اتركه غير مفعّل لإنشاء لوك مستقل لكل صورة.',slider:'مقارنة قبل وبعد',before:'قبل',after:'بعد',format:'تفاصيل الملف وطريقة الاستخدام',hint:'الصورة المرجعية تحدّد اتجاه اللون. صورتك تُستخدم لمعاينة النتيجة فقط.',download:'تنزيل LUT للمونتاج',png:'حفظ صورة المعاينة',learn:'دليل سريع',pro:'ضبط اللوك بدقّة'}
}[locale]||{};
if(window.D425_PORTABLE){
 q('.ar-top a').href='?lang='+locale;
 [...q('.ar-top nav').querySelectorAll('a')].slice(1).forEach(a=>a.href+=(a.href.includes('?')?'&':'?')+'mode=auto');
}
function element(tag,cls,txt){const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el}
function step(n,title){
 const sec=element('section','ar-step');const line=element('header','ar-step-head');line.append(element('bdi','ar-step-num',n),element('h2','',title));sec.append(line);return sec
}
q('.ar-top bdi').textContent='22 LOOK STUDIO / 4.2.5';
q('.ar-top nav a').textContent=words.home;
q('#ar-ref').parentNode.firstChild.nodeValue=words.ref;
q('#ar-src').parentNode.firstChild.nodeValue=words.source;
const originalDemo=demo.onclick;demo.textContent=words.demo;
demo.onclick=async()=>{
 if(!q('#ar-reset').hidden){await originalDemo();return}
 if(demo.disabled)return;
 demo.disabled=true;
 try{
  const blob=await fetch(window.AUTO_DEMO).then(r=>{if(!r.ok)throw Error('sample');return r.blob()});
  const files=new DataTransfer();files.items.add(new File([blob],'22-studio-sample.jpg',{type:blob.type}));
  q('#ar-ref').files=files.files;q('#ar-ref').dispatchEvent(new Event('change'));
  await originalDemo();
 }catch{await originalDemo();}
 finally{demo.disabled=false;}
};
q('#ar-group').parentElement.querySelector('strong').textContent=words.pair;
q('#ar-mode-hint').textContent=words.pairHint;
q('#ar-cube').textContent=words.download;q('#ar-png').textContent=words.png;
q('#ar-pro summary').textContent=words.pro;
const one=step('01',words.step1),two=step('02',words.step2),three=step('03',words.step3),four=step('04',words.step4);
one.append(inp,opt);
const help=element('details','ar-help'),hs=element('summary','',words.learn);help.append(hs,element('p','',words.hint));one.append(help);
two.append(genre);
const resultLine=element('div','ar-result-line');
resultLine.append(q('#ar-status'),q('#ar-error'),q('#ar-picker'));
const compare=element('section','ar-compare');
compare.dir='ltr';
const glass=element('div','ar-compare-controls');
const range=element('input','');range.type='range';range.min='0';range.max='100';range.value='50';range.setAttribute('aria-label',words.slider);
const rule=element('span','ar-compare-rule');rule.setAttribute('aria-hidden','true');
range.oninput=()=>compare.style.setProperty('--reveal',range.value+'%');
glass.append(element('span','',words.before),range,element('span','',words.after));
compare.append(before,after,rule,glass);preview.append(compare);
three.append(resultLine,preview,notes,variants,pro);
const settings=element('details','ar-export-info'),summary=element('summary','',words.format);
const specs=out.querySelector('p');settings.append(summary,specs);out.querySelector('h2').remove();out.append(settings);four.append(out);
m.append(one,two,three,four);
function refresh(){
 opt.hidden=q('#ar-count').textContent.trim()===''||!q('#ar-active')||(!q('#ar-group').checked&&q('#ar-active').options.length<2);
 // On a combined result the selector has one option; keep the checkbox available.
 if(q('#ar-group').checked&&!q('#ar-reset').hidden)opt.hidden=false;
 const ready=!before.hidden&&!after.hidden;
 compare.hidden=before.hidden&&after.hidden;
 compare.classList.toggle('has-pair',ready);
 glass.hidden=!ready;rule.hidden=!ready;
 four.hidden=q('#ar-cube').disabled&&q('#ar-reset').hidden;
}
const mo=new MutationObserver(refresh);
for(const node of [before,after,q('#ar-cube'),q('#ar-reset')])mo.observe(node,{attributes:true,attributeFilter:['hidden','disabled']});
mo.observe(q('#ar-active'),{childList:true});mo.observe(q('#ar-count'),{childList:true});q('#ar-group').addEventListener('change',refresh);
refresh();
})();
