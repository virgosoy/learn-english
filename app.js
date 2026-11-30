'use strict';

const $ = id => document.getElementById(id);

/* ================= 数据 ================= */
const a = w => (/^[aeiou]/i.test(w) ? 'an' : 'a');
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

const THEMES = [
  { id:'animals', name:'动物', icon:'🐶',
    say: w => `This is ${a(w.en)} ${w.en}. ${cap(w.snd||'')}!`,
    find: w => `Where is the ${w.en}?`,
    words:[
      {en:'dog',zh:'狗',emoji:'🐶',snd:'woof woof'},
      {en:'cat',zh:'猫',emoji:'🐱',snd:'meow meow'},
      {en:'cow',zh:'奶牛',emoji:'🐮',snd:'moo moo'},
      {en:'pig',zh:'猪',emoji:'🐷',snd:'oink oink'},
      {en:'duck',zh:'鸭子',emoji:'🦆',snd:'quack quack'},
      {en:'chicken',zh:'鸡',emoji:'🐔',snd:'cluck cluck'},
      {en:'sheep',zh:'羊',emoji:'🐑',snd:'baa baa'},
      {en:'horse',zh:'马',emoji:'🐴',snd:'neigh neigh'},
      {en:'rabbit',zh:'兔子',emoji:'🐰',snd:'hop hop'},
      {en:'bear',zh:'熊',emoji:'🐻',snd:'growl growl'},
      {en:'lion',zh:'狮子',emoji:'🦁',snd:'roar roar'},
      {en:'elephant',zh:'大象',emoji:'🐘',snd:'trumpet'},
      {en:'monkey',zh:'猴子',emoji:'🐒',snd:'ooh ooh'},
      {en:'fish',zh:'鱼',emoji:'🐟',snd:'blub blub'},
      {en:'bird',zh:'鸟',emoji:'🐦',snd:'tweet tweet'},
      {en:'butterfly',zh:'蝴蝶',emoji:'🦋',snd:'flutter'},
    ]},
  { id:'colors', name:'颜色', icon:'🌈',
    say: w => `${cap(w.en)}! ${cap(a(w.en))} ${w.en} ${w.noun}.`,
    find: w => `Where is the ${w.en} ${w.noun}?`,
    words:[
      {en:'red',zh:'红色',emoji:'🍎',noun:'apple'},
      {en:'blue',zh:'蓝色',emoji:'🫐',noun:'blueberry'},
      {en:'yellow',zh:'黄色',emoji:'🍌',noun:'banana'},
      {en:'green',zh:'绿色',emoji:'🍏',noun:'apple'},
      {en:'orange',zh:'橙色',emoji:'🍊',noun:'orange'},
      {en:'purple',zh:'紫色',emoji:'🍇',noun:'grape'},
      {en:'pink',zh:'粉色',emoji:'🌸',noun:'flower'},
      {en:'brown',zh:'棕色',emoji:'🐻',noun:'bear'},
      {en:'black',zh:'黑色',emoji:'🐈‍⬛',noun:'cat'},
      {en:'white',zh:'白色',emoji:'🐇',noun:'rabbit'},
    ]},
  { id:'numbers', name:'数字', icon:'🔢',
    say: w => `${cap(w.en)}!`,
    find: w => `Where is number ${w.en}?`,
    words:[
      {en:'one',zh:'一',emoji:'1️⃣'},{en:'two',zh:'二',emoji:'2️⃣'},
      {en:'three',zh:'三',emoji:'3️⃣'},{en:'four',zh:'四',emoji:'4️⃣'},
      {en:'five',zh:'五',emoji:'5️⃣'},{en:'six',zh:'六',emoji:'6️⃣'},
      {en:'seven',zh:'七',emoji:'7️⃣'},{en:'eight',zh:'八',emoji:'8️⃣'},
      {en:'nine',zh:'九',emoji:'9️⃣'},{en:'ten',zh:'十',emoji:'🔟'},
    ]},
  { id:'body', name:'身体', icon:'👀',
    say: w => `This is my ${w.en}.`,
    find: w => `Where is my ${w.en}?`,
    words:[
      {en:'eye',zh:'眼睛',emoji:'👀'},{en:'ear',zh:'耳朵',emoji:'👂'},
      {en:'nose',zh:'鼻子',emoji:'👃'},{en:'mouth',zh:'嘴巴',emoji:'👄'},
      {en:'hand',zh:'手',emoji:'✋'},{en:'foot',zh:'脚',emoji:'🦶'},
      {en:'leg',zh:'腿',emoji:'🦵'},{en:'arm',zh:'手臂',emoji:'💪'},
      {en:'finger',zh:'手指',emoji:'🖐️'},{en:'tongue',zh:'舌头',emoji:'👅'},
      {en:'tooth',zh:'牙齿',emoji:'🦷'},{en:'hair',zh:'头发',emoji:'💇'},
    ]},
  { id:'food', name:'食物', icon:'🍎',
    say: w => `This is ${a(w.en)} ${w.en}. Yum yum!`,
    find: w => `Where is the ${w.en}?`,
    words:[
      {en:'apple',zh:'苹果',emoji:'🍎'},{en:'banana',zh:'香蕉',emoji:'🍌'},
      {en:'bread',zh:'面包',emoji:'🍞'},{en:'milk',zh:'牛奶',emoji:'🥛'},
      {en:'egg',zh:'鸡蛋',emoji:'🥚'},{en:'cookie',zh:'饼干',emoji:'🍪'},
      {en:'watermelon',zh:'西瓜',emoji:'🍉'},{en:'grapes',zh:'葡萄',emoji:'🍇'},
      {en:'carrot',zh:'胡萝卜',emoji:'🥕'},{en:'strawberry',zh:'草莓',emoji:'🍓'},
      {en:'noodles',zh:'面条',emoji:'🍜'},
    ]},
  { id:'family', name:'家人', icon:'👨‍👩‍👧',
    say: w => `This is my ${w.en}.`,
    find: w => `Where is my ${w.en}?`,
    words:[
      {en:'mom',zh:'妈妈',emoji:'👩'},{en:'dad',zh:'爸爸',emoji:'👨'},
      {en:'grandma',zh:'奶奶/外婆',emoji:'👵'},{en:'grandpa',zh:'爷爷/外公',emoji:'👴'},
      {en:'sister',zh:'姐姐/妹妹',emoji:'👧'},{en:'brother',zh:'哥哥/弟弟',emoji:'👦'},
      {en:'baby',zh:'宝宝',emoji:'👶'},{en:'family',zh:'家庭',emoji:'👨‍👩‍👧'},
    ]},
];

