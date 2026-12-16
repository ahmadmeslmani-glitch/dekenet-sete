/* ===== EPISODE 4: الرقم الغريب ===== */
ICON.eye=(c=INK)=>`<path d="M-54 0 Q0 -46 54 0 Q0 46 -54 0 Z" fill="#fff" stroke="${c}" stroke-width="6" stroke-linejoin="round"/><circle cx="0" cy="0" r="18" fill="#3D5A80" stroke="${c}" stroke-width="5"/><circle cx="6" cy="-6" r="5" fill="#fff"/>`;
OV.plan=(d,lt)=>{const k=pop(lt/0.35);const row=(ic,t,n,at)=>{const a=ease((lt-at)/0.4);return `<div style="display:flex;align-items:center;gap:18px;margin-top:16px;opacity:${a};transform:translateX(${(1-a)*-60}px)"><div style="flex:none;width:90px;height:90px;border-radius:26px;background:${C.mustard};border:5px solid ${INK};display:flex;align-items:center;justify-content:center">${iconSvg(ic,76,0.8)}</div><div style="flex:1;font-weight:700;font-size:42px">${t}</div><div style="flex:none;font-weight:700;font-size:46px;color:${C.tomato}">${n}</div></div>`};
 return `<div class="abs" style="top:1330px;left:60px;right:60px;transform:scale(${k});transform-origin:50% 0"><div class="card" style="position:relative;padding:20px 34px 30px"><div style="text-align:center;font-weight:700;font-size:44px">حساب زياد</div>${row('plate','للمطعم','50',1.37)}${row('jar','للزباين بـ12 دولار','20',3.0)}</div></div>`};
