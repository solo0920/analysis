/* 投資學 — 章節內容
   章節名稱與順序依 documents/investment_contents.md。
   該目錄只提供章名，未提供節名；下列「學習重點」為本站編寫的複習單元，
   不冒充原書節名。資料以臺灣官方與繁體中文公開資料為主。 */

window.INVESTMENT_SUBJECT = {
  id: "investment",
  name: "投資學",
  english: "Investment Studies",
  colorClass: "subject-investment",
  tagline: "從金融體系、投資組合到證券分析與交易策略，建立完整的投資學框架。",
  description: "依《投資學》目錄的 16 章，涵蓋金融體系與工具、報酬與風險、投資組合與 CAPM、效率市場、債券、股票、選擇權、期貨、其他衍生性商品、總體與產業分析、財務分析、技術分析、投資策略與績效評估。",
  note: "依來源目錄，章號由第十一章直接跳到第十三章；本站保留原始編號，不自行補上第十二章。目錄只提供章名，頁碼為目錄標示的起始頁；章內「學習重點」是本站整理的複習單元，不是原書節名。",
  parts: [
    { number: 1, title: "金融體系與金融工具", page: "P. 1" },
    { number: 2, title: "投資組合理論與市場效率性", page: "P. 27" },
    { number: 3, title: "金融投資商品", page: "P. 75" },
    { number: 4, title: "證券投資分析", page: "P. 157" },
    { number: 5, title: "交易策略", page: "P. 201" }
  ],
  chapters: [
    {
      id: "investment-01",
      number: 1,
      label: "第一章",
      part: 1,
      partTitle: "金融體系與金融工具",
      title: "金融市場與金融中介機構",
      page: "P. 1",
      summary: "認識金融體系如何把資金從剩餘單位導向不足單位，並區分直接金融、間接金融、金融市場與金融中介的角色。",
      sourceIds: ["fsc", "sfb", "twse", "tpex", "naer"],
      sections: [
        {
          title: "學習重點 1：金融體系與資金流動",
          body: [
            "金融體系由金融市場、金融中介、金融工具與監理制度組成，核心功能是把資金從有餘裕的單位移轉給需要資金的單位，同時處理期限、風險與資訊問題。",
            "直接金融是資金需求者直接發行證券向資金供給者籌資；間接金融則是資金先進入銀行等金融中介，再由中介貸放給需求者。兩者的資訊揭露、風險承擔與交易成本不同。"
          ],
          terms: [
            ["金融體系", "連結資金供給者與需求者的市場、機構、工具與制度網絡。"],
            ["資金剩餘單位", "收入大於支出、可供貸放或投資的部門，如家庭。"],
            ["資金不足單位", "支出大於收入、需要向外籌資的部門，如企業與政府。"],
            ["直接金融", "資金需求者直接發行股票、債券等證券向資金供給者籌資。"],
            ["間接金融", "資金經由銀行等金融中介轉貸給資金需求者。"],
            ["金融中介", "介於資金供需雙方之間，進行資金轉換、風險管理與資訊生產的機構。"]
          ],
          points: [
            "金融體系降低搜尋成本、資訊不對稱與交易成本。",
            "直接金融靠市場揭露與價格發現；間接金融靠中介的專業與風險承擔。",
            "期限轉換與風險分攤是金融體系的重要功能。"
          ],
          memory: "有錢的人交給市場或銀行，缺錢的人向市場或銀行取得資金；一個靠揭露，一個靠中介。",
          formula: "資金剩餘單位 → 金融市場／金融中介 → 資金不足單位"
        },
        {
          title: "學習重點 2：金融市場的分類",
          body: [
            "金融市場可依期限分為貨幣市場與資本市場，依發行階段分為初級與次級市場，依交易場所分為集中市場與店頭市場。不同分類回答的是不同問題。",
            "貨幣市場交易一年期以下的短期工具，流動性較高；資本市場交易一年期以上或無到期日的長期證券。初級市場負責籌資，次級市場提供流動性與價格發現。"
          ],
          terms: [
            ["貨幣市場", "交易一年期以下短期金融工具的市場，如國庫券、商業本票。"],
            ["資本市場", "交易一年期以上或無到期日長期證券的市場，如股票、債券。"],
            ["初級市場", "新證券首次發行、資金流向發行者的市場。"],
            ["次級市場", "已發行證券轉手買賣的市場，提供流動性與價格發現。"],
            ["集中市場", "在交易所集中撮合交易的市場，如臺灣證券交易所。"],
            ["店頭市場", "由證券商議價交易的市場，如證券櫃檯買賣中心。"]
          ],
          points: [
            "初級市場籌資，次級市場提供流動性。",
            "貨幣市場利率是短期資金成本的重要指標。",
            "同一種證券可以在初級市場發行，也可以在次級市場交易。"
          ],
          memory: "一年以下看貨幣市場，一年以上看資本市場；第一次發行初級，轉手買賣次級。",
          formula: ""
        },
        {
          title: "學習重點 3：金融中介機構",
          body: [
            "金融中介包括商業銀行、保險公司、證券商、投信投顧與票券金融公司。它們透過規模經濟、專業資訊、期限轉換與風險分攤，降低資金供需雙方的成本。",
            "銀行主要吸收存款並辦理放款，解決期限錯配與資訊不對稱；保險公司承擔保戶風險並提供長期資金；證券商協助籌資與交易；投信公司則集合小額資金進行資產管理。"
          ],
          terms: [
            ["商業銀行", "收受存款、辦理放款、外匯與其他金融服務的機構。"],
            ["保險公司", "承擔保戶風險，並將保費資金投資於金融資產的機構。"],
            ["證券商", "承銷、經紀、自營與財富管理等證券業務的機構。"],
            ["投信公司", "發行共同基金，替投資人管理資產的機構。"],
            ["票券金融公司", "經營短期票券承銷、經紀與交易業務的機構。"],
            ["金融控股公司", "以控股方式整合銀行、保險、證券等金融子公司的集團。"]
          ],
          points: [
            "中介機構的核心價值是降低資訊不對稱與交易成本。",
            "銀行具有期限轉換功能，因此需要資本適足與流動性監理。",
            "投信與投顧業務不同：投信發行基金，投顧提供投資建議。"
          ],
          memory: "銀行轉資金，保險轉風險，證券商轉交易，投信轉專業；中介的存在，是為了降低交易成本。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-02",
      number: 2,
      label: "第二章",
      part: 1,
      partTitle: "金融體系與金融工具",
      title: "金融工具",
      page: "P. 1",
      summary: "掌握債務、權益與衍生性金融工具的分類，並比較貨幣市場與資本市場工具的特性、風險與用途。",
      sourceIds: ["twse", "tpex", "sfb", "cbc", "naer"],
      sections: [
        {
          title: "學習重點 1：金融工具的分類與特性",
          body: [
            "金融工具是連結資金供需的契約，依求償順位可分為債務工具與權益工具，依價值來源可分為現貨工具與衍生性金融商品。",
            "評估金融工具時，通常看流動性、風險、報酬、到期期限與市場性。流動性高、風險低的工具報酬通常較低；期限越長，利率風險通常越大。"
          ],
          terms: [
            ["金融工具", "連結資金供給者與需求者的契約，如股票、債券、存款與衍生性商品。"],
            ["債務工具", "發行人承諾支付利息與本金的工具，如債券、票券與放款。"],
            ["權益工具", "代表所有權與剩餘求償權的工具，如普通股。"],
            ["衍生性金融商品", "價值取決於標的資產、利率、匯率或指數的契約。"],
            ["流動性", "資產快速變現且不顯著影響價格的能力。"],
            ["到期期限", "金融工具從發行到本金清償的時間。"]
          ],
          points: [
            "債務工具的求償順位通常優於權益工具。",
            "流動性、風險與報酬之間通常存在取捨。",
            "衍生性商品具有槓桿效果，風險可能大於原始投入。"
          ],
          memory: "債券是借錢，股票是入股，衍生性商品是押標的；工具不同，求償順位與風險也不同。",
          formula: ""
        },
        {
          title: "學習重點 2：貨幣市場工具",
          body: [
            "貨幣市場工具期限短、流動性高，主要用於短期資金調度與流動性管理，包括國庫券、商業本票、銀行承兌匯票、可轉讓定期存單與附買回交易。",
            "國庫券由政府發行，信用風險最低；商業本票由企業發行，分交易性與融資性；銀行承兌匯票由銀行承兌，信用較佳；NCD 可轉讓；RP 則以證券為擔保。"
          ],
          terms: [
            ["國庫券", "政府發行的短期債務憑證，信用風險低。"],
            ["商業本票（CP）", "企業發行的短期無擔保票據，分交易性與融資性。"],
            ["銀行承兌匯票（BA）", "由銀行承兌的匯票，信用風險通常較低。"],
            ["可轉讓定期存單（NCD）", "銀行發行、可在市場轉讓的定期存款憑證。"],
            ["附買回交易（RP）", "以證券為擔保的短期借貸，約定未來買回。"],
            ["附賣回交易（RS）", "RP 的相反方向，先賣後買，提供短期資金。"]
          ],
          points: [
            "商業本票的信用風險通常高於國庫券。",
            "NCD 流動性優於一般定存，但仍有利率與信用風險。",
            "RP 是金融機構調節準備金與短期流動性的重要工具。"
          ],
          memory: "國庫券看政府，CP 看企業，BA 看銀行，NCD 看轉讓，RP 看擔保。",
          formula: ""
        },
        {
          title: "學習重點 3：資本市場與衍生性工具概覽",
          body: [
            "資本市場工具包括政府公債、公司債、股票與共同基金，主要用於長期籌資與投資。衍生性金融商品則包括遠期、期貨、選擇權與交換，價值取決於標的資產。",
            "股票代表所有權，債券代表債權；共同基金集合資金分散投資；衍生性商品可用於避險、投機與套利，但具有槓桿與交易對手風險。"
          ],
          terms: [
            ["政府公債", "政府發行的長期債務憑證，常作為無風險利率參考。"],
            ["公司債", "企業發行的長期債務憑證，利率反映信用風險。"],
            ["股票", "代表公司所有權與剩餘盈餘分配權的證券。"],
            ["共同基金", "集合投資人資金，由專業機構管理並分散投資的工具。"],
            ["遠期契約", "雙方約定未來以特定價格交易標的資產的非標準化契約。"],
            ["期貨契約", "交易所標準化、每日結算的未來交易契約。"],
            ["選擇權", "買方支付權利金，取得在約定價格買賣標的的權利。"],
            ["交換契約", "雙方約定交換現金流的契約，如利率交換與貨幣交換。"]
          ],
          points: [
            "資本市場工具期限較長，利率與信用風險通常較高。",
            "共同基金可降低非系統風險，但仍承擔市場風險與費用。",
            "衍生性商品可用於避險，也可能放大損失。"
          ],
          memory: "公債看政府，公司債看信用，股票看盈餘，基金看分散，衍生性商品看標的。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-03",
      number: 3,
      label: "第三章",
      part: 2,
      partTitle: "投資組合理論與市場效率性",
      title: "報酬與風險",
      page: "P. 27",
      summary: "建立報酬率與風險的衡量方式，理解預期報酬、變異數、標準差、系統風險與風險溢酬。",
      sourceIds: ["twse-edu", "sfi", "naer", "ntu-ocw", "wiki"],
      sections: [
        {
          title: "學習重點 1：報酬率的衡量",
          body: [
            "持有期間報酬率（HPR）把期間內的價格變動與現金收益合併，衡量投資的總報酬。若期間超過一年，算術平均報酬與幾何平均報酬可能不同。",
            "預期報酬是各種可能報酬依機率加權的平均。名目報酬未調整通膨，實質報酬則扣除通膨，反映購買力變化。"
          ],
          terms: [
            ["持有期間報酬率（HPR）", "期間內資本利得加現金收益，除以期初價格。"],
            ["算術平均報酬", "各期報酬率的簡單平均，適合描述單期平均表現。"],
            ["幾何平均報酬", "考慮複利效果的平均報酬，適合衡量長期成長。"],
            ["預期報酬", "各種可能報酬依發生機率加權的平均報酬。"],
            ["名目報酬", "未調整通貨膨脹的報酬率。"],
            ["實質報酬", "名目報酬扣除通膨後的購買力報酬。"]
          ],
          points: [
            "HPR 同時包含價差與股利、利息等現金收益。",
            "波動越大，算術平均與幾何平均的差距通常越大。",
            "跨期比較購買力時應使用實質報酬。"
          ],
          memory: "報酬不只價差，還有股利利息；短期看算術，長期看幾何。",
          formula: "HPR = (P₁ − P₀ + D₁) ÷ P₀（D₁ 為期間現金收益；未計稅費）"
        },
        {
          title: "學習重點 2：風險的種類與衡量",
          body: [
            "風險是實際報酬偏離預期報酬的可能性。常用變異數與標準差衡量報酬的波動程度；標準差越大，報酬不確定性越高。",
            "總風險可分為系統風險與非系統風險。系統風險來自整體市場，無法透過分散投資消除；非系統風險來自個別公司或產業，可透過持有多檔資產降低。",
            "風險值（VaR）是在給定信賴水準與持有期間下，預期最大損失的金額；信賴水準越高、持有期間越長，VaR 通常越大。VaR 不是最大可能損失，也不能取代壓力測試。"
          ],
          terms: [
            ["風險", "實際報酬偏離預期報酬的可能性。"],
            ["變異數", "報酬偏離預期報酬的平方加權平均，衡量波動程度。"],
            ["標準差", "變異數的平方根，與報酬率同單位，較易解讀。"],
            ["系統風險", "影響整體市場、無法透過分散投資消除的風險。"],
            ["非系統風險", "個別公司或產業特有、可透過分散投資降低的風險。"],
            ["總風險", "系統風險與非系統風險的合計。"],
            ["風險值（VaR）", "在給定信賴水準與期間下，預期不會超過的最大損失金額。"]
          ],
          points: [
            "標準差越大，報酬波動越大。",
            "分散投資可降低非系統風險，但無法消除系統風險。",
            "風險衡量應與投資期間、報酬分布與基準一起看。"
          ],
          memory: "系統風險躲不掉，非系統風險可以分散；標準差量波動，β 量市場敏感度。",
          formula: "σ² = Σ pᵢ × [Rᵢ − E(R)]²"
        },
        {
          title: "學習重點 3：風險溢酬與風險趨避",
          body: [
            "投資人承擔風險通常要求額外報酬，稱為風險溢酬。風險溢酬等於風險性資產的預期報酬減去無風險利率。",
            "風險趨避程度越高的投資人，越偏好低風險資產，要求更大的風險溢酬。風險性資產的吸引力取決於預期報酬、風險與投資人的效用偏好。"
          ],
          terms: [
            ["風險溢酬", "風險性資產預期報酬高於無風險利率的部分。"],
            ["風險趨避", "投資人偏好較低風險、要求風險補償的傾向。"],
            ["無風險利率", "違約風險極低的資產報酬，常以政府公債利率代表。"],
            ["風險性資產", "報酬不確定、具有風險的資產，如股票與公司債。"],
            ["效用", "投資人對報酬與風險組合的主觀偏好程度。"]
          ],
          points: [
            "風險溢酬是承擔風險的補償，不是保證報酬。",
            "風險趨避程度越高，越可能配置較多無風險資產。",
            "不同投資人對同一風險資產可能有不同的要求報酬。"
          ],
          memory: "風險不是白吃的午餐，溢酬是補償；越怕風險，越要求補償。",
          formula: "風險溢酬 = 預期報酬 − 無風險利率"
        }
      ]
    },
    {
      id: "investment-04",
      number: 4,
      label: "第四章",
      part: 2,
      partTitle: "投資組合理論與市場效率性",
      title: "投資組合理論",
      page: "P. 27",
      summary: "以 Markowitz 投資組合理論理解分散投資、共變異數、效率前緣與最適投資組合。",
      sourceIds: ["twse-edu", "sfi", "naer", "ntu-ocw", "wiki"],
      sections: [
        {
          title: "學習重點 1：分散投資與投資組合報酬",
          body: [
            "投資組合的預期報酬是各資產預期報酬的加權平均，但投資組合風險不是各資產標準差的加權平均，還要考慮資產間的共變異數與相關係數。",
            "相關係數越低，分散效果越好。當兩資產完全負相關時，理論上可組合出風險很低的投資組合；實務上資產間多為正相關，分散只能降低部分風險。"
          ],
          terms: [
            ["投資組合", "由多種資產依權重組成的投資組合。"],
            ["分散投資", "將資金配置於不同資產，以降低非系統風險。"],
            ["共變異數", "兩資產報酬同向或反向變動的程度。"],
            ["相關係數", "標準化後的共變異數，介於 −1 與 1 之間。"],
            ["投資組合報酬", "各資產報酬依權重加權的平均。"],
            ["投資組合風險", "考慮各資產變異數與共變異數後的組合標準差。"]
          ],
          points: [
            "投資組合報酬是加權平均，風險則不是。",
            "相關係數越低，分散風險的效果越好。",
            "分散投資無法消除系統風險。"
          ],
          memory: "報酬加權平均，風險看共變異數；相關越低，分散越有效。",
          formula: "E(Rₚ) = w₁E(R₁) + w₂E(R₂)；σₚ² = w₁²σ₁² + w₂²σ₂² + 2w₁w₂ρ₁₂σ₁σ₂"
        },
        {
          title: "學習重點 2：效率前緣與最適投資組合",
          body: [
            "在給定風險下，能提供最高預期報酬的組合稱為效率投資組合；所有效率組合連成的曲線稱為效率前緣。效率前緣左下方的組合不是效率組合。",
            "加入無風險資產後，投資人可在無風險資產與風險性投資組合之間配置，形成資本配置線。最適組合取決於投資人的風險趨避程度與效率前緣的切點。"
          ],
          terms: [
            ["效率前緣", "在相同風險下提供最高報酬，或在相同報酬下風險最低的投資組合連線。"],
            ["最小變異數組合", "效率前緣上風險最低的投資組合。"],
            ["資本配置線", "無風險資產與風險性投資組合連線，描述風險與報酬的取捨。"],
            ["最適投資組合", "投資人效用最高的風險與報酬組合。"],
            ["風險趨避", "投資人偏好低風險、要求風險補償的傾向。"]
          ],
          points: [
            "效率前緣上的組合才值得考慮。",
            "風險趨避程度決定最適組合在資本配置線上的位置。",
            "加入無風險資產可改善風險與報酬的取捨。"
          ],
          memory: "效率前緣找最好的，資本配置線配無風險；最適點看個人怕不怕風險。",
          ratioFormulaId: "sharpe-ratio",
          formula: ""
        },
        {
          title: "學習重點 3：系統風險與分散極限",
          body: [
            "隨著投資組合持有的資產增加，非系統風險會逐漸下降，但系統風險仍然存在。因此分散投資可以降低風險，但不能把風險降到零。",
            "投資人真正關心的是加入投資組合後新增的風險，也就是系統風險。這個概念是 CAPM 與 β 的基礎。"
          ],
          terms: [
            ["可分散風險", "非系統風險，可透過增加資產數目降低。"],
            ["不可分散風險", "系統風險，來自整體市場，無法透過分散消除。"],
            ["市場風險", "整體市場波動帶來的風險，與 β 有關。"],
            ["特有風險", "個別公司或產業特有、可分散的風險。"]
          ],
          points: [
            "分散投資的效果在資產數目增加到一定程度後遞減。",
            "系統風險才是市場願意給付風險溢酬的主要來源。",
            "β 衡量個別資產對市場風險的敏感度。"
          ],
          memory: "分散能消掉公司風險，消不掉市場風險；剩下來的，就是 β 在管的事。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-05",
      number: 5,
      label: "第五章",
      part: 2,
      partTitle: "投資組合理論與市場效率性",
      title: "CAPM模型",
      page: "P. 27",
      summary: "理解 CAPM 的假設、市場投資組合、β 與證券市場線，並能用 CAPM 判斷資產是否被低估或高估。",
      sourceIds: ["twse-edu", "sfi", "naer", "ntu-ocw", "cfainstitute", "wiki"],
      sections: [
        {
          title: "學習重點 1：CAPM 的假設與市場投資組合",
          body: [
            "CAPM 假設投資人理性、風險趨避、可自由借貸無風險資產、市場無摩擦且預期同質。在這些假設下，所有投資人會持有相同的風險性投資組合，即市場投資組合。",
            "市場投資組合包含所有風險性資產，常用大盤指數代表。CAPM 認為只有系統風險會得到補償，非系統風險可透過分散消除。",
            "Beta 係數主要有兩種推導途徑：統計學的市場模型（單因子線性迴歸，實務計算用），以及財務學的邊際風險貢獻（CAPM 均衡角度）。以下以 \\(p\\) 代表個股或子投資組合。"
          ],
          highlights: ["CAPM 認為只有系統風險會得到補償，非系統風險可透過分散消除。"],
          subsections: [
            {
              title: "一、投資人行為假設（第 1–5 項）",
              body: [
                "1. 風險趨避：在相同預期報酬下，投資人偏好風險較低的投資組合；風險越高，要求的風險溢酬越大。",
                "2. 預期效用最大化：投資人依平均數－變異數（Mean-Variance）準則決策，只關心報酬的期望值與變異數（標準差）。",
                "3. 同質預期：所有投資人對各資產的預期報酬、變異數與共變異數有相同看法，因此面對相同的效率前緣。",
                "4. 單一投資期間：所有投資人的投資期限相同（例如一期），並在期末評估績效。",
                "5. 價格接受者：單一投資人的交易規模很小，不足以影響資產價格，市場為完全競爭。"
              ]
            },
            {
              title: "二、市場環境假設（第 6–9 項）",
              body: [
                "6. 存在無風險資產：所有投資人可以用相同的無風險利率 \\(R_f\\) 無限制地借入或貸出資金。",
                "7. 資本市場完全（無摩擦）：無交易成本、無稅負（或稅負不影響投資決策）、無賣空限制，且資產可無限分割。",
                "8. 資訊充分且免費：所有資訊同時、免費地提供給所有投資人。",
                "9. 所有資產皆可交易：包括人力資本等，市場投資組合涵蓋所有風險性資產。"
              ]
            },
            {
              title: "三、推導結果與模型延伸",
              body: [
                "在九項假設下，所有投資人持有相同的切點投資組合（tangency portfolio），也就是市場投資組合。個別資產的預期報酬只由系統性風險 β 決定：\\(E(R_i)=R_f+\\beta_i[E(R_m)-R_f]\\)，其中 \\(\\beta_i=\\dfrac{\\operatorname{Cov}(R_i,R_m)}{\\operatorname{Var}(R_m)}\\)。",
                "現實中假設不完全成立，例如借貸利率不同、存在交易成本與稅負。Black 零貝塔 CAPM 放寬無風險借貸假設；跨期 CAPM（ICAPM）加入跨期避險需求；Fama-French 三因子模型再加入規模（SMB）與價值（HML）因子。",
                "考試時先記兩大類九項假設，再記每個延伸模型放寬哪一項：零貝塔 CAPM 對應「無風險借貸」、ICAPM 對應「單一投資期間」、Fama-French 對應「只有市場因子」。"
              ],
              formula: "\\begin{gathered}\\boxed{E(R_i)=R_f+\\beta_i[E(R_m)-R_f]}\\\\[8pt]\\boxed{\\beta_i=\\dfrac{\\operatorname{Cov}(R_i,R_m)}{\\operatorname{Var}(R_m)}}\\end{gathered}"
            },
            {
              title: "四、統計學推導：市場模型與共變異數展開",
              body: [
                "在計量金融中，我們將投資組合報酬 \\(R_p\\) 對市場報酬 \\(R_m\\) 做單因子線性迴歸，稱為市場模型（Market Model）：\\(R_p=\\alpha_p+\\beta_pR_m+\\epsilon_p\\)。其中 \\(\\epsilon_p\\) 為殘差項，代表與市場無關的非系統性風險，且 \\(\\operatorname{Cov}(R_m,\\epsilon_p)=0\\)。",
                "1. 對等號兩邊同時取與 \\(R_m\\) 的共變異數：\\(\\operatorname{Cov}(R_p,R_m)=\\operatorname{Cov}(\\alpha_p+\\beta_pR_m+\\epsilon_p,R_m)\\)。",
                "2. 利用共變異數的線性性質展開：\\(\\operatorname{Cov}(R_p,R_m)=\\operatorname{Cov}(\\alpha_p,R_m)+\\beta_p\\operatorname{Cov}(R_m,R_m)+\\operatorname{Cov}(\\epsilon_p,R_m)\\)。",
                "3. 化簡各項：常數 \\(\\alpha_p\\) 與任何變數的共變異數為 0；\\(\\operatorname{Cov}(R_m,R_m)=\\operatorname{Var}(R_m)=\\sigma_m^2\\)；殘差與解釋變數不相關，故 \\(\\operatorname{Cov}(\\epsilon_p,R_m)=0\\)。",
                "4. 整理得 \\(\\beta_p=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m^2}\\)。這與 OLS 樣本斜率 \\(\\hat{\\beta}_p=\\dfrac{\\sum_t(R_{p,t}-\\bar{R}_p)(R_{m,t}-\\bar{R}_m)}{\\sum_t(R_{m,t}-\\bar{R}_m)^2}\\) 的母體形式相同；實務上對 \\(\\min_{\\alpha,\\beta}\\sum_t(R_{p,t}-\\alpha-\\beta R_{m,t})^2\\) 求最小，也會得到同一斜率。"
              ],
              formula: "\\begin{gathered}\\boxed{R_p=\\alpha_p+\\beta_pR_m+\\epsilon_p}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_p,R_m)=\\operatorname{Cov}(\\alpha_p+\\beta_pR_m+\\epsilon_p,R_m)}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_p,R_m)=\\operatorname{Cov}(\\alpha_p,R_m)+\\beta_p\\operatorname{Cov}(R_m,R_m)+\\operatorname{Cov}(\\epsilon_p,R_m)}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_p,R_m)=\\beta_p\\sigma_m^2}\\\\[8pt]\\boxed{\\beta_p=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m^2}}\\\\[8pt]\\boxed{\\hat{\\beta}_p=\\dfrac{\\sum_t(R_{p,t}-\\bar{R}_p)(R_{m,t}-\\bar{R}_m)}{\\sum_t(R_{m,t}-\\bar{R}_m)^2}}\\end{gathered}"
            },
            {
              title: "五、財務理論推導：市場組合風險的邊際貢獻",
              body: [
                "CAPM 從均衡角度問：多持有少量組合 \\(p\\)，會讓市場總風險增加多少？",
                "1. 市場組合的總變異數：假設市場投資組合由許多資產組成、權重為 \\(w_i\\)，則 \\(\\sigma_m^2=\\operatorname{Cov}\\left(\\sum_i w_iR_i,R_m\\right)=\\sum_i w_i\\operatorname{Cov}(R_i,R_m)\\)。",
                "2. 兩邊除以 \\(\\sigma_m^2\\)：\\(1=\\sum_i w_i\\dfrac{\\operatorname{Cov}(R_i,R_m)}{\\sigma_m^2}\\)。括號內的係數就是資產 \\(i\\) 的 β，代表它對市場風險的相對貢獻。",
                "3. 邊際風險貢獻：把市場組合寫成 \\(R_m=\\sum_i w_iR_i\\)，對 \\(w_p\\) 做微小調整（新增部位以無風險資產融資、其他權重固定），則 \\(\\dfrac{\\partial\\sigma_m^2}{\\partial w_p}=2\\operatorname{Cov}(R_p,R_m)\\)。由連鎖律 \\(\\dfrac{\\partial\\sigma_m^2}{\\partial w_p}=2\\sigma_m\\dfrac{\\partial\\sigma_m}{\\partial w_p}\\)，得 \\(\\dfrac{\\partial\\sigma_m}{\\partial w_p}=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m}\\)。",
                "4. 標準化：將邊際風險貢獻除以市場總風險 \\(\\sigma_m\\)，即 \\(\\beta_p=\\dfrac{\\partial\\sigma_m/\\partial w_p}{\\sigma_m}=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m^2}\\)。",
                "注意：若直接把市場寫成 \\(wR_p+(1-w)R_m\\) 且新增 \\(p\\) 時同步減少市場組合，微分在 \\(w=0\\) 會得到 \\(2[\\operatorname{Cov}(R_p,R_m)-\\sigma_m^2]\\)，而非 \\(2\\operatorname{Cov}(R_p,R_m)\\)；這是因為預算限制下多買 \\(p\\) 必須少買市場組合。上方採用的是「以無風險資產融資」的邊際風險貢獻慣例。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_m^2=\\sum_i w_i\\operatorname{Cov}(R_i,R_m)}\\\\[8pt]\\boxed{1=\\sum_i w_i\\dfrac{\\operatorname{Cov}(R_i,R_m)}{\\sigma_m^2}}\\\\[8pt]\\boxed{\\dfrac{\\partial\\sigma_m^2}{\\partial w_p}=2\\operatorname{Cov}(R_p,R_m)}\\\\[8pt]\\boxed{\\dfrac{\\partial\\sigma_m}{\\partial w_p}=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m}}\\\\[8pt]\\boxed{\\beta_p=\\dfrac{\\partial\\sigma_m/\\partial w_p}{\\sigma_m}=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m^2}}\\end{gathered}"
            },
            {
              title: "六、財工意義：特徵線斜率與風險拆解",
              body: [
                "幾何意義：\\(\\beta_p\\) 是特徵線（Security Characteristic Line, SCL）的斜率，也就是 \\(R_p\\) 對 \\(R_m\\) 的回歸直線斜率。",
                "風險拆解：由市場模型 \\(R_p=\\alpha_p+\\beta_pR_m+\\epsilon_p\\) 且 \\(\\operatorname{Cov}(R_m,\\epsilon_p)=0\\)，兩邊取變異數得 \\(\\sigma_p^2=\\beta_p^2\\sigma_m^2+\\sigma_{\\epsilon_p}^2\\)。",
                "其中 \\(\\beta_p^2\\sigma_m^2\\) 是系統性風險，\\(\\sigma_{\\epsilon_p}^2\\) 是非系統性風險。β 只衡量系統風險；非系統風險可透過分散投資降低，因此市場不會給予額外補償。"
              ],
              formula: "\\begin{gathered}\\boxed{\\beta_p=\\text{特徵線斜率}=\\dfrac{\\operatorname{Cov}(R_p,R_m)}{\\sigma_m^2}}\\\\[8pt]\\boxed{\\sigma_p^2=\\beta_p^2\\sigma_m^2+\\sigma_{\\epsilon_p}^2}\\end{gathered}"
            }
          ],
          terms: [
            ["CAPM", "資本資產定價模型，用系統風險解釋資產預期報酬。"],
            ["市場投資組合", "包含所有風險性資產的理論投資組合，常以大盤指數代表。"],
            ["系統風險", "影響整體市場、無法分散的風險。"],
            ["β（Beta）", "資產報酬對市場報酬的敏感度，衡量系統風險。"],
            ["特徵線", "以市場報酬解釋個股報酬的迴歸直線；斜率即為 β。"],
            ["最小平方法（OLS）", "讓殘差平方和最小的參數估計方法；β 是特徵線的 OLS 斜率。"],
            ["市場模型（Market Model）", "以市場報酬解釋個股或組合報酬的單因子迴歸：\\(R_p=\\alpha_p+\\beta_pR_m+\\epsilon_p\\)。"],
            ["邊際風險貢獻（Marginal Risk Contribution）", "新增少量資產對市場總風險的邊際影響；標準化後即為 β。"],
            ["效率市場", "價格已充分反映可得資訊的市場。"],
            ["無風險利率", "CAPM 中的無風險借貸利率，常以政府公債利率代表。"],
            ["風險趨避（Risk Aversion）", "相同預期報酬下偏好低風險；風險越高，要求的風險溢酬越大。"],
            ["同質預期（Homogeneous Expectations）", "所有投資人對預期報酬、變異數與共變異數有相同看法。"],
            ["單一投資期間（Single-Period Horizon）", "所有投資人投資期限相同，並在期末評估績效。"],
            ["價格接受者（Price Taker）", "單一投資人交易規模小，無法影響資產價格。"],
            ["無摩擦市場（Frictionless Market）", "無交易成本、無稅負、無賣空限制，且資產可無限分割。"],
            ["切點投資組合（Tangency Portfolio）", "效率前緣與資本市場線的切點；CAPM 下即市場投資組合。"],
            ["零貝塔 CAPM（Black CAPM）", "放寬無風險借貸假設，以與市場零相關的零貝塔組合取代無風險利率。"],
            ["跨期 CAPM（ICAPM）", "放寬單一投資期間，加入投資人對跨期投資機會變動的避險需求。"]
          ],
          points: [
            "CAPM 假設分兩大類：投資人行為（第 1–5 項）與市場環境（第 6–9 項）。",
            "風險趨避、平均數－變異數準則與同質預期，是多數投資人持有相同市場組合的關鍵。",
            "無風險借貸利率相同且無限制，資本市場線才能成立。",
            "市場投資組合必須包含所有風險性資產，包括人力資本。",
            "Black 零貝塔 CAPM 放寬無風險借貸假設；ICAPM 放寬單一投資期間；Fama-French 加入規模與價值因子。",
            "現實中的交易成本、稅負與借貸利差，會使 CAPM 的結論偏離。",
            "CAPM 以 β 而非標準差衡量風險。",
            "市場投資組合是理論上的完全分散組合。",
            "CAPM 的假設很嚴格，實務上常作為基準模型。",
            "β 是特徵線斜率，也是 \\(\\operatorname{Cov}(R_p,R_m)\\div\\operatorname{Var}(R_m)\\)。",
            "由市場模型取共變異數可得 \\(\\operatorname{Cov}(R_p,R_m)=\\beta_p\\sigma_m^2\\)；由邊際風險貢獻可得 \\(\\beta_p=(\\partial\\sigma_m/\\partial w_p)/\\sigma_m\\)。",
            "總風險可拆成系統性風險 \\(\\beta_p^2\\sigma_m^2\\) 與非系統性風險 \\(\\sigma_{\\epsilon_p}^2\\)。"
          ],
          memory: "CAPM 九項假設分投資人行為與市場環境；Beta 兩種推導：市場模型共變異數展開、邊際風險貢獻；Beta 等於 Cov(Rp,Rm) 除以市場變異數，總風險等於系統性加非系統性。",
          formula: "E(Rᵢ) = R_f + βᵢ × [E(R_m) − R_f]"
        },
        {
          title: "學習重點 2：證券市場線與必要報酬率",
          body: [
            "證券市場線（SML）描述 β 與預期報酬的關係。β 越大，必要報酬越高；β 等於 1 代表與市場同波動，β 大於 1 代表波動大於市場。",
            "若資產的預期報酬高於 CAPM 算出的必要報酬，表示它位於 SML 上方，可能被低估；低於 SML 則可能被高估。差額稱為 α。"
          ],
          terms: [
            ["證券市場線（SML）", "以 β 為橫軸、預期報酬為縱軸的 CAPM 定價線。"],
            ["必要報酬率", "投資人承擔系統風險所要求的最低報酬。"],
            ["風險溢酬", "市場預期報酬高於無風險利率的部分。"],
            ["α（Alpha）", "實際或預期報酬高於 CAPM 必要報酬的部分。"],
            ["低估", "預期報酬高於必要報酬，價格可能偏低。"],
            ["高估", "預期報酬低於必要報酬，價格可能偏高。"]
          ],
          points: [
            "SML 的斜率是市場風險溢酬。",
            "β 越大，必要報酬越高。",
            "α 為正代表可能被低估，α 為負代表可能被高估。"
          ],
          memory: "β 定風險，SML 定報酬；在上方是被低估，在下方是被高估。",
          formula: "βᵢ = Cov(Rᵢ, R_m) ÷ Var(R_m)；α = 實際報酬 − CAPM 必要報酬"
        },
        {
          title: "學習重點 3：CAPM 的應用與限制",
          body: [
            "CAPM 常用於估算權益資金成本、計算風險調整後報酬與評估投資績效。企業評價時，可用 CAPM 算出投資人要求的必要報酬，再作為折現率。",
            "CAPM 的限制包括市場投資組合難以觀察、β 不穩定、假設過嚴與實證解釋力不足。因此實務上也常用多因子模型補充。"
          ],
          terms: [
            ["權益資金成本", "股東投資公司所要求的報酬率，可用 CAPM 估算。"],
            ["多因子模型", "以多個風險因子解釋報酬的模型，如 Fama-French 三因子模型。"],
            ["市場投資組合迷思", "真實市場組合難以完全觀察與持有。"],
            ["實證限制", "CAPM 在實際資料中解釋力有限，β 與報酬關係不總是穩定。"]
          ],
          points: [
            "CAPM 是估算必要報酬與資金成本的常用起點。",
            "β 會隨公司財務結構與景氣改變，不是固定常數。",
            "多因子模型可補足 CAPM 對其他風險因子的忽略。"
          ],
          memory: "CAPM 好用但假設多；β 會變、市場組合難找，所以還要有其他模型。",
          formula: ""
        },
        {
          title: "學習重點 4：套利定價理論與股價變動因素",
          body: [
            "套利定價理論（APT）把資產預期報酬寫成多個系統性因子的線性函數。每個因子有自己的風險溢酬，資產對因子的敏感度越高，承擔的因子風險越大，要求的預期報酬也越高。與 CAPM 相比，APT 不要求市場投資組合必須可觀察，也不假設投資人只關心市場風險，但同樣建立在無套利機會的均衡概念上。",
            "APT 的核心是「沒有免費的午餐」：若兩個資產或投資組合對所有因子的敏感度相同，卻有不同預期報酬，投資人可買低賣高、構造零風險套利部位，直到價格回到均衡。APT 本身沒有指定因子是哪些，實務上常用總體經濟意外、價值、規模、動能、獲利能力與投資等因子；因此它是一個模型家族，而不是單一公式。",
            "股價變動可回到「未來現金流量折現」：企業獲利、現金流、成長率、產業競爭與公司治理影響分子；利率、通膨、風險溢酬與市場情緒影響分母。CAPM 與 APT 幫助我們把風險拆成市場因子與其他系統性因子，但無法保證因子模型一定正確，仍需搭配產業分析、財務分析與情境評估。"
          ],
          terms: [
            ["套利定價理論（APT）", "以多個系統性因子解釋資產預期報酬的定價模型。"],
            ["因子", "與資產報酬相關、可解釋共同風險變動的變數或特徵。"],
            ["因子敏感度", "資產報酬對某一因子變動的敏感程度，常以 β 表示。"],
            ["因子風險溢酬", "承擔一單位因子風險所要求的額外預期報酬。"],
            ["套利機會", "在無風險、無額外投入下取得正報酬的機會；均衡時應不存在。"],
            ["多因子模型", "以兩個以上因子解釋報酬的模型，如 Fama-French 三因子模型。"],
            ["股價變動因素", "影響未來現金流或折現率的變數，包括獲利、成長、利率、通膨與風險溢酬。"],
            ["折現率", "把未來現金流換算為現值的報酬率，受利率與風險溢酬影響。"]
          ],
          points: [
            "APT 以多個因子解釋報酬，CAPM 可視為只有市場因子的特例。",
            "APT 的關鍵假設是無套利機會，因子數目與內容需由研究者設定。",
            "股價同時受未來現金流與折現率影響，不能只看單一因子。",
            "因子模型是分析工具，不是保證超額報酬的公式。"
          ],
          memory: "CAPM 看一個市場 β，APT 看多個因子；股價等於未來現金流折現，分子看獲利成長，分母看利率與風險。",
          formula: "E(Rᵢ) = R_f + βᵢ₁λ₁ + βᵢ₂λ₂ + … + βᵢₖλₖ（λ 為因子風險溢酬）"
        },
        {
          title: "學習重點 5：總風險分解（單因子模型）",
          body: [
            "單因子模型把股票報酬率寫成市場報酬與個股殘差的線性組合：\\(R_i=\\alpha_i+\\beta_iR_M+\\epsilon_i\\)。其中 \\(R_i\\) 為股票 i 的報酬率、\\(R_M\\) 為市場報酬率、\\(\\beta_i\\) 為股票對市場變動的敏感度、\\(\\epsilon_i\\) 為個股殘差。",
            "核心觀念是：股票報酬率的波動，來自市場因素與個股本身因素兩個部分。將報酬率方程式兩邊同時減去期望值，可得 \\(R_i-E(R_i)=\\beta_i[R_M-E(R_M)]+\\epsilon_i\\)，也就是「個股報酬偏差＝β × 市場報酬偏差＋殘差」。",
            "對兩邊取變異數，總風險 \\(\\sigma_i^2\\) 可拆成市場風險、殘差風險與共變異數項；在單因子模型假設 \\(\\operatorname{Cov}(R_M,\\epsilon_i)=0\\) 下，共變異數項為 0，得到 \\(\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2\\)。",
            "把同樣的分解套用到投資組合，可進一步看出非系統風險如何隨證券數增加而被分散；以下推導組合殘差 \\(\\epsilon_p\\) 的變異數。",
            "更進一步，兩資產報酬的共變異數也只來自共同因子；以下推導 \\(\\operatorname{Cov}(R_A,R_B)\\)，並說明 F 為市場報酬時的情況。"
          ],
          subsections: [
            {
              title: "一、從單因子模型開始",
              body: [
                "單因子模型（Single-Index Model）：\\(R_i=\\alpha_i+\\beta_iR_M+\\epsilon_i\\)。\\(\\alpha_i\\) 是固定報酬項，\\(\\beta_i\\) 是股票對市場變動的敏感度，\\(\\epsilon_i\\) 是個股殘差（非系統性因素）。",
                "兩邊同時減去期望值：\\(R_i-E(R_i)=\\beta_i[R_M-E(R_M)]+\\epsilon_i\\)。白話來說，個股報酬偏離期望值的部分，等於 β 乘上市場報酬偏離期望值的部分，再加上個股殘差。"
              ],
              table: {
                title: "單因子模型符號",
                columns: [
                  "符號",
                  "意義"
                ],
                rows: [
                  [
                    "\\(R_i\\)",
                    "股票 i 的報酬率"
                  ],
                  [
                    "\\(\\alpha_i\\)",
                    "股票的固定報酬項"
                  ],
                  [
                    "\\(\\beta_i\\)",
                    "股票對市場變動的敏感度"
                  ],
                  [
                    "\\(R_M\\)",
                    "市場報酬率"
                  ],
                  [
                    "\\(\\epsilon_i\\)",
                    "個股殘差（非系統性因素）"
                  ]
                ]
              },
              formula: "\\begin{gathered}\\boxed{R_i=\\alpha_i+\\beta_iR_M+\\epsilon_i}\\\\[8pt]\\boxed{R_i-E(R_i)=\\beta_i[R_M-E(R_M)]+\\epsilon_i}\\end{gathered}"
            },
            {
              title: "二、兩邊取變異數與共變異數項",
              body: [
                "利用變異數公式 \\(\\operatorname{Var}(X+Y)=\\operatorname{Var}(X)+\\operatorname{Var}(Y)+2\\operatorname{Cov}(X,Y)\\)，對報酬偏差式取變異數：\\(\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2+2\\beta_i\\operatorname{Cov}(R_M,\\epsilon_i)\\)。",
                "單因子模型假設市場報酬與個股殘差不相關，即 \\(\\operatorname{Cov}(R_M,\\epsilon_i)=0\\)，所以最後一項消失：\\(2\\beta_i\\operatorname{Cov}(R_M,\\epsilon_i)=0\\)，得到總風險分解公式。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2+2\\beta_i\\operatorname{Cov}(R_M,\\epsilon_i)}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_M,\\epsilon_i)=0}\\\\[8pt]\\boxed{\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2}\\end{gathered}"
            },
            {
              title: "三、系統風險與非系統風險",
              body: [
                "系統風險 \\(\\beta_i^2\\sigma_M^2\\)：來自整體市場波動，無法透過分散投資完全消除。",
                "非系統風險 \\(\\sigma_{\\epsilon i}^2\\)：來自個別公司的因素，可以透過分散投資降低。",
                "因此，單因子模型把總風險寫成「系統風險＋非系統風險」：\\(\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2\\)。"
              ],
              formula: "\\boxed{\\underbrace{\\sigma_i^2}_{\\text{總風險}}=\\underbrace{\\beta_i^2\\sigma_M^2}_{\\text{系統風險}}+\\underbrace{\\sigma_{\\epsilon i}^2}_{\\text{非系統風險}}}"
            },
            {
              title: "四、數值驗證與考試易混淆",
              body: [
                "已知 \\(\\beta_i=1.4\\)、市場變異數 \\(\\sigma_M^2=0.09\\)、殘差變異數 \\(\\sigma_{\\epsilon i}^2=0.10\\)。總風險為 \\(1.4^2\\times0.09+0.10=0.1764+0.10=0.2764\\)。",
                "考試最容易混淆的是 Beta 必須平方。因為 \\(\\operatorname{Var}(aX)=a^2\\operatorname{Var}(X)\\)，所以 Beta 是 1.4 時，系統風險要用 \\(1.4^2\\)，而不是直接乘以 1.4。",
                "記憶重點：報酬率用 Beta 乘市場報酬率；變異數用 Beta 平方乘市場變異數；單因子模型下，總風險＝系統風險＋非系統風險。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_i^2=1.4^2\\times0.09+0.10}\\\\\\boxed{\\sigma_i^2=0.1764+0.10=0.2764}\\end{gathered}"
            },
            {
              title: "五、投資組合報酬的分解",
              body: [
                "設投資組合有 n 檔證券，權重為 \\(w_i\\)，且 \\(\\sum_{i=1}^{n}w_i=1\\)。將每檔證券的單因子模型加權平均：\\(R_p=\\sum_{i=1}^{n}w_iR_i=\\alpha_p+\\beta_pR_M+\\epsilon_p\\)。",
                "其中 \\(\\alpha_p=\\sum_i w_i\\alpha_i\\)、\\(\\beta_p=\\sum_i w_i\\beta_i\\)、\\(\\epsilon_p=\\sum_i w_i\\epsilon_i\\)。組合的殘差項是各證券殘差的加權平均。",
                "模型假設：\\(E(\\epsilon_i)=0\\)、\\(\\operatorname{Cov}(\\epsilon_i,R_M)=0\\)，且不同公司的特有風險彼此獨立，\\(\\operatorname{Cov}(\\epsilon_i,\\epsilon_j)=0\\ (i\\ne j)\\)。"
              ],
              formula: "\\begin{gathered}\\boxed{R_p=\\sum_{i=1}^{n}w_iR_i=\\alpha_p+\\beta_pR_M+\\epsilon_p}\\\\[8pt]\\boxed{\\alpha_p=\\sum_{i=1}^{n}w_i\\alpha_i,\\quad \\beta_p=\\sum_{i=1}^{n}w_i\\beta_i}\\\\[8pt]\\boxed{\\epsilon_p=\\sum_{i=1}^{n}w_i\\epsilon_i}\\end{gathered}"
            },
            {
              title: "六、組合非系統風險的變異數",
              body: [
                "組合的非系統誤差項為 \\(\\epsilon_p=\\sum_i w_i\\epsilon_i\\)。取變異數：\\(\\sigma_{\\epsilon p}^2=\\operatorname{Var}(\\epsilon_p)=\\operatorname{Var}\\left(\\sum_i w_i\\epsilon_i\\right)\\)。",
                "利用變異數展開式：\\(\\sigma_{\\epsilon p}^2=\\sum_i w_i^2\\operatorname{Var}(\\epsilon_i)+\\sum_i\\sum_{j\\ne i}w_iw_j\\operatorname{Cov}(\\epsilon_i,\\epsilon_j)\\)。",
                "因為不同公司的特有風險彼此獨立，\\(\\operatorname{Cov}(\\epsilon_i,\\epsilon_j)=0\\ (i\\ne j)\\)，交叉項全部消失，得到 \\(\\sigma_{\\epsilon p}^2=\\sum_i w_i^2\\sigma_{\\epsilon i}^2\\)。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_{\\epsilon p}^2=\\operatorname{Var}\\left(\\sum_{i=1}^{n}w_i\\epsilon_i\\right)}\\\\[8pt]\\boxed{\\operatorname{Cov}(\\epsilon_i,\\epsilon_j)=0,\\quad i\\ne j}\\\\[8pt]\\boxed{\\sigma_{\\epsilon p}^2=\\sum_{i=1}^{n}w_i^2\\sigma_{\\epsilon i}^2}\\end{gathered}"
            },
            {
              title: "七、分散化效果：等權重",
              body: [
                "若採等權重 \\(w_i=\\dfrac{1}{n}\\)，則 \\(\\sigma_{\\epsilon p}^2=\\sum_{i=1}^{n}\\dfrac{1}{n^2}\\sigma_{\\epsilon i}^2=\\dfrac{1}{n}\\cdot\\dfrac{1}{n}\\sum_{i=1}^{n}\\sigma_{\\epsilon i}^2=\\dfrac{\\overline{\\sigma_\\epsilon^2}}{n}\\)，其中 \\(\\overline{\\sigma_\\epsilon^2}\\) 是平均殘差變異數。",
                "當 \\(n\\to\\infty\\) 時，\\(\\sigma_{\\epsilon p}^2\\to0\\)。這表示非系統風險可以透過分散投資消除，組合總風險最終只剩系統風險：\\(\\sigma_p^2=\\beta_p^2\\sigma_M^2+\\sigma_{\\epsilon p}^2\\to\\beta_p^2\\sigma_M^2\\)。",
                "權重以平方出現（\\(w_i^2\\)），所以分散得越平均，非系統風險越小。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_{\\epsilon p}^2=\\sum_{i=1}^{n}\\dfrac{1}{n^2}\\sigma_{\\epsilon i}^2=\\dfrac{1}{n}\\cdot\\dfrac{1}{n}\\sum_{i=1}^{n}\\sigma_{\\epsilon i}^2=\\dfrac{\\overline{\\sigma_\\epsilon^2}}{n}}\\\\[8pt]\\boxed{n\\to\\infty\\ \\Rightarrow\\ \\sigma_{\\epsilon p}^2\\to0}\\\\[8pt]\\boxed{\\sigma_p^2=\\beta_p^2\\sigma_M^2+\\sigma_{\\epsilon p}^2\\to\\beta_p^2\\sigma_M^2}\\end{gathered}"
            },
            {
              title: "八、資產 A、B 的共變異數",
              body: [
                "假設資產 A、B 的報酬由同一個共同因子 F 驅動：\\(R_A=\\alpha_A+\\beta_AF+\\epsilon_A\\)、\\(R_B=\\alpha_B+\\beta_BF+\\epsilon_B\\)。",
                "基本假設：\\(E(\\epsilon_A)=E(\\epsilon_B)=0\\)、\\(\\operatorname{Cov}(F,\\epsilon_A)=\\operatorname{Cov}(F,\\epsilon_B)=0\\)、\\(\\operatorname{Cov}(\\epsilon_A,\\epsilon_B)=0\\)；\\(\\alpha_A,\\alpha_B,\\beta_A,\\beta_B\\) 為常數。",
                "由共變異數定義，常數項不影響共變異數，故 \\(\\operatorname{Cov}(R_A,R_B)=\\operatorname{Cov}(\\beta_AF+\\epsilon_A,\\beta_BF+\\epsilon_B)\\)。利用雙線性展開：\\(=\\beta_A\\beta_B\\operatorname{Cov}(F,F)+\\beta_A\\operatorname{Cov}(F,\\epsilon_B)+\\beta_B\\operatorname{Cov}(\\epsilon_A,F)+\\operatorname{Cov}(\\epsilon_A,\\epsilon_B)\\)。",
                "代入假設，後三項都為 0，只剩 \\(\\beta_A\\beta_B\\sigma_F^2\\)：\\(\\operatorname{Cov}(R_A,R_B)=\\beta_A\\beta_B\\sigma_F^2\\)。兩資產的共變動完全來自對共同因子的敏感度。"
              ],
              formula: "\\begin{gathered}\\boxed{R_A=\\alpha_A+\\beta_AF+\\epsilon_A}\\\\[8pt]\\boxed{R_B=\\alpha_B+\\beta_BF+\\epsilon_B}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_A,R_B)=\\beta_A\\beta_B\\operatorname{Cov}(F,F)}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_A,R_B)=\\beta_A\\beta_B\\sigma_F^2}\\end{gathered}"
            },
            {
              title: "九、變異數、相關係數與市場因子",
              body: [
                "對照單一資產的變異數：\\(\\sigma_A^2=\\beta_A^2\\sigma_F^2+\\sigma_{\\epsilon_A}^2\\)。變異數多了個別風險 \\(\\sigma_{\\epsilon_A}^2\\)，但共變異數沒有，因為殘差彼此不相關。",
                "相關係數為 \\(\\rho_{AB}=\\dfrac{\\beta_A\\beta_B\\sigma_F^2}{\\sigma_A\\sigma_B}\\)。若 F 就是市場報酬 \\(F=R_M\\)，則 \\(\\sigma_F^2=\\sigma_M^2\\)，\\(\\operatorname{Cov}(R_A,R_B)=\\beta_A\\beta_B\\sigma_M^2\\)。",
                "β 的定義與迴歸斜率一致：\\(\\beta_A=\\dfrac{\\operatorname{Cov}(R_A,R_M)}{\\sigma_M^2}\\)。若使用超額報酬 \\(R_M-R_f\\)，因 \\(R_f\\) 為常數，變異數仍為 \\(\\sigma_M^2\\)。",
                "參數節省：N 個資產的共變異數矩陣只需估計 N 個 β、N 個殘差變異數與 1 個 \\(\\sigma_F^2\\)，共 \\(2N+1\\) 個參數，而非 \\(N(N+1)/2\\) 個。",
                "提醒：共變異數公式用的是變異數 \\(\\sigma_M^2\\)，不是標準差 \\(\\sigma_M\\)；兩者符號容易混淆。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_A^2=\\beta_A^2\\sigma_F^2+\\sigma_{\\epsilon_A}^2}\\\\[8pt]\\boxed{\\rho_{AB}=\\dfrac{\\beta_A\\beta_B\\sigma_F^2}{\\sigma_A\\sigma_B}}\\\\[8pt]\\boxed{\\operatorname{Cov}(R_A,R_B)=\\beta_A\\beta_B\\sigma_M^2,\\quad \\sigma_F^2=\\sigma_M^2}\\\\[8pt]\\boxed{\\beta_A=\\dfrac{\\operatorname{Cov}(R_A,R_M)}{\\sigma_M^2}}\\end{gathered}"
            }
          ],
          terms: [
            [
              "單因子模型（Single-Index Model）",
              "以市場報酬與個股殘差解釋股票報酬率的模型。"
            ],
            [
              "總風險（Total Risk）",
              "股票報酬率的變異數 \\(\\sigma_i^2\\)，包含系統與非系統風險。"
            ],
            [
              "系統風險（Systematic Risk）",
              "由整體市場波動造成，無法透過分散投資完全消除；以 \\(\\beta_i^2\\sigma_M^2\\) 衡量。"
            ],
            [
              "非系統風險（Unsystematic Risk）",
              "個別公司因素造成，可透過分散投資降低；以 \\(\\sigma_{\\epsilon i}^2\\) 衡量。"
            ],
            [
              "殘差（Residual）",
              "單因子模型無法由市場報酬解釋的個股報酬部分 \\(\\epsilon_i\\)。"
            ],
            [
              "市場變異數",
              "市場報酬率的變異數 \\(\\sigma_M^2\\)。"
            ],
            [
              "投資組合殘差（Portfolio Residual）",
              "\\(\\epsilon_p=\\sum_i w_i\\epsilon_i\\)，組合中個股殘差的加權平均。"
            ],
            [
              "等權重（Equal Weighting）",
              "每檔證券權重相同，\\(w_i=1/n\\)。"
            ],
            [
              "分散化效果（Diversification Effect）",
              "透過增加證券數降低非系統風險；等權重下組合殘差變異數為平均殘差變異數除以 n。"
            ],
            [
              "共同因子（Common Factor）",
              "驅動多個資產報酬的共同來源；單因子模型中以 F 表示。"
            ],
            [
              "因子敏感度（Factor Loading）",
              "資產報酬對共同因子變動的敏感度，即 \\(\\beta\\)。"
            ],
            [
              "共變異數矩陣（Covariance Matrix）",
              "蒐集各資產兩兩共變異數的矩陣；單因子模型下只需估計 2N+1 個參數。"
            ]
          ],
          points: [
            "單因子模型：\\(R_i=\\alpha_i+\\beta_iR_M+\\epsilon_i\\)。",
            "取變異數後，總風險＝系統風險＋非系統風險：\\(\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2\\)。",
            "關鍵假設是 \\(\\operatorname{Cov}(R_M,\\epsilon_i)=0\\)，所以共變異數項消失。",
            "變異數計算要用 Beta 平方：\\(\\operatorname{Var}(aX)=a^2\\operatorname{Var}(X)\\)。",
            "系統風險無法分散，非系統風險可以透過分散降低。",
            "組合報酬的殘差項是加權平均：\\(\\epsilon_p=\\sum_i w_i\\epsilon_i\\)。",
            "在 \\(\\operatorname{Cov}(\\epsilon_i,\\epsilon_j)=0\\) 下，\\(\\sigma_{\\epsilon p}^2=\\sum_i w_i^2\\sigma_{\\epsilon i}^2\\)。",
            "等權重時 \\(\\sigma_{\\epsilon p}^2=\\overline{\\sigma_\\epsilon^2}/n\\)，\\(n\\to\\infty\\) 時趨近 0。",
            "共變異數只保留共同因子項：\\(\\operatorname{Cov}(R_A,R_B)=\\beta_A\\beta_B\\sigma_F^2\\)。",
            "變異數包含殘差變異數，共變異數不含，因為 \\(\\operatorname{Cov}(\\epsilon_A,\\epsilon_B)=0\\)。",
            "\\(F=R_M\\) 時 \\(\\sigma_F^2=\\sigma_M^2\\)；共變異數矩陣參數由 \\(N(N+1)/2\\) 降為 \\(2N+1\\)。"
          ],
          memory: "共變異數只看共同因子：Beta 乘積乘因子變異數；變異數才加上殘差變異數。F 為市場報酬時，因子變異數就是市場變異數。",
          formula: "\\sigma_i^2=\\beta_i^2\\sigma_M^2+\\sigma_{\\epsilon i}^2"
        },
        {
          title: "學習重點 6：APT、Fama-French 與 Barra 多因子模型比較",
          body: [
            "本節把 APT、Fama-French 三／五因子與 Barra 多因子風險模型放在同一張表比較，從理論預期報酬、實證時間序列迴歸到華爾街的橫截面矩陣運算，理解三者的結構差異。",
            "共同點：三者都把報酬拆成多個系統性因子；差異在於因子是否由理論指定、如何估計因子報酬，以及模型是學術實證或機構風險管理用途。"
          ],
          terms: [
            ["APT（套利定價理論）", "以多個未指定因子與無套利條件解釋預期報酬的理論模型。"],
            ["Fama-French 三因子", "以市場、規模（SMB）與價值（HML）因子解釋報酬的實證模型。"],
            ["Fama-French 五因子", "在三因子外加入獲利（RMW）與投資（CMA）因子。"],
            ["Barra 多因子風險模型", "以產業與風格因子矩陣估計股票風險與報酬來源的機構模型。"],
            ["因子曝險（Exposure）", "股票對某一因子的敏感度，Barra 以矩陣 \\(\\mathbf{X}\\) 表示。"],
            ["時間序列迴歸", "用歷史報酬估計固定 Beta 的迴歸方法，Fama-French 常用。"],
            ["橫截面迴歸", "每一期用全市場股票反推因子報酬的迴歸方法，Barra 常用。"]
          ],
          points: [
            "APT 只給出多因子架構，未指定因子名稱；CAPM 是只有市場因子的特例。",
            "Fama-French 用 SMB、HML（五因子再加 RMW、CMA）把因子具體化，並以時間序列迴歸估計 Beta。",
            "Barra 用產業＋風格因子與橫截面矩陣運算，能拆解基金報酬的產業、風格與選股貢獻。",
            "考試比較三者時，先看「因子怎麼來、Beta 怎麼估、模型用途」三個維度。"
          ],
          memory: "APT 開門不指定因子；Fama-French 用 SMB/HML 填因子；Barra 用 \\(\\mathbf{X}\\mathbf{f}+\\mathbf{u}\\) 拆產業、風格與選股。",
          table: {
            title: "APT、Fama-French 與 Barra 多因子模型比較",
            columns: ["比較維度", "APT（套利定價理論）", "Fama-French（三／五因子）", "Barra（多因子風險模型）"],
            rows: [
              ["英文全名", "Arbitrage Pricing Theory", "Fama-French Three/Five-Factor Model", "MSCI Barra Risk Model"],
              ["名稱由來", "理論名稱（無套利定價原理）", "學者姓氏（Eugene Fama & Kenneth French）", "金融公司名（Barr Rosenberg 創立，現屬 MSCI）"],
              ["提出時間", "1976 年", "1992–1993 年（三因子）\n2015 年（五因子）", "1975 年創立（1980–90 年代成為機構主流）"],
              ["核心數學公式", "理論預期報酬形式：\n\\(E(R_i)=R_f+\\sum_{k=1}^{K}\\beta_{ik}\\lambda_k\\)", "實證時間序列迴歸（三因子）：\n\\(R_i-R_f=\\alpha_i+\\beta_{i,M}(R_m-R_f)+\\beta_{i,S}\\text{SMB}+\\beta_{i,V}\\text{HML}+\\epsilon_i\\)", "橫截面矩陣分解：\n\\(r_i=\\sum_{c}X_{ic}f_c+\\sum_{s}X_{is}f_s+u_i\\)\n矩陣簡寫：\\(\\mathbf{r}=\\mathbf{X}\\mathbf{f}+\\mathbf{u}\\)"],
              ["公式變數白話翻譯", "• \\(F_k/\\lambda_k\\)：未知的 K 個共同風險因子溢酬（可能為通膨、利率、GDP 等，理論未指定）\n• \\(\\beta_{ik}\\)：資產對第 k 個因子的敏感度", "• \\(R_m-R_f\\)：市場因子（大盤超額報酬）\n• SMB：規模因子（小型股減大型股）\n• HML：價值因子（高淨值市價比減低淨值市價比）\n• 五因子再加 RMW（獲利）與 CMA（投資）", "• \\(X_{ic},X_{is}\\)：股票 i 在國家／產業（c）與風格（s，如動能、波動、流動性）的因子曝險\n• \\(f_c,f_s\\)：當期各因子報酬率\n• \\(u_i\\)：個股專屬特質報酬（殘差）"],
              ["數學運算方向", "推導均衡定價關係（無套利條件）", "時間序列迴歸：用過去 36–60 個月歷史報酬估計固定 Beta", "橫截面迴歸：每一期用全市場數千檔股票的財務與技術指標，即時反推當期因子報酬"]
            ]
          },
          subsections: [
            {
              title: "一、三個公式背後的數學演進",
              body: [
                "1. APT 的 \\(\\sum \\beta_{ik}\\lambda_k\\)：用總和符號打開多因子的大門，但因子名稱是空白的。",
                "2. Fama-French 的 SMB + HML：直接把空白填上具體可計算的投資組合差額（Small Minus Big、High Minus Low），讓學者與量化投資人能用同一套公式驗證績效。",
                "3. Barra 的矩陣 \\(\\mathbf{r}=\\mathbf{X}\\mathbf{f}+\\mathbf{u}\\)：因子多達 30–60 個（產業虛擬變數與多種風格），改用線性代數的因子曝險矩陣 \\(\\mathbf{X}\\) 運算，能即時追蹤基金經理人是靠選股 \\(u_i\\) 還是靠產業／風格曝險 \\(\\mathbf{X}\\mathbf{f}\\) 賺錢。"
              ]
            }
          ]
        },
        {
          title: "學習重點 7：投資組合殘差變異數公式",
          body: [
            "把每檔股票的殘差 \\(e_i\\) 依權重 \\(w_i\\) 加總，就得到投資組合殘差 \\(e_p=\\sum_i w_ie_i\\)。組合殘差變異數的一般式要考慮所有兩兩共變異數；只有在殘差互不相關時，才能化簡成平方和。",
            "本節從一般式、矩陣形式一路推到單因子模型的標準式與等權重特例，並用三檔股票數值例驗證；最後說明殘差相關時為什麼分散效果會打折。"
          ],
          subsections: [
            {
              title: "一、一般式（殘差可相關）",
              body: [
                "對 \\(e_p=\\sum_i w_ie_i\\) 取變異數，利用變異數的雙線性展開，會出現所有 \\(i,j\\) 的配對：\\(\\sigma_{e_p}^2=\\operatorname{Var}\\left(\\sum_i w_ie_i\\right)=\\sum_{i=1}^{N}\\sum_{j=1}^{N}w_iw_j\\sigma_{e_ie_j}\\)。",
                "其中 \\(\\sigma_{e_ie_j}\\) 是第 i 檔與第 j 檔殘差的共變異數；當 \\(i=j\\) 時就是個股殘差變異數 \\(\\sigma_{e_i}^2\\)。",
                "把所有殘差共變異數排成 \\(N\\times N\\) 矩陣 \\(D\\)，一般式可寫成矩陣形式 \\(\\sigma_{e_p}^2=\\mathbf{w}'D\\mathbf{w}\\)，其中 \\(\\mathbf{w}\\) 是權重向量。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_{e_p}^2=\\operatorname{Var}\\left(\\sum_i w_ie_i\\right)=\\sum_{i=1}^{N}\\sum_{j=1}^{N}w_iw_j\\sigma_{e_ie_j}}\\\\[8pt]\\boxed{\\sigma_{e_p}^2=\\mathbf{w}'D\\mathbf{w}}\\end{gathered}"
            },
            {
              title: "二、單因子模型標準式（殘差互不相關）",
              body: [
                "單因子模型假設不同股票的殘差彼此不相關：\\(\\operatorname{Cov}(e_i,e_j)=0\\ (i\\ne j)\\)。此時 \\(D\\) 是對角矩陣，所有交叉項為 0，一般式只剩 \\(i=j\\) 的平方項：\\(\\sigma_{e_p}^2=\\sum_{i=1}^{N}w_i^2\\sigma_{e_i}^2\\)。",
                "開根號即得組合殘差標準差：\\(\\sigma_{e_p}=\\sqrt{\\sum_{i=1}^{N}w_i^2\\sigma_{e_i}^2}\\)。注意權重以平方出現，所以是「權重平方和」而不是權重和。"
              ],
              formula: "\\begin{gathered}\\boxed{\\operatorname{Cov}(e_i,e_j)=0,\\quad i\\ne j}\\\\[8pt]\\boxed{\\sigma_{e_p}^2=\\sum_{i=1}^{N}w_i^2\\sigma_{e_i}^2}\\\\[8pt]\\boxed{\\sigma_{e_p}=\\sqrt{\\sum_{i=1}^{N}w_i^2\\sigma_{e_i}^2}}\\end{gathered}"
            },
            {
              title: "三、等權重特例",
              body: [
                "若每檔股票權重相同 \\(w_i=1/N\\)，則 \\(\\sigma_{e_p}^2=\\sum_{i=1}^{N}\\dfrac{1}{N^2}\\sigma_{e_i}^2=\\dfrac{1}{N^2}\\sum_{i=1}^{N}\\sigma_{e_i}^2\\)。",
                "把 \\(\\sum_i\\sigma_{e_i}^2\\) 除以 N 定義為平均殘差變異數 \\(\\overline{\\sigma_e^2}\\)，可得 \\(\\sigma_{e_p}^2=\\dfrac{\\overline{\\sigma_e^2}}{N}\\)。當 \\(N\\to\\infty\\) 時，組合殘差變異數趨近 0。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_{e_p}^2=\\frac{1}{N^2}\\sum_{i=1}^{N}\\sigma_{e_i}^2=\\frac{\\overline{\\sigma_e^2}}{N}}\\\\[8pt]\\boxed{N\\to\\infty\\ \\Rightarrow\\ \\sigma_{e_p}^2\\to0}\\end{gathered}"
            },
            {
              title: "四、與總變異數的關係",
              body: [
                "單因子模型下，組合總變異數同樣拆成系統風險與非系統風險：\\(\\sigma_p^2=\\beta_p^2\\sigma_m^2+\\sum_i w_i^2\\sigma_{e_i}^2\\)，其中後半段就是 \\(\\sigma_{e_p}^2\\)。",
                "多因子模型只是把系統風險項換成 \\(\\mathbf{b}_p'\\Sigma_F\\mathbf{b}_p\\)，其中 \\(\\mathbf{b}_p\\) 是組合的因子曝險向量、\\(\\Sigma_F\\) 是因子共變異數矩陣；殘差項 \\(\\sigma_{e_p}^2\\) 的公式不變。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_p^2=\\underbrace{\\beta_p^2\\sigma_m^2}_{\\text{系統風險}}+\\underbrace{\\sum_i w_i^2\\sigma_{e_i}^2}_{\\sigma_{e_p}^2}}\\\\[8pt]\\boxed{\\sigma_p^2=\\mathbf{b}_p'\\Sigma_F\\mathbf{b}_p+\\sigma_{e_p}^2}\\end{gathered}"
            },
            {
              title: "五、數值例",
              body: [
                "三檔股票權重 \\(w=(0.5,0.3,0.2)\\)，殘差標準差 \\(\\sigma_e=(20\\%,15\\%,10\\%)\\)。先平方換成變異數：\\(0.04\\)、\\(0.0225\\)、\\(0.01\\)。",
                "組合殘差變異數為 \\(0.5^2\\times0.04+0.3^2\\times0.0225+0.2^2\\times0.01=0.01+0.002025+0.0004=0.012425\\)。",
                "開根號得組合殘差標準差 \\(\\sigma_{e_p}=\\sqrt{0.012425}\\approx0.1115=11.15\\%\\)。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_{e_p}^2=0.5^2(0.04)+0.3^2(0.0225)+0.2^2(0.01)}\\\\[8pt]\\boxed{\\sigma_{e_p}^2=0.01+0.002025+0.0004=0.012425}\\\\[8pt]\\boxed{\\sigma_{e_p}\\approx11.15\\%}\\end{gathered}"
            },
            {
              title: "六、殘差相關時的修正",
              body: [
                "若同產業或同類股的殘差會一起波動，就不能假設 \\(\\operatorname{Cov}(e_i,e_j)=0\\)，必須把交叉項加回來：\\(\\sigma_{e_p}^2=\\sum_i w_i^2\\sigma_{e_i}^2+\\sum_{i\\ne j}w_iw_j\\sigma_{e_ie_j}\\)。",
                "此時即使 \\(N\\to\\infty\\)，第一項會趨近 0，但第二項會收斂到平均殘差共變異數 \\(\\bar\\sigma_{e_ie_j}\\)，不一定為 0。也就是說，殘差相關會讓分散投資的效果打折，組合仍承擔共同殘差風險。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_{e_p}^2=\\sum_i w_i^2\\sigma_{e_i}^2+\\sum_{i\\ne j}w_iw_j\\sigma_{e_ie_j}}\\\\[8pt]\\boxed{N\\to\\infty\\ \\Rightarrow\\ \\sigma_{e_p}^2\\to\\bar\\sigma_{e_ie_j}}\\end{gathered}"
            }
          ],
          terms: [
            ["組合殘差（Portfolio Residual）", "\\(e_p=\\sum_i w_ie_i\\)，各股票殘差依權重加總。"],
            ["殘差共變異數矩陣（Residual Covariance Matrix）", "\\(D\\)，收集所有 \\(\\sigma_{e_ie_j}\\) 的 \\(N\\times N\\) 矩陣。"],
            ["殘差互不相關", "\\(\\operatorname{Cov}(e_i,e_j)=0\\ (i\\ne j)\\)，此時 \\(D\\) 為對角矩陣。"],
            ["平均殘差變異數", "\\(\\overline{\\sigma_e^2}\\)，所有個股殘差變異數的平均。"],
            ["平均殘差共變異數", "\\(\\bar\\sigma_{e_ie_j}\\)，殘差相關時組合分散效果的極限。"],
            ["因子共變異數矩陣（Factor Covariance Matrix）", "\\(\\Sigma_F\\)，多因子模型中用來計算系統風險 \\(\\mathbf{b}_p'\\Sigma_F\\mathbf{b}_p\\)。"]
          ],
          points: [
            "一般式：\\(\\sigma_{e_p}^2=\\sum_i\\sum_j w_iw_j\\sigma_{e_ie_j}=\\mathbf{w}'D\\mathbf{w}\\)。",
            "殘差互不相關時 \\(D\\) 為對角矩陣，交叉項消失：\\(\\sigma_{e_p}^2=\\sum_i w_i^2\\sigma_{e_i}^2\\)。",
            "等權重時 \\(\\sigma_{e_p}^2=\\overline{\\sigma_e^2}/N\\)，\\(N\\to\\infty\\) 趨近 0。",
            "殘差相關時 \\(N\\to\\infty\\) 只收斂到平均殘差共變異數，不會趨近 0。",
            "多因子模型只把系統項換成 \\(\\mathbf{b}_p'\\Sigma_F\\mathbf{b}_p\\)，殘差項公式不變。",
            "數值例：\\(\\sigma_{e_p}^2=0.012425\\)、\\(\\sigma_{e_p}\\approx11.15\\%\\)。"
          ],
          memory: "殘差獨立用平方和；殘差相關加交叉項；等權重除以 N；多因子只換系統項。",
          formula: "\\begin{gathered}\\boxed{\\sigma_{e_p}^2=\\mathbf{w}'D\\mathbf{w}}\\\\[8pt]\\boxed{\\sigma_{e_p}^2=\\sum_i w_i^2\\sigma_{e_i}^2}\\\\[8pt]\\boxed{\\sigma_{e_p}^2=\\frac{\\overline{\\sigma_e^2}}{N}}\\end{gathered}"
        },
        {
          title: "學習重點 8：單因子模型 R² 與非系統風險（考試精簡版）",
          body: [
            "模型：\\(R_i=\\alpha_i+\\beta_iR_m+e_i\\)，並假設 \\(\\operatorname{Cov}(R_m,e_i)=0\\)。單因子模型把個股報酬拆成市場報酬與個股殘差兩部分，因此總風險也能拆成系統風險與非系統風險。",
            "本節用判定係數 \\(R_i^2\\) 衡量「市場解釋了多少總風險」，並以 \\(1-R_i^2\\) 表示非系統風險占總風險的比例。兩者相加等於 1，是考試最常考的關係。"
          ],
          subsections: [
            {
              title: "一、核心公式：總風險分解",
              body: [
                "對模型兩邊取變異數，並利用 \\(\\operatorname{Cov}(R_m,e_i)=0\\)，總變異數可拆成系統風險變異數與殘差變異數：\\(\\sigma_i^2=\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2\\)。",
                "系統風險變異數 \\(\\beta_i^2\\sigma_m^2\\) 來自整體市場波動，無法靠分散投資消除；非系統風險變異數 \\(\\sigma_{e_i}^2\\) 來自個股特有因素，可透過分散投資降低。"
              ],
              formula: "\\begin{gathered}\\boxed{\\sigma_i^2=\\underbrace{\\beta_i^2\\sigma_m^2}_{\\text{系統}}+\\underbrace{\\sigma_{e_i}^2}_{\\text{非系統}}}\\\\[8pt]\\boxed{\\sigma_i^2=\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2}\\end{gathered}"
            },
            {
              title: "二、判定係數 R² 與非系統風險比例",
              body: [
                "判定係數 \\(R_i^2\\) 定義為「系統風險變異數占總變異數的比例」，也就是市場報酬對個股報酬的解釋力：\\(R_i^2=\\dfrac{\\beta_i^2\\sigma_m^2}{\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2}=\\dfrac{\\beta_i^2\\sigma_m^2}{\\sigma_i^2}\\)。",
                "剩下沒有被市場解釋的部分，就是非系統風險比例：\\(1-R_i^2=\\dfrac{\\sigma_{e_i}^2}{\\sigma_i^2}\\)。因此 \\(R_i^2+(1-R_i^2)=1\\)。",
                "\\(R_i^2\\) 越高，代表市場解釋力越強、個股特有風險占比越低；\\(1-R_i^2\\) 越高，代表個股特有風險占比越高，分散投資的效益也越大。"
              ],
              formula: "\\begin{gathered}\\boxed{R_i^2=\\dfrac{\\beta_i^2\\sigma_m^2}{\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2}=\\dfrac{\\beta_i^2\\sigma_m^2}{\\sigma_i^2}}\\\\[8pt]\\boxed{1-R_i^2=\\dfrac{\\sigma_{e_i}^2}{\\sigma_i^2}}\\\\[8pt]\\boxed{R_i^2+(1-R_i^2)=1}\\end{gathered}"
            },
            {
              title: "三、名詞對照",
              body: [
                "下表把公式中的三個變異數與兩個比例放在一起對照，考試時先認符號，再判斷是「系統」還是「非系統」。"
              ],
              table: {
                title: "R² 與非系統風險名詞對照",
                columns: ["符號", "English", "中文"],
                rows: [
                  ["\\(\\beta_i^2\\sigma_m^2\\)", "Systematic Variance", "系統風險變異數"],
                  ["\\(\\sigma_{e_i}^2\\)", "Residual / Non-systematic Variance", "殘差／非系統風險變異數"],
                  ["\\(\\sigma_i^2\\)", "Total Variance", "總變異數"],
                  ["\\(R_i^2\\)", "Coefficient of Determination", "判定係數（市場解釋力）"],
                  ["\\(1-R_i^2\\)", "Non-systematic Risk Proportion", "非系統風險比例"]
                ]
              }
            },
            {
              title: "四、記憶重點與解題速記",
              body: [
                "記憶重點：系統風險無法靠分散投資消除；非系統風險可透過充分分散投資降低。",
                "\\(R_i^2\\) 越高，市場解釋力越強，個股特有風險占比越低；\\(1-R_i^2\\) 越高，個股特有風險占比越高，分散投資效益越大。",
                "解題速記：已知 \\(\\beta_i\\)、\\(\\sigma_m\\)、\\(\\sigma_{e_i}\\) 時，先算 \\(\\beta_i^2\\sigma_m^2\\)，再除以 \\((\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2)\\) 即得 \\(R_i^2\\)；\\(1-R_i^2\\) 則直接用 \\(\\sigma_{e_i}^2/\\sigma_i^2\\)。",
                "數值例：若 \\(\\beta_i=1.4\\)、\\(\\sigma_m^2=0.09\\)、\\(\\sigma_{e_i}^2=0.10\\)，則 \\(\\beta_i^2\\sigma_m^2=1.96\\times0.09=0.1764\\)、\\(\\sigma_i^2=0.2764\\)，所以 \\(R_i^2=0.1764/0.2764\\approx0.6382\\)、\\(1-R_i^2\\approx0.3618\\)。"
              ],
              formula: "\\begin{gathered}\\boxed{R_i^2=\\dfrac{0.1764}{0.2764}\\approx0.6382}\\\\[8pt]\\boxed{1-R_i^2=\\dfrac{0.10}{0.2764}\\approx0.3618}\\end{gathered}"
            }
          ],
          terms: [
            ["系統風險變異數（Systematic Variance）", "\\(\\beta_i^2\\sigma_m^2\\)，由市場波動造成、無法分散的風險。"],
            ["殘差變異數（Residual Variance）", "\\(\\sigma_{e_i}^2\\)，個股特有、可透過分散投資降低的風險。"],
            ["總變異數（Total Variance）", "\\(\\sigma_i^2\\)，系統風險變異數與非系統風險變異數之和。"],
            ["判定係數（Coefficient of Determination）", "\\(R_i^2\\)，市場報酬解釋個股總風險的比例，等於系統風險變異數除以總變異數。"],
            ["非系統風險比例", "\\(1-R_i^2\\)，未被市場解釋的風險占總風險的比例。"]
          ],
          points: [
            "模型：\\(R_i=\\alpha_i+\\beta_iR_m+e_i\\)，且 \\(\\operatorname{Cov}(R_m,e_i)=0\\)。",
            "總風險分解：\\(\\sigma_i^2=\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2\\)。",
            "判定係數：\\(R_i^2=\\beta_i^2\\sigma_m^2/\\sigma_i^2\\)；非系統風險比例：\\(1-R_i^2=\\sigma_{e_i}^2/\\sigma_i^2\\)。",
            "\\(R_i^2+(1-R_i^2)=1\\)，兩者互補。"
          ],
          memory: "總風險拆兩塊：系統 \\(\\beta_i^2\\sigma_m^2\\)、非系統 \\(\\sigma_{e_i}^2\\)；\\(R^2\\) 是市場解釋比例，\\(1-R^2\\) 是非系統風險比例。",
          formula: "\\begin{gathered}\\boxed{\\sigma_i^2=\\beta_i^2\\sigma_m^2+\\sigma_{e_i}^2}\\\\[8pt]\\boxed{R_i^2=\\dfrac{\\beta_i^2\\sigma_m^2}{\\sigma_i^2}}\\\\[8pt]\\boxed{1-R_i^2=\\dfrac{\\sigma_{e_i}^2}{\\sigma_i^2}}\\end{gathered}"
        }
      ]
    },
    {
      id: "investment-06",
      number: 6,
      label: "第六章",
      part: 2,
      partTitle: "投資組合理論與市場效率性",
      title: "效率市場假說",
      page: "P. 27",
      summary: "了解效率市場的三種形式、資訊與價格的關係，以及市場異象與行為財務對效率市場的挑戰。",
      sourceIds: ["twse-edu", "sfi", "naer", "wiki"],
      sections: [
        {
          title: "學習重點 1：效率市場的層次",
          body: [
            "效率市場假說（EMH）主張資產價格已充分反映可得資訊，投資人難以持續利用這些資訊取得超額報酬。依資訊集合不同，分為弱式、半強式與強式效率。",
            "弱式效率指價格已反映過去價格與成交量；半強式效率指價格已反映所有公開資訊；強式效率指價格已反映所有資訊，包括未公開的內線資訊。"
          ],
          table: {
            title: "效率市場假說（EMH）比較表",
            columns: ["效率形式", "已反映的資訊", "技術分析", "基本分析", "內線消息"],
            rows: [
              ["弱式效率（Weak Form）", "過去價格與成交量", "難以取得超額報酬", "仍可能取得超額報酬", "仍可能取得超額報酬"],
              ["半強式效率（Semi-Strong Form）", "所有公開資訊，如財報、新聞與公告", "難以取得超額報酬", "難以取得超額報酬", "仍可能取得超額報酬"],
              ["強式效率（Strong Form）", "所有公開與未公開資訊", "難以取得超額報酬", "難以取得超額報酬", "難以取得超額報酬"]
            ],
            note: "「難以取得超額報酬」是指長期、扣除交易成本後難以持續打敗市場，不代表單次交易完全不可能獲利。"
          },
          terms: [
            ["效率市場假說（EMH）", "價格已充分反映可得資訊，難以持續獲得超額報酬。"],
            ["弱式效率", "價格已反映過去價格與交易量等歷史資訊。"],
            ["半強式效率", "價格已反映所有公開資訊，如財報、新聞與公告。"],
            ["強式效率", "價格已反映所有資訊，包括未公開的內線資訊。"],
            ["資訊集", "效率市場分類所對應的資訊範圍。"],
            ["超額報酬", "高於基準或必要報酬的報酬。"]
          ],
          points: [
            "三種效率是資訊範圍由窄到寬的排列。",
            "半強式效率下，公開資訊分析難以持續打敗市場。",
            "強式效率是最嚴格、實務上最難成立的形式。"
          ],
          memory: "弱式看過去價格，半強式看公開資訊，強式連內線都知道；越強，越難賺超額報酬。",
          formula: ""
        },
        {
          title: "學習重點 2：市場異象與行為財務",
          body: [
            "市場異象是指難以用效率市場解釋的報酬型態，例如規模效應、價值效應、動能效應與過度反應。這些現象可能來自風險補償、資料探勘或行為偏誤。",
            "行為財務學放寬理性假設，強調過度自信、錨定、損失趨避與從眾等偏誤。套利限制與雜訊交易也可能讓價格暫時偏離基本面。"
          ],
          terms: [
            ["市場異象", "難以用效率市場解釋的持續性報酬型態。"],
            ["動能效應", "過去表現較好的資產短期內可能持續較強。"],
            ["過度反應", "價格對新資訊反應過大，之後可能修正。"],
            ["行為財務", "以心理與行為偏誤解釋投資人決策與價格的學問。"],
            ["套利限制", "阻礙套利者修正錯誤定價的摩擦，如放空限制與交易成本。"],
            ["雜訊交易", "非基於基本面的交易，可能使價格暫時偏離價值。"]
          ],
          points: [
            "市場異象不代表市場一定無效率，可能只是風險補償。",
            "行為偏誤與套利限制可解釋部分價格偏離。",
            "效率市場仍是重要的基準假說，不是絕對真理。"
          ],
          memory: "效率市場說價格知道一切，行為財務說人有偏誤；異象是兩者之間的問號。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-07",
      number: 7,
      label: "第七章",
      part: 3,
      partTitle: "金融投資商品",
      title: "債券價格與收益率",
      page: "P. 75",
      summary: "掌握債券現金流折現、到期殖利率、當期收益率，以及存續期間、凸性與利率風險管理。",
      sourceIds: ["twse", "tpex", "cbc", "twse-edu", "cfainstitute", "naer"],
      sections: [
        {
          title: "學習重點 1：債券價格與現金流",
          body: [
            "債券價格是未來利息與本金現金流的折現值。票面利率、面額、到期日與市場殖利率共同決定價格；殖利率上升，債券價格下降。公式中的 C 為每期票息、F 為面額、y 為每期殖利率、n 為期數。",
            "當票面利率等於殖利率時，債券價格等於面額；票面利率高於殖利率時，價格高於面額（溢價）；低於殖利率時，價格低於面額（折價）。"
          ],
          terms: [
            ["債券", "發行人承諾支付利息與本金的債務證券。"],
            ["票面利率", "債券發行時約定、按面額計算的利率。"],
            ["面額", "債券到期時發行人償還的本金金額。"],
            ["到期日", "債券本金清償的日期。"],
            ["折現率", "將未來現金流換算為現值的利率，通常用殖利率。"],
            ["債券價格", "未來利息與本金現金流的折現值。"]
          ],
          points: [
            "債券價格與殖利率反向變動。",
            "票面利率越低、到期越長，價格對利率越敏感。",
            "折價、平價、溢價取決於票面利率與殖利率的關係。"
          ],
          memory: "利率漲，債券跌；票面低、到期長，價格最怕利率動。",
          formula: "P = Σₜ₌₁ⁿ C ÷ (1+y)ᵗ + F ÷ (1+y)ⁿ（C 為每期票息、F 為面額、y 為每期殖利率、n 為期數）"
        },
        {
          title: "學習重點 2：債券收益率衡量",
          body: [
            "當期收益率只考慮每年利息與目前價格，未考慮資本利得或損失；到期殖利率（YTM）則考慮持有至到期的所有現金流，是債券的內部報酬率。",
            "持有期間報酬還包括再投資報酬與價差。若利率下降，利息再投資報酬降低，但債券價格可能上升，兩者對總報酬的影響方向不同。"
          ],
          terms: [
            ["當期收益率", "每年票面利息除以目前債券價格。"],
            ["到期殖利率（YTM）", "持有債券至到期、再投資報酬率固定下的內部報酬率。"],
            ["持有期間報酬", "持有期間的利息、價差與再投資報酬合計。"],
            ["價差報酬", "債券買賣價格差異造成的報酬或損失。"],
            ["再投資報酬", "收到利息後再投資所獲得的報酬。"],
            ["利率風險", "利率變動造成債券價格變動的風險。"]
          ],
          points: [
            "當期收益率忽略資本利得，不能完全代表總報酬。",
            "YTM 假設利息可按相同殖利率再投資。",
            "利率變動同時影響價格與再投資報酬。"
          ],
          memory: "當期收益率只看利息，YTM 看到到期；價格與再投資，兩股力量在拉鋸。",
          formula: "當期收益率 = 每年票面利息 ÷ 目前價格"
        },
        {
          title: "學習重點 3：存續期間與利率風險",
          body: [
            "存續期間是債券現金流的加權平均到期時間，也是價格對利率敏感度的衡量。修正存續期間可估算殖利率變動 1 個百分點時，債券價格的百分比變動。",
            "凸性描述價格與殖利率關係的曲度。當利率大幅變動時，單用存續期間會低估價格上升、高估價格下跌；凸性可修正這個誤差。免疫策略則讓資產與負債的存續期間匹配。"
          ],
          terms: [
            ["存續期間（Duration）", "債券現金流加權平均到期時間，衡量價格對利率的敏感度。"],
            ["修正存續期間", "Macaulay 存續期間除以 (1 + y/k)，用來估算殖利率變動對債券價格的百分比影響。"],
            ["凸性", "價格與殖利率關係的曲度，修正存續期間對大幅利率變動的誤差。"],
            ["免疫策略", "調整資產現值與存續期間以匹配負債，降低利率風險。"],
            ["利率風險", "利率變動造成債券價格或收益變動的風險。"],
            ["再投資風險", "利息再投資時利率下降的風險。"]
          ],
          points: [
            "存續期間越長，利率風險越大。",
            "修正存續期間可估算小幅利率變動的價格影響。",
            "凸性使價格上升幅度大於下降幅度，對投資人有利。"
          ],
          memory: "存續期間量敏感度，凸性修曲度，免疫配負債；利率一動，長債最痛。",
          formula: "價格變動率 ≈ −D* × Δy + ½ × 凸性 × (Δy)²；D* = D ÷ (1 + y/k)（D 為 Macaulay 存續期間（年）、y 為年化殖利率、k 為每年付息次數；Δy 與凸性採相同週期，Δy 用小數，1 個百分點 = 0.01）"
        },
        {
          title: "學習重點 4：利率期限結構",
          body: [
            "利率期限結構描述不同到期日的無風險利率之間的關係，畫成圖就是殖利率曲線。正常曲線向上傾斜，平坦曲線表示長短期利率接近，倒掛曲線則是短期利率高於長期利率。",
            "預期理論認為長期利率反映未來短期利率的預期；流動性偏好理論加入期限溢酬，長債因利率風險較高而要求較高報酬；市場區隔理論則認為不同期限市場由各自供需決定。倒掛常被視為景氣衰退的領先訊號，但不是保證。"
          ],
          terms: [
            ["利率期限結構", "不同到期日無風險利率之間的關係。"],
            ["殖利率曲線", "以到期日為橫軸、殖利率為縱軸的曲線。"],
            ["預期理論", "長期利率由未來短期利率預期決定的理論。"],
            ["流動性偏好理論", "長債因流動性與利率風險較高，需提供期限溢酬。"],
            ["市場區隔理論", "不同期限資金市場各有供需，長短期利率不一定連動。"],
            ["期限溢酬", "投資人持有長債所要求的額外報酬。"]
          ],
          points: [
            "正常、平坦、倒掛是殖利率曲線的三種基本形狀。",
            "預期理論看未來短期利率，流動性偏好理論加入期限溢酬。",
            "倒掛是景氣訊號之一，仍要搭配其他指標判讀。"
          ],
          memory: "長短期利率連成一條線：預期看未來，溢酬補風險，倒掛要小心景氣。",
          formula: "(1 + y_n)^n = (1 + y_1)(1 + f_2)…(1 + f_n)（y_n 為 n 期即期利率、f_t 為隱含遠期利率；無套利、相同複利單位）"
        },
        {
          title: "學習重點 5：利率水準的決定",
          body: [
            "利率水準是指整體市場利率的高低，不是不同到期日之間的相對關係。可貸資金理論從儲蓄供給與投資需求解釋利率；流動性偏好理論從貨幣供需與持有貨幣的機會成本解釋短期利率；央行則透過政策利率、公開市場操作與準備金制度影響短期資金價格。",
            "名目利率可拆成實質利率與預期通膨，這是費雪效果的核心。經濟成長、通膨預期、政府赤字、風險溢酬與國際資金流動也會推升或壓低利率。央行通常只能直接控制短期利率，長期利率則由市場對未來短期利率的預期、期限溢酬與債券供需共同決定。",
            "利率水準與利率期限結構要分開看：水準回答「現在利率高不高」，期限結構回答「長短期利率的相對形狀」。殖利率曲線倒掛代表短期利率高於長期利率，可能是緊縮政策或景氣預期轉弱的訊號，但不等於所有長債都會上漲，仍要考慮信用風險與流動性。"
          ],
          terms: [
            ["利率水準", "整體市場利率的高低，通常以政策利率或代表性市場利率觀察。"],
            ["可貸資金理論", "以儲蓄供給與投資需求解釋利率決定的理論。"],
            ["流動性偏好理論", "以貨幣供給與貨幣需求解釋短期利率的理論。"],
            ["費雪效果", "名目利率約等於實質利率加預期通膨率。"],
            ["政策利率", "央行用以引導市場利率的短期利率工具。"],
            ["期限溢酬", "投資人持有長債所要求的額外報酬。"],
            ["利率期限結構", "不同到期日利率之間的相對關係，與利率水準不同。"]
          ],
          points: [
            "利率水準看高低，期限結構看長短，兩者不能混為一談。",
            "央行對短期利率影響較直接，長期利率受預期與期限溢酬影響。",
            "通膨預期上升通常推升名目利率，但不一定推升實質利率。",
            "倒掛是景氣訊號之一，仍要搭配信用利差與其他指標判讀。"
          ],
          memory: "水準看高低，結構看長短；短率看央行，長率看預期與溢酬；名目利率約等於實質利率加通膨預期。",
          formula: "i ≈ r + πᵉ（費雪方程式）；實質利率 ≈ 名目利率 − 通膨預期"
        },
        {
          title: "學習重點 6：債券投資組合管理",
          body: [
            "債券投資組合管理可分為被動與主動兩大類。被動策略以複製債券指數或取得市場報酬為目標，包括完全複製、增強型指數化與 ETF／基金；債券市場券種多、流動性差異大，完全複製成本高，因此常用取樣、分層或風險因子匹配來控制追蹤誤差。",
            "主動策略則依利率、殖利率曲線、信用利差與個別債券相對價值調整部位。常見的期限配置包括子彈型（集中中間到期日）、啞鈴型（集中在短端與長端）與階梯型（平均分散各到期日）。在相同存續期間下，啞鈴型通常有較高凸性；階梯型則分散再投資時點與利率風險。",
            "負債驅動投資（LDI）與免疫策略用於匹配未來負債。單一負債可用存續期間匹配；多個負債則要讓資產與負債的貨幣存續期間或 BPV 相近，並確認資產現值不低於負債、資產凸性與現金流分散度足夠。免疫不是一次設定就好，利率變動後存續期間會漂移，必須定期再平衡；現金流匹配則更直接地用債券現金流對應負債支出。"
          ],
          terms: [
            ["債券投資組合管理", "依目標、風險與負債需求配置債券並持續調整的過程。"],
            ["子彈型策略", "將債券到期日集中在某一期間，對利率曲線中段變化較敏感。"],
            ["啞鈴型策略", "將資金集中在短端與長端債券，通常有較高凸性。"],
            ["階梯型策略", "把資金平均分散在不同到期日，降低再投資時點風險。"],
            ["免疫策略", "調整資產存續期間與現值以匹配負債，降低利率風險。"],
            ["現金流匹配", "安排債券現金流在時間與金額上對應負債支出。"],
            ["負債驅動投資（LDI）", "以未來負債為核心決定資產配置的投資方法。"],
            ["BPV", "基準點價值，修正存續期間乘以市場價值再乘以 0.0001。"],
            ["追蹤誤差", "投資組合報酬與基準指數報酬差異的波動程度。"]
          ],
          points: [
            "被動債券投資不等於買進後不管，仍需追蹤指數與再平衡。",
            "子彈、啞鈴、階梯是三種期限配置，風險與凸性不同。",
            "免疫要匹配存續期間或 BPV，且利率變動後要動態調整。",
            "多個負債的免疫除 BPV 匹配外，還要考慮資產現值與凸性條件。"
          ],
          memory: "子彈集中、啞鈴兩端、階梯分散；免疫配存續期間，現金流匹配更保守；被動也要追蹤與再平衡。",
          formula: "BPV = 修正存續期間 × 市場價值 × 0.0001；免疫：資產 BPV ≈ 負債 BPV"
        }
      ]
    },
    {
      id: "investment-08",
      number: 8,
      label: "第八章",
      part: 3,
      partTitle: "金融投資商品",
      title: "股票市場",
      page: "P. 75",
      summary: "認識股票種類、交易市場與評價方法，並理解股利折現、本益比、股利成長與股票報酬風險。",
      sourceIds: ["twse", "twse-edu", "sfi", "naer"],
      sections: [
        {
          title: "學習重點 1：股票種類與市場交易",
          body: [
            "普通股代表公司所有權，股東享有投票權與剩餘盈餘分配權；特別股通常優先分配股利，但投票權受限。股票在初級市場發行，在次級市場交易。",
            "除息是股價扣除現金股利，除權是股價調整以反映股票股利或認購權。除息除權後股價下降，不代表投資人一定虧損。"
          ],
          terms: [
            ["普通股", "享有投票權與剩餘盈餘分配權的股票。"],
            ["特別股", "優先分配股利但通常無投票權的股票。"],
            ["初次上市（IPO）", "公司股票首次在交易所掛牌交易。"],
            ["次級市場", "已發行股票轉手買賣的市場。"],
            ["除息", "股價扣除現金股利，反映股利發放。"],
            ["除權", "股價調整以反映股票股利或認購權。"]
          ],
          points: [
            "普通股股東是最後受償的剩餘求償者。",
            "初級市場籌資，次級市場提供流動性。",
            "除息除權是價格調整，不是額外損失。"
          ],
          memory: "普通股有投票權，特別股先領股利；初級市場發股票，次級市場買賣股票。",
          formula: ""
        },
        {
          title: "學習重點 2：股票評價",
          body: [
            "股利折現模型（DDM）認為股票價值等於未來股利現值的總和。若股利以固定速率成長，且成長率小於必要報酬率，則可用高登成長模型。",
            "本益比是股價除以每股盈餘，反映市場願意為每元盈餘支付的價格。股價淨值比、自由現金流折現與相對評價也是常見方法。"
          ],
          terms: [
            ["股利折現模型（DDM）", "股票價值等於未來股利現值。"],
            ["高登成長模型", "股利固定成長下的股票評價模型。"],
            ["本益比（P/E）", "股價除以每股盈餘，衡量盈餘倍數。"],
            ["股價淨值比（P/B）", "股價除以每股淨值，衡量市場對帳面價值的評價。"],
            ["自由現金流", "公司支付資本支出後可分配給投資人的現金流。"],
            ["必要報酬率", "投資人持有股票所要求的最低報酬。"]
          ],
          points: [
            "高登模型要求成長率小於必要報酬率。",
            "本益比高可能代表成長預期，也可能代表估值偏高。",
            "不同產業與景氣階段適合不同評價方法。"
          ],
          memory: "股利折現看未來，本益比看盈餘，P/B 看帳面；成長要配得上價格。",
          formula: "P₀ = D₁ ÷ (r − g)（D₁ 為下一期股利；r > g；股利固定成長）"
        },
        {
          title: "學習重點 3：股票報酬與風險",
          body: [
            "股票報酬來自股利收益率與資本利得。股利收益率是股利除以股價，資本利得是價差除以期初價格。",
            "股票風險包括系統風險與非系統風險。成長股通常本益比較高、股利較少；價值股通常本益比較低、股價淨值比較低。"
          ],
          terms: [
            ["股利收益率", "每年股利除以股票價格。"],
            ["資本利得", "股票買賣價差造成的報酬。"],
            ["成長股", "預期盈餘成長較快、本益比通常較高的股票。"],
            ["價值股", "本益比或股價淨值比相對較低、可能被低估的股票。"],
            ["系統風險", "整體市場波動帶來、無法分散的風險。"],
            ["非系統風險", "個別公司特有、可透過分散投資降低的風險。"]
          ],
          points: [
            "股票總報酬等於股利收益率加資本利得率。",
            "成長股與價值股的風險與報酬特徵不同。",
            "分散投資可降低非系統風險，但無法消除系統風險。"
          ],
          memory: "股票報酬看股利加價差，風險靠分散；成長看未來，價值看便宜。",
          formula: "股票報酬率 = 股利收益率 + 資本利得率"
        },
        {
          title: "學習重點 4：交易制度與實務",
          body: [
            "證券交易制度涵蓋開戶、委託、撮合、成交、交割與結算。集中市場由證券交易所撮合，店頭市場由證券商議價；投資人下單前要確認交易單位、價格別、有效期限與交割義務。",
            "信用交易讓投資人融資買進或融券賣出，會放大槓桿與損失；當日沖銷則在同一交易日買進並賣出同一證券。漲跌幅限制、注意股票與處置措施是市場風險控管工具，交易成本則包括手續費、交易稅與滑價。",
            "臺灣存託憑證（TDR）是在臺灣發行、表彰外國公司股票的有價證券；賣出 TDR 的證券交易稅稅率為 0.1%，與一般股票不同，稅率變動時以現行法規為準。融資買進時，投資人自備款＝成交金額 ×（1 − 融資比率）；借券成本則按借券金額、費率與實際天數計算，常用 365 天為年基礎。現金股利達一定金額時，另可能涉及二代健保補充保費，費率與門檻依現行規定。"
          ],
          terms: [
            ["交易制度", "規範委託、撮合、成交、交割與結算的市場規則。"],
            ["撮合", "依價格與時間優先順序配對買賣委託。"],
            ["交割", "買賣雙方履行付款與交付證券的義務。"],
            ["信用交易", "融資買進或融券賣出的槓桿交易。"],
            ["當日沖銷", "同一交易日內買進並賣出同一證券。"],
            ["漲跌幅限制", "限制證券單日價格波動幅度的風險控管措施。"],
            ["臺灣存託憑證（TDR）", "在臺灣發行、表彰外國公司股票的有價證券。"],
            ["融資自備款", "融資買進時投資人自行負擔的金額，等於成交金額 ×（1 − 融資比率）。"],
            ["借券成本", "借券金額 × 借券費率 × 借券天數 ÷ 365。"],
            ["二代健保補充保費", "股利等特定所得達門檻時另計的補充保險費，費率依現行規定。"]
          ],
          points: [
            "交易前要確認委託條件、交易單位與交割能力。",
            "信用交易放大報酬也放大虧損，需注意維持率。",
            "手續費、交易稅與滑價都會侵蝕實際報酬。"
          ],
          memory: "交易五步：開戶、委託、撮合、成交、交割；槓桿放大，成本吃掉報酬。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-09",
      number: 9,
      label: "第九章",
      part: 3,
      partTitle: "金融投資商品",
      title: "選擇權",
      page: "P. 75",
      summary: "理解買權、賣權、履約價格、權利金與到期損益，掌握 Black–Scholes 定價、賣權買權平價、Greeks 與基本選擇權策略。",
      sourceIds: ["taifex", "sfb", "twse-edu", "naer"],
      sections: [
        {
          title: "學習重點 1：選擇權基本概念",
          body: [
            "選擇權賦予買方在約定日期或之前，以履約價格買入或賣出標的資產的權利，買方需支付權利金。買權（Call）是買入權利，賣權（Put）是賣出權利。",
            "歐式選擇權只能在到期日履約，美式選擇權可在到期前任何時點履約。買方風險有限、賣方風險可能很大。"
          ],
          terms: [
            ["買權（Call）", "買方有權以履約價格買入標的資產。"],
            ["賣權（Put）", "買方有權以履約價格賣出標的資產。"],
            ["履約價格（Strike）", "選擇權約定買賣標的資產的價格。"],
            ["權利金", "選擇權買方支付給賣方的價格。"],
            ["到期日", "選擇權權利失效的日期。"],
            ["歐式與美式選擇權", "歐式僅到期日履約，美式可在到期前履約。"]
          ],
          points: [
            "買方有權利但無義務履約。",
            "買方最大損失是權利金，賣方損失可能很大。",
            "美式選擇權的權利通常不低於歐式選擇權。"
          ],
          memory: "買權是買的權利，賣權是賣的權利；買方付權利金，賣方收權利金但扛風險。",
          formula: ""
        },
        {
          title: "學習重點 2：到期價值與損益",
          body: [
            "買權到期內在價值為 \\(\\max(S_T - K, 0)\\)，賣權到期內在價值為 \\(\\max(K - S_T, 0)\\)；這是未扣權利金的到期價值，損益還要扣除或加上權利金。",
            "內含價值是立即履約可得的價值，時間價值是權利金超過內含價值的部分。價內、價平、價外描述履約價格與標的價格的關係。"
          ],
          terms: [
            ["內含價值", "立即履約可獲得的價值。"],
            ["時間價值", "權利金超過內含價值的部分，反映未來波動的可能。"],
            ["價內（ITM）", "立即履約有價值的選擇權。"],
            ["價平（ATM）", "履約價格等於標的價格的選擇權。"],
            ["價外（OTM）", "立即履約無價值的選擇權。"],
            ["到期損益", "到期內在價值減去權利金（買方）或加上權利金（賣方）。"]
          ],
          points: [
            "買權在標的價格高於履約價格時為價內。",
            "賣權在標的價格低於履約價格時為價內。",
            "到期時時間價值為零，只剩內含價值。"
          ],
          memory: "買權越高越價內，賣權越低越價內；到期日一到，時間價值歸零。",
          formula: "買權到期內在價值 = max(S_T − K, 0)；賣權到期內在價值 = max(K − S_T, 0)（未扣權利金；損益 = 到期內在價值 − 權利金）"
        },
        {
          title: "學習重點 3：二項式選擇權定價",
          body: [
            "二項式定價模型假設每一期標的物價格只有兩種可能：上漲（Up）或下跌（Down），利用無套利原則及風險中立評價法，計算選擇權理論價格。",
            "以下以一期模型說明；多期模型則從到期日往回逐期遞推，美式選擇權還要在每個節點比較立即履約與繼續持有。"
          ],
          subsections: [
            {
              title: "基本公式：股價與到期價值",
              body: [
                "假設目前股價為 \\(S_0\\)，一期後股價可能上漲至 \\(S_u\\)，或下跌至 \\(S_d\\)，其中 \\(S_u=S_0u\\)、\\(S_d=S_0d\\)，且 \\(u>1\\)、\\(0<d<1\\)。",
                "買權到期價值：\\(C_u=\\max(S_u-K,0)\\)、\\(C_d=\\max(S_d-K,0)\\)。",
                "賣權到期價值：\\(P_u=\\max(K-S_u,0)\\)、\\(P_d=\\max(K-S_d,0)\\)。"
              ],
              formula: "\\begin{gathered}S_u=S_0u\\\\S_d=S_0d\\\\C_u=\\max(S_u-K,0)\\\\C_d=\\max(S_d-K,0)\\\\P_u=\\max(K-S_u,0)\\\\P_d=\\max(K-S_d,0)\\end{gathered}"
            },
            {
              title: "風險中立定價公式",
              body: [
                "風險中立機率為 \\(q=\\frac{e^{r\\Delta t}-d}{u-d}\\)，其中 \\(r\\) 為連續複利無風險利率、\\(\\Delta t\\) 為一期的年數。",
                "買權價格 \\(C_0=e^{-r\\Delta t}[qC_u+(1-q)C_d]\\)；賣權價格 \\(P_0=e^{-r\\Delta t}[qP_u+(1-q)P_d]\\)。",
                "無套利條件為 \\(d<e^{r\\Delta t}<u\\)，因此 \\(0<q<1\\)。"
              ],
              formula: "\\begin{gathered}\\boxed{q=\\frac{e^{r\\Delta t}-d}{u-d}}\\\\\\boxed{C_0=e^{-r\\Delta t}[qC_u+(1-q)C_d]}\\\\\\boxed{P_0=e^{-r\\Delta t}[qP_u+(1-q)P_d]}\\end{gathered}"
            },
            {
              title: "計算範例",
              body: [
                "假設現股價格 \\(S_0=100\\)、履約價格 \\(K=100\\)、上漲因子 \\(u=1.2\\)、下跌因子 \\(d=0.8\\)、一期無風險利率 \\(r=5\\%\\)（連續複利）、到期時間 \\(\\Delta t=1\\) 年。",
                "步驟一：到期股價 \\(S_u=100(1.2)=120\\)、\\(S_d=100(0.8)=80\\)。步驟二：買權到期價值 \\(C_u=\\max(120-100,0)=20\\)、\\(C_d=\\max(80-100,0)=0\\)。",
                "步驟三：風險中立機率 \\(q=\\frac{e^{0.05}-0.8}{1.2-0.8}\\approx0.6282\\)。步驟四：買權理論價格 \\(C_0=e^{-0.05}[0.6282(20)+0.3718(0)]\\approx11.95\\)。"
              ],
              formula: "\\begin{aligned}C_0&=e^{-0.05}[0.6282(20)+0.3718(0)]\\\\&\\approx\\boxed{11.95}\\end{aligned}"
            },
            {
              title: "二項式與 Black–Scholes 比較",
              body: [
                "兩者都以無套利與風險中立評價為核心，但股價假設、計算方式與可處理的選擇權類型不同。"
              ],
              table: {
                title: "比較表",
                columns: [
                  "比較項目",
                  "二項式模型",
                  "Black–Scholes 模型"
                ],
                rows: [
                  [
                    "股價假設",
                    "每期上漲或下跌",
                    "連續時間、對數常態價格模型"
                  ],
                  [
                    "定價方式",
                    "樹狀逐期計算",
                    "直接代入公式"
                  ],
                  [
                    "提前履約",
                    "可處理美式選擇權",
                    "基本公式適用歐式選擇權"
                  ],
                  [
                    "計算方式",
                    "多期向後遞推",
                    "使用 \\(N(d_1)\\)、\\(N(d_2)\\)"
                  ],
                  [
                    "主要用途",
                    "離散期間定價、處理提前履約",
                    "歐式選擇權快速估價"
                  ]
                ],
                note: "二項式模型在期數增加時可逼近 Black–Scholes；美式選擇權是二項式模型的重要優勢。"
              }
            },
            {
              title: "考試重點與美式選擇權",
              body: [
                "二項式模型的核心是「風險中立機率 × 到期價值的期望值，再以無風險利率折現」。",
                "若為美式選擇權，每個節點還必須比較「立即履約價值」與「繼續持有價值」，取兩者較大者；這是基本 BS 公式無法直接處理的部分。"
              ]
            }
          ],
          terms: [
            [
              "二項式選擇權定價模型",
              "假設每期股價只有上漲或下跌兩種可能，以風險中立機率折現到期期望值的定價模型。"
            ],
            [
              "上漲因子與下跌因子（u、d）",
              "一期後股價相對現在的上漲倍數 u 與下跌倍數 d；通常 u>1、0<d<1。"
            ],
            [
              "風險中立機率（q）",
              "在無套利下使股票與選擇權期望報酬等於無風險利率的機率：\\(q=\\frac{e^{r\\Delta t}-d}{u-d}\\)。"
            ],
            [
              "無套利條件",
              "\\(d<e^{r\\Delta t}<u\\)，確保風險中立機率 q 介於 0 與 1。"
            ]
          ],
          points: [
            "風險中立機率 q 必須介於 0 與 1；無套利條件為 d < e^{rΔt} < u。",
            "二項式價格＝折現後的風險中立期望值。",
            "美式選擇權要在每個節點比較立即履約與繼續持有價值。",
            "多期模型由到期日往後逐期遞推；期數越多，越接近連續時間模型。"
          ],
          memory: "二項式：先算 u、d 與到期價值，再算 q，最後折現；美式每個節點取 max(履約, 持有)。",
          formula: "q=(e^(rΔt)−d)/(u−d)；C0=e^(−rΔt)[qCu+(1−q)Cd]；P0=e^(−rΔt)[qPu+(1−q)Pd]"
        },
        {
          title: "學習重點 4：Black–Scholes 定價與 Greeks",
          body: [
            "Black–Scholes 模型假設歐式選擇權、標的股票不支付股利、無風險利率與波動率固定、標的價格服從對數常態分配，且無套利與交易成本。令 \\(S_0\\) 為期初股價、\\(K\\) 為履約價、\\(r\\) 為連續複利無風險利率、\\(T\\) 為距到期年數、\\(\\sigma\\) 為年化波動率；\\(N(\\cdot)\\) 為標準常態累積分配函數，\\(\\phi(\\cdot)\\) 為標準常態機率密度函數。",
            "歐式買權與賣權的封閉解為 \\(C=S_0N(d_1)-Ke^{-rT}N(d_2)\\)、\\(P=Ke^{-rT}N(-d_2)-S_0N(-d_1)\\)，其中 \\(d_1=\\frac{\\ln(S_0/K)+(r+\\frac{\\sigma^2}{2})T}{\\sigma\\sqrt T}\\)、\\(d_2=d_1-\\sigma\\sqrt T\\)。直覺上，\\(N(d_2)\\) 是風險中立下買權到期為價內的機率，\\(S_0N(d_1)\\) 則是複製買權所需的股票部位價值。",
            "由兩式相減可得賣權買權平價：\\(C-P=S_0-Ke^{-rT}\\)，或 \\(C+Ke^{-rT}=P+S_0\\)。平價只用無套利、相同履約價與到期日，不需要假設波動率；因此可用來檢查買權與賣權報價是否一致，或用其中一邊推算另一邊。",
            "公式的經濟意義：買權是「現貨項 \\(S_0N(d_1)\\)」減去「履約成本項 \\(Ke^{-rT}N(d_2)\\)」；賣權則是「履約價折現項 \\(Ke^{-rT}N(-d_2)\\)」減去「現貨項 \\(S_0N(-d_1)\\)」。\\(d_1\\)、\\(d_2\\) 把現貨價格、履約價格、波動性、到期時間與利率整合成定價模型的中間變數；\\(N(d_1)\\)、\\(N(d_2)\\) 是風險中立下的累積標準常態值，不是單純的獲利機率。",
            "考試記憶重點：買權公式是「現貨項減履約價現值項」；賣權公式是「履約價現值項減現貨項」，並分別使用 \\(N(d_1)\\)、\\(N(d_2)\\) 及其負值的累積分配函數。",
            "常見策略包括掩護性買權、保護性賣權、價差交易與跨式交易；這些策略的損益可用前面的到期價值與 Greeks 一起判斷。",
            "以下依 Delta、Gamma、Vega、Theta、Rho 逐項推導；每張卡先給定義，再用 Black–Scholes 公式微分，最後列 boxed 結果。"
          ],
          table: {
            title: "Black–Scholes 符號意義",
            columns: ["符號", "意義"],
            rows: [
              ["\\(C\\)、\\(P\\)", "買權、賣權理論價格"],
              ["\\(S_0\\)", "標的物目前現貨價格"],
              ["\\(K\\)", "履約價格"],
              ["\\(r\\)", "連續複利無風險利率"],
              ["\\(T\\)", "距到期日的年數"],
              ["\\(\\sigma\\)", "標的物報酬率的年化波動率"],
              ["\\(N(d)\\)", "標準常態分配的累積分配函數"],
              ["\\(e^{-rT}\\)", "履約價格的折現因子"]
            ],
            note: "歐式選擇權、標的股票不支付股利、波動率固定；C、P 為理論價格。"
          },
          subsections: [
            {
              title: "BS 公式重點：現貨項、履約成本項與風險中立機率",
              body: [
                "買權公式 \\(C=S_0N(d_1)-Ke^{-rT}N(d_2)\\) 可拆成兩塊：\\(S_0N(d_1)\\) 是「標的物價值項」，代表買權所連結的現貨價值；\\(Ke^{-rT}N(d_2)\\) 是「履約成本項」，代表到期支付履約價的折現成本。買權價格就是「現貨項 − 履約成本」。",
                "賣權公式 \\(P=Ke^{-rT}N(-d_2)-S_0N(-d_1)\\) 方向相反：先把履約價折現項放在前面，再減去標的物價值項。也就是「履約價折現 − 標的物價值」。",
                "重要觀念：\\(N(d_1)\\)、\\(N(d_2)\\) 不是單純直覺下的獲利機率，而是 BS 模型在「風險中立定價」下的累積標準常態分配函數值，分別對應不同的定價項。\\(N(d_2)\\) 可解讀為風險中立下買權到期為價內（履約）的機率；\\(N(d_1)\\) 則是現貨項的權重，也等於買權 Delta。",
                "賣權使用 \\(N(-d_1)\\)、\\(N(-d_2)\\)，可用 \\(N(-x)=1-N(x)\\) 轉換。折現只作用在履約價 \\(K\\) 上；\\(S_0\\) 已經是現在的現貨價格，不需要再折現。"
              ],
              table: {
                title: "Call／Put 公式拆解",
                columns: ["項目", "買權 Call", "賣權 Put"],
                rows: [
                  ["公式", "\\(C=S_0N(d_1)-Ke^{-rT}N(d_2)\\)", "\\(P=Ke^{-rT}N(-d_2)-S_0N(-d_1)\\)"],
                  ["第一項（正號）", "標的物價值項 \\(S_0N(d_1)\\)", "履約價折現項 \\(Ke^{-rT}N(-d_2)\\)"],
                  ["第二項（負號）", "履約成本項 \\(Ke^{-rT}N(d_2)\\)", "標的物價值項 \\(S_0N(-d_1)\\)"],
                  ["風險中立累積機率", "\\(N(d_1)\\)：現貨項權重，也是 Delta；\\(N(d_2)\\)：履約項權重／價內機率", "\\(N(-d_2)\\)：履約價折現項權重；\\(N(-d_1)\\)：標的物項權重"],
                  ["一句話直覺", "現貨項 − 履約成本", "履約價折現 − 標的物價值"],
                  ["折現位置", "只有履約價 \\(K\\) 乘上 \\(e^{-rT}\\)", "只有履約價 \\(K\\) 乘上 \\(e^{-rT}\\)"]
                ],
                note: "\\(N(d_1)\\)、\\(N(d_2)\\) 是風險中立測度下的累積標準常態值，不是單純的獲利機率；兩者分別對應不同定價項，不能互換。"
              },
              formula: "\\begin{gathered}\\boxed{C=S_0N(d_1)-Ke^{-rT}N(d_2)}\\\\\\boxed{P=Ke^{-rT}N(-d_2)-S_0N(-d_1)}\\end{gathered}"
            },
            {
              title: "Delta（Δ）：現貨價格敏感度",
              body: [
                "定義：\\(\\Delta=\\partial V/\\partial S_0\\)。",
                "買權推導：對 \\(C=S_0N(d_1)-Ke^{-rT}N(d_2)\\) 微分，得 \\(\\Delta_C=N(d_1)+S_0\\phi(d_1)\\frac{\\partial d_1}{\\partial S_0}-Ke^{-rT}\\phi(d_2)\\frac{\\partial d_2}{\\partial S_0}\\)。因 \\(\\partial d_1/\\partial S_0=\\partial d_2/\\partial S_0=1/(S_0\\sigma\\sqrt T)\\)，且 \\(S_0\\phi(d_1)=Ke^{-rT}\\phi(d_2)\\)，後兩項抵消，得 \\(\\Delta_C=N(d_1)\\)。",
                "賣權由平價 \\(P=C+Ke^{-rT}-S_0\\) 得 \\(\\Delta_P=\\Delta_C-1=N(d_1)-1=-N(-d_1)\\)。",
                "意義：買權 Delta 介於 \\(0\\) 與 \\(1\\)；賣權 Delta 介於 \\(-1\\) 與 \\(0\\)。"
              ],
              formula: "\\begin{gathered}\\boxed{\\Delta_C=N(d_1)}\\\\\\boxed{\\Delta_P=N(d_1)-1=-N(-d_1)}\\end{gathered}"
            },
            {
              title: "Gamma（Γ）：Delta 的敏感度",
              body: [
                "定義：\\(\\Gamma=\\partial^2V/\\partial S_0^2=\\partial\\Delta/\\partial S_0\\)。",
                "由買權 Delta \\(\\Delta_C=N(d_1)\\) 再對 \\(S_0\\) 微分，得 \\(\\Gamma_C=\\phi(d_1)\\frac{\\partial d_1}{\\partial S_0}=\\frac{\\phi(d_1)}{S_0\\sigma\\sqrt T}\\)。",
                "賣權的 Delta 也含 \\(N(d_1)\\)，故 \\(\\Gamma_P=\\Gamma_C\\)。Gamma 衡量股價變動時 Delta 的變化程度；在標準 BS 模型下買權與賣權的 Gamma 相同且為正。"
              ],
              formula: "\\boxed{\\Gamma_C=\\Gamma_P=\\frac{\\phi(d_1)}{S_0\\sigma\\sqrt T}}"
            },
            {
              title: "Vega（ν）：波動性敏感度",
              body: [
                "定義：\\(\\nu=\\partial V/\\partial\\sigma\\)。",
                "對買權公式微分：\\(\\frac{\\partial C}{\\partial\\sigma}=S_0\\phi(d_1)\\frac{\\partial d_1}{\\partial\\sigma}-Ke^{-rT}\\phi(d_2)\\frac{\\partial d_2}{\\partial\\sigma}\\)。因 \\(d_2=d_1-\\sigma\\sqrt T\\)，所以 \\(\\frac{\\partial d_2}{\\partial\\sigma}=\\frac{\\partial d_1}{\\partial\\sigma}-\\sqrt T\\)。",
                "利用 \\(S_0\\phi(d_1)=Ke^{-rT}\\phi(d_2)\\)，含 \\(\\partial d_1/\\partial\\sigma\\) 的項目抵消，得 \\(\\nu_C=S_0\\phi(d_1)\\sqrt T\\)；平價右邊不含 \\(\\sigma\\)，故賣權 Vega 相同。波動性上升會提高買權與賣權價值，兩者 Vega 同為正。"
              ],
              formula: "\\boxed{\\nu_C=\\nu_P=S_0\\phi(d_1)\\sqrt T}"
            },
            {
              title: "Theta（Θ）：時間敏感度",
              body: [
                "定義：Theta 衡量選擇權價格隨日曆時間經過的變化。\\(T\\) 是剩餘到期時間，因此 \\(\\Theta=-\\partial V/\\partial T\\)。",
                "在無股利 BS 模型下，買權 \\(\\Theta_C=-\\frac{S_0\\phi(d_1)\\sigma}{2\\sqrt T}-rKe^{-rT}N(d_2)\\)；賣權 \\(\\Theta_P=-\\frac{S_0\\phi(d_1)\\sigma}{2\\sqrt T}+rKe^{-rT}N(-d_2)\\)。",
                "意義：買權 Theta 在此模型下為負；賣權 Theta 則不一定為負，深度價內賣權可能因履約價折現效果而為正。"
              ],
              formula: "\\begin{gathered}\\boxed{\\Theta_C=-\\frac{S_0\\phi(d_1)\\sigma}{2\\sqrt T}-rKe^{-rT}N(d_2)}\\\\\\boxed{\\Theta_P=-\\frac{S_0\\phi(d_1)\\sigma}{2\\sqrt T}+rKe^{-rT}N(-d_2)}\\end{gathered}"
            },
            {
              title: "Rho（ρ）：利率敏感度",
              body: [
                "定義：\\(\\rho=\\partial V/\\partial r\\)。",
                "對 \\(r\\) 微分，買權 \\(\\rho_C=KTe^{-rT}N(d_2)\\)；賣權 \\(\\rho_P=-KTe^{-rT}N(-d_2)\\)。",
                "意義：利率上升使履約價現值 \\(Ke^{-rT}\\) 下降，對買權有利、對賣權不利，因此買權 Rho 為正、賣權 Rho 為負。"
              ],
              formula: "\\begin{gathered}\\boxed{\\rho_C=KTe^{-rT}N(d_2)}\\\\\\boxed{\\rho_P=-KTe^{-rT}N(-d_2)}\\end{gathered}"
            },
            {
              title: "Greeks 公式總表（考試必背）",
              body: [
                "其中 \\(\\phi\\) 是標準常態機率密度函數，\\(N\\) 是標準常態累積分配函數。"
              ],
              table: {
                title: "Greeks 公式總表",
                columns: [
                  "Greek",
                  "買權 Call",
                  "賣權 Put"
                ],
                rows: [
                  [
                    "Delta \\(\\Delta\\)",
                    "\\(N(d_1)\\)",
                    "\\(N(d_1)-1\\)"
                  ],
                  [
                    "Gamma \\(\\Gamma\\)",
                    "\\(\\frac{\\phi(d_1)}{S_0\\sigma\\sqrt T}\\)",
                    "相同"
                  ],
                  [
                    "Vega \\(\\nu\\)",
                    "\\(S_0\\phi(d_1)\\sqrt T\\)",
                    "相同"
                  ],
                  [
                    "Theta \\(\\Theta\\)",
                    "\\(-\\frac{S_0\\phi(d_1)\\sigma}{2\\sqrt T}-rKe^{-rT}N(d_2)\\)",
                    "\\(-\\frac{S_0\\phi(d_1)\\sigma}{2\\sqrt T}+rKe^{-rT}N(-d_2)\\)"
                  ],
                  [
                    "Rho \\(\\rho\\)",
                    "\\(KTe^{-rT}N(d_2)\\)",
                    "\\(-KTe^{-rT}N(-d_2)\\)"
                  ]
                ],
                note: "記憶：Delta 一階股價、Gamma 二階股價、Vega 波動性、Theta 剩餘到期時間微分後取負號、Rho 利率。無股利、連續複利、歐式 BS；若支付股利需加入股利殖利率調整。"
              }
            },
            {
              title: "Greeks 數例",
              body: [
                "數例：\\(S_0=100\\)、\\(K=100\\)、\\(r=5\\%\\)、\\(\\sigma=20\\%\\)、\\(T=1\\)。則 \\(d_1=0.35\\)、\\(d_2=0.15\\)、\\(N(d_1)=0.6368\\)、\\(N(d_2)=0.5596\\)、\\(\\phi(d_1)=0.3752\\)；買權 \\(C\\approx10.45\\)、賣權 \\(P\\approx5.57\\)，且 \\(C-P=4.88=S_0-Ke^{-rT}\\)。",
                "Greeks 數值：\\(\\Delta_C\\approx0.6368\\)、\\(\\Delta_P\\approx-0.3632\\)；\\(\\Gamma\\approx0.01876\\)；\\(\\nu\\approx37.52\\)（波動率變動 1.00）；\\(\\Theta_C\\approx-6.41\\)／年、\\(\\Theta_P\\approx-1.66\\)／年；\\(\\rho_C\\approx53.23\\)、\\(\\rho_P\\approx-41.89\\)（利率變動 1.00）。"
              ]
            }
          ],
          terms: [
            ["賣權買權平價", "歐式買權與賣權價格之間的無套利關係。"],
            ["Black-Scholes 模型", "以波動率等參數評價歐式選擇權的模型。"],
            ["掩護性買權", "持有標的資產並賣出買權，收取權利金。"],
            ["保護性賣權", "持有標的資產並買入賣權，降低下跌風險。"],
            ["Greeks（希臘字母）", "Delta、Gamma、Vega、Theta、Rho 等選擇權價格敏感度的統稱。"],
            ["Delta", "選擇權價格對標的資產價格變動的敏感度。"],
            ["Gamma", "Delta 對標的資產價格變動的敏感度。"],
            ["Theta", "選擇權價格對時間流逝的敏感度；以 \\(\\partial V/\\partial t\\) 定義時，買權通常為負，深度價內賣權可能為正。"],
            ["Vega", "選擇權價格對波動率變動的敏感度。"],
            ["Rho（利率敏感度）", "選擇權價格對無風險利率的敏感度；買權 Rho 為正，賣權 Rho 為負。"]
          ],
          points: [
            "平價關係可用來檢查選擇權價格是否合理；平價與波動率無關。",
            "掩護性買權犧牲上漲空間換取權利金。",
            "保護性賣權像買保險，降低下方風險但需支付權利金。",
            "Black–Scholes 的輸入是 S0、K、r、σ、T；σ 是唯一不可直接觀察、需估計的參數。",
            "Delta 看方向、Gamma 看曲率、Vega 看波動、Theta 看時間、Rho 看利率。",
            "Gamma 與 Vega 對買權、賣權同號；Theta 通常為負，但深度價內賣權可能為正。"
          ],
          memory: "平價看套利，Black–Scholes 看波動；Delta 看方向，Gamma 看曲率，Vega 看波動，Theta 看時間，Rho 看利率。",
          formula: "BS：C=S₀N(d₁)−Ke^(−rT)N(d₂)、P=Ke^(−rT)N(−d₂)−S₀N(−d₁)；d₁、d₂ 見內文；C−P=S₀−Ke^(−rT)；Greeks：Delta、Gamma、Vega、Theta、Rho"
        }
      ]
    },
    {
      id: "investment-10",
      number: 10,
      label: "第十章",
      part: 3,
      partTitle: "金融投資商品",
      title: "遠期契約與期貨",
      page: "P. 75",
      summary: "比較遠期契約與期貨的制度差異，理解期貨價格、基差、避險比率與基差風險。",
      sourceIds: ["taifex", "sfb", "naer"],
      sections: [
        {
          title: "學習重點 1：遠期契約與期貨的基本概念",
          body: [
            "遠期契約是雙方私下約定未來交易價格的非標準化契約，主要在店頭市場交易；期貨契約是交易所標準化契約，有保證金、每日結算與清算所。",
            "期貨的標準化提高流動性，但也限制客製化；遠期可量身訂做，但交易對手風險較高。兩者都可以用來鎖定未來價格。"
          ],
          terms: [
            ["遠期契約", "雙方約定未來以特定價格交易標的資產的非標準化契約。"],
            ["期貨契約", "交易所標準化、每日結算的未來交易契約。"],
            ["標準化", "契約規格、交割日期與標的資產由交易所統一規定。"],
            ["保證金", "交易人為持有期貨部位而繳交的履約保證金。"],
            ["每日結算", "期貨每日依結算價計算損益並調整保證金。"],
            ["清算所", "期貨交易的中央對手方，降低違約風險。"]
          ],
          points: [
            "期貨標準化、流動性高；遠期客製化、對手風險較高。",
            "期貨採保證金與每日結算，降低違約風險。",
            "遠期與期貨都能鎖定未來價格，但制度不同。"
          ],
          memory: "遠期量身訂做，期貨標準化；一個怕對手，一個怕追繳。",
          formula: ""
        },
        {
          title: "學習重點 2：期貨價格與基差",
          body: [
            "期貨理論價格反映持有成本與持有收益。若以連續複利表示，\\(F_0=S_0e^{(r-q)T}\\)；若採離散年化，常用 \\(F_0\\approx S_0(1+r-q)^T\\) 近似。持有成本高於收益時，期貨價格通常高於現貨；反之則可能低於現貨。",
            "基差是現貨價格減期貨價格。到期時基差收斂至零，因為期貨價格與現貨價格必須一致。基差變動會影響避險效果。"
          ],
          terms: [
            ["持有成本", "持有現貨所需的資金成本、儲存成本與保險成本。"],
            ["持有收益", "持有現貨期間可獲得的股利、利息或便利收益。"],
            ["基差", "現貨價格減期貨價格。"],
            ["收斂", "期貨到期時，期貨價格與現貨價格趨於一致。"],
            ["現金交割", "以現金結算差額，不實際交付標的資產。"],
            ["實物交割", "到期時實際交付標的資產。"]
          ],
          points: [
            "期貨價格由現貨價格、持有成本與持有收益共同決定。",
            "到期時基差應收斂至零。",
            "基差風險是避險者無法完全消除的風險。"
          ],
          memory: "期貨價格看持有成本，基差看現貨減期貨；到期一收斂，避險見真章。",
          formula: "F₀ = S₀ × e^{(r − q)T}（連續複利；r：無風險利率（持有成本）；q：契約期間平均收益率（連續複利）；不另計儲存成本與便利收益）"
        },
        {
          title: "學習重點 3：避險與交易策略",
          body: [
            "多頭避險是擔心未來價格上漲而買進期貨；空頭避險是擔心未來價格下跌而賣出期貨。避險比率決定需要多少期貨契約來抵銷現貨風險；以股票指數期貨調整組合 β 時，契約數取決於目標 β 與現貨 β 的差距，負值代表賣出期貨。",
            "投機者承擔價格風險以追求利潤；套利者利用現貨與期貨價差。基差風險、保證金追繳與轉倉成本是期貨交易的重要風險。"
          ],
          terms: [
            ["多頭避險", "買進期貨，鎖定未來買入價格。"],
            ["空頭避險", "賣出期貨，鎖定未來賣出價格。"],
            ["避險比率", "期貨部位相對於現貨部位的比例。"],
            ["基差風險", "基差變動造成避險效果不確定的風險。"],
            ["投機", "承擔價格風險以追求報酬。"],
            ["套利", "利用相關資產價差進行低風險交易。"]
          ],
          points: [
            "避險不能保證完全消除風險，仍有基差風險。",
            "避險比率需考慮現貨部位規模與期貨契約規格。",
            "期貨槓桿高，保證金管理很重要。"
          ],
          memory: "怕漲就買期貨，怕跌就賣期貨；避險不是消滅風險，是換一種風險。",
          formula: "避險契約數 ≈ (β目標 − β現貨) × 現貨部位價值 ÷ 每口期貨契約價值（負值代表賣出期貨；全數避險至 β目標 = 0、期貨 β ≈ 1 時，賣出契約數為 β現貨 × 現貨部位價值 ÷ 每口期貨契約價值）"
        }
      ]
    },
    {
      id: "investment-11",
      number: 11,
      label: "第十一章",
      part: 3,
      partTitle: "金融投資商品",
      title: "其他衍生性商品",
      page: "P. 75",
      summary: "認識交換契約、認購權證、可轉換公司債與結構型商品，並理解衍生性商品的各類風險。",
      sourceIds: ["taifex", "sfb", "fsc", "naer"],
      sections: [
        {
          title: "學習重點 1：交換契約",
          body: [
            "交換契約是雙方約定在未來交換現金流的衍生性商品。常見類型包括利率交換、貨幣交換與信用違約交換。",
            "利率交換通常交換固定利率與浮動利率現金流；貨幣交換交換不同貨幣的本金與利息；信用違約交換則轉移信用風險。交換契約多為店頭市場交易，交易對手風險較高。"
          ],
          terms: [
            ["利率交換", "交換固定利率與浮動利率現金流的契約。"],
            ["貨幣交換", "交換不同貨幣本金與利息的契約。"],
            ["信用違約交換（CDS）", "轉移參考實體信用風險的契約。"],
            ["名目本金", "計算交換現金流的名目金額，通常不實際交換。"],
            ["交易對手風險", "契約對方不履行義務的風險。"]
          ],
          points: [
            "交換契約可管理利率、匯率與信用風險。",
            "名目本金用於計算現金流，不一定是實際交換金額。",
            "店頭市場交換契約需注意交易對手風險。"
          ],
          memory: "利率交換換利息，貨幣交換換貨幣，CDS 換信用；名目本金算現金流，不一定換本金。",
          formula: "利率交換淨現金流 ≈ (浮動利率 − 固定利率) × 名目本金"
        },
        {
          title: "學習重點 2：權證、可轉換公司債與結構型商品",
          body: [
            "認購權證賦予持有人以履約價格買入標的股票的權利；認售權證則賦予賣出權利。權證通常由發行人發行，有到期日與行使比例。",
            "可轉換公司債可依約定轉換為股票，兼具債券與股票特性；結構型商品則結合固定收益與衍生性商品，報酬可能連動利率、匯率、股價或信用事件。"
          ],
          terms: [
            ["認購權證", "持有人有權以履約價格買入標的股票。"],
            ["認售權證", "持有人有權以履約價格賣出標的股票。"],
            ["可轉換公司債", "可依約定轉換為公司股票的債券。"],
            ["結構型商品", "結合固定收益與衍生性商品的投資工具。"],
            ["嵌入型衍生性商品", "內含於其他契約中的衍生性商品條款。"]
          ],
          points: [
            "權證有到期日，時間價值會隨時間流失。",
            "可轉換公司債的價值受股價、利率與信用風險影響。",
            "結構型商品可能保本，也可能不保本，要看條款。"
          ],
          memory: "權證是買賣股票的權利，可轉債是債券加股票選擇權，結構型商品是固定收益加衍生性商品。",
          formula: ""
        },
        {
          title: "學習重點 3：衍生性商品的風險管理",
          body: [
            "衍生性商品風險包括市場風險、信用風險、流動性風險、操作風險與法律風險。槓桿會放大市場風險，店頭市場則提高信用與流動性風險。",
            "風險管理工具包括部位限額、壓力測試、情境分析、擔保品與淨額結算。VaR 可估算特定期間與信心水準下的最大可能損失，但不能涵蓋極端事件。"
          ],
          terms: [
            ["市場風險", "標的價格、利率、匯率或波動率變動造成的損失風險。"],
            ["信用風險", "交易對手違約不履行契約的風險。"],
            ["流動性風險", "無法及時以合理價格平倉的風險。"],
            ["操作風險", "人為錯誤、系統故障或流程缺失造成的風險。"],
            ["法律風險", "契約無效、法規變動或無法強制執行的風險。"],
            ["風險值（VaR）", "特定期間與信心水準下的最大可能損失估計。"]
          ],
          points: [
            "衍生性商品不是壞工具，關鍵在槓桿與風險管理。",
            "店頭市場商品需特別注意交易對手與流動性風險。",
            "VaR 不是最大損失保證，極端事件可能超過。"
          ],
          memory: "市場、信用、流動性、操作、法律，五種風險都要看；VaR 只是估計，不是保證。",
          formula: ""
        },
        {
          title: "學習重點 4：國內現行衍生性商品與交易實務",
          body: [
            "臺灣集中市場的衍生性商品以臺灣期貨交易所為主，常見商品包括臺股期貨、小型臺指期貨、微型臺指期貨、電子與金融指數期貨、股票期貨、ETF 期貨、臺指選擇權、股票選擇權、匯率期貨與商品期貨。期貨是雙方約定未來交割的標準化契約，選擇權則是買方支付權利金取得權利；兩者都有到期日，期貨採保證金與每日結算，選擇權賣方則須維持保證金。",
            "證券市場與店頭市場則有認購（售）權證、可轉換公司債、交換契約與結構型商品。權證由發行人發行，投資人支付權利金取得履約權利；可轉換公司債是債券加上轉換權；結構型商品把固定收益與衍生性商品結合，可能保本也可能不保本。這些商品的風險、流動性與交易對手不同，不能只用「衍生性商品」四個字概括。",
            "交易實務要先看商品規格：標的、到期日、履約價、保證金、結算方式、部位限制與漲跌幅。期貨採保證金交易，選擇權買方支付權利金、賣方繳交保證金，槓桿都會放大損益；店頭商品要注意交易對手信用風險與提前解約成本。考試常考國內商品種類、期貨與選擇權差異、避險比例與保證金追繳，複習時要把商品特性連到風險管理。"
          ],
          terms: [
            ["臺股期貨", "以臺灣加權股價指數為標的的期貨契約，代號 TX。"],
            ["小型臺指期貨", "契約規模較小的臺股期貨，適合資金較少或部位較小的交易人。"],
            ["股票期貨（個股期貨）", "以個別股票為標的的期貨契約，可用於避險或槓桿交易。"],
            ["臺指選擇權", "以臺灣加權股價指數為標的的選擇權契約，代號 TXO。"],
            ["股票選擇權（個股選擇權）", "以個別股票為標的的選擇權契約。"],
            ["認購（售）權證", "由發行人發行，持有人有權買入或賣出標的證券的權利。"],
            ["可轉換公司債", "可依約定轉換為公司股票的債券，兼具債券與權益特性。"],
            ["結構型商品", "結合固定收益與衍生性商品的投資工具，報酬連動標的表現。"],
            ["每日結算", "期貨每日依結算價計算損益並調整保證金；選擇權賣方須維持保證金。"],
            ["保證金", "交易人為履行契約義務所繳交的擔保資金。"]
          ],
          points: [
            "國內衍生性商品以期交所的期貨、選擇權為核心，另有權證、可轉債與結構型商品。",
            "期貨與選擇權的權利義務不同，保證金與最大損失也不同。",
            "交易前要看商品規格、到期日、保證金與結算方式。",
            "槓桿放大報酬也放大虧損，避險部位仍可能有基差與流動性風險。"
          ],
          memory: "期交所玩期貨選擇權，證券市場玩權證可轉債；先看標的、到期、保證金，再談槓桿與避險。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-13",
      number: 13,
      label: "第十三章",
      part: 4,
      partTitle: "證券投資分析",
      title: "總體分析與產業分析",
      page: "P. 157",
      summary: "以由上而下的觀點連結總體經濟、產業結構與企業分析，並運用景氣指標與產業資訊。",
      sourceIds: ["dgbas", "ndc", "cbc", "moea", "twse-edu"],
      sections: [
        {
          title: "學習重點 1：總體經濟分析",
          body: [
            "總體分析從經濟成長、通膨、利率、匯率與政策方向出發，判斷整體市場環境。由上而下分析先看總體，再看產業，最後選股。",
            "GDP 成長、失業、物價與央行政策會影響企業營收、成本與資金成本。景氣擴張時，循環性產業通常較受益；景氣收縮時，防禦型產業相對穩健。"
          ],
          terms: [
            ["由上而下分析", "先分析總體經濟，再分析產業與個股的投資流程。"],
            ["GDP", "國內生產毛額，衡量一國境內生產的最終財貨與勞務價值。"],
            ["通膨率", "一般物價水準的變動率。"],
            ["利率", "資金借貸的價格，影響折現率與企業資金成本。"],
            ["貨幣政策", "央行調節貨幣數量與利率的政策。"],
            ["財政政策", "政府透過支出與租稅調節總需求的政策。"]
          ],
          points: [
            "總體環境會影響企業營收、成本與折現率。",
            "利率上升通常壓抑股票評價。",
            "政策方向與景氣位置是資產配置的重要參考。"
          ],
          memory: "先看總體天氣，再看產業地形，最後挑公司；由上而下，才不會見樹不見林。",
          formula: ""
        },
        {
          title: "學習重點 2：產業分析",
          body: [
            "產業分析探討產業的成長階段、競爭結構、供需狀況與政策環境。產業生命週期通常分為導入、成長、成熟與衰退。",
            "Porter 五力分析從現有競爭者、潛在進入者、替代品、供應商議價力與買方議價力評估產業吸引力。產業集中度、進入障礙與景氣敏感度也很重要。"
          ],
          terms: [
            ["產業生命週期", "產業從導入、成長、成熟到衰退的發展階段。"],
            ["五力分析", "評估產業競爭強度的五種力量。"],
            ["產業集中度", "少數廠商佔產業產值或市佔率的程度。"],
            ["景氣循環產業", "營收與獲利隨景氣大幅波動的產業。"],
            ["防禦型產業", "需求相對穩定、較不受景氣影響的產業。"],
            ["產業政策", "政府對特定產業的補助、管制或發展策略。"]
          ],
          points: [
            "成長期產業通常有較高成長，但競爭與估值風險也高。",
            "五力越強，產業平均利潤通常越低。",
            "產業分析要同時看國內外競爭與政策變化。"
          ],
          memory: "產業看週期，競爭看五力；成長有夢，成熟有現金，衰退要小心。",
          formula: ""
        },
        {
          title: "學習重點 3：總體與產業資訊的應用",
          body: [
            "景氣領先指標可提前反映景氣轉折，同時指標反映當前景氣，落後指標則確認景氣變化。產業指標如接單、產能利用率、庫存與出口值可觀察產業動能。",
            "情境分析與敏感度分析可評估不同總體或產業情境對企業獲利的影響。投資分析應把總體、產業與公司資訊整合，而不是只看單一指標。"
          ],
          terms: [
            ["領先指標", "先於景氣變動的指標，如訂單、股價與貨幣供給。"],
            ["同時指標", "與景氣同步變動的指標，如工業生產與就業。"],
            ["落後指標", "景氣變動後才反映的指標，如失業率與物價。"],
            ["情境分析", "設定不同可能情境，評估其對投資結果的影響。"],
            ["產業鏈", "產業上下游之間的生產與供應關係。"]
          ],
          points: [
            "領先指標用於預測，同時指標用於確認，落後指標用於驗證。",
            "產業鏈分析有助於找出受惠與受損環節。",
            "總體與產業資訊應結合成情境，而非單點預測。"
          ],
          memory: "領先看未來，同時看現在，落後看過去；三個一起看，才不會被單一數字騙。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-14",
      number: 14,
      label: "第十四章",
      part: 4,
      partTitle: "證券投資分析",
      title: "財務分析",
      page: "P. 157",
      summary: "從財務報表與比率分析評估企業的獲利、效率、流動性、償債能力與盈餘品質。",
      sourceIds: ["mops", "twse", "sfi", "naer"],
      sections: [
        {
          title: "學習重點 1：財務報表與分析架構",
          body: [
            "財務分析主要使用資產負債表、綜合損益表、現金流量表與權益變動表。資產負債表呈現某一時點的財務狀況，損益表與現金流量表則呈現一段期間的經營成果與現金流。",
            "分析時要注意會計政策、附註揭露與比較基準。不同產業的資產結構與週轉特性不同，財務比率不宜直接跨產業比較。"
          ],
          terms: [
            ["資產負債表", "呈現某一時點資產、負債與權益的財務報表。"],
            ["綜合損益表", "呈現一段期間收入、費用與淨利的財務報表。"],
            ["現金流量表", "呈現營業、投資與籌資活動現金流的財務報表。"],
            ["權益變動表", "呈現權益項目變動的財務報表。"],
            ["附註", "補充說明會計政策、重大交易與報表細項的揭露。"]
          ],
          points: [
            "資產負債表是存量，損益表與現金流量表是流量。",
            "會計政策會影響比率可比性。",
            "附註常藏有重要的風險與承諾資訊。"
          ],
          memory: "資產負債看身家，損益看成績，現金流看口袋；附註看沒說出口的事。",
          formula: ""
        },
        {
          title: "學習重點 2：財務比率分析",
          body: [
            "流動性比率衡量短期償債能力，如流動比率與速動比率；負債比率與利息保障倍數衡量長期償債能力；存貨與應收帳款週轉率衡量經營效率。",
            "獲利能力比率包括毛利率、營業利益率、淨利率、ROA 與 ROE。週轉率與利潤率要一起看，才能判斷企業是靠效率還是靠高毛利賺錢。",
            "本節所有比率公式整理於下方總表；總表與投資學公式總表頁面的比率列表共用同一份資料，修改一處即可同步更新。"
          ],
          terms: [
            ["流動比率", "流動資產除以流動負債，衡量短期償債能力。"],
            ["速動比率", "速動資產除以流動負債，排除存貨等流動性較低資產。"],
            ["負債比率", "總負債除以總資產，衡量財務槓桿。"],
            ["利息保障倍數", "息前稅前利潤除以利息費用，衡量付息能力。"],
            ["存貨週轉率", "銷貨成本除以平均存貨，衡量存貨管理效率。"],
            ["應收帳款週轉率", "銷貨淨額除以平均應收帳款，衡量收款效率。"],
            ["毛利率", "毛利除以營業收入。"],
            ["淨利率", "稅後淨利除以營業收入。"]
          ],
          points: [
            "流動比率高不一定好，可能是存貨或應收帳款過多。",
            "負債比率高代表槓桿高，景氣下行時風險較大。",
            "獲利能力要與週轉率、現金流一起看。"
          ],
          memory: "短期看流動，長期看負債，經營看週轉，賺錢看利潤；比率要合起來讀。",
          formula: ""
        },
        {
          title: "學習重點 3：杜邦分析與盈餘品質",
          body: [
            "杜邦分析（DuPont Analysis）是將股東權益報酬率（ROE）拆解成不同的財務指標，藉此判斷企業獲利能力來自淨利率、資產運用效率，還是財務槓桿。",
            "三階段適合快速判斷 ROE 的來源；五階段則能進一步區分稅負、利息及營業獲利對 ROE 的影響。考試作答時，應注意使用一致的會計口徑，資產與股東權益通常採用平均餘額。",
            "盈餘品質分析比較淨利與營業現金流，觀察應計項目、一次性收益與會計政策。若淨利成長但現金流未跟上，需注意應收帳款或存貨異常。"
          ],
          subsections: [
            {
              title: "一、三階段杜邦分析（Three-Step DuPont）",
              body: [
                "將 ROE 拆解為三個因素：",
                "淨利率（Net Profit Margin）：\\(\\dfrac{稅後淨利}{營業收入}\\)，衡量企業的獲利能力與成本控制。",
                "總資產週轉率（Total Asset Turnover）：\\(\\dfrac{營業收入}{平均總資產}\\)，衡量企業運用資產創造營收的效率。",
                "權益乘數（Equity Multiplier）：\\(\\dfrac{平均總資產}{平均股東權益}\\)，衡量財務槓桿程度；數值愈高，通常財務風險也愈高。",
                "三者相乘等於 ROE。"
              ],
              formula: "\\boxed{ROE=\\underbrace{\\frac{稅後淨利}{營業收入}}_{\\text{淨利率}}\\times\\underbrace{\\frac{營業收入}{平均總資產}}_{\\text{總資產週轉率}}\\times\\underbrace{\\frac{平均總資產}{平均股東權益}}_{\\text{權益乘數}}}",
              table: {
                title: "三階段分析重點",
                columns: [
                  "指標變化",
                  "可能代表的意義"
                ],
                rows: [
                  [
                    "淨利率上升",
                    "成本降低、產品售價提高或獲利能力改善"
                  ],
                  [
                    "總資產週轉率上升",
                    "資產使用效率提高"
                  ],
                  [
                    "權益乘數上升",
                    "財務槓桿提高，可能增加 ROE，也會增加風險"
                  ]
                ]
              }
            },
            {
              title: "二、五階段杜邦分析（Five-Step DuPont）",
              body: [
                "五階段杜邦分析進一步把淨利率拆開，分析企業的營業獲利、利息負擔、所得稅負擔，並保留資產效率及財務槓桿兩項因素。",
                "① 稅負負擔（Tax Burden）：\\(\\dfrac{稅後淨利}{稅前淨利}\\)，反映所得稅對企業稅後獲利的影響。",
                "② 利息負擔（Interest Burden）：\\(\\dfrac{稅前淨利}{EBIT}\\)，反映利息等非營業項目對獲利的影響；在一般情況下，利息費用愈高，此比率愈低。",
                "③ EBIT 利潤率（EBIT Margin）：\\(\\dfrac{EBIT}{營業收入}\\)，衡量企業在扣除營業成本與營業費用後、扣除利息與所得稅前的獲利能力。",
                "④ 總資產週轉率（Asset Turnover）：\\(\\dfrac{營業收入}{平均總資產}\\)，衡量資產創造營收的效率。",
                "⑤ 權益乘數（Equity Multiplier）：\\(\\dfrac{平均總資產}{平均股東權益}\\)，衡量財務槓桿對股東權益報酬率的影響。",
                "其中 EBIT 為息稅前利益（Earnings Before Interest and Taxes）。五者相乘等於 ROE。"
              ],
              formula: "\\boxed{ROE=\\underbrace{\\frac{稅後淨利}{稅前淨利}}_{\\text{稅負負擔}}\\times\\underbrace{\\frac{稅前淨利}{EBIT}}_{\\text{利息負擔}}\\times\\underbrace{\\frac{EBIT}{營業收入}}_{\\text{EBIT 利潤率}}\\times\\underbrace{\\frac{營業收入}{平均總資產}}_{\\text{總資產週轉率}}\\times\\underbrace{\\frac{平均總資產}{平均股東權益}}_{\\text{權益乘數}}}"
            },
            {
              title: "三、三階段與五階段比較",
              body: [
                "三階段與五階段的差異整理如下："
              ],
              table: {
                title: "三階段與五階段杜邦比較",
                columns: [
                  "比較項目",
                  "三階段杜邦",
                  "五階段杜邦"
                ],
                rows: [
                  [
                    "第一項",
                    "淨利率",
                    "稅負負擔"
                  ],
                  [
                    "第二項",
                    "總資產週轉率",
                    "利息負擔"
                  ],
                  [
                    "第三項",
                    "權益乘數",
                    "EBIT 利潤率"
                  ],
                  [
                    "第四項",
                    "—",
                    "總資產週轉率"
                  ],
                  [
                    "第五項",
                    "—",
                    "權益乘數"
                  ],
                  [
                    "分析重點",
                    "獲利、效率、槓桿",
                    "稅負、利息、營業獲利、效率、槓桿"
                  ],
                  [
                    "優點",
                    "簡單、容易比較",
                    "能更深入找出 ROE 變動原因"
                  ]
                ]
              }
            },
            {
              title: "四、考試記憶口訣",
              body: [
                "三階段：利、轉、槓。淨利率 × 資產週轉率 × 權益乘數。",
                "五階段：稅、息、營、轉、槓。稅負負擔 × 利息負擔 × EBIT 利潤率 × 資產週轉率 × 權益乘數。",
                "核心觀念：三階段適合快速判斷 ROE 的來源；五階段則能進一步區分稅負、利息及營業獲利對 ROE 的影響。考試作答時，應注意使用一致的會計口徑，資產與股東權益通常採用平均餘額。"
              ]
            }
          ],
          terms: [
            [
              "杜邦分析",
              "將 ROE 拆解為淨利率、總資產週轉率與權益乘數，進一步判斷報酬來源。"
            ],
            [
              "淨利率",
              "稅後淨利除以營業收入，衡量獲利能力與成本控制。"
            ],
            [
              "總資產週轉率",
              "營業收入除以平均總資產，衡量資產創造營收的效率。"
            ],
            [
              "權益乘數",
              "平均總資產除以平均股東權益，衡量財務槓桿程度。"
            ],
            [
              "稅負負擔",
              "稅後淨利除以稅前淨利，反映所得稅對稅後獲利的影響。"
            ],
            [
              "利息負擔",
              "稅前淨利除以 EBIT，反映利息等非營業項目對獲利的影響。"
            ],
            [
              "EBIT 利潤率",
              "EBIT 除以營業收入，衡量扣除利息與所得稅前的獲利能力。"
            ],
            [
              "ROE",
              "稅後淨利除以股東權益，衡量股東報酬。"
            ],
            [
              "ROA",
              "稅後淨利除以總資產，衡量資產報酬。"
            ],
            [
              "盈餘品質",
              "淨利是否由可持續的營業活動與現金流支持。"
            ],
            [
              "應計項目",
              "非現金收入與費用，可能影響盈餘品質。"
            ],
            [
              "自由現金流",
              "營業現金流減資本支出，代表可分配現金。"
            ]
          ],
          points: [
            "三階段杜邦：ROE = 淨利率 × 總資產週轉率 × 權益乘數。",
            "五階段杜邦：ROE = 稅負負擔 × 利息負擔 × EBIT 利潤率 × 總資產週轉率 × 權益乘數。",
            "ROE 上升可能來自本業改善、資產效率提高或財務槓桿上升，不能只看結果。",
            "資產與股東權益通常採用平均餘額，分子分母的期間與會計口徑要一致。",
            "ROE 高可能來自高槓桿，不一定代表經營效率好。",
            "淨利與營業現金流差距擴大是盈餘品質警訊。",
            "杜邦分析可比較不同公司或不同年度的報酬來源。"
          ],
          memory: "三階段：利、轉、槓；五階段：稅、息、營、轉、槓。現金沒進來，盈餘要打問號。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-15",
      number: 15,
      label: "第十五章",
      part: 4,
      partTitle: "證券投資分析",
      title: "技術分析",
      page: "P. 157",
      summary: "理解技術分析的基本假設、趨勢與型態，以及移動平均、MACD、RSI、KD 等常用指標。",
      sourceIds: ["twse", "twse-edu", "sfi", "naer"],
      sections: [
        {
          title: "學習重點 1：技術分析的基本概念",
          body: [
            "技術分析假設價格已反映所有資訊、價格沿趨勢移動，且歷史型態會重複。它主要研究價格、成交量與時間，而不是企業基本面。",
            "趨勢是價格的主要方向，支撐是下跌時可能止跌的價位，壓力是上漲時可能受阻的價位。成交量可確認價格突破的可信度。"
          ],
          terms: [
            ["技術分析", "以價格、成交量與圖表推測未來價格走勢的方法。"],
            ["趨勢", "價格的主要行進方向，分上升、下降與橫向。"],
            ["支撐", "價格下跌時可能出現買盤、止跌的價位。"],
            ["壓力", "價格上漲時可能出現賣壓、受阻的價位。"],
            ["成交量", "特定期間內交易的數量，用於確認價格動能。"],
            ["K 線", "以開高低收記錄價格變化的圖形。"]
          ],
          points: [
            "技術分析不研究內在價值，重點在價格行為。",
            "支撐與壓力互換是常見的技術分析概念。",
            "價格突破需搭配成交量確認，假突破很常見。"
          ],
          memory: "趨勢看方向，支撐壓力看關卡，成交量看真假；價量背離要小心。",
          formula: ""
        },
        {
          title: "學習重點 2：常用技術指標",
          body: [
            "移動平均線（MA）是過去 N 期價格的平均，用來平滑短期波動。短期均線向上穿越長期均線稱為黃金交叉，向下穿越稱為死亡交叉。",
            "MACD 由快慢均線的差額與訊號線組成；RSI 衡量漲跌力量；KD 指標衡量收盤價在近期高低區間的位置；布林通道則以均線加減標準差描述波動區間。"
          ],
          terms: [
            ["移動平均線（MA）", "過去 N 期價格的平均，用於觀察趨勢。"],
            ["黃金交叉", "短期均線向上穿越長期均線，偏多訊號。"],
            ["死亡交叉", "短期均線向下穿越長期均線，偏空訊號。"],
            ["MACD", "以快慢均線差額與訊號線判斷動能的指標。"],
            ["RSI", "相對強弱指標，衡量近期上漲與下跌力量。"],
            ["KD 指標", "以收盤價在近期高低區間的位置判斷超買超賣。"],
            ["布林通道", "以移動平均加減標準差形成的價格通道。"]
          ],
          points: [
            "指標是輔助工具，不是單獨的買賣保證。",
            "均線在盤整時容易出現假訊號。",
            "不同指標可能互相矛盾，需搭配趨勢與成交量。"
          ],
          memory: "MA 看趨勢，MACD 看動能，RSI 看強弱，KD 看位置，布林看波動；指標越多，越要會取捨。",
          formula: "MAₙ = (Pₜ + Pₜ₋₁ + … + Pₜ₋ₙ₊₁) ÷ n；RSI = 100 − 100 ÷ (1 + RS)，其中 RS = 平均漲幅 ÷ 平均跌幅"
        },
        {
          title: "學習重點 3：型態分析與風險控制",
          body: [
            "常見反轉型態包括頭肩頂、頭肩底、雙重頂與雙重底；整理型態包括三角形、旗形與矩形。型態突破後，理論目標價可用型態高度估算。",
            "技術分析仍有假訊號、資料探勘與主觀判讀的問題。停損、部位控制與風險報酬比是技術交易不可或缺的風險管理工具。"
          ],
          terms: [
            ["頭肩頂", "由三個高點組成、暗示趨勢可能由漲轉跌的型態。"],
            ["頭肩底", "由三個低點組成、暗示趨勢可能由跌轉漲的型態。"],
            ["雙重頂", "兩次高點受阻，暗示上漲動能減弱。"],
            ["雙重底", "兩次低點止跌，暗示下跌動能減弱。"],
            ["突破", "價格穿越支撐、壓力或型態頸線。"],
            ["停損", "設定最大可接受損失，價格觸及時出場。"]
          ],
          points: [
            "型態需搭配成交量與趨勢確認。",
            "突破可能是假突破，停損可控制損失。",
            "技術分析應與基本面與風險管理搭配使用。"
          ],
          memory: "頭肩頂反轉向下，頭肩底反轉向上；型態看圖，突破看量，進場看停損。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-16",
      number: 16,
      label: "第十六章",
      part: 5,
      partTitle: "交易策略",
      title: "投資策略",
      page: "P. 201",
      summary: "比較資產配置、主動與被動投資、定期定額、價值與成長等策略，並理解再平衡與風險管理。",
      sourceIds: ["sitca", "twse-edu", "sfi", "naer"],
      sections: [
        {
          title: "學習重點 1：資產配置與投資組合管理",
          body: [
            "資產配置是決定資金在股票、債券、現金與其他資產之間的比例，是長期報酬與風險的主要來源。策略性資產配置依長期目標設定，戰術性資產配置則依短期市場看法調整。",
            "再平衡是將投資組合權重調回目標比例，可控制風險並有紀律地低買高賣。投資政策聲明應載明目標、限制、風險容忍度與檢視頻率。"
          ],
          terms: [
            ["資產配置", "將資金分配到不同資產類別的決策。"],
            ["策略性資產配置", "依長期目標與風險容忍度設定的資產比例。"],
            ["戰術性資產配置", "依短期市場看法調整資產比例。"],
            ["再平衡", "將投資組合權重調回目標比例。"],
            ["風險容忍度", "投資人承受風險的能力與意願。"],
            ["投資政策聲明", "載明投資目標、限制與管理原則的正式文件。"]
          ],
          points: [
            "資產配置決定長期風險與報酬的大部分。",
            "再平衡有助於維持風險水準與投資紀律。",
            "風險容忍度需同時考慮能力與意願。"
          ],
          memory: "先配置，再選股；策略看長期，戰術看短期；偏了就再平衡。",
          formula: ""
        },
        {
          title: "學習重點 2：主動與被動投資策略",
          body: [
            "被動投資以追蹤指數為目標，費用較低，認為市場難以持續打敗；主動投資則透過選股、擇時或因子配置追求超額報酬。",
            "定期定額是固定時間投入固定金額，可降低單筆進場的時點風險；價值型投資尋找被低估資產，成長型投資則看重未來成長。市場擇時難度高，紀律與風險控制更重要。",
            "被動投資的指數種類很多，除市值型與產業型外，也有 ESG、主題型與跨境指數；ETF 依追蹤指數與成分股規則不同，不能只看名稱判斷風險。臺灣證券交易所與富時（FTSE）合作編製的指數，常作為臺灣市場與 ETF 的參考。"
          ],
          terms: [
            ["被動投資", "以追蹤指數、取得市場報酬為目標的策略。"],
            ["主動投資", "透過選股、擇時或因子配置追求超額報酬。"],
            ["指數化投資", "複製指數成分與權重，降低管理成本。"],
            ["定期定額", "固定時間投入固定金額，分散進場時點。"],
            ["價值型投資", "尋找價格低於內在價值的資產。"],
            ["成長型投資", "投資預期成長率較高的公司。"],
            ["動能策略", "買進近期強勢、賣出弱勢資產的策略。"],
            ["市場擇時", "預測市場高低點並調整部位。"],
            ["ESG 主題 ETF", "以環境、社會與治理篩選或加權的指數股票型基金。"],
            ["FTSE 臺灣指數", "由富時集團與臺灣證券交易所合作編製的臺灣市場指數。"]
          ],
          points: [
            "主動策略的費用與交易成本通常高於被動策略。",
            "定期定額不能保證獲利，但可降低時點風險。",
            "策略應與投資目標、風險容忍度與稅費一致。"
          ],
          memory: "被動買市場，主動找超額；定期定額攤時點，價值成長選風格。",
          formula: ""
        },
        {
          title: "學習重點 3：客戶風險態度與稅負",
          body: [
            "客戶風險態度包括風險承受能力與風險意願：能力看資產、收入、負債與投資期限，意願看心理上能接受多大波動。適合度評估要把商品風險、客戶目標與限制放在一起，不能只憑問卷分數。",
            "稅負會改變稅後報酬，進而影響資產配置與交易策略。資本利得、股利、利息與交易稅的課稅方式不同，實現損益的時點、持有期間與商品類型都會影響稅後結果；稅務規劃應在合法範圍內進行。"
          ],
          terms: [
            ["風險承受能力", "客戶財務狀況可承受損失的程度。"],
            ["風險意願", "客戶心理上願意承擔風險的程度。"],
            ["適合度", "商品風險與客戶目標、能力及限制相符的程度。"],
            ["稅後報酬", "扣除稅負後的實際報酬。"],
            ["資本利得", "資產出售價格高於取得成本的部分。"],
            ["交易稅", "證券交易時依規定課徵的稅負。"]
          ],
          points: [
            "風險能力與風險意願不同，適合度要同時考慮。",
            "投資決策應看稅後報酬，不只看稅前報酬。",
            "稅制會影響資產配置、實現損益時點與商品選擇。"
          ],
          memory: "有能力不一定有意願；看適合度，也要看稅後。",
          formula: ""
        }
      ]
    },
    {
      id: "investment-17",
      number: 17,
      label: "第十七章",
      part: 5,
      partTitle: "交易策略",
      title: "投資績效評估",
      page: "P. 201",
      summary: "以時間加權與金額加權報酬衡量績效，並用 Sharpe、Treynor、Jensen α、資訊比率等指標進行風險調整。",
      sourceIds: ["sitca", "twse-edu", "sfi", "naer"],
      sections: [
        {
          title: "學習重點 1：報酬率與績效衡量",
          body: [
            "時間加權報酬率排除現金流進出時點的影響，適合評估經理人績效；金額加權報酬率（IRR）則受投資人申購贖回時點影響，反映投資人實際報酬。",
            "績效評估需選擇合適基準，並比較算術平均、幾何平均與超額報酬。幾何平均考慮複利，長期績效通常較算術平均低。"
          ],
          terms: [
            ["時間加權報酬率", "排除現金流進出影響、衡量經理人績效的報酬率。"],
            ["金額加權報酬率", "考慮現金流時點的內部報酬率，反映投資人實際報酬。"],
            ["算術平均報酬", "各期報酬的簡單平均。"],
            ["幾何平均報酬", "考慮複利效果的長期平均報酬。"],
            ["基準報酬", "用於比較投資組合績效的參考指標。"],
            ["超額報酬", "投資組合報酬減去基準報酬。"]
          ],
          points: [
            "評估經理人通常用時間加權報酬率。",
            "評估投資人實際體驗則看金額加權報酬率。",
            "基準選擇會直接影響超額報酬的判斷。"
          ],
          memory: "經理人看時間加權，投資人看金額加權；基準選錯，績效就失真。",
          formula: "超額報酬 = 投資組合報酬 − 基準報酬"
        },
        {
          title: "學習重點 2：風險調整績效指標",
          layout: "table-only",
          body: [
            "下表以同一組欄位比較九項風險調整後報酬指標，先看分母衡量的是總風險、系統風險、下行風險或非系統風險，再依投資組合是否充分分散、報酬分配是否常態，選擇合適的指標。"
          ],
          terms: [],
          points: [],
          table: {
            title: "風險調整後報酬指標完整比較表",
            columns: ["指標名稱", "計算公式", "分母衡量的「風險」／調整基準", "指標類型", "適用情境"],
            rows: [
              [
                "夏普比率（Sharpe Ratio）",
                "\\( \\dfrac{R_p - R_f}{\\sigma_p} \\)",
                "總風險（標準差 \\( \\sigma_p \\)，包含系統性＋非系統性風險）",
                "比率型（每單位風險報酬）",
                "評估單一核心資產或你全部的投資組合（未完全分散風險時）。"
              ],
              [
                "崔納指標（Treynor Ratio）",
                "\\( \\dfrac{R_p - R_f}{\\beta_p} \\)",
                "系統性風險（Beta 值 \\( \\beta_p \\)）",
                "比率型（每單位風險報酬）",
                "評估高度分散的基金，或準備納入大型投資組合中的子資產。"
              ],
              [
                "資訊比率（Information Ratio）",
                "\\( \\dfrac{R_p - R_b}{\\sigma_{(p-b)}} \\)",
                "主動風險／追蹤誤差（相對基準指數的超額報酬波動度）",
                "比率型（每單位風險報酬）",
                "評估主動型基金經理人相對於大盤基準（\\( R_b \\)）的選股穩定度。"
              ],
              [
                "索提諾比率（Sortino Ratio）",
                "\\( \\dfrac{R_p - R_f}{\\sigma_d} \\)",
                "下行風險（只計算低於目標報酬的負向波動 \\( \\sigma_d \\)）",
                "比率型（每單位風險報酬）",
                "適合不介意「向上暴漲波動」、只擔心「下跌虧損風險」的投資人。"
              ],
              [
                "評價比率（Appraisal Ratio）",
                "\\( \\dfrac{\\alpha_p}{\\sigma_\\varepsilon} \\)",
                "非系統性風險（迴歸殘差標準差 \\( \\sigma_\\varepsilon \\)，即選股帶來的獨特波動）",
                "比率型（每單位風險報酬）",
                "將 Jensen's Alpha 風險調整化，衡量經理人每承擔一單位偏離大盤的選股風險，能換取多少 Alpha。"
              ],
              [
                "卡瑪比率（Calmar Ratio）",
                "\\( \\dfrac{R_p - R_f}{\\text{MDD}} \\)",
                "最大回撤風險（Maximum Drawdown，歷史最高點到最低點的最大跌幅）",
                "比率型（每單位風險報酬）",
                "常見於避險基金（Hedge Fund）、CTA 策略或槓桿型商品，評估極端股災下的抗跌修復能力。"
              ],
              [
                "歐米茄比率（Omega Ratio）",
                "\\( \\dfrac{\\int_{\\theta}^{\\infty}[1-F(x)]\\,dx}{\\int_{-\\infty}^{\\theta}F(x)\\,dx} \\)",
                "低於門檻的累積虧損機率與幅度（門檻 \\( \\theta \\) 常設為 \\( R_f \\) 或 0）",
                "比率型（獲利潛力 / 虧損風險）",
                "適合報酬呈現非常態分配（偏態、厚尾，如選擇權、加密貨幣或高收益債）的資產。"
              ],
              [
                "莫迪利亞尼測度（\\( M^2 \\) Measure）",
                "\\( R_f + \\text{Sharpe}_p \\times \\sigma_m \\)",
                "透過槓桿或現金配置，將組合波動度調整至與大盤相同（\\( \\sigma_m \\)）",
                "差額／報酬率型（可與大盤直接比 %）",
                "解決夏普比率只是純數字不夠直觀的問題，直接算出「同等波動度下比大盤多賺幾 %」。"
              ],
              [
                "詹森 α（Jensen's Alpha）",
                "\\( R_p - [R_f + \\beta_p(R_m - R_f)] \\)",
                "不除以風險，而是先扣除相同 Beta 下應得的理論報酬",
                "差額型（絕對超額報酬 %）",
                "評估主動型基金經理人是否具備純粹選股或擇時能力的經典基準指標。"
              ]
            ]
          }
        },
        {
          title: "學習重點 3：資訊比率（IR）— 考試精簡版",
          body: [
            "資訊比率（Information Ratio, IR）衡量主動管理每承擔一單位追蹤誤差，能換取多少超額報酬；分子是相對基準的平均主動報酬，分母是主動報酬的樣本標準差（追蹤誤差）。",
            "IR 與 Sharpe 的差別：Sharpe 以無風險利率為比較基準，IR 以任意基準為比較對象；當基準為無風險資產時，Sharpe 可視為 IR 的特例。"
          ],
          terms: [
            ["資訊比率（IR）", "每承擔一單位追蹤誤差，相對於基準可獲得的平均超額報酬。"],
            ["主動報酬", "投資組合報酬減去基準報酬，即 \\(d_t=R_{p,t}-R_{b,t}\\)。"],
            ["追蹤誤差（TE）", "主動報酬的樣本標準差，衡量主動報酬的穩定度。"],
            ["貝塞爾校正", "以 \\(n-1\\) 作為樣本變異數分母，提供不偏估計。"],
            ["年化資訊比率", "將單期 IR 乘以 \\(\\sqrt{N}\\)；月 \\(N=12\\)、週 \\(N=52\\)、日 \\(N=252\\)。"]
          ],
          points: [
            "IR 的分子是平均主動報酬，分母是主動報酬的標準差（追蹤誤差）。",
            "Sharpe 用總風險，IR 用主動風險；基準不同，兩者不可直接混用。",
            "樣本標準差要除以 \\(n-1\\)；年化時乘 \\(\\sqrt{N}\\)，不是乘 \\(N\\)。",
            "IR 高只代表相對於該基準的穩定超額報酬，仍要確認基準與投資風格相符。"
          ],
          memory: "IR＝平均主動報酬 ÷ 追蹤誤差；分子看 alpha，分母看穩定度，年化乘 √N。",
          subsections: [
            {
              title: "一、定義",
              body: [
                "資訊比率衡量主動管理的風險調整後績效：每承擔一單位追蹤誤差，可獲得多少超額報酬。",
                "分母不是總風險或系統風險，而是主動報酬的波動度；因此 IR 經常用來評估主動型基金相對於指定基準的穩定度。"
              ]
            },
            {
              title: "二、公式",
              body: [
                "\\(d_t=R_{p,t}-R_{b,t}\\)：第 \\(t\\) 期主動報酬。",
                "\\(\\bar d=\\dfrac{1}{n}\\sum d_t\\)：平均主動報酬（alpha）。",
                "\\(s_d\\)：主動報酬樣本標準差，即追蹤誤差（TE）。",
                "分母除以 \\(n-1\\) 為貝塞爾校正（不偏估計）。"
              ],
              formula: "\\begin{gathered}\\text{IR}=\\dfrac{E(R_p-R_b)}{\\sigma(R_p-R_b)}=\\dfrac{\\bar d}{s_d}\\\\=\\dfrac{\\bar d}{\\sqrt{\\dfrac{1}{n-1}\\sum_{t=1}^{n}(d_t-\\bar d)^2}}\\end{gathered}"
            },
            {
              title: "三、計算步驟",
              body: [
                "1. 計算每期主動報酬 \\(d_t=R_{p,t}-R_{b,t}\\)。",
                "2. 求平均 \\(\\bar d=\\dfrac{1}{n}\\sum d_t\\)。",
                "3. 求樣本標準差 \\(s_d=\\sqrt{\\dfrac{1}{n-1}\\sum_{t=1}^{n}(d_t-\\bar d)^2}\\)。",
                "4. 代入 \\(\\text{IR}=\\bar d/s_d\\)。",
                "5. 若需年化：月 \\(N=12\\)、週 \\(N=52\\)、日 \\(N=252\\)，\\(\\text{IR}_{年}=\\sqrt{N}\\times\\text{IR}_{單期}\\)。"
              ]
            },
            {
              title: "四、計算範例：資料",
              body: ["某基金 4 期報酬與基準報酬如下："],
              table: {
                title: "資訊比率計算範例",
                columns: ["期別", "\\(R_p\\)", "\\(R_b\\)", "\\(d_t\\)", "\\(d_t-\\bar d\\)", "\\((d_t-\\bar d)^2\\)"],
                rows: [
                  ["1", "5%", "3%", "2%", "0", "0"],
                  ["2", "4%", "3%", "1%", "−1%", "1"],
                  ["3", "6%", "3%", "3%", "+1%", "1"],
                  ["4", "5%", "3%", "2%", "0", "0"]
                ]
              }
            },
            {
              title: "五、計算範例：計算",
              body: [
                "平均：\\(\\bar d=\\dfrac{2+1+3+2}{4}=2\\%\\)。",
                "樣本標準差：\\(s_d=\\sqrt{\\dfrac{0+1+1+0}{4-1}}=\\sqrt{\\dfrac{2}{3}}\\approx0.816\\%\\)。",
                "若為月資料，年化 \\(\\text{IR}_{年}=2.45\\times\\sqrt{12}\\approx8.49\\)；此例僅 4 期，僅作演算示範。"
              ],
              formula: "\\text{IR}=\\dfrac{\\bar d}{s_d}=\\dfrac{2\\%}{0.816\\%}\\approx2.45"
            },
            {
              title: "六、判讀",
              body: [
                "\\(\\text{IR}>0\\)：優於基準；數值越大，超額報酬越穩定、管理品質越佳。",
                "\\(\\text{IR}=0\\)：與基準無差異。",
                "\\(\\text{IR}<0\\)：落後基準。",
                "經驗值：年化 IR > 0.5 為良好，> 1.0 為極優。"
              ]
            },
            {
              title: "七、重點提醒",
              body: [
                "與 Sharpe Ratio 的差別：Sharpe 以無風險利率為比較基準，IR 以任意基準為比較對象；當基準為無風險資產時，Sharpe 可視為 IR 的特例。",
                "基準須與投資風格相符，否則 IR 失真。",
                "分子與分母的頻率須一致；年化時採 \\(\\sqrt{N}\\) 調整。"
              ]
            }
          ]
        },
        {
          title: "學習重點 4：M² 測度（M-Squared Measure／Modigliani–Modigliani 測度）",
          body: [
            "\\(M^2\\) 測度的核心概念，是將投資組合調整到與市場基準（benchmark）相同的總風險（標準差 \\(\\sigma_m\\)）後，再比較兩者報酬率的差額。",
            "調整後投組報酬率為 \\(R_p^*=\\dfrac{\\sigma_m}{\\sigma_p}(R_p-R_f)+R_f\\)；\\(M^2\\) 則是 \\(R_p^*\\) 與市場報酬 \\(R_m\\) 的差額。部分文獻也把 \\(R_p^*\\) 直接稱為風險調整後報酬（RAP），兩者僅差一個常數 \\(R_m\\)。",
            "最終公式為 \\(M^2=\\dfrac{\\sigma_m}{\\sigma_p}(R_p-R_f)+R_f-R_m=SR_p\\cdot\\sigma_m+R_f-R_m\\)，推導如下。"
          ],
          terms: [
            ["\\(M^2\\) 測度（M-Squared Measure）", "將投組調整到與市場基準相同標準差後，比較兩者報酬率差額的風險調整績效指標。"],
            ["調整後投組 \\(P^*\\)（mimicking portfolio）", "以無風險資產或槓桿，把原投組 P 的標準差調整到 \\(\\sigma_m\\) 的模擬組合。"],
            ["風險調整後報酬（RAP）", "調整後投組報酬 \\(R_p^*\\)；部分文獻直接把 \\(R_p^*\\) 稱為 RAP。"],
            ["夏普比率 \\(SR_p\\)", "\\((R_p-R_f)/\\sigma_p\\)，衡量每單位總風險的超額報酬；可用來改寫 \\(M^2\\)。"],
            ["市場基準（benchmark）", "作為比較基準的市場組合，具有報酬 \\(R_m\\) 與標準差 \\(\\sigma_m\\)。"]
          ],
          points: [
            "\\(M^2>0\\)：相同波動度下優於市場；\\(M^2=0\\)：與市場相當；\\(M^2<0\\)：落後市場。",
            "\\(M^2\\) 的單位是百分比（%），比無量綱的夏普比率更直觀。",
            "\\(M^2\\) 與夏普比率的排序相同，差別只在單位與基準報酬的平移。",
            "若只評估整體資產中的一部分，Treynor 或 Jensen's α 較合適。"
          ],
          memory: "\\(M^2=\\dfrac{\\sigma_m}{\\sigma_p}(R_p-R_f)+R_f-R_m\\)：先調整到市場風險，再與市場報酬比差額。",
          subsections: [
            {
              title: "一、變數定義",
              body: [
                "\\(R_p\\)：原投資組合報酬率。",
                "\\(R_m\\)：市場基準組合報酬率。",
                "\\(R_f\\)：無風險利率。",
                "\\(\\sigma_p\\)：原投資組合報酬率標準差（總風險）。",
                "\\(\\sigma_m\\)：市場基準組合報酬率標準差。",
                "\\(w\\)：配置於原投資組合的權重；\\(1-w\\) 配置於無風險資產。",
                "\\(SR_p\\)：原投資組合的夏普比率。",
                "\\(R_p^*\\)：調整後投組報酬率（RAP）。"
              ]
            },
            {
              title: "二、推導步驟：調整風險與權重",
              body: [
                "步驟 1：建立風險調整後的模擬組合。將原投組（權重 \\(w\\)）與無風險資產（權重 \\(1-w\\)）混合，形成 \\(P^*\\)，其報酬為 \\(R_p^*=wR_p+(1-w)R_f=R_f+w(R_p-R_f)\\)。",
                "步驟 2：令新組合風險等於市場風險。無風險資產標準差為 0，故 \\(\\sigma_p^*=w\\sigma_p\\)；令 \\(w\\sigma_p=\\sigma_m\\)，得 \\(w=\\dfrac{\\sigma_m}{\\sigma_p}\\)。"
              ],
              formula: "w=\\dfrac{\\sigma_m}{\\sigma_p}"
            },
            {
              title: "三、推導步驟：調整後報酬",
              body: [
                "步驟 3：代入求得調整後報酬。將 \\(w\\) 代回，得 \\(R_p^*=R_f+\\dfrac{\\sigma_m}{\\sigma_p}(R_p-R_f)\\)；利用 \\(SR_p=\\dfrac{R_p-R_f}{\\sigma_p}\\) 也可寫成 \\(R_p^*=R_f+SR_p\\,\\sigma_m\\)。"
              ],
              formula: "R_p^*=R_f+\\dfrac{\\sigma_m}{\\sigma_p}(R_p-R_f)"
            },
            {
              title: "四、最終公式：與市場報酬相減",
              body: [
                "步驟 4：將調整後投組報酬 \\(R_p^*\\) 減去市場報酬 \\(R_m\\)，得到 \\(M^2=R_p^*-R_m\\)。"
              ],
              formula: "\\begin{gathered}M^2=\\dfrac{\\sigma_m}{\\sigma_p}(R_p-R_f)+R_f-R_m\\\\M^2=SR_p\\cdot\\sigma_m+R_f-R_m\\end{gathered}"
            },
            {
              title: "五、判讀與意義",
              body: [
                "\\(M^2>0\\)：在相同波動度下，投組表現優於市場基準。",
                "\\(M^2=0\\)：在相同波動度下，投組與市場基準相當。",
                "\\(M^2<0\\)：在相同波動度下，投組落後市場基準。",
                "\\(M^2\\) 的單位是百分比（%），可直接解讀為「相同風險下相對市場多賺或少賺多少」；與夏普比率相比，排序相同但更直觀。",
                "延伸閱讀：MBA 智庫百科「M2 測度」。"
              ]
            }
          ]
        }
      ]
    }
  ]
};

/* 投資學 — 財務比率公式單一來源
   投資學公式總表頁面的「比例分析公式列表」與第 14 章〈財務分析〉第 2 個學習重點
   都讀取這份陣列；修改 name、formula、note 或綁定的 chapterId／sectionTitle，
   兩處會同步更新。sectionTitle 必須與章節內的標題完全一致。
   分數一律使用 \dfrac，避免 KaTeX 行內模式把分子、分母縮成 0.7 倍，
   讓公式文字與表格其他欄位同級。 */
window.INVESTMENT_RATIO_FORMULAS = [
  {
    id: "current-ratio",
    category: "流動性",
    name: "流動比率",
    formula: "流動資產 ÷ 流動負債",
    latex: "\\dfrac{\\text{流動資產}}{\\text{流動負債}}",
    note: "衡量短期償債能力；分子與分母取同一時點。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "quick-ratio",
    category: "流動性",
    name: "速動比率",
    formula: "（流動資產 − 存貨 − 預付費用）÷ 流動負債",
    latex: "\\dfrac{\\text{流動資產} - \\text{存貨} - \\text{預付費用}}{\\text{流動負債}}",
    note: "速動資產通常排除存貨與預付費用，比流動比率嚴格。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "cash-ratio",
    category: "流動性",
    name: "現金比率",
    formula: "現金及約當現金 ÷ 流動負債",
    latex: "\\dfrac{\\text{現金及約當現金}}{\\text{流動負債}}",
    note: "最嚴格的短期償債指標，只看現金與約當現金。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "operating-cash-flow-ratio",
    category: "流動性",
    name: "營業現金流比率",
    formula: "營業活動現金流量 ÷ 流動負債",
    latex: "\\dfrac{\\text{營業活動現金流量}}{\\text{流動負債}}",
    note: "以本業現金流衡量短期償債能力，補足靜態比率的不足。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "debt-ratio",
    category: "償債能力與槓桿",
    name: "負債比率",
    formula: "總負債 ÷ 總資產",
    latex: "\\dfrac{\\text{總負債}}{\\text{總資產}}",
    note: "衡量資產由負債支應的比例；越高代表財務槓桿越大。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "debt-to-equity",
    category: "償債能力與槓桿",
    name: "負債對權益比",
    formula: "總負債 ÷ 股東權益",
    latex: "\\dfrac{\\text{總負債}}{\\text{股東權益}}",
    note: "直接比較債權人與股東出資的相對規模。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "equity-multiplier",
    category: "償債能力與槓桿",
    name: "權益乘數",
    formula: "總資產 ÷ 股東權益",
    latex: "\\dfrac{\\text{總資產}}{\\text{股東權益}}",
    note: "五階段杜邦的權益乘數構面；等於 1 + 負債對權益比。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "interest-coverage",
    category: "償債能力與槓桿",
    name: "利息保障倍數",
    formula: "EBIT ÷ 利息費用",
    latex: "\\dfrac{\\text{EBIT}}{\\text{利息費用}}",
    note: "衡量息前稅前利潤支付利息的能力；倍數越高越安全。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "inventory-turnover",
    category: "經營效率",
    name: "存貨週轉率",
    formula: "銷貨成本 ÷ 平均存貨",
    latex: "\\dfrac{\\text{銷貨成本}}{\\text{平均存貨}}",
    note: "平均存貨＝（期初存貨＋期末存貨）÷ 2；衡量存貨去化速度。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "inventory-days",
    category: "經營效率",
    name: "存貨週轉天數",
    formula: "365 ÷ 存貨週轉率",
    latex: "\\dfrac{365}{\\text{存貨週轉率}}",
    note: "平均存貨停留天數；天數越長通常代表資金占用越久。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "receivable-turnover",
    category: "經營效率",
    name: "應收帳款週轉率",
    formula: "銷貨淨額 ÷ 平均應收帳款",
    latex: "\\dfrac{\\text{銷貨淨額}}{\\text{平均應收帳款}}",
    note: "若現銷比重重大，宜改用賒銷淨額；平均應收帳款取期初期末平均。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "receivable-days",
    category: "經營效率",
    name: "應收帳款收現天數",
    formula: "365 ÷ 應收帳款週轉率",
    latex: "\\dfrac{365}{\\text{應收帳款週轉率}}",
    note: "平均收現天數；越長代表收款速度越慢、信用風險越高。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "asset-turnover",
    category: "經營效率",
    name: "總資產週轉率",
    formula: "銷貨淨額 ÷ 平均總資產",
    latex: "\\dfrac{\\text{銷貨淨額}}{\\text{平均總資產}}",
    note: "每單位資產創造的銷貨收入；與利潤率共同決定 ROA。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "payable-turnover",
    category: "經營效率",
    name: "應付帳款週轉率",
    formula: "銷貨成本 ÷ 平均應付帳款",
    latex: "\\dfrac{\\text{銷貨成本}}{\\text{平均應付帳款}}",
    note: "衡量付款速度；過低可能代表付款拖延，過高可能喪失現金折扣。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "gross-margin",
    category: "獲利能力",
    name: "毛利率",
    formula: "毛利 ÷ 營業收入",
    latex: "\\dfrac{\\text{毛利}}{\\text{營業收入}}",
    note: "毛利＝營業收入−銷貨成本；反映產品定價與成本控制。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "operating-margin",
    category: "獲利能力",
    name: "營業利益率",
    formula: "營業利益 ÷ 營業收入",
    latex: "\\dfrac{\\text{營業利益}}{\\text{營業收入}}",
    note: "衡量本業獲利能力，排除營業外損益與所得稅。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "net-margin",
    category: "獲利能力",
    name: "淨利率",
    formula: "稅後淨利 ÷ 營業收入",
    latex: "\\dfrac{\\text{稅後淨利}}{\\text{營業收入}}",
    note: "每一元收入最終轉化為淨利的速度。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "roa",
    category: "獲利能力",
    name: "資產報酬率（ROA）",
    formula: "稅後淨利 ÷ 平均總資產",
    latex: "\\dfrac{\\text{稅後淨利}}{\\text{平均總資產}}",
    note: "衡量全部資產的獲利效率；分子可加回利息費用（稅後）以比較不同資本結構。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "roe",
    category: "獲利能力",
    name: "股東權益報酬率（ROE）",
    formula: "稅後淨利 ÷ 平均股東權益",
    latex: "\\dfrac{\\text{稅後淨利}}{\\text{平均股東權益}}",
    note: "衡量普通股股東的報酬；若有特別股，分子先扣特別股股利。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "eps",
    category: "市場價值",
    name: "基本每股盈餘（EPS）",
    formula: "（淨利 − 特別股股利）÷ 加權平均流通在外普通股股數",
    latex: "\\dfrac{\\text{淨利} - \\text{特別股股利}}{\\text{加權平均流通在外普通股股數}}",
    note: "股票股利與股票分割要追溯調整股數；稀釋 EPS 另考慮潛在普通股。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "pe-ratio",
    category: "市場價值",
    name: "本益比（P/E）",
    formula: "每股市價 ÷ 每股盈餘",
    latex: "\\dfrac{\\text{每股市價}}{\\text{每股盈餘}}",
    note: "常用於相對估值；EPS 為負或接近零時不宜解讀。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "pb-ratio",
    category: "市場價值",
    name: "股價淨值比（P/B）",
    formula: "每股市價 ÷ 每股淨值",
    latex: "\\dfrac{\\text{每股市價}}{\\text{每股淨值}}",
    note: "每股淨值＝普通股股東權益÷流通在外普通股股數。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "dividend-yield",
    category: "市場價值",
    name: "股利殖利率",
    formula: "每股股利 ÷ 每股市價",
    latex: "\\dfrac{\\text{每股股利}}{\\text{每股市價}}",
    note: "衡量現金股利相對股價的報酬；不包含資本利得。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "payout-ratio",
    category: "市場價值",
    name: "股利支付率",
    formula: "每股股利 ÷ 每股盈餘",
    latex: "\\dfrac{\\text{每股股利}}{\\text{每股盈餘}}",
    note: "也可用現金股利÷淨利計算；與保留率合計為 1。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "cash-flow-to-income",
    category: "盈餘品質",
    name: "營業現金流對淨利比",
    formula: "營業活動現金流量 ÷ 稅後淨利",
    latex: "\\dfrac{\\text{營業活動現金流量}}{\\text{稅後淨利}}",
    note: "大於 1 通常代表盈餘有現金流支持；仍需搭配應計項目與產業特性解讀。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "dupont-roe",
    category: "杜邦整合",
    name: "杜邦 ROE",
    formula: "三階段：淨利率 × 總資產週轉率 × 權益乘數；五階段：稅負負擔 × 利息負擔 × EBIT 利潤率 × 總資產週轉率 × 權益乘數",
    latex: "\\begin{gathered}\\text{三階段：ROE}=\\text{淨利率}\\times\\text{總資產週轉率}\\\\\\times\\text{權益乘數}\\\\\\text{五階段：ROE}=\\text{稅負負擔}\\times\\text{利息負擔}\\\\\\times\\text{EBIT 利潤率}\\times\\text{總資產週轉率}\\times\\text{權益乘數}\\end{gathered}",
    note: "三階段快速判斷報酬來源；五階段進一步區分稅負、利息與 EBIT 利潤率。",
    chapterId: "investment-14",
    sectionTitle: "學習重點 2：財務比率分析"
  },
  {
    id: "sharpe-ratio",
    category: "風險調整績效",
    name: "夏普比率（Sharpe Ratio）",
    formula: "（Rₚ − R_f）÷ σₚ",
    latex: "\\dfrac{R_p - R_f}{\\sigma_p}",
    note: "衡量每單位總風險的超額報酬；σₚ 為投資組合總風險。",
    chapterId: "investment-17",
    sectionTitle: "學習重點 2：風險調整績效指標"
  },
  {
    id: "sortino-ratio",
    category: "風險調整績效",
    name: "索提諾比率（Sortino Ratio）",
    formula: "（Rₚ − R_f）÷ σ_d",
    latex: "\\dfrac{R_p - R_f}{\\sigma_d}",
    note: "σ_d 為下行風險（低於目標報酬的標準差）；只懲罰下行波動。",
    chapterId: "investment-17",
    sectionTitle: "學習重點 2：風險調整績效指標"
  },
  {
    id: "treynor-ratio",
    category: "風險調整績效",
    name: "崔納比率（Treynor Ratio）",
    formula: "（Rₚ − R_f）÷ βₚ",
    latex: "\\dfrac{R_p - R_f}{\\beta_p}",
    note: "衡量每單位系統風險的超額報酬；βₚ 為投資組合系統風險。",
    chapterId: "investment-17",
    sectionTitle: "學習重點 2：風險調整績效指標"
  },
  {
    id: "jensen-alpha",
    category: "風險調整績效",
    name: "詹森 α（Jensen's Alpha）",
    formula: "Rₚ − [R_f + βₚ(R_m − R_f)]",
    latex: "R_p - \\left[R_f + \\beta_p (R_m - R_f)\\right]",
    note: "以 CAPM 必要報酬為基準；α > 0 表示調整系統風險後的正超額報酬。",
    chapterId: "investment-17",
    sectionTitle: "學習重點 2：風險調整績效指標"
  },
  {
    id: "information-ratio",
    category: "風險調整績效",
    name: "資訊比率（Information Ratio）",
    formula: "（Rₚ − R_b）÷ 追蹤誤差",
    latex: "\\dfrac{R_p - R_b}{\\sigma(R_p - R_b)}",
    note: "分子為主動報酬，分母為主動報酬標準差（追蹤誤差）。",
    chapterId: "investment-17",
    sectionTitle: "學習重點 2：風險調整績效指標"
  },
  {
    id: "treynor-mazuy",
    category: "市場時機",
    name: "Treynor–Mazuy 市場時機模型",
    formula: "Rₚ − R_f = α + β(R_m − R_f) + γ(R_m − R_f)²",
    latex: "R_p - R_f = \\alpha + \\beta (R_m - R_f) + \\gamma (R_m - R_f)^2",
    note: "γ > 0 表示正向市場時機；α 為選擇能力。",
    chapterId: "investment-17",
    sectionTitle: "學習重點 2：風險調整績效指標"
  }
];

/* 投資學 — 選擇權評價準備優先順序
   投資學公式總表頁面的「選擇權評價優先順序」區塊使用這份資料。
   每筆 formulas 的 latex 由 app.js 的 formatLatexFormula() 排版。 */
window.INVESTMENT_OPTION_PRIORITIES = [
  {
    priority: 1,
    topic: "買賣權的到期損益",
    goal: "會計算",
    summary: "先分清買方／賣方與 call／put，再扣掉或加上權利金。",
    formulas: [
      { label: "買權買方損益", latex: "\\max(S_T-K,0)-C_0" },
      { label: "賣權買方損益", latex: "\\max(K-S_T,0)-P_0" }
    ],
    variables: [
      { symbol: "S_T", definition: "到期時標的資產價格" },
      { symbol: "K", definition: "履約價格" },
      { symbol: "C_0", definition: "買權期初權利金" },
      { symbol: "P_0", definition: "賣權期初權利金" }
    ],
    note: "到期價值未扣權利金；賣方損益與買方相反。"
  },
  {
    priority: 2,
    topic: "二項式模型",
    goal: "會算風險中立機率與選擇權價格",
    summary: "先算上漲／下跌幅度與風險中立機率，再將買權與賣權的到期價值折現。",
    formulas: [
      { label: "風險中立機率", latex: "p=\\frac{1+r-d}{u-d}" },
      { label: "買權價格", latex: "C_0=\\frac{pC_u+(1-p)C_d}{1+r}" },
      { label: "買權到期價值", latex: "C_u=\\max(uS_0-K,0),\\quad C_d=\\max(dS_0-K,0)" },
      { label: "賣權價格", latex: "P_0=\\frac{pP_u+(1-p)P_d}{1+r}" },
      { label: "賣權到期價值", latex: "P_u=\\max(K-uS_0,0),\\quad P_d=\\max(K-dS_0,0)" }
    ],
    variables: [
      { symbol: "S_0", definition: "期初標的資產價格" },
      { symbol: "u", definition: "上漲倍數；上漲後價格為 uS_0" },
      { symbol: "d", definition: "下跌倍數；下跌後價格為 dS_0" },
      { symbol: "r", definition: "每期無風險利率" },
      { symbol: "p", definition: "風險中立機率" },
      { symbol: "C_u,\\ C_d", definition: "上漲／下跌節點的買權到期價值" },
      { symbol: "P_u,\\ P_d", definition: "上漲／下跌節點的賣權到期價值" },
      { symbol: "C_0,\\ P_0", definition: "期初買權／賣權價格" }
    ],
    note: "單期、無股利。若採連續複利，分子改為 e^{rT}-d；無套利要求 d<1+r<u。Put 與 Call 使用同一個風險中立機率 p。"
  },
  {
    priority: 3,
    topic: "Black-Scholes 模型",
    goal: "記住公式與變數意義",
    summary: "歐式買權與賣權的封閉解；N(·) 為標準常態累積機率。",
    formulas: [
      { label: "買權", latex: "C_0=S_0N(d_1)-Ke^{-rT}N(d_2)" },
      { label: "d₁ 與 d₂", latex: "d_1=\\frac{\\ln(S_0/K)+(r+\\sigma^2/2)T}{\\sigma\\sqrt{T}},\\quad d_2=d_1-\\sigma\\sqrt{T}" },
      { label: "賣權", latex: "P_0=Ke^{-rT}N(-d_2)-S_0N(-d_1)" }
    ],
    variables: [
      { symbol: "S_0", definition: "期初標的資產價格" },
      { symbol: "K", definition: "履約價格" },
      { symbol: "r", definition: "無風險利率（連續複利）" },
      { symbol: "T", definition: "距到期年數" },
      { symbol: "\\sigma", definition: "標的資產報酬波動率" },
      { symbol: "N(\\cdot)", definition: "標準常態累積機率" },
      { symbol: "d_1,\\ d_2", definition: "Black-Scholes 的中介變數" },
      { symbol: "C_0,\\ P_0", definition: "歐式買權／賣權期初價格" }
    ],
    note: "歐式、無股利、波動率固定；N(·) 為標準常態累積機率。"
  },
  {
    priority: 4,
    topic: "買賣權平價",
    goal: "會推算缺少的價格",
    summary: "同一履約價、同一到期日、歐式、無股利。",
    formulas: [
      { label: "平價關係", latex: "C+Ke^{-rT}=P+S_0" },
      { label: "由 Put 推 Call", latex: "C=P+S_0-Ke^{-rT}" },
      { label: "由 Call 推 Put", latex: "P=C+Ke^{-rT}-S_0" }
    ],
    variables: [
      { symbol: "C", definition: "歐式買權價格" },
      { symbol: "P", definition: "歐式賣權價格" },
      { symbol: "S_0", definition: "期初標的資產價格" },
      { symbol: "K", definition: "履約價格" },
      { symbol: "r", definition: "無風險利率（連續複利）" },
      { symbol: "T", definition: "距到期年數" }
    ],
    note: "價格偏離平價時，可用複製組合進行套利。"
  },
  {
    priority: 5,
    topic: "三項式樹（Trinomial Tree）",
    goal: "用三分支格樹評價選擇權並檢查提前履約",
    summary: "三項式樹把二項式樹的每個節點擴充為上漲、持平、下跌三個分支，用風險中立機率向後折現；適合美式、障礙與離散股利等需要逐步檢查履約價值的情況。",
    definitions: [
      "三項式樹（trinomial tree）是二項式樹的推廣：若目前價格為 S_t，經過一個時間步 Δt 後，價格只能是 uS_t、mS_t 或 dS_t，其中 u、m、d 分別為上漲、持平與下跌倍數。每個節點因此有三個後續狀態，而不是二項式的兩個。",
      "風險中立機率 p_u、p_m、p_d 不能任意給定，必須使價格過程的期望值與變異數符合模型設定。常見作法是令 m=1、u=e^{σ√(2Δt)}、d=1/u，再以風險中立一階動差與二階動差解出三個機率；不同教科書可能採用不同的 u、m、d 參數化，公式不可混用。",
      "評價時從到期日往回算：先算每個最終節點的履約價值，再以風險中立機率加權折現。美式選擇權在每個節點比較立即履約價值與繼續持有的價值，取較大者；障礙選擇權則在穿越障礙時終止或啟動給付。三項式通常比二項式收斂快，代價是節點數與計算量增加。"
    ],
    formulas: [
      { label: "節點價格", latex: String.raw`S_{t+\Delta t}\in\{uS_t,\ mS_t,\ dS_t\}` },
      { label: "機率總和", latex: String.raw`p_u+p_m+p_d=1` },
      { label: "風險中立一階動差", latex: String.raw`p_u u+p_m m+p_d d=e^{(r-q)\Delta t}` },
      { label: "風險中立二階動差", latex: String.raw`p_u u^2+p_m m^2+p_d d^2=e^{(2(r-q)+\sigma^2)\Delta t}` },
      { label: "向後歸納", latex: String.raw`V_t=e^{-r\Delta t}(p_uV_u+p_mV_m+p_dV_d)` },
      { label: "美式選擇權", latex: String.raw`V_t^{\text{American}}=\max(IV_t,\ V_t^{\text{continue}})` }
    ],
    variables: [
      { symbol: "S_t", definition: "第 t 步的標的價格" },
      { symbol: "u,\ m,\ d", definition: "上漲、持平、下跌的價格倍數，通常 m=1" },
      { symbol: "p_u,\ p_m,\ p_d", definition: "上漲、持平、下跌的風險中立機率" },
      { symbol: "r,\ q", definition: "無風險利率與連續股利收益率" },
      { symbol: "\\sigma", definition: "標的報酬波動率" },
      { symbol: "\\Delta t", definition: "每個時間步的長度" },
      { symbol: "V_u,\ V_m,\ V_d", definition: "三個後續節點的選擇權價值" },
      { symbol: "IV_t", definition: "第 t 步立即履約的內含價值" },
      { symbol: "V_t^{\text{continue}}", definition: "繼續持有至下一步的折現期望價值" }
    ],
    assumptions: [
      "每個時間步只有上漲、持平、下跌三種價格狀態，且 u>m>d。",
      "市場無套利、無交易成本與稅；標的可在風險中立測度下評價。",
      "利率、股利收益率與波動率在每一步固定，或依節點設定；若要近似幾何布朗運動，參數與機率需匹配一階與二階動差。",
      "時間步長越小越接近連續時間模型，但節點數快速增加；美式與障礙選擇權需在每個節點檢查履約或障礙條件。"
    ],
    note: "考試先確認題目採用哪一種三項式參數化：若只給 u、d，先檢查是否有 m=1 或 ud=1 的設定，不要直接套二項式公式。三項式的核心是三個分支、風險中立機率與向後歸納。"
  },
  {
    priority: 6,
    topic: "蒙地卡羅模擬（Monte Carlo Simulation）",
    goal: "用風險中立路徑估計選擇權價格與抽樣誤差",
    summary: "蒙地卡羅模擬在風險中立測度下產生大量價格路徑，對每條路徑的 payoff 折現後取平均；適合高維、路徑相依與報酬結構複雜的商品，但收斂速度為 1/√M。",
    definitions: [
      "蒙地卡羅模擬（Monte Carlo simulation）不靠解析公式，而是在風險中立測度下，用隨機數產生標的資產的 M 條可能路徑，對每條路徑計算到期 payoff，再取平均並折現。依大數法則，M 越大，估計值通常越接近真實期望值。",
      "以幾何布朗運動為例，標準離散模擬為 S_{t+Δt}=S_t exp[(r−q−σ²/2)Δt+σ√Δt Z]，其中 Z 為標準常態隨機變數。到期 payoff 的蒙地卡羅估計量為折現後的平均；標準誤為樣本標準差除以 √M，因此若要將誤差減半，路徑數約需增加四倍。",
      "模擬結果每次不同，實務上應同時報告標準誤或信賴區間，並可用對偶變數、控制變數、分層抽樣等變異數減少法提高效率。美式選擇權因可提前履約，不能只模擬到期 payoff，通常需搭配 Longstaff-Schwartz 最小平方蒙地卡羅（LSM）或樹狀法。"
    ],
    formulas: [
      { label: "幾何布朗運動路徑", latex: String.raw`S_{t+\Delta t}=S_t\exp\left[(r-q-\tfrac12\sigma^2)\Delta t+\sigma\sqrt{\Delta t}Z_{t+\Delta t}\right]` },
      { label: "到期 payoff 估計量", latex: String.raw`\hat C_0=e^{-rT}\frac{1}{M}\sum_{i=1}^{M}\max(S_T^{(i)}-K,0)` },
      { label: "標準誤", latex: String.raw`SE(\hat C_0)=\frac{s}{\sqrt{M}}` },
      { label: "近似信賴區間", latex: String.raw`\hat C_0\pm z_{1-\alpha/2}\,SE(\hat C_0)` },
      { label: "對偶變數估計量", latex: String.raw`\hat C_0^{\text{anti}}=e^{-rT}\frac{1}{M}\sum_{i=1}^{M/2}\left[f(Z_i)+f(-Z_i)\right]` }
    ],
    variables: [
      { symbol: "M", definition: "模擬路徑數" },
      { symbol: "Z_i", definition: "第 i 條路徑使用的標準常態隨機變數" },
      { symbol: "S_T^{(i)}", definition: "第 i 條路徑的到期價格" },
      { symbol: "r,\ q", definition: "無風險利率與連續股利收益率" },
      { symbol: "\\sigma", definition: "標的報酬波動率" },
      { symbol: "\\Delta t", definition: "模擬時間步長" },
      { symbol: "s", definition: "模擬 payoff 的樣本標準差" },
      { symbol: "z_{1-\alpha/2}", definition: "標準常態分配的信賴水準分位數" },
      { symbol: "f(\\cdot)", definition: "折現前的選擇權 payoff 函數" }
    ],
    assumptions: [
      "標的價格動態與參數在模擬期間固定，或依模型逐期更新；隨機數種子應記錄以便重現。",
      "抽樣誤差與離散化誤差要分開處理；Δt 越小，離散化偏差通常越小，但計算量增加。",
      "路徑數 M 越大估計越穩定，計算時間大致隨 M 線性增加；標準誤是評估精度的重要指標。",
      "美式或百慕達選擇權需處理提前履約，不能直接把到期 payoff 平均當成價格。"
    ],
    note: "蒙地卡羅擅長高維與路徑相依商品，不擅長需要每個節點提前履約的美式問題。考試要分清「模擬路徑」、「折現平均」與「標準誤」三個層次。"
  },
  {
    priority: 7,
    topic: "Heston 隨機波動率模型",
    goal: "理解隨機波動率、波動率微笑與參數意義",
    summary: "Heston 模型讓瞬時變異數 v_t 隨機變動，並與價格報酬相關；可產生隱含波動率微笑與偏斜，但通常需特徵函數、數值積分或模擬求價。",
    definitions: [
      "Heston 模型是隨機波動率模型：標的價格的瞬時變異數 v_t 不再是常數，而是另一條均值回復的隨機過程。價格與變異數各自受一個布朗運動驅動，兩者相關係數為 ρ；ρ<0 通常對應股票市場的槓桿效果，也就是價格下跌時波動率傾向上升。",
      "模型參數包括：κ 為變異數均值回復速度，θ 為長期平均變異數，ξ 為波動率的波動（vol-of-vol），v_0 為初始變異數。當 2κθ≥ξ²（Feller 條件）時，變異數過程不會擊穿零；若不符合，實作上需用 full truncation 或 QE 等方法避免負變異數。",
      "Heston 的隨機波動率能產生隱含波動率微笑與偏斜，優於固定波動率的 Black-Scholes；但因模型通常沒有像 BS 那樣簡單的封閉解，實務上常用特徵函數與傅立葉轉換、有限差分或蒙地卡羅求價。參數需以市場選擇權價格校準，且模型仍可能無法完全配適短期 skew，因此有加入跳躍的 Bates 模型等延伸。"
    ],
    formulas: [
      { label: "價格過程", latex: String.raw`dS_t=(r-q)S_t\,dt+\sqrt{v_t}S_t\,dW_t^S` },
      { label: "變異數過程", latex: String.raw`dv_t=\kappa(\theta-v_t)\,dt+\xi\sqrt{v_t}\,dW_t^v` },
      { label: "價格與變異數相關", latex: String.raw`\operatorname{Corr}(dW_t^S,dW_t^v)=\rho` },
      { label: "Feller 條件", latex: String.raw`2\kappa\theta\ge\xi^2` },
      { label: "變異數期望值", latex: String.raw`\mathbb E^Q[v_t]=\theta+(v_0-\theta)e^{-\kappa t}` },
      { label: "選擇權價格", latex: String.raw`C_0=e^{-rT}\mathbb E^Q[(S_T-K)^+]` }
    ],
    variables: [
      { symbol: "S_t", definition: "第 t 期的標的價格" },
      { symbol: "v_t", definition: "第 t 期的瞬時變異數（波動率平方）" },
      { symbol: "r,\ q", definition: "無風險利率與連續股利收益率" },
      { symbol: "\\kappa", definition: "變異數均值回復速度" },
      { symbol: "\\theta", definition: "長期平均變異數" },
      { symbol: "\\xi", definition: "波動率的波動（vol-of-vol）" },
      { symbol: "\\rho", definition: "價格與變異數的相關係數" },
      { symbol: "v_0", definition: "初始瞬時變異數" },
      { symbol: "W_t^S,\ W_t^v", definition: "價格與變異數的布朗運動" },
      { symbol: "T", definition: "距到期年數" }
    ],
    assumptions: [
      "價格與變異數為連續擴散過程，沒有跳躍；波動率風險有市場價格，且可在風險中立測度下評價。",
      "κ、θ、ξ、ρ 與 v_0 在期間內固定；實務上以市場隱含波動率曲面校準。",
      "Feller 條件成立時變異數嚴格為正；否則需數值修正，避免負變異數造成模擬失敗。",
      "Heston 能產生微笑與偏斜，但不保證完全配適所有到期日與履約價；短期 skew 常需跳躍或 rough volatility 等擴充。"
    ],
    note: "Heston 的關鍵不是把 σ 換成一個常數，而是讓 v_t 隨機且與價格相關：ρ 控制偏斜方向，ξ 控制微笑彎曲程度，κ 與 θ 控制波動率回復。考試要能辨認 SDE、Feller 條件與參數角色。"
  }
];
