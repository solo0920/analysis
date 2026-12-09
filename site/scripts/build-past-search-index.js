#!/usr/bin/env node
// 產生考古題全站搜尋索引（選擇題題幹／選項、計算申論題題幹／參考解答與答案）。
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const assetsDir = path.resolve(__dirname, "../assets");
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(path.join(assetsDir, "content-past-exams.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(assetsDir, "content-past-exams-written.js"), "utf8"), context);

const choiceQuestions = (context.window.PAST_EXAMS && context.window.PAST_EXAMS.questions) || [];
const writtenQuestions = (context.window.PAST_EXAMS_WRITTEN && context.window.PAST_EXAMS_WRITTEN.questions) || [];
const index = choiceQuestions.map(function (question) {
  return {
    id: question.id,
    type: "choice",
    stem: question.stem,
    options: question.options,
    answer: question.answer,
    year: question.year,
    subject: question.subject,
    sessionId: question.sessionId,
    number: question.number
  };
}).concat(writtenQuestions.map(function (question) {
  return {
    id: question.id,
    type: "written",
    kind: question.kind || "",
    stem: question.stem,
    options: [],
    answer: question.answer,
    year: question.year,
    subject: question.subject,
    sessionId: question.sessionId,
    number: question.number
  };
}));

fs.writeFileSync(path.join(assetsDir, "content-past-exam-search.js"), "// 考古題搜尋索引：選擇題與計算／申論題的題幹、選項、答案與參考解答索引，預設背景載入。\nwindow.PAST_EXAM_SEARCH_INDEX = " + JSON.stringify(index) + ";\n");
console.log("search index", index.length, "questions", fs.statSync(path.join(assetsDir, "content-past-exam-search.js")).size);
