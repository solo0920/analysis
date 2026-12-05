#!/usr/bin/env node
// 依題幹與選項的文字相似度，將考古題分群成「題型」。
// 產出 content-past-exam-types.js，供模擬考避免重複題型。
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.resolve(__dirname, "../..");
const assetsDir = path.join(root, "site", "assets");
const sourceFile = path.join(assetsDir, "content-past-exams.js");
const outputFile = path.join(assetsDir, "content-past-exam-types.js");
const THRESHOLD = 0.6;

const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(sourceFile, "utf8"), context);
const questions = context.window.PAST_EXAMS && Array.isArray(context.window.PAST_EXAMS.questions)
  ? context.window.PAST_EXAMS.questions
  : [];

function normalize(text) {
  return String(text == null ? "" : text)
    .toLowerCase()
    .replace(/[\s\u3000]/g, "")
    .replace(/[，。、；：？！「」『』（）()【】\[\]〈〉《》…—－\-·,.;:!?'"“”‘’]/g, "")
    .replace(/[0-9０-９]/g, "#");
}

function bigrams(text) {
  const set = new Set();
  for (let index = 0; index < text.length - 1; index += 1) {
    set.add(text.slice(index, index + 2));
  }
  if (text.length === 1) {
    set.add(text);
  }
  return set;
}

function jaccard(left, right) {
  let intersection = 0;
  left.forEach(function (gram) {
    if (right.has(gram)) {
      intersection += 1;
    }
  });
  return intersection / (left.size + right.size - intersection || 1);
}

function clusterSubject(subjectQuestions) {
  const sets = subjectQuestions.map(function (question) {
    return bigrams(normalize(question.stem + " " + (question.options || []).join(" ")));
  });
  const parent = subjectQuestions.map(function (_, index) { return index; });
  function find(index) {
    let current = index;
    while (parent[current] !== current) {
      parent[current] = parent[parent[current]];
      current = parent[current];
    }
    return current;
  }
  function union(left, right) {
    const leftRoot = find(left);
    const rightRoot = find(right);
    if (leftRoot !== rightRoot) {
      parent[rightRoot] = leftRoot;
    }
  }
  for (let left = 0; left < subjectQuestions.length; left += 1) {
    for (let right = left + 1; right < subjectQuestions.length; right += 1) {
      const leftSet = sets[left];
      const rightSet = sets[right];
      if (!leftSet.size || !rightSet.size) {
        continue;
      }
      if (Math.min(leftSet.size, rightSet.size) / Math.max(leftSet.size, rightSet.size) < THRESHOLD) {
        continue;
      }
      if (jaccard(leftSet, rightSet) >= THRESHOLD) {
        union(left, right);
      }
    }
  }
  const groups = new Map();
  subjectQuestions.forEach(function (question, index) {
    const root = find(index);
    if (!groups.has(root)) {
      groups.set(root, []);
    }
    groups.get(root).push(question);
  });
  return Array.from(groups.values()).map(function (group) {
    return group.slice().sort(function (left, right) {
      return String(left.id).localeCompare(String(right.id), "en", { numeric: true });
    });
  }).sort(function (left, right) {
    return String(left[0].id).localeCompare(String(right[0].id), "en", { numeric: true });
  });
}

const byQuestion = {};
const metaSubjects = {};
const subjectIds = Array.from(new Set(questions.map(function (question) { return question.subject; }))).sort();

subjectIds.forEach(function (subject) {
  const subjectQuestions = questions.filter(function (question) { return question.subject === subject; });
  const clusters = clusterSubject(subjectQuestions);
  const sizes = clusters.map(function (cluster) { return cluster.length; });
  const multiSizes = sizes.filter(function (size) { return size > 1; });
  metaSubjects[subject] = {
    questions: subjectQuestions.length,
    types: clusters.length,
    multiTypes: multiSizes.length,
    groupedQuestions: multiSizes.reduce(function (sum, size) { return sum + size; }, 0),
    extraCopies: multiSizes.reduce(function (sum, size) { return sum + size - 1; }, 0),
    largestType: sizes.length ? Math.max.apply(null, sizes) : 0
  };
  clusters.forEach(function (cluster, index) {
    const typeId = subject + "-" + String(index + 1).padStart(4, "0");
    cluster.forEach(function (question) {
      byQuestion[question.id] = typeId;
    });
  });
});

const sortedByQuestion = {};
Object.keys(byQuestion).sort(function (left, right) {
  return String(left).localeCompare(String(right), "en", { numeric: true });
}).forEach(function (id) {
  sortedByQuestion[id] = byQuestion[id];
});

const payload = {
  meta: {
    version: 1,
    threshold: THRESHOLD,
    method: "char-bigram-jaccard-stem-options",
    source: "content-past-exams.js",
    subjects: metaSubjects
  },
  byQuestion: sortedByQuestion
};

const body = [
  "// 由 build-past-exam-types.js 產生；請勿手改。",
  "// 以題幹＋選項的字元 bigram Jaccard 相似度分群；同一 type 視為同一題型。",
  "window.PAST_EXAM_TYPES = " + JSON.stringify(payload, null, 2) + ";",
  ""
].join("\n");
fs.writeFileSync(outputFile, body);
console.log("past exam types", path.relative(root, outputFile), fs.statSync(outputFile).size);
Object.keys(metaSubjects).sort().forEach(function (subject) {
  const meta = metaSubjects[subject];
  console.log(
    "  " + subject + ": " + meta.questions + " 題 → " + meta.types + " 型；" +
    "相似題 " + meta.groupedQuestions + " 題（多出 " + meta.extraCopies + " 題）"
  );
});
