/* 統計學 — 本站自編計算練習
   第一波 28 題，對應 28 條目前沒有直接官方考古題的公式。
   這些題目由本站依公式與概念自編，不是官方考古題；答案與步驟供核對。
   之後新增題目時，id、formulaId、conceptId 應保持穩定，不要改動既有題目。 */

window.STATISTICS_EXERCISES = [
  {
    "id": "stat-ex-mse",
    "formulaId": "stat-formula-mse",
    "conceptId": "stat-07-03",
    "title": "均方誤差的分解",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某估計量的抽樣變異數為 4，偏誤為 2。請計算此估計量的均方誤差。",
    "given": [
      "\\operatorname{Var}(\\hat{\\theta})=4",
      "\\operatorname{Bias}(\\hat{\\theta})=2"
    ],
    "answer": "MSE = 8",
    "answerTex": "\\mathrm{MSE}(\\hat{\\theta})=8",
    "steps": [
      {
        "title": "先分解 MSE",
        "body": "均方誤差等於估計量變異數加上偏誤平方。",
        "latex": "\\mathrm{MSE}(\\hat{\\theta})=\\operatorname{Var}(\\hat{\\theta})+[\\operatorname{Bias}(\\hat{\\theta})]^2"
      },
      {
        "title": "代入數值",
        "body": "變異數 4、偏誤平方 4，合計 8。",
        "latex": "=4+2^2=4+4=8"
      }
    ],
    "commonMistakes": "只看到變異數 4 就作答，忽略偏誤平方。",
    "tags": [
      "MSE",
      "偏誤",
      "不偏性"
    ]
  },
  {
    "id": "stat-ex-proportion-se",
    "formulaId": "stat-formula-proportion-se",
    "conceptId": "stat-07-03",
    "title": "樣本比例的標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "從母體抽出 n=400 的樣本，樣本比例為 0.30。以樣本比例估計母體比例時，標準誤約為多少？",
    "given": [
      "n=400",
      "\\hat p=0.30"
    ],
    "answer": "SE ≈ 0.0229",
    "answerTex": "\\mathrm{SE}(\\hat p)=\\sqrt{\\frac{0.30\\times0.70}{400}}\\approx0.0229",
    "steps": [
      {
        "title": "套用比例標準誤",
        "body": "樣本比例的標準誤為樣本比例乘上 1 減樣本比例，再除以樣本數後開根號。",
        "latex": "\\mathrm{SE}(\\hat p)=\\sqrt{\\frac{\\hat p(1-\\hat p)}{n}}"
      },
      {
        "title": "代入數值",
        "body": "分子為 0.21，除以 400 後開根號。",
        "latex": "=\\sqrt{\\frac{0.21}{400}}=\\sqrt{0.000525}\\approx0.0229"
      }
    ],
    "commonMistakes": "忘記開根號，或把分母寫成 n−1；比例的標準誤分母是 n。",
    "tags": [
      "標準誤",
      "樣本比例"
    ]
  },
  {
    "id": "stat-ex-two-sample-t",
    "formulaId": "stat-formula-two-sample-t",
    "conceptId": "stat-08-02",
    "title": "兩獨立樣本 t 檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "兩組獨立樣本：第一組平均數 52、變異數 100、樣本數 25；第二組平均數 48、變異數 64、樣本數 25。檢定平均數差為 0，t 統計量約為多少？",
    "given": [
      "\\bar x_1=52,\\ s_1^2=100,\\ n_1=25",
      "\\bar x_2=48,\\ s_2^2=64,\\ n_2=25",
      "\\Delta_0=0"
    ],
    "answer": "t ≈ 1.56",
    "answerTex": "t=\\frac{52-48}{\\sqrt{100/25+64/25}}\\approx1.56",
    "steps": [
      {
        "title": "計算分子",
        "body": "樣本平均數差為 4。",
        "latex": "(52-48)-0=4"
      },
      {
        "title": "計算標準誤",
        "body": "兩組變異數各自除以樣本數後相加，再開根號。",
        "latex": "\\sqrt{\\frac{100}{25}+\\frac{64}{25}}=\\sqrt{6.56}\\approx2.561"
      },
      {
        "title": "相除得到 t",
        "body": "4 除以 2.561，約為 1.56。",
        "latex": "t=\\frac{4}{2.561}\\approx1.56"
      }
    ],
    "commonMistakes": "把兩組變異數直接相加當分母，或忘記除以各組樣本數。",
    "tags": [
      "兩獨立樣本",
      "t 檢定"
    ]
  },
  {
    "id": "stat-ex-paired-t",
    "formulaId": "stat-formula-paired-t",
    "conceptId": "stat-08-02",
    "title": "成對樣本 t 檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "16 位學生的前後測差值平均為 2.4，差值標準差為 3.0。檢定平均差值為 0，成對 t 統計量為多少？",
    "given": [
      "\\bar d=2.4",
      "s_d=3.0",
      "n=16",
      "\\mu_{d0}=0"
    ],
    "answer": "t = 3.20",
    "answerTex": "t=\\frac{2.4}{3.0/\\sqrt{16}}=3.20",
    "steps": [
      {
        "title": "先算差值標準誤",
        "body": "差值標準差除以根號 n。",
        "latex": "\\mathrm{SE}_d=\\frac{3.0}{\\sqrt{16}}=0.75"
      },
      {
        "title": "再算 t",
        "body": "差值平均除以差值標準誤。",
        "latex": "t=\\frac{2.4}{0.75}=3.20"
      }
    ],
    "commonMistakes": "把成對資料當成兩組獨立樣本，使用合併變異數公式。",
    "tags": [
      "成對樣本",
      "t 檢定"
    ]
  },
  {
    "id": "stat-ex-anova-f",
    "formulaId": "stat-formula-anova-f",
    "conceptId": "stat-08-03",
    "title": "ANOVA 的 F 統計量",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "四組 ANOVA：組間平方和 120、組內平方和 360、總樣本數 40。F 統計量為多少？",
    "given": [
      "SSB=120",
      "SSW=360",
      "k=4",
      "N=40"
    ],
    "answer": "F = 4.00",
    "answerTex": "F=\\frac{120/(4-1)}{360/(40-4)}=4.00",
    "steps": [
      {
        "title": "計算組間均方",
        "body": "組間平方和除以 k−1。",
        "latex": "MSB=\\frac{120}{3}=40"
      },
      {
        "title": "計算組內均方",
        "body": "組內平方和除以 N−k。",
        "latex": "MSW=\\frac{360}{36}=10"
      },
      {
        "title": "相除得到 F",
        "body": "MSB 除以 MSW。",
        "latex": "F=\\frac{40}{10}=4.00"
      }
    ],
    "commonMistakes": "組內自由度用 N−1 或 N−k+1；本題應為 N−k=36。",
    "tags": [
      "ANOVA",
      "F 檢定"
    ]
  },
  {
    "id": "stat-ex-multiple-regression",
    "formulaId": "stat-formula-multiple-regression",
    "conceptId": "stat-10-01",
    "title": "多元迴歸的預測值",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "多元迴歸估計式為 Yhat = 10 + 2.5X1 − 1.2X2。當 X1=4、X2=5 時，預測值為多少？",
    "given": [
      "\\hat Y=10+2.5X_1-1.2X_2",
      "X_1=4",
      "X_2=5"
    ],
    "answer": "Yhat = 14",
    "answerTex": "\\hat Y=10+2.5(4)-1.2(5)=14",
    "steps": [
      {
        "title": "代入自變數",
        "body": "把 X1=4、X2=5 代入估計式。",
        "latex": "\\hat Y=10+2.5(4)-1.2(5)"
      },
      {
        "title": "整理",
        "body": "先乘再加減。",
        "latex": "=10+10-6=14"
      }
    ],
    "commonMistakes": "只代入一個自變數，或把係數 2.5 當成單變數迴歸斜率。",
    "tags": [
      "多元迴歸",
      "預測"
    ]
  },
  {
    "id": "stat-ex-ols-matrix",
    "formulaId": "stat-formula-ols-matrix",
    "conceptId": "stat-10-01",
    "title": "OLS 矩陣解",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "某多元迴歸已算出 X 轉置乘 X 等於 [[3,3],[3,5]]、X 轉置乘 y 等於 [9,13]。以 OLS 矩陣解求係數向量。",
    "given": [
      "\\mathbf{X}^{T}\\mathbf{X}=\\begin{bmatrix}3&3\\\\3&5\\end{bmatrix}",
      "\\mathbf{X}^{T}\\mathbf{y}=\\begin{bmatrix}9\\\\13\\end{bmatrix}"
    ],
    "answer": "beta hat = (1, 2)",
    "answerTex": "\\hat{\\boldsymbol{\\beta}}=\\begin{bmatrix}1\\\\2\\end{bmatrix}",
    "steps": [
      {
        "title": "求反矩陣",
        "body": "行列式為 15−9=6，反矩陣為六分之一乘上 [[5,−3],[−3,3]]。",
        "latex": "(\\mathbf{X}^{T}\\mathbf{X})^{-1}=\\frac{1}{6}\\begin{bmatrix}5&-3\\\\-3&3\\end{bmatrix}"
      },
      {
        "title": "乘上 X 轉置 y",
        "body": "第一分量為 1，第二分量為 2。",
        "latex": "\\hat{\\boldsymbol{\\beta}}=\\frac{1}{6}\\begin{bmatrix}5&-3\\\\-3&3\\end{bmatrix}\\begin{bmatrix}9\\\\13\\end{bmatrix}=\\begin{bmatrix}1\\\\2\\end{bmatrix}"
      }
    ],
    "commonMistakes": "X 轉置乘 X 的行列式為 0 時仍求反矩陣；那代表自變數完全共線。",
    "tags": [
      "OLS",
      "矩陣",
      "共線性"
    ]
  },
  {
    "id": "stat-ex-chi-square-variance",
    "formulaId": "stat-formula-chi-square-variance",
    "conceptId": "stat-08-02",
    "title": "單母體變異數卡方檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "常態母體抽取 n=20，樣本變異數 12。檢定母體變異數為 8，卡方統計量為多少？",
    "given": [
      "n=20",
      "s^2=12",
      "\\sigma_0^2=8"
    ],
    "answer": "chi-square = 28.5",
    "answerTex": "\\chi^2=\\frac{(20-1)\\times12}{8}=28.5",
    "steps": [
      {
        "title": "套用卡方統計量",
        "body": "分子為 n−1 乘樣本變異數，分母為虛無假設的母體變異數。",
        "latex": "\\chi^2=\\frac{(n-1)s^2}{\\sigma_0^2}"
      },
      {
        "title": "代入數值",
        "body": "19 乘 12 等於 228，再除以 8。",
        "latex": "=\\frac{19\\times12}{8}=\\frac{228}{8}=28.5"
      }
    ],
    "commonMistakes": "使用 n 而非 n−1，或把自由度寫成 n。",
    "tags": [
      "卡方",
      "母體變異數"
    ]
  },
  {
    "id": "stat-ex-two-proportion",
    "formulaId": "stat-formula-two-proportion",
    "conceptId": "stat-08-02",
    "title": "兩比例檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "第一組 200 人中有 60 人成功，第二組 200 人中有 80 人成功。檢定兩比例相等，Z 統計量約為多少？",
    "given": [
      "x_1=60,\\ n_1=200",
      "x_2=80,\\ n_2=200"
    ],
    "answer": "Z ≈ −2.10",
    "answerTex": "Z=\\frac{0.30-0.40}{\\sqrt{0.35(0.65)(1/200+1/200)}}\\approx-2.10",
    "steps": [
      {
        "title": "計算兩組比例與合併比例",
        "body": "兩組比例為 0.30 與 0.40，合併比例為 140/400=0.35。",
        "latex": "\\hat p_1=0.30,\\ \\hat p_2=0.40,\\ \\hat p=0.35"
      },
      {
        "title": "計算合併標準誤",
        "body": "合併比例乘上 1 減合併比例，再乘兩組倒數和。",
        "latex": "\\sqrt{0.35(0.65)(1/200+1/200)}\\approx0.0477"
      },
      {
        "title": "相除得到 Z",
        "body": "比例差除以合併標準誤。",
        "latex": "Z=\\frac{0.30-0.40}{0.0477}\\approx-2.10"
      }
    ],
    "commonMistakes": "使用未合併的標準誤，或把合併比例算成兩組比例相加。",
    "tags": [
      "兩比例",
      "Z 檢定"
    ]
  },
  {
    "id": "stat-ex-chi-square-goodness",
    "formulaId": "stat-formula-chi-square-goodness",
    "conceptId": "stat-08-02",
    "title": "卡方適合度檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "三類觀察次數為 30、50、20，期望次數為 25、50、25。卡方適合度統計量為多少？",
    "given": [
      "O=(30,50,20)",
      "E=(25,50,25)"
    ],
    "answer": "chi-square = 2.00",
    "answerTex": "\\chi^2=\\frac{(30-25)^2}{25}+\\frac{(50-50)^2}{50}+\\frac{(20-25)^2}{25}=2.00",
    "steps": [
      {
        "title": "逐類計算標準化平方差",
        "body": "第一類與第三類各貢獻 1，第二類貢獻 0。",
        "latex": "\\frac{5^2}{25}+\\frac{0^2}{50}+\\frac{(-5)^2}{25}=1+0+1"
      },
      {
        "title": "加總並確認自由度",
        "body": "統計量為 2，自由度為類別數減 1，即 2。",
        "latex": "\\chi^2=2.00,\\quad df=3-1=2"
      }
    ],
    "commonMistakes": "把觀察次數與期望次數位置顛倒，或自由度用 3。",
    "tags": [
      "卡方適合度"
    ]
  },
  {
    "id": "stat-ex-jarque-bera",
    "formulaId": "stat-formula-jarque-bera",
    "conceptId": "stat-08-03",
    "title": "Jarque-Bera 常態性檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "n=100，偏態 S=0.5，原始峰態 K_raw=4.0。Jarque-Bera 統計量約為多少？",
    "given": [
      "n=100",
      "S=0.5",
      "K_{\\text{raw}}=4.0"
    ],
    "answer": "JB ≈ 8.33",
    "answerTex": "JB=\\frac{100}{6}\\left(0.5^2+\\frac{(4.0-3)^2}{4}\\right)\\approx8.33",
    "steps": [
      {
        "title": "計算括號內兩項",
        "body": "偏態平方為 0.25，原始峰態減 3 的平方除以 4 也是 0.25。",
        "latex": "0.5^2+\\frac{(4.0-3)^2}{4}=0.25+0.25=0.5"
      },
      {
        "title": "乘上 n/6",
        "body": "100 除以 6 再乘 0.5。",
        "latex": "JB=\\frac{100}{6}\\times0.5\\approx8.33"
      }
    ],
    "commonMistakes": "把 K_raw=4 當成超額峰態 1，或忘記平方。",
    "tags": [
      "Jarque-Bera",
      "常態性"
    ]
  },
  {
    "id": "stat-ex-hypergeometric",
    "formulaId": "stat-formula-hypergeometric",
    "conceptId": "stat-06-04",
    "title": "超幾何分配：不放回抽樣",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "母體 20 個中有 5 個成功，不放回抽取 4 個。剛好抽到 2 個成功的機率約為多少？",
    "given": [
      "N=20,\\ K=5",
      "n=4,\\ k=2"
    ],
    "answer": "P ≈ 0.2167",
    "answerTex": "P(X=2)=\\frac{\\binom{5}{2}\\binom{15}{2}}{\\binom{20}{4}}\\approx0.2167",
    "steps": [
      {
        "title": "套用超幾何公式",
        "body": "從 5 個成功中取 2 個，從 15 個非成功中取 2 個，再除以從 20 個取 4 個。",
        "latex": "P(X=2)=\\frac{\\binom{5}{2}\\binom{15}{2}}{\\binom{20}{4}}"
      },
      {
        "title": "計算組合數",
        "body": "分子為 10 乘 105，分母為 4845。",
        "latex": "=\\frac{10\\times105}{4845}=\\frac{1050}{4845}\\approx0.2167"
      }
    ],
    "commonMistakes": "用二項分配 p=0.25 近似；本題是不放回抽樣，應使用超幾何。",
    "tags": [
      "超幾何",
      "不放回"
    ]
  },
  {
    "id": "stat-ex-geometric",
    "formulaId": "stat-formula-geometric",
    "conceptId": "stat-06-04",
    "title": "幾何分配：首次成功",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "每次試驗成功機率 0.2，且各次獨立。第一次成功發生在第 3 次試驗的機率為多少？",
    "given": [
      "p=0.2",
      "k=3"
    ],
    "answer": "P = 0.128",
    "answerTex": "P(X=3)=(0.8)^2(0.2)=0.128",
    "steps": [
      {
        "title": "前兩次失敗",
        "body": "前兩次都失敗的機率為 0.8 的平方。",
        "latex": "(1-p)^{k-1}=(0.8)^2=0.64"
      },
      {
        "title": "第三次成功",
        "body": "再乘上成功機率 0.2。",
        "latex": "P(X=3)=0.64\\times0.2=0.128"
      }
    ],
    "commonMistakes": "把 k 當成失敗次數，算成 0.8 的三次方乘 0.2。",
    "tags": [
      "幾何分配",
      "首次成功"
    ]
  },
  {
    "id": "stat-ex-negative-binomial",
    "formulaId": "stat-formula-negative-binomial",
    "conceptId": "stat-06-04",
    "title": "負二項分配：第 r 次成功",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "每次成功機率 0.4，目標是第 3 次成功。第 5 次試驗恰好達成第 3 次成功的機率為多少？",
    "given": [
      "p=0.4",
      "r=3",
      "k=5"
    ],
    "answer": "P ≈ 0.1382",
    "answerTex": "P(X=5)=\\binom{4}{2}(0.4)^3(0.6)^2\\approx0.1382",
    "steps": [
      {
        "title": "前 4 次先成功 2 次",
        "body": "前四次中選兩次成功，組合數為 6。",
        "latex": "\\binom{k-1}{r-1}=\\binom{4}{2}=6"
      },
      {
        "title": "乘上成功與失敗機率",
        "body": "三次成功、兩次失敗。",
        "latex": "6\\times(0.4)^3\\times(0.6)^2=6\\times0.064\\times0.36=0.13824"
      }
    ],
    "commonMistakes": "組合數用 C(5,3) 而非 C(4,2)。",
    "tags": [
      "負二項",
      "第 r 次成功"
    ]
  },
  {
    "id": "stat-ex-multinomial",
    "formulaId": "stat-formula-multinomial",
    "conceptId": "stat-06-04",
    "title": "多項分配",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "10 次獨立試驗分成三類，機率分別為 0.5、0.3、0.2。三類次數剛好為 5、3、2 的機率約為多少？",
    "given": [
      "n=10",
      "(n_1,n_2,n_3)=(5,3,2)",
      "(p_1,p_2,p_3)=(0.5,0.3,0.2)"
    ],
    "answer": "P ≈ 0.0851",
    "answerTex": "P=\\frac{10!}{5!3!2!}(0.5)^5(0.3)^3(0.2)^2\\approx0.0851",
    "steps": [
      {
        "title": "計算多項係數",
        "body": "10! 除以 5!、3!、2!。",
        "latex": "\\frac{10!}{5!3!2!}=2520"
      },
      {
        "title": "乘上各類機率",
        "body": "各類機率依其次數次方相乘。",
        "latex": "(0.5)^5(0.3)^3(0.2)^2=0.00003375"
      },
      {
        "title": "相乘",
        "body": "2520 乘 0.00003375。",
        "latex": "P=2520\\times0.00003375=0.08505\\approx0.0851"
      }
    ],
    "commonMistakes": "忘記多項係數，或沒有確認各類次數和等於 10。",
    "tags": [
      "多項分配",
      "多類別"
    ]
  },
  {
    "id": "stat-ex-beta-binomial",
    "formulaId": "stat-formula-beta-binomial",
    "conceptId": "stat-06-04",
    "title": "Beta-binomial 分配",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "成功率 p 不是固定常數，而是先驗 Beta(2,2)。在 n=2 次試驗中，剛好 1 次成功的機率為多少？",
    "given": [
      "\\alpha=2,\\ \\beta=2",
      "n=2,\\ k=1"
    ],
    "answer": "P = 0.4",
    "answerTex": "P(X=1)=\\binom{2}{1}\\frac{B(3,3)}{B(2,2)}=0.4",
    "steps": [
      {
        "title": "計算 Beta 函數",
        "body": "B(2,2)=1/6，B(3,3)=1/30。",
        "latex": "B(2,2)=\\frac{1}{6},\\quad B(3,3)=\\frac{1}{30}"
      },
      {
        "title": "套用 Beta-binomial",
        "body": "組合數 2 乘上 Beta 函數比值。",
        "latex": "P(X=1)=2\\times\\frac{1/30}{1/6}=2\\times\\frac{1}{5}=0.4"
      }
    ],
    "commonMistakes": "直接用 p=0.5 的二項分配得到 0.5，忽略成功率的不確定性。",
    "tags": [
      "Beta-binomial",
      "過度離散"
    ]
  },
  {
    "id": "stat-ex-gamma",
    "formulaId": "stat-formula-gamma",
    "conceptId": "stat-06-05",
    "title": "Gamma 分配的密度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Gamma 分配的形狀參數 k=2、尺度參數 theta=3。求 x=6 時的密度值。",
    "given": [
      "k=2",
      "\\theta=3",
      "x=6"
    ],
    "answer": "f(6) ≈ 0.0902",
    "answerTex": "f(6)=\\frac{6^{2-1}e^{-6/3}}{3^2\\Gamma(2)}\\approx0.0902",
    "steps": [
      {
        "title": "代入 Gamma 密度",
        "body": "使用 shape-scale 形式，Gamma(2)=1。",
        "latex": "f(6)=\\frac{6^{1}e^{-2}}{3^2\\times1}"
      },
      {
        "title": "整理數值",
        "body": "6 除以 9 等於 2/3，再乘 e 的負二次方。",
        "latex": "=\\frac{2}{3}\\times0.1353\\approx0.0902"
      }
    ],
    "commonMistakes": "把尺度參數 theta=3 當成 rate 參數，或忘記除以 Gamma 函數。",
    "tags": [
      "Gamma",
      "尺度參數"
    ]
  },
  {
    "id": "stat-ex-beta",
    "formulaId": "stat-formula-beta-distribution",
    "conceptId": "stat-06-05",
    "title": "Beta 分配的密度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Beta 分配的 alpha=2、beta=3。求 x=0.5 時的密度值。",
    "given": [
      "\\alpha=2",
      "\\beta=3",
      "x=0.5"
    ],
    "answer": "f(0.5) = 1.5",
    "answerTex": "f(0.5)=\\frac{0.5^{1}(0.5)^{2}}{B(2,3)}=1.5",
    "steps": [
      {
        "title": "計算分子",
        "body": "0.5 的一次方乘 0.5 的平方等於 0.125。",
        "latex": "0.5^{2-1}(1-0.5)^{3-1}=0.125"
      },
      {
        "title": "計算 Beta 函數",
        "body": "B(2,3)=1/12。",
        "latex": "B(2,3)=\\frac{\\Gamma(2)\\Gamma(3)}{\\Gamma(5)}=\\frac{1}{12}"
      },
      {
        "title": "相除",
        "body": "0.125 除以 1/12。",
        "latex": "f(0.5)=\\frac{0.125}{1/12}=1.5"
      }
    ],
    "commonMistakes": "把 alpha、beta 當成平均數與變異數，或把 B(2,3) 算成 1/6。",
    "tags": [
      "Beta",
      "比例"
    ]
  },
  {
    "id": "stat-ex-weibull",
    "formulaId": "stat-formula-weibull",
    "conceptId": "stat-06-05",
    "title": "Weibull 分配的密度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Weibull 分配形狀參數 k=2、尺度參數 lambda=10。求 t=10 時的密度值。",
    "given": [
      "k=2",
      "\\lambda=10",
      "t=10"
    ],
    "answer": "f(10) ≈ 0.0736",
    "answerTex": "f(10)=\\frac{2}{10}\\left(\\frac{10}{10}\\right)e^{-(10/10)^2}\\approx0.0736",
    "steps": [
      {
        "title": "代入 Weibull 密度",
        "body": "t 與 lambda 相等，因此比例為 1。",
        "latex": "f(10)=\\frac{2}{10}(1)^{1}e^{-1}"
      },
      {
        "title": "計算數值",
        "body": "0.2 乘 e 的負一次方。",
        "latex": "=0.2\\times0.3679\\approx0.0736"
      }
    ],
    "commonMistakes": "把 Weibull 當成常態分配，或漏掉尺度參數。",
    "tags": [
      "Weibull",
      "可靠度"
    ]
  },
  {
    "id": "stat-ex-cauchy",
    "formulaId": "stat-formula-cauchy",
    "conceptId": "stat-06-05",
    "title": "Cauchy 分配的密度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Cauchy 分配位置參數 0、尺度參數 2。求 x=2 時的密度值。",
    "given": [
      "\\mu=0",
      "s=2",
      "x=2"
    ],
    "answer": "f(2) ≈ 0.0796",
    "answerTex": "f(2)=\\frac{1}{2\\pi[1+((2-0)/2)^2]}\\approx0.0796",
    "steps": [
      {
        "title": "代入 Cauchy 密度",
        "body": "標準化距離為 1，分母為 2π 乘 2。",
        "latex": "f(2)=\\frac{1}{2\\pi(1+1^2)}"
      },
      {
        "title": "計算數值",
        "body": "分母為 4π。",
        "latex": "=\\frac{1}{4\\pi}\\approx0.0796"
      }
    ],
    "commonMistakes": "用常態密度代入平均數 0、標準差 2，得到 0.1760；Cauchy 不是常態。",
    "tags": [
      "Cauchy",
      "厚尾"
    ]
  },
  {
    "id": "stat-ex-pareto",
    "formulaId": "stat-formula-pareto",
    "conceptId": "stat-06-05",
    "title": "Pareto 分配的密度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Pareto 分配尾指數 alpha=3、最小值 x_m=100。求 x=200 時的密度值。",
    "given": [
      "\\alpha=3",
      "x_m=100",
      "x=200"
    ],
    "answer": "f(200) = 0.001875",
    "answerTex": "f(200)=\\frac{3(100)^3}{(200)^4}=0.001875",
    "steps": [
      {
        "title": "代入 Pareto 密度",
        "body": "分子為 3 乘 100 的三次方，分母為 200 的四次方。",
        "latex": "f(200)=\\frac{3\\times1{,}000{,}000}{1{,}600{,}000{,}000}"
      },
      {
        "title": "化簡",
        "body": "分子 3,000,000 除以分母 1,600,000,000。",
        "latex": "=\\frac{3}{1600}=0.001875"
      }
    ],
    "commonMistakes": "以為 alpha=3 就一定可以用樣本變異數描述風險；Pareto 的動差存在與否取決於 alpha。",
    "tags": [
      "Pareto",
      "極端損失"
    ]
  },
  {
    "id": "stat-ex-t-squared-f",
    "formulaId": "stat-formula-t-squared-f",
    "conceptId": "stat-07-05",
    "title": "t 統計量平方等於 F",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某雙尾 t 檢定的 t 統計量為 2.5，自由度 10。對應的 F 統計量為多少？",
    "given": [
      "t=2.5",
      "\\nu=10"
    ],
    "answer": "F = 6.25",
    "answerTex": "F=T_{10}^2=2.5^2=6.25",
    "steps": [
      {
        "title": "使用 t 平方與 F 的關係",
        "body": "自由度 10 的 t 統計量平方，服從 F(1,10)。",
        "latex": "T_{10}^2\\sim F_{1,10}"
      },
      {
        "title": "平方",
        "body": "2.5 的平方為 6.25。",
        "latex": "F=2.5^2=6.25"
      }
    ],
    "commonMistakes": "直接把 t=2.5 當成 F，忽略平方。",
    "tags": [
      "t 分配",
      "F 分配"
    ]
  },
  {
    "id": "stat-ex-noncentrality",
    "formulaId": "stat-formula-noncentrality",
    "conceptId": "stat-07-05",
    "title": "非中心參數與檢定力",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "單樣本平均數檢定：n=25、真實平均數 105、虛無平均數 100、母體標準差 10。非中心參數為多少？",
    "given": [
      "n=25",
      "\\mu=105",
      "\\mu_0=100",
      "\\sigma=10"
    ],
    "answer": "lambda = 6.25",
    "answerTex": "\\lambda=\\frac{25(105-100)^2}{10^2}=6.25",
    "steps": [
      {
        "title": "套用非中心參數",
        "body": "分子為樣本數乘平均數差的平方，分母為母體變異數。",
        "latex": "\\lambda=\\frac{n(\\mu-\\mu_0)^2}{\\sigma^2}"
      },
      {
        "title": "代入數值",
        "body": "平均數差為 5，平方為 25。",
        "latex": "\\lambda=\\frac{25\\times25}{100}=6.25"
      },
      {
        "title": "用效果大小檢查",
        "body": "效果大小為 5 除以標準誤 2，等於 2.5；平方也是 6.25。",
        "latex": "\\left(\\frac{5}{10/\\sqrt{25}}\\right)^2=2.5^2=6.25"
      }
    ],
    "commonMistakes": "把效果大小 2.5 當成非中心參數，忘記平方。",
    "tags": [
      "非中心參數",
      "檢定力"
    ]
  },
  {
    "id": "stat-ex-bonferroni-fdr",
    "formulaId": "stat-formula-bonferroni-fdr",
    "conceptId": "stat-08-04",
    "title": "Bonferroni 與 BH-FDR",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "進行 m=10 次檢定，整體 alpha=0.05。Bonferroni 的單次門檻是多少？若 p 值由小到大為 0.004、0.009、0.012、0.030、0.040，其餘皆大於 0.040，BH-FDR 控制下可拒絕幾個檢定？",
    "given": [
      "m=10,\\ \\alpha=0.05",
      "p_{(1)}=0.004,\\ p_{(2)}=0.009,\\ p_{(3)}=0.012",
      "p_{(4)}=0.030,\\ p_{(5)}=0.040"
    ],
    "answer": "Bonferroni 門檻 = 0.005；BH 可拒絕 3 個",
    "answerTex": "\\alpha_{\\text{Bonferroni}}=0.005,\\quad i_{\\max}=3",
    "steps": [
      {
        "title": "Bonferroni 門檻",
        "body": "整體 alpha 除以檢定次數。",
        "latex": "\\alpha_{\\text{Bonferroni}}=\\frac{0.05}{10}=0.005"
      },
      {
        "title": "BH 的各名次門檻",
        "body": "第 i 個 p 值的門檻為 i/10 乘 0.05。",
        "latex": "\\frac{i}{10}\\times0.05=(0.005,\\ 0.010,\\ 0.015,\\ 0.020,\\ 0.025,\\ldots)"
      },
      {
        "title": "找最大通過名次",
        "body": "前三個 p 值分別小於 0.005、0.010、0.015；第四個 0.030 已大於 0.020，因此最大 i 為 3。",
        "latex": "p_{(3)}=0.012\\le0.015,\\quad p_{(4)}=0.030>0.020"
      }
    ],
    "commonMistakes": "把 BH 的門檻也用 alpha/m，或看到 p<alpha 就全部拒絕。",
    "tags": [
      "多重比較",
      "Bonferroni",
      "FDR"
    ]
  },
  {
    "id": "stat-ex-wilcoxon-rank",
    "formulaId": "stat-formula-wilcoxon-rank",
    "conceptId": "stat-08-04",
    "title": "Mann-Whitney U 統計量",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Mann-Whitney 檢定中，第一組樣本數 6、第二組 6，第一組秩和 W=48。U 統計量為多少？",
    "given": [
      "n_1=6",
      "n_2=6",
      "W=48"
    ],
    "answer": "U = 27",
    "answerTex": "U=48-\\frac{6(6+1)}{2}=27",
    "steps": [
      {
        "title": "套用秩和換算",
        "body": "U 等於第一組秩和減去 n1(n1+1)/2。",
        "latex": "U=W-\\frac{n_1(n_1+1)}{2}"
      },
      {
        "title": "代入數值",
        "body": "6 乘 7 除以 2 等於 21。",
        "latex": "U=48-21=27"
      }
    ],
    "commonMistakes": "減掉 n1(n1−1)/2=15，或把 Wilcoxon 正秩和 W+ 與 Mann-Whitney W 混用。",
    "tags": [
      "Mann-Whitney",
      "秩和"
    ]
  },
  {
    "id": "stat-ex-kruskal-wallis",
    "formulaId": "stat-formula-kruskal-wallis",
    "conceptId": "stat-08-04",
    "title": "Kruskal-Wallis H 統計量",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "三組各 5 人，總樣本數 15；三組平均秩分別為 4、8、12。Kruskal-Wallis H 統計量為多少？",
    "given": [
      "k=3,\\ n_1=n_2=n_3=5",
      "N=15",
      "\\bar R=(4,8,12)"
    ],
    "answer": "H = 8.00",
    "answerTex": "H=\\frac{12}{15(16)}[5(4-8)^2+5(8-8)^2+5(12-8)^2]=8.00",
    "steps": [
      {
        "title": "計算各組與整體平均秩的差距",
        "body": "整體平均秩為 (15+1)/2=8，三組差距為 −4、0、4。",
        "latex": "\\bar R_i-\\frac{N+1}{2}=(-4,0,4)"
      },
      {
        "title": "加權平方和",
        "body": "每組 5 人，平方和為 5×16+5×0+5×16=160。",
        "latex": "5(16)+5(0)+5(16)=160"
      },
      {
        "title": "乘上前置係數",
        "body": "12 除以 15×16 等於 0.05。",
        "latex": "H=\\frac{12}{240}\\times160=8.00"
      }
    ],
    "commonMistakes": "分母用 N(N−1)，或把 H 當成精確中位數檢定。",
    "tags": [
      "Kruskal-Wallis",
      "無母數"
    ]
  },
  {
    "id": "stat-ex-gaussian-copula",
    "formulaId": "stat-formula-copula",
    "conceptId": "stat-06-05",
    "title": "高斯 Copula 的完全正相依",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "高斯 Copula 中，若兩變數完全正相依（相關係數 1），u1=0.3、u2=0.7。Copula 值 C(0.3,0.7) 為多少？",
    "given": [
      "\\rho=1",
      "u_1=0.3,\\ u_2=0.7"
    ],
    "answer": "C = 0.3",
    "answerTex": "C(0.3,0.7)=\\min(0.3,0.7)=0.3",
    "steps": [
      {
        "title": "完全正相依的 Copula",
        "body": "相關係數為 1 時，Copula 退化為取兩個機率的最小值。",
        "latex": "C(u_1,u_2)=\\min(u_1,u_2)"
      },
      {
        "title": "代入數值",
        "body": "0.3 與 0.7 的最小值為 0.3。",
        "latex": "C(0.3,0.7)=0.3"
      }
    ],
    "commonMistakes": "把兩個機率相乘得到 0.21；那是獨立 Copula，不是完全正相依。",
    "tags": [
      "Copula",
      "相依結構"
    ]
  },
  {
    "id": "stat-ex-chi-square-independence",
    "formulaId": "stat-formula-chi-square-independence",
    "conceptId": "stat-08-02",
    "title": "卡方獨立性的期望次數與自由度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "2×3 列聯表：第一列合計 60、第二列 40；第一欄合計 30、第二欄 40、第三欄 30；總樣本 100。求第一列第一欄的期望次數與獨立性檢定自由度。",
    "given": [
      "R_1=60,\\ R_2=40",
      "C_1=30,\\ C_2=40,\\ C_3=30",
      "n=100"
    ],
    "answer": "E11 = 18；df = 2",
    "answerTex": "E_{11}=\\frac{60\\times30}{100}=18,\\quad \\mathrm{df}=(2-1)(3-1)=2",
    "steps": [
      {
        "title": "計算期望次數",
        "body": "列合計乘欄合計，再除以總樣本數。",
        "latex": "E_{11}=\\frac{R_1C_1}{n}=\\frac{60\\times30}{100}=18"
      },
      {
        "title": "計算自由度",
        "body": "列數減 1 乘欄數減 1。",
        "latex": "\\mathrm{df}=(r-1)(c-1)=(2-1)(3-1)=2"
      }
    ],
    "commonMistakes": "自由度算成 rc−1=5，或用觀察次數取代期望次數。",
    "tags": [
      "卡方獨立性",
      "期望次數"
    ]
  }
];
