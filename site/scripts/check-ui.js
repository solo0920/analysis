#!/usr/bin/env node
// 以 Chrome DevTools Protocol 檢查主要路由在 390／1280 與深淺主題的 runtime 狀態。
// 使用前先啟動 Chrome：--headless=new --remote-debugging-port=9223
"use strict";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function parseArgs(argv) {
  const args = { base: "http://127.0.0.1:8765", cdp: "http://127.0.0.1:9223", quick: false, remote: false, only: null };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === "--base") args.base = argv[++i];
    else if (argv[i] === "--cdp") args.cdp = argv[++i];
    else if (argv[i] === "--quick") args.quick = true;
    else if (argv[i] === "--remote") args.remote = true;
    else if (argv[i] === "--only") {
      args.only = String(argv[++i] || "").split(",").map(function (name) {
        return name.trim();
      }).filter(Boolean);
    }
  }
  args.base = args.base.replace(/\/$/, "");
  args.remote = args.remote || args.base.startsWith("https://");
  return args;
}

async function connect(cdp) {
  const targets = await (await fetch(cdp + "/json/list")).json();
  const page = targets.find((target) => target.type === "page") || targets[0];
  const ws = new WebSocket(page.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => {
    ws.onopen = resolve;
    ws.onerror = reject;
  });
  let id = 0;
  const pending = new Map();
  const events = [];
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.method) events.push(message);
    if (message.id && pending.has(message.id)) {
      const entry = pending.get(message.id);
      pending.delete(message.id);
      if (message.error) entry.reject(new Error(JSON.stringify(message.error)));
      else entry.resolve(message.result);
    }
  };
  const send = (method, params = {}) => new Promise((resolve, reject) => {
    const next = ++id;
    pending.set(next, { resolve, reject });
    ws.send(JSON.stringify({ id: next, method, params }));
  });
  return { ws, send, events };
}

async function evaluate(send, expression) {
  const result = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
  if (result.exceptionDetails) throw new Error(JSON.stringify(result.exceptionDetails));
  return result.result.value;
}

async function waitFor(send, expression, timeout = 20000) {
  const started = Date.now();
  while (Date.now() - started < timeout) {
    try {
      if (await evaluate(send, expression)) return true;
    } catch (error) {
      /* page may still be navigating */
    }
    await sleep(100);
  }
  return false;
}

function urlFor(base, route) {
  const stamp = Date.now();
  if (route.includes("#")) {
    const [path, hash] = route.split("#");
    const separator = path.includes("?") ? "&" : "?";
    return base + path + separator + "v=" + stamp + "#" + hash;
  }
  const separator = route.includes("?") ? "&" : "?";
  return base + route + separator + "v=" + stamp;
}

const ROUTES = [
  { name: "home", path: "/#/", selector: ".hero", expect: null },
  { name: "settings", path: "/#/", selector: "#settings-toggle", expect: 1 },
  { name: "subject", path: "/#/subject/macro", selector: ".subject-hero", expect: null },
  { name: "statistics", path: "/#/subject/statistics", selector: ".subject-hero", expect: null },
  { name: "statistics-coverage", path: "/#/subject/statistics", selector: "#stat-coverage", expect: 1 },
  { name: "statistics-practice", path: "/#/statistics/practice", selector: ".statistics-practice-page", expect: 1 },
  { name: "statistics-chapter", path: "/#/chapter/statistics-02", selector: "#section-1", expect: 1 },
  { name: "statistics-concepts", path: "/#/chapter/statistics-09", selector: ".stat-chapter-links", expect: 1 },
  { name: "statistics-formulas", path: "/#/statistics/formulas", selector: "#statistics-formulas", expect: 1 },
  { name: "futures-law", path: "/#/subject/futures-law", selector: ".subject-hero", expect: null },
  { name: "futures-risk", path: "/#/subject/futures-risk", selector: ".subject-hero", expect: null },
  { name: "futures-derivatives", path: "/#/subject/futures-derivatives", selector: ".subject-hero", expect: null },
  { name: "futures-derivatives-chapter", path: "/#/chapter/futures-derivatives-02", selector: "#section-1", expect: 1 },
  { name: "futures-law-article", path: "/#/chapter/futures-law-01", selector: ".law-fulltext", expect: 1 },
  { name: "chapter", path: "/#/chapter/macro-10?section=3", selector: "#section-3 .model-diagram", expect: 2 },
  { name: "macro-special", path: "/#/macro/special", selector: "#macro-special", expect: 1 },
  { name: "macro-formulas", path: "/#/macro/formulas", selector: "#macro-formulas", expect: 1 },
  { name: "investment-chapter-formulas", path: "/#/investment/chapter-formulas", selector: "#investment-chapter-formulas", expect: 1 },
  { name: "investment-09-binomial-hedging", path: "/#/chapter/investment-09?section=4", selector: "#section-4", expect: 1 },
  { name: "investment-07-callable", path: "/#/chapter/investment-07?section=3", selector: "#section-3 .model-diagram", expect: 2 },
  { name: "question-groups", path: "/#/question-groups?subject=investment", selector: ".qg-page", expect: 1 },
  { name: "past-exams", path: "/#/past-exams", selector: ".past-exam-hero", expect: null },
  { name: "past-search", path: "/#/past-exams?year=all", selector: "#past-exam-search-input", expect: 1 },
  { name: "past-exam", path: "/#/past-exams?question=108Q2-macro-11", selector: "[data-practice-option]", expect: 4 },
  { name: "written-exams", path: "/#/past-exams/written", selector: ".written-page", expect: null },
  { name: "written-search", path: "/#/past-exams/written", selector: "#written-search-input", expect: 1 },
  { name: "written-exam", path: "/#/past-exams/written?question=107Q3-accounting-written-5", selector: "#written-107Q3-accounting-written-5", expect: 1 },
  { name: "written-futures", path: "/#/past-exams/written?question=futures-115Q1-futures-risk-written-3", selector: "#written-futures-115Q1-futures-risk-written-3", expect: 1 },
  { name: "review", path: "/#/review", selector: ".review-hero", expect: null },
  { name: "review-search", path: "/#/review", selector: "#review-search-input", expect: 1 },
  { name: "exam-forecast", path: "/#/exam-forecast?subject=accounting", selector: ".forecast-page", expect: null },
  { name: "nobel", path: "/#/nobel?group=nobel-17", selector: "#nobel-module-nobel-17", expect: 1 },
  { name: "models-macro", path: "/#/models/macro?chapter=macro-10", selector: "#models-macro-10", expect: 1 },
  { name: "macro-current", path: "/#/macro-current?event=fed-2025", selector: "#macro-event-fed-2025", expect: 1 }
];

const CONTENT_CHECKS = [
  { name: "nobel-2026-nkpc", path: "/#/nobel?group=nobel-17", selector: "#nobel-module-nobel-17", contains: "產出缺口 ỹ" },
  { name: "accounting-107Q3", path: "/#/past-exams/written?question=107Q3-accounting-written-5", selector: "#written-107Q3-accounting-written-5", contains: "1,059,600" },
  { name: "accounting-109Q3", path: "/#/past-exams/written?question=109Q3-accounting-written-1", selector: "#written-109Q3-accounting-written-1", contains: "11,067,062" },
  { name: "accounting-109Q1", path: "/#/past-exams/written?question=109Q1-accounting-written-1", selector: "#written-109Q1-accounting-written-1", contains: "97,000" },
  { name: "accounting-115Q1", path: "/#/chapter/accounting-02?section=5", selector: "#section-5 .section-solutions", contains: "51,000" },
  { name: "investment-108Q3-attribution", path: "/#/past-exams/written?question=108Q3-investment-written-3", selector: "#written-108Q3-investment-written-3", contains: "BHB 的配置效果" },
  { name: "investment-05-risk-decomposition", path: "/#/chapter/investment-05?section=5", selector: "#section-5", contains: "0.2764", minKatex: 120, minFbox: 26 },
  { name: "investment-05-apt", path: "/#/chapter/investment-05?section=4", selector: "#section-4", contains: "無套利", minKatex: 30, minFbox: 6 },
  { name: "investment-05-systematic-highlight", path: "/#/chapter/investment-05?section=1", selector: "#section-1 .text-highlight", contains: "CAPM 認為只有系統風險會得到補償，非系統風險可透過分散消除。", minMarks: 1 },
  { name: "investment-05-capm-assumptions", path: "/#/chapter/investment-05?section=1", selector: "#section-1", contains: "同質預期", minKatex: 20, minFbox: 16 },
  { name: "investment-17-ir", path: "/#/chapter/investment-17?section=3", selector: "#section-3", contains: "每承擔一單位追蹤誤差", minKatex: 15, minFbox: 2 },
  { name: "investment-17-m2", path: "/#/chapter/investment-17?section=4", selector: "#section-4", contains: "Modigliani", minKatex: 15, minFbox: 4 },
  { name: "investment-05-multifactor-comparison", path: "/#/chapter/investment-05?section=6", selector: "#section-6", contains: "Barra", minKatex: 8 },
  { name: "investment-05-portfolio-residual-variance", path: "/#/chapter/investment-05?section=7", selector: "#section-7", contains: "0.012425", minKatex: 65, minFbox: 17 },
  { name: "investment-05-r-squared", path: "/#/chapter/investment-05?section=8", selector: "#section-8", contains: "0.6382", minKatex: 55, minFbox: 10 },
  { name: "investment-09-binomial-hedging", path: "/#/chapter/investment-09?section=4", selector: "#section-4", contains: "複製投資組合", minKatex: 30, minFbox: 10 },
  { name: "investment-07-callable-negative-convexity", path: "/#/chapter/investment-07?section=3", selector: "#section-3", contains: "負凸性", minKatex: 25, minFbox: 2 },
  { name: "investment-08-ggm", path: "/#/chapter/investment-08?section=4", selector: "#section-4", contains: "高登成長模型", minKatex: 80, minFbox: 14 },
  { name: "macro-06-taylor", path: "/#/chapter/macro-06?section=5", selector: "#section-5 .section-subsections", contains: "泰勒法則參數", minKatex: 20 },
  { name: "macro-02-classical", path: "/#/chapter/macro-02", selector: "#section-5", contains: "古典模型", minKatex: 20 },
  { name: "macro-special-cases", path: "/#/macro/special", selector: "#macro-special", contains: "總體經濟特殊情形圖解", minSvgs: 21 },
  { name: "macro-special-quick-nav", path: "/#/macro/special", selector: ".subject-quick-nav", contains: "總體經濟學首頁", quickNums: 15, quickActive: "15", quickHomeActive: false, quickFormula: true, quickFormulaActive: false },
  { name: "macro-formulas-page", path: "/#/macro/formulas", selector: "#macro-formulas", contains: "總體經濟學公式專區", minKatex: 40 },
  { name: "macro-formulas-quick-nav", path: "/#/macro/formulas", selector: ".subject-quick-nav", contains: "總體經濟學首頁", quickNums: 15, quickHomeActive: false, quickFormula: true, quickFormulaActive: true },
  { name: "investment-chapter-formulas-page", path: "/#/investment/chapter-formulas", selector: "#investment-chapter-formulas", contains: "投資學公式專區", minKatex: 80 },
  { name: "investment-chapter-formulas-quick-nav", path: "/#/investment/chapter-formulas", selector: ".subject-quick-nav", contains: "投資學首頁", quickNums: 16, quickHomeActive: false, quickFormula: true, quickFormulaActive: true },
  { name: "statistics-formulas-page", path: "/#/statistics/formulas", selector: "#statistics-formulas", contains: "統計學公式專區", minKatex: 80 },
  { name: "statistics-formulas-quick-nav", path: "/#/statistics/formulas", selector: ".subject-quick-nav", contains: "統計學首頁", quickNums: 12, quickHomeActive: false, quickFormula: true, quickFormulaActive: true },
  { name: "subject-quick-nav-statistics", path: "/#/subject/statistics", selector: ".subject-quick-nav", contains: "統計學首頁", quickNums: 12, quickHomeActive: true, quickFormula: true, quickFormulaActive: false },
  { name: "statistics-empty-concept", path: "/#/chapter/statistics-08", selector: "#stat-chapter-links .stat-concept-question-count.is-empty", contains: "暫無直接考古題" },
  { name: "investment-07-bootstrap", path: "/#/chapter/investment-07?section=4", selector: "#section-4", contains: "拔靴法" },
  { name: "statistics-06-overview", path: "/#/chapter/statistics-06?section=1", selector: "#section-1 .section-table", contains: "超幾何" },
  { name: "statistics-06-other-discrete", path: "/#/chapter/statistics-06?section=4", selector: "#section-4", contains: "超幾何", minKatex: 10 },
  { name: "statistics-06-other-continuous", path: "/#/chapter/statistics-06?section=5", selector: "#section-5", contains: "Weibull", minKatex: 10 },
  { name: "statistics-07-overview", path: "/#/chapter/statistics-07?section=1", selector: "#section-1 .section-table", contains: "抽樣分配" },
  { name: "statistics-coverage-content", path: "/#/subject/statistics", selector: "#stat-coverage", contains: "知識覆蓋率" },
  { name: "statistics-practice-content", path: "/#/statistics/practice", selector: ".statistics-practice-page", contains: "均方誤差" },
  { name: "statistics-practice-disclaimer", path: "/#/statistics/practice", selector: ".statistics-practice-page .notice", contains: "非官方考古題" },
  { name: "statistics-05-investment-link", path: "/#/chapter/statistics-05?section=3", selector: "#section-3 .section-cross-links", contains: "投資學第 5 章" },
  { name: "investment-05-covariance-expanded", path: "/#/chapter/investment-05?section=5", selector: "#section-5-sub-8", contains: "0+0+0" },
  { name: "investment-05-market-special", path: "/#/chapter/investment-05?section=5", selector: "#section-5-sub-8", contains: "市場模型的特例" },
  { name: "statistics-07-noncentral", path: "/#/chapter/statistics-07?section=5", selector: "#section-5", contains: "非中央", minKatex: 8 },
  { name: "statistics-06-copula", path: "/#/chapter/statistics-06?section=5", selector: "#section-5", contains: "Copula", minKatex: 8 },
  { name: "statistics-07-bootstrap", path: "/#/chapter/statistics-07?section=6", selector: "#section-6", contains: "Bootstrap", minKatex: 8 },
  { name: "statistics-08-multiple-tests", path: "/#/chapter/statistics-08?section=4", selector: "#section-4", contains: "Bonferroni", minKatex: 8 },
  { name: "statistics-10-influence", path: "/#/chapter/statistics-10?section=3", selector: "#section-3", contains: "Cook", minKatex: 8 },
  { name: "statistics-11-ar1", path: "/#/chapter/statistics-11?section=2", selector: "#section-2", contains: "半衰期", minKatex: 8 },
  { name: "statistics-12-component-var", path: "/#/chapter/statistics-12?section=1", selector: "#section-1", contains: "Component", minKatex: 8 },
  { name: "statistics-07-katex-spacing", path: "/#/chapter/statistics-07", selector: ".chapter-content", contains: "統計" },
  { name: "statistics-08-katex-spacing", path: "/#/chapter/statistics-08", selector: ".chapter-content", contains: "統計" },
  { name: "statistics-09-katex-spacing", path: "/#/chapter/statistics-09", selector: ".chapter-content", contains: "統計" },
  { name: "statistics-10-katex-spacing", path: "/#/chapter/statistics-10", selector: ".chapter-content", contains: "統計" },
  { name: "statistics-11-katex-spacing", path: "/#/chapter/statistics-11", selector: ".chapter-content", contains: "統計" },
  { name: "statistics-12-katex-spacing", path: "/#/chapter/statistics-12", selector: ".chapter-content", contains: "統計" },
  { name: "statistics-section-exams", path: "/#/chapter/statistics-09?section=1", selector: "#section-1 .stat-exam-links", contains: "本節相關考古題" },
  { name: "statistics-empty-section-exams", path: "/#/chapter/statistics-08?section=2", selector: "#section-2 .stat-exam-links.is-empty", contains: "目前考古題沒有直接對應這個學習重點" },
  { name: "investment-section-exams", path: "/#/chapter/investment-05?section=1", selector: "#section-1 .stat-exam-links", contains: "本節相關考古題" },
  { name: "macro-section-exams", path: "/#/chapter/macro-07?section=1", selector: "#section-1 .stat-exam-links", contains: "本節相關考古題" },
  { name: "law-article-exams", path: "/#/chapter/law-01", selector: ".law-article-practice .stat-exam-links", contains: "相關考古題" },
  { name: "chapter-quick-nav-statistics", path: "/#/chapter/statistics-02", selector: ".subject-quick-nav", contains: "統計學首頁", quickNums: 12, quickActive: "02", quickHomeActive: false, quickFormula: true, quickFormulaActive: false },
  { name: "investment-04-formula-stack", path: "/#/chapter/investment-04?section=2", selector: "#section-2 .section-subsection .formula-stack", contains: "E(Rp)", minFbox: 3 },
  { name: "investment-04-cal", path: "/#/chapter/investment-04?section=4", selector: "#section-4", contains: "資本配置線", minKatex: 40, minFbox: 4 },
  { name: "investment-04-cml", path: "/#/chapter/investment-04?section=5", selector: "#section-5", contains: "資本市場線", minKatex: 40, minFbox: 4 },
  { name: "investment-04-kinked-cml", path: "/#/chapter/investment-04?section=5", selector: "#section-5-sub-3", contains: "拗折", minKatex: 20, minFbox: 2 },
  { name: "investment-04-sml", path: "/#/chapter/investment-04?section=6", selector: "#section-6", contains: "證券市場線", minKatex: 40, minFbox: 4 },
  { name: "macro-01-formula-stack", path: "/#/chapter/macro-01?section=3", selector: "#section-3 > .formula-stack", contains: "GDP", minFbox: 6 },
  { name: "subject-quick-nav-macro", path: "/#/subject/macro", selector: ".subject-quick-nav", contains: "總體經濟學首頁", quickNums: 15, quickHomeActive: true, quickFormula: true, quickFormulaActive: false },
  { name: "subject-quick-nav-investment", path: "/#/subject/investment", selector: ".subject-quick-nav", contains: "投資學首頁", quickNums: 16, quickHomeActive: true, quickFormula: true, quickFormulaActive: false },
  { name: "subject-quick-nav-accounting", path: "/#/subject/accounting", selector: ".subject-quick-nav", contains: "會計學首頁", quickNums: 23, quickHomeActive: true },
  { name: "subject-quick-nav-law", path: "/#/subject/law", selector: ".subject-quick-nav", contains: "證券法規首頁", quickNums: 21, quickHomeActive: true },
  { name: "chapter-quick-nav-macro", path: "/#/chapter/macro-07", selector: ".subject-quick-nav", contains: "總體經濟學首頁", quickNums: 15, quickActive: "07", quickHomeActive: false, quickFormula: true, quickFormulaActive: false },
  { name: "chapter-quick-nav-investment", path: "/#/chapter/investment-05", selector: ".subject-quick-nav", contains: "投資學首頁", quickNums: 16, quickActive: "05", quickHomeActive: false, quickFormula: true, quickFormulaActive: false },
  { name: "chapter-quick-nav-accounting", path: "/#/chapter/accounting-15", selector: ".subject-quick-nav", contains: "會計學首頁", quickNums: 23, quickActive: "15", quickHomeActive: false },
  { name: "chapter-quick-nav-law", path: "/#/chapter/law-10", selector: ".subject-quick-nav", contains: "證券法規首頁", quickNums: 21, quickActive: "10", quickHomeActive: false }
];

function checkPage(send, events, route, selector, expectedCount) {
  const errors = events
    .filter((event) => event.method === "Runtime.exceptionThrown")
    .map((event) => event.params.exceptionDetails.text)
    .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => (event.params.entry.text || "") + (event.params.entry.url ? " (" + event.params.entry.url + ")" : "")))
    .concat(events.filter((event) => event.method === "Runtime.consoleAPICalled" && event.params.type === "error").map((event) => (event.params.args || []).map((arg) => arg.value || arg.description || "").join(" ")));
  const state = evaluate(send, `(() => {
    const target = document.querySelector(${JSON.stringify(selector)});
    const page = document.querySelector(".page");
    const footer = document.querySelector(".site-footer");
    return {
      selector: Boolean(target),
      count: document.querySelectorAll(${JSON.stringify(selector)}).length,
      katexErrors: document.querySelectorAll(".katex-error").length,
      katexSpacingLeaks: Array.from(document.querySelectorAll(".katex-html, .katex-fallback")).filter((node) => /\\[\\s*\\d+(?:\\.\\d+)?pt\\s*\\]/.test(node.textContent)).length,
      chapterEyebrow: document.querySelectorAll(".chapter-head .eyebrow").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      paddingTop: page ? getComputedStyle(page).paddingTop : "",
      paddingBottom: page ? getComputedStyle(page).paddingBottom : "",
      footerMarginTop: footer ? getComputedStyle(footer).marginTop : "",
      title: document.title
    };
  })()`);
  return Promise.resolve(state).then((value) => ({ ...value, errors, expectedCount }));
}

