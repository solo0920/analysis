/* 統計學 — 公式與概念知識庫
   12 章、45 個學習重點；公式 ID 以語意命名，章節頁公式由 FORMULA_TEX 統一渲染；
   STATISTICS_CONCEPTS 提供 tooltip、反向索引與跨學科應用。 */

window.STATISTICS_FORMULAS = [
  {
    "id": "stat-formula-population-mean",
    "name": "母體平均數",
    "latex": "\\mu=\\frac{1}{N}\\sum_{i=1}^{N}X_i",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "母體平均數"
      },
      {
        "symbol": "N",
        "meaning": "母體大小"
      },
      {
        "symbol": "X_i",
        "meaning": "母體第 i 個觀察值"
      }
    ],
    "conditions": "母體所有成員皆已知時使用。",
    "assumptions": "資料為量化變數，且母體範圍明確。",
    "commonMistakes": [
      "把樣本平均數誤寫成母體平均數。"
    ],
    "conceptId": "stat-01-01"
  },
  {
    "id": "stat-formula-finite-population-se",
    "name": "有限母體修正標準誤",
    "latex": "\\mathrm{SE}(\\bar{X})=\\frac{s}{\\sqrt{n}}\\sqrt{\\frac{N-n}{N-1}}",
    "variables": [
      {
        "symbol": "s",
        "meaning": "樣本標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "N",
        "meaning": "母體大小"
      }
    ],
    "conditions": "無放回抽樣且抽樣比例 n/N 不可忽略時使用。",
    "assumptions": "母體為有限且抽樣不獨立。",
    "commonMistakes": [
      "抽樣比例很小時仍硬套修正因子；此時修正因子接近 1。"
    ],
    "conceptId": "stat-07-01"
  },
  {
    "id": "stat-formula-arithmetic-mean",
    "name": "算術平均數",
    "latex": "\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "第 i 個觀察值"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "單期、等權重資料。",
    "assumptions": "若用於多期報酬，需注意算術平均不等於複利平均。",
    "commonMistakes": [
      "把多期報酬的算術平均當成實際年化報酬。"
    ],
    "conceptId": "stat-02-01"
  },
  {
    "id": "stat-formula-weighted-mean",
    "name": "加權平均數",
    "latex": "\\bar{x}_w=\\sum_{i=1}^{n}w_ix_i",
    "variables": [
      {
        "symbol": "w_i",
        "meaning": "第 i 個觀察值的權重"
      },
      {
        "symbol": "x_i",
        "meaning": "第 i 個觀察值"
      }
    ],
    "conditions": "權重通常加總為 1；投資組合報酬以市值權重計算。",
    "assumptions": "權重固定或依再平衡規則調整。",
    "commonMistakes": [
      "忘記權重加總必須為 1。"
    ],
    "conceptId": "stat-02-01"
  },
  {
    "id": "stat-formula-median",
    "name": "中位數",
    "latex": "\\mathrm{Median}(X)=\\begin{cases}x_{(m+1)}, & n=2m+1\\\\ \\frac{x_{(m)}+x_{(m+1)}}{2}, & n=2m\\end{cases}",
    "variables": [
      {
        "symbol": "x_{(k)}",
        "meaning": "排序後第 k 個觀察值"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "對極端值穩健，適合偏態資料。",
    "assumptions": "資料至少為順序尺度。",
    "commonMistakes": [
      "未先排序就直接取中間位置。"
    ],
    "conceptId": "stat-02-01"
  },
  {
    "id": "stat-formula-sample-variance",
    "name": "樣本變異數",
    "latex": "s^2=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "第 i 個樣本觀察值"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "樣本資料，且以樣本平均數取代母體平均數。",
    "assumptions": "觀察值來自同一母體，抽樣方式可代表母體。",
    "commonMistakes": [
      "分母誤用 n；樣本變異數應使用 n-1。"
    ],
    "conceptId": "stat-02-02"
  },
  {
    "id": "stat-formula-sample-standard-deviation",
    "name": "樣本標準差",
    "latex": "s=\\sqrt{\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}}",
    "variables": [
      {
        "symbol": "s",
        "meaning": "樣本標準差"
      },
      {
        "symbol": "x_i",
        "meaning": "第 i 個樣本觀察值"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      }
    ],
    "conditions": "樣本資料；單位與原資料相同。",
    "assumptions": "與樣本變異數相同。",
    "commonMistakes": [
      "把標準差與標準誤混為一談。"
    ],
    "conceptId": "stat-02-02"
  },
  {
    "id": "stat-formula-cv",
    "name": "變異係數",
    "latex": "CV=\\frac{s}{\\bar{x}}",
    "variables": [
      {
        "symbol": "s",
        "meaning": "樣本標準差"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      }
    ],
    "conditions": "平均數為正且不接近 0；適合比較不同尺度或不同平均水準的風險。",
    "assumptions": "資料為比率尺度；平均數具經濟意義。",
    "commonMistakes": [
      "在平均數接近 0 或為負時直接解釋 CV。"
    ],
    "conceptId": "stat-02-02"
  },
  {
    "id": "stat-formula-simple-return",
    "name": "簡單報酬率",
    "latex": "r_t=\\frac{P_t-P_{t-1}}{P_{t-1}}",
    "variables": [
      {
        "symbol": "P_t",
        "meaning": "第 t 期價格"
      },
      {
        "symbol": "P_{t-1}",
        "meaning": "第 t-1 期價格"
      }
    ],
    "conditions": "单期報酬；多期須以複利串接。",
    "assumptions": "期間內沒有股利或現金流，或已調整。",
    "commonMistakes": [
      "把單期報酬直接相加當成多期報酬。"
    ],
    "conceptId": "stat-02-03"
  },
  {
    "id": "stat-formula-log-return",
    "name": "對數報酬率",
    "latex": "R_t=\\ln\\left(\\frac{P_t}{P_{t-1}}\\right)=\\ln(1+r_t)",
    "variables": [
      {
        "symbol": "P_t",
        "meaning": "第 t 期價格"
      },
      {
        "symbol": "r_t",
        "meaning": "簡單報酬率"
      }
    ],
    "conditions": "多期報酬可直接相加；報酬率很小時近似簡單報酬。",
    "assumptions": "價格為正。",
    "commonMistakes": [
      "把對數報酬當成簡單報酬直接加總現金流。"
    ],
    "conceptId": "stat-02-03"
  },
  {
    "id": "stat-formula-geometric-mean",
    "name": "幾何平均成長率",
    "latex": "\\bar{g}=\\left(\\prod_{i=1}^{n}(1+g_i)\\right)^{1/n}-1",
    "variables": [
      {
        "symbol": "g_i",
        "meaning": "第 i 期成長率"
      },
      {
        "symbol": "n",
        "meaning": "期數"
      }
    ],
    "conditions": "各期成長率以複利串接；期初與期末值均為正。",
    "assumptions": "報酬率以期間成長率表示，且不再投入其他現金流。",
    "commonMistakes": [
      "直接算術平均各期報酬率，忽略複利效果。"
    ],
    "conceptId": "stat-02-03"
  },
  {
    "id": "stat-formula-cagr",
    "name": "CAGR",
    "latex": "CAGR=\\left(\\frac{V_n}{V_0}\\right)^{1/n}-1",
    "variables": [
      {
        "symbol": "V_0",
        "meaning": "期初值"
      },
      {
        "symbol": "V_n",
        "meaning": "期末值"
      },
      {
        "symbol": "n",
        "meaning": "年數"
      }
    ],
    "conditions": "只使用期初與期末值，假設期間內沒有外部現金流。",
    "assumptions": "若中間有股利、申購或贖回，需改用時間加權報酬率。",
    "commonMistakes": [
      "把 CAGR 當成每一年實際報酬率。"
    ],
    "conceptId": "stat-02-03"
  },
  {
    "id": "stat-formula-skewness",
    "name": "偏態係數",
    "latex": "S=\\frac{E[(X-\\mu)^3]}{\\sigma^3}",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "標準差"
      },
      {
        "symbol": "E[\\cdot]",
        "meaning": "期望值"
      }
    ],
    "conditions": "衡量分配左右不對稱；樣本估計可用動差法。",
    "assumptions": "至少需要三階動差。",
    "commonMistakes": [
      "把偏態方向與平均數高低混為一談。"
    ],
    "conceptId": "stat-02-03"
  },
  {
    "id": "stat-formula-kurtosis",
    "name": "超額峰態",
    "latex": "K=\\frac{E[(X-\\mu)^4]}{\\sigma^4}-3",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "標準差"
      }
    ],
    "conditions": "常態分配的超額峰態為 0；大於 0 表示尾部較厚。",
    "assumptions": "至少需要四階動差。",
    "commonMistakes": [
      "把峰態當成波動度；峰態描述尾部形狀，不是變異數。"
    ],
    "conceptId": "stat-02-03"
  },
  {
    "id": "stat-formula-z-score",
    "name": "Z 分數",
    "latex": "Z=\\frac{x-\\mu}{\\sigma}",
    "variables": [
      {
        "symbol": "x",
        "meaning": "觀察值"
      },
      {
        "symbol": "\\mu",
        "meaning": "母體平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "母體標準差"
      }
    ],
    "conditions": "用於標準化；母體參數未知時以樣本平均數與標準差估計。",
    "assumptions": "若要用常態表查機率，需假設變數近似常態。",
    "commonMistakes": [
      "把 Z 值直接當成機率；Z 是距離平均數幾個標準差。"
    ],
    "conceptId": "stat-06-02"
  },
  {
    "id": "stat-formula-laspeyres",
    "name": "Laspeyres 物價指數",
    "latex": "L_t=\\frac{\\sum_i P_{t,i}Q_{0,i}}{\\sum_i P_{0,i}Q_{0,i}}\\times100",
    "variables": [
      {
        "symbol": "P_{t,i}",
        "meaning": "第 t 期第 i 項價格"
      },
      {
        "symbol": "Q_{0,i}",
        "meaning": "基期第 i 項數量"
      }
    ],
    "conditions": "固定籃指數，以基期數量為權重。",
    "assumptions": "消費組合不隨相對價格改變。",
    "commonMistakes": [
      "把 Laspeyres 與 Paasche 的權重期間顛倒。"
    ],
    "conceptId": "stat-03-01"
  },
  {
    "id": "stat-formula-paasche",
    "name": "Paasche 物價指數",
    "latex": "P_t=\\frac{\\sum_i P_{t,i}Q_{t,i}}{\\sum_i P_{0,i}Q_{t,i}}\\times100",
    "variables": [
      {
        "symbol": "P_{t,i}",
        "meaning": "第 t 期第 i 項價格"
      },
      {
        "symbol": "Q_{t,i}",
        "meaning": "第 t 期第 i 項數量"
      }
    ],
    "conditions": "以當期數量為權重，允許消費組合改變。",
    "assumptions": "當期數量可觀察且具代表性。",
    "commonMistakes": [
      "忽略 Paasche 權重每期變動，跨期比較較不方便。"
    ],
    "conceptId": "stat-03-01"
  },
  {
    "id": "stat-formula-gdp-deflator",
    "name": "GDP 平減指數",
    "latex": "\\mathrm{Deflator}_t=\\frac{\\mathrm{Nominal\\ GDP}_t}{\\mathrm{Real\\ GDP}_t}\\times100",
    "variables": [
      {
        "symbol": "\\mathrm{Nominal\\ GDP}_t",
        "meaning": "名目 GDP"
      },
      {
        "symbol": "\\mathrm{Real\\ GDP}_t",
        "meaning": "實質 GDP"
      }
    ],
    "conditions": "涵蓋國內生產的全部商品與服務。",
    "assumptions": "名目與實質 GDP 採同一基期。",
    "commonMistakes": [
      "把 GDP 平減指數與 CPI 混用；兩者籃子不同。"
    ],
    "conceptId": "stat-03-02"
  },
  {
    "id": "stat-formula-real-value",
    "name": "名目轉實質",
    "latex": "\\mathrm{Real}_t=\\frac{\\mathrm{Nominal}_t}{\\mathrm{Deflator}_t/100}",
    "variables": [
      {
        "symbol": "\\mathrm{Nominal}_t",
        "meaning": "名目值"
      },
      {
        "symbol": "\\mathrm{Deflator}_t",
        "meaning": "物價指數"
      }
    ],
    "conditions": "指數以 100 為基期時使用。",
    "assumptions": "指數的基期與單位已知。",
    "commonMistakes": [
      "忘記把指數除以 100，導致少乘或多乘 100。"
    ],
    "conceptId": "stat-03-02"
  },
  {
    "id": "stat-formula-fisher-equation",
    "name": "Fisher 方程式",
    "latex": "1+r=\\frac{1+i}{1+\\pi}\\quad\\approx\\quad r\\approx i-\\pi",
    "variables": [
      {
        "symbol": "r",
        "meaning": "實質利率"
      },
      {
        "symbol": "i",
        "meaning": "名目利率"
      },
      {
        "symbol": "\\pi",
        "meaning": "通貨膨脹率"
      }
    ],
    "conditions": "完整式適用於任何通膨水準；近似式適合低通膨。",
    "assumptions": "利率與通膨以同一期間表示。",
    "commonMistakes": [
      "高通膨時仍使用 r≈i−π，忽略近似誤差。"
    ],
    "conceptId": "stat-03-02"
  },
  {
    "id": "stat-formula-growth-rate",
    "name": "成長率",
    "latex": "g_t=\\frac{X_t-X_{t-1}}{X_{t-1}}\\times100\\%",
    "variables": [
      {
        "symbol": "X_t",
        "meaning": "第 t 期水準值"
      },
      {
        "symbol": "X_{t-1}",
        "meaning": "前一期水準值"
      }
    ],
    "conditions": "衡量相對變化；年增率比較去年同期。",
    "assumptions": "水準值為正且單位一致。",
    "commonMistakes": [
      "把水準值的高低當成成長率；成長率是變動比例。"
    ],
    "conceptId": "stat-03-03"
  },
  {
    "id": "stat-formula-rule-of-72",
    "name": "72 法則",
    "latex": "T_{\\mathrm{double}}\\approx\\frac{72}{g\\%}",
    "variables": [
      {
        "symbol": "g\\%",
        "meaning": "年成長率百分比"
      },
      {
        "symbol": "T_{\\mathrm{double}}",
        "meaning": "倍增所需年數"
      }
    ],
    "conditions": "快速估算複利倍增時間的近似法。",
    "assumptions": "成長率為正且變動不大。",
    "commonMistakes": [
      "把近似值當成精確解；精確值為 ln2/ln(1+g)。"
    ],
    "conceptId": "stat-03-03"
  },
  {
    "id": "stat-formula-addition-rule",
    "name": "加法法則",
    "latex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
    "variables": [
      {
        "symbol": "P(A)",
        "meaning": "事件 A 的機率"
      },
      {
        "symbol": "P(B)",
        "meaning": "事件 B 的機率"
      },
      {
        "symbol": "P(A\\cap B)",
        "meaning": "交集機率"
      }
    ],
    "conditions": "任意兩個事件；互斥時交集為 0。",
    "assumptions": "機率已正規化到 0 與 1 之間。",
    "commonMistakes": [
      "把獨立與互斥混為一談；互斥事件不可能同時發生。"
    ],
    "conceptId": "stat-04-01"
  },
  {
    "id": "stat-formula-bayes",
    "name": "貝氏定理",
    "latex": "P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}",
    "variables": [
      {
        "symbol": "P(A)",
        "meaning": "A 的先驗機率"
      },
      {
        "symbol": "P(B\\mid A)",
        "meaning": "在 A 下觀察到 B 的概似度"
      },
      {
        "symbol": "P(B)",
        "meaning": "B 的邊際機率"
      },
      {
        "symbol": "P(A\\mid B)",
        "meaning": "觀察到 B 後的後驗機率"
      }
    ],
    "conditions": "\\(P(B)>0\\)；常用於由檢測結果或新資訊反推原因。",
    "assumptions": "事件與條件機率定義清楚，且先驗機率有依據。",
    "commonMistakes": [
      "把 \\(P(A\\mid B)\\) 與 \\(P(B\\mid A)\\) 顛倒。"
    ],
    "conceptId": "stat-04-02"
  },
  {
    "id": "stat-formula-expected-value",
    "name": "離散型期望值",
    "latex": "E(X)=\\sum_{i}x_iP(X=x_i)",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "隨機變數的可能值"
      },
      {
        "symbol": "P(X=x_i)",
        "meaning": "對應機率"
      }
    ],
    "conditions": "離散型隨機變數，機率加總為 1。",
    "assumptions": "可能值與機率已知或可估計。",
    "commonMistakes": [
      "把期望值當成一次實驗必然出現的結果。"
    ],
    "conceptId": "stat-04-03"
  },
  {
    "id": "stat-formula-variance-random-variable",
    "name": "隨機變數變異數",
    "latex": "\\operatorname{Var}(X)=E(X^2)-[E(X)]^2",
    "variables": [
      {
        "symbol": "E(X^2)",
        "meaning": "X 平方的期望值"
      },
      {
        "symbol": "E(X)",
        "meaning": "X 的期望值"
      }
    ],
    "conditions": "期望值與二階動差存在。",
    "assumptions": "隨機變數的分配或機率已知。",
    "commonMistakes": [
      "忘記減去期望值的平方。"
    ],
    "conceptId": "stat-04-03"
  },
  {
    "id": "stat-formula-scenario-variance",
    "name": "情境變異數",
    "latex": "\\sigma^2=\\sum_{s=1}^{S}p_s\\left(R_s-E(R)\\right)^2",
    "variables": [
      {
        "symbol": "p_s",
        "meaning": "情境 s 的機率"
      },
      {
        "symbol": "R_s",
        "meaning": "情境 s 的報酬"
      },
      {
        "symbol": "E(R)",
        "meaning": "期望報酬"
      }
    ],
    "conditions": "情境互斥且機率加總為 1。",
    "assumptions": "情境已涵蓋所有可能結果。",
    "commonMistakes": [
      "情境機率未加總為 1，或情境彼此重疊。"
    ],
    "conceptId": "stat-04-03"
  },
  {
    "id": "stat-formula-expected-loss",
    "name": "期望損失",
    "latex": "EL=PD\\times LGD\\times EAD",
    "variables": [
      {
        "symbol": "PD",
        "meaning": "違約機率"
      },
      {
        "symbol": "LGD",
        "meaning": "違約損失率"
      },
      {
        "symbol": "EAD",
        "meaning": "違約暴險額"
      }
    ],
    "conditions": "信用風險的期望損失；不描述尾端損失。",
    "assumptions": "PD、LGD、EAD 以同一暴險與期間估計。",
    "commonMistakes": [
      "把期望損失當成最大損失；尾端風險需另用 VaR 或 ES。"
    ],
    "conceptId": "stat-04-03"
  },
  {
    "id": "stat-formula-covariance",
    "name": "共變異數",
    "latex": "\\operatorname{Cov}(X,Y)=E[(X-\\mu_X)(Y-\\mu_Y)]",
    "variables": [
      {
        "symbol": "\\mu_X",
        "meaning": "X 的期望值"
      },
      {
        "symbol": "\\mu_Y",
        "meaning": "Y 的期望值"
      }
    ],
    "conditions": "兩個隨機變數的聯合分配存在。",
    "assumptions": "樣本共變異數以 n-1 估計時，需假設樣本代表性。",
    "commonMistakes": [
      "把共變異數大小直接當成相關強度；它受單位影響。"
    ],
    "conceptId": "stat-05-01"
  },
  {
    "id": "stat-formula-sample-covariance",
    "name": "樣本共變異數",
    "latex": "s_{XY}=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})(y_i-\\bar{y})}{n-1}",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "X 的第 i 個觀察值"
      },
      {
        "symbol": "y_i",
        "meaning": "Y 的第 i 個觀察值"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "成對樣本資料，分母使用 n−1。",
    "assumptions": "觀察值成對且來自同一母體。",
    "commonMistakes": [
      "X 與 Y 樣本數不同仍直接配對計算。"
    ],
    "conceptId": "stat-05-01"
  },
  {
    "id": "stat-formula-correlation",
    "name": "相關係數",
    "latex": "\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y}",
    "variables": [
      {
        "symbol": "\\operatorname{Cov}(X,Y)",
        "meaning": "X 與 Y 的共變異數"
      },
      {
        "symbol": "\\sigma_X",
        "meaning": "X 的標準差"
      },
      {
        "symbol": "\\sigma_Y",
        "meaning": "Y 的標準差"
      }
    ],
    "conditions": "兩個變數的標準差均大於 0。",
    "assumptions": "Pearson 相關係數衡量線性關係；非常態或非線性關係需謹慎。",
    "commonMistakes": [
      "把相關為 0 解讀成兩變數獨立。"
    ],
    "conceptId": "stat-05-02"
  },
  {
    "id": "stat-formula-portfolio-return",
    "name": "投資組合報酬",
    "latex": "R_p=\\sum_{i=1}^{n}w_iR_i",
    "variables": [
      {
        "symbol": "w_i",
        "meaning": "第 i 個資產的權重"
      },
      {
        "symbol": "R_i",
        "meaning": "第 i 個資產的報酬"
      }
    ],
    "conditions": "權重加總為 1；可隨再平衡調整。",
    "assumptions": "報酬期間與權重期間一致。",
    "commonMistakes": [
      "權重未加總為 1，或忽略再平衡時點。"
    ],
    "conceptId": "stat-05-03"
  },
  {
    "id": "stat-formula-two-asset-portfolio-variance",
    "name": "兩資產組合變異數",
    "latex": "\\sigma_p^2=w_A^2\\sigma_A^2+w_B^2\\sigma_B^2+2w_Aw_B\\rho_{AB}\\sigma_A\\sigma_B",
    "variables": [
      {
        "symbol": "w_A,w_B",
        "meaning": "兩資產權重"
      },
      {
        "symbol": "\\sigma_A,\\sigma_B",
        "meaning": "兩資產標準差"
      },
      {
        "symbol": "\\rho_{AB}",
        "meaning": "相關係數"
      }
    ],
    "conditions": "兩資產組合；相關係數小於 1 時有分散效果。",
    "assumptions": "權重固定，且以同一期間估計變異數與相關。",
    "commonMistakes": [
      "只加總個別變異數，漏掉共變異數交叉項。"
    ],
    "conceptId": "stat-05-03"
  },
  {
    "id": "stat-formula-portfolio-variance",
    "name": "投資組合變異數",
    "latex": "\\sigma_p^2=\\mathbf{w}^{T}\\Sigma\\mathbf{w}",
    "variables": [
      {
        "symbol": "\\mathbf{w}",
        "meaning": "資產權重向量"
      },
      {
        "symbol": "\\Sigma",
        "meaning": "共變異數矩陣"
      }
    ],
    "conditions": "權重加總為 1；線性報酬組合。",
    "assumptions": "共變異數矩陣估計穩定；不考慮交易成本與稅。",
    "commonMistakes": [
      "只加總個別變異數，忽略共變異數交叉項。"
    ],
    "conceptId": "stat-05-03"
  },
  {
    "id": "stat-formula-binomial",
    "name": "二項分配",
    "latex": "P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "試驗次數"
      },
      {
        "symbol": "k",
        "meaning": "成功次數"
      },
      {
        "symbol": "p",
        "meaning": "單次成功機率"
      }
    ],
    "conditions": "固定 n 次獨立伯努利試驗。",
    "assumptions": "每次試驗只有成功／失敗，且機率固定。",
    "commonMistakes": [
      "把無放回抽樣當成二項分配；此時應改用超幾何分配。"
    ],
    "conceptId": "stat-06-01"
  },
  {
    "id": "stat-formula-poisson",
    "name": "Poisson 分配",
    "latex": "P(X=k)=\\frac{\\lambda^k e^{-\\lambda}}{k!}",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "平均發生次數"
      },
      {
        "symbol": "k",
        "meaning": "發生次數"
      }
    ],
    "conditions": "固定期間內稀有事件的計數。",
    "assumptions": "事件獨立且平均率穩定。",
    "commonMistakes": [
      "事件之間不獨立或平均率變動時仍使用 Poisson。"
    ],
    "conceptId": "stat-06-01"
  },
  {
    "id": "stat-formula-normal-density",
    "name": "常態分配密度",
    "latex": "f(x)=\\frac{1}{\\sigma\\sqrt{2\\pi}}e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}}",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "標準差"
      }
    ],
    "conditions": "由平均數與標準差完全決定；曲線對稱。",
    "assumptions": "變數為連續且近似鐘形。",
    "commonMistakes": [
      "把密度值當成單點機率；連續分配單點機率為 0。"
    ],
    "conceptId": "stat-06-02"
  },
  {
    "id": "stat-formula-lognormal-mean",
    "name": "對數常態平均數",
    "latex": "E(X)=e^{\\mu+\\sigma^2/2},\\qquad \\mathrm{Median}(X)=e^{\\mu}",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "對數尺度的平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "對數尺度的標準差"
      }
    ],
    "conditions": "X>0 且 ln X 服從常態。",
    "assumptions": "參數 μ、σ 是對數尺度，不是原始尺度。",
    "commonMistakes": [
      "把 μ 直接當成原始價格的平均數。"
    ],
    "conceptId": "stat-06-03"
  },
  {
    "id": "stat-formula-uniform-mean-var",
    "name": "均勻分配",
    "latex": "E(X)=\\frac{a+b}{2},\\qquad \\mathrm{Var}(X)=\\frac{(b-a)^2}{12}",
    "variables": [
      {
        "symbol": "a",
        "meaning": "下界"
      },
      {
        "symbol": "b",
        "meaning": "上界"
      }
    ],
    "conditions": "區間內密度相同。",
    "assumptions": "X 在 [a,b] 上均勻分布。",
    "commonMistakes": [
      "把均勻分配的平均數誤寫成 (a−b)/2。"
    ],
    "conceptId": "stat-06-03"
  },
  {
    "id": "stat-formula-exponential",
    "name": "指數分配",
    "latex": "f(t)=\\lambda e^{-\\lambda t},\\qquad E(T)=\\frac{1}{\\lambda}",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "事件平均發生率"
      },
      {
        "symbol": "t",
        "meaning": "等待時間"
      }
    ],
    "conditions": "Poisson 過程的等待時間；具有無記憶性。",
    "assumptions": "事件以固定平均率獨立發生。",
    "commonMistakes": [
      "把指數分配的 λ 當成平均等待時間；平均是 1/λ。"
    ],
    "conceptId": "stat-06-03"
  },
  {
    "id": "stat-formula-sampling-standard-error",
    "name": "樣本平均數的標準誤",
    "latex": "SE(\\bar{X})=\\frac{\\sigma}{\\sqrt{n}}",
    "variables": [
      {
        "symbol": "\\sigma",
        "meaning": "母體標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "樣本平均數的抽樣分配；母體標準差已知。",
    "assumptions": "隨機抽樣、觀察值獨立；若母體有限且抽樣比例大，需有限母體修正。",
    "commonMistakes": [
      "把標準差 \\(\\sigma\\) 直接當成標準誤。"
    ],
    "conceptId": "stat-07-01"
  },
  {
    "id": "stat-formula-clt",
    "name": "中央極限定理",
    "latex": "\\frac{\\bar{X}-\\mu}{\\sigma/\\sqrt{n}}\\xrightarrow{d}N(0,1)",
    "variables": [
      {
        "symbol": "\\bar{X}",
        "meaning": "樣本平均數"
      },
      {
        "symbol": "\\mu",
        "meaning": "母體平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "母體標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "樣本數夠大時近似標準常態。",
    "assumptions": "觀察值獨立同分布，或抽樣方式近似獨立。",
    "commonMistakes": [
      "以為原始母體會變成常態；CLT 說的是樣本平均數的分配。"
    ],
    "conceptId": "stat-07-01"
  },
  {
    "id": "stat-formula-t-statistic",
    "name": "t 統計量",
    "latex": "t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\sim t_{n-1}",
    "variables": [
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      },
      {
        "symbol": "\\mu",
        "meaning": "母體平均數"
      },
      {
        "symbol": "s",
        "meaning": "樣本標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "母體標準差未知，且母體近似常態或樣本數夠大。",
    "assumptions": "觀察值獨立；小樣本時需接近常態。",
    "commonMistakes": [
      "母體標準差已知卻仍用 t 分配；此時應用 Z。"
    ],
    "conceptId": "stat-07-02"
  },
  {
    "id": "stat-formula-chi-square",
    "name": "卡方統計量",
    "latex": "\\chi^2=\\frac{(n-1)s^2}{\\sigma^2}\\sim\\chi^2_{n-1}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "s^2",
        "meaning": "樣本變異數"
      },
      {
        "symbol": "\\sigma^2",
        "meaning": "母體變異數"
      }
    ],
    "conditions": "常態母體下，樣本變異數的抽樣分配。",
    "assumptions": "母體需近似常態；非常態時檢定不穩健。",
    "commonMistakes": [
      "把卡方變異數檢定用於明顯非常態的母體。"
    ],
    "conceptId": "stat-07-02"
  },
  {
    "id": "stat-formula-f-statistic",
    "name": "F 統計量",
    "latex": "F=\\frac{s_1^2/\\sigma_1^2}{s_2^2/\\sigma_2^2}\\sim F_{n_1-1,n_2-1}",
    "variables": [
      {
        "symbol": "s_1^2,s_2^2",
        "meaning": "兩組樣本變異數"
      },
      {
        "symbol": "\\sigma_1^2,\\sigma_2^2",
        "meaning": "兩組母體變異數"
      }
    ],
    "conditions": "比較兩個常態母體變異數，或 ANOVA 的組間／組內均方比。",
    "assumptions": "母體近似常態且樣本獨立。",
    "commonMistakes": [
      "分子分母自由度顛倒，導致 F 檢定方向錯誤。"
    ],
    "conceptId": "stat-07-02"
  },
  {
    "id": "stat-formula-mse",
    "name": "均方誤差",
    "latex": "\\mathrm{MSE}(\\hat{\\theta})=\\mathrm{Var}(\\hat{\\theta})+\\left[\\mathrm{Bias}(\\hat{\\theta})\\right]^2",
    "variables": [
      {
        "symbol": "\\hat{\\theta}",
        "meaning": "估計量"
      },
      {
        "symbol": "\\mathrm{Bias}(\\hat{\\theta})",
        "meaning": "估計量偏誤"
      }
    ],
    "conditions": "同時衡量估計量的變異與偏誤。",
    "assumptions": "抽樣分配存在且變異數有限。",
    "commonMistakes": [
      "只看偏誤或只看變異數，忽略 MSE 的取捨。"
    ],
    "conceptId": "stat-07-03"
  },
  {
    "id": "stat-formula-proportion-se",
    "name": "樣本比例的標準誤",
    "latex": "\\mathrm{SE}(\\hat{p})=\\sqrt{\\frac{\\hat{p}(1-\\hat{p})}{n}}",
    "variables": [
      {
        "symbol": "\\hat{p}",
        "meaning": "樣本比例"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "大樣本且 np 與 n(1−p) 皆夠大時使用。",
    "assumptions": "觀察值獨立，抽樣可代表母體。",
    "commonMistakes": [
      "p 接近 0 或 1 時仍用常態近似，導致區間不準。"
    ],
    "conceptId": "stat-07-03"
  },
  {
    "id": "stat-formula-confidence-interval-mean",
    "name": "母體平均數信賴區間（σ 已知）",
    "latex": "\\bar{x}\\pm Z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}",
    "variables": [
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      },
      {
        "symbol": "Z_{\\alpha/2}",
        "meaning": "標準常態分配的雙尾臨界值"
      },
      {
        "symbol": "\\sigma",
        "meaning": "母體標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "母體標準差已知，或樣本夠大且可用常態近似。",
    "assumptions": "隨機抽樣；若母體非常態但樣本大，CLT 提供近似。",
    "commonMistakes": [
      "母體標準差未知、樣本小時仍使用 Z 區間。"
    ],
    "conceptId": "stat-07-04"
  },
  {
    "id": "stat-formula-confidence-interval-mean-t",
    "name": "母體平均數信賴區間（σ 未知）",
    "latex": "\\bar{x}\\pm t_{\\alpha/2,n-1}\\frac{s}{\\sqrt{n}}",
    "variables": [
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      },
      {
        "symbol": "t_{\\alpha/2,n-1}",
        "meaning": "自由度 n-1 的 t 分配雙尾臨界值"
      },
      {
        "symbol": "s",
        "meaning": "樣本標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "母體標準差未知，且樣本較小或母體非常態。",
    "assumptions": "隨機抽樣；母體近似常態時最穩健。",
    "commonMistakes": [
      "自由度誤用 n 而不是 n-1。"
    ],
    "conceptId": "stat-07-04"
  },
  {
    "id": "stat-formula-sample-size-mean",
    "name": "平均數所需樣本數",
    "latex": "n=\\left(\\frac{Z_{\\alpha/2}\\sigma}{ME}\\right)^2",
    "variables": [
      {
        "symbol": "Z_{\\alpha/2}",
        "meaning": "信賴水準對應的臨界值"
      },
      {
        "symbol": "\\sigma",
        "meaning": "母體標準差"
      },
      {
        "symbol": "ME",
        "meaning": "誤差範圍"
      }
    ],
    "conditions": "估計母體平均數時，依誤差範圍反推樣本數。",
    "assumptions": "母體標準差已知或有可靠估計。",
    "commonMistakes": [
      "計算結果未無條件進位；樣本數必須是整數。"
    ],
    "conceptId": "stat-07-04"
  },
  {
    "id": "stat-formula-z-test",
    "name": "母體平均數 Z 檢定",
    "latex": "Z=\\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}",
    "variables": [
      {
        "symbol": "\\bar{x}",
        "meaning": "樣本平均數"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "虛無假設的平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "母體標準差"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "母體標準差已知，或大樣本下以 s 估計。",
    "assumptions": "觀察值獨立；大樣本或母體近似常態。",
    "commonMistakes": [
      "把單尾與雙尾的臨界值混用。"
    ],
    "conceptId": "stat-08-01"
  },
  {
    "id": "stat-formula-two-sample-t",
    "name": "兩獨立樣本 t 檢定",
    "latex": "t=\\frac{(\\bar{x}_1-\\bar{x}_2)-\\Delta_0}{\\sqrt{\\frac{s_1^2}{n_1}+\\frac{s_2^2}{n_2}}}",
    "variables": [
      {
        "symbol": "\\bar{x}_1,\\bar{x}_2",
        "meaning": "兩組樣本平均數"
      },
      {
        "symbol": "s_1^2,s_2^2",
        "meaning": "兩組樣本變異數"
      },
      {
        "symbol": "n_1,n_2",
        "meaning": "兩組樣本數"
      },
      {
        "symbol": "\\Delta_0",
        "meaning": "假設的平均數差"
      }
    ],
    "conditions": "兩組獨立樣本；變異數相等與否決定自由度。",
    "assumptions": "兩組觀察值獨立，且母體近似常態。",
    "commonMistakes": [
      "成對資料卻使用獨立樣本檢定，忽略配對相關。"
    ],
    "conceptId": "stat-08-02"
  },
  {
    "id": "stat-formula-paired-t",
    "name": "成對樣本 t 檢定",
    "latex": "t=\\frac{\\bar{d}-\\mu_{d0}}{s_d/\\sqrt{n}}",
    "variables": [
      {
        "symbol": "\\bar{d}",
        "meaning": "成對差值的平均數"
      },
      {
        "symbol": "s_d",
        "meaning": "差值的標準差"
      },
      {
        "symbol": "n",
        "meaning": "成對數"
      }
    ],
    "conditions": "同一對象前後測或配對設計；先取差值再做單樣本 t 檢定。",
    "assumptions": "差值近似常態且成對觀察獨立。",
    "commonMistakes": [
      "把成對資料當成兩組獨立樣本，損失檢定力。"
    ],
    "conceptId": "stat-08-02"
  },
  {
    "id": "stat-formula-anova-f",
    "name": "ANOVA F 統計量",
    "latex": "F=\\frac{MSB}{MSW}=\\frac{SSB/(k-1)}{SSW/(N-k)}",
    "variables": [
      {
        "symbol": "MSB",
        "meaning": "組間均方"
      },
      {
        "symbol": "MSW",
        "meaning": "組內均方"
      },
      {
        "symbol": "k",
        "meaning": "組數"
      },
      {
        "symbol": "N",
        "meaning": "總樣本數"
      },
      {
        "symbol": "SSB",
        "meaning": "組間平方和"
      },
      {
        "symbol": "SSW",
        "meaning": "組內平方和"
      }
    ],
    "conditions": "比較 k 組平均數是否全相等。",
    "assumptions": "各組獨立、常態且變異數相等。",
    "commonMistakes": [
      "ANOVA 顯著就宣稱所有組別兩兩都不同；需事後檢定。"
    ],
    "conceptId": "stat-08-03"
  },
  {
    "id": "stat-formula-regression-line",
    "name": "簡單線性迴歸",
    "latex": "\\hat{y}_i=b_0+b_1x_i",
    "variables": [
      {
        "symbol": "\\hat{y}_i",
        "meaning": "配適值"
      },
      {
        "symbol": "b_0",
        "meaning": "截距"
      },
      {
        "symbol": "b_1",
        "meaning": "斜率"
      },
      {
        "symbol": "x_i",
        "meaning": "自變數"
      }
    ],
    "conditions": "以一條直線描述 Y 與 X 的平均關係。",
    "assumptions": "線性關係、誤差期望值為 0。",
    "commonMistakes": [
      "把配適值當成真實值，忽略殘差。"
    ],
    "conceptId": "stat-09-01"
  },
  {
    "id": "stat-formula-ols-slope",
    "name": "OLS 斜率",
    "latex": "\\hat{\\beta}_1=\\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2}",
    "variables": [
      {
        "symbol": "x_i",
        "meaning": "自變數觀察值"
      },
      {
        "symbol": "y_i",
        "meaning": "應變數觀察值"
      }
    ],
    "conditions": "簡單線性迴歸，模型包含截距。",
    "assumptions": "線性、誤差期望值為 0、自變數有變異。",
    "commonMistakes": [
      "斜率與相關係數混用；斜率有單位，相關係數沒有。"
    ],
    "conceptId": "stat-09-01"
  },
  {
    "id": "stat-formula-ols-intercept",
    "name": "OLS 截距",
    "latex": "\\hat{\\beta}_0=\\bar{y}-\\hat{\\beta}_1\\bar{x}",
    "variables": [
      {
        "symbol": "\\bar{y}",
        "meaning": "Y 的樣本平均"
      },
      {
        "symbol": "\\bar{x}",
        "meaning": "X 的樣本平均"
      },
      {
        "symbol": "\\hat{\\beta}_1",
        "meaning": "OLS 斜率"
      }
    ],
    "conditions": "迴歸線通過樣本平均點。",
    "assumptions": "模型含截距項。",
    "commonMistakes": [
      "在沒有截距的模型中仍套用此式。"
    ],
    "conceptId": "stat-09-01"
  },
  {
    "id": "stat-formula-r-squared",
    "name": "R 平方",
    "latex": "R^2=1-\\frac{SSE}{SST}",
    "variables": [
      {
        "symbol": "SSE",
        "meaning": "殘差平方和"
      },
      {
        "symbol": "SST",
        "meaning": "總平方和"
      }
    ],
    "conditions": "含截距的線性迴歸。",
    "assumptions": "R 平方只衡量線性配適，不代表因果。",
    "commonMistakes": [
      "用 R 平方高低直接判斷模型好壞。"
    ],
    "conceptId": "stat-09-02"
  },
  {
    "id": "stat-formula-residual-se",
    "name": "殘差標準誤",
    "latex": "s_e=\\sqrt{\\frac{SSE}{n-2}}",
    "variables": [
      {
        "symbol": "SSE",
        "meaning": "殘差平方和"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "簡單迴歸中估計誤差標準差；分母自由度為 n−2。",
    "assumptions": "誤差同質變異且獨立。",
    "commonMistakes": [
      "把殘差標準誤與斜率標準誤混為一談。"
    ],
    "conceptId": "stat-09-02"
  },
  {
    "id": "stat-formula-beta-hat-se",
    "name": "斜率標準誤",
    "latex": "\\mathrm{SE}(\\hat{\\beta}_1)=\\frac{s_e}{\\sqrt{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}}",
    "variables": [
      {
        "symbol": "s_e",
        "meaning": "殘差標準誤"
      },
      {
        "symbol": "x_i",
        "meaning": "自變數觀察值"
      }
    ],
    "conditions": "檢定斜率是否顯著時使用。",
    "assumptions": "誤差同質變異且獨立。",
    "commonMistakes": [
      "忽略異質變異，直接使用一般標準誤。"
    ],
    "conceptId": "stat-09-02"
  },
  {
    "id": "stat-formula-beta",
    "name": "Beta",
    "latex": "\\beta_i=\\frac{\\operatorname{Cov}(R_i,R_M)}{\\operatorname{Var}(R_M)}",
    "variables": [
      {
        "symbol": "R_i",
        "meaning": "資產 i 的報酬率"
      },
      {
        "symbol": "R_M",
        "meaning": "市場組合報酬率"
      }
    ],
    "conditions": "市場組合報酬與資產報酬的共變異數、市場變異數存在。",
    "assumptions": "以歷史資料估計時，市場組合與樣本期間選擇會影響 Beta。",
    "commonMistakes": [
      "把 Beta 當成總風險；Beta 只衡量系統風險。"
    ],
    "conceptId": "stat-09-03"
  },
  {
    "id": "stat-formula-capm",
    "name": "CAPM",
    "latex": "E(R_i)=R_f+\\beta_i[E(R_M)-R_f]",
    "variables": [
      {
        "symbol": "R_f",
        "meaning": "無風險利率"
      },
      {
        "symbol": "\\beta_i",
        "meaning": "資產 i 的 Beta"
      },
      {
        "symbol": "E(R_M)",
        "meaning": "市場組合期望報酬"
      }
    ],
    "conditions": "市場均衡、投資人同質預期、可分散風險不收費等 CAPM 假設。",
    "assumptions": "市場組合可觀察、借貸無限制、無交易成本與稅。",
    "commonMistakes": [
      "把 CAPM 的期望報酬當成保證報酬。"
    ],
    "conceptId": "stat-09-03"
  },
  {
    "id": "stat-formula-multiple-regression",
    "name": "多元迴歸",
    "latex": "Y_i=\\beta_0+\\beta_1X_{1i}+\\cdots+\\beta_kX_{ki}+\\epsilon_i",
    "variables": [
      {
        "symbol": "Y_i",
        "meaning": "應變數"
      },
      {
        "symbol": "X_{ji}",
        "meaning": "第 j 個自變數"
      },
      {
        "symbol": "\\beta_j",
        "meaning": "偏效果係數"
      },
      {
        "symbol": "\\epsilon_i",
        "meaning": "誤差項"
      }
    ],
    "conditions": "同時控制多個自變數；係數為偏效果。",
    "assumptions": "線性、誤差期望值為 0、無完全共線性。",
    "commonMistakes": [
      "把個別係數當成單變數迴歸斜率，忽略其他變數。"
    ],
    "conceptId": "stat-10-01"
  },
  {
    "id": "stat-formula-ols-matrix",
    "name": "OLS 矩陣解",
    "latex": "\\hat{\\boldsymbol{\\beta}}=(\\mathbf{X}^{T}\\mathbf{X})^{-1}\\mathbf{X}^{T}\\mathbf{y}",
    "variables": [
      {
        "symbol": "\\mathbf{X}",
        "meaning": "自變數矩陣"
      },
      {
        "symbol": "\\mathbf{y}",
        "meaning": "應變數向量"
      },
      {
        "symbol": "\\hat{\\boldsymbol{\\beta}}",
        "meaning": "係數估計向量"
      }
    ],
    "conditions": "多元迴歸的 OLS 解；X 必須滿秩。",
    "assumptions": "X 轉置乘 X 可逆，誤差符合古典假設。",
    "commonMistakes": [
      "自變數完全共線時仍嘗試求逆。"
    ],
    "conceptId": "stat-10-01"
  },
  {
    "id": "stat-formula-adjusted-r-squared",
    "name": "調整後 R 平方",
    "latex": "\\bar{R}^2=1-(1-R^2)\\frac{n-1}{n-k-1}",
    "variables": [
      {
        "symbol": "R^2",
        "meaning": "未調整 R 平方"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "k",
        "meaning": "自變數個數"
      }
    ],
    "conditions": "多元迴歸模型比較。",
    "assumptions": "增加自變數會受到懲罰，適合比較不同變數數量的模型。",
    "commonMistakes": [
      "用調整後 R 平方當成樣本外預測力的保證。"
    ],
    "conceptId": "stat-10-02"
  },
  {
    "id": "stat-formula-overall-f",
    "name": "整體 F 檢定",
    "latex": "F=\\frac{(SST-SSE)/k}{SSE/(n-k-1)}",
    "variables": [
      {
        "symbol": "SST",
        "meaning": "總平方和"
      },
      {
        "symbol": "SSE",
        "meaning": "殘差平方和"
      },
      {
        "symbol": "k",
        "meaning": "自變數個數"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "檢定所有斜率是否同時為 0。",
    "assumptions": "誤差獨立、同質變異且近似常態。",
    "commonMistakes": [
      "整體 F 顯著就宣稱每個係數都顯著。"
    ],
    "conceptId": "stat-10-02"
  },
  {
    "id": "stat-formula-nested-f",
    "name": "巢狀模型 F 檢定",
    "latex": "F=\\frac{(SSE_R-SSE_U)/(k_U-k_R)}{SSE_U/(n-k_U-1)}",
    "variables": [
      {
        "symbol": "SSE_R",
        "meaning": "受限模型殘差平方和"
      },
      {
        "symbol": "SSE_U",
        "meaning": "不受限模型殘差平方和"
      },
      {
        "symbol": "k_U-k_R",
        "meaning": "新增變數個數"
      }
    ],
    "conditions": "比較巢狀模型，檢定新增變數是否顯著改善配適。",
    "assumptions": "兩個模型為巢狀關係。",
    "commonMistakes": [
      "對非巢狀模型使用巢狀 F 檢定。"
    ],
    "conceptId": "stat-10-02"
  },
  {
    "id": "stat-formula-aic-bic",
    "name": "AIC 與 BIC",
    "latex": "AIC=n\\ln(SSE/n)+2k,\\qquad BIC=n\\ln(SSE/n)+k\\ln n",
    "variables": [
      {
        "symbol": "SSE",
        "meaning": "殘差平方和"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "k",
        "meaning": "參數個數"
      }
    ],
    "conditions": "模型選擇指標，數值越小越好。",
    "assumptions": "以同一樣本與同一應變數比較模型。",
    "commonMistakes": [
      "用不同樣本估計的 AIC／BIC 互相比較。"
    ],
    "conceptId": "stat-10-02"
  },
  {
    "id": "stat-formula-vif",
    "name": "變異數膨脹因子",
    "latex": "VIF_j=\\frac{1}{1-R_j^2}",
    "variables": [
      {
        "symbol": "R_j^2",
        "meaning": "X_j 對其他自變數迴歸的 R 平方"
      }
    ],
    "conditions": "衡量自變數共線性；VIF 越大，標準誤膨脹越嚴重。",
    "assumptions": "迴歸模型含多個自變數。",
    "commonMistakes": [
      "只看 VIF 就刪除理論上重要的變數。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-robust-se",
    "name": "穩健標準誤",
    "latex": "\\widehat{\\mathrm{Var}}(\\hat{\\boldsymbol{\\beta}})=(\\mathbf{X}^{T}\\mathbf{X})^{-1}\\mathbf{X}^{T}\\hat{\\Omega}_{\\text{HC}}\\mathbf{X}(\\mathbf{X}^{T}\\mathbf{X})^{-1}",
    "variables": [
      {
        "symbol": "\\hat{\\Omega}_{\\text{HC}}",
        "meaning": "White／HC 誤差共變異數矩陣"
      },
      {
        "symbol": "\\mathbf{X}",
        "meaning": "自變數矩陣"
      }
    ],
    "conditions": "異質變異或自我相關下仍一致的標準誤。",
    "assumptions": "樣本數夠大，且誤差結構可估計。",
    "commonMistakes": [
      "使用穩健標準誤後就忽略模型設定錯誤。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-apt",
    "name": "多因子 APT",
    "latex": "E(R_i)=R_f+\\sum_{k=1}^{K}\\beta_{ik}\\lambda_k",
    "variables": [
      {
        "symbol": "R_f",
        "meaning": "無風險利率"
      },
      {
        "symbol": "\\beta_{ik}",
        "meaning": "第 k 因子敏感度"
      },
      {
        "symbol": "\\lambda_k",
        "meaning": "第 k 因子風險溢酬"
      }
    ],
    "conditions": "多因子訂價；無套利條件下成立。",
    "assumptions": "因子風險溢酬可估計，且市場無套利機會。",
    "commonMistakes": [
      "把統計上顯著的因子直接當成經濟上有意義的風險因子。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-acf",
    "name": "自相關函數",
    "latex": "\\rho_k=\\frac{\\operatorname{Cov}(Y_t,Y_{t-k})}{\\operatorname{Var}(Y_t)}",
    "variables": [
      {
        "symbol": "Y_t",
        "meaning": "第 t 期觀察值"
      },
      {
        "symbol": "k",
        "meaning": "落後期數"
      }
    ],
    "conditions": "衡量序列與自身落後值的相關。",
    "assumptions": "弱平穩序列，變異數固定。",
    "commonMistakes": [
      "把 ACF 的緩慢衰減直接當成因果關係。"
    ],
    "conceptId": "stat-11-01"
  },
  {
    "id": "stat-formula-random-walk",
    "name": "隨機漫步",
    "latex": "Y_t=Y_{t-1}+\\epsilon_t,\\qquad \\operatorname{Var}(Y_t)=t\\sigma^2",
    "variables": [
      {
        "symbol": "Y_t",
        "meaning": "第 t 期水準"
      },
      {
        "symbol": "\\epsilon_t",
        "meaning": "白噪音衝擊"
      }
    ],
    "conditions": "單根序列；衝擊永久累積，變異數隨時間增加。",
    "assumptions": "衝擊獨立同分布，平均數 0。",
    "commonMistakes": [
      "把隨機漫步當成平穩序列，直接用一般迴歸。"
    ],
    "conceptId": "stat-11-02"
  },
  {
    "id": "stat-formula-ar1",
    "name": "AR(1) 模型",
    "latex": "Y_t=c+\\phi Y_{t-1}+\\epsilon_t",
    "variables": [
      {
        "symbol": "c",
        "meaning": "常數項"
      },
      {
        "symbol": "\\phi",
        "meaning": "自我迴歸係數"
      },
      {
        "symbol": "\\epsilon_t",
        "meaning": "白噪音"
      }
    ],
    "conditions": "平穩條件為 |φ|<1；φ=1 時為隨機漫步。",
    "assumptions": "誤差為白噪音，且模型設定正確。",
    "commonMistakes": [
      "忽略單根檢定，直接對近單根序列做推論。"
    ],
    "conceptId": "stat-11-02"
  },
  {
    "id": "stat-formula-arima",
    "name": "ARIMA(p,d,q)",
    "latex": "\\Delta^dY_t=c+\\sum_{i=1}^{p}\\phi_i\\Delta^dY_{t-i}+\\epsilon_t+\\sum_{j=1}^{q}\\theta_j\\epsilon_{t-j}",
    "variables": [
      {
        "symbol": "d",
        "meaning": "差分次數"
      },
      {
        "symbol": "p",
        "meaning": "AR 階數"
      },
      {
        "symbol": "q",
        "meaning": "MA 階數"
      },
      {
        "symbol": "\\Delta",
        "meaning": "差分運算子"
      }
    ],
    "conditions": "先差分使序列平穩，再以 ARMA 建模。",
    "assumptions": "差分後序列平穩，誤差為白噪音。",
    "commonMistakes": [
      "差分過度，引入不必要的負移動平均。"
    ],
    "conceptId": "stat-11-02"
  },
  {
    "id": "stat-formula-moving-average",
    "name": "移動平均",
    "latex": "MA_t=\\frac{Y_t+Y_{t-1}+\\cdots+Y_{t-m+1}}{m}",
    "variables": [
      {
        "symbol": "m",
        "meaning": "移動窗長度"
      },
      {
        "symbol": "Y_t",
        "meaning": "第 t 期觀察值"
      }
    ],
    "conditions": "平滑短期波動；會落後約 m 期。",
    "assumptions": "適合描述趨勢，不適合預測轉折。",
    "commonMistakes": [
      "把移動平均穿越當成必然的買賣訊號。"
    ],
    "conceptId": "stat-11-03"
  },
  {
    "id": "stat-formula-garch",
    "name": "GARCH(1,1)",
    "latex": "\\sigma_t^2=\\omega+\\alpha\\epsilon_{t-1}^2+\\beta\\sigma_{t-1}^2",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "長期變異數成分"
      },
      {
        "symbol": "\\alpha",
        "meaning": "衝擊係數"
      },
      {
        "symbol": "\\beta",
        "meaning": "持續性係數"
      }
    ],
    "conditions": "捕捉波動度叢聚；α+β<1 時回到長期平均。",
    "assumptions": "報酬平均數近似 0，波動度隨時間改變。",
    "commonMistakes": [
      "忽略結構變動，把歷史波動度持續外推。"
    ],
    "conceptId": "stat-11-03"
  },
  {
    "id": "stat-formula-rmse",
    "name": "RMSE",
    "latex": "\\mathrm{RMSE}=\\sqrt{\\frac{1}{T}\\sum_{t=1}^{T}(y_t-\\hat{y}_t)^2}",
    "variables": [
      {
        "symbol": "y_t",
        "meaning": "實際值"
      },
      {
        "symbol": "\\hat{y}_t",
        "meaning": "預測值"
      },
      {
        "symbol": "T",
        "meaning": "預測期數"
      }
    ],
    "conditions": "樣本外預測誤差；對大誤差較敏感。",
    "assumptions": "預測值與實際值採同一期間與單位。",
    "commonMistakes": [
      "用樣本內配適誤差宣稱樣本外預測力。"
    ],
    "conceptId": "stat-11-03"
  },
  {
    "id": "stat-formula-var-normal",
    "name": "參數法 VaR（常態假設）",
    "latex": "VaR_{\\alpha}=V_0\\left(Z_{\\alpha}\\sigma-\\mu\\right)",
    "variables": [
      {
        "symbol": "V_0",
        "meaning": "初始投資組合價值"
      },
      {
        "symbol": "Z_{\\alpha}",
        "meaning": "對應損失信賴水準的標準常態分位數（取絕對值）"
      },
      {
        "symbol": "\\sigma",
        "meaning": "報酬率標準差"
      },
      {
        "symbol": "\\mu",
        "meaning": "報酬率平均數"
      }
    ],
    "conditions": "報酬率近似常態、持有期間固定、損失方向已定義。",
    "assumptions": "常態分配、波動度穩定、線性曝險；厚尾時會低估風險。",
    "commonMistakes": [
      "未定義損失方向與正負號；把 VaR 當成最大可能損失。"
    ],
    "conceptId": "stat-12-01"
  },
  {
    "id": "stat-formula-expected-shortfall",
    "name": "Expected Shortfall",
    "latex": "ES_{\\alpha}=E[L\\mid L>VaR_{\\alpha}]",
    "variables": [
      {
        "symbol": "L",
        "meaning": "損失"
      },
      {
        "symbol": "VaR_{\\alpha}",
        "meaning": "對應信賴水準的 VaR 門檻"
      }
    ],
    "conditions": "損失分配與 VaR 門檻已定義。",
    "assumptions": "尾端分配可估計；歷史模擬或模型模擬需有足夠極端樣本。",
    "commonMistakes": [
      "把 ES 當成 VaR 加上固定緩衝；ES 是條件期望損失。"
    ],
    "conceptId": "stat-12-02"
  },
  {
    "id": "stat-formula-es-integral",
    "name": "ES 的分位數積分",
    "latex": "ES_{\\alpha}=\\frac{1}{1-\\alpha}\\int_{\\alpha}^{1}VaR_u\\,du",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "信賴水準"
      },
      {
        "symbol": "VaR_u",
        "meaning": "第 u 分位的風險值"
      }
    ],
    "conditions": "連續分配下，ES 等於尾端 VaR 的平均。",
    "assumptions": "損失分配連續且尾端機率可積分。",
    "commonMistakes": [
      "把 ES 當成另一個分位數；ES 是尾端平均。"
    ],
    "conceptId": "stat-12-02"
  },
  {
    "id": "stat-formula-sqrt-time",
    "name": "時間平方根法則",
    "latex": "\\sigma_t=\\sigma_1\\sqrt{t},\\qquad VaR_t=VaR_1\\sqrt{t}",
    "variables": [
      {
        "symbol": "\\sigma_1",
        "meaning": "一日標準差"
      },
      {
        "symbol": "t",
        "meaning": "持有期間天數"
      }
    ],
    "conditions": "報酬獨立同分布且波動度穩定時使用。",
    "assumptions": "無自我相關、無波動度叢聚。",
    "commonMistakes": [
      "在波動度叢聚或厚尾下仍直接放大 √t。"
    ],
    "conceptId": "stat-12-02"
  },
  {
    "id": "stat-formula-sharpe",
    "name": "Sharpe Ratio",
    "latex": "S_p=\\frac{E(R_p)-R_f}{\\sigma_p}",
    "variables": [
      {
        "symbol": "E(R_p)",
        "meaning": "投資組合期望報酬"
      },
      {
        "symbol": "R_f",
        "meaning": "無風險利率"
      },
      {
        "symbol": "\\sigma_p",
        "meaning": "投資組合報酬標準差"
      }
    ],
    "conditions": "以總風險衡量績效；適用於可完全分散的投資組合比較。",
    "assumptions": "報酬與風險在樣本期間穩定；無風險利率與報酬期間一致。",
    "commonMistakes": [
      "用 Beta 當分母；Sharpe 的分母是標準差。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-treynor",
    "name": "Treynor Ratio",
    "latex": "T_p=\\frac{E(R_p)-R_f}{\\beta_p}",
    "variables": [
      {
        "symbol": "E(R_p)",
        "meaning": "投資組合期望報酬"
      },
      {
        "symbol": "R_f",
        "meaning": "無風險利率"
      },
      {
        "symbol": "\\beta_p",
        "meaning": "投資組合 Beta"
      }
    ],
    "conditions": "以系統風險衡量績效；適用於已充分分散的投資組合。",
    "assumptions": "Beta 能代表系統風險，且模型期間一致。",
    "commonMistakes": [
      "用標準差當分母；Treynor 的分母是 Beta。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-jensen-alpha",
    "name": "Jensen Alpha",
    "latex": "\\alpha_p=E(R_p)-[R_f+\\beta_p(E(R_M)-R_f)]",
    "variables": [
      {
        "symbol": "E(R_p)",
        "meaning": "投資組合期望報酬"
      },
      {
        "symbol": "R_f",
        "meaning": "無風險利率"
      },
      {
        "symbol": "\\beta_p",
        "meaning": "投資組合 Beta"
      },
      {
        "symbol": "E(R_M)",
        "meaning": "市場期望報酬"
      }
    ],
    "conditions": "以 CAPM 為基準，衡量扣除市場風險後的平均超額報酬。",
    "assumptions": "CAPM 是正確的基準模型；Beta 估計穩定。",
    "commonMistakes": [
      "把 Alpha 當成絕對報酬；Alpha 是相對於 CAPM 的超額報酬。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-information-ratio",
    "name": "資訊比率",
    "latex": "IR=\\frac{E(R_p-R_b)}{\\sigma(R_p-R_b)}",
    "variables": [
      {
        "symbol": "R_p",
        "meaning": "投資組合報酬"
      },
      {
        "symbol": "R_b",
        "meaning": "基準報酬"
      },
      {
        "symbol": "\\sigma(R_p-R_b)",
        "meaning": "追蹤誤差"
      }
    ],
    "conditions": "衡量每單位追蹤誤差的主動報酬。",
    "assumptions": "基準與組合報酬期間、頻率一致。",
    "commonMistakes": [
      "把追蹤誤差與總標準差混用。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-sortino",
    "name": "Sortino 指標",
    "latex": "\\mathrm{Sortino}=\\frac{E(R_p)-R_f}{\\sigma_{\\mathrm{down}}}",
    "variables": [
      {
        "symbol": "R_p",
        "meaning": "投資組合報酬"
      },
      {
        "symbol": "R_f",
        "meaning": "無風險利率"
      },
      {
        "symbol": "\\sigma_{\\mathrm{down}}",
        "meaning": "下行標準差"
      }
    ],
    "conditions": "只懲罰下行波動，較符合損失厭惡。",
    "assumptions": "下行報酬的定義與門檻報酬需先設定。",
    "commonMistakes": [
      "用總標準差取代下行標準差，失去 Sortino 的意義。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-max-drawdown",
    "name": "最大回撤",
    "latex": "MDD=\\max_t\\frac{\\mathrm{Peak}_t-P_t}{\\mathrm{Peak}_t}",
    "variables": [
      {
        "symbol": "\\mathrm{Peak}_t",
        "meaning": "t 之前的高點"
      },
      {
        "symbol": "P_t",
        "meaning": "第 t 期價值"
      }
    ],
    "conditions": "衡量從高峰到谷底的最大跌幅。",
    "assumptions": "使用同一頻率與同一價格序列。",
    "commonMistakes": [
      "只看期末報酬，忽略期間內的巨大回撤。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-chebyshev",
    "name": "Chebyshev 不等式",
    "latex": "P(|X-\\mu|\\ge k\\sigma)\\le\\frac{1}{k^2}",
    "variables": [
      {
        "symbol": "k",
        "meaning": "標準差倍數"
      },
      {
        "symbol": "\\mu",
        "meaning": "平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "標準差"
      }
    ],
    "conditions": "任何平均數與標準差存在的分配。",
    "assumptions": "μ 與 σ 存在，且 k>1。",
    "commonMistakes": [
      "把 Chebyshev 的保守下界當成常態分配的精确機率。"
    ],
    "conceptId": "stat-02-02"
  },
  {
    "id": "stat-formula-market-cap-index",
    "name": "市值加權股價指數",
    "latex": "I_t^{MW}=\\frac{\\sum_i P_{i,t}Q_{i,t}}{\\sum_i P_{i,0}Q_{i,0}}\\times I_0",
    "variables": [
      {
        "symbol": "P_{i,t}",
        "meaning": "第 i 檔股票第 t 期價格"
      },
      {
        "symbol": "Q_{i,t}",
        "meaning": "第 i 檔股票第 t 期股數"
      },
      {
        "symbol": "I_0",
        "meaning": "基期指數值"
      }
    ],
    "conditions": "以市值加權的股價指數。",
    "assumptions": "成分股與基期一致，股數定義固定。",
    "commonMistakes": [
      "把價格加權與市值加權混用。"
    ],
    "conceptId": "stat-03-04"
  },
  {
    "id": "stat-formula-price-weighted-index",
    "name": "價格加權股價指數",
    "latex": "I_t^{PW}=\\frac{\\sum_i P_{i,t}}{\\sum_i P_{i,0}}\\times I_0",
    "variables": [
      {
        "symbol": "P_{i,t}",
        "meaning": "第 i 檔股票第 t 期價格"
      },
      {
        "symbol": "I_0",
        "meaning": "基期指數值"
      }
    ],
    "conditions": "以股價加權的指數。",
    "assumptions": "需以除數處理分割與成分股變動。",
    "commonMistakes": [
      "股票分割後未調整除數，指數會跳動。"
    ],
    "conceptId": "stat-03-04"
  },
  {
    "id": "stat-formula-index-divisor",
    "name": "指數除數調整",
    "latex": "Divisor_{new}=Divisor_{old}\\times\\frac{\\sum_i P_{i,after}}{\\sum_i P_{i,before}}",
    "variables": [
      {
        "symbol": "Divisor_{old}",
        "meaning": "事件前除數"
      },
      {
        "symbol": "\\sum_i P_{i,after}",
        "meaning": "事件後價格和"
      },
      {
        "symbol": "\\sum_i P_{i,before}",
        "meaning": "事件前價格和"
      }
    ],
    "conditions": "成分股或價格事件造成指數連續性改變時。",
    "assumptions": "事件前後指數值應相同。",
    "commonMistakes": [
      "把除數當成經濟指標，或事件後忘記調整。"
    ],
    "conceptId": "stat-03-04"
  },
  {
    "id": "stat-formula-total-return-index",
    "name": "總報酬指數報酬",
    "latex": "R_t^{TR}=\\frac{I_t^{TR}-I_{t-1}^{TR}}{I_{t-1}^{TR}}",
    "variables": [
      {
        "symbol": "I_t^{TR}",
        "meaning": "第 t 期總報酬指數"
      },
      {
        "symbol": "I_{t-1}^{TR}",
        "meaning": "第 t−1 期總報酬指數"
      }
    ],
    "conditions": "比較含股利再投資的總報酬。",
    "assumptions": "股利以指數方法再投資。",
    "commonMistakes": [
      "用價格指數報酬與總報酬基金比較。"
    ],
    "conceptId": "stat-03-04"
  },
  {
    "id": "stat-formula-quarterly-annualized",
    "name": "季增率年化",
    "latex": "g_{annual}=(1+g_Q)^4-1",
    "variables": [
      {
        "symbol": "g_Q",
        "meaning": "季增率"
      },
      {
        "symbol": "g_{annual}",
        "meaning": "年化成長率"
      }
    ],
    "conditions": "由季增率年化，假設四季成長率可複製。",
    "assumptions": "季節性已調整，成長率為複利。",
    "commonMistakes": [
      "把季增率直接乘 4，忽略複利。"
    ],
    "conceptId": "stat-03-03"
  },
  {
    "id": "stat-formula-mvp-weights",
    "name": "最小變異數組合權重",
    "latex": "w_A=\\frac{\\sigma_B^2-\\rho\\sigma_A\\sigma_B}{\\sigma_A^2+\\sigma_B^2-2\\rho\\sigma_A\\sigma_B}",
    "variables": [
      {
        "symbol": "\\sigma_A",
        "meaning": "A 資產標準差"
      },
      {
        "symbol": "\\sigma_B",
        "meaning": "B 資產標準差"
      },
      {
        "symbol": "\\rho",
        "meaning": "兩資產相關係數"
      }
    ],
    "conditions": "兩資產、允許放空且無交易成本。",
    "assumptions": "以變異數最小為目標，不考慮期望報酬。",
    "commonMistakes": [
      "把 MVP 權重當成最大報酬組合。"
    ],
    "conceptId": "stat-05-04"
  },
  {
    "id": "stat-formula-perfect-hedge-weight",
    "name": "完全避險組合權重",
    "latex": "w_A=\\frac{\\sigma_B}{\\sigma_A+\\sigma_B},\\quad \\sigma_p=0\\quad(\\rho=-1)",
    "variables": [
      {
        "symbol": "\\sigma_A",
        "meaning": "A 資產標準差"
      },
      {
        "symbol": "\\sigma_B",
        "meaning": "B 資產標準差"
      }
    ],
    "conditions": "ρ=−1；權重介於 0 與 1，不需放空。",
    "assumptions": "無交易成本；ρ=+1 才需要放空才能完全避險。",
    "commonMistakes": [
      "在 ρ≠−1 時仍宣稱可完全避險。"
    ],
    "conceptId": "stat-05-04"
  },
  {
    "id": "stat-formula-equal-weight-variance",
    "name": "等權重組合變異數",
    "latex": "\\sigma_p^2=\\frac{1}{n}\\bar{\\sigma}^2+\\left(1-\\frac{1}{n}\\right)\\bar{\\sigma}_{ij}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "資產數量"
      },
      {
        "symbol": "\\bar{\\sigma}^2",
        "meaning": "平均變異數"
      },
      {
        "symbol": "\\bar{\\sigma}_{ij}",
        "meaning": "平均共變異數"
      }
    ],
    "conditions": "n 資產等權重組合。",
    "assumptions": "平均變異數與平均共變異數固定。",
    "commonMistakes": [
      "以為 n 越大組合風險一定降到 0。"
    ],
    "conceptId": "stat-05-04"
  },
  {
    "id": "stat-formula-wiener-process",
    "name": "Wiener 過程",
    "latex": "W_t-W_s\\sim N(0,t-s),\\quad \\operatorname{Var}(W_t)=t",
    "variables": [
      {
        "symbol": "W_t",
        "meaning": "第 t 期 Wiener 過程值"
      },
      {
        "symbol": "t",
        "meaning": "時間"
      },
      {
        "symbol": "s",
        "meaning": "較早時間"
      }
    ],
    "conditions": "連續時間隨機漫步。",
    "assumptions": "增量獨立且常態。",
    "commonMistakes": [
      "把 Wiener 過程當成可微的平滑函數。"
    ],
    "conceptId": "stat-06-03"
  },
  {
    "id": "stat-formula-gbm",
    "name": "幾何布朗運動",
    "latex": "dS_t=\\mu S_tdt+\\sigma S_tdW_t,\\qquad S_t=S_0\\exp\\left[\\left(\\mu-\\frac{\\sigma^2}{2}\\right)t+\\sigma W_t\\right]",
    "variables": [
      {
        "symbol": "S_t",
        "meaning": "第 t 期資產價格"
      },
      {
        "symbol": "\\mu",
        "meaning": "漂移率"
      },
      {
        "symbol": "\\sigma",
        "meaning": "波動率"
      },
      {
        "symbol": "W_t",
        "meaning": "Wiener 過程"
      }
    ],
    "conditions": "股價或資產價格的連續時間模型。",
    "assumptions": "報酬獨立、波動度固定、無跳躍。",
    "commonMistakes": [
      "把 GBM 的 μ 直接當成期望算術報酬；漂移項需扣 σ²/2。"
    ],
    "conceptId": "stat-06-03"
  },
  {
    "id": "stat-formula-chi-square-variance",
    "name": "單母體變異數卡方檢定",
    "latex": "\\chi^2=\\frac{(n-1)s^2}{\\sigma_0^2}\\sim\\chi^2_{n-1}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "s^2",
        "meaning": "樣本變異數"
      },
      {
        "symbol": "\\sigma_0^2",
        "meaning": "虛無假設的母體變異數"
      }
    ],
    "conditions": "常態母體下檢定單一母體變異數。",
    "assumptions": "母體近似常態、樣本獨立。",
    "commonMistakes": [
      "非常態資料仍直接用卡方變異數檢定。"
    ],
    "conceptId": "stat-08-02"
  },
  {
    "id": "stat-formula-two-proportion",
    "name": "兩比例檢定",
    "latex": "Z=\\frac{\\hat p_1-\\hat p_2}{\\sqrt{\\hat p(1-\\hat p)(1/n_1+1/n_2)}},\\quad \\hat p=\\frac{x_1+x_2}{n_1+n_2}",
    "variables": [
      {
        "symbol": "\\hat p_1",
        "meaning": "第一組樣本比例"
      },
      {
        "symbol": "\\hat p_2",
        "meaning": "第二組樣本比例"
      },
      {
        "symbol": "n_1,n_2",
        "meaning": "兩組樣本數"
      },
      {
        "symbol": "\\hat p",
        "meaning": "合併比例"
      }
    ],
    "conditions": "比較兩個獨立樣本比例。",
    "assumptions": "樣本夠大，各組成功與失敗次數足夠。",
    "commonMistakes": [
      "用未合併的標準誤或忽略小樣本精確檢定。"
    ],
    "conceptId": "stat-08-02"
  },
  {
    "id": "stat-formula-chi-square-goodness",
    "name": "卡方適合度與獨立性檢定",
    "latex": "\\chi^2=\\sum_i\\frac{(O_i-E_i)^2}{E_i}",
    "variables": [
      {
        "symbol": "O",
        "meaning": "觀察次數（observed frequency）"
      },
      {
        "symbol": "E",
        "meaning": "期望次數（expected frequency）"
      }
    ],
    "conditions": "適合度或獨立性檢定。",
    "assumptions": "期望次數不能太小，樣本獨立。",
    "commonMistakes": [
      "期望次數太小仍用卡方近似。"
    ],
    "conceptId": "stat-08-02"
  },
  {
    "id": "stat-formula-jarque-bera",
    "name": "Jarque-Bera 常態性檢定",
    "latex": "JB=\\frac{n}{6}\\left(S^2+\\frac{(K_{\\text{raw}}-3)^2}{4}\\right)\\sim\\chi^2_2",
    "variables": [
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "S",
        "meaning": "偏態"
      },
      {
        "symbol": "K_{\\text{raw}}",
        "meaning": "原始峰態（常態為 3）"
      }
    ],
    "conditions": "檢定資料是否近似常態。",
    "assumptions": "虛無假設為常態；大樣本下漸近卡方。",
    "commonMistakes": [
      "把 JB 顯著直接解讀為資料一定非常態或模型失效。"
    ],
    "conceptId": "stat-08-03"
  },
  {
    "id": "stat-formula-coefficient-t",
    "name": "迴歸係數 t 檢定",
    "latex": "t=\\frac{\\hat\\beta_1-\\beta_{1,0}}{\\mathrm{SE}(\\hat\\beta_1)}\\sim t_{n-2}",
    "variables": [
      {
        "symbol": "\\hat\\beta_1",
        "meaning": "斜率估計值"
      },
      {
        "symbol": "\\beta_{1,0}",
        "meaning": "虛無假設的斜率"
      },
      {
        "symbol": "\\mathrm{SE}(\\hat\\beta_1)",
        "meaning": "斜率標準誤"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "簡單線性迴歸斜率檢定。",
    "assumptions": "誤差常態、同質變異、獨立。",
    "commonMistakes": [
      "用常態臨界值取代小樣本 t 臨界值。"
    ],
    "conceptId": "stat-09-02"
  },
  {
    "id": "stat-formula-coefficient-ci",
    "name": "迴歸係數信賴區間",
    "latex": "\\hat\\beta_1\\pm t_{\\alpha/2,n-2}\\mathrm{SE}(\\hat\\beta_1)",
    "variables": [
      {
        "symbol": "\\hat\\beta_1",
        "meaning": "斜率估計值"
      },
      {
        "symbol": "t_{\\alpha/2,n-2}",
        "meaning": "t 臨界值"
      },
      {
        "symbol": "\\mathrm{SE}(\\hat\\beta_1)",
        "meaning": "斜率標準誤"
      }
    ],
    "conditions": "斜率信賴區間。",
    "assumptions": "迴歸誤差假設成立。",
    "commonMistakes": [
      "區間含 0 仍宣稱斜率顯著。"
    ],
    "conceptId": "stat-09-02"
  },
  {
    "id": "stat-formula-min-var-hedge-ratio",
    "name": "最小變異數避險比率",
    "latex": "h^*=\\frac{\\operatorname{Cov}(\\Delta S,\\Delta F)}{\\operatorname{Var}(\\Delta F)}=\\rho\\frac{\\sigma_S}{\\sigma_F}",
    "variables": [
      {
        "symbol": "\\Delta S",
        "meaning": "現貨價格變動"
      },
      {
        "symbol": "\\Delta F",
        "meaning": "期貨價格變動"
      },
      {
        "symbol": "\\rho",
        "meaning": "現貨與期貨相關係數"
      },
      {
        "symbol": "\\sigma_S",
        "meaning": "現貨標準差"
      },
      {
        "symbol": "\\sigma_F",
        "meaning": "期貨標準差"
      }
    ],
    "conditions": "最小變異數避險。",
    "assumptions": "現貨與期貨報酬穩定、無交易成本。",
    "commonMistakes": [
      "把避險比率當成 1，忽略現貨與期貨波動差異。"
    ],
    "conceptId": "stat-09-04"
  },
  {
    "id": "stat-formula-hedge-effectiveness",
    "name": "避險效果",
    "latex": "HE=1-\\frac{\\operatorname{Var}(\\Delta S-h^*\\Delta F)}{\\operatorname{Var}(\\Delta S)}=\\rho^2",
    "variables": [
      {
        "symbol": "HE",
        "meaning": "避險效果"
      },
      {
        "symbol": "\\Delta S",
        "meaning": "現貨價格變動"
      },
      {
        "symbol": "\\Delta F",
        "meaning": "期貨價格變動"
      },
      {
        "symbol": "h^*",
        "meaning": "最適避險比率"
      },
      {
        "symbol": "\\rho",
        "meaning": "相關係數"
      }
    ],
    "conditions": "衡量避險後變異數下降比例。",
    "assumptions": "使用同一期間與頻率估計。",
    "commonMistakes": [
      "把避險效果與避險損益混淆。"
    ],
    "conceptId": "stat-09-04"
  },
  {
    "id": "stat-formula-overall-f-r2",
    "name": "整體 F 檢定（R² 形式）",
    "latex": "F=\\frac{R^2/k}{(1-R^2)/(n-k-1)}",
    "variables": [
      {
        "symbol": "R^2",
        "meaning": "判定係數"
      },
      {
        "symbol": "k",
        "meaning": "自變數個數"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "整體 F 檢定的 R² 形式。",
    "assumptions": "含截距、誤差同質變異。",
    "commonMistakes": [
      "把整體 F 顯著解讀為每個係數都顯著。"
    ],
    "conceptId": "stat-10-02"
  },
  {
    "id": "stat-formula-breusch-pagan",
    "name": "Breusch-Pagan 異質變異檢定",
    "latex": "LM=nR^2\\sim\\chi^2_k",
    "variables": [
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "R^2",
        "meaning": "輔助迴歸的判定係數"
      },
      {
        "symbol": "k",
        "meaning": "自變數個數"
      }
    ],
    "conditions": "Breusch-Pagan 異質變異檢定。",
    "assumptions": "輔助迴歸使用殘差平方。",
    "commonMistakes": [
      "把 LM 檢定當成係數顯著性檢定。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-white",
    "name": "White 異質變異檢定",
    "latex": "LM_{W}=nR^2\\sim\\chi^2_{k(k+3)/2}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "R^2",
        "meaning": "輔助迴歸的判定係數"
      },
      {
        "symbol": "k",
        "meaning": "自變數個數"
      }
    ],
    "conditions": "White 異質變異檢定。",
    "assumptions": "輔助迴歸含平方項與交叉項。",
    "commonMistakes": [
      "自由度算錯，或把 White 檢定用在小樣本。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-durbin-watson",
    "name": "Durbin-Watson 統計量",
    "latex": "DW=\\frac{\\sum_{t=2}^{T}(e_t-e_{t-1})^2}{\\sum_{t=1}^{T}e_t^2}\\approx2(1-r_1)",
    "variables": [
      {
        "symbol": "e_t",
        "meaning": "第 t 期殘差"
      },
      {
        "symbol": "T",
        "meaning": "樣本期間"
      },
      {
        "symbol": "r_1",
        "meaning": "一階自我相關係數"
      }
    ],
    "conditions": "一階自我相關檢定。",
    "assumptions": "含截距、誤差常態；不適用高階自我相關。",
    "commonMistakes": [
      "把 DW 接近 0 當成無自我相關；無自我相關是接近 2。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-ewma",
    "name": "EWMA 波動度",
    "latex": "\\sigma_t^2=\\lambda\\sigma_{t-1}^2+(1-\\lambda)r_{t-1}^2",
    "variables": [
      {
        "symbol": "\\lambda",
        "meaning": "衰減係數"
      },
      {
        "symbol": "\\sigma_t^2",
        "meaning": "第 t 期變異數"
      },
      {
        "symbol": "r_{t-1}",
        "meaning": "第 t−1 期報酬"
      }
    ],
    "conditions": "短期波動度追蹤。",
    "assumptions": "λ 固定，報酬平均近似 0。",
    "commonMistakes": [
      "把 EWMA 當成有長期平均的 GARCH。"
    ],
    "conceptId": "stat-11-03"
  },
  {
    "id": "stat-formula-garch-long-run",
    "name": "GARCH 長期變異數",
    "latex": "\\sigma^2=\\frac{\\omega}{1-\\alpha-\\beta},\\quad \\alpha+\\beta<1",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "長期變異數成分"
      },
      {
        "symbol": "\\alpha",
        "meaning": "衝擊係數"
      },
      {
        "symbol": "\\beta",
        "meaning": "持續性係數"
      }
    ],
    "conditions": "GARCH(1,1) 長期變異數。",
    "assumptions": "α+β<1，模型平穩。",
    "commonMistakes": [
      "在 α+β≥1 時仍使用長期變異數公式。"
    ],
    "conceptId": "stat-11-03"
  },
  {
    "id": "stat-formula-cointegration",
    "name": "共整合關係",
    "latex": "y_t=\\alpha+\\beta x_t+u_t,\\quad u_t\\sim I(0)",
    "variables": [
      {
        "symbol": "y_t",
        "meaning": "第 t 期序列"
      },
      {
        "symbol": "x_t",
        "meaning": "第 t 期另一個序列"
      },
      {
        "symbol": "u_t",
        "meaning": "平穩殘差"
      },
      {
        "symbol": "\\alpha",
        "meaning": "截距"
      },
      {
        "symbol": "\\beta",
        "meaning": "長期係數"
      }
    ],
    "conditions": "兩個非平穩序列存在平穩線性組合。",
    "assumptions": "序列為 I(1)，共整合關係穩定。",
    "commonMistakes": [
      "把高度相關的趨勢序列直接當成共整合。"
    ],
    "conceptId": "stat-11-01"
  },
  {
    "id": "stat-formula-portfolio-var",
    "name": "投資組合參數法 VaR",
    "latex": "VaR_p=z_\\alpha V_0\\sqrt{\\mathbf{w}^T\\Sigma\\mathbf{w}}",
    "variables": [
      {
        "symbol": "z_\\alpha",
        "meaning": "標準常態分位數"
      },
      {
        "symbol": "V_0",
        "meaning": "組合初始價值"
      },
      {
        "symbol": "\\mathbf{w}",
        "meaning": "權重向量"
      },
      {
        "symbol": "\\Sigma",
        "meaning": "共變異數矩陣"
      }
    ],
    "conditions": "常態假設、平均報酬為 0 的參數法組合 VaR。",
    "assumptions": "報酬常態、權重與共變異數矩陣穩定。",
    "commonMistakes": [
      "忽略平均報酬或直接把個別 VaR 相加。"
    ],
    "conceptId": "stat-12-01"
  },
  {
    "id": "stat-formula-backtest-rate",
    "name": "VaR 回溯測試穿透率",
    "latex": "\\hat\\pi=\\frac{x}{T},\\qquad E[x]=(1-\\alpha)T",
    "variables": [
      {
        "symbol": "x",
        "meaning": "穿透次數"
      },
      {
        "symbol": "T",
        "meaning": "觀察期間"
      },
      {
        "symbol": "\\alpha",
        "meaning": "信賴水準"
      }
    ],
    "conditions": "VaR 回溯測試的穿透率。",
    "assumptions": "觀察期間與持有期間一致。",
    "commonMistakes": [
      "只看穿透次數，不看穿透是否集中。"
    ],
    "conceptId": "stat-12-01"
  },
  {
    "id": "stat-formula-kupiec-pof",
    "name": "Kupiec POF 檢定",
    "latex": "LR=-2\\ln\\frac{(1-p)^{T-x}p^x}{(1-\\hat\\pi)^{T-x}\\hat\\pi^x}\\sim\\chi^2_1,\\quad p=1-\\alpha",
    "variables": [
      {
        "symbol": "p",
        "meaning": "預期失敗率（p=1−α）"
      },
      {
        "symbol": "T",
        "meaning": "觀察期間"
      },
      {
        "symbol": "x",
        "meaning": "穿透次數"
      },
      {
        "symbol": "\\hat\\pi",
        "meaning": "實際穿透率"
      }
    ],
    "conditions": "Kupiec 比例失敗檢定。",
    "assumptions": "穿透次數獨立、VaR 模型固定。",
    "commonMistakes": [
      "把不拒絕 POF 當成模型一定正確。"
    ],
    "conceptId": "stat-12-01"
  },
  {
    "id": "stat-formula-tracking-error",
    "name": "追蹤誤差",
    "latex": "TE=\\sigma(R_p-R_b)",
    "variables": [
      {
        "symbol": "R_p",
        "meaning": "投資組合報酬"
      },
      {
        "symbol": "R_b",
        "meaning": "基準報酬"
      },
      {
        "symbol": "\\sigma",
        "meaning": "標準差"
      }
    ],
    "conditions": "衡量主動報酬的波動。",
    "assumptions": "組合與基準報酬頻率一致。",
    "commonMistakes": [
      "把追蹤誤差與總標準差混用。"
    ],
    "conceptId": "stat-12-03"
  },
  {
    "id": "stat-formula-hypergeometric",
    "name": "超幾何分配",
    "latex": "P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}",
    "variables": [
      {
        "symbol": "N",
        "meaning": "母體總數"
      },
      {
        "symbol": "K",
        "meaning": "母體中具有特徵的個數"
      },
      {
        "symbol": "n",
        "meaning": "抽樣個數"
      },
      {
        "symbol": "k",
        "meaning": "抽到的特徵個數"
      }
    ],
    "conditions": "有限母體、不放回抽樣。",
    "assumptions": "母體有限，抽樣不放回。",
    "commonMistakes": [
      "把不放回抽樣誤用二項分配。"
    ],
    "conceptId": "stat-06-04"
  },
  {
    "id": "stat-formula-geometric",
    "name": "幾何分配",
    "latex": "P(X=k)=(1-p)^{k-1}p",
    "variables": [
      {
        "symbol": "p",
        "meaning": "每次試驗成功機率"
      },
      {
        "symbol": "k",
        "meaning": "首次成功所需的試驗次數"
      }
    ],
    "conditions": "獨立伯努利試驗中，首次成功的等待次數。",
    "assumptions": "每次試驗獨立、成功機率固定。",
    "commonMistakes": [
      "把「試驗次數」與「失敗次數」的定義混用。"
    ],
    "conceptId": "stat-06-04"
  },
  {
    "id": "stat-formula-negative-binomial",
    "name": "負二項分配",
    "latex": "P(X=k)=\\binom{k-1}{r-1}p^r(1-p)^{k-r}",
    "variables": [
      {
        "symbol": "r",
        "meaning": "目標成功次數"
      },
      {
        "symbol": "p",
        "meaning": "每次試驗成功機率"
      },
      {
        "symbol": "k",
        "meaning": "第 r 次成功所需的試驗次數"
      }
    ],
    "conditions": "獨立伯努利試驗中，第 r 次成功的等待次數。",
    "assumptions": "每次試驗獨立、成功機率固定。",
    "commonMistakes": [
      "把試驗次數公式與失敗次數公式混用。"
    ],
    "conceptId": "stat-06-04"
  },
  {
    "id": "stat-formula-multinomial",
    "name": "多項分配",
    "latex": "P(N_1=n_1,\\ldots,N_k=n_k)=\\frac{n!}{n_1!\\cdots n_k!}p_1^{n_1}\\cdots p_k^{n_k}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "試驗總次數"
      },
      {
        "symbol": "n_i",
        "meaning": "第 i 類次數"
      },
      {
        "symbol": "p_i",
        "meaning": "第 i 類機率"
      }
    ],
    "conditions": "多類別計數的聯合分配。",
    "assumptions": "各次試驗獨立、各類機率固定。",
    "commonMistakes": [
      "忘記 (sum n_i=n) 與 (sum p_i=1)。"
    ],
    "conceptId": "stat-06-04"
  },
  {
    "id": "stat-formula-beta-binomial",
    "name": "Beta-binomial 分配",
    "latex": "P(X=k)=\\binom{n}{k}\\frac{B(k+\\alpha,n-k+\\beta)}{B(\\alpha,\\beta)}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "試驗次數"
      },
      {
        "symbol": "k",
        "meaning": "成功次數"
      },
      {
        "symbol": "\\alpha,\\beta",
        "meaning": "Beta 先驗參數"
      }
    ],
    "conditions": "成功機率本身不固定、資料有過度離散時。",
    "assumptions": "成功機率服從 Beta(α,β)，給定 p 後服從二項分配。",
    "commonMistakes": [
      "把成功率當成固定常數，忽略過度離散。"
    ],
    "conceptId": "stat-06-04"
  },
  {
    "id": "stat-formula-gamma",
    "name": "Gamma 分配",
    "latex": "f(x)=\\frac{x^{k-1}e^{-x/\\theta}}{\\theta^k\\Gamma(k)}",
    "variables": [
      {
        "symbol": "k",
        "meaning": "形狀參數"
      },
      {
        "symbol": "\\theta",
        "meaning": "尺度參數"
      },
      {
        "symbol": "x",
        "meaning": "正值觀察值"
      }
    ],
    "conditions": "正值、右偏的連續資料；多個指數等待時間的推廣。",
    "assumptions": "x>0，k>0、θ>0；注意 shape-scale 與 shape-rate 的差異。",
    "commonMistakes": [
      "把尺度參數 θ 與 rate 參數 β 混用。"
    ],
    "conceptId": "stat-06-05"
  },
  {
    "id": "stat-formula-beta-distribution",
    "name": "Beta 分配",
    "latex": "f(x)=\\frac{x^{\\alpha-1}(1-x)^{\\beta-1}}{B(\\alpha,\\beta)}",
    "variables": [
      {
        "symbol": "\\alpha,\\beta",
        "meaning": "形狀參數"
      },
      {
        "symbol": "x",
        "meaning": "0 到 1 的比例"
      }
    ],
    "conditions": "比例、機率、成功率與貝氏先驗。",
    "assumptions": "0<x<1，α>0、β>0。",
    "commonMistakes": [
      "把 Beta 的參數當成平均數與變異數。"
    ],
    "conceptId": "stat-06-05"
  },
  {
    "id": "stat-formula-weibull",
    "name": "Weibull 分配",
    "latex": "f(t)=\\frac{k}{\\lambda}\\left(\\frac{t}{\\lambda}\\right)^{k-1}e^{-(t/\\lambda)^k}",
    "variables": [
      {
        "symbol": "k",
        "meaning": "形狀參數"
      },
      {
        "symbol": "\\lambda",
        "meaning": "尺度參數"
      },
      {
        "symbol": "t",
        "meaning": "時間或壽命"
      }
    ],
    "conditions": "壽命、可靠度與時間到故障。",
    "assumptions": "t≥0，k>0、λ>0；k<1 風險遞減、k=1 固定、k>1 遞增。",
    "commonMistakes": [
      "把 Weibull 當成對稱分配，套用常態法則。"
    ],
    "conceptId": "stat-06-05"
  },
  {
    "id": "stat-formula-cauchy",
    "name": "Cauchy 分配",
    "latex": "f(x)=\\frac{1}{\\pi s\\left[1+\\left(\\frac{x-\\mu}{s}\\right)^2\\right]}",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "位置參數"
      },
      {
        "symbol": "s",
        "meaning": "尺度參數"
      },
      {
        "symbol": "x",
        "meaning": "觀察值"
      }
    ],
    "conditions": "厚尾、對稱資料；t(1) 的特例。",
    "assumptions": "平均數與變異數不存在。",
    "commonMistakes": [
      "用樣本平均與標準差描述 Cauchy 資料。"
    ],
    "conceptId": "stat-06-05"
  },
  {
    "id": "stat-formula-pareto",
    "name": "Pareto 分配",
    "latex": "f(x)=\\frac{\\alpha x_m^\\alpha}{x^{\\alpha+1}}",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "尾指數"
      },
      {
        "symbol": "x_m",
        "meaning": "最小值"
      },
      {
        "symbol": "x",
        "meaning": "觀察值"
      }
    ],
    "conditions": "極端損失、冪律與 80/20 法則。",
    "assumptions": "x≥x_m，α>0；平均只在 α>1 存在，變異數只在 α>2 存在。",
    "commonMistakes": [
      "在 α≤2 時仍用樣本變異數估計風險。"
    ],
    "conceptId": "stat-06-05"
  },
  {
    "id": "stat-formula-t-squared-f",
    "name": "t 與 F 的關係",
    "latex": "T_\\nu^2\\sim F_{1,\\nu}",
    "variables": [
      {
        "symbol": "T_\\nu",
        "meaning": "自由度 ν 的 t 統計量"
      },
      {
        "symbol": "\\nu",
        "meaning": "自由度"
      }
    ],
    "conditions": "雙尾 t 檢定與單因子 F 檢定的等價關係。",
    "assumptions": "t 分配與 F 分配皆由常態、卡方變數組成。",
    "commonMistakes": [
      "把 t 統計量直接當成 F 統計量，忽略平方。"
    ],
    "conceptId": "stat-07-05"
  },
  {
    "id": "stat-formula-noncentrality",
    "name": "非中心參數",
    "latex": "\\lambda=\\frac{n(\\mu-\\mu_0)^2}{\\sigma^2}",
    "variables": [
      {
        "symbol": "n",
        "meaning": "樣本數"
      },
      {
        "symbol": "\\mu",
        "meaning": "真實母體平均數"
      },
      {
        "symbol": "\\mu_0",
        "meaning": "虛無假設平均數"
      },
      {
        "symbol": "\\sigma^2",
        "meaning": "母體變異數"
      }
    ],
    "conditions": "單樣本平均數檢定的檢定力與樣本數計算。",
    "assumptions": "母體常態或大樣本；效果大小與變異數已知。",
    "commonMistakes": [
      "把非中心參數當成檢定統計量本身。"
    ],
    "conceptId": "stat-07-05"
  },
  {
    "id": "stat-formula-design-effect",
    "name": "設計效果",
    "latex": "\\mathrm{DEFF}=\\frac{\\operatorname{Var}_{\\text{complex}}}{\\operatorname{Var}_{\\text{SRS}}},\\quad n_{\\text{eff}}=\\frac{n}{\\mathrm{DEFF}}",
    "variables": [
      {
        "symbol": "\\operatorname{Var}_{\\text{complex}}",
        "meaning": "複雜抽樣的變異數"
      },
      {
        "symbol": "\\operatorname{Var}_{\\text{SRS}}",
        "meaning": "簡單隨機抽樣的變異數"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "分層、集群、加權等複雜抽樣。",
    "assumptions": "以簡單隨機抽樣為基準比較變異數。",
    "commonMistakes": [
      "把 DEFF 當成無條件大於 1；分層設計可能小於 1。"
    ],
    "conceptId": "stat-07-01"
  },
  {
    "id": "stat-formula-bootstrap-se",
    "name": "Bootstrap 標準誤",
    "latex": "\\widehat{\\mathrm{SE}}_{\\text{boot}}=\\sqrt{\\frac{1}{B-1}\\sum_{b=1}^{B}\\left(\\hat\\theta_b^*-\\bar{\\hat\\theta}^*\\right)^2}",
    "variables": [
      {
        "symbol": "B",
        "meaning": "重抽樣次數"
      },
      {
        "symbol": "\\hat\\theta_b^*",
        "meaning": "第 b 次重抽樣估計值"
      },
      {
        "symbol": "\\bar{\\hat\\theta}^*",
        "meaning": "bootstrap 估計值平均"
      }
    ],
    "conditions": "估計統計量的抽樣標準誤。",
    "assumptions": "原樣本具代表性，重抽樣次數足夠。",
    "commonMistakes": [
      "把 bootstrap 標準誤當成原始資料標準差。"
    ],
    "conceptId": "stat-07-06"
  },
  {
    "id": "stat-formula-bootstrap-percentile",
    "name": "Bootstrap 百分位數信賴區間",
    "latex": "\\left[q_{\\alpha/2}^*,\\ q_{1-\\alpha/2}^*\\right]",
    "variables": [
      {
        "symbol": "q_{\\alpha/2}^*",
        "meaning": "bootstrap 分布的 α/2 分位數"
      },
      {
        "symbol": "q_{1-\\alpha/2}^*",
        "meaning": "bootstrap 分布的 1−α/2 分位數"
      }
    ],
    "conditions": "建立統計量的信賴區間。",
    "assumptions": "bootstrap 分布能代表抽樣分配。",
    "commonMistakes": [
      "把百分位數區間當成一定對稱。"
    ],
    "conceptId": "stat-07-06"
  },
  {
    "id": "stat-formula-bonferroni-fdr",
    "name": "Bonferroni 與 FDR 校正",
    "latex": "\\alpha_{\\text{Bonferroni}}=\\frac{\\alpha}{m}\\\\[8pt]p_{(i)}\\le\\frac{i}{m}\\alpha\\quad(\\text{BH-FDR})",
    "variables": [
      {
        "symbol": "\\alpha",
        "meaning": "整體顯著水準"
      },
      {
        "symbol": "m",
        "meaning": "檢定次數"
      },
      {
        "symbol": "p_{(i)}",
        "meaning": "排序後第 i 個 p 值"
      }
    ],
    "conditions": "多重比較校正。",
    "assumptions": "Bonferroni 控制 FWER；BH 控制 FDR。",
    "commonMistakes": [
      "把 FDR 當成 FWER，或忽略檢定之間的相關性。"
    ],
    "conceptId": "stat-08-04"
  },
  {
    "id": "stat-formula-wilcoxon-rank",
    "name": "Wilcoxon 符號秩與 Mann-Whitney U",
    "latex": "W_+=\\sum R_i^+\\\\[8pt]U=W-\\frac{n_1(n_1+1)}{2}",
    "variables": [
      {
        "symbol": "W_+",
        "meaning": "Wilcoxon 正秩和"
      },
      {
        "symbol": "W",
        "meaning": "Mann-Whitney 第一組秩和"
      },
      {
        "symbol": "n_1",
        "meaning": "第一組樣本數"
      },
      {
        "symbol": "U",
        "meaning": "Mann-Whitney U 統計量"
      }
    ],
    "conditions": "Wilcoxon 用成對差值；Mann-Whitney 用兩獨立組。",
    "assumptions": "觀察值獨立，分布形狀相似。",
    "commonMistakes": [
      "把 Wilcoxon 符號秩檢定與 Mann-Whitney 檢定混用。"
    ],
    "conceptId": "stat-08-04"
  },
  {
    "id": "stat-formula-kruskal-wallis",
    "name": "Kruskal-Wallis 檢定",
    "latex": "H=\\frac{12}{N(N+1)}\\sum_{i=1}^{k}n_i\\left(\\bar R_i-\\frac{N+1}{2}\\right)^2",
    "variables": [
      {
        "symbol": "N",
        "meaning": "總樣本數"
      },
      {
        "symbol": "k",
        "meaning": "組數"
      },
      {
        "symbol": "n_i",
        "meaning": "第 i 組樣本數"
      },
      {
        "symbol": "\\bar R_i",
        "meaning": "第 i 組平均秩"
      }
    ],
    "conditions": "三組以上分布位置的無母數檢定。",
    "assumptions": "各組獨立，分布形狀相似。",
    "commonMistakes": [
      "把 Kruskal-Wallis 當成中位數相等的精確檢定。"
    ],
    "conceptId": "stat-08-04"
  },
  {
    "id": "stat-formula-cooks-distance",
    "name": "Cook's distance",
    "latex": "D_i=\\frac{e_i^2}{p s^2}\\frac{h_i}{(1-h_i)^2}",
    "variables": [
      {
        "symbol": "e_i",
        "meaning": "第 i 個殘差"
      },
      {
        "symbol": "p",
        "meaning": "參數個數"
      },
      {
        "symbol": "s^2",
        "meaning": "殘差變異數"
      },
      {
        "symbol": "h_i",
        "meaning": "槓桿值"
      }
    ],
    "conditions": "找出對迴歸係數影響大的觀察點。",
    "assumptions": "迴歸模型已估計，殘差與槓桿值可得。",
    "commonMistakes": [
      "只看殘差大小，忽略高槓桿點。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-reset",
    "name": "RESET 檢定",
    "latex": "y=\\beta_0+\\beta_1x+\\gamma_1\\hat y^2+\\gamma_2\\hat y^3+u",
    "variables": [
      {
        "symbol": "\\hat y",
        "meaning": "配適值"
      },
      {
        "symbol": "\\gamma_1,\\gamma_2",
        "meaning": "高次項係數"
      }
    ],
    "conditions": "檢定迴歸函數形式是否設定錯誤。",
    "assumptions": "虛無假設為 γ1=γ2=0。",
    "commonMistakes": [
      "把 RESET 顯著直接解讀為特定非線性形式。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-chow",
    "name": "Chow 檢定",
    "latex": "F=\\frac{(SSE_R-SSE_U)/(k+1)}{SSE_U/(n-2k-2)}",
    "variables": [
      {
        "symbol": "SSE_R",
        "meaning": "受限模型殘差平方和"
      },
      {
        "symbol": "SSE_U",
        "meaning": "不受限模型殘差平方和"
      },
      {
        "symbol": "k",
        "meaning": "自變數個數"
      },
      {
        "symbol": "n",
        "meaning": "總樣本數"
      }
    ],
    "conditions": "檢定不同期間或群組的迴歸係數是否相同。",
    "assumptions": "兩段資料獨立、誤差同質變異。",
    "commonMistakes": [
      "在變異數不同或樣本重疊時直接使用。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-newey-west",
    "name": "Newey-West HAC 標準誤",
    "latex": "\\hat{\\operatorname{Var}}(\\hat\\beta)=(\\mathbf{X}^T\\mathbf{X})^{-1}\\hat\\Omega_{\\text{HAC}}(\\mathbf{X}^T\\mathbf{X})^{-1}",
    "variables": [
      {
        "symbol": "\\hat\\Omega_{\\text{HAC}}",
        "meaning": "Newey-West HAC 共變異數矩陣"
      },
      {
        "symbol": "\\mathbf{X}",
        "meaning": "自變數矩陣"
      }
    ],
    "conditions": "異質變異與自我相關下的穩健標準誤。",
    "assumptions": "需選擇落後期數 m；樣本足夠。",
    "commonMistakes": [
      "落後期數選太短或太長，導致標準誤偏差。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-ar1-long-run",
    "name": "AR(1) 長期均值與半衰期",
    "latex": "E(Y)=\\frac{c}{1-\\phi},\\quad h=\\frac{\\ln(0.5)}{\\ln(\\phi)}",
    "variables": [
      {
        "symbol": "c",
        "meaning": "常數項"
      },
      {
        "symbol": "\\phi",
        "meaning": "AR(1) 係數"
      },
      {
        "symbol": "h",
        "meaning": "半衰期"
      }
    ],
    "conditions": "平穩 AR(1) 的長期均值與衝擊衰減速度。",
    "assumptions": "|φ|<1。",
    "commonMistakes": [
      "在 φ≥1 時仍使用長期均值公式。"
    ],
    "conceptId": "stat-11-02"
  },
  {
    "id": "stat-formula-garch-forecast",
    "name": "GARCH(1,1) 預測",
    "latex": "\\sigma_{t+1}^2=\\omega+\\alpha\\epsilon_t^2+\\beta\\sigma_t^2\\\\[8pt]\\sigma_{t+h}^2=\\sigma^2+(\\alpha+\\beta)^{h-1}(\\sigma_{t+1}^2-\\sigma^2)",
    "variables": [
      {
        "symbol": "\\omega",
        "meaning": "長期變異數成分"
      },
      {
        "symbol": "\\alpha",
        "meaning": "衝擊係數"
      },
      {
        "symbol": "\\beta",
        "meaning": "持續性係數"
      },
      {
        "symbol": "h",
        "meaning": "預測期數"
      }
    ],
    "conditions": "預測下一期與多期變異數。",
    "assumptions": "α+β<1，模型平穩。",
    "commonMistakes": [
      "忽略 α+β 接近 1 時預測衰減很慢。"
    ],
    "conceptId": "stat-11-03"
  },
  {
    "id": "stat-formula-component-var",
    "name": "Component 與 Marginal VaR",
    "latex": "MVaR_i=z_\\alpha\\frac{(\\Sigma w)_i}{\\sqrt{w^T\\Sigma w}},\\quad CompVaR_i=w_iMVaR_i",
    "variables": [
      {
        "symbol": "z_\\alpha",
        "meaning": "標準常態分位數"
      },
      {
        "symbol": "\\Sigma",
        "meaning": "共變異數矩陣"
      },
      {
        "symbol": "w",
        "meaning": "權重向量"
      },
      {
        "symbol": "MVaR_i",
        "meaning": "邊際 VaR"
      },
      {
        "symbol": "CompVaR_i",
        "meaning": "成分 VaR"
      }
    ],
    "conditions": "分解組合 VaR 的資產風險貢獻。",
    "assumptions": "常態假設、組合 VaR 可微。",
    "commonMistakes": [
      "把 Component VaR 當成個別資產的獨立 VaR。"
    ],
    "conceptId": "stat-12-01"
  },
  {
    "id": "stat-formula-christoffersen",
    "name": "Christoffersen 獨立性檢定",
    "latex": "LR_{\\text{ind}}=-2\\ln\\frac{(1-\\pi)^{n_{00}+n_{10}}\\pi^{n_{01}+n_{11}}}{(1-\\pi_0)^{n_{00}}\\pi_0^{n_{01}}(1-\\pi_1)^{n_{10}}\\pi_1^{n_{11}}}",
    "variables": [
      {
        "symbol": "n_{ij}",
        "meaning": "穿透狀態轉移次數"
      },
      {
        "symbol": "\\pi",
        "meaning": "整體穿透率"
      },
      {
        "symbol": "\\pi_0,\\pi_1",
        "meaning": "前一期無／有穿透時的穿透率"
      }
    ],
    "conditions": "檢查 VaR 穿透是否獨立、是否叢聚。",
    "assumptions": "穿透序列可分成 00、01、10、11。",
    "commonMistakes": [
      "只看 Kupiec 次數，忽略穿透叢聚。"
    ],
    "conceptId": "stat-12-01"
  },
  {
    "id": "stat-formula-gpd",
    "name": "廣義 Pareto 分配（GPD）",
    "latex": "P(Y\\le y)=1-\\left(1+\\frac{\\xi y}{\\beta}\\right)^{-1/\\xi}\\\\[8pt]VaR_\\alpha=u+\\frac{\\beta}{\\xi}\\left[\\left(\\frac{n}{N_u}(1-\\alpha)\\right)^{-\\xi}-1\\right]",
    "variables": [
      {
        "symbol": "u",
        "meaning": "門檻"
      },
      {
        "symbol": "\\xi",
        "meaning": "尾指數"
      },
      {
        "symbol": "\\beta",
        "meaning": "尺度參數"
      },
      {
        "symbol": "N_u",
        "meaning": "超過門檻的樣本數"
      },
      {
        "symbol": "n",
        "meaning": "總樣本數"
      }
    ],
    "conditions": "極端值理論的 POT 方法。",
    "assumptions": "超過門檻的損失近似 GPD。",
    "commonMistakes": [
      "門檻選太高導致樣本不足，或太低違反 GPD 近似。"
    ],
    "conceptId": "stat-12-02"
  },
  {
    "id": "stat-formula-copula",
    "name": "高斯 Copula",
    "latex": "C(u_1,\\ldots,u_d)=\\Phi_\\Sigma\\left(\\Phi^{-1}(u_1),\\ldots,\\Phi^{-1}(u_d)\\right)",
    "variables": [
      {
        "symbol": "u_i",
        "meaning": "第 i 個變數的機率"
      },
      {
        "symbol": "\\Phi",
        "meaning": "標準常態 CDF"
      },
      {
        "symbol": "\\Phi_\\Sigma",
        "meaning": "多變量常態 CDF"
      },
      {
        "symbol": "\\Sigma",
        "meaning": "相關矩陣"
      }
    ],
    "conditions": "分離邊際分配與多變數相依結構。",
    "assumptions": "相關矩陣為正定；尾端相依可能不足。",
    "commonMistakes": [
      "把 Copula 當成單一變數的分配。"
    ],
    "conceptId": "stat-06-05"
  },
  {
    "id": "stat-formula-vol-annualized",
    "name": "年化波動度",
    "latex": "\\sigma_{\\text{annual}}=\\sigma_{\\text{daily}}\\sqrt{252}",
    "variables": [
      {
        "symbol": "\\sigma_{\\text{daily}}",
        "meaning": "日報酬標準差"
      },
      {
        "symbol": "252",
        "meaning": "一年交易日數"
      }
    ],
    "conditions": "報酬獨立同分布且一年 252 個交易日。",
    "assumptions": "無自我相關、無波動度叢聚。",
    "commonMistakes": [
      "在波動度叢聚或自我相關下仍直接乘 √252。"
    ],
    "conceptId": "stat-02-02"
  },
  {
    "id": "stat-formula-correlation-t",
    "name": "相關係數 t 檢定",
    "latex": "t=r\\sqrt{\\frac{n-2}{1-r^2}}\\sim t_{n-2}",
    "variables": [
      {
        "symbol": "r",
        "meaning": "樣本相關係數"
      },
      {
        "symbol": "n",
        "meaning": "樣本數"
      }
    ],
    "conditions": "檢定 H0:ρ=0。",
    "assumptions": "雙變數近似常態、觀察值獨立。",
    "commonMistakes": [
      "把相關顯著解讀成因果關係。"
    ],
    "conceptId": "stat-05-02"
  },
  {
    "id": "stat-formula-chi-square-independence",
    "name": "卡方獨立性期望次數與自由度",
    "latex": "E_{ij}=\\frac{R_iC_j}{n},\\quad df=(r-1)(c-1)",
    "variables": [
      {
        "symbol": "R_i",
        "meaning": "第 i 列合計"
      },
      {
        "symbol": "C_j",
        "meaning": "第 j 欄合計"
      },
      {
        "symbol": "n",
        "meaning": "總樣本數"
      },
      {
        "symbol": "r,c",
        "meaning": "列數與欄數"
      }
    ],
    "conditions": "卡方獨立性檢定。",
    "assumptions": "期望次數不能太小，觀察值獨立。",
    "commonMistakes": [
      "用觀察次數取代期望次數，或自由度算成 rc−1。"
    ],
    "conceptId": "stat-08-02"
  },
  {
    "id": "stat-formula-hedge-lots",
    "name": "避險口數",
    "latex": "N^*=\\frac{h^*Q_A}{Q_F}\\\\[8pt]N_\\beta=\\frac{\\beta V_A}{F\\times m}",
    "variables": [
      {
        "symbol": "h^*",
        "meaning": "最小變異數避險比率"
      },
      {
        "symbol": "Q_A",
        "meaning": "現貨部位數量"
      },
      {
        "symbol": "Q_F",
        "meaning": "每口期貨契約數量"
      },
      {
        "symbol": "\\beta",
        "meaning": "組合 Beta"
      },
      {
        "symbol": "V_A",
        "meaning": "組合價值"
      },
      {
        "symbol": "F",
        "meaning": "期貨指數點數"
      },
      {
        "symbol": "m",
        "meaning": "每點乘數"
      }
    ],
    "conditions": "把避險比率換算成契約口數。",
    "assumptions": "契約規格與現貨單位一致；股指期貨用 Beta 避險。",
    "commonMistakes": [
      "忘記除以契約乘數或每口契約數量。"
    ],
    "conceptId": "stat-09-04"
  },
  {
    "id": "stat-formula-fama-french",
    "name": "Fama-French 三因子迴歸",
    "latex": "R_i-R_f=\\alpha_i+\\beta_i(R_M-R_f)+s_iSMB+h_iHML+\\epsilon_i",
    "variables": [
      {
        "symbol": "R_i-R_f",
        "meaning": "資產超額報酬"
      },
      {
        "symbol": "R_M-R_f",
        "meaning": "市場超額報酬"
      },
      {
        "symbol": "SMB",
        "meaning": "規模因子"
      },
      {
        "symbol": "HML",
        "meaning": "價值因子"
      },
      {
        "symbol": "s_i,h_i",
        "meaning": "規模與價值因子曝險"
      }
    ],
    "conditions": "以三因子解釋資產報酬。",
    "assumptions": "因子報酬與殘差假設成立；係數顯著性用穩健標準誤。",
    "commonMistakes": [
      "把因子係數解讀成單一因果效果。"
    ],
    "conceptId": "stat-10-03"
  },
  {
    "id": "stat-formula-normal-es",
    "name": "常態 Expected Shortfall",
    "latex": "ES_\\alpha=\\mu+\\frac{\\sigma\\phi(z_\\alpha)}{1-\\alpha},\\quad z_\\alpha=\\Phi^{-1}(\\alpha)",
    "variables": [
      {
        "symbol": "\\mu",
        "meaning": "損失平均數"
      },
      {
        "symbol": "\\sigma",
        "meaning": "損失標準差"
      },
      {
        "symbol": "\\phi",
        "meaning": "標準常態密度"
      },
      {
        "symbol": "z_\\alpha",
        "meaning": "右尾分位數 Φ⁻¹(α)"
      }
    ],
    "conditions": "損失 L~N(μ,σ²)，zα=Φ⁻¹(α) 為右尾分位數。",
    "assumptions": "報酬常態、波動度穩定。",
    "commonMistakes": [
      "把 VaR 當成 ES；ES 是超過 VaR 的平均損失。"
    ],
    "conceptId": "stat-12-02"
  }
];

window.STATISTICS_CONCEPTS = [
  {
    "id": "stat-01-01",
    "chapterId": "statistics-01",
    "sectionIndex": 1,
    "title": "母體、樣本、參數與統計量",
    "shortDefinition": "母體是全體，樣本是觀察到的部分；參數是母體特徵，統計量由樣本計算。",
    "formulaIds": [
      "stat-formula-population-mean"
    ],
    "relatedConceptIds": [
      "stat-01-02",
      "stat-01-03",
      "stat-07-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "market-return-estimation",
        "description": "用樣本報酬估計市場母體報酬與風險。"
      },
      {
        "subject": "macro",
        "topic": "survey-inference",
        "description": "用民調樣本推論母體支持度。"
      }
    ],
    "tags": [
      "population",
      "sample",
      "parameter",
      "statistic"
    ]
  },
  {
    "id": "stat-01-02",
    "chapterId": "statistics-01",
    "sectionIndex": 2,
    "title": "資料尺度與時間結構",
    "shortDefinition": "名目、順序、區間、比率尺度決定可用的計算；橫斷面、時間序列與 Panel 決定變異來源。",
    "formulaIds": [],
    "relatedConceptIds": [
      "stat-01-01",
      "stat-01-03",
      "stat-11-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "cross-sectional-analysis",
        "description": "比較同期間不同公司的財務比率。"
      },
      {
        "subject": "macro",
        "topic": "time-series",
        "description": "分析 GDP、CPI 與利率的時間變化。"
      }
    ],
    "tags": [
      "data-types",
      "scales",
      "panel",
      "time-series"
    ]
  },
  {
    "id": "stat-01-03",
    "chapterId": "statistics-01",
    "sectionIndex": 3,
    "title": "抽樣方法與抽樣偏誤",
    "shortDefinition": "機率抽樣讓每個成員有已知被抽中的機率；非機率抽樣容易產生系統性偏誤。",
    "formulaIds": [
      "stat-formula-finite-population-se"
    ],
    "relatedConceptIds": [
      "stat-01-01",
      "stat-07-01",
      "stat-07-04"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "survey",
        "description": "民調抽樣設計與代表性。"
      },
      {
        "subject": "investment",
        "topic": "fund-survivorship",
        "description": "基金研究中的倖存者偏誤。"
      }
    ],
    "tags": [
      "sampling",
      "bias",
      "survivorship",
      "coverage"
    ]
  },
  {
    "id": "stat-02-01",
    "chapterId": "statistics-02",
    "sectionIndex": 1,
    "title": "集中趨勢：平均數、中位數與加權平均",
    "shortDefinition": "平均數對極端值敏感，中位數較穩健；加權平均用權重組合不同觀察。",
    "formulaIds": [
      "stat-formula-arithmetic-mean",
      "stat-formula-weighted-mean",
      "stat-formula-median"
    ],
    "relatedConceptIds": [
      "stat-02-02",
      "stat-02-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "portfolio-return",
        "description": "以市值權重計算投資組合報酬。"
      },
      {
        "subject": "macro",
        "topic": "weighted-index",
        "description": "以不同權重編製物價與生產指數。"
      }
    ],
    "tags": [
      "mean",
      "median",
      "weighted-mean"
    ]
  },
  {
    "id": "stat-02-02",
    "chapterId": "statistics-02",
    "sectionIndex": 2,
    "title": "離散程度：變異數、標準差與變異係數",
    "shortDefinition": "變異數衡量離均差平方的平均；樣本變異數分母為 n−1，CV 把風險標準化。",
    "formulaIds": [
      "stat-formula-sample-variance",
      "stat-formula-sample-standard-deviation",
      "stat-formula-cv",
      "stat-formula-chebyshev",
      "stat-formula-vol-annualized"
    ],
    "relatedConceptIds": [
      "stat-02-01",
      "stat-02-03",
      "stat-05-01",
      "stat-12-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "risk",
        "description": "以標準差衡量資產或投資組合波動度。"
      },
      {
        "subject": "futures-risk",
        "topic": "var",
        "description": "VaR 的參數法以標準差估計風險。"
      }
    ],
    "tags": [
      "variance",
      "standard-deviation",
      "cv",
      "n-1"
    ]
  },
  {
    "id": "stat-02-03",
    "chapterId": "statistics-02",
    "sectionIndex": 3,
    "title": "報酬率、幾何平均與分布形狀",
    "shortDefinition": "簡單報酬與對數報酬描述單期變化；多期成長用幾何平均，偏態與峰態描述尾部形狀。",
    "formulaIds": [
      "stat-formula-simple-return",
      "stat-formula-log-return",
      "stat-formula-geometric-mean",
      "stat-formula-cagr",
      "stat-formula-skewness",
      "stat-formula-kurtosis"
    ],
    "relatedConceptIds": [
      "stat-02-01",
      "stat-02-02",
      "stat-03-03",
      "stat-06-02"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "multi-period-return",
        "description": "計算基金或股價的複利年化報酬。"
      },
      {
        "subject": "macro",
        "topic": "growth-rate",
        "description": "計算 GDP 或經濟指標的長期成長率。"
      }
    ],
    "tags": [
      "return",
      "geometric-mean",
      "cagr",
      "skewness",
      "kurtosis"
    ]
  },
  {
    "id": "stat-03-01",
    "chapterId": "statistics-03",
    "sectionIndex": 1,
    "title": "物價指數與編製",
    "shortDefinition": "物價指數衡量一籃子商品相對基期的價格變化；Laspeyres 與 Paasche 的權重與偏誤方向不同。",
    "formulaIds": [
      "stat-formula-laspeyres",
      "stat-formula-paasche"
    ],
    "relatedConceptIds": [
      "stat-03-02",
      "stat-03-03"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "inflation",
        "description": "CPI、WPI 與 GDP 平減指數的解讀。"
      },
      {
        "subject": "investment",
        "topic": "real-return",
        "description": "把名目報酬轉成實質報酬。"
      }
    ],
    "tags": [
      "price-index",
      "laspeyres",
      "paasche",
      "fisher"
    ]
  },
  {
    "id": "stat-03-02",
    "chapterId": "statistics-03",
    "sectionIndex": 2,
    "title": "平減指數、名目與實質",
    "shortDefinition": "名目值以當期價格計算，實質值以固定價格或購買力衡量；Fisher 方程式連結名目與實質利率。",
    "formulaIds": [
      "stat-formula-gdp-deflator",
      "stat-formula-real-value",
      "stat-formula-fisher-equation"
    ],
    "relatedConceptIds": [
      "stat-03-01",
      "stat-03-03"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "real-gdp",
        "description": "以 GDP 平減指數計算實質成長。"
      },
      {
        "subject": "investment",
        "topic": "real-interest",
        "description": "區分名目殖利率與實質報酬。"
      }
    ],
    "tags": [
      "deflator",
      "nominal",
      "real",
      "fisher-equation"
    ]
  },
  {
    "id": "stat-03-03",
    "chapterId": "statistics-03",
    "sectionIndex": 3,
    "title": "成長率、年增率與長期趨勢",
    "shortDefinition": "成長率衡量相對變化；年增率降低季節性，CAGR 與 72 法則描述長期複利。",
    "formulaIds": [
      "stat-formula-growth-rate",
      "stat-formula-rule-of-72",
      "stat-formula-cagr",
      "stat-formula-quarterly-annualized"
    ],
    "relatedConceptIds": [
      "stat-03-01",
      "stat-03-02",
      "stat-02-03"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "gdp-growth",
        "description": "計算實質 GDP 成長率與倍增時間。"
      },
      {
        "subject": "investment",
        "topic": "earnings-growth",
        "description": "分析企業營收與盈餘的長期成長。"
      }
    ],
    "tags": [
      "growth-rate",
      "yoy",
      "cagr",
      "rule-of-72"
    ]
  },
  {
    "id": "stat-04-01",
    "chapterId": "statistics-04",
    "sectionIndex": 1,
    "title": "機率基礎、交集與聯集",
    "shortDefinition": "機率是 0 到 1 之間的數；加法法則處理聯集，互斥與獨立是不同概念。",
    "formulaIds": [
      "stat-formula-addition-rule"
    ],
    "relatedConceptIds": [
      "stat-04-02",
      "stat-04-03"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "scenario-probability",
        "description": "以互斥情境描述風險與報酬。"
      },
      {
        "subject": "investment",
        "topic": "event-probability",
        "description": "計算市場事件的機率。"
      },
      {
        "subject": "macro",
        "topic": "recession-probability",
        "description": "估計景氣衰退機率。"
      }
    ],
    "tags": [
      "probability",
      "union",
      "intersection",
      "mutually-exclusive"
    ]
  },
  {
    "id": "stat-04-02",
    "chapterId": "statistics-04",
    "sectionIndex": 2,
    "title": "條件機率與貝氏定理",
    "shortDefinition": "條件機率描述已知事件下的機率；貝氏定理把先驗機率更新為後驗機率。",
    "formulaIds": [
      "stat-formula-bayes"
    ],
    "relatedConceptIds": [
      "stat-04-01",
      "stat-04-03"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "credit-risk",
        "description": "由檢測結果回推違約機率。"
      },
      {
        "subject": "investment",
        "topic": "signal-update",
        "description": "用新資訊更新市場狀態機率。"
      }
    ],
    "tags": [
      "conditional-probability",
      "bayes",
      "prior",
      "posterior"
    ]
  },
  {
    "id": "stat-04-03",
    "chapterId": "statistics-04",
    "sectionIndex": 3,
    "title": "隨機變數、期望值與變異數",
    "shortDefinition": "期望值是長期平均；變異數是離均差平方的期望值；情境分析用機率加權描述不確定結果。",
    "formulaIds": [
      "stat-formula-expected-value",
      "stat-formula-variance-random-variable",
      "stat-formula-scenario-variance",
      "stat-formula-expected-loss"
    ],
    "relatedConceptIds": [
      "stat-04-01",
      "stat-04-02",
      "stat-05-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "expected-return",
        "description": "以情境機率計算期望報酬與風險。"
      },
      {
        "subject": "futures-risk",
        "topic": "expected-loss",
        "description": "以 PD、LGD、EAD 計算信用期望損失。"
      }
    ],
    "tags": [
      "random-variable",
      "expected-value",
      "variance",
      "scenario-analysis"
    ]
  },
  {
    "id": "stat-05-01",
    "chapterId": "statistics-05",
    "sectionIndex": 1,
    "title": "共變異數",
    "shortDefinition": "共變異數衡量兩個變數共同變動的方向與程度；正號同向、負號反向。",
    "formulaIds": [
      "stat-formula-covariance",
      "stat-formula-sample-covariance"
    ],
    "relatedConceptIds": [
      "stat-05-02",
      "stat-05-03",
      "stat-04-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "portfolio-risk",
        "description": "計算兩資產組合的共變異數交叉項。"
      },
      {
        "subject": "macro",
        "topic": "co-movement",
        "description": "觀察 GDP 與利率等變數的共同變動。"
      }
    ],
    "tags": [
      "covariance",
      "co-movement",
      "portfolio-risk"
    ]
  },
  {
    "id": "stat-05-02",
    "chapterId": "statistics-05",
    "sectionIndex": 2,
    "title": "相關係數",
    "shortDefinition": "相關係數是標準化後的共變異數，介於 −1 與 1，衡量線性相關而非因果。",
    "formulaIds": [
      "stat-formula-correlation",
      "stat-formula-correlation-t"
    ],
    "relatedConceptIds": [
      "stat-05-01",
      "stat-05-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "diversification",
        "description": "相關係數越低，分散效果越強。"
      },
      {
        "subject": "macro",
        "topic": "business-cycle",
        "description": "比較模型與實際資料的相關性。"
      }
    ],
    "tags": [
      "correlation",
      "diversification",
      "pearson"
    ]
  },
  {
    "id": "stat-05-03",
    "chapterId": "statistics-05",
    "sectionIndex": 3,
    "title": "投資組合風險與分散效果",
    "shortDefinition": "組合報酬是加權平均，組合風險由權重、變異數與共變異數矩陣決定；分散可降低非系統風險。",
    "formulaIds": [
      "stat-formula-portfolio-return",
      "stat-formula-two-asset-portfolio-variance",
      "stat-formula-portfolio-variance"
    ],
    "relatedConceptIds": [
      "stat-05-01",
      "stat-05-02",
      "stat-09-03",
      "stat-12-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "portfolio-theory",
        "description": "效率前緣、分散效果與最適組合。"
      },
      {
        "subject": "futures-risk",
        "topic": "portfolio-var",
        "description": "多資產 VaR 與風險分解。"
      }
    ],
    "tags": [
      "portfolio-variance",
      "diversification",
      "systematic-risk",
      "efficient-frontier"
    ]
  },
  {
    "id": "stat-06-01",
    "chapterId": "statistics-06",
    "sectionIndex": 1,
    "title": "離散型分配：二項與 Poisson",
    "shortDefinition": "二項分配描述固定次數的成功次數；Poisson 分配描述固定期間的稀有事件計數。",
    "formulaIds": [
      "stat-formula-binomial",
      "stat-formula-poisson"
    ],
    "relatedConceptIds": [
      "stat-06-02",
      "stat-06-03"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "default-count",
        "description": "違約件數與作業風險事件計數。"
      },
      {
        "subject": "investment",
        "topic": "up-down-count",
        "description": "計算上漲天數或成功交易次數。"
      }
    ],
    "tags": [
      "binomial",
      "poisson",
      "discrete-distribution"
    ]
  },
  {
    "id": "stat-06-02",
    "chapterId": "statistics-06",
    "sectionIndex": 2,
    "title": "常態分配與 Z 值",
    "shortDefinition": "常態分配由平均數與標準差決定；Z 值把觀察值標準化，可用來查機率。",
    "formulaIds": [
      "stat-formula-z-score",
      "stat-formula-normal-density"
    ],
    "relatedConceptIds": [
      "stat-06-01",
      "stat-06-03",
      "stat-02-03",
      "stat-12-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "var",
        "description": "常態假設下的 VaR 與報酬機率。"
      },
      {
        "subject": "futures-risk",
        "topic": "risk-measurement",
        "description": "以 Z 值轉換信賴水準。"
      }
    ],
    "tags": [
      "normal",
      "z-score",
      "standardization",
      "68-95-99.7"
    ]
  },
  {
    "id": "stat-06-03",
    "chapterId": "statistics-06",
    "sectionIndex": 3,
    "title": "對數常態、均勻與指數分配",
    "shortDefinition": "對數常態描述取對數後為常態的正值變數；均勻分配用於隨機模擬；指數分配描述事件等待時間。",
    "formulaIds": [
      "stat-formula-lognormal-mean",
      "stat-formula-uniform-mean-var",
      "stat-formula-exponential",
      "stat-formula-wiener-process",
      "stat-formula-gbm"
    ],
    "relatedConceptIds": [
      "stat-06-01",
      "stat-06-02",
      "stat-12-02"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "stock-price",
        "description": "股價與選擇權定價中的對數常態假設。"
      },
      {
        "subject": "futures-risk",
        "topic": "tail-risk",
        "description": "厚尾與極端事件分配。"
      }
    ],
    "tags": [
      "lognormal",
      "uniform",
      "exponential",
      "memoryless"
    ]
  },
  {
    "id": "stat-07-01",
    "chapterId": "statistics-07",
    "sectionIndex": 1,
    "title": "抽樣分配與中央極限定理",
    "shortDefinition": "統計量會隨抽樣而變；標準誤描述抽樣波動，CLT 說樣本平均數在大樣本下近似常態。",
    "formulaIds": [
      "stat-formula-sampling-standard-error",
      "stat-formula-clt",
      "stat-formula-finite-population-se",
      "stat-formula-design-effect"
    ],
    "relatedConceptIds": [
      "stat-07-02",
      "stat-07-03",
      "stat-07-04"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "survey",
        "description": "民調抽樣誤差與樣本數。"
      },
      {
        "subject": "investment",
        "topic": "estimation",
        "description": "估計平均報酬與風險的精度。"
      }
    ],
    "tags": [
      "sampling-distribution",
      "standard-error",
      "clt",
      "lln"
    ]
  },
  {
    "id": "stat-07-02",
    "chapterId": "statistics-07",
    "sectionIndex": 2,
    "title": "t、卡方與 F 分配",
    "shortDefinition": "t 分配處理未知母體標準差的小樣本；卡方分配檢定變異數；F 分配比較變異數與 ANOVA。",
    "formulaIds": [
      "stat-formula-t-statistic",
      "stat-formula-chi-square",
      "stat-formula-f-statistic"
    ],
    "relatedConceptIds": [
      "stat-07-01",
      "stat-08-01",
      "stat-08-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "small-sample",
        "description": "小樣本下的平均報酬檢定。"
      },
      {
        "subject": "futures-risk",
        "topic": "model-test",
        "description": "比較模型變異數與配適。"
      },
      {
        "subject": "macro",
        "topic": "survey",
        "description": "小樣本民調的 t 區間。"
      }
    ],
    "tags": [
      "t-distribution",
      "chi-square",
      "f-distribution",
      "degrees-of-freedom"
    ]
  },
  {
    "id": "stat-07-03",
    "chapterId": "statistics-07",
    "sectionIndex": 3,
    "title": "點估計與估計量性質",
    "shortDefinition": "點估計用一個統計量估計參數；不偏、有效、一致與 MSE 是評估估計量的標準。",
    "formulaIds": [
      "stat-formula-mse",
      "stat-formula-proportion-se"
    ],
    "relatedConceptIds": [
      "stat-07-01",
      "stat-07-04"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "parameter-estimation",
        "description": "估計平均報酬、Beta 與波動度。"
      },
      {
        "subject": "macro",
        "topic": "survey",
        "description": "估計支持率與失業率。"
      }
    ],
    "tags": [
      "point-estimate",
      "unbiased",
      "efficiency",
      "mse"
    ]
  },
  {
    "id": "stat-07-04",
    "chapterId": "statistics-07",
    "sectionIndex": 4,
    "title": "信賴區間、誤差範圍與樣本數",
    "shortDefinition": "信賴區間用樣本建構參數的可能範圍；信賴水準與樣本數決定區間寬度。",
    "formulaIds": [
      "stat-formula-confidence-interval-mean",
      "stat-formula-confidence-interval-mean-t",
      "stat-formula-sample-size-mean"
    ],
    "relatedConceptIds": [
      "stat-07-01",
      "stat-07-03",
      "stat-08-01"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "poll",
        "description": "民調支持度的信賴區間與抽樣誤差。"
      },
      {
        "subject": "investment",
        "topic": "performance",
        "description": "基金平均報酬的估計區間。"
      }
    ],
    "tags": [
      "confidence-interval",
      "margin-of-error",
      "t-interval",
      "sample-size"
    ]
  },
  {
    "id": "stat-08-01",
    "chapterId": "statistics-08",
    "sectionIndex": 1,
    "title": "假設檢定的邏輯與 p 值",
    "shortDefinition": "用樣本檢定對母體參數的假設；p 值是在 H0 下看到極端結果的機率，不是 H0 為真的機率。",
    "formulaIds": [
      "stat-formula-z-test",
      "stat-formula-t-statistic"
    ],
    "relatedConceptIds": [
      "stat-07-04",
      "stat-08-02",
      "stat-08-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "performance-significance",
        "description": "檢定基金 Alpha 或迴歸係數是否顯著。"
      },
      {
        "subject": "macro",
        "topic": "policy-effect",
        "description": "檢定政策前後平均數是否改變。"
      }
    ],
    "tags": [
      "hypothesis-testing",
      "p-value",
      "significance",
      "one-tailed"
    ]
  },
  {
    "id": "stat-08-02",
    "chapterId": "statistics-08",
    "sectionIndex": 2,
    "title": "單母體與雙母體檢定",
    "shortDefinition": "單母體檢定比較樣本平均與假設值；雙母體檢定比較兩組平均數，成對資料需先取差值。",
    "formulaIds": [
      "stat-formula-t-statistic",
      "stat-formula-two-sample-t",
      "stat-formula-paired-t",
      "stat-formula-chi-square-variance",
      "stat-formula-two-proportion",
      "stat-formula-chi-square-goodness",
      "stat-formula-chi-square-independence"
    ],
    "relatedConceptIds": [
      "stat-08-01",
      "stat-08-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "strategy-comparison",
        "description": "比較兩種策略的平均報酬。"
      },
      {
        "subject": "macro",
        "topic": "policy-difference",
        "description": "比較政策前後的經濟指標。"
      }
    ],
    "tags": [
      "t-test",
      "two-sample",
      "paired-test",
      "welch"
    ]
  },
  {
    "id": "stat-08-03",
    "chapterId": "statistics-08",
    "sectionIndex": 3,
    "title": "型一錯誤、型二錯誤、檢定力與 ANOVA",
    "shortDefinition": "型一是誤拒真 H0；型二是漏拒假 H0；檢定力是正確拒絕的機率；ANOVA 比較多組平均數。",
    "formulaIds": [
      "stat-formula-anova-f",
      "stat-formula-f-statistic",
      "stat-formula-jarque-bera"
    ],
    "relatedConceptIds": [
      "stat-08-01",
      "stat-08-02",
      "stat-07-02"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "strategy-testing",
        "description": "評估策略檢定的樣本數與檢定力。"
      },
      {
        "subject": "macro",
        "topic": "experiment",
        "description": "比較多個政策組別的平均效果。"
      }
    ],
    "tags": [
      "type-i-error",
      "type-ii-error",
      "power",
      "anova"
    ]
  },
  {
    "id": "stat-09-01",
    "chapterId": "statistics-09",
    "sectionIndex": 1,
    "title": "簡單線性迴歸與 OLS",
    "shortDefinition": "OLS 最小化殘差平方和，估計截距與斜率；斜率可解釋為 X 增加一單位時 Y 的平均變動。",
    "formulaIds": [
      "stat-formula-regression-line",
      "stat-formula-ols-slope",
      "stat-formula-ols-intercept"
    ],
    "relatedConceptIds": [
      "stat-09-02",
      "stat-09-03",
      "stat-10-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "market-model",
        "description": "估計 Beta、Alpha 與報酬關係。"
      },
      {
        "subject": "macro",
        "topic": "regression",
        "description": "估計總體變數之間的關係。"
      }
    ],
    "tags": [
      "ols",
      "regression",
      "slope",
      "residual"
    ]
  },
  {
    "id": "stat-09-02",
    "chapterId": "statistics-09",
    "sectionIndex": 2,
    "title": "配適度、殘差與係數推論",
    "shortDefinition": "R² 衡量模型解釋的變異比例；殘差標準誤與斜率標準誤用於係數的 t 檢定與信賴區間。",
    "formulaIds": [
      "stat-formula-r-squared",
      "stat-formula-residual-se",
      "stat-formula-beta-hat-se",
      "stat-formula-coefficient-t",
      "stat-formula-coefficient-ci"
    ],
    "relatedConceptIds": [
      "stat-09-01",
      "stat-09-03",
      "stat-10-02"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "model-fit",
        "description": "評估市場模型的解釋力。"
      },
      {
        "subject": "macro",
        "topic": "regression",
        "description": "檢定總體變數係數是否顯著。"
      }
    ],
    "tags": [
      "r-squared",
      "residual",
      "standard-error",
      "t-test"
    ]
  },
  {
    "id": "stat-09-03",
    "chapterId": "statistics-09",
    "sectionIndex": 3,
    "title": "市場模型、Beta、Alpha 與 CAPM",
    "shortDefinition": "Beta 是市場模型斜率，衡量系統風險；Alpha 是截距；CAPM 用 Beta 決定要求報酬。",
    "formulaIds": [
      "stat-formula-beta",
      "stat-formula-capm"
    ],
    "relatedConceptIds": [
      "stat-09-01",
      "stat-09-02",
      "stat-05-03",
      "stat-12-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "capm",
        "description": "估計系統風險、要求報酬與 Jensen Alpha。"
      },
      {
        "subject": "futures-risk",
        "topic": "beta-risk",
        "description": "以 Beta 衡量市場風險曝險。"
      }
    ],
    "tags": [
      "beta",
      "alpha",
      "capm",
      "market-model"
    ]
  },
  {
    "id": "stat-10-01",
    "chapterId": "statistics-10",
    "sectionIndex": 1,
    "title": "多元迴歸模型與係數解釋",
    "shortDefinition": "多元迴歸同時控制多個變數；係數是偏效果，類別變數用 dummy，交互作用代表條件效果。",
    "formulaIds": [
      "stat-formula-multiple-regression",
      "stat-formula-ols-matrix"
    ],
    "relatedConceptIds": [
      "stat-09-01",
      "stat-10-02",
      "stat-10-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "multi-factor",
        "description": "Fama-French、Barra 等多因子模型。"
      },
      {
        "subject": "macro",
        "topic": "determinants",
        "description": "GDP 成長與利率、通膨、失業率的關係。"
      }
    ],
    "tags": [
      "multiple-regression",
      "partial-effect",
      "dummy-variable",
      "interaction"
    ]
  },
  {
    "id": "stat-10-02",
    "chapterId": "statistics-10",
    "sectionIndex": 2,
    "title": "調整後 R²、F 檢定與模型比較",
    "shortDefinition": "R² 只會隨變數增加而不減；調整後 R² 對複雜度懲罰；整體 F 檢定所有斜率是否同時為 0。",
    "formulaIds": [
      "stat-formula-adjusted-r-squared",
      "stat-formula-overall-f",
      "stat-formula-nested-f",
      "stat-formula-aic-bic",
      "stat-formula-overall-f-r2"
    ],
    "relatedConceptIds": [
      "stat-10-01",
      "stat-10-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "factor-selection",
        "description": "比較不同因子模型的配適與複雜度。"
      },
      {
        "subject": "macro",
        "topic": "model-selection",
        "description": "選擇總體預測模型。"
      }
    ],
    "tags": [
      "adjusted-r-squared",
      "f-test",
      "aic",
      "bic",
      "overfitting"
    ]
  },
  {
    "id": "stat-10-03",
    "chapterId": "statistics-10",
    "sectionIndex": 3,
    "title": "共線性、殘差診斷與因子模型",
    "shortDefinition": "共線性使標準誤變大；殘差診斷檢查異質變異與自我相關；多因子模型用多個共同因子解釋報酬。",
    "formulaIds": [
      "stat-formula-vif",
      "stat-formula-robust-se",
      "stat-formula-apt",
      "stat-formula-breusch-pagan",
      "stat-formula-white",
      "stat-formula-durbin-watson",
      "stat-formula-cooks-distance",
      "stat-formula-reset",
      "stat-formula-chow",
      "stat-formula-newey-west",
      "stat-formula-fama-french"
    ],
    "relatedConceptIds": [
      "stat-10-01",
      "stat-10-02",
      "stat-09-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "apt",
        "description": "多因子訂價與因子曝險。"
      },
      {
        "subject": "futures-risk",
        "topic": "model-validation",
        "description": "檢查風險模型與迴歸模型是否可靠。"
      }
    ],
    "tags": [
      "multicollinearity",
      "vif",
      "heteroskedasticity",
      "apt"
    ]
  },
  {
    "id": "stat-11-01",
    "chapterId": "statistics-11",
    "sectionIndex": 1,
    "title": "時間序列特徵、ACF 與平穩性",
    "shortDefinition": "時間序列的觀察值通常相關；ACF 描述自身落後相關；平穩性是 ARMA 建模的前提。",
    "formulaIds": [
      "stat-formula-acf",
      "stat-formula-cointegration"
    ],
    "relatedConceptIds": [
      "stat-11-02",
      "stat-11-03"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "time-series",
        "description": "GDP、CPI、利率與匯率的時間序列分析。"
      },
      {
        "subject": "investment",
        "topic": "return-forecasting",
        "description": "股價報酬與波動度的時間序列特徵。"
      }
    ],
    "tags": [
      "time-series",
      "acf",
      "stationarity",
      "white-noise"
    ]
  },
  {
    "id": "stat-11-02",
    "chapterId": "statistics-11",
    "sectionIndex": 2,
    "title": "隨機漫步、AR／MA 與單根",
    "shortDefinition": "隨機漫步有單根，衝擊永久累積；AR(1) 在 |φ|<1 時平穩；ARIMA 先差分再建模。",
    "formulaIds": [
      "stat-formula-random-walk",
      "stat-formula-ar1",
      "stat-formula-arima",
      "stat-formula-ar1-long-run"
    ],
    "relatedConceptIds": [
      "stat-11-01",
      "stat-11-03"
    ],
    "applications": [
      {
        "subject": "macro",
        "topic": "interest-rate",
        "description": "利率與物價的持續性與均值回歸。"
      },
      {
        "subject": "investment",
        "topic": "price-process",
        "description": "股價隨機漫步與報酬可預測性。"
      }
    ],
    "tags": [
      "random-walk",
      "unit-root",
      "ar",
      "ma",
      "arima"
    ]
  },
  {
    "id": "stat-11-03",
    "chapterId": "statistics-11",
    "sectionIndex": 3,
    "title": "季節性、波動度叢聚與預測評估",
    "shortDefinition": "季節性用季節差分或 SARIMA 處理；GARCH 捕捉波動度叢聚；預測評估要用樣本外誤差。",
    "formulaIds": [
      "stat-formula-moving-average",
      "stat-formula-garch",
      "stat-formula-rmse",
      "stat-formula-ewma",
      "stat-formula-garch-long-run",
      "stat-formula-garch-forecast"
    ],
    "relatedConceptIds": [
      "stat-11-01",
      "stat-11-02",
      "stat-12-01"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "volatility-modeling",
        "description": "GARCH 與波動度預測。"
      },
      {
        "subject": "futures-risk",
        "topic": "backtesting",
        "description": "風險模型的樣本外評估與回溯測試。"
      }
    ],
    "tags": [
      "seasonality",
      "garch",
      "volatility-clustering",
      "rmse"
    ]
  },
  {
    "id": "stat-12-01",
    "chapterId": "statistics-12",
    "sectionIndex": 1,
    "title": "VaR 的定義與三種估計法",
    "shortDefinition": "VaR 是損失分配的分位數；參數法、歷史模擬與蒙地卡羅各有假設與限制。",
    "formulaIds": [
      "stat-formula-var-normal",
      "stat-formula-portfolio-var",
      "stat-formula-backtest-rate",
      "stat-formula-kupiec-pof",
      "stat-formula-component-var",
      "stat-formula-christoffersen"
    ],
    "relatedConceptIds": [
      "stat-12-02",
      "stat-12-03",
      "stat-02-02",
      "stat-06-02"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "var",
        "description": "參數法、歷史模擬與蒙地卡羅 VaR。"
      },
      {
        "subject": "investment",
        "topic": "tail-risk",
        "description": "厚尾與極端損失評估。"
      }
    ],
    "tags": [
      "var",
      "historical-simulation",
      "monte-carlo",
      "backtesting"
    ]
  },
  {
    "id": "stat-12-02",
    "chapterId": "statistics-12",
    "sectionIndex": 2,
    "title": "Expected Shortfall、時間平方根法則與尾端風險",
    "shortDefinition": "ES 是超過 VaR 的平均損失；時間平方根法則在獨立同分布下放大風險；厚尾需壓力測試。",
    "formulaIds": [
      "stat-formula-expected-shortfall",
      "stat-formula-es-integral",
      "stat-formula-sqrt-time",
      "stat-formula-gpd",
      "stat-formula-normal-es"
    ],
    "relatedConceptIds": [
      "stat-12-01",
      "stat-12-03",
      "stat-06-03"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "tail-risk",
        "description": "ES、壓力測試與極端值理論。"
      },
      {
        "subject": "investment",
        "topic": "downside-risk",
        "description": "尾端損失與下行風險。"
      }
    ],
    "tags": [
      "expected-shortfall",
      "cvar",
      "sqrt-time",
      "stress-testing",
      "fat-tails"
    ]
  },
  {
    "id": "stat-12-03",
    "chapterId": "statistics-12",
    "sectionIndex": 3,
    "title": "風險調整績效指標",
    "shortDefinition": "Sharpe 用總風險、Treynor 用 Beta、Jensen Alpha 用 CAPM 截距、IR 用追蹤誤差；Sortino 只看下行波動。",
    "formulaIds": [
      "stat-formula-sharpe",
      "stat-formula-treynor",
      "stat-formula-jensen-alpha",
      "stat-formula-information-ratio",
      "stat-formula-sortino",
      "stat-formula-max-drawdown",
      "stat-formula-tracking-error"
    ],
    "relatedConceptIds": [
      "stat-09-03",
      "stat-12-01",
      "stat-12-02"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "performance-evaluation",
        "description": "基金績效評估與風險調整報酬。"
      },
      {
        "subject": "futures-risk",
        "topic": "risk-adjusted-return",
        "description": "比較不同策略的風險效率。"
      }
    ],
    "tags": [
      "sharpe",
      "treynor",
      "jensen-alpha",
      "information-ratio",
      "sortino"
    ]
  },
  {
    "id": "stat-03-04",
    "chapterId": "statistics-03",
    "sectionIndex": 4,
    "title": "股價指數編製與市場指標",
    "shortDefinition": "股價指數可用市值加權、價格加權或等權重編製；成分股與價格事件需用除數調整，總報酬指數另含股利。",
    "formulaIds": [
      "stat-formula-market-cap-index",
      "stat-formula-price-weighted-index",
      "stat-formula-index-divisor",
      "stat-formula-total-return-index"
    ],
    "relatedConceptIds": [
      "stat-03-01",
      "stat-03-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "stock-index",
        "description": "解讀臺灣加權指數、S&P 500 與道瓊的編製差異。"
      },
      {
        "subject": "investment",
        "topic": "index-fund",
        "description": "比較指數化商品的追蹤誤差與總報酬。"
      }
    ],
    "tags": [
      "stock-index",
      "market-cap-weighted",
      "price-weighted",
      "divisor",
      "total-return"
    ]
  },
  {
    "id": "stat-05-04",
    "chapterId": "statistics-05",
    "sectionIndex": 4,
    "title": "最小變異數組合與相關係數特例",
    "shortDefinition": "MVP 權重使組合變異數最小；ρ=+1 無分散、ρ=0 部分分散、ρ=−1 可完全避險；n 資產極限趨近平均共變異數。",
    "formulaIds": [
      "stat-formula-mvp-weights",
      "stat-formula-perfect-hedge-weight",
      "stat-formula-equal-weight-variance"
    ],
    "relatedConceptIds": [
      "stat-05-03",
      "stat-09-04"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "portfolio-optimization",
        "description": "求兩資產最小變異數組合與分散極限。"
      },
      {
        "subject": "futures-risk",
        "topic": "hedging",
        "description": "理解完全避險與相關係數的關係。"
      }
    ],
    "tags": [
      "minimum-variance-portfolio",
      "diversification",
      "correlation",
      "equal-weight"
    ]
  },
  {
    "id": "stat-09-04",
    "chapterId": "statistics-09",
    "sectionIndex": 4,
    "title": "最小變異數避險比率與避險效果",
    "shortDefinition": "最小變異數避險比率 h*=Cov(ΔS,ΔF)/Var(ΔF)=ρσS/σF；最適比率下避險效果等於 ρ²。",
    "formulaIds": [
      "stat-formula-min-var-hedge-ratio",
      "stat-formula-hedge-effectiveness",
      "stat-formula-hedge-lots"
    ],
    "relatedConceptIds": [
      "stat-09-02",
      "stat-05-04"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "hedge-ratio",
        "description": "計算期貨避險口數與避險效果。"
      },
      {
        "subject": "investment",
        "topic": "hedging",
        "description": "評估交叉避險、基差風險與動態避險。"
      }
    ],
    "tags": [
      "hedge-ratio",
      "hedging-effectiveness",
      "basis-risk",
      "cross-hedge"
    ]
  },
  {
    "id": "stat-06-04",
    "chapterId": "statistics-06",
    "sectionIndex": 4,
    "title": "其他離散分配：超幾何、幾何與負二項",
    "shortDefinition": "超幾何處理有限母體不放回抽樣；幾何與負二項處理等待成功次數；多項與 Beta-binomial 處理多類別與過度離散。",
    "formulaIds": [
      "stat-formula-hypergeometric",
      "stat-formula-geometric",
      "stat-formula-negative-binomial",
      "stat-formula-multinomial",
      "stat-formula-beta-binomial"
    ],
    "relatedConceptIds": [
      "stat-06-01",
      "stat-06-03"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "default-count",
        "description": "有限母體抽樣與違約件數。"
      },
      {
        "subject": "investment",
        "topic": "sampling",
        "description": "不放回抽樣與多類別計數。"
      }
    ],
    "tags": [
      "hypergeometric",
      "geometric",
      "negative-binomial",
      "multinomial",
      "beta-binomial"
    ]
  },
  {
    "id": "stat-06-05",
    "chapterId": "statistics-06",
    "sectionIndex": 5,
    "title": "其他連續分配：Gamma、Beta、Weibull 與厚尾分配",
    "shortDefinition": "Gamma 描述多個等待時間；Beta 描述 0 到 1 的比例；Weibull 描述壽命與可靠度；Cauchy、Pareto 描述厚尾與極端損失。",
    "formulaIds": [
      "stat-formula-gamma",
      "stat-formula-beta-distribution",
      "stat-formula-weibull",
      "stat-formula-cauchy",
      "stat-formula-pareto",
      "stat-formula-copula"
    ],
    "relatedConceptIds": [
      "stat-06-03",
      "stat-12-02"
    ],
    "applications": [
      {
        "subject": "futures-risk",
        "topic": "tail-risk",
        "description": "厚尾與極端損失模型。"
      },
      {
        "subject": "investment",
        "topic": "credit-risk",
        "description": "違約時間、損失分布與比例資料。"
      }
    ],
    "tags": [
      "gamma",
      "beta",
      "weibull",
      "cauchy",
      "pareto",
      "heavy-tail"
    ]
  },
  {
    "id": "stat-07-05",
    "chapterId": "statistics-07",
    "sectionIndex": 5,
    "title": "抽樣分配關係、非中央分配與檢定選擇",
    "shortDefinition": "t 平方為 F(1,ν)；F 是兩個卡方除以自由度比；H0 為假時用非中央分配，非中心參數越大檢定力越高。",
    "formulaIds": [
      "stat-formula-t-squared-f",
      "stat-formula-noncentrality"
    ],
    "relatedConceptIds": [
      "stat-07-02",
      "stat-07-04",
      "stat-08-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "hypothesis-testing",
        "description": "選擇正確檢定與解讀檢定力。"
      },
      {
        "subject": "futures-risk",
        "topic": "model-validation",
        "description": "檢定力與樣本數規劃。"
      }
    ],
    "tags": [
      "t-distribution",
      "f-distribution",
      "noncentral",
      "power",
      "degrees-of-freedom"
    ]
  },
  {
    "id": "stat-07-06",
    "chapterId": "statistics-07",
    "sectionIndex": 6,
    "title": "統計拔靴法與模擬",
    "shortDefinition": "Bootstrap 從樣本有放回重抽樣，估計統計量分布、標準誤與信賴區間；與債券拔靴法的利率期限結構校準不同。",
    "formulaIds": [
      "stat-formula-bootstrap-se",
      "stat-formula-bootstrap-percentile"
    ],
    "relatedConceptIds": [
      "stat-07-04",
      "stat-07-01",
      "stat-07-05"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "resampling",
        "description": "估計基金報酬、VaR 或相關係數的不確定性。"
      },
      {
        "subject": "futures-risk",
        "topic": "backtesting",
        "description": "以重抽樣建立風險模型的不確定性區間。"
      }
    ],
    "tags": [
      "bootstrap",
      "resampling",
      "standard-error",
      "confidence-interval",
      "block-bootstrap"
    ]
  },
  {
    "id": "stat-08-04",
    "chapterId": "statistics-08",
    "sectionIndex": 4,
    "title": "多重比較、無母數與常態性檢定",
    "shortDefinition": "多重比較用 Bonferroni 或 FDR 控制錯誤率；無母數檢定用秩次比較分布；常態性檢定用 JB、Shapiro-Wilk、Anderson-Darling。",
    "formulaIds": [
      "stat-formula-bonferroni-fdr",
      "stat-formula-wilcoxon-rank",
      "stat-formula-kruskal-wallis"
    ],
    "relatedConceptIds": [
      "stat-08-02",
      "stat-08-03"
    ],
    "applications": [
      {
        "subject": "investment",
        "topic": "strategy-comparison",
        "description": "比較多個策略或因子時的 multiple testing。"
      },
      {
        "subject": "macro",
        "topic": "nonparametric",
        "description": "非常態或小樣本的經濟資料檢定。"
      }
    ],
    "tags": [
      "multiple-comparisons",
      "bonferroni",
      "fdr",
      "wilcoxon",
      "kruskal-wallis",
      "normality"
    ]
  }
];

