(()=>{
'use strict'
const $=s=>document.querySelector(s),clip=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>{x=clip(x);return x*x*(3-2*x)}
const L=(r,g,b)=>.2126*r+.7152*g+.0722*b
const toSignal=x=>((x<=.04045?x/12.92:((x+.055)/1.055)**2.4))**(1/2.4)
const toDisplay=x=>{const y=clip(x)**2.4;return y<=.0031308?12.92*y:1.055*y**(1/2.4)-.055}
const bins=['red','amber','yellow','leaf','green','mint','cyan','blue','indigo','purple','pink','rose']
const t={
 fa:{headline:'از رفرنس لوک بساز',desc:'رفرنس رو اضافه کن. خود لوک استودیو رنگش رو تحلیل می‌کنه و یک LUT می‌ده.',ref:'۱. عکس رفرنس',src:'۲. عکس آزمایشی (اختیاری)',demo:'استفاده از عکس نمونه',wait:'رفرنس رو اضافه کن تا لوک ساخته بشه.',working:'در حال تحلیل رنگ…',bad:'یک عکس سالم JPEG، PNG یا WebP تا ۲۰ مگابایت انتخاب کن.',failed:'ساخت خروجی از این فایل ممکن نشد. یک رفرنس با نور و رنگ واضح‌تر امتحان کن.',dim:'این رفرنس خیلی کم‌رنگ یا کم‌نور است. شباهت رنگی محدود خواهد بود.',low:'روی این عکس تفاوت ملایمه. با عکس دیگری امتحان کن.',close:'روی این عکس، لوک اثر قابل‌اندازه‌گیری داره.',shadow:'در این عکس بخش بزرگ‌تری از تصویر نزدیک مشکی شده؛ جزئیات سایه را چک کن.',wash:'در این عکس تعداد بیشتری از پیکسل‌ها نزدیک سفید شدن؛ جزئیات هایلایت را چک کن.',safe:'خروجی بررسی شد: LUT معتبر، تون خاکستری بدون پرش معکوس.',why:'این حالت از رنگ رفرنس الهام می‌گیره؛ سوژه، نور موضعی یا چیدمان رو عوض نمی‌کنه.',lut:'دانلود LUT',png:'دانلود پیش‌نمایش PNG',files:'۳. خروجی',refPic:'رفرنس',before:'قبل',after:'بعد',format:'CUBE 33³ · Rec.709 Gamma 2.4. روی Log مستقیم نزن.',old:'بازگشت به استودیو',bright:'روشن',dark:'کم‌نور',normal:'نور میانه',warm:'برجسته‌ترین رنگ',sat:'شدت رنگ',soft:'ملایم',rich:'پررنگ',clear:'پاک‌کردن رفرنس',shape:['قرمز','کهربایی','زرد','زیتونی','سبز','نعنایی','فیروزه‌ای','آبی','نیلی','بنفش','صورتی','گل‌بهی']},
 en:{headline:'Build a look from a reference',desc:'Add a reference. Look Studio analyses its palette and makes a LUT automatically.',ref:'1. Reference photo',src:'2. Test photo (optional)',demo:'Use sample photo',wait:'Add a reference to make a look.',working:'Analysing colour…',bad:'Select a valid JPEG, PNG or WebP up to 20 MB.',failed:'No safe LUT could be made. Try a reference with clearer lighting and colour.',dim:'Very little useful colour or light in this reference. Colour transfer will be limited.',low:'The change is subtle on this photo. Try a different source.',close:'This look makes a measurable change on the test photo.',shadow:'More of this test photo is now near black; check shadow detail.',wash:'More of this test photo is now near white; check highlight detail.',safe:'Validated CUBE and a monotonic grey ramp.',why:'This is colour inspiration, not a reconstruction of subject, lighting position or composition.',lut:'Download LUT',png:'Download preview PNG',files:'3. Export',refPic:'Reference',before:'Before',after:'After',format:'CUBE 33³ · Rec.709 Gamma 2.4. Do not apply directly to Log.',old:'Back to Studio',bright:'Bright',dark:'Low-key',normal:'Mid-toned',warm:'Dominant accent',sat:'Colour strength',soft:'Soft',rich:'Rich',clear:'Clear reference',shape:bins},
 ar:{headline:'أنشئ لوكاً من صورة مرجعية',desc:'أضف مرجعاً ليحلل الاستوديو ألوانه ويُنشئ LUT تلقائياً.',ref:'١. الصورة المرجعية',src:'٢. صورة للاختبار (اختياري)',demo:'استخدم الصورة التجريبية',wait:'أضف مرجعاً لإنشاء اللوك.',working:'جارٍ تحليل اللون…',bad:'اختر صورة JPEG أو PNG أو WebP صالحة حتى ٢٠ ميغابايت.',failed:'تعذّر إنشاء LUT سليم. جرّب مرجعاً بإضاءة وألوان أوضح.',dim:'الإضاءة أو اللون ضعيفان في المرجع. نقل اللون محدود.',low:'التغيير طفيف على هذه الصورة. جرّب صورة مختلفة.',close:'يظهر تغيّر قابل للقياس على صورة الاختبار.',shadow:'أصبحت مساحة أكبر قريبة من الأسود؛ افحص تفاصيل الظلال.',wash:'أصبحت مساحة أكبر قريبة من الأبيض؛ افحص تفاصيل الإضاءة.',safe:'تم التحقق من CUBE ومن تدرّج رمادي بلا انعكاس.',why:'إلهام لوني، لا إعادة إنشاء الموضوع أو توزيع الضوء.',lut:'تنزيل LUT',png:'تنزيل معاينة PNG',files:'٣. التصدير',refPic:'المرجع',before:'قبل',after:'بعد',format:'CUBE ‏33³ · Rec.709 Gamma 2.4. لا تطبقه مباشرة على Log.',old:'العودة إلى الاستوديو',bright:'مشرق',dark:'داكن',normal:'إضاءة متوسطة',warm:'اللون الأبرز',sat:'قوة اللون',soft:'ناعم',rich:'غني',clear:'إزالة المرجع',shape:['أحمر','كهرماني','أصفر','زيتوني','أخضر','نعناعي','فيروزي','أزرق','نيلي','بنفسجي','وردي','مرجاني']}
}
const copy={
 fa:{headline:'از عکس‌هات لوک بساز',desc:'تا ۴ عکس اضافه کن. ساخت لوک خودکاره.',ref:'۱. افزودن عکس رفرنس',group:'همهٔ عکس‌ها یک رفرنس‌اند',hint:'بدون تیک، برای هر عکس یک لوک جدا ساخته می‌شود.',pick:'انتخاب لوک برای پیش‌نمایش و دانلود',count:n=>n+' عکس',look:n=>'لوک '+n,all:'لوک مشترک',limit:'حداکثر ۴ عکس. برای انتخاب دوباره، رفرنس‌ها را پاک کن.',clear:'پاک‌کردن رفرنس‌ها'},
 en:{headline:'Build looks from your photos',desc:'Add up to 4 images. Look Studio builds the looks automatically.',ref:'1. Add reference photos',group:'Use all photos as one reference',hint:'Leave this off to make one look per photo.',pick:'Choose a look to preview and download',count:n=>n+(n===1?' photo':' photos'),look:n=>'Look '+n,all:'Combined look',limit:'Up to 4 photos. Clear the references to start again.',clear:'Clear references'},
 ar:{headline:'أنشئ لوكات من صورك',desc:'أضف حتى ٤ صور. ينشئ الاستوديو اللوكات تلقائياً.',ref:'١. أضف صوراً مرجعية',group:'استخدم كل الصور كمرجع واحد',hint:'اترك الخيار غير مفعّل لإنشاء لوك مستقل لكل صورة.',pick:'اختر لوكاً للمعاينة والتنزيل',count:n=>n+' صور',look:n=>'اللوك '+n,all:'لوك مشترك',limit:'يمكن إضافة ٤ صور فقط. أزل المراجع للبدء من جديد.',clear:'إزالة المراجع'}
}
const lex={
 fa:{title:'برای چی می‌خوای استفاده کنی؟',hint:'اختیاریه. اگه انتخاب نکنی، لوک از خود رفرنس ساخته می‌شه.',names:['خودکار','فشن و پرتره','معماری و املاک','فیلم و شهر','غذا و رستوران'],profiles:['الهام مستقیم از رنگ رفرنس','حفظ بیشتر رنگ پوست و لباس','حفظ سفید، رنگ‌های خنثی و متریال','تضاد بیشتر بین سایه‌های سرد و نورهای گرم','حفظ رنگ‌های گرم و اشباع طبیعی غذا'],pro:'تنظیمات حرفه‌ای (Pro)',strength:'شدت لوک',balance:'تعادل سرد و گرم',cold:'سردتر',warm:'گرم‌تر',protect:'حفاظت بیشتر از رنگ',natural:'طبق کاربرد',skin:'رنگ‌های شبیه پوست',neutral:'سفید و خنثی',original:'رنگ‌های اصلی',reset:'بازنشانی تنظیمات Pro',bold:'نسخهٔ جسورانه‌تر',back:'بازگشت به لوک اصلی',analysis:'تحلیل رنگ رفرنس',sections:'تعداد بخش‌های تحلیل‌شده'},
 en:{title:'What is this look for?',hint:'Optional. Leave it on Auto to build the look directly from the reference.',names:['Auto','Fashion & Portrait','Architecture & Property','Film & City','Food & Restaurants'],profiles:['Take colour cues directly from the reference','Preserve more skin and clothing colour','Preserve whites, neutrals and material colours','Keep stronger contrast between cool shadows and warm light','Protect warm colours and natural food saturation'],pro:'Pro controls',strength:'Look intensity',balance:'Cool / warm balance',cold:'Cooler',warm:'Warmer',protect:'Extra colour protection',natural:'Use profile default',skin:'Skin-like colours',neutral:'Whites & neutrals',original:'Original colours',reset:'Reset Pro controls',bold:'Try a bolder version',back:'Back to original look',analysis:'Reference colour analysis',sections:'Analysed sections'},
 ar:{title:'لأي استخدام تريد هذا اللوك؟',hint:'اختياري. اترك الوضع التلقائي لإنشاء اللوك من المرجع مباشرة.',names:['تلقائي','أزياء وبورتريه','عمارة وعقارات','سينما ومدينة','طعام ومطاعم'],profiles:['استلهام الألوان من المرجع مباشرة','الحفاظ أكثر على ألوان البشرة والملابس','الحفاظ على الأبيض والألوان المحايدة والخامات','إبراز التباين بين الظلال الباردة والإضاءة الدافئة','حماية الألوان الدافئة والتشبع الطبيعي للطعام'],pro:'إعدادات احترافية (Pro)',strength:'قوة اللوك',balance:'توازن البرودة والدفء',cold:'أبرد',warm:'أدفأ',protect:'حماية إضافية للألوان',natural:'حسب نوع الاستخدام',skin:'درجات تشبه لون البشرة',neutral:'الأبيض والألوان المحايدة',original:'الألوان الأصلية',reset:'إعادة ضبط الإعدادات',bold:'جرّب نسخة أكثر جرأة',back:'العودة إلى اللوك الأصلي',analysis:'تحليل ألوان المرجع',sections:'عدد الأجزاء المحلّلة'}
}
const profileIds=['auto','fashion','architecture','film','food']
const presets={
 auto:{s:1,h:1,skin:0,neutral:0,original:0,food:0,tone:1},
 fashion:{s:.91,h:.95,skin:.44,neutral:.08,original:.22,food:0,tone:.84},
 architecture:{s:.79,h:.79,skin:0,neutral:.88,original:.53,food:0,tone:.60},
 film:{s:1.26,h:1.22,skin:.08,neutral:0,original:0,food:0,tone:1.05},
 food:{s:.82,h:1.00,skin:0,neutral:.16,original:.27,food:.72,tone:.81}
}
const q=new URLSearchParams(location.search),lang=['fa','ar','en'].includes(q.get('lang'))?q.get('lang'):'fa',w={...t[lang],...copy[lang]},u=lex[lang],num=n=>new Intl.NumberFormat(lang).format(n)
if(!window.AUTO_STUDIO_URL&&(q.get('studio')==='1'||q.get('view')==='photo'||q.get('view')==='gallery'))return
document.documentElement.dir=lang==='en'?'ltr':'rtl'
const app=$('#auto-reference')
app.dir=lang==='en'?'ltr':'rtl';app.lang=lang;app.hidden=false;$('#root').hidden=true
app.innerHTML=`<header class="ar-top"><bdi>22 LOOK STUDIO / AUTO LAB 1.3</bdi><nav><a href="${window.AUTO_STUDIO_URL?window.AUTO_STUDIO_URL+'?lang='+lang:'?studio=1&lang='+lang}">${w.old}</a> <a href="?lang=fa${q.get('from')==='classic'?'&from=classic':''}">فا</a> <a href="?lang=en${q.get('from')==='classic'?'&from=classic':''}">EN</a> <a href="?lang=ar${q.get('from')==='classic'?'&from=classic':''}">ع</a></nav></header><main class="ar-main"><div class="ar-intro"><h1>${w.headline}</h1><p>${w.desc}</p></div><section class="ar-inputs"><label>${w.ref}<input id="ar-ref" type="file" multiple accept="image/jpeg,image/png,image/webp"></label><label>${w.src}<input id="ar-src" type="file" accept="image/jpeg,image/png,image/webp"></label><button id="ar-demo" type="button">${w.demo}</button><button id="ar-reset" hidden type="button">${w.clear}</button></section><fieldset class="ar-genre"><legend>${u.title}</legend><div class="ar-genres">${profileIds.map((id,i)=>`<label class="ar-choice"><input type="radio" name="ar-genre" value="${id}" ${i?'':'checked'}><span>${u.names[i]}</span></label>`).join('')}</div><small id="ar-genre-hint">${u.hint}</small></fieldset><details id="ar-pro" class="ar-pro"><summary>${u.pro}</summary><div class="ar-pro-controls"><label>${u.strength}<output id="ar-strength-value" for="ar-strength"></output><input id="ar-strength" type="range" min="0" max="140" value="100" step="5"></label><label>${u.balance}<output id="ar-balance-value" for="ar-balance"></output><input id="ar-balance" type="range" min="-30" max="30" value="0" step="5"><span class="ar-ends"><span>${u.cold}</span><span>${u.warm}</span></span></label><label>${u.protect}<select id="ar-protect"><option value="default">${u.natural}</option><option value="skin">${u.skin}</option><option value="neutral">${u.neutral}</option><option value="original">${u.original}</option></select></label><button id="ar-pro-reset" type="button">${u.reset}</button></div><p id="ar-analysis" hidden></p></details><div id="ar-mode" class="ar-options"><label for="ar-group"><input id="ar-group" type="checkbox" aria-describedby="ar-mode-hint"> <strong>${w.group}</strong></label><small id="ar-mode-hint">${w.hint}</small><div id="ar-count" aria-live="polite"></div></div><p id="ar-error" role="alert" hidden></p><p id="ar-status" role="status">${w.wait}</p><p id="ar-note">${w.why}</p><div id="ar-picker" hidden><label for="ar-active">${w.pick}</label><select id="ar-active"></select></div><div class="ar-previews"><figure hidden id="ar-vref"><canvas></canvas><figcaption>${w.refPic}</figcaption></figure><figure hidden id="ar-vbefore"><canvas></canvas><figcaption>${w.before}</figcaption></figure><figure hidden id="ar-vafter"><canvas></canvas><figcaption>${w.after}</figcaption></figure></div><div id="ar-variants" hidden><button id="ar-bold" type="button" aria-pressed="false">${u.bold}</button></div><section class="ar-export"><h2>${w.files}</h2><p>${w.format}</p><button id="ar-cube" disabled>${w.lut}</button><button id="ar-png" disabled>${w.png}</button></section></main>`
const status=$('#ar-status'),note=$('#ar-note'),cubeBtn=$('#ar-cube'),pngBtn=$('#ar-png'),n=33
let refs=[],looks=[],active=0,src=null,grade=null,table=null,token=0,rt=0,st=0,loading=false
const group=$('#ar-group'),selector=$('#ar-active'),refInput=$('#ar-ref')
const intensity=$('#ar-strength'),balance=$('#ar-balance'),protect=$('#ar-protect'),boldBtn=$('#ar-bold')
let profile='auto',bold=false
function refreshControls(){
 $('#ar-strength-value').textContent=num(Number(intensity.value))+'٪'.replace('٪',lang==='en'?'%':'٪')
 $('#ar-balance-value').textContent=num(Number(balance.value))
 boldBtn.textContent=bold?u.back:u.bold
 boldBtn.setAttribute('aria-pressed',String(bold))
}
function adapt(p){
 const power=Number(intensity.value)/100,shift=Number(balance.value)/100,protecting=protect.value
 if(profile==='auto'&&power===1&&shift===0&&protecting==='default'&&!bold)return p
 const v={...presets[profile]}
 if(protecting!=='default')v[protecting]=Math.max(v[protecting],.90)
 const extra=bold?1.32:1
 const limited=clip(power*extra,0,1.66)
 return {...p,des:p.des*power,exp:p.exp*power*v.tone,cont:p.cont*power*v.tone,knee:p.knee*power*v.tone,
  sh:p.sh.map(x=>x*limited*v.s*(1-shift)),hv:p.hv.map(x=>x*limited*v.h*(1+shift)),policy:v}
}
refreshControls()
function canvas(x,y){const c=document.createElement('canvas');c.width=x;c.height=y;return c}
function ctx(c){return c.getContext('2d',{willReadFrequently:true})}
function data(c){return ctx(c).getImageData(0,0,c.width,c.height)}
function scaled(v,max){const k=Math.min(1,max/Math.max(v.width,v.height)),c=canvas(Math.max(1,Math.round(v.width*k)),Math.max(1,Math.round(v.height*k))); ctx(c).drawImage(v,0,0,c.width,c.height);return c}
function show(id,image){const f=$(id);f.hidden=!image;if(image){const c=f.querySelector('canvas');c.width=image.width;c.height=image.height;ctx(c).drawImage(image,0,0)}}
function hue(r,g,b,x,z) {const f=x-z;if(f<1e-5)return 0;return (((x===r?(g-b)/f:x===g?2+(b-r)/f:4+(r-g)/f)/6)%1+1)%1}
function hsv(h){return [0,4,2].map(n=>clip(Math.abs((h*6+n)%6-3)-1))}
function vector(h){const rgb=hsv(h),l=L(...rgb);return rgb.map(x=>x-l)}
function detectBands(c) {
 const {width:w,height:h}=c
 if(h/w<1.10||h<100)return [c]
 const p=data(c).data,edges=new Float32Array(h)
 for(let y=1;y<h;y++){
  let jumps=0,energy=0
  for(let x=0;x<w;x++){
   const k=4*(y*w+x),q=k-4*w
   const d=(Math.abs(p[k]-p[q])+Math.abs(p[k+1]-p[q+1])+Math.abs(p[k+2]-p[q+2]))/765
   jumps+=d>.055;energy+=d
  }
  edges[y]=energy/w*Math.sqrt(jumps/w)
 }
 const sorted=Array.from(edges).sort((a,b)=>a-b),mid=sorted[Math.floor(h*.55)]
 const candidates=[]
 for(let y=Math.ceil(.10*h);y<.90*h;y++){
  const e=edges[y]
  if(e<Math.max(.043,2.4*mid)||e<edges[y-1]||e<edges[y+1])continue
  let context=0
  for(let z=-7;z<=7;z++)if(Math.abs(z)>2)context+=edges[y+z]
  if(e>=1.8*context/10)candidates.push(y)
 }
 candidates.sort((a,b)=>edges[b]-edges[a])
 const cuts=[0,h]
 for(const y of candidates)if(cuts.length<6&&cuts.every(k=>Math.abs(k-y)>=.105*h))cuts.push(y)
 if(cuts.length<4)return [c] // One line alone is more likely a horizon than a strip collage.
 cuts.sort((a,b)=>a-b)
 const heights=cuts.slice(1).map((v,i)=>v-cuts[i]),avg=h/heights.length
 if(heights.some(v=>v<.55*avg||v>1.63*avg))return [c]
 return heights.map((height,i)=>{const a=canvas(w,height);ctx(a).drawImage(c,0,cuts[i],w,height,0,0,w,height);return a})
}
function describe(inputs){
 const shots=inputs.flatMap(c=>detectBands(scaled(c,320)))
 const hist=Array.from({length:12},()=>({w:0,x:0,y:0}))
 const tone=[]
 let valid=0
 for(const shot of shots){
  const px=data(scaled(shot,124)).data,ton=[],ch=[]
  const local=Array.from({length:12},()=>[0,0,0,0])
  for(let i=0;i<px.length;i+=4){
   if(px[i+3]<128)continue
   const r=px[i]/255,g=px[i+1]/255,b=px[i+2]/255,l=L(r,g,b),mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn
   ton.push(l);ch.push(d)
   if(d<.039||l<.075||l>.97)continue
   const h=hue(r,g,b,mx,mn),k=Math.floor((h+.0416666667)*12)%12
   const cool=h>=.245&&h<=.72,weight=d**1.65*(cool?(.55+.45*(1-smooth((l-.44)/.45))):(.63+.37*smooth((l-.22)/.46)))
   const q=local[k];q[0]+=weight;q[1]+=Math.cos(h*2*Math.PI)*weight;q[2]+=Math.sin(h*2*Math.PI)*weight;q[3]++
  }
  if(ton.length<16)continue
  valid++;ton.sort((a,b)=>a-b);ch.sort((a,b)=>a-b)
  const pct=(v,k)=>v[Math.floor((v.length-1)*k)]
  tone.push([pct(ton,.10),pct(ton,.50),pct(ton,.90),pct(ch,.65),pct(ch,.90)])
  local.forEach(([w,x,y,n],i)=>{
   if(!w||n/ton.length<.012)return
   const e=(w/ton.length)**.78
   hist[i].w+=e;hist[i].x+=x/w*e;hist[i].y+=y/w*e
  })
 }
 if(!valid)throw Error('empty')
 const med=k=>{const a=tone.map(v=>v[k]).sort((a,b)=>a-b),i=(a.length-1)/2;return (a[Math.floor(i)]+a[Math.ceil(i)])/2}
 const lo=med(0),mid=med(1),high=med(2),sat=med(3),top=med(4),span=high-lo
 const dominant=hist.reduce((k,v,i)=>v.w>hist[k].w?i:k,0),sum=hist.reduce((a,b)=>a+b.w,0)
 const family=ids=>{
  const weight=ids.reduce((a,i)=>a+hist[i].w,0),best=ids.reduce((a,i)=>hist[a].w>=hist[i].w?a:i)
  const near=ids.filter(i=>Math.min(Math.abs(i-best),12-Math.abs(i-best))<=1)
  const [x,y]=near.reduce((v,i)=>[v[0]+hist[i].x,v[1]+hist[i].y],[0,0])
  return {weight,angle:((Math.atan2(y,x)/(2*Math.PI))+1)%1,best}
 }
 const cold=family([3,4,5,6,7,8]),warm=family([9,10,11,0,1,2])
 const c=cold.weight/Math.max(sum,1e-6),w=warm.weight/Math.max(sum,1e-6)
 const lowConfidence=top<.063||span<.10||mid<.042
 const power=v=>lowConfidence?0:smooth((v-.09)/.48)*clip((top-.045)/.17,.23,1)
 const split=power(c)*power(w)
 const sh=vector(cold.angle).map(v=>v*power(c)*(.105+.15*split))
 const hv=vector(warm.angle).map(v=>v*power(w)*(.13+.15*split))
 const des=lowConfidence?0:clip((sat-.11)*.45,-.03,.12),cont=clip((span-.48)*.26,-.045,.085)
 const exp=clip((mid-.44)*.17,-.036,.065)
 const knee=clip((high-.70)*.11,-.016,.031)
 return {lo,mid,high,span,sat,dominant,sh,hv,cont,exp,knee,des,lowConfidence,segments:shots.length,cold:cold.best,warm:warm.best,split}
}
function map(r,g,b,p){
 const y=L(r,g,b),c=Math.max(r,g,b)-Math.min(r,g,b),m=4*y*(1-y)
 const hueDeg=hue(r,g,b,Math.max(r,g,b),Math.min(r,g,b))
 // A LUT cannot identify faces; use a continuous skin-like colour envelope.
 const originalSkin=Math.max(0,1-Math.min(Math.abs(hueDeg-.075),1-Math.abs(hueDeg-.075))/.13)
   *smooth((r-b-.015)/.14)*smooth((y-.09)/.27)*(1-smooth((y-.74)/.23))
 const hueDelta=Math.abs(hueDeg-.058),hueDist=Math.min(hueDelta,1-hueDelta)
 const brownHue=1-smooth((hueDist-.050)/.094)
 const relativeChroma=(r-b)/Math.max(y,.09)
 const enoughChroma=smooth((r-b-.012)/.059)*smooth((relativeChroma-.045)/.20)
 const naturalChroma=1-smooth((c-.34)/.23)
 const lowKey=smooth((y-.045)/.10)*(1-smooth((y-.45)/.20))
 const lowSkin=.96*brownHue*enoughChroma*naturalChroma*lowKey
 const skin=Math.max(originalSkin,lowSkin)
 const white=smooth((y-.60)/.38)*(1-smooth(c/.115))
 const shade=(1-smooth((y-.24)/.42))*m,light=smooth((y-.36)/.39)*m
 const y2=clip(y+m*(p.exp*smooth((y-.06)/.43)+p.cont*(y-.5))-p.knee*y**4)
 const neutral=(1-.84*white), ks=(1-.94*skin)*neutral, kh=(1-.87*originalSkin)*neutral
 const a=p.policy,food=brownHue*smooth((c-.075)/.25)*smooth((y-.11)/.34)
 const mask=a?(1-a.neutral*(1-smooth(c/.16)))*(1-.84*a.original*smooth((c-.025)/.17))*(1-a.food*food):1
 const skinMask=a?1-a.skin*skin:1
 let raw=a?[r,g,b].map((v,i)=>(v-y)*(1+p.des*(1-.5*originalSkin)*(1-a.original)) + mask*skinMask*(ks*p.sh[i]*shade + kh*p.hv[i]*light))
   :[r,g,b].map((v,i)=>(v-y)*(1+p.des*(1-.5*originalSkin)) + ks*p.sh[i]*shade + kh*p.hv[i]*light)
 let f=1
 for(const x of raw)if(x<0)f=Math.min(f,y2/(-x));else if(x>0)f=Math.min(f,(1-y2)/x)
 return raw.map(v=>clip(y2+v*f))
}
function build(p){
 const a=new Float32Array(n*n*n*3);let i=0
 for(let b=0;b<n;b++)for(let g=0;g<n;g++)for(let r=0;r<n;r++){
  const rgb=map(r/(n-1),g/(n-1),b/(n-1),p)
  for(const v of rgb){if(!Number.isFinite(v)||v<0||v>1)throw Error('range');a[i++]=v}
 }
 let l=-1
 for(let k=0;k<n;k++){const i=3*k*(1+n+n*n),v=L(a[i],a[i+1],a[i+2]);if(v<l-1e-6)throw Error('tone');l=v}
 return a
}
function interp(a,r,g,b){
 const s=n-1, x=r*s,y=g*s,z=b*s,i=Math.min(s-1,Math.floor(x)),j=Math.min(s-1,Math.floor(y)),k=Math.min(s-1,Math.floor(z)),u=x-i,v=y-j,w=z-k
 const col=3*(i+n*j+n*n*k),row=3*n,depth=3*n*n,out=[0,0,0]
 for(let c=0;c<3;c++){
  const i=col+c,x0=a[i]*(1-u)+a[i+3]*u,x1=a[i+row]*(1-u)+a[i+row+3]*u,x2=a[i+depth]*(1-u)+a[i+depth+3]*u,x3=a[i+row+depth]*(1-u)+a[i+row+depth+3]*u
  out[c]=(x0*(1-v)+x1*v)*(1-w)+(x2*(1-v)+x3*v)*w
 }
 return out
}
function render(input,a){
 const c=canvas(input.width,input.height),g=ctx(c);g.drawImage(input,0,0);const image=g.getImageData(0,0,c.width,c.height),p=image.data
 const signal=Array.from({length:256},(_,i)=>toSignal(i/255));let err=0,count=0,shadow=0,light=0
 for(let i=0;i<p.length;i+=4){
  if(p[i+3]===0)continue
  const pre=L(p[i],p[i+1],p[i+2]),rgb=interp(a,signal[p[i]],signal[p[i+1]],signal[p[i+2]])
  for(let k=0;k<3;k++){const f=Math.round(255*toDisplay(rgb[k]));err+=Math.abs(f-p[i+k]);p[i+k]=f;count++}
  const post=L(p[i],p[i+1],p[i+2]);shadow+=Number(post<18)-Number(pre<18);light+=Number(post>244)-Number(pre>244)
 }
 g.putImageData(image,0,0);return {c,mean:err/Math.max(1,count),shadow:3*shadow/Math.max(1,count),light:3*light/Math.max(1,count)}
}
function label(p){
 const a=(p.mid<.36?w.dark:p.mid>.57?w.bright:w.normal),b=w.shape[p.dominant],c=p.sat>.19?w.rich:w.soft
 return p.split>.21?a+' · '+w.shape[p.cold]+' / '+w.shape[p.warm]:a+' · '+w.warm+': '+b+' · '+w.sat+': '+c
}
function combined(images){
 // Equal-area tiles: each shot counts once regardless of original dimensions.
 const c=canvas(150*images.length,150),g=ctx(c)
 images.forEach((v,i)=>g.drawImage(v,150*i,0,150,150))
 return c
}
function showReference(look){
 const images=look.images
 if(images.length===1){show('#ar-vref',scaled(images[0],880));return}
 const c=canvas(440,Math.ceil(images.length/2)*148),g=ctx(c)
 g.fillStyle='#182234';g.fillRect(0,0,c.width,c.height)
 images.forEach((v,i)=>{const a=scaled(v,140);g.drawImage(a,220*(i%2)+(220-a.width)/2,148*Math.floor(i/2)+(148-a.height)/2)})
 show('#ar-vref',c)
}
function dispatch(rebuild=false){
 refreshControls();boldBtn.disabled=true;
 if(rebuild){looks=[];selector.replaceChildren();$('#ar-picker').hidden=true}

 const gen=++token; cubeBtn.disabled=true;pngBtn.disabled=true;note.textContent=w.why
 if(!refs.length||loading){grade=null;table=null;$('#ar-variants').hidden=true;$('#ar-analysis').hidden=true;status.textContent=loading?w.working:w.wait;return}
 status.textContent=w.working
 setTimeout(()=>{if(gen!==token)return
  try{
   if(!looks.length){
    const shared=group.checked&&refs.length>1
    const sets=shared?[refs]:refs.map(r=>[r])
    const next=sets.map((set,i)=>{
     const images=set.map(r=>r.c),p=describe(images)
     return {images,grade:p,name:shared?w.all:w.look(num(i+1))+' · '+set[0].name}
    })
    looks=next
    selector.replaceChildren(...looks.map((look,i)=>new Option(look.name,String(i))))
    $('#ar-picker').hidden=looks.length<2
   }
   active=Math.min(active,looks.length-1)
   selector.value=String(active)
   const look=looks[active]; grade=look.grade;table=build(adapt(grade));showReference(look)
   cubeBtn.disabled=false;boldBtn.disabled=false;$('#ar-variants').hidden=false
   const z=src?render(scaled(src,880),table):null
   show('#ar-vbefore',src?scaled(src,880):null);show('#ar-vafter',z?.c)
   status.textContent=label(grade);app.dataset.referenceSegments=String(grade.segments)
   $('#ar-analysis').hidden=false;$('#ar-analysis').textContent=u.analysis+': '+label(grade)+' · '+u.sections+': '+num(grade.segments)
   note.textContent=(grade.lowConfidence?w.dim:z?(z.shadow>.10?w.shadow:z.light>.10?w.wash:z.mean<1.6?w.low:w.close):w.safe)+' '+w.why
   if(z){pngBtn.disabled=false;app.dataset.previewDelta=z.mean.toFixed(5)}
  }catch{grade=null;table=null;cubeBtn.disabled=true;pngBtn.disabled=true;$('#ar-variants').hidden=true;status.textContent=w.failed}
 },0)
}
async function decode(f){
 if(!f||!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>20*1024*1024)throw Error('file')
 const b=await createImageBitmap(f)
 if(Math.max(b.width,b.height)>12000||b.width*b.height>30e6){b.close();throw Error('size')}
 const c=scaled(b,2048);b.close();return c
}
function alertWith(msg){const el=$('#ar-error');el.textContent=msg;el.hidden=!msg}
function syncRefs(){
 $('#ar-count').textContent=refs.length?w.count(num(refs.length)):''
 $('#ar-reset').hidden=!refs.length&&!loading
}
refInput.onchange=async e=>{
 const files=Array.from(e.target.files);e.target.value='';if(!files.length)return
 if(refs.length+files.length>4){alertWith(w.limit);return}
 const m=++rt;loading=true;refInput.disabled=true;alertWith('');syncRefs();dispatch()
 let invalid=false;const next=[]
 for(const f of files){try{const c=await decode(f);if(m!==rt)return;next.push({name:f.name,c:scaled(c,640)})}catch{invalid=true}}
 if(m!==rt)return
 loading=false;refInput.disabled=false
 if(next.length){active=refs.length;refs=refs.concat(next);if(group.checked)active=0}
 if(invalid)alertWith(w.bad)
 syncRefs();dispatch(Boolean(next.length))
}
group.onchange=()=>{active=0;dispatch(true)}
app.querySelectorAll('input[name="ar-genre"]').forEach(el=>{el.onchange=()=>{
 if(!el.checked)return
 profile=el.value;bold=false;$('#ar-genre-hint').textContent=profile==='auto'?u.hint:u.profiles[profileIds.indexOf(profile)];dispatch()
}})
boldBtn.onclick=()=>{if(!table)return;bold=!bold;dispatch()}
for(const el of [intensity,balance]){
 el.oninput=refreshControls;el.onchange=()=>dispatch()
}
protect.onchange=()=>dispatch()
$('#ar-pro-reset').onclick=()=>{intensity.value='100';balance.value='0';protect.value='default';bold=false;dispatch()}

selector.onchange=()=>{active=Number(selector.value);dispatch()}
$('#ar-src').onchange=async e=>{const f=e.target.files[0];if(!f)return;const m=++st;src=null;show('#ar-vbefore',null);show('#ar-vafter',null);pngBtn.disabled=true
 try{const c=await decode(f);if(m!==st)return;src=c;show('#ar-vbefore',scaled(src,880));dispatch()}catch{if(m===st)status.textContent=w.bad}finally{e.target.value=''}}
$('#ar-reset').onclick=()=>{++rt;refs=[];loading=false;refInput.disabled=false;active=0;alertWith('');syncRefs();show('#ar-vref',null);show('#ar-vafter',null);dispatch(true)}
$('#ar-demo').onclick=async()=>{const m=++st;try{const blob=await fetch(window.AUTO_DEMO).then(r=>r.blob());const c=await decode(blob);if(m!==st)return;src=c;show('#ar-vbefore',scaled(src,880));dispatch()}catch{if(m===st)status.textContent=w.bad}}
function download(blob,name){const u=URL.createObjectURL(blob),a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),20000)}
function lutId(a){let h=2166136261;for(let i=0;i<a.length;i++){h^=Math.round(a[i]*1000000);h=Math.imul(h,16777619)}return (h>>>0).toString(16).padStart(8,'0')}
cubeBtn.onclick=()=>{if(!table||!grade)return;const id='22-Ref-'+(profile==='auto'?'':profile+'-')+(bold?'bold-':'')+bins[grade.dominant]+'-'+lutId(table)+'-709-G24',rows=['TITLE "'+id+'"','LUT_3D_SIZE 33','DOMAIN_MIN 0 0 0','DOMAIN_MAX 1 1 1']
 for(let i=0;i<table.length;i+=3)rows.push(table[i].toFixed(8)+' '+table[i+1].toFixed(8)+' '+table[i+2].toFixed(8))
 download(new Blob([rows.join('\n')+'\n'],{type:'text/plain'}),id+'.cube')
}
pngBtn.onclick=()=>{if(!src||!table)return;const id=lutId(table);render(src,table).c.toBlob(blob=>{if(blob)download(blob,'22-Ref-'+id+'-preview-sRGB.png')},'image/png')}
})()