OV.callX=(d,lt)=>{const k=ease(lt/0.4);const ring=Math.sin(lt*18)*(lt<2.5?4:0);const rev=d.reveal&&lt>d.reveal;return `<div class="abs" style="top:${1360+(1-k)*600}px;left:110px;right:110px"><div style="transform:rotate(${ring}deg);background:#1d2230;border:8px solid ${rev?C.tomato:INK};border-radius:56px;padding:34px 30px;text-align:center;color:#fff;box-shadow:0 20px 0 rgba(0,0,0,.3)"><div style="width:130px;height:130px;margin:0 auto;border-radius:50%;background:${rev?C.tomato:'#5a5f70'};border:6px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:90px">?</div><div style="font-weight:700;font-size:48px;margin-top:12px">${rev?'نفس الرقم الغريب!':'رقم غير معروف'}</div><div style="font-weight:500;font-size:40px;opacity:.8;direction:ltr">+961 •• ••• •••</div></div></div>`};
OV.reveal=(d,lt)=>{const k=pop(lt/0.35);return `<div class="abs" style="top:1240px;left:0;right:0;display:flex;justify-content:center;transform:scale(${k})"><div style="transform:rotate(-3deg);background:${C.tomato};color:#fff;border:9px solid ${INK};border-radius:46px;padding:14px 46px 24px;font-weight:700;font-size:70px;box-shadow:0 14px 0 rgba(0,0,0,.25)">ما كان صدفة!</div></div>`};
const EP4={num:4,title:'الرقم الغريب',days:57,money:336,goal:10000,timerScene:-1,timerCue:'',scenes:[
 {dur:5.75,bg:'shop',chars:[{who:'zyad',x:540,y:1900,scale:1.45,expr:'worried',armR:'chin'}],
  shots:[[0,540,1000,1.0],[3.64,540,1080,1.6]],ovs:[[4.96,null,'chip',{top:1330,html:`${iconSvg('vote',90,1.6)}<span>إنتو اخترتوا: 3</span>`}]],
  segs:[[0,3.6,'زياد عندو *57 يوم* لينقذ دكّانة ستّو…'],[3.64,5.52,'وإنتو قرّرتوا: *يستدين*.']]},
 {dur:5.7,bg:'living',chars:[{who:'nabil',x:290,y:1880,scale:1.25,expr:'skeptic',armR:'point'},{who:'zyad',x:800,y:1880,scale:1.25,expr:'worried',flip:true}],
  shots:[[0,540,1000,1.0],[2.33,290,1120,1.8]],ovs:[[1.17,null,'chip',{top:1420,html:coin(300,'+')}]],
  segs:[[0.17,2.25,'عمّو نبيل عطاه *300 دولار*…'],[2.33,5.69,'بس قال: بعد شهر بترجعلي ياهن، *كاملين*.']]},
 {dur:6.7,bg:'kitchen',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'happy',armR:'point',fx:'spark'}],
  shots:[[0,540,1000,1.0]],ovs:[[0.3,null,'plan']],
  segs:[[0.11,1.51,'زياد عمل حسابو:'],[1.67,3.19,'*50 مرطبان* للمطعم…'],[3.31,6.63,'و*20 مرطبان* زيادة للزباين، بـ12 دولار.']]},
 {dur:4.27,bg:'window',chars:[{who:'reem',x:540,y:1880,scale:1.35,expr:'excited',armR:'phone',prop:'phone',armL:'up'}],
  shots:[[0,540,1050,1.0]],ovs:[[0.3,2.69,'page'],[2.69,null,'chip',{top:1420,html:`${iconSvg('jar',90,1.1)}<span>20 / 20 انباعوا</span>`}]],
  segs:[[0.09,1.77,'ريم نزّلت *الصور الحلوة*…'],[1.81,4.25,'وبيومين، *انباعوا العشرين* كلّن.']]},
 {dur:4.73,bg:'idea',flash:true,chars:[{who:'zyad',x:540,y:1820,scale:1.5,expr:'excited',armL:'up',armR:'up',fx:'spark'}],
  shots:[[0,540,1060,1.5]],ovs:[[0.2,null,'chip',{html:coin(240,'+')}]],
  segs:[[0.02,1.82,'*240 دولار* كاش!'],[2.22,4.7,'أوّل مرة زياد بيشوف *الربح بعينو*.']]},
 {dur:6.93,bg:'resto',chars:[{who:'chef',x:300,y:1900,scale:1.3,expr:'surprised',armR:'phone',prop:'phone'},{who:'jad',x:800,y:1900,scale:1.3,expr:'happy',flip:true}],
  shots:[[0,540,1000,1.0],[4.26,300,1220,1.8]],ovs:[[2.37,null,'callX',{reveal:3.04}]],
  segs:[[0.05,2.29,'بس وقت جاد عم يسلّم طلبية المطعم…'],[2.37,4.13,'رنّ *تلفون صاحب المطعم*.'],[4.26,6.85,'وعالشاشة… *نفس الرقم الغريب*.']]},
 {dur:5.32,bg:'restoDark',chars:[{who:'chef',x:540,y:1900,scale:1.45,expr:'smug',armR:'hips'}],
  shots:[[0,540,1160,1.5]],ovs:[[4.2,null,'reveal']],
  segs:[[0.08,2.8,'صاحب المطعم عم يشتغل مع *اللي بدّو الدكّانة*.'],[2.88,5.28,'والتأخير بالدفع… *ما كان صدفة*.']]},
 {dur:21.6,narrEnd:19.64,type:'choices',q:'شو لازم يعمل زياد؟',opts:[['plate','يواجه صاحب المطعم ويوقّف الطلبية','بس بيخسر الـ350 دولار'],['eye','يعمل حالو ما بيعرف ويلحق الرقم','بس هيدا خطر'],['debt','يرجّع مصاري عمّو نبيل هلّق','ويرجع لنقطة الصفر']],cue:['واحد','تنين','تلاتة'],ctaCue:'اكتبوا',
  cues:{'واحد':1.56,'تنين':6.84,'تلاتة':11.64,'اكتبوا':17.84},narr:'شو لازم يعمل زياد؟ واحد تنين تلاتة اكتبوا'},
]};
const _art4=sceneArt2;
sceneArt2=function(sc,lt){
 if(sc.bg==='living'){let s=bgLiving(lt,false);for(const o of sc.chars||[])s+=person(o,lt+(o.x||0)/500);return s}
 if(sc.bg==='restoDark'){let s=bgResto(lt)+`<rect x="220" y="730" width="640" height="260" fill="#2b2b33"/><rect width="1080" height="1920" fill="#0b1026" opacity=".5"/>`;for(const o of sc.chars||[])s+=person(o,lt);return s+vignette('#05081a',0.7)}
 return _art4(sc,lt);
};
EP4.results={ep:3,q:'من وين الكاش؟',opts:['يطالب المطعم بنصّ المصاري','يبيع بالمفرّق ليجيب كاش','يستدين 300 من عمّو نبيل'],votes:[0,0,4],line:'زياد استدان… 👇 الحلقة 4 نزلت'};
window.EP4=EP4;
