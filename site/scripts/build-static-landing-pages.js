#!/usr/bin/env node
// 產生可供搜尋引擎與 AI 搜尋讀取的靜態落地頁；互動內容仍由 hash SPA 提供。
"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { execFileSync } = require("child_process");

const siteDir = path.resolve(__dirname, "..");
const repoDir = path.resolve(siteDir, "..");
const assetsDir = path.join(siteDir, "assets");
const katex = require(path.join(assetsDir, "katex", "katex.min.js"));
const BASE_URL = "https://analysis.ragdemo.win";

function localDate() {
  const now = new Date();
  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, "0"),
    String(now.getDate()).padStart(2, "0")
  ].join("-");
}

function resolveUpdated() {
  if (process.env.SITE_UPDATED && /^\d{4}-\d{2}-\d{2}$/.test(process.env.SITE_UPDATED)) {
    return process.env.SITE_UPDATED;
  }
  try {
    const dirty = execFileSync("git", ["status", "--porcelain", "--", "site"], {
      cwd: repoDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (dirty) {
      return localDate();
    }
    const committed = execFileSync("git", ["log", "-1", "--format=%cs", "--", "site"], {
      cwd: repoDir,
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"]
    }).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(committed)) {
      return committed;
    }
  } catch (error) {
    /* 沒有 git 或不在 repository 時，退回建置當天。 */
  }
  return localDate();
}

const UPDATED = resolveUpdated();

function loadWindow(files) {
  const context = { window: {} };
  vm.createContext(context);
  files.forEach(function (file) {
    vm.runInContext(fs.readFileSync(path.join(assetsDir, file), "utf8"), context, { filename: file });
  });
  return context.window;
}

const data = loadWindow(["content-core-bundle.js", "content-nobel.js", "content-macro-current.js"]);
const subjects = [
  { slug: "statistics", data: data.STATISTICS_SUBJECT },
  { slug: "macro", data: data.MACRO_SUBJECT },
  { slug: "investment", data: data.INVESTMENT_SUBJECT },
  { slug: "accounting", data: data.ACCOUNTING_SUBJECT },
  { slug: "law", data: data.LAW_SUBJECT },
  { slug: "futures-law", data: data.FUTURES_LAW_SUBJECT },
  { slug: "futures-risk", data: data.FUTURES_RISK_SUBJECT },
  { slug: "futures-derivatives", data: data.FUTURES_DERIVATIVES_SUBJECT }
].filter(function (entry) { return entry.data; });
const forecast = data.EXAM_FORECAST;
const currentEvents = data.MACRO_CURRENT_EVENTS;
const nobel = data.NOBEL_DATA;
const stats = data.PAST_EXAM_STATS || { practice: { subjects: {}, years: {} }, written: { subjects: {} } };

function escapeHtml(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const SUPERSCRIPT_CHARS = {
  "0": "⁰", "1": "¹", "2": "²", "3": "³", "4": "⁴", "5": "⁵", "6": "⁶", "7": "⁷", "8": "⁸", "9": "⁹",
  "+": "⁺", "−": "⁻", "-": "⁻", "=": "⁼", "(": "⁽", ")": "⁾",
  α: "ᵅ", β: "ᵝ", γ: "ᵞ", δ: "ᵟ", ε: "ᵋ", θ: "ᶿ", φ: "ᵠ", χ: "ᵡ",
  a: "ᵃ", b: "ᵇ", c: "ᶜ", d: "ᵈ", e: "ᵉ", f: "ᶠ", g: "ᵍ", h: "ʰ", i: "ⁱ", j: "ʲ", k: "ᵏ", l: "ˡ", m: "ᵐ", n: "ⁿ", o: "ᵒ", p: "ᵖ", r: "ʳ", s: "ˢ", t: "ᵗ", u: "ᵘ", v: "ᵛ", w: "ʷ", x: "ˣ", y: "ʸ", z: "ᶻ",
  A: "ᴬ", B: "ᴮ", D: "ᴰ", E: "ᴱ", G: "ᴳ", H: "ᴴ", I: "ᴵ", J: "ᴶ", K: "ᴷ", L: "ᴸ", M: "ᴹ", N: "ᴺ", O: "ᴼ", P: "ᴾ", R: "ᴿ", T: "ᵀ", U: "ᵁ", V: "ⱽ", W: "ᵂ"
};

const SUBSCRIPT_CHARS = {
  "0": "₀", "1": "₁", "2": "₂", "3": "₃", "4": "₄", "5": "₅", "6": "₆", "7": "₇", "8": "₈", "9": "₉",
  "+": "₊", "−": "₋", "-": "₋", "=": "₌", "(": "₍", ")": "₎",
  a: "ₐ", e: "ₑ", h: "ₕ", i: "ᵢ", j: "ⱼ", k: "ₖ", l: "ₗ", m: "ₘ", n: "ₙ", o: "ₒ", p: "ₚ", r: "ᵣ", s: "ₛ", t: "ₜ", u: "ᵤ", v: "ᵥ", x: "ₓ"
};

const LATEX_SYMBOLS = {
  Delta: "Δ",
  delta: "δ",
  sigma: "σ",
  phi: "φ",
  pi: "π",
  partial: "∂",
  sum: "Σ",
  prod: "Π",
  times: "×",
  cdot: "·",
  approx: "≈",
  le: "≤",
  leq: "≤",
  ge: "≥",
  geq: "≥",
  ne: "≠",
  neq: "≠",
  pm: "±",
  infty: "∞",
  rightarrow: "→",
  Rightarrow: "⇒",
  ln: "ln",
  log: "log",
  exp: "exp",
  max: "max",
  min: "min",
  left: "",
  right: "",
  quad: " ",
  qquad: " "
};

function readGroup(value, start) {
  if (value[start] !== "{") {
    return null;
  }
  let depth = 0;
  for (let index = start; index < value.length; index += 1) {
    if (value[index] === "{") {
      depth += 1;
    } else if (value[index] === "}") {
      depth -= 1;
      if (depth === 0) {
        return { content: value.slice(start + 1, index), end: index + 1 };
      }
    }
  }
  return null;
}

function expandLatexGroups(value) {
  let text = String(value == null ? "" : value);
  let guard = 0;
  while (guard < 100) {
    guard += 1;
    const match = /\\(dfrac|frac|sqrt|text|mathrm|operatorname|textbf|textit)\b/.exec(text);
    if (!match) {
      break;
    }
    const start = match.index;
    let cursor = start + match[0].length;
    while (cursor < text.length && /\s/.test(text[cursor])) {
      cursor += 1;
    }
    const first = readGroup(text, cursor);
    if (!first) {
      text = text.slice(0, start) + text.slice(cursor);
      continue;
    }
    if (match[1] === "frac" || match[1] === "dfrac") {
      let secondStart = first.end;
      while (secondStart < text.length && /\s/.test(text[secondStart])) {
        secondStart += 1;
      }
      const second = readGroup(text, secondStart);
      if (!second) {
        text = text.slice(0, start) + text.slice(first.end);
        continue;
      }
      text = text.slice(0, start) +
        "(" + expandLatexGroups(first.content) + ")/(" + expandLatexGroups(second.content) + ")" +
        text.slice(second.end);
    } else if (match[1] === "sqrt") {
      text = text.slice(0, start) + "√(" + expandLatexGroups(first.content) + ")" + text.slice(first.end);
    } else {
      text = text.slice(0, start) + first.content + text.slice(first.end);
    }
  }
  return text;
}

function latexToPlain(value) {
  let text = String(value == null ? "" : value);
  text = text.replace(/\\\(([\s\S]*?)\\\)/g, function (match, inner) {
    return " " + latexToPlain(inner) + " ";
  });
  text = text.replace(/\\\[([\s\S]*?)\\\]/g, function (match, inner) {
    return " " + latexToPlain(inner) + " ";
  });
  text = expandLatexGroups(text);
  text = text.replace(/\\tilde\{([^{}]*)\}/g, function (match, inner) {
    return expandLatexGroups(inner) + "\u0303";
  });
  text = text.replace(/\\([A-Za-z]+)/g, function (match, command) {
    return Object.prototype.hasOwnProperty.call(LATEX_SYMBOLS, command) ? LATEX_SYMBOLS[command] : "";
  });
  text = text.replace(/\\([%$&_#{}])/g, "$1");
  text = text.replace(/\\[,;! ]/g, " ");
  return text.replace(/\\/g, "").replace(/[{}]/g, "");
}

function scriptText(value, map, kind) {
  const chars = Array.from(value);
  if (chars.length && chars.every(function (char) { return Boolean(map[char]); })) {
    return chars.map(function (char) { return map[char]; }).join("");
  }
  return kind === "sup" ? "的(" + value + ")次方" : "(" + value + ")";
}

function applyPlainScripts(value) {
  return value
    .replace(/(^|[^A-Za-z])e\^\(([^()]*)\)/g, function (match, before, content) {
      return before + "exp(" + content + ")";
    })
    .replace(/(^|[^A-Za-z])e\^\{([^{}]+)\}/g, function (match, before, content) {
      return before + "exp(" + content + ")";
    })
    .replace(/(^|[^A-Za-z])e\^([A-Za-z0-9+\-−]+)/g, function (match, before, content) {
      return before + "exp(" + content + ")";
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉\)）\]])\^\(([^()]*)\)/g, function (match, base, content) {
      return base + scriptText(content, SUPERSCRIPT_CHARS, "sup");
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉\)）\]])\^\{([^{}]+)\}/g, function (match, base, content) {
      return base + scriptText(content, SUPERSCRIPT_CHARS, "sup");
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉\)）\]])\^([A-Za-z0-9α-ωΑ-Ω+\-−]+)/g, function (match, base, content) {
      return base + scriptText(content, SUPERSCRIPT_CHARS, "sup");
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉])\_\(([^()]*)\)/g, function (match, base, content) {
      return base + scriptText(content, SUBSCRIPT_CHARS, "sub");
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉])\_\{([^{}]+)\}/g, function (match, base, content) {
      return base + scriptText(content, SUBSCRIPT_CHARS, "sub");
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉])\_([A-Za-z0-9]+)/g, function (match, base, content) {
      return base + scriptText(content, SUBSCRIPT_CHARS, "sub");
    });
}

