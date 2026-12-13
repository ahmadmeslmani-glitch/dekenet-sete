/* ===== season style v2: more drama, locations, camera, cliffhangers ===== */
PEOPLE.nabil={name:'عمّو نبيل',tag:'#C9A27A',skin:'#E2AE86',shirt:'#C9A27A',shirt2:'#A9845E',pants:'#4a4a52',hair:'nabil',s:1.02};
PEOPLE.rami={name:'مستر رامي',tag:'#9DB0D6',skin:'#E9BD95',shirt:'#1F2A44',shirt2:'#162036',pants:'#1F2A44',hair:'rami',s:1.03};
PEOPLE.narr={name:'',tag:C.mustard,skin:'#E8B48A',shirt:'#F2B134',pants:'#3D5A80',hair:'zyad',s:1};

const _hh=headAndHair;
headAndHair=function(p){
 if(p.hair!=='nabil'&&p.hair!=='rami')return _hh(p);
 let s='';
 for(const sd of[-1,1])s+=`<circle cx="${sd*98}" cy="-538" r="22" fill="${p.skin}" ${SW}/>`;
 s+=`<circle cx="0" cy="-545" r="102" fill="${p.skin}" ${SW}/>`;
 if(p.hair==='nabil')s+=`<path d="M-104 -520 Q-112 -600 -80 -628 L-62 -600 Q-80 -570 -88 -520 Z M104 -520 Q112 -600 80 -628 L62 -600 Q80 -570 88 -520 Z" fill="#55504a" ${SW} stroke-width="5"/><path d="M-50 -640 Q0 -652 50 -640" stroke="#55504a" stroke-width="10" fill="none" stroke-linecap="round"/>`;
 if(p.hair==='rami')s+=`<path d="M-104 -545 C-112 -660 -20 -690 40 -672 C96 -660 120 -610 104 -545 C96 -590 70 -612 30 -618 C-20 -626 -70 -605 -104 -545 Z" fill="#141414" ${SW} stroke-width="6"/><path d="M-40 -650 Q20 -664 70 -640" stroke="#555" stroke-width="6" fill="none" opacity=".7"/>`;
 return s;
};
const _face=face;
face=function(p,expr,talk,blink,t){
 let s=_face(p,expr==='smug'?'skeptic':expr,talk,blink,t);
 if(p.hair==='rami'){s+=`<path d="M-72 -566 H-6 Q-4 -530 -38 -526 Q-70 -528 -72 -566 Z M72 -566 H6 Q4 -530 38 -526 Q70 -528 72 -566 Z" fill="#111" ${SW} stroke-width="5"/><path d="M-6 -560 H6" stroke="${INK}" stroke-width="6"/><path d="M-60 -556 L-44 -548" stroke="#fff" stroke-width="5" opacity=".6"/>`}
 if(p.hair==='nabil'){for(const sd of[-1,1])s+=`<rect x="${sd*38-26}" y="-570" width="52" height="40" rx="9" fill="rgba(255,255,255,.15)" stroke="${INK}" stroke-width="6"/>`;s+=`<path d="M-12 -552 H12" stroke="${INK}" stroke-width="6"/><path d="M-34 -502 Q0 -516 34 -502 Q20 -494 0 -498 Q-20 -494 -34 -502 Z" fill="#55504a"/>`}
 return s;
};
const _body=body;
body=function(p){
 let s=_body(p);
 if(p.hair==='rami')s+=`<path d="M-30 -432 L0 -330 L30 -432 Z" fill="#fff" ${SW} stroke-width="5"/><path d="M-10 -420 L10 -420 L14 -300 L0 -280 L-14 -300 Z" fill="${C.tomato}" ${SW} stroke-width="4"/><path d="M-86 -425 L-30 -432 L-8 -330 M86 -425 L30 -432 L8 -330" fill="none" stroke="${INK}" stroke-width="6"/>`;
 if(p.hair==='nabil')s+=`<path d="M-34 -436 L-6 -400 L0 -430 L6 -400 L34 -436" fill="#fff" ${SW} stroke-width="5"/><path d="M-90 -300 H90 M-92 -260 H92" stroke="${p.shirt2}" stroke-width="8" opacity=".6"/>`;
 return s;
};

