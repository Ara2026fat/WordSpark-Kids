/* Spark Studio — sound-first lesson for all 26 letters (sets: satp, inmd, gock, eurh, bflj, vwxyzq). Visual guidance so a child can follow without understanding the voice. */
(function(){
'use strict';
const CSS="#phStudio{position:fixed;inset:0;z-index:260;background:#141138;color:#fff;font-family:'Baloo 2','Nunito',system-ui,sans-serif;display:none;overflow:hidden}\n#phStudio.show{display:block}\n#phStudio *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}\n:where(#phStudio button){padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}\n#phStudio svg{display:block}\n#phStudio .ph-app{height:100%;max-width:430px;margin:auto;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px calc(env(safe-area-inset-bottom,0px) + 8px)}\n#phStudio #top{display:flex;align-items:center;gap:8px;height:48px;flex:none}\n#phStudio #home{width:44px;height:44px;border-radius:50%;background:#fff;color:#2c2a7a;display:grid;place-items:center;flex:none}\n#phStudio #path{flex:1;display:flex;justify-content:space-between;align-items:center;direction:rtl}\n#phStudio #path i{width:34px;height:34px;border-radius:50%;background:#2b2760;color:#8f8ac4;display:grid;place-items:center;position:relative}\n#phStudio #path i svg{width:21px;height:21px}\n#phStudio #path i.done{background:#45e6d8;color:#141138}\n#phStudio #path i.on{background:#fff;color:#2c2a7a;box-shadow:0 0 0 4px #8b7cf6}\n#phStudio #stage{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,3vh,24px);position:relative}\n#phStudio #bot{flex:none;height:72px;display:flex;align-items:center;justify-content:space-between;direction:rtl}\n#phStudio #help{width:68px;height:68px;border-radius:50%;background:#8b7cf6;display:grid;place-items:center;box-shadow:0 5px 0 #5a4fc4}\n#phStudio #say{flex:1;text-align:center;font-weight:800;font-size:18px;padding:0 8px;color:#d9d6ff}\n#phStudio #dots{display:flex;gap:14px}\n#phStudio #dots b{width:26px;height:26px;border-radius:50%;border:4px solid #6a63b8}\n#phStudio #dots b.f{background:#45e6d8;border-color:#45e6d8}\n#phStudio .big{width:min(52vw,32vh,210px);aspect-ratio:1;border-radius:50%;background:#45e6d8;color:#141138;display:grid;place-items:center;box-shadow:0 9px 0 #1f9c93;position:relative;flex:none}\n#phStudio .big svg{width:52%;height:52%}\n#phStudio .big:active{transform:translateY(5px);box-shadow:0 4px 0 #1f9c93}\n#phStudio .letter{font-size:clamp(70px,17vh,130px);line-height:.95;font-weight:800;direction:ltr;font-family:'Baloo 2','Nunito',system-ui,sans-serif}\n#phStudio .round{width:76px;height:76px;border-radius:50%;background:#fff;color:#2c2a7a;display:grid;place-items:center;box-shadow:0 6px 0 #9d99cc;flex:none}\n#phStudio .round.go{background:#45e6d8;color:#141138;width:96px;height:96px;box-shadow:0 7px 0 #1f9c93}\n#phStudio .row{display:flex;gap:22px;align-items:center;justify-content:center;direction:rtl}\n#phStudio .hidden{visibility:hidden;pointer-events:none}\n#phStudio #door{width:min(62vw,42vh,250px);position:relative}\n#phStudio #door svg{width:100%;height:auto}\n#phStudio #cards{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(100%,56vh,370px)}\n#phStudio .card{aspect-ratio:1;background:#fff;border-radius:28px;display:grid;place-items:center;box-shadow:0 7px 0 #9d99cc;position:relative;border:6px solid #fff}\n#phStudio .card:first-child{grid-column:1/3;width:calc(50% - 7px);justify-self:center}\n#phStudio .card img{width:82%;height:82%;object-fit:contain;pointer-events:none}\n#phStudio .card.dim{opacity:.28;filter:grayscale(1);box-shadow:none}\n#phStudio .card.right{border-color:#2fd68a;background:#e5fff2}\n#phStudio .card.hint{border-color:#8b7cf6;box-shadow:0 0 0 6px #8b7cf6}\n#phStudio .card .tag{position:absolute;bottom:2px;left:10px;color:#2c2a7a;font-size:38px;font-weight:800;line-height:1}\n#phStudio #ring{padding:12px;border-radius:50%;background:#2b2760;flex:none;--p:0}\n#phStudio #ring.on{background:conic-gradient(#ff6fae calc(var(--p)*1%),#2b2760 0)}\n#phStudio #ring .big{width:min(48vw,28vh,190px)}\n#phStudio #ring.on .big{background:#ff6fae;box-shadow:0 9px 0 #b33c74}\n#phStudio .mouth{width:min(36vw,17vh,132px)}\n#phStudio .mouth svg{width:100%;height:auto}\n#phStudio .who{width:min(41vw,27vh,160px);aspect-ratio:1;border-radius:32px;background:#fff;color:#2c2a7a;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;box-shadow:0 7px 0 #9d99cc;border:6px solid #fff}\n#phStudio .who svg{width:56%;height:56%}\n#phStudio .who.playing{border-color:#8b7cf6;background:#efecff}\n#phStudio .who.heard{border-color:#2fd68a}\n#phStudio #pad{width:min(100%,58vh,360px);aspect-ratio:1;background:#fff;border-radius:32px;touch-action:none}\n#phStudio #tiles{display:flex;gap:10px;direction:ltr}\n#phStudio .tile{width:min(26vw,15vh,104px);aspect-ratio:1;border-radius:24px;background:#fff;color:#2c2a7a;font-size:clamp(46px,9vh,68px);font-weight:800;display:grid;place-items:center;box-shadow:0 6px 0 #9d99cc;border:5px solid #fff}\n#phStudio .tile.lit{background:#45e6d8;border-color:#45e6d8}\n#phStudio #track{width:min(92%,348px);height:72px;border-radius:40px;background:#2b2760;position:relative;direction:ltr;touch-action:none;flex:none}\n#phStudio #fill{position:absolute;left:0;top:0;bottom:0;border-radius:40px;background:#1f9c93;width:72px}\n#phStudio #knob{position:absolute;left:4px;top:4px;width:64px;height:64px;border-radius:50%;background:#fff;color:#2c2a7a;display:grid;place-items:center}\n#phStudio #pic{height:min(26vh,160px);aspect-ratio:1;border-radius:32px;background:#2b2760;display:grid;place-items:center}\n#phStudio #pic.on{background:#cfe9ff}\n#phStudio #pic svg{width:80%;height:80%}\n#phStudio #gem{width:min(46vw,28vh,180px)}\n#phStudio #gem svg{width:100%;height:auto}\n#phStudio #shelf{display:flex;gap:8px;direction:ltr}\n#phStudio #shelf span{width:48px;height:56px;border-radius:14px;background:#2b2760;display:grid;place-items:center;font-weight:800;font-size:22px;color:#6a63b8}\n#phStudio #shelf span.got{background:#fff;color:#2c2a7a}\n#phStudio #shelf span svg{width:34px}\n#phStudio #hand{position:fixed;left:0;top:0;width:68px;height:76px;pointer-events:none;opacity:0;z-index:9;filter:drop-shadow(0 4px 4px rgba(0,0,0,.45))}\n#phStudio #tap{position:fixed;width:60px;height:60px;margin:-30px;border-radius:50%;border:5px solid #8b7cf6;pointer-events:none;opacity:0;z-index:8}\n@media (max-height:680px){#phStudio #bot{height:66px}#phStudio #help{width:60px;height:60px}}\n@media (prefers-reduced-motion:reduce){#phStudio *{transition:none!important}}";
const SHELL="<div class=\"ph-app\"><div id=\"top\"><button id=\"home\" aria-label=\"رجوع\"></button><div id=\"path\" aria-label=\"الخطوات\"></div></div>\n<main id=\"stage\"></main>\n<div id=\"bot\"><button id=\"help\" aria-label=\"أعد المساعدة\"></button><div id=\"say\" aria-live=\"polite\"></div><span style=\"width:60px\"></span></div></div>\n<div id=\"tap\"></div><svg id=\"hand\" viewBox=\"0 0 68 76\"><path d=\"M22 4c4 0 7 3 7 7v22l3-1c0-4 9-4 10 0 2-3 9-2 9 2 3-2 9-1 9 4v15c0 13-8 21-21 21-11 0-16-4-22-14L7 44c-3-6 4-11 8-6l1 2V11c0-4 2-7 6-7z\" fill=\"#fff\" stroke=\"#2c2a7a\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/></svg>";
const S=(p,x='')=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round" ${x}>${p}</svg>`;
const I={
 ear:S('<path d="M13 18a11 11 0 0 1 22 0c0 8-8 9-8 16a6 6 0 0 1-11 3"/><path d="M19 19a5 5 0 0 1 10 0"/>'),
 pic:S('<rect x="6" y="9" width="36" height="30" rx="6"/><circle cx="18" cy="19" r="3"/><path d="m10 35 11-10 7 6 5-4 8 7"/>'),
 mic:S('<rect x="17" y="6" width="14" height="24" rx="7"/><path d="M10 23a14 14 0 0 0 28 0M24 37v6"/>'),
 two:S('<path d="M6 19h6l8-7v24l-8-7H6zM27 18q5 6 0 12M34 13q10 11 0 22"/>'),
 pen:S('<path d="M9 39l3-10L31 10a5 5 0 0 1 7 7L19 36zM28 14l7 7"/>'),
 blocks:S('<rect x="4" y="17" width="11" height="14" rx="3"/><rect x="19" y="17" width="11" height="14" rx="3"/><rect x="34" y="17" width="11" height="14" rx="3"/>'),
 gem:S('<path d="M14 8h20l9 12-19 22L5 20zM5 20h38"/>'),
 speaker:S('<path d="M7 18h7l10-9v30l-10-9H7z" fill="currentColor"/><path d="M30 17q6 7 0 14M36 11q12 13 0 26"/>'),
 next:S('<path d="M30 10 14 24l16 14"/><path d="M16 24h22"/>'),
 back:S('<path d="m18 10 16 14-16 14"/>'),
 again:S('<path d="M38 24a14 14 0 1 1-5-11M34 5l0 9-9 0"/>'),
 me:S('<circle cx="24" cy="23" r="17"/><circle cx="18" cy="20" r="1.5"/><circle cx="30" cy="20" r="1.5"/><path d="M17 29q7 7 14 0"/>'),
 teacher:S('<path d="M9 42V23a15 15 0 0 1 30 0v19M9 42h30"/><circle cx="24" cy="23" r="8.5"/><path d="M16 42c1-5 4-7 8-7s7 2 8 7"/>'),
 slide:S('<path d="m16 12 14 12-14 12"/>')
};
const SUN=`<svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="26" fill="#ffe45c"/>${Array.from({length:10},(_,i)=>{const a=i*Math.PI/5+.3;return `<circle cx="${50+40*Math.cos(a)}" cy="${50+40*Math.sin(a)}" r="5" fill="#ffe45c"/>`}).join('')}<circle cx="42" cy="46" r="3" fill="#2c2a7a"/><circle cx="58" cy="46" r="3" fill="#2c2a7a"/><path d="M40 57q10 9 20 0" fill="none" stroke="#2c2a7a" stroke-width="3.5" stroke-linecap="round"/></svg>`;
const GEM=`<svg viewBox="0 0 100 112"><path d="M28 8h44l24 34-46 66L4 42z" fill="#45e6d8"/><path d="M28 8 4 42h30zM72 8l24 34H66z" fill="#2bbfd8"/><path d="M28 8h44L66 42H34z" fill="#c8fff8"/><path d="M34 42h32L50 108z" fill="#7af0e6"/></svg>`;
const MOUTH=`<svg viewBox="0 0 120 76"><path d="M6 34Q60-6 114 34 60 96 6 34z" fill="#e96a9a"/><path d="M20 34q40-18 80 0-40 40-80 0z" fill="#5b1e46"/><path d="M24 33q36-15 72 0v4H24zM30 42h60q-30 18-60 0z" fill="#fff"/><path d="M40 24v13M52 21v16M64 21v16M76 23v14" stroke="#c9c6e8" stroke-width="1.5"/></svg>`;

let root, stage, hand, ring, L, STEPS, PATH, done_=null, dead=true;
const $=s=>root.querySelector(s);
const art=n=>CARD_ART[n]||'art/app/'+n+'.webp';
let step=0, gen=0, timers=[], demo=null, lines=[], mine=null, ac=null, stream=null, rec=null;
const later=(f,ms)=>{const g=gen;timers.push(setTimeout(()=>g===gen&&f(),ms))};

/* ---------- sound (placeholder: the owner supplies real recordings) ---------- */
function audio(){try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}return ac}
const vol=()=>(window.STATE_VOL?window.STATE_VOL():1);
/* Recorded pure sounds win: drop audio/ph/<letter>.mp3 into the repo. Until then a synthetic stand-in plays. */
const recorded={};
function probe(c){if(c in recorded)return;const p=window.PH_AUDIO&&window.PH_AUDIO[c];recorded[c]=p?new Audio(p):null;fetch('audio/ph/'+c+'.mp3',{method:'HEAD'}).then(r=>{if(r.ok)recorded[c]=new Audio('audio/ph/'+c+'.mp3')}).catch(()=>{})}
function noise(sec,type,freq,gain,when=0){const c=audio();if(!c)return;const b=c.createBuffer(1,Math.ceil(c.sampleRate*sec),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
 const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime+when;s.buffer=b;f.type=type;f.frequency.value=freq;const v=gain*vol();
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+Math.min(.02,sec/4));g.gain.setValueAtTime(v,t+sec*.7);g.gain.linearRampToValueAtTime(0,t+sec);s.connect(f);f.connect(g);g.connect(c.destination);s.start(t)}
function hum(sec,freq){const c=audio();if(!c)return;const o=c.createOscillator(),f=c.createBiquadFilter(),g=c.createGain(),t=c.currentTime;o.type='sawtooth';o.frequency.value=200;f.type='lowpass';f.frequency.value=freq;f.Q.value=6;o.connect(f);f.connect(g);g.connect(c.destination);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.45*vol(),t+.06);g.gain.setValueAtTime(.45*vol(),t+sec-.12);g.gain.linearRampToValueAtTime(0,t+sec);o.start(t);o.stop(t+sec)}
function vowel(sec,formants=[750,1700]){const c=audio();if(!c)return;const o=c.createOscillator(),g=c.createGain(),t=c.currentTime;o.type='sawtooth';o.frequency.value=230;
 formants.forEach(fr=>{const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=fr;f.Q.value=9;o.connect(f);f.connect(g)});
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.55*vol(),t+.05);g.gain.setValueAtTime(.55*vol(),t+sec-.12);g.gain.linearRampToValueAtTime(0,t+sec);g.connect(c.destination);o.start(t);o.stop(t+sec)}
function play(ch){ch=ch.toLowerCase();const a=recorded[ch];if(a){a.volume=vol();a.currentTime=0;a.play().catch(()=>{});return}
 if(ch==='s')noise(1,'highpass',4500,.16);else if(ch==='a')vowel(.7);else if(ch==='t')noise(.07,'highpass',3200,.3);else if(ch==='p')noise(.08,'lowpass',900,.5);
 else if(ch==='i')vowel(.5,[420,2100]);else if(ch==='m')hum(.9,320);else if(ch==='n')hum(.9,650);else if(ch==='d')noise(.07,'bandpass',1500,.7);else speak(ch,'en-US')}
