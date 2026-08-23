"use strict";

/* ============================================================
   STATE
   ============================================================ */

/* ============================================================
   STATE

   One number is stored, and nothing else: the session you are up to.
   Everything the page shows is derived from it — which sessions are
   finished, how far through the course you are, what today's drills are.

   Theme choice, flashcard progress and revealed answers live in memory
   for the length of the visit only.
   ============================================================ */

const KEY = "outloud.session";
const FIRST = 1;

function loadProgress(){
  let n = FIRST;
  try{
    n = parseInt(localStorage.getItem(KEY), 10);
  }catch(e){ /* storage blocked — the app still works, it just won't resume */ }
  return (isFinite(n) && n >= FIRST) ? n : FIRST;
}
function saveProgress(){
  try{ localStorage.setItem(KEY, String(progress)); }catch(e){}
}

/* The session you are up to. Persisted. */
let progress = loadProgress();

/* The session you are looking at. Memory only, so a refresh returns you
   to `progress` rather than wherever you last jumped. */
let viewing = null;

/* In-memory only, cleared on refresh. */
let theme = null;
const knownWords = [];

/* ------------------------------------------------------------
   PROGRAMME ENGINE
   The day you are on is driven by sessions completed, never by the
   calendar. Skip a week and you resume on the same day you left.
   Day 1..60 is the course. Day 61+ is maintenance: mixed review forever.
   ------------------------------------------------------------ */

const TOTAL_DAYS = WEEKS.length * WEEKDAYS.length;   /* 60 */

/* Everything below is derived from `progress`. */
function isDone(n){ return n < progress; }
function completedCount(){ return progress - 1; }
function currentDay(){ return viewing || progress; }

function isMaintenance(day){ return day > TOTAL_DAYS; }

/* Where a day sits in the course. Maintenance days keep cycling the weeks. */
function planFor(day){
  const idx  = (day - 1) % TOTAL_DAYS;
  const week = WEEKS[Math.floor(idx / WEEKDAYS.length)];
  const slot = idx % WEEKDAYS.length;
  return { day:day, week:week, slot:slot, kind:WEEKDAYS[slot], maintenance:isMaintenance(day) };
}

/* Deterministic pseudo-random from a day number, so a given day is always identical. */
function seeded(day, salt){
  let x = (day * 9301 + salt * 49297) % 233280;
  return x / 233280;
}
/* Deterministic shuffle, then take n. Same day always gives the same set,
   different days give genuinely different sets, and no item repeats within a set. */
function rotate(arr, day, salt, n){
  const len = arr.length;
  if(!len) return [];
  const idx = arr.map(function(_, i){ return i; });
  let seed = (day * 7919 + salt * 104729) % 2147483647;
  function next(){ seed = (seed * 48271) % 2147483647; return seed / 2147483647; }
  for(let i = len - 1; i > 0; i--){
    const j = Math.floor(next() * (i + 1));
    const t = idx[i]; idx[i] = idx[j]; idx[j] = t;
  }
  return idx.slice(0, Math.min(n, len)).map(function(i){ return arr[i]; });
}

/* The five drills for a day.
   Learn/Drill/Apply days stay on the week's own patterns.
   Shadow mixes in earlier weeks. Review is mostly earlier weeks — spaced repetition. */
function drillsFor(plan){
  const own = DRILLS.filter(function(d){ return plan.week.patterns.indexOf(d.t) !== -1; });

  let earlierTags = [];
  for(let i=0; i<plan.week.n-1; i++) earlierTags = earlierTags.concat(WEEKS[i].patterns);
  const earlier = DRILLS.filter(function(d){ return earlierTags.indexOf(d.t) !== -1; });

  let fromOwn, fromOld;
  if(plan.maintenance)      { fromOwn = 2; fromOld = 3; }
  else if(plan.slot <= 2)   { fromOwn = 5; fromOld = 0; }
  else if(plan.slot === 3)  { fromOwn = 3; fromOld = 2; }
  else                      { fromOwn = 2; fromOld = 3; }

  const pool  = earlier.length ? earlier : DRILLS;
  let picked  = rotate(own, plan.day, 3, fromOwn)
                  .concat(rotate(pool, plan.day, 17, fromOld));

  /* de-duplicate, then top up from the full bank if a week is thin */
  const seenW = {}, out = [];
  picked.forEach(function(d){ if(!seenW[d.w]){ seenW[d.w] = 1; out.push(d); } });
  const topups = own.concat(earlier, DRILLS);   /* own pattern first, then earlier weeks, then anything */
  let guard = 0;
  while(out.length < 5 && guard < topups.length * 2){
    const c = topups[(plan.day * 7 + guard * 11) % topups.length];
    guard++;
    if(!seenW[c.w]){ seenW[c.w] = 1; out.push(c); }
  }
  return out.slice(0,5);
}
function esc(s){
  return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
}