/* ================= 字母数据（自然拼读） ================= */
const LETTERS = [
  { u:'A', l:'a', word:'apple',      emoji:'🍎', sound:'/æ/' },
  { u:'B', l:'b', word:'banana',     emoji:'🍌', sound:'/b/' },
  { u:'C', l:'c', word:'cat',        emoji:'🐱', sound:'/k/' },
  { u:'D', l:'d', word:'dog',        emoji:'🐶', sound:'/d/' },
  { u:'E', l:'e', word:'egg',        emoji:'🥚', sound:'/e/' },
  { u:'F', l:'f', word:'fish',       emoji:'🐟', sound:'/f/' },
  { u:'G', l:'g', word:'grapes',     emoji:'🍇', sound:'/g/' },
  { u:'H', l:'h', word:'horse',      emoji:'🐴', sound:'/h/' },
  { u:'I', l:'i', word:'ink',        emoji:'🖊️', sound:'/ɪ/' },
  { u:'J', l:'j', word:'juice',      emoji:'🧃', sound:'/dʒ/' },
  { u:'K', l:'k', word:'kite',       emoji:'🪁', sound:'/k/' },
  { u:'L', l:'l', word:'lion',       emoji:'🦁', sound:'/l/' },
  { u:'M', l:'m', word:'monkey',     emoji:'🐒', sound:'/m/' },
  { u:'N', l:'n', word:'nose',       emoji:'👃', sound:'/n/' },
  { u:'O', l:'o', word:'orange',     emoji:'🍊', sound:'/ɒ/' },
  { u:'P', l:'p', word:'pig',        emoji:'🐷', sound:'/p/' },
  { u:'Q', l:'q', word:'queen',      emoji:'👑', sound:'/kw/' },
  { u:'R', l:'r', word:'rabbit',     emoji:'🐰', sound:'/r/' },
  { u:'S', l:'s', word:'strawberry', emoji:'🍓', sound:'/s/' },
  { u:'T', l:'t', word:'tooth',      emoji:'🦷', sound:'/t/' },
  { u:'U', l:'u', word:'umbrella',   emoji:'☂️', sound:'/ʌ/' },
  { u:'V', l:'v', word:'van',        emoji:'🚐', sound:'/v/' },
  { u:'W', l:'w', word:'watermelon', emoji:'🍉', sound:'/w/' },
  { u:'X', l:'x', word:'fox',        emoji:'🦊', sound:'/ks/' },
  { u:'Y', l:'y', word:'yellow',     emoji:'💛', sound:'/j/' },
  { u:'Z', l:'z', word:'zebra',      emoji:'🦓', sound:'/z/' },
];