/* ---- extra icons ---- */
ICON.motor=(c=INK)=>`<circle cx="-30" cy="22" r="18" fill="#555" stroke="${c}" stroke-width="6"/><circle cx="34" cy="22" r="18" fill="#555" stroke="${c}" stroke-width="6"/><path d="M-30 22 L-6 -6 H22 L34 22 M22 -6 L14 -28 H-4" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M-22 -8 Q-4 -26 18 -8 Z" fill="${C.mustard}" stroke="${c}" stroke-width="6"/>`;
ICON.debt=(c=INK)=>`<rect x="-46" y="-26" width="92" height="52" rx="8" fill="#9BC28A" stroke="${c}" stroke-width="6"/><circle r="14" fill="#cfe5c4" stroke="${c}" stroke-width="5"/><path d="M-40 -48 H24 M14 -58 L26 -48 L14 -38" fill="none" stroke="${C.tomato}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
ICON.plus=(c=INK)=>`<path d="M0 -20 V20 M-20 0 H20" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;

/* ---- seeded random ---- */
function rnd(i){const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)}

/* ---- locations ---- */
function scooter(x,y,s=1){return `<g transform="translate(${x} ${y}) scale(${s})"><circle cx="-120" cy="-40" r="44" fill="#333" ${SW}/><circle cx="-120" cy="-40" r="16" fill="#aaa"/><circle cx="130" cy="-40" r="44" fill="#333" ${SW}/><circle cx="130" cy="-40" r="16" fill="#aaa"/><path d="M-170 -60 Q-160 -150 -60 -150 L40 -150 L80 -80 L170 -80 Q170 -40 130 -40 L-120 -40 Q-170 -40 -170 -60 Z" fill="${C.mustard}" ${SW}/><path d="M80 -80 L120 -230 M95 -230 H150" stroke="${INK}" stroke-width="16" stroke-linecap="round"/><path d="M-80 -160 H30 Q40 -185 20 -190 H-70 Q-90 -185 -80 -160 Z" fill="#3a2a20" ${SW}/><circle cx="150" cy="-215" r="16" fill="#fff6c0" ${SW} stroke-width="5"/></g>`}
function bgStreet(t){
 let s=`<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#141b33"/><stop offset="1" stop-color="#34406b"/></linearGradient><radialGradient id="glow"><stop offset="0" stop-color="#ffe7a0" stop-opacity=".75"/><stop offset="1" stop-color="#ffe7a0" stop-opacity="0"/></radialGradient></defs>`;
 s+=`<rect width="1080" height="1920" fill="url(#sky)"/>`;
 for(let i=0;i<40;i++)s+=`<circle cx="${rnd(i)*1080}" cy="${rnd(i+99)*300}" r="${2+rnd(i+7)*3}" fill="#fff" opacity="${.4+.5*Math.abs(Math.sin(t*2+i))}"/>`;
 s+=`<circle cx="860" cy="150" r="60" fill="#fdf3d0"/><circle cx="885" cy="135" r="55" fill="#1d2542"/>`;
 s+=`<rect x="-20" y="320" width="1120" height="1200" fill="#7f6b5c" ${SW}/>`;
 for(let r=0;r<3;r++)for(let c=0;c<4;c++){const lit=rnd(r*4+c)>.45;s+=`<rect x="${70+c*260}" y="${380+r*150}" width="150" height="100" rx="8" fill="${lit?'#f6d27a':'#2c3350'}" ${SW} stroke-width="6"/><path d="M${145+c*260} ${380+r*150} V${480+r*150}" stroke="${INK}" stroke-width="5"/>`}
 s+=`<g transform="translate(540 830)"><rect x="-230" y="-55" width="460" height="110" rx="18" fill="${C.olive}" ${SW}/><text x="0" y="22" font-family="Dubai" font-weight="700" font-size="62" fill="${C.cream}" text-anchor="middle">دكّانة وداد</text></g>`;
 let aw='';for(let i=0;i<9;i++){aw+=`<path d="M${150+i*87} 900 h87 v70 q-43.5 34 -87 0 Z" fill="${i%2?C.cream:C.olive}" ${SW} stroke-width="5"/>`}s+=aw;
 s+=`<rect x="190" y="975" width="700" height="510" fill="#8a929c" ${SW}/>`;
 for(let y=1000;y<1480;y+=32)s+=`<path d="M190 ${y} H890" stroke="#6e7680" stroke-width="5"/>`;
 s+=`<g transform="translate(540 1170) rotate(-3)"><rect x="-150" y="-110" width="300" height="220" rx="6" fill="#fff" ${SW}/><text x="0" y="-38" font-family="Dubai" font-weight="700" font-size="44" fill="${C.tomato}" text-anchor="middle">إنذار بالإخلاء</text><path d="M-100 10 H100 M-100 45 H100 M-100 80 H40" stroke="#bbb" stroke-width="9" stroke-linecap="round"/><rect x="-160" y="-122" width="60" height="26" fill="#e8d9a8" opacity=".9" transform="rotate(-20 -130 -110)"/><rect x="100" y="-122" width="60" height="26" fill="#e8d9a8" opacity=".9" transform="rotate(20 130 -110)"/></g>`;
 s+=`<rect x="0" y="1480" width="1080" height="160" fill="#666a74" ${SW}/><rect x="0" y="1640" width="1080" height="300" fill="#3a3e48"/>`;
 for(let i=0;i<6;i++)s+=`<rect x="${i*200+20}" y="1780" width="110" height="16" rx="6" fill="#d8d0a0" opacity=".7"/>`;
 s+=`<rect x="985" y="560" width="22" height="1080" fill="#2b2f38" ${SW} stroke-width="5"/><path d="M996 570 Q996 520 930 520" stroke="#2b2f38" stroke-width="18" fill="none"/><ellipse cx="925" cy="540" rx="40" ry="20" fill="#ffe7a0" ${SW} stroke-width="5"/><ellipse cx="925" cy="900" rx="330" ry="420" fill="url(#glow)" opacity="${.85+.1*Math.sin(t*5)}"/>`;
 return s;
}
function bgRoof(t){
 let s=`<defs><linearGradient id="nsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1630"/><stop offset=".7" stop-color="#3a2f5e"/><stop offset="1" stop-color="#b8664a"/></linearGradient></defs><rect width="1080" height="1920" fill="url(#nsky)"/>`;
 for(let i=0;i<60;i++)s+=`<circle cx="${rnd(i+3)*1080}" cy="${rnd(i+50)*800}" r="${1.5+rnd(i+9)*3}" fill="#fff" opacity="${.3+.6*Math.abs(Math.sin(t*1.7+i))}"/>`;
 s+=`<circle cx="230" cy="260" r="70" fill="#fdf3d0" opacity=".95"/>`;
 let x=0,i=0;while(x<1080){const w=80+rnd(i)*120,h=200+rnd(i+20)*420;s+=`<rect x="${x}" y="${1250-h}" width="${w}" height="${h+20}" fill="#1c2238"/>`;for(let wy=1250-h+20;wy<1230;wy+=46)for(let wx=x+14;wx<x+w-20;wx+=34)if(rnd(wx*3+wy)>.62)s+=`<rect x="${wx}" y="${wy}" width="16" height="22" fill="#f6d27a" opacity=".85"/>`;x+=w+6;i++}
 s+=`<rect x="0" y="1300" width="1080" height="90" fill="#b5a796" ${SW}/><rect x="0" y="1390" width="1080" height="560" fill="#9c8f80"/>`;
 s+=`<g transform="translate(140 1300)"><rect x="-70" y="-200" width="140" height="200" rx="20" fill="#2a2a2a" ${SW}/><ellipse cx="0" cy="-200" rx="70" ry="20" fill="#3a3a3a" ${SW} stroke-width="5"/></g>`;
 s+=`<g transform="translate(950 1300)"><rect x="-60" y="-170" width="120" height="170" rx="18" fill="#dfe6ee" ${SW}/><ellipse cx="0" cy="-170" rx="60" ry="18" fill="#c4ced8" ${SW} stroke-width="5"/></g>`;
 s+=`<path d="M0 520 Q540 660 1080 500" stroke="#333" stroke-width="4" fill="none"/>`;
 for(let k=0;k<12;k++){const u=k/11,bx=u*1080,by=(1-u)*(1-u)*520+2*(1-u)*u*660+u*u*500;const col=['#ffd166','#ef476f','#06d6a0','#f6d27a'][k%4];s+=`<circle cx="${bx}" cy="${by+14}" r="14" fill="${col}" opacity="${.75+.25*Math.sin(t*4+k)}"/><circle cx="${bx}" cy="${by+14}" r="34" fill="${col}" opacity=".18"/>`}
 return s;
}
function bgLiving(t,dim){
 let s=`<rect width="1080" height="1920" fill="#E9D3BC"/>`;
 for(let y=60;y<1300;y+=90)for(let x=(y/90%2)*45;x<1080;x+=90)s+=`<circle cx="${x}" cy="${y}" r="8" fill="#d8bfa3"/>`;
 s+=`<g transform="translate(820 640)"><rect x="-150" y="-200" width="300" height="400" fill="#1d2a4a" ${SW}/><path d="M-150 0 H150 M0 -200 V200" stroke="${INK}" stroke-width="7"/><circle cx="70" cy="-120" r="30" fill="#fdf3d0"/><path d="M-185 -230 Q-120 0 -175 230 L-120 230 Q-80 0 -120 -230 Z M185 -230 Q120 0 175 230 L120 230 Q80 0 120 -230 Z" fill="#8E3B46" ${SW} stroke-width="6"/></g>`;
 s+=`<g transform="translate(260 600)"><rect x="-110" y="-130" width="220" height="260" rx="10" fill="#c89a5a" ${SW}/><rect x="-80" y="-100" width="160" height="200" fill="#f3e6cf" ${SW} stroke-width="5"/><circle cx="0" cy="-20" r="45" fill="#7C9A5C" ${SW} stroke-width="5"/><circle cx="0" cy="-12" r="30" fill="#EDBE98"/><path d="M-50 90 Q0 30 50 90 Z" fill="#5E7F4E"/></g>`;
 s+=`<rect x="0" y="1480" width="1080" height="440" fill="#a77c55"/><ellipse cx="540" cy="1700" rx="520" ry="150" fill="#8E3B46" opacity=".55"/><path d="M0 1480 H1080" stroke="${INK}" stroke-width="7"/>`;
 s+=`<g transform="translate(540 1330)"><rect x="-470" y="-240" width="940" height="240" rx="50" fill="#8E3B46" ${SW}/><rect x="-500" y="-60" width="1000" height="150" rx="40" fill="#A4495A" ${SW}/><rect x="-480" y="80" width="40" height="70" fill="#4a2a20"/><rect x="440" y="80" width="40" height="70" fill="#4a2a20"/></g>`;
 if(dim)s+=`<rect width="1080" height="1920" fill="#1c2240" opacity=".35"/>`;
 return s;
}

