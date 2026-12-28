// ===== 學習進度（存在手機瀏覽器裡） =====
const STORE_KEY = "toeic850-progress";
let state = { known: [], star: [], levels: {}, listen: true, gWrong: [], gDone: [] };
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
  const [en, p, zh, ex, exZh] = deck[pos];
  $("cWord").textContent = en;
  card.querySelector(".hint").textContent = "點一下看解釋";
  $("cPos").textContent = p;
  $("cMeaning").textContent = zh;
  $("cExample").textContent = exZh ? `${ex}\n${exZh}` : ex;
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
  const [en, p, zh, ex, exZh] = q.w;
  const t = $("pFbTitle");
  t.textContent = ok ? "答對了！🎉" : idx === -1 ? "沒關係，記一下 👇" : "答錯了，這題等一下會再考";
  t.className = "fbTitle " + (ok ? "ok" : "bad");
  $("pFbEn").textContent = en;
  $("pFbZh").textContent = `${p} ${zh}`;
  $("pFbEx").textContent = exZh ? `${ex}\n${exZh}` : ex;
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
  const wb = document.createElement("button");
  wb.className = "gCat wide weakA";
  wb.innerHTML = `<b>📊 我的弱項分析</b><small>三回模擬考錯題排行・一眼判斷法・針對練習</small>`;
  wb.onclick = openWeak;
  box.appendChild(wb);
  const nb = document.createElement("button");
  nb.className = "gCat wide notes";
  nb.innerHTML = `<b>📘 文法重點筆記</b><small>${NOTES.length} 篇：詞性與修飾、連接詞與介系詞、時態…</small>`;
  nb.onclick = () => openNotes();
  box.appendChild(nb);
  const doneOf = (pool) => pool.filter((g) => state.gDone.includes(g.q)).length;
  const doneTxt = (pool) => {
    const d = doneOf(pool);
    return d >= pool.length ? `${pool.length} 題・全部做過 ✓` : `已做 ${d} / ${pool.length} 題`;
  };
  add("🎲 綜合練習", `每回 10 題，先出沒做過的・${doneTxt(GRAMMAR)}`, GRAMMAR, "wide");
  const weakPool = GRAMMAR.filter((g) => g.w);
  add("🎯 我的弱項加強", `依模擬考錯題設計・${doneTxt(weakPool)}`, weakPool, "wide weak");
  const wrongPool = GRAMMAR.filter((g) => state.gWrong.includes(g.q));
  add("❌ 錯題複習", wrongPool.length ? `${wrongPool.length} 題答錯過，答對就會移除` : "目前沒有錯題", wrongPool, "wrongs");
  PASSAGES.forEach((p) => {
    const b = document.createElement("button");
    b.className = "gCat wide p6" + (p.w ? " weak" : "");
    b.innerHTML = p.p7
      ? `<b>📖 Part 7：${p.title}</b><small>閱讀測驗 ${p.qs.length} 題</small>`
      : `<b>${p.w ? "🎯" : "📄"} Part 6：${p.title}</b><small>短文填空 ${p.qs.length} 題（含句子插入題）</small>`;
    b.onclick = () => startPassage(p);
    box.appendChild(b);
  });
  G_CATS.forEach((c) => {
    const pool = GRAMMAR.filter((g) => g.c === c);
    add(c, doneTxt(pool), pool);
  });
}

// Part 5：一回抽 10 題；Part 6：一篇文章 4 題
// 先抽還沒做過的題目，不夠 10 題才補做過的，這樣每題都輪得到
function startGrammar(pool, label) {
  const fresh = shuffle(pool.filter((g) => !state.gDone.includes(g.q)));
  const old = shuffle(pool.filter((g) => state.gDone.includes(g.q)));
  gRun = { mode: "p5", items: [...fresh, ...old].slice(0, 10), i: 0, right: 0, label, picks: [], pool };
  openGPlay();
}
function startPassage(p) {
  gRun = { mode: "p6", passage: p, items: p.qs, i: 0, right: 0, label: p.title, picks: [] };
  openGPlay();
}
function openGPlay() {
  $("gMenu").hidden = true;
  $("gResult").hidden = true;
  $("gPlay").hidden = false;
  showG();
}

