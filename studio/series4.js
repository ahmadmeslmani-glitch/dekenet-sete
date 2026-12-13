/* ===== v4: competitor-inspired pacing: full-bleed art, karaoke captions, hard cuts ===== */
function tokens(narr){
 const out=[];let em=false;
 for(const raw of narr.split(/\s+/)){if(!raw)continue;let w=raw;const st=w.startsWith('*');if(st){em=true;w=w.slice(1)}
  let en=false;if(/\*[\.،…:؟!»«]*$/.test(w)){en=true;w=w.replace(/\*([\.،…:؟!»«]*)$/,'$1')}
  out.push({w,em});if(en)em=false}
 return out;
}
function groups(narr){
 const tk=tokens(narr);const gs=[];let cur=[];
 for(const t of tk){cur.push(t);const len=cur.map(x=>x.w).join(' ').length;
  if(/[\.،…:؟!]$/.test(t.w)||cur.length>=3||len>16){gs.push(cur);cur=[]}}
 if(cur.length)gs.push(cur);
 return gs.map(g=>({g,wgt:g.map(x=>x.w).join(' ').length+(/[\.…:؟!]$/.test(g[g.length-1].w)?7:/،$/.test(g[g.length-1].w)?3:0)}));
}
function karaoke(narr,lt,ns,ne,top=470){
 const gs=groups(narr);const tot=gs.reduce((a,b)=>a+b.wgt,0);let acc=ns;
 for(let i=0;i<gs.length;i++){const d=(ne-ns)*gs[i].wgt/tot;
  if(lt<acc+d||i===gs.length-1){if(lt<ns)return '';const k=pop((lt-acc)/0.18);
   const html=gs[i].g.map(x=>`<span style="color:${x.em?C.mustard:'#fff'}">${x.w}</span>`).join(' ');
   return `<div class="abs" style="top:${top}px;left:40px;right:40px;text-align:center;transform:scale(${k});transform-origin:50% 50%"><span style="font-weight:700;font-size:84px;line-height:1.25;-webkit-text-stroke:16px #16110c;paint-order:stroke fill;filter:drop-shadow(0 8px 0 rgba(0,0,0,.35))">${html}</span></div>`}
  acc+=d}
 return '';
}
function cueTime(narr,word,ns,ne){
 const gs=groups(narr);const tot=gs.reduce((a,b)=>a+b.wgt,0);let acc=ns;
 for(const g of gs){if(g.g.some(x=>x.w.includes(word)))return acc;acc+=(ne-ns)*g.wgt/tot}
 return ns;
}
function shotCam(sc,lt){
 if(!sc.shots)return camT(sc,lt);
 let s=sc.shots[0];for(const x of sc.shots)if(lt>=x[0])s=x;
 const i=sc.shots.indexOf(s);const end=i+1<sc.shots.length?sc.shots[i+1][0]:sc.dur;
 const k=ease((lt-s[0])/(end-s[0]));const z=Math.max(1,s[3]*(1+0.04*k));
 let cx=s[1],cy=s[2];const hw=540/z,hh=960/z;cx=Math.min(1080-hw,Math.max(hw,cx));cy=Math.min(1920-hh,Math.max(hh,cy));
 return `translate(540 960) scale(${z}) translate(${-cx} ${-cy})`;
}
function timerPill(ep){
 return `<div class="abs" style="top:190px;left:0;right:0;display:flex;justify-content:center"><div style="background:${C.cream};border:6px solid ${INK};border-radius:40px;padding:4px 28px 8px;display:flex;align-items:center;gap:12px;font-weight:700;font-size:40px;color:${C.tomato};box-shadow:0 8px 0 rgba(0,0,0,.25)">${iconSvg('hourglass',48,0.9,C.tomato)}باقي ${ep.days} يوم</div></div>`;
}
function bgSign(t){
 let s=`<rect width="1080" height="1920" fill="#9fc3e8"/><rect y="1250" width="1080" height="670" fill="#6b6f7a"/>`;
 for(let i=0;i<5;i++)s+=`<rect x="${60+i*200}" y="1420" width="16" height="200" fill="#fff" transform="rotate(-25 ${68+i*200} 1520)"/>`;
 s+=`<g transform="translate(540 800) rotate(-2)"><rect x="-20" y="250" width="40" height="420" fill="#555" ${SW}/><rect x="-380" y="-300" width="760" height="560" rx="24" fill="#1F2A44" ${SW}/><rect x="-350" y="-270" width="700" height="500" rx="14" fill="#f4f6fa"/>
  <rect x="-110" y="-240" width="220" height="220" rx="30" fill="#2f6fd6" ${SW}/><text x="0" y="-70" font-family="Dubai" font-weight="700" font-size="200" fill="#fff" text-anchor="middle">P</text>
  <text x="0" y="70" font-family="Dubai" font-weight="700" font-size="76" fill="${INK}" text-anchor="middle">موقف سيارات</text>
  <text x="0" y="150" font-family="Dubai" font-weight="700" font-size="46" fill="${C.tomato}" text-anchor="middle">قريباً · مشاريع رامي</text></g>`;
 s+=`<g transform="translate(${-200+((t*260)%1480)} 1600)"><rect x="-120" y="-90" width="240" height="90" rx="30" fill="${C.tomato}" ${SW}/><path d="M-80 -90 L-50 -150 H50 L80 -90" fill="#bfe1ff" ${SW}/><circle cx="-70" cy="0" r="30" fill="#333" ${SW}/><circle cx="70" cy="0" r="30" fill="#333" ${SW}/></g>`;
 return s;
}

