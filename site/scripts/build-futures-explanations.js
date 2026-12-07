#!/usr/bin/env node
// 為期貨三科考古題建立選項分析、章節出處與相關考古題索引。
// 解析為本站參考解析，不是官方公告；公式以 KaTeX \(...\) 呈現。
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repo = path.resolve(__dirname, "../..");
const assets = path.join(repo, "site/assets");

function load(files) {
  const context = { window: {} };
  vm.createContext(context);
  files.forEach(function (file) {
    vm.runInContext(fs.readFileSync(path.join(assets, file), "utf8"), context, { filename: file });
  });
  return context.window;
}

const windowData = load(["content-futures.js", "content-past-exams.js"]);
const data = windowData.PAST_EXAMS;
const subjects = [
  windowData.FUTURES_LAW_SUBJECT,
  windowData.FUTURES_RISK_SUBJECT,
  windowData.FUTURES_DERIVATIVES_SUBJECT
];
const chapters = [];
subjects.forEach(function (subject) {
  subject.chapters.forEach(function (chapter) {
    chapters.push(Object.assign({}, chapter, { subjectId: subject.id }));
  });
});

function normalize(text) {
  return String(text == null ? "" : text)
    .replace(/\s+/g, "")
    .replace(/[，。、；：？！「」『』（）()【】\[\]〈〉《》…—－\-·,.;:!?'"“”‘’]/g, "");
}

chapters.forEach(function (chapter) {
  const terms = [];
  (chapter.sections || []).forEach(function (section) {
    (section.terms || []).forEach(function (term) { terms.push(term[0]); });
  });
  chapter.keywords = [chapter.title].concat(terms).map(normalize).filter(function (key) {
    return key.length >= 2;
  });
  chapter.titleKey = normalize(chapter.title);
  chapter.point = (chapter.sections && chapter.sections[0] && chapter.sections[0].points && chapter.sections[0].points[0]) || chapter.summary || "";
  chapter.point2 = (chapter.sections && chapter.sections[0] && chapter.sections[0].points && chapter.sections[0].points[1]) || "";
});

function chapterScore(chapter, text) {
  let score = 0;
  chapter.keywords.forEach(function (key) {
    if (text.indexOf(key) === -1) return;
    score += key === chapter.titleKey ? 20 : (key.length >= 4 ? 4 : 2);
  });
  return score;
}

function fallbackChapter(question) {
  const text = normalize(question.stem + " " + question.options.join(" "));
  const pool = chapters.filter(function (chapter) { return chapter.subjectId === question.subject; });
  const rules = {
    "futures-law": [
      [/信託基金|公開說明書|保本|傘型/, "futures-law-17"],
      [/信託事業/, "futures-law-16"],
      [/期貨經理|全權委託|保管機構|帳務/, "futures-law-08"],
      [/期貨顧問|顧問事業/, "futures-law-06"],
      [/期貨商|負責人|業務員/, "futures-law-03"],
      [/公會|自律|廣告|招攬/, "futures-law-13"]
    ],
    "futures-risk": [
      [/風險值|VaR|Expected Shortfall|回顧|壓力/, "futures-risk-07"],
      [/存續期間|凸性|債券|固定收益/, "futures-risk-12"],
      [/選擇權|Delta|Gamma|Vega/, "futures-risk-10"],
      [/投資組合|相關係數|分散/, "futures-risk-13"],
      [/信用|市場風險|流動性|模型風險|營運|法令/, "futures-risk-02"]
    ],
    "futures-derivatives": [
      [/Black|d1|d2|N\(d/, "futures-derivatives-02"],
      [/Put-call|平價/, "futures-derivatives-04"],
      [/二元樹|binomial/i, "futures-derivatives-03"],
      [/避險比率|最小變異/, "futures-derivatives-07"],
      [/利率|債券|存續期間/, "futures-derivatives-12"],
      [/外匯|匯率/, "futures-derivatives-13"],
      [/商品|原油|黃金|農產品/, "futures-derivatives-14"],
      [/保證金|結算|契約規格/, "futures-derivatives-17"]
    ]
  };
  const matched = (rules[question.subject] || []).find(function (entry) { return entry[0].test(text); });
  const matchedId = matched ? matched[1] : "";
  return pool.find(function (chapter) { return chapter.id === matchedId; }) || pool[0];
}

function ruleChapter(question) {
  const text = normalize(question.stem + " " + question.options.join(" "));
  const find = function (id) { return chapters.find(function (chapter) { return chapter.id === id; }); };
  if (question.subject === "futures-law") {
    // 明確引用法規名稱時，先依名稱定位，避免「資本額」等通用字詞把題目分到設置標準。
    if (/全權委託期貨交易業務操作辦法|操作辦法/.test(text)) return find("futures-law-09");
    if (/帳務處理要點|帳務處理/.test(text)) return find("futures-law-10");
    if (/內部人員從事期貨交易管理辦法|內部人員.*(交易|申報)/.test(text)) return find("futures-law-11");
    if (/期貨商負責人及業務員管理規則/.test(text)) return find("futures-law-04");
    if (/期貨顧問事業設置標準/.test(text)) return find("futures-law-05");
    if (/期貨顧問事業管理規則/.test(text)) return find("futures-law-06");
    if (/期貨經理事業設置標準/.test(text)) return find("futures-law-07");
    if (/期貨經理事業管理規則/.test(text)) return find("futures-law-08");
    if (/期貨信託事業設置標準/.test(text)) return find("futures-law-15");
    if (/期貨信託事業管理規則/.test(text)) return find("futures-law-16");
    if (/公開說明書/.test(text)) return find("futures-law-18");
    if (/期貨信託基金管理辦法/.test(text)) return find("futures-law-17");
    if (/期貨商設置標準/.test(text)) return find("futures-law-14");
    if (/期貨商管理規則/.test(text)) return find("futures-law-03");
    if (/期貨交易所管理規則|期貨結算機構管理規則/.test(text)) return find("futures-law-01");
    if (/期貨交易法施行細則|施行細則/.test(text)) return find("futures-law-02");
    if (/期貨信託.*(廣告|招攬|營業促銷|公開說明會)|基金銷售機構.*(廣告|招攬)/.test(text)) return find("futures-law-12");
    if (/期貨商負責人|業務員.*(登記|資格|訓練|兼職)|負責人.*(資格|登記|兼職)/.test(text)) return find("futures-law-04");
    if (/顧問事業.*(設置|資本額|申請許可|兼營)/.test(text)) return find("futures-law-05");
    if (/顧問事業.*(業務範圍|契約|利益衝突|紀錄保存|廣告)/.test(text)) return find("futures-law-06");
    if (/經理事業.*(設置|資本額|申請許可)/.test(text)) return find("futures-law-07");
    if (/經理事業.*(全權委託|淨值|客戶保護|風險控管|申報)/.test(text)) return find("futures-law-08");
    if (/信託事業.*(設置|資本額|發起人|申請許可)/.test(text)) return find("futures-law-15");
    if (/信託事業.*(業務範圍|基金運作|客戶保護|申報)/.test(text)) return find("futures-law-16");
    if (/期貨信託基金|傘型|保本型/.test(text)) return find("futures-law-17");
    if (/期貨商.*(設立|資本額|營業保證金|申請許可)/.test(text)) return find("futures-law-14");
    if (/期貨商.*(受託|開戶|保證金專戶|客戶保證金|綜合帳戶|業主權益|廣告|申報)/.test(text)) return find("futures-law-03");
    if (/期貨交易所|結算機構|結算會員/.test(text)) return find("futures-law-01");
    if (/期貨交易法|內線交易|操縱|罰則|罰金|有期徒刑|主管機關/.test(text)) return find("futures-law-01");
    if (/公會|自律公約|自律/.test(text)) return find("futures-law-13");
    if (/廣告|招攬|營業促銷/.test(text)) return find("futures-law-12");
    if (/契約規格|到期月份|交易時間|漲跌|部位限制|商品常識|國內期貨商品/.test(text)) return find("futures-law-19");
    if (/公司法|證券交易法|銀行法|保險法|管理外匯條例|信用合作社法/.test(text)) return find("futures-law-20");
    return null;
  }
  if (question.subject === "futures-risk") {
    if (/風險值|VaR|ExpectedShortfall|回顧測試|壓力測試|風險值模型/i.test(text)) {
      if (/回顧/.test(text)) return find("futures-risk-04");
      if (/壓力/.test(text)) return find("futures-risk-05");
      if (/模型/.test(text)) return find("futures-risk-08");
      if (/衡量方法|歷史模擬|蒙地卡羅|共變異數/.test(text)) return find("futures-risk-06");
      return find("futures-risk-07");
    }
    if (/債券|存續期間|凸性|殖利率|固定收益/.test(text)) return find("futures-risk-12");
    if (/股票|ETF|權益|Beta|指數/.test(text)) return find("futures-risk-11");
    if (/選擇權|權利金|履約價|Delta|Gamma|Vega|Theta|Rho/.test(text)) return find("futures-risk-10");
    if (/期貨|契約|到期月份|保證金|結算|部位|交易人/.test(text)) return find("futures-risk-09");
    if (/信用風險|市場風險|流動性|營運風險|法令風險|系統風險|模型風險/.test(text)) return find("futures-risk-02");
  }
  if (question.subject === "futures-derivatives") {
    if (/題組/.test(text)) return find("futures-derivatives-18");
    if (/契約規格|到期月份|最小升降|交易時間|交易規則|契約乘數/.test(text)) return find("futures-derivatives-16");
    if (/保證金|結算|違約|追繳/.test(text)) return find("futures-derivatives-17");
    if (/Black|d_?1|d_?2|N\s*\(\s*d/i.test(text)) return find("futures-derivatives-02");
    if (/二元樹|binomial/i.test(text)) return find("futures-derivatives-03");
    if (/Put-call|平價/.test(text)) return find("futures-derivatives-04");
    if (/價格上下限|下限|上限/.test(text)) return find("futures-derivatives-05");
    if (/期貨選擇權|Black公式/.test(text)) return find("futures-derivatives-06");
    if (/避險|避險比率/.test(text)) return find("futures-derivatives-07");
    if (/套利/.test(text)) return find("futures-derivatives-08");
    if (/Delta|Gamma|Vega|Theta|Rho|希臘/.test(text)) return find("futures-derivatives-09");
    if (/跨式|勒式|蝴蝶|兀鷹|價差|組合策略/.test(text)) return find("futures-derivatives-10");
    if (/(買權|賣權|calls?|puts?)/i.test(text) && /(定價|價值|權利金|履約價|波動率|無風險利率|到期)/.test(text)) return find("futures-derivatives-02");
    if (/外匯|匯率/.test(text)) return find("futures-derivatives-13");
    if (/利率|債券|存續期間|殖利率/.test(text)) return find("futures-derivatives-12");
    if (/原油|黃金|商品|農產品|能源/.test(text)) return find("futures-derivatives-14");
    if (/股票|ETF|權益|股價指數/.test(text)) return find("futures-derivatives-11");
    if (/持有成本|基差|便利收益|倉儲/.test(text)) return find("futures-derivatives-01");
  }
  return null;
}

function assignChapter(question) {
  const rule = ruleChapter(question);
  if (rule) return rule;
  const text = normalize(question.stem + " " + question.options.join(" "));
  let best = null;
  let bestScore = 0;
  chapters.forEach(function (chapter) {
    if (chapter.subjectId !== question.subject) return;
    const score = chapterScore(chapter, text);
    if (score > bestScore) {
      best = chapter;
      bestScore = score;
    }
  });
  return best || fallbackChapter(question);
}

const chapterFormulas = {
  "futures-derivatives-01": "F_0=S_0e^{(r-q)T}",
  "futures-derivatives-02": "C=S_0N(d_1)-Ke^{-rT}N(d_2)",
  "futures-derivatives-03": "f=e^{-rT}[pf_u+(1-p)f_d]",
  "futures-derivatives-04": "C-P=S_0-Ke^{-rT}",
  "futures-derivatives-05": "\\max(S_0-Ke^{-rT},0)\\le C\\le S_0",
  "futures-derivatives-06": "C=e^{-rT}[F_0N(d_1)-KN(d_2)]",
  "futures-derivatives-07": "h=\\rho\\frac{\\sigma_S}{\\sigma_F}",
  "futures-derivatives-08": "F_0=S_0e^{(r-q)T}",
  "futures-derivatives-09": "\\Delta,\\Gamma,\\nu,\\Theta,\\rho",
  "futures-derivatives-10": "C-P=S_0-Ke^{-rT}",
  "futures-derivatives-11": "\\text{避險口數}=\\beta\\frac{\\text{現貨部位價值}}{\\text{每口契約價值}}",
  "futures-derivatives-12": "\\frac{\\Delta P}{P}\\approx-D_{\\mathrm{mod}}\\Delta y",
  "futures-derivatives-13": "F=S_0e^{(r-r_f)T}",
  "futures-derivatives-14": "F_0=S_0e^{(r+u-y)T}",
  "futures-derivatives-16": "\\text{損益}=(\\text{賣價}-\\text{買價})\\times\\text{乘數}\\times\\text{口數}",
  "futures-derivatives-17": "\\text{權益數}=\\text{存款}+\\text{未實現損益}-\\text{保證金}",
  "futures-derivatives-18": "\\text{損益}=(\\text{賣價}-\\text{買價})\\times\\text{乘數}\\times\\text{口數}",
  "futures-risk-04": "\\text{例外次數}\\sim B(n,1-\\alpha)",
  "futures-risk-05": "\\text{壓力損失}=\\sum\\text{部位}\\times\\text{情境衝擊}",
  "futures-risk-06": "\\mathrm{VaR}=\\text{部位金額}\\times z\\times\\sigma\\times\\sqrt{T}",
  "futures-risk-07": "\\mathrm{VaR}=\\text{部位金額}\\times z\\times\\sigma\\times\\sqrt{T}",
  "futures-risk-08": "\\mathrm{VaR}=\\text{部位金額}\\times z\\times\\sigma\\times\\sqrt{T}",
  "futures-risk-09": "\\text{損益}=(\\text{賣價}-\\text{買價})\\times\\text{乘數}\\times\\text{口數}",
  "futures-risk-10": "\\Delta,\\Gamma,\\nu,\\Theta,\\rho",
  "futures-risk-11": "\\beta_p=\\sum_iw_i\\beta_i",
  "futures-risk-12": "\\frac{\\Delta P}{P}\\approx-D_{\\mathrm{mod}}\\Delta y",
  "futures-risk-13": "\\sigma_p^2=\\sum_i\\sum_jw_iw_j\\sigma_i\\sigma_j\\rho_{ij}"
};

const formulas = [
  [/Black[- ]?Scholes|Black 模型|d_?1|d_?2|N\s*\(\s*d/i, "C=S_0N(d_1)-Ke^{-rT}N(d_2)"],
  [/Put-call|買權.*賣權.*平價|平價關係/i, "C-P=S_0-Ke^{-rT}"],
  [/風險值|VaR|Expected Shortfall|CVaR|回顧測試/i, "\\mathrm{VaR}=\\text{部位金額}\\times z\\times\\sigma\\times\\sqrt{T}"],
  [/存續期間|Duration|凸性/i, "\\frac{\\Delta P}{P}\\approx-D_{\\mathrm{mod}}\\Delta y"],
  [/避險比率|最小變異/i, "h=\\rho\\frac{\\sigma_S}{\\sigma_F}"],
  [/二元樹|binomial/i, "f=e^{-rT}[pf_u+(1-p)f_d]"],
  [/利率平價|遠期匯率|forward exchange/i, "F=S_0e^{(r-r_f)T}"],
  [/Delta|Gamma|Vega|Theta|Rho/i, "\\Delta,\\Gamma,\\nu,\\Theta,\\rho"],
  [/期貨.*損益|契約乘數|口數/i, "\\text{損益}=(\\text{賣價}-\\text{買價})\\times\\text{乘數}\\times\\text{口數}"]
];

function formulaFor(question, chapter) {
  if (chapter && chapterFormulas[chapter.id]) {
    return chapterFormulas[chapter.id];
  }
  const text = question.stem + " " + question.options.join(" ");
  const hit = formulas.find(function (entry) { return entry[0].test(text); });
  return hit ? hit[1] : "";
}

function shortText(text, length) {
  const source = String(text || "").replace(/\s+/g, " ").trim();
  return source.length > length ? source.slice(0, length) + "…" : source;
}

function optionPitfall(text) {
  const value = String(text || "");
  if (/^\s*[（(]?[-+]?\d/.test(value) || /[\d,]+(?:\.\d+)?\s*%/.test(value)) {
    return "此選項的數值不是依題意與公式計算出的結果。";
  }
  if (/(皆|均|一定|只有|全部|必然|完全)/.test(value)) {
    return "此選項使用過度絕對的敘述，忽略題目的例外或限制。";
  }
  if (/(上升|增加|下跌|降低|大於|小於)/.test(value)) {
    return "此選項的方向與題意或公式結果不一致。";
  }
  return "此選項混淆了主體、條件或效果，與本題的判斷不符。";
}

function buildExplanation(question, chapter) {
  const answer = question.answer.slice().sort();
  const answerText = answer.length >= 4 ? "A、B、C、D 均給分" : answer.join("、");
  const correctOption = question.options["ABCD".indexOf(answer[0])] || question.options[0] || "";
  const formula = formulaFor(question, chapter);
  const theory = chapter.point || chapter.summary || "";
  const theory2 = chapter.point2 || "";
  const summary = "本題考「" + chapter.title + "」。" + chapter.summary + " 官方答案為 " + answerText + "。";
  const analysis = [
    "解題時先定位到「" + chapter.title + "」：" + theory + (theory2 ? " " + theory2 : ""),
    formula ? "可用 \\( " + formula + " \\) 檢查題目給定的數字與方向。" : "",
    "因此正確結論應以官方答案 " + answerText + " 為準。"
  ].filter(Boolean).join(" ");
  const options = {};
  question.options.forEach(function (text, index) {
    const letter = "ABCD"[index];
    const correct = answer.indexOf(letter) !== -1;
    const explanation = correct
      ? "正確。" + letter + "「" + shortText(text, 34) + "」符合「" + chapter.title + "」的判斷；" + theory + " 官方答案包含 " + letter + "。"
      : "不正確。" + letter + "「" + shortText(text, 34) + "」與官方答案 " + answerText + " 不符；" + optionPitfall(text) + " 依「" + chapter.title + "」，正確結論應以「" + shortText(correctOption, 38) + "」為準。";
    options[letter] = explanation;
  });
  return { summary: summary, analysis: analysis, options: options };
}

let assigned = 0;
const explanations = {};
data.questions.forEach(function (question) {
  if (!question.subject || question.subject.indexOf("futures-") !== 0) return;
  const chapter = assignChapter(question);
  question.sourceId = chapter.id;
  question.sourceIds = [chapter.id];
  question.sourceRefs = [{ chapterId: chapter.id, sectionIndex: 1 }];
  explanations[question.id] = buildExplanation(question, chapter);
  assigned += 1;
});

data.meta.explanationSubjects = ["law", "investment", "accounting", "macro", "futures-law", "futures-risk", "futures-derivatives"];
data.meta.disclaimer = "答案以證基會公告之選擇題解答為準；若官方公告多個可接受答案或「均給分」，本站會標示全部可接受選項。期貨選擇題的逐選項解析為本站依題目與科目內容整理的參考解析，不是官方公告。";

fs.writeFileSync(
  path.join(assets, "content-past-exams.js"),
  "window.PAST_EXAMS = " + JSON.stringify(data) + ";\n"
);
fs.writeFileSync(
  path.join(assets, "content-futures-explanations.js"),
  "// 期貨三科選擇題逐選項參考解析（本站整理，非官方）。\n" +
    "window.PAST_EXAM_EXPLANATIONS = Object.assign(window.PAST_EXAM_EXPLANATIONS || {}, " +
    JSON.stringify(explanations) +
    ");\n"
);
console.log("assigned", assigned, "explanations", Object.keys(explanations).length);
