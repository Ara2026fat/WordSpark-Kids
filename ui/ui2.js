/* Design v2 behaviour: paged home, paged letters, guided lesson. Wraps the app's own renderers. */
(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const el = (tag, cls, html) => { const e=document.createElement(tag); if(cls) e.className=cls; if(html!=null) e.innerHTML=html; return e; };
  const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z"/></svg>';
  document.body.classList.add('v2');
  const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';

  function syncBody(){
    const on = id => { const s=$(id); return !!s && !s.classList.contains('hidden'); };
    document.body.classList.toggle('on-map', on('screenMap'));
    document.body.classList.toggle('in-lesson', on('screenLetterLesson'));
  }
  /* pager with dots; returns {go(i), index()} */
  function pager(track, dots, count, onPage, start){
    let cur = -1;
    const mark = i => { if(i===cur) return; cur=i; [...dots.children].forEach((d,k)=>d.setAttribute('aria-current', k===i)); onPage && onPage(i); };
    dots.innerHTML='';
    for(let i=0;i<count;i++){ const b=el('button'); b.type='button'; b.setAttribute('aria-label','Page '+(i+1)); b.onclick=()=>go(i); dots.appendChild(b); }
    function go(i, instant){ i=Math.max(0,Math.min(count-1,i)); mark(i); track.scrollTo({left:i*track.clientWidth, behavior:instant?'auto':smooth()}); }
    track.onscroll = () => { clearTimeout(track._t); track._t=setTimeout(()=>{ if(track.clientWidth) mark(Math.round(track.scrollLeft/track.clientWidth)); },90); };
    requestAnimationFrame(()=>go(start||0, true)); mark(start||0);
    return {go, index:()=>cur};
  }

  /* ---------- home ---------- */
  const SECTION = n => n.kind==='season' ? 'Seasons' : n.kind==='planet' ? 'Planets' : n.kind==='sentence_gate' ? 'Sentences' : 'Islands';
  let mapPager = null, mapPage = null, pageOfKey = {};

  function nextLetter(){ return LETTER_ORDER.find(c=>!STATE.lettersDone.includes('let_'+c)); }

  function buildMap(){
    const wrap=$('mapNodes'); if(!wrap) return;
    const rows=[...wrap.querySelectorAll('.map-row')]; if(!rows.length) return;
    wrap.querySelectorAll('.section-banner,.ambient-deco').forEach(n=>n.remove());
    const pages=[]; pageOfKey={}; let current=null;
    rows.forEach(row=>{
      const ww=row.querySelector('.world-wrap'); if(!ww) return;
      const key=ww.id.replace('world-',''); const i=MAP_WORLDS.findIndex(w=>w.key===key); if(i<0) return;
      const n=MAP_WORLDS[i], sec=SECTION(n);
      let pg=pages[pages.length-1];
      if(!pg || pg.sec!==sec || pg.items.length===4){ pg={sec,items:[]}; pages.push(pg); }
      pg.items.push(row); pageOfKey[key]=pages.length-1;
      if(ww.querySelector('.mascot-marker') && current===null) current=i;
      row.classList.toggle('is-current', !!ww.querySelector('.mascot-marker'));
      const unlocked=isWorldUnlocked(i), p=worldProgress(n);
      if(n.kind!=='sentence_gate'){
        ww.appendChild(el('div','u-sub', !unlocked ? 'Locked' : p.done+' of '+p.total));
        ww.appendChild(el('div','u-bar', '<i style="width:'+(unlocked&&p.total?Math.round(p.done/p.total*100):0)+'%"></i>'));
      }
      row.onclick=e=>{ if(!e.target.closest('button,.mascot-marker')) worldTap(i); };
    });
    if(current===null) current=0;
    const node=MAP_WORLDS[current], currentPage=pageOfKey[node.key]||0;

    const head=el('div','u-head'), prev=el('button','', '‹'), title=el('h2'), next=el('button','','›');
    prev.type=next.type='button'; prev.setAttribute('aria-label','Previous page'); next.setAttribute('aria-label','Next page');
    head.append(prev,title,next);
    const track=el('div','u-pager'); const dots=el('div','u-dots');
    pages.forEach(pg=>{ const d=el('div','u-page map-page'); pg.items.forEach(r=>d.appendChild(r)); track.appendChild(d); });
    const letter = node.kind==='alphabet' ? nextLetter() : null;
    const cta=el('button','u-cta', PLAY+'<span>'+(letter ? 'Continue: letter '+letter.toLowerCase() : 'Continue: '+node.title)+'</span>');
    cta.type='button';
    cta.onclick=()=>{ if(letter){ playPop(); openLetter('let_'+letter); } else worldTap(current); };
    wrap.innerHTML=''; wrap.append(head,track,dots,cta);

    /* tile height follows the screen so one page always fits */
    wrap.style.setProperty('--tile', Math.max(112, Math.min(216, Math.floor((window.innerHeight-(window.innerHeight<=700?398:430))/2)))+'px');

    const start = mapPage!==null && mapPage<pages.length ? mapPage : currentPage;
    mapPager=pager(track,dots,pages.length,i=>{ mapPage=i; title.textContent=pages[i].sec; prev.disabled=i===0; next.disabled=i===pages.length-1; }, start);
    prev.onclick=()=>mapPager.go(mapPager.index()-1); next.onclick=()=>mapPager.go(mapPager.index()+1);
    document.querySelectorAll('#mapNodes .map-row').forEach(r=>r.classList.remove('offscreen'));

    const hero=document.querySelector('#screenMap .map-hero'), msg=$('welcomeMsg'), sub=hero && hero.querySelector('p');
    if(hero && msg && sub){
      if(!msg.parentElement.classList.contains('u-hello')){ const box=el('div','u-hello'); msg.before(box); box.append(msg,sub); }
      msg.textContent='Hi, '+STATE.name+'!';
      sub.textContent = node.title+' is waiting for you';
    }
  }

  const baseMap=window.renderMap;
  window.renderMap=function(){ baseMap.apply(this,arguments); buildMap(); };
  window.scrollToNextWorld=function(){};
  const baseCelebrate=window.playIslandCelebration;
  window.playIslandCelebration=function(idx){ const k=MAP_WORLDS[idx].key; mapPage = pageOfKey[k]!=null?pageOfKey[k]:null; return baseCelebrate.apply(this,arguments); };
  const baseHome=window.goHome;
  window.goHome=function(){ mapPage=null; return baseHome.apply(this,arguments); };

  const nav=el('nav','u-nav'); nav.setAttribute('aria-label','Main');
  [['Islands','<path d="M3 19c5-4 13-4 18 0M12 15V8M12 8C9 4 6 6 5 8M12 8c3-4 6-2 7 0"/>',()=>{ mapPage=null; window.renderMap(); },true],
   ['Rewards','<path d="M12 3l2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',()=>{ renderAchievements(); showScreen('screenAchievements'); }],
   ['Me','<circle cx="12" cy="8" r="4"/><path d="M4 21c2-7 14-7 16 0"/>',()=>openSettings()]
  ].forEach(([label,d,go,cur])=>{ const b=el('button','', '<svg viewBox="0 0 24 24" aria-hidden="true">'+d+'</svg>'+label); b.type='button'; if(cur) b.setAttribute('aria-current','page'); b.onclick=()=>{ playPop(); go(); }; nav.appendChild(b); });
  $('app').appendChild(nav);

  /* ---------- alphabet island ---------- */
  let letterPager=null;
  const baseAlpha=window.renderAlphabet;
  window.renderAlphabet=function(){
    baseAlpha.apply(this,arguments);
    const grid=$('alphabetGrid'), tiles=[...grid.querySelectorAll('.letter-tile')]; if(!tiles.length) return;
    const nl=nextLetter(), nIdx=nl?LETTER_ORDER.indexOf(nl):0;
    if(nl && tiles[nIdx] && !tiles[nIdx].classList.contains('locked')) tiles[nIdx].classList.add('next');
    const track=el('div','u-pager');
    for(let i=0;i<tiles.length;i+=12){ const d=el('div','u-page letters-page'); tiles.slice(i,i+12).forEach(t=>d.appendChild(t)); track.appendChild(d); }
    grid.className=''; grid.innerHTML=''; grid.appendChild(track);

    let extra=$('uAlphaExtra');
    if(!extra){
      extra=el('div'); extra.id='uAlphaExtra';
      grid.after(extra);
      const old=$('screenAlphabet').querySelector('.btn3d.violet'); if(old) old.parentElement.classList.add('u-match-wrap');
    }
    extra.innerHTML='';
    const dots=el('div','u-dots'), row=el('div','u-row');
    const studio=el('button','u-soft','Spark Studio'), match=el('button','u-soft','Matching game');
    studio.type=match.type='button'; studio.onclick=()=>openStudio(); match.onclick=()=>openMatchGame();
    row.append(studio,match);
    const cta=el('button','u-cta', PLAY+'<span>'+(nl?'Learn '+nl.toLowerCase():'Play again')+'</span>'); cta.type='button';
    cta.onclick=()=> nl ? openLetter('let_'+nl) : openMatchGame();
    extra.append(dots,row,cta);
    letterPager=pager(track,dots,Math.ceil(tiles.length/12),null,Math.floor(nIdx/12));
  };

  /* ---------- letter lesson: Spark's bar carries the instruction ---------- */
  const baseStep=window.renderLessonStep;
  window.renderLessonStep=function(){
    baseStep.apply(this,arguments);
    const box=$('lessonStepContent'), cap=box.querySelector('.lesson-caption');
    const d=LETTER_LESSON_DATA[lessonState.letter];
    if(box.querySelector('.lesson-big-letters')){
      const v=d.vocab[0];
      box.appendChild(el('div','u-intro-pic', pic(v)+'<div class="u-word"><b>'+v.en.charAt(0)+'</b>'+v.en.slice(1)+'</div>'));
    }
    if(cap){
      const counter=cap.children.length>0;   /* a live counter stays on the stage */
      if(!counter) cap.classList.add('u-moved');
      $('sparkBannerText').textContent=cap.textContent.replace(/\s*\([^)]*\)\s*$/,'').trim();
      $('sparkBannerFace').innerHTML=sparkMarkup('happy');
      $('sparkBanner').classList.add('show');
    }
  };

  /* ---------- inside the other islands: words / games tabs ---------- */
  const views={};                       /* per island: {tab, page} */
  function buildIsland(cfg){
    const screen=$(cfg.screen), grid=$(cfg.grid), acts=$(cfg.acts);
    const cards=[...grid.querySelectorAll('.word-card')]; if(!cards.length) return;
    screen.classList.add('u-island'); screen.dataset.studioKey=cfg.key;
    const view = views[cfg.key] || (views[cfg.key]={tab:'words', page:null});
    const done = cards.map((c,i)=>cfg.learned.includes(cfg.items[i].id));
    cards.forEach((c,i)=>c.classList.toggle('learned', done[i]));
    const n=done.indexOf(false); if(n>=0) cards[n].classList.add('next');

    const track=el('div','u-pager');
    for(let i=0;i<cards.length;i+=6){ const d=el('div','u-page words-page'); cards.slice(i,i+6).forEach(c=>d.appendChild(c)); track.appendChild(d); }
    grid.className='u-words'; grid.innerHTML=''; grid.appendChild(track);
    grid.style.setProperty('--card', Math.max(104, Math.min(158, Math.floor((window.innerHeight-(window.innerHeight<=700?410:540))/2)))+'px');

    let ui=screen.querySelector('.u-ui');
    if(!ui){
      ui={tabs:el('div','u-tabs u-ui'), dots:el('div','u-dots'), note:el('p','u-note'), cta:el('button','u-cta')};
      const goRow=el('div','u-go'), mic=el('button','u-studio','<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg><span>Studio</span>');
      mic.type='button'; mic.setAttribute('aria-label','Word Studio: listen and say'); mic.onclick=()=>{ playPop(); openIslandStudio(screen.dataset.studioKey); };
      goRow.append(ui.cta, mic);
      ui.tabs.setAttribute('role','tablist'); ui.cta.type='button';
      grid.before(ui.tabs); grid.after(ui.dots); acts.before(ui.note); acts.after(goRow);
      ui.tabs._ui=ui;
    } else ui=ui._ui;
    const {tabs,dots,note,cta}=ui;

    const paint=()=>{
      const games=view.tab==='games';
      grid.hidden=dots.hidden=games; acts.hidden=note.hidden=!games;
      [...tabs.children].forEach(b=>b.setAttribute('aria-selected', b.dataset.tab===view.tab));
      const left=done.filter(x=>!x).length;
      note.textContent = acts.querySelector('.activity-btn:not(.locked)') ? 'Pick a game' : 'Learn '+left+' more '+(left===1?'word':'words')+' to open the games';
      const toGames = !games && n<0;
      const label = n>=0 ? 'Learn: '+cfg.items[n].en : (games ? 'See the words' : 'Play the games');
      cta.innerHTML=PLAY+'<span></span>'; cta.lastChild.textContent=label;
      cta.onclick=()=>{ playPop(); if(n>=0){ view.tab='words'; paint(); cfg.open(cfg.items[n].id); } else { view.tab=toGames?'games':'words'; paint(); } };
      if(!games) requestAnimationFrame(()=>pg.go(view.page, true));
    };
    tabs.innerHTML='';
    [['words','Words '+done.filter(Boolean).length+'/'+cards.length],['games','Games']].forEach(([id,label])=>{
      const b=el('button','',label); b.type='button'; b.dataset.tab=id; b.setAttribute('role','tab');
      b.onclick=()=>{ playPop(); view.tab=id; paint(); }; tabs.appendChild(b);
    });
    const start = n>=0 ? Math.floor(n/6) : 0;
    const count=Math.ceil(cards.length/6);
    const got=done.filter(Boolean).length;
    if(view.page===null || got!==view.got){ view.page=start; view.got=got; }
    const pg=pager(track,dots,count,i=>{ view.page=i; },view.page);
    paint();
  }
  function buildWords(){
    const screen=$('screenWords');
    let hero=screen.querySelector('.u-words-hero');
    if(!hero){ hero=el('div','hero-island u-words-hero'); screen.querySelector('.subnav').after(hero); }
    setHeroIsland(hero,'words',STATE.wordsDone.length/12);
    buildIsland({screen:'screenWords',grid:'wordsGrid',acts:'wordsActivities',key:'words',items:WORDS,learned:STATE.wordsDone,open:id=>openWord(id)});
  }
  function buildCat(){
    if(!activeCat) return;
    buildIsland({screen:'screenCategoryDetail',grid:'catWordsGrid',acts:'catActivities',key:activeCat.key,items:catItems(activeCat),learned:STATE.catProgress[activeCat.key]||[],open:id=>openCatWord(id)});
  }
  const baseWords=window.renderWords;
  window.renderWords=function(){ baseWords.apply(this,arguments); buildWords(); };
  const baseCat=window.renderCatDetail;
  window.renderCatDetail=function(){ baseCat.apply(this,arguments); buildCat(); };
  const baseOpenCat=window.openCategory;
  window.openCategory=function(key){ delete views[key]; return baseOpenCat.apply(this,arguments); };

  /* ---------- sentence builder ---------- */
  const seasonKey = lv => (MAP_WORLDS.find(w=>w.kind==='season' && w.level===lv)||{}).key;
  function seasonHero(screen, lv, title){
    screen.classList.add('u-island');
    const hero=screen.querySelector('.world-hero .hero-island');
    hero.removeAttribute('style'); hero.classList.add('u-season');
    setHeroIsland(hero, seasonKey(lv), 1);
    screen.querySelector('.world-hero h1').textContent=title;
  }
  const baseHub=window.renderSentenceHub;
  window.renderSentenceHub=function(){
    baseHub.apply(this,arguments);
    const screen=$('screenSentenceHub'), list=$('sbLevelList');
    const cards=[...list.querySelectorAll('.sb-level-card')];
    cards.forEach((c,i)=>{ const art=islandArtHtml(seasonKey(i+1),'island-img'); if(art) c.querySelector('.sb-level-num').innerHTML=art; });
    let now=cards.findIndex(c=>c.classList.contains('active-now')); const lv=now<0?1:now+1;
    seasonHero(screen, lv, 'The Star Bridge');
    let cta=screen.querySelector('.u-cta');
    if(!cta){ cta=el('button','u-cta'); cta.type='button'; list.after(cta); }
    cta.innerHTML=PLAY+'<span></span>';
    cta.lastChild.textContent=(now<0?'Play again: ':'Continue: ')+SEASON_META[lv].name;
    cta.onclick=()=>{ playPop(); startSentenceProto(lv); };
  };
  const baseProto=window.renderSentenceProto;
  window.renderSentenceProto=function(){
    baseProto.apply(this,arguments);
    const screen=$('screenSentenceProto'), prompt=$('sbPrompt'), slots=$('sbSlots');
    seasonHero(screen, sbState.level, SEASON_META[sbState.level].name);
    let stage=screen.querySelector('.u-stage');
    if(!stage){
      const steps=el('div','u-steps'); stage=el('div','u-stage');
      prompt.before(steps, stage); stage.append(prompt, slots);
    }
    const n=SENTENCE_LEVELS[sbState.level].length, steps=screen.querySelector('.u-steps');
    steps.setAttribute('aria-label','Sentence '+(sbState.idx+1)+' of '+n);
    steps.innerHTML=Array.from({length:n},(_,i)=>'<i class="'+(i<sbState.idx?'done':i===sbState.idx?'now':'')+'"></i>').join('');
    prompt.textContent='Tap the words in order!';
  };

  const baseShow=window.showScreen;
  window.showScreen=function(id){
    const wasLesson=document.body.classList.contains('in-lesson');
    baseShow.apply(this,arguments); syncBody();
    if(wasLesson && id!=='screenLetterLesson') $('sparkBanner').classList.remove('show');
    if(id==='screenAlphabet' && letterPager) requestAnimationFrame(()=>window.renderAlphabet());
    if(id==='screenWords'){ delete views.words; window.renderWords(); }
  };

  let rt; addEventListener('resize',()=>{ clearTimeout(rt); rt=setTimeout(()=>{ if(document.body.classList.contains('on-map')) window.renderMap(); },200); });
  syncBody();
  window.renderAlphabet(); window.renderWords(); window.renderMap();
})();