// 把文章裡的 {1}{2}… 換成空格或已填入的答案
function passageHTML(p, picks, cur, showFill) {
  return p.en
    .replace(/\{(\d)\}/g, (_, n) => {
      const k = Number(n) - 1, q = p.qs[k];
      if (showFill && picks[k] !== undefined) {
        const cls = picks[k] === q.a ? "ok" : "bad";
        return `<span class="fill ${cls}">${q.o[q.a][0]}</span>`;
      }
      return `<span class="blank${k === cur ? " cur" : ""}">(${n})</span>`;
    })
    .replace(/\n/g, "<br>");
}
const zhPassage = (p) => p.zh.replace(/\{(\d)\}/g, "＿($1)＿").replace(/\n/g, "<br>");

function renderOpts(box, item, picked) {
  box.innerHTML = "";
  item.o.forEach(([t, m], i) => {
    const b = document.createElement("button");
    b.className = "opt";
    let mark = "";
    if (picked !== undefined) {
      b.disabled = true;
      if (i === item.a) { b.classList.add("right"); mark = "<span>✓</span>"; }
      else if (i === picked) { b.classList.add("picked"); mark = "<span>✕</span>"; }
    }
    b.innerHTML = `<span class="mark">${mark}</span><span class="letter">${"ABCD"[i]}</span>` +
      `<span class="txt">${t}${picked !== undefined ? `<small>${m}</small>` : ""}</span>`;
    if (picked === undefined) b.onclick = () => answerG(i);
    box.appendChild(b);
  });
}

function showG() {
  const item = gRun.items[gRun.i];
  const n = gRun.items.length;
  gRun.answered = false;
  $("gCount").textContent = `第 ${gRun.i + 1} / ${n} 題`;
  $("gTag").textContent = gRun.mode === "p5" ? item.c : gRun.passage.p7 ? "Part 7" : item.s ? "句子插入" : "Part 6";
  $("gBar").style.width = (gRun.i / n) * 100 + "%";
  if (gRun.mode === "p5") {
    $("gPassage").hidden = true;
    $("gQ").innerHTML = item.q.replace("____", '<span class="blank">　</span>');
  } else {
    const pass = $("gPassage");
    pass.hidden = false;
    pass.innerHTML = passageHTML(gRun.passage, gRun.picks, gRun.i, true);
    const cur = pass.querySelector(".blank.cur");
    if (cur) pass.scrollTop = cur.offsetTop - pass.offsetTop - 60;
    $("gQ").textContent = item.q ? item.q : item.s ? `選出最適合放進空格 (${gRun.i + 1}) 的句子` : `空格 (${gRun.i + 1}) 應填入：`;
  }
  $("gZh").hidden = true;
  $("gWhy").hidden = true;
  $("gBottom").hidden = true;
  renderOpts($("gChoices"), item);
  window.scrollTo(0, 0);
}

function answerG(pos) {
  if (gRun.answered) return;
  gRun.answered = true;
  const item = gRun.items[gRun.i];
  const ok = pos === item.a;
  gRun.picks[gRun.i] = pos;
  if (ok) gRun.right++;
  renderOpts($("gChoices"), item, pos);

  if (gRun.mode === "p5") {
    const wi = state.gWrong.indexOf(item.q);
    if (ok && wi > -1) state.gWrong.splice(wi, 1); // 錯題答對就移除
    if (!ok && wi === -1) state.gWrong.push(item.q);
    if (!state.gDone.includes(item.q)) state.gDone.push(item.q);
    save();
    $("gQ").innerHTML = item.q.replace("____", `<span class="fill ${ok ? "ok" : "bad"}">${item.o[item.a][0]}</span>`);
    $("gZh").textContent = item.zh;
    $("gZh").hidden = false;
  } else {
    $("gPassage").innerHTML = passageHTML(gRun.passage, gRun.picks, -1, true);
    if (item.zhq) {
      $("gZh").textContent = item.zhq;
      $("gZh").hidden = false;
    }
  }
  $("gWhyText").textContent = item.why;
  // 有對應筆記的分類，顯示「看重點筆記」連結
  const noteCat = gRun.mode === "p5" ? item.c : gRun.passage.p7 ? "閱讀測驗" : null;
  const note = NOTES.find((n) => n.c === noteCat);
  $("gNoteLink").hidden = !note;
  if (note) {
    $("gNoteLink").textContent = `📘 看「${note.t}」重點筆記`;
    $("gNoteLink").onclick = () => openNotes(note.c);
  }
  $("gWhy").hidden = false;
  $("gToggle").textContent = "隱藏詳解";
  $("gBottom").className = "gBottom" + (ok ? "" : " bad");
  $("gMsg").textContent = ok ? "耶！答對了！👏" : "哎呀！答錯囉！";
  $("gNext").textContent = gRun.i + 1 < gRun.items.length ? "下一題" : "看結果";
  $("gBottom").hidden = false;
}

