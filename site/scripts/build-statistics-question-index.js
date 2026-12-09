#!/usr/bin/env node
// 從人工確認的 STAT_QUESTION_LINKS 與完整題庫，產生統計學頁面用的精簡題目索引。
// 只輸出被引用題目的中繼資料與題幹，不把 7,168 題全部載入統計章節。
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const assetsDir = path.resolve(__dirname, "../assets");

function load(files) {
  const context = { window: {} };
  context.window.window = context.window;
  vm.createContext(context);
  files.forEach(function (file) {
    vm.runInContext(fs.readFileSync(path.join(assetsDir, file), "utf8"), context, { filename: file });
  });
  return context.window;
}

const window = load([
  "content-statistics-links.js",
  "content-past-exams.js",
  "content-past-exams-written.js",
  "content-past-exams-explanations.js",
  "content-futures-explanations.js"
]);

const links = window.STAT_QUESTION_LINKS || {};
const explanations = Object.assign({}, window.PAST_EXAM_EXPLANATIONS || {}, window.FUTURES_EXAM_EXPLANATIONS || {});
const questions = new Map();
(window.PAST_EXAMS.questions || []).forEach(function (question) {
  questions.set(question.id, Object.assign({}, question, { type: "choice" }));
});
(window.PAST_EXAMS_WRITTEN.questions || []).forEach(function (question) {
  questions.set(question.id, Object.assign({}, question, { type: "written" }));
});

const index = {};
const missing = [];
const seen = new Set();
Object.keys(links).sort().forEach(function (questionId) {
  if (seen.has(questionId)) return;
  seen.add(questionId);
  const question = questions.get(questionId);
  if (!question) {
    missing.push(questionId);
    return;
  }
  const refs = Array.isArray(links[questionId]) ? links[questionId] : [];
  const explanation = question.type === "choice" ? explanations[questionId] : null;
  index[questionId] = {
    id: questionId,
    type: question.type,
    kind: question.kind || "",
    subject: question.subject,
    year: question.year,
    session: question.session,
    number: question.number,
    label: String(question.year) + " " + String(question.session) + " " + String(question.number),
    stem: String(question.stem || "").replace(/\s+/g, " ").trim(),
    options: Array.isArray(question.options) ? question.options : [],
    answer: Array.isArray(question.answer) ? question.answer : [],
    explanation: explanation ? {
      summary: String(explanation.summary || ""),
      options: explanation.options || {}
    } : null,
    href: question.type === "written"
      ? "#/past-exams/written?question=" + encodeURIComponent(questionId)
      : "#/past-exams?question=" + encodeURIComponent(questionId),
    concepts: refs.map(function (ref) {
      return { conceptId: ref.conceptId, role: ref.role || "supporting" };
    })
  };
});

if (missing.length) {
  throw new Error("STAT_QUESTION_LINKS 引用了不存在的題目：" + missing.join("、"));
}

const out = path.join(assetsDir, "content-statistics-question-index.js");
fs.writeFileSync(out,
  "// 統計學相關考古題精簡索引；由 build-statistics-question-index.js 產生。\n" +
  "window.STAT_QUESTION_INDEX = " + JSON.stringify(index, null, 2) + ";\n");
console.log("statistics question index", Object.keys(index).length, "questions", fs.statSync(out).size + " bytes");