/* ================= 安全存储（防 iOS 隐私模式 localStorage 抛错导致整个 JS 挂掉） ================= */
const safeStorage = (() => {
  try {
    const t = '__probe__';
    localStorage.setItem(t, '1');
    localStorage.removeItem(t);
    return localStorage;
  } catch (e) {
    const mem = {};
    return {
      getItem: k => (k in mem ? mem[k] : null),
      setItem: (k, v) => { mem[k] = String(v); },
      removeItem: k => { delete mem[k]; }
    };
  }
})();

/* ================= 状态 ================= */
const store = {
  get stars(){ return parseInt(safeStorage.getItem('stars')||'0',10); },
  set stars(v){ safeStorage.setItem('stars', Math.max(0, v)); },
  get key(){ return safeStorage.getItem('deepseekKey')||''; },
  set key(v){ safeStorage.setItem('deepseekKey', v); },
  get rate(){ return parseFloat(safeStorage.getItem('rate')||'0.9'); },
  set rate(v){ safeStorage.setItem('rate', v); },
  get voice(){ return safeStorage.getItem('voiceURI')||''; },
  set voice(v){ safeStorage.setItem('voiceURI', v); },
};

/* ================= TTS ================= */
let voices = [];
function loadVoices(){ voices = window.speechSynthesis ? speechSynthesis.getVoices() : []; fillVoiceSelect(); }
if ('speechSynthesis' in window){
  speechSynthesis.onvoiceschanged = loadVoices;
  loadVoices();
}
function pickVoice(){
  const saved = store.voice;
  if(saved){ const v = voices.find(v=>v.voiceURI===saved); if(v) return v; }
  return voices.find(v=>/^en[-_]US/i.test(v.lang))
      || voices.find(v=>/^en/i.test(v.lang)) || null;
}
function speak(text){
  try {
    if(!('speechSynthesis' in window) || !text) return;
    if(!voices.length) voices = speechSynthesis.getVoices();
    speechSynthesis.cancel();
    try { speechSynthesis.resume(); } catch(e){}
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if(v){ u.voice = v; u.lang = v.lang; } else { u.lang = 'en-US'; }
    u.rate = store.rate; u.pitch = 1; u.volume = 1;
    speechSynthesis.speak(u);
  } catch(e){ /* TTS 失败不影响其它功能 */ }
}
function speakPraise(){
  const p = ['Great job!','Well done!','Super!','Awesome!','You did it!'];
  speak(p[Math.floor(Math.random()*p.length)]);
}

/* ================= 通用 ================= */
function renderStars(){ $('starCount').textContent = store.stars; }
function popStar(){
  const s = document.createElement('div');
  s.className = 'popstar'; s.textContent = '⭐';
  s.style.left = (20 + Math.random()*60) + 'vw';
  s.style.top = '40%';
  document.body.appendChild(s);
  setTimeout(()=>s.remove(), 1000);
}
function addStars(n){ store.stars = store.stars + n; renderStars(); }

/* ================= 标签页 ================= */
document.querySelectorAll('.tab').forEach(tab=>{
  tab.addEventListener('click', ()=>{
    document.querySelectorAll('.tab').forEach(t=>t.classList.remove('active'));
    tab.classList.add('active');
    document.querySelectorAll('.view').forEach(v=>v.classList.remove('active'));
    $('view-'+tab.dataset.view).classList.add('active');
    updateHint(tab.dataset.view);
    try { if('speechSynthesis' in window) speechSynthesis.cancel(); } catch(e){}
  });
});

/* ================= 主题 chips ================= */
let learnTheme = 0, learnIdx = 0;
let findTheme = 0;
let speakTheme = 0, speakIdx = 0;