$("gToggle").onclick = () => {
  const hide = !$("gWhy").hidden;
  $("gWhy").hidden = hide;
  if (gRun.mode === "p5" || gRun.items[gRun.i].zhq) $("gZh").hidden = hide;
  [...$("gChoices").querySelectorAll("small")].forEach((s) => (s.style.display = hide ? "none" : ""));
  $("gToggle").textContent = hide ? "顯示詳解" : "隱藏詳解";
};

$("gNext").onclick = () => {
  gRun.i++;
  if (gRun.i < gRun.items.length) return showG();
  $("gBottom").hidden = true;
  $("gPlay").hidden = true;
  $("gResult").hidden = false;
  window.scrollTo(0, 0);
  const n = gRun.items.length, r = gRun.right;
  $("gEmoji").textContent = r === n ? "🏆" : r >= n * 0.8 ? "🎉" : "💪";
  $("gResTitle").textContent = `答對 ${r} / ${n} 題`;
  if (gRun.mode === "p5") {
    $("gResText").textContent = r === n ? "全對！文法很穩" : "答錯的題目已經放進「錯題複習」";
    $("gReview").innerHTML = "";
  } else {
    // Part 6 詳解：完整文章、翻譯、每題解說
    const p = gRun.passage;
    $("gResText").textContent = "下面是完整文章和每一題的詳解";
    let html = `<div class="reviewPassage"><b>原文</b><br>${passageHTML(p, gRun.picks, -1, true)}</div>` +
      `<div class="reviewPassage"><b>中文翻譯</b><br>${zhPassage(p)}</div>`;
    p.qs.forEach((q, k) => {
      html += `<div class="reviewItem"><h3>題目 ${k + 1}</h3>${q.q ? `<p>${q.q}<br><small>${q.zhq}</small></p>` : ""}<div class="opts" id="rv${k}"></div>` +
        `<div class="whyBox"><div class="whyTitle">解說</div>${q.why}</div></div>`;
    });
    $("gReview").innerHTML = html;
    p.qs.forEach((q, k) => renderOpts($("rv" + k), q, gRun.picks[k]));
  }
};
$("gAgain").onclick = () => {
  if (gRun.mode === "p6") return startPassage(gRun.passage);
  const pool = gRun.label.includes("錯題") ? GRAMMAR.filter((g) => state.gWrong.includes(g.q))
    : gRun.label.includes("弱項") ? GRAMMAR.filter((g) => g.w)
    : gRun.label.includes("綜合") ? GRAMMAR : gRun.pool || GRAMMAR.filter((g) => g.c === gRun.label);
  if (pool.length === 0) return $("gBack").onclick();
  startGrammar(pool, gRun.label);
};
// ===== 文法重點筆記 =====
let notesFrom = null; // 從哪裡打開筆記（menu 或 play），關閉時回到原處
function openNotes(cat) {
  notesFrom = !$("gWeak").hidden ? "weak" : $("gPlay").hidden ? "menu" : "play";
  if (notesFrom === "play") gRun.scrollY = window.scrollY;
  $("gWeak").hidden = true;
  $("gMenu").hidden = true;
  $("gPlay").hidden = true;
  $("gBottom").hidden = true;
  $("gNotes").hidden = false;
  const list = $("gNotesList");
  list.innerHTML = "";
  let target = null;
  NOTES.forEach((n) => {
    const d = document.createElement("details");
    d.className = "note";
    d.innerHTML = `<summary>${n.t}</summary><div class="body">${n.h}</div>`;
    if (cat && n.c === cat) { d.open = true; target = d; }
    list.appendChild(d);
  });
  // 捲到 ✕ 返回鍵剛好在分頁列下方的位置
  window.scrollTo(0, Math.max(0, $("gNotes").getBoundingClientRect().top + window.scrollY - 50));
}
$("gNotesBack").onclick = () => {
  $("gNotes").hidden = true;
  if (notesFrom === "play") {
    $("gPlay").hidden = false;
    $("gBottom").hidden = false;
    window.scrollTo(0, gRun.scrollY || 0);
  } else if (notesFrom === "weak") {
    $("gWeak").hidden = false;
    window.scrollTo(0, weakScrollY || 0);
  } else {
    $("gMenu").hidden = false;
  }
};