/* ============================================================
   THEME
   ============================================================ */

function applyTheme(){
  if(theme) document.documentElement.setAttribute("data-theme", theme);
  else document.documentElement.removeAttribute("data-theme");
}
function themeLabel(){
  return theme === "dark" ? "Theme: Dark" : theme === "light" ? "Theme: Light" : "Theme: Auto";
}
function paintThemeBtn(){
  const b = document.getElementById("themeBtn");
  if(b) b.textContent = themeLabel();
}
function cycleTheme(){
  theme = theme === "dark" ? "light" : theme === "light" ? null : "dark";
  applyTheme(); paintThemeBtn();
}
applyTheme();

/* ============================================================
   NAV
   ============================================================ */

const VIEWS = [
  ["today","Today"],
  ["programme","The course"],
  ["patterns","Patterns"],
  ["drills","Drill bank"],
  ["phrases","Phrasebook"],
  ["roleplay","Scripts"],
  ["words","Word bank"],
  ["method","The method"]
];

const navList = document.getElementById("navList");
navList.innerHTML = VIEWS.map(function(v,i){
  return '<li><button class="nav-btn" data-view="'+v[0]+'"><span class="n">'+String(i+1).padStart(2,"0")+'</span>'+v[1]+'</button></li>';
}).join("");

function go(name){
  if(!VIEWS.some(function(v){return v[0]===name;})) name = "today";
  VIEWS.forEach(function(v){
    document.getElementById("v-"+v[0]).classList.toggle("on", v[0]===name);
  });
  Array.prototype.forEach.call(navList.querySelectorAll(".nav-btn"), function(b){
    b.setAttribute("aria-current", String(b.dataset.view===name));
  });
  if(location.hash.slice(1) !== name) history.replaceState(null,"","#"+name);
  window.scrollTo({top:0, behavior:"instant"});
}
navList.addEventListener("click", function(e){
  const b = e.target.closest(".nav-btn");
  if(b) go(b.dataset.view);
});
window.addEventListener("hashchange", function(){ go(location.hash.slice(1)); });

/* ============================================================
   CORRECTION RENDERING
   ============================================================ */

function corr(wrong, right, why){
  return '<div class="corr">'
    + '<div class="line bad"><span class="mark">&#10007;</span><span class="txt">'+esc(wrong)+'</span></div>'
    + '<div class="line good"><span class="mark">&#10003;</span><span class="txt">'+esc(right)+'</span></div>'
    + (why ? '<div class="line note"><span class="mark">&#8250;</span><span class="txt">'+why+'</span></div>' : '')
    + '</div>';
}

/* ============================================================
   TODAY
   ============================================================ */

