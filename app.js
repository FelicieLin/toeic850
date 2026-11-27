// ===== 學習進度（存在手機瀏覽器裡） =====
const STORE_KEY = "toeic850-progress";
let state = { known: [], star: [] };
try {
  const saved = JSON.parse(localStorage.getItem(STORE_KEY));
  if (saved) state = { known: saved.known || [], star: saved.star || [] };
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

// ===== 測驗 =====
let qRight = 0, qTotal = 0, qCurrent = null;

function nextQuestion() {
  qCurrent = WORDS[Math.floor(Math.random() * WORDS.length)];
  const wrongs = shuffle(WORDS.filter((w) => w !== qCurrent)).slice(0, 3);
  const options = shuffle([qCurrent, ...wrongs]);
  $("qWord").textContent = qCurrent[0];
  $("qNext").hidden = true;
  const box = $("qChoices");
  box.innerHTML = "";
  options.forEach((opt) => {
    const b = document.createElement("button");
    b.className = "choice";
    b.textContent = opt[2];
    b.onclick = () => answer(b, opt);
    box.appendChild(b);
  });
}

function answer(btn, opt) {
  if (!$("qNext").hidden) return; // 已作答
  qTotal++;
  const ok = opt === qCurrent;
  if (ok) qRight++;
  else toggle("star", qCurrent[0], true); // 答錯自動加入收藏
  btn.classList.add(ok ? "correct" : "wrong");
  [...$("qChoices").children].forEach((b) => {
    if (b.textContent === qCurrent[2]) b.classList.add("correct");
  });
  $("qScore").textContent = `答對 ${qRight} / ${qTotal}` + (ok ? "" : "（錯的字已加入收藏⭐）");
  $("qNext").hidden = false;
  speak(qCurrent[0]);
}
$("qNext").onclick = nextQuestion;
$("qSpeak").onclick = () => qCurrent && speak(qCurrent[0]);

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
  if (confirm("確定要清除所有「已記住」和「收藏」紀錄嗎？")) {
    state = { known: [], star: [] };
    save();
    renderList();
  }
};

// ===== 啟動 =====
updateProgress();
buildDeck();
nextQuestion();

// 離線也能用（PWA）
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
