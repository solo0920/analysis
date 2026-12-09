/* 統計學 — 公式專區的推導內容
   以公式 id 為鍵，對應 content-statistics-formulas.js 的條目。
   每筆包含 title、lead、steps（title/body/latex）、result 與 note；
   只有需要推導的公式才收錄，定義式不強行補推導。 */

window.FORMULA_DERIVATIONS = window.FORMULA_DERIVATIONS || {};

Object.assign(window.FORMULA_DERIVATIONS, {
  "stat-formula-finite-population-se": {
    title: "有限母體標準誤：無放回抽樣的變異數修正",
    lead: String.raw`無放回抽樣讓樣本之間產生負相關，樣本平均數的變異數會比獨立抽樣小，修正因子就是有限母體修正。`,
    steps: [
      {
        title: "樣本平均數與母體變異數",
        body: String.raw`令 \(\bar X=\frac{1}{n}\sum_{i=1}^{n}X_i\)，母體變異數為 \(\sigma^2=\frac{1}{N}\sum_{i=1}^{N}(X_i-\mu)^2\)。`,
        latex: String.raw`\bar X=\frac{1}{n}\sum_{i=1}^{n}X_i,\qquad \sigma^2=\frac{1}{N}\sum_{i=1}^{N}(X_i-\mu)^2`
      },
      {
        title: "無放回抽樣的共變異數",
        body: String.raw`從 \(N\) 個元素中無放回抽兩個，配對共變異數為 \(-\sigma^2/(N-1)\)；這是因為抽出一個較大的值後，另一個值平均會變小。`,
        latex: String.raw`\operatorname{Cov}(X_i,X_j)=-\frac{\sigma^2}{N-1}\quad(i\ne j)`
      },
      {
        title: "展開平均數的變異數",
        body: String.raw`\(\operatorname{Var}(\bar X)=\frac{1}{n^2}\left[\sum_i\operatorname{Var}(X_i)+\sum_{i\ne j}\operatorname{Cov}(X_i,X_j)\right]\)。共有 \(n\) 個變異數項與 \(n(n-1)\) 個有序配對的共變異數項。`,
        latex: String.raw`\operatorname{Var}(\bar X)=\frac{1}{n^2}\left[n\sigma^2+n(n-1)\left(-\frac{\sigma^2}{N-1}\right)\right]`
      },
      {
        title: "整理成有限母體修正",
        body: String.raw`把 \(\sigma^2/n\) 提出來，括號內化簡為 \((N-n)/(N-1)\)。以樣本標準差 \(s\) 取代未知的 \(\sigma\)，再開根號即得標準誤。`,
        latex: String.raw`\operatorname{Var}(\bar X)=\frac{\sigma^2}{n}\cdot\frac{N-n}{N-1}\quad\Longrightarrow\quad \mathrm{SE}(\bar X)=\frac{s}{\sqrt n}\sqrt{\frac{N-n}{N-1}}`
      }
    ],
    result: String.raw`\mathrm{SE}(\bar X)=\frac{s}{\sqrt n}\sqrt{\frac{N-n}{N-1}}`,
    note: String.raw`當抽樣比例 \(n/N\) 很小時，修正因子接近 1，可直接用 \(\sigma/\sqrt n\)；只有無放回且抽樣比例不可忽略時才需要修正。`
  },

  "stat-formula-sample-variance": {
    title: "樣本變異數的 n−1：不偏估計與自由度",
    lead: String.raw`以樣本平均數取代母體平均數，會讓平方離差和平均少掉一個母體變異數；分母使用 \(n-1\) 才能把它補回來。`,
    steps: [
      {
        title: "平方離差和的分解",
        body: String.raw`對每個觀察值加上再減去樣本平均數，平方後交叉項會消掉，得到母體離差、樣本離差與平均數差距的關係。`,
        latex: String.raw`\sum_{i=1}^{n}(X_i-\mu)^2=\sum_{i=1}^{n}(X_i-\bar X)^2+n(\bar X-\mu)^2`
      },
      {
        title: "取期望值",
        body: String.raw`左邊每個 \(X_i\) 對母體平均數的平方離差期望值是 \(\sigma^2\)，所以左邊期望值為 \(n\sigma^2\)。右邊第二項是樣本平均數的變異數乘上 \(n\)，期望值為 \(\sigma^2\)。`,
        latex: String.raw`E\left[\sum_{i=1}^{n}(X_i-\mu)^2\right]=n\sigma^2,\qquad E\left[n(\bar X-\mu)^2\right]=\sigma^2`
      },
      {
        title: "解出平方離差和的期望值",
        body: String.raw`把第二項移到左邊，得到樣本平方離差和的期望值。`,
        latex: String.raw`E\left[\sum_{i=1}^{n}(X_i-\bar X)^2\right]=n\sigma^2-\sigma^2=(n-1)\sigma^2`
      },
      {
        title: "除以自由度",
        body: String.raw`除以 \(n-1\) 後期望值正好是 \(\sigma^2\)。同樣的自由度邏輯也適用於樣本共變異數：分母使用 \(n-1\) 才是不偏估計；樣本標準差則是變異數開根號。`,
        latex: String.raw`E(s^2)=E\left[\frac{\sum_i(X_i-\bar X)^2}{n-1}\right]=\sigma^2,\qquad s_{XY}=\frac{\sum_i(X_i-\bar X)(Y_i-\bar Y)}{n-1}`
      }
    ],
    result: String.raw`s^2=\frac{\sum_{i=1}^{n}(X_i-\bar X)^2}{n-1},\qquad s_{XY}=\frac{\sum_{i=1}^{n}(X_i-\bar X)(Y_i-\bar Y)}{n-1}`,
    note: String.raw`分母用 \(n\) 會系統性低估母體變異數。\(n-1\) 是自由度：計算離差前已用掉一個資訊估計 \(\bar X\)。樣本標準差 \(s=\sqrt{s^2}\)，與變異數使用同一個分母。`
  },

  "stat-formula-geometric-mean": {
    title: "幾何平均與 CAGR：把複利串接後開根號",
    lead: String.raw`多期成長率要相乘而不是相加；幾何平均是讓每期都用同一個成長率，卻得到相同的期末值。`,
    steps: [
      {
        title: "多期複利",
        body: String.raw`期初值 \(V_0\) 連續成長 \(g_1,\ldots,g_n\) 後，期末值為各期成長因子相乘。`,
        latex: String.raw`V_n=V_0\prod_{i=1}^{n}(1+g_i)`
      },
      {
        title: "定義固定成長率",
        body: String.raw`若每期都以同一個成長率 \(g\) 成長，期末值可寫成 \(V_n=V_0(1+g)^n\)。`,
        latex: String.raw`V_n=V_0(1+g)^n`
      },
      {
        title: "令兩式相等並解 g",
        body: String.raw`兩邊同除以 \(V_0\)，再開 \(n\) 次方，即可得到幾何平均成長率。`,
        latex: String.raw`(1+g)^n=\prod_{i=1}^{n}(1+g_i)\quad\Longrightarrow\quad g=\left(\prod_{i=1}^{n}(1+g_i)\right)^{1/n}-1`
      },
      {
        title: "只有期初與期末資料時",
        body: String.raw`若中間各期成長率未知，只知道期初與期末值，則用總成長倍數開 \(n\) 次方，這就是 CAGR。`,
        latex: String.raw`CAGR=\left(\frac{V_n}{V_0}\right)^{1/n}-1`
      }
    ],
    result: String.raw`\bar g=\left(\prod_{i=1}^{n}(1+g_i)\right)^{1/n}-1,\qquad CAGR=\left(\frac{V_n}{V_0}\right)^{1/n}-1`,
    note: String.raw`幾何平均一定小於或等於算術平均；波動越大，兩者差距越大。CAGR 只描述期初到期末的平滑年化成長，不代表每年實際報酬。`
  },

  "stat-formula-fisher-equation": {
    title: "Fisher 方程式：名目、實質與通膨的複利關係",
    lead: String.raw`一筆名目投資的期末金額，除以物價上漲倍數，才是實質購買力的成長。`,
    steps: [
      {
        title: "名目與物價的成長因子",
        body: String.raw`名目成長因子為 \(1+i\)，物價成長因子為 \(1+\pi\)；實質成長因子是兩者相除。`,
        latex: String.raw`1+r=\frac{1+i}{1+\pi}`
      },
      {
        title: "交叉相乘",
        body: String.raw`把分母乘到左邊，展開後可看到名目利率除了實質利率與通膨之外，還有一個交叉項。`,
        latex: String.raw`(1+r)(1+\pi)=1+i\quad\Longrightarrow\quad i=r+\pi+r\pi`
      },
      {
        title: "低通膨近似",
        body: String.raw`當 \(r\pi\) 很小時可以忽略，名目利率近似等於實質利率加通膨，移項後得到常見的 Fisher 近似式。`,
        latex: String.raw`i\approx r+\pi\quad\Longrightarrow\quad r\approx i-\pi`
      },
      {
        title: "精確式與近似式的差別",
        body: String.raw`精確式可用來反解實質利率；通膨越高，\(r\pi\) 越大，近似式的誤差也越大。`,
        latex: String.raw`r=\frac{1+i}{1+\pi}-1=\frac{i-\pi}{1+\pi}`
      }
    ],
    result: String.raw`1+r=\frac{1+i}{1+\pi},\qquad r\approx i-\pi`,
    note: String.raw`高通膨時應使用精確式 \(r=(i-\pi)/(1+\pi)\)。考試若沒有特別說明，低通膨下才使用 \(r\approx i-\pi\)。`
  },

  "stat-formula-rule-of-72": {
    title: "72 法則：從 ln 2 與複利近似而來",
    lead: String.raw`倍增時間的精確解是 \(\ln 2/\ln(1+g)\)，再用小成長率近似與百分比換算得到 72。`,
    steps: [
      {
        title: "設定倍增條件",
        body: String.raw`期初值成長為兩倍時，\((1+g)^T=2\)。兩邊取自然對數。`,
        latex: String.raw`(1+g)^T=2\quad\Longrightarrow\quad T=\frac{\ln 2}{\ln(1+g)}`
      },
      {
        title: "小成長率近似",
        body: String.raw`當 \(g\) 不大時，\(\ln(1+g)\approx g\)，所以 \(T\approx \ln 2/g\)。`,
        latex: String.raw`T\approx\frac{0.693}{g}`
      },
      {
        title: "換成百分比",
        body: String.raw`若成長率以百分比 \(g\%\) 表示，則 \(g=g\%/100\)，倍增時間約為 \(69.3/g\%\)。實務上取 72 是因為它容易整除，且在常見利率下近似誤差可接受。`,
        latex: String.raw`T\approx\frac{69.3}{g\%}\approx\frac{72}{g\%}`
      }
    ],
    result: String.raw`T_{\mathrm{double}}\approx\frac{72}{g\%}`,
    note: String.raw`72 不是精確常數。利率越高，72 法則的誤差越大；例如 \(g=20\%\) 時精確倍增時間約 3.8 年，72 法則給 3.6 年。`
  },

  "stat-formula-addition-rule": {
    title: "加法法則：用集合分割避免重複計算",
    lead: String.raw`聯集可以拆成「只在 A」「只在 B」與「交集」三個互斥部分，交集才不會被重複計算。`,
    steps: [
      {
        title: "把聯集拆成互斥三塊",
        body: String.raw`\(A\cup B\) 可分為 \(A\setminus B\)、\(B\setminus A\) 與 \(A\cap B\)，三者互斥。`,
        latex: String.raw`P(A\cup B)=P(A\setminus B)+P(B\setminus A)+P(A\cap B)`
      },
      {
        title: "把個別機率拆開",
        body: String.raw`\(A\) 可拆成「只在 A」與交集；\(B\) 可拆成「只在 B」與交集。`,
        latex: String.raw`P(A)=P(A\setminus B)+P(A\cap B),\qquad P(B)=P(B\setminus A)+P(A\cap B)`
      },
      {
        title: "相加後扣掉重複的交集",
        body: String.raw`把兩式相加，交集被算了兩次；減掉一次交集就得到聯集。`,
        latex: String.raw`P(A)+P(B)=P(A\setminus B)+P(B\setminus A)+2P(A\cap B)`
      }
    ],
    result: String.raw`P(A\cup B)=P(A)+P(B)-P(A\cap B)`,
    note: String.raw`若 \(A\)、\(B\) 互斥，交集機率為 0，加法法則簡化為 \(P(A\cup B)=P(A)+P(B)\)。互斥與獨立是不同概念。`
  },

  "stat-formula-bayes": {
    title: "貝氏定理：從條件機率定義反推",
    lead: String.raw`兩個方向的條件機率共享同一個聯合機率，把它們相等就能把條件反過來。`,
    steps: [
      {
        title: "條件機率定義",
        body: String.raw`在 \(B\) 已發生的條件下，\(A\) 的機率是聯合機率除以 \(B\) 的機率。`,
        latex: String.raw`P(A\mid B)=\frac{P(A\cap B)}{P(B)},\qquad P(B)>0`
      },
      {
        title: "反方向的條件機率",
        body: String.raw`同理，\(P(B\mid A)=P(A\cap B)/P(A)\)，移項得到聯合機率。`,
        latex: String.raw`P(A\cap B)=P(B\mid A)P(A)`
      },
      {
        title: "代入並展開分母",
        body: String.raw`把聯合機率代回第一個定義。分母 \(P(B)\) 可用全機率公式，依 \(A\) 的分割展開。`,
        latex: String.raw`P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}=\frac{P(B\mid A)P(A)}{\sum_iP(B\mid A_i)P(A_i)}`
      }
    ],
    result: String.raw`P(A\mid B)=\frac{P(B\mid A)P(A)}{P(B)}`,
    note: String.raw`\(P(A)\) 是先驗機率，\(P(B\mid A)\) 是概似度，\(P(A\mid B)\) 是後驗機率。分母是證據 \(B\) 的總機率。`
  },

  "stat-formula-variance-random-variable": {
    title: "變異數的計算式：展開平方後取期望值",
    lead: String.raw`把 \((X-\mu)^2\) 展開，再用期望值的線性性質，就能把變異數寫成二階動差減一階動差的平方。`,
    steps: [
      {
        title: "變異數定義",
        body: String.raw`變異數是離差平方的期望值，其中 \(\mu=E(X)\)。`,
        latex: String.raw`\operatorname{Var}(X)=E\left[(X-\mu)^2\right]`
      },
      {
        title: "展開平方",
        body: String.raw`把括號展開成三項。`,
        latex: String.raw`(X-\mu)^2=X^2-2\mu X+\mu^2`
      },
      {
        title: "逐項取期望值",
        body: String.raw`期望值是線性的，且 \(\mu\) 是常數、\(E(X)=\mu\)。`,
        latex: String.raw`\operatorname{Var}(X)=E(X^2)-2\mu E(X)+\mu^2=E(X^2)-2\mu^2+\mu^2`
      },
      {
        title: "整理",
        body: String.raw`合併同類項即可得到計算式。`,
        latex: String.raw`\operatorname{Var}(X)=E(X^2)-[E(X)]^2`
      }
    ],
    result: String.raw`\operatorname{Var}(X)=E(X^2)-[E(X)]^2`,
    note: String.raw`這個式子常用於離散分配：先算 \(E(X^2)\) 再減去 \(E(X)\) 的平方。別忘記最後要減，否則會高估變異數。`
  },

  "stat-formula-two-asset-portfolio-variance": {
    title: "兩資產組合變異數：權重、變異數與共變異數",
    lead: String.raw`組合報酬是資產報酬的加權和；變異數不只要把權重平方，還要保留兩資產的交叉共變異數。`,
    steps: [
      {
        title: "組合報酬",
        body: String.raw`兩資產組合報酬為 \(R_p=w_AR_A+w_BR_B\)，權重加總為 1。`,
        latex: String.raw`R_p=w_AR_A+w_BR_B,\qquad w_A+w_B=1`
      },
      {
        title: "取變異數",
        body: String.raw`用變異數的雙線性性質展開，平方項各自乘上權重平方，交叉項會出現兩次。`,
        latex: String.raw`\operatorname{Var}(R_p)=w_A^2\operatorname{Var}(R_A)+w_B^2\operatorname{Var}(R_B)+2w_Aw_B\operatorname{Cov}(R_A,R_B)`
      },
      {
        title: "用相關係數改寫共變異數",
        body: String.raw`共變異數等於相關係數乘上兩個標準差，代入後得到常見的兩資產組合變異數。`,
        latex: String.raw`\operatorname{Cov}(R_A,R_B)=\rho_{AB}\sigma_A\sigma_B`
      },
      {
        title: "推廣成矩陣形式",
        body: String.raw`多資產時，把所有變異數與共變異數排成共變異數矩陣 \(\Sigma\)，組合變異數就是權重向量的二次式。`,
        latex: String.raw`\sigma_p^2=w_A^2\sigma_A^2+w_B^2\sigma_B^2+2w_Aw_B\rho_{AB}\sigma_A\sigma_B=\mathbf{w}^{T}\Sigma\mathbf{w}`
      }
    ],
    result: String.raw`\sigma_p^2=w_A^2\sigma_A^2+w_B^2\sigma_B^2+2w_Aw_B\rho_{AB}\sigma_A\sigma_B=\mathbf{w}^{T}\Sigma\mathbf{w}`,
    note: String.raw`當 \(\rho_{AB}<1\) 時，組合變異數小於個別變異數的加權平均，這就是分散效果。相關係數越低，分散效果越大。`
  },

  "stat-formula-binomial": {
    title: "二項分配：n 次伯努利試驗的組合計數",
    lead: String.raw`先算某一個特定成功序列的機率，再乘上共有幾種排列方式。`,
    steps: [
      {
        title: "單一序列的機率",
        body: String.raw`在 \(n\) 次獨立試驗中，指定哪 \(k\) 次成功、哪 \(n-k\) 次失敗，該序列的機率是成功機率與失敗機率的乘積。`,
        latex: String.raw`p^k(1-p)^{n-k}`
      },
      {
        title: "計算排列數",
        body: String.raw`成功的位置可以從 \(n\) 次中任選 \(k\) 次，排列數為組合數 \(\binom{n}{k}\)。`,
        latex: String.raw`\binom{n}{k}=\frac{n!}{k!(n-k)!}`
      },
      {
        title: "合併所有序列",
        body: String.raw`每個序列互斥，機率相加；每個序列的機率相同，所以乘上組合數。`,
        latex: String.raw`P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}`
      }
    ],
    result: String.raw`P(X=k)=\binom{n}{k}p^k(1-p)^{n-k}`,
    note: String.raw`二項分配要求固定 \(n\)、每次只有成功／失敗、機率固定且試驗獨立。無放回抽樣應改用超幾何分配。`
  },

  "stat-formula-poisson": {
    title: "Poisson 分配：二項分配在稀有事件下的極限",
    lead: String.raw`固定平均次數 \(\lambda=np\)，讓 \(n\) 變大、\(p\) 變小，二項分配的機率會收斂到 Poisson 分配。`,
    steps: [
      {
        title: "從二項分配出發",
        body: String.raw`令 \(p=\lambda/n\)，代入二項機率。`,
        latex: String.raw`P(X=k)=\binom{n}{k}\left(\frac{\lambda}{n}\right)^k\left(1-\frac{\lambda}{n}\right)^{n-k}`
      },
      {
        title: "整理組合數與 n 的次方",
        body: String.raw`把 \(\binom{n}{k}\) 寫開，並把分母的 \(n^k\) 與分子合併；當 \(n\to\infty\) 時，前 \(k\) 個因子的乘積趨近 1。`,
        latex: String.raw`\binom{n}{k}\frac{1}{n^k}=\frac{n(n-1)\cdots(n-k+1)}{k!\,n^k}\to\frac{1}{k!}`
      },
      {
        title: "處理兩個極限",
        body: String.raw`\((1-\lambda/n)^n\to e^{-\lambda}\)，而 \((1-\lambda/n)^{-k}\to 1\)。`,
        latex: String.raw`\left(1-\frac{\lambda}{n}\right)^n\to e^{-\lambda},\qquad \left(1-\frac{\lambda}{n}\right)^{-k}\to 1`
      },
      {
        title: "合併極限",
        body: String.raw`把三部分相乘，得到 Poisson 機率。`,
        latex: String.raw`P(X=k)\to\frac{\lambda^k e^{-\lambda}}{k!}`
      }
    ],
    result: String.raw`P(X=k)=\frac{\lambda^k e^{-\lambda}}{k!}`,
    note: String.raw`\(\lambda\) 是固定期間內的平均事件次數，不是機率。Poisson 適合稀有、獨立、平均率穩定的事件計數。`
  },

  "stat-formula-lognormal-mean": {
    title: "對數常態平均數：用常態動差母函數",
    lead: String.raw`若 \(\ln X\) 是常態，\(X\) 就是對數常態；把 \(X\) 寫成指數函數，再用常態的動差母函數求期望值。`,
    steps: [
      {
        title: "設定對數常態",
        body: String.raw`令 \(Y=\ln X\sim N(\mu,\sigma^2)\)，則 \(X=e^Y\)。注意 \(\mu\) 是對數尺度的平均數，不是 \(X\) 的平均數。`,
        latex: String.raw`Y=\ln X\sim N(\mu,\sigma^2),\qquad X=e^Y`
      },
      {
        title: "常態動差母函數",
        body: String.raw`常態分配的動差母函數為 \(M_Y(t)=E(e^{tY})=e^{\mu t+\sigma^2t^2/2}\)。`,
        latex: String.raw`M_Y(t)=e^{\mu t+\frac{1}{2}\sigma^2t^2}`
      },
      {
        title: "令 t=1",
        body: String.raw`\(E(X)=E(e^Y)=M_Y(1)\)，代入 \(t=1\) 即得平均數。`,
        latex: String.raw`E(X)=e^{\mu+\frac{1}{2}\sigma^2}`
      },
      {
        title: "中位數",
        body: String.raw`對數常態的中位數是 \(e^{\mu}\)，因為 \(Y\) 的中位數是 \(\mu\)，而指數函數單調遞增。`,
        latex: String.raw`\mathrm{Median}(X)=e^{\mu}`
      }
    ],
    result: String.raw`E(X)=e^{\mu+\sigma^2/2},\qquad \mathrm{Median}(X)=e^{\mu}`,
    note: String.raw`因為右偏，平均數大於中位數。若題目給的是原始價格的平均數，不能直接把它當成 \(\mu\)。`
  },

  "stat-formula-uniform-mean-var": {
    title: "均勻分配的平均數與變異數：從積分定義",
    lead: String.raw`均勻分配在 \([a,b]\) 上的密度是常數 \(1/(b-a)\)，一階與二階動差都可以直接積分。`,
    steps: [
      {
        title: "密度函數",
        body: String.raw`在區間 \([a,b]\) 上密度相同，區間外為 0。`,
        latex: String.raw`f(x)=\frac{1}{b-a},\qquad a\le x\le b`
      },
      {
        title: "一階動差",
        body: String.raw`期望值是 \(x\) 乘上密度的積分，分子是平方差，化簡後得到區間中點。`,
        latex: String.raw`E(X)=\int_a^b\frac{x}{b-a}\,dx=\frac{b^2-a^2}{2(b-a)}=\frac{a+b}{2}`
      },
      {
        title: "二階動差",
        body: String.raw`先算 \(E(X^2)\)，再把三次方差化簡。`,
        latex: String.raw`E(X^2)=\int_a^b\frac{x^2}{b-a}\,dx=\frac{b^3-a^3}{3(b-a)}=\frac{a^2+ab+b^2}{3}`
      },
      {
        title: "變異數",
        body: String.raw`用 \(E(X^2)-[E(X)]^2\) 相減，通分後得到 \((b-a)^2/12\)。`,
        latex: String.raw`\operatorname{Var}(X)=\frac{a^2+ab+b^2}{3}-\left(\frac{a+b}{2}\right)^2=\frac{(b-a)^2}{12}`
      }
    ],
    result: String.raw`E(X)=\frac{a+b}{2},\qquad \operatorname{Var}(X)=\frac{(b-a)^2}{12}`,
    note: String.raw`區間越寬，變異數越大。均勻分配的參數 \(a\)、\(b\) 是端點，不是平均數與標準差。`
  },

  "stat-formula-exponential": {
    title: "指數分配的平均等待時間：分部積分",
    lead: String.raw`指數分配的密度是 \(\lambda e^{-\lambda t}\)，平均等待時間由 \(\int t f(t)\,dt\) 分部積分得到。`,
    steps: [
      {
        title: "期望值定義",
        body: String.raw`等待時間 \(T\) 的期望值是 \(t\) 乘上密度函數的積分。`,
        latex: String.raw`E(T)=\int_0^\infty t\lambda e^{-\lambda t}\,dt`
      },
      {
        title: "分部積分",
        body: String.raw`令 \(u=t\)、\(dv=\lambda e^{-\lambda t}dt\)，則 \(du=dt\)、\(v=-e^{-\lambda t}\)。`,
        latex: String.raw`\int_0^\infty t\lambda e^{-\lambda t}\,dt=\left[-te^{-\lambda t}\right]_0^\infty+\int_0^\infty e^{-\lambda t}\,dt`
      },
      {
        title: "計算邊界與剩餘積分",
        body: String.raw`邊界項在上下限都為 0，剩下指數函數的積分。`,
        latex: String.raw`E(T)=0+\frac{1}{\lambda}=\frac{1}{\lambda}`
      }
    ],
    result: String.raw`f(t)=\lambda e^{-\lambda t},\qquad E(T)=\frac{1}{\lambda}`,
    note: String.raw`\(\lambda\) 是事件發生率，不是平均等待時間；平均等待時間是 \(1/\lambda\)。指數分配具有無記憶性。`
  },

  "stat-formula-sampling-standard-error": {
    title: "樣本平均數的標準誤：變異數除以 n",
    lead: String.raw`獨立抽樣下，平均數的變異數是母體變異數除以樣本數；開根號後就是標準誤。`,
    steps: [
      {
        title: "平均數是線性組合",
        body: String.raw`樣本平均數可寫成 \(1/n\) 乘上所有觀察值的和。`,
        latex: String.raw`\bar X=\frac{1}{n}\sum_{i=1}^{n}X_i`
      },
      {
        title: "變異數的齊次性與可加性",
        body: String.raw`常數提出來要平方；獨立觀察值的變異數可以直接相加。`,
        latex: String.raw`\operatorname{Var}(\bar X)=\frac{1}{n^2}\sum_{i=1}^{n}\operatorname{Var}(X_i)`
      },
      {
        title: "代入母體變異數",
        body: String.raw`每個 \(X_i\) 的變異數都是 \(\sigma^2\)，所以分子是 \(n\sigma^2\)。`,
        latex: String.raw`\operatorname{Var}(\bar X)=\frac{1}{n^2}\cdot n\sigma^2=\frac{\sigma^2}{n}`
      },
      {
        title: "開根號",
        body: String.raw`標準誤是平均數抽樣分配的標準差，因此取平方根；母體標準差未知時以 \(s\) 估計。`,
        latex: String.raw`\mathrm{SE}(\bar X)=\frac{\sigma}{\sqrt n}\approx\frac{s}{\sqrt n}`
      }
    ],
    result: String.raw`\mathrm{SE}(\bar X)=\frac{\sigma}{\sqrt n}`,
    note: String.raw`標準誤不是母體標準差，也不是樣本標準差；它描述「樣本平均數會隨抽樣變動多少」。`
  },

  "stat-formula-t-statistic": {
    title: "Z 與 t 統計量：標準化平均數與小樣本修正",
    lead: String.raw`母體標準差已知時用 Z；未知時以樣本標準差取代，標準化比服從 t 分配。`,
    steps: [
      {
        title: "母體標準差已知",
        body: String.raw`若 \(X_i\) 獨立同分布且平均數為 \(\mu\)，由中央極限定理，標準化平均數近似標準常態。`,
        latex: String.raw`Z=\frac{\bar X-\mu}{\sigma/\sqrt n}\sim N(0,1)`
      },
      {
        title: "以樣本標準差取代",
        body: String.raw`實務上 \(\sigma\) 常未知，改用 \(s\)。但分母本身有估計誤差，不能再直接用常態。`,
        latex: String.raw`T=\frac{\bar X-\mu}{s/\sqrt n}`
      },
      {
        title: "t 分配的形成",
        body: String.raw`常態母體下，\(Z\sim N(0,1)\) 與 \(V=(n-1)s^2/\sigma^2\sim\chi^2_{n-1}\) 獨立；兩者相除並除以自由度，就是 t 分配。`,
        latex: String.raw`T=\frac{Z}{\sqrt{V/(n-1)}}\sim t_{n-1}`
      },
      {
        title: "化簡",
        body: String.raw`把 \(Z\) 與 \(V\) 代入，\(\sigma\) 會消掉，得到以 \(s\) 表示的 t 統計量。`,
        latex: String.raw`T=\frac{(\bar X-\mu)/(\sigma/\sqrt n)}{\sqrt{(n-1)s^2/(\sigma^2(n-1))}}=\frac{\bar X-\mu}{s/\sqrt n}`
      }
    ],
    result: String.raw`Z=\frac{\bar X-\mu}{\sigma/\sqrt n},\qquad t=\frac{\bar X-\mu}{s/\sqrt n}\sim t_{n-1}`,
    note: String.raw`檢定時把 \(\mu\) 換成虛無假設的 \(\mu_0\)。t 分配尾巴比常態厚，小樣本時臨界值較大；大樣本時 t 接近 Z。`
  },

  "stat-formula-chi-square": {
    title: "卡方統計量：樣本變異數的抽樣分配",
    lead: String.raw`常態樣本的平方離差和除以母體變異數，服從卡方分配；樣本變異數只是把它除以自由度。`,
    steps: [
      {
        title: "標準化每個觀察值",
        body: String.raw`若 \(X_i\sim N(\mu,\sigma^2)\)，則 \(Z_i=(X_i-\mu)/\sigma\) 是獨立標準常態。`,
        latex: String.raw`Z_i=\frac{X_i-\mu}{\sigma}\sim N(0,1)`
      },
      {
        title: "平方和",
        body: String.raw`\(n\) 個獨立標準常態的平方和服從自由度 \(n\) 的卡方分配。`,
        latex: String.raw`\sum_{i=1}^{n}Z_i^2=\frac{\sum_i(X_i-\mu)^2}{\sigma^2}\sim\chi^2_n`
      },
      {
        title: "拆出樣本平均數",
        body: String.raw`把母體離差拆成樣本離差與平均數差距；交叉項消掉後，平方和分成兩項。`,
        latex: String.raw`\sum_i(X_i-\mu)^2=\sum_i(X_i-\bar X)^2+n(\bar X-\mu)^2`
      },
      {
        title: "扣掉平均數的自由度",
        body: String.raw`第二項除以 \(\sigma^2\) 是標準常態的平方，自由度 1；與第一項獨立。因此第一項的自由度是 \(n-1\)。`,
        latex: String.raw`\frac{(n-1)s^2}{\sigma^2}=\frac{\sum_i(X_i-\bar X)^2}{\sigma^2}\sim\chi^2_{n-1}`
      }
    ],
    result: String.raw`\chi^2=\frac{(n-1)s^2}{\sigma^2}\sim\chi^2_{n-1}`,
    note: String.raw`這個結果要求母體近似常態；非常態時卡方檢定對變異數的推論不穩健。自由度是 \(n-1\)，不是 \(n\)。`
  },

  "stat-formula-f-statistic": {
    title: "F 統計量：兩個卡方變數除以自由度之比",
    lead: String.raw`比較兩個常態母體變異數時，各自標準化後形成卡方，再取兩個卡方除以自由度後的比例。`,
    steps: [
      {
        title: "兩組樣本變異數的分配",
        body: String.raw`在各自常態母體下，兩組樣本變異數分別對應一個卡方變數。`,
        latex: String.raw`\frac{(n_1-1)s_1^2}{\sigma_1^2}\sim\chi^2_{n_1-1},\qquad \frac{(n_2-1)s_2^2}{\sigma_2^2}\sim\chi^2_{n_2-1}`
      },
      {
        title: "各自除以自由度",
        body: String.raw`卡方變數除以自己的自由度，得到平均平方；兩組獨立時，這兩個量也獨立。`,
        latex: String.raw`U=\frac{(n_1-1)s_1^2}{\sigma_1^2(n_1-1)}=\frac{s_1^2}{\sigma_1^2},\qquad V=\frac{s_2^2}{\sigma_2^2}`
      },
      {
        title: "取比值",
        body: String.raw`兩個獨立卡方除以自由度後的比值服從 F 分配。`,
        latex: String.raw`F=\frac{U}{V}=\frac{s_1^2/\sigma_1^2}{s_2^2/\sigma_2^2}\sim F_{n_1-1,n_2-1}`
      },
      {
        title: "檢定等變異數",
        body: String.raw`若虛無假設是 \(\sigma_1^2=\sigma_2^2\)，母體變異數相消，檢定統計量簡化為樣本變異數比。`,
        latex: String.raw`F=\frac{s_1^2}{s_2^2}`
      }
    ],
    result: String.raw`F=\frac{s_1^2/\sigma_1^2}{s_2^2/\sigma_2^2}\sim F_{n_1-1,n_2-1}`,
    note: String.raw`F 檢定通常使用單尾（較大的樣本變異數放分子）。分子與分母的自由度不能顛倒，否則尾端機率會算錯。`
  },

  "stat-formula-mse": {
    title: "均方誤差：變異數加偏誤平方",
    lead: String.raw`估計誤差可拆成「離自己平均多遠」與「自己的平均離真值多遠」兩部分；交叉項期望值為 0。`,
    steps: [
      {
        title: "均方誤差定義",
        body: String.raw`均方誤差是估計量與真值差距平方的期望值。`,
        latex: String.raw`\mathrm{MSE}(\hat\theta)=E\left[(\hat\theta-\theta)^2\right]`
      },
      {
        title: "加減估計量的期望值",
        body: String.raw`把誤差拆成 \((\hat\theta-E\hat\theta)+(E\hat\theta-\theta)\)。`,
        latex: String.raw`\hat\theta-\theta=(\hat\theta-E\hat\theta)+(E\hat\theta-\theta)`
      },
      {
        title: "平方後取期望值",
        body: String.raw`第一項平方的期望值是變異數；第二項是偏誤平方；交叉項因為 \(E(\hat\theta-E\hat\theta)=0\) 而消失。`,
        latex: String.raw`\mathrm{MSE}=\operatorname{Var}(\hat\theta)+2(E\hat\theta-\theta)E(\hat\theta-E\hat\theta)+(E\hat\theta-\theta)^2`
      },
      {
        title: "整理",
        body: String.raw`交叉項為 0，留下變異數與偏誤平方。`,
        latex: String.raw`\mathrm{MSE}(\hat\theta)=\operatorname{Var}(\hat\theta)+\left[\mathrm{Bias}(\hat\theta)\right]^2`
      }
    ],
    result: String.raw`\mathrm{MSE}(\hat\theta)=\operatorname{Var}(\hat\theta)+\left[\mathrm{Bias}(\hat\theta)\right]^2`,
    note: String.raw`不偏估計量的 MSE 等於變異數。有時略為偏誤但變異數很小的估計量，MSE 反而更低。`
  },

  "stat-formula-proportion-se": {
    title: "樣本比例的標準誤：伯努利變異數除以 n",
    lead: String.raw`每次觀察是成功或失敗，樣本比例就是 0/1 變數的平均；它的變異數是 \(p(1-p)/n\)。`,
    steps: [
      {
        title: "伯努利變數",
        body: String.raw`令 \(X_i=1\) 表示成功、\(X_i=0\) 表示失敗，成功機率為 \(p\)。`,
        latex: String.raw`X_i\sim\mathrm{Bernoulli}(p),\qquad E(X_i)=p,\qquad \operatorname{Var}(X_i)=p(1-p)`
      },
      {
        title: "樣本比例是平均數",
        body: String.raw`樣本比例 \(\hat p\) 就是這組 0/1 變數的平均。`,
        latex: String.raw`\hat p=\frac{1}{n}\sum_{i=1}^{n}X_i`
      },
      {
        title: "套用平均數標準誤",
        body: String.raw`獨立觀察下，平均數的變異數是母體變異數除以 \(n\)。`,
        latex: String.raw`\operatorname{Var}(\hat p)=\frac{p(1-p)}{n}`
      },
      {
        title: "估計與開根號",
        body: String.raw`以 \(\hat p\) 取代未知的 \(p\)，再開根號即得標準誤。`,
        latex: String.raw`\mathrm{SE}(\hat p)=\sqrt{\frac{\hat p(1-\hat p)}{n}}`
      }
    ],
    result: String.raw`\mathrm{SE}(\hat p)=\sqrt{\frac{\hat p(1-\hat p)}{n}}`,
    note: String.raw`常態近似要求 \(np\) 與 \(n(1-p)\) 都夠大。當 \(\hat p\) 接近 0 或 1 時，應改用精確方法或 Wilson 區間。`
  },

  "stat-formula-confidence-interval-mean": {
    title: "母體平均數信賴區間：反解樞紐量",
    lead: String.raw`先寫出「標準化平均數落在兩個臨界值之間」的機率，再把不等式反解成 \(\mu\) 的範圍。`,
    steps: [
      {
        title: "標準化平均數的機率",
        body: String.raw`母體標準差已知時，標準化平均數近似標準常態；雙尾信賴水準 \(1-\alpha\) 對應臨界值 \(z_{\alpha/2}\)。`,
        latex: String.raw`P\left(-z_{\alpha/2}\le\frac{\bar X-\mu}{\sigma/\sqrt n}\le z_{\alpha/2}\right)=1-\alpha`
      },
      {
        title: "乘開分母",
        body: String.raw`三邊同乘標準誤 \(\sigma/\sqrt n\)。`,
        latex: String.raw`-z_{\alpha/2}\frac{\sigma}{\sqrt n}\le\bar X-\mu\le z_{\alpha/2}\frac{\sigma}{\sqrt n}`
      },
      {
        title: "反解 μ",
        body: String.raw`先乘 \(-1\) 再把 \(\bar X\) 移到中間，得到以樣本平均數為中心的區間。`,
        latex: String.raw`\bar X-z_{\alpha/2}\frac{\sigma}{\sqrt n}\le\mu\le\bar X+z_{\alpha/2}\frac{\sigma}{\sqrt n}`
      },
      {
        title: "未知母體標準差",
        body: String.raw`把 \(\sigma\) 換成 \(s\)、\(z\) 換成自由度 \(n-1\) 的 \(t\) 臨界值，反解過程完全相同。`,
        latex: String.raw`\bar X\pm t_{\alpha/2,n-1}\frac{s}{\sqrt n}`
      }
    ],
    result: String.raw`\bar X\pm z_{\alpha/2}\frac{\sigma}{\sqrt n},\qquad \bar X\pm t_{\alpha/2,n-1}\frac{s}{\sqrt n}`,
    note: String.raw`信賴水準的意義是「重複抽樣下，約有 \(1-\alpha\) 的區間會涵蓋真值」，不是「真值有 95% 機率落在這個區間」。`
  },

  "stat-formula-sample-size-mean": {
    title: "所需樣本數：把誤差範圍反解 n",
    lead: String.raw`信賴區間的半寬就是誤差範圍；令它不超過指定上限，平方後即可解出樣本數。`,
    steps: [
      {
        title: "誤差範圍",
        body: String.raw`平均數信賴區間的半寬為 \(ME=z_{\alpha/2}\sigma/\sqrt n\)。`,
        latex: String.raw`ME=z_{\alpha/2}\frac{\sigma}{\sqrt n}`
      },
      {
        title: "解出根號 n",
        body: String.raw`兩邊同乘 \(\sqrt n\)、同除以 \(ME\)。`,
        latex: String.raw`\sqrt n=\frac{z_{\alpha/2}\sigma}{ME}`
      },
      {
        title: "平方並進位",
        body: String.raw`兩邊平方得到所需樣本數；樣本數必須是整數，所以無條件進位。`,
        latex: String.raw`n=\left(\frac{z_{\alpha/2}\sigma}{ME}\right)^2\quad\Longrightarrow\quad n_{\mathrm{use}}=\left\lceil n\right\rceil`
      }
    ],
    result: String.raw`n=\left(\frac{z_{\alpha/2}\sigma}{ME}\right)^2`,
    note: String.raw`\(\sigma\) 未知時需用前導研究或保守估計。若母體有限且抽樣比例大，還要考慮有限母體修正。`
  },

  "stat-formula-two-sample-t": {
    title: "兩獨立樣本 t 檢定：差的世界也是平均數",
    lead: String.raw`兩組平均數的差是兩個獨立平均數的線性組合；變異數相加，未知母體變異數時以樣本標準誤取代。`,
    steps: [
      {
        title: "平均數差的變異數",
        body: String.raw`兩組獨立時，差的變異數等於各自變異數相加；平均數的變異數再各自除以樣本數。`,
        latex: String.raw`\operatorname{Var}(\bar X_1-\bar X_2)=\frac{\sigma_1^2}{n_1}+\frac{\sigma_2^2}{n_2}`
      },
      {
        title: "標準化",
        body: String.raw`在虛無假設的差距 \(\Delta_0\) 下，把差值除以標準誤。`,
        latex: String.raw`Z=\frac{(\bar X_1-\bar X_2)-\Delta_0}{\sqrt{\sigma_1^2/n_1+\sigma_2^2/n_2}}`
      },
      {
        title: "以樣本變異數估計",
        body: String.raw`母體變異數未知時，用 \(s_1^2\)、\(s_2^2\) 取代；Welch 檢定不假設兩組變異數相等，自由度由 Satterthwaite 近似。`,
        latex: String.raw`t=\frac{(\bar X_1-\bar X_2)-\Delta_0}{\sqrt{s_1^2/n_1+s_2^2/n_2}}`
      },
      {
        title: "等變異數版本",
        body: String.raw`若假設兩組母體變異數相等，可把兩組變異數合併成共同變異數（pooled variance），再用 \(n_1+n_2-2\) 自由度。`,
        latex: String.raw`s_p^2=\frac{(n_1-1)s_1^2+(n_2-1)s_2^2}{n_1+n_2-2}`
      }
    ],
    result: String.raw`t=\frac{(\bar X_1-\bar X_2)-\Delta_0}{\sqrt{\frac{s_1^2}{n_1}+\frac{s_2^2}{n_2}}}`,
    note: String.raw`成對資料不能用獨立樣本 t 檢定；應先取差值再做單樣本 t 檢定。實務上通常優先使用 Welch t。`
  },

  "stat-formula-paired-t": {
    title: "成對樣本 t 檢定：先取差值，再回到單樣本",
    lead: String.raw`配對資料的訊息在每一對的差值；把差值視為一個新樣本，就回到單樣本 t 檢定。`,
    steps: [
      {
        title: "計算每對差值",
        body: String.raw`對第 \(i\) 對觀察，取前後測或配對成員的差。`,
        latex: String.raw`d_i=X_i-Y_i`
      },
      {
        title: "差值的平均與標準差",
        body: String.raw`差值序列的平均數與樣本標準差為後續檢定的輸入。`,
        latex: String.raw`\bar d=\frac{1}{n}\sum_{i=1}^{n}d_i,\qquad s_d=\sqrt{\frac{\sum_i(d_i-\bar d)^2}{n-1}}`
      },
      {
        title: "套用單樣本 t",
        body: String.raw`在虛無假設 \(\mu_d=\mu_{d0}\) 下，差值平均數的標準誤是 \(s_d/\sqrt n\)。`,
        latex: String.raw`t=\frac{\bar d-\mu_{d0}}{s_d/\sqrt n}\sim t_{n-1}`
      }
    ],
    result: String.raw`t=\frac{\bar d-\mu_{d0}}{s_d/\sqrt n}`,
    note: String.raw`配對設計可消除個體間的固定差異，檢定力通常比獨立樣本高。若配對關係被忽略，標準誤會低估。`
  },

  "stat-formula-anova-f": {
    title: "ANOVA F：把總變異拆成組間與組內",
    lead: String.raw`總平方和可分解成組間與組內兩部分；在「各組平均數相等」下，兩個均方都估計同一個誤差變異數。`,
    steps: [
      {
        title: "三層分解",
        body: String.raw`每個觀察值可寫成總平均、組平均與總平均的差、以及觀察值與組平均的差。`,
        latex: String.raw`y_{ij}=\bar y+(\bar y_j-\bar y)+(y_{ij}-\bar y_j)`
      },
      {
        title: "平方和分解",
        body: String.raw`平方後，交叉項因組內離差和為 0 而消失，總平方和等於組間平方和加組內平方和。`,
        latex: String.raw`SST=SSB+SSW`
      },
      {
        title: "自由度",
        body: String.raw`總資料有 \(n\) 個，扣掉總平均用掉 1 個自由度；組間有 \(k\) 組，扣掉總平均用掉 1 個；組內則是 \(n-k\)。`,
        latex: String.raw`df_{T}=n-1,\qquad df_{B}=k-1,\qquad df_{W}=n-k`
      },
      {
        title: "均方與 F 統計量",
        body: String.raw`平方和除以自由度得到均方。若各組平均數相等，組間均方與組內均方都估計 \(\sigma^2\)，比值接近 1；差異越大，F 越大。`,
        latex: String.raw`F=\frac{MSB}{MSW}=\frac{SSB/(k-1)}{SSW/(n-k)}\sim F_{k-1,n-k}`
      }
    ],
    result: String.raw`F=\frac{MSB}{MSW}=\frac{SSB/(k-1)}{SSW/(n-k)}`,
    note: String.raw`ANOVA 顯著只表示「至少有一組平均數不同」，不表示每一對都不同；需再做事後檢定。假設各組獨立、常態且變異數相等。`
  },

  "stat-formula-ols-slope": {
    title: "OLS 斜率與截距：最小化殘差平方和",
    lead: String.raw`對殘差平方和分別對截距與斜率微分，設為 0，得到兩條正規方程式。`,
    steps: [
      {
        title: "殘差平方和",
        body: String.raw`簡單線性迴歸的配適值為 \(b_0+b_1x_i\)，殘差平方和是每個觀察值與配適值差距的平方和。`,
        latex: String.raw`SSE=\sum_{i=1}^{n}\left(y_i-b_0-b_1x_i\right)^2`
      },
      {
        title: "對截距微分",
        body: String.raw`對 \(b_0\) 微分設為 0，得到殘差和為 0，也就是迴歸線通過樣本平均點。`,
        latex: String.raw`\frac{\partial SSE}{\partial b_0}=-2\sum_i(y_i-b_0-b_1x_i)=0\quad\Longrightarrow\quad b_0=\bar y-b_1\bar x`
      },
      {
        title: "對斜率微分",
        body: String.raw`對 \(b_1\) 微分設為 0，得到第二條正規方程式。`,
        latex: String.raw`\frac{\partial SSE}{\partial b_1}=-2\sum_i x_i(y_i-b_0-b_1x_i)=0`
      },
      {
        title: "代入截距並解斜率",
        body: String.raw`把 \(b_0=\bar y-b_1\bar x\) 代入，整理後分子是 \(x\) 與 \(y\) 的樣本共變異數（未除自由度），分母是 \(x\) 的平方離差和。`,
        latex: String.raw`b_1=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2}`
      }
    ],
    result: String.raw`\hat\beta_1=\frac{\sum_i(x_i-\bar x)(y_i-\bar y)}{\sum_i(x_i-\bar x)^2},\qquad \hat\beta_0=\bar y-\hat\beta_1\bar x`,
    note: String.raw`斜率需要 \(x\) 有變異，否則分母為 0。迴歸線一定通過 \((\bar x,\bar y)\)；這是含截距模型的性質。`
  },

  "stat-formula-r-squared": {
    title: "R 平方：解釋變異占總變異的比例",
    lead: String.raw`含截距的 OLS 會讓殘差與配適值正交，因此總平方和可分解成配適值變異與殘差變異。`,
    steps: [
      {
        title: "定義三個平方和",
        body: String.raw`\(SST\) 是 \(y\) 對其平均數的總變異；\(SSE\) 是殘差平方和；\(SSR\) 是配適值對平均數的變異。`,
        latex: String.raw`SST=\sum_i(y_i-\bar y)^2,\qquad SSE=\sum_i(y_i-\hat y_i)^2,\qquad SSR=\sum_i(\hat y_i-\bar y)^2`
      },
      {
        title: "平方和分解",
        body: String.raw`把 \(y_i-\bar y=(\hat y_i-\bar y)+(y_i-\hat y_i)\) 平方後加總；含截距 OLS 的殘差和為 0 且與配適值正交，交叉項消失。`,
        latex: String.raw`SST=SSR+SSE`
      },
      {
        title: "定義 R 平方",
        body: String.raw`\(R^2\) 是配適值解釋的變異占總變異的比例，也可寫成 1 減去未解釋比例。`,
        latex: String.raw`R^2=\frac{SSR}{SST}=\frac{SST-SSE}{SST}=1-\frac{SSE}{SST}`
      },
      {
        title: "簡單迴歸的特例",
        body: String.raw`簡單迴歸中，\(R^2\) 等於 \(x\) 與 \(y\) 相關係數的平方。`,
        latex: String.raw`R^2=r_{xy}^2`
      }
    ],
    result: String.raw`R^2=1-\frac{SSE}{SST}`,
    note: String.raw`\(R^2\) 只衡量線性配適，不代表因果。增加自變數不會讓 \(R^2\) 下降，因此比較不同變數數量的模型應看調整後 \(R^2\)。`
  },

  "stat-formula-residual-se": {
    title: "殘差標準誤：用 n−2 個自由度估計誤差變異數",
    lead: String.raw`簡單迴歸估計了截距與斜率兩個參數，殘差自由度是 \(n-2\)；除以自由度才是誤差變異數的不偏估計。`,
    steps: [
      {
        title: "誤差模型",
        body: String.raw`假設誤差 \(\epsilon_i\) 獨立且變異數同為 \(\sigma^2\)，殘差為 \(e_i=y_i-\hat y_i\)。`,
        latex: String.raw`\epsilon_i\sim(0,\sigma^2),\qquad e_i=y_i-\hat y_i`
      },
      {
        title: "殘差平方和的期望值",
        body: String.raw`估計截距與斜率各用掉一個自由度，所以 \(SSE=\sum e_i^2\) 的期望值是 \((n-2)\sigma^2\)。`,
        latex: String.raw`E(SSE)=(n-2)\sigma^2`
      },
      {
        title: "不偏估計與開根號",
        body: String.raw`把 \(SSE\) 除以 \(n-2\) 得到 \(\sigma^2\) 的不偏估計，再開根號就是殘差標準誤。`,
        latex: String.raw`s_e=\sqrt{\frac{SSE}{n-2}}`
      },
      {
        title: "推廣到多元迴歸",
        body: String.raw`若模型有 \(k\) 個斜率與一個截距，估計了 \(k+1\) 個參數，自由度改為 \(n-k-1\)。`,
        latex: String.raw`s_e=\sqrt{\frac{SSE}{n-k-1}}`
      }
    ],
    result: String.raw`s_e=\sqrt{\frac{SSE}{n-2}}`,
    note: String.raw`殘差標準誤是誤差項標準差的估計，不是斜率標準誤，也不是 \(y\) 的標準差。`
  },

  "stat-formula-beta-hat-se": {
    title: "斜率標準誤：從 Var(b1) 的公式而來",
    lead: String.raw`斜率是 \(y\) 的線性組合；在誤差同質變異下，它的變異數由誤差變異數與 \(x\) 的離散程度決定。`,
    steps: [
      {
        title: "斜率寫成加權和",
        body: String.raw`把 OLS 斜率改寫成 \(y_i\) 的加權和，權重只取決於 \(x\) 的離差。`,
        latex: String.raw`b_1=\sum_{i=1}^{n}w_iy_i,\qquad w_i=\frac{x_i-\bar x}{\sum_j(x_j-\bar x)^2}`
      },
      {
        title: "取變異數",
        body: String.raw`給定 \(x\)，權重是常數；若誤差同質變異且獨立，\(y_i\) 的條件變異數都是 \(\sigma^2\)。`,
        latex: String.raw`\operatorname{Var}(b_1\mid X)=\sum_i w_i^2\operatorname{Var}(y_i\mid x_i)=\sigma^2\sum_i w_i^2`
      },
      {
        title: "化簡權重平方和",
        body: String.raw`權重平方和的分母是 \(x\) 平方離差和的平方，分子平方和就是同一個分母，因此化簡為倒數。`,
        latex: String.raw`\sum_i w_i^2=\frac{\sum_i(x_i-\bar x)^2}{\left[\sum_i(x_i-\bar x)^2\right]^2}=\frac{1}{\sum_i(x_i-\bar x)^2}`
      },
      {
        title: "以殘差標準誤估計",
        body: String.raw`把 \(\sigma^2\) 換成 \(s_e^2\)，再開根號得到斜率標準誤。`,
        latex: String.raw`\mathrm{SE}(\hat\beta_1)=\frac{s_e}{\sqrt{\sum_i(x_i-\bar x)^2}}`
      }
    ],
    result: String.raw`\operatorname{Var}(\hat\beta_1)=\frac{\sigma^2}{\sum_i(x_i-\bar x)^2},\qquad \mathrm{SE}(\hat\beta_1)=\frac{s_e}{\sqrt{\sum_i(x_i-\bar x)^2}}`,
    note: String.raw`\(x\) 的變異越大，斜率估計越精確。若誤差異質變異或自我相關，這個標準誤不成立，應改用穩健標準誤。`
  },

  "stat-formula-beta": {
    title: "Beta：把資產報酬對市場報酬迴歸的斜率",
    lead: String.raw`Beta 是資產與市場的共同變動除以市場自己的變動；在線性迴歸中，它就是斜率。`,
    steps: [
      {
        title: "市場模型迴歸",
        body: String.raw`把資產報酬對市場報酬配適一條迴歸線，\(\alpha\) 是截距、\(\beta\) 是斜率、\(\epsilon\) 是殘差。`,
        latex: String.raw`R_i=\alpha_i+\beta_iR_M+\epsilon_i`
      },
      {
        title: "斜率公式",
        body: String.raw`由 OLS 斜率公式，分子是 \(R_i\) 與 \(R_M\) 的共變異數，分母是市場報酬的變異數。`,
        latex: String.raw`\beta_i=\frac{\operatorname{Cov}(R_i,R_M)}{\operatorname{Var}(R_M)}`
      },
      {
        title: "用迴歸模型檢查",
        body: String.raw`代入 \(R_i=\alpha+\beta R_M+\epsilon\)，若殘差與市場報酬不相關，共變異數只剩 \(\beta\operatorname{Var}(R_M)\)，除以市場變異數就回到 \(\beta\)。`,
        latex: String.raw`\operatorname{Cov}(R_i,R_M)=\beta_i\operatorname{Var}(R_M)+\operatorname{Cov}(\epsilon_i,R_M)=\beta_i\operatorname{Var}(R_M)`
      },
      {
        title: "市場與無風險資產的 Beta",
        body: String.raw`市場對自己的 Beta 是 1；無風險資產與市場沒有共變異數，Beta 是 0。`,
        latex: String.raw`\beta_M=1,\qquad \beta_f=0`
      }
    ],
    result: String.raw`\beta_i=\frac{\operatorname{Cov}(R_i,R_M)}{\operatorname{Var}(R_M)}`,
    note: String.raw`Beta 只衡量系統風險，不含可分散的個別風險。以歷史資料估計時，市場代理與樣本期間都會影響 Beta。`
  },

  "stat-formula-capm": {
    title: "CAPM：從市場組合的切點條件推導期望報酬",
    lead: String.raw`若市場組合是效率組合，對任一資產增加一點權重都不能提高 Sharpe ratio；在最佳點對權重微分為 0，就會得到 CAPM。`,
    steps: [
      {
        title: "加入一點資產 i 的組合",
        body: String.raw`考慮一個組合，權重 \(w\) 放在資產 \(i\)，其餘 \(1-w\) 放在市場組合。組合期望報酬與變異數都是 \(w\) 的函數。`,
        latex: String.raw`E(R_p)=wE(R_i)+(1-w)E(R_M)`
      },
      {
        title: "市場組合的變異數斜率",
        body: String.raw`對組合變異數微分，在 \(w=0\) 時，變異數對權重的斜率取決於資產與市場的共變異數減去市場變異數。`,
        latex: String.raw`\left.\frac{d\sigma_p^2}{dw}\right|_{w=0}=2\left[\operatorname{Cov}(R_i,R_M)-\sigma_M^2\right]`
      },
      {
        title: "Sharpe ratio 的最佳條件",
        body: String.raw`市場組合已是最佳，所以 Sharpe ratio 對 \(w\) 的微分在 \(w=0\) 為 0；整理後得到期望超額報酬與共變異數的關係。`,
        latex: String.raw`E(R_i)-E(R_M)=\left[E(R_M)-R_f\right]\left(\frac{\operatorname{Cov}(R_i,R_M)}{\sigma_M^2}-1\right)`
      },
      {
        title: "整理成 SML",
        body: String.raw`把 \(\operatorname{Cov}(R_i,R_M)/\sigma_M^2\) 寫成 \(\beta_i\)，移項後得到 CAPM 的證券市場線。`,
        latex: String.raw`E(R_i)=R_f+\beta_i\left[E(R_M)-R_f\right]`
      }
    ],
    result: String.raw`E(R_i)=R_f+\beta_i\left[E(R_M)-R_f\right]`,
    note: String.raw`CAPM 需要市場組合效率、同質預期、無摩擦等假設。實證上市場代理與 Beta 估計都有誤差，因此 CAPM 是基準模型，不是保證報酬。`
  },

  "stat-formula-ols-matrix": {
    title: "OLS 矩陣解：多元迴歸的正規方程式",
    lead: String.raw`把殘差平方和寫成矩陣二次式，對係數向量微分並設為 0，就得到正規方程式。`,
    steps: [
      {
        title: "矩陣模型與殘差",
        body: String.raw`多元迴歸寫成 \(\mathbf{y}=\mathbf{X}\boldsymbol{\beta}+\boldsymbol{\epsilon}\)，殘差向量是 \(\mathbf{y}-\mathbf{X}\boldsymbol{\beta}\)。`,
        latex: String.raw`\mathbf{y}=\mathbf{X}\boldsymbol{\beta}+\boldsymbol{\epsilon}`
      },
      {
        title: "殘差平方和",
        body: String.raw`殘差平方和是殘差向量與自己的內積，展開成三個矩陣項。`,
        latex: String.raw`SSE=(\mathbf{y}-\mathbf{X}\boldsymbol{\beta})^{T}(\mathbf{y}-\mathbf{X}\boldsymbol{\beta})=\mathbf{y}^{T}\mathbf{y}-2\boldsymbol{\beta}^{T}\mathbf{X}^{T}\mathbf{y}+\boldsymbol{\beta}^{T}\mathbf{X}^{T}\mathbf{X}\boldsymbol{\beta}`
      },
      {
        title: "對係數微分",
        body: String.raw`對 \(\boldsymbol{\beta}\) 微分，二次項的導數是 \(2\mathbf{X}^{T}\mathbf{X}\boldsymbol{\beta}\)，一次項是 \(-2\mathbf{X}^{T}\mathbf{y}\)。`,
        latex: String.raw`\frac{\partial SSE}{\partial\boldsymbol{\beta}}=-2\mathbf{X}^{T}\mathbf{y}+2\mathbf{X}^{T}\mathbf{X}\boldsymbol{\beta}=0`
      },
      {
        title: "解正規方程式",
        body: String.raw`若 \(\mathbf{X}^{T}\mathbf{X}\) 可逆，左乘反矩陣即得 OLS 解。`,
        latex: String.raw`\mathbf{X}^{T}\mathbf{X}\hat{\boldsymbol{\beta}}=\mathbf{X}^{T}\mathbf{y}\quad\Longrightarrow\quad\hat{\boldsymbol{\beta}}=(\mathbf{X}^{T}\mathbf{X})^{-1}\mathbf{X}^{T}\mathbf{y}`
      }
    ],
    result: String.raw`\hat{\boldsymbol{\beta}}=(\mathbf{X}^{T}\mathbf{X})^{-1}\mathbf{X}^{T}\mathbf{y}`,
    note: String.raw`\(\mathbf{X}\) 必須滿秩，否則 \(\mathbf{X}^{T}\mathbf{X}\) 不可逆，這就是完全共線性。實務上常用 QR 或 SVD 避免直接求逆的數值不穩定。`
  },

  "stat-formula-adjusted-r-squared": {
    title: "調整後 R 平方：對增加自變數課懲罰",
    lead: String.raw`\(R^2\) 會隨自變數增加而不減；調整後版本把誤差變異數與 \(y\) 變異數都用自由度修正，避免高估解釋力。`,
    steps: [
      {
        title: "R 平方與平方和",
        body: String.raw`\(R^2=1-SSE/SST\)，其中 \(SSE\) 是模型未解釋的平方和。`,
        latex: String.raw`R^2=1-\frac{SSE}{SST}`
      },
      {
        title: "以自由度估計變異數",
        body: String.raw`誤差變異數的不偏估計是 \(s_e^2=SSE/(n-k-1)\)；\(y\) 的樣本變異數是 \(s_y^2=SST/(n-1)\)。`,
        latex: String.raw`s_e^2=\frac{SSE}{n-k-1},\qquad s_y^2=\frac{SST}{n-1}`
      },
      {
        title: "用變異數比例定義調整後 R 平方",
        body: String.raw`把 \(R^2\) 中的平方和換成不偏變異數，得到調整後 \(R^2\)。`,
        latex: String.raw`\bar R^2=1-\frac{s_e^2}{s_y^2}=1-\frac{SSE/(n-k-1)}{SST/(n-1)}`
      },
      {
        title: "改寫成 R 平方的形式",
        body: String.raw`把 \(SSE/SST=1-R^2\) 代入，整理成常見公式。`,
        latex: String.raw`\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}`
      }
    ],
    result: String.raw`\bar R^2=1-(1-R^2)\frac{n-1}{n-k-1}`,
    note: String.raw`調整後 \(R^2\) 可能為負。它適合比較同一樣本、同一應變數、不同自變數數量的模型，但不保證樣本外預測力。`
  },

  "stat-formula-overall-f": {
    title: "整體 F 與巢狀 F：比較模型解釋力",
    lead: String.raw`整體 F 檢定所有斜率是否同時為 0；巢狀 F 則比較兩個模型多出來的變數是否顯著改善配適。`,
    steps: [
      {
        title: "整體檢定的假設",
        body: String.raw`整體 F 的虛無假設是所有斜率都為 0，模型只剩截距。`,
        latex: String.raw`H_0:\beta_1=\beta_2=\cdots=\beta_k=0`
      },
      {
        title: "整體 F 統計量",
        body: String.raw`把解釋變異除以斜率個數 \(k\)，把未解釋變異除以殘差自由度 \(n-k-1\)，兩者相比。`,
        latex: String.raw`F=\frac{(SST-SSE)/k}{SSE/(n-k-1)}=\frac{R^2/k}{(1-R^2)/(n-k-1)}`
      },
      {
        title: "巢狀模型的比較",
        body: String.raw`受限模型有 \(k_R\) 個斜率、完整模型有 \(k_U\) 個斜率（兩者都含一個截距）；在虛無假設下，新增變數沒有貢獻，所以兩個殘差平方和應該接近。`,
        latex: String.raw`F=\frac{(SSE_R-SSE_U)/(k_U-k_R)}{SSE_U/(n-k_U-1)}`
      },
      {
        title: "整體 F 是特例",
        body: String.raw`把受限模型設為只有截距，則 \(SSE_R=SST\)、\(k_R=0\)、\(k_U=k\)，巢狀 F 就變成整體 F。`,
        latex: String.raw`SSE_R=SST,\qquad k_R=0,\qquad k_U=k`
      }
    ],
    result: String.raw`F_{\mathrm{overall}}=\frac{(SST-SSE)/k}{SSE/(n-k-1)},\qquad F_{\mathrm{nested}}=\frac{(SSE_R-SSE_U)/(k_U-k_R)}{SSE_U/(n-k_U-1)}`,
    note: String.raw`F 檢定使用右尾。整體 F 顯著不代表每個係數都顯著；巢狀 F 要求兩個模型是巢狀關係，且使用同一樣本與同一應變數。`
  },

  "stat-formula-vif": {
    title: "變異數膨脹因子：共線性如何放大標準誤",
    lead: String.raw`把一個自變數對其他自變數迴歸，得到 \(R_j^2\)；無法被其他變數解釋的部分越少，係數變異數越大。`,
    steps: [
      {
        title: "輔助迴歸",
        body: String.raw`對第 \(j\) 個自變數 \(X_j\) 跑一條對其他自變數的迴歸，得到 \(R_j^2\)。`,
        latex: String.raw`X_j=\gamma_0+\sum_{l\ne j}\gamma_lX_l+u_j`
      },
      {
        title: "共線性下的係數變異數",
        body: String.raw`在古典假設下，\(\hat\beta_j\) 的變異數分母有一個 \((1-R_j^2)\) 因子；\(R_j^2\) 越接近 1，分母越小。`,
        latex: String.raw`\operatorname{Var}(\hat\beta_j)=\frac{\sigma^2}{\sum_i(x_{ij}-\bar x_j)^2(1-R_j^2)}`
      },
      {
        title: "與無共線性情況比較",
        body: String.raw`若 \(X_j\) 與其他自變數完全不相關，\(R_j^2=0\)，變異數是基準值；一般情況是基準值乘上 \(1/(1-R_j^2)\)。`,
        latex: String.raw`\frac{\operatorname{Var}(\hat\beta_j)}{\sigma^2/\sum_i(x_{ij}-\bar x_j)^2}=\frac{1}{1-R_j^2}`
      },
      {
        title: "標準誤的膨脹",
        body: String.raw`變異數膨脹因子定義為 \(1/(1-R_j^2)\)，標準誤則膨脹它的平方根。`,
        latex: String.raw`VIF_j=\frac{1}{1-R_j^2},\qquad \mathrm{SE}(\hat\beta_j)\propto\sqrt{VIF_j}`
      }
    ],
    result: String.raw`VIF_j=\frac{1}{1-R_j^2}`,
    note: String.raw`\(VIF=1\) 表示沒有線性共線性；常見門檻是 10，但仍要看模型目的。高 VIF 不代表一定要刪除理論上重要的變數。`
  },

  "stat-formula-aic-bic": {
    title: "AIC 與 BIC：常態誤差下的情報準則",
    lead: String.raw`用對數概似衡量配適，再加模型複雜度懲罰；常態誤差代入後，就得到以 \(SSE\) 表示的 AIC 與 BIC。`,
    steps: [
      {
        title: "常態對數概似",
        body: String.raw`在誤差常態、變異數 \(\sigma^2\) 的模型下，對數概似由殘差平方和與 \(\sigma^2\) 決定。`,
        latex: String.raw`\ell=-\frac{n}{2}\ln(2\pi\sigma^2)-\frac{SSE}{2\sigma^2}`
      },
      {
        title: "代入最大概似估計",
        body: String.raw`對 \(\sigma^2\) 最大化得到 \(\hat\sigma^2=SSE/n\)，代回對數概似。`,
        latex: String.raw`\ell=-\frac{n}{2}\ln(2\pi)-\frac{n}{2}\ln\left(\frac{SSE}{n}\right)-\frac{n}{2}`
      },
      {
        title: "加上複雜度懲罰",
        body: String.raw`AIC 的懲罰是 \(2k\)，BIC 的懲罰是 \(k\ln n\)；\(k\) 是模型參數個數。忽略對所有模型都相同的常數，就得到常見的比較式。`,
        latex: String.raw`AIC=n\ln\left(\frac{SSE}{n}\right)+2k,\qquad BIC=n\ln\left(\frac{SSE}{n}\right)+k\ln n`
      },
      {
        title: "如何比較",
        body: String.raw`兩個指標都是數值越小越好；差值是相對證據，不是絕對機率。`,
        latex: String.raw`\Delta AIC=AIC_{\mathrm{model}}-AIC_{\mathrm{min}}`
      }
    ],
    result: String.raw`AIC=n\ln\left(\frac{SSE}{n}\right)+2k,\qquad BIC=n\ln\left(\frac{SSE}{n}\right)+k\ln n`,
    note: String.raw`AIC 與 BIC 必須用同一樣本、同一應變數比較。BIC 的懲罰比 AIC 重，較偏向簡約模型；兩者都不是正式的假設檢定。`
  },

  "stat-formula-random-walk": {
    title: "隨機漫步：衝擊永久累積，變異數隨時間放大",
    lead: String.raw`隨機漫步是把過去所有獨立衝擊加總；衝擊不會消失，所以變異數隨時間直線增加。`,
    steps: [
      {
        title: "反覆代入",
        body: String.raw`從 \(Y_t=Y_{t-1}+\epsilon_t\) 開始，逐期展開到初始值 \(Y_0\)。`,
        latex: String.raw`Y_t=Y_0+\epsilon_1+\epsilon_2+\cdots+\epsilon_t`
      },
      {
        title: "取期望值",
        body: String.raw`若每個衝擊平均為 0，則 \(Y_t\) 的期望值等於初始值。`,
        latex: String.raw`E(Y_t)=Y_0`
      },
      {
        title: "取變異數",
        body: String.raw`衝擊獨立且變異數同為 \(\sigma^2\)，變異數可以直接相加。`,
        latex: String.raw`\operatorname{Var}(Y_t)=\sum_{s=1}^{t}\operatorname{Var}(\epsilon_s)=t\sigma^2`
      },
      {
        title: "標準差與預測",
        body: String.raw`標準差隨 \(\sqrt t\) 增加；預測區間也隨預測期間變寬，這是隨機漫步的典型特徵。`,
        latex: String.raw`\mathrm{SD}(Y_t)=\sigma\sqrt t`
      }
    ],
    result: String.raw`Y_t=Y_{t-1}+\epsilon_t,\qquad \operatorname{Var}(Y_t)=t\sigma^2`,
    note: String.raw`隨機漫步具有單根，不是平穩序列；對水準值做迴歸容易出現假迴歸。通常先差分再建模。`
  },

  "stat-formula-garch": {
    title: "GARCH(1,1)：波動度叢聚與長期平均變異數",
    lead: String.raw`GARCH 讓今天的變異數同時受昨日衝擊與昨日變異數影響；當 \(\alpha+\beta<1\) 時，它會向長期平均收斂。`,
    steps: [
      {
        title: "GARCH 方程式",
        body: String.raw`\(\epsilon_{t-1}\) 是昨日衝擊，\(\sigma_{t-1}^2\) 是昨日變異數；\(\omega\) 是常數項。`,
        latex: String.raw`\sigma_t^2=\omega+\alpha\epsilon_{t-1}^2+\beta\sigma_{t-1}^2`
      },
      {
        title: "取無條件期望值",
        body: String.raw`在平穩假設下，\(E(\epsilon_{t-1}^2)=E(\sigma_{t-1}^2)=\sigma^2\)，而且 \(E(\sigma_t^2)=\sigma^2\)。`,
        latex: String.raw`\sigma^2=\omega+\alpha\sigma^2+\beta\sigma^2`
      },
      {
        title: "解出長期平均",
        body: String.raw`把含 \(\sigma^2\) 的項移到左邊，解出長期平均變異數。`,
        latex: String.raw`\sigma^2(1-\alpha-\beta)=\omega\quad\Longrightarrow\quad\sigma^2=\frac{\omega}{1-\alpha-\beta}`
      },
      {
        title: "平穩條件",
        body: String.raw`需要 \(\alpha+\beta<1\) 才能得到正的有限長期變異數；\(\alpha+\beta\) 越接近 1，波動度持續性越強。`,
        latex: String.raw`\alpha\ge0,\qquad \beta\ge0,\qquad \alpha+\beta<1`
      }
    ],
    result: String.raw`\sigma_t^2=\omega+\alpha\epsilon_{t-1}^2+\beta\sigma_{t-1}^2,\qquad \sigma^2=\frac{\omega}{1-\alpha-\beta}`,
    note: String.raw`\(\alpha\) 衡量衝擊對波動度的立即影響，\(\beta\) 衡量波動度的持續性。若 \(\alpha+\beta\ge1\)，長期平均不存在。`
  },

  "stat-formula-var-normal": {
    title: "常態 VaR：從報酬分位數轉成損失金額",
    lead: String.raw`先把損失門檻標準化，查出對應的常態分位數，再乘上投資金額與波動度。`,
    steps: [
      {
        title: "設定報酬與損失",
        body: String.raw`令報酬 \(R\sim N(\mu,\sigma^2)\)，損失定義為 \(L=-V_0R\)；\(V_0\) 是投資金額。`,
        latex: String.raw`R\sim N(\mu,\sigma^2),\qquad L=-V_0R`
      },
      {
        title: "損失超過 VaR 的機率",
        body: String.raw`信賴水準 \(\alpha\) 對應尾端機率 \(1-\alpha\)。VaR 是損失分配的 \(\alpha\) 分位數，因此損失超過它的機率是 \(1-\alpha\)；改寫成報酬的左尾。`,
        latex: String.raw`P(L>VaR_\alpha)=1-\alpha\quad\Longleftrightarrow\quad P\left(R<-\frac{VaR_\alpha}{V_0}\right)=1-\alpha`
      },
      {
        title: "標準化",
        body: String.raw`把報酬門檻標準化；令 \(Z_\alpha\) 為標準常態的 \(\alpha\) 分位數（例如 \(\alpha=95\%\) 時 \(Z_\alpha\approx1.645\)），左尾對應負的 \(Z_\alpha\)。`,
        latex: String.raw`\frac{-VaR_\alpha/V_0-\mu}{\sigma}=-Z_\alpha`
      },
      {
        title: "解出 VaR",
        body: String.raw`兩邊乘開並移項，得到以金額表示的 VaR。`,
        latex: String.raw`VaR_\alpha=V_0\left(Z_\alpha\sigma-\mu\right)`
      }
    ],
    result: String.raw`VaR_\alpha=V_0\left(Z_\alpha\sigma-\mu\right)`,
    note: String.raw`\(\alpha\) 是信賴水準（例如 95%），尾端機率是 \(1-\alpha\)。若平均報酬很小，常近似為 \(V_0Z_\alpha\sigma\)。常態假設會低估厚尾風險；VaR 也不是最大可能損失。`
  },

  "stat-formula-es-integral": {
    title: "Expected Shortfall：尾端損失的條件平均",
    lead: String.raw`ES 是超過 VaR 的平均損失；對連續分配，把尾端每個分位數的 VaR 平均起來就是 ES。`,
    steps: [
      {
        title: "ES 的定義",
        body: String.raw`在信賴水準 \(\alpha\) 下，VaR 是損失分配的 \(\alpha\) 分位數，尾端機率為 \(1-\alpha\)；ES 是損失超過 VaR 時的條件期望損失。`,
        latex: String.raw`ES_\alpha=E\left[L\mid L>VaR_\alpha\right],\qquad P(L>VaR_\alpha)=1-\alpha`
      },
      {
        title: "尾端條件密度",
        body: String.raw`把原始密度除以尾端機率 \(1-\alpha\)，得到條件密度。`,
        latex: String.raw`f_{L\mid L>VaR_\alpha}(x)=\frac{f_L(x)}{1-\alpha},\qquad x>VaR_\alpha`
      },
      {
        title: "寫成積分",
        body: String.raw`條件期望值是 \(x\) 乘上條件密度的積分。`,
        latex: String.raw`ES_\alpha=\frac{1}{1-\alpha}\int_{VaR_\alpha}^{\infty}x f_L(x)\,dx`
      },
      {
        title: "變數變換成分位數",
        body: String.raw`令 \(u=F_L(x)\)，則 \(du=f_L(x)dx\)，而 \(x=VaR_u\)；積分下限從 \(\alpha\) 到 1。`,
        latex: String.raw`ES_\alpha=\frac{1}{1-\alpha}\int_{\alpha}^{1}VaR_u\,du`
      }
    ],
    result: String.raw`ES_\alpha=E\left[L\mid L>VaR_\alpha\right]=\frac{1}{1-\alpha}\int_{\alpha}^{1}VaR_u\,du`,
    note: String.raw`ES 使用整個尾端，比 VaR 更能反映尾端厚薄，也具有次可加性。\(\alpha\) 是信賴水準，尾端機率是 \(1-\alpha\)。`
  },

  "stat-formula-sqrt-time": {
    title: "時間平方根法則：獨立同分布報酬的變異數相加",
    lead: String.raw`\(t\) 期報酬是 \(t\) 個獨立單期報酬之和；變異數相加，標準差因此只放大 \(\sqrt t\) 倍。`,
    steps: [
      {
        title: "多期報酬相加",
        body: String.raw`在期間報酬可加總的設定下，\(t\) 期累積報酬是每期報酬的和。`,
        latex: String.raw`r_t=r_1+r_2+\cdots+r_t`
      },
      {
        title: "變異數相加",
        body: String.raw`若每期報酬獨立且變異數同為 \(\sigma_1^2\)，累積報酬的變異數是 \(t\) 倍。`,
        latex: String.raw`\operatorname{Var}(r_t)=t\sigma_1^2`
      },
      {
        title: "標準差開根號",
        body: String.raw`標準差是變異數的平方根，所以 \(t\) 期波動度是單期波動度乘上 \(\sqrt t\)。`,
        latex: String.raw`\sigma_t=\sigma_1\sqrt t`
      },
      {
        title: "VaR 的縮放",
        body: String.raw`在常態、平均數為 0 的假設下，VaR 與標準差同比例，因此也乘上 \(\sqrt t\)。`,
        latex: String.raw`VaR_t=VaR_1\sqrt t`
      }
    ],
    result: String.raw`\sigma_t=\sigma_1\sqrt t,\qquad VaR_t=VaR_1\sqrt t`,
    note: String.raw`平方根法則需要報酬獨立同分布、波動度穩定。若有自我相關、波動度叢聚或厚尾，直接乘 \(\sqrt t\) 會失真。`
  },

  "stat-formula-jensen-alpha": {
    title: "Jensen Alpha：CAPM 基準下的平均超額報酬",
    lead: String.raw`把組合超額報酬對市場超額報酬迴歸，截距就是扣除系統風險後的平均超額報酬。`,
    steps: [
      {
        title: "CAPM 基準報酬",
        body: String.raw`CAPM 說組合的必要報酬是無風險利率加上 Beta 乘上市場風險溢酬。`,
        latex: String.raw`E(R_p)=R_f+\beta_p\left[E(R_M)-R_f\right]`
      },
      {
        title: "加入 Alpha 的迴歸",
        body: String.raw`實際超額報酬可寫成 Alpha、市場超額報酬與殘差；若模型正確，殘差平均為 0。`,
        latex: String.raw`R_p-R_f=\alpha_p+\beta_p(R_M-R_f)+\epsilon_p`
      },
      {
        title: "取期望值",
        body: String.raw`兩邊取期望值，殘差項消失，得到實際平均超額報酬與 Alpha 的關係。`,
        latex: String.raw`E(R_p)-R_f=\alpha_p+\beta_p\left[E(R_M)-R_f\right]`
      },
      {
        title: "解出 Alpha",
        body: String.raw`把 CAPM 基準移到左邊，即得 Jensen Alpha。`,
        latex: String.raw`\alpha_p=E(R_p)-\left[R_f+\beta_p(E(R_M)-R_f)\right]`
      }
    ],
    result: String.raw`\alpha_p=E(R_p)-\left[R_f+\beta_p(E(R_M)-R_f)\right]`,
    note: String.raw`Alpha 為正表示扣除系統風險後仍有超額報酬，但要看統計顯著性與基準模型是否合適。Alpha 不是保證報酬，也不代表無風險套利。`
  }
});

window.FORMULA_DERIVATION_ALIASES = window.FORMULA_DERIVATION_ALIASES || {};

Object.assign(window.FORMULA_DERIVATION_ALIASES, {
  "stat-formula-sample-covariance": "stat-formula-sample-variance",
  "stat-formula-sample-standard-deviation": "stat-formula-sample-variance",
  "stat-formula-cagr": "stat-formula-geometric-mean",
  "stat-formula-portfolio-variance": "stat-formula-two-asset-portfolio-variance",
  "stat-formula-z-test": "stat-formula-t-statistic",
  "stat-formula-confidence-interval-mean-t": "stat-formula-confidence-interval-mean",
  "stat-formula-ols-intercept": "stat-formula-ols-slope",
  "stat-formula-nested-f": "stat-formula-overall-f",
  "stat-formula-expected-shortfall": "stat-formula-es-integral"
});
