// 文法題第 7 批：第三回模擬考（TEST 1）錯題的弱項加強（原創題目，考相同觀念，不是原題）
GRAMMAR.push(
  // ── 數量詞、可數／不可數（新弱項） ──
  { w: true, c: "數量詞", q: "Please contact the front desk if you have ____ problems with your room.",
    zh: "如果您的房間有＿＿＿問題，請聯絡櫃台。",
    o: [["few", "幾乎沒有（接可數複數，否定）"], ["either", "兩者之一（接可數單數）"], ["any", "任何（可數、不可數皆可）"], ["much", "很多（接不可數）"]], a: 2,
    why: "problems 是可數複數名詞，(B) either 要接單數、(D) much 要接不可數，先刪掉。句意是「有任何問題就聯絡」，用 any，選 (C)。⚠️ 陷阱：(A) few 是「幾乎沒有」，帶否定意味，會變成「如果你幾乎沒有問題就聯絡我們」；要表示「一些」要用 a few。" },
  { w: true, c: "數量詞", q: "Only a few ____ were damaged during delivery.",
    zh: "只有少數幾個＿＿＿在運送途中受損。",
    o: [["package", "包裹（可數單數）"], ["packages", "包裹（可數複數）"], ["packaging", "包裝材料（不可數）"], ["packed", "打包（過去分詞）"]], a: 1,
    why: "a few 後面要接可數名詞複數，選 (B) packages。(A) 單數不能接在 a few 後面；(C) packaging（包裝材料）是不可數名詞；(D) 分詞不能放在名詞位置。原題的 shipments（可數）vs shipping（不可數）也是同一個觀念。" },
  { w: true, c: "數量詞", q: "Customers received very little ____ about the schedule change.",
    zh: "顧客幾乎沒有收到關於時程變更的＿＿＿。",
    o: [["information", "資訊（不可數）"], ["informations", "（錯誤拼法）"], ["informative", "資訊豐富的（形容詞）"], ["inform", "通知（動詞）"]], a: 0,
    why: "little 後面接不可數名詞，information 是不可數名詞，不能加 s，選 (A)。very little = 幾乎沒有。常考的不可數名詞：information、equipment、furniture、luggage、advice、feedback、merchandise。(C) 形容詞、(D) 動詞不能放在名詞位置。" },
  { w: true, c: "數量詞", q: "____ employee must complete the safety training by the end of June.",
    zh: "＿＿＿員工都必須在 6 月底前完成安全訓練。",
    o: [["All", "所有的（接複數）"], ["Several", "幾個（接複數）"], ["Each", "每一個（接單數）"], ["Most", "大部分（接複數或不可數）"]], a: 2,
    why: "空格後面是單數名詞 employee（沒有 s），只有 Each 可以接可數單數名詞，選 (C)。(A) All、(B) Several、(D) Most 後面都要接複數名詞（All employees、Several employees）。" },

  // ── 分詞當形容詞、名詞後的分詞片語（第三回又錯） ──
  { w: true, c: "分詞", q: "All repairs must be performed by a ____ technician.",
    zh: "所有維修都必須由＿＿＿技術人員執行。",
    o: [["certifying", "認證（現在分詞，主動）"], ["certified", "經過認證的（過去分詞，被動）"], ["certification", "認證（名詞）"], ["certify", "認證（動詞）"]], a: 1,
    why: "冠詞 a 和名詞 technician 中間要放形容詞。技術人員是「被認證的」，用過去分詞，選 (B) certified。和原題 authorized retailers（被授權的零售商）同一個觀念。(A) 主動會變成「技術人員去認證別人」；(C) certification technician 不是正常說法；(D) 動詞不能修飾名詞。" },
  { w: true, c: "分詞", q: "E-mails ____ customers of the price change were sent last Monday.",
    zh: "＿＿＿顧客價格變動的電子郵件已於上週一寄出。",
    o: [["notifying", "通知（現在分詞，主動）"], ["notified", "被通知的（過去分詞）"], ["notify", "通知（動詞原形）"], ["notification", "通知（名詞）"]], a: 0,
    why: "主要動詞是 were sent，空格引導分詞片語修飾 E-mails。郵件「主動」通知顧客，而且後面有受詞 customers，用現在分詞，選 (A) notifying。⚠️ (B) notified 是被動，後面不能再接受詞 customers。原題 Notices informing residents… 是一樣的結構。" },
  { w: true, c: "詞性", q: "The firm has received several ____ from clients about its new billing system.",
    zh: "公司已收到客戶對新帳單系統的幾則＿＿＿。",
    o: [["complaining", "抱怨（動名詞）"], ["complained", "抱怨（過去分詞）"], ["complaints", "抱怨（名詞複數）"], ["complain", "抱怨（動詞）"]], a: 2,
    why: "several（幾個）是形容詞，後面要接可數名詞複數，選 (C) complaints。⚠️ 陷阱：動名詞 complaining 雖然也有名詞功能，但不能被 several 這類形容詞修飾，也不能加 s。這和原題 overnight accommodations 是同一個觀念：形容詞後面優先選真正的名詞。" },

  // ── very + 最高級 vs much + 比較級 ──
  { w: true, c: "比較", q: "Our store carries the ____ latest smartphone models.",
    zh: "本店販售＿＿＿新款的智慧型手機。",
    o: [["more", "更（比較級）"], ["far", "遠遠（修飾比較級）"], ["very", "正是；最（the very + 最高級）"], ["fewer", "更少的"]], a: 2,
    why: "latest 是最高級（late → latest），the very + 最高級表示強調「最最…」，選 (C) very：the very latest models（最新款）。(A) more 不能放在最高級前面；(B) far 用在比較級，或寫成 by far the latest；(D) fewer 是 few 的比較級，語意不合。" },
  { w: true, c: "比較", q: "The new model runs ____ faster than the previous one.",
    zh: "新機型跑得比前一代＿＿＿快。",
    o: [["very", "非常（修飾原級）"], ["much", "…得多（修飾比較級）"], ["most", "最（最高級）"], ["many", "許多（接可數名詞）"]], a: 1,
    why: "faster 是比較級，修飾比較級要用 much、far、even、still，選 (B) much。和上一題對照：very 可以修飾原級（very fast）和 the very + 最高級，但不能修飾比較級（❌ very faster）。(C) most 是最高級；(D) many 修飾名詞。" },

  // ── 介系詞：時間 ──
  { w: true, c: "連接詞介系詞", q: "The product launch has been scheduled ____ March 15.",
    zh: "產品發表會已安排＿＿＿3 月 15 日舉行。",
    o: [["at", "在（時刻）"], ["since", "自從"], ["in", "在（月份、年份）"], ["for", "預定在（日期）"]], a: 3,
    why: "be scheduled / planned / set for + 日期，表示「預定在某天」，選 (D) for。(A) at 接時刻（at 3 P.M.）；(B) since 表示「自從」，要搭配完成式；(C) in 接月份或年份（in March），不能接具體日期。" },
  { w: true, c: "連接詞介系詞", q: "Ms. Diaz was promoted to team leader ____ just one year at the firm.",
    zh: "Diaz 小姐在公司僅一年＿＿＿就升為組長。",
    o: [["on", "在（某天）"], ["while", "當…時（連接詞）"], ["after", "在…之後"], ["owing to", "因為"]], a: 2,
    why: "空格後面是名詞片語 just one year at the firm（沒有動詞），要用介系詞。句意是「工作一年之後就升遷」，選 (C) after。(A) on 接日期；(B) while 是連接詞，後面要接子句或 V-ing；(D) owing to 表示原因，「因為一年」語意不通。" },

  // ── 代名詞 those who ──
  { w: true, c: "代名詞", q: "The discount is available only to ____ who register before Friday.",
    zh: "折扣只適用於週五前報名的＿＿＿。",
    o: [["them", "他們（受格）"], ["they", "他們（主格）"], ["those", "那些人（指示代名詞）"], ["these", "這些（指前面提過的東西）"]], a: 2,
    why: "those who…（…的那些人）是固定用法，後面接關係子句說明是哪些人，選 (C)。(A) them 後面不能接 who 子句；(B) they 是主格，不能放在介系詞 to 後面；(D) these 指前面已經提過的東西。同類：anyone who、those who、people who。" },

  // ── be bound to、連接詞 vs 介系詞 ──
  { w: true, c: "字彙", q: "Ticket prices are ____ to rise as demand for the concert increases.",
    zh: "隨著演唱會需求增加，票價＿＿＿上漲。",
    o: [["limited", "受限的"], ["bound", "必定會（be bound to V）"], ["grown", "長大的"], ["acquired", "取得的"]], a: 1,
    why: "be bound to + V（必定會、一定會）是固定搭配，選 (B)。同義：be certain to、be sure to、be likely to（可能會）。(A) be limited to 後面接名詞（限於…）；(C)(D) 語意不合。" },
  { w: true, c: "連接詞介系詞", q: "The flight departed on time ____ the heavy fog at the airport.",
    zh: "＿＿＿機場有濃霧，班機仍準時起飛。",
    o: [["despite", "儘管（介系詞，接名詞）"], ["even though", "儘管（連接詞，接子句）"], ["although", "雖然（連接詞，接子句）"], ["as if", "好像（連接詞）"]], a: 0,
    why: "空格後面是名詞片語 the heavy fog（沒有動詞），要用介系詞，選 (A) despite。(B)(C) 是連接詞，後面要接完整子句（even though there was heavy fog）；(D) as if 是「好像」，語意也不合。" },
  { w: true, c: "連接詞介系詞", q: "Ms. Grant was not hired ____ she had excellent references.",
    zh: "＿＿＿Grant 小姐有很好的推薦信，她還是沒有被錄取。",
    o: [["in spite of", "儘管（介系詞片語）"], ["despite", "儘管（介系詞）"], ["accordingly", "因此（副詞）"], ["even though", "儘管（連接詞）"]], a: 3,
    why: "和上一題對照：空格後面是完整子句 she had excellent references（有主詞和動詞），要用連接詞，選 (D) even though。(A)(B) 意思一樣，但是介系詞，後面只能接名詞；(C) accordingly 是副詞，不能連接兩個子句。" },

  // ── whichever vs whoever ──
  { w: true, c: "關係詞", q: "Customers may choose ____ color they prefer at no extra cost.",
    zh: "顧客可以選擇＿＿＿喜歡的顏色，不另收費。",
    o: [["whoever", "任何…的人"], ["whichever", "任何一個…的（接名詞，指事物）"], ["someone", "某人"], ["another", "另一個"]], a: 1,
    why: "空格後面直接接名詞 color，再接子句 they prefer，用 whichever + 名詞（任何一個…的），選 (B)。和原題 whoever 對照：whoever 指「人」，而且後面直接接動詞（whoever is the 100th person）；whichever 指「事物」，可以接名詞。(C)(D) 不能引導子句。" },

  // ── 字彙 ──
  { w: true, c: "字彙", q: "Residents have raised several ____ to the plan to build a new highway.",
    zh: "居民對興建新公路的計畫提出了幾項＿＿＿。",
    o: [["preferences", "偏好"], ["arrangements", "安排"], ["objections", "反對；異議"], ["considerations", "考量"]], a: 2,
    why: "raise an objection to…（對…提出異議）是固定搭配，選 (C)。to 是關鍵：objection to、opposition to 都接 to。(A) preference for；(B) arrangement for；(D) take … into consideration，語意和搭配都不合。" },
  { w: true, c: "字彙", q: "Customers appreciate the company's ____ responses to their inquiries.",
    zh: "顧客很欣賞公司對詢問的＿＿＿回覆。",
    o: [["timely", "及時的（形容詞）"], ["tangible", "有形的"], ["measured", "慎重的；量過的"], ["subsequent", "後續的"]], a: 0,
    why: "對詢問的回覆受到讚賞，最合理的是「及時的」，選 (A) timely。⚠️ timely 雖然 -ly 結尾，但它是形容詞，同類還有 friendly、costly、likely、orderly。(B) tangible 形容具體的東西；(C) measured 是慎重的；(D) subsequent 是後續的。" },
  { w: true, c: "字彙", q: "This month's issue of the magazine ____ an interview with a famous chef.",
    zh: "本月號雜誌＿＿＿一篇知名主廚的專訪。",
    o: [["subscribes", "訂閱"], ["features", "以…為特色；刊登"], ["admits", "承認"], ["dedicates", "奉獻"]], a: 1,
    why: "雜誌「刊登、以…為特色」用 feature，選 (B)。feature 也常用在產品（The phone features a large screen.）和活動（The festival will feature local bands.）。(A) subscribe to 的主詞要是人；(C) admit 是承認；(D) dedicate A to B 是奉獻。" },
  { w: true, c: "字彙", q: "Lost items can be ____ at the front desk within 30 days.",
    zh: "遺失物品可以在 30 天內到櫃台＿＿＿。",
    o: [["pursued", "追求"], ["delivered", "遞送"], ["claimed", "認領；索取"], ["redeemed", "兌換（優惠券、點數）"]], a: 2,
    why: "到櫃台「認領」失物用 claim，選 (C)。claim 在 TOEIC 常見意思：認領（baggage claim 行李提領處）、索取（claim a prize）、聲稱。(D) redeem 是兌換優惠券或點數（redeem a coupon）；(A)(B) 語意不合。" },
  { w: true, c: "字彙", q: "The hotel underwent ____ renovations, including new guest rooms, a pool, and a larger lobby.",
    zh: "飯店進行了＿＿＿的整修，包括新客房、游泳池和更大的大廳。",
    o: [["clever", "巧妙的"], ["repetitive", "重複的"], ["conservative", "保守的"], ["extensive", "大規模的；廣泛的"]], a: 3,
    why: "後面列出很多項目（新客房、泳池、大廳），可見是「大規模的」整修，選 (D) extensive。這題的線索在 including 後面，Part 6 的原題也是要看後面列出的整修項目。(A)(B)(C) 都無法說明規模。" },

  // ── 連接副詞 In particular ──
  { w: true, c: "連接副詞", q: "We are looking for staff who can work flexible hours. ____, we need people who are available on weekends.",
    zh: "我們在找能配合彈性工時的員工。＿＿＿，我們需要週末可以上班的人。",
    o: [["In particular", "尤其是（具體說明）"], ["In contrast", "相比之下（對比）"], ["In reality", "實際上"], ["In this way", "用這種方式"]], a: 0,
    why: "前一句說「彈性工時」，後一句具體指出「尤其是週末」，是「從大範圍縮小到重點」，選 (A) In particular。(B) In contrast 用在前後相反；(C) In reality 用在「表面上…實際上…」；(D) In this way 前面要先提到一個方法。" },
);

