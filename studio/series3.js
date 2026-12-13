/* ===== v3: single narrator voice-over, captions, comment CTA ending ===== */
function chunksOf(text){
 // split into readable caption chunks (~10 words max)
 const parts=text.split(/(?<=[\.…؟!:])\s+/);
 const out=[];
 for(const p of parts){const w=p.split(/\s+/);if(w.length<=11){out.push(p);continue}
  const sub=p.split(/(?<=،)\s+/);let cur='';for(const s of sub){if((cur+' '+s).trim().split(/\s+/).length>11&&cur){out.push(cur.trim());cur=s}else cur=(cur+' '+s).trim()}if(cur)out.push(cur)}
 return out;
}
function captionAt(text,lt,start,end){
 const ch=chunksOf(text);const tot=ch.reduce((a,c)=>a+c.length,0);
 const span=end-start;let acc=start;
 for(let i=0;i<ch.length;i++){const d=span*ch[i].length/tot;if(lt<acc+d||i===ch.length-1)return {i,text:ch[i],lt:lt-acc};acc+=d}
 return null;
}
function capBox(c,top=420){
 if(!c)return '';const k=pop(c.lt/0.22);
 return `<div class="abs" style="top:${top}px;left:60px;right:60px;display:flex;justify-content:center"><div style="transform:scale(${k});transform-origin:50% 0;background:rgba(255,244,224,.97);border:7px solid ${INK};border-radius:40px;padding:20px 36px 26px;font-weight:700;font-size:54px;line-height:1.38;text-align:center;box-shadow:0 12px 0 rgba(0,0,0,.2)">${c.text}</div></div>`;
}
function narrSpan(sc){return [0.15,(sc.narrEnd||sc.dur)-0.25]}

