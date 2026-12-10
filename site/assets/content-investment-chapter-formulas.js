/* 投資學 — 公式專區
   依第 1–17 章順序整理各章使用的公式；同一公式只保留第一次出現。
   每筆 latex 以 KaTeX 撰寫，sectionTitle 指向該公式所屬節次，供公式頁連回章節。 */

window.INVESTMENT_CHAPTER_FORMULA_LIBRARY = {
  meta: {
    title: "投資學公式專區",
    note: "依章節順序排列；重複公式只保留第一次出現，實際計算請確認變數定義、單位與適用條件。"
  },
  chapters: [
    {
      id: "investment-01",
      title: "金融市場與金融中介機構",
      entries: [
        {
          id: "investment-01::學習重點 1：金融體系與資金流動",
          name: "資金流動",
          latex: String.raw`\text{資金剩餘單位} \to \text{金融市場／金融中介} \to \text{資金不足單位}`,
          note: "直接金融是資金剩餘單位直接購買證券；間接金融是透過銀行等中介機構。",
          sectionTitle: "學習重點 1：金融體系與資金流動"
        }
      ]
    },
    {
      id: "investment-02",
      title: "金融工具",
      entries: [
        {
          id: "investment-02.discount-rate",
          name: "票券貼現率",
          latex: String.raw`\text{貼現率}=\frac{\text{面額}-\text{價格}}{\text{面額}}\times\frac{360}{\text{天期}}`,
          note: "貨幣市場工具常以貼現方式報價；實際天期與計息基礎依商品與市場慣例。",
          sectionTitle: "學習重點 2：貨幣市場工具"
        }
      ]
    },
    {
      id: "investment-03",
      title: "報酬與風險",
      entries: [
        {
          id: "investment-03::學習重點 1：報酬率的衡量",
          name: "持有期間報酬率（HPR）",
          latex: String.raw`HPR = \frac{P_1-P_0+D_1}{P_0}`,
          note: "D₁ 為期間現金收益；未計稅費。",
          sectionTitle: "學習重點 1：報酬率的衡量"
        },
        {
          id: "risk.arithmetic",
          name: "算術平均報酬率",
          latex: String.raw`\bar R=\frac{1}{n}\sum_{i=1}^{n}R_i`,
          note: "單期報酬的簡單平均；適合估計下一期的期望報酬。",
          sectionTitle: "學習重點 1：報酬率的衡量"
        },
        {
          id: "risk.geometric",
          name: "幾何平均報酬率",
          latex: String.raw`\left[\prod_{i=1}^{n}(1+R_i)\right]^{1/n}-1`,
          note: "衡量長期複合成長；波動越大，幾何平均通常越低於算術平均。",
          sectionTitle: "學習重點 1：報酬率的衡量"
        },
        {
          id: "risk.expected",
          name: "期望報酬率",
          latex: String.raw`E(R)=\sum_i p_iR_i`,
          note: "以情境機率加權的報酬率；機率合計必須為 1。",
          sectionTitle: "學習重點 2：風險的種類與衡量"
        },
        {
          id: "investment-03::學習重點 2：風險的種類與衡量",
          name: "報酬變異數",
          latex: String.raw`\sigma^2 = \sum p_i [R_i-E(R)]^2`,
          note: "σ² 為報酬變異數；p_i 為情境機率、R_i 為情境報酬、E(R) 為期望報酬。標準差 σ 為變異數平方根。",
          sectionTitle: "學習重點 2：風險的種類與衡量"
        },
        {
          id: "risk.std",
          name: "報酬標準差",
          latex: String.raw`\sigma=\sqrt{\sigma^2}`,
          note: "把變異數開根號，單位與報酬率相同，較容易解釋。",
          sectionTitle: "學習重點 2：風險的種類與衡量"
        },
        {
          id: "risk.cov",
          name: "共變異數",
          latex: String.raw`\operatorname{Cov}(R_i,R_j)=E[(R_i-E(R_i))(R_j-E(R_j))]`,
          note: "衡量兩個報酬率同向或反向變動的程度；正負號比大小更重要。",
          sectionTitle: "學習重點 2：風險的種類與衡量"
        },
        {
          id: "risk.corr",
          name: "相關係數",
          latex: String.raw`\rho_{ij}=\frac{\operatorname{Cov}(R_i,R_j)}{\sigma_i\sigma_j}`,
          note: "標準化後的共變異數，介於 -1 與 1 之間。",
          sectionTitle: "學習重點 2：風險的種類與衡量"
        },
        {
          id: "investment-03::學習重點 3：風險溢酬與風險趨避",
          name: "風險溢酬",
          latex: String.raw`\text{風險溢酬} = \text{預期報酬} - \text{無風險利率}`,
          note: "風險溢酬為預期報酬超過無風險利率的部分；風險趨避程度越高，要求的溢酬越大。",
          sectionTitle: "學習重點 3：風險溢酬與風險趨避"
        }
      ]
    },
    {
      id: "investment-04",
      title: "投資組合理論",
      entries: [
        {
          id: "risk.portfolio-return",
          name: "兩資產組合期望報酬",
          latex: String.raw`E(R_p)=w_1E(R_1)+w_2E(R_2)`,
          note: "組合期望報酬是各資產期望報酬的加權平均。",
          sectionTitle: "學習重點 1：分散投資與投資組合報酬"
        },
        {
          id: "risk.portfolio-variance",
          name: "兩資產組合變異數",
          latex: String.raw`\sigma_p^2=w_1^2\sigma_1^2+w_2^2\sigma_2^2+2w_1w_2\operatorname{Cov}(R_1,R_2)`,
          note: "權重平方、個別變異數與共變異數；相關係數越低，分散效果越明顯。",
          sectionTitle: "學習重點 1：分散投資與投資組合報酬"
        },
        {
          id: "portfolio.min-variance",
          name: "最小變異數權重",
          latex: String.raw`w_1=\frac{\sigma_2^2-\operatorname{Cov}_{12}}{\sigma_1^2+\sigma_2^2-2\operatorname{Cov}_{12}}`,
          note: "兩資產最小變異數組合的權重；結果可能出現負權重（放空）。",
          sectionTitle: "學習重點 2：效率前緣與最適投資組合"
        },
        {
          id: "investment-04.cal",
          name: "資本配置線（CAL）",
          latex: String.raw`E(R_c)=R_f+\frac{E(R_p)-R_f}{\sigma_p}\sigma_c`,
          note: "CAL 由無風險資產與風險組合 P 組成；斜率為 P 的夏普比率。",
          sectionTitle: "學習重點 4：CAL（資本配置線）"
        },
        {
          id: "capm.cml",
          name: "資本市場線（CML）",
          latex: String.raw`E(R_p)=R_f+\frac{E(R_m)-R_f}{\sigma_m}\sigma_p`,
          note: "效率組合的期望報酬與總風險關係；橫軸是標準差，不是 Beta。",
          sectionTitle: "學習重點 5：CML（資本市場線）"
        },
        {
          id: "portfolio.beta",
          name: "組合 Beta",
          latex: String.raw`\beta_p=\sum_i w_i\beta_i`,
          note: "組合 Beta 是成分資產 Beta 的加權平均；用來衡量組合的系統風險。",
          sectionTitle: "學習重點 6：SML（證券市場線）"
        }
      ]
    },
    {
      id: "investment-05",
      title: "CAPM模型",
      entries: [
        {
          id: "capm.required",
          name: "CAPM 必要報酬率（SML）",
          latex: String.raw`E(R_i)=R_f+\beta_i[E(R_m)-R_f]`,
          note: "證券市場線：預期報酬高於 SML 為低估，低於 SML 為高估。",
          sectionTitle: "學習重點 1：CAPM 的假設與市場投資組合"
        },
        {
          id: "investment-05::學習重點 2：證券市場線與必要報酬率",
          name: "Beta 與 Alpha",
          latex: String.raw`\begin{gathered}\beta_i=\frac{\operatorname{Cov}(R_i,R_m)}{\operatorname{Var}(R_m)}\\\alpha=\text{實際報酬}-\text{CAPM 必要報酬}\end{gathered}`,
          note: "β_i=Cov(R_i,R_m)/Var(R_m)；α 為實際報酬減 CAPM 必要報酬，正 α 代表風險調整後超額報酬。",
          sectionTitle: "學習重點 2：證券市場線與必要報酬率"
        },
        {
          id: "capm.apt",
          name: "套利定價理論（APT）",
          latex: String.raw`E(R_i)=R_f+\beta_{i1}\lambda_1+\beta_{i2}\lambda_2+\cdots+\beta_{ik}\lambda_k`,
          note: "多因子模型；λ 為因子風險溢酬，CAPM 可視為只有市場因子的特例。",
          sectionTitle: "學習重點 4：套利定價理論與股價變動因素"
        },
        {
          id: "investment-05::學習重點 5：總風險分解（單因子模型）",
          name: "總風險分解",
          latex: String.raw`\sigma_i^2=\beta_i^2\sigma_M^2+\sigma_{\epsilon i}^2`,
          note: "總風險＝系統風險＋非系統風險；單因子模型假設 Cov(R_M,ε_i)=0。",
          sectionTitle: "學習重點 5：總風險分解（單因子模型）"
        },
        {
          id: "investment-05.correlation",
          name: "單因子模型共變異數與相關係數",
          latex: String.raw`\begin{gathered}\operatorname{Cov}(R_X,R_Y)=\beta_X\beta_Y\sigma_m^2+0+0+0\\\operatorname{Cov}(R_i,R_j)=\beta_i\beta_j\sigma_M^2\\\rho_{ij}=\frac{\beta_i\beta_j\sigma_M^2}{\sigma_i\sigma_j}\end{gathered}`,
          note: "假設 Cov(ε_i,ε_j)=0，兩資產的共變動完全來自市場因子；展開式 Cov(R_X,R_Y)=β_Xβ_Yσ_m²+0+0+0，分子用市場變異數 σ_m²，分母是兩資產的總標準差 σ_iσ_j。",
          sectionTitle: "學習重點 5：總風險分解（單因子模型）"
        },
        {
          id: "investment-05::學習重點 7：投資組合殘差變異數公式",
          name: "投資組合殘差變異數",
          latex: String.raw`\begin{gathered}\sigma_{e_p}^2=\mathbf{w}'D\mathbf{w}\\\sigma_{e_p}^2=\sum_{i=1}^{N}w_i^2\sigma_{e_i}^2\\\sigma_{e_p}^2=\frac{\overline{\sigma_e^2}}{N}\end{gathered}`,
          note: "D 為殘差共變異數矩陣；殘差互不相關時 D 為對角矩陣；等權重時組合殘差變異數為平均殘差變異數除以 N。",
          sectionTitle: "學習重點 7：投資組合殘差變異數公式"
        },
        {
          id: "investment-05::學習重點 8：單因子模型 R² 與非系統風險（考試精簡版）",
          name: "R² 與非系統風險比例",
          latex: String.raw`\begin{gathered}\sigma_i^2=\beta_i^2\sigma_m^2+\sigma_{e_i}^2\\R_i^2=\frac{\beta_i^2\sigma_m^2}{\sigma_i^2}\\1-R_i^2=\frac{\sigma_{e_i}^2}{\sigma_i^2}\end{gathered}`,
          note: "R_i^2 為判定係數（市場解釋力）、1-R_i^2 為非系統風險比例；單因子模型假設 Cov(R_m,e_i)=0。",
          sectionTitle: "學習重點 8：單因子模型 R² 與非系統風險（考試精簡版）"
        }
      ]
    },
    {
      id: "investment-06",
      title: "效率市場假說",
      entries: [
        {
          id: "investment-06.abnormal-return",
          name: "異常報酬",
          latex: String.raw`\text{異常報酬}=\text{實際報酬}-\text{預期報酬}`,
          note: "事件研究常用；效率市場下異常報酬不應持續為正。預期報酬可用市場模型或 CAPM 估計。",
          sectionTitle: "學習重點 2：市場異象與行為財務"
        }
      ]
    },
    {
      id: "investment-07",
      title: "債券價格與收益率",
      entries: [
        {
          id: "investment-07.tvm",
          name: "貨幣時間價值",
          latex: String.raw`\begin{gathered}PV=\frac{FV}{(1+r)^n},\quad FV=PV(1+r)^n\\PVA=PMT\times\frac{1-(1+r)^{-n}}{r}\end{gathered}`,
          note: "債券價格是未來現金流的折現值；PV 為現值、FV 為終值、PVA 為普通年金現值。",
          sectionTitle: "學習重點 1：債券價格與現金流"
        },
        {
          id: "investment-07::學習重點 1：債券價格與現金流",
          name: "債券價格",
          latex: String.raw`P = \sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n}`,
          note: "C 為每期票息、F 為面額、y 為每期殖利率、n 為期數。",
          sectionTitle: "學習重點 1：債券價格與現金流"
        },
        {
          id: "investment-07::學習重點 2：債券收益率衡量",
          name: "當期收益率",
          latex: String.raw`\text{當期收益率}=\frac{\text{每年票面利息}}{\text{目前價格}}`,
          note: "當期收益率只考慮票息，不考慮資本利得；YTM 為持有至到期的內部報酬率，假設票息按 YTM 再投資。",
          sectionTitle: "學習重點 2：債券收益率衡量"
        },
        {
          id: "investment-07.duration",
          name: "存續期間與修正存續期間",
          latex: String.raw`D_M=\frac{\sum_t t\cdot PV(CF_t)}{P},\quad D_{\text{mod}}=\frac{D_M}{1+y/m}`,
          note: "D_M 為 Macaulay 存續期間；D_mod 用於估算殖利率變動對價格的百分比影響。可買回債券在低利率區間可能有負凸性，宜改用有效存續期間與有效凸性。",
          sectionTitle: "學習重點 3：存續期間與利率風險"
        },
        {
          id: "bond.convexity",
          name: "凸性",
          latex: String.raw`\text{Convexity}=\frac{1}{P}\sum_t\frac{t(t+1)CF_t}{(1+y)^{t+2}}`,
          note: "衡量存續期間對利率變動的變化；定義要與殖利率慣例一致。",
          sectionTitle: "學習重點 3：存續期間與利率風險"
        },
        {
          id: "investment-07::學習重點 4：利率期限結構",
          name: "利率期限結構",
          latex: String.raw`(1+y_n)^n=(1+y_1)(1+f_2)\cdots(1+f_n)`,
          note: "y_n 為 n 期即期利率、f_t 為隱含遠期利率；無套利、相同複利單位。",
          sectionTitle: "學習重點 4：利率期限結構"
        },
        {
          id: "investment-07.bootstrap",
          name: "拔靴法：即期利率折現",
          latex: String.raw`P=\sum_{t=1}^{n}\frac{CF_t}{(1+s_t)^t}`,
          note: "P 為債券市價、CF_t 為第 t 期現金流、s_t 為第 t 年期即期利率、n 為到期年限；由短期零息債券開始逐期反推即期利率。",
          sectionTitle: "學習重點 4：利率期限結構"
        },
        {
          id: "investment-07::學習重點 5：利率水準的決定",
          name: "費雪方程式",
          latex: String.raw`i\approx r+\pi^e`,
          note: "費雪方程式；i 為名目利率、r 為實質利率、πᵉ 為預期通膨率。",
          sectionTitle: "學習重點 5：利率水準的決定"
        },
        {
          id: "investment-07::學習重點 6：債券投資組合管理",
          name: "債券投資組合管理",
          latex: String.raw`\begin{gathered}BPV=\text{修正存續期間}\times\text{市場價值}\times0.0001\\\text{免疫條件：資產 }BPV\approx\text{負債 }BPV\end{gathered}`,
          note: "BPV 為基準點價值；多個負債另需資產現值不低於負債及凸性條件。",
          sectionTitle: "學習重點 6：債券投資組合管理"
        }
      ]
    },
    {
      id: "investment-08",
      title: "股票市場",
      entries: [
        {
          id: "equity.zero-growth",
          name: "零成長股利模型",
          latex: String.raw`P_0=\frac{D}{r}`,
          note: "股利固定不成長時的理論價格；等於永續年金現值。",
          sectionTitle: "學習重點 2：股票評價"
        },
        {
          id: "equity.gordon",
          name: "Gordon 成長模型",
          latex: String.raw`P_0=\frac{D_1}{r-g}`,
          note: "要求 r>g，且股利成長率與折現率假設要一致。",
          sectionTitle: "學習重點 4：高登成長模型（Gordon Growth Model）"
        },
        {
          id: "investment-08.growth-inputs",
          name: "預期股利與股利成長率",
          latex: String.raw`\begin{gathered}D_1=D_0(1+g)\\g=b\times ROE\end{gathered}`,
          note: "D_1 為下一期股利；b 為盈餘保留率、ROE 為股東權益報酬率。",
          sectionTitle: "學習重點 4：高登成長模型（Gordon Growth Model）"
        },
        {
          id: "equity.required-return",
          name: "股東必要報酬率",
          latex: String.raw`r=\frac{D_1}{P_0}+g`,
          note: "股利收益率加上資本利得成長率；可由市場價格反推。",
          sectionTitle: "學習重點 2：股票評價"
        },
        {
          id: "equity.pvgo",
          name: "成長機會現值（PVGO）",
          latex: String.raw`\text{PVGO}=P_0-\frac{E_1}{r}`,
          note: "市價超過「不成長」價值的部分；PVGO 可正可負。",
          sectionTitle: "學習重點 2：股票評價"
        },
        {
          id: "investment-08::學習重點 3：股票報酬與風險",
          name: "股票報酬率",
          latex: String.raw`\text{股票報酬率}=\text{股利收益率}+\text{資本利得率}`,
          note: "股票報酬率＝股利收益率＋資本利得率；股利收益率＝D/P，資本利得率＝(P1−P0)/P0。",
          sectionTitle: "學習重點 3：股票報酬與風險"
        },
        {
          id: "equity.ev",
          name: "企業價值（EV）",
          latex: String.raw`EV=\text{市值}+\text{負債}-\text{現金}`,
          note: "衡量整體企業價值；常與 EBITDA 搭配使用。",
          sectionTitle: "學習重點 2：股票評價"
        },
        {
          id: "investment-08.cash-flow",
          name: "股權與企業自由現金流",
          latex: String.raw`\begin{gathered}\text{FCFE}=\text{NI}+\text{NCC}-\Delta\text{NWC}-\text{CapEx}+\text{Net borrowing}\\\text{FCFF}=\text{EBIT}(1-T)+\text{Dep}-\text{CapEx}-\Delta\text{NWC}\end{gathered}`,
          note: "FCFE 屬於股東、FCFF 屬於全體資本提供者；實際計算須確認營運資金與資本支出定義。",
          sectionTitle: "學習重點 2：股票評價"
        }
      ]
    },
    {
      id: "investment-09",
      title: "選擇權",
      entries: [
        {
          id: "investment-09.payoff",
          name: "到期價值",
          latex: String.raw`\begin{gathered}\text{買權到期價值}=\max(S_T-K,0)\\\text{賣權到期價值}=\max(K-S_T,0)\end{gathered}`,
          note: "未扣權利金；S_T 為到期標的價格、K 為履約價。",
          sectionTitle: "學習重點 2：到期價值與損益"
        },
        {
          id: "investment-09.profit",
          name: "到期損益",
          latex: String.raw`\begin{gathered}\text{買權買方損益}=\max(S_T-K,0)-C_0\\\text{賣權買方損益}=\max(K-S_T,0)-P_0\end{gathered}`,
          note: "C_0、P_0 為期初權利金；賣方損益與買方相反。",
          sectionTitle: "學習重點 2：到期價值與損益"
        },
        {
          id: "investment-09::學習重點 3：二項式選擇權定價",
          name: "二項式選擇權定價",
          latex: String.raw`\begin{gathered}
\boxed{q=\frac{e^{r\Delta t}-d}{u-d}}\\
\boxed{C_0=e^{-r\Delta t}[qC_u+(1-q)C_d]}\\
\boxed{P_0=e^{-r\Delta t}[qP_u+(1-q)P_d]}\\
d<e^{r\Delta t}<u
\end{gathered}`,
          note: "一期、無股利；u>1、0<d<1；q 為風險中立機率。美式選擇權需在每個節點比較立即履約與繼續持有。",
          sectionTitle: "學習重點 3：二項式選擇權定價"
        },
        {
          id: "investment-09.delta-hedge",
          name: "二項式避險比率",
          latex: String.raw`n=\frac{C_u-C_d}{S_u-S_d}=\frac{C_u-C_d}{S_0(u-d)}`,
          note: "買進 n 股、放空 1 單位買權；n 為避險比率，也是 Delta。",
          sectionTitle: "學習重點 4：選擇權二項式定價模型與避險"
        },
        {
          id: "investment-09.black-scholes",
          name: "Black–Scholes 定價",
          latex: String.raw`\begin{gathered}C=S_0N(d_1)-Ke^{-rT}N(d_2)\\P=Ke^{-rT}N(-d_2)-S_0N(-d_1)\\d_1=\frac{\ln(S_0/K)+(r+\frac{\sigma^2}{2})T}{\sigma\sqrt T},\quad d_2=d_1-\sigma\sqrt T\end{gathered}`,
          note: "歐式、無股利、連續複利；C、P 為理論價格，N(·) 為標準常態累積分布。",
          sectionTitle: "學習重點 5：Black–Scholes 定價與 Greeks"
        },
        {
          id: "deriv.put-call-parity",
          name: "買賣權平價",
          latex: String.raw`C-P=S_0-Ke^{-rT}`,
          note: "歐式選擇權、無股利假設；可用來推另一邊的合理價格。",
          sectionTitle: "學習重點 5：Black–Scholes 定價與 Greeks"
        },
        {
          id: "greeks.delta",
          name: "Delta（價格敏感度）",
          latex: String.raw`\Delta_C=N(d_1),\qquad \Delta_P=N(d_1)-1`,
          note: "標的價格變動 1 單位時，選擇權價格的變動量；也常用於 Delta 避險。",
          sectionTitle: "學習重點 5：Black–Scholes 定價與 Greeks"
        },
        {
          id: "greeks.gamma",
          name: "Gamma（Delta 敏感度）",
          latex: String.raw`\Gamma=\frac{\partial\Delta}{\partial S}`,
          note: "標的價格變動時 Delta 的變化幅度；價平且接近到期時通常最大。",
          sectionTitle: "學習重點 5：Black–Scholes 定價與 Greeks"
        }
      ]
    },
    {
      id: "investment-10",
      title: "遠期契約與期貨",
      entries: [
        {
          id: "investment-10.forward-price",
          name: "遠期／期貨理論價格",
          latex: String.raw`\begin{gathered}F_0=S_0e^{(r-q)T}\\F_0\approx S_0(1+r-q)^T\end{gathered}`,
          note: "連續複利與離散近似；r 為無風險利率、q 為契約期間平均收益率。",
          sectionTitle: "學習重點 2：期貨價格與基差"
        },
        {
          id: "investment-10.basis",
          name: "基差",
          latex: String.raw`\text{基差}=\text{現貨價格}-\text{期貨價格}`,
          note: "基差隨到期日接近而收斂；避險仍承擔基差風險。",
          sectionTitle: "學習重點 2：期貨價格與基差"
        },
        {
          id: "risk.hedge-ratio",
          name: "最小變異數避險比率",
          latex: String.raw`h^*=\rho\frac{\sigma_S}{\sigma_F}`,
          note: "現貨與期貨報酬的相關係數乘以標準差比值；完全避險時需再換算口數。",
          sectionTitle: "學習重點 3：避險與交易策略"
        },
        {
          id: "investment-10::學習重點 3：避險與交易策略",
          name: "避險契約數",
          latex: String.raw`\text{避險契約數}\approx \frac{(\beta_{\text{目標}}-\beta_{\text{現貨}})\times\text{現貨部位價值}}{\text{每口期貨契約價值}}`,
          note: "負值代表賣出期貨；全數避險至 β目標 = 0、期貨 β ≈ 1 時，賣出契約數為 β現貨 × 現貨部位價值 ÷ 每口期貨契約價值。",
          sectionTitle: "學習重點 3：避險與交易策略"
        }
      ]
    },
    {
      id: "investment-11",
      title: "其他衍生性商品",
      entries: [
        {
          id: "investment-11::學習重點 1：交換契約",
          name: "利率交換淨現金流",
          latex: String.raw`\text{利率交換淨現金流}\approx(\text{浮動利率}-\text{固定利率})\times\text{名目本金}`,
          note: "利率交換以名目本金計算利差現金流；浮動利率與固定利率的差額為淨收付，實際結算另有計息期間與天數慣例。",
          sectionTitle: "學習重點 1：交換契約"
        },
        {
          id: "investment-11.conversion-value",
          name: "可轉換公司債轉換價值",
          latex: String.raw`\text{轉換價值}=\text{轉換比率}\times\text{股票市價}`,
          note: "可轉債價值至少受轉換價值、純債價值與轉換選擇權影響；實際條款依發行辦法。",
          sectionTitle: "學習重點 2：權證、可轉換公司債與結構型商品"
        },
        {
          id: "investment-11.warrant-value",
          name: "認購權證內含價值",
          latex: String.raw`\text{認購權證內含價值}=\max(\text{股價}-\text{履約價},0)\times\text{行使比例}`,
          note: "認售權證則為 max(履約價−股價,0)×行使比例；時間價值＝權證價格−內含價值，到期時歸零。",
          sectionTitle: "學習重點 2：權證、可轉換公司債與結構型商品"
        }
      ]
    },
    {
      id: "investment-13",
      title: "總體分析與產業分析",
      entries: [
        {
          id: "investment-13.gdp-growth",
          name: "實質 GDP 成長率",
          latex: String.raw`g=\frac{RGDP_t-RGDP_{t-1}}{RGDP_{t-1}}\times100\%`,
          note: "總體分析用來判斷經濟成長動能；RGDP 為實質 GDP。",
          sectionTitle: "學習重點 1：總體經濟分析"
        },
        {
          id: "investment-13.inflation",
          name: "CPI 通膨率",
          latex: String.raw`\pi_t=\frac{CPI_t-CPI_{t-1}}{CPI_{t-1}}\times100\%`,
          note: "通膨率影響利率、成本與折現率，是總體分析的核心指標。",
          sectionTitle: "學習重點 1：總體經濟分析"
        }
      ]
    },
    {
      id: "investment-14",
      title: "財務分析",
      entries: [
        {
          id: "current-ratio",
          name: "流動比率",
          latex: String.raw`\dfrac{\text{流動資產}}{\text{流動負債}}`,
          note: "衡量短期償債能力；分子與分母取同一時點。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "quick-ratio",
          name: "速動比率",
          latex: String.raw`\dfrac{\text{流動資產} - \text{存貨} - \text{預付費用}}{\text{流動負債}}`,
          note: "速動資產通常排除存貨與預付費用，比流動比率嚴格。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "debt-ratio",
          name: "負債比率",
          latex: String.raw`\dfrac{\text{總負債}}{\text{總資產}}`,
          note: "衡量資產由負債支應的比例；越高代表財務槓桿越大。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "interest-coverage",
          name: "利息保障倍數",
          latex: String.raw`\dfrac{\text{EBIT}}{\text{利息費用}}`,
          note: "衡量息前稅前利潤支付利息的能力；倍數越高越安全。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "inventory-turnover",
          name: "存貨週轉率",
          latex: String.raw`\dfrac{\text{銷貨成本}}{\text{平均存貨}}`,
          note: "平均存貨＝（期初存貨＋期末存貨）÷ 2；衡量存貨去化速度。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "receivable-turnover",
          name: "應收帳款週轉率",
          latex: String.raw`\dfrac{\text{銷貨淨額}}{\text{平均應收帳款}}`,
          note: "若現銷比重重大，宜改用賒銷淨額；平均應收帳款取期初期末平均。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "asset-turnover",
          name: "總資產週轉率",
          latex: String.raw`\dfrac{\text{銷貨淨額}}{\text{平均總資產}}`,
          note: "每單位資產創造的銷貨收入；與利潤率共同決定 ROA。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "gross-margin",
          name: "毛利率",
          latex: String.raw`\dfrac{\text{毛利}}{\text{營業收入}}`,
          note: "毛利＝營業收入−銷貨成本；反映產品定價與成本控制。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "net-margin",
          name: "淨利率",
          latex: String.raw`\dfrac{\text{稅後淨利}}{\text{營業收入}}`,
          note: "每一元收入最終轉化為淨利的比例。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "roa",
          name: "資產報酬率（ROA）",
          latex: String.raw`\dfrac{\text{稅後淨利}}{\text{平均總資產}}`,
          note: "衡量全部資產的獲利效率；分子可加回利息費用（稅後）以比較不同資本結構。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "roe",
          name: "股東權益報酬率（ROE）",
          latex: String.raw`\dfrac{\text{稅後淨利}}{\text{平均股東權益}}`,
          note: "衡量普通股股東的報酬；若有特別股，分子先扣特別股股利。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "eps",
          name: "基本每股盈餘（EPS）",
          latex: String.raw`\dfrac{\text{淨利} - \text{特別股股利}}{\text{加權平均流通在外普通股股數}}`,
          note: "股票股利與股票分割要追溯調整股數；稀釋 EPS 另考慮潛在普通股。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "pe-ratio",
          name: "本益比（P/E）",
          latex: String.raw`\dfrac{\text{每股市價}}{\text{每股盈餘}}`,
          note: "常用於相對估值；EPS 為負或接近零時不宜解讀。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "dividend-yield",
          name: "股利殖利率",
          latex: String.raw`\dfrac{\text{每股股利}}{\text{每股市價}}`,
          note: "衡量現金股利相對股價的報酬；不包含資本利得。",
          sectionTitle: "學習重點 2：財務比率分析"
        },
        {
          id: "dupont-roe",
          name: "杜邦 ROE",
          latex: String.raw`\begin{gathered}\text{三階段：ROE}=\text{淨利率}\times\text{總資產週轉率}\\\times\text{權益乘數}\\\text{五階段：ROE}=\text{稅負負擔}\times\text{利息負擔}\\\times\text{EBIT 利潤率}\times\text{總資產週轉率}\times\text{權益乘數}\end{gathered}`,
          note: "三階段快速判斷報酬來源；五階段進一步區分稅負、利息與 EBIT 利潤率。",
          sectionTitle: "學習重點 3：杜邦分析與盈餘品質"
        }
      ]
    },
    {
      id: "investment-15",
      title: "技術分析",
      entries: [
        {
          id: "technical.sma",
          name: "簡單移動平均（SMA）",
          latex: String.raw`SMA_n=\frac{1}{n}\sum_{i=0}^{n-1}C_{t-i}`,
          note: "最近 n 期收盤價平均，常用 5、20、60 日。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.ema",
          name: "指數移動平均（EMA）",
          latex: String.raw`EMA_t=\alpha C_t+(1-\alpha)EMA_{t-1},\quad \alpha=\frac{2}{n+1}`,
          note: "越重視近期價格，反應通常比 SMA 快。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.macd",
          name: "MACD",
          latex: String.raw`MACD=EMA_{12}-EMA_{26}`,
          note: "衡量兩條 EMA 的差距，常用於判斷趨勢轉折。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.rsi",
          name: "RSI 相對強弱指標",
          latex: String.raw`RSI=100-\frac{100}{1+RS},\quad RS=\frac{\text{AvgGain}}{\text{AvgLoss}}`,
          note: "常用 14 期；70 以上常視為超買、30 以下常視為超賣，並非必然反轉。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.stochastic-k",
          name: "隨機指標 %K",
          latex: String.raw`\%K=100\frac{C-L_n}{H_n-L_n}`,
          note: "衡量收盤價在近期最高與最低價區間的位置。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "investment-15.bollinger",
          name: "布林通道",
          latex: String.raw`\begin{gathered}\text{上軌}=SMA_n(C)+k\sigma_n\\\text{下軌}=SMA_n(C)-k\sigma_n\end{gathered}`,
          note: "中軌為 n 期簡單移動平均；常用 n=20、k=2。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.atr",
          name: "ATR 平均真實波幅",
          latex: String.raw`ATR_n=MA_n(TR)`,
          note: "衡量波動幅度，不代表漲跌方向；實務常用 Wilder 平滑。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.obv",
          name: "OBV 能量潮",
          latex: String.raw`OBV_t=OBV_{t-1}+\begin{cases}V_t,&C_t>C_{t-1}\\-V_t,&C_t<C_{t-1}\\0,&C_t=C_{t-1}\end{cases}`,
          note: "依收盤漲跌累加成交量，觀察量價趨勢。",
          sectionTitle: "學習重點 2：常用技術指標"
        },
        {
          id: "technical.vwap",
          name: "VWAP 成交量加權平均價",
          latex: String.raw`VWAP=\frac{\sum_i P_iV_i}{\sum_iV_i}`,
          note: "以成交量加權的平均成交價格，常用於日內交易。",
          sectionTitle: "學習重點 2：常用技術指標"
        }
      ]
    },
    {
      id: "investment-16",
      title: "投資策略",
      entries: [
        {
          id: "investment-16.average-cost",
          name: "定期定額平均成本",
          latex: String.raw`\text{平均成本}=\frac{\text{總投入金額}}{\text{總購入單位數}}`,
          note: "定期定額可降低單筆進場的時點風險，但不保證獲利。",
          sectionTitle: "學習重點 2：主動與被動投資策略"
        },
        {
          id: "investment-16.after-tax-return",
          name: "稅後報酬",
          latex: String.raw`\text{稅後報酬}=\text{稅前報酬}\times(1-\text{稅率})`,
          note: "簡化式；實際稅負依所得類型、持有期間與稅制而定。",
          sectionTitle: "學習重點 3：客戶風險態度與稅負"
        }
      ]
    },
    {
      id: "investment-17",
      title: "投資績效評估",
      entries: [
        {
          id: "sharpe-ratio",
          name: "夏普比率（Sharpe Ratio）",
          latex: String.raw`\dfrac{R_p - R_f}{\sigma_p}`,
          note: "衡量每單位總風險的超額報酬；σₚ 為投資組合總風險。",
          sectionTitle: "學習重點 2：風險調整績效指標"
        },
        {
          id: "treynor-ratio",
          name: "崔納比率（Treynor Ratio）",
          latex: String.raw`\dfrac{R_p - R_f}{\beta_p}`,
          note: "衡量每單位系統風險的超額報酬；βₚ 為投資組合系統風險。",
          sectionTitle: "學習重點 2：風險調整績效指標"
        },
        {
          id: "jensen-alpha",
          name: "詹森 α（Jensen's Alpha）",
          latex: String.raw`R_p - \left[R_f + \beta_p (R_m - R_f)\right]`,
          note: "以 CAPM 必要報酬為基準；α > 0 表示調整系統風險後的正超額報酬。",
          sectionTitle: "學習重點 2：風險調整績效指標"
        },
        {
          id: "information-ratio",
          name: "資訊比率（Information Ratio）",
          latex: String.raw`\dfrac{R_p - R_b}{\sigma(R_p - R_b)}`,
          note: "分子為主動報酬，分母為主動報酬標準差（追蹤誤差）。",
          sectionTitle: "學習重點 3：資訊比率（IR）— 考試精簡版"
        },
        {
          id: "performance.m2",
          name: "M 平方指標（M-squared）",
          latex: String.raw`M^2=R_p^*-R_m`,
          note: "把投資組合調整到與市場相同總風險後的報酬，再與市場報酬比較。",
          sectionTitle: "學習重點 4：M² 測度（M-Squared Measure／Modigliani–Modigliani 測度）"
        },
        {
          id: "risk.tracking-error",
          name: "追蹤誤差",
          latex: String.raw`\text{TE}=\sigma(R_p-R_b)`,
          note: "主動報酬的標準差；資訊比率以它為分母。",
          sectionTitle: "學習重點 3：資訊比率（IR）— 考試精簡版"
        },
        {
          id: "risk.max-drawdown",
          name: "最大回撤（MDD）",
          latex: String.raw`\text{MDD}=\max_t\frac{\text{Peak}_t-\text{Trough}_t}{\text{Peak}_t}`,
          note: "從高點到低點的最大損失幅度；常用來描述尾部風險與復原難度。",
          sectionTitle: "學習重點 1：報酬率與績效衡量"
        }
      ]
    }
  ]
};