function cleanText(value) {
  return applyPlainScripts(latexToPlain(value))
    .replace(/\*\*/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function renderKatex(latex, displayMode) {
  try {
    return katex.renderToString(String(latex == null ? "" : latex), {
      displayMode: Boolean(displayMode),
      throwOnError: false,
      strict: "ignore",
      trust: false
    });
  } catch (error) {
    return '<span class="katex-fallback">' + escapeHtml(latex) + "</span>";
  }
}

function renderPlainSegment(value) {
  return escapeHtml(value)
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉\)）\]])\^\(([^()]*)\)/g, function (match, base, content) {
      return base + "<sup>" + content + "</sup>";
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉\)）\]])\^\{([^{}]+)\}/g, function (match, base, content) {
      return base + "<sup>" + content + "</sup>";
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉\)）\]])\^([A-Za-z0-9α-ωΑ-Ω+\-−]+)/g, function (match, base, content) {
      return base + "<sup>" + content + "</sup>";
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉])\_\(([^()]*)\)/g, function (match, base, content) {
      return base + "<sub>" + content + "</sub>";
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉])\_\{([^{}]+)\}/g, function (match, base, content) {
      return base + "<sub>" + content + "</sub>";
    })
    .replace(/([A-Za-z0-9α-ωΑ-Ω₀-₉])\_([A-Za-z0-9]+)/g, function (match, base, content) {
      return base + "<sub>" + content + "</sub>";
    })
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function renderRichText(value) {
  const text = String(value == null ? "" : value);
  let output = "";
  let cursor = 0;
  while (cursor < text.length) {
    const inlineStart = text.indexOf("\\(", cursor);
    const displayStart = text.indexOf("\\[", cursor);
    let start = -1;
    let closing = "";
    let displayMode = false;
    if (inlineStart !== -1 && (displayStart === -1 || inlineStart < displayStart)) {
      start = inlineStart;
      closing = "\\)";
    } else if (displayStart !== -1) {
      start = displayStart;
      closing = "\\]";
      displayMode = true;
    }
    if (start === -1) {
      output += renderPlainSegment(text.slice(cursor));
      break;
    }
    output += renderPlainSegment(text.slice(cursor, start));
    const end = text.indexOf(closing, start + 2);
    if (end === -1) {
      output += renderPlainSegment(text.slice(start));
      break;
    }
    output += '<span class="inline-math' + (displayMode ? " is-display" : "") + '">' +
      renderKatex(text.slice(start + 2, end), displayMode) +
      "</span>";
    cursor = end + 2;
  }
  return output;
}

function truncateText(value, maxLength) {
  const text = cleanText(value);
  return text.length > maxLength ? text.slice(0, maxLength).trim() + "…" : text;
}

function sectionTitleText(value) {
  return cleanText(value).replace(/^第\s*\d+\s*節\s*/, "").trim();
}

function formatNumber(value) {
  return String(Number(value) || 0).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function percentText(count, total) {
  const value = Number(count) || 0;
  const base = Number(total) || 0;
  return (base ? (value / base) * 100 : 0).toFixed(1) + "%";
}

function subjectStats(subject) {
  let sections = 0;
  let terms = 0;
  (subject.chapters || []).forEach(function (chapter) {
    const keys = new Set();
    (chapter.sections || []).forEach(function (section) {
      sections += 1;
      (Array.isArray(section.terms) ? section.terms : []).forEach(function (term) {
        if (Array.isArray(term) && term[0]) {
          keys.add(term[0]);
        }
      });
    });
    terms += keys.size;
  });
  return { chapters: (subject.chapters || []).length, sections: sections, terms: terms };
}

function prefix(depth) {
  return depth === 2 ? "../../" : "../";
}

function rootHref(depth, hash) {
  return prefix(depth) + "index.html" + (hash || "");
}

function subjectHref(subjectBase, slug) {
  return subjectBase + slug + "/";
}

function chapterHref(chapterBase, id) {
  return chapterBase + id + "/";
}

function staticHref(depth, slug) {
  return depth === 2 ? "../../" + slug + "/" : "../" + slug + "/";
}

function navHtml(depth, subjectBase) {
  return [
    '<nav class="landing-nav" aria-label="主要導覽">',
    '  <a href="' + rootHref(depth) + '">首頁</a>',
    '  <a href="' + subjectHref(subjectBase, "statistics") + '">統計學</a>',
    '  <a href="' + subjectHref(subjectBase, "macro") + '">總體經濟學</a>',
    '  <a href="' + subjectHref(subjectBase, "investment") + '">投資學</a>',
    '  <a href="' + subjectHref(subjectBase, "accounting") + '">會計學</a>',
    '  <a href="' + subjectHref(subjectBase, "law") + '">證券法規</a>',
    '  <a href="' + subjectHref(subjectBase, "futures-law") + '">期貨法規</a>',
    '  <a href="' + subjectHref(subjectBase, "futures-risk") + '">風險管理</a>',
    '  <a href="' + subjectHref(subjectBase, "futures-derivatives") + '">期貨選擇權</a>',
    '  <a href="' + staticHref(depth, "chapters") + '">章節索引</a>',
    '  <a href="' + staticHref(depth, "past-exams") + '">考古題</a>',
    '  <a href="' + rootHref(depth, "#/question-groups") + '">題組解析</a>',
    "</nav>"
  ].join("");
}

function footerHtml(depth, subjectBase) {
  return [
    '<footer class="landing-footer">',
    '  <div class="landing-footer-inner">',
    "    <p><strong>分析師備考站</strong> — 證券投資分析人員與期貨交易分析人員考試的靜態備考筆記與題庫；內容以臺灣官方與繁體中文公開資料整理。</p>",
    '    <nav class="landing-footer-links" aria-label="頁尾導覽">',
    '      <a href="' + rootHref(depth) + '">首頁</a>',
    '      <a href="' + subjectHref(subjectBase, "statistics") + '">統計學</a>',
    '      <a href="' + subjectHref(subjectBase, "macro") + '">總體經濟學</a>',
    '      <a href="' + subjectHref(subjectBase, "investment") + '">投資學</a>',
    '      <a href="' + subjectHref(subjectBase, "accounting") + '">會計學</a>',
    '      <a href="' + subjectHref(subjectBase, "law") + '">證券法規</a>',
    '      <a href="' + subjectHref(subjectBase, "futures-law") + '">期貨法規</a>',
    '      <a href="' + subjectHref(subjectBase, "futures-risk") + '">風險管理</a>',
    '      <a href="' + subjectHref(subjectBase, "futures-derivatives") + '">期貨選擇權</a>',
    '      <a href="' + staticHref(depth, "chapters") + '">章節索引</a>',
    '      <a href="' + staticHref(depth, "past-exams") + '">考古題</a>',
    '      <a href="' + rootHref(depth, "#/question-groups") + '">題組解析</a>',
    '      <a href="' + rootHref(depth, "#/sources") + '">資料來源</a>',
    '      <a href="' + rootHref(depth, "#/lab/mermaid") + '">Mermaid 圖表</a>',
    "    </nav>",
    '    <p class="landing-footer-copy">© 2026 分析師備考站 · 靜態網站，無追蹤、無廣告。內容僅供考試複習，不代表官方認證。</p>',
    "  </div>",
    "</footer>"
  ].join("");
}

function faqHtml(faqs) {
  if (!Array.isArray(faqs) || !faqs.length) {
    return "";
  }
  return [
    '<section class="landing-section">',
    "  <h2>常見問題</h2>",
    '  <div class="home-faq">',
    faqs.map(function (faq) {
      return [
        "<details>",
        "  <summary>" + escapeHtml(faq.question) + "</summary>",
        "  <p>" + escapeHtml(faq.answer) + "</p>",
        "</details>"
      ].join("");
    }).join(""),
    "  </div>",
    "</section>"
  ].join("");
}

function jsonLdForPage(options) {
  const canonical = options.canonical;
  const breadcrumbs = Array.isArray(options.breadcrumbs) && options.breadcrumbs.length
    ? options.breadcrumbs
    : [
        { name: "首頁", item: BASE_URL + "/" },
        { name: options.label, item: canonical }
      ];
  const graph = [
    {
      "@type": "WebPage",
      "@id": canonical + "#webpage",
      "url": canonical,
      "name": options.title,
      "description": options.description,
      "inLanguage": "zh-Hant-TW"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": breadcrumbs.map(function (crumb, index) {
        return {
          "@type": "ListItem",
          "position": index + 1,
          "name": crumb.name,
          "item": crumb.item
        };
      })
    },
    {
      "@type": "LearningResource",
      "@id": canonical + "#resource",
      "name": options.label,
      "description": options.description,
      "url": canonical,
      "inLanguage": "zh-Hant-TW",
      "isAccessibleForFree": true,
      "learningResourceType": options.resourceType || "備考筆記與題庫",
      "educationalLevel": "證券投資分析人員考試",
      "provider": {
        "@type": "EducationalOrganization",
        "name": "分析師備考站",
        "url": BASE_URL + "/"
      }
    }
  ];
  if (Array.isArray(options.faqs) && options.faqs.length) {
    graph.push({
      "@type": "FAQPage",
      "@id": canonical + "#faq",
      "mainEntity": options.faqs.map(function (faq) {
        return {
          "@type": "Question",
          "name": faq.question,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": faq.answer
          }
        };
      })
    });
  }
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }, null, 2);
}

