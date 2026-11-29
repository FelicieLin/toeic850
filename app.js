// ===== 學習進度（存在手機瀏覽器裡） =====
const STORE_KEY = "toeic850-progress";
let state = { known: [], star: [], levels: {}, listen: true, gWrong: [] };
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY));
  if (saved) state = { ...state, ...saved };
} catch (e) {}

function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  updateProgress();
}
function toggle(listName, word, on) {
  const list = state[listName];
  const i = list.indexOf(word);
  if (on === undefined) on = i === -1;
  if (on && i === -1) list.push(word);
  if (!on && i !== -1) list.splice(i, 1);
  save();
}
function updateProgress() {
  document.getElementById("progress").textContent =
    `已記住 ${state.known.length} / ${WORDS.length}`;
}

const $ = (id) => document.getElementById(id);
const shuffle = (arr) => {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

// ===== 發音 =====
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.9;
  speechSynthesis.speak(u);
}

// ===== 分頁切換 =====
document.querySelectorAll(".tab").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".tab").forEach((b) => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    btn.classList.add("active");
    $(btn.dataset.view).classList.add("active");
    if (btn.dataset.view === "list") renderList();
    if (btn.dataset.view === "cards") buildDeck();
    if (btn.dataset.view === "levels") renderLevels();
    if (btn.dataset.view === "grammar" && !$("gMenu").hidden) renderGMenu();
  };
});

// ===== 字卡 =====
let filter = "todo";
let deck = [];
let pos = 0;

function buildDeck() {
  let pool = WORDS;
  if (filter === "todo") pool = WORDS.filter((w) => !state.known.includes(w[0]));
  if (filter === "star") pool = WORDS.filter((w) => state.star.includes(w[0]));
  deck = shuffle(pool);
  pos = 0;
  showCard();
}

function showCard() {
  const card = $("card");
  card.classList.remove("flipped");
  if (deck.length === 0 || pos >= deck.length) {
    const msg = filter === "star" ? "還沒有收藏的單字" : "🎉 這一輪全部看完了！";
    $("cWord").textContent = msg;
    card.querySelector(".hint").textContent = "換個篩選，或點「再看一次」重新洗牌";
    $("cCounter").textContent = "";
    $("btnStar").textContent = "☆";
    return;
  }
  const [en, p, zh, ex] = deck[pos];
  $("cWord").textContent = en;
  card.querySelector(".hint").textContent = "點一下看解釋";
  $("cPos").textContent = p;
  $("cMeaning").textContent = zh;
  $("cExample").textContent = ex;
  $("cCounter").textContent = `${pos + 1} / ${deck.length}`;
  $("btnStar").textContent = state.star.includes(en) ? "⭐" : "☆";
}

$("card").onclick = () => {
  if (deck[pos]) $("card").classList.toggle("flipped");
};
$("btnSpeak").onclick = () => deck[pos] && speak(deck[pos][0]);
$("btnStar").onclick = () => {
  if (!deck[pos]) return;
  toggle("star", deck[pos][0]);
  $("btnStar").textContent = state.star.includes(deck[pos][0]) ? "⭐" : "☆";
};
$("btnKnown").onclick = () => {
  if (!deck[pos]) return;
  toggle("known", deck[pos][0], true);
  pos++;
  showCard();
};
$("btnAgain").onclick = () => {
  if (!deck[pos]) return buildDeck();
  // 不熟的字放回後面再出現一次
  deck.push(deck[pos]);
  pos++;
  showCard();
};
document.querySelectorAll(".filter").forEach((btn) => {
  btn.onclick = () => {
    document.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    filter = btn.dataset.filter;
    buildDeck();
  };
});

// ===== 關卡 =====
const PER_LEVEL = 10;
const LEVEL_COUNT = Math.ceil(WORDS.length / PER_LEVEL);
const levelWords = (i) => WORDS.slice(i * PER_LEVEL, (i + 1) * PER_LEVEL);
const starText = (n) => "★".repeat(n) + "☆".repeat(3 - n);

function renderLevels() {
  const grid = $("levelGrid");
  grid.innerHTML = "";
  for (let i = 0; i < LEVEL_COUNT; i++) {
    const best = state.levels[i] || 0;
    const b = document.createElement("button");
    b.className = "levelBtn" + (best ? " done" : "");
    b.innerHTML = `<span class="lbl">第</span><span class="num">${i + 1}</span><span class="lbl">關</span><span class="stars">${best ? starText(best) : ""}</span>`;
    b.onclick = () => startLevel(i);
    grid.appendChild(b);
  }
}

// 題型：1 看英文選中文　2 看中文選英文　3 聽發音選中文　4 看中文聽 ABC 選發音
let play = null;

