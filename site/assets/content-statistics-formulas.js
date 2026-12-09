/* 統計學 — 公式與概念知識庫
   公式 ID 以語意命名，章節頁公式由 FORMULA_TEX 統一渲染；
   STATISTICS_CONCEPTS 提供 tooltip、反向索引與跨學科應用。 */

window.STATISTICS_FORMULAS = [
  {
    id: "stat-formula-arithmetic-mean",
    name: "算術平均數",
    latex: "\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i",
    variables: [
      { symbol: "x_i", meaning: "第 i 個觀察值" },
      { symbol: "n", meaning: "樣本數" }
    ],
    conditions: "單期、等權重資料。",
    assumptions: "若用於多期報酬，需注意算術平均不等於複利平均。",
    commonMistakes: ["把多期報酬的算術平均當成實際年化報酬。"],
    conceptId: "stat-02-01"
  },
  {
    id: "stat-formula-weighted-mean",
    name: "加權平均數",
    latex: "\\bar{x}_w=\\sum_{i=1}^{n}w_ix_i",
    variables: [
      { symbol: "w_i", meaning: "第 i 個觀察值的權重" },
      { symbol: "x_i", meaning: "第 i 個觀察值" }
    ],
    conditions: "權重通常加總為 1；投資組合報酬以市值權重計算。",
    assumptions: "權重固定或依再平衡規則調整。",
    commonMistakes: ["忘記權重加總必須為 1。"],
    conceptId: "stat-02-01"
  },
  {
    id: "stat-formula-geometric-mean",
    name: "幾何平均成長率",
    latex: "\\bar{g}=\\left(\\prod_{i=1}^{n}(1+g_i)\\right)^{1/n}-1",
    variables: [
      { symbol: "g_i", meaning: "第 i 期成長率" },
      { symbol: "n", meaning: "期數" }
    ],
    conditions: "各期成長率以複利串接；期初與期末值均為正。",
    assumptions: "報酬率以期間成長率表示，且不再投入其他現金流。",
    commonMistakes: ["直接算術平均各期報酬率，忽略複利效果。"],
    conceptId: "stat-02-02"
  },
  {
    id: "stat-formula-cagr",
    name: "CAGR",
    latex: "CAGR=\\left(\\frac{V_n}{V_0}\\right)^{1/n}-1",
    variables: [
      { symbol: "V_0", meaning: "期初值" },
      { symbol: "V_n", meaning: "期末值" },
      { symbol: "n", meaning: "年數" }
    ],
    conditions: "只使用期初與期末值，假設期間內沒有外部現金流。",
    assumptions: "若中間有股利、申購或贖回，需改用時間加權報酬率。",
    commonMistakes: ["把 CAGR 當成每一年實際報酬率。"],
    conceptId: "stat-02-02"
  },
  {
    id: "stat-formula-sample-variance",
    name: "樣本變異數",
    latex: "s^2=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}",
    variables: [
      { symbol: "x_i", meaning: "第 i 個樣本觀察值" },
      { symbol: "\\bar{x}", meaning: "樣本平均數" },
      { symbol: "n", meaning: "樣本數" }
    ],
    conditions: "樣本資料，且以樣本平均數取代母體平均數。",
    assumptions: "觀察值來自同一母體，抽樣方式可代表母體。",
    commonMistakes: ["分母誤用 n；樣本變異數應使用 n-1。"],
    conceptId: "stat-02-03"
  },
  {
    id: "stat-formula-sample-standard-deviation",
    name: "樣本標準差",
    latex: "s=\\sqrt{\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}}",
    variables: [
      { symbol: "s", meaning: "樣本標準差" },
      { symbol: "x_i", meaning: "第 i 個樣本觀察值" },
      { symbol: "\\bar{x}", meaning: "樣本平均數" }
    ],
    conditions: "樣本資料；單位與原資料相同。",
    assumptions: "與樣本變異數相同。",
    commonMistakes: ["把標準差與標準誤混為一談。"],
    conceptId: "stat-02-03"
  },
  {
    id: "stat-formula-cv",
    name: "變異係數",
    latex: "CV=\\frac{s}{\\bar{x}}",
    variables: [
      { symbol: "s", meaning: "樣本標準差" },
      { symbol: "\\bar{x}", meaning: "樣本平均數" }
    ],
    conditions: "平均數為正且不接近 0；適合比較不同尺度或不同平均水準的風險。",
    assumptions: "資料為比率尺度；平均數具經濟意義。",
    commonMistakes: ["在平均數接近 0 或為負時直接解釋 CV。"],
    conceptId: "stat-02-04"
  },
  {
    id: "stat-formula-z-score",
    name: "Z 分數",
    latex: "Z=\\frac{x-\\mu}{\\sigma}",
    variables: [
      { symbol: "x", meaning: "觀察值" },
      { symbol: "\\mu", meaning: "母體平均數" },
      { symbol: "\\sigma", meaning: "母體標準差" }
    ],
    conditions: "用於標準化；母體參數未知時以樣本平均數與標準差估計。",
    assumptions: "若要用常態表查機率，需假設變數近似常態。",
    commonMistakes: ["把 Z 值直接當成機率；Z 是距離平均數幾個標準差。"],
    conceptId: "stat-02-04"
  },
  {
    id: "stat-formula-sampling-standard-error",
    name: "樣本平均數的標準誤",
    latex: "SE(\\bar{X})=\\frac{\\sigma}{\\sqrt{n}}",
    variables: [
      { symbol: "\\sigma", meaning: "母體標準差" },
      { symbol: "n", meaning: "樣本數" }
    ],
    conditions: "樣本平均數的抽樣分配；母體標準差已知。",
    assumptions: "隨機抽樣、觀察值獨立；若母體有限且抽樣比例大，需有限母體修正。",
    commonMistakes: ["把標準差 \\(\\sigma\\) 直接當成標準誤。"],
    conceptId: "stat-05-01"
  },
  {
    id: "stat-formula-confidence-interval-mean",
    name: "母體平均數信賴區間（σ 已知）",
    latex: "\\bar{x}\\pm Z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
    variables: [
      { symbol: "\\bar{x}", meaning: "樣本平均數" },
      { symbol: "Z_{\\alpha/2}", meaning: "標準常態分配的雙尾臨界值" },
      { symbol: "\\sigma", meaning: "母體標準差" },
      { symbol: "n", meaning: "樣本數" }
    ],
    conditions: "母體標準差已知，或樣本夠大且可用常態近似。",
    assumptions: "隨機抽樣；若母體非常態但樣本大，CLT 提供近似。",
    commonMistakes: ["母體標準差未知、樣本小時仍使用 Z 區間。"],
    conceptId: "stat-06-01"
  },
  {
    id: "stat-formula-confidence-interval-mean-t",
    name: "母體平均數信賴區間（σ 未知）",
    latex: "\\bar{x}\\pm t_{\\alpha/2,n-1}\\frac{s}{\\sqrt{n}}",
    variables: [
      { symbol: "\\bar{x}", meaning: "樣本平均數" },
      { symbol: "t_{\\alpha/2,n-1}", meaning: "自由度 n-1 的 t 分配雙尾臨界值" },
      { symbol: "s", meaning: "樣本標準差" },
      { symbol: "n", meaning: "樣本數" }
    ],
    conditions: "母體標準差未知，且樣本較小或母體非常態。",
    assumptions: "隨機抽樣；母體近似常態時最穩健。",
    commonMistakes: ["自由度誤用 n 而不是 n-1。"],
    conceptId: "stat-06-01"
  },
  {
    id: "stat-formula-bayes",
    name: "貝氏定理",
    latex: "P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}",
    variables: [
      { symbol: "P(A)", meaning: "A 的先驗機率" },
      { symbol: "P(B\\mid A)", meaning: "在 A 下觀察到 B 的概似度" },
      { symbol: "P(B)", meaning: "B 的邊際機率" },
      { symbol: "P(A\\mid B)", meaning: "觀察到 B 後的後驗機率" }
    ],
    conditions: "\\(P(B)>0\\)；常用於由檢測結果或新資訊反推原因。",
    assumptions: "事件與條件機率定義清楚，且先驗機率有依據。",
    commonMistakes: ["把 \\(P(A\\mid B)\\) 與 \\(P(B\\mid A)\\) 顛倒。"],
    conceptId: "stat-03-03"
  },
  {
    id: "stat-formula-expected-value",
    name: "離散型期望值",
    latex: "E(X)=\\sum_{i}x_iP(X=x_i)",
    variables: [
      { symbol: "x_i", meaning: "隨機變數的可能值" },
      { symbol: "P(X=x_i)", meaning: "對應機率" }
    ],
    conditions: "離散型隨機變數，機率加總為 1。",
    assumptions: "可能值與機率已知或可估計。",
    commonMistakes: ["把期望值當成一次實驗必然出現的結果。"],
    conceptId: "stat-03-02"
  },
  {
    id: "stat-formula-variance-random-variable",
    name: "隨機變數變異數",
    latex: "\\operatorname{Var}(X)=E(X^2)-[E(X)]^2",
    variables: [
      { symbol: "E(X^2)", meaning: "X 平方的期望值" },
      { symbol: "E(X)", meaning: "X 的期望值" }
    ],
    conditions: "期望值與二階動差存在。",
    assumptions: "隨機變數的分配或機率已知。",
    commonMistakes: ["忘記減去期望值的平方。"],
    conceptId: "stat-03-02"
  },
  {
    id: "stat-formula-covariance",
    name: "共變異數",
    latex: "\\operatorname{Cov}(X,Y)=E[(X-\\mu_X)(Y-\\mu_Y)]",
    variables: [
      { symbol: "\\mu_X", meaning: "X 的期望值" },
      { symbol: "\\mu_Y", meaning: "Y 的期望值" }
    ],
    conditions: "兩個隨機變數的聯合分配存在。",
    assumptions: "樣本共變異數以 n-1 估計時，需假設樣本代表性。",
    commonMistakes: ["把共變異數大小直接當成相關強度；它受單位影響。"],
    conceptId: "stat-08-01"
  },
  {
    id: "stat-formula-correlation",
    name: "相關係數",
    latex: "\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y}",
    variables: [
      { symbol: "\\operatorname{Cov}(X,Y)", meaning: "X 與 Y 的共變異數" },
      { symbol: "\\sigma_X", meaning: "X 的標準差" },
      { symbol: "\\sigma_Y", meaning: "Y 的標準差" }
    ],
    conditions: "兩個變數的標準差均大於 0。",
    assumptions: "Pearson 相關係數衡量線性關係；非常態或非線性關係需謹慎。",
    commonMistakes: ["把相關為 0 解讀成兩變數獨立。"],
    conceptId: "stat-08-02"
  },
  {
    id: "stat-formula-portfolio-variance",
    name: "投資組合變異數",
    latex: "\\sigma_p^2=\\mathbf{w}^{T}\\Sigma\\mathbf{w}",
    variables: [
      { symbol: "\\mathbf{w}", meaning: "資產權重向量" },
      { symbol: "\\Sigma", meaning: "共變異數矩陣" }
    ],
    conditions: "權重加總為 1；線性報酬組合。",
    assumptions: "共變異數矩陣估計穩定；不考慮交易成本與稅。",
    commonMistakes: ["只加總個別變異數，忽略共變異數交叉項。"],
    conceptId: "stat-08-03"
  },
  {
    id: "stat-formula-beta",
    name: "Beta",
    latex: "\\beta_i=\\frac{\\operatorname{Cov}(R_i,R_M)}{\\operatorname{Var}(R_M)}",
    variables: [
      { symbol: "R_i", meaning: "資產 i 的報酬率" },
      { symbol: "R_M", meaning: "市場組合報酬率" }
    ],
    conditions: "市場組合報酬與資產報酬的共變異數、市場變異數存在。",
    assumptions: "以歷史資料估計時，市場組合與樣本期間選擇會影響 Beta。",
    commonMistakes: ["把 Beta 當成總風險；Beta 只衡量系統風險。"],
    conceptId: "stat-08-03"
  },
  {
    id: "stat-formula-capm",
    name: "CAPM",
    latex: "E(R_i)=R_f+\\beta_i[E(R_M)-R_f]",
    variables: [
      { symbol: "R_f", meaning: "無風險利率" },
      { symbol: "\\beta_i", meaning: "資產 i 的 Beta" },
      { symbol: "E(R_M)", meaning: "市場組合期望報酬" }
    ],
    conditions: "市場均衡、投資人同質預期、可分散風險不收費等 CAPM 假設。",
    assumptions: "市場組合可觀察、借貸無限制、無交易成本與稅。",
    commonMistakes: ["把 CAPM 的期望報酬當成保證報酬。"],
    conceptId: "stat-09-02"
  },
  {
    id: "stat-formula-ols-slope",
    name: "OLS 斜率",
    latex: "\\hat{\\beta}_1=\\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2}",
    variables: [
      { symbol: "x_i", meaning: "自變數觀察值" },
      { symbol: "y_i", meaning: "應變數觀察值" }
    ],
    conditions: "簡單線性迴歸，模型包含截距。",
    assumptions: "線性、誤差期望值為 0、自變數有變異。",
    commonMistakes: ["斜率與相關係數混用；斜率有單位，相關係數沒有。"],
    conceptId: "stat-09-01"
  },
  {
    id: "stat-formula-r-squared",
    name: "R 平方",
    latex: "R^2=1-\\frac{SSE}{SST}",
    variables: [
      { symbol: "SSE", meaning: "殘差平方和" },
      { symbol: "SST", meaning: "總平方和" }
    ],
    conditions: "含截距的線性迴歸。",
    assumptions: "R 平方只衡量線性配適，不代表因果。",
    commonMistakes: ["用 R 平方高低直接判斷模型好壞。"],
    conceptId: "stat-09-01"
  },
  {
    id: "stat-formula-adjusted-r-squared",
    name: "調整後 R 平方",
    latex: "\\bar{R}^2=1-(1-R^2)\\frac{n-1}{n-k-1}",
    variables: [
      { symbol: "R^2", meaning: "未調整 R 平方" },
      { symbol: "n", meaning: "樣本數" },
      { symbol: "k", meaning: "自變數個數" }
    ],
    conditions: "多元迴歸模型比較。",
    assumptions: "增加自變數會受到懲罰，適合比較不同變數數量的模型。",
    commonMistakes: ["用調整後 R 平方當成樣本外預測力的保證。"],
    conceptId: "stat-10-01"
  },
  {
    id: "stat-formula-var-normal",
    name: "參數法 VaR（常態假設）",
    latex: "VaR_{\\alpha}=V_0\\left(Z_{\\alpha}\\sigma-\\mu\\right)",
    variables: [
      { symbol: "V_0", meaning: "初始投資組合價值" },
      { symbol: "Z_{\\alpha}", meaning: "對應損失信賴水準的標準常態分位數（取絕對值）" },
      { symbol: "\\sigma", meaning: "報酬率標準差" },
      { symbol: "\\mu", meaning: "報酬率平均數" }
    ],
    conditions: "報酬率近似常態、持有期間固定、損失方向已定義。",
    assumptions: "常態分配、波動度穩定、線性曝險；厚尾時會低估風險。",
    commonMistakes: ["未定義損失方向與正負號；把 VaR 當成最大可能損失。"],
    conceptId: "stat-12-01"
  },
  {
    id: "stat-formula-expected-shortfall",
    name: "Expected Shortfall",
    latex: "ES_{\\alpha}=E[L\\mid L>VaR_{\\alpha}]",
    variables: [
      { symbol: "L", meaning: "損失" },
      { symbol: "VaR_{\\alpha}", meaning: "對應信賴水準的 VaR 門檻" }
    ],
    conditions: "損失分配與 VaR 門檻已定義。",
    assumptions: "尾端分配可估計；歷史模擬或模型模擬需有足夠極端樣本。",
    commonMistakes: ["把 ES 當成 VaR 加上固定緩衝；ES 是條件期望損失。"],
    conceptId: "stat-12-01"
  },
  {
    id: "stat-formula-sharpe",
    name: "Sharpe Ratio",
    latex: "S_p=\\frac{E(R_p)-R_f}{\\sigma_p}",
    variables: [
      { symbol: "E(R_p)", meaning: "投資組合期望報酬" },
      { symbol: "R_f", meaning: "無風險利率" },
      { symbol: "\\sigma_p", meaning: "投資組合報酬標準差" }
    ],
    conditions: "以總風險衡量績效；適用於可完全分散的投資組合比較。",
    assumptions: "報酬與風險在樣本期間穩定；無風險利率與報酬期間一致。",
    commonMistakes: ["用 Beta 當分母；Sharpe 的分母是標準差。"],
    conceptId: "stat-12-02"
  },
  {
    id: "stat-formula-treynor",
    name: "Treynor Ratio",
    latex: "T_p=\\frac{E(R_p)-R_f}{\\beta_p}",
    variables: [
      { symbol: "E(R_p)", meaning: "投資組合期望報酬" },
      { symbol: "R_f", meaning: "無風險利率" },
      { symbol: "\\beta_p", meaning: "投資組合 Beta" }
    ],
    conditions: "以系統風險衡量績效；適用於已充分分散的投資組合。",
    assumptions: "Beta 能代表系統風險，且模型期間一致。",
    commonMistakes: ["用標準差當分母；Treynor 的分母是 Beta。"],
    conceptId: "stat-12-02"
  },
  {
    id: "stat-formula-jensen-alpha",
    name: "Jensen Alpha",
    latex: "\\alpha_p=E(R_p)-[R_f+\\beta_p(E(R_M)-R_f)]",
    variables: [
      { symbol: "E(R_p)", meaning: "投資組合期望報酬" },
      { symbol: "R_f", meaning: "無風險利率" },
      { symbol: "\\beta_p", meaning: "投資組合 Beta" },
      { symbol: "E(R_M)", meaning: "市場期望報酬" }
    ],
    conditions: "以 CAPM 為基準，衡量扣除市場風險後的平均超額報酬。",
    assumptions: "CAPM 是正確的基準模型；Beta 估計穩定。",
    commonMistakes: ["把 Alpha 當成絕對報酬；Alpha 是相對於 CAPM 的超額報酬。"],
    conceptId: "stat-12-02"
  }
];