async function checkPracticeNext(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=108Q2-macro-11") });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".past-exam-actions [data-practice-next]"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(200);
    const order = await evaluate(send, `(() => {
      const actions = document.querySelector(".past-exam-actions");
      const buttons = actions ? Array.from(actions.querySelectorAll(":scope > button")) : [];
      const submit = actions && actions.querySelector("[data-practice-submit]");
      const next = actions && actions.querySelector("[data-practice-next]");
      const prev = actions && actions.querySelector("[data-practice-prev]");
      return {
        submitIndex: buttons.indexOf(submit),
        nextIndex: buttons.indexOf(next),
        prevIndex: buttons.indexOf(prev),
        nextDisabled: Boolean(next && next.disabled),
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("actions missing");
    if (order.submitIndex < 0) problems.push("submit missing");
    if (order.nextIndex !== order.submitIndex + 1) problems.push("next not after submit");
    if (order.prevIndex !== order.nextIndex + 1) problems.push("prev not after next");
    if (order.nextDisabled) problems.push("next disabled");
    if (order.overflow > 1) problems.push("overflow " + order.overflow);
    const beforeStem = await evaluate(send, `document.querySelector(".past-exam-stem") ? document.querySelector(".past-exam-stem").textContent : ""`);
    await evaluate(send, `document.querySelector("[data-practice-next]").click()`);
    const advanced = await waitFor(send, `document.querySelector(".past-exam-stem") && document.querySelector(".past-exam-stem").textContent !== ${JSON.stringify(beforeStem)}`);
    if (!advanced) problems.push("next did not advance");
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " practice next order " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkPastExamAnalysis(send, events, args, options = {}) {
  const questionId = options.questionId || "109Q4-investment-20";
  const expectedHeadings = options.headings || 2;
  const headingIncludes = options.headingIncludes || ["通則", "捷徑"];
  const expectedTexts = options.texts || ["是線性的", "加權平均"];
  const minKatex = options.minKatex || 12;
  const minDisplay = options.minDisplay || 5;
  const label = options.label || "past exam analysis";
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=" + questionId) });
    const cardReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".past-exam-card"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    if (!cardReady) {
      failures += 1;
      console.log("FAIL " + label + " " + viewport.width + "px " + viewport.theme + " — card missing");
      continue;
    }
    const explanationsReady = await waitFor(send, `Boolean((window.PAST_EXAM_EXPLANATIONS || {})[${JSON.stringify(questionId)}])`, 3000);
    if (!explanationsReady) {
      await evaluate(send, `document.querySelector(".past-exam-card [data-practice-load-explanations]") ? document.querySelector(".past-exam-card [data-practice-load-explanations]").click() : null`);
      await waitFor(send, `Boolean((window.PAST_EXAM_EXPLANATIONS || {})[${JSON.stringify(questionId)}])`, 15000);
    }
    const needsSubmit = await evaluate(send, `Boolean(document.querySelector(".past-exam-card [data-practice-submit]"))`);
    if (needsSubmit) {
      await evaluate(send, `document.querySelector(".past-exam-card [data-practice-option='B']").click()`);
      await evaluate(send, `document.querySelector(".past-exam-card [data-practice-submit]").click()`);
    }
    const ready = await waitFor(send, `Boolean(document.querySelector(".past-exam-analysis-summary h4"))`, 5000);
    const state = await evaluate(send, `(() => {
      const summary = document.querySelector(".past-exam-analysis-summary");
      const headings = summary ? Array.from(summary.querySelectorAll("h4")) : [];
      const display = summary ? Array.from(summary.querySelectorAll(".inline-math.is-display")) : [];
      return {
        headings: headings.map((node) => node.textContent.replace(/\\s+/g, " ").trim()),
        text: summary ? summary.textContent.replace(/\\s+/g, " ").trim() : "",
        katex: summary ? summary.querySelectorAll(".katex").length : 0,
        display: display.length,
        displayOverflow: display.map((node) => node.scrollWidth - node.clientWidth),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("analysis missing");
    if (state.headings.length !== expectedHeadings) problems.push("headings " + state.headings.length);
    headingIncludes.forEach(function (text, index) {
      if (!state.headings[index] || state.headings[index].indexOf(text) === -1) {
        problems.push("heading " + (index + 1) + " " + state.headings[index]);
      }
    });
    expectedTexts.forEach(function (text) {
      if (state.text.indexOf(text) === -1) problems.push("text missing: " + text);
    });
    if (state.katex < minKatex) problems.push("katex " + state.katex);
    if (state.display < minDisplay) problems.push("display " + state.display);
    if (state.displayOverflow.some((value) => value > 2)) problems.push("display overflow " + state.displayOverflow.join(","));
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " " + label + " " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
    await evaluate(send, `document.querySelector(".past-exam-card [data-practice-retry]") ? document.querySelector(".past-exam-card [data-practice-retry]").click() : null`);
  }
  return failures;
}

async function checkFuturesPastExam(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await evaluate(send, `localStorage.removeItem("analyst-past-exam-progress-v1")`);
    const questionId = "futures-105Q1-futures-law-01";
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=" + questionId) });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".past-exam-card")) && document.querySelectorAll("[data-practice-option]").length === 4`, 15000);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(250);
    const initial = await evaluate(send, `(() => ({
      examActive: (() => { const b = document.querySelector('[data-practice-exam="futures"]'); return Boolean(b && b.classList.contains("is-active")); })(),
      yearActive: (() => { const b = document.querySelector('[data-practice-year="105"]'); return Boolean(b && b.classList.contains("is-active")); })(),
      subjectActive: (() => { const b = document.querySelector('[data-practice-subject="futures-law"]'); return Boolean(b && b.classList.contains("is-active")); })(),
      stem: document.querySelector(".past-exam-stem") ? document.querySelector(".past-exam-stem").textContent.trim() : "",
      loadExplanations: Boolean(document.querySelector("[data-practice-load-explanations]")),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      katexErrors: document.querySelectorAll(".katex-error").length
    }))()`);
    const problems = [];
    if (!ready) problems.push("card not ready");
    if (!initial.examActive) problems.push("futures exam filter not active");
    if (!initial.yearActive) problems.push("105 year filter not active");
    if (!initial.subjectActive) problems.push("futures law subject not active");
    if (!initial.stem || initial.stem.indexOf("期貨交易法") === -1) problems.push("futures stem missing");
    if (initial.overflow > 1) problems.push("overflow " + initial.overflow);
    if (initial.katexErrors) problems.push("katex errors " + initial.katexErrors);

    if (await evaluate(send, `Boolean(document.querySelector("[data-practice-submit]"))`)) {
      await evaluate(send, `document.querySelector("[data-practice-option='C']").click()`);
      await evaluate(send, `document.querySelector("[data-practice-submit]").click()`);
    } else if (await evaluate(send, `Boolean(document.querySelector("[data-practice-load-explanations]"))`)) {
      await evaluate(send, `document.querySelector("[data-practice-load-explanations]").click()`);
    }
    const explanationsReady = await waitFor(send, `Boolean((window.PAST_EXAM_EXPLANATIONS || {})[${JSON.stringify(questionId)}])`, 25000);
    if (!explanationsReady) problems.push("futures explanations not loaded");
    const analysisReady = await waitFor(send, `Boolean(document.querySelector(".past-exam-analysis-head")) && document.querySelectorAll(".past-exam-analysis-list li").length === 4`, 10000);
    const analysis = await evaluate(send, `(() => ({
      head: document.querySelector(".past-exam-analysis-head") ? document.querySelector(".past-exam-analysis-head").textContent.replace(/\\s+/g, " ").trim() : "",
      notice: Boolean(document.querySelector(".past-exam-analysis-notice")),
      options: Array.from(document.querySelectorAll(".past-exam-analysis-list li p")).map((node) => node.textContent.trim()),
      feedback: document.querySelector(".past-exam-feedback") ? document.querySelector(".past-exam-feedback").textContent.replace(/\\s+/g, " ").trim() : "",
      katexErrors: document.querySelectorAll(".katex-error").length
    }))()`);
    if (!analysisReady) problems.push("analysis missing");
    if (analysis.head.indexOf("本站參考解析") === -1) problems.push("analysis head " + analysis.head);
    if (analysis.notice) problems.push("futures analysis notice visible");
    if (analysis.options.length !== 4 || analysis.options.some((text) => text.length < 12)) problems.push("futures option analyses incomplete");
    if (analysis.feedback.indexOf("答對了") === -1) problems.push("feedback " + analysis.feedback);
    if (analysis.katexErrors) problems.push("analysis katex errors " + analysis.katexErrors);

    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=futures-113Q2-futures-derivatives-01") });
    const threeReady = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("[data-practice-option]").length === 3`, 15000);
    if (!threeReady) problems.push("three-option futures question not rendered");

    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " futures past exam " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkFuturesChapterScope(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/futures-law-03") });
    const chapterReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#chapter-exam-sources .chapter-exam-total"))`, 20000);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    const chapter = await evaluate(send, `(() => ({
      totals: Array.from(document.querySelectorAll("#chapter-exam-sources .chapter-exam-total")).map((node) => ({ href: node.getAttribute("href"), text: node.textContent.trim() })),
      note: document.querySelector("#chapter-exam-sources .chapter-exam-note") ? document.querySelector("#chapter-exam-sources .chapter-exam-note").textContent.trim() : "",
      related: document.querySelectorAll("#section-1 [data-law-open], #section-1 .law-article-questions, #section-1 .stat-exam-links").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    }))()`);
    const problems = [];
    if (!chapterReady) problems.push("futures chapter totals missing");
    if (!chapter.totals[0] || chapter.totals[0].href !== "#/past-exams?chapter=futures-law-03") problems.push("futures chapter href " + JSON.stringify(chapter.totals[0] && chapter.totals[0].href));
    if (!chapter.totals[0] || chapter.totals[0].text.indexOf("168") === -1) problems.push("futures chapter count " + JSON.stringify(chapter.totals[0] && chapter.totals[0].text));
    if (!chapter.totals[1] || chapter.totals[1].href !== "#/past-exams/written?chapter=futures-law-03") problems.push("futures chapter written href " + JSON.stringify(chapter.totals[1] && chapter.totals[1].href));
    if (!chapter.totals[1] || chapter.totals[1].text.indexOf("2") === -1) problems.push("futures chapter written count " + JSON.stringify(chapter.totals[1] && chapter.totals[1].text));
    if (chapter.note.indexOf("105–115") === -1) problems.push("futures chapter year range " + chapter.note);
    if (!chapter.related) problems.push("futures chapter related questions missing");
    if (chapter.overflow > 1) problems.push("chapter overflow " + chapter.overflow);

    if (chapter.totals[0]) {
      await evaluate(send, `document.querySelector("#chapter-exam-sources .chapter-exam-total").click()`);
      const scopeReady = await waitFor(send, `location.hash === "#/past-exams?chapter=futures-law-03" && Boolean(document.querySelector("#past-exam-chapter-scope")) && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 168`, 25000);
      const scope = await evaluate(send, `(() => ({
        text: document.querySelector("#past-exam-chapter-scope") ? document.querySelector("#past-exam-chapter-scope").textContent.replace(/\\s+/g, " ").trim() : "",
        count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length
      }))()`);
      if (!scopeReady) problems.push("futures chapter scope not ready");
      if (scope.text.indexOf("168 題選擇題") === -1 || scope.text.indexOf("105–115 年") === -1) problems.push("futures chapter scope text " + scope.text);
      if (scope.count !== 168) problems.push("futures chapter scope count " + scope.count);
    }

    await send("Page.navigate", { url: urlFor(args.base, "/#/subject/futures-risk") });
    const subjectReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#subject-exam-sources .chapter-exam-total"))`, 20000);
    const subject = await evaluate(send, `(() => ({
      total: document.querySelector("#subject-exam-sources .chapter-exam-total"),
      href: document.querySelector("#subject-exam-sources .chapter-exam-total") ? document.querySelector("#subject-exam-sources .chapter-exam-total").getAttribute("href") : "",
      written: document.querySelectorAll("#subject-exam-sources .chapter-exam-total")[1] ? document.querySelectorAll("#subject-exam-sources .chapter-exam-total")[1].textContent.trim() : "",
      writtenHref: document.querySelectorAll("#subject-exam-sources .chapter-exam-total")[1] ? document.querySelectorAll("#subject-exam-sources .chapter-exam-total")[1].getAttribute("href") : "",
      text: document.querySelector("#subject-exam-sources") ? document.querySelector("#subject-exam-sources").textContent.replace(/\\s+/g, " ").trim() : "",
      overflow: document.documentElement.scrollWidth - window.innerWidth
    }))()`);
    if (!subjectReady) problems.push("futures subject exam block missing");
    if (subject.href !== "#/past-exams?year=all&exam=futures&subject=futures-risk") problems.push("futures subject href " + subject.href);
    if (subject.text.indexOf("1190") === -1 || subject.text.indexOf("第11章 權益商品風險計算") === -1) problems.push("futures subject exam text incomplete");
    if (subject.written.indexOf("102") === -1) problems.push("futures subject written count " + JSON.stringify(subject.written));
    if (subject.writtenHref !== "#/past-exams/written?subject=futures-risk") problems.push("futures subject written href " + subject.writtenHref);
    if (subject.overflow > 1) problems.push("subject overflow " + subject.overflow);

    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " futures chapter scope " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkFuturesReview(send, events, args) {
  let failures = 0;
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  events.length = 0;
  const questionId = "futures-105Q1-futures-law-01";
  const key = "exam::" + questionId;
  await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=" + questionId) });
  const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-review-toggle="${key}"]'))`, 20000);
  const pressed = await evaluate(send, `(() => {
    const button = document.querySelector('[data-review-toggle="${key}"]');
    return button ? button.getAttribute("aria-pressed") : null;
  })()`);
  if (pressed === "false") {
    await evaluate(send, `document.querySelector('[data-review-toggle="${key}"]').click()`);
    await waitFor(send, `document.querySelector('[data-review-toggle="${key}"]') && document.querySelector('[data-review-toggle="${key}"]').getAttribute("aria-pressed") === "true"`, 5000);
  }
  await send("Page.navigate", { url: urlFor(args.base, "/#/review?question=" + encodeURIComponent(key)) });
  const reviewReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#review-detail")) && Boolean(document.querySelector('[data-review-subject="futures-law"]'))`, 20000);
  if (await evaluate(send, `Boolean(document.querySelector("[data-review-submit]"))`)) {
    await evaluate(send, `document.querySelector("[data-review-option='C']").click()`);
    if (await evaluate(send, `Boolean(document.querySelector("[data-review-submit]"))`)) {
      await evaluate(send, `document.querySelector("[data-review-submit]").click()`);
    }
    await waitFor(send, `Boolean(document.querySelector("#review-detail .past-exam-analysis-head"))`, 5000);
  }
  await sleep(300);
  const state = await evaluate(send, `(() => {
    const detail = document.querySelector("#review-detail");
    const tab = document.querySelector('[data-review-subject="futures-law"]');
    return {
      tab: Boolean(tab),
      tabCount: tab ? tab.querySelector(".review-subject-tab-count") ? tab.querySelector(".review-subject-tab-count").textContent.trim() : "" : "",
      text: detail ? detail.textContent.replace(/\\s+/g, " ").trim() : "",
      options: detail ? detail.querySelectorAll("[data-review-option]").length : 0,
      analysis: detail ? detail.querySelectorAll(".review-analysis > ul > li").length : 0,
      hint: detail ? detail.textContent.indexOf("完整選項解析請回原題庫頁面查看") !== -1 : false,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      katexErrors: document.querySelectorAll(".katex-error").length
    };
  })()`);
  const problems = [];
  if (!ready) problems.push("futures question not ready");
  if (!reviewReady) problems.push("futures review tab missing");
  if (!state.tab) problems.push("futures law tab missing");
  if (state.options !== 4) problems.push("review options " + state.options);
  if (state.text.indexOf("國內、外期貨交易契約") === -1) problems.push("review stem missing");
  if (state.analysis !== 4) problems.push("review option analyses " + state.analysis);
  if (state.hint) problems.push("explanations hint shown");
  if (state.overflow > 1) problems.push("overflow " + state.overflow);
  if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
  await evaluate(send, `document.querySelector('[data-review-subject="futures-law"]').click()`);
  const switched = await waitFor(send, `document.querySelector('[data-review-subject="futures-law"]').classList.contains("is-active") && document.querySelectorAll(".review-subject-tab.is-active").length === 1`, 5000);
  if (!switched) problems.push("futures law tab did not activate");
  if (problems.length) failures += 1;
  console.log((problems.length ? "FAIL" : "ok  ") + " futures review" +
    (problems.length ? " — " + problems.join("; ") : ""));
  return failures;
}

async function checkReviewAnalysis(send, events, args) {
  let failures = 0;
  const questionId = "109Q4-investment-20";
  const reviewKey = "exam::" + questionId;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=" + questionId) });
    const cardReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".past-exam-card"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    if (!cardReady) {
      failures += 1;
      console.log("FAIL review analysis " + viewport.width + "px " + viewport.theme + " — card missing");
      continue;
    }
    const explanationsReady = await waitFor(send, `Boolean((window.PAST_EXAM_EXPLANATIONS || {})[${JSON.stringify(questionId)}])`, 3000);
    if (!explanationsReady) {
      await evaluate(send, `document.querySelector(".past-exam-card [data-practice-load-explanations]") ? document.querySelector(".past-exam-card [data-practice-load-explanations]").click() : null`);
      await waitFor(send, `Boolean((window.PAST_EXAM_EXPLANATIONS || {})[${JSON.stringify(questionId)}])`, 15000);
    }
    if (await evaluate(send, `Boolean(document.querySelector(".past-exam-card [data-practice-submit]"))`)) {
      await evaluate(send, `document.querySelector(".past-exam-card [data-practice-option='B']").click()`);
      await evaluate(send, `document.querySelector(".past-exam-card [data-practice-submit]").click()`);
    }
    await waitFor(send, `Boolean(document.querySelector(".past-exam-analysis-summary h4"))`, 5000);
    let addedHere = false;
    const toggleState = await evaluate(send, `(() => {
      const button = document.querySelector('[data-review-toggle="${reviewKey}"]');
      return button ? button.getAttribute("aria-pressed") : null;
    })()`);
    if (toggleState === null) {
      failures += 1;
      console.log("FAIL review analysis " + viewport.width + "px " + viewport.theme + " — review toggle missing");
      continue;
    }
    if (toggleState === "false") {
      await evaluate(send, `document.querySelector('[data-review-toggle="${reviewKey}"]').click()`);
      addedHere = await waitFor(send, `document.querySelector('[data-review-toggle="${reviewKey}"]') && document.querySelector('[data-review-toggle="${reviewKey}"]').getAttribute("aria-pressed") === "true"`, 5000);
    }
    await send("Page.navigate", { url: urlFor(args.base, "/#/review?question=" + encodeURIComponent(reviewKey)) });
    await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#review-detail"))`, 20000);
    if (await evaluate(send, `Boolean(document.querySelector("#review-detail [data-review-submit]"))`)) {
      await evaluate(send, `document.querySelector("#review-detail [data-review-submit]").click()`);
    }
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".review-practice-card .review-analysis-body h4"))`, 20000);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(500);
    const state = await evaluate(send, `(() => {
      const body = document.querySelector(".review-practice-card .review-analysis-body");
      const display = body ? Array.from(body.querySelectorAll(".inline-math.is-display")) : [];
      return {
        headings: body ? Array.from(body.querySelectorAll("h4")).map((node) => node.textContent.replace(/\\s+/g, " ").trim()) : [],
        text: body ? body.textContent.replace(/\\s+/g, " ").trim() : "",
        katex: body ? body.querySelectorAll(".katex").length : 0,
        display: display.length,
        displayOverflow: display.map((node) => node.scrollWidth - node.clientWidth),
        oldSummary: Boolean(body && body.textContent.indexOf("設存款比例x，5%分位數") !== -1),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("review analysis missing");
    if (state.headings.length !== 2) problems.push("headings " + state.headings.length);
    if (!state.headings[0] || state.headings[0].indexOf("通則") === -1) problems.push("heading 1 " + state.headings[0]);
    if (!state.headings[1] || state.headings[1].indexOf("捷徑") === -1) problems.push("heading 2 " + state.headings[1]);
    if (state.text.indexOf("是線性的") === -1) problems.push("linearity text missing");
    if (state.text.indexOf("加權平均") === -1) problems.push("weighted average text missing");
    if (state.oldSummary) problems.push("old summary still visible");
    if (state.katex < 12) problems.push("katex " + state.katex);
    if (state.display < 5) problems.push("display " + state.display);
    if (state.displayOverflow.some((value) => value > 2)) problems.push("display overflow " + state.displayOverflow.join(","));
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " review analysis " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
    if (addedHere) {
      await evaluate(send, `document.querySelector('[data-review-remove="${reviewKey}"]') ? document.querySelector('[data-review-remove="${reviewKey}"]').click() : null`);
      await sleep(300);
    }
  }
  return failures;
}

async function checkPracticeFilterPersistence(send, events, args) {
  let failures = 0;
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?year=115") });
  const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-practice-year="115"]'))`);
  const problems = [];
  if (!ready) problems.push("page not ready");

  await evaluate(send, `(() => {
    localStorage.removeItem("analyst-past-exam-filter-v1");
    document.querySelector('[data-practice-subject="all"]').click();
  })()`);
  await evaluate(send, `document.querySelector('[data-practice-year="113"]').click()`);
  const yearReady = await waitFor(send, `document.querySelector('[data-practice-year="113"]') && document.querySelector('[data-practice-year="113"]').classList.contains("is-active") && !document.querySelector("#past-exam-filter-rows").classList.contains("is-loading")`, 10000);
  await evaluate(send, `document.querySelector('[data-practice-subject="accounting"]').click()`);
  const subjectReady = await waitFor(send, `document.querySelector('[data-practice-subject="accounting"]') && document.querySelector('[data-practice-subject="accounting"]').classList.contains("is-active") && document.querySelector("#past-exam-filter-summary").textContent.includes("會計")`, 5000);
  await evaluate(send, `document.querySelector('[data-practice-session="2"]').click()`);
  const sessionReady = await waitFor(send, `document.querySelector('[data-practice-session="2"]') && document.querySelector('[data-practice-session="2"]').classList.contains("is-active") && document.querySelector("#past-exam-filter-summary").textContent.includes("第 2 次")`, 5000);
  const saved = await evaluate(send, `(() => {
    try { return JSON.parse(localStorage.getItem("analyst-past-exam-filter-v1") || "null"); } catch (error) { return null; }
  })()`);
  if (!yearReady) problems.push("year 113 not applied");
  if (!subjectReady) problems.push("accounting not applied");
  if (!sessionReady) problems.push("session 2 not applied");
  if (!saved || Number(saved.year) !== 113) problems.push("stored year " + JSON.stringify(saved && saved.year));
  if (!saved || saved.subject !== "accounting") problems.push("stored subject " + JSON.stringify(saved && saved.subject));
  if (!saved || Number(saved.session) !== 2) problems.push("stored session " + JSON.stringify(saved && saved.session));

  await evaluate(send, `location.hash = "#/"`);
  const homeReady = await waitFor(send, `Boolean(document.querySelector(".hero"))`, 5000);
  await evaluate(send, `location.hash = "#/past-exams"`);
  const restored = await waitFor(send, `document.querySelector('[data-practice-year="113"]') && document.querySelector('[data-practice-year="113"]').classList.contains("is-active") && document.querySelector('[data-practice-subject="accounting"]') && document.querySelector('[data-practice-subject="accounting"]').classList.contains("is-active") && document.querySelector('[data-practice-session="2"]') && document.querySelector('[data-practice-session="2"]').classList.contains("is-active") && document.querySelector("#past-exam-filter-summary").textContent.includes("113 年") && document.querySelector("#past-exam-filter-summary").textContent.includes("會計") && document.querySelector("#past-exam-filter-summary").textContent.includes("第 2 次")`, 10000);
  if (!homeReady) problems.push("home route did not open");
  if (!restored) problems.push("filters not restored after navigation");

  await send("Page.reload", { ignoreCache: true });
  const reloaded = await waitFor(send, `document.readyState === "complete" && document.querySelector('[data-practice-year="113"]') && document.querySelector('[data-practice-year="113"]').classList.contains("is-active") && document.querySelector('[data-practice-subject="accounting"]') && document.querySelector('[data-practice-subject="accounting"]').classList.contains("is-active") && document.querySelector('[data-practice-session="2"]') && document.querySelector('[data-practice-session="2"]').classList.contains("is-active") && document.querySelector("#past-exam-filter-summary").textContent.includes("113 年") && document.querySelector("#past-exam-filter-summary").textContent.includes("會計") && document.querySelector("#past-exam-filter-summary").textContent.includes("第 2 次")`, 15000);
  if (!reloaded) problems.push("filters not restored after reload");

  await evaluate(send, `document.querySelector('[data-practice-year="114"]').click()`);
  const changed = await waitFor(send, `document.querySelector('[data-practice-year="114"]') && document.querySelector('[data-practice-year="114"]').classList.contains("is-active") && !document.querySelector("#past-exam-filter-rows").classList.contains("is-loading")`, 10000);
  await evaluate(send, `location.hash = "#/"`);
  await waitFor(send, `Boolean(document.querySelector(".hero"))`, 5000);
  await evaluate(send, `location.hash = "#/past-exams"`);
  const changedRestored = await waitFor(send, `document.querySelector('[data-practice-year="114"]') && document.querySelector('[data-practice-year="114"]').classList.contains("is-active") && document.querySelector('[data-practice-subject="accounting"]') && document.querySelector('[data-practice-subject="accounting"]').classList.contains("is-active") && document.querySelector('[data-practice-session="2"]') && document.querySelector('[data-practice-session="2"]').classList.contains("is-active") && document.querySelector("#past-exam-filter-summary").textContent.includes("第 2 次")`, 10000);
  if (!changed) problems.push("year 114 not applied");
  if (!changedRestored) problems.push("changed filters not restored");

  await evaluate(send, `localStorage.setItem("analyst-past-exam-filter-v1", JSON.stringify({ year: 999, subject: "bogus" }))`);
  await send("Page.reload", { ignoreCache: true });
  const fallback = await waitFor(send, `document.readyState === "complete" && document.querySelector('[data-practice-year="115"]') && document.querySelector('[data-practice-year="115"]').classList.contains("is-active") && document.querySelector('[data-practice-subject="all"]') && document.querySelector('[data-practice-subject="all"]').classList.contains("is-active") && document.querySelector("#past-exam-filter-summary").textContent.includes("115 年") && document.querySelector("#past-exam-filter-summary").textContent.includes("全部科目")`, 15000);
  if (!fallback) problems.push("invalid stored filters did not fall back to latest year");

  await evaluate(send, `document.querySelector('[data-practice-exam="futures"]').click()`);
  const futuresSubjectsReady = await waitFor(send, `document.querySelector('[data-practice-exam="futures"]') && document.querySelector('[data-practice-exam="futures"]').classList.contains("is-active") && Array.from(document.querySelectorAll("[data-practice-subject]")).map((button) => button.dataset.practiceSubject).join(",") === "all,futures-law,futures-risk,futures-derivatives"`, 5000);
  if (!futuresSubjectsReady) problems.push("futures subject buttons " + await evaluate(send, `Array.from(document.querySelectorAll("[data-practice-subject]")).map((button) => button.dataset.practiceSubject).join(",")`));
  await evaluate(send, `document.querySelector('[data-practice-exam="all"]').click()`);
  const allSubjectsReady = await waitFor(send, `document.querySelector('[data-practice-exam="all"]').classList.contains("is-active") && Array.from(document.querySelectorAll("[data-practice-subject]")).map((button) => button.dataset.practiceSubject).join(",") === "all,law,investment,accounting,macro,futures-law,futures-risk,futures-derivatives"`, 5000);
  if (!allSubjectsReady) problems.push("all subject buttons " + await evaluate(send, `Array.from(document.querySelectorAll("[data-practice-subject]")).map((button) => button.dataset.practiceSubject).join(",")`));

  await evaluate(send, `localStorage.removeItem("analyst-past-exam-filter-v1")`);
  if (problems.length) failures += 1;
  console.log((problems.length ? "FAIL" : "ok  ") + " practice filter persistence" +
    (problems.length ? " — " + problems.join("; ") : ""));
  return failures;
}

async function checkChapterExamScope(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/investment-17") });
    const chapterReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#chapter-exam-sources .chapter-exam-total"))`);
    await evaluate(send, `(() => {
      localStorage.setItem("analyst-past-exam-filter-v1", JSON.stringify({ year: 113, subject: "accounting" }));
      document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)});
    })()`);
    const links = await evaluate(send, `Array.from(document.querySelectorAll("#chapter-exam-sources .chapter-exam-total")).map((node) => ({ href: node.getAttribute("href"), text: node.textContent.trim() }))`);
    const problems = [];
    if (!chapterReady) problems.push("chapter totals missing");
    if (links.length !== 2) problems.push("chapter total links " + links.length);
    if (!links[0] || links[0].href !== "#/past-exams?chapter=investment-17") problems.push("choice link " + JSON.stringify(links[0] && links[0].href));
    if (!links[1] || links[1].href !== "#/past-exams/written?chapter=investment-17") problems.push("written link " + JSON.stringify(links[1] && links[1].href));
    if (!links[0] || links[0].text.indexOf("31") === -1 || links[0].text.indexOf("選擇題") === -1) problems.push("choice label " + JSON.stringify(links[0] && links[0].text));
    if (!links[1] || links[1].text.indexOf("5") === -1 || links[1].text.indexOf("申論題") === -1) problems.push("written label " + JSON.stringify(links[1] && links[1].text));

    if (links.length === 2) {
      await evaluate(send, `document.querySelectorAll("#chapter-exam-sources .chapter-exam-total")[0].click()`);
      const choiceReady = await waitFor(send, `Boolean(document.querySelector("#past-exam-chapter-scope")) && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
      const choice = await evaluate(send, `(() => {
        const scope = document.querySelector("#past-exam-chapter-scope");
        return {
          hash: location.hash,
          scopeText: scope ? scope.textContent.replace(/\\s+/g, " ").trim() : "",
          summary: document.querySelector("#past-exam-filter-summary") ? document.querySelector("#past-exam-filter-summary").textContent : "",
          count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
          badges: Array.from(new Set(Array.from(document.querySelectorAll("#past-exam-search-results .past-exam-search-badge")).map((node) => node.textContent.trim()))),
          yearChips: document.querySelectorAll("[data-practice-year]").length,
          subjectChips: document.querySelectorAll("[data-practice-subject]").length,
          overview: Boolean(document.querySelector(".past-exam-overview")),
          saved: (() => { try { return localStorage.getItem("analyst-past-exam-filter-v1"); } catch (error) { return ""; } })(),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          katexErrors: document.querySelectorAll(".katex-error").length
        };
      })()`);
      if (!choiceReady) problems.push("choice scope not ready");
      if (choice.hash !== "#/past-exams?chapter=investment-17") problems.push("choice hash " + choice.hash);
      if (choice.scopeText.indexOf("本章考古題") === -1 || choice.scopeText.indexOf("31 題選擇題") === -1) problems.push("choice scope text " + choice.scopeText);
      if (choice.summary.indexOf("全部年度") === -1 || choice.summary.indexOf("投資學") === -1) problems.push("choice summary " + choice.summary);
      if (choice.count !== 31) problems.push("choice count " + choice.count);
      if (choice.badges.length !== 0) problems.push("choice badges " + choice.badges.join(","));
      if (choice.yearChips || choice.subjectChips) problems.push("choice filters still visible");
      if (choice.overview) problems.push("year overview still visible");
      if (choice.saved !== JSON.stringify({ year: 113, subject: "accounting" })) problems.push("saved filters overwritten " + choice.saved);
      if (choice.overflow > 1) problems.push("choice overflow " + choice.overflow);
      if (choice.katexErrors) problems.push("choice katex errors " + choice.katexErrors);

      await evaluate(send, `document.querySelector("#past-exam-search-results [data-past-open]").click()`);
      await sleep(200);
      const optionCount = await evaluate(send, `document.querySelectorAll("#past-exam-panel [data-practice-option]").length`);
      if (optionCount !== 4) problems.push("choice option count " + optionCount);

      await evaluate(send, `document.querySelector("[data-chapter-scope-other]").click()`);
      const writtenReady = await waitFor(send, `Boolean(document.querySelector("#written-chapter-scope")) && document.querySelectorAll("#written-search-results [data-written-open]").length === 5`);
      const written = await evaluate(send, `(() => {
        const scope = document.querySelector("#written-chapter-scope");
        return {
          hash: location.hash,
          scopeText: scope ? scope.textContent.replace(/\\s+/g, " ").trim() : "",
          summary: document.querySelector("#written-filter-summary") ? document.querySelector("#written-filter-summary").textContent : "",
          count: document.querySelectorAll("#written-search-results [data-written-open]").length,
          card: Boolean(document.querySelector("#written-search-detail .written-card")),
          yearChips: document.querySelectorAll("[data-written-year]").length,
          subjectChips: document.querySelectorAll("[data-written-subject]").length,
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          katexErrors: document.querySelectorAll(".katex-error").length
        };
      })()`);
      if (!writtenReady) problems.push("written scope not ready");
      if (written.hash !== "#/past-exams/written?chapter=investment-17") problems.push("written hash " + written.hash);
      if (written.scopeText.indexOf("本章考古題") === -1 || written.scopeText.indexOf("5 題申論／計算題") === -1) problems.push("written scope text " + written.scopeText);
      if (written.summary.indexOf("5 題") === -1 || written.summary.indexOf("投資學") === -1) problems.push("written summary " + written.summary);
      if (written.count !== 5) problems.push("written count " + written.count);
      if (!written.card) problems.push("written card missing");
      if (written.yearChips || written.subjectChips) problems.push("written filters still visible");
      if (written.overflow > 1) problems.push("written overflow " + written.overflow);
      if (written.katexErrors) problems.push("written katex errors " + written.katexErrors);

      await evaluate(send, `document.querySelector("[data-chapter-scope-other]").click()`);
      const backReady = await waitFor(send, `location.hash === "#/past-exams?chapter=investment-17" && Boolean(document.querySelector("#past-exam-chapter-scope")) && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
      const back = await evaluate(send, `({
        hash: location.hash,
        count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
        scope: Boolean(document.querySelector("#past-exam-chapter-scope"))
      })`);
      if (!backReady) problems.push("choice scope not restored");
      if (back.hash !== "#/past-exams?chapter=investment-17") problems.push("choice scope hash " + back.hash);
      if (back.count !== 31) problems.push("choice scope count " + back.count);
      if (!back.scope) problems.push("choice scope missing after switch");

      await evaluate(send, `document.querySelector("[data-chapter-scope-all]").click()`);
      const choiceAllReady = await waitFor(send, `location.hash === "#/past-exams?year=all&subject=all" && Boolean(document.querySelector("[data-practice-year]")) && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 7399`, 20000);
      const choiceAll = await evaluate(send, `({
        hash: location.hash,
        scope: Boolean(document.querySelector("#past-exam-chapter-scope")),
        count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
        summary: document.querySelector("#past-exam-filter-summary") ? document.querySelector("#past-exam-filter-summary").textContent : "",
        yearChips: document.querySelectorAll("[data-practice-year]").length,
        subjectChips: document.querySelectorAll("[data-practice-subject]").length,
        saved: (() => { try { return localStorage.getItem("analyst-past-exam-filter-v1"); } catch (error) { return ""; } })()
      })`);
      if (!choiceAllReady) problems.push("choice clear not ready");
      if (choiceAll.hash !== "#/past-exams?year=all&subject=all") problems.push("choice clear hash " + choiceAll.hash);
      if (choiceAll.scope) problems.push("choice scope visible after clear");
      if (choiceAll.count !== 7399) problems.push("choice all count " + choiceAll.count);
      if (choiceAll.summary.indexOf("全部年度") === -1 || choiceAll.summary.indexOf("全部科目") === -1) problems.push("choice all summary " + choiceAll.summary);
      if (choiceAll.yearChips < 11 || choiceAll.subjectChips < 7) problems.push("choice filters missing after clear");
      if (choiceAll.saved !== JSON.stringify({ year: 113, subject: "accounting" })) problems.push("saved filters changed after choice clear " + choiceAll.saved);

      await evaluate(send, `location.hash = "#/chapter/investment-17"`);
      await waitFor(send, `Boolean(document.querySelector("#chapter-exam-sources .chapter-exam-total"))`);
      await evaluate(send, `document.querySelectorAll("#chapter-exam-sources .chapter-exam-total")[1].click()`);
      const writtenLinkReady = await waitFor(send, `location.hash === "#/past-exams/written?chapter=investment-17" && Boolean(document.querySelector("#written-chapter-scope")) && document.querySelectorAll("#written-search-results [data-written-open]").length === 5`);
      const writtenLink = await evaluate(send, `({
        hash: location.hash,
        count: document.querySelectorAll("#written-search-results [data-written-open]").length
      })`);
      if (!writtenLinkReady) problems.push("written total link not ready");
      if (writtenLink.hash !== "#/past-exams/written?chapter=investment-17") problems.push("written total hash " + writtenLink.hash);
      if (writtenLink.count !== 5) problems.push("written total count " + writtenLink.count);

      await evaluate(send, `document.querySelector("[data-chapter-scope-all]").click()`);
      const allReady = await waitFor(send, `!document.querySelector("#written-chapter-scope") && Boolean(document.querySelector("[data-written-subject]"))`);
      const allCount = await evaluate(send, `({
        hash: location.hash,
        scope: Boolean(document.querySelector("#written-chapter-scope")),
        subjectChips: document.querySelectorAll("[data-written-subject]").length,
        count: document.querySelectorAll("#written-search-results [data-written-open]").length,
        saved: (() => { try { return localStorage.getItem("analyst-past-exam-filter-v1"); } catch (error) { return ""; } })()
      })`);
      if (!allReady) problems.push("clear scope not ready");
      if (allCount.hash !== "#/past-exams/written") problems.push("clear hash " + allCount.hash);
      if (allCount.scope) problems.push("scope still visible after clear");
      if (allCount.subjectChips < 7) problems.push("written subject filters missing");
      if (allCount.count !== 666) problems.push("written all count " + allCount.count);
      if (allCount.saved !== JSON.stringify({ year: 113, subject: "accounting" })) problems.push("saved filters changed after clear " + allCount.saved);
    }

    await evaluate(send, `localStorage.removeItem("analyst-past-exam-filter-v1")`);
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " chapter exam scope " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkPracticeSidebar(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 1280, height: 1000, mobile: false, theme: "dark" },
    { width: 390, height: 900, mobile: true, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams") });
    const ready = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#past-exam-search-results [data-past-open]").length > 0 && Boolean(document.querySelector("#past-exam-panel .past-exam-actions"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(300);
    const initial = await evaluate(send, `(() => {
      const layout = document.querySelector("#past-exam-search-layout");
      const sidebar = document.querySelector("#past-exam-search-results-panel");
      const panel = document.querySelector("#past-exam-panel");
      const results = document.querySelectorAll("#past-exam-search-results [data-past-open]");
      const active = document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-active");
      const sidebarRect = sidebar ? sidebar.getBoundingClientRect() : null;
      const panelRect = panel ? panel.getBoundingClientRect() : null;
      return {
        layoutVisible: Boolean(layout && !layout.hidden && getComputedStyle(layout).display !== "none"),
        sidebarInside: Boolean(sidebar && sidebar.contains(document.querySelector("#past-exam-search-results"))),
        status: document.querySelector("#past-exam-search-status") ? document.querySelector("#past-exam-search-status").textContent.trim() : "",
        resultCount: results.length,
        activeCount: active.length,
        activeId: active[0] ? active[0].dataset.pastOpen : "",
        panelQuestion: Boolean(panel && panel.querySelector(".past-exam-stem")),
        panelStem: panel && panel.querySelector(".past-exam-stem") ? panel.querySelector(".past-exam-stem").textContent : "",
        smallCount: document.querySelectorAll("#past-exam-search-results small").length,
        cardHeight: Math.max(...Array.from(results).slice(0, 20).map((button) => button.getBoundingClientRect().height)),
        sessionControls: document.querySelectorAll("[data-practice-session]").length,
        sessionButtons: Array.from(document.querySelectorAll("[data-practice-session]")).map((button) => button.dataset.practiceSession).join(","),
        filterLabels: Array.from(document.querySelectorAll("#past-exam-filter-rows .past-exam-filter-label")).map((label) => label.textContent.trim()).join("|"),
        exactSearch: document.querySelectorAll("[data-practice-search]").length,
        sidebarLeft: sidebarRect ? sidebarRect.left : -1,
        panelLeft: panelRect ? panelRect.left : -1,
        sidebarTop: sidebarRect ? sidebarRect.top : -1,
        panelTop: panelRect ? panelRect.top : -1,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("page not ready");
    if (!initial.layoutVisible) problems.push("layout hidden");
    if (!initial.sidebarInside) problems.push("sidebar does not contain questions");
    if (!/^\d+\/\d+$/.test(initial.status)) problems.push("sidebar status " + initial.status);
    if (!initial.resultCount) problems.push("question list empty");
    if (initial.activeCount !== 1) problems.push("active question count " + initial.activeCount);
    if (!initial.panelQuestion) problems.push("practice panel missing");
    if (initial.resultCount < 200) problems.push("default range " + initial.resultCount);
    if (initial.smallCount) problems.push("sidebar metadata count " + initial.smallCount);
    if (viewport.width > 900 && initial.cardHeight > 58) problems.push("sidebar card height " + initial.cardHeight);
    if (!initial.sessionControls || initial.sessionButtons.indexOf("all") === -1 || initial.sessionButtons.indexOf("3") === -1) problems.push("session controls " + initial.sessionControls + " / " + initial.sessionButtons);
    if (initial.filterLabels !== "考試|年度|次別|科目") problems.push("filter labels " + initial.filterLabels);
    if (initial.exactSearch) problems.push("exact search controls " + initial.exactSearch);
    if (viewport.width > 900) {
      if (!(initial.sidebarLeft < initial.panelLeft)) problems.push("sidebar is not left of panel");
    } else if (!(initial.sidebarTop < initial.panelTop)) {
      problems.push("sidebar is not above panel");
    }
    if (initial.overflow > 1) problems.push("overflow " + initial.overflow);
    if (initial.katexErrors) problems.push("katex errors " + initial.katexErrors);

    if (viewport.width > 900) {
      const hover = await evaluate(send, `(() => {
        const buttons = Array.from(document.querySelectorAll("#past-exam-search-results [data-past-open]"));
        const index = buttons.findIndex((button) => !button.classList.contains("is-active"));
        if (index < 0) return null;
        const button = buttons[index];
        const rect = button.getBoundingClientRect();
        const style = getComputedStyle(button);
        return {
          index,
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          border: style.borderTopColor,
          outline: style.outlineStyle
        };
      })()`);
      if (!hover) {
        problems.push("hover target missing");
      } else {
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: hover.x, y: hover.y, button: "none" });
        await sleep(200);
        const hovered = await evaluate(send, `(() => {
          const button = document.querySelectorAll("#past-exam-search-results [data-past-open]")[${hover.index}];
          const style = getComputedStyle(button);
          return { border: style.borderTopColor, outline: style.outlineStyle, active: button.classList.contains("is-active") };
        })()`);
        if (hovered.border !== hover.border) problems.push("hover border " + hovered.border);
        if (hovered.outline !== "none") problems.push("hover outline " + hovered.outline);
        if (hovered.active) problems.push("hover marked active");
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1, button: "none" });
      }
    }

    const questionIds = await evaluate(send, `(() => {
      const buttons = document.querySelectorAll("#past-exam-search-results [data-past-open]");
      return {
        first: buttons[0] ? buttons[0].dataset.pastOpen : "",
        second: buttons[1] ? buttons[1].dataset.pastOpen : ""
      };
    })()`);
    const secondId = questionIds.second;
    if (!questionIds.first || !secondId) {
      problems.push("question ids missing");
    } else {
      const beforeStem = initial.panelStem;
      await evaluate(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]")[0].focus()`);
      await evaluate(send, `document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }))`);
      const movedDown = await waitFor(send, `document.querySelector("#past-exam-search-results .past-exam-search-result.is-active") && document.querySelector("#past-exam-search-results .past-exam-search-result.is-active").dataset.pastOpen === ${JSON.stringify(secondId)} && document.querySelector("#past-exam-panel .past-exam-stem") && document.querySelector("#past-exam-panel .past-exam-stem").textContent !== ${JSON.stringify(beforeStem)}`, 5000);
      await evaluate(send, `document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }))`);
      const movedUp = await waitFor(send, `document.querySelector("#past-exam-search-results .past-exam-search-result.is-active") && document.querySelector("#past-exam-search-results .past-exam-search-result.is-active").dataset.pastOpen === ${JSON.stringify(questionIds.first)} && document.querySelector("#past-exam-panel .past-exam-stem") && document.querySelector("#past-exam-panel .past-exam-stem").textContent === ${JSON.stringify(beforeStem)}`, 5000);
      if (!movedDown) problems.push("ArrowDown did not select next");
      if (!movedUp) problems.push("ArrowUp did not select previous");

      await evaluate(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]")[1].click()`);
      const selected = await waitFor(send, `document.querySelector("#past-exam-search-results .past-exam-search-result.is-active") && document.querySelector("#past-exam-search-results .past-exam-search-result.is-active").dataset.pastOpen === ${JSON.stringify(secondId)} && document.querySelector("#past-exam-panel .past-exam-stem") && document.querySelector("#past-exam-panel .past-exam-stem").textContent !== ${JSON.stringify(beforeStem)}`, 5000);
      if (!selected) problems.push("question did not open");
    }

    await evaluate(send, `(() => {
      const input = document.querySelector("#past-exam-search-input");
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, "存續期間");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
    await evaluate(send, `(() => {
      if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
      document.querySelector("#past-exam-search-input").dispatchEvent(new MouseEvent("mousedown", { bubbles: true, cancelable: true, button: 0 }));
    })()`);
    const selection = await evaluate(send, `(() => {
      const input = document.querySelector("#past-exam-search-input");
      return {
        focused: document.activeElement === input,
        start: input.selectionStart,
        end: input.selectionEnd,
        length: input.value.length
      };
    })()`);
    if (!selection.focused || selection.start !== 0 || selection.end !== selection.length) {
      problems.push("search click did not select all");
    }
    const searchReady = await waitFor(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]").length > 0`, 10000);
    const search = await evaluate(send, `({
      status: document.querySelector("#past-exam-search-status") ? document.querySelector("#past-exam-search-status").textContent.trim() : "",
      count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
      panelQuestion: Boolean(document.querySelector("#past-exam-panel .past-exam-stem")),
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      katexErrors: document.querySelectorAll(".katex-error").length
    })`);
    if (!searchReady) problems.push("search results missing");
    if (!/^\d+\/\d+$/.test(search.status)) problems.push("search status " + search.status);
    if (!search.count) problems.push("search count 0");
    if (!search.panelQuestion) problems.push("search practice panel missing");
    if (search.overflow > 1) problems.push("search overflow " + search.overflow);
    if (search.katexErrors) problems.push("search katex errors " + search.katexErrors);

    const searchFirstId = await evaluate(send, `(() => {
      const button = document.querySelector("#past-exam-search-results [data-past-open]");
      return button ? button.dataset.pastOpen : "";
    })()`);
    if (!searchFirstId) {
      problems.push("search result missing");
    } else {
      await evaluate(send, `document.querySelector("#past-exam-search-results [data-past-open]").click()`);
      const selected = await waitFor(send, `document.querySelector("#past-exam-search-results .past-exam-search-result.is-active") && document.querySelector("#past-exam-search-results .past-exam-search-result.is-active").dataset.pastOpen === ${JSON.stringify(searchFirstId)}`, 5000);
      if (!selected) problems.push("search result did not open");
    }

    await evaluate(send, `document.querySelector("[data-past-search-clear]").click()`);
    const restored = await waitFor(send, `document.querySelector("#past-exam-search-status") && /^\\d+\\/\\d+$/.test(document.querySelector("#past-exam-search-status").textContent.trim()) && document.querySelectorAll("#past-exam-search-results [data-past-open]").length > 0`, 5000);
    const afterClear = await evaluate(send, `({
      inputValue: document.querySelector("#past-exam-search-input").value,
      activeCount: document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-active").length,
      panelQuestion: Boolean(document.querySelector("#past-exam-panel .past-exam-stem")),
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    if (!restored) problems.push("search clear did not restore list");
    if (afterClear.inputValue) problems.push("search input not cleared");
    if (afterClear.activeCount !== 1) problems.push("clear active count " + afterClear.activeCount);
    if (!afterClear.panelQuestion) problems.push("clear practice panel missing");
    if (afterClear.overflow > 1) problems.push("clear overflow " + afterClear.overflow);

    await evaluate(send, `(() => {
      const collapse = document.querySelector("#past-exam-panel [data-practice-collapse]");
      if (collapse) collapse.click();
    })()`);
    await waitFor(send, `!document.querySelector("#past-exam-panel .past-exam-feedback")`, 5000);
    const practiceAnswersBefore = await evaluate(send, `(() => {
      const button = document.querySelector("[data-practice-answers-toggle]");
      const topics = document.querySelector("[data-practice-topics-toggle]");
      const panel = document.querySelector("#past-exam-panel");
      const resetButton = panel ? panel.querySelector("[data-practice-answers-reset]") : null;
      const editButton = panel ? panel.querySelector("[data-practice-edit-scope]") : null;
      const toolbarActions = panel ? panel.querySelector(".past-exam-toolbar-actions") : null;
      const bs = button ? getComputedStyle(button) : null;
      const rs = resetButton ? getComputedStyle(resetButton) : null;
      const es = editButton ? getComputedStyle(editButton) : null;
      const ts = topics ? getComputedStyle(topics) : null;
      const styleOf = (style) => style ? [style.fontSize, style.fontWeight, style.paddingTop, style.paddingRight, style.paddingBottom, style.paddingLeft, style.color, style.backgroundColor, style.borderColor, style.borderRadius].join("|") : "";
      return {
        label: button ? button.textContent.trim() : "",
        expanded: button ? button.getAttribute("aria-expanded") : "",
        className: button ? button.className : "",
        inToolbar: Boolean(button && toolbarActions && toolbarActions.contains(button)),
        inHero: Boolean(button && button.closest(".past-exam-hero-actions")),
        afterReset: Boolean(button && resetButton && resetButton.nextElementSibling === button),
        feedback: panel ? panel.querySelectorAll(".past-exam-feedback").length : 0,
        collapseButton: Boolean(panel && panel.querySelector("[data-practice-collapse]")),
        height: button ? Math.round(button.getBoundingClientRect().height) : 0,
        resetHeight: resetButton ? Math.round(resetButton.getBoundingClientRect().height) : 0,
        editHeight: editButton ? Math.round(editButton.getBoundingClientRect().height) : 0,
        topicHeight: topics ? Math.round(topics.getBoundingClientRect().height) : 0,
        style: styleOf(bs),
        resetStyle: styleOf(rs),
        editStyle: styleOf(es),
        topicStyle: styleOf(ts),
        font: bs ? [bs.fontSize, bs.fontWeight].join("|") : "",
        topicFont: ts ? [ts.fontSize, ts.fontWeight].join("|") : "",
        padding: bs ? [bs.paddingTop, bs.paddingRight, bs.paddingBottom, bs.paddingLeft].join("|") : "",
        topicPadding: ts ? [ts.paddingTop, ts.paddingRight, ts.paddingBottom, ts.paddingLeft].join("|") : "",
        color: bs ? [bs.color, bs.backgroundColor, bs.borderColor, bs.borderRadius].join("|") : "",
        topicColor: ts ? [ts.color, ts.backgroundColor, ts.borderColor, ts.borderRadius].join("|") : ""
      };
    })()`);
    if (practiceAnswersBefore.label !== "開啟解答") problems.push("practice answers label " + practiceAnswersBefore.label);
    if (practiceAnswersBefore.expanded !== "false") problems.push("practice answers initial expanded " + practiceAnswersBefore.expanded);
    if (!practiceAnswersBefore.inToolbar || practiceAnswersBefore.inHero || !practiceAnswersBefore.afterReset) problems.push("practice answers placement " + JSON.stringify({ inToolbar: practiceAnswersBefore.inToolbar, inHero: practiceAnswersBefore.inHero, afterReset: practiceAnswersBefore.afterReset }));
    if (practiceAnswersBefore.feedback) problems.push("practice answer initially visible");
    if (practiceAnswersBefore.collapseButton) problems.push("practice collapse initially visible");
    if (practiceAnswersBefore.className.split(/\s+/).indexOf("btn") === -1 || practiceAnswersBefore.className.split(/\s+/).indexOf("btn-small") === -1 || practiceAnswersBefore.className.split(/\s+/).indexOf("btn-primary") !== -1) problems.push("practice answers class " + practiceAnswersBefore.className);
    if (practiceAnswersBefore.height !== practiceAnswersBefore.resetHeight || practiceAnswersBefore.height !== practiceAnswersBefore.editHeight) problems.push("practice answers height " + practiceAnswersBefore.height + " / reset " + practiceAnswersBefore.resetHeight + " / edit " + practiceAnswersBefore.editHeight);
    if (practiceAnswersBefore.style !== practiceAnswersBefore.resetStyle || practiceAnswersBefore.style !== practiceAnswersBefore.editStyle) problems.push("practice answers style " + practiceAnswersBefore.style + " / reset " + practiceAnswersBefore.resetStyle + " / edit " + practiceAnswersBefore.editStyle);

    await evaluate(send, `document.querySelector("[data-practice-answers-toggle]").click()`);
    const practiceAnswersOpened = await waitFor(send, `document.querySelector("[data-practice-answers-toggle]").textContent.trim() === "收合解答" && Boolean(document.querySelector("#past-exam-panel .past-exam-feedback")) && Boolean(document.querySelector("#past-exam-panel [data-practice-collapse]"))`, 5000);
    if (!practiceAnswersOpened) problems.push("practice answers did not open");
    const practiceOpened = await evaluate(send, `(() => {
      const button = document.querySelector("[data-practice-answers-toggle]");
      const panel = document.querySelector("#past-exam-panel");
      return {
        label: button ? button.textContent.trim() : "",
        expanded: button ? button.getAttribute("aria-expanded") : "",
        feedback: panel ? panel.querySelectorAll(".past-exam-feedback").length : 0,
        collapseButton: Boolean(panel && panel.querySelector("[data-practice-collapse]")),
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (practiceOpened.label !== "收合解答") problems.push("practice opened label " + practiceOpened.label);
    if (practiceOpened.expanded !== "true") problems.push("practice opened expanded " + practiceOpened.expanded);
    if (!practiceOpened.feedback) problems.push("practice opened feedback missing");
    if (!practiceOpened.collapseButton) problems.push("practice opened collapse missing");
    if (practiceOpened.overflow > 1) problems.push("practice opened overflow " + practiceOpened.overflow);

    const practiceSecond = await evaluate(send, `(() => {
      const buttons = document.querySelectorAll("#past-exam-search-results [data-past-open]");
      return buttons[1] ? buttons[1].dataset.pastOpen : "";
    })()`);
    if (!practiceSecond) {
      problems.push("practice second question missing");
    } else {
      await evaluate(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]")[1].click()`);
      const practiceSelectedOpen = await waitFor(send, `document.querySelector("#past-exam-search-results .past-exam-search-result.is-active") && document.querySelector("#past-exam-search-results .past-exam-search-result.is-active").dataset.pastOpen === ${JSON.stringify(practiceSecond)} && Boolean(document.querySelector("#past-exam-panel .past-exam-feedback"))`, 5000);
      if (!practiceSelectedOpen) problems.push("practice new question not in answers-open mode");
    }

    await evaluate(send, `document.querySelector("[data-practice-answers-toggle]").click()`);
    const practiceAnswersClosed = await waitFor(send, `document.querySelector("[data-practice-answers-toggle]").textContent.trim() === "開啟解答" && !document.querySelector("#past-exam-panel .past-exam-feedback")`, 5000);
    if (!practiceAnswersClosed) problems.push("practice answers did not close");

    await evaluate(send, `document.querySelector('[data-practice-mode="browse"]').click()`);
    const browseReady = await waitFor(send, `Boolean(document.querySelector("#past-exam-panel .past-exam-browse-card"))`, 5000);
    const browseBefore = await evaluate(send, `(() => {
      const button = document.querySelector("[data-practice-answers-toggle]");
      const toggle = document.querySelector("[data-practice-browse-all]");
      return {
        label: button ? button.textContent.trim() : "",
        expanded: button ? button.getAttribute("aria-expanded") : "",
        browseToggle: toggle ? toggle.textContent.trim() : "",
        answers: document.querySelectorAll("#past-exam-panel .past-exam-browse-answer").length
      };
    })()`);
    if (!browseReady) problems.push("browse mode not ready");
    if (browseBefore.label !== "開啟解答") problems.push("browse answers label " + browseBefore.label);
    if (browseBefore.expanded !== "false") problems.push("browse answers expanded " + browseBefore.expanded);
    if (browseBefore.browseToggle !== "展開全部答案") problems.push("browse all toggle " + browseBefore.browseToggle);
    if (browseBefore.answers) problems.push("browse answers initially visible");

    await evaluate(send, `document.querySelector("[data-practice-answers-toggle]").click()`);
    const browseOpened = await waitFor(send, `document.querySelector("[data-practice-answers-toggle]").textContent.trim() === "收合解答" && document.querySelectorAll("#past-exam-panel .past-exam-browse-answer").length > 0 && document.querySelector("[data-practice-browse-all]").textContent.trim() === "收起全部答案"`, 5000);
    if (!browseOpened) problems.push("browse answers did not open");

    await evaluate(send, `document.querySelector("[data-practice-answers-toggle]").click()`);
    const browseClosed = await waitFor(send, `document.querySelector("[data-practice-answers-toggle]").textContent.trim() === "開啟解答" && document.querySelectorAll("#past-exam-panel .past-exam-browse-answer").length === 0 && document.querySelector("[data-practice-browse-all]").textContent.trim() === "展開全部答案"`, 5000);
    if (!browseClosed) problems.push("browse answers did not close");

    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " practice sidebar " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkWrittenSearchSidebar(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 1280, height: 1000, mobile: false, theme: "dark" },
    { width: 390, height: 900, mobile: true, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams/written") });
    const inputReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#written-search-input"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    const allReady = await waitFor(send, `document.querySelectorAll("#written-search-results [data-written-open]").length >= 300`, 10000);
    await sleep(300);
    const initial = await evaluate(send, `(() => {
      const layout = document.querySelector("#written-search-layout");
      const sidebar = document.querySelector("#written-search-results-panel");
      const detail = document.querySelector("#written-search-detail");
      const results = document.querySelectorAll("#written-search-results [data-written-open]");
      const active = document.querySelectorAll("#written-search-results .past-exam-search-result.is-active");
      const sidebarRect = sidebar ? sidebar.getBoundingClientRect() : null;
      const detailRect = detail ? detail.getBoundingClientRect() : null;
      const searchShell = document.querySelector(".exam-search-detail > .past-exam-search-shell");
      const searchRect = searchShell ? searchShell.getBoundingClientRect() : null;
      return {
        layoutVisible: Boolean(layout && !layout.hidden && getComputedStyle(layout).display !== "none"),
        sidebarInside: Boolean(sidebar && sidebar.contains(document.querySelector("#written-search-results"))),
        listExists: Boolean(document.querySelector("#written-list")),
        searchInDetail: Boolean(document.querySelector(".exam-search-detail > .past-exam-search-shell #written-search-input")),
        searchInFilter: Boolean(document.querySelector(".past-exam-filter-shell #written-search-input")),
        sidebarHead: Boolean(document.querySelector("#written-search-results-panel .past-exam-search-results-head")),
        summaryInSubject: Boolean(document.querySelector(".past-exam-filter-row-subject #written-filter-summary")),
        searchBottom: searchRect ? searchRect.bottom : -1,
        detailCard: Boolean(detail && detail.querySelector(".written-card")),
        answerVisible: Boolean(detail && detail.querySelector(".written-answer")),
        toggleLabel: detail && detail.querySelector("[data-written-toggle]") ? detail.querySelector("[data-written-toggle]").textContent.trim() : "",
        smallCount: document.querySelectorAll("#written-search-results small").length,
        cardHeight: Math.max(...Array.from(results).slice(0, 20).map((button) => button.getBoundingClientRect().height)),
        sessionControls: document.querySelectorAll("[data-written-session]").length,
        sessionButtons: Array.from(document.querySelectorAll("[data-written-session]")).map((button) => button.dataset.writtenSession).join(","),
        filterLabels: Array.from(document.querySelectorAll("#written-filter-rows .past-exam-filter-label")).map((label) => label.textContent.trim()).join("|"),
        exactSearch: document.querySelectorAll("[data-written-keyword]").length,
        resultCount: results.length,
        activeCount: active.length,
        activeId: active[0] ? active[0].dataset.writtenOpen : "",
        detailId: detail && detail.querySelector(".written-card") ? detail.querySelector(".written-card").id : "",
        title: document.querySelector("#written-sidebar-title") ? document.querySelector("#written-sidebar-title").textContent.trim() : "",
        status: document.querySelector("#written-search-status") ? document.querySelector("#written-search-status").textContent.trim() : "",
        sidebarLeft: sidebarRect ? sidebarRect.left : -1,
        detailLeft: detailRect ? detailRect.left : -1,
        sidebarTop: sidebarRect ? sidebarRect.top : -1,
        detailTop: detailRect ? detailRect.top : -1,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const problems = [];
    if (!inputReady) problems.push("search input missing");
    if (!allReady) problems.push("all questions missing");
    if (!initial.layoutVisible) problems.push("layout hidden");
    if (!initial.sidebarInside) problems.push("sidebar does not contain questions");
    if (initial.listExists) problems.push("legacy written list exists");
    if (!initial.searchInDetail) problems.push("search not in detail column");
    if (initial.searchInFilter) problems.push("search still in filter shell");
    if (initial.sidebarHead) problems.push("sidebar head still visible");
    if (!initial.summaryInSubject) problems.push("summary not in subject row");
    if (!(initial.searchBottom <= initial.detailTop + 1)) problems.push("search not above detail card");
    if (!initial.detailCard) problems.push("detail card missing");
    if (initial.answerVisible) problems.push("default answer visible");
    if (initial.toggleLabel !== "顯示參考解答") problems.push("default answer toggle " + initial.toggleLabel);
    if (initial.smallCount) problems.push("sidebar metadata count " + initial.smallCount);
    if (viewport.width > 900 && initial.cardHeight > 58) problems.push("sidebar card height " + initial.cardHeight);
    if (!initial.sessionControls || initial.sessionButtons.indexOf("all") === -1 || initial.sessionButtons.indexOf("4") === -1) problems.push("session controls " + initial.sessionControls + " / " + initial.sessionButtons);
    if (initial.filterLabels !== "年度|次別|科目") problems.push("filter labels " + initial.filterLabels);
    if (initial.exactSearch) problems.push("exact search controls " + initial.exactSearch);
    if (initial.resultCount !== 666) problems.push("question count " + initial.resultCount);
    if (initial.activeCount !== 1) problems.push("active question count " + initial.activeCount);
    if (initial.title) problems.push("sidebar title still present " + initial.title);
    if (!/^\d+\/\d+$/.test(initial.status)) problems.push("sidebar status " + initial.status);
    if (viewport.width > 900) {
      if (!(initial.sidebarLeft < initial.detailLeft)) problems.push("sidebar is not left of detail");
    } else if (!(initial.sidebarTop < initial.detailTop)) {
      problems.push("sidebar is not above detail");
    }
    if (initial.overflow > 1) problems.push("overflow " + initial.overflow);
    if (initial.katexErrors) problems.push("katex errors " + initial.katexErrors);

    if (viewport.width > 900) {
      const hover = await evaluate(send, `(() => {
        const buttons = Array.from(document.querySelectorAll("#written-search-results [data-written-open]"));
        const index = buttons.findIndex((button) => !button.classList.contains("is-active"));
        if (index < 0) return null;
        const button = buttons[index];
        const rect = button.getBoundingClientRect();
        const style = getComputedStyle(button);
        return {
          index,
          x: rect.left + rect.width / 2,
          y: rect.top + rect.height / 2,
          border: style.borderTopColor,
          outline: style.outlineStyle
        };
      })()`);
      if (!hover) {
        problems.push("hover target missing");
      } else {
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: hover.x, y: hover.y, button: "none" });
        await sleep(200);
        const hovered = await evaluate(send, `(() => {
          const button = document.querySelectorAll("#written-search-results [data-written-open]")[${hover.index}];
          const style = getComputedStyle(button);
          return { border: style.borderTopColor, outline: style.outlineStyle, active: button.classList.contains("is-active") };
        })()`);
        if (hovered.border !== hover.border) problems.push("hover border " + hovered.border);
        if (hovered.outline !== "none") problems.push("hover outline " + hovered.outline);
        if (hovered.active) problems.push("hover marked active");
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 1, y: 1, button: "none" });
      }
    }

    const initialIds = await evaluate(send, `(() => {
      const buttons = document.querySelectorAll("#written-search-results [data-written-open]");
      return {
        first: buttons[0] ? buttons[0].dataset.writtenOpen : "",
        second: buttons[1] ? buttons[1].dataset.writtenOpen : ""
      };
    })()`);
    const initialSecondId = initialIds.second;
    if (!initialIds.first || !initialSecondId) {
      problems.push("question ids missing");
    } else {
      await evaluate(send, `document.querySelectorAll("#written-search-results [data-written-open]")[0].focus()`);
      await evaluate(send, `document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }))`);
      const movedDown = await waitFor(send, `document.querySelector("#written-search-results .past-exam-search-result.is-active") && document.querySelector("#written-search-results .past-exam-search-result.is-active").dataset.writtenOpen === ${JSON.stringify(initialSecondId)} && document.querySelector("#written-search-detail .written-card") && document.querySelector("#written-search-detail .written-card").id === ${JSON.stringify("written-" + initialSecondId)}`, 5000);
      await evaluate(send, `document.activeElement.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }))`);
      const movedUp = await waitFor(send, `document.querySelector("#written-search-results .past-exam-search-result.is-active") && document.querySelector("#written-search-results .past-exam-search-result.is-active").dataset.writtenOpen === ${JSON.stringify(initialIds.first)} && document.querySelector("#written-search-detail .written-card") && document.querySelector("#written-search-detail .written-card").id === ${JSON.stringify("written-" + initialIds.first)}`, 5000);
      if (!movedDown) problems.push("ArrowDown did not select next");
      if (!movedUp) problems.push("ArrowUp did not select previous");

      await evaluate(send, `document.querySelectorAll("#written-search-results [data-written-open]")[1].click()`);
      const selected = await waitFor(send, `document.querySelector("#written-search-detail .written-card") && document.querySelector("#written-search-detail .written-card").id === ${JSON.stringify("written-" + initialSecondId)}`, 5000);
      const after = await evaluate(send, `(() => {
        const active = document.querySelector("#written-search-results .past-exam-search-result.is-active");
        return {
          activeCount: document.querySelectorAll("#written-search-results .past-exam-search-result.is-active").length,
          activeId: active ? active.dataset.writtenOpen : "",
          detailId: document.querySelector("#written-search-detail .written-card") ? document.querySelector("#written-search-detail .written-card").id : ""
        };
      })()`);
      if (!selected) problems.push("selected detail missing");
      if (after.activeCount !== 1) problems.push("active after click " + after.activeCount);
      if (after.activeId !== initialSecondId) problems.push("active id after click " + after.activeId);
      if (after.detailId !== "written-" + initialSecondId) problems.push("detail id after click " + after.detailId);

      const globalStart = after.activeId;
      await evaluate(send, `document.activeElement && document.activeElement.blur()`);
      await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", bubbles: true, cancelable: true }))`);
      const globalDown = await waitFor(send, `(() => {
        const active = document.querySelector("#written-search-results .past-exam-search-result.is-active");
        const card = document.querySelector("#written-search-detail .written-card");
        return Boolean(active && card && active.dataset.writtenOpen !== ${JSON.stringify(globalStart)} && card.id === "written-" + active.dataset.writtenOpen);
      })()`, 5000);
      await evaluate(send, `document.activeElement && document.activeElement.blur()`);
      await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", bubbles: true, cancelable: true }))`);
      const globalUp = await waitFor(send, `(() => {
        const active = document.querySelector("#written-search-results .past-exam-search-result.is-active");
        const card = document.querySelector("#written-search-detail .written-card");
        return Boolean(active && active.dataset.writtenOpen === ${JSON.stringify(globalStart)} && card && card.id === "written-" + active.dataset.writtenOpen);
      })()`, 5000);
      if (!globalDown) problems.push("global ArrowDown did not select next");
      if (!globalUp) problems.push("global ArrowUp did not return");
    }

    await evaluate(send, `(() => {
      const input = document.querySelector("#written-search-input");
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, "存續期間");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
    const resultsReady = await waitFor(send, `document.querySelectorAll("#written-search-results [data-written-open]").length > 1`, 10000);
    await sleep(300);
    const search = await evaluate(send, `(() => {
      const results = document.querySelectorAll("#written-search-results [data-written-open]");
      const active = document.querySelectorAll("#written-search-results .past-exam-search-result.is-active");
      return {
        resultCount: results.length,
        activeCount: active.length,
        detailCard: Boolean(document.querySelector("#written-search-detail .written-card")),
        answerVisible: Boolean(document.querySelector("#written-search-detail .written-answer")),
        status: document.querySelector("#written-search-status") ? document.querySelector("#written-search-status").textContent.trim() : "",
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    if (!resultsReady) problems.push("search results missing");
    if (search.resultCount < 2) problems.push("search result count " + search.resultCount);
    if (search.activeCount !== 1) problems.push("search active count " + search.activeCount);
    if (!search.detailCard) problems.push("search detail missing");
    if (search.answerVisible) problems.push("search default answer visible");
    if (!new RegExp("^" + search.resultCount + "/\\d+$").test(search.status)) problems.push("search status " + search.status);
    if (search.overflow > 1) problems.push("search overflow " + search.overflow);
    if (search.katexErrors) problems.push("search katex errors " + search.katexErrors);

    const searchSecondId = await evaluate(send, `(() => {
      const buttons = document.querySelectorAll("#written-search-results [data-written-open]");
      return buttons[1] ? buttons[1].dataset.writtenOpen : "";
    })()`);
    if (!searchSecondId) {
      problems.push("second search result missing");
    } else {
      await evaluate(send, `document.querySelectorAll("#written-search-results [data-written-open]")[1].click()`);
      const selected = await waitFor(send, `document.querySelector("#written-search-detail .written-card") && document.querySelector("#written-search-detail .written-card").id === ${JSON.stringify("written-" + searchSecondId)}`, 5000);
      if (!selected) problems.push("selected search detail missing");
    }

    await evaluate(send, `document.querySelector("[data-written-search-clear]").click()`);
    const restored = await waitFor(send, `document.querySelectorAll("#written-search-results [data-written-open]").length >= 300`, 5000);
    const afterClear = await evaluate(send, `({
      inputValue: document.querySelector("#written-search-input").value,
      status: document.querySelector("#written-search-status") ? document.querySelector("#written-search-status").textContent.trim() : "",
      activeCount: document.querySelectorAll("#written-search-results .past-exam-search-result.is-active").length,
      detailCards: document.querySelectorAll("#written-search-detail .written-card").length,
      answerVisible: Boolean(document.querySelector("#written-search-detail .written-answer")),
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    if (!restored) problems.push("search clear did not restore all questions");
    if (afterClear.inputValue) problems.push("search input not cleared");
    if (!/^\d+\/\d+$/.test(afterClear.status)) problems.push("clear status " + afterClear.status);
    if (afterClear.activeCount !== 1) problems.push("clear active count " + afterClear.activeCount);
    if (afterClear.detailCards !== 1) problems.push("clear detail count " + afterClear.detailCards);
    if (afterClear.answerVisible) problems.push("clear default answer visible");
    if (afterClear.overflow > 1) problems.push("clear overflow " + afterClear.overflow);

    const answersBefore = await evaluate(send, `(() => {
      const button = document.querySelector("[data-written-answers-toggle]");
      const topics = document.querySelector("[data-written-topics-toggle]");
      const detail = document.querySelector("#written-search-detail");
      const bs = button ? getComputedStyle(button) : null;
      const ts = topics ? getComputedStyle(topics) : null;
      const detailId = detail && detail.querySelector(".written-card") ? detail.querySelector(".written-card").id : "";
      return {
        label: button ? button.textContent.trim() : "",
        expanded: button ? button.getAttribute("aria-expanded") : "",
        className: button ? button.className : "",
        answers: detail ? detail.querySelectorAll(".written-answer").length : 0,
        cardToggle: detail && detail.querySelector("[data-written-toggle]") ? detail.querySelector("[data-written-toggle]").textContent.trim() : "",
        detailId,
        height: button ? Math.round(button.getBoundingClientRect().height) : 0,
        topicHeight: topics ? Math.round(topics.getBoundingClientRect().height) : 0,
        font: bs ? [bs.fontSize, bs.fontWeight].join("|") : "",
        topicFont: ts ? [ts.fontSize, ts.fontWeight].join("|") : "",
        padding: bs ? [bs.paddingTop, bs.paddingRight, bs.paddingBottom, bs.paddingLeft].join("|") : "",
        topicPadding: ts ? [ts.paddingTop, ts.paddingRight, ts.paddingBottom, ts.paddingLeft].join("|") : "",
        color: bs ? [bs.color, bs.backgroundColor, bs.borderColor, bs.borderRadius].join("|") : "",
        topicColor: ts ? [ts.color, ts.backgroundColor, ts.borderColor, ts.borderRadius].join("|") : ""
      };
    })()`);
    if (answersBefore.label !== "開啟解答") problems.push("answers toggle label " + answersBefore.label);
    if (answersBefore.expanded !== "false") problems.push("answers toggle initial expanded " + answersBefore.expanded);
    if (answersBefore.answers) problems.push("answers initially visible");
    if (answersBefore.cardToggle !== "顯示參考解答") problems.push("initial card toggle " + answersBefore.cardToggle);
    if (answersBefore.className.split(/\s+/).indexOf("btn") === -1 || answersBefore.className.split(/\s+/).indexOf("btn-primary") !== -1) problems.push("answers toggle class " + answersBefore.className);
    if (answersBefore.height !== answersBefore.topicHeight) problems.push("answers toggle height " + answersBefore.height + " != " + answersBefore.topicHeight);
    if (answersBefore.font !== answersBefore.topicFont) problems.push("answers toggle font " + answersBefore.font + " != " + answersBefore.topicFont);
    if (answersBefore.padding !== answersBefore.topicPadding) problems.push("answers toggle padding " + answersBefore.padding + " != " + answersBefore.topicPadding);
    if (answersBefore.color !== answersBefore.topicColor) problems.push("answers toggle color " + answersBefore.color + " != " + answersBefore.topicColor);

    await evaluate(send, `document.querySelector("[data-written-answers-toggle]").click()`);
    const answersOpened = await waitFor(send, `document.querySelector("[data-written-answers-toggle]").textContent.trim() === "收合解答" && Boolean(document.querySelector("#written-search-detail .written-answer"))`, 5000);
    const opened = await evaluate(send, `(() => {
      const button = document.querySelector("[data-written-answers-toggle]");
      const detail = document.querySelector("#written-search-detail");
      return {
        label: button ? button.textContent.trim() : "",
        expanded: button ? button.getAttribute("aria-expanded") : "",
        answers: detail ? detail.querySelectorAll(".written-answer").length : 0,
        cardToggle: detail && detail.querySelector("[data-written-toggle]") ? detail.querySelector("[data-written-toggle]").textContent.trim() : "",
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (!answersOpened) problems.push("answers did not open");
    if (opened.label !== "收合解答") problems.push("opened label " + opened.label);
    if (opened.expanded !== "true") problems.push("opened expanded " + opened.expanded);
    if (!opened.answers) problems.push("opened answer missing");
    if (opened.cardToggle !== "收起解答") problems.push("opened card toggle " + opened.cardToggle);
    if (opened.overflow > 1) problems.push("opened overflow " + opened.overflow);

    const nextQuestion = await evaluate(send, `(() => {
      const buttons = document.querySelectorAll("#written-search-results [data-written-open]");
      return buttons[1] ? buttons[1].dataset.writtenOpen : "";
    })()`);
    if (!nextQuestion) {
      problems.push("second question missing");
    } else {
      await evaluate(send, `document.querySelectorAll("#written-search-results [data-written-open]")[1].click()`);
      const selectedOpen = await waitFor(send, `document.querySelector("#written-search-detail .written-card") && document.querySelector("#written-search-detail .written-card").id === ${JSON.stringify("written-" + nextQuestion)} && Boolean(document.querySelector("#written-search-detail .written-answer"))`, 5000);
      if (!selectedOpen) problems.push("new question not in answers-open mode");
    }

    await evaluate(send, `document.querySelector("[data-written-answers-toggle]").click()`);
    const answersClosed = await waitFor(send, `document.querySelector("[data-written-answers-toggle]").textContent.trim() === "開啟解答" && !document.querySelector("#written-search-detail .written-answer")`, 5000);
    const closed = await evaluate(send, `(() => {
      const button = document.querySelector("[data-written-answers-toggle]");
      const detail = document.querySelector("#written-search-detail");
      return {
        label: button ? button.textContent.trim() : "",
        expanded: button ? button.getAttribute("aria-expanded") : "",
        answers: detail ? detail.querySelectorAll(".written-answer").length : 0,
        cardToggle: detail && detail.querySelector("[data-written-toggle]") ? detail.querySelector("[data-written-toggle]").textContent.trim() : "",
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (!answersClosed) problems.push("answers did not close");
    if (closed.label !== "開啟解答") problems.push("closed label " + closed.label);
    if (closed.expanded !== "false") problems.push("closed expanded " + closed.expanded);
    if (closed.answers) problems.push("closed answer still visible");
    if (closed.cardToggle !== "顯示參考解答") problems.push("closed card toggle " + closed.cardToggle);
    if (closed.overflow > 1) problems.push("closed overflow " + closed.overflow);

    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " written search sidebar " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkMacroSpecialLayout(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/macro/special") });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#macro-special"))`, 20000);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(300);
    const state = await evaluate(send, `(() => {
      const section = document.querySelector("#macro-special");
      const rows = section ? Array.from(section.querySelectorAll(".macro-special-row")) : [];
      const facts = section ? Array.from(section.querySelectorAll(".macro-special-facts")) : [];
      const factRows = section ? Array.from(section.querySelectorAll(".macro-special-fact")) : [];
      const tableRows = section ? Array.from(section.querySelectorAll(".macro-special-table tbody tr")) : [];
      const firstRow = rows[0];
      const secondRow = rows[1];
      const firstSvg = firstRow ? firstRow.querySelector(".macro-special-svg") : null;
      const firstFacts = firstRow ? firstRow.querySelector(".macro-special-facts") : null;
      const firstDd = firstFacts ? firstFacts.querySelector("dd") : null;
      const firstDt = firstFacts ? firstFacts.querySelector("dt") : null;
      const navLink = document.querySelector('#main-nav a[data-nav="macro"]');
      const navInactive = document.querySelector('#main-nav a[data-nav="investment"]');
      const rect = (el) => el ? el.getBoundingClientRect() : null;
      const sr = rect(section), rr = rect(firstRow), sr2 = rect(secondRow), sv = rect(firstSvg), fr = rect(firstFacts);
      const color = (selector, property) => {
        const node = section ? section.querySelector(selector) : null;
        return node ? getComputedStyle(node)[property] : "";
      };
      return {
        section: Boolean(section),
        heading: section ? (section.querySelector("h1, h2") || {}).textContent : "",
        groups: section ? section.querySelectorAll(".macro-special-group").length : 0,
        rows: rows.length,
        svgs: section ? section.querySelectorAll(".macro-special-svg").length : 0,
        facts: facts.length,
        factRows: factRows.length,
        tableRows: tableRows.length,
        factLabels: firstFacts ? Array.from(firstFacts.querySelectorAll("dt")).map((dt) => dt.textContent.trim()) : [],
        colors: {
          demand: color(".macro-special-demand", "stroke"),
          supply: color(".macro-special-supply", "stroke"),
          green: color(".macro-special-green", "stroke"),
          gold: color(".macro-special-gold", "stroke"),
          axis: color(".macro-special-axis", "stroke"),
          text: color(".macro-special-svg text", "fill"),
          ink: color(".macro-special-th", "fill"),
          point: color(".macro-special-point", "fill")
        },
        rowWidthRatio: sr && rr ? rr.width / sr.width : 0,
        svgFactsRatio: sv && fr ? sv.width / fr.width : 0,
        factValueFont: firstDd ? parseFloat(getComputedStyle(firstDd).fontSize) : 0,
        factLabelFont: firstDt ? parseFloat(getComputedStyle(firstDt).fontSize) : 0,
        navCurrent: navLink ? navLink.getAttribute("aria-current") : null,
        navColor: navLink ? getComputedStyle(navLink).color : "",
        navInactiveColor: navInactive ? getComputedStyle(navInactive).color : "",
        activeNavRule: Array.from(document.styleSheets).some(function (sheet) {
          try {
            return Array.from(sheet.cssRules).some(function (rule) {
              return rule.selectorText === '.main-nav a[aria-current="page"]' && String(rule.style.color).indexOf('--accent') !== -1;
            });
          } catch (error) {
            return false;
          }
        }),
        dedicatedStylesheet: Boolean(document.querySelector('link[href$="macro-special.css"]')),
        rowsStacked: Boolean(rr && sr2 && sr2.top >= rr.bottom - 1),
        viewBox: firstSvg ? firstSvg.getAttribute("viewBox") : "",
        factsRightOfSvg: Boolean(sv && fr && fr.left >= sv.right - 1),
        factsBelowSvg: Boolean(sv && fr && fr.top >= sv.bottom - 1),
        tableScrolls: (() => {
          const wrap = section ? section.querySelector(".macro-special-table-wrap") : null;
          return wrap ? wrap.scrollWidth > wrap.clientWidth : false;
        })(),
        pageOverflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const errors = events
      .filter((event) => event.method === "Runtime.exceptionThrown")
      .map((event) => event.params.exceptionDetails.text)
      .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => (event.params.entry.text || "")));
    const expectedLabels = ["特殊情形", "使用模型（年代）", "座標軸（橫, 縱）", "圖形特徵", "政策含意"];
    const expectedColors = viewport.theme === "dark"
      ? {
          demand: "rgb(106, 169, 236)",
          supply: "rgb(238, 134, 96)",
          green: "rgb(76, 194, 164)",
          gold: "rgb(224, 163, 63)",
          axis: "rgb(154, 161, 171)",
          text: "rgb(154, 161, 171)",
          ink: "rgb(232, 234, 237)",
          point: "rgb(232, 234, 237)"
        }
      : {
          demand: "rgb(47, 123, 200)",
          supply: "rgb(201, 80, 42)",
          green: "rgb(23, 128, 106)",
          gold: "rgb(168, 104, 15)",
          axis: "rgb(100, 107, 117)",
          text: "rgb(100, 107, 117)",
          ink: "rgb(28, 32, 38)",
          point: "rgb(28, 32, 38)"
        };
    const problems = [];
    if (!ready) problems.push("page not ready");
    if (state.heading !== "總體經濟特殊情形圖解") problems.push("heading " + state.heading);
    if (state.groups !== 15) problems.push("groups " + state.groups);
    if (state.rows !== 21) problems.push("rows " + state.rows);
    if (state.svgs !== 21) problems.push("svgs " + state.svgs);
    if (state.facts !== 21) problems.push("facts " + state.facts);
    if (state.factRows !== 105) problems.push("fact rows " + state.factRows);
    if (state.tableRows !== 21) problems.push("table rows " + state.tableRows);
    if (JSON.stringify(state.factLabels) !== JSON.stringify(expectedLabels)) problems.push("fact labels " + JSON.stringify(state.factLabels));
    Object.keys(expectedColors).forEach(function (key) {
      if (!state.colors || state.colors[key] !== expectedColors[key]) {
        problems.push(key + " color " + (state.colors ? state.colors[key] : "missing"));
      }
    });
    if (state.rowWidthRatio < 0.92) problems.push("row width ratio " + state.rowWidthRatio);
    if (viewport.width === 1280 && Math.abs(state.svgFactsRatio - 1) > 0.05) problems.push("svg/facts ratio " + state.svgFactsRatio);
    if (Math.abs(state.factValueFont - 15.36) > 0.05) problems.push("fact value font " + state.factValueFont);
    if (Math.abs(state.factLabelFont - 13.824) > 0.05) problems.push("fact label font " + state.factLabelFont);
    if (state.navCurrent !== "page") problems.push("macro nav not current");
    if (!state.activeNavRule) problems.push("macro nav active rule missing");
    if (!state.dedicatedStylesheet) problems.push("dedicated stylesheet missing");
    if (state.viewBox !== "-63.75 16.25 437.5 237.5") problems.push("viewBox " + state.viewBox);
    if (!state.rowsStacked) problems.push("rows not stacked");
    if (viewport.width === 1280 && !state.factsRightOfSvg) problems.push("facts not right of svg");
    if (viewport.width === 390 && !state.factsBelowSvg) problems.push("facts not below svg");
    if (viewport.width === 390 && !state.tableScrolls) problems.push("table should scroll at 390");
    if (state.pageOverflow > 1) problems.push("overflow " + state.pageOverflow);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (errors.length) problems.push("console errors: " + errors.join(" | "));
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " macro special layout " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkMacroSpecialNavigation(send, events, args) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 900,
    deviceScaleFactor: 1,
    mobile: false
  });
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/macro-14") });
  const chapterReady = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll(".subject-quick-nav-num").length === 15`);
  await evaluate(send, `document.documentElement.setAttribute("data-theme", "light")`);
  await sleep(300);
  const linkPoint = await evaluate(send, `(() => {
    const link = Array.from(document.querySelectorAll(".subject-quick-nav-num")).find((el) => el.textContent.trim() === "15");
    if (!link) return null;
    const rect = link.getBoundingClientRect();
    return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
  })()`);
  let clicked = false;
  if (linkPoint) {
    await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: linkPoint.x, y: linkPoint.y });
    await sleep(150);
    await send("Input.dispatchMouseEvent", { type: "mousePressed", x: linkPoint.x, y: linkPoint.y, button: "left", clickCount: 1 });
    await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: linkPoint.x, y: linkPoint.y, button: "left", clickCount: 1 });
    clicked = true;
  }
  const ready = await waitFor(send, `location.hash === "#/macro/special" && Boolean(document.querySelector("#macro-special"))`, 20000);
  await sleep(500);
  const state = await evaluate(send, `(() => {
    const nav = document.querySelector('#main-nav a[data-nav="macro"]');
    const inactive = document.querySelector('#main-nav a[data-nav="investment"]');
    const tooltip = document.querySelector("#quick-nav-tooltip");
    const tooltipRect = tooltip ? tooltip.getBoundingClientRect() : null;
    return {
      hash: location.hash,
      skipLink: Boolean(document.querySelector(".skip-link")),
      macroCurrent: nav ? nav.getAttribute("aria-current") : null,
      macroColor: nav ? getComputedStyle(nav).color : "",
      inactiveColor: inactive ? getComputedStyle(inactive).color : "",
      activeNavRule: Array.from(document.styleSheets).some(function (sheet) {
        try {
          return Array.from(sheet.cssRules).some(function (rule) {
            return rule.selectorText === '.main-nav a[aria-current="page"]' && String(rule.style.color).indexOf('--accent') !== -1;
          });
        } catch (error) {
          return false;
        }
      }),
      tooltipVisible: Boolean(tooltip && !tooltip.hidden && tooltip.classList.contains("is-visible")),
      tooltipTopLeft: Boolean(tooltipRect && tooltipRect.left < 100 && tooltipRect.top < 100),
      overflow: document.documentElement.scrollWidth - window.innerWidth
    };
  })()`);
  const errors = events
    .filter((event) => event.method === "Runtime.exceptionThrown")
    .map((event) => event.params.exceptionDetails.text)
    .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => (event.params.entry.text || "")));
  const problems = [];
  if (!chapterReady) problems.push("chapter quick nav missing");
  if (!clicked) problems.push("quick nav 15 missing");
  if (!ready) problems.push("macro special route not reached");
  if (state.hash !== "#/macro/special") problems.push("hash " + state.hash);
  if (state.skipLink) problems.push("skip link still present");
  if (state.macroCurrent !== "page") problems.push("macro nav not current");
  if (!state.activeNavRule) problems.push("macro nav active rule missing");
  if (state.tooltipTopLeft) problems.push("ghost tooltip at top-left");
  if (state.overflow > 1) problems.push("overflow " + state.overflow);
  if (errors.length) problems.push("console errors: " + errors.join(" | "));
  if (problems.length) {
    console.log("FAIL macro special navigation 1280px — " + problems.join("; "));
    return 1;
  }
  console.log("ok   macro special navigation 1280px");
  return 0;
}

async function checkReviewLayout(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=107Q3-investment-04") });
    await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-review-toggle="exam::107Q3-investment-04"]'))`, 20000);
    const reviewToggle = await evaluate(send, `(() => {
      const button = document.querySelector('[data-review-toggle="exam::107Q3-investment-04"]');
      return button ? button.getAttribute("aria-pressed") : null;
    })()`);
    if (reviewToggle === "false") {
      await evaluate(send, `document.querySelector('[data-review-toggle="exam::107Q3-investment-04"]').click()`);
      await waitFor(send, `document.querySelector('[data-review-toggle="exam::107Q3-investment-04"]') && document.querySelector('[data-review-toggle="exam::107Q3-investment-04"]').getAttribute("aria-pressed") === "true"`, 5000);
    }
    await send("Page.navigate", { url: urlFor(args.base, "/#/review") });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#review-search-input")) && Boolean(document.querySelector("#review-detail"))`, 20000);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(300);
    const state = await evaluate(send, `(() => {
      const input = document.querySelector("#review-search-input");
      const detail = document.querySelector("#review-detail");
      const column = document.querySelector(".review-detail-column");
      const shell = document.querySelector(".review-search-shell");
      const toolbar = document.querySelector(".review-toolbar");
      const tabs = document.querySelector(".review-subject-tabs");
      const scope = document.querySelector(".review-search-scope");
      const tab = document.querySelector(".review-subject-tab");
      const scopeBtn = document.querySelector(".review-search-scope-btn");
      const actions = document.querySelector(".review-actions");
      const backupButtons = Array.from(document.querySelectorAll(".review-actions [data-review-export], .review-actions [data-review-import], .review-actions [data-review-clear]"));
      const reviewScore = document.querySelector(".review-practice-toolbar .past-exam-score");
      const answersReset = document.querySelector(".review-practice-toolbar [data-review-answers-reset]");
      const rect = (el) => el ? el.getBoundingClientRect() : null;
      const css = (el) => el ? getComputedStyle(el) : null;
      const t = css(tab);
      const s = css(scopeBtn);
      const tr = rect(tab);
      const sr = rect(scopeBtn);
      const tabsR = rect(tabs);
      const scopeR = rect(scope);
      return {
        inputInColumn: Boolean(input && column && column.contains(input)),
        inputBeforeDetail: Boolean(input && detail && (input.compareDocumentPosition(detail) & Node.DOCUMENT_POSITION_FOLLOWING)),
        shellBeforeDetail: Boolean(shell && detail && (shell.compareDocumentPosition(detail) & Node.DOCUMENT_POSITION_FOLLOWING)),
        scopeInToolbar: Boolean(scope && toolbar && toolbar.contains(scope)),
        scopeRightOfTabs: Boolean(tabsR && scopeR && scopeR.left >= tabsR.right - 1 && Math.abs(scopeR.top - tabsR.top) < 4),
        sameHeight: Boolean(tr && sr && Math.abs(tr.height - sr.height) <= 1),
        samePadding: Boolean(t && s && t.padding === s.padding),
        sameFontSize: Boolean(t && s && t.fontSize === s.fontSize),
        sameRadius: Boolean(t && s && t.borderRadius === s.borderRadius),
        tabHeight: tr ? tr.height : 0,
        scopeHeight: sr ? sr.height : 0,
        tabPadding: t ? t.padding : "",
        scopePadding: s ? s.padding : "",
        tabFont: t ? t.fontSize : "",
        scopeFont: s ? s.fontSize : "",
        backupLabels: backupButtons.map((button) => button.textContent.trim()),
        backupInput: Boolean(document.querySelector("[data-review-import-input]")),
        backupInHero: Boolean(actions && actions.closest(".review-hero-side")),
        answersReset: Boolean(answersReset),
        answersResetText: answersReset ? answersReset.textContent.trim() : "",
        answersResetRightOfScore: Boolean(rect(reviewScore) && rect(answersReset) && rect(answersReset).left >= rect(reviewScore).right - 1),
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const errors = events
      .filter((event) => event.method === "Runtime.exceptionThrown")
      .map((event) => event.params.exceptionDetails.text)
      .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => (event.params.entry.text || "")));
    const problems = [];
    if (!ready) problems.push("page not ready");
    if (!state.inputInColumn) problems.push("input not in detail column");
    if (!state.inputBeforeDetail) problems.push("input not before detail");
    if (!state.shellBeforeDetail) problems.push("search shell not before detail");
    if (!state.scopeInToolbar) problems.push("scope not in toolbar");
    if (viewport.width === 1280 && !state.scopeRightOfTabs) problems.push("scope not right of tabs");
    if (!state.sameHeight) problems.push("button height " + state.tabHeight + " vs " + state.scopeHeight);
    if (!state.samePadding) problems.push("padding " + state.tabPadding + " vs " + state.scopePadding);
    if (!state.sameFontSize) problems.push("font " + state.tabFont + " vs " + state.scopeFont);
    if (!state.sameRadius) problems.push("radius mismatch");
    if (state.backupLabels.join("|") !== "匯出複習題|匯入複習題|清空複習題") problems.push("backup buttons " + state.backupLabels.join("|"));
    if (!state.backupInput) problems.push("backup input missing");
    if (!state.backupInHero) problems.push("backup actions not in hero side");
    if (!state.answersReset) problems.push("answers reset missing");
    if (state.answersReset && state.answersResetText !== "全部未答" && state.answersResetText !== "恢復已答") problems.push("answers reset text " + state.answersResetText);
    if (state.answersReset && !state.answersResetRightOfScore) problems.push("answers reset not right of score");
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (errors.length) problems.push("console errors: " + errors.join(" | "));
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " review layout " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkReviewBackup(send, events, args) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/review") });
  const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("[data-review-export]")) && Boolean(document.querySelector("[data-review-import]"))`, 20000);
  const problems = [];
  if (!ready) problems.push("buttons missing");
  await evaluate(send, `window.confirm = function () { return true; };`);
  await evaluate(send, `(() => {
    const all = document.querySelector('[data-review-subject="all"]');
    if (all) all.click();
    const input = document.querySelector("#review-search-input");
    if (input && input.value) {
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, "");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    }
    return true;
  })()`);
  await sleep(300);
  const key = "exam::107Q3-investment-04";
  const hasItem = await evaluate(send, `Boolean(document.querySelector('[data-review-remove=${JSON.stringify(key)}]'))`);
  if (hasItem) {
    await evaluate(send, `document.querySelector('[data-review-remove=${JSON.stringify(key)}]').click()`);
    await waitFor(send, `!document.querySelector('[data-review-select=${JSON.stringify(key)}]')`, 5000);
  }
  const payload = JSON.stringify({
    format: "analyst-review-backup",
    version: 1,
    exportedAt: new Date().toISOString(),
    count: 1,
    items: [{ key: key, type: "choice", addedAt: Date.now() }]
  });
  const dispatched = await evaluate(send, `(() => {
    const input = document.querySelector("[data-review-import-input]");
    if (!input) return false;
    const file = new File([${JSON.stringify(payload)}], "review-backup-test.json", { type: "application/json" });
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event("change", { bubbles: true }));
    return true;
  })()`);
  if (!dispatched) problems.push("import input missing");
  const imported = await waitFor(send, `Boolean(document.querySelector('[data-review-select=${JSON.stringify(key)}]'))`, 10000);
  if (!imported) problems.push("import did not add item");
  const importToast = await waitFor(send, `document.getElementById("toast") && document.getElementById("toast").textContent.indexOf("已匯入") !== -1`, 5000);
  if (!importToast) problems.push("import toast missing");
  await send("Page.reload", { ignoreCache: true });
  const persisted = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-review-select=${JSON.stringify(key)}]'))`, 20000);
  if (!persisted) problems.push("imported item did not persist after reload");
  const exportState = await evaluate(send, `(async () => {
    const originalCreate = URL.createObjectURL;
    const originalClick = HTMLAnchorElement.prototype.click;
    let blob = null;
    let name = "";
    URL.createObjectURL = function (value) {
      blob = value;
      return "blob:review-backup-test";
    };
    HTMLAnchorElement.prototype.click = function () {
      name = this.download;
    };
    try {
      document.querySelector("[data-review-export]").click();
      const text = blob ? await blob.text() : "";
      let data = null;
      try {
        data = JSON.parse(text);
      } catch (error) {
        data = null;
      }
      return {
        name: name,
        format: data && data.format,
        hasKey: Boolean(data && Array.isArray(data.items) && data.items.some(function (item) { return item.key === ${JSON.stringify(key)}; }))
      };
    } finally {
      URL.createObjectURL = originalCreate;
      HTMLAnchorElement.prototype.click = originalClick;
    }
  })()`);
  if (exportState.format !== "analyst-review-backup") problems.push("export format " + exportState.format);
  if (!exportState.name || exportState.name.indexOf("analyst-review-backup-") !== 0) problems.push("export filename " + exportState.name);
  if (!exportState.hasKey) problems.push("export missing item");
  await evaluate(send, `window.confirm = function () { return true; };`);
  await evaluate(send, `document.querySelector('[data-review-remove=${JSON.stringify(key)}]') ? document.querySelector('[data-review-remove=${JSON.stringify(key)}]').click() : null`);
  const cleaned = await waitFor(send, `!document.querySelector('[data-review-select=${JSON.stringify(key)}]')`, 5000);
  if (!cleaned) problems.push("cleanup failed");
  const errors = events
    .filter((event) => event.method === "Runtime.exceptionThrown")
    .map((event) => event.params.exceptionDetails.text)
    .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => (event.params.entry.text || "")));
  if (errors.length) problems.push("console errors: " + errors.join(" | "));
  if (problems.length) {
    console.log("FAIL review backup — " + problems.join("; "));
    return 1;
  }
  console.log("ok   review backup");
  return 0;
}

