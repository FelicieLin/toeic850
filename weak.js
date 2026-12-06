// 我的弱項分析：依三回模擬考（TEST 1、2、3）錯題整理
// hits：各回錯的題號；cats：練習時抽哪些分類；note：對應筆記分類；p6：是否練 Part 6 短文
const TESTS = [
  { name: "TEST 2", p5: 18, p6: 10 },
  { name: "TEST 3", p5: 17, p6: 10 },
  { name: "TEST 1", p5: 15, p6: 6 },
];

// 總流程：先看「選項」判斷題型
const WEAK_FLOW = `
<table>
<tr><th>四個選項長這樣</th><th>題型</th><th>先看哪裡</th></tr>
<tr><td>同一個字的不同詞性<br><small>expert 專家／expertise 專業知識／expertly 熟練地</small></td><td>詞性題</td><td>空格<b>前後各一個字</b></td></tr>
<tr><td>-ing／p.p.／動詞 混在一起<br><small>informing／informed／inform（通知）</small></td><td>分詞或動詞題</td><td>先找句子的<b>主要動詞</b></td></tr>
<tr><td>介系詞＋連接詞混在一起<br><small>despite 儘管（介系詞）／even though 即使（連接詞）</small></td><td>連接詞 vs 介系詞</td><td>空格<b>後面</b>是名詞還是子句</td></tr>
<tr><td>同詞性、不同意思的字<br><small>objection 反對／preference 偏好</small></td><td>字彙題</td><td>空格旁的<b>搭配詞</b>，再看句中線索</td></tr>
<tr><td>四個完整句子</td><td>句子插入題</td><td><b>前一句＋後一句</b>的關鍵字</td></tr>
</table>`;