/* ---- camera ---- */
function camT(sc,lt){
 const c=sc.cam||{from:[540,1000,1],to:[540,1000,1.035]};
 const k=ease(lt/(c.dur||sc.dur));const lerp=(a,b)=>a+(b-a)*k;
 const z=Math.max(1,lerp(c.from[2],c.to[2]));let cx=lerp(c.from[0],c.to[0]),cy=lerp(c.from[1],c.to[1]);const hw=540/z,hh=960/z;cx=Math.min(1080-hw,Math.max(hw,cx));cy=Math.min(1920-hh,Math.max(hh,cy));
 return `translate(540 960) scale(${z}) translate(${-cx} ${-cy})`;
}

/* ---- scene art v2 ---- */
function sceneArt2(sc,lt){
 let s='';
 const bg=sc.bg;
 if(bg==='street')s+=bgStreet(lt);
 else if(bg==='roof')s+=bgRoof(lt);
 else if(bg==='living')s+=bgLiving(lt,false);
 else if(bg==='livingDim')s+=bgLiving(lt,true);
 else s+=bgShop(lt);
 if(sc.scooter)s+=scooter(sc.scooter[0],sc.scooter[1],sc.scooter[2]||1);
 for(const o of sc.chars||[])s+=person(o,lt+(o.x||0)/500);
 if(bg==='drama')s+=`<rect width="1080" height="1920" fill="${C.tomato}" opacity=".14"/>`+vignette('#5a0f05',0.5);
 if(bg==='street'||bg==='roof')s+=vignette('#05081a',0.55);
 if(sc.flash&&lt<0.25)s+=`<rect width="1080" height="1920" fill="#fff" opacity="${1-lt/0.25}"/>`;
 return s;
}