function renderToday(){
  const day  = currentDay();
  const plan = planFor(day);
  const w    = WARMUPS[(day - 1) % WARMUPS.length];

  /* --- header line --- */
  const eyebrow = document.getElementById("todayDate");
  if(plan.maintenance){
    eyebrow.innerHTML = 'Session ' + day + ' &middot; Maintenance &middot; revisiting week ' + plan.week.n;
  }else{
    eyebrow.innerHTML = 'Session ' + day + ' of ' + TOTAL_DAYS
      + ' &middot; Week ' + plan.week.n + ', session ' + (plan.slot + 1)
      + ' &middot; ' + esc(plan.kind.label);
  }

  document.getElementById("todayTitle").textContent =
    plan.maintenance ? plan.week.title : plan.week.title;

  document.getElementById("todayStand").innerHTML =
    '<strong>' + esc(plan.kind.label) + ' day.</strong> ' + esc(plan.kind.note)
    + ' Everything below gets <em>spoken</em>, not read silently.';

  /* --- week banner --- */
  document.getElementById("weekBanner").innerHTML =
      '<div class="wk-head">'
    +   '<button type="button" class="wknav" data-week="' + (plan.week.n - 1) + '"'
    +     (plan.week.n <= 1 ? ' disabled' : '') + ' aria-label="Previous week">\u2039</button>'
    +   '<span class="wk-n">Week ' + plan.week.n + ' / ' + WEEKS.length + '</span>'
    +   '<button type="button" class="wknav" data-week="' + (plan.week.n + 1) + '"'
    +     (plan.week.n >= WEEKS.length ? ' disabled' : '') + ' aria-label="Next week">\u203a</button>'
    +   '<span class="wk-focus">' + esc(plan.week.focus) + '</span>'
    + '</div>'
    + '<p class="wk-why">' + esc(plan.week.why) + '</p>'
    + '<p class="wk-mission"><b>This week at work:</b> ' + esc(plan.week.mission) + '</p>'
    + '<div class="wk-dots">' + WEEKDAYS.map(function(k, i){
        /* Relative to the current session, so maintenance sessions keep
           maintenance numbering instead of dropping you back into the course. */
        const target = plan.day - plan.slot + i;
        const here = i === plan.slot;
        const done = !here && isDone(target);
        return '<button type="button" class="dot' + (done ? ' done' : '') + (here ? ' here' : '') + '"'
             + ' data-day="' + target + '"' + (here ? ' aria-current="step"' : '')
             + ' title="Session ' + target + ': ' + esc(k.label) + '">'
             + esc(k.label) + '</button>';
      }).join('') + '</div>';

  /* --- step 1: warm up --- */
  document.getElementById("warmup").innerHTML =
    '<p style="font-size:19px;line-height:1.5">' + esc(w[0]) + '</p>'
    + (w[1] ? '<p class="standfirst" style="font-size:15px;margin:10px 0 0">' + esc(w[1]) + '</p>' : '');

  /* --- step 2: the week's pattern --- */
  const pid = plan.week.patterns[plan.slot % plan.week.patterns.length];
  const p   = PATTERNS.filter(function(x){ return x.id === pid; })[0] || PATTERNS[0];
  document.getElementById("patternToday").innerHTML =
      '<h4 style="font-size:18px;letter-spacing:-.02em;margin-bottom:6px">' + esc(p.name) + '</h4>'
    + '<p class="standfirst" style="font-size:16px;margin-bottom:16px">' + esc(p.rule) + '</p>'
    + p.ex.map(function(e){ return corr(e[0], e[1], ""); }).join("");

  /* --- step 3: five drills --- */
  document.getElementById("todayDrills").innerHTML =
    drillsFor(plan).map(function(d, i){ return drillHTML(d, "t" + i, i + 1); }).join("");
  document.getElementById("drillsNote").textContent =
    plan.slot >= 3 || plan.maintenance
      ? "Mixed with patterns from earlier weeks. This is the part that makes them stick."
      : "All on this week's pattern. Say each broken sentence out loud, fix it out loud, then reveal.";

  /* --- step 4: speaking turn --- */
  const secs = plan.week.seconds;
  document.getElementById("todayPrompt").textContent = PROMPTS[(day - 1) % PROMPTS.length];
  document.getElementById("speakLen").textContent = Math.round(secs / 60 * 10) / 10 + " min";
  setTimerLength(secs);

  /* --- step 5: the week's phrasebook set --- */
  const set = PHRASES.filter(function(x){ return x.cat === plan.week.phrase; })[0] || PHRASES[0];
  document.getElementById("phraseSetName").textContent = set.cat;
  document.getElementById("todayPhrases").innerHTML =
    rotate(set.lines, day, 5, 4).map(function(l){
      return '<div class="corr" style="gap:3px">'
        + '<div class="line good"><span class="mark">&#8226;</span><span class="txt">' + esc(l[0]) + '</span></div>'
        + (l[1] ? '<div class="line note"><span class="mark"></span><span class="txt">' + esc(l[1]) + '</span></div>' : '')
        + '</div>';
    }).join("");

  /* --- step 6: words --- */
  document.getElementById("todayWords").innerHTML =
    rotate(WORDS, day, 11, 5).map(function(x){
      return '<div class="corr" style="gap:3px">'
        + '<div class="line good"><span class="mark">&#8226;</span><span class="txt">' + esc(x[0]) + '</span></div>'
        + '<div class="line note"><span class="mark"></span><span class="txt">' + x[2] + '</span></div>'
        + '</div>';
    }).join("");

  /* --- shadow day gets the week's script --- */
  const shadowCard = document.getElementById("shadowCard");
  if(plan.slot === 3 || plan.maintenance){
    const sc = SCRIPTS[plan.week.script];
    shadowCard.style.display = "";
    document.getElementById("todayScript").innerHTML =
        '<p class="setting">' + esc(sc.title) + ' &mdash; ' + esc(sc.setting) + '</p>'
      + sc.turns.map(function(t){
          const you = t[0] === "YOU";
          return '<div class="turn' + (you ? ' you' : '') + '"><span class="who">' + esc(t[0]) + '</span>'
               + '<span class="said">' + esc(t[1]) + '</span></div>';
        }).join("");
  }else{
    shadowCard.style.display = "none";
  }

  updateFinish();
}