function renderEpisode(ep,t){
 let acc=0,idx=0;for(;idx<ep.scenes.length;idx++){if(t<acc+ep.scenes[idx].dur)break;acc+=ep.scenes[idx].dur}
 if(idx>=ep.scenes.length){idx=ep.scenes.length-1;acc-=ep.scenes[idx].dur}
 const sc=ep.scenes[idx],lt=t-acc;const ns=0.12,ne=(sc.narrEnd||sc.dur)-0.2;
 let art='',ui='',cam='translate(0 0)';
 const timerOn=idx>ep.timerScene||(idx===ep.timerScene&&lt>=cueTime(sc.narr,ep.timerCue,ns,ne));
 if(sc.type==='choices'){
  art=`<rect width="1080" height="1920" fill="${C.olive}"/>`+burst(lt*0.3,540,960,C.olive2);
  const k=pop(lt/0.35);
  const tot=sc.narr.length;const at=sc.cue.map(w=>cueTime(sc.narr,w,ns,ne));
  const ctaAt=cueTime(sc.narr,sc.ctaCue,ns,ne);
  ui+=`<div class="abs" style="top:330px;left:60px;right:60px;transform:scale(${k});transform-origin:50% 0">
   <div style="text-align:center;margin-bottom:-26px;position:relative;z-index:2"><span style="display:inline-block;background:${C.tomato};color:${C.cream};border:6px solid ${INK};border-radius:30px;padding:2px 30px 8px;font-weight:700;font-size:40px">إنتو بتقرروا</span></div>
   <div class="card" style="position:relative;padding:50px 34px 40px">
   <div style="text-align:center;font-weight:700;font-size:66px;margin-bottom:12px">${sc.q}</div>
   ${sc.opts.map((o,i)=>{const on=lt>=at[i];const a=pop((lt-at[i])/0.3);return `<div style="display:flex;align-items:center;gap:22px;background:#fff;border:6px solid ${INK};border-radius:32px;padding:16px 22px;margin-top:20px;opacity:${on?1:0.0};transform:scale(${on?a:0.6})">
     <div style="flex:none;width:90px;height:90px;border-radius:50%;background:${C.mustard};border:6px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:54px">${i+1}</div>
     <div style="flex:1"><div style="font-weight:700;font-size:46px;line-height:1.25">${o[1]}</div><div style="font-weight:700;font-size:34px;color:${C.tomato};margin-top:4px">${o[2]}</div></div>
     <div style="flex:none">${iconSvg(o[0],110,1)}</div></div>`}).join('')}
   <div style="margin-top:28px;text-align:center;font-weight:700;font-size:44px;color:${C.olive};opacity:${ease((lt-ctaAt)/0.4)}">اكتبوا رقم الخيار بالكومنتات 👇</div>
  </div></div>`;
  ui+=timerPill(ep);
 } else if(sc.type==='lesson'){
  art=`<rect width="1080" height="1920" fill="${C.olive}"/>`+burst(lt*0.5,540,820,C.olive2);
  art+=person({who:'sitti',x:280,y:2010,scale:1.2,expr:'happy',armR:'wave'},lt);
  art+=person({who:'zyad',x:800,y:2010,scale:1.2,expr:'excited',armL:'up',flip:true},lt+1);
  const k=pop(lt/0.35);
  ui+=`<div class="card" style="top:400px;left:70px;right:70px;padding:44px 50px 54px;text-align:center;transform:scale(${k});transform-origin:50% 0">
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;font-weight:700;font-size:62px;color:${C.olive}">${iconSvg('bulb',100,1)}درس اليوم</div>
    <div style="font-weight:700;font-size:60px;line-height:1.38;margin-top:20px">${sc.text}</div></div>`;
  ui+=timerPill(ep);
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
  ui+=karaoke(sc.narr,lt,ns,ne,330);
  if(timerOn)ui+=timerPill(ep);
 } else {
  art=sc.bg==='sign'?bgSign(lt):sceneArt2(sc,lt);
  cam=shotCam(sc,lt);
  ui+=karaoke(sc.narr,lt,ns,ne);
  if(timerOn)ui+=timerPill(ep);
  if(sc.chip){const ca=cueTime(sc.narr,sc.chipCue,ns,ne);ui+=bigChip(sc.chip,lt,ca)}
 }
 document.getElementById('art').innerHTML=`<g transform="${cam}">${art}</g>`;
 document.getElementById('ui').innerHTML=ui;
}

