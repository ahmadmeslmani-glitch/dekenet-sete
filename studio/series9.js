/* ===== EPISODE 5: سيارة سودا ===== */
function blackCar(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-300 -40 Q-300 -120 -220 -130 L-140 -210 Q-110 -240 -60 -240 L120 -240 Q170 -240 200 -205 L260 -130 Q320 -120 320 -40 Z" fill="#15161c" ${SW} stroke-width="8"/><path d="M-120 -200 L-80 -225 L40 -225 L40 -140 L-170 -140 Z M70 -225 L150 -225 L210 -140 L70 -140 Z" fill="#3a4a66" ${SW} stroke-width="6"/><circle cx="-180" cy="-30" r="52" fill="#222" ${SW}/><circle cx="-180" cy="-30" r="20" fill="#999"/><circle cx="200" cy="-30" r="52" fill="#222" ${SW}/><circle cx="200" cy="-30" r="20" fill="#999"/><rect x="290" y="-100" width="30" height="22" rx="6" fill="#ffe58a"/></g>`}
OV.review=(d,lt)=>phoneFrame(`<div style="padding:20px 20px 26px;direction:rtl"><div style="font-weight:700;font-size:34px;color:#666;text-align:center">تعليق جديد على صفحتك</div><div style="margin-top:14px;background:#fff;border:5px solid ${INK};border-radius:26px;padding:14px 18px 18px"><div style="display:flex;align-items:center;gap:12px"><div style="width:62px;height:62px;border-radius:50%;background:#8E3B46;border:4px solid ${INK};display:flex;align-items:center;justify-content:center">${iconSvg('plate',54,0.6,'#fff')}</div><div style="font-weight:700;font-size:34px">مطعم السفرة</div></div><div style="font-size:44px;margin-top:8px;color:${C.tomato}">★☆☆☆☆</div><div style="font-weight:700;font-size:40px;line-height:1.35;margin-top:4px">المكدوس خربان، وتسمّمنا منّو 🤢</div></div></div>`,ease(lt/0.4),1250);
OV.cancel=(d,lt)=>{const n=Math.min(5,Math.floor(lt/0.3)+1);return phoneFrame(`<div style="padding:16px 14px 22px;direction:rtl"><div style="font-weight:700;font-size:36px;text-align:center;margin-bottom:6px;color:${C.tomato}">طلبات ملغاة · ${n}</div>${[0,1,2,3,4].slice(0,n).map(i=>`<div style="background:#fff;border:4px solid ${INK};border-radius:22px;padding:6px 16px 10px;margin-top:8px;font-weight:700;font-size:32px;display:flex;justify-content:space-between;align-items:center;transform:scale(${i===n-1?pop((lt-i*0.3)/0.3):1})"><span>طلب #${12+i}</span><span style="color:${C.tomato}">❌ ملغى</span></div>`).join('')}</div>`,ease(lt/0.4),1250)};
const EP5={num:5,title:'سيارة سودا',days:56,money:336,goal:10000,timerScene:-1,timerCue:'',scenes:[
 {dur:6.86,bg:'shop',chars:[{who:'zyad',x:540,y:1900,scale:1.45,expr:'angry',armR:'hips',armL:'hips'}],
  shots:[[0,540,1000,1.0],[4.32,540,1080,1.6]],ovs:[[6.0,null,'chip',{top:1330,html:`${iconSvg('vote',90,1.6)}<span>إنتو اخترتوا: 1</span>`}]],
  segs:[[0,4.24,'زياد عندو *56 يوم* لينقذ دكّانة ستّو…'],[4.32,6.76,'وإنتو قرّرتوا: *يواجه*.']]},
 {dur:4.58,bg:'resto',chars:[{who:'zyad',x:300,y:1900,scale:1.3,expr:'angry',armR:'point'},{who:'jad',x:560,y:1900,scale:1.15,expr:'worried'},{who:'chef',x:860,y:1900,scale:1.3,expr:'surprised',flip:true}],
  shots:[[0,540,1000,1.0],[3.3,300,1220,1.8]],ovs:[[1.58,null,'callX',{reveal:0}]],
  segs:[[0.1,3.22,'دخل عالمطعم مع جاد، وحطّ التلفون عالطاولة:'],[3.3,4.5,'*مين عم يتّصل فيك؟*']]},
 {dur:4.68,bg:'restoDark',chars:[{who:'chef',x:540,y:1900,scale:1.45,expr:'smug',armR:'hips'}],
  shots:[[0,540,1160,1.5]],ovs:[[1.84,null,'chip',{top:1400,html:`${iconSvg('coin',90,1.6)}<span>مستر رامي · ×2</span>`}]],
  segs:[[0.08,1.52,'صاحب المطعم ضحك وقال:'],[1.84,4.64,'*مستر رامي*… دافعلي الضعف لوقّفك.']]},
 {dur:6.32,bg:'resto',chars:[{who:'zyad',x:540,y:1900,scale:1.45,expr:'angry',armR:'point',armL:'hips'}],
  shots:[[0,540,1300,1.5]],ovs:[[2.88,4.68,'chip',{top:1400,html:coin(350,'-')}],[4.68,null,'chip',{top:1400,html:`<span>💪 بس ربح كرامتو</span>`}]],
  segs:[[0.04,2.36,'زياد قلّو: *الطلبية وقفت*.'],[2.48,6.28,'وخسر *350 دولار*… بس *ربح كرامتو*.']]},
 {dur:2.46,bg:'window',flash:true,chars:[{who:'reem',x:540,y:1880,scale:1.4,expr:'surprised',armR:'phone',prop:'phone',fx:'sweat'}],
  shots:[[0,540,1100,1.5]],segs:[[0.04,2.28,'بس تاني يوم الصبح… *ريم صرخت*.']]},
 {dur:4.36,bg:'jarsDim',chars:[{who:'reem',x:540,y:1900,scale:1.4,expr:'worried',armR:'phone',prop:'phone'}],
  shots:[[0,540,1050,1.0]],ovs:[[0.3,null,'review']],
  segs:[[0.06,4.3,'صاحب المطعم كاتب عالصفحة: *المكدوس خربان*، وتسمّمنا منّو.']]},
 {dur:2.84,bg:'empty',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'sad',armR:'phone',prop:'phone',fx:'sweat'}],
  shots:[[0,540,1050,1.0]],ovs:[[0.4,null,'cancel']],
  segs:[[0.06,2.74,'وبساعة، *خمس زباين* لغوا طلباتهن.']]},
 {dur:4.96,bg:'carRoad',chars:[{who:'rami',x:250,y:1820,scale:1.25,expr:'smug',armR:'hips'}],
  shots:[[0,540,1000,1.0],[3.54,250,1140,1.8]],
  segs:[[0.03,3.42,'وعالعصر، وقفت *سيارة سودا* قدّام الدكّانة…'],[3.54,4.86,'ونزل *مستر رامي*.']]},
 {dur:4.24,bg:'shop',chars:[{who:'rami',x:540,y:1900,scale:1.45,expr:'smug',armR:'point'}],
  shots:[[0,540,1080,1.5]],ovs:[[1.5,null,'chip',{top:1400,html:`${iconSvg('coin',90,1.6)}<span dir="ltr">3,000$ ↓</span>`}]],
  segs:[[0.1,2.46,'قال: العرض نزل *لـ3,000*…'],[2.54,3.98,'وكل يوم *بينزل أكتر*.']]},
 {dur:21.4,narrEnd:19.42,type:'choices',q:'شو لازم يعمل زياد؟',opts:[['people','يرد عالكذبة علناً بالصور والحقيقة','بس ممكن الفضيحة تكبر'],['coin','عرض: إذا ما عجبك، مصاريك راجعين','بس ممكن حدا يستغلّ'],['eye','يقعد مع مستر رامي ويسمع شو بدّو','بس هيدا لعب بالنار']],cue:['واحد','تنين','تلاتة'],ctaCue:'اكتبوا',
  cues:{'واحد':1.82,'تنين':6.86,'تلاتة':12.54,'اكتبوا':17.54},narr:'شو لازم يعمل زياد؟ واحد تنين تلاتة اكتبوا'},
]};
const _art5=sceneArt2;
sceneArt2=function(sc,lt){
 if(sc.bg==='carRoad'){let s=bgRoad(0)+blackCar(700,1760,1.05);for(const o of sc.chars||[])s+=person(o,lt);return s+vignette('#05081a',0.35)}
 return _art5(sc,lt);
};
EP5.results={ep:4,q:'شو يعمل مع المطعم؟',opts:['يواجه ويوقّف الطلبية','يعمل حالو ما بيعرف','يرجّع مصاري عمّو نبيل'],votes:[1,0,1],line:'تعادل… والأقوى انتصر: زياد واجه 👇'};
window.EP5=EP5;