const WEAK = [
  {
    t: "字彙題與前後文線索",
    hits: { "TEST 1": [104, 111, 116, 135, 142], "TEST 2": [106, 111, 113, 116, 119, 122, 127, 130, 139], "TEST 3": [102, 105, 112, 118, 125, 126, 130, 138, 140, 141, 143, 144] },
    cats: ["字彙"], note: "字彙",
    h: `
<div class="eye">👀 看到：四個選項詞性相同、意思不同</div>
<table>
<tr><th>步驟</th><th>找什麼</th><th>例子</th></tr>
<tr><td>① 看空格<b>旁邊</b>的介系詞</td><td>固定搭配</td><td>____ <b>to</b> the plan → objection<br><small>對計畫的反對</small><br>____ <b>with</b> the system → compatible<br><small>與系統相容</small><br>____ <b>in</b> two languages → proficient<br><small>精通兩種語言</small></td></tr>
<tr><td>② 看句子裡的<b>線索字</b></td><td>but／while → 相反<br>because／so → 因果<br>including → 列舉</td><td>cash refunds are ____, <b>while</b> card refunds take 5 days → prompt<br><small>現金退款很迅速，而刷卡退款要 5 天</small></td></tr>
<tr><td>③ Part 6：讀<b>前後句</b></td><td>空格那句四個都通時</td><td>後面列出新水管、新步道… → extensive<br><small>大規模的（整修）</small></td></tr>
</table>
<p>⚠️ 中文意思都對時，看「誰」當主詞：proficient（精通的）只形容人；satisfied（感到滿意的）形容人、satisfactory（令人滿意的）形容事物。</p>`,
  },
  {
    t: "連接詞、介系詞、連接副詞",
    hits: { "TEST 1": [112, 121, 127, 133], "TEST 2": [114, 136, 146], "TEST 3": [107, 122, 128] },
    cats: ["連接詞介系詞", "連接副詞"], note: "連接詞介系詞",
    h: `
<div class="eye">👀 看到：選項有 despite／although／however 這類字</div>
<table>
<tr><th>空格後面接</th><th>選</th><th>例子</th></tr>
<tr><td>名詞片語（沒有動詞）</td><td><b>介系詞</b></td><td>despite the fog <small>（儘管有霧）</small><br>after one year <small>（一年後）</small><br>other than a few scratches <small>（除了幾道刮痕之外）</small></td></tr>
<tr><td>完整子句（主詞＋動詞）</td><td><b>連接詞</b></td><td>even though she had… <small>（即使她已經…）</small><br>on condition that you return… <small>（條件是你要歸還…）</small></td></tr>
<tr><td>句首＋逗號，連接兩個句子</td><td><b>連接副詞</b></td><td>However（然而）, …<br>Otherwise（否則）, …<br>In particular（尤其是）, …</td></tr>
</table>
<p>連接副詞：前後相反 → However／On the other hand（另一方面）；沒做到的後果 → Otherwise；縮小到重點 → In particular。</p>
<p>時間介系詞：scheduled <b>for</b> + 日期 <small>（預定在某天）</small>；<b>over</b> the past decade <small>（過去十年來）</small>；<b>after</b> six months <small>（六個月後）</small>。</p>`,
  },
  {
    t: "名詞後面的分詞片語",
    hits: { "TEST 1": [103, 120], "TEST 2": [115, 128], "TEST 3": [104, 127, 131] },
    cats: ["分詞"], note: "分詞",
    h: `
<div class="eye">👀 看到：選項有 -ing 和 p.p.，而且句子已經有主要動詞</div>
<table>
<tr><th>問自己</th><th>答案</th><th>選</th></tr>
<tr><td>① 句子有主要動詞了嗎？</td><td>有 → 空格不能放動詞</td><td>刪掉 inform、informs</td></tr>
<tr><td>② 空格後面有受詞嗎？</td><td>有 → 主動</td><td><b>-ing</b>：Notices <b>informing</b> residents<br><small>通知住戶的公告</small></td></tr>
<tr><td></td><td>沒有／有 by → 被動</td><td><b>p.p.</b>：the headset <b>demonstrated</b> by…<br><small>由…展示的耳機</small></td></tr>
<tr><td>③ 放在名詞前面當形容詞？</td><td>名詞「被」做</td><td><b>p.p.</b>：<b>authorized</b> retailers <small>（授權經銷商）</small>、the <b>adapted</b> script <small>（改編後的劇本）</small></td></tr>
</table>
<p>⚠️ 及物動詞的 p.p. 後面不能再接受詞：❌ an invoice totaled $480 → ✅ totaling <small>（總計 480 美元的請款單）</small></p>`,
  },
  {
    t: "詞性：看空格的位置",
    hits: { "TEST 1": [101], "TEST 2": [107, 121], "TEST 3": [101, 103, 121, 139] },
    cats: ["詞性", "修飾關係"], note: "詞性",
    h: `
<div class="eye">👀 看到：同一個字的四種詞性</div>
<table>
<tr><th>空格位置</th><th>選</th></tr>
<tr><td>can／will／should ____ 原形動詞</td><td><b>副詞</b>：can <b>affordably</b> produce<br><small>能以實惠價格生產</small></td></tr>
<tr><td>動詞＋受詞 ____（句子已完整）</td><td><b>副詞</b>：store luggage <b>securely</b><br><small>安全地存放行李</small></td></tr>
<tr><td>主詞 ____ 受詞（句子沒有動詞）</td><td><b>動詞</b>：The team <b>assembled</b>…<br><small>團隊集合…</small></td></tr>
<tr><td>形容詞 ____／介系詞 ____</td><td><b>名詞</b>：considerable <b>expertise</b> <small>（豐富的專業知識）</small>／with <b>regret</b> <small>（遺憾地）</small></td></tr>
</table>
<p>兩個名詞選項 → 前面有 a／後面接 who → <b>人</b>（consultant 顧問）；表示能力、過程 → <b>抽象名詞</b>（expertise 專業知識、coordination 協調）。</p>`,
  },
  {
    t: "句子插入題（Part 6）",
    hits: { "TEST 1": [143], "TEST 2": [134, 140, 145], "TEST 3": [133, 137] },
    cats: [], p6: true, note: "連接副詞",
    h: `
<div class="eye">👀 看到：四個完整句子</div>
<table>
<tr><th>步驟</th><th>做法</th></tr>
<tr><td>① 只讀空格<b>前一句＋後一句</b></td><td>找共同的關鍵字（boxes 箱子、sessions 課程、records 紀錄）</td></tr>
<tr><td>② 看選項開頭</td><td>However（然而）→ 前面要有相反的事；Otherwise（否則）→ 前面要有一個要求；These／It（這些／它）→ 前面要有可以指的東西</td></tr>
<tr><td>③ 刪掉<b>矛盾</b>的選項</td><td>展店新聞 ✗「已歇業」；免費設施 ✗「要付費」</td></tr>
<tr><td>④ 刪掉<b>身分不對</b>的選項</td><td>公寓通知 ✗「感謝選擇本飯店」</td></tr>
</table>
<p>例：前句「病歷將轉交給新醫生」→ 空格 →「祝您健康」⇒ 選 Otherwise, you may retrieve them… <small>（否則您可以自行領回病歷…）</small>them = 病歷</p>`,
  },
  {
    t: "代名詞、數量詞、比較",
    hits: { "TEST 1": [106, 107, 117, 123], "TEST 2": [102, 143] },
    cats: ["代名詞", "數量詞", "比較"], note: "數量詞",
    h: `
<div class="eye">👀 看到：選項有 any／few／much、them／those、very／far</div>
<table>
<tr><th>看到</th><th>選</th></tr>
<tr><td>____ who…（指一群人）</td><td><b>those</b> who responded <small>（有回覆的那些人）</small></td></tr>
<tr><td>and many of ____（前面已有連接詞）</td><td><b>them</b> <small>（其中許多）</small>不是 which</td></tr>
<tr><td>互相</td><td><b>one another</b>／each other <small>（彼此）</small></td></tr>
<tr><td>a few ____</td><td>可數<b>複數</b>：a few shipments <small>（幾批貨）</small></td></tr>
<tr><td>「有任何問題」</td><td><b>any</b> questions <small>（任何問題）</small>；few 是「幾乎沒有」</td></tr>
<tr><td>the ____ latest／best</td><td><b>very</b>：the very latest <small>（最新的）</small></td></tr>
<tr><td>____ faster than</td><td><b>much／far</b> faster <small>（快得多）</small>不能用 very</td></tr>
</table>`,
  },
  {
    t: "時態與語態",
    hits: { "TEST 1": [136, 139], "TEST 2": [105, 125, 142] },
    cats: ["時態語態"], note: "時態語態",
    h: `
<div class="eye">👀 看到：同一個動詞的不同時態</div>
<table>
<tr><th>線索</th><th>選</th></tr>
<tr><td>後面有 by，或主詞不會自己做</td><td><b>被動</b>：was inspired by <small>（受到…啟發）</small>／are stored <small>（被存放）</small></td></tr>
<tr><td>since + 過去時間</td><td><b>現在完成式</b>：has stretched <small>（一直延伸至今）</small></td></tr>
<tr><td>每天、依規定（習慣）</td><td><b>現在式</b>：are stored according to guidelines <small>（依規定存放）</small></td></tr>
<tr><td>Part 6 空格句沒時間 → 看後一句</td><td>「大家應該已看過」→ has sent <small>（已寄出）</small><br>「從現在到 12/26」→ is offering <small>（正在提供）</small></td></tr>
</table>`,
  },
  {
    t: "動詞句型與對稱結構",
    hits: { "TEST 2": [112, 120, 144], "TEST 3": [114, 135] },
    cats: ["動名詞不定詞"], note: "動名詞不定詞",
    h: `
<div class="eye">👀 看到：選項有 to V、V-ing、原形</div>
<table>
<tr><th>看到</th><th>選</th></tr>
<tr><td>and／or 前面是什麼形式</td><td>後面用<b>一樣的形式</b>：Discover… and <b>learn</b> <small>（探索…並學習）</small>／are expected to cooperate and <b>to refrain</b> <small>（應該配合並避免）</small></td></tr>
<tr><td>advise／ask／require + 人 ____</td><td><b>to V</b>：advise patients to drink <small>（建議病人喝）</small>；suggest 不行</td></tr>
<tr><td>名詞 ____（說明用途）</td><td><b>to V</b>：the perfect place … <b>to visit</b> <small>（值得造訪的絕佳地點）</small></td></tr>
<tr><td>make ____ to V</td><td><b>arrangements</b>：make arrangements to… <small>（安排…）</small>固定搭配</td></tr>
</table>`,
  },
  {
    t: "名詞子句（whoever／whichever）",
    hits: { "TEST 1": [130], "TEST 3": [129] },
    cats: ["關係詞"], note: "關係詞",
    h: `
<div class="eye">👀 看到：介系詞或動詞後面接一整個子句</div>
<table>
<tr><th>空格後面</th><th>選</th></tr>
<tr><td>直接接動詞，指人</td><td><b>whoever</b> is the 100th person <small>（無論誰是第 100 位）</small></td></tr>
<tr><td>接名詞＋子句，指事物</td><td><b>whichever</b> ones are being promoted <small>（正在促銷的不論哪幾項）</small></td></tr>
<tr><td>前面有先行詞</td><td>who／which（一般關係代名詞）</td></tr>
</table>`,
  },
];