function pageHtml(options) {
  const depth = options.depth;
  const assetPrefix = prefix(depth);
  return [
    "<!doctype html>",
    '<html lang="zh-Hant-TW" data-site-style="apple">',
    "<head>",
    '  <meta charset="utf-8">',
    '  <meta name="viewport" content="width=device-width, initial-scale=1">',
    "  <title>" + escapeHtml(options.title) + "</title>",
    '  <meta name="description" content="' + escapeHtml(options.description) + '">',
    '  <meta name="robots" content="index,follow,max-image-preview:large,max-snippet:-1,max-video-preview:-1">',
    '  <meta name="author" content="分析師備考站">',
    '  <meta name="theme-color" content="#f5f5f7">',
    '  <link rel="canonical" href="' + options.canonical + '">',
    '  <meta property="og:type" content="website">',
    '  <meta property="og:locale" content="zh_TW">',
    '  <meta property="og:site_name" content="分析師備考站">',
    '  <meta property="og:title" content="' + escapeHtml(options.title) + '">',
    '  <meta property="og:description" content="' + escapeHtml(options.description) + '">',
    '  <meta property="og:url" content="' + options.canonical + '">',
    '  <meta property="og:image" content="' + BASE_URL + '/assets/og-cover.jpg">',
    '  <meta property="og:image:type" content="image/png">',
    '  <meta property="og:image:width" content="1200">',
    '  <meta property="og:image:height" content="630">',
    '  <meta property="og:image:alt" content="分析師備考站：證券投資分析人員考試備考">',
    '  <meta name="twitter:card" content="summary_large_image">',
    '  <meta name="twitter:title" content="' + escapeHtml(options.title) + '">',
    '  <meta name="twitter:description" content="' + escapeHtml(options.description) + '">',
    '  <meta name="twitter:image" content="' + BASE_URL + '/assets/og-cover.jpg">',
    '  <link rel="stylesheet" href="' + assetPrefix + 'assets/katex/katex.min.css">',
    '  <link rel="stylesheet" href="' + assetPrefix + 'assets/styles.css">',
    '  <link rel="icon" href="' + assetPrefix + 'assets/favicon.svg" type="image/svg+xml">',
    "  <script>",
    "    (function () {",
    "      try {",
    '        var saved = localStorage.getItem("analyst-theme");',
    '        var siteStyle = localStorage.getItem("analyst-site-style") || localStorage.getItem("analyst-pele-style");',
    '        var dark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;',
    '        document.documentElement.dataset.theme = saved || (dark ? "dark" : "light");',
    '        document.documentElement.dataset.siteStyle = siteStyle || "apple";',
    "      } catch (error) {",
    '        document.documentElement.dataset.theme = "light";',
    '        document.documentElement.dataset.siteStyle = "apple";',
    "      }",
    "    })();",
    "  </script>",
    '  <script type="application/ld+json">',
    jsonLdForPage(options),
    "  </script>",
    "</head>",
    "<body>",
    '<header class="landing-header">',
    '  <div class="landing-header-inner">',
    '    <a class="brand" href="' + rootHref(depth) + '">',
    '      <span class="brand-mark" aria-hidden="true">析</span>',
    '      <span class="brand-text"><strong>分析師備考站</strong><small>證券投資分析人員備考</small></span>',
    "    </a>",
    navHtml(depth, options.subjectBase || "../subjects/"),
    "  </div>",
    "</header>",
    '<main class="page landing-page">',
    options.body,
    "</main>",
    footerHtml(depth, options.subjectBase || "../subjects/"),
    '<script src="' + assetPrefix + 'assets/quick-nav-tooltip.js"></script>',
    "</body>",
    "</html>",
    ""
  ].join("\n");
}

function writePage(relativePath, html) {
  const output = path.join(siteDir, relativePath, "index.html");
  fs.mkdirSync(path.dirname(output), { recursive: true });
  fs.writeFileSync(output, html);
  return "site/" + relativePath + "/";
}

function subjectQuickNav(subject, slug, activeChapterId) {
  const homeLabel = slug === "law" ? "證券法規首頁" : subject.name + "首頁";
  const homeActive = !activeChapterId;
  const specialLink = slug === "macro"
    ? '<a class="subject-quick-nav-num" href="' + rootHref(2, "#/macro/special") + '" data-tooltip="第 15 章 總體經濟特殊情形圖解（補充）" aria-label="第 15 章 總體經濟特殊情形圖解（補充）">15</a>'
    : "";
  const formulaHref = slug === "macro" ? "#/macro/formulas" : slug === "investment" ? "#/investment/chapter-formulas" : slug === "statistics" ? "#/statistics/formulas" : "";
  const formulaLabel = subject.name + "公式專區";
  const formulaLink = formulaHref
    ? '<a class="subject-quick-nav-formula" href="' + rootHref(2, formulaHref) + '" data-tooltip="' + escapeHtml(formulaLabel) + '" aria-label="' + escapeHtml(formulaLabel) + '">公式專區</a>'
    : "";
  return [
    '<nav class="subject-quick-nav" aria-label="快速切換章節">',
    '  <div class="subject-quick-nav-list">',
    '    <a class="subject-quick-nav-home' + (homeActive ? " is-active" : "") + '" href="' + rootHref(2, "#/subject/" + slug) + '"' + (homeActive ? ' aria-current="page"' : "") + ">" + escapeHtml(homeLabel) + "</a>",
    (subject.chapters || []).map(function (chapter) {
      const chapterLabel = "第 " + chapter.number + " 章 " + cleanText(chapter.title);
      const active = chapter.id === activeChapterId;
      return '<a class="subject-quick-nav-num' + (active ? " is-active" : "") + '" href="' + rootHref(2, "#/chapter/" + chapter.id) + '" data-tooltip="' + escapeHtml(chapterLabel) + '" aria-label="' + escapeHtml(chapterLabel) + '"' + (active ? ' aria-current="page"' : "") + ">" + escapeHtml(String(chapter.number || "").padStart(2, "0")) + "</a>";
    }).join(""),
    specialLink,
    formulaLink,
    "  </div>",
    "</nav>"
  ].join("");
}