window.STATISTICS_CONCEPTS = [
  {
    id: "stat-01-01",
    chapterId: "statistics-01",
    sectionIndex: 1,
    title: "母體、樣本、參數與統計量",
    shortDefinition: "母體是全體，樣本是觀察到的部分；參數是母體特徵，統計量由樣本計算。",
    formulaIds: [],
    relatedConceptIds: ["stat-01-02", "stat-05-01"],
    applications: [
      { subject: "investment", topic: "market-return-estimation", description: "用樣本報酬估計市場母體報酬與風險。" },
      { subject: "macro", topic: "survey-inference", description: "用民調樣本推論母體支持度。" }
    ],
    tags: ["population", "sample", "parameter", "statistic"]
  },
  {
    id: "stat-01-02",
    chapterId: "statistics-01",
    sectionIndex: 1,
    title: "資料尺度與時間結構",
    shortDefinition: "名目、順序、區間、比率尺度決定可用的計算；橫斷面、時間序列與 Panel 決定變異來源。",
    formulaIds: [],
    relatedConceptIds: ["stat-01-01", "stat-11-01"],
    applications: [
      { subject: "investment", topic: "cross-sectional-analysis", description: "比較同期間不同公司的財務比率。" },
      { subject: "macro", topic: "time-series", description: "分析 GDP、CPI 與利率的時間變化。" }
    ],
    tags: ["data-types", "scales", "panel", "time-series"]
  },
  {
    id: "stat-02-01",
    chapterId: "statistics-02",
    sectionIndex: 1,
    title: "算術平均與加權平均",
    shortDefinition: "算術平均適用單期等權重資料；加權平均用權重組合多個報酬。",
    formulaIds: ["stat-formula-arithmetic-mean", "stat-formula-weighted-mean"],
    relatedConceptIds: ["stat-02-02", "stat-08-03"],
    applications: [
      { subject: "investment", topic: "portfolio-return", description: "以市值權重計算投資組合報酬。" }
    ],
    tags: ["mean", "weighted-mean", "return"]
  },
  {
    id: "stat-02-02",
    chapterId: "statistics-02",
    sectionIndex: 1,
    title: "幾何平均與 CAGR",
    shortDefinition: "多期複利成長用幾何平均；CAGR 由期初與期末值計算年化成長。",
    formulaIds: ["stat-formula-geometric-mean", "stat-formula-cagr"],
    relatedConceptIds: ["stat-02-01"],
    applications: [
      { subject: "investment", topic: "multi-period-return", description: "計算基金或股價的複利年化報酬。" },
      { subject: "macro", topic: "growth-rate", description: "計算 GDP 或經濟指標的長期成長率。" }
    ],
    tags: ["geometric-mean", "cagr", "compounding"]
  },
  {
    id: "stat-02-03",
    chapterId: "statistics-02",
    sectionIndex: 1,
    title: "樣本變異數與標準差",
    shortDefinition: "變異數衡量離均差平方的平均；樣本變異數分母為 n-1，標準差是它的平方根。",
    formulaIds: ["stat-formula-sample-variance", "stat-formula-sample-standard-deviation"],
    relatedConceptIds: ["stat-02-04", "stat-05-01", "stat-12-01"],
    applications: [
      { subject: "investment", topic: "risk", description: "以標準差衡量資產或投資組合波動度。" },
      { subject: "futures-risk", topic: "var", description: "VaR 的參數法以標準差估計風險。" }
    ],
    tags: ["variance", "standard-deviation", "n-1", "risk"]
  },
  {
    id: "stat-02-04",
    chapterId: "statistics-02",
    sectionIndex: 1,
    title: "變異係數與 Z 分數",
    shortDefinition: "CV 衡量每單位平均報酬的風險；Z 分數衡量觀察值距離平均數幾個標準差。",
    formulaIds: ["stat-formula-cv", "stat-formula-z-score"],
    relatedConceptIds: ["stat-02-03", "stat-04-01"],
    applications: [
      { subject: "investment", topic: "performance-comparison", description: "比較不同平均報酬資產的相對風險。" },
      { subject: "futures-risk", topic: "var", description: "用 Z 值把信賴水準轉成標準差倍數。" }
    ],
    tags: ["cv", "z-score", "standardization"]
  },
  {
    id: "stat-03-01",
    chapterId: "statistics-03",
    sectionIndex: 1,
    title: "機率、條件機率與獨立性",
    shortDefinition: "條件機率描述已知事件下的機率；獨立與互斥是不同概念。",
    formulaIds: ["stat-formula-bayes"],
    relatedConceptIds: ["stat-03-02", "stat-03-03"],
    applications: [
      { subject: "futures-risk", topic: "credit-risk", description: "以條件違約機率與情境機率計算期望損失。" }
    ],
    tags: ["probability", "conditional-probability", "independence"]
  },
  {
    id: "stat-03-02",
    chapterId: "statistics-03",
    sectionIndex: 1,
    title: "期望值與變異數",
    shortDefinition: "期望值是長期平均；變異數是離均差平方的期望值。",
    formulaIds: ["stat-formula-expected-value", "stat-formula-variance-random-variable"],
    relatedConceptIds: ["stat-03-01", "stat-08-01"],
    applications: [
      { subject: "investment", topic: "expected-return", description: "以情境機率計算期望報酬。" }
    ],
    tags: ["expected-value", "variance", "random-variable"]
  },
  {
    id: "stat-03-03",
    chapterId: "statistics-03",
    sectionIndex: 1,
    title: "貝氏定理",
    shortDefinition: "用新證據把先驗機率更新為後驗機率。",
    formulaIds: ["stat-formula-bayes"],
    relatedConceptIds: ["stat-03-01"],
    applications: [
      { subject: "futures-risk", topic: "credit-risk", description: "由檢測結果回推違約機率。" }
    ],
    tags: ["bayes", "posterior", "prior"]
  },
  {
    id: "stat-04-01",
    chapterId: "statistics-04",
    sectionIndex: 1,
    title: "常態分配與 Z 值",
    shortDefinition: "常態分配由平均數與標準差決定；Z 值把觀察值標準化。",
    formulaIds: ["stat-formula-z-score"],
    relatedConceptIds: ["stat-02-04", "stat-04-02", "stat-12-01"],
    applications: [
      { subject: "investment", topic: "var", description: "常態假設下的 VaR 與報酬機率。" },
      { subject: "futures-risk", topic: "risk-measurement", description: "以 Z 值轉換信賴水準。" }
    ],
    tags: ["normal", "z-score", "68-95-99.7"]
  },
  {
    id: "stat-04-02",
    chapterId: "statistics-04",
    sectionIndex: 1,
    title: "常見機率分配",
    shortDefinition: "二項、Poisson、均勻、t、卡方、F 各有適用條件；t、卡方、F 常用於推論。",
    formulaIds: [],
    relatedConceptIds: ["stat-04-01", "stat-07-01"],
    applications: [
      { subject: "futures-risk", topic: "fat-tails", description: "厚尾分配與 VaR 低估風險。" }
    ],
    tags: ["binomial", "poisson", "t-distribution", "chi-square", "f-distribution"]
  },
  {
    id: "stat-05-01",
    chapterId: "statistics-05",
    sectionIndex: 1,
    title: "抽樣分配與標準誤",
    shortDefinition: "統計量在不同樣本間的分配；標準誤是統計量的抽樣標準差。",
    formulaIds: ["stat-formula-sampling-standard-error"],
    relatedConceptIds: ["stat-02-03", "stat-05-02", "stat-06-01"],
    applications: [
      { subject: "macro", topic: "survey", description: "民調抽樣誤差與樣本數。" },
      { subject: "investment", topic: "estimation", description: "估計平均報酬與風險的精度。" }
    ],
    tags: ["sampling-distribution", "standard-error", "clt"]
  },
  {
    id: "stat-05-02",
    chapterId: "statistics-05",
    sectionIndex: 1,
    title: "中央極限定理",
    shortDefinition: "樣本數夠大時，樣本平均數的抽樣分配近似常態。",
    formulaIds: ["stat-formula-sampling-standard-error"],
    relatedConceptIds: ["stat-05-01", "stat-06-01", "stat-07-01"],
    applications: [
      { subject: "futures-risk", topic: "var", description: "以常態近似計算信賴區間與 VaR。" }
    ],
    tags: ["clt", "normal-approximation", "large-sample"]
  },
  {
    id: "stat-06-01",
    chapterId: "statistics-06",
    sectionIndex: 1,
    title: "信賴區間與誤差範圍",
    shortDefinition: "用樣本建構參數的可能範圍；信賴水準與樣本數決定區間寬度。",
    formulaIds: ["stat-formula-confidence-interval-mean", "stat-formula-confidence-interval-mean-t"],
    relatedConceptIds: ["stat-05-01", "stat-07-01"],
    applications: [
      { subject: "macro", topic: "poll", description: "民調支持度的信賴區間與抽樣誤差。" },
      { subject: "investment", topic: "performance", description: "基金平均報酬的估計區間。" }
    ],
    tags: ["confidence-interval", "margin-of-error", "t-interval"]
  },
  {
    id: "stat-07-01",
    chapterId: "statistics-07",
    sectionIndex: 1,
    title: "假設檢定與 p 值",
    shortDefinition: "用樣本檢定對母體參數的假設；p 值是在 H0 下看到極端結果的機率。",
    formulaIds: ["stat-formula-z-score"],
    relatedConceptIds: ["stat-06-01", "stat-07-02"],
    applications: [
      { subject: "investment", topic: "performance-significance", description: "檢定基金 Alpha 或迴歸係數是否顯著。" },
      { subject: "macro", topic: "policy-effect", description: "檢定政策前後平均數是否改變。" }
    ],
    tags: ["hypothesis-testing", "p-value", "significance"]
  },
  {
    id: "stat-07-02",
    chapterId: "statistics-07",
    sectionIndex: 1,
    title: "型一錯誤、型二錯誤與檢定力",
    shortDefinition: "型一是誤拒真 H0；型二是漏拒假 H0；檢定力是正確拒絕的機率。",
    formulaIds: [],
    relatedConceptIds: ["stat-07-01"],
    applications: [
      { subject: "investment", topic: "strategy-testing", description: "評估策略檢定的樣本數與檢定力。" }
    ],
    tags: ["type-i-error", "type-ii-error", "power"]
  },
  {
    id: "stat-08-01",
    chapterId: "statistics-08",
    sectionIndex: 1,
    title: "共變異數",
    shortDefinition: "衡量兩個變數共同變動的方向與程度。",
    formulaIds: ["stat-formula-covariance"],
    relatedConceptIds: ["stat-08-02", "stat-08-03"],
    applications: [
      { subject: "investment", topic: "portfolio-risk", description: "計算兩資產組合的交叉項。" },
      { subject: "macro", topic: "co-movement", description: "觀察 GDP 與利率等變數的共同變動。" }
    ],
    tags: ["covariance", "co-movement", "portfolio-risk"]
  },
  {
    id: "stat-08-02",
    chapterId: "statistics-08",
    sectionIndex: 1,
    title: "相關係數",
    shortDefinition: "標準化後的共變異數，介於 -1 與 1，衡量線性相關。",
    formulaIds: ["stat-formula-correlation"],
    relatedConceptIds: ["stat-08-01", "stat-08-03"],
    applications: [
      { subject: "investment", topic: "diversification", description: "相關係數越低，分散效果越強。" }
    ],
    tags: ["correlation", "diversification", "pearson"]
  },
  {
    id: "stat-08-03",
    chapterId: "statistics-08",
    sectionIndex: 1,
    title: "投資組合變異數與 Beta",
    shortDefinition: "組合風險由權重、變異數與共變異數矩陣決定；Beta 是系統風險敏感度。",
    formulaIds: ["stat-formula-portfolio-variance", "stat-formula-beta", "stat-formula-capm"],
    relatedConceptIds: ["stat-08-01", "stat-08-02", "stat-09-02"],
    applications: [
      { subject: "investment", topic: "portfolio-theory", description: "效率前緣、分散效果與 CAPM。" },
      { subject: "futures-risk", topic: "portfolio-var", description: "多資產 VaR 與風險分解。" }
    ],
    tags: ["portfolio-variance", "beta", "capm", "systematic-risk"]
  },
  {
    id: "stat-09-01",
    chapterId: "statistics-09",
    sectionIndex: 1,
    title: "OLS、殘差與 R 平方",
    shortDefinition: "OLS 最小化殘差平方和；R 平方衡量線性配適比例。",
    formulaIds: ["stat-formula-ols-slope", "stat-formula-r-squared"],
    relatedConceptIds: ["stat-09-02", "stat-10-01"],
    applications: [
      { subject: "investment", topic: "market-model", description: "估計 Beta、Alpha 與報酬關係。" },
      { subject: "macro", topic: "regression", description: "估計總體變數之間的關係。" }
    ],
    tags: ["ols", "residual", "r-squared", "regression"]
  },
  {
    id: "stat-09-02",
    chapterId: "statistics-09",
    sectionIndex: 1,
    title: "Beta、Alpha 與市場模型",
    shortDefinition: "Beta 是市場模型斜率，Alpha 是截距；CAPM 用 Beta 決定要求報酬。",
    formulaIds: ["stat-formula-beta", "stat-formula-capm", "stat-formula-jensen-alpha"],
    relatedConceptIds: ["stat-08-03", "stat-09-01", "stat-12-02"],
    applications: [
      { subject: "investment", topic: "capm", description: "估計系統風險、要求報酬與 Jensen Alpha。" }
    ],
    tags: ["beta", "alpha", "capm", "market-model"]
  },
  {
    id: "stat-10-01",
    chapterId: "statistics-10",
    sectionIndex: 1,
    title: "多元迴歸與共線性",
    shortDefinition: "多元迴歸同時控制多個變數；共線性會使係數標準誤變大。",
    formulaIds: ["stat-formula-adjusted-r-squared"],
    relatedConceptIds: ["stat-09-01", "stat-10-02"],
    applications: [
      { subject: "investment", topic: "multi-factor", description: "Fama-French、Barra 等多因子模型。" },
      { subject: "macro", topic: "determinants", description: "GDP 成長與利率、通膨、失業率的關係。" }
    ],
    tags: ["multiple-regression", "multicollinearity", "dummy-variable"]
  },
  {
    id: "stat-10-02",
    chapterId: "statistics-10",
    sectionIndex: 1,
    title: "迴歸診斷",
    shortDefinition: "檢查殘差、異質變異、自我相關、離群值與模型設定。",
    formulaIds: [],
    relatedConceptIds: ["stat-10-01", "stat-11-01"],
    applications: [
      { subject: "futures-risk", topic: "model-validation", description: "檢查風險模型與迴歸模型是否可靠。" }
    ],
    tags: ["diagnostics", "heteroskedasticity", "autocorrelation"]
  },
  {
    id: "stat-11-01",
    chapterId: "statistics-11",
    sectionIndex: 1,
    title: "時間序列、平穩性與 ARIMA",
    shortDefinition: "時間序列的觀察值常相關；平穩性是 ARMA 建模的前提。",
    formulaIds: [],
    relatedConceptIds: ["stat-10-02", "stat-11-01"],
    applications: [
      { subject: "macro", topic: "time-series", description: "GDP、CPI、利率與匯率的時間序列分析。" },
      { subject: "investment", topic: "return-forecasting", description: "股價報酬與波動度的時間序列特徵。" }
    ],
    tags: ["time-series", "stationarity", "arima", "unit-root"]
  },
  {
    id: "stat-12-01",
    chapterId: "statistics-12",
    sectionIndex: 1,
    title: "VaR、ES 與尾端風險",
    shortDefinition: "VaR 是損失分位數；ES 是超過 VaR 的平均損失。",
    formulaIds: ["stat-formula-var-normal", "stat-formula-expected-shortfall"],
    relatedConceptIds: ["stat-02-03", "stat-04-01", "stat-08-03"],
    applications: [
      { subject: "futures-risk", topic: "var", description: "參數法、歷史模擬與蒙地卡羅 VaR。" },
      { subject: "investment", topic: "tail-risk", description: "厚尾與極端損失評估。" }
    ],
    tags: ["var", "expected-shortfall", "tail-risk", "fat-tails"]
  },
  {
    id: "stat-12-02",
    chapterId: "statistics-12",
    sectionIndex: 1,
    title: "Sharpe、Treynor 與 Jensen Alpha",
    shortDefinition: "Sharpe 用總風險、Treynor 用 Beta、Jensen Alpha 用 CAPM 截距衡量績效。",
    formulaIds: ["stat-formula-sharpe", "stat-formula-treynor", "stat-formula-jensen-alpha"],
    relatedConceptIds: ["stat-09-02", "stat-12-01"],
    applications: [
      { subject: "investment", topic: "performance-evaluation", description: "基金績效評估與風險調整報酬。" }
    ],
    tags: ["sharpe", "treynor", "jensen-alpha", "performance"]
  },
  {
    id: "stat-12-03",
    chapterId: "statistics-12",
    sectionIndex: 1,
    title: "蒙地卡羅與 Bootstrap",
    shortDefinition: "蒙地卡羅依模型產生情境；Bootstrap 從樣本重抽樣估計抽樣分配。",
    formulaIds: [],
    relatedConceptIds: ["stat-12-01", "stat-05-01"],
    applications: [
      { subject: "futures-risk", topic: "simulation", description: "VaR、選擇權價格與壓力測試。" }
    ],
    tags: ["monte-carlo", "bootstrap", "simulation"]
  }
];

