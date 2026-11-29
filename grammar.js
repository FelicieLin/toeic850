// 多益 Part 5 風格文法題（原創題目）
// 格式：{ c: 分類, q: 題目（____ 是空格）, o: [4 個選項], a: 正確答案的位置(0~3), zh: 中文翻譯, why: 解析 }
const GRAMMAR = [
  // ===== 詞性判斷 =====
  { c: "詞性", q: "The new software is designed to help employees work more ____.", o: ["efficient", "efficiently", "efficiency", "efficiencies"], a: 1,
    zh: "這套新軟體是為了幫助員工更有效率地工作而設計的。", why: "空格修飾動詞 work，要用副詞 efficiently。" },
  { c: "詞性", q: "Ms. Chen's ____ to detail made her the ideal candidate for the auditing position.", o: ["attentive", "attention", "attend", "attentively"], a: 1,
    zh: "陳小姐對細節的專注讓她成為稽核職位的理想人選。", why: "所有格 Ms. Chen's 後面要接名詞。attention to detail 是常考搭配。" },
  { c: "詞性", q: "All requests for reimbursement must be submitted ____ to the finance department.", o: ["direct", "directly", "direction", "directed"], a: 1,
    zh: "所有報銷申請都必須直接提交給財務部。", why: "be submitted 是完整的被動語態，後面要用副詞 directly 修飾動作。" },
  { c: "詞性", q: "The marketing team conducted a ____ analysis of customer feedback.", o: ["comprehend", "comprehensive", "comprehensively", "comprehension"], a: 1,
    zh: "行銷團隊對顧客意見進行了全面的分析。", why: "「冠詞 a + ____ + 名詞 analysis」，空格要用形容詞。" },
  { c: "詞性", q: "Despite the ____ weather, the outdoor conference proceeded as planned.", o: ["unpredict", "unpredictable", "unpredictably", "unpredictability"], a: 1,
    zh: "儘管天氣難以預測，戶外會議仍照計畫進行。", why: "the ____ weather，名詞前面用形容詞。" },
  { c: "詞性", q: "The board was ____ impressed with the quarterly results.", o: ["particular", "particularly", "particularity", "more particular"], a: 1,
    zh: "董事會對這季的業績特別滿意。", why: "空格修飾形容詞 impressed，要用副詞。" },
  { c: "詞性", q: "Applicants must demonstrate ____ in at least one foreign language.", o: ["proficient", "proficiently", "proficiency", "more proficient"], a: 2,
    zh: "應徵者必須證明至少精通一種外語。", why: "demonstrate 是及物動詞，後面需要名詞當受詞。" },
  { c: "詞性", q: "The company's ____ growth over the past decade has attracted many investors.", o: ["steady", "steadily", "steadiness", "steadied"], a: 0,
    zh: "公司過去十年穩定的成長吸引了許多投資人。", why: "所有格 + ____ + 名詞 growth，空格是形容詞。" },

  // ===== 時態與語態 =====
  { c: "時態語態", q: "By the time the new manager arrives next month, the renovation ____.", o: ["completes", "has completed", "will have been completed", "was completed"], a: 2,
    zh: "等新經理下個月到任時，整修工程將已完成。", why: "By the time + 現在式（表未來）→ 主句用未來完成式；整修是「被完成」，所以用被動。" },
  { c: "時態語態", q: "The quarterly report ____ to all shareholders last Friday.", o: ["sent", "was sent", "has sent", "is sending"], a: 1,
    zh: "季報已在上週五寄給所有股東。", why: "報告是「被寄出」，要用被動；last Friday 是過去時間，所以用 was sent。" },
  { c: "時態語態", q: "Mr. Park ____ for the company for over ten years before he retired in 2020.", o: ["works", "has worked", "had worked", "will work"], a: 2,
    zh: "朴先生在 2020 年退休前，已經在公司工作超過十年。", why: "比過去（退休）更早發生並持續的動作，用過去完成式 had worked。" },
  { c: "時態語態", q: "If the shipment ____ by Thursday, please contact the supplier immediately.", o: ["does not arrive", "will not arrive", "did not arrive", "not arriving"], a: 0,
    zh: "如果貨物週四前還沒到，請立刻聯絡供應商。", why: "條件句（if）用現在式代替未來式。" },
  { c: "時態語態", q: "The conference room ____ at the moment, so please use the lounge instead.", o: ["is being cleaned", "cleans", "has cleaned", "is cleaning"], a: 0,
    zh: "會議室現在正在清潔，請改用休息室。", why: "at the moment → 現在進行式；會議室是「被清潔」→ 被動進行式 is being cleaned。" },
  { c: "時態語態", q: "Since the merger, the company ____ its workforce by 20 percent.", o: ["increases", "has increased", "increasing", "will increase"], a: 1,
    zh: "自從合併以來，公司已將員工人數增加了 20%。", why: "since + 過去時間點 → 主句用現在完成式。" },

  // ===== 分詞 =====
  { c: "分詞", q: "Customers ____ in the loyalty program will receive a 10 percent discount.", o: ["enroll", "enrolled", "enrolling", "enrollment"], a: 1,
    zh: "加入會員方案的顧客可以享 9 折優惠。", why: "主要動詞是 will receive，空格是修飾 Customers 的分詞；be enrolled in 表示「已加入」，用過去分詞。" },
  { c: "分詞", q: "The figures ____ in the report were provided by the accounting department.", o: ["include", "includes", "included", "including"], a: 2,
    zh: "報告中列出的數字是由會計部提供的。", why: "數字是「被包含」在報告中，用過去分詞 included 修飾 figures。" },
  { c: "分詞", q: "____ the proposal carefully, the committee decided to approve it.", o: ["Review", "Reviewed", "Having reviewed", "To be reviewed"], a: 2,
    zh: "仔細審查提案後，委員會決定批准。", why: "委員會「主動」審查，而且審查發生在決定之前 → 完成式分詞 Having reviewed。" },
  { c: "分詞", q: "The results of the customer survey were quite ____.", o: ["surprise", "surprised", "surprising", "surprisingly"], a: 2,
    zh: "顧客調查的結果相當令人驚訝。", why: "事物「令人驚訝」用 -ing；人「感到驚訝」才用 -ed。" },

  // ===== 關係詞 =====
  { c: "關係詞", q: "The candidate ____ résumé impressed the panel will be invited for a second interview.", o: ["who", "whom", "whose", "which"], a: 2,
    zh: "履歷讓面試小組印象深刻的那位應徵者，會被邀請參加第二次面試。", why: "空格後面直接接名詞 résumé，表示「他的履歷」→ 所有格關係代名詞 whose。" },
  { c: "關係詞", q: "This is the hotel ____ the annual sales meeting will be held.", o: ["which", "where", "what", "whose"], a: 1,
    zh: "這就是年度業務會議將要舉辦的飯店。", why: "後面是完整句子，缺的是地點 → 關係副詞 where。" },
  { c: "關係詞", q: "Employees ____ wish to attend the workshop should register by Friday.", o: ["who", "whom", "which", "whose"], a: 0,
    zh: "想參加研習會的員工應在週五前報名。", why: "先行詞是人，而且空格後缺主詞 → who。" },
  { c: "關係詞", q: "The director rejected the proposal, ____ surprised everyone at the meeting.", o: ["that", "which", "what", "who"], a: 1,
    zh: "主管否決了提案，這讓會議上的每個人都很驚訝。", why: "逗號後面指「前面整件事」→ 非限定用法的 which；that 不能放在逗號後面。" },

  // ===== 連接詞與介系詞 =====
  { c: "連接詞介系詞", q: "____ the heavy traffic, the delivery arrived on time.", o: ["Although", "Despite", "Because", "Even"], a: 1,
    zh: "儘管交通壅塞，貨物還是準時送達。", why: "空格後是名詞片語（the heavy traffic），要用介系詞 Despite；Although 後面要接子句。" },
  { c: "連接詞介系詞", q: "____ the budget was approved, the project could not begin until spring.", o: ["Despite", "Even though", "Because of", "In spite"], a: 1,
    zh: "雖然預算通過了，專案還是要到春天才能開始。", why: "空格後是完整子句，要用連接詞 Even though。" },
  { c: "連接詞介系詞", q: "Please submit your expense report ____ the end of the month.", o: ["until", "by", "since", "during"], a: 1,
    zh: "請在月底前提交支出報告。", why: "「在某期限之前完成」用 by；until 表示「持續到某時」。" },
  { c: "連接詞介系詞", q: "The store will remain closed ____ the renovations are complete.", o: ["by", "until", "during", "within"], a: 1,
    zh: "商店會持續關閉，直到整修完成。", why: "remain closed 是持續狀態 → until；而且後面接子句，by / during / within 都不能接子句。" },
  { c: "連接詞介系詞", q: "Neither the manager ____ her assistant was available for comment.", o: ["or", "nor", "and", "but"], a: 1,
    zh: "經理和她的助理都無法回應。", why: "固定搭配 neither A nor B。" },
  { c: "連接詞介系詞", q: "The seminar covered ____ marketing strategies but also budgeting techniques.", o: ["both", "either", "not only", "neither"], a: 2,
    zh: "研討會不只談行銷策略，也談預算編列技巧。", why: "看到後面的 but also → not only A but also B。" },
  { c: "連接詞介系詞", q: "____ to the new policy, all visitors must sign in at the front desk.", o: ["According", "Due", "Because", "Regarding"], a: 0,
    zh: "根據新規定，所有訪客都必須在櫃台登記。", why: "according to 表示「根據」；due to 和 because of 是「因為」，語意不合。" },
  { c: "連接詞介系詞", q: "All employees must comply ____ the new safety regulations.", o: ["to", "with", "for", "at"], a: 1,
    zh: "所有員工都必須遵守新的安全規定。", why: "固定搭配 comply with（遵守）。" },
  { c: "連接詞介系詞", q: "Mr. Wang is responsible ____ coordinating the annual training program.", o: ["to", "for", "with", "of"], a: 1,
    zh: "王先生負責協調年度訓練計畫。", why: "固定搭配 be responsible for + 名詞 / V-ing。" },

  // ===== 代名詞 =====
  { c: "代名詞", q: "Ms. Lopez prepared the presentation slides ____ because her assistant was on leave.", o: ["she", "her", "hers", "herself"], a: 3,
    zh: "因為助理請假，羅培茲小姐親自準備了簡報。", why: "句子已經完整，空格強調「她親自」→ 反身代名詞 herself。" },
  { c: "代名詞", q: "The two companies agreed to share ____ research data.", o: ["they", "them", "their", "theirs"], a: 2,
    zh: "兩家公司同意分享他們的研究資料。", why: "名詞 research data 前面要用所有格 their。" },
  { c: "代名詞", q: "Of the three proposals submitted, only ____ was approved by the board.", o: ["one", "ones", "other", "another"], a: 0,
    zh: "提交的三份提案中，只有一份獲董事會核准。", why: "單數動詞 was → 用 one 代替「一份提案」。" },

  // ===== 比較 =====
  { c: "比較", q: "This year's sales figures are ____ higher than last year's.", o: ["very", "much", "more", "most"], a: 1,
    zh: "今年的銷售數字比去年高出許多。", why: "修飾比較級（higher）要用 much / far / even，不能用 very。" },
  { c: "比較", q: "The X200 is the ____ energy-efficient printer the company has ever produced.", o: ["more", "most", "much", "many"], a: 1,
    zh: "X200 是這家公司有史以來最節能的印表機。", why: "the + ____ + 形容詞 + ever → 最高級 most。" },

  // ===== 假設語氣與倒裝 =====
  { c: "假設倒裝", q: "____ you have any questions about the contract, please contact our legal team.", o: ["Should", "Would", "Unless", "Were"], a: 0,
    zh: "如果你對合約有任何問題，請聯絡我們的法務團隊。", why: "Should you have... = If you should have...，是多益很常考的倒裝寫法。" },
  { c: "假設倒裝", q: "If the company had invested in new equipment earlier, it ____ more competitive now.", o: ["will be", "would be", "would have been", "is"], a: 1,
    zh: "如果公司早一點投資新設備，現在就會更有競爭力。", why: "混合假設：if 子句是過去（had invested），主句講現在（now）→ would be。" },
  { c: "假設倒裝", q: "Not only ____ the deadline, but the team also stayed under budget.", o: ["the team met", "did the team meet", "the team did meet", "met the team"], a: 1,
    zh: "團隊不但趕上期限，還沒有超出預算。", why: "Not only 放句首時要倒裝：Not only + 助動詞 + 主詞 + 動詞。" },

  // ===== 主詞動詞一致 =====
  { c: "主詞動詞一致", q: "Each of the applicants ____ required to submit two references.", o: ["are", "is", "were", "be"], a: 1,
    zh: "每位應徵者都必須提供兩位推薦人。", why: "Each of + 複數名詞，主詞還是 Each（單數）→ is。" },
  { c: "主詞動詞一致", q: "The number of customer complaints ____ decreased significantly since the policy change.", o: ["have", "has", "are", "were"], a: 1,
    zh: "自從政策改變後，客訴的數量大幅減少。", why: "The number of（…的數量）→ 單數；A number of（許多）才是複數。" },

  // ===== 動名詞與不定詞 =====
  { c: "動名詞不定詞", q: "The manager suggested ____ the meeting until next week.", o: ["postpone", "to postpone", "postponing", "postponed"], a: 2,
    zh: "經理建議把會議延到下週。", why: "suggest 後面接動名詞（V-ing），不接 to V。" },
  { c: "動名詞不定詞", q: "We look forward to ____ with you on this project.", o: ["work", "working", "worked", "be working"], a: 1,
    zh: "我們期待在這個專案上與您合作。", why: "look forward to 的 to 是介系詞，後面接 V-ing。" },
  { c: "動名詞不定詞", q: "The company has decided ____ a new branch in Taichung.", o: ["open", "opening", "to open", "opened"], a: 2,
    zh: "公司決定在台中開設新分店。", why: "decide 後面接 to V。" },
  { c: "動名詞不定詞", q: "The price increase is ____ to take effect on January 1.", o: ["schedule", "scheduling", "scheduled", "schedules"], a: 2,
    zh: "漲價預定在 1 月 1 日生效。", why: "be scheduled to V（預定做…），用過去分詞。" },
];