const hiss=()=>play(L.c);
function speak(t,lang='ar-SA'){if(!window.speechSynthesis)return;const u=new SpeechSynthesisUtterance(t);u.lang=lang;u.rate=lang==='ar-SA'?.95:.8;u.volume=vol();speechSynthesis.speak(u)}
function hush(){window.ArVoice&&ArVoice.stop();window.speechSynthesis&&speechSynthesis.cancel()}
/* a recorded line is followed when it ends; device TTS keeps the fixed delay */
function instruct(ar,withS){hush();const tts=()=>{speak(ar);if(withS)later(()=>hiss(),1500)};
 if(!(window.ArVoice&&ArVoice.play(ar,vol(),withS?()=>later(()=>hiss(),250):null,tts)))tts()}

/* ---------- ghost hand: shows the gesture, never takes it ---------- */
function stopHand(){hand.getAnimations().forEach(a=>a.cancel());ring.getAnimations().forEach(a=>a.cancel())}
const at=el=>{const r=el.getBoundingClientRect();return[r.left+r.width/2,r.top+r.height/2]};
const tr=(x,y,s=1)=>`translate(${x-21}px,${y-6}px) scale(${s})`;
function tapDemo(el){if(!el)return;stopHand();const[x,y]=at(el);
 hand.animate([{opacity:0,transform:tr(x+26,y+56)},{opacity:1,transform:tr(x,y+6),offset:.35},{opacity:1,transform:tr(x,y,.86),offset:.55},{opacity:1,transform:tr(x,y+6),offset:.72},{opacity:0,transform:tr(x+10,y+30)}],{duration:1500,iterations:2,easing:'ease-in-out'});
 ring.style.left=x+'px';ring.style.top=y+'px';
 ring.animate([{opacity:0,transform:'scale(.4)',offset:0},{opacity:0,transform:'scale(.4)',offset:.5},{opacity:1,transform:'scale(.8)',offset:.6},{opacity:0,transform:'scale(1.4)',offset:.85},{opacity:0,offset:1}],{duration:1500,iterations:2})}