function header2(ep){
 return header(ep);
}
function locTag(text,lt){
 if(!text||lt>2.6)return '';const a=lt<2.1?ease(lt/0.3):1-ease((lt-2.1)/0.5);
 return `<div class="abs" style="top:150px;left:60px;height:84px;display:flex;align-items:center;gap:12px;padding:0 28px;background:rgba(20,22,40,.82);color:#fff;border:6px solid ${INK};border-radius:42px;font-weight:700;font-size:36px;opacity:${a};transform:translateX(${(1-a)*-40}px)">${text}</div>`;
}
function bigChip(html,lt,at){
 if(lt<at)return '';const k=pop((lt-at)/0.35);
 return `<div class="abs" style="top:1080px;left:0;right:0;display:flex;justify-content:center"><div style="transform:scale(${k}) rotate(-4deg);background:${C.cream};border:9px solid ${INK};border-radius:46px;padding:10px 46px 18px;font-weight:700;font-size:84px;display:flex;align-items:center;gap:20px;box-shadow:0 14px 0 rgba(0,0,0,.25)">${html}</div></div>`;
}

function renderEpisode(ep,t){
 let acc=0,idx=0;for(;idx<ep.scenes.length;idx++){if(t<acc+ep.scenes[idx].dur)break;acc+=ep.scenes[idx].dur}
 if(idx>=ep.scenes.length){idx=ep.scenes.length-1;acc-=ep.scenes[idx].dur}
 const sc=ep.scenes[idx],lt=t-acc;
 let art='',ui='';
 if(sc.type==='choices'){
  art=bgRoof(lt)+`<rect width="1080" height="1920" fill="${C.olive}" opacity=".86"/>`;
  const k=pop(lt/0.35);
  ui+=header(ep);
  ui+=`<div class="card" style="top:400px;left:50px;right:50px;padding:34px 34px 40px;transform:scale(${k});transform-origin:50% 0">
   <div style="display:flex;align-items:center;gap:16px;justify-content:center;font-weight:700;font-size:58px;line-height:1.2;margin-bottom:14px;text-align:center">${iconSvg('vote',76,1)}<span>${sc.q}</span></div>
   ${sc.opts.map((o,i)=>{const on=lt>=sc.at[i];const a=pop((lt-sc.at[i])/0.3);return `<div style="display:flex;align-items:center;gap:22px;background:#fff;border:6px solid ${INK};border-radius:32px;padding:16px 22px;margin-top:20px;opacity:${on?1:0};transform:scale(${on?a:0.6})">
     <div style="flex:none;width:90px;height:90px;border-radius:50%;background:${C.mustard};border:6px solid ${INK};display:flex;align-items:center;justify-content:center;font-weight:700;font-size:54px">${i+1}</div>
     <div style="flex:1"><div style="font-weight:700;font-size:46px;line-height:1.25">${o[1]}</div><div style="font-weight:700;font-size:34px;color:${C.tomato};margin-top:4px">${o[2]}</div></div>
     <div style="flex:none">${iconSvg(o[0],110,1)}</div></div>`}).join('')}
   <div style="margin-top:26px;height:100px;border-radius:50px;background:${C.tomato};border:6px solid ${INK};color:${C.cream};display:flex;align-items:center;justify-content:center;gap:14px;font-weight:700;font-size:46px;opacity:${ease((lt-sc.cta)/0.4)}">اكتبوا رقم الخيار بالكومنتات ${iconSvg('arrowDown',56,1,C.cream)}</div>
  </div>`;
 } else if(sc.type==='lesson'){
  art=`<rect width="1080" height="1920" fill="${C.olive}"/>`+burst(lt*0.5,540,820,C.olive2);
  art+=person({who:'sitti',x:280,y:2010,scale:1.2,expr:'happy',armR:'wave'},lt);
  art+=person({who:'zyad',x:800,y:2010,scale:1.2,expr:'excited',armL:'up',flip:true},lt+1);
  const k=pop(lt/0.35);
  ui+=header(ep);
  ui+=`<div class="card" style="top:430px;left:70px;right:70px;padding:44px 50px 54px;text-align:center;transform:scale(${k});transform-origin:50% 0">
    <div style="display:flex;align-items:center;justify-content:center;gap:16px;font-weight:700;font-size:62px;color:${C.olive}">${iconSvg('bulb',100,1)}درس اليوم</div>
    <div style="font-weight:700;font-size:62px;line-height:1.38;margin-top:20px">${sc.text}</div></div>`;
 } else if(sc.type==='phone'){
  art=`<rect width="1080" height="1920" fill="#0d1120"/>`;
  const shake=lt>sc.shock&&lt<sc.shock+0.5?Math.sin(lt*70)*8:0;
  art+=`<g transform="translate(${shake} 0)">`+person({who:'zyad',x:540,y:1720,scale:1.9,expr:lt>sc.shock?'surprised':'worried',fx:lt>sc.shock?'sweat':''},lt)+`</g>`;
  art+=`<rect width="1080" height="1920" fill="#1b3a7a" opacity=".22"/>`;
  art+=`<defs><radialGradient id="pglow"><stop offset="0" stop-color="#9fd0ff" stop-opacity=".55"/><stop offset="1" stop-color="#9fd0ff" stop-opacity="0"/></radialGradient></defs><ellipse cx="540" cy="1250" rx="560" ry="520" fill="url(#pglow)"/>`;
  art+=`<g transform="translate(0 ${(1-ease(lt/0.6))*500})"><rect x="230" y="1040" width="620" height="1000" rx="70" fill="#15161c" ${SW}/><rect x="262" y="1080" width="556" height="960" rx="44" fill="#f1ece4"/><rect x="262" y="1080" width="556" height="120" rx="44" fill="${C.olive}"/><circle cx="740" cy="1140" r="34" fill="#cfd6dd" ${SW} stroke-width="5"/><text x="740" y="1153" font-family="Dubai" font-weight="700" font-size="40" text-anchor="middle" fill="${INK}">؟</text><text x="690" y="1152" font-family="Dubai" font-weight="700" font-size="38" text-anchor="start" fill="${C.cream}">رقم غير معروف</text></g>`;
  const n=Math.floor(sc.msg.length*Math.max(0,Math.min(1,(lt-sc.typeAt)/sc.typeDur)));
  const typing=lt>0.6&&lt<sc.typeAt;
  ui+=`<div class="abs" style="top:${1230+(1-ease(lt/0.6))*500}px;left:290px;width:470px">${typing?`<div style="display:inline-block;background:#fff;border:5px solid ${INK};border-radius:30px;padding:10px 26px;font-size:50px;font-weight:700">${'•'.repeat(1+Math.floor(lt*4)%3)}</div>`:''}${n>0?`<div style="background:#fff;border:5px solid ${INK};border-radius:30px 30px 30px 8px;padding:18px 26px;font-weight:700;font-size:40px;line-height:1.38">${sc.msg.slice(0,n)}</div>`:''}</div>`;
  ui+=header(ep);
  if(lt>sc.endAt){const a=ease((lt-sc.endAt)/0.5),k=pop((lt-sc.endAt)/0.4),b=1+0.06*Math.sin(lt*7);
   ui+=`<div class="abs" style="inset:0;background:rgba(10,12,25,${0.55*a})"></div>
   <div class="abs" style="top:420px;left:60px;right:60px;text-align:center;transform:scale(${k})"><div style="display:inline-block;background:${C.tomato};color:${C.cream};border:9px solid ${INK};border-radius:50px;padding:10px 50px 22px;font-weight:700;font-size:96px;transform:rotate(-3deg)">${sc.endQ}</div>
   <div style="margin-top:26px;font-weight:700;font-size:54px;color:#fff">${sc.endSub}</div></div>
   <div class="abs" style="top:780px;left:0;right:0;display:flex;justify-content:center;opacity:${ease((lt-sc.endAt-0.6)/0.4)}"><div style="transform:scale(${b});background:${C.mustard};border:8px solid ${INK};border-radius:60px;padding:10px 54px 18px;font-weight:700;font-size:60px;display:flex;align-items:center;gap:16px">${iconSvg('plus',60,1.2)}تابعوا الصفحة</div></div>
   <div class="abs" style="top:930px;left:80px;right:80px;text-align:center;font-weight:700;font-size:44px;color:${C.cream};opacity:${ease((lt-sc.endAt-1.1)/0.4)}">وما تنسوا تصوّتوا: 1 أو 2 أو 3</div>`;}
 } else {
  art=sceneArt2(sc,lt);
  ui+=header(ep);
  ui+=locTag(sc.loc,lt);
  if(sc.line){const L=sc.line;ui+=bubble(L.text,L.who,lt-L.at,L.tailX,{narr:L.narr,top:430})}
  if(sc.chip)ui+=bigChip(sc.chip,lt,sc.chipAt);
 }
 if(t<2.0){const a=t<1.55?1:1-ease((t-1.55)/0.45);const k=pop(t/0.35);
  ui+=`<div class="abs" style="top:560px;left:0;right:0;display:flex;justify-content:center;opacity:${a}"><div style="transform:scale(${k}) rotate(-3deg);background:${C.mustard};border:9px solid ${INK};border-radius:50px;padding:20px 70px 34px;text-align:center;box-shadow:0 16px 0 rgba(0,0,0,.3)"><div style="font-weight:700;font-size:48px">الحلقة ${ep.num}</div><div style="font-weight:700;font-size:150px;line-height:1">${ep.title}</div></div></div>`}
 const cam=(sc.type?`translate(0 0)`:camT(sc,lt));
 document.getElementById('art').innerHTML=`<g transform="${cam}">${art}</g>`;
 document.getElementById('ui').innerHTML=ui;
}

