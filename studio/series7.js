/* ===== EPISODE 3: طلبية المطعم ===== */
PEOPLE.chef={name:'صاحب المطعم',tag:'#E8E2D6',skin:'#D9A57B',shirt:'#F4F1EA',shirt2:'#D8D2C4',pants:'#2b2b33',hair:'hajj',s:1.05};
function bgKitchen(t,night){
 let s=`<rect width="1080" height="1920" fill="${night?'#d9cdb8':'#EFE3CC'}"/>`;
 for(let y=300;y<1300;y+=80)for(let x=0;x<1080;x+=80)s+=`<rect x="${x+4}" y="${y+4}" width="72" height="72" rx="6" fill="${(x/80+y/80)%2?'#E6D7BC':'#F3E9D6'}" opacity=".9"/>`;
 s+=`<g transform="translate(830 520)"><rect x="-150" y="-180" width="300" height="320" fill="${night?'#141c38':'#bfe3ff'}" ${SW}/><path d="M0 -180 V140 M-150 -20 H150" stroke="${INK}" stroke-width="7"/>${night?'<circle cx="80" cy="-110" r="34" fill="#fdf3d0"/>':''}</g>`;
 s+=`<rect x="60" y="300" width="460" height="60" rx="10" fill="${C.wood2}" ${SW}/>`+[120,200,280,360,440].map((x,i)=>jar(x,300,56,80,i%2?'#5B2C6F':'#E67E22','#C0392B')).join('');
 s+=`<rect x="0" y="1260" width="1080" height="660" fill="#B98A5E"/><rect x="60" y="1200" width="960" height="80" rx="14" fill="#cfc6b6" ${SW}/>`;
 // stove + pot
 s+=`<g transform="translate(300 1200)"><rect x="-150" y="-40" width="300" height="40" rx="8" fill="#3a3a44" ${SW}/><path d="M-120 -40 Q-110 -60 -100 -40 M-60 -40 Q-50 -64 -40 -40" stroke="#ff8a3d" stroke-width="8" fill="none"/><rect x="-130" y="-230" width="260" height="190" rx="24" fill="#9aa3ad" ${SW}/><rect x="-150" y="-250" width="300" height="34" rx="14" fill="#b8c0c8" ${SW}/></g>`;
 for(let k=0;k<3;k++){const ph=(t*0.7+k/3)%1;s+=`<path d="M${250+k*50} ${940-ph*260} q-20 -40 0 -80 q20 -40 0 -80" stroke="#fff" stroke-width="14" fill="none" stroke-linecap="round" opacity="${0.55*(1-ph)}"/>`}
 // eggplants pile
 const eg=(x,y,r)=>`<g transform="translate(${x} ${y}) rotate(${r})"><ellipse cx="0" cy="0" rx="58" ry="34" fill="#4B235E" ${SW} stroke-width="6"/><path d="M48 -10 q22 -4 30 10 q-14 4 -30 0 z" fill="#5E7F4E" ${SW} stroke-width="5"/><path d="M-30 -14 q10 -8 24 -6" stroke="#fff" stroke-width="6" opacity=".3" fill="none" stroke-linecap="round"/></g>`;
 s+=eg(700,1170,-8)+eg(800,1175,12)+eg(900,1168,-4)+eg(750,1130,6)+eg(860,1128,-14)+eg(805,1090,4);
 if(night)s+=`<rect width="1080" height="1920" fill="#0b1026" opacity=".22"/>`;
 return s;
}
function bgResto(t){
 let s=`<rect width="1080" height="1920" fill="#8E3B46"/>`;
 for(let x=0;x<1080;x+=120)s+=`<rect x="${x}" y="0" width="60" height="1300" fill="#7d3340"/>`;
 s+=`<g transform="translate(540 860)"><rect x="-300" y="-110" width="600" height="220" rx="20" fill="#2b2b33" ${SW} stroke-width="10"/><text x="0" y="-15" text-anchor="middle" font-family="Dubai" font-weight="700" font-size="76" fill="${C.cream}">مطعم السفرة</text><text x="0" y="60" text-anchor="middle" font-family="Dubai" font-weight="500" font-size="40" fill="${C.mustard}">مازة · مشاوي · مونة</text></g>`;
 for(const x of [180,900])s+=`<g transform="translate(${x} 620)"><path d="M0 -120 V0" stroke="${INK}" stroke-width="6"/><path d="M-60 0 Q0 -50 60 0 Z" fill="${C.mustard}" ${SW}/><circle cx="0" cy="20" r="${18+3*Math.sin(t*4)}" fill="#fff3b0" opacity=".8"/></g>`;
 s+=`<rect x="0" y="1300" width="1080" height="620" fill="#6b4a32"/><rect x="40" y="1240" width="1000" height="90" rx="14" fill="${C.wood2}" ${SW}/>`;
 s+=jarPile(540,1240,[9,8,7]);
 return s;
}
const _art3=sceneArt2;
sceneArt2=function(sc,lt){
 if(!['kitchen','kitchenNight','resto','empty'].includes(sc.bg))return _art3(sc,lt);
 let s=sc.bg==='kitchen'?bgKitchen(lt,false):sc.bg==='kitchenNight'?bgKitchen(lt,true):sc.bg==='resto'?bgResto(lt):((()=>{const o=shelf;shelf=(a,b,c,d)=>o(a,b,c,0);const r=bgShop(lt);shelf=o;return r})()+`<rect width="1080" height="1920" fill="#0b1026" opacity=".3"/>`);
 for(const o of sc.chars||[])s+=person(o,lt+(o.x||0)/500);
 if(sc.bg==='kitchenNight'||sc.bg==='empty')s+=vignette('#05081a',0.5);
 return s;
};
OV.chip=(d,lt)=>bigChip(d.html,lt,0).replace('top:1080px','top:'+(d.top||1080)+'px');
OV.dms=(d,lt)=>{const msgs=['بدّي 2 مكدوس 🙏','عندكن مكدوس؟','بدّي 3 مرطبانات','في توصيل عالضاحية؟','بدّي مكدوس لبكرا','وين صار طلبي؟'];
 const n=Math.min(msgs.length,Math.floor(lt/0.35)+1);
 return phoneFrame(`<div style="padding:16px 14px 20px;direction:rtl"><div style="font-weight:700;font-size:34px;text-align:center;margin-bottom:8px">رسائل · <span style="color:${C.tomato}">${n+4}</span></div>${msgs.slice(0,n).map((m,i)=>`<div style="background:#fff;border:4px solid ${INK};border-radius:22px;padding:6px 16px 10px;margin-top:8px;font-weight:700;font-size:30px;display:flex;gap:10px;align-items:center;transform:scale(${i===n-1?pop((lt-i*0.35)/0.3):1})"><span style="width:34px;height:34px;border-radius:50%;background:${['#F49A7E','#8DB4F0','#9BC28A'][i%3]};border:3px solid ${INK};flex:none"></span>${m}</div>`).join('')}</div>`,ease(lt/0.4),1000)};
