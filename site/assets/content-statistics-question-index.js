// 統計學相關考古題精簡索引；由 build-statistics-question-index.js 產生。
window.STAT_QUESTION_INDEX = {
  "107Q1-investment-07": {
    "id": "107Q1-investment-07",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 7,
    "label": "107 1 7",
    "stem": "CAPM 理論成立下，下列敘述何者為非？",
    "options": [
      "有可能存在風險性證券的期望報酬低於無風險利率",
      "有可能股價波動性較大之證券的期望報酬低於股價波動性小的證券",
      "有可能存在風險性證券的期望報酬為負的",
      "有可能低 Beta 值證券之期望報酬大於高 Beta 值證券"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "CAPM 下期望報酬隨 Beta 線性遞增，低 Beta 證券不可能有高於高 Beta 證券的期望報酬，故 D 為非。",
      "options": {
        "A": "正確敘述；Beta 為負時，期望報酬可低於無風險利率。",
        "B": "正確敘述；總波動大但 Beta 低者，期望報酬可較低。",
        "C": "正確敘述；Beta 足夠負時，期望報酬可為負。",
        "D": "錯誤敘述；CAPM 中 Beta 越高期望報酬越高，不會反向。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-07",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "107Q1-investment-11": {
    "id": "107Q1-investment-11",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 11,
    "label": "107 1 11",
    "stem": "假設甲證券商資產組合的報酬率服從常態分配，其以 99%信賴區間計算 1 天期的風險值為$1,000，則若信賴區間調為 97.5%時，其 10 天期的風險值約為多少？(註：標準常態值 Z0.1=1.282, Z0.01=2.33, Z0.025=1.96)",
    "options": [
      "$1,269",
      "$1,840",
      "$1,210",
      "$2,660"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "1 日 99% VaR 為 1,000，隱含日標準差 1,000/2.33；轉為 97.5%、10 日為 1.96×429×√10，約 2,660 元。",
      "options": {
        "A": "錯誤；未同時調整信賴水準與持有期間。",
        "B": "錯誤；僅調整期間、未調整 Z 值。",
        "C": "錯誤；低估天期效果，數值明顯過小。",
        "D": "正確；1.96×(1,000/2.33)×√10≒2,660 元。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-11",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "107Q1-investment-14": {
    "id": "107Q1-investment-14",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 14,
    "label": "107 1 14",
    "stem": "已知某股票投資組合之報酬率為 15%，無風險報酬率為 5%，該投資組合報酬之標準差為 30%，則 Sharpe Measure 為多少？",
    "options": [
      "0.20",
      "0.35",
      "0.45",
      "0.33"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "Sharpe 指標等於（投資組合報酬－無風險利率）除以標準差，即（15%－5%）÷30%＝0.33。",
      "options": {
        "A": "錯誤；0.20 未正確使用超額報酬。",
        "B": "錯誤；0.35 分母或分子計算有誤。",
        "C": "錯誤；0.45 高估超額報酬與風險比。",
        "D": "正確；（15%－5%）÷30%≒0.33。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-14",
    "concepts": [
      {
        "conceptId": "stat-02-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "107Q1-investment-17": {
    "id": "107Q1-investment-17",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 17,
    "label": "107 1 17",
    "stem": "運用下表之資訊，以回答下列問題：投資計畫預期報酬率，E(r ) 標準差，s 1 0.12 0.3 2 0.15 0.5 3 0.21 0.16 4 0.24 0.21 U = E(r ) – (A/2)s2，其中 A = 4.0，A表示投資人之風險趨避程度(Aversion to Risk)。根據以上之效用函數，請問你將選擇哪一個投資計畫？",
    "options": [
      "1",
      "2",
      "3",
      "4"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "效用 U＝E(r)－(A/2)σ²，A＝4；計畫3 為 0.21－2×0.0256＝0.1588，高於其他計畫，故選 3。",
      "options": {
        "A": "錯誤；U＝0.12－2×0.09＝－0.06。",
        "B": "錯誤；U＝0.15－2×0.25＝－0.35。",
        "C": "正確；U＝0.21－2×0.0256＝0.1588 最高。",
        "D": "錯誤；U＝0.24－2×0.0441＝0.1518，低於計畫3。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-17",
    "concepts": [
      {
        "conceptId": "stat-02-02",
        "role": "core"
      },
      {
        "conceptId": "stat-04-03",
        "role": "supporting"
      }
    ]
  },
  "107Q1-investment-19": {
    "id": "107Q1-investment-19",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 19,
    "label": "107 1 19",
    "stem": "甲、乙兩股票的預期報酬率為 12%、24%，報酬率標準差分別為 6%、18%，且兩股票的相關係數為 -1，若投資人欲將投資組合的報酬率標準差降為零，則兩股票的投資比重應為：",
    "options": [
      "甲：75%，乙：25%",
      "甲：25%，乙：75%",
      "甲：33.33%，乙：66.67%",
      "無法辦到"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "相關係數 -1 可完全分散風險，最小變異組合權重為 σ乙/(σ甲+σ乙)＝18/24＝75% 於甲、25% 於乙。",
      "options": {
        "A": "正確；甲 75%、乙 25%，組合標準差為零。",
        "B": "錯誤；權重相反，無法使標準差歸零。",
        "C": "錯誤；33.33%/66.67% 未使加權標準差相等。",
        "D": "錯誤；相關係數 -1 時可完全避險，並非無法辦到。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-19",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-03",
        "role": "core"
      }
    ]
  },
  "107Q1-investment-21": {
    "id": "107Q1-investment-21",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 21,
    "label": "107 1 21",
    "stem": "根據資本資產定價模式(CAPM)，已知市場投資組合報酬率為 18%，市場風險為 1.2，某特定股票的預期報酬率為 20%，則無風險利率為多少？",
    "options": [
      "2%",
      "6%",
      "8%",
      "12%"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "CAPM：E(R)＝Rf＋β(E(Rm)－Rf)。20%＝Rf＋1.2(18%－Rf)，解得 Rf＝8%。",
      "options": {
        "A": "錯誤；2% 代入後無法得到 20%。",
        "B": "錯誤；6% 代入後報酬為 20.4%，非 20%。",
        "C": "正確；Rf＝8% 時，8%＋1.2×10%＝20%。",
        "D": "錯誤；12% 代入後報酬高於 20%。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-21",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "107Q1-investment-22": {
    "id": "107Q1-investment-22",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 1,
    "number": 22,
    "label": "107 1 22",
    "stem": "考量在單因子 APT(One-Factor APT)模式之情況下，已知某因子投資組合(Factor Portfolio)報酬之變異數為 0.08，該因子之完全多角化投資組合(Well-Diversified Portfolio)之 Beta 值為 1.2。試問：完全多角化投資組合報酬之變異數為多少？",
    "options": [
      "0.1152",
      "0.1270",
      "0.1521",
      "0.1342"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "單因子 APT 下，完全多角化組合僅剩因子風險，變異數＝β²×因子變異數＝1.2²×0.08＝0.1152。",
      "options": {
        "A": "正確；1.44×0.08＝0.1152。",
        "B": "錯誤；0.1270 非 β² 與因子變異數乘積。",
        "C": "錯誤；0.1521 誤將 β 加一或開平方。",
        "D": "錯誤；0.1342 計算不符變異數公式。"
      }
    },
    "href": "#/past-exams?question=107Q1-investment-22",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-10-03",
        "role": "core"
      }
    ]
  },
  "107Q2-investment-05": {
    "id": "107Q2-investment-05",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 2,
    "number": 5,
    "label": "107 2 5",
    "stem": "在 Black-Scholes 選擇權定價公式中，如果標的股票的變異數增加，則：",
    "options": [
      "買權(Call Option)的價格增加，賣權(Put Option)的價格減少",
      "買權的價格減少，賣權的價格增加",
      "買權和賣權的價格都增加",
      "買權和賣權的價格都減少"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "Black-Scholes 中選擇權價值隨波動度上升而增加；買權與賣權都受益於標的變異數增加，故選 C。",
      "options": {
        "A": "錯誤；波動度上升對賣權也是正向。",
        "B": "錯誤；買權不因波動度上升而下跌。",
        "C": "正確；買權與賣權價格均隨變異數增加。",
        "D": "錯誤；兩者皆不因波動度上升而減少。"
      }
    },
    "href": "#/past-exams?question=107Q2-investment-05",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "107Q2-investment-15": {
    "id": "107Q2-investment-15",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 2,
    "number": 15,
    "label": "107 2 15",
    "stem": "有關元大臺灣 50ETF 之敘述如下： I、一年配息 1 次。 II、其標的是根據臺灣證券交易所上市且市值前 50 名的股票編製而成的市值加權股價指數。 III、透過實物申購與買回的機制，使市價貼近淨值。 IV、臺灣 50 指數已成為期交所指數期貨與選擇權的標的。試問上述敘述中正確者為？",
    "options": [
      "I、II、III、IV",
      "僅 II、III、IV",
      "僅 I、II、III",
      "僅 II、III"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "臺灣50 ETF 追蹤臺灣50指數，成分為上市市值前50大，實物申購買回使市價貼近淨值；配息頻率與期交所標的敘述不正確，故僅 II、III。",
      "options": {
        "A": "錯誤；I、IV 不正確。",
        "B": "錯誤；I 與 IV 均不成立。",
        "C": "錯誤；I、IV 不正確。",
        "D": "正確；僅 II、III 正確。"
      }
    },
    "href": "#/past-exams?question=107Q2-investment-15",
    "concepts": [
      {
        "conceptId": "stat-03-04",
        "role": "supporting"
      }
    ]
  },
  "107Q2-investment-17": {
    "id": "107Q2-investment-17",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 2,
    "number": 17,
    "label": "107 2 17",
    "stem": "岳不群發現最近股市有關比特幣概念股的股票特別會漲，於是以融資的方式買進 5 張與此概念股有高度相關的上市公司股票，經過他努力分析發現，該檔股票預期報酬率高達 30%，報酬標準差僅有 40%，而目前規定融資可以 6 成，在不考慮券商手續費、證券交易稅與融資利息成本之下，試問岳不群投資組合的期望報酬率與風險分別是多少？",
    "options": [
      "期望報酬 30%，報酬標準差 40%",
      "期望報酬 70%，報酬標準差 100%",
      "期望報酬 70%，報酬標準差 40%",
      "期望報酬 150%，報酬標準差 200%"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "融資六成、自有四成，槓桿約2.5倍；期望報酬約30%×2.5＝75%（題目取70%），標準差40%×2.5＝100%，故選 B。",
      "options": {
        "A": "錯誤；未計入融資槓桿。",
        "B": "正確；槓桿後報酬約70%、標準差100%。",
        "C": "錯誤；報酬提高但風險未同步放大。",
        "D": "錯誤；槓桿倍數計算過大。"
      }
    },
    "href": "#/past-exams?question=107Q2-investment-17",
    "concepts": [
      {
        "conceptId": "stat-02-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-04-03",
        "role": "core"
      }
    ]
  },
  "107Q2-investment-27": {
    "id": "107Q2-investment-27",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 2,
    "number": 27,
    "label": "107 2 27",
    "stem": "費城半導體指數設立於 1993 年 12 月 1 日，為全球半導體業景氣主要指標之一。請問下列敘述何者不正確？",
    "options": [
      "指數的計算方式和臺股相同，均採取「市值加權平均」的計算方法",
      "費城半導體指數成份股包括了「設備廠商」 、 「晶片製造廠商」及「IC 設計公司」等，台積電的 ADR 也在此指數中",
      "旺宏(2337)、台積電(2330)、華邦電(2344)均為臺灣半導體產業",
      "費城半導體指數與臺股指數走勢有高度相關"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "費城半導體指數採修正市值加權，與臺股市值加權不同；其餘成分股與臺股相關性敘述正確，故 A 不正確。",
      "options": {
        "A": "錯誤；費半非單純市值加權，與臺股不同。",
        "B": "正確敘述；成分含設備、製造、IC 設計與台積電 ADR。",
        "C": "正確敘述；三者均屬臺灣半導體產業。",
        "D": "正確敘述；費半與臺股指數高度相關。"
      }
    },
    "href": "#/past-exams?question=107Q2-investment-27",
    "concepts": [
      {
        "conceptId": "stat-03-04",
        "role": "supporting"
      }
    ]
  },
  "107Q2-investment-32": {
    "id": "107Q2-investment-32",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 2,
    "number": 32,
    "label": "107 2 32",
    "stem": "假設目前市場上的無風險利率等於 1%，而市場風險溢酬等於 3.5%，請問下列哪一檔股票沒有正確反映資本資產定價模型(CAPM)的評價？",
    "options": [
      "股票 A 的貝他係數等於 0，而預期報酬率等於 1%",
      "股票 B 的貝他係數等於 0.8，而預期報酬率等於 3.8%",
      "股票 C 的貝他係數等於 1.0，而預期報酬率等於 4.5%",
      "股票 D 的貝他係數等於 1.3，而預期報酬率等於 6.55%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "CAPM 報酬為 1%＋β×3.5%；D 股應為 1%＋1.3×3.5%＝5.55%，非 6.55%，故 D 未正確反映。",
      "options": {
        "A": "正確反映；β=0 時報酬等於無風險利率1%。",
        "B": "正確反映；1%＋0.8×3.5%＝3.8%。",
        "C": "正確反映；1%＋1.0×3.5%＝4.5%。",
        "D": "錯誤；1%＋1.3×3.5%＝5.55%，非6.55%。"
      }
    },
    "href": "#/past-exams?question=107Q2-investment-32",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "107Q2-investment-33": {
    "id": "107Q2-investment-33",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 2,
    "number": 33,
    "label": "107 2 33",
    "stem": "假設一投資組合價值為 15,000,000 元，預期半年報酬率將有 10 %，根據過去的資料顯示，在95% 信賴水準下，該投資組合半年的相對風險值(VaR)為 2,400,000 元，請問此投資組合的年標準差約為何？ (註：標準常態值Z(0.05)=1.65, Z(0.025)=1.96)",
    "options": [
      "5%",
      "6%",
      "7%",
      "8%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "半年相對 VaR 率為16%，扣除預期報酬10%後，隱含半年標準差約3.64%，年化乘√2約5.15%，故選5%。",
      "options": {
        "A": "正確；年化標準差約5.15%，最接近5%。",
        "B": "錯誤；6% 未扣預期報酬或年化方式有誤。",
        "C": "錯誤；7% 高估標準差。",
        "D": "錯誤；8% 高估標準差。"
      }
    },
    "href": "#/past-exams?question=107Q2-investment-33",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "107Q3-investment-14": {
    "id": "107Q3-investment-14",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 3,
    "number": 14,
    "label": "107 3 14",
    "stem": "當吾人於評量5%最差情境的尾端風險時，其風險值(Value at Risk)應是：",
    "options": [
      "最真實的，因其是最完整的風險評量方式",
      "最悲觀的，因其是最完整的風險評量方式",
      "最樂觀的，因其是最完整的風險評量方式",
      "最樂觀的，因其顯示所有情況中最高的報酬(或最小的損失)"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "5% 尾端 VaR 只描述最差 5% 的損失門檻，未涵蓋更極端損失，對尾部風險而言相對樂觀，故選 D。",
      "options": {
        "A": "錯誤；VaR 並非最完整的風險評量。",
        "B": "錯誤；VaR 不是最悲觀，忽略尾部嚴重度。",
        "C": "錯誤；雖稱樂觀，但理由不是最完整。",
        "D": "正確；只反映門檻，對極端損失相對樂觀。"
      }
    },
    "href": "#/past-exams?question=107Q3-investment-14",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "107Q3-investment-17": {
    "id": "107Q3-investment-17",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 3,
    "number": 17,
    "label": "107 3 17",
    "stem": "在單因子的套利定價理論(APT)中，因子資產組合(factor portfolio)的報酬率變異數為 6%。若一多元分散的投資組合(well-diversified portfolio)於此因子資產組合的β係數為 1.1，請問此多元分散的投資組合報酬率的變異數為：",
    "options": [
      "3.61%",
      "6.03%",
      "7.26%",
      "10.18%"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "單因子 APT 下，多元分散組合變異數＝β²×因子變異數＝1.1²×6%＝7.26%。",
      "options": {
        "A": "錯誤；3.61% 僅將β乘以變異數。",
        "B": "錯誤；6.03% 未平方β。",
        "C": "正確；1.21×6%＝7.26%。",
        "D": "錯誤；10.18% 計算過大。"
      }
    },
    "href": "#/past-exams?question=107Q3-investment-17",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-10-03",
        "role": "core"
      }
    ]
  },
  "107Q3-investment-18": {
    "id": "107Q3-investment-18",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 3,
    "number": 18,
    "label": "107 3 18",
    "stem": "在單因子的套利定價理論(APT)中，股票甲與乙的期望報酬率分別是 12%與 14%。假設無風險利率是 5%，股票乙的β為 1.2，在無套利機會下，請問股票甲的β是：",
    "options": [
      "0.87",
      "0.93",
      "1.12",
      "1.30"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "APT 下風險溢酬每單位β為(14%－5%)/1.2＝7.5%；甲期望12%＝5%＋β×7.5%，解得β≒0.93。",
      "options": {
        "A": "錯誤；0.87 對應的風險溢酬不符。",
        "B": "正確；β＝(12%－5%)÷7.5%≒0.93。",
        "C": "錯誤；1.12 高估β。",
        "D": "錯誤；1.30 接近乙的β，非甲。"
      }
    },
    "href": "#/past-exams?question=107Q3-investment-18",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-10-03",
        "role": "core"
      }
    ]
  },
  "107Q3-investment-24": {
    "id": "107Q3-investment-24",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 3,
    "number": 24,
    "label": "107 3 24",
    "stem": "假設一股票的報酬率是15.12%，β是1.47。若市場報酬率為 10.65%，無風險利率是 3.2%。請問該股票的Jensen alpha 為何？",
    "options": [
      "-1.12%",
      "-0.17%",
      "0.97%",
      "1.38%"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "Jensen α＝實際報酬－CAPM必要報酬＝15.12%－[3.2%＋1.47×(10.65%－3.2%)]≒0.97%。",
      "options": {
        "A": "錯誤；−1.12% 計算方向錯誤。",
        "B": "錯誤；−0.17% 低估α。",
        "C": "正確；15.12%－14.15%≒0.97%。",
        "D": "錯誤；1.38% 高估α。"
      }
    },
    "href": "#/past-exams?question=107Q3-investment-24",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "107Q3-investment-26": {
    "id": "107Q3-investment-26",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 3,
    "number": 26,
    "label": "107 3 26",
    "stem": "請問下列何組的股價變化，最能彰顯股價之隨機漫步理論？",
    "options": [
      "11,12,10,11,9,10",
      "11,13,12,10,13,14",
      "18,17,19,18,20,19",
      "10,10,11,12,12,13"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "隨機漫步下股價變動無方向性與可預測規律；B 漲跌交錯、無明顯趨勢，最能呈現隨機性。",
      "options": {
        "A": "錯誤；呈現規律上下震盪。",
        "B": "正確；漲跌無明顯趨勢，較符合隨機漫步。",
        "C": "錯誤；呈現穩定上升趨勢。",
        "D": "錯誤；呈現階梯式上升趨勢。"
      }
    },
    "href": "#/past-exams?question=107Q3-investment-26",
    "concepts": [
      {
        "conceptId": "stat-11-02",
        "role": "core"
      }
    ]
  },
  "107Q4-investment-21": {
    "id": "107Q4-investment-21",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 107,
    "session": 4,
    "number": 21,
    "label": "107 4 21",
    "stem": "某公司發行一年期結構型債券(Structured Notes)的贖回金額公式如下：贖回金額 = 投資本金 X { 1＋Max[ 5%, ( 10% X S&P500 指數成長率) ] } 下列有關此債券的敘述，何者為正確？",
    "options": [
      "為不保本，參與率 5%的股權連結商品(ELN)",
      "為不保本，參與率 100%的股權連結商品(ELN)",
      "為 100%保本，參與率 15%的保本型商品(PGN)",
      "為 105%保本，參與率 10%的保本型商品(PGN)"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "贖回公式保證至少105%本金，超額報酬連結 S&P500 成長率且參與率10%，故為105%保本、參與率10%的PGN。",
      "options": {
        "A": "錯誤；不保本與5%參與率均不符。",
        "B": "錯誤；不保本且參與率100%不符。",
        "C": "錯誤；保本比率與參與率均不符。",
        "D": "正確；105%保本、參與率10%。"
      }
    },
    "href": "#/past-exams?question=107Q4-investment-21",
    "concepts": [
      {
        "conceptId": "stat-03-03",
        "role": "supporting"
      }
    ]
  },
  "107Q4-macro-01": {
    "id": "107Q4-macro-01",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 107,
    "session": 4,
    "number": 1,
    "label": "107 4 1",
    "stem": "下列何者不屬於物價指數可能存在之衡量誤差？",
    "options": [
      "當期基期的選擇",
      "替代偏差",
      "新產品上市",
      "品質改進"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題問「不屬於」物價指數衡量誤差者，官方答案A。基期選擇是編制技術，非替代、新品、品質等偏誤來源。",
      "options": {
        "A": "基期選擇本身不構成衡量偏誤，為例外項。",
        "B": "替代偏差是消費者改買便宜替代品造成的偏誤。",
        "C": "新產品上市未即時納入指數會造成偏誤。",
        "D": "品質改進未充分調整會高估物價上漲。"
      }
    },
    "href": "#/past-exams?question=107Q4-macro-01",
    "concepts": [
      {
        "conceptId": "stat-03-01",
        "role": "core"
      }
    ]
  },
  "108Q1-accounting-05": {
    "id": "108Q1-accounting-05",
    "type": "choice",
    "kind": "",
    "subject": "accounting",
    "year": 108,
    "session": 1,
    "number": 5,
    "label": "108 1 5",
    "stem": "某公司的股票根據資本資產定價模式(CAPM)計算的結果，預期報酬率低於無風險利率，則下列敘述何者正確？",
    "options": [
      "該公司的股票風險趨近於零",
      "該公司股票的β(貝他係數)值低於零",
      "該公司股票價格嚴重被低估",
      "該公司股票價格嚴重被高估"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "CAPM預期報酬＝無風險利率＋β×市場風險溢酬；預期報酬低於無風險利率，表示β為負，故選B。",
      "options": {
        "A": "錯誤。風險趨近零對應β接近零，報酬應接近無風險利率。",
        "B": "正確。β為負使預期報酬低於無風險利率。",
        "C": "錯誤。低預期報酬不代表股價被低估。",
        "D": "錯誤。CAPM無法直接判定股價高估或低估。"
      }
    },
    "href": "#/past-exams?question=108Q1-accounting-05",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "108Q1-investment-03": {
    "id": "108Q1-investment-03",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 1,
    "number": 3,
    "label": "108 1 3",
    "stem": "下列何者最不可能是兩檔股票報酬率之間的相關係數(coefficient of correlation)？",
    "options": [
      "0.84",
      "1.27",
      "0",
      "-0.46"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "相關係數介於－1與1之間，1.27已超出上限，故最不可能為 B。",
      "options": {
        "A": "可能；0.84 在允許範圍內。",
        "B": "不可能；相關係數最大為1。",
        "C": "可能；0 表示無相關。",
        "D": "可能；−0.46 在允許範圍內。"
      }
    },
    "href": "#/past-exams?question=108Q1-investment-03",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "core"
      }
    ]
  },
  "108Q1-investment-17": {
    "id": "108Q1-investment-17",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 1,
    "number": 17,
    "label": "108 1 17",
    "stem": "下列有關資本市場線(CML)與證券市場線(SML)之敘述何者正確？ Ⅰ.CML僅適用效率投資組合，SML 僅適用非效率投資組合；Ⅱ.CML 僅適用投資組合，SML 僅適用於個別證券；Ⅲ.CML 僅適用效率投資組合，SML 適用於個別證券與投資組合",
    "options": [
      "僅Ⅲ對",
      "僅Ⅰ、Ⅱ對",
      "僅Ⅰ、Ⅲ對",
      "僅Ⅱ、Ⅲ對"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "CML 僅適用效率投資組合；SML 適用個別證券與投資組合，也可評估非效率組合。",
      "options": {
        "A": "僅Ⅲ對：CML 限效率組合，SML 涵蓋個別證券與組合。",
        "B": "Ⅰ、Ⅱ皆誤：CML 不限非效率組合，SML 不限個別證券。",
        "C": "Ⅰ誤：SML 不僅適用非效率組合，也適用效率組合。",
        "D": "Ⅱ誤：CML 不僅適用投資組合，需為效率投資組合。"
      }
    },
    "href": "#/past-exams?question=108Q1-investment-17",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "108Q1-investment-22": {
    "id": "108Q1-investment-22",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 1,
    "number": 22,
    "label": "108 1 22",
    "stem": "有一臺股投資組合一億元，其對發行量加權股價指數之Beta 係數為 1.2，若臺股股價指數大期指目前為10,000 點，試問應放空幾口才可以達到完全避險之效果？（四捨五入）",
    "options": [
      "50",
      "60",
      "100",
      "42"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "避險口數=1.2×100,000,000/(10,000×200)=60 口（四捨五入）。",
      "options": {
        "A": "50 口未乘 Beta 或契約規模估計錯誤。",
        "B": "60 口為完全避險所需放空口數。",
        "C": "100 口高估避險需求。",
        "D": "42 口計算或四捨五入錯誤。"
      }
    },
    "href": "#/past-exams?question=108Q1-investment-22",
    "concepts": [
      {
        "conceptId": "stat-09-04",
        "role": "core"
      }
    ]
  },
  "108Q2-investment-20": {
    "id": "108Q2-investment-20",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 2,
    "number": 20,
    "label": "108 2 20",
    "stem": "甲股票和市場大盤報酬率相關係數為 1，下列敘述何者為真？",
    "options": [
      "表示甲股票的 β 值為 1",
      "甲股票 β 值有可能大於、等於或小於 1",
      "表示甲股票的波動性和市場大盤相同",
      "表示甲股票賺取和市場大盤相同的超額報酬"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "相關係數為1僅表示完全正線性關係，β仍取決於個股與市場波動比，可能大於/等於/小於1。",
      "options": {
        "A": "錯誤：β不一定為1。",
        "B": "正確：β可能大於、等於或小於1。",
        "C": "錯誤：波動性不一定相同。",
        "D": "錯誤：超額報酬需乘β。"
      }
    },
    "href": "#/past-exams?question=108Q2-investment-20",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "core"
      },
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      }
    ]
  },
  "108Q2-investment-25": {
    "id": "108Q2-investment-25",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 2,
    "number": 25,
    "label": "108 2 25",
    "stem": "某基金年化報酬率 12%，年化標準差 8%，beta 係數為 2，無風險利率 2%，則該基金的崔納 (Treynor)指標為：",
    "options": [
      "6%",
      "5%",
      "1.5",
      "1.25"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "Treynor指標=(12%-2%)/2=5%。",
      "options": {
        "A": "錯誤：非Sharpe計算結果。",
        "B": "正確：5%。符合題意。",
        "C": "錯誤：數值錯誤。",
        "D": "錯誤：數值錯誤。"
      }
    },
    "href": "#/past-exams?question=108Q2-investment-25",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "108Q2-investment-27": {
    "id": "108Q2-investment-27",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 2,
    "number": 27,
    "label": "108 2 27",
    "stem": "最近五日的收盤價依照時間序列分別為 60、58、55、56、57（昨日），今日收盤價「至少」要超過到何者價位以上，原本下降的五日移動均線才會開始上揚？",
    "options": [
      "57",
      "58",
      "59",
      "60"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "今日MA=(58+55+56+57+P)/5，需大於昨日MA=286/5，故P>60，至少超過60。",
      "options": {
        "A": "錯誤：60以下無法使MA上揚。",
        "B": "錯誤：58不足。",
        "C": "錯誤：59不足。",
        "D": "正確：需超過60。"
      }
    },
    "href": "#/past-exams?question=108Q2-investment-27",
    "concepts": [
      {
        "conceptId": "stat-01-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-11-01",
        "role": "core"
      }
    ]
  },
  "108Q2-investment-33": {
    "id": "108Q2-investment-33",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 2,
    "number": 33,
    "label": "108 2 33",
    "stem": "老王原本持有甲投資組合，甲組合的期望報酬率為 6%、標準差為 8%。現在考慮將乙股票納入甲組合中，乙股票的期望報酬為 10%，標準差為 12%。請問乙股票和甲組合之相關係數必須多少值以下，納入乙股票才有可能降低投資組合標準差風險？",
    "options": [
      "2/3 以下",
      "3/5 以下",
      "4/5 以下",
      "1 以下"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "小額納入後風險下降條件為ρ < σ甲/σ乙 = 8%/12% = 2/3。",
      "options": {
        "A": "正確：2/3以下。",
        "B": "錯誤：門檻非3/5。",
        "C": "錯誤：門檻非4/5。",
        "D": "錯誤：門檻非1。"
      }
    },
    "href": "#/past-exams?question=108Q2-investment-33",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-03",
        "role": "core"
      }
    ]
  },
  "108Q2-macro-08": {
    "id": "108Q2-macro-08",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 108,
    "session": 2,
    "number": 8,
    "label": "108 2 8",
    "stem": "下列哪一個物價指數是用來衡量一個家庭，於某一期間內購買固定種類的商品與服務，其購買成本相對於某一基期同樣固定種類商品與服務購買成本的高低？",
    "options": [
      "消費者物價指數",
      "躉售物價指數",
      "國內生產毛額平減指數",
      "核心物價指數"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "消費者物價指數衡量家庭購買固定籃子商品與服務的成本，相對於基期同樣籃子的高低，故選A。",
      "options": {
        "A": "CPI以固定消費籃子衡量家庭生活成本。",
        "B": "躉售物價指數衡量批發階段價格。",
        "C": "GDP平減指數涵蓋全部國內生產，非固定家庭籃子。",
        "D": "核心物價指數排除能源與食物，非固定籃子定義。"
      }
    },
    "href": "#/past-exams?question=108Q2-macro-08",
    "concepts": [
      {
        "conceptId": "stat-03-01",
        "role": "core"
      }
    ]
  },
  "108Q3-investment-03": {
    "id": "108Q3-investment-03",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 3,
    "label": "108 3 3",
    "stem": "甲股票的標準差為 0.2，乙股票的標準差是 0.3，甲和乙股票的共變異數是 0.042，則兩股票的相關係數為：",
    "options": [
      "0.6",
      "0.06",
      "0.00252",
      "0.7"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "相關係數=共變異數/(標準差乘積)=0.042/(0.2×0.3)=0.7。",
      "options": {
        "A": "錯誤：0.6未正確除以標準差乘積。",
        "B": "錯誤：0.06只是標準差乘積，不是相關係數。",
        "C": "錯誤：0.00252為共變異數乘標準差乘積，公式錯誤。",
        "D": "正確：0.042/0.06=0.7。"
      }
    },
    "href": "#/past-exams?question=108Q3-investment-03",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-02",
        "role": "core"
      }
    ]
  },
  "108Q3-investment-13": {
    "id": "108Q3-investment-13",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 13,
    "label": "108 3 13",
    "stem": "下列有關資本市場線(CML)與證券市場線(SML)之敘述何者正確？I.CML 僅適用效率投資組合，SML 僅適用非效率投資組合；II.CML 僅適用投資組合，SML 僅適用於個別證券； III.CML 僅適用效率投資組合，SML 適用於個別證券與投資組合",
    "options": [
      "僅 III 對",
      "僅 I、II 對",
      "僅 I、III 對",
      "僅 II、III 對"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "CML只適用效率投資組合；SML適用個別證券與投資組合。",
      "options": {
        "A": "正確：僅III正確。",
        "B": "錯誤：I與II皆有誤。",
        "C": "錯誤：I錯誤，SML不只非效率組合。",
        "D": "錯誤：II中SML不只適用個別證券。"
      }
    },
    "href": "#/past-exams?question=108Q3-investment-13",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "108Q3-investment-21": {
    "id": "108Q3-investment-21",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 21,
    "label": "108 3 21",
    "stem": "根據投資組合理論，當無風險資產不存在時，投資人應選擇何投資組合？",
    "options": [
      "效率前緣與無異曲線切點之投資組合",
      "位於效率前緣上、預期報酬率最高之投資組合",
      "資本市場線與無異曲線切點之投資組合",
      "證券市場線與無異曲線切點之投資組合"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "無風險資產不存在時，最適點為效率前緣與無異曲線切點。",
      "options": {
        "A": "正確：在效率前緣上選擇與無異曲線相切組合。",
        "B": "錯誤：報酬最高組合忽略風險偏好。",
        "C": "錯誤：CML需有無風險資產。",
        "D": "錯誤：SML為定價線，非選擇組合。"
      }
    },
    "href": "#/past-exams?question=108Q3-investment-21",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-03",
        "role": "core"
      }
    ]
  },
  "108Q3-investment-22": {
    "id": "108Q3-investment-22",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 22,
    "label": "108 3 22",
    "stem": "根據投資組合理論，當無風險資產存在時，投資人應選擇何投資組合？",
    "options": [
      "效率前緣與無異曲線切點之投資組合",
      "位於效率前緣上、預期報酬率最高之投資組合",
      "資本市場線與無異曲線切點之投資組合",
      "證券市場線與無異曲線切點之投資組合"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "有無風險資產時，最適組合為CML與無異曲線切點。",
      "options": {
        "A": "錯誤：效率前緣切點適用無風險資產不存在。",
        "B": "錯誤：報酬最高組合非最適。",
        "C": "正確：CML與無異曲線切點決定最適組合。",
        "D": "錯誤：SML非投資組合選擇線。"
      }
    },
    "href": "#/past-exams?question=108Q3-investment-22",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "core"
      },
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      }
    ]
  },
  "108Q3-investment-23": {
    "id": "108Q3-investment-23",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 23,
    "label": "108 3 23",
    "stem": "根據資本資產定價模式，下列何者為非？",
    "options": [
      "其假設投資人對於所有資產的報酬和風險均有相同之預期",
      "預期報酬率等於必要報酬率",
      "可分散風險與預期報酬率無關",
      "位於證券市場線上方之資產其價格被市場高估"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "CAPM中SML上方資產被低估，非高估；其餘敘述正確。",
      "options": {
        "A": "非答案：同質預期為CAPM假設。",
        "B": "非答案：均衡下預期報酬等於必要報酬。",
        "C": "非答案：可分散風險不影響預期報酬。",
        "D": "本題答案：SML上方資產被低估，非高估。"
      }
    },
    "href": "#/past-exams?question=108Q3-investment-23",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "108Q3-investment-24": {
    "id": "108Q3-investment-24",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 24,
    "label": "108 3 24",
    "stem": "根據 Fama-French 三因子模式，下列何者不會影響股票預期報酬率？",
    "options": [
      "股利溢酬",
      "市場風險溢酬",
      "公司規模溢酬",
      "公司價值溢酬"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "Fama-French三因子為市場、規模、價值；股利溢酬非因子。",
      "options": {
        "A": "正確：股利溢酬不是三因子之一。",
        "B": "錯誤：市場風險溢酬是因子。",
        "C": "錯誤：規模溢酬是因子。",
        "D": "錯誤：價值溢酬是因子。"
      }
    },
    "href": "#/past-exams?question=108Q3-investment-24",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-10-03",
        "role": "core"
      }
    ]
  },
  "108Q3-investment-written-1": {
    "id": "108Q3-investment-written-1",
    "type": "written",
    "kind": "計算題",
    "subject": "investment",
    "year": 108,
    "session": 3,
    "number": 1,
    "label": "108 3 1",
    "stem": "假設正文科技之股票報酬率與市場投資組合報酬率之共變異數為 0.96，市場投資組合報酬率之 變異數為 0.80。若正文科技維持現金股利支付率在 50%之水準，其股東權益報酬率之長期平均 值則為 10%。而目前無風險利率為 2%，股市之風險溢酬長期平均值為 7%。市場預期正文科技 未來三年之每股盈餘為$2.0、$2.8、$3.6，第四年開始則以可維持成長率之速率增加，根據以上 資訊，請回答下列問題：(1)正文科技之股票 beta 值為何？(2 分) (2)正文科技之可維持成長率為何？(2 分) (3)正文科技之股票必要報酬率為何？(2 分) (4)正文科技之合理股票價格為何？(4 分)",
    "options": [],
    "answer": [
      "(1) \\(\\beta=\\operatorname{Cov}/\\operatorname{Var}=0.96/0.80=1.2\\)。",
      "(2) 保留率 \\(1-50\\%=50\\%\\)，可維持成長率 \\(g=50\\%\\times10\\%=5\\%\\)。",
      "(3) 必要報酬率 \\(r=2\\%+1.2\\times7\\%=10.4\\%\\)。",
      "(4) 股利：\\(D_1=2.0\\times50\\%=1.0\\)、\\(D_2=1.4\\)、\\(D_3=1.8\\)；\\(D_4=1.8\\times1.05=1.89\\)；\\(P_3=1.89/(0.104-0.05)=35.0\\)。現價 \\(P_0=1.0/1.104+1.4/1.104^2+(1.8+35.0)/1.104^3\\approx29.40\\) 元。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=108Q3-investment-written-1",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "108Q4-investment-27": {
    "id": "108Q4-investment-27",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 108,
    "session": 4,
    "number": 27,
    "label": "108 4 27",
    "stem": "利用過去報酬計算出國內共同基金 J 的β值等於 1，崔納指標(Treynor’s Index)等於 3%，簡生阿爾發(Jensen's Alpha)為 1%。同時又利用過去同期間報酬計算出國內共同基金 K 的β值等於 1.2，崔納指標等於 2.5%，試計算共同基金 K 的簡生阿爾發為多少？",
    "options": [
      "0.4%",
      "0.6%",
      "0.8%",
      "1.0%"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "由 J 得市場風險溢酬 2%，K 的 Jensen alpha=3%-1.2×2%=0.6%。",
      "options": {
        "A": "0.4% 計算錯誤。",
        "B": "K 的 alpha 為 0.6%。",
        "C": "0.8% 高估。",
        "D": "1.0% 未調整 beta。"
      }
    },
    "href": "#/past-exams?question=108Q4-investment-27",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "108Q4-macro-07": {
    "id": "108Q4-macro-07",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 108,
    "session": 4,
    "number": 7,
    "label": "108 4 7",
    "stem": "我國行政院主計總處所提供之物價指數乃以何種物價指數方法計算之？",
    "options": [
      "拉氏物價指數",
      "帕氏物價指數",
      "孟代爾氏物價指數",
      "庫茲涅氏物價指數"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "主計總處編製的消費者物價指數採拉氏公式，以基期消費籃子加權，故選A。",
      "options": {
        "A": "拉氏物價指數以基期數量為權數，為CPI編法。",
        "B": "帕氏指數以當期數量為權數，多用於GDP平減指數。",
        "C": "孟代爾氏指數非主計總處CPI編法。",
        "D": "庫茲涅氏指數非物價指數標準編法。"
      }
    },
    "href": "#/past-exams?question=108Q4-macro-07",
    "concepts": [
      {
        "conceptId": "stat-03-01",
        "role": "core"
      }
    ]
  },
  "108Q4-macro-written-3": {
    "id": "108Q4-macro-written-3",
    "type": "written",
    "kind": "申論題",
    "subject": "macro",
    "year": 108,
    "session": 4,
    "number": 3,
    "label": "108 4 3",
    "stem": "若 2017 年的名目 GDP 為 1,100 億元，實質 GDP 為 1,000 億元；2018 年名目 GDP 為 1,331 億 元，實質 GDP 為 1,100 億元，失業率為 3％。若 GDP 平減指數可反映物價水準，則 2018 年痛苦 指數為多少？(10 分)",
    "options": [],
    "answer": [
      "2017 GDP平減指數 \\(=1{,}100/1{,}000\\times100=110\\)；2018 \\(=1{,}331/1{,}100\\times100=121\\)。通膨率 \\(=(121-110)/110=10\\%\\)。",
      "痛苦指數＝失業率＋通膨率＝\\(3\\%+10\\%=13\\%\\)。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=108Q4-macro-written-3",
    "concepts": [
      {
        "conceptId": "stat-03-02",
        "role": "core"
      }
    ]
  },
  "109Q1-investment-19": {
    "id": "109Q1-investment-19",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 1,
    "number": 19,
    "label": "109 1 19",
    "stem": "證券 X 的預期報酬率為 12%，標準差為 20%；證券 Y 的預期報酬率為 15%，標準差為 27%。如果兩種證券的相關係數為 0.7，請問其共變異數(covariance)為何？",
    "options": [
      "0.038",
      "0.070",
      "0.018",
      "0.013"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "共變異數=0.7×0.20×0.27=0.0378≈0.038。",
      "options": {
        "A": "0.038為正確共變異數。",
        "B": "0.070計算錯誤。",
        "C": "0.018計算錯誤。",
        "D": "0.013計算錯誤。"
      }
    },
    "href": "#/past-exams?question=109Q1-investment-19",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "core"
      },
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      }
    ]
  },
  "109Q1-investment-20": {
    "id": "109Q1-investment-20",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 1,
    "number": 20,
    "label": "109 1 20",
    "stem": "考慮兩個因素的多因子 APT 模型，若 A 股之期望報酬率是 17.6%，因素 1 的β是 1.45，因素 2 的β是 0.86。因素 1 投資組合的風險溢價為 3.2%，無風險報酬率是 5%。請問如果在沒有套利機會情況下，因素 2 的風險溢價為何？",
    "options": [
      "9.26%",
      "3%",
      "4%",
      "7.75%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "17.6=5+1.45×3.2+0.86×RP2，解得RP2≈9.26%。",
      "options": {
        "A": "9.26%為正確風險溢價。",
        "B": "非正解。3%計算錯誤。",
        "C": "非正解。4%計算錯誤。",
        "D": "7.75%計算錯誤。"
      }
    },
    "href": "#/past-exams?question=109Q1-investment-20",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-10-03",
        "role": "core"
      }
    ]
  },
  "109Q1-investment-33": {
    "id": "109Q1-investment-33",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 1,
    "number": 33,
    "label": "109 1 33",
    "stem": "假設以下兩種資產：B 為債券，S 為股票，其期望報酬率分別為 10%與 17%；其標準差分別為 12% 與 25%，二者間的相關係數ρ 為 0.5。請計算風險最小的投資組合下，債券的投資比重應為何？",
    "options": [
      "101%",
      "10%",
      "50%",
      "80%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "最小變異權重=(0.25²-0.5×0.12×0.25)/(0.12²+0.25²-2×0.5×0.12×0.25)≈101%。",
      "options": {
        "A": "101%為正確債券比重。",
        "B": "10%計算錯誤。",
        "C": "50%計算錯誤。",
        "D": "80%計算錯誤。"
      }
    },
    "href": "#/past-exams?question=109Q1-investment-33",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-03",
        "role": "core"
      }
    ]
  },
  "109Q1-investment-35": {
    "id": "109Q1-investment-35",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 1,
    "number": 35,
    "label": "109 1 35",
    "stem": "下列有關證券組合績效評估的敘述中，何者不正確？甲.Sharpe 指標越小，績效越好；乙.Treynor 指標的定義為風險溢酬除以標準差；丙.Sharpe 指標與 Treynor 指標的評估結果不一定會相同；丁.Jensen's Alpha 指標的結果必定大於等於 0",
    "options": [
      "甲、丙",
      "丙、丁",
      "甲、丁",
      "甲、乙、丁"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "Sharpe越大越好、Treynor除以β、Jensen可為負，故甲乙丁皆不正確。",
      "options": {
        "A": "丙正確但甲乙丁錯，非完整。",
        "B": "丙丁中丁錯，不完整。",
        "C": "非正解。甲丁錯但漏乙。",
        "D": "甲、乙、丁皆不正確，故正確。"
      }
    },
    "href": "#/past-exams?question=109Q1-investment-35",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "109Q2-investment-13": {
    "id": "109Q2-investment-13",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 2,
    "number": 13,
    "label": "109 2 13",
    "stem": "張三以上市股票形成投資組合，經估計該投資組合期望報酬為 0.1，報酬變異 0.09，若虧損大於風險承受度的機率為 10%，在報酬為常態分配的假設下（註：標準常態值 Z(0.1)=1.282，Z(0.01)=2.33， Z(0.025)=1.96），此投資組合的最大虧損幅度為：",
    "options": [
      "38.46%",
      "30%",
      "28.46%",
      "11.54%"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "σ=0.3，10% VaR=1.282×0.3-0.1=28.46%。",
      "options": {
        "A": "錯誤：38.46% 未扣除期望報酬。",
        "B": "錯誤：30% 非 VaR 計算值。",
        "C": "正確：最大虧損幅度 28.46%。",
        "D": "錯誤：11.54% 為其他誤算。"
      }
    },
    "href": "#/past-exams?question=109Q2-investment-13",
    "concepts": [
      {
        "conceptId": "stat-04-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-04-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "109Q2-investment-16": {
    "id": "109Q2-investment-16",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 2,
    "number": 16,
    "label": "109 2 16",
    "stem": "兩個報酬獨立的甲、乙資產，其期望報酬皆為 10%，且標準差皆為 20%，假設無風險利率為 4%，請問下列何者投資組合可以產生最高的夏普指標：",
    "options": [
      "20%投資甲，80%投資乙",
      "50%投資甲，50%投資乙",
      "80%投資甲，20%投資乙",
      "任何投資比重皆可"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "獨立且變異相同時，等權重組合標準差最小、夏普指標最高。",
      "options": {
        "A": "錯誤：非對稱比重，風險較高。",
        "B": "正確：50/50 使風險最小，夏普最高。",
        "C": "錯誤：非對稱比重，風險較高。",
        "D": "錯誤：不同比重夏普不同。"
      }
    },
    "href": "#/past-exams?question=109Q2-investment-16",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "109Q3-investment-13": {
    "id": "109Q3-investment-13",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 3,
    "number": 13,
    "label": "109 3 13",
    "stem": "某股票的市場貝他(Market Beta)為 2，若該股票是依據資本資產定價模式定價，則該股票特性線 (Characteristic Line)的截距項應為多少？（假設無風險利率等於 3%）",
    "options": [
      "3%",
      "-3%",
      "5%",
      "-5%"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題依題幹條件計算，結果為 -3%，故選 B。",
      "options": {
        "A": "依題幹條件計算應為-3%；此項3%不符。",
        "B": "依題幹條件計算，結果為-3%。",
        "C": "依題幹條件計算應為-3%；此項5%不符。",
        "D": "依題幹條件計算應為-3%；此項-5%不符。"
      }
    },
    "href": "#/past-exams?question=109Q3-investment-13",
    "concepts": [
      {
        "conceptId": "stat-09-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "109Q3-investment-written-1": {
    "id": "109Q3-investment-written-1",
    "type": "written",
    "kind": "計算題",
    "subject": "investment",
    "year": 109,
    "session": 3,
    "number": 1,
    "label": "109 3 1",
    "stem": "已知 f、g 兩種證券的相關係數 \\(r_{fg}=0.6\\)，期望報酬率及樣本變異數分別如下：\\(\\bar R_f=20\\%\\)，\\(\\sigma_f^2=36\\%\\) ( \\(\\sigma_f=60\\%\\))；\\(\\bar R_g=25\\%\\)，\\(\\sigma_g^2=64\\%\\) ( \\(\\sigma_g=80\\%\\)) 則投資人投資於 f、g 兩種證券的權數(weight)應各為多少，方可形成「最小變異投資組合(minimum variance portfolio)」？ (8 分)",
    "options": [],
    "answer": [
      "\\(\\sigma_f=60\\%\\)、\\(\\sigma_g=80\\%\\)、\\(\\rho=0.6\\)，共變異數 \\(\\operatorname{Cov}=0.6\\times0.60\\times0.80=0.288\\)。",
      "最小變異數權重：\\(w_f=(\\sigma_g^2-\\operatorname{Cov})/(\\sigma_f^2+\\sigma_g^2-2\\operatorname{Cov})=(0.64-0.288)/(0.36+0.64-2\\times0.288)=0.352/0.424\\approx0.8302\\)，故 \\(w_g\\approx0.1698\\)。",
      "組合期望報酬 \\(=0.8302\\times20\\%+0.1698\\times25\\%\\approx20.85\\%\\)。",
      "組合變異數 \\(=0.8302^2\\times0.36+0.1698^2\\times0.64+2\\times0.8302\\times0.1698\\times0.288\\approx0.2481+0.0185+0.0812=0.3478\\)，標準差 \\(\\sqrt{0.3478}\\approx58.97\\%\\)。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=109Q3-investment-written-1",
    "concepts": [
      {
        "conceptId": "stat-02-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-01",
        "role": "core"
      },
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      }
    ]
  },
  "109Q4-investment-19": {
    "id": "109Q4-investment-19",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 109,
    "session": 4,
    "number": 19,
    "label": "109 4 19",
    "stem": "目前有兩股票：股票A 的期望報酬率與報酬率標準差分別是 5%和 30%，以及股票 B 的期望報酬率與報酬率標準差分別是 10%和 20%。若兩股票報酬率相關係數是-1，現在利用該兩種股票組成一個報酬率標準差最小的投資組合，試問該投資組合之期望報酬為多少？",
    "options": [
      "4.5%",
      "6.0%",
      "7.5%",
      "8.0%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "相關係數-1時零變異數權重為2/5與3/5，期望報酬8%。",
      "options": {
        "A": "錯：4.5%非組合期望報酬。",
        "B": "錯：6.0%非組合期望報酬。",
        "C": "錯：7.5%非組合期望報酬。",
        "D": "期望報酬8.0%。"
      }
    },
    "href": "#/past-exams?question=109Q4-investment-19",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-03",
        "role": "core"
      }
    ]
  },
  "110Q1-investment-18": {
    "id": "110Q1-investment-18",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 1,
    "number": 18,
    "label": "110 1 18",
    "stem": "若甲公司股票每期報酬率的波動較乙公司小，則哪家公司股票之算術平均報酬率與幾何平均報酬率之差較大：",
    "options": [
      "甲公司",
      "乙公司",
      "兩家公司相同",
      "無法判斷"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "波動越大，算術與幾何平均報酬率差距越大，乙波動大故差較大。",
      "options": {
        "A": "甲波動小，差距較小。",
        "B": "乙波動大，差距較大。",
        "C": "兩家公司波動不同，差距不同。",
        "D": "可依波動大小判斷。"
      }
    },
    "href": "#/past-exams?question=110Q1-investment-18",
    "concepts": [
      {
        "conceptId": "stat-02-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-02-03",
        "role": "core"
      }
    ]
  },
  "110Q1-investment-19": {
    "id": "110Q1-investment-19",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 1,
    "number": 19,
    "label": "110 1 19",
    "stem": "某一投資組合在 1 天內（t =1），99%的信賴水準（α=1%）下，所估計出來的VaR 為 1,000 萬元，代表：",
    "options": [
      "該投資組合在 10 天內損失超過 1,000 萬元的機率為 1%",
      "該投資組合在 1 天內損失超過 1,000 萬元的機率為 99%",
      "該投資組合在 1 天內損失超過 1,000 萬元的機率為 1%",
      "該投資組合在 1 天內最大損失為 1,000 萬元"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "VaR表示在給定信賴水準與期間內，損失超過該值的機率為α=1%。",
      "options": {
        "A": "期間應為1天非10天。",
        "B": "機率應為1%非99%。",
        "C": "1天內損失超過1000萬機率為1%。",
        "D": "VaR非最大損失。"
      }
    },
    "href": "#/past-exams?question=110Q1-investment-19",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "110Q1-macro-written-3": {
    "id": "110Q1-macro-written-3",
    "type": "written",
    "kind": "計算題",
    "subject": "macro",
    "year": 110,
    "session": 1,
    "number": 3,
    "label": "110 1 3",
    "stem": "某國央行經研處估計該國的消費與投資函數如下：消費函數 \\(C=1,200+0.8y-3,000r\\)，投資函數 \\(I=500-2,000i\\)，Fisher 方程式 \\(i=r+\\pi^e\\)；\\(r\\) 為實質利率、\\(i\\) 為名目利率、\\(\\pi^e\\) 是預期通膨率。該國目前處於自然產出環境 \\(y^*=6,000\\)。依據新古典實質可貸資金理論，計算下列問題：(A) 該國物價處於平穩狀態，均衡名目利率與實質利率分別為何？(5%) (B) 新冠肺炎爆發引起人們產生預期通縮為 \\(\\pi^e=-2\\%\\)，均衡名目利率與實質利率分別為何？(5%)",
    "options": [],
    "answer": [
      "(A) \\(\\pi^e=0\\)，故 \\(i=r\\)。商品市場均衡 \\(Y=C+I\\)：\\[6{,}000=1{,}200+0.8(6{,}000)-3{,}000r+500-2{,}000r\\]，右邊 \\(=1{,}200+4{,}800+500-5{,}000r=6{,}500-5{,}000r\\)。解得 \\(5{,}000r=500\\)，\\(r=0.10=10\\%\\)，\\(i=10\\%\\)。",
      "(B) \\(\\pi^e=-2\\%\\)，Fisher \\(i=r-0.02\\)。\\[6{,}000=6{,}500-3{,}000r-2{,}000(r-0.02)=6{,}540-5{,}000r\\]，\\(5{,}000r=540\\)，\\(r=0.108=10.8\\%\\)；\\(i=10.8\\%-2\\%=8.8\\%\\)。",
      "預期通縮使名目利率下降，但實質利率上升，儲蓄意願增加、投資減少，維持自然產出下的資金市場均衡。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=110Q1-macro-written-3",
    "concepts": [
      {
        "conceptId": "stat-03-02",
        "role": "supporting"
      }
    ]
  },
  "110Q2-investment-16": {
    "id": "110Q2-investment-16",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 2,
    "number": 16,
    "label": "110 2 16",
    "stem": "期初以每股價格200 元買進一張 A 公司股票，第一年年底股價下跌至 120 元，第二年年底股價漲回至 150 元，以幾何平均法計算之平均年報酬率為多少？",
    "options": [
      "-25%",
      "-12.52%",
      "-7.51%",
      "-13.40%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "兩年累積報酬0.75，幾何平均年報酬率=(0.75)^(1/2)-1≈-13.40%。",
      "options": {
        "A": "可能只取第一年-40%作為答案。",
        "B": "算術平均(-40%+25%)/2=-7.5%，非幾何平均。",
        "C": "可能誤算累積報酬或平方根。",
        "D": "幾何平均年報酬率≈-13.40%。"
      }
    },
    "href": "#/past-exams?question=110Q2-investment-16",
    "concepts": [
      {
        "conceptId": "stat-02-03",
        "role": "core"
      }
    ]
  },
  "110Q2-investment-26": {
    "id": "110Q2-investment-26",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 2,
    "number": 26,
    "label": "110 2 26",
    "stem": "兩個報酬彼此獨立的甲與乙資產，其報酬率相同皆為8%，標準差也相同皆為10%，設無風險利率為 5%，請問下列哪種投資組合可以產生最大的夏普指標？",
    "options": [
      "甲與乙資產各投資 50%",
      "70%投資甲資產、30%投資乙資產",
      "40%投資甲資產、60%投資乙資產",
      "因為甲與乙資產有相同報酬率與風險，因此任何組合都產生相同的夏普指標。"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "獨立且條件相同時，50/50組合風險最低，因此夏普指標最高。",
      "options": {
        "A": "甲乙各投資50%風險最低。",
        "B": "70/30組合風險較50/50高。",
        "C": "40/60組合風險較50/50高。",
        "D": "相同報酬與風險不代表任意組合同風險。"
      }
    },
    "href": "#/past-exams?question=110Q2-investment-26",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "110Q3-investment-16": {
    "id": "110Q3-investment-16",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 3,
    "number": 16,
    "label": "110 3 16",
    "stem": "若畫出連結無風險資產利率水準(例如：國庫券利率)以及通過最小變異數投資組合(minimum variance portfolio)之資本配置線(capital allocation line)，則關於連結國庫券利率水準與該最小變異數投資組合的資本配置線之「斜率」 ，下列敘述何者正確？ I. 又稱為：資訊比率值(Information ratio) II. 又稱為：該最小變異數投資組合的報酬波動比(return variance ratio) III. 又稱為：簡森衡量值(Jensen’s measure) IV. 又稱為：夏普衡量值(Sharpe’s measure) V. 又稱為：崔納衡量值(Treynor’s measure)",
    "options": [
      "III、V",
      "III",
      "I、III",
      "II、IV"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "資本配置線斜率即夏普比率，衡量每單位總風險超額報酬。",
      "options": {
        "A": "錯誤：Jensen 與 Treynor 非 CAL 斜率。",
        "B": "錯誤：Jensen 非 CAL 斜率。",
        "C": "錯誤：資訊比率與 Jensen 非此斜率。",
        "D": "II 與 IV 為此斜率稱呼。"
      }
    },
    "href": "#/past-exams?question=110Q3-investment-16",
    "concepts": [
      {
        "conceptId": "stat-05-04",
        "role": "supporting"
      }
    ]
  },
  "110Q3-investment-19": {
    "id": "110Q3-investment-19",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 3,
    "number": 19,
    "label": "110 3 19",
    "stem": "已知證券甲與證券乙為兩個完全負相關的風險性證券(risky securities)，其中證券甲的預期報酬率為 10%，標準差為16%；證券乙的預期報酬率為8%，標準差為12%。請問：若將這兩種證券形成一個無風險投資組合(risk-free portfolio)，則證券甲與證券乙在「全區最小變異投資組合 (global minimum variance portfolio)」之權重(weights)分別為多少？",
    "options": [
      "0.50；0.50",
      "0.57；0.43",
      "0.43；0.57",
      "0.76；0.24"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "完全負相關時 σA wA=σB wB，解得權重約0.43與0.57。",
      "options": {
        "A": "錯誤：未滿足風險抵銷條件。",
        "B": "錯誤：權重分配錯誤。",
        "C": "權重約0.43與0.57。",
        "D": "錯誤：權重分配錯誤。"
      }
    },
    "href": "#/past-exams?question=110Q3-investment-19",
    "concepts": [
      {
        "conceptId": "stat-05-04",
        "role": "core"
      }
    ]
  },
  "110Q3-investment-21": {
    "id": "110Q3-investment-21",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 110,
    "session": 3,
    "number": 21,
    "label": "110 3 21",
    "stem": "已知證券甲的預期報酬率為27%，標準差為32%；證券乙的預期報酬率為13%，標準差為19%。若證券甲與乙兩證券的相關係數為0.78，請問：兩證券之共變異數(covariance)為多少？",
    "options": [
      "0.038",
      "0.049",
      "0.047",
      "0.045"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "共變異數=0.78×0.32×0.19≈0.047。",
      "options": {
        "A": "錯誤：計算結果不是0.038。",
        "B": "錯誤：計算結果不是0.049。",
        "C": "共變異數約0.047。",
        "D": "錯誤：計算結果不是0.045。"
      }
    },
    "href": "#/past-exams?question=110Q3-investment-21",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "core"
      },
      {
        "conceptId": "stat-05-02",
        "role": "supporting"
      }
    ]
  },
  "110Q3-investment-written-3": {
    "id": "110Q3-investment-written-3",
    "type": "written",
    "kind": "計算題",
    "subject": "investment",
    "year": 110,
    "session": 3,
    "number": 3,
    "label": "110 3 3",
    "stem": "在某一特定的樣本期間中，假設國庫券利率水準為 3%：投資組合(P) 市場投資組合(M) 平均報酬率 38% 26% β 值 1.25 1.00 標準差 43% 32% 追蹤誤差 (非系統風險，) 18% 0 請根據上述資料，計算投資組合(P)與市場投資組合(M)之下列各項衡量值：(1) 夏普衡量值(Sharpe’s measure) (3 分) (2) 崔納衡量值(Treynor’s measure) (3 分) (3) 簡森衡量值(Jensen’s measure) (3 分) (4) 資訊比率值(information ratio) (3 分) (5) 由哪一個衡量值可顯示：投資組合 P 的績效超越或低於市場投資組合 M 多少？ (2 分)",
    "options": [],
    "answer": [
      "(1) Sharpe：P \\((38\\%-3\\%)/43\\%=35/43\\approx0.8140\\)；M \\((26\\%-3\\%)/32\\%=23/32\\approx0.7188\\)。",
      "(2) Treynor：P \\(35\\%/1.25=28.00\\%\\)；M \\(23\\%/1.00=23.00\\%\\)。",
      "(3) Jensen：P \\(38\\%-[3\\%+1.25(26\\%-3\\%)]=38\\%-[3\\%+28.75\\%]=6.25\\%\\)；M \\(26\\%-[3\\%+1(23\\%)]=0\\%\\)。",
      "(4) 資訊比率：P \\((38\\%-26\\%)/18\\%=12/18\\approx0.6667\\)；M 的主動報酬為0，資訊比率為0（或分母為0無法計算）。",
      "(5) **Jensen α** 直接顯示P相對CAPM必要報酬的超額報酬，P的α=6.25%，即P超越市場組合6.25個百分點；資訊比率0.67也顯示每單位追蹤誤差的主動報酬為正。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=110Q3-investment-written-3",
    "concepts": [
      {
        "conceptId": "stat-02-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "111Q1-investment-22": {
    "id": "111Q1-investment-22",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 111,
    "session": 1,
    "number": 22,
    "label": "111 1 22",
    "stem": "市場處於均衡狀態時，市場投資組合期望報酬率為11%，報酬率標準差為25%，無風險利率為1%。若某共同基金的報酬率標準差為10%，又該共同基金位於資本市場線(Capital Market Line)，可預期該共同基金的夏普指數(Sharpe’s Index)為多少？",
    "options": [
      "0.2",
      "0.4",
      "0.5",
      "1.0"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "市場Sharpe=0.4，CML上基金Sharpe同為0.4。",
      "options": {
        "A": "錯：風險調整報酬計算過低。",
        "B": "Sharpe指數為0.4。",
        "C": "錯：混淆標準差與超額報酬。",
        "D": "錯：高估Sharpe指數。"
      }
    },
    "href": "#/past-exams?question=111Q1-investment-22",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "111Q1-investment-25": {
    "id": "111Q1-investment-25",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 111,
    "session": 1,
    "number": 25,
    "label": "111 1 25",
    "stem": "在資本資產定價模式中，設無風險利率1%，市場投資組合期望報酬11%，某公司股票報酬率變異數 0.16，股票報酬率與市場投資報酬率的共變異數(Covariance)等於 0.108，市場投資組合報酬率變異數 0.09，則該公司股票期望報酬率為多少？",
    "options": [
      "7.8%",
      "10%",
      "10.9%",
      "13%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "Beta=0.108/0.09=1.2，期望報酬=1%+1.2×10%=13%。",
      "options": {
        "A": "錯：Beta或市場風險溢酬錯誤。",
        "B": "錯：Beta低估。",
        "C": "錯：計算小數錯誤。",
        "D": "期望報酬率約13%。"
      }
    },
    "href": "#/past-exams?question=111Q1-investment-25",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "111Q1-investment-26": {
    "id": "111Q1-investment-26",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 111,
    "session": 1,
    "number": 26,
    "label": "111 1 26",
    "stem": "假設有兩種發生機率相等可能的景氣情境：蕭條和繁榮。投資股票J，於蕭條期間報酬率為-10%，繁榮期間報酬率為18%；以及投資債券K，於蕭條期間報酬率為5%，繁榮期間報酬率為-2%。若將資金的 60%投資於股票J、40%投資於債券K，試計算此投資組合的報酬率標準差約為多少？",
    "options": [
      "7%",
      "8%",
      "8.52%",
      "9.8%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "組合兩狀態報酬-4%與10%，標準差=7%。",
      "options": {
        "A": "正解：標準差約7%。",
        "B": "錯：算術平均或變異數錯誤。",
        "C": "錯：機率或報酬計算錯誤。",
        "D": "錯：高估標準差。"
      }
    },
    "href": "#/past-exams?question=111Q1-investment-26",
    "concepts": [
      {
        "conceptId": "stat-04-03",
        "role": "core"
      },
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      }
    ]
  },
  "111Q1-investment-written-3": {
    "id": "111Q1-investment-written-3",
    "type": "written",
    "kind": "計算題",
    "subject": "investment",
    "year": 111,
    "session": 1,
    "number": 3,
    "label": "111 1 3",
    "stem": "某投資者持有股票 G 和股票 H，股票 G 的市場價值 100 萬、β 值 0.5、報酬率標準差 30%，股票 H 的 市場價值 400 萬、β 值 1.5、報酬率標準差 40%。市場投資組合的報酬率標準差 20%。(1)在單因子市場模式(Market Model)假設下，試計算該股票投資組合之報酬率標準差為多少？(6 分) (2)該投資人害怕短期間內，因股市大跌造成其所持有之股票投資組合市場價值大幅下滑，故進一步賣 出 6 口近月小型臺指期貨(代號 MTX)進行避險，該指數期貨目前為17,500 點。試問在如此操作後，該投資組合之 β 值為多少(不考慮稅、保證金和交易成本)？(4 分)",
    "options": [],
    "answer": [
      "(1) 投資組合權重：G \\(=1/5=0.2\\)，H \\(=4/5=0.8\\)。組合β：\\(\\beta_P=0.2(0.5)+0.8(1.5)=1.3\\)。",
      "單因子市場模式下，個別資產總變異數 \\(=\\beta_i^2\\sigma_m^2+\\sigma_{\\epsilon i}^2\\)。G的殘差變異數 \\(0.30^2-0.5^2(0.20)^2=0.09-0.01=0.08\\)；H的殘差變異數 \\(0.40^2-1.5^2(0.20)^2=0.16-0.09=0.07\\)。假設殘差間無相關，組合變異數：\\[\\sigma_P^2=1.3^2(0.20)^2+0.2^2(0.08)+0.8^2(0.07)=0.0676+0.0032+0.0448=0.1156\\]，故 \\(\\sigma_P=0.34=34\\%\\)。",
      "(2) 小型臺指期貨（MTX）每點50元，契約價值 \\(17{,}500\\times50=875{,}000\\)；6口名目價值 \\(6\\times875{,}000=5{,}250{,}000\\)。原組合市值5,000,000元，β=1.3。賣出期貨後β：\\[\\beta_P^{\\prime}=\\beta_P-\\frac{N\\times契約價值}{組合市值}\\times\\beta_f=1.3-\\frac{5{,}250{,}000}{5{,}000{,}000}(1)=1.3-1.05=0.25\\]。",
      "因此避險後組合β值為 **0.25**。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=111Q1-investment-written-3",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "111Q2-investment-13": {
    "id": "111Q2-investment-13",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 111,
    "session": 2,
    "number": 13,
    "label": "111 2 13",
    "stem": "假設甲股票與加權指數的共變異數為 4%，加權指數的報酬率標準差為10%，請問甲股票的β係數為何？",
    "options": [
      "0.4",
      "2.5",
      "4",
      "無法計算"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "β=Cov(ri,rm)/Var(rm)=4%/10%²=4，故甲股票β係數為4。",
      "options": {
        "A": "錯誤：單位或分母誤用。",
        "B": "錯誤：倒數或單位錯誤。",
        "C": "正確：4%/1%=4。",
        "D": "錯誤：資料足以計算。"
      }
    },
    "href": "#/past-exams?question=111Q2-investment-13",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "111Q3-investment-14": {
    "id": "111Q3-investment-14",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 111,
    "session": 3,
    "number": 14,
    "label": "111 3 14",
    "stem": "市場處於均衡狀態時，市場投資組合期望報酬率為 12%，報酬率標準差為 25%，無風險利率為 2%。若某共同基金的報酬率標準差為 40%，β 值為 0.5，又該共同基金位於證券市場線，可預期該共同基金的崔諾指標(Treynor Index)為多少﹖",
    "options": [
      "10%",
      "20%",
      "25%",
      "40%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "基金在SML上，Rp=2%+0.5*(12%-2%)=7%，Treynor=(7-2)/0.5=10%。",
      "options": {
        "A": "正確：10%。符合題意。",
        "B": "錯誤：分子或分母錯。",
        "C": "錯誤：把σm當β。",
        "D": "錯誤：未減無風險。"
      }
    },
    "href": "#/past-exams?question=111Q3-investment-14",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "111Q3-investment-23": {
    "id": "111Q3-investment-23",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 111,
    "session": 3,
    "number": 23,
    "label": "111 3 23",
    "stem": "某金融機構目前持有市場價值 1 千萬的上市股票投資組合。若利用過去 200 個交易日，估計出該投資組合每日期望報酬率為 0.3%，每日報酬率標準差為 3%，又其報酬率為常態分配。使用風險值(VaR)，計算在 95%的信賴水準下，最大一日損失金額(Z0.95 = 1.65; Z0.975 = 1.96)：",
    "options": [
      "$465,000",
      "$495,000",
      "$525,000",
      "$558,000"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "VaR=1000萬×(1.65×3%-0.3%)=465,000。",
      "options": {
        "A": "正確：465,000。",
        "B": "錯誤：未扣期望報酬。",
        "C": "錯誤：Z或σ錯。",
        "D": "錯誤：計算錯。與正解不同。"
      }
    },
    "href": "#/past-exams?question=111Q3-investment-23",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "112Q1-investment-20": {
    "id": "112Q1-investment-20",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 112,
    "session": 1,
    "number": 20,
    "label": "112 1 20",
    "stem": "當基金年報酬 12%，無風險利率 2%，該基金年化標準差 8%，beta 係數為 2，則夏普(Sharpe) 指標為",
    "options": [
      "0.8",
      "1",
      "1.25",
      "1.5"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "夏普指標=(12%-2%)/8%=1.25，衡量每單位總風險超額報酬。",
      "options": {
        "A": "錯誤：0.8計算有誤。",
        "B": "錯誤：1非正確夏普值。",
        "C": "夏普指標為1.25。",
        "D": "錯誤：1.5非正確夏普值。"
      }
    },
    "href": "#/past-exams?question=112Q1-investment-20",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "112Q1-investment-27": {
    "id": "112Q1-investment-27",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 112,
    "session": 1,
    "number": 27,
    "label": "112 1 27",
    "stem": "台塑股價月報酬率資料的偏態呈現為-0.45，表示",
    "options": [
      "出現厚尾現象",
      "報酬率的中位數小於平均數",
      "容易出現極端的負報酬",
      "容易出現極端的正報酬"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "負偏態-0.45表示報酬分布左偏，容易出現極端負報酬。",
      "options": {
        "A": "錯誤：厚尾與偏態不同。",
        "B": "錯誤：中位數大於平均數。",
        "C": "負偏態易出現極端負報酬。",
        "D": "錯誤：正偏態才易出現極端正報酬。"
      }
    },
    "href": "#/past-exams?question=112Q1-investment-27",
    "concepts": [
      {
        "conceptId": "stat-02-03",
        "role": "core"
      }
    ]
  },
  "112Q2-investment-12": {
    "id": "112Q2-investment-12",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 112,
    "session": 2,
    "number": 12,
    "label": "112 2 12",
    "stem": "市場投資組合期望報酬率為 12%，報酬率標準差為 20%，無風險利率為 2%。若某共同基金的報酬率標準差為 30%，β 值為 1.2，又該共同基金位於資本市場線(Capital Market Line)，則該共同基金的崔納指標(Treynor Index)為多少﹖",
    "options": [
      "5%",
      "8.33%",
      "10%",
      "12.5%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "基金在CML上，期望報酬17%，崔納指標=(17%-2%)/1.2=12.5%。",
      "options": {
        "A": "錯誤：5%非崔納指標。",
        "B": "錯誤：8.33%非崔納指標。",
        "C": "錯誤：10%是市場風險溢酬，非指標。",
        "D": "正確：(17%-2%)/1.2=12.5%。"
      }
    },
    "href": "#/past-exams?question=112Q2-investment-12",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "112Q2-investment-13": {
    "id": "112Q2-investment-13",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 112,
    "session": 2,
    "number": 13,
    "label": "112 2 13",
    "stem": "延續上題，該共同基金的詹森指標(Jensen Index)為多少﹖",
    "options": [
      "0%",
      "1%",
      "2%",
      "3%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "詹森指標=17%-[2%+1.2×(12%-2%)]=3%。",
      "options": {
        "A": "錯誤：0%忽略超額報酬。",
        "B": "錯誤：1%非計算結果。",
        "C": "錯誤：2%非計算結果。",
        "D": "正確：17%-14%=3%。"
      }
    },
    "href": "#/past-exams?question=112Q2-investment-13",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "112Q3-accounting-35": {
    "id": "112Q3-accounting-35",
    "type": "choice",
    "kind": "",
    "subject": "accounting",
    "year": 112,
    "session": 3,
    "number": 35,
    "label": "112 3 35",
    "stem": "在正常情況下，未來盈餘成長率與當期的本益比應呈現：",
    "options": [
      "正相關",
      "完全正相關（相關係數為 1）",
      "負相關",
      "完全負相關（相關係數為-1）"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "成長率越高，本益比越高，呈正相關但非完全。",
      "options": {
        "A": "正相關。符合題意。",
        "B": "錯誤：非完全正相關。",
        "C": "錯誤：非負相關。",
        "D": "錯誤：非完全負相關。"
      }
    },
    "href": "#/past-exams?question=112Q3-accounting-35",
    "concepts": [
      {
        "conceptId": "stat-03-03",
        "role": "supporting"
      }
    ]
  },
  "112Q3-investment-35": {
    "id": "112Q3-investment-35",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 112,
    "session": 3,
    "number": 35,
    "label": "112 3 35",
    "stem": "假設在某個五年的投資期間中，無風險資產的平均報酬率為 5%。已知某投資美股的投資組合與美國股市過去五年的平均月報酬、標準差(σ)及貝它值(β)如下：投資組合美國股市平均報酬率 16% 14% 標準差 (σ) 20% 24% 貝它值 (β) 0.8 1.0 請問：上述投資組合的夏普衡量值(Sharpe measure)為多少？",
    "options": [
      "13.75",
      "0.80",
      "0.55",
      "20"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "夏普衡量=(16%-5%)/20%=0.55。",
      "options": {
        "A": "錯誤：13.75為未除標準差。",
        "B": "錯誤：0.80為β，非夏普衡量。",
        "C": "11%/20%=0.55。",
        "D": "錯誤：20為標準差百分比，非夏普衡量。"
      }
    },
    "href": "#/past-exams?question=112Q3-investment-35",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "112Q3-macro-10": {
    "id": "112Q3-macro-10",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 112,
    "session": 3,
    "number": 10,
    "label": "112 3 10",
    "stem": "實質經濟成長率如果是每年 6%，需要幾年，平均國民所得可以倍增，下列何者年數最接近？",
    "options": [
      "15",
      "12",
      "8",
      "20"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "考點為倍增年數；72除以6%約12年，故B最接近。",
      "options": {
        "A": "錯誤：15年對應約4.8%成長。",
        "B": "正確：72/6=12，所得約倍增。",
        "C": "錯誤：8年對應約9%成長。",
        "D": "錯誤：20年對應約3.6%成長。"
      }
    },
    "href": "#/past-exams?question=112Q3-macro-10",
    "concepts": [
      {
        "conceptId": "stat-03-03",
        "role": "core"
      }
    ]
  },
  "112Q3-macro-26": {
    "id": "112Q3-macro-26",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 112,
    "session": 3,
    "number": 26,
    "label": "112 3 26",
    "stem": "在「實質景氣循環理論」 （RBC）中，經濟學者比較模型中的相關係數，與實際數據比較，主要是要觀察下列何者？",
    "options": [
      "景氣循環中，變項引導產出的相關情況",
      "不同變項中，其間順循環（procyclicality）的強度",
      "景氣循環中，不同變項間的隨機變化模式",
      "景氣循環中，不同變項之間的同方向變化的模式強度"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "考點為RBC模型驗證；比較相關係數主要觀察變項同方向變動模式強度，故D正確。",
      "options": {
        "A": "錯誤：不是單看變項引導產出。",
        "B": "錯誤：不是只看順循環強度。",
        "C": "錯誤：不是隨機變化模式。",
        "D": "正確：觀察同方向變動模式強度。"
      }
    },
    "href": "#/past-exams?question=112Q3-macro-26",
    "concepts": [
      {
        "conceptId": "stat-05-02",
        "role": "core"
      }
    ]
  },
  "113Q1-macro-06": {
    "id": "113Q1-macro-06",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 113,
    "session": 1,
    "number": 6,
    "label": "113 1 6",
    "stem": "帕氏物價指數(Paasche Price Index)是以哪一期之數量作為權數所加權計算的物價指數？",
    "options": [
      "終期",
      "基期",
      "當期",
      "平均期"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "帕氏物價指數以當期數量為權數，反映當期消費結構下的物價變動。",
      "options": {
        "A": "錯誤：終期數量不是帕氏指數的標準權數。",
        "B": "錯誤：基期數量是拉氏指數的權數。",
        "C": "帕氏指數使用當期數量加權計算。",
        "D": "錯誤：平均期數量不是帕氏指數的標準權數。"
      }
    },
    "href": "#/past-exams?question=113Q1-macro-06",
    "concepts": [
      {
        "conceptId": "stat-03-01",
        "role": "core"
      }
    ]
  },
  "113Q1-macro-22": {
    "id": "113Q1-macro-22",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 113,
    "session": 1,
    "number": 22,
    "label": "113 1 22",
    "stem": "台灣主計總處公布的經濟成長率資料，下列描述何者有誤?",
    "options": [
      "yoy 的季成長率為原實質 GDP 對上年同季之成長率",
      "saqr 為經季節調整後實質 GDP 對上季增率未予標準化為年率",
      "saar 為經季節調整後實質 GDP 對上季增率折成年化",
      "季調數列或非季調數列計算之年經濟成長率不同"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "D將季調與非季調年成長率說成不同，是題目所找的錯誤；年增率以同季比較，季節調整不應改變年度成長結果。",
      "options": {
        "A": "非答案：yoy季成長率定義正確。",
        "B": "非答案：saqr為季增率未年化。",
        "C": "非答案：saar為季增率年化。",
        "D": "正解（錯誤敘述）：題目所找的錯誤；年成長率不因季調與否而不同。"
      }
    },
    "href": "#/past-exams?question=113Q1-macro-22",
    "concepts": [
      {
        "conceptId": "stat-03-03",
        "role": "core"
      }
    ]
  },
  "113Q2-investment-05": {
    "id": "113Q2-investment-05",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 113,
    "session": 2,
    "number": 5,
    "label": "113 2 5",
    "stem": "下列敘述何者正確？甲.投資組合之預期報酬率可由個別股票預期報酬率之加權平均求算而得；乙.投資組合之貝它係數可由個別股票貝它係數之加權平均求算而得；丙.投資組合之報酬率標準差可由個別股票報酬率標準差之加權平均求算而得",
    "options": [
      "僅甲、乙對",
      "僅乙、丙對",
      "僅甲、丙對",
      "甲、乙、丙均對"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "組合預期報酬與 Beta 可加權平均，但標準差需考慮共變異數。",
      "options": {
        "A": "正確：預期報酬與 Beta 均為線性加權。",
        "B": "乙丙對不成立，標準差不能直接加權平均。",
        "C": "甲丙對不成立，標準差不能直接加權平均。",
        "D": "甲乙丙均對不成立，因為丙的說法錯誤。"
      }
    },
    "href": "#/past-exams?question=113Q2-investment-05",
    "concepts": [
      {
        "conceptId": "stat-02-01",
        "role": "core"
      },
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      }
    ]
  },
  "114Q1-investment-05": {
    "id": "114Q1-investment-05",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 114,
    "session": 1,
    "number": 5,
    "label": "114 1 5",
    "stem": "依據下列經濟情境分析資訊，試回答以下三題：報酬率情境機率股票債券蕭條 0.2 -50% +10% 正常 0.5 +12% +2% 繁榮 0.3 +80% -10% 試計算股票和債券間報酬率共變異數(Covariance)：",
    "options": [
      "-12.76%",
      "-9.95%",
      "-3.28%",
      "0.00%"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "股票期望報酬 20%、債券 0%，加權共變異數為 -3.28%，故選C。",
      "options": {
        "A": "符號或機率加權錯誤，得 -12.76%。",
        "B": "中間項或期望值錯誤，得 -9.95%。",
        "C": "0.2(-0.7)(0.1)+0.5(-0.08)(0.02)+0.3(0.6)(-0.1)=-3.28%。",
        "D": "忽略兩資產波動關聯，得 0。"
      }
    },
    "href": "#/past-exams?question=114Q1-investment-05",
    "concepts": [
      {
        "conceptId": "stat-04-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-05-01",
        "role": "core"
      }
    ]
  },
  "114Q1-investment-09": {
    "id": "114Q1-investment-09",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 114,
    "session": 1,
    "number": 9,
    "label": "114 1 9",
    "stem": "利用過去報酬計算出國內共同基金 E 的 β 值為 1 和報酬率標準差為 25%，崔納指標(Treynor’s Index)等於 4%，簡生阿爾發(Jensen's Alpha)為 1%。試計算共同基金 E 的夏普指標(Sharpe’s Index)為多少？",
    "options": [
      "1%",
      "4%",
      "10%",
      "16%"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "Treynor 4% 且 β=1，故風險溢酬 4%；Sharpe=4%/25%=16%，故選D。",
      "options": {
        "A": "把 Jensen α 1% 當 Sharpe，錯誤。",
        "B": "把 Treynor 4% 當 Sharpe，錯誤。",
        "C": "分子分母或單位誤算，得 10%。",
        "D": "(Rp-Rf)/σ =4%/25%=16%。"
      }
    },
    "href": "#/past-exams?question=114Q1-investment-09",
    "concepts": [
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "114Q1-investment-15": {
    "id": "114Q1-investment-15",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 114,
    "session": 1,
    "number": 15,
    "label": "114 1 15",
    "stem": "某公司於年初發行一檔五年期債券，到期時一次還本付息。該債券到期金額計算公式：到期金額 = 債券面額 × [1 + 95% × Max( S&P500 指數成長率 – 10%，0)]。試問該公司融資方式為發行零息債券，並同時：",
    "options": [
      "買進股價指數買權",
      "買進股價指數賣權",
      "賣出股價指數買權",
      "賣出股價指數賣權"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "到期金額含指數上漲超過 10% 的 95% 參與，結構上對應賣出指數買權，故選C。",
      "options": {
        "A": "買進買權方向相反，非本結構。",
        "B": "買進賣權提供下跌保護，非此 payoff。",
        "C": "上漲參與來自賣出指數買權的履約義務。",
        "D": "賣出賣權方向不符，非此 payoff。"
      }
    },
    "href": "#/past-exams?question=114Q1-investment-15",
    "concepts": [
      {
        "conceptId": "stat-03-03",
        "role": "supporting"
      }
    ]
  },
  "114Q1-macro-20": {
    "id": "114Q1-macro-20",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 114,
    "session": 1,
    "number": 20,
    "label": "114 1 20",
    "stem": "若實質國民生產毛額為 240 億，而名目國民生產毛額為 300 億，則價格平減指數為：",
    "options": [
      "100",
      "125",
      "150",
      "320"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "GDP平減指數=名目GDP/實質GDP×100=300/240×100=125。",
      "options": {
        "A": "100非計算結果。",
        "B": "300/240×100=125。",
        "C": "150計算錯誤。",
        "D": "320計算錯誤。"
      }
    },
    "href": "#/past-exams?question=114Q1-macro-20",
    "concepts": [
      {
        "conceptId": "stat-03-02",
        "role": "core"
      }
    ]
  },
  "114Q2-investment-12": {
    "id": "114Q2-investment-12",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 114,
    "session": 2,
    "number": 12,
    "label": "114 2 12",
    "stem": "假設甲公司股票報酬之標準差為 16.4%，而市場報酬之標準差為 12.7%，若甲公司股票與市場的共變異數是 0.0217，請問甲公司股票的β為何？",
    "options": [
      "1.05",
      "1.07",
      "1.35",
      "1.42"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "β = Cov/Var(market) = 0.0217 / 0.127^2 = 1.35。",
      "options": {
        "A": "計算或變異數使用錯誤。",
        "B": "接近但未正確除以市場變異數。",
        "C": "正確：0.0217/0.016129 ≈ 1.35。",
        "D": "非正解。高估 β。"
      }
    },
    "href": "#/past-exams?question=114Q2-investment-12",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-09-03",
        "role": "core"
      }
    ]
  },
  "114Q2-investment-22": {
    "id": "114Q2-investment-22",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 114,
    "session": 2,
    "number": 22,
    "label": "114 2 22",
    "stem": "已知一個最適風險性投資組合(optimal risky portfolio)的預期報酬率為 16%，標準差為 20%，無風險利率為 4%。請問最佳可行資本配置線之 Sharpe 比率 (The Sharpe Ratio of the best feasible CAL)為多少？",
    "options": [
      "0.36",
      "0.80",
      "0.60",
      "1.00"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "Sharpe = (16%-4%)/20% = 0.60。",
      "options": {
        "A": "分子或分母計算錯誤。",
        "B": "誤算為 0.80。",
        "C": "正確：12%/20%=0.60。",
        "D": "分子分母顛倒或誤算。"
      }
    },
    "href": "#/past-exams?question=114Q2-investment-22",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "115Q1-investment-01": {
    "id": "115Q1-investment-01",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 115,
    "session": 1,
    "number": 1,
    "label": "115 1 1",
    "stem": "由甲、乙兩股票構成投資組合，甲權重 30%，乙權重70%；已知甲、乙報酬變異數分別為 0.16 與 0.25，共變數為0.06，則該投資組合報酬變異數為何？",
    "options": [
      "0.1421",
      "0.1521",
      "0.1621",
      "0.1721"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "考點為投資組合變異數公式；代入權重、個股變異數與共變數，得 0.3²×0.16+0.7²×0.25+2×0.3×0.7×0.06=0.1621。",
      "options": {
        "A": "少算共變數項或權重平方錯誤，0.1421 低於正確變異數。",
        "B": "中間值，未完整納入權重與共變數交互作用。",
        "C": "正確代入公式，計算結果為 0.1621。",
        "D": "高估共變數或權重平方項，結果偏高。"
      }
    },
    "href": "#/past-exams?question=115Q1-investment-01",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "core"
      },
      {
        "conceptId": "stat-05-03",
        "role": "supporting"
      }
    ]
  },
  "115Q1-investment-12": {
    "id": "115Q1-investment-12",
    "type": "choice",
    "kind": "",
    "subject": "investment",
    "year": 115,
    "session": 1,
    "number": 12,
    "label": "115 1 12",
    "stem": "某最適風險投資組合的預期報酬率為 18%，標準差為25%，無風險利率為 3%，則最佳可行資本配置線之Sharpe 比率為何？",
    "options": [
      "0.40",
      "0.50",
      "0.60",
      "0.75"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "Sharpe 比率=(18%-3%)/25%=0.60，以總風險衡量超額報酬。",
      "options": {
        "A": "分子或分母計算錯誤，結果偏低。",
        "B": "中間值，未正確除以標準差。",
        "C": "超額報酬 15% 除以標準差 25% 為 0.60。",
        "D": "高估超額報酬或低估風險，結果偏高。"
      }
    },
    "href": "#/past-exams?question=115Q1-investment-12",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "115Q1-investment-written-1": {
    "id": "115Q1-investment-written-1",
    "type": "written",
    "kind": "計算題",
    "subject": "investment",
    "year": 115,
    "session": 1,
    "number": 1,
    "label": "115 1 1",
    "stem": "請根據下列假設回答下列問題 (需有計算過程與分析說明)：經濟狀態 狀態發生機率 該狀態下的股票 T 報酬率 該狀態下的股票 M 報酬率 衰退 0.15 4% -19% 正常 0.70 19% 10% 繁榮 0.15 6% 41% 已知市場風險溢酬(Market Risk Premium)為 6%，無風險利率 (Risk-free Rate)為 4%。請問：(1) 何家公司股票具有較高的系統性風險(Systematic risk)？(5 分) (2) 何家公司具有較高的非系統性風險(Unsystematic risk)？(5 分)",
    "options": [],
    "answer": [
      "E(T)=0.15×4%+0.70×19%+0.15×6%=14.8%；E(M)=0.15×(-19%)+0.70×10%+0.15×41%=10.3%。",
      "共變異數：\\(\\operatorname{Cov}(T,M)=0.15(4-14.8)(-19-10.3)+0.70(19-14.8)(10-10.3)+0.15(6-14.8)(41-10.3)\\) \\(=0.15(316.44)+0.70(-1.26)+0.15(-270.16)=47.466-0.882-40.524=6.06\\)（\\(\\%^2\\)）。",
      "市場變異數：\\(\\operatorname{Var}(M)=0.15(-29.3)^2+0.70(-0.3)^2+0.15(30.7)^2=128.774+0.063+141.374=270.21\\)（\\(\\%^2\\)）。因此 \\(\\beta_T=6.06/270.21\\approx0.0224\\)，\\(\\beta_M=1\\)；M 的系統性風險較高。",
      "T 的總變異數：\\(\\operatorname{Var}(T)=0.15(-10.8)^2+0.70(4.2)^2+0.15(-8.8)^2=17.496+12.348+11.616=41.46\\)。殘差變異數 \\(=41.46-0.0224^2\\times270.21\\approx41.46-0.136=41.32\\)，殘差標準差 \\(\\approx6.43\\%\\)。M 為市場組合，殘差風險為 0。因此 T 的非系統性風險較高。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=115Q1-investment-written-1",
    "concepts": [
      {
        "conceptId": "stat-04-03",
        "role": "core"
      },
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      }
    ]
  },
  "115Q1-macro-28": {
    "id": "115Q1-macro-28",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 115,
    "session": 1,
    "number": 28,
    "label": "115 1 28",
    "stem": "實質經濟成長率如果是每年 6%，需要幾年，平均國民所得可以倍增，下列何者年數最接近？",
    "options": [
      "15",
      "12",
      "8",
      "20"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "依倍增法則，年成長6%時倍增年數約70/6≈11.7，最接近12。",
      "options": {
        "A": "15年低估成長效果。",
        "B": "12年最接近倍增年數。",
        "C": "非正解。8年過短。",
        "D": "非正解。20年過長。"
      }
    },
    "href": "#/past-exams?question=115Q1-macro-28",
    "concepts": [
      {
        "conceptId": "stat-03-03",
        "role": "core"
      }
    ]
  },
  "115Q2-macro-34": {
    "id": "115Q2-macro-34",
    "type": "choice",
    "kind": "",
    "subject": "macro",
    "year": 115,
    "session": 2,
    "number": 34,
    "label": "115 2 34",
    "stem": "有關帕氏物價指數(Paasche price index)的形容何者有誤？",
    "options": [
      "是以當期之數量作為權數所加權計算的物價指數",
      "此種物價指數無法考慮最新產品的影響",
      "如果過去沒有此項產品，則容易高估物價變動",
      "無法有效考慮產品的改良"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "帕氏指數以當期數量為權數，可反映新產品，因此 B 的敘述有誤。",
      "options": {
        "A": "以當期數量為權數，正確。",
        "B": "題目要找的錯誤；帕氏指數可考慮最新產品。",
        "C": "過去無此產品易高估物價，正確。",
        "D": "無法有效考慮產品改良，正確。"
      }
    },
    "href": "#/past-exams?question=115Q2-macro-34",
    "concepts": [
      {
        "conceptId": "stat-03-01",
        "role": "core"
      }
    ]
  },
  "115Q2-macro-written-1": {
    "id": "115Q2-macro-written-1",
    "type": "written",
    "kind": "計算題",
    "subject": "macro",
    "year": 115,
    "session": 2,
    "number": 1,
    "label": "115 2 1",
    "stem": "為何國內生產毛額平減指數又稱為隱性物價指數(implicit price index)？（5 分）其計算過程如 何？ （5 分）",
    "options": [],
    "answer": [
      "GDP平減指數=名目GDP/實質GDP×100。因為它不是直接調查固定商品籃，而是由名目與實質GDP相除隱含推得，故稱隱性物價指數。",
      "計算：先以當期價格計算名目GDP，再以基期價格計算實質GDP，相除乘100。它涵蓋國內生產的全部最終財貨與勞務，不包括進口品；與CPI固定籃子不同，權重會隨生產結構改變。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=115Q2-macro-written-1",
    "concepts": [
      {
        "conceptId": "stat-03-02",
        "role": "core"
      }
    ]
  },
  "futures-105Q2-futures-derivatives-31": {
    "id": "futures-105Q2-futures-derivatives-31",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 105,
    "session": 2,
    "number": 31,
    "label": "105 2 31",
    "stem": "假設某投資組合資產之現貨價格與其相對應的期貨價格間的相關係數為 0.75，而期貨價格標準差為 0.36，現貨價格標準差為 0.49，請問該投資組合最小風險避險比率最接近下列何項？",
    "options": [
      "1.815",
      "1.021",
      "0.875",
      "0.551"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「使用期貨的避險策略」。掌握多頭／空頭避險、最小變異避險比率、基差風險、交叉避險與避險調整。 官方答案為 B。",
      "options": {
        "A": "不正確。A「1.815」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「使用期貨的避險策略」，正確結論應以「1.021」為準。",
        "B": "正確。B「1.021」符合「使用期貨的避險策略」的判斷；避險比率要考慮相關係數、波動率與契約乘數。 官方答案包含 B。",
        "C": "不正確。C「0.875」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「使用期貨的避險策略」，正確結論應以「1.021」為準。",
        "D": "不正確。D「0.551」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「使用期貨的避險策略」，正確結論應以「1.021」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q2-futures-derivatives-31",
    "concepts": [
      {
        "conceptId": "stat-09-04",
        "role": "core"
      }
    ]
  },
  "futures-105Q2-futures-derivatives-32": {
    "id": "futures-105Q2-futures-derivatives-32",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 105,
    "session": 2,
    "number": 32,
    "label": "105 2 32",
    "stem": "假設某退休基金持有價值 US$5,000 萬之美國股票投資組合，基金經理人欲利用 S&P 500 指數期貨進行避險，並就該投資組合報酬與 S&P 500 指數期貨報酬進行簡單線性迴歸分析，得到迴歸係數估計貝它（β）值為 1.15，假設目前 S&P 500 指數期貨報價為 2051.12（每點 US$250），請問該基金經理人以最小風險法計算之期貨最適避險口數為何？",
    "options": [
      "賣出 85 口",
      "買進 98 口",
      "賣出 112 口",
      "買進 113 口"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「使用期貨的避險策略」。掌握多頭／空頭避險、最小變異避險比率、基差風險、交叉避險與避險調整。 官方答案為 C。",
      "options": {
        "A": "不正確。A「賣出 85 口」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「使用期貨的避險策略」，正確結論應以「賣出 112 口」為準。",
        "B": "不正確。B「買進 98 口」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「使用期貨的避險策略」，正確結論應以「賣出 112 口」為準。",
        "C": "正確。C「賣出 112 口」符合「使用期貨的避險策略」的判斷；避險比率要考慮相關係數、波動率與契約乘數。 官方答案包含 C。",
        "D": "不正確。D「買進 113 口」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「使用期貨的避險策略」，正確結論應以「賣出 112 口」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q2-futures-derivatives-32",
    "concepts": [
      {
        "conceptId": "stat-09-01",
        "role": "core"
      },
      {
        "conceptId": "stat-09-03",
        "role": "supporting"
      }
    ]
  },
  "futures-105Q2-futures-risk-17": {
    "id": "futures-105Q2-futures-risk-17",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 2,
    "number": 17,
    "label": "105 2 17",
    "stem": "衡量某風險衡量模式（例如：VaR）過去衡量績效好壞的測試是：",
    "options": [
      "Stress test",
      "Back test",
      "Dry test",
      "t test"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 B。",
      "options": {
        "A": "不正確。A「Stress test」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「Back test」為準。",
        "B": "正確。B「Back test」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 B。",
        "C": "不正確。C「Dry test」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「Back test」為準。",
        "D": "不正確。D「t test」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「Back test」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q2-futures-risk-17",
    "concepts": [
      {
        "conceptId": "stat-07-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-105Q2-futures-risk-33": {
    "id": "futures-105Q2-futures-risk-33",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 2,
    "number": 33,
    "label": "105 2 33",
    "stem": "對於估計損失頻率（loss frequency）而言，常使用的分配是：",
    "options": [
      "Poisson distribution",
      "Normal distribution",
      "t distribution",
      "F distribution"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 A。",
      "options": {
        "A": "正確。A「Poisson distribution」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 A。",
        "B": "不正確。B「Normal distribution」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Poisson distribution」為準。",
        "C": "不正確。C「t distribution」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Poisson distribution」為準。",
        "D": "不正確。D「F distribution」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Poisson distribution」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q2-futures-risk-33",
    "concepts": [
      {
        "conceptId": "stat-06-01",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-derivatives-19": {
    "id": "futures-105Q3-futures-derivatives-19",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 105,
    "session": 3,
    "number": 19,
    "label": "105 3 19",
    "stem": "就選擇權的評價而言，當股價遵循一個幾何布朗運動時，也就表示股價服從下列哪種機率分配?",
    "options": [
      "Binomial",
      "Latin hypercube",
      "Lognormal",
      "Normal"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「選擇權二元樹評價法」。以風險中立機率評價單期與多期二元樹，並處理美式選擇權提前履約。 官方答案為 C。",
      "options": {
        "A": "不正確。A「Binomial」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「選擇權二元樹評價法」，正確結論應以「Lognormal」為準。",
        "B": "不正確。B「Latin hypercube」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「選擇權二元樹評價法」，正確結論應以「Lognormal」為準。",
        "C": "正確。C「Lognormal」符合「選擇權二元樹評價法」的判斷；二元樹用風險中立機率折現。 官方答案包含 C。",
        "D": "不正確。D「Normal」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「選擇權二元樹評價法」，正確結論應以「Lognormal」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-derivatives-19",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-derivatives-23": {
    "id": "futures-105Q3-futures-derivatives-23",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 105,
    "session": 3,
    "number": 23,
    "label": "105 3 23",
    "stem": "如果兩檔股票S1與S2的價格都服從對數常態分配，則下列何項敘述為真?",
    "options": [
      "ln(S1+S2)為常態分配",
      "S1 × S2 為對數常態分配",
      "S1 × S2 為常態分配",
      "S1+S2 為常態分配"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「權益及其衍生性商品」。整理股價指數期貨、個股期貨、股票選擇權、權證與 ETF 等權益衍生性商品。 官方答案為 B。",
      "options": {
        "A": "不正確。A「ln(S1+S2)為常態分配」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益及其衍生性商品」，正確結論應以「S1 × S2 為對數常態分配」為準。",
        "B": "正確。B「S1 × S2 為對數常態分配」符合「權益及其衍生性商品」的判斷；權益商品先看標的、乘數與結算方式。 官方答案包含 B。",
        "C": "不正確。C「S1 × S2 為常態分配」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益及其衍生性商品」，正確結論應以「S1 × S2 為對數常態分配」為準。",
        "D": "不正確。D「S1+S2 為常態分配」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益及其衍生性商品」，正確結論應以「S1 × S2 為對數常態分配」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-derivatives-23",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-risk-08": {
    "id": "futures-105Q3-futures-risk-08",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 3,
    "number": 8,
    "label": "105 3 8",
    "stem": "J.P. Morgan 的RiskMetrics 資料庫使用exponentially weighted moving average (EWMA)模型並帶入衰退因子λ=0.96，若一金融機構使用λ=0.94 帶入相同模型，請解釋該公司調整λ值的原因。",
    "options": [
      "該公司認為模型變異數的估計較不易受到最近期資訊的影響",
      "該公司認為模型變異數的估計較易受到最近期資訊的影響",
      "該公司認為模型變異數的估計較不易受到長期變異數的影響",
      "該公司認為模型變異數的估計較易受到長期變異數的影響"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 B。",
      "options": {
        "A": "不正確。A「該公司認為模型變異數的估計較不易受到最近期資訊的影響」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「該公司認為模型變異數的估計較易受到最近期資訊的影響」為準。",
        "B": "正確。B「該公司認為模型變異數的估計較易受到最近期資訊的影響」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 B。",
        "C": "不正確。C「該公司認為模型變異數的估計較不易受到長期變異數的影響」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「該公司認為模型變異數的估計較易受到最近期資訊的影響」為準。",
        "D": "不正確。D「該公司認為模型變異數的估計較易受到長期變異數的影響」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「該公司認為模型變異數的估計較易受到最近期資訊的影響」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-risk-08",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-risk-11": {
    "id": "futures-105Q3-futures-risk-11",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 3,
    "number": 11,
    "label": "105 3 11",
    "stem": "兩資產之風險值各為 VaR1 及 VaR2，則包括這兩資產的投資組合之風險值最可能為下列何者？",
    "options": [
      "≦VaR1+VaR2",
      ">VaR1+VaR2",
      "=VaR1+VaR2",
      "無法判斷"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「≦VaR1+VaR2」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「>VaR1+VaR2」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「≦VaR1+VaR2」為準。",
        "C": "不正確。C「=VaR1+VaR2」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「≦VaR1+VaR2」為準。",
        "D": "不正確。D「無法判斷」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「≦VaR1+VaR2」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-risk-11",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "core"
      },
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      }
    ]
  },
  "futures-105Q3-futures-risk-15": {
    "id": "futures-105Q3-futures-risk-15",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 3,
    "number": 15,
    "label": "105 3 15",
    "stem": "某一證券商同時賣出 2 個到期日、到期時報酬及價內機率相同的歐式二元選擇權(binary options)，到期時假設付出 100 元的機率為 0.02，而付出 0 元的機率為 0.98，且兩者間償付是相互獨立，則此證券商發行 2 個二元選擇權的 95%風險值為何?",
    "options": [
      "0",
      "95",
      "100",
      "200"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「0」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「95」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「0」為準。",
        "C": "不正確。C「100」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「0」為準。",
        "D": "不正確。D「200」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「0」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-risk-15",
    "concepts": [
      {
        "conceptId": "stat-04-01",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-risk-21": {
    "id": "futures-105Q3-futures-risk-21",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 3,
    "number": 21,
    "label": "105 3 21",
    "stem": "何種方法可以將小樣本的歷史資料擴充為較大樣本的資料，以估算資產的風險值",
    "options": [
      "情境分析",
      "拔靴複製法",
      "回溯測試",
      "Copula"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 B。",
      "options": {
        "A": "不正確。A「情境分析」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「拔靴複製法」為準。",
        "B": "正確。B「拔靴複製法」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 B。",
        "C": "不正確。C「回溯測試」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「拔靴複製法」為準。",
        "D": "不正確。D「Copula」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「拔靴複製法」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-risk-21",
    "concepts": [
      {
        "conceptId": "stat-07-04",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-risk-22": {
    "id": "futures-105Q3-futures-risk-22",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 3,
    "number": 22,
    "label": "105 3 22",
    "stem": "下列關於壓力測試的敘述何者為真?",
    "options": [
      "在瞭解風險值模型於極端市況下的可信度",
      "其中的情境分析可以評估投資部位在各種預設下的風險值",
      "情境的設定需要主觀的判斷",
      "以上皆是"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「壓力測試意義、方法及功能」。掌握壓力測試的目的、歷史情境、假設情境、敏感度分析與反向壓力測試。 官方答案為 D。",
      "options": {
        "A": "不正確。A「在瞭解風險值模型於極端市況下的可信度」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「壓力測試意義、方法及功能」，正確結論應以「以上皆是」為準。",
        "B": "不正確。B「其中的情境分析可以評估投資部位在各種預設下的風險值」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「壓力測試意義、方法及功能」，正確結論應以「以上皆是」為準。",
        "C": "不正確。C「情境的設定需要主觀的判斷」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「壓力測試意義、方法及功能」，正確結論應以「以上皆是」為準。",
        "D": "正確。D「以上皆是」符合「壓力測試意義、方法及功能」的判斷；壓力測試補足 VaR 的尾部盲點。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-risk-22",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-105Q3-futures-risk-27": {
    "id": "futures-105Q3-futures-risk-27",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 3,
    "number": 27,
    "label": "105 3 27",
    "stem": "某公司債的累積違約機率如下：第一年 13.85%，第二年 24.2%，則該公司債在第一年未違約的情況下會於第二年違約的條件機率為：",
    "options": [
      "12.01%",
      "10.35%",
      "14.05%",
      "38.05%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 A。",
      "options": {
        "A": "正確。A「12.01%」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 A。",
        "B": "不正確。B「10.35%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「12.01%」為準。",
        "C": "不正確。C「14.05%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「12.01%」為準。",
        "D": "不正確。D「38.05%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「12.01%」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q3-futures-risk-27",
    "concepts": [
      {
        "conceptId": "stat-04-02",
        "role": "core"
      }
    ]
  },
  "futures-105Q4-futures-risk-20": {
    "id": "futures-105Q4-futures-risk-20",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 4,
    "number": 20,
    "label": "105 4 20",
    "stem": "資產價格的變化若由原先假設的常態分配改為厚尾的 t 分配，則其風險值將會如何變化？",
    "options": [
      "下降",
      "上升",
      "不變",
      "資訊不足無法判斷"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 B。",
      "options": {
        "A": "不正確。A「下降」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「上升」為準。",
        "B": "正確。B「上升」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 B。",
        "C": "不正確。C「不變」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「上升」為準。",
        "D": "不正確。D「資訊不足無法判斷」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「上升」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q4-futures-risk-20",
    "concepts": [
      {
        "conceptId": "stat-07-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-105Q4-futures-risk-29": {
    "id": "futures-105Q4-futures-risk-29",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 4,
    "number": 29,
    "label": "105 4 29",
    "stem": "以下何者是應用風險值評估風險的最主要缺點：",
    "options": [
      "未考慮機率分配",
      "未考慮市場風險",
      "未能考慮投資組合風險",
      "未能掌握重大損失下的嚴重程度"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 D。",
      "options": {
        "A": "不正確。A「未考慮機率分配」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「未能掌握重大損失下的嚴重程度」為準。",
        "B": "不正確。B「未考慮市場風險」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「未能掌握重大損失下的嚴重程度」為準。",
        "C": "不正確。C「未能考慮投資組合風險」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「未能掌握重大損失下的嚴重程度」為準。",
        "D": "正確。D「未能掌握重大損失下的嚴重程度」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-105Q4-futures-risk-29",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "futures-105Q4-futures-risk-31": {
    "id": "futures-105Q4-futures-risk-31",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 4,
    "number": 31,
    "label": "105 4 31",
    "stem": "下列哪一種估計風險指標的方法得不假設資產價值的機率分配？ I.蒙地卡羅模擬法；II.直方圖觀察法；III.隨機歷史模擬法；IV.拔靴法",
    "options": [
      "僅 I、II",
      "僅 I、II、III",
      "僅 II、III、IV",
      "僅 I、II、IV"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 C。",
      "options": {
        "A": "不正確。A「僅 I、II」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「僅 II、III、IV」為準。",
        "B": "不正確。B「僅 I、II、III」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「僅 II、III、IV」為準。",
        "C": "正確。C「僅 II、III、IV」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 C。",
        "D": "不正確。D「僅 I、II、IV」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「僅 II、III、IV」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q4-futures-risk-31",
    "concepts": [
      {
        "conceptId": "stat-01-03",
        "role": "core"
      }
    ]
  },
  "futures-105Q4-futures-risk-34": {
    "id": "futures-105Q4-futures-risk-34",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 105,
    "session": 4,
    "number": 34,
    "label": "105 4 34",
    "stem": "某公司債的累積違約機率如下：第一年 23.65%，第二年 37.2%，第三年 48.02%，第四年 55.56%， 則該公司債在前兩年未違約而於第三年違約的條件機率為：",
    "options": [
      "17.23%",
      "29.09%",
      "10.82%",
      "20.82%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 A。",
      "options": {
        "A": "正確。A「17.23%」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 A。",
        "B": "不正確。B「29.09%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「17.23%」為準。",
        "C": "不正確。C「10.82%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「17.23%」為準。",
        "D": "不正確。D「20.82%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「17.23%」為準。"
      }
    },
    "href": "#/past-exams?question=futures-105Q4-futures-risk-34",
    "concepts": [
      {
        "conceptId": "stat-04-02",
        "role": "core"
      }
    ]
  },
  "futures-106Q1-futures-derivatives-25": {
    "id": "futures-106Q1-futures-derivatives-25",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 106,
    "session": 1,
    "number": 25,
    "label": "106 1 25",
    "stem": "有關 Black-Scholes 模型評價股票選擇權價值，下列何者為非？",
    "options": [
      "股票價格是對數常態分配",
      "股票價格波動式固定",
      "股票價格變動呈現常態分配",
      "無風險利率是一個隨機變數"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「Black-Scholes 公式應用」。掌握 Black-Scholes 買權與賣權公式、d1/d2、假設、敏感度與應用限制。 官方答案為 D。",
      "options": {
        "A": "不正確。A「股票價格是對數常態分配」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「無風險利率是一個隨機變數」為準。",
        "B": "不正確。B「股票價格波動式固定」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「無風險利率是一個隨機變數」為準。",
        "C": "不正確。C「股票價格變動呈現常態分配」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「無風險利率是一個隨機變數」為準。",
        "D": "正確。D「無風險利率是一個隨機變數」符合「Black-Scholes 公式應用」的判斷；BS 買權與賣權公式可用 Put-call Parity 互相推導。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-106Q1-futures-derivatives-25",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-106Q1-futures-risk-19": {
    "id": "futures-106Q1-futures-risk-19",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 106,
    "session": 1,
    "number": 19,
    "label": "106 1 19",
    "stem": "VaR 的絕對值通常會比 Expected Shortfall 的絕對值來得：",
    "options": [
      "大",
      "小",
      "幾乎一樣",
      "不一定"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 B。",
      "options": {
        "A": "不正確。A「大」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「小」為準。",
        "B": "正確。B「小」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 B。",
        "C": "不正確。C「幾乎一樣」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「小」為準。",
        "D": "不正確。D「不一定」與官方答案 B 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「風險值」，正確結論應以「小」為準。"
      }
    },
    "href": "#/past-exams?question=futures-106Q1-futures-risk-19",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-106Q1-futures-risk-21": {
    "id": "futures-106Q1-futures-risk-21",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 106,
    "session": 1,
    "number": 21,
    "label": "106 1 21",
    "stem": "當可以用以分析的數據甚少時，以下何種方法是可以考慮應用的？",
    "options": [
      "OLS",
      "Bootstrap",
      "MLE",
      "GARCH"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 B。",
      "options": {
        "A": "不正確。A「OLS」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Bootstrap」為準。",
        "B": "正確。B「Bootstrap」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 B。",
        "C": "不正確。C「MLE」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Bootstrap」為準。",
        "D": "不正確。D「GARCH」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Bootstrap」為準。"
      }
    },
    "href": "#/past-exams?question=futures-106Q1-futures-risk-21",
    "concepts": [
      {
        "conceptId": "stat-07-06",
        "role": "core"
      }
    ]
  },
  "futures-106Q1-futures-risk-31": {
    "id": "futures-106Q1-futures-risk-31",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 106,
    "session": 1,
    "number": 31,
    "label": "106 1 31",
    "stem": "在評估作業風險的損失機率時，較常用的機率分配是：",
    "options": [
      "Normal Distribution",
      "t Distribution",
      "Poisson Distribution",
      "Log-Normal Distribution"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 C。",
      "options": {
        "A": "不正確。A「Normal Distribution」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Poisson Distribution」為準。",
        "B": "不正確。B「t Distribution」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Poisson Distribution」為準。",
        "C": "正確。C「Poisson Distribution」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 C。",
        "D": "不正確。D「Log-Normal Distribution」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「Poisson Distribution」為準。"
      }
    },
    "href": "#/past-exams?question=futures-106Q1-futures-risk-31",
    "concepts": [
      {
        "conceptId": "stat-06-01",
        "role": "core"
      }
    ]
  },
  "futures-106Q2-futures-risk-15": {
    "id": "futures-106Q2-futures-risk-15",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 106,
    "session": 2,
    "number": 15,
    "label": "106 2 15",
    "stem": "J. P. Morgan 的 RiskMetrics 資料庫使用 Exponentially Weighted Moving Average (EWMA)模型並代入衰退因子 λ = 0.94，若一金融機構使用 λ = 0.95 帶入相同模型，請解釋該公司調整 λ 值的原因。",
    "options": [
      "該公司認為模型變異數的估計較不易受到最近期資訊的影響",
      "該公司認為模型變異數的估計較易受到最近期資訊的影響",
      "該公司認為模型變異數的估計較不易受到長期變異數的影響",
      "該公司認為模型變異數的估計較易受到長期變異數的影響"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 A。",
      "options": {
        "A": "正確。A「該公司認為模型變異數的估計較不易受到最近期資訊的影響」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 A。",
        "B": "不正確。B「該公司認為模型變異數的估計較易受到最近期資訊的影響」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「該公司認為模型變異數的估計較不易受到最近期資訊的影響」為準。",
        "C": "不正確。C「該公司認為模型變異數的估計較不易受到長期變異數的影響」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「該公司認為模型變異數的估計較不易受到最近期資訊的影響」為準。",
        "D": "不正確。D「該公司認為模型變異數的估計較易受到長期變異數的影響」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「該公司認為模型變異數的估計較不易受到最近期資訊的影響」為準。"
      }
    },
    "href": "#/past-exams?question=futures-106Q2-futures-risk-15",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-106Q2-futures-risk-31": {
    "id": "futures-106Q2-futures-risk-31",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 106,
    "session": 2,
    "number": 31,
    "label": "106 2 31",
    "stem": "兩資產之風險值各為 VaR1 及 VaR2，則包括這兩資產的投資組合之風險值最可能為下列何者？",
    "options": [
      "≤ VaR1 + VaR2",
      "≥ VaR1 + VaR2",
      "= VaR1 + VaR2",
      "無法判斷"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「≤ VaR1 + VaR2」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「≥ VaR1 + VaR2」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「≤ VaR1 + VaR2」為準。",
        "C": "不正確。C「= VaR1 + VaR2」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「≤ VaR1 + VaR2」為準。",
        "D": "不正確。D「無法判斷」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「≤ VaR1 + VaR2」為準。"
      }
    },
    "href": "#/past-exams?question=futures-106Q2-futures-risk-31",
    "concepts": [
      {
        "conceptId": "stat-05-03",
        "role": "core"
      },
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      }
    ]
  },
  "futures-106Q2-futures-risk-35": {
    "id": "futures-106Q2-futures-risk-35",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 106,
    "session": 2,
    "number": 35,
    "label": "106 2 35",
    "stem": "資產價格的變化若由原先假設的常態分配改為厚尾的 t 分配，則風險值會如何變化？",
    "options": [
      "上升",
      "下降",
      "不變",
      "無法判斷"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「上升」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「下降」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「上升」為準。",
        "C": "不正確。C「不變」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「上升」為準。",
        "D": "不正確。D「無法判斷」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「上升」為準。"
      }
    },
    "href": "#/past-exams?question=futures-106Q2-futures-risk-35",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-107Q1-futures-risk-25": {
    "id": "futures-107Q1-futures-risk-25",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 107,
    "session": 1,
    "number": 25,
    "label": "107 1 25",
    "stem": "若將應呈現常態分配的資產價格變化，誤設為厚尾的 t 分配，則會使風險值估算產生何種影響？",
    "options": [
      "高估",
      "低估",
      "沒影響",
      "無法判斷"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「高估」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「低估」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「高估」為準。",
        "C": "不正確。C「沒影響」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「高估」為準。",
        "D": "不正確。D「無法判斷」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「高估」為準。"
      }
    },
    "href": "#/past-exams?question=futures-107Q1-futures-risk-25",
    "concepts": [
      {
        "conceptId": "stat-07-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-107Q3-futures-derivatives-27": {
    "id": "futures-107Q3-futures-derivatives-27",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 107,
    "session": 3,
    "number": 27,
    "label": "107 3 27",
    "stem": "Black-Scholes 選擇權評價公式是依賴下列哪五個參數?",
    "options": [
      "股價、執行價格、無風險利率、beta、剩下到期時間",
      "股價、報酬率變異數、無風險利率、beta、剩下到期時間",
      "股價、執行價格、價內機率、報酬率變異數、無風險利率",
      "股價、執行價格、無風險利率、報酬率變異數、剩下到期時間"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「Black-Scholes 公式應用」。掌握 Black-Scholes 買權與賣權公式、d1/d2、假設、敏感度與應用限制。 官方答案為 D。",
      "options": {
        "A": "不正確。A「股價、執行價格、無風險利率、beta、剩下到期時間」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「股價、執行價格、無風險利率、報酬率變異數、剩下到期時間」為準。",
        "B": "不正確。B「股價、報酬率變異數、無風險利率、beta、剩下到期時間」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「股價、執行價格、無風險利率、報酬率變異數、剩下到期時間」為準。",
        "C": "不正確。C「股價、執行價格、價內機率、報酬率變異數、無風險利率」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「股價、執行價格、無風險利率、報酬率變異數、剩下到期時間」為準。",
        "D": "正確。D「股價、執行價格、無風險利率、報酬率變異數、剩下到期時間」符合「Black-Scholes 公式應用」的判斷；BS 買權與賣權公式可用 Put-call Parity 互相推導。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-107Q3-futures-derivatives-27",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "core"
      },
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      }
    ]
  },
  "futures-107Q3-futures-risk-17": {
    "id": "futures-107Q3-futures-risk-17",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 107,
    "session": 3,
    "number": 17,
    "label": "107 3 17",
    "stem": "何種方法可以將小樣本的歷史資料擴充為較大樣本的資料，以估算資產的風險值？",
    "options": [
      "情境分析",
      "拔靴複製法",
      "回溯測試",
      "Copula"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 B。",
      "options": {
        "A": "不正確。A「情境分析」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「拔靴複製法」為準。",
        "B": "正確。B「拔靴複製法」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 B。",
        "C": "不正確。C「回溯測試」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「拔靴複製法」為準。",
        "D": "不正確。D「Copula」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「拔靴複製法」為準。"
      }
    },
    "href": "#/past-exams?question=futures-107Q3-futures-risk-17",
    "concepts": [
      {
        "conceptId": "stat-07-06",
        "role": "core"
      }
    ]
  },
  "futures-107Q3-futures-risk-21": {
    "id": "futures-107Q3-futures-risk-21",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 107,
    "session": 3,
    "number": 21,
    "label": "107 3 21",
    "stem": "在從事 VaR 的回溯測試時，為了計算合理的穿透次數，通常使用何種分配來計算？",
    "options": [
      "指數分配",
      "常態分配",
      "二項分配",
      "波松分配"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 C。",
      "options": {
        "A": "不正確。A「指數分配」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「二項分配」為準。",
        "B": "不正確。B「常態分配」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「二項分配」為準。",
        "C": "正確。C「二項分配」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 C。",
        "D": "不正確。D「波松分配」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「二項分配」為準。"
      }
    },
    "href": "#/past-exams?question=futures-107Q3-futures-risk-21",
    "concepts": [
      {
        "conceptId": "stat-06-01",
        "role": "core"
      },
      {
        "conceptId": "stat-08-01",
        "role": "supporting"
      }
    ]
  },
  "futures-107Q3-futures-risk-35": {
    "id": "futures-107Q3-futures-risk-35",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 107,
    "session": 3,
    "number": 35,
    "label": "107 3 35",
    "stem": "某公司債的累積違約機率如下：第一年 13%，第二年 19%，第三年 23%，第四年 25%，則該公司債在前兩年未違約而於第三年違約的條件機率為？",
    "options": [
      "3.75%",
      "4.94%",
      "5.25%",
      "6.85%"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 B。",
      "options": {
        "A": "不正確。A「3.75%」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「4.94%」為準。",
        "B": "正確。B「4.94%」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 B。",
        "C": "不正確。C「5.25%」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「4.94%」為準。",
        "D": "不正確。D「6.85%」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險概論」，正確結論應以「4.94%」為準。"
      }
    },
    "href": "#/past-exams?question=futures-107Q3-futures-risk-35",
    "concepts": [
      {
        "conceptId": "stat-04-02",
        "role": "core"
      }
    ]
  },
  "futures-109Q2-futures-derivatives-09": {
    "id": "futures-109Q2-futures-derivatives-09",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 109,
    "session": 2,
    "number": 9,
    "label": "109 2 9",
    "stem": "關於 Vasicek 與 Cox-Ingersoll-Ross 二種利率模型，在給定相同參數的情況下，下列敘述何者為真？",
    "options": [
      "利率的期望值、變異數皆相同",
      "利率的期望值、變異數皆不同",
      "利率的期望值相同、變異數不同",
      "利率的期望值不同、變異數相同"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「利率及其衍生性商品」。整理遠期利率協定、利率交換、債券期貨、利率選擇權與殖利率曲線。 官方答案為 C。",
      "options": {
        "A": "不正確。A「利率的期望值、變異數皆相同」與官方答案 C 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「利率及其衍生性商品」，正確結論應以「利率的期望值相同、變異數不同」為準。",
        "B": "不正確。B「利率的期望值、變異數皆不同」與官方答案 C 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「利率及其衍生性商品」，正確結論應以「利率的期望值相同、變異數不同」為準。",
        "C": "正確。C「利率的期望值相同、變異數不同」符合「利率及其衍生性商品」的判斷；利率商品先看標的：利率、債券價格或殖利率。 官方答案包含 C。",
        "D": "不正確。D「利率的期望值不同、變異數相同」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「利率及其衍生性商品」，正確結論應以「利率的期望值相同、變異數不同」為準。"
      }
    },
    "href": "#/past-exams?question=futures-109Q2-futures-derivatives-09",
    "concepts": [
      {
        "conceptId": "stat-11-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-11-02",
        "role": "core"
      }
    ]
  },
  "futures-109Q4-futures-derivatives-01": {
    "id": "futures-109Q4-futures-derivatives-01",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 109,
    "session": 4,
    "number": 1,
    "label": "109 4 1",
    "stem": "就選擇權的評價而言，當股價過程服從幾何布朗運動時，也就表示股價的報酬率服從下列哪種機率分配？",
    "options": [
      "Normal Distribution",
      "Lognormal Distribution",
      "Binomial Normal Distribution",
      "Generalized Error Distribution"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「選擇權二元樹評價法」。以風險中立機率評價單期與多期二元樹，並處理美式選擇權提前履約。 官方答案為 A。",
      "options": {
        "A": "正確。A「Normal Distribution」符合「選擇權二元樹評價法」的判斷；二元樹用風險中立機率折現。 官方答案包含 A。",
        "B": "不正確。B「Lognormal Distribution」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「選擇權二元樹評價法」，正確結論應以「Normal Distribution」為準。",
        "C": "不正確。C「Binomial Normal Distribution」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「選擇權二元樹評價法」，正確結論應以「Normal Distribution」為準。",
        "D": "不正確。D「Generalized Error Distribution」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「選擇權二元樹評價法」，正確結論應以「Normal Distribution」為準。"
      }
    },
    "href": "#/past-exams?question=futures-109Q4-futures-derivatives-01",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-110Q2-futures-risk-03": {
    "id": "futures-110Q2-futures-risk-03",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 110,
    "session": 2,
    "number": 3,
    "label": "110 2 3",
    "stem": "一個投資固定收益的經理人目前持有多家公司債券的投資組合。假設這些債券每年有一樣的違約機率且違約事件彼此是獨立的，此投資組合中違約數量的分布為何？",
    "options": [
      "伯努利(Bernoulli)",
      "對數常態(Lognormal)",
      "二項式(Binomial)",
      "指數(Exponential)"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「固定收益商品風險計算」。掌握存續期間、修正存續期間、凸性與債券部位 VaR 計算。 官方答案為 C。",
      "options": {
        "A": "不正確。A「伯努利(Bernoulli)」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「固定收益商品風險計算」，正確結論應以「二項式(Binomial)」為準。",
        "B": "不正確。B「對數常態(Lognormal)」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「固定收益商品風險計算」，正確結論應以「二項式(Binomial)」為準。",
        "C": "正確。C「二項式(Binomial)」符合「固定收益商品風險計算」的判斷；利率風險先看存續期間，再看凸性。 官方答案包含 C。",
        "D": "不正確。D「指數(Exponential)」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「固定收益商品風險計算」，正確結論應以「二項式(Binomial)」為準。"
      }
    },
    "href": "#/past-exams?question=futures-110Q2-futures-risk-03",
    "concepts": [
      {
        "conceptId": "stat-06-01",
        "role": "core"
      }
    ]
  },
  "futures-110Q2-futures-risk-08": {
    "id": "futures-110Q2-futures-risk-08",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 110,
    "session": 2,
    "number": 8,
    "label": "110 2 8",
    "stem": "一位在大銀行工作的資料分析師正在評估一支特性未知的股票選擇權的價值。分析師想要透過模擬找出選擇權的潛在價值，分析師在評估要用蒙地卡羅模擬法還是拔靴法(Bootstrapping) 進行分析。下列關於拔靴法的敘述何者正確？",
    "options": [
      "拔靴法所用的資料需要服從標準常態分配",
      "拔靴法所用的資料需要重複抽樣(Resample with replacement)",
      "拔靴法所用的資料需要來自於已知性質的變數",
      "拔靴法所用的資料需要在它所在的機率空間中抽出所有可能的結果"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「權益商品風險計算」。掌握股票、ETF、股價指數與權益衍生性商品的 Beta、波動率、VaR 與避險計算。 官方答案為 B。",
      "options": {
        "A": "不正確。A「拔靴法所用的資料需要服從標準常態分配」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益商品風險計算」，正確結論應以「拔靴法所用的資料需要重複抽樣(Resample with replaceme…」為準。",
        "B": "正確。B「拔靴法所用的資料需要重複抽樣(Resample with repla…」符合「權益商品風險計算」的判斷；權益風險看 Beta、波動率與分散程度。 官方答案包含 B。",
        "C": "不正確。C「拔靴法所用的資料需要來自於已知性質的變數」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益商品風險計算」，正確結論應以「拔靴法所用的資料需要重複抽樣(Resample with replaceme…」為準。",
        "D": "不正確。D「拔靴法所用的資料需要在它所在的機率空間中抽出所有可能的結果」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益商品風險計算」，正確結論應以「拔靴法所用的資料需要重複抽樣(Resample with replaceme…」為準。"
      }
    },
    "href": "#/past-exams?question=futures-110Q2-futures-risk-08",
    "concepts": [
      {
        "conceptId": "stat-01-03",
        "role": "core"
      }
    ]
  },
  "futures-110Q2-futures-risk-09": {
    "id": "futures-110Q2-futures-risk-09",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 110,
    "session": 2,
    "number": 9,
    "label": "110 2 9",
    "stem": "一名初級風險分析師正在對某個市場變量的波動性進行建模，並試圖在 EWMA 和 GARCH(1,1)模型之間做出決定。 下列關於這兩種模型的說法中，哪項是正確的？",
    "options": [
      "EWMA 模型是 GARCH(1,1)模型的一個特例，附加假設長期波動率為零",
      "根據 GARCH(1,1)模型估計的變異數是前一天估計變異數和前一天收益平方的加權平均值",
      "GARCH(1,1)模型分配給前一天的估計變異數比 EWMA 模型更高的權重",
      "根據 EWMA 模型估計的變異數是前一天估計變異數和前一天收益平方的加權平均值"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 D。",
      "options": {
        "A": "不正確。A「EWMA 模型是 GARCH(1,1)模型的一個特例，附加假設長期波…」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「根據 EWMA 模型估計的變異數是前一天估計變異數和前一天收益平方的加權平均…」為準。",
        "B": "不正確。B「根據 GARCH(1,1)模型估計的變異數是前一天估計變異數和前一天…」與官方答案 D 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「風險概論」，正確結論應以「根據 EWMA 模型估計的變異數是前一天估計變異數和前一天收益平方的加權平均…」為準。",
        "C": "不正確。C「GARCH(1,1)模型分配給前一天的估計變異數比 EWMA 模型更…」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「根據 EWMA 模型估計的變異數是前一天估計變異數和前一天收益平方的加權平均…」為準。",
        "D": "正確。D「根據 EWMA 模型估計的變異數是前一天估計變異數和前一天收益平方的…」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-110Q2-futures-risk-09",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-111Q2-futures-risk-07": {
    "id": "futures-111Q2-futures-risk-07",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 111,
    "session": 2,
    "number": 7,
    "label": "111 2 7",
    "stem": "EWMA 是一種動態的波動率模型如下： σ2n = λσ2n−1 + (1 − λ)u2n−1 假設衰退因子 λ = 0.94，第 n − 1 天的日波動率是 1%，資產上漲了 2%，第 n天的波動率大約是多少？",
    "options": [
      "0.5%",
      "1.1%",
      "2.2%",
      "2.5%"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「期貨契約風險計算」。掌握期貨線性損益、保證金、基差、避險比率與期貨部位 VaR 的計算。 官方答案為 B。",
      "options": {
        "A": "不正確。A「0.5%」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「1.1%」為準。",
        "B": "正確。B「1.1%」符合「期貨契約風險計算」的判斷；期貨損益是線性，先算價格差再乘乘數與口數。 官方答案包含 B。",
        "C": "不正確。C「2.2%」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「1.1%」為準。",
        "D": "不正確。D「2.5%」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「1.1%」為準。"
      }
    },
    "href": "#/past-exams?question=futures-111Q2-futures-risk-07",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-111Q2-futures-risk-08": {
    "id": "futures-111Q2-futures-risk-08",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 111,
    "session": 2,
    "number": 8,
    "label": "111 2 8",
    "stem": "GARCH(1,1)是一種動態的波動率模型如下： σ2n = 0.000002 + 0.13 u2n−1 + 0.86σ2n−1 假設第 n − 1 天的日波動率是 1.6%，資產下跌了 1%，第 n天的波動率大約是多少？",
    "options": [
      "1.5%",
      "2.0%",
      "2.5%",
      "3.0%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「期貨契約風險計算」。掌握期貨線性損益、保證金、基差、避險比率與期貨部位 VaR 的計算。 官方答案為 A。",
      "options": {
        "A": "正確。A「1.5%」符合「期貨契約風險計算」的判斷；期貨損益是線性，先算價格差再乘乘數與口數。 官方答案包含 A。",
        "B": "不正確。B「2.0%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「1.5%」為準。",
        "C": "不正確。C「2.5%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「1.5%」為準。",
        "D": "不正確。D「3.0%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「1.5%」為準。"
      }
    },
    "href": "#/past-exams?question=futures-111Q2-futures-risk-08",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-111Q2-futures-risk-27": {
    "id": "futures-111Q2-futures-risk-27",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 111,
    "session": 2,
    "number": 27,
    "label": "111 2 27",
    "stem": "假設投資組合 A 和 B 有相同的平均報酬，相同的報酬標準差，但投資組合 A 相較於投資組合 B 有較低的貝塔值(beta)。以夏普比例(Sharpe ratio)而言，投資組合 A 的表現：",
    "options": [
      "優於投資組合 B 的表現",
      "相同於投資組合 B 的表現",
      "劣於投資組合 B 的表現",
      "資訊不足以判斷此問題"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「衍生性商品投資組合之風險計算」。從個別部位風險延伸到投資組合 VaR、相關性、分散效果與非線性風險。 官方答案為 B。",
      "options": {
        "A": "不正確。A「優於投資組合 B 的表現」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「衍生性商品投資組合之風險計算」，正確結論應以「相同於投資組合 B 的表現」為準。",
        "B": "正確。B「相同於投資組合 B 的表現」符合「衍生性商品投資組合之風險計算」的判斷；投資組合風險取決於權重、波動率與相關係數。 官方答案包含 B。",
        "C": "不正確。C「劣於投資組合 B 的表現」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「衍生性商品投資組合之風險計算」，正確結論應以「相同於投資組合 B 的表現」為準。",
        "D": "不正確。D「資訊不足以判斷此問題」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「衍生性商品投資組合之風險計算」，正確結論應以「相同於投資組合 B 的表現」為準。"
      }
    },
    "href": "#/past-exams?question=futures-111Q2-futures-risk-27",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "futures-111Q2-futures-risk-written-3": {
    "id": "futures-111Q2-futures-risk-written-3",
    "type": "written",
    "kind": "計算題",
    "subject": "futures-risk",
    "year": 111,
    "session": 2,
    "number": 3,
    "label": "111 2 3",
    "stem": "我們以動態隨機模型模擬股票 ABC 的價格走勢如下：以時間間隔Δt = 0.01離散化該模型，在每步中股價服從幾何布朗運動。假設第一步的漂移項μ = 0、波動率σ = 0.1；第二步的漂移項μ = 0、 波動率σ = 0.2。 以St 代表t時刻的股價，假設S0 = 100且首兩個模擬的標準常態變數為ε1 = 0.2與ε2 = −0.5。請問第二步後所模擬出的股價為多少？（10 分）",
    "options": [],
    "answer": [
      "幾何布朗運動的離散解為 \\(S_{t+\\Delta t}=S_t\\exp[(\\mu-\\tfrac12\\sigma^2)\\Delta t+\\sigma\\sqrt{\\Delta t}\\epsilon]\\)。",
      "第一步：\\(\\mu=0,\\sigma=0.1,\\Delta t=0.01,\\epsilon_1=0.2\\)，\\(S_1=100\\exp[-0.5(0.1)^2(0.01)+0.1\\sqrt{0.01}(0.2)]=100\\exp(0.00195)=100.1952\\)。",
      "第二步：\\(\\mu=0,\\sigma=0.2,\\epsilon_2=-0.5\\)，\\(S_2=100.1952\\exp[-0.5(0.2)^2(0.01)+0.2(0.1)(-0.5)]=100.1952\\exp(-0.0102)=99.1784\\)。答案為 99.1784。若採 Euler 離散法 \\(S_{t+\\Delta t}=S_t(1+\\mu\\Delta t+\\sigma\\sqrt{\\Delta t}\\epsilon)\\)，則得 99.1980；本題以 GBM 精確解為主。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=futures-111Q2-futures-risk-written-3",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-111Q3-futures-risk-09": {
    "id": "futures-111Q3-futures-risk-09",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 111,
    "session": 3,
    "number": 9,
    "label": "111 3 9",
    "stem": "在下列哪一種全額評價法中，不需要知道母體分配？",
    "options": [
      "拔靴法",
      "時間序列調整法",
      "蒙地卡羅模擬法",
      "歷史模擬法"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值衡量方法」。比較變異數—共變異數法、歷史模擬法與蒙地卡羅模擬法的假設、計算與限制。 官方答案為 A。",
      "options": {
        "A": "正確。A「拔靴法」符合「風險值衡量方法」的判斷；常態假設是變異數—共變異數法的主要限制。 官方答案包含 A。",
        "B": "不正確。B「時間序列調整法」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值衡量方法」，正確結論應以「拔靴法」為準。",
        "C": "不正確。C「蒙地卡羅模擬法」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值衡量方法」，正確結論應以「拔靴法」為準。",
        "D": "不正確。D「歷史模擬法」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值衡量方法」，正確結論應以「拔靴法」為準。"
      }
    },
    "href": "#/past-exams?question=futures-111Q3-futures-risk-09",
    "concepts": [
      {
        "conceptId": "stat-01-01",
        "role": "core"
      }
    ]
  },
  "futures-112Q1-futures-risk-19": {
    "id": "futures-112Q1-futures-risk-19",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 112,
    "session": 1,
    "number": 19,
    "label": "112 1 19",
    "stem": "在採用回溯測試來檢驗風險值計算模型的準確性，以穿透次數是否顯著異於誤差水準時，採用何種統計分配做基準？",
    "options": [
      "二項分配",
      "指數分配",
      "常態分配",
      "卡方分配"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值模型」。比較 Delta-normal、Delta-Gamma、歷史模擬與蒙地卡羅等 VaR 模型，並掌握模型驗證與限制。 官方答案為 A。",
      "options": {
        "A": "正確。A「二項分配」符合「風險值模型」的判斷；線性部位用 Delta-normal，選擇權要考慮 Gamma。 官方答案包含 A。",
        "B": "不正確。B「指數分配」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值模型」，正確結論應以「二項分配」為準。",
        "C": "不正確。C「常態分配」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值模型」，正確結論應以「二項分配」為準。",
        "D": "不正確。D「卡方分配」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值模型」，正確結論應以「二項分配」為準。"
      }
    },
    "href": "#/past-exams?question=futures-112Q1-futures-risk-19",
    "concepts": [
      {
        "conceptId": "stat-06-01",
        "role": "core"
      },
      {
        "conceptId": "stat-08-01",
        "role": "supporting"
      }
    ]
  },
  "futures-112Q2-futures-derivatives-08": {
    "id": "futures-112Q2-futures-derivatives-08",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 112,
    "session": 2,
    "number": 8,
    "label": "112 2 8",
    "stem": "Black-Scholes 的選擇權評價公式中，對股票報酬的假設是服從：",
    "options": [
      "幾何布朗運動",
      "常態分配",
      "二項式分配",
      "算術平均運動"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「Black-Scholes 公式應用」。掌握 Black-Scholes 買權與賣權公式、d1/d2、假設、敏感度與應用限制。 官方答案為 B。",
      "options": {
        "A": "不正確。A「幾何布朗運動」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「常態分配」為準。",
        "B": "正確。B「常態分配」符合「Black-Scholes 公式應用」的判斷；BS 買權與賣權公式可用 Put-call Parity 互相推導。 官方答案包含 B。",
        "C": "不正確。C「二項式分配」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「常態分配」為準。",
        "D": "不正確。D「算術平均運動」與官方答案 B 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「Black-Scholes 公式應用」，正確結論應以「常態分配」為準。"
      }
    },
    "href": "#/past-exams?question=futures-112Q2-futures-derivatives-08",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-112Q2-futures-risk-05": {
    "id": "futures-112Q2-futures-risk-05",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 112,
    "session": 2,
    "number": 5,
    "label": "112 2 5",
    "stem": "如果債券價格為對數常態分布，則債券殖利率有可能會是負的。請問此敘述是否正確？",
    "options": [
      "正確。因為債券價格服從對數常態分布，因此價格可能會高於面值，所以債券殖利率會是負的",
      "不正確。因為債券價格的對數服從常態分布，因此價格有均值回歸的特性，因此債券價格不可能高於面值，所以債券殖利率不會是負的",
      "正確。無論債券價格服從何種分布，債券殖利率皆有可能是負的",
      "不正確。無論債券價格服從何種分布，債券殖利率皆不可能是負的"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「固定收益商品風險計算」。掌握存續期間、修正存續期間、凸性與債券部位 VaR 計算。 官方答案為 A。",
      "options": {
        "A": "正確。A「正確。因為債券價格服從對數常態分布，因此價格可能會高於面值，所以債券…」符合「固定收益商品風險計算」的判斷；利率風險先看存續期間，再看凸性。 官方答案包含 A。",
        "B": "不正確。B「不正確。因為債券價格的對數服從常態分布，因此價格有均值回歸的特性，因…」與官方答案 A 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「固定收益商品風險計算」，正確結論應以「正確。因為債券價格服從對數常態分布，因此價格可能會高於面值，所以債券殖利率會…」為準。",
        "C": "不正確。C「正確。無論債券價格服從何種分布，債券殖利率皆有可能是負的」與官方答案 A 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「固定收益商品風險計算」，正確結論應以「正確。因為債券價格服從對數常態分布，因此價格可能會高於面值，所以債券殖利率會…」為準。",
        "D": "不正確。D「不正確。無論債券價格服從何種分布，債券殖利率皆不可能是負的」與官方答案 A 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「固定收益商品風險計算」，正確結論應以「正確。因為債券價格服從對數常態分布，因此價格可能會高於面值，所以債券殖利率會…」為準。"
      }
    },
    "href": "#/past-exams?question=futures-112Q2-futures-risk-05",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-112Q2-futures-risk-08": {
    "id": "futures-112Q2-futures-risk-08",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 112,
    "session": 2,
    "number": 8,
    "label": "112 2 8",
    "stem": "若以 99%信賴區間計算得出之 VaR 為 1,000 萬元，則若信賴區間調為 95%時，VaR 約為多少？",
    "options": [
      "210 萬元",
      "650 萬元",
      "800 萬元",
      "710 萬元"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 D。",
      "options": {
        "A": "不正確。A「210 萬元」與官方答案 D 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「710 萬元」為準。",
        "B": "不正確。B「650 萬元」與官方答案 D 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「710 萬元」為準。",
        "C": "不正確。C「800 萬元」與官方答案 D 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「710 萬元」為準。",
        "D": "正確。D「710 萬元」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-112Q2-futures-risk-08",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "futures-112Q3-futures-derivatives-20": {
    "id": "futures-112Q3-futures-derivatives-20",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 112,
    "session": 3,
    "number": 20,
    "label": "112 3 20",
    "stem": "針對 S&P500 選擇權的隱含波動率，下列何者最相關？",
    "options": [
      "CDX",
      "VIX",
      "CDS",
      "iTraxx"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「持有成本理論」。建立遠期、期貨、選擇權與交換的概念，並用持有成本模型解釋期貨價格、基差與便利收益。 官方答案為 B。",
      "options": {
        "A": "不正確。A「CDX」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「持有成本理論」，正確結論應以「VIX」為準。",
        "B": "正確。B「VIX」符合「持有成本理論」的判斷；先判斷標的是否有股利率、儲存成本與便利收益。 官方答案包含 B。",
        "C": "不正確。C「CDS」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「持有成本理論」，正確結論應以「VIX」為準。",
        "D": "不正確。D「iTraxx」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「持有成本理論」，正確結論應以「VIX」為準。"
      }
    },
    "href": "#/past-exams?question=futures-112Q3-futures-derivatives-20",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-112Q3-futures-risk-14": {
    "id": "futures-112Q3-futures-risk-14",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 112,
    "session": 3,
    "number": 14,
    "label": "112 3 14",
    "stem": "下列哪些不是拔靴複製法(Bootstrap method)的優點： I. 提升計算效率 II. 降低計算成本 III. 增加樣本資料組合 IV.減少樣本資料組合",
    "options": [
      "III",
      "IV",
      "I、II、IV",
      "II、III、IV"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「風險概論」。建立風險、不確定性、風險暴露、損失機率與損失幅度的基本觀念，以及風險管理流程。 官方答案為 C。",
      "options": {
        "A": "不正確。A「III」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「I、II、IV」為準。",
        "B": "不正確。B「IV」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「I、II、IV」為準。",
        "C": "正確。C「I、II、IV」符合「風險概論」的判斷；風險管理不是消除風險，而是控制風險並取得報酬。 官方答案包含 C。",
        "D": "不正確。D「II、III、IV」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險概論」，正確結論應以「I、II、IV」為準。"
      }
    },
    "href": "#/past-exams?question=futures-112Q3-futures-risk-14",
    "concepts": [
      {
        "conceptId": "stat-01-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-01-03",
        "role": "core"
      }
    ]
  },
  "futures-112Q3-futures-risk-23": {
    "id": "futures-112Q3-futures-risk-23",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 112,
    "session": 3,
    "number": 23,
    "label": "112 3 23",
    "stem": "何種方法比較估算 VaR 值與實際損益的穿透率，來評估 VaR 模型的正確性：",
    "options": [
      "情境分析",
      "敏感度分析",
      "回顧測試",
      "壓力測試"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「回顧測試意義及方法」。理解回顧測試的目的、例外次數、模型驗證與常見方法，並能解讀回顧測試結果。 官方答案為 C。",
      "options": {
        "A": "不正確。A「情境分析」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「回顧測試」為準。",
        "B": "不正確。B「敏感度分析」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「回顧測試」為準。",
        "C": "正確。C「回顧測試」符合「回顧測試意義及方法」的判斷；回顧測試比較實際損失與 VaR 預測。 官方答案包含 C。",
        "D": "不正確。D「壓力測試」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「回顧測試」為準。"
      }
    },
    "href": "#/past-exams?question=futures-112Q3-futures-risk-23",
    "concepts": [
      {
        "conceptId": "stat-07-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-113Q1-futures-derivatives-05": {
    "id": "futures-113Q1-futures-derivatives-05",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 113,
    "session": 1,
    "number": 5,
    "label": "113 1 5",
    "stem": "Black-Scholes 的選擇權評價公式中，股價過程服從下列哪種機率分配？",
    "options": [
      "Normal Distribution",
      "Lognormal Distribution",
      "Binomial Normal Distribution",
      "Generalized Error Distribution"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「Black-Scholes 公式應用」。掌握 Black-Scholes 買權與賣權公式、d1/d2、假設、敏感度與應用限制。 官方答案為 B。",
      "options": {
        "A": "不正確。A「Normal Distribution」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「Lognormal Distribution」為準。",
        "B": "正確。B「Lognormal Distribution」符合「Black-Scholes 公式應用」的判斷；BS 買權與賣權公式可用 Put-call Parity 互相推導。 官方答案包含 B。",
        "C": "不正確。C「Binomial Normal Distribution」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「Lognormal Distribution」為準。",
        "D": "不正確。D「Generalized Error Distribution」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「Lognormal Distribution」為準。"
      }
    },
    "href": "#/past-exams?question=futures-113Q1-futures-derivatives-05",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-113Q1-futures-risk-written-1": {
    "id": "futures-113Q1-futures-risk-written-1",
    "type": "written",
    "kind": "計算題",
    "subject": "futures-risk",
    "year": 113,
    "session": 1,
    "number": 1,
    "label": "113 1 1",
    "stem": "一個為期一年的項目收益為負兩百萬到正八百萬之間的均勻分佈（Uniform distribution）。 試問：(10 分) (i) 一年期 99%的風險值（VaR）是多少呢？ (ii) 一年期 99%的期望虧損（Expected Shortfall）又是多少呢？",
    "options": [],
    "answer": [
      "設一年期專案收益 \\(X\\sim U(-2,8)\\)（百萬美元）。99% VaR 對應第 1 百分位：\\(x_{0.01}=-2+0.01\\times(8-(-2))=-1.9\\) 百萬美元，故 \\(VaR_{99\\%}=1.9\\) 百萬美元（損失以正數表示）。",
      "ES 為 \\(X\\le -1.9\\) 的條件平均：\\(ES_{99\\%}=E[X\\mid X\\le-1.9]=(-2+(-1.9))/2=-1.95\\) 百萬美元，即損失 1.95 百萬美元。",
      "若以負值表示損益，VaR 為 -1.9 百萬、ES 為 -1.95 百萬；本題以損失金額正數表達。ES 比 VaR 多 0.05 百萬，反映尾端平均損失。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=futures-113Q1-futures-risk-written-1",
    "concepts": [
      {
        "conceptId": "stat-06-03",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-113Q2-futures-derivatives-13": {
    "id": "futures-113Q2-futures-derivatives-13",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 113,
    "session": 2,
    "number": 13,
    "label": "113 2 13",
    "stem": "考慮一個具有流動性標的的連續複利報酬，以下哪一個部位會預期有正偏態(Positive Skewness)？",
    "options": [
      "股票的多頭部位",
      "股票期貨的多頭部位",
      "股票期貨的多頭部位和賣權的多頭部位",
      "股票期貨的多頭部位和買權的空頭部位"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「權益及其衍生性商品」。整理股價指數期貨、個股期貨、股票選擇權、權證與 ETF 等權益衍生性商品。 官方答案為 C。",
      "options": {
        "A": "不正確。A「股票的多頭部位」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益及其衍生性商品」，正確結論應以「股票期貨的多頭部位和賣權的多頭部位」為準。",
        "B": "不正確。B「股票期貨的多頭部位」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益及其衍生性商品」，正確結論應以「股票期貨的多頭部位和賣權的多頭部位」為準。",
        "C": "正確。C「股票期貨的多頭部位和賣權的多頭部位」符合「權益及其衍生性商品」的判斷；權益商品先看標的、乘數與結算方式。 官方答案包含 C。",
        "D": "不正確。D「股票期貨的多頭部位和買權的空頭部位」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「權益及其衍生性商品」，正確結論應以「股票期貨的多頭部位和賣權的多頭部位」為準。"
      }
    },
    "href": "#/past-exams?question=futures-113Q2-futures-derivatives-13",
    "concepts": [
      {
        "conceptId": "stat-02-03",
        "role": "core"
      }
    ]
  },
  "futures-113Q3-futures-risk-33": {
    "id": "futures-113Q3-futures-risk-33",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 113,
    "session": 3,
    "number": 33,
    "label": "113 3 33",
    "stem": "下列何者不是一般 VaR 的信賴區間？",
    "options": [
      "0.99",
      "0.975",
      "0.90",
      "0.85"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 D。",
      "options": {
        "A": "不正確。A「0.99」與官方答案 D 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「0.85」為準。",
        "B": "不正確。B「0.975」與官方答案 D 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「0.85」為準。",
        "C": "不正確。C「0.90」與官方答案 D 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「0.85」為準。",
        "D": "正確。D「0.85」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-113Q3-futures-risk-33",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-114Q1-futures-risk-05": {
    "id": "futures-114Q1-futures-risk-05",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 114,
    "session": 1,
    "number": 5,
    "label": "114 1 5",
    "stem": "勝利公司股票投資組合以蒙地卡羅模型估算 95%信賴水準下 1 天的風險值(VaR)為 250,000 元， 則 10 天的風險值應為？",
    "options": [
      "2,500,000 元",
      "790,569.4 元",
      "250,000 元",
      "25,000 元"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值模型」。比較 Delta-normal、Delta-Gamma、歷史模擬與蒙地卡羅等 VaR 模型，並掌握模型驗證與限制。 官方答案為 B。",
      "options": {
        "A": "不正確。A「2,500,000 元」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值模型」，正確結論應以「790,569.4 元」為準。",
        "B": "正確。B「790,569.4 元」符合「風險值模型」的判斷；線性部位用 Delta-normal，選擇權要考慮 Gamma。 官方答案包含 B。",
        "C": "不正確。C「250,000 元」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值模型」，正確結論應以「790,569.4 元」為準。",
        "D": "不正確。D「25,000 元」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值模型」，正確結論應以「790,569.4 元」為準。"
      }
    },
    "href": "#/past-exams?question=futures-114Q1-futures-risk-05",
    "concepts": [
      {
        "conceptId": "stat-07-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-114Q1-futures-risk-07": {
    "id": "futures-114Q1-futures-risk-07",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 114,
    "session": 1,
    "number": 7,
    "label": "114 1 7",
    "stem": "勝利公司以變異數共變異數(Delta-Normal)法, 95%信賴水準估算公司投資組合的風險值 10,000 元，新上任的風控長認為採用 99%信賴水準來估算更合理，以 99%信賴水準估算公司投資組合的風險值應該為？（註： N −1 (0.05) = -1.645, N −1 (0.01)= -2.33）",
    "options": [
      "7,597 元",
      "14,164 元",
      "13,163 元",
      "9,596 元"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值衡量方法」。比較變異數—共變異數法、歷史模擬法與蒙地卡羅模擬法的假設、計算與限制。 官方答案為 B。",
      "options": {
        "A": "不正確。A「7,597 元」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值衡量方法」，正確結論應以「14,164 元」為準。",
        "B": "正確。B「14,164 元」符合「風險值衡量方法」的判斷；常態假設是變異數—共變異數法的主要限制。 官方答案包含 B。",
        "C": "不正確。C「13,163 元」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值衡量方法」，正確結論應以「14,164 元」為準。",
        "D": "不正確。D「9,596 元」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值衡量方法」，正確結論應以「14,164 元」為準。"
      }
    },
    "href": "#/past-exams?question=futures-114Q1-futures-risk-07",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-114Q1-futures-risk-33": {
    "id": "futures-114Q1-futures-risk-33",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 114,
    "session": 1,
    "number": 33,
    "label": "114 1 33",
    "stem": "要解決風險值衡量時樣本不足問題時，可採用何種方法來改善？",
    "options": [
      "歷史模擬法",
      "拔靴複製法",
      "變異數共變異數法",
      "蒙地卡羅模擬法"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值衡量方法」。比較變異數—共變異數法、歷史模擬法與蒙地卡羅模擬法的假設、計算與限制。 官方答案為 B。",
      "options": {
        "A": "不正確。A「歷史模擬法」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值衡量方法」，正確結論應以「拔靴複製法」為準。",
        "B": "正確。B「拔靴複製法」符合「風險值衡量方法」的判斷；常態假設是變異數—共變異數法的主要限制。 官方答案包含 B。",
        "C": "不正確。C「變異數共變異數法」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值衡量方法」，正確結論應以「拔靴複製法」為準。",
        "D": "不正確。D「蒙地卡羅模擬法」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值衡量方法」，正確結論應以「拔靴複製法」為準。"
      }
    },
    "href": "#/past-exams?question=futures-114Q1-futures-risk-33",
    "concepts": [
      {
        "conceptId": "stat-07-06",
        "role": "core"
      }
    ]
  },
  "futures-114Q2-futures-risk-10": {
    "id": "futures-114Q2-futures-risk-10",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 114,
    "session": 2,
    "number": 10,
    "label": "114 2 10",
    "stem": "某公司評估其投資組合風險，結果顯示在 99% 的信賴水準下，其 10 天的風險值(VaR)為 1,000 萬美元。根據上述資訊，以下何者為對該 VaR 結果最正確的詮釋？",
    "options": [
      "公司 10 天內損失至少 1,000 萬美元的機率是 1%",
      "公司 10 天內損失至少 1,000 萬美元的機率是 0.5%",
      "公司 10 天內損失 1,000 萬美元的機率至少是 1%",
      "公司 10 天內損失 1,000 萬美元的機率至少是 0.5%"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「公司 10 天內損失至少 1,000 萬美元的機率是 1%」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「公司 10 天內損失至少 1,000 萬美元的機率是 0.5%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「公司 10 天內損失至少 1,000 萬美元的機率是 1%」為準。",
        "C": "不正確。C「公司 10 天內損失 1,000 萬美元的機率至少是 1%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「公司 10 天內損失至少 1,000 萬美元的機率是 1%」為準。",
        "D": "不正確。D「公司 10 天內損失 1,000 萬美元的機率至少是 0.5%」與官方答案 A 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「公司 10 天內損失至少 1,000 萬美元的機率是 1%」為準。"
      }
    },
    "href": "#/past-exams?question=futures-114Q2-futures-risk-10",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-114Q2-futures-risk-24": {
    "id": "futures-114Q2-futures-risk-24",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 114,
    "session": 2,
    "number": 24,
    "label": "114 2 24",
    "stem": "若風險模型原本假設報酬服從 GARCH-Normal 模型，後改用 GARCH-t 模型(自由度較低的 t 分配)，則其風險值(VaR)將如何變動？",
    "options": [
      "上升",
      "下降",
      "不變",
      "無法判斷"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值模型」。比較 Delta-normal、Delta-Gamma、歷史模擬與蒙地卡羅等 VaR 模型，並掌握模型驗證與限制。 官方答案為 A。",
      "options": {
        "A": "正確。A「上升」符合「風險值模型」的判斷；線性部位用 Delta-normal，選擇權要考慮 Gamma。 官方答案包含 A。",
        "B": "不正確。B「下降」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值模型」，正確結論應以「上升」為準。",
        "C": "不正確。C「不變」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值模型」，正確結論應以「上升」為準。",
        "D": "不正確。D「無法判斷」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值模型」，正確結論應以「上升」為準。"
      }
    },
    "href": "#/past-exams?question=futures-114Q2-futures-risk-24",
    "concepts": [
      {
        "conceptId": "stat-07-02",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "futures-115Q2-futures-derivatives-26": {
    "id": "futures-115Q2-futures-derivatives-26",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 115,
    "session": 2,
    "number": 26,
    "label": "115 2 26",
    "stem": "關於 Black-Scholes 模型的基本假設，下列何者最為正確？",
    "options": [
      "標的資產價格服從對數常態分配，因此連續報酬率(Continuously Compounded Return)服從常態分配",
      "標的資產價格服從常態分配，因此連續報酬率服從對數常態分配",
      "標的資產價格與連續報酬率皆服從常態分配",
      "標的資產價格與連續報酬率皆服從對數常態分配"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「Black-Scholes 公式應用」。掌握 Black-Scholes 買權與賣權公式、d1/d2、假設、敏感度與應用限制。 官方答案為 A。",
      "options": {
        "A": "正確。A「標的資產價格服從對數常態分配，因此連續報酬率(Continuousl…」符合「Black-Scholes 公式應用」的判斷；BS 買權與賣權公式可用 Put-call Parity 互相推導。 官方答案包含 A。",
        "B": "不正確。B「標的資產價格服從常態分配，因此連續報酬率服從對數常態分配」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「Black-Scholes 公式應用」，正確結論應以「標的資產價格服從對數常態分配，因此連續報酬率(Continuously Co…」為準。",
        "C": "不正確。C「標的資產價格與連續報酬率皆服從常態分配」與官方答案 A 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「Black-Scholes 公式應用」，正確結論應以「標的資產價格服從對數常態分配，因此連續報酬率(Continuously Co…」為準。",
        "D": "不正確。D「標的資產價格與連續報酬率皆服從對數常態分配」與官方答案 A 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「Black-Scholes 公式應用」，正確結論應以「標的資產價格服從對數常態分配，因此連續報酬率(Continuously Co…」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-derivatives-26",
    "concepts": [
      {
        "conceptId": "stat-06-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-06-03",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-derivatives-28": {
    "id": "futures-115Q2-futures-derivatives-28",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 115,
    "session": 2,
    "number": 28,
    "label": "115 2 28",
    "stem": "假設某資產的條件變異數服從 GARCH(1,1)模型：σt² = ω + αεt−1² + βσt−1² 已知ω= 0.00002，α= 0.05，β= 0.90 則其無條件（長期）變異數最接近下列何者？",
    "options": [
      "0.00020",
      "0.00040",
      "0.00050",
      "0.00100"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「持有成本理論」。建立遠期、期貨、選擇權與交換的概念，並用持有成本模型解釋期貨價格、基差與便利收益。 官方答案為 B。",
      "options": {
        "A": "不正確。A「0.00020」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「持有成本理論」，正確結論應以「0.00040」為準。",
        "B": "正確。B「0.00040」符合「持有成本理論」的判斷；先判斷標的是否有股利率、儲存成本與便利收益。 官方答案包含 B。",
        "C": "不正確。C「0.00050」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「持有成本理論」，正確結論應以「0.00040」為準。",
        "D": "不正確。D「0.00100」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「持有成本理論」，正確結論應以「0.00040」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-derivatives-28",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-derivatives-29": {
    "id": "futures-115Q2-futures-derivatives-29",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 115,
    "session": 2,
    "number": 29,
    "label": "115 2 29",
    "stem": "某資產 10 天 97.5%的風險值為 1,555，則其 1 天 99%的風險值為何？(N(−1.65)=0.05， N(−1.96)=0.025，N(−2.33)=0.01)",
    "options": [
      "784",
      "585",
      "393",
      "176"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「持有成本理論」。建立遠期、期貨、選擇權與交換的概念，並用持有成本模型解釋期貨價格、基差與便利收益。 官方答案為 B。",
      "options": {
        "A": "不正確。A「784」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「持有成本理論」，正確結論應以「585」為準。",
        "B": "正確。B「585」符合「持有成本理論」的判斷；先判斷標的是否有股利率、儲存成本與便利收益。 官方答案包含 B。",
        "C": "不正確。C「393」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「持有成本理論」，正確結論應以「585」為準。",
        "D": "不正確。D「176」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「持有成本理論」，正確結論應以「585」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-derivatives-29",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "futures-115Q2-futures-derivatives-30": {
    "id": "futures-115Q2-futures-derivatives-30",
    "type": "choice",
    "kind": "",
    "subject": "futures-derivatives",
    "year": 115,
    "session": 2,
    "number": 30,
    "label": "115 2 30",
    "stem": "計算銀行資本適足率時，條件風險值(Conditional Value at Risk; Expected Shortfall)的計算應於以下哪一個機率測度(Probability Measure)下進行？",
    "options": [
      "風險中立測度(Risk Neutral Measure)",
      "歷史測度(Historical Measure)",
      "等義測度(Equivalent Measure)",
      "選項(A)(B)(C)皆可"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「持有成本理論」。建立遠期、期貨、選擇權與交換的概念，並用持有成本模型解釋期貨價格、基差與便利收益。 官方答案為 B。",
      "options": {
        "A": "不正確。A「風險中立測度(Risk Neutral Measure)」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「持有成本理論」，正確結論應以「歷史測度(Historical Measure)」為準。",
        "B": "正確。B「歷史測度(Historical Measure)」符合「持有成本理論」的判斷；先判斷標的是否有股利率、儲存成本與便利收益。 官方答案包含 B。",
        "C": "不正確。C「等義測度(Equivalent Measure)」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「持有成本理論」，正確結論應以「歷史測度(Historical Measure)」為準。",
        "D": "不正確。D「選項(A)(B)(C)皆可」與官方答案 B 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「持有成本理論」，正確結論應以「歷史測度(Historical Measure)」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-derivatives-30",
    "concepts": [
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-14": {
    "id": "futures-115Q2-futures-risk-14",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 14,
    "label": "115 2 14",
    "stem": "某銀行建立信用風險評估模型，研究人員持續增加解釋變數並反覆調整模型參數，使模型在歷史資料上的預測能力極佳，但在新資料上的預測能力明顯下降。上述情況最可能反映何種問題？",
    "options": [
      "過度配適(Overfitting)",
      "資料錯誤(Data Error)",
      "前視偏誤(Look-ahead Bias)",
      "倖存者偏誤(Survivorship Bias)"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「專業風險的入門知識」。區分市場、信用、系統、流動性、模型、營運與法令風險，並掌握各類風險的來源與衡量方向。 官方答案為 A。",
      "options": {
        "A": "正確。A「過度配適(Overfitting)」符合「專業風險的入門知識」的判斷；先判斷風險來源，再選擇衡量方法與控制工具。 官方答案包含 A。",
        "B": "不正確。B「資料錯誤(Data Error)」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「專業風險的入門知識」，正確結論應以「過度配適(Overfitting)」為準。",
        "C": "不正確。C「前視偏誤(Look-ahead Bias)」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「專業風險的入門知識」，正確結論應以「過度配適(Overfitting)」為準。",
        "D": "不正確。D「倖存者偏誤(Survivorship Bias)」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「專業風險的入門知識」，正確結論應以「過度配適(Overfitting)」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-14",
    "concepts": [
      {
        "conceptId": "stat-09-02",
        "role": "supporting"
      },
      {
        "conceptId": "stat-10-02",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-15": {
    "id": "futures-115Q2-futures-risk-15",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 15,
    "label": "115 2 15",
    "stem": "關於回顧測試與壓力測試，下列敘述何者最正確？",
    "options": [
      "前者主要利用極端市場情境評估投資組合損失；後者則比較 VaR 與實際損益",
      "前者主要檢驗風險模型預測能力；後者則評估極端市場情境下之潛在損失",
      "兩者皆以歷史平均損失作為主要分析依據，透過各種隨機模型進行模擬",
      "兩者皆以歷史平均損失加上主觀判斷作為主要分析依據"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「回顧測試意義及方法」。理解回顧測試的目的、例外次數、模型驗證與常見方法，並能解讀回顧測試結果。 官方答案為 B。",
      "options": {
        "A": "不正確。A「前者主要利用極端市場情境評估投資組合損失；後者則比較 VaR 與實際…」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「前者主要檢驗風險模型預測能力；後者則評估極端市場情境下之潛在損失」為準。",
        "B": "正確。B「前者主要檢驗風險模型預測能力；後者則評估極端市場情境下之潛在損失」符合「回顧測試意義及方法」的判斷；回顧測試比較實際損失與 VaR 預測。 官方答案包含 B。",
        "C": "不正確。C「兩者皆以歷史平均損失作為主要分析依據，透過各種隨機模型進行模擬」與官方答案 B 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「回顧測試意義及方法」，正確結論應以「前者主要檢驗風險模型預測能力；後者則評估極端市場情境下之潛在損失」為準。",
        "D": "不正確。D「兩者皆以歷史平均損失加上主觀判斷作為主要分析依據」與官方答案 B 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「回顧測試意義及方法」，正確結論應以「前者主要檢驗風險模型預測能力；後者則評估極端市場情境下之潛在損失」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-15",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-28": {
    "id": "futures-115Q2-futures-risk-28",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 28,
    "label": "115 2 28",
    "stem": "某避險基金利用衍生性商品控制崩跌風險，同時亦可能創造較高的極端獲利。基金經理人建議應採用 Sortino Ratio 而非 Sharpe Ratio 評估投資績效。下列敘述何者最正確？",
    "options": [
      "兩者的報酬定義不同，Sortino Ratio 採用時間加權報酬",
      "兩者的報酬定義不同，Sortino Ratio 對較高報酬給予較大的權重",
      "兩者的風險定義不同，Sortino Ratio 以 VaR 衡量風險",
      "兩者的風險定義不同，Sortino Ratio 以下行標準差衡量風險"
    ],
    "answer": [
      "D"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 D。",
      "options": {
        "A": "不正確。A「兩者的報酬定義不同，Sortino Ratio 採用時間加權報酬」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「兩者的風險定義不同，Sortino Ratio 以下行標準差衡量風險」為準。",
        "B": "不正確。B「兩者的報酬定義不同，Sortino Ratio 對較高報酬給予較大的…」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「兩者的風險定義不同，Sortino Ratio 以下行標準差衡量風險」為準。",
        "C": "不正確。C「兩者的風險定義不同，Sortino Ratio 以 VaR 衡量風險」與官方答案 D 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「兩者的風險定義不同，Sortino Ratio 以下行標準差衡量風險」為準。",
        "D": "正確。D「兩者的風險定義不同，Sortino Ratio 以下行標準差衡量風險」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 D。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-28",
    "concepts": [
      {
        "conceptId": "stat-12-03",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-30": {
    "id": "futures-115Q2-futures-risk-30",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 30,
    "label": "115 2 30",
    "stem": "右圖為兩投資組合於相同期間之損失分布，且除左尾 5%外，其餘分布完全相同。下列何者最可能正確？",
    "options": [
      "兩投資組合之變異數相同",
      "兩投資組合之 95% VaR 相同",
      "兩投資組合之 95% Expected Shortfall 相同",
      "兩投資組合之偏態相同"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 B。",
      "options": {
        "A": "不正確。A「兩投資組合之變異數相同」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「兩投資組合之 95% VaR 相同」為準。",
        "B": "正確。B「兩投資組合之 95% VaR 相同」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 B。",
        "C": "不正確。C「兩投資組合之 95% Expected Shortfall 相同」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「風險值」，正確結論應以「兩投資組合之 95% VaR 相同」為準。",
        "D": "不正確。D「兩投資組合之偏態相同」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「兩投資組合之 95% VaR 相同」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-30",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-31": {
    "id": "futures-115Q2-futures-risk-31",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 31,
    "label": "115 2 31",
    "stem": "關於風險測度指標，下列敘述何者最正確？",
    "options": [
      "若投資組合報酬呈負偏態，僅使用標準差可能低估極端下跌風險",
      "標準差必定小於變異數，因此較適合作為風險指標",
      "Beta 可衡量投資組合發生極端損失的程度",
      "VaR 衡量的是超過門檻後的平均損失"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「若投資組合報酬呈負偏態，僅使用標準差可能低估極端下跌風險」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「標準差必定小於變異數，因此較適合作為風險指標」與官方答案 A 不符；此選項的方向與題意或公式結果不一致。 依「風險值」，正確結論應以「若投資組合報酬呈負偏態，僅使用標準差可能低估極端下跌風險」為準。",
        "C": "不正確。C「Beta 可衡量投資組合發生極端損失的程度」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「若投資組合報酬呈負偏態，僅使用標準差可能低估極端下跌風險」為準。",
        "D": "不正確。D「VaR 衡量的是超過門檻後的平均損失」與官方答案 A 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「風險值」，正確結論應以「若投資組合報酬呈負偏態，僅使用標準差可能低估極端下跌風險」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-31",
    "concepts": [
      {
        "conceptId": "stat-02-03",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "futures-115Q2-futures-risk-32": {
    "id": "futures-115Q2-futures-risk-32",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 32,
    "label": "115 2 32",
    "stem": "下列何者最能衡量投資組合對極端負報酬的暴露程度？",
    "options": [
      "Beta 與平均報酬率",
      "標準差與 Vega",
      "VaR 與下行標準差",
      "Duration 與 Rho"
    ],
    "answer": [
      "C"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 C。",
      "options": {
        "A": "不正確。A「Beta 與平均報酬率」與官方答案 C 不符；此選項使用過度絕對的敘述，忽略題目的例外或限制。 依「風險值」，正確結論應以「VaR 與下行標準差」為準。",
        "B": "不正確。B「標準差與 Vega」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「VaR 與下行標準差」為準。",
        "C": "正確。C「VaR 與下行標準差」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 C。",
        "D": "不正確。D「Duration 與 Rho」與官方答案 C 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「VaR 與下行標準差」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-32",
    "concepts": [
      {
        "conceptId": "stat-12-01",
        "role": "core"
      },
      {
        "conceptId": "stat-12-02",
        "role": "supporting"
      }
    ]
  },
  "futures-115Q2-futures-risk-33": {
    "id": "futures-115Q2-futures-risk-33",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 33,
    "label": "115 2 33",
    "stem": "某銀行以 99%信賴水準建立一日 VaR 模型。最近一年(250 個交易日)共有 12 天實際損失超過 VaR。根據回顧測試的觀念，下列何者最可能正確？",
    "options": [
      "VaR 模型高估市場風險，保證金可能過高",
      "VaR 模型低估市場風險，應重新檢討模型假設",
      "VaR 模型符合預期，12 次穿透屬正常現象",
      "無法根據穿透次數判斷模型是否適當"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「回顧測試意義及方法」。理解回顧測試的目的、例外次數、模型驗證與常見方法，並能解讀回顧測試結果。 官方答案為 B。",
      "options": {
        "A": "不正確。A「VaR 模型高估市場風險，保證金可能過高」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「VaR 模型低估市場風險，應重新檢討模型假設」為準。",
        "B": "正確。B「VaR 模型低估市場風險，應重新檢討模型假設」符合「回顧測試意義及方法」的判斷；回顧測試比較實際損失與 VaR 預測。 官方答案包含 B。",
        "C": "不正確。C「VaR 模型符合預期，12 次穿透屬正常現象」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「VaR 模型低估市場風險，應重新檢討模型假設」為準。",
        "D": "不正確。D「無法根據穿透次數判斷模型是否適當」與官方答案 B 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「回顧測試意義及方法」，正確結論應以「VaR 模型低估市場風險，應重新檢討模型假設」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-33",
    "concepts": [
      {
        "conceptId": "stat-08-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-34": {
    "id": "futures-115Q2-futures-risk-34",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 34,
    "label": "115 2 34",
    "stem": "某金融機構估計某投資組合之 1 日 99% VaR 為 50 萬元，1 日 99% Expected Shortfall 為 65 萬元。若假設每日損益相互獨立且服從相同分布，則 100 日之 99% VaR 及 99% Expected Shortfall 最接近下列何者？",
    "options": [
      "VaR＝500 萬元；ES＝650 萬元",
      "VaR＝500 萬元；ES＝6,500 萬元",
      "VaR＝5,000 萬元；ES＝650 萬元",
      "VaR＝5,000 萬元；ES＝6,500 萬元"
    ],
    "answer": [
      "A"
    ],
    "explanation": {
      "summary": "本題考「風險值」。掌握 VaR 的定義、參數、期間與信賴水準轉換、限制與 Expected Shortfall。 官方答案為 A。",
      "options": {
        "A": "正確。A「VaR＝500 萬元；ES＝650 萬元」符合「風險值」的判斷；VaR 參數：信賴水準、持有期間、期間轉換。 官方答案包含 A。",
        "B": "不正確。B「VaR＝500 萬元；ES＝6,500 萬元」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「VaR＝500 萬元；ES＝650 萬元」為準。",
        "C": "不正確。C「VaR＝5,000 萬元；ES＝650 萬元」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「VaR＝500 萬元；ES＝650 萬元」為準。",
        "D": "不正確。D「VaR＝5,000 萬元；ES＝6,500 萬元」與官方答案 A 不符；此選項混淆了主體、條件或效果，與本題的判斷不符。 依「風險值」，正確結論應以「VaR＝500 萬元；ES＝650 萬元」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-34",
    "concepts": [
      {
        "conceptId": "stat-07-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-02",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-35": {
    "id": "futures-115Q2-futures-risk-35",
    "type": "choice",
    "kind": "",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 35,
    "label": "115 2 35",
    "stem": "某資產今日報酬率為 3.33%，昨日估計之每日波動率為 1.5%。若採用 EWMA(Exponentially Weighted Moving Average)模型(λ＝0.94)更新波動率，則明日估計之每日波動率最接近下列何者？",
    "options": [
      "約為 1.33%，略低於昨日估計值",
      "約為 1.67%，略高於昨日估計值",
      "1.50%，因單一觀測值不影響 EWMA 的估計結果",
      "1.50%，因λ接近 1，故波動率維持不變"
    ],
    "answer": [
      "B"
    ],
    "explanation": {
      "summary": "本題考「期貨契約風險計算」。掌握期貨線性損益、保證金、基差、避險比率與期貨部位 VaR 的計算。 官方答案為 B。",
      "options": {
        "A": "不正確。A「約為 1.33%，略低於昨日估計值」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「約為 1.67%，略高於昨日估計值」為準。",
        "B": "正確。B「約為 1.67%，略高於昨日估計值」符合「期貨契約風險計算」的判斷；期貨損益是線性，先算價格差再乘乘數與口數。 官方答案包含 B。",
        "C": "不正確。C「1.50%，因單一觀測值不影響 EWMA 的估計結果」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「約為 1.67%，略高於昨日估計值」為準。",
        "D": "不正確。D「1.50%，因λ接近 1，故波動率維持不變」與官方答案 B 不符；此選項的數值不是依題意與公式計算出的結果。 依「期貨契約風險計算」，正確結論應以「約為 1.67%，略高於昨日估計值」為準。"
      }
    },
    "href": "#/past-exams?question=futures-115Q2-futures-risk-35",
    "concepts": [
      {
        "conceptId": "stat-11-03",
        "role": "core"
      }
    ]
  },
  "futures-115Q2-futures-risk-written-3": {
    "id": "futures-115Q2-futures-risk-written-3",
    "type": "written",
    "kind": "計算題",
    "subject": "futures-risk",
    "year": 115,
    "session": 2,
    "number": 3,
    "label": "115 2 3",
    "stem": "某銀行持有市值 5 億元之債券投資組合，修正存續期間(Modified Duration)為 6。銀行擬利用 10 年期公債期貨避險。已知可交割債券之修正存續期間為 8，每口期貨契約價值為 100 萬元。若市場利率立即上升 1%，請估計避險前投資組合之價值變動？（5 分）並計算最適避險口數？ （5 分）",
    "options": [],
    "answer": [
      "避險前債券組合價值變動 \\(\\Delta V=-D_{mod}\\times V\\times\\Delta y=-6\\times500,000,000\\times1\\%=-30,000,000\\) 元，即利率上升 1% 約損失 3,000 萬元。",
      "最適避險口數 \\(N=(D_p\\times V_p)/(D_f\\times V_f)=(6\\times500,000,000)/(8\\times1,000,000)=375\\) 口，應賣出 375 口公債期貨。",
      "避險後，債券現貨損失約 -3,000 萬元，期貨空頭在利率上升時獲利約 \\(375\\times8\\times1,000,000\\times1\\%=30,000,000\\) 元，兩者大致抵銷。實務上仍需考慮最便宜可交割債券的轉換因子、基差、保證金與殖利率曲線非平行移動。"
    ],
    "explanation": null,
    "href": "#/past-exams/written?question=futures-115Q2-futures-risk-written-3",
    "concepts": [
      {
        "conceptId": "stat-05-01",
        "role": "supporting"
      },
      {
        "conceptId": "stat-12-01",
        "role": "core"
      }
    ]
  }
};