function updateFinish(){
  const day  = currentDay();
  const btn  = document.getElementById("finishBtn");
  const back = document.getElementById("backBtn");
  const done = isDone(day);

  btn.dataset.day  = day;
  btn.dataset.mode = done ? "next" : "finish";
  btn.textContent  = done ? "Next session \u203a" : "Finish session " + day;

  back.style.display = day > FIRST ? "" : "none";
  back.textContent = "Previous session";
}

document.getElementById("finishBtn").addEventListener("click", function(){
  const day = parseInt(this.dataset.day, 10);

  if(this.dataset.mode === "next"){ gotoSession(day + 1); return; }

  if(day + 1 > progress) progress = day + 1;
  viewing = null;
  saveProgress();
  renderToday(); renderStats(); renderProgramme(); jumpTop();
  flash("Session " + day + " done. Session " + currentDay() + " is ready.");
});

document.getElementById("backBtn").addEventListener("click", function(){
  gotoSession(currentDay() - 1);
});

function jumpTop(){
  window.scrollTo({ top: 0, behavior: "instant" });
}

let flashTimer = null;
function flash(msg){
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(flashTimer);
  flashTimer = setTimeout(function(){ el.classList.remove("show"); }, 3200);
}


/* The five week pills are navigation, not decoration: clicking one jumps to
   that session. Landing on the session you have actually reached leaves
   preview mode; anything else is a preview and records nothing. */
document.getElementById("weekBanner").addEventListener("click", function(e){
  const wknav = e.target.closest(".wknav");
  if(wknav && !wknav.disabled){
    const w = parseInt(wknav.dataset.week, 10);
    if(w >= 1 && w <= WEEKS.length){
      gotoSession((w - 1) * WEEKDAYS.length + 1 + planFor(currentDay()).slot);
    }
    return;
  }
  const dot = e.target.closest(".dot");
  if(!dot) return;
  const target = parseInt(dot.dataset.day, 10);
  if(!target) return;
  gotoSession(target);
});