function renderEpisode(ep,t){
 let acc=0,idx=0;for(;idx<ep.scenes.length;idx++){if(t<acc+ep.scenes[idx].dur)break;acc+=ep.scenes[idx].dur}
 if(idx>=ep.scenes.length){idx=ep.scenes.length-1;acc-=ep.scenes[idx].dur}
 const sc=ep.scenes[idx],lt=t-acc;const [ns,ne]=narrSpan(sc);
 let art='',ui='';
 if(sc.type==='choices'){
  art=bgRoof(lt)+`<rect width="1080" height="1920" fill="${C.olive}" opacity=".86"/>`;
  const k=pop(lt/0.35);
  // option reveal synced with narration position of each number word
  const tot=sc.narr.length;const at=sc.cue.map(w=>ns+(ne-ns)*sc.narr.indexOf(w)/tot);
  const ctaAt=ns+(ne-ns)*sc.narr.indexOf(sc.ctaCue)/tot;
  ui+=header(ep);
  ui+=`<div class="card" style="top:400px;left:50px;right:50px;padding:34px 34px 40px;transform:scale(${k});transform-origin:50% 0">
   <div style="display:flex;align-items:center;gap:16px;justify-content:center;font-weight:700;font-size:58px;line-height:1.2;margin-bottom:14px;text-align:center">${iconSvg('vote',76,1)}<span>${sc.q}</span></div>
   ${sc.opts.map((o,i)=>{const on=lt>=at[i];const a=pop((lt-at[i])/0.3);return `<div style="display:flex;align-items:center;gap:22px;background:#fff;border:6px solid ${INK};border-radius:32px;padding:16px 22px;margin-top:20px;opacity:${on?1:0};transform:scale(${on?a:0.6})">
     <div style="flex:none;width:90px;height:90px;border-radius:50%;background:${C.mustard};border:6px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:54px">${i+1}</div>
     <div style="flex:1"><div style="font-weight:700;font-size:46px;line-height:1.25">${o[1]}</div><div style="font-weight:700;font-size:34px;color:${C.tomato};margin-top:4px">${o[2]}</div></div>
     <div style="flex:none">${iconSvg(o[0],110,1)}</div></div>`}).join('')}
  </div>`;
  const ck=ease((lt-ctaAt)/0.4),b=Math.sin(lt*6)*10;
  ui+=`<div class="abs" style="top:1300px;left:70px;right:70px;opacity:${ck};transform:translateY(${(1-ck)*40}px)"><div style="background:${C.tomato};color:${C.cream};border:7px solid ${INK};border-radius:46px;padding:16px 30px 22px;text-align:center;font-weight:700;font-size:50px;line-height:1.35">اكتبوا رقم الخيار بالكومنتات<br><span style="font-size:40px;color:${C.mustard}">والحلقة الجاية حسب أكتر جواب</span></div><div style="text-align:center;margin-top:${10+b}px">${iconSvg('arrowDown',80,1.3,C.cream)}</div></div>`;
 } else if(sc.type==='lesson'){
  art=`<rect width="1080" height="1920" fill="${C.olive}"/>`+burst(lt*0.5,540,820,C.olive2);
  art+=person({who:'sitti',x:280,y:2010,scale:1.2,expr:'happy',armR:'wave'},lt);
  art+=person({who:'zyad',x:800,y:2010,scale:1.2,expr:'excited',armL:'up',flip:true},lt+1);
  const k=pop(lt/0.35);
  ui+=header(ep);
  ui+=`<div class="card" style="top:430px;left:70px;right:70px;padding:44px 50px 54px;text-align:center;transform:scale(${k});transform-origin:50% 0">
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;font-weight:700;font-size:62px;color:${C.olive}">${iconSvg('bulb',100,1)}درس اليوم</div>
    <div style="font-weight:700;font-size:60px;line-height:1.38;margin-top:20px">${sc.text}</div></div>`;
 } else if(sc.type==='phone'){
  art=`<rect width="1080" height="1920" fill="#0d1120"/>`;
  const shake=lt>sc.shock&&lt<sc.shock+0.5?Math.sin(lt*70)*8:0;
  art+=`<g transform="translate(${shake} 0)">`+person({who:'zyad',x:540,y:1760,scale:1.8,expr:lt>sc.shock?'surprised':'worried',fx:lt>sc.shock?'sweat':''},lt)+`</g>`;
  art+=`<rect width="1080" height="1920" fill="#1b3a7a" opacity=".22"/><defs><radialGradient id="pglow"><stop offset="0" stop-color="#9fd0ff" stop-opacity=".55"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="540" cy="1250" rx="560" ry="520" fill="url(#pglow)"/>`;
  const up=(1-ease(lt/0.6))*500;
  art+=`<g transform="translate(0 ${up})"><rect x="230" y="1040" width="620" height="1000" rx="70" fill="#15161c" ${SW}/><rect x="262" y="1080" width="556" height="960" rx="44" fill="#f1ece4"/><rect x="262" y="1080" width="556" height="120" rx="44" fill="${C.olive}"/><circle cx="740" cy="1140" r="34" fill="#cfd6dd" ${SW} stroke-width="5"/><text x="740" y="1153" font-family="Dubai" font-weight="700" font-size="40" text-anchor="middle" fill="${INK}">؟</text><text x="690" y="1152" font-family="Dubai" font-weight="700" font-size="38" text-anchor="start" fill="${C.cream}">رقم غير معروف</text></g>`;
  const n=Math.floor(sc.msg.length*Math.max(0,Math.min(1,(lt-sc.typeAt)/sc.typeDur)));
  const typing=lt>0.6&&lt<sc.typeAt;
  ui+=`<div class="abs" style="top:${1230+up}px;left:290px;width:470px">${typing?`<div style="display:inline-block;background:#fff;border:5px solid ${INK};border-radius:30px;padding:10px 26px;font-size:50px;font-weight:700">${'•'.repeat(1+Math.floor(lt*4)%3)}</div>`:''}${n>0?`<div style="background:#fff;border:5px solid ${INK};border-radius:30px 30px 30px 8px;padding:18px 26px;font-weight:700;font-size:40px;line-height:1.38">${sc.msg.slice(0,n)}</div>`:''}</div>`;
  ui+=header(ep);
  ui+=capBox(captionAt(sc.narr,lt,ns,ne),400);
 } else {
  art=sceneArt2(sc,lt);
  ui+=header(ep);
  ui+=locTag(sc.loc,lt);
  ui+=capBox(captionAt(sc.narr,lt,ns,ne));
  if(sc.chip){const ca=ns+(ne-ns)*sc.narr.indexOf(sc.chipCue)/sc.narr.length;ui+=bigChip(sc.chip,lt,ca)}
 }
 if(t<1.8){const a=t<1.35?1:1-ease((t-1.35)/0.45);const k=pop(t/0.35);
  ui+=`<div class="abs" style="top:760px;left:0;right:0;display:flex;justify-content:center;opacity:${a}"><div style="transform:scale(${k}) rotate(-3deg);background:${C.mustard};border:9px solid ${INK};border-radius:50px;padding:20px 70px 34px;text-align:center;box-shadow:0 16px 0 rgba(0,0,0,.3)"><div style="font-weight:700;font-size:48px">الحلقة ${ep.num}</div><div style="font-weight:700;font-size:150px;line-height:1">${ep.title}</div></div></div>`}
 const cam=(sc.type?`translate(0 0)`:camT(sc,lt));
 document.getElementById('art').innerHTML=`<g transform="${cam}">${art}</g>`;
 document.getElementById('ui').innerHTML=ui;
}