async function checkReviewSearchScope(send, events, args) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/review") });
  const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("[data-review-search-input]"))`, 15000);
  await sleep(300);
  const problems = [];
  if (!ready) problems.push("review search not ready");
  const initial = await evaluate(send, `({
    scopes: document.querySelectorAll("[data-review-search-scope]").length,
    savedActive: Boolean(document.querySelector('[data-review-search-scope="saved"]') && document.querySelector('[data-review-search-scope="saved"]').classList.contains("is-active")),
    placeholder: document.querySelector("[data-review-search-input]") ? document.querySelector("[data-review-search-input]").placeholder : ""
  })`);
  if (initial.scopes !== 2) problems.push("scope buttons " + initial.scopes);
  if (!initial.savedActive) problems.push("saved scope not active");
  if (initial.placeholder.indexOf("目前複習清單") === -1) problems.push("saved placeholder " + initial.placeholder);

  await evaluate(send, `document.querySelector('[data-review-search-scope="all"]').click()`);
  const allActive = await waitFor(send, `document.querySelector('[data-review-search-scope="all"]').classList.contains("is-active") && document.querySelector("[data-review-search-input]").placeholder.indexOf("全題庫") !== -1`, 5000);
  await evaluate(send, `(() => {
    const input = document.querySelector("[data-review-search-input]");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "存續");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const allResults = await waitFor(send, `document.querySelectorAll("[data-review-select]").length > 0 && Boolean(document.querySelector("[data-review-toggle]"))`, 15000);
  const addKey = allResults ? await evaluate(send, `document.querySelector("[data-review-toggle]").dataset.reviewToggle`) : "";
  if (!allActive) problems.push("all scope not active");
  if (!allResults || !addKey) problems.push("all-scope results missing");
  if (addKey) {
    await evaluate(send, `document.querySelector('[data-review-toggle=${JSON.stringify(addKey)}]').click()`);
    const added = await waitFor(send, `!document.querySelector('[data-review-toggle=${JSON.stringify(addKey)}]')`, 5000);
    if (!added) problems.push("add from review search failed");

    await evaluate(send, `window.scrollTo(0, 120)`);
    await sleep(150);
    await evaluate(send, `(() => {
      const main = document.querySelector("#main");
      window.__reviewTabRefs = {
        page: document.querySelector(".page"),
        tabs: document.querySelector(".review-subject-tabs"),
        search: document.querySelector(".review-search-shell"),
        kids: Array.from(main.children),
        scrollY: window.scrollY
      };
    })()`);
    await evaluate(send, `document.querySelector('[data-review-subject="macro"]').click()`);
    const tabSwitched = await waitFor(send, `document.querySelector('[data-review-subject="macro"]').classList.contains("is-active") && document.querySelectorAll(".review-subject-tab.is-active").length === 1`, 5000);
    const tabState = await evaluate(send, `(() => {
      const refs = window.__reviewTabRefs || {};
      const main = document.querySelector("#main");
      return {
        samePage: document.querySelector(".page") === refs.page,
        sameTabs: document.querySelector(".review-subject-tabs") === refs.tabs,
        sameSearch: document.querySelector(".review-search-shell") === refs.search,
        sameMain: Array.from(main.children).every((el, index) => el === refs.kids[index]),
        scrollY: window.scrollY,
        initialScrollY: refs.scrollY,
        active: document.querySelectorAll(".review-subject-tab.is-active").length,
        pressed: document.querySelector('[data-review-subject="macro"]').getAttribute("aria-pressed")
      };
    })()`);
    if (!tabSwitched) problems.push("review subject tab did not switch");
    if (!tabState.samePage || !tabState.sameTabs || !tabState.sameSearch || !tabState.sameMain) problems.push("review subject tab replaced page DOM");
    if (tabState.scrollY !== tabState.initialScrollY) problems.push("review subject tab scroll " + tabState.scrollY + " != " + tabState.initialScrollY);
    if (tabState.active !== 1) problems.push("review subject active count " + tabState.active);
    if (tabState.pressed !== "true") problems.push("review subject aria-pressed " + tabState.pressed);
    await evaluate(send, `document.querySelector('[data-review-subject="all"]').click()`);
    const tabRestored = await waitFor(send, `document.querySelector('[data-review-subject="all"]').classList.contains("is-active") && document.querySelectorAll(".review-subject-tab.is-active").length === 1`, 5000);
    if (!tabRestored) problems.push("review subject tab did not restore all");

    await evaluate(send, `document.querySelector('[data-review-search-scope="saved"]').click()`);
    const savedActive = await waitFor(send, `document.querySelector('[data-review-search-scope="saved"]').classList.contains("is-active") && Boolean(document.querySelector('[data-review-select=${JSON.stringify(addKey)}]'))`, 5000);
    const savedState = await evaluate(send, `({
      addButtons: document.querySelectorAll("[data-review-toggle]").length,
      resultCount: document.querySelectorAll("[data-review-select]").length
    })`);
    if (!savedActive) problems.push("added item missing from saved scope");
    if (savedState.addButtons) problems.push("saved scope shows add buttons " + savedState.addButtons);

    await evaluate(send, `document.querySelector('[data-review-select=${JSON.stringify(addKey)}]').click()`);
    const removeReady = await waitFor(send, `Boolean(document.querySelector('[data-review-remove=${JSON.stringify(addKey)}]'))`, 5000);
    if (!removeReady) problems.push("review remove button missing");
    if (removeReady) {
      await evaluate(send, `document.querySelector('[data-review-remove=${JSON.stringify(addKey)}]').click()`);
      const removed = await waitFor(send, `!document.querySelector('[data-review-select=${JSON.stringify(addKey)}]')`, 5000);
      if (!removed) problems.push("review cleanup failed");
    }
  }

  if (problems.length) {
    console.log("FAIL review search scope — " + problems.join("; "));
  } else {
    console.log("ok   review search scope");
  }
  return problems.length ? 1 : 0;
}

