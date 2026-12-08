/* 總體經濟學 — 公式專區的推導內容
   以公式 id 為鍵，對應 content-macro-formulas.js 的條目。
   每筆包含 title、lead、steps（title/body/latex）、result 與 note；
   只有需要推導的公式才收錄，定義式不強行補推導。 */

window.FORMULA_DERIVATIONS = window.FORMULA_DERIVATIONS || {};

Object.assign(window.FORMULA_DERIVATIONS, {
  "macro-01.gini": {
    title: "吉尼係數：洛侖士曲線面積與梯形近似",
    lead: String.raw`吉尼係數把「所得分配離完全均等有多遠」轉成 0 到 1 的面積比例。`,
    steps: [
      {
        title: "定義三個面積",
        body: String.raw`完全均等線是 \(L(p)=p\)，洛侖士曲線 \(L(p)\) 位在它下方。令 \(A\) 為兩線之間的面積、\(B\) 為洛侖士曲線下方的面積。`,
        latex: String.raw`A+B=\frac{1}{2},\qquad B=\int_0^1L(p)\,dp`
      },
      {
        title: "用積分表示 A",
        body: String.raw`完全均等線下方的三角形面積是 \(1/2\)，所以 \(A=1/2-B\)。`,
        latex: String.raw`A=\frac{1}{2}-\int_0^1L(p)\,dp`
      },
      {
        title: "代回吉尼係數",
        body: String.raw`吉尼係數定義為 \(G=A/(A+B)\)，而 \(A+B=1/2\)，所以分母可以直接消掉。`,
        latex: String.raw`G=\frac{A}{A+B}=\frac{\frac{1}{2}-\int_0^1L(p)\,dp}{\frac{1}{2}}=1-2\int_0^1L(p)\,dp`
      },
      {
        title: "梯形法近似",
        body: String.raw`把 \(p\) 軸切成 \(n\) 段，每段用梯形面積近似積分；乘上 2 之後，正好是相鄰兩點 \(L\) 值之和乘上段寬。`,
        latex: String.raw`\int_0^1L(p)\,dp\approx\frac{1}{2}\sum_{i=1}^{n}(x_i-x_{i-1})(L_i+L_{i-1})`
      }
    ],
    result: String.raw`G\approx1-\sum_{i=1}^{n}(x_i-x_{i-1})(L_i+L_{i-1})`,
    note: String.raw`\(G=0\) 表示完全均等，\(G=1\) 表示全部所得集中在一個人身上。考試若給分組資料，通常就是用梯形法近似。`
  },

  "macro-02.quantity": {
    title: "貨幣數量說：交易方程式與現金餘額說",
    lead: String.raw`從交易方程式與 Cambridge 現金餘額需求，推導出流通速度 \(V\) 與持有比例 \(k\) 互為倒數。`,
    steps: [
      {
        title: "交易方程式",
        body: String.raw`\(M\) 為貨幣量、\(V\) 為流通速度、\(P\) 為物價、\(Y\) 為實質產出。`,
        latex: String.raw`MV=PY`
      },
      {
        title: "現金餘額需求",
        body: String.raw`Cambridge 現金餘額說假設人們持有名目所得的一個固定比例 \(k\)。`,
        latex: String.raw`M^d=kPY`
      },
      {
        title: "貨幣市場均衡",
        body: String.raw`令 \(M=M^d\)，得到 \(M=kPY\)。把它代入交易方程式，就能比較 \(k\) 與 \(V\)。`,
        latex: String.raw`kPY\cdot V=PY\quad\Longrightarrow\quad kV=1\quad\Longrightarrow\quad k=\frac{1}{V}`
      },
      {
        title: "解出物價",
        body: String.raw`若短期 \(V\) 與 \(Y\) 固定，物價就與貨幣供給同比例變動。`,
        latex: String.raw`P=\frac{MV}{Y}`
      }
    ],
    result: String.raw`MV=PY,\qquad k=\frac{1}{V},\qquad P=\frac{MV}{Y}`,
    note: String.raw`\(V\) 與 \(k\) 互為倒數。貨幣數量說的核心不是恆等式本身，而是「\(V\)、\(Y\) 在短期相對穩定」這個假設。`
  },

  "macro-03.equilibrium": {
    title: "均衡所得：把總支出寫成 Y 的函數",
    lead: String.raw`依序把消費、稅、進口寫成所得 \(Y\) 的函數，再解 \(Y=AE\)。`,
    steps: [
      {
        title: "消費與稅",
        body: String.raw`定額稅 \(T_a\)、稅率 \(t\)、移轉支付 \(TR_a\)，可支配所得為 \(Y-T_a-tY+TR_a\)。`,
        latex: String.raw`C=C_a+c(Y-T_a-tY+TR_a)=C_a-cT_a+cTR_a+c(1-t)Y`
      },
      {
        title: "總支出",
        body: String.raw`投資、政府支出與自發性淨出口合併為 \(A_a\)；進口邊際傾向 \(m\) 讓總支出多一個 \(-mY\)。`,
        latex: String.raw`AE=A_a+[c(1-t)-m]Y`
      },
      {
        title: "均衡條件",
        body: String.raw`商品市場均衡要求產出等於總支出 \(Y=AE\)。`,
        latex: String.raw`Y=A_a+[c(1-t)-m]Y\quad\Longrightarrow\quad Y[1-c(1-t)+m]=A_a`
      },
      {
        title: "解出均衡所得",
        latex: String.raw`Y^*=\frac{A_a}{1-c(1-t)+m}`
      }
    ],
    result: String.raw`Y^*=\frac{A_a}{1-c(1-t)+m}`,
    note: String.raw`分母是「漏出」的總和：儲蓄漏出 \(1-c\)、稅收漏出 \(ct\)、進口漏出 \(m\)。漏出越多，乘數越小。`
  },

  "macro-03.tax": {
    title: "定額稅與累進稅：租稅函數如何改變均衡所得",
    lead: String.raw`把租稅寫成所得的函數，代回可支配所得與總支出，就能看出定額稅與累進稅的差別。`,
    steps: [
      {
        title: "定額稅",
        body: String.raw`定額稅 \(T=T_a\)，可支配所得 \(Y_d=Y-T_a\)。`,
        latex: String.raw`Y=C_a+c(Y-T_a)+I_a+G_a`
      },
      {
        title: "解出定額稅均衡",
        body: String.raw`把含 \(Y\) 的項移到左邊。`,
        latex: String.raw`Y(1-c)=C_a-cT_a+I_a+G_a=A_a\quad\Longrightarrow\quad Y=\frac{A_a}{1-c}`
      },
      {
        title: "累進稅",
        body: String.raw`累進稅 \(T=T_a+tY\)，可支配所得 \(Y_d=(1-t)Y-T_a\)。`,
        latex: String.raw`Y=C_a+c[(1-t)Y-T_a]+I_a+G_a`
      },
      {
        title: "解出累進稅均衡",
        body: String.raw`整理後 \(Y[1-c(1-t)]=A_a\)。`,
        latex: String.raw`Y=\frac{A_a}{1-c(1-t)}`
      },
      {
        title: "比較乘數",
        body: String.raw`累進稅使分母多出 \(ct\)，乘數變小，所得波動較平穩。`,
        latex: String.raw`\frac{1}{1-c(1-t)}<\frac{1}{1-c}\quad(t>0)`
      }
    ],
    result: String.raw`\text{定額稅：}Y=\frac{A_a}{1-c},\qquad \text{累進稅：}Y=\frac{A_a}{1-c(1-t)}`,
    note: String.raw`\(A_a=C_a-cT_a+I_a+G_a\)。累進稅是自動穩定器：景氣好時稅收增加、乘數變小，景氣差時稅收減少、緩和所得下降。`
  },

  "macro-03.multipliers": {
    title: "政府支出、定額稅與移轉支付乘數",
    lead: String.raw`乘數就是均衡所得對政策工具的一階偏導數。`,
    steps: [
      {
        title: "先寫出均衡所得",
        body: String.raw`令 \(D=1-c(1-t)+m\)，則 \(Y^*=A_a/D\)。`,
        latex: String.raw`Y^*=\frac{A_a}{D},\qquad D=1-c(1-t)+m`
      },
      {
        title: "政府支出乘數",
        body: String.raw`\(A_a\) 中有一項 \(G_a\)，對 \(G_a\) 微分只留下 \(1/D\)。`,
        latex: String.raw`k_G=\frac{\partial Y^*}{\partial G_a}=\frac{1}{D}`
      },
      {
        title: "定額稅乘數",
        body: String.raw`\(A_a\) 中有一項 \(-cT_a\)，所以對 \(T_a\) 微分會多一個 \(-c\)。`,
        latex: String.raw`k_{T_a}=\frac{\partial Y^*}{\partial T_a}=-\frac{c}{D}=-c\,k_G`
      },
      {
        title: "移轉支付乘數",
        body: String.raw`\(A_a\) 中有一項 \(+cTR_a\)，方向與定額稅相反。`,
        latex: String.raw`k_{TR_a}=\frac{\partial Y^*}{\partial TR_a}=\frac{c}{D}=c\,k_G`
      }
    ],
    result: String.raw`k_G=\frac{1}{1-c(1-t)+m},\qquad k_{T_a}=-c\,k_G,\qquad k_{TR_a}=c\,k_G`,
    note: String.raw`減稅與移轉支付的效果都是政府支出的 \(c\) 倍；開放經濟的進口邊際傾向 \(m\) 會讓所有乘數變小。`
  },

  "macro-03.ricardo": {
    title: "李嘉圖等價：合併家計與政府的跨期預算",
    lead: String.raw`把家計與政府的跨期預算限制合併，觀察租稅時點是否影響消費。`,
    steps: [
      {
        title: "家計跨期預算",
        body: String.raw`兩期消費的現值不能超過兩期可支配所得的現值。`,
        latex: String.raw`C_1+\frac{C_2}{1+r}=Y_1-T_1+\frac{Y_2-T_2}{1+r}`
      },
      {
        title: "政府跨期預算",
        body: String.raw`政府支出與租稅的現值必須相等。`,
        latex: String.raw`G_1+\frac{G_2}{1+r}=T_1+\frac{T_2}{1+r}`
      },
      {
        title: "消去租稅",
        body: String.raw`把政府預算中的 \(T_1+T_2/(1+r)\) 代回家計預算，租稅項就完全消失。`,
        latex: String.raw`C_1+\frac{C_2}{1+r}=Y_1-G_1+\frac{Y_2-G_2}{1+r}`
      }
    ],
    result: String.raw`G_1+\frac{G_2}{1+r}=T_1+\frac{T_2}{1+r}`,
    note: String.raw`李嘉圖等價需要借貸無摩擦、無扭曲稅、跨代利他等條件。現實中借貸限制與稅制扭曲會讓它不成立。`
  },

  "macro-03.paradox": {
    title: "節儉的矛盾：儲蓄與投資同時決定所得",
    lead: String.raw`把儲蓄與投資都寫成所得 \(Y\) 的函數，解出均衡儲蓄。`,
    steps: [
      {
        title: "儲蓄與投資函數",
        body: String.raw`\(S_a=-C_a\) 為自發性儲蓄；投資除了自發性部分，還會隨所得增加。`,
        latex: String.raw`S=S_a+(1-c)Y,\qquad I=I_a+eY`
      },
      {
        title: "均衡條件",
        body: String.raw`產品市場均衡要求儲蓄等於投資。`,
        latex: String.raw`S_a+(1-c)Y=I_a+eY`
      },
      {
        title: "解出均衡所得",
        latex: String.raw`Y^*=\frac{I_a-S_a}{1-c-e}`
      },
      {
        title: "代回求均衡儲蓄",
        latex: String.raw`S^*=S_a+(1-c)Y^*=\frac{(1-c)I_a-eS_a}{1-c-e}`
      }
    ],
    result: String.raw`Y^*=\frac{I_a-S_a}{1-c-e},\qquad S^*=\frac{(1-c)I_a-eS_a}{1-c-e}`,
    note: String.raw`需要 \(e<1-c\) 才有穩定均衡。自發性儲蓄增加（\(S_a\) 上升）會使均衡所得下降，這就是節儉的矛盾。`
  },

  "macro-03.excess-saving": {
    title: "超額儲蓄：從國民所得恆等式推導",
    lead: String.raw`超額儲蓄是國民儲蓄減去投資，也就是開放經濟下的經常帳順差。`,
    steps: [
      {
        title: "所得恆等式",
        latex: String.raw`Y=C+I+G+NX`
      },
      {
        title: "定義國民儲蓄",
        body: String.raw`國民儲蓄是所得減去消費與政府支出，移項後可得到儲蓄與投資的差額。`,
        latex: String.raw`S=Y-C-G\quad\Longrightarrow\quad S-I=NX`
      },
      {
        title: "除以所得",
        body: String.raw`令 \(s=S/Y\)、\(i=I/Y\)，超額儲蓄率就是兩者之差。`,
        latex: String.raw`es=\frac{S-I}{Y}=\frac{S}{Y}-\frac{I}{Y}=s-i`
      }
    ],
    result: String.raw`ES=S-I,\qquad es=\frac{S-I}{Y}\times100\%=s-i`,
    note: String.raw`封閉經濟下 \(NX=0\)，超額儲蓄為零；開放經濟下超額儲蓄等於經常帳順差。`
  },

  "macro-06.money-multiplier": {
    title: "簡單貨幣乘數：存款創造與準備率",
    lead: String.raw`先假設沒有通貨外流、銀行只保留法定準備，推導 \(m=1/rr\)。`,
    steps: [
      {
        title: "準備與存款",
        body: String.raw`銀行每吸收一單位存款，就依法定準備率 \(rr\) 保留準備。`,
        latex: String.raw`R=rr\cdot D`
      },
      {
        title: "準備貨幣",
        body: String.raw`在沒有現金外流的簡化模型裡，準備貨幣 \(B\) 就等於銀行準備 \(R\)。`,
        latex: String.raw`B=R`
      },
      {
        title: "存款創造",
        body: String.raw`把 \(R=B\) 代回準備方程式，即可解出存款。`,
        latex: String.raw`D=\frac{B}{rr}`
      },
      {
        title: "貨幣乘數",
        body: String.raw`若貨幣供給只包含存款，則 \(M=D=mB\)。`,
        latex: String.raw`M=mB,\qquad m=\frac{1}{rr}`
      }
    ],
    result: String.raw`M=mB,\qquad m=\frac{1}{rr}`,
    note: String.raw`若加入現金外流 \(c\) 與超額準備 \(e\)，乘數會變成 \((1+c)/(rr+e+c)\)，小於 \(1/rr\)。`
  },

  "macro-07.islm": {
    title: "IS 與 LM：商品市場與貨幣市場的聯立",
    lead: String.raw`IS 從商品市場均衡而來，LM 從貨幣市場均衡而來，兩條線共同決定 \(Y\) 與 \(i\)。`,
    steps: [
      {
        title: "商品市場",
        body: String.raw`給定利率 \(i\)，總需求決定均衡所得。利率上升使投資下降，因此 IS 是負斜率。`,
        latex: String.raw`Y=C(Y-T)+I(i)+G`
      },
      {
        title: "貨幣市場",
        body: String.raw`給定所得 \(Y\)，實質貨幣供給等於貨幣需求決定利率。所得上升使交易性貨幣需求增加，因此 LM 是正斜率。`,
        latex: String.raw`\frac{M}{P}=L(Y,i)`
      },
      {
        title: "聯立求解",
        body: String.raw`兩條方程式共同決定均衡所得與利率。`,
        latex: String.raw`\begin{cases}Y=C(Y-T)+I(i)+G\\ \dfrac{M}{P}=L(Y,i)\end{cases}`
      }
    ],
    result: String.raw`IS:\quad Y=C(Y-T)+I(i)+G,\qquad LM:\quad \frac{M}{P}=L(Y,i)`,
    note: String.raw`IS-LM 是 AD-AS 的總需求面基礎；物價 \(P\) 變動會透過 \(M/P\) 移動 LM，進而改變總需求。`
  },

  "macro-08.adas": {
    title: "AD 與 LRAS：從 IS-LM 到總合供需",
    lead: String.raw`AD 是 IS-LM 在不同物價水準下解出的產出；LRAS 由古典勞動市場決定。`,
    steps: [
      {
        title: "IS 與 LM",
        latex: String.raw`IS:\quad Y=C(Y-T)+I(i)+G+NX,\qquad LM:\quad \frac{M}{P}=L(Y,i)`
      },
      {
        title: "消去利率得到 AD",
        body: String.raw`物價 \(P\) 上升使 \(M/P\) 下降、利率上升、投資下降，因此產出下降，AD 為負斜率。`,
        latex: String.raw`Y=AD(P)`
      },
      {
        title: "長期總供給",
        body: String.raw`勞動市場充分就業時就業量為 \(L_F\)，生產函數決定潛在產出，與物價水準無關。`,
        latex: String.raw`Y=Y^*=F(K,L_F)`
      }
    ],
    result: String.raw`AD:\quad Y=C+I+G+NX,\qquad LRAS:\quad Y=Y^*`,
    note: String.raw`短期供給面衝擊會讓 SRAS 移動，可能同時造成高物價與低產出；長期 AD 只影響物價，不影響產出。`
  },

  "macro-10.real-rate": {
    title: "實質利率：從 Fisher 精確式到近似式",
    lead: String.raw`用「名目金額」與「物價上漲」的複利關係，推導實質利率。`,
    steps: [
      {
        title: "定義實質報酬",
        body: String.raw`投資 1 元，期末名目金額為 \(1+i\)；若物價上漲率為 \(\pi\)，期末實質金額為 \((1+i)/(1+\pi)\)。`,
        latex: String.raw`1+r=\frac{1+i}{1+\pi}`
      },
      {
        title: "交叉相乘",
        latex: String.raw`1+i=(1+r)(1+\pi)=1+r+\pi+r\pi`
      },
      {
        title: "解出實質利率",
        latex: String.raw`r=i-\pi-r\pi`
      },
      {
        title: "忽略高階項",
        body: String.raw`當 \(r\pi\) 很小時，可以忽略乘積項。`,
        latex: String.raw`r\approx i-\pi`
      }
    ],
    result: String.raw`1+r=\frac{1+i}{1+\pi},\qquad r\approx i-\pi`,
    note: String.raw`通膨很高時近似誤差會變大，應使用精確式 \(r=(1+i)/(1+\pi)-1\)。`
  },

  "macro-11.interest-parity": {
    title: "利率平價：兩種投資策略的無套利條件",
    lead: String.raw`比較「存國內」與「換匯存國外再換回」兩種策略的報酬。`,
    steps: [
      {
        title: "國內投資",
        body: String.raw`把 1 元存在國內，期末得到 \(1+i\)。`,
        latex: String.raw`1+i`
      },
      {
        title: "國外投資",
        body: String.raw`以 \(S\) 表示一單位外幣的國內價格。1 元國內換成 \(1/S\) 外幣，投資後為 \((1+i^*)/S\) 外幣，再按預期匯率 \(S^e\) 換回國內。`,
        latex: String.raw`\frac{S^e}{S}(1+i^*)`
      },
      {
        title: "無套利條件",
        body: String.raw`兩種策略的國內報酬必須相等。`,
        latex: String.raw`1+i=\frac{S^e}{S}(1+i^*)`
      },
      {
        title: "整理與近似",
        body: String.raw`匯率變動率約等於利差；若 \(i\)、\(i^*\) 都不大，交叉項可以忽略。`,
        latex: String.raw`\frac{S^e}{S}=\frac{1+i}{1+i^*}\approx1+i-i^*\quad\Longrightarrow\quad\frac{S^e-S}{S}\approx i-i^*`
      }
    ],
    result: String.raw`i-i^*\approx\text{預期貶值率}`,
    note: String.raw`這是未拋補利率平價。若用遠期匯率鎖定，則是拋補利率平價 \(F/S=(1+i)/(1+i^*)\)。`
  },

  "macro-11.open-multiplier": {
    title: "開放經濟乘數：把進口視為所得的漏出",
    lead: String.raw`在凱因斯模型中把進口寫成所得的函數，重新解均衡所得。`,
    steps: [
      {
        title: "總支出",
        body: String.raw`進口 \(M=M_a+mY\)，其中 \(m\) 是進口邊際傾向。`,
        latex: String.raw`AE=C_a+c(Y-T_a)+I_a+G_a+X_a-(M_a+mY)`
      },
      {
        title: "整理成 Y 的函數",
        latex: String.raw`AE=A_a+[c(1-t)-m]Y`
      },
      {
        title: "均衡條件",
        latex: String.raw`Y=AE\quad\Longrightarrow\quad Y[1-c(1-t)+m]=A_a`
      },
      {
        title: "乘數",
        body: String.raw`若定額稅與稅率為零，分母就只剩 \(1-MPC+MPM\)。`,
        latex: String.raw`k=\frac{1}{1-c(1-t)+m}`
      }
    ],
    result: String.raw`k=\frac{1}{1-MPC+MPM}`,
    note: String.raw`進口是漏出，\(MPM\) 越大乘數越小；稅率 \(t\) 也有同樣的縮小效果。`
  },

  "macro-13.fisher": {
    title: "費雪方程式：名目利率與實質利率的精確關係",
    lead: String.raw`用實質購買力定義實質報酬，再整理成 Fisher 方程式。`,
    steps: [
      {
        title: "名目與物價",
        body: String.raw`投資 1 元，期末名目金額為 \(1+i\)；物價由 \(P\) 漲到 \(P(1+\pi^e)\)。`,
        latex: String.raw`\text{實質金額}=\frac{1+i}{1+\pi^e}`
      },
      {
        title: "定義實質利率",
        latex: String.raw`1+r=\frac{1+i}{1+\pi^e}`
      },
      {
        title: "交叉相乘",
        latex: String.raw`1+i=(1+r)(1+\pi^e)`
      },
      {
        title: "近似式",
        body: String.raw`展開後忽略 \(r\pi^e\) 這一項。`,
        latex: String.raw`i=r+\pi^e+r\pi^e\approx r+\pi^e`
      }
    ],
    result: String.raw`1+i=(1+r)(1+\pi^e),\qquad i\approx r+\pi^e`,
    note: String.raw`精確式與近似式的差異在 \(r\pi^e\)。高通膨或高利率時，應使用精確式。`
  },

  "macro-13.term-structure": {
    title: "利率期限結構：即期利率與遠期利率的無套利關係",
    lead: String.raw`同一個 \(n\) 年投資，可以一次鎖定 \(n\) 年即期利率，也可以逐年滾動；無套利下兩者相等。`,
    steps: [
      {
        title: "一次鎖定",
        body: String.raw`以 \(n\) 年期即期利率 \(y_n\) 投資 \(n\) 年。`,
        latex: String.raw`(1+y_n)^n`
      },
      {
        title: "逐年滾動",
        body: String.raw`先存一年 \(y_1\)，再依次以遠期利率 \(f_2,\dots,f_n\) 滾動。`,
        latex: String.raw`(1+y_1)(1+f_2)\cdots(1+f_n)`
      },
      {
        title: "無套利條件",
        latex: String.raw`(1+y_n)^n=(1+y_1)(1+f_2)\cdots(1+f_n)`
      },
      {
        title: "解出第 n 年的遠期利率",
        latex: String.raw`1+f_n=\frac{(1+y_n)^n}{(1+y_{n-1})^{n-1}}`
      }
    ],
    result: String.raw`(1+y_n)^n=(1+y_1)(1+f_2)\cdots(1+f_n)`,
    note: String.raw`\(f_n\) 是第 \(n\) 年的隱含一年期遠期利率。收益率曲線上升，可能反映市場預期短期利率上升，也可能是期限溢酬。`
  },

  "macro-13.duration": {
    title: "存續期間：現金流時間的加權平均與價格敏感度",
    lead: String.raw`Macaulay duration 是現金流時間的加權平均；修正存續期間把利率變動轉成價格變動。`,
    steps: [
      {
        title: "債券價格",
        latex: String.raw`P=\sum_{t=1}^{n}\frac{CF_t}{(1+y)^t}`
      },
      {
        title: "Macaulay duration",
        body: String.raw`以各期現金流現值占價格的比例作為權重，乘上時間 \(t\)。`,
        latex: String.raw`D=\sum_{t=1}^{n}t\cdot\frac{PV(CF_t)}{P}`
      },
      {
        title: "對殖利率微分",
        latex: String.raw`\frac{dP}{dy}=-\sum_{t=1}^{n}t\frac{CF_t}{(1+y)^{t+1}}=-\frac{D}{1+y}P`
      },
      {
        title: "修正存續期間",
        body: String.raw`若一年付息 \(k\) 次，分母改為 \(1+y/k\)；價格變動率近似為 \(-D^*\Delta y\)。`,
        latex: String.raw`D^*=\frac{D}{1+y/k},\qquad \frac{\Delta P}{P}\approx-D^*\Delta y`
      }
    ],
    result: String.raw`D^*=\frac{D}{1+y/k},\qquad \frac{\Delta P}{P}\approx-D^*\Delta y+\frac{1}{2}\times\text{凸性}\times(\Delta y)^2`,
    note: String.raw`凸性項是二階修正。利率變動越大，只靠存續期間估計的誤差就越大。`
  },

  "macro-14.bond-price": {
    title: "債券價格：票息與面額的現值合計",
    lead: String.raw`債券價格就是每期票息與到期面額的現值合計。`,
    steps: [
      {
        title: "現金流",
        body: String.raw`前 \(n-1\) 期只有票息 \(C\)，第 \(n\) 期有票息與面額 \(F\)。`,
        latex: String.raw`CF_t=C\ (t=1,\dots,n-1),\qquad CF_n=C+F`
      },
      {
        title: "逐期折現",
        latex: String.raw`P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n}`
      },
      {
        title: "票面利率的特例",
        body: String.raw`若殖利率等於票面利率 \(c\)，價格等於面額；殖利率高於票面利率時折價，低於時溢價。`,
        latex: String.raw`y=c\quad\Longrightarrow\quad P=F`
      }
    ],
    result: String.raw`P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n}`,
    note: String.raw`\(y\) 是每期折現率。若一年多次付息，必須把 \(y\) 與期數改成同一頻率。`
  },

  "macro-14.gordon": {
    title: "Gordon 成長模型：無限成長股利的等比級數",
    lead: String.raw`把無限期成長股利折現，利用無窮等比級數求和；以下先推導求和公式，再代回模型。`,
    steps: [
      {
        title: "股利序列",
        body: String.raw`股利以固定成長率 \(g\) 成長。`,
        latex: String.raw`D_t=D_0(1+g)^t`
      },
      {
        title: "現值",
        latex: String.raw`P_0=\sum_{t=1}^{\infty}\frac{D_0(1+g)^t}{(1+r)^t}`
      },
      {
        title: "無窮等比級數的部分和",
        body: String.raw`令首項 \(a\)、公比 \(R\)。先把前 \(N\) 項相加。`,
        latex: String.raw`S_N=\sum_{k=0}^{N-1}aR^k=a+aR+\cdots+aR^{N-1}`
      },
      {
        title: "乘公比後相減",
        body: String.raw`將 \(S_N\) 乘上 \(R\) 後與原式相減，中間各項抵消。`,
        latex: String.raw`(1-R)S_N=a-aR^N`
      },
      {
        title: "取極限",
        body: String.raw`當 \(|R|<1\) 時 \(R^N\to0\)，部分和收斂到 \(a/(1-R)\)；\(|R|\ge1\) 時發散。`,
        latex: String.raw`S=\lim_{N\to\infty}S_N=\frac{a}{1-R}\quad(|R|<1)`
      },
      {
        title: "代入首項與公比",
        body: String.raw`首項為 \(D_0(1+g)/(1+r)\)，公比為 \((1+g)/(1+r)\)；\(r>g\) 時公比小於 1，級數收斂。`,
        latex: String.raw`P_0=\frac{\frac{D_0(1+g)}{1+r}}{1-\frac{1+g}{1+r}}=\frac{D_1}{r-g}`
      }
    ],
    result: String.raw`P_0=\frac{D_1}{r-g}`,
    note: String.raw`\(r\le g\) 時公比 \(R\ge1\)，模型不收斂；長期而言 \(g\) 不可能高於經濟成長率。`
  },

  "macro-14.forward-fx": {
    title: "遠期匯率：拋補利率平價的無套利推導",
    lead: String.raw`借國內、換外幣、存外幣，同時鎖遠期匯率；無套利利潤要求兩種策略報酬相同。`,
    steps: [
      {
        title: "借國內 1 元",
        body: String.raw`期末需償還 \(1+i\)。`,
        latex: String.raw`1+i`
      },
      {
        title: "換匯並存外幣",
        body: String.raw`以即期匯率 \(S\) 換成 \(1/S\) 外幣，存外幣後期末為 \((1+i^*)/S\) 外幣。`,
        latex: String.raw`\frac{1+i^*}{S}`
      },
      {
        title: "用遠期匯率換回",
        body: String.raw`以遠期匯率 \(F\) 鎖定換回國內的金額。`,
        latex: String.raw`\frac{F(1+i^*)}{S}`
      },
      {
        title: "無套利條件",
        latex: String.raw`1+i=\frac{F(1+i^*)}{S}\quad\Longrightarrow\quad F=S\frac{1+i}{1+i^*}`
      }
    ],
    result: String.raw`F\approx S\times\frac{1+i}{1+i^*}`,
    note: String.raw`若利差不大，可近似為 \(F\approx S[1+(i-i^*)]\)。這是最常見的拋補利率平價。`
  },

  "macro-14.futures": {
    title: "期貨理論價：持有成本模型",
    lead: String.raw`現在借錢買現貨、持有到到期日，其成本應與期貨價格相等。`,
    steps: [
      {
        title: "買現貨的資金成本",
        body: String.raw`借 \(S_0\) 買一單位現貨，到期需償還 \(S_0e^{rT}\)。`,
        latex: String.raw`S_0e^{rT}`
      },
      {
        title: "持有收益",
        body: String.raw`資產連續收益率為 \(q\)。要到期剛好持有 1 單位，現在只需買 \(e^{-qT}\) 單位。`,
        latex: String.raw`S_0e^{-qT}`
      },
      {
        title: "淨持有成本",
        body: String.raw`現在買入 \(e^{-qT}\) 單位，並持有到到期日。`,
        latex: String.raw`S_0e^{-qT}\cdot e^{rT}=S_0e^{(r-q)T}`
      },
      {
        title: "無套利定價",
        latex: String.raw`F_0=S_0e^{(r-q)T}`
      }
    ],
    result: String.raw`F_0=S_0e^{(r-q)T}`,
    note: String.raw`\(q\) 可視為股利收益率或便利收益。持有成本高於收益時期貨溢價，反之折價。`
  }
});