function subjectPage(subject, slug) {
  const statsForSubject = subjectStats(subject);
  const isFutures = String(slug).indexOf("futures-") === 0;
  const isStatistics = slug === "statistics";
  const questions = Number((stats.practice.subjects || {})[slug]) || 0;
  const written = Number((stats.written.subjects || {})[slug]) || 0;
  const yearRange = isFutures ? "105–115" : "107–115";
  const practiceHref = rootHref(2, "#/past-exams?year=all&" + (isFutures ? "exam=futures&" : "") + "subject=" + encodeURIComponent(slug));
  const tagline = cleanText(subject.tagline || subject.description || "");
  const description = cleanText(subject.description || subject.tagline || "");
  const canonical = BASE_URL + "/subjects/" + slug + "/";
  const faqs = [
    {
      question: "這一科包含幾章？",
      answer: subject.name + "共 " + statsForSubject.chapters + " 章、" + statsForSubject.sections + (isStatistics ? " 個學習重點。" : " 個學習單元。")
    },
    {
      question: "有考古題可以練習嗎？",
      answer: isStatistics
        ? "統計學是共同基礎科目，本身沒有官方考古題；互動版會把已人工確認的投資學、總體經濟、風險管理與衍生性商品考古題連到對應統計單元，另有 152 題本站自編公式計算練習，附答案與步驟。"
        : "有。考古題練習庫收錄 " + yearRange + " 年 " + formatNumber(questions) + " 題" + subject.name + "選擇題" + (written ? "，並可搭配 " + formatNumber(written) + " 題計算／申論題" : "") + "。"
    },
    {
      question: "需要先讀完所有章節嗎？",
      answer: "不必。建議先看章節地圖與考試重點，再用名詞卡與考古題找出弱點；完整內容仍在互動版章節頁。"
    }
  ];
  const chapters = (subject.chapters || []).map(function (chapter) {
    const chapterStats = subjectStats({ chapters: [chapter] });
    const chapterPractice = Number(((stats.practice.chapters || {})[chapter.id] || {}).count) || 0;
    const chapterWritten = Number(((stats.written.chapters || {})[chapter.id] || {}).count) || 0;
    const meta = isStatistics
      ? '<span>' + chapterStats.sections + " 節</span><span>" + chapterStats.terms + ' 個名詞</span><span>共同基礎</span><a href="' + chapterHref("../../chapters/", chapter.id) + '">閱讀章節 →</a>'
      : '<span>' + chapterStats.sections + " 節</span><span>" + chapterStats.terms + ' 個名詞</span><span>選擇題 ' + formatNumber(chapterPractice) + " 題 · 頻率 " + percentText(chapterPractice, questions) + '</span><span>申論題 ' + formatNumber(chapterWritten) + " 題 · 頻率 " + percentText(chapterWritten, written) + '</span><a href="' + chapterHref("../../chapters/", chapter.id) + '">閱讀章節 →</a>';
    return [
      '<article class="landing-chapter">',
      '  <div class="landing-chapter-head"><span>' + escapeHtml(String(chapter.number || "").padStart(2, "0")) + "</span><h3>" + escapeHtml(cleanText(chapter.title)) + "</h3></div>",
      "  <p>" + escapeHtml(cleanText(chapter.summary || "")) + "</p>",
      '  <div class="landing-chapter-meta">' + meta + "</div>",
      "</article>"
    ].join("");
  }).join("");
  const specialGroups = data.MACRO_SPECIAL_GROUPS || [];
  const specialCases = data.MACRO_SPECIAL_CASES || [];
  const specialSection = slug === "macro" && specialCases.length
    ? [
        '<section class="landing-section">',
        '  <div class="section-heading"><div><p class="eyebrow">特殊情形</p><h2>總體經濟特殊情形圖解</h2><p>' + specialCases.length + " 張圖、" + specialGroups.length + ' 個模型組別，依模型提出年代排序；完整圖形與對照總表見互動版特殊情形頁。</p></div></div>',
        '  <div class="landing-actions"><a class="btn btn-primary" href="' + rootHref(2, "#/macro/special") + '">在互動版查看圖解 →</a></div>',
        '  <ul class="landing-list">' + specialCases.map(function (item) {
          return "<li>" + escapeHtml(item[1]) + "</li>";
        }).join("") + "</ul>",
        "</section>"
      ].join("")
    : "";
  const body = [
    subjectQuickNav(subject, slug),
    '<section class="landing-hero">',
    '  <p class="eyebrow">科目總覽 · ' + (isStatistics ? "共同基礎科目" : (isFutures ? "期貨交易分析人員考試" : "證券投資分析人員考試")) + "</p>",
    "  <h1>" + escapeHtml(subject.name) + "</h1>",
    '  <p class="lede">' + escapeHtml(description) + "</p>",
    '  <div class="landing-stats">',
    "    <div><strong>" + statsForSubject.chapters + "</strong><span>章</span></div>",
    "    <div><strong>" + statsForSubject.sections + "</strong><span>" + (isStatistics ? "學習重點" : "學習單元") + "</span></div>",
    "    <div><strong>" + formatNumber(statsForSubject.terms) + "</strong><span>名詞卡</span></div>",
    "    <div><strong>" + (isStatistics ? (subject.parts || []).length : formatNumber(questions)) + "</strong><span>" + (isStatistics ? "階段" : "選擇題") + "</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(2, "#/subject/" + slug) + '">進入互動版 →</a>',
    isStatistics
      ? '    <a class="btn" href="' + staticHref(2, "chapters") + '">看章節索引</a>'
      : '    <a class="btn" href="' + practiceHref + '">練本科考古題</a>',
    isStatistics ? "" : '    <a class="btn" href="' + rootHref(2, "#/question-groups") + '">看題組解析</a>',
    "  </div>",
    "</section>",
    isStatistics ? statisticsCoverageSection() : "",
    '<section class="landing-section">',
    '  <div class="section-heading"><div><p class="eyebrow">章節範圍</p><h2>' + statsForSubject.chapters + " 章完整目錄</h2><p>點章節可直接進入互動版，閱讀名詞、考試重點、公式與考古題。</p></div></div>",
    '  <div class="landing-chapter-list">' + chapters + "</div>",
    "</section>",
    specialSection,
    '<section class="landing-section">',
    "  <h2>準備方式</h2>",
    '  <ol class="landing-steps">',
    "    <li><strong>先建立章節地圖：</strong>從目錄掌握先後順序，不從第一頁硬背。</li>",
    "    <li><strong>用名詞與考點收斂：</strong>每章先讀核心概念，再用名詞卡與考試重點確認定義。</li>",
    "    <li><strong>用考古題驗收：</strong>先作答再看解析，把錯題連回對應章節補強。</li>",
    "  </ol>",
    "</section>",
    faqHtml(faqs)
  ].join("");
  return {
    relativePath: "subjects/" + slug,
    html: pageHtml({
      depth: 2,
      title: subject.name + "｜" + (isStatistics ? "共同基礎科目" : (isFutures ? "期貨交易分析人員考試" : "證券投資分析人員考試")) + "備考筆記｜分析師備考站",
      description: subject.name + "：" + tagline + " 共 " + statsForSubject.chapters + " 章、" + statsForSubject.sections + (isStatistics ? " 個學習重點" : " 個學習單元") + "；含名詞、考試重點、公式與相關考古題。",
      canonical: canonical,
      label: subject.name,
      body: body,
      faqs: faqs,
      subjectBase: "../"
    })
  };
}