async function checkAllSearchResults(send, events, args, names) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  let failures = 0;
  const configs = [
    { name: "past", route: "/#/past-exams", input: "#past-exam-search-input", results: "#past-exam-search-results [data-past-open]", status: "#past-exam-search-status" },
    { name: "written", route: "/#/past-exams/written", input: "#written-search-input", results: "#written-search-results [data-written-open]", status: "#written-search-status" }
  ].filter(function (config) {
    return !names || names.indexOf(config.name) !== -1;
  });
  for (const config of configs) {
    const route = config.route;
    const inputSelector = config.input;
    const resultSelector = config.results;
    const statusSelector = config.status;
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, route) });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(inputSelector)}))`, 15000);
    await sleep(300);
    await evaluate(send, `(() => {
      const input = document.querySelector(${JSON.stringify(inputSelector)});
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, "利率");
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
    const capped = await waitFor(send, `document.querySelectorAll(${JSON.stringify(resultSelector)}).length > 12`, 15000);
    await sleep(400);
    const state = await evaluate(send, `({
      count: document.querySelectorAll(${JSON.stringify(resultSelector)}).length,
      status: document.querySelector(${JSON.stringify(statusSelector)}) ? document.querySelector(${JSON.stringify(statusSelector)}).textContent.trim() : "",
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      katexErrors: document.querySelectorAll(".katex-error").length
    })`);
    const problems = [];
    if (!ready) problems.push("page not ready");
    if (!capped) problems.push("result count not above 12");
    if (state.count <= 12) problems.push("only " + state.count + " results");
    const statusOk = new RegExp("^" + state.count + "/\\d+$").test(state.status);
    if (!statusOk) problems.push("status " + state.status);
    if (state.status.indexOf("顯示前") !== -1) problems.push("status still capped");
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (config.name === "past") {
      const searchSelection = await evaluate(send, `(() => {
        const active = document.querySelector("#past-exam-search-results .past-exam-search-result.is-active");
        const stem = document.querySelector("#past-exam-panel .past-exam-stem");
        return {
          activeCount: document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-active").length,
          activeId: active ? active.dataset.pastOpen : "",
          panelText: stem ? stem.textContent.trim() : ""
        };
      })()`);
      if (searchSelection.activeCount !== 1) problems.push("search active count " + searchSelection.activeCount);
      if (!searchSelection.activeId) problems.push("search active id missing");
      await evaluate(send, `document.querySelector(${JSON.stringify(inputSelector)}).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", code: "ArrowDown", bubbles: true, cancelable: true }))`);
      await sleep(300);
      const searchArrowDown = await evaluate(send, `(() => {
        const active = document.querySelector("#past-exam-search-results .past-exam-search-result.is-active");
        const stem = document.querySelector("#past-exam-panel .past-exam-stem");
        return {
          activeCount: document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-active").length,
          activeId: active ? active.dataset.pastOpen : "",
          panelText: stem ? stem.textContent.trim() : ""
        };
      })()`);
      if (searchArrowDown.activeCount !== 1) problems.push("search arrow active count " + searchArrowDown.activeCount);
      if (searchArrowDown.activeId === searchSelection.activeId) problems.push("search arrow did not move");
      if (searchArrowDown.panelText === searchSelection.panelText) problems.push("search arrow panel did not move");
      await evaluate(send, `document.querySelector(${JSON.stringify(inputSelector)}).dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", code: "ArrowUp", bubbles: true, cancelable: true }))`);
      await sleep(300);
      const searchArrowUp = await evaluate(send, `(() => {
        const active = document.querySelector("#past-exam-search-results .past-exam-search-result.is-active");
        return { activeId: active ? active.dataset.pastOpen : "" };
      })()`);
      if (searchArrowUp.activeId !== searchSelection.activeId) problems.push("search arrow up did not return");

      const previousYear = await evaluate(send, `(() => {
        const active = document.querySelector('[data-practice-year].is-active');
        return active ? active.dataset.practiceYear : "all";
      })()`);
      await evaluate(send, `(() => {
        const all = document.querySelector('[data-practice-year="all"]');
        if (all) all.click();
      })()`);
      await waitFor(send, `document.querySelector('[data-practice-year="all"]').classList.contains("is-active") && !document.querySelector("#past-exam-filter-rows").classList.contains("is-loading")`, 5000);
      await evaluate(send, `(() => {
        const input = document.querySelector(${JSON.stringify(inputSelector)});
        const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
        setter.call(input, "收歛");
        input.dispatchEvent(new Event("input", { bubbles: true }));
      })()`);
      const variantFound = await waitFor(send, `Array.from(document.querySelectorAll(${JSON.stringify(resultSelector)})).some((button) => button.dataset.pastOpen === "109Q2-investment-26")`, 15000);
      const variantState = await evaluate(send, `({
        count: document.querySelectorAll(${JSON.stringify(resultSelector)}).length,
        query: document.querySelector(${JSON.stringify(inputSelector)}).value,
        status: document.querySelector(${JSON.stringify(statusSelector)}).textContent.trim()
      })`);
      if (!variantFound) problems.push("variant 收歛 not found");
      if (variantState.query !== "收歛") problems.push("variant query " + variantState.query);
      if (variantState.count < 1) problems.push("variant count " + variantState.count);
      if (!/^\d+\/\d+$/.test(variantState.status)) problems.push("variant status " + variantState.status);
      console.log((variantFound && variantState.count >= 1 ? "ok  " : "FAIL") + " all fuzzy results variant 收歛 " + variantState.count);
      if (previousYear) {
        await evaluate(send, `(() => {
          const button = document.querySelector('[data-practice-year="${previousYear}"]');
          if (button) button.click();
        })()`);
        await waitFor(send, `document.querySelector('[data-practice-year="${previousYear}"]').classList.contains("is-active") && !document.querySelector("#past-exam-filter-rows").classList.contains("is-loading")`, 5000);
      }
    }
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " all fuzzy results " + route + " " + state.count +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkExamTopicRanking(send, events, args, names) {
  await send("Emulation.setDeviceMetricsOverride", {
    width: 1280,
    height: 1000,
    deviceScaleFactor: 1,
    mobile: false
  });
  let failures = 0;
  const configs = [
    { name: "past", route: "/#/past-exams", toggle: "[data-practice-topics-toggle]", prefix: "practice", list: "#past-exam-search-results [data-past-open]", summary: "#past-exam-filter-summary", total: 693 },
    { name: "written", route: "/#/past-exams/written", toggle: "[data-written-topics-toggle]", prefix: "written", list: "#written-search-results [data-written-open]", summary: "#written-filter-summary", total: 666 }
  ].filter(function (config) {
    return !names || names.indexOf(config.name) !== -1;
  });
  for (const config of configs) {
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, config.route) });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(config.toggle)}))`, 15000);
    await sleep(300);
    const problems = [];
    const initial = await evaluate(send, `({
      label: document.querySelector(${JSON.stringify(config.toggle)}) ? document.querySelector(${JSON.stringify(config.toggle)}).textContent.trim() : "",
      expanded: document.querySelector(${JSON.stringify(config.toggle)}) ? document.querySelector(${JSON.stringify(config.toggle)}).getAttribute("aria-expanded") : "",
      row: Boolean(document.querySelector("#${config.prefix === "practice" ? "past-exam" : "written"}-topic-row"))
    })`);
    if (!ready) problems.push("page not ready");
    if (initial.label !== "熱門題型排行") problems.push("initial button " + initial.label);
    if (initial.expanded !== "false") problems.push("initial expanded " + initial.expanded);
    if (initial.row) problems.push("topic row visible initially");
    await evaluate(send, `document.querySelector(${JSON.stringify(config.toggle)}).click()`);
    const opened = await waitFor(send, `document.querySelector(${JSON.stringify(config.toggle)}).getAttribute("aria-expanded") === "true" && Boolean(document.querySelector("[data-${config.prefix}-topic]"))`, 5000);
    await sleep(300);
    const topics = await evaluate(send, `Array.from(document.querySelectorAll("[data-${config.prefix}-topic]")).map(function (button) {
      const count = button.querySelector(".past-exam-topic-count");
      return {
        id: button.dataset.${config.prefix}Topic,
        label: button.textContent.replace(/\\s+/g, " ").trim(),
        count: count ? Number(count.textContent) : -1
      };
    }).filter(function (topic) { return topic.id; })`);
    if (!opened) problems.push("topic row did not open");
    if (topics.length < 8) problems.push("topic buttons " + topics.length);
    const sorted = topics.every(function (topic, index) {
      return index === 0 || topics[index - 1].count >= topic.count;
    });
    if (!sorted) problems.push("topics not sorted");
    ["利率", "外匯", "通膨"].forEach(function (label) {
      if (!topics.some(function (topic) { return topic.label.indexOf(label) === 0; })) {
        problems.push(label + " topic missing");
      }
    });
    const rate = topics.find(function (topic) { return topic.id === "interest-rate"; });
    if (!rate) {
      problems.push("interest rate topic missing");
    } else {
      await evaluate(send, `document.querySelector('[data-${config.prefix}-topic="interest-rate"]').click()`);
      const filtered = await waitFor(send, `document.querySelectorAll(${JSON.stringify(config.list)}).length === ${rate.count} && document.querySelector(${JSON.stringify(config.summary)}).textContent.indexOf("題型「利率」") !== -1`, 5000);
      const filteredState = await evaluate(send, `({
        count: document.querySelectorAll(${JSON.stringify(config.list)}).length,
        active: document.querySelectorAll('[data-${config.prefix}-topic].is-active').length
      })`);
      if (!filtered) problems.push("rate filter not applied");
      if (filteredState.count !== rate.count) problems.push("rate count " + filteredState.count + " != " + rate.count);
      if (filteredState.active !== 1) problems.push("active topic " + filteredState.active);
      await evaluate(send, `document.querySelector('[data-${config.prefix}-topic=""]').click()`);
      const cleared = await waitFor(send, `document.querySelectorAll(${JSON.stringify(config.list)}).length === ${config.total} && document.querySelector(${JSON.stringify(config.summary)}).textContent.indexOf("題型「") === -1`, 5000);
      if (!cleared) problems.push("all topics did not restore list");
    }
    await evaluate(send, `document.querySelector(${JSON.stringify(config.toggle)}).click()`);
    const closed = await waitFor(send, `document.querySelector(${JSON.stringify(config.toggle)}).getAttribute("aria-expanded") === "false" && !document.querySelector("[data-${config.prefix}-topic]")`, 5000);
    if (!closed) problems.push("topic row did not close");
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " exam topics " + config.name + " " + topics.length +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function checkQuickNavNoFlicker(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/macro-01") });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".subject-quick-nav-num.is-active"))`);
    await sleep(300);
    await evaluate(send, `window.scrollTo(0, 700)`);
    await sleep(200);
    await evaluate(send, `(() => {
      window.__quickNavProbe = { scroll: [], opacity: [], started: performance.now() };
      const tick = () => {
        window.__quickNavProbe.scroll.push(window.scrollY);
        const first = document.querySelector(".page > *");
        window.__quickNavProbe.opacity.push(first ? Number(getComputedStyle(first).opacity) : null);
        if (performance.now() - window.__quickNavProbe.started < 3000) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    })()`);
    await evaluate(send, `document.querySelector('.subject-quick-nav-num[href="#/chapter/macro-02"]').click()`);
    const switched = await waitFor(send, `(document.querySelector(".subject-quick-nav-num.is-active") || {}).textContent === "02"`);
    await sleep(500);
    const state = await evaluate(send, `(() => {
      const page = document.querySelector(".page");
      const first = page ? page.firstElementChild : null;
      const probe = window.__quickNavProbe || { scroll: [], opacity: [] };
      const opacities = probe.opacity.filter((value) => value !== null);
      return {
        active: (document.querySelector(".subject-quick-nav-num.is-active") || {}).textContent || "",
        suppressed: Boolean(page && page.classList.contains("no-entry-animation")),
        animation: first ? getComputedStyle(first).animationName : "",
        opacity: first ? Number(getComputedStyle(first).opacity) : null,
        minOpacity: opacities.length ? Math.min.apply(null, opacities) : null,
        scrollY: window.scrollY,
        midScroll: probe.scroll.filter((value) => value > 0 && value < 700).length,
        katexErrors: document.querySelectorAll(".katex-error").length,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("chapter route not ready");
    if (!switched || state.active !== "02") problems.push("quick nav did not switch to 02");
    if (!state.suppressed) problems.push("entry animation class missing");
    if (state.animation !== "none") problems.push("animation " + state.animation);
    if (state.opacity !== 1) problems.push("opacity " + state.opacity);
    if (state.minOpacity !== null && state.minOpacity < 0.99) problems.push("page faded to " + state.minOpacity);
    if (state.scrollY !== 0) problems.push("scrollY " + state.scrollY);
    if (state.midScroll > 0) problems.push("smooth scroll frames " + state.midScroll);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " quick nav no-flicker " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkHeaderFontScale(send, events, args) {
  let failed = 0;
  const cases = [
    { width: 1280, height: 900, collapsed: true },
    { width: 1440, height: 900, collapsed: true },
    { width: 1580, height: 900, collapsed: false }
  ];
  try {
    await send("Page.setFontSizes", { fontSizes: { standard: 20, fixed: 13 } });
    for (const viewport of cases) {
      await send("Emulation.setDeviceMetricsOverride", {
        width: viewport.width,
        height: viewport.height,
        deviceScaleFactor: 1,
        mobile: false
      });
      events.length = 0;
      await send("Page.navigate", { url: urlFor(args.base, "/#/exam-forecast") });
      const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".site-header"))`);
      await sleep(300);
      const state = await evaluate(send, `(() => {
        const nav = document.querySelector(".main-nav");
        const menu = document.querySelector(".menu-btn");
        const actions = document.querySelector(".header-actions");
        return {
          root: getComputedStyle(document.documentElement).fontSize,
          navDisplay: getComputedStyle(nav).display,
          menuDisplay: getComputedStyle(menu).display,
          actionsRight: Math.round(actions.getBoundingClientRect().right),
          overflow: document.documentElement.scrollWidth - window.innerWidth
        };
      })()`);
      const problems = [];
      if (!ready) problems.push("header not ready");
      if (state.root !== "20px") problems.push("root font " + state.root);
      if (viewport.collapsed && state.navDisplay !== "none") problems.push("nav not collapsed");
      if (viewport.collapsed && state.menuDisplay === "none") problems.push("menu hidden");
      if (!viewport.collapsed && state.navDisplay === "none") problems.push("nav hidden");
      if (state.actionsRight > viewport.width + 1) problems.push("actions offscreen");
      if (state.overflow > 1) problems.push("overflow " + state.overflow);
      if (problems.length) failed += 1;
      console.log((problems.length ? "FAIL" : "ok  ") + " header font scale 20px " + viewport.width + "px" +
        (problems.length ? " — " + problems.join("; ") : ""));
    }
  } finally {
    await send("Page.setFontSizes", { fontSizes: { standard: 16, fixed: 13 } });
  }
  return failed;
}

