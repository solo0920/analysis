/* 公式推導的先備公式、引用關係與別名
   1. FORMULA_REFERENCES：推導中會用到、但本身不在章節公式庫的數學工具或定義。
   2. FORMULA_DERIVATION_REFERENCES：每筆推導用到的先備公式，顯示在推導步驟上方。
   3. FORMULA_DERIVATION_ALIASES：同一公式在不同公式庫使用不同 id 時，指向既有的推導。
   只有需要推導的公式才建立推導或別名；定義式維持一般文字。 */

window.FORMULA_REFERENCES = window.FORMULA_REFERENCES || {};

Object.assign(window.FORMULA_REFERENCES, {
  "math.finite-geometric": {
    title: "有限等比級數求和",
    latex: String.raw`S_n=\sum_{k=0}^{n-1}ar^k=a\frac{1-r^n}{1-r}\quad(r\ne1)`,
    note: String.raw`\(a\) 是首項、\(r\) 是公比、\(n\) 是項數；\(r=1\) 時 \(S_n=na\)。`,
    steps: [
      {
        title: "寫出部分和",
        latex: String.raw`S_n=a+ar+ar^2+\cdots+ar^{n-1}`
      },
      {
        title: "乘上公比",
        latex: String.raw`rS_n=ar+ar^2+\cdots+ar^n`
      },
      {
        title: "兩式相減",
        body: String.raw`中間各項兩兩抵消。`,
        latex: String.raw`(1-r)S_n=a-ar^n=a(1-r^n)`
      },
      {
        title: "解出部分和",
        latex: String.raw`S_n=\frac{a(1-r^n)}{1-r}\quad(r\ne1)`
      }
    ]
  },

  "math.infinite-geometric": {
    title: "無窮等比級數求和",
    latex: String.raw`S=\sum_{k=0}^{\infty}ar^k=\frac{a}{1-r}\quad(|r|<1)`,
    note: String.raw`\(a\) 是首項、\(r\) 是公比；只有 \(|r|<1\) 時級數收斂，否則部分和會發散。`,
    steps: [
      {
        title: "寫出部分和",
        body: String.raw`無窮級數定義為部分和 \(S_N\) 在 \(N\to\infty\) 時的極限。`,
        latex: String.raw`S_N=\sum_{k=0}^{N-1}ar^k=a+ar+\cdots+ar^{N-1}`
      },
      {
        title: "乘公比後相減",
        latex: String.raw`(1-r)S_N=a-ar^N=a(1-r^N)`
      },
      {
        title: "解出部分和",
        latex: String.raw`S_N=\frac{a(1-r^N)}{1-r}\quad(r\ne1)`
      },
      {
        title: "取極限",
        latex: String.raw`S=\lim_{N\to\infty}S_N=\lim_{N\to\infty}\frac{a(1-r^N)}{1-r}`
      },
      {
        title: "收斂條件",
        body: String.raw`若 \(|r|<1\)，則 \(r^N\to0\)，極限存在；\(|r|\ge1\) 時部分和發散。`,
        latex: String.raw`S=\frac{a}{1-r}\quad(|r|<1)`
      }
    ]
  },

  "math.covariance": {
    title: "共變異數的定義",
    latex: String.raw`\operatorname{Cov}(X,Y)=E\left[(X-E(X))(Y-E(Y))\right]`,
    note: String.raw`共變異數衡量兩個變數共同變動的方向；正值代表同向、負值代表反向。`
  },

  "math.variance": {
    title: "變異數的定義",
    latex: String.raw`\operatorname{Var}(X)=E\left[(X-E(X))^2\right]`,
    note: String.raw`變異數是報酬偏離期望值的平方期望；開根號後為標準差。`
  },

  "math.expected-value": {
    title: "期望值的線性",
    latex: String.raw`E(aX+bY)=aE(X)+bE(Y)`,
    note: String.raw`期望值可以直接分配到加權平均，這是組合報酬可以加權平均的基礎。`
  },

  "math.present-value": {
    title: "複利折現",
    latex: String.raw`PV=\frac{FV}{(1+r)^n}`,
    note: String.raw`把 \(n\) 期後的現金流，以每期利率 \(r\) 折回今天。`
  },

  "finance.single-factor": {
    title: "單因子模型",
    latex: String.raw`R_i=\alpha_i+\beta_iR_M+\varepsilon_i,\quad \operatorname{Cov}(R_M,\varepsilon_i)=0`,
    note: String.raw`以市場報酬 \(R_M\) 解釋個別資產報酬；殘差 \(\varepsilon_i\) 與市場因子不相關。`
  }
});

window.FORMULA_DERIVATION_REFERENCES = window.FORMULA_DERIVATION_REFERENCES || {};

