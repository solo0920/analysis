#!/usr/bin/env node
// 將期貨三科 105–115 年申論／計算題併入考古題資料庫。
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const repo = path.resolve(__dirname, "../..");
const assets = path.join(repo, "site/assets");
const dataDir = path.join(repo, "site/scripts/data");

function load(file, key) {
  const context = { window: {} };
  vm.createContext(context);
  vm.runInContext(fs.readFileSync(path.join(assets, file), "utf8"), context, { filename: file });
  return context.window[key];
}

const existing = load("content-past-exams-written.js", "PAST_EXAMS_WRITTEN");
const questions = JSON.parse(fs.readFileSync(path.join(dataDir, "futures-written-questions.json"), "utf8"));
const answers = JSON.parse(fs.readFileSync(path.join(dataDir, "futures-written-answers.json"), "utf8"));
const subjectOrder = ["futures-law", "futures-risk", "futures-derivatives"];

const securities = (Array.isArray(existing.questions) ? existing.questions : []).filter(function (question) {
  return String(question.id).indexOf("futures-") !== 0;
});
if (securities.length !== 348) {
  throw new Error("既有證券申論題應為 348 題，目前 " + securities.length);
}
if (questions.length !== 297) {
  throw new Error("期貨申論題應為 297 題，目前 " + questions.length);
}

const missing = questions.filter(function (question) {
  return !Array.isArray(answers[question.id]) || !answers[question.id].length;
});
if (missing.length) {
  throw new Error("缺少期貨申論題參考解答：" + missing.map(function (question) { return question.id; }).join("、"));
}

const superscriptMap = { "⁰": "^0", "¹": "^1", "²": "^2", "³": "^3", "⁴": "^4", "⁵": "^5", "⁶": "^6", "⁷": "^7", "⁸": "^8", "⁹": "^9" };
const subscriptMap = { "₀": "_0", "₁": "_1", "₂": "_2", "₃": "_3", "₄": "_4", "₅": "_5", "₆": "_6", "₇": "_7", "₈": "_8", "₉": "_9" };
const simplifiedMap = {
  "国": "國", "经": "經", "济": "濟", "与": "與", "为": "為", "这": "這", "说": "說", "时": "時",
  "间": "間", "发": "發", "现": "現", "实": "實", "体": "體", "关": "關", "风": "風", "险": "險",
  "资": "資", "产": "產", "负": "負", "债": "債", "银": "銀", "货": "貨", "币": "幣", "财": "財",
  "税": "稅", "价": "價", "额": "額", "总": "總", "结": "結", "构": "構", "变": "變", "动": "動",
  "边": "邊", "际": "際", "弹": "彈", "预": "預", "竞": "競", "争": "爭", "垄": "壟", "断": "斷",
  "规": "規", "报": "報", "劳": "勞", "厂": "廠", "业": "業", "销": "銷", "费": "費", "储": "儲",
  "贷": "貸", "汇": "匯", "数": "數", "据": "據", "统": "統", "计": "計", "图": "圖", "键": "鍵",
  "词": "詞", "页": "頁", "导": "導", "设": "設", "题": "題", "复": "復", "习": "習", "会": "會",
  "学": "學", "务": "務", "项": "項", "响": "響", "丰": "豐", "验": "驗", "检": "檢", "测": "測",
  "试": "試", "评": "評", "类": "類", "并": "並", "对": "對", "认": "認", "确": "確", "监": "監",
  "审": "審", "称": "稱", "损": "損", "换": "換", "权": "權", "条": "條", "来": "來", "极": "極",
  "样": "樣", "档": "檔", "楼": "樓", "历": "歷", "残": "殘", "毕": "畢", "气": "氣", "汉": "漢",
  "温": "溫", "湾": "灣", "满": "滿", "热": "熱", "爱": "愛", "状": "狀", "独": "獨", "狭": "狹",
  "获": "獲", "环": "環", "齐": "齊", "长": "長", "门": "門", "问": "問", "闻": "聞", "队": "隊",
  "阳": "陽", "阴": "陰", "随": "隨", "隐": "隱", "难": "難", "顶": "頂", "顺": "順", "须": "須",
  "飞": "飛", "饭": "飯", "饮": "飲", "马": "馬", "鱼": "魚", "鸟": "鳥", "鸡": "雞", "鸭": "鴨",
  "鹰": "鷹", "麦": "麥", "黄": "黃", "龙": "龍", "车": "車", "转": "轉", "轮": "輪", "软": "軟",
  "轻": "輕", "载": "載", "较": "較", "辅": "輔", "辆": "輛", "输": "輸", "达": "達", "过": "過",
  "运": "運", "进": "進", "远": "遠", "违": "違", "连": "連", "迟": "遲", "选": "選", "递": "遞",
  "遗": "遺", "逻": "邏"
};

