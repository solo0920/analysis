/* 投資學 — 公式專區的推導內容
   以公式 id 為鍵，對應 content-investment-chapter-formulas.js 的條目。
   每筆包含 title、lead、steps（title/body/latex）、result 與 note；
   只有需要推導的公式才收錄，定義式不強行補推導。 */

window.FORMULA_DERIVATIONS = window.FORMULA_DERIVATIONS || {};

Object.assign(window.FORMULA_DERIVATIONS, {
  "investment-02.discount-rate": {
    title: "票券貼現率：以面額為基礎的年化折價",
    lead: String.raw`票券市場習慣用「面額」而不是「買價」作為貼現率的基礎，並以 360 天年化。`,
    steps: [
      {
        title: "貼現金額",
        body: String.raw`面額 \(F\) 與買價 \(P\) 的差額，就是投資人賺到的折價。`,
        latex: String.raw`\text{貼現金額}=F-P`
      },
      {
        title: "以面額為基礎",
        body: String.raw`票券貼現率的分母是面額，不是買價。`,
        latex: String.raw`\text{貼現率}=\frac{F-P}{F}\times\frac{360}{d}`
      },
      {
        title: "由貼現率反推價格",
        body: String.raw`把上式移項，可以用報價的貼現率算出買價。`,
        latex: String.raw`P=F\left(1-\text{貼現率}\times\frac{d}{360}\right)`
      }
    ],
    result: String.raw`\text{貼現率}=\frac{F-P}{F}\times\frac{360}{d},\qquad P=F\left(1-\text{貼現率}\times\frac{d}{360}\right)`,
    note: String.raw`\(d\) 是距到期天數。貼現率用的是單利與 360 天慣例，和以買價為基礎的持有期間報酬率不同；天數與年化基準要一致。`
  },

  "risk.geometric": {
    title: "幾何平均報酬率：從複利終值反推",
    lead: String.raw`幾何平均是讓「每期都賺同一個報酬率」也能得到相同終值的報酬率。`,
    steps: [
      {
        title: "設定終值",
        body: String.raw`若每期都賺 \(R_G\)，\(n\) 期後的終值為 \((1+R_G)^n\)；它必須等於實際各期報酬複利後的終值。`,
        latex: String.raw`(1+R_G)^n=(1+R_1)(1+R_2)\cdots(1+R_n)`
      },
      {
        title: "開 n 次方",
        latex: String.raw`1+R_G=\left[\prod_{i=1}^{n}(1+R_i)\right]^{1/n}`
      },
      {
        title: "扣掉 1",
        latex: String.raw`R_G=\left[\prod_{i=1}^{n}(1+R_i)\right]^{1/n}-1`
      }
    ],
    result: String.raw`R_G=\left[\prod_{i=1}^{n}(1+R_i)\right]^{1/n}-1`,
    note: String.raw`幾何平均不會大於算術平均；報酬波動越大，兩者差距越大。長期績效應以幾何平均衡量。`
  },

  "risk.corr": {
    title: "相關係數：把共變異數標準化",
    lead: String.raw`共變異數有單位，除以兩資產的標準差後，會變成 \(-1\) 到 \(1\) 的純數。`,
    steps: [
      {
        title: "標準化",
        body: String.raw`把報酬減去期望值，再除以標準差。`,
        latex: String.raw`z_i=\frac{R_i-E(R_i)}{\sigma_i},\qquad z_j=\frac{R_j-E(R_j)}{\sigma_j}`
      },
      {
        title: "定義相關係數",
        body: String.raw`相關係數是兩個標準化變數的期望乘積。`,
        latex: String.raw`\rho_{ij}=E(z_iz_j)=\frac{E[(R_i-E(R_i))(R_j-E(R_j))]}{\sigma_i\sigma_j}`
      },
      {
        title: "代入共變異數",
        latex: String.raw`\rho_{ij}=\frac{\operatorname{Cov}(R_i,R_j)}{\sigma_i\sigma_j}`
      }
    ],
    result: String.raw`\rho_{ij}=\frac{\operatorname{Cov}(R_i,R_j)}{\sigma_i\sigma_j}`,
    note: String.raw`\(\rho=1\) 完全正相關、\(\rho=-1\) 完全負相關、\(\rho=0\) 只表示沒有線性關係，不代表獨立。`
  },

  "risk.portfolio-return": {
    title: "投資組合期望報酬：期望值的線性",
    lead: String.raw`組合報酬是各資產報酬的加權平均，期望值運算可以直接分配到每一項。`,
    steps: [
      {
        title: "組合報酬",
        latex: String.raw`R_p=w_1R_1+w_2R_2`
      },
      {
        title: "取期望值",
        body: String.raw`期望值具有線性，權重是常數可以提出來。`,
        latex: String.raw`E(R_p)=w_1E(R_1)+w_2E(R_2)`
      },
      {
        title: "用權重加總改寫",
        body: String.raw`若 \(w_1+w_2=1\)，可把報酬寫成以資產 2 為基準加上超額部分。`,
        latex: String.raw`E(R_p)=R_2+w_1[E(R_1)-R_2]`
      }
    ],
    result: String.raw`E(R_p)=w_1E(R_1)+w_2E(R_2)`,
    note: String.raw`報酬可以加權平均，風險不行；組合風險還要考慮兩資產的共變異數。`
  },

  "risk.portfolio-variance": {
    title: "兩資產組合變異數：展開平方項",
    lead: String.raw`先把組合報酬減去期望值，再平方取期望值。`,
    steps: [
      {
        title: "報酬偏差",
        latex: String.raw`R_p-E(R_p)=w_1(R_1-E(R_1))+w_2(R_2-E(R_2))`
      },
      {
        title: "平方後取期望值",
        body: String.raw`交叉項的期望值就是共變異數 \(\operatorname{Cov}(R_1,R_2)\)。`,
        latex: String.raw`\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\operatorname{Cov}(R_1,R_2)`
      },
      {
        title: "改用相關係數",
        latex: String.raw`\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho_{12}\sigma_1\sigma_2`
      }
    ],
    result: String.raw`\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\rho_{12}\sigma_1\sigma_2`,
    note: String.raw`當 \(\rho<1\) 時，分散化會降低風險；\(\rho=1\) 時組合標準差只是兩資產標準差的加權平均。`
  },

  "portfolio.min-variance": {
    title: "最小變異數權重：對權重微分求極值",
    lead: String.raw`把兩資產權重寫成 \(w\) 與 \(1-w\)，對組合變異數微分，令導數為零。`,
    steps: [
      {
        title: "以 w 表示組合變異數",
        latex: String.raw`\sigma_p^2=w^2\sigma_1^2+(1-w)^2\sigma_2^2+2w(1-w)\operatorname{Cov}_{12}`
      },
      {
        title: "對 w 微分",
        latex: String.raw`\frac{d\sigma_p^2}{dw}=2w\sigma_1^2-2(1-w)\sigma_2^2+2(1-2w)\operatorname{Cov}_{12}=0`
      },
      {
        title: "解出 w",
        latex: String.raw`w(\sigma_1^2+\sigma_2^2-2\operatorname{Cov}_{12})=\sigma_2^2-\operatorname{Cov}_{12}`
      }
    ],
    result: String.raw`w_1=\frac{\sigma_2^2-\operatorname{Cov}_{12}}{\sigma_1^2+\sigma_2^2-2\operatorname{Cov}_{12}}`,
    note: String.raw`若兩資產完全正相關，分母可能為零，最小變異數組合會退化；實務上還要加上權重不可為負等限制。`
  },

  "investment-04.cal": {
    title: "資本配置線：風險資產與無風險資產的組合",
    lead: String.raw`把一部分資金放在風險資產 \(P\)，其餘放在無風險資產，消去權重後得到 CAL。`,
    steps: [
      {
        title: "組合期望報酬",
        body: String.raw`設風險資產權重為 \(w\)，無風險資產權重為 \(1-w\)。`,
        latex: String.raw`E(R_c)=wE(R_p)+(1-w)R_f=R_f+w[E(R_p)-R_f]`
      },
      {
        title: "組合標準差",
        body: String.raw`無風險資產標準差為 0，且與風險資產的共變異數為 0，所以只有風險資產貢獻波動。`,
        latex: String.raw`\sigma_c=w\sigma_p`
      },
      {
        title: "消去 w",
        body: String.raw`由 \(\sigma_c=w\sigma_p\) 得到 \(w=\sigma_c/\sigma_p\)，代回期望報酬。`,
        latex: String.raw`E(R_c)=R_f+\frac{E(R_p)-R_f}{\sigma_p}\sigma_c`
      }
    ],
    result: String.raw`E(R_c)=R_f+\frac{E(R_p)-R_f}{\sigma_p}\sigma_c`,
    note: String.raw`CAL 的斜率就是夏普比率。\(w>1\) 表示借錢投資風險資產，\(w<0\) 表示放空風險資產。`
  },

  "capm.cml": {
    title: "資本市場線：CAL 的市場組合特例",
    lead: String.raw`當所有投資人都持有市場組合 \(M\) 作為風險資產時，CAL 就變成 CML。`,
    steps: [
      {
        title: "CAL 一般式",
        latex: String.raw`E(R_c)=R_f+\frac{E(R_p)-R_f}{\sigma_p}\sigma_c`
      },
      {
        title: "以市場組合取代風險資產",
        body: String.raw`效率前緣與 CAL 的切點是市場組合，因此 \(P=M\)。`,
        latex: String.raw`E(R_p)=R_f+\frac{E(R_m)-R_f}{\sigma_m}\sigma_p`
      }
    ],
    result: String.raw`E(R_p)=R_f+\frac{E(R_m)-R_f}{\sigma_m}\sigma_p`,
    note: String.raw`CML 用總風險 \(\sigma\) 定價，只適用於效率組合；個別資產位於 CML 下方，要用 SML 的 \(\beta\) 定價。`
  },

  "portfolio.beta": {
    title: "組合 Beta：共變異數的線性組合",
    lead: String.raw`Beta 是資產報酬與市場報酬的共變異數除以市場變異數；組合 Beta 就是個別 Beta 的加權平均。`,
    steps: [
      {
        title: "組合 Beta 定義",
        latex: String.raw`\beta_p=\frac{\operatorname{Cov}(R_p,R_m)}{\operatorname{Var}(R_m)}`
      },
      {
        title: "代入組合報酬",
        latex: String.raw`R_p=\sum_iw_iR_i`
      },
      {
        title: "共變異數線性",
        latex: String.raw`\beta_p=\sum_iw_i\frac{\operatorname{Cov}(R_i,R_m)}{\sigma_m^2}=\sum_iw_i\beta_i`
      }
    ],
    result: String.raw`\beta_p=\sum_iw_i\beta_i`,
    note: String.raw`Beta 可以加權平均，Alpha 也可以；但變異數不是簡單加權，還要考慮共變異數。`
  },

  "capm.required": {
    title: "CAPM 必要報酬率：市場風險價格",
    lead: String.raw`CAPM 說超額報酬只補償無法分散的系統風險，而風險價格由市場組合決定。`,
    steps: [
      {
        title: "市場組合的風險價格",
        body: String.raw`市場組合的 \(\beta=1\)，超額報酬為 \(E(R_m)-R_f\)，因此每單位 \(\beta\) 的價格為 \(\lambda=E(R_m)-R_f\)。`,
        latex: String.raw`\lambda=E(R_m)-R_f`
      },
      {
        title: "個別資產的必要超額報酬",
        body: String.raw`資產 \(i\) 的系統風險是 \(\beta_i\)，所以必要超額報酬為 \(\beta_i\lambda\)。`,
        latex: String.raw`E(R_i)-R_f=\beta_i[E(R_m)-R_f]`
      },
      {
        title: "移項得到 SML",
        latex: String.raw`E(R_i)=R_f+\beta_i[E(R_m)-R_f]`
      }
    ],
    result: String.raw`E(R_i)=R_f+\beta_i[E(R_m)-R_f]`,
    note: String.raw`\(\beta=0\) 時必要報酬等於無風險利率；\(\beta=1\) 時等於市場期望報酬。CAPM 的推導核心是市場組合位於效率前緣。`
  },

  "investment-05::學習重點 2：證券市場線與必要報酬率": {
    title: "Beta 與 Alpha：回歸斜率與超額報酬",
    lead: String.raw`Beta 是最小平方法回歸的斜率；Alpha 是實際報酬減掉 CAPM 必要報酬。`,
    steps: [
      {
        title: "超額報酬回歸",
        latex: String.raw`R_i-R_f=\alpha_i+\beta_i(R_m-R_f)+\epsilon_i`
      },
      {
        title: "Beta 是最佳斜率",
        body: String.raw`最小化殘差平方和，對 \(\beta_i\) 微分為零，得到共變異數除以市場變異數。`,
        latex: String.raw`\beta_i=\frac{\operatorname{Cov}(R_i,R_m)}{\operatorname{Var}(R_m)}`
      },
      {
        title: "Alpha 是實際減必要",
        latex: String.raw`\alpha_i=E(R_i)-[R_f+\beta_i(E(R_m)-R_f)]`
      }
    ],
    result: String.raw`\beta_i=\frac{\operatorname{Cov}(R_i,R_m)}{\operatorname{Var}(R_m)},\qquad \alpha=\text{實際報酬}-\text{CAPM 必要報酬}`,
    note: String.raw`Alpha 為正表示打敗 CAPM 的預期；Beta 衡量系統風險，不是總風險。`
  },

  "investment-05::學習重點 5：總風險分解（單因子模型）": {
    title: "總風險分解：系統風險加非系統風險",
    lead: String.raw`對單因子模型取變異數，並利用市場報酬與殘差不相關的假設。`,
    steps: [
      {
        title: "單因子模型",
        latex: String.raw`R_i=\alpha_i+\beta_iR_M+\epsilon_i`
      },
      {
        title: "取變異數",
        body: String.raw`變異數展開會出現市場變異數、殘差變異數與交叉項。`,
        latex: String.raw`\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\epsilon i}^2+2\beta_i\operatorname{Cov}(R_M,\epsilon_i)`
      },
      {
        title: "代入關鍵假設",
        body: String.raw`單因子模型假設 \(\operatorname{Cov}(R_M,\epsilon_i)=0\)，交叉項消失。`,
        latex: String.raw`\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\epsilon i}^2`
      }
    ],
    result: String.raw`\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\epsilon i}^2`,
    note: String.raw`系統風險 \(\beta_i^2\sigma_M^2\) 無法分散；非系統風險 \(\sigma_{\epsilon i}^2\) 可透過分散投資降低。`
  },

  "investment-05.correlation": {
    title: "單因子模型：共變異數與相關係數",
    lead: String.raw`兩資產只透過共同市場因子連動，殘差彼此不相關。`,
    steps: [
      {
        title: "兩資產模型",
        latex: String.raw`R_i=\alpha_i+\beta_iR_M+\epsilon_i,\qquad R_j=\alpha_j+\beta_jR_M+\epsilon_j`
      },
      {
        title: "展開共變異數",
        body: String.raw`常數項不影響共變異數，四項中只有市場因子項會留下。`,
        latex: String.raw`\operatorname{Cov}(R_i,R_j)=\beta_i\beta_j\operatorname{Cov}(R_M,R_M)+\beta_i\operatorname{Cov}(R_M,\epsilon_j)+\beta_j\operatorname{Cov}(\epsilon_i,R_M)+\operatorname{Cov}(\epsilon_i,\epsilon_j)`
      },
      {
        title: "代入假設",
        body: String.raw`\(\operatorname{Cov}(R_M,\epsilon)=0\)、\(\operatorname{Cov}(\epsilon_i,\epsilon_j)=0\)，所以只剩市場項。`,
        latex: String.raw`\operatorname{Cov}(R_i,R_j)=\beta_i\beta_j\sigma_M^2`
      },
      {
        title: "除以兩資產標準差",
        latex: String.raw`\rho_{ij}=\frac{\operatorname{Cov}(R_i,R_j)}{\sigma_i\sigma_j}=\frac{\beta_i\beta_j\sigma_M^2}{\sigma_i\sigma_j}`
      }
    ],
    result: String.raw`\rho_{ij}=\frac{\beta_i\beta_j\sigma_M^2}{\sigma_i\sigma_j}`,
    note: String.raw`分子是市場變異數 \(\sigma_M^2\)，不是市場標準差 \(\sigma_M\)；分母是兩資產的總標準差，不是 \(\beta_i\beta_j\)。`
  },

  "investment-05::學習重點 7：投資組合殘差變異數公式": {
    title: "投資組合殘差變異數：加權殘差的變異數",
    lead: String.raw`組合殘差是個股殘差的加權平均，其變異數取決於殘差共變異數矩陣。`,
    steps: [
      {
        title: "組合殘差",
        latex: String.raw`\epsilon_p=\sum_iw_i\epsilon_i`
      },
      {
        title: "一般式",
        latex: String.raw`\sigma_{\epsilon p}^2=\sum_i\sum_jw_iw_j\operatorname{Cov}(\epsilon_i,\epsilon_j)=\mathbf{w}'D\mathbf{w}`
      },
      {
        title: "殘差互不相關",
        body: String.raw`若 \(i\ne j\) 時 \(\operatorname{Cov}(\epsilon_i,\epsilon_j)=0\)，矩陣 \(D\) 為對角矩陣。`,
        latex: String.raw`\sigma_{\epsilon p}^2=\sum_{i=1}^{N}w_i^2\sigma_{\epsilon i}^2`
      },
      {
        title: "等權重特例",
        body: String.raw`令 \(w_i=1/N\)，則組合殘差變異數是平均殘差變異數除以 \(N\)。`,
        latex: String.raw`\sigma_{\epsilon p}^2=\frac{1}{N^2}\sum_i\sigma_{\epsilon i}^2=\frac{\overline{\sigma_\epsilon^2}}{N}`
      }
    ],
    result: String.raw`\sigma_{\epsilon p}^2=\mathbf{w}'D\mathbf{w}=\sum_iw_i^2\sigma_{\epsilon i}^2=\frac{\overline{\sigma_\epsilon^2}}{N}`,
    note: String.raw`\(N\to\infty\) 時等權重殘差變異數趨近 0，這就是分散化效果。殘差若相關，就不能省略交叉項。`
  },

  "investment-05::學習重點 8：單因子模型 R² 與非系統風險（考試精簡版）": {
    title: "R² 與非系統風險比例：變異數分解",
    lead: String.raw`把總變異數拆成市場因子解釋的部分與殘差部分，就能得到 \(R^2\)。`,
    steps: [
      {
        title: "總風險分解",
        latex: String.raw`\sigma_i^2=\beta_i^2\sigma_m^2+\sigma_{\epsilon i}^2`
      },
      {
        title: "解釋比例",
        body: String.raw`市場因子解釋的變異數占總變異數的比例就是 \(R^2\)。`,
        latex: String.raw`R_i^2=\frac{\beta_i^2\sigma_m^2}{\sigma_i^2}`
      },
      {
        title: "未解釋比例",
        latex: String.raw`1-R_i^2=\frac{\sigma_{\epsilon i}^2}{\sigma_i^2}`
      }
    ],
    result: String.raw`R_i^2=\frac{\beta_i^2\sigma_m^2}{\sigma_i^2},\qquad 1-R_i^2=\frac{\sigma_{\epsilon i}^2}{\sigma_i^2}`,
    note: String.raw`\(R^2\) 高只代表系統風險占比高，不代表報酬高；它衡量的是市場因子對報酬變異的解釋力。`
  },

  "tvm.ear": {
    title: "有效年利率：把名目利率換成一年實際成長率",
    lead: String.raw`名目利率 \(r\) 每年複利 \(m\) 次時，每期利率是 \(r/m\)；把一年內滾入的複利效果算進去，就是有效年利率。`,
    steps: [
      {
        title: "每期利率",
        body: String.raw`一年複利 \(m\) 次，每次以 \(r/m\) 計息。`,
        latex: String.raw`i_{\text{每期}}=\frac{r}{m}`
      },
      {
        title: "一年後終值",
        body: String.raw`本金 1 元經過 \(m\) 期複利後的終值。`,
        latex: String.raw`1\times\left(1+\frac{r}{m}\right)^m`
      },
      {
        title: "扣掉本金",
        body: String.raw`有效年利率是「一年後的成長比例」減 1。`,
        latex: String.raw`EAR=\left(1+\frac{r}{m}\right)^m-1`
      }
    ],
    result: String.raw`EAR=\left(1+\frac{r}{m}\right)^m-1`,
    note: String.raw`\(m\to\infty\) 時 \(EAR\to e^r-1\)，就是連續複利。名目利率相同時，複利次數越多，有效年利率越高。`
  },

  "bond.zero": {
    title: "零息債券價格：只有到期面額的現值",
    lead: String.raw`零息債券期間不付息，投資人只在到期日收到面額 \(F\)，所以價格就是面額的折現值。`,
    steps: [
      {
        title: "現金流",
        body: String.raw`到期前沒有票息，只有第 \(n\) 期收到面額。`,
        latex: String.raw`CF_t=0\quad(t=1,\dots,n-1),\qquad CF_n=F`
      },
      {
        title: "折現",
        body: String.raw`把面額以到期殖利率 \(y\) 折現 \(n\) 期。`,
        latex: String.raw`P=\frac{F}{(1+y)^n}`
      }
    ],
    result: String.raw`P=\frac{F}{(1+y)^n}`,
    note: String.raw`零息債券的存續期間等於到期期間；價格對殖利率的敏感度比同到期日的付息債券高。`
  },

  "risk.var": {
    title: "風險值 VaR：常態報酬下的尾端分位數",
    lead: String.raw`VaR 是「在給定信心水準下，特定期間內最多可能損失多少」；常態假設下可以用標準常態分位數直接換算。`,
    steps: [
      {
        title: "報酬分配",
        body: String.raw`假設期間報酬 \(R\) 服從常態分配，期望值 \(\mu\)、標準差 \(\sigma\)。`,
        latex: String.raw`R\sim N(\mu,\sigma^2)`
      },
      {
        title: "標準化",
        body: String.raw`把報酬減去期望值、除以標準差。`,
        latex: String.raw`Z=\frac{R-\mu}{\sigma}\sim N(0,1)`
      },
      {
        title: "尾端機率",
        body: String.raw`VaR 對應左尾機率 \(\alpha\)，例如 95% 信心水準對應 \(\alpha=5\%\)。`,
        latex: String.raw`P(R\le -VaR_\alpha)=\alpha\quad\Longleftrightarrow\quad \frac{-VaR_\alpha-\mu}{\sigma}=z_\alpha`
      },
      {
        title: "解出 VaR",
        body: String.raw`\(z_\alpha\) 是標準常態左尾 \(\alpha\) 分位數（通常為負值）。`,
        latex: String.raw`VaR_\alpha=-(\mu+z_\alpha\sigma)`
      }
    ],
    result: String.raw`VaR_\alpha=-(\mu+z_\alpha\sigma)`,
    note: String.raw`常態假設低估厚尾風險；實務上會用歷史模擬、蒙地卡羅或極值理論補強。VaR 只說「最多損失」的分位數，沒有描述超過 VaR 後的損失大小。`
  },

  "capital.dol": {
    title: "營運槓桿程度：EBIT 對銷售變動的敏感度",
    lead: String.raw`營運槓桿衡量銷售變動 1% 時，營業利益變動幾%。固定成本越高，槓桿越大。`,
    steps: [
      {
        title: "營業利益",
        body: String.raw`售價 \(P\)、單位變動成本 \(V\)、固定成本 \(FC\)、銷量 \(Q\)。`,
        latex: String.raw`EBIT=Q(P-V)-FC`
      },
      {
        title: "銷售變動的影響",
        body: String.raw`固定成本不隨銷量變動，所以 EBIT 的變動只來自邊際貢獻。`,
        latex: String.raw`\Delta EBIT=(P-V)\Delta Q`
      },
      {
        title: "寫成百分比",
        latex: String.raw`\%\Delta EBIT=\frac{(P-V)\Delta Q}{EBIT},\qquad \%\Delta Sales=\frac{P\Delta Q}{PQ}=\frac{\Delta Q}{Q}`
      },
      {
        title: "相除",
        body: String.raw`把兩個百分比相除，整理後分子是總邊際貢獻。`,
        latex: String.raw`DOL=\frac{\%\Delta EBIT}{\%\Delta Sales}=\frac{Q(P-V)}{EBIT}=\frac{\text{邊際貢獻}}{EBIT}`
      }
    ],
    result: String.raw`DOL=\frac{Q(P-V)}{EBIT}=\frac{\text{邊際貢獻}}{EBIT}`,
    note: String.raw`固定成本越高，EBIT 越小，DOL 越大；景氣好時放大獲利，景氣差時放大虧損。`
  },

  "capital.dfl": {
    title: "財務槓桿程度：EPS 對 EBIT 變動的敏感度",
    lead: String.raw`財務槓桿衡量 EBIT 變動 1% 時，每股盈餘變動幾%。利息是固定費用，會放大 EPS 的波動。`,
    steps: [
      {
        title: "每股盈餘",
        body: String.raw`利息 \(I\)、稅率 \(T\)、流通在外股數 \(N\)。`,
        latex: String.raw`EPS=\frac{(EBIT-I)(1-T)}{N}`
      },
      {
        title: "EBIT 變動",
        body: String.raw`利息與稅率不變時，EPS 的變動只來自 EBIT。`,
        latex: String.raw`\Delta EPS=\frac{\Delta EBIT(1-T)}{N}`
      },
      {
        title: "相除",
        latex: String.raw`DFL=\frac{\%\Delta EPS}{\%\Delta EBIT}=\frac{\Delta EBIT(1-T)/N}{(EBIT-I)(1-T)/N}\cdot\frac{EBIT}{\Delta EBIT}`
      },
      {
        title: "整理",
        latex: String.raw`DFL=\frac{EBIT}{EBIT-I}`
      }
    ],
    result: String.raw`DFL=\frac{EBIT}{EBIT-I}`,
    note: String.raw`\(EBIT\) 越接近利息 \(I\)，DFL 越大，財務風險越高；\(I=0\) 時 DFL=1。`
  },

  "capital.dtl": {
    title: "總槓桿程度：銷售變動對 EPS 的總效果",
    lead: String.raw`總槓桿把營運槓桿與財務槓桿串起來，衡量銷售變動 1% 時 EPS 變動幾%。`,
    steps: [
      {
        title: "定義",
        latex: String.raw`DTL=\frac{\%\Delta EPS}{\%\Delta Sales}`
      },
      {
        title: "拆成兩段",
        body: String.raw`用 EBIT 當中介，把總效果拆成「銷售→EBIT」與「EBIT→EPS」兩段。`,
        latex: String.raw`DTL=\frac{\%\Delta EPS}{\%\Delta EBIT}\times\frac{\%\Delta EBIT}{\%\Delta Sales}`
      },
      {
        title: "代入定義",
        latex: String.raw`DTL=DFL\times DOL`
      }
    ],
    result: String.raw`DTL=DOL\times DFL`,
    note: String.raw`總槓桿同時包含營運風險與財務風險；固定成本與利息越高，DTL 越大。`
  },

  "investment-07.tvm": {
    title: "貨幣時間價值：複利、折現與年金",
    lead: String.raw`從複利終值反推現值，再把年金寫成等比級數。`,
    steps: [
      {
        title: "複利終值",
        latex: String.raw`FV=PV(1+r)^n`
      },
      {
        title: "折現",
        latex: String.raw`PV=\frac{FV}{(1+r)^n}`
      },
      {
        title: "年金現值",
        body: String.raw`每期固定支付 \(PMT\)，把各期折現值相加，是公比 \(1/(1+r)\) 的等比級數。`,
        latex: String.raw`PVA=PMT\sum_{t=1}^{n}\frac{1}{(1+r)^t}=PMT\frac{1-(1+r)^{-n}}{r}`
      }
    ],
    result: String.raw`PV=\frac{FV}{(1+r)^n},\qquad PVA=PMT\frac{1-(1+r)^{-n}}{r}`,
    note: String.raw`\(r=0\) 時年金現值退化為 \(PMT\times n\)。期初年金（annuity due）要把答案再乘上 \((1+r)\)。`
  },

  "investment-07::學習重點 1：債券價格與現金流": {
    title: "債券價格：票息與面額的現值",
    lead: String.raw`債券的現金流是每期票息與到期面額，價格就是這些現金流的現值合計。`,
    steps: [
      {
        title: "現金流",
        latex: String.raw`CF_t=C\ (t=1,\dots,n-1),\qquad CF_n=C+F`
      },
      {
        title: "逐期折現",
        latex: String.raw`P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n}`
      },
      {
        title: "價格與殖利率反向",
        body: String.raw`殖利率上升，所有現金流的折現值下降，因此價格下跌。`,
        latex: String.raw`\frac{dP}{dy}<0`
      }
    ],
    result: String.raw`P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n}`,
    note: String.raw`票面利率等於殖利率時價格等於面額；溢價或折價債券的價格會隨到期日接近而收斂到面額。`
  },

  "investment-07.duration": {
    title: "存續期間與修正存續期間：價格對利率的敏感度",
    lead: String.raw`Macaulay duration 是現金流時間的加權平均；修正存續期間是一階價格敏感度。`,
    steps: [
      {
        title: "債券價格",
        latex: String.raw`P=\sum_tCF_t(1+y)^{-t}`
      },
      {
        title: "Macaulay duration",
        latex: String.raw`D_M=\frac{\sum_tt\cdot PV(CF_t)}{P}`
      },
      {
        title: "對殖利率微分",
        latex: String.raw`\frac{dP}{dy}=-\sum_ttCF_t(1+y)^{-t-1}=-\frac{D_M}{1+y}P`
      },
      {
        title: "修正存續期間",
        body: String.raw`若一年付息 \(m\) 次，分母改為 \(1+y/m\)；價格變動率近似為 \(-D_{\text{mod}}\Delta y\)。`,
        latex: String.raw`D_{\text{mod}}=\frac{D_M}{1+y/m},\qquad \frac{\Delta P}{P}\approx-D_{\text{mod}}\Delta y`
      }
    ],
    result: String.raw`D_M=\frac{\sum_tt\cdot PV(CF_t)}{P},\qquad D_{\text{mod}}=\frac{D_M}{1+y/m}`,
    note: String.raw`\(D_{\text{mod}}\) 越大，利率風險越大；零息債券的 \(D_M\) 等於到期期間。可買回債券的有效存續期間會隨利率變動，低利率時可能縮短，應另看有效凸性。`
  },

  "bond.convexity": {
    title: "凸性：存續期間之外的第二階修正",
    lead: String.raw`價格對殖利率的關係不是直線；凸性補捉利率變動較大時的二階效果。`,
    steps: [
      {
        title: "二階泰勒展開",
        latex: String.raw`\frac{\Delta P}{P}\approx-D_{\text{mod}}\Delta y+\frac{1}{2}C(\Delta y)^2`
      },
      {
        title: "凸性定義",
        body: String.raw`凸性是價格對殖利率的二階導數除以價格，對應現金流的 \(t(t+1)\) 項。`,
        latex: String.raw`C=\frac{1}{P}\sum_t\frac{t(t+1)CF_t}{(1+y)^{t+2}}`
      },
      {
        title: "為什麼重要",
        body: String.raw`凸性為正時，利率下降的價格漲幅大於利率上升的價格跌幅，對投資人有利。`
      },
      {
        title: "可買回債券的負凸性",
        body: String.raw`可買回債券等於普通債券減去買回權價值。低利率時買回權價值上升，價格上漲被買回價截斷，曲線凹向原點，凸性可能由正轉負。`,
        latex: String.raw`P_{\text{callable}}=P_{\text{straight}}-V_{\text{call}},\qquad C_{\text{callable}}<0\ \text{（低利率區間）}`
      }
    ],
    result: String.raw`\text{Convexity}=\frac{1}{P}\sum_t\frac{t(t+1)CF_t}{(1+y)^{t+2}}`,
    note: String.raw`存續期間只捕捉一階效果；利率變動越大，凸性項越重要。可買回債券在低利率區間可能出現負凸性（曲線凹向原點），此時凸性項為負，價格上漲空間受買回價限制。`
  },

  "investment-07::學習重點 4：利率期限結構": {
    title: "利率期限結構：即期利率與遠期利率的無套利關係",
    lead: String.raw`同一個 \(n\) 年投資，可以一次鎖定即期利率，也可以逐年滾動；無套利下兩者相等。`,
    steps: [
      {
        title: "一次鎖定",
        latex: String.raw`(1+y_n)^n`
      },
      {
        title: "逐年滾動",
        latex: String.raw`(1+y_1)(1+f_2)\cdots(1+f_n)`
      },
      {
        title: "無套利條件",
        latex: String.raw`(1+y_n)^n=(1+y_1)(1+f_2)\cdots(1+f_n)`
      },
      {
        title: "解出遠期利率",
        latex: String.raw`1+f_n=\frac{(1+y_n)^n}{(1+y_{n-1})^{n-1}}`
      }
    ],
    result: String.raw`(1+y_n)^n=(1+y_1)(1+f_2)\cdots(1+f_n)`,
    note: String.raw`\(f_n\) 是第 \(n\) 年的隱含一年期遠期利率。曲線上升可能來自預期短期利率上升，也可能來自期限溢酬。`
  },

  "investment-07::學習重點 5：利率水準的決定": {
    title: "費雪方程式：名目利率與實質利率",
    lead: String.raw`用實質購買力定義實質報酬，再整理成 Fisher 方程式。`,
    steps: [
      {
        title: "實質報酬",
        latex: String.raw`1+r=\frac{1+i}{1+\pi^e}`
      },
      {
        title: "交叉相乘",
        latex: String.raw`1+i=(1+r)(1+\pi^e)`
      },
      {
        title: "近似",
        body: String.raw`展開後忽略 \(r\pi^e\)。`,
        latex: String.raw`i\approx r+\pi^e`
      }
    ],
    result: String.raw`i\approx r+\pi^e`,
    note: String.raw`精確式與近似式的差異在 \(r\pi^e\)；高通膨時要用精確式。`
  },

  "investment-07::學習重點 6：債券投資組合管理": {
    title: "BPV 與免疫：把存續期間換算成金額",
    lead: String.raw`BPV 是殖利率變動 1 個基點時，債券部位價格的變動金額。`,
    steps: [
      {
        title: "價格變動",
        latex: String.raw`\Delta P\approx-D_{\text{mod}}P\Delta y`
      },
      {
        title: "一個基點",
        body: String.raw`一個基點是 \(0.0001\)，所以價格變動金額為 \(D_{\text{mod}}\times P\times0.0001\)。`,
        latex: String.raw`BPV=D_{\text{mod}}\times P\times0.0001`
      },
      {
        title: "免疫條件",
        body: String.raw`資產與負債的 BPV 相等時，利率小幅變動對淨值的影響會相互抵銷。`,
        latex: String.raw`BPV_A\approx BPV_L`
      }
    ],
    result: String.raw`BPV=\text{修正存續期間}\times\text{市場價值}\times0.0001,\qquad \text{免疫條件：資產 }BPV\approx\text{負債 }BPV`,
    note: String.raw`免疫只在小幅平行移動時有效；大幅或非平行移動需搭配凸性與多缺口管理。`
  },

  "equity.zero-growth": {
    title: "零成長股利模型：永續年金",
    lead: String.raw`股利固定不變時，股票價值就是無限期永續年金的現值。`,
    steps: [
      {
        title: "永續年金",
        latex: String.raw`P_0=\sum_{t=1}^{\infty}\frac{D}{(1+r)^t}`
      },
      {
        title: "等比級數求和",
        body: String.raw`首項 \(D/(1+r)\)，公比 \(1/(1+r)\)，在 \(r>0\) 時收斂。`,
        latex: String.raw`P_0=\frac{D}{1+r}\cdot\frac{1}{1-\frac{1}{1+r}}=\frac{D}{r}`
      }
    ],
    result: String.raw`P_0=\frac{D}{r}`,
    note: String.raw`優先股常用這個模型；一般股票若股利零成長，也可以用來快速估算。`
  },

  "equity.gordon": {
    title: "Gordon 成長模型：成長型永續年金",
    lead: String.raw`股利以固定成長率 \(g\) 成長，把無限期股利折現後是等比級數。以下先把無窮等比級數的求和公式完整推導一次，再代回 Gordon 模型。`,
    steps: [
      {
        title: "股利序列",
        body: String.raw`本期股利 \(D_0\) 以固定成長率 \(g\) 成長，第 \(t\) 期股利為：`,
        latex: String.raw`D_t=D_0(1+g)^t`
      },
      {
        title: "現值",
        body: String.raw`把每期股利以必要報酬率 \(r\) 折現，股票價值是無限期折現值的總和。`,
        latex: String.raw`P_0=\sum_{t=1}^{\infty}\frac{D_0(1+g)^t}{(1+r)^t}`
      },
      {
        title: "無窮等比級數：標準式",
        body: String.raw`令首項為 \(a\)、公比為 \(R\)。無窮等比級數定義為部分和 \(S_N\) 在 \(N\to\infty\) 時的極限：`,
        latex: String.raw`S=\sum_{k=0}^{\infty}aR^k=\lim_{N\to\infty}S_N,\qquad S_N=\sum_{k=0}^{N-1}aR^k`
      },
      {
        title: "寫出部分和",
        body: String.raw`把前 \(N\) 項逐項展開。`,
        latex: String.raw`S_N=a+aR+aR^2+\cdots+aR^{N-1}`
      },
      {
        title: "乘上公比後相減",
        body: String.raw`將 \(S_N\) 乘上 \(R\)，再與原式相減；中間各項會兩兩抵消。`,
        latex: String.raw`\begin{gathered}RS_N=aR+aR^2+\cdots+aR^N\\S_N-RS_N=a-aR^N\end{gathered}`
      },
      {
        title: "解出部分和",
        body: String.raw`當 \(R\ne1\) 時，兩邊同除以 \(1-R\)。`,
        latex: String.raw`S_N=\frac{a(1-R^N)}{1-R}`
      },
      {
        title: "取極限",
        body: String.raw`無窮級數的和就是部分和的極限。`,
        latex: String.raw`S=\lim_{N\to\infty}S_N=\lim_{N\to\infty}\frac{a(1-R^N)}{1-R}`
      },
      {
        title: "收斂條件",
        body: String.raw`只有 \(|R|<1\) 時 \(R^N\to0\)，極限才存在；\(|R|\ge1\) 時部分和會發散（\(a=0\) 的平凡情形除外）。`,
        latex: String.raw`|R|<1\iff -1<R<1\quad\Longrightarrow\quad S=\frac{a}{1-R}`
      },
      {
        title: "對照 Gordon 模型",
        body: String.raw`把 \(t=1,2,\ldots\) 的股利折現值寫成 \(k=t-1\) 的等比級數：首項 \(a=D_0(1+g)/(1+r)\)，公比 \(R=(1+g)/(1+r)\)。`,
        latex: String.raw`P_0=\sum_{k=0}^{\infty}\frac{D_0(1+g)}{1+r}\left(\frac{1+g}{1+r}\right)^k`
      },
      {
        title: "代入求和公式",
        body: String.raw`因為 \(r>g\) 時 \(0<R<1\)，級數收斂，可直接套用 \(S=a/(1-R)\)。`,
        latex: String.raw`P_0=\frac{\frac{D_0(1+g)}{1+r}}{1-\frac{1+g}{1+r}}`
      },
      {
        title: "整理結果",
        body: String.raw`分子分母同乘 \(1+r\)，並利用 \(D_1=D_0(1+g)\)。`,
        latex: String.raw`P_0=\frac{D_0(1+g)}{(1+r)-(1+g)}=\frac{D_1}{r-g}`
      }
    ],
    result: String.raw`P_0=\frac{D_1}{r-g}`,
    note: String.raw`\(r>g\) 才收斂；若 \(r\le g\)，公比 \(R\ge1\)，級數發散，模型不適用。長期 \(g\) 應低於經濟成長率；模型對 \(r\) 與 \(g\) 的假設非常敏感。`
  },

  "investment-08::學習重點 3：股票報酬與風險": {
    title: "股票報酬率：股利收益率加資本利得率",
    lead: String.raw`持有股票的總報酬，來自收到的股利與股價漲跌；把持有期間報酬率拆開，就能分別解讀。`,
    steps: [
      {
        title: "持有期間報酬率",
        body: String.raw`期初股價 \(P_0\)、期末股價 \(P_1\)、期間股利 \(D_1\)。`,
        latex: String.raw`HPR=\frac{P_1-P_0+D_1}{P_0}`
      },
      {
        title: "拆成兩項",
        body: String.raw`把分子拆成股利與資本利得。`,
        latex: String.raw`HPR=\frac{D_1}{P_0}+\frac{P_1-P_0}{P_0}`
      },
      {
        title: "命名",
        body: String.raw`第一項是股利收益率，第二項是資本利得率。`,
        latex: String.raw`\text{股票報酬率}=\text{股利收益率}+\text{資本利得率}`
      }
    ],
    result: String.raw`HPR=\frac{D_1}{P_0}+\frac{P_1-P_0}{P_0}`,
    note: String.raw`若期間有股票股利或分割，股價與股數要調整到同一基礎；資本利得率可正可負，股利收益率通常為正。`
  },

  "investment-08.growth-inputs": {
    title: "預期股利與永續成長率",
    lead: String.raw`下一期股利由本期股利成長而來；永續成長率由保留盈餘與 ROE 決定。`,
    steps: [
      {
        title: "下一期股利",
        latex: String.raw`D_1=D_0(1+g)`
      },
      {
        title: "保留盈餘與成長",
        body: String.raw`盈餘保留比例為 \(b\)，保留盈餘使權益增加 \(b\times ROE\)；若 ROE 與 \(b\) 固定，權益成長率就是 \(g\)。`,
        latex: String.raw`g=b\times ROE`
      }
    ],
    result: String.raw`D_1=D_0(1+g),\qquad g=b\times ROE`,
    note: String.raw`這是內部成長率；若公司發行新股或 ROE 改變，實際成長率會不同。`
  },

  "equity.required-return": {
    title: "股東必要報酬率：從 Gordon 模型反推",
    lead: String.raw`把 Gordon 成長模型移項，就能把必要報酬率拆成股利收益率與成長率。`,
    steps: [
      {
        title: "Gordon 模型",
        latex: String.raw`P_0=\frac{D_1}{r-g}`
      },
      {
        title: "移項",
        latex: String.raw`r-g=\frac{D_1}{P_0}`
      },
      {
        title: "解出 r",
        latex: String.raw`r=\frac{D_1}{P_0}+g`
      }
    ],
    result: String.raw`r=\frac{D_1}{P_0}+g`,
    note: String.raw`第一項是股利收益率，第二項是資本利得率（假設價格與股利同速成長）。`
  },

  "equity.pvgo": {
    title: "成長機會現值：把價格拆成無成長價值與成長價值",
    lead: String.raw`公司價值可以看成「不成長時的價值」加上「成長機會的現值」。`,
    steps: [
      {
        title: "無成長價值",
        body: String.raw`若全部盈餘都發放，股利固定為 \(E_1\)，價值為 \(E_1/r\)。`,
        latex: String.raw`P_{\text{no growth}}=\frac{E_1}{r}`
      },
      {
        title: "成長機會現值",
        body: String.raw`實際價格減掉無成長價值，就是市場願意為成長支付的溢價。`,
        latex: String.raw`PVGO=P_0-\frac{E_1}{r}`
      }
    ],
    result: String.raw`PVGO=P_0-\frac{E_1}{r}`,
    note: String.raw`PVGO 為正表示保留盈餘再投資的報酬高於資金成本；成長本身不必然創造價值。`
  },

  "investment-08.cash-flow": {
    title: "自由現金流：從會計科目推導",
    lead: String.raw`FCFF 屬於全部資本提供者，FCFE 屬於股東；兩者都從會計現金流調整而來。`,
    steps: [
      {
        title: "企業自由現金流",
        body: String.raw`EBIT 先課稅得到 NOPAT，加回非現金費用，再減去營運資金增加與資本支出。`,
        latex: String.raw`FCFF=EBIT(1-T)+Dep-\Delta NWC-CapEx`
      },
      {
        title: "股權自由現金流",
        body: String.raw`從淨利出發，加回非現金費用，減去營運資金與資本支出，再加淨借款。`,
        latex: String.raw`FCFE=NI+NCC-\Delta NWC-CapEx+\text{Net borrowing}`
      },
      {
        title: "兩者關係",
        latex: String.raw`FCFE=FCFF-INT(1-T)+\text{Net borrowing}`
      }
    ],
    result: String.raw`FCFF=EBIT(1-T)+Dep-\Delta NWC-CapEx,\qquad FCFE=NI+NCC-\Delta NWC-CapEx+\text{Net borrowing}`,
    note: String.raw`FCFF 要用 WACC 折現，FCFE 要用股東必要報酬率折現；現金流與折現率必須一致。`
  },

  "investment-09::學習重點 3：二項式選擇權定價": {
    title: "二項式選擇權定價：風險中性機率",
    lead: String.raw`先讓股票在風險中性測度下的期望報酬等於無風險利率，求出機率 \(q\)，再折現選擇權期望報酬。`,
    steps: [
      {
        title: "股價樹",
        latex: String.raw`S_u=S_0u,\qquad S_d=S_0d`
      },
      {
        title: "風險中性條件",
        body: String.raw`在風險中性測度下，股票的期望終值必須等於以無風險利率成長的終值。`,
        latex: String.raw`qS_u+(1-q)S_d=S_0e^{r\Delta t}`
      },
      {
        title: "解出 q",
        latex: String.raw`q=\frac{e^{r\Delta t}-d}{u-d}`
      },
      {
        title: "選擇權價格",
        body: String.raw`把到期報酬用 \(q\) 取期望值，再以無風險利率折現。`,
        latex: String.raw`C_0=e^{-r\Delta t}[qC_u+(1-q)C_d]`
      }
    ],
    result: String.raw`q=\frac{e^{r\Delta t}-d}{u-d},\qquad C_0=e^{-r\Delta t}[qC_u+(1-q)C_d]`,
    note: String.raw`\(q\) 不是實際機率，而是讓複製組合與無風險資產等價的權重；賣權用同樣的 \(q\)，把 \(C\) 換成 \(P\)。若課程採單期單利，將 \(e^{r\Delta t}\) 換成 \(1+r\)，即 \(q=(1+r-d)/(u-d)\)。`
  },

  "investment-09.delta-hedge": {
    title: "二項式避險比率：複製組合的股數",
    lead: String.raw`用 \(\Delta\) 股股票與無風險資產複製選擇權，讓上漲與下跌兩種狀態的報酬都相等。`,
    steps: [
      {
        title: "複製組合",
        latex: String.raw`C_u=\Delta S_u+B e^{r\Delta t},\qquad C_d=\Delta S_d+B e^{r\Delta t}`
      },
      {
        title: "相減消去 B",
        latex: String.raw`C_u-C_d=\Delta(S_u-S_d)`
      },
      {
        title: "解出 Delta",
        latex: String.raw`\Delta=\frac{C_u-C_d}{S_u-S_d}=\frac{C_u-C_d}{S_0(u-d)}`
      }
    ],
    result: String.raw`n=\frac{C_u-C_d}{S_u-S_d}=\frac{C_u-C_d}{S_0(u-d)}`,
    note: String.raw`Delta 是避險比率，也是選擇權價格對股價的一階敏感度；二項樹中它就是複製組合持有的股數。`
  },

  "investment-09.black-scholes": {
    title: "Black–Scholes：風險中性定價的推導脈絡",
    lead: String.raw`完整推導需要隨機微積分；這裡用風險中性評價與對數常態分布整理關鍵步驟。`,
    steps: [
      {
        title: "風險中性股價",
        body: String.raw`在風險中性測度下，股價服從幾何布朗運動，對數報酬為常態。`,
        latex: String.raw`dS=rS\,dt+\sigma S\,dW^Q\quad\Longrightarrow\quad S_T=S_0e^{(r-\frac{1}{2}\sigma^2)T+\sigma\sqrt{T}Z}`
      },
      {
        title: "風險中性期望",
        latex: String.raw`C_0=e^{-rT}E^Q[(S_T-K)^+]`
      },
      {
        title: "對數常態積分",
        body: String.raw`把 \(S_T\) 的分布代入，積分後會分成「股票部位」與「履約價現值」兩項。`,
        latex: String.raw`C_0=S_0N(d_1)-Ke^{-rT}N(d_2)`
      },
      {
        title: "d1 與 d2",
        latex: String.raw`d_1=\frac{\ln(S_0/K)+(r+\frac{1}{2}\sigma^2)T}{\sigma\sqrt{T}},\qquad d_2=d_1-\sigma\sqrt{T}`
      }
    ],
    result: String.raw`C_0=S_0N(d_1)-Ke^{-rT}N(d_2)`,
    note: String.raw`賣權可用買賣權平價得到 \(P=Ke^{-rT}N(-d_2)-S_0N(-d_1)\)。模型假設波動率固定、無交易成本、可連續避險。`
  },

  "deriv.put-call-parity": {
    title: "買賣權平價：用複製組合證明",
    lead: String.raw`建構兩個到期報酬相同的組合，無套利下它們的現在價格必須相等。`,
    steps: [
      {
        title: "組合 A：買權加現金",
        body: String.raw`持有買權與 \(Ke^{-rT}\) 現金，到期價值為 \(\max(S_T-K,0)+K=\max(S_T,K)\)。`,
        latex: String.raw`C+Ke^{-rT}`
      },
      {
        title: "組合 B：賣權加股票",
        body: String.raw`持有賣權與一單位股票，到期價值為 \(\max(K-S_T,0)+S_T=\max(K,S_T)\)。`,
        latex: String.raw`P+S_0`
      },
      {
        title: "同報酬同價格",
        latex: String.raw`C+Ke^{-rT}=P+S_0`
      }
    ],
    result: String.raw`C-P=S_0-Ke^{-rT}`,
    note: String.raw`平價關係只假設無套利與無交易成本，不依賴波動率或預期報酬。`
  },

  "investment-10.forward-price": {
    title: "遠期與期貨理論價：持有成本模型",
    lead: String.raw`現在借錢買現貨、持有到到期日，其淨成本應等於遠期價格。`,
    steps: [
      {
        title: "資金成本",
        body: String.raw`借 \(S_0\) 買現貨，到期需償還 \(S_0e^{rT}\)。`,
        latex: String.raw`S_0e^{rT}`
      },
      {
        title: "持有收益",
        body: String.raw`資產連續收益率為 \(q\)；要到期剛好持有 1 單位，現在只需買 \(e^{-qT}\) 單位。`,
        latex: String.raw`S_0e^{-qT}`
      },
      {
        title: "淨持有成本",
        latex: String.raw`F_0=S_0e^{-qT}e^{rT}=S_0e^{(r-q)T}`
      }
    ],
    result: String.raw`F_0=S_0e^{(r-q)T}\approx S_0(1+r-q)^T`,
    note: String.raw`\(q\) 可視為股利收益率或便利收益；若 \(q=0\)，遠期價格就是 \(S_0e^{rT}\)。`
  },

  "risk.hedge-ratio": {
    title: "最小變異數避險比率：回歸斜率",
    lead: String.raw`避險比率是讓避險後報酬變異數最小的期貨部位，等於現貨對期貨的回歸斜率。`,
    steps: [
      {
        title: "價格變動回歸",
        latex: String.raw`\Delta S=\alpha+h\Delta F+\epsilon`
      },
      {
        title: "最小化誤差",
        latex: String.raw`\min_hE[(\Delta S-h\Delta F)^2]`
      },
      {
        title: "一階條件",
        latex: String.raw`-2E[\Delta F(\Delta S-h\Delta F)]=0\quad\Longrightarrow\quad h=\frac{\operatorname{Cov}(\Delta S,\Delta F)}{\operatorname{Var}(\Delta F)}`
      },
      {
        title: "相關係數形式",
        latex: String.raw`h=\rho\frac{\sigma_S}{\sigma_F}`
      }
    ],
    result: String.raw`h^*=\rho\frac{\sigma_S}{\sigma_F}`,
    note: String.raw`相關係數越低，避險效果越差；\(h^*\) 是最小變異數比率，不一定是效用最大比率。`
  },

  "investment-10::學習重點 3：避險與交易策略": {
    title: "避險契約數：調整組合 Beta",
    lead: String.raw`用期貨把現貨組合的 Beta 調整到目標 Beta，所需的契約數取決於 Beta 缺口與契約規模。`,
    steps: [
      {
        title: "現貨與目標 Beta",
        body: String.raw`現貨組合 Beta 為 \(\beta_s\)，目標 Beta 為 \(\beta^*\)。`,
        latex: String.raw`\Delta\beta=\beta^*-\beta_s`
      },
      {
        title: "每口期貨的 Beta 暴露",
        body: String.raw`假設期貨 Beta 為 1，每口期貨名目價值為 \(F\)，現貨部位價值為 \(S\)，則 \(N\) 口期貨貢獻的 Beta 為 \(NF/S\)。`,
        latex: String.raw`\Delta\beta=\frac{NF}{S}`
      },
      {
        title: "解出契約數",
        latex: String.raw`N=\frac{(\beta^*-\beta_s)S}{F}`
      }
    ],
    result: String.raw`N\approx\frac{(\beta_{\text{目標}}-\beta_{\text{現貨}})\times\text{現貨部位價值}}{\text{每口期貨契約價值}}`,
    note: String.raw`若期貨標的 Beta 不是 1，分母要再乘上 \(\beta_f\)。實務上還要考慮保證金、每日結算與基差風險。`
  },

  "dupont-roe": {
    title: "杜邦 ROE：把報酬率拆成獲利、效率與槓桿",
    lead: String.raw`把 ROE 的分子分母逐層拆解，可看出公司是靠利潤率、周轉率還是槓桿創造報酬。`,
    steps: [
      {
        title: "三因子分解",
        body: String.raw`分子分母分別插入銷售額與總資產，三項相乘後中間項相消。`,
        latex: String.raw`ROE=\frac{NI}{Sales}\times\frac{Sales}{Assets}\times\frac{Assets}{Equity}`
      },
      {
        title: "五因子分解",
        body: String.raw`再把淨利拆成稅負、利息與 EBIT 邊際，得到更細的五項。`,
        latex: String.raw`ROE=\frac{NI}{EBT}\times\frac{EBT}{EBIT}\times\frac{EBIT}{Sales}\times\frac{Sales}{Assets}\times\frac{Assets}{Equity}`
      }
    ],
    result: String.raw`\text{三階段：ROE}=\text{淨利率}\times\text{總資產週轉率}\times\text{權益乘數}`,
    note: String.raw`提高槓桿也能拉高 ROE，但風險同時增加；杜邦分析要看三項的相對貢獻，而不是只看最後的 ROE。`
  },

  "investment-16.average-cost": {
    title: "定期定額平均成本：價格的調和平均",
    lead: String.raw`每期投入固定金額，平均成本是「總投入金額除以總單位數」，不是每期價格的算術平均。`,
    steps: [
      {
        title: "每期購買單位數",
        body: String.raw`每期投入 \(A\) 元，價格為 \(P_i\)，買到 \(A/P_i\) 單位。`,
        latex: String.raw`\text{單位數}_i=\frac{A}{P_i}`
      },
      {
        title: "總投入與總單位數",
        latex: String.raw`\text{總投入}=nA,\qquad \text{總單位數}=\sum_{i=1}^{n}\frac{A}{P_i}`
      },
      {
        title: "平均成本",
        latex: String.raw`\text{平均成本}=\frac{nA}{\sum_i A/P_i}=\frac{n}{\sum_i1/P_i}`
      }
    ],
    result: String.raw`\text{平均成本}=\frac{\text{總投入金額}}{\text{總購入單位數}}`,
    note: String.raw`定期定額平均成本是價格的調和平均，通常低於算術平均；價格波動越大，兩者差距越明顯。`
  },

  "jensen-alpha": {
    title: "Jensen Alpha：實際報酬減 CAPM 必要報酬",
    lead: String.raw`Alpha 衡量基金在承擔相同系統風險後，是否還能多賺（或少賺）。`,
    steps: [
      {
        title: "CAPM 必要報酬",
        latex: String.raw`E(R_p)=R_f+\beta_p[E(R_m)-R_f]`
      },
      {
        title: "實際報酬",
        latex: String.raw`R_p`
      },
      {
        title: "Alpha",
        body: String.raw`實際報酬減去 CAPM 必要報酬。`,
        latex: String.raw`\alpha_p=R_p-\{R_f+\beta_p[E(R_m)-R_f]\}`
      }
    ],
    result: String.raw`\alpha_p=R_p-[R_f+\beta_p(R_m-R_f)]`,
    note: String.raw`Alpha 為正表示扣除系統風險後仍有超額報酬；判斷時要考慮統計顯著性、費用與樣本期間。`
  },

  "performance.m2": {
    title: "M 平方：把組合調整到市場風險後再比較",
    lead: String.raw`\(M^2\) 先把組合與無風險資產混合，使總風險等於市場風險，再比較調整後報酬。`,
    steps: [
      {
        title: "調整槓桿",
        body: String.raw`把組合部位放大或縮小，使調整後標準差等於市場標準差。`,
        latex: String.raw`\sigma_p^*=\sigma_m`
      },
      {
        title: "調整後報酬",
        body: String.raw`以 \(w=\sigma_m/\sigma_p\) 調整組合權重，其餘放在無風險資產。`,
        latex: String.raw`R_p^*=R_f+\frac{\sigma_m}{\sigma_p}(R_p-R_f)`
      },
      {
        title: "與市場比較",
        latex: String.raw`M^2=R_p^*-R_m`
      }
    ],
    result: String.raw`M^2=R_p^*-R_m,\qquad R_p^*=R_f+\frac{\sigma_m}{\sigma_p}(R_p-R_f)`,
    note: String.raw`\(M^2\) 與夏普比率同方向，但以報酬率差表示，較容易解讀。`
  },

  "sharpe-ratio": {
    title: "夏普比率：CAL 的斜率",
    lead: String.raw`夏普比率衡量每承擔一單位總風險，可以獲得多少超額報酬。`,
    steps: [
      {
        title: "CAL",
        latex: String.raw`E(R_c)=R_f+\frac{E(R_p)-R_f}{\sigma_p}\sigma_c`
      },
      {
        title: "讀出斜率",
        body: String.raw`以 \(\sigma_c\) 為橫軸、\(E(R_c)\) 為縱軸，CAL 的斜率就是夏普比率。`,
        latex: String.raw`\text{Sharpe}=\frac{E(R_p)-R_f}{\sigma_p}`
      }
    ],
    result: String.raw`\frac{R_p-R_f}{\sigma_p}`,
    note: String.raw`夏普比率用總風險，適合已充分分散的組合；單一資產或未分散組合可用崔納比率。`
  },

  "technical.ema": {
    title: "指數移動平均：遞迴加權與 α 的選擇",
    lead: String.raw`EMA 對近期價格給較高權重，權重隨時間呈指數衰減。`,
    steps: [
      {
        title: "遞迴定義",
        latex: String.raw`EMA_t=\alpha C_t+(1-\alpha)EMA_{t-1}`
      },
      {
        title: "展開遞迴",
        body: String.raw`反覆代入 \(EMA_{t-1}\)，可把 EMA 寫成過去價格的指數加權和。`,
        latex: String.raw`EMA_t=\alpha\sum_{k=0}^{\infty}(1-\alpha)^kC_{t-k}`
      },
      {
        title: "選擇 α",
        body: String.raw`若希望權重的有效期間約為 \(n\) 期，取 \(\alpha=2/(n+1)\)。`,
        latex: String.raw`\alpha=\frac{2}{n+1}`
      }
    ],
    result: String.raw`EMA_t=\alpha C_t+(1-\alpha)EMA_{t-1},\qquad \alpha=\frac{2}{n+1}`,
    note: String.raw`\(\alpha\) 越大，EMA 對近期價格越敏感；\(\alpha\) 越小，曲線越平滑。`
  }
});
