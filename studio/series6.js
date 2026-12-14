/* ===== EPISODE 2: أوّل طلب ===== */
ICON.plate=(c=INK)=>`<ellipse cx="0" cy="10" rx="46" ry="30" fill="#fff" stroke="${c}" stroke-width="6"/><ellipse cx="0" cy="8" rx="28" ry="17" fill="#5B2C6F" stroke="${c}" stroke-width="5"/><path d="M-58 -34 V20 M-66 -34 V-14 Q-58 -6 -50 -14 V-34 M58 -34 Q70 -10 58 20" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`;
ICON.tag=(c=INK)=>`<path d="M-40 -30 H20 L46 0 L20 30 H-40 Z" fill="${C.mustard}" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><circle cx="18" cy="0" r="7" fill="${C.cream}" stroke="${c}" stroke-width="5"/><text x="-12" y="12" font-family="Dubai" font-weight="700" font-size="32" text-anchor="middle" fill="${c}">$</text>`;

function jarPile(cx,base,rows){let s='';const cols=[['#5B2C6F','#C0392B'],['#6A2E7A','#B03A2E']];
 for(let r=0;r<rows.length;r++){const n=rows[r],w=76;for(let i=0;i<n;i++){const x=cx+(i-(n-1)/2)*(w+8);s+=jar(x,base-r*112,w,100,cols[(i+r)%2][0],cols[(i+r)%2][1])}}return s}
function bgJars(t,dim){
 let s=bgShop(t);
 s+=`<g><rect x="90" y="1300" width="900" height="70" rx="16" fill="${C.wood2}" ${SW}/><rect x="120" y="1370" width="840" height="300" fill="${C.wood}" ${SW}/></g>`;
 s+=jarPile(540,1300,[7,6,5,2]);
 if(dim)s+=`<rect width="1080" height="1920" fill="#1c2240" opacity=".3"/>`;
 return s;
}
function bgWindow(t){
 let s=`<rect width="1080" height="1920" fill="${C.wall}"/>`;
 s+=`<g transform="translate(540 760)"><rect x="-330" y="-380" width="660" height="700" rx="20" fill="#bfe3ff" ${SW} stroke-width="12"/><circle cx="170" cy="-200" r="90" fill="#fff3b0"/><path d="M0 -380 V320 M-330 -30 H330" stroke="${INK}" stroke-width="12"/><rect x="-360" y="310" width="720" height="50" rx="14" fill="${C.wood}" ${SW}/></g>`;
 s+=`<path d="M210 450 L-200 1920 L1280 1920 L870 450 Z" fill="#fff6c8" opacity="${0.28+0.04*Math.sin(t*3)}"/>`;
 s+=`<rect x="0" y="1480" width="1080" height="440" fill="#C99B6D"/><path d="M0 1480 H1080" stroke="${INK}" stroke-width="7"/>`;
 s+=`<rect x="300" y="1060" width="480" height="40" rx="10" fill="${C.wood2}" ${SW}/>`+jarPile(540,1060,[4,2]);
 return s;
}
function bgRoad(t){
 let s=`<rect width="1080" height="1920" fill="#9fd3f2"/><circle cx="860" cy="260" r="90" fill="#fff3b0"/>`;
 let x=-20,i=0;while(x<1100){const w=170+rnd(i+40)*120,h=420+rnd(i+70)*420;const col=['#E9C79A','#D9A98A','#C9B8A0','#E4D2B0'][i%4];
  s+=`<rect x="${x}" y="${1300-h}" width="${w}" height="${h}" fill="${col}" ${SW}/>`;
  for(let wy=1300-h+40;wy<1220;wy+=120)for(let wx=x+26;wx<x+w-60;wx+=80)s+=`<rect x="${wx}" y="${wy}" width="44" height="62" rx="6" fill="#7fa9c9" ${SW} stroke-width="5"/>`;
  x+=w+4;i++}
 s+=`<rect x="0" y="1300" width="1080" height="140" fill="#b9b2a6" ${SW}/><rect x="0" y="1440" width="1080" height="480" fill="#55595f"/>`;
 for(let k=0;k<7;k++)s+=`<rect x="${((k*220-t*600)%1540+1540)%1540-240}" y="1660" width="130" height="18" rx="8" fill="#e8e0b0"/>`;
 return s;
}
const _art2=sceneArt2;
sceneArt2=function(sc,lt){
 const bg=sc.bg;
 if(!['jars','jarsDim','window','road','idea','night'].includes(bg))return _art2(sc,lt);
 let s='';
 if(bg==='jars')s+=bgJars(lt,false);
 else if(bg==='jarsDim')s+=bgJars(lt,true);
 else if(bg==='window')s+=bgWindow(lt);
 else if(bg==='road')s+=bgRoad(lt);
 else if(bg==='idea')s+=`<rect width="1080" height="1920" fill="${C.mustard}"/>`+burst(lt*0.4,540,1000,'#F7C760');
 else if(bg==='night')s+=bgLiving(lt,true)+`<rect width="1080" height="1920" fill="#0b1026" opacity=".35"/>`;
 if(sc.scooter){const sx=sc.scooter[0]+(sc.scooterV||0)*lt;s+=scooter(sx,sc.scooter[1],sc.scooter[2]||1)}
 for(const o of sc.chars||[]){const oo=sc.charsV?Object.assign({},o,{x:o.x+sc.charsV*lt}):o;s+=person(oo,lt+(o.x||0)/500)}
 if(bg==='night')s+=`<ellipse cx="560" cy="1150" rx="300" ry="380" fill="#9fd0ff" opacity=".18"/>`+vignette('#05081a',0.6);
 if(bg==='jarsDim')s+=vignette('#05081a',0.45);
 if(sc.flash&&lt<0.25)s+=`<rect width="1080" height="1920" fill="#fff" opacity="${1-lt/0.25}"/>`;
 return s;
};