function renderChips(elId, selected, onPick){
  const el = $(elId); el.innerHTML = '';
  THEMES.forEach((t,i)=>{
    const c = document.createElement('button');
    c.className = 'chip' + (i===selected ? ' active' : '');
    c.textContent = t.icon + ' ' + t.name;
    c.onclick = ()=>{ onPick(i); };
    el.appendChild(c);
  });
}

/* ================= 看和听 ================= */
function learnWord(){ return THEMES[learnTheme].words[learnIdx]; }
function renderLearnCard(){
  const t = THEMES[learnTheme], w = learnWord();
  $('learnEmoji').textContent = w.emoji;
  $('learnWord').textContent = w.en;
  $('learnZh').textContent = w.zh;
}
function pickLearnTheme(i){
  learnTheme = i; learnIdx = 0;
  renderChips('learnThemes', learnTheme, pickLearnTheme);
  renderLearnCard();
  speak(THEMES[learnTheme].say(learnWord()));
}
function learnSpeak(){ speak(THEMES[learnTheme].say(learnWord())); }
let autoplayTimer = null;
function toggleAutoplay(){
  const b = $('learnAutoplay');
  if(autoplayTimer){ clearInterval(autoplayTimer); autoplayTimer=null; b.textContent='▶️ 自动播放'; b.style.background='#4A9EF5'; return; }
  b.textContent='⏸️ 停止'; b.style.background='#FF6B6B';
  learnSpeak();
  autoplayTimer = setInterval(()=>{
    learnIdx = (learnIdx + 1) % THEMES[learnTheme].words.length;
    renderLearnCard(); learnSpeak();
  }, 3500);
}

/* ================= 找一找 ================= */
let findWord = null, findChoices = [], findLock = false, findScore = 0;
function pickFindTheme(i){
  findTheme = i; findScore = 0; findLock = false;
  $('findScore').textContent = '0';
  renderChips('findThemes', findTheme, pickFindTheme);
  findWord = null; findChoices = [];
  $('findGrid').innerHTML = '';
  $('findStart').style.display = '';
  $('findPrompt').textContent = '选好主题，点「开始游戏」👇';
}
function startFind(){
  const t = THEMES[findTheme];
  if(t.words.length < 4){ alert('这个主题的词不够 4 个，换个主题吧'); return; }
  nextRound(t);
}
function nextRound(t){
  t = t || THEMES[findTheme];
  const pool = t.words;
  const correct = pool[Math.floor(Math.random()*pool.length)];
  const others = pool.filter(w=>w!==correct).sort(()=>Math.random()-0.5).slice(0,3);
  findChoices = [correct, ...others].sort(()=>Math.random()-0.5);
  findWord = correct;
  const g = $('findGrid'); g.innerHTML = '';
  findChoices.forEach(w=>{
    const b = document.createElement('button');
    b.className = 'choice'; b.textContent = w.emoji;
    b.onclick = ()=>answer(w, b);
    g.appendChild(b);
  });
  $('findStart').style.display = 'none';
  $('findPrompt').textContent = '🔊 ' + t.find(correct);
  setTimeout(()=>speak(t.find(correct)), 250);
}
function answer(w, btn){
  if(findLock) return;
  if(w === findWord){
    findLock = true;
    btn.classList.add('correct');
    addStars(1); popStar(); speakPraise();
    findScore++; $('findScore').textContent = findScore;
    setTimeout(()=>{ findLock=false; nextRound(); }, 1100);
  } else {
    btn.classList.add('wrong');
    setTimeout(()=>btn.classList.remove('wrong'), 450);
    speak(THEMES[findTheme].find(findWord));
  }
}

/* ================= 跟着说 ================= */
function speakWord(){ return THEMES[speakTheme].words[speakIdx]; }
function renderSpeakCard(){
  const t = THEMES[speakTheme], w = speakWord();
  $('speakEmoji').textContent = w.emoji;
  $('speakSentence').textContent = t.say(w);
  $('speakZh').textContent = '中文：' + w.zh;
  $('speakPlayback').disabled = true;
  if($('speakAudio').src){ $('speakAudio').src=''; }
}
function pickSpeakTheme(i){
  speakTheme = i; speakIdx = 0;
  renderChips('speakThemes', speakTheme, pickSpeakTheme);
  renderSpeakCard();
}