function pathDemo(pts,ms){stopHand();hand.animate(pts.map(([x,y],i)=>({opacity:i&&i<pts.length-1?1:0,transform:tr(x,y)})),{duration:ms,iterations:2})}
/* idle ladder: 0.7s first demonstration, then 6s demo, then every 7s demo + voice */
let idleN=0, idleT=null;
function idle(first){clearTimeout(idleT);const g=gen;idleT=setTimeout(()=>{if(g!==gen||!demo)return;demo();if(idleN>0)lines.length&&instruct(...lines);idleN++;idle(7000)},first??6000)}
function arm(fn,first=700){demo=fn;idleN=0;idle(first)}
function busy(){demo=null;clearTimeout(idleT);stopHand()}
function touched(e){if(e.target.closest('#help'))return;stopHand();if(demo){idleN=0;idle()}}

/* ---------- frame ---------- */
function halt(){
 gen++;timers.forEach(clearTimeout);timers=[];busy();hush();
 if(rec){rec.onstop=null;try{rec.stop()}catch(e){}rec=null} if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
}
function go(name){
 if(dead)return;halt();const n=STEPS.indexOf(name);step=n;root.dataset.step=name;
 $('#path').innerHTML=PATH.map((k,i)=>`<i class="${i<n-1?'done':i===n-1?'on':''}" data-k="${k}">${I[k]}</i>`).join('');
 stage.innerHTML='';lines=[];({door,listen,find,record,compare,trace,blend,reward})[name]();
}
const put=h=>{stage.innerHTML=h};
function text(t,withS){$('#say').textContent=t;lines=[t,withS]}