window.FORMULA_TEX = window.FORMULA_TEX || {};
Object.assign(window.FORMULA_TEX, {
  "statistics-02::學習重點 1：集中趨勢": {
    "tex": "\\bar{x}=\\frac{1}{n}\\sum_{i=1}^{n}x_i",
    "note": "算術平均數；適合單期等權重資料，對極端值敏感。"
  },
  "statistics-02::學習重點 2：離散程度": {
    "tex": "s^2=\\frac{\\sum_{i=1}^{n}(x_i-\\bar{x})^2}{n-1}",
    "note": "樣本變異數；分母使用 n−1，標準差為其平方根。"
  },
  "statistics-02::學習重點 3：報酬率、幾何平均與分布形狀": {
    "tex": "Z=\\frac{x-\\mu}{\\sigma}",
    "note": "Z 分數；表示觀察值距離平均數幾個標準差，不是機率。"
  },
  "statistics-03::學習重點 1：物價指數與編製": {
    "tex": "L_t=\\frac{\\sum P_tQ_0}{\\sum P_0Q_0}",
    "note": "Laspeyres 物價指數；以基期數量 Q0 為權重，傾向高估物價上漲。"
  },
  "statistics-03::學習重點 2：平減指數、名目與實質": {
    "tex": "\\mathrm{Deflator}_t=\\frac{\\mathrm{Nominal\\ GDP}_t}{\\mathrm{Real\\ GDP}_t}\\times100",
    "note": "GDP 平減指數；名目 GDP 除以實質 GDP 再乘 100。"
  },
  "statistics-03::學習重點 3：成長率、年增率與長期趨勢": {
    "tex": "g_t=\\frac{X_t-X_{t-1}}{X_{t-1}}\\times100\\%",
    "note": "簡單成長率；跨期比較時應注意基期效果與季節性。"
  },
  "statistics-04::學習重點 1：機率基礎": {
    "tex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)",
    "note": "聯集機率；若 A、B 互斥，交集為 0，公式簡化為相加。"
  },
  "statistics-04::學習重點 2：條件機率與貝氏定理": {
    "tex": "P(A\\mid B)=\\frac{P(B\\mid A)P(A)}{P(B)}",
    "note": "貝氏定理；P(A) 為先驗機率，P(A|B) 為後驗機率。"
  },
  "statistics-04::學習重點 3：隨機變數、期望值與變異數": {
    "tex": "E(X)=\\sum_i x_iP(X=x_i)",
    "note": "離散型期望值；以機率加權的平均結果，不是一次實驗必然出現的值。"
  },
  "statistics-05::學習重點 1：共變異數": {
    "tex": "\\operatorname{Cov}(X,Y)=E[(X-\\mu_X)(Y-\\mu_Y)]",
    "note": "母體共變異數；正號表示同向變動，負號表示反向變動。"
  },
  "statistics-05::學習重點 2：相關係數": {
    "tex": "\\rho_{XY}=\\frac{\\operatorname{Cov}(X,Y)}{\\sigma_X\\sigma_Y}",
    "note": "相關係數；介於 −1 與 1，衡量線性相關而非因果。"
  },
  "statistics-05::學習重點 3：投資組合風險與分散效果": {
    "tex": "\\sigma_p^2=w_A^2\\sigma_A^2+w_B^2\\sigma_B^2+2w_Aw_B\\rho_{AB}\\sigma_A\\sigma_B",
    "note": "兩資產組合變異數；相關係數小於 1 時，組合風險低於加權平均。"
  },
  "statistics-06::學習重點 1：離散型分配": {
    "tex": "P(X=k)=\\binom{n}{k}p^k(1-p)^{n-k}",
    "note": "二項分配；固定 n 次獨立伯努利試驗的成功次數。"
  },
  "statistics-06::學習重點 2：常態分配與 Z 值": {
    "tex": "Z=\\frac{X-\\mu}{\\sigma}",
    "note": "標準化；若 X 為常態，Z 為標準常態。"
  },
  "statistics-06::學習重點 3：對數常態、均勻與指數分配": {
    "tex": "E(X)=e^{\\mu+\\sigma^2/2}",
    "note": "對數常態的平均值；μ 與 σ 是對數尺度的參數。"
  },
  "statistics-07::學習重點 1：抽樣分配與中央極限定理": {
    "tex": "\\mathrm{SE}(\\bar{X})=\\frac{\\sigma}{\\sqrt{n}}",
    "note": "樣本平均數的標準誤；σ 未知時以 s 估計。"
  },
  "statistics-07::學習重點 2：t、卡方與 F 分配": {
    "tex": "t=\\frac{\\bar{x}-\\mu}{s/\\sqrt{n}}\\sim t_{n-1}",
    "note": "t 統計量；母體標準差未知、樣本較小時使用，自由度為 n−1。"
  },
  "statistics-07::學習重點 3：點估計與估計量性質": {
    "tex": "\\mathrm{MSE}(\\hat{\\theta})=\\operatorname{Var}(\\hat{\\theta})+[\\operatorname{Bias}(\\hat{\\theta})]^2",
    "note": "均方誤差；同時衡量估計量的變異與偏誤。"
  },
  "statistics-07::學習重點 4：信賴區間、誤差範圍與樣本數": {
    "tex": "\\bar{x}\\pm t_{\\alpha/2,n-1}\\frac{s}{\\sqrt{n}}",
    "note": "母體平均數的 t 區間；σ 未知且樣本較小時使用。"
  },
  "statistics-08::學習重點 1：假設檢定的邏輯與 p 值": {
    "tex": "Z=\\frac{\\bar{x}-\\mu_0}{\\sigma/\\sqrt{n}}",
    "note": "母體平均數的 Z 檢定統計量；σ 未知時改用 t 檢定。"
  },
  "statistics-08::學習重點 2：單母體與雙母體檢定": {
    "tex": "t=\\frac{\\bar{x}-\\mu_0}{s/\\sqrt{n}}\\\\[8pt]t=\\frac{(\\bar{x}_1-\\bar{x}_2)-\\Delta_0}{\\sqrt{s_1^2/n_1+s_2^2/n_2}}",
    "note": "單母體與兩獨立樣本 t 檢定；成對資料先取差值再做單樣本 t 檢定。"
  },
  "statistics-08::學習重點 3：錯誤、檢定力與 ANOVA": {
    "tex": "F=\\frac{MSB}{MSW}",
    "note": "ANOVA 的 F 統計量；組間均方除以組內均方。"
  },
  "statistics-09::學習重點 1：簡單線性迴歸與 OLS": {
    "tex": "\\hat{\\beta}_1=\\frac{\\sum(x_i-\\bar{x})(y_i-\\bar{y})}{\\sum(x_i-\\bar{x})^2}",
    "note": "OLS 斜率；等於共變異數除以自變數變異數。"
  },
  "statistics-09::學習重點 2：配適度、殘差與係數推論": {
    "tex": "R^2=1-\\frac{SSE}{SST}",
    "note": "判定係數；模型解釋的變異比例，只衡量線性配適。"
  },
  "statistics-09::學習重點 3：市場模型、Beta 與 Alpha": {
    "tex": "\\beta_i=\\frac{\\operatorname{Cov}(R_i,R_M)}{\\operatorname{Var}(R_M)}",
    "note": "Beta；市場模型的斜率，衡量系統風險敏感度。"
  },
  "statistics-10::學習重點 1：多元迴歸模型與係數解釋": {
    "tex": "Y_i=\\beta_0+\\beta_1X_{1i}+\\cdots+\\beta_kX_{ki}+\\epsilon_i",
    "note": "多元線性迴歸；係數為控制其他變數後的偏效果。"
  },
  "statistics-10::學習重點 2：調整後 R 平方、F 檢定與模型比較": {
    "tex": "\\bar{R}^2=1-(1-R^2)\\frac{n-1}{n-k-1}",
    "note": "調整後 R 平方；對增加自變數施加懲罰，適合比較不同變數數量的模型。"
  },
  "statistics-10::學習重點 3：共線性、殘差診斷與因子模型": {
    "tex": "VIF_j=\\frac{1}{1-R_j^2}",
    "note": "變異數膨脹因子；R_j² 是把 X_j 對其他自變數迴歸的判定係數。"
  },
  "statistics-11::學習重點 1：時間序列特徵、ACF 與平穩性": {
    "tex": "\\rho_k=\\frac{\\operatorname{Cov}(Y_t,Y_{t-k})}{\\operatorname{Var}(Y_t)}",
    "note": "落後 k 期的自相關係數；ACF 圖的基礎。"
  },
  "statistics-11::學習重點 2：隨機漫步、AR／MA 與單根": {
    "tex": "Y_t=c+\\phi Y_{t-1}+\\epsilon_t",
    "note": "AR(1) 模型；平穩條件為 |φ| < 1。"
  },
  "statistics-11::學習重點 3：季節性、波動度叢聚與預測評估": {
    "tex": "\\sigma_t^2=\\omega+\\alpha\\epsilon_{t-1}^2+\\beta\\sigma_{t-1}^2",
    "note": "GARCH(1,1)；α+β<1 時變異數會回到長期平均。"
  },
  "statistics-12::學習重點 1：VaR 的定義與三種估計法": {
    "tex": "VaR_\\alpha=V_0(z_\\alpha\\sigma-\\mu)",
    "note": "常態假設下的參數法 VaR；zα 為對應信賴水準的標準常態分位數。"
  },
  "statistics-12::學習重點 2：Expected Shortfall、時間平方根法則與尾端風險": {
    "tex": "ES_\\alpha=E[L\\mid L>VaR_\\alpha]",
    "note": "Expected Shortfall；超過 VaR 後的平均損失，通常大於 VaR。"
  },
  "statistics-12::學習重點 3：風險調整績效指標": {
    "tex": "S_p=\\frac{E(R_p)-R_f}{\\sigma_p}",
    "note": "Sharpe 指標；分母是總風險（標準差），不是 Beta。"
  },
  "statistics-01::學習重點 1：統計學": {
    "tex": "\\mu=\\frac{1}{N}\\sum_{i=1}^{N}X_i",
    "note": "母體平均數；母體所有成員已知時使用。"
  },
  "statistics-06::學習重點 4：其他離散分配：超幾何、幾何與負二項": {
    "tex": "P(X=k)=\\frac{\\binom{K}{k}\\binom{N-K}{n-k}}{\\binom{N}{n}}",
    "note": "超幾何分配；有限母體、不放回抽樣下抽到 k 個特徵的機率。"
  },
  "statistics-06::學習重點 5：其他連續分配：Gamma、Beta、Weibull 與厚尾分配": {
    "tex": "f(x)=\\frac{x^{k-1}e^{-x/\\theta}}{\\theta^k\\Gamma(k)}",
    "note": "Gamma 分配（shape-scale）；k 為形狀參數、θ 為尺度參數。"
  },
  "statistics-07::學習重點 5：抽樣分配關係、非中央分配與檢定選擇": {
    "tex": "T_\\nu^2\\sim F_{1,\\nu}",
    "note": "t 分配與 F 分配的關係；雙尾 t 檢定的平方等於 F(1,ν)。"
  },
  "statistics-07::學習重點 6：統計拔靴法與模擬": {
    "tex": "\\widehat{\\mathrm{SE}}_{\\text{boot}}=\\sqrt{\\frac{1}{B-1}\\sum_{b=1}^{B}\\left(\\hat\\theta_b^*-\\bar{\\hat\\theta}^*\\right)^2}",
    "note": "Bootstrap 標準誤；B 為重抽樣次數，θ*_b 為第 b 次重抽樣估計值。"
  },
  "statistics-08::學習重點 4：多重比較、無母數與常態性檢定": {
    "tex": "\\alpha_{\\text{Bonferroni}}=\\frac{\\alpha}{m}",
    "note": "Bonferroni 校正；m 為同時檢定的次數。"
  }
});