// ===== 我的弱項分析 =====
let weakScrollY = 0;
const weakTotal = (w) => Object.values(w.hits).reduce((s, a) => s + a.length, 0);
function openWeak() {
  $("gMenu").hidden = true;
  $("gWeak").hidden = false;
  const body = $("gWeakBody");
  const maxT = Math.max(...TESTS.map((t) => t.p5 + t.p6));
  let html = `<div class="wCard"><h4>📉 三回錯題數</h4>` +
    TESTS.map((t) => {
      const n = t.p5 + t.p6;
      return `<div class="wTrend"><span>${t.name}</span><div class="wBar"><i style="width:${(n / maxT) * 100}%"></i></div><b>${n}</b></div>` +
        `<div class="wSub">Part 5 錯 ${t.p5}／30・Part 6 錯 ${t.p6}／16</div>`;
    }).join("") +
    `<p class="wTip">✅ 錯題從 28 → 27 → 21，Part 6 進步最多。<br>⚠️ <b>分詞</b>和<b>句子插入題</b>三回都有錯，最需要加強。</p></div>`;
  html += `<div class="wCard"><h4>⚡ 一眼判斷：先看選項決定題型</h4>${WEAK_FLOW}</div>`;
  html += `<h4 class="wHead">🏆 弱項排行（點開看判斷法）</h4>`;
  body.innerHTML = html;

  const sorted = [...WEAK].sort((a, b) => weakTotal(b) - weakTotal(a));
  const max = weakTotal(sorted[0]);
  sorted.forEach((w, i) => {
    const total = weakTotal(w);
    const pool = GRAMMAR.filter((g) => w.cats.includes(g.c));
    const nowWrong = pool.filter((g) => state.gWrong.includes(g.q)).length;
    const repeat = Object.keys(w.hits).length === 3;
    const d = document.createElement("details");
    d.className = "note wItem";
    d.innerHTML =
      `<summary><span class="wRank">${i + 1}</span><span class="wTitle">${w.t}${repeat ? ' <em class="wRep">三回都錯</em>' : ""}</span>` +
      `<span class="wCount">錯 ${total} 題</span><div class="wBar small"><i style="width:${(total / max) * 100}%"></i></div></summary>` +
      `<div class="body"><div class="wHits">` +
      Object.entries(w.hits).map(([t, a]) => `<span><b>${t}</b> ${a.join(", ")}</span>`).join("") +
      `</div>${w.h}` +
      (nowWrong ? `<p class="wNow">📱 APP 練習中，這類目前還有 <b>${nowWrong}</b> 題答錯沒複習</p>` : "") +
      `<div class="wBtns"><button class="wPractice">▶ 練這個弱項</button><button class="wNote">📘 看筆記</button></div></div>`;
    d.querySelector(".wNote").onclick = () => { weakScrollY = window.scrollY; openNotes(w.note); };
    d.querySelector(".wPractice").onclick = () => {
      $("gWeak").hidden = true;
      if (w.p6) {
        const ps = PASSAGES.filter((p) => p.w);
        startPassage(ps[Math.floor(Math.random() * ps.length)]);
      } else {
        startGrammar(pool, "📊 " + w.t);
      }
    };
    body.appendChild(d);
  });
  window.scrollTo(0, Math.max(0, $("gWeak").getBoundingClientRect().top + window.scrollY - 50));
}
$("gWeakBack").onclick = () => {
  $("gWeak").hidden = true;
  $("gMenu").hidden = false;
};

$("gBack").onclick = $("gQuit").onclick = () => {
  $("gPlay").hidden = true;
  $("gResult").hidden = true;
  $("gBottom").hidden = true;
  $("gNotes").hidden = true;
  $("gWeak").hidden = true;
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