/* ---- overlays (UI layer, lower half) ---- */
function phoneFrame(inner,k,top=1080){
 return `<div class="abs" style="top:${top}px;left:0;right:0;display:flex;justify-content:center"><div style="transform:translateY(${(1-k)*700}px) rotate(-3deg);width:470px;background:#15161c;border:8px solid ${INK};border-radius:60px;padding:22px 18px 30px;box-shadow:0 20px 0 rgba(0,0,0,.3)"><div style="background:#f1ece4;border-radius:38px;overflow:hidden">${inner}</div></div></div>`;
}
function photoSvg(bright){
 const j=jarPile(240,300,[3,2]).replace(/translate\((\d+)/g,'translate($1');
 return `<svg width="434" height="380" viewBox="0 0 480 420"><rect width="480" height="420" fill="${bright?'#fff3d6':'#3b3226'}"/>${bright?`<path d="M0 0 L480 0 L480 160 Z" fill="#fff9e0"/>`:''}<rect x="40" y="300" width="400" height="40" fill="${bright?C.wood:'#2a2018'}"/><g ${bright?'':'opacity=".45" filter="url(#bl)"'}>${j}</g><defs><filter id="bl"><feGaussianBlur stdDeviation="5"/></filter></defs>${bright?'':`<rect width="480" height="420" fill="#1a140c" opacity=".35"/>`}</svg>`;
}
const OV={
 photo:(d,lt)=>phoneFrame(`<div style="position:relative">${photoSvg(d.bright)}<div style="position:absolute;top:16px;right:16px;background:${d.bright?C.olive:C.tomato};color:#fff;border:5px solid ${INK};border-radius:24px;padding:0 18px 4px;font-weight:700;font-size:34px">${d.bright?'✓ حلوة':'✗ معتمة'}</div></div>`,ease(lt/0.4)),
 page:(d,lt)=>phoneFrame(`<div style="padding:18px 20px 22px;text-align:center"><div style="display:flex;align-items:center;gap:14px;direction:rtl"><div style="width:96px;height:96px;border-radius:50%;background:${C.mustard};border:5px solid ${INK};display:flex;align-items:center;justify-content:center">${iconSvg('shop',80,0.9)}</div><div style="text-align:right"><div style="font-weight:700;font-size:40px">دكّانة ستّي</div><div style="font-weight:500;font-size:28px;color:#666">مونة بيتية من إيدين ستّي</div></div></div><div style="display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin-top:16px">${[0,1,2,3,4,5].map(i=>`<div style="aspect-ratio:1;background:${i%2?'#fff3d6':'#ffe7b8'};border:3px solid ${INK};display:flex;align-items:flex-end;justify-content:center;overflow:hidden">${`<svg width="100" height="100" viewBox="-60 -130 120 140">${jar(0,0,64,92,'#5B2C6F','#C0392B')}</svg>`}</div>`).join('')}</div></div>`,ease(lt/0.4)),
 zero:(d,lt)=>phoneFrame(`<div style="padding:40px 20px 50px;text-align:center"><div style="font-weight:700;font-size:40px;color:#666">طلبات اليوم</div><div style="font-weight:700;font-size:190px;line-height:1;color:${C.tomato}">0</div><div style="font-weight:500;font-size:30px;color:#888">3:47 الصبح</div></div>`,ease(lt/0.4)),
 order:(d,lt)=>{const k=pop(lt/0.35);return `<div class="abs" style="top:1120px;left:70px;right:70px;transform:scale(${k});transform-origin:50% 0"><div class="card" style="position:relative;padding:26px 34px 30px;display:flex;gap:24px;align-items:center"><div style="flex:none;width:130px;height:130px;border-radius:34px;background:${C.olive};border:6px solid ${INK};display:flex;align-items:center;justify-content:center">${iconSvg('jar',110,1.1)}</div><div style="flex:1"><div style="font-weight:700;font-size:38px;color:${C.olive}">🔔 طلب جديد</div><div style="font-weight:700;font-size:48px;line-height:1.3">3 مرطبانات مكدوس</div><div style="font-weight:700;font-size:36px;color:#666">الحمرا · <span dir="ltr" style="color:${C.tomato}">36$</span></div></div></div></div>`},
 call:(d,lt)=>{const k=ease(lt/0.4);const ring=Math.sin(lt*18)*(lt<2?4:0);return `<div class="abs" style="top:${1100+(1-k)*600}px;left:110px;right:110px"><div style="transform:rotate(${ring}deg);background:#1d2230;border:8px solid ${INK};border-radius:56px;padding:34px 30px 34px;text-align:center;color:#fff;box-shadow:0 20px 0 rgba(0,0,0,.3)"><div style="width:130px;height:130px;margin:0 auto;border-radius:50%;background:#fff;border:6px solid ${INK};display:flex;align-items:center;justify-content:center">${iconSvg('plate',120,1.1)}</div><div style="font-weight:700;font-size:50px;margin-top:12px">مطعم «السفرة»</div><div style="font-weight:500;font-size:32px;opacity:.75">عم يتّصل…</div><div style="display:flex;justify-content:space-around;margin-top:22px"><div style="width:110px;height:110px;border-radius:50%;background:#2fbf71;border:6px solid ${INK};font-size:56px;line-height:100px">📞</div><div style="width:110px;height:110px;border-radius:50%;background:${C.tomato};border:6px solid ${INK};font-size:56px;line-height:100px">✕</div></div></div></div>`},
 capacity:(d,lt)=>{const k=pop(lt/0.35);const a=ease((lt-0.6)/0.8),b=ease((lt-1.2)/0.8);
  const bar=(lbl,n,w,col)=>`<div style="display:flex;align-items:center;gap:16px;margin-top:18px"><div style="flex:none;width:250px;font-weight:700;font-size:38px;text-align:right">${lbl}</div><div style="flex:1;height:64px;border:6px solid ${INK};border-radius:20px;background:#E9D6B4;overflow:hidden;direction:rtl"><div style="height:100%;width:${w*100}%;background:${col};display:flex;align-items:center;justify-content:flex-start;padding:0 14px;box-sizing:border-box;font-weight:700;font-size:38px;color:#fff">${w>0.15?n:''}</div></div></div>`;
  return `<div class="abs" style="top:1330px;left:60px;right:60px;transform:scale(${k});transform-origin:50% 0"><div class="card" style="position:relative;padding:22px 34px 34px"><div style="text-align:center;font-weight:700;font-size:44px">مرطبانات بالجمعة</div>${bar('المطعم بدّو',50,a,C.tomato)}${bar('ستّي بتعمل',20,b*0.4,C.olive)}</div></div>`},
 chip:(d,lt)=>bigChip(d.html,lt,0),
};
function overlays(sc,lt){let h='';for(const o of sc.ovs||[]){if(lt>=o[0]&&lt<(o[1]===null?1e9:o[1]))h+=OV[o[2]](o[3]||{},lt-o[0])}return h}
const _render5=renderEpisode;
renderEpisode=function(ep,t){
 _render5(ep,t);
 let acc=0,idx=0;for(;idx<ep.scenes.length;idx++){if(t<acc+ep.scenes[idx].dur)break;acc+=ep.scenes[idx].dur}
 if(idx>=ep.scenes.length){idx=ep.scenes.length-1;acc-=ep.scenes[idx].dur}
 const sc=ep.scenes[idx];if(sc.ovs&&!sc.type)document.getElementById('ui').insertAdjacentHTML('beforeend',overlays(sc,t-acc));
};

const coin=(n,sign='')=>`${iconSvg('coin',90,1.6)}<span dir="ltr">${sign}${n}$</span>`;
const EP2={num:2,title:'أوّل طلب',days:59,money:156,goal:10000,timerScene:-1,timerCue:'',scenes:[
 {dur:5.45,bg:'idea',chars:[{who:'zyad',x:540,y:1820,scale:1.5,expr:'excited',armL:'up',armR:'phone',prop:'phone',fx:'spark'}],
  shots:[[0,540,1000,1.0],[1.3,540,1060,1.6]],
  ovs:[[0.1,1.3,'chip',{html:`${iconSvg('vote',90,1.6)}<span>إنتو اخترتوا: 3</span>`}],[1.3,null,'chip',{html:coin(150)}]],
  segs:[[0,0.78,'انتو قرّرتوا…'],[1.30,5.02,'وزياد بلّش *بالـ150 دولار* بس، ومن دون *ولا دين*.']]},
 {dur:6.55,bg:'jars',chars:[{who:'sitti',x:230,y:1830,scale:1.2,expr:'happy',armR:'wave'},{who:'zyad',x:860,y:1830,scale:1.2,expr:'surprised',flip:true,armR:'point'}],
  shots:[[0,540,1000,1.0],[1.19,540,1100,1.5],[3.59,230,1150,1.9]],
  segs:[[0.18,0.83,'بالدكّانة،'],[1.19,3.14,'لقى *20 مرطبان مكدوس* جاهزين…'],[3.59,4.81,'أطيب مكدوس بالحي،'],[5.18,6.11,'بس *ما حدا بيعرف فيه*.']]},
 {dur:3.95,bg:'jarsDim',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'worried',armR:'phone',prop:'phone'}],
  shots:[[0,540,1100,1.2]],ovs:[[1.85,null,'photo',{bright:false}]],
  segs:[[0.19,1.50,'صوّرهن بتلفونو القديم…'],[1.90,3.50,'والصور طلعت *معتمة وبشعة*.']]},
 {dur:6.55,bg:'window',chars:[{who:'reem',x:250,y:1860,scale:1.25,expr:'happy',armR:'point'},{who:'zyad',x:850,y:1860,scale:1.25,expr:'happy',flip:true,armR:'phone',prop:'phone'}],
  shots:[[0,250,1120,1.8],[3.9,540,1000,1.0]],ovs:[[4.9,null,'photo',{bright:true}]],
  segs:[[0.19,1.28,'ريم ضحكت وقالتلو:'],[1.71,3.51,'*الصورة الحلوة* بتبيع قبل الطعمة.'],[3.95,6.22,'وصوّروهن حدّ الشبّاك، *بضوّ الشمس*.']]},
 {dur:5.2,bg:'shop',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'excited',armR:'phone',prop:'phone',armL:'up'}],
  shots:[[0,540,1050,1.0]],ovs:[[0.6,3.45,'chip',{html:coin(30,'-')}],[3.45,null,'page']],
  segs:[[0.18,3.25,'صرف *30 دولار* على ليبلات عليها اسم دكّانة ستّي،'],[3.57,4.67,'وفتح *أوّل صفحة*.']]},
 {dur:3.55,bg:'night',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'sad',armR:'phone',prop:'phone',fx:'sweat'}],
  shots:[[0,540,1050,1.0],[2.3,540,1150,1.5]],ovs:[[1.2,null,'zero']],
  segs:[[0.17,0.83,'أوّل ليلة…'],[1.27,1.77,'*ولا طلب*.'],[2.33,3.12,'وزياد *ما نام*.']]},
 {dur:6.15,bg:'idea',flash:true,chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'excited',armL:'up',armR:'phone',prop:'phone',fx:'spark'}],
  shots:[[0,540,1000,1.0]],ovs:[[1.6,4.45,'order'],[4.45,null,'chip',{html:coin(36,'+')}]],
  segs:[[0.16,1.75,'بس الصبح، وصل *أوّل طلب*:'],[2.32,4.26,'ستّ من الحمرا بدّها *3 مرطبانات*.'],[4.49,5.78,'*36 دولار*!']]},
 {dur:4.35,bg:'road',scooter:[700,1760,1.1],chars:[{who:'jad',x:330,y:1800,scale:1.3,expr:'happy',armR:'wave'}],
  shots:[[0,540,1100,1.0],[2.5,400,1230,1.6]],ovs:[[2.7,null,'chip',{html:coin(36,'+')}]],
  segs:[[0.19,3.99,'وجاد، رفيقو، وصّل الطلب *عالموتور*… ورجع *بأوّل مصاري*.']]},
 {dur:6.15,bg:'shop',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'surprised',armR:'phone',prop:'phone'}],
  shots:[[0,540,1050,1.0]],ovs:[[0.3,2.6,'call'],[2.6,null,'chip',{html:`${iconSvg('jar',90,1.1)}<span>50 × <span dir="ltr">7$</span></span>`}]],
  segs:[[0.17,2.10,'وبعدها بساعة، اتّصل *صاحب مطعم*:'],[2.60,4.23,'بدّو *50 مرطبان* كل جمعة…'],[4.50,5.80,'بس *بـ7 دولار* للمرطبان.']]},
 {dur:4.5,bg:'jars',chars:[{who:'sitti',x:540,y:1860,scale:1.35,expr:'worried',armR:'chin',fx:'sweat'}],
  shots:[[0,540,1100,1.3]],ovs:[[1.1,null,'capacity']],
  segs:[[0.16,0.69,'والمشكلة؟'],[1.15,4.14,'ستّي وداد بتقدر تعمل *20 مرطبان* بالجمعة بس.']]},
 {dur:6.6,type:'phone',msg:'العرض صار 4,000 دولار كاش. ستّك بتمضي… وكل شي بيخلص.',typeAt:1.4,typeDur:2.2,shock:4.22,
  segs:[[0.18,1.04,'وبنصّ الليل،'],[1.35,3.58,'رجعت وصلت رسالة من *نفس الرقم الغريب*:'],[4.22,6.0,'العرض صار *4,000 دولار*.']]},
 {dur:23.5,narrEnd:21.4,type:'choices',q:'شو لازم يعمل زياد؟',opts:[['plate','يقبل طلبية المطعم بـ7 دولار','بس الربح قليل وستّي ما بتلحّق'],['jar','يرفض ويضلّ يبيع بـ12 دولار','بس البيع بطيء'],['gift','يرفع السعر لـ15 دولار «مكدوس فاخر»','بس ممكن ما حدا يشتري']],cue:['واحد','تنين','تلاتة'],ctaCue:'اكتبوا',
  cues:{'واحد':1.81,'تنين':7.07,'تلاتة':11.84,'اكتبوا':18.04},
  narr:'شو لازم يعمل زياد؟ واحد تنين تلاتة اكتبوا'},
]};
window.EP2=EP2;