/* 录音 */
let mediaRecorder = null, chunks = [], recStream = null;
async function toggleRecord(){
  if(mediaRecorder && mediaRecorder.state === 'recording'){
    mediaRecorder.stop();
    $('speakRecord').classList.remove('recording');
    $('speakRecord').textContent = '🎤 录';
    $('speakHint').textContent = '录好啦，点「回放」听听自己说的';
    return;
  }
  if(!navigator.mediaDevices || !window.MediaRecorder){ alert('这台设备不支持录音'); return; }
  try{
    recStream = await navigator.mediaDevices.getUserMedia({audio:true});
    const mime = ['audio/mp4','audio/webm','audio/ogg'].find(m=>MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) || '';
    mediaRecorder = new MediaRecorder(recStream, mime ? {mimeType:mime} : {});
    chunks = [];
    mediaRecorder.ondataavailable = e=>{ if(e.data && e.data.size) chunks.push(e.data); };
    mediaRecorder.onstop = ()=>{
      const blob = new Blob(chunks, {type: mediaRecorder.mimeType || 'audio/mp4'});
      $('speakAudio').src = URL.createObjectURL(blob);
      $('speakPlayback').disabled = false;
      if(recStream){ recStream.getTracks().forEach(t=>t.stop()); recStream=null; }
    };
    mediaRecorder.start();
    $('speakRecord').classList.add('recording');
    $('speakRecord').textContent = '⏹️ 停';
    $('speakHint').textContent = '在录啦…跟着说一句，再按「停」';
  }catch(e){ alert('麦克风没有权限：' + e.message); }
}

/* ================= AI 爸妈助手 ================= */
function fillAiTheme(){
  const s = $('aiTheme'); s.innerHTML='';
  const all = {id:'all', name:'全部 / 混合'};
  [all, ...THEMES].forEach(t=>{
    const o = document.createElement('option'); o.value=t.id; o.textContent=t.name;
    s.appendChild(o);
  });
}
async function callDeepSeek(system, user){
  const key = store.key;
  if(!key){ openSettings(); throw new Error('请先填写 DeepSeek API Key'); }
  const res = await fetch('https://api.deepseek.com/chat/completions', {
    method:'POST',
    headers:{'Content-Type':'application/json','Authorization':'Bearer '+key},
    body: JSON.stringify({ model:'deepseek-chat',
      messages:[{role:'system',content:system},{role:'user',content:user}],
      temperature:0.7, max_tokens:900, stream:false })
  });
  if(!res.ok){
    const e = await res.json().catch(()=>({}));
    throw new Error(e.error?.message || ('HTTP '+res.status));
  }
  const data = await res.json();
  return data.choices[0].message.content.trim();
}
const AI_SYS = '你是幼儿英语启蒙老师，孩子6岁、零基础。输出要英文为主、附简短中文翻译。英文必须短、简单、口语化、生活化，每个英文句子尽量不超过8个单词。不要超纲的语法和生僻词。';
function aiPrompt(act){
  const tid = $('aiTheme').value;
  const tname = tid==='all' ? '动物、颜色、数字、身体、食物、家人（混合）' : THEMES.find(t=>t.id===tid).name;
  switch(act){
    case 'sentence': return `围绕主题「${tname}」，给我5个英文情境句，每个句子后面用括号写中文。格式：1. 英文（中文）`;
    case 'dialog': return `围绕主题「${tname}」，写一段妈妈和孩子玩的简短亲子对话，妈妈和孩子各3句，英文+中文对照。`;
    case 'story': return `围绕主题「${tname}」，写一个2-3句的超简单英文睡前小故事，附中文翻译。`;
    case 'question': return `围绕主题「${tname}」，给我5个可以让孩子边做动作边回答的英文互动问题（比如 "Clap your hands!"），每个附中文。`;
  }
}
async function runAi(act){
  const out = $('aiOutput');
  out.textContent = '⏳ 正在生成…';
  try{
    const r = await callDeepSeek(AI_SYS, aiPrompt(act));
    out.textContent = r;
  }catch(e){
    out.textContent = '❌ 出错了：' + e.message;
  }
}
function extractEn(text){
  return text.split('\n')
    .map(l=>l.replace(/^\s*\d+[\.\)、]\s*/,'').replace(/[（(].*?[)）]/g,'').trim())
    .filter(l=>/[a-zA-Z]{2,}/.test(l) && !/出错了|正在生成/.test(l))
    .join('. ');
}

