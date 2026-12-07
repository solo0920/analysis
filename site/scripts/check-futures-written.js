#!/usr/bin/env node
// 快速檢查期貨三科申論／計算題的完整性；不建置網站、不跑瀏覽器。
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

const questions = JSON.parse(fs.readFileSync(path.join(dataDir, "futures-written-questions.json"), "utf8"));
const answers = JSON.parse(fs.readFileSync(path.join(dataDir, "futures-written-answers.json"), "utf8"));
const written = load("content-past-exams-written.js", "PAST_EXAMS_WRITTEN");
const layouts = load("content-futures-written-layouts.js", "WRITTEN_LAYOUTS");
const subjectIds = ["futures-law", "futures-risk", "futures-derivatives"];
const failures = [];
function check(ok, message) { if (!ok) failures.push(message); }

check(questions.length === 297, "期貨申論題應為 297 題，目前 " + questions.length);
check(written.questions.filter(function (q) { return q.id.indexOf("futures-") === 0; }).length === 297, "合併後期貨申論題應為 297 題");
check(written.questions.length === 645, "計算／申論題總數應為 645 題，目前 " + written.questions.length);

const ids = new Set();
const groups = {};
questions.forEach(function (question) {
  check(!ids.has(question.id), "題目 ID 重複：" + question.id);
  ids.add(question.id);
  check(subjectIds.indexOf(question.subject) !== -1, "科目錯誤：" + question.id);
  check(Array.isArray(question.sourceIds) && question.sourceIds.length > 0, "缺少章節出處：" + question.id);
  check(Array.isArray(answers[question.id]) && answers[question.id].length > 0, "缺少參考解答：" + question.id);
  const key = question.sessionId + "|" + question.subject;
  groups[key] = (groups[key] || 0) + 1;
});
Object.keys(groups).forEach(function (key) {
  check(groups[key] === 3, "每場每科應有 3 題：" + key + "（" + groups[key] + "）");
});
Object.keys(layouts).forEach(function (id) {
  check(ids.has(id), "版型指向不存在的題目：" + id);
});
const tableLayouts = Object.keys(layouts).filter(function (id) {
  return layouts[id].some(function (block) { return block.type === "table"; });
});
const figureLayouts = Object.keys(layouts).filter(function (id) {
  return layouts[id].some(function (block) { return block.type === "figure"; });
});
console.log("期貨申論題：" + questions.length + " 題；章節出處：" + new Set(questions.map(function (q) { return q.sourceIds[0]; })).size + " 章");
console.log("參考解答：" + Object.keys(answers).length + " 題；結構化版型：" + Object.keys(layouts).length + " 題（表格 " + tableLayouts.length + "、圖形 " + figureLayouts.length + "）");
console.log("合併後計算／申論題：" + written.questions.length + " 題");
if (failures.length) {
  console.error("檢查失敗：");
  failures.forEach(function (failure) { console.error("- " + failure); });
  process.exit(1);
}
console.log("期貨申論題完整性檢查通過");
