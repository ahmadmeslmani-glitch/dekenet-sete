/* ===== v5: captions + cuts timed to the real narrator track ===== */
const _karaoke=karaoke,_cueTime=cueTime;
let __sc=null;
karaoke=function(narr,lt,ns,ne,top=470){
 const sc=__sc;if(!sc||!sc.segs)return _karaoke(narr,lt,ns,ne,top);
 let html='',k=1;
 for(let si=0;si<sc.segs.length;si++){const [a,b,txt]=sc.segs[si];const nextA=si+1<sc.segs.length?sc.segs[si+1][0]:sc.dur;
  if(lt<a)break;
  const gs=groups(txt);const tot=gs.reduce((x,y)=>x+y.wgt,0);let acc=a;
  for(let i=0;i<gs.length;i++){const d=(b-a)*gs[i].wgt/tot;if(lt>=acc){html=gs[i].g.map(x=>`<span style="color:${x.em?C.mustard:'#fff'}">${x.w}</span>`).join(' ');k=pop((lt-acc)/0.18)}acc+=d}
  if(lt>=b+0.35&&lt<nextA)html='';
 }
 if(!html)return '';
 return `<div class="abs" style="top:${top}px;left:40px;right:40px;text-align:center;transform:scale(${k});transform-origin:50% 50%"><span style="font-weight:700;font-size:84px;line-height:1.25;-webkit-text-stroke:16px #16110c;paint-order:stroke fill;filter:drop-shadow(0 8px 0 rgba(0,0,0,.35))">${html}</span></div>`;
};
cueTime=function(narr,word,ns,ne){
 const sc=__sc;if(sc&&sc.cues&&sc.cues[word]!==undefined)return sc.cues[word];
 if(sc&&sc.segs){for(const s of sc.segs)if(s[2].includes(word))return s[0]}
 return _cueTime(narr,word,ns,ne);
};
const _render4=renderEpisode;
renderEpisode=function(ep,t){
 let acc=0,idx=0;for(;idx<ep.scenes.length;idx++){if(t<acc+ep.scenes[idx].dur)break;acc+=ep.scenes[idx].dur}
 if(idx>=ep.scenes.length)idx=ep.scenes.length-1;
 __sc=ep.scenes[idx];
 // timer scene cue relies on __sc of the timer scene when later scenes render: handled by idx compare
 return _render4(ep,t);
};

/* ===== EPISODE 1 v5, timings from the Fadi narration (83.96s) ===== */
EP1.timerScene=1;EP1.timerCue='60';
const S0=EP1.scenes;
const by=i=>Object.assign({},S0[i]);
const v5=[
 Object.assign(by(0),{dur:10.26,shots:[[0,540,1050,1.0],[2.4,860,1080,2.0],[6.6,540,1170,2.3]],
  segs:[[0.0,2.01,'زياد عمرو 23 سنة،'],[2.49,4.96,'خسر شغلو ومعو بس *150 دولار*…'],[5.49,6.31,'وبليلة وحدة،'],[6.70,8.52,'لقى ورقة على باب دكّانة ستّو:'],[8.95,9.97,'*«إنذار بالإخلاء»*.']]}),
 Object.assign(by(1),{dur:9.24,shots:[[0,540,1000,1.0],[3.7,540,1060,1.9],[6.5,200,1110,1.9]],
  segs:[[0.29,3.43,'صاحب الملك، الحاج سليم، عطى ستّي وداد مهلة:'],[3.83,6.10,'*60 يوم* لتدفع *10,000 دولار*…'],[6.55,6.98,'وإلا'],[7.31,8.99,'الدكّانة بتنباع لمستر رامي.']]}),
 Object.assign(by(2),{dur:2.18,segs:[[0.26,1.98,'ومستر رامي ما بدّو الدكّانة…']]}),
 Object.assign(by(3),{dur:2.93,segs:[[0.21,2.69,'بدّو يهدّها ويعمل محلّها *موقف سيارات*.']]}),
 Object.assign(by(4),{dur:5.39,shots:[[0,220,1100,1.9],[2.3,700,1050,1.5]],
  segs:[[0.24,1.97,'بس ستّي وداد *رفضت تمضي*.'],[2.39,5.11,'هالدكّانة فتحها جوزها بإيديه من *أربعين سنة*.']]}),
 Object.assign(by(5),{dur:8.05,shots:[[0,540,1000,1.0],[2.9,540,1060,2.0],[5.3,540,1100,1.15]],
  segs:[[0.28,2.48,'بالليل، طلع زياد عالسطح وقرّر:'],[2.98,4.79,'رح يخلّص الدكّانة *بالبيع أونلاين*.'],[5.32,5.83,'بس كيف…'],[6.21,7.84,'ومعو *150 دولار* بس؟']]}),
 Object.assign(by(6),{dur:5.62,shots:[[0,540,1050,1.0],[2.55,780,1080,1.9]],
  segs:[[0.21,2.12,'والمشكلة الأكبر كانت *جوّا العيلة*:'],[2.62,5.42,'عمّو نبيل بدّو إمّو *تمضي*، وتجي تسكن عندو.']]}),
 Object.assign(by(7),{dur:6.37,shots:[[0,540,1050,1.0],[1.7,770,1090,1.9],[3.9,300,1100,1.9]],
  segs:[[0.21,1.27,'إلّا بنت عمّو ريم…'],[1.72,3.46,'قرّرت تساعدو *بالسرّ* من بيّها.'],[3.91,4.95,'وأوّل شي قالتلو:'],[5.32,6.11,'بدّك *رأس مال*.']]}),
 Object.assign(by(8),{dur:6.71,typeAt:1.6,typeDur:2.0,shock:4.27,
  segs:[[0.26,1.21,'وبنصّ الليل،'],[1.54,3.65,'وصلت لزياد *رسالة من رقم غريب*…'],[4.27,5.01,'ومين بعتها؟'],[5.48,6.37,'لسّا *ما حدا بيعرف*.']]}),
 Object.assign(by(9),{dur:6.58}),
 Object.assign(by(10),{dur:23.67,narrEnd:20.6,cues:{'واحد':1.80,'تنين':6.57,'تلاتة':11.82,'اكتبوا':16.85}}),
];
EP1.scenes=v5;
EP1.scenes.splice(9,1);
