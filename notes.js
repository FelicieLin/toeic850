// 文法重點筆記
// c: 對應的練習分類（答題解說會出現「看重點筆記」按鈕）；t: 標題；h: 內容（HTML）
const NOTES = [
  { c: "修飾關係", t: "詞性與修飾關係（總整理）", h: `
<h4>誰修飾誰？</h4>
<table>
<tr><th>詞性</th><th>可以修飾</th><th>例子</th></tr>
<tr><td><b>形容詞</b></td><td>名詞</td><td>a <b>comprehensive</b> analysis</td></tr>
<tr><td rowspan="6"><b>副詞</b></td><td>動詞</td><td>work <b>efficiently</b></td></tr>
<tr><td>形容詞</td><td><b>remarkably</b> successful</td></tr>
<tr><td>其他副詞</td><td>work <b>more</b> efficiently</td></tr>
<tr><td>介系詞片語</td><td><b>largely</b> due to the weather</td></tr>
<tr><td>數字</td><td><b>approximately</b> 300 people</td></tr>
<tr><td>整個句子</td><td><b>Unfortunately</b>, the flight was canceled.</td></tr>
</table>
<p>⚠️ 形容詞<b>不能</b>修飾動詞、形容詞或副詞，這是 Part 5 最常考的陷阱。</p>

<h4>形容詞的兩個位置</h4>
<ul>
<li><b>放在名詞前面</b>：a <b>steady</b> increase</li>
<li><b>放在連綴動詞後面當補語</b>：be、seem、become、remain、look、sound、appear、stay + 形容詞<br>例：Prices will remain <b>stable</b>.（不是 stably）</li>
<li><b>受詞補語</b>：find / keep / make + 受詞 + 形容詞<br>例：She found the session <b>useful</b>.</li>
</ul>

<h4>Part 5 判斷步驟</h4>
<p>先看空格<b>前後</b>是什麼，再對照下面的位置（粗體 = 空格答案）：</p>
<ol>
<li>冠詞／所有格 + ____ + 名詞 → <b>形容詞</b><br>例：a <b>comprehensive</b> analysis</li>
<li>冠詞／所有格 + ____ + 介系詞或動詞 → <b>名詞</b><br>例：the <b>construction</b> of the factory／The <b>proposal</b> was rejected.</li>
<li>句子已經完整（主詞＋動詞＋受詞都有），空格在句尾 → <b>副詞</b><br>例：Please read the instructions <b>carefully</b>.</li>
<li>be 動詞 + ____ + 形容詞／分詞 → <b>副詞</b><br>例：The campaign was <b>remarkably</b> successful.</li>
<li>連綴動詞 + ____（後面沒有東西）→ <b>形容詞</b><br>例：The manager seems <b>optimistic</b>.</li>
</ol>

<h4>用字尾判斷詞性</h4>
<table>
<tr><th>詞性</th><th>常見字尾</th></tr>
<tr><td>名詞</td><td>-tion、-sion、-ment、-ness、-ity、-ance、-ence、-ship、-er/-or（人）</td></tr>
<tr><td>形容詞</td><td>-ive、-ous、-al、-able、-ible、-ful、-less、-ic、-ent、-ant</td></tr>
<tr><td>副詞</td><td>-ly</td></tr>
<tr><td>動詞</td><td>-ize、-ify、-en、-ate</td></tr>
</table>
<p>⚠️ 例外：friendly、costly、timely、lively、orderly 雖然是 -ly 結尾，但它們是<b>形容詞</b>。</p>` },

  { c: "詞性", t: "詞性判斷", h: `
<p>詞性題是 Part 5 最大宗，四個選項通常是同一個字的不同詞性，只要看空格的<b>位置</b>就能判斷。</p>
<table>
<tr><th>空格位置</th><th>答案</th><th>例子（粗體 = 空格）</th></tr>
<tr><td>冠詞／所有格 + ____ + 名詞</td><td>形容詞</td><td>the company's <b>steady</b> growth</td></tr>
<tr><td>冠詞／所有格 + ____ + 介系詞（of、to…）</td><td>名詞</td><td>the <b>opening</b> of the new branch<br>Ms. Chen's <b>attention</b> to detail</td></tr>
<tr><td>冠詞／所有格 + ____ + 動詞</td><td>名詞（主詞）</td><td>The <b>proposal</b> was rejected.</td></tr>
<tr><td>及物動詞 + ____</td><td>名詞（受詞）</td><td>demonstrate <b>proficiency</b></td></tr>
<tr><td>主詞 + 不及物動詞 + ____</td><td>副詞</td><td>Mr. Ortiz responded <b>promptly</b>.</td></tr>
<tr><td>主詞 + 動詞 + 受詞 + ____</td><td>副詞</td><td>Please read the instructions <b>carefully</b>.</td></tr>
<tr><td>be + ____ + 形容詞／p.p.</td><td>副詞</td><td>The board was <b>particularly</b> impressed.</td></tr>
<tr><td>be／seem／remain + ____</td><td>形容詞</td><td>Prices will remain <b>stable</b>.</td></tr>
<tr><td>助動詞（can、will、should…）+ ____ + 原形動詞</td><td>副詞</td><td>suppliers who can <b>affordably</b> produce parts</td></tr>
<tr><td>主詞 + ____ + 受詞（句子沒有動詞）</td><td>動詞</td><td>The team <b>assembled</b> to finalize the ad.</td></tr>
<tr><td>形容詞 + ____／介系詞 + ____</td><td>名詞</td><td>considerable <b>expertise</b>／with <b>regret</b></td></tr>
</table>
<h4>人 vs 抽象名詞</h4>
<p>兩個名詞選項時：<b>expert、consultant、coordinator</b>（人，可數，單數前面要有 a/the）vs <b>expertise、consultation、coordination</b>（事，不可數）。<br>前面沒有 a/the，或語意是「能力、程度、過程」→ 選抽象名詞。</p>
<p>⚠️ 連綴動詞和空格中間可以夾副詞，空格還是填形容詞：<br>It was not financially <b>feasible</b>.（was + not financially + <b>形容詞</b>）</p>
<p>💡 更完整的修飾規則請看「詞性與修飾關係（總整理）」。</p>` },

  { c: "連接詞介系詞", t: "連接詞 vs 介系詞（含片語介系詞）", h: `
<h4>最重要的判斷</h4>
<ul>
<li>空格後面接<b>名詞／V-ing</b> → 介系詞</li>
<li>空格後面接<b>主詞 + 動詞（子句）</b> → 連接詞</li>
</ul>
<table>
<tr><th>意思</th><th>連接詞（接子句）</th><th>介系詞（接名詞）</th></tr>
<tr><td>雖然／儘管</td><td>although、even though</td><td>despite、in spite of</td></tr>
<tr><td>因為</td><td>because、since、as</td><td>because of、due to、owing to</td></tr>
<tr><td>在…期間</td><td>while</td><td>during</td></tr>
<tr><td>在…之前／之後</td><td>before、after</td><td>before、after、prior to</td></tr>
<tr><td>直到</td><td>until</td><td>until</td></tr>
<tr><td>只要／如果</td><td>if、as long as、provided that</td><td>—</td></tr>
<tr><td>以防萬一</td><td>in case</td><td>in case of</td></tr>
</table>

<h4>片語介系詞（兩個字以上當一個介系詞）</h4>
<p>due to、because of、according to、in spite of、prior to、in addition to、instead of、regardless of、as of（自…起）</p>
<p>例：largely <b>due to</b> the excellent weather → due to 是介系詞，the excellent weather 是它的受詞。</p>

<h4>by 和 until</h4>
<ul>
<li><b>by</b>：期限，「在…之前完成」→ submit the report <b>by</b> Friday</li>
<li><b>until</b>：持續，「一直到…」→ remain closed <b>until</b> Friday</li>
</ul>

<h4>for 和 since（搭配完成式）</h4>
<ul><li><b>for</b> + 一段時間：for ten years</li><li><b>since</b> + 時間點：since 2019</li></ul>

<h4>對等連接詞</h4>
<p>both A and B／either A or B／neither A nor B／not only A but also B／A as well as B</p>` },

  { c: "時態語態", t: "時態與語態", h: `
<h4>看時間線索選時態</h4>
<table>
<tr><th>線索</th><th>時態</th></tr>
<tr><td>yesterday、last week、in 2020、ago</td><td>過去式</td></tr>
<tr><td>since + 時間點、for + 一段時間、so far、recently</td><td>現在完成式</td></tr>
<tr><td>before + 過去事件 → 主要子句比它更早發生<br>例：had worked … before he retired</td><td>過去完成式 had p.p.</td></tr>
<tr><td>next month、tomorrow、soon</td><td>未來式</td></tr>
<tr><td>by the time／by the end of + 未來時間</td><td>未來完成式 will have p.p.</td></tr>
<tr><td>at the moment、currently、now</td><td>現在進行式</td></tr>
<tr><td>when + 過去式（被打斷）</td><td>過去進行式</td></tr>
</table>
<p>⭐ <b>Part 6 的時態題，空格所在的句子常常沒有時間線索</b>，要往前後句找：<br>
・後一句說「大家現在應該已經看過了」→ 寄出是已完成的事 → <b>has sent</b><br>
・後一句說「從現在到 12 月 26 日，只要加油…」→ 活動正在進行 → <b>is offering</b><br>
・後一句說「從下週一開始」→ 未來式</p>

<h4>時間／條件子句用現在式代替未來式</h4>
<p>If the shipment <b>does not arrive</b> by Thursday…（不是 will not arrive）</p>

<h4>主動還是被動？</h4>
<p>問自己：<b>主詞是「做」這個動作，還是「被」做？</b></p>
<ul>
<li>報告、貨物、申請書、會議 → 通常是被動：was sent、be submitted、will be held</li>
<li>空格後面有受詞 → 主動；沒有受詞 → 多半是被動</li>
<li>被動進行式：is being cleaned／被動完成式：has been held</li>
</ul>` },

  { c: "分詞", t: "分詞（-ing 和 -ed）", h: `
<h4>修飾名詞時</h4>
<ul>
<li><b>-ing（現在分詞）</b>：主動、「正在…」→ the <b>rising</b> costs</li>
<li><b>-ed（過去分詞）</b>：被動、「被…的」→ the <b>attached</b> documents、the <b>proposed</b> budget</li>
</ul>

<h4>⭐ 放在名詞「後面」的分詞片語（最常錯）</h4>
<p>句子已經有主要動詞時，名詞後面的空格<b>不能再放動詞</b>，要用分詞片語修飾前面的名詞（＝省略了 which is / who are）。</p>
<table>
<tr><th>名詞和動詞的關係</th><th>用</th><th>例子</th></tr>
<tr><td>名詞「被」做（後面常有 by，或沒有受詞）</td><td>p.p.</td><td>The headset <b>demonstrated</b> by Smartcom <u>will go</u> on sale.<br>each item <b>ordered</b> online</td></tr>
<tr><td>名詞「主動」做（後面有受詞）</td><td>V-ing</td><td>an invoice <b>totaling</b> $480<br>Visitors <b>entering</b> the museum <u>must</u>…</td></tr>
</table>
<p>💡 三步驟：①先找句子的主要動詞（底線）②空格是不是在修飾前面的名詞 ③名詞自己做 → -ing，被做 → p.p.</p>
<p>⚠️ 及物動詞（total、enter、demonstrate）的 p.p. 後面不能再接受詞：❌ an invoice totaled $480</p>

<h4>情緒動詞</h4>
<ul>
<li>事物「令人…」→ -ing：The results were <b>surprising</b>.</li>
<li>人「感到…」→ -ed：Mr. Chen was <b>disappointed</b>.</li>
</ul>

<h4>分詞構句（省略主詞）</h4>
<ul>
<li>主動 → V-ing：<b>When completing</b> the form, …</li>
<li>被動 → p.p.：<b>Founded</b> in 1985, the company…／<b>Unless notified</b> otherwise, …</li>
<li>先發生 → Having p.p.：<b>Having reviewed</b> the proposal, the committee…</li>
</ul>
<p>💡 判斷方法：找出被省略的主詞（通常就是主要子句的主詞），再判斷它是主動做還是被動。</p>` },

  { c: "關係詞", t: "關係代名詞與關係副詞", h: `
<table>
<tr><th>關係詞</th><th>先行詞</th><th>後面接什麼</th></tr>
<tr><td>who</td><td>人</td><td>缺主詞（直接接動詞）</td></tr>
<tr><td>whom</td><td>人</td><td>缺受詞（接主詞＋動詞）</td></tr>
<tr><td>whose</td><td>人／物</td><td>直接接名詞（…的）</td></tr>
<tr><td>which</td><td>事物</td><td>缺主詞或受詞；可用在逗號後</td></tr>
<tr><td>that</td><td>人／事物</td><td>缺主詞或受詞；<b>不能</b>放在逗號後</td></tr>
<tr><td>what</td><td><b>沒有</b>先行詞</td><td>= the thing that</td></tr>
<tr><td>where</td><td>地點</td><td>完整句子</td></tr>
<tr><td>when</td><td>時間</td><td>完整句子</td></tr>
<tr><td>why</td><td>reason</td><td>完整句子</td></tr>
</table>
<h4>常考重點</h4>
<ul>
<li>逗號 + which 可以指<b>前面整件事</b>：…rejected the proposal, <b>which</b> surprised everyone.</li>
<li>whoever = anyone who：hire <b>whoever</b> is most qualified</li>
</ul>` },

  { c: "代名詞", t: "代名詞", h: `
<table>
<tr><th>主格</th><th>受格</th><th>所有格</th><th>所有格代名詞</th><th>反身</th></tr>
<tr><td>I</td><td>me</td><td>my</td><td>mine</td><td>myself</td></tr>
<tr><td>he／she</td><td>him／her</td><td>his／her</td><td>his／hers</td><td>himself／herself</td></tr>
<tr><td>it</td><td>it</td><td>its</td><td>—</td><td>itself</td></tr>
<tr><td>they</td><td>them</td><td>their</td><td>theirs</td><td>themselves</td></tr>
</table>
<h4>常考陷阱</h4>
<ul>
<li><b>its</b>（它的）vs <b>it's</b>（= it is）</li>
<li>所有格後面一定要接名詞：their research data；theirs 後面不能接名詞</li>
<li>Mr. Davis and <b>I</b>（當主詞用主格）</li>
<li>句子完整時，句尾的反身代名詞表示「親自」：prepared the slides <b>herself</b></li>
<li>比較時代替前面的名詞：that of（單數）／<b>those of</b>（複數）</li>
<li>兩者：one…the other／三者以上：one…another／Some…others…</li>
</ul>` },

  { c: "數量詞", t: "數量詞與可數／不可數名詞", h: `
<table>
<tr><th>後面接</th><th>數量詞</th></tr>
<tr><td>可數名詞<b>單數</b></td><td>each、every、another、either、neither、a／an</td></tr>
<tr><td>可數名詞<b>複數</b></td><td>a few、few、many、several、both、a number of</td></tr>
<tr><td><b>不可數</b>名詞</td><td>a little、little、much、a great deal of、an amount of</td></tr>
<tr><td>都可以</td><td>any、some、all、most、a lot of、plenty of、no</td></tr>
</table>
<h4>肯定 vs 否定</h4>
<ul><li><b>a few／a little</b>：有一些（肯定）</li><li><b>few／little</b>：幾乎沒有（否定）</li><li><b>any</b>：任何（feel free to ask <b>any</b> questions）</li></ul>
<h4>常考的不可數名詞（不能加 s、不能接 a）</h4>
<p>information、equipment、furniture、luggage、baggage、advice、feedback、merchandise、machinery、shipping、packaging、mail</p>
<p>⚠️ 同一個字，可數與不可數意思不同：shipment（一批貨，可數）vs shipping（運送，不可數）；manufacturer（製造商，可數）vs manufacturing（製造業，不可數）</p>` },

  { c: "比較", t: "比較級與最高級", h: `
<ul>
<li><b>as + 原級 + as</b>：not as complicated <b>as</b>／twice <b>as fast as</b></li>
<li><b>比較級 + than</b>：more participants <b>than</b></li>
<li><b>the + 最高級</b>：the most qualified of all／the lightest … to date／the most … ever</li>
<li><b>The + 比較級…, the + 比較級…</b>：越…就越… → The earlier…, the sooner…</li>
</ul>
<h4>修飾比較級</h4>
<p>✅ much／even／far／still／a lot + 比較級<br>❌ very + 比較級</p>
<h4>修飾最高級</h4>
<p>✅ <b>the very</b> + 最高級：the <b>very</b> latest news、the <b>very</b> best<br>✅ by far + the 最高級：by far the largest</p>
<table>
<tr><th></th><th>原級</th><th>比較級</th><th>最高級</th></tr>
<tr><td>very</td><td>✅ very fast</td><td>❌</td><td>✅ the very fastest</td></tr>
<tr><td>much／far</td><td>❌</td><td>✅ much faster</td><td>✅ by far the fastest</td></tr>
</table>` },

  { c: "假設倒裝", t: "假設語氣與倒裝", h: `
<table>
<tr><th>類型</th><th>if 子句</th><th>主要子句</th></tr>
<tr><td>可能發生</td><td>現在式</td><td>will + 原形</td></tr>
<tr><td>與現在事實相反</td><td>過去式（be 用 were）</td><td>would／could + 原形</td></tr>
<tr><td>與過去事實相反</td><td>had + p.p.</td><td>would have + p.p.</td></tr>
<tr><td>混合（過去→現在）</td><td>had + p.p.</td><td>would + 原形 … now</td></tr>
</table>
<h4>省略 if 的倒裝（商業書信很常見）</h4>
<ul>
<li><b>Should</b> you have any questions, … = If you should have…</li>
<li><b>Were</b> the budget larger, … = If the budget were…</li>
<li><b>Had</b> the shipment arrived, … = If the shipment had arrived…</li>
</ul>
<h4>否定副詞放句首要倒裝</h4>
<p>Not only／Rarely／Seldom／Never／Only after… + <b>助動詞 + 主詞 + 動詞</b><br>例：Rarely <b>have we seen</b>…</p>
<h4>要求、建議、必要 + that + 原形動詞</h4>
<p>recommend／suggest／request／insist／It is essential that + 主詞 + <b>原形</b>（省略 should）<br>例：that every employee <b>complete</b>…（不是 completes）</p>` },

  { c: "主詞動詞一致", t: "主詞與動詞一致", h: `
<ul>
<li><b>Each／Every</b> 當單數：Each of the applicants <b>is</b>…／Every desk and chair <b>has</b>…</li>
<li><b>The number of</b>（…的數量）→ 單數；<b>A number of</b>（許多）→ 複數</li>
<li><b>along with／together with／as well as</b> 不影響主詞：The manager, along with her assistants, <b>is</b>…</li>
<li><b>neither A nor B／either A or B</b> → 動詞跟著靠近的 B</li>
<li><b>There is／are</b> → 跟著後面的名詞決定單複數</li>
<li>不可數名詞（information、equipment、advice）→ 單數</li>
<li>修飾語不影響主詞：The information <b>in these reports</b> <b>is</b>…</li>
</ul>` },

  { c: "動名詞不定詞", t: "動名詞與不定詞", h: `
<table>
<tr><th>後面接 V-ing</th><th>後面接 to V</th></tr>
<tr><td>suggest、consider、avoid、recommend、finish、postpone、mind、appreciate</td><td>decide、agree、plan、hope、intend、fail、want、expect</td></tr>
</table>
<h4>to 是介系詞 → 接 V-ing</h4>
<p>look forward to／be committed to／be dedicated to／be used to（習慣於）／object to + <b>V-ing</b></p>
<h4>意思不同的動詞</h4>
<ul><li>stop <b>V-ing</b>：停止做／stop <b>to V</b>：停下來去做</li><li>used to + 原形：過去常常／be used to + V-ing：習慣於</li></ul>
<h4>被動 + to V</h4>
<p>be encouraged／required／asked／expected／scheduled／supposed + <b>to V</b></p>
<h4>動詞 + 人 + to V（advise vs suggest）</h4>
<p>advise／ask／encourage／require／allow／expect／remind + <b>人 + to V</b><br>例：The doctor <b>advises</b> patients <b>to drink</b> water.</p>
<p>⚠️ suggest 中文也是「建議」，但<b>不能</b>接「人 + to V」：<br>✅ suggest <b>drinking</b>…／✅ suggest <b>that</b> patients (should) drink…<br>❌ suggest patients to drink…／❌ suggest to drink…</p>
<h4>對稱結構</h4>
<p>and／or 前後的形式要一致：are expected <b>to cooperate</b> and <b>to refrain</b> from…</p>` },

  { c: "連接副詞", t: "連接副詞與 Part 6 句子插入題", h: `
<p>連接副詞放在<b>句首、後面接逗號</b>，連接「兩個句子」的關係。它是副詞，不能像連接詞一樣把兩個子句接成一句。</p>
<table>
<tr><th>關係</th><th>常考字</th></tr>
<tr><td>對比、轉折</td><td>However、On the other hand、Nevertheless、Even so</td></tr>
<tr><td>因果</td><td>Therefore、As a result、Consequently、Thus</td></tr>
<tr><td>補充</td><td>In addition、Moreover、Furthermore、Also</td></tr>
<tr><td>否則</td><td>Otherwise（如果不這樣做）</td></tr>
<tr><td>相似</td><td>Likewise、Similarly</td></tr>
<tr><td>舉例、具體說明</td><td>For example、For instance、Specifically、<b>In particular</b>（尤其是）</td></tr>
<tr><td>方法</td><td>In this way（用這種方式；前面要先提到一個做法）</td></tr>
<tr><td>時間順序</td><td>Afterward、Thereafter、Meanwhile</td></tr>
</table>
<h4>判斷步驟</h4>
<ol><li>只讀空格<b>前一句和後一句</b>。</li><li>判斷兩句是正↔反、因→果、補充，還是「沒做到的後果」。</li><li>再對照表格選字。</li></ol>
<h4>Part 6 句子插入題技巧</h4>
<ul>
<li>找前後句的<b>關鍵字</b>：代名詞（it、them、this）一定要有前面可以指的對象。</li>
<li>選項開頭的轉折詞（However、Otherwise）要和前一句的邏輯相符。</li>
<li>刪去和全文<b>矛盾</b>的選項，例如展店新聞裡出現「已歇業」。</li>
<li>注意<b>寄件人身分</b>：公司內部通知不會出現「感謝您選擇本公司」這種對客戶說的話。</li>
</ul>
<h4>容易混淆</h4>
<ul><li>shortly <b>thereafter</b>（在那之後不久）／shortly <b>before</b>（在那之前不久）</li><li>Otherwise（否則）≠ On the other hand（另一方面）</li></ul>` },

  { c: "字彙", t: "字彙題技巧與常考搭配", h: `
<p>字彙題的四個選項詞性相同，要靠<b>語意和固定搭配</b>判斷。很多陷阱是字形相近的字。</p>
<h4>字形陷阱</h4>
<ul>
<li>complimentary（免費的）／complementary（互補的）</li>
<li>extensive（豐富的）／expensive（昂貴的）</li>
<li>oversee（監督）／overlook（忽略）</li>
<li>competition（競爭）／completion（完成）</li>
</ul>
<h4>固定搭配</h4>
<ul>
<li>take effect（生效）、out of stock（缺貨）、proof of purchase（購買證明）</li>
<li>terms and conditions（條款）、production capacity（產能）、budget constraints（預算限制）</li>
<li>comply with、refrain from、be compatible with、be based on、be responsible for</li>
<li>within walking distance of、upon completion of、apologize for the inconvenience</li>
</ul>` },
];
