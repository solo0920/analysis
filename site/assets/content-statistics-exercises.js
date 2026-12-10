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
  },
  {
    "id": "stat-ex-arithmetic-mean",
    "formulaId": "stat-formula-arithmetic-mean",
    "conceptId": "stat-02-01",
    "title": "算術平均數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某股票五個交易日的報酬率為 4%、6%、8%、10%、12%。算術平均報酬率為多少？",
    "given": [
      "x=(4\\%,\\ 6\\%,\\ 8\\%,\\ 10\\%,\\ 12\\%)",
      "n=5"
    ],
    "answer": "平均報酬率 = 8%",
    "answerTex": "\\bar{x}=\\frac{4+6+8+10+12}{5}\\%=8\\%",
    "steps": [
      {
        "title": "加總觀察值",
        "body": "五期報酬率合計為 40%。",
        "latex": "\\sum x_i=4+6+8+10+12=40\\%"
      },
      {
        "title": "除以期數",
        "body": "40% 除以 5 期。",
        "latex": "\\bar{x}=\\frac{40\\%}{5}=8\\%"
      }
    ],
    "commonMistakes": "把算術平均 8% 當成五期複利後的實際年化報酬；多期成長應使用幾何平均。",
    "tags": [
      "算術平均",
      "報酬率"
    ]
  },
  {
    "id": "stat-ex-sample-variance",
    "formulaId": "stat-formula-sample-variance",
    "conceptId": "stat-02-02",
    "title": "樣本變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本資料為 2、4、6、8。樣本變異數為多少？",
    "given": [
      "x=(2,\\ 4,\\ 6,\\ 8)",
      "n=4"
    ],
    "answer": "樣本變異數 = 6.67",
    "answerTex": "s^2=\\frac{20}{4-1}=6.67",
    "steps": [
      {
        "title": "先算樣本平均",
        "body": "四個數合計 20，平均為 5。",
        "latex": "\\bar{x}=\\frac{2+4+6+8}{4}=5"
      },
      {
        "title": "計算離差平方和",
        "body": "離差為 -3、-1、1、3，平方和為 20。",
        "latex": "\\sum(x_i-\\bar{x})^2=9+1+1+9=20"
      },
      {
        "title": "除以 n−1",
        "body": "樣本變異數分母為 3。",
        "latex": "s^2=\\frac{20}{3}\\approx6.67"
      }
    ],
    "commonMistakes": "分母誤用 n=4，得到 5；樣本變異數應使用 n−1。",
    "tags": [
      "樣本變異數",
      "n-1"
    ]
  },
  {
    "id": "stat-ex-cv",
    "formulaId": "stat-formula-cv",
    "conceptId": "stat-02-02",
    "title": "變異係數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某資產平均報酬率為 50%，報酬率標準差為 10%。變異係數為多少？",
    "given": [
      "\\bar{x}=50\\%",
      "s=10\\%"
    ],
    "answer": "CV = 0.20（20%）",
    "answerTex": "CV=\\frac{10\\%}{50\\%}=0.20",
    "steps": [
      {
        "title": "套用變異係數",
        "body": "標準差除以平均數。",
        "latex": "CV=\\frac{s}{\\bar{x}}"
      },
      {
        "title": "代入數值",
        "body": "10% 除以 50%。",
        "latex": "CV=\\frac{0.10}{0.50}=0.20"
      }
    ],
    "commonMistakes": "用變異數 100% 除以平均數，得到 2；CV 的分子是標準差。",
    "tags": [
      "變異係數",
      "相對風險"
    ]
  },
  {
    "id": "stat-ex-geometric-mean",
    "formulaId": "stat-formula-geometric-mean",
    "conceptId": "stat-02-03",
    "title": "幾何平均成長率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某投資連續三年報酬率為 20%、-10%、5%。幾何平均年報酬率約為多少？",
    "given": [
      "g=(20\\%,\\ -10\\%,\\ 5\\%)",
      "n=3"
    ],
    "answer": "幾何平均 ≈ 4.28%",
    "answerTex": "\\bar{g}=(1.20\\times0.90\\times1.05)^{1/3}-1\\approx4.28\\%",
    "steps": [
      {
        "title": "計算成長因子乘積",
        "body": "三期的成長因子分別為 1.20、0.90、1.05。",
        "latex": "1.20\\times0.90\\times1.05=1.134"
      },
      {
        "title": "開三次方",
        "body": "1.134 的三次方根約為 1.0428。",
        "latex": "1.134^{1/3}\\approx1.0428"
      },
      {
        "title": "減 1 轉成報酬率",
        "body": "幾何平均約為 4.28%。",
        "latex": "\\bar{g}=1.0428-1=4.28\\%"
      }
    ],
    "commonMistakes": "直接用算術平均 (20−10+5)/3=5%，忽略複利效果。",
    "tags": [
      "幾何平均",
      "複利"
    ]
  },
  {
    "id": "stat-ex-z-score",
    "formulaId": "stat-formula-z-score",
    "conceptId": "stat-06-02",
    "title": "Z 分數標準化",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某觀察值為 85，母體平均數 70、母體標準差 10。Z 分數為多少？",
    "given": [
      "x=85",
      "\\mu=70",
      "\\sigma=10"
    ],
    "answer": "Z = 1.5",
    "answerTex": "Z=\\frac{85-70}{10}=1.5",
    "steps": [
      {
        "title": "計算離差",
        "body": "觀察值比平均數高 15。",
        "latex": "85-70=15"
      },
      {
        "title": "除以標準差",
        "body": "15 除以 10。",
        "latex": "Z=\\frac{15}{10}=1.5"
      }
    ],
    "commonMistakes": "把 Z=1.5 直接當成 1.5% 或機率；Z 是距離平均數幾個標準差。",
    "tags": [
      "Z 分數",
      "標準化"
    ]
  },
  {
    "id": "stat-ex-bayes",
    "formulaId": "stat-formula-bayes",
    "conceptId": "stat-04-02",
    "title": "貝氏定理：檢測後機率",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "某疾病盛行率 2%，檢測敏感度 90%，偽陽性率 10%。若檢測結果為陽性，真正罹病的機率約為多少？",
    "given": [
      "P(A)=0.02",
      "P(B\\mid A)=0.90",
      "P(B\\mid A^c)=0.10"
    ],
    "answer": "P(A|B) ≈ 15.5%",
    "answerTex": "P(A\\mid B)=\\frac{0.90\\times0.02}{0.90\\times0.02+0.10\\times0.98}\\approx15.5\\%",
    "steps": [
      {
        "title": "計算陽性總機率",
        "body": "真陽性加上偽陽性。",
        "latex": "P(B)=0.90(0.02)+0.10(0.98)=0.018+0.098=0.116"
      },
      {
        "title": "套用貝氏定理",
        "body": "真陽性機率除以陽性總機率。",
        "latex": "P(A\\mid B)=\\frac{0.018}{0.116}\\approx0.155"
      }
    ],
    "commonMistakes": "直接把敏感度 90% 當成罹病機率，或把 P(A|B) 與 P(B|A) 顛倒。",
    "tags": [
      "貝氏定理",
      "後驗機率"
    ]
  },
  {
    "id": "stat-ex-expected-value",
    "formulaId": "stat-formula-expected-value",
    "conceptId": "stat-04-03",
    "title": "離散型期望值",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "隨機變數 X 的分配為：X=0 機率 0.5、X=1 機率 0.3、X=2 機率 0.2。期望值為多少？",
    "given": [
      "P(X=0)=0.5",
      "P(X=1)=0.3",
      "P(X=2)=0.2"
    ],
    "answer": "E(X) = 0.7",
    "answerTex": "E(X)=0(0.5)+1(0.3)+2(0.2)=0.7",
    "steps": [
      {
        "title": "數值乘上機率",
        "body": "三個可能值分別乘上對應機率。",
        "latex": "0\\times0.5+1\\times0.3+2\\times0.2"
      },
      {
        "title": "加總",
        "body": "0 加 0.3 加 0.4。",
        "latex": "E(X)=0.7"
      }
    ],
    "commonMistakes": "選機率最高的 X=0 當期望值；期望值是加權平均。",
    "tags": [
      "期望值",
      "離散分配"
    ]
  },
  {
    "id": "stat-ex-variance-random-variable",
    "formulaId": "stat-formula-variance-random-variable",
    "conceptId": "stat-04-03",
    "title": "隨機變數變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "延續上一題：X=0、1、2 的機率分別為 0.5、0.3、0.2。隨機變數變異數為多少？",
    "given": [
      "E(X)=0.7",
      "E(X^2)=0(0.5)+1(0.3)+4(0.2)=1.1"
    ],
    "answer": "Var(X) = 0.61",
    "answerTex": "\\operatorname{Var}(X)=1.1-(0.7)^2=0.61",
    "steps": [
      {
        "title": "使用二階動差公式",
        "body": "變異數等於平方的期望值減去期望值平方。",
        "latex": "\\operatorname{Var}(X)=E(X^2)-[E(X)]^2"
      },
      {
        "title": "代入數值",
        "body": "1.1 減 0.49。",
        "latex": "=1.1-0.49=0.61"
      }
    ],
    "commonMistakes": "忘記減去 E(X) 的平方，直接把 E(X 平方)=1.1 當成變異數。",
    "tags": [
      "變異數",
      "二階動差"
    ]
  },
  {
    "id": "stat-ex-covariance",
    "formulaId": "stat-formula-covariance",
    "conceptId": "stat-05-01",
    "title": "共變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "四個等機率情境的 (X,Y) 為 (1,2)、(2,3)、(3,5)、(4,6)。共變異數為多少？",
    "given": [
      "(X,Y)=(1,2),(2,3),(3,5),(4,6)",
      "P=0.25"
    ],
    "answer": "Cov(X,Y) = 1.75",
    "answerTex": "\\operatorname{Cov}(X,Y)=1.75",
    "steps": [
      {
        "title": "計算平均數",
        "body": "X 平均 2.5，Y 平均 4。",
        "latex": "\\bar X=2.5,\\ \\bar Y=4"
      },
      {
        "title": "計算交叉離差平均",
        "body": "四組交叉離差為 3、0.5、0.5、3，平均 1.75。",
        "latex": "\\operatorname{Cov}(X,Y)=\\frac{3+0.5+0.5+3}{4}=1.75"
      }
    ],
    "commonMistakes": "把共變異數 1.75 當成相關係數；共變異數有單位，大小不能用來判斷相關強度。",
    "tags": [
      "共變異數",
      "聯合分配"
    ]
  },
  {
    "id": "stat-ex-correlation",
    "formulaId": "stat-formula-correlation",
    "conceptId": "stat-05-02",
    "title": "相關係數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "已知 X、Y 的共變異數 1.75，X 變異數 1.25、Y 變異數 2.5。相關係數約為多少？",
    "given": [
      "\\operatorname{Cov}(X,Y)=1.75",
      "\\sigma_X^2=1.25,\\ \\sigma_Y^2=2.5"
    ],
    "answer": "ρ ≈ 0.99",
    "answerTex": "\\rho=\\frac{1.75}{\\sqrt{1.25\\times2.5}}\\approx0.99",
    "steps": [
      {
        "title": "計算標準差",
        "body": "X 標準差約 1.118，Y 標準差約 1.581。",
        "latex": "\\sigma_X=\\sqrt{1.25},\\quad \\sigma_Y=\\sqrt{2.5}"
      },
      {
        "title": "共變異數除以標準差乘積",
        "body": "分母約 1.768。",
        "latex": "\\rho=\\frac{1.75}{1.118\\times1.581}\\approx0.99"
      }
    ],
    "commonMistakes": "直接把共變異數 1.75 當成相關係數，得到超過 1 的值。",
    "tags": [
      "相關係數",
      "標準化"
    ]
  },
  {
    "id": "stat-ex-two-asset-portfolio-variance",
    "formulaId": "stat-formula-two-asset-portfolio-variance",
    "conceptId": "stat-05-03",
    "title": "兩資產組合變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "A、B 兩資產權重各 60%、40%，標準差 20%、10%，相關係數 0.3。組合變異數與標準差為多少？",
    "given": [
      "w_A=0.6,\\ w_B=0.4",
      "\\sigma_A=0.20,\\ \\sigma_B=0.10",
      "\\rho=0.3"
    ],
    "answer": "組合變異數 0.01888；標準差 13.74%",
    "answerTex": "\\sigma_p^2=0.01888,\\quad \\sigma_p\\approx13.74\\%",
    "steps": [
      {
        "title": "代入兩資產組合變異數",
        "body": "包含兩個加權變異數與一個交叉項。",
        "latex": "\\sigma_p^2=(0.6)^2(0.2)^2+(0.4)^2(0.1)^2+2(0.6)(0.4)(0.3)(0.2)(0.1)"
      },
      {
        "title": "整理變異數",
        "body": "0.0144 加 0.0016 加 0.00288。",
        "latex": "\\sigma_p^2=0.01888"
      },
      {
        "title": "開根號",
        "body": "組合標準差約 13.74%。",
        "latex": "\\sigma_p=\\sqrt{0.01888}\\approx0.1374"
      }
    ],
    "commonMistakes": "只加總個別加權變異數 0.016，漏掉共變異數交叉項。",
    "tags": [
      "投資組合",
      "分散效果"
    ]
  },
  {
    "id": "stat-ex-mvp-weights",
    "formulaId": "stat-formula-mvp-weights",
    "conceptId": "stat-05-04",
    "title": "最小變異數組合權重",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "A、B 標準差 20%、10%，相關係數 0.3。兩資產最小變異數組合的權重為多少？",
    "given": [
      "\\sigma_A=0.20,\\ \\sigma_B=0.10",
      "\\rho=0.3"
    ],
    "answer": "wA ≈ 10.53%；wB ≈ 89.47%",
    "answerTex": "w_A=\\frac{0.01-0.006}{0.04+0.01-0.012}\\approx10.53\\%",
    "steps": [
      {
        "title": "套用 MVP 權重",
        "body": "分子為 B 變異數減相關係數乘兩標準差乘積。",
        "latex": "w_A=\\frac{\\sigma_B^2-\\rho\\sigma_A\\sigma_B}{\\sigma_A^2+\\sigma_B^2-2\\rho\\sigma_A\\sigma_B}"
      },
      {
        "title": "代入數值",
        "body": "分子 0.004，分母 0.038。",
        "latex": "w_A=\\frac{0.004}{0.038}\\approx0.1053"
      },
      {
        "title": "計算 B 權重",
        "body": "權重和為 1。",
        "latex": "w_B=1-0.1053=0.8947"
      }
    ],
    "commonMistakes": "把最小變異數組合當成最大報酬組合，或直接使用 50/50。",
    "tags": [
      "MVP",
      "最適權重"
    ]
  },
  {
    "id": "stat-ex-binomial",
    "formulaId": "stat-formula-binomial",
    "conceptId": "stat-06-01",
    "title": "二項分配",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "5 次獨立試驗，每次成功機率 0.4。剛好成功 2 次的機率為多少？",
    "given": [
      "n=5,\\ k=2,\\ p=0.4"
    ],
    "answer": "P ≈ 0.3456",
    "answerTex": "P(X=2)=\\binom{5}{2}(0.4)^2(0.6)^3=0.3456",
    "steps": [
      {
        "title": "組合數",
        "body": "5 次中選 2 次成功。",
        "latex": "\\binom{5}{2}=10"
      },
      {
        "title": "乘上成功與失敗機率",
        "body": "成功兩次、失敗三次。",
        "latex": "10\\times(0.4)^2\\times(0.6)^3=10\\times0.16\\times0.216=0.3456"
      }
    ],
    "commonMistakes": "忘記組合數，或把成功與失敗的次數顛倒。",
    "tags": [
      "二項分配",
      "獨立試驗"
    ]
  },
  {
    "id": "stat-ex-poisson",
    "formulaId": "stat-formula-poisson",
    "conceptId": "stat-06-01",
    "title": "Poisson 分配",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某事件平均每小時發生 3 次。下一小時剛好發生 2 次的機率約為多少？",
    "given": [
      "\\lambda=3,\\ k=2"
    ],
    "answer": "P ≈ 0.2240",
    "answerTex": "P(X=2)=\\frac{3^2e^{-3}}{2!}\\approx0.2240",
    "steps": [
      {
        "title": "套用 Poisson 公式",
        "body": "平均次數的 k 次方乘 e 的負平均次數，再除以 k!。",
        "latex": "P(X=k)=\\frac{\\lambda^ke^{-\\lambda}}{k!}"
      },
      {
        "title": "代入數值",
        "body": "9 乘 e 的負三次方，再除以 2。",
        "latex": "P(X=2)=\\frac{9\\times0.0498}{2}\\approx0.2240"
      }
    ],
    "commonMistakes": "忘記除以 k!，或把平均次數 λ 當成固定會發生的次數。",
    "tags": [
      "Poisson",
      "稀有事件"
    ]
  },
  {
    "id": "stat-ex-lognormal-mean",
    "formulaId": "stat-formula-lognormal-mean",
    "conceptId": "stat-06-03",
    "title": "對數常態平均數與中位數",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "若 ln X 服從常態分配，平均數 0.1、標準差 0.2。X 的平均數與中位數約為多少？",
    "given": [
      "\\mu=0.1,\\ \\sigma=0.2"
    ],
    "answer": "平均數 ≈ 1.1275；中位數 ≈ 1.1052",
    "answerTex": "E(X)=e^{0.1+0.02}\\approx1.1275,\\quad \\mathrm{Median}(X)=e^{0.1}\\approx1.1052",
    "steps": [
      {
        "title": "計算平均數",
        "body": "對數常態平均數為 exp(μ + σ 平方 / 2)。",
        "latex": "E(X)=e^{0.1+0.2^2/2}=e^{0.12}\\approx1.1275"
      },
      {
        "title": "計算中位數",
        "body": "中位數為 exp(μ)。",
        "latex": "\\mathrm{Median}(X)=e^{0.1}\\approx1.1052"
      }
    ],
    "commonMistakes": "把 μ=0.1 直接當成 X 的平均數；μ 是對數尺度的平均數。",
    "tags": [
      "對數常態",
      "平均數"
    ]
  },
  {
    "id": "stat-ex-sampling-standard-error",
    "formulaId": "stat-formula-sampling-standard-error",
    "conceptId": "stat-07-01",
    "title": "樣本平均數的標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "母體標準差 12，樣本數 36。樣本平均數的標準誤為多少？",
    "given": [
      "\\sigma=12",
      "n=36"
    ],
    "answer": "SE = 2",
    "answerTex": "\\mathrm{SE}(\\bar X)=\\frac{12}{\\sqrt{36}}=2",
    "steps": [
      {
        "title": "套用標準誤公式",
        "body": "母體標準差除以根號樣本數。",
        "latex": "\\mathrm{SE}(\\bar X)=\\frac{\\sigma}{\\sqrt{n}}"
      },
      {
        "title": "代入數值",
        "body": "根號 36 等於 6。",
        "latex": "\\mathrm{SE}=\\frac{12}{6}=2"
      }
    ],
    "commonMistakes": "把母體標準差 12 直接當成標準誤，或忘記開根號。",
    "tags": [
      "標準誤",
      "抽樣分配"
    ]
  },
  {
    "id": "stat-ex-confidence-interval-mean",
    "formulaId": "stat-formula-confidence-interval-mean",
    "conceptId": "stat-07-04",
    "title": "母體平均數信賴區間（σ 已知）",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本平均數 50，母體標準差 10，樣本數 25。95% 信賴區間為多少？",
    "given": [
      "\\bar x=50,\\ \\sigma=10,\\ n=25",
      "Z_{0.025}=1.96"
    ],
    "answer": "95% CI = [46.08, 53.92]",
    "answerTex": "50\\pm1.96\\times\\frac{10}{\\sqrt{25}}=[46.08,\\ 53.92]",
    "steps": [
      {
        "title": "計算標準誤",
        "body": "10 除以根號 25。",
        "latex": "\\mathrm{SE}=\\frac{10}{5}=2"
      },
      {
        "title": "計算誤差範圍",
        "body": "1.96 乘標準誤。",
        "latex": "ME=1.96\\times2=3.92"
      },
      {
        "title": "加減誤差範圍",
        "body": "50 加減 3.92。",
        "latex": "[50-3.92,\\ 50+3.92]=[46.08,\\ 53.92]"
      }
    ],
    "commonMistakes": "母體標準差已知卻使用 t 臨界值，或忘記除以根號 n。",
    "tags": [
      "信賴區間",
      "Z 區間"
    ]
  },
  {
    "id": "stat-ex-confidence-interval-mean-t",
    "formulaId": "stat-formula-confidence-interval-mean-t",
    "conceptId": "stat-07-04",
    "title": "母體平均數信賴區間（σ 未知）",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本平均數 50，樣本標準差 10，樣本數 16。95% 信賴區間約為多少？",
    "given": [
      "\\bar x=50,\\ s=10,\\ n=16",
      "t_{0.025,15}=2.131"
    ],
    "answer": "95% CI ≈ [44.67, 55.33]",
    "answerTex": "50\\pm2.131\\times\\frac{10}{\\sqrt{16}}\\approx[44.67,\\ 55.33]",
    "steps": [
      {
        "title": "計算標準誤",
        "body": "10 除以根號 16。",
        "latex": "\\mathrm{SE}=\\frac{10}{4}=2.5"
      },
      {
        "title": "計算誤差範圍",
        "body": "t 臨界值 2.131 乘標準誤。",
        "latex": "ME=2.131\\times2.5=5.3275"
      },
      {
        "title": "加減誤差範圍",
        "body": "50 加減 5.33。",
        "latex": "[44.67,\\ 55.33]"
      }
    ],
    "commonMistakes": "自由度誤用 n=16，或母體標準差未知仍使用 1.96。",
    "tags": [
      "信賴區間",
      "t 分配"
    ]
  },
  {
    "id": "stat-ex-sample-size-mean",
    "formulaId": "stat-formula-sample-size-mean",
    "conceptId": "stat-07-04",
    "title": "平均數所需樣本數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "希望在 95% 信賴水準下，把平均數的誤差範圍控制在 2 以內。母體標準差 10，至少需要多少樣本？",
    "given": [
      "Z_{0.025}=1.96",
      "\\sigma=10,\\ ME=2"
    ],
    "answer": "至少 97 個樣本",
    "answerTex": "n=\\left(\\frac{1.96\\times10}{2}\\right)^2=96.04\\rightarrow97",
    "steps": [
      {
        "title": "套用樣本數公式",
        "body": "臨界值乘標準差除以誤差範圍，再平方。",
        "latex": "n=\\left(\\frac{Z_{\\alpha/2}\\sigma}{ME}\\right)^2"
      },
      {
        "title": "代入數值",
        "body": "1.96 乘 10 除以 2 等於 9.8。",
        "latex": "n=(9.8)^2=96.04"
      },
      {
        "title": "無條件進位",
        "body": "樣本數必須是整數，因此取 97。",
        "latex": "n=97"
      }
    ],
    "commonMistakes": "把 96.04 直接捨去成 96；樣本數不足會使誤差範圍超過要求。",
    "tags": [
      "樣本數",
      "誤差範圍"
    ]
  },
  {
    "id": "stat-ex-z-test",
    "formulaId": "stat-formula-z-test",
    "conceptId": "stat-08-01",
    "title": "母體平均數 Z 檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本平均數 54，虛無假設平均數 50，母體標準差 10，樣本數 25。Z 檢定統計量為多少？",
    "given": [
      "\\bar x=54,\\ \\mu_0=50,\\ \\sigma=10,\\ n=25"
    ],
    "answer": "Z = 2.00",
    "answerTex": "Z=\\frac{54-50}{10/\\sqrt{25}}=2.00",
    "steps": [
      {
        "title": "計算標準誤",
        "body": "10 除以根號 25。",
        "latex": "\\frac{10}{\\sqrt{25}}=2"
      },
      {
        "title": "計算 Z",
        "body": "平均數差 4 除以標準誤 2。",
        "latex": "Z=\\frac{4}{2}=2.00"
      }
    ],
    "commonMistakes": "分母直接用 σ=10，忘記除以根號 n。",
    "tags": [
      "Z 檢定",
      "假設檢定"
    ]
  },
  {
    "id": "stat-ex-ols-slope",
    "formulaId": "stat-formula-ols-slope",
    "conceptId": "stat-09-01",
    "title": "OLS 斜率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "資料為 (1,3)、(2,5)、(3,7)、(4,9)。以 OLS 估計迴歸斜率。",
    "given": [
      "x=(1,2,3,4)",
      "y=(3,5,7,9)"
    ],
    "answer": "斜率 = 2.0",
    "answerTex": "\\hat\\beta_1=\\frac{10}{5}=2.0",
    "steps": [
      {
        "title": "計算平均數",
        "body": "x 平均 2.5，y 平均 6。",
        "latex": "\\bar x=2.5,\\ \\bar y=6"
      },
      {
        "title": "計算分子與分母",
        "body": "交叉離差和為 10，x 離差平方和為 5。",
        "latex": "\\sum(x_i-\\bar x)(y_i-\\bar y)=10,\\quad \\sum(x_i-\\bar x)^2=5"
      },
      {
        "title": "相除",
        "body": "斜率等於 2。",
        "latex": "\\hat\\beta_1=\\frac{10}{5}=2.0"
      }
    ],
    "commonMistakes": "把相關係數當成斜率；斜率有單位，且不等於相關係數。",
    "tags": [
      "OLS",
      "迴歸斜率"
    ]
  },
  {
    "id": "stat-ex-r-squared",
    "formulaId": "stat-formula-r-squared",
    "conceptId": "stat-09-02",
    "title": "R 平方",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "迴歸的殘差平方和 SSE=40，總平方和 SST=200。R 平方為多少？",
    "given": [
      "SSE=40",
      "SST=200"
    ],
    "answer": "R 平方 = 0.80",
    "answerTex": "R^2=1-\\frac{40}{200}=0.80",
    "steps": [
      {
        "title": "計算未被解釋比例",
        "body": "SSE 除以 SST。",
        "latex": "\\frac{SSE}{SST}=\\frac{40}{200}=0.20"
      },
      {
        "title": "用 1 減去",
        "body": "模型解釋了 80% 的總變異。",
        "latex": "R^2=1-0.20=0.80"
      }
    ],
    "commonMistakes": "把 SSE/SST=0.20 當成 R 平方，或忘記用 1 減。",
    "tags": [
      "R 平方",
      "配適度"
    ]
  },
  {
    "id": "stat-ex-residual-se",
    "formulaId": "stat-formula-residual-se",
    "conceptId": "stat-09-02",
    "title": "殘差標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "簡單迴歸有 12 個樣本，殘差平方和 SSE=40。殘差標準誤為多少？",
    "given": [
      "n=12",
      "SSE=40"
    ],
    "answer": "se = 2.00",
    "answerTex": "s_e=\\sqrt{\\frac{40}{12-2}}=2.00",
    "steps": [
      {
        "title": "確認自由度",
        "body": "簡單迴歸估計截距與斜率，殘差自由度為 n−2=10。",
        "latex": "df=n-2=10"
      },
      {
        "title": "計算殘差標準誤",
        "body": "SSE 除以自由度後開根號。",
        "latex": "s_e=\\sqrt{\\frac{40}{10}}=\\sqrt{4}=2.00"
      }
    ],
    "commonMistakes": "分母用 n=12 或 n−1=11；簡單迴歸的殘差自由度是 n−2。",
    "tags": [
      "殘差標準誤",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-beta-coefficient",
    "formulaId": "stat-formula-beta",
    "conceptId": "stat-09-03",
    "title": "Beta 係數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某資產與市場報酬的共變異數為 0.018，市場報酬變異數為 0.012。Beta 為多少？",
    "given": [
      "\\operatorname{Cov}(R_i,R_M)=0.018",
      "\\operatorname{Var}(R_M)=0.012"
    ],
    "answer": "Beta = 1.50",
    "answerTex": "\\beta_i=\\frac{0.018}{0.012}=1.50",
    "steps": [
      {
        "title": "套用 Beta 公式",
        "body": "資產與市場共變異數除以市場變異數。",
        "latex": "\\beta_i=\\frac{\\operatorname{Cov}(R_i,R_M)}{\\operatorname{Var}(R_M)}"
      },
      {
        "title": "代入數值",
        "body": "0.018 除以 0.012。",
        "latex": "\\beta_i=1.50"
      }
    ],
    "commonMistakes": "把 Beta 當成總風險，或把分子分母顛倒。Beta 只衡量系統風險。",
    "tags": [
      "Beta",
      "系統風險"
    ]
  },
  {
    "id": "stat-ex-capm",
    "formulaId": "stat-formula-capm",
    "conceptId": "stat-09-03",
    "title": "CAPM 期望報酬",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "無風險利率 2%，市場期望報酬 10%，某資產 Beta 1.2。CAPM 期望報酬為多少？",
    "given": [
      "R_f=2\\%",
      "E(R_M)=10\\%",
      "\\beta_i=1.2"
    ],
    "answer": "E(Ri) = 11.6%",
    "answerTex": "E(R_i)=2\\%+1.2(10\\%-2\\%)=11.6\\%",
    "steps": [
      {
        "title": "計算市場風險溢酬",
        "body": "市場報酬減無風險利率。",
        "latex": "E(R_M)-R_f=10\\%-2\\%=8\\%"
      },
      {
        "title": "乘上 Beta 再加無風險利率",
        "body": "1.2 乘 8% 等於 9.6%。",
        "latex": "E(R_i)=2\\%+1.2\\times8\\%=11.6\\%"
      }
    ],
    "commonMistakes": "只用 Beta 乘市場報酬得到 12%，忘記加無風險利率或減無風險利率。",
    "tags": [
      "CAPM",
      "期望報酬"
    ]
  },
  {
    "id": "stat-ex-var-normal",
    "formulaId": "stat-formula-var-normal",
    "conceptId": "stat-12-01",
    "title": "常態參數法 VaR",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合價值 100 萬元，報酬率標準差 2%，平均報酬率假設為 0。95% 一日 VaR 為多少？",
    "given": [
      "V_0=1{,}000{,}000",
      "\\sigma=2\\%",
      "\\mu=0",
      "z_{0.95}=1.645"
    ],
    "answer": "VaR ≈ 32,900 元",
    "answerTex": "VaR=1{,}000{,}000\\times1.645\\times2\\%=32{,}900",
    "steps": [
      {
        "title": "套用常態 VaR",
        "body": "組合價值乘上 z 值與標準差。",
        "latex": "VaR=V_0z_\\alpha\\sigma"
      },
      {
        "title": "代入數值",
        "body": "100 萬乘 1.645 乘 0.02。",
        "latex": "VaR=1{,}000{,}000\\times1.645\\times0.02=32{,}900"
      }
    ],
    "commonMistakes": "把 VaR 當成最大可能損失，或使用 1.96 當成 95% 的 z 值。",
    "tags": [
      "VaR",
      "常態假設"
    ]
  },
  {
    "id": "stat-ex-portfolio-var",
    "formulaId": "stat-formula-portfolio-var",
    "conceptId": "stat-12-01",
    "title": "投資組合參數法 VaR",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "組合價值 100 萬元，A、B 權重 60%、40%，標準差 20%、10%，相關係數 0.3。平均報酬為 0、95% z=1.645，組合 VaR 約為多少？",
    "given": [
      "V_0=1{,}000{,}000",
      "w_A=0.6,\\ w_B=0.4",
      "\\sigma_A=0.20,\\ \\sigma_B=0.10,\\ \\rho=0.3"
    ],
    "answer": "組合 VaR ≈ 226,000 元",
    "answerTex": "VaR_p=1{,}000{,}000\\times1.645\\times0.1374\\approx226{,}000",
    "steps": [
      {
        "title": "先算組合標準差",
        "body": "由兩資產組合變異數得到標準差約 13.74%。",
        "latex": "\\sigma_p=\\sqrt{0.01888}\\approx0.1374"
      },
      {
        "title": "套用組合 VaR",
        "body": "組合價值乘 z 值與組合標準差。",
        "latex": "VaR_p=1{,}000{,}000\\times1.645\\times0.1374"
      },
      {
        "title": "計算結果",
        "body": "約 22.6 萬元。",
        "latex": "VaR_p\\approx226{,}000"
      }
    ],
    "commonMistakes": "把個別資產 VaR 直接相加，忽略分散效果；分散後組合 VaR 應低於個別 VaR 之和。",
    "tags": [
      "組合 VaR",
      "分散效果"
    ]
  },
  {
    "id": "stat-ex-expected-shortfall",
    "formulaId": "stat-formula-expected-shortfall",
    "conceptId": "stat-12-02",
    "title": "Expected Shortfall 的定義",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "損失分配：92% 機率損失 0、5% 機率損失 10 萬元、3% 機率損失 40 萬元。95% VaR 與 ES 各為多少？",
    "given": [
      "P(L=0)=0.92",
      "P(L=10)=0.05",
      "P(L=40)=0.03"
    ],
    "answer": "VaR95 = 10 萬元；ES95 = 40 萬元",
    "answerTex": "VaR_{95}=10,\\quad ES_{95}=E[L\\mid L>10]=40",
    "steps": [
      {
        "title": "找 95% 損失分位數",
        "body": "累積機率到 10 萬元已達 97%，因此 VaR 門檻為 10 萬元。",
        "latex": "P(L\\le10)=0.97\\ge0.95"
      },
      {
        "title": "計算超過 VaR 的條件期望",
        "body": "超過 10 萬元的損失只有 40 萬元。",
        "latex": "ES_{95}=E[L\\mid L>10]=40"
      }
    ],
    "commonMistakes": "把 ES 當成 VaR 加上固定緩衝；ES 是超過 VaR 後的平均損失。",
    "tags": [
      "Expected Shortfall",
      "尾端風險"
    ]
  },
  {
    "id": "stat-ex-sqrt-time",
    "formulaId": "stat-formula-sqrt-time",
    "conceptId": "stat-12-02",
    "title": "時間平方根法則",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某組合一日 95% VaR 為 100 萬元。假設報酬獨立同分布，10 日 VaR 約為多少？",
    "given": [
      "VaR_1=1{,}000{,}000",
      "t=10"
    ],
    "answer": "10 日 VaR ≈ 316.2 萬元",
    "answerTex": "VaR_{10}=100\\times\\sqrt{10}\\approx316.2\\text{ 萬元}",
    "steps": [
      {
        "title": "套用平方根法則",
        "body": "多日 VaR 等於一日 VaR 乘上根號天數。",
        "latex": "VaR_t=VaR_1\\sqrt{t}"
      },
      {
        "title": "代入數值",
        "body": "根號 10 約 3.162。",
        "latex": "VaR_{10}=100\\times3.162\\approx316.2"
      }
    ],
    "commonMistakes": "把一日 VaR 直接乘 10，得到 1,000 萬元；平方根法則下風險隨根號時間成長。",
    "tags": [
      "平方根法則",
      "持有期間"
    ]
  },
  {
    "id": "stat-ex-sharpe",
    "formulaId": "stat-formula-sharpe",
    "conceptId": "stat-12-03",
    "title": "Sharpe Ratio",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合期望報酬 12%，無風險利率 2%，報酬標準差 15%。Sharpe Ratio 為多少？",
    "given": [
      "E(R_p)=12\\%",
      "R_f=2\\%",
      "\\sigma_p=15\\%"
    ],
    "answer": "Sharpe = 0.67",
    "answerTex": "S_p=\\frac{12\\%-2\\%}{15\\%}\\approx0.67",
    "steps": [
      {
        "title": "計算超額報酬",
        "body": "12% 減 2%。",
        "latex": "12\\%-2\\%=10\\%"
      },
      {
        "title": "除以標準差",
        "body": "10% 除以 15%。",
        "latex": "S_p=\\frac{10\\%}{15\\%}=0.6667"
      }
    ],
    "commonMistakes": "分母用 Beta 而不是標準差；Sharpe 衡量每單位總風險的超額報酬。",
    "tags": [
      "Sharpe",
      "績效指標"
    ]
  },
  {
    "id": "stat-ex-treynor",
    "formulaId": "stat-formula-treynor",
    "conceptId": "stat-12-03",
    "title": "Treynor Ratio",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合期望報酬 12%，無風險利率 2%，Beta 1.2。Treynor Ratio 為多少？",
    "given": [
      "E(R_p)=12\\%",
      "R_f=2\\%",
      "\\beta_p=1.2"
    ],
    "answer": "Treynor = 8.33%",
    "answerTex": "T_p=\\frac{12\\%-2\\%}{1.2}=8.33\\%",
    "steps": [
      {
        "title": "計算超額報酬",
        "body": "12% 減 2% 等於 10%。",
        "latex": "12\\%-2\\%=10\\%"
      },
      {
        "title": "除以 Beta",
        "body": "10% 除以 1.2。",
        "latex": "T_p=\\frac{10\\%}{1.2}=8.33\\%"
      }
    ],
    "commonMistakes": "分母用標準差；Treynor 衡量每單位系統風險的超額報酬。",
    "tags": [
      "Treynor",
      "系統風險"
    ]
  },
  {
    "id": "stat-ex-jensen-alpha",
    "formulaId": "stat-formula-jensen-alpha",
    "conceptId": "stat-12-03",
    "title": "Jensen Alpha",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合期望報酬 12%，無風險利率 2%，Beta 1.2，市場期望報酬 10%。Jensen Alpha 為多少？",
    "given": [
      "E(R_p)=12\\%",
      "R_f=2\\%",
      "\\beta_p=1.2",
      "E(R_M)=10\\%"
    ],
    "answer": "Alpha = 0.4%",
    "answerTex": "\\alpha_p=12\\%-[2\\%+1.2(10\\%-2\\%)]=0.4\\%",
    "steps": [
      {
        "title": "計算 CAPM 要求報酬",
        "body": "2% 加 1.2 乘 8%。",
        "latex": "2\\%+1.2\\times8\\%=11.6\\%"
      },
      {
        "title": "實際報酬減要求報酬",
        "body": "12% 減 11.6%。",
        "latex": "\\alpha_p=12\\%-11.6\\%=0.4\\%"
      }
    ],
    "commonMistakes": "把 12%−2%=10% 當成 Alpha；Alpha 是相對於 CAPM 要求報酬的超額報酬。",
    "tags": [
      "Jensen Alpha",
      "CAPM"
    ]
  },
  {
    "id": "stat-ex-ar1-long-run",
    "formulaId": "stat-formula-ar1-long-run",
    "conceptId": "stat-11-02",
    "title": "AR(1) 長期均值與半衰期",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "平穩 AR(1) 模型 Yt = 2 + 0.8Yt−1 + εt。長期均值與半衰期約為多少？",
    "given": [
      "c=2,\\ \\phi=0.8"
    ],
    "answer": "長期均值 10；半衰期約 3.11 期",
    "answerTex": "E(Y)=\\frac{2}{1-0.8}=10,\\quad h=\\frac{\\ln0.5}{\\ln0.8}\\approx3.11",
    "steps": [
      {
        "title": "計算長期均值",
        "body": "常數項除以 1 減 AR 係數。",
        "latex": "E(Y)=\\frac{c}{1-\\phi}=\\frac{2}{0.2}=10"
      },
      {
        "title": "計算半衰期",
        "body": "以對數計算衝擊衰減一半所需期數。",
        "latex": "h=\\frac{\\ln0.5}{\\ln0.8}\\approx3.11"
      }
    ],
    "commonMistakes": "在 φ≥1 時仍使用長期均值公式；平穩性要求 |φ|<1。",
    "tags": [
      "AR(1)",
      "半衰期"
    ]
  },
  {
    "id": "stat-ex-garch-long-run",
    "formulaId": "stat-formula-garch-long-run",
    "conceptId": "stat-11-03",
    "title": "GARCH 長期變異數",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "GARCH(1,1) 參數 ω=0.000002、α=0.08、β=0.90。長期變異數與長期波動度為多少？",
    "given": [
      "\\omega=0.000002",
      "\\alpha=0.08,\\ \\beta=0.90"
    ],
    "answer": "長期變異數 0.0001；長期波動度 1%",
    "answerTex": "\\sigma^2=\\frac{0.000002}{1-0.08-0.90}=0.0001,\\quad \\sigma=1\\%",
    "steps": [
      {
        "title": "確認平穩條件",
        "body": "α+β=0.98 小於 1，長期變異數存在。",
        "latex": "\\alpha+\\beta=0.98<1"
      },
      {
        "title": "計算長期變異數",
        "body": "ω 除以 1−α−β。",
        "latex": "\\sigma^2=\\frac{0.000002}{0.02}=0.0001"
      },
      {
        "title": "開根號",
        "body": "長期波動度為 1%。",
        "latex": "\\sigma=\\sqrt{0.0001}=0.01"
      }
    ],
    "commonMistakes": "在 α+β≥1 時仍使用長期變異數公式；此時波動度不具平穩長期均值。",
    "tags": [
      "GARCH",
      "長期變異數"
    ]
  },
  {
    "id": "stat-ex-rmse",
    "formulaId": "stat-formula-rmse",
    "conceptId": "stat-11-03",
    "title": "RMSE 預測誤差",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "三期預測誤差為 2、−1、3。RMSE 約為多少？",
    "given": [
      "e=(2,\\ -1,\\ 3)",
      "T=3"
    ],
    "answer": "RMSE ≈ 2.16",
    "answerTex": "\\mathrm{RMSE}=\\sqrt{\\frac{4+1+9}{3}}\\approx2.16",
    "steps": [
      {
        "title": "平方誤差",
        "body": "2、−1、3 的平方為 4、1、9。",
        "latex": "\\sum e_t^2=4+1+9=14"
      },
      {
        "title": "平均後開根號",
        "body": "14 除以 3 再開根號。",
        "latex": "\\mathrm{RMSE}=\\sqrt{\\frac{14}{3}}\\approx2.16"
      }
    ],
    "commonMistakes": "用 MAE 或忘記開根號；RMSE 對大誤差比 MAE 更敏感。",
    "tags": [
      "RMSE",
      "預測評估"
    ]
  },
  {
    "id": "stat-ex-normal-es",
    "formulaId": "stat-formula-normal-es",
    "conceptId": "stat-12-02",
    "title": "常態 Expected Shortfall",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "損失 L 服從常態分配，平均數 2 萬元、標準差 10 萬元。95% 信賴水準下，Expected Shortfall 約為多少？",
    "given": [
      "\\mu=2",
      "\\sigma=10",
      "\\alpha=0.95",
      "z_{0.95}=1.645,\\ \\phi(1.645)=0.1031"
    ],
    "answer": "ES ≈ 22.63 萬元",
    "answerTex": "ES_{0.95}=2+\\frac{10\\times0.1031}{0.05}\\approx22.63",
    "steps": [
      {
        "title": "套用常態 ES",
        "body": "常態損失的 ES 等於平均數加上標準差乘 phi(z) 再除以尾端機率。",
        "latex": "ES_\\alpha=\\mu+\\frac{\\sigma\\phi(z_\\alpha)}{1-\\alpha}"
      },
      {
        "title": "代入數值",
        "body": "尾端機率為 5%，phi(1.645) 約 0.1031。",
        "latex": "ES_{0.95}=2+\\frac{10\\times0.1031}{0.05}"
      },
      {
        "title": "整理結果",
        "body": "10 乘 0.1031 除以 0.05 約 20.63，再加上平均數 2。",
        "latex": "ES_{0.95}\\approx2+20.63=22.63"
      }
    ],
    "commonMistakes": "把 ES 當成 VaR，或忘記加回損失平均數 μ；ES 是超過 VaR 後的平均損失。",
    "tags": [
      "Expected Shortfall",
      "常態分配",
      "尾端風險"
    ]
  },
  {
    "id": "stat-ex-es-integral",
    "formulaId": "stat-formula-es-integral",
    "conceptId": "stat-12-02",
    "title": "ES 的分位數積分",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "損失 L 服從 0 到 100 的均勻分配。以分位數積分計算 95% Expected Shortfall。",
    "given": [
      "L\\sim U(0,100)",
      "VaR_u=100u",
      "\\alpha=0.95"
    ],
    "answer": "ES = 97.5",
    "answerTex": "ES_{0.95}=\\frac{1}{0.05}\\int_{0.95}^{1}100u\\,du=97.5",
    "steps": [
      {
        "title": "寫出 VaR 與積分",
        "body": "均勻分配的 u 分位數為 100u，ES 是尾端 VaR 的平均。",
        "latex": "ES_{0.95}=\\frac{1}{0.05}\\int_{0.95}^{1}100u\\,du"
      },
      {
        "title": "計算積分",
        "body": "100u 的積分為 50u 平方，上限 1、下限 0.95。",
        "latex": "\\int_{0.95}^{1}100u\\,du=50(1^2-0.95^2)=4.875"
      },
      {
        "title": "除以尾端機率",
        "body": "4.875 除以 0.05。",
        "latex": "ES_{0.95}=\\frac{4.875}{0.05}=97.5"
      }
    ],
    "commonMistakes": "只取 95% 分位數 95 當答案；ES 是尾端 5% 的平均，會高於 VaR。",
    "tags": [
      "Expected Shortfall",
      "分位數積分",
      "均勻分配"
    ]
  },
  {
    "id": "stat-ex-component-var",
    "formulaId": "stat-formula-component-var",
    "conceptId": "stat-12-01",
    "title": "Component VaR 風險貢獻",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "組合價值 1,000 萬元，A、B 權重 60%、40%，標準差 20%、10%，相關係數 0.3。95% z=1.645，求 A、B 的 Component VaR。",
    "given": [
      "V_0=1{,}000",
      "w_A=0.6,\\ w_B=0.4",
      "\\sigma_A=0.20,\\ \\sigma_B=0.10,\\ \\rho=0.3"
    ],
    "answer": "CompVaR_A ≈ 189.7 萬元；CompVaR_B ≈ 36.4 萬元",
    "answerTex": "CompVaR_A\\approx189.7,\\quad CompVaR_B\\approx36.4",
    "steps": [
      {
        "title": "計算 Sigma 乘 w",
        "body": "A 分量為 0.04×0.6+0.3×0.2×0.1×0.4=0.0264；B 分量為 0.3×0.2×0.1×0.6+0.01×0.4=0.0076。",
        "latex": "(\\Sigma w)_A=0.0264,\\quad(\\Sigma w)_B=0.0076"
      },
      {
        "title": "計算組合標準差",
        "body": "w 轉置乘 Sigma 乘 w 等於 0.01888，開根號約 0.1374。",
        "latex": "\\sigma_p=\\sqrt{0.01888}\\approx0.1374"
      },
      {
        "title": "計算邊際與成分 VaR",
        "body": "MVaR 為 z 乘 Sigma w 除以組合標準差；CompVaR 再乘權重與組合價值。",
        "latex": "CompVaR_A=1.645\\times\\frac{0.0264}{0.1374}\\times0.6\\times1{,}000\\approx189.7"
      },
      {
        "title": "計算 B 與加總",
        "body": "B 約 36.4 萬元，兩者合計約 226.1 萬元，接近組合 VaR。",
        "latex": "CompVaR_B=1.645\\times\\frac{0.0076}{0.1374}\\times0.4\\times1{,}000\\approx36.4"
      }
    ],
    "commonMistakes": "把 Component VaR 當成個別資產的獨立 VaR；獨立 VaR 沒有考慮相關性，成分 VaR 則會加總成組合 VaR。",
    "tags": [
      "Component VaR",
      "風險貢獻",
      "投資組合"
    ]
  },
  {
    "id": "stat-ex-kupiec-pof",
    "formulaId": "stat-formula-kupiec-pof",
    "conceptId": "stat-12-01",
    "title": "Kupiec POF 檢定",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "250 個交易日、95% VaR 模型發生 25 次穿透。以 Kupiec POF 檢定模型失敗率，LR 統計量約為多少？",
    "given": [
      "T=250,\\ x=25",
      "p=1-0.95=0.05",
      "\\hat\\pi=25/250=0.10"
    ],
    "answer": "LR ≈ 11.35，df=1，拒絕失敗率正確",
    "answerTex": "LR=-2\\ln\\frac{0.95^{225}0.05^{25}}{0.90^{225}0.10^{25}}\\approx11.35",
    "steps": [
      {
        "title": "計算受限模型對數概似",
        "body": "預期失敗率 p=0.05，成功 225 次、失敗 25 次。",
        "latex": "\\ln L_0=225\\ln0.95+25\\ln0.05\\approx-86.947"
      },
      {
        "title": "計算不受限模型對數概似",
        "body": "實際失敗率 0.10，成功 225 次、失敗 25 次。",
        "latex": "\\ln L_1=225\\ln0.90+25\\ln0.10\\approx-81.271"
      },
      {
        "title": "計算 LR",
        "body": "負二倍對數概似比約 11.35，超過 χ²₁ 的 5% 臨界值 3.84。",
        "latex": "LR=-2(-86.947+81.271)\\approx11.35"
      }
    ],
    "commonMistakes": "把 p 設成 0.95 而不是 0.05，或自由度用 2；Kupiec POF 的自由度是 1。",
    "tags": [
      "Kupiec",
      "VaR 回溯測試",
      "穿透率"
    ]
  },
  {
    "id": "stat-ex-christoffersen",
    "formulaId": "stat-formula-christoffersen",
    "conceptId": "stat-12-01",
    "title": "Christoffersen 獨立性檢定",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "VaR 穿透轉移次數為 n00=80、n01=5、n10=10、n11=15。Christoffersen 獨立性 LR 統計量約為多少？",
    "given": [
      "n_{00}=80,\\ n_{01}=5",
      "n_{10}=10,\\ n_{11}=15"
    ],
    "answer": "LR_ind ≈ 32.63，df=1，拒絕穿透獨立",
    "answerTex": "LR_{\\text{ind}}\\approx32.63",
    "steps": [
      {
        "title": "計算整體與條件穿透率",
        "body": "整體穿透率 20/110；前一期無穿透時 5/85；前一期有穿透時 15/25。",
        "latex": "\\pi=\\frac{20}{110},\\quad\\pi_0=\\frac{5}{85},\\quad\\pi_1=\\frac{15}{25}"
      },
      {
        "title": "代入獨立性 LR",
        "body": "比較有轉移相依與無轉移相依的對數概似。",
        "latex": "LR_{\\text{ind}}=-2\\ln\\frac{(1-\\pi)^{90}\\pi^{20}}{(1-\\pi_0)^{80}\\pi_0^5(1-\\pi_1)^{10}\\pi_1^{15}}"
      },
      {
        "title": "計算結果",
        "body": "LR 約 32.63，超過 χ²₁ 的 5% 臨界值，表示穿透有叢聚。",
        "latex": "LR_{\\text{ind}}\\approx32.63"
      }
    ],
    "commonMistakes": "只看 Kupiec 的總穿透次數，忽略穿透是否集中在少數期間；Christoffersen 專門檢查穿透獨立性。",
    "tags": [
      "Christoffersen",
      "穿透叢聚",
      "VaR 回溯測試"
    ]
  },
  {
    "id": "stat-ex-gpd",
    "formulaId": "stat-formula-gpd",
    "conceptId": "stat-12-02",
    "title": "GPD／POT 的 VaR",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "POT 模型門檻 u=100，尾指數 xi=0.2、尺度參數 beta=50，總樣本 1,000、超過門檻 50 個。求 99% VaR。",
    "given": [
      "u=100,\\ \\xi=0.2,\\ \\beta=50",
      "n=1{,}000,\\ N_u=50,\\ \\alpha=0.99"
    ],
    "answer": "VaR ≈ 194.9",
    "answerTex": "VaR_{0.99}=100+\\frac{50}{0.2}\\left[\\left(\\frac{1{,}000}{50}(0.01)\\right)^{-0.2}-1\\right]\\approx194.9",
    "steps": [
      {
        "title": "計算尾端超過比例",
        "body": "超過門檻的機率為 N_u/n=0.05，99% 尾端機率為 0.01，兩者比值為 0.2。",
        "latex": "\\frac{n}{N_u}(1-\\alpha)=20\\times0.01=0.2"
      },
      {
        "title": "套用 GPD VaR",
        "body": "門檻加上尺度除以尾指數，再乘上括號內的冪次調整。",
        "latex": "VaR=100+\\frac{50}{0.2}\\left(0.2^{-0.2}-1\\right)"
      },
      {
        "title": "計算結果",
        "body": "0.2 的負 0.2 次方約 1.3797。",
        "latex": "VaR\\approx100+250(0.3797)\\approx194.9"
      }
    ],
    "commonMistakes": "把 1−α 與 α 顛倒，或門檻選得太低、超過門檻樣本不足，使 GPD 近似不成立。",
    "tags": [
      "GPD",
      "POT",
      "極端值理論"
    ]
  },
  {
    "id": "stat-ex-acf",
    "formulaId": "stat-formula-acf",
    "conceptId": "stat-11-01",
    "title": "落後一期自相關",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "序列為 1、2、3、4。以樣本定義計算落後一期自相關 ρ1。",
    "given": [
      "Y=(1,2,3,4)",
      "k=1"
    ],
    "answer": "ρ1 = 0.25",
    "answerTex": "\\rho_1=\\frac{1.25}{5}=0.25",
    "steps": [
      {
        "title": "計算平均與離差",
        "body": "平均為 2.5，離差為 −1.5、−0.5、0.5、1.5。",
        "latex": "\\bar Y=2.5"
      },
      {
        "title": "計算落後一期交叉乘積",
        "body": "相鄰離差乘積和為 1.25。",
        "latex": "\\sum_{t=2}^{4}(Y_t-\\bar Y)(Y_{t-1}-\\bar Y)=1.25"
      },
      {
        "title": "除以離差平方和",
        "body": "離差平方和為 5。",
        "latex": "\\rho_1=\\frac{1.25}{5}=0.25"
      }
    ],
    "commonMistakes": "把 ACF 當成因果關係，或沒有先減去平均數就直接相關。",
    "tags": [
      "ACF",
      "自相關",
      "時間序列"
    ]
  },
  {
    "id": "stat-ex-random-walk",
    "formulaId": "stat-formula-random-walk",
    "conceptId": "stat-11-02",
    "title": "隨機漫步的變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "隨機漫步 Y_t=Y_{t-1}+ε_t，Y0=100，ε 的變異數為 4。求 Y10 的期望值與標準差。",
    "given": [
      "Y_0=100",
      "\\operatorname{Var}(\\epsilon_t)=4",
      "t=10"
    ],
    "answer": "E(Y10)=100；標準差 ≈ 6.32",
    "answerTex": "E(Y_{10})=100,\\quad \\operatorname{Var}(Y_{10})=40,\\quad \\sigma\\approx6.32",
    "steps": [
      {
        "title": "期望值",
        "body": "衝擊期望值為 0，因此水準的期望值不變。",
        "latex": "E(Y_{10})=Y_0=100"
      },
      {
        "title": "變異數",
        "body": "10 期獨立衝擊的變異數相加。",
        "latex": "\\operatorname{Var}(Y_{10})=10\\times4=40"
      },
      {
        "title": "標準差",
        "body": "40 開根號約 6.32。",
        "latex": "\\sigma=\\sqrt{40}\\approx6.32"
      }
    ],
    "commonMistakes": "把隨機漫步當成平穩序列，誤以為變異數固定在 4；隨機漫步的變異數隨時間增加。",
    "tags": [
      "隨機漫步",
      "單根",
      "變異數"
    ]
  },
  {
    "id": "stat-ex-arima",
    "formulaId": "stat-formula-arima",
    "conceptId": "stat-11-02",
    "title": "ARIMA 階數判斷",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某序列需要差分一次才平穩，差分後適合 ARMA(1,1)。ARIMA 模型的 p、d、q 分別為多少？",
    "given": [
      "\\Delta Y_t\\sim\\text{ARMA}(1,1)",
      "d=1"
    ],
    "answer": "ARIMA(1,1,1)",
    "answerTex": "\\text{ARIMA}(p,d,q)=\\text{ARIMA}(1,1,1)",
    "steps": [
      {
        "title": "確認差分次數",
        "body": "需要差分一次才平穩，因此 d=1。",
        "latex": "d=1"
      },
      {
        "title": "讀取 ARMA 階數",
        "body": "差分後為 ARMA(1,1)，所以 p=1、q=1。",
        "latex": "p=1,\\quad q=1"
      },
      {
        "title": "組合模型",
        "body": "ARIMA 的階數依序為 p、d、q。",
        "latex": "\\text{ARIMA}(1,1,1)"
      }
    ],
    "commonMistakes": "把差分次數 d 當成 0，或差分兩次造成過度差分。",
    "tags": [
      "ARIMA",
      "差分",
      "平穩性"
    ]
  },
  {
    "id": "stat-ex-moving-average",
    "formulaId": "stat-formula-moving-average",
    "conceptId": "stat-11-03",
    "title": "移動平均平滑",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "最近四期資料為 10、12、14、16。以 4 期移動平均計算最新一期 MA。",
    "given": [
      "Y=(10,12,14,16)",
      "m=4"
    ],
    "answer": "MA = 13",
    "answerTex": "MA_4=\\frac{10+12+14+16}{4}=13",
    "steps": [
      {
        "title": "加總窗內資料",
        "body": "四期合計 52。",
        "latex": "10+12+14+16=52"
      },
      {
        "title": "除以窗長",
        "body": "52 除以 4。",
        "latex": "MA_4=\\frac{52}{4}=13"
      }
    ],
    "commonMistakes": "把移動平均當成預測模型，或忽略移動平均會落後約 m 期。",
    "tags": [
      "移動平均",
      "平滑",
      "時間序列"
    ]
  },
  {
    "id": "stat-ex-garch-forecast",
    "formulaId": "stat-formula-garch-forecast",
    "conceptId": "stat-11-03",
    "title": "GARCH(1,1) 下一期預測",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "GARCH(1,1) 的 ω=0.000002、α=0.08、β=0.90，本期變異數 0.0004、本期衝擊平方 0.0009。求下一期變異數與長期變異數。",
    "given": [
      "\\omega=0.000002,\\ \\alpha=0.08,\\ \\beta=0.90",
      "\\sigma_t^2=0.0004,\\ \\epsilon_t^2=0.0009"
    ],
    "answer": "下一期變異數 0.000434；長期變異數 0.0001",
    "answerTex": "\\sigma_{t+1}^2=0.000434,\\quad \\sigma^2=\\frac{0.000002}{1-0.98}=0.0001",
    "steps": [
      {
        "title": "套用下一期 GARCH",
        "body": "ω 加 α 乘本期衝擊平方，再加 β 乘本期變異數。",
        "latex": "\\sigma_{t+1}^2=0.000002+0.08(0.0009)+0.90(0.0004)"
      },
      {
        "title": "計算下一期變異數",
        "body": "三項合計 0.000434。",
        "latex": "\\sigma_{t+1}^2=0.000434"
      },
      {
        "title": "計算長期變異數",
        "body": "ω 除以 1−α−β。",
        "latex": "\\sigma^2=\\frac{0.000002}{0.02}=0.0001"
      }
    ],
    "commonMistakes": "忽略 ω，或忘記長期變異數需要 α+β<1；本題 α+β=0.98。",
    "tags": [
      "GARCH",
      "波動度預測",
      "長期變異數"
    ]
  },
  {
    "id": "stat-ex-ewma",
    "formulaId": "stat-formula-ewma",
    "conceptId": "stat-11-03",
    "title": "EWMA 波動度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "EWMA 的 λ=0.94，上一期變異數 0.0004，上一期報酬 −3%。求本期變異數與波動度。",
    "given": [
      "\\lambda=0.94",
      "\\sigma_{t-1}^2=0.0004",
      "r_{t-1}=-0.03"
    ],
    "answer": "變異數 0.00043；波動度 ≈ 2.07%",
    "answerTex": "\\sigma_t^2=0.94(0.0004)+0.06(0.0009)=0.00043",
    "steps": [
      {
        "title": "套用 EWMA",
        "body": "上一期變異數乘 λ，加上報酬平方乘 1−λ。",
        "latex": "\\sigma_t^2=\\lambda\\sigma_{t-1}^2+(1-\\lambda)r_{t-1}^2"
      },
      {
        "title": "代入數值",
        "body": "0.94×0.0004 加 0.06×0.0009。",
        "latex": "\\sigma_t^2=0.000376+0.000054=0.00043"
      },
      {
        "title": "開根號",
        "body": "波動度約 2.07%。",
        "latex": "\\sigma_t=\\sqrt{0.00043}\\approx0.0207"
      }
    ],
    "commonMistakes": "把 λ 乘在報酬平方而不是前期變異數，或把 EWMA 當成有長期平均的 GARCH。",
    "tags": [
      "EWMA",
      "波動度",
      "風險管理"
    ]
  },
  {
    "id": "stat-ex-cointegration",
    "formulaId": "stat-formula-cointegration",
    "conceptId": "stat-11-01",
    "title": "共整合向量",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "y 與 x 均為 I(1)，且 y_t−0.8x_t 為 I(0)。共整合向量為何？",
    "given": [
      "y_t,x_t\\sim I(1)",
      "y_t-0.8x_t\\sim I(0)"
    ],
    "answer": "共整合向量 (1, −0.8)",
    "answerTex": "(1,\\ -0.8)",
    "steps": [
      {
        "title": "定義共整合",
        "body": "兩個 I(1) 序列的線性組合若為 I(0)，即存在共整合。",
        "latex": "y_t-\\beta x_t\\sim I(0)"
      },
      {
        "title": "讀出係數",
        "body": "題目已給 y_t−0.8x_t 平穩，因此 y 的係數為 1、x 的係數為 −0.8。",
        "latex": "(1,\\ -0.8)"
      }
    ],
    "commonMistakes": "把高度相關的趨勢序列直接當成共整合；共整合要求殘差平穩，不是只看相關高低。",
    "tags": [
      "共整合",
      "I(1)",
      "時間序列"
    ]
  },
  {
    "id": "stat-ex-adjusted-r-squared",
    "formulaId": "stat-formula-adjusted-r-squared",
    "conceptId": "stat-10-02",
    "title": "調整後 R 平方",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "多元迴歸 R 平方 0.80，樣本數 50，自變數 5 個。調整後 R 平方為多少？",
    "given": [
      "R^2=0.80",
      "n=50,\\ k=5"
    ],
    "answer": "調整後 R 平方 ≈ 0.777",
    "answerTex": "\\bar R^2=1-(1-0.80)\\frac{49}{44}\\approx0.777",
    "steps": [
      {
        "title": "套用調整公式",
        "body": "以 n−1 與 n−k−1 調整。",
        "latex": "\\bar R^2=1-(1-R^2)\\frac{n-1}{n-k-1}"
      },
      {
        "title": "代入數值",
        "body": "1−0.80=0.20，乘 49/44。",
        "latex": "\\bar R^2=1-0.20\\times\\frac{49}{44}\\approx0.777"
      }
    ],
    "commonMistakes": "分母用 n−k 而不是 n−k−1，或把調整後 R 平方當成樣本外預測力的保證。",
    "tags": [
      "調整後 R 平方",
      "模型比較"
    ]
  },
  {
    "id": "stat-ex-overall-f",
    "formulaId": "stat-formula-overall-f",
    "conceptId": "stat-10-02",
    "title": "整體 F 檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "SST=1,000、SSE=200，樣本數 50，自變數 5 個。整體 F 統計量為多少？",
    "given": [
      "SST=1{,}000,\\ SSE=200",
      "n=50,\\ k=5"
    ],
    "answer": "F = 35.2",
    "answerTex": "F=\\frac{(1{,}000-200)/5}{200/(50-5-1)}=35.2",
    "steps": [
      {
        "title": "計算分子",
        "body": "被解釋平方和 800 除以 5。",
        "latex": "\\frac{SST-SSE}{k}=\\frac{800}{5}=160"
      },
      {
        "title": "計算分母",
        "body": "SSE 除以 n−k−1=44。",
        "latex": "\\frac{SSE}{n-k-1}=\\frac{200}{44}\\approx4.545"
      },
      {
        "title": "相除",
        "body": "160 除以 4.545。",
        "latex": "F=\\frac{160}{4.545}\\approx35.2"
      }
    ],
    "commonMistakes": "分母自由度用 n−k，或整體 F 顯著就宣稱每個係數都顯著。",
    "tags": [
      "整體 F",
      "迴歸",
      "模型檢定"
    ]
  },
  {
    "id": "stat-ex-nested-f",
    "formulaId": "stat-formula-nested-f",
    "conceptId": "stat-10-02",
    "title": "巢狀模型 F 檢定",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "受限模型 SSE=300、不受限模型 SSE=200；不受限模型有 5 個自變數，新增 2 個，樣本數 50。巢狀 F 為多少？",
    "given": [
      "SSE_R=300,\\ SSE_U=200",
      "k_U-k_R=2,\\ n=50,\\ k_U=5"
    ],
    "answer": "F = 11.0",
    "answerTex": "F=\\frac{(300-200)/2}{200/(50-5-1)}=11.0",
    "steps": [
      {
        "title": "計算分子",
        "body": "SSE 減少的 100 除以新增變數 2 個。",
        "latex": "\\frac{SSE_R-SSE_U}{k_U-k_R}=\\frac{100}{2}=50"
      },
      {
        "title": "計算分母",
        "body": "不受限模型 SSE 除以 n−kU−1=44。",
        "latex": "\\frac{SSE_U}{n-k_U-1}=\\frac{200}{44}\\approx4.545"
      },
      {
        "title": "相除",
        "body": "50 除以 4.545。",
        "latex": "F=\\frac{50}{4.545}\\approx11.0"
      }
    ],
    "commonMistakes": "對非巢狀模型使用巢狀 F，或分母自由度用 n−kU 而非 n−kU−1。",
    "tags": [
      "巢狀 F",
      "模型比較",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-aic-bic",
    "formulaId": "stat-formula-aic-bic",
    "conceptId": "stat-10-02",
    "title": "AIC 與 BIC",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本數 100、SSE=200、參數個數 5。AIC 與 BIC 約為多少？",
    "given": [
      "n=100,\\ SSE=200,\\ k=5"
    ],
    "answer": "AIC ≈ 79.31；BIC ≈ 92.34",
    "answerTex": "AIC=100\\ln2+10\\approx79.31,\\quad BIC=100\\ln2+5\\ln100\\approx92.34",
    "steps": [
      {
        "title": "計算共同項",
        "body": "SSE/n=2，ln 2 約 0.6931。",
        "latex": "n\\ln(SSE/n)=100\\ln2\\approx69.31"
      },
      {
        "title": "計算 AIC",
        "body": "加 2k=10。",
        "latex": "AIC=69.31+10=79.31"
      },
      {
        "title": "計算 BIC",
        "body": "加 k ln n=5×4.6052=23.03。",
        "latex": "BIC=69.31+23.03=92.34"
      }
    ],
    "commonMistakes": "用不同樣本估計的 AIC／BIC 互相比較；模型選擇指標必須在相同樣本下比較。",
    "tags": [
      "AIC",
      "BIC",
      "模型選擇"
    ]
  },
  {
    "id": "stat-ex-vif",
    "formulaId": "stat-formula-vif",
    "conceptId": "stat-10-03",
    "title": "變異數膨脹因子",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某自變數對其他自變數迴歸的 R 平方為 0.80。其 VIF 為多少？",
    "given": [
      "R_j^2=0.80"
    ],
    "answer": "VIF = 5.0",
    "answerTex": "VIF_j=\\frac{1}{1-0.80}=5.0",
    "steps": [
      {
        "title": "套用 VIF",
        "body": "VIF 等於 1 除以 1 減輔助迴歸 R 平方。",
        "latex": "VIF_j=\\frac{1}{1-R_j^2}"
      },
      {
        "title": "代入數值",
        "body": "1 除以 0.20。",
        "latex": "VIF_j=\\frac{1}{0.20}=5.0"
      }
    ],
    "commonMistakes": "只看 VIF 就刪除理論上重要的變數；共線性處理要看模型目的與係數解釋。",
    "tags": [
      "VIF",
      "共線性",
      "迴歸診斷"
    ]
  },
  {
    "id": "stat-ex-robust-se",
    "formulaId": "stat-formula-robust-se",
    "conceptId": "stat-10-03",
    "title": "穩健標準誤與 t 值",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某係數估計 0.5，傳統標準誤 0.10，White 穩健標準誤 0.15。求兩種 t 統計量。",
    "given": [
      "\\hat\\beta=0.5",
      "SE_{\\text{OLS}}=0.10,\\ SE_{\\text{HC}}=0.15"
    ],
    "answer": "傳統 t=5.00；穩健 t=3.33",
    "answerTex": "t_{\\text{OLS}}=5.00,\\quad t_{\\text{HC}}=3.33",
    "steps": [
      {
        "title": "傳統 t",
        "body": "0.5 除以 0.10。",
        "latex": "t=\\frac{0.5}{0.10}=5.00"
      },
      {
        "title": "穩健 t",
        "body": "0.5 除以 0.15。",
        "latex": "t=\\frac{0.5}{0.15}=3.33"
      }
    ],
    "commonMistakes": "使用穩健標準誤後就忽略模型設定錯誤；穩健標準誤只修正推論，不會修正遺漏變數或函數形式。",
    "tags": [
      "穩健標準誤",
      "White",
      "HC"
    ]
  },
  {
    "id": "stat-ex-apt",
    "formulaId": "stat-formula-apt",
    "conceptId": "stat-10-03",
    "title": "多因子 APT 期望報酬",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "無風險利率 2%，因子 1 風險溢酬 5%、Beta 1.2；因子 2 風險溢酬 3%、Beta 0.8。APT 期望報酬為多少？",
    "given": [
      "R_f=2\\%",
      "\\lambda_1=5\\%,\\ \\beta_1=1.2",
      "\\lambda_2=3\\%,\\ \\beta_2=0.8"
    ],
    "answer": "E(Ri) = 10.4%",
    "answerTex": "E(R_i)=2\\%+1.2(5\\%)+0.8(3\\%)=10.4\\%",
    "steps": [
      {
        "title": "計算因子貢獻",
        "body": "因子 1 貢獻 6%，因子 2 貢獻 2.4%。",
        "latex": "1.2\\times5\\%=6\\%,\\quad 0.8\\times3\\%=2.4\\%"
      },
      {
        "title": "加上無風險利率",
        "body": "2% 加 6% 加 2.4%。",
        "latex": "E(R_i)=2\\%+6\\%+2.4\\%=10.4\\%"
      }
    ],
    "commonMistakes": "把因子報酬而不是風險溢酬代入，或重複加無風險利率。",
    "tags": [
      "APT",
      "多因子",
      "期望報酬"
    ]
  },
  {
    "id": "stat-ex-overall-f-r2",
    "formulaId": "stat-formula-overall-f-r2",
    "conceptId": "stat-10-02",
    "title": "整體 F 的 R 平方形式",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "R 平方 0.60，樣本數 50，自變數 5 個。以 R 平方形式計算整體 F。",
    "given": [
      "R^2=0.60",
      "n=50,\\ k=5"
    ],
    "answer": "F = 13.2",
    "answerTex": "F=\\frac{0.60/5}{(1-0.60)/(50-5-1)}=13.2",
    "steps": [
      {
        "title": "計算分子",
        "body": "0.60 除以 5。",
        "latex": "\\frac{0.60}{5}=0.12"
      },
      {
        "title": "計算分母",
        "body": "0.40 除以 44。",
        "latex": "\\frac{0.40}{44}\\approx0.00909"
      },
      {
        "title": "相除",
        "body": "0.12 除以 0.00909。",
        "latex": "F=\\frac{0.12}{0.00909}\\approx13.2"
      }
    ],
    "commonMistakes": "分母自由度用 n−k，或把整體 F 顯著解讀為每個係數都顯著。",
    "tags": [
      "整體 F",
      "R 平方",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-breusch-pagan",
    "formulaId": "stat-formula-breusch-pagan",
    "conceptId": "stat-10-03",
    "title": "Breusch-Pagan 異質變異檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本數 100，輔助迴歸 R 平方 0.08，自變數 5 個。Breusch-Pagan LM 統計量與自由度為多少？",
    "given": [
      "n=100,\\ R^2=0.08",
      "k=5"
    ],
    "answer": "LM = 8.0，df = 5",
    "answerTex": "LM=100\\times0.08=8.0,\\quad df=5",
    "steps": [
      {
        "title": "套用 LM",
        "body": "樣本數乘輔助迴歸 R 平方。",
        "latex": "LM=nR^2"
      },
      {
        "title": "代入數值",
        "body": "100 乘 0.08。",
        "latex": "LM=100\\times0.08=8.0"
      },
      {
        "title": "自由度",
        "body": "自由度等於自變數個數 5。",
        "latex": "df=k=5"
      }
    ],
    "commonMistakes": "把 LM 當成係數顯著性檢定，或自由度用 k−1。",
    "tags": [
      "Breusch-Pagan",
      "異質變異",
      "LM 檢定"
    ]
  },
  {
    "id": "stat-ex-white",
    "formulaId": "stat-formula-white",
    "conceptId": "stat-10-03",
    "title": "White 異質變異檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本數 100，輔助迴歸 R 平方 0.12，自變數 3 個。White LM 統計量與自由度為多少？",
    "given": [
      "n=100,\\ R^2=0.12",
      "k=3"
    ],
    "answer": "LM = 12.0，df = 9",
    "answerTex": "LM=100\\times0.12=12.0,\\quad df=\\frac{3(3+3)}{2}=9",
    "steps": [
      {
        "title": "計算 LM",
        "body": "100 乘 0.12。",
        "latex": "LM=nR^2=12.0"
      },
      {
        "title": "計算自由度",
        "body": "White 檢定自由度為 k(k+3)/2。",
        "latex": "df=\\frac{3(3+3)}{2}=9"
      }
    ],
    "commonMistakes": "自由度算成 k=3 或 k(k+1)/2=6；White 檢定的自由度是 k(k+3)/2。",
    "tags": [
      "White",
      "異質變異",
      "LM 檢定"
    ]
  },
  {
    "id": "stat-ex-durbin-watson",
    "formulaId": "stat-formula-durbin-watson",
    "conceptId": "stat-10-03",
    "title": "Durbin-Watson 統計量",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "殘差序列為 1、−1、2、0。Durbin-Watson 統計量為多少？",
    "given": [
      "e=(1,-1,2,0)"
    ],
    "answer": "DW ≈ 2.83",
    "answerTex": "DW=\\frac{17}{6}\\approx2.83",
    "steps": [
      {
        "title": "計算相鄰殘差差平方和",
        "body": "差值為 −2、3、−2，平方和 17。",
        "latex": "\\sum(e_t-e_{t-1})^2=4+9+4=17"
      },
      {
        "title": "計算殘差平方和",
        "body": "1+1+4+0=6。",
        "latex": "\\sum e_t^2=6"
      },
      {
        "title": "相除",
        "body": "17 除以 6 約 2.83。",
        "latex": "DW=\\frac{17}{6}\\approx2.83"
      }
    ],
    "commonMistakes": "把 DW 接近 0 當成無自我相關；DW 接近 2 才表示無一階自我相關，接近 0 是正相關、接近 4 是負相關。",
    "tags": [
      "Durbin-Watson",
      "自我相關",
      "迴歸診斷"
    ]
  },
  {
    "id": "stat-ex-cooks-distance",
    "formulaId": "stat-formula-cooks-distance",
    "conceptId": "stat-10-03",
    "title": "Cook's distance 影響點",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "某觀察點的殘差 2、參數個數 3、殘差變異數 4、槓桿值 0.5。Cook's distance 為多少？",
    "given": [
      "e_i=2,\\ p=3,\\ s^2=4",
      "h_i=0.5"
    ],
    "answer": "D_i ≈ 0.667",
    "answerTex": "D_i=\\frac{2^2}{3\\times4}\\times\\frac{0.5}{(1-0.5)^2}\\approx0.667",
    "steps": [
      {
        "title": "套用公式",
        "body": "殘差平方除以 p 乘 s 平方，再乘槓桿調整項。",
        "latex": "D_i=\\frac{e_i^2}{p s^2}\\frac{h_i}{(1-h_i)^2}"
      },
      {
        "title": "代入數值",
        "body": "第一項為 4/12，第二項為 0.5/0.25。",
        "latex": "D_i=\\frac{4}{12}\\times\\frac{0.5}{0.25}"
      },
      {
        "title": "計算結果",
        "body": "0.3333 乘 2 約 0.667。",
        "latex": "D_i\\approx0.667"
      }
    ],
    "commonMistakes": "只看殘差大小，忽略高槓桿點；Cook's distance 同時考慮殘差與槓桿。",
    "tags": [
      "Cook's distance",
      "影響點",
      "槓桿值"
    ]
  },
  {
    "id": "stat-ex-reset",
    "formulaId": "stat-formula-reset",
    "conceptId": "stat-10-03",
    "title": "RESET 設定錯誤檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "RESET 檢定的 F=5.2，分子自由度 2、分母自由度 44，5% 臨界值 3.23。應如何解讀？",
    "given": [
      "F=5.2",
      "df=(2,44)",
      "F_{0.05}=3.23"
    ],
    "answer": "拒絕線性設定；考慮非線性項",
    "answerTex": "F=5.2>3.23\\quad\\Rightarrow\\quad\\text{reject linear specification}",
    "steps": [
      {
        "title": "比較臨界值",
        "body": "5.2 大於 3.23，拒絕虛無假設。",
        "latex": "5.2>3.23"
      },
      {
        "title": "解讀",
        "body": "線性函數形式可能設定錯誤，可加入平方項、交互作用或非線性模型。",
        "latex": "\\text{reject }H_0:\\text{ linear specification}"
      }
    ],
    "commonMistakes": "把 RESET 顯著直接解讀成某個特定非線性形式；它只表示線性設定不足。",
    "tags": [
      "RESET",
      "設定錯誤",
      "迴歸診斷"
    ]
  },
  {
    "id": "stat-ex-chow",
    "formulaId": "stat-formula-chow",
    "conceptId": "stat-10-03",
    "title": "Chow 結構轉變檢定",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "合併模型 SSE=500，分期模型 SSE=300；自變數 2 個，總樣本 60。Chow F 統計量為多少？",
    "given": [
      "SSE_R=500,\\ SSE_U=300",
      "k=2,\\ n=60"
    ],
    "answer": "F = 12.0，df=(3,54)",
    "answerTex": "F=\\frac{(500-300)/(2+1)}{300/(60-2\\times2-2)}=12.0",
    "steps": [
      {
        "title": "計算分子",
        "body": "SSE 減少 200，除以 k+1=3 個限制。",
        "latex": "\\frac{200}{3}\\approx66.67"
      },
      {
        "title": "計算分母",
        "body": "分母自由度為 n−2k−2=60−4−2=54。",
        "latex": "\\frac{300}{54}\\approx5.556"
      },
      {
        "title": "相除",
        "body": "66.67 除以 5.556。",
        "latex": "F=\\frac{66.67}{5.556}\\approx12.0"
      }
    ],
    "commonMistakes": "分母自由度用 n−k−1，或在變異數不同、樣本重疊時直接使用 Chow 檢定。",
    "tags": [
      "Chow",
      "結構轉變",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-newey-west",
    "formulaId": "stat-formula-newey-west",
    "conceptId": "stat-10-03",
    "title": "Newey-West HAC 標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某係數估計 0.6，傳統標準誤 0.08，Newey-West HAC 標準誤 0.12。求兩種 t 統計量。",
    "given": [
      "\\hat\\beta=0.6",
      "SE_{\\text{OLS}}=0.08,\\ SE_{\\text{HAC}}=0.12"
    ],
    "answer": "傳統 t=7.5；HAC t=5.0",
    "answerTex": "t_{\\text{OLS}}=7.5,\\quad t_{\\text{HAC}}=5.0",
    "steps": [
      {
        "title": "傳統 t",
        "body": "0.6 除以 0.08。",
        "latex": "t=\\frac{0.6}{0.08}=7.5"
      },
      {
        "title": "HAC t",
        "body": "0.6 除以 0.12。",
        "latex": "t=\\frac{0.6}{0.12}=5.0"
      }
    ],
    "commonMistakes": "以為 HAC 會改變係數估計；HAC 只修正標準誤，係數本身不變。",
    "tags": [
      "Newey-West",
      "HAC",
      "穩健標準誤"
    ]
  },
  {
    "id": "stat-ex-fama-french",
    "formulaId": "stat-formula-fama-french",
    "conceptId": "stat-10-03",
    "title": "Fama-French 三因子預測",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "Rf=2%，市場超額報酬 8%、SMB=3%、HML=4%；Beta=1.1、s=0.5、h=−0.2、Alpha=0.5%。求資產期望報酬。",
    "given": [
      "R_f=2\\%,\\ R_M-R_f=8\\%",
      "SMB=3\\%,\\ HML=4\\%",
      "\\beta=1.1,\\ s=0.5,\\ h=-0.2,\\ \\alpha=0.5\\%"
    ],
    "answer": "E(Ri) = 12.0%",
    "answerTex": "E(R_i)-R_f=0.5\\%+1.1(8\\%)+0.5(3\\%)-0.2(4\\%)=10.0\\%",
    "steps": [
      {
        "title": "計算因子貢獻",
        "body": "市場 8.8%、規模 1.5%、價值 −0.8%。",
        "latex": "1.1(8\\%)+0.5(3\\%)-0.2(4\\%)=8.8\\%+1.5\\%-0.8\\%=9.5\\%"
      },
      {
        "title": "加上 Alpha 與無風險利率",
        "body": "超額報酬 10.0%，再加 2%。",
        "latex": "E(R_i)=2\\%+0.5\\%+9.5\\%=12.0\\%"
      }
    ],
    "commonMistakes": "把因子係數解讀成單一因果效果，或忘記 Alpha 與無風險利率。",
    "tags": [
      "Fama-French",
      "三因子",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-population-mean",
    "formulaId": "stat-formula-population-mean",
    "conceptId": "stat-01-01",
    "title": "母體平均數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某班共有 4 位學生，成績為 10、12、14、16。母體平均數為多少？",
    "given": [
      "N=4",
      "X=(10,12,14,16)"
    ],
    "answer": "母體平均數 = 13",
    "answerTex": "\\mu=\\frac{10+12+14+16}{4}=13",
    "steps": [
      {
        "title": "加總母體觀察值",
        "body": "四個成績合計 52。",
        "latex": "\\sum X_i=52"
      },
      {
        "title": "除以母體大小",
        "body": "52 除以 4。",
        "latex": "\\mu=\\frac{52}{4}=13"
      }
    ],
    "commonMistakes": "把樣本平均數誤寫成母體平均數；母體平均數的分母是 N，不是 n−1。",
    "tags": [
      "母體平均數",
      "參數"
    ]
  },
  {
    "id": "stat-ex-weighted-mean",
    "formulaId": "stat-formula-weighted-mean",
    "conceptId": "stat-02-01",
    "title": "加權平均數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合 60% 配置在報酬 10% 的資產、40% 配置在報酬 20% 的資產。組合報酬為多少？",
    "given": [
      "w_1=0.6,\\ x_1=10\\%",
      "w_2=0.4,\\ x_2=20\\%"
    ],
    "answer": "加權平均 = 14%",
    "answerTex": "\\bar{x}_w=0.6(10\\%)+0.4(20\\%)=14\\%",
    "steps": [
      {
        "title": "逐項乘權重",
        "body": "兩項貢獻分別為 6% 與 8%。",
        "latex": "0.6(10\\%)=6\\%,\\quad0.4(20\\%)=8\\%"
      },
      {
        "title": "加總",
        "body": "6% 加 8%。",
        "latex": "\\bar{x}_w=14\\%"
      }
    ],
    "commonMistakes": "忘記權重必須加總為 1，或把 60、40 直接當成 60% 與 40% 後又除以 100。",
    "tags": [
      "加權平均",
      "投資組合"
    ]
  },
  {
    "id": "stat-ex-median",
    "formulaId": "stat-formula-median",
    "conceptId": "stat-02-01",
    "title": "中位數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "資料為 3、9、1、7、5。中位數為多少？",
    "given": [
      "X=(3,9,1,7,5)",
      "n=5"
    ],
    "answer": "中位數 = 5",
    "answerTex": "\\mathrm{Median}=5",
    "steps": [
      {
        "title": "先排序",
        "body": "由小到大為 1、3、5、7、9。",
        "latex": "(1,3,5,7,9)"
      },
      {
        "title": "取中間位置",
        "body": "5 個數的中間是第 3 個。",
        "latex": "x_{(3)}=5"
      }
    ],
    "commonMistakes": "沒有先排序就直接取中間位置；中位數必須依大小排序後再找。",
    "tags": [
      "中位數",
      "穩健統計量"
    ]
  },
  {
    "id": "stat-ex-sample-standard-deviation",
    "formulaId": "stat-formula-sample-standard-deviation",
    "conceptId": "stat-02-02",
    "title": "樣本標準差",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本資料為 2、4、6、8。樣本標準差為多少？",
    "given": [
      "X=(2,4,6,8)",
      "n=4"
    ],
    "answer": "樣本標準差 ≈ 2.58",
    "answerTex": "s=\\sqrt{\\frac{20}{3}}\\approx2.58",
    "steps": [
      {
        "title": "先算樣本變異數",
        "body": "平均 5，離差平方和 20，除以 n−1=3。",
        "latex": "s^2=\\frac{20}{3}\\approx6.67"
      },
      {
        "title": "開根號",
        "body": "6.67 的平方根約 2.58。",
        "latex": "s=\\sqrt{6.67}\\approx2.58"
      }
    ],
    "commonMistakes": "把標準差和標準誤混為一談；標準差描述資料離散，標準誤描述統計量的抽樣變動。",
    "tags": [
      "樣本標準差",
      "離散程度"
    ]
  },
  {
    "id": "stat-ex-simple-return",
    "formulaId": "stat-formula-simple-return",
    "conceptId": "stat-02-03",
    "title": "簡單報酬率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某股票由 100 元上漲到 110 元。簡單報酬率為多少？",
    "given": [
      "P_{t-1}=100",
      "P_t=110"
    ],
    "answer": "簡單報酬率 = 10%",
    "answerTex": "r_t=\\frac{110-100}{100}=10\\%",
    "steps": [
      {
        "title": "計算價格變動",
        "body": "110 減 100 等於 10。",
        "latex": "110-100=10"
      },
      {
        "title": "除以期初價格",
        "body": "10 除以 100。",
        "latex": "r_t=\\frac{10}{100}=10\\%"
      }
    ],
    "commonMistakes": "把期末價格除以期初價格 1.10 當成 110% 報酬；簡單報酬應先減去期初價格。",
    "tags": [
      "簡單報酬",
      "單期"
    ]
  },
  {
    "id": "stat-ex-log-return",
    "formulaId": "stat-formula-log-return",
    "conceptId": "stat-02-03",
    "title": "對數報酬率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某股票由 100 元上漲到 110 元。對數報酬率約為多少？",
    "given": [
      "P_{t-1}=100",
      "P_t=110"
    ],
    "answer": "對數報酬 ≈ 9.53%",
    "answerTex": "R_t=\\ln(1.10)\\approx9.53\\%",
    "steps": [
      {
        "title": "計算價格比",
        "body": "110 除以 100 等於 1.10。",
        "latex": "\\frac{P_t}{P_{t-1}}=1.10"
      },
      {
        "title": "取自然對數",
        "body": "ln 1.10 約 0.09531。",
        "latex": "R_t=\\ln1.10\\approx9.53\\%"
      }
    ],
    "commonMistakes": "把對數報酬 9.53% 直接當成簡單報酬 10%；兩者在報酬小時接近，但定義不同。",
    "tags": [
      "對數報酬",
      "複利"
    ]
  },
  {
    "id": "stat-ex-cagr",
    "formulaId": "stat-formula-cagr",
    "conceptId": "stat-02-03",
    "title": "CAGR",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資期初 100 萬元，5 年後成長為 200 萬元。CAGR 約為多少？",
    "given": [
      "V_0=100",
      "V_n=200",
      "n=5"
    ],
    "answer": "CAGR ≈ 14.87%",
    "answerTex": "CAGR=\\left(\\frac{200}{100}\\right)^{1/5}-1\\approx14.87\\%",
    "steps": [
      {
        "title": "計算期末期初比",
        "body": "200 除以 100 等於 2。",
        "latex": "\\frac{V_n}{V_0}=2"
      },
      {
        "title": "開五次方減 1",
        "body": "2 的五次方根約 1.1487。",
        "latex": "CAGR=2^{1/5}-1\\approx14.87\\%"
      }
    ],
    "commonMistakes": "把 CAGR 當成每一年實際報酬率；它只代表期初到期末的幾何平均成長速度。",
    "tags": [
      "CAGR",
      "幾何平均"
    ]
  },
  {
    "id": "stat-ex-skewness",
    "formulaId": "stat-formula-skewness",
    "conceptId": "stat-02-03",
    "title": "偏態係數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "已知隨機變數的三階中央動差為 27，標準差為 3。偏態係數為多少？",
    "given": [
      "E[(X-\\mu)^3]=27",
      "\\sigma=3"
    ],
    "answer": "偏態 = 1.0，右偏",
    "answerTex": "S=\\frac{27}{3^3}=1.0",
    "steps": [
      {
        "title": "計算標準差三次方",
        "body": "3 的三次方等於 27。",
        "latex": "\\sigma^3=27"
      },
      {
        "title": "三階動差除以 σ 三次方",
        "body": "27 除以 27。",
        "latex": "S=\\frac{27}{27}=1.0"
      }
    ],
    "commonMistakes": "把偏態方向與平均數高低混為一談；正偏態代表右尾較長。",
    "tags": [
      "偏態",
      "右偏"
    ]
  },
  {
    "id": "stat-ex-kurtosis",
    "formulaId": "stat-formula-kurtosis",
    "conceptId": "stat-02-03",
    "title": "超額峰態",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "已知四階中央動差為 243，標準差為 3。超額峰態為多少？",
    "given": [
      "E[(X-\\mu)^4]=243",
      "\\sigma=3"
    ],
    "answer": "超額峰態 = 0",
    "answerTex": "K=\\frac{243}{3^4}-3=0",
    "steps": [
      {
        "title": "計算 σ 四次方",
        "body": "3 的四次方等於 81。",
        "latex": "\\sigma^4=81"
      },
      {
        "title": "算原始峰態再減 3",
        "body": "243 除以 81 等於 3，減 3 等於 0。",
        "latex": "K=\\frac{243}{81}-3=0"
      }
    ],
    "commonMistakes": "把峰態當成波動度；峰態描述尾部與峰值形狀，不是變異數。",
    "tags": [
      "峰態",
      "常態分配"
    ]
  },
  {
    "id": "stat-ex-chebyshev",
    "formulaId": "stat-formula-chebyshev",
    "conceptId": "stat-02-02",
    "title": "Chebyshev 不等式",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "以 Chebyshev 不等式估計，資料落在平均數加減 2 個標準差之外的機率上限為多少？",
    "given": [
      "k=2"
    ],
    "answer": "上限 25%；區間內至少 75%",
    "answerTex": "P(|X-\\mu|\\ge2\\sigma)\\le\\frac{1}{2^2}=25\\%",
    "steps": [
      {
        "title": "套用不等式",
        "body": "k 等於 2。",
        "latex": "P(|X-\\mu|\\ge k\\sigma)\\le\\frac{1}{k^2}"
      },
      {
        "title": "計算上限",
        "body": "1 除以 4 等於 25%。",
        "latex": "\\frac{1}{2^2}=25\\%"
      }
    ],
    "commonMistakes": "把 Chebyshev 的保守上界當成常態分配的精確機率；常態下 ±2σ 的機率約 95%，但 Chebyshev 只保證至少 75%。",
    "tags": [
      "Chebyshev",
      "機率上界"
    ]
  },
  {
    "id": "stat-ex-vol-annualized",
    "formulaId": "stat-formula-vol-annualized",
    "conceptId": "stat-02-02",
    "title": "年化波動度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "日報酬標準差為 1.5%，一年以 252 個交易日計算。年化波動度約為多少？",
    "given": [
      "\\sigma_{\\text{daily}}=1.5\\%",
      "252\\text{ 個交易日}"
    ],
    "answer": "年化波動度 ≈ 23.81%",
    "answerTex": "\\sigma_{\\text{annual}}=1.5\\%\\times\\sqrt{252}\\approx23.81\\%",
    "steps": [
      {
        "title": "計算根號 252",
        "body": "根號 252 約 15.8745。",
        "latex": "\\sqrt{252}\\approx15.8745"
      },
      {
        "title": "乘上日波動度",
        "body": "1.5% 乘 15.8745。",
        "latex": "1.5\\%\\times15.8745\\approx23.81\\%"
      }
    ],
    "commonMistakes": "把日波動度直接乘 252；在獨立同分布假設下應乘根號 252。",
    "tags": [
      "年化波動度",
      "平方根法則"
    ]
  },
  {
    "id": "stat-ex-laspeyres",
    "formulaId": "stat-formula-laspeyres",
    "conceptId": "stat-03-01",
    "title": "Laspeyres 物價指數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "基期價格 10、20，當期價格 12、22；基期數量 5、3。Laspeyres 指數為多少？",
    "given": [
      "P_0=(10,20),\\ P_t=(12,22)",
      "Q_0=(5,3)"
    ],
    "answer": "Laspeyres = 114.55",
    "answerTex": "L_t=\\frac{12(5)+22(3)}{10(5)+20(3)}\\times100=114.55",
    "steps": [
      {
        "title": "計算基期籃子成本",
        "body": "60 加 60 等於 110。",
        "latex": "\\sum P_0Q_0=10(5)+20(3)=110"
      },
      {
        "title": "以當期價格重估基期籃子",
        "body": "60 加 66 等於 126。",
        "latex": "\\sum P_tQ_0=12(5)+22(3)=126"
      },
      {
        "title": "相除乘 100",
        "body": "126 除以 110。",
        "latex": "L_t=\\frac{126}{110}\\times100=114.55"
      }
    ],
    "commonMistakes": "把 Laspeyres 與 Paasche 的權重期間顛倒；Laspeyres 固定基期數量。",
    "tags": [
      "Laspeyres",
      "物價指數"
    ]
  },
  {
    "id": "stat-ex-paasche",
    "formulaId": "stat-formula-paasche",
    "conceptId": "stat-03-01",
    "title": "Paasche 物價指數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "基期價格 10、20，當期價格 12、22；當期數量 4、4。Paasche 指數為多少？",
    "given": [
      "P_0=(10,20),\\ P_t=(12,22)",
      "Q_t=(4,4)"
    ],
    "answer": "Paasche = 113.33",
    "answerTex": "P_t=\\frac{12(4)+22(4)}{10(4)+20(4)}\\times100=113.33",
    "steps": [
      {
        "title": "以當期價格計算當期籃子",
        "body": "48 加 88 等於 136。",
        "latex": "\\sum P_tQ_t=12(4)+22(4)=136"
      },
      {
        "title": "以基期價格計算當期籃子",
        "body": "40 加 80 等於 120。",
        "latex": "\\sum P_0Q_t=10(4)+20(4)=120"
      },
      {
        "title": "相除乘 100",
        "body": "136 除以 120。",
        "latex": "P_t=\\frac{136}{120}\\times100=113.33"
      }
    ],
    "commonMistakes": "忽略 Paasche 使用當期數量，或把分子分母的價格期間顛倒。",
    "tags": [
      "Paasche",
      "物價指數"
    ]
  },
  {
    "id": "stat-ex-gdp-deflator",
    "formulaId": "stat-formula-gdp-deflator",
    "conceptId": "stat-03-02",
    "title": "GDP 平減指數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某年名目 GDP 為 1,100 億元，實質 GDP 為 1,000 億元。GDP 平減指數為多少？",
    "given": [
      "\\text{Nominal GDP}=1{,}100",
      "\\text{Real GDP}=1{,}000"
    ],
    "answer": "平減指數 = 110",
    "answerTex": "\\text{Deflator}=\\frac{1{,}100}{1{,}000}\\times100=110",
    "steps": [
      {
        "title": "名目除以實質",
        "body": "1,100 除以 1,000 等於 1.1。",
        "latex": "\\frac{1{,}100}{1{,}000}=1.1"
      },
      {
        "title": "乘 100",
        "body": "1.1 乘 100。",
        "latex": "1.1\\times100=110"
      }
    ],
    "commonMistakes": "把 GDP 平減指數與 CPI 混用；兩者的商品籃子與涵蓋範圍不同。",
    "tags": [
      "GDP 平減指數",
      "物價"
    ]
  },
  {
    "id": "stat-ex-real-value",
    "formulaId": "stat-formula-real-value",
    "conceptId": "stat-03-02",
    "title": "名目轉實質",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某名目金額為 1,100 億元，物價指數為 110。以基期價格計算的實質金額為多少？",
    "given": [
      "\\text{Nominal}=1{,}100",
      "\\text{Deflator}=110"
    ],
    "answer": "實質金額 = 1,000 億元",
    "answerTex": "\\text{Real}=\\frac{1{,}100}{110/100}=1{,}000",
    "steps": [
      {
        "title": "把指數轉成比例",
        "body": "110 除以 100 等於 1.10。",
        "latex": "\\frac{110}{100}=1.10"
      },
      {
        "title": "名目除以物價比例",
        "body": "1,100 除以 1.10。",
        "latex": "\\frac{1{,}100}{1.10}=1{,}000"
      }
    ],
    "commonMistakes": "忘記把指數除以 100，直接用 1,100 除以 110 得到 10。",
    "tags": [
      "實質值",
      "物價指數"
    ]
  },
  {
    "id": "stat-ex-fisher-equation",
    "formulaId": "stat-formula-fisher-equation",
    "conceptId": "stat-03-02",
    "title": "Fisher 方程式",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "名目利率 8%，通貨膨脹率 3%。實質利率的精確值與近似值各為多少？",
    "given": [
      "i=8\\%",
      "\\pi=3\\%"
    ],
    "answer": "精確值 4.85%；近似值 5%",
    "answerTex": "1+r=\\frac{1.08}{1.03}\\Rightarrow r\\approx4.85\\%,\\quad r\\approx i-\\pi=5\\%",
    "steps": [
      {
        "title": "精確式",
        "body": "1 加名目利率除以 1 加通膨率。",
        "latex": "1+r=\\frac{1.08}{1.03}\\approx1.04854"
      },
      {
        "title": "近似式",
        "body": "名目利率減通膨率。",
        "latex": "r\\approx8\\%-3\\%=5\\%"
      }
    ],
    "commonMistakes": "高通膨時仍只用 r≈i−π；通膨越高，近似誤差越大。",
    "tags": [
      "Fisher 方程式",
      "實質利率"
    ]
  },
  {
    "id": "stat-ex-growth-rate",
    "formulaId": "stat-formula-growth-rate",
    "conceptId": "stat-03-03",
    "title": "成長率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某變數由 200 成長到 220。成長率為多少？",
    "given": [
      "X_{t-1}=200",
      "X_t=220"
    ],
    "answer": "成長率 = 10%",
    "answerTex": "g_t=\\frac{220-200}{200}\\times100\\%=10\\%",
    "steps": [
      {
        "title": "計算變動量",
        "body": "220 減 200 等於 20。",
        "latex": "220-200=20"
      },
      {
        "title": "除以前期水準",
        "body": "20 除以 200。",
        "latex": "g_t=\\frac{20}{200}=10\\%"
      }
    ],
    "commonMistakes": "把水準值高低當成成長率；成長率是相對變動比例。",
    "tags": [
      "成長率",
      "年增率"
    ]
  },
  {
    "id": "stat-ex-rule-of-72",
    "formulaId": "stat-formula-rule-of-72",
    "conceptId": "stat-03-03",
    "title": "72 法則",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某投資年成長率 8%。以 72 法則估算資產翻倍所需年數。",
    "given": [
      "g=8\\%"
    ],
    "answer": "約 9 年",
    "answerTex": "T_{\\text{double}}\\approx\\frac{72}{8}=9",
    "steps": [
      {
        "title": "套用 72 法則",
        "body": "72 除以年成長率的百分數。",
        "latex": "T_{\\text{double}}\\approx\\frac{72}{g\\%}"
      },
      {
        "title": "代入數值",
        "body": "72 除以 8。",
        "latex": "T_{\\text{double}}\\approx9\\text{ 年}"
      }
    ],
    "commonMistakes": "把年成長率 8% 用 0.08 代入分母，得到 900 年；72 法則分母用百分數 8。",
    "tags": [
      "72 法則",
      "複利"
    ]
  },
  {
    "id": "stat-ex-quarterly-annualized",
    "formulaId": "stat-formula-quarterly-annualized",
    "conceptId": "stat-03-03",
    "title": "季增率年化",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某變數季增率為 2%。以複利方式年化，年成長率為多少？",
    "given": [
      "g_Q=2\\%"
    ],
    "answer": "年化成長率 ≈ 8.24%",
    "answerTex": "g_{\\text{annual}}=(1.02)^4-1\\approx8.24\\%",
    "steps": [
      {
        "title": "套用季增率年化",
        "body": "1 加季增率後開四次方。",
        "latex": "g_{\\text{annual}}=(1+g_Q)^4-1"
      },
      {
        "title": "代入數值",
        "body": "1.02 的四次方約 1.08243。",
        "latex": "(1.02)^4-1\\approx8.24\\%"
      }
    ],
    "commonMistakes": "把季增率直接乘 4 得到 8%，忽略複利效果。",
    "tags": [
      "季增率",
      "年化"
    ]
  },
  {
    "id": "stat-ex-addition-rule",
    "formulaId": "stat-formula-addition-rule",
    "conceptId": "stat-04-01",
    "title": "機率加法法則",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "P(A)=0.5、P(B)=0.4、P(A∩B)=0.2。P(A∪B) 為多少？",
    "given": [
      "P(A)=0.5,\\ P(B)=0.4",
      "P(A\\cap B)=0.2"
    ],
    "answer": "P(A∪B) = 0.7",
    "answerTex": "P(A\\cup B)=0.5+0.4-0.2=0.7",
    "steps": [
      {
        "title": "套用加法法則",
        "body": "兩事件機率相加後減去交集。",
        "latex": "P(A\\cup B)=P(A)+P(B)-P(A\\cap B)"
      },
      {
        "title": "代入數值",
        "body": "0.5 加 0.4 減 0.2。",
        "latex": "P(A\\cup B)=0.7"
      }
    ],
    "commonMistakes": "把獨立與互斥混為一談；互斥事件不可能同時發生，交集為 0。",
    "tags": [
      "加法法則",
      "聯集"
    ]
  },
  {
    "id": "stat-ex-market-cap-index",
    "formulaId": "stat-formula-market-cap-index",
    "conceptId": "stat-03-04",
    "title": "市值加權股價指數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "基期兩檔股票價格 10、20，股數 100、50；當期價格 12、18，股數不變。基期指數 100，市值加權指數為多少？",
    "given": [
      "P_0=(10,20),\\ Q_0=(100,50)",
      "P_t=(12,18),\\ Q_t=(100,50)",
      "I_0=100"
    ],
    "answer": "指數 = 105",
    "answerTex": "I_t=\\frac{12(100)+18(50)}{10(100)+20(50)}\\times100=105",
    "steps": [
      {
        "title": "計算基期市值",
        "body": "1,000 加 1,000 等於 2,000。",
        "latex": "\\sum P_0Q_0=2{,}000"
      },
      {
        "title": "計算當期市值",
        "body": "1,200 加 900 等於 2,100。",
        "latex": "\\sum P_tQ_t=2{,}100"
      },
      {
        "title": "相除乘基期指數",
        "body": "2,100 除以 2,000 乘 100。",
        "latex": "I_t=\\frac{2{,}100}{2{,}000}\\times100=105"
      }
    ],
    "commonMistakes": "把市值加權與價格加權混用；市值加權必須乘上股數。",
    "tags": [
      "市值加權",
      "股價指數"
    ]
  },
  {
    "id": "stat-ex-price-weighted-index",
    "formulaId": "stat-formula-price-weighted-index",
    "conceptId": "stat-03-04",
    "title": "價格加權股價指數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "基期兩檔股票價格 10、20；當期價格 12、18。基期指數 100，價格加權指數為多少？",
    "given": [
      "P_0=(10,20)",
      "P_t=(12,18)",
      "I_0=100"
    ],
    "answer": "指數 = 100",
    "answerTex": "I_t=\\frac{12+18}{10+20}\\times100=100",
    "steps": [
      {
        "title": "計算基期價格和",
        "body": "10 加 20 等於 30。",
        "latex": "\\sum P_0=30"
      },
      {
        "title": "計算當期價格和",
        "body": "12 加 18 等於 30。",
        "latex": "\\sum P_t=30"
      },
      {
        "title": "相除乘基期指數",
        "body": "30 除以 30 乘 100。",
        "latex": "I_t=\\frac{30}{30}\\times100=100"
      }
    ],
    "commonMistakes": "股票分割後未調整除數，導致價格加權指數跳動；價格加權指數需維持連續性。",
    "tags": [
      "價格加權",
      "股價指數"
    ]
  },
  {
    "id": "stat-ex-index-divisor",
    "formulaId": "stat-formula-index-divisor",
    "conceptId": "stat-03-04",
    "title": "指數除數調整",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某價格加權指數原除數 2.0；成分股分割前價格和 60，分割後價格和 30。新除數為多少？",
    "given": [
      "Divisor_{old}=2.0",
      "\\sum P_{before}=60,\\ \\sum P_{after}=30"
    ],
    "answer": "新除數 = 1.0",
    "answerTex": "Divisor_{new}=2.0\\times\\frac{30}{60}=1.0",
    "steps": [
      {
        "title": "套用除數調整",
        "body": "舊除數乘事件後價格和除以事件前價格和。",
        "latex": "Divisor_{new}=Divisor_{old}\\times\\frac{\\sum P_{after}}{\\sum P_{before}}"
      },
      {
        "title": "代入數值",
        "body": "2.0 乘 30/60。",
        "latex": "Divisor_{new}=2.0\\times0.5=1.0"
      }
    ],
    "commonMistakes": "把除數當成經濟指標，或事件後忘記調整；不調整會讓指數因分割而瞬間腰斬。",
    "tags": [
      "指數除數",
      "價格事件"
    ]
  },
  {
    "id": "stat-ex-total-return-index",
    "formulaId": "stat-formula-total-return-index",
    "conceptId": "stat-03-04",
    "title": "總報酬指數報酬",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "總報酬指數由 200 上升到 210。總報酬率為多少？",
    "given": [
      "I_{t-1}^{TR}=200",
      "I_t^{TR}=210"
    ],
    "answer": "總報酬率 = 5%",
    "answerTex": "R_t^{TR}=\\frac{210-200}{200}=5\\%",
    "steps": [
      {
        "title": "計算指數變動",
        "body": "210 減 200 等於 10。",
        "latex": "210-200=10"
      },
      {
        "title": "除以前期指數",
        "body": "10 除以 200。",
        "latex": "R_t^{TR}=\\frac{10}{200}=5\\%"
      }
    ],
    "commonMistakes": "用價格指數報酬與總報酬基金比較；總報酬指數已含股利再投資。",
    "tags": [
      "總報酬指數",
      "股利"
    ]
  },
  {
    "id": "stat-ex-scenario-variance",
    "formulaId": "stat-formula-scenario-variance",
    "conceptId": "stat-04-03",
    "title": "情境變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "三情境：景氣擴張機率 0.3、報酬 20%；正常機率 0.5、報酬 8%；衰退機率 0.2、報酬 −10%。報酬變異數與標準差為多少？",
    "given": [
      "p=(0.3,0.5,0.2)",
      "R=(20\\%,8\\%,-10\\%)"
    ],
    "answer": "變異數 108（%²）；標準差 10.39%",
    "answerTex": "\\sigma^2=108,\\quad\\sigma\\approx10.39\\%",
    "steps": [
      {
        "title": "計算期望報酬",
        "body": "0.3×20% 加 0.5×8% 加 0.2×(−10%) 等於 8%。",
        "latex": "E(R)=6\\%+4\\%-2\\%=8\\%"
      },
      {
        "title": "計算加權平方離差",
        "body": "離差為 12、0、−18，平方後加權。",
        "latex": "\\sigma^2=0.3(12)^2+0.5(0)^2+0.2(-18)^2=108"
      },
      {
        "title": "開根號",
        "body": "108 的平方根約 10.39%。",
        "latex": "\\sigma=\\sqrt{108}\\approx10.39\\%"
      }
    ],
    "commonMistakes": "情境機率未加總為 1，或忘記把離差平方；變異數的單位是百分比平方。",
    "tags": [
      "情境變異數",
      "期望報酬"
    ]
  },
  {
    "id": "stat-ex-expected-loss",
    "formulaId": "stat-formula-expected-loss",
    "conceptId": "stat-04-03",
    "title": "信用期望損失",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某債權違約機率 2%，違約損失率 40%，違約暴險額 500 萬元。期望損失為多少？",
    "given": [
      "PD=2\\%",
      "LGD=40\\%",
      "EAD=500\\text{ 萬元}"
    ],
    "answer": "期望損失 = 4 萬元",
    "answerTex": "EL=0.02\\times0.40\\times500=4\\text{ 萬元}",
    "steps": [
      {
        "title": "套用期望損失",
        "body": "違約機率乘違約損失率乘暴險額。",
        "latex": "EL=PD\\times LGD\\times EAD"
      },
      {
        "title": "代入數值",
        "body": "0.02 乘 0.4 乘 500。",
        "latex": "EL=4\\text{ 萬元}"
      }
    ],
    "commonMistakes": "把期望損失當成最大損失；尾端風險需另用 VaR 或 ES 衡量。",
    "tags": [
      "期望損失",
      "信用風險"
    ]
  },
  {
    "id": "stat-ex-sample-covariance",
    "formulaId": "stat-formula-sample-covariance",
    "conceptId": "stat-05-01",
    "title": "樣本共變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "成對樣本為 (1,2)、(2,4)、(3,8)。樣本共變異數為多少？",
    "given": [
      "x=(1,2,3),\\ y=(2,4,8)",
      "n=3"
    ],
    "answer": "樣本共變異數 = 3.0",
    "answerTex": "s_{XY}=\\frac{6}{3-1}=3.0",
    "steps": [
      {
        "title": "計算平均數",
        "body": "x 平均 2，y 平均 14/3。",
        "latex": "\\bar x=2,\\quad\\bar y=\\frac{14}{3}"
      },
      {
        "title": "計算交叉離差和",
        "body": "三組交叉離差合計 6。",
        "latex": "\\sum(x_i-\\bar x)(y_i-\\bar y)=6"
      },
      {
        "title": "除以 n−1",
        "body": "6 除以 2。",
        "latex": "s_{XY}=\\frac{6}{2}=3.0"
      }
    ],
    "commonMistakes": "分母誤用 n=3 得到 2；樣本共變異數使用 n−1。",
    "tags": [
      "樣本共變異數",
      "成對資料"
    ]
  },
  {
    "id": "stat-ex-portfolio-return",
    "formulaId": "stat-formula-portfolio-return",
    "conceptId": "stat-05-03",
    "title": "投資組合報酬",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "A、B 權重 60%、40%，報酬率 10%、20%。投資組合報酬率為多少？",
    "given": [
      "w_A=0.6,\\ R_A=10\\%",
      "w_B=0.4,\\ R_B=20\\%"
    ],
    "answer": "組合報酬 = 14%",
    "answerTex": "R_p=0.6(10\\%)+0.4(20\\%)=14\\%",
    "steps": [
      {
        "title": "加權各資產報酬",
        "body": "A 貢獻 6%，B 貢獻 8%。",
        "latex": "0.6(10\\%)=6\\%,\\quad0.4(20\\%)=8\\%"
      },
      {
        "title": "加總",
        "body": "6% 加 8%。",
        "latex": "R_p=14\\%"
      }
    ],
    "commonMistakes": "權重未加總為 1，或忽略再平衡時點；組合報酬是加權平均。",
    "tags": [
      "投資組合",
      "加權報酬"
    ]
  },
  {
    "id": "stat-ex-portfolio-variance",
    "formulaId": "stat-formula-portfolio-variance",
    "conceptId": "stat-05-03",
    "title": "投資組合變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "A、B 權重各 50%，標準差 20%、10%，相關係數 0.2。組合變異數與標準差為多少？",
    "given": [
      "w_A=w_B=0.5",
      "\\sigma_A=0.20,\\ \\sigma_B=0.10",
      "\\rho=0.2"
    ],
    "answer": "變異數 0.0145；標準差 12.04%",
    "answerTex": "\\sigma_p^2=0.0145,\\quad\\sigma_p\\approx12.04\\%",
    "steps": [
      {
        "title": "代入兩資產變異數",
        "body": "兩個加權變異數與交叉項。",
        "latex": "\\sigma_p^2=(0.5)^2(0.2)^2+(0.5)^2(0.1)^2+2(0.5)(0.5)(0.2)(0.2)(0.1)"
      },
      {
        "title": "整理變異數",
        "body": "0.01 加 0.0025 加 0.002。",
        "latex": "\\sigma_p^2=0.0145"
      },
      {
        "title": "開根號",
        "body": "標準差約 12.04%。",
        "latex": "\\sigma_p=\\sqrt{0.0145}\\approx12.04\\%"
      }
    ],
    "commonMistakes": "只加總個別變異數，忽略共變異數交叉項；分散效果來自相關性低於 1。",
    "tags": [
      "組合變異數",
      "共變異數"
    ]
  },
  {
    "id": "stat-ex-perfect-hedge-weight",
    "formulaId": "stat-formula-perfect-hedge-weight",
    "conceptId": "stat-05-04",
    "title": "完全避險組合權重",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "A、B 標準差 20%、10%，相關係數 −1。完全避險組合的權重為多少？",
    "given": [
      "\\sigma_A=0.20,\\ \\sigma_B=0.10",
      "\\rho=-1"
    ],
    "answer": "wA = 33.33%；wB = 66.67%",
    "answerTex": "w_A=\\frac{0.10}{0.20+0.10}=33.33\\%,\\quad w_B=66.67\\%",
    "steps": [
      {
        "title": "套用 ρ=−1 的完全避險權重",
        "body": "A 的權重為 B 標準差除以兩標準差和。",
        "latex": "w_A=\\frac{\\sigma_B}{\\sigma_A+\\sigma_B}"
      },
      {
        "title": "代入數值",
        "body": "0.10 除以 0.30。",
        "latex": "w_A=\\frac{0.10}{0.30}=33.33\\%"
      },
      {
        "title": "計算 B 權重",
        "body": "1 減 33.33%。",
        "latex": "w_B=66.67\\%"
      }
    ],
    "commonMistakes": "把權重公式顛倒成 σA/(σA+σB)，或以為 ρ=−1 一定需要放空；本題權重都在 0 與 1 之間。",
    "tags": [
      "完全避險",
      "相關係數"
    ]
  },
  {
    "id": "stat-ex-equal-weight-variance",
    "formulaId": "stat-formula-equal-weight-variance",
    "conceptId": "stat-05-04",
    "title": "等權重組合變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "10 個資產等權重，平均變異數 0.04，平均共變異數 0.01。組合變異數與標準差為多少？",
    "given": [
      "n=10",
      "\\bar{\\sigma}^2=0.04,\\ \\bar{\\sigma}_{ij}=0.01"
    ],
    "answer": "變異數 0.013；標準差 11.40%",
    "answerTex": "\\sigma_p^2=\\frac{1}{10}(0.04)+\\frac{9}{10}(0.01)=0.013",
    "steps": [
      {
        "title": "套用等權重公式",
        "body": "平均變異數乘 1/n，平均共變異數乘 1−1/n。",
        "latex": "\\sigma_p^2=\\frac{1}{n}\\bar{\\sigma}^2+\\left(1-\\frac{1}{n}\\right)\\bar{\\sigma}_{ij}"
      },
      {
        "title": "代入數值",
        "body": "0.004 加 0.009。",
        "latex": "\\sigma_p^2=0.004+0.009=0.013"
      },
      {
        "title": "開根號",
        "body": "標準差約 11.40%。",
        "latex": "\\sigma_p=\\sqrt{0.013}\\approx11.40\\%"
      }
    ],
    "commonMistakes": "以為資產數 n 越大組合風險一定降到 0；極限是平均共變異數，不是 0。",
    "tags": [
      "等權重",
      "分散極限"
    ]
  },
  {
    "id": "stat-ex-correlation-t",
    "formulaId": "stat-formula-correlation-t",
    "conceptId": "stat-05-02",
    "title": "相關係數 t 檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本相關係數 0.5，樣本數 18。檢定母體相關係數為 0 的 t 統計量約為多少？",
    "given": [
      "r=0.5",
      "n=18"
    ],
    "answer": "t ≈ 2.31，df=16",
    "answerTex": "t=0.5\\sqrt{\\frac{16}{1-0.25}}\\approx2.31",
    "steps": [
      {
        "title": "套用相關係數 t",
        "body": "自由度為 n−2=16。",
        "latex": "t=r\\sqrt{\\frac{n-2}{1-r^2}}"
      },
      {
        "title": "代入數值",
        "body": "0.5 乘根號 16/0.75。",
        "latex": "t=0.5\\sqrt{21.333}\\approx2.31"
      }
    ],
    "commonMistakes": "把相關顯著解讀成因果關係，或自由度用 n−1；相關係數檢定自由度是 n−2。",
    "tags": [
      "相關係數",
      "t 檢定"
    ]
  },
  {
    "id": "stat-ex-normal-density",
    "formulaId": "stat-formula-normal-density",
    "conceptId": "stat-06-02",
    "title": "常態分配密度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "標準常態分配在 x=0 的密度值為多少？",
    "given": [
      "\\mu=0,\\ \\sigma=1",
      "x=0"
    ],
    "answer": "密度 ≈ 0.3989",
    "answerTex": "f(0)=\\frac{1}{\\sqrt{2\\pi}}\\approx0.3989",
    "steps": [
      {
        "title": "代入常態密度",
        "body": "標準常態在 0 的指數項為 1。",
        "latex": "f(0)=\\frac{1}{1\\sqrt{2\\pi}}e^0"
      },
      {
        "title": "計算數值",
        "body": "1 除以根號 2π。",
        "latex": "f(0)\\approx0.3989"
      }
    ],
    "commonMistakes": "把密度值 0.3989 當成單點機率；連續分配單點機率為 0。",
    "tags": [
      "常態密度",
      "機率密度"
    ]
  },
  {
    "id": "stat-ex-uniform-mean-var",
    "formulaId": "stat-formula-uniform-mean-var",
    "conceptId": "stat-06-03",
    "title": "均勻分配的平均與變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "X 服從 U(2,8)。平均數、變異數與標準差為多少？",
    "given": [
      "a=2,\\ b=8"
    ],
    "answer": "平均 5；變異數 3；標準差 1.732",
    "answerTex": "E(X)=5,\\quad\\operatorname{Var}(X)=3,\\quad\\sigma\\approx1.732",
    "steps": [
      {
        "title": "計算平均數",
        "body": "上下界相加除以 2。",
        "latex": "E(X)=\\frac{2+8}{2}=5"
      },
      {
        "title": "計算變異數",
        "body": "區間長度平方除以 12。",
        "latex": "\\operatorname{Var}(X)=\\frac{(8-2)^2}{12}=3"
      },
      {
        "title": "開根號",
        "body": "標準差約 1.732。",
        "latex": "\\sigma=\\sqrt3\\approx1.732"
      }
    ],
    "commonMistakes": "把平均數寫成 (a−b)/2，或把變異數寫成 (b−a)/12；變異數分母是 12，且長度要平方。",
    "tags": [
      "均勻分配",
      "平均數",
      "變異數"
    ]
  },
  {
    "id": "stat-ex-exponential",
    "formulaId": "stat-formula-exponential",
    "conceptId": "stat-06-03",
    "title": "指數分配",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某事件平均每小時發生 0.25 次。等待時間的平均值與超過 4 小時的機率為多少？",
    "given": [
      "\\lambda=0.25",
      "t=4"
    ],
    "answer": "平均等待 4 小時；P(T>4)≈36.79%",
    "answerTex": "E(T)=\\frac{1}{0.25}=4,\\quad P(T>4)=e^{-1}\\approx36.79\\%",
    "steps": [
      {
        "title": "計算平均等待時間",
        "body": "平均率 λ 的倒數。",
        "latex": "E(T)=\\frac{1}{\\lambda}=4"
      },
      {
        "title": "計算尾端機率",
        "body": "指數分配的存活函數為 e 的負 λt。",
        "latex": "P(T>4)=e^{-0.25\\times4}=e^{-1}\\approx36.79\\%"
      }
    ],
    "commonMistakes": "把 λ=0.25 當成平均等待時間；平均等待時間是 1/λ=4 小時。",
    "tags": [
      "指數分配",
      "等待時間"
    ]
  },
  {
    "id": "stat-ex-wiener-process",
    "formulaId": "stat-formula-wiener-process",
    "conceptId": "stat-06-03",
    "title": "Wiener 過程的變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "標準 Wiener 過程 W 從 0 開始。W5 的變異數與標準差為多少？",
    "given": [
      "W_0=0",
      "t=5"
    ],
    "answer": "變異數 5；標準差 2.236",
    "answerTex": "\\operatorname{Var}(W_5)=5,\\quad\\sigma=\\sqrt5\\approx2.236",
    "steps": [
      {
        "title": "套用 Wiener 變異數",
        "body": "變異數等於時間長度。",
        "latex": "\\operatorname{Var}(W_t)=t"
      },
      {
        "title": "代入 t=5",
        "body": "變異數 5，標準差根號 5。",
        "latex": "\\operatorname{Var}(W_5)=5,\\quad\\sigma\\approx2.236"
      }
    ],
    "commonMistakes": "把 Wiener 過程當成可微的平滑函數，或把變異數算成 t²=25。",
    "tags": [
      "Wiener 過程",
      "布朗運動"
    ]
  },
  {
    "id": "stat-ex-gbm",
    "formulaId": "stat-formula-gbm",
    "conceptId": "stat-06-03",
    "title": "幾何布朗運動的價格",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "GBM 的 S0=100、μ=10%、σ=20%、t=1，Wiener 衝擊 W1=0.1。S1 約為多少？",
    "given": [
      "S_0=100,\\ \\mu=0.10,\\ \\sigma=0.20",
      "t=1,\\ W_1=0.1"
    ],
    "answer": "S1 ≈ 110.52",
    "answerTex": "S_1=100\\exp\\left[(0.10-0.02)(1)+0.20(0.1)\\right]\\approx110.52",
    "steps": [
      {
        "title": "計算漂移與隨機項",
        "body": "漂移扣掉 σ²/2 後為 0.08，隨機項為 0.02。",
        "latex": "\\left(0.10-\\frac{0.20^2}{2}\\right)(1)+0.20(0.1)=0.08+0.02=0.10"
      },
      {
        "title": "取指數乘初始價格",
        "body": "100 乘 e 的 0.10 次方。",
        "latex": "S_1=100e^{0.10}\\approx110.52"
      }
    ],
    "commonMistakes": "把 μ=10% 直接當成期望算術報酬，忘記漂移項要扣 σ²/2。",
    "tags": [
      "GBM",
      "資產價格"
    ]
  },
  {
    "id": "stat-ex-finite-population-se",
    "formulaId": "stat-formula-finite-population-se",
    "conceptId": "stat-07-01",
    "title": "有限母體修正標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "母體 100 人，抽取 25 人，樣本標準差 10。樣本平均數的標準誤為多少？",
    "given": [
      "N=100,\\ n=25",
      "s=10"
    ],
    "answer": "SE ≈ 1.74",
    "answerTex": "\\mathrm{SE}=\\frac{10}{\\sqrt{25}}\\sqrt{\\frac{100-25}{100-1}}\\approx1.74",
    "steps": [
      {
        "title": "計算一般標準誤",
        "body": "10 除以根號 25 等於 2。",
        "latex": "\\frac{s}{\\sqrt n}=\\frac{10}{5}=2"
      },
      {
        "title": "乘有限母體修正",
        "body": "修正因子為根號 75/99。",
        "latex": "\\sqrt{\\frac{75}{99}}\\approx0.8704"
      },
      {
        "title": "相乘",
        "body": "2 乘 0.8704。",
        "latex": "\\mathrm{SE}\\approx1.74"
      }
    ],
    "commonMistakes": "抽樣比例很小時仍硬套修正因子；此時修正因子接近 1，可直接忽略。",
    "tags": [
      "有限母體",
      "標準誤"
    ]
  },
  {
    "id": "stat-ex-clt",
    "formulaId": "stat-formula-clt",
    "conceptId": "stat-07-01",
    "title": "中央極限定理",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "母體平均 50、標準差 12，抽取 36 個樣本。樣本平均數超過 53 的機率約為多少？",
    "given": [
      "\\mu=50,\\ \\sigma=12,\\ n=36",
      "\\bar x=53"
    ],
    "answer": "機率 ≈ 6.68%",
    "answerTex": "Z=\\frac{53-50}{12/\\sqrt{36}}=1.5,\\quad P(Z>1.5)\\approx6.68\\%",
    "steps": [
      {
        "title": "計算標準誤",
        "body": "12 除以根號 36 等於 2。",
        "latex": "\\mathrm{SE}=\\frac{12}{6}=2"
      },
      {
        "title": "標準化",
        "body": "53 減 50 除以 2 等於 1.5。",
        "latex": "Z=\\frac{3}{2}=1.5"
      },
      {
        "title": "查右尾機率",
        "body": "標準常態大於 1.5 的機率約 6.68%。",
        "latex": "P(Z>1.5)\\approx6.68\\%"
      }
    ],
    "commonMistakes": "以為原始母體會變成常態；CLT 說的是樣本平均數的抽樣分配近似常態。",
    "tags": [
      "中央極限定理",
      "抽樣分配"
    ]
  },
  {
    "id": "stat-ex-t-statistic",
    "formulaId": "stat-formula-t-statistic",
    "conceptId": "stat-07-02",
    "title": "t 統計量",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "樣本平均 52、虛無平均 50、樣本標準差 8、樣本數 16。t 統計量與自由度為多少？",
    "given": [
      "\\bar x=52,\\ \\mu=50",
      "s=8,\\ n=16"
    ],
    "answer": "t = 1.00，df=15",
    "answerTex": "t=\\frac{52-50}{8/\\sqrt{16}}=1.00,\\quad df=15",
    "steps": [
      {
        "title": "計算標準誤",
        "body": "8 除以根號 16 等於 2。",
        "latex": "\\frac{s}{\\sqrt n}=\\frac{8}{4}=2"
      },
      {
        "title": "計算 t",
        "body": "平均數差 2 除以 2。",
        "latex": "t=\\frac{2}{2}=1.00"
      },
      {
        "title": "自由度",
        "body": "n−1 等於 15。",
        "latex": "df=15"
      }
    ],
    "commonMistakes": "母體標準差已知卻仍用 t 分配；此時應使用 Z 檢定。",
    "tags": [
      "t 統計量",
      "自由度"
    ]
  },
  {
    "id": "stat-ex-chi-square-distribution",
    "formulaId": "stat-formula-chi-square",
    "conceptId": "stat-07-02",
    "title": "卡方統計量與自由度",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "常態母體抽取 16 個樣本，樣本變異數 10，母體變異數 5。卡方統計量與自由度為多少？",
    "given": [
      "n=16,\\ s^2=10,\\ \\sigma^2=5"
    ],
    "answer": "χ² = 30，df = 15",
    "answerTex": "\\chi^2=\\frac{15\\times10}{5}=30,\\quad df=15",
    "steps": [
      {
        "title": "套用卡方統計量",
        "body": "n−1 乘樣本變異數除以母體變異數。",
        "latex": "\\chi^2=\\frac{(n-1)s^2}{\\sigma^2}"
      },
      {
        "title": "代入數值",
        "body": "15 乘 10 除以 5。",
        "latex": "\\chi^2=\\frac{150}{5}=30"
      },
      {
        "title": "自由度",
        "body": "自由度為 n−1=15。",
        "latex": "df=15"
      }
    ],
    "commonMistakes": "把卡方變異數檢定用於明顯非常態的母體，或自由度用 n=16。",
    "tags": [
      "卡方統計量",
      "抽樣分配"
    ]
  },
  {
    "id": "stat-ex-f-statistic",
    "formulaId": "stat-formula-f-statistic",
    "conceptId": "stat-07-02",
    "title": "F 統計量",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "兩組樣本變異數 25、16，母體變異數 20、16，樣本數皆 21。F 統計量與自由度為多少？",
    "given": [
      "s_1^2=25,\\ \\sigma_1^2=20",
      "s_2^2=16,\\ \\sigma_2^2=16",
      "n_1=n_2=21"
    ],
    "answer": "F = 1.25，df = (20,20)",
    "answerTex": "F=\\frac{25/20}{16/16}=1.25,\\quad df=(20,20)",
    "steps": [
      {
        "title": "標準化兩組樣本變異數",
        "body": "第一組 25/20=1.25，第二組 16/16=1。",
        "latex": "\\frac{s_1^2}{\\sigma_1^2}=1.25,\\quad\\frac{s_2^2}{\\sigma_2^2}=1"
      },
      {
        "title": "相除",
        "body": "1.25 除以 1。",
        "latex": "F=1.25"
      },
      {
        "title": "自由度",
        "body": "兩組皆為 21−1=20。",
        "latex": "df=(20,20)"
      }
    ],
    "commonMistakes": "分子分母自由度顛倒，或把樣本變異數直接相除而沒有除以母體變異數。",
    "tags": [
      "F 統計量",
      "變異數檢定"
    ]
  },
  {
    "id": "stat-ex-design-effect",
    "formulaId": "stat-formula-design-effect",
    "conceptId": "stat-07-01",
    "title": "設計效果與有效樣本數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "複雜抽樣的設計效果為 2.5，實際樣本數 500。有效樣本數為多少？",
    "given": [
      "\\mathrm{DEFF}=2.5",
      "n=500"
    ],
    "answer": "有效樣本數 200",
    "answerTex": "n_{\\text{eff}}=\\frac{500}{2.5}=200",
    "steps": [
      {
        "title": "套用有效樣本數",
        "body": "實際樣本數除以設計效果。",
        "latex": "n_{\\text{eff}}=\\frac{n}{\\mathrm{DEFF}}"
      },
      {
        "title": "代入數值",
        "body": "500 除以 2.5。",
        "latex": "n_{\\text{eff}}=200"
      }
    ],
    "commonMistakes": "把 DEFF 當成無條件大於 1；分層設計的設計效果可能小於 1，有效樣本數反而增加。",
    "tags": [
      "設計效果",
      "複雜抽樣"
    ]
  },
  {
    "id": "stat-ex-bootstrap-se",
    "formulaId": "stat-formula-bootstrap-se",
    "conceptId": "stat-07-06",
    "title": "Bootstrap 標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "4 次 bootstrap 估計值為 10、12、14、16。Bootstrap 標準誤約為多少？",
    "given": [
      "\\hat\\theta^*=(10,12,14,16)",
      "B=4"
    ],
    "answer": "Bootstrap SE ≈ 2.58",
    "answerTex": "\\widehat{\\mathrm{SE}}_{\\text{boot}}=\\sqrt{\\frac{20}{3}}\\approx2.58",
    "steps": [
      {
        "title": "計算 bootstrap 平均",
        "body": "四個估計值平均 13。",
        "latex": "\\bar{\\hat\\theta}^*=13"
      },
      {
        "title": "計算離差平方和",
        "body": "離差為 −3、−1、1、3，平方和 20。",
        "latex": "\\sum(\\hat\\theta_b^*-13)^2=20"
      },
      {
        "title": "除以 B−1 開根號",
        "body": "20 除以 3 再開根號。",
        "latex": "\\sqrt{\\frac{20}{3}}\\approx2.58"
      }
    ],
    "commonMistakes": "把 bootstrap 標準誤當成原始資料標準差，或分母用 B 而不是 B−1。",
    "tags": [
      "Bootstrap",
      "標準誤"
    ]
  },
  {
    "id": "stat-ex-bootstrap-percentile",
    "formulaId": "stat-formula-bootstrap-percentile",
    "conceptId": "stat-07-06",
    "title": "Bootstrap 百分位數信賴區間",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Bootstrap 分布的 2.5% 分位數為 1.8、97.5% 分位數為 2.6。95% 百分位數信賴區間為多少？",
    "given": [
      "q_{0.025}^*=1.8",
      "q_{0.975}^*=2.6"
    ],
    "answer": "95% CI = [1.8, 2.6]",
    "answerTex": "[q_{0.025}^*,\\ q_{0.975}^*]=[1.8,\\ 2.6]",
    "steps": [
      {
        "title": "確認尾端機率",
        "body": "95% 區間兩側各留 2.5%。",
        "latex": "\\alpha/2=0.025,\\quad1-\\alpha/2=0.975"
      },
      {
        "title": "取分位數",
        "body": "直接取 bootstrap 分布的 2.5% 與 97.5% 分位數。",
        "latex": "[1.8,\\ 2.6]"
      }
    ],
    "commonMistakes": "取 5% 與 95% 分位數而不是 2.5% 與 97.5%，或假設百分位數區間一定對稱。",
    "tags": [
      "Bootstrap",
      "百分位數",
      "信賴區間"
    ]
  },
  {
    "id": "stat-ex-regression-line",
    "formulaId": "stat-formula-regression-line",
    "conceptId": "stat-09-01",
    "title": "迴歸配適值",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "迴歸估計式為 yhat=2+1.5x。當 x=4 時，配適值為多少？",
    "given": [
      "\\hat y=2+1.5x",
      "x=4"
    ],
    "answer": "yhat = 8.0",
    "answerTex": "\\hat y=2+1.5(4)=8.0",
    "steps": [
      {
        "title": "代入 x",
        "body": "1.5 乘 4 等於 6。",
        "latex": "1.5(4)=6"
      },
      {
        "title": "加上截距",
        "body": "2 加 6。",
        "latex": "\\hat y=8.0"
      }
    ],
    "commonMistakes": "把配適值當成真實值，忽略殘差；配適值只是迴歸線上的預測。",
    "tags": [
      "迴歸線",
      "配適值"
    ]
  },
  {
    "id": "stat-ex-ols-intercept",
    "formulaId": "stat-formula-ols-intercept",
    "conceptId": "stat-09-01",
    "title": "OLS 截距",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "Y 平均 10、X 平均 3、OLS 斜率 2。OLS 截距為多少？",
    "given": [
      "\\bar y=10,\\ \\bar x=3",
      "\\hat\\beta_1=2"
    ],
    "answer": "截距 = 4",
    "answerTex": "\\hat\\beta_0=10-2(3)=4",
    "steps": [
      {
        "title": "套用截距公式",
        "body": "迴歸線通過樣本平均點。",
        "latex": "\\hat\\beta_0=\\bar y-\\hat\\beta_1\\bar x"
      },
      {
        "title": "代入數值",
        "body": "10 減 6。",
        "latex": "\\hat\\beta_0=4"
      }
    ],
    "commonMistakes": "在沒有截距的模型中仍套用此式，或把公式寫成 ybar 加斜率乘 xbar。",
    "tags": [
      "OLS 截距",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-beta-hat-se",
    "formulaId": "stat-formula-beta-hat-se",
    "conceptId": "stat-09-02",
    "title": "斜率標準誤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "殘差標準誤 2，X 的離差平方和 16。斜率標準誤為多少？",
    "given": [
      "s_e=2",
      "\\sum(x_i-\\bar x)^2=16"
    ],
    "answer": "SE = 0.50",
    "answerTex": "\\mathrm{SE}(\\hat\\beta_1)=\\frac{2}{\\sqrt{16}}=0.50",
    "steps": [
      {
        "title": "套用斜率標準誤",
        "body": "殘差標準誤除以 X 離差平方和的平方根。",
        "latex": "\\mathrm{SE}(\\hat\\beta_1)=\\frac{s_e}{\\sqrt{\\sum(x_i-\\bar x)^2}}"
      },
      {
        "title": "代入數值",
        "body": "根號 16 等於 4。",
        "latex": "\\mathrm{SE}=\\frac{2}{4}=0.50"
      }
    ],
    "commonMistakes": "忽略異質變異，直接使用一般標準誤；若殘差變異不固定，應使用穩健標準誤。",
    "tags": [
      "斜率標準誤",
      "迴歸推論"
    ]
  },
  {
    "id": "stat-ex-coefficient-t",
    "formulaId": "stat-formula-coefficient-t",
    "conceptId": "stat-09-02",
    "title": "迴歸係數 t 檢定",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "斜率估計 1.5、虛無斜率 0、斜率標準誤 0.5，樣本數 18。t 統計量與自由度為多少？",
    "given": [
      "\\hat\\beta_1=1.5,\\ \\beta_{1,0}=0",
      "\\mathrm{SE}(\\hat\\beta_1)=0.5,\\ n=18"
    ],
    "answer": "t = 3.00，df = 16",
    "answerTex": "t=\\frac{1.5-0}{0.5}=3.00,\\quad df=16",
    "steps": [
      {
        "title": "套用係數 t",
        "body": "斜率差除以斜率標準誤。",
        "latex": "t=\\frac{\\hat\\beta_1-\\beta_{1,0}}{\\mathrm{SE}(\\hat\\beta_1)}"
      },
      {
        "title": "代入數值",
        "body": "1.5 除以 0.5。",
        "latex": "t=3.00"
      },
      {
        "title": "自由度",
        "body": "簡單迴歸自由度為 n−2=16。",
        "latex": "df=16"
      }
    ],
    "commonMistakes": "用常態臨界值取代小樣本 t 臨界值，或自由度用 n−1。",
    "tags": [
      "係數 t",
      "迴歸檢定"
    ]
  },
  {
    "id": "stat-ex-coefficient-ci",
    "formulaId": "stat-formula-coefficient-ci",
    "conceptId": "stat-09-02",
    "title": "迴歸係數信賴區間",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "斜率估計 1.5、標準誤 0.5，t 臨界值 2.12。95% 信賴區間為多少？",
    "given": [
      "\\hat\\beta_1=1.5",
      "\\mathrm{SE}=0.5,\\ t_{0.025,16}=2.12"
    ],
    "answer": "95% CI = [0.44, 2.56]",
    "answerTex": "1.5\\pm2.12(0.5)=[0.44,\\ 2.56]",
    "steps": [
      {
        "title": "計算誤差範圍",
        "body": "2.12 乘 0.5 等於 1.06。",
        "latex": "2.12\\times0.5=1.06"
      },
      {
        "title": "加減",
        "body": "1.5 加減 1.06。",
        "latex": "[0.44,\\ 2.56]"
      }
    ],
    "commonMistakes": "區間含 0 仍宣稱斜率顯著；95% 區間含 0 時，雙尾 5% 檢定通常不拒絕。",
    "tags": [
      "係數信賴區間",
      "迴歸"
    ]
  },
  {
    "id": "stat-ex-min-var-hedge-ratio",
    "formulaId": "stat-formula-min-var-hedge-ratio",
    "conceptId": "stat-09-04",
    "title": "最小變異數避險比率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "現貨與期貨相關係數 0.8，現貨標準差 20%、期貨標準差 10%。最小變異數避險比率為多少？",
    "given": [
      "\\rho=0.8",
      "\\sigma_S=20\\%,\\ \\sigma_F=10\\%"
    ],
    "answer": "h* = 1.6",
    "answerTex": "h^*=0.8\\times\\frac{0.20}{0.10}=1.6",
    "steps": [
      {
        "title": "套用避險比率",
        "body": "相關係數乘現貨標準差除以期貨標準差。",
        "latex": "h^*=\\rho\\frac{\\sigma_S}{\\sigma_F}"
      },
      {
        "title": "代入數值",
        "body": "0.8 乘 2。",
        "latex": "h^*=1.6"
      }
    ],
    "commonMistakes": "把避險比率當成 1，忽略現貨與期貨波動差異；本題需要 1.6 單位期貨對 1 單位現貨。",
    "tags": [
      "避險比率",
      "期貨"
    ]
  },
  {
    "id": "stat-ex-hedge-effectiveness",
    "formulaId": "stat-formula-hedge-effectiveness",
    "conceptId": "stat-09-04",
    "title": "避險效果",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "現貨與期貨相關係數 0.8。採用最小變異數避險比率後，避險效果為多少？",
    "given": [
      "\\rho=0.8"
    ],
    "answer": "避險效果 = 64%",
    "answerTex": "HE=\\rho^2=0.8^2=0.64",
    "steps": [
      {
        "title": "套用避險效果",
        "body": "最適避險比率下，避險效果等於相關係數平方。",
        "latex": "HE=\\rho^2"
      },
      {
        "title": "代入數值",
        "body": "0.8 的平方。",
        "latex": "HE=0.64=64\\%"
      }
    ],
    "commonMistakes": "把避險效果當成相關係數 80%，或與避險損益混淆；避險效果是變異數下降比例。",
    "tags": [
      "避險效果",
      "變異數"
    ]
  },
  {
    "id": "stat-ex-hedge-lots",
    "formulaId": "stat-formula-hedge-lots",
    "conceptId": "stat-09-04",
    "title": "避險口數",
    "difficulty": "進階",
    "type": "計算",
    "prompt": "現貨部位 10,000 單位、每口期貨 4,000 單位、最適避險比率 1.6；另有組合價值 1,000 萬元、Beta 1.2、期貨指數 20,000 點、每點 50 元。求兩種避險口數。",
    "given": [
      "h^*=1.6,\\ Q_A=10{,}000,\\ Q_F=4{,}000",
      "\\beta=1.2,\\ V_A=10{,}000{,}000,\\ F=20{,}000,\\ m=50"
    ],
    "answer": "最小變異數避險 4 口；Beta 避險 12 口",
    "answerTex": "N^*=\\frac{1.6(10{,}000)}{4{,}000}=4,\\quad N_\\beta=\\frac{1.2(10{,}000{,}000)}{20{,}000\\times50}=12",
    "steps": [
      {
        "title": "最小變異數避險口數",
        "body": "避險比率乘現貨部位除以每口契約數量。",
        "latex": "N^*=\\frac{1.6\\times10{,}000}{4{,}000}=4"
      },
      {
        "title": "Beta 避險口數",
        "body": "Beta 乘組合價值除以期貨契約價值。",
        "latex": "N_\\beta=\\frac{1.2\\times10{,}000{,}000}{20{,}000\\times50}=12"
      }
    ],
    "commonMistakes": "忘記除以每口契約數量或每點乘數，導致口數放大 4,000 倍或 50 倍。",
    "tags": [
      "避險口數",
      "Beta 避險"
    ]
  },
  {
    "id": "stat-ex-ar1",
    "formulaId": "stat-formula-ar1",
    "conceptId": "stat-11-02",
    "title": "AR(1) 下一期值",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "AR(1) 模型 Yt=2+0.5Yt−1+εt，上一期 Y=10、本期衝擊 1。Yt 為多少？",
    "given": [
      "c=2,\\ \\phi=0.5",
      "Y_{t-1}=10,\\ \\epsilon_t=1"
    ],
    "answer": "Yt = 8",
    "answerTex": "Y_t=2+0.5(10)+1=8",
    "steps": [
      {
        "title": "代入 AR(1)",
        "body": "常數項加 AR 係數乘上一期值，再加衝擊。",
        "latex": "Y_t=c+\\phi Y_{t-1}+\\epsilon_t"
      },
      {
        "title": "計算",
        "body": "2 加 5 加 1。",
        "latex": "Y_t=8"
      }
    ],
    "commonMistakes": "忽略單根檢定，直接對近單根序列做推論；|φ|<1 才是平穩 AR(1)。",
    "tags": [
      "AR(1)",
      "時間序列"
    ]
  },
  {
    "id": "stat-ex-garch",
    "formulaId": "stat-formula-garch",
    "conceptId": "stat-11-03",
    "title": "GARCH(1,1) 本期變異數",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "GARCH(1,1) 的 ω=0.000001、α=0.1、β=0.85，上一期衝擊平方 0.0004、上一期變異數 0.0002。本期變異數與波動度為多少？",
    "given": [
      "\\omega=0.000001,\\ \\alpha=0.1,\\ \\beta=0.85",
      "\\epsilon_{t-1}^2=0.0004,\\ \\sigma_{t-1}^2=0.0002"
    ],
    "answer": "變異數 0.000211；波動度 1.45%",
    "answerTex": "\\sigma_t^2=0.000001+0.1(0.0004)+0.85(0.0002)=0.000211",
    "steps": [
      {
        "title": "套用 GARCH",
        "body": "ω 加 α 乘衝擊平方，再加 β 乘前期變異數。",
        "latex": "\\sigma_t^2=\\omega+\\alpha\\epsilon_{t-1}^2+\\beta\\sigma_{t-1}^2"
      },
      {
        "title": "代入數值",
        "body": "0.000001 加 0.00004 加 0.00017。",
        "latex": "\\sigma_t^2=0.000211"
      },
      {
        "title": "開根號",
        "body": "波動度約 1.45%。",
        "latex": "\\sigma_t=\\sqrt{0.000211}\\approx1.45\\%"
      }
    ],
    "commonMistakes": "忽略結構變動，把歷史波動度持續外推；GARCH 只描述波動度叢聚，不會預測方向。",
    "tags": [
      "GARCH",
      "波動度"
    ]
  },
  {
    "id": "stat-ex-information-ratio",
    "formulaId": "stat-formula-information-ratio",
    "conceptId": "stat-12-03",
    "title": "資訊比率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合相對基準的年化主動報酬 3%，追蹤誤差 4%。資訊比率為多少？",
    "given": [
      "E(R_p-R_b)=3\\%",
      "\\sigma(R_p-R_b)=4\\%"
    ],
    "answer": "IR = 0.75",
    "answerTex": "IR=\\frac{3\\%}{4\\%}=0.75",
    "steps": [
      {
        "title": "套用資訊比率",
        "body": "主動報酬除以追蹤誤差。",
        "latex": "IR=\\frac{E(R_p-R_b)}{\\sigma(R_p-R_b)}"
      },
      {
        "title": "代入數值",
        "body": "3% 除以 4%。",
        "latex": "IR=0.75"
      }
    ],
    "commonMistakes": "把追蹤誤差與總標準差混用；資訊比率的分母是主動報酬的波動。",
    "tags": [
      "資訊比率",
      "追蹤誤差"
    ]
  },
  {
    "id": "stat-ex-sortino",
    "formulaId": "stat-formula-sortino",
    "conceptId": "stat-12-03",
    "title": "Sortino 指標",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "投資組合期望報酬 12%，無風險利率 2%，下行標準差 8%。Sortino 指標為多少？",
    "given": [
      "E(R_p)=12\\%,\\ R_f=2\\%",
      "\\sigma_{\\text{down}}=8\\%"
    ],
    "answer": "Sortino = 1.25",
    "answerTex": "\\text{Sortino}=\\frac{12\\%-2\\%}{8\\%}=1.25",
    "steps": [
      {
        "title": "計算超額報酬",
        "body": "12% 減 2% 等於 10%。",
        "latex": "12\\%-2\\%=10\\%"
      },
      {
        "title": "除以下行標準差",
        "body": "10% 除以 8%。",
        "latex": "\\text{Sortino}=1.25"
      }
    ],
    "commonMistakes": "用總標準差取代下行標準差，失去 Sortino 只懲罰下行波動的意義。",
    "tags": [
      "Sortino",
      "下行風險"
    ]
  },
  {
    "id": "stat-ex-max-drawdown",
    "formulaId": "stat-formula-max-drawdown",
    "conceptId": "stat-12-03",
    "title": "最大回撤",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "某組合先從 100 上升到 120，之後跌到 90。最大回撤為多少？",
    "given": [
      "\\text{Peak}=120",
      "P_t=90"
    ],
    "answer": "最大回撤 = 25%",
    "answerTex": "MDD=\\frac{120-90}{120}=25\\%",
    "steps": [
      {
        "title": "找高點與低點",
        "body": "高點 120，低點 90。",
        "latex": "\\text{Peak}=120,\\quad P_t=90"
      },
      {
        "title": "計算跌幅",
        "body": "跌幅除以高點。",
        "latex": "MDD=\\frac{30}{120}=25\\%"
      }
    ],
    "commonMistakes": "只看期末報酬，忽略期間內的巨大回撤；最大回撤是高峰到谷底的最大跌幅。",
    "tags": [
      "最大回撤",
      "風險"
    ]
  },
  {
    "id": "stat-ex-backtest-rate",
    "formulaId": "stat-formula-backtest-rate",
    "conceptId": "stat-12-01",
    "title": "VaR 回溯測試穿透率",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "250 個交易日中，95% VaR 發生 10 次穿透。實際穿透率與預期穿透次數為多少？",
    "given": [
      "T=250,\\ x=10",
      "\\alpha=0.95"
    ],
    "answer": "實際穿透率 4%；預期 12.5 次",
    "answerTex": "\\hat\\pi=\\frac{10}{250}=4\\%,\\quad E[x]=0.05(250)=12.5",
    "steps": [
      {
        "title": "計算實際穿透率",
        "body": "10 除以 250。",
        "latex": "\\hat\\pi=0.04=4\\%"
      },
      {
        "title": "計算預期次數",
        "body": "尾端機率 5% 乘 250。",
        "latex": "E[x]=(1-0.95)(250)=12.5"
      }
    ],
    "commonMistakes": "只看穿透次數，不看穿透是否集中；次數正常仍可能有叢聚問題。",
    "tags": [
      "VaR 回溯測試",
      "穿透率"
    ]
  },
  {
    "id": "stat-ex-tracking-error",
    "formulaId": "stat-formula-tracking-error",
    "conceptId": "stat-12-03",
    "title": "追蹤誤差",
    "difficulty": "基礎",
    "type": "計算",
    "prompt": "三期主動報酬為 1%、3%、−2%。追蹤誤差（樣本標準差）約為多少？",
    "given": [
      "R_p-R_b=(1\\%,3\\%,-2\\%)",
      "n=3"
    ],
    "answer": "追蹤誤差 ≈ 2.52%",
    "answerTex": "TE=\\sqrt{\\frac{12.667}{2}}\\approx2.52\\%",
    "steps": [
      {
        "title": "計算主動報酬平均",
        "body": "合計 2%，平均 0.667%。",
        "latex": "\\overline{R_p-R_b}=0.667\\%"
      },
      {
        "title": "計算離差平方和",
        "body": "離差為 0.333、2.333、−2.667，平方和約 12.667。",
        "latex": "\\sum d_i^2\\approx12.667"
      },
      {
        "title": "除以 n−1 開根號",
        "body": "12.667 除以 2，再開根號。",
        "latex": "TE=\\sqrt{6.333}\\approx2.52\\%"
      }
    ],
    "commonMistakes": "把追蹤誤差與總標準差混用，或用平均絕對主動報酬取代標準差。",
    "tags": [
      "追蹤誤差",
      "主動報酬"
    ]
  }
];