window.FORMULA_TEX = window.FORMULA_TEX || {};
Object.assign(window.FORMULA_TEX, {
  "statistics-02::第1節 集中趨勢、離散程度與標準化": {
    tex: "s=\\sqrt{\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}}",
    note: "樣本標準差；分母使用 n-1，單位與原資料相同。"
  },
  "statistics-03::第1節 機率、條件機率與期望值": {
    tex: "P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}",
    note: "貝氏定理；P(A) 為先驗機率，P(A|B) 為後驗機率。"
  },
  "statistics-04::第1節 常態分配、Z 值與常見分配": {
    tex: "Z=\\frac{X-\\mu}{\\sigma}",
    note: "標準化；若 X 為常態，Z 為標準常態。"
  },
  "statistics-05::第1節 抽樣分配、CLT 與標準誤": {
    tex: "SE(\\bar{X})=\\frac{\\sigma}{\\sqrt{n}}",
    note: "樣本平均數的標準誤；σ 未知時以 s 估計。"
  },
  "statistics-06::第1節 點估計、信賴區間與誤差範圍": {
    tex: "\\bar{x}\\pm Z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
    note: "母體平均數的 Z 區間；σ 未知且樣本小時改用 t 區間。"
  },
  "statistics-07::第1節 假設檢定、p 值與檢定力": {
    tex: "Z=\\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}",
    note: "母體平均數的 Z 檢定統計量；需符合抽樣與分配假設。"
  },
  "statistics-08::第1節 共變異數、相關係數與投資組合風險": {
    tex: "\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y}",
    note: "相關係數；介於 -1 與 1，衡量線性相關。"
  },
  "statistics-09::第1節 OLS、Beta 與 Alpha": {
    tex: "Y_i=\\beta_0+\\beta_1X_i+\\epsilon_i",
    note: "簡單線性迴歸；斜率可解釋為 X 增加一單位時 Y 的平均變動。"
  },
  "statistics-10::第1節 多元迴歸、共線性與診斷": {
    tex: "Y=\\beta_0+\\beta_1X_1+\\cdots+\\beta_kX_k+\\epsilon",
    note: "多元線性迴歸；係數為控制其他變數後的偏效果。"
  },
  "statistics-11::第1節 平穩性、AR／MA 與單根": {
    tex: "Y_t=c+\\phi_1Y_{t-1}+\\epsilon_t",
    note: "AR(1) 模型；平穩性要求 |φ₁| < 1。"
  },
  "statistics-12::第1節 VaR、ES、投資組合風險與績效指標": {
    tex: "VaR_{\\alpha}=V_0\\left(Z_{\\alpha}\\sigma-\\mu\\right)",
    note: "常態假設下的參數法 VaR；須先定義損失方向與信賴水準。"
  }
});
