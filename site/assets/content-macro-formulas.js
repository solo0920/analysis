/* 總體經濟學 — 公式專區
   依章節順序整理第 1–14 章使用的公式；同一公式只保留第一次出現。
   每筆 latex 以 KaTeX 撰寫，sectionTitle 指向該公式所屬節次，供公式頁連回章節。 */

window.MACRO_FORMULA_LIBRARY = {
  meta: {
    title: "總體經濟學公式專區",
    note: "依章節順序排列；重複公式只保留第一次出現，實際計算請確認變數定義、單位與適用條件。"
  },
  chapters: [
    {
      id: "macro-01",
      title: "國民所得與經濟福祉",
      entries: [
        {
          id: "macro-01.gdp",
          name: "GDP 支出面",
          latex: String.raw`GDP=C+I+G+(X-M)`,
          note: "C 消費、I 投資、G 政府支出、X 出口、M 進口；X−M 為淨出口。",
          sectionTitle: "第1節 國民所得與GDP"
        },
        {
          id: "macro-01.income",
          name: "國民所得會計恆等式",
          latex: String.raw`\begin{aligned}
GNI &= GDP + NFIA\\
NNP &= GNI - D\\
NI &= NNP - NIT,\quad NIT=T_i-S_u\\
PI &= NI - CIT - URE - SSC + TR + INT\\
PDI &= PI - T_p = C + S
\end{aligned}`,
          note: "NFIA 國外要素所得淨額、D 折舊、NIT 間接稅淨額、CIT 營利事業所得稅、URE 未分配盈餘、SSC 社會安全捐、TR 移轉支付、INT 淨利息、Tp 個人直接稅。",
          sectionTitle: "第3節 其他國民所得衡量工具"
        },
        {
          id: "macro-01.real-gdp",
          name: "實質 GDP",
          latex: String.raw`\text{實質 GDP}=\frac{\text{名目 GDP}}{\text{GDP 平減指數}/100}`,
          note: "以 GDP 平減指數去除物價變動，得到以基期價格衡量的產出。",
          sectionTitle: "第4節 物價指數與經濟成長率"
        },
        {
          id: "macro-01.price-index",
          name: "拉氏、帕氏、CPI 與 WPI",
          latex: String.raw`\begin{gathered}
L_t=\frac{\sum p_tq_0}{\sum p_0q_0}\times100,\quad
P_t=\frac{\sum p_tq_t}{\sum p_0q_t}\times100\\
CPI_t=\frac{\sum p_tq_0}{\sum p_0q_0}\times100,\quad
WPI_t=\frac{\sum p_tq_0}{\sum p_0q_0}\times100
\end{gathered}`,
          note: "拉氏指數、CPI 與 WPI 用基期數量；帕氏指數用當期數量。",
          sectionTitle: "第4節 物價指數與經濟成長率"
        },
        {
          id: "macro-01.pce-deflator",
          name: "PCE 與 GDP 平減指數",
          latex: String.raw`\begin{gathered}
PCE_t=\sqrt{\frac{\sum p_tq_0}{\sum p_0q_0}\times\frac{\sum p_tq_t}{\sum p_0q_t}}\times100\\
NGDP_t=\sum P_tQ_t,\quad RGDP_t=\sum P_0Q_t,\quad D_t=\frac{NGDP_t}{RGDP_t}\times100
\end{gathered}`,
          note: "PCE 為連鎖費雪指數；D 為 GDP 平減指數，NGDP 名目 GDP、RGDP 實質 GDP。",
          sectionTitle: "第4節 物價指數與經濟成長率"
        },
        {
          id: "macro-01.inflation-growth",
          name: "通膨率與經濟成長率",
          latex: String.raw`\begin{gathered}
\pi_t=\frac{CPI_t-CPI_{t-1}}{CPI_{t-1}}\times100\%\\
g=\frac{RGDP_t-RGDP_{t-1}}{RGDP_{t-1}}\times100\%
\end{gathered}`,
          note: "通膨率以 CPI 計算；經濟成長率以實質 GDP 計算，兩者都不要用名目值直接比較。",
          sectionTitle: "第4節 物價指數與經濟成長率"
        },
        {
          id: "macro-01.gini",
          name: "洛侖士曲線與吉尼係數",
          latex: String.raw`\begin{gathered}
G=\frac{A}{A+B}=1-2\int_0^1L(p)\,dp\\
G\approx1-\sum_{i=1}^{n}(x_i-x_{i-1})(L_i+L_{i-1})
\end{gathered}`,
          note: "A 為洛侖士曲線與完全均等線之間的面積，A+B 為完全均等線下的三角形面積；G 越接近 1 表示所得分配越不均。",
          sectionTitle: "第5節 國民所得做為經濟福利指標的問題"
        },
        {
          id: "macro-01.quintile",
          name: "戶數五等分位法",
          latex: String.raw`\begin{gathered}
S_i=\frac{\sum_{j\in Q_i}Y_j}{\sum_{j=1}^{N}Y_j}\times100\%\\
R=\frac{S_5}{S_1}
\end{gathered}`,
          note: "S 為各等分位所得占總所得百分比；R 為最高 20% 與最低 20% 的所得倍數。",
          sectionTitle: "第5節 國民所得做為經濟福利指標的問題"
        }
      ]
    },
    {
      id: "macro-02",
      title: "古典學派的總體經濟理論",
      entries: [
        {
          id: "macro-02.labor",
          name: "勞動市場與生產函數",
          latex: String.raw`\begin{gathered}
L_d(w/P)=L_s(w/P)=L_F\\
Y=F(K,L),\quad F_L>0,\quad F_{LL}<0
\end{gathered}`,
          note: "勞動需求等於勞動供給，決定充分就業量；w/P 為實質工資，勞動邊際產量為正但遞減。",
          sectionTitle: "第1節 勞動市場與生產函數"
        },
        {
          id: "macro-02.supply",
          name: "古典總供給",
          latex: String.raw`Y=Y_F=F(K,L_F)`,
          note: "YF 為充分就業產出；古典總供給垂直，價格變動不改變實質產出。",
          sectionTitle: "第2節 商品市場的供給面"
        },
        {
          id: "macro-02.say",
          name: "賽伊法則與可貸資金",
          latex: String.raw`Y=C+S=C+I,\quad S(r)=I(r)`,
          note: "利率調整使儲蓄供給等於投資需求，商品市場結清。",
          sectionTitle: "第3節 商品市場與賽伊法則"
        },
        {
          id: "macro-02.quantity",
          name: "貨幣數量說",
          latex: String.raw`\begin{gathered}
MV=PY\\
M^d/P=kY\\
P=\frac{MV}{Y}
\end{gathered}`,
          note: "M 貨幣供給、V 流通速度、P 物價、Y 實質產出、k 劍橋 k（約等於 1/V）；貨幣中立性需 V、Y 穩定。",
          sectionTitle: "第4節 古典學派的貨幣理論"
        }
      ]
    },
    {
      id: "macro-03",
      title: "簡單凱因斯所得模型",
      entries: [
        {
          id: "macro-03.equilibrium",
          name: "均衡所得",
          latex: String.raw`\begin{gathered}
AE=A_a+[c(1-t)-m]Y\\
A_a=C_a-cT_a+cTR_a+I_a+G_a+NX_a\\
Y^*=\frac{A_a}{1-c(1-t)+m}
\end{gathered}`,
          note: "消費為自發性消費加邊際消費傾向乘可支配所得；淨出口為自發性淨出口減邊際進口傾向乘所得；定額稅、移轉支付、稅率與進口傾向為 0 時，Y=A/(1-c)。",
          sectionTitle: "第1節 均衡所得之決定"
        },
        {
          id: "macro-03.multipliers",
          name: "政府支出、定額稅與移轉支付乘數",
          latex: String.raw`\begin{gathered}
k_G=\frac{1}{1-c(1-t)+m}\\
k_{T_a}=-c\,k_G,\quad k_{TR_a}=c\,k_G
\end{gathered}`,
          note: "政府支出乘數為正；定額稅乘數為負，移轉支付乘數為正；稅率與進口傾向為 0 時，政府支出乘數為 1/(1-c)。",
          sectionTitle: "第2節 政府收支與反景氣循環之財政政策"
        },
        {
          id: "macro-03.ricardo",
          name: "李嘉圖等價",
          latex: String.raw`G_1+\frac{G_2}{1+r}=T_1+\frac{T_2}{1+r}`,
          note: "政府以借債或課稅籌資，在無流動性限制等假設下，對跨期預算與消費的影響相同。",
          sectionTitle: "第2節 政府收支與反景氣循環之財政政策"
        },
        {
          id: "macro-03.paradox",
          name: "節儉的矛盾",
          latex: String.raw`\begin{gathered}
S=Y-C=S_a+(1-c)Y,\quad S_a=-C_a\\
I=I_a+eY,\quad e>0\\
Y^*=\frac{I_a-S_a}{1-c-e},\quad S^*=\frac{(1-c)I_a-eS_a}{1-c-e}
\end{gathered}`,
          note: "e>0 時，自發性儲蓄增加會使均衡所得下降，總儲蓄不一定增加；e=0 時總儲蓄不變。",
          sectionTitle: "第3節 節儉的矛盾"
        },
        {
          id: "macro-03.tax",
          name: "定額稅與累進稅",
          latex: String.raw`\begin{gathered}
\text{定額稅：}Y=\frac{A_a}{1-c}\\
\text{累進稅：}Y=\frac{A_a}{1-c(1-t)}
\end{gathered}`,
          note: "累進稅使可支配所得的邊際消費傾向降為 c(1-t)，因此乘數變小。",
          sectionTitle: "第3節 節儉的矛盾"
        },
        {
          id: "macro-03.excess-saving",
          name: "超額儲蓄與超額儲蓄率",
          latex: String.raw`ES=S-I,\quad es=\frac{S-I}{Y}\times100\%=s-i`,
          note: "ES 為超額儲蓄；es 為超額儲蓄率，等於平均儲蓄傾向 s 減平均投資傾向 i。",
          sectionTitle: "第3節 節儉的矛盾"
        }
      ]
    },
    {
      id: "macro-04",
      title: "貨幣概論",
      entries: [
        {
          id: "macro-04.m2",
          name: "M2 定義",
          latex: String.raw`M_2=M_{1B}+\text{準貨幣}`,
          note: "M1B 為通貨淨額、活期存款與活期儲蓄存款；準貨幣包括定期存款、外匯存款等。",
          sectionTitle: "第2節 貨幣供給定義與貨幣數量"
        }
      ]
    },
    {
      id: "macro-05",
      title: "中央銀行與銀行業",
      entries: [
        {
          id: "macro-05.spread",
          name: "銀行利差",
          latex: String.raw`\text{利差}\approx\text{放款利率}-\text{存款利率}`,
          note: "實際利差還受放款組合、存款結構、手續費與信用成本影響。",
          sectionTitle: "第2節 銀行業之業務與經營"
        }
      ]
    },
    {
      id: "macro-06",
      title: "貨幣供需與貨幣政策",
      entries: [
        {
          id: "macro-06.money-multiplier",
          name: "貨幣乘數",
          latex: String.raw`M=m\times B,\quad m=\frac{1}{rr}`,
          note: "簡單模型：無超額準備、無現金流失；B 為準備貨幣，rr 為法定準備率。",
          sectionTitle: "第1節 存款貨幣的創造與貨幣供給"
        },
        {
          id: "macro-06.velocity",
          name: "貨幣流通速度",
          latex: String.raw`V=\frac{PY}{M}=\frac{\text{名目 GDP}}{\text{貨幣供給}}`,
          note: "由 MV=PY 改寫；V 表示每單位貨幣在特定期間內支持名目交易的程度。",
          sectionTitle: "第2節 貨幣需求理論"
        }
      ]
    },
    {
      id: "macro-07",
      title: "投資儲蓄-流動性偏好貨幣供給 IS-LM模型",
      entries: [
        {
          id: "macro-07.islm",
          name: "IS 曲線與 LM 曲線",
          latex: String.raw`\begin{gathered}
IS:\quad Y=C(Y-T)+I(i)+G\\
LM:\quad \frac{M}{P}=L(Y,i)
\end{gathered}`,
          note: "封閉經濟、物價固定；i 為利率。擴張財政使 IS 右移，擴張貨幣使 LM 右移。",
          sectionTitle: "第1節 IS曲線與LM曲線"
        }
      ]
    },
    {
      id: "macro-08",
      title: "總合供需AD-AS模型",
      entries: [
        {
          id: "macro-08.adas",
          name: "總合需求與長期總供給",
          latex: String.raw`\begin{gathered}
AD:\quad Y=C+I+G+NX\\
LRAS:\quad Y=Y^*
\end{gathered}`,
          note: "AD 為總合需求，LRAS 為長期總合供給；Y* 為潛在產出，短期 SRAS 向上。",
          sectionTitle: "第1節 總合供需曲線"
        },
        {
          id: "macro-08.output-gap",
          name: "產出缺口",
          latex: String.raw`\text{產出缺口}=\frac{\text{實際產出}-\text{潛在產出}}{\text{潛在產出}}\times100\%`,
          note: "缺口為正代表景氣過熱，負代表資源閒置。",
          sectionTitle: "第2節 總合供需均衡分析"
        }
      ]
    },
    {
      id: "macro-09",
      title: "經濟成長與景氣循環",
      entries: [
        {
          id: "macro-09.production",
          name: "生產函數與全要素生產力",
          latex: String.raw`Y=A\times F(K,L)`,
          note: "A 為全要素生產力（TFP）；K 資本、L 勞動。長期成長主要來自技術進步。",
          sectionTitle: "第1節 經濟成長理論"
        }
      ]
    },
    {
      id: "macro-10",
      title: "失業與通貨膨脹",
      entries: [
        {
          id: "macro-10.unemployment",
          name: "失業率",
          latex: String.raw`\text{失業率}=\frac{\text{失業人口}}{\text{勞動力}}\times100\%`,
          note: "勞動力＝就業＋失業；失業人口須符合沒有工作、正在尋找工作且可立即工作。",
          sectionTitle: "第1節 勞動市場與失業"
        },
        {
          id: "macro-10.real-rate",
          name: "實質利率（近似式）",
          latex: String.raw`\text{實質利率}\approx\text{名目利率}-\text{通膨率}`,
          note: "事後實現的實質利率；事前決策以預期通膨率取代。",
          sectionTitle: "第2節 通貨膨脹"
        },
        {
          id: "macro-10.phillips",
          name: "菲利浦曲線",
          latex: String.raw`\pi=\pi^e-\beta(u-u_n)+\epsilon`,
          note: "π 實際通膨、預期通膨、u 失業率、自然失業率、β 敏感度、ε 供給衝擊。",
          sectionTitle: "第3節 菲利浦曲線"
        }
      ]
    },
    {
      id: "macro-11",
      title: "開放經濟（國際經濟學精華）",
      entries: [
        {
          id: "macro-11.real-fx",
          name: "實質匯率",
          latex: String.raw`\text{實質匯率}=\frac{\text{名目匯率}\times P^*}{P}`,
          note: "名目匯率採直接報價（本國貨幣／外國貨幣）；P* 外國物價、P 本國物價。",
          sectionTitle: "第1節 外匯與匯率"
        },
        {
          id: "macro-11.interest-parity",
          name: "利率平價",
          latex: String.raw`i-i^*\approx\text{預期貶值率}`,
          note: "本國利率高於外國利率的差距，約等於市場預期的本國貨幣貶值率。",
          sectionTitle: "第2節 匯率之決定"
        },
        {
          id: "macro-11.bop",
          name: "國際收支恆等式",
          latex: String.raw`\text{經常帳}+\text{資本帳}+\text{金融帳}+\text{誤差}=0`,
          note: "國際收支帳以複式簿記記錄，實務上金融帳變動常是主要調整項。",
          sectionTitle: "第3節 國際收支帳"
        },
        {
          id: "macro-11.open-multiplier",
          name: "開放經濟乘數",
          latex: String.raw`k=\frac{1}{1-MPC+MPM}`,
          note: "無稅、實質匯率正規化為 1 的簡化式；MPM 為邊際進口傾向。",
          sectionTitle: "第5節 開放經濟之國民所得"
        }
      ]
    },
    {
      id: "macro-12",
      title: "金融體系",
      entries: [
        {
          id: "macro-12.flow",
          name: "資金流向",
          latex: String.raw`\text{資金剩餘單位}\to\text{金融市場／金融中介}\to\text{資金不足單位}`,
          note: "直接金融經金融市場，間接金融經金融中介；兩者的資訊揭露與風險承擔不同。",
          sectionTitle: "第1節 金融體系"
        }
      ]
    },
    {
      id: "macro-13",
      title: "利率",
      entries: [
        {
          id: "macro-13.fisher",
          name: "費雪方程式（精確式）",
          latex: String.raw`1+i=(1+r)(1+\pi^e)`,
          note: "i 名目利率、r 實質利率、πe 預期通膨率；近似式為名目利率約等於實質利率加預期通膨率。",
          sectionTitle: "第1節 利率基本概念與利率類型"
        },
        {
          id: "macro-13.loanable",
          name: "可貸資金均衡",
          latex: String.raw`\text{可貸資金供給}=\text{可貸資金需求}`,
          note: "供給來自儲蓄與國外資金；需求來自投資、政府赤字與借貸。",
          sectionTitle: "第2節 利率決定理論"
        },
        {
          id: "macro-13.risk-structure",
          name: "利率風險結構",
          latex: String.raw`y\approx r_f+\text{違約風險溢酬}+\text{流動性溢酬}+\text{其他溢酬}`,
          note: "y 為債券殖利率，無風險利率為基準；各溢酬方向與景氣、信用評等有關。",
          sectionTitle: "第3節 利率之風險結構"
        },
        {
          id: "macro-13.term-structure",
          name: "利率期限結構",
          latex: String.raw`(1+y_n)^n=(1+y_1)(1+f_2)\cdots(1+f_n)`,
          note: "n 期即期年化利率由各期一年期隱含遠期利率連乘而得；相同複利與期間單位、無套利。",
          sectionTitle: "第4節 利率之期限結構理論"
        },
        {
          id: "macro-13.duration",
          name: "存續期間與凸性",
          latex: String.raw`\begin{gathered}
D^*=\frac{D}{1+y/k}\\
\frac{\Delta P}{P}\approx-D^*\Delta y+\frac{1}{2}\times\text{凸性}\times(\Delta y)^2
\end{gathered}`,
          note: "D 為 Macaulay 存續期間、y 年化殖利率、k 每年付息次數；Δy 與凸性採相同週期，Δy 用小數。",
          sectionTitle: "第5節 利率風險管理"
        }
      ]
    },
    {
      id: "macro-14",
      title: "金融工具介紹",
      entries: [
        {
          id: "macro-14.bond-price",
          name: "債券價格",
          latex: String.raw`P=\sum_{t=1}^{n}\frac{C}{(1+y)^t}+\frac{F}{(1+y)^n}`,
          note: "C 每期票息、F 面額、y 每期殖利率、n 期數。",
          sectionTitle: "第3節 債券市場"
        },
        {
          id: "macro-14.gordon",
          name: "股利折現模型",
          latex: String.raw`P_0=\frac{D_1}{r-g}`,
          note: "D1 為下一期股利；r>g；股利固定成長。",
          sectionTitle: "第4節 股票市場"
        },
        {
          id: "macro-14.forward-fx",
          name: "遠期匯率",
          latex: String.raw`F\approx S\times\frac{1+i}{1+i^*}`,
          note: "直接報價、相同到期日、無交易成本與套利的利率平價近似；i 本國利率、i* 外國利率。",
          sectionTitle: "第5節 外匯市場"
        },
        {
          id: "macro-14.nav",
          name: "基金淨資產價值",
          latex: String.raw`NAV=\frac{\text{基金資產總值}-\text{負債}}{\text{受益權單位數}}`,
          note: "資產與負債按同一評價時點的市價計算。",
          sectionTitle: "第6節 共同基金"
        },
        {
          id: "macro-14.options",
          name: "選擇權到期內在價值",
          latex: String.raw`\begin{gathered}
\text{買權到期內在價值}=\max(S_T-K,0)\\
\text{賣權到期內在價值}=\max(K-S_T,0)
\end{gathered}`,
          note: "未扣權利金；ST 到期標的價格、K 履約價。",
          sectionTitle: "第7節 衍生性金融商品"
        },
        {
          id: "macro-14.futures",
          name: "期貨理論價",
          latex: String.raw`F_0=S_0e^{(r-q)T}`,
          note: "連續複利；r 為無風險利率（持有成本）、q 為契約期間平均收益率（連續複利）。",
          sectionTitle: "第7節 衍生性金融商品"
        }
      ]
    }
  ]
};