function pastExamsPage() {
  const practice = stats.practice || {};
  const written = stats.written || {};
  const years = Object.keys(practice.years || {}).sort();
  const subjectsMap = { macro: "總體經濟學", investment: "投資學", accounting: "會計學", law: "證券法規", "futures-law": "期貨法規與自律規範", "futures-risk": "衍生性商品之風險管理", "futures-derivatives": "期貨、選擇權與其他衍生性商品" };
  const yearItems = years.map(function (year) {
    const info = practice.years[year] || {};
    return [
      '<div class="landing-item">',
      "  <strong>" + year + " 年</strong>",
      "  <span>" + formatNumber(info.count || 0) + " 題選擇題</span>",
      "  <span>" + ((info.sessions && Object.keys(info.sessions).length) || 0) + " 個場次</span>",
      "</div>"
    ].join("");
  }).join("");
  const subjectItems = Object.keys(subjectsMap).map(function (key) {
    return [
      '<div class="landing-item">',
      "  <strong>" + subjectsMap[key] + "</strong>",
      "  <span>" + formatNumber((practice.subjects || {})[key] || 0) + " 題選擇題</span>",
      "  <span>" + formatNumber((written.subjects || {})[key] || 0) + " 題計算／申論</span>",
      "</div>"
    ].join("");
  }).join("");
  const faqs = [
    { question: "可以只看答案嗎？", answer: "可以。除了練習模式，也有瀏覽模式；第一次看答案時載入逐選項參考解析，並保留官方答案對照。" },
    { question: "練習紀錄會上傳嗎？", answer: "不會。作答紀錄只存在瀏覽器的 localStorage，不會送到任何伺服器。" },
    { question: "有計算／申論題嗎？", answer: "有。另收錄 105–115 年 " + formatNumber(written.total || 0) + " 題計算／申論題，附完整參考解答與章節出處。" }
  ];
  const body = [
    '<section class="landing-hero">',
    '  <p class="eyebrow">題庫總覽 · 證券與期貨分析人員考試</p>',
    "  <h1>考古題練習庫</h1>",
    `  <p class="lede">收錄證券四科 107–115 年與期貨三科 105–115 年，共 ${formatNumber(practice.total || 0)} 題選擇題與 ${formatNumber(written.total || 0)} 題計算／申論題；可依考試、年度、科目與考試次別篩選，先作答再看答案。</p>`,
    '  <div class="landing-stats">',
    "    <div><strong>" + formatNumber(practice.total || 0) + "</strong><span>選擇題</span></div>",
    "    <div><strong>" + formatNumber(written.total || 0) + "</strong><span>計算／申論</span></div>",
    "    <div><strong>" + Object.keys(practice.sessions || {}).length + "</strong><span>考試次別</span></div>",
    "    <div><strong>" + years.length + "</strong><span>年度</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(1, "#/past-exams") + '">開始練考古題 →</a>',
    '    <a class="btn" href="' + rootHref(1, "#/past-exams/written") + '">練計算／申論題</a>',
    "  </div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>年度題數</h2>",
    '  <div class="landing-grid">' + yearItems + "</div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>科目分布</h2>",
    '  <div class="landing-grid">' + subjectItems + "</div>",
    "</section>",
    faqHtml(faqs)
  ].join("");
  return {
    relativePath: "past-exams",
    html: pageHtml({
      depth: 1,
      title: "考古題練習庫｜證券與期貨分析人員考試｜分析師備考站",
      description: "證券四科 107–115 年與期貨三科 105–115 年，共 " + formatNumber(practice.total || 0) + " 題選擇題與 " + formatNumber(written.total || 0) + " 題計算／申論題；逐選項解析、官方答案對照、考試／年度／科目篩選與完整參考解答。",
      canonical: BASE_URL + "/past-exams/",
      label: "考古題練習庫",
      body: body,
      faqs: faqs,
      resourceType: "考古題庫",
      subjectBase: "../subjects/"
    })
  };
}

function forecastPage() {
  const counts = (forecast && forecast.meta && forecast.meta.counts) || {};
  const items = [
    ["總體經濟學", counts.macro || 0],
    ["投資學", counts.investment || 0],
    ["會計學", counts.accounting || 0],
    ["證券法規", counts.law || 0]
  ].map(function (entry) {
    return '<div class="landing-item"><strong>' + entry[0] + "</strong><span>" + entry[1] + " 題組</span></div>";
  }).join("");
  const faqs = [
    { question: "考前猜題是官方題目嗎？", answer: "不是。這是依理論覆蓋率、時事關聯與跨章節命題價值整理的模擬猜題，不代表實際命中率。" },
    { question: "有完整解答嗎？", answer: "有。118 個部分都有完整參考解答，另含 39 條整合公式、6 組跨章節整合與 2 組敏感度分析。" },
    { question: "可以依科目篩選嗎？", answer: "可以。互動版提供全部／總體／投資／會計／法規分頁，以及關鍵字、程度、題型與主題篩選。" }
  ];
  const body = [
    '<section class="landing-hero">',
    '  <p class="eyebrow">考前總複習 · 2026 年 12 月</p>',
    "  <h1>考前猜題</h1>",
    '  <p class="lede">總體經濟學 × 投資學 × 會計學 × 證券法規：97 題組／118 個部分、39 條整合公式、6 組跨章節整合與 2 組敏感度分析。</p>',
    '  <div class="landing-stats">',
    "    <div><strong>97</strong><span>題組</span></div>",
    "    <div><strong>118</strong><span>部分</span></div>",
    "    <div><strong>38</strong><span>整合公式</span></div>",
    "    <div><strong>2</strong><span>敏感度分析</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(1, "#/exam-forecast") + '">查看考前猜題 →</a>',
    '    <a class="btn" href="' + rootHref(1, "#/past-exams/written") + '">練計算／申論題</a>',
    "  </div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>四科題組</h2>",
    '  <div class="landing-grid">' + items + "</div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>怎麼使用</h2>",
    '  <ol class="landing-steps">',
    "    <li><strong>先做整合題：</strong>把多個章節串成完整案例，練習申論與計算混合題。</li>",
    "    <li><strong>再看主題題：</strong>依科目、程度與題型篩選，針對弱點補強。</li>",
    "    <li><strong>最後對答案：</strong>完整解答與公式都在互動版；考前請以官方公告更新時事數據。</li>",
    "  </ol>",
    "</section>",
    faqHtml(faqs)
  ].join("");
  return {
    relativePath: "exam-forecast",
    html: pageHtml({
      depth: 1,
      title: "2026 年 12 月考前猜題｜證券投資分析人員考試｜分析師備考站",
      description: "2026 年 12 月四科 97 題組／118 個部分考前猜題，含完整解答、39 條整合公式、6 組跨章節整合與 2 組敏感度分析。",
      canonical: BASE_URL + "/exam-forecast/",
      label: "考前猜題",
      body: body,
      faqs: faqs,
      resourceType: "考前猜題與解答",
      subjectBase: "../subjects/"
    })
  };
}

function currentPage() {
  const events = (currentEvents && currentEvents.events) || [];
  const themes = (currentEvents && currentEvents.top20 && currentEvents.top20.themes) || [];
  const eventItems = events.map(function (event) {
    return '<div class="landing-item"><strong>' + escapeHtml(cleanText(event.title)) + "</strong><span>" + escapeHtml(cleanText(event.period || "")) + "</span></div>";
  }).join("");
  const themeItems = themes.map(function (theme) {
    return '<li><strong>' + escapeHtml(cleanText(theme.title)) + "：</strong>" + escapeHtml(cleanText(theme.text)) + "</li>";
  }).join("");
  const faqs = [
    { question: "這裡有幾個時事主題？", answer: "15 個近二年國際金融與臺灣總經政策主題，其中 12 個主題附有 KaTeX 公式。" },
    { question: "有美國重大經濟新聞的整理嗎？", answer: "有。20 則美國重大經濟新聞已精準摘要並分配至相關主題卡，另有 8 大主題與 5 題綜合申論。" },
    { question: "時事數字可以直接背嗎？", answer: "不建議。時事數字與政策會變動，頁面提供答題框架與查證入口；考前請更新官方資料。" }
  ];
  const body = [
    '<section class="landing-hero">',
    '  <p class="eyebrow">考前猜題 · 近二年時事</p>',
    "  <h1>近二年重要國際金融時事與總經政策</h1>",
    '  <p class="lede">整理 2024–2026 年常考的國際金融時事與臺灣政策，包含 15 個主題、20 則美國重大經濟新聞摘要、8 大主題與 5 題綜合申論。</p>',
    '  <div class="landing-stats">',
    "    <div><strong>15</strong><span>時事主題</span></div>",
    "    <div><strong>20</strong><span>新聞摘要</span></div>",
    "    <div><strong>8</strong><span>優先主題</span></div>",
    "    <div><strong>5</strong><span>綜合申論</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(1, "#/macro-current") + '">查看完整時事 →</a>',
    '    <a class="btn" href="' + rootHref(1, "#/exam-forecast") + '">回考前猜題</a>',
    "  </div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>15 個時事主題</h2>",
    '  <div class="landing-grid">' + eventItems + "</div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>8 大優先主題</h2>",
    '  <ul class="landing-list">' + themeItems + "</ul>",
    "</section>",
    faqHtml(faqs)
  ].join("");
  return {
    relativePath: "macro-current",
    html: pageHtml({
      depth: 1,
      title: "近二年總經時事與美國重大經濟新聞｜證券投資分析人員考試｜分析師備考站",
      description: "15 個近二年國際金融與臺灣總經政策主題、20 則美國重大經濟新聞摘要、8 大主題、5 題綜合申論與 KaTeX 公式。",
      canonical: BASE_URL + "/macro-current/",
      label: "近二年總經時事",
      body: body,
      faqs: faqs,
      resourceType: "時事整理與考試框架",
      subjectBase: "../subjects/"
    })
  };
}