/* ===== EPISODE 1 v2 ===== */
const coinTxt=(v)=>`${iconSvg('coin',90,1.6)}<span>بالجيبة: <span dir="ltr">${v}$</span></span>`;
Object.assign(EP1,{num:1,title:'الإنذار',days:60,money:0,goal:10000,scenes:[
 {dur:7,bg:'street',loc:'الحي · 11 بالليل',scooter:[230,1780,0.9],chars:[{who:'zyad',x:880,y:1800,scale:1.3,expr:'surprised',armR:'point',talking:true,fx:'sweat',flip:true}],line:{who:'zyad',text:'شو هيدا؟! «إنذار بالإخلاء»؟!',tailX:820,at:1.9},cam:{from:[540,1100,1.0],to:[640,1150,1.12]}},
 {dur:8,bg:'drama',loc:'الدكّانة · تاني يوم',flash:true,chars:[{who:'sitti',x:200,scale:1.2,expr:'worried'},{who:'hajj',x:540,scale:1.2,expr:'angry',armR:'paper',prop:'paper',talking:true,fx:'anger'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true,armL:'hips'}],line:{who:'hajj',text:'عشرة آلاف دولار يا ستّ وداد. معك ستّين يوم… وإلا بتمضي، وبيصير المحل لمستر رامي.',tailX:520,at:0.4}},
 {dur:5.5,bg:'drama',chars:[{who:'sitti',x:200,scale:1.2,expr:'worried'},{who:'hajj',x:540,scale:1.2,expr:'angry',armR:'paper',prop:'paper'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true,armL:'hips',talking:true}],line:{who:'rami',text:'بدنا نعمل هون موقف سيارات. الدكاكين؟ صارت موضة قديمة.',tailX:860,at:0.3},cam:{from:[760,1050,1.25],to:[820,1000,1.42]}},
 {dur:6.5,bg:'drama',chars:[{who:'sitti',x:200,scale:1.2,expr:'angry',talking:true,armR:'point'},{who:'hajj',x:540,scale:1.2,expr:'surprised',armR:'paper',prop:'paper'},{who:'rami',x:880,scale:1.2,expr:'smug',flip:true}],line:{who:'sitti',text:'هالدكّانة فتحها جدّك بإيديه… وما بتسكّر وأنا عايشة!',tailX:220,at:0.3},cam:{from:[300,1000,1.3],to:[250,960,1.5]}},
 {dur:9,bg:'roof',loc:'السطح · نفس الليلة',chars:[{who:'zyad',x:540,expr:'sad',armL:'down',armR:'chin'}],line:{who:'zyad',narr:true,text:'أنا زياد. من جمعة خسرت شغلي، وكل اللي معي 150 دولار… بس ما رح خلّي حدا ياخد دكّانة ستّي.',tailX:540,at:0.4},chip:coinTxt(150),chipAt:5.6,cam:{from:[540,1150,1.15],to:[540,1050,1.0]}},
 {dur:7,bg:'living',loc:'بيت عمّو نبيل',chars:[{who:'zyad',x:280,expr:'worried'},{who:'nabil',x:780,expr:'angry',flip:true,armR:'point',talking:true}],line:{who:'nabil',text:'يا زياد فيق! إمّي لازم تمضي وتجي تسكن عندي. زمن الدكاكين خلص!',tailX:760,at:0.3}},
 {dur:8,bg:'livingDim',loc:'بعد ساعة',chars:[{who:'zyad',x:300,expr:'worried',armR:'chin'},{who:'reem',x:770,expr:'worried',flip:true,armL:'laptop',armR:'laptop',talking:true}],line:{who:'reem',text:'بابا ما بيعرف إنّي معك. بس بـ150 دولار ما بتعمل شي… بدّك رأس مال: صور، علب، توصيل، إعلانات.',tailX:760,at:0.3},cam:{from:[540,1050,1.05],to:[640,1000,1.15]}},
 {dur:14,type:'choices',q:'من وين بدّو يجيب زياد رأس المال؟',opts:[['motor','يبيع موتورو بـ900$','بس بيخسر وسيلة التوصيل'],['debt','يستدين 1,000$ من عمّو نبيل','بس إذا فشل، ستّو بتمضي ع البيع'],['jar','يبلّش بالـ150$ ومونة ستّي الموجودة','بطيء، وما في مجال لأي غلطة']],at:[2.0,5.4,8.8],cta:12.0},
 {dur:7,type:'lesson',text:'كل رأس مال إلو ثمن. قبل ما تبلّش، اعرف شو بتخسر إذا فشلت.'},
 {dur:10,type:'phone',msg:'بعرف إنّك محتاج مصاري. ساعدني تقنع ستّك تمضي… وإلك 3,000$ كاش.',typeAt:1.4,typeDur:2.6,shock:4.3,endAt:5.6,endQ:'مين بعت الرسالة؟',endSub:'الحلقة 2 بكرا'},
]});