async function checkHeaderNavNoFlicker(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/macro-01") });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#main-nav a[data-nav='investment']")) && Boolean(document.querySelector(".chapter-head h1"))`);
    await sleep(300);
    await evaluate(send, `window.scrollTo(0, 700)`);
    await sleep(200);
    await evaluate(send, `(() => {
      window.__headerNavProbe = { scroll: [], opacity: [], started: performance.now() };
      const tick = () => {
        window.__headerNavProbe.scroll.push(window.scrollY);
        const first = document.querySelector(".page > *");
        window.__headerNavProbe.opacity.push(first ? Number(getComputedStyle(first).opacity) : null);
        if (performance.now() - window.__headerNavProbe.started < 1200) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    })()`);
    await evaluate(send, `document.querySelector("#main-nav a[data-nav='investment']").click()`);
    const switched = await waitFor(send, `document.querySelector(".subject-hero h1") && document.querySelector(".subject-hero h1").textContent === "投資學"`);
    await sleep(500);
    const state = await evaluate(send, `(() => {
      const page = document.querySelector(".page");
      const first = page ? page.firstElementChild : null;
      const probe = window.__headerNavProbe || { scroll: [], opacity: [] };
      const opacities = probe.opacity.filter((value) => value !== null);
      return {
        title: document.querySelector(".subject-hero h1") ? document.querySelector(".subject-hero h1").textContent : "",
        suppressed: Boolean(page && page.classList.contains("no-entry-animation")),
        animation: first ? getComputedStyle(first).animationName : "",
        opacity: first ? Number(getComputedStyle(first).opacity) : null,
        minOpacity: opacities.length ? Math.min.apply(null, opacities) : null,
        scrollY: window.scrollY,
        midScroll: probe.scroll.filter((value) => value > 0 && value < 700).length,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("chapter route not ready");
    if (!switched || state.title !== "投資學") problems.push("header nav did not switch to investment");
    if (!state.suppressed) problems.push("entry animation class missing");
    if (state.animation !== "none") problems.push("animation " + state.animation);
    if (state.opacity !== 1) problems.push("opacity " + state.opacity);
    if (state.minOpacity !== null && state.minOpacity < 0.99) problems.push("page faded to " + state.minOpacity);
    if (state.scrollY !== 0) problems.push("scrollY " + state.scrollY);
    if (state.midScroll > 0) problems.push("smooth scroll frames " + state.midScroll);
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " header nav no-flicker " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkStatisticsTerms(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/statistics-08?section=3") });
    const ready = await waitFor(send, `Boolean(document.querySelector("#section-3 .term-disclosure"))`);
    await sleep(250);
    const initial = await evaluate(send, `(() => {
      const details = document.querySelector("#section-3 .term-disclosure");
      const firstCard = document.querySelector("#section-3 .term-card");
      const msb = document.querySelector('#section-3 .term-ref[data-term-key="MSB"]');
      const msw = document.querySelector('#section-3 .term-ref[data-term-key="MSW"]');
      return {
        open: details ? details.open : null,
        summary: details ? details.querySelector("summary").textContent.replace(/\\s+/g, " ").trim() : "",
        cards: document.querySelectorAll("#section-3 .term-card").length,
        msb: Boolean(msb),
        msw: Boolean(msw),
        refColor: msb ? getComputedStyle(msb).color : "",
        cardColor: firstCard ? getComputedStyle(firstCard.querySelector("dt")).color : "",
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("term disclosure missing");
    if (initial.open !== false) problems.push("term disclosure should start collapsed");
    if (initial.summary.indexOf("名詞速查") === -1 || initial.summary.indexOf("15 個名詞") === -1) problems.push("term summary " + initial.summary);
    if (initial.cards !== 15) problems.push("term cards " + initial.cards);
    if (!initial.msb || !initial.msw) problems.push("MSB/MSW term links missing");
    if (!initial.refColor || initial.refColor !== initial.cardColor) problems.push("term link color " + initial.refColor + " != " + initial.cardColor);
    if (initial.overflow > 1) problems.push("terms overflow " + initial.overflow);
    if (initial.katexErrors) problems.push("terms katex errors " + initial.katexErrors);

    const hovered = await evaluate(send, `(() => {
      const el = document.querySelector('#section-3 .term-ref[data-term-key="MSB"]');
      if (!el) return false;
      document.documentElement.style.scrollBehavior = "auto";
      el.scrollIntoView({ block: "center" });
      el.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
      return true;
    })()`);
    const tooltipReady = hovered && await waitFor(send, `Boolean(document.querySelector("#term-tooltip:not([hidden])"))`, 3000);
    await sleep(150);
    const tooltipState = await evaluate(send, `(() => {
      const tip = document.querySelector("#term-tooltip:not([hidden])");
      const rect = tip ? tip.getBoundingClientRect() : null;
      return {
        text: tip ? tip.textContent.replace(/\\s+/g, " ").trim() : "",
        left: rect ? rect.left : -1,
        right: rect ? rect.right : -1,
        top: rect ? rect.top : -1,
        bottom: rect ? rect.bottom : -1,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    if (!tooltipReady) problems.push("term tooltip did not open");
    if (tooltipState.text.indexOf("MSB") === -1 || tooltipState.text.indexOf("Mean Square Between") === -1 || tooltipState.text.indexOf("組間均方") === -1) problems.push("term tooltip text");
    if (tooltipState.left < -1 || tooltipState.right > viewport.width + 1 || tooltipState.top < -1 || tooltipState.bottom > viewport.height + 1) problems.push("term tooltip offscreen");
    if (tooltipState.overflow > 1) problems.push("term tooltip overflow " + tooltipState.overflow);
    if (tooltipState.katexErrors) problems.push("term tooltip katex errors " + tooltipState.katexErrors);

    await evaluate(send, `document.querySelector("#section-3 .term-disclosure > summary").click()`);
    const opened = await waitFor(send, `Boolean(document.querySelector("#section-3 .term-disclosure[open]"))`, 3000);
    const openedState = await evaluate(send, `(() => {
      const details = document.querySelector("#section-3 .term-disclosure");
      const card = details ? details.querySelector(".term-card") : null;
      const rect = card ? card.getBoundingClientRect() : null;
      return { cardsVisible: Boolean(card && card.getClientRects().length), top: rect ? rect.top : -1 };
    })()`);
    if (!opened || !openedState.cardsVisible) problems.push("term disclosure did not open");

    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/statistics-08?section=1") });
    const formulaReady = await waitFor(send, `Boolean(document.querySelector('#section-1 .formula[data-formula-section] [data-formula-var]'))`, 4000);
    await sleep(200);
    const formulaState = await evaluate(send, `(() => {
      const formula = document.querySelector("#section-1 .formula[data-formula-section]");
      const vars = formula ? Array.from(formula.querySelectorAll("[data-formula-var]")) : [];
      const z = vars.find((element) => element.textContent.trim() === "Z");
      return {
        count: vars.length,
        z: Boolean(z),
        zKey: z ? z.getAttribute("data-formula-var") : "",
        groupKey: formula ? formula.getAttribute("data-formula-tooltip") : "",
        groupTab: formula ? formula.tabIndex : -1,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    if (!formulaReady) problems.push("formula variable markers missing");
    if (formulaState.count < 4 || !formulaState.z || formulaState.zKey.indexOf("::Z") === -1) problems.push("formula Z variable missing");
    if (!formulaState.groupKey || formulaState.groupTab !== 0) problems.push("formula group tooltip target missing");
    if (formulaState.overflow > 1) problems.push("formula vars overflow " + formulaState.overflow);
    if (formulaState.katexErrors) problems.push("formula vars katex errors " + formulaState.katexErrors);

    const zScrolled = await evaluate(send, `(() => {
      const vars = Array.from(document.querySelectorAll("#section-1 .formula[data-formula-section] [data-formula-var]"));
      const z = vars.find((element) => element.textContent.trim() === "Z");
      if (!z) return false;
      document.documentElement.style.scrollBehavior = "auto";
      z.scrollIntoView({ block: "center" });
      return true;
    })()`);
    await sleep(300);
    const zHitState = zScrolled && await evaluate(send, `(() => {
      const vars = Array.from(document.querySelectorAll("#section-1 .formula[data-formula-section] [data-formula-var]"));
      const z = vars.find((element) => element.textContent.trim() === "Z");
      if (!z) return { inside: false, hit: "missing" };
      const rect = z.getBoundingClientRect();
      const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
      return { inside: Boolean(hit && (hit === z || z.contains(hit))), hit: hit ? String(hit.className || hit.tagName).slice(0, 80) : "none" };
    })()`);
    if (zHitState && !zHitState.inside) problems.push("formula Z blocked by overlay: " + zHitState.hit);
    const zHovered = zScrolled && await evaluate(send, `(() => {
      const formula = document.querySelector("#section-1 .formula[data-formula-section]");
      if (!formula) return false;
      formula.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
      return true;
    })()`);
    const formulaTipReady = zHovered && await waitFor(send, `Boolean(document.querySelector("#term-tooltip:not([hidden])"))`, 3000);
    await sleep(150);
    const formulaTipState = await evaluate(send, `(() => {
      const tip = document.querySelector("#term-tooltip:not([hidden])");
      const rect = tip ? tip.getBoundingClientRect() : null;
      return {
        text: tip ? tip.textContent.replace(/\\s+/g, " ").trim() : "",
        left: rect ? rect.left : -1,
        right: rect ? rect.right : -1,
        top: rect ? rect.top : -1,
        bottom: rect ? rect.bottom : -1,
        symbolFont: tip && tip.querySelector(".term-tooltip-vars dt .katex") ? parseFloat(getComputedStyle(tip.querySelector(".term-tooltip-vars dt .katex")).fontSize) : 0,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    if (!formulaTipReady) problems.push("formula Z tooltip did not open");
    if (formulaTipState.symbolFont < 15) problems.push("formula tooltip symbol font " + formulaTipState.symbolFont);
    if (formulaTipState.text.indexOf("本公式使用的參數") === -1 || formulaTipState.text.indexOf("Z statistic") === -1 || formulaTipState.text.indexOf("標準化檢定統計量") === -1 || formulaTipState.text.indexOf("樣本平均數") === -1) problems.push("formula group tooltip text: " + formulaTipState.text);
    if (formulaTipState.left < -1 || formulaTipState.right > viewport.width + 1 || formulaTipState.top < -1 || formulaTipState.bottom > viewport.height + 1) problems.push("formula Z tooltip offscreen");
    if (formulaTipState.overflow > 1) problems.push("formula Z tooltip overflow " + formulaTipState.overflow);
    if (formulaTipState.katexErrors) problems.push("formula Z tooltip katex errors " + formulaTipState.katexErrors);

    const pValueMarkerState = await evaluate(send, `(() => {
      const formula = document.querySelector("#section-1-sub-2 .formula[data-formula-section]");
      const vars = formula ? Array.from(formula.querySelectorAll("[data-formula-var]")) : [];
      const suffix = vars.find((element) => element.textContent.replace(/[\s\u200b]/g, "") === "-value");
      const probability = vars.find((element) => element.textContent.trim() === "P");
      return { suffix: Boolean(suffix), suffixKey: suffix ? suffix.getAttribute("data-formula-var") : "", probability: Boolean(probability) };
    })()`);
    if (!pValueMarkerState.suffix || pValueMarkerState.suffixKey.indexOf("p-value") === -1) problems.push("formula p-value token missing");
    if (!pValueMarkerState.probability) problems.push("formula probability token missing");

    if (pValueMarkerState.suffix) {
      const groupScrolled = await evaluate(send, `(() => {
        const formula = document.querySelector("#section-1-sub-2 .formula[data-formula-section]");
        if (!formula) return false;
        document.documentElement.style.scrollBehavior = "auto";
        formula.scrollIntoView({ block: "center" });
        return true;
      })()`);
      await sleep(300);
      const groupHovered = groupScrolled && await evaluate(send, `(() => {
        const formula = document.querySelector("#section-1-sub-2 .formula[data-formula-section]");
        if (!formula) return false;
        formula.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
        return true;
      })()`);
      const groupTipReady = groupHovered && await waitFor(send, `Boolean(document.querySelector("#term-tooltip:not([hidden])"))`, 3000);
      const groupTip = await evaluate(send, `(() => {
        const tip = document.querySelector("#term-tooltip:not([hidden])");
        return tip ? tip.textContent.replace(/\s+/g, " ").trim() : "";
      })()`);
      if (!groupTipReady || groupTip.indexOf("p 值") === -1 || groupTip.indexOf("機率") === -1 || groupTip.indexOf("本公式使用的參數") === -1) problems.push("formula group p-value tooltip " + groupTip);
    }

    const previewStarted = await evaluate(send, `(() => {
      const chip = document.querySelector(".stat-exam-chip");
      if (!chip) return false;
      chip.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      return true;
    })()`);
    await sleep(180);
    const previewShown = previewStarted && await evaluate(send, `Boolean(document.querySelector("#stat-exam-preview:not([hidden])"))`);
    const previewHidden = await evaluate(send, `(() => {
      const formula = document.querySelector("#section-1 .formula[data-formula-section]");
      if (!formula) return false;
      formula.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      return true;
    })()`);
    await sleep(60);
    const previewState = await evaluate(send, `(() => {
      const preview = document.querySelector("#stat-exam-preview");
      return { hidden: preview ? preview.hidden : true, text: preview ? preview.textContent.trim() : "" };
    })()`);
    if (!previewShown) problems.push("exam preview did not show");
    if (!previewHidden || !previewState.hidden) problems.push("exam preview did not hide over formula");

    if (!viewport.mobile) {
      events.length = 0;
      await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/statistics-08?section=3&target=section-3-term-8") });
      const deepReady = await waitFor(send, `Boolean(document.querySelector("#section-3 .term-disclosure[open]") && document.querySelector("#section-3-term-8"))`, 4000);
      const deepInView = deepReady && await waitFor(send, `(() => {
        const term = document.querySelector("#section-3-term-8");
        const rect = term ? term.getBoundingClientRect() : null;
        return Boolean(rect && rect.top >= 0 && rect.bottom <= window.innerHeight);
      })()`, 4000);
      const deepState = await evaluate(send, `(() => {
        const term = document.querySelector("#section-3-term-8");
        return { text: term ? term.textContent.replace(/\\s+/g, " ").trim() : "" };
      })()`);
      if (!deepReady) problems.push("term deep link did not open disclosure");
      if (!deepInView || deepState.text.indexOf("MSB") === -1) problems.push("term deep link target " + deepState.text);

      const coverageChecks = [
        { label: "chi-square", chapter: "statistics-08", section: 2, needle: "(O-E)", expected: ["O", "E", "n", "s2"] },
        { label: "anova", chapter: "statistics-08", section: 3, needle: "SSB", expected: ["MSB", "MSW", "SSB", "SSW", "N", "k", "F"] },
        { label: "regression", chapter: "statistics-09", section: 2, needle: "SST=SSR+SSE", expected: ["SST", "SSR", "SSE"] }
      ];
      for (const coverage of coverageChecks) {
        events.length = 0;
        await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/" + coverage.chapter + "?section=" + coverage.section) });
        const formulaReady = await waitFor(send, `Boolean(Array.from(document.querySelectorAll(".formula[data-formula-tooltip]")).find((element) => ((element.querySelector("annotation") || {}).textContent || "").includes(${JSON.stringify(coverage.needle)})))`, 4000);
        await sleep(200);
        const scrolled = formulaReady && await evaluate(send, `(() => {
          const formula = Array.from(document.querySelectorAll(".formula[data-formula-tooltip]")).find((element) => ((element.querySelector("annotation") || {}).textContent || "").includes(${JSON.stringify(coverage.needle)}));
          if (!formula) return false;
          document.documentElement.style.scrollBehavior = "auto";
          formula.scrollIntoView({ block: "center" });
          return true;
        })()`);
        await sleep(300);
        const hovered = scrolled && await evaluate(send, `(() => {
          const formula = Array.from(document.querySelectorAll(".formula[data-formula-tooltip]")).find((element) => ((element.querySelector("annotation") || {}).textContent || "").includes(${JSON.stringify(coverage.needle)}));
          if (!formula) return false;
          formula.click();
          return true;
        })()`);
        const tipReady = hovered && await waitFor(send, `Boolean(document.querySelector("#term-tooltip:not([hidden]) [data-formula-parameter]"))`, 3000);
        const parameters = await evaluate(send, `(() => {
          const tip = document.querySelector("#term-tooltip:not([hidden])");
          return tip ? Array.from(tip.querySelectorAll("[data-formula-parameter]")).map((element) => element.getAttribute("data-formula-parameter")) : [];
        })()`);
        const missing = coverage.expected.filter((symbol) => parameters.indexOf(symbol) === -1);
        if (!tipReady || missing.length) problems.push("formula coverage " + coverage.label + " missing " + missing.join(",") + " rows " + parameters.join(","));
      }

      for (let chapterNumber = 1; chapterNumber <= 12; chapterNumber += 1) {
        events.length = 0;
        const chapterId = "statistics-" + String(chapterNumber).padStart(2, "0");
        await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/" + chapterId) });
        const ready = await waitFor(send, `Boolean(document.querySelector(".chapter-content"))`, 4000);
        await sleep(150);
        const fractionState = await evaluate(send, `(() => {
          const values = [];
          document.querySelectorAll(".chapter-content .katex").forEach((katex) => {
            if (!katex.querySelector(".mfrac")) return;
            const base = parseFloat(getComputedStyle(katex).fontSize) || 1;
            const numerators = Array.from(katex.querySelectorAll(".mfrac .mord")).filter((node) => !node.closest(".msupsub") && !/mtight/.test(node.className));
            if (!numerators.length) return;
            values.push(Math.min.apply(null, numerators.map((node) => (parseFloat(getComputedStyle(node).fontSize) || 0) / base)));
          });
          return { min: values.length ? Math.min.apply(null, values) : 1, count: values.length, overflow: document.documentElement.scrollWidth - window.innerWidth, katexErrors: document.querySelectorAll(".katex-error").length };
        })()`);
        if (!ready || fractionState.min < 0.9 || fractionState.overflow > 1 || fractionState.katexErrors) {
          problems.push("fraction sizes " + chapterId + " min " + fractionState.min + " overflow " + fractionState.overflow + " katex " + fractionState.katexErrors);
        }
      }
    }

    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " statistics terms " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkStatisticsFormulaPage(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/statistics/formulas") });
    const ready = await waitFor(send, `Boolean(document.querySelector("#statistics-formulas .formula-library-table tbody tr"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(250);
    const state = await evaluate(send, `(() => {
      const page = document.querySelector("#statistics-formulas");
      const rows = Array.from(document.querySelectorAll("#statistics-formulas .formula-library-table tbody tr"));
      const links = rows.map((row) => {
        const link = row.querySelector('td[data-label="出處"] a');
        return link ? link.getAttribute("href") || "" : "";
      });
      return {
        toc: document.querySelectorAll(".macro-formula-toc-link").length,
        groups: document.querySelectorAll("#statistics-formulas .formula-library-group").length,
        rows: rows.length,
        sectionLinks: links.filter((href) => href.indexOf("#/chapter/statistics-") === 0 && href.indexOf("?section=") !== -1).length,
        title: page ? page.textContent.includes("第 1–12 章統計公式") : false,
        quickFormulaActive: Boolean(document.querySelector(".subject-quick-nav-formula.is-active")),
        formulaHref: (document.querySelector(".subject-quick-nav-formula") || {}).getAttribute ? document.querySelector(".subject-quick-nav-formula").getAttribute("href") : "",
        derivations: document.querySelectorAll("#statistics-formulas .formula-derivation-trigger").length,
        sampleDerivation: Boolean(document.querySelector('[data-formula-derivation="stat-formula-ols-slope"]')),
        katex: document.querySelectorAll("#statistics-formulas .formula-library-table .katex").length,
        katexErrors: document.querySelectorAll(".katex-error").length,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("formula page not ready");
    if (state.toc !== 12) problems.push("toc " + state.toc);
    if (state.groups !== 12) problems.push("groups " + state.groups);
    if (state.rows !== 152) problems.push("formula rows " + state.rows);
    if (state.sectionLinks !== 152) problems.push("section links " + state.sectionLinks);
    if (!state.title) problems.push("section heading missing");
    if (!state.quickFormulaActive) problems.push("formula quick nav not active");
    if (state.formulaHref !== "#/statistics/formulas") problems.push("formula quick nav href " + state.formulaHref);
    if (state.derivations !== 51) problems.push("derivation triggers " + state.derivations);
    if (!state.sampleDerivation) problems.push("sample derivation trigger missing");
    if (state.katex < 88) problems.push("formula katex " + state.katex);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/statistics-09?section=1") });
    const chapterDerivationReady = await waitFor(send, `Boolean(document.querySelector('[data-formula-derivation="stat-formula-ols-slope"]'))`);
    if (!chapterDerivationReady) problems.push("chapter derivation link missing");
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " statistics formulas " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkStatisticsPractice(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/statistics/practice") });
    const ready = await waitFor(send, `Boolean(document.querySelector(".practice-card .practice-answer"))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(250);
    const state = await evaluate(send, `(() => {
      const page = document.querySelector(".statistics-practice-page");
      const first = document.querySelector(".practice-card .practice-answer");
      if (first) first.open = true;
      const text = first ? first.textContent : "";
      return {
        cards: document.querySelectorAll(".practice-card").length,
        groups: document.querySelectorAll(".practice-group").length,
        details: document.querySelectorAll(".practice-answer").length,
        answerVisible: Boolean(first && first.open),
        hasAnswer: text.includes("答案"),
        hasSteps: text.includes("常見錯誤"),
        notice: page ? page.textContent.includes("本站自編") && page.textContent.includes("不是官方考古題") : false,
        katexErrors: document.querySelectorAll(".katex-error").length,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("practice page not ready");
    if (state.cards !== 152) problems.push("cards " + state.cards);
    if (state.groups !== 12) problems.push("groups " + state.groups);
    if (state.details !== 152) problems.push("details " + state.details);
    if (!state.answerVisible || !state.hasAnswer || !state.hasSteps) problems.push("answer details not expandable");
    if (!state.notice) problems.push("non-official notice missing");
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " statistics practice " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkStatisticsLinks(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/question-groups?subject=investment&chapter=investment-05&q=107Q1-investment-07") });
    const questionReady = await waitFor(send, `Boolean(document.querySelector('.qg-question-chip.is-active'))`);
    await sleep(300);
    const questionState = await evaluate(send, `(() => {
      const panel = document.querySelector(".qg-question-detail:not([hidden])");
      return {
        concepts: panel ? panel.querySelectorAll(".stat-concept-chip").length : 0,
        heading: panel ? panel.textContent.indexOf("統計觀念") !== -1 : false,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    const problems = [];
    if (!questionReady) problems.push("statistics linked question did not open");
    if (questionState.concepts < 1) problems.push("statistics concept chips " + questionState.concepts);
    if (!questionState.heading) problems.push("statistics concept heading missing");
    if (questionState.overflow > 1) problems.push("question overflow " + questionState.overflow);
    if (questionState.katexErrors) problems.push("question katex errors " + questionState.katexErrors);
    const opened = await evaluate(send, `(() => {
      const chip = document.querySelector(".qg-question-detail:not([hidden]) .stat-concept-chip");
      if (!chip) return false;
      chip.click();
      return true;
    })()`);
    const tooltipReady = opened && await waitFor(send, `Boolean(document.querySelector("#stat-concept-tooltip:not([hidden])"))`);
    await sleep(150);
    const tooltipState = await evaluate(send, `(() => {
      const tip = document.querySelector("#stat-concept-tooltip");
      const rect = tip ? tip.getBoundingClientRect() : null;
      return {
        title: tip ? (tip.querySelector("h2") || {}).textContent || "" : "",
        formulas: tip ? tip.querySelectorAll(".katex").length : 0,
        link: tip ? (tip.querySelector(".stat-concept-tooltip-link") || {}).getAttribute ? tip.querySelector(".stat-concept-tooltip-link").getAttribute("href") : "" : "",
        mobile: tip ? tip.classList.contains("is-mobile") : false,
        left: rect ? rect.left : -1,
        right: rect ? rect.right : -1,
        bottom: rect ? rect.bottom : -1,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        katexErrors: document.querySelectorAll(".katex-error").length
      };
    })()`);
    if (!tooltipReady) problems.push("statistics tooltip did not open");
    if (!tooltipState.title) problems.push("statistics tooltip title missing");
    if (tooltipState.formulas < 1) problems.push("statistics tooltip formula missing");
    if (!tooltipState.link || tooltipState.link.indexOf("#/chapter/statistics-") === -1) problems.push("statistics tooltip chapter link missing");
    if (tooltipState.mobile !== viewport.mobile) problems.push("statistics tooltip mobile mode " + tooltipState.mobile);
    if (tooltipState.left < -1 || tooltipState.right > viewport.width + 1) problems.push("statistics tooltip offscreen");
    if (tooltipState.overflow > 1) problems.push("tooltip overflow " + tooltipState.overflow);
    if (tooltipState.katexErrors) problems.push("tooltip katex errors " + tooltipState.katexErrors);
    const chapterHref = tooltipState.link;
    await send("Page.navigate", { url: args.base + "/?v=" + Date.now() + chapterHref });
    const returnReady = await waitFor(send, `Boolean(document.querySelector(".stat-return-bar a"))`);
    await sleep(250);
    const chapterState = await evaluate(send, `(() => ({
      concepts: document.querySelectorAll(".stat-concept-card").length,
      related: document.querySelectorAll(".stat-exam-chip").length,
      chapterEndList: document.querySelectorAll(".stat-related-questions").length,
      formula: document.querySelectorAll(".formula .katex").length,
      examBlock: Boolean(document.querySelector("#chapter-exam-sources")),
      returnHref: (document.querySelector(".stat-return-bar a") || {}).getAttribute ? document.querySelector(".stat-return-bar a").getAttribute("href") : "",
      overflow: document.documentElement.scrollWidth - window.innerWidth,
      katexErrors: document.querySelectorAll(".katex-error").length
    }))()`);
    if (!returnReady) problems.push("statistics return bar missing");
    if (chapterState.concepts < 1) problems.push("statistics chapter concepts missing");
    if (chapterState.related < 1) problems.push("statistics chapter related questions missing");
    if (chapterState.chapterEndList) problems.push("statistics questions still at chapter end");
    if (chapterState.formula < 1) problems.push("statistics chapter formula missing");
    if (chapterState.examBlock) problems.push("statistics chapter exam block should be hidden");
    if (chapterState.returnHref.indexOf("question-groups") === -1) problems.push("statistics return href " + chapterState.returnHref);
    if (chapterState.overflow > 1) problems.push("statistics chapter overflow " + chapterState.overflow);
    if (chapterState.katexErrors) problems.push("statistics chapter katex errors " + chapterState.katexErrors);

    const examChipReady = await evaluate(send, `(() => {
      const chip = document.querySelector(".stat-exam-chip:not(.is-written)");
      if (!chip) return false;
      document.documentElement.style.scrollBehavior = "auto";
      const rect = chip.getBoundingClientRect();
      window.scrollTo(0, rect.top + window.scrollY - window.innerHeight / 2);
      return true;
    })()`);
    await sleep(250);
    if (examChipReady) {
      await evaluate(send, `(() => {
        const chip = document.querySelector(".stat-exam-chip:not(.is-written)");
        if (!chip) return false;
        chip.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
        return true;
      })()`);
    }
    const examPreviewReady = examChipReady && await waitFor(send, `Boolean(document.querySelector("#stat-exam-preview:not([hidden])"))`, 5000);
    const examPreviewState = await evaluate(send, `(() => {
      const preview = document.querySelector("#stat-exam-preview:not([hidden])");
      return {
        text: preview ? preview.textContent : "",
        options: preview ? preview.querySelectorAll(".qg-preview-option").length : 0,
        correct: preview ? preview.querySelectorAll(".qg-preview-option.is-correct").length : 0
      };
    })()`);
    if (!examPreviewReady) problems.push("statistics exam hover preview missing");
    if (examPreviewState.options < 3) problems.push("statistics exam preview options " + examPreviewState.options);
    if (examPreviewState.correct < 1) problems.push("statistics exam preview correct option missing");
    const examOpened = await evaluate(send, `(() => {
      const chip = document.querySelector(".stat-exam-chip:not(.is-written)");
      if (!chip) return false;
      chip.click();
      return true;
    })()`);
    const examDetailReady = examOpened && await waitFor(send, `Boolean(document.querySelector(".stat-exam-detail:not([hidden])"))`, 5000);
    const examDetailState = await evaluate(send, `(() => {
      const detail = document.querySelector(".stat-exam-detail:not([hidden])");
      return {
        answer: Boolean(detail && detail.querySelector(".qg-answer-line")),
        options: detail ? detail.querySelectorAll(".qg-option").length : 0,
        notes: detail ? detail.querySelectorAll(".qg-option-note").length : 0,
        katexErrors: detail ? detail.querySelectorAll(".katex-error").length : 0
      };
    })()`);
    if (!examDetailReady) problems.push("statistics exam detail missing");
    if (!examDetailState.answer) problems.push("statistics exam answer missing");
    if (examDetailState.options < 3) problems.push("statistics exam options " + examDetailState.options);
    if (examDetailState.notes < 1) problems.push("statistics exam option notes missing");
    if (examDetailState.katexErrors) problems.push("statistics exam detail katex errors " + examDetailState.katexErrors);
    await evaluate(send, `document.querySelector(".stat-return-bar a").click()`);
    const returned = await waitFor(send, `Boolean(document.querySelector('.qg-question-chip.is-active[data-qg-question="107Q1-investment-07"]'))`);
    if (!returned) problems.push("statistics return to question failed");
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " statistics links " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkSettingsMenu(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/") });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#settings-toggle")) && Boolean(document.querySelector('[data-theme-option][aria-pressed="true"]'))`);
    await sleep(250);
    const original = await evaluate(send, `({
      theme: document.documentElement.dataset.theme || "light",
      style: document.documentElement.dataset.siteStyle || "apple"
    })`);
    const initial = await evaluate(send, `(() => {
      const toggle = document.querySelector("#settings-toggle");
      return {
        oldTheme: Boolean(document.getElementById("theme-toggle")),
        oldStyle: Boolean(document.getElementById("pele-style-toggle")),
        gear: Boolean(toggle && toggle.querySelector(".settings-icon")),
        controls: toggle ? toggle.getAttribute("aria-controls") : "",
        expanded: toggle ? toggle.getAttribute("aria-expanded") : "",
        hidden: (document.querySelector("#settings-menu") || {}).hidden,
        themeOptions: document.querySelectorAll("[data-theme-option]").length,
        styleOptions: document.querySelectorAll("[data-pele-style-option]").length
      };
    })()`);
    const problems = [];
    if (!ready) problems.push("settings button missing");
    if (initial.oldTheme || initial.oldStyle) problems.push("old theme/style buttons still present");
    if (!initial.gear) problems.push("gear icon missing");
    if (initial.controls !== "settings-menu") problems.push("aria-controls " + initial.controls);
    if (initial.expanded !== "false") problems.push("initial aria-expanded " + initial.expanded);
    if (initial.hidden !== true) problems.push("settings menu initially visible");
    if (initial.themeOptions !== 2) problems.push("theme options " + initial.themeOptions);
    if (initial.styleOptions !== 20) problems.push("style options " + initial.styleOptions);
    await evaluate(send, `document.querySelector("#settings-toggle").click()`);
    await sleep(150);
    const opened = await evaluate(send, `(() => {
      const menu = document.querySelector("#settings-menu");
      const toggle = document.querySelector("#settings-toggle");
      const rect = menu ? menu.getBoundingClientRect() : null;
      return {
        hidden: menu ? menu.hidden : true,
        expanded: toggle ? toggle.getAttribute("aria-expanded") : "",
        rect: rect ? { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom } : null,
        status: (document.querySelector("#settings-current-style") || {}).textContent || "",
        activeTheme: (document.querySelector('[data-theme-option][aria-pressed="true"]') || {}).getAttribute ? document.querySelector('[data-theme-option][aria-pressed="true"]').getAttribute("data-theme-option") : ""
      };
    })()`);
    if (opened.hidden) problems.push("settings menu did not open");
    if (opened.expanded !== "true") problems.push("opened aria-expanded " + opened.expanded);
    if (!opened.rect || opened.rect.left < -1 || opened.rect.right > viewport.width + 1) problems.push("settings menu offscreen");
    if (opened.status.indexOf("目前風格") === -1) problems.push("style status missing");
    if (opened.activeTheme !== original.theme) problems.push("active theme " + opened.activeTheme);
    await evaluate(send, `document.querySelector('[data-theme-option="dark"]').click()`);
    const darkReady = await waitFor(send, `document.documentElement.dataset.theme === "dark" && document.querySelector("#settings-menu").hidden`);
    const darkState = await evaluate(send, `({
      theme: document.documentElement.dataset.theme,
      stored: localStorage.getItem("analyst-theme"),
      light: document.querySelector('[data-theme-option="light"]').getAttribute("aria-pressed"),
      dark: document.querySelector('[data-theme-option="dark"]').getAttribute("aria-pressed"),
      expanded: document.querySelector("#settings-toggle").getAttribute("aria-expanded")
    })`);
    if (!darkReady) problems.push("dark theme did not apply or close menu");
    if (darkState.theme !== "dark" || darkState.stored !== "dark") problems.push("dark theme storage " + darkState.stored);
    if (darkState.light !== "false" || darkState.dark !== "true") problems.push("dark theme pressed states");
    if (darkState.expanded !== "false") problems.push("dark theme aria-expanded " + darkState.expanded);
    await evaluate(send, `document.querySelector("#settings-toggle").click()`);
    await sleep(100);
    await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))`);
    await sleep(100);
    const escaped = await evaluate(send, `({ hidden: document.querySelector("#settings-menu").hidden, expanded: document.querySelector("#settings-toggle").getAttribute("aria-expanded") })`);
    if (!escaped.hidden || escaped.expanded !== "false") problems.push("Escape did not close settings menu");
    await evaluate(send, `document.querySelector("#settings-toggle").click()`);
    await sleep(100);
    await evaluate(send, `document.querySelector('.brand').dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }))`);
    await sleep(100);
    const outside = await evaluate(send, `document.querySelector("#settings-menu").hidden`);
    if (!outside) problems.push("outside click did not close settings menu");
    await evaluate(send, `document.querySelector("#settings-toggle").click()`);
    await sleep(100);
    await evaluate(send, `document.querySelector('[data-pele-style-option="nvidia"]').click()`);
    const styleReady = await waitFor(send, `document.documentElement.dataset.siteStyle === "nvidia" && document.querySelector("#settings-menu").hidden`);
    const styleState = await evaluate(send, `({
      style: document.documentElement.dataset.siteStyle,
      stored: localStorage.getItem("analyst-site-style"),
      status: (document.querySelector("#settings-current-style") || {}).textContent || "",
      active: (document.querySelector('[data-pele-style-option][aria-pressed="true"]') || {}).getAttribute ? document.querySelector('[data-pele-style-option][aria-pressed="true"]').getAttribute("data-pele-style-option") : ""
    })`);
    if (!styleReady) problems.push("style did not apply or close menu");
    if (styleState.style !== "nvidia" || styleState.stored !== "nvidia") problems.push("style storage " + styleState.stored);
    if (styleState.status.indexOf("NVIDIA") === -1) problems.push("style status " + styleState.status);
    if (styleState.active !== "nvidia") problems.push("active style " + styleState.active);
    await evaluate(send, `document.querySelector("#settings-toggle").click()`);
    await sleep(100);
    await evaluate(send, `document.querySelector('[data-pele-style-option="${original.style}"]').click()`);
    await waitFor(send, `document.documentElement.dataset.siteStyle === ${JSON.stringify(original.style)}`);
    await evaluate(send, `(() => {
      document.documentElement.dataset.theme = ${JSON.stringify(original.theme)};
      try { localStorage.setItem("analyst-theme", ${JSON.stringify(original.theme)}); } catch (error) {}
    })()`);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " settings menu " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkQuickNavTooltip(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/subject/macro") });
    const ready = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll(".subject-quick-nav-num").length === 15`);
    await sleep(300);
    const state = await evaluate(send, `new Promise((resolve) => {
      const link = document.querySelectorAll(".subject-quick-nav-num")[4];
      const expected = link ? link.getAttribute("data-tooltip") : "";
      const tip = () => document.getElementById("quick-nav-tooltip");
      const fire = (type, relatedTarget) => link.dispatchEvent(new PointerEvent(type, {
        bubbles: true,
        pointerType: "mouse",
        relatedTarget: relatedTarget || null
      }));
      fire("pointerover");
      setTimeout(() => {
        const early = Boolean(tip() && !tip().hidden);
        setTimeout(() => {
          const node = tip();
          const rect = node ? node.getBoundingClientRect() : null;
          const late = Boolean(node && !node.hidden && node.classList.contains("is-visible"));
          const inViewport = Boolean(rect &&
            rect.left >= 0 && rect.right <= window.innerWidth &&
            rect.top >= 0 && rect.bottom <= window.innerHeight);
          const text = node ? node.textContent : "";
          fire("pointerout", document.body);
          setTimeout(() => {
            resolve({
              expected,
              early,
              late,
              text,
              inViewport,
              hiddenAfter: !tip() || tip().hidden
            });
          }, 150);
        }, 160);
      }, 40);
    })`);
    const problems = [];
    if (!ready) problems.push("subject quick nav not ready");
    if (!state.expected) problems.push("data-tooltip missing");
    if (state.early) problems.push("tooltip shown before 100ms");
    if (!state.late) problems.push("tooltip not shown after 100ms");
    if (state.text !== state.expected) problems.push("tooltip text mismatch");
    if (!state.inViewport) problems.push("tooltip outside viewport");
    if (!state.hiddenAfter) problems.push("tooltip remained after pointerout");
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " quick nav tooltip " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function probeHoverTooltip(send, selector) {
  return evaluate(send, `new Promise((resolve) => {
    const link = document.querySelector(${JSON.stringify(selector)});
    if (!link) {
      resolve({ missing: true });
      return;
    }
    const expected = link.getAttribute("title") || link.getAttribute("data-tooltip") || "";
    const tip = () => document.getElementById("quick-nav-tooltip");
    const fire = (type, relatedTarget) => link.dispatchEvent(new PointerEvent(type, {
      bubbles: true,
      pointerType: "mouse",
      relatedTarget: relatedTarget || null
    }));
    fire("pointerover");
    setTimeout(() => {
      const early = Boolean(tip() && !tip().hidden);
      const titleDuring = link.getAttribute("title");
      setTimeout(() => {
        const node = tip();
        const rect = node ? node.getBoundingClientRect() : null;
        const late = Boolean(node && !node.hidden && node.classList.contains("is-visible"));
        const inViewport = Boolean(rect &&
          rect.left >= 0 && rect.right <= window.innerWidth &&
          rect.top >= 0 && rect.bottom <= window.innerHeight);
        const text = node ? node.textContent : "";
        fire("pointerout", document.body);
        setTimeout(() => {
          resolve({
            expected,
            early,
            late,
            text,
            inViewport,
            titleDuring,
            titleAfter: link.getAttribute("title"),
            dataAfter: link.getAttribute("data-tooltip"),
            hiddenAfter: !tip() || tip().hidden
          });
        }, 80);
      }, 150);
    }, 40);
  })`);
}

function tooltipProbeProblems(label, state) {
  const problems = [];
  if (state.missing) return [label + " missing"];
  if (!state.expected) problems.push(label + " tooltip text missing");
  if (state.early) problems.push(label + " tooltip shown before 100ms");
  if (!state.late) problems.push(label + " tooltip not shown after 100ms");
  if (state.text !== state.expected) problems.push(label + " tooltip text mismatch");
  if (!state.inViewport) problems.push(label + " tooltip outside viewport");
  if (state.titleDuring !== null) problems.push(label + " native title kept during hover");
  if (state.titleAfter !== state.expected) problems.push(label + " title not restored");
  if (state.dataAfter !== null) problems.push(label + " data-tooltip not cleared");
  if (!state.hiddenAfter) problems.push(label + " tooltip remained after pointerout");
  return problems;
}

async function centerTooltipTarget(send, selector) {
  await evaluate(send, `(() => {
    const node = document.querySelector(${JSON.stringify(selector)});
    if (node) node.scrollIntoView({ block: "center", behavior: "instant" });
    return Boolean(node);
  })()`);
  await sleep(350);
}

async function checkHoverTooltipDelay(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false },
    { width: 390, height: 900, mobile: true }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    const problems = [];
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?chapter=investment-17") });
    const choiceReady = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
    if (!choiceReady) problems.push("choice sidebar not ready");
    await sleep(500);
    await centerTooltipTarget(send, "#past-exam-search-results [data-past-open]");
    problems.push.apply(problems, tooltipProbeProblems("choice sidebar", await probeHoverTooltip(send, "#past-exam-search-results [data-past-open]")));

    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams/written?chapter=investment-17") });
    const writtenReady = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#written-search-results [data-written-open]").length === 5`);
    if (!writtenReady) problems.push("written sidebar not ready");
    await sleep(500);
    await centerTooltipTarget(send, "#written-search-results [data-written-open]");
    problems.push.apply(problems, tooltipProbeProblems("written sidebar", await probeHoverTooltip(send, "#written-search-results [data-written-open]")));

    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/investment-17") });
    const chapterReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#chapter-exam-sources .chapter-exam-total"))`);
    if (!chapterReady) problems.push("chapter totals not ready");
    await sleep(500);
    await centerTooltipTarget(send, "#chapter-exam-sources .chapter-exam-total");
    problems.push.apply(problems, tooltipProbeProblems("chapter total", await probeHoverTooltip(send, "#chapter-exam-sources .chapter-exam-total")));

    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " hover tooltip delay " + viewport.width + "px" +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkMockExam(send, events, args) {
  const problems = [];
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false });
  await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?year=115") });
  await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("[data-practice-mock-toggle]"))`);
  await evaluate(send, `(() => { try { localStorage.removeItem("analyst-past-exam-mock-progress-v1"); } catch (error) {} })()`);
  await send("Page.reload", { ignoreCache: true });
  await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("[data-practice-mock-toggle]"))`);
  await evaluate(send, `document.querySelector("[data-practice-mock-toggle]").click()`);
  const ready = await waitFor(send, `document.querySelectorAll("[data-practice-mock-set]").length === 20 && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 35`, 30000);
  if (!ready) problems.push("mock mode not ready");
  const initial = await evaluate(send, `({
    sets: Array.from(document.querySelectorAll("[data-practice-mock-set]")).map((button) => button.textContent.replace(/\\s+/g, " ").trim()),
    sidebar: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
    summary: (document.querySelector("#past-exam-filter-summary") || {}).textContent || "",
    score: (document.querySelector(".past-exam-score") || {}).textContent || "",
    topicsHidden: Boolean(document.querySelector("[data-practice-topics-toggle]") && document.querySelector("[data-practice-topics-toggle]").hidden),
    overview: (() => { const node = document.querySelector(".past-exam-overview"); return node ? getComputedStyle(node).display : ""; })(),
    button: (document.querySelector("[data-practice-mock-toggle]") || {}).textContent || ""
  })`);
  if (initial.sets.length !== 20) problems.push("set count " + initial.sets.length);
  if (initial.sets.some((text) => text.indexOf("35") !== -1)) problems.push("set count label " + initial.sets.join(" | "));
  if (initial.sidebar !== 35) problems.push("sidebar " + initial.sidebar);
  if (initial.summary.indexOf("35/35") === -1 || initial.summary.indexOf("模擬考第 1 場") === -1) problems.push("summary " + initial.summary);
  if (initial.score.indexOf("已答 0 / 35") === -1) problems.push("initial score " + initial.score);
  if (!initial.topicsHidden) problems.push("topics not hidden");
  if (initial.overview !== "none") problems.push("overview " + initial.overview);
  if (initial.button.trim() !== "退出模擬考") problems.push("button " + initial.button.trim());

  const setQuestionIds = [];
  for (let index = 0; index < 20; index += 1) {
    await evaluate(send, `document.querySelectorAll("[data-practice-mock-set]")[${index}].click()`);
    await sleep(150);
    const ids = await evaluate(send, `Array.from(document.querySelectorAll("#past-exam-search-results [data-past-open]")).map((button) => button.dataset.pastOpen)`);
    setQuestionIds.push.apply(setQuestionIds, ids);
  }
  const uniqueIds = new Set(setQuestionIds);
  const typeIds = await evaluate(send, `(() => {
    const types = window.PAST_EXAM_TYPES && window.PAST_EXAM_TYPES.byQuestion ? window.PAST_EXAM_TYPES.byQuestion : null;
    if (!types) return null;
    return ${JSON.stringify(setQuestionIds)}.map((id) => types[id] || "");
  })()`);
  const uniqueTypes = typeIds ? new Set(typeIds) : new Set();
  const typeMapCount = await evaluate(send, `window.PAST_EXAM_TYPES && window.PAST_EXAM_TYPES.byQuestion ? Object.keys(window.PAST_EXAM_TYPES.byQuestion).length : 0`);
  if (typeMapCount !== 7399) problems.push("type map count " + typeMapCount);
  if (setQuestionIds.length !== 700) problems.push("total questions " + setQuestionIds.length);
  if (uniqueIds.size !== 700) problems.push("unique questions " + uniqueIds.size);
  if (!typeIds) problems.push("type map missing");
  else if (uniqueTypes.size !== 700) problems.push("unique types " + uniqueTypes.size);

  await evaluate(send, `document.querySelectorAll("[data-practice-mock-set]")[0].click()`);
  await sleep(200);
  await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "1", code: "Digit1", bubbles: true, cancelable: true }))`);
  await sleep(250);
  const keyboard = await evaluate(send, `({
    progress: (document.querySelector(".past-exam-progress-text") || {}).textContent || "",
    score: (document.querySelector(".past-exam-score") || {}).textContent || "",
    answered: document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-answered").length
  })`);
  if (keyboard.progress.indexOf("2 / 35") === -1) problems.push("keyboard progress " + keyboard.progress);
  if (keyboard.score.indexOf("已答 1 / 35") === -1) problems.push("keyboard score " + keyboard.score);
  if (keyboard.answered !== 1) problems.push("keyboard answered " + keyboard.answered);

  await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowUp", code: "ArrowUp", bubbles: true, cancelable: true }))`);
  await sleep(200);
  const arrowUp = await evaluate(send, `(document.querySelector(".past-exam-progress-text") || {}).textContent || ""`);
  if (arrowUp.indexOf("1 / 35") === -1) problems.push("arrow up " + arrowUp);
  await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "ArrowDown", code: "ArrowDown", bubbles: true, cancelable: true }))`);
  await sleep(200);
  const arrowDown = await evaluate(send, `(document.querySelector(".past-exam-progress-text") || {}).textContent || ""`);
  if (arrowDown.indexOf("2 / 35") === -1) problems.push("arrow down " + arrowDown);

  const wrongLetter = await evaluate(send, `(() => {
    const id = document.querySelector("#past-exam-search-results .past-exam-search-result.is-active") ? document.querySelector("#past-exam-search-results .past-exam-search-result.is-active").dataset.pastOpen : "";
    const data = window.PAST_EXAMS_FULL || window.PAST_EXAMS;
    const question = id && data && Array.isArray(data.questions) ? data.questions.find((item) => item.id === id) : null;
    return question ? ("ABCD".split("").find((letter) => !question.answer.includes(letter)) || "") : "";
  })()`);
  if (wrongLetter) {
    await evaluate(send, `document.querySelector('[data-practice-option="${wrongLetter}"]').click()`);
  } else {
    await evaluate(send, `(() => { const button = document.querySelector("[data-practice-option]"); if (button) button.click(); })()`);
  }
  await sleep(200);
  const selected = await evaluate(send, `({
    score: (document.querySelector(".past-exam-score") || {}).textContent || "",
    answered: document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-answered").length
  })`);
  if (selected.score.indexOf("已答 2 / 35") === -1) problems.push("selected score " + selected.score);
  if (selected.answered !== 2) problems.push("answered sidebar " + selected.answered);

  await evaluate(send, `(() => { const button = document.querySelector("[data-practice-submit]"); if (button) button.click(); })()`);
  await sleep(600);
  const submitted = await evaluate(send, `({
    feedback: Boolean(document.querySelector(".past-exam-feedback")),
    score: (document.querySelector(".past-exam-score") || {}).textContent || ""
  })`);
  if (!submitted.feedback) problems.push("feedback missing");
  if (submitted.score.indexOf("已答 2 / 35") === -1) problems.push("submitted score " + submitted.score);

  const wrongButton = await evaluate(send, `(() => {
    const button = document.querySelector("[data-practice-wrong-open]");
    return button ? { count: Number((button.querySelector("strong") || {}).textContent || 0), text: button.textContent.trim() } : null;
  })()`);
  if (wrongLetter && !wrongButton) problems.push("wrong button missing");
  if (wrongButton && wrongButton.count > 0) {
    await evaluate(send, `document.querySelector("[data-practice-wrong-open]").click()`);
    await sleep(250);
    const wrongView = await evaluate(send, `({
      sidebar: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
      wrongMarks: document.querySelectorAll("#past-exam-search-results .past-exam-search-result.is-wrong").length,
      bar: (document.querySelector(".past-exam-wrong-bar") || {}).textContent || "",
      close: Boolean(document.querySelector("[data-practice-wrong-close]")),
      score: (document.querySelector(".past-exam-score") || {}).textContent || "",
      progress: (document.querySelector(".past-exam-progress-text") || {}).textContent || "",
      barInsideList: Boolean(document.querySelector("#past-exam-search-results .past-exam-wrong-bar")),
      slotBeforeList: (() => {
        const slot = document.querySelector("#past-exam-wrong-slot");
        const list = document.querySelector("#past-exam-search-results");
        return Boolean(slot && list && (slot.compareDocumentPosition(list) & Node.DOCUMENT_POSITION_FOLLOWING));
      })()
    })`);
    if (wrongView.sidebar !== wrongButton.count) problems.push("wrong sidebar " + wrongView.sidebar + " vs " + wrongButton.count);
    if (wrongView.wrongMarks !== wrongButton.count) problems.push("wrong marks " + wrongView.wrongMarks + " vs " + wrongButton.count);
    if (wrongView.bar.indexOf("答錯題目") === -1) problems.push("wrong bar " + wrongView.bar);
    if (!wrongView.close) problems.push("wrong close missing");
    if (wrongView.barInsideList) problems.push("wrong bar inside question list");
    if (!wrongView.slotBeforeList) problems.push("wrong slot not before question list");
    if (wrongView.score.indexOf("已答 " + wrongButton.count + " / " + wrongButton.count) === -1) problems.push("wrong view score " + wrongView.score);
    if (wrongView.score.indexOf("答對 0") === -1) problems.push("wrong view correct count " + wrongView.score);
    if (wrongView.score.indexOf("答錯 " + wrongButton.count) === -1) problems.push("wrong view wrong count " + wrongView.score);
    if (wrongView.progress.indexOf("/ " + wrongButton.count) === -1) problems.push("wrong view progress " + wrongView.progress);
    await evaluate(send, `document.querySelector("[data-practice-wrong-close]").click()`);
    await sleep(250);
    const wrongClosed = await evaluate(send, `({
      sidebar: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
      bar: Boolean(document.querySelector(".past-exam-wrong-bar"))
    })`);
    if (wrongClosed.sidebar !== 35) problems.push("wrong close sidebar " + wrongClosed.sidebar);
    if (wrongClosed.bar) problems.push("wrong bar still visible");
  }

  await evaluate(send, `document.querySelectorAll("[data-practice-mock-set]")[1].click()`);
  await sleep(200);
  const second = await evaluate(send, `({
    sidebar: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
    summary: (document.querySelector("#past-exam-filter-summary") || {}).textContent || "",
    score: (document.querySelector(".past-exam-score") || {}).textContent || "",
    active: (document.querySelector("[data-practice-mock-set].is-active") || {}).textContent || ""
  })`);
  if (second.sidebar !== 35) problems.push("second sidebar " + second.sidebar);
  if (second.summary.indexOf("模擬考第 2 場") === -1) problems.push("second summary " + second.summary);
  if (second.score.indexOf("已答 0 / 35") === -1) problems.push("second score " + second.score);
  if (second.active.indexOf("第 2 場") === -1) problems.push("second active " + second.active);

  await evaluate(send, `document.querySelector('[data-practice-mode="browse"]').click()`);
  await sleep(200);
  const browseClosed = await evaluate(send, `({
    button: (document.querySelector("[data-practice-score-toggle]") || {}).textContent || "",
    visible: Boolean(document.querySelector(".past-exam-score"))
  })`);
  if (browseClosed.button.trim() !== "計分") problems.push("score button " + browseClosed.button.trim());
  if (browseClosed.visible) problems.push("score visible before toggle");
  await evaluate(send, `document.querySelector("[data-practice-score-toggle]").click()`);
  await sleep(200);
  const browseOpen = await evaluate(send, `({
    button: (document.querySelector("[data-practice-score-toggle]") || {}).textContent || "",
    score: (document.querySelector(".past-exam-score") || {}).textContent || ""
  })`);
  if (browseOpen.button.trim() !== "收起計分") problems.push("score button open " + browseOpen.button.trim());
  if (browseOpen.score.indexOf("已答 0 / 35") === -1) problems.push("browse score " + browseOpen.score);

  await evaluate(send, `document.querySelector("[data-practice-mock-toggle]").click()`);
  await sleep(300);
  const exited = await evaluate(send, `({
    sets: document.querySelectorAll("[data-practice-mock-set]").length,
    years: document.querySelectorAll("[data-practice-year]").length,
    sidebar: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
    overview: (() => { const node = document.querySelector(".past-exam-overview"); return node ? getComputedStyle(node).display : ""; })()
  })`);
  if (exited.sets !== 0) problems.push("mock sets after exit " + exited.sets);
  if (exited.years < 9) problems.push("year chips after exit " + exited.years);
  if (exited.sidebar < 1) problems.push("normal sidebar after exit " + exited.sidebar);
  if (exited.overview === "none") problems.push("overview still hidden");

  console.log((problems.length ? "FAIL" : "ok  ") + " mock exam" + (problems.length ? " — " + problems.join("; ") : ""));
  return problems.length ? 1 : 0;
}

async function checkAnswersReset(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    const problems = [];
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?chapter=investment-17") });
    const ready = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    const firstId = await evaluate(send, `document.querySelector("#past-exam-search-results [data-past-open]") ? document.querySelector("#past-exam-search-results [data-past-open]").dataset.pastOpen : ""`);
    if (!ready || !firstId) problems.push("choice scope not ready");
    if (firstId) {
      await evaluate(send, `localStorage.setItem("analyst-past-exam-progress-v1", JSON.stringify({ ${JSON.stringify(firstId)}: "A" }))`);
      await send("Page.reload", { ignoreCache: true });
      await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
      await sleep(200);
      const snapshot = () => evaluate(send, `(() => {
        const button = document.querySelector("[data-practice-answers-reset]");
        const answersButton = document.querySelector("[data-practice-answers-toggle]");
        const actions = document.querySelector(".past-exam-toolbar-actions");
        return {
          button: button ? button.textContent.trim() : "",
          pressed: button ? button.getAttribute("aria-pressed") : "",
          disabled: button ? button.disabled : null,
          score: document.querySelector(".past-exam-score") ? document.querySelector(".past-exam-score").textContent : "",
          selected: Array.from(document.querySelectorAll(".past-exam-option[aria-pressed=true]")).map((node) => node.dataset.practiceOption),
          feedback: Boolean(document.querySelector(".past-exam-feedback")),
          submit: Boolean(document.querySelector("[data-practice-submit]")),
          saved: (() => { try { return localStorage.getItem("analyst-past-exam-progress-v1"); } catch (error) { return ""; } })(),
          actionsRight: actions ? Math.round(actions.getBoundingClientRect().right) : null,
          answersAfterReset: Boolean(button && answersButton && button.nextElementSibling === answersButton),
          answersRight: answersButton ? Math.round(answersButton.getBoundingClientRect().right) : null,
          overflow: document.documentElement.scrollWidth - window.innerWidth
        };
      })()`);
      const initial = await snapshot();
      if (initial.button !== "全部未答") problems.push("initial button " + initial.button);
      if (initial.pressed !== "false" || initial.disabled) problems.push("initial toggle state " + initial.pressed + " / " + initial.disabled);
      if (initial.score.indexOf("已答 1 / 31") === -1) problems.push("initial score " + initial.score);
      if (initial.selected.join(",") !== "A") problems.push("initial selected " + initial.selected.join(","));
      if (!initial.feedback) problems.push("initial answer not revealed");
      if (!initial.answersAfterReset) problems.push("initial answers toggle not right of reset");
      if (initial.answersRight !== initial.actionsRight) problems.push("initial answers toggle not at far right");

      await evaluate(send, `document.querySelector("[data-practice-answers-reset]").click()`);
      await sleep(200);
      const cleared = await snapshot();
      if (cleared.button !== "恢復已答") problems.push("cleared button " + cleared.button);
      if (cleared.pressed !== "true") problems.push("cleared aria-pressed " + cleared.pressed);
      if (cleared.score.indexOf("已答 0 / 31") === -1 || cleared.score.indexOf("答對 0") === -1) problems.push("cleared score " + cleared.score);
      if (cleared.selected.length) problems.push("cleared still selected " + cleared.selected.join(","));
      if (cleared.feedback) problems.push("cleared feedback still visible");
      if (!cleared.submit) problems.push("cleared submit missing");
      if (cleared.saved !== JSON.stringify({ [firstId]: "A" })) problems.push("cleared storage changed " + cleared.saved);

      await evaluate(send, `location.hash = "#/chapter/investment-17"`);
      await waitFor(send, `location.hash === "#/chapter/investment-17" && Boolean(document.querySelector("#chapter-exam-sources .chapter-exam-total"))`);
      await evaluate(send, `location.hash = "#/past-exams?chapter=investment-17"`);
      await waitFor(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
      await sleep(200);
      const afterRoute = await snapshot();
      if (afterRoute.button !== "恢復已答") problems.push("route clear state lost " + afterRoute.button);
      if (afterRoute.score.indexOf("已答 0 / 31") === -1) problems.push("route cleared score " + afterRoute.score);

      await evaluate(send, `document.querySelector("[data-practice-answers-reset]").click()`);
      await sleep(200);
      const restored = await snapshot();
      if (restored.button !== "全部未答") problems.push("restored button " + restored.button);
      if (restored.pressed !== "false") problems.push("restored aria-pressed " + restored.pressed);
      if (restored.score.indexOf("已答 1 / 31") === -1) problems.push("restored score " + restored.score);
      if (restored.selected.join(",") !== "A") problems.push("restored selected " + restored.selected.join(","));
      if (!restored.feedback) problems.push("restored answer not revealed");
      if (!restored.answersAfterReset) problems.push("restored answers toggle not right of reset");
      if (restored.answersRight !== restored.actionsRight) problems.push("restored answers toggle not at far right");
      if (restored.overflow > 1) problems.push("answers reset overflow " + restored.overflow);
    }
    await evaluate(send, `localStorage.removeItem("analyst-past-exam-progress-v1")`);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " answers reset " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkDDMCorrection(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    const problems = [];
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?question=109Q1-investment-31") });
    const ready = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#past-exam-panel [data-practice-option]").length === 4`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    const options = await evaluate(send, `Array.from(document.querySelectorAll("#past-exam-panel [data-practice-option] .past-exam-option-text")).map((node) => node.textContent.trim())`);
    if (!ready) problems.push("DDM question not ready");
    if (!options[1] || options[1] !== "94.66 元") problems.push("option B " + JSON.stringify(options[1]));
    if (options.some(function (text) { return text.indexOf("95.48") !== -1; })) problems.push("old option text remains");

    await evaluate(send, `document.querySelector("[data-practice-submit]").click()`);
    const revealed = await waitFor(send, `Boolean(document.querySelector("#past-exam-panel .past-exam-analysis-summary"))`);
    await sleep(300);
    const state = await evaluate(send, `(() => {
      const panel = document.querySelector("#past-exam-panel");
      const summary = panel ? panel.querySelector(".past-exam-analysis-summary") : null;
      const correct = panel ? panel.querySelector(".past-exam-analysis-list li.is-correct") : null;
      return {
        summaryText: summary ? summary.textContent.replace(/\\s+/g, " ").trim() : "",
        correctText: correct ? correct.textContent.replace(/\\s+/g, " ").trim() : "",
        displayMath: panel ? panel.querySelectorAll(".katex-display").length : 0,
        katexErrors: panel ? panel.querySelectorAll(".katex-error").length : 0,
        summaryScroll: summary ? summary.scrollWidth - summary.clientWidth : 0,
        panelScroll: panel ? panel.scrollWidth - panel.clientWidth : 0,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (!revealed) problems.push("analysis not revealed");
    if (state.summaryText.indexOf("Two-stage DDM") === -1 || state.summaryText.indexOf("94.66") === -1) problems.push("analysis summary " + state.summaryText.slice(0, 120));
    if (state.summaryText.indexOf("95.48") !== -1) problems.push("old analysis value remains");
    if (state.correctText.indexOf("94.66") === -1) problems.push("correct option analysis " + state.correctText);
    if (state.displayMath < 3) problems.push("display math " + state.displayMath);
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (state.summaryScroll > 1 || state.panelScroll > 1) problems.push("analysis overflow " + state.summaryScroll + "/" + state.panelScroll);
    if (state.overflow > 1) problems.push("page overflow " + state.overflow);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " 109Q1 investment DDM " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkQuestionScopeEditor(send, events, args) {
  let failed = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    const problems = [];
    events.length = 0;
    await evaluate(send, `localStorage.removeItem("analyst-past-exam-overrides-v1")`);
    await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?chapter=investment-17") });
    const ready = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll("#past-exam-search-results [data-past-open]").length === 31`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    const firstId = await evaluate(send, `document.querySelector("#past-exam-search-results [data-past-open]") ? document.querySelector("#past-exam-search-results [data-past-open]").dataset.pastOpen : ""`);
    const editedSelector = '#past-exam-search-results [data-past-open="' + firstId + '"]';
    if (!ready || !firstId) problems.push("choice scope not ready");
    if (firstId) {
      await evaluate(send, `document.querySelector("[data-practice-edit-scope]").click()`);
      const opened = await waitFor(send, `Boolean(document.querySelector(".scope-editor-panel"))`);
      await sleep(200);
      const initial = await evaluate(send, `(() => {
        const panel = document.querySelector(".scope-editor-panel");
        const activeChapter = document.querySelector("[data-scope-chapter].is-active");
        const inactiveChapter = document.querySelector("[data-scope-chapter]:not(.is-active)");
        const rect = panel ? panel.getBoundingClientRect() : null;
        return {
          subjectButtons: document.querySelectorAll("[data-scope-subject]").length,
          label: document.querySelector(".scope-editor-label") ? document.querySelector(".scope-editor-label").textContent.trim() : "",
          chapterCount: document.querySelectorAll("[data-scope-chapter]").length,
          activeChapter: activeChapter ? activeChapter.dataset.scopeChapter : "",
          chapterBg: Boolean(activeChapter && inactiveChapter && getComputedStyle(activeChapter).backgroundColor !== getComputedStyle(inactiveChapter).backgroundColor),
          home: Boolean(document.querySelector(".scope-editor-chapters .subject-quick-nav-home")),
          save: Boolean(document.querySelector("[data-scope-save]")),
          cancel: Boolean(document.querySelector("[data-scope-cancel]")),
          role: panel ? panel.getAttribute("role") : "",
          modal: panel ? panel.getAttribute("aria-modal") : "",
          bodyLocked: document.body.classList.contains("scope-editor-open"),
          focused: document.activeElement === panel,
          inViewport: Boolean(rect && rect.left >= 0 && rect.right <= window.innerWidth && rect.top >= 0 && rect.bottom <= window.innerHeight),
          overflow: document.documentElement.scrollWidth - window.innerWidth
        };
      })()`);
      if (!opened) problems.push("scope editor not open");
      if (initial.subjectButtons) problems.push("subject buttons still present " + initial.subjectButtons);
      if (initial.label !== "投資學") problems.push("subject label " + initial.label);
      if (initial.chapterCount !== 16) problems.push("investment chapter count " + initial.chapterCount);
      if (initial.activeChapter !== "investment-17") problems.push("active chapter " + initial.activeChapter);
      if (!initial.chapterBg) problems.push("active chapter has no background");
      if (initial.home) problems.push("chapter home button visible");
      if (!initial.save || !initial.cancel) problems.push("save/cancel missing");
      if (initial.role !== "dialog" || initial.modal !== "true") problems.push("dialog semantics " + initial.role + " / " + initial.modal);
      if (!initial.bodyLocked) problems.push("body not locked");
      if (!initial.focused) problems.push("dialog not focused");
      if (!initial.inViewport) problems.push("dialog outside viewport");
      if (initial.overflow > 1) problems.push("dialog overflow " + initial.overflow);

      await evaluate(send, `document.querySelector('[data-scope-chapter="investment-05"]').click()`);
      await evaluate(send, `document.querySelector("[data-scope-save]").click()`);
      const closed = await waitFor(send, `!document.querySelector(".scope-editor-panel") && !document.body.classList.contains("scope-editor-open")`);
      await sleep(500);
      const saved = await evaluate(send, `({
        count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
        editedVisible: Boolean(document.querySelector(${JSON.stringify(editedSelector)})),
        override: (() => { try { return JSON.parse(localStorage.getItem("analyst-past-exam-overrides-v1") || "null"); } catch (error) { return null; } })()
      })`);
      if (!closed) problems.push("scope editor did not close after save");
      if (saved.count !== 30) problems.push("old chapter count " + saved.count);
      if (saved.editedVisible) problems.push("edited question still in old chapter");
      if (!saved.override || !saved.override[firstId] || saved.override[firstId].chapterId !== "investment-05" || Object.prototype.hasOwnProperty.call(saved.override[firstId], "subject")) {
        problems.push("override not saved " + JSON.stringify(saved.override));
      }

      await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?chapter=investment-05") });
      const movedReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(editedSelector)}))`);
      const moved = await evaluate(send, `({
        meta: document.querySelector(${JSON.stringify(editedSelector)}) ? document.querySelector(${JSON.stringify(editedSelector)}).title : "",
        origin: document.querySelector("#past-exam-panel .past-exam-origin") ? document.querySelector("#past-exam-panel .past-exam-origin").textContent.replace(/\\s+/g, " ").trim() : ""
      })`);
      if (!movedReady) problems.push("edited question missing from new chapter");
      if (moved.meta.indexOf("投資學") === -1 || moved.meta.indexOf("CAPM") === -1) problems.push("moved meta " + moved.meta);

      await send("Page.reload", { ignoreCache: true });
      const reloadedReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(editedSelector)}))`);
      if (!reloadedReady) problems.push("override did not persist after reload");

      await evaluate(send, `document.querySelector(${JSON.stringify(editedSelector)}).click()`);
      await sleep(200);
      await evaluate(send, `document.querySelector("[data-practice-edit-scope]").click()`);
      await waitFor(send, `Boolean(document.querySelector(".scope-editor-panel"))`);
      const reopened = await evaluate(send, `({
        label: document.querySelector(".scope-editor-label") ? document.querySelector(".scope-editor-label").textContent.trim() : "",
        chapter: document.querySelector("[data-scope-chapter].is-active") ? document.querySelector("[data-scope-chapter].is-active").dataset.scopeChapter : ""
      })`);
      if (reopened.label !== "投資學" || reopened.chapter !== "investment-05") problems.push("reopened scope " + reopened.label + " / " + reopened.chapter);

      await evaluate(send, `document.querySelector('[data-scope-chapter="investment-03"]').click()`);
      await evaluate(send, `document.querySelector("[data-scope-cancel]").click()`);
      const cancelled = await waitFor(send, `!document.querySelector(".scope-editor-panel")`);
      const afterCancel = await evaluate(send, `(() => { try { return JSON.parse(localStorage.getItem("analyst-past-exam-overrides-v1") || "null"); } catch (error) { return null; } })()`);
      if (!cancelled) problems.push("cancel did not close dialog");
      if (!afterCancel || !afterCancel[firstId] || afterCancel[firstId].chapterId !== "investment-05") problems.push("cancel changed override " + JSON.stringify(afterCancel));

      await evaluate(send, `document.querySelector("[data-practice-edit-scope]").click()`);
      await waitFor(send, `Boolean(document.querySelector(".scope-editor-panel"))`);
      await evaluate(send, `document.querySelector('[data-scope-chapter="investment-17"]').click()`);
      await evaluate(send, `document.querySelector("[data-scope-save]").click()`);
      await waitFor(send, `!document.querySelector(".scope-editor-panel")`);
      const restoredStorage = await evaluate(send, `localStorage.getItem("analyst-past-exam-overrides-v1")`);
      if (restoredStorage !== null) problems.push("override key not removed " + restoredStorage);

      await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?chapter=investment-17") });
      const restoredReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(editedSelector)}))`);
      const restoredCount = await evaluate(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]").length`);
      if (!restoredReady) problems.push("question did not return to original chapter");
      if (restoredCount !== 31) problems.push("restored chapter count " + restoredCount);
    }
    await evaluate(send, `localStorage.removeItem("analyst-past-exam-overrides-v1")`);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " question scope editor " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failed;
}