function cleanAnswerText(text) {
  let value = String(text == null ? "" : text).replace(/\r\n?/g, "\n");
  value = Array.from(value).map(function (char) {
    const code = char.codePointAt(0);
    if (code >= 0x1D400 && code <= 0x1D7FF) {
      return char.normalize("NFKC");
    }
    if (char === "\u0302") {
      return "";
    }
    if (superscriptMap[char]) return superscriptMap[char];
    if (subscriptMap[char]) return subscriptMap[char];
    return char;
  }).join("");
  value = value.replace(/[国经济与为这说时间发现实体关风险资产负债银货币财税价额总结构变动边际弹预竞争垄断规报劳厂产业销费储贷汇数据统计图关键词页导设题复习资会计学务项响丰验检测试评类并对认确监审称损换据数权条来极样档检楼历残毕气汉济温湾满热爱状独狭获环齐长门问间闻队阳阴际随隐难顶顺须飞饭饮马鱼鸟鸡鸭鹰麦黄龙车转轮软轻载较辅辆输边达过运进远违连迟选递遗逻]/g, function (char) {
    return simplifiedMap[char] || char;
  });
  value = value.replace(/\\mathrm\{Cov\}/g, "\\operatorname{Cov}").replace(/\\mathrm\{Var\}/g, "\\operatorname{Var}");
  return value.replace(/\*\*/g, "").replace(/__/g, "").split("\n").map(function (line) {
    return line.replace(/[ \t]+$/g, "");
  }).join("\n").trim();
}

function cleanAnswer(answer) {
  const blocks = answer.map(cleanAnswerText).filter(Boolean);
  return blocks;
}

function cleanStemText(text) {
  return String(text == null ? "" : text)
    .replace(/\uF03D/g, "=")
    .replace(/\uF02D/g, "-")
    .replace(/\uF02B/g, "+")
    .replace(/\uF0CD/g, "×")
    .replace(/\uF0B4/g, "×")
    .replace(/\uF02F/g, "/");
}

const futures = questions.map(function (question) {
  const answer = cleanAnswer(answers[question.id]);
  if (!answer.length) {
    throw new Error("期貨申論題參考解答為空：" + question.id);
  }
  return {
    id: question.id,
    sessionId: question.sessionId,
    year: question.year,
    session: question.session,
    subject: question.subject,
    number: question.number,
    stem: cleanStemText(question.stem).trim(),
    sourceIds: question.sourceIds,
    kind: question.kind,
    answer: answer,
    answerType: "reference",
    note: "本站參考解答（非官方）"
  };
}).sort(function (a, b) {
  return a.year - b.year ||
    a.session - b.session ||
    subjectOrder.indexOf(a.subject) - subjectOrder.indexOf(b.subject) ||
    a.number - b.number;
});

const all = securities.concat(futures);
const meta = Object.assign({}, existing.meta, {
  title: "證券投資分析人員與期貨交易分析人員 105–115 年計算與申論題",
  updated: "2026-12-07",
  sessionCount: 62,
  questionCount: all.length,
  subjects: ["law", "investment", "accounting", "macro", "futures-law", "futures-risk", "futures-derivatives"],
  years: [105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115],
  scopeNote: "收錄 105–115 年共 62 次考試、七個專業科目共 " + all.length + " 題計算與申論題；證券四科為 107–115 年、期貨三科為 105–115 年，全部提供本站參考解答。",
  sourceNote: "題目取自證基會公告之歷屆試題 PDF；官方解答 PDF 只有選擇題答案，計算／申論題沒有官方公告解答。證券四科沿用既有參考解答；期貨三科參考解答為本站依題意、章節知識與公式整理。",
  answerReview: "證券四科 348 題已逐題檢核；期貨三科 297 題已逐題建立參考解答並標示非官方，尚待與原始試卷逐題全文覆核。"
});

fs.writeFileSync(
  path.join(assets, "content-past-exams-written.js"),
  "window.PAST_EXAMS_WRITTEN = " + JSON.stringify({ meta: meta, questions: all }) + ";\n"
);
console.log("merged written questions", all.length, "（證券", securities.length, "、期貨", futures.length, "）");