function startLevel(i) {
  const words = levelWords(i);
  const types = state.listen ? [1, 2, 3, 4] : [1, 2];
  let queue = [];
  words.forEach((w) => {
    shuffle(types).slice(0, 2).forEach((t) => queue.push({ w, t }));
  });
  queue = shuffle(queue);
  // 盡量避免同一個字連續出現
  for (let k = 1; k < queue.length; k++) {
    if (queue[k].w === queue[k - 1].w) {
      const j = queue.findIndex((q, idx) => idx > k && q.w !== queue[k].w);
      if (j > -1) [queue[k], queue[j]] = [queue[j], queue[k]];
    }
  }
  play = { level: i, words, queue, done: 0, wrong: new Set(), current: null, answered: false };
  $("pTitle").textContent = `第 ${i + 1} 關`;
  const bar = $("pBar"); // 進度條直接歸零，不要倒退動畫
  bar.style.transition = "none";
  bar.style.width = "0";
  void bar.offsetWidth;
  bar.style.transition = "";
  $("pQuestion").hidden = false;
  $("pResult").hidden = true;
  $("play").hidden = false;
  document.body.style.overflow = "hidden";
  nextQ();
}

function closePlay() {
  $("play").hidden = true;
  document.body.style.overflow = "";
  speechSynthesis && speechSynthesis.cancel();
  renderLevels();
}

function pickOptions(target) {
  let pool = play.words.filter((w) => w !== target);
  if (pool.length < 2) pool = WORDS.filter((w) => w !== target);
  return shuffle([target, ...shuffle(pool).slice(0, 2)]);
}

function nextQ() {
  if (play.queue.length === 0) return showResult();
  let q = play.queue.shift();
  // 關掉聽力後，把聽力題換成文字題
  if (!state.listen && q.t > 2) q = { w: q.w, t: q.t === 3 ? 1 : 2 };
  play.current = q;
  play.answered = false;
  const [en, , zh] = q.w;
  const total = play.done + play.queue.length + 1;
  $("pBar").style.width = (play.done / total) * 100 + "%";
  $("pHeart").className = "heart" + (state.star.includes(en) ? " on" : "");
  $("pHeart").textContent = state.star.includes(en) ? "♥" : "♡";
  $("pFeedback").hidden = true;
  $("pUnsure").hidden = false;

  const prompt = $("pPrompt");
  const audioRow = $("pAudioRow");
  const box = $("pChoices");
  prompt.className = "prompt";
  audioRow.innerHTML = "";
  box.innerHTML = "";
  const opts = pickOptions(q.w);
  q.opts = opts;

  const addChoice = (label, idx) => {
    const b = document.createElement("button");
    b.className = "choice";
    b.textContent = label;
    b.dataset.idx = idx;
    b.onclick = () => answerQ(idx);
    box.appendChild(b);
  };
  const audioBtn = (word, label, big) => {
    const b = document.createElement("button");
    b.className = "audioBtn" + (big ? " big" : "");
    b.innerHTML = `<span>🔊</span>${label ? `<span>${label}</span>` : ""}`;
    b.onclick = () => {
      document.querySelectorAll(".audioBtn").forEach((x) => x.classList.remove("playing"));
      b.classList.add("playing");
      speak(word);
    };
    audioRow.appendChild(b);
    return b;
  };

  if (q.t === 1) {
    prompt.textContent = en;
    audioBtn(en);
    opts.forEach((o, i) => addChoice(o[2], i));
    speak(en);
  } else if (q.t === 2) {
    prompt.textContent = zh;
    prompt.classList.add("zh");
    opts.forEach((o, i) => addChoice(o[0], i));
  } else if (q.t === 3) {
    prompt.textContent = "";
    audioBtn(en, "", true).click();
    opts.forEach((o, i) => addChoice(o[2], i));
  } else {
    prompt.textContent = zh;
    prompt.classList.add("zh");
    const L = ["A", "B", "C"];
    opts.forEach((o, i) => audioBtn(o[0], L[i]));
    opts.forEach((o, i) => addChoice(L[i], i));
  }
}