/* ================= 设置 ================= */
function openSettings(){ $('settingsModal').classList.remove('hidden'); }
function closeSettings(){ $('settingsModal').classList.add('hidden'); }
function fillVoiceSelect(){
  const s = $('setVoice'); if(!s) return;
  s.innerHTML = '';
  const en = voices.filter(v=>/^en/i.test(v.lang));
  (en.length ? en : voices).forEach(v=>{
    const o = document.createElement('option'); o.value = v.voiceURI; o.textContent = v.name + ' (' + v.lang + ')';
    if(v.voiceURI === store.voice) o.selected = true;
    s.appendChild(o);
  });
}
function loadSettingsUI(){
  $('setKey').value = store.key;
  $('setRate').value = store.rate;
}

/* ================= 字母（自然拼读） ================= */
let letterIdx = 0;
function renderLetterCard(){
  const L = LETTERS[letterIdx];
  $('letterU').textContent = L.u;
  $('letterL').textContent = L.l;
  $('letterSound').textContent = L.sound;
  $('letterEmoji').textContent = L.emoji;
  $('letterWord').textContent = L.word;
  if(traceVisible) drawLetterTrace();
}
function letterSpeak(){
  const L = LETTERS[letterIdx];
  speak(`${L.u}. ${L.word}.`);
}
let letterFindWord = null, letterFindChoices = [], letterFindLock = false;
function startLetterFind(){
  const correct = LETTERS[Math.floor(Math.random()*LETTERS.length)];
  const others = LETTERS.filter(x=>x!==correct).sort(()=>Math.random()-0.5).slice(0,3);
  letterFindChoices = [correct, ...others].sort(()=>Math.random()-0.5);
  letterFindWord = correct;
  const g = $('letterGrid');
  g.innerHTML = '';
  letterFindChoices.forEach(x=>{
    const b = document.createElement('button');
    b.className = 'choice';
    b.textContent = x.u;
    b.onclick = ()=>letterAnswer(x, b);
    g.appendChild(b);
  });
  g.style.display = 'grid';
  $('letterFindStart').style.display = 'none';
  speak(`Find the letter ${correct.u}.`);
}
function letterAnswer(x, btn){
  if(letterFindLock) return;
  if(x === letterFindWord){
    letterFindLock = true;
    btn.classList.add('correct');
    addStars(1); popStar(); speakPraise();
    setTimeout(()=>{ letterFindLock=false; startLetterFind(); }, 1100);
  } else {
    btn.classList.add('wrong');
    setTimeout(()=>btn.classList.remove('wrong'), 450);
    speak(`Find the letter ${letterFindWord.u}.`);
  }
}
let traceVisible = false, traceDrawing = false;
function drawLetterTrace(){
  const c = $('letterCanvas');
  const ctx = c.getContext('2d');
  const L = LETTERS[letterIdx];
  ctx.clearRect(0, 0, c.width, c.height);
  ctx.font = '220px -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#eee';
  ctx.fillText(L.u, c.width/2, c.height/2 + 8);
  ctx.strokeStyle = '#ddd';
  ctx.lineWidth = 3;
  ctx.strokeText(L.u, c.width/2, c.height/2 + 8);
}
function toggleTrace(){
  traceVisible = !traceVisible;
  $('letterTraceBox').style.display = traceVisible ? 'block' : 'none';
  if(traceVisible) drawLetterTrace();
}
function clearTrace(){ drawLetterTrace(); }
function tracePoint(e){
  const c = $('letterCanvas');
  const ctx = c.getContext('2d');
  const rect = c.getBoundingClientRect();
  const x = (e.clientX - rect.left) * (c.width / rect.width);
  const y = (e.clientY - rect.top) * (c.height / rect.height);
  ctx.fillStyle = '#FF8A3D';
  ctx.beginPath();
  ctx.arc(x, y, 7, 0, Math.PI*2);
  ctx.fill();
}