/* ===== EPISODE 1 v3 (narrated) ===== */
EP1.scenes=[
 {dur:9.6,bg:'street',loc:'الحي · 11 بالليل',scooter:[230,1780,0.9],chars:[{who:'zyad',x:880,y:1800,scale:1.3,expr:'surprised',armR:'point',fx:'sweat',flip:true}],cam:{from:[540,1100,1.0],to:[640,1150,1.12]},
  narr:'زياد عمرو 23 سنة، خسر شغلو ومعو بس 150 دولار… وبليلة وحدة، لقى ورقة على باب دكّانة ستّو: «إنذار بالإخلاء».'},
 {dur:9.2,bg:'drama',loc:'الدكّانة · تاني يوم',flash:true,chars:[{who:'sitti',x:200,scale:1.2,expr:'worried'},{who:'hajj',x:540,scale:1.2,expr:'angry',armR:'paper',prop:'paper',fx:'anger'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true,armL:'hips'}],
  narr:'صاحب الملك، الحاج سليم، عطى ستّي وداد مهلة: 60 يوم لتدفع 10,000 دولار… وإلا الدكّانة بتنباع لمستر رامي.'},
 {dur:5.7,bg:'drama',chars:[{who:'sitti',x:200,scale:1.2,expr:'worried'},{who:'hajj',x:540,scale:1.2,expr:'angry',armR:'paper',prop:'paper'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true,armL:'hips'}],cam:{from:[760,1050,1.25],to:[820,1000,1.42]},
  narr:'ومستر رامي ما بدّو الدكّانة… بدّو يهدّها ويعمل محلّها موقف سيارات.'},
 {dur:6.1,bg:'drama',chars:[{who:'sitti',x:200,scale:1.2,expr:'angry',armR:'point'},{who:'hajj',x:540,scale:1.2,expr:'surprised',armR:'paper',prop:'paper'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true}],cam:{from:[300,1000,1.3],to:[250,960,1.5]},
  narr:'بس ستّي وداد رفضت تمضي. هالدكّانة فتحها جوزها بإيديه من أربعين سنة.'},
 {dur:8.3,bg:'roof',loc:'السطح · نفس الليلة',chars:[{who:'zyad',x:540,expr:'sad',armR:'chin'}],cam:{from:[540,1150,1.15],to:[540,1050,1.0]},chip:coinTxt(150),chipCue:'ومعو',
  narr:'بالليل، طلع زياد عالسطح وقرّر: رح يخلّص الدكّانة بالبيع أونلاين. بس كيف… ومعو 150 دولار بس؟'},
 {dur:6.5,bg:'living',loc:'بيت عمّو نبيل',chars:[{who:'zyad',x:280,expr:'worried'},{who:'nabil',x:780,expr:'angry',flip:true,armR:'point'}],
  narr:'والمشكلة الأكبر كانت جوّا العيلة: عمّو نبيل بدّو إمّو تمضي، وتجي تسكن عندو.'},
 {dur:7.4,bg:'livingDim',loc:'بعد ساعة',chars:[{who:'zyad',x:300,expr:'worried',armR:'chin'},{who:'reem',x:770,expr:'worried',flip:true,armL:'laptop',armR:'laptop'}],cam:{from:[540,1050,1.05],to:[640,1000,1.15]},
  narr:'إلّا بنت عمّو ريم… قرّرت تساعدو بالسرّ من بيّها. وأوّل شي قالتلو: بدّك رأس مال.'},
 {dur:7.6,type:'phone',msg:'بعرف إنّك محتاج مصاري. ساعدني تقنع ستّك تمضي… وإلك 3,000$ كاش.',typeAt:1.2,typeDur:2.6,shock:4.2,
  narr:'وبنصّ الليل، وصلت لزياد رسالة من رقم غريب… ومين بعتها؟ لسّا ما حدا بيعرف.'},
 {dur:7.4,type:'lesson',text:'قبل ما تبلّش أي مشروع، اعرف من وين رأس مالك… وشو بيكلّفك إذا فشلت.',
  narr:'درس اليوم: قبل ما تبلّش أي مشروع، اعرف من وين رأس مالك… وشو بيكلّفك إذا فشلت.'},
 {dur:22.5,narrEnd:21.0,type:'choices',q:'شو لازم يعمل زياد؟',opts:[['motor','يبيع موتورو بـ900$','بس بيخسر وسيلة التوصيل'],['debt','يستدين 1,000$ من عمّو نبيل','بس إذا فشل، ستّو بتمضي ع البيع'],['jar','يبلّش بالـ150$ بس','بس الطريق رح تكون كتير بطيئة']],cue:['واحد','تنين','تلاتة'],ctaCue:'اكتبوا',
  narr:'شو لازم يعمل زياد؟ واحد: يبيع موتورو بـ900 دولار، بس بيخسر وسيلة التوصيل. تنين: يستدين 1,000 دولار من عمّو نبيل، بس إذا فشل، ستّو بتمضي ع البيع. تلاتة: يبلّش بالـ150 دولار، بس الطريق رح تكون كتير بطيئة. اكتبوا رقم الخيار بالكومنتات، والحلقة الجاية حسب أكتر جواب.'},
];
