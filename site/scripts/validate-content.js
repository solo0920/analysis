#!/usr/bin/env node
/* 內容驗證：確認三個科目各自依來源目錄建構，且章節沒有互相混用。
   使用方式：node site/scripts/validate-content.js */

"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "..", "..");
const siteDir = path.join(root, "site");
const failures = [];
const checks = [];

let katex = null;
try {
  katex = require(path.join(siteDir, "assets", "katex", "katex.min.js"));
} catch (error) {
  katex = null;
}

function check(condition, message) {
  checks.push({ ok: Boolean(condition), message: message });
  if (!condition) {
    failures.push(message);
  }
}

function read(relativePath) {
  return fs.readFileSync(path.join(root, relativePath), "utf8");
}

const partLabelPattern = /第\s*[0-9０-９一二三四五六七八九十百]+\s*篇/;
const partLabelFiles = fs.readdirSync(path.join(siteDir, "assets"))
  .filter(function (file) { return /^content.*\.js$/.test(file) || file === "app.js"; })
  .map(function (file) { return "site/assets/" + file; });
check(!partLabelPattern.test(partLabelFiles.map(read).join("\n")), "網站內容不得再出現「第 X 篇」");

const unicodeMathPattern = /[\u2070-\u2079\u2080-\u2089\u00b2\u00b3\u00b9\u2090-\u209c]/;
const rawMathOperatorPattern = /(?<!operatorname\{)(?<![A-Za-z])(?:Cov|Var)(?![A-Za-z])/;
const rawVariableDigitPattern = /(?<![_^\\A-Za-z{])(?:[A-Za-zσβρλμπΔΣ][0-9]+|(?:Cov|Var)[0-9]+)(?![0-9])/;
const overEscapedOperatorPattern = /(?<!\\)\\\\operatorname/;
const repeatedEscapeOperatorPattern = /(?<!\\)\\\\\\\\operatorname/;
let inlineMathCount = 0;
let displayMathCount = 0;

function stripMathSegments(text) {
  return String(text == null ? "" : text)
    .replace(/\\\[[\s\S]*?\\\]/g, "")
    .replace(/\\\([\s\S]*?\\\)/g, "");
}

function extractMathSegments(text) {
  const source = String(text == null ? "" : text);
  const segments = [];
  const pattern = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;
  let match;
  while ((match = pattern.exec(source)) !== null) {
    segments.push({ display: Boolean(match[2]), tex: match[1] || match[2] });
  }
  return segments;
}

function checkRenderedMath(text, label) {
  const source = String(text == null ? "" : text);
  const plain = stripMathSegments(source);
  check(!unicodeMathPattern.test(plain), label + " 的純文字數學不應使用 Unicode 上下標，請改用 KaTeX");
  extractMathSegments(source).forEach(function (segment) {
    if (segment.display) {
      displayMathCount += 1;
    } else {
      inlineMathCount += 1;
    }
    check(!unicodeMathPattern.test(segment.tex), label + " 的 TeX 不應含 Unicode 上下標");
    check(!rawMathOperatorPattern.test(segment.tex), label + " 的 TeX 應使用 \\operatorname{Cov}／\\operatorname{Var}");
    check(!rawVariableDigitPattern.test(segment.tex), label + " 的變數數字下標應使用 _，例如 P_0、D_1");
    check(!overEscapedOperatorPattern.test(segment.tex) && !repeatedEscapeOperatorPattern.test(segment.tex), label + " 的 TeX 含重複跳脫的反斜線");
    if (katex) {
      try {
        katex.renderToString(segment.tex, {
          displayMode: segment.display,
          throwOnError: true,
          strict: "ignore",
          trust: false
        });
      } catch (error) {
        check(false, label + " 的 KaTeX 無法編譯：" + error.message);
      }
    }
  });
}

const diagramFiles = [
  "diagrams-macro.js",
  "diagrams-macro-2.js",
  "diagrams-macro-3.js",
  "diagrams-macro-4.js",
  "diagrams-macro-5.js"
];
const investmentDiagramFiles = ["diagrams-investment.js"];
const accountingDiagramFiles = ["diagrams-accounting.js"];
const nobelDiagramFiles = ["diagrams-nobel.js"];
const mermaidFiles = ["diagrams-mermaid.js", "diagrams-mermaid-static.js"];

function loadContent() {
  const context = { window: {} };
  vm.createContext(context);
  ["content-macro.js", "content-macro-2.js", "content-macro-3.js", "content-macro-special.js", "content-macro-evolution.js", "content-investment.js", "content-investment-formulas.js", "content-investment-technical.js", "content-investment-chapter-formulas.js", "content-macro-formula-derivations.js", "content-investment-formula-derivations.js", "content-statistics-formula-derivations.js", "content-formula-references.js", "content-accounting.js", "content-accounting-2.js", "content-law.js", "content-futures.js", "content-law-articles.js", "content-futures-law-articles.js", "content-chapter-supplements.js", "content-exam-gap-supplements.js", "content-law-deepdive.js", "content-law-deepdive-2.js", "content-law-quickread.js", "content-formula-tex.js", "content-statistics.js", "content-statistics-formulas.js", "content-statistics-links.js", "content-statistics-exercises.js", "content-statistics-question-index.js", "content-macro-formulas.js", "content.js", "content-nobel.js", "content-macro-current.js", "content-exam-forecast.js", "content-exam-forecast-answers.js", "content-past-exam-stats.js", "content-past-exams-written.js", "content-written-layouts.js", "content-futures-written-layouts.js", "content-past-exams.js", "content-past-exam-search.js", "content-past-exams-explanations.js", "content-futures-explanations.js", "content-exam-solutions-115.js", "content-exam-solutions-114.js", "content-exam-solutions-113.js", "content-exam-solutions-112.js", "content-exam-solutions-111.js", "content-exam-solutions-110.js", "content-exam-solutions-109.js", "content-exam-solutions-108.js", "content-exam-solutions-107.js"].forEach(function (file) {
    const fullPath = path.join(siteDir, "assets", file);
    vm.runInContext(fs.readFileSync(fullPath, "utf8"), context, { filename: file });
  });
  diagramFiles.concat(investmentDiagramFiles, accountingDiagramFiles, nobelDiagramFiles, mermaidFiles).forEach(function (file) {
    const fullPath = path.join(siteDir, "assets", file);
    vm.runInContext(fs.readFileSync(fullPath, "utf8"), context, { filename: file });
  });
  return {
    content: context.window.EXAM_CONTENT,
    diagrams: context.window.MACRO_DIAGRAMS || {},
    investmentDiagrams: context.window.INVESTMENT_DIAGRAMS || {},
    accountingDiagrams: context.window.ACCOUNTING_DIAGRAMS || {},
    nobelData: context.window.NOBEL_DATA || { rows: [], groups: [], meta: {} },
    nobelDiagrams: context.window.NOBEL_DIAGRAMS || {},
    mermaidDiagrams: context.window.MERMAID_DIAGRAMS || {},
    mermaidStaticSvgs: context.window.MERMAID_STATIC_SVGS || {},
    mermaidRelated: context.window.MERMAID_RELATED || {},
    macroEvolution: context.window.MACRO_EVOLUTION || { meta: {}, stages: [] },
    macroSpecialGroups: context.window.MACRO_SPECIAL_GROUPS || [],
    macroSpecialCases: context.window.MACRO_SPECIAL_CASES || [],
    ratioFormulas: context.window.INVESTMENT_RATIO_FORMULAS || [],
    optionPriorities: context.window.INVESTMENT_OPTION_PRIORITIES || [],
    formulaLibrary: context.window.INVESTMENT_FORMULA_LIBRARY || { meta: {}, categories: [] },
    technicalIndicators: context.window.INVESTMENT_TECHNICAL_INDICATORS || { meta: {}, categories: [] },
    investmentChapterFormulaLibrary: context.window.INVESTMENT_CHAPTER_FORMULA_LIBRARY || { meta: {}, chapters: [] },
    formulaDerivations: context.window.FORMULA_DERIVATIONS || {},
    formulaReferences: context.window.FORMULA_REFERENCES || {},
    formulaDerivationReferences: context.window.FORMULA_DERIVATION_REFERENCES || {},
    formulaDerivationAliases: context.window.FORMULA_DERIVATION_ALIASES || {},
    lawArticles: context.window.LAW_ARTICLES || {},
    futuresLawArticles: context.window.FUTURES_LAW_ARTICLES || {},
    formulaTex: context.window.FORMULA_TEX || {},
    macroFormulaLibrary: context.window.MACRO_FORMULA_LIBRARY || { meta: {}, chapters: [] },
    statisticsConcepts: context.window.STATISTICS_CONCEPTS || [],
    statisticsFormulas: context.window.STATISTICS_FORMULAS || [],
    statisticsExercises: context.window.STATISTICS_EXERCISES || [],
    statQuestionLinks: context.window.STAT_QUESTION_LINKS || {},
    statQuestionIndex: context.window.STAT_QUESTION_INDEX || {},
    pastExams: context.window.PAST_EXAMS || { meta: {}, subjects: [], sessions: [], questions: [] },
    pastSearchIndex: Array.isArray(context.window.PAST_EXAM_SEARCH_INDEX) ? context.window.PAST_EXAM_SEARCH_INDEX : [],
    pastExamExplanations: context.window.PAST_EXAM_EXPLANATIONS || {},
    pastWritten: context.window.PAST_EXAMS_WRITTEN || { meta: {}, questions: [] },
    writtenLayouts: context.window.WRITTEN_LAYOUTS || {},
    examSolutions: Array.isArray(context.window.EXAM_SOLUTIONS) ? context.window.EXAM_SOLUTIONS : [],
    macroCurrent: context.window.MACRO_CURRENT_EVENTS || { meta: {}, events: [] },
    examForecast: context.window.EXAM_FORECAST || { meta: {}, directions: [], questions: [], integrated: [], formulas: { macro: [], investment: [], accounting: [], law: [] }, sensitivity: null, indicators: [], strategy: [] },
    examForecastAnswers: context.window.EXAM_FORECAST_ANSWERS || {},
    pastExamStats: context.window.PAST_EXAM_STATS || { practice: { total: 0, subjects: {}, chapters: {} }, written: { total: 0, subjects: {}, chapters: {} } }
  };
}

function parseMacroSource() {
  const lines = read("documents/gross_economics_contents.md").split(/\r?\n/);
  const parts = [];
  const chapters = [];
  let currentPart = null;

  lines.forEach(function (line) {
    const partMatch = line.match(/^\s*\\?# PART (\d+)\s+(.+)$/);
    if (partMatch) {
      currentPart = {
        number: Number(partMatch[1]),
        title: partMatch[2].trim(),
        page: ""
      };
      parts.push(currentPart);
      return;
    }

    const chapterMatch = line.match(/^## Chapter (\d+)\s+(.+?)（P\.\s*(\d+)）/);
    if (chapterMatch) {
      if (!currentPart) {
        throw new Error("總體經濟學章節出現在 Part 之外：" + line);
      }
      chapters.push({
        number: Number(chapterMatch[1]),
        title: chapterMatch[2].trim(),
        page: "P. " + chapterMatch[3],
        part: currentPart.number,
        partTitle: currentPart.title,
        sections: []
      });
      return;
    }

    const sectionMatch = line.match(/^\* (第\d+節 .+)$/);
    if (sectionMatch) {
      if (chapters.length === 0) {
        throw new Error("總體經濟學節次出現在章節之外：" + line);
      }
      chapters[chapters.length - 1].sections.push(sectionMatch[1].trim());
    }
  });

  return { parts: parts, chapters: chapters };
}

function parseInvestmentSource() {
  const lines = read("documents/investment_contents.md").split(/\r?\n/);
  const parts = [];
  const chapters = [];
  let currentPart = null;

  lines.forEach(function (line) {
    const partMatch = line.match(/^## Part (\d+)\s+(.+?)（P\.\s*(\d+)）/);
    if (partMatch) {
      currentPart = {
        number: Number(partMatch[1]),
        title: partMatch[2].trim(),
        page: "P. " + partMatch[3]
      };
      parts.push(currentPart);
      return;
    }

    const chapterMatch = line.match(/^\* (第[一二三四五六七八九十百]+章)\s+(.+)$/);
    if (chapterMatch) {
      if (!currentPart) {
        throw new Error("投資學章節出現在 Part 之外：" + line);
      }
      chapters.push({
        label: chapterMatch[1].trim(),
        title: chapterMatch[2].trim(),
        part: currentPart.number,
        partTitle: currentPart.title,
        partPage: currentPart.page
      });
    }
  });

  return { parts: parts, chapters: chapters };
}

function parseAccountingSource() {
  const lines = read("documents/accounting_toc.md").split(/\r?\n/);
  const chapters = [];
  let currentChapter = null;

  lines.forEach(function (line) {
    const chapterMatch = line.match(/^## CHAPTER (\d+)\s+(.+?)（p\.\s*(\d+)）/);
    if (chapterMatch) {
      currentChapter = {
        number: Number(chapterMatch[1]),
        title: chapterMatch[2].trim(),
        page: chapterMatch[3],
        sections: []
      };
      chapters.push(currentChapter);
      return;
    }

    const sectionMatch = line.match(/^\* \*\*(\d+)\*\*\s+(.+?)（p\.\s*(\d+)）/);
    if (sectionMatch) {
      if (!currentChapter) {
        throw new Error("會計學節次出現在章節之外：" + line);
      }
      currentChapter.sections.push({
        number: Number(sectionMatch[1]),
        title: sectionMatch[2].trim(),
        page: sectionMatch[3]
      });
    }
  });

  return { chapters: chapters };
}

function normalizeAccountingTitle(value) {
  return String(value || "")
    .replace(/\(/g, "（")
    .replace(/\)/g, "）")
    .replace(/\s+/g, "")
    .trim();
}

const loaded = loadContent();
const content = loaded.content;
const diagrams = loaded.diagrams;
const investmentDiagrams = loaded.investmentDiagrams || {};
const accountingDiagrams = loaded.accountingDiagrams || {};
const nobelData = loaded.nobelData;
const nobelDiagrams = loaded.nobelDiagrams;
const mermaidDiagrams = loaded.mermaidDiagrams || {};
const mermaidStaticSvgs = loaded.mermaidStaticSvgs || {};
const mermaidRelated = loaded.mermaidRelated || {};
const macroEvolution = loaded.macroEvolution;
const macroSpecialGroups = loaded.macroSpecialGroups || [];
const macroSpecialCases = loaded.macroSpecialCases || [];
const ratioFormulas = loaded.ratioFormulas;
const optionPriorities = loaded.optionPriorities;
const formulaLibrary = loaded.formulaLibrary || { meta: {}, categories: [] };
const technicalIndicators = loaded.technicalIndicators || { meta: {}, categories: [] };
const lawArticles = loaded.lawArticles;
const futuresLawArticles = loaded.futuresLawArticles || {};
const formulaTex = loaded.formulaTex;
const macroFormulaLibrary = loaded.macroFormulaLibrary || { meta: {}, chapters: [] };
const investmentChapterFormulaLibrary = loaded.investmentChapterFormulaLibrary || { meta: {}, chapters: [] };
const formulaDerivations = loaded.formulaDerivations || {};
const formulaReferences = loaded.formulaReferences || {};
const formulaDerivationReferences = loaded.formulaDerivationReferences || {};
const formulaDerivationAliases = loaded.formulaDerivationAliases || {};
const pastExams = loaded.pastExams;
const pastWritten = loaded.pastWritten || { meta: {}, questions: [] };
const writtenLayouts = loaded.writtenLayouts || {};
const examSolutions = loaded.examSolutions || [];
const macroCurrent = loaded.macroCurrent || { meta: {}, events: [] };
const statistics = content.subjects.find(function (subject) { return subject.id === "statistics"; });
const macro = content.subjects.find(function (subject) { return subject.id === "macro"; });
const investment = content.subjects.find(function (subject) { return subject.id === "investment"; });
const accounting = content.subjects.find(function (subject) { return subject.id === "accounting"; });
const law = content.subjects.find(function (subject) { return subject.id === "law"; });
const futuresLaw = content.subjects.find(function (subject) { return subject.id === "futures-law"; });
const futuresRisk = content.subjects.find(function (subject) { return subject.id === "futures-risk"; });
const futuresDerivatives = content.subjects.find(function (subject) { return subject.id === "futures-derivatives"; });
const macroSource = parseMacroSource();
const investmentSource = parseInvestmentSource();
const accountingSource = parseAccountingSource();

check(content.subjects.length === 8, "應有八個學習科目（七個考試科目＋統計學）");
check(Boolean(statistics), "應有統計學科目");
check(Boolean(macro), "應有總體經濟學科目");
check(Boolean(investment), "應有投資學科目");
check(Boolean(accounting), "應有會計學科目");
check(Boolean(law), "應有證券交易法規與實務科目");
check(Boolean(futuresLaw), "應有期貨法規與自律規範科目");
check(Boolean(futuresRisk), "應有衍生性商品之風險管理科目");
check(Boolean(futuresDerivatives), "應有期貨、選擇權與其他衍生性商品科目");

const statisticsSections = statistics.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const macroSections = macro.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const investmentSections = investment.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const accountingSections = accounting.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const lawSections = law.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const futuresLawSections = futuresLaw.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const futuresRiskSections = futuresRisk.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const futuresDerivativesSections = futuresDerivatives.chapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
check(statistics.parts.length === 5 && statistics.chapters.length === 12 && statisticsSections === 45, "統計學應為 5 階段、12 章、45 個學習重點");
check(futuresLaw.parts.length === 3 && futuresLaw.chapters.length === 20 && futuresLawSections === 20, "期貨法規與自律規範應為 3 Part、20 章、20 個學習單元");
check(futuresRisk.parts.length === 3 && futuresRisk.chapters.length === 13 && futuresRiskSections === 13, "衍生性商品之風險管理應為 3 Part、13 章、13 個學習單元");
check(futuresDerivatives.parts.length === 3 && futuresDerivatives.chapters.length === 18 && futuresDerivativesSections === 18, "期貨、選擇權與其他衍生性商品應為 3 Part、18 章、18 個學習單元");

check(macro.parts.length === macroSource.parts.length, "總體經濟學 Part 數應與來源一致（" + macroSource.parts.length + "）");
check(macro.chapters.length === macroSource.chapters.length, "總體經濟學章數應與來源一致（" + macroSource.chapters.length + "）");
check(macro.chapters.length === 14, "總體經濟學應為 Parts 1–2 的 14 章");
check(macroSections === 61, "總體經濟學應為 61 節（含 6 個進階補給）");
check(macroSpecialGroups.length === 15, "總體經濟特殊情形應有 15 個模型組別");
check(macroSpecialCases.length === 21, "總體經濟特殊情形應有 21 張圖");
check(macroSpecialCases.every(function (item) {
  return Array.isArray(item) &&
    Number.isInteger(item[0]) &&
    item[0] >= 0 &&
    item[0] < macroSpecialGroups.length &&
    typeof item[1] === "string" &&
    item[1].trim() &&
    typeof item[2] === "string" &&
    item[2].trim() &&
    typeof item[3] === "string" &&
    item[3].trim() &&
    Array.isArray(item[6]);
}), "總體經濟特殊情形每筆資料應有組別、標題、特徵、含意與圖形指令");
check(new Set(macroSpecialCases.map(function (item) { return item[1]; })).size === macroSpecialCases.length, "總體經濟特殊情形標題不得重複");

macroSource.parts.forEach(function (expected, index) {
  const actual = macro.parts[index];
  check(Boolean(actual), "總體經濟學缺少 Part " + expected.number);
  if (!actual) {
    return;
  }
  check(actual.number === expected.number, "總體經濟學 Part 編號不符");
  check(actual.title === expected.title, "總體經濟學 Part 名稱不符：" + actual.title);
  check(actual.page === expected.page, "總體經濟學篇頁碼應依來源留空，目前為：" + actual.page);
});

macroSource.chapters.forEach(function (expected, index) {
  const actual = macro.chapters[index];
  check(Boolean(actual), "總體經濟學缺少第 " + expected.number + " 章");
  if (!actual) {
    return;
  }
  check(actual.number === expected.number, "總體經濟學第 " + expected.number + " 章章號不符");
  check(actual.title === expected.title, "總體經濟學第 " + expected.number + " 章章名不符：" + actual.title);
  check(actual.page === expected.page, "總體經濟學第 " + expected.number + " 章頁碼不符：" + actual.page);
  check(actual.part === expected.part, "總體經濟學第 " + expected.number + " 章 Part 歸屬不符");
  check(actual.partTitle === expected.partTitle, "總體經濟學第 " + expected.number + " 章 Part 名稱不符");
  check(
    actual.sections.slice(0, expected.sections.length).map(function (section) { return section.title; }).join("|") === expected.sections.join("|"),
    "總體經濟學第 " + expected.number + " 章節次不符"
  );
});

check(investment.parts.length === investmentSource.parts.length, "投資學 Part 數應與來源一致（" + investmentSource.parts.length + "）");
check(investment.chapters.length === investmentSource.chapters.length, "投資學章數應與來源一致（" + investmentSource.chapters.length + "）");
check(investment.chapters.length === 16, "投資學應為來源列出的 16 章");

investmentSource.parts.forEach(function (expected, index) {
  const actual = investment.parts[index];
  check(Boolean(actual), "投資學缺少 Part " + expected.number);
  if (!actual) {
    return;
  }
  check(actual.number === expected.number, "投資學 Part 編號不符");
  check(actual.title === expected.title, "投資學 Part 名稱不符：" + actual.title);
  check(actual.page === expected.page, "投資學篇頁碼不符：" + actual.page);
});

investmentSource.chapters.forEach(function (expected, index) {
  const actual = investment.chapters[index];
  check(Boolean(actual), "投資學缺少章節：" + expected.label);
  if (!actual) {
    return;
  }
  check(actual.label === expected.label, "投資學章號不符：" + actual.label);
  check(actual.title === expected.title, "投資學章名不符：" + actual.title);
  check(actual.part === expected.part, "投資學 " + expected.label + " 的 Part 歸屬不符");
  check(actual.partTitle === expected.partTitle, "投資學 " + expected.label + " 的 Part 名稱不符");
  check(actual.page === expected.partPage, "投資學 " + expected.label + " 的頁碼標示不符");
});

check(Array.isArray(ratioFormulas) && ratioFormulas.length >= 20, "投資學比例分析公式應至少 20 條（目前 " + ratioFormulas.length + " 條）");
const ratioIds = new Set();
const ratioNames = new Set();
const investmentChapterMap = {};
investment.chapters.forEach(function (chapter) {
  investmentChapterMap[chapter.id] = chapter;
});
const accountingChapterMap = {};
accounting.chapters.forEach(function (chapter) {
  accountingChapterMap[chapter.id] = chapter;
});
ratioFormulas.forEach(function (entry) {
  check(Boolean(entry && typeof entry === "object"), "投資學比例公式資料格式錯誤");
  if (!entry || typeof entry !== "object") {
    return;
  }
  ["id", "category", "name", "formula", "note", "chapterId", "sectionTitle"].forEach(function (field) {
    check(typeof entry[field] === "string" && entry[field].trim().length > 0, "投資學比例公式缺少 " + field + "：" + (entry.name || entry.id || "未命名"));
  });
  check(!ratioIds.has(entry.id), "投資學比例公式 id 重複：" + entry.id);
  check(!ratioNames.has(entry.name), "投資學比例公式名稱重複：" + entry.name);
  ratioIds.add(entry.id);
  ratioNames.add(entry.name);
  check(!/undefined|NaN/.test(entry.formula || ""), "投資學比例公式含 undefined 或 NaN：" + entry.name);
  check(typeof entry.latex === "string" && entry.latex.trim().length > 0, "投資學比例公式缺少 LaTeX：" + entry.name);
  check(!/\$/.test(entry.latex || ""), "投資學比例公式的 LaTeX 不應含美元符號：" + entry.name);
  const chapter = investmentChapterMap[entry.chapterId];
  check(Boolean(chapter), "投資學比例公式指向不存在的投資學章節：" + entry.name + "（" + entry.chapterId + "）");
  if (!chapter) {
    return;
  }
  const section = chapter.sections.find(function (item) {
    return item.title === entry.sectionTitle;
  });
  check(Boolean(section), "投資學比例公式指向不存在的節次：" + entry.name + "（" + entry.sectionTitle + "）");
  if (section) {
    check(!section.formula, "投資學比例公式綁定節次不得另有 formula 字串，避免雙來源：" + entry.name);
  }
});

check(Array.isArray(optionPriorities) && optionPriorities.length === 7, "投資學選擇權評價優先順序應有 7 項");
const priorityNumbers = new Set();
optionPriorities.forEach(function (item) {
  check(Boolean(item && typeof item === "object"), "投資學選擇權優先順序資料格式錯誤");
  if (!item || typeof item !== "object") {
    return;
  }
  check(Number.isInteger(item.priority) && item.priority >= 1 && item.priority <= 7, "投資學選擇權優先順序編號錯誤：" + item.priority);
  check(!priorityNumbers.has(item.priority), "投資學選擇權優先順序編號重複：" + item.priority);
  priorityNumbers.add(item.priority);
  ["topic", "goal", "summary"].forEach(function (field) {
    check(typeof item[field] === "string" && item[field].trim().length > 0, "投資學選擇權優先順序缺少 " + field + "：" + (item.topic || item.priority));
  });
  check(Array.isArray(item.formulas), "投資學選擇權優先順序 formulas 應為陣列：" + item.topic);
  (item.formulas || []).forEach(function (formula) {
    check(Boolean(formula && typeof formula === "object"), "投資學選擇權公式格式錯誤：" + item.topic);
    if (!formula || typeof formula !== "object") {
      return;
    }
    check(typeof formula.label === "string" && formula.label.trim().length > 0, "投資學選擇權公式缺少 label：" + item.topic);
    check(typeof formula.latex === "string" && formula.latex.trim().length > 0, "投資學選擇權公式缺少 LaTeX：" + item.topic);
  });
  check(Array.isArray(item.variables) && item.variables.length > 0, "投資學選擇權優先順序缺少變數定義：" + item.topic);
  if (item.definitions !== undefined) {
    check(Array.isArray(item.definitions) && item.definitions.length >= 2, "投資學選擇權模型定義應至少 2 段：" + item.topic);
    (item.definitions || []).forEach(function (paragraph) {
      check(typeof paragraph === "string" && paragraph.trim().length > 0, "投資學選擇權模型定義格式錯誤：" + item.topic);
    });
  }
  if (item.assumptions !== undefined) {
    check(Array.isArray(item.assumptions) && item.assumptions.length >= 3, "投資學選擇權假設與限制應至少 3 點：" + item.topic);
    (item.assumptions || []).forEach(function (paragraph) {
      check(typeof paragraph === "string" && paragraph.trim().length > 0, "投資學選擇權假設與限制格式錯誤：" + item.topic);
    });
  }
  (item.variables || []).forEach(function (variable) {
    check(Boolean(variable && typeof variable === "object"), "投資學選擇權變數格式錯誤：" + item.topic);
    if (!variable || typeof variable !== "object") {
      return;
    }
    check(typeof variable.symbol === "string" && variable.symbol.trim().length > 0, "投資學選擇權變數缺少 symbol：" + item.topic);
    check(typeof variable.definition === "string" && variable.definition.trim().length > 0, "投資學選擇權變數缺少 definition：" + item.topic);
  });
});

function validateFormulaLibrary(library, label, expectedCategories, expectedEntries) {
  check(Boolean(library && typeof library === "object"), label + " 資料格式錯誤");
  const categories = library && Array.isArray(library.categories) ? library.categories : [];
  check(categories.length === expectedCategories, label + " 應有 " + expectedCategories + " 類（目前 " + categories.length + " 類）");
  const categoryIds = new Set();
  const entryIds = new Set();
  let entryCount = 0;
  categories.forEach(function (category) {
    check(Boolean(category && typeof category === "object"), label + " 分類格式錯誤");
    if (!category || typeof category !== "object") {
      return;
    }
    check(typeof category.id === "string" && category.id.trim().length > 0, label + " 分類缺少 id");
    check(!categoryIds.has(category.id), label + " 分類 id 重複：" + category.id);
    categoryIds.add(category.id);
    check(typeof category.title === "string" && category.title.trim().length > 0, label + " 分類缺少標題：" + category.id);
    check(Array.isArray(category.entries) && category.entries.length > 0, label + " 分類缺少公式：" + category.id);
    (category.entries || []).forEach(function (entry) {
      entryCount += 1;
      check(Boolean(entry && typeof entry === "object"), label + " 公式格式錯誤：" + category.id);
      if (!entry || typeof entry !== "object") {
        return;
      }
      ["id", "name", "latex", "note", "examSkill"].forEach(function (field) {
        check(typeof entry[field] === "string" && entry[field].trim().length > 0, label + " 公式缺少 " + field + "：" + (entry.name || entry.id || category.id));
      });
      check(!entryIds.has(entry.id), label + " 公式 id 重複：" + entry.id);
      entryIds.add(entry.id);
      check(["A", "B", "C"].indexOf(entry.priority) >= 0, label + " 公式優先級錯誤：" + (entry.name || entry.id));
      if (entry.chapterId) {
        check(Boolean(investmentChapterMap[entry.chapterId]), label + " 公式指向不存在的投資學章節：" + (entry.name || entry.id) + "（" + entry.chapterId + "）");
      }
      if (Array.isArray(entry.variables)) {
        entry.variables.forEach(function (variable) {
          check(Array.isArray(variable) && variable.length === 2 && typeof variable[0] === "string" && typeof variable[1] === "string" && variable[0].trim().length > 0 && variable[1].trim().length > 0, label + " 公式變數格式錯誤：" + (entry.name || entry.id));
        });
      }
      check(!/\$/.test(entry.latex || ""), label + " 公式 LaTeX 不應含美元符號：" + (entry.name || entry.id));
      check(!unicodeMathPattern.test(entry.latex || ""), label + " 公式不應含 Unicode 上下標：" + (entry.name || entry.id));
      check(!rawMathOperatorPattern.test(entry.latex || ""), label + " 公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + (entry.name || entry.id));
      check(!rawVariableDigitPattern.test(entry.latex || ""), label + " 公式的變數數字下標應使用 _：" + (entry.name || entry.id));
      check(!overEscapedOperatorPattern.test(entry.latex || "") && !repeatedEscapeOperatorPattern.test(entry.latex || ""), label + " 公式含重複跳脫的反斜線：" + (entry.name || entry.id));
      if (katex && typeof entry.latex === "string") {
        try {
          katex.renderToString(entry.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
        } catch (error) {
          check(false, label + " 公式無法編譯：" + (entry.name || entry.id) + "（" + error.message + "）");
        }
      }
    });
  });
  check(entryCount === expectedEntries, label + " 應有 " + expectedEntries + " 條公式（目前 " + entryCount + " 條）");
  return { categories: categories.length, entries: entryCount };
}

const formulaLibraryStats = validateFormulaLibrary(formulaLibrary, "投資學公式庫", 10, 66);
const technicalIndicatorStats = validateFormulaLibrary(technicalIndicators, "技術分析指標", 5, 50);

check(accounting.chapters.length === accountingSource.chapters.length, "會計學章數應與來源一致（" + accountingSource.chapters.length + "）");
check(accounting.chapters.length === 23, "會計學應為來源列出的 23 章");

const accountingExplicitSourceSections = accountingSource.chapters.reduce(function (sum, chapter) {
  return sum + chapter.sections.length;
}, 0);
const accountingExpectedSections = accountingSource.chapters.reduce(function (sum, chapter) {
  return sum + Math.max(chapter.sections.length, 2);
}, 0);
check(accountingExplicitSourceSections === 41, "會計學來源應有 41 個具名節次");
const accountingSupplementalSections = 2;
check(accountingSections === accountingExpectedSections + accountingSupplementalSections, "會計學學習單元數應與來源節次及補充單元一致（預期 " + (accountingExpectedSections + accountingSupplementalSections) + "）");

accountingSource.chapters.forEach(function (expected, index) {
  const actual = accounting.chapters[index];
  check(Boolean(actual), "會計學缺少第 " + expected.number + " 章");
  if (!actual) {
    return;
  }
  check(actual.number === expected.number, "會計學第 " + expected.number + " 章章號不符");
  check(
    normalizeAccountingTitle(actual.title) === normalizeAccountingTitle(expected.title),
    "會計學第 " + expected.number + " 章章名不符：" + actual.title
  );
  check(actual.page === "P. " + expected.page, "會計學第 " + expected.number + " 章頁碼不符：" + actual.page);

  if (expected.sections.length > 0) {
    const expectedSectionCount = expected.sections.length + (expected.number === 15 ? 1 : 0);
    check(
      actual.sections.length === expectedSectionCount,
      "會計學第 " + expected.number + " 章節次數應與來源一致（" + expectedSectionCount + "）"
    );
    expected.sections.forEach(function (sourceSection, sectionIndex) {
      const actualSection = actual.sections[sectionIndex];
      const expectedTitle = "第" + sourceSection.number + "節 " + sourceSection.title;
      check(
        Boolean(actualSection) && normalizeAccountingTitle(actualSection.title) === normalizeAccountingTitle(expectedTitle),
        "會計學第 " + expected.number + " 章第 " + sourceSection.number + " 節名稱不符"
      );
    });
    if (expected.number === 15) {
      const supplement = actual.sections[expected.sections.length];
      check(
        Boolean(supplement) && normalizeAccountingTitle(supplement.title) === normalizeAccountingTitle("第3節 杜邦分析"),
        "會計學第 15 章應有第3節杜邦分析補充節"
      );
    }
  } else {
    const supplementalCount = expected.number === 19 ? 3 : 2;
    check(actual.sections.length === supplementalCount, "會計學第 " + expected.number + " 章應有 " + supplementalCount + " 個補充學習重點");
    actual.sections.forEach(function (section) {
      check(/^學習重點 [123]：/.test(section.title), "會計學第 " + expected.number + " 章補充單元應標為學習重點");
    });
  }
});

check(accounting.chapters[22] && /22/.test(accounting.chapters[22].note || "") && /23/.test(accounting.chapters[22].note || ""), "會計學第 23 章應保留來源章號印刷錯誤的註記");

check(law.chapters.length === 21, "證券法規應為 21 章");
check(lawSections === 52, "證券法規應為 52 節（含 2 個進階補給、14 個深度補給與 15 張速讀卡）");
check(law.chapters.every(function (chapter) { return chapter.id.indexOf("law-") === 0; }), "證券法規章節 ID 應以 law- 開頭");

const lawArticleKeys = Object.keys(lawArticles);
const lawChapterKeys = law.chapters.map(function (chapter) { return chapter.id; });
const lawOfficialSources = lawArticleKeys.reduce(function (sum, key) {
  return sum + ((lawArticles[key].official || []).length);
}, 0);
const lawOfficialPages = lawArticleKeys.filter(function (key) {
  return (lawArticles[key].official || []).length > 0;
}).length;
const lawExternalPages = lawArticleKeys.filter(function (key) {
  return (lawArticles[key].external || []).length > 0;
}).length;
const lawOfficialArticleCount = lawArticleKeys.reduce(function (sum, key) {
  return sum + (lawArticles[key].official || []).reduce(function (sourceSum, source) {
    return sourceSum + (source.articles || []).filter(function (article) { return article.type === "article"; }).length;
  }, 0);
}, 0);
const lawExternalLinkCount = lawArticleKeys.reduce(function (sum, key) {
  return sum + (lawArticles[key].external || []).length;
}, 0);
const lawArticleSourceOk = lawArticleKeys.every(function (key) {
  const entry = lawArticles[key] || {};
  const official = entry.official || [];
  const external = entry.external || [];
  return official.length > 0 || external.length > 0;
});
const lawOfficialSourceOk = lawArticleKeys.every(function (key) {
  return (lawArticles[key].official || []).every(function (source) {
    const articles = source.articles || [];
    return /law\.moj\.gov\.tw\/LawClass\/LawAll\.aspx\?pcode=/.test(source.url || "") &&
      articles.length > 0 &&
      articles.some(function (article) { return article.type === "article" && article.no && article.text; });
  });
});
const lawExternalSourceOk = lawArticleKeys.every(function (key) {
  return (lawArticles[key].external || []).every(function (item) {
    return /^https:\/\//.test(item.url || "") && item.name && item.summary;
  });
});

check(lawArticleKeys.length === 21, "證券法規應有 21 個法規全文資料頁");
check(lawChapterKeys.every(function (key) { return lawArticleKeys.indexOf(key) >= 0; }), "每個證券法規章節都應有對應的全文資料");
check(lawArticleSourceOk, "每個證券法規頁都應有官方全文或官方連結");
check(lawOfficialPages === 14, "應有 14 個頁面提供官方逐條全文");
check(lawOfficialSources === 15, "官方全文來源應為 15 部法規");
check(lawOfficialArticleCount === 1507, "官方全文條文總數應為 1,507 條");
check(lawOfficialSourceOk, "官方全文來源應指向全國法規資料庫並含條文");
check(lawExternalPages === 7, "應有 7 個頁面以自律規範或主管機關連結呈現");
check(lawExternalLinkCount === 10, "自律規範與其他法令連結應為 10 項");
check(lawExternalSourceOk, "自律規範與其他法令連結應有 https 網址、名稱與摘要");
check((lawArticles["law-01"].official || []).length === 2, "證券交易法頁應同時包含本法與施行細則");
check((lawArticles["law-01"].official || []).reduce(function (sum, source) {
  return sum + (source.articles || []).filter(function (article) { return article.type === "article"; }).length;
}, 0) === 244, "證券交易法與施行細則應有 244 條");
check((lawArticles["law-02"].official || []).reduce(function (sum, source) {
  return sum + (source.articles || []).filter(function (article) { return article.type === "article"; }).length;
}, 0) === 534, "公司法應有 534 條");
check((lawArticles["law-14"].external || []).length === 1, "全權委託操作辦法應以自律規範連結呈現");
check((lawArticles["law-21"].external || []).length === 4, "其他主管機關法令應提供 4 個官方查詢入口");

const futuresLawArticleKeys = Object.keys(futuresLawArticles);
const futuresLawChapterKeys = futuresLaw.chapters.map(function (chapter) { return chapter.id; });
const futuresLawOfficialPages = futuresLawArticleKeys.filter(function (key) {
  return (futuresLawArticles[key].official || []).length > 0;
}).length;
const futuresLawOfficialSources = futuresLawArticleKeys.reduce(function (sum, key) {
  return sum + (futuresLawArticles[key].official || []).length;
}, 0);
const futuresLawOfficialArticleCount = futuresLawArticleKeys.reduce(function (sum, key) {
  return sum + (futuresLawArticles[key].official || []).reduce(function (sourceSum, source) {
    return sourceSum + (source.articles || []).filter(function (article) { return article.type === "article"; }).length;
  }, 0);
}, 0);
const futuresLawExternalPages = futuresLawArticleKeys.filter(function (key) {
  return (futuresLawArticles[key].external || []).length > 0;
}).length;
const futuresLawExternalLinkCount = futuresLawArticleKeys.reduce(function (sum, key) {
  return sum + (futuresLawArticles[key].external || []).length;
}, 0);
check(futuresLawArticleKeys.length === 20, "期貨法規應有 20 個法規全文資料頁");
check(futuresLawChapterKeys.every(function (key) { return futuresLawArticleKeys.indexOf(key) >= 0; }), "每個期貨法規章節都應有對應的全文或官方查詢資料");
check(futuresLawArticleKeys.every(function (key) {
  const entry = futuresLawArticles[key] || {};
  return (entry.official || []).length > 0 || (entry.external || []).length > 0;
}), "每個期貨法規頁都應有官方全文或官方查詢連結");
check(futuresLawOfficialPages === 14, "期貨法規應有 14 個頁面提供官方逐條全文");
check(futuresLawOfficialSources === 17, "期貨法規官方全文來源應為 17 部法規");
check(futuresLawOfficialArticleCount === 812, "期貨法規官方全文條文總數應為 812 條");
check(futuresLawArticleKeys.every(function (key) {
  return (futuresLawArticles[key].official || []).every(function (source) {
    const articles = source.articles || [];
    return /law\.moj\.gov\.tw\/LawClass\/LawAll\.aspx\?pcode=/.test(source.url || "") &&
      articles.length > 0 &&
      articles.some(function (article) { return article.type === "article" && article.no && article.text; });
  });
}), "期貨法規官方全文來源應指向全國法規資料庫並含條文");
check(futuresLawExternalPages === 6, "期貨法規應有 6 個頁面以自律規範或主管機關連結呈現");
check(futuresLawExternalLinkCount === 10, "期貨法規自律規範與其他法令連結應為 10 項");
check(futuresLawArticleKeys.every(function (key) {
  return (futuresLawArticles[key].external || []).every(function (item) {
    return /^https:\/\//.test(item.url || "") && item.name && item.summary;
  });
}), "期貨法規外部連結應有 https 網址、名稱與摘要");
check((futuresLawArticles["futures-law-01"].official || []).reduce(function (sum, source) {
  return sum + (source.articles || []).filter(function (article) { return article.type === "article"; }).length;
}, 0) === 129, "期貨交易法應有 129 條");
check((futuresLawArticles["futures-law-19"].official || []).length === 4, "其他期貨制度頁應包含交易所與結算機構四部法規");


const formulaSections = [];
content.subjects.forEach(function (subject) {
  subject.chapters.forEach(function (chapter) {
    chapter.sections.forEach(function (section) {
      if (section.formula) {
        formulaSections.push({ key: chapter.id + "::" + section.title, formula: section.formula });
      }
    });
  });
});
const formulaTexKeys = Object.keys(formulaTex);
const formulaTexKeySet = new Set(formulaTexKeys);
const formulaSectionKeySet = new Set(formulaSections.map(function (entry) { return entry.key; }));
check(formulaSections.length >= 129, "全站至少應有 129 個含公式的學習單元（目前 " + formulaSections.length + " 個）");
check(formulaTexKeys.length === formulaSections.length, "KaTeX 公式資料筆數應與含公式學習單元一致（目前 " + formulaTexKeys.length + " 筆／" + formulaSections.length + " 個）");
check(formulaSections.every(function (entry) { return formulaTexKeySet.has(entry.key); }), "每個含公式的學習單元都應有 KaTeX 公式");
check(formulaTexKeys.every(function (key) { return formulaSectionKeySet.has(key); }), "KaTeX 公式資料不得有對應不到學習單元的項目");
check(formulaTexKeys.every(function (key) {
  const entry = formulaTex[key];
  const tex = typeof entry === "string" ? entry : entry && entry.tex;
  return typeof tex === "string" && tex.trim().length > 0 && !/\$/.test(tex);
}), "KaTeX 公式應為非空 LaTeX，且不得使用美元符號");
check(Boolean(katex), "KaTeX 驗證器應能載入 site/assets/katex/katex.min.js");
let formulaTexCompiled = 0;
formulaTexKeys.forEach(function (key) {
  const entry = formulaTex[key];
  const tex = typeof entry === "string" ? entry : entry && entry.tex;
  if (typeof tex !== "string") {
    return;
  }
  check(!unicodeMathPattern.test(tex), "KaTeX 公式不應含 Unicode 上下標：" + key);
  check(!rawMathOperatorPattern.test(tex), "KaTeX 公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + key);
  check(!rawVariableDigitPattern.test(tex), "KaTeX 公式的變數數字下標應使用 _：" + key);
  check(!overEscapedOperatorPattern.test(tex) && !repeatedEscapeOperatorPattern.test(tex), "KaTeX 公式含重複跳脫的反斜線：" + key);
  if (katex) {
    try {
      katex.renderToString(tex, {
        displayMode: true,
        throwOnError: true,
        strict: "ignore",
        trust: false
      });
      formulaTexCompiled += 1;
    } catch (error) {
      check(false, "KaTeX 公式無法編譯：" + key + "（" + error.message + "）");
    }
  }
});
check(!katex || formulaTexCompiled === formulaTexKeys.length, "KaTeX 公式應全部可編譯（目前 " + formulaTexCompiled + "/" + formulaTexKeys.length + "）");

const macroFormulaChapters = macroFormulaLibrary && Array.isArray(macroFormulaLibrary.chapters)
  ? macroFormulaLibrary.chapters
  : [];
const macroFormulaChapterMap = {};
macro.chapters.forEach(function (chapter) {
  macroFormulaChapterMap[chapter.id] = chapter;
});
const macroFormulaChapterIds = new Set();
const macroFormulaIds = new Set();
const macroFormulaKeys = new Set();
let macroFormulaEntryCount = 0;
let macroFormulaCompiled = 0;
check(macroFormulaChapters.length === 14, "總體經濟學公式專區應涵蓋 14 章（目前 " + macroFormulaChapters.length + " 章）");
macroFormulaChapters.forEach(function (group, groupIndex) {
  check(Boolean(group && typeof group === "object"), "總體經濟學公式專區章節格式錯誤");
  if (!group || typeof group !== "object") {
    return;
  }
  const chapter = macroFormulaChapterMap[group.id];
  check(Boolean(chapter), "總體經濟學公式專區指向不存在的章節：" + group.id);
  check(!macroFormulaChapterIds.has(group.id), "總體經濟學公式專區章節重複：" + group.id);
  macroFormulaChapterIds.add(group.id);
  if (chapter) {
    check(group.title === chapter.title, "總體經濟學公式專區章名不符：" + group.id);
    check(groupIndex === macro.chapters.indexOf(chapter), "總體經濟學公式專區章節順序不符：" + group.id);
  }
  const entries = Array.isArray(group.entries) ? group.entries : [];
  check(entries.length > 0, "總體經濟學公式專區章節沒有公式：" + group.id);
  entries.forEach(function (entry) {
    macroFormulaEntryCount += 1;
    check(Boolean(entry && typeof entry === "object"), "總體經濟學公式格式錯誤：" + group.id);
    if (!entry || typeof entry !== "object") {
      return;
    }
    ["id", "name", "latex", "note", "sectionTitle"].forEach(function (field) {
      check(typeof entry[field] === "string" && entry[field].trim().length > 0, "總體經濟學公式缺少 " + field + "：" + (entry.name || entry.id || group.id));
    });
    check(!macroFormulaIds.has(entry.id), "總體經濟學公式 id 重複：" + entry.id);
    macroFormulaIds.add(entry.id);
    const section = chapter && chapter.sections.find(function (item) {
      return item.title === entry.sectionTitle;
    });
    check(Boolean(section), "總體經濟學公式指向不存在的節次：" + (entry.name || entry.id) + "（" + entry.sectionTitle + "）");
    const formulaKey = String(entry.latex || "")
      .replace(/\\left|\\right/g, "")
      .replace(/\\dfrac/g, "\\frac")
      .replace(/\s+/g, "")
      .trim();
    check(!macroFormulaKeys.has(formulaKey), "總體經濟學公式重複：" + (entry.name || entry.id));
    macroFormulaKeys.add(formulaKey);
    check(!/\$/.test(entry.latex || ""), "總體經濟學公式 LaTeX 不應含美元符號：" + (entry.name || entry.id));
    check(!unicodeMathPattern.test(entry.latex || ""), "總體經濟學公式不應含 Unicode 上下標：" + (entry.name || entry.id));
    check(!rawMathOperatorPattern.test(entry.latex || ""), "總體經濟學公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + (entry.name || entry.id));
    check(!rawVariableDigitPattern.test(entry.latex || ""), "總體經濟學公式的變數數字下標應使用 _：" + (entry.name || entry.id));
    check(!overEscapedOperatorPattern.test(entry.latex || "") && !repeatedEscapeOperatorPattern.test(entry.latex || ""), "總體經濟學公式含重複跳脫的反斜線：" + (entry.name || entry.id));
    if (katex && typeof entry.latex === "string") {
      try {
        katex.renderToString(entry.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
        macroFormulaCompiled += 1;
      } catch (error) {
        check(false, "總體經濟學公式無法編譯：" + (entry.name || entry.id) + "（" + error.message + "）");
      }
    }
  });
});
check(macroFormulaEntryCount === 45, "總體經濟學公式專區應有 45 條公式（目前 " + macroFormulaEntryCount + " 條）");
check(macroFormulaChapters.length === macro.chapters.length, "總體經濟學公式專區應涵蓋全部章節");
check(!katex || macroFormulaCompiled === macroFormulaEntryCount, "總體經濟學公式應全部可編譯（目前 " + macroFormulaCompiled + "/" + macroFormulaEntryCount + "）");

const investmentFormulaChapters = investmentChapterFormulaLibrary && Array.isArray(investmentChapterFormulaLibrary.chapters)
  ? investmentChapterFormulaLibrary.chapters
  : [];
const investmentFormulaChapterMap = {};
investment.chapters.forEach(function (chapter) {
  investmentFormulaChapterMap[chapter.id] = chapter;
});
const investmentFormulaChapterIds = new Set();
const investmentFormulaIds = new Set();
const investmentFormulaKeys = new Set();
let investmentFormulaEntryCount = 0;
let investmentFormulaCompiled = 0;
check(investmentFormulaChapters.length === 16, "投資學公式專區應涵蓋 16 章（目前 " + investmentFormulaChapters.length + " 章）");
investmentFormulaChapters.forEach(function (group, groupIndex) {
  check(Boolean(group && typeof group === "object"), "投資學公式專區章節格式錯誤");
  if (!group || typeof group !== "object") {
    return;
  }
  const chapter = investmentFormulaChapterMap[group.id];
  check(Boolean(chapter), "投資學公式專區指向不存在的章節：" + group.id);
  check(!investmentFormulaChapterIds.has(group.id), "投資學公式專區章節重複：" + group.id);
  investmentFormulaChapterIds.add(group.id);
  if (chapter) {
    check(group.title === chapter.title, "投資學公式專區章名不符：" + group.id);
    check(groupIndex === investment.chapters.indexOf(chapter), "投資學公式專區章節順序不符：" + group.id);
  }
  const entries = Array.isArray(group.entries) ? group.entries : [];
  check(entries.length > 0, "投資學公式專區章節沒有公式：" + group.id);
  entries.forEach(function (entry) {
    investmentFormulaEntryCount += 1;
    check(Boolean(entry && typeof entry === "object"), "投資學公式格式錯誤：" + group.id);
    if (!entry || typeof entry !== "object") {
      return;
    }
    ["id", "name", "latex", "note", "sectionTitle"].forEach(function (field) {
      check(typeof entry[field] === "string" && entry[field].trim().length > 0, "投資學公式缺少 " + field + "：" + (entry.name || entry.id || group.id));
    });
    check(!investmentFormulaIds.has(entry.id), "投資學公式 id 重複：" + entry.id);
    investmentFormulaIds.add(entry.id);
    const section = chapter && chapter.sections.find(function (item) {
      return item.title === entry.sectionTitle;
    });
    check(Boolean(section), "投資學公式指向不存在的節次：" + (entry.name || entry.id) + "（" + entry.sectionTitle + "）");
    const formulaKey = String(entry.latex || "")
      .replace(/\\left|\\right/g, "")
      .replace(/\\dfrac/g, "\\frac")
      .replace(/\s+/g, "")
      .trim();
    check(!investmentFormulaKeys.has(formulaKey), "投資學公式重複：" + (entry.name || entry.id));
    investmentFormulaKeys.add(formulaKey);
    check(!/\$/.test(entry.latex || ""), "投資學公式 LaTeX 不應含美元符號：" + (entry.name || entry.id));
    check(!unicodeMathPattern.test(entry.latex || ""), "投資學公式不應含 Unicode 上下標：" + (entry.name || entry.id));
    check(!rawMathOperatorPattern.test(entry.latex || ""), "投資學公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + (entry.name || entry.id));
    check(!rawVariableDigitPattern.test(entry.latex || ""), "投資學公式的變數數字下標應使用 _：" + (entry.name || entry.id));
    check(!overEscapedOperatorPattern.test(entry.latex || "") && !repeatedEscapeOperatorPattern.test(entry.latex || ""), "投資學公式含重複跳脫的反斜線：" + (entry.name || entry.id));
    if (katex && typeof entry.latex === "string") {
      try {
        katex.renderToString(entry.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
        investmentFormulaCompiled += 1;
      } catch (error) {
        check(false, "投資學公式無法編譯：" + (entry.name || entry.id) + "（" + error.message + "）");
      }
    }
  });
});
check(investmentFormulaEntryCount === 92, "投資學公式專區應有 92 條公式（目前 " + investmentFormulaEntryCount + " 條）");
check(investmentFormulaChapters.length === investment.chapters.length, "投資學公式專區應涵蓋全部章節");
check(!katex || investmentFormulaCompiled === investmentFormulaEntryCount, "投資學公式應全部可編譯（目前 " + investmentFormulaCompiled + "/" + investmentFormulaEntryCount + "）");

const coreFormulaIds = new Set();
(formulaLibrary.categories || []).forEach(function (category) {
  (category.entries || []).forEach(function (entry) {
    if (entry && entry.id) coreFormulaIds.add(entry.id);
  });
});
const technicalFormulaIds = new Set();
(technicalIndicators.categories || []).forEach(function (category) {
  (category.entries || []).forEach(function (entry) {
    if (entry && entry.id) technicalFormulaIds.add(entry.id);
  });
});
const ratioFormulaIds = new Set(ratioFormulas.map(function (entry) { return entry.id; }));
const optionFormulaIds = new Set();
const optionFormulaIdSeen = new Set();
optionPriorities.forEach(function (topic) {
  (Array.isArray(topic && topic.formulas) ? topic.formulas : []).forEach(function (formula) {
    if (!formula || !formula.id) {
      return;
    }
    check(!optionFormulaIdSeen.has(formula.id), "選擇權公式 id 重複：" + formula.id);
    optionFormulaIdSeen.add(formula.id);
    optionFormulaIds.add(formula.id);
  });
});

const statisticsFormulaIds = new Set();
(Array.isArray(loaded.statisticsFormulas) ? loaded.statisticsFormulas : []).forEach(function (formula) {
  if (formula && formula.id) {
    statisticsFormulaIds.add(formula.id);
  }
});

const formulaDerivationKeys = Object.keys(formulaDerivations);
let formulaDerivationStepCount = 0;
let formulaDerivationTexCount = 0;
let formulaDerivationCompiled = 0;
check(formulaDerivationKeys.length === 111, "公式推導應有 111 筆（目前 " + formulaDerivationKeys.length + " 筆）");
formulaDerivationKeys.forEach(function (key) {
  const derivation = formulaDerivations[key];
  check(Boolean(derivation && typeof derivation === "object"), "公式推導格式錯誤：" + key);
  if (!derivation || typeof derivation !== "object") {
    return;
  }
  check(macroFormulaIds.has(key) || investmentFormulaIds.has(key) || statisticsFormulaIds.has(key) || coreFormulaIds.has(key) || technicalFormulaIds.has(key) || ratioFormulaIds.has(key), "公式推導指向不存在的公式：" + key);
  check(typeof derivation.title === "string" && derivation.title.trim().length > 0, "公式推導缺少 title：" + key);
  const steps = Array.isArray(derivation.steps) ? derivation.steps : [];
  check(steps.length >= 2, "公式推導至少要有 2 個步驟：" + key);
  formulaDerivationStepCount += steps.length;
  steps.forEach(function (step, index) {
    const label = "公式推導 " + key + " 第 " + (index + 1) + " 步";
    check(Boolean(step && typeof step === "object"), label + " 格式錯誤");
    if (!step || typeof step !== "object") {
      return;
    }
    check(typeof step.title === "string" && step.title.trim().length > 0, label + " 缺少 title");
    check((typeof step.body === "string" && step.body.trim().length > 0) || (typeof step.latex === "string" && step.latex.trim().length > 0), label + " 缺少 body 或 latex");
    if (typeof step.body === "string" && step.body.trim()) {
      checkRenderedMath(step.body, label);
    }
    if (typeof step.latex === "string" && step.latex.trim()) {
      formulaDerivationTexCount += 1;
      check(!/\$/.test(step.latex), label + " 的 LaTeX 不應含美元符號");
      check(!unicodeMathPattern.test(step.latex), label + " 不應含 Unicode 上下標");
      check(!rawMathOperatorPattern.test(step.latex), label + " 應使用 \\operatorname{Cov}／\\operatorname{Var}");
      check(!rawVariableDigitPattern.test(step.latex), label + " 的變數數字下標應使用 _");
      check(!overEscapedOperatorPattern.test(step.latex) && !repeatedEscapeOperatorPattern.test(step.latex), label + " 含重複跳脫的反斜線");
      if (katex) {
        try {
          katex.renderToString(step.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
          formulaDerivationCompiled += 1;
        } catch (error) {
          check(false, label + " 的 KaTeX 無法編譯：" + error.message);
        }
      }
    }
  });
  check(typeof derivation.result === "string" && derivation.result.trim().length > 0, "公式推導缺少 result：" + key);
  if (typeof derivation.result === "string" && derivation.result.trim()) {
    formulaDerivationTexCount += 1;
    check(!/\$/.test(derivation.result), "公式推導結果不應含美元符號：" + key);
    check(!unicodeMathPattern.test(derivation.result), "公式推導結果不應含 Unicode 上下標：" + key);
    check(!rawMathOperatorPattern.test(derivation.result), "公式推導結果應使用 \\operatorname{Cov}／\\operatorname{Var}：" + key);
    check(!rawVariableDigitPattern.test(derivation.result), "公式推導結果的變數數字下標應使用 _：" + key);
    if (katex) {
      try {
        katex.renderToString(derivation.result, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
        formulaDerivationCompiled += 1;
      } catch (error) {
        check(false, "公式推導結果無法編譯：" + key + "（" + error.message + "）");
      }
    }
  }
  if (typeof derivation.lead === "string" && derivation.lead.trim()) {
    checkRenderedMath(derivation.lead, "公式推導 " + key + " 的 lead");
  }
  if (typeof derivation.note === "string" && derivation.note.trim()) {
    checkRenderedMath(derivation.note, "公式推導 " + key + " 的 note");
  }
});
check(formulaDerivationStepCount >= 390, "公式推導應至少包含 390 個步驟（目前 " + formulaDerivationStepCount + " 步）");
check(!katex || formulaDerivationCompiled === formulaDerivationTexCount, "公式推導的 KaTeX 應全部可編譯（目前 " + formulaDerivationCompiled + "/" + formulaDerivationTexCount + "）");
check(formulaDerivationKeys.filter(function (key) { return macroFormulaIds.has(key); }).length === 21, "總體經濟學公式推導應有 21 筆");
check(formulaDerivationKeys.filter(function (key) { return investmentFormulaIds.has(key); }).length === 42, "投資學公式推導應有 42 筆");
check(formulaDerivationKeys.filter(function (key) { return statisticsFormulaIds.has(key); }).length === 42, "統計學公式推導應有 42 筆");
check(formulaDerivationKeys.filter(function (key) { return coreFormulaIds.has(key) && !macroFormulaIds.has(key) && !investmentFormulaIds.has(key); }).length === 6, "投資學核心公式應有 6 筆獨立推導");

const referenceIds = new Set(Object.keys(formulaReferences));
const knownFormulaIds = new Set([].concat(
  Array.from(macroFormulaIds),
  Array.from(investmentFormulaIds),
  Array.from(statisticsFormulaIds),
  Array.from(coreFormulaIds),
  Array.from(technicalFormulaIds),
  Array.from(ratioFormulaIds),
  Array.from(optionFormulaIds),
  Array.from(referenceIds)
));

Object.keys(formulaReferences).forEach(function (key) {
  const reference = formulaReferences[key];
  check(Boolean(reference && typeof reference === "object"), "先備公式格式錯誤：" + key);
  if (!reference || typeof reference !== "object") {
    return;
  }
  check(typeof reference.title === "string" && reference.title.trim().length > 0, "先備公式缺少 title：" + key);
  check(typeof reference.latex === "string" && reference.latex.trim().length > 0, "先備公式缺少 latex：" + key);
  if (typeof reference.note === "string" && reference.note.trim()) {
    checkRenderedMath(reference.note, "先備公式 " + key + " 的 note");
  }
  if (typeof reference.latex === "string" && reference.latex.trim()) {
    check(!/\$/.test(reference.latex), "先備公式 latex 不應含美元符號：" + key);
    check(!unicodeMathPattern.test(reference.latex), "先備公式不應含 Unicode 上下標：" + key);
    check(!rawMathOperatorPattern.test(reference.latex), "先備公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + key);
    check(!rawVariableDigitPattern.test(reference.latex), "先備公式的變數數字下標應使用 _：" + key);
    if (katex) {
      try {
        katex.renderToString(reference.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
      } catch (error) {
        check(false, "先備公式無法編譯：" + key + "（" + error.message + "）");
      }
    }
  }
  if (reference.steps !== undefined) {
    check(Array.isArray(reference.steps) && reference.steps.length >= 2, "先備公式步驟至少要有 2 個：" + key);
    (Array.isArray(reference.steps) ? reference.steps : []).forEach(function (step, index) {
      const label = "先備公式 " + key + " 第 " + (index + 1) + " 步";
      check(Boolean(step && typeof step === "object"), label + " 格式錯誤");
      if (!step || typeof step !== "object") {
        return;
      }
      check(typeof step.title === "string" && step.title.trim().length > 0, label + " 缺少 title");
      check((typeof step.body === "string" && step.body.trim().length > 0) || (typeof step.latex === "string" && step.latex.trim().length > 0), label + " 缺少 body 或 latex");
      if (typeof step.body === "string" && step.body.trim()) {
        checkRenderedMath(step.body, label);
      }
      if (typeof step.latex === "string" && step.latex.trim()) {
        check(!/\$/.test(step.latex), label + " 的 LaTeX 不應含美元符號");
        check(!unicodeMathPattern.test(step.latex), label + " 不應含 Unicode 上下標");
        check(!rawMathOperatorPattern.test(step.latex), label + " 應使用 \\operatorname{Cov}／\\operatorname{Var}");
        check(!rawVariableDigitPattern.test(step.latex), label + " 的變數數字下標應使用 _");
        if (katex) {
          try {
            katex.renderToString(step.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
          } catch (error) {
            check(false, label + " 的 KaTeX 無法編譯：" + error.message);
          }
        }
      }
    });
  }
});

Object.keys(formulaDerivationReferences).forEach(function (key) {
  check(Boolean(formulaDerivations[key]), "公式推導引用表指向不存在的推導：" + key);
  const references = formulaDerivationReferences[key];
  check(Array.isArray(references) && references.length > 0, "公式推導引用應為非空陣列：" + key);
  if (!Array.isArray(references)) {
    return;
  }
  const seen = new Set();
  references.forEach(function (reference) {
    check(typeof reference === "string" && reference.trim().length > 0, "公式推導引用缺少 id：" + key);
    check(knownFormulaIds.has(reference), "公式推導引用指向不存在的公式：" + key + " -> " + reference);
    check(reference !== key, "公式推導不應引用自己：" + key);
    check(!seen.has(reference), "公式推導引用重複：" + key + " -> " + reference);
    seen.add(reference);
  });
});

Object.keys(formulaDerivationAliases).forEach(function (key) {
  const target = formulaDerivationAliases[key];
  check(knownFormulaIds.has(key), "公式推導別名指向不存在的公式：" + key);
  check(typeof target === "string" && target.trim().length > 0, "公式推導別名缺少目標：" + key);
  check(Boolean(formulaDerivations[target]), "公式推導別名目標沒有推導：" + key + " -> " + target);
  check(key !== target, "公式推導別名不應指向自己：" + key);
});

const portfolioFormulaKey = "investment-04::學習重點 1：分散投資與投資組合報酬";
const portfolioFormulaEntry = formulaTex[portfolioFormulaKey];
const portfolioFormulaTex = typeof portfolioFormulaEntry === "string" ? portfolioFormulaEntry : portfolioFormulaEntry && portfolioFormulaEntry.tex;
check(/\\sigma_p\^2=w_1\^2\\sigma_1\^2\+w_2\^2\\sigma_2\^2/.test(portfolioFormulaTex || ""), "投資組合變異數公式應使用 \\sigma_p^2、w_1^2、\\sigma_1^2 等正確上下標");
check(ratioFormulas.every(function (entry) { return entry.latex && !/\$/.test(entry.latex); }), "比例公式應全部使用 KaTeX/LaTeX 語法");
check(optionPriorities.every(function (item) {
  return (item.formulas || []).every(function (formula) { return formula.latex && !/\$/.test(formula.latex); });
}), "選擇權公式應全部使用 KaTeX/LaTeX 語法");
ratioFormulas.forEach(function (entry) {
  if (!entry || typeof entry.latex !== "string") {
    return;
  }
  check(!unicodeMathPattern.test(entry.latex), "比例公式不應含 Unicode 上下標：" + (entry.name || entry.id));
  check(!rawMathOperatorPattern.test(entry.latex), "比例公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + (entry.name || entry.id));
  check(!rawVariableDigitPattern.test(entry.latex), "比例公式的變數數字下標應使用 _：" + (entry.name || entry.id));
  if (katex) {
    try {
      katex.renderToString(entry.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
    } catch (error) {
      check(false, "比例公式無法編譯：" + (entry.name || entry.id) + "（" + error.message + "）");
    }
  }
});
optionPriorities.forEach(function (item) {
  (item.formulas || []).forEach(function (formula) {
    if (!formula || typeof formula.latex !== "string") {
      return;
    }
    const label = (item.topic || "選擇權") + "／" + (formula.label || "公式");
    check(!unicodeMathPattern.test(formula.latex), "選擇權公式不應含 Unicode 上下標：" + label);
    check(!rawMathOperatorPattern.test(formula.latex), "選擇權公式應使用 \\operatorname{Cov}／\\operatorname{Var}：" + label);
    check(!rawVariableDigitPattern.test(formula.latex), "選擇權公式的變數數字下標應使用 _：" + label);
    if (katex) {
      try {
        katex.renderToString(formula.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
      } catch (error) {
        check(false, "選擇權公式無法編譯：" + label + "（" + error.message + "）");
      }
    }
  });
});
check(!macro.chapters.some(function (chapter) { return chapter.id.indexOf("law-") === 0; }), "總體經濟學不得混入證券法規章節");
check(!investment.chapters.some(function (chapter) { return chapter.id.indexOf("law-") === 0; }), "投資學不得混入證券法規章節");
check(!accounting.chapters.some(function (chapter) { return chapter.id.indexOf("law-") === 0; }), "會計學不得混入證券法規章節");

check(!investment.chapters.some(function (chapter) { return chapter.number === 12; }), "投資學不得自行補上第十二章");
check(!investment.chapters.some(function (chapter) { return chapter.id.indexOf("macro-") === 0; }), "投資學不得混入總體經濟學章節");
check(!macro.chapters.some(function (chapter) { return chapter.id.indexOf("investment-") === 0; }), "總體經濟學不得混入投資學章節");
check(!macro.chapters.some(function (chapter) { return chapter.id.indexOf("macro-") !== 0; }), "總體經濟學章節 ID 應以 macro- 開頭");
check(!investment.chapters.some(function (chapter) { return chapter.id.indexOf("investment-") !== 0; }), "投資學章節 ID 應以 investment- 開頭");
check(!accounting.chapters.some(function (chapter) { return chapter.id.indexOf("accounting-") !== 0; }), "會計學章節 ID 應以 accounting- 開頭");
check(!accounting.chapters.some(function (chapter) { return chapter.id.indexOf("macro-") === 0 || chapter.id.indexOf("investment-") === 0; }), "會計學不得混入其他科目章節");
check(!macro.chapters.some(function (chapter) { return chapter.id.indexOf("accounting-") === 0; }), "總體經濟學不得混入會計學章節");
check(!investment.chapters.some(function (chapter) { return chapter.id.indexOf("accounting-") === 0; }), "投資學不得混入會計學章節");
check(macro.parts.map(function (part) { return part.number; }).join(",") === "1,2", "總體經濟學應包含 Part 1 與 Part 2");

const allChapters = content.subjects.reduce(function (all, subject) {
  return all.concat(subject.chapters);
}, []);
const subsectionDiagramKeys = new Set();
const chapterIds = allChapters.map(function (chapter) { return chapter.id; });
check(new Set(chapterIds).size === chapterIds.length, "章節 ID 不得重複");

const sourceIds = new Set(content.sources.map(function (source) { return source.id; }));
allChapters.forEach(function (chapter) {
  check(Array.isArray(chapter.sourceIds) && chapter.sourceIds.length > 0, chapter.id + " 缺少資料來源");
  (chapter.sourceIds || []).forEach(function (sourceId) {
    check(sourceIds.has(sourceId), chapter.id + " 引用不存在的來源：" + sourceId);
  });
  check(Array.isArray(chapter.sections) && chapter.sections.length > 0, chapter.id + " 缺少學習單元");
});

allChapters.forEach(function (chapter) {
  chapter.sections.forEach(function (section, index) {
    check(Array.isArray(section.body) && section.body.length > 0, chapter.id + " 第 " + (index + 1) + " 單元缺少正文");
    if (section.layout === "table-only") {
      check(Boolean(section.table), chapter.id + " 第 " + (index + 1) + " 單元缺少比較表");
    } else {
      check(Array.isArray(section.terms) && section.terms.length > 0, chapter.id + " 第 " + (index + 1) + " 單元缺少名詞");
      check(Array.isArray(section.points) && section.points.length > 0, chapter.id + " 第 " + (index + 1) + " 單元缺少考試重點");
    }
    (section.terms || []).forEach(function (term) {
      check(Array.isArray(term) && term.length === 2 && term[0] && term[1], chapter.id + " 有格式錯誤的名詞卡");
      if (Array.isArray(term) && term.length === 2) {
        checkRenderedMath(term[0], chapter.id + " 第 " + (index + 1) + " 單元名詞");
        checkRenderedMath(term[1], chapter.id + " 第 " + (index + 1) + " 單元名詞解釋");
      }
    });
    (section.body || []).forEach(function (text, paragraphIndex) {
      checkRenderedMath(text, chapter.id + " 第 " + (index + 1) + " 單元正文 " + (paragraphIndex + 1));
    });
    if (section.table) {
      const table = section.table;
      check(Array.isArray(table.columns) && table.columns.length >= 2, chapter.id + " 第 " + (index + 1) + " 單元比較表缺少欄位");
      check(Array.isArray(table.rows) && table.rows.length > 0, chapter.id + " 第 " + (index + 1) + " 單元比較表缺少資料列");
      const columnCount = Array.isArray(table.columns) ? table.columns.length : 0;
      (table.columns || []).forEach(function (column, columnIndex) {
        check(typeof column === "string" && column.trim().length > 0, chapter.id + " 第 " + (index + 1) + " 單元比較表第 " + (columnIndex + 1) + " 欄缺少標題");
      });
      (table.rows || []).forEach(function (row, rowIndex) {
        check(Array.isArray(row) && row.length === columnCount, chapter.id + " 第 " + (index + 1) + " 單元比較表第 " + (rowIndex + 1) + " 列欄位數不一致");
        (row || []).forEach(function (cell, cellIndex) {
          check(typeof cell === "string" && cell.trim().length > 0, chapter.id + " 第 " + (index + 1) + " 單元比較表第 " + (rowIndex + 1) + " 列第 " + (cellIndex + 1) + " 格為空");
          checkRenderedMath(cell, chapter.id + " 第 " + (index + 1) + " 單元比較表第 " + (rowIndex + 1) + " 列第 " + (cellIndex + 1) + " 格");
        });
      });
      if (table.note) {
        checkRenderedMath(table.note, chapter.id + " 第 " + (index + 1) + " 單元比較表註記");
      }
    }
    (section.subsections || []).forEach(function (sub, subIndex) {
      const label = chapter.id + " 第 " + (index + 1) + " 單元補充 " + (subIndex + 1);
      if (sub.diagramKey) {
        const diagramKey = sub.diagramKey;
        const boundDiagram = diagrams[diagramKey] || investmentDiagrams[diagramKey] || accountingDiagrams[diagramKey];
        check(typeof diagramKey === "string" && diagramKey.length > 0, label + " diagramKey 為空");
        check(Boolean(boundDiagram), label + " diagramKey 指向不存在的模型圖：" + diagramKey);
        if (typeof diagramKey === "string" && boundDiagram) {
          check(boundDiagram.sectionTitle === section.title, label + " diagramKey 節次標題不符：" + diagramKey);
          check(diagramKey.indexOf(chapter.id + "#" + index) === 0, label + " diagramKey 不屬於本章節：" + diagramKey);
        }
        check(!subsectionDiagramKeys.has(diagramKey), label + " diagramKey 重複綁定：" + diagramKey);
        subsectionDiagramKeys.add(diagramKey);
      }
      check(typeof sub.title === "string" && sub.title.trim().length > 0, label + "缺少標題");
      check(Array.isArray(sub.body) && sub.body.length > 0, label + "缺少正文");
      (sub.body || []).forEach(function (text, paragraphIndex) {
        checkRenderedMath(text, label + "正文 " + (paragraphIndex + 1));
      });
      if (sub.table) {
        const table = sub.table;
        check(Array.isArray(table.columns) && table.columns.length >= 2, label + "表格缺少欄位");
        check(Array.isArray(table.rows) && table.rows.length > 0, label + "表格缺少資料列");
        const columnCount = Array.isArray(table.columns) ? table.columns.length : 0;
        (table.columns || []).forEach(function (column, columnIndex) {
          check(typeof column === "string" && column.trim().length > 0, label + "表格第 " + (columnIndex + 1) + " 欄缺少標題");
        });
        (table.rows || []).forEach(function (row, rowIndex) {
          check(Array.isArray(row) && row.length === columnCount, label + "表格第 " + (rowIndex + 1) + " 列欄位數不一致");
          (row || []).forEach(function (cell, cellIndex) {
            check(typeof cell === "string" && cell.trim().length > 0, label + "表格第 " + (rowIndex + 1) + " 列第 " + (cellIndex + 1) + " 格為空");
            checkRenderedMath(cell, label + "表格第 " + (rowIndex + 1) + " 列第 " + (cellIndex + 1) + " 格");
          });
        });
        if (table.note) {
          checkRenderedMath(table.note, label + "表格註記");
        }
      }
      if (sub.formula) {
        check(typeof sub.formula === "string" && sub.formula.trim().length > 0, label + "公式為空");
        if (katex) {
          try {
            katex.renderToString(sub.formula, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
          } catch (error) {
            check(false, label + "公式無法編譯：" + error.message);
          }
        }
      }
    });
    (section.points || []).forEach(function (text, pointIndex) {
      checkRenderedMath(text, chapter.id + " 第 " + (index + 1) + " 單元考試重點 " + (pointIndex + 1));
    });
    if (section.memory) {
      checkRenderedMath(section.memory, chapter.id + " 第 " + (index + 1) + " 單元記憶卡");
    }
    if (section.formula) {
      check(!/undefined|NaN/.test(section.formula), chapter.id + " 的公式含 undefined 或 NaN");
    }
    if (section.ratioFormulaId) {
      const linkedRatio = ratioFormulas.find(function (entry) {
        return entry.id === section.ratioFormulaId;
      });
      check(Boolean(linkedRatio), chapter.id + " 第 " + (index + 1) + " 單元引用不存在的比例公式：" + section.ratioFormulaId);
      check(!section.formula, chapter.id + " 第 " + (index + 1) + " 單元同時有 formula 與 ratioFormulaId，會形成雙來源");
    }
  });
});

const totalSections = allChapters.reduce(function (sum, chapter) { return sum + chapter.sections.length; }, 0);
const totalTerms = allChapters.reduce(function (sum, chapter) {
  const keys = new Set();
  chapter.sections.forEach(function (section) {
    section.terms.forEach(function (term) { keys.add(term[0]); });
  });
  return sum + keys.size;
}, 0);

const diagramKeys = Object.keys(diagrams);
check(diagramKeys.length >= 22, "總體經濟學章節圖應至少 22 張（目前 " + diagramKeys.length + " 張）");

const rawDiagramKeys = [];
diagramFiles.forEach(function (file) {
  const text = fs.readFileSync(path.join(siteDir, "assets", file), "utf8");
  const matches = text.match(/^\s{2}"(macro-\d+#\d+(?:-\d+)?)":\s*\{/gm) || [];
  matches.forEach(function (match) {
    rawDiagramKeys.push(match.trim().split('"')[1]);
  });
});
check(new Set(rawDiagramKeys).size === rawDiagramKeys.length, "模型圖鍵值不得重複（含跨檔案）");
check(rawDiagramKeys.length === diagramKeys.length, "模型圖載入數量與檔案定義數量不一致（檔案 " + rawDiagramKeys.length + "、載入 " + diagramKeys.length + "）");

const macroChapterMap = {};
macro.chapters.forEach(function (chapter) {
  macroChapterMap[chapter.id] = chapter;
});

const svgIds = [];

diagramKeys.forEach(function (key) {
  const keyParts = key.split("#");
  const sectionToken = keyParts[1] || "";
  check(keyParts.length === 2 && keyParts[0].indexOf("macro-") === 0 && /^\d+(?:-\d+)?$/.test(sectionToken), "模型圖只能掛在總體經濟學章節，鍵值格式：" + key);
  const chapter = macroChapterMap[keyParts[0]];
  check(Boolean(chapter), "模型圖指向不存在的總體經濟學章節：" + key);
  if (!chapter) {
    return;
  }
  const sectionIndex = Number(sectionToken.split("-")[0]);
  check(Number.isInteger(sectionIndex) && sectionIndex >= 0 && sectionIndex < chapter.sections.length, "模型圖節次超出範圍：" + key);
  const section = chapter.sections[sectionIndex];
  if (!section) {
    return;
  }
  const diagram = diagrams[key];
  check(diagram.sectionTitle === section.title, "模型圖節次標題不符：" + key + "（" + diagram.sectionTitle + "）");
  check(typeof diagram.title === "string" && diagram.title.length > 0, "模型圖缺少標題：" + key);
  check(typeof diagram.caption === "string" && diagram.caption.length > 0, "模型圖缺少圖說：" + key);
  const svg = String(diagram.svg || "").trim();
  check(svg.indexOf("<svg") === 0, "模型圖缺少 SVG 開頭：" + key);
  check(svg.slice(-6) === "</svg>", "模型圖 SVG 未正確結束：" + key);
  check(/viewBox="/.test(svg), "模型圖 SVG 缺少 viewBox：" + key);
  check(/role="img"/.test(svg), "模型圖 SVG 缺少 role=\"img\"：" + key);
  check(/aria-labelledby="/.test(svg), "模型圖 SVG 缺少 aria-labelledby：" + key);
  check(/<title /.test(svg), "模型圖 SVG 缺少 title：" + key);
  check((svg.match(/<text\b/g) || []).length >= 4, "模型圖 SVG 缺少座標或文字標示：" + key);
  const labelledBy = svg.match(/aria-labelledby="([^"]+)"/);
  if (labelledBy) {
    labelledBy[1].split(/\s+/).forEach(function (id) {
      const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      check(new RegExp('id="' + escapedId + '"').test(svg), "模型圖 aria-labelledby 指向不存在的 ID：" + key + "（" + id + "）");
    });
  }
  const idMatches = svg.match(/\bid="[^"]+"/g) || [];
  idMatches.forEach(function (match) {
    const id = match.slice(4, -1);
    check(svgIds.indexOf(id) === -1, "模型圖 SVG ID 重複：" + key + "（" + id + "）");
    svgIds.push(id);
  });
  check(!/<script|javascript:|xlink:href|<image|<use /i.test(svg), "模型圖 SVG 含不安全的標籤或外部參照：" + key);
  check(!/https?:\/\/(?!www\.w3\.org)/.test(svg), "模型圖 SVG 含外部資源連結：" + key);
  ["variables", "parameters"].forEach(function (field) {
    const label = field === "variables" ? "變數" : "參數";
    const rows = diagram[field];
    check(Array.isArray(rows) && rows.length > 0, "模型圖缺少" + label + "表：" + key);
    (rows || []).forEach(function (row) {
      check(Array.isArray(row) && row.length === 3 && row[0] && row[1] && row[2], "模型圖" + label + "格式錯誤：" + key);
    });
  });
  const variableSymbols = (diagram.variables || []).map(function (row) { return row[0]; });
  (diagram.parameters || []).forEach(function (row) {
    check(variableSymbols.indexOf(row[0]) === -1, "模型圖變數與參數符號重複：" + key + "（" + row[0] + "）");
  });
  check(typeof diagram.note === "string" && diagram.note.length > 0, "模型圖缺少示意提醒：" + key);
  check(typeof diagram.formula === "string" && diagram.formula.trim().length > 0, "模型圖缺少 KaTeX 模型式：" + key);
  if (katex && typeof diagram.formula === "string") {
    try {
      katex.renderToString(diagram.formula, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
    } catch (error) {
      check(false, "模型圖 KaTeX 公式無法編譯：" + key + "（" + error.message + "）");
    }
  }
});

/* 投資學教學圖表：與總體模型圖共用相同的 SVG 結構與無障礙檢查。 */
const investmentDiagramKeys = Object.keys(investmentDiagrams);
check(investmentDiagramKeys.length >= 9, "投資學教學圖應至少 9 張（目前 " + investmentDiagramKeys.length + " 張）");

const rawInvestmentKeys = [];
investmentDiagramFiles.forEach(function (file) {
  const text = fs.readFileSync(path.join(siteDir, "assets", file), "utf8");
  const matches = text.match(/^\s{2}"(investment-\d+#\d+(?:-\d+)?)":\s*\{/gm) || [];
  matches.forEach(function (match) {
    rawInvestmentKeys.push(match.trim().split('"')[1]);
  });
});
check(new Set(rawInvestmentKeys).size === rawInvestmentKeys.length, "投資學教學圖鍵值不得重複");
check(rawInvestmentKeys.length === investmentDiagramKeys.length, "投資學教學圖載入數量與檔案定義數量不一致（檔案 " + rawInvestmentKeys.length + "、載入 " + investmentDiagramKeys.length + "）");

investmentDiagramKeys.forEach(function (key) {
  const keyParts = key.split("#");
  check(keyParts.length === 2 && keyParts[0].indexOf("investment-") === 0 && /^investment-\d+#\d+(?:-\d+)?$/.test(key), "投資學教學圖只能掛在投資學章節，鍵值格式：" + key);
  const chapter = investmentChapterMap[keyParts[0]];
  check(Boolean(chapter), "投資學教學圖指向不存在的章節：" + key);
  if (!chapter) {
    return;
  }
  const sectionIndex = parseInt(keyParts[1], 10);
  check(Number.isInteger(sectionIndex) && sectionIndex >= 0 && sectionIndex < chapter.sections.length, "投資學教學圖節次超出範圍：" + key);
  const section = chapter.sections[sectionIndex];
  if (!section) {
    return;
  }
  const diagram = investmentDiagrams[key];
  check(diagram.sectionTitle === section.title, "投資學教學圖節次標題不符：" + key + "（" + diagram.sectionTitle + "）");
  check(typeof diagram.title === "string" && diagram.title.length > 0, "投資學教學圖缺少標題：" + key);
  check(typeof diagram.caption === "string" && diagram.caption.length > 0, "投資學教學圖缺少圖說：" + key);
  const svg = String(diagram.svg || "").trim();
  check(svg.indexOf("<svg") === 0, "投資學教學圖缺少 SVG 開頭：" + key);
  check(svg.slice(-6) === "</svg>", "投資學教學圖 SVG 未正確結束：" + key);
  check(/viewBox="/.test(svg), "投資學教學圖 SVG 缺少 viewBox：" + key);
  check(/role="img"/.test(svg), "投資學教學圖 SVG 缺少 role=\"img\"：" + key);
  check(/aria-labelledby="/.test(svg), "投資學教學圖 SVG 缺少 aria-labelledby：" + key);
  check(/<title /.test(svg), "投資學教學圖 SVG 缺少 title：" + key);
  const labelledBy = svg.match(/aria-labelledby="([^"]+)"/);
  if (labelledBy) {
    labelledBy[1].split(/\s+/).forEach(function (id) {
      const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      check(new RegExp('id="' + escapedId + '"').test(svg), "投資學教學圖 aria-labelledby 指向不存在的 ID：" + key + "（" + id + "）");
    });
  }
  const idMatches = svg.match(/\bid="[^"]+"/g) || [];
  idMatches.forEach(function (match) {
    const id = match.slice(4, -1);
    check(svgIds.indexOf(id) === -1, "投資學教學圖 SVG ID 重複：" + key + "（" + id + "）");
    svgIds.push(id);
  });
  check(!/<script|javascript:|xlink:href|<image|<use /i.test(svg), "投資學教學圖 SVG 含不安全的標籤或外部參照：" + key);
  check(!/https?:\/\/(?!www\.w3\.org)/.test(svg), "投資學教學圖 SVG 含外部資源連結：" + key);
  ["variables", "parameters"].forEach(function (field) {
    const label = field === "variables" ? "變數" : "參數";
    const rows = diagram[field];
    check(Array.isArray(rows) && rows.length > 0, "投資學教學圖缺少" + label + "表：" + key);
    (rows || []).forEach(function (row) {
      check(Array.isArray(row) && row.length === 3 && row[0] && row[1] && row[2], "投資學教學圖" + label + "格式錯誤：" + key);
    });
  });
  const variableSymbols = (diagram.variables || []).map(function (row) { return row[0]; });
  (diagram.parameters || []).forEach(function (row) {
    check(variableSymbols.indexOf(row[0]) === -1, "投資學教學圖變數與參數符號重複：" + key + "（" + row[0] + "）");
  });
  check(typeof diagram.note === "string" && diagram.note.length > 0, "投資學教學圖缺少示意提醒：" + key);
});

/* 會計學教學流程圖：與總體模型圖、投資學教學圖共用相同的 SVG 結構與無障礙檢查。 */
const accountingDiagramKeys = Object.keys(accountingDiagrams);
check(accountingDiagramKeys.length >= 1, "會計學教學流程圖應至少 1 張（目前 " + accountingDiagramKeys.length + " 張）");

const rawAccountingKeys = [];
accountingDiagramFiles.forEach(function (file) {
  const text = fs.readFileSync(path.join(siteDir, "assets", file), "utf8");
  const matches = text.match(/^\s{2}"(accounting-\d+#\d+(?:-\d+)?)":\s*\{/gm) || [];
  matches.forEach(function (match) {
    rawAccountingKeys.push(match.trim().split('"')[1]);
  });
});
check(new Set(rawAccountingKeys).size === rawAccountingKeys.length, "會計學教學流程圖鍵值不得重複");
check(rawAccountingKeys.length === accountingDiagramKeys.length, "會計學教學流程圖載入數量與檔案定義數量不一致（檔案 " + rawAccountingKeys.length + "、載入 " + accountingDiagramKeys.length + "）");
check(read("site/index.html").indexOf("assets/bootstrap.js") !== -1 && read("site/assets/bootstrap.js").indexOf("diagrams-accounting.js") !== -1, "index.html 或 bootstrap 未載入會計學教學流程圖資料檔");

accountingDiagramKeys.forEach(function (key) {
  const keyParts = key.split("#");
  check(keyParts.length === 2 && keyParts[0].indexOf("accounting-") === 0 && /^accounting-\d+#\d+(?:-\d+)?$/.test(key), "會計學教學流程圖只能掛在會計學章節，鍵值格式：" + key);
  const chapter = accountingChapterMap[keyParts[0]];
  check(Boolean(chapter), "會計學教學流程圖指向不存在的章節：" + key);
  if (!chapter) {
    return;
  }
  const sectionIndex = parseInt(keyParts[1], 10);
  check(Number.isInteger(sectionIndex) && sectionIndex >= 0 && sectionIndex < chapter.sections.length, "會計學教學流程圖節次超出範圍：" + key);
  const section = chapter.sections[sectionIndex];
  if (!section) {
    return;
  }
  const diagram = accountingDiagrams[key];
  check(diagram.sectionTitle === section.title, "會計學教學流程圖節次標題不符：" + key + "（" + diagram.sectionTitle + "）");
  check(diagram.kicker === "教學流程圖", "會計學教學流程圖應標示為教學流程圖：" + key);
  check(typeof diagram.title === "string" && diagram.title.length > 0, "會計學教學流程圖缺少標題：" + key);
  check(typeof diagram.caption === "string" && diagram.caption.length > 0, "會計學教學流程圖缺少圖說：" + key);
  const svg = String(diagram.svg || "").trim();
  check(svg.indexOf("<svg") === 0, "會計學教學流程圖缺少 SVG 開頭：" + key);
  check(svg.slice(-6) === "</svg>", "會計學教學流程圖 SVG 未正確結束：" + key);
  check(/viewBox="/.test(svg), "會計學教學流程圖 SVG 缺少 viewBox：" + key);
  check(/role="img"/.test(svg), "會計學教學流程圖 SVG 缺少 role=\"img\"：" + key);
  check(/aria-labelledby="/.test(svg), "會計學教學流程圖 SVG 缺少 aria-labelledby：" + key);
  check(/<title /.test(svg), "會計學教學流程圖 SVG 缺少 title：" + key);
  check(/<desc /.test(svg), "會計學教學流程圖 SVG 缺少 desc：" + key);
  const labelledBy = svg.match(/aria-labelledby="([^"]+)"/);
  if (labelledBy) {
    labelledBy[1].split(/\s+/).forEach(function (id) {
      const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      check(new RegExp('id="' + escapedId + '"').test(svg), "會計學教學流程圖 aria-labelledby 指向不存在的 ID：" + key + "（" + id + "）");
    });
  }
  const idMatches = svg.match(/\bid="[^"]+"/g) || [];
  idMatches.forEach(function (match) {
    const id = match.slice(4, -1);
    check(svgIds.indexOf(id) === -1, "會計學教學流程圖 SVG ID 重複：" + key + "（" + id + "）");
    svgIds.push(id);
  });
  check(!/<script|javascript:|xlink:href|<image|<use /i.test(svg), "會計學教學流程圖 SVG 含不安全的標籤或外部參照：" + key);
  check(!/https?:\/\/(?!www\.w3\.org)/.test(svg), "會計學教學流程圖 SVG 含外部資源連結：" + key);
  ["variables", "parameters"].forEach(function (field) {
    const label = field === "variables" ? "流程節點" : "會計基礎";
    const rows = diagram[field];
    check(Array.isArray(rows) && rows.length > 0, "會計學教學流程圖缺少" + label + "表：" + key);
    (rows || []).forEach(function (row) {
      check(Array.isArray(row) && row.length === 3 && row[0] && row[1] && row[2], "會計學教學流程圖" + label + "格式錯誤：" + key);
    });
  });
  const variableSymbols = (diagram.variables || []).map(function (row) { return row[0]; });
  (diagram.parameters || []).forEach(function (row) {
    check(variableSymbols.indexOf(row[0]) === -1, "會計學教學流程圖變數與參數符號重複：" + key + "（" + row[0] + "）");
  });
  check(typeof diagram.note === "string" && diagram.note.length > 0, "會計學教學流程圖缺少示意提醒：" + key);
});

const allSvgIds = new Map();
const duplicateSvgIds = [];
diagramKeys.concat(investmentDiagramKeys, accountingDiagramKeys).forEach(function (key) {
  const source = diagrams[key] || investmentDiagrams[key] || accountingDiagrams[key] || {};
  const idMatches = String(source.svg || "").match(/\bid="[^"]+"/g) || [];
  idMatches.forEach(function (match) {
    const id = match.slice(4, -1);
    if (allSvgIds.has(id)) {
      duplicateSvgIds.push(id + "（" + allSvgIds.get(id) + "、" + key + "）");
    } else {
      allSvgIds.set(id, key);
    }
  });
});
check(duplicateSvgIds.length === 0, "模型總覽頁的 SVG ID 不得重複：" + duplicateSvgIds.join("、"));
check(allSvgIds.size > 0, "模型圖應包含可供 aria-labelledby 參照的 SVG ID");

/* 諾貝爾年表與圖組：表格保留 1969–2026 的連續屆別，圖組與年表共用 group ID。 */
const nobelRows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
const nobelGroups = Array.isArray(nobelData.groups) ? nobelData.groups : [];
const nobelDiagramKeys = Object.keys(nobelDiagrams);
const nobelGroupMap = {};
const nobelRowYears = [];

check(nobelRows.length >= 58, "諾貝爾年表應至少 58 屆（目前 " + nobelRows.length + " 屆）");
check(nobelRows.some(function (row) { return row.year === 2026; }), "諾貝爾年表應包含 2026 屆");
check(nobelData.meta && String(nobelData.meta.period || "").indexOf("2026") !== -1, "諾貝爾年表期間應標到 2026");

nobelGroups.forEach(function (group) {
  check(typeof group.id === "string" && /^nobel-\d+$/.test(group.id), "諾貝爾圖組 ID 格式錯誤：" + group.id);
  check(!nobelGroupMap[group.id], "諾貝爾圖組 ID 重複：" + group.id);
  nobelGroupMap[group.id] = group;
  check(typeof group.title === "string" && group.title.length > 0, "諾貝爾圖組缺少標題：" + group.id);
  check(typeof group.description === "string" && group.description.length > 0, "諾貝爾圖組缺少說明：" + group.id);
});

nobelRows.forEach(function (row, index) {
  check(Number.isInteger(row.year), "諾貝爾年表年份格式錯誤（第 " + (index + 1) + " 列）");
  check(typeof row.laureates === "string" && row.laureates.length > 0, "諾貝爾年表缺少得主：" + row.year);
  check(typeof row.field === "string" && row.field.length > 0, "諾貝爾年表缺少研究領域：" + row.year);
  check(typeof row.formula === "string" && row.formula.length > 0, "諾貝爾年表缺少代表模型／公式：" + row.year);
  check(typeof row.conclusion === "string" && row.conclusion.length > 0, "諾貝爾年表缺少核心結論：" + row.year);
  check(Boolean(nobelGroupMap[row.group]), "諾貝爾年表指向不存在的圖組：" + row.year + "（" + row.group + "）");
  check(nobelRowYears.indexOf(row.year) === -1, "諾貝爾年表年份重複：" + row.year);
  nobelRowYears.push(row.year);
});
check(nobelRows.length > 0 && nobelRows[0].year === 1969, "諾貝爾年表應從 1969 年開始");
if (nobelRows.length) {
  check(nobelRows[nobelRows.length - 1].year === 2026, "諾貝爾年表最後一屆應為 2026");
}
check(nobelRows.every(function (row, index) {
  return index === 0 || row.year === nobelRows[index - 1].year + 1;
}), "諾貝爾年表年份應連續");

check(nobelDiagramKeys.length === nobelGroups.length, "諾貝爾圖組數量與載入模型圖數量不一致（圖組 " + nobelGroups.length + "、模型圖 " + nobelDiagramKeys.length + "）");
const rawNobelDiagramKeys = [];
nobelDiagramFiles.forEach(function (file) {
  const text = fs.readFileSync(path.join(siteDir, "assets", file), "utf8");
  const matches = text.match(/^\s{2}"(nobel-\d+)":\s*\{/gm) || [];
  matches.forEach(function (match) {
    rawNobelDiagramKeys.push(match.trim().split('"')[1]);
  });
});
check(new Set(rawNobelDiagramKeys).size === rawNobelDiagramKeys.length, "諾貝爾模型圖鍵值不得重複");
check(rawNobelDiagramKeys.length === nobelDiagramKeys.length, "諾貝爾模型圖載入數量與檔案定義數量不一致（檔案 " + rawNobelDiagramKeys.length + "、載入 " + nobelDiagramKeys.length + "）");

nobelDiagramKeys.forEach(function (key) {
  check(/^nobel-\d+$/.test(key), "諾貝爾模型圖鍵值格式錯誤：" + key);
  check(Boolean(nobelGroupMap[key]), "諾貝爾模型圖沒有對應的圖組：" + key);
  const diagram = nobelDiagrams[key];
  check(typeof diagram.title === "string" && diagram.title.length > 0, "諾貝爾模型圖缺少標題：" + key);
  check(typeof diagram.caption === "string" && diagram.caption.length > 0, "諾貝爾模型圖缺少圖說：" + key);
  const svg = String(diagram.svg || "").trim();
  check(svg.indexOf("<svg") === 0, "諾貝爾模型圖缺少 SVG 開頭：" + key);
  check(svg.slice(-6) === "</svg>", "諾貝爾模型圖 SVG 未正確結束：" + key);
  check(/viewBox="/.test(svg), "諾貝爾模型圖 SVG 缺少 viewBox：" + key);
  check(/role="img"/.test(svg), "諾貝爾模型圖 SVG 缺少 role=\"img\"：" + key);
  check(/aria-labelledby="/.test(svg), "諾貝爾模型圖 SVG 缺少 aria-labelledby：" + key);
  check(/<title /.test(svg), "諾貝爾模型圖 SVG 缺少 title：" + key);
  const labelledBy = svg.match(/aria-labelledby="([^"]+)"/);
  if (labelledBy) {
    labelledBy[1].split(/\s+/).forEach(function (id) {
      const escapedId = id.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      check(new RegExp('id="' + escapedId + '"').test(svg), "諾貝爾模型圖 aria-labelledby 指向不存在的 ID：" + key + "（" + id + "）");
    });
  }
  const idMatches = svg.match(/\bid="[^"]+"/g) || [];
  idMatches.forEach(function (match) {
    const id = match.slice(4, -1);
    check(!allSvgIds.has(id), "模型總覽頁的 SVG ID 不得重複：" + key + "（" + id + "）");
    if (!allSvgIds.has(id)) {
      allSvgIds.set(id, key);
    }
  });
  check(!/<script|javascript:|xlink:href|<image|<use /i.test(svg), "諾貝爾模型圖 SVG 含不安全的標籤或外部參照：" + key);
  check(!/https?:\/\/(?!www\.w3\.org)/.test(svg), "諾貝爾模型圖 SVG 含外部資源連結：" + key);
  ["variables", "parameters"].forEach(function (field) {
    const label = field === "variables" ? "變數" : "參數";
    const rows = diagram[field];
    check(Array.isArray(rows) && rows.length > 0, "諾貝爾模型圖缺少" + label + "表：" + key);
    (rows || []).forEach(function (row) {
      check(Array.isArray(row) && row.length === 3 && row[0] && row[1] && row[2], "諾貝爾模型圖" + label + "格式錯誤：" + key);
    });
  });
  const variableSymbols = (diagram.variables || []).map(function (row) { return row[0]; });
  (diagram.parameters || []).forEach(function (row) {
    check(variableSymbols.indexOf(row[0]) === -1, "諾貝爾模型圖變數與參數符號重複：" + key + "（" + row[0] + "）");
  });
  check(typeof diagram.note === "string" && diagram.note.length > 0, "諾貝爾模型圖缺少示意提醒：" + key);
});

nobelGroups.forEach(function (group) {
  const rows = nobelRows.filter(function (row) { return row.group === group.id; });
  check(rows.length > 0, "諾貝爾圖組沒有對應屆別：" + group.id);
  check(Boolean(nobelDiagrams[group.id]), "諾貝爾圖組缺少模型圖：" + group.id);
});

/* 總體經濟學學派演進圖：節點、模型錨點與諾貝爾年份都必須回指既有資料。 */
const macroModelAnchorSet = new Set(diagramKeys.map(function (key) {
  return "model-" + key.replace("#", "-");
}));
const evolutionStages = Array.isArray(macroEvolution.stages) ? macroEvolution.stages : [];
const evolutionNodes = [];
const evolutionStageIds = new Set();
const evolutionNodeIds = new Set();
const evolutionNobelYears = new Set();

check(Boolean(macroEvolution.meta && macroEvolution.meta.title && macroEvolution.meta.description && macroEvolution.meta.note), "學派演進圖缺少標題、說明或閱讀說明");
check(evolutionStages.length === 6, "學派演進圖應有 6 個階段（目前 " + evolutionStages.length + " 個）");

evolutionStages.forEach(function (stage, stageIndex) {
  const stageLabel = "學派演進圖第 " + (stageIndex + 1) + " 階段";
  check(typeof stage.id === "string" && stage.id.length > 0, stageLabel + "缺少 ID");
  check(!evolutionStageIds.has(stage.id), stageLabel + "的 ID 重複：" + stage.id);
  evolutionStageIds.add(stage.id);
  check(typeof stage.year === "string" && stage.year.length > 0, stageLabel + "缺少年份");
  check(typeof stage.period === "string" && stage.period.length > 0, stageLabel + "缺少期間");
  check(typeof stage.era === "string" && stage.era.length > 0, stageLabel + "缺少時代標題");
  check(typeof stage.transition === "string" && stage.transition.length > 0, stageLabel + "缺少演進說明");

  const nodes = Array.isArray(stage.nodes) ? stage.nodes : [];
  check(nodes.length > 0, stageLabel + "沒有學派節點");
  nodes.forEach(function (node) {
    evolutionNodes.push(node);
    const nodeLabel = stageLabel + "的節點";
    check(typeof node.id === "string" && node.id.length > 0, nodeLabel + "缺少 ID");
    check(!evolutionNodeIds.has(node.id), nodeLabel + " ID 重複：" + node.id);
    evolutionNodeIds.add(node.id);
    check(typeof node.kind === "string" && node.kind.length > 0, nodeLabel + "缺少節點類型");
    check(typeof node.school === "string" && node.school.length > 0, nodeLabel + "缺少學派名稱");
    check(typeof node.english === "string" && node.english.length > 0, nodeLabel + "缺少英文名稱");
    check(typeof node.period === "string" && node.period.length > 0, nodeLabel + "缺少期間");
    check(typeof node.founders === "string" && node.founders.length > 0, nodeLabel + "缺少提出者");
    check(typeof node.summary === "string" && node.summary.length > 0, nodeLabel + "缺少摘要");

    const anchors = Array.isArray(node.modelAnchors) ? node.modelAnchors : [];
    check(anchors.length > 0, nodeLabel + "沒有綁定模型");
    check(new Set(anchors).size === anchors.length, nodeLabel + "的模型錨點重複");
    anchors.forEach(function (anchor) {
      check(macroModelAnchorSet.has(anchor), nodeLabel + "引用不存在的模型錨點：" + anchor);
    });

    const years = Array.isArray(node.nobelYears) ? node.nobelYears : [];
    years.forEach(function (year) {
      check(nobelRowYears.indexOf(Number(year)) !== -1, nodeLabel + "引用不存在的諾貝爾年份：" + year);
      evolutionNobelYears.add(Number(year));
    });

    const refs = Array.isArray(node.chapterRefs) ? node.chapterRefs : [];
    check(refs.length > 0, nodeLabel + "沒有延伸閱讀章節");
    refs.forEach(function (ref) {
      const chapter = macroChapterMap[ref.chapterId];
      check(Boolean(chapter), nodeLabel + "引用不存在的章節：" + ref.chapterId);
      if (chapter) {
        check(Number.isInteger(ref.sectionIndex) && ref.sectionIndex >= 0 && ref.sectionIndex < chapter.sections.length, nodeLabel + "的章節節次超出範圍：" + ref.chapterId + " / " + ref.sectionIndex);
      }
      check(typeof ref.label === "string" && ref.label.length > 0, nodeLabel + "的延伸閱讀缺少標籤");
    });
  });
});

const evolutionModelLinkCount = evolutionNodes.reduce(function (sum, node) {
  return sum + (Array.isArray(node.modelAnchors) ? node.modelAnchors.length : 0);
}, 0);
check(evolutionNodes.length === 10, "學派演進圖應有 10 個學派／理論節點（目前 " + evolutionNodes.length + " 個）");
check(evolutionModelLinkCount === 23, "學派演進圖應有 23 個模型連結（目前 " + evolutionModelLinkCount + " 個）");
check(evolutionNobelYears.size === 15, "學派演進圖應包含 15 個不同的諾貝爾里程碑（目前 " + evolutionNobelYears.size + " 個）");
check(evolutionNodes.every(function (node) { return Array.isArray(node.modelAnchors) && node.modelAnchors.length > 0; }), "學派演進圖的每個節點都應綁定至少一個模型");


/* 歷屆考古題練習庫：確認證券四科 107–115 年、期貨三科 105–115 年，共 64 次、7,399 題。 */
const pastExamMeta = pastExams.meta || {};
const pastExamSubjects = Array.isArray(pastExams.subjects) ? pastExams.subjects : [];
const pastExamSessions = Array.isArray(pastExams.sessions) ? pastExams.sessions : [];
const pastExamQuestions = Array.isArray(pastExams.questions) ? pastExams.questions : [];
const pastExamSecuritiesSubjectIds = ["law", "investment", "accounting", "macro"];
const pastExamFuturesSubjectIds = ["futures-law", "futures-risk", "futures-derivatives"];
const pastExamSubjectIds = pastExamSecuritiesSubjectIds.concat(pastExamFuturesSubjectIds);
const pastExamExpectedSubjectTotals = {
  law: 938, investment: 952, accounting: 917, macro: 1029,
  "futures-law": 1190, "futures-risk": 1190, "futures-derivatives": 1183
};
const pastExamExpectedYearTotals = {
  105: 413, 106: 315, 107: 917, 108: 616, 109: 945, 110: 700,
  111: 693, 112: 700, 113: 707, 114: 700, 115: 693
};
const pastExamChapterMap = {};
content.subjects.forEach(function (subject) {
  subject.chapters.forEach(function (chapter) {
    pastExamChapterMap[chapter.id] = { chapter: chapter, subjectId: subject.id };
  });
});
function normalizeLawArticleNo(value) {
  return String(value == null ? "" : value)
    .replace(/^第\s*/, "")
    .replace(/\s*條$/, "")
    .replace(/\s*之\s*/g, "-")
    .replace(/\s+/g, "");
}
const pastExamLawArticleSets = {};
Object.keys(lawArticles).forEach(function (chapterId) {
  const articleSet = new Set();
  (lawArticles[chapterId].official || []).forEach(function (source) {
    (source.articles || []).forEach(function (article) {
      if (article.type === "article") articleSet.add(normalizeLawArticleNo(article.no));
    });
  });
  pastExamLawArticleSets[chapterId] = articleSet;
});
const pastExamExpectedChapterTotals = {
  // law
  "law-01": 201, "law-02": 240, "law-03": 168, "law-04": 50, "law-05": 29, "law-06": 7,
  "law-07": 20, "law-08": 21, "law-09": 12, "law-10": 15, "law-11": 55, "law-12": 33,
  "law-13": 88, "law-14": 5, "law-15": 9, "law-16": 14, "law-17": 14, "law-18": 15,
  "law-19": 21, "law-20": 9, "law-21": 0,
  // investment
  "investment-01": 4, "investment-02": 16, "investment-03": 93, "investment-04": 111, "investment-05": 102, "investment-06": 21,
  "investment-07": 175, "investment-08": 103, "investment-09": 78, "investment-10": 109, "investment-11": 66, "investment-13": 15,
  "investment-14": 7, "investment-15": 45, "investment-16": 41, "investment-17": 31,
  // accounting
  "accounting-01": 90, "accounting-02": 80, "accounting-03": 112, "accounting-04": 35, "accounting-05": 57, "accounting-06": 84,
  "accounting-07": 50, "accounting-08": 26, "accounting-09": 19, "accounting-10": 56, "accounting-11": 16, "accounting-12": 10,
  "accounting-13": 77, "accounting-14": 9, "accounting-15": 109, "accounting-16": 20, "accounting-17": 33, "accounting-18": 3,
  "accounting-19": 21, "accounting-20": 32, "accounting-21": 12, "accounting-22": 3, "accounting-23": 44,
  // macro（2026-11-26 新增古典學派章後，原 02–13 章號與 ID 已加 1）
  "macro-01": 62, "macro-02": 1, "macro-03": 59, "macro-04": 42, "macro-05": 42, "macro-06": 128,
  "macro-07": 54, "macro-08": 67, "macro-09": 59, "macro-10": 62, "macro-11": 170, "macro-12": 33,
  "macro-13": 199, "macro-14": 51,
};
const pastSearchIndex = loaded.pastSearchIndex || [];
const pastSearchWrittenQuestions = Array.isArray(pastWritten.questions) ? pastWritten.questions : [];
check(Array.isArray(pastSearchIndex), "考古題搜尋索引格式錯誤");
check(pastSearchIndex.length === pastExamQuestions.length + pastSearchWrittenQuestions.length, "考古題搜尋索引應包含全部 8,065 題選擇題與計算／申論題（目前 " + pastSearchIndex.length + " 題）");
const pastSearchIndexById = new Map();
pastSearchIndex.forEach(function (item, index) {
  check(Boolean(item) && typeof item.id === "string" && item.id.length > 0, "考古題搜尋索引缺少題目 ID：" + (index + 1));
  if (!item || typeof item.id !== "string") {
    return;
  }
  check(!pastSearchIndexById.has(item.id), "考古題搜尋索引題目重複：" + item.id);
  pastSearchIndexById.set(item.id, item);
  check(typeof item.stem === "string" && item.stem.trim().length > 0, "考古題搜尋索引題幹為空：" + item.id);
  if (item.type === "written") {
    check(Array.isArray(item.options) && item.options.length === 0, "計算／申論題搜尋索引不應有選項：" + item.id);
    check(Array.isArray(item.answer) && item.answer.length >= 1, "計算／申論題搜尋索引缺少參考解答：" + item.id);
  } else {
    check(Array.isArray(item.options) && (item.options.length === 3 || item.options.length === 4), "考古題搜尋索引選項應為三或四個：" + item.id);
    check(Array.isArray(item.answer) && item.answer.length >= 1 && item.answer.length <= 4, "考古題搜尋索引答案數量錯誤：" + item.id);
  }
});
pastExamQuestions.forEach(function (question) {
  const entry = pastSearchIndexById.get(question.id);
  check(Boolean(entry), "考古題搜尋索引缺少題目：" + question.id);
  if (entry) {
    check(entry.type !== "written", "選擇題搜尋索引類型錯誤：" + question.id);
    check(entry.stem === question.stem, "考古題搜尋索引題幹不是全文：" + question.id);
    check(JSON.stringify(entry.options) === JSON.stringify(question.options), "考古題搜尋索引選項與題庫不一致：" + question.id);
    check(JSON.stringify(entry.answer) === JSON.stringify(question.answer), "考古題搜尋索引答案與題庫不一致：" + question.id);
  }
});
pastSearchWrittenQuestions.forEach(function (question) {
  const entry = pastSearchIndexById.get(question.id);
  check(Boolean(entry), "計算／申論題搜尋索引缺少題目：" + question.id);
  if (entry) {
    check(entry.type === "written", "計算／申論題搜尋索引類型錯誤：" + question.id);
    check(entry.stem === question.stem, "計算／申論題搜尋索引題幹不是全文：" + question.id);
    check(Array.isArray(entry.options) && entry.options.length === 0, "計算／申論題搜尋索引不應有選項：" + question.id);
    check(JSON.stringify(entry.answer) === JSON.stringify(question.answer), "計算／申論題搜尋索引答案與題庫不一致：" + question.id);
  }
});

const pastExamChapterTotals = {};
const pastExamSessionMap = {};
const pastExamQuestionIds = new Set();
const pastExamQuestionKeys = new Set();
const pastExamSubjectTotals = {
  law: 0, investment: 0, accounting: 0, macro: 0,
  "futures-law": 0, "futures-risk": 0, "futures-derivatives": 0
};
const pastExamYearTotals = {};
const pastExamSessionSubjectCounts = {};
const pastExamSessionQuestionCounts = {};
const pastExamTextIssues = [];
const pastExamOptionContextIssues = [];

check(pastExamSessions.length === 64, "考古題練習庫應有 64 次考試（目前 " + pastExamSessions.length + " 次）");
check(pastExamQuestions.length === 7399, "考古題練習庫應有 7,399 題（目前 " + pastExamQuestions.length + " 題）");
check(pastExamSubjects.length === 7, "考古題練習庫應有七個專業科目");
check(pastExamSubjects.map(function (subject) { return subject.id; }).join(",") === pastExamSubjectIds.join(","), "考古題科目順序應為證券四科、期貨三科");
check(pastExamMeta.sessionCount === 64, "考古題 meta.sessionCount 應為 64");
check(pastExamMeta.questionCount === 7399, "考古題 meta.questionCount 應為 7,399");
check(pastExamMeta.subjectCount === 7, "考古題 meta.subjectCount 應為 7");
check(JSON.stringify(pastExamMeta.years) === JSON.stringify([105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115]), "考古題年度應為 105–115");

const pastExamExpectedSessionIds = [
  "107Q1", "107Q2", "107Q3", "107Q4",
  "108Q1", "108Q2", "108Q3", "108Q4",
  "109Q1", "109Q2", "109Q3", "109Q4",
  "110Q1", "110Q2", "110Q3",
  "111Q1", "111Q2", "111Q3",
  "112Q1", "112Q2", "112Q3",
  "113Q1", "113Q2", "113Q3",
  "114Q1", "114Q2", "114Q3",
  "115Q1", "115Q2", "115Q3",
  "futures-105Q1", "futures-105Q2", "futures-105Q3", "futures-105Q4",
  "futures-106Q1", "futures-106Q2", "futures-106Q4",
  "futures-107Q1", "futures-107Q2", "futures-107Q3", "futures-107Q4",
  "futures-108Q1",
  "futures-109Q1", "futures-109Q2", "futures-109Q3", "futures-109Q4",
  "futures-110Q1", "futures-110Q2", "futures-110Q3",
  "futures-111Q1", "futures-111Q2", "futures-111Q3",
  "futures-112Q1", "futures-112Q2", "futures-112Q3",
  "futures-113Q1", "futures-113Q2", "futures-113Q3",
  "futures-114Q1", "futures-114Q2", "futures-114Q3",
  "futures-115Q1", "futures-115Q2", "futures-115Q3"
];
check(pastExamSessions.map(function (session) { return session.id; }).sort().join(",") === pastExamExpectedSessionIds.slice().sort().join(","), "考古題考試次別應為證券 30 次與期貨 34 次，共 64 次");

pastExamSessions.forEach(function (session) {
  check(typeof session.id === "string" && /^(?:futures-)?\d{3}Q\d$/.test(session.id), "考古題考試次別 ID 格式錯誤：" + session.id);
  check(session.examType === "securities" || session.examType === "futures", "考古題考試類別錯誤：" + session.id);
  check(!pastExamSessionMap[session.id], "考古題考試次別 ID 重複：" + session.id);
  pastExamSessionMap[session.id] = session;
  check(pastExamMeta.years.indexOf(session.year) !== -1, "考古題考試年度不在範圍內：" + session.id);
  check(Number.isInteger(session.session) && session.session >= 1 && session.session <= 4, "考古題考試次別編號錯誤：" + session.id);
  check(typeof session.label === "string" && session.label.length > 0, "考古題考試次別缺少標籤：" + session.id);
  check(typeof session.shortLabel === "string" && session.shortLabel.length > 0, "考古題考試次別缺少短標籤：" + session.id);
  check(typeof session.questionUrl === "string" && session.questionUrl.indexOf("https://") === 0, "考古題試題連結應為 https：" + session.id);
  check(typeof session.answerUrl === "string" && session.answerUrl.indexOf("https://") === 0, "考古題解答連結應為 https：" + session.id);
  check(typeof session.sourceName === "string" && session.sourceName.length > 0, "考古題考試次別缺少來源名稱：" + session.id);
  check(Number.isInteger(session.questionCount) && session.questionCount > 0, "考古題考試次別題數錯誤：" + session.id);
  pastExamSessionSubjectCounts[session.id] = { law: 0, investment: 0, accounting: 0, macro: 0, "futures-law": 0, "futures-risk": 0, "futures-derivatives": 0 };
  pastExamSessionQuestionCounts[session.id] = 0;
});

pastExamQuestions.forEach(function (question) {
  check(Boolean(question) && typeof question === "object", "考古題題目資料格式錯誤");
  if (!question) {
    return;
  }
  check(typeof question.id === "string" && question.id.length > 0, "考古題題目缺少 ID");
  check(!pastExamQuestionIds.has(question.id), "考古題題目 ID 重複：" + question.id);
  pastExamQuestionIds.add(question.id);
  const questionKey = question.sessionId + "|" + question.subject + "|" + question.number;
  check(!pastExamQuestionKeys.has(questionKey), "考古題題目重複：" + questionKey);
  pastExamQuestionKeys.add(questionKey);
  const session = pastExamSessionMap[question.sessionId];
  check(Boolean(session), "考古題題目參照不存在的考試次別：" + question.sessionId);
  check(pastExamSubjectIds.indexOf(question.subject) !== -1, "考古題題目科目錯誤：" + question.id);
  const isFuturesQuestion = Boolean(session) && session.examType === "futures";
  if (!isFuturesQuestion) {
    const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? Array.from(new Set(question.sourceIds))
      : (question.sourceId ? [question.sourceId] : []);
    check(typeof question.sourceId === "string" && sourceIds.indexOf(question.sourceId) !== -1, "考古題題目主要出處錯誤：" + question.id);
    sourceIds.forEach(function (sourceId) {
      const sourceInfo = pastExamChapterMap[sourceId];
      check(Boolean(sourceInfo) && sourceInfo.subjectId === question.subject, "考古題題目出處錯誤：" + question.id + " / " + sourceId);
      if (sourceInfo) {
        pastExamChapterTotals[sourceId] = (pastExamChapterTotals[sourceId] || 0) + 1;
      }
    });
    const sourceRefs = Array.isArray(question.sourceRefs) ? question.sourceRefs : [];
    check(sourceRefs.length === sourceIds.length, "考古題題目節次出處數量錯誤：" + question.id);
    check(JSON.stringify(sourceRefs.map(function (ref) { return ref.chapterId; }).sort()) === JSON.stringify(sourceIds.slice().sort()), "考古題題目章節與節次出處不一致：" + question.id);
    sourceRefs.forEach(function (ref) {
      const refInfo = pastExamChapterMap[ref.chapterId];
      check(Boolean(refInfo) && refInfo.subjectId === question.subject && Number.isInteger(ref.sectionIndex) && ref.sectionIndex >= 1 && ref.sectionIndex <= refInfo.chapter.sections.length, "考古題題目節次出處錯誤：" + question.id + " / " + ref.chapterId + "#" + ref.sectionIndex);
      if (ref.articleNo) {
        const articleSet = pastExamLawArticleSets[ref.chapterId];
        check(Boolean(articleSet) && articleSet.has(normalizeLawArticleNo(ref.articleNo)), "考古題題目條號出處不存在：" + question.id + " / " + ref.chapterId + " 第" + ref.articleNo + "條");
      }
    });
  } else {
    const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? Array.from(new Set(question.sourceIds))
      : (question.sourceId ? [question.sourceId] : []);
    check(sourceIds.length > 0 && typeof question.sourceId === "string" && sourceIds.indexOf(question.sourceId) !== -1, "期貨考古題缺少章節出處：" + question.id);
    sourceIds.forEach(function (sourceId) {
      const sourceInfo = pastExamChapterMap[sourceId];
      check(Boolean(sourceInfo) && sourceInfo.subjectId === question.subject, "期貨考古題章節出處科目不符：" + question.id + " / " + sourceId);
      if (sourceInfo) {
        pastExamChapterTotals[sourceId] = (pastExamChapterTotals[sourceId] || 0) + 1;
      }
    });
    const sourceRefs = Array.isArray(question.sourceRefs) ? question.sourceRefs : [];
    check(sourceRefs.length === sourceIds.length, "期貨考古題章節節次出處數量錯誤：" + question.id);
    sourceRefs.forEach(function (ref) {
      const refInfo = pastExamChapterMap[ref.chapterId];
      check(Boolean(refInfo) && refInfo.subjectId === question.subject, "期貨考古題章節出處科目不符：" + question.id + " / " + ref.chapterId);
      check(sourceIds.indexOf(ref.chapterId) !== -1, "期貨考古題章節與節次出處不一致：" + question.id + " / " + ref.chapterId);
      check(Boolean(refInfo) && Number.isInteger(ref.sectionIndex) && ref.sectionIndex >= 1 && ref.sectionIndex <= refInfo.chapter.sections.length, "期貨考古題節次出處錯誤：" + question.id + " / " + ref.chapterId + "#" + ref.sectionIndex);
    });
  }
  check(Number.isInteger(question.number) && question.number >= 1, "考古題題號錯誤：" + question.id);
  if (session) {
    check(question.year === session.year && question.session === session.session, "考古題題目的年度／次別與考試次別不一致：" + question.id);
  }
  check(typeof question.stem === "string" && question.stem.trim().length > 0, "考古題題幹為空：" + question.id);
  check(Array.isArray(question.options) && (question.options.length === 3 || question.options.length === 4), "考古題選項應為三或四個：" + question.id);
  check(Array.isArray(question.answer) && question.answer.length >= 1 && question.answer.length <= 4, "考古題答案數量錯誤：" + question.id);
  if (Array.isArray(question.answer)) {
    check(new Set(question.answer).size === question.answer.length, "考古題答案不得重複：" + question.id);
    check(question.answer.every(function (letter) { return /^[A-D]$/.test(letter); }), "考古題答案字母錯誤：" + question.id);
  }
  if (Array.isArray(question.options)) {
    check(question.options.every(function (option) { return typeof option === "string" && option.trim().length > 0; }), "考古題選項不得為空：" + question.id);
    const optionText = question.options.join(" ");
    if (/依下列(?:資訊|資料)|(?:試|請)回答第\s*\d+|如下表所示|題組：|題為題組|請續背面作答/.test(optionText)) {
      pastExamOptionContextIssues.push(question.id);
    }
  }
  const text = String(question.stem || "") + " " + (Array.isArray(question.options) ? question.options.join(" ") : "");
  if (/請填應試號碼|專業科目|測驗試題|※\s*注意|請翻頁|請續背面作答|題組：|題為題組/.test(text)) {
    pastExamTextIssues.push(question.id);
  }
  if (session && pastExamSessionSubjectCounts[question.sessionId]) {
    pastExamSessionSubjectCounts[question.sessionId][question.subject] += 1;
    pastExamSessionQuestionCounts[question.sessionId] += 1;
  }
  if (pastExamSubjectIds.indexOf(question.subject) !== -1) {
    pastExamSubjectTotals[question.subject] += 1;
  }
  pastExamYearTotals[question.year] = (pastExamYearTotals[question.year] || 0) + 1;
});

check(pastExamTextIssues.length === 0, "考古題題幹或選項殘留頁首頁尾：" + pastExamTextIssues.join("、"));
check(pastExamOptionContextIssues.length === 0, "考古題選項不應包含共享題組說明：" + pastExamOptionContextIssues.join("、"));

const pastExamExplanations = loaded.pastExamExplanations || {};
const pastExamExplanationIds = Object.keys(pastExamExplanations);
check(pastExamExplanationIds.length === pastExamQuestions.length, "選擇題逐選項解析應涵蓋全部 7,399 題（目前 " + pastExamExplanationIds.length + " 題）");
pastExamExplanationIds.forEach(function (id) {
  check(pastExamQuestionIds.has(id), "選擇題逐選項解析指向不存在的題目：" + id);
});
pastExamQuestions.forEach(function (question) {
  const explanation = pastExamExplanations[question.id];
  check(Boolean(explanation) && typeof explanation === "object", "選擇題缺少逐選項解析：" + question.id);
  if (!explanation) {
    return;
  }
  check(typeof explanation.summary === "string" && explanation.summary.trim().length >= 10, "選擇題解析缺少摘要：" + question.id);
  if (typeof explanation.analysis === "string" && explanation.analysis.trim()) {
    check(explanation.analysis.trim().length >= 40, "選擇題解析補充說明過短：" + question.id);
    checkRenderedMath(explanation.analysis, "選擇題解析：" + question.id);
  }
  const optionKeys = explanation.options && typeof explanation.options === "object" ? Object.keys(explanation.options) : [];
  const expectedKeys = question.options.map(function (_, index) { return "ABCD"[index]; });
  check(optionKeys.length === expectedKeys.length && expectedKeys.every(function (letter) { return optionKeys.indexOf(letter) !== -1; }), "選擇題解析選項不完整：" + question.id);
  expectedKeys.forEach(function (letter) {
    const text = explanation.options && explanation.options[letter];
    check(typeof text === "string" && text.trim().length >= 8, "選擇題解析選項內容不足：" + question.id + " / " + letter);
  });
});

pastExamSessions.forEach(function (session) {
  check(session.questionCount === pastExamSessionQuestionCounts[session.id], "考古題考試次別題數與題目數不一致：" + session.id);
  const subjectIds = session.examType === "futures" ? pastExamFuturesSubjectIds : pastExamSecuritiesSubjectIds;
  subjectIds.forEach(function (subjectId) {
    check(session.counts && session.counts[subjectId] === pastExamSessionSubjectCounts[session.id][subjectId], "考古題科目題數不一致：" + session.id + " / " + subjectId);
    const numbers = pastExamQuestions.filter(function (question) {
      return question.sessionId === session.id && question.subject === subjectId;
    }).map(function (question) {
      return question.number;
    }).sort(function (a, b) { return a - b; });
    check(numbers.length === pastExamSessionSubjectCounts[session.id][subjectId], "考古題科目題目數量錯誤：" + session.id + " / " + subjectId);
    check(numbers.every(function (number, index) { return number === index + 1; }), "考古題題號應從 1 連續編號：" + session.id + " / " + subjectId);
  });
});

pastExamSubjectIds.forEach(function (subjectId) {
  check(pastExamSubjectTotals[subjectId] === pastExamExpectedSubjectTotals[subjectId], "考古題科目總題數錯誤：" + subjectId + "（" + pastExamSubjectTotals[subjectId] + "）");
});
Object.keys(pastExamExpectedYearTotals).forEach(function (year) {
  check(pastExamYearTotals[year] === pastExamExpectedYearTotals[year], "考古題年度總題數錯誤：" + year + "（" + pastExamYearTotals[year] + "）");
});
Object.keys(pastExamExpectedChapterTotals).forEach(function (chapterId) {
  check((pastExamChapterTotals[chapterId] || 0) === pastExamExpectedChapterTotals[chapterId], "考古題章節出處題數錯誤：" + chapterId + "（" + (pastExamChapterTotals[chapterId] || 0) + "）");
});
allChapters.filter(function (chapter) { return chapter.id.indexOf("futures-") === 0; }).forEach(function (chapter) {
  check((pastExamChapterTotals[chapter.id] || 0) > 0, "期貨章節沒有相關考古題：" + chapter.id);
});

[
  ["108Q3-law-28", ["C", "D"]],
  ["108Q3-accounting-28", ["B", "D"]],
  ["109Q1-law-30", ["B", "D"]],
  ["112Q3-investment-16", ["A", "B", "C", "D"]],
  ["112Q3-accounting-15", ["A", "B", "C", "D"]],
  ["114Q1-macro-14", ["B", "C"]],
  ["futures-105Q2-futures-risk-19", ["A", "B"]],
  ["futures-105Q4-futures-derivatives-23", ["A", "B", "C", "D"]],
  ["futures-106Q2-futures-risk-04", ["A", "D"]],
  ["futures-106Q2-futures-risk-06", ["A", "D"]],
  ["futures-107Q4-futures-law-28", ["A", "B", "C", "D"]],
  ["futures-109Q2-futures-risk-28", ["B", "D"]],
  ["futures-109Q2-futures-risk-35", ["B", "D"]],
  ["futures-111Q2-futures-derivatives-27", ["A", "B", "C", "D"]],
  ["futures-112Q2-futures-derivatives-16", ["A", "D"]],
  ["futures-112Q2-futures-derivatives-33", ["A"]],
  ["futures-113Q1-futures-derivatives-20", ["A", "B", "C", "D"]],
  ["futures-113Q2-futures-risk-24", ["A", "B", "C", "D"]],
  ["futures-114Q1-futures-derivatives-09", ["A", "C"]],
  ["futures-114Q1-futures-derivatives-10", ["A", "C"]],
  ["futures-114Q1-futures-derivatives-14", ["B", "C"]],
  ["futures-115Q2-futures-risk-02", ["B", "D"]],
  ["futures-115Q2-futures-derivatives-04", ["A", "B", "C", "D"]],
  ["futures-115Q2-futures-derivatives-31", ["A", "B", "C", "D"]]
].forEach(function (entry) {
  const question = pastExamQuestions.find(function (item) { return item.id === entry[0]; });
  check(Boolean(question), "考古題特殊答案題目不存在：" + entry[0]);
  if (question) {
    check(JSON.stringify(question.answer) === JSON.stringify(entry[1]), "考古題特殊答案錯誤：" + entry[0] + "（" + question.answer.join(",") + "）");
  }
});

[
  {
    source: "107Q4-investment-11",
    sourceNeedles: ["依下列資訊"],
    targets: [
      "107Q4-investment-12", "107Q4-investment-13", "107Q4-investment-14", "107Q4-investment-15",
      "107Q4-investment-16", "107Q4-investment-17", "107Q4-investment-18", "107Q4-investment-19"
    ],
    targetNeedles: ["張先生", "Corr(X, Y) = 0.6", "資本市場線(CML)"]
  },
  {
    source: "109Q4-investment-11",
    sourceNeedles: ["依下列資訊"],
    targets: ["109Q4-investment-12", "109Q4-investment-13"],
    targetNeedles: ["如下表所示", "繁榮", "蕭條"]
  },
  {
    source: "114Q1-investment-04",
    sourceNeedles: ["依據下列"],
    targets: ["114Q1-investment-05", "114Q1-investment-06", "114Q1-investment-07"],
    targetNeedles: ["經濟情境", "繁榮", "蕭條"]
  },
  {
    source: "115Q2-investment-11",
    sourceNeedles: ["依據下列"],
    targets: ["115Q2-investment-12", "115Q2-investment-13", "115Q2-investment-14", "115Q2-investment-15"],
    targetNeedles: ["完美的債券市場", "甲債券", "乙債券"]
  }
].forEach(function (group) {
  const source = pastExamQuestions.find(function (item) { return item.id === group.source; });
  check(Boolean(source), "考古題共享題組來源題目不存在：" + group.source);
  if (source) {
    check(group.sourceNeedles.every(function (needle) {
      return source.options.every(function (option) { return option.indexOf(needle) === -1; });
    }), "考古題共享題組說明不應留在前一個選項：" + group.source);
  }
  group.targets.forEach(function (questionId) {
    const question = pastExamQuestions.find(function (item) { return item.id === questionId; });
    check(Boolean(question), "考古題共享題組題目不存在：" + questionId);
    if (question) {
      check(group.targetNeedles.every(function (needle) { return question.stem.indexOf(needle) !== -1; }), "考古題共享題組資料未附在題幹：" + questionId);
    }
  });
});

["115Q2", "115Q3"].forEach(function (sessionId) {
  const session = pastExamSessionMap[sessionId];
  check(Boolean(session), "考古題缺少 115 年官方試題次別：" + sessionId);
  if (session) {
    check(session.questionUrl.indexOf("https://examweb.sfi.org.tw/Download/") === 0, "115 年試題應連到證基會官方檔案：" + sessionId);
    check(session.answerUrl.indexOf("https://examweb.sfi.org.tw/Download/") === 0, "115 年解答應連到證基會官方檔案：" + sessionId);
  }
});
["futures-115Q1", "futures-115Q2", "futures-115Q3"].forEach(function (sessionId) {
  const session = pastExamSessionMap[sessionId];
  check(Boolean(session), "考古題缺少 115 年期貨官方試題次別：" + sessionId);
  if (session) {
    check(session.questionUrl.indexOf("/34.pdf") !== -1, "115 年期貨試題應連到期貨類科官方檔案：" + sessionId);
    check(session.answerUrl.indexOf("/34a.pdf") !== -1, "115 年期貨解答應連到期貨類科官方檔案：" + sessionId);
  }
});
pastExamSessions.filter(function (session) { return session.year < 115; }).forEach(function (session) {
  if (session.examType === "futures") {
    check(session.questionUrl.indexOf("https://drive.google.com/file/d/") === 0, "105–114 年期貨試題應連到 Google Drive 備份：" + session.id);
  } else {
    check(session.questionUrl.indexOf("https://lidapon.azurewebsites.net/files/E1/") === 0, "107–114 年證券試題應連到公開鏡像：" + session.id);
  }
});
pastExamSessions.filter(function (session) { return session.examType !== "futures" && (session.year === 107 || session.year === 108); }).forEach(function (session) {
  check(session.answerUrl.indexOf("https://www.gocharter.com.tw/csia/image/CSIA_") === 0, "107–108 年證券解答應連到公開文字版 PDF：" + session.id);
});
pastExamSessions.filter(function (session) { return session.examType === "futures" && session.year < 115; }).forEach(function (session) {
  check(session.answerUrl.indexOf("https://drive.google.com/file/d/") === 0, "105–114 年期貨解答應連到 Google Drive 備份：" + session.id);
});

// 繁體中文守門：只列出不易與臺灣繁體用字混淆的簡體字。
// 英文仍可保留得主姓名、專有名詞、公式符號與國際通用縮寫。
const simplifiedGuard = /[国经济与为这说时间发现实体关风险资产负债银货币财税价额总结构变动边际弹预竞争垄断规报劳厂产业销费储贷汇数据统计图关键词页导设题复习资会计学务项响丰验检测试评类并对认确监审称损换据数权条来极样档检楼历残毕气汉济温湾满热爱状独狭获环齐长门问间闻队阳阴际随隐难顶顺须飞饭饮马鱼鸟鸡鸭鹰麦黄龙车转轮软轻载较辅辆输边达过运进远违连迟选递遗逻]/g;
const languageSurface = [
  JSON.stringify(content),
  JSON.stringify(diagrams),
  JSON.stringify(investmentDiagrams),
  JSON.stringify(accountingDiagrams),
  JSON.stringify(nobelData),
  JSON.stringify(nobelDiagrams),
  JSON.stringify(macroEvolution),
  read("site/assets/content-macro-evolution.js"),
  read("site/index.html"),
  read("site/assets/app.js"),
  read("site/assets/content-past-exams.js"),
  read("site/assets/content-past-exams-explanations.js"),
  read("site/assets/content-past-exams-written.js"),
  read("site/assets/content-written-layouts.js"),
  read("site/assets/content-futures-written-layouts.js"),
  read("site/assets/content-macro-current.js"),
  read("site/assets/content-exam-forecast.js"),
  read("site/assets/content-exam-forecast-answers.js"),
  read("site/assets/content-past-exam-stats.js"),
  read("site/assets/bootstrap.js"),
  read("site/assets/content-chapter-supplements.js"),
  read("site/assets/content-law-deepdive.js"),
  read("site/assets/content-law-deepdive-2.js"),
  read("site/assets/content-law-quickread.js"),
  JSON.stringify(pastExams),
  JSON.stringify(loaded.pastExamExplanations),
  JSON.stringify(pastWritten),
  JSON.stringify(writtenLayouts),
  JSON.stringify(examSolutions),
  JSON.stringify(macroCurrent),
  JSON.stringify(loaded.examForecast),
  JSON.stringify(loaded.examForecastAnswers),

  read("site/README.md"),
  read("site/SOURCES.md"),
  read("documents/content_review_checklist.md")
].join("\n");
const simplifiedMatches = Array.from(new Set(languageSurface.match(simplifiedGuard) || []));
check(simplifiedMatches.length === 0, "全站中文不得含簡體字，發現：" + simplifiedMatches.join("、"));

/* 計算／申論題與近二年總經時事 */
const writtenQuestions = Array.isArray(pastWritten.questions) ? pastWritten.questions : [];
const writtenMeta = pastWritten.meta || {};
const writtenSessionMap = {};
const writtenIds = new Set();
const writtenGroupCounts = {};
check(writtenQuestions.length === 666, "計算／申論題應有 666 題（目前 " + writtenQuestions.length + " 題）");
check(writtenMeta.sessionCount === 64, "計算／申論題 meta.sessionCount 應為 64");
check(writtenMeta.questionCount === 666, "計算／申論題 meta.questionCount 應為 666");
check(typeof writtenMeta.answerReview === "string" && writtenMeta.answerReview.length > 20, "計算／申論題 meta.answerReview 應記錄逐題檢核結果");
check(JSON.stringify(writtenMeta.years) === JSON.stringify([105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115]), "計算／申論題年度應為 105–115");
writtenQuestions.forEach(function (question) {
  check(Boolean(question) && typeof question === "object", "計算／申論題資料格式錯誤");
  if (!question) {
    return;
  }
  check(typeof question.id === "string" && question.id.length > 0, "計算／申論題缺少 ID");
  check(!writtenIds.has(question.id), "計算／申論題 ID 重複：" + question.id);
  writtenIds.add(question.id);
  const session = pastExamSessionMap[question.sessionId];
  check(Boolean(session), "計算／申論題參照不存在的考試次別：" + question.sessionId);
  check(pastExamSubjectIds.indexOf(question.subject) !== -1, "計算／申論題科目錯誤：" + question.id);
  check(Number.isInteger(question.number) && question.number >= 1 && question.number <= 3, "計算／申論題題號錯誤：" + question.id);
  check(typeof question.stem === "string" && question.stem.trim().length > 0, "計算／申論題題幹為空：" + question.id);
  check(Array.isArray(question.answer) && question.answer.length > 0 && question.answer.every(function (text) { return typeof text === "string" && text.trim().length > 0; }), "計算／申論題缺少參考解答：" + question.id);
  check(Array.isArray(question.sourceIds) && question.sourceIds.length > 0, "計算／申論題缺少出處：" + question.id);
  if (Array.isArray(question.sourceIds)) {
    question.sourceIds.forEach(function (chapterId) {
      const sourceInfo = pastExamChapterMap[chapterId];
      check(Boolean(sourceInfo) && sourceInfo.subjectId === question.subject, "計算／申論題出處錯誤：" + question.id + " / " + chapterId);
    });
  }
  if (session) {
    check(question.year === session.year && question.session === session.session, "計算／申論題年度／次別不一致：" + question.id);
  }
  const groupKey = question.sessionId + "|" + question.subject;
  writtenGroupCounts[groupKey] = (writtenGroupCounts[groupKey] || 0) + 1;
});
pastExamSessions.forEach(function (session) {
  const sessionId = session.id;
  const subjectIds = session.examType === "futures" ? pastExamFuturesSubjectIds : pastExamSecuritiesSubjectIds;
  subjectIds.forEach(function (subjectId) {
    check(writtenGroupCounts[sessionId + "|" + subjectId] === 3, "計算／申論題每科每次應有 3 題：" + sessionId + " / " + subjectId);
  });
});
const futuresWrittenQuestions = writtenQuestions.filter(function (question) {
  return String(question.id).indexOf("futures-") === 0;
});
check(futuresWrittenQuestions.length === 306, "期貨三科計算／申論題應有 306 題（目前 " + futuresWrittenQuestions.length + " 題）");
futuresWrittenQuestions.forEach(function (question) {
  check(!unicodeMathPattern.test(question.stem), "期貨申論題題幹不應使用 Unicode 數學字元：" + question.id);
  check(question.note === "本站參考解答（非官方）", "期貨申論題缺少參考解答標示：" + question.id);
  question.answer.forEach(function (text) {
    check(text.trim().length >= 30, "期貨申論題參考解答段落過短：" + question.id);
    checkRenderedMath(text, "期貨申論題參考解答：" + question.id);
  });
});

/* 年度考古題解題資料 */
const allExamQuestionMap = new Map();
pastExamQuestions.forEach(function (question) {
  allExamQuestionMap.set(question.id, question);
});
writtenQuestions.forEach(function (question) {
  allExamQuestionMap.set(question.id, question);
});
const solutionBatches = Array.isArray(examSolutions) ? examSolutions : [];
const solutionSectionKeys = new Set();
const solutionQuestionIds = new Set();
const solutionBatchStats = {};
const solutionYears = new Set();
check(solutionBatches.length >= 1, "考古題解題資料應至少有一個年度批次");
solutionBatches.forEach(function (batch) {
  check(Boolean(batch) && typeof batch === "object", "考古題解題批次格式錯誤");
  if (!batch) {
    return;
  }
  check(Number.isInteger(batch.year) && batch.year >= 107 && batch.year <= 115, "考古題解題批次年度錯誤：" + batch.year);
  check(typeof batch.label === "string" && batch.label.length > 0, "考古題解題批次缺少年度標籤：" + batch.year);
  check(!solutionYears.has(batch.year), "考古題解題年度批次重複：" + batch.year);
  solutionYears.add(batch.year);
  check(Boolean(batch.sections) && typeof batch.sections === "object" && !Array.isArray(batch.sections), "考古題解題批次缺少章節資料：" + batch.year);
  const batchStats = { sections: 0, examples: 0 };
  solutionBatchStats[batch.year] = batchStats;
  Object.keys(batch.sections || {}).forEach(function (sectionKey) {
    const match = sectionKey.match(/^([a-z]+-\d+)::(\d+)$/);
    check(Boolean(match), "考古題解題章節鍵格式錯誤：" + sectionKey);
    if (!match) {
      return;
    }
    const chapterId = match[1];
    const sectionIndex = Number(match[2]);
    const sourceInfo = pastExamChapterMap[chapterId];
    check(Boolean(sourceInfo), "考古題解題章節不存在：" + sectionKey);
    if (sourceInfo) {
      check(sectionIndex >= 1 && sectionIndex <= sourceInfo.chapter.sections.length, "考古題解題節次不存在：" + sectionKey);
    }
    check(!solutionSectionKeys.has(batch.year + "|" + sectionKey), "考古題解題章節重複：" + batch.year + " / " + sectionKey);
    solutionSectionKeys.add(batch.year + "|" + sectionKey);
    batchStats.sections += 1;
    const solution = batch.sections[sectionKey];
    check(Boolean(solution) && typeof solution === "object", "考古題解題章節內容格式錯誤：" + sectionKey);
    if (!solution) {
      return;
    }
    check(typeof solution.focus === "string" && solution.focus.trim().length > 0, "考古題解題缺少章節重點：" + sectionKey);
    check(Array.isArray(solution.strategies) && solution.strategies.length > 0 && solution.strategies.every(function (text) {
      return typeof text === "string" && text.trim().length > 0;
    }), "考古題解題缺少解題策略：" + sectionKey);
    check(Array.isArray(solution.examples) && solution.examples.length > 0, "考古題解題缺少例題：" + sectionKey);
    (Array.isArray(solution.examples) ? solution.examples : []).forEach(function (example, index) {
      const label = sectionKey + " 例題 " + (index + 1);
      check(Boolean(example) && typeof example === "object", "考古題例題格式錯誤：" + label);
      if (!example) {
        return;
      }
      check(typeof example.questionId === "string" && example.questionId.length > 0, "考古題例題缺少題目 ID：" + label);
      const question = allExamQuestionMap.get(example.questionId);
      check(Boolean(question), "考古題例題參照不存在的題目：" + example.questionId);
      check(!solutionQuestionIds.has(example.questionId), "考古題例題重複引用：" + example.questionId);
      solutionQuestionIds.add(example.questionId);
      batchStats.examples += 1;
      check(Array.isArray(example.steps) && example.steps.length >= 2 && example.steps.length <= 6 && example.steps.every(function (text) {
        return typeof text === "string" && text.trim().length > 0;
      }), "考古題例題解題步驟應為 2–6 條：" + example.questionId);
      check(typeof example.takeaway === "string" && example.takeaway.trim().length > 0, "考古題例題缺少帶走一句：" + example.questionId);
      if (example.trap !== undefined) {
        check(typeof example.trap === "string" && example.trap.trim().length > 0, "考古題例題易錯點格式錯誤：" + example.questionId);
      }
      if (question && sourceInfo) {
        check(question.subject === sourceInfo.subjectId, "考古題例題科目與章節不一致：" + example.questionId);
        const questionSourceIds = Array.isArray(question.sourceIds) ? question.sourceIds : [];
        const questionSourceRefs = Array.isArray(question.sourceRefs) ? question.sourceRefs : [];
        const belongsToChapter = questionSourceIds.indexOf(chapterId) !== -1 || questionSourceRefs.some(function (ref) {
          return ref.chapterId === chapterId;
        });
        check(belongsToChapter, "考古題例題章節歸屬錯誤：" + example.questionId + " / " + sectionKey);
      }
    });
  });
});
const solutionExpectedByYear = {
  115: { sections: 80, examples: 154, written: 36 },
  114: { sections: 47, examples: 83, written: 36 },
  113: { sections: 32, examples: 52, written: 36 },
  112: { sections: 35, examples: 48, written: 36 },
  111: { sections: 27, examples: 48, written: 36 },
  110: { sections: 29, examples: 48, written: 36 },
  109: { sections: 31, examples: 60, written: 48 },
  108: { sections: 30, examples: 60, written: 48 },
  107: { sections: 33, examples: 60, written: 48 }
};
Object.keys(solutionExpectedByYear).forEach(function (year) {
  const expected = solutionExpectedByYear[year];
  const stats = solutionBatchStats[year] || { sections: 0, examples: 0 };
  check(stats.sections === expected.sections, year + " 年解題資料應有 " + expected.sections + " 個章節／節次（目前 " + stats.sections + " 個）");
  check(stats.examples === expected.examples, year + " 年解題資料應有 " + expected.examples + " 個例題（目前 " + stats.examples + " 個）");
  const yearWritten = writtenQuestions.filter(function (question) { return question.year === Number(year) && String(question.id).indexOf("futures-") !== 0; });
  check(yearWritten.length === expected.written, year + " 年計算／申論題應有 " + expected.written + " 題（目前 " + yearWritten.length + " 題）");
  yearWritten.forEach(function (question) {
    check(solutionQuestionIds.has(question.id), year + " 年計算／申論題未收錄解題：" + question.id);
  });
});

solutionBatches.forEach(function (batch) {
  Object.keys(batch.sections || {}).forEach(function (sectionKey) {
    const solution = batch.sections[sectionKey];
    if (!solution) {
      return;
    }
    checkRenderedMath(solution.focus, batch.year + " " + sectionKey + " 章節重點");
    (solution.strategies || []).forEach(function (text, index) {
      checkRenderedMath(text, batch.year + " " + sectionKey + " 解題策略 " + (index + 1));
    });
    (solution.examples || []).forEach(function (example) {
      (example.steps || []).forEach(function (text, index) {
        checkRenderedMath(text, example.questionId + " 解題步驟 " + (index + 1));
      });
      checkRenderedMath(example.takeaway, example.questionId + " 帶走一句");
      if (example.trap) {
        checkRenderedMath(example.trap, example.questionId + " 易錯點");
      }
    });
  });
});
writtenQuestions.forEach(function (question) {
  (question.answer || []).forEach(function (text, index) {
    checkRenderedMath(text, question.id + " 參考解答 " + (index + 1));
  });
});

const writtenLayoutIds = Object.keys(writtenLayouts);
writtenLayoutIds.forEach(function (id) {
  check(writtenIds.has(id), "計算／申論題結構化版型指向不存在的題目：" + id);
});
writtenQuestions.forEach(function (question) {
  const blocks = writtenLayouts[question.id];
  if (blocks === undefined) {
    return;
  }
  check(Array.isArray(blocks) && blocks.length > 0, "計算／申論題結構化版型必須是非空陣列：" + question.id);
  if (!Array.isArray(blocks)) {
    return;
  }
  blocks.forEach(function (block, blockIndex) {
    const label = question.id + " 版型區塊 " + (blockIndex + 1);
    check(Boolean(block) && typeof block === "object", label + " 格式錯誤");
    if (!block) {
      return;
    }
    check(["plain", "p", "table", "list", "formula", "note", "figure"].includes(block.type), label + " 類型錯誤");
    if (block.type === "table") {
      check(Array.isArray(block.columns) && block.columns.length > 0, label + " 缺少欄位");
      check(Array.isArray(block.rows) && block.rows.length > 0, label + " 缺少列資料");
      (block.rows || []).forEach(function (row, rowIndex) {
        check(Array.isArray(row) && row.length === block.columns.length, label + " 第 " + (rowIndex + 1) + " 列欄數不符");
      });
      if (block.caption) {
        checkRenderedMath(block.caption, label + " 表標題");
      }
      (block.columns || []).forEach(function (cell) {
        checkRenderedMath(cell, label + " 表頭");
      });
      (block.rows || []).forEach(function (row) {
        (row || []).forEach(function (cell) {
          checkRenderedMath(cell, label + " 儲存格");
        });
      });
    } else if (block.type === "list") {
      check(Array.isArray(block.items) && block.items.length > 0, label + " 缺少列表項目");
      (block.items || []).forEach(function (item) {
        checkRenderedMath(item, label + " 列表");
      });
    } else if (block.type === "formula") {
      check(typeof block.tex === "string" && block.tex.trim().length > 0, label + " 缺少公式");
      checkRenderedMath("\\(" + (block.tex || "") + "\\)", label + " 公式");
    } else if (block.type === "figure") {
      check(typeof block.svg === "string" && /^\s*<svg[\s>]/.test(block.svg) && /<\/svg>\s*$/.test(block.svg), label + " 缺少有效 SVG");
      check(typeof block.alt === "string" && block.alt.trim().length > 0, label + " 缺少圖形說明");
      if (block.caption) {
        checkRenderedMath(block.caption, label + " 圖說");
      }
    } else {
      check(typeof block.text === "string" && block.text.trim().length > 0, label + " 缺少文字");
      checkRenderedMath(block.text, label + " 文字");
    }
  });
});

const currentEvents = Array.isArray(macroCurrent.events) ? macroCurrent.events : [];
const currentEventIds = new Set();
check(currentEvents.length >= 8, "總經時事應至少有 8 個主題（目前 " + currentEvents.length + " 個）");
currentEvents.forEach(function (event) {
  check(Boolean(event) && typeof event === "object", "總經時事資料格式錯誤");
  if (!event) {
    return;
  }
  check(typeof event.id === "string" && event.id.length > 0, "總經時事缺少 ID");
  check(!currentEventIds.has(event.id), "總經時事 ID 重複：" + event.id);
  currentEventIds.add(event.id);
  check(typeof event.title === "string" && event.title.trim().length > 0, "總經時事缺少標題：" + event.id);
  check(Array.isArray(event.summary) && event.summary.length > 0, "總經時事缺少摘要：" + event.id);
  check(Array.isArray(event.points) && event.points.length > 0, "總經時事缺少考試重點：" + event.id);
  check(Array.isArray(event.sourceIds) && event.sourceIds.length > 0, "總經時事缺少出處：" + event.id);
  if (Array.isArray(event.sourceIds)) {
    event.sourceIds.forEach(function (chapterId) {
      const sourceInfo = pastExamChapterMap[chapterId];
      check(Boolean(sourceInfo) && sourceInfo.subjectId === "macro", "總經時事出處錯誤：" + event.id + " / " + chapterId);
    });
  }
  if (Array.isArray(event.summary)) {
    event.summary.forEach(function (text, index) {
      checkRenderedMath(text, "總經時事 " + event.id + " 摘要 " + (index + 1));
    });
  }
  if (Array.isArray(event.points)) {
    event.points.forEach(function (text, index) {
      checkRenderedMath(text, "總經時事 " + event.id + " 重點 " + (index + 1));
    });
  }
  if (event.references !== undefined) {
    check(Array.isArray(event.references) && event.references.length > 0, "總經時事參考資料格式錯誤：" + event.id);
    (event.references || []).forEach(function (ref, index) {
      check(Boolean(ref) && typeof ref.label === "string" && ref.label.trim().length > 0, "總經時事參考資料缺少標籤：" + event.id + " / " + index);
      check(Boolean(ref) && typeof ref.url === "string" && /^https?:\/\//.test(ref.url), "總經時事參考資料網址錯誤：" + event.id + " / " + index);
    });
  }
});
const currentFormulasById = macroCurrent.formulasById || {};
Object.keys(currentFormulasById).forEach(function (eventId) {
  check(currentEventIds.has(eventId), "總經時事公式指向不存在的時事：" + eventId);
  const formulas = currentFormulasById[eventId];
  check(Array.isArray(formulas) && formulas.length > 0, "總經時事公式格式錯誤：" + eventId);
  (formulas || []).forEach(function (formula, index) {
    check(Boolean(formula) && typeof formula === "object", "總經時事公式資料格式錯誤：" + eventId + " / " + (index + 1));
    if (!formula) {
      return;
    }
    check(typeof formula.name === "string" && formula.name.trim().length > 0, "總經時事公式缺少名稱：" + eventId + " / " + (index + 1));
    check(typeof formula.latex === "string" && formula.latex.trim().length > 0, "總經時事公式缺少 LaTeX：" + eventId + " / " + (index + 1));
    check(typeof formula.note === "string" && formula.note.trim().length > 0, "總經時事公式缺少說明：" + eventId + " / " + (index + 1));
    checkRenderedMath("\\[" + formula.latex + "\\]", "總經時事公式 " + eventId + " " + (index + 1));
  });
});
check(Array.isArray(currentFormulasById["tariffs-2025"]) && currentFormulasById["tariffs-2025"].length > 0, "美國對等關稅時事應有公式");
const currentTop20 = macroCurrent.top20 || {};
check(typeof currentTop20.title === "string" && currentTop20.title.trim().length > 0, "總經時事 TOP 20 缺少標題");
check(typeof currentTop20.period === "string" && currentTop20.period.trim().length > 0, "總經時事 TOP 20 缺少統計期間");
check(typeof currentTop20.intro === "string" && currentTop20.intro.trim().length > 0, "總經時事 TOP 20 缺少說明");
const top20Items = Array.isArray(currentTop20.items) ? currentTop20.items : [];
check(top20Items.length === 20, "總經時事 TOP 20 應有 20 項（目前 " + top20Items.length + " 項）");
const top20Ranks = new Set();
top20Items.forEach(function (item, index) {
  check(Boolean(item) && typeof item === "object", "總經時事 TOP 20 項目格式錯誤：" + (index + 1));
  if (!item) {
    return;
  }
  check(Number.isInteger(item.rank) && item.rank >= 1 && item.rank <= 20, "總經時事 TOP 20 排名錯誤：" + (index + 1));
  check(!top20Ranks.has(item.rank), "總經時事 TOP 20 排名重複：" + item.rank);
  top20Ranks.add(item.rank);
  check(typeof item.title === "string" && item.title.trim().length > 0, "總經時事 TOP 20 缺少事件標題：" + (index + 1));
  check(typeof item.period === "string" && item.period.trim().length > 0, "總經時事 TOP 20 缺少期間：" + (index + 1));
  check(typeof item.category === "string" && item.category.trim().length > 0, "總經時事 TOP 20 缺少類別：" + (index + 1));
  check(typeof item.summary === "string" && item.summary.trim().length > 0, "總經時事 TOP 20 缺少摘要：" + (index + 1));
  check(typeof item.focus === "string" && item.focus.trim().length > 0, "總經時事 TOP 20 缺少考試重點：" + (index + 1));
  if (item.eventId) {
    check(currentEventIds.has(item.eventId), "總經時事 TOP 20 指向不存在的時事：" + item.title + " / " + item.eventId);
  }
  checkRenderedMath(item.summary, "總經時事 TOP 20 " + item.rank + " 摘要");
  checkRenderedMath(item.focus, "總經時事 TOP 20 " + item.rank + " 考試重點");
});
check(top20Ranks.size === 20, "總經時事 TOP 20 排名應為 1–20");
const top20Themes = Array.isArray(currentTop20.themes) ? currentTop20.themes : [];
check(top20Themes.length === 8, "總經時事 TOP 20 應有 8 大主題（目前 " + top20Themes.length + " 個）");
const top20ThemePriorities = new Set();
top20Themes.forEach(function (theme, index) {
  check(Boolean(theme) && typeof theme === "object", "總經時事 8 大主題格式錯誤：" + (index + 1));
  if (!theme) {
    return;
  }
  check(Number.isInteger(theme.priority) && theme.priority >= 1 && theme.priority <= 8, "總經時事 8 大主題優先級錯誤：" + (index + 1));
  check(!top20ThemePriorities.has(theme.priority), "總經時事 8 大主題優先級重複：" + theme.priority);
  top20ThemePriorities.add(theme.priority);
  check(typeof theme.title === "string" && theme.title.trim().length > 0, "總經時事 8 大主題缺少名稱：" + (index + 1));
  check(typeof theme.text === "string" && theme.text.trim().length > 0, "總經時事 8 大主題缺少必會理論：" + (index + 1));
  checkRenderedMath(theme.text, "總經時事 8 大主題 " + theme.title);
});
const top20Essays = Array.isArray(currentTop20.essays) ? currentTop20.essays : [];
check(top20Essays.length === 5, "總經時事 TOP 20 應有 5 題綜合申論（目前 " + top20Essays.length + " 題）");
top20Essays.forEach(function (essay, index) {
  check(Boolean(essay) && typeof essay === "object", "總經時事綜合申論格式錯誤：" + (index + 1));
  if (!essay) {
    return;
  }
  check(typeof essay.title === "string" && essay.title.trim().length > 0, "總經時事綜合申論缺少題目：" + (index + 1));
  check(typeof essay.answer === "string" && essay.answer.trim().length > 0, "總經時事綜合申論缺少答題方向：" + (index + 1));
  checkRenderedMath(essay.answer, "總經時事綜合申論 " + (index + 1) + " 答題方向");
});
check(typeof currentTop20.note === "string" && currentTop20.note.trim().length > 0, "總經時事 TOP 20 缺少資料提醒");
check(Array.isArray(currentTop20.references) && currentTop20.references.length >= 3, "總經時事 TOP 20 參考資料不足");
(currentTop20.references || []).forEach(function (ref, index) {
  check(Boolean(ref) && typeof ref.label === "string" && ref.label.trim().length > 0, "總經時事 TOP 20 參考資料缺少標籤：" + (index + 1));
  check(Boolean(ref) && typeof ref.url === "string" && /^https?:\/\//.test(ref.url), "總經時事 TOP 20 參考資料網址錯誤：" + (index + 1));
});
pastExamQuestions.forEach(function (question) {
  if (question.eventId) {
    check(currentEventIds.has(question.eventId), "考古題時事出處不存在：" + question.id + " / " + question.eventId);
  }
});

const lazyPastStats = loaded.pastExamStats || { practice: { total: 0, subjects: {}, chapters: {} }, written: { total: 0, subjects: {}, chapters: {} } };
check(lazyPastStats.practice.total === 7399, "延遲載入用考古題統計的選擇題總數應為 7399");
check(lazyPastStats.written.total === 666, "延遲載入用考古題統計的計算／申論總數應為 666");
check(lazyPastStats.practice.latestYear === 115, "延遲載入用考古題統計最新年度應為 115");
check(Object.keys(lazyPastStats.practice.years || {}).length === 11, "延遲載入用考古題統計應涵蓋 11 個年度");
Object.keys(lazyPastStats.practice.years || {}).forEach(function (year) {
  const yearContext = { window: {} };
  vm.createContext(yearContext);
  const yearFile = "content-past-exams-year-" + year + ".js";
  vm.runInContext(read("site/assets/" + yearFile), yearContext, { filename: yearFile });
  const yearData = yearContext.window.PAST_EXAMS || { questions: [] };
  check(yearData.questions.length === lazyPastStats.practice.years[year].count, "考古題年度分包題數與統計不一致：" + year);
  check(yearData.questions.every(function (question) { return question.year === Number(year); }), "考古題年度分包混入其他年度：" + year);
});
const allContentChapterCount = content.subjects.reduce(function (sum, subject) {
  return sum + (subject.chapters || []).length;
}, 0);
check(Object.keys(lazyPastStats.practice.chapters || {}).length === allContentChapterCount, "延遲載入用考古題統計應涵蓋全部章節（目前 " + Object.keys(lazyPastStats.practice.chapters || {}).length + "／" + allContentChapterCount + "）");
check(Object.keys(lazyPastStats.written.chapters || {}).length === 94, "延遲載入用考古題統計應涵蓋 94 個申論章節");
["macro", "investment", "accounting", "law", "futures-law", "futures-risk", "futures-derivatives"].forEach(function (subject) {
  check(lazyPastStats.practice.subjects[subject] === { macro: 1029, investment: 952, accounting: 917, law: 938, "futures-law": 1190, "futures-risk": 1190, "futures-derivatives": 1183 }[subject], "延遲載入用考古題統計科目數錯誤：" + subject);
});
["macro", "investment", "accounting", "law"].forEach(function (subject) {
  check(lazyPastStats.written.subjects[subject] === 90, "延遲載入用申論題統計科目數錯誤：" + subject);
});
["futures-law", "futures-risk", "futures-derivatives"].forEach(function (subject) {
  check(lazyPastStats.written.subjects[subject] === 102, "延遲載入用期貨申論題統計科目數錯誤：" + subject);
});

allChapters.forEach(function (chapter) {
  const chapterContext = { window: {} };
  vm.createContext(chapterContext);
  const chapterFile = "content-chapter-data-" + chapter.id + ".js";
  vm.runInContext(read("site/assets/" + chapterFile), chapterContext, { filename: chapterFile });
  const chapterPast = chapterContext.window.PAST_EXAMS || { questions: [] };
  const chapterWritten = chapterContext.window.PAST_EXAMS_WRITTEN || { questions: [] };
  const chapterSolutions = chapterContext.window.EXAM_SOLUTIONS || [];
  check(chapterPast.questions.every(function (question) {
    const ids = Array.isArray(question.sourceIds) ? question.sourceIds : [];
    const refs = Array.isArray(question.sourceRefs) ? question.sourceRefs : [];
    return ids.indexOf(chapter.id) !== -1 || refs.some(function (ref) { return ref.chapterId === chapter.id; });
  }), "章節考古題分包混入其他章節：" + chapter.id);
  check(chapterWritten.questions.every(function (question) {
    return (question.sourceIds || []).indexOf(chapter.id) !== -1;
  }), "章節申論題分包混入其他章節：" + chapter.id);
  check(chapterSolutions.every(function (batch) {
    return Object.keys(batch.sections || {}).every(function (key) { return key.indexOf(chapter.id + "::") === 0; });
  }), "章節解題分包混入其他章節：" + chapter.id);
});

const forecast = loaded.examForecast || { meta: {}, directions: [], questions: [], integrated: [], formulas: { macro: [], investment: [], accounting: [], law: [] }, sensitivity: null, indicators: [], strategy: [] };
const forecastQuestions = Array.isArray(forecast.questions) ? forecast.questions : [];
const forecastSubjectIds = ["macro", "investment", "accounting", "law"];
const expectedForecastCounts = { macro: 34, investment: 33, accounting: 15, law: 15 };
const forecastSubjectCounts = { macro: 0, investment: 0, accounting: 0, law: 0 };
const forecastSeriesLevelCounts = { "基礎": 0, "進階": 0, "多層": 0 };
const forecastPartLevelCounts = { "基礎": 0, "進階": 0 };
const forecastIds = new Set();
const forecastLegacyIds = new Set();
const forecastPartAnswerIds = new Set();
const forecastChapterIds = new Set(allChapters.map(function (chapter) { return chapter.id; }));
const forecastSubjectNumbers = { macro: 0, investment: 0, accounting: 0, law: 0 };
check(forecastQuestions.length === 97, "考前猜題單一題庫應有 97 題組（目前 " + forecastQuestions.length + " 題組）");
check(forecast.meta && forecast.meta.counts && forecast.meta.counts.macro === 34 && forecast.meta.counts.investment === 33 && forecast.meta.counts.accounting === 15 && forecast.meta.counts.law === 15, "考前猜題 meta 題組數應為總體 34、投資 33、會計 15、法規 15");
check(forecast.meta && forecast.meta.counts && forecast.meta.counts.series === 97 && forecast.meta.counts.parts === 118, "考前猜題 meta 應記錄 97 題組、118 個部分");
forecastQuestions.forEach(function (question) {
  check(Boolean(question) && typeof question === "object", "考前猜題題組格式錯誤");
  if (!question) {
    return;
  }
  check(typeof question.id === "string" && question.id.length > 0, "考前猜題缺少題組 ID");
  check(!forecastIds.has(question.id), "考前猜題題組 ID 重複：" + question.id);
  forecastIds.add(question.id);
  check(Array.isArray(question.legacyIds) && question.legacyIds.length >= 1 && question.legacyIds.indexOf(question.id) !== -1, "考前猜題 legacyIds 錯誤：" + question.id);
  (question.legacyIds || []).forEach(function (legacyId) {
    check(typeof legacyId === "string" && legacyId.length > 0, "考前猜題 legacy ID 格式錯誤：" + question.id);
    check(!forecastLegacyIds.has(legacyId), "考前猜題 legacy ID 重複：" + question.id + " / " + legacyId);
    forecastLegacyIds.add(legacyId);
  });
  check(forecastSubjectIds.indexOf(question.subject) !== -1, "考前猜題科目錯誤：" + question.id);
  check(["基礎", "進階", "多層"].indexOf(question.level) !== -1, "考前猜題 level 錯誤：" + question.id);
  check(typeof question.topic === "string" && question.topic.trim().length > 0, "考前猜題缺少 topic：" + question.id);
  check(typeof question.type === "string" && question.type.trim().length > 0, "考前猜題缺少題型：" + question.id);
  check(["最高", "高", "中"].indexOf(question.priority) !== -1, "考前猜題優先級錯誤：" + question.id);
  check(typeof question.title === "string" && question.title.trim().length > 0, "考前猜題缺少標題：" + question.id);
  check(typeof question.scenario === "string" && question.scenario.trim().length > 0, "考前猜題缺少情境：" + question.id);
  check(typeof question.focus === "string" && question.focus.trim().length > 0, "考前猜題缺少作答方向：" + question.id);
  check(typeof question.scoring === "string" && question.scoring.trim().length > 0, "考前猜題缺少得分關鍵：" + question.id);
  check(typeof question.trap === "string" && question.trap.trim().length > 0, "考前猜題缺少易錯點：" + question.id);
  check(typeof question.assumption === "string" && question.assumption.trim().length > 0, "考前猜題缺少假設說明：" + question.id);
  check(typeof question.asOf === "string" && question.asOf.length > 0, "考前猜題缺少資料日期：" + question.id);
  check(Array.isArray(question.chapters) && question.chapters.length > 0, "考前猜題缺少相關章節：" + question.id);
  (question.chapters || []).forEach(function (chapterId) {
    check(forecastChapterIds.has(chapterId), "考前猜題相關章節不存在：" + question.id + " / " + chapterId);
  });
  if (question.eventId) {
    check(currentEventIds.has(question.eventId), "考前猜題時事連結不存在：" + question.id + " / " + question.eventId);
  }
  checkRenderedMath(question.scenario, "考前猜題 " + question.id + " 情境");
  checkRenderedMath(question.focus, "考前猜題 " + question.id + " 作答方向");

  if (question.level === "多層") {
    check(Array.isArray(question.parts) && question.parts.length >= 2, "考前猜題多部分題組缺少 parts：" + question.id);
    check(Array.isArray(question.levels) && question.levels.length >= 1, "考前猜題多部分題組缺少 levels：" + question.id);
    check(question.ask === undefined || Array.isArray(question.ask), "考前猜題題組 ask 格式錯誤：" + question.id);
    (question.parts || []).forEach(function (part, index) {
      check(Boolean(part) && typeof part === "object", "考前猜題部分格式錯誤：" + question.id + " / " + (index + 1));
      if (!part) {
        return;
      }
      check(part.level === "基礎" || part.level === "進階", "考前猜題部分 level 錯誤：" + question.id + " / " + (index + 1));
      check(typeof part.title === "string" && part.title.trim().length > 0, "考前猜題部分缺少標題：" + question.id + " / " + (index + 1));
      check(typeof part.scenario === "string" && part.scenario.trim().length > 0, "考前猜題部分缺少情境：" + question.id + " / " + (index + 1));
      check(Array.isArray(part.ask) && part.ask.length >= 2, "考前猜題部分缺少問法：" + question.id + " / " + (index + 1));
      check(typeof part.focus === "string" && part.focus.trim().length > 0, "考前猜題部分缺少作答方向：" + question.id + " / " + (index + 1));
      check(typeof part.answerId === "string" && part.answerId.length > 0, "考前猜題部分缺少 answerId：" + question.id + " / " + (index + 1));
      check(!forecastPartAnswerIds.has(part.answerId), "考前猜題部分 answerId 重複：" + part.answerId);
      forecastPartAnswerIds.add(part.answerId);
      forecastPartLevelCounts[part.level] += 1;
      checkRenderedMath(part.scenario, "考前猜題部分 " + part.answerId + " 情境");
      (part.ask || []).forEach(function (item, i) { checkRenderedMath(item, "考前猜題部分 " + part.answerId + " 問法 " + (i + 1)); });
      checkRenderedMath(part.focus, "考前猜題部分 " + part.answerId + " 作答方向");
    });
  } else {
    check(Array.isArray(question.ask) && question.ask.length >= 2, "考前猜題缺少可能問法：" + question.id);
    (question.ask || []).forEach(function (item, i) { checkRenderedMath(item, "考前猜題 " + question.id + " 問法 " + (i + 1)); });
    forecastPartAnswerIds.add(question.id);
    forecastPartLevelCounts[question.level] += 1;
  }

  forecastSubjectCounts[question.subject] += 1;
  forecastSeriesLevelCounts[question.level] += 1;
  forecastSubjectNumbers[question.subject] += 1;
  check(Number.isInteger(question.number) && question.number === forecastSubjectNumbers[question.subject], "考前猜題科目內題號錯誤：" + question.id);
});
forecastSubjectIds.forEach(function (subject) {
  check(forecastSubjectCounts[subject] === expectedForecastCounts[subject], "考前猜題 " + subject + " 題組數應為 " + expectedForecastCounts[subject] + "（目前 " + forecastSubjectCounts[subject] + " 題組）");
});
check(forecastSeriesLevelCounts["基礎"] === 56 && forecastSeriesLevelCounts["進階"] === 20 && forecastSeriesLevelCounts["多層"] === 21, "考前猜題題組 level 數應為基礎 56、進階 20、多層 21");
check(forecastPartLevelCounts["基礎"] === 78 && forecastPartLevelCounts["進階"] === 40, "考前猜題部分 level 數應為基礎 78、進階 40");
check(forecastIds.size === 97, "考前猜題應有 97 個不重複題組");
check(forecastPartAnswerIds.size === 118, "考前猜題應有 118 個不重複部分");
const allForecastIds = forecastPartAnswerIds;
const forecastAnswers = loaded.examForecastAnswers || {};
const forecastAnswerIds = Object.keys(forecastAnswers);
check(forecastAnswerIds.length === 118, "考前猜題完整解答應涵蓋 118 個部分（目前 " + forecastAnswerIds.length + " 個）");
allForecastIds.forEach(function (id) {
  check(Array.isArray(forecastAnswers[id]) && forecastAnswers[id].length >= 2, "考前猜題完整解答不足：" + id);
  (forecastAnswers[id] || []).forEach(function (paragraph, index) {
    check(typeof paragraph === "string" && paragraph.trim().length > 20, "考前猜題解答段落不足：" + id + " / " + (index + 1));
    checkRenderedMath(paragraph, "考前猜題解答 " + id + " 段 " + (index + 1));
  });
});
forecastAnswerIds.forEach(function (id) {
  check(allForecastIds.has(id), "考前猜題解答指向不存在的部分：" + id);
});
const forecastFormulas = forecast.formulas || {};
const expectedFormulaCounts = { macro: 12, investment: 22, accounting: 5, law: 0 };
let forecastFormulaCount = 0;
forecastSubjectIds.forEach(function (group) {
  const list = Array.isArray(forecastFormulas[group]) ? forecastFormulas[group] : [];
  check(list.length === expectedFormulaCounts[group], "考前猜題 " + group + " 公式應有 " + expectedFormulaCounts[group] + " 條（目前 " + list.length + " 條）");
  list.forEach(function (formula) {
    forecastFormulaCount += 1;
    check(typeof formula.name === "string" && formula.name.length > 0, "考前猜題公式缺少名稱：" + group);
    check(typeof formula.latex === "string" && formula.latex.length > 0, "考前猜題公式缺少 LaTeX：" + formula.name);
    checkRenderedMath("\\(" + formula.latex + "\\)", "考前猜題公式 " + formula.name);
  });
});
check(forecastFormulaCount === 39, "考前猜題整合公式應有 39 條（目前 " + forecastFormulaCount + " 條）");
const forecastFormulaByName = new Map();
forecastSubjectIds.forEach(function (group) {
  (Array.isArray(forecastFormulas[group]) ? forecastFormulas[group] : []).forEach(function (formula) {
    if (formula && formula.name) {
      forecastFormulaByName.set(formula.name, formula);
    }
  });
});
const forecastTopicFormulas = forecast.topicFormulas || {};
const forecastQuestionTopics = new Set(forecastQuestions.map(function (question) { return question.topic; }).filter(Boolean));
check(Object.keys(forecastTopicFormulas).length >= 20, "考前猜題應有至少 20 個主題公式對應（目前 " + Object.keys(forecastTopicFormulas).length + " 個）");
Object.keys(forecastTopicFormulas).forEach(function (topic) {
  check(forecastQuestionTopics.has(topic), "考前猜題主題公式指向不存在的主題：" + topic);
  const refs = forecastTopicFormulas[topic];
  check(Array.isArray(refs) && refs.length > 0, "考前猜題主題公式格式錯誤：" + topic);
  (refs || []).forEach(function (ref, index) {
    const formula = typeof ref === "string" ? forecastFormulaByName.get(ref) : ref;
    check(Boolean(formula) && typeof formula === "object", "考前猜題主題公式找不到公式：" + topic + " / " + index);
    if (!formula) {
      return;
    }
    check(typeof formula.name === "string" && formula.name.trim().length > 0, "考前猜題主題公式缺少名稱：" + topic + " / " + index);
    check(typeof formula.latex === "string" && formula.latex.trim().length > 0, "考前猜題主題公式缺少 LaTeX：" + topic + " / " + index);
    check(typeof formula.note === "string" && formula.note.trim().length > 0, "考前猜題主題公式缺少說明：" + topic + " / " + index);
    checkRenderedMath("\\(" + formula.latex + "\\)", "考前猜題主題公式 " + topic + " " + index);
  });
});
const sensitivity = forecast.sensitivity || {};
check(Boolean(sensitivity.dcf) && Array.isArray(sensitivity.dcf.rows) && sensitivity.dcf.rows.length === 5, "考前猜題 DCF 敏感度應有 5 列");
check(Boolean(sensitivity.dcf) && Array.isArray(sensitivity.dcf.columns) && sensitivity.dcf.columns.length === 6, "考前猜題 DCF 敏感度應有 6 欄");
check(Boolean(sensitivity.bond) && Array.isArray(sensitivity.bond.rows) && sensitivity.bond.rows.length === 7, "考前猜題債券敏感度應有 7 列");
check(Boolean(sensitivity.bond) && Array.isArray(sensitivity.bond.columns) && sensitivity.bond.columns.length === 5, "考前猜題債券敏感度應有 5 欄");
[sensitivity.dcf, sensitivity.bond].forEach(function (group, index) {
  check(Boolean(group) && Array.isArray(group.highlights) && group.highlights.length >= 3, "考前猜題敏感度缺少提示：" + (index + 1));
  (group && Array.isArray(group.rows) ? group.rows : []).forEach(function (row) {
    check(Boolean(row) && typeof row.label === "string" && Array.isArray(row.values) && row.values.length === group.columns.length - 1, "考前猜題敏感度列格式錯誤：" + (row && row.label));
  });
});
check(Array.isArray(forecast.integrated) && forecast.integrated.length === 6, "考前猜題應有 6 組跨章節整合");
forecast.integrated.forEach(function (item) {
  check(typeof item.title === "string" && Array.isArray(item.steps) && item.steps.length >= 3, "考前猜題整合題格式錯誤：" + (item && item.id));
});
check(Array.isArray(forecast.indicators) && forecast.indicators.length === 8, "考前猜題時事指標應有 8 項");
check(Array.isArray(forecast.strategy) && forecast.strategy.length === 3, "考前猜題準備策略應有 3 階段");
writtenQuestions.forEach(function (question) {
  if (question.eventId) {
    check(currentEventIds.has(question.eventId), "計算／申論題時事出處不存在：" + question.id + " / " + question.eventId);
  }
});

/* Mermaid × Pele 圖表（第 2–5 步） */
const mermaidManifest = JSON.parse(read("site/diagrams/mermaid/manifest.json"));
const mermaidManifestEntries = Array.isArray(mermaidManifest.diagrams) ? mermaidManifest.diagrams : [];
const mermaidExistingDiagrams = Object.assign({}, diagrams, investmentDiagrams, accountingDiagrams);
const mermaidKeys = Object.keys(mermaidDiagrams);
const mermaidNewEntries = mermaidManifestEntries.filter(function (entry) { return entry && entry.createDiagram; });
check(mermaidManifestEntries.length === 16, "Mermaid 圖表應有 16 張（目前 " + mermaidManifestEntries.length + " 張）");
check(mermaidNewEntries.length === 6, "Mermaid 新推導圖應有 6 張（目前 " + mermaidNewEntries.length + " 張）");
check(mermaidKeys.length === mermaidManifestEntries.length, "Mermaid 產生檔數量與 manifest 不一致（manifest " + mermaidManifestEntries.length + "、產生 " + mermaidKeys.length + "）");
mermaidManifestEntries.forEach(function (entry) {
  check(Boolean(entry && entry.key && entry.file), "Mermaid manifest 項目缺少 key 或 file");
  if (!entry || !entry.key || !entry.file) return;
  check(Boolean(mermaidDiagrams[entry.key]), "Mermaid 產生檔缺少圖表：" + entry.key);
  if (entry.createDiagram) {
    check(entry.generatedSvg === true, "Mermaid 新推導圖應標記 generatedSvg：" + entry.key);
    check(typeof entry.title === "string" && entry.title.trim().length > 0, "Mermaid 新推導圖缺少 title：" + entry.key);
    check(typeof entry.caption === "string" && entry.caption.trim().length > 0, "Mermaid 新推導圖缺少 caption：" + entry.key);
    check(Array.isArray(entry.variables) && entry.variables.length >= 3, "Mermaid 新推導圖缺少 variables：" + entry.key);
    check(Array.isArray(entry.parameters) && entry.parameters.length >= 3, "Mermaid 新推導圖缺少 parameters：" + entry.key);
    check(Boolean(mermaidStaticSvgs[entry.key]) && String(mermaidStaticSvgs[entry.key]).indexOf("<svg") !== -1, "Mermaid 新推導圖缺少靜態 SVG：" + entry.key);
  } else {
    check(Boolean(mermaidExistingDiagrams[entry.key]), "Mermaid 圖表 key 對應不到既有 SVG：" + entry.key);
  }
  const mmdPath = "site/diagrams/mermaid/" + entry.file;
  check(fs.existsSync(path.join(root, mmdPath)), "找不到 Mermaid 來源：" + mmdPath);
  if (!fs.existsSync(path.join(root, mmdPath))) return;
  const mmdSource = fs.readFileSync(path.join(root, mmdPath), "utf8").replace(/\r\n/g, "\n").trim();
  check(/^flowchart\b/.test(mmdSource), "Mermaid 來源應以 flowchart 開頭：" + entry.file);
  check(mmdSource.indexOf("accTitle:") !== -1 && mmdSource.indexOf("accDescr:") !== -1, "Mermaid 來源缺少無障礙標題或描述：" + entry.file);
  check(!/classDef[^\n]*var\(/.test(mmdSource), "Mermaid 來源的 classDef 不應使用 var()（Pele 會解析失敗）：" + entry.file);
  check(Boolean(mermaidDiagrams[entry.key]) && mermaidDiagrams[entry.key].source.trim() === mmdSource, "diagrams-mermaid.js 與 .mmd 來源不同步：" + entry.file);
});
check(Object.keys(mermaidRelated).length >= 10, "Mermaid 相關圖表連結應至少 10 組（目前 " + Object.keys(mermaidRelated).length + " 組）");
Object.keys(mermaidRelated).forEach(function (key) {
  check(Boolean(mermaidExistingDiagrams[key]), "Mermaid 相關圖表 key 不存在：" + key);
  const links = mermaidRelated[key];
  check(Array.isArray(links) && links.length > 0, "Mermaid 相關圖表連結格式錯誤：" + key);
  (Array.isArray(links) ? links : []).forEach(function (link) {
    check(Boolean(link) && typeof link.label === "string" && typeof link.href === "string" && link.href.indexOf("#/") === 0, "Mermaid 相關圖表連結內容錯誤：" + key);
  });
});

const bootstrapSource = read("site/assets/bootstrap.js");
check(bootstrapSource.indexOf("diagrams-mermaid.js") !== -1 && bootstrapSource.indexOf("diagrams-mermaid-static.js") !== -1 && bootstrapSource.indexOf("mermaid-lab.js") !== -1, "bootstrap 未載入 Mermaid 圖表資料或執行檔");
const indexSource = read("site/index.html");
check(indexSource.indexOf('id="settings-toggle"') !== -1 && indexSource.indexOf('id="settings-menu"') !== -1, "index.html 缺少右上角設定選單");
check(indexSource.indexOf('data-theme-option="light"') !== -1 && indexSource.indexOf('data-theme-option="dark"') !== -1, "index.html 設定選單缺少淺色／深色選項");
check(indexSource.indexOf('data-site-style="apple"') !== -1 && indexSource.indexOf("analyst-site-style") !== -1, "index.html 缺少全站風格初始化或預設不是 Apple");
const stylesSource = read("site/assets/styles.css");
["blueprint", "mono", "contrast", "forest", "ocean", "sunset", "sakura", "terminal", "lavender", "apple", "google", "microsoft", "amazon", "meta", "netflix", "nvidia", "tesla", "openai", "anthropic"].forEach(function (style) {
  check(stylesSource.indexOf('[data-site-style="' + style + '"]') !== -1, "styles.css 缺少全站風格：" + style);
});
const styleOptionCount = (indexSource.match(/data-pele-style-option="/g) || []).length;
check(styleOptionCount === 20, "全站風格選單應有 20 種（目前 " + styleOptionCount + " 種）");
const labSource = read("site/assets/mermaid-lab.js");
check(labSource.indexOf("data-site-style") !== -1 && labSource.indexOf("analyst-site-style") !== -1, "mermaid-lab.js 未同步全站風格");
check(labSource.indexOf('getElementById("settings-menu")') !== -1 && labSource.indexOf('getElementById("settings-toggle")') !== -1, "mermaid-lab.js 未綁定設定選單");
check(labSource.indexOf('const DEFAULT_STYLE = "apple"') !== -1, "mermaid-lab.js 預設風格不是 Apple");
check(["apple", "google", "microsoft", "amazon", "meta", "netflix", "nvidia", "tesla", "openai", "anthropic"].every(function (style) {
  return labSource.indexOf(style + ": { label:") !== -1;
}), "mermaid-lab.js 缺少科技品牌風格");
const appSource = read("site/assets/app.js");
check(appSource.indexOf('data-mermaid-view="svg"') !== -1 && appSource.indexOf('data-mermaid-view="mmd"') !== -1, "圖表切換按鈕應為 SVG／MMD");
check(appSource.indexOf("data-mermaid-code-toggle") !== -1 && appSource.indexOf("data-mermaid-code-panel") !== -1, "模型圖缺少 MMD 程式碼面板");
check(bootstrapSource.indexOf("__ASSET_BASE__") !== -1, "bootstrap 未暴露資產基底路徑");
const miniSearchBundlePath = path.join(siteDir, "assets", "vendor", "minisearch.min.js");
check(fs.existsSync(miniSearchBundlePath), "找不到 MiniSearch vendor bundle");
if (fs.existsSync(miniSearchBundlePath)) {
  check(fs.readFileSync(miniSearchBundlePath, "utf8").indexOf("window.MiniSearch") !== -1, "MiniSearch vendor bundle 未暴露 window.MiniSearch");
}
check(appSource.indexOf("vendor/minisearch.min.js") !== -1 && appSource.indexOf("ensureFuzzySearch") !== -1 && appSource.indexOf("performFuzzySearch") !== -1, "快速搜尋未接上 MiniSearch 模糊補位");
check(labSource.indexOf("data-mermaid-code-toggle") !== -1 && stylesSource.indexOf(".diagram-code-panel") !== -1, "MMD 程式碼面板的樣式或互動未載入");
const staticBuilderSource = read("site/scripts/build-static-landing-pages.js");
check(staticBuilderSource.indexOf("analyst-site-style") !== -1, "靜態頁產生器未同步全站風格");
check(staticBuilderSource.indexOf('data-site-style="apple"') !== -1, "靜態頁產生器預設風格不是 Apple");
const staticSampleSource = read("site/chapters/accounting-01/index.html");
check(staticSampleSource.indexOf("analyst-site-style") !== -1, "靜態章節頁未套用全站風格初始化");
check(staticSampleSource.indexOf('data-site-style="apple"') !== -1, "靜態章節頁預設風格不是 Apple");
const peleBundlePath = path.join(siteDir, "assets", "vendor", "pele-flow.min.js");
check(fs.existsSync(peleBundlePath), "找不到 Pele vendor bundle");
if (fs.existsSync(peleBundlePath)) {
  const peleBundle = fs.readFileSync(peleBundlePath, "utf8");
  check(peleBundle.indexOf("window.PeleFlow") !== -1, "Pele vendor bundle 未暴露 window.PeleFlow");
}

const mermaidNewMacroCount = mermaidNewEntries.filter(function (entry) { return entry.subject === "macro"; }).length;
const mermaidNewInvestmentCount = mermaidNewEntries.filter(function (entry) { return entry.subject === "investment"; }).length;
const mermaidNewAccountingCount = mermaidNewEntries.filter(function (entry) { return entry.subject === "accounting"; }).length;
const totalMacroDiagrams = diagramKeys.length + mermaidNewMacroCount;
const totalInvestmentDiagrams = investmentDiagramKeys.length + mermaidNewInvestmentCount;
const totalAccountingDiagrams = accountingDiagramKeys.length + mermaidNewAccountingCount;
const totalChapterDiagrams = totalMacroDiagrams + totalInvestmentDiagrams + totalAccountingDiagrams;

const statConceptIds = new Set();
const statFormulaIds = new Set();
const statQuestionIds = new Set();
(pastExamQuestions || []).forEach(function (question) { statQuestionIds.add(question.id); });
(writtenQuestions || []).forEach(function (question) { statQuestionIds.add(question.id); });
loaded.statisticsConcepts.forEach(function (concept) {
  check(Boolean(concept && concept.id), "統計概念缺少 id");
  if (!concept || !concept.id) return;
  check(!statConceptIds.has(concept.id), "統計概念 id 重複：" + concept.id);
  statConceptIds.add(concept.id);
  const chapter = statistics.chapters.find(function (item) { return item.id === concept.chapterId; });
  check(Boolean(chapter), "統計概念 chapterId 不存在：" + concept.id + " → " + concept.chapterId);
  if (chapter) {
    check(Number(concept.sectionIndex) >= 1 && Number(concept.sectionIndex) <= chapter.sections.length, "統計概念 sectionIndex 超出範圍：" + concept.id);
  }
  check(typeof concept.shortDefinition === "string" && concept.shortDefinition.trim().length > 0, "統計概念缺少 shortDefinition：" + concept.id);
  check(Array.isArray(concept.formulaIds), "統計概念 formulaIds 應為陣列：" + concept.id);
  (concept.formulaIds || []).forEach(function (formulaId) {
    check(loaded.statisticsFormulas.some(function (formula) { return formula.id === formulaId; }), "統計概念引用不存在的公式：" + concept.id + " → " + formulaId);
  });
});
loaded.statisticsFormulas.forEach(function (formula) {
  check(Boolean(formula && formula.id), "統計公式缺少 id");
  if (!formula || !formula.id) return;
  check(!statFormulaIds.has(formula.id), "統計公式 id 重複：" + formula.id);
  statFormulaIds.add(formula.id);
  check(typeof formula.name === "string" && formula.name.trim().length > 0, "統計公式缺少名稱：" + formula.id);
  check(typeof formula.latex === "string" && formula.latex.trim().length > 0 && formula.latex.indexOf("$") === -1, "統計公式 latex 格式錯誤：" + formula.id);
  check(Array.isArray(formula.variables) && formula.variables.length > 0, "統計公式缺少 variables：" + formula.id);
  check(Boolean(formula.conceptId && statConceptIds.has(formula.conceptId)), "統計公式 conceptId 不存在：" + formula.id + " → " + formula.conceptId);
  if (katex && formula.latex) {
    try {
      katex.renderToString(formula.latex, { displayMode: true, throwOnError: true, strict: "ignore", trust: false });
    } catch (error) {
      check(false, "統計公式 KaTeX 無法編譯：" + formula.id + " — " + error.message);
    }
  }
});
const statLinkIds = Object.keys(loaded.statQuestionLinks || {});
statLinkIds.forEach(function (questionId) {
  check(statQuestionIds.has(questionId), "統計題目關聯引用不存在的題目：" + questionId);
  const refs = loaded.statQuestionLinks[questionId];
  check(Array.isArray(refs) && refs.length > 0, "統計題目關聯格式錯誤：" + questionId);
  const seenConcepts = new Set();
  (Array.isArray(refs) ? refs : []).forEach(function (ref) {
    check(Boolean(ref && ref.conceptId && statConceptIds.has(ref.conceptId)), "統計題目關聯引用不存在的概念：" + questionId + " → " + (ref && ref.conceptId));
    check(["core", "supporting", "extension"].indexOf(ref.role) !== -1, "統計題目關聯 role 錯誤：" + questionId + " → " + ref.role);
    check(!seenConcepts.has(ref.conceptId), "統計題目關聯概念重複：" + questionId + " → " + ref.conceptId);
    seenConcepts.add(ref.conceptId);
  });
});
check(Object.keys(loaded.statQuestionIndex || {}).length === statLinkIds.length, "統計題目精簡索引數應等於關聯題目數（目前 " + Object.keys(loaded.statQuestionIndex || {}).length + "／" + statLinkIds.length + "）");
statLinkIds.forEach(function (questionId) {
  const entry = loaded.statQuestionIndex[questionId];
  check(Boolean(entry), "統計題目精簡索引缺少題目：" + questionId);
  if (!entry) return;
  check(entry.id === questionId && typeof entry.stem === "string" && entry.stem.trim().length > 0, "統計題目精簡索引內容錯誤：" + questionId);
  check(Array.isArray(entry.concepts) && entry.concepts.length === loaded.statQuestionLinks[questionId].length, "統計題目精簡索引概念數不一致：" + questionId);
  check(entry.type === "choice" || entry.type === "written", "統計題目精簡索引類型錯誤：" + questionId);
  check(Array.isArray(entry.options), "統計題目精簡索引缺少選項陣列：" + questionId);
  check(Array.isArray(entry.answer) && entry.answer.length > 0, "統計題目精簡索引缺少答案：" + questionId);
  if (entry.type === "written") {
    check(Array.isArray(entry.options) && entry.options.length === 0, "統計申論題索引不應有選項：" + questionId);
  } else {
    check(Array.isArray(entry.options) && (entry.options.length === 3 || entry.options.length === 4), "統計選擇題索引選項數錯誤：" + questionId);
    check(Array.isArray(entry.answer) && entry.answer.length <= 4, "統計選擇題索引答案數錯誤：" + questionId);
  }
});
check(loaded.statisticsConcepts.length >= 45, "統計概念至少應有 45 個（目前 " + loaded.statisticsConcepts.length + " 個）");
check(loaded.statisticsFormulas.length >= 60, "統計公式至少應有 60 條（目前 " + loaded.statisticsFormulas.length + " 條）");
check(statLinkIds.length >= 140, "統計題目關聯至少應有 140 題（目前 " + statLinkIds.length + " 題）");

const statCrossLinks = [];
statistics.chapters.forEach(function (chapter) {
  chapter.sections.forEach(function (section) {
    (Array.isArray(section.crossLinks) ? section.crossLinks : []).forEach(function (link) {
      statCrossLinks.push({ chapter: chapter.id, section: section.title, link: link });
    });
  });
});
statCrossLinks.forEach(function (entry) {
  check(Boolean(entry.link && typeof entry.link.href === "string" && /^#\/chapter\/[a-z0-9-]+\?section=\d+$/.test(entry.link.href)), "統計章節跨科連結 href 格式錯誤：" + entry.chapter + " → " + (entry.link && entry.link.href));
  check(Boolean(entry.link && typeof entry.link.label === "string" && entry.link.label.trim().length > 0), "統計章節跨科連結缺少 label：" + entry.chapter);
  check(Boolean(entry.link && typeof entry.link.note === "string" && entry.link.note.trim().length > 0), "統計章節跨科連結缺少 note：" + entry.chapter);
});
check(statCrossLinks.some(function (entry) { return entry.chapter === "statistics-05" && entry.link.href === "#/chapter/investment-05?section=5"; }), "統計學第 5 章缺少連到投資學第 5 章的跨科連結");
const investmentCapm = investment.chapters.find(function (chapter) { return chapter.id === "investment-05"; });
const investmentSingleFactor = investmentCapm && investmentCapm.sections[4];
check(Boolean(investmentSingleFactor), "投資學第 5 章缺少單因子模型學習重點");
check(Boolean(investmentSingleFactor && JSON.stringify(investmentSingleFactor).indexOf("0+0+0") !== -1), "投資學單因子模型共變異數缺少 +0+0+0 推導");
const investmentSingleFactorFormulaText = JSON.stringify((investmentSingleFactor && Array.isArray(investmentSingleFactor.subsections) ? investmentSingleFactor.subsections : []).map(function (sub) { return sub.formula || ""; }));
check(investmentSingleFactorFormulaText.indexOf("0+0+0") === -1, "投資學正式公式方塊不應包含 +0+0+0");
check(investmentSingleFactorFormulaText.indexOf("sigma_F^2") !== -1 && investmentSingleFactorFormulaText.indexOf("sigma_m^2") !== -1 && investmentSingleFactorFormulaText.indexOf("F=R_m") !== -1, "投資學正式公式方塊缺少 F 或 F=R_m 的兩層公式");
const investmentCovFormulaEntry = investmentFormulaChapters.reduce(function (found, group) {
  if (found) return found;
  return (Array.isArray(group.entries) ? group.entries : []).find(function (entry) { return entry.id === "investment-05.correlation"; }) || null;
}, null);
check(Boolean(investmentCovFormulaEntry), "投資學公式庫缺少單因子模型共變異數條目");
check(Boolean(investmentCovFormulaEntry && investmentCovFormulaEntry.latex.indexOf("0+0+0") === -1), "投資學公式庫不應包含 +0+0+0");
check(Boolean(investmentCovFormulaEntry && investmentCovFormulaEntry.latex.indexOf("sigma_F^2") !== -1 && investmentCovFormulaEntry.latex.indexOf("sigma_M^2") !== -1), "投資學公式庫缺少 F 或市場模型的共變異數公式");

const statExercises = loaded.statisticsExercises || [];
const statExerciseIds = new Set();
const statExerciseFormulaIds = new Set();
const statExerciseConceptIds = new Set();
const statFormulaById = new Map(loaded.statisticsFormulas.map(function (formula) { return [formula.id, formula]; }));
check(statExercises.length >= 28, "統計計算練習至少應有 28 題（目前 " + statExercises.length + " 題）");
statExercises.forEach(function (exercise, index) {
  const label = "統計計算練習 " + (exercise && exercise.id ? exercise.id : "#" + (index + 1));
  check(Boolean(exercise && typeof exercise.id === "string" && /^stat-ex-[a-z0-9-]+$/.test(exercise.id)), "統計計算練習 id 格式錯誤：" + label);
  if (!exercise || !exercise.id) return;
  check(!statExerciseIds.has(exercise.id), "統計計算練習 id 重複：" + exercise.id);
  statExerciseIds.add(exercise.id);
  check(typeof exercise.title === "string" && exercise.title.trim().length > 0, "統計計算練習缺少標題：" + exercise.id);
  check(["基礎", "進階"].indexOf(exercise.difficulty) !== -1, "統計計算練習 difficulty 錯誤：" + exercise.id);
  check(exercise.type === "計算", "統計計算練習 type 應為計算：" + exercise.id);
  check(Boolean(exercise.formulaId && statFormulaIds.has(exercise.formulaId)), "統計計算練習引用不存在的公式：" + exercise.id + " → " + exercise.formulaId);
  check(Boolean(exercise.conceptId && statConceptIds.has(exercise.conceptId)), "統計計算練習引用不存在的概念：" + exercise.id + " → " + exercise.conceptId);
  const formula = statFormulaById.get(exercise.formulaId);
  if (formula) {
    check(formula.conceptId === exercise.conceptId, "統計計算練習概念與公式不一致：" + exercise.id + " → " + exercise.conceptId + "／" + formula.conceptId);
  }
  statExerciseFormulaIds.add(exercise.formulaId);
  statExerciseConceptIds.add(exercise.conceptId);
  check(typeof exercise.prompt === "string" && exercise.prompt.trim().length > 10, "統計計算練習缺少題幹：" + exercise.id);
  check(Array.isArray(exercise.given) && exercise.given.length > 0, "統計計算練習缺少已知條件：" + exercise.id);
  check(typeof exercise.answer === "string" && exercise.answer.trim().length > 0, "統計計算練習缺少答案：" + exercise.id);
  check(typeof exercise.answerTex === "string" && exercise.answerTex.trim().length > 0, "統計計算練習缺少答案 KaTeX：" + exercise.id);
  check(Array.isArray(exercise.steps) && exercise.steps.length >= 2, "統計計算練習步驟不足：" + exercise.id);
  check(typeof exercise.commonMistakes === "string" && exercise.commonMistakes.trim().length > 0, "統計計算練習缺少常見錯誤：" + exercise.id);
  check(Array.isArray(exercise.tags) && exercise.tags.length > 0, "統計計算練習缺少 tags：" + exercise.id);
  checkRenderedMath(exercise.prompt, label + " 題幹");
  (exercise.given || []).forEach(function (tex, givenIndex) {
    check(typeof tex === "string" && tex.trim().length > 0, label + " 已知條件格式錯誤：" + (givenIndex + 1));
    if (typeof tex === "string" && tex.trim()) {
      checkRenderedMath("\\(" + tex + "\\)", label + " 已知條件 " + (givenIndex + 1));
    }
  });
  checkRenderedMath("\\(" + exercise.answerTex + "\\)", label + " 答案");
  (exercise.steps || []).forEach(function (step, stepIndex) {
    check(Boolean(step && typeof step.title === "string" && step.title.trim().length > 0), label + " 步驟缺少標題：" + (stepIndex + 1));
    check(Boolean(step && typeof step.body === "string" && step.body.trim().length > 0), label + " 步驟缺少說明：" + (stepIndex + 1));
    check(Boolean(step && typeof step.latex === "string" && step.latex.trim().length > 0), label + " 步驟缺少 KaTeX：" + (stepIndex + 1));
    if (step && typeof step.latex === "string" && step.latex.trim()) {
      checkRenderedMath("\\(" + step.latex + "\\)", label + " 步驟 " + (stepIndex + 1));
    }
  });
});
check(statExerciseIds.size === statExercises.length, "統計計算練習 id 數不一致");
check(statExerciseFormulaIds.size >= 28, "統計計算練習應涵蓋至少 28 條公式（目前 " + statExerciseFormulaIds.size + " 條）");
check(statExerciseConceptIds.size >= 8, "統計計算練習應涵蓋至少 8 個概念（目前 " + statExerciseConceptIds.size + " 個）");
const officialLinkedConceptIds = new Set();
Object.keys(loaded.statQuestionLinks || {}).forEach(function (questionId) {
  (loaded.statQuestionLinks[questionId] || []).forEach(function (ref) {
    if (ref && statConceptIds.has(ref.conceptId)) {
      officialLinkedConceptIds.add(ref.conceptId);
    }
  });
});
const zeroQuestionFormulaIds = loaded.statisticsFormulas.filter(function (formula) {
  return !officialLinkedConceptIds.has(formula.conceptId);
}).map(function (formula) { return formula.id; });
zeroQuestionFormulaIds.forEach(function (formulaId) {
  check(statExerciseFormulaIds.has(formulaId), "零官方題目公式缺少計算練習：" + formulaId);
});

console.log("科目：" + content.subjects.length);
console.log("章節：" + allChapters.length + "（統計學 " + statistics.chapters.length + "、總體經濟學 " + macro.chapters.length + "、投資學 " + investment.chapters.length + "、會計學 " + accounting.chapters.length + "、證券法規 " + law.chapters.length + "、期貨三科 " + (futuresLaw.chapters.length + futuresRisk.chapters.length + futuresDerivatives.chapters.length) + "）");
console.log("學習單元：" + totalSections + "（統計學 " + statisticsSections + " 個單元、總體經濟學 " + macroSections + " 節、投資學 " + investmentSections + " 個重點、會計學 " + accountingSections + " 個單元、證券法規 " + lawSections + " 節、期貨三科 " + (futuresLawSections + futuresRiskSections + futuresDerivativesSections) + " 節）");
const statTerms = statistics.chapters.reduce(function (sum, chapter) {
  const keys = new Set();
  chapter.sections.forEach(function (section) {
    (Array.isArray(section.terms) ? section.terms : []).forEach(function (term) {
      if (Array.isArray(term) && term[0]) {
        keys.add(term[0]);
      }
    });
  });
  return sum + keys.size;
}, 0);
console.log("名詞卡：" + totalTerms);
console.log("章節圖：" + totalMacroDiagrams + "（總體經濟學；含 1 張教學流程圖、1 張 NFIA 觀念圖與 1 張 MMD 模型地圖）");
console.log("教學圖：" + (totalInvestmentDiagrams + totalAccountingDiagrams) + "（投資學 " + totalInvestmentDiagrams + "、會計學 " + totalAccountingDiagrams + "）");
console.log("Mermaid 圖表：" + mermaidKeys.length + " 張（既有流程／樹狀 " + (mermaidManifestEntries.length - mermaidNewEntries.length) + "、新推導 " + mermaidNewEntries.length + "；" + Object.keys(mermaidRelated).length + " 組相關連結）");
console.log("諾貝爾年表：" + nobelRows.length + " 屆、 " + nobelDiagramKeys.length + " 組模型圖");
console.log("學派演進圖：" + evolutionStages.length + " 個階段、 " + evolutionNodes.length + " 個節點、 " + evolutionModelLinkCount + " 個模型連結、 " + evolutionNobelYears.size + " 個諾貝爾里程碑");
console.log("資料來源：" + content.sources.length);
console.log("法規條文：" + lawOfficialArticleCount + "（官方 " + lawOfficialSources + " 部；" + lawOfficialPages + " 頁全文、" + lawExternalPages + " 頁連結摘要）");
console.log("期貨法規條文：" + futuresLawOfficialArticleCount + "（官方 " + futuresLawOfficialSources + " 部；" + futuresLawOfficialPages + " 頁全文、" + futuresLawExternalPages + " 頁連結摘要）");
console.log("KaTeX 公式：" + formulaSections.length + " 個學習單元（" + formulaTexKeys.length + " 筆資料）");
console.log("KaTeX 編譯：" + formulaTexCompiled + "/" + formulaTexKeys.length + " 筆公式、" + inlineMathCount + " 個行內公式、" + displayMathCount + " 個區塊公式");
console.log("投資學公式庫：" + formulaLibraryStats.entries + " 條（" + formulaLibraryStats.categories + " 類）；技術分析指標：" + technicalIndicatorStats.entries + " 條（" + technicalIndicatorStats.categories + " 類）");
console.log("總體經濟學公式專區：" + macroFormulaEntryCount + " 條（" + macroFormulaChapters.length + " 章）");
console.log("投資學公式專區：" + investmentFormulaEntryCount + " 條（" + investmentFormulaChapters.length + " 章）");
console.log("公式推導：" + formulaDerivationKeys.length + " 筆（總體 21、投資 48、統計 42；" + formulaDerivationStepCount + " 個步驟）");
console.log("先備公式：" + referenceIds.size + " 條；推導引用：" + Object.keys(formulaDerivationReferences).length + " 筆；公式別名：" + Object.keys(formulaDerivationAliases).length + " 條");
console.log("考古題：" + pastExamSessions.length + " 次、 " + pastExamQuestions.length + " 題（證券 107–115 年、期貨 105–115 年）");
console.log("選擇題逐選項解析：" + pastExamExplanationIds.length + " 題");
console.log("計算／申論題：" + writtenQuestions.length + " 題（證券 107–115 年、期貨 105–115 年）");
console.log("總經時事：" + currentEvents.length + " 個主題");
console.log("考前猜題：" + forecastIds.size + " 題組（總體 " + forecastSubjectCounts.macro + "、投資 " + forecastSubjectCounts.investment + "、會計 " + forecastSubjectCounts.accounting + "、法規 " + forecastSubjectCounts.law + "）；" + forecastPartAnswerIds.size + " 部分（基礎 " + forecastPartLevelCounts["基礎"] + "、進階 " + forecastPartLevelCounts["進階"] + "；多部分 " + forecastSeriesLevelCounts["多層"] + " 組）");
console.log("考前猜題完整解答：" + forecastAnswerIds.length + " 個部分；整合公式 " + forecastFormulaCount + " 條");
console.log("檢查項目：" + checks.length + "，失敗：" + failures.length);

if (failures.length > 0) {
  console.error("\n驗證失敗：");
  failures.forEach(function (failure) {
    console.error("- " + failure);
  });
  process.exit(1);
}

console.log("驗證通過：統計學（12 章、" + statisticsSections + " 個學習重點、" + statTerms + " 張名詞卡、" + loaded.statisticsConcepts.length + " 個概念、" + loaded.statisticsFormulas.length + " 條公式、" + statLinkIds.length + " 題關聯、" + statExercises.length + " 題計算練習）、總體經濟學（14 章、61 節）、投資學（16 章、69 個重點）、會計學（23 章、65 個單元）、證券法規（21 章、52 節、1,507 條官方全文）、期貨三科（51 章、51 節、812 條官方全文）、" + totalChapterDiagrams + " 張章節教學圖（總體 " + totalMacroDiagrams + "、投資 " + totalInvestmentDiagrams + "、會計 " + totalAccountingDiagrams + "；含 " + mermaidNewEntries.length + " 張 Mermaid 新推導圖）、" + formulaSections.length + " 個 KaTeX 公式、諾貝爾年表（1969–2026），以及 105–115 年證券四科與期貨三科 7,399 題考古題練習庫結構一致。");