async function checkFormulaDerivations(send, events, args) {
  const pages = [
    { hash: "/#/macro/formulas", label: "macro", triggers: 21, sample: "macro-01.gini", steps: 4, title: "吉尼係數" },
    { hash: "/#/investment/chapter-formulas", label: "investment", triggers: 42, sample: "investment-05.correlation", steps: 4, title: "單因子模型" },
    { hash: "/#/statistics/formulas", label: "statistics", triggers: 51, sample: "stat-formula-ols-slope", steps: 4, title: "OLS 斜率" }
  ];
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    for (const page of pages) {
      events.length = 0;
      await send("Page.navigate", { url: urlFor(args.base, page.hash) });
      const ready = await waitFor(send, `document.readyState === "complete" && document.querySelectorAll(".formula-derivation-trigger").length === ${page.triggers}`);
      await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
      await sleep(200);
      const pageState = await evaluate(send, `({
        triggers: document.querySelectorAll(".formula-derivation-trigger").length,
        hints: document.querySelectorAll(".formula-derivation-hint").length,
        sample: Boolean(document.querySelector('[data-formula-derivation="${page.sample}"]')),
        katexErrors: document.querySelectorAll(".katex-error").length,
        fractionScale: (() => {
          const fraction = document.querySelector(".formula-library-table .mfrac");
          const katex = fraction ? fraction.closest(".katex") : null;
          const part = fraction ? fraction.querySelector(".mord") : null;
          if (!katex || !part) return null;
          const base = parseFloat(getComputedStyle(katex).fontSize);
          const size = parseFloat(getComputedStyle(part).fontSize);
          return base > 0 ? size / base : null;
        })(),
        overflow: document.documentElement.scrollWidth - window.innerWidth
      })`);
      const problems = [];
      if (!ready) problems.push("triggers " + pageState.triggers + " != " + page.triggers);
      if (pageState.hints !== page.triggers) problems.push("hints " + pageState.hints + " != " + page.triggers);
      if (!pageState.sample) problems.push("sample trigger missing");
      if (pageState.katexErrors) problems.push("katex errors " + pageState.katexErrors);
      if (pageState.fractionScale != null && pageState.fractionScale < 0.9) problems.push("fraction scale " + pageState.fractionScale.toFixed(2));
      if (pageState.overflow > 1) problems.push("overflow " + pageState.overflow);

      const opened = await evaluate(send, `(() => {
        const trigger = document.querySelector('[data-formula-derivation="${page.sample}"]');
        if (!trigger) return false;
        trigger.click();
        return true;
      })()`);
      const modalReady = opened && await waitFor(send, `Boolean(document.querySelector(".formula-derivation-modal") && !document.querySelector(".formula-derivation-modal").hidden)`);
      const modalState = await evaluate(send, `(() => {
        const modal = document.querySelector(".formula-derivation-modal");
        const dialog = modal ? modal.querySelector(".formula-derivation-dialog") : null;
        return {
          title: (document.querySelector("#formula-derivation-title") || {}).textContent || "",
          steps: modal ? modal.querySelectorAll(".formula-derivation-step").length : 0,
          katex: modal ? modal.querySelectorAll(".katex").length : 0,
          katexErrors: modal ? modal.querySelectorAll(".katex-error").length : 0,
          result: Boolean(modal && modal.querySelector(".formula-derivation-result .katex")),
          overflow: document.documentElement.scrollWidth - window.innerWidth,
          dialogOverflow: dialog ? dialog.scrollWidth - dialog.clientWidth : 0,
          bodyOverflow: getComputedStyle(document.body).overflow,
          focusInside: Boolean(dialog && dialog.contains(document.activeElement))
        };
      })()`);
      if (!modalReady) problems.push("modal did not open");
      if (modalState.title.indexOf(page.title) === -1) problems.push("title " + modalState.title);
      if (modalState.steps !== page.steps) problems.push("steps " + modalState.steps + " != " + page.steps);
      if (!modalState.result) problems.push("result missing");
      if (modalState.katex < 6) problems.push("modal katex " + modalState.katex);
      if (modalState.katexErrors) problems.push("modal katex errors " + modalState.katexErrors);
      if (modalState.overflow > 1) problems.push("modal page overflow " + modalState.overflow);
      if (modalState.dialogOverflow > 1) problems.push("dialog overflow " + modalState.dialogOverflow);
      if (modalState.bodyOverflow !== "hidden") problems.push("body overflow " + modalState.bodyOverflow);
      if (!modalState.focusInside) problems.push("modal focus not inside");

      const dialogCenter = await evaluate(send, `(() => {
        const dialog = document.querySelector(".formula-derivation-dialog");
        if (!dialog) return null;
        const rect = dialog.getBoundingClientRect();
        return { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
      })()`);
      if (!dialogCenter) {
        problems.push("dialog missing before scroll");
      } else {
        await send("Input.dispatchMouseEvent", { type: "mouseWheel", x: dialogCenter.x, y: dialogCenter.y, deltaX: 0, deltaY: 160 });
        await sleep(150);
        const scrollState = await evaluate(send, `(() => {
          const dialog = document.querySelector(".formula-derivation-dialog");
          return {
            outline: getComputedStyle(dialog).outlineStyle,
            focusVisible: dialog.matches(":focus-visible"),
            scrollTop: dialog.scrollTop
          };
        })()`);
        if (scrollState.outline !== "none") problems.push("focus outline appears while scrolling");
        if (scrollState.focusVisible && scrollState.outline !== "none") problems.push("focus visible ring while scrolling");
      }

      await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))`);
      await sleep(150);
      const closed = await evaluate(send, `(() => {
        const modal = document.querySelector(".formula-derivation-modal");
        const trigger = document.querySelector('[data-formula-derivation="${page.sample}"]');
        return {
          hidden: Boolean(modal && modal.hidden),
          focusReturned: Boolean(trigger && document.activeElement === trigger),
          bodyOverflow: getComputedStyle(document.body).overflow
        };
      })()`);
      if (!closed.hidden) problems.push("escape did not close");
      if (!closed.focusReturned) problems.push("focus did not return");
      if (closed.bodyOverflow !== "visible") problems.push("body overflow after close " + closed.bodyOverflow);

      await evaluate(send, `document.querySelector('[data-formula-derivation="${page.sample}"]').click()`);
      await waitFor(send, `Boolean(document.querySelector(".formula-derivation-modal") && !document.querySelector(".formula-derivation-modal").hidden)`);
      await evaluate(send, `document.querySelector(".formula-derivation-backdrop").click()`);
      await sleep(150);
      const backdropClosed = await evaluate(send, `Boolean(document.querySelector(".formula-derivation-modal") && document.querySelector(".formula-derivation-modal").hidden)`);
      if (!backdropClosed) problems.push("backdrop did not close");

      const errors = events
        .filter((event) => event.method === "Runtime.exceptionThrown")
        .map((event) => event.params.exceptionDetails.text)
        .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => event.params.entry.text || ""));
      if (errors.length) problems.push("console errors: " + errors.join(" | "));
      if (problems.length) failures += 1;
      console.log((problems.length ? "FAIL" : "ok  ") + " formula derivations " + page.label + " " + viewport.width + "px " + viewport.theme +
        (problems.length ? " — " + problems.join("; ") : " (" + page.triggers + " triggers)"));
    }
  }
  return failures + await checkFormulaDerivationReferences(send, events, args);
}

async function checkFormulaDerivationReferences(send, events, args) {
  let failures = 0;
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });

    // 章節正文：Gordon 公式以「本節推導」chip 呈現，modal 內要先列無窮等比級數。
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/investment-08?section=4") });
    const chapterReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-formula-derivation="equity.gordon"]'))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(200);
    const chapterState = await evaluate(send, `({
      chips: document.querySelectorAll(".formula-derivation-chip").length,
      gordon: Boolean(document.querySelector('[data-formula-derivation="equity.gordon"]')),
      growth: Boolean(document.querySelector('[data-formula-derivation="investment-08.growth-inputs"]')),
      katexErrors: document.querySelectorAll(".katex-error").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    const chapterProblems = [];
    if (!chapterReady) chapterProblems.push("Gordon chip missing");
    if (!chapterState.gordon) chapterProblems.push("equity.gordon trigger missing");
    if (!chapterState.growth) chapterProblems.push("growth-inputs trigger missing");
    if (chapterState.katexErrors) chapterProblems.push("katex errors " + chapterState.katexErrors);
    if (chapterState.overflow > 1) chapterProblems.push("overflow " + chapterState.overflow);

    await evaluate(send, `document.querySelector('[data-formula-derivation="equity.gordon"]').click()`);
    const gordonReady = await waitFor(send, `Boolean(document.querySelector(".formula-derivation-modal") && !document.querySelector(".formula-derivation-modal").hidden)`);
    const gordonState = await evaluate(send, `(() => {
      const modal = document.querySelector(".formula-derivation-modal");
      const dialog = modal ? modal.querySelector(".formula-derivation-dialog") : null;
      return {
        title: (document.querySelector("#formula-derivation-title") || {}).textContent || "",
        steps: modal ? modal.querySelectorAll(".formula-derivation-steps > .formula-derivation-step").length : 0,
        references: modal ? modal.querySelectorAll(".formula-reference-card").length : 0,
        referenceTitle: (modal && modal.querySelector(".formula-reference-card h3") ? modal.querySelector(".formula-reference-card h3").textContent : ""),
        referenceSteps: modal ? modal.querySelectorAll(".formula-reference-steps .formula-derivation-step").length : 0,
        katexErrors: modal ? modal.querySelectorAll(".katex-error").length : 0,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        dialogOverflow: dialog ? dialog.scrollWidth - dialog.clientWidth : 0
      };
    })()`);
    if (!gordonReady) chapterProblems.push("Gordon modal did not open");
    if (gordonState.title.indexOf("Gordon") === -1) chapterProblems.push("Gordon title " + gordonState.title);
    if (gordonState.steps !== 11) chapterProblems.push("Gordon steps " + gordonState.steps + " != 11");
    if (gordonState.references !== 1) chapterProblems.push("Gordon references " + gordonState.references + " != 1");
    if (gordonState.referenceTitle.indexOf("無窮等比級數") === -1) chapterProblems.push("reference title " + gordonState.referenceTitle);
    if (gordonState.referenceSteps !== 5) chapterProblems.push("reference steps " + gordonState.referenceSteps + " != 5");
    if (gordonState.katexErrors) chapterProblems.push("modal katex errors " + gordonState.katexErrors);
    if (gordonState.overflow > 1) chapterProblems.push("modal page overflow " + gordonState.overflow);
    if (gordonState.dialogOverflow > 1) chapterProblems.push("modal dialog overflow " + gordonState.dialogOverflow);
    await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))`);
    await sleep(150);

    // 表格型章節也要有本節推導入口（investment-17 第 2 單元沒有 formula 區塊）。
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/chapter/investment-17?section=2") });
    const tableReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('#section-2 .section-derivation-links'))`);
    const tableState = await evaluate(send, `({
      sharpe: Boolean(document.querySelector('#section-2 [data-formula-derivation="sharpe-ratio"]')),
      jensen: Boolean(document.querySelector('#section-2 [data-formula-derivation="jensen-alpha"]')),
      katexErrors: document.querySelectorAll(".katex-error").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    if (!tableReady) chapterProblems.push("table-only derivation links missing");
    if (!tableState.sharpe) chapterProblems.push("sharpe trigger missing");
    if (!tableState.jensen) chapterProblems.push("jensen trigger missing");
    if (tableState.katexErrors) chapterProblems.push("table-only katex errors " + tableState.katexErrors);
    if (tableState.overflow > 1) chapterProblems.push("table-only overflow " + tableState.overflow);

    // 先備公式可開啟、可返回：以總體乘數推導引用均衡所得為例。
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/macro/formulas") });
    const macroReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-formula-derivation="macro-03.multipliers"]'))`);
    await evaluate(send, `document.querySelector('[data-formula-derivation="macro-03.multipliers"]').click()`);
    await waitFor(send, `Boolean(document.querySelector(".formula-derivation-modal") && !document.querySelector(".formula-derivation-modal").hidden)`);
    const referenceState = await evaluate(send, `(() => {
      const modal = document.querySelector(".formula-derivation-modal");
      return {
        references: modal ? modal.querySelectorAll(".formula-reference-card").length : 0,
        openButtons: modal ? modal.querySelectorAll(".formula-reference-open").length : 0,
        referenceTitle: (modal && modal.querySelector(".formula-reference-card h3") ? modal.querySelector(".formula-reference-card h3").textContent : "")
      };
    })()`);
    if (!macroReady) chapterProblems.push("macro multipliers trigger missing");
    if (referenceState.references !== 1) chapterProblems.push("macro references " + referenceState.references + " != 1");
    if (referenceState.openButtons !== 1) chapterProblems.push("macro reference open buttons " + referenceState.openButtons + " != 1");
    if (referenceState.referenceTitle.indexOf("均衡所得") === -1) chapterProblems.push("macro reference title " + referenceState.referenceTitle);
    const referenceOpened = await evaluate(send, `(() => {
      const button = document.querySelector(".formula-reference-open");
      if (!button) return false;
      button.click();
      return true;
    })()`);
    await sleep(250);
    const backState = await evaluate(send, `(() => {
      const modal = document.querySelector(".formula-derivation-modal");
      const back = modal ? modal.querySelector(".formula-derivation-back") : null;
      return {
        title: (document.querySelector("#formula-derivation-title") || {}).textContent || "",
        backVisible: Boolean(back && !back.hidden),
        steps: modal ? modal.querySelectorAll(".formula-derivation-steps > .formula-derivation-step").length : 0
      };
    })()`);
    if (!referenceOpened) chapterProblems.push("reference button did not open");
    if (!backState.backVisible) chapterProblems.push("reference back button hidden");
    if (backState.title.indexOf("均衡所得") === -1) chapterProblems.push("reference title after open " + backState.title);
    if (backState.steps !== 4) chapterProblems.push("reference steps " + backState.steps + " != 4");
    await evaluate(send, `document.querySelector(".formula-derivation-back").click()`);
    await sleep(250);
    const returnedState = await evaluate(send, `(() => {
      const modal = document.querySelector(".formula-derivation-modal");
      const back = modal ? modal.querySelector(".formula-derivation-back") : null;
      return {
        title: (document.querySelector("#formula-derivation-title") || {}).textContent || "",
        backHidden: Boolean(!back || back.hidden)
      };
    })()`);
    if (returnedState.title.indexOf("乘數") === -1) chapterProblems.push("back title " + returnedState.title);
    if (!returnedState.backHidden) chapterProblems.push("back button still visible");
    await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))`);
    await sleep(150);

    // 主題公式總表與技術指標頁：有推導的公式也要能點。
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/investment/formulas") });
    const coreReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-formula-derivation="tvm.pv"]'))`);
    const coreState = await evaluate(send, `({
      triggers: document.querySelectorAll(".formula-derivation-trigger").length,
      ratioTriggers: document.querySelectorAll("#ratio-formulas .formula-derivation-trigger").length,
      optionTriggers: document.querySelectorAll(".option-formulas .formula-derivation-trigger").length,
      tvm: Boolean(document.querySelector('[data-formula-derivation="tvm.pv"]')),
      bond: Boolean(document.querySelector('[data-formula-derivation="bond.price"]')),
      option: Boolean(document.querySelector('[data-formula-derivation="option.put-call-parity"]')),
      optionFractionScale: (() => {
        const fraction = document.querySelector(".option-formulas .mfrac");
        const katex = fraction ? fraction.closest(".katex") : null;
        const part = fraction ? fraction.querySelector(".mord") : null;
        if (!katex || !part) return null;
        const base = parseFloat(getComputedStyle(katex).fontSize);
        const size = parseFloat(getComputedStyle(part).fontSize);
        return base > 0 ? size / base : null;
      })(),
      katexErrors: document.querySelectorAll(".katex-error").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    if (!coreReady) chapterProblems.push("core formula trigger missing");
    if (coreState.triggers < 40) chapterProblems.push("core triggers " + coreState.triggers + " < 40");
    if (coreState.ratioTriggers < 3) chapterProblems.push("ratio triggers " + coreState.ratioTriggers + " < 3");
    if (coreState.optionTriggers < 7) chapterProblems.push("option triggers " + coreState.optionTriggers + " < 7");
    if (!coreState.tvm) chapterProblems.push("tvm.pv trigger missing");
    if (!coreState.bond) chapterProblems.push("bond.price trigger missing");
    if (!coreState.option) chapterProblems.push("option put-call parity trigger missing");
    if (coreState.optionFractionScale != null && coreState.optionFractionScale < 0.9) chapterProblems.push("option fraction scale " + coreState.optionFractionScale.toFixed(2));
    if (coreState.katexErrors) chapterProblems.push("core katex errors " + coreState.katexErrors);
    if (coreState.overflow > 1) chapterProblems.push("core overflow " + coreState.overflow);

    await evaluate(send, `document.querySelector('[data-formula-derivation="option.put-call-parity"]').click()`);
    await sleep(250);
    const optionModalState = await evaluate(send, `(() => {
      const modal = document.querySelector(".formula-derivation-modal");
      return {
        title: (document.querySelector("#formula-derivation-title") || {}).textContent || "",
        steps: modal ? modal.querySelectorAll(".formula-derivation-steps > .formula-derivation-step").length : 0,
        katexErrors: modal ? modal.querySelectorAll(".katex-error").length : 0
      };
    })()`);
    if (optionModalState.title.indexOf("買賣權平價") === -1) chapterProblems.push("option modal title " + optionModalState.title);
    if (optionModalState.steps !== 3) chapterProblems.push("option modal steps " + optionModalState.steps + " != 3");
    if (optionModalState.katexErrors) chapterProblems.push("option modal katex errors " + optionModalState.katexErrors);
    await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))`);
    await sleep(150);

    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/investment/technical") });
    const technicalReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector('[data-formula-derivation="technical.ema"]'))`);
    const technicalState = await evaluate(send, `({
      triggers: document.querySelectorAll(".formula-derivation-trigger").length,
      ema: Boolean(document.querySelector('[data-formula-derivation="technical.ema"]')),
      katexErrors: document.querySelectorAll(".katex-error").length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    if (!technicalReady) chapterProblems.push("technical EMA trigger missing");
    if (technicalState.triggers < 1) chapterProblems.push("technical triggers " + technicalState.triggers);
    if (technicalState.katexErrors) chapterProblems.push("technical katex errors " + technicalState.katexErrors);
    if (technicalState.overflow > 1) chapterProblems.push("technical overflow " + technicalState.overflow);

    const errors = events
      .filter((event) => event.method === "Runtime.exceptionThrown")
      .map((event) => event.params.exceptionDetails.text)
      .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => event.params.entry.text || ""));
    if (errors.length) chapterProblems.push("console errors: " + errors.join(" | "));
    if (chapterProblems.length) failures += 1;
    console.log((chapterProblems.length ? "FAIL" : "ok  ") + " formula references " + viewport.width + "px " + viewport.theme +
      (chapterProblems.length ? " — " + chapterProblems.join("; ") : ""));
  }
  return failures;
}

