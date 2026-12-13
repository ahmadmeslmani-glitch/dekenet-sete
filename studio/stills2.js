/* ===== brand stills v2: logo, character intro stories, highlight covers ===== */
ICON.chart=(c=INK)=>`<rect x="-44" y="0" width="22" height="36" fill="${C.mustard}" stroke="${c}" stroke-width="6"/><rect x="-11" y="-30" width="22" height="66" fill="${C.tomato}" stroke="${c}" stroke-width="6"/><rect x="22" y="-14" width="22" height="50" fill="#9BC28A" stroke="${c}" stroke-width="6"/><path d="M-52 40 H52" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`;
ICON.qmark=(c=INK)=>`<text y="34" font-family="Dubai" font-weight="700" font-size="110" text-anchor="middle" fill="${c}">؟</text>`;
const CHARS={
 zyad:{bg:C.mustard,age:'23 سنة',role:'البطل',lines:['خسر شغلو ومعو <b dir="ltr">150$</b> بس.','عندو 60 يوم ليخلّص دكّانة ستّو.'],trait:'متحمّس… بس بيستعجل كتير',pose:{expr:'excited',armL:'up',armR:'phone',prop:'phone'}},
 sitti:{bg:'#9BC28A',age:'72 سنة',role:'صاحبة الدكّانة',lines:['فتحت الدكّانة مع جوزها من أربعين سنة.','وأطيب مكدوس بالحي من إيديها.'],trait:'عنيدة… وما رح تمضي ولو شو صار',pose:{expr:'happy',armL:'hips',armR:'wave'}},
 reem:{bg:'#8DB4F0',age:'21 سنة',role:'بنت عمّو نبيل',lines:['طالبة تسويق، والأرقام عندها أوّل شي.','عم تساعد زياد بالسرّ من بيّها.'],trait:'ذكية… بس إذا انكشفت، في مشكلة',pose:{expr:'skeptic',armL:'laptop',armR:'laptop'}},
 nabil:{bg:'#C9A27A',age:'50 سنة',role:'إبن ستّي وداد',lines:['بدّو إمّو تبيع الدكّانة،','وتجي تسكن عندو.'],trait:'مش شرير… بس خايف',pose:{expr:'angry',armR:'point'}},
 hajj:{bg:'#D9B48C',age:'60 سنة',role:'صاحب الملك',lines:['عطى ستّي وداد مهلة 60 يوم','لتدفع <b dir="ltr">10,000$</b>.'],trait:'بدّو حقّو… ومستعجل',pose:{expr:'angry',armR:'paper',prop:'paper',fx:'anger'}},
 rami:{bg:'#9DB0D6',age:'35 سنة',role:'مستثمر',lines:['بدّو يهدّ الدكّانة،','ويعمل محلّها موقف سيارات.'],trait:'بارد… وعندو خطّة',pose:{expr:'smug',armL:'hips'}},
};
const _still=renderStill;
renderStill=function(kind,ep){
 const ART=document.getElementById('art'),UI=document.getElementById('ui');
 if(kind==='logo'){
  let a=`<rect width="1080" height="1920" fill="${C.cream}"/><circle cx="540" cy="960" r="500" fill="${C.mustard}" stroke="${INK}" stroke-width="18"/>`;
  a+=burst(0.4,540,960,'#F7C760').replace(/<path/g,'<path clip-path="url(#lc)"');
  a=`<defs><clipPath id="lc"><circle cx="540" cy="960" r="491"/></clipPath></defs>`+a+`<circle cx="540" cy="960" r="500" fill="none" stroke="${INK}" stroke-width="18"/>`;
  // shop
  a+=`<g transform="translate(540 1000)"><rect x="-250" y="-120" width="500" height="320" rx="14" fill="${C.cream}" ${SW} stroke-width="12"/>`;
  let aw='';for(let i=0;i<6;i++)aw+=`<path d="M${-280+i*93.3} -200 h93.3 v78 q-46.6 40 -93.3 0 Z" fill="${i%2?C.cream:C.olive}" ${SW} stroke-width="10"/>`;
  a+=aw+`<rect x="-290" y="-230" width="580" height="40" rx="12" fill="${C.olive}" ${SW} stroke-width="10"/>`;
  a+=`<rect x="-60" y="10" width="120" height="190" rx="8" fill="${C.olive}" ${SW} stroke-width="10"/><circle cx="35" cy="105" r="9" fill="${C.mustard}"/>`;
  a+=jar(-170,150,80,110,'#5B2C6F','#C0392B').replace(/stroke-width="5"/g,'stroke-width="9"')+jar(170,150,80,100,'#E67E22','#B85C10').replace(/stroke-width="5"/g,'stroke-width="9"')+`</g>`;
  a+=`<g transform="translate(540 1335) rotate(-3)"><rect x="-330" y="-85" width="660" height="170" rx="40" fill="${C.olive}" ${SW} stroke-width="14"/><text x="0" y="42" font-family="Dubai" font-weight="700" font-size="128" fill="${C.cream}" text-anchor="middle">دكّانة ستّي</text></g>`;
  ART.innerHTML=a;UI.innerHTML='';return;
 }
 if(kind.startsWith('char_')){
  const who=kind.slice(5),c=CHARS[who],p=PEOPLE[who];
  let a=`<rect width="1080" height="1920" fill="${c.bg}"/>`+burst(0.2,540,1400,'rgba(255,255,255,.18)');
  a+=person(Object.assign({who,x:540,y:2280,scale:2.1},c.pose),0.4);
  ART.innerHTML=a;
  UI.innerHTML=`<div class="abs" style="top:200px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${C.olive};color:${C.cream};border:6px solid ${INK};border-radius:34px;padding:2px 30px 8px;font-weight:700;font-size:40px">دكّانة ستّي · تعرّفوا عالشخصيات</span></div>
  <div class="card" style="top:310px;left:70px;right:70px;padding:26px 40px 34px;text-align:center">
   <div style="font-weight:700;font-size:112px;line-height:1.1">${p.name}</div>
   <div style="display:flex;justify-content:center;gap:14px;margin-top:6px"><span style="background:${c.bg};border:5px solid ${INK};border-radius:26px;padding:0 22px 4px;font-weight:700;font-size:38px">${c.role}</span><span style="background:#fff;border:5px solid ${INK};border-radius:26px;padding:0 22px 4px;font-weight:700;font-size:38px">${c.age}</span></div>
   <div style="font-weight:700;font-size:48px;line-height:1.38;margin-top:16px">${c.lines.join('<br>')}</div>
   <div style="font-weight:700;font-size:40px;color:${C.tomato};margin-top:10px">${c.trait}</div>
  </div>`;
  return;
 }
 if(kind==='story_how'){
  return _still('story_how',ep);
 }
 if(kind.startsWith('hl_')){
  const map={hl_how:['qmark',C.olive],hl_eps:['play',C.tomato],hl_results:['chart',C.olive],hl_chars:['people',C.mustard],hl_count:['hourglass',C.tomato]};
  const [ic,bg]=map[kind];
  ART.innerHTML=`<rect width="1080" height="1920" fill="${bg}"/><circle cx="540" cy="960" r="360" fill="${C.cream}" stroke="${INK}" stroke-width="16"/>`+icon(ic,540,960,ic==='qmark'?3.6:4.2,INK);
  UI.innerHTML='';return;
 }
 return _still(kind,ep);
};
const _still2=renderStill;
renderStill=function(kind,ep){
 if(kind!=='story_newvid')return _still2(kind,ep);
 _still2('cover',ep);
 const ART=document.getElementById('art'),UI=document.getElementById('ui');
 ART.innerHTML+=`<rect width="1080" height="1920" fill="#0d1120" opacity=".55"/>`;
 UI.innerHTML=`<div class="abs" style="top:760px;left:0;right:0;display:flex;justify-content:center"><div style="transform:rotate(-4deg);background:${C.mustard};border:12px solid ${INK};border-radius:70px;padding:10px 80px 34px;font-weight:700;font-size:190px;line-height:1.1;box-shadow:0 22px 0 rgba(0,0,0,.35)">فيديو جديد</div></div>`;
};
const _still3=renderStill;
renderStill=function(kind,ep){
 if(kind!=='story_counter')return _still3(kind,ep);
 const ART=document.getElementById('art'),UI=document.getElementById('ui');
 const pct=Math.max(0.015,ep.money/ep.goal);
 ART.innerHTML=`<rect width="1080" height="1920" fill="${C.olive}"/>`+burst(0.2,540,700,C.olive2)+person({who:'zyad',x:540,y:2270,scale:1.4,expr:ep.money>0?'happy':'worried',armR:'chin',fx:ep.money>0?'':'sweat'},0.4);
 UI.innerHTML=`<div class="abs" style="top:200px;left:0;right:0;text-align:center"><span style="display:inline-block;background:${C.cream};color:${INK};border:6px solid ${INK};border-radius:34px;padding:2px 30px 8px;font-weight:700;font-size:40px">دكّانة ستّي · العدّاد</span></div>
 <div class="abs" style="top:330px;left:0;right:0;text-align:center;color:${C.cream}">
  <div style="display:flex;justify-content:center">${iconSvg('hourglass',150,2.6,C.mustard)}</div>
  <div style="font-weight:700;font-size:70px;margin-top:10px">باقي</div>
  <div style="font-weight:700;font-size:250px;line-height:.95;color:${C.mustard};-webkit-text-stroke:14px ${INK};paint-order:stroke fill">${ep.days}</div>
  <div style="font-weight:700;font-size:80px">يوم</div></div>
 <div class="card" style="top:980px;left:70px;right:70px;padding:30px 40px 40px;text-align:center">
  <div style="display:flex;justify-content:center;align-items:center;gap:16px;font-weight:700;font-size:56px">${iconSvg('coin',80,1.4)}<span>جمعنا ${ep.money.toLocaleString('en')} من ${ep.goal.toLocaleString('en')} دولار</span></div>
  <div style="margin-top:22px;height:56px;border:6px solid ${INK};border-radius:30px;background:#E9D6B4;overflow:hidden;direction:rtl"><div style="height:100%;width:${pct*100}%;background:${C.tomato}"></div></div>
 </div>`;
};