function door(){
 put(`<div class="letter">${L.u}${L.c}</div><button id="door" aria-label="ادخل"><svg viewBox="0 0 200 240"><path d="M10 236V100a90 90 0 0 1 180 0v136z" fill="#8b7cf6"/><path d="M30 236V104a70 70 0 0 1 140 0v132z" fill="#2b2760"/><g transform="translate(58,82) scale(.84)">${GEM.replace(/<\/?svg[^>]*>/g,'')}</g><path d="M4 236h192" stroke="#45e6d8" stroke-width="8" stroke-linecap="round"/></svg></button>`);
 text('المس الباب');$('#door').onclick=()=>{audio();go('listen');};arm(()=>tapDemo($('#door')));
}
function listen(){
 let n=0,playing=false;
 put(`<div class="letter">${L.c}</div><button class="big" id="play" aria-label="اسمع">${I.ear}</button><div id="dots"><b></b><b></b><b></b></div>`);
 text('المس الأذن واسمع',true);instruct(...lines);
 $('#play').onclick=()=>{if(playing)return;playing=true;busy();hush();hiss();
  later(()=>{playing=false;$('#dots').children[n].classList.add('f');n++;if(n<3)arm(()=>tapDemo($('#play')),900);else later(()=>go('find'),700)},1200)};
 arm(()=>tapDemo($('#play')));
}
function find(){
 let wrong=0,done=false;
 put(`<button class="round" id="hear" aria-label="اسمع">${I.speaker}</button><div id="cards">${[L.word,...L.others].sort(()=>Math.random()-.5).map(w=>`<button class="card" data-w="${w}" aria-label="${w}"><img src="${art(w)}" alt=""></button>`).join('')}</div>`);
 text(L.ask||'أي صورة تبدأ بهذا الصوت؟',true);instruct(...lines);
 const right=()=>$('.card[data-w="'+L.word+'"]');
 $('#hear').onclick=()=>{hush();hiss()};
 root.querySelectorAll('.card').forEach(c=>c.onclick=()=>{if(done||c.classList.contains('dim'))return;hush();
  if(c.dataset.w===L.word){done=true;busy();c.classList.remove('hint');c.classList.add('right');c.insertAdjacentHTML('beforeend','<span class="tag">'+L.c+'</span>');hiss();later(()=>speak(L.word,'en-US'),900);later(()=>go('record'),2400);return}
  wrong++;speak(c.dataset.w,'en-US');later(()=>hiss(),900);c.classList.add('dim');
  if(wrong>=2){right().classList.add('hint');arm(()=>tapDemo(right()),1000)}
  else{right();arm(()=>tapDemo($('#hear')),1200)}
 });
 /* first showing points at the sound, not at the answer */
 arm(()=>tapDemo($('#hear')));
}
function record(){
 let on=false;
 put(`<div class="mouth">${MOUTH}</div><div class="letter">${L.c}</div><div id="ring"><button class="big" id="mic" aria-label="سجّل">${I.mic}</button></div>`);
 text('المس المايك وقل',true);instruct(...lines);
 const finish=()=>{later(()=>go('compare'),300)};
 $('#mic').onclick=async()=>{
  if(on){rec&&rec.state==='recording'&&rec.stop();return}
  on=true;busy();hush();mine=null;const g=gen;
  try{const s=await navigator.mediaDevices.getUserMedia({audio:true});if(g!==gen){s.getTracks().forEach(t=>t.stop());return}
   stream=s;const chunks=[];rec=new MediaRecorder(s);rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
   rec.onstop=()=>{if(chunks.length)mine=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));rec=null;s.getTracks().forEach(t=>t.stop());finish()};rec.start();
  }catch(e){ /* no mic: never a dead end; go on without a recording */
   if(g!==gen)return;text('المايك مغلق، نكمل');later(()=>go('trace'),1800);$('#ring').style.opacity=.35;return}
  $('#ring').classList.add('on');const t0=Date.now();
  (function tick(){if(g!==gen)return;const p=Math.min(100,(Date.now()-t0)/30);const r=$('#ring');if(!r)return;r.style.setProperty('--p',p);if(p<100)later(tick,60);else rec&&rec.state==='recording'&&rec.stop()})();
 };
 arm(()=>tapDemo($('#mic')));
}
function compare(){
 put(`<div class="letter">${L.c}</div><div class="row"><button class="who" id="model" aria-label="صوت المعلمة">${I.teacher}</button><button class="who" id="my" aria-label="صوتك">${I.me}</button></div>
 <div class="row"><button class="round go hidden" id="next" aria-label="التالي">${I.next}</button><button class="round hidden" id="redo" aria-label="سجّل من جديد">${I.again}</button></div>`);
 text('اسمع الصوت، ثم صوتك');instruct(...lines);
 const heard=new Set();let playing=false;
 const nextDemo=()=>!heard.has('model')?tapDemo($('#model')):!heard.has('my')?tapDemo($('#my')):tapDemo($('#next'));
 const play_=(id,fn)=>{if(playing)return;playing=true;busy();hush();const el=$('#'+id);el.classList.add('playing');
  let fin=false;const end=()=>{if(fin)return;fin=true;playing=false;el.classList.remove('playing');el.classList.add('heard');heard.add(id);
   if(heard.size===2){$('#next').classList.remove('hidden');$('#redo').classList.remove('hidden')}arm(nextDemo,500)};fn(end)};
 $('#model').onclick=()=>play_('model',end=>{hiss();later(end,1300)});
 $('#my').onclick=()=>play_('my',end=>{if(mine){const a=new Audio(mine);a.onended=end;a.onerror=end;a.play().catch(end);later(end,4000)}else later(end,800)});
 $('#next').onclick=()=>go('trace');$('#redo').onclick=()=>go('record');
 arm(nextDemo,1400);
}
function trace(){
 const S_=L.strokes, ds=(d,a)=>`<path d="${d}" fill="none" stroke-linecap="round" stroke-linejoin="round" ${a}/>`;
 put(`<svg id="pad" viewBox="0 0 300 300">${S_.map(d=>ds(d,'stroke="#e7e4fb" stroke-width="40"')).join('')}${S_.map((d,i)=>ds(d,`class="g" stroke="#8b7cf6" stroke-width="5" stroke-dasharray="1 15"`)+ds(d,`class="ink" stroke="#1fc7b8" stroke-width="30" opacity="0"`)).join('')}<circle id="start" r="21" fill="#2fd68a"/><path id="chev" d="m-6-10 12 10-12 10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></svg><div class="letter" style="font-size:44px">${L.c}</div>`);
 text('ضع إصبعك على الدائرة الخضراء');instruct(...lines);
 const svg=$('#pad'),guides=[...root.querySelectorAll('.g')],inks=[...root.querySelectorAll('.ink')];
 let k=0,pts,N,len,idx=0,down=false,fails=0,done=false,tol=34;
 function load(){const g=guides[k];len=g.getTotalLength();N=Math.max(10,Math.round(len/11));pts=Array.from({length:N+1},(_,i)=>g.getPointAtLength(len*i/N));idx=0;inks[k].style.strokeDasharray=len+' '+(len+10);draw()}
 const draw=()=>{inks[k].setAttribute('opacity',idx?1:0);inks[k].style.strokeDashoffset=len-len*idx/N;const p=pts[idx],q=pts[Math.min(N,idx+2)],o=pts[Math.max(0,idx-1)],a=Math.atan2(q.y-o.y,q.x-o.x)*180/Math.PI;
  $('#start').setAttribute('cx',p.x);$('#start').setAttribute('cy',p.y);$('#chev').setAttribute('transform',`translate(${p.x},${p.y}) rotate(${a})`)};
 load();
 const toXY=ev=>new DOMPoint(ev.clientX,ev.clientY).matrixTransform(svg.getScreenCTM().inverse());
 const near=(a,b,t)=>Math.hypot(a.x-b.x,a.y-b.y)<t;
 const move=ev=>{if(!down||done)return;const p=toXY(ev);for(let j=Math.min(N,idx+4);j>idx;j--)if(near(p,pts[j],tol)){idx=j;draw();break}
  if(idx>=N){inks[k].setAttribute('stroke','#2fd68a');if(k<S_.length-1){k++;down=false;load();arm(show,500);return}
   done=true;busy();$('#start').style.display=$('#chev').style.display='none';hiss();later(()=>go(L.blend?'blend':'reward'),1500)}};
 svg.onpointerdown=ev=>{if(done)return;if(near(toXY(ev),pts[idx],tol+12)){down=true;svg.setPointerCapture(ev.pointerId);if(len<20){idx=N;draw();move(ev)}}else{arm(show,0)}};
 svg.onpointermove=move;
 svg.onpointerup=svg.onpointercancel=()=>{if(!down||done)return;down=false;if(idx<N){fails++;if(fails>=2){tol=50}arm(show,1500)}};
 function show(){const m=svg.getScreenCTM(),P=p=>{const q=new DOMPoint(p.x,p.y).matrixTransform(m);return[q.x,q.y]},rest=pts.slice(idx);pathDemo([P(rest[0]),...rest.map(P),P(rest[rest.length-1])],2400)}
 arm(show);
}
function blend(){
 const W=L.blend.w.split('');let got=0,done=false,drag=false;
 put(`<div id="pic">${L.blend.pic.replace('<svg','<svg style="visibility:hidden"')}</div><div id="tiles">${W.map(c=>`<button class="tile">${c}</button>`).join('')}</div><div id="track"><div id="fill"></div><div id="knob">${I.slide}</div></div>`);
 text('اسحب الدائرة من تحت الحروف');instruct(...lines);
 const tr_=$('#track'),kn=$('#knob'),tiles=[...root.querySelectorAll('.tile')];
 const snd=i=>{hush();play(W[i])};
 const set=f=>{const w=tr_.clientWidth-72;kn.style.left=4+w*f+'px';$('#fill').style.width=72+w*f+'px'};
 const light=i=>{tiles[i].classList.add('lit');snd(i)};
 const win=()=>{if(done)return;done=true;busy();set(1);later(()=>{$('#pic').classList.add('on');$('#pic svg').style.visibility='';tiles.forEach(t=>t.classList.add('lit'));hush();speak(L.blend.w,'en-US')},900);later(()=>go('reward'),3200)};
 const reach=f=>{const n=f>=.94?3:f>=.5?2:f>=.08?1:0;while(got<n){light(got);got++}if(got===3)win()};
 const move=e=>{if(!drag||done)return;const r=tr_.getBoundingClientRect(),f=Math.max(0,Math.min(1,(e.clientX-r.left-36)/(r.width-72)));if(f>=[0,.08,.5,1][got]-.12){set(f);reach(f)}};
 tr_.onpointerdown=e=>{drag=true;tr_.setPointerCapture(e.pointerId);move(e)};tr_.onpointermove=move;
 tr_.onpointerup=tr_.onpointercancel=()=>{drag=false;if(!done)arm(show,2000)};
 /* tapping the letters in order also works (small hands that cannot drag yet) */
 tiles.forEach((t,i)=>t.onclick=()=>{if(done)return;if(i===got){got++;light(i);set((got-1)/2);if(got===3)win();else arm(show,3000)}else if(i<got)snd(i);else arm(()=>tapDemo(tiles[got]),0)});
 function show(){const r=tr_.getBoundingClientRect(),y=r.top+36,a=r.left+36+(r.width-72)*[0,.08,.5,1][got],b=r.right-36;pathDemo([[a,y],[a,y],[(a+b)/2,y],[b,y],[b,y]],2000)}
 arm(show);
}
function reward(){
 if(window.PH_EARN)window.PH_EARN(L.u);
 const have=c=>window.PH_HAS(c.toUpperCase());
 put(`<div id="gem">${GEM}</div><div id="shelf">${(SETS.find(s=>s.includes(L.c))).map(c=>`<span class="${have(c)&&c!==L.c?'got':''}" data-c="${c}">${have(c)&&c!==L.c?GEM:c}</span>`).join('')}</div><button class="round go hidden" id="next" aria-label="التالي">${I.next}</button>`);
 const slot=$('#shelf span[data-c="'+L.c+'"]'),gem=$('#gem');
 text('أخذت البلورة');instruct(...lines);
 const land=()=>{gem.style.visibility='hidden';slot.classList.add('got');slot.innerHTML=GEM;$('#next').classList.remove('hidden');arm(()=>tapDemo($('#next')))};
 later(()=>{const[a,b]=at(slot),[c,d]=at(gem);gem.animate([{transform:'none'},{transform:`translate(${a-c}px,${b-d}px) scale(.18)`}],{duration:900,easing:'ease-in-out',fill:'forwards'}).onfinish=land},900);
 $('#next').onclick=()=>close();
}
const CAT_MAT=`<svg viewBox="0 0 100 100"><ellipse cx="50" cy="82" rx="42" ry="10" fill="#8b7cf6"/><image href="art/app/cat.webp" x="18" y="16" width="64" height="70"/></svg>`;
const TAP=`<svg viewBox="0 0 100 100" fill="none" stroke="#2c2a7a" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"><path d="M14 34h38q22 0 22 22v4M36 34V18M24 18h24"/><path d="M74 72c-5 8-8 12-8 16a8 8 0 0 0 16 0c0-4-3-8-8-16z" fill="#45c6e6" stroke="none"/></svg>`;
const SETS=[['s','a','t','p'],['i','n','m','d'],['g','o','c','k'],['e','u','r','h'],['b','f','l','j'],['v','w','x','y','z','q']];
const MAP=`<svg viewBox="0 0 100 100" stroke="#2c2a7a" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"><path d="M8 22 36 12l28 10 28-10v66L64 88 36 78 8 88z" fill="#ffe9a8"/><path d="M36 12v66M64 22v66" fill="none"/><path d="M18 70q14-30 30-18t30-24" fill="none" stroke="#ff6fae" stroke-dasharray="1 10"/></svg>`;
const SAD=`<svg viewBox="0 0 100 100" fill="none" stroke="#2c2a7a" stroke-width="6" stroke-linecap="round"><circle cx="50" cy="50" r="40" fill="#ffe45c"/><path d="M36 40v4M64 40v4M34 70q16-16 32 0"/></svg>`;
const SIT=`<svg viewBox="0 0 100 100"><image href="art/app/chair.webp" x="10" y="12" width="80" height="84"/><image href="art/app/cat.webp" x="28" y="22" width="44" height="46"/></svg>`;
const ANT=`<svg viewBox="0 0 100 100"><image href="art/app/ant.webp" x="10" y="10" width="80" height="80"/></svg>`;
/* sets 3-6 blend pictures: app art where it exists, simple drawings otherwise */
const IMG=n=>`<svg viewBox="0 0 100 100"><image href="art/app/${n}.webp" x="8" y="8" width="84" height="84"/></svg>`;
const V=p=>`<svg viewBox="0 0 100 100" stroke="#2c2a7a" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" fill="none">${p}</svg>`;
const TAG=V('<path d="M14 50 40 22h44v56H40z" fill="#ffe45c"/><circle cx="38" cy="50" r="6" fill="#fff"/><path d="M52 42h22M52 58h16"/>');
const KIT=V('<rect x="12" y="34" width="76" height="50" rx="10" fill="#ff6fae"/><path d="M36 34V22h28v12"/><path d="M50 47v24M38 59h24" stroke="#fff" stroke-width="9"/>');
const RED=V('<path d="M50 12c26 0 38 16 36 36s-10 38-38 38-36-16-34-38 12-36 36-36z" fill="#e5383b"/>');
const HAT=V('<path d="M28 66V34q22-18 44 0v32z" fill="#8b7cf6"/><ellipse cx="50" cy="70" rx="40" ry="11" fill="#8b7cf6"/><path d="M28 56h44" stroke="#ffe45c" stroke-width="8"/>');
const FAN=V('<circle cx="50" cy="42" r="32" fill="#dff6ff"/><path d="M50 42C36 20 62 8 62 24S50 42 50 42c26-4 28 24 12 22S50 42 50 42c-12 22-36 8-24-2s24 2 24 2z" fill="#45c6e6"/><circle cx="50" cy="42" r="6" fill="#ffe45c"/><path d="M50 74v14M30 90h40"/>');
const LOG=V('<path d="M22 36h52v34H22z" fill="#b97a48"/><ellipse cx="74" cy="53" rx="12" ry="17" fill="#f3cf9a"/><ellipse cx="74" cy="53" rx="5" ry="8"/><ellipse cx="22" cy="53" rx="10" ry="17" fill="#b97a48"/><path d="M32 46h22M38 60h18"/>');
const WEB=V('<path d="M50 8v84M8 50h84M20 20l60 60M80 20 20 80"/><path d="M50 22 70 30 78 50 70 70 50 78 30 70 22 50 30 30zM50 36 60 40 64 50 60 60 50 64 40 60 36 50 40 40z"/>');
const YES=V('<circle cx="50" cy="50" r="40" fill="#2fd68a"/><path d="M30 52l14 14 28-30" stroke="#fff" stroke-width="11"/>');
const ZIP=V('<rect x="22" y="12" width="56" height="78" rx="8" fill="#8b7cf6"/><path d="M50 14v74" stroke="#fff" stroke-width="10" stroke-dasharray="3 6"/><path d="M42 40h16l-3 14h-10z" fill="#ffe45c"/><rect x="45" y="54" width="10" height="20" rx="5" fill="#ffe45c"/>');
const CARD_ART={quilt:'data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" stroke="#2c2a7a" stroke-width="2"><rect x="10" y="10" width="80" height="80" rx="8" fill="#fff"/>'+['#ff6fae','#ffe45c','#45c6e6','#8b7cf6','#2fd68a','#ff9f5a','#8b7cf6','#45c6e6','#ff6fae'].map((c,i)=>'<rect x="'+(14+i%3*24)+'" y="'+(14+(i/3|0)*24)+'" width="24" height="24" fill="'+c+'" stroke-dasharray="3 3"/>').join('')+'</svg>')};
const DATA={
 s:{word:'snake',others:['apple','car'],strokes:['M205 78C185 48 100 45 93 96C87 145 210 148 206 205C202 260 105 262 86 224']},
 a:{word:'apple',others:['moon','fish'],strokes:['M200 130C180 98 100 96 92 164C84 232 178 248 200 192','M206 108L206 228']},
 t:{word:'tiger',others:['fish','moon'],strokes:['M138 55L138 205C140 240 170 245 198 222','M95 112L192 112'],blend:{w:'sat',pic:CAT_MAT}},
 p:{word:'pen',others:['cat','moon'],strokes:['M105 95L105 270','M105 135C132 92 214 96 212 158C212 218 132 228 105 186'],blend:{w:'tap',pic:TAP}},
 i:{word:'igloo',others:['snake','tiger'],strokes:['M150 122L150 228','M150 72L150 78'],blend:{w:'sit',pic:SIT}},
 n:{word:'nest',others:['apple','snake'],strokes:['M100 108L100 226','M100 148C122 96 204 98 204 160L204 226'],blend:{w:'ant',pic:ANT}},
 m:{word:'moon',others:['cat','pen'],strokes:['M62 108L62 226','M62 146C80 98 150 100 150 156L150 226','M150 156C160 98 238 100 238 156L238 226'],blend:{w:'map',pic:MAP}},
 d:{word:'duck',others:['moon','apple'],strokes:['M198 158C178 108 98 106 90 172C86 236 172 246 198 196','M198 60L198 228'],blend:{w:'sad',pic:SAD}},
 g:{word:'goat',others:['moon','fish'],strokes:['M196 130C176 96 100 100 94 162C88 228 172 240 196 190','M198 108L198 236C198 276 132 282 110 254'],blend:{w:'tag',pic:TAG}},
 o:{word:'octopus',others:['tiger','nest'],strokes:['M150 108C108 108 90 134 90 167C90 200 108 226 150 226C192 226 210 200 210 167C210 134 192 108 150 108'],blend:{w:'dog',pic:IMG('dog')}},
 c:{word:'cat',others:['moon','snake'],strokes:['M204 132C184 100 96 98 92 167C88 236 180 240 204 204'],blend:{w:'cat',pic:IMG('cat')}},
 k:{word:'key',others:['pen','dog'],strokes:['M110 60L110 226','M196 110L112 172','M142 150L200 226'],blend:{w:'kit',pic:KIT}},
 e:{word:'egg',others:['apple','moon'],strokes:['M96 167L204 167C204 130 182 108 150 108C108 108 92 138 92 167C92 206 112 228 152 228C176 228 194 218 204 204'],blend:{w:'net',pic:IMG('net')}},
 u:{word:'umbrella',others:['apple','pen'],strokes:['M96 108L96 180C96 240 200 240 204 170','M204 108L204 226'],blend:{w:'nut',pic:IMG('nut')}},
 r:{word:'rabbit',others:['snake','dog'],strokes:['M112 108L112 226','M112 152C128 108 178 100 200 122'],blend:{w:'red',pic:RED}},
 h:{word:'horse',others:['apple','tiger'],strokes:['M100 60L100 226','M100 148C122 96 204 98 204 160L204 226'],blend:{w:'hat',pic:HAT}},
 b:{word:'bear',others:['pen','moon'],strokes:['M104 60L104 226','M104 142C132 96 210 100 210 167C210 236 130 240 104 196'],blend:{w:'bed',pic:IMG('bed')}},
 f:{word:'fish',others:['snake','dog'],strokes:['M194 76C172 52 134 58 134 100L134 226','M96 122L184 122'],blend:{w:'fan',pic:FAN}},
 l:{word:'lion',others:['nest','goat'],strokes:['M150 60L150 226'],blend:{w:'log',pic:LOG}},
 j:{word:'juice',others:['goat','tiger'],strokes:['M170 108L170 236C170 274 126 282 104 254','M170 64L170 70'],blend:{w:'jet',pic:IMG('plane')}},
 v:{word:'van',others:['fish','bear'],strokes:['M92 108L150 226L208 108'],blend:{w:'van',pic:IMG('van')}},
 w:{word:'window',others:['van','moon'],strokes:['M66 108L106 226L150 130L194 226L234 108'],blend:{w:'web',pic:WEB}},
 x:{word:'box',others:['cat','pen'],strokes:['M100 110L200 226','M200 110L100 226'],blend:{w:'box',pic:IMG('box')},ask:'أي صورة تنتهي بهذا الصوت؟'},
 y:{word:'yarn',others:['moon','goat'],strokes:['M96 108L152 214','M206 108L126 270'],blend:{w:'yes',pic:YES}},
 z:{word:'zebra',others:['snake','van'],strokes:['M96 112L200 112L96 224L204 224'],blend:{w:'zip',pic:ZIP}},
 q:{word:'quilt',others:['moon','fish'],strokes:['M196 130C176 96 100 100 94 162C88 228 172 240 196 190','M198 108L198 270']}
};