function nobelPage() {
  const groups = (nobel && nobel.groups) || [];
  const rows = (nobel && nobel.rows) || [];
  const recent = rows.slice(-8).map(function (row) {
    return '<li><strong>' + row.year + "：</strong>" + escapeHtml(cleanText(row.laureates)) + " — " + escapeHtml(cleanText(row.field)) + "</li>";
  }).join("");
  const groupItems = groups.map(function (group) {
    return '<div class="landing-item"><strong>' + escapeHtml(cleanText(group.title)) + "</strong><span>" + escapeHtml(cleanText(group.description || "")) + "</span></div>";
  }).join("");
  const faqs = [
    { question: "諾貝爾頁有幾屆資料？", answer: "收錄 1969–2026 年共 58 屆，依 17 組代表模型整理。" },
    { question: "可以依年份跳到模型嗎？", answer: "可以。互動版提供年份下拉與屆別晶片，選取後切換所屬模型並顯示該屆得主、公式與屆別資料。" },
    { question: "2026 屆得主是誰？", answer: "2026 屆為 Robert E. Hall 與 Michael Woodford，官方獎項說明為「for microeconomic foundations of macroeconomic stabilisation」。" }
  ];
  const body = [
    '<section class="landing-hero">',
    '  <p class="eyebrow">諾貝爾經濟學獎 · 1969–2026</p>',
    "  <h1>17 組諾貝爾經濟學獎模型</h1>",
    '  <p class="lede">將 58 屆諾貝爾經濟學獎得主、主要理論與代表模型，整理成 17 組可切換屆別的模型卡；可依年份跳到所屬模型。</p>',
    '  <div class="landing-stats">',
    "    <div><strong>58</strong><span>屆年份</span></div>",
    "    <div><strong>17</strong><span>模型組</span></div>",
    "    <div><strong>2026</strong><span>最新屆</span></div>",
    "    <div><strong>Hall &amp; Woodford</strong><span>2026 得主</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(1, "#/nobel") + '">查看諾貝爾模型 →</a>',
    '    <a class="btn" href="' + rootHref(1, "#/question-groups") + '">看題組解析</a>',
    "  </div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>17 組代表模型</h2>",
    '  <div class="landing-grid">' + groupItems + "</div>",
    "</section>",
    '<section class="landing-section">',
    "  <h2>最近 8 屆</h2>",
    '  <ul class="landing-list">' + recent + "</ul>",
    "</section>",
    faqHtml(faqs)
  ].join("");
  return {
    relativePath: "nobel",
    html: pageHtml({
      depth: 1,
      title: "17 組諾貝爾經濟學獎模型｜58 屆年份與得主｜分析師備考站",
      description: "1969–2026 年 58 屆諾貝爾經濟學獎、17 組代表模型與屆別切換；收錄得主、主要理論、公式與 2026 Hall／Woodford。",
      canonical: BASE_URL + "/nobel/",
      label: "諾貝爾經濟學獎模型",
      body: body,
      faqs: faqs,
      resourceType: "諾貝爾經濟學獎模型整理",
      subjectBase: "../subjects/"
    })
  };
}

function landingTableHtml(table) {
  if (!table || !Array.isArray(table.columns) || !Array.isArray(table.rows)) {
    return "";
  }
  return [
    '<div class="landing-table-wrap">',
    '<table class="landing-table">',
    table.title ? '<caption>' + renderRichText(table.title) + '</caption>' : '',
    '<thead><tr>' + table.columns.map(function (column) { return '<th scope="col">' + escapeHtml(column) + '</th>'; }).join('') + '</tr></thead>',
    '<tbody>' + table.rows.map(function (row) {
      return '<tr>' + (Array.isArray(row) ? row : []).map(function (cell) { return '<td>' + renderRichText(cell) + '</td>'; }).join('') + '</tr>';
    }).join('') + '</tbody>',
    '</table>',
    table.note ? '<p class="landing-note">' + renderRichText(table.note) + '</p>' : '',
    '</div>'
  ].join('');
}

function statisticsCoverageSection() {
  const concepts = Array.isArray(data.STATISTICS_CONCEPTS) ? data.STATISTICS_CONCEPTS : [];
  const formulas = Array.isArray(data.STATISTICS_FORMULAS) ? data.STATISTICS_FORMULAS : [];
  const links = data.STAT_QUESTION_LINKS || {};
  const conceptIds = new Set(concepts.map(function (concept) { return concept.id; }));
  const linked = new Set();
  Object.keys(links).forEach(function (questionId) {
    (Array.isArray(links[questionId]) ? links[questionId] : []).forEach(function (ref) {
      if (ref && conceptIds.has(ref.conceptId)) {
        linked.add(ref.conceptId);
      }
    });
  });
  const missing = concepts.filter(function (concept) { return !linked.has(concept.id); });
  const missingFormulas = formulas.filter(function (formula) { return !linked.has(formula.conceptId); });
  const coveredFormulas = formulas.length - missingFormulas.length;
  const exercises = Array.isArray(data.STATISTICS_EXERCISES) ? data.STATISTICS_EXERCISES : [];
  const exerciseFormulaIds = new Set(exercises.map(function (exercise) { return exercise.formulaId; }));
  const zeroQuestionFormulasWithExercise = missingFormulas.filter(function (formula) { return exerciseFormulaIds.has(formula.id); });
  const percent = concepts.length ? Math.round((linked.size / concepts.length) * 100) : 0;
  return [
    '<section class="landing-section" id="stat-coverage">',
    '  <div class="section-heading"><div><p class="eyebrow">知識覆蓋率 · P0 / P1</p><h2>概念、考古題與計算練習</h2><p>以人工確認的考古題關聯與本站自編練習計算；暫無直接題目的概念不代表教材缺失。</p></div></div>',
    '  <div class="landing-term-grid">',
    '    <div class="landing-term"><strong>' + linked.size + ' / ' + concepts.length + '（' + percent + '%）</strong><p>概念有直接考古題</p></div>',
    '    <div class="landing-term"><strong>' + Object.keys(links).length + '</strong><p>已人工確認題目</p></div>',
    '    <div class="landing-term"><strong>' + coveredFormulas + ' / ' + formulas.length + '</strong><p>公式所屬概念有題目</p></div>',
    '    <div class="landing-term"><strong>' + exerciseFormulaIds.size + ' / ' + formulas.length + '</strong><p>公式有專屬計算練習</p></div>',
    '    <div class="landing-term"><strong>' + zeroQuestionFormulasWithExercise.length + ' / ' + missingFormulas.length + '</strong><p>零題目公式已補練習</p></div>',
    '    <div class="landing-term"><strong>' + missing.length + '</strong><p>待補直接題目的概念</p></div>',
    '  </div>',
    missing.length ? '  <p class="landing-note">待補概念：' + missing.map(function (concept) { return escapeHtml(concept.title); }).join("、") + '</p>' : '',
    missingFormulas.length ? '  <details class="landing-note"><summary>查看 ' + missingFormulas.length + ' 條所屬概念尚無官方考古題的公式</summary><ul>' + missingFormulas.map(function (formula) { return '<li>' + escapeHtml(formula.name) + (exerciseFormulaIds.has(formula.id) ? '（已有計算練習）' : '') + '</li>'; }).join("") + '</ul></details>' : '',
    '  <div class="landing-actions"><a class="btn btn-primary" href="' + rootHref(2, "#/statistics/practice") + '">前往 ' + exercises.length + ' 題計算練習 →</a></div>',
    "</section>"
  ].join("");
}