PASSAGES.push(
  {
    w: true,
    title: "弱項加強：大樓門禁卡通知",
    en: "Notice to All Tenants\n\nAs you may know, the building management {1} the lobby renovation last month. A new security desk and a mailroom were added. Starting next Monday, the management {2} new key cards to all tenants. {3} Please bring a photo ID when you pick up your card.\n\nThe old keys will no longer work after March 31. {4}",
    zh: "全體住戶通知\n\n如您所知，大樓管理處上個月{1}了大廳整修，新增了保全櫃台和收發室。從下週一開始，管理處{2}新的門禁卡給所有住戶。{3}領卡時請攜帶有照片的身分證件。\n\n舊鑰匙在 3 月 31 日之後將無法使用。{4}",
    qs: [
      { o: [["will complete", "將完成（未來式）"], ["completed", "完成了（過去式）"], ["is completing", "正在完成（現在進行式）"], ["completes", "完成（現在式）"]], a: 1,
        why: "句尾有 last month（上個月），用過去式，選 (B) completed。後一句 were added 也是過去式，可以互相確認。(A) 未來式、(C) 現在進行式、(D) 現在式都和 last month 矛盾。" },
      { o: [["will issue", "將發放（未來式）"], ["issued", "發放了（過去式）"], ["has issued", "已發放（現在完成式）"], ["was issuing", "正在發放（過去進行式）"]], a: 0,
        why: "Starting next Monday（從下週一開始）表示未來，選 (A) will issue。後面「領卡時請攜帶證件」也說明卡還沒發。Part 6 的時態題一定要看前後句的時間線索。(B)(C)(D) 都表示已經發生，和 next Monday 矛盾。" },
      { s: true, o: [["The renovation has been postponed until next year.", "整修已延到明年。"], ["Cards can be collected at the security desk between 9 A.M. and 5 P.M.", "可於上午 9 點到下午 5 點到保全櫃台領卡。"], ["Tenants are no longer allowed to receive packages.", "住戶不再能收包裹。"], ["Your rent payment is now overdue.", "您的房租已逾期。"]], a: 1,
        why: "前一句說要發新門禁卡，後一句說「領卡時請攜帶證件」，中間說明「在哪裡、什麼時間領卡」最連貫，選 (B)。(A) 和第一句「上個月已完成整修」矛盾；(C) 和新增收發室矛盾；(D) 和門禁卡無關。" },
      { s: true, o: [["The new mailroom will open in two years.", "新收發室將在兩年後啟用。"], ["Key cards will be available only to new tenants.", "門禁卡只發給新住戶。"], ["Thank you for choosing our hotel.", "感謝您選擇本飯店。"], ["Please return them to the management office by that date.", "請在該日期前將舊鑰匙歸還管理處。"]], a: 3,
        why: "前一句說舊鑰匙 3 月 31 日後失效，接著請住戶「在那天之前歸還」最自然，them 指 the old keys，that date 指 March 31，選 (D)。(A) 收發室上個月已完成；(B) 和「發給所有住戶」矛盾；(C) 這是公寓通知，不是飯店。" },
    ],
  },
);