/* Left/right arrows move between the five pills without leaving the keyboard. */
document.getElementById("weekBanner").addEventListener("keydown", function(e){
  if(e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const dot = e.target.closest(".dot");
  if(!dot) return;
  const all = [].slice.call(document.querySelectorAll(".wk-dots .dot"));
  const i = all.indexOf(dot) + (e.key === "ArrowRight" ? 1 : -1);
  if(i < 0 || i >= all.length) return;
  e.preventDefault();
  all[i].click();
  const after = document.querySelectorAll(".wk-dots .dot")[i];
  if(after) after.focus();
});

/* Jump to any session, holding the scroll position. The pills sit below the fold,
   and scrolling to the top made it look as though nothing had happened. */
function gotoSession(target){
  if(!target || target < 1) return;
  const y = window.scrollY;
  viewing = (target === progress) ? null : target;
  renderToday(); renderStats(); renderProgramme();
  window.scrollTo({ top: y, behavior: "instant" });
}

/* ============================================================
   THE 12 WEEKS
   ============================================================ */

function renderProgramme(){
  const done = completedCount();
  const cur  = planFor(currentDay());

  document.getElementById("progSummary").innerHTML =
      '<div class="prog-bar"><span style="width:' + Math.min(100, done / TOTAL_DAYS * 100) + '%"></span></div>'
    + '<p class="prog-line">' + done + ' of ' + TOTAL_DAYS + ' sessions done'
    + (done >= TOTAL_DAYS
        ? ' &middot; course finished, you are in maintenance mode'
        : ' &middot; ' + (TOTAL_DAYS - done) + ' to go') + '</p>';

  document.getElementById("weekList").innerHTML = WEEKS.map(function(w){
    const first = (w.n - 1) * WEEKDAYS.length + 1;
    let wDone = 0;
    for(let i = 0; i < WEEKDAYS.length; i++) if(isDone(first + i)) wDone++;
    const here  = w.n === cur.week.n;
    return '<div class="wkcard' + (here ? ' here' : '') + (wDone === 5 ? ' complete' : '') + '">'
      + '<div class="wkcard-head">'
      +   '<span class="wkcard-n">Week ' + w.n + '</span>'
      +   '<h3>' + esc(w.title) + '</h3>'
      +   '<span class="wkcard-state">' + (wDone === 5 ? 'Done' : wDone > 0 ? wDone + '/5' : 'Days ' + first + '&ndash;' + (first + 4)) + '</span>'
      + '</div>'
      + '<p class="wkcard-focus">' + esc(w.focus) + '</p>'
      + '<p class="wkcard-why">' + esc(w.why) + '</p>'
      + '<p class="wkcard-mission"><b>Mission:</b> ' + esc(w.mission) + '</p>'
      + '<div class="wkcard-days">' + WEEKDAYS.map(function(k, i){
          const d = first + i;
          const isNow = d === cur.day;
          return '<button class="daybtn' + (isDone(d) ? ' done' : '') + (isNow ? ' now' : '')
               + '" data-day="' + d + '">'
               + '<b>' + d + '</b>' + esc(k.label) + '</button>';
        }).join('') + '</div>'
      + '<p class="wkcard-meta">Phrasebook: ' + esc(w.phrase)
      + ' &middot; Script: ' + esc(SCRIPTS[w.script].title)
      + ' &middot; Speaking: ' + (w.seconds / 60) + ' min</p>'
      + '</div>';
  }).join("");
}

document.getElementById("weekList").addEventListener("click", function(e){
  const b = e.target.closest(".daybtn");
  if(!b) return;
  const d = parseInt(b.dataset.day, 10);
  viewing = (d === progress) ? null : d;
  saveProgress(); renderToday(); renderProgramme(); go("today");
});

/* ============================================================
   TIMER
   ============================================================ */

let tFull = 90, tLeft = 90, tId = null;
const clockEl = document.getElementById("clock");
const timerBtn = document.getElementById("timerBtn");

/* The speaking turn gets longer as the programme progresses: 90s, then 2 min, then 3. */
function setTimerLength(secs){
  tFull = secs;
  if(!tId){ tLeft = secs; paintClock(); }
}

function paintClock(){
  clockEl.textContent = Math.floor(tLeft/60)+":"+String(tLeft%60).padStart(2,"0");
}
function stopTimer(){
  clearInterval(tId); tId = null;
  timerBtn.textContent = "Start";
  clockEl.classList.remove("run");
}
timerBtn.addEventListener("click", function(){
  if(tId){ stopTimer(); return; }
  if(tLeft <= 0) tLeft = tFull;
  timerBtn.textContent = "Pause";
  clockEl.classList.add("run");
  tId = setInterval(function(){
    tLeft--; paintClock();
    if(tLeft <= 0){ stopTimer(); clockEl.textContent = "Time"; }
  }, 1000);
});
document.getElementById("timerReset").addEventListener("click", function(){
  stopTimer(); tLeft = tFull; paintClock();
});
paintClock();

/* ============================================================
   DRILLS
   ============================================================ */

function drillHTML(d, id, n){
  return '<div class="drill" data-id="'+id+'">'
    + '<div class="qn"><span>Drill '+n+'</span><span class="tag">'+esc(d.t)+'</span></div>'
    + '<p class="q">'+esc(d.w)+'</p>'
    + '<button class="reveal">Reveal the fix</button>'
    + '<div class="a">'
    +   corr(d.w, d.r, esc(d.y))
    + '</div></div>';
}

function bindDrills(root){
  root.addEventListener("click", function(e){
    const rev = e.target.closest(".reveal");
    if(rev){ rev.closest(".drill").classList.add("open"); return; }
  });
}
bindDrills(document.getElementById("todayDrills"));
bindDrills(document.getElementById("drillList"));

/* Filter chips are generated from the data, so adding a pattern needs no code change. */
const TAGS = ["all"].concat(PATTERNS.map(function(p){ return p.id; }));
const TAGNAMES = { all: "All" };
PATTERNS.forEach(function(p){
  /* short chip label: the part of the pattern name before the first comma or verb phrase */
  TAGNAMES[p.id] = p.short || p.name.replace(/^(The |Some |Words |Questions )/, "");
});

let curTag = "all";
const filterRow = document.getElementById("drillFilters");

function paintFilters(){
  filterRow.innerHTML = TAGS.map(function(t){
    const n = t === "all" ? DRILLS.length : DRILLS.filter(function(d){ return d.t === t; }).length;
    return '<button class="chip" data-t="' + t + '" aria-pressed="' + (t === curTag) + '">'
         + esc(TAGNAMES[t] || t) + ' <span class="chip-n">' + n + '</span></button>';
  }).join("");
}
paintFilters();

filterRow.addEventListener("click", function(e){
  const c = e.target.closest(".chip");
  if(!c) return;
  curTag = c.dataset.t;
  paintFilters();
  renderDrills();
});

function renderDrills(){
  const list = curTag==="all" ? DRILLS : DRILLS.filter(function(d){return d.t===curTag;});
  document.getElementById("drillList").innerHTML =
    list.map(function(d,i){ return drillHTML(d, "d"+i, i+1); }).join("")
    || '<p class="standfirst">Nothing in this group.</p>';
}

/* ============================================================
   PATTERNS
   ============================================================ */

document.getElementById("patternList").innerHTML = PATTERNS.map(function(p,i){
  return '<div class="card">'
    + '<div class="card-head"><h3>'+esc(p.name)+'</h3><span class="tick">'+String(i+1).padStart(2,"0")+' / 12</span></div>'
    + '<p class="standfirst" style="font-size:16px;margin-bottom:18px">'+esc(p.rule)+'</p>'
    + p.ex.map(function(e){ return corr(e[0], e[1], ""); }).join("")
    + '</div>';
}).join("");

/* ============================================================
   PHRASEBOOK
   ============================================================ */

const canSpeak = "speechSynthesis" in window;

document.getElementById("phraseList").innerHTML = PHRASES.map(function(s){
  return '<section class="situation">'
    + '<h3>'+esc(s.cat)+'</h3>'
    + '<p class="when">'+esc(s.when)+'</p>'
    + '<ul class="plist">'
    + s.lines.map(function(l){
        return '<li><span class="say">'+esc(l[0])+(l[1]?'<i>'+esc(l[1])+'</i>':'')+'</span>'
          + (canSpeak ? '<button class="hear" title="Hear it" data-say="'+esc(l[0])+'">&#9654;</button>' : '')
          + '</li>';
      }).join("")
    + '</ul></section>';
}).join("");

if(canSpeak){
  document.getElementById("phraseList").addEventListener("click", function(e){
    const b = e.target.closest(".hear");
    if(!b) return;
    try{
      speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(b.dataset.say);
      u.rate = 0.9; u.lang = "en-GB";
      speechSynthesis.speak(u);
    }catch(err){}
  });
}

/* ============================================================
   SCRIPTS
   ============================================================ */

document.getElementById("scriptList").innerHTML = SCRIPTS.map(function(s){
  return '<div class="script">'
    + '<div class="card-head"><h3>'+esc(s.title)+'</h3></div>'
    + '<p class="setting">'+esc(s.setting)+'</p>'
    + s.turns.map(function(t){
        const you = t[0]==="YOU";
        return '<div class="turn'+(you?' you':'')+'"><span class="who">'+esc(t[0])+'</span>'
          + '<span class="said">'+esc(t[1])+'</span></div>';
      }).join("")
    + '</div>';
}).join("");

/* ============================================================
   WORD BANK
   ============================================================ */

let deck = [], di = 0, flipped = false;

function buildDeck(){
  deck = WORDS.map(function(w,i){return i;}).filter(function(i){ return knownWords.indexOf(i) === -1; });
  if(!deck.length) deck = WORDS.map(function(w,i){return i;});
  di = 0; flipped = false;
  paintCard();
}
function paintCard(){
  const idx = deck[di % deck.length];
  const w = WORDS[idx];
  document.getElementById("fTerm").textContent = w[0];
  document.getElementById("fMean").textContent = w[1];
  document.getElementById("fEx").innerHTML = w[2];
  document.getElementById("fMean").classList.toggle("hidden", !flipped);
  document.getElementById("fEx").classList.toggle("hidden", !flipped);
  document.getElementById("fFlip").textContent = flipped ? "Hide" : "Show meaning";
  document.getElementById("deckPos").textContent = "Card "+((di % deck.length)+1)+" / "+deck.length;
  document.getElementById("deckKnown").textContent = "Known "+knownWords.length+" / "+WORDS.length;
}
document.getElementById("fFlip").addEventListener("click", function(){ flipped = !flipped; paintCard(); });
document.getElementById("fAgain").addEventListener("click", function(){ di++; flipped = false; paintCard(); });
document.getElementById("fKnown").addEventListener("click", function(){
  const idx = deck[di % deck.length];
  if(knownWords.indexOf(idx) === -1) knownWords.push(idx);
  saveProgress();
  deck.splice(di % deck.length, 1);
  if(!deck.length){ buildDeck(); return; }
  if(di >= deck.length) di = 0;
  flipped = false; paintCard();
});

document.getElementById("wordGrid").innerHTML = WORDS.map(function(w){
  return '<div class="row"><span class="t">'+esc(w[0])+'</span><span class="m">'+esc(w[1])+'</span></div>';
}).join("");

/* ============================================================
   STATS
   ============================================================ */

function renderStats(){
  document.getElementById("dayN").textContent = Math.min(currentDay(), TOTAL_DAYS);
  document.getElementById("dayLabel").textContent =
    completedCount() >= TOTAL_DAYS ? "course done" : "of " + TOTAL_DAYS;
}

/* ============================================================
   CONTROLS
   ============================================================ */

document.getElementById("themeBtn").addEventListener("click", cycleTheme);
const tb2 = document.getElementById("themeBtn2");
if(tb2) tb2.addEventListener("click", cycleTheme);

(function(){
  const b = document.getElementById("resetBtn");
  b.addEventListener("click", function(){
    if(!confirm("Start the course again from session 1?")) return;
    progress = FIRST;
    viewing = null;
    knownWords.length = 0;
    saveProgress();
    renderToday(); renderStats(); renderProgramme(); buildDeck();
    flash("Back to session 1.");
  });
})();

/* ============================================================
   BOOT
   ============================================================ */

(function labelCounts(){
  const de = document.getElementById("drillEyebrow");
  if(de) de.textContent = DRILLS.length + " corrections";
  const pe = document.getElementById("progEyebrow");
  if(pe) pe.textContent = TOTAL_DAYS + " sessions";
})();

paintThemeBtn();
renderToday();
renderProgramme();
renderDrills();
renderStats();
buildDeck();
go(location.hash.slice(1) || "today");

/* ============================================================
   OFFLINE (service worker)
   ============================================================ */

if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
  window.addEventListener("load", function(){
    navigator.serviceWorker.register("sw.js").catch(function(){});
  });
}