function chapterPage(subject, slug, chapter, index) {
  const isFutures = String(subject.id).indexOf("futures-") === 0;
  const isStatistics = subject.id === "statistics";
  const yearRange = isFutures ? "105–115" : "107–115";
  const chapterPracticeHref = rootHref(2, "#/past-exams?chapter=" + encodeURIComponent(chapter.id));
  const formulaTex = data.FORMULA_TEX || {};
  const sections = Array.isArray(chapter.sections) ? chapter.sections : [];
  const terms = [];
  const termKeys = new Set();
  const points = [];
  const formulas = [];
  const formulaKeys = new Set();
  function pushFormula(value) {
    const source = String(value == null ? "" : value).trim();
    if (!source) return;
    const key = source.replace(/^\\\(|\\\)$/g, "").replace(/\\dfrac/g, "\\frac").replace(/\s+/g, "");
    if (!key || formulaKeys.has(key)) return;
    formulaKeys.add(key);
    formulas.push(source.indexOf("\\(") === 0 ? source : "\\(" + source + "\\)");
  }
  sections.forEach(function (section) {
    (Array.isArray(section.terms) ? section.terms : []).forEach(function (term) {
      if (Array.isArray(term) && term[0]) {
        const key = cleanText(term[0]);
        if (!termKeys.has(key)) {
          termKeys.add(key);
          terms.push(term);
        }
      }
    });
    (Array.isArray(section.points) ? section.points : []).forEach(function (point) {
      if (cleanText(point)) {
        points.push(point);
      }
    });
    const texEntry = formulaTex[chapter.id + "::" + section.title];
    const tex = typeof texEntry === "string" ? texEntry : texEntry && texEntry.tex;
    if (!isStatistics) {
      if (tex) {
        pushFormula(tex);
      } else if (cleanText(section.formula)) {
        pushFormula(String(section.formula));
      }
    }
  });
  if (isStatistics && Array.isArray(data.STATISTICS_CONCEPTS) && Array.isArray(data.STATISTICS_FORMULAS)) {
    const conceptChapters = new Map();
    data.STATISTICS_CONCEPTS.forEach(function (concept) {
      if (concept && concept.id) {
        conceptChapters.set(concept.id, concept.chapterId);
      }
    });
    data.STATISTICS_FORMULAS.forEach(function (formula) {
      if (formula && formula.latex && conceptChapters.get(formula.conceptId) === chapter.id) {
        pushFormula(formula.latex);
      }
    });
  }
  const practice = Number((stats.practice.chapters || {})[chapter.id] && (stats.practice.chapters || {})[chapter.id].count) || 0;
  const written = Number((stats.written.chapters || {})[chapter.id] && (stats.written.chapters || {})[chapter.id].count) || 0;
  const chapterNumber = chapter.number || index + 1;
  const chapterName = "第 " + chapterNumber + " 章 " + cleanText(chapter.title);
  const canonical = BASE_URL + "/chapters/" + chapter.id + "/";
  const subjectPage = subjectHref("../../subjects/", slug);
  const summary = cleanText(chapter.summary || "");
  const prev = subject.chapters[index - 1];
  const next = subject.chapters[index + 1];
  const faqs = [
    {
      question: "這章主要內容是什麼？",
      answer: summary || "本章整理核心概念、名詞、考試重點與公式。"
    },
    {
      question: "這章有考古題嗎？",
      answer: isStatistics
        ? "統計學本身沒有官方考古題；互動版會把已人工確認的投資學、總體經濟、風險管理與衍生性商品考古題連到本章統計概念。"
        : yearRange + " 年考古題中，本章共有 " + formatNumber(practice) + " 題選擇題與 " + formatNumber(written) + " 題計算／申論題可練習。"
    },
    {
      question: "公式與名詞要到哪裡看？",
      answer: "本頁先列名詞與考試重點；完整公式、圖表與逐選項解析請進入互動版章節頁。"
    }
  ];
  const sectionCards = sections.map(function (section, sectionIndex) {
    const firstSub = Array.isArray(section.subsections) ? section.subsections[0] : null;
    const termCount = Array.isArray(section.terms) ? section.terms.length : 0;
    const metaLabel = termCount ? termCount + " 個名詞" : (section.table ? "比較表" : "本節重點");
    const subNote = firstSub ? [
      '  <p class="landing-subsection-note"><strong>' + escapeHtml(truncateText(cleanText(firstSub.title || ""), 80)) + '：</strong>' +
        escapeHtml(truncateText((firstSub.body || [])[0] || "", 180)) + "</p>"
    ].join("") : "";
    const crossLinks = Array.isArray(section.crossLinks) ? section.crossLinks : [];
    const crossNote = crossLinks.length
      ? '  <p class="landing-note"><strong>跨科連結：</strong>' + crossLinks.map(function (link) {
          return '<a class="text-link" href="' + rootHref(2, link.href || "#") + '">' + escapeHtml(link.label || "延伸閱讀") + "</a>";
        }).join("、") + "</p>"
      : "";
    return [
      '<article class="landing-chapter">',
      '  <div class="landing-chapter-head"><span>第 ' + (sectionIndex + 1) + ' 節</span><h3>' + escapeHtml(sectionTitleText(section.title)) + "</h3></div>",
      "  <p>" + escapeHtml(truncateText((section.body || [])[0] || "", 180)) + "</p>",
      subNote,
      crossNote,
      '  <div class="landing-chapter-meta"><span>' + escapeHtml(metaLabel) + '</span><a href="' + rootHref(2, "#/chapter/" + chapter.id + "?section=" + (sectionIndex + 1)) + '">閱讀本節 →</a></div>',
      "</article>"
    ].join("");
  }).join("");
  const termCards = terms.map(function (term) {
    return '<div class="landing-term"><strong>' + renderRichText(term[0]) + "</strong><p>" + renderRichText(term[1]) + "</p></div>";
  }).join("");
  const pointItems = points.map(function (point) {
    return "<li>" + renderRichText(point) + "</li>";
  }).join("");
  const formulaItems = Array.from(new Set(formulas)).map(function (formula) {
    return '<li><span class="landing-formula-text">' + renderRichText(formula) + "</span></li>";
  }).join("");
  const pager = [
    '<nav class="landing-pager" aria-label="章節導覽">',
    prev ? '<a href="../' + prev.id + '/">← 上一章：' + escapeHtml(cleanText(prev.title)) + "</a>" : "<span></span>",
    next ? '<a href="../' + next.id + '/">下一章：' + escapeHtml(cleanText(next.title)) + " →</a>" : "<span></span>",
    "</nav>"
  ].join("");
  const body = [
    subjectQuickNav(subject, slug, chapter.id),
    '<section class="landing-hero">',
    "  <h1>" + escapeHtml(cleanText(chapter.title)) + "</h1>",
    '  <p class="lede">' + escapeHtml(summary) + "</p>",
    '  <div class="landing-stats">',
    "    <div><strong>" + sections.length + "</strong><span>" + (isStatistics ? "學習重點" : "節") + "</span></div>",
    "    <div><strong>" + terms.length + "</strong><span>名詞</span></div>",
    isStatistics
      ? "    <div><strong>" + formulas.length + "</strong><span>公式</span></div>"
      : "    <div><strong>" + formatNumber(practice) + "</strong><span>選擇題</span></div>",
    isStatistics
      ? "    <div><strong>共同基礎</strong><span>科目定位</span></div>"
      : "    <div><strong>" + formatNumber(written) + "</strong><span>計算／申論</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(2, "#/chapter/" + chapter.id) + '">進入互動版章節 →</a>',
    '    <a class="btn" href="' + subjectPage + '">回科目總覽</a>',
    isStatistics ? "" : '    <a class="btn" href="' + staticHref(2, "chapters") + '">章節索引</a>',
    "  </div>",
    "</section>",
    isStatistics && sections[0] && sections[0].table ? [
      '<section class="landing-section">',
      "  <h2>本章概要表</h2>",
      landingTableHtml(sections[0].table),
      "</section>"
    ].join("") : "",
    '<section class="landing-section">',
    "  <h2>本章導讀</h2>",
    '  <div class="landing-chapter-list">' + sectionCards + "</div>",
    "</section>",
    terms.length ? [
      '<section class="landing-section">',
      "  <h2>名詞速查</h2>",
      '  <div class="landing-term-grid">' + termCards + "</div>",
      "</section>"
    ].join("") : "",
    points.length ? [
      '<section class="landing-section">',
      "  <h2>考試重點</h2>",
      '  <ul class="landing-list">' + pointItems + "</ul>",
      "</section>"
    ].join("") : "",
    formulaItems ? [
      '<section class="landing-section">',
      "  <h2>本章公式</h2>",
      '  <ul class="landing-formula-list">' + formulaItems + "</ul>",
      '  <p class="landing-note">公式在互動版以 KaTeX 排版；實際計算請確認變數定義、單位與適用條件。</p>',
      "</section>"
    ].join("") : "",
    isStatistics
      ? [
          '<section class="landing-section">',
          "  <h2>統計知識連結</h2>",
          '  <p class="landing-note">統計學是共同基礎科目，沒有官方考古題。互動版章節頁會列出本章統計概念，以及已人工確認的相關投資學、總體經濟、風險管理與衍生性商品題目；題目只引用，不複製或改寫原有題庫。</p>',
          '  <div class="landing-actions"><a class="btn btn-primary" href="' + rootHref(2, "#/chapter/" + chapter.id) + '">看本章知識連結 →</a><a class="btn" href="' + subjectPage + '">回統計學</a></div>',
          "</section>"
        ].join("")
      : [
          '<section class="landing-section">',
          "  <h2>考古題練習</h2>",
          '  <p class="landing-note">' + yearRange + " 年考古題中，本章共有 " + formatNumber(practice) + " 題選擇題與 " + formatNumber(written) + " 題計算／申論題。可先作答再看解析，或回到章節頁複習。 </p>",
          '  <div class="landing-actions"><a class="btn btn-primary" href="' + chapterPracticeHref + '">練本章考古題 →</a><a class="btn" href="' + rootHref(2, "#/chapter/" + chapter.id) + '">回互動版章節</a></div>',
          "</section>"
        ].join(""),
    faqHtml(faqs),
    pager
  ].join("");
  return {
    relativePath: "chapters/" + chapter.id,
    html: pageHtml({
      depth: 2,
      title: chapterName + "｜" + subject.name + "｜分析師備考站",
      description: subject.name + " " + chapterName + "：" + truncateText(summary, 110) + " 含名詞、考試重點、公式與考古題。",
      canonical: canonical,
      label: chapterName,
      body: body,
      faqs: faqs,
      resourceType: "章節備考筆記",
      subjectBase: "../../subjects/",
      breadcrumbs: [
        { name: "首頁", item: BASE_URL + "/" },
        { name: subject.name, item: BASE_URL + "/subjects/" + slug + "/" },
        { name: chapterName, item: canonical }
      ]
    })
  };
}