OV.later=(d,lt)=>{const k=pop(lt/0.35);return `<div class="abs" style="top:1430px;left:0;right:0;display:flex;justify-content:center;transform:scale(${k})"><div class="card" style="position:relative;padding:18px 50px 26px;display:flex;gap:22px;align-items:center;transform:rotate(-3deg)">${iconSvg('hourglass',110,1.2,C.tomato)}<div><div style="font-weight:700;font-size:44px;color:#666">المصاري</div><div style="font-weight:700;font-size:80px;line-height:1;color:${C.tomato}">بعد شهر</div></div></div></div>`};

const EP3={num:3,title:'طلبية المطعم',days:58,money:6,goal:10000,timerScene:-1,timerCue:'',scenes:[
 {dur:6.65,bg:'shop',chars:[{who:'zyad',x:540,y:1900,scale:1.45,expr:'excited',armL:'up',armR:'point',fx:'spark'}],
  shots:[[0,540,1000,1.0],[3.67,540,1080,1.6]],ovs:[[4.5,null,'chip',{top:1330,html:`${iconSvg('jar',90,1.1)}<span>أكبر طلبية</span>`}]],
  segs:[[0,3.16,'زياد عندو *58 يوم* لينقذ دكّانة ستّو…'],[3.67,6.37,'واليوم، قبل *بأكبر طلبية* بحياتو.']]},
 {dur:4.05,bg:'idea',chars:[{who:'zyad',x:540,y:1820,scale:1.5,expr:'happy',armL:'up',armR:'phone',prop:'phone'}],
  shots:[[0,540,1060,1.5]],ovs:[[0.1,1.39,'chip',{html:`${iconSvg('vote',90,1.6)}<span>إنتو اخترتوا: 1</span>`}],[1.39,null,'chip',{html:`${iconSvg('jar',90,1.1)}<span>50 × <span dir="ltr">7$</span></span>`}]],
  segs:[[0.22,0.84,'انتو اخترتوا:'],[1.39,3.65,'*50 مرطبان* للمطعم، بـ7 دولار.']]},
 {dur:5.95,bg:'kitchen',chars:[{who:'sitti',x:200,y:1880,scale:1.05,expr:'worried',armR:'chin'},{who:'reem',x:430,y:1900,scale:1.05,expr:'happy',armR:'wave'},{who:'jad',x:660,y:1900,scale:1.05,expr:'excited',armR:'up'},{who:'zyad',x:890,y:1900,scale:1.05,expr:'excited',flip:true,armR:'point'}],
  shots:[[0,200,1150,1.9],[2.4,540,1000,1.0]],
  segs:[[0.2,1.89,'بس ستّي بتعمل *20 بالجمعة*…'],[2.4,5.65,'فالكل نزل *عالمطبخ*: ريم، جاد، وزياد.']]},
 {dur:4.95,bg:'kitchenNight',chars:[{who:'zyad',x:560,y:1900,scale:1.35,expr:'worried',armR:'chin',fx:'sweat'}],
  shots:[[0,540,1000,1.0],[2.69,540,1250,1.5]],ovs:[[2.69,null,'chip',{html:coin(150,'-')}]],
  segs:[[0.22,2.41,'تلات ليالي *باذنجان وجوز وزيت*…'],[2.69,4.61,'وصرف *150 دولار* عالأغراض.']]},
 {dur:3.25,bg:'jars',flash:true,chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'excited',armL:'up',armR:'up',fx:'spark'}],
  shots:[[0,540,1000,1.0]],ovs:[[1.3,null,'chip',{top:1330,html:`${iconSvg('jar',90,1.1)}<span>50 / 50 ✓</span>`}]],
  segs:[[0.26,2.95,'ويوم الجمعة، *الـ50 مرطبان* كانوا جاهزين.']]},
 {dur:4.0,bg:'resto',chars:[{who:'chef',x:300,y:1900,scale:1.3,expr:'happy',armR:'hips'},{who:'zyad',x:800,y:1900,scale:1.3,expr:'surprised',flip:true}],
  shots:[[0,300,1120,1.8],[2.25,540,1000,1.0]],ovs:[[2.25,null,'later']],
  segs:[[0.26,1.76,'صاحب المطعم ابتسم وقال:'],[2.25,3.69,'*المصاري… بعد شهر*.']]},
 {dur:2.6,bg:'night',chars:[{who:'zyad',x:540,y:1900,scale:1.45,expr:'sad',armR:'chin',fx:'sweat'}],
  shots:[[0,540,1250,1.5]],ovs:[[0.6,null,'chip',{html:coin(6)}]],
  segs:[[0.3,2.38,'وزياد بقي معو *6 دولار* بس.']]},
 {dur:5.15,bg:'empty',chars:[{who:'zyad',x:540,y:1900,scale:1.4,expr:'worried',armR:'phone',prop:'phone'}],
  shots:[[0,540,1050,1.0]],ovs:[[0.4,null,'dms']],
  segs:[[0.27,3.39,'وبنفس الليلة، *10 زباين* بعتوا بدّن مكدوس…'],[3.65,4.84,'وما بقي *ولا مرطبان*.']]},
 {dur:7.9,type:'phone',msg:'بعرف إنّك مفلّس. العرض بعدو 4,000 دولار… لآخر الجمعة.',typeAt:1.0,typeDur:2.2,shock:3.43,
  segs:[[0.32,2.85,'وبنصّ الليل، الرقم الغريب بعت:'],[3.43,7.47,'*بعرف إنّك مفلّس*. العرض بعدو 4,000… لآخر الجمعة.']]},
 {dur:21,narrEnd:18.6,type:'choices',q:'شو لازم يعمل زياد؟',opts:[['plate','يطالب المطعم بنصّ المصاري هلّق','بس ممكن يخسرو'],['jar','يبيع طبخة الجمعة الجاية بالمفرّق','ليجيب كاش… بس المطعم بيزعل'],['debt','يستدين 300 دولار من عمّو نبيل','بس هيدا أوّل دين']],cue:['واحد','تنين','تلاتة'],ctaCue:'اكتبوا',
  cues:{'واحد':2.07,'تنين':6.61,'تلاتة':12.07,'اكتبوا':16.7},narr:'شو لازم يعمل زياد؟ واحد تنين تلاتة اكتبوا'},
]};
EP3.results={ep:2,q:'طلبية المطعم؟',opts:['يقبل طلبية المطعم بـ7 دولار','يرفض ويبيع بالمفرّق','يرفع السعر لـ15 دولار'],votes:[4,0,0],line:'زياد قبل الطلبية… 👇 الحلقة 3 نزلت'};
window.EP3=EP3;
