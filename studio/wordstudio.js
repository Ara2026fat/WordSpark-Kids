/* Word Studio — the Spark Studio experience for whole words and sentences.
   words:    listen -> pick the picture (of 3) -> record -> compare teacher/me -> next word -> reward
             words whose picture cannot be told apart fairly skip the pick (see NO_PICK); opposites pick from the pair
   sentence: record -> compare
   Same visual language and ghost-hand guidance as studio/phonics.js.
   Recorded voice wins when present: window.WS_AUDIO[slug] or audio/words/<slug>.mp3 (audio/sentences/ for sentences). */
(function(){
'use strict';
const P='#wsStudio';
const CSS=`
${P}{position:fixed;inset:0;z-index:260;background:#141138;color:#fff;font-family:'Baloo 2','Nunito',system-ui,sans-serif;display:none;overflow:hidden}
${P}.show{display:block}
${P} *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;user-select:none;-webkit-user-select:none}
:where(${P} button){padding:0;border:0;background:none;color:inherit;font:inherit;cursor:pointer}
${P} svg{display:block}
${P} .app{height:100%;max-width:430px;margin:auto;display:flex;flex-direction:column;padding:calc(env(safe-area-inset-top,0px) + 8px) 12px calc(env(safe-area-inset-bottom,0px) + 8px)}
${P} #wsTop{display:flex;align-items:center;gap:8px;height:48px;flex:none}
${P} #wsHome{width:44px;height:44px;border-radius:50%;background:#fff;color:#2c2a7a;display:grid;place-items:center;flex:none}
${P} #wsHome svg{width:26px;height:26px}
${P} #wsPath{flex:1;display:flex;justify-content:space-evenly;align-items:center;direction:rtl}
${P} #wsPath i{width:34px;height:34px;border-radius:50%;background:#2b2760;color:#8f8ac4;display:grid;place-items:center}
${P} #wsPath i svg{width:21px;height:21px}
${P} #wsPath i.done{background:#45e6d8;color:#141138}
${P} #wsPath i.on{background:#fff;color:#2c2a7a;box-shadow:0 0 0 4px #8b7cf6}
${P} #wsWords{display:flex;gap:6px;height:16px;padding:6px 2px 0;direction:rtl;flex:none}
${P} #wsWords b{flex:1;height:8px;border-radius:5px;background:#2b2760}
${P} #wsWords b.done{background:#45e6d8}
${P} #wsWords b.on{background:#ffd166}
${P} #wsStage{flex:1;min-height:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(10px,2.6vh,22px);position:relative}
${P} #wsBot{flex:none;height:72px;display:flex;align-items:center;justify-content:space-between;direction:rtl}
${P} #wsHelp{width:68px;height:68px;border-radius:50%;background:#8b7cf6;display:grid;place-items:center;box-shadow:0 5px 0 #5a4fc4;flex:none}
${P} #wsHelp svg{width:36px;height:36px}
${P} #wsSay{flex:1;text-align:center;font-weight:800;font-size:18px;line-height:1.25;padding:0 8px;color:#d9d6ff}
${P} #wsSkip{width:60px;height:60px;border-radius:50%;background:#2b2760;display:grid;place-items:center;flex:none}
${P} #wsSkip svg{width:30px;height:30px}
${P} .hidden{visibility:hidden;pointer-events:none}
${P} .pic{width:min(56vw,30vh,230px);aspect-ratio:1;flex:none;background:#fff;color:#2c2a7a;border-radius:32px;display:grid;place-items:center;box-shadow:0 7px 0 #9d99cc;line-height:1.1}
${P} .pic.sm{width:min(34vw,18vh,150px);border-radius:26px}
${P} .pic,${P} .card{container-type:size}
${P} .art{display:flex;align-items:center;justify-content:center;width:100%;height:100%;font-size:56cqmin;pointer-events:none}
${P} .art .wimg{width:84%;height:84%;object-fit:contain}
${P} .art .draw{width:80%;height:80%}
${P} .ex{font-size:clamp(17px,2.8vh,22px);font-weight:700;direction:ltr;text-align:center;color:#d9d6ff;line-height:1.25;margin-top:-6px;flex:none}
${P} .word{font-size:clamp(30px,7vh,52px);line-height:1.1;font-weight:800;direction:ltr;text-align:center;flex:none;max-width:100%}
${P} .word.sentence{font-size:clamp(30px,6vh,44px);background:#fff;color:#2c2a7a;border-radius:28px;padding:18px 20px;width:100%;box-shadow:0 7px 0 #9d99cc}
${P} .big{width:min(40vw,22vh,170px);aspect-ratio:1;border-radius:50%;background:#45e6d8;color:#141138;display:grid;place-items:center;box-shadow:0 9px 0 #1f9c93;flex:none}
${P} .big svg{width:52%;height:52%}
${P} .big:active{transform:translateY(5px);box-shadow:0 4px 0 #1f9c93}
${P} .dots{display:flex;gap:14px}
${P} .dots b{width:24px;height:24px;border-radius:50%;border:4px solid #6a63b8}
${P} .dots b.f{background:#45e6d8;border-color:#45e6d8}
${P} .round{width:72px;height:72px;border-radius:50%;background:#fff;color:#2c2a7a;display:grid;place-items:center;box-shadow:0 6px 0 #9d99cc;flex:none}
${P} .round svg{width:40px;height:40px}
${P} .round.go{background:#45e6d8;color:#141138;width:88px;height:88px;box-shadow:0 7px 0 #1f9c93}
${P} .round.go svg{width:48px;height:48px}
${P} .row{display:flex;gap:22px;align-items:center;justify-content:center;direction:rtl;flex:none}
${P} #wsCards{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:min(100%,50vh,370px)}
${P} .card{aspect-ratio:1;background:#fff;color:#2c2a7a;border-radius:28px;display:grid;place-items:center;box-shadow:0 7px 0 #9d99cc;border:6px solid #fff;min-width:0;line-height:1.1}
${P} .card:first-child{grid-column:1/3;width:calc(50% - 7px);justify-self:center}
${P} #wsCards.two .card{grid-column:auto;width:auto}
${P} .card.dim{opacity:.28;filter:grayscale(1);box-shadow:none}
${P} .card.right{border-color:#2fd68a;background:#e5fff2}
${P} .card.hint{border-color:#8b7cf6;box-shadow:0 0 0 6px #8b7cf6}
${P} #wsRing{padding:12px;border-radius:50%;background:#2b2760;flex:none;--p:0}
${P} #wsRing.on{background:conic-gradient(#ff6fae calc(var(--p)*1%),#2b2760 0)}
${P} #wsRing.on .big{background:#ff6fae;box-shadow:0 9px 0 #b33c74}
${P} .who{width:min(38vw,22vh,150px);aspect-ratio:1;border-radius:32px;background:#fff;color:#2c2a7a;display:grid;place-items:center;box-shadow:0 7px 0 #9d99cc;border:6px solid #fff}
${P} .who svg{width:56%;height:56%}
${P} .who.playing{border-color:#8b7cf6;background:#efecff}
${P} .who.heard{border-color:#2fd68a}
${P} #wsGem{width:min(40vw,22vh,160px);flex:none}
${P} #wsGem svg{width:100%;height:auto}
${P} #wsShelf{display:flex;gap:10px;direction:rtl;justify-content:center;width:100%}
${P} #wsShelf .card{width:min(21vw,84px);border-radius:20px;border-width:4px;border-color:#2fd68a}
${P} #wsShelf .card:first-child{grid-column:auto;width:min(21vw,84px)}
${P} #wsStars{font-size:30px;font-weight:800;color:#ffd166;direction:ltr;min-height:42px}
${P} #wsHand{position:fixed;left:0;top:0;width:68px;height:76px;pointer-events:none;opacity:0;z-index:9;filter:drop-shadow(0 4px 4px rgba(0,0,0,.45))}
${P} #wsTap{position:fixed;width:60px;height:60px;margin:-30px;border-radius:50%;border:5px solid #8b7cf6;pointer-events:none;opacity:0;z-index:8}
@media (max-height:680px){${P} #wsBot{height:66px}${P} #wsHelp{width:60px;height:60px}${P} .round.go{width:76px;height:76px}}
@media (prefers-reduced-motion:reduce){${P} *{transition:none!important}}`;

const S=p=>`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
const I={
 ear:S('<path d="M13 18a11 11 0 0 1 22 0c0 8-8 9-8 16a6 6 0 0 1-11 3"/><path d="M19 19a5 5 0 0 1 10 0"/>'),
 pic:S('<rect x="6" y="9" width="36" height="30" rx="6"/><circle cx="18" cy="19" r="3"/><path d="m10 35 11-10 7 6 5-4 8 7"/>'),
 mic:S('<rect x="17" y="6" width="14" height="24" rx="7"/><path d="M10 23a14 14 0 0 0 28 0M24 37v6"/>'),
 two:S('<path d="M6 19h6l8-7v24l-8-7H6zM27 18q5 6 0 12M34 13q10 11 0 22"/>'),
 gem:S('<path d="M14 8h20l9 12-19 22L5 20zM5 20h38"/>'),
 speaker:S('<path d="M7 18h7l10-9v30l-10-9H7z" fill="currentColor"/><path d="M30 17q6 7 0 14M36 11q12 13 0 26"/>'),
 next:S('<path d="M30 10 14 24l16 14"/><path d="M16 24h22"/>'),
 back:S('<path d="m18 10 16 14-16 14"/>'),
 again:S('<path d="M38 24a14 14 0 1 1-5-11M34 5l0 9-9 0"/>'),
 me:S('<circle cx="24" cy="23" r="17"/><circle cx="18" cy="20" r="1.5"/><circle cx="30" cy="20" r="1.5"/><path d="M17 29q7 7 14 0"/>'),
 teacher:S('<path d="M9 42V23a15 15 0 0 1 30 0v19M9 42h30"/><circle cx="24" cy="23" r="8.5"/><path d="M16 42c1-5 4-7 8-7s7 2 8 7"/>')
};
const GEM='<svg viewBox="0 0 100 112"><path d="M28 8h44l24 34-46 66L4 42z" fill="#45e6d8"/><path d="M28 8 4 42h30zM72 8l24 34H66z" fill="#2bbfd8"/><path d="M28 8h44L66 42H34z" fill="#c8fff8"/><path d="M34 42h32L50 108z" fill="#7af0e6"/></svg>';
const HTML=`<div class="app"><div id="wsTop"><button id="wsHome" aria-label="رجوع"></button><div id="wsPath" aria-label="الخطوات"></div></div>
<div id="wsWords"></div><main id="wsStage"></main>
<div id="wsBot"><button id="wsHelp" aria-label="أعد المساعدة"></button><div id="wsSay" aria-live="polite"></div><button id="wsSkip" class="hidden" aria-label="تخطَّ التسجيل"></button></div></div>
<div id="wsTap"></div><svg id="wsHand" viewBox="0 0 68 76"><path d="M22 4c4 0 7 3 7 7v22l3-1c0-4 9-4 10 0 2-3 9-2 9 2 3-2 9-1 9 4v15c0 13-8 21-21 21-11 0-16-4-22-14L7 44c-3-6 4-11 8-6l1 2V11c0-4 2-7 6-7z" fill="#fff" stroke="#2c2a7a" stroke-width="3.5" stroke-linejoin="round"/></svg>`;

/* ---------- which words can be picked from pictures, and which may share a screen ---------- */
const NO_PICK={
 saturn:'*', opposites:['Big','Small','Fast','Slow','Open','Closed'], actions:['Eat','Drink','Play','Read','Sit','Draw'],
 family:['Uncle','Aunt','Cousin'], body:['Head','Hands','Feet','Teeth','Ears'], feelings:['Calm','Shy','Bored'],
 mercury:['Kitchen','Bathroom','Living Room','Bedroom'], venus:['Foggy'], earth:['Sky','Forest'],
 jupiter:['Swimming','Running'], uranus:['Hospital','Bank'], pluto:['Galaxy','Astronaut','Spaceship','Meteor']
};
const LEFT_OUT=['jupiter:Boxing'];
/* words inside one group never appear together */
const APART={
 colors:[['Red','Pink','Orange'],['Orange','Brown']], shapes:[['Circle','Oval'],['Square','Rectangle','Diamond']],
 family:[['Mom','Aunt'],['Dad','Uncle'],['Sister','Brother','Cousin']], body:[['Mouth','Teeth','Tongue'],['Hands','Arms']],
 feelings:[['Happy','Excited','Calm'],['Sad','Tired','Bored'],['Scared','Surprised','Shy']], actions:[['Walk','Run']],
 venus:[['Cloudy','Foggy','Rainy','Stormy'],['Cold','Snowy','Icy']], mars:[['Car','Taxi']], earth:[['River','Ocean']],
 uranus:[['Store','Restaurant','Market']], pluto:[['Comet','Meteor']]
};
const NUM=['One','Two','Three','Four','Five','Six','Seven','Eight','Nine','Ten'];
const pickable=(cat,it)=>{const x=NO_PICK[cat];return !x||(x!=='*'&&!x.includes(it.en))};
const allowed=(cat,en)=>!LEFT_OUT.includes(cat+':'+en);
function clash(cat,a,b){
 if(cat==='numbers'){const x=NUM.indexOf(a.en)+1,y=NUM.indexOf(b.en)+1;return Math.abs(x-y)<2||(x+y===15&&(x===6||x===9))}
 return (APART[cat]||[]).some(g=>g.includes(a.en)&&g.includes(b.en));
}

/* drawings used where an emoji would mislead */
const svg=p=>`<svg class="draw" viewBox="0 0 100 100">${p}</svg>`;
const COLORS={Red:'#e5232b',Blue:'#1f6fe0',Yellow:'#ffd60a',Green:'#22a447',Purple:'#7b2cbf',Pink:'#ff8fc7',Orange:'#ff8a00',Black:'#111111',White:'#ffffff',Brown:'#7a4a21'};
const SHAPES={
 Circle:'<circle cx="50" cy="50" r="40"/>', Square:'<path d="M14 14h72v72H14z"/>', Triangle:'<path d="M50 10 92 86H8z"/>',
 Star:'<path d="m50 6 12 30 32 2-25 21 8 31-27-17-27 17 8-31L6 38l32-2z"/>',
 Heart:'<path d="M50 88C20 66 8 50 8 33a22 22 0 0 1 42-9 22 22 0 0 1 42 9c0 17-12 33-42 55z"/>',
 Diamond:'<path d="M50 5 82 50 50 95 18 50z"/>', Oval:'<ellipse cx="50" cy="50" rx="28" ry="43"/>',
 Rectangle:'<path d="M6 28h88v44H6z"/>', Crescent:'<path d="M66 8a44 44 0 1 0 0 84 52 52 0 0 1 0-84z"/>',
 Arrow:'<path d="M8 38h48V18l36 32-36 32V62H8z"/>'
};
const cup=(body,extra)=>svg(`<path d="M22 46h48v30a14 14 0 0 1-14 14H36a14 14 0 0 1-14-14z" fill="${body}"/><path d="M70 52h6a11 11 0 0 1 0 22h-6" fill="none" stroke="${body}" stroke-width="7"/>${extra}`);
const balloon=(y,arrow)=>svg(`<path d="M8 94h84" stroke="#2c2a7a" stroke-width="5" stroke-linecap="round"/><g transform="translate(0 ${y})"><ellipse cx="38" cy="24" rx="20" ry="23" fill="#ff5d8f"/><path d="m38 47-5 8h10z" fill="#ff5d8f"/></g><path d="${arrow}" fill="none" stroke="#2c2a7a" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
const STATES={
 Hot:cup('#e5383b','<path d="M32 38c-9-10 9-14 0-26M46 38c-9-10 9-14 0-26M60 38c-9-10 9-14 0-26" fill="none" stroke="#ff8a00" stroke-width="5" stroke-linecap="round"/>'),
 Cold:cup('#3b9be5','<g fill="#dff6ff" stroke="#3b9be5" stroke-width="3"><path d="m26 26 16-4 4 18-16 4z"/><path d="m48 24 17 4-4 17-17-4z"/></g>'),
 Up:balloon(4,'M78 74V18M66 30l12-12 12 12'), Down:balloon(36,'M78 18v56M66 62l12 12 12-12')
};
function art(it){
 const cat=V.cat;
 if(cat==='numbers'){const n=NUM.indexOf(it.en)+1,row=Math.min(n,5);
  return svg(`<text x="50" y="58" text-anchor="middle" font-size="62" font-weight="800" fill="#2c2a7a" font-family="Baloo 2,sans-serif">${n}</text>`
   +Array.from({length:n},(_,i)=>`<circle cx="${50+(i%5-((i<5?row:n-5)-1)/2)*15}" cy="${i<5?74:89}" r="5.5" fill="#ff6fae"/>`).join(''))}
 if(cat==='colors'&&COLORS[it.en])return svg(`<circle cx="50" cy="50" r="42" fill="${COLORS[it.en]}" ${it.en==='White'?'stroke="#2c2a7a" stroke-width="4"':''}/>`);
 if(cat==='shapes'&&SHAPES[it.en])return svg(`<g fill="#8b7cf6">${SHAPES[it.en]}</g>`);
 if(cat==='opposites'&&STATES[it.en])return STATES[it.en];
 return pic(it);
}

let root, stage, hand, tapRing, dead=true;
let V=null;                 /* the visit: {mode, items, pool, i, stars, done} */
let gen=0, timers=[], demo=null, lines=[], mine=null, stream=null, rec=null, player=null, idleT=null, idleN=0;
const $=s=>root.querySelector(s);
const later=(f,ms)=>{const g=gen;timers.push(setTimeout(()=>g===gen&&f(),ms))};
const cur=()=>V.items[V.i];
const shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- sound ---------- */
const vol=()=>(window.STATE_VOL?window.STATE_VOL():1);
const slug=t=>String(t).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const recorded={};
function probe(it){
 const k=slug(it.en); if(k in recorded) return;
 const given=window.WS_AUDIO&&window.WS_AUDIO[k]; recorded[k]=given?new Audio(given):null;
 const url='audio/'+(V.mode==='sentence'?'sentences/':'words/')+k+'.mp3';
 if(!given) fetch(url,{method:'HEAD'}).then(r=>{if(r.ok)recorded[k]=new Audio(url)}).catch(()=>{});
}
function utter(t,lang,end){
 if(!window.speechSynthesis){end&&end();return}
 const u=new SpeechSynthesisUtterance(t);u.lang=lang;u.rate=lang==='ar-SA'?.95:.8;u.volume=vol();
 if(end){u.onend=u.onerror=end}
 speechSynthesis.speak(u);
}
function hush(){window.ArVoice&&ArVoice.stop();window.speechSynthesis&&speechSynthesis.cancel();if(player){player.pause();player=null}}
/* the teacher's voice for the current word or sentence */
function model(end){
 const it=cur(), a=recorded[slug(it.en)];
 let fin=false;const stop=()=>{if(fin)return;fin=true;end&&end()};
 if(a){player=a;a.volume=vol();a.currentTime=0;a.onended=stop;a.play().catch(stop)}
 else utter(it.en,'en-US',stop);
 if(end)later(stop,Math.max(1600,it.en.length*130));
}
function instruct(ar,withWord){hush();const tts=()=>{utter(ar,'ar-SA');if(withWord)later(()=>model(),1600)};
 if(!(window.ArVoice&&ArVoice.play(ar,vol(),withWord?()=>later(()=>model(),250):null,tts)))tts()}
function text(t,withWord){$('#wsSay').textContent=t;lines=[t,withWord]}

/* ---------- ghost hand: shows the gesture, never takes it ---------- */
function stopHand(){hand.getAnimations().forEach(a=>a.cancel());tapRing.getAnimations().forEach(a=>a.cancel())}
function tapDemo(el){
 if(!el)return;stopHand();
 const r=el.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2,tr=(a,b,s=1)=>`translate(${a-21}px,${b-6}px) scale(${s})`;
 hand.animate([{opacity:0,transform:tr(x+26,y+56)},{opacity:1,transform:tr(x,y+6),offset:.35},{opacity:1,transform:tr(x,y,.86),offset:.55},{opacity:1,transform:tr(x,y+6),offset:.72},{opacity:0,transform:tr(x+10,y+30)}],{duration:1500,iterations:2,easing:'ease-in-out'});
 tapRing.style.left=x+'px';tapRing.style.top=y+'px';
 tapRing.animate([{opacity:0,transform:'scale(.4)',offset:0},{opacity:0,transform:'scale(.4)',offset:.5},{opacity:1,transform:'scale(.8)',offset:.6},{opacity:0,transform:'scale(1.4)',offset:.85},{opacity:0,offset:1}],{duration:1500,iterations:2});
}
function idle(first){clearTimeout(idleT);const g=gen;idleT=setTimeout(()=>{if(g!==gen||!demo)return;demo();if(idleN>0&&lines.length)instruct(...lines);idleN++;idle(7000)},first??6000)}
function arm(fn,first=700){demo=fn;idleN=0;idle(first)}
function busy(){demo=null;clearTimeout(idleT);stopHand()}

/* ---------- frame ---------- */
function halt(){
 gen++;timers.forEach(clearTimeout);timers=[];busy();hush();
 if(rec){rec.onstop=null;try{rec.stop()}catch(e){}rec=null}
 if(stream){stream.getTracks().forEach(t=>t.stop());stream=null}
}
function dropMine(){if(mine){URL.revokeObjectURL(mine);mine=null}}
const stepsNow=()=>V.mode==='sentence'?['record','compare']:['listen',...(pickable(V.cat,cur())?['find']:[]),'record','compare','reward'];
const ICON={listen:'ear',find:'pic',record:'mic',compare:'two',reward:'gem'};
function go(name){
 if(dead)return;halt();root.dataset.step=name;root.dataset.word=name==='reward'?'':cur().en;
 const path=stepsNow(),n=path.indexOf(name);
 $('#wsPath').innerHTML=path.map((k,i)=>`<i class="${i<n?'done':i===n?'on':''}" data-k="${k}">${I[ICON[k]]}</i>`).join('');
 $('#wsWords').innerHTML=V.items.length>1?V.items.map((_,i)=>`<b class="${name==='reward'||i<V.i?'done':i===V.i?'on':''}"></b>`).join(''):'';
 $('#wsSkip').classList.add('hidden');
 stage.innerHTML='';lines=[];({listen,find,record,compare,reward})[name]();
}
/* a word shows its picture and name; a sentence shows its text */
const face=(it,cls)=>V.mode==='sentence'
 ? `<div class="word sentence">${it.en}</div>`
 : `<div class="pic ${cls}"><span class="art">${art(it)}</span></div><div class="word">${it.en}</div>`;

/* first tap: the word; second tap: the word in its sentence */
function listen(){
 let n=0,playing=false;const it=cur();
 stage.innerHTML=face(it,it.sentence?'sm':'')+(it.sentence?`<div class="ex">${it.sentence}</div>`:'')+`<button class="big" id="wsPlay" aria-label="اسمع">${I.ear}</button><div class="dots"><b></b><b></b></div>`;
 text('المس الأذن واسمع',true);instruct(...lines);
 $('#wsPlay').onclick=()=>{if(playing)return;playing=true;busy();hush();timers.forEach(clearTimeout);timers=[];
  const heard=()=>{playing=false;const d=$('.dots').children[n];if(d)d.classList.add('f');n++;if(n<2)arm(()=>tapDemo($('#wsPlay')),700);else later(()=>go(pickable(V.cat,it)?'find':'record'),600)};
  if(n===1&&it.sentence){let fin=false;const end=()=>{if(!fin){fin=true;heard()}};utter(it.sentence,'en-US',end);later(end,Math.max(1800,it.sentence.length*130))}
  else model(heard);
 };
 arm(()=>tapDemo($('#wsPlay')),3000);
}
function others(it){
 /* opposites: only the partner. Otherwise two eligible pictures of the same category that cannot be mistaken for each other */
 if(V.cat==='opposites'){const i=V.pool.findIndex(o=>o.en===it.en);return [V.pool[i^1]]}
 const out=[];
 for(const o of shuffled(V.pool)){
  if(out.length===2)break;
  if(pickable(V.cat,o)&&allowed(V.cat,o.en)&&[it,...out].every(x=>x.en!==o.en&&art(x)!==art(o)&&!clash(V.cat,x,o)))out.push(o);
 }
 return out;
}
function find(){
 const it=cur();let wrong=0,done=false;
 stage.innerHTML=`<button class="round" id="wsHear" aria-label="اسمع">${I.speaker}</button><div id="wsCards" class="${V.cat==='opposites'?'two':''}">${shuffled([it,...others(it)]).map(o=>`<button class="card" data-w="${o.en}" aria-label="${o.en}"><span class="art">${art(o)}</span></button>`).join('')}</div>`;
 text('أين الصورة الصحيحة؟',true);instruct(...lines);
 const right=()=>[...root.querySelectorAll('#wsCards .card')].find(c=>c.dataset.w===it.en);
 $('#wsHear').onclick=()=>{hush();model()};
 root.querySelectorAll('#wsCards .card').forEach(c=>c.onclick=()=>{
  if(done||c.classList.contains('dim'))return;hush();timers.forEach(clearTimeout);timers=[];
  if(c.dataset.w===it.en){
   done=true;busy();c.classList.remove('hint');c.classList.add('right');
   if(!wrong&&window.WS_STAR&&window.WS_STAR(it.id))V.stars++;
   if(window.playChime)playChime();later(()=>model(),500);later(()=>go('record'),2000);return;
  }
  wrong++;c.classList.add('dim');utter(c.dataset.w,'en-US');later(()=>model(),1100);
  if(wrong>=2){right().classList.add('hint');arm(()=>tapDemo(right()),1000)}
  else arm(()=>tapDemo($('#wsHear')),2200);
 });
 /* first showing points at the sound, not at the answer */
 arm(()=>tapDemo($('#wsHear')),3000);
}
function record(){
 let on=false;dropMine();
 stage.innerHTML=face(cur(),'sm')+`<div id="wsRing"><button class="big" id="wsMic" aria-label="سجّل">${I.mic}</button></div>`
  +(V.mode==='sentence'?`<button class="round" id="wsHear" aria-label="اسمع">${I.speaker}</button>`:'');
 text(V.mode==='sentence'?'المس المايك وقل الجملة':'المس المايك وقل الكلمة',true);instruct(...lines);
 if($('#wsHear'))$('#wsHear').onclick=()=>{hush();model()};
 /* never a dead end: an ignored permission prompt can always be skipped */
 if(V.mode==='sentence')$('#wsSkip').classList.remove('hidden');else later(()=>$('#wsSkip').classList.remove('hidden'),6000);
 $('#wsSkip').onclick=()=>go('compare');
 const limit=V.mode==='sentence'?6000:3500;
 $('#wsMic').onclick=async()=>{
  if(on){if(rec&&rec.state==='recording')rec.stop();return}
  on=true;busy();hush();timers.forEach(clearTimeout);timers=[];const g=gen;
  later(()=>$('#wsSkip').classList.remove('hidden'),4000);
  try{
   const s=await navigator.mediaDevices.getUserMedia({audio:true});
   if(g!==gen){s.getTracks().forEach(t=>t.stop());return}
   stream=s;const chunks=[];rec=new MediaRecorder(s);
   rec.ondataavailable=e=>e.data.size&&chunks.push(e.data);
   rec.onstop=()=>{
    if(chunks.length){mine=URL.createObjectURL(new Blob(chunks,{type:rec.mimeType}));if(window.WS_TRIED)window.WS_TRIED()}
    rec=null;s.getTracks().forEach(t=>t.stop());later(()=>go('compare'),300);
   };
   rec.start();
  }catch(e){ /* no microphone: carry on without a recording */
   if(g!==gen)return;text('المايك مغلق، قلها بصوتك ونكمل');instruct(lines[0]);
   $('#wsRing').style.opacity=.35;later(()=>go('compare'),2600);return;
  }
  $('#wsRing').classList.add('on');const t0=Date.now();
  (function tick(){if(g!==gen)return;const r=$('#wsRing'),p=Math.min(100,(Date.now()-t0)/limit*100);r.style.setProperty('--p',p);if(p<100)later(tick,60);else if(rec&&rec.state==='recording')rec.stop()})();
 };
 arm(()=>tapDemo($('#wsMic')),3000);
}
function compare(){
 const it=cur();
 if(window.WS_PRACTISED)window.WS_PRACTISED(it.id);
 stage.innerHTML=face(it,'sm')+`<div class="row"><button class="who" id="wsModel" aria-label="صوت المعلمة">${I.teacher}</button>${mine?`<button class="who" id="wsMy" aria-label="صوتك">${I.me}</button>`:''}</div>
  <div class="row"><button class="round go hidden" id="wsNext" aria-label="التالي">${I.next}</button><button class="round hidden" id="wsRedo" aria-label="سجّل من جديد">${I.again}</button></div>`;
 text(mine?'اسمع المعلمة، ثم صوتك':'اسمع المعلمة وقل معها');instruct(...lines);
 const heard=new Set(), need=mine?2:1;let playing=false;
 const nextDemo=()=>tapDemo(!heard.has('wsModel')?$('#wsModel'):mine&&!heard.has('wsMy')?$('#wsMy'):$('#wsNext'));
 const run=(id,fn)=>{if(playing)return;playing=true;busy();hush();const el=$('#'+id);el.classList.add('playing');
  let fin=false;const end=()=>{if(fin)return;fin=true;playing=false;el.classList.remove('playing');el.classList.add('heard');heard.add(id);
   if(heard.size>=need){$('#wsNext').classList.remove('hidden');$('#wsRedo').classList.remove('hidden')}arm(nextDemo,500)};fn(end)};
 $('#wsModel').onclick=()=>run('wsModel',end=>model(end));
 if(mine)$('#wsMy').onclick=()=>run('wsMy',end=>{const a=player=new Audio(mine);a.onended=end;a.onerror=end;a.play().catch(end);later(end,7000)});
 $('#wsNext').onclick=()=>{
  if(V.mode==='sentence')return close();
  if(V.i<V.items.length-1){V.i++;go('listen')}else go('reward');
 };
 $('#wsRedo').onclick=()=>go('record');
 arm(nextDemo,2200);
}
function reward(){
 dropMine();
 stage.innerHTML=`<div id="wsGem">${GEM}</div><div id="wsShelf">${V.items.map(it=>`<div class="card"><span class="art">${art(it)}</span></div>`).join('')}</div>
  <div id="wsStars">${V.stars?'⭐ +'+V.stars:''}</div><button class="round go" id="wsNext" aria-label="التالي">${I.next}</button>`;
 text('أحسنت! أنهيت كلماتك');instruct(...lines);
 if(window.playFanfare)playFanfare();
 $('#wsGem').animate([{transform:'scale(.2) rotate(-25deg)'},{transform:'scale(1.15)'},{transform:'scale(1)'}],{duration:700,easing:'ease-out'});
 $('#wsNext').onclick=()=>close();
 arm(()=>tapDemo($('#wsNext')),2500);
}

function build(){
 if(root)return;
 const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
 root=document.createElement('div');root.id='wsStudio';root.dir='rtl';root.innerHTML=HTML;document.body.appendChild(root);
 stage=$('#wsStage');hand=$('#wsHand');tapRing=$('#wsTap');
 root.addEventListener('pointerdown',e=>{if(e.target.closest('#wsHelp'))return;stopHand();if(demo){idleN=0;idle()}},true);
 $('#wsHome').innerHTML=I.back;$('#wsHelp').innerHTML=I.speaker;$('#wsSkip').innerHTML=I.next;
 $('#wsHome').onclick=()=>close();
 $('#wsHelp').onclick=()=>{if(lines.length)instruct(...lines);if(demo){idleN=0;demo();idle(7000)}};
}
function start(visit){
 build();if(!dead)close();
 V=visit;dead=false;dropMine();
 V.items.forEach(probe);
 root.classList.add('show');document.body.classList.add('in-studio');
 go(stepsNow()[0]);
}
function close(){
 if(dead)return;dead=true;halt();dropMine();root.classList.remove('show');document.body.classList.remove('in-studio');
 const f=V.done;V.done=null;if(f)f();
}
/* A visit: 3 new words in list order plus 1 review word (the one practised longest ago).
   Opposites: one pair. practised = {id: time last practised}. */
function choose(cat,items,practised){
 const when=it=>practised[it.id]||0;
 if(cat==='opposites'){
  const pairs=[];for(let i=0;i+1<items.length;i+=2)pairs.push(items.slice(i,i+2));
  return pairs.find(p=>p.some(it=>!when(it)))||pairs.sort((a,b)=>when(a[0])-when(b[0]))[0]||items;
 }
 const fresh=items.filter(it=>!when(it)), old=items.filter(when).sort((a,b)=>when(a)-when(b));
 return fresh.length?fresh.slice(0,3).concat(old.slice(0,1)):old.slice(0,4);
}
window.WordStudio={
 /* {cat, items:[{id,en,emoji,img,sentence}], pool, practised, done}. single: exactly these words. */
 open(o){
  const list=o.items.filter(it=>allowed(o.cat,it.en));
  const items=o.single?list:choose(o.cat,list,o.practised||{});
  if(items.length)start({mode:'words',cat:o.cat,items,pool:o.pool||o.items,i:0,stars:0,done:o.done});
 },
 sentence(o){start({mode:'sentence',cat:'',items:[{id:o.id,en:o.text}],pool:[],i:0,stars:0,done:o.done})},
 has:(cat,en)=>allowed(cat,en),
 /* for tests: the wrong choices the pick step would draw (null = this word has no pick step) */
 choices(cat,it,pool){if(!pickable(cat,it))return null;const keep=V;V={cat,pool};const r=others(it).map(o=>({en:o.en,art:art(o)}));V=keep;return r},
 close
};
})();