function chaptersHubPage() {
  const totalChapters = subjects.reduce(function (sum, entry) {
    return sum + (entry.data.chapters || []).length;
  }, 0);
  const totals = subjects.reduce(function (acc, entry) {
    const stat = subjectStats(entry.data);
    acc.sections += stat.sections;
    acc.terms += stat.terms;
    return acc;
  }, { sections: 0, terms: 0 });
  const groups = subjects.map(function (entry) {
    const items = (entry.data.chapters || []).map(function (chapter) {
      const chapterNumber = chapter.number || (entry.data.chapters.indexOf(chapter) + 1);
      return [
        '<a class="landing-item" href="' + chapter.id + '/">',
        "  <strong>第 " + chapterNumber + " 章 " + escapeHtml(cleanText(chapter.title)) + "</strong>",
        "  <span>" + escapeHtml(truncateText(chapter.summary || "", 72)) + "</span>",
        "</a>"
      ].join("");
    }).join("");
    return [
      '<section class="landing-section">',
      "  <h2>" + escapeHtml(entry.data.name) + "</h2>",
      '  <div class="landing-grid">' + items + "</div>",
      "</section>"
    ].join("");
  }).join("");
  const faqs = [
    { question: "總共有幾章？", answer: subjects.length + " 科共 " + totalChapters + " 章、" + totals.sections + " 個學習單元，另整理 " + formatNumber(totals.terms) + " 張名詞卡。" },
    { question: "章節頁與互動版有什麼不同？", answer: "章節頁提供可直接閱讀與索引的摘要、名詞、考試重點與公式；互動版提供完整內容、圖表、逐選項解析與練習紀錄。" },
    { question: "要從哪裡開始？", answer: "先選科目，再依章節順序閱讀；時間有限時可先看考試重點與考古題出處。" }
  ];
  const body = [
    '<section class="landing-hero">',
    '  <p class="eyebrow">' + subjects.length + " 科 · 章節索引</p>",
    "  <h1>" + totalChapters + " 章章節索引</h1>",
    '  <p class="lede">統計學、總體經濟學、投資學、會計學、證券法規與期貨三科共 ' + totalChapters + ' 章；每章都有靜態摘要、名詞、考試重點與連回互動版的入口。</p>',
    '  <div class="landing-stats">',
    "    <div><strong>" + totalChapters + "</strong><span>章</span></div>",
    "    <div><strong>" + subjects.length + "</strong><span>科目</span></div>",
    "    <div><strong>" + totals.sections + "</strong><span>學習單元</span></div>",
    "    <div><strong>" + formatNumber(totals.terms) + "</strong><span>名詞卡</span></div>",
    "  </div>",
    '  <div class="landing-actions">',
    '    <a class="btn btn-primary" href="' + rootHref(1, "#/models/macro") + '">看總體模型總覽 →</a>',
    '    <a class="btn" href="' + staticHref(1, "past-exams") + '">練考古題</a>',
    "  </div>",
    "</section>",
    groups,
    faqHtml(faqs)
  ].join("");
  return {
    relativePath: "chapters",
    html: pageHtml({
      depth: 1,
      title: totalChapters + " 章章節索引｜證券與期貨分析人員考試｜分析師備考站",
      description: "統計學、總體經濟學、投資學、會計學、證券法規與期貨三科共 " + totalChapters + " 章的靜態索引：每章摘要、名詞、考試重點、公式與連回互動版章節頁。",
      canonical: BASE_URL + "/chapters/",
      label: "章節索引",
      body: body,
      faqs: faqs,
      resourceType: "章節索引",
      subjectBase: "../subjects/"
    })
  };
}

const pages = [];
subjects.forEach(function (entry) {
  pages.push(subjectPage(entry.data, entry.slug));
});
pages.push(chaptersHubPage());
subjects.forEach(function (entry) {
  (entry.data.chapters || []).forEach(function (chapter, index) {
    pages.push(chapterPage(entry.data, entry.slug, chapter, index));
  });
});
pages.push(pastExamsPage());
pages.push(forecastPage());
pages.push(currentPage());
pages.push(nobelPage());

const written = pages.map(function (page) {
  return writePage(page.relativePath, page.html);
});
const chapterUrls = [];
subjects.forEach(function (entry) {
  (entry.data.chapters || []).forEach(function (chapter) {
    chapterUrls.push({ loc: BASE_URL + "/chapters/" + chapter.id + "/", priority: "0.7" });
  });
});
const urls = [
  { loc: BASE_URL + "/", priority: "1.0" },
  { loc: BASE_URL + "/subjects/statistics/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/macro/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/investment/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/accounting/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/law/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/futures-law/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/futures-risk/", priority: "0.9" },
  { loc: BASE_URL + "/subjects/futures-derivatives/", priority: "0.9" },
  { loc: BASE_URL + "/chapters/", priority: "0.8" },
  { loc: BASE_URL + "/past-exams/", priority: "0.8" },
  { loc: BASE_URL + "/exam-forecast/", priority: "0.8" },
  { loc: BASE_URL + "/macro-current/", priority: "0.8" },
  { loc: BASE_URL + "/nobel/", priority: "0.8" }
].concat(chapterUrls);
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  urls.map(function (entry) {
    return [
      "  <url>",
      "    <loc>" + entry.loc + "</loc>",
      "    <lastmod>" + UPDATED + "</lastmod>",
      "    <changefreq>weekly</changefreq>",
      "    <priority>" + entry.priority + "</priority>",
      "  </url>"
    ].join("\n");
  }).join("\n"),
  "</urlset>",
  ""
].join("\n");
fs.writeFileSync(path.join(siteDir, "sitemap.xml"), sitemap);
console.log("static landing pages", pages.length, written.join(", "));
console.log("sitemap", path.join(siteDir, "sitemap.xml"), urls.length, "urls");
