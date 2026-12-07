// 期貨三科圖表題的結構化版型：由人工依原始試題 PDF 重建表格與 SVG 圖形。
window.WRITTEN_LAYOUTS = Object.assign(window.WRITTEN_LAYOUTS || {}, {
  "futures-105Q2-futures-derivatives-written-2": [
    {
      "type": "plain",
      "text": "假設在民國 105 年 5 月 27 日，6 月份到期的永信製藥公司股票選擇權報價如下："
    },
    {
      "type": "table",
      "columns": [
        "買權成交價",
        "履約價格",
        "賣權成交價"
      ],
      "rows": [
        [
          "X",
          "46",
          "0.22"
        ],
        [
          "5.89(A)",
          "48",
          "0.34"
        ],
        [
          "3.08",
          "50(B)",
          "0.85"
        ],
        [
          "0.63",
          "55",
          "4.35(C)"
        ],
        [
          "0.23",
          "60",
          "Y"
        ]
      ],
      "caption": "永信製藥股票選擇權報價"
    },
    {
      "type": "plain",
      "text": "若目前永信製藥股價 52.23 元，距到期日剩 19 日，無風險利率（存、借款利率）為 1.65%，且 \\((1+1.65\\%)^{-19/365}=0.9991\\)，試問："
    },
    {
      "type": "plain",
      "text": "(1) X、Y 合理價格為何（請估計到小數點以下第二位）？（5 分）"
    },
    {
      "type": "plain",
      "text": "(2) A、B、C 報價是否有較明顯的套利機會？若有套利機會，該如何套利（請估計到小數點以下第二位）？（5 分）"
    }
  ],
  "futures-106Q2-futures-derivatives-written-2": [
    {
      "type": "plain",
      "text": "高盛銀行在市場報出的交換利率條件如下所示："
    },
    {
      "type": "table",
      "columns": [
        "買價（Bid）",
        "賣價（Ask）"
      ],
      "rows": [
        [
          "2.75%",
          "3.15%"
        ]
      ],
      "caption": "US$：Semiannual Fixed ↔ US$：6-month LIBOR Flat"
    },
    {
      "type": "table",
      "columns": [
        "買價（Bid）",
        "賣價（Ask）"
      ],
      "rows": [
        [
          "4.25%",
          "4.65%"
        ]
      ],
      "caption": "£：Semiannual Fixed ↔ US$：6-month LIBOR Flat"
    },
    {
      "type": "plain",
      "text": "請問高盛銀行將可能安排哪兩種形式的 US$/£ 陽春型之固定對固定利率的外匯交換合約（Fixed for Fixed Currency Swap）？（10 分）"
    }
  ],
  "futures-110Q2-futures-derivatives-written-2": [
    {
      "type": "plain",
      "text": "下表之歐式買權與賣權均有相同的標的物與權利期間，若 Put-call parity 成立，不考慮交易成本與稅捐。"
    },
    {
      "type": "table",
      "columns": [
        "履約價格",
        "買權",
        "賣權"
      ],
      "rows": [
        [
          "7,200",
          "190",
          "30"
        ],
        [
          "7,300",
          "150",
          "Y"
        ],
        [
          "7,400",
          "X",
          "120"
        ],
        [
          "7,500",
          "10",
          "240"
        ]
      ],
      "caption": "歐式買權與賣權權利金"
    },
    {
      "type": "plain",
      "text": "則 X=？（5 分） Y=？（5 分）"
    }
  ],
  "futures-105Q3-futures-risk-written-3": [
    {
      "type": "plain",
      "text": "以股票為標的之 2 年到期美式賣權契約，無風險利率為 10%，股價價格為 50 元，履約價格為 55 元，股價報酬年波動率為 25%。假設交易人欲透過二項樹模型評估此一賣權相關風險特性，下圖為該契約之二期二項樹模型，依據交易人的二項樹模型，請計算此賣權在第一年節點之 Delta 值、在第二年節點之 Gamma 值及在第 0 年至第 2 年節點之 Theta 值。（3 分、3 分、4 分）"
    },
    {
      "type": "figure",
      "svg": "<svg viewBox=\"0 0 840 390\" role=\"img\" aria-label=\"二期二項樹：股價與美式賣權價值\">\n<g fill=\"none\" stroke=\"var(--ink)\" stroke-width=\"1.5\">\n<path d=\"M180 195 L340 100\"/><path d=\"M180 195 L340 290\"/>\n<path d=\"M450 100 L610 55\"/><path d=\"M450 100 L610 150\"/>\n<path d=\"M450 290 L610 245\"/><path d=\"M450 290 L610 340\"/>\n</g>\n<g fill=\"var(--surface)\" stroke=\"var(--ink)\" stroke-width=\"1.5\">\n<rect x=\"70\" y=\"170\" width=\"120\" height=\"52\" rx=\"4\"/><rect x=\"340\" y=\"75\" width=\"120\" height=\"52\" rx=\"4\"/><rect x=\"340\" y=\"265\" width=\"120\" height=\"52\" rx=\"4\"/>\n<rect x=\"610\" y=\"30\" width=\"120\" height=\"52\" rx=\"4\"/><rect x=\"610\" y=\"125\" width=\"120\" height=\"52\" rx=\"4\"/><rect x=\"610\" y=\"315\" width=\"120\" height=\"52\" rx=\"4\"/>\n</g>\n<g fill=\"var(--ink)\" font-size=\"15\" text-anchor=\"middle\">\n<text x=\"130\" y=\"192\">股價 50.00</text><text x=\"130\" y=\"212\">賣權 6.08</text>\n<text x=\"400\" y=\"97\">股價 64.20</text><text x=\"400\" y=\"117\">賣權 1.60</text>\n<text x=\"400\" y=\"287\">股價 38.94</text><text x=\"400\" y=\"307\">賣權 16.06</text>\n<text x=\"670\" y=\"52\">股價 82.43</text><text x=\"670\" y=\"72\">賣權 0</text>\n<text x=\"670\" y=\"147\">股價 50.00</text><text x=\"670\" y=\"167\">賣權 5.00</text>\n<text x=\"670\" y=\"337\">股價 30.33</text><text x=\"670\" y=\"357\">賣權 24.67</text>\n<text x=\"130\" y=\"365\">時間 0</text><text x=\"400\" y=\"365\">1 年</text><text x=\"670\" y=\"365\">2 年</text>\n</g></svg>",
      "alt": "二期二項樹，顯示股價與美式賣權價值",
      "caption": "資料來源：原試題 PDF；節點數值依原圖重建。"
    }
  ],
  "futures-106Q1-futures-derivatives-written-1": [
    {
      "type": "plain",
      "text": "某投資人想透過選擇權進行策略性交易，假設市場目前可交易的臺指選擇權分別有履約價為 9,900 點、9,800 點、9,700 點及 9,600 點之買權與賣權契約，倘他規劃臺指選擇權於到期日的損益（Payoff）如下圖，請回答下列問題："
    },
    {
      "type": "figure",
      "svg": "<svg viewBox=\"0 0 760 360\" role=\"img\" aria-label=\"到期損益圖：9500 至 10000 點的梯形報酬\">\n<g stroke=\"var(--muted)\" stroke-width=\"1\" stroke-dasharray=\"4 4\"><path d=\"M80 300 L700 300\"/><path d=\"M80 300 L80 40\"/></g>\n<g fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\"><path d=\"M90 300 L190 300 L290 90 L390 90 L490 300 L590 300\"/></g>\n<g fill=\"var(--ink)\" font-size=\"14\" text-anchor=\"middle\">\n<text x=\"90\" y=\"325\">9500</text><text x=\"190\" y=\"325\">9600</text><text x=\"290\" y=\"325\">9700</text><text x=\"390\" y=\"325\">9800</text><text x=\"490\" y=\"325\">9900</text><text x=\"590\" y=\"325\">10000</text>\n<text x=\"45\" y=\"305\">0</text><text x=\"45\" y=\"215\">50</text><text x=\"45\" y=\"125\">100</text><text x=\"45\" y=\"45\">150</text>\n<text x=\"390\" y=\"345\">到期最後結算價（點）</text><text x=\"80\" y=\"28\">到期履約價值（點）</text>\n</g></svg>",
      "alt": "到期損益圖，橫軸為結算價，縱軸為履約價值",
      "caption": "依原試題圖形重建；折點為 9,600、9,700、9,800、9,900 點。"
    },
    {
      "type": "plain",
      "text": "(1) 請以買權契約，寫出如何組合上圖到期損益之交易策略。（5 分）"
    },
    {
      "type": "plain",
      "text": "(2) 請以賣權契約，寫出如何組合上圖到期損益之交易策略。（5 分）"
    }
  ],
  "futures-109Q4-futures-derivatives-written-3": [
    {
      "type": "plain",
      "text": "請運用 13200 與 13500 的臺指買權與臺指賣權，至少說明一種臺指選擇權投資組合，組出下列到期報酬型態（縱軸是點數）的圖形（10 分）"
    },
    {
      "type": "figure",
      "svg": "<svg viewBox=\"0 0 760 360\" role=\"img\" aria-label=\"到期報酬型態：13200 與 13500 的 W 形圖\">\n<g stroke=\"var(--muted)\" stroke-width=\"1\" stroke-dasharray=\"4 4\"><path d=\"M80 300 L700 300\"/><path d=\"M80 300 L80 40\"/><path d=\"M260 70 L260 300\"/><path d=\"M440 70 L440 300\"/></g>\n<g fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\"><path d=\"M90 270 L260 70 L440 300 L610 80\"/></g>\n<g fill=\"var(--ink)\" font-size=\"14\" text-anchor=\"middle\">\n<text x=\"260\" y=\"325\">13200</text><text x=\"440\" y=\"325\">13500</text>\n<text x=\"180\" y=\"180\">45 度</text><text x=\"350\" y=\"180\">45 度</text><text x=\"525\" y=\"180\">45 度</text>\n<text x=\"390\" y=\"345\">到期最後結算價（點）</text><text x=\"80\" y=\"28\">到期報酬（點）</text>\n</g></svg>",
      "alt": "13200 與 13500 的到期報酬 W 形圖",
      "caption": "依原試題圖形重建；實際點數與權利金請依題目計算。"
    }
  ],
  "futures-111Q3-futures-derivatives-written-2": [
    {
      "type": "plain",
      "text": "請運用履約價格為 13800、14100 與 14400 的台指買權與台指賣權，至少說明一種台指選擇權投資組合，組出下列到期報酬型態（縱軸是點數）的圖形（10 分）"
    },
    {
      "type": "figure",
      "svg": "<svg viewBox=\"0 0 760 360\" role=\"img\" aria-label=\"到期報酬型態：13800、14100、14400 的雙峰圖\">\n<g stroke=\"var(--muted)\" stroke-width=\"1\" stroke-dasharray=\"4 4\"><path d=\"M80 300 L700 300\"/><path d=\"M80 300 L80 40\"/><path d=\"M220 70 L220 300\"/><path d=\"M390 70 L390 300\"/><path d=\"M560 70 L560 300\"/></g>\n<g fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\"><path d=\"M90 270 L220 70 L390 300 L560 70 L650 250\"/></g>\n<g fill=\"var(--ink)\" font-size=\"14\" text-anchor=\"middle\">\n<text x=\"220\" y=\"325\">13800</text><text x=\"390\" y=\"325\">14100</text><text x=\"560\" y=\"325\">14400</text>\n<text x=\"155\" y=\"180\">45 度</text><text x=\"305\" y=\"180\">45 度</text><text x=\"475\" y=\"180\">45 度</text><text x=\"610\" y=\"180\">45 度</text>\n<text x=\"390\" y=\"345\">到期最後結算價（點）</text><text x=\"80\" y=\"28\">到期報酬（點）</text>\n</g></svg>",
      "alt": "13800、14100、14400 的到期報酬雙峰圖",
      "caption": "依原試題圖形重建；實際點數與權利金請依題目計算。"
    }
  ],
  "futures-113Q1-futures-derivatives-written-1": [
    {
      "type": "plain",
      "text": "請運用履約價格為 19,500、19,800 與 20,100 的台指買權與台指賣權，至少說明一種台指選擇權投資組合，組出下列到期報酬型態（縱軸是點數）的圖形（10 分）"
    },
    {
      "type": "figure",
      "svg": "<svg viewBox=\"0 0 760 360\" role=\"img\" aria-label=\"到期報酬型態：19500、19800、20100 的高原後下降圖\">\n<g stroke=\"var(--muted)\" stroke-width=\"1\" stroke-dasharray=\"4 4\"><path d=\"M80 300 L700 300\"/><path d=\"M80 300 L80 40\"/><path d=\"M220 70 L220 300\"/><path d=\"M390 70 L390 300\"/><path d=\"M560 70 L560 300\"/></g>\n<g fill=\"none\" stroke=\"var(--accent)\" stroke-width=\"3\"><path d=\"M90 270 L220 80 L390 80 L560 300 L650 170\"/></g>\n<g fill=\"var(--ink)\" font-size=\"14\" text-anchor=\"middle\">\n<text x=\"220\" y=\"325\">19,500</text><text x=\"390\" y=\"325\">19,800</text><text x=\"560\" y=\"325\">20,100</text>\n<text x=\"155\" y=\"180\">45 度</text><text x=\"305\" y=\"180\">45 度</text><text x=\"475\" y=\"180\">45 度</text><text x=\"610\" y=\"180\">45 度</text>\n<text x=\"390\" y=\"345\">到期最後結算價（點）</text><text x=\"80\" y=\"28\">到期報酬（點）</text>\n</g></svg>",
      "alt": "19500、19800、20100 的到期報酬圖",
      "caption": "依原試題圖形重建；實際點數與權利金請依題目計算。"
    }
  ],
  "futures-111Q1-futures-risk-written-1": [
    {
      "type": "plain",
      "text": "假設標的資產尚未違約，且每年發生違約的機率為 0.02（亦即每年沒有違約的機率：0.98），無風險利率 r = 5%（連續複利），違約後的償還率 R = 40%，CDS Spread = s，本金 = $1，且假設違約發生在每期的中點（0.5, 1.5, 2.5, 3.5, 4.5）。若以 CDS 的買方觀點，進行評價，請根據下列表一～表三，計算出信用交換利差（CDS Spreads）？"
    },
    {
      "type": "table",
      "columns": [
        "Time (years)",
        "Probability of survival",
        "Expected payment",
        "Discount factor",
        "PV of expected payment"
      ],
      "rows": [
        [
          "1",
          "0.9800",
          "0.9800s",
          "0.9512",
          "0.9322s"
        ],
        [
          "2",
          "0.9604",
          "0.9604s",
          "0.9048",
          "0.8690s"
        ],
        [
          "3",
          "0.9412",
          "0.9412s",
          "0.8607",
          "0.8101s"
        ],
        [
          "4",
          "0.9224",
          "0.9224s",
          "0.8187",
          "0.7552s"
        ],
        [
          "5",
          "0.9039",
          "0.9039s",
          "0.7788",
          "0.7040s"
        ],
        [
          "Total",
          "",
          "",
          "",
          "4.0704s"
        ]
      ],
      "caption": "表一：每年支付金額的期望值現值"
    },
    {
      "type": "table",
      "columns": [
        "Time (years)",
        "Probability of default",
        "Expected accrual payment",
        "Discount factor",
        "PV of accrual payment"
      ],
      "rows": [
        [
          "0.5",
          "0.0200",
          "0.0100s",
          "0.9753",
          "0.0097s"
        ],
        [
          "1.5",
          "0.0196",
          "0.0098s",
          "0.9277",
          "0.0091s"
        ],
        [
          "2.5",
          "0.0192",
          "0.0096s",
          "0.8825",
          "0.0085s"
        ],
        [
          "3.5",
          "0.0188",
          "0.0094s",
          "0.8395",
          "0.0079s"
        ],
        [
          "4.5",
          "0.0184",
          "0.0092s",
          "0.7985",
          "0.0074s"
        ],
        [
          "Total",
          "",
          "",
          "",
          "0.0426s"
        ]
      ],
      "caption": "表二：當年度違約時（假設於當年度中間點），該年度支付金額的期望值現值"
    },
    {
      "type": "table",
      "columns": [
        "Time (years)",
        "Probability of default",
        "Recovery rate",
        "Expected payoff ($)",
        "Discount factor",
        "PV of expected payoff ($)"
      ],
      "rows": [
        [
          "0.5",
          "0.0200",
          "0.4",
          "0.0120",
          "0.9753",
          "0.0117"
        ],
        [
          "1.5",
          "0.0196",
          "0.4",
          "0.0118",
          "0.9277",
          "0.0109"
        ],
        [
          "2.5",
          "0.0192",
          "0.4",
          "0.0115",
          "0.8825",
          "0.0102"
        ],
        [
          "3.5",
          "0.0188",
          "0.4",
          "0.0113",
          "0.8395",
          "0.0095"
        ],
        [
          "4.5",
          "0.0184",
          "0.4",
          "0.0111",
          "0.7985",
          "0.0088"
        ],
        [
          "Total",
          "",
          "",
          "",
          "",
          "0.0511"
        ]
      ],
      "caption": "表三：每年收到違約償付金額的期望值現值（Notional principal = $1）"
    }
  ],
  "futures-112Q3-futures-risk-written-3": [
    {
      "type": "plain",
      "text": "甲公司的移轉矩陣（transition matrix）如下表，信用等級 D 代表違約，假設甲公司在第 0 年之信用等級為 B，請回答下列問題："
    },
    {
      "type": "table",
      "columns": [
        "年初信用等級",
        "A",
        "B",
        "C",
        "D"
      ],
      "rows": [
        [
          "A",
          "0.97",
          "0.03",
          "0.00",
          "0.00"
        ],
        [
          "B",
          "0.02",
          "0.93",
          "0.02",
          "0.03"
        ],
        [
          "C",
          "0.01",
          "0.12",
          "0.64",
          "0.23"
        ],
        [
          "D",
          "0.00",
          "0.00",
          "0.00",
          "1.00"
        ]
      ],
      "caption": "甲公司移轉矩陣"
    },
    {
      "type": "plain",
      "text": "(1) 第 2 年累積違約機率（5 分）"
    },
    {
      "type": "plain",
      "text": "(2) 第 3 年違約機率（5 分）"
    }
  ],
  "futures-115Q2-futures-derivatives-written-3": [
    {
      "type": "plain",
      "text": "某分析師取得臺指選擇權（TXO）同一到期日、不同履約價的市場報價資料。將選擇權價格轉換成隱含波動率（Implied Volatility, IV），履約價轉換為價性（Moneyness）\\(m=K/S\\)，保留價平附近的樣本共 3 筆資料如下："
    },
    {
      "type": "table",
      "columns": [
        "觀察值 i",
        "價性 \\(m_i\\)",
        "OTM 隱含波動率 \\(IV_i\\)"
      ],
      "rows": [
        [
          "1",
          "0.90",
          "0.18"
        ],
        [
          "2",
          "1.00",
          "0.20"
        ],
        [
          "3",
          "1.10",
          "0.24"
        ]
      ],
      "caption": "TXO 隱含波動率樣本"
    },
    {
      "type": "plain",
      "text": "Wing Model 可以用來描述隱含波動率 IV 以及價性變數 m 之間的回歸式關係："
    },
    {
      "type": "formula",
      "tex": "\\widehat{IV}(m)=a_0+a_1m+a_2m^2"
    },
    {
      "type": "plain",
      "text": "請回答以下問題："
    },
    {
      "type": "plain",
      "text": "(1) 寫出 Wing Model 參數 \\(a_0,a_1,a_2\\) 所對應在描述 IV Curve 的意義。（3 分）"
    },
    {
      "type": "plain",
      "text": "(2) 建立線性關係，並求解參數 \\(a_0,a_1,a_2\\)。（3 分）"
    },
    {
      "type": "plain",
      "text": "(3) 已知 \\(m=1.05\\)，市場報價 \\(IV=0.25\\)，請建構一個無風險套利策略。（4 分）"
    }
  ],
  "futures-105Q1-futures-derivatives-written-2": [
    {
      "type": "plain",
      "text": "(1) 根據 CBOT 的規則，下列 T-bonds 的轉換因子由大到小依序為？（全對才給分，5 分）"
    },
    {
      "type": "list",
      "items": [
        "甲：17 年期，票面利率 4% 的 T-bond",
        "乙：23 年期，票面利率 4% 的 T-bond",
        "丙：17 年期，票面利率 8% 的 T-bond",
        "丁：23 年期，票面利率 8% 的 T-bond",
        "戊：20 年期，票面利率 6% 的 T-bond"
      ]
    },
    {
      "type": "plain",
      "text": "(2) 影響交換選擇權（option to exchange one asset for another）的參數或變數有哪些？（提示：可以根據 Margrabe 的定價公式來回答）（5 分）"
    }
  ],
  "futures-110Q1-futures-risk-written-2": [
    {
      "type": "plain",
      "text": "假設某投資人持有部位為 100 萬的 A 股票。下表為 A 檔股票過去 11 個連續交易日的收盤價，請使用歷史模擬法計算該投資人的 10day-90% 風險值。（10 分）"
    },
    {
      "type": "plain",
      "text": "（Hint：\\(\\sqrt{10}=3.16\\)，所有計算過程的數值，小數點皆四捨五入取至第四位。）"
    },
    {
      "type": "table",
      "columns": [
        "Date",
        "收盤價"
      ],
      "rows": [
        [
          "3/1",
          "32"
        ],
        [
          "3/2",
          "33.27"
        ],
        [
          "3/3",
          "34.33"
        ],
        [
          "3/4",
          "33.78"
        ],
        [
          "3/5",
          "33.95"
        ],
        [
          "3/8",
          "33.74"
        ],
        [
          "3/9",
          "33.53"
        ],
        [
          "3/10",
          "32.72"
        ],
        [
          "3/11",
          "32.85"
        ],
        [
          "3/12",
          "33.06"
        ],
        [
          "3/15",
          "33.06"
        ]
      ],
      "caption": "A 股票收盤價"
    }
  ],
  "futures-113Q2-futures-risk-written-1": [
    {
      "type": "plain",
      "text": "請根據下表數據計算，如何操作指數選擇權以提供投資組合保險，防止三個月後投資組合價值跌破 790,000？假設指數選擇權之契約乘數為指數每點 100 元。（10 分）"
    },
    {
      "type": "table",
      "columns": [
        "項目",
        "數值"
      ],
      "rows": [
        [
          "投資組合 Beta 值",
          "1.2"
        ],
        [
          "投資組合價值（元）",
          "1,000,000"
        ],
        [
          "目前指數",
          "800"
        ],
        [
          "無風險利率（年化）",
          "4%"
        ],
        [
          "投資組合股利率（年化）",
          "4%"
        ],
        [
          "指數股利率（年化）",
          "4%"
        ]
      ],
      "caption": "投資組合保險參數",
      "rowHeader": true
    }
  ],
  "futures-105Q3-futures-derivatives-written-1": [
    {
      "type": "plain",
      "text": "大台公司的股票目前股價為 40 元，其波動度為 25%。該股的歐式買權履約價為 38 元，尚有二個月到期，無風險年利率為 5%。"
    },
    {
      "type": "plain",
      "text": "（\\(1/12=0.08\\)；\\(\\sqrt{0.08}=0.28\\)；\\(e^{0.07}=1.07\\)；\\(e^{0.004}=1.004\\)）"
    },
    {
      "type": "plain",
      "text": "(1) 利用上述資料推展二期（即共二個月，每期為一個月）的二元樹股價圖。（5 分）"
    },
    {
      "type": "plain",
      "text": "(2) 計算該買權的權利金。（5 分）"
    },
    {
      "type": "plain",
      "text": "提示：\\(d=1/u\\)。"
    }
  ],
  "futures-107Q4-futures-derivatives-written-1": [
    {
      "type": "formula",
      "tex": "e^{-0.05}=0.9512,\\ e^{-0.005}=0.9950,\\ e^{-0.01}=0.9900,\\ e^{0.05}=1.0513,\\ e^{0.005}=1.0050,\\ e^{0.01}=1.0101"
    },
    {
      "type": "plain",
      "text": "假設目前大立光股價為 3,500 元，無風險利率為 2%，市場有 6 個月後到期（此段期間內無股利發放），履約價格為 3,000 元之大立光歐式買權和歐式賣權。"
    },
    {
      "type": "plain",
      "text": "(1) 請問買權與賣權之價差的絕對值應為何？（5 分）"
    },
    {
      "type": "plain",
      "text": "(2) 假設大立光買權為美式選擇權。請問大立光買權價格的下限應為何？（5 分）"
    }
  ]
});