async function checkQuestionGroups(send, events, args) {
  let failures = 0;
  const subjects = ["macro", "investment", "accounting", "law", "futures-law", "futures-risk", "futures-derivatives"];
  for (const viewport of [
    { width: 1280, height: 1000, mobile: false, theme: "light" },
    { width: 390, height: 900, mobile: true, theme: "dark" }
  ]) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    await evaluate(send, `try { localStorage.removeItem("analyst-question-group-overrides-v1"); } catch (error) {}`);
    const problems = [];
    for (const subject of subjects) {
      events.length = 0;
      await send("Page.navigate", { url: urlFor(args.base, "/#/question-groups?subject=" + subject) });
      const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(".qg-page"))`);
      await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
      await sleep(150);
      const state = await evaluate(send, `(() => {
        const page = document.querySelector(".qg-page");
        return {
          subject: page ? page.getAttribute("data-qg-subject") : "",
          assigned: page ? Number(page.getAttribute("data-qg-assigned")) : -1,
          total: page ? Number(page.getAttribute("data-qg-total")) : -2,
          tabs: document.querySelectorAll(".qg-subject-tab").length,
          chapters: document.querySelectorAll(".qg-chapter").length,
          groups: document.querySelectorAll(".qg-group").length,
          katexErrors: document.querySelectorAll(".katex-error").length,
          overflow: document.documentElement.scrollWidth - window.innerWidth
        };
      })()`);
      if (!ready) problems.push(subject + " page did not load");
      if (state.subject !== subject) problems.push(subject + " active subject " + state.subject);
      if (state.assigned !== state.total) problems.push(subject + " assigned " + state.assigned + " != " + state.total);
      if (state.tabs !== 7) problems.push(subject + " tabs " + state.tabs);
      if (state.chapters < 10) problems.push(subject + " chapters " + state.chapters);
      if (state.groups < 10) problems.push(subject + " groups " + state.groups);
      if (state.katexErrors) problems.push(subject + " katex errors " + state.katexErrors);
      if (state.overflow > 1) problems.push(subject + " overflow " + state.overflow);
      const errors = events
        .filter((event) => event.method === "Runtime.exceptionThrown")
        .map((event) => event.params.exceptionDetails.text)
        .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => event.params.entry.text || ""));
      if (errors.length) problems.push(subject + " console errors: " + errors.join(" | "));
    }

    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/question-groups?subject=macro&chapter=__special__") });
    const specialReady = await waitFor(send, `Boolean(document.querySelector('.qg-special[open]'))`);
    await sleep(250);
    const specialState = await evaluate(send, `(() => {
      const special = document.querySelector(".qg-special");
      const firstChapter = document.querySelector('.qg-chapter[data-qg-chapter="macro-01"]');
      return {
        open: Boolean(special && special.open),
        title: special ? special.querySelector(".qg-chapter-title").textContent : "",
        groupLabel: special && special.querySelector(".qg-group") ? special.querySelector(".qg-group").getAttribute("data-qg-group-label") : "",
        before: Boolean(special && firstChapter && (special.compareDocumentPosition(firstChapter) & Node.DOCUMENT_POSITION_FOLLOWING)),
        assigned: Number((document.querySelector(".qg-page") || {}).getAttribute ? document.querySelector(".qg-page").getAttribute("data-qg-assigned") : -1),
        total: Number((document.querySelector(".qg-page") || {}).getAttribute ? document.querySelector(".qg-page").getAttribute("data-qg-total") : -2),
        katexErrors: document.querySelectorAll(".katex-error").length,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    await evaluate(send, `(() => {
      const group = document.querySelector(".qg-special .qg-group");
      if (!group) return;
      group.open = true;
      group.dispatchEvent(new Event("toggle", { bubbles: true }));
    })()`);
    await sleep(250);
    const specialQuestions = await evaluate(send, `(() => {
      const group = document.querySelector(".qg-special .qg-group");
      const ids = ["107Q3-macro-18", "111Q2-macro-03", "113Q1-macro-13"];
      return {
        chips: group ? group.querySelectorAll(".qg-question-chip").length : 0,
        lucas: Boolean(group && group.querySelector('[data-qg-question="107Q3-macro-18"]')),
        jamaica: Boolean(group && group.querySelector('[data-qg-question="111Q2-macro-03"]')),
        maastricht: Boolean(group && group.querySelector('[data-qg-question="113Q1-macro-13"]')),
        missing: ids.filter((id) => !group || !group.querySelector('[data-qg-question="' + id + '"]'))
      };
    })()`);
    if (!specialReady || !specialState.open) problems.push("macro special group not open");
    if (specialState.title.indexOf("學派") === -1) problems.push("macro special title " + specialState.title);
    if (specialState.groupLabel !== "專有學派名詞及代表人物事件") problems.push("macro special group label " + specialState.groupLabel);
    if (!specialState.before) problems.push("macro special group not before chapter 1");
    if (specialState.assigned !== specialState.total) problems.push("macro special assigned " + specialState.assigned + " != " + specialState.total);
    if (specialQuestions.chips < 40) problems.push("macro special chips " + specialQuestions.chips);
    if (!specialQuestions.lucas || !specialQuestions.jamaica || !specialQuestions.maastricht) problems.push("macro special missing " + specialQuestions.missing.join(","));
    if (specialState.katexErrors) problems.push("macro special katex errors " + specialState.katexErrors);
    if (specialState.overflow > 1) problems.push("macro special overflow " + specialState.overflow);

    const searchState = await evaluate(send, `(() => {
      return {
        input: Boolean(document.querySelector("[data-qg-search]")),
        exportButtons: document.querySelectorAll("[data-qg-export]").length,
        resetButtons: document.querySelectorAll("[data-qg-reset]").length
      };
    })()`);
    if (!searchState.input) problems.push("question search input missing");
    if (searchState.exportButtons || searchState.resetButtons) problems.push("question toolbar export/reset still present");
    await evaluate(send, `(() => {
      const input = document.querySelector("[data-qg-search]");
      input.value = "牙買加";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
    const searchReady = await waitFor(send, `document.querySelectorAll("[data-qg-search-result]").length > 0`);
    const searchResults = await evaluate(send, `(() => {
      const panel = document.querySelector("[data-qg-search-results]");
      return {
        count: document.querySelectorAll("[data-qg-search-result]").length,
        first: panel ? panel.querySelector("[data-qg-search-result]").textContent : "",
        hidden: panel ? panel.hidden : true
      };
    })()`);
    if (!searchReady) problems.push("question search returned no result");
    if (searchResults.count < 1) problems.push("question search count " + searchResults.count);
    if (searchResults.first.indexOf("牙買加") === -1) problems.push("question search first result " + searchResults.first.slice(0, 60));
    if (searchResults.hidden) problems.push("question search panel hidden");
    await evaluate(send, `document.querySelector("[data-qg-search-result]").click()`);
    const searchOpened = await waitFor(send, `Boolean(document.querySelector('.qg-question-chip.is-active[data-qg-question="111Q2-macro-03"]')) && Boolean(document.querySelector(".qg-question-detail:not([hidden])"))`);
    const searchOpenState = await evaluate(send, `(() => {
      const chip = document.querySelector(".qg-question-chip.is-active");
      const detail = document.querySelector(".qg-question-detail:not([hidden])");
      return {
        question: chip ? chip.getAttribute("data-qg-question") : "",
        text: detail ? detail.textContent : "",
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (!searchOpened) problems.push("question search result did not open");
    if (searchOpenState.question !== "111Q2-macro-03") problems.push("question search opened " + searchOpenState.question);
    if (searchOpenState.text.indexOf("牙買加") === -1) problems.push("question search detail missing target");
    if (searchOpenState.overflow > 1) problems.push("question search overflow " + searchOpenState.overflow);
    await evaluate(send, `(() => {
      const input = document.querySelector("[data-qg-search]");
      input.value = "盧卡司";
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
    const fuzzyReady = await waitFor(send, `document.querySelectorAll("[data-qg-search-result]").length > 0`);
    const fuzzyFirst = await evaluate(send, `(document.querySelector("[data-qg-search-result]") || {}).textContent || ""`);
    if (!fuzzyReady || fuzzyFirst.indexOf("盧卡斯") === -1) problems.push("question fuzzy search failed " + fuzzyFirst.slice(0, 50));

    const specialChecks = [
      {
        subject: "investment",
        title: "理論、人物與市場重要概念",
        label: "專有名詞、理論與代表人物",
        min: 25,
        max: 40,
        ids: ["107Q1-investment-07", "108Q3-investment-26", "109Q1-investment-35", "113Q2-investment-32"]
      },
      {
        subject: "accounting",
        title: "準則、制度與重要事件",
        label: "專有名詞、準則與重要事件",
        min: 15,
        max: 30,
        ids: ["107Q1-accounting-25", "110Q3-accounting-17", "111Q2-accounting-27", "113Q2-accounting-18"]
      },
      {
        subject: "law",
        title: "制度、修法與重要事件",
        label: "專有名詞、制度與重要事件",
        min: 12,
        max: 30,
        ids: ["107Q3-law-12", "109Q2-law-13", "114Q2-law-written-1"]
      },
      {
        subject: "futures-law",
        title: "制度、修法與重要事件",
        label: "專有名詞、制度與重要事件",
        min: 12,
        max: 30,
        ids: ["futures-105Q1-futures-law-08", "futures-106Q4-futures-law-03", "futures-110Q1-futures-law-written-1", "futures-112Q2-futures-law-04"]
      },
      {
        subject: "futures-risk",
        title: "模型、協定與代表人物事件",
        label: "專有名詞、模型與代表人物",
        min: 20,
        max: 35,
        ids: ["futures-105Q2-futures-risk-written-3", "futures-112Q1-futures-risk-29", "futures-114Q3-futures-risk-04"]
      },
      {
        subject: "futures-derivatives",
        title: "理論、模型與代表人物事件",
        label: "專有名詞、理論與代表人物",
        min: 28,
        max: 45,
        ids: ["futures-107Q1-futures-derivatives-21", "futures-109Q2-futures-derivatives-09", "futures-113Q2-futures-derivatives-written-2"]
      }
    ];
    for (const special of specialChecks) {
      events.length = 0;
      await send("Page.navigate", { url: urlFor(args.base, "/#/question-groups?subject=" + special.subject + "&chapter=__special__") });
      const specialReady = await waitFor(send, `Boolean(document.querySelector('.qg-special[open]'))`);
      await sleep(200);
      const specialState = await evaluate(send, `(() => {
        const section = document.querySelector(".qg-special");
        const firstNormal = Array.from(document.querySelectorAll('.qg-chapter[data-qg-chapter]')).find((item) => {
          const id = item.getAttribute("data-qg-chapter");
          return id !== "__special__" && id !== "__other__";
        });
        const countText = section ? section.querySelector(".qg-chapter-counts").textContent : "";
        const numbers = countText.match(/\\d+/g) || [];
        return {
          open: Boolean(section && section.open),
          position: section ? section.getAttribute("data-qg-chapter") : "",
          title: section ? section.querySelector(".qg-chapter-title").textContent : "",
          groupLabel: section && section.querySelector(".qg-group") ? section.querySelector(".qg-group").getAttribute("data-qg-group-label") : "",
          before: Boolean(section && firstNormal && (section.compareDocumentPosition(firstNormal) & Node.DOCUMENT_POSITION_FOLLOWING)),
          count: numbers.length ? Number(numbers[numbers.length - 1]) : -1,
          katexErrors: document.querySelectorAll(".katex-error").length,
          overflow: document.documentElement.scrollWidth - window.innerWidth
        };
      })()`);
      await evaluate(send, `(() => {
        const group = document.querySelector(".qg-special .qg-group");
        if (!group) return;
        group.open = true;
        group.dispatchEvent(new Event("toggle", { bubbles: true }));
      })()`);
      await sleep(250);
      const specialContent = await evaluate(send, `(() => {
        const group = document.querySelector(".qg-special .qg-group");
        const ids = ${JSON.stringify(special.ids)};
        return {
          chips: group ? group.querySelectorAll(".qg-question-chip").length : 0,
          missing: ids.filter((id) => !group || !group.querySelector('[data-qg-question="' + id + '"]'))
        };
      })()`);
      if (!specialReady || !specialState.open) problems.push(special.subject + " special group not open");
      if (specialState.position !== "__special__") problems.push(special.subject + " special position " + specialState.position);
      if (specialState.title !== special.title) problems.push(special.subject + " special title " + specialState.title);
      if (specialState.groupLabel !== special.label) problems.push(special.subject + " special group label " + specialState.groupLabel);
      if (!specialState.before) problems.push(special.subject + " special group not before chapter 1");
      if (specialState.count < special.min || specialState.count > special.max) problems.push(special.subject + " special count " + specialState.count);
      if (specialContent.chips !== specialState.count) problems.push(special.subject + " special chips " + specialContent.chips + " != " + specialState.count);
      if (specialContent.missing.length) problems.push(special.subject + " special missing " + specialContent.missing.join(","));
      if (specialState.katexErrors) problems.push(special.subject + " special katex errors " + specialState.katexErrors);
      if (specialState.overflow > 1) problems.push(special.subject + " special overflow " + specialState.overflow);
      const specialErrors = events
        .filter((event) => event.method === "Runtime.exceptionThrown")
        .map((event) => event.params.exceptionDetails.text)
        .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => event.params.entry.text || ""));
      if (specialErrors.length) problems.push(special.subject + " special console errors: " + specialErrors.join(" | "));
    }

    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/#/question-groups?subject=investment&chapter=investment-07") });
    const chapterReady = await waitFor(send, `Boolean(document.querySelector('.qg-chapter[data-qg-chapter="investment-07"][open]'))`);
    await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
    await sleep(200);
    const opened = await evaluate(send, `(() => {
      const group = Array.from(document.querySelectorAll(".qg-group")).find((item) => item.getAttribute("data-qg-group-label") === "存續期間、凸性與免疫");
      if (!group) return false;
      group.open = true;
      group.dispatchEvent(new Event("toggle", { bubbles: true }));
      return true;
    })()`);
    await sleep(250);
    const groupState = await evaluate(send, `(() => {
      const group = Array.from(document.querySelectorAll(".qg-group")).find((item) => item.getAttribute("data-qg-group-label") === "存續期間、凸性與免疫");
      return {
        chips: group ? group.querySelectorAll(".qg-question-chip").length : 0,
        choice: group ? group.querySelectorAll(".qg-question-chip-choice").length : 0,
        written: group ? group.querySelectorAll(".qg-question-chip-written").length : 0,
        details: group ? group.querySelectorAll(".qg-question-detail").length : 0,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (!chapterReady) problems.push("investment-07 chapter not open");
    if (!opened) problems.push("duration group missing");
    if (groupState.chips < 50) problems.push("duration chips " + groupState.chips);
    if (groupState.choice < 40) problems.push("duration choice " + groupState.choice);
    if (groupState.written < 5) problems.push("duration written " + groupState.written);
    if (groupState.details !== 2) problems.push("duration detail panels " + groupState.details);
    if (groupState.overflow > 1) problems.push("group overflow " + groupState.overflow);

    await evaluate(send, `(() => {
      document.documentElement.style.scrollBehavior = "auto";
      const group = Array.from(document.querySelectorAll(".qg-group")).find((item) => item.getAttribute("data-qg-group-label") === "存續期間、凸性與免疫");
      const chip = group ? group.querySelector(".qg-question-chip") : null;
      if (chip) chip.scrollIntoView({ block: "center" });
    })()`);
    await sleep(180);
    const chipPoint = await evaluate(send, `(() => {
      const group = Array.from(document.querySelectorAll(".qg-group")).find((item) => item.getAttribute("data-qg-group-label") === "存續期間、凸性與免疫");
      const chip = group ? group.querySelector(".qg-question-chip") : null;
      if (!chip) return null;
      chip.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      return true;
    })()`);
    if (chipPoint && viewport.width === 1280) {
      await sleep(180);
      const preview = await evaluate(send, `(() => {
        const tip = document.querySelector(".qg-preview");
        const correct = tip ? tip.querySelector(".qg-preview-option.is-correct") : null;
        const wrong = tip ? tip.querySelector(".qg-preview-option:not(.is-correct)") : null;
        return {
          visible: Boolean(tip && !tip.hidden),
          text: tip ? tip.textContent : "",
          correct: tip ? tip.querySelectorAll(".qg-preview-option.is-correct").length : 0,
          correctColor: correct ? getComputedStyle(correct).color : "",
          wrongColor: wrong ? getComputedStyle(wrong).color : ""
        };
      })()`);
      if (!preview.visible || preview.text.indexOf("存續") === -1 || preview.text.indexOf("A.") === -1) problems.push("hover preview missing options");
      if (preview.correct !== 1) problems.push("hover preview correct option " + preview.correct);
      if (preview.correctColor === preview.wrongColor) problems.push("hover preview correct color not distinct");
      await evaluate(send, `(() => {
        const chip = Array.from(document.querySelectorAll(".qg-group")).find((item) => item.getAttribute("data-qg-group-label") === "存續期間、凸性與免疫")?.querySelector(".qg-question-chip");
        if (chip) chip.dispatchEvent(new MouseEvent("mouseout", { bubbles: true }));
      })()`);
      await sleep(100);
    } else if (viewport.width === 1280) {
      problems.push("hover chip missing");
    }

    const questionOpened = await evaluate(send, `(() => {
      const group = Array.from(document.querySelectorAll(".qg-group")).find((item) => item.getAttribute("data-qg-group-label") === "存續期間、凸性與免疫");
      const chip = group ? group.querySelector(".qg-question-chip") : null;
      if (!chip) return false;
      chip.click();
      return true;
    })()`);
    await sleep(350);
    const questionState = await evaluate(send, `(() => {
      const chip = document.querySelector(".qg-question-chip.is-active");
      const panel = document.querySelector(".qg-question-detail:not([hidden])");
      return {
        label: chip ? chip.textContent.trim() : "",
        expanded: chip ? chip.getAttribute("aria-expanded") : "",
        body: Boolean(panel && panel.textContent.trim()),
        formulas: panel ? panel.querySelectorAll(".qg-formula").length : 0,
        derivations: panel ? panel.querySelectorAll(".formula-derivation-trigger").length : 0,
        classify: Boolean(panel && panel.querySelector(".qg-classify")),
        chapterSelects: panel ? panel.querySelectorAll("[data-qg-classify-chapter]").length : 0,
        groupSelects: panel ? panel.querySelectorAll("[data-qg-classify-group]").length : 0,
        applyButtons: panel ? panel.querySelectorAll("[data-qg-classify-apply]").length : 0,
        katexErrors: panel ? panel.querySelectorAll(".katex-error").length : 0,
        overflow: document.documentElement.scrollWidth - window.innerWidth
      };
    })()`);
    if (!questionOpened) problems.push("question chip did not open");
    if (!questionState.body) problems.push("question detail empty");
    if (questionState.expanded !== "true") problems.push("question chip aria-expanded " + questionState.expanded);
    if (questionState.formulas < 1) problems.push("question formulas " + questionState.formulas);
    if (questionState.derivations < 1) problems.push("question derivations " + questionState.derivations);
    if (!questionState.classify || questionState.chapterSelects !== 1 || questionState.groupSelects !== 1 || questionState.applyButtons !== 1) problems.push("classify controls missing");
    if (questionState.katexErrors) problems.push("question katex errors " + questionState.katexErrors);
    if (questionState.overflow > 1) problems.push("question overflow " + questionState.overflow);

    const formulaClicked = await evaluate(send, `(() => {
      const button = document.querySelector(".qg-question-detail:not([hidden]) .formula-derivation-trigger");
      if (!button) return false;
      button.click();
      return true;
    })()`);
    const modalReady = formulaClicked && await waitFor(send, `Boolean(document.querySelector(".formula-derivation-modal") && !document.querySelector(".formula-derivation-modal").hidden)`);
    const modalState = await evaluate(send, `(() => {
      const modal = document.querySelector(".formula-derivation-modal");
      return {
        title: (document.querySelector("#formula-derivation-title") || {}).textContent || "",
        steps: modal ? modal.querySelectorAll(".formula-derivation-steps > .formula-derivation-step").length : 0,
        katexErrors: modal ? modal.querySelectorAll(".katex-error").length : 0
      };
    })()`);
    if (!modalReady) problems.push("formula derivation modal did not open");
    if (modalState.steps < 2) problems.push("formula derivation steps " + modalState.steps);
    if (modalState.katexErrors) problems.push("formula modal katex errors " + modalState.katexErrors);
    await evaluate(send, `document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true, cancelable: true }))`);
    await sleep(150);

    if (viewport.width === 1280) {
      const applyTest = await evaluate(send, `(() => {
        const panel = document.querySelector(".qg-question-detail:not([hidden]) .qg-classify");
        if (!panel) return false;
        panel.open = true;
        const chapter = panel.querySelector("[data-qg-classify-chapter]");
        const group = panel.querySelector("[data-qg-classify-group]");
        if (!chapter || !group) return false;
        chapter.value = "investment-08";
        chapter.dispatchEvent(new Event("change", { bubbles: true }));
        const option = Array.from(group.options).find((item) => item.value === "高登成長模型");
        if (!option) return false;
        group.value = "高登成長模型";
        group.dispatchEvent(new Event("change", { bubbles: true }));
        panel.querySelector("[data-qg-classify-apply]").click();
        return true;
      })()`);
      const applyReady = applyTest && await waitFor(send, `location.hash.indexOf("chapter=investment-08") !== -1 && Boolean(document.querySelector('.qg-question-detail:not([hidden])'))`);
      const applyState = await evaluate(send, `(() => {
        const chip = document.querySelector(".qg-question-chip.is-active");
        return {
          hash: location.hash,
          group: chip ? chip.closest(".qg-group")?.getAttribute("data-qg-group-label") : "",
          label: chip ? chip.textContent.trim() : ""
        };
      })()`);
      if (!applyReady) problems.push("manual classification did not re-open question");
      if (applyState.group !== "高登成長模型") problems.push("manual group " + applyState.group);
      await evaluate(send, `try { localStorage.removeItem("analyst-question-group-overrides-v1"); } catch (error) {}`);

      await send("Page.navigate", { url: urlFor(args.base, "/#/question-groups?subject=investment&chapter=investment-03&q=115Q1-investment-written-1") });
      const writtenReady = await waitFor(send, `Boolean(document.querySelector('.qg-question-chip.is-active'))`);
      await sleep(500);
      const writtenPoint = await evaluate(send, `(() => {
        document.documentElement.style.scrollBehavior = "auto";
        const chip = document.querySelector(".qg-question-chip.is-active");
        if (!chip) return null;
        chip.scrollIntoView({ block: "center" });
        return true;
      })()`);
      await sleep(180);
      await evaluate(send, `(() => {
        const chip = document.querySelector(".qg-question-chip.is-active");
        if (chip) chip.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
      })()`);
      await sleep(180);
      if (writtenPoint) {
        const writtenPreview = await evaluate(send, `(() => {
          const tip = document.querySelector(".qg-preview.is-written");
          return {
            visible: Boolean(tip && !tip.hidden),
            tables: tip ? tip.querySelectorAll("table").length : 0,
            rows: tip ? tip.querySelectorAll("tr").length : 0,
            fullStem: tip ? tip.textContent.indexOf("何家公司具有較高的非系統性風險") !== -1 : false,
            pointer: tip ? getComputedStyle(tip).pointerEvents : "",
            overflow: document.documentElement.scrollWidth - window.innerWidth
          };
        })()`);
        if (!writtenReady) problems.push("written question chip missing");
        if (!writtenPreview.visible) problems.push("written preview missing");
        if (writtenPreview.tables < 1 || writtenPreview.rows < 4) problems.push("written preview table missing");
        if (!writtenPreview.fullStem) problems.push("written preview truncated");
        if (writtenPreview.pointer !== "auto") problems.push("written preview not scrollable");
        if (writtenPreview.overflow > 1) problems.push("written preview overflow " + writtenPreview.overflow);
        await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: 4, y: 4 });
        await sleep(100);
      } else {
        problems.push("written hover chip missing");
      }
    }

    const errors = events
      .filter((event) => event.method === "Runtime.exceptionThrown")
      .map((event) => event.params.exceptionDetails.text)
      .concat(events.filter((event) => event.method === "Log.entryAdded" && event.params.entry.level === "error").map((event) => event.params.entry.text || ""));
    if (errors.length) problems.push("console errors: " + errors.join(" | "));
    if (problems.length) failures += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " question groups " + viewport.width + "px " + viewport.theme +
      (problems.length ? " — " + problems.join("; ") : ""));
  }
  return failures;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const connection = await connect(args.cdp);
  const { ws, send, events } = connection;
  const runStarted = Date.now();
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Network.enable");
  /* 每次執行先清一次快取以確保載入最新 manifest；之後允許快取子資源，
     避免 136 個 route/viewport/theme 檢查反覆下載 app.js、CSS 與內容 bundle。 */
  await send("Network.clearBrowserCache");
  await send("Network.setCacheDisabled", { cacheDisabled: false });

  const viewports = args.quick
    ? [{ width: 1280, height: 1000, mobile: false, theme: "light" }]
    : [
        { width: 1280, height: 1000, mobile: false, theme: "light" },
        { width: 1280, height: 1000, mobile: false, theme: "dark" },
        { width: 390, height: 900, mobile: true, theme: "light" },
        { width: 390, height: 900, mobile: true, theme: "dark" }
      ];
  const routes = args.only
    ? ROUTES.filter(function (route) { return args.only.indexOf(route.name) !== -1; })
    : ROUTES;
  const results = [];
  let failed = 0;

  if (!routes.length) {
    console.error("No routes matched --only: " + args.only.join(","));
    process.exit(1);
  }

  for (const viewport of viewports) {
    await send("Emulation.setDeviceMetricsOverride", {
      width: viewport.width,
      height: viewport.height,
      deviceScaleFactor: 1,
      mobile: viewport.mobile
    });
    for (const route of routes) {
      let state;
      let problems = [];
      let ready = false;
      for (let attempt = 0; attempt < 2; attempt += 1) {
        events.length = 0;
        await send("Page.navigate", { url: urlFor(args.base, route.path) });
        ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(route.selector)}))`);
        await evaluate(send, `document.documentElement.setAttribute("data-theme", ${JSON.stringify(viewport.theme)})`);
        await sleep(200);
        state = await checkPage(send, events, route, route.selector, route.expect);
        problems = [];
        if (!ready || !state.selector) problems.push("selector missing");
        if (state.expectedCount !== null && state.count !== state.expectedCount) problems.push("count " + state.count + " != " + state.expectedCount);
        if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
        if (state.katexSpacingLeaks) problems.push("katex spacing leak " + state.katexSpacingLeaks);
        if (route.name === "chapter" && state.chapterEyebrow) problems.push("chapter eyebrow " + state.chapterEyebrow);
        if (state.overflow > 1) problems.push("overflow " + state.overflow);
        if (state.paddingTop !== "0px" || state.paddingBottom !== "0px") problems.push("page padding " + state.paddingTop + " / " + state.paddingBottom);
        if (state.footerMarginTop !== "30px") problems.push("footer margin-top " + state.footerMarginTop);
        if (state.errors.length) problems.push("console errors: " + state.errors.join(" | "));
        const networkOnly = problems.length > 0 && problems.every(function (problem) {
          return problem.indexOf("console errors:") === 0 && /ERR_(CONNECTION_RESET|ABORTED|FAILED)/.test(problem);
        });
        if (!networkOnly) break;
        await sleep(400);
      }
      if (problems.length) failed += 1;
      results.push({ viewport, route: route.name, problems, state });
      console.log(
        (problems.length ? "FAIL" : "ok  ") +
        " " + route.name + " " + viewport.width + "px " + viewport.theme +
        (problems.length ? " — " + problems.join("; ") : "")
      );
    }
  }

  if (args.only) {
    if (args.only.indexOf("written-exams") !== -1 || args.only.indexOf("written-search") !== -1) {
      failed += await checkWrittenSearchSidebar(send, events, args);
    }
    if (args.only.indexOf("past-exams") !== -1 || args.only.indexOf("past-search") !== -1 || args.only.indexOf("past-exam") !== -1) {
      failed += await checkPracticeSidebar(send, events, args);
      failed += await checkPracticeFilterPersistence(send, events, args);
      failed += await checkChapterExamScope(send, events, args);
      failed += await checkAnswersReset(send, events, args);
      failed += await checkQuestionScopeEditor(send, events, args);
      failed += await checkDDMCorrection(send, events, args);
    } else if (args.only.indexOf("chapter") !== -1) {
      failed += await checkChapterExamScope(send, events, args);
      failed += await checkFuturesChapterScope(send, events, args);
      failed += await checkAnswersReset(send, events, args);
      failed += await checkQuestionScopeEditor(send, events, args);
    }
    if (args.only.indexOf("past-exam") !== -1) {
      failed += await checkPracticeNext(send, events, args);
      failed += await checkPastExamAnalysis(send, events, args);
      failed += await checkFuturesPastExam(send, events, args);
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "114Q1-investment-28",
        headings: 7,
        headingIncludes: ["T-bill 期貨的報價方式", "報價與價格的換算", "為什麼報價與利率反向", "解題邏輯", "各選項分析", "重點記憶", "補充"],
        texts: ["T-bill 期貨採用 IMM 指數報價", "每基點價值 25 美元", "每口獲利為", "不要把報價上漲誤解成利率上升"],
        minKatex: 8,
        minDisplay: 2,
        label: "T-bill futures analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "108Q2-investment-04",
        headings: 5,
        headingIncludes: ["兩種商品的結構差異", "執行權利時的會計效果", "逐項判斷", "選項分析", "重點記憶"],
        texts: ["附認股權公司債是", "原公司債仍存續", "答案是乙、丙"],
        minKatex: 1,
        minDisplay: 1,
        label: "warrant vs convertible analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "110Q2-investment-05",
        headings: 5,
        headingIncludes: ["先釐清商品結構", "負債比率公式", "執行認股權後的變化", "選項分析", "重點記憶"],
        texts: ["附認股權證公司債是", "原本的公司債仍然存在", "負債不變、資產增加", "答案為 A"],
        minKatex: 3,
        minDisplay: 3,
        label: "warrant debt ratio analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "109Q4-investment-24",
        headings: 5,
        headingIncludes: ["題目條件", "建立期望現金流方程式", "解出違約機率", "快速記憶公式", "觀念重點"],
        texts: ["建立期望現金流方程式", "1.0354", "答案為 A"],
        minKatex: 8,
        minDisplay: 8,
        label: "default probability analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "107Q3-investment-04",
        headings: 5,
        headingIncludes: ["Delta 中立的概念", "原本的 Delta", "Delta 上升到 0.65", "選項分析", "考試記憶"],
        texts: ["Delta 中立", "買進 100 單位股票", "答案為 C"],
        minKatex: 4,
        minDisplay: 4,
        label: "delta neutral analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "113Q2-investment-03",
        headings: 5,
        headingIncludes: ["稅率架構", "逐項判斷", "什麼是債券換股權利證書", "選項分析", "重點記憶"],
        texts: ["債券換股權利證書", "認售權證", "答案為 B"],
        minKatex: 2,
        minDisplay: 2,
        label: "securities transaction tax analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "110Q2-investment-20",
        headings: 6,
        headingIncludes: ["題目條件", "一年後價格的快速公式", "為什麼不是 1,108 或 1,119", "驗證剩餘年期", "選項分析", "重點記憶"],
        texts: ["一年後價格", "1,096.64", "答案為 B"],
        minKatex: 4,
        minDisplay: 4,
        label: "bond roll-down analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "115Q1-investment-30",
        headings: 6,
        headingIncludes: ["題目條件", "基金期望報酬", "基金 Beta", "CAPM 要求報酬與 Jensen's alpha", "驗證與選項分析", "重點記憶"],
        texts: ["Jensen", "1.5%", "答案為 B"],
        minKatex: 6,
        minDisplay: 6,
        label: "Jensen alpha analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "109Q4-investment-05",
        headings: 6,
        headingIncludes: ["期末財富的兩種狀態", "先算各狀態效用", "以機率加權平均", "為什麼不是", "選項分析", "重點記憶"],
        texts: ["預期效用", "33.76", "答案為 C"],
        minKatex: 4,
        minDisplay: 4,
        label: "expected utility analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "112Q1-investment-12",
        headings: 5,
        headingIncludes: ["計算成交價金", "計算融資金額", "計算自備款", "選項分析", "重點記憶"],
        texts: ["千元", "19,100", "答案為 A"],
        minKatex: 4,
        minDisplay: 4,
        label: "margin payment analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "111Q1-investment-15",
        headings: 6,
        headingIncludes: ["題目條件", "保本部分現值", "選擇權預算", "參與率", "選項分析", "重點記憶"],
        texts: ["84.55", "15.45", "120.05", "答案為 D"],
        minKatex: 3,
        minDisplay: 3,
        label: "participation rate analysis"
      });
      failed += await checkPastExamAnalysis(send, events, args, {
        questionId: "113Q2-investment-10",
        headings: 6,
        headingIncludes: ["題目條件", "風險中立定價等式", "求解違約機率", "數值計算", "選項分析", "重點記憶"],
        texts: ["0.7212", "1.035", "答案為 B"],
        minKatex: 4,
        minDisplay: 4,
        label: "cumulative default probability analysis"
      });
      failed += await checkReviewAnalysis(send, events, args);
    }
    if (args.only.indexOf("review") !== -1 || args.only.indexOf("review-search") !== -1) {
      failed += await checkReviewLayout(send, events, args);
      failed += await checkFuturesReview(send, events, args);
      failed += await checkReviewBackup(send, events, args);
      failed += await checkReviewSearchScope(send, events, args);
    }
    if (args.only.indexOf("macro-special") !== -1) {
      failed += await checkMacroSpecialLayout(send, events, args);
      failed += await checkMacroSpecialNavigation(send, events, args);
    }
    if (args.only.indexOf("settings") !== -1) {
      failed += await checkSettingsMenu(send, events, args);
    }
    if (args.only.indexOf("statistics") !== -1) {
      failed += await checkStatisticsLinks(send, events, args);
      failed += await checkStatisticsTerms(send, events, args);
    }
    if (args.only.indexOf("statistics") !== -1 || args.only.indexOf("statistics-formulas") !== -1) {
      failed += await checkStatisticsFormulaPage(send, events, args);
    }
    if (args.only.indexOf("statistics") !== -1 || args.only.indexOf("statistics-practice") !== -1) {
      failed += await checkStatisticsPractice(send, events, args);
    }
    const allResultScopes = [];
    if (args.only.indexOf("past-exams") !== -1 || args.only.indexOf("past-search") !== -1 || args.only.indexOf("past-exam") !== -1) {
      allResultScopes.push("past");
    }
    if (args.only.indexOf("written-exams") !== -1 || args.only.indexOf("written-search") !== -1) {
      allResultScopes.push("written");
    }
    if (allResultScopes.length) {
      failed += await checkAllSearchResults(send, events, args, allResultScopes);
      failed += await checkExamTopicRanking(send, events, args, allResultScopes);
    }
    if (args.only.some(function (name) {
      return name === "past-search" || name === "past-exams" || name === "mock-exam";
    })) {
      failed += await checkMockExam(send, events, args);
    }
    if (args.only.some(function (name) {
      return name === "chapter" || name === "subject" || name.indexOf("quick-nav") !== -1;
    })) {
      failed += await checkQuickNavNoFlicker(send, events, args);
      failed += await checkHeaderNavNoFlicker(send, events, args);
    failed += await checkHeaderFontScale(send, events, args);
      failed += await checkQuickNavTooltip(send, events, args);
    }
    if (args.only.some(function (name) {
      return name === "chapter" || name === "past-exams" || name === "past-search" || name === "past-exam" || name.indexOf("quick-nav") !== -1;
    })) {
      failed += await checkHoverTooltipDelay(send, events, args);
    }
    if (args.only.some(function (name) {
      return name === "macro-formulas" || name === "investment-chapter-formulas" || name === "statistics-formulas";
    })) {
      failed += await checkFormulaDerivations(send, events, args);
    }
    if (args.only.indexOf("question-groups") !== -1) {
      failed += await checkQuestionGroups(send, events, args);
    }
    ws.close();
    if (failed) {
      console.error("UI checks failed: " + failed);
      process.exit(1);
    }
    console.log("UI checks passed: " + results.length + " route/viewport/theme checks in " + ((Date.now() - runStarted) / 1000).toFixed(1) + "s");
    return;
  }

  // Content assertions for recently audited formulas and accounting examples.
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false });
  for (const check of CONTENT_CHECKS) {
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, check.path) });
    const ready = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector(${JSON.stringify(check.selector)}))`);
    const state = await evaluate(send, `({
      contains: document.body.textContent.includes(${JSON.stringify(check.contains)}),
      katex: document.querySelectorAll(".katex").length,
      fbox: document.querySelectorAll(${JSON.stringify(check.selector + " .fbox")}).length,
      svgs: document.querySelectorAll(${JSON.stringify(check.selector + " .macro-special-svg")}).length,
      marks: document.querySelectorAll(".text-highlight").length,
      quickNums: document.querySelectorAll(${JSON.stringify(check.selector + " .subject-quick-nav-num")}).length,
      quickActive: (document.querySelector(${JSON.stringify(check.selector + " .subject-quick-nav-num.is-active")}) || {}).textContent || "",
      quickHomeActive: Boolean(document.querySelector(${JSON.stringify(check.selector + " .subject-quick-nav-home.is-active")})),
      quickFormula: Boolean(document.querySelector(${JSON.stringify(check.selector + " .subject-quick-nav-formula")})),
      quickFormulaActive: Boolean(document.querySelector(${JSON.stringify(check.selector + " .subject-quick-nav-formula.is-active")})),
      quickLabel: Boolean(document.querySelector(${JSON.stringify(check.selector + " .subject-quick-nav-label")})),
      quickTag: (document.querySelector(${JSON.stringify(check.selector)}) || {}).tagName || "",
      quickMarginBottom: (() => {
        const nav = document.querySelector(${JSON.stringify(check.selector)});
        return nav ? getComputedStyle(nav).marginBottom : "";
      })(),
      quickTitles: document.querySelectorAll(${JSON.stringify(check.selector + " .subject-quick-nav-num[title]")}).length,
      quickTooltips: document.querySelectorAll(${JSON.stringify(check.selector + " .subject-quick-nav-num[data-tooltip]")}).length,
      quickAria: document.querySelectorAll(${JSON.stringify(check.selector + " .subject-quick-nav-num[aria-label]")}).length,
      breadcrumb: Boolean(document.querySelector(".breadcrumb")),
      katexErrors: document.querySelectorAll(".katex-error").length,
      katexSpacingLeaks: Array.from(document.querySelectorAll(".katex-html, .katex-fallback")).filter((node) => /\\[\\s*\\d+(?:\\.\\d+)?pt\\s*\\]/.test(node.textContent)).length,
      overflow: document.documentElement.scrollWidth - window.innerWidth
    })`);
    const problems = [];
    if (!ready) problems.push("selector missing");
    if (!state.contains) problems.push("text missing: " + check.contains);
    if (check.minKatex && state.katex < check.minKatex) problems.push("katex count " + state.katex + " < " + check.minKatex);
    if (check.minFbox && state.fbox < check.minFbox) problems.push("fbox count " + state.fbox + " < " + check.minFbox);
    if (check.minSvgs && state.svgs < check.minSvgs) problems.push("svg count " + state.svgs + " < " + check.minSvgs);
    if (check.minMarks && state.marks < check.minMarks) problems.push("highlight count " + state.marks + " < " + check.minMarks);
    if (check.quickNums && state.quickNums !== check.quickNums) problems.push("quick nav count " + state.quickNums + " != " + check.quickNums);
    if (check.quickActive && state.quickActive !== check.quickActive) problems.push("quick active " + state.quickActive + " != " + check.quickActive);
    if (typeof check.quickHomeActive === "boolean" && state.quickHomeActive !== check.quickHomeActive) problems.push("quick home active " + state.quickHomeActive + " != " + check.quickHomeActive);
    if (typeof check.quickFormula === "boolean" && state.quickFormula !== check.quickFormula) problems.push("quick formula " + state.quickFormula + " != " + check.quickFormula);
    if (typeof check.quickFormulaActive === "boolean" && state.quickFormulaActive !== check.quickFormulaActive) problems.push("quick formula active " + state.quickFormulaActive + " != " + check.quickFormulaActive);
    if (check.quickNums && state.quickLabel) problems.push("quick nav label still present");
    if (check.quickNums && state.quickTag !== "NAV") problems.push("quick nav tag " + state.quickTag);
    if (check.quickNums && state.quickMarginBottom !== "0px") problems.push("quick nav margin-bottom " + state.quickMarginBottom);
    if (check.quickNums && state.quickTitles) problems.push("quick nav title tooltip " + state.quickTitles);
    if (check.quickNums && state.quickTooltips !== check.quickNums) problems.push("quick nav data-tooltip count " + state.quickTooltips + " != " + check.quickNums);
    if (check.quickNums && state.quickAria !== check.quickNums) problems.push("quick nav aria-label count " + state.quickAria + " != " + check.quickNums);
    if (check.quickNums && state.breadcrumb) problems.push("breadcrumb still present");
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (state.katexSpacingLeaks) problems.push("katex spacing leak " + state.katexSpacingLeaks);
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " content " + check.name + (problems.length ? " — " + problems.join("; ") : ""));
  }

  failed += await checkStatisticsPractice(send, events, args);
  failed += await checkFormulaDerivations(send, events, args);
  failed += await checkQuestionGroups(send, events, args);

  // Search overlay smoke check at desktop light.
  await send("Emulation.setDeviceMetricsOverride", { width: 1280, height: 1000, deviceScaleFactor: 1, mobile: false });
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/") });
  await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#search-open"))`);
  await evaluate(send, `document.querySelector("#search-open").click()`);
  await waitFor(send, `!document.querySelector("#search-overlay").hidden`);
  await evaluate(send, `(() => {
    const input = document.querySelector("#search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "菲利浦曲線");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const searchReady = await waitFor(send, `document.querySelectorAll("#search-results .search-result").length > 0`, 8000);
  const searchCount = await evaluate(send, `document.querySelectorAll("#search-results .search-result").length`);
  if (!searchReady || searchCount === 0) failed += 1;
  console.log((searchReady && searchCount ? "ok  " : "FAIL") + " search results " + searchCount);

  // Search scope: 全部 / 章節名詞 / 考古題 must filter result types and keep aria-pressed in sync.
  await evaluate(send, `(() => {
    const input = document.querySelector("#search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "存續期間");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  await waitFor(send, `document.querySelectorAll("#search-results .search-result").length > 0`, 8000);
  await waitFor(send, `Array.from(document.querySelectorAll("#search-results .search-result .result-type")).some((node) => node.textContent === "考古")`, 15000);
  const scopeState = async () => evaluate(send, `(() => {
    const types = Array.from(document.querySelectorAll("#search-results .search-result .result-type")).map((node) => node.textContent);
    return {
      types: types,
      count: types.length,
      indexTotal: Array.isArray(window.PAST_EXAM_SEARCH_INDEX) ? window.PAST_EXAM_SEARCH_INDEX.length : 0,
      pressed: Array.from(document.querySelectorAll("[data-search-scope]")).map((button) => button.dataset.searchScope + ":" + button.getAttribute("aria-pressed"))
    };
  })()`);
  const allScope = await scopeState();
  await evaluate(send, `document.querySelector('[data-search-scope="core"]').click()`);
  await waitFor(send, `document.querySelector('[data-search-scope="core"]').getAttribute("aria-pressed") === "true"`, 2000);
  const coreScope = await scopeState();
  await evaluate(send, `document.querySelector('[data-search-scope="past"]').click()`);
  const pastScopeReady = await waitFor(send, `document.querySelector('[data-search-scope="past"]').getAttribute("aria-pressed") === "true" && Array.from(document.querySelectorAll("#search-results .search-result .result-type")).length > 0 && Array.from(document.querySelectorAll("#search-results .search-result .result-type")).every((node) => node.textContent === "考古")`, 12000);
  const pastScope = await scopeState();
  await evaluate(send, `document.querySelector('[data-search-scope="all"]').click()`);
  await waitFor(send, `document.querySelector('[data-search-scope="all"]').getAttribute("aria-pressed") === "true"`, 2000);
  const scopeProblems = [];
  if (allScope.count === 0) scopeProblems.push("all empty");
  if (allScope.indexTotal !== 8065) scopeProblems.push("search index total " + allScope.indexTotal + " != 8065");
  if (!allScope.types.some((type) => type === "考古") || !allScope.types.some((type) => type !== "考古")) scopeProblems.push("all types " + allScope.types.join(","));
  if (coreScope.count === 0) scopeProblems.push("core empty");
  if (coreScope.types.some((type) => type === "考古" || type === "考前")) scopeProblems.push("core leaked " + coreScope.types.join(","));
  if (!pastScopeReady || pastScope.count === 0) scopeProblems.push("past empty");
  if (pastScope.types.some((type) => type !== "考古")) scopeProblems.push("past types " + pastScope.types.join(","));
  if (allScope.pressed.join("|") !== "all:true|core:false|past:false") scopeProblems.push("all pressed " + allScope.pressed.join(","));
  if (coreScope.pressed.join("|") !== "all:false|core:true|past:false") scopeProblems.push("core pressed " + coreScope.pressed.join(","));
  if (pastScope.pressed.join("|") !== "all:false|core:false|past:true") scopeProblems.push("past pressed " + pastScope.pressed.join(","));
  if (scopeProblems.length) failed += 1;
  console.log((scopeProblems.length ? "FAIL" : "ok  ") + " search scope " + coreScope.count + "/" + pastScope.count + (scopeProblems.length ? " — " + scopeProblems.join("; ") : ""));

  // Regression: subsection bodies should be indexed, not only section titles and terms.
  await evaluate(send, `(() => {
    const input = document.querySelector("#search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "跨代利他");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const subsectionReady = await waitFor(send, `Array.from(document.querySelectorAll("#search-results .search-result")).some((el) => el.textContent.includes("李嘉圖等價定理"))`, 8000);
  const subsectionState = await evaluate(send, `(() => {
    const result = Array.from(document.querySelectorAll("#search-results .search-result")).find((el) => el.textContent.includes("李嘉圖等價定理"));
    if (!result) return { type: "", href: "", target: "", highlight: "" };
    const href = result.getAttribute("href") || "";
    const params = new URLSearchParams((href.split("?")[1] || ""));
    return {
      type: (result.querySelector(".result-type") || {}).textContent || "",
      href: href,
      target: params.get("target") || "",
      highlight: params.get("highlight") || ""
    };
  })()`);
  const subsectionProblems = [];
  if (!subsectionReady) subsectionProblems.push("result missing");
  if (subsectionState.type !== "小節") subsectionProblems.push("type " + subsectionState.type);
  if (!subsectionState.href.startsWith("#/chapter/macro-03?section=2")) subsectionProblems.push("href " + subsectionState.href);
  if (subsectionState.target !== "section-2-sub-1") subsectionProblems.push("target " + subsectionState.target);
  if (subsectionState.highlight !== "跨代利他") subsectionProblems.push("highlight " + subsectionState.highlight);
  if (subsectionProblems.length) failed += 1;
  console.log((subsectionProblems.length ? "FAIL" : "ok  ") + " search subsection " + subsectionState.type + (subsectionProblems.length ? " — " + subsectionProblems.join("; ") : ""));

  // Regression: CJK typo should still reach the subsection entry through fuzzy search.
  await evaluate(send, `(() => {
    const input = document.querySelector("#search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "跨代莉他");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const fuzzySubsectionReady = await waitFor(send, `Array.from(document.querySelectorAll("#search-results .search-result")).some((el) => el.textContent.includes("李嘉圖等價定理"))`, 10000);
  if (!fuzzySubsectionReady) failed += 1;
  console.log((fuzzySubsectionReady ? "ok  " : "FAIL") + " search fuzzy subsection");

  // Regression: section highlights, formula notes, written answers and futures questions must all be indexed.
  async function expectSearchResult(query, hrefPart, label) {
    await evaluate(send, `(() => {
      const input = document.querySelector("#search-input");
      const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
      setter.call(input, ${JSON.stringify(query)});
      input.dispatchEvent(new Event("input", { bubbles: true }));
    })()`);
    const found = await waitFor(send, `Array.from(document.querySelectorAll("#search-results .search-result")).some((el) => (el.getAttribute("href") || "").includes(${JSON.stringify(hrefPart)}))`, 12000);
    if (!found) failed += 1;
    console.log((found ? "ok  " : "FAIL") + " " + label);
  }
  await expectSearchResult("不是所有數字都能加減乘除", "chapter/statistics-01?section=2", "search section highlights");
  await expectSearchResult("母體所有成員已知時使用", "chapter/statistics-01?section=1", "search formula notes");
  await expectSearchResult("效率市場角度", "past-exams/written?question=107Q1-investment-written-3", "search written answer");
  await expectSearchResult("限制交易對手違約風險", "past-exams?question=futures-115Q2-futures-derivatives-01", "search futures question");

  // Regression: past-exam stems with \(...\) must render as KaTeX inside search results.
  await evaluate(send, `(() => {
    const input = document.querySelector("#search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "M_{1A}");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const mathReady = await waitFor(send, `Array.from(document.querySelectorAll("#search-results .search-result")).some((el) => el.textContent.includes("M") && el.textContent.includes("敘述"))`, 10000);
  await sleep(300);
  const mathState = await evaluate(send, `(() => {
    const result = Array.from(document.querySelectorAll("#search-results .search-result")).find((el) => el.textContent.includes("M") && el.textContent.includes("敘述"));
    return result ? {
      katex: result.querySelectorAll(".katex").length,
      errors: result.querySelectorAll(".katex-error").length
    } : { katex: 0, errors: 0 };
  })()`);
  const mathProblems = [];
  if (!mathReady) mathProblems.push("result missing");
  if (mathState.katex < 2) mathProblems.push("katex count " + mathState.katex);
  if (mathState.errors) mathProblems.push("katex errors " + mathState.errors);
  if (mathProblems.length) failed += 1;
  console.log((mathProblems.length ? "FAIL" : "ok  ") + " search katex " + mathState.katex + (mathProblems.length ? " — " + mathProblems.join("; ") : ""));

  // Regression: clicking a search result must jump to the matching subsection and highlight the query.
  await evaluate(send, `(() => {
    const input = document.querySelector("#search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "跨代利他");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const deepLinkReady = await waitFor(send, `Array.from(document.querySelectorAll("#search-results .search-result")).some((el) => (el.getAttribute("href") || "").includes("target=section-2-sub-1"))`, 10000);
  if (deepLinkReady) {
    await evaluate(send, `Array.from(document.querySelectorAll("#search-results .search-result")).find((el) => (el.getAttribute("href") || "").includes("target=section-2-sub-1")).click()`);
  }
  const highlightReady = await waitFor(send, `Boolean(document.querySelector("#section-2-sub-1 mark.search-highlight"))`, 12000);
  await sleep(1800);
  const highlightState = await evaluate(send, `(() => {
    const mark = document.querySelector("#section-2-sub-1 mark.search-highlight");
    const rect = mark ? mark.getBoundingClientRect() : null;
    const params = new URLSearchParams((location.hash.split("?")[1] || ""));
    return {
      href: location.hash,
      target: params.get("target") || "",
      highlight: params.get("highlight") || "",
      markText: mark ? mark.textContent : "",
      inViewport: Boolean(rect && rect.top >= 0 && rect.bottom <= window.innerHeight),
      background: mark ? getComputedStyle(mark).backgroundColor : "",
      color: mark ? getComputedStyle(mark).color : "",
      overflow: document.documentElement.scrollWidth - window.innerWidth
    };
  })()`);
  const highlightProblems = [];
  if (!deepLinkReady) highlightProblems.push("result missing");
  if (!highlightReady) highlightProblems.push("highlight missing");
  if (highlightState.target !== "section-2-sub-1") highlightProblems.push("target " + highlightState.target);
  if (highlightState.highlight !== "跨代利他") highlightProblems.push("highlight " + highlightState.highlight);
  if (highlightState.markText.indexOf("跨代利他") === -1) highlightProblems.push("mark text " + highlightState.markText);
  if (!highlightState.inViewport) highlightProblems.push("highlight not in viewport");
  if (highlightState.background !== "rgb(255, 255, 255)") highlightProblems.push("highlight background " + highlightState.background);
  if (!highlightState.color || highlightState.color === "rgba(0, 0, 0, 0)" || highlightState.color === "rgb(255, 255, 255)") highlightProblems.push("highlight color " + highlightState.color);
  if (highlightState.overflow > 1) highlightProblems.push("overflow " + highlightState.overflow);
  if (highlightProblems.length) failed += 1;
  console.log((highlightProblems.length ? "FAIL" : "ok  ") + " search deep-link highlight" + (highlightProblems.length ? " — " + highlightProblems.join("; ") : ""));

  // Past-exam fuzzy search: question-bank-only results must respect the filter scope.
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams?year=all") });
  const pastSearchInputReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#past-exam-search-input"))`);
  await evaluate(send, `(() => {
    const input = document.querySelector("#past-exam-search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "存續期間");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const pastSearchReady = await waitFor(send, `document.querySelectorAll("#past-exam-search-results [data-past-open]").length > 0`, 10000);
  const pastSearchState = await evaluate(send, `({
    count: document.querySelectorAll("#past-exam-search-results [data-past-open]").length,
    status: document.querySelector("#past-exam-search-status").textContent,
    sections: document.querySelectorAll(".past-exam-page > .past-exam-filter-shell").length,
    merged: Boolean(document.querySelector("#past-exam-filters #past-exam-filter-rows")) &&
      Boolean(document.querySelector(".exam-search-detail #past-exam-search-input")),
    katexErrors: document.querySelectorAll(".katex-error").length,
    overflow: document.documentElement.scrollWidth - window.innerWidth
  })`);
  const pastSearchProblems = [];
  if (!pastSearchInputReady) pastSearchProblems.push("input missing");
  if (!pastSearchReady) pastSearchProblems.push("results missing");
  if (pastSearchState.sections !== 1 || !pastSearchState.merged) pastSearchProblems.push("search/filter sections not merged");
  if (pastSearchState.katexErrors) pastSearchProblems.push("katex errors " + pastSearchState.katexErrors);
  if (pastSearchState.overflow > 1) pastSearchProblems.push("overflow " + pastSearchState.overflow);
  if (pastSearchProblems.length) failed += 1;
  console.log((pastSearchProblems.length ? "FAIL" : "ok  ") + " past search results " + pastSearchState.count +
    (pastSearchProblems.length ? " — " + pastSearchProblems.join("; ") : ""));

  // Filter changes must mutate in place: no route loader, no #main replacement, no scroll jump.
  const filterBefore = await evaluate(send, `(() => {
    const main = document.querySelector("#main");
    window.__filterRefs = {
      kids: Array.from(main.children),
      search: document.querySelector("#past-exam-search-input"),
      rows: document.querySelector("#past-exam-filter-rows"),
      sidebar: document.querySelector("#past-exam-search-results"),
      panel: document.querySelector("#past-exam-panel")
    };
    window.__filterFlicker = { routing: false, loader: false, mainMutations: 0 };
    new MutationObserver(() => {
      if (document.documentElement.classList.contains("is-routing")) window.__filterFlicker.routing = true;
      const loader = document.getElementById("route-loader");
      if (loader && !loader.hidden) window.__filterFlicker.loader = true;
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
    new MutationObserver((records) => {
      records.forEach((record) => {
        if (Array.from(record.addedNodes).concat(Array.from(record.removedNodes)).some((node) => node.nodeType === 1)) {
          window.__filterFlicker.mainMutations += 1;
        }
      });
    }).observe(main, { childList: true });
    return { scrollY: window.scrollY };
  })()`);
  await evaluate(send, `document.querySelector('[data-practice-year="113"]').click()`);
  const filterReady = await waitFor(send, `document.querySelector('[data-practice-year="113"]').classList.contains("is-active") && !document.querySelector("#past-exam-filter-rows").classList.contains("is-loading")`, 10000);
  const filterAfter = await evaluate(send, `(() => {
    const main = document.querySelector("#main");
    return {
      sameKids: main.children.length === window.__filterRefs.kids.length &&
        Array.from(main.children).every((element, index) => element === window.__filterRefs.kids[index]),
      sameSearch: document.querySelector("#past-exam-search-input") === window.__filterRefs.search,
      sameRows: document.querySelector("#past-exam-filter-rows") === window.__filterRefs.rows,
      sameSidebar: document.querySelector("#past-exam-search-results") === window.__filterRefs.sidebar,
      samePanel: document.querySelector("#past-exam-panel") === window.__filterRefs.panel,
      scrollY: window.scrollY,
      flicker: window.__filterFlicker
    };
  })()`);
  const filterProblems = [];
  if (!filterReady) filterProblems.push("year filter not ready");
  if (!filterAfter.sameKids || !filterAfter.sameSearch || !filterAfter.sameRows || !filterAfter.sameSidebar || !filterAfter.samePanel) filterProblems.push("DOM was replaced");
  if (filterAfter.flicker.routing) filterProblems.push("route loader class");
  if (filterAfter.flicker.loader) filterProblems.push("route loader visible");
  if (filterAfter.flicker.mainMutations) filterProblems.push("main children mutated " + filterAfter.flicker.mainMutations);
  if (Math.abs(filterAfter.scrollY - filterBefore.scrollY) > 1) filterProblems.push("scroll jump " + filterBefore.scrollY + "→" + filterAfter.scrollY);
  if (filterProblems.length) failed += 1;
  console.log((filterProblems.length ? "FAIL" : "ok  ") + " past search no-flicker" +
    (filterProblems.length ? " — " + filterProblems.join("; ") : ""));

  failed += await checkPracticeSidebar(send, events, args);
  failed += await checkPracticeFilterPersistence(send, events, args);
  failed += await checkChapterExamScope(send, events, args);
  failed += await checkAnswersReset(send, events, args);
  failed += await checkQuestionScopeEditor(send, events, args);
  failed += await checkDDMCorrection(send, events, args);

  // Written-exam fuzzy search and in-place filters.
  events.length = 0;
  await send("Page.navigate", { url: urlFor(args.base, "/#/past-exams/written") });
  const writtenSearchInputReady = await waitFor(send, `document.readyState === "complete" && Boolean(document.querySelector("#written-search-input"))`);
  await evaluate(send, `(() => {
    const input = document.querySelector("#written-search-input");
    const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
    setter.call(input, "存續期間");
    input.dispatchEvent(new Event("input", { bubbles: true }));
  })()`);
  const writtenSearchReady = await waitFor(send, `document.querySelectorAll("#written-search-results [data-written-open]").length > 0`, 10000);
  const writtenSearchState = await evaluate(send, `({
    count: document.querySelectorAll("#written-search-results [data-written-open]").length,
    sections: document.querySelectorAll(".written-page > .past-exam-filter-shell").length,
    merged: Boolean(document.querySelector(".exam-search-detail #written-search-input")) &&
      Boolean(document.querySelector("#written-filters #written-filter-rows")),
    katexErrors: document.querySelectorAll(".katex-error").length,
    overflow: document.documentElement.scrollWidth - window.innerWidth
  })`);
  const writtenProblems = [];
  if (!writtenSearchInputReady) writtenProblems.push("input missing");
  if (!writtenSearchReady) writtenProblems.push("results missing");
  if (writtenSearchState.sections !== 1 || !writtenSearchState.merged) writtenProblems.push("search/filter layout not aligned");
  if (writtenSearchState.katexErrors) writtenProblems.push("katex errors " + writtenSearchState.katexErrors);
  if (writtenSearchState.overflow > 1) writtenProblems.push("overflow " + writtenSearchState.overflow);

  const writtenFlickerBefore = await evaluate(send, `(() => {
    const main = document.querySelector("#main");
    window.__writtenRefs = {
      kids: Array.from(main.children),
      search: document.querySelector("#written-search-input"),
      rows: document.querySelector("#written-filter-rows"),
      results: document.querySelector("#written-search-results"),
      detail: document.querySelector("#written-search-detail")
    };
    window.__writtenFlicker = { routing: false, loader: false, mainMutations: 0 };
    new MutationObserver(() => {
      if (document.documentElement.classList.contains("is-routing")) window.__writtenFlicker.routing = true;
      const loader = document.getElementById("route-loader");
      if (loader && !loader.hidden) window.__writtenFlicker.loader = true;
    }).observe(document.documentElement, { attributes: true, attributeFilter: ["class"], childList: true, subtree: true });
    new MutationObserver((records) => {
      records.forEach((record) => {
        if (Array.from(record.addedNodes).concat(Array.from(record.removedNodes)).some((node) => node.nodeType === 1)) {
          window.__writtenFlicker.mainMutations += 1;
        }
      });
    }).observe(main, { childList: true });
    return true;
  })()`);
  await evaluate(send, `document.querySelector('[data-written-subject="investment"]').click()`);
  const writtenFilterReady = await waitFor(send, `document.querySelector('[data-written-subject="investment"]').classList.contains("is-active") && document.querySelector("#written-filter-summary").textContent.includes("投資學")`, 10000);
  const writtenFlickerAfter = await evaluate(send, `(() => {
    const main = document.querySelector("#main");
    return {
      sameKids: main.children.length === window.__writtenRefs.kids.length &&
        Array.from(main.children).every((element, index) => element === window.__writtenRefs.kids[index]),
      sameSearch: document.querySelector("#written-search-input") === window.__writtenRefs.search,
      sameRows: document.querySelector("#written-filter-rows") === window.__writtenRefs.rows,
      sameResults: document.querySelector("#written-search-results") === window.__writtenRefs.results,
      sameDetail: document.querySelector("#written-search-detail") === window.__writtenRefs.detail,
      flicker: window.__writtenFlicker
    };
  })()`);
  if (!writtenFilterReady) writtenProblems.push("written filter not ready");
  if (!writtenFlickerAfter.sameKids || !writtenFlickerAfter.sameSearch || !writtenFlickerAfter.sameRows || !writtenFlickerAfter.sameResults || !writtenFlickerAfter.sameDetail) writtenProblems.push("written DOM was replaced");
  if (writtenFlickerAfter.flicker.routing) writtenProblems.push("written route loader class");
  if (writtenFlickerAfter.flicker.loader) writtenProblems.push("written route loader visible");
  if (writtenFlickerAfter.flicker.mainMutations) writtenProblems.push("written main children mutated " + writtenFlickerAfter.flicker.mainMutations);
  if (writtenProblems.length) failed += 1;
  console.log((writtenProblems.length ? "FAIL" : "ok  ") + " written search no-flicker " + writtenSearchState.count +
    (writtenProblems.length ? " — " + writtenProblems.join("; ") : ""));

  failed += await checkWrittenSearchSidebar(send, events, args);
  failed += await checkPracticeNext(send, events, args);
  failed += await checkPastExamAnalysis(send, events, args);
  failed += await checkFuturesPastExam(send, events, args);
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "114Q1-investment-28",
    headings: 7,
    headingIncludes: ["T-bill 期貨的報價方式", "報價與價格的換算", "為什麼報價與利率反向", "解題邏輯", "各選項分析", "重點記憶", "補充"],
    texts: ["T-bill 期貨採用 IMM 指數報價", "每基點價值 25 美元", "每口獲利為", "不要把報價上漲誤解成利率上升"],
    minKatex: 8,
    minDisplay: 2,
    label: "T-bill futures analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "108Q2-investment-04",
    headings: 5,
    headingIncludes: ["兩種商品的結構差異", "執行權利時的會計效果", "逐項判斷", "選項分析", "重點記憶"],
    texts: ["附認股權公司債是", "原公司債仍存續", "答案是乙、丙"],
    minKatex: 1,
    minDisplay: 1,
    label: "warrant vs convertible analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "110Q2-investment-05",
    headings: 5,
    headingIncludes: ["先釐清商品結構", "負債比率公式", "執行認股權後的變化", "選項分析", "重點記憶"],
    texts: ["附認股權證公司債是", "原本的公司債仍然存在", "負債不變、資產增加", "答案為 A"],
    minKatex: 3,
    minDisplay: 3,
    label: "warrant debt ratio analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "109Q4-investment-24",
    headings: 5,
    headingIncludes: ["題目條件", "建立期望現金流方程式", "解出違約機率", "快速記憶公式", "觀念重點"],
    texts: ["建立期望現金流方程式", "1.0354", "答案為 A"],
    minKatex: 8,
    minDisplay: 8,
    label: "default probability analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "107Q3-investment-04",
    headings: 5,
    headingIncludes: ["Delta 中立的概念", "原本的 Delta", "Delta 上升到 0.65", "選項分析", "考試記憶"],
    texts: ["Delta 中立", "買進 100 單位股票", "答案為 C"],
    minKatex: 4,
    minDisplay: 4,
    label: "delta neutral analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "113Q2-investment-03",
    headings: 5,
    headingIncludes: ["稅率架構", "逐項判斷", "什麼是債券換股權利證書", "選項分析", "重點記憶"],
    texts: ["債券換股權利證書", "認售權證", "答案為 B"],
    minKatex: 2,
    minDisplay: 2,
    label: "securities transaction tax analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "110Q2-investment-20",
    headings: 6,
    headingIncludes: ["題目條件", "一年後價格的快速公式", "為什麼不是 1,108 或 1,119", "驗證剩餘年期", "選項分析", "重點記憶"],
    texts: ["一年後價格", "1,096.64", "答案為 B"],
    minKatex: 4,
    minDisplay: 4,
    label: "bond roll-down analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "115Q1-investment-30",
    headings: 6,
    headingIncludes: ["題目條件", "基金期望報酬", "基金 Beta", "CAPM 要求報酬與 Jensen's alpha", "驗證與選項分析", "重點記憶"],
    texts: ["Jensen", "1.5%", "答案為 B"],
    minKatex: 6,
    minDisplay: 6,
    label: "Jensen alpha analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "109Q4-investment-05",
    headings: 6,
    headingIncludes: ["期末財富的兩種狀態", "先算各狀態效用", "以機率加權平均", "為什麼不是", "選項分析", "重點記憶"],
    texts: ["預期效用", "33.76", "答案為 C"],
    minKatex: 4,
    minDisplay: 4,
    label: "expected utility analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "112Q1-investment-12",
    headings: 5,
    headingIncludes: ["計算成交價金", "計算融資金額", "計算自備款", "選項分析", "重點記憶"],
    texts: ["千元", "19,100", "答案為 A"],
    minKatex: 4,
    minDisplay: 4,
    label: "margin payment analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "111Q1-investment-15",
    headings: 6,
    headingIncludes: ["題目條件", "保本部分現值", "選擇權預算", "參與率", "選項分析", "重點記憶"],
    texts: ["84.55", "15.45", "120.05", "答案為 D"],
    minKatex: 3,
    minDisplay: 3,
    label: "participation rate analysis"
  });
  failed += await checkPastExamAnalysis(send, events, args, {
    questionId: "113Q2-investment-10",
    headings: 6,
    headingIncludes: ["題目條件", "風險中立定價等式", "求解違約機率", "數值計算", "選項分析", "重點記憶"],
    texts: ["0.7212", "1.035", "答案為 B"],
    minKatex: 4,
    minDisplay: 4,
    label: "cumulative default probability analysis"
  });
  failed += await checkReviewAnalysis(send, events, args);
  failed += await checkAllSearchResults(send, events, args);
  failed += await checkExamTopicRanking(send, events, args);
  failed += await checkMacroSpecialLayout(send, events, args);
  failed += await checkMacroSpecialNavigation(send, events, args);
  failed += await checkReviewLayout(send, events, args);
  failed += await checkFuturesReview(send, events, args);
  failed += await checkReviewSearchScope(send, events, args);
  if (!args.only || args.only.some(function (name) {
    return name === "chapter" || name === "subject" || name.indexOf("quick-nav") !== -1;
  })) {
    failed += await checkQuickNavNoFlicker(send, events, args);
    failed += await checkHeaderNavNoFlicker(send, events, args);
    failed += await checkHeaderFontScale(send, events, args);
    failed += await checkQuickNavTooltip(send, events, args);
    failed += await checkHoverTooltipDelay(send, events, args);
  }
  if (!args.only) {
    failed += await checkSettingsMenu(send, events, args);
    failed += await checkStatisticsLinks(send, events, args);
    failed += await checkStatisticsTerms(send, events, args);
  }

  // 404 page only when testing a remote origin (local Python server has its own 404).
  if (args.remote) {
    events.length = 0;
    await send("Page.navigate", { url: urlFor(args.base, "/this-path-does-not-exist") });
    const ready = await waitFor(send, `document.readyState === "complete" && document.body.innerText.includes("找不到這個頁面")`);
    const state = await evaluate(send, `({ katexErrors: document.querySelectorAll(".katex-error").length, overflow: document.documentElement.scrollWidth - window.innerWidth })`);
    const problems = [];
    if (!ready) problems.push("404 body missing");
    if (state.katexErrors) problems.push("katex errors " + state.katexErrors);
    if (state.overflow > 1) problems.push("overflow " + state.overflow);
    if (problems.length) failed += 1;
    console.log((problems.length ? "FAIL" : "ok  ") + " 404 page" + (problems.length ? " — " + problems.join("; ") : ""));
  }

  ws.close();
  if (failed) {
    console.error("UI checks failed: " + failed);
    process.exit(1);
  }
  console.log("UI checks passed: " + results.length + " route/viewport/theme checks in " + ((Date.now() - runStarted) / 1000).toFixed(1) + "s");
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
