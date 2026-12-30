/* Recorded Arabic instructions (audio/ar/<id>.mp3). Keyed by the on-screen caption;
   returns false for a caption with no recording so the caller falls back to device TTS. */
(function(){
const RATE = 1; // the app plays the recordings as generated; the review tool's speed is for listening only
const LINES = {
  door:'المس الباب', ear:'المس الأذن واسمع', find_start:'أي صورة تبدأ بهذا الصوت؟', find_end:'أي صورة تنتهي بهذا الصوت؟',
  say_sound:'المس المايك وقل', mic_off:'المايك مغلق، نكمل', compare_sound:'اسمع الصوت، ثم صوتك', trace:'ضع إصبعك على الدائرة الخضراء',
  blend:'اسحب الدائرة من تحت الحروف', crystal:'أخذت البلورة', which:'أين الصورة الصحيحة؟', say_word:'المس المايك وقل الكلمة',
  say_sentence:'المس المايك وقل الجملة', mic_off_word:'المايك مغلق، قلها بصوتك ونكمل', compare_teacher:'اسمع المعلمة، ثم صوتك',
  repeat_teacher:'اسمع المعلمة وقل معها', done_words:'أحسنت! أنهيت كلماتك'
};
const ID = {}; for(const k in LINES) ID[LINES[k]] = k;
const player = new Audio(); // one element: once a tap has started it, later lines may play on iOS
let token = 0;
function stop(){ token++; player.onended = player.onerror = null; player.pause(); }
function play(text, volume, done, fail){
  const id = ID[text]; if(!id) return false;
  stop(); const mine = token;
  let failed = false;
  const bad = () => { if(mine!==token || failed) return; failed = true; stop(); fail && fail(); };
  player.src = 'audio/ar/ar_' + id + '.mp3';
  player.defaultPlaybackRate = player.playbackRate = RATE; player.preservesPitch = true;
  player.volume = volume;
  player.onended = () => { if(mine===token && done) done(); };
  player.onerror = bad;
  player.play().catch(bad);
  return true;
}
window.ArVoice = { play, stop, lines:LINES };
})();