/* ================= 引导 ================= */
const HINTS = {
  learn: '👀 从这里开始：看图听音，积累听力词汇',
  speak: '🎤 建议先玩够「看和听」再来跟读',
  letter: '🔤 听力打底后再学字母音（自然拼读）',
  find: '🔍 听指令找图，边玩边记',
  ai: '🤖 给家长的陪玩助手',
};
let currentHintView = 'learn';
function updateHint(view){
  currentHintView = view;
  const h = HINTS[view];
  const dismissed = safeStorage.getItem('hint-dismissed-' + view) === '1';
  if(h && !dismissed){
    $('hintText').textContent = h;
    $('hintBar').style.display = 'flex';
  } else {
    $('hintBar').style.display = 'none';
  }
}
function closeHint(){
  safeStorage.setItem('hint-dismissed-' + currentHintView, '1');
  $('hintBar').style.display = 'none';
}
function showOnboarding(){ $('onboardingModal').style.display = 'flex'; }
function hideOnboarding(){ $('onboardingModal').style.display = 'none'; }

/* ================= 初始化 ================= */
function init(){
  renderStars();
  renderChips('learnThemes', learnTheme, pickLearnTheme);
  renderLearnCard();
  renderLetterCard();
  renderChips('findThemes', findTheme, pickFindTheme);
  renderChips('speakThemes', speakTheme, pickSpeakTheme);
  renderSpeakCard();
  fillAiTheme();
  loadSettingsUI();

  if(safeStorage.getItem('onboarded') !== '1') showOnboarding();
  $('onboardingDone').onclick = ()=>{ safeStorage.setItem('onboarded','1'); hideOnboarding(); };
  updateHint('learn');
  $('hintClose').onclick = closeHint;

  $('learnSpeak').onclick = learnSpeak;
  $('learnPrev').onclick = ()=>{ learnIdx=(learnIdx-1+THEMES[learnTheme].words.length)%THEMES[learnTheme].words.length; renderLearnCard(); };
  $('learnNext').onclick = ()=>{ learnIdx=(learnIdx+1)%THEMES[learnTheme].words.length; renderLearnCard(); };
  $('learnAutoplay').onclick = toggleAutoplay;

  $('letterSpeak').onclick = letterSpeak;
  $('letterPrev').onclick = ()=>{ letterIdx = (letterIdx - 1 + LETTERS.length) % LETTERS.length; renderLetterCard(); };
  $('letterNext').onclick = ()=>{ letterIdx = (letterIdx + 1) % LETTERS.length; renderLetterCard(); };
  $('letterFindStart').onclick = startLetterFind;
  $('letterTraceBtn').onclick = toggleTrace;
  $('letterTraceClear').onclick = clearTrace;
  const tc = $('letterCanvas');
  tc.addEventListener('pointerdown', e => { traceDrawing = true; tracePoint(e); });
  tc.addEventListener('pointermove', e => { if(traceDrawing) tracePoint(e); });
  tc.addEventListener('pointerup', () => { traceDrawing = false; });
  tc.addEventListener('pointerleave', () => { traceDrawing = false; });

  $('findStart').onclick = startFind;

  $('speakPlay').onclick = ()=>speak(THEMES[speakTheme].say(speakWord()));
  $('speakRecord').onclick = toggleRecord;
  $('speakPlayback').onclick = ()=>{ $('speakAudio').play(); };
  $('speakPrev').onclick = ()=>{ speakIdx=(speakIdx-1+THEMES[speakTheme].words.length)%THEMES[speakTheme].words.length; renderSpeakCard(); };
  $('speakNext').onclick = ()=>{ speakIdx=(speakIdx+1)%THEMES[speakTheme].words.length; renderSpeakCard(); };

  document.querySelectorAll('.ai-btn').forEach(b=>b.onclick=()=>runAi(b.dataset.act));
  $('aiSpeak').onclick = ()=>{ const t = $('aiOutput').textContent; speak(extractEn(t) || t); };

  $('openSettings').onclick = openSettings;
  $('closeSettings').onclick = ()=>{ store.key = $('setKey').value.trim(); store.rate = $('setRate').value; store.voice = $('setVoice').value; closeSettings(); };
  $('setRate').oninput = ()=>store.rate = $('setRate').value;
  $('setVoice').onchange = ()=>store.voice = $('setVoice').value;
  $('clearStars').onclick = ()=>{ store.stars = 0; renderStars(); };

  if('serviceWorker' in navigator){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* 测试钩子：暴露数据供冒烟测试校验 */
window.__APP__ = { THEMES, LETTERS };