function answerQ(idx) {
  if (play.answered) return;
  play.answered = true;
  const q = play.current;
  const right = q.opts.indexOf(q.w);
  const ok = idx === right;
  [...$("pChoices").children].forEach((b) => {
    const i = Number(b.dataset.idx);
    if (i === right) b.classList.add("correct");
    else if (i === idx) b.classList.add("wrong");
  });
  if (ok) {
    play.done++;
  } else {
    play.wrong.add(q.w);
    toggle("star", q.w[0], true); // 答錯自動收藏
    // 這關後面再考一次（換成看英文選中文）
    play.queue.push({ w: q.w, t: 1 });
  }
  const [en, p, zh, ex] = q.w;
  const t = $("pFbTitle");
  t.textContent = ok ? "答對了！🎉" : idx === -1 ? "沒關係，記一下 👇" : "答錯了，這題等一下會再考";
  t.className = "fbTitle " + (ok ? "ok" : "bad");
  $("pFbEn").textContent = en;
  $("pFbZh").textContent = `${p} ${zh}`;
  $("pFbEx").textContent = ex;
  $("pUnsure").hidden = true;
  $("pFeedback").hidden = false;
  $("pHeart").className = "heart" + (state.star.includes(en) ? " on" : "");
  $("pHeart").textContent = state.star.includes(en) ? "♥" : "♡";
  speak(en);
  $("pFeedback").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function showResult() {
  $("pBar").style.width = "100%";
  const wrongCount = play.wrong.size;
  const stars = wrongCount === 0 ? 3 : wrongCount <= 2 ? 2 : 1;
  state.levels[play.level] = Math.max(state.levels[play.level] || 0, stars);
  save();
  $("pQuestion").hidden = true;
  $("pResult").hidden = false;
  $("rEmoji").textContent = stars === 3 ? "🏆" : stars === 2 ? "🎉" : "💪";
  $("rTitle").textContent = `第 ${play.level + 1} 關完成！ ${starText(stars)}`;
  $("rScore").textContent = wrongCount === 0 ? "全部答對，太厲害了！" : `有 ${wrongCount} 個字答錯過（已加入收藏 ⭐）`;
  $("rWrong").innerHTML = wrongCount
    ? `<div class="wrongList">${[...play.wrong].map((w) => `<div><b>${w[0]}</b>　${w[2]}</div>`).join("")}</div>`
    : "";
  $("rNext").hidden = play.level + 1 >= LEVEL_COUNT;
}

$("pUnsure").onclick = () => answerQ(-1);
$("pNext").onclick = nextQ;
$("pClose").onclick = () => {
  if ($("pResult").hidden && !confirm("確定要離開這一關嗎？進度不會保存。")) return;
  closePlay();
};
$("pHeart").onclick = () => {
  const en = play.current.w[0];
  toggle("star", en);
  $("pHeart").className = "heart" + (state.star.includes(en) ? " on" : "");
  $("pHeart").textContent = state.star.includes(en) ? "♥" : "♡";
};
$("pFbSpeak").onclick = () => speak(play.current.w[0]);
function updateEar() {
  $("pEar").classList.toggle("off", !state.listen);
}
$("pEar").onclick = () => {
  state.listen = !state.listen;
  save();
  updateEar();
  alert(state.listen ? "已開啟聽力題 🎧" : "已關閉聽力題（不方便出聲時使用）");
};
$("rNext").onclick = () => startLevel(play.level + 1);
$("rBack").onclick = closePlay;

// ===== 文法（Part 5） =====
const G_CATS = [...new Set(GRAMMAR.map((g) => g.c))];
let gRun = null;

function renderGMenu() {
  const box = $("gCats");
  box.innerHTML = "";
  const add = (label, sub, pool, cls) => {
    const b = document.createElement("button");
    b.className = "gCat" + (cls ? " " + cls : "");
    b.innerHTML = `<b>${label}</b><small>${sub}</small>`;
    b.disabled = pool.length === 0;
    b.onclick = () => startGrammar(pool, label);
    box.appendChild(b);
  };
  add("🎲 綜合練習", `從全部 ${GRAMMAR.length} 題隨機抽 10 題`, GRAMMAR, "wide");
  const wrongPool = GRAMMAR.filter((g) => state.gWrong.includes(g.q));
  add("❌ 錯題複習", wrongPool.length ? `${wrongPool.length} 題答錯過，答對就會移除` : "目前沒有錯題", wrongPool, "wrongs");
  G_CATS.forEach((c) => {
    const pool = GRAMMAR.filter((g) => g.c === c);
    add(c, `${pool.length} 題`, pool);
  });
}

function startGrammar(pool, label) {
  gRun = { list: shuffle(pool).slice(0, 10), i: 0, right: 0, label };
  $("gMenu").hidden = true;
  $("gResult").hidden = true;
  $("gPlay").hidden = false;
  showG();
}

function showG() {
  const g = gRun.list[gRun.i];
  // 選項也打亂，記住正確答案的新位置
  const order = shuffle([0, 1, 2, 3]);
  gRun.order = order;
  gRun.answered = false;
  $("gCount").textContent = `第 ${gRun.i + 1} / ${gRun.list.length} 題`;
  $("gTag").textContent = g.c;
  $("gBar").style.width = (gRun.i / gRun.list.length) * 100 + "%";
  $("gQ").innerHTML = g.q.replace("____", '<span class="blank">____</span>');
  $("gFeedback").hidden = true;
  const box = $("gChoices");
  box.innerHTML = "";
  order.forEach((orig, pos) => {
    const b = document.createElement("button");
    b.className = "choice";
    b.innerHTML = `<b>(${"ABCD"[pos]})</b>${g.o[orig]}`;
    b.onclick = () => answerG(pos);
    box.appendChild(b);
  });
}

function answerG(pos) {
  if (gRun.answered) return;
  gRun.answered = true;
  const g = gRun.list[gRun.i];
  const rightPos = gRun.order.indexOf(g.a);
  const ok = pos === rightPos;
  [...$("gChoices").children].forEach((b, i) => {
    if (i === rightPos) b.classList.add("correct");
    else if (i === pos) b.classList.add("wrong");
  });
  const wi = state.gWrong.indexOf(g.q);
  if (ok) {
    gRun.right++;
    if (wi > -1) state.gWrong.splice(wi, 1); // 錯題答對就移除
  } else if (wi === -1) {
    state.gWrong.push(g.q);
  }
  save();
  $("gFbTitle").textContent = ok ? "答對了！🎉" : `答錯了，正確答案是 (${"ABCD"[rightPos]}) ${g.o[g.a]}`;
  $("gFbTitle").className = "fbTitle " + (ok ? "ok" : "bad");
  $("gQ").innerHTML = g.q.replace("____", `<span class="blank">${g.o[g.a]}</span>`);
  $("gFbZh").textContent = g.zh;
  $("gFbWhy").textContent = "💡 " + g.why;
  $("gNext").textContent = gRun.i + 1 < gRun.list.length ? "下一題" : "看結果";
  $("gFeedback").hidden = false;
  $("gFeedback").scrollIntoView({ behavior: "smooth", block: "nearest" });
}

$("gNext").onclick = () => {
  gRun.i++;
  if (gRun.i < gRun.list.length) return showG();
  $("gPlay").hidden = true;
  $("gResult").hidden = false;
  const n = gRun.list.length, r = gRun.right;
  $("gEmoji").textContent = r === n ? "🏆" : r >= n * 0.8 ? "🎉" : "💪";
  $("gResTitle").textContent = `答對 ${r} / ${n} 題`;
  $("gResText").textContent = r === n ? "全對！文法很穩" : "答錯的題目已經放進「錯題複習」";
};
$("gAgain").onclick = () => {
  const pool = gRun.label.includes("錯題") ? GRAMMAR.filter((g) => state.gWrong.includes(g.q))
    : gRun.label.includes("綜合") ? GRAMMAR : GRAMMAR.filter((g) => g.c === gRun.label);
  if (pool.length === 0) return $("gBack").onclick();
  startGrammar(pool, gRun.label);
};
$("gBack").onclick = $("gQuit").onclick = () => {
  $("gPlay").hidden = true;
  $("gResult").hidden = true;
  $("gMenu").hidden = false;
  renderGMenu();
};

// ===== 單字表 =====
function renderList() {
  const q = $("search").value.trim().toLowerCase();
  const ul = $("wordList");
  ul.innerHTML = "";
  const items = WORDS.filter((w) => !q || w[0].includes(q) || w[2].includes(q));
  if (items.length === 0) {
    ul.innerHTML = '<li class="empty">找不到單字</li>';
    return;
  }
  items.forEach(([en, p, zh]) => {
    const li = document.createElement("li");
    const known = state.known.includes(en);
    li.innerHTML = `
      <button class="say">🔊</button>
      <div class="info">
        <div class="en">${en} <span class="known">${known ? "✓ 已記住" : ""}</span></div>
        <div class="zh">${p} ${zh}</div>
      </div>
      <button class="st">${state.star.includes(en) ? "⭐" : "☆"}</button>`;
    li.querySelector(".say").onclick = () => speak(en);
    li.querySelector(".st").onclick = (e) => {
      toggle("star", en);
      e.target.textContent = state.star.includes(en) ? "⭐" : "☆";
    };
    ul.appendChild(li);
  });
}
$("search").oninput = renderList;
$("btnReset").onclick = () => {
  if (confirm("確定要清除所有「已記住」、「收藏」和關卡紀錄嗎？")) {
    state = { known: [], star: [], levels: {}, listen: state.listen, gWrong: [] };
    save();
    renderList();
  }
};

// ===== 啟動 =====
updateProgress();
buildDeck();
renderLevels();
renderGMenu();
updateEar();

// 離線也能用（PWA）
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