Object.assign(window.FORMULA_DERIVATION_REFERENCES, {
  "macro-03.tax": ["macro-03.equilibrium"],
  "macro-03.multipliers": ["macro-03.equilibrium"],
  "macro-03.paradox": ["macro-03.equilibrium"],
  "macro-08.adas": ["macro-07.islm"],
  "macro-11.open-multiplier": ["macro-03.equilibrium"],
  "macro-13.duration": ["macro-14.bond-price"],
  "macro-14.bond-price": ["math.present-value"],
  "macro-14.gordon": ["math.infinite-geometric"],

  "risk.corr": ["math.covariance", "math.variance"],
  "risk.portfolio-return": ["math.expected-value"],
  "risk.portfolio-variance": ["math.variance", "math.covariance", "risk.corr"],
  "portfolio.min-variance": ["risk.portfolio-variance"],
  "investment-04.cal": ["risk.portfolio-return", "risk.portfolio-variance"],
  "capm.cml": ["investment-04.cal"],
  "portfolio.beta": ["math.covariance", "math.variance"],
  "capm.required": ["capm.cml"],
  "investment-05::學習重點 2：證券市場線與必要報酬率": ["capm.required", "portfolio.beta"],
  "investment-05::學習重點 5：總風險分解（單因子模型）": ["finance.single-factor", "math.variance"],
  "investment-05.correlation": ["finance.single-factor", "math.covariance"],
  "investment-05::學習重點 7：投資組合殘差變異數公式": ["finance.single-factor", "math.variance"],
  "investment-05::學習重點 8：單因子模型 R² 與非系統風險（考試精簡版）": ["investment-05::學習重點 5：總風險分解（單因子模型）"],

  "investment-07.tvm": ["math.finite-geometric"],
  "bond.zero": ["math.present-value"],
  "investment-07::學習重點 1：債券價格與現金流": ["math.present-value"],
  "investment-07.duration": ["investment-07::學習重點 1：債券價格與現金流"],
  "bond.convexity": ["investment-07.duration"],
  "investment-07::學習重點 6：債券投資組合管理": ["investment-07.duration"],

  "equity.zero-growth": ["math.infinite-geometric"],
  "equity.gordon": ["math.infinite-geometric"],
  "equity.required-return": ["equity.gordon"],
  "equity.pvgo": ["equity.zero-growth"],
  "dupont-roe": ["net-margin", "asset-turnover", "equity-multiplier"],

  "investment-09.delta-hedge": ["investment-09::學習重點 3：二項式選擇權定價"],
  "investment-09.black-scholes": ["investment-09::學習重點 3：二項式選擇權定價"],

  "risk.hedge-ratio": ["math.covariance", "math.variance"],
  "investment-10::學習重點 3：避險與交易策略": ["portfolio.beta"],

  "jensen-alpha": ["capm.required"],
  "performance.m2": ["investment-04.cal", "sharpe-ratio"],
  "capital.dtl": ["capital.dol", "capital.dfl"],
  "sharpe-ratio": ["investment-04.cal"]
});

window.FORMULA_DERIVATION_ALIASES = window.FORMULA_DERIVATION_ALIASES || {};

Object.assign(window.FORMULA_DERIVATION_ALIASES, {
  "tvm.pv": "investment-07.tvm",
  "tvm.fv": "investment-07.tvm",
  "tvm.pva": "investment-07.tvm",
  "tvm.perpetuity": "equity.zero-growth",
  "capm.beta": "investment-05::學習重點 2：證券市場線與必要報酬率",
  "equity.d1": "investment-08.growth-inputs",
  "equity.growth": "investment-08.growth-inputs",
  "bond.price": "investment-07::學習重點 1：債券價格與現金流",
  "bond.macaulay": "investment-07.duration",
  "bond.modified": "investment-07.duration",
  "bond.duration-approx": "investment-07.duration",
  "bond.convexity-approx": "bond.convexity",
  "deriv.forward-price": "investment-10.forward-price",
  "deriv.forward-discrete": "investment-10.forward-price",
  "deriv.futures-hedge": "investment-10::學習重點 3：避險與交易策略",
  "option.risk-neutral": "investment-09::學習重點 3：二項式選擇權定價",
  "option.binomial-call": "investment-09::學習重點 3：二項式選擇權定價",
  "option.binomial-put": "investment-09::學習重點 3：二項式選擇權定價",
  "option.black-scholes-call": "investment-09.black-scholes",
  "option.put-call-parity": "deriv.put-call-parity",
  "option.put-call-parity-call": "deriv.put-call-parity",
  "option.put-call-parity-put": "deriv.put-call-parity"
});