/* ===== EPISODE 1 v4 ===== */
const Z=(x,y,s)=>[x,y,s];
EP1.timerScene=1;EP1.timerCue='60';
EP1.scenes=[
 {dur:9.6,bg:'street',scooter:[230,1780,0.9],chars:[{who:'zyad',x:880,y:1800,scale:1.3,expr:'surprised',armR:'point',fx:'sweat',flip:true}],
  shots:[[0,540,1050,1.0],[3.4,860,1080,2.0],[6.4,540,1170,2.3]],
  narr:'زياد عمرو 23 سنة، خسر شغلو ومعو بس *150 دولار*… وبليلة وحدة، لقى ورقة على باب دكّانة ستّو: *«إنذار بالإخلاء»*.'},
 {dur:9.2,bg:'drama',flash:true,chars:[{who:'sitti',x:200,scale:1.2,expr:'worried'},{who:'hajj',x:540,scale:1.2,expr:'angry',armR:'paper',prop:'paper',fx:'anger'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true,armL:'hips'}],
  shots:[[0,540,1000,1.0],[3.0,540,1060,1.9],[6.2,200,1110,1.9]],
  narr:'صاحب الملك، الحاج سليم، عطى ستّي وداد مهلة: *60 يوم* لتدفع *10,000 دولار*… وإلا الدكّانة بتنباع لمستر رامي.'},
 {dur:2.9,bg:'drama',chars:[{who:'sitti',x:200,scale:1.2,expr:'worried'},{who:'hajj',x:540,scale:1.2,expr:'angry',armR:'paper',prop:'paper'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true,armL:'hips'}],
  shots:[[0,860,1050,2.0]],narr:'ومستر رامي ما بدّو الدكّانة…'},
 {dur:2.8,bg:'sign',shots:[[0,540,960,1.0]],narr:'بدّو يهدّها ويعمل محلّها *موقف سيارات*.'},
 {dur:6.1,bg:'drama',chars:[{who:'sitti',x:200,scale:1.2,expr:'angry',armR:'point'},{who:'hajj',x:540,scale:1.2,expr:'surprised',armR:'paper',prop:'paper'},{who:'rami',x:880,scale:1.2,expr:'surprised',flip:true}],
  shots:[[0,220,1100,1.9],[3.2,700,1050,1.5]],
  narr:'بس ستّي وداد *رفضت تمضي*. هالدكّانة فتحها جوزها بإيديه من *أربعين سنة*.'},
 {dur:8.3,bg:'roof',chars:[{who:'zyad',x:540,expr:'sad',armR:'chin'}],
  shots:[[0,540,1000,1.0],[3.0,540,1060,2.0],[5.8,540,1100,1.15]],chip:coinTxt(150),chipCue:'ومعو',
  narr:'بالليل، طلع زياد عالسطح وقرّر: رح يخلّص الدكّانة *بالبيع أونلاين*. بس كيف… ومعو *150 دولار* بس؟'},
 {dur:6.5,bg:'living',chars:[{who:'zyad',x:280,expr:'worried'},{who:'nabil',x:780,expr:'angry',flip:true,armR:'point'}],
  shots:[[0,540,1050,1.0],[3.0,780,1080,1.9]],
  narr:'والمشكلة الأكبر كانت *جوّا العيلة*: عمّو نبيل بدّو إمّو *تمضي*، وتجي تسكن عندو.'},
 {dur:7.4,bg:'livingDim',chars:[{who:'zyad',x:300,expr:'worried',armR:'chin'},{who:'reem',x:770,expr:'worried',flip:true,armL:'laptop',armR:'laptop'}],
  shots:[[0,540,1050,1.0],[3.4,770,1090,1.9]],
  narr:'إلّا بنت عمّو ريم… قرّرت تساعدو *بالسرّ* من بيّها. وأوّل شي قالتلو: بدّك *رأس مال*.'},
 {dur:7.6,type:'phone',msg:'بعرف إنّك محتاج مصاري. ساعدني تقنع ستّك تمضي… وإلك 3,000$ كاش.',typeAt:1.2,typeDur:2.6,shock:4.2,
  narr:'وبنصّ الليل، وصلت لزياد *رسالة من رقم غريب*… ومين بعتها؟ لسّا *ما حدا بيعرف*.'},
 {dur:7.4,type:'lesson',text:'قبل ما تبلّش أي مشروع، اعرف من وين رأس مالك… وشو بيكلّفك إذا فشلت.',
  narr:'درس اليوم: قبل ما تبلّش أي مشروع، اعرف من وين رأس مالك… وشو بيكلّفك إذا فشلت.'},
 {dur:22.5,narrEnd:21.0,type:'choices',q:'شو لازم يعمل زياد؟',opts:[['motor','يبيع موتورو بـ900$','بس بيخسر وسيلة التوصيل'],['debt','يستدين 1,000$ من عمّو نبيل','بس إذا فشل، ستّو بتمضي ع البيع'],['jar','يبلّش بالـ150$ بس','بس الطريق رح تكون كتير بطيئة']],cue:['واحد','تنين','تلاتة'],ctaCue:'اكتبوا',
  narr:'شو لازم يعمل زياد؟ واحد: يبيع موتورو بـ900 دولار، بس بيخسر وسيلة التوصيل. تنين: يستدين 1,000 دولار من عمّو نبيل، بس إذا فشل، ستّو بتمضي ع البيع. تلاتة: يبلّش بالـ150 دولار، بس الطريق رح تكون كتير بطيئة. اكتبوا رقم الخيار بالكومنتات، والحلقة الجاية حسب أكتر جواب.'},
];