function build(){
 if(root)return;
 const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 root=document.createElement('div');root.id='phStudio';root.dir='rtl';root.innerHTML=SHELL;document.body.appendChild(root);
 stage=$('#stage');hand=$('#hand');ring=$('#tap');
 root.addEventListener('pointerdown',touched,true);
 $('#home').innerHTML=I.back;$('#help').innerHTML=I.speaker;
 $('#home').onclick=()=>close();
 $('#help').onclick=()=>{audio();if(lines.length)instruct(...lines);if(demo){idleN=0;demo();idle(7000)}};
}
function open(letter,done){
 const c=letter.toLowerCase();build();
 L=Object.assign({c,u:letter.toUpperCase()},DATA[c]);
 STEPS=['door','listen','find','record','compare','trace',...(L.blend?['blend']:[]),'reward'];
 PATH=['ear','pic','mic','two','pen',...(L.blend?['blocks']:[]),'gem'];
 done_=done||null;dead=false;mine=null;
 [c,...(L.blend?L.blend.w.split(''):[])].forEach(probe);
 root.classList.add('show');document.body.classList.add('in-studio');
 go('door');
}
function close(){
 if(dead)return;dead=true;halt();root.classList.remove('show');document.body.classList.remove('in-studio');
 if(mine){URL.revokeObjectURL(mine);mine=null}
 const f=done_;done_=null;if(f)f();
}
window.PhStudio={open,close,has:l=>!!DATA[String(l).toLowerCase()],play:l=>{audio();probe(l.toLowerCase());L=L||{c:l.toLowerCase()};play(l)}};
})();