/* ---- EP2 stills: cover, new-video, vote results ---- */
const _still6=renderStill;
function cover2(ep){
 const ART=document.getElementById('art'),UI=document.getElementById('ui');
 ART.innerHTML=bgJars(0,false)+`<rect width="1080" height="1920" fill="${C.mustard}" opacity=".12"/>`+person({who:'sitti',x:230,y:1900,scale:1.25,expr:'worried',armR:'chin',fx:'sweat'},0.5)+person({who:'zyad',x:800,y:1900,scale:1.3,expr:'excited',flip:true,armL:'up',armR:'phone',prop:'phone',fx:'spark'},0.3)+vignette('#3a2000',.35);
 UI.innerHTML=`<div class="abs" style="top:330px;left:0;right:0;text-align:center"><div style="display:inline-block;background:${C.olive};color:${C.cream};border:8px solid ${INK};border-radius:40px;padding:6px 40px 14px;font-weight:700;font-size:56px">دكّانة ستّي · الحلقة ${ep.num}</div></div>
  <div class="abs" style="top:450px;left:0;right:0;display:flex;justify-content:center"><div style="transform:rotate(-3deg);background:${C.mustard};border:10px solid ${INK};border-radius:56px;padding:10px 70px 30px;font-weight:700;font-size:170px;line-height:1.05;box-shadow:0 18px 0 rgba(0,0,0,.25)">${ep.title}</div></div>
  <div class="abs" style="top:700px;left:0;right:0;display:flex;justify-content:center"><div style="background:${C.cream};border:7px solid ${INK};border-radius:40px;padding:6px 34px 10px;font-weight:700;font-size:46px;display:flex;gap:14px;align-items:center">${iconSvg('hourglass',56,1,C.tomato)}<span style="color:${C.tomato}">باقي ${ep.days} يوم</span></div></div>`;
}
renderStill=function(kind,ep){
 const ART=document.getElementById('art'),UI=document.getElementById('ui');
 if(ep&&ep.num>=2&&kind==='cover')return cover2(ep);
 if(ep&&ep.num>=2&&kind==='story_newvid'){cover2(ep);ART.innerHTML+=`<rect width="1080" height="1920" fill="#0d1120" opacity=".55"/>`;
  UI.innerHTML=`<div class="abs" style="top:760px;left:0;right:0;display:flex;justify-content:center"><div style="transform:rotate(-4deg);background:${C.mustard};border:12px solid ${INK};border-radius:70px;padding:10px 80px 34px;font-weight:700;font-size:190px;line-height:1.1;box-shadow:0 22px 0 rgba(0,0,0,.35)">فيديو جديد</div></div>`;return}
 if(kind==='story_results'){
  const R=ep.results,tot=R.votes.reduce((a,b)=>a+b,0),win=R.votes.indexOf(Math.max(...R.votes));
  ART.innerHTML=`<rect width="1080" height="1920" fill="${C.olive}"/>`+burst(0.2,540,1500,C.olive2)+person({who:'zyad',x:540,y:2250,scale:1.3,expr:'excited',armL:'up',armR:'wave'},0.4);
  UI.innerHTML=`<div class="abs" style="top:200px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${C.cream};color:${INK};border:6px solid ${INK};border-radius:34px;padding:2px 30px 8px;font-weight:700;font-size:40px">دكّانة ستّي · نتيجة التصويت</span></div>
  <div class="abs" style="top:300px;left:0;right:0;text-align:center;color:${C.cream};font-weight:700;font-size:80px">انتو قرّرتوا!</div>
  <div class="card" style="top:440px;left:60px;right:60px;padding:30px 34px 36px">
   <div style="text-align:center;font-weight:700;font-size:44px;color:${C.olive}">الحلقة ${R.ep}: ${R.q}</div>
   ${R.opts.map((o,i)=>{const p=tot?R.votes[i]/tot:0;const w=i===win;return `<div style="margin-top:22px;background:${w?'#FFE6A6':'#fff'};border:6px solid ${INK};border-radius:28px;padding:14px 20px">
    <div style="display:flex;align-items:center;gap:16px"><div style="flex:none;width:72px;height:72px;border-radius:50%;background:${w?C.tomato:C.mustard};color:${w?'#fff':INK};border:5px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:44px">${i+1}</div><div style="flex:1;font-weight:700;font-size:42px">${o}</div><div style="flex:none;font-weight:700;font-size:48px;color:${w?C.tomato:INK}">${Math.round(p*100)}%</div></div>
    <div style="margin-top:12px;height:30px;border:5px solid ${INK};border-radius:16px;background:#E9D6B4;overflow:hidden;direction:rtl"><div style="height:100%;width:${Math.max(p*100,0)}%;background:${w?C.tomato:C.olive}"></div></div></div>`}).join('')}
   <div style="text-align:center;margin-top:26px;font-weight:700;font-size:46px">${R.line}</div>
  </div>`;
  return;
 }
 return _still6(kind,ep);
};
EP2.results={ep:1,q:'من وين رأس المال؟',opts:['يبيع الموتور','يستدين من عمّو نبيل','يبلّش بالـ150 دولار بس'],votes:[0,2,3],line:'زياد رح يبلّش بلا دين… 👇 الحلقة 2 نزلت'};
CHARS.jad={bg:'#F49A7E',age:'23 سنة',role:'رفيق زياد',lines:['عندو موتور، وبيوصّل الطلبات.','أوّل واحد وقف حدّ زياد.'],trait:'مهضوم… بس ما بيعرف يقعد محلّو',pose:{expr:'happy',armL:'hips',armR:'wave'}};
