/* =========================================================
   分析師備考站 — hash router, search, progress, theme
   No build step, no dependencies.
   ========================================================= */

(function () {
  "use strict";

  let content = window.EXAM_CONTENT;
  let diagrams = {};
  let nobelData = window.NOBEL_DATA || { meta: {}, groups: [], rows: [] };
  let nobelDiagrams = window.NOBEL_DIAGRAMS || {};
  let macroEvolution = window.MACRO_EVOLUTION || { meta: {}, stages: [] };
  let practiceData = window.PAST_EXAMS || { meta: {}, subjects: [], sessions: [], questions: [] };
  let writtenData = window.PAST_EXAMS_WRITTEN || { meta: {}, questions: [] };
  let writtenLayouts = window.WRITTEN_LAYOUTS || {};
  let macroCurrentData = window.MACRO_CURRENT_EVENTS || { meta: {}, events: [] };
  let forecastData = window.EXAM_FORECAST || { meta: {}, directions: [], questions: [], integrated: [], formulas: { macro: [], investment: [], accounting: [], law: [] }, sensitivity: null, indicators: [], strategy: [] };
  let forecastAnswers = window.EXAM_FORECAST_ANSWERS || {};
  let practiceSubjects = [];
  let practiceSessions = [];
  let practiceQuestions = [];
  let writtenQuestions = [];
  let examSolutionBatches = [];
  let macroCurrentEvents = [];
  let pastExamStats = null;

  const forecastLegacyQuestionMap = new Map();
  const examSolutionSectionMap = new Map();
  const examQuestionMap = new Map();
  const macroCurrentEventMap = new Map();
  const practiceSessionMap = new Map();
  const practiceSubjectMap = new Map();
  const practiceChapterStats = new Map();
  const practiceSectionQuestions = new Map();
  const sectionExamEntryCache = new Map();
  const practiceSubjectQuestionTotals = new Map();
  const writtenChapterStats = new Map();
  const writtenSubjectQuestionTotals = new Map();
  const lawQuestionMap = new Map();

  const main = document.getElementById("main");
  const header = document.querySelector(".site-header");
  let lastHeaderScrollY = 0;
  let lastHeaderInputWasKeyboard = false;
  let headerKeyboardFocus = false;
  const readingProgress = document.getElementById("reading-progress");
  const themeOptions = document.querySelectorAll("[data-theme-option]");
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  const subjectMap = new Map();
  const chapterMap = new Map();
  const allChapters = [];
  const sourceMap = new Map();
  let totalSections = 0;
  let totalTerms = 0;
  let statisticsConceptIndex = null;
  let statisticsFormulaIndex = null;
  let statConceptTooltip = null;
  let statConceptTooltipTrigger = null;
  let statisticsTermGlossary = null;
  let statisticsFormulaVariableGlossary = null;
  let statisticsFormulaGroupGlossary = null;
  let termTooltip = null;
  let termTooltipTrigger = null;
  let termTooltipTimer = 0;

  function currentChapterId() {
    const parts = (location.hash || "").replace(/^#/, "").split("?")[0].split("/").filter(Boolean);
    return parts[0] === "chapter" ? (parts[1] || "") : "";
  }

  function resolveWrittenData() {
    const direct = window.PAST_EXAMS_WRITTEN;
    if (direct && Array.isArray(direct.questions) && direct.questions.length > 100) {
      window.PAST_EXAMS_WRITTEN_FULL = direct;
      return direct;
    }
    if (window.PAST_EXAMS_WRITTEN_FULL) return window.PAST_EXAMS_WRITTEN_FULL;
    return direct || { meta: {}, questions: [] };
  }

  function resolvePracticeData() {
    const direct = window.PAST_EXAMS;
    if (direct && Array.isArray(direct.questions) && direct.questions.length > 1000) {
      window.PAST_EXAMS_FULL = direct;
      return direct;
    }
    if (window.PAST_EXAMS_FULL) return window.PAST_EXAMS_FULL;
    const bundles = window.PAST_EXAMS_YEAR_BUNDLES || {};
    const keys = Object.keys(bundles);
    if (!keys.length) return direct || { meta: {}, subjects: [], sessions: [], questions: [] };
    const subjects = [];
    const sessions = [];
    const questions = [];
    const subjectSeen = new Set();
    const sessionSeen = new Set();
    const questionSeen = new Set();
    keys.sort().forEach(function (key) {
      const bundle = bundles[key] || {};
      (bundle.subjects || []).forEach(function (subject) {
        if (subjectSeen.has(subject.id)) return;
        subjectSeen.add(subject.id);
        subjects.push(subject);
      });
      (bundle.sessions || []).forEach(function (session) {
        if (sessionSeen.has(session.id)) return;
        sessionSeen.add(session.id);
        sessions.push(session);
      });
      (bundle.questions || []).forEach(function (question) {
        if (questionSeen.has(question.id)) return;
        questionSeen.add(question.id);
        questions.push(question);
      });
    });
    return {
      meta: (bundles[keys[0]] || {}).meta || {},
      subjects: subjects,
      sessions: sessions,
      questions: questions
    };
  }

  function hydrateData() {
    content = window.EXAM_CONTENT;
    diagrams = Object.assign(
      {},
      window.MACRO_DIAGRAMS || {},
      window.INVESTMENT_DIAGRAMS || {},
      window.ACCOUNTING_DIAGRAMS || {}
    );
    const mermaidDiagrams = window.MERMAID_DIAGRAMS || {};
    const mermaidStaticSvgs = window.MERMAID_STATIC_SVGS || {};
    const mermaidRelated = window.MERMAID_RELATED || {};
    Object.keys(mermaidDiagrams).forEach(function (key) {
      const entry = mermaidDiagrams[key];
      if (!diagrams[key] && entry.createDiagram) {
        diagrams[key] = {
          sectionTitle: entry.sectionTitle || "",
          kicker: entry.kicker || "Mermaid 推導圖",
          title: entry.title || entry.shortTitle || key,
          caption: entry.caption || entry.note || "",
          svg: mermaidStaticSvgs[key] || "",
          svgIsMermaid: true,
          variables: entry.variables || [],
          parameters: entry.parameters || [],
          note: entry.note || ""
        };
      }
      if (diagrams[key]) {
        diagrams[key].mermaid = entry;
      }
    });
    Object.keys(mermaidRelated).forEach(function (key) {
      if (diagrams[key]) {
        diagrams[key].related = mermaidRelated[key];
      }
    });
    nobelData = window.NOBEL_DATA || { meta: {}, groups: [], rows: [] };
    nobelDiagrams = window.NOBEL_DIAGRAMS || {};
    macroEvolution = window.MACRO_EVOLUTION || { meta: {}, stages: [] };
    const chapterId = currentChapterId();
    const chapterData = chapterId && window.CHAPTER_DATA ? window.CHAPTER_DATA[chapterId] : null;
    practiceData = chapterData && chapterData.past ? chapterData.past : resolvePracticeData();
    writtenData = chapterData && chapterData.written ? chapterData.written : resolveWrittenData();
    writtenLayouts = window.WRITTEN_LAYOUTS || {};
    macroCurrentData = window.MACRO_CURRENT_EVENTS || { meta: {}, events: [] };
    forecastData = window.EXAM_FORECAST || { meta: {}, directions: [], questions: [], integrated: [], formulas: { macro: [], investment: [], accounting: [], law: [] }, sensitivity: null, indicators: [], strategy: [] };
    forecastAnswers = window.EXAM_FORECAST_ANSWERS || {};
    practiceSubjects = Array.isArray(practiceData.subjects) ? practiceData.subjects : [];
    practiceSessions = Array.isArray(practiceData.sessions) ? practiceData.sessions : [];
    practiceQuestions = Array.isArray(practiceData.questions) ? practiceData.questions : [];
    writtenQuestions = Array.isArray(writtenData.questions) ? writtenData.questions : [];
    examSolutionBatches = chapterData && Array.isArray(chapterData.solutions)
      ? chapterData.solutions
      : (Array.isArray(window.EXAM_SOLUTIONS) ? window.EXAM_SOLUTIONS : []);
    macroCurrentEvents = Array.isArray(macroCurrentData.events) ? macroCurrentData.events : [];
    pastExamStats = window.PAST_EXAM_STATS || null;

    forecastLegacyQuestionMap.clear();
    examSolutionSectionMap.clear();
    examQuestionMap.clear();
    macroCurrentEventMap.clear();
    practiceSessionMap.clear();
    practiceSubjectMap.clear();
    practiceChapterStats.clear();
    practiceSectionQuestions.clear();
    sectionExamEntryCache.clear();
    practiceSubjectQuestionTotals.clear();
    writtenChapterStats.clear();
    writtenSubjectQuestionTotals.clear();
    lawQuestionMap.clear();
    subjectMap.clear();
    chapterMap.clear();
    allChapters.length = 0;
    sourceMap.clear();

    (forecastData.questions || []).forEach(function (question) {
      (question.legacyIds || [question.id]).forEach(function (legacyId) {
        forecastLegacyQuestionMap.set(legacyId, question.id);
      });
    });

    macroCurrentEvents.forEach(function (event) {
      macroCurrentEventMap.set(event.id, event);
    });
    practiceSessions.forEach(function (session) {
      practiceSessionMap.set(session.id, session);
    });
    practiceSubjects.forEach(function (subject) {
      practiceSubjectMap.set(subject.id, subject);
    });
    practiceQuestions.forEach(applyPracticeQuestionOverride);
    practiceQuestions.forEach(function (question) {
      const subjectId = question.subject;
      practiceSubjectQuestionTotals.set(subjectId, (practiceSubjectQuestionTotals.get(subjectId) || 0) + 1);
      const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
        ? Array.from(new Set(question.sourceIds))
        : (question.sourceId ? [question.sourceId] : []);
      const sourceRefs = Array.isArray(question.sourceRefs) && question.sourceRefs.length
        ? question.sourceRefs
        : sourceIds.map(function (sourceId) { return { chapterId: sourceId, sectionIndex: 1 }; });
      sourceRefs.forEach(function (ref) {
        let stats = practiceChapterStats.get(ref.chapterId);
        if (!stats) {
          stats = { count: 0, sessions: new Map() };
          practiceChapterStats.set(ref.chapterId, stats);
        }
        stats.count += 1;
        stats.sessions.set(question.sessionId, (stats.sessions.get(question.sessionId) || 0) + 1);
        const sectionKey = ref.chapterId + "#" + ref.sectionIndex;
        if (!practiceSectionQuestions.has(sectionKey)) {
          practiceSectionQuestions.set(sectionKey, []);
        }
        practiceSectionQuestions.get(sectionKey).push(question);
      });
    });
    writtenQuestions.forEach(function (question) {
      examQuestionMap.set(question.id, question);
      writtenSubjectQuestionTotals.set(question.subject, (writtenSubjectQuestionTotals.get(question.subject) || 0) + 1);
      const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
        ? Array.from(new Set(question.sourceIds))
        : (question.sourceId ? [question.sourceId] : []);
      sourceIds.forEach(function (chapterId) {
        let stats = writtenChapterStats.get(chapterId);
        if (!stats) {
          stats = { count: 0, sessions: new Map() };
          writtenChapterStats.set(chapterId, stats);
        }
        stats.count += 1;
        stats.sessions.set(question.sessionId, (stats.sessions.get(question.sessionId) || 0) + 1);
      });
    });
    practiceQuestions.forEach(function (question) {
      examQuestionMap.set(question.id, question);
      lawQuestionMap.set(question.id, { question: question, kind: "choice" });
    });
    writtenQuestions.forEach(function (question) {
      lawQuestionMap.set(question.id, { question: question, kind: "written" });
    });
    if (pastExamStats && pastExamStats.practice) {
      Object.keys(pastExamStats.practice.subjects || {}).forEach(function (subjectId) {
        practiceSubjectQuestionTotals.set(subjectId, pastExamStats.practice.subjects[subjectId]);
      });
      if (!practiceQuestions.length) {
        Object.keys(pastExamStats.practice.chapters || {}).forEach(function (chapterId) {
          const stats = pastExamStats.practice.chapters[chapterId];
          practiceChapterStats.set(chapterId, {
            count: stats.count || 0,
            sessions: new Map(Object.keys(stats.sessions || {}).map(function (sessionId) { return [sessionId, stats.sessions[sessionId]]; }))
          });
        });
      }
    }
    if (pastExamStats && pastExamStats.written) {
      Object.keys(pastExamStats.written.subjects || {}).forEach(function (subjectId) {
        writtenSubjectQuestionTotals.set(subjectId, pastExamStats.written.subjects[subjectId]);
      });
      if (!writtenQuestions.length) {
        Object.keys(pastExamStats.written.chapters || {}).forEach(function (chapterId) {
          const stats = pastExamStats.written.chapters[chapterId];
          writtenChapterStats.set(chapterId, {
            count: stats.count || 0,
            sessions: new Map(Object.keys(stats.sessions || {}).map(function (sessionId) { return [sessionId, stats.sessions[sessionId]]; }))
          });
        });
      }
    }
    examSolutionBatches.forEach(function (batch) {
      const sections = batch && batch.sections ? batch.sections : {};
      Object.keys(sections).forEach(function (sectionKey) {
        const source = sections[sectionKey] || {};
        let entry = examSolutionSectionMap.get(sectionKey);
        if (!entry) {
          entry = { focus: "", strategies: [], examples: [] };
          examSolutionSectionMap.set(sectionKey, entry);
        }
        if (!entry.focus && source.focus) {
          entry.focus = source.focus;
        }
        if (Array.isArray(source.strategies)) {
          source.strategies.forEach(function (strategy) {
            if (entry.strategies.indexOf(strategy) === -1) {
              entry.strategies.push(strategy);
            }
          });
        }
        if (Array.isArray(source.examples)) {
          source.examples.forEach(function (example) {
            entry.examples.push(Object.assign({}, example, {
              year: example.year || batch.year
            }));
          });
        }
      });
    });
    if (content && Array.isArray(content.subjects)) {
      content.subjects.forEach(function (subject) {
        subject.chapters.forEach(function (chapter, index) {
          chapter.subjectId = subject.id;
          chapter.subjectName = subject.name;
          chapter.subjectClass = subject.colorClass;
          chapter.indexInSubject = index;
          chapter.prevId = index > 0 ? subject.chapters[index - 1].id : null;
          chapter.nextId = index < subject.chapters.length - 1 ? subject.chapters[index + 1].id : null;
          chapterMap.set(chapter.id, chapter);
          allChapters.push(chapter);
        });
        subjectMap.set(subject.id, subject);
      });
      (content.sources || []).forEach(function (source) {
        sourceMap.set(source.id, source);
      });
    }
    totalSections = allChapters.reduce(function (count, chapter) {
      return count + chapter.sections.length;
    }, 0);
    totalTerms = allChapters.reduce(function (count, chapter) {
      const keys = new Set();
      chapter.sections.forEach(function (section) {
        section.terms.forEach(function (term) { keys.add(term[0]); });
      });
      return count + keys.size;
    }, 0);
  }

  const PRACTICE_OVERRIDES_KEY = "analyst-past-exam-overrides-v1";
  const practiceOriginalScopes = new WeakMap();
  const practiceOverrides = loadPracticeOverrides();

  hydrateData();

  if (!content || !Array.isArray(content.subjects) || !main) {
    return;
  }

  const PROGRESS_KEY = "analyst-prep-progress-v2";
  const THEME_KEY = "analyst-theme";
  const PRACTICE_PROGRESS_KEY = "analyst-past-exam-progress-v1";
  const PRACTICE_MOCK_PROGRESS_KEY = "analyst-past-exam-mock-progress-v1";
  const PRACTICE_FILTER_KEY = "analyst-past-exam-filter-v1";
  const REVIEW_DB_NAME = "analyst-review-db";
  const REVIEW_DB_VERSION = 1;
  const REVIEW_STORE_NAME = "questions";
  const REVIEW_FALLBACK_KEY = "analyst-review-questions-v1";
  const REVIEW_BACKUP_FORMAT = "analyst-review-backup";
  const REVIEW_BACKUP_VERSION = 1;
  const REVIEW_SUBJECTS = {
    macro: { name: "總體經濟學", short: "總體", colorClass: "subject-macro" },
    investment: { name: "投資學", short: "投資學", colorClass: "subject-investment" },
    accounting: { name: "會計學", short: "會計", colorClass: "subject-accounting" },
    law: { name: "證券法規", short: "證券法規", colorClass: "subject-law" },
    "futures-law": { name: "期貨法規與自律規範", short: "期貨法規", colorClass: "subject-futures-law" },
    "futures-risk": { name: "衍生性商品之風險管理", short: "風險管理", colorClass: "subject-futures-risk" },
    "futures-derivatives": { name: "期貨、選擇權與其他衍生性商品", short: "期貨與選擇權", colorClass: "subject-futures-derivatives" }
  };

  let progress = loadProgress();
  try {
    /* 投資學章節已重建；清掉舊版進度，避免舊章節 ID 對應到新章節。 */
    window.localStorage.removeItem("analyst-prep-progress-v1");
  } catch (error) {
    /* localStorage 可能被停用；不影響本次瀏覽。 */
  }
  let sectionObserver = null;
  let toastTimer = null;
  let suppressNextPageAnimation = false;
  let practiceState = null;
  let practiceAnswersCleared = false;
  const practiceClearedAnswerIds = new Set();
  let practiceMockAnswers = new Map();
  let practiceMockRevealed = new Set();
  let practiceMockStateLoaded = false;
  let practiceMockLoading = false;
  let scopeEditor = null;
  let scopeEditorState = null;
  let scopeEditorReturnFocus = null;
  let practiceTopicsOpen = false;
  let practiceYearLoading = false;
  let pastFuzzyQuery = "";
  const pastFuzzyState = {
    index: null,
    source: null,
    status: "idle",
    promise: null,
    timer: 0,
    generation: 0,
    pending: false,
    results: [],
    total: 0
  };
  let writtenState = null;
  let writtenTopicsOpen = false;
  let writtenFuzzyQuery = "";
  const writtenFuzzyState = {
    index: null,
    source: null,
    status: "idle",
    promise: null,
    timer: 0,
    generation: 0,
    pending: false,
    results: [],
    total: 0,
    selectedId: null
  };
  let reviewItems = [];
  let reviewKeys = new Set();
  let reviewReady = Promise.resolve();
  let reviewLoaded = false;
  let reviewExplanationsPromise = null;
  let reviewStorageMode = "idb";
  let reviewDbPromise = null;
  const reviewState = { selectedKey: "", subject: "all", query: "", previewKey: "", searchScope: "saved", wrongOnly: false, wrongPreviousKey: "" };
  const reviewRevealedKeys = new Set();
  const reviewClearedAnswerIds = new Set();
  let reviewAnswersCleared = false;
  let reviewAnswerCache = null;
  const REVIEW_SEARCH_LIMIT = 20;
  const reviewSearchState = {
    index: null,
    source: null,
    status: "idle",
    promise: null,
    generation: 0,
    entries: null,
    results: [],
    total: 0
  };

  const searchOverlay = document.getElementById("search-overlay");
  const searchOpenButton = document.getElementById("search-open");
  const searchCloseButton = document.getElementById("search-close");
  const searchInput = document.getElementById("search-input");
  const searchResults = document.getElementById("search-results");
  const searchIndexStatus = document.getElementById("search-index-status");
  let pastSearchLoaded = false;
  let pastSearchLoading = false;
  const toastElement = document.getElementById("toast");

  const searchState = {
    index: [],
    fuzzyDocuments: [],
    results: [],
    active: -1,
    scope: "all"
  };
  let searchReturnFocus = null;
  const fuzzyState = {
    index: null,
    status: "idle",
    promise: null,
    generation: 0
  };
  let miniSearchPromise = null;

  /* ----------------------------- utilities ----------------------------- */

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
      return {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        "\"": "&quot;",
        "'": "&#39;"
      }[character];
    });
  }

  function renderKatex(tex, displayMode) {
    const source = String(tex == null ? "" : tex).trim();
    if (!source) {
      return "";
    }
    if (window.katex && typeof window.katex.renderToString === "function") {
      try {
        return window.katex.renderToString(source, {
          displayMode: Boolean(displayMode),
          throwOnError: true,
          strict: "ignore",
          trust: false
        });
      } catch (error) {
        if (window.console && typeof console.warn === "function") {
          console.warn("KaTeX render failed:", source, error);
        }
      }
    }
    return '<span class="katex-fallback">' + escapeHtml(source) + "</span>";
  }

  /* 公式表格以行內排版呈現，但分式需維持與其他字母相同字級：
     加上 \displaystyle，並把 \frac／\tfrac 改為 \dfrac，連 cases 內的分式也不會縮小。 */
  function formulaTableTex(tex) {
    let source = String(tex == null ? "" : tex).trim();
    if (!source) {
      return "";
    }
    source = source
      .replace(/\\frac(?![A-Za-z])/g, "\\dfrac")
      .replace(/\\tfrac(?![A-Za-z])/g, "\\dfrac");
    return /^\\displaystyle\b/.test(source) ? source : "\\displaystyle " + source;
  }

  /* 將公式轉成 Image 1 的教材式排版：每個公式各自一個 \boxed，垂直堆疊。
     已含 \boxed 的資料維持原樣；gathered／aligned 會逐行拆開，
     aligned 的續行（& 開頭）先併回上一行，避免出現只有運算子的盒子。 */
  function splitTopLevelTex(tex) {
    const source = String(tex || "");
    const parts = [];
    let start = 0;
    let braceDepth = 0;
    let environmentDepth = 0;
    let index = 0;
    while (index < source.length) {
      const character = source[index];
      if (character === "\\") {
        if (source.startsWith("\\\\", index) && braceDepth === 0 && environmentDepth === 0) {
          parts.push(source.slice(start, index));
          index += 2;
          /* 吃掉換行後的選用間距，例如 \\[8pt]；否則 [8pt] 會留在下一行，
             被包進 \boxed{} 後直接顯示在公式中。 */
          const lineSpacing = source.slice(index).match(/^\[[^\]]*\]/);
          if (lineSpacing) {
            index += lineSpacing[0].length;
          }
          start = index;
          continue;
        }
        if (source.startsWith("\\qquad", index) && braceDepth === 0 && environmentDepth === 0) {
          parts.push(source.slice(start, index));
          start = index + 6;
          index += 6;
          continue;
        }
        const beginMatch = source.slice(index).match(/^\\begin\{([^}]+)\}/);
        if (beginMatch) {
          environmentDepth += 1;
          index += beginMatch[0].length;
          continue;
        }
        const endMatch = source.slice(index).match(/^\\end\{([^}]+)\}/);
        if (endMatch) {
          environmentDepth = Math.max(0, environmentDepth - 1);
          index += endMatch[0].length;
          continue;
        }
        if (source[index + 1] === "{" || source[index + 1] === "}") {
          index += 2;
          continue;
        }
        index += 1;
        continue;
      }
      if (character === "{") {
        braceDepth += 1;
      } else if (character === "}") {
        braceDepth = Math.max(0, braceDepth - 1);
      }
      index += 1;
    }
    parts.push(source.slice(start));
    return parts.map(function (part) {
      return part.trim();
    }).filter(Boolean);
  }

  function boxedFormulaParts(parts, displayFractions) {
    const cleaned = parts.map(function (part) {
      const value = part.replace(/[,\s]+$/, "").trim();
      return displayFractions ? formulaTableTex(value) : value;
    }).filter(Boolean);
    if (!cleaned.length) {
      return "";
    }
    if (cleaned.length === 1) {
      return "\\boxed{" + cleaned[0] + "}";
    }
    return "\\begin{gathered}" + cleaned.map(function (part) {
      return "\\boxed{" + part + "}";
    }).join("\\\\[8pt]") + "\\end{gathered}";
  }

  function boxedFormulaTex(tex, displayFractions) {
    const source = String(tex == null ? "" : tex).trim();
    if (!source || source.indexOf("\\boxed") !== -1) {
      return source;
    }
    const gathered = source.match(/^\\begin\{gathered\}([\s\S]*)\\end\{gathered\}$/);
    if (gathered) {
      return boxedFormulaParts(splitTopLevelTex(gathered[1]), displayFractions);
    }
    const aligned = source.match(/^\\begin\{aligned\}([\s\S]*)\\end\{aligned\}$/);
    if (aligned) {
      const merged = [];
      splitTopLevelTex(aligned[1]).forEach(function (line) {
        const continuation = line.match(/^\s*&(.*)$/);
        if (continuation && merged.length) {
          merged[merged.length - 1] += " " + continuation[1].trim();
        } else {
          merged.push(line.replace(/&/g, " ").trim());
        }
      });
      return boxedFormulaParts(merged, displayFractions);
    }
    return boxedFormulaParts(splitTopLevelTex(source), displayFractions);
  }

  function padNumber(value) {
    return String(value).padStart(2, "0");
  }

  // 常見異體字在搜尋時視為同一個字，例如「收歛」與「收斂」。
  // 只做一對一替換，讓 normalize() 仍可維持字串長度；不處理簡繁轉換。
  const SEARCH_VARIANT_FOLDS = {
    "歛": "斂",
    "裏": "裡",
    "爲": "為",
    "着": "著",
    "綫": "線",
    "啓": "啟",
    "羣": "群",
    "峯": "峰",
    "盃": "杯",
    "祕": "秘",
    "汙": "污",
    "踪": "蹤",
    "蹟": "跡",
    "徧": "遍",
    "却": "卻",
    "卽": "即",
    "旣": "既",
    "槪": "概",
    "滙": "匯",
    "\u7a0e": "\u7a05",
    "敎": "教",
    "眞": "真",
    "竝": "並",
    "尙": "尚",
    "靑": "青",
    "絶": "絕",
    "麪": "麵",
    "蔴": "麻",
    "嶽": "岳",
    "臺": "台",
    "纔": "才",
    "弔": "吊",
    "姦": "奸",
    "灾": "災",
    "皁": "皂",
    "僱": "雇",
    "痺": "痹",
    "痴": "癡",
    "叠": "疊",
    "汎": "泛",
    "樑": "梁",
    "\u6e29": "\u6eab",
    "烟": "煙",
    "椀": "碗",
    "笋": "筍",
    "牋": "箋",
    "躭": "耽",
    "胷": "胸",
    "脣": "唇",
    "脃": "脆",
    "脉": "脈",
    "脚": "腳",
    "麽": "麼",
    "註": "注"
  };
  const SEARCH_VARIANT_PATTERN = new RegExp("[" + Object.keys(SEARCH_VARIANT_FOLDS).join("") + "]", "g");

  function foldSearchVariants(value) {
    return String(value).replace(SEARCH_VARIANT_PATTERN, function (character) {
      return SEARCH_VARIANT_FOLDS[character] || character;
    });
  }

  function normalize(value) {
    return foldSearchVariants(value).toLowerCase().replace(/\s+/g, "");
  }

  function chapterNumber(chapter) {
    return padNumber(chapter.number);
  }

  function chapterLabel(chapter) {
    return chapter.label || "第 " + chapter.number + " 章";
  }

  function sectionDisplayTitle(section) {
    return String(section && section.title ? section.title : "")
      .replace(/^第\s*[0-9０-９一二三四五六七八九十百]+\s*節\s*[：:、.．\-—]?\s*/, "")
      .trim();
  }

  function chapterPartLabel(chapter) {
    return chapter.partTitle || "";
  }

  function getSubject(subjectId) {
    return subjectMap.get(subjectId) || null;
  }

  function getChapter(chapterId) {
    return chapterMap.get(chapterId) || null;
  }

  function statisticsConceptMap() {
    if (!statisticsConceptIndex) {
      statisticsConceptIndex = new Map();
      (window.STATISTICS_CONCEPTS || []).forEach(function (concept) {
        if (concept && concept.id) {
          statisticsConceptIndex.set(concept.id, concept);
        }
      });
    }
    return statisticsConceptIndex;
  }

  function statisticsConceptById(conceptId) {
    return statisticsConceptMap().get(conceptId) || null;
  }

  function statisticsFormulaById(formulaId) {
    if (!statisticsFormulaIndex) {
      statisticsFormulaIndex = new Map();
      (window.STATISTICS_FORMULAS || []).forEach(function (formula) {
        if (formula && formula.id) {
          statisticsFormulaIndex.set(formula.id, formula);
        }
      });
    }
    return statisticsFormulaIndex.get(formulaId) || null;
  }

  function statisticsConceptsForChapter(chapterId) {
    return (window.STATISTICS_CONCEPTS || []).filter(function (concept) {
      return concept && concept.chapterId === chapterId;
    }).sort(function (a, b) {
      return (Number(a.sectionIndex) || 0) - (Number(b.sectionIndex) || 0) || String(a.title).localeCompare(String(b.title), "zh-Hant");
    });
  }

  function statisticsExerciseList() {
    return (Array.isArray(window.STATISTICS_EXERCISES) ? window.STATISTICS_EXERCISES : []).filter(function (exercise) {
      return exercise && exercise.id && exercise.formulaId && exercise.conceptId;
    });
  }

  function statisticsExerciseGroups() {
    const groups = new Map();
    const subject = getSubject("statistics");
    statisticsExerciseList().forEach(function (exercise) {
      const concept = statisticsConceptById(exercise.conceptId);
      const chapter = concept && subject ? subject.chapters.find(function (item) {
        return item.id === concept.chapterId;
      }) : null;
      if (!chapter) {
        return;
      }
      if (!groups.has(chapter.id)) {
        groups.set(chapter.id, { chapter: chapter, entries: [] });
      }
      groups.get(chapter.id).entries.push({
        exercise: exercise,
        chapter: chapter,
        concept: concept,
        formula: statisticsFormulaById(exercise.formulaId)
      });
    });
    return Array.from(groups.values()).sort(function (a, b) {
      return (Number(a.chapter.number) || 0) - (Number(b.chapter.number) || 0);
    }).map(function (group) {
      return {
        chapter: group.chapter,
        entries: group.entries.slice().sort(function (a, b) {
          return (Number(a.concept.sectionIndex) || 0) - (Number(b.concept.sectionIndex) || 0);
        })
      };
    });
  }

  function statisticsExerciseHref(exercise) {
    const concept = exercise ? statisticsConceptById(exercise.conceptId) : null;
    return concept ? "#/chapter/" + concept.chapterId + "?section=" + concept.sectionIndex : "#/statistics/practice";
  }

  function statisticsQuestionLinks(questionId) {
    const links = window.STAT_QUESTION_LINKS || {};
    const list = links[questionId];
    return Array.isArray(list) ? list : [];
  }

  function statisticsQuestionConceptRefs(questionId) {
    return statisticsQuestionLinks(questionId).map(function (link) {
      const concept = statisticsConceptById(link.conceptId);
      if (!concept) return null;
      return { concept: concept, role: link.role || "supporting" };
    }).filter(Boolean);
  }

  function statisticsRoleLabel(role) {
    if (role === "core") return "核心";
    if (role === "extension") return "延伸";
    return "輔助";
  }

  function statisticsQuestionsForChapter(chapterId) {
    const conceptIds = new Set(statisticsConceptsForChapter(chapterId).map(function (concept) {
      return concept.id;
    }));
    if (!conceptIds.size) return [];
    const index = window.STAT_QUESTION_INDEX || {};
    const entries = [];
    Object.keys(index).forEach(function (questionId) {
      const entry = index[questionId];
      const refs = (entry && Array.isArray(entry.concepts) ? entry.concepts : []).filter(function (ref) {
        return conceptIds.has(ref.conceptId);
      });
      if (refs.length) {
        entries.push({ entry: entry, refs: refs });
      }
    });
    return entries.sort(function (a, b) {
      return (Number(a.entry.year) - Number(b.entry.year)) ||
        (Number(a.entry.session) - Number(b.entry.session)) ||
        (Number(a.entry.number) - Number(b.entry.number)) ||
        String(a.entry.id).localeCompare(String(b.entry.id));
    });
  }

  function loadProgress() {
    try {
      const raw = window.localStorage.getItem(PROGRESS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(list) ? list : []);
    } catch (error) {
      return new Set();
    }
  }

  function saveProgress() {
    try {
      window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(Array.from(progress)));
    } catch (error) {
      /* localStorage may be disabled; progress still works for this page view. */
    }
  }

  /* --------------------------- review questions --------------------------- */

  function reviewSubject(subjectId) {
    const known = practiceSubjectMap.get(subjectId) || (typeof writtenSubjectEntry === "function" ? writtenSubjectEntry(subjectId) : null);
    const fallback = REVIEW_SUBJECTS[subjectId] || { name: subjectId || "題目", short: subjectId || "題目", colorClass: "" };
    return {
      id: subjectId || "",
      name: (known && known.name) || fallback.name,
      short: (known && (known.short || known.name)) || fallback.short,
      colorClass: (known && known.colorClass) || fallback.colorClass
    };
  }

  function reviewSession(question) {
    const known = practiceSessionMap.get(question.sessionId);
    if (known && known.label) {
      return known;
    }
    return {
      id: question.sessionId,
      label: question.year + " 年第 " + question.session + " 次",
      shortLabel: question.year + " Q" + question.session
    };
  }

  function reviewQuestionKey(question) {
    return "exam::" + question.id;
  }

  function reviewForecastKey(group, part) {
    return "forecast::" + group.id + (part ? "::" + part.id : "");
  }

  function reviewIntegratedKey(item) {
    return "integrated::" + item.id;
  }

  function reviewChapterEntries(question) {
    const sourceIds = Array.isArray(question && question.sourceIds) && question.sourceIds.length
      ? Array.from(new Set(question.sourceIds))
      : (question && question.sourceId ? [question.sourceId] : []);
    return sourceIds.map(function (chapterId) {
      const chapter = getChapter(chapterId);
      return chapter ? { id: chapter.id, label: chapterLabel(chapter) + " " + chapter.title } : null;
    }).filter(Boolean);
  }

  function reviewPlainText(value) {
    return String(value == null ? "" : value)
      .replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function pastExamAnalysisContent(explanation) {
    if (!explanation) {
      return "";
    }
    return explanation.analysis || explanation.summary || "";
  }

  function buildExamReviewItem(question, kind) {
    const isChoice = kind === "choice";
    const subject = reviewSubject(question.subject);
    const session = reviewSession(question);
    const stem = String(question.stem == null ? "" : question.stem).trim();
    const item = {
      key: reviewQuestionKey(question),
      type: isChoice ? "choice" : "written",
      questionId: question.id,
      subject: question.subject,
      subjectLabel: subject.short,
      colorClass: subject.colorClass,
      sessionLabel: session.label,
      sessionShort: session.shortLabel || "",
      number: question.number,
      kindLabel: isChoice ? "選擇題" : (question.kind || "計算／申論"),
      listLabel: (session.shortLabel || session.label || "") + " " + subject.short + " 第" + question.number + "題",
      sourceLabel: session.label + " · " + subject.short + " · 第 " + question.number + " 題",
      title: reviewPlainText(stem).slice(0, 90),
      stem: stem,
      chapters: reviewChapterEntries(question),
      url: isChoice
        ? "#/past-exams?question=" + encodeURIComponent(question.id)
        : "#/past-exams/written?question=" + encodeURIComponent(question.id),
      addedAt: Date.now()
    };
    if (isChoice) {
      item.options = (Array.isArray(question.options) ? question.options : []).map(function (text, index) {
        return { letter: "ABCD"[index], text: text };
      });
      item.answer = Array.isArray(question.answer) ? question.answer.slice() : [];
      item.answerText = practiceAnswerText(item.answer);
    } else {
      item.stemHtml = renderWrittenStem(question);
      item.answers = (Array.isArray(question.answer) ? question.answer : [String(question.answer || "")]).filter(Boolean);
      item.note = question.note || "本站參考解答（非官方）";
    }
    return item;
  }

  function buildForecastReviewItem(group, part, partIndex) {
    const source = part || group;
    const subject = reviewSubject(group.subject);
    const letter = part ? String.fromCharCode(65 + (partIndex || 0)) : "";
    const numberLabel = String(group.number) + letter;
    const answers = forecastAnswers[source.answerId || source.id];
    return {
      key: reviewForecastKey(group, part),
      type: "forecast",
      subtype: part ? "part" : "question",
      subject: group.subject,
      subjectLabel: subject.short,
      colorClass: subject.colorClass,
      number: group.number,
      kindLabel: part ? "考前猜題 Part " + letter : "考前猜題",
      listLabel: "考前 " + numberLabel + " · " + subject.short,
      sourceLabel: "考前猜題 · " + (group.topic || "") + (part ? " · Part " + letter : ""),
      title: source.title || group.title || "考前猜題",
      stem: source.scenario || group.scenario || "",
      asks: Array.isArray(source.ask) ? source.ask.slice() : [],
      askLabel: "可能問法",
      focus: source.focus || group.focus || "",
      focusLabel: "作答方向",
      answers: Array.isArray(answers) ? answers.slice() : [],
      chapters: reviewChapterEntries(group),
      note: "考前猜題參考解答（非官方）",
      url: "#/exam-forecast?question=" + encodeURIComponent(source.id || group.id),
      addedAt: Date.now()
    };
  }

  function buildIntegratedReviewItem(integrated) {
    return {
      key: reviewIntegratedKey(integrated),
      type: "forecast",
      subtype: "integrated",
      subject: "",
      subjectLabel: "整合題",
      colorClass: "",
      number: integrated.number,
      kindLabel: "考前猜題",
      listLabel: "整合 " + padNumber(integrated.number),
      sourceLabel: "考前猜題 · 跨章節整合題",
      title: integrated.title || "整合題",
      stem: "",
      asks: Array.isArray(integrated.steps) ? integrated.steps.slice() : [],
      askLabel: "解題步驟",
      focus: integrated.why || "",
      focusLabel: "為什麼重要",
      answers: [],
      chapters: [],
      note: "考前猜題整合題",
      url: "#/exam-forecast",
      addedAt: Date.now()
    };
  }

  function buildReviewItem(key) {
    if (key.indexOf("exam::") === 0) {
      const questionId = key.slice("exam::".length);
      const question = examQuestionMap.get(questionId) || (lawQuestionMap.get(questionId) || {}).question;
      if (!question) {
        return null;
      }
      const isChoice = Array.isArray(question.options) && question.options.length > 0;
      return buildExamReviewItem(question, isChoice ? "choice" : "written");
    }
    if (key.indexOf("forecast::") === 0) {
      const pieces = key.split("::");
      const group = (forecastData.questions || []).find(function (question) {
        return question.id === pieces[1];
      });
      if (!group) {
        return null;
      }
      if (!pieces[2]) {
        return buildForecastReviewItem(group, null, -1);
      }
      const partIndex = (group.parts || []).findIndex(function (part) {
        return part.id === pieces[2];
      });
      return partIndex < 0 ? null : buildForecastReviewItem(group, group.parts[partIndex], partIndex);
    }
    if (key.indexOf("integrated::") === 0) {
      const integratedId = key.slice("integrated::".length);
      const integrated = (forecastData.integrated || []).find(function (item) {
        return item.id === integratedId;
      });
      return integrated ? buildIntegratedReviewItem(integrated) : null;
    }
    return null;
  }

  function reviewButtonHtml(key, extraClass) {
    const added = reviewKeys.has(key);
    const classes = ["review-add-btn"].concat(String(extraClass || "").split(/\s+/).filter(Boolean));
    if (added) {
      classes.push("is-added");
    }
    return '<button class="' + classes.join(" ") + '" type="button" data-review-toggle="' + escapeHtml(key) + '" aria-pressed="' + (added ? "true" : "false") + '" title="' + (added ? "從複習題移除" : "加入複習題") + '">' + (added ? "✓ 已加入複習題" : "＋ 加入複習題") + "</button>";
  }

  function refreshReviewButtons(root) {
    (root || document).querySelectorAll("[data-review-toggle]").forEach(function (button) {
      const added = reviewKeys.has(button.dataset.reviewToggle);
      button.classList.toggle("is-added", added);
      button.setAttribute("aria-pressed", added ? "true" : "false");
      button.title = added ? "從複習題移除" : "加入複習題";
      button.textContent = added ? "✓ 已加入複習題" : "＋ 加入複習題";
    });
  }

  function reviewOpenDatabase() {
    if (reviewDbPromise) {
      return reviewDbPromise;
    }
    reviewDbPromise = new Promise(function (resolve, reject) {
      if (!("indexedDB" in window) || !window.indexedDB) {
        reject(new Error("IndexedDB 不可用"));
        return;
      }
      let request;
      try {
        request = window.indexedDB.open(REVIEW_DB_NAME, REVIEW_DB_VERSION);
      } catch (error) {
        reject(error);
        return;
      }
      request.onupgradeneeded = function () {
        const db = request.result;
        if (!db.objectStoreNames.contains(REVIEW_STORE_NAME)) {
          const store = db.createObjectStore(REVIEW_STORE_NAME, { keyPath: "key" });
          store.createIndex("addedAt", "addedAt", { unique: false });
        }
      };
      request.onsuccess = function () {
        const db = request.result;
        db.onversionchange = function () {
          db.close();
        };
        resolve(db);
      };
      request.onerror = function () {
        reject(request.error || new Error("無法開啟複習題資料庫"));
      };
    });
    return reviewDbPromise;
  }

  function reviewReadFromDatabase() {
    return reviewOpenDatabase().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(REVIEW_STORE_NAME, "readonly");
        const request = tx.objectStore(REVIEW_STORE_NAME).getAll();
        let rows = [];
        request.onsuccess = function () {
          rows = Array.isArray(request.result) ? request.result : [];
        };
        tx.oncomplete = function () {
          resolve(rows);
        };
        tx.onerror = function () {
          reject(tx.error || new Error("讀取複習題失敗"));
        };
        tx.onabort = function () {
          reject(tx.error || new Error("讀取複習題中止"));
        };
      });
    });
  }

  function reviewReadFallback() {
    try {
      const raw = window.localStorage.getItem(REVIEW_FALLBACK_KEY);
      const rows = raw ? JSON.parse(raw) : [];
      return Array.isArray(rows) ? rows : [];
    } catch (error) {
      return [];
    }
  }

  function reviewWriteFallback() {
    try {
      window.localStorage.setItem(REVIEW_FALLBACK_KEY, JSON.stringify(reviewItems));
      return true;
    } catch (error) {
      return false;
    }
  }

  function reviewWriteDatabase(mode, run) {
    if (reviewStorageMode === "local") {
      return Promise.resolve();
    }
    return reviewOpenDatabase().then(function (db) {
      return new Promise(function (resolve, reject) {
        const tx = db.transaction(REVIEW_STORE_NAME, mode);
        try {
          run(tx.objectStore(REVIEW_STORE_NAME));
        } catch (error) {
          try {
            tx.abort();
          } catch (abortError) {
            /* ignore */
          }
          reject(error);
          return;
        }
        tx.oncomplete = function () {
          resolve();
        };
        tx.onerror = function () {
          reject(tx.error || new Error("寫入複習題失敗"));
        };
        tx.onabort = function () {
          reject(tx.error || new Error("寫入複習題中止"));
        };
      });
    }).catch(function (error) {
      reviewStorageMode = "local";
      if (window.console && typeof console.warn === "function") {
        console.warn("IndexedDB 寫入失敗，改用 localStorage：", error);
      }
      if (!reviewWriteFallback()) {
        throw error;
      }
    });
  }

  function reviewPersistItem(item) {
    if (reviewStorageMode === "local") {
      if (!reviewWriteFallback()) {
        return Promise.reject(new Error("複習題儲存失敗"));
      }
      return Promise.resolve();
    }
    return reviewWriteDatabase("readwrite", function (store) {
      store.put(item);
    });
  }

  function reviewPersistDelete(key) {
    if (reviewStorageMode === "local") {
      if (!reviewWriteFallback()) {
        return Promise.reject(new Error("複習題移除失敗"));
      }
      return Promise.resolve();
    }
    return reviewWriteDatabase("readwrite", function (store) {
      store.delete(key);
    });
  }

  function reviewPersistClear() {
    if (reviewStorageMode === "local") {
      if (!reviewWriteFallback()) {
        return Promise.reject(new Error("複習題清空失敗"));
      }
      return Promise.resolve();
    }
    return reviewWriteDatabase("readwrite", function (store) {
      store.clear();
    });
  }

  function reviewPersistItems(items) {
    if (!items.length) {
      return Promise.resolve();
    }
    if (reviewStorageMode === "local") {
      if (!reviewWriteFallback()) {
        return Promise.reject(new Error("複習題儲存失敗"));
      }
      return Promise.resolve();
    }
    return reviewWriteDatabase("readwrite", function (store) {
      items.forEach(function (item) {
        store.put(item);
      });
    });
  }

  function loadReviewItems() {
    return reviewReadFromDatabase().then(function (rows) {
      reviewStorageMode = "idb";
      return rows;
    }).catch(function (error) {
      reviewStorageMode = "local";
      if (window.console && typeof console.warn === "function") {
        console.warn("IndexedDB 複習題不可用，改用 localStorage：", error);
      }
      return reviewReadFallback();
    });
  }

  function reviewLoadedItems(items) {
    reviewItems = (Array.isArray(items) ? items : [])
      .filter(function (item) { return item && item.key; })
      .sort(function (a, b) { return (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0); });
    reviewKeys = new Set(reviewItems.map(function (item) { return item.key; }));
    reviewLoaded = true;
    refreshReviewButtons();
    if (isReviewRoute()) {
      render();
    }
  }

  function initReview() {
    reviewReady = loadReviewItems().then(reviewLoadedItems).catch(function (error) {
      reviewLoaded = true;
      if (window.console && typeof console.warn === "function") {
        console.warn("複習題載入失敗：", error);
      }
      refreshReviewButtons();
      if (isReviewRoute()) {
        render();
      }
    });
  }

  function isReviewRoute() {
    return parseRoute().parts[0] === "review";
  }

  function isWrittenRoute() {
    const route = parseRoute();
    return route.parts[0] === "past-exams" && route.parts[1] === "written";
  }

  function toggleReviewItem(key) {
    if (!reviewLoaded) {
      reviewReady.then(function () {
        toggleReviewItem(key);
      });
      return;
    }
    if (reviewKeys.has(key)) {
      removeReviewItem(key);
      return;
    }
    const item = buildReviewItem(key);
    if (!item) {
      toast("找不到題目內容，請重新整理後再試");
      return;
    }
    reviewItems.unshift(item);
    reviewKeys.add(key);
    refreshReviewButtons();
    toast("已加入複習題");
    if (isReviewRoute()) {
      render();
    }
    reviewPersistItem(item).catch(function () {
      reviewItems = reviewItems.filter(function (entry) { return entry.key !== key; });
      reviewKeys.delete(key);
      refreshReviewButtons();
      if (isReviewRoute()) {
        render();
      }
      toast("複習題儲存失敗，請確認瀏覽器儲存空間");
    });
  }

  function removeReviewItem(key) {
    const index = reviewItems.findIndex(function (item) { return item.key === key; });
    if (index < 0) {
      return;
    }
    const removed = reviewItems[index];
    reviewItems.splice(index, 1);
    reviewKeys.delete(key);
    reviewRevealedKeys.delete(key);
    if (removed && removed.questionId) {
      reviewClearedAnswerIds.delete(removed.questionId);
    }
    refreshReviewButtons();
    toast("已從複習題移除");
    reviewPersistDelete(key).catch(function () {
      reviewItems.splice(index, 0, removed);
      reviewKeys.add(key);
      refreshReviewButtons();
      toast("複習題移除失敗，請稍後再試");
    });
    if (isReviewRoute()) {
      if (reviewState.selectedKey === key) {
        reviewState.selectedKey = "";
      }
      render();
    }
  }

  function clearReviewItems() {
    if (!reviewItems.length) {
      return;
    }
    if (!window.confirm("確定要清空全部複習題嗎？此動作無法復原。")) {
      return;
    }
    const backup = reviewItems.slice();
    reviewItems = [];
    reviewKeys = new Set();
    reviewRevealedKeys.clear();
    reviewAnswersCleared = false;
    reviewClearedAnswerIds.clear();
    refreshReviewButtons();
    toast("已清空複習題");
    reviewPersistClear().catch(function () {
      reviewItems = backup;
      reviewKeys = new Set(backup.map(function (item) { return item.key; }));
      refreshReviewButtons();
      toast("複習題清空失敗，請稍後再試");
    });
    if (isReviewRoute()) {
      reviewState.selectedKey = "";
      reviewState.subject = "all";
      reviewState.wrongOnly = false;
      reviewState.wrongPreviousKey = "";
      render();
    }
  }

  function reviewBackupFileName() {
    const now = new Date();
    return "analyst-review-backup-" + now.getFullYear() + "-" + padNumber(now.getMonth() + 1) + "-" + padNumber(now.getDate()) + "-" + padNumber(now.getHours()) + padNumber(now.getMinutes()) + ".json";
  }

  function reviewBackupPayload() {
    return {
      format: REVIEW_BACKUP_FORMAT,
      version: REVIEW_BACKUP_VERSION,
      exportedAt: new Date().toISOString(),
      count: reviewItems.length,
      items: reviewItems
    };
  }

  function exportReviewItems() {
    if (!reviewLoaded) {
      reviewReady.then(exportReviewItems);
      return;
    }
    if (!reviewItems.length) {
      toast("目前沒有複習題可匯出");
      return;
    }
    let url = "";
    try {
      const blob = new Blob([JSON.stringify(reviewBackupPayload(), null, 2)], { type: "application/json;charset=utf-8" });
      url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = reviewBackupFileName();
      link.rel = "noopener";
      document.body.appendChild(link);
      link.click();
      link.remove();
      toast("已匯出 " + reviewItems.length + " 題複習題");
    } catch (error) {
      if (window.console && typeof console.warn === "function") {
        console.warn("複習題匯出失敗：", error);
      }
      toast("匯出失敗，請稍後再試");
    } finally {
      if (url) {
        window.setTimeout(function () {
          try {
            URL.revokeObjectURL(url);
          } catch (error) {
            /* ignore */
          }
        }, 1500);
      }
    }
  }

  function normalizeReviewBackupItem(raw) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return null;
    }
    const key = String(raw.key == null ? "" : raw.key).trim();
    if (!key || key.length > 300) {
      return null;
    }
    const type = String(raw.type || "");
    if (type !== "choice" && type !== "written" && type !== "forecast") {
      return null;
    }
    const item = {
      key: key,
      type: type,
      subject: typeof raw.subject === "string" && (raw.subject === "" || Object.prototype.hasOwnProperty.call(REVIEW_SUBJECTS, raw.subject)) ? raw.subject : "",
      addedAt: Number.isFinite(Number(raw.addedAt)) ? Number(raw.addedAt) : Date.now(),
      number: Number.isFinite(Number(raw.number)) ? Number(raw.number) : 0
    };
    ["subtype", "questionId", "subjectLabel", "colorClass", "sessionLabel", "sessionShort", "kindLabel", "listLabel", "sourceLabel", "title", "stem", "askLabel", "focusLabel", "note", "url"].forEach(function (field) {
      if (typeof raw[field] === "string") {
        item[field] = raw[field];
      }
    });
    ["options", "answer", "answers", "asks", "chapters"].forEach(function (field) {
      if (Array.isArray(raw[field])) {
        item[field] = raw[field];
      }
    });
    if (typeof item.url !== "string" || item.url.indexOf("#/") !== 0) {
      item.url = "#/review";
    }
    return item;
  }

  function prepareReviewBackupItem(raw) {
    const normalized = normalizeReviewBackupItem(raw);
    if (!normalized) {
      return null;
    }
    const canonical = buildReviewItem(normalized.key);
    if (!canonical) {
      return normalized;
    }
    canonical.addedAt = normalized.addedAt;
    return canonical;
  }

  function parseReviewBackup(text) {
    let data;
    try {
      data = JSON.parse(String(text == null ? "" : text).replace(/^\uFEFF/, ""));
    } catch (error) {
      throw new Error("檔案不是有效的 JSON");
    }
    if (data && !Array.isArray(data) && data.format && data.format !== REVIEW_BACKUP_FORMAT) {
      throw new Error("不是本站的複習題備份檔");
    }
    const source = Array.isArray(data) ? data : (data && Array.isArray(data.items) ? data.items : null);
    if (!source) {
      throw new Error("找不到複習題資料");
    }
    const byKey = new Map();
    source.forEach(function (raw) {
      const item = prepareReviewBackupItem(raw);
      if (item) {
        byKey.set(item.key, item);
      }
    });
    const items = Array.from(byKey.values());
    if (!items.length) {
      throw new Error("檔案沒有可匯入的複習題");
    }
    return items;
  }

  function importReviewBackup(text) {
    const importedItems = parseReviewBackup(text);
    if (!reviewLoaded) {
      reviewReady.then(function () {
        importReviewBackup(text);
      });
      return;
    }
    const existingKeys = new Set(reviewItems.map(function (item) { return item.key; }));
    let added = 0;
    let updated = 0;
    importedItems.forEach(function (item) {
      if (existingKeys.has(item.key)) {
        updated += 1;
      } else {
        added += 1;
      }
    });
    const message = "確定匯入 " + importedItems.length + " 題複習題？" + (reviewItems.length ? "將與目前 " + reviewItems.length + " 題合併，相同題目以匯入檔案為準。" : "");
    if (!window.confirm(message)) {
      return;
    }
    const previousItems = reviewItems.slice();
    const merged = new Map(reviewItems.map(function (item) { return [item.key, item]; }));
    importedItems.forEach(function (item) {
      merged.set(item.key, item);
    });
    reviewItems = Array.from(merged.values()).sort(function (a, b) {
      return (Number(b.addedAt) || 0) - (Number(a.addedAt) || 0);
    });
    reviewKeys = new Set(reviewItems.map(function (item) { return item.key; }));
    refreshReviewButtons();
    if (isReviewRoute()) {
      render();
    }
    reviewPersistItems(importedItems).then(function () {
      toast("已匯入 " + importedItems.length + " 題（新增 " + added + "、更新 " + updated + "）");
    }).catch(function (error) {
      reviewItems = previousItems;
      reviewKeys = new Set(previousItems.map(function (item) { return item.key; }));
      refreshReviewButtons();
      if (isReviewRoute()) {
        render();
      }
      if (window.console && typeof console.warn === "function") {
        console.warn("複習題匯入失敗：", error);
      }
      toast("匯入失敗，複習題未變更");
    });
  }

  function importReviewFile(file) {
    if (!file) {
      return;
    }
    if (file.size > 20 * 1024 * 1024) {
      toast("備份檔過大，請確認檔案內容");
      return;
    }
    const reader = new FileReader();
    reader.onload = function () {
      try {
        importReviewBackup(String(reader.result || ""));
      } catch (error) {
        if (window.console && typeof console.warn === "function") {
          console.warn("複習題匯入失敗：", error);
        }
        toast("匯入失敗：" + (error && error.message ? error.message : "檔案格式不正確"));
      }
    };
    reader.onerror = function () {
      toast("讀取備份檔失敗");
    };
    reader.readAsText(file, "utf-8");
  }

  function handleReviewImportChange(event) {
    const input = event.target.closest("[data-review-import-input]");
    if (!input || !input.files || !input.files.length) {
      return;
    }
    const file = input.files[0];
    input.value = "";
    importReviewFile(file);
  }

  function openReviewImportPicker() {
    const input = document.querySelector("[data-review-import-input]");
    if (input) {
      input.click();
    }
  }

  function selectReviewSearchScope(scope) {
    if (scope !== "saved" && scope !== "all") {
      return;
    }
    reviewState.wrongOnly = false;
    reviewState.wrongPreviousKey = "";
    reviewState.searchScope = scope;
    reviewState.previewKey = "";
    if (reviewSearchActive()) {
      prepareReviewSearchResults();
      updateReviewSearchDom();
      if (scope === "all") {
        const query = String(reviewState.query || "");
        ensureReviewSearchIndex().then(function (index) {
          if (!index || !isReviewRoute() || reviewSearchScope() !== "all" || String(reviewState.query || "") !== query) {
            return;
          }
          prepareReviewSearchResults();
          updateReviewSearchDom();
        });
      }
      return;
    }
    updateReviewSearchDom();
  }

  function handleReviewClick(event) {
    const toggle = event.target.closest("[data-review-toggle]");
    if (toggle) {
      event.preventDefault();
      event.stopPropagation();
      toggleReviewItem(toggle.dataset.reviewToggle);
      return true;
    }
    const subjectTab = event.target.closest("[data-review-subject]");
    if (subjectTab) {
      event.preventDefault();
      selectReviewSubject(subjectTab.dataset.reviewSubject);
      return true;
    }
    const select = event.target.closest("[data-review-select]");
    if (select) {
      event.preventDefault();
      selectReviewItem(select.dataset.reviewSelect);
      return true;
    }
    const remove = event.target.closest("[data-review-remove]");
    if (remove) {
      event.preventDefault();
      removeReviewItem(remove.dataset.reviewRemove);
      return true;
    }
    const clearSearch = event.target.closest("[data-review-search-clear]");
    if (clearSearch) {
      event.preventDefault();
      clearReviewSearch();
      return true;
    }
    const searchScope = event.target.closest("[data-review-search-scope]");
    if (searchScope) {
      event.preventDefault();
      selectReviewSearchScope(searchScope.dataset.reviewSearchScope);
      return true;
    }
    const wrongOpen = event.target.closest("[data-review-wrong-open]");
    if (wrongOpen) {
      event.preventDefault();
      reviewOpenWrongOnly();
      return true;
    }
    const wrongClose = event.target.closest("[data-review-wrong-close]");
    if (wrongClose) {
      event.preventDefault();
      reviewCloseWrongOnly();
      return true;
    }
    const answersReset = event.target.closest("[data-review-answers-reset]");
    if (answersReset) {
      event.preventDefault();
      toggleReviewAnswersCleared();
      return true;
    }
    const option = event.target.closest("[data-review-option]");
    if (option) {
      event.preventDefault();
      reviewSelectAnswer(option.dataset.reviewOption, true);
      return true;
    }
    const submit = event.target.closest("[data-review-submit]");
    if (submit) {
      event.preventDefault();
      reviewRevealCurrent();
      return true;
    }
    const retry = event.target.closest("[data-review-retry]");
    if (retry) {
      event.preventDefault();
      reviewRetryCurrent();
      return true;
    }
    const next = event.target.closest("[data-review-next]");
    if (next) {
      event.preventDefault();
      reviewStepItem(1);
      return true;
    }
    const prev = event.target.closest("[data-review-prev]");
    if (prev) {
      event.preventDefault();
      reviewStepItem(-1);
      return true;
    }
    const loadExplanations = event.target.closest("[data-practice-load-explanations]");
    if (loadExplanations && isReviewRoute()) {
      event.preventDefault();
      loadExplanations.disabled = true;
      toast("解析載入中…");
      ensurePastExamExplanations().then(function () {
        refreshReviewDetail();
      }).catch(function () {
        loadExplanations.disabled = false;
        toast("解析載入失敗，請稍後再試。");
      });
      return true;
    }
    const exportButton = event.target.closest("[data-review-export]");
    if (exportButton) {
      event.preventDefault();
      exportReviewItems();
      return true;
    }
    const importButton = event.target.closest("[data-review-import]");
    if (importButton) {
      event.preventDefault();
      openReviewImportPicker();
      return true;
    }
    const clear = event.target.closest("[data-review-clear]");
    if (clear) {
      event.preventDefault();
      clearReviewItems();
      return true;
    }
    return false;
  }

  function updateReviewSelection(selectedKey) {
    const buttons = Array.from(document.querySelectorAll("[data-review-select]"));
    const hasActive = buttons.some(function (button) {
      return button.dataset.reviewSelect === selectedKey;
    });
    buttons.forEach(function (button, index) {
      const active = button.dataset.reviewSelect === selectedKey;
      const tabbable = active || (!hasActive && index === 0);
      button.classList.toggle("is-active", active);
      button.tabIndex = tabbable ? 0 : -1;
      if (active) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  function moveReviewSelection(delta, focusSidebar, wrap) {
    if (!isReviewRoute() || !reviewLoaded) {
      return false;
    }
    const items = reviewVisibleItems();
    if (!items.length) {
      return false;
    }
    let index = items.findIndex(function (item) {
      return item.key === reviewState.selectedKey;
    });
    if (index < 0) {
      index = 0;
    }
    let nextIndex = index + delta;
    if (wrap === false) {
      if (nextIndex < 0 || nextIndex >= items.length) {
        return false;
      }
    } else {
      nextIndex = (nextIndex + items.length) % items.length;
    }
    const next = items[nextIndex];
    if (!next) {
      return false;
    }
    selectReviewItem(next.key);
    if (focusSidebar !== false) {
      const buttons = Array.from(document.querySelectorAll("[data-review-select]"));
      const button = buttons[nextIndex];
      if (button) {
        button.focus({ preventScroll: true });
        button.scrollIntoView({ block: "nearest" });
      }
    }
    return true;
  }

  function selectReviewItem(key) {
    const inSearchResults = reviewSearchState.results.some(function (entry) {
      return entry.key === key;
    });
    if (!reviewKeys.has(key) && !inSearchResults) {
      return;
    }
    reviewState.selectedKey = key;
    reviewState.previewKey = key;
    try {
      window.history.replaceState(null, "", "#/review?question=" + encodeURIComponent(key));
    } catch (error) {
      /* file:// 可能限制 history；不影響本頁切換。 */
    }
    const detail = document.getElementById("review-detail");
    const item = reviewItems.find(function (entry) { return entry.key === key; }) || buildReviewItem(key);
    if (detail && item) {
      detail.innerHTML = renderReviewDetail(item);
      updateReviewSelection(key);
      const heading = detail.querySelector("h2");
      if (heading) {
        heading.setAttribute("tabindex", "-1");
        heading.focus({ preventScroll: true });
      }
      if (window.matchMedia && window.matchMedia("(max-width: 900px)").matches) {
        detail.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function reviewTabDefs() {
    const defs = [{ id: "all", label: "全部" }];
    const sources = practiceSubjects.length ? practiceSubjects : ["macro", "investment", "accounting", "law"].map(function (id) {
      return Object.assign({ id: id }, REVIEW_SUBJECTS[id]);
    });
    sources.forEach(function (subject) {
      const isFutures = String(subject.id).indexOf("futures-") === 0;
      if (isFutures && reviewTabCount(subject.id) === 0 && reviewState.subject !== subject.id) {
        return;
      }
      defs.push({ id: subject.id, label: subject.short || subject.name || subject.id });
    });
    return defs;
  }

  function reviewFilteredItems() {
    if (reviewState.subject === "all") {
      return reviewItems;
    }
    return reviewItems.filter(function (item) {
      return item.subject === reviewState.subject;
    });
  }

  function reviewTabCount(subjectId) {
    if (subjectId === "all") {
      return reviewItems.length;
    }
    return reviewItems.filter(function (item) {
      return item.subject === subjectId;
    }).length;
  }

  function reviewSearchActive() {
    return Boolean(String(reviewState.query || "").trim());
  }

  function reviewSearchScope() {
    return reviewState.searchScope === "all" ? "all" : "saved";
  }

  function reviewSearchEntriesForScope(scope) {
    if (scope !== "all" && !reviewKeys.size) {
      return [];
    }
    const entries = reviewSearchEntries();
    if (scope === "all") {
      return entries;
    }
    return entries.filter(function (entry) {
      return reviewKeys.has(entry.key);
    });
  }

  function reviewSearchPlaceholder() {
    return reviewSearchScope() === "all"
      ? "模糊搜尋全題庫：題幹、選項或關鍵字…"
      : "模糊搜尋目前複習清單：題幹、選項或關鍵字…";
  }

  function reviewSearchMatchesSubject(entry) {
    return Boolean(entry) && (reviewState.subject === "all" || entry.subject === reviewState.subject);
  }

  function reviewSearchEntryForQuestion(question, kind) {
    if (!question || !question.id) {
      return null;
    }
    const isChoice = kind === "choice" || (Array.isArray(question.options) && question.options.length > 0);
    const subject = reviewSubject(question.subject);
    const session = reviewSession(question);
    const stem = String(question.stem == null ? "" : question.stem).trim();
    const answerText = Array.isArray(question.answer) ? question.answer.join(" ") : String(question.answer || "");
    return {
      key: reviewQuestionKey(question),
      type: isChoice ? "choice" : "written",
      subject: question.subject,
      subjectLabel: subject.short,
      colorClass: subject.colorClass,
      kindLabel: isChoice ? "選擇題" : (question.kind || "計算／申論"),
      listLabel: (session.shortLabel || session.label || "") + " " + subject.short + " 第" + question.number + "題",
      title: reviewPlainText(stem).slice(0, 90),
      stem: stem,
      text: reviewPlainText([stem].concat(isChoice ? (question.options || []) : [answerText]).join(" ")),
      meta: [session.label, subject.short, "第 " + question.number + " 題"].filter(Boolean).join(" · "),
      sourceLabel: session.label + " · " + subject.short + " · 第 " + question.number + " 題"
    };
  }

  function reviewSearchEntryForForecast(group, part, partIndex) {
    if (!group) {
      return null;
    }
    const source = part || group;
    const subject = reviewSubject(group.subject);
    const letter = part ? String.fromCharCode(65 + (partIndex || 0)) : "";
    const answers = forecastAnswers[source.answerId || source.id];
    const textParts = [source.title, source.scenario, source.focus]
      .concat(Array.isArray(source.ask) ? source.ask : [])
      .concat(Array.isArray(answers) ? answers : []);
    return {
      key: reviewForecastKey(group, part),
      type: "forecast",
      subject: group.subject,
      subjectLabel: subject.short,
      colorClass: subject.colorClass,
      kindLabel: part ? "考前猜題 Part " + letter : "考前猜題",
      listLabel: "考前 " + group.number + letter + " · " + subject.short,
      title: reviewPlainText(source.title || group.title || "考前猜題").slice(0, 90),
      stem: source.scenario || group.scenario || "",
      text: reviewPlainText(textParts.join(" ")),
      meta: [group.topic, subject.short].filter(Boolean).join(" · "),
      sourceLabel: "考前猜題 · " + (group.topic || "") + (part ? " · Part " + letter : "")
    };
  }

  function reviewSearchEntryForIntegrated(integrated) {
    if (!integrated) {
      return null;
    }
    return {
      key: reviewIntegratedKey(integrated),
      type: "forecast",
      subject: "",
      subjectLabel: "整合題",
      colorClass: "",
      kindLabel: "考前猜題",
      listLabel: "整合 " + padNumber(integrated.number),
      title: reviewPlainText(integrated.title || "整合題").slice(0, 90),
      stem: "",
      text: reviewPlainText([integrated.title, integrated.why].concat(integrated.steps || []).join(" ")),
      meta: "跨章節整合題",
      sourceLabel: "考前猜題 · 跨章節整合題"
    };
  }

  function buildReviewSearchEntries() {
    const entries = [];
    const seen = new Set();
    function add(entry) {
      if (!entry || seen.has(entry.key)) {
        return;
      }
      seen.add(entry.key);
      entries.push(entry);
    }
    practiceQuestions.forEach(function (question) {
      add(reviewSearchEntryForQuestion(question, "choice"));
    });
    writtenQuestions.forEach(function (question) {
      add(reviewSearchEntryForQuestion(question, "written"));
    });
    (forecastData.questions || []).forEach(function (group) {
      add(reviewSearchEntryForForecast(group, null, -1));
      (group.parts || []).forEach(function (part, index) {
        add(reviewSearchEntryForForecast(group, part, index));
      });
    });
    (forecastData.integrated || []).forEach(function (integrated) {
      add(reviewSearchEntryForIntegrated(integrated));
    });
    return entries;
  }

  function reviewSearchEntries() {
    if (!reviewSearchState.entries) {
      reviewSearchState.entries = buildReviewSearchEntries();
    }
    return reviewSearchState.entries;
  }

  function ensureReviewSearchIndex() {
    const source = reviewSearchEntries();
    if (reviewSearchState.index && reviewSearchState.source === source) {
      return Promise.resolve(reviewSearchState.index);
    }
    if (reviewSearchState.promise && reviewSearchState.source === source) {
      return reviewSearchState.promise;
    }
    reviewSearchState.source = source;
    reviewSearchState.index = null;
    reviewSearchState.status = "loading";
    reviewSearchState.generation += 1;
    const generation = reviewSearchState.generation;
    reviewSearchState.promise = loadMiniSearch().then(function (MiniSearchCtor) {
      if (generation !== reviewSearchState.generation || reviewSearchState.source !== source) {
        return null;
      }
      const index = new MiniSearchCtor({
        fields: ["title", "text", "label"],
        storeFields: ["subject", "type"],
        searchOptions: {
          prefix: true,
          fuzzy: 0.2,
          combineWith: "AND",
          boost: { title: 2, label: 1.5 }
        }
      });
      index.addAll(source.map(function (entry) {
        return {
          id: entry.key,
          title: entry.title,
          text: entry.text,
          label: entry.listLabel,
          subject: entry.subject,
          type: entry.type
        };
      }));
      if (generation !== reviewSearchState.generation || reviewSearchState.source !== source) {
        return null;
      }
      reviewSearchState.index = index;
      reviewSearchState.status = "ready";
      reviewSearchState.promise = null;
      return index;
    }).catch(function (error) {
      if (generation === reviewSearchState.generation) {
        reviewSearchState.status = "error";
        reviewSearchState.promise = null;
      }
      if (window.console && typeof console.warn === "function") {
        console.warn("複習題模糊索引載入失敗：", error);
      }
      return null;
    });
    return reviewSearchState.promise;
  }

  function performReviewSearch(query, limit, scope) {
    const normalizedQuery = normalize(query);
    const max = Math.max(1, limit || REVIEW_SEARCH_LIMIT);
    if (!normalizedQuery) {
      return { results: [], total: 0 };
    }
    const searchScope = scope || reviewSearchScope();
    const entries = reviewSearchEntriesForScope(searchScope);
    const useIndex = searchScope === "all";
    const matches = new Map();
    entries.forEach(function (entry) {
      if (!reviewSearchMatchesSubject(entry)) {
        return;
      }
      const titleText = normalize(entry.title + " " + entry.listLabel);
      const fullText = normalize(entry.title + " " + entry.text + " " + entry.listLabel);
      const titleIndex = titleText.indexOf(normalizedQuery);
      const fullIndex = fullText.indexOf(normalizedQuery);
      if (titleIndex === -1 && fullIndex === -1) {
        return;
      }
      const relevance = titleIndex !== -1
        ? 1000 - Math.min(titleIndex, 200) - Math.min(titleText.length, 500) * 0.02
        : 400 - Math.min(fullIndex, 200);
      matches.set(entry.key, { entry: entry, relevance: relevance });
    });
    if (useIndex && reviewSearchState.index && reviewSearchState.source === reviewSearchEntries()) {
      reviewSearchState.index.search(String(query), {
        limit: Math.max(max * 4, 48),
        filter: reviewSearchMatchesSubject
      }).forEach(function (result) {
        if (matches.has(result.id)) {
          return;
        }
        const entry = entries.find(function (item) { return item.key === result.id; });
        if (!entry || !reviewSearchMatchesSubject(entry)) {
          return;
        }
        matches.set(entry.key, {
          entry: entry,
          relevance: 300 + (Number(result.score) || 0)
        });
      });
    }
    if (normalizedQuery.length >= 2 && matches.size < max) {
      const queryGrams = characterBigrams(normalizedQuery);
      entries.forEach(function (entry) {
        if (matches.has(entry.key) || !reviewSearchMatchesSubject(entry)) {
          return;
        }
        const titleScore = characterFuzzyScore(queryGrams, normalize(entry.title + " " + entry.listLabel));
        const textScore = characterFuzzyScore(queryGrams, normalize(entry.title + " " + entry.text + " " + entry.listLabel));
        const score = Math.max(titleScore, textScore * 0.95);
        if (score >= 0.42) {
          matches.set(entry.key, {
            entry: entry,
            relevance: 40 + score * 60
          });
        }
      });
    }
    const ranked = Array.from(matches.values()).sort(function (a, b) {
      return b.relevance - a.relevance ||
        String(a.entry.listLabel).localeCompare(String(b.entry.listLabel), "zh-Hant");
    });
    return {
      results: ranked.slice(0, max).map(function (item) { return item.entry; }),
      total: ranked.length
    };
  }

  function prepareReviewSearchResults() {
    if (!reviewSearchActive()) {
      reviewSearchState.results = [];
      reviewSearchState.total = 0;
      reviewState.previewKey = "";
      return;
    }
    const payload = performReviewSearch(reviewState.query, REVIEW_SEARCH_LIMIT, reviewSearchScope());
    reviewSearchState.results = payload.results;
    reviewSearchState.total = payload.total;
    if (!reviewSearchState.results.some(function (entry) {
      return entry.key === reviewState.previewKey;
    })) {
      reviewState.previewKey = reviewSearchState.results.length ? reviewSearchState.results[0].key : "";
    }
    if (reviewState.previewKey) {
      reviewState.selectedKey = reviewState.previewKey;
    }
  }

  function reviewSearchStatusText() {
    const scope = reviewSearchScope();
    if (reviewState.wrongOnly && !reviewSearchActive()) {
      return "答錯題目（" + reviewWrongItems().length + " 題）";
    }
    if (!reviewSearchActive()) {
      return scope === "all"
        ? "搜尋全部題目：選擇題、計算／申論題與考前猜題"
        : "搜尋目前複習清單（" + reviewFilteredItems().length + " 題）";
    }
    const total = reviewSearchState.total || reviewSearchState.results.length;
    const scopeLabel = scope === "all" ? "全題庫" : "目前清單";
    if (scope === "all" && reviewSearchState.status === "loading") {
      return scopeLabel + " · 找到 " + total + " 題 · 模糊索引建立中…";
    }
    if (scope === "all" && reviewSearchState.status === "error") {
      return scopeLabel + " · 找到 " + total + " 題 · 模糊索引不可用，已使用字串比對";
    }
    return scopeLabel + " · 找到 " + total + " 題";
  }

  function renderReviewSearchScope() {
    const scope = reviewSearchScope();
    return [
      '<div class="review-search-scope" role="group" aria-label="搜尋範圍">',
      '  <button class="review-search-scope-btn' + (scope === "saved" ? " is-active" : "") + '" type="button" data-review-search-scope="saved" aria-pressed="' + (scope === "saved") + '">目前清單</button>',
      '  <button class="review-search-scope-btn' + (scope === "all" ? " is-active" : "") + '" type="button" data-review-search-scope="all" aria-pressed="' + (scope === "all") + '">全題庫</button>',
      "</div>"
    ].join("");
  }

  function renderReviewSearchBox(options) {
    const query = reviewState.query || "";
    const scope = reviewSearchScope();
    const includeScope = !options || options.includeScope !== false;
    return [
      '<div class="past-exam-search-shell review-search-shell">',
      '  <div class="past-exam-search-field">',
      '    <span class="past-exam-search-icon" aria-hidden="true">⌕</span>',
      '    <label class="sr-only" for="review-search-input">' + (scope === "all" ? "搜尋全部題目" : "搜尋目前複習清單") + '</label>',
      '    <input id="review-search-input" class="past-exam-search-input" type="search" data-review-search-input value="' + escapeHtml(query) + '" placeholder="' + escapeHtml(reviewSearchPlaceholder()) + '" autocomplete="off" enterkeyhint="search" aria-controls="review-sidebar" aria-describedby="review-search-status">',
      '    <button class="past-exam-search-clear" type="button" data-review-search-clear aria-label="清除複習題搜尋"' + (query ? "" : " hidden") + '>✕</button>',
      '  </div>',
      '  <div class="review-search-meta">',
      '    <span id="review-search-status" aria-live="polite">' + escapeHtml(reviewSearchStatusText()) + '</span>',
      includeScope ? renderReviewSearchScope() : "",
      '  </div>',
      "</div>"
    ].join("");
  }

  function updateReviewSearchDom() {
    const searchActive = reviewSearchActive() && !reviewState.wrongOnly;
    const clear = document.querySelector("[data-review-search-clear]");
    if (clear) {
      clear.hidden = !searchActive;
    }
    const status = document.getElementById("review-search-status");
    if (status) {
      status.textContent = reviewSearchStatusText();
    }
    const input = document.querySelector("[data-review-search-input]");
    if (input) {
      input.placeholder = reviewSearchPlaceholder();
    }
    document.querySelectorAll("[data-review-search-scope]").forEach(function (button) {
      const active = button.dataset.reviewSearchScope === reviewSearchScope();
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    const sidebar = document.getElementById("review-sidebar");
    if (!sidebar && reviewSearchActive()) {
      render();
      const input = document.querySelector("[data-review-search-input]");
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
      return;
    }
    if (sidebar) {
      const items = reviewVisibleItems();
      sidebar.outerHTML = renderReviewSidebar(
        reviewState.previewKey || reviewState.selectedKey,
        items,
        { search: searchActive }
      );
    }
    const detail = document.getElementById("review-detail");
    if (detail) {
      const selected = reviewSelectedItem();
      const emptyText = reviewState.wrongOnly
        ? "目前沒有答錯題目"
        : (searchActive ? "找不到符合的題目，換個關鍵字試試。" : "從左側選擇一個題號，右側會顯示題目內容。");
      detail.innerHTML = selected
        ? renderReviewDetail(selected)
        : '<div class="review-detail-empty"><p>' + emptyText + "</p></div>";
    }
  }

  function handleReviewSearchInput(event) {
    const input = event.target.closest("[data-review-search-input]");
    if (!input) {
      return false;
    }
    const query = input.value;
    reviewState.wrongOnly = false;
    reviewState.wrongPreviousKey = "";
    reviewState.query = query;
    reviewState.previewKey = "";
    prepareReviewSearchResults();
    updateReviewSearchDom();
    if (reviewSearchActive() && reviewSearchScope() === "all") {
      ensureReviewSearchIndex().then(function (index) {
        if (!index || !isReviewRoute() || String(reviewState.query || "") !== query) {
          return;
        }
        prepareReviewSearchResults();
        updateReviewSearchDom();
      });
    }
    return true;
  }

  function clearReviewSearch() {
    reviewState.query = "";
    reviewState.previewKey = "";
    reviewSearchState.results = [];
    reviewSearchState.total = 0;
    const input = document.querySelector("[data-review-search-input]");
    if (input) {
      input.value = "";
    }
    if (!reviewItems.length) {
      render();
      const nextInput = document.querySelector("[data-review-search-input]");
      if (nextInput) {
        nextInput.focus();
      }
      return;
    }
    if (input) {
      input.focus();
    }
    updateReviewSearchDom();
  }

  function renderReviewTabs() {
    return [
      '<nav class="review-subject-tabs" aria-label="複習題科目篩選">',
      reviewTabDefs().map(function (tab) {
        const active = tab.id === reviewState.subject;
        return [
          '<button class="review-subject-tab' + (active ? " is-active" : "") + '" type="button" data-review-subject="' + tab.id + '" aria-pressed="' + (active ? "true" : "false") + '">',
          "  <span>" + escapeHtml(tab.label) + "</span>",
          '  <span class="review-subject-tab-count">' + reviewTabCount(tab.id) + "</span>",
          "</button>"
        ].join("");
      }).join(""),
      "</nav>"
    ].join("");
  }

  function renderReviewToolbar() {
    return '<div class="review-toolbar">' + renderReviewTabs() + renderReviewSearchScope() + "</div>";
  }

  function reviewRefreshTabs() {
    document.querySelectorAll("[data-review-subject]").forEach(function (button) {
      const active = button.dataset.reviewSubject === reviewState.subject;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function selectReviewSubject(subjectId) {
    if (!reviewTabDefs().some(function (tab) { return tab.id === subjectId; })) {
      return;
    }
    reviewState.subject = subjectId;
    reviewState.previewKey = "";
    if (reviewSearchActive()) {
      prepareReviewSearchResults();
    } else {
      const items = reviewVisibleItems();
      if (!items.some(function (item) { return item.key === reviewState.selectedKey; })) {
        reviewState.selectedKey = items.length ? items[0].key : "";
      }
    }
    reviewRefreshTabs();
    updateReviewSearchDom();
  }

  function reviewSelectedItem() {
    if (reviewSearchActive() && !reviewState.wrongOnly) {
      const key = reviewState.previewKey || reviewState.selectedKey;
      if (key) {
        const item = buildReviewItem(key);
        if (item) {
          reviewState.selectedKey = key;
          return item;
        }
      }
      return null;
    }
    const queryKey = parseRoute().query.get("question") || "";
    const items = reviewVisibleItems();
    const candidates = [reviewState.selectedKey, queryKey];
    for (let index = 0; index < candidates.length; index += 1) {
      const match = items.find(function (item) { return item.key === candidates[index]; });
      if (match) {
        reviewState.selectedKey = match.key;
        if (queryKey && queryKey !== match.key) {
          try {
            window.history.replaceState(null, "", "#/review?question=" + encodeURIComponent(match.key));
          } catch (error) {
            /* file:// 可能限制 history；不影響本頁顯示。 */
          }
        }
        return match;
      }
    }
    reviewState.selectedKey = items.length ? items[0].key : "";
    return items[0] || null;
  }

  function reviewWrongItems() {
    return reviewFilteredItems().filter(function (item) {
      const question = reviewLiveChoiceQuestion(item);
      if (!question) {
        return false;
      }
      const answer = reviewChoiceAnswer(item);
      return Boolean(answer) && !practiceIsCorrect(question, answer);
    });
  }

  function reviewVisibleItems() {
    if (reviewState.wrongOnly) {
      return reviewWrongItems();
    }
    return reviewSearchActive() ? reviewSearchState.results : reviewFilteredItems();
  }

  function reviewScoreItems() {
    return reviewState.wrongOnly ? reviewWrongItems() : reviewFilteredItems();
  }

  function reviewAnswerMap() {
    if (!reviewAnswerCache) {
      reviewAnswerCache = loadPracticeAnswers();
    }
    if (practiceState) {
      practiceState.answers.forEach(function (value, key) {
        reviewAnswerCache.set(key, value);
      });
    }
    return reviewAnswerCache;
  }

  function reviewLiveChoiceQuestion(item) {
    if (!item || item.type !== "choice" || !item.questionId) {
      return null;
    }
    const question = examQuestionMap.get(item.questionId);
    return question && Array.isArray(question.options) && question.options.length ? question : null;
  }

  function reviewChoiceAnswer(item) {
    if (!item || !item.questionId) {
      return "";
    }
    if (reviewAnswersCleared && reviewClearedAnswerIds.has(item.questionId)) {
      return "";
    }
    return reviewAnswerMap().get(item.questionId) || "";
  }

  function reviewChoiceRevealed(item) {
    return Boolean(item) && (reviewRevealedKeys.has(item.key) || Boolean(reviewChoiceAnswer(item)));
  }

  function reviewChoiceScore() {
    const questions = [];
    reviewScoreItems().forEach(function (item) {
      const question = reviewLiveChoiceQuestion(item);
      if (question) {
        questions.push(question);
      }
    });
    const answers = reviewAnswerMap();
    let answered = 0;
    let correct = 0;
    questions.forEach(function (question) {
      if (reviewAnswersCleared && reviewClearedAnswerIds.has(question.id)) {
        return;
      }
      const answer = answers.get(question.id);
      if (answer) {
        answered += 1;
        if (practiceIsCorrect(question, answer)) {
          correct += 1;
        }
      }
    });
    return { total: questions.length, answered: answered, correct: correct, wrong: answered - correct };
  }

  function reviewRecordAnswer(item, question, letter) {
    if (!item || !question || !letter) {
      return;
    }
    const answers = reviewAnswerMap();
    answers.set(question.id, letter);
    savePracticeAnswerMap(answers);
    if (practiceState) {
      practiceState.answers.set(question.id, letter);
    }
    reviewClearedAnswerIds.delete(question.id);
    reviewRevealedKeys.add(item.key);
  }

  function reviewRemoveAnswer(item) {
    if (!item || !item.questionId) {
      return;
    }
    const answers = reviewAnswerMap();
    answers.delete(item.questionId);
    savePracticeAnswerMap(answers);
    if (practiceState) {
      practiceState.answers.delete(item.questionId);
    }
    reviewClearedAnswerIds.delete(item.questionId);
    reviewRevealedKeys.delete(item.key);
  }

  function refreshReviewDetail() {
    if (!isReviewRoute()) {
      return;
    }
    const item = reviewSelectedItem();
    const detail = document.getElementById("review-detail");
    if (detail && item) {
      detail.innerHTML = renderReviewDetail(item);
    }
  }

  function reviewSelectAnswer(letter, advance) {
    const item = reviewSelectedItem();
    const question = reviewLiveChoiceQuestion(item);
    if (!item || !question || (reviewChoiceRevealed(item) && !reviewState.wrongOnly)) {
      return false;
    }
    const optionIndex = "ABCD".indexOf(letter);
    if (optionIndex < 0 || optionIndex >= question.options.length) {
      return false;
    }
    const wasWrongOnly = reviewState.wrongOnly;
    const itemsBefore = reviewVisibleItems();
    const indexBefore = itemsBefore.findIndex(function (entry) { return entry.key === item.key; });
    const wasCorrect = practiceIsCorrect(question, letter);
    reviewRecordAnswer(item, question, letter);
    if (!advance) {
      if (wasWrongOnly) {
        render();
      } else {
        refreshReviewDetail();
        if (!window.PAST_EXAM_EXPLANATIONS) {
          ensureReviewExplanations();
        }
      }
      return true;
    }
    if (wasWrongOnly) {
      const itemsAfter = reviewWrongItems();
      if (!itemsAfter.length) {
        reviewState.selectedKey = "";
        reviewState.previewKey = "";
        try {
          window.history.replaceState(null, "", "#/review");
        } catch (error) {
          /* file:// 可能限制 history；不影響本頁顯示。 */
        }
        render();
        toast("已完成答錯題目");
        return true;
      }
      let nextIndex;
      if (wasCorrect) {
        nextIndex = Math.min(Math.max(indexBefore, 0), itemsAfter.length - 1);
      } else {
        nextIndex = Math.min(Math.max(indexBefore, 0) + 1, itemsAfter.length - 1);
      }
      const next = itemsAfter[nextIndex];
      reviewState.selectedKey = next.key;
      reviewState.previewKey = next.key;
      try {
        window.history.replaceState(null, "", "#/review?question=" + encodeURIComponent(next.key));
      } catch (error) {
        /* file:// 可能限制 history；不影響本頁顯示。 */
      }
      render();
      if (!wasCorrect && indexBefore >= itemsAfter.length - 1) {
        toast("已完成答錯題目");
      }
      return true;
    }
    const items = reviewVisibleItems();
    const index = items.findIndex(function (entry) { return entry.key === item.key; });
    if (index >= 0 && index < items.length - 1) {
      selectReviewItem(items[index + 1].key);
    } else {
      refreshReviewDetail();
      toast(reviewSearchActive() ? "已完成搜尋結果最後一題" : "已完成複習清單最後一題");
    }
    return true;
  }

  function reviewQuickAnswer(letter) {
    if (!isReviewRoute() || !reviewLoaded) {
      return false;
    }
    return reviewSelectAnswer(letter, true);
  }

  function reviewRevealCurrent() {
    const item = reviewSelectedItem();
    if (!item || item.type !== "choice" || !reviewLiveChoiceQuestion(item)) {
      return false;
    }
    reviewRevealedKeys.add(item.key);
    refreshReviewDetail();
    if (!window.PAST_EXAM_EXPLANATIONS) {
      ensureReviewExplanations();
    }
    return true;
  }

  function reviewRetryCurrent() {
    const item = reviewSelectedItem();
    if (!item || item.type !== "choice" || !reviewLiveChoiceQuestion(item)) {
      return false;
    }
    const wasWrongOnly = reviewState.wrongOnly;
    reviewRemoveAnswer(item);
    if (wasWrongOnly) {
      const items = reviewWrongItems();
      const next = items[0];
      reviewState.selectedKey = next ? next.key : "";
      reviewState.previewKey = next ? next.key : "";
      render();
      if (!next) {
        toast("目前沒有答錯題目");
      }
    } else {
      refreshReviewDetail();
    }
    return true;
  }

  function reviewAnsweredChoiceIds() {
    const ids = new Set();
    reviewItems.forEach(function (item) {
      const question = reviewLiveChoiceQuestion(item);
      if (question && reviewAnswerMap().get(question.id)) {
        ids.add(question.id);
      }
    });
    return ids;
  }

  function toggleReviewAnswersCleared() {
    if (!reviewAnswersCleared) {
      const ids = reviewAnsweredChoiceIds();
      if (!ids.size) {
        toast("目前沒有已答題目");
        return;
      }
      reviewClearedAnswerIds.clear();
      ids.forEach(function (id) {
        reviewClearedAnswerIds.add(id);
      });
      reviewAnswersCleared = true;
      reviewRevealedKeys.clear();
      if (reviewState.wrongOnly) {
        render();
      } else {
        refreshReviewDetail();
      }
      toast("已將 " + ids.size + " 題回復為未答");
    } else {
      reviewAnswersCleared = false;
      reviewClearedAnswerIds.clear();
      if (reviewState.wrongOnly) {
        render();
      } else {
        refreshReviewDetail();
      }
      toast("已恢復先前的作答紀錄");
    }
  }

  function reviewOpenWrongOnly() {
    if (reviewState.wrongOnly) {
      return;
    }
    const wrong = reviewWrongItems();
    if (!wrong.length) {
      toast("目前沒有答錯題目");
      return;
    }
    const current = reviewSelectedItem();
    const currentKey = current ? current.key : "";
    reviewState.wrongPreviousKey = currentKey;
    reviewState.wrongOnly = true;
    reviewState.previewKey = "";
    if (reviewSearchActive()) {
      reviewState.query = "";
      reviewSearchState.results = [];
      reviewSearchState.total = 0;
      const input = document.querySelector("[data-review-search-input]");
      if (input) {
        input.value = "";
      }
    }
    const items = reviewWrongItems();
    const next = items.find(function (item) { return item.key === currentKey; }) || items[0];
    reviewState.selectedKey = next ? next.key : "";
    reviewState.previewKey = next ? next.key : "";
    if (next) {
      try {
        window.history.replaceState(null, "", "#/review?question=" + encodeURIComponent(next.key));
      } catch (error) {
        /* file:// 可能限制 history；不影響本頁顯示。 */
      }
    }
    render();
    if (window.matchMedia && window.matchMedia("(max-width: 900px)").matches) {
      const target = document.getElementById("review-sidebar");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function reviewCloseWrongOnly() {
    if (!reviewState.wrongOnly) {
      return;
    }
    const previousKey = reviewState.wrongPreviousKey;
    reviewState.wrongOnly = false;
    reviewState.wrongPreviousKey = "";
    const items = reviewFilteredItems();
    const previous = items.find(function (item) { return item.key === previousKey; }) || items[0];
    reviewState.selectedKey = previous ? previous.key : "";
    reviewState.previewKey = previous ? previous.key : "";
    if (previous) {
      try {
        window.history.replaceState(null, "", "#/review?question=" + encodeURIComponent(previous.key));
      } catch (error) {
        /* file:// 可能限制 history；不影響本頁顯示。 */
      }
    }
    render();
  }

  function reviewStepItem(delta) {
    return moveReviewSelection(delta, false, false);
  }

  function renderReviewChapterLinks(item) {
    if (!Array.isArray(item.chapters) || !item.chapters.length) {
      return "";
    }
    return [
      '<div class="review-chapters">',
      "  <span>相關章節</span>",
      item.chapters.map(function (chapter) {
        return '<a href="#/chapter/' + encodeURIComponent(chapter.id) + '">' + escapeHtml(chapter.label) + "</a>";
      }).join('<span class="past-exam-origin-sep">、</span>'),
      "</div>"
    ].join("");
  }

  function reviewAnalysisFor(item) {
    if (!item || item.type !== "choice") {
      return null;
    }
    // 題庫解析只從 PAST_EXAM_EXPLANATIONS 讀取；複習清單不保存解析快照，避免同題不同版本。

    const live = window.PAST_EXAM_EXPLANATIONS && window.PAST_EXAM_EXPLANATIONS[item.questionId];
    if (!live) {
      return null;
    }
    return {
      summary: live.summary || "",
      analysis: live.analysis || "",
      options: live.options || {}
    };
  }

  function renderReviewPracticeToolbar() {
    const score = reviewChoiceScore();
    if (!score.total) {
      return "";
    }
    const disabled = !reviewAnswersCleared && score.answered === 0;
    const title = reviewAnswersCleared
      ? "恢復先前的已答紀錄"
      : "暫時隱藏所有已答紀錄，重新作答";
    const wrong = score.wrong || 0;
    const wrongMarkup = wrong > 0
      ? '<button class="past-exam-score-wrong' + (reviewState.wrongOnly ? " is-active" : "") + '" type="button" data-review-wrong-open title="查看答錯題目">答錯 <strong>' + wrong + "</strong></button>"
      : "答錯 <strong>" + wrong + "</strong>";
    return [
      '<div class="past-exam-toolbar review-practice-toolbar">',
      '  <div class="past-exam-toolbar-actions">',
      '    <span class="past-exam-score" title="與考古題練習共用同一份作答紀錄">已答 <strong>' + score.answered + "</strong> / " + score.total + " · 答對 <strong>" + score.correct + "</strong> · " + wrongMarkup + "</span>",
      '    <button class="btn btn-small past-exam-answers-reset' + (reviewAnswersCleared ? " is-restore" : "") + '" type="button" data-review-answers-reset aria-pressed="' + reviewAnswersCleared + '"' + (disabled ? " disabled" : "") + ' title="' + title + '">' + (reviewAnswersCleared ? "恢復已答" : "全部未答") + "</button>",
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderReviewChoiceAnalysis(item, options) {
    const analysis = reviewAnalysisFor(item);
    if (!analysis) {
      const question = practiceQuestions.find(function (candidate) {
        return candidate.id === item.questionId;
      });
      if (question && practiceExamTypeFor(question) === "futures") {
        return renderPastExamAnalysis(question, false);
      }
      return '<p class="review-analysis-hint">完整選項解析請回原題庫頁面查看。</p>';
    }
    const optionAnalysis = (options || []).map(function (option) {
      const text = analysis.options ? analysis.options[option.letter] : "";
      if (!text) {
        return "";
      }
      return '<li><strong>' + escapeHtml(option.letter) + "</strong><span>" + renderInlineMath(stripOptionVerdict(text)) + "</span></li>";
    }).filter(Boolean).join("");
    const analysisText = analysis.analysis || analysis.summary;
    return [
      '<section class="review-analysis">',
      "  <h3>選項分析</h3>",
      analysisText ? '  <div class="review-analysis-body analysis-rich">' + renderPastExamAnalysisBody(analysisText) + "</div>" : "",
      optionAnalysis ? '  <ul>' + optionAnalysis + "</ul>" : "",
      "</section>"
    ].join("");
  }

  function renderReviewChoiceCard(item, question) {
    const session = practiceSessionMap.get(question.sessionId) || {};
    const subject = practiceSubjectMap.get(question.subject) || { short: item.subjectLabel, colorClass: item.colorClass };
    const selected = reviewChoiceAnswer(item);
    const revealed = reviewChoiceRevealed(item);
    const correct = selected ? practiceIsCorrect(question, selected) : false;
    const items = reviewVisibleItems();
    const index = items.findIndex(function (entry) { return entry.key === item.key; });
    const total = items.length || 1;
    const progressPercent = index >= 0 ? Math.round(((index + 1) / total) * 100) : 0;
    const prevDisabled = index <= 0;
    const nextDisabled = index < 0 || index >= items.length - 1;
    const options = question.options.map(function (text, optionIndex) {
      const letter = "ABCD"[optionIndex];
      const isCorrect = question.answer.indexOf(letter) !== -1;
      const classes = ["past-exam-option"];
      if (!revealed && selected === letter) {
        classes.push("is-selected");
      }
      if (revealed && isCorrect) {
        classes.push("is-correct");
      }
      if (revealed && selected === letter && !isCorrect) {
        classes.push("is-wrong");
      }
      return [
        '<button class="' + classes.join(" ") + '" type="button" data-review-option="' + letter + '" aria-pressed="' + (selected === letter) + '">',
        '  <span class="past-exam-option-letter">' + letter + "</span>",
        '  <span class="past-exam-option-text">' + renderInlineMath(text) + "</span>",
        "</button>"
      ].join("");
    }).join("");
    const feedback = revealed ? [
      '<div class="past-exam-feedback' + (selected ? (correct ? " is-correct" : " is-wrong") : "") + '">',
      "  <strong>" + (selected ? (correct ? "答對了。" : "答錯了。") : "已顯示答案。") + "</strong>",
      "  <span>" + escapeHtml(practiceAnswerText(question.answer)) + "</span>",
      question.answer.length > 1 ? '  <span class="past-exam-feedback-note">' + (question.answer.length >= 4 ? "本題官方公告 A–D 均給分。" : "本題官方接受多個答案；選到任一個都算答對。") + "</span>" : "",
      "</div>"
    ].join("") : "";
    const actions = [
      revealed
        ? '<button class="btn btn-small" type="button" data-review-retry>重新作答</button>'
        : '<button class="btn btn-primary" type="button" data-review-submit>顯示答案</button>',
      '<button class="btn" type="button" data-review-next' + (nextDisabled ? " disabled" : "") + ">下一題</button>",
      '<button class="btn" type="button" data-review-prev' + (prevDisabled ? " disabled" : "") + ">上一題</button>",
      reviewKeys.has(item.key)
        ? '<button class="btn btn-small review-remove-btn" type="button" data-review-remove="' + escapeHtml(item.key) + '">移除複習題</button>'
        : '<button class="btn btn-small review-add-btn" type="button" data-review-toggle="' + escapeHtml(item.key) + '">＋ 加入複習題</button>',
      '<a class="text-link" href="' + escapeHtml(item.url || "#/past-exams") + '">在原頁面開啟題目 →</a>'
    ].join("");
    return [
      '<article class="past-exam-card review-practice-card">',
      '  <div class="past-exam-card-head">',
      practiceSubjectBadge(subject),
      "    <span>" + escapeHtml(session.label || item.sourceLabel || "複習題") + " · 第 " + question.number + " 題</span>",
      '    <span class="past-exam-progress-text">' + (index >= 0 ? index + 1 : 1) + " / " + total + "</span>",
      "  </div>",
      '  <div class="past-exam-progress" role="progressbar" aria-label="複習題進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progressPercent + '">',
      '    <div class="past-exam-progress-fill" style="width:' + progressPercent + '%"></div>',
      "  </div>",
      '  <h2 class="past-exam-stem">' + renderInlineMath(question.stem) + "</h2>",
      renderPracticeQuestionOrigin(question, session),
      '  <div class="past-exam-options" role="group" aria-label="選擇題選項">' + options + "</div>",
      '  <p class="past-exam-keyboard-hint">鍵盤 1–4 可選 A–D 並自動下一題；↑↓ 可換題</p>',
      '  <div class="past-exam-actions">' + actions + "</div>",
      feedback,
      revealed ? renderReviewChoiceAnalysis(item, question.options.map(function (text, optionIndex) {
        return { letter: "ABCD"[optionIndex], text: text };
      })) : "",
      renderPracticeSourceLinks(session, false),
      "</article>"
    ].join("");
  }

  function renderReviewDetail(item) {
    if (!item) {
      return '<div class="review-detail-empty"><p>從左側選擇一個題號，右側會顯示題目內容。</p></div>';
    }
    const question = reviewLiveChoiceQuestion(item);
    return renderReviewPracticeToolbar() + (question ? renderReviewChoiceCard(item, question) : renderReviewReferenceDetail(item));
  }

  function renderReviewReferenceDetail(item) {
    if (!item) {
      return '<div class="review-detail-empty"><p>從左側選擇一個題號，右側會顯示題目內容。</p></div>';
    }
    const saved = reviewKeys.has(item.key);
    const items = reviewVisibleItems();
    const index = items.findIndex(function (entry) { return entry.key === item.key; });
    const prevDisabled = index <= 0;
    const nextDisabled = index < 0 || index >= items.length - 1;
    const heading = item.type === "forecast" ? item.title : "第 " + item.number + " 題";
    const meta = [
      '<span class="past-exam-badge ' + escapeHtml(item.colorClass || "") + '">' + escapeHtml(item.subjectLabel || "題目") + "</span>",
      '<span class="review-kind">' + escapeHtml(item.kindLabel || "題目") + "</span>",
      '<span class="review-detail-source">' + escapeHtml(item.sourceLabel || "") + "</span>"
    ].join("");
    const body = [];
    const liveQuestion = (item.type === "choice" || item.type === "written") && item.questionId
      ? examQuestionMap.get(item.questionId)
      : null;
    if (item.type === "choice") {
      const options = liveQuestion && Array.isArray(liveQuestion.options)
        ? liveQuestion.options.map(function (text, index) {
          return { letter: "ABCD"[index], text: text };
        })
        : (item.options || []);
      const answer = liveQuestion && Array.isArray(liveQuestion.answer)
        ? liveQuestion.answer
        : (item.answer || []);
      const stem = liveQuestion && liveQuestion.stem ? liveQuestion.stem : item.stem;
      body.push('<div class="review-detail-stem">' + renderInlineMath(stem || "") + "</div>");
      body.push('<ol class="review-option-list">' + options.map(function (option) {
        const correct = answer.indexOf(option.letter) !== -1;
        return [
          '<li class="' + (correct ? "is-correct" : "") + '">',
          '  <span class="review-option-letter">' + escapeHtml(option.letter) + "</span>",
          '  <span class="review-option-text">' + renderInlineMath(option.text || "") + "</span>",
          correct ? '  <span class="review-option-result">正解</span>' : "",
          "</li>"
        ].join("");
      }).join("") + "</ol>");
      body.push('<div class="review-answer-box"><span>官方答案</span><strong>' + escapeHtml(practiceAnswerText(answer)) + "</strong></div>");
      body.push(renderReviewChoiceAnalysis(item, options));
    } else if (item.type === "written") {
      const stemHtml = liveQuestion
        ? renderWrittenStem(liveQuestion)
        : (item.stemHtml || renderInlineMath(item.stem || ""));
      const answers = liveQuestion
        ? (Array.isArray(liveQuestion.answer) ? liveQuestion.answer : [String(liveQuestion.answer || "")]).filter(Boolean)
        : (item.answers || []);
      const note = liveQuestion ? (liveQuestion.note || "本站參考解答（非官方）") : (item.note || "本站參考解答（非官方）");
      body.push('<div class="review-detail-stem written-stem-body">' + stemHtml + "</div>");
      body.push([
        '<details class="review-reference-answer" open>',
        "  <summary>參考解答</summary>",
        '  <div class="written-answer">' + answers.map(function (answer) {
          return '<div class="written-answer-block">' + renderWrittenAnswer(answer) + "</div>";
        }).join("") + "</div>",
        note ? '  <p class="review-answer-note">' + escapeHtml(note) + "</p>" : "",
        "</details>"
      ].join(""));
    } else {
      if (item.stem) {
        body.push('<div class="review-detail-stem">' + renderInlineMath(item.stem) + "</div>");
      }
      if (item.asks && item.asks.length) {
        body.push([
          '<div class="review-ask">',
          "  <h3>" + escapeHtml(item.askLabel || "可能問法") + "</h3>",
          "  <ol>" + item.asks.map(function (ask) {
            return "<li>" + renderInlineMath(ask) + "</li>";
          }).join("") + "</ol>",
          "</div>"
        ].join(""));
      }
      if (item.focus) {
        body.push([
          '<div class="review-focus">',
          "  <h3>" + escapeHtml(item.focusLabel || "作答方向") + "</h3>",
          "  <p>" + renderInlineMath(item.focus) + "</p>",
          "</div>"
        ].join(""));
      }
      if (item.answers && item.answers.length) {
        body.push([
          '<details class="review-reference-answer" open>',
          "  <summary>完整參考解答</summary>",
          '  <div class="forecast-answer-body">' + item.answers.map(function (answer) {
            return "<p>" + renderInlineMath(answer) + "</p>";
          }).join("") + "</div>",
          item.note ? '  <p class="review-answer-note">' + escapeHtml(item.note) + "</p>" : "",
          "</details>"
        ].join(""));
      }
    }
    body.push(renderReviewChapterLinks(item));
    return [
      '<article class="review-detail-card">',
      '  <header class="review-detail-head">',
      '    <div class="review-detail-meta">' + meta + "</div>",
      "    <h2>" + escapeHtml(heading) + "</h2>",
      "  </header>",
      '  <div class="review-detail-body">' + body.join("") + "</div>",
      '  <footer class="review-detail-footer">',
      '    <a class="text-link" href="' + escapeHtml(item.url || "#/past-exams") + '">在原頁面開啟題目 →</a>',
      '    <button class="btn btn-small" type="button" data-review-prev' + (prevDisabled ? " disabled" : "") + ">上一題</button>",
      '    <button class="btn btn-small" type="button" data-review-next' + (nextDisabled ? " disabled" : "") + ">下一題</button>",
      saved
        ? '    <button class="btn btn-small review-remove-btn" type="button" data-review-remove="' + escapeHtml(item.key) + '">移除複習題</button>'
        : '    <button class="btn btn-small review-add-btn" type="button" data-review-toggle="' + escapeHtml(item.key) + '">＋ 加入複習題</button>',
      "  </footer>",
      "</article>"
    ].join("");
  }

  function renderReviewWrongBar(count) {
    return [
      '<div class="past-exam-wrong-bar">',
      '  <span>答錯題目 <strong>' + count + "</strong> 題</span>",
      '  <button class="btn btn-small" type="button" data-review-wrong-close>回開始複習</button>',
      "</div>"
    ].join("");
  }

  function renderReviewSidebar(selectedKey, items, options) {
    const list = Array.isArray(items) ? items : reviewItems;
    const wrongOnly = Boolean(reviewState.wrongOnly);
    const search = Boolean(options && options.search) && !wrongOnly;
    const selectedIndex = list.findIndex(function (item) { return item.key === selectedKey; });
    return [
      '<nav class="review-sidebar" id="review-sidebar" aria-label="' + (wrongOnly ? "答錯題目" : (search ? "複習題搜尋結果" : "複習題清單")) + '">',
      '  <div class="review-sidebar-head"><h2>' + (wrongOnly ? "答錯題目" : (search ? "搜尋結果" : "題號")) + '</h2><span>' + list.length + " 題</span></div>",
      '  <div class="past-exam-wrong-slot"' + (wrongOnly ? "" : " hidden") + ">" + (wrongOnly ? renderReviewWrongBar(list.length) : "") + "</div>",
      list.length
        ? '  <ul class="review-list' + (search ? " review-search-list" : "") + '">' + list.map(function (item, index) {
          const active = item.key === selectedKey;
          const tabbable = active || (selectedIndex < 0 && index === 0);
          const saved = reviewKeys.has(item.key);
          return [
            '<li class="review-list-row">',
            '  <button class="review-list-item' + (active ? " is-active" : "") + '" type="button" data-review-select="' + escapeHtml(item.key) + '" tabindex="' + (tabbable ? "0" : "-1") + '"' + (active ? ' aria-current="true"' : "") + ' title="' + escapeHtml(item.title || item.listLabel) + '">',
            '    <span class="review-list-type">' + (item.type === "choice" ? "選" : item.type === "written" ? "申" : "猜") + "</span>",
            '    <span class="review-list-copy"><span class="review-list-label">' + escapeHtml(item.listLabel || item.title || "題目") + "</span>" + (search && item.meta ? '<span class="review-list-meta">' + escapeHtml(item.meta) + "</span>" : "") + "</span>",
            "  </button>",
            search
              ? (saved
                ? '  <span class="review-list-saved" title="已加入複習題" aria-label="已加入複習題">✓</span>'
                : '  <button class="review-list-add" type="button" data-review-toggle="' + escapeHtml(item.key) + '" aria-label="加入複習題：' + escapeHtml(item.listLabel || item.title || "題目") + '" title="加入複習題">＋</button>')
              : '  <button class="review-list-remove" type="button" data-review-remove="' + escapeHtml(item.key) + '" aria-label="移除複習題：' + escapeHtml(item.listLabel || item.title || "題目") + '" title="移除複習題">×</button>',
            "</li>"
          ].join("");
        }).join("") + "  </ul>"
        : '  <div class="review-sidebar-empty">' + (wrongOnly ? "目前沒有答錯題目" : (search ? "找不到符合的題目，換個關鍵字試試。" : "此科目尚無複習題")) + "</div>",
      "</nav>"
    ].join("");
  }

  function renderReviewHero() {
    return [
      '<section class="review-hero">',
      '  <div class="review-hero-copy">',
      '    <p class="eyebrow">個人複習清單 · 只存在此瀏覽器</p>',
      "    <h1>複習題</h1>",
      '    <p class="lede">從全站選擇題、計算／申論題與考前猜題按「加入複習題」，在這裡集中複習。左側列出已記錄的題號，點選或用 ↑／↓ 鍵切換；右側選擇題可用 1–4 作答，答題後顯示解析。</p>',
      "  </div>",
      '  <div class="review-hero-side">',
      '    <div class="review-stat"><strong>' + reviewItems.length + "</strong><span>題</span></div>",
      '    <div class="review-actions">',
      '      <button class="btn btn-small" type="button" data-review-export' + (reviewLoaded && reviewItems.length ? "" : " disabled") + ">匯出複習題</button>",
      '      <button class="btn btn-small" type="button" data-review-import' + (reviewLoaded ? "" : " disabled") + ">匯入複習題</button>",
      '      <button class="btn btn-small" type="button" data-review-clear' + (reviewItems.length ? "" : " disabled") + ">清空複習題</button>",
      '    </div>',
      '    <input type="file" accept=".json,application/json" data-review-import-input hidden aria-hidden="true" tabindex="-1">',
      "  </div>",
      "</section>"
    ].join("");
  }

  function renderReviewStorageNote() {
    const note = reviewStorageMode === "local"
      ? "此瀏覽器未提供可用的 IndexedDB，複習題暫存在 localStorage，仍只留在本機。"
      : "複習題儲存在此瀏覽器的 IndexedDB（" + REVIEW_DB_NAME + "），不會上傳；清除瀏覽器資料會一併清除。";
    return '<p class="review-storage-note">' + note + " 複習頁的選擇題作答與考古題練習共用同一份進度；可用「匯出複習題」備份成 JSON，再用「匯入複習題」還原。" + "</p>";
  }

  function refreshReviewDetailFromExplanations() {
    if (!window.PAST_EXAM_EXPLANATIONS || !isReviewRoute()) {
      return;
    }
    refreshReviewDetail();
  }

  function ensureReviewExplanations() {
    if (!reviewItems.some(function (item) { return item.type === "choice"; })) {
      return;
    }
    if (window.PAST_EXAM_EXPLANATIONS || typeof window.__loadExplanations !== "function") {
      refreshReviewDetailFromExplanations();
      return;
    }
    if (!reviewExplanationsPromise) {
      reviewExplanationsPromise = ensurePastExamExplanations();
    }
    reviewExplanationsPromise.then(function () {
      refreshReviewDetailFromExplanations();
    }).catch(function (error) {
      reviewExplanationsPromise = null;
      if (window.console && typeof console.warn === "function") {
        console.warn("複習題解析載入失敗：", error);
      }
    });
  }

  function renderReviewPage() {
    if (!reviewLoaded) {
      return [
        '<div class="page review-page">',
        renderReviewHero(),
        '  <div class="review-loading" role="status">正在讀取複習題…</div>',
        "</div>"
      ].join("");
    }
    const searchActive = reviewSearchActive() && !reviewState.wrongOnly;
    if (searchActive) {
      prepareReviewSearchResults();
    }
    if (!reviewItems.length && !searchActive) {
      if (parseRoute().query.get("question")) {
        try {
          window.history.replaceState(null, "", "#/review");
        } catch (error) {
          /* file:// 可能限制 history；不影響本頁顯示。 */
        }
      }
      return [
        '<div class="page review-page">',
        renderReviewHero(),
        renderReviewSearchBox(),
        '  <section class="review-empty">',
        "    <h2>還沒有複習題</h2>",
        "    <p>將上方搜尋範圍切到「全題庫」，即可模糊搜尋並加入複習題；或到考古題練習、計算／申論題與考前猜題按「加入複習題」。</p>",
        '    <div class="review-empty-links">',
        '      <a class="btn btn-primary" href="#/past-exams">選擇題練習</a>',
        '      <a class="btn" href="#/past-exams/written">計算／申論題</a>',
        '      <a class="btn" href="#/exam-forecast">考前猜題</a>',
        "    </div>",
        "  </section>",
        renderReviewStorageNote(),
        "</div>"
      ].join("");
    }
    const listItems = reviewVisibleItems();
    const selected = listItems.length ? reviewSelectedItem() : null;
    return [
      '<div class="page review-page">',
      renderReviewHero(),
      renderReviewToolbar(),
      '  <div class="review-layout">',
      renderReviewSidebar(selected ? selected.key : "", listItems, { search: searchActive }),
      '    <div class="exam-search-detail review-detail-column">',
      renderReviewSearchBox({ includeScope: false }),
      '      <section class="past-exam-panel review-detail" id="review-detail" aria-live="polite">' + (selected ? renderReviewDetail(selected) : '<div class="review-detail-empty"><p>' + (reviewState.wrongOnly ? "目前沒有答錯題目" : (searchActive ? "找不到符合的題目，換個關鍵字試試。" : "此科目尚無複習題，切換其他科目，或使用上方搜尋全題目。")) + "</p></div>") + "</section>",
      "    </div>",
      "  </div>",
      renderReviewStorageNote(),
      "</div>"
    ].join("");
  }

  function subjectProgress(subject) {
    const total = subject.chapters.length;
    const done = subject.chapters.filter(function (chapter) {
      return progress.has(chapter.id);
    }).length;
    return {
      done: done,
      total: total,
      percent: total > 0 ? Math.round((done / total) * 100) : 0
    };
  }

  function subjectTerms(subject) {
    return subject.chapters.reduce(function (count, chapter) {
      const keys = new Set();
      chapter.sections.forEach(function (section) {
        section.terms.forEach(function (term) { keys.add(term[0]); });
      });
      return count + keys.size;
    }, 0);
  }

  function subjectSections(subject) {
    return subject.chapters.reduce(function (count, chapter) {
      return count + chapter.sections.length;
    }, 0);
  }

  function isFocusSection(subject, section) {
    return Boolean(subject && (subject.id === "investment" || /^學習重點/.test(section.title)));
  }

  function subjectUnitLabel(subject, short) {
    if (subject.id === "investment") {
      return short ? "重點" : "個重點";
    }
    if (subject.id === "accounting" || subject.id === "statistics") {
      return short ? "單元" : "個單元";
    }
    return "節";
  }

  function toast(message) {
    if (!toastElement) {
      return;
    }
    window.clearTimeout(toastTimer);
    toastElement.textContent = message;
    toastElement.classList.add("show");
    toastTimer = window.setTimeout(function () {
      toastElement.classList.remove("show");
    }, 2200);
  }

  function parseRoute() {
    const raw = window.location.hash.replace(/^#/, "");
    const pieces = raw.split("?");
    const parts = pieces[0].split("/").filter(Boolean);
    return {
      parts: parts,
      query: new URLSearchParams(pieces[1] || "")
    };
  }

  /* ----------------------------- progress UI ----------------------------- */

  function renderProgress(subject) {
    const state = subjectProgress(subject);
    return [
      '<div class="progress-wrap">',
      '  <div class="progress-track" role="progressbar" aria-label="' + escapeHtml(subject.name) + '完成進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + state.percent + '">',
      '    <div class="progress-fill" data-progress-fill="' + escapeHtml(subject.id) + '" style="width:' + state.percent + '%"></div>',
      '  </div>',
      '  <span class="progress-text" data-progress-text="' + escapeHtml(subject.id) + '">' + state.done + ' / ' + state.total + ' 章</span>',
      '</div>'
    ].join("");
  }

  function updateProgressDisplays() {
    document.querySelectorAll("[data-progress-fill]").forEach(function (fill) {
      const subject = getSubject(fill.dataset.progressFill);
      if (!subject) {
        return;
      }
      const state = subjectProgress(subject);
      fill.style.width = state.percent + "%";
      const track = fill.closest(".progress-track");
      if (track) {
        track.setAttribute("aria-valuenow", String(state.percent));
      }
    });

    document.querySelectorAll("[data-progress-text]").forEach(function (label) {
      const subject = getSubject(label.dataset.progressText);
      if (!subject) {
        return;
      }
      const state = subjectProgress(subject);
      label.textContent = state.done + " / " + state.total + " 章";
    });

    document.querySelectorAll("[data-complete-btn]").forEach(function (button) {
      const done = progress.has(button.dataset.completeBtn);
      button.textContent = done ? "✓ 已完成" : "標記本章完成";
      button.classList.toggle("is-done", done);
      button.setAttribute("aria-pressed", done ? "true" : "false");
    });

    document.querySelectorAll("[data-done-pill]").forEach(function (pill) {
      pill.hidden = !progress.has(pill.dataset.donePill);
    });
  }

  function toggleChapter(chapterId) {
    const wasDone = progress.has(chapterId);
    if (wasDone) {
      progress.delete(chapterId);
    } else {
      progress.add(chapterId);
    }
    saveProgress();
    updateProgressDisplays();
    toast(wasDone ? "已取消完成標記" : "已標記本章完成");
  }

  /* ----------------------------- render helpers ----------------------------- */

  function renderTerms(terms, sectionIndex) {
    return '<dl class="term-grid">' + terms.map(function (term, termIndex) {
      const termId = sectionIndex ? "section-" + sectionIndex + "-term-" + (termIndex + 1) : "";
      return [
        '<div class="term-card"' + (termId ? ' id="' + termId + '"' : "") + ">",
        "  <dt>" + renderInlineMath(term[0]) + "</dt>",
        "  <dd>" + renderInlineMath(term[1]) + "</dd>",
        "</div>"
      ].join("");
    }).join("") + "</dl>";
  }

  function renderTermDisclosure(terms, sectionIndex) {
    if (!Array.isArray(terms) || !terms.length) {
      return "";
    }
    return [
      '<details class="term-disclosure">',
      '  <summary class="subheading term-disclosure-summary">名詞速查 <span class="term-count">' + terms.length + " 個名詞</span></summary>",
      renderTerms(terms, sectionIndex),
      "</details>"
    ].join("");
  }

  /* 統計學名詞：縮寫原文、中文名與定義。名詞卡與正文中的名詞共用同一份索引。 */
  const STAT_TERM_ABBREVIATIONS = {
    ACF: "Autocorrelation Function",
    ADF: "Augmented Dickey-Fuller",
    AIC: "Akaike Information Criterion",
    ANOVA: "Analysis of Variance",
    APT: "Arbitrage Pricing Theory",
    ARIMA: "Autoregressive Integrated Moving Average",
    ARMA: "Autoregressive Moving Average",
    BIC: "Bayesian Information Criterion",
    CAGR: "Compound Annual Growth Rate",
    CAPM: "Capital Asset Pricing Model",
    CVaR: "Conditional Value at Risk",
    EAD: "Exposure at Default",
    EWMA: "Exponentially Weighted Moving Average",
    EVT: "Extreme Value Theory",
    GARCH: "Generalized Autoregressive Conditional Heteroskedasticity",
    GDP: "Gross Domestic Product",
    HSD: "Honestly Significant Difference",
    LGD: "Loss Given Default",
    MAE: "Mean Absolute Error",
    MSB: "Mean Square Between",
    MSW: "Mean Square Within",
    OLS: "Ordinary Least Squares",
    PD: "Probability of Default",
    PDF: "Probability Density Function",
    PMF: "Probability Mass Function",
    RMSE: "Root Mean Squared Error",
    SARIMA: "Seasonal Autoregressive Integrated Moving Average",
    SSB: "Sum of Squares Between",
    SSE: "Sum of Squared Errors",
    SSR: "Sum of Squares Regression",
    SSW: "Sum of Squares Within",
    SST: "Total Sum of Squares",
    VaR: "Value at Risk",
    VIF: "Variance Inflation Factor"
  };

  const STAT_TERM_CHINESE = {
    ACF: "自相關函數",
    ADF: "增廣迪基-福勒單根檢定",
    AIC: "赤池資訊準則",
    ANOVA: "變異數分析",
    APT: "套利定價理論",
    ARIMA: "自我迴歸整合移動平均模型",
    ARMA: "自我迴歸移動平均模型",
    BIC: "貝氏資訊準則",
    CAGR: "年化複合成長率",
    CAPM: "資本資產定價模型",
    CVaR: "條件風險值",
    EVT: "極端值理論",
    GARCH: "廣義自迴歸條件異質變異數模型",
    GDP: "國內生產毛額",
    HSD: "誠實顯著差異",
    MAE: "平均絕對誤差",
    MSB: "組間均方",
    MSW: "組內均方",
    OLS: "普通最小平方法",
    PDF: "機率密度函數",
    PMF: "機率質量函數",
    RMSE: "均方根誤差",
    SARIMA: "季節性自我迴歸整合移動平均模型",
    SSB: "組間平方和",
    SSW: "組內平方和",
    VaR: "風險值",
    VIF: "變異數膨脹因子"
  };

  function statisticsTermParts(name) {
    const raw = String(name == null ? "" : name).trim();
    const match = raw.match(/^(.*?)[（(]([^）)]*)[）)]\s*$/);
    let chinese = match ? match[1].trim() : raw;
    const inside = match ? match[2].trim() : "";
    let english = "";
    let abbr = "";
    if (inside) {
      inside.split(/[,，]/).map(function (part) {
        return part.trim();
      }).filter(Boolean).forEach(function (part) {
        if (STAT_TERM_ABBREVIATIONS[part] || /^[A-Z][A-Z0-9]{1,8}$/.test(part)) {
          if (!abbr) abbr = part;
        } else if (/[A-Za-z]/.test(part) && !english) {
          english = part;
        }
      });
    }
    if (!match && (STAT_TERM_ABBREVIATIONS[raw] || /^[A-Z][A-Z0-9]{1,8}$/.test(raw))) {
      abbr = raw;
      chinese = "";
    }
    if (!abbr) {
      const tokens = chinese.match(/\b[A-Z][A-Z0-9]{2,8}\b/g);
      if (tokens && tokens.length) {
        abbr = tokens[tokens.length - 1];
      }
    }
    if (abbr === "II") {
      abbr = "";
    }
    return {
      chinese: chinese || (abbr ? STAT_TERM_CHINESE[abbr] || "" : ""),
      english: english || (abbr ? STAT_TERM_ABBREVIATIONS[abbr] || "" : ""),
      abbr: abbr
    };
  }

  function buildStatisticsTermGlossary(chapter) {
    const byKey = new Map();
    const byTermId = new Map();
    const keys = new Set();
    (chapter.sections || []).forEach(function (section, sectionIndex) {
      (section.terms || []).forEach(function (term, termIndex) {
        const termId = "section-" + (sectionIndex + 1) + "-term-" + (termIndex + 1);
        const parts = statisticsTermParts(term[0]);
        const entry = {
          termId: termId,
          sectionIndex: sectionIndex + 1,
          name: term[0],
          definition: term[1],
          chinese: parts.chinese,
          english: parts.english,
          abbr: parts.abbr
        };
        byTermId.set(termId, entry);
        const termKeys = [];
        if (parts.abbr) termKeys.push(parts.abbr);
        if (parts.chinese && parts.chinese !== parts.abbr) termKeys.push(parts.chinese);
        if (!termKeys.length && parts.english) termKeys.push(parts.english);
        termKeys.forEach(function (key) {
          if (!key || key.length < 2) return;
          if (!byKey.has(key)) byKey.set(key, entry);
          keys.add(key);
        });
      });
    });
    return {
      chapterId: chapter.id,
      byKey: byKey,
      byTermId: byTermId,
      keys: Array.from(keys).sort(function (a, b) {
        return b.length - a.length || a.localeCompare(b);
      })
    };
  }

  function statisticsTermRegExp(keys) {
    if (!keys.length) return null;
    const source = keys.map(function (key) {
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const prefix = /^[A-Za-z0-9]/.test(key) ? "(?<![A-Za-z0-9])" : "";
      const suffix = /[A-Za-z0-9]$/.test(key) ? "(?![A-Za-z0-9])" : "";
      return prefix + escaped + suffix;
    }).join("|");
    return new RegExp(source, "g");
  }

  function decorateStatisticsTerms(root, chapter) {
    if (!root || !chapter) return;
    const glossary = buildStatisticsTermGlossary(chapter);
    statisticsTermGlossary = glossary;
    root.querySelectorAll(".term-card").forEach(function (card) {
      const entry = glossary.byTermId.get(card.id);
      const dt = card.querySelector("dt");
      if (!entry || !dt) return;
      dt.classList.add("term-card-name");
      dt.setAttribute("data-term-id", card.id);
      dt.tabIndex = 0;
    });
    const pattern = statisticsTermRegExp(glossary.keys);
    if (!pattern) return;
    function decorateTextNodes(sectionRoot, seen) {
      const walker = document.createTreeWalker(sectionRoot, NodeFilter.SHOW_TEXT, {
        acceptNode: function (node) {
          const parent = node.parentElement;
          if (!parent || !node.nodeValue || !node.nodeValue.trim()) {
            return NodeFilter.FILTER_REJECT;
          }
          if (parent.closest(".katex, svg, script, style, textarea, input, .term-card, .term-ref, mark, a, button, .sr-only, .formula, .stat-exam-links, .section-solutions")) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        }
      });
      const nodes = [];
      while (walker.nextNode()) {
        nodes.push(walker.currentNode);
      }
      nodes.forEach(function (node) {
        const text = node.nodeValue;
        pattern.lastIndex = 0;
        let match;
        let last = 0;
        let changed = false;
        const fragment = document.createDocumentFragment();
        while ((match = pattern.exec(text))) {
          const key = match[0];
          const entry = glossary.byKey.get(key);
          if (!entry || seen.has(key)) continue;
          seen.add(key);
          if (match.index > last) {
            fragment.appendChild(document.createTextNode(text.slice(last, match.index)));
          }
          const span = document.createElement("span");
          span.className = "term-ref";
          span.setAttribute("data-term-key", key);
          span.setAttribute("data-term-id", entry.termId);
          span.tabIndex = 0;
          span.textContent = key;
          fragment.appendChild(span);
          last = match.index + key.length;
          changed = true;
        }
        if (!changed) return;
        if (last < text.length) {
          fragment.appendChild(document.createTextNode(text.slice(last)));
        }
        node.parentNode.replaceChild(fragment, node);
      });
    }
    root.querySelectorAll(".section-block").forEach(function (sectionRoot) {
      decorateTextNodes(sectionRoot, new Set());
    });
  }

  const STAT_FORMULA_COMMON_VARIABLES = {
    Z: { english: "Z statistic", meaning: "標準化檢定統計量（Z 值）；表示樣本結果距離虛無假設多少個標準誤。" },
    z: { english: "z value", meaning: "標準化值" },
    t: { english: "t statistic", meaning: "t 檢定統計量" },
    F: { english: "F statistic", meaning: "F 檢定統計量" },
    p: { meaning: "p 值；在虛無假設下看到至少這麼極端結果的機率" },
    O: { meaning: "觀察次數（observed frequency）" },
    E: { meaning: "期望次數（expected frequency）" },
    N: { meaning: "母體大小或總樣本數" },
    H_0: { meaning: "虛無假設（H0）" },
    "\\alpha": { meaning: "顯著水準（α）" }
  };

  const STAT_FORMULA_SECTION_VARIABLES = {
    "statistics-08::1": {
      "z_{obs}": { english: "observed z", meaning: "觀察到的 z 值；由樣本計算出的檢定統計量" },
      "p\\text{-value}": { english: "p-value", meaning: "p 值；在虛無假設下看到至少這麼極端結果的機率。" },
      "P": { english: "probability", meaning: "機率（probability）。" }
    },
    "statistics-09::1": {
      "E(Y\\mid X)": { meaning: "在 X 條件下的期望值。" }
    }
  };

  const statisticsFormulaSymbolTextCache = new Map();

  function splitFormulaSymbolList(symbol) {
    const source = String(symbol == null ? "" : symbol);
    const parts = [];
    let start = 0;
    let depth = 0;
    for (let index = 0; index < source.length; index += 1) {
      const character = source[index];
      if (character === "\\") {
        index += 1;
        continue;
      }
      if (character === "{" || character === "(" || character === "[") {
        depth += 1;
      } else if (character === "}" || character === ")" || character === "]") {
        depth = Math.max(0, depth - 1);
      } else if (character === "," && depth === 0) {
        parts.push(source.slice(start, index));
        start = index + 1;
      }
    }
    parts.push(source.slice(start));
    return parts.map(function (part) {
      return part.trim();
    }).filter(Boolean);
  }

  function normalizeStatisticsFormulaSymbol(text) {
    return String(text == null ? "" : text).replace(/[\s\u200b\u2061\u2062]/g, "");
  }

  function statisticsFormulaSymbolText(tex) {
    const key = String(tex == null ? "" : tex);
    if (statisticsFormulaSymbolTextCache.has(key)) {
      return statisticsFormulaSymbolTextCache.get(key);
    }
    const holder = document.createElement("div");
    holder.innerHTML = renderKatex(key, false);
    const html = holder.querySelector(".katex-html");
    const text = normalizeStatisticsFormulaSymbol(html ? html.textContent : key);
    statisticsFormulaSymbolTextCache.set(key, text);
    return text;
  }

  function statisticsFormulaVariableEntries(chapter, sectionIndex) {
    const entries = new Map();
    function add(symbol, item) {
      splitFormulaSymbolList(symbol).forEach(function (part) {
        const text = statisticsFormulaSymbolText(part);
        if (!text) return;
        entries.set(text, {
          symbol: part,
          meaning: item.meaning || "",
          english: item.english || "",
          context: item.context || "",
          isFormula: true
        });
      });
    }
    const concept = statisticsConceptsForChapter(chapter.id).find(function (item) {
      return Number(item.sectionIndex) === Number(sectionIndex);
    });
    ((concept && concept.formulaIds) || []).forEach(function (formulaId) {
      const formula = statisticsFormulaById(formulaId);
      if (!formula) return;
      (formula.variables || []).forEach(function (variable) {
        add(variable.symbol, { meaning: variable.meaning, context: formula.name });
      });
    });
    const overrides = STAT_FORMULA_SECTION_VARIABLES[chapter.id + "::" + sectionIndex] || {};
    Object.keys(overrides).forEach(function (symbol) {
      add(symbol, overrides[symbol]);
    });
    Object.keys(STAT_FORMULA_COMMON_VARIABLES).forEach(function (symbol) {
      const text = statisticsFormulaSymbolText(symbol);
      if (!text || entries.has(text)) return;
      let covered = false;
      entries.forEach(function (entry, existingText) {
        if (existingText.length > text.length && existingText.indexOf(text) !== -1) {
          covered = true;
        }
      });
      if (covered) return;
      const item = STAT_FORMULA_COMMON_VARIABLES[symbol];
      entries.set(text, {
        symbol: symbol,
        meaning: item.meaning,
        english: item.english || "",
        context: "統計公式",
        isFormula: true
      });
    });
    return entries;
  }

  let statisticsGlobalSymbolIndex = null;

  function statisticsGlobalFormulaSymbolEntries() {
    if (statisticsGlobalSymbolIndex) return statisticsGlobalSymbolIndex;
    const entries = new Map();
    function add(symbol, item) {
      splitFormulaSymbolList(symbol).forEach(function (part) {
        const text = statisticsFormulaSymbolText(part);
        if (!text || entries.has(text)) return;
        entries.set(text, {
          key: "statistics-global::" + text,
          symbol: part,
          meaning: item.meaning || "",
          english: item.english || "",
          context: item.context || "",
          isFormula: true
        });
      });
    }
    (Array.isArray(window.STATISTICS_FORMULAS) ? window.STATISTICS_FORMULAS : []).forEach(function (formula) {
      (formula.variables || []).forEach(function (variable) {
        add(variable.symbol, { meaning: variable.meaning, context: formula.name });
      });
    });
    const supplements = {
      "P_0": { meaning: "基期價格" },
      "Q_0": { meaning: "基期數量" },
      "Q_t": { meaning: "第 t 期數量" },
      "L_t": { meaning: "Laspeyres 物價指數" },
      "F_t": { meaning: "Fisher 物價指數" },
      "R_t": { meaning: "對數報酬率" },
      "Real_t": { meaning: "實質值" },
      "Nominal_t": { meaning: "名目值" },
      "Deflator_t": { meaning: "物價指數" },
      "g_t": { meaning: "第 t 期成長率" },
      "X_T": { meaning: "期末水準值" },
      "X_0": { meaning: "期初水準值" },
      "\\beta_0": { meaning: "迴歸截距" },
      "\\beta_1": { meaning: "迴歸斜率" },
      "\\beta_2": { meaning: "第二個迴歸係數" },
      "\\beta_3": { meaning: "第三個迴歸係數" },
      "D_i": { meaning: "虛擬變數" },
      "e_i": { meaning: "殘差" },
      "CF_t": { meaning: "第 t 期現金流量" },
      "s_t": { meaning: "第 t 期即期利率" },
      "Power": { meaning: "檢定力（power）" },
      "S": { meaning: "偏態統計量（skewness）" },
      "K": { meaning: "峰態統計量（kurtosis）" }
    };
    Object.keys(supplements).forEach(function (symbol) {
      add(symbol, supplements[symbol]);
    });
    statisticsGlobalSymbolIndex = entries;
    return entries;
  }

  function statisticsChapterSymbolEntries(chapter) {
    const entries = new Map();
    function add(symbol, item) {
      splitFormulaSymbolList(symbol).forEach(function (part) {
        const text = statisticsFormulaSymbolText(part);
        if (!text || entries.has(text)) return;
        entries.set(text, {
          key: chapter.id + "::chapter::" + text,
          symbol: part,
          meaning: item.meaning || "",
          english: item.english || "",
          context: item.context || "",
          isFormula: true
        });
      });
    }
    statisticsConceptsForChapter(chapter.id).forEach(function (concept) {
      (concept.formulaIds || []).forEach(function (formulaId) {
        const formula = statisticsFormulaById(formulaId);
        if (!formula) return;
        (formula.variables || []).forEach(function (variable) {
          add(variable.symbol, { meaning: variable.meaning, context: formula.name });
        });
      });
    });
    statisticsGlobalFormulaSymbolEntries().forEach(function (entry, text) {
      if (/^[A-Za-z]$/.test(text)) return;
      if (!entries.has(text)) {
        entries.set(text, Object.assign({}, entry, { annotationRequired: true }));
      }
    });
    if (statisticsTermGlossary) {
      statisticsTermGlossary.byKey.forEach(function (term, key) {
        if (!/[A-Za-z]/.test(key)) return;
        const text = normalizeStatisticsFormulaSymbol(key);
        if (!text || entries.has(text)) return;
        entries.set(text, {
          key: chapter.id + "::term::" + text,
          symbol: key,
          meaning: term.definition || term.chinese || term.name || "",
          english: term.english || "",
          context: "名詞定義",
          isFormula: true
        });
      });
    }
    Object.keys(STAT_FORMULA_COMMON_VARIABLES).forEach(function (symbol) {
      const text = statisticsFormulaSymbolText(symbol);
      if (!text || entries.has(text)) return;
      let covered = false;
      entries.forEach(function (entry, existingText) {
        if (existingText.length > text.length && existingText.indexOf(text) !== -1) {
          covered = true;
        }
      });
      if (!covered) add(symbol, STAT_FORMULA_COMMON_VARIABLES[symbol]);
    });
    return entries;
  }

  function statisticsAnnotationHasSymbol(tex, symbol) {
    if (!tex || !symbol) return false;
    const escaped = symbol.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return new RegExp("(?<![A-Za-z])" + escaped + "(?![A-Za-z])").test(tex);
  }

  function upgradeStatisticsInlineFractions(root) {
    root.querySelectorAll(".chapter-content .katex").forEach(function (katex) {
      if (katex.closest(".formula")) return;
      if (!katex.querySelector(".mfrac")) return;
      const annotation = katex.querySelector("annotation");
      const tex = annotation ? annotation.textContent || "" : "";
      if (!tex || !/\\frac|\\tfrac/.test(tex)) return;
      const holder = katex.closest(".inline-math, .written-answer-math");
      const html = renderKatex(formulaTableTex(tex), false);
      if (holder) {
        holder.innerHTML = html;
        holder.classList.add("is-display-fraction");
      } else {
        const wrapper = document.createElement("span");
        wrapper.className = "inline-math is-display-fraction";
        wrapper.innerHTML = html;
        katex.replaceWith(wrapper);
      }
    });
  }

  function decorateStatisticsFormulaVariables(root, chapter) {
    const glossary = { byKey: new Map() };
    const groupGlossary = { byKey: new Map() };
    statisticsFormulaVariableGlossary = glossary;
    statisticsFormulaGroupGlossary = groupGlossary;
    const chapterEntries = statisticsChapterSymbolEntries(chapter);
    let formulaIndex = 0;
    root.querySelectorAll(".formula[data-formula-section]").forEach(function (formulaElement) {
      formulaIndex += 1;
      const sectionIndex = Number(formulaElement.getAttribute("data-formula-section"));
      if (!sectionIndex) return;
      const entries = statisticsFormulaVariableEntries(chapter, sectionIndex);
      if (!entries.size) return;
      entries.forEach(function (entry, text) {
        entry.key = chapter.id + "::" + sectionIndex + "::" + text;
        glossary.byKey.set(entry.key, entry);
      });
      const annotation = formulaElement.querySelector("annotation");
      const annotationTex = annotation ? annotation.textContent || "" : "";
      const matched = new Map();
      function addMatched(entry) {
        if (entry && !matched.has(entry.key)) {
          matched.set(entry.key, entry);
        }
      }
      const pValueEntry = entries.get("p-value");
      if (pValueEntry) {
        formulaElement.querySelectorAll(".katex-html .mord").forEach(function (parent) {
          const children = Array.from(parent.children);
          const p = children.find(function (child) {
            return normalizeStatisticsFormulaSymbol(child.textContent) === "p" && /mathnormal/.test(child.className);
          });
          const suffix = children.find(function (child) {
            return normalizeStatisticsFormulaSymbol(child.textContent) === "-value";
          });
          if (!p || !suffix) return;
          addMatched(pValueEntry);
          [p, suffix].forEach(function (element) {
            element.classList.add("formula-var");
            element.setAttribute("data-formula-var", pValueEntry.key);
          });
        });
      }
      formulaElement.querySelectorAll(".katex-html *").forEach(function (element) {
        if (element.closest("[data-formula-var]")) return;
        if (element.closest(".katex-mathml") || element.tagName.toLowerCase() === "svg" || element.closest("svg")) return;
        const text = normalizeStatisticsFormulaSymbol(element.textContent);
        const entry = entries.get(text);
        if (!entry) return;
        element.classList.add("formula-var");
        element.setAttribute("data-formula-var", entry.key);
        addMatched(entry);
      });
      formulaElement.querySelectorAll(".katex-html *").forEach(function (element) {
        if (element.closest("[data-formula-var]")) return;
        if (element.closest(".katex-mathml") || element.tagName.toLowerCase() === "svg" || element.closest("svg")) return;
        const text = normalizeStatisticsFormulaSymbol(element.textContent);
        const entry = chapterEntries.get(text);
        if (!entry) return;
        if (entry.annotationRequired && annotationTex.indexOf(entry.symbol) === -1) return;
        if (/^[A-Za-z]$/.test(entry.symbol) && !statisticsAnnotationHasSymbol(annotationTex, entry.symbol)) return;
        element.classList.add("formula-var");
        element.setAttribute("data-formula-var", entry.key);
        glossary.byKey.set(entry.key, entry);
        addMatched(entry);
      });
      if (annotationTex) {
        chapterEntries.forEach(function (entry) {
          if (/^[A-Za-z][A-Za-z0-9]{1,}$/.test(entry.symbol) && statisticsAnnotationHasSymbol(annotationTex, entry.symbol)) {
            addMatched(entry);
            return;
          }
          if (entry.symbol.length > 1 && annotationTex.indexOf(entry.symbol) !== -1) {
            addMatched(entry);
          }
        });
      }
      if (!matched.size) return;
      const groupKey = chapter.id + "::" + sectionIndex + "::formula-" + formulaIndex;
      const parameters = [];
      const seenSymbols = new Set();
      matched.forEach(function (entry) {
        const symbolText = normalizeStatisticsFormulaSymbol(statisticsFormulaSymbolText(entry.symbol)) || entry.key;
        if (seenSymbols.has(symbolText)) return;
        seenSymbols.add(symbolText);
        parameters.push(entry);
      });
      const filteredParameters = parameters.filter(function (parameter) {
        const text = normalizeStatisticsFormulaSymbol(statisticsFormulaSymbolText(parameter.symbol)) || "";
        if (text.length !== 1 || /^[A-Za-z]$/.test(text)) return true;
        return !parameters.some(function (other) {
          if (other === parameter) return false;
          const otherText = normalizeStatisticsFormulaSymbol(statisticsFormulaSymbolText(other.symbol)) || "";
          return otherText.length > 1 && otherText.indexOf(text) !== -1;
        });
      });
      groupGlossary.byKey.set(groupKey, {
        isFormulaGroup: true,
        parameters: filteredParameters,
        context: (chapter.sections[sectionIndex - 1] && sectionDisplayTitle(chapter.sections[sectionIndex - 1])) || ""
      });
      formulaElement.classList.add("formula-tooltip-target");
      formulaElement.setAttribute("data-formula-tooltip", groupKey);
      formulaElement.tabIndex = 0;
    });
  }

  function statisticsTermEntryFor(trigger) {
    if (!trigger) return null;
    const groupKey = trigger.getAttribute("data-formula-tooltip");
    if (groupKey && statisticsFormulaGroupGlossary) {
      return statisticsFormulaGroupGlossary.byKey.get(groupKey) || null;
    }
    const formulaKey = trigger.getAttribute("data-formula-var");
    if (formulaKey && statisticsFormulaVariableGlossary) {
      return statisticsFormulaVariableGlossary.byKey.get(formulaKey) || null;
    }
    if (!statisticsTermGlossary) return null;
    const termId = trigger.getAttribute("data-term-id");
    if (termId) {
      return statisticsTermGlossary.byTermId.get(termId) || null;
    }
    return statisticsTermGlossary.byKey.get(trigger.getAttribute("data-term-key") || "") || null;
  }

  function renderTermTooltipContent(entry) {
    if (entry.isFormulaGroup) {
      return [
        '<div class="term-tooltip-kicker">公式參數</div>',
        '<div class="term-tooltip-title">本公式使用的參數</div>',
        entry.context ? '<div class="term-tooltip-zh">' + escapeHtml(entry.context) + "</div>" : "",
        '<dl class="term-tooltip-vars">' + entry.parameters.map(function (parameter) {
          const parameterText = normalizeStatisticsFormulaSymbol(statisticsFormulaSymbolText(parameter.symbol)) || parameter.symbol;
          return '<div data-formula-parameter="' + escapeHtml(parameterText) + '" data-formula-parameter-key="' + escapeHtml(parameter.key || "") + '"><dt>' + renderKatex(formulaTableTex(parameter.symbol), false) + (parameter.english ? ' <span class="term-tooltip-english">' + escapeHtml(parameter.english) + "</span>" : "") + "</dt><dd>" + renderInlineMath(parameter.meaning) + "</dd></div>";
        }).join("") + "</dl>"
      ].join("");
    }
    if (entry.isFormula) {
      return [
        '<div class="term-tooltip-kicker">公式符號</div>',
        '<div class="term-tooltip-title formula-tooltip-symbol">' + renderKatex(formulaTableTex(entry.symbol), false) + (entry.english ? ' <span class="term-tooltip-english">' + escapeHtml(entry.english) + "</span>" : "") + "</div>",
        entry.context ? '<div class="term-tooltip-zh">用於：' + escapeHtml(entry.context) + "</div>" : "",
        entry.meaning ? '<p class="term-tooltip-definition">' + renderInlineMath(entry.meaning) + "</p>" : ""
      ].join("");
    }
    const title = entry.abbr || entry.chinese || entry.name;
    const english = entry.english && entry.english !== title ? entry.english : "";
    const chinese = entry.chinese && entry.chinese !== title ? entry.chinese : "";
    return [
      '<div class="term-tooltip-kicker">' + (entry.abbr ? "縮寫" : "名詞") + "</div>",
      '<div class="term-tooltip-title">' + escapeHtml(title) + (english ? ' <span class="term-tooltip-english">' + escapeHtml(english) + "</span>" : "") + "</div>",
      chinese ? '<div class="term-tooltip-zh">' + escapeHtml(chinese) + "</div>" : "",
      entry.definition ? '<p class="term-tooltip-definition">' + renderInlineMath(entry.definition) + "</p>" : ""
    ].join("");
  }

  function ensureTermTooltip() {
    if (termTooltip) return termTooltip;
    termTooltip = document.createElement("div");
    termTooltip.className = "term-tooltip";
    termTooltip.id = "term-tooltip";
    termTooltip.setAttribute("role", "tooltip");
    termTooltip.hidden = true;
    document.body.appendChild(termTooltip);
    return termTooltip;
  }

  function positionTermTooltip(trigger) {
    const tooltip = ensureTermTooltip();
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(360, window.innerWidth - 24);
    let left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - width - 12));
    let top = rect.bottom + 8;
    const height = tooltip.offsetHeight || 120;
    if (top + height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - height - 8);
    }
    tooltip.style.left = Math.round(left) + "px";
    tooltip.style.top = Math.round(top) + "px";
    tooltip.style.width = Math.round(width) + "px";
  }

  function openTermTooltip(trigger) {
    const entry = statisticsTermEntryFor(trigger);
    if (!entry) return;
    window.clearTimeout(termTooltipTimer);
    termTooltipTimer = 0;
    const tooltip = ensureTermTooltip();
    tooltip.innerHTML = renderTermTooltipContent(entry);
    tooltip.hidden = false;
    tooltip.classList.add("is-visible");
    termTooltipTrigger = trigger;
    positionTermTooltip(trigger);
  }

  function closeTermTooltip() {
    window.clearTimeout(termTooltipTimer);
    termTooltipTimer = 0;
    termTooltipTrigger = null;
    if (!termTooltip) return;
    termTooltip.classList.remove("is-visible");
    termTooltip.hidden = true;
    termTooltip.innerHTML = "";
  }

  function scheduleTermTooltip(trigger) {
    if (!trigger || trigger === termTooltipTrigger) return;
    closeTermTooltip();
    termTooltipTrigger = trigger;
    const entry = statisticsTermEntryFor(trigger);
    if (!entry) return;
    termTooltipTimer = window.setTimeout(function () {
      termTooltipTimer = 0;
      if (termTooltipTrigger === trigger && trigger.isConnected) {
        openTermTooltip(trigger);
      }
    }, 100);
  }

  function termTooltipTriggerFrom(event) {
    const target = event.target && event.target.closest ? event.target : null;
    if (!target) return null;
    const formula = target.closest("[data-formula-tooltip]");
    if (formula) return formula;
    return target.closest(".term-ref[data-term-key], .term-card dt[data-term-id]");
  }

  document.addEventListener("pointerover", function (event) {
    if (event.pointerType && event.pointerType !== "mouse" && event.pointerType !== "pen") return;
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    scheduleTermTooltip(trigger);
  });

  document.addEventListener("pointerout", function (event) {
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    const next = event.relatedTarget;
    if (next && trigger.contains(next)) return;
    if (trigger === termTooltipTrigger) {
      closeTermTooltip();
    }
  });

  /* pointer 事件在部分環境或 CDP 滑鼠移動時不一定會產生；
     mouseover／mouseout 作為滑鼠的相容路徑，兩者共用同一個 tooltip。 */
  document.addEventListener("mouseover", function (event) {
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    scheduleTermTooltip(trigger);
  });

  document.addEventListener("mouseout", function (event) {
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    const next = event.relatedTarget;
    if (next && trigger.contains(next)) return;
    if (trigger === termTooltipTrigger) {
      closeTermTooltip();
    }
  });

  document.addEventListener("focusin", function (event) {
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    scheduleTermTooltip(trigger);
  });

  document.addEventListener("focusout", function (event) {
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    const next = event.relatedTarget;
    if (next && trigger.contains(next)) return;
    if (trigger === termTooltipTrigger) {
      closeTermTooltip();
    }
  });

  document.addEventListener("click", function (event) {
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) {
      if (termTooltip && !termTooltip.hidden && !event.target.closest("#term-tooltip")) {
        closeTermTooltip();
      }
      return;
    }
    if (termTooltip && !termTooltip.hidden && termTooltipTrigger === trigger) {
      closeTermTooltip();
    } else {
      openTermTooltip(trigger);
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && termTooltip && !termTooltip.hidden) {
      closeTermTooltip();
      return;
    }
    if (event.key !== "Enter" && event.key !== " ") return;
    const trigger = termTooltipTriggerFrom(event);
    if (!trigger) return;
    event.preventDefault();
    openTermTooltip(trigger);
  });

  window.addEventListener("scroll", function () {
    if (termTooltip && !termTooltip.hidden) {
      closeTermTooltip();
    }
  }, true);

  window.addEventListener("resize", function () {
    if (termTooltip && !termTooltip.hidden) {
      closeTermTooltip();
    }
  });

  function diagramSortParts(key) {
    const suffix = key.slice(key.indexOf("#") + 1);
    return suffix.split("-").map(function (part) {
      return parseInt(part, 10);
    });
  }

  function getDiagrams(chapterId, sectionIndex) {
    const baseKey = chapterId + "#" + sectionIndex;
    return Object.keys(diagrams).filter(function (key) {
      return key === baseKey || key.indexOf(baseKey + "-") === 0;
    }).sort(function (a, b) {
      const aParts = diagramSortParts(a);
      const bParts = diagramSortParts(b);
      const length = Math.max(aParts.length, bParts.length);
      for (let index = 0; index < length; index += 1) {
        const aValue = index < aParts.length ? aParts[index] : -1;
        const bValue = index < bParts.length ? bParts[index] : -1;
        if (aValue !== bValue) {
          return aValue - bValue;
        }
      }
      return 0;
    }).map(function (key) {
      return Object.assign({ key: key }, diagrams[key]);
    });
  }

  function diagramAnchorId(key) {
    return "diagram-" + String(key || "").replace(/[^a-zA-Z0-9_-]/g, "-");
  }

  function getDiagram(chapterId, sectionIndex) {
    return diagrams[chapterId + "#" + sectionIndex] || null;
  }

  function modelSectionFormula(chapter, section) {
    const entry = formulaTexFor(chapter, section);
    if (!entry) return "";
    return typeof entry === "string" ? entry : (entry.tex || "");
  }

  function macroModelGroups() {
    const subject = getSubject("macro");
    if (!subject) {
      return [];
    }

    return subject.chapters.map(function (chapter) {
      const entries = [];
      chapter.sections.forEach(function (section, index) {
        getDiagrams(chapter.id, index).forEach(function (diagram, diagramIndex) {
          entries.push({
            anchor: "model-" + chapter.id + "-" + index + (diagramIndex ? "-" + (diagramIndex + 1) : ""),
            section: section,
            sectionIndex: index,
            diagram: diagram
          });
        });
      });

      return {
        chapter: chapter,
        entries: entries
      };
    });
  }

  function countMacroModels(groups) {
    return groups.reduce(function (count, group) {
      return count + group.entries.length;
    }, 0);
  }

  function nobelModelGroups() {
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    const groups = Array.isArray(nobelData.groups) ? nobelData.groups : [];

    return groups.map(function (group) {
      const groupRows = rows.filter(function (row) {
        return row.group === group.id;
      }).sort(function (a, b) {
        return a.year - b.year;
      });

      return {
        id: group.id,
        title: group.title,
        description: group.description,
        rows: groupRows,
        years: groupRows.map(function (row) { return row.year; }),
        diagram: nobelDiagrams[group.id] || null
      };
    }).filter(function (group) {
      return group.rows.length > 0;
    });
  }

  function nobelGroupsWithDiagrams() {
    return nobelModelGroups().filter(function (group) {
      return Boolean(group.diagram);
    });
  }

  function countNobelModels(groups) {
    return groups.filter(function (group) {
      return Boolean(group.diagram);
    }).length;
  }

  function nobelYearSpan(group) {
    if (!group.years.length) {
      return "";
    }
    if (group.years.length === 1) {
      return String(group.years[0]);
    }
    return group.years[0] + "–" + group.years[group.years.length - 1];
  }

  function renderNobelFormula(value) {
    return String(value || "").split(/(\$[^$]*\$)/g).map(function (segment) {
      if (/^\$[^$]*\$$/.test(segment)) {
        return renderKatex(segment.slice(1, -1), false);
      }
      return escapeHtml(segment);
    }).join("");
  }

  function renderNobelRichText(value) {
    return String(value || "").split(/(\$[^$]*\$)/g).map(function (segment) {
      if (/^\$[^$]*\$$/.test(segment)) {
        return '<span class="nobel-inline-math">' + renderKatex(segment.slice(1, -1), false) + "</span>";
      }
      return escapeHtml(segment);
    }).join("");
  }

  /* 17 組模型各只內嵌一份 SVG；複製前先為內部 ID 加上模型後綴，
     避免跨模組出現重複 ID，並同步更新 aria-labelledby 與 marker 參照。 */
  function scopeNobelSvg(svg, suffix) {
    const scoped = String(svg || "").replace(/\bid="([^"]+)"/g, function (_, id) {
      return 'id="' + id + "--" + suffix + '"';
    });
    return scoped
      .replace(/aria-labelledby="([^"]+)"/g, function (_, ids) {
        return 'aria-labelledby="' + ids.split(/\s+/).filter(Boolean).map(function (id) {
          return id + "--" + suffix;
        }).join(" ") + '"';
      })
      .replace(/url\(#([^)]+)\)/g, function (_, id) {
        return "url(#" + id + "--" + suffix + ")";
      })
      .replace(/\bhref="#([^"]+)"/g, function (_, id) {
        return 'href="#' + id + "--" + suffix + '"';
      });
  }

  function renderNobelYearChips(group, currentYear) {
    const bodyId = "nobel-year-body-" + group.id;
    return [
      '<div class="nobel-year-chips" aria-label="同組屆別，切換此模組的屆別資料">',
      group.rows.map(function (row) {
        const isCurrent = row.year === currentYear;
        return [
          '<button type="button" class="nobel-year-chip' + (isCurrent ? " is-current" : "") + '"',
          ' data-nobel-year-chip="' + row.year + '"',
          ' aria-controls="' + bodyId + '"',
          ' aria-pressed="' + (isCurrent ? "true" : "false") + '"',
          isCurrent ? ' aria-current="true"' : "",
          ">" + row.year + "</button>"
        ].join("");
      }).join(""),
      "</div>"
    ].join("");
  }

  function renderNobelModelDetails(diagram) {
    const tables = [
      renderDiagramTable("變數說明", diagram.variables),
      renderDiagramTable("參數說明", diagram.parameters)
    ].join("");
    if (!tables.trim()) {
      return "";
    }
    return [
      '<details class="nobel-model-details" open>',
      "  <summary>變數與參數</summary>",
      '  <div class="diagram-tables">' + tables + "</div>",
      diagram.note ? '  <p class="diagram-note">' + renderInlineMath(diagram.note) + "</p>" : "",
      "</details>"
    ].join("");
  }

  function renderNobelYearDataBody(row, index, group, groupIndex) {
    return [
      '<div class="nobel-year-heading">',
      '  <a class="nobel-year-link" href="#/nobel?year=' + encodeURIComponent(row.year) + '" aria-label="' + escapeHtml(row.year + " 年，前往 " + (group ? group.title : "對應模型圖")) + '">' + row.year + "</a>",
      '  <span class="nobel-year-sequence">第 ' + (index + 1) + " 屆</span>",
      "</div>",
      group ? '  <p class="nobel-year-group-label">模型 ' + padNumber(groupIndex + 1) + " · " + escapeHtml(group.title) + "</p>" : "",
      '  <dl class="nobel-entry-fields">',
      '    <div><dt>得主</dt><dd class="nobel-laureates">' + escapeHtml(row.laureates) + "</dd></div>",
      '    <div><dt>主要理論／研究領域</dt><dd>' + escapeHtml(row.field) + "</dd></div>",
      '    <div><dt>代表模型／關鍵公式</dt><dd class="nobel-formula">' + renderNobelFormula(row.formula) + "</dd></div>",
      '    <div><dt>核心假說與結論</dt><dd>' + renderNobelRichText(row.conclusion) + "</dd></div>",
      "  </dl>"
    ].join("");
  }

  function nobelRowForYear(year) {
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    return rows.filter(function (row) {
      return row.year === Number(year);
    })[0] || null;
  }

  function renderNobelModule(group, groupIndex, groupCount) {
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    const currentRow = group.rows[0] || null;
    const currentYear = currentRow ? currentRow.year : "";
    const rowIndex = currentRow ? rows.indexOf(currentRow) : -1;
    const titleId = "nobel-year-model-" + group.id + (currentYear ? "-" + currentYear : "");
    const bodyId = "nobel-year-body-" + group.id;
    const diagram = group.diagram;
    const left = [
      '  <div class="nobel-year-model-main">',
      '    <div class="nobel-year-model-head">',
      '      <p class="eyebrow">諾貝爾模型 ' + padNumber(groupIndex + 1) + "／" + padNumber(groupCount) + " · " + group.rows.length + " 屆</p>",
      '      <h3 id="' + titleId + '">' + escapeHtml(group.title) + "</h3>",
      "    </div>",
      '    <p class="nobel-group-description">' + escapeHtml(group.description || "") + "</p>",
      renderNobelYearChips(group, currentYear),
      '    <div class="nobel-year-data">',
      '      <span class="nobel-group-anchor" id="nobel-group-' + group.id + '" aria-hidden="true"></span>',
      '      <div class="nobel-year-data-body" id="' + bodyId + '" data-nobel-year-body>',
      currentRow ? renderNobelYearDataBody(currentRow, rowIndex, group, groupIndex) : "",
      "      </div>",
      "    </div>",
      diagram ? '    <div class="diagram-canvas nobel-year-canvas">' + scopeNobelSvg(diagram.svg, group.id) + "</div>" : "",
      diagram ? '    <p class="diagram-scroll-hint">圖表較寬，可左右滑動查看。</p>' : "",
      "  </div>"
    ].join("");
    const side = diagram
      ? [
        '  <figcaption>' + escapeHtml(diagram.caption) + "</figcaption>",
        '  <div class="nobel-year-model-side">',
        renderNobelModelDetails(diagram),
        "  </div>"
      ].join("")
      : "";
    return [
      '<article class="nobel-module" id="nobel-module-' + group.id + '" data-nobel-group="' + group.id + '" data-nobel-view-year="' + currentYear + '">',
      '  <figure class="nobel-year-figure nobel-module-figure model-diagram" aria-labelledby="' + titleId + '">',
      left,
      side,
      "  </figure>",
      "</article>"
    ].join("");
  }

  function renderNobelYearJump(groups) {
    const period = nobelData.meta && nobelData.meta.period ? nobelData.meta.period : "1969–2026";
    const rows = (Array.isArray(nobelData.rows) ? nobelData.rows : []).slice().sort(function (a, b) {
      return a.year - b.year;
    });
    const groupTitles = new Map(groups.map(function (group) {
      return [group.id, group.title];
    }));

    return [
      '<div class="nobel-year-jump">',
      '  <label class="nobel-year-jump-label" for="nobel-year-select">',
      '    <span class="eyebrow">依年份快速跳轉</span>',
      "    <strong>選擇年份，跳到所屬模型</strong>",
      "  </label>",
      '  <div class="nobel-year-jump-field">',
      '    <select id="nobel-year-select" data-nobel-year-select aria-describedby="nobel-year-select-hint">',
      '      <option value="">選擇年份（' + escapeHtml(period) + "）</option>",
      rows.map(function (row) {
        const modelTitle = groupTitles.get(row.group) || "";
        return '<option value="' + row.year + '">' + escapeHtml(row.year + " · " + modelTitle + "｜" + row.laureates) + "</option>";
      }).join(""),
      "    </select>",
      '    <p class="nobel-year-jump-hint" id="nobel-year-select-hint">選項依年份排序，顯示所屬模型與得主；選取後切換該模型並捲動。</p>',
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderNobelModules() {
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    const groups = nobelModelGroups();
    const period = nobelData.meta && nobelData.meta.period ? nobelData.meta.period : "1969–2026";

    return [
      '<div class="nobel-year-list" id="nobel-table" role="region" aria-label="17 組諾貝爾經濟學獎模型；每組預設第一屆，左右 1:1 呈現屆別資料與模型圖">',
      '  <p class="nobel-year-list-caption">' + escapeHtml(period) + " 年 " + rows.length + " 屆諾貝爾經濟學獎依 " + groups.length + " 組代表模型整理；每組預設顯示第一屆，上方年份選單可跳到包含該年份的模型。</p>",
      groups.map(function (group, groupIndex) {
        return renderNobelModule(group, groupIndex, groups.length);
      }).join(""),
      "</div>"
    ].join("");
  }

  function setNobelModuleYear(module, year, options) {
    const opts = options || {};
    if (!module) {
      return false;
    }
    const groups = nobelModelGroups();
    const groupIndex = groups.findIndex(function (group) {
      return group.id === module.dataset.nobelGroup;
    });
    if (groupIndex === -1) {
      return false;
    }
    const group = groups[groupIndex];
    const row = group.rows.filter(function (item) {
      return item.year === Number(year);
    })[0];
    if (!row) {
      return false;
    }
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    const index = rows.indexOf(row);
    const body = module.querySelector("[data-nobel-year-body]");
    if (body) {
      body.innerHTML = renderNobelYearDataBody(row, index, group, groupIndex);
    }
    module.dataset.nobelViewYear = String(year);
    const title = module.querySelector(".nobel-year-model-head h3");
    if (title) {
      title.id = "nobel-year-model-" + group.id + "-" + year;
      const figure = title.closest("figure");
      if (figure) {
        figure.setAttribute("aria-labelledby", title.id);
      }
    }
    module.querySelectorAll("[data-nobel-year-chip]").forEach(function (item) {
      const isCurrent = Number(item.dataset.nobelYearChip) === Number(year);
      item.classList.toggle("is-current", isCurrent);
      item.setAttribute("aria-pressed", isCurrent ? "true" : "false");
      if (isCurrent) {
        item.setAttribute("aria-current", "true");
      } else {
        item.removeAttribute("aria-current");
      }
    });
    if (opts.syncSelect) {
      const select = document.querySelector("[data-nobel-year-select]");
      if (select) {
        select.value = String(year);
      }
    }
    return true;
  }

  function handleNobelClick(event) {
    const chip = event.target.closest("[data-nobel-year-chip]");
    if (!chip) {
      return false;
    }
    event.preventDefault();
    const year = Number(chip.dataset.nobelYearChip);
    const module = chip.closest("[data-nobel-group]");
    if (!module || !year) {
      return true;
    }
    setNobelModuleYear(module, year, { syncSelect: true });
    return true;
  }

  function handleNobelChange(event) {
    const select = event.target.closest("[data-nobel-year-select]");
    if (!select) {
      return false;
    }
    const year = Number(select.value);
    const row = year ? nobelRowForYear(year) : null;
    if (!row) {
      return true;
    }
    const module = document.getElementById("nobel-module-" + row.group);
    if (!module) {
      return true;
    }
    setNobelModuleYear(module, year, { syncSelect: false });
    module.scrollIntoView({ behavior: "smooth", block: "start" });
    return true;
  }

  function renderDiagramTable(title, rows) {
    if (!Array.isArray(rows) || !rows.length) {
      return "";
    }
    return [
      '<div class="diagram-table">',
      "  <table>",
      "    <caption>" + escapeHtml(title) + "</caption>",
      "    <thead><tr><th>符號</th><th>名稱</th><th>說明</th></tr></thead>",
      "    <tbody>" + rows.map(function (row) {
        return '<tr><td class="diagram-symbol">' + renderInlineMath(row[0]) + "</td><td>" + renderInlineMath(row[1]) + "</td><td>" + renderInlineMath(row[2]) + "</td></tr>";
      }).join("") + "</tbody>",
      "  </table>",
      "</div>"
    ].join("");
  }

  function renderDiagram(diagram, options) {
    const opts = options || {};
    const split = Boolean(opts.split);
    const mmd = diagram.mermaid && opts.mermaid !== false ? diagram.mermaid : null;
    const variablesTable = renderDiagramTable("變數說明", diagram.variables);
    const parametersTable = renderDiagramTable("參數說明", diagram.parameters);
    const compareBar = mmd ? [
      '    <div class="diagram-compare-bar">',
      '      <div class="diagram-view-toggle" role="group" aria-label="圖表格式">',
      '        <button type="button" data-mermaid-view="svg" aria-pressed="true" aria-label="顯示 SVG 圖表" title="顯示原本的 SVG">SVG</button>',
      '        <button type="button" data-mermaid-view="mmd" aria-pressed="false" aria-label="顯示 MMD 圖表" title="用 Pele 渲染 MMD">MMD</button>',
      "      </div>",
      '      <span class="diagram-compare-hint">目前顯示 SVG</span>',
      '      <div class="diagram-tools">',
      '        <button type="button" class="diagram-tool-btn" data-mermaid-copy="' + escapeHtml(mmd.key) + '">複製 .mmd</button>',
      '        <button type="button" class="diagram-tool-btn" data-mermaid-download="' + escapeHtml(mmd.key) + '">下載 .mmd</button>',
      "      </div>",
      "    </div>"
    ].join("") : "";
    const svgPanelClass = diagram.svgIsMermaid
      ? "diagram-canvas diagram-canvas-mermaid diagram-canvas-static"
      : "diagram-canvas diagram-canvas-legacy";
    const codePanelId = mmd
      ? "mmd-code-" + (mmd.slug || String(mmd.key).replace(/[^a-z0-9]+/gi, "-"))
      : "";
    const codeToggle = mmd ? [
      '<button type="button" class="diagram-code-toggle" data-mermaid-code-toggle="' + escapeHtml(mmd.key) + '" aria-expanded="false" aria-controls="' + escapeHtml(codePanelId) + '">',
      '<span aria-hidden="true">&lt;/&gt;</span> 顯示 MMD 碼',
      "</button>"
    ].join("") : "";
    const codePanel = mmd ? [
      '      <aside class="diagram-code-panel" id="' + escapeHtml(codePanelId) + '" data-mermaid-code-panel hidden>',
      '        <div class="diagram-code-head">',
      "          <span>MMD 原始碼</span>",
      "          <code>" + escapeHtml(mmd.file || "") + "</code>",
      "        </div>",
      "        <pre><code>" + escapeHtml(mmd.source || "") + "</code></pre>",
      "      </aside>"
    ].join("") : "";
    const relatedBlock = Array.isArray(diagram.related) && diagram.related.length ? [
      '  <div class="diagram-related">',
      '    <span class="diagram-related-label">相關圖表</span>',
      diagram.related.map(function (item) {
        return '<a href="' + escapeHtml(item.href) + '">' + escapeHtml(item.label) + "</a>";
      }).join(""),
      "  </div>"
    ].join("") : "";
    const visual = mmd ? [
      '  <div class="diagram-visual diagram-compare" data-mermaid-key="' + escapeHtml(mmd.key) + '">',
      compareBar,
      '    <div class="diagram-compare-stage" data-mermaid-stage>',
      '      <div class="diagram-compare-body">',
      '        <div class="' + svgPanelClass + '" data-mermaid-panel="svg">' + diagram.svg + "</div>",
      '        <div class="diagram-canvas diagram-canvas-mermaid" data-mermaid-panel="mmd" hidden aria-live="polite"></div>',
      "      </div>",
      codePanel,
      "    </div>",
      '    <p class="diagram-scroll-hint">圖表較寬，可左右滑動查看。</p>',
      "  </div>"
    ].join("") : [
      '  <div class="diagram-visual">',
      '    <div class="diagram-canvas">' + diagram.svg + "</div>",
      '    <p class="diagram-scroll-hint">圖表較寬，可左右滑動查看。</p>',
      "  </div>"
    ].join("");
    const side = split && variablesTable
      ? '  <div class="diagram-side">' + variablesTable + "</div>"
      : "";
    const belowTables = split ? parametersTable : variablesTable + parametersTable;
    return [
      '<figure class="model-diagram' + (split ? " has-split-layout" : "") + '"' + (diagram.key ? ' id="' + escapeHtml(diagramAnchorId(diagram.key)) + '"' : "") + '>',
      '  <div class="diagram-head' + (mmd ? " has-code-toggle" : "") + '">',
      "    <div>",
      '      <p class="diagram-kicker">' + escapeHtml(diagram.kicker || "模型圖") + "</p>",
      "      <h3>" + escapeHtml(diagram.title) + "</h3>",
      "    </div>",
      codeToggle,
      "  </div>",
      '  <div class="diagram-layout' + (split ? " is-split" : "") + '">',
      visual,
      side,
      "  </div>",
      "  <figcaption>" + renderInlineMath(diagram.caption) + "</figcaption>",
      diagram.formula ? '  <div class="diagram-formula"><span class="diagram-formula-label">模型式</span>' + formulaBlockMarkup('<span class="ratio-math">' + renderKatex(diagram.formula, true) + "</span>", diagram.formula, { exactOnly: true }) + "</div>" : "",
      belowTables ? '  <div class="diagram-tables">' + belowTables + "</div>" : "",
      diagram.note ? '  <p class="diagram-note">' + renderInlineMath(diagram.note) + "</p>" : "",
      relatedBlock,
      "</figure>"
    ].join("");
  }

  function formulaTexFor(chapter, section) {
    const formulas = window.FORMULA_TEX || {};
    return chapter ? formulas[chapter.id + "::" + section.title] || null : null;
  }

  /* 學習重點結束後的考古題練習；法規章節仍由條號區塊呈現。 */
  function renderSectionQuestionBank(chapter, sectionIndex) {
    if (!chapter || chapter.subjectId === "law") {
      return "";
    }
    const section = chapter.sections[Number(sectionIndex) - 1];
    return renderSectionExamLinks(chapter, section, sectionIndex);
  }

  function examSolutionFor(chapter, sectionIndex) {
    if (!chapter) {
      return null;
    }
    return examSolutionSectionMap.get(chapter.id + "::" + sectionIndex) || null;
  }

  function renderSolutionExample(example, index, chapter, section) {
    const question = examQuestionMap.get(example.questionId);
    if (!question) {
      return "";
    }
    const isChoice = Array.isArray(question.options) && question.options.length > 0;
    const session = practiceSessionMap.get(question.sessionId) || {};
    const sessionLabel = session.label || (question.year + " 年第 " + question.session + " 次");
    const kind = question.kind || (isChoice ? "選擇題" : "計算／申論");
    const steps = Array.isArray(example.steps) ? example.steps : [];
    const questionLink = isChoice
      ? "#/past-exams?question=" + encodeURIComponent(question.id)
      : "#/past-exams/written?question=" + encodeURIComponent(question.id);
    const options = isChoice
      ? '<ol class="law-question-options">' + question.options.map(function (text, optionIndex) {
          const letter = "ABCD"[optionIndex];
          return '<li data-law-option="' + letter + '"><span class="law-question-letter">' + letter + '</span><span class="law-option-text">' + renderInlineMath(text) + '</span><span class="law-option-feedback" hidden></span></li>';
        }).join("") + "</ol>"
      : "";
    const answerParts = [];
    if (!isChoice && Array.isArray(question.answer) && question.answer.length) {
      answerParts.push(renderLawAnswerBody({ question: question }));
    }
    if (steps.length) {
      answerParts.push('<div class="worked-example-steps"><h4>解題步驟</h4><ol>' + steps.map(function (step) {
        return "<li>" + renderWrittenAnswer(step) + "</li>";
      }).join("") + "</ol></div>");
    }
    if (example.takeaway) {
      answerParts.push('<div class="worked-example-note"><strong>帶走這一句</strong><p>' + renderWrittenAnswer(example.takeaway) + "</p></div>");
    }
    if (example.trap) {
      answerParts.push('<div class="worked-example-trap"><strong>易錯點</strong><p>' + renderWrittenAnswer(example.trap) + "</p></div>");
    }
    const context = section ? "本節：" + sectionDisplayTitle(section) : "";
    return [
      '<details class="law-question" id="solution-' + escapeHtml(question.id) + '">',
      '  <summary class="law-question-summary">',
      '    <span class="law-question-meta">' + escapeHtml(sessionLabel + " · 第 " + question.number + " 題 · " + kind) + "</span>",
      "  </summary>",
      '  <div class="law-question-body">',
      context ? '    <p class="law-question-refs">' + escapeHtml(context) + "</p>" : "",
      '    <div class="law-question-full-stem">' + (isChoice ? renderInlineMath(question.stem) : renderWrittenStem(question)) + "</div>",
      options,
      '    <p class="law-question-hint">' + (isChoice ? "點開下方「完整參考解答」查看答案與選項解析。" : "點開下方「完整參考解答」查看參考解答與解題步驟。") + "</p>",
      '    <details class="law-answer" data-law-answer-question="' + escapeHtml(question.id) + '" data-law-answer-kind="' + (isChoice ? "choice" : "written") + '"' + (isChoice ? "" : ' data-law-answer-state="loaded"') + ">",
      "      <summary>完整參考解答</summary>",
      answerParts.length ? '      <div class="law-answer-body">' + answerParts.join("") + "</div>" : "",
      "    </details>",
      '    <div class="law-question-footer">',
      '      <a class="text-link" href="' + questionLink + '">在題庫中開啟題目 →</a>',
      reviewButtonHtml(reviewQuestionKey(question)),
      '      <span>' + escapeHtml(question.note || "本站參考解答（非官方）") + "</span>",
      "    </div>",
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderSectionSolutions(chapter, sectionIndex) {
    const solution = examSolutionFor(chapter, sectionIndex);
    if (!solution) {
      return "";
    }
    const strategies = Array.isArray(solution.strategies) ? solution.strategies : [];
    if (!solution.focus && !strategies.length) {
      return "";
    }
    return [
      '<div class="section-solutions">',
      '  <div class="subheading">解題方法</div>',
      solution.focus ? '  <p class="solution-focus">' + renderWrittenAnswer(solution.focus) + "</p>" : "",
      strategies.length
        ? '  <ol class="solution-strategy">' + strategies.map(function (step) {
            return "<li>" + renderWrittenAnswer(step) + "</li>";
          }).join("") + "</ol>"
        : "",
      "</div>"
    ].join("");
  }

  function renderSectionSolutionExamples(chapter, sectionIndex) {
    const solution = examSolutionFor(chapter, sectionIndex);
    if (!solution) {
      return "";
    }
    const examples = (Array.isArray(solution.examples) ? solution.examples : []).filter(function (example) {
      return examQuestionMap.has(example.questionId);
    });
    if (!examples.length) {
      return "";
    }
    const section = chapter.sections[Number(sectionIndex) - 1];
    return [
      '<details class="section-solutions section-solution-examples">',
      '  <summary class="subheading">進階解題範例 <span>' + examples.length + " 題</span></summary>",
      '  <div class="law-question-list">' + examples.map(function (example, index) {
        return renderSolutionExample(example, index, chapter, section);
      }).join("") + "</div>",
      "</details>"
    ].join("");
  }

  function renderTableCell(cell) {
    const text = String(cell == null ? "" : cell);
    if (text.indexOf("難以取得超額報酬") === 0) {
      return '<span class="table-mark is-negative" aria-hidden="true">✕</span>' + renderInlineMath(text);
    }
    if (text.indexOf("仍可能取得超額報酬") === 0) {
      return '<span class="table-mark is-positive" aria-hidden="true">○</span>' + renderInlineMath(text);
    }
    return renderInlineMath(text);
  }

  function renderSectionTable(table) {
    if (!table || !Array.isArray(table.columns) || !Array.isArray(table.rows)) {
      return "";
    }
    if (!table.columns.length || !table.rows.length) {
      return "";
    }
    const title = table.title || "比較表";
    const compact = Array.isArray(table.columns) && table.columns.length <= 2 ? " is-compact" : "";
    const cellLabel = function (cell) {
      return String(cell == null ? "" : cell)
        .replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g, " ")
        .replace(/\u00a0/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    };
    return [
      '<div class="section-table">',
      '  <h3 class="section-table-title">' + escapeHtml(title) + "</h3>",
      '  <div class="ratio-table-wrap comparison-table-wrap">',
      '    <table class="ratio-table comparison-table' + compact + '" aria-label="' + escapeHtml(title) + '">',
      '      <thead><tr>' + table.columns.map(function (column) {
        const label = cellLabel(column);
        return '<th scope="col"><span class="sr-only">' + escapeHtml(label) + '</span><span aria-hidden="true">' + renderInlineMath(column) + "</span></th>";
      }).join("") + "</tr></thead>",
      "      <tbody>" + table.rows.map(function (row) {
        return "<tr>" + row.map(function (cell, cellIndex) {
          if (cellIndex === 0) {
            const label = cellLabel(cell);
            return '<th scope="row"><span class="sr-only">' + escapeHtml(label) + '</span><span aria-hidden="true">' + renderInlineMath(cell) + "</span></th>";
          }
          return '<td data-label="' + escapeHtml(table.columns[cellIndex] || "") + '">' + renderTableCell(cell) + "</td>";
        }).join("") + "</tr>";
      }).join("") + "</tbody>",
      "    </table>",
      "  </div>",
      table.note ? '  <p class="section-table-note">' + renderInlineMath(table.note) + "</p>" : "",
      "</div>"
    ].join("");
  }

  function renderHighlightedInlineMath(text, highlights) {
    const source = String(text == null ? "" : text);
    const phrases = Array.isArray(highlights)
      ? highlights.map(function (phrase) { return String(phrase || ""); }).filter(Boolean)
      : [];
    if (!phrases.length) {
      return renderInlineMath(source);
    }
    let parts = [{ text: source, highlighted: false }];
    phrases.forEach(function (phrase) {
      const next = [];
      parts.forEach(function (part) {
        if (part.highlighted) {
          next.push(part);
          return;
        }
        let rest = part.text;
        let index = rest.indexOf(phrase);
        if (index === -1) {
          next.push(part);
          return;
        }
        while (index !== -1) {
          if (index > 0) {
            next.push({ text: rest.slice(0, index), highlighted: false });
          }
          next.push({ text: phrase, highlighted: true });
          rest = rest.slice(index + phrase.length);
          index = rest.indexOf(phrase);
        }
        if (rest) {
          next.push({ text: rest, highlighted: false });
        }
      });
      parts = next;
    });
    return parts.map(function (part) {
      const html = renderInlineMath(part.text);
      return part.highlighted ? '<mark class="text-highlight">' + html + "</mark>" : html;
    }).join("");
  }

  function renderSectionCrossLinks(section) {
    const links = Array.isArray(section && section.crossLinks) ? section.crossLinks : [];
    if (!links.length) {
      return "";
    }
    return '<div class="section-cross-links">' + [
      '<p class="section-cross-links-title">跨科連結</p>',
      links.map(function (link) {
        const note = link.note ? '<span class="section-cross-link-note">' + renderInlineMath(link.note) + "</span>" : "";
        return '<a class="section-cross-link" href="' + escapeHtml(link.href || "#") + '"><span class="section-cross-link-label">' + escapeHtml(link.label || "延伸閱讀") + '</span>' + note + '<span class="section-cross-link-arrow" aria-hidden="true">→</span></a>';
      }).join("")
    ].join("") + "</div>";
  }

  function renderSectionSubsections(section, sectionIndex, stackFormulas, chapter) {
    const subsections = Array.isArray(section.subsections) ? section.subsections : [];
    if (!subsections.length) {
      return "";
    }
    const formulaClass = stackFormulas ? "formula formula-katex formula-stack" : "formula formula-katex";
    return '<div class="section-subsections">' + subsections.map(function (sub, index) {
      const body = Array.isArray(sub.body) ? sub.body : [];
      const highlights = Array.isArray(sub.highlights) ? sub.highlights : [];
      const boundDiagram = sub.diagramKey ? diagrams[sub.diagramKey] : null;
      const diagram = boundDiagram ? Object.assign({ key: sub.diagramKey }, boundDiagram) : null;
      const subsectionId = sectionIndex ? "section-" + sectionIndex + "-sub-" + (index + 1) : "";
      return [
        '<section class="section-subsection"' + (subsectionId ? ' id="' + subsectionId + '"' : "") + ">",
        '  <h3 class="section-subsection-title">' + escapeHtml(sub.title || "補充 " + (index + 1)) + "</h3>",
        body.length ? '  <div class="section-body">' + body.map(function (text) {
          return "<p>" + renderHighlightedInlineMath(text, highlights) + "</p>";
        }).join("") + "</div>" : "",
        sub.table ? renderSectionTable(sub.table) : "",
        sub.formula ? '  <div class="' + formulaClass + '" role="note" data-formula-section="' + sectionIndex + '">' + formulaBlockMarkup(renderKatex(stackFormulas ? boxedFormulaTex(sub.formula, chapter && chapter.subjectId === "statistics") : sub.formula, true), sub.formula, { sectionKey: formulaChipSectionKey(chapter, section) }) + "</div>" : "",
        diagram ? renderDiagram(diagram) : "",
        "</section>"
      ].join("");
    }).join("") + "</div>";
  }

  function renderSection(section, index, subject, chapter) {
    const sectionId = "section-" + (index + 1);
    const focus = isFocusSection(subject, section);
    const kicker = focus ? "學習重點 " : "";
    const stackFormulas = Boolean(subject && (subject.id === "macro" || subject.id === "investment" || subject.id === "statistics"));
    const formulaClass = stackFormulas ? "formula formula-katex formula-stack" : "formula formula-katex";
    const sectionHighlights = Array.isArray(section.highlights) ? section.highlights : [];
    // 少數章節只需要單一比較表，不再輸出名詞速查、公式總表、解題方法與考古題。
    if (section.layout === "table-only") {
      const paragraphs = Array.isArray(section.body) ? section.body : [];
      return [
        '<section class="section-block" id="' + sectionId + '" data-section-index="' + index + '">',
        '  <div class="section-kicker">' + kicker + padNumber(index + 1) + "</div>",
        "  <h2>" + escapeHtml(sectionDisplayTitle(section)) + "</h2>",
        '  <div class="section-body">' + paragraphs.map(function (paragraph) {
          return "<p>" + renderHighlightedInlineMath(paragraph, sectionHighlights) + "</p>";
        }).join("") + "</div>",
        renderSectionTable(section.table),
        renderSectionDerivationLinks(chapter, section),
        renderSectionQuestionBank(chapter, index + 1),
        "</section>"
      ].join("");
    }
    const subsectionDiagramKeys = new Set(
      (Array.isArray(section.subsections) ? section.subsections : [])
        .map(function (sub) { return sub.diagramKey; })
        .filter(Boolean)
    );
    const sectionDiagrams = chapter
      ? getDiagrams(chapter.id, index).filter(function (diagram) {
          return !subsectionDiagramKeys.has(diagram.key);
        })
      : [];
    const formulaEntry = chapter ? formulaTexFor(chapter, section) : null;
    const formulaTex = typeof formulaEntry === "string" ? formulaEntry : (formulaEntry && formulaEntry.tex ? formulaEntry.tex : "");
    const formulaSource = formulaTex || section.formula || "";
    const ratioFormulas = chapter && subject.id === "investment"
      ? investmentRatioFormulas().filter(function (entry) {
          return entry.chapterId === chapter.id && entry.sectionTitle === section.title;
        })
      : [];
    const linkedRatio = section.ratioFormulaId
      ? investmentRatioFormulas().find(function (entry) {
          return entry.id === section.ratioFormulaId;
        })
      : null;
    let formulaMarkup = "";
    if (stackFormulas) {
      const stackTex = formulaSource || (linkedRatio && linkedRatio.latex) || "";
      if (stackTex) {
        const stackNote = (formulaEntry && formulaEntry.note) || (linkedRatio && linkedRatio.note) || "";
        formulaMarkup = '  <div class="' + formulaClass + '" role="note" data-formula-section="' + (index + 1) + '">' + formulaBlockMarkup(renderKatex(boxedFormulaTex(stackTex, subject.id === "statistics"), true), stackTex, { chapter: chapter, section: section }) + (stackNote ? '<p class="formula-note">' + renderInlineMath(stackNote) + "</p>" : "") + "</div>";
      }
    } else if (formulaTex) {
      formulaMarkup = '  <div class="formula formula-katex" role="note" data-formula-section="' + (index + 1) + '">' + formulaBlockMarkup(renderKatex(formulaTex, true), formulaTex, { chapter: chapter, section: section }) + (formulaEntry && formulaEntry.note ? '<p class="formula-note">' + renderInlineMath(formulaEntry.note) + "</p>" : "") + "</div>";
    } else if (section.formula) {
      formulaMarkup = '  <div class="formula" role="note" data-formula-section="' + (index + 1) + '">' + escapeHtml(section.formula) + "</div>";
    } else if (linkedRatio) {
      formulaMarkup = '  <div class="formula formula-math" role="note">' + ratioFormulaMarkup(linkedRatio) + "</div>";
    }
    return [
      '<section class="section-block" id="' + sectionId + '" data-section-index="' + index + '">',
      '  <div class="section-kicker">' + kicker + padNumber(index + 1) + "</div>",
      "  <h2>" + escapeHtml(sectionDisplayTitle(section)) + "</h2>",
      '  <div class="section-body">' + section.body.map(function (paragraph) {
        return "<p>" + renderHighlightedInlineMath(paragraph, sectionHighlights) + "</p>";
      }).join("") + "</div>",
      renderSectionCrossLinks(section),
      renderSectionTable(section.table),
      renderSectionSubsections(section, index + 1, stackFormulas, chapter),
      sectionDiagrams.map(renderDiagram).join(""),
      subject.id === "statistics"
        ? renderTermDisclosure(section.terms, index + 1)
        : '  <div class="subheading">名詞速查</div>' + renderTerms(section.terms, index + 1),
      formulaMarkup,
      ratioFormulas.length
        ? '  <div class="ratio-inline"><div class="subheading">比率公式總表</div><p class="ratio-inline-note">以下公式與投資學頁面的比率列表共用同一份資料。</p>' + renderRatioFormulaTables(ratioFormulas, { showChapter: false }) + "</div>"
        : "",
      renderSectionDerivationLinks(chapter, section),
      renderSectionSolutions(chapter, index + 1),
      renderSectionQuestionBank(chapter, index + 1),
      '  <div class="exam-box">',
      "    <h3>考試重點</h3>",
      "    <ul>" + section.points.map(function (point) {
        return "<li>" + renderInlineMath(point) + "</li>";
      }).join("") + "</ul>",
      "  </div>",
      section.memory ? '  <div class="memory-card"><span class="memory-label">記憶</span><p>' + renderInlineMath(section.memory) + "</p></div>" : "",
      renderSectionSolutionExamples(chapter, index + 1),
      "</section>"
    ].join("");
  }

  function renderChapterRefs(chapter) {
    const refs = (chapter.sourceIds || []).map(function (sourceId) {
      return sourceMap.get(sourceId);
    }).filter(Boolean);

    if (!refs.length) {
      return "";
    }

    return [
      '<section class="chapter-refs">',
      "  <h2>本章資料來源</h2>",
      '  <ul class="ref-list">' + refs.map(function (ref) {
        return [
          "<li>",
          '<a href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(ref.name) + "</a>",
          "<span>— " + escapeHtml(ref.note) + "</span>",
          "</li>"
        ].join("");
      }).join("") + "</ul>",
      "</section>"
    ].join("");
  }

  function renderChapterNav(chapter) {
    const previous = chapter.prevId ? getChapter(chapter.prevId) : null;
    const next = chapter.nextId ? getChapter(chapter.nextId) : null;

    if (!previous && !next) {
      return "";
    }

    return [
      '<nav class="chapter-nav" aria-label="上一章與下一章">',
      previous
        ? '<a class="prev" href="#/chapter/' + escapeHtml(previous.id) + '"><small>← 上一章</small><strong>' + escapeHtml(previous.title) + "</strong></a>"
        : "<span></span>",
      next
        ? '<a class="next" href="#/chapter/' + escapeHtml(next.id) + '"><small>下一章 →</small><strong>' + escapeHtml(next.title) + "</strong></a>"
        : "<span></span>",
      "</nav>"
    ].join("");
  }

  function renderPageHead(eyebrow, title, description) {
    return [
      '<header class="page-head">',
      '  <p class="eyebrow">' + escapeHtml(eyebrow) + "</p>",
      "  <h1>" + escapeHtml(title) + "</h1>",
      '  <p class="lede">' + escapeHtml(description) + "</p>",
      "</header>"
    ].join("");
  }

  function renderModelAtlasCard(subject) {
    const groups = macroModelGroups();
    const total = countMacroModels(groups);
    const withModels = groups.filter(function (group) {
      return group.entries.length > 0;
    }).length;
    const nobelGroups = nobelGroupsWithDiagrams();
    const nobelTotal = countNobelModels(nobelGroups);
    const nobelYears = Array.isArray(nobelData.rows) ? nobelData.rows.length : 0;

    return [
      '<a class="subject-written-cta" href="#/models/macro">',
      '  <div>',
      '    <p class="eyebrow">模型索引</p>',
      '    <strong>總體經濟模型總覽</strong>',
      "    <span>涵蓋 " + subject.chapters.length + " 章、共 " + total + " 張章節模型圖（" + withModels + " 章含模型）；諾貝爾經濟學獎 17 組模型與 58 屆資料另見諾貝爾模型頁。</span>",
      "  </div>",
      "</a>"
    ].join("");
  }

  function macroEvolutionModelIndex() {
    const index = new Map();
    macroModelGroups().forEach(function (group) {
      group.entries.forEach(function (entry) {
        index.set(entry.anchor, {
          group: group,
          entry: entry
        });
      });
    });
    return index;
  }

  function shortMacroModelTitle(title) {
    return String(title || "").split("：")[0].trim();
  }

  function macroEvolutionNobelRow(year) {
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    return rows.find(function (row) {
      return Number(row.year) === Number(year);
    }) || null;
  }

  function renderMacroEvolution(options) {
    const opts = options || {};
    const headingTag = opts.headingTag === "h1" ? "h1" : "h2";
    const meta = macroEvolution.meta || {};
    const stages = Array.isArray(macroEvolution.stages) ? macroEvolution.stages : [];
    if (!stages.length) {
      return "";
    }

    const modelIndex = macroEvolutionModelIndex();
    const nobelYears = new Set();
    let nodeCount = 0;
    let nodeNumber = 0;

    stages.forEach(function (stage) {
      (Array.isArray(stage.nodes) ? stage.nodes : []).forEach(function (node) {
        nodeCount += 1;
        (Array.isArray(node.nobelYears) ? node.nobelYears : []).forEach(function (year) {
          nobelYears.add(Number(year));
        });
      });
    });

    const stageMarkup = stages.map(function (stage, stageIndex) {
      const nodes = Array.isArray(stage.nodes) ? stage.nodes : [];
      const cards = nodes.map(function (node) {
        nodeNumber += 1;
        const number = padNumber(nodeNumber);
        const modelLinks = (Array.isArray(node.modelAnchors) ? node.modelAnchors : []).map(function (anchor) {
          const match = modelIndex.get(anchor);
          if (!match) {
            return "";
          }
          const chapter = match.group.chapter;
          const entry = match.entry;
          const fullTitle = entry.diagram && entry.diagram.title ? entry.diagram.title : anchor;
          const shortTitle = shortMacroModelTitle(fullTitle);
          const label = fullTitle + "（" + chapter.title + " · " + sectionDisplayTitle(entry.section) + "）";
          return [
            '<a class="evolution-model-chip" href="#/models/macro?model=' + encodeURIComponent(anchor) + '"',
            ' title="' + escapeHtml(fullTitle) + '"',
            ' aria-label="在模型總覽查看：' + escapeHtml(label) + '">',
            '<span class="evolution-model-name">' + escapeHtml(shortTitle) + "</span>",
            "</a>"
          ].join("");
        }).join("");

        const nobelLinks = (Array.isArray(node.nobelYears) ? node.nobelYears : []).map(function (year) {
          const row = macroEvolutionNobelRow(year);
          if (!row) {
            return "";
          }
          return [
            '<a class="evolution-nobel-chip" href="#/nobel?year=' + encodeURIComponent(row.year) + '"',
            ' aria-label="' + escapeHtml(row.year + " 諾貝爾經濟學獎：" + row.laureates + "；" + row.field) + '">',
            '<span class="evolution-nobel-year">' + escapeHtml(row.year) + "</span>",
            '<span class="evolution-nobel-body">',
            '<span class="evolution-nobel-name">' + escapeHtml(row.laureates) + "</span>",
            '<span class="evolution-nobel-field">' + escapeHtml(row.field) + "</span>",
            "</span>",
            "</a>"
          ].join("");
        }).join("");

        const chapterLinks = (Array.isArray(node.chapterRefs) ? node.chapterRefs : []).map(function (ref) {
          const chapter = chapterMap.get(ref.chapterId);
          if (!chapter) {
            return "";
          }
          const sectionIndex = Number.isInteger(ref.sectionIndex) ? ref.sectionIndex : null;
          const href = "#/chapter/" + encodeURIComponent(chapter.id) + (sectionIndex === null ? "" : "?section=" + (sectionIndex + 1));
          const labelText = ref.label || chapterLabel(chapter) + " " + chapter.title;
          return '<a href="' + href + '">' + escapeHtml(labelText) + " →</a>";
        }).join("");

        return [
          '<article class="evolution-card" id="evolution-' + escapeHtml(node.id) + '">',
          '  <div class="evolution-card-head">',
          '    <span class="evolution-card-index">' + number + "</span>",
          '    <div class="evolution-card-title">',
          '      <div class="evolution-card-kicker">',
          '        <span class="evolution-kind">' + escapeHtml(node.kind || "學派") + "</span>",
          '        <span class="evolution-card-period">' + escapeHtml(node.period || "") + "</span>",
          "      </div>",
          "      <h3>" + escapeHtml(node.school) + "</h3>",
          node.english ? '      <p class="evolution-card-en">' + escapeHtml(node.english) + "</p>" : "",
          "    </div>",
          "  </div>",
          '  <p class="evolution-founders"><span>提出者</span>' + escapeHtml(node.founders) + "</p>",
          '  <p class="evolution-summary">' + escapeHtml(node.summary) + "</p>",
          modelLinks ? '  <div class="evolution-models"><span class="evolution-label">代表模型</span><div class="evolution-chip-list">' + modelLinks + "</div></div>" : "",
          nobelLinks ? '  <div class="evolution-nobels"><span class="evolution-label">諾貝爾里程碑</span><div class="evolution-nobel-list">' + nobelLinks + "</div></div>" : "",
          chapterLinks ? '  <footer class="evolution-card-foot">' + chapterLinks + "</footer>" : "",
          "</article>"
        ].join("");
      }).join("");

      return [
        '<li class="evolution-stage">',
        '  <div class="evolution-marker">',
        '    <span class="evolution-year">' + escapeHtml(stage.year) + "</span>",
        '    <span class="evolution-period">' + escapeHtml(stage.period || "") + "</span>",
        "  </div>",
        '  <div class="evolution-stage-body">',
        '    <div class="evolution-stage-head">',
        '      <span class="evolution-stage-index">階段 ' + padNumber(stageIndex + 1) + "</span>",
        "      <h3>" + escapeHtml(stage.era) + "</h3>",
        "      <p>" + escapeHtml(stage.transition || "") + "</p>",
        "    </div>",
        '    <div class="evolution-cards">' + cards + "</div>",
        "  </div>",
        "</li>"
      ].join("");
    }).join("");

    return [
      '<section class="macro-evolution" id="macro-evolution" aria-labelledby="macro-evolution-heading">',
      '  <div class="macro-evolution-head">',
      '    <div class="macro-evolution-intro">',
      '      <p class="eyebrow">' + escapeHtml(meta.eyebrow || "思想演進") + "</p>",
      "      <" + headingTag + ' id="macro-evolution-heading">' + escapeHtml(meta.title || "總體經濟學學派演進圖") + "</" + headingTag + ">",
      "      <p>" + escapeHtml(meta.description || "") + "</p>",
      "    </div>",
      '    <div class="evolution-meta" role="group" aria-label="圖表規模">',
      "      <span>" + nodeCount + " 個節點</span>",
      "      <span>" + nobelYears.size + " 個諾貝爾里程碑</span>",
      "    </div>",
      "  </div>",
      '  <div class="evolution-legend" role="group" aria-label="圖例">',
      '    <span><i class="legend-dot legend-school" aria-hidden="true"></i>學派／理論節點</span>',
      '    <span><i class="legend-dot legend-model" aria-hidden="true"></i>模型連結</span>',
      '    <span><i class="legend-dot legend-nobel" aria-hidden="true"></i>諾貝爾里程碑</span>',
      "  </div>",
      '  <ol class="evolution-track">' + stageMarkup + "</ol>",
      '  <p class="evolution-note"><strong>閱讀說明：</strong>' + escapeHtml(meta.note || "") + ' <a href="#/sources">資料來源 →</a></p>',
      "</section>"
    ].join("");
  }

  function renderMacroEvolutionCta() {
    const meta = macroEvolution.meta || {};
    const stages = Array.isArray(macroEvolution.stages) ? macroEvolution.stages : [];
    let nodeCount = 0;
    const nobelYears = new Set();
    stages.forEach(function (stage) {
      (Array.isArray(stage.nodes) ? stage.nodes : []).forEach(function (node) {
        nodeCount += 1;
        (Array.isArray(node.nobelYears) ? node.nobelYears : []).forEach(function (year) {
          nobelYears.add(Number(year));
        });
      });
    });
    return [
      '<a class="subject-written-cta" href="#/macro/evolution">',
      '  <div>',
      '    <p class="eyebrow">' + escapeHtml(meta.eyebrow || "思想演進") + "</p>",
      '    <strong>' + escapeHtml(meta.title || "總體經濟學學派演進圖") + "</strong>",
      "    <span>從古典學派到新制成長，依時間整理主要理論、" + nodeCount + " 個節點、" + nobelYears.size + " 個諾貝爾里程碑、代表模型與提出者。</span>",
      "  </div>",
      "</a>"
    ].join("");
  }

  function renderMacroSpecialCta() {
    const groups = Array.isArray(window.MACRO_SPECIAL_GROUPS) ? window.MACRO_SPECIAL_GROUPS : [];
    const cases = Array.isArray(window.MACRO_SPECIAL_CASES) ? window.MACRO_SPECIAL_CASES : [];
    if (!groups.length || !cases.length) {
      return "";
    }
    return [
      '<a class="subject-written-cta macro-special-cta" href="#/macro/special">',
      '  <div>',
      '    <p class="eyebrow">特殊情形 · 第 15 章</p>',
      "    <strong>總體經濟特殊情形圖解</strong>",
      "    <span>" + groups.length + " 個模型組別、" + cases.length + " 張圖，涵蓋零利率下限、流動性陷阱、停滯性通膨、債務通縮螺旋等特殊情形；附 " + cases.length + " 列對照總表。</span>",
      "  </div>",
      "</a>"
    ].join("");
  }

  function renderNobelCta() {
    const nobelGroups = nobelGroupsWithDiagrams();
    const nobelYears = Array.isArray(nobelData.rows) ? nobelData.rows.length : 0;
    return [
      '<a class="subject-written-cta" href="#/nobel">',
      '  <div>',
      '    <p class="eyebrow">諾貝爾經濟學獎</p>',
      '    <strong>17 組諾貝爾經濟學獎模型</strong>',
      "    <span>收錄 " + nobelYears + " 屆年份與得主，以及 " + nobelGroups.length + " 組模型圖；可依年份跳到所屬模型，或用屆別晶片切換屆別資料。</span>",
      "  </div>",
      "</a>"
    ].join("");
  }

  function renderMacroEvolutionPage() {
    return [
      '<div class="page subject-macro">',
      renderMacroEvolution({ headingTag: "h1" }),
      '  <div class="chapter-actions">',
      '    <a class="btn" href="#/subject/macro">← 回總體經濟學</a>',
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderSubjectCard(subject) {
    const progressState = subjectProgress(subject);
    const preview = subject.chapters.slice(0, 3).map(function (chapter) {
      return "<li>" + escapeHtml(chapter.title) + "</li>";
    }).join("");

    return [
      '<a class="subject-card ' + escapeHtml(subject.colorClass) + '" href="#/subject/' + escapeHtml(subject.id) + '">',
      '  <div class="subject-card-top">',
      '    <span class="subject-badge">' + escapeHtml(subject.badge || "考試科目") + '</span>',
      "  </div>",
      "  <h2>" + escapeHtml(subject.name) + "</h2>",
      "  <p>" + renderInlineMath(subject.tagline) + "</p>",
      '  <ul class="subject-card-list">' + preview + "<li>…共 " + subject.chapters.length + " 章</li></ul>",
      '  <div class="subject-card-foot">',
      renderProgress(subject),
      '    <span class="subject-card-arrow">查看章節 →</span>',
      "  </div>",
      "</a>"
    ].join("");
  }

  function renderChapterRow(chapter, subject) {
    const done = progress.has(chapter.id);
    return [
      '<a class="chapter-row ' + escapeHtml(subject.colorClass) + '" href="#/chapter/' + escapeHtml(chapter.id) + '">',
      '  <div class="chapter-num"><strong>' + chapterNumber(chapter) + "</strong></div>",
      "  <div>",
      "    <h2>" + escapeHtml(chapter.title) + "</h2>",
      "    <p>" + renderInlineMath(chapter.summary) + "</p>",
      "  </div>",
      '  <div class="chapter-row-side">',
      renderChapterExamStats(chapter, subject),
      '    <span class="done-pill" data-done-pill="' + escapeHtml(chapter.id) + '"' + (done ? "" : " hidden") + ">✓ 已完成</span>",
      "  </div>",
      "</a>"
    ].join("");
  }

  function ratioFormulaMarkup(entry) {
    if (entry && entry.latex) {
      const math = '<span class="ratio-math">' + renderKatex(formulaTableTex(entry.latex), false) + "</span>";
      return formulaTriggerMarkup(math, { id: entry.id, name: entry.name, latex: entry.latex });
    }
    return escapeHtml(entry ? entry.formula : "");
  }

  function investmentRatioFormulas() {
    return (Array.isArray(window.INVESTMENT_RATIO_FORMULAS) ? window.INVESTMENT_RATIO_FORMULAS : []).filter(function (entry) {
      return entry && entry.category && entry.name && entry.formula;
    });
  }

  function ratioFormulaSectionIndex(entry) {
    const chapter = getChapter(entry.chapterId);
    if (!chapter) {
      return -1;
    }
    return chapter.sections.findIndex(function (section) {
      return section.title === entry.sectionTitle;
    });
  }

  function ratioFormulaLink(entry) {
    const chapter = getChapter(entry.chapterId);
    if (!chapter) {
      return "—";
    }
    const sectionIndex = ratioFormulaSectionIndex(entry);
    const suffix = sectionIndex >= 0 ? "?section=" + (sectionIndex + 1) : "";
    return '<a class="ratio-source" href="#/chapter/' + encodeURIComponent(chapter.id) + suffix + '">' + escapeHtml(chapterLabel(chapter) + " " + chapter.title) + "</a>";
  }

  function groupRatioFormulas(entries) {
    const groups = [];
    entries.forEach(function (entry) {
      let group = groups.find(function (item) {
        return item.category === entry.category;
      });
      if (!group) {
        group = { category: entry.category, entries: [] };
        groups.push(group);
      }
      group.entries.push(entry);
    });
    return groups;
  }

  function renderRatioFormulaTables(entries, options) {
    const opts = options || {};
    const showChapter = opts.showChapter !== false;
    return groupRatioFormulas(entries).map(function (group) {
      return [
        '<section class="ratio-group">',
        '<h3>' + escapeHtml(group.category) + "</h3>",
        '<div class="ratio-table-wrap">',
        '<table class="ratio-table">',
        '<thead><tr><th scope="col">比率</th><th scope="col">公式</th><th scope="col">說明</th>' + (showChapter ? '<th scope="col">對應章節</th>' : "") + "</tr></thead>",
        "<tbody>",
        group.entries.map(function (entry) {
          return [
            "<tr>",
            '<th scope="row">' + escapeHtml(entry.name) + "</th>",
            '<td class="ratio-formula" data-label="公式">' + ratioFormulaMarkup(entry) + "</td>",
            '<td data-label="說明">' + renderInlineMath(entry.note) + "</td>",
            showChapter ? '<td data-label="對應章節">' + ratioFormulaLink(entry) + "</td>" : "",
            "</tr>"
          ].join("");
        }).join(""),
        "</tbody></table></div></section>"
      ].join("");
    }).join("");
  }

  function renderInvestmentRatioOverview() {
    const entries = investmentRatioFormulas();
    if (!entries.length) {
      return "";
    }
    return [
      '<section class="ratio-overview" id="ratio-formulas" aria-labelledby="ratio-formulas-heading">',
      '<div class="ratio-overview-head">',
      "<div>",
      '<p class="eyebrow">財務分析 · 比率總表</p>',
      '<h2 id="ratio-formulas-heading">比例分析公式列表</h2>',
      "<p>流動性、償債能力、經營效率、獲利能力、市場價值、盈餘品質、杜邦分析、風險調整績效與市場時機，共 " + entries.length + " 條。所有公式與對應章節共用同一份資料；修改公式資料，本頁與章節頁會同步更新。</p>",
      "</div>",
      '<div class="ratio-overview-actions">',
      '<a class="btn btn-small" href="#/chapter/investment-14?section=2">財務分析 →</a>',
      '<a class="btn btn-small" href="#/chapter/investment-17?section=2">績效指標 →</a>',
      "</div>",
      "</div>",
      '<div class="ratio-groups">' + renderRatioFormulaTables(entries, { showChapter: true }) + "</div>",
      '<p class="ratio-note">比率需與同業、歷史趨勢與產業特性一起解讀；分子分母的期間與單位要一致。平均數通常以期初與期末平均計算。</p>',
      "</section>"
    ].join("");
  }

  function investmentOptionPriorities() {
    return (Array.isArray(window.INVESTMENT_OPTION_PRIORITIES) ? window.INVESTMENT_OPTION_PRIORITIES : []).filter(function (item) {
      return item && item.topic && item.goal;
    });
  }

  function renderOptionFormulaList(item) {
    const formulas = Array.isArray(item.formulas) ? item.formulas : [];
    if (!formulas.length) {
      return "";
    }
    return [
      '<div class="option-formulas">',
      formulas.map(function (formula) {
        const math = '<span class="ratio-math">' + renderKatex(formulaTableTex(formula.latex), false) + "</span>";
        return [
          '<div class="option-formula">',
          '<span class="option-formula-label">' + escapeHtml(formula.label) + "</span>",
          formulaTriggerMarkup(math, { id: formula.id, name: formula.label, latex: formula.latex, exact: true }),
          "</div>"
        ].join("");
      }).join(""),
      "</div>"
    ].join("");
  }

  function renderOptionVariables(item) {
    const variables = Array.isArray(item.variables) ? item.variables : [];
    if (!variables.length) {
      return "";
    }
    return [
      '<div class="option-variables">',
      '  <p class="option-variables-title">變數定義</p>',
      '  <dl class="option-variable-list">',
      variables.map(function (variable) {
        return "<dt>" + renderKatex(variable.symbol, false) + "</dt><dd>" + renderInlineMath(variable.definition) + "</dd>";
      }).join(""),
      "  </dl>",
      "</div>"
    ].join("");
  }

  function renderOptionPriorityCard(item) {
    const hasFormulas = Array.isArray(item.formulas) && item.formulas.length > 0;
    const definitions = Array.isArray(item.definitions) ? item.definitions : [];
    const assumptions = Array.isArray(item.assumptions) ? item.assumptions : [];
    return [
      '<article class="option-card' + (hasFormulas ? "" : " is-lite") + '">',
      '  <div class="option-card-head">',
      '    <span class="priority-badge">' + escapeHtml(item.priority) + "</span>",
      "    <div>",
      "      <h3>" + escapeHtml(item.topic) + "</h3>",
      '      <p class="option-card-goal">' + renderInlineMath(item.goal) + "</p>",
      "    </div>",
      "  </div>",
      '  <p class="option-card-summary">' + renderInlineMath(item.summary || "") + "</p>",
      definitions.length
        ? '<div class="option-definition"><p class="option-section-label">模型定義</p>' + definitions.map(function (paragraph) {
            return "<p>" + renderInlineMath(paragraph) + "</p>";
          }).join("") + "</div>"
        : "",
      renderOptionFormulaList(item),
      renderOptionVariables(item),
      assumptions.length
        ? '<div class="option-assumptions"><p class="option-section-label">假設與限制</p><ul>' + assumptions.map(function (paragraph) {
            return "<li>" + renderInlineMath(paragraph) + "</li>";
          }).join("") + "</ul></div>"
        : "",
      item.note ? '  <p class="option-note">' + renderInlineMath(item.note) + "</p>" : "",
      "</article>"
    ].join("");
  }

  function renderOptionPrioritySection() {
    const items = investmentOptionPriorities();
    if (!items.length) {
      return "";
    }
    return [
      '<section class="option-priority" id="option-priorities" aria-labelledby="option-priorities-heading">',
      '  <div class="option-priority-head">',
      "    <div>",
      '      <p class="eyebrow">選擇權評價 · 準備順序</p>',
      '      <h2 id="option-priorities-heading">選擇權評價優先順序</h2>',
      "      <p>先練到期損益，再算二項式與 Black-Scholes，最後用買賣權平價推價格；三項式樹、蒙地卡羅與 Heston 則分別整理公式、模型定義與假設限制。</p>",
      "    </div>",
      '    <a class="btn btn-small" href="#/chapter/investment-09?section=3">選擇權章節 →</a>',
      "  </div>",
      '  <div class="priority-table-wrap">',
      '    <table class="priority-table">',
      '      <thead><tr><th scope="col">優先順序</th><th scope="col">內容</th><th scope="col">目標</th></tr></thead>',
      "      <tbody>" + items.map(function (item) {
        return '<tr><td class="priority-rank">' + escapeHtml(item.priority) + "</td><td><strong>" + escapeHtml(item.topic) + "</strong></td><td>" + escapeHtml(item.goal) + "</td></tr>";
      }).join("") + "</tbody>",
      "    </table>",
      "  </div>",
      '  <div class="option-cards">' + items.map(renderOptionPriorityCard).join("") + "</div>",
      "</section>"
    ].join("");
  }

  function investmentFormulaLibrary() {
    const library = window.INVESTMENT_FORMULA_LIBRARY;
    return library && Array.isArray(library.categories) ? library : { meta: {}, categories: [] };
  }

  function investmentTechnicalIndicators() {
    const library = window.INVESTMENT_TECHNICAL_INDICATORS;
    return library && Array.isArray(library.categories) ? library : { meta: {}, categories: [] };
  }

  function formulaLibraryEntryCount(library) {
    return (library && Array.isArray(library.categories) ? library.categories : []).reduce(function (sum, category) {
      return sum + (Array.isArray(category.entries) ? category.entries.length : 0);
    }, 0);
  }

  function formulaLibraryPriorityBadge(priority) {
    const value = String(priority || "").toUpperCase();
    const className = value === "A" ? "is-a" : value === "B" ? "is-b" : "is-c";
    return '<span class="priority-badge ' + className + '">' + escapeHtml(value || "—") + "</span>";
  }

  function formulaLibraryChapterLink(entry) {
    const chapter = entry && entry.chapterId ? getChapter(entry.chapterId) : null;
    if (!chapter) {
      return "—";
    }
    return '<a class="text-link" href="#/chapter/' + escapeHtml(chapter.id) + '">' + escapeHtml(chapterLabel(chapter) + " " + chapter.title) + "</a>";
  }

  function macroFormulaLibrary() {
    const library = window.MACRO_FORMULA_LIBRARY;
    return library && Array.isArray(library.chapters) ? library : { meta: {}, chapters: [] };
  }

  function chapterFormulaKey(tex) {
    return String(tex || "")
      .replace(/\\left|\\right/g, "")
      .replace(/\\dfrac/g, "\\frac")
      .replace(/\s+/g, "")
      .trim();
  }

  function chapterFormulaGroups(library) {
    const chapters = (library && Array.isArray(library.chapters) ? library.chapters : []).slice().sort(function (a, b) {
      return (a.order || 0) - (b.order || 0);
    });
    const seen = new Set();
    return chapters.map(function (group) {
      const chapter = getChapter(group.id);
      const entries = [];
      (Array.isArray(group.entries) ? group.entries : []).forEach(function (entry) {
        const key = chapterFormulaKey(entry && entry.latex);
        if (!key || seen.has(key)) {
          return;
        }
        seen.add(key);
        entries.push(entry);
      });
      return { group: group, chapter: chapter, entries: entries };
    }).filter(function (item) {
      return item.chapter && item.entries.length;
    });
  }

  function chapterFormulaCount(library) {
    return chapterFormulaGroups(library).reduce(function (sum, item) {
      return sum + item.entries.length;
    }, 0);
  }

  function chapterFormulaSectionHref(chapterId, sectionTitle) {
    const chapter = getChapter(chapterId);
    if (!chapter) {
      return "#/chapter/" + chapterId;
    }
    const index = chapter.sections.findIndex(function (section) {
      return section.title === sectionTitle;
    });
    return "#/chapter/" + chapterId + (index >= 0 ? "?section=" + (index + 1) : "");
  }

  function investmentChapterFormulaLibrary() {
    const library = window.INVESTMENT_CHAPTER_FORMULA_LIBRARY;
    return library && Array.isArray(library.chapters) ? library : { meta: {}, chapters: [] };
  }

  function statisticsChapterFormulaLibrary() {
    const subject = getSubject("statistics");
    if (!subject) {
      return { meta: {}, chapters: [] };
    }
    const concepts = statisticsConceptMap();
    const groups = new Map();
    subject.chapters.forEach(function (chapter) {
      groups.set(chapter.id, {
        id: chapter.id,
        title: chapter.title,
        order: Number(chapter.number) || 0,
        entries: []
      });
    });
    (Array.isArray(window.STATISTICS_FORMULAS) ? window.STATISTICS_FORMULAS : []).forEach(function (formula) {
      const concept = concepts.get(formula && formula.conceptId);
      if (!concept) {
        return;
      }
      const chapter = getChapter(concept.chapterId);
      const section = chapter && chapter.sections[Number(concept.sectionIndex) - 1];
      const group = chapter ? groups.get(chapter.id) : null;
      if (!group || !section || !formula.id || !formula.latex) {
        return;
      }
      group.entries.push({
        id: formula.id,
        name: formula.name,
        latex: formula.latex,
        note: formula.conditions || formula.assumptions || "",
        sectionTitle: section.title
      });
    });
    return {
      meta: {
        title: "統計學公式專區",
        note: "依統計學章節順序排列；重複公式只保留第一次出現，實際計算請確認變數定義、單位與適用條件。"
      },
      chapters: subject.chapters.map(function (chapter) {
        return groups.get(chapter.id);
      }).filter(function (group) {
        return group && group.entries.length;
      })
    };
  }

  function formulaDerivationLibrary() {
    const library = window.FORMULA_DERIVATIONS;
    return library && typeof library === "object" ? library : {};
  }

  function formulaDerivationAliasLibrary() {
    const aliases = window.FORMULA_DERIVATION_ALIASES;
    return aliases && typeof aliases === "object" ? aliases : {};
  }

  function formulaDerivationReferenceLibrary() {
    const references = window.FORMULA_DERIVATION_REFERENCES;
    return references && typeof references === "object" ? references : {};
  }

  function formulaReferenceLibrary() {
    const references = window.FORMULA_REFERENCES;
    return references && typeof references === "object" ? references : {};
  }

  function formulaDerivationKeyFor(entryId) {
    const aliases = formulaDerivationAliasLibrary();
    const library = formulaDerivationLibrary();
    let key = String(entryId || "");
    const seen = new Set();
    while (key && !seen.has(key)) {
      seen.add(key);
      if (library[key] && typeof library[key] === "object") {
        return key;
      }
      if (!aliases[key]) {
        break;
      }
      key = String(aliases[key] || "");
    }
    return "";
  }

  function formulaDerivationFor(entryId) {
    const key = formulaDerivationKeyFor(entryId);
    return key ? formulaDerivationLibrary()[key] : null;
  }

  function formulaDerivationRecord(entryId) {
    const key = formulaDerivationKeyFor(entryId);
    return key ? { key: key, derivation: formulaDerivationLibrary()[key] } : null;
  }

  function formulaReferencesFor(derivationKey) {
    const list = formulaDerivationReferenceLibrary()[derivationKey];
    return Array.isArray(list) ? list.filter(Boolean) : [];
  }

  let formulaEntryIndexCache = null;

  function formulaEntryIndex() {
    if (formulaEntryIndexCache) {
      return formulaEntryIndexCache;
    }
    const index = new Map();
    const add = function (entry, meta) {
      if (!entry || !entry.id || index.has(entry.id)) {
        return;
      }
      index.set(entry.id, Object.assign({ entry: entry }, meta));
    };
    const libraries = [
      { subjectId: "macro", subjectLabel: "總體經濟學", library: macroFormulaLibrary() },
      { subjectId: "investment", subjectLabel: "投資學", library: investmentChapterFormulaLibrary() },
      { subjectId: "statistics", subjectLabel: "統計學", library: statisticsChapterFormulaLibrary() }
    ];
    libraries.forEach(function (item) {
      chapterFormulaGroups(item.library).forEach(function (group) {
        group.entries.forEach(function (entry) {
          add(entry, { subjectId: item.subjectId, subjectLabel: item.subjectLabel, chapter: group.chapter });
        });
      });
    });
    const investmentCore = window.INVESTMENT_FORMULA_LIBRARY;
    (investmentCore && Array.isArray(investmentCore.categories) ? investmentCore.categories : []).forEach(function (group) {
      (Array.isArray(group.entries) ? group.entries : []).forEach(function (entry) {
        add(entry, { subjectId: "investment", subjectLabel: "投資學", chapter: entry.chapterId ? getChapter(entry.chapterId) : null });
      });
    });
    const technical = window.INVESTMENT_TECHNICAL_INDICATORS;
    (technical && Array.isArray(technical.categories) ? technical.categories : []).forEach(function (group) {
      (Array.isArray(group.entries) ? group.entries : []).forEach(function (entry) {
        add(entry, { subjectId: "investment", subjectLabel: "投資學", chapter: entry.chapterId ? getChapter(entry.chapterId) : null });
      });
    });
    (Array.isArray(window.INVESTMENT_RATIO_FORMULAS) ? window.INVESTMENT_RATIO_FORMULAS : []).forEach(function (entry) {
      add(entry, { subjectId: "investment", subjectLabel: "投資學", chapter: entry.chapterId ? getChapter(entry.chapterId) : null });
    });
    (Array.isArray(window.INVESTMENT_OPTION_PRIORITIES) ? window.INVESTMENT_OPTION_PRIORITIES : []).forEach(function (topic) {
      (Array.isArray(topic && topic.formulas) ? topic.formulas : []).forEach(function (formula) {
        if (!formula || !formula.id || !formula.latex) {
          return;
        }
        add({ id: formula.id, name: formula.label, latex: formula.latex, note: topic.topic || "" }, { subjectId: "investment", subjectLabel: "投資學", chapter: null });
      });
    });
    const references = formulaReferenceLibrary();
    Object.keys(references).forEach(function (id) {
      const reference = references[id];
      if (!reference || !reference.latex) {
        return;
      }
      add({ id: id, name: reference.title, latex: reference.latex, note: reference.note || "" }, { subjectId: "math", subjectLabel: "數學工具", chapter: null });
    });
    formulaEntryIndexCache = index;
    return index;
  }

  function formulaEntryById(entryId) {
    const key = String(entryId || "");
    if (!key) {
      return null;
    }
    const found = formulaEntryIndex().get(key);
    if (found) {
      return found;
    }
    const derivationKey = formulaDerivationKeyFor(key);
    if (derivationKey && derivationKey !== key) {
      return formulaEntryIndex().get(derivationKey) || null;
    }
    return null;
  }

  function formulaTexLookupKey(tex) {
    return String(tex || "")
      .replace(/\\begin\{[^}]+\}|\\end\{[^}]+\}/g, "")
      .replace(/\\left|\\right/g, "")
      .replace(/\\dfrac|\\tfrac/g, "\\frac")
      .replace(/\\operatorname\{([^{}]*)\}/g, "$1")
      .replace(/\\mathrm\{([^{}]*)\}/g, "$1")
      .replace(/\\text\{([^{}]*)\}/g, "$1")
      .replace(/\\[,;!]/g, "")
      .replace(/\\quad|\\qquad/g, "")
      .replace(/\\cdot|\\times/g, "*")
      .replace(/\\/g, "")
      .replace(/[{}\s&]/g, "")
      .trim()
      .toLowerCase();
  }

  function stripFormulaBox(tex) {
    let value = String(tex || "").trim();
    if (value.indexOf("\\boxed{") === 0 && value.charAt(value.length - 1) === "}") {
      value = value.slice(7, -1);
    }
    return value;
  }

  function formulaTexVariants(tex) {
    const raw = String(tex || "");
    const withoutEnv = raw.replace(/\\begin\{[^}]+\}|\\end\{[^}]+\}/g, "");
    const lines = withoutEnv.split(/\\\\/).map(function (line) {
      return line.replace(/^\s*\[[^\]]*\]\s*/, "").trim();
    }).filter(Boolean);
    const variants = [raw].concat(lines);
    return variants.map(stripFormulaBox).filter(Boolean);
  }

  let formulaTexIndexCache = null;

  function formulaTexIndex() {
    if (formulaTexIndexCache) {
      return formulaTexIndexCache;
    }
    const index = [];
    const seen = new Set();
    formulaEntryIndex().forEach(function (found) {
      const derivationKey = formulaDerivationKeyFor(found.entry.id);
      if (!derivationKey) {
        return;
      }
      const variants = formulaTexVariants(found.entry.latex);
      variants.forEach(function (variant) {
        const key = formulaTexLookupKey(variant);
        if (!key || key.length < 6) {
          return;
        }
        const dedupe = found.entry.id + "|" + key;
        if (seen.has(dedupe)) {
          return;
        }
        seen.add(dedupe);
        index.push({ key: key, found: found, derivationKey: derivationKey });
      });
    });
    index.sort(function (a, b) {
      return b.key.length - a.key.length;
    });
    formulaTexIndexCache = index;
    return index;
  }

  function formulaMatchesForTex(tex, limit) {
    const sources = formulaTexVariants(tex).map(formulaTexLookupKey).filter(Boolean);
    if (!sources.length) {
      return [];
    }
    const matches = [];
    const seen = new Set();
    formulaTexIndex().forEach(function (item) {
      if (!item.derivationKey || seen.has(item.derivationKey)) {
        return;
      }
      const exact = sources.indexOf(item.key) !== -1;
      const contained = item.key.length >= 8 && sources.some(function (source) {
        return source.indexOf(item.key) !== -1;
      });
      if (!exact && !contained) {
        return;
      }
      seen.add(item.derivationKey);
      matches.push({ key: item.key, found: item.found, derivationKey: item.derivationKey, exact: exact });
    });
    matches.sort(function (a, b) {
      return (b.exact ? 1 : 0) - (a.exact ? 1 : 0) || b.key.length - a.key.length;
    });
    return typeof limit === "number" ? matches.slice(0, limit) : matches;
  }

  function formulaMatchForTex(tex) {
    const matches = formulaMatchesForTex(tex, 1);
    return matches.length ? matches[0] : null;
  }

  function formulaExactMatchForTex(tex) {
    const sources = formulaTexVariants(tex).map(formulaTexLookupKey).filter(Boolean);
    if (!sources.length) {
      return null;
    }
    const item = formulaTexIndex().find(function (candidate) {
      return sources.indexOf(candidate.key) !== -1 && candidate.derivationKey;
    });
    return item || null;
  }

  function chapterSectionDerivationEntries(chapter, section) {
    if (!chapter || !section) {
      return [];
    }
    const library = chapter.id.indexOf("macro-") === 0
      ? macroFormulaLibrary()
      : chapter.id.indexOf("statistics-") === 0
        ? statisticsChapterFormulaLibrary()
        : investmentChapterFormulaLibrary();
    const group = (library.chapters || []).find(function (candidate) {
      return candidate && candidate.id === chapter.id;
    });
    const seen = new Set();
    return ((group && Array.isArray(group.entries)) ? group.entries : []).filter(function (entry) {
      if (!entry || !entry.id || seen.has(entry.id)) {
        return false;
      }
      seen.add(entry.id);
      return Boolean(formulaDerivationFor(entry.id)) && entry.sectionTitle === section.title;
    });
  }

  function renderSectionDerivationLinks(chapter, section) {
    const sectionKey = formulaChipSectionKey(chapter, section);
    const entries = chapterSectionDerivationEntries(chapter, section).filter(function (entry) {
      return !formulaChipRendered(sectionKey, entry.id);
    });
    if (!entries.length) {
      return "";
    }
    const chips = formulaDerivationChipsMarkupFromEntries(entries, { label: false });
    if (!chips) {
      return "";
    }
    markFormulaChipRendered(sectionKey, entries);
    return '<div class="section-derivation-links"><div class="subheading">本節公式推導</div>' + chips + "</div>";
  }

  function formulaTriggerMarkup(content, options) {
    const opts = options || {};
    const match = opts.id
      ? (formulaEntryById(opts.id) ? { found: formulaEntryById(opts.id), derivationKey: formulaDerivationKeyFor(opts.id) } : null)
      : (opts.latex ? (opts.exact ? formulaExactMatchForTex(opts.latex) : formulaMatchForTex(opts.latex)) : null);
    if (!match || !match.derivationKey) {
      return content;
    }
    const triggerId = opts.id || (match.found && match.found.entry && match.found.entry.id);
    if (!triggerId || !formulaEntryById(triggerId)) {
      return content;
    }
    const name = opts.name || (match.found && match.found.entry && match.found.entry.name) || "公式";
    const blockClass = opts.block ? " is-block" : "";
    return [
      '<button type="button" class="formula-derivation-trigger' + blockClass + '" data-formula-derivation="' + escapeHtml(triggerId) + '" aria-haspopup="dialog" aria-label="查看「' + escapeHtml(name) + '」的公式推導">',
      content,
      '<span class="formula-derivation-hint" aria-hidden="true">推導</span>',
      "</button>"
    ].join("");
  }

  function formulaDerivationChipsMarkup(tex, options) {
    const opts = options || {};
    const matches = formulaMatchesForTex(tex, opts.limit || 4);
    if (!matches.length) {
      return "";
    }
    return [
      '<div class="formula-derivation-links">',
      '<span class="formula-derivation-links-label">本節推導</span>',
      matches.map(function (match) {
        const entry = match.found.entry;
        return '<button type="button" class="formula-derivation-chip" data-formula-derivation="' + escapeHtml(entry.id) + '" aria-haspopup="dialog">' + escapeHtml(entry.name) + '<span aria-hidden="true">推導</span></button>';
      }).join(""),
      "</div>"
    ].join("");
  }

  let formulaChipRegistry = new Map();

  function formulaChipSectionKey(chapter, section) {
    return chapter && section ? chapter.id + "::" + section.title : "";
  }

  function formulaChipRendered(sectionKey, entryId) {
    if (!sectionKey) {
      return false;
    }
    const rendered = formulaChipRegistry.get(sectionKey);
    return Boolean(rendered && rendered.has(entryId));
  }

  function markFormulaChipRendered(sectionKey, entries) {
    if (!sectionKey) {
      return;
    }
    let rendered = formulaChipRegistry.get(sectionKey);
    if (!rendered) {
      rendered = new Set();
      formulaChipRegistry.set(sectionKey, rendered);
    }
    entries.forEach(function (entry) {
      if (entry && entry.id) {
        rendered.add(entry.id);
      }
    });
  }

  function formulaDerivationChipsMarkupFromEntries(entries, options) {
    const opts = options || {};
    const unique = [];
    const seen = new Set();
    (entries || []).forEach(function (entry) {
      if (!entry || !entry.id || seen.has(entry.id) || !formulaDerivationFor(entry.id)) {
        return;
      }
      seen.add(entry.id);
      unique.push(entry);
    });
    if (!unique.length) {
      return "";
    }
    const label = opts.label === false ? "" : '<span class="formula-derivation-links-label">本節推導</span>';
    return [
      '<div class="formula-derivation-links">',
      label,
      unique.map(function (entry) {
        return '<button type="button" class="formula-derivation-chip" data-formula-derivation="' + escapeHtml(entry.id) + '" aria-haspopup="dialog">' + escapeHtml(entry.name) + '<span aria-hidden="true">推導</span></button>';
      }).join(""),
      "</div>"
    ].join("");
  }

  function formulaBlockMarkup(mathHtml, tex, options) {
    const opts = options || {};
    if (opts.exactOnly) {
      const exact = formulaExactMatchForTex(tex);
      if (!exact) {
        return mathHtml;
      }
      return formulaTriggerMarkup(mathHtml, {
        id: exact.found.entry.id,
        name: exact.found.entry.name,
        block: true
      });
    }
    const sectionKey = opts.sectionKey || formulaChipSectionKey(opts.chapter, opts.section);
    const sectionEntries = opts.chapter && opts.section ? chapterSectionDerivationEntries(opts.chapter, opts.section) : [];
    const matches = formulaMatchesForTex(tex, opts.limit || 4);
    const entries = (sectionEntries.length ? sectionEntries : matches.map(function (match) {
      return match.found.entry;
    })).filter(function (entry) {
      return !formulaChipRendered(sectionKey, entry && entry.id);
    });
    const unique = [];
    const seen = new Set();
    entries.forEach(function (entry) {
      if (!entry || !entry.id || seen.has(entry.id) || !formulaDerivationFor(entry.id)) {
        return;
      }
      seen.add(entry.id);
      unique.push(entry);
    });
    if (unique.length === 1) {
      const only = unique[0];
      const sources = formulaTexVariants(tex).map(formulaTexLookupKey);
      const entryKey = formulaTexLookupKey(only.latex);
      if (entryKey && sources.some(function (source) { return source.indexOf(entryKey) !== -1; })) {
        markFormulaChipRendered(sectionKey, unique);
        return formulaTriggerMarkup(mathHtml, { id: only.id, name: only.name, block: true });
      }
    }
    const chips = formulaDerivationChipsMarkupFromEntries(unique);
    if (chips) {
      markFormulaChipRendered(sectionKey, unique);
    }
    return chips ? mathHtml + chips : mathHtml;
  }

  function chapterFormulaEntryById(entryId) {
    return formulaEntryById(entryId);
  }

  function renderChapterFormulaMath(entry) {
    const math = '<span class="ratio-math">' + renderKatex(formulaTableTex(entry.latex), false) + "</span>";
    return formulaTriggerMarkup(math, { id: entry.id, name: entry.name, latex: entry.latex });
  }

  function renderChapterFormulaLibrary(library, options) {
    const idPrefix = options && options.idPrefix ? options.idPrefix : "chapter-formula-";
    return chapterFormulaGroups(library).map(function (item) {
      const chapter = item.chapter;
      return [
        '<section class="formula-library-group" id="' + escapeHtml(idPrefix + chapter.id) + '">',
        '  <div class="formula-library-head">',
        "    <div>",
        '      <h3><a class="text-link" href="#/chapter/' + escapeHtml(chapter.id) + '">' + escapeHtml(chapterLabel(chapter) + " " + chapter.title) + "</a></h3>",
        chapter.summary ? "      <p>" + escapeHtml(chapter.summary) + "</p>" : "",
        "    </div>",
        '    <span class="formula-library-count">' + item.entries.length + " 條</span>",
        "  </div>",
        '  <div class="ratio-table-wrap">',
        '    <table class="ratio-table formula-library-table macro-formula-table">',
        '      <thead><tr><th scope="col">公式名稱</th><th scope="col">公式</th><th scope="col">說明</th><th scope="col">出處</th></tr></thead>',
        "      <tbody>" + item.entries.map(function (entry) {
          const hasDerivation = Boolean(formulaDerivationFor(entry.id));
          return [
            "<tr>",
            '<th scope="row"><span class="formula-name">' + escapeHtml(entry.name) + "</span></th>",
            '<td class="ratio-formula' + (hasDerivation ? " has-derivation" : "") + '" data-label="公式">' + renderChapterFormulaMath(entry) + "</td>",
            '<td data-label="說明">' + renderInlineMath(entry.note) + "</td>",
            '<td data-label="出處"><a class="text-link" href="' + escapeHtml(chapterFormulaSectionHref(chapter.id, entry.sectionTitle)) + '">' + escapeHtml(entry.sectionTitle) + "</a></td>",
            "</tr>"
          ].join("");
        }).join("") + "</tbody>",
        "    </table>",
        "  </div>",
        "</section>"
      ].join("");
    }).join("");
  }

  function renderChapterFormulaPage(config) {
    const subject = getSubject(config.subjectId);
    const library = config.library;
    const groups = chapterFormulaGroups(library);
    const total = chapterFormulaCount(library);
    const toc = groups.map(function (item) {
      const chapter = item.chapter;
      return '<a class="macro-formula-toc-link" href="' + escapeHtml(config.tocHref) + '" data-target="' + escapeHtml(config.idPrefix + chapter.id) + '"><span>' + padNumber(chapter.number) + "</span>" + escapeHtml(chapter.title) + "<small>" + item.entries.length + " 條</small></a>";
    }).join("");
    return [
      '<div class="page ' + config.pageClass + '">',
      subject ? renderSubjectQuickNav(subject, null, false, true) : "",
      renderPageHead(config.eyebrow, config.title, config.description(total)),
      groups.length ? '<nav class="macro-formula-toc" aria-label="公式章節索引">' + toc + "</nav>" : "",
      '<section class="formula-library-block macro-formula-library" id="' + escapeHtml(config.sectionId) + '">',
      "  <div class=\"section-heading\">",
      "    <div>",
      '      <p class="eyebrow">' + escapeHtml(config.sectionEyebrow) + "</p>",
      "      <h2>" + escapeHtml(config.sectionTitle) + "</h2>",
      "      <p>" + escapeHtml(config.sectionNote) + "</p>",
      "    </div>",
      "  </div>",
      groups.length ? renderChapterFormulaLibrary(library, { idPrefix: config.idPrefix }) : '<p class="empty-state">目前沒有公式資料。</p>',
      "</section>",
      '  <div class="chapter-actions">' + config.actions + "</div>",
      "</div>"
    ].join("");
  }

  function renderMacroFormulasPage() {
    return renderChapterFormulaPage({
      subjectId: "macro",
      pageClass: "subject-macro macro-formula-page",
      library: macroFormulaLibrary(),
      idPrefix: "macro-formula-chapter-",
      sectionId: "macro-formulas",
      eyebrow: "總體經濟學 · 公式專區",
      title: "總體經濟學公式專區",
      description: function (total) {
        return "依第 1–14 章順序整理各章使用的公式，共 " + total + " 條；重複公式只保留第一次出現，每條都可連回所屬章節與節次。";
      },
      sectionEyebrow: "依章節排序",
      sectionTitle: "第 1–14 章公式",
      sectionNote: "公式以 KaTeX 排版；標有「推導」的公式可點選查看推導步驟。同一公式若在不同章節重複出現，只保留第一次出現的章節。",
      actions: '<a class="btn" href="#/subject/macro">← 回總體經濟學</a><a class="btn" href="#/macro/special">特殊情形圖解 →</a>',
      tocHref: "#/macro/formulas"
    });
  }

  function renderInvestmentChapterFormulasPage() {
    return renderChapterFormulaPage({
      subjectId: "investment",
      pageClass: "subject-investment investment-formula-page",
      library: investmentChapterFormulaLibrary(),
      idPrefix: "investment-formula-chapter-",
      sectionId: "investment-chapter-formulas",
      eyebrow: "投資學 · 公式專區",
      title: "投資學公式專區",
      description: function (total) {
        return "依投資學章節順序整理各章使用的公式，共 " + total + " 條；重複公式只保留第一次出現，每條都可連回所屬章節與節次。";
      },
      sectionEyebrow: "依章節排序",
      sectionTitle: "各章公式",
      sectionNote: "公式以 KaTeX 排版；標有「推導」的公式可點選查看推導步驟。同一公式若在不同章節重複出現，只保留第一次出現的章節。完整比率與技術指標另見投資學公式總表。",
      actions: '<a class="btn" href="#/subject/investment">← 回投資學</a><a class="btn" href="#/investment/formulas">依主題公式總表 →</a>',
      tocHref: "#/investment/chapter-formulas"
    });
  }

  function renderStatisticsExerciseCard(entry) {
    const exercise = entry.exercise;
    const chapter = entry.chapter;
    const concept = entry.concept;
    const formula = entry.formula;
    const href = statisticsExerciseHref(exercise);
    return [
      '<article class="practice-card" id="' + escapeHtml(exercise.id) + '">',
      '  <div class="practice-card-meta">',
      '    <span class="practice-badge">' + escapeHtml(chapterLabel(chapter)) + "</span>",
      '    <span class="practice-badge is-concept">' + escapeHtml(concept.title) + "</span>",
      '    <span class="practice-difficulty">' + escapeHtml(exercise.difficulty) + "</span>",
      "  </div>",
      "  <h3>" + escapeHtml(exercise.title) + "</h3>",
      '  <p class="practice-prompt">' + renderInlineMath(exercise.prompt) + "</p>",
      '  <div class="practice-given">' + (exercise.given || []).map(function (tex) {
        return '<span class="practice-given-item">' + renderKatex(tex, false) + "</span>";
      }).join("") + "</div>",
      '  <details class="practice-answer">',
      "    <summary>查看答案與計算步驟</summary>",
      '    <div class="practice-answer-body">',
      '      <div class="practice-answer-line"><span>答案</span><strong>' + escapeHtml(exercise.answer) + "</strong></div>",
      '      <div class="practice-answer-math">' + renderKatex(exercise.answerTex, true) + "</div>",
      '      <ol class="practice-steps">' + (exercise.steps || []).map(function (step, index) {
        return [
          "<li>",
          '  <div class="practice-step-head"><span class="practice-step-num">' + (index + 1) + "</span><strong>" + escapeHtml(step.title) + "</strong></div>",
          "  <p>" + renderInlineMath(step.body) + "</p>",
          '  <div class="practice-step-math">' + renderKatex(step.latex, true) + "</div>",
          "</li>"
        ].join("");
      }).join("") + "</ol>",
      '      <p class="practice-mistake"><strong>常見錯誤：</strong>' + renderInlineMath(exercise.commonMistakes) + "</p>",
      '      <p class="practice-source">本站自編練習，非官方考古題。 <a class="text-link" href="' + escapeHtml(href) + '">回到所屬學習重點 →</a></p>',
      "    </div>",
      "  </details>",
      formula ? '  <p class="practice-formula">對應公式：<span>' + escapeHtml(formula.name) + "</span></p>" : "",
      "</article>"
    ].join("");
  }

  function renderStatisticsPracticePage() {
    const subject = getSubject("statistics");
    const groups = statisticsExerciseGroups();
    const total = groups.reduce(function (sum, group) { return sum + group.entries.length; }, 0);
    const formulaCount = new Set(statisticsExerciseList().map(function (exercise) { return exercise.formulaId; })).size;
    const conceptCount = new Set(statisticsExerciseList().map(function (exercise) { return exercise.conceptId; })).size;
    return [
      '<div class="page subject-statistics statistics-practice-page">',
      subject ? renderSubjectQuickNav(subject, null, false, false) : "",
      renderPageHead("統計學 · 計算練習", "統計學計算練習", "目前 " + total + " 題，對應 " + formulaCount + " 條公式，優先涵蓋高頻考點與目前沒有直接官方考古題的公式；每題都有已知條件、答案、計算步驟與常見錯誤。"),
      '  <div class="practice-summary">',
      "    <div><strong>" + total + "</strong><span>題計算練習</span></div>",
      "    <div><strong>" + formulaCount + "</strong><span>條公式</span></div>",
      "    <div><strong>" + conceptCount + "</strong><span>個知識概念</span></div>",
      "    <div><strong>" + groups.length + "</strong><span>個章節</span></div>",
      "  </div>",
      '  <div class="notice"><strong>使用說明：</strong>以下題目由本站依公式與概念自編，<strong>不是官方考古題</strong>；答案與步驟供核對，不替代正式教材。若題目與你手上的教材版本不同，請以主管機關公告或正式教材為準。</div>',
      '  <section class="practice-list" id="statistics-practice">',
      groups.map(function (group) {
        return [
          '<section class="practice-group">',
          '  <div class="practice-group-head">',
          "    <div>",
          '      <p class="eyebrow">' + escapeHtml(chapterLabel(group.chapter)) + "</p>",
          "      <h2>" + escapeHtml(group.chapter.title) + "</h2>",
          "    </div>",
          '    <span class="practice-group-count">' + group.entries.length + " 題</span>",
          "  </div>",
          '  <div class="practice-grid">' + group.entries.map(renderStatisticsExerciseCard).join("") + "</div>",
          "</section>"
        ].join("");
      }).join(""),
      "  </section>",
      '  <div class="chapter-actions"><a class="btn" href="#/statistics/formulas">← 回公式專區</a><a class="btn" href="#/subject/statistics">回統計學</a></div>',
      "</div>"
    ].join("");
  }

  function renderStatisticsPracticeCard() {
    const exercises = statisticsExerciseList();
    const formulaCount = new Set(exercises.map(function (exercise) { return exercise.formulaId; })).size;
    return [
      '<a class="subject-written-cta" href="#/statistics/practice">',
      '  <div>',
      '    <p class="eyebrow">統計學 · 計算練習</p>',
      "    <strong>公式計算練習</strong>",
      "    <span>第一波 " + exercises.length + " 題，對應 " + formulaCount + " 條目前沒有直接官方考古題的公式；每題附參數、答案、計算步驟與常見錯誤。</span>",
      "  </div>",
      '  <span class="subject-written-cta-arrow">開始練習 →</span>',
      "</a>"
    ].join("");
  }

  function renderStatisticsFormulasPage() {
    return renderChapterFormulaPage({
      subjectId: "statistics",
      pageClass: "subject-statistics statistics-formula-page",
      library: statisticsChapterFormulaLibrary(),
      idPrefix: "statistics-formula-chapter-",
      sectionId: "statistics-formulas",
      eyebrow: "統計學 · 公式專區",
      title: "統計學公式專區",
      description: function (total) {
        return "依統計學 12 章與 45 個學習重點順序整理各章使用的公式，共 " + total + " 條；重複公式只保留第一次出現，每條都可連回所屬章節與學習重點。另可前往 " + statisticsExerciseList().length + " 題公式計算練習。";
      },
      sectionEyebrow: "依章節排序",
      sectionTitle: "第 1–12 章統計公式",
      sectionNote: "公式以 KaTeX 排版；標有「推導」的公式可點選查看推導步驟。同一公式若在不同章節重複出現，只保留第一次出現的章節。",
      actions: '<a class="btn" href="#/statistics/practice">計算練習 →</a><a class="btn" href="#/subject/statistics">← 回統計學</a>',
      tocHref: "#/statistics/formulas"
    });
  }

  let formulaDerivationModal = null;
  let formulaDerivationReturnFocus = null;
  let formulaDerivationCurrentId = "";
  let formulaDerivationHistory = [];

  function ensureFormulaDerivationModal() {
    if (formulaDerivationModal && document.body.contains(formulaDerivationModal)) {
      return formulaDerivationModal;
    }
    const modal = document.createElement("div");
    modal.className = "formula-derivation-modal";
    modal.hidden = true;
    modal.innerHTML = [
      '<div class="formula-derivation-backdrop" data-formula-derivation-close></div>',
      '<div class="formula-derivation-dialog" role="dialog" aria-modal="true" aria-labelledby="formula-derivation-title" tabindex="-1">',
      '  <div class="formula-derivation-head">',
      "    <div>",
      '      <button type="button" class="formula-derivation-back" data-formula-derivation-back hidden>← 返回上一個推導</button>',
      '      <p class="eyebrow">公式推導</p>',
      '      <h2 id="formula-derivation-title"></h2>',
      '      <p class="formula-derivation-meta"></p>',
      "    </div>",
      '    <button type="button" class="formula-derivation-close" data-formula-derivation-close aria-label="關閉推導視窗">×</button>',
      "  </div>",
      '  <div class="formula-derivation-body">',
      '    <div class="formula-derivation-original"></div>',
      '    <div class="formula-derivation-references"></div>',
      '    <p class="formula-derivation-lead"></p>',
      '    <ol class="formula-derivation-steps"></ol>',
      '    <div class="formula-derivation-result"></div>',
      '    <p class="formula-derivation-note"></p>',
      "  </div>",
      "</div>"
    ].join("");
    modal.addEventListener("click", function (event) {
      const target = event.target && event.target.closest ? event.target : null;
      if (!target) {
        return;
      }
      if (target.closest("[data-formula-derivation-close]")) {
        event.preventDefault();
        closeFormulaDerivation();
        return;
      }
      if (target.closest("[data-formula-derivation-back]")) {
        event.preventDefault();
        goBackFormulaDerivation();
        return;
      }
      const referenceTrigger = target.closest("[data-formula-reference-open]");
      if (referenceTrigger) {
        event.preventDefault();
        openFormulaDerivation(referenceTrigger.getAttribute("data-formula-reference-open"), referenceTrigger, { fromReference: true });
      }
    });
    document.body.appendChild(modal);
    formulaDerivationModal = modal;
    return modal;
  }

  function formulaDerivationFocusables() {
    if (!formulaDerivationModal) {
      return [];
    }
    return Array.prototype.slice.call(formulaDerivationModal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')).filter(function (element) {
      return !element.disabled && element.getAttribute("aria-hidden") !== "true" && element.offsetParent !== null;
    });
  }

  function formulaReferenceInfo(referenceId) {
    const found = formulaEntryById(referenceId);
    if (!found || !found.entry || !found.entry.latex) {
      return null;
    }
    const record = formulaDerivationRecord(referenceId);
    const reference = formulaReferenceLibrary()[referenceId] || {};
    return {
      id: String(referenceId),
      found: found,
      title: found.entry.name || "先備公式",
      latex: found.entry.latex,
      note: found.entry.note || "",
      steps: Array.isArray(reference.steps) ? reference.steps : [],
      hasDerivation: Boolean(record),
      derivationKey: record ? record.key : ""
    };
  }

  function renderFormulaReferenceSteps(steps) {
    if (!Array.isArray(steps) || !steps.length) {
      return "";
    }
    return [
      '<details class="formula-reference-details">',
      "  <summary>完整推導</summary>",
      '  <ol class="formula-reference-steps">',
      steps.map(function (step, index) {
        const body = step.body ? '<p class="formula-derivation-text">' + renderInlineMath(step.body) + "</p>" : "";
        const latex = step.latex ? '<div class="formula-derivation-math">' + renderKatex(step.latex, true) + "</div>" : "";
        return [
          '<li class="formula-derivation-step">',
          '  <div class="formula-derivation-step-head">',
          '    <span class="formula-derivation-step-num" aria-hidden="true">' + (index + 1) + "</span>",
          "    <h3>" + escapeHtml(step.title || "步驟 " + (index + 1)) + "</h3>",
          "  </div>",
          body,
          latex,
          "</li>"
        ].join("");
      }).join(""),
      "  </ol>",
      "</details>"
    ].join("");
  }

  function renderFormulaReferences(derivationKey) {
    const references = formulaReferencesFor(derivationKey).map(formulaReferenceInfo).filter(Boolean);
    if (!references.length) {
      return "";
    }
    return [
      '<div class="formula-derivation-references">',
      '  <p class="formula-derivation-label">先備公式</p>',
      '  <p class="formula-derivation-references-note">以下公式會用在這一頁的推導中，先列出來才不會少一步。</p>',
      '  <div class="formula-reference-list">',
      references.map(function (reference) {
        const button = reference.hasDerivation
          ? '<button type="button" class="formula-reference-open" data-formula-reference-open="' + escapeHtml(reference.id) + '" aria-haspopup="dialog">查看推導</button>'
          : "";
        return [
          '<article class="formula-reference-card">',
          '  <div class="formula-reference-head">',
          '    <h3>' + escapeHtml(reference.title) + "</h3>",
          button,
          "  </div>",
          '  <div class="formula-derivation-math">' + renderKatex(reference.latex, true) + "</div>",
          reference.note ? '  <p class="formula-reference-note">' + renderInlineMath(reference.note) + "</p>" : "",
          renderFormulaReferenceSteps(reference.steps),
          "</article>"
        ].join("");
      }).join(""),
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderFormulaDerivation(entryId) {
    const found = formulaEntryById(entryId);
    const record = formulaDerivationRecord(entryId);
    if (!found || !found.entry || !record || !record.derivation) {
      return false;
    }
    const derivation = record.derivation;
    const modal = ensureFormulaDerivationModal();
    const title = modal.querySelector("#formula-derivation-title");
    const meta = modal.querySelector(".formula-derivation-meta");
    const original = modal.querySelector(".formula-derivation-original");
    const references = modal.querySelector(".formula-derivation-references");
    const lead = modal.querySelector(".formula-derivation-lead");
    const steps = modal.querySelector(".formula-derivation-steps");
    const result = modal.querySelector(".formula-derivation-result");
    const note = modal.querySelector(".formula-derivation-note");
    title.textContent = derivation.title || "「" + found.entry.name + "」的公式推導";
    const metaParts = [found.subjectLabel || "公式"];
    if (found.chapter) {
      metaParts.push(chapterLabel(found.chapter) + " " + found.chapter.title);
    }
    metaParts.push(found.entry.sectionTitle || "先備公式");
    meta.textContent = metaParts.join(" · ");
    original.innerHTML = '<p class="formula-derivation-label">原始公式</p><div class="formula-derivation-math is-original">' + renderKatex(found.entry.latex, true) + "</div>";
    references.innerHTML = renderFormulaReferences(record.key);
    lead.innerHTML = derivation.lead ? renderInlineMath(derivation.lead) : "";
    lead.hidden = !derivation.lead;
    steps.innerHTML = (Array.isArray(derivation.steps) ? derivation.steps : []).map(function (step, index) {
      const body = step.body ? '<p class="formula-derivation-text">' + renderInlineMath(step.body) + "</p>" : "";
      const latex = step.latex ? '<div class="formula-derivation-math">' + renderKatex(step.latex, true) + "</div>" : "";
      return [
        '<li class="formula-derivation-step">',
        '  <div class="formula-derivation-step-head">',
        '    <span class="formula-derivation-step-num" aria-hidden="true">' + (index + 1) + "</span>",
        "    <h3>" + escapeHtml(step.title || "步驟 " + (index + 1)) + "</h3>",
        "  </div>",
        body,
        latex,
        "</li>"
      ].join("");
    }).join("");
    if (derivation.result) {
      result.hidden = false;
      result.innerHTML = '<p class="formula-derivation-result-label">整理後結果</p><div class="formula-derivation-math is-result">' + renderKatex(derivation.result, true) + "</div>";
    } else {
      result.hidden = true;
      result.innerHTML = "";
    }
    note.innerHTML = derivation.note ? renderInlineMath(derivation.note) : "";
    note.hidden = !derivation.note;
    modal.hidden = false;
    document.body.classList.add("formula-derivation-open");
    const dialog = modal.querySelector(".formula-derivation-dialog");
    if (dialog) {
      dialog.scrollTop = 0;
      dialog.focus({ preventScroll: true });
    }
    return true;
  }

  function updateFormulaDerivationBack() {
    if (!formulaDerivationModal) {
      return;
    }
    const button = formulaDerivationModal.querySelector("[data-formula-derivation-back]");
    if (button) {
      button.hidden = formulaDerivationHistory.length === 0;
    }
  }

  function openFormulaDerivation(entryId, trigger, options) {
    const opts = options || {};
    const modal = ensureFormulaDerivationModal();
    if (!opts.fromReference) {
      formulaDerivationReturnFocus = trigger || document.activeElement;
      formulaDerivationHistory = [];
    } else if (formulaDerivationCurrentId) {
      const dialog = modal.querySelector(".formula-derivation-dialog");
      formulaDerivationHistory.push({
        id: formulaDerivationCurrentId,
        scrollTop: dialog ? dialog.scrollTop : 0
      });
    }
    if (!renderFormulaDerivation(entryId)) {
      if (opts.fromReference && formulaDerivationHistory.length) {
        formulaDerivationHistory.pop();
      }
      return false;
    }
    formulaDerivationCurrentId = String(entryId);
    updateFormulaDerivationBack();
    return true;
  }

  function goBackFormulaDerivation() {
    const previous = formulaDerivationHistory.pop();
    if (!previous) {
      return;
    }
    if (!renderFormulaDerivation(previous.id)) {
      return;
    }
    formulaDerivationCurrentId = previous.id;
    updateFormulaDerivationBack();
    const dialog = formulaDerivationModal ? formulaDerivationModal.querySelector(".formula-derivation-dialog") : null;
    if (dialog && typeof previous.scrollTop === "number") {
      dialog.scrollTop = previous.scrollTop;
    }
  }

  function closeFormulaDerivation() {
    if (!formulaDerivationModal || formulaDerivationModal.hidden) {
      return;
    }
    formulaDerivationModal.hidden = true;
    document.body.classList.remove("formula-derivation-open");
    formulaDerivationHistory = [];
    formulaDerivationCurrentId = "";
    updateFormulaDerivationBack();
    const target = formulaDerivationReturnFocus;
    formulaDerivationReturnFocus = null;
    if (target && document.body.contains(target) && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }

  function renderFormulaVariableSymbol(symbol) {
    const text = String(symbol || "");
    if (/[\\_^]/.test(text) || /^[A-Za-z]+$/.test(text)) {
      return renderKatex(text, false);
    }
    return escapeHtml(text);
  }

  function renderFormulaLibrary(library) {
    const categories = (library && Array.isArray(library.categories) ? library.categories : []).slice().sort(function (a, b) {
      return (a.order || 0) - (b.order || 0);
    });
    return categories.map(function (category) {
      const entries = Array.isArray(category.entries) ? category.entries : [];
      return [
        '<section class="formula-library-group" id="formula-category-' + escapeHtml(category.id) + '">',
        '  <div class="formula-library-head">',
        "    <div>",
        "      <h3>" + escapeHtml(category.title) + "</h3>",
        category.description ? "      <p>" + escapeHtml(category.description) + "</p>" : "",
        "    </div>",
        '    <span class="formula-library-count">' + entries.length + " 條</span>",
        "  </div>",
        '  <div class="ratio-table-wrap">',
        '    <table class="ratio-table formula-library-table">',
        '      <thead><tr><th scope="col">指標</th><th scope="col">公式</th><th scope="col">說明</th><th scope="col">優先級</th><th scope="col">對應章節</th></tr></thead>',
        "      <tbody>" + entries.map(function (entry) {
          const variables = Array.isArray(entry.variables) && entry.variables.length
            ? '<span class="formula-vars">' + entry.variables.map(function (variable) {
                return renderFormulaVariableSymbol(variable[0]) + "：" + escapeHtml(variable[1]);
              }).join("、") + "</span>"
            : "";
          const limitations = entry.limitations ? '<span class="formula-limit">限制：' + renderInlineMath(entry.limitations) + "</span>" : "";
          const parameters = entry.parameters ? '<span class="formula-param">參數：' + renderInlineMath(entry.parameters) + "</span>" : "";
          return [
            "<tr>",
            '<th scope="row"><span class="formula-name">' + escapeHtml(entry.name) + "</span>" + parameters + "</th>",
            '<td class="ratio-formula" data-label="公式">' + ratioFormulaMarkup(entry) + variables + "</td>",
            '<td data-label="說明">' + escapeHtml(entry.note || "") + limitations + "</td>",
            '<td data-label="優先級">' + formulaLibraryPriorityBadge(entry.priority) + "</td>",
            '<td data-label="對應章節">' + formulaLibraryChapterLink(entry) + "</td>",
            "</tr>"
          ].join("");
        }).join("") + "</tbody>",
        "    </table>",
        "  </div>",
        "</section>"
      ].join("");
    }).join("");
  }

  function renderInvestmentFormulasCard() {
    const ratioCount = investmentRatioFormulas().length;
    const optionCount = investmentOptionPriorities().length;
    const libraryCount = formulaLibraryEntryCount(investmentFormulaLibrary());
    return [
      '<a class="subject-written-cta" href="#/investment/formulas">',
      '  <div>',
      '    <p class="eyebrow">投資學 · 公式與比率</p>',
      '    <strong>投資學公式總表</strong>',
      '    <span>比例分析 ' + ratioCount + " 條、核心公式 " + libraryCount + " 條與選擇權評價 " + optionCount + " 項，集中整理成獨立頁面。</span>",
      '  </div>',
      '  <span class="subject-written-cta-arrow">查看 →</span>',
      '</a>'
    ].join("");
  }

  function renderInvestmentTechnicalCard() {
    const technicalCount = formulaLibraryEntryCount(investmentTechnicalIndicators());
    return [
      '<a class="subject-written-cta" href="#/investment/technical">',
      '  <div>',
      '    <p class="eyebrow">投資學 · 技術分析</p>',
      '    <strong>技術分析 50 指標</strong>',
      '    <span>趨勢、動能、波動率與通道、成交量與資金流、支撐壓力與複合指標，共 ' + technicalCount + " 種，已整理成獨立頁面。</span>",
      '  </div>',
      '  <span class="subject-written-cta-arrow">查看 →</span>',
      '</a>'
    ].join("");
  }

  function renderStatisticsFormulasCard() {
    const count = chapterFormulaCount(statisticsChapterFormulaLibrary());
    return [
      '<a class="subject-written-cta" href="#/statistics/formulas">',
      '  <div>',
      '    <p class="eyebrow">統計學 · 公式專區</p>',
      '    <strong>統計學公式專區</strong>',
      '    <span>依 12 章、45 個學習重點整理 ' + count + " 條公式，涵蓋敘述統計、機率、抽樣、迴歸、時間序列、VaR 與績效指標，並可連回所屬章節；另有 " + statisticsExerciseList().length + " 題計算練習。</span>",
      '  </div>',
      '  <span class="subject-written-cta-arrow">查看 →</span>',
      '</a>'
    ].join("");
  }

  function renderStatisticsCoverageCard() {
    const concepts = Array.isArray(window.STATISTICS_CONCEPTS) ? window.STATISTICS_CONCEPTS : [];
    const formulas = Array.isArray(window.STATISTICS_FORMULAS) ? window.STATISTICS_FORMULAS : [];
    const links = window.STAT_QUESTION_LINKS || {};
    const conceptIds = new Set(concepts.map(function (concept) { return concept.id; }));
    const linkedConceptIds = new Set();
    let referenceCount = 0;
    Object.keys(links).forEach(function (questionId) {
      (Array.isArray(links[questionId]) ? links[questionId] : []).forEach(function (ref) {
        if (ref && conceptIds.has(ref.conceptId)) {
          linkedConceptIds.add(ref.conceptId);
          referenceCount += 1;
        }
      });
    });
    const missingConcepts = concepts.filter(function (concept) { return !linkedConceptIds.has(concept.id); });
    const missingFormulas = formulas.filter(function (formula) { return !linkedConceptIds.has(formula.conceptId); });
    const coveredFormulas = formulas.length - missingFormulas.length;
    const exercises = statisticsExerciseList();
    const exerciseFormulaIds = new Set(exercises.map(function (exercise) { return exercise.formulaId; }));
    const zeroQuestionFormulasWithExercise = missingFormulas.filter(function (formula) { return exerciseFormulaIds.has(formula.id); });
    const conceptPercent = concepts.length ? Math.round((linkedConceptIds.size / concepts.length) * 100) : 0;
    return [
      '<section class="stat-coverage" id="stat-coverage">',
      '  <div class="stat-chapter-links-head">',
      '    <div>',
      '      <p class="eyebrow">知識覆蓋率 · P0 / P1</p>',
      '      <h2>概念、考古題與計算練習</h2>',
      '    </div>',
      '    <span class="stat-chapter-links-count">' + conceptPercent + '%</span>',
      '  </div>',
      '  <div class="stat-coverage-grid">',
      '    <div><strong>' + linkedConceptIds.size + ' / ' + concepts.length + '</strong><span>概念有直接考古題</span></div>',
      '    <div><strong>' + Object.keys(links).length + '</strong><span>已人工確認題目</span></div>',
      '    <div><strong>' + referenceCount + '</strong><span>概念—題目關聯數</span></div>',
      '    <div><strong>' + coveredFormulas + ' / ' + formulas.length + '</strong><span>公式所屬概念有題目</span></div>',
      '    <div><strong>' + exerciseFormulaIds.size + ' / ' + formulas.length + '</strong><span>公式有專屬計算練習</span></div>',
      '    <div><strong>' + zeroQuestionFormulasWithExercise.length + ' / ' + missingFormulas.length + '</strong><span>零題目公式已補練習</span></div>',
      '  </div>',
      '  <p class="stat-chapter-links-note">以人工確認的考古題關聯與本站自編練習計算；暫無直接題目的概念不代表教材缺失，會列在下方向上補齊。</p>',
      missingConcepts.length
        ? '  <details class="stat-coverage-missing"><summary>查看 ' + missingConcepts.length + ' 個待補直接題目的概念</summary><ul>' + missingConcepts.map(function (concept) { return '<li>' + escapeHtml(concept.title) + '</li>'; }).join('') + '</ul></details>'
        : '',
      missingFormulas.length
        ? '  <details class="stat-coverage-missing"><summary>查看 ' + missingFormulas.length + ' 條所屬概念尚無官方考古題的公式</summary><ul>' + missingFormulas.map(function (formula) { return '<li>' + escapeHtml(formula.name) + (exerciseFormulaIds.has(formula.id) ? '（已有計算練習）' : '') + '</li>'; }).join('') + '</ul></details>'
        : '',
      '  <div class="stat-coverage-actions"><a class="btn btn-primary" href="#/statistics/practice">前往 ' + exercises.length + ' 題計算練習 →</a></div>',
      '</section>'
    ].join("");
  }

  function renderInvestmentFormulasPage() {
    const ratioCount = investmentRatioFormulas().length;
    const optionCount = investmentOptionPriorities().length;
    const coreLibraryCount = formulaLibraryEntryCount(investmentFormulaLibrary());
    return [
      '<div class="page subject-investment">',
      renderPageHead("投資學 · 公式與比率", "投資學公式總表", "比例分析 " + ratioCount + " 條、核心公式 " + coreLibraryCount + " 條與選擇權評價 " + optionCount + " 項集中在一頁；技術分析 50 指標另設獨立頁面，公式與對應章節共用同一份資料。"),
      ratioCount ? renderInvestmentRatioOverview() : "",
      '<section class="formula-library-block" id="formula-library">',
      '  <div class="section-heading">',
      "    <div>",
      '      <p class="eyebrow">核心公式</p>',
      "      <h2>投資學核心公式庫</h2>",
      "      <p>依貨幣時間價值、投資報酬與風險、投資組合、資產定價、股票評價、債券分析、衍生性商品、風險管理、績效評估與資本結構分類；優先級 A 為基礎常考，B 為第二階段補強。</p>",
      "    </div>",
      "  </div>",
      coreLibraryCount ? renderFormulaLibrary(investmentFormulaLibrary()) : "",
      "</section>",
      optionCount ? renderOptionPrioritySection() : "",
      '  <div class="chapter-actions">',
      '    <a class="btn" href="#/investment/chapter-formulas">各章公式專區 →</a>',
      '    <a class="btn" href="#/investment/technical">技術分析 50 指標 →</a>',
      '    <a class="btn" href="#/subject/investment">← 回投資學</a>',
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderInvestmentTechnicalPage() {
    const technicalCount = formulaLibraryEntryCount(investmentTechnicalIndicators());
    return [
      '<div class="page subject-investment">',
      renderPageHead("投資學 · 技術分析", "技術分析 50 指標", "依趨勢、動能、波動率與通道、成交量與資金流、支撐壓力與複合指標分類，共 " + technicalCount + " 種；公式以一般股票日線資料為基礎，參數與平滑方式可能因軟體而異。"),
      '<section class="formula-library-block" id="technical-indicators">',
      '  <div class="section-heading">',
      "    <div>",
      '      <p class="eyebrow">技術分析</p>',
      "      <h2>技術分析 50 指標</h2>",
      "      <p>以下指標與對應章節共用同一份資料；技術指標是輔助判斷工具，不宜單獨作為買賣決策依據。</p>",
      "    </div>",
      "  </div>",
      technicalCount ? renderFormulaLibrary(investmentTechnicalIndicators()) : "",
      "</section>",
      '  <div class="chapter-actions">',
      '    <a class="btn" href="#/investment/formulas">← 回公式總表</a>',
      '    <a class="btn" href="#/subject/investment">← 回投資學</a>',
      "  </div>",
      "</div>"
    ].join("");
  }

  /* ----------------------------- past exam practice ----------------------------- */

  function comparePracticeSessionsDesc(a, b) {
    return (b.year - a.year) || (b.session - a.session);
  }

  const EXAM_TOPIC_LIMIT = 50;
  const EXAM_TOPICS = [
    { id: "interest-rate", label: "利率", terms: ["利率", "利息", "貼現率"] },
    { id: "fx", label: "外匯", terms: ["外匯", "匯率", "即期匯率", "遠期匯率", "換匯"] },
    { id: "inflation", label: "通膨", terms: ["通膨", "通貨膨脹", "物價上漲", "消費者物價", "cpi"] },
    { id: "monetary-policy", label: "貨幣政策", terms: ["貨幣政策", "央行", "中央銀行", "公開市場操作", "重貼現", "存款準備率", "準備金"] },
    { id: "money-supply", label: "貨幣供給", terms: ["貨幣供給", "m1", "m2", "貨幣乘數", "準備貨幣"] },
    { id: "fiscal-policy", label: "財政政策", terms: ["財政政策", "政府支出", "稅收", "預算", "財政赤字"] },
    { id: "growth", label: "經濟成長", terms: ["經濟成長", "gdp", "國民生產", "景氣", "經濟成長率"] },
    { id: "unemployment", label: "失業", terms: ["失業", "就業", "勞動參與"] },
    { id: "trade", label: "國際貿易", terms: ["國際貿易", "比較利益", "關稅", "貿易障礙", "貿易順差", "貿易逆差"] },
    { id: "international-finance", label: "國際金融", terms: ["國際收支", "購買力平價", "利率平價", "國際金融"] },
    { id: "bond", label: "債券", terms: ["債券", "公司債", "公債", "票面利率"] },
    { id: "duration", label: "存續期間", terms: ["存續期間", "存續期", "duration", "macaulay", "修正存續"] },
    { id: "yield", label: "殖利率", terms: ["殖利率", "到期殖利率", "ytm", "yieldtomaturity"] },
    { id: "stock", label: "股票", terms: ["股票", "股價", "普通股", "特別股", "每股"] },
    { id: "valuation", label: "評價", terms: ["評價", "本益比", "p/e", "股利折現", "每股盈餘", "eps"] },
    { id: "capm", label: "CAPM", terms: ["capm", "資本資產定價", "sml", "證券市場線"] },
    { id: "portfolio", label: "投資組合", terms: ["投資組合", "資產配置", "分散", "效率前緣"] },
    { id: "risk", label: "風險", terms: ["風險", "標準差", "變異數", "beta", "波動"] },
    { id: "options", label: "選擇權", terms: ["選擇權", "買權", "賣權", "black-scholes", "履約價", "執行價格"] },
    { id: "futures", label: "期貨", terms: ["期貨", "遠期契約", "避險", "套利", "基差"] },
    { id: "efficient-market", label: "效率市場", terms: ["效率市場", "市場效率", "弱式", "半強式", "強式"] },
    { id: "financial-statements", label: "財務報表", terms: ["財務報表", "資產負債表", "損益表", "現金流量表", "綜合損益"] },
    { id: "revenue", label: "收入認列", terms: ["收入認列", "銷貨收入", "營業收入", "ifrs15"] },
    { id: "inventory", label: "存貨", terms: ["存貨", "先進先出", "加權平均", "成本流動"] },
    { id: "depreciation", label: "折舊", terms: ["折舊", "攤銷", "耐用年限"] },
    { id: "lease", label: "租賃", terms: ["租賃", "使用權資產", "承租人"] },
    { id: "income-tax", label: "所得稅", terms: ["所得稅", "遞延所得稅", "稅盾"] },
    { id: "cash-flow", label: "現金流量", terms: ["現金流量", "營業活動", "投資活動", "籌資活動", "自由現金流"] },
    { id: "corporate-governance", label: "公司治理", terms: ["公司治理", "董事", "監察人", "股東會", "獨立董事"] },
    { id: "insider", label: "內線交易", terms: ["內線交易", "內部人", "重大消息"] },
    { id: "securities-law", label: "證券交易法", terms: ["證券交易法", "證交法", "證券交易"] },
    { id: "offering", label: "公開收購", terms: ["公開收購", "公開說明書", "承銷", "私募"] },
    { id: "credit-risk", label: "信用風險", terms: ["信用風險", "違約", "信用評等"] },
    { id: "liquidity", label: "流動性", terms: ["流動性", "變現", "流動比率", "速動比率"] },
    { id: "derivatives", label: "衍生性商品", terms: ["衍生性商品", "衍生性金融商品", "交換", "swap"] },
    { id: "ratios", label: "財務比率", terms: ["財務比率", "roe", "roa", "周轉率", "毛利率", "淨利率"] },
    { id: "capital-budgeting", label: "資本預算", terms: ["資本預算", "npv", "irr", "還本期間", "內部報酬率"] },
    { id: "cost-accounting", label: "成本會計", terms: ["成本會計", "變動成本", "固定成本", "邊際貢獻", "損益兩平"] },
    { id: "dividend", label: "股利政策", terms: ["股利政策", "現金股利", "股票股利", "股利"] },
    { id: "behavioral", label: "行為財務", terms: ["行為財務", "過度自信", "錨定", "損失趨避"] },
    { id: "technical", label: "技術分析", terms: ["技術分析", "kd", "rsi", "移動平均", "macd"] },
    { id: "macro-models", label: "總體模型", terms: ["is-lm", "islm", "adas", "總需求", "總供給", "菲利浦曲線"] }
  ].map(function (topic) {
    return {
      id: topic.id,
      label: topic.label,
      terms: topic.terms.map(function (term) {
        return normalize(term);
      })
    };
  });
  const EXAM_TOPIC_MAP = new Map(EXAM_TOPICS.map(function (topic) {
    return [topic.id, topic];
  }));

  function examTopicText(question) {
    return normalize([
      question.stem || "",
      question.kind || "",
      Array.isArray(question.options) ? question.options.join(" ") : ""
    ].join(" "));
  }

  function questionMatchesTopic(question, topicId) {
    const topic = EXAM_TOPIC_MAP.get(topicId);
    if (!topic) {
      return true;
    }
    const text = examTopicText(question);
    return topic.terms.some(function (term) {
      return text.indexOf(term) !== -1;
    });
  }

  function rankExamTopics(questions) {
    const list = Array.isArray(questions) ? questions : [];
    const counts = new Map();
    list.forEach(function (question) {
      const text = examTopicText(question);
      EXAM_TOPICS.forEach(function (topic) {
        if (topic.terms.some(function (term) { return text.indexOf(term) !== -1; })) {
          counts.set(topic.id, (counts.get(topic.id) || 0) + 1);
        }
      });
    });
    return EXAM_TOPICS.map(function (topic) {
      return { id: topic.id, label: topic.label, count: counts.get(topic.id) || 0 };
    }).filter(function (topic) {
      return topic.count > 0;
    }).sort(function (a, b) {
      return (b.count - a.count) || a.label.localeCompare(b.label, "zh-Hant");
    });
  }

  function topicLabel(topicId) {
    const topic = EXAM_TOPIC_MAP.get(topicId);
    return topic ? topic.label : "";
  }

  function loadPracticeAnswers() {
    const answers = new Map();
    try {
      const raw = window.localStorage.getItem(PRACTICE_PROGRESS_KEY);
      if (!raw) {
        return answers;
      }
      const saved = JSON.parse(raw);
      Object.keys(saved).forEach(function (id) {
        if (typeof saved[id] === "string" && /^[A-D]$/.test(saved[id])) {
          answers.set(id, saved[id]);
        }
      });
    } catch (error) {
      /* localStorage 可能被停用；不影響本次瀏覽。 */
    }
    return answers;
  }

  function savePracticeAnswerMap(answers) {
    try {
      const saved = {};
      answers.forEach(function (value, key) {
        saved[key] = value;
      });
      window.localStorage.setItem(PRACTICE_PROGRESS_KEY, JSON.stringify(saved));
      reviewAnswerCache = null;
      return true;
    } catch (error) {
      /* localStorage 可能被停用；不影響本次瀏覽。 */
      return false;
    }
  }

  function savePracticeAnswers() {
    if (!practiceState) {
      return;
    }
    savePracticeAnswerMap(practiceState.answers);
  }

  function loadPracticeMockState() {
    if (practiceMockStateLoaded) {
      return;
    }
    practiceMockStateLoaded = true;
    try {
      const raw = window.localStorage.getItem(PRACTICE_MOCK_PROGRESS_KEY);
      if (!raw) {
        return;
      }
      const saved = JSON.parse(raw);
      if (saved && saved.answers && typeof saved.answers === "object") {
        Object.keys(saved.answers).forEach(function (key) {
          const value = saved.answers[key];
          if (typeof value === "string" && /^[A-D]$/.test(value)) {
            practiceMockAnswers.set(key, value);
          }
        });
      }
      if (saved && Array.isArray(saved.revealed)) {
        saved.revealed.forEach(function (key) {
          if (typeof key === "string") {
            practiceMockRevealed.add(key);
          }
        });
      }
    } catch (error) {
      /* localStorage 可能被停用；不影響本次瀏覽。 */
    }
  }

  function savePracticeMockState() {
    try {
      const answers = {};
      practiceMockAnswers.forEach(function (value, key) {
        answers[key] = value;
      });
      window.localStorage.setItem(PRACTICE_MOCK_PROGRESS_KEY, JSON.stringify({
        answers: answers,
        revealed: Array.from(practiceMockRevealed)
      }));
    } catch (error) {
      /* localStorage 可能被停用；不影響本次瀏覽。 */
    }
  }

  function loadPracticeOverrides() {
    const overrides = {};
    try {
      const raw = window.localStorage.getItem(PRACTICE_OVERRIDES_KEY);
      const saved = raw ? JSON.parse(raw) : null;
      if (!saved || typeof saved !== "object" || Array.isArray(saved)) {
        return overrides;
      }
      Object.keys(saved).forEach(function (questionId) {
        const entry = saved[questionId];
        if (!entry || typeof entry !== "object" || typeof entry.chapterId !== "string") {
          return;
        }
        overrides[questionId] = {
          chapterId: entry.chapterId
        };
      });
    } catch (error) {
      /* localStorage 可能被停用；不影響本次瀏覽。 */
    }
    return overrides;
  }

  function savePracticeOverrides() {
    try {
      if (Object.keys(practiceOverrides).length) {
        window.localStorage.setItem(PRACTICE_OVERRIDES_KEY, JSON.stringify(practiceOverrides));
      } else {
        window.localStorage.removeItem(PRACTICE_OVERRIDES_KEY);
      }
    } catch (error) {
      /* localStorage 可能被停用；不影響本次瀏覽。 */
    }
  }

  function contentChapterEntry(chapterId) {
    if (!chapterId || !content || !Array.isArray(content.subjects)) {
      return null;
    }
    for (let i = 0; i < content.subjects.length; i += 1) {
      const subject = content.subjects[i];
      const chapters = Array.isArray(subject.chapters) ? subject.chapters : [];
      for (let j = 0; j < chapters.length; j += 1) {
        if (chapters[j].id === chapterId) {
          return { chapter: chapters[j], subjectId: subject.id };
        }
      }
    }
    return null;
  }

  function practicePrimaryChapterId(question) {
    if (!question) {
      return "";
    }
    const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? question.sourceIds
      : (question.sourceId ? [question.sourceId] : []);
    return sourceIds[0] || "";
  }

  function practiceOriginalScope(question) {
    let original = practiceOriginalScopes.get(question);
    if (original) {
      return original;
    }
    original = {
      subject: question.subject,
      sourceId: question.sourceId,
      sourceIds: Array.isArray(question.sourceIds) ? question.sourceIds.slice() : null,
      sourceRefs: Array.isArray(question.sourceRefs)
        ? question.sourceRefs.map(function (ref) { return Object.assign({}, ref); })
        : null
    };
    practiceOriginalScopes.set(question, original);
    return original;
  }

  function validPracticeOverride(question, original) {
    const entry = practiceOverrides[question.id];
    if (!entry || typeof entry.chapterId !== "string") {
      return null;
    }
    const found = contentChapterEntry(entry.chapterId);
    if (!found || found.subjectId !== original.subject) {
      return null;
    }
    return { chapterId: entry.chapterId };
  }

  function applyPracticeQuestionOverride(question) {
    const original = practiceOriginalScope(question);
    const override = validPracticeOverride(question, original);
    if (!override) {
      question.subject = original.subject;
      if (original.sourceId === undefined) {
        delete question.sourceId;
      } else {
        question.sourceId = original.sourceId;
      }
      if (original.sourceIds) {
        question.sourceIds = original.sourceIds.slice();
      } else {
        delete question.sourceIds;
      }
      if (original.sourceRefs) {
        question.sourceRefs = original.sourceRefs.map(function (ref) { return Object.assign({}, ref); });
      } else {
        delete question.sourceRefs;
      }
      return;
    }
    const originalRefs = original.sourceRefs || [];
    const sameRef = originalRefs.find(function (ref) {
      return ref && ref.chapterId === override.chapterId;
    });
    const template = sameRef || originalRefs[0] || {};
    question.subject = original.subject;
    question.sourceId = override.chapterId;
    question.sourceIds = [override.chapterId];
    question.sourceRefs = [Object.assign({}, template, {
      chapterId: override.chapterId,
      sectionIndex: sameRef && typeof sameRef.sectionIndex === "number" ? sameRef.sectionIndex : 1
    })];
  }

  function normalizePracticeSessionFilter(value) {
    if (value === "all" || value === "" || value === null || typeof value === "undefined") {
      return "all";
    }
    const number = Number(value);
    return Number.isInteger(number) && number >= 1 && number <= 4 ? number : "all";
  }

  function practiceAvailableSessionNumbers(examType, year) {
    return Array.from(new Set(practiceSessions.filter(function (session) {
      if (examType && examType !== "all" && (session.examType || "securities") !== examType) {
        return false;
      }
      if (year && year !== "all" && Number(session.year) !== Number(year)) {
        return false;
      }
      return Number.isInteger(session.session);
    }).map(function (session) {
      return session.session;
    }))).sort(function (a, b) { return a - b; });
  }

  function practiceSessionAvailable(session, examType, year) {
    if (session === "all") {
      return true;
    }
    return practiceAvailableSessionNumbers(examType, year).indexOf(Number(session)) !== -1;
  }

  function loadPracticeFilterState() {
    try {
      const raw = window.localStorage.getItem(PRACTICE_FILTER_KEY);
      if (!raw) {
        return null;
      }
      const saved = JSON.parse(raw);
      if (!saved || typeof saved !== "object") {
        return null;
      }
      return {
        year: saved.year === "all"
          ? "all"
          : (/^\d{3}$/.test(String(saved.year || "")) ? Number(saved.year) : null),
        subject: typeof saved.subject === "string" && saved.subject ? saved.subject : "all",
        examType: saved.examType === "securities" || saved.examType === "futures" ? saved.examType : "all",
        session: normalizePracticeSessionFilter(saved.session)
      };
    } catch (error) {
      return null;
    }
  }

  function savePracticeFilterState() {
    if (!practiceState || practiceState.chapter) {
      return;
    }
    try {
      window.localStorage.setItem(PRACTICE_FILTER_KEY, JSON.stringify({
        year: practiceState.year,
        subject: practiceState.subject,
        examType: practiceState.examType || "all",
        session: practiceState.session || "all"
      }));
    } catch (error) {
      /* localStorage 可能被停用；不影響本次篩選。 */
    }
  }

  function questionChapterIds(question) {
    if (!question) {
      return [];
    }
    const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? question.sourceIds
      : (question.sourceId ? [question.sourceId] : []);
    const refIds = Array.isArray(question.sourceRefs)
      ? question.sourceRefs.map(function (ref) { return ref && ref.chapterId; }).filter(Boolean)
      : [];
    return Array.from(new Set(sourceIds.concat(refIds)));
  }

  function questionBelongsToChapter(question, chapterId) {
    return Boolean(chapterId) && questionChapterIds(question).indexOf(chapterId) !== -1;
  }

  function practiceChapterScopeChapter() {
    if (!practiceState || !practiceState.chapter) {
      return null;
    }
    return getChapter(practiceState.chapter);
  }

  function writtenChapterScopeChapter() {
    if (!writtenState || !writtenState.chapter) {
      return null;
    }
    return getChapter(writtenState.chapter);
  }

  function chapterScopeSummarySuffix(chapter) {
    return chapter ? " · 本章：" + chapterLabel(chapter) + " " + chapter.title : "";
  }

  function renderChapterScopeBar(chapter, kind) {
    if (!chapter) {
      return "";
    }
    const written = kind === "written";
    const count = written ? writtenChapterStatsFor(chapter.id).count : practiceChapterStatsFor(chapter.id).count;
    const otherHref = written
      ? "#/past-exams?chapter=" + encodeURIComponent(chapter.id)
      : "#/past-exams/written?chapter=" + encodeURIComponent(chapter.id);
    const isFuturesChapter = chapter.id.indexOf("futures-") === 0;
    const allHref = written
      ? "#/past-exams/written"
      : (isFuturesChapter ? "#/past-exams?year=all&exam=futures" : "#/past-exams?year=all&subject=all");
    const yearRange = isFuturesChapter ? "105–115" : "107–115";
    const summaryId = written ? "written-filter-summary" : "past-exam-filter-summary";
    return [
      '<div class="past-exam-chapter-scope" id="' + (written ? "written-chapter-scope" : "past-exam-chapter-scope") + '">',
      '  <div class="past-exam-chapter-scope-main">',
      '    <div class="past-exam-chapter-scope-copy">',
      '      <span class="past-exam-chapter-scope-eyebrow">本章考古題</span>',
      '      <strong>' + escapeHtml(chapterLabel(chapter) + " " + chapter.title) + '</strong>',
      '      <span>' + count + ' 題' + (written ? "申論／計算題" : "選擇題") + ' · ' + yearRange + ' 年 · 跨章節題目會重複計入</span>',
      "    </div>",
      '    <div class="past-exam-chapter-scope-actions">',
      '      <a class="past-exam-chapter-scope-link" href="' + escapeHtml(otherHref) + '" data-chapter-scope-other>' + (written ? "改看本章選擇題 →" : "改看本章申論題 →") + "</a>",
      '      <a class="past-exam-chapter-scope-link is-subtle" href="' + escapeHtml(allHref) + '" data-chapter-scope-all>' + (written ? "顯示全部申論題" : "顯示全部選擇題") + " →</a>",
      "    </div>",
      "  </div>",
      '  <div class="past-exam-filter-summary" id="' + summaryId + '">' + (written ? writtenSummaryText() : practiceSummaryHtml()) + "</div>",
      "</div>"
    ].join("");
  }

  function ensurePracticeState() {
    if (practiceState) {
      return;
    }
    loadPracticeMockState();
    const route = parseRoute();
    const requestedYear = route.query.get("year");
    const questionId = route.query.get("question") || "";
    const requestedChapter = route.query.get("chapter") || "";
    const requestedSubject = route.query.get("subject") || "";
    const requestedExamType = route.query.get("exam") || "";
    const requestedSession = route.query.get("session") || "";
    const explicitSession = requestedSession
      ? normalizePracticeSessionFilter(requestedSession)
      : "";
    const scopedChapter = requestedChapter ? getChapter(requestedChapter) : null;
    const chapterId = scopedChapter ? scopedChapter.id : "";
    const explicitSubject = requestedSubject === "all"
      ? "all"
      : (practiceSubjectMap.has(requestedSubject) ? requestedSubject : "");
    const explicitExamType = requestedExamType === "securities" || requestedExamType === "futures"
      ? requestedExamType
      : "";
    let targetYear = /^\d{3}$/.test(requestedYear || "") ? Number(requestedYear) : null;
    if (!targetYear && requestedYear !== "all") {
      const match = questionId.match(/^(\d{3})/);
      if (match) targetYear = Number(match[1]);
    }
    const years = Array.from(new Set(practiceSessions.map(function (session) {
      return session.year;
    }))).sort(function (a, b) { return b - a; });
    const latestYear = years.length ? years[0] : "all";
    const saved = loadPracticeFilterState();
    const savedYearAvailable = Boolean(saved) && (saved.year === "all" || typeof saved.year === "number") && practiceYearDataReady(saved.year);
    const targetYearAvailable = targetYear !== null && practiceYearDataReady(targetYear);
    let resolvedYear = latestYear;
    if (chapterId) {
      resolvedYear = "all";
    } else if (requestedYear === "all") {
      resolvedYear = "all";
    } else if (targetYearAvailable) {
      resolvedYear = targetYear;
    } else if (savedYearAvailable) {
      resolvedYear = saved.year;
    }
    const savedSubjectAvailable = Boolean(saved) &&
      saved.subject !== "all" &&
      practiceSubjectMap.has(saved.subject);
    const chapterSubject = chapterId && practiceSubjectMap.has(scopedChapter.subjectId)
      ? scopedChapter.subjectId
      : "all";
    practiceState = {
      chapter: chapterId,
      year: resolvedYear,
      subject: chapterId
        ? chapterSubject
        : (explicitSubject || (savedSubjectAvailable && !questionId ? saved.subject : "all")),
      examType: chapterId ? (chapterId.indexOf("futures-") === 0 ? "futures" : "securities") : (explicitExamType || (saved && saved.examType ? saved.examType : "all")),
      session: "all",
      topic: "",
      fuzzyQuery: pastFuzzyQuery,
      mode: "practice",
      index: 0,
      selected: null,
      revealed: false,
      answersOpen: false,
      answers: loadPracticeAnswers(),
      browsePage: 0,
      browseRevealed: new Set(),
      browseAll: false,
      scoreOpen: false,
      wrongOnly: false,
      wrongPreviousIndex: null,
      mock: null
    };
    if (practiceState.subject !== "all" && practiceState.year !== "all" &&
        !practiceSessions.some(function (session) {
          return session.year === Number(practiceState.year) && session.counts && session.counts[practiceState.subject];
        })) {
      practiceState.subject = "all";
    }
    const savedSession = saved ? normalizePracticeSessionFilter(saved.session) : "all";
    if (chapterId) {
      practiceState.session = "all";
    } else if (explicitSession !== "") {
      practiceState.session = explicitSession;
    } else if (!questionId && savedSession !== "all" &&
        practiceSessionAvailable(savedSession, practiceState.examType, practiceState.year)) {
      practiceState.session = savedSession;
    }
    if (!practiceSessionAvailable(practiceState.session, practiceState.examType, practiceState.year)) {
      practiceState.session = "all";
    }
    practiceLoadCurrent(practiceFilteredQuestions());
  }

  function practiceFocusQuestion(questionId) {
    if (!practiceState || !questionId) {
      return;
    }
    const question = practiceQuestions.find(function (item) { return item.id === questionId; });
    if (!question) {
      return;
    }
    practiceState.chapter = "";
    practiceState.year = question.year;
    practiceState.subject = question.subject;
    practiceState.examType = practiceExamTypeFor(question);
    practiceState.topic = "";
    pastFuzzyQuery = "";
    practiceState.fuzzyQuery = "";
    practiceState.mode = "practice";
    practiceState.browsePage = 0;
    const questions = practiceFilteredQuestions();
    const index = questions.findIndex(function (item) { return item.id === question.id; });
    practiceState.index = index >= 0 ? index : 0;
    practiceLoadCurrent(questions);
  }

  function practiceMockCurrentSet() {
    if (!practiceState || !practiceState.mock || !practiceState.mock.active) {
      return null;
    }
    const mock = practiceState.mock;
    return mock.sets && mock.sets[mock.setIndex] ? mock.sets[mock.setIndex] : null;
  }

  function practiceMockCurrentQuestions() {
    const set = practiceMockCurrentSet();
    return set && Array.isArray(set.questions) ? set.questions : [];
  }

  function practiceMockAnswerKey(question) {
    const id = typeof question === "string" ? question : (question && question.id ? question.id : "");
    const set = practiceMockCurrentSet();
    return (set ? set.id : "mock") + "::" + id;
  }

  function practiceMockSeed(text) {
    let hash = 2166136261;
    const source = String(text || "");
    for (let index = 0; index < source.length; index += 1) {
      hash ^= source.charCodeAt(index);
      hash = Math.imul(hash, 16777619);
    }
    return hash >>> 0;
  }

  function practiceMockRandom(seed) {
    let value = seed >>> 0;
    return function () {
      value += 0x6D2B79F5;
      let t = value;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function practiceMockShuffle(list, seed) {
    const result = list.slice();
    const random = practiceMockRandom(seed);
    for (let index = result.length - 1; index > 0; index -= 1) {
      const swap = Math.floor(random() * (index + 1));
      const temp = result[index];
      result[index] = result[swap];
      result[swap] = temp;
    }
    return result;
  }

  function practiceMockTypeFor(question) {
    const typeData = window.PAST_EXAM_TYPES;
    if (typeData && typeData.byQuestion && typeData.byQuestion[question.id]) {
      return typeData.byQuestion[question.id];
    }
    return "question:" + question.id;
  }

  function practiceBuildMockSets() {
    if (!practiceState || !practiceState.mock) {
      return;
    }
    const mock = practiceState.mock;
    const subject = mock.subject || "all";
    const pool = practiceQuestions.filter(function (question) {
      if (subject !== "all" && question.subject !== subject) {
        return false;
      }
      if (!practiceQuestionMatchesExamType(question)) {
        return false;
      }
      return Array.isArray(question.options) && question.options.length > 0 &&
        Array.isArray(question.answer) && question.answer.length > 0;
    });
    const groups = new Map();
    pool.forEach(function (question) {
      const typeId = practiceMockTypeFor(question);
      if (!groups.has(typeId)) {
        groups.set(typeId, []);
      }
      groups.get(typeId).push(question);
    });
    const typeEntries = Array.from(groups.entries()).sort(function (left, right) {
      return String(left[0]).localeCompare(String(right[0]), "en", { numeric: true });
    });
    const size = 35;
    const maxSets = 20;
    const availableTypes = typeEntries.length;
    const setCount = Math.max(1, Math.min(maxSets, Math.floor(availableTypes / size)));
    const seedVersion = mock.seedVersion || 0;
    const shuffledTypes = practiceMockShuffle(typeEntries, practiceMockSeed("mock-v3:" + subject + ":" + seedVersion));
    const selectedTypes = shuffledTypes.slice(0, setCount * size);
    const selectedQuestions = selectedTypes.map(function (entry) {
      const typeId = entry[0];
      const questions = entry[1].slice().sort(function (left, right) {
        return String(left.id).localeCompare(String(right.id), "en", { numeric: true });
      });
      const random = practiceMockRandom(practiceMockSeed("rep-v3:" + typeId + ":" + seedVersion));
      const pick = Math.min(questions.length - 1, Math.floor(random() * questions.length));
      return questions[pick];
    });
    const sets = [];
    for (let index = 0; index < setCount; index += 1) {
      let questions = selectedQuestions.slice(index * size, (index + 1) * size);
      if (!questions.length) {
        break;
      }
      questions = questions.sort(function (left, right) {
        return String(left.id).localeCompare(String(right.id), "en", { numeric: true });
      });
      sets.push({
        id: "mock-v3-" + subject + "-" + seedVersion + "-" + (index + 1),
        label: "模擬考第 " + (index + 1) + " 場",
        index: index,
        questions: questions,
        idSet: new Set(questions.map(function (question) { return question.id; }))
      });
    }
    mock.sets = sets;
    mock.setIndex = 0;
    mock.setId = sets.length ? sets[0].id : "";
    mock.typeCount = availableTypes;
    mock.setCount = sets.length;
    mock.typeLimited = availableTypes < maxSets * size;
  }

  function practiceExamTypeFor(question) {
    if (!question) {
      return "";
    }
    const session = practiceSessionMap.get(question.sessionId);
    if (session && session.examType) {
      return session.examType;
    }
    return String(question.subject || "").indexOf("futures-") === 0 ? "futures" : "securities";
  }

  function practiceQuestionMatchesExamType(question) {
    if (!practiceState || !practiceState.examType || practiceState.examType === "all") {
      return true;
    }
    return practiceExamTypeFor(question) === practiceState.examType;
  }

  function practiceExamTypeLabel() {
    if (!practiceState || practiceState.examType === "securities") {
      return "證券投資分析人員";
    }
    if (practiceState.examType === "futures") {
      return "期貨交易分析人員";
    }
    return "全部考試";
  }

  function practiceScopeQuestions() {
    if (!practiceState) {
      return [];
    }
    if (practiceState.mock && practiceState.mock.active) {
      return practiceMockCurrentQuestions();
    }
    return practiceQuestions.filter(function (question) {
      if (practiceState.chapter && !questionBelongsToChapter(question, practiceState.chapter)) {
        return false;
      }
      if (practiceState.year !== "all" && question.year !== practiceState.year) {
        return false;
      }
      if (practiceState.session !== "all" && Number(question.session) !== Number(practiceState.session)) {
        return false;
      }
      if (practiceState.subject !== "all" && question.subject !== practiceState.subject) {
        return false;
      }
      if (!practiceQuestionMatchesExamType(question)) {
        return false;
      }
      if (practiceState.topic && !questionMatchesTopic(question, practiceState.topic)) {
        return false;
      }
      return true;
    });
  }

  function practiceFilteredQuestions() {
    const scope = practiceScopeQuestions();
    if (!practiceState || !practiceState.wrongOnly) {
      return scope;
    }
    return practiceWrongQuestions(scope);
  }

  function practiceVisibleAnswer(question) {
    if (!practiceState || !question) {
      return null;
    }
    if (practiceState.mock && practiceState.mock.active) {
      return practiceMockAnswers.get(practiceMockAnswerKey(question)) || null;
    }
    if (practiceAnswersCleared && practiceClearedAnswerIds.has(question.id)) {
      return null;
    }
    return practiceState.answers.get(question.id) || null;
  }

  function practiceLoadCurrent(questions) {
    if (!practiceState) {
      return;
    }
    if (!questions.length) {
      practiceState.index = 0;
      practiceState.selected = null;
      practiceState.revealed = false;
      return;
    }
    if (practiceState.index < 0) {
      practiceState.index = 0;
    }
    if (practiceState.index >= questions.length) {
      practiceState.index = questions.length - 1;
    }
    const question = questions[practiceState.index];
    const answer = practiceVisibleAnswer(question);
    practiceState.selected = answer;
    if (practiceState.mock && practiceState.mock.active) {
      practiceState.revealed = practiceState.answersOpen ||
        practiceMockRevealed.has(practiceMockAnswerKey(question));
    } else {
      practiceState.revealed = Boolean(answer) || practiceState.answersOpen;
    }
  }

  function practiceResetCursor(questions) {
    if (!practiceState) {
      return;
    }
    const wasWrongOnly = practiceState.wrongOnly;
    practiceState.wrongOnly = false;
    practiceState.wrongPreviousIndex = null;
    const list = wasWrongOnly ? practiceScopeQuestions() : (Array.isArray(questions) ? questions : practiceScopeQuestions());
    practiceState.index = 0;
    practiceState.browsePage = 0;
    practiceLoadCurrent(list);
  }

  function practiceIsCorrect(question, selected) {
    return Boolean(question && selected && question.answer.indexOf(selected) !== -1);
  }

  function practiceAnswerText(answer) {
    const letters = Array.isArray(answer) ? answer : [];
    if (letters.length >= 4) {
      return "官方公告：A–D 均給分";
    }
    if (letters.length > 1) {
      return "官方接受：" + letters.join("、");
    }
    return "官方答案：" + (letters[0] || "—");
  }

  function practiceScore(questions) {
    let answered = 0;
    let correct = 0;
    questions.forEach(function (question) {
      const answer = practiceVisibleAnswer(question);
      if (answer) {
        answered += 1;
        if (practiceIsCorrect(question, answer)) {
          correct += 1;
        }
      }
    });
    return { answered: answered, correct: correct, wrong: answered - correct };
  }

  function practiceWrongQuestions(questions) {
    return (questions || []).filter(function (question) {
      const answer = practiceVisibleAnswer(question);
      return Boolean(answer) && !practiceIsCorrect(question, answer);
    });
  }

  function practiceScoreHtml(score, total) {
    const wrong = score.wrong || 0;
    const canOpen = Boolean(practiceState && practiceState.mode === "practice" && wrong > 0);
    const wrongMarkup = canOpen
      ? '<button class="past-exam-score-wrong' + (practiceState.wrongOnly ? " is-active" : "") + '" type="button" data-practice-wrong-open title="查看答錯題目">答錯 <strong>' + wrong + "</strong></button>"
      : "答錯 <strong>" + wrong + "</strong>";
    return "已答 <strong>" + score.answered + "</strong> / " + total + " · 答對 <strong>" + score.correct + "</strong> · " + wrongMarkup;
  }

  function practiceOpenWrongOnly() {
    if (!practiceState || practiceState.mode !== "practice" || practiceState.wrongOnly) {
      return;
    }
    const scope = practiceScopeQuestions();
    const wrong = practiceWrongQuestions(scope);
    if (!wrong.length) {
      toast("目前沒有答錯題目");
      return;
    }
    const currentQuestion = scope[practiceState.index];
    const currentWrongIndex = currentQuestion
      ? wrong.findIndex(function (question) { return question.id === currentQuestion.id; })
      : -1;
    practiceState.wrongOnly = true;
    practiceState.wrongPreviousIndex = practiceState.index;
    practiceMockClearSearch();
    practiceState.index = currentWrongIndex >= 0 ? currentWrongIndex : 0;
    practiceLoadCurrent(practiceFilteredQuestions());
    renderPracticeSidebar();
    practiceRefreshPanel(true);
    if (window.matchMedia("(max-width: 900px)").matches) {
      const target = document.getElementById("past-exam-search-results-panel");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function practiceCloseWrongOnly() {
    if (!practiceState || !practiceState.wrongOnly) {
      return;
    }
    const scope = practiceScopeQuestions();
    const previousIndex = practiceState.wrongPreviousIndex;
    practiceState.wrongOnly = false;
    practiceState.wrongPreviousIndex = null;
    practiceState.index = Number.isInteger(previousIndex)
      ? Math.min(Math.max(previousIndex, 0), Math.max(0, scope.length - 1))
      : 0;
    practiceLoadCurrent(practiceFilteredQuestions());
    renderPracticeSidebar();
    practiceRefreshPanel(true);
    if (window.matchMedia("(max-width: 900px)").matches) {
      practiceScrollToPanel();
    }
  }

  function practiceRecordAnswer(question, letter) {
    if (!practiceState || !question || !letter) {
      return;
    }
    if (practiceState.mock && practiceState.mock.active) {
      practiceMockAnswers.set(practiceMockAnswerKey(question), letter);
      savePracticeMockState();
    } else {
      practiceState.answers.set(question.id, letter);
      practiceClearedAnswerIds.delete(question.id);
      savePracticeAnswers();
    }
    practiceState.selected = letter;
    practiceRefreshSidebarAnsweredState();
    practiceRefreshSummary();
  }

  function practiceQuickAnswer(letter) {
    if (!practiceState || practiceState.mode !== "practice" || (practiceState.revealed && !practiceState.wrongOnly)) {
      return false;
    }
    if (!document.getElementById("past-exam-panel")) {
      return false;
    }
    const questions = practiceFilteredQuestions();
    const question = questions[practiceState.index];
    if (!question || !Array.isArray(question.options)) {
      return false;
    }
    const optionIndex = "ABCD".indexOf(letter);
    if (optionIndex < 0 || optionIndex >= question.options.length) {
      return false;
    }
    const wasCorrect = practiceIsCorrect(question, letter);
    practiceRecordAnswer(question, letter);
    const searchResults = practiceSearchResultQuestions();
    if (searchResults.length) {
      const resultIndex = searchResults.findIndex(function (item) { return item.id === question.id; });
      if (resultIndex >= 0 && resultIndex < searchResults.length - 1) {
        const nextQuestion = searchResults[resultIndex + 1];
        const nextQuestions = practiceFilteredQuestions();
        const nextIndex = nextQuestions.findIndex(function (item) { return item.id === nextQuestion.id; });
        if (nextIndex >= 0) {
          practiceState.index = nextIndex;
          practiceLoadCurrent(nextQuestions);
          practiceRefreshPanel();
          return true;
        }
      }
      practiceRefreshPanel();
      toast("已完成搜尋結果最後一題");
      return true;
    }
    if (practiceState.wrongOnly) {
      const nextQuestions = practiceFilteredQuestions();
      if (!nextQuestions.length) {
        practiceState.index = 0;
        practiceLoadCurrent(nextQuestions);
        practiceRefreshPanel();
        toast("已完成本場最後一題");
        return true;
      }
      let nextIndex = practiceState.index;
      if (!wasCorrect) {
        nextIndex += 1;
      }
      if (nextIndex >= nextQuestions.length) {
        nextIndex = nextQuestions.length - 1;
        toast("已完成本場最後一題");
      }
      practiceState.index = nextIndex;
      practiceLoadCurrent(nextQuestions);
      practiceRefreshPanel();
      return true;
    }
    if (practiceState.index < questions.length - 1) {
      practiceState.index += 1;
      practiceLoadCurrent(questions);
      practiceRefreshPanel();
    } else {
      practiceRefreshPanel();
      toast("已完成本場最後一題");
    }
    return true;
  }

  function practiceStepQuestion(delta) {
    if (!practiceState || practiceState.mode !== "practice") {
      return false;
    }
    if (!document.getElementById("past-exam-panel")) {
      return false;
    }
    const questions = practiceFilteredQuestions();
    if (!questions.length) {
      return false;
    }
    const searchResults = practiceSearchResultQuestions();
    if (searchResults.length) {
      const current = questions[practiceState.index];
      let resultIndex = current
        ? searchResults.findIndex(function (question) { return question.id === current.id; })
        : -1;
      if (resultIndex === -1) {
        resultIndex = delta > 0 ? -1 : searchResults.length;
      }
      const nextResultIndex = resultIndex + delta;
      if (nextResultIndex < 0 || nextResultIndex >= searchResults.length) {
        return true;
      }
      const nextQuestionId = searchResults[nextResultIndex].id;
      const nextIndex = questions.findIndex(function (question) { return question.id === nextQuestionId; });
      if (nextIndex === -1) {
        return true;
      }
      practiceState.index = nextIndex;
      practiceLoadCurrent(questions);
      practiceRefreshPanel();
      practiceRevealActiveSidebarItem();
      return true;
    }
    const nextIndex = practiceState.index + delta;
    if (nextIndex < 0 || nextIndex >= questions.length) {
      return true;
    }
    practiceState.index = nextIndex;
    practiceLoadCurrent(questions);
    practiceRefreshPanel();
    practiceRevealActiveSidebarItem();
    return true;
  }

  function practiceSubjectBadge(subject) {
    const label = subject && (subject.short || subject.name) ? (subject.short || subject.name) : "題目";
    const colorClass = subject && subject.colorClass ? subject.colorClass : "";
    return '<span class="past-exam-badge ' + escapeHtml(colorClass) + '">' + escapeHtml(label) + "</span>";
  }

  function practiceChapterStatsFor(chapterId) {
    return practiceChapterStats.get(chapterId) || { count: 0, sessions: new Map() };
  }

  function practiceSubjectQuestionCount(subjectId) {
    return practiceSubjectQuestionTotals.get(subjectId) || 0;
  }

  function writtenChapterStatsFor(chapterId) {
    return writtenChapterStats.get(chapterId) || { count: 0, sessions: new Map() };
  }

  function writtenSubjectQuestionCount(subjectId) {
    return writtenSubjectQuestionTotals.get(subjectId) || 0;
  }

  function practicePercentText(count, total) {
    if (!total) {
      return "0.0%";
    }
    return (Math.round((count / total) * 1000) / 10).toFixed(1) + "%";
  }

  function practiceChapterSessionEntries(chapterId) {
    const stats = practiceChapterStatsFor(chapterId);
    return Array.from(stats.sessions.entries()).map(function (entry) {
      return {
        session: practiceSessionMap.get(entry[0]) || { id: entry[0], label: entry[0] },
        count: entry[1]
      };
    }).sort(function (a, b) {
      return comparePracticeSessionsDesc(a.session, b.session);
    });
  }

  function renderPracticeQuestionOrigin(question, session) {
    const sourceIds = question && Array.isArray(question.sourceIds) && question.sourceIds.length
      ? Array.from(new Set(question.sourceIds))
      : (question && question.sourceId ? [question.sourceId] : []);
    const chapters = sourceIds.map(getChapter).filter(Boolean);
    const sessionLabel = session && session.label ? session.label : (question.year + " 年第 " + question.session + " 次");
    if (!chapters.length) {
      return '<div class="past-exam-origin is-unclassified"><span class="past-exam-origin-label">出處</span><span>未分類</span><span class="past-exam-origin-meta">' + escapeHtml(sessionLabel) + "</span></div>";
    }
    const event = question && question.eventId ? macroCurrentEventMap.get(question.eventId) : null;
    return [
      '<div class="past-exam-origin">',
      '  <span class="past-exam-origin-label">出處</span>',
      chapters.map(function (chapter) {
        return '<a href="#/chapter/' + escapeHtml(chapter.id) + '">' + escapeHtml(chapterLabel(chapter)) + " " + escapeHtml(chapter.title) + "</a>";
      }).join('<span class="past-exam-origin-sep">、</span>'),
      event ? '  <a class="past-exam-origin-current" href="#/macro-current?event=' + escapeHtml(event.id) + '">時事：' + escapeHtml(event.title) + "</a>" : "",
      '  <span class="past-exam-origin-meta">' + escapeHtml(sessionLabel) + "</span>",
      "</div>"
    ].join("");
  }

  function renderChapterExamStats(chapter, subject) {
    if (subject.id === "statistics") {
      return '<div class="chapter-exam-stats"><span class="chapter-exam-stat">共同基礎科目</span></div>';
    }
    const choiceStats = practiceChapterStatsFor(chapter.id);
    const writtenStats = writtenChapterStatsFor(chapter.id);
    const choiceTotal = practiceSubjectQuestionCount(subject.id);
    const writtenTotal = writtenSubjectQuestionCount(subject.id);
    const choiceRate = practicePercentText(choiceStats.count, choiceTotal);
    const writtenRate = practicePercentText(writtenStats.count, writtenTotal);
    const yearRange = String(subject.id).indexOf("futures-") === 0 ? "105–115" : "107–115";
    const title = yearRange + " 年：選擇題 " + choiceStats.count + " 題（" + choiceRate + "）、申論題 " + writtenStats.count + " 題（" + writtenRate + "）；跨章節題目會重複計入各章。";
    return [
      '<div class="chapter-exam-stats" title="' + escapeHtml(title) + '">',
      '  <span class="chapter-exam-stat">選擇題 <strong class="exam-count">' + choiceStats.count + '</strong> 題 頻率 <strong class="exam-rate">' + choiceRate + "</strong></span>",
      '  <span class="chapter-exam-stat">申論題 <strong class="exam-count">' + writtenStats.count + '</strong> 題 頻率 <strong class="exam-rate">' + writtenRate + "</strong></span>",
      "</div>"
    ].join("");
  }

  function renderSubjectExamSourceBlock(subject) {
    const choiceCount = practiceSubjectQuestionCount(subject.id);
    const writtenCount = writtenSubjectQuestionCount(subject.id);
    if (!choiceCount && !writtenCount) {
      return "";
    }
    const isFutures = String(subject.id).indexOf("futures-") === 0;
    const yearRange = isFutures ? "105–115" : "107–115";
    const choiceHref = isFutures
      ? "#/past-exams?year=all&exam=futures&subject=" + encodeURIComponent(subject.id)
      : "#/past-exams?year=all&subject=" + encodeURIComponent(subject.id);
    const writtenHref = "#/past-exams/written?subject=" + encodeURIComponent(subject.id);
    const topChapters = subject.chapters.map(function (chapter) {
      return { chapter: chapter, count: practiceChapterStatsFor(chapter.id).count };
    }).filter(function (entry) {
      return entry.count > 0;
    }).sort(function (a, b) {
      return b.count - a.count;
    }).slice(0, 6);
    const chapterLinks = topChapters.map(function (entry) {
      return '<a href="#/chapter/' + encodeURIComponent(entry.chapter.id) + '">' + escapeHtml(chapterLabel(entry.chapter) + " " + entry.chapter.title) + "</a> " + entry.count + " 題";
    }).join("、");
    return [
      '<section class="chapter-exam-sources subject-exam-sources" id="subject-exam-sources" aria-labelledby="subject-exam-sources-heading">',
      '  <div class="chapter-exam-sources-head">',
      "    <div>",
      '      <p class="eyebrow">考古題出處</p>',
      '      <h2 id="subject-exam-sources-heading">本科考古題</h2>',
      "    </div>",
      '    <div class="chapter-exam-totals">',
      '      <a class="chapter-exam-total" href="' + escapeHtml(choiceHref) + '" title="在考古題練習庫查看本科 ' + choiceCount + ' 題選擇題" aria-label="在考古題練習庫查看本科 ' + choiceCount + ' 題選擇題"><strong>' + choiceCount + '</strong><span>選擇題 · ' + yearRange + ' <span class="chapter-exam-total-arrow" aria-hidden="true">→</span></span></a>',
      writtenCount
        ? '      <a class="chapter-exam-total" href="' + escapeHtml(writtenHref) + '" title="在考古題練習庫查看本科 ' + writtenCount + ' 題申論／計算題" aria-label="在考古題練習庫查看本科 ' + writtenCount + ' 題申論／計算題"><strong>' + writtenCount + '</strong><span>申論題 · ' + yearRange + ' <span class="chapter-exam-total-arrow" aria-hidden="true">→</span></span></a>'
        : "",
      "    </div>",
      "  </div>",
      '  <p class="chapter-exam-note">' + yearRange + ' 年選擇題依章節分布列出題數，點章節可查看該章題目與逐選項解析；跨章節題目會重複計入。</p>',
      topChapters.length ? '  <p class="chapter-exam-note">章節分布：' + chapterLinks + "。</p>" : "",
      '  <a class="text-link" href="' + escapeHtml(choiceHref) + '">前往本科考古題 →</a>',
      "</section>"
    ].join("");
  }

  function renderChapterExamSourceBlock(chapter) {
    if (chapter.subjectId === "statistics") {
      return "";
    }
    const choiceStats = practiceChapterStatsFor(chapter.id);
    const writtenStats = writtenChapterStatsFor(chapter.id);
    const choiceRate = practicePercentText(choiceStats.count, practiceSubjectQuestionCount(chapter.subjectId));
    const writtenRate = practicePercentText(writtenStats.count, writtenSubjectQuestionCount(chapter.subjectId));
    const chapterQuery = encodeURIComponent(chapter.id);
    const choiceHref = "#/past-exams?chapter=" + chapterQuery;
    const writtenHref = "#/past-exams/written?chapter=" + chapterQuery;
    const lawData = chapter.subjectId === "law" ? getLawArticleData(chapter.id) : null;
    const lawOfficial = lawData && Array.isArray(lawData.official) ? lawData.official : [];
    const yearRange = String(chapter.subjectId).indexOf("futures-") === 0 ? "105–115" : "107–115";
    const examNote = chapter.subjectId === "law"
      ? "以 " + yearRange + " 年選擇題與計算／申論題的章節出處統計；頻率分別以該科選擇題數與申論題數為分母；跨章節題目會重複計入各章。點選右側題數可直接在考古題練習庫查看本章題目；選擇題已依條號列在下方「" + (lawOfficial.length ? "法條與考古題" : "本章考古題") + "」，可直接展開題目與完整參考解答。"
      : "以 " + yearRange + " 年選擇題與計算／申論題的章節出處統計；頻率分別以該科選擇題數與申論題數為分母；跨章節題目會重複計入各章。點選右側題數可直接在考古題練習庫查看本章題目；選擇題已列於各節「相關考古題」，申論／計算題列於本章「本章申論／計算題」；題目預設收合，點選後展開，再點「完整參考解答」查看答案。";
    return [
      '<section class="chapter-exam-sources" id="chapter-exam-sources" aria-labelledby="chapter-exam-sources-heading">',
      '  <div class="chapter-exam-sources-head">',
      "    <div>",
      '      <p class="eyebrow">考古題出處</p>',
      '      <h2 id="chapter-exam-sources-heading">本章出題紀錄</h2>',
      "    </div>",
      '    <div class="chapter-exam-totals">',
      '      <a class="chapter-exam-total" href="' + escapeHtml(choiceHref) + '" title="在考古題練習庫查看本章 ' + choiceStats.count + ' 題選擇題" aria-label="在考古題練習庫查看本章 ' + choiceStats.count + ' 題選擇題"><strong>' + choiceStats.count + '</strong><span>選擇題 · ' + choiceRate + ' <span class="chapter-exam-total-arrow" aria-hidden="true">→</span></span></a>',
      '      <a class="chapter-exam-total" href="' + escapeHtml(writtenHref) + '" title="在考古題練習庫查看本章 ' + writtenStats.count + ' 題申論／計算題" aria-label="在考古題練習庫查看本章 ' + writtenStats.count + ' 題申論／計算題"><strong>' + writtenStats.count + '</strong><span>申論題 · ' + writtenRate + ' <span class="chapter-exam-total-arrow" aria-hidden="true">→</span></span></a>',
      "    </div>",
      "  </div>",
      '  <p class="chapter-exam-note">' + escapeHtml(examNote) + "</p>",
      '  <a class="text-link" href="#/past-exams">前往考古題練習庫 →</a>',
      "</section>"
    ].join("");
  }

  function practiceSummaryText() {
    if (practiceState && practiceState.mock && practiceState.mock.active) {
      const mock = practiceState.mock;
      const total = practiceMockCurrentQuestions().length;
      const searchCount = pastFuzzyQuery.trim() ? (pastFuzzyState.total || 0) : total;
      const subject = practiceState.subject === "all" ? null : practiceSubjectMap.get(practiceState.subject);
      const subjectLabel = subject ? (subject.short || subject.name) : "全部科目";
      return '<span id="past-exam-search-status" role="status" aria-live="polite"><strong>' + searchCount + "</strong>/" + total + "</span> 題 · 模擬考第 " + (mock.setIndex + 1) + " 場 · " + escapeHtml(subjectLabel);
    }
    const questions = practiceScopeQuestions();
    const sessionCount = new Set(questions.map(function (question) {
      return question.sessionId;
    })).size;
    const yearLabel = practiceState.year === "all" ? "全部年度" : practiceState.year + " 年";
    const subject = practiceState.subject === "all" ? null : practiceSubjectMap.get(practiceState.subject);
    const subjectLabel = subject ? (subject.short || subject.name) : "全部科目";
    const total = questions.length;
    const searchCount = pastFuzzyQuery.trim() ? (pastFuzzyState.total || 0) : total;
    const examSuffix = practiceState.examType !== "all" ? " · " + practiceExamTypeLabel() : "";
    const topicSuffix = practiceState.topic ? " · 題型「" + escapeHtml(topicLabel(practiceState.topic)) + "」" : "";
    const chapterSuffix = escapeHtml(chapterScopeSummarySuffix(practiceChapterScopeChapter()));
    const sessionSuffix = practiceState.session && practiceState.session !== "all" ? " · 第 " + escapeHtml(practiceState.session) + " 次" : "";
    return '<span id="past-exam-search-status" role="status" aria-live="polite"><strong>' + searchCount + "</strong>/" + total + "</span> 題 · " +
      sessionCount + " 個場次 · " + escapeHtml(yearLabel) + sessionSuffix + " · " + escapeHtml(subjectLabel) + examSuffix + topicSuffix + chapterSuffix;
  }

  function practiceSummaryHtml() {
    return practiceSummaryText();
  }

  function practiceRefreshSummary() {
    if (practiceYearLoading || practiceMockLoading) {
      return;
    }
    const target = document.getElementById("past-exam-filter-summary");
    if (target) {
      target.innerHTML = practiceSummaryHtml();
    }
  }

  function practiceYearDataReady(year) {
    if (window.PAST_EXAMS_FULL) {
      return true;
    }
    if (window.PAST_EXAMS && Array.isArray(window.PAST_EXAMS.questions) && window.PAST_EXAMS.questions.length > 1000) {
      return true;
    }
    const bundles = window.PAST_EXAMS_YEAR_BUNDLES || {};
    const years = Array.from(new Set(practiceSessions.map(function (session) {
      return session.year;
    })));
    if (year === "all") {
      return years.length > 0 && years.every(function (item) {
        return Boolean(bundles[String(item)]);
      });
    }
    return Boolean(bundles[String(year)]);
  }

  function practiceSyncFilterChips() {
    if (!practiceState) {
      return;
    }
    document.querySelectorAll("[data-practice-year]").forEach(function (button) {
      const value = button.dataset.practiceYear;
      const active = value === "all" ? practiceState.year === "all" : String(practiceState.year) === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-practice-session]").forEach(function (button) {
      const active = String(button.dataset.practiceSession) === String(practiceState.session || "all");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-practice-subject]").forEach(function (button) {
      const active = button.dataset.practiceSubject === practiceState.subject;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-practice-exam]").forEach(function (button) {
      const active = button.dataset.practiceExam === (practiceState.examType || "all");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-practice-mock-set]").forEach(function (button) {
      const active = Boolean(practiceState.mock && practiceState.mock.active) &&
        Number(button.dataset.practiceMockSet) === practiceState.mock.setIndex;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    practiceSyncTopicChips();
  }

  function practiceSetYearBusy(busy) {
    const rows = document.getElementById("past-exam-filter-rows");
    if (!rows) {
      return;
    }
    rows.classList.toggle("is-loading", busy);
    if (busy) {
      rows.setAttribute("aria-busy", "true");
    } else {
      rows.removeAttribute("aria-busy");
    }
  }

  function practiceApplyYearState() {
    practiceSyncTopic();
    practiceRefreshSessionRow();
    practiceRefreshSubjectRow();
    practiceSyncFilterChips();
    practiceRefreshTopicRow();
    practiceResetCursor(practiceFilteredQuestions());
    practiceRefreshPastSearch(true);
    practiceRefreshSummary();
    practiceRefreshPanel(true);
  }

  function practiceSessionButtonsHtml() {
    const current = practiceState ? practiceState.session || "all" : "all";
    const available = practiceState
      ? practiceAvailableSessionNumbers(practiceState.examType, practiceState.year)
      : [];
    const allActive = current === "all";
    return [
      '<button class="past-exam-chip' + (allActive ? " is-active" : "") + '" type="button" data-practice-session="all" aria-pressed="' + allActive + '">全部次別</button>'
    ].concat(available.map(function (sessionNumber) {
      const active = String(current) === String(sessionNumber);
      return '<button class="past-exam-chip' + (active ? " is-active" : "") + '" type="button" data-practice-session="' + sessionNumber + '" aria-pressed="' + active + '">第 ' + sessionNumber + " 次</button>";
    })).join("");
  }

  function practiceRefreshSessionRow() {
    if (!practiceState) {
      return;
    }
    if (!practiceSessionAvailable(practiceState.session, practiceState.examType, practiceState.year)) {
      practiceState.session = "all";
    }
    const target = document.getElementById("past-exam-session-chips");
    if (target) {
      target.innerHTML = practiceSessionButtonsHtml();
    }
    practiceSyncFilterChips();
  }

  function practiceExamTypeHasYear(examType, year) {
    if (examType === "all" || year === "all") {
      return true;
    }
    return practiceSessions.some(function (session) {
      return session.year === Number(year) && (session.examType || "securities") === examType;
    });
  }

  function practiceSetExamType(examType) {
    if (!practiceState) {
      return;
    }
    practiceState.examType = examType === "securities" || examType === "futures" ? examType : "all";
    if (practiceState.subject !== "all") {
      const subject = practiceSubjectMap.get(practiceState.subject);
      const isFutures = String(practiceState.subject).indexOf("futures-") === 0;
      if (subject && practiceState.examType !== "all" &&
          ((practiceState.examType === "futures") !== isFutures)) {
        practiceState.subject = "all";
      }
    }
    if (!practiceSessionAvailable(practiceState.session, practiceState.examType, practiceState.year)) {
      practiceState.session = "all";
    }
    if (!practiceExamTypeHasYear(practiceState.examType, practiceState.year)) {
      practiceSetYear("all");
      return;
    }
    practiceSyncTopic();
    practiceRefreshSessionRow();
    practiceRefreshSubjectRow();
    practiceRefreshTopicRow();
    practiceResetCursor(practiceFilteredQuestions());
    practiceSyncFilterChips();
    practiceRefreshPastSearch(true);
    practiceRefreshSummary();
    practiceRefreshPanel(true);
    savePracticeFilterState();
  }

  function practiceSetYear(targetYear, options) {
    if (!practiceState || practiceYearLoading) {
      return;
    }
    const target = targetYear === "all" ? "all" : Number(targetYear);
    const sameYear = String(practiceState.year) === String(target);
    if (sameYear) {
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      savePracticeFilterState();
      if (options && options.scrollToPanel) {
        practiceScrollToPanel();
      }
      return;
    }
    const previous = {
      year: practiceState.year,
      subject: practiceState.subject,
      examType: practiceState.examType,
      session: practiceState.session,
      index: practiceState.index,
      browsePage: practiceState.browsePage
    };
    try {
      window.history.replaceState(null, "", "#/past-exams?year=" + target);
    } catch (error) {
      /* file:// 或舊瀏覽器可能不允許 replaceState；不影響本次篩選。 */
    }
    practiceState.year = target;
    if (!practiceExamTypeHasYear(practiceState.examType, target)) {
      practiceState.examType = "all";
    }
    if (practiceState.subject !== "all") {
      const subjectId = practiceState.subject;
      const isFutures = String(subjectId).indexOf("futures-") === 0;
      if (practiceState.examType !== "all" &&
          ((practiceState.examType === "futures") !== isFutures)) {
        practiceState.subject = "all";
      } else if (target !== "all" && !practiceSessions.some(function (session) {
        return session.year === Number(target) && session.counts && session.counts[subjectId];
      })) {
        practiceState.subject = "all";
      }
    }
    if (!practiceSessionAvailable(practiceState.session, practiceState.examType, target)) {
      practiceState.session = "all";
    }
    practiceState.index = 0;
    practiceState.browsePage = 0;
    practiceSyncFilterChips();
    if (pastFuzzyQuery.trim()) {
      pastFuzzyState.pending = true;
      pastFuzzyState.results = [];
      pastFuzzyState.total = 0;
      renderPracticeSidebar();
    }
    const complete = function () {
      if (!practiceState) {
        return;
      }
      hydrateData();
      practiceApplyYearState();
      savePracticeFilterState();
      if (options && options.scrollToPanel) {
        practiceScrollToPanel();
      }
    };
    if (practiceYearDataReady(target)) {
      complete();
      return;
    }
    practiceYearLoading = true;
    practiceSetYearBusy(true);
    const loadingSummary = document.getElementById("past-exam-filter-summary");
    if (loadingSummary) {
      loadingSummary.textContent = "正在載入 " + (target === "all" ? "全部年度" : target + " 年") + "題庫…";
    }
    const load = typeof window.__loadPastYear === "function"
      ? window.__loadPastYear(target)
      : Promise.reject(new Error("缺少年度題庫載入器"));
    load.then(function () {
      practiceYearLoading = false;
      complete();
    }).catch(function (error) {
      practiceYearLoading = false;
      if (!practiceState) {
        return;
      }
      practiceState.year = previous.year;
      practiceState.subject = previous.subject;
      practiceState.examType = previous.examType;
      practiceState.session = previous.session;
      practiceState.index = previous.index;
      practiceState.browsePage = previous.browsePage;
      practiceLoadCurrent(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      toast("年度題庫載入失敗，請稍後再試。");
      if (window.console && typeof console.warn === "function") {
        console.warn("年度題庫載入失敗：", error);
      }
    }).then(function () {
      practiceSetYearBusy(false);
    });
  }

  function practiceRefreshAnswersToggle() {
    const button = document.querySelector("[data-practice-answers-toggle]");
    if (!button || !practiceState) {
      return;
    }
    button.textContent = practiceState.answersOpen ? "收合解答" : "開啟解答";
    button.setAttribute("aria-expanded", practiceState.answersOpen ? "true" : "false");
  }

  function practiceToggleAnswers() {
    ensurePracticeState();
    practiceState.answersOpen = !practiceState.answersOpen;
    practiceState.browseAll = practiceState.answersOpen;
    if (practiceState.answersOpen) {
      practiceState.revealed = true;
    } else {
      practiceState.revealed = false;
      practiceState.browseRevealed.clear();
    }
    practiceRefreshAnswersToggle();
    practiceRefreshPanel(true);
  }

  function practiceRefreshPanel(preserveScroll) {
    const target = document.getElementById("past-exam-panel");
    if (!target) {
      return;
    }
    const scrollY = window.scrollY;
    target.innerHTML = renderPracticePanel();
    practiceRefreshSidebarActive();
    if (preserveScroll) {
      window.scrollTo({ top: scrollY, behavior: "auto" });
    }
  }

  function pastFuzzyMatchesFilters(question) {
    if (!practiceState || !question) {
      return false;
    }
    if (practiceState.mock && practiceState.mock.active) {
      const set = practiceMockCurrentSet();
      return Boolean(set && set.idSet && set.idSet.has(question.id));
    }
    if (practiceState.chapter && !questionBelongsToChapter(question, practiceState.chapter)) {
      return false;
    }
    if (practiceState.year !== "all" && Number(question.year) !== Number(practiceState.year)) {
      return false;
    }
    if (practiceState.session !== "all" && Number(question.session) !== Number(practiceState.session)) {
      return false;
    }
    if (practiceState.subject !== "all" && question.subject !== practiceState.subject) {
      return false;
    }
    if (!practiceQuestionMatchesExamType(question)) {
      return false;
    }
    if (practiceState.topic && !questionMatchesTopic(question, practiceState.topic)) {
      return false;
    }
    return true;
  }

  function ensurePastFuzzyIndex() {
    if (pastFuzzyState.index && pastFuzzyState.source === practiceQuestions) {
      return Promise.resolve(pastFuzzyState.index);
    }
    if (pastFuzzyState.promise && pastFuzzyState.source === practiceQuestions) {
      return pastFuzzyState.promise;
    }
    const source = practiceQuestions;
    pastFuzzyState.source = source;
    pastFuzzyState.index = null;
    pastFuzzyState.status = "loading";
    pastFuzzyState.promise = loadMiniSearch().then(function (MiniSearchCtor) {
      if (pastFuzzyState.source !== source) {
        return null;
      }
      const index = new MiniSearchCtor({
        fields: ["title", "text"],
        storeFields: ["year", "subject", "sessionId", "number"],
        searchOptions: {
          prefix: true,
          fuzzy: 0.2,
          combineWith: "AND",
          boost: { title: 2 }
        }
      });
      index.addAll(source.map(function (question) {
        return {
          id: question.id,
          title: question.stem,
          text: question.stem + " " + (question.options || []).join(" "),
          year: question.year,
          subject: question.subject,
          sessionId: question.sessionId,
          number: question.number
        };
      }));
      if (pastFuzzyState.source !== source) {
        return null;
      }
      pastFuzzyState.index = index;
      pastFuzzyState.status = "ready";
      pastFuzzyState.promise = null;
      return index;
    }).catch(function (error) {
      if (pastFuzzyState.source === source) {
        pastFuzzyState.status = "error";
        pastFuzzyState.promise = null;
      }
      if (window.console && typeof console.warn === "function") {
        console.warn("題庫模糊索引載入失敗：", error);
      }
      return null;
    });
    return pastFuzzyState.promise;
  }

  function performPastFuzzySearch(query) {
    const normalizedQuery = normalize(query);
    const max = Math.max(1, practiceQuestions.length);
    if (!normalizedQuery) {
      return { results: [], total: 0 };
    }
    const matches = new Map();

    practiceQuestions.forEach(function (question) {
      if (!pastFuzzyMatchesFilters(question)) {
        return;
      }
      const stemText = normalize(question.stem);
      const fullText = normalize(question.stem + " " + (question.options || []).join(" "));
      const stemIndex = stemText.indexOf(normalizedQuery);
      const fullIndex = fullText.indexOf(normalizedQuery);
      if (stemIndex === -1 && fullIndex === -1) {
        return;
      }
      let relevance = stemIndex !== -1
        ? 1000 - Math.min(stemIndex, 200) - Math.min(stemText.length, 500) * 0.02
        : 400 - Math.min(fullIndex, 200);
      relevance += Math.min(fullText.split(normalizedQuery).length - 1, 8) * 2;
      matches.set(question.id, {
        question: question,
        relevance: relevance,
        match: stemIndex !== -1 ? "stem" : "text"
      });
    });

    if (pastFuzzyState.index && pastFuzzyState.source === practiceQuestions) {
      pastFuzzyState.index.search(String(query), {
        limit: Math.max(max, 48),
        filter: pastFuzzyMatchesFilters
      }).forEach(function (result) {
        if (matches.has(result.id)) {
          return;
        }
        const question = examQuestionMap.get(result.id);
        if (!question || !Array.isArray(question.options)) {
          return;
        }
        matches.set(result.id, {
          question: question,
          relevance: 300 + (Number(result.score) || 0),
          match: "similar"
        });
      });
    }

    if (normalizedQuery.length >= 3 && matches.size < max) {
      const queryGrams = characterBigrams(normalizedQuery);
      practiceQuestions.forEach(function (question) {
        if (matches.has(question.id) || !pastFuzzyMatchesFilters(question)) {
          return;
        }
        const titleScore = characterFuzzyScore(queryGrams, normalize(question.stem));
        const textScore = characterFuzzyScore(queryGrams, normalize(question.stem + " " + (question.options || []).join(" ")));
        const score = Math.max(titleScore, textScore * 0.95);
        if (score >= 0.42) {
          matches.set(question.id, {
            question: question,
            relevance: 40 + score * 60,
            match: "similar"
          });
        }
      });
    }

    const results = Array.from(matches.values()).sort(function (a, b) {
      return b.relevance - a.relevance ||
        String(a.question.id).localeCompare(String(b.question.id), "zh-Hant");
    });
    return { results: results.slice(0, max), total: results.length };
  }

  function renderPastExamJumpbar() {
    return pastFuzzyQuery.trim()
      ? '<div class="past-exam-filter-jumpbar"><span>搜尋套用目前範圍</span><button class="past-exam-search-jump" type="button" data-past-search-results-jump>查看搜尋結果 ↓</button></div>'
      : "";
  }

  function practiceRefreshJumpbar() {
    const target = document.getElementById("past-exam-filter-jumpbar");
    if (target) {
      target.innerHTML = renderPastExamJumpbar();
    }
  }

  function renderPastExamSearchBox() {
    const query = pastFuzzyQuery || "";
    return [
      '<div class="past-exam-search-field">',
      '  <span class="past-exam-search-icon" aria-hidden="true">⌕</span>',
      '  <label class="sr-only" for="past-exam-search-input">搜尋題庫題幹或選項</label>',
      '  <input id="past-exam-search-input" class="past-exam-search-input" type="search" data-past-search-input value="' + escapeHtml(query) + '" placeholder="模糊搜尋題庫：題幹、選項或關鍵字…" autocomplete="off" enterkeyhint="search" aria-controls="past-exam-search-results" aria-describedby="past-exam-search-hint">',
      '  <button class="past-exam-search-clear" type="button" data-past-search-clear aria-label="清除題庫搜尋"' + (query ? "" : " hidden") + '>✕</button>',
      "</div>",
      '<p class="past-exam-search-hint" id="past-exam-search-hint">與右上角搜尋相同的模糊比對，異體字（如「收歛」與「收斂」）會視為相同；只搜目前已載入的選擇題題庫，並套用上方年度與科目篩選。按 Enter 開啟第一筆，Esc 清除。</p>'
    ].join("");
  }

  function renderPracticeSidebarButton(question, currentId) {
    const subject = practiceSubjectMap.get(question.subject) || { short: question.subject };
    const session = practiceSessionMap.get(question.sessionId);
    const sourceId = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? question.sourceIds[0]
      : question.sourceId;
    const chapter = sourceId ? getChapter(sourceId) : null;
    const meta = [
      session ? session.label : (question.year + " 年第 " + question.session + " 次"),
      subject.short || subject.name || question.subject,
      "第 " + question.number + " 題",
      chapter ? chapterLabel(chapter) + " " + chapter.title : ""
    ].filter(Boolean).join(" · ");
    const active = question.id === currentId;
    const answer = practiceVisibleAnswer(question);
    const answered = Boolean(answer);
    const wrong = answered && !practiceIsCorrect(question, answer);
    const statusLabel = wrong ? "答錯" : (answered ? "已答" : "");
    const fullMeta = meta + (statusLabel ? " · " + statusLabel : "");
    return [
      '<button class="past-exam-search-result past-exam-search-result-no-badge' + (active ? " is-active" : "") + (answered ? " is-answered" : "") + (wrong ? " is-wrong" : "") + '" type="button" data-past-open="' + escapeHtml(question.id) + '" data-base-title="' + escapeHtml(meta) + '" title="' + escapeHtml(fullMeta) + '"' + (active ? ' aria-current="true"' : "") + '>',
      '  <span class="past-exam-search-result-body">',
      '    <span class="sr-only past-exam-search-answered-text">' + statusLabel + "</span>",
      "    <strong>" + renderSearchText(question.stem) + "</strong>",
      "  </span>",
      "</button>"
    ].join("");
  }

  function renderPracticeWrongBar(count) {
    return [
      '<div class="past-exam-wrong-bar">',
      '  <span>答錯題目 <strong>' + count + "</strong> 題</span>",
      '  <button class="btn btn-small" type="button" data-practice-wrong-close>回開始練習</button>',
      "</div>"
    ].join("");
  }

  function renderPracticeSidebar() {
    const layout = document.getElementById("past-exam-search-layout");
    const panel = document.getElementById("past-exam-search-results-panel");
    const container = document.getElementById("past-exam-search-results");
    const clear = document.querySelector("[data-past-search-clear]");
    if (clear) {
      clear.hidden = !pastFuzzyQuery;
    }
    if (!container) {
      return;
    }
    const query = pastFuzzyQuery.trim();
    const searching = Boolean(query);
    const wrongOnly = Boolean(practiceState && practiceState.wrongOnly && !searching);
    if (layout) {
      layout.hidden = false;
    }
    if (panel) {
      panel.hidden = false;
    }
    let questions;
    let total;
    if (searching) {
      questions = (pastFuzzyState.results || []).map(function (result) {
        return result.question;
      });
      total = pastFuzzyState.total || 0;
    } else {
      questions = practiceState ? practiceFilteredQuestions() : [];
      total = questions.length;
    }
    const wrongSlot = document.getElementById("past-exam-wrong-slot");
    if (wrongSlot) {
      if (wrongOnly) {
        wrongSlot.hidden = false;
        wrongSlot.innerHTML = renderPracticeWrongBar(questions.length);
      } else {
        wrongSlot.hidden = true;
        wrongSlot.innerHTML = "";
      }
    }
    practiceRefreshSummary();
    if (!questions.length) {
      const label = searching
        ? "找不到「" + escapeHtml(query) + "」"
        : (wrongOnly ? "目前沒有答錯題目" : "目前沒有符合的題目");
      const hint = searching
        ? "試試較短的關鍵字，或清除本章範圍後再搜尋。"
        : (wrongOnly
          ? "回到練習模式後，答錯的題目會出現在這裡。"
          : (practiceState && practiceState.chapter ? "本章目前沒有符合的題目，可顯示全部選擇題後再找。" : "換一個年度或科目再試。"));
      container.innerHTML = [
        '<div class="past-exam-search-empty">',
        "  <strong>" + label + "</strong>",
        "  <p>" + hint + "</p>",
        "</div>"
      ].join("");
      return;
    }
    const currentQuestions = practiceState ? practiceFilteredQuestions() : [];
    const currentQuestion = practiceState ? currentQuestions[practiceState.index] : null;
    const currentId = currentQuestion ? currentQuestion.id : "";
    container.innerHTML = questions.map(function (question) {
      return renderPracticeSidebarButton(question, currentId);
    }).join("");
  }

  function practiceRefreshSidebarActive() {
    if (!practiceState) {
      return;
    }
    const questions = practiceFilteredQuestions();
    const current = questions[practiceState.index];
    const currentId = current ? current.id : "";
    document.querySelectorAll("[data-past-open]").forEach(function (button) {
      const active = button.dataset.pastOpen === currentId;
      button.classList.toggle("is-active", active);
      if (active) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });
  }

  function practiceRevealActiveSidebarItem() {
    const active = document.querySelector("#past-exam-search-results .past-exam-search-result.is-active");
    if (active && typeof active.scrollIntoView === "function") {
      active.scrollIntoView({ block: "nearest" });
    }
  }

  function practiceRefreshSidebarAnsweredState() {
    if (!practiceState) {
      return;
    }
    if (practiceState.wrongOnly) {
      renderPracticeSidebar();
      return;
    }
    document.querySelectorAll("#past-exam-search-results [data-past-open]").forEach(function (button) {
      const question = examQuestionMap.get(button.dataset.pastOpen);
      const answer = question ? practiceVisibleAnswer(question) : null;
      const answered = Boolean(answer);
      const wrong = answered && !practiceIsCorrect(question, answer);
      button.classList.toggle("is-answered", answered);
      button.classList.toggle("is-wrong", wrong);
      const status = button.querySelector(".past-exam-search-answered-text");
      if (status) {
        status.textContent = wrong ? "答錯" : (answered ? "已答" : "");
      }
      if (!button.dataset.baseTitle) {
        button.dataset.baseTitle = (button.getAttribute("title") || "").replace(/ · (已答|答錯)$/, "");
      }
      const baseTitle = button.dataset.baseTitle || "";
      button.setAttribute("title", baseTitle + (wrong ? " · 答錯" : (answered ? " · 已答" : "")));
    });
  }

  function practiceRefreshPastSearch(immediate) {
    const input = document.getElementById("past-exam-search-input");
    if (input && input.value !== pastFuzzyQuery) {
      input.value = pastFuzzyQuery;
    }
    practiceRefreshSummary();
    if (!pastFuzzyQuery.trim()) {
      pastFuzzyState.pending = false;
      pastFuzzyState.results = [];
      pastFuzzyState.total = 0;
      pastFuzzyState.generation += 1;
      renderPracticeSidebar();
      return;
    }
    schedulePastFuzzySearch(immediate);
  }

  function schedulePastFuzzySearch(immediate) {
    if (pastFuzzyState.timer) {
      window.clearTimeout(pastFuzzyState.timer);
      pastFuzzyState.timer = 0;
    }
    if (immediate) {
      runPastFuzzySearch();
      return;
    }
    pastFuzzyState.timer = window.setTimeout(function () {
      pastFuzzyState.timer = 0;
      runPastFuzzySearch();
    }, 140);
  }

  function practiceSearchResultQuestions() {
    if (!pastFuzzyQuery.trim()) {
      return [];
    }
    return (pastFuzzyState.results || []).map(function (result) {
      return result.question;
    });
  }

  function practiceSyncSearchSelection() {
    if (!practiceState || !pastFuzzyQuery.trim()) {
      return false;
    }
    const results = practiceSearchResultQuestions();
    if (!results.length) {
      return false;
    }
    const questions = practiceFilteredQuestions();
    const current = questions[practiceState.index];
    if (current && results.some(function (question) { return question.id === current.id; })) {
      return false;
    }
    const firstIndex = questions.findIndex(function (question) {
      return question.id === results[0].id;
    });
    if (firstIndex === -1) {
      return false;
    }
    practiceState.index = firstIndex;
    practiceState.mode = "practice";
    practiceLoadCurrent(questions);
    practiceRefreshPanel();
    return true;
  }

  function runPastFuzzySearch() {
    if (!practiceState || practiceYearLoading) {
      return;
    }
    const query = pastFuzzyQuery.trim();
    if (!query) {
      pastFuzzyState.pending = false;
      renderPracticeSidebar();
      return;
    }
    const generation = pastFuzzyState.generation + 1;
    pastFuzzyState.generation = generation;
    pastFuzzyState.pending = false;
    const payload = performPastFuzzySearch(query);
    pastFuzzyState.results = payload.results;
    pastFuzzyState.total = payload.total;
    renderPracticeSidebar();
    practiceSyncSearchSelection();
    practiceRevealActiveSidebarItem();
    if (pastFuzzyState.index && pastFuzzyState.source === practiceQuestions) {
      return;
    }
    ensurePastFuzzyIndex().then(function (index) {
      if (!index || generation !== pastFuzzyState.generation || pastFuzzyQuery.trim() !== query) {
        return;
      }
      const next = performPastFuzzySearch(query);
      pastFuzzyState.results = next.results;
      pastFuzzyState.total = next.total;
      renderPracticeSidebar();
      practiceSyncSearchSelection();
      practiceRevealActiveSidebarItem();
    });
  }

  function practiceSelectQuestion(questionId, options) {
    if (!practiceState || !questionId) {
      return;
    }
    const questions = practiceFilteredQuestions();
    let index = questions.findIndex(function (question) {
      return question.id === questionId;
    });
    if (index === -1) {
      const question = examQuestionMap.get(questionId);
      if (!question) {
        return;
      }
      practiceState.year = question.year;
      practiceState.subject = question.subject;
      practiceState.topic = "";
      const filtered = practiceFilteredQuestions();
      index = filtered.findIndex(function (item) {
        return item.id === questionId;
      });
      practiceState.index = index >= 0 ? index : 0;
      practiceState.mode = "practice";
      practiceLoadCurrent(filtered);
      practiceSyncFilterChips();
      practiceRefreshSummary();
      practiceRefreshPastSearch(true);
    } else {
      practiceState.index = index;
      practiceState.mode = "practice";
      practiceLoadCurrent(questions);
    }
    practiceRefreshPanel();
    if ((!options || options.scroll !== false) && window.matchMedia("(max-width: 900px)").matches) {
      practiceScrollToPanel();
    }
  }

  function practiceMoveSelection(delta) {
    const buttons = Array.from(document.querySelectorAll("#past-exam-search-results [data-past-open]"));
    if (!buttons.length) {
      return false;
    }
    const focused = document.activeElement && document.activeElement.closest
      ? document.activeElement.closest("[data-past-open]")
      : null;
    let index = focused ? buttons.indexOf(focused) : -1;
    if (index < 0) {
      const questions = practiceFilteredQuestions();
      const current = questions[practiceState.index];
      index = current ? buttons.findIndex(function (button) {
        return button.dataset.pastOpen === current.id;
      }) : -1;
    }
    if (index < 0) {
      index = 0;
    }
    const nextIndex = (index + delta + buttons.length) % buttons.length;
    const next = buttons[nextIndex];
    if (!next) {
      return false;
    }
    const nextId = next.dataset.pastOpen;
    practiceSelectQuestion(nextId, { scroll: false });
    const target = Array.from(document.querySelectorAll("#past-exam-search-results [data-past-open]")).find(function (button) {
      return button.dataset.pastOpen === nextId;
    }) || next;
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: "nearest" });
    return true;
  }

  function restorePastFuzzySearch() {
    if (!practiceState) {
      return;
    }
    practiceState.fuzzyQuery = pastFuzzyQuery;
    const input = document.getElementById("past-exam-search-input");
    if (input) {
      input.value = pastFuzzyQuery;
    }
    practiceRefreshSummary();
    if (pastFuzzyQuery.trim()) {
      pastFuzzyState.pending = true;
      schedulePastFuzzySearch(true);
    } else {
      pastFuzzyState.pending = false;
      pastFuzzyState.results = [];
      pastFuzzyState.total = 0;
      renderPracticeSidebar();
    }
  }

  function practiceScrollToPanel() {
    const target = document.getElementById("past-exam-panel");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function renderPracticeModeToggle() {
    return [
      '<div class="past-exam-mode-toggle" role="group" aria-label="顯示模式">',
      '  <button class="past-exam-chip' + (practiceState.mode === "practice" ? " is-active" : "") + '" type="button" data-practice-mode="practice" aria-pressed="' + (practiceState.mode === "practice") + '">練習模式</button>',
      '  <button class="past-exam-chip' + (practiceState.mode === "browse" ? " is-active" : "") + '" type="button" data-practice-mode="browse" aria-pressed="' + (practiceState.mode === "browse") + '">題目瀏覽</button>',
      "</div>"
    ].join("");
  }

  function renderPracticeAnswersResetButton() {
    if (practiceState && practiceState.mock && practiceState.mock.active) {
      const answered = practiceScore(practiceMockCurrentQuestions()).answered;
      return '<button class="btn btn-small past-exam-answers-reset" type="button" data-practice-answers-reset' + (answered ? "" : " disabled") + ' title="將本場模擬考回復為未答">全部未答</button>';
    }
    const disabled = !practiceAnswersCleared && (!practiceState || practiceState.answers.size === 0);
    const title = practiceAnswersCleared
      ? "恢復先前的已答紀錄"
      : "暫時隱藏所有已答紀錄，重新作答";
    return '<button class="btn btn-small past-exam-answers-reset' + (practiceAnswersCleared ? " is-restore" : "") + '" type="button" data-practice-answers-reset aria-pressed="' + practiceAnswersCleared + '"' + (disabled ? " disabled" : "") + ' title="' + title + '">' + (practiceAnswersCleared ? "恢復已答" : "全部未答") + "</button>";
  }

  function renderPracticeAnswersToggleButton() {
    const expanded = Boolean(practiceState && practiceState.answersOpen);
    return '<button class="btn btn-small answers-toggle" type="button" data-practice-answers-toggle aria-expanded="' + expanded + '" aria-controls="past-exam-panel">' + (expanded ? "收合解答" : "開啟解答") + "</button>";
  }

  function renderPracticeAnswerActions() {
    return [
      '<span class="past-exam-answer-actions">',
      renderPracticeAnswersResetButton(),
      renderPracticeAnswersToggleButton(),
      "</span>"
    ].join("");
  }

  function renderPracticeEditScopeButton() {
    return '<button class="btn btn-small" type="button" data-practice-edit-scope title="編輯此題的科目與章節">編輯題目</button>';
  }

  function scopeEditorSubject() {
    if (!scopeEditorState || !content || !Array.isArray(content.subjects)) {
      return null;
    }
    return content.subjects.find(function (item) {
      return item.id === scopeEditorState.subject;
    }) || null;
  }

  function scopeEditorChapterButtons() {
    if (!scopeEditorState) {
      return "";
    }
    const subject = scopeEditorSubject();
    const chapters = subject && Array.isArray(subject.chapters) ? subject.chapters : [];
    return chapters.map(function (chapter) {
      const active = chapter.id === scopeEditorState.chapterId;
      const label = chapterLabel(chapter) + " " + chapter.title;
      return '<button class="subject-quick-nav-num scope-editor-chapter' + (active ? " is-active" : "") + '" type="button" data-scope-chapter="' + escapeHtml(chapter.id) + '" data-tooltip="' + escapeHtml(label) + '" aria-label="' + escapeHtml(label) + '" aria-pressed="' + active + '">' + escapeHtml(padNumber(chapter.number)) + "</button>";
    }).join("");
  }

  function scopeEditorMarkup(question) {
    const session = practiceSessionMap.get(question.sessionId) || {};
    const practiceSubject = practiceSubjectMap.get(scopeEditorState.subject) || {};
    const contentSubject = scopeEditorSubject();
    const subjectName = contentSubject ? contentSubject.name : (practiceSubject.name || "章節");
    const meta = [
      session.label || (question.year + " 年第 " + question.session + " 次"),
      practiceSubject.short || practiceSubject.name || scopeEditorState.subject,
      "第 " + question.number + " 題"
    ].filter(Boolean).join(" · ");
    const stem = String(question.stem || "");
    const preview = stem.length > 110 ? stem.slice(0, 110) + "…" : stem;
    return [
      '<div class="search-panel scope-editor-panel" role="dialog" aria-modal="true" aria-labelledby="scope-editor-title" tabindex="-1">',
      '  <div class="search-head">',
      "    <div>",
      '      <p class="eyebrow">編輯題目</p>',
      '      <h2 id="scope-editor-title">設定題目範圍</h2>',
      "    </div>",
      '    <button class="icon-btn" type="button" data-scope-close aria-label="關閉編輯題目">✕</button>',
      "  </div>",
      '  <p class="scope-editor-question">' + escapeHtml(meta) + "</p>",
      '  <p class="scope-editor-stem">' + escapeHtml(preview) + "</p>",
      '  <div class="scope-editor-row">',
      '    <span class="scope-editor-label">' + escapeHtml(subjectName) + "</span>",
      '    <nav class="subject-quick-nav scope-editor-chapters" aria-label="' + escapeHtml(subjectName) + '章節">',
      '      <div class="subject-quick-nav-list" id="scope-editor-chapters">' + scopeEditorChapterButtons() + "</div>",
      "    </nav>",
      "  </div>",
      '  <p class="scope-editor-hint">儲存後會套用此題的章節分類、章節範圍與統計，不會修改原始題庫或考試科目。</p>',
      '  <div class="scope-editor-actions">',
      '    <button class="btn" type="button" data-scope-cancel>取消</button>',
      '    <button class="btn btn-primary" type="button" data-scope-save>儲存</button>',
      "  </div>",
      "</div>"
    ].join("");
  }

  function syncScopeEditorSelection() {
    if (!scopeEditor || !scopeEditorState) {
      return;
    }
    scopeEditor.querySelectorAll("[data-scope-chapter]").forEach(function (button) {
      const active = button.dataset.scopeChapter === scopeEditorState.chapterId;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function openPracticeScopeEditor() {
    if (!practiceState) {
      return;
    }
    const questions = practiceFilteredQuestions();
    const question = questions[practiceState.index];
    if (!question) {
      return;
    }
    closePracticeScopeEditor();
    const original = practiceOriginalScope(question);
    let subjectId = practiceSubjectMap.has(original.subject) ? original.subject : "";
    if (!subjectId && practiceSubjectMap.has(question.subject)) {
      subjectId = question.subject;
    }
    if (!subjectId && content && Array.isArray(content.subjects) && content.subjects.length) {
      subjectId = content.subjects[0].id;
    }
    const effectiveChapter = contentChapterEntry(practicePrimaryChapterId(question));
    const originalChapter = contentChapterEntry(practicePrimaryChapterId(original));
    let chapterId = effectiveChapter && effectiveChapter.subjectId === subjectId ? effectiveChapter.chapter.id : "";
    if (!chapterId && originalChapter && originalChapter.subjectId === subjectId) {
      chapterId = originalChapter.chapter.id;
    }
    if (!chapterId && content && Array.isArray(content.subjects)) {
      const subject = content.subjects.find(function (item) { return item.id === subjectId; });
      chapterId = subject && subject.chapters && subject.chapters[0] ? subject.chapters[0].id : "";
    }
    scopeEditorState = {
      questionId: question.id,
      subject: subjectId,
      chapterId: chapterId
    };
    scopeEditorReturnFocus = document.activeElement;
    scopeEditor = document.createElement("div");
    scopeEditor.className = "search-overlay scope-editor-overlay";
    scopeEditor.innerHTML = scopeEditorMarkup(question);
    document.body.appendChild(scopeEditor);
    document.body.classList.add("scope-editor-open");
    scopeEditor.addEventListener("click", handleScopeEditorClick);
    scopeEditor.addEventListener("keydown", handleScopeEditorKeydown);
    const panel = scopeEditor.querySelector(".scope-editor-panel");
    if (panel) {
      panel.focus({ preventScroll: true });
    }
  }

  function closePracticeScopeEditor() {
    if (!scopeEditor) {
      return;
    }
    scopeEditor.remove();
    scopeEditor = null;
    scopeEditorState = null;
    document.body.classList.remove("scope-editor-open");
    const target = scopeEditorReturnFocus;
    scopeEditorReturnFocus = null;
    if (target && target.isConnected && typeof target.focus === "function") {
      target.focus({ preventScroll: true });
    }
  }

  function handleScopeEditorClick(event) {
    const target = event.target && event.target.closest ? event.target : null;
    if (!target || !scopeEditor || !scopeEditorState) {
      return;
    }
    const chapterButton = target.closest("[data-scope-chapter]");
    if (chapterButton) {
      scopeEditorState.chapterId = chapterButton.dataset.scopeChapter || "";
      syncScopeEditorSelection();
      return;
    }
    if (target.closest("[data-scope-save]")) {
      event.preventDefault();
      savePracticeScopeEditor();
      return;
    }
    if (target.closest("[data-scope-cancel]") || target.closest("[data-scope-close]") || event.target === scopeEditor) {
      event.preventDefault();
      closePracticeScopeEditor();
    }
  }

  function handleScopeEditorKeydown(event) {
    if (!scopeEditor) {
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      closePracticeScopeEditor();
      return;
    }
    if (event.key !== "Tab") {
      return;
    }
    const panel = scopeEditor.querySelector(".scope-editor-panel");
    const focusables = Array.from(scopeEditor.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])')).filter(function (element) {
      return element.offsetParent !== null;
    });
    if (!focusables.length) {
      return;
    }
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || document.activeElement === panel)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function savePracticeScopeEditor() {
    if (!practiceState || !scopeEditorState) {
      return;
    }
    const questionId = scopeEditorState.questionId;
    const chapterId = scopeEditorState.chapterId;
    const question = practiceQuestions.find(function (item) {
      return item.id === questionId;
    });
    if (!question) {
      closePracticeScopeEditor();
      return;
    }
    const original = practiceOriginalScope(question);
    const chapterEntry = contentChapterEntry(chapterId);
    if (!chapterEntry || chapterEntry.subjectId !== original.subject) {
      toast("請選擇章節");
      return;
    }
    const originalChapterId = practicePrimaryChapterId(original);
    const isOriginal = chapterId === originalChapterId;
    if (isOriginal) {
      delete practiceOverrides[questionId];
    } else {
      practiceOverrides[questionId] = { chapterId: chapterId };
    }
    savePracticeOverrides();
    closePracticeScopeEditor();
    hydrateData();
    practiceSyncTopic();
    practiceLoadCurrent(practiceFilteredQuestions());
    const rows = document.getElementById("past-exam-filter-rows");
    if (rows) {
      rows.innerHTML = renderPracticeFilters();
    }
    practiceSyncFilterChips();
    practiceRefreshTopicRow();
    practiceRefreshPastSearch(true);
    practiceRefreshPanel(true);
    toast(isOriginal ? "已恢復官方章節" : "已儲存章節分類");
  }

  function practiceTopicBaseQuestions() {
    if (!practiceState) {
      return [];
    }
    return practiceQuestions.filter(function (question) {
      if (practiceState.chapter && !questionBelongsToChapter(question, practiceState.chapter)) {
        return false;
      }
      if (practiceState.year !== "all" && question.year !== practiceState.year) {
        return false;
      }
      if (practiceState.session !== "all" && Number(question.session) !== Number(practiceState.session)) {
        return false;
      }
      if (practiceState.subject !== "all" && question.subject !== practiceState.subject) {
        return false;
      }
      if (!practiceQuestionMatchesExamType(question)) {
        return false;
      }
      return true;
    });
  }

  function renderPracticeTopicButtons() {
    const ranked = rankExamTopics(practiceTopicBaseQuestions());
    const selectedId = practiceState.topic || "";
    const selected = selectedId ? EXAM_TOPIC_MAP.get(selectedId) : null;
    const visible = ranked.slice(0, EXAM_TOPIC_LIMIT);
    if (selected && !visible.some(function (topic) { return topic.id === selected.id; })) {
      const selectedCount = ranked.find(function (topic) { return topic.id === selected.id; });
      if (selectedCount) {
        visible.push(selectedCount);
      }
    }
    if (!ranked.length) {
      return '<span class="past-exam-topic-empty">目前範圍沒有可統計的題型</span>';
    }
    return [
      '<button class="past-exam-chip past-exam-topic-chip' + (selectedId ? "" : " is-active") + '" type="button" data-practice-topic="" aria-pressed="' + (!selectedId) + '">全部題型</button>'
    ].concat(visible.map(function (topic) {
      const active = topic.id === selectedId;
      return '<button class="past-exam-chip past-exam-topic-chip' + (active ? " is-active" : "") + '" type="button" data-practice-topic="' + escapeHtml(topic.id) + '" aria-pressed="' + active + '" title="' + escapeHtml(topic.label + " · " + topic.count + " 題") + '">' + escapeHtml(topic.label) + ' <span class="past-exam-topic-count">' + topic.count + "</span></button>";
    })).join("");
  }

  function renderPracticeTopicRow() {
    if (!practiceTopicsOpen) {
      return "";
    }
    return [
      '<div class="past-exam-filter-row" id="past-exam-topic-row">',
      '  <span class="past-exam-filter-label">題型</span>',
      '  <div class="past-exam-chips" id="past-exam-topic-chips">' + renderPracticeTopicButtons() + "</div>",
      "</div>"
    ].join("");
  }

  function practiceSyncTopicChips() {
    document.querySelectorAll("[data-practice-topic]").forEach(function (button) {
      const active = (button.dataset.practiceTopic || "") === (practiceState.topic || "");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function practiceRefreshTopicRow() {
    const target = document.getElementById("past-exam-topic-chips");
    if (!target) {
      return;
    }
    target.innerHTML = renderPracticeTopicButtons();
    practiceSyncTopicChips();
  }

  function practiceSyncTopic() {
    if (!practiceState.topic) {
      return;
    }
    const exists = rankExamTopics(practiceTopicBaseQuestions()).some(function (topic) {
      return topic.id === practiceState.topic;
    });
    if (!exists) {
      practiceState.topic = "";
    }
  }

  function practiceToggleTopics() {
    if (practiceState && practiceState.mock && practiceState.mock.active) {
      return;
    }
    practiceTopicsOpen = !practiceTopicsOpen;
    if (!practiceTopicsOpen) {
      practiceState.topic = "";
    }
    const rows = document.getElementById("past-exam-filter-rows");
    if (rows) {
      rows.innerHTML = renderPracticeFilters();
    }
    const button = document.querySelector("[data-practice-topics-toggle]");
    if (button) {
      button.textContent = practiceTopicsOpen ? "收起題型排行" : "熱門題型排行";
      button.setAttribute("aria-expanded", practiceTopicsOpen ? "true" : "false");
    }
    if (!practiceTopicsOpen) {
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      return;
    }
    const target = document.getElementById("past-exam-topic-row");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function practiceMockClearSearch() {
    pastFuzzyQuery = "";
    if (practiceState) {
      practiceState.fuzzyQuery = "";
    }
    const input = document.getElementById("past-exam-search-input");
    if (input) {
      input.value = "";
    }
    practiceRefreshJumpbar();
    pastFuzzyState.pending = false;
    pastFuzzyState.results = [];
    pastFuzzyState.total = 0;
    pastFuzzyState.generation += 1;
  }

  function practiceMockEyebrow() {
    const mock = practiceState && practiceState.mock;
    if (!mock || !mock.active) {
      return "歷屆試題 · 依年度練習";
    }
    const sets = Array.isArray(mock.sets) ? mock.sets : [];
    if (!sets.length) {
      return "模擬考";
    }
    const full = sets.every(function (set) {
      return set.questions.length === 35;
    });
    return "模擬考 · " + sets.length + " 場" + (full ? " × 35 題" : "");
  }

  function practiceRefreshMockToggle() {
    const active = Boolean(practiceState && practiceState.mock && practiceState.mock.active);
    const button = document.querySelector("[data-practice-mock-toggle]");
    if (button) {
      button.textContent = practiceMockLoading ? "模擬考載入中…" : (active ? "退出模擬考" : "模擬考");
      button.disabled = practiceMockLoading;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    }
    const topics = document.querySelector("[data-practice-topics-toggle]");
    if (topics) {
      topics.hidden = active;
      if (!active) {
        topics.textContent = practiceTopicsOpen ? "收起題型排行" : "熱門題型排行";
        topics.setAttribute("aria-expanded", practiceTopicsOpen ? "true" : "false");
      }
    }
    const page = document.querySelector(".past-exam-page");
    if (page) {
      page.classList.toggle("is-mock", active);
    }
    const eyebrow = document.querySelector(".past-exam-hero .eyebrow");
    if (eyebrow) {
      eyebrow.textContent = practiceMockEyebrow();
    }
    const filters = document.getElementById("past-exam-filters");
    if (filters) {
      filters.setAttribute("aria-label", active ? "模擬考篩選" : "題庫篩選");
    }
  }

  function practiceEnterMockMode() {
    if (!practiceState || practiceMockLoading) {
      return;
    }
    loadPracticeMockState();
    const start = function () {
      practiceMockClearSearch();
      const previousYear = practiceState.year;
      const previousSubject = practiceState.subject;
      const previousChapter = practiceState.chapter;
      practiceState.chapter = "";
      practiceState.topic = "";
      practiceState.year = "all";
      practiceState.subject = previousSubject || "all";
      practiceState.mock = {
        active: true,
        subject: practiceState.subject,
        previousYear: previousYear,
        previousSubject: previousSubject,
        previousChapter: previousChapter,
        setIndex: 0,
        sets: [],
        setId: "",
        seedVersion: 0,
        typeCount: 0,
        setCount: 0,
        typeLimited: false
      };
      practiceBuildMockSets();
      practiceState.index = 0;
      practiceState.browsePage = 0;
      practiceState.scoreOpen = false;
      practiceState.wrongOnly = false;
      practiceState.wrongPreviousIndex = null;
      practiceState.mode = "practice";
      practiceState.answersOpen = false;
      practiceState.browseAll = false;
      practiceState.browseRevealed.clear();
      practiceTopicsOpen = false;
      const rows = document.getElementById("past-exam-filter-rows");
      if (rows) {
        rows.innerHTML = renderPracticeFilters();
      }
      practiceRefreshAnswersToggle();
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceLoadCurrent(practiceFilteredQuestions());
      practiceRefreshPanel(true);
      practiceRefreshMockToggle();
    };
    if (window.PAST_EXAMS_FULL || practiceQuestions.length >= 1000) {
      start();
      return;
    }
    if (typeof window.__loadPastYear !== "function") {
      start();
      toast("目前僅載入部分年度，模擬考將以現有題庫抽題。");
      return;
    }
    practiceMockLoading = true;
    practiceRefreshMockToggle();
    const summary = document.getElementById("past-exam-filter-summary");
    if (summary) {
      summary.textContent = "正在載入 105–115 年模擬考題庫…";
    }
    window.__loadPastYear("all").then(function () {
      hydrateData();
      practiceMockLoading = false;
      start();
    }).catch(function (error) {
      practiceMockLoading = false;
      practiceRefreshMockToggle();
      practiceRefreshSummary();
      toast("模擬考題庫載入失敗，請稍後再試。");
      if (window.console && typeof console.warn === "function") {
        console.warn("模擬考題庫載入失敗：", error);
      }
    });
  }

  function practiceExitMockMode() {
    if (!practiceState || !practiceState.mock || !practiceState.mock.active) {
      return;
    }
    const mock = practiceState.mock;
    practiceState.mock = null;
    practiceState.year = mock.previousYear || "all";
    practiceState.subject = mock.previousSubject || "all";
    practiceState.chapter = mock.previousChapter || "";
    if (!practiceSessionAvailable(practiceState.session, practiceState.examType, practiceState.year)) {
      practiceState.session = "all";
    }
    practiceState.topic = "";
    practiceState.index = 0;
    practiceState.browsePage = 0;
    practiceState.scoreOpen = false;
    practiceState.wrongOnly = false;
    practiceState.wrongPreviousIndex = null;
    practiceState.mode = "practice";
    const rows = document.getElementById("past-exam-filter-rows");
    if (rows) {
      rows.innerHTML = renderPracticeFilters();
    }
    practiceSyncFilterChips();
    practiceRefreshPastSearch(true);
    practiceRefreshSummary();
    practiceLoadCurrent(practiceFilteredQuestions());
    practiceRefreshPanel(true);
    practiceRefreshMockToggle();
    savePracticeFilterState();
  }

  function practiceSelectMockSet(value) {
    if (!practiceState || !practiceState.mock || !practiceState.mock.active) {
      return;
    }
    const index = Number(value);
    const mock = practiceState.mock;
    if (!Number.isInteger(index) || index < 0 || index >= mock.sets.length || index === mock.setIndex) {
      return;
    }
    mock.setIndex = index;
    mock.setId = mock.sets[index].id;
    practiceMockClearSearch();
    practiceState.index = 0;
    practiceState.browsePage = 0;
    practiceState.scoreOpen = false;
    practiceState.wrongOnly = false;
    practiceState.wrongPreviousIndex = null;
    practiceState.mode = "practice";
    practiceState.selected = null;
    practiceState.revealed = false;
    practiceSyncFilterChips();
    practiceRefreshPastSearch(true);
    practiceRefreshSummary();
    practiceLoadCurrent(practiceFilteredQuestions());
    practiceRefreshPanel(true);
  }

  function practiceSetMockSubject(subjectId) {
    if (!practiceState || !practiceState.mock || !practiceState.mock.active) {
      return;
    }
    const next = subjectId || "all";
    if (practiceState.mock.subject === next) {
      return;
    }
    practiceState.subject = next;
    practiceState.mock.subject = next;
    practiceBuildMockSets();
    practiceMockClearSearch();
    practiceState.index = 0;
    practiceState.browsePage = 0;
    practiceState.scoreOpen = false;
    practiceState.wrongOnly = false;
    practiceState.wrongPreviousIndex = null;
    practiceState.mode = "practice";
    practiceState.selected = null;
    practiceState.revealed = false;
    const rows = document.getElementById("past-exam-filter-rows");
    if (rows) {
      rows.innerHTML = renderPracticeFilters();
    }
    practiceSyncFilterChips();
    practiceRefreshPastSearch(true);
    practiceRefreshSummary();
    practiceLoadCurrent(practiceFilteredQuestions());
    practiceRefreshPanel(true);
    practiceRefreshMockToggle();
  }

  function practiceShuffleMock() {
    if (!practiceState || !practiceState.mock || !practiceState.mock.active) {
      return;
    }
    practiceState.mock.seedVersion = (practiceState.mock.seedVersion || 0) + 1;
    practiceBuildMockSets();
    practiceMockClearSearch();
    practiceState.index = 0;
    practiceState.browsePage = 0;
    practiceState.scoreOpen = false;
    practiceState.wrongOnly = false;
    practiceState.wrongPreviousIndex = null;
    practiceState.mode = "practice";
    practiceState.selected = null;
    practiceState.revealed = false;
    practiceState.answersOpen = false;
    practiceState.browseAll = false;
    practiceState.browseRevealed.clear();
    const rows = document.getElementById("past-exam-filter-rows");
    if (rows) {
      rows.innerHTML = renderPracticeFilters();
    }
    practiceRefreshAnswersToggle();
    practiceSyncFilterChips();
    practiceRefreshPastSearch(true);
    practiceRefreshSummary();
    practiceLoadCurrent(practiceFilteredQuestions());
    practiceRefreshPanel(true);
    practiceRefreshMockToggle();
    toast("已重新抽取模擬考題");
  }

  function practiceToggleMock() {
    if (!practiceState || practiceMockLoading) {
      return;
    }
    if (practiceState.mock && practiceState.mock.active) {
      practiceExitMockMode();
      return;
    }
    practiceEnterMockMode();
  }

  function renderPracticeMockFilterRow() {
    const mock = practiceState && practiceState.mock;
    if (!mock || !mock.active) {
      return "";
    }
    const sets = Array.isArray(mock.sets) ? mock.sets : [];
    const chips = sets.map(function (set, index) {
      const active = index === mock.setIndex;
      return '<button class="past-exam-chip' + (active ? " is-active" : "") + '" type="button" data-practice-mock-set="' + index + '" aria-pressed="' + active + '">第 ' + (index + 1) + ' 場</button>';
    }).join("");
    const totalQuestions = sets.reduce(function (sum, set) {
      return sum + set.questions.length;
    }, 0);
    const note = mock.typeLimited
      ? "題型不足：僅 " + (mock.typeCount || 0) + " 種，出 " + sets.length + " 場"
      : sets.length + " 場 × 35 題 · " + totalQuestions + " 種相似題型不重複（題型池 " + (mock.typeCount || 0) + " 種）";
    return [
      '<div class="past-exam-filter-row past-exam-filter-row-mock">',
      '  <span class="past-exam-filter-label">場次</span>',
      '  <div class="past-exam-chips">' + chips + "</div>",
      '  <span class="past-exam-mock-note">' + escapeHtml(note) + ' <button class="past-exam-mock-shuffle" type="button" data-practice-mock-shuffle>重新抽題</button></span>',
      "</div>"
    ].join("");
  }

  function practiceSubjectButtonsHtml() {
    const currentSubject = practiceState ? practiceState.subject : "all";
    const currentYear = practiceState ? practiceState.year : "all";
    const currentExamType = practiceState ? practiceState.examType || "all" : "all";
    const buttons = [
      '<button class="past-exam-chip' + (currentSubject === "all" ? " is-active" : "") + '" type="button" data-practice-subject="all" aria-pressed="' + (currentSubject === "all") + '">全部科目</button>'
    ];
    practiceSubjects.filter(function (subject) {
      if (currentYear !== "all" && !practiceSessions.some(function (session) {
        return session.year === Number(currentYear) && session.counts && session.counts[subject.id];
      })) {
        return false;
      }
      if (currentExamType === "all") {
        return true;
      }
      const isFutures = String(subject.id).indexOf("futures-") === 0;
      return currentExamType === "futures" ? isFutures : !isFutures;
    }).forEach(function (subject) {
      buttons.push('<button class="past-exam-chip' + (currentSubject === subject.id ? " is-active" : "") + '" type="button" data-practice-subject="' + escapeHtml(subject.id) + '" aria-pressed="' + (currentSubject === subject.id) + '">' + escapeHtml(subject.short || subject.name) + "</button>");
    });
    return buttons.join("");
  }

  function practiceRefreshSubjectRow() {
    if (!practiceState) {
      return;
    }
    const target = document.getElementById("past-exam-subject-chips");
    if (target) {
      target.innerHTML = practiceSubjectButtonsHtml();
    }
    practiceSyncFilterChips();
  }

  function renderPracticeFilters() {
    ensurePracticeState();
    if (practiceState.chapter) {
      return renderChapterScopeBar(practiceChapterScopeChapter(), "choice") + renderPracticeTopicRow();
    }
    const subjectButtons = practiceSubjectButtonsHtml();
    const examButtons = [
      '<button class="past-exam-chip' + ((practiceState.examType || "all") === "all" ? " is-active" : "") + '" type="button" data-practice-exam="all" aria-pressed="' + ((practiceState.examType || "all") === "all") + '">全部考試</button>',
      '<button class="past-exam-chip' + (practiceState.examType === "securities" ? " is-active" : "") + '" type="button" data-practice-exam="securities" aria-pressed="' + (practiceState.examType === "securities") + '">證券投資分析人員</button>',
      '<button class="past-exam-chip' + (practiceState.examType === "futures" ? " is-active" : "") + '" type="button" data-practice-exam="futures" aria-pressed="' + (practiceState.examType === "futures") + '">期貨交易分析人員</button>'
    ].join("");
    const examRow = [
      '<div class="past-exam-filter-row past-exam-filter-row-exam">',
      '  <span class="past-exam-filter-label">考試</span>',
      '  <div class="past-exam-chips">' + examButtons + "</div>",
      "</div>"
    ].join("");
    const subjectRow = [
      '<div class="past-exam-filter-row past-exam-filter-row-subject">',
      '  <span class="past-exam-filter-label">科目</span>',
      '  <div class="past-exam-chips" id="past-exam-subject-chips">' + subjectButtons + "</div>",
      '  <div class="past-exam-filter-summary" id="past-exam-filter-summary">' + practiceSummaryHtml() + "</div>",
      "</div>"
    ].join("");
    if (practiceState.mock && practiceState.mock.active) {
      return renderPracticeMockFilterRow() + subjectRow;
    }
    const years = Array.from(new Set(practiceSessions.map(function (session) {
      return session.year;
    }))).sort(function (a, b) { return b - a; });
    const yearButtons = [
      '<button class="past-exam-chip' + (practiceState.year === "all" ? " is-active" : "") + '" type="button" data-practice-year="all" aria-pressed="' + (practiceState.year === "all") + '">全部年度</button>'
    ].concat(years.map(function (year) {
      return '<button class="past-exam-chip' + (practiceState.year === year ? " is-active" : "") + '" type="button" data-practice-year="' + year + '" aria-pressed="' + (practiceState.year === year) + '">' + year + " 年</button>";
    })).join("");
    const sessionRow = [
      '<div class="past-exam-filter-row past-exam-filter-row-session">',
      '  <span class="past-exam-filter-label">次別</span>',
      '  <div class="past-exam-chips" id="past-exam-session-chips">' + practiceSessionButtonsHtml() + "</div>",
      "</div>"
    ].join("");
    return [
      examRow,
      '<div class="past-exam-filter-row">',
      '  <span class="past-exam-filter-label">年度</span>',
      '  <div class="past-exam-chips">' + yearButtons + "</div>",
      "</div>",
      sessionRow,
      subjectRow,
      renderPracticeTopicRow()
    ].join("");
  }

  function renderPracticeSourceLinks(session, compact) {
    if (!session || !session.questionUrl) {
      return "";
    }
    const links = [
      '<a href="' + escapeHtml(session.questionUrl) + '" target="_blank" rel="noopener noreferrer">原始試題 PDF</a>'
    ];
    if (!compact && session.answerUrl) {
      links.push('<a href="' + escapeHtml(session.answerUrl) + '" target="_blank" rel="noopener noreferrer">選擇題解答 PDF</a>');
    }
    return '<div class="past-exam-source-links"><span>' + escapeHtml(session.sourceName || "歷屆試題") + "</span>" + links.join("") + "</div>";
  }

  function renderPracticeOption(question, letter, text, selected, revealed) {
    const isCorrect = question.answer.indexOf(letter) !== -1;
    const classes = ["past-exam-option"];
    if (!revealed && selected === letter) {
      classes.push("is-selected");
    }
    if (revealed && isCorrect) {
      classes.push("is-correct");
    }
    if (revealed && selected === letter && !isCorrect) {
      classes.push("is-wrong");
    }
    return [
      '<button class="' + classes.join(" ") + '" type="button" data-practice-option="' + letter + '" aria-pressed="' + (selected === letter) + '">',
      '  <span class="past-exam-option-letter">' + letter + "</span>",
      '  <span class="past-exam-option-text">' + renderInlineMath(text) + "</span>",
      "</button>"
    ].join("");
  }

  function pastExamExplanationFor(question) {
    const data = window.PAST_EXAM_EXPLANATIONS || {};
    const explanation = data[question.id];
    return explanation && explanation.options ? explanation : null;
  }

  function ensurePastExamExplanations() {
    if (window.PAST_EXAM_EXPLANATIONS) {
      return Promise.resolve();
    }
    if (typeof window.__loadExplanations === "function") {
      return window.__loadExplanations();
    }
    return Promise.resolve();
  }

  function fallbackOptionAnalysis(question, letter) {
    const correct = question.answer.indexOf(letter) !== -1;
    return correct
      ? "此選項符合題意，為官方答案。"
      : "此選項與題意不符；本題官方答案為 " + question.answer.join("、") + "。";
  }

  function stripOptionVerdict(text) {
    return String(text == null ? "" : text).replace(/^(正解|非正解)[。：:\s]*/, "");
  }

  function renderPastExamAnalysisBody(text) {
    const source = String(text == null ? "" : text).replace(/\r\n?/g, "\n").trim();
    if (!source) {
      return "";
    }
    const lines = source.split("\n");
    const blocks = [];
    let paragraph = [];
    function flushParagraph() {
      if (!paragraph.length) {
        return;
      }
      blocks.push("<p>" + paragraph.map(function (line) {
        return renderInlineMath(line);
      }).join("<br>") + "</p>");
      paragraph = [];
    }
    let index = 0;
    while (index < lines.length) {
      const line = lines[index];
      const trimmed = line.trim();
      if (!trimmed) {
        flushParagraph();
        index += 1;
        continue;
      }
      const heading = trimmed.match(/^#{2,3}\s+(.+)$/);
      if (heading) {
        flushParagraph();
        blocks.push('<h4 class="past-exam-analysis-subhead">' + renderInlineMath(heading[1]) + "</h4>");
        index += 1;
        continue;
      }
      if (trimmed.indexOf("$$") === 0) {
        flushParagraph();
        const rest = trimmed.slice(2);
        const inlineEnd = rest.indexOf("$$");
        if (inlineEnd !== -1) {
          blocks.push(renderInlineMath("\\[" + rest.slice(0, inlineEnd) + "\\]"));
          index += 1;
          continue;
        }
        const mathLines = [rest];
        index += 1;
        while (index < lines.length) {
          const current = lines[index];
          const close = current.indexOf("$$");
          if (close !== -1) {
            mathLines.push(current.slice(0, close));
            index += 1;
            break;
          }
          mathLines.push(current);
          index += 1;
        }
        blocks.push(renderInlineMath("\\[" + mathLines.join("\n") + "\\]"));
        continue;
      }
      paragraph.push(trimmed);
      index += 1;
    }
    flushParagraph();
    return blocks.join("");
  }

  function renderPastExamAnalysis(question, lawMode) {
    if (!Array.isArray(question.options) || !question.options.length) {
      return "";
    }
    const explanation = pastExamExplanationFor(question);
    const hasReferenceAnalysis = Boolean(explanation) || lawMode;
    const summary = pastExamAnalysisContent(explanation) || "本題官方答案為 " + question.answer.join("、") + "。";
    const explanationNotice = hasReferenceAnalysis
      ? ""
      : '<div class="past-exam-analysis-notice"><span>完整解析尚未載入；目前先顯示官方答案與基本說明。</span><button class="btn btn-small" type="button" data-practice-load-explanations>載入完整解析</button></div>';
    const items = question.options.map(function (text, index) {
      const letter = "ABCD"[index];
      const correct = question.answer.indexOf(letter) !== -1;
      const analysis = stripOptionVerdict(explanation && explanation.options && explanation.options[letter]
        ? explanation.options[letter]
        : fallbackOptionAnalysis(question, letter));
      return [
        '<li class="' + (correct ? "is-correct" : "") + '">',
        '  <span class="past-exam-analysis-letter">' + letter + "</span>",
        '  <div class="past-exam-analysis-body">',
        '    <span class="past-exam-analysis-tag">' + (correct ? "正解" : "非正解") + "</span>",
        "    <p>" + renderInlineMath(analysis) + "</p>",
        "  </div>",
        "</li>"
      ].join("");
    }).join("");
    return [
      '<section class="past-exam-analysis" aria-label="選項分析">',
      '  <div class="past-exam-analysis-head"><h3>選項分析</h3><span>' + (hasReferenceAnalysis ? "本站參考解析（非官方）" : "官方答案對照") + "</span></div>",
      explanationNotice,
      '  <div class="past-exam-analysis-summary analysis-rich">' + renderPastExamAnalysisBody(summary) + "</div>",
      '  <ul class="past-exam-analysis-list">' + items + "</ul>",
      "</section>"
    ].join("");
  }

  function renderPracticeMode(questions) {
    const question = questions[practiceState.index];
    const session = practiceSessionMap.get(question.sessionId) || {};
    const subject = practiceSubjectMap.get(question.subject) || { short: question.subject, colorClass: "" };
    const selected = practiceState.selected;
    const revealed = practiceState.revealed;
    const correct = practiceIsCorrect(question, selected);
    const score = practiceScore(questions);
    const nextDisabled = practiceState.index >= questions.length - 1;
    const progressPercent = Math.round(((practiceState.index + 1) / questions.length) * 100);
    const feedback = revealed ? [
      '<div class="past-exam-feedback' + (selected ? (correct ? " is-correct" : " is-wrong") : "") + '">',
      "  <strong>" + (selected ? (correct ? "答對了。" : "答錯了。") : "已顯示答案。") + "</strong>",
      "  <span>" + escapeHtml(practiceAnswerText(question.answer)) + "</span>",
      question.answer.length > 1 ? '  <span class="past-exam-feedback-note">' + (question.answer.length >= 4 ? "本題官方公告 A–D 均給分。" : "本題官方接受多個答案；選到任一個都算答對。") + "</span>" : "",
      "</div>"
    ].join("") : "";
    const revealToggle = revealed
      ? '<button class="btn" type="button" data-practice-collapse>收合答案</button>'
      : '<button class="btn btn-primary" type="button" data-practice-submit>顯示答案</button>';
    const nextAction = '<button class="btn' + (revealed ? " btn-primary" : "") + '" type="button" data-practice-next ' + (nextDisabled ? "disabled" : "") + ">" + (nextDisabled ? "已完成" : "下一題") + "</button>";
    const actions = [
      revealToggle,
      nextAction,
      '<button class="btn" type="button" data-practice-prev ' + (practiceState.index === 0 ? "disabled" : "") + ">上一題</button>",
      revealed && !practiceState.wrongOnly ? '<button class="btn btn-small" type="button" data-practice-retry>重新作答</button>' : "",
      revealed && nextDisabled ? '<button class="btn btn-small" type="button" data-practice-restart>回到第一題</button>' : "",
      reviewButtonHtml(reviewQuestionKey(question))
    ].join("");

    return [
      '<div class="past-exam-toolbar">',
      renderPracticeModeToggle(),
      '<div class="past-exam-toolbar-actions">',
      '  <span class="past-exam-score">' + practiceScoreHtml(score, questions.length) + "</span>",
      renderPracticeEditScopeButton(),
      renderPracticeAnswerActions(),
      "</div>",
      "</div>",
      '<article class="past-exam-card">',
      '  <div class="past-exam-card-head">',
      practiceSubjectBadge(subject),
      "    <span>" + escapeHtml(session.label || "歷屆試題") + " · 第 " + question.number + " 題</span>",
      '    <span class="past-exam-progress-text">' + (practiceState.index + 1) + " / " + questions.length + "</span>",
      "  </div>",
      '  <div class="past-exam-progress" role="progressbar" aria-label="本範圍作答進度" aria-valuemin="0" aria-valuemax="100" aria-valuenow="' + progressPercent + '">',
      '    <div class="past-exam-progress-fill" style="width:' + progressPercent + '%"></div>',
      "  </div>",
      '  <h2 class="past-exam-stem">' + renderInlineMath(question.stem) + "</h2>",
      renderPracticeQuestionOrigin(question, session),
      '  <div class="past-exam-options" role="group" aria-label="選擇題選項">',
      question.options.map(function (text, index) {
        return renderPracticeOption(question, "ABCD"[index], text, selected, revealed);
      }).join(""),
      "  </div>",
      '  <p class="past-exam-keyboard-hint">鍵盤 1–4 可選 A–D 並自動下一題；↑↓ 可換題</p>',
      '  <div class="past-exam-actions">' + actions + "</div>",
      feedback,
      revealed ? renderPastExamAnalysis(question) : "",
      renderPracticeSourceLinks(session, false),
      "</article>"
    ].join("");
  }

  function renderPracticeBrowseAnswer(question, revealed) {
    if (!revealed) {
      return "";
    }
    return '<div class="past-exam-browse-answer"><strong>' + escapeHtml(practiceAnswerText(question.answer)) + "</strong>" +
      (question.answer.length > 1 ? '<span>' + (question.answer.length >= 4 ? "官方公告 A–D 均給分。" : "官方接受多個答案。") + "</span>" : "") + "</div>";
  }

  function renderPracticeBrowseCard(question) {
    const session = practiceSessionMap.get(question.sessionId) || {};
    const subject = practiceSubjectMap.get(question.subject) || { short: question.subject, colorClass: "" };
    const revealed = practiceState.answersOpen || practiceState.browseAll || practiceState.browseRevealed.has(question.id);
    const options = question.options.map(function (text, index) {
      const letter = "ABCD"[index];
      const correct = revealed && question.answer.indexOf(letter) !== -1;
      return '<li' + (correct ? ' class="is-correct"' : "") + '><span class="past-exam-option-letter">' + letter + "</span><span>" + renderInlineMath(text) + "</span></li>";
    }).join("");
    const answer = renderPracticeBrowseAnswer(question, revealed);
    return [
      '<article class="past-exam-browse-card" id="past-exam-' + escapeHtml(question.id) + '">',
      '  <div class="past-exam-card-head">',
      practiceSubjectBadge(subject),
      "    <span>" + escapeHtml(session.label || "歷屆試題") + " · 第 " + question.number + " 題</span>",
      "  </div>",
      '  <h3 class="past-exam-browse-stem">' + renderInlineMath(question.stem) + "</h3>",
      renderPracticeQuestionOrigin(question, session),
      '  <ol class="past-exam-browse-options">' + options + "</ol>",
      '  <div class="past-exam-browse-actions">',
      '    <button class="btn btn-small" type="button" data-practice-reveal="' + escapeHtml(question.id) + '">' + (revealed ? "收起答案" : "顯示答案") + "</button>",
      reviewButtonHtml(reviewQuestionKey(question)),
      renderPracticeSourceLinks(session, true),
      "  </div>",
      answer,
      revealed ? renderPastExamAnalysis(question) : "",
      "</article>"
    ].join("");
  }

  function practiceRefreshBrowseCard(questionId) {
    const card = document.getElementById("past-exam-" + questionId);
    const question = practiceQuestions.find(function (item) {
      return item.id === questionId;
    });
    if (!card || !question) {
      practiceRefreshPanel(true);
      return;
    }
    const actions = card.querySelector(".past-exam-browse-actions");
    const revealButton = actions ? actions.querySelector("[data-practice-reveal]") : null;
    if (!actions || !revealButton) {
      practiceRefreshPanel(true);
      return;
    }
    const revealed = practiceState.answersOpen || practiceState.browseAll || practiceState.browseRevealed.has(question.id);
    card.querySelectorAll(".past-exam-browse-answer, .past-exam-analysis").forEach(function (node) {
      node.remove();
    });
    const optionItems = card.querySelectorAll(".past-exam-browse-options li");
    optionItems.forEach(function (item, index) {
      item.classList.toggle("is-correct", revealed && question.answer.indexOf("ABCD"[index]) !== -1);
    });
    revealButton.textContent = revealed ? "收起答案" : "顯示答案";
    revealButton.disabled = false;
    const extra = renderPracticeBrowseAnswer(question, revealed) +
      (revealed ? renderPastExamAnalysis(question) : "");
    if (extra) {
      actions.insertAdjacentHTML("afterend", extra);
    }
    refreshReviewButtons(card);
  }

  function renderPracticeBrowse(questions) {
    const pageSize = 20;
    const pageCount = Math.max(1, Math.ceil(questions.length / pageSize));
    if (practiceState.browsePage >= pageCount) {
      practiceState.browsePage = pageCount - 1;
    }
    if (practiceState.browsePage < 0) {
      practiceState.browsePage = 0;
    }
    const start = practiceState.browsePage * pageSize;
    const pageQuestions = questions.slice(start, start + pageSize);
    const score = practiceScore(questions);
    const pagination = pageCount > 1 ? [
      '<div class="past-exam-pagination">',
      '  <button class="btn btn-small" type="button" data-practice-page="prev" ' + (practiceState.browsePage === 0 ? "disabled" : "") + ">上一頁</button>",
      "  <span>第 " + (practiceState.browsePage + 1) + " / " + pageCount + " 頁</span>",
      '  <button class="btn btn-small" type="button" data-practice-page="next" ' + (practiceState.browsePage >= pageCount - 1 ? "disabled" : "") + ">下一頁</button>",
      "</div>"
    ].join("") : "";

    return [
      '<div class="past-exam-toolbar">',
      renderPracticeModeToggle(),
      '<div class="past-exam-toolbar-actions">',
      '  <button class="btn btn-small" type="button" data-practice-browse-all>' + (practiceState.answersOpen ? "收起全部答案" : "展開全部答案") + "</button>",
      '  <button class="btn btn-small" type="button" data-practice-score-toggle aria-expanded="' + (practiceState.scoreOpen ? "true" : "false") + '">' + (practiceState.scoreOpen ? "收起計分" : "計分") + "</button>",
      practiceState.scoreOpen ? '  <span class="past-exam-score">' + practiceScoreHtml(score, questions.length) + "</span>" : "",
      renderPracticeAnswerActions(),
      "</div>",
      "</div>",
      '<div class="past-exam-browse-list">' + pageQuestions.map(renderPracticeBrowseCard).join("") + "</div>",
      pagination
    ].join("");
  }

  function renderPracticeEmpty() {
    if (practiceState && practiceState.wrongOnly) {
      return [
        '<div class="past-exam-empty">',
        "  <h2>目前沒有答錯題目</h2>",
        "  <p>按左側「回開始練習」回到完整題目。</p>",
        "</div>"
      ].join("");
    }
    if (practiceState && practiceState.mock && practiceState.mock.active) {
      return [
        '<div class="past-exam-empty">',
        "  <h2>此科目目前沒有模擬考題目</h2>",
        "  <p>切換其他科目，或退出模擬考改用年度練習。</p>",
        '  <button class="btn btn-primary" type="button" data-practice-mock-toggle>退出模擬考</button>',
        "</div>"
      ].join("");
    }
    if (practiceState && practiceState.chapter) {
      return [
        '<div class="past-exam-empty">',
        "  <h2>本章目前沒有符合的題目</h2>",
        "  <p>清除本章範圍後，可改用年度、科目或關鍵字尋找其他題目。</p>",
        '  <a class="btn btn-primary" href="#/past-exams">顯示全部選擇題</a>',
        "</div>"
      ].join("");
    }
    return [
      '<div class="past-exam-empty">',
      "  <h2>目前篩選沒有題目</h2>",
      "  <p>換一個年度或科目，或清除搜尋關鍵字再試一次。</p>",
      '  <button class="btn btn-primary" type="button" data-practice-clear>清除篩選</button>',
      "</div>"
    ].join("");
  }

  function renderPracticePanel() {
    ensurePracticeState();
    const questions = practiceFilteredQuestions();
    if (!questions.length) {
      return renderPracticeEmpty();
    }
    if (practiceState.index >= questions.length) {
      practiceState.index = 0;
      practiceLoadCurrent(questions);
    }
    return practiceState.mode === "browse" ? renderPracticeBrowse(questions) : renderPracticeMode(questions);
  }

  function renderEventSourceLinks(event) {
    const chapters = (event.sourceIds || []).map(getChapter).filter(Boolean);
    return chapters.map(function (chapter) {
      return '<a href="#/chapter/' + escapeHtml(chapter.id) + '">' + escapeHtml(chapterLabel(chapter)) + " " + escapeHtml(chapter.title) + "</a>";
    }).join('<span class="past-exam-origin-sep">、</span>');
  }

  function renderMacroCurrentFormulas(event) {
    const formulas = macroCurrentData.formulasById && macroCurrentData.formulasById[event.id];
    if (!Array.isArray(formulas) || !formulas.length) {
      return "";
    }
    return [
      '<div class="macro-current-formulas">',
      "  <h3>公式</h3>",
      formulas.map(function (formula) {
        return [
          '<div class="macro-current-formula">',
          '  <span class="macro-current-formula-name">' + escapeHtml(formula.name || "公式") + "</span>",
          '  <div class="macro-current-formula-math">' + renderKatex(formula.latex || "", true) + "</div>",
          formula.note ? "  <p>" + renderExplicitMathText(formula.note) + "</p>" : "",
          "</div>"
        ].join("");
      }).join(""),
      "</div>"
    ].join("");
  }

  function macroNewsItemsForEvent(eventId) {
    const items = macroCurrentData.top20 && Array.isArray(macroCurrentData.top20.items)
      ? macroCurrentData.top20.items
      : [];
    return items.filter(function (item) {
      return item.eventId === eventId;
    }).sort(function (a, b) {
      return a.rank - b.rank;
    });
  }

  function renderMacroNewsSummary(event) {
    const items = macroNewsItemsForEvent(event.id);
    if (!items.length) {
      return "";
    }
    return [
      '<div class="macro-current-news">',
      "  <h3>近兩年新聞摘要</h3>",
      "  <ul>",
      items.map(function (item) {
        return [
          "<li>",
          '  <span class="macro-current-news-rank">#' + String(item.rank || "").padStart(2, "0") + "</span>",
          '  <div class="macro-current-news-line">',
          '    <span class="macro-current-news-meta">' + escapeHtml([item.period, item.category].filter(Boolean).join(" · ")) + "</span>",
          "    <strong>" + escapeHtml(item.title || "") + "</strong>",
          "  </div>",
          '  <p class="macro-current-news-summary">' + renderExplicitMathText(item.summary || "") + "</p>",
          "</li>"
        ].join("");
      }).join(""),
      "  </ul>",
      "</div>"
    ].join("");
  }

  function renderMacroCurrentSynthesis() {
    const data = macroCurrentData.top20;
    if (!data) {
      return "";
    }
    const themes = Array.isArray(data.themes) ? data.themes : [];
    const essays = Array.isArray(data.essays) ? data.essays : [];
    const references = Array.isArray(data.references) ? data.references : [];
    return [
      '<div class="macro-current-synthesis" id="macro-current-synthesis">',
      '  <div class="macro-current-synthesis-head">',
      '    <p class="eyebrow">考前整合</p>',
      "    <h3>8 大主題與 5 題綜合申論</h3>",
      "    <p>TOP 20 的新聞摘要已整合至上方對應的 15 個主題卡；以下把重複出現的考點收斂成 8 大主題，並用 5 題申論串起跨章節架構。</p>",
      "  </div>",
      themes.length ? [
        '  <div class="macro-current-synthesis-themes">',
        '    <div class="macro-top20-theme-grid">',
        themes.map(function (theme) {
          return [
            '<article class="macro-top20-theme">',
            '  <span class="macro-top20-theme-priority">優先級 ' + String(theme.priority || "").padStart(2, "0") + "</span>",
            "  <h4>" + escapeHtml(theme.title || "") + "</h4>",
            "  <p>" + renderExplicitMathText(theme.text || "") + "</p>",
            "</article>"
          ].join("");
        }).join(""),
        "    </div>",
        "  </div>"
      ].join("") : "",
      essays.length ? [
        '  <div class="macro-current-synthesis-essays">',
        "    <h4>綜合申論</h4>",
        '    <div class="macro-top20-essay-list">',
        essays.map(function (essay, index) {
          return [
            '<article class="macro-top20-essay">',
            '  <span class="macro-top20-essay-num">申論 ' + (index + 1) + "</span>",
            "  <h4>" + escapeHtml(essay.title || "") + "</h4>",
            "  <p><strong>答題方向</strong> " + renderExplicitMathText(essay.answer || "") + "</p>",
            "</article>"
          ].join("");
        }).join(""),
        "    </div>",
        "  </div>"
      ].join("") : "",
      data.note ? '  <p class="macro-top20-note">' + renderExplicitMathText(data.note) + "</p>" : "",
      references.length ? [
        '  <div class="macro-top20-refs"><span>參考資料</span>',
        references.map(function (ref) {
          return '<a href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(ref.label) + "</a>";
        }).join(""),
        "  </div>"
      ].join("") : "",
      "</div>"
    ].join("");
  }

  function renderMacroCurrentEvents() {
    const meta = macroCurrentData.meta || {};
    return [
      '<div class="page macro-current-page">',
      '  <section class="macro-current-hero">',
      '    <p class="eyebrow">考前猜題 · 近二年時事</p>',
      '    <h1>' + escapeHtml(meta.title || "近二年重要國際金融時事與總經政策") + '</h1>',
      '    <p class="lede">' + escapeHtml(meta.note || "") + '</p>',
      '    <div class="macro-current-actions">',
      '      <a class="btn btn-primary" href="#/exam-forecast">回考前猜題</a>',
      '      <a class="btn" href="#/past-exams">回考古題練習庫</a>',
      '      <a class="btn" href="#/past-exams/written">練計算／申論題</a>',
      '    </div>',
      '  </section>',
      '  <div class="macro-current-section-head">',
      '    <p class="eyebrow">15 個主題深入整理</p>',
      "    <h2>時事主題與考試框架</h2>",
      "  </div>",
      '  <div class="macro-current-list">' + macroCurrentEvents.map(function (event) {
        return [
          '<article class="macro-current-card" id="macro-event-' + escapeHtml(event.id) + '">',
          '  <div class="macro-current-card-head">',
          '    <span class="macro-current-period">' + escapeHtml(event.period || "") + '</span>',
          '    <h2>' + escapeHtml(event.title) + '</h2>',
          '  </div>',
          '  <div class="macro-current-summary">' + event.summary.map(function (text) {
            return '<p>' + renderInlineMath(text) + '</p>';
          }).join("") + '</div>',
          renderMacroNewsSummary(event),
          renderMacroCurrentFormulas(event),
          '  <div class="macro-current-points"><h3>考試重點</h3><ul>' + event.points.map(function (point) {
            return '<li>' + renderInlineMath(point) + '</li>';
          }).join("") + '</ul></div>',
          '  <div class="macro-current-sources"><span>對應章節</span>' + renderEventSourceLinks(event) + '</div>',
          Array.isArray(event.references) && event.references.length
            ? '  <div class="macro-current-references"><span>參考資料</span>' + event.references.map(function (ref) {
                return '<a href="' + escapeHtml(ref.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(ref.label) + "</a>";
              }).join("") + "</div>"
            : "",
          '</article>'
        ].join("");
      }).join("") + '</div>',
      renderMacroCurrentSynthesis(),
      '</div>'
    ].join("");
  }

  function forecastPriorityClass(priority) {
    if (priority === "最高") {
      return "is-top";
    }
    if (priority === "高") {
      return "is-high";
    }
    return "is-mid";
  }

  function forecastLevelLabel(question) {
    if (question.level === "多層" && Array.isArray(question.levels) && question.levels.length) {
      return question.levels.length > 1 ? question.levels.join("＋") : question.levels[0];
    }
    return question.level || "基礎";
  }

  function renderForecastAnswerBlock(answerId) {
    const paragraphs = forecastAnswers[answerId];
    if (!Array.isArray(paragraphs) || !paragraphs.length) {
      return "";
    }
    return '<details class="forecast-answer"><summary>完整參考解答</summary><div class="forecast-answer-body">' + paragraphs.map(function (paragraph) {
      return "<p>" + renderInlineMath(paragraph) + "</p>";
    }).join("") + "</div></details>";
  }

  function forecastFormulaEntries(question) {
    const refs = question && question.topic && forecastData.topicFormulas ? forecastData.topicFormulas[question.topic] : null;
    if (!Array.isArray(refs) || !refs.length) {
      return [];
    }
    const library = forecastData.formulas && forecastData.formulas[question.subject];
    const byName = new Map((Array.isArray(library) ? library : []).map(function (formula) {
      return [formula.name, formula];
    }));
    return refs.map(function (ref) {
      if (typeof ref === "string") {
        return byName.get(ref) || null;
      }
      return ref && ref.latex ? ref : null;
    }).filter(Boolean);
  }

  function renderForecastQuestionFormulas(question) {
    const formulas = forecastFormulaEntries(question);
    if (!formulas.length) {
      return "";
    }
    return [
      '<details class="forecast-question-formulas">',
      '  <summary>本題公式 <span>' + formulas.length + "</span></summary>",
      '  <div class="forecast-question-formula-list">',
      formulas.map(function (formula) {
        return [
          '<div class="forecast-question-formula">',
          '  <span class="forecast-question-formula-name">' + escapeHtml(formula.name || "公式") + "</span>",
          '  <div class="forecast-formula-math">' + renderInlineMath("\\(\\displaystyle " + (formula.latex || "") + "\\)") + "</div>",
          formula.note ? "  <p>" + renderExplicitMathText(formula.note) + "</p>" : "",
          "</div>"
        ].join("");
      }).join(""),
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderForecastSeries(question) {
    const parts = Array.isArray(question.parts) ? question.parts : [];
    const meta = [];
    if (question.topic) {
      meta.push('<span><strong>主題</strong> ' + escapeHtml(question.topic) + "</span>");
    }
    if (question.seriesTitle) {
      meta.push('<span><strong>系列</strong> ' + escapeHtml(question.seriesTitle) + "</span>");
    }
    const chapters = Array.isArray(question.chapters) ? question.chapters : [];
    const chapterLinks = chapters.map(function (chapterId) {
      const chapter = getChapter(chapterId);
      return chapter ? '<a href="#/chapter/' + encodeURIComponent(chapter.id) + '">' + escapeHtml(chapter.title) + "</a>" : "";
    }).filter(Boolean).join("");
    if (chapterLinks) {
      meta.push('<span class="forecast-related-chapters"><strong>相關章節</strong> ' + chapterLinks + "</span>");
    }
    const event = question.eventId ? macroCurrentEventMap.get(question.eventId) : null;
    if (event) {
      meta.push('<span><strong>相關時事</strong> <a href="#/macro-current?event=' + encodeURIComponent(event.id) + '">' + escapeHtml(event.title) + "</a></span>");
    }
    return [
      '<details class="forecast-question forecast-series" id="forecast-' + escapeHtml(question.id) + '" data-level="多層" data-levels="' + escapeHtml((question.levels || []).join(" ")) + '" data-topic="' + escapeHtml(question.topic || "") + '" data-type="' + escapeHtml(question.type) + '">',
      '  <summary>',
      '    <span class="forecast-question-num">' + String(question.number).padStart(2, "0") + "</span>",
      '    <span class="forecast-question-title">' + escapeHtml(question.title) + "</span>",
      '    <span class="forecast-level is-series">' + escapeHtml(forecastLevelLabel(question)) + '</span>',
      '    <span class="forecast-chip">多部分題組</span>',
      '    <span class="forecast-priority ' + forecastPriorityClass(question.priority) + '">' + escapeHtml(question.priority) + "</span>",
      "  </summary>",
      '  <div class="forecast-question-body">',
      '    <p class="forecast-scenario">' + renderInlineMath(question.scenario) + "</p>",
      '    <div class="forecast-question-meta">' + meta.join("") + "</div>",
      (question.scoring || question.trap) ? '    <div class="forecast-exam-tip"><div><strong>得分關鍵</strong><p>' + renderInlineMath(question.scoring || "") + '</p></div><div><strong>易錯點</strong><p>' + renderInlineMath(question.trap || "") + "</p></div></div>" : "",
      renderForecastQuestionFormulas(question),
      '    <div class="forecast-series-parts">',
      parts.map(function (part, index) {
        return [
          '      <article class="forecast-series-part">',
          '        <div class="forecast-part-head"><span class="forecast-part-label">Part ' + String.fromCharCode(65 + index) + '</span><span class="forecast-level ' + (part.level === "進階" ? "is-advanced" : "") + '">' + escapeHtml(part.level) + '</span><h4>' + escapeHtml(part.title) + "</h4></div>",
          '        <p class="forecast-scenario">' + renderInlineMath(part.scenario) + "</p>",
          '        <div class="forecast-ask"><h4>可能問法</h4><ul>' + (part.ask || []).map(function (item) {
            return "<li>" + renderInlineMath(item) + "</li>";
          }).join("") + "</ul></div>",
          '        <div class="forecast-focus"><strong>作答方向</strong><p>' + renderInlineMath(part.focus || "") + "</p></div>",
          renderForecastAnswerBlock(part.answerId || part.id),
          '        <div class="forecast-review-action">' + reviewButtonHtml(reviewForecastKey(question, part)) + "</div>",
          "      </article>"
        ].join("");
      }).join(""),
      "    </div>",
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderForecastQuestion(question) {
    if (Array.isArray(question.parts) && question.parts.length > 1) {
      return renderForecastSeries(question);
    }
    const priorityClass = forecastPriorityClass(question.priority);
    const asks = Array.isArray(question.ask) ? question.ask : [];
    const level = forecastLevelLabel(question);
    const levelClass = level === "進階" ? " is-advanced" : "";
    const chapters = Array.isArray(question.chapters) ? question.chapters : [];
    const chapterLinks = chapters.map(function (chapterId) {
      const chapter = getChapter(chapterId);
      if (!chapter) {
        return "";
      }
      return '<a href="#/chapter/' + encodeURIComponent(chapter.id) + '">' + escapeHtml(chapter.title) + "</a>";
    }).filter(Boolean).join("");
    const event = question.eventId ? macroCurrentEventMap.get(question.eventId) : null;
    return [
      '<details class="forecast-question" id="forecast-' + escapeHtml(question.id) + '" data-level="' + escapeHtml(level) + '" data-levels="' + escapeHtml(level) + '" data-topic="' + escapeHtml(question.topic || "") + '" data-type="' + escapeHtml(question.type) + '">',
      '  <summary>',
      '    <span class="forecast-question-num">' + String(question.number).padStart(2, "0") + "</span>",
      '    <span class="forecast-question-title">' + escapeHtml(question.title) + "</span>",
      '    <span class="forecast-level' + levelClass + '">' + escapeHtml(level) + "</span>",
      '    <span class="forecast-chip">' + escapeHtml(question.type) + "</span>",
      '    <span class="forecast-priority ' + priorityClass + '">' + escapeHtml(question.priority) + "</span>",
      "  </summary>",
      '  <div class="forecast-question-body">',
      '    <p class="forecast-scenario">' + renderInlineMath(question.scenario) + "</p>",
      '    <div class="forecast-question-meta">',
      question.topic ? '      <span><strong>主題</strong> ' + escapeHtml(question.topic) + "</span>" : "",
      question.seriesTitle ? '      <span><strong>系列</strong> ' + escapeHtml(question.seriesTitle) + "</span>" : "",
      chapterLinks ? '      <span class="forecast-related-chapters"><strong>相關章節</strong> ' + chapterLinks + "</span>" : "",
      event ? '      <span><strong>相關時事</strong> <a href="#/macro-current?event=' + encodeURIComponent(event.id) + '">' + escapeHtml(event.title) + "</a></span>" : "",
      "    </div>",
      '    <div class="forecast-ask"><h4>可能問法</h4><ul>' + asks.map(function (item) {
        return "<li>" + renderInlineMath(item) + "</li>";
      }).join("") + "</ul></div>",
      '    <div class="forecast-focus"><strong>作答方向</strong><p>' + renderInlineMath(question.focus) + "</p></div>",
      renderForecastQuestionFormulas(question),
      (question.scoring || question.trap) ? '    <div class="forecast-exam-tip"><div><strong>得分關鍵</strong><p>' + renderInlineMath(question.scoring || "") + '</p></div><div><strong>易錯點</strong><p>' + renderInlineMath(question.trap || "") + "</p></div></div>" : "",
      renderForecastAnswerBlock(question.answerId || question.id),
      '    <div class="forecast-review-action">' + reviewButtonHtml(reviewForecastKey(question, null)) + "</div>",
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderForecastFormulaGroup(title, formulas) {
    return [
      '<div class="forecast-formula-group">',
      '  <h3>' + escapeHtml(title) + "</h3>",
      '  <dl class="forecast-formula-list">' + (formulas || []).map(function (formula) {
        return [
          "<div>",
          "  <dt>" + escapeHtml(formula.name) + "</dt>",
          '  <dd><span class="forecast-formula-math">' + renderInlineMath("\\(\\displaystyle " + formula.latex + "\\)") + "</span>",
          "  <small>" + renderInlineMath(formula.note || "") + "</small></dd>",
          "</div>"
        ].join("");
      }).join("") + "</dl>",
      "</div>"
    ].join("");
  }

  function renderForecastSensitivityNotes(items) {
    const notes = Array.isArray(items) ? items : [];
    return notes.length ? '<ul class="forecast-sensitivity-notes">' + notes.map(function (item) {
      return "<li>" + renderInlineMath(item) + "</li>";
    }).join("") + "</ul>" : "";
  }

  function renderDcfSensitivity(dcf) {
    if (!dcf || !Array.isArray(dcf.rows) || !Array.isArray(dcf.columns)) {
      return "";
    }
    return [
      '<article class="forecast-sensitivity-card">',
      '  <h3>' + escapeHtml(dcf.title || "DCF 敏感度") + "</h3>",
      dcf.note ? '  <p class="forecast-sensitivity-note">' + renderInlineMath(dcf.note) + "</p>" : "",
      '  <div class="forecast-table-wrap"><table class="forecast-table forecast-sensitivity-table"><thead><tr>',
      dcf.columns.map(function (column) {
        return "<th>" + escapeHtml(column) + "</th>";
      }).join(""),
      "</tr></thead><tbody>",
      dcf.rows.map(function (row, rowIndex) {
        return "<tr><th scope=\"row\">" + escapeHtml(row.label) + "</th>" + (row.values || []).map(function (value, colIndex) {
          const isBase = rowIndex === dcf.baseRow && colIndex === dcf.baseCol;
          return "<td" + (isBase ? ' class="is-base"' : "") + ">" + escapeHtml(value) + "</td>";
        }).join("") + "</tr>";
      }).join(""),
      "</tbody></table></div>",
      renderForecastSensitivityNotes(dcf.highlights),
      "</article>"
    ].join("");
  }

  function renderBondSensitivity(bond) {
    if (!bond || !Array.isArray(bond.rows) || !Array.isArray(bond.columns)) {
      return "";
    }
    return [
      '<article class="forecast-sensitivity-card">',
      '  <h3>' + escapeHtml(bond.title || "債券敏感度") + "</h3>",
      bond.note ? '  <p class="forecast-sensitivity-note">' + renderInlineMath(bond.note) + "</p>" : "",
      '  <div class="forecast-table-wrap"><table class="forecast-table forecast-sensitivity-table"><thead><tr>',
      bond.columns.map(function (column) {
        return "<th>" + escapeHtml(column) + "</th>";
      }).join(""),
      "</tr></thead><tbody>",
      bond.rows.map(function (row, rowIndex) {
        return "<tr" + (rowIndex === bond.baseRow ? ' class="is-base-row"' : "") + "><th scope=\"row\">" + escapeHtml(row.label) + "</th>" + (row.values || []).map(function (value) {
          return "<td>" + escapeHtml(value) + "</td>";
        }).join("") + "</tr>";
      }).join(""),
      "</tbody></table></div>",
      renderForecastSensitivityNotes(bond.highlights),
      "</article>"
    ].join("");
  }

  function renderForecastSensitivitySection(sensitivity) {
    if (!sensitivity) {
      return "";
    }
    const hasDcf = sensitivity.dcf && Array.isArray(sensitivity.dcf.rows);
    const hasBond = sensitivity.bond && Array.isArray(sensitivity.bond.rows);
    if (!hasDcf && !hasBond) {
      return "";
    }
    return [
      '<section class="forecast-section forecast-sensitivity" id="forecast-sensitivity">',
      '  <div class="forecast-section-head"><div><p class="eyebrow">敏感度分析</p><h2>兩個最常考的計算題：DCF 與債券</h2><p>' + renderInlineMath(sensitivity.intro || "") + "</p></div><span>2 組</span></div>",
      '  <div class="forecast-sensitivity-grid">',
      hasDcf ? renderDcfSensitivity(sensitivity.dcf) : "",
      hasBond ? renderBondSensitivity(sensitivity.bond) : "",
      "  </div>",
      "  </section>"
    ].join("");
  }

  function renderExamForecastPage(activeSubject) {
    const subjectFilter = activeSubject === "macro" || activeSubject === "investment" || activeSubject === "accounting" || activeSubject === "law" ? activeSubject : "all";
    const showAll = subjectFilter === "all";
    const meta = forecastData.meta || {};
    const questions = Array.isArray(forecastData.questions) ? forecastData.questions : [];
    const integrated = Array.isArray(forecastData.integrated) ? forecastData.integrated : [];
    const indicators = Array.isArray(forecastData.indicators) ? forecastData.indicators : [];
    const strategy = Array.isArray(forecastData.strategy) ? forecastData.strategy : [];
    const sensitivity = forecastData.sensitivity || null;
    const formulas = forecastData.formulas || {};
    const subjectDefs = [
      { id: "macro", name: "總體經濟學" },
      { id: "investment", name: "投資學" },
      { id: "accounting", name: "會計學" },
      { id: "law", name: "證券法規" }
    ];
    const subjectCounts = {};
    subjectDefs.forEach(function (subject) {
      subjectCounts[subject.id] = questions.filter(function (question) { return question.subject === subject.id; }).length;
    });
    const visibleSubjects = showAll ? subjectDefs : subjectDefs.filter(function (subject) { return subject.id === subjectFilter; });
    const formulaCount = subjectDefs.reduce(function (sum, subject) {
      return sum + (Array.isArray(formulas[subject.id]) ? formulas[subject.id].length : 0);
    }, 0);
    const visibleFormulaCount = showAll ? formulaCount : (Array.isArray(formulas[subjectFilter]) ? formulas[subjectFilter].length : 0);
    const filterQuestions = showAll ? questions : questions.filter(function (question) { return question.subject === subjectFilter; });
    const filterTypes = Array.from(new Set(filterQuestions.map(function (question) { return question.type; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, "zh-Hant"); });
    const filterTopics = Array.from(new Set(filterQuestions.map(function (question) { return question.topic; }).filter(Boolean))).sort(function (a, b) { return a.localeCompare(b, "zh-Hant"); });
    const allParts = [];
    questions.forEach(function (question) {
      if (Array.isArray(question.parts) && question.parts.length) {
        question.parts.forEach(function (part) { allParts.push(part); });
      } else {
        allParts.push({ level: question.level });
      }
    });
    const totalParts = allParts.length;
    const totalQuestions = questions.length;
    const coverageRows = subjectDefs.map(function (subject) {
      const info = getSubject(subject.id);
      return {
        id: subject.id,
        name: subject.name,
        chapters: info ? info.chapters.length : 0,
        mcq: practiceSubjectQuestionCount(subject.id),
        written: writtenSubjectQuestionCount(subject.id),
        forecast: subjectCounts[subject.id]
      };
    });
    const formulaGroups = visibleSubjects.filter(function (subject) {
      return Array.isArray(formulas[subject.id]) && formulas[subject.id].length > 0;
    }).map(function (subject) {
      return renderForecastFormulaGroup(subject.name, formulas[subject.id]);
    }).join("");
    return [
      '<div class="page forecast-page">',
      '  <section class="forecast-hero">',
      '    <p class="eyebrow">考前猜題 · ' + escapeHtml(meta.examPeriod || "2026 年 12 月") + "</p>",
      "    <h1>" + escapeHtml(meta.title || "考前猜題") + "</h1>",
      '    <p class="lede">' + escapeHtml(meta.subtitle || "") + "</p>",
      '    <p class="forecast-disclaimer">' + escapeHtml(meta.note || "") + "</p>",
      "  </section>",
      renderMacroCurrentEventsCard(),
      '  <nav class="forecast-tabs" aria-label="考前猜題科目">',
      '    <a class="forecast-tab' + (showAll ? " is-active" : "") + '" href="#/exam-forecast"' + (showAll ? ' aria-current="page"' : "") + '>全部 ' + totalQuestions + ' 題組</a>',
      subjectDefs.map(function (subject) {
        return '    <a class="forecast-tab' + (subjectFilter === subject.id ? " is-active" : "") + '" href="#/exam-forecast?subject=' + subject.id + '"' + (subjectFilter === subject.id ? ' aria-current="page"' : "") + '>' + escapeHtml(subject.name) + " " + subjectCounts[subject.id] + " 題組</a>";
      }).join("\n"),
      "  </nav>",
      '  <section class="forecast-filter-bar" data-forecast-filter-bar aria-label="考前猜題篩選">',
      '    <label class="forecast-filter-search"><span>搜尋</span><input type="search" data-forecast-search placeholder="主題、題型或關鍵字…" autocomplete="off"></label>',
      '    <label><span>程度</span><select data-forecast-level><option value="all">全部</option><option value="基礎">基礎</option><option value="進階">進階</option></select></label>',
      '    <label><span>題型</span><select data-forecast-type><option value="all">全部</option>' + filterTypes.map(function (type) { return '<option value="' + escapeHtml(type) + '">' + escapeHtml(type) + "</option>"; }).join("") + "</select></label>",
      '    <label><span>主題</span><select data-forecast-topic><option value="all">全部</option>' + filterTopics.map(function (topic) { return '<option value="' + escapeHtml(topic) + '">' + escapeHtml(topic) + "</option>"; }).join("") + "</select></label>",
      '    <button class="btn btn-small" type="button" data-forecast-clear>清除</button>',
      '    <span class="forecast-filter-count" data-forecast-filter-count>顯示 ' + filterQuestions.length + ' / ' + filterQuestions.length + ' 題組</span>',
      "  </section>",
      '  <section class="forecast-directions">' + (forecastData.directions || []).map(function (item) {
        return [
          '<article class="forecast-direction">',
          "  <h2>" + escapeHtml(item.title) + "</h2>",
          "  <p>" + renderInlineMath(item.text) + "</p>",
          "</article>"
        ].join("");
      }).join("") + "</section>",
      showAll ? [
        '  <section class="forecast-section" id="forecast-coverage">',
        '    <div class="forecast-section-head"><div><p class="eyebrow">覆蓋檢查</p><h2>四科章節、考古題與解答覆蓋</h2><p>確認每個科目都有章節重點、考古題解析與考前猜題。</p></div><span>4 科</span></div>',
        '    <div class="forecast-table-wrap"><table class="forecast-table"><thead><tr><th>科目</th><th>章節</th><th>選擇題</th><th>計算／申論</th><th>考前猜題（題組）</th></tr></thead><tbody>',
        coverageRows.map(function (row) {
          return "<tr><td>" + escapeHtml(row.name) + "</td><td>" + row.chapters + "</td><td>" + row.mcq + "</td><td>" + row.written + "</td><td>" + row.forecast + "</td></tr>";
        }).join(""),
        "</tbody></table></div>",
        '    <p class="forecast-count-note">證券四科 3,836 題選擇題均有逐選項解析，全站 7,399 題選擇題均可查看解析；666 題計算／申論均有參考解答；137 個章節均有名詞、重點與考古題出處。四科考前猜題合計 ' + totalQuestions + ' 題組、' + totalParts + ' 個部分。</p>',
        "  </section>"
      ].join("") : "",
      visibleSubjects.map(function (subject) {
        const subjectQuestions = questions.filter(function (question) { return question.subject === subject.id; });
        const levelDefs = [
          { id: "基礎", label: "基礎題" },
          { id: "進階", label: "進階題" },
          { id: "多層", label: "多部分題組" }
        ];
        const levels = levelDefs.filter(function (level) {
          return subjectQuestions.some(function (question) { return (question.level || "基礎") === level.id; });
        });
        return [
          '  <section class="forecast-section forecast-subject" id="forecast-subject-' + subject.id + '">',
          '    <div class="forecast-section-head"><div><p class="eyebrow">科目題庫</p><h2>' + escapeHtml(subject.name) + "：" + subjectQuestions.length + ' 題組</h2><p>' + ((subject.id === "accounting" || subject.id === "law") ? "此為重點 " + subjectQuestions.length + " 題組，未涵蓋全部章節；請搭配章節與考古題複習。" : "依主題與 level 分組；多部分題組包含基礎與進階兩個部分，數字為教學假設。") + '</p></div><span>' + subjectQuestions.length + " 題組</span></div>",
          levels.map(function (level) {
            const levelQuestions = subjectQuestions.filter(function (question) { return (question.level || "基礎") === level.id; });
            return [
              '    <div class="forecast-level-block">',
              '      <div class="forecast-level-head"><h3>' + escapeHtml(level.label) + '</h3><span>' + levelQuestions.length + ' 題組</span></div>',
              '      <div class="forecast-question-list">' + levelQuestions.map(renderForecastQuestion).join("") + "</div>",
              "    </div>"
            ].join("");
          }).join(""),
          "  </section>"
        ].join("");
      }).join(""),
      (showAll || subjectFilter === "investment") ? renderForecastSensitivitySection(sensitivity) : "",
      showAll ? [
        '  <section class="forecast-section" id="forecast-integrated">',
        '    <div class="forecast-section-head"><div><p class="eyebrow">整合題</p><h2>如果只練 6 題，先練這些</h2><p>把多個章節串成一個完整案例，適合申論與計算混合題。</p></div><span>' + integrated.length + " 組</span></div>",
        '    <div class="forecast-integrated-grid">' + integrated.map(function (item) {
          return [
            '<article class="forecast-integrated-card">',
            '  <div class="forecast-integrated-head"><span>' + String(item.number).padStart(2, "0") + "</span><h3>" + escapeHtml(item.title) + '</h3><em class="forecast-priority ' + forecastPriorityClass(item.priority) + '">' + escapeHtml(item.priority) + "</em></div>",
            "  <ol>" + (item.steps || []).map(function (step) {
              return "<li>" + renderInlineMath(step) + "</li>";
            }).join("") + "</ol>",
            '  <p class="forecast-why"><strong>為什麼優先</strong> ' + renderInlineMath(item.why || "") + "</p>",
            '  <div class="forecast-review-action">' + reviewButtonHtml(reviewIntegratedKey(item)) + "</div>",
            "</article>"
          ].join("");
        }).join("") + "</div>",
        "  </section>"
      ].join("") : "",
      formulaGroups ? [
        '  <section class="forecast-section" id="forecast-formulas">',
        '    <div class="forecast-section-head"><div><p class="eyebrow">公式</p><h2>考前整合公式</h2><p>同一主題的基礎、進階與變形放在一起；先確認變數定義與單位，再代入數字。</p></div><span>' + visibleFormulaCount + " 條</span></div>",
        '    <div class="forecast-formula-grid">' + formulaGroups + "</div>",
        "  </section>"
      ].join("") : [
        '  <div class="notice"><strong>本科提示：</strong>證券法規以條文、程序、構成要件與案例適用為主，不另列公式；請搭配考古題逐選項解析複習。</div>'
      ].join(""),
      '  <section class="forecast-section" id="forecast-indicators">',
      '    <div class="forecast-section-head"><div><p class="eyebrow">時事</p><h2>考前要追蹤的數字</h2><p>截至 ' + escapeHtml(meta.updated || "") + "；考試前請更新官方數據，不要死背單一價格。</p></div><span>" + indicators.length + " 項</span></div>",
      '    <div class="forecast-table-wrap"><table class="forecast-table"><thead><tr><th>主題</th><th>參考值</th><th>考試要會分析什麼</th></tr></thead><tbody>' + indicators.map(function (item) {
        return "<tr><td>" + escapeHtml(item.name) + "</td><td>" + escapeHtml(item.value) + "</td><td>" + renderInlineMath(item.read) + "</td></tr>";
      }).join("") + "</tbody></table></div>",
      "  </section>",
      '  <section class="forecast-section" id="forecast-strategy">',
      '    <div class="forecast-section-head"><div><p class="eyebrow">準備順序</p><h2>時間有限時這樣練</h2><p>先拿計算題基本分，再做跨章節整合，最後限時寫申論。</p></div></div>',
      '    <div class="forecast-strategy-grid">' + strategy.map(function (item, index) {
        return '<article class="forecast-strategy-card"><span>' + String(index + 1).padStart(2, "0") + "</span><h3>" + escapeHtml(item.title) + "</h3><p>" + renderInlineMath(item.text) + "</p></article>";
      }).join("") + "</div>",
      "  </section>",
      '  <div class="notice"><strong>再次提醒：</strong>' + escapeHtml(meta.note || "") + "</div>",
      "</div>"
    ].join("");
  }

  const QUESTION_GROUP_OVERRIDES_KEY = "analyst-question-group-overrides-v1";
  const QUESTION_GROUP_THEORY_PATTERN = /(誰|何人|代表人物|提出者|諾貝爾|經濟學家|學者|學派|由誰|哪位|理論[^。；]{0,24}(提出|主張|代表))/;
  const QUESTION_GROUP_SUBJECT_LABELS = {
    "macro": "總體經濟學",
    "investment": "投資學",
    "accounting": "會計學",
    "law": "證券法規",
    "futures-law": "期貨法規",
    "futures-risk": "風險管理",
    "futures-derivatives": "期貨衍生性商品"
  };

  function questionGroupSubjectLabel(subject) {
    const id = typeof subject === "string" ? subject : (subject && subject.id);
    return QUESTION_GROUP_SUBJECT_LABELS[id] || (subject && subject.name) || id || "科目";
  }

  const QUESTION_GROUP_MACRO_SPECIAL_LABEL = "專有學派名詞及代表人物事件";
  const QUESTION_GROUP_SPECIAL_LABELS = {
    "macro": QUESTION_GROUP_MACRO_SPECIAL_LABEL,
    "investment": "專有名詞、理論與代表人物",
    "accounting": "專有名詞、準則與重要事件",
    "law": "專有名詞、制度與重要事件",
    "futures-law": "專有名詞、制度與重要事件",
    "futures-risk": "專有名詞、模型與代表人物",
    "futures-derivatives": "專有名詞、理論與代表人物"
  };
  const QUESTION_GROUP_SPECIAL_TITLES = {
    "macro": "學派、代表人物與國際貨幣事件",
    "investment": "理論、人物與市場重要概念",
    "accounting": "準則、制度與重要事件",
    "law": "制度、修法與重要事件",
    "futures-law": "制度、修法與重要事件",
    "futures-risk": "模型、協定與代表人物事件",
    "futures-derivatives": "理論、模型與代表人物事件"
  };
  const QUESTION_GROUP_SPECIAL_ASK = /(何者|下列|敘述|說明|定義|意義|特性|方法|理論|假說|模型|學派|提出|誰|哪位|代表|觀點|看法|主張|稱為|功能|目的|限制|假設|分類|形式|差異|比較|正確|錯誤|非|主要|哪一|何種)/i;
  const QUESTION_GROUP_SPECIAL_CALC = /(計算|求(?:出|算|解|值|得)|多少|約為|為多少|已知|假設[^。；]{0,24}[0-9]|報酬率[^。；]{0,16}[0-9]|β[^。；]{0,12}[0-9]|標準差[^。；]{0,16}[0-9]|價格[^。；]{0,12}\$|\$[0-9]|％|%)/i;
  const QUESTION_GROUP_SPECIAL_PATTERNS = {
    "investment": /(效率市場|行為財務|展望理論|隨機漫步|投資組合理論|資本資產定價|CAPM|套利定價|APT|Black[–-]?Scholes|Fama-French|道氏理論|道瓊理論|Markowitz|馬可維茲|Sharpe|夏普|Treynor|崔納|Jensen|詹森|Gordon|高登|Modigliani|米勒|Dow|道氏|Elliott|艾略特|Graham|葛拉漢|Buffett|巴菲特|Soros|索羅斯|Sortino|Kahneman|Tversky|Mazuy|諾貝爾|馬凱爾|Malkiel|效率市場假說|行為財務學)/i,
    "accounting": /(IFRS|IAS|國際財務報導準則|國際會計準則|財務會計準則|評價準則|審計準則|證券發行人財務報告編製準則|關係企業合併營業報告書|杜邦|Dupont|安隆|博達|樂陞|力霸|舞弊|公司治理)/i,
    "law": /(樂陞|博達|安隆|兆豐|南山|必翔|浩鼎|黑心油|弊案|掏空|背信|非常規交易|修法|修正|增訂|釋字|大法官|吹哨者|公司治理藍圖|主動式交易所交易基金|COVID-19)/i,
    "futures-law": /(修正|增訂|公布|行政院核准|合作協定|主動式交易所交易基金|霸菱|非法期貨|地下期貨|代操|吸金)/i
  };
  const QUESTION_GROUP_SPECIAL_IDS = {
    "futures-risk": new Set([
      "futures-105Q2-futures-risk-written-3",
      "futures-105Q2-futures-risk-17",
      "futures-105Q2-futures-risk-20",
      "futures-105Q2-futures-risk-22",
      "futures-105Q2-futures-risk-23",
      "futures-105Q2-futures-risk-24",
      "futures-105Q2-futures-risk-25",
      "futures-105Q3-futures-risk-09",
      "futures-105Q3-futures-risk-21",
      "futures-105Q3-futures-risk-22",
      "futures-105Q3-futures-risk-28",
      "futures-105Q3-futures-risk-30",
      "futures-105Q4-futures-risk-33",
      "futures-106Q4-futures-risk-written-1",
      "futures-107Q2-futures-risk-25",
      "futures-107Q3-futures-risk-24",
      "futures-112Q1-futures-risk-25",
      "futures-112Q1-futures-risk-29",
      "futures-112Q3-futures-risk-23",
      "futures-113Q1-futures-risk-written-3",
      "futures-113Q1-futures-risk-33",
      "futures-114Q3-futures-risk-04",
      "futures-115Q2-futures-risk-written-1",
      "futures-115Q2-futures-risk-15"
    ]),
    "futures-derivatives": new Set([
      "futures-105Q1-futures-derivatives-04",
      "futures-105Q1-futures-derivatives-09",
      "futures-105Q1-futures-derivatives-26",
      "futures-105Q3-futures-derivatives-33",
      "futures-105Q4-futures-derivatives-02",
      "futures-105Q4-futures-derivatives-32",
      "futures-106Q1-futures-derivatives-25",
      "futures-106Q1-futures-derivatives-34",
      "futures-107Q1-futures-derivatives-21",
      "futures-107Q3-futures-derivatives-27",
      "futures-107Q4-futures-derivatives-02",
      "futures-107Q4-futures-derivatives-17",
      "futures-109Q2-futures-derivatives-09",
      "futures-109Q2-futures-derivatives-22",
      "futures-109Q4-futures-derivatives-29",
      "futures-110Q1-futures-derivatives-20",
      "futures-110Q2-futures-derivatives-27",
      "futures-111Q1-futures-derivatives-17",
      "futures-111Q3-futures-derivatives-22",
      "futures-111Q3-futures-derivatives-23",
      "futures-112Q2-futures-derivatives-02",
      "futures-112Q2-futures-derivatives-08",
      "futures-112Q3-futures-derivatives-16",
      "futures-112Q3-futures-derivatives-20",
      "futures-113Q1-futures-derivatives-written-2",
      "futures-113Q1-futures-derivatives-05",
      "futures-113Q2-futures-derivatives-written-2",
      "futures-114Q1-futures-derivatives-written-3",
      "futures-114Q1-futures-derivatives-21",
      "futures-115Q1-futures-derivatives-11",
      "futures-115Q1-futures-derivatives-29",
      "futures-115Q2-futures-derivatives-26"
    ])
  };

  function questionGroupSpecialLabel(subjectId) {
    return QUESTION_GROUP_SPECIAL_LABELS[subjectId] || "專有名詞與重要事件";
  }

  function questionGroupSpecialTitle(subjectId) {
    return QUESTION_GROUP_SPECIAL_TITLES[subjectId] || "專有名詞與重要事件";
  }

  const QUESTION_GROUP_MACRO_SPECIAL_DIRECT = /(古典學派|新興古典|新古典學派|新興凱因斯|貨幣學派|實質景氣循環|供給面學派|奧地利學派|芝加哥學派|凱因斯學派|Keynesians?\s*學派|重貨幣學派|理性預期|盧卡斯|Lucas|基蘭德|Kydland|普雷斯科特|Prescott|亞當[·‧.]?史密斯|Adam Smith|傅利曼|Friedman|海耶克|Hayek|熊彼德|Schumpeter|李嘉圖|Ricardo|馬斯垂克|Maastricht|牙買加|Jamaica|布雷頓森林|Bretton Woods|史密森|Smithsonian|黃金本位|金本位|黃金去貨幣化|廣場協議|廣場協定|創造性毀滅|比較利益定律|諾貝爾經濟學獎(?:的)?得主|哪一位經濟學家|哪位經濟學家|哪一位學者|哪位學者)/i;
  const QUESTION_GROUP_MACRO_SPECIAL_ASK = /(學派|理論|主張|認為|稱為|何人|哪位|誰|條約|協定|簽署|體系|黃金|匯率|哪一位)/;
  const QUESTION_GROUP_MACRO_SPECIAL_OPTIONS = /(馬斯垂克|牙買加|布雷頓森林|李嘉圖|理性預期|盧卡斯|路卡斯|Kydland|Prescott|古典學派|新興古典|新興凱因斯|貨幣學派|實質景氣循環|供給學派|學派)/i;
  const QUESTION_GROUP_MACRO_SPECIAL_CALC = /(模型如下|生產函數|消費\s*C\s*=|投資\s*I\s*=|貨幣需求\s*L\s*=|請算出|請求出|圖形分析|均衡所得|IS[-\s]?LM|AD[-\s]?AS|繪圖)/i;

  function questionGroupMacroSpecialMatch(question, type) {
    const stem = String(question && question.stem || "");
    if (QUESTION_GROUP_MACRO_SPECIAL_DIRECT.test(stem)) {
      if (type === "written" && QUESTION_GROUP_MACRO_SPECIAL_CALC.test(stem)) {
        return false;
      }
      return true;
    }
    if (type === "choice" && QUESTION_GROUP_MACRO_SPECIAL_ASK.test(stem) && QUESTION_GROUP_MACRO_SPECIAL_OPTIONS.test((question.options || []).join(" "))) {
      return true;
    }
    return false;
  }

  function questionGroupSpecialMatch(question, type, subjectId) {
    if (subjectId === "macro") {
      return questionGroupMacroSpecialMatch(question, type);
    }
    const ids = QUESTION_GROUP_SPECIAL_IDS[subjectId];
    if (ids && ids.has(question.id)) {
      return true;
    }
    const pattern = QUESTION_GROUP_SPECIAL_PATTERNS[subjectId];
    if (!pattern) {
      return false;
    }
    const stem = String(question && question.stem || "");
    if (type === "written" && QUESTION_GROUP_SPECIAL_CALC.test(stem)) {
      return false;
    }
    return pattern.test(stem) && QUESTION_GROUP_SPECIAL_ASK.test(stem) && !QUESTION_GROUP_SPECIAL_CALC.test(stem);
  }

  const QUESTION_GROUP_CHAPTER_RULES = {
    "investment-07": [
      { label: "債券價格定理", test: /馬凱爾|Malkiel|債券價格定理/i },
      { label: "利率期限結構", test: /期限結構|收益率曲線|殖利率曲線|遠期利率|即期利率|預期理論|流動性偏好|市場區隔|期限溢酬|駕馭殖利率|riding/i },
      { label: "存續期間、凸性與免疫", test: /存續期間|存續期|duration|凸性|convexity|修正存續|馬考列|Macaulay|利率風險|免疫|immunization|BPV|價格敏感度/i },
      { label: "債券信用風險與信用評等", test: /信用評等|信用風險|違約|違約損失|信用價差|債券評等|風險溢酬/i },
      { label: "債券種類與市場", test: /分割債券|債券指數|債券市場|可轉換|結構型債券|零息|浮動利率|票面利率|溢價|折價|平價/ },
      { label: "利率水準與費雪效果", test: /費雪|Fisher|名目利率|實質利率|預期通膨|利率水準/ },
      { label: "債券價格與收益率", test: /債券價格|價格|殖利率|收益率|YTM|到期殖利率|當期收益率|current yield|票息|現值|折現|再投資/ }
    ],
    "investment-08": [
      { label: "高登成長模型", test: /高登|Gordon|股利成長|固定成長|成長率[^。；]{0,12}股利|股利[^。；]{0,12}成長率|保留盈餘|ROE|成長機會|PVGO/ },
      { label: "股票評價", test: /本益比|P\/E|股價|評價|DDM|股利折現|現值|自由現金流|FCFE|FCFF|企業價值|EV|帳面價值|清算價值/ },
      { label: "股票報酬與風險", test: /報酬率|股利收益率|資本利得|標準差|風險|β|Beta|波動/ },
      { label: "股票種類與市場", test: /普通股|特別股|優先股|成長股|價值股|存託憑證|ADR|GDR|TDR|股票種類|上市|上櫃/ },
      { label: "交易制度與實務", test: /交易|交割|融資|融券|信用交易|漲停|跌停|零股|盤後|當沖|借券|委託|手續費|證交稅/ }
    ],
    "investment-09": [
      { label: "二項式定價與避險", test: /二項式|二元樹|binomial|風險中立|複製投資組合|避險比率|Delta[^。；]{0,12}避險/i },
      { label: "Black–Scholes 與 Greeks", test: /Black|Scholes|B-S|Greeks|Delta|Gamma|Vega|Theta|Rho|d1|d2/i },
      { label: "選擇權策略", test: /價差|跨式|勒式|蝶式|掩護|保護性|組合策略|straddle|strangle|butterfly|spread/i },
      { label: "到期價值與損益", test: /到期|損益|payoff|履約|內在價值|時間價值|權利金/ },
      { label: "選擇權基本概念", test: /買權|賣權|選擇權|call|put|歐式|美式|標的/i }
    ],
    "investment-10": [
      { label: "基差與避險", test: /基差|basis|避險|hedge|契約數|避險比率|交叉避險/i },
      { label: "期貨理論價格", test: /期貨價格|遠期價格|持有成本|定價|無套利|cost of carry|理論價格|逆價差|正價差/i },
      { label: "契約規格與結算", test: /契約規格|保證金|結算|交割|到期日|乘數|每日結算/ },
      { label: "遠期與期貨基本概念", test: /遠期|期貨|forward|futures|多頭|空頭/i }
    ],
    "investment-11": [
      { label: "交換契約", test: /交換|swap|利率交換|貨幣交換|換匯/i },
      { label: "權證與可轉換公司債", test: /權證|認購|認售|可轉換|轉換公司債|轉換價值|轉換溢價|轉換比率/ },
      { label: "結構型商品", test: /結構型|連動債|保本|參與率|股權連結/ },
      { label: "衍生性商品風險管理", test: /風險管理|避險|Delta|Gamma|Vega|敏感度/i },
      { label: "國內衍生性商品實務", test: /國內|現行|交易實務|商品|期貨信託|槓桿/ }
    ],
    "investment-14": [
      { label: "杜邦分析", test: /杜邦|DuPont|ROE|權益乘數/i },
      { label: "財務比率", test: /比率|流動|速動|負債|周轉|毛利率|淨利率|ROA|ROE|EPS|本益比|殖利率/i },
      { label: "財務報表分析", test: /財務報表|資產負債表|損益表|現金流量|盈餘品質/ }
    ],
    "investment-15": [
      { label: "技術指標", test: /KD|RSI|MACD|均線|移動平均|布林|指標|技術/i },
      { label: "型態與支撐壓力", test: /型態|頭肩|三角|旗形|支撐|壓力|趨勢線|缺口/ },
      { label: "風險控制", test: /停損|停利|風險控制|部位|資金管理/ }
    ],
    "investment-16": [
      { label: "資產配置", test: /資產配置|投資組合|配置|風險預算/ },
      { label: "主動與被動策略", test: /主動|被動|指數化|ETF|選股|擇時/i },
      { label: "客戶風險與稅負", test: /客戶|風險態度|稅|投資人|適合度/ }
    ],
    "investment-17": [
      { label: "夏普比率", test: /夏普|Sharpe/i },
      { label: "崔納比率", test: /崔納|Treynor/i },
      { label: "Jensen Alpha", test: /Jensen|詹森|Alpha|α/i },
      { label: "資訊比率與追蹤誤差", test: /資訊比率|Information Ratio|追蹤誤差|IR/i },
      { label: "M² 測度", test: /M²|M2|Modigliani|M-squared|M平方/i },
      { label: "績效衡量", test: /績效|報酬率|風險調整/ }
    ]
  };

  let questionGroupOverrides = null;
  let questionGroupState = null;

  function questionGroupLoadOverrides() {
    if (questionGroupOverrides) {
      return questionGroupOverrides;
    }
    let parsed = {};
    try {
      const raw = window.localStorage.getItem(QUESTION_GROUP_OVERRIDES_KEY);
      parsed = raw ? JSON.parse(raw) : {};
    } catch (error) {
      parsed = {};
    }
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      parsed = {};
    }
    questionGroupOverrides = parsed;
    return questionGroupOverrides;
  }

  function questionGroupSaveOverrides(next) {
    questionGroupOverrides = next && typeof next === "object" ? next : {};
    try {
      window.localStorage.setItem(QUESTION_GROUP_OVERRIDES_KEY, JSON.stringify(questionGroupOverrides));
    } catch (error) {
      /* localStorage 可能被停用；目前頁面仍會使用記憶體中的設定。 */
    }
  }

  function questionGroupOverrideFor(questionId) {
    const overrides = questionGroupLoadOverrides();
    const value = overrides[questionId];
    return value && typeof value === "object" ? value : null;
  }

  function questionGroupSetOverride(questionId, chapterId, groupLabel) {
    const overrides = Object.assign({}, questionGroupLoadOverrides());
    overrides[questionId] = { chapterId: chapterId, groupLabel: groupLabel };
    questionGroupSaveOverrides(overrides);
  }

  function questionGroupClearOverride(questionId) {
    const overrides = Object.assign({}, questionGroupLoadOverrides());
    delete overrides[questionId];
    questionGroupSaveOverrides(overrides);
  }

  function questionGroupCleanSectionTitle(title) {
    return String(title || "")
      .replace(/^學習重點\s*\d+\s*[：:]\s*/, "")
      .replace(/^第\s*\d+\s*節\s*[：:]?\s*/, "")
      .replace(/（考試精簡版）/g, "")
      .trim() || "本章綜合";
  }

  function questionGroupPrimaryFor(question, subject) {
    const subjectId = subject.id;
    const refs = Array.isArray(question.sourceRefs) ? question.sourceRefs : [];
    for (let index = 0; index < refs.length; index += 1) {
      const ref = refs[index];
      const chapter = ref && ref.chapterId ? getChapter(ref.chapterId) : null;
      if (chapter && chapter.subjectId === subjectId) {
        const sectionIndex = Number(ref.sectionIndex) || 0;
        return { chapter: chapter, sectionIndex: sectionIndex };
      }
    }
    const sourceIds = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? question.sourceIds
      : (question.sourceId ? [question.sourceId] : []);
    for (let index = 0; index < sourceIds.length; index += 1) {
      const chapter = getChapter(sourceIds[index]);
      if (chapter && chapter.subjectId === subjectId) {
        return { chapter: chapter, sectionIndex: 0 };
      }
    }
    return null;
  }

  function questionGroupRuleFor(chapterId, text) {
    const rules = QUESTION_GROUP_CHAPTER_RULES[chapterId] || [];
    for (let index = 0; index < rules.length; index += 1) {
      if (rules[index].test.test(text)) {
        return { label: rules[index].label, order: 10 + index };
      }
    }
    return null;
  }

  function questionGroupClassify(question, primary, type) {
    const stem = String(question.stem || "");
    if (QUESTION_GROUP_THEORY_PATTERN.test(stem)) {
      return { label: "理論及代表人物", order: 900 };
    }
    if (primary && primary.chapter) {
      const section = primary.sectionIndex ? primary.chapter.sections[primary.sectionIndex - 1] : null;
      const rule = questionGroupRuleFor(primary.chapter.id, stem + " " + (section ? section.title : ""));
      if (rule) {
        return rule;
      }
      if (section) {
        return {
          label: questionGroupCleanSectionTitle(section.title),
          order: 100 + primary.sectionIndex
        };
      }
    }
    return { label: type === "written" ? "本章綜合計算" : "本章綜合", order: 800 };
  }

  function questionGroupOrderForLabel(chapterId, label, chapter) {
    const rules = QUESTION_GROUP_CHAPTER_RULES[chapterId] || [];
    const ruleIndex = rules.findIndex(function (rule) {
      return rule.label === label;
    });
    if (ruleIndex !== -1) {
      return 10 + ruleIndex;
    }
    if (chapter) {
      const sectionIndex = chapter.sections.findIndex(function (section) {
        return questionGroupCleanSectionTitle(section.title) === label;
      });
      if (sectionIndex !== -1) {
        return 100 + sectionIndex + 1;
      }
    }
    if (label === "理論及代表人物") {
      return 900;
    }
    if (label === "本章綜合" || label === "本章綜合計算") {
      return 800;
    }
    return 950;
  }

  function questionGroupQuestionSort(a, b) {
    return (a.year - b.year) || (a.session - b.session) || (a.number - b.number) || String(a.id).localeCompare(String(b.id));
  }

  function questionGroupSubjectTotals() {
    const counts = {};
    practiceQuestions.forEach(function (question) {
      if (!question || !question.subject) return;
      counts[question.subject] = (counts[question.subject] || 0) + 1;
    });
    writtenQuestions.forEach(function (question) {
      if (!question || !question.subject) return;
      counts[question.subject] = (counts[question.subject] || 0) + 1;
    });
    return counts;
  }

  function buildQuestionGroupState(subjectId) {
    const subject = getSubject(subjectId) || (content.subjects || []).find(function (item) {
      return item && item.id === subjectId;
    });
    if (!subject) {
      return null;
    }
    const chapters = (subject.chapters || []).slice().sort(function (a, b) {
      return (a.number || 0) - (b.number || 0);
    });
    const chapterById = new Map();
    chapters.forEach(function (chapter) {
      chapterById.set(chapter.id, chapter);
    });
    const chapterGroups = new Map();
    const specialGroups = [];
    const otherGroups = [];
    const groupsByKey = new Map();
    const questionMap = new Map();
    const overrides = questionGroupLoadOverrides();
    let assigned = 0;

    function ensureGroup(chapterId, label, order) {
      const key = chapterId + "::" + label;
      let group = groupsByKey.get(key);
      if (!group) {
        const chapter = chapterId === "__other__" || chapterId === "__special__" ? null : chapterById.get(chapterId) || null;
        group = {
          key: key,
          chapterId: chapterId,
          label: label,
          order: Number.isFinite(order) ? order : 950,
          chapter: chapter,
          choice: [],
          written: []
        };
        groupsByKey.set(key, group);
        if (chapterId === "__special__") {
          specialGroups.push(group);
        } else if (chapterId === "__other__") {
          otherGroups.push(group);
        } else {
          if (!chapterGroups.has(chapterId)) {
            chapterGroups.set(chapterId, []);
          }
          chapterGroups.get(chapterId).push(group);
        }
      }
      return group;
    }

    function assign(question, type) {
      if (!question || !question.id) return;
      const primary = questionGroupPrimaryFor(question, subject);
      const override = overrides[question.id] || null;
      const autoSpecial = !override && questionGroupSpecialMatch(question, type, subjectId);
      let chapterId = autoSpecial
        ? "__special__"
        : (override && (override.chapterId === "__other__" || override.chapterId === "__special__")
          ? override.chapterId
          : (override && override.chapterId && chapterById.has(override.chapterId)
            ? override.chapterId
            : (primary ? primary.chapter.id : "__other__")));
      const chapter = chapterId === "__other__" || chapterId === "__special__" ? null : chapterById.get(chapterId);
      let label = autoSpecial
        ? questionGroupSpecialLabel(subjectId)
        : (override && typeof override.groupLabel === "string" ? override.groupLabel.trim() : "");
      let order;
      if (autoSpecial) {
        order = 0;
      } else if (label) {
        order = chapterId === "__special__" ? 0 : questionGroupOrderForLabel(chapterId, label, chapter);
      } else {
        const classified = questionGroupClassify(question, primary, type);
        label = classified.label;
        order = classified.order;
      }
      if (!chapter && chapterId !== "__special__") {
        chapterId = "__other__";
        label = label || "其他";
        order = 999;
      }
      if (chapterId === "__special__" && !label) {
        label = questionGroupSpecialLabel(subjectId);
        order = 0;
      }
      const group = ensureGroup(chapterId, label, order);
      group[type].push(question);
      questionMap.set(question.id, {
        question: question,
        type: type,
        groupKey: group.key,
        chapterId: chapterId,
        label: label,
        primary: primary
      });
      assigned += 1;
    }

    practiceQuestions.filter(function (question) {
      return question && question.subject === subjectId;
    }).forEach(function (question) {
      assign(question, "choice");
    });
    writtenQuestions.filter(function (question) {
      return question && question.subject === subjectId;
    }).forEach(function (question) {
      assign(question, "written");
    });

    function sortGroups(groups) {
      return groups.slice().sort(function (a, b) {
        return (a.order - b.order) || a.label.localeCompare(b.label, "zh-Hant");
      }).map(function (group) {
        group.choice.sort(questionGroupQuestionSort);
        group.written.sort(questionGroupQuestionSort);
        return group;
      });
    }

    const chapterList = chapters.map(function (chapter) {
      const groups = sortGroups(chapterGroups.get(chapter.id) || []);
      const choiceCount = groups.reduce(function (sum, group) { return sum + group.choice.length; }, 0);
      const writtenCount = groups.reduce(function (sum, group) { return sum + group.written.length; }, 0);
      return {
        chapter: chapter,
        groups: groups,
        choiceCount: choiceCount,
        writtenCount: writtenCount,
        total: choiceCount + writtenCount
      };
    });
    const special = sortGroups(specialGroups);
    const other = sortGroups(otherGroups);
    const chapterGroupLabels = new Map();
    chapterList.forEach(function (item) {
      chapterGroupLabels.set(item.chapter.id, item.groups.map(function (group) { return group.label; }));
    });
    const total = practiceQuestions.filter(function (question) {
      return question && question.subject === subjectId;
    }).length + writtenQuestions.filter(function (question) {
      return question && question.subject === subjectId;
    }).length;

    questionGroupState = {
      subjectId: subjectId,
      subject: subject,
      chapters: chapterList,
      other: other,
      groupsByKey: groupsByKey,
      questionMap: questionMap,
      chapterGroupLabels: chapterGroupLabels,
      special: special,
      specialLabel: questionGroupSpecialLabel(subjectId),
      specialTitle: questionGroupSpecialTitle(subjectId),
      overrides: overrides,
      assigned: assigned,
      total: total
    };
    return questionGroupState;
  }

  function questionGroupSessionFor(question) {
    return practiceSessionMap.get(question.sessionId) || writtenSessionEntry(question);
  }

  function questionGroupChapterLabel(chapter) {
    return chapterLabel(chapter) + " " + chapter.title;
  }

  function questionGroupQuestionLabel(question, type) {
    if (type === "written") {
      return String(question.year) + " " + String(question.number);
    }
    return String(question.year) + " " + String(question.session) + " " + String(question.number);
  }

  function questionGroupQuestionKind(question, type) {
    return type === "choice" ? "選擇題" : (question.kind || "計算題");
  }

  function questionGroupQuestionAria(question, type) {
    const session = questionGroupSessionFor(question);
    if (type === "choice") {
      return String(question.year) + " 年第 " + question.session + " 次第 " + question.number + " 題選擇題";
    }
    return String(session.label || (question.year + " 年第 " + question.session + " 次")) + " 計算題第 " + question.number + " 題";
  }

  function questionGroupSlug(value) {
    const source = String(value || "");
    let hash = 0;
    for (let index = 0; index < source.length; index += 1) {
      hash = ((hash << 5) - hash + source.charCodeAt(index)) | 0;
    }
    return "qg-" + Math.abs(hash).toString(36);
  }

  function questionGroupQuestionChip(entry, detailId) {
    const question = entry.question;
    const type = entry.type;
    const label = questionGroupQuestionLabel(question, type);
    const sessionBadge = type === "written" ? '<span class="qg-chip-session">Q' + escapeHtml(question.session) + "</span>" : "";
    return [
      '<button type="button" class="qg-question-chip qg-question-chip-' + escapeHtml(type) + '" data-qg-question="' + escapeHtml(question.id) + '" data-qg-type="' + escapeHtml(type) + '" aria-label="' + escapeHtml(questionGroupQuestionAria(question, type)) + '" aria-expanded="false" aria-controls="' + escapeHtml(detailId) + '">',
      '  <span class="qg-chip-label">' + escapeHtml(label) + "</span>",
      sessionBadge,
      "</button>"
    ].join("");
  }

  function renderQuestionGroupGroup(group, chapterId, index) {
    const choiceCount = group.choice.length;
    const writtenCount = group.written.length;
    const id = "qg-group-" + String(chapterId || "other").replace(/[^a-zA-Z0-9_-]/g, "-") + "-" + index;
    return [
      '<details class="qg-group" id="' + escapeHtml(id) + '" data-qg-group-key="' + escapeHtml(group.key) + '" data-qg-group-label="' + escapeHtml(group.label) + '">',
      '  <summary>',
      '    <span class="qg-group-title">' + escapeHtml(group.label) + "</span>",
      '    <span class="qg-group-counts">選擇 ' + choiceCount + " · 計算 " + writtenCount + "</span>",
      "  </summary>",
      '  <div class="qg-group-body" data-qg-group-body></div>',
      "</details>"
    ].join("");
  }

  function renderQuestionGroupChapter(item, index, selectedChapter) {
    const chapter = item.chapter;
    const open = chapter.id === selectedChapter;
    return [
      '<details class="qg-chapter" data-qg-chapter="' + escapeHtml(chapter.id) + '" id="qg-chapter-' + escapeHtml(chapter.id) + '"' + (open ? " open" : "") + ">",
      '  <summary>',
      '    <span class="qg-chapter-index">' + escapeHtml(chapterLabel(chapter)) + "</span>",
      '    <span class="qg-chapter-title">' + escapeHtml(chapter.title) + "</span>",
      '    <span class="qg-chapter-counts">' + item.groups.length + " 題組 · 選擇 " + item.choiceCount + " · 計算 " + item.writtenCount + "</span>",
      "  </summary>",
      '  <div class="qg-chapter-body">',
      item.groups.length
        ? item.groups.map(function (group, groupIndex) {
            return renderQuestionGroupGroup(group, chapter.id, groupIndex + 1);
          }).join("")
        : '    <p class="qg-empty">這一章目前沒有考古題；可從其他題目的「調整分組」把題目加入本章。</p>',
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderQuestionGroupSpecial(state, selectedChapter) {
    const groups = state.special || [];
    if (!groups.length) return "";
    const total = groups.reduce(function (sum, group) {
      return sum + group.choice.length + group.written.length;
    }, 0);
    return [
      '<details class="qg-chapter qg-special" data-qg-chapter="__special__" id="qg-chapter-special"' + (selectedChapter === "__special__" ? " open" : "") + '>',
      '  <summary>',
      '    <span class="qg-chapter-index">專有</span>',
      '    <span class="qg-chapter-title">' + escapeHtml(state.specialTitle || "專有名詞與重要事件") + '</span>',
      '    <span class="qg-chapter-counts">' + groups.length + " 題組 · " + total + " 題</span>",
      "  </summary>",
      '  <div class="qg-chapter-body">',
      groups.map(function (group, index) {
        return renderQuestionGroupGroup(group, "__special__", index + 1);
      }).join(""),
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderQuestionGroupOther(state) {
    const groups = state.other;
    const total = groups.reduce(function (sum, group) {
      return sum + group.choice.length + group.written.length;
    }, 0);
    return [
      '<details class="qg-chapter qg-other" data-qg-chapter="__other__" id="qg-chapter-other">',
      '  <summary>',
      '    <span class="qg-chapter-index">其他</span>',
      '    <span class="qg-chapter-title">待分類與跨章節題目</span>',
      '    <span class="qg-chapter-counts">' + groups.length + " 題組 · " + total + " 題</span>",
      "  </summary>",
      '  <div class="qg-chapter-body">',
      groups.length
        ? groups.map(function (group, index) {
            return renderQuestionGroupGroup(group, "__other__", index + 1);
          }).join("")
        : '    <p class="qg-empty">目前沒有未分類題目。若自動分類遇到無法判斷的題目，會集中在這裡，並可在題目內用下拉選單調整章節與題組。</p>',
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderStatConceptChip(concept, role) {
    if (!concept) return "";
    const roleLabel = role ? '<span class="stat-concept-chip-role">' + escapeHtml(statisticsRoleLabel(role)) + "</span>" : "";
    return '<button type="button" class="stat-concept-chip" data-stat-concept="' + escapeHtml(concept.id) + '" aria-expanded="false" title="' + escapeHtml(concept.title) + '">' +
      '<span class="stat-concept-chip-title">' + escapeHtml(concept.title) + "</span>" + roleLabel + "</button>";
  }

  function renderQuestionGroupStatistics(entry) {
    const refs = statisticsQuestionConceptRefs(entry.question.id);
    if (!refs.length) return "";
    return [
      '<section class="qg-stat-concepts">',
      "  <h4>統計觀念</h4>",
      '  <div class="stat-concept-chip-list">' + refs.map(function (ref) {
        return renderStatConceptChip(ref.concept, ref.role);
      }).join("") + "</div>",
      "</section>"
    ].join("");
  }

  function renderStatisticsReturnBar() {
    const raw = (location.hash || "").split("?")[1] || "";
    const from = new URLSearchParams(raw).get("from") || "";
    if (!/^#\//.test(from)) return "";
    return '<div class="stat-return-bar"><a class="btn btn-small" href="' + escapeHtml(from) + '">← 返回原題</a><span>讀完這個統計單元後，可直接回到原本的題目。</span></div>';
  }

  function statisticsExamQuestionIndex() {
    return window.STAT_QUESTION_INDEX || {};
  }

  function statisticsExamQuestionKind(entry) {
    return entry && entry.type === "written" ? (entry.kind || "計算題") : "選擇題";
  }

  function statisticsExamQuestionLabel(entry) {
    if (!entry) return "";
    return entry.type === "written"
      ? String(entry.year) + " " + String(entry.number)
      : String(entry.year) + " " + String(entry.session) + " " + String(entry.number);
  }

  function sectionExamEntryFromQuestion(question, type) {
    if (!question) return null;
    const options = Array.isArray(question.options) ? question.options : [];
    const written = type === "written" || Boolean(question.kind && !options.length);
    return {
      id: question.id,
      type: written ? "written" : "choice",
      kind: question.kind || "",
      subject: question.subject,
      year: question.year,
      session: question.session,
      number: question.number,
      stem: question.stem,
      options: options,
      answer: Array.isArray(question.answer) ? question.answer : [],
      explanation: null,
      href: written
        ? "#/past-exams/written?question=" + encodeURIComponent(question.id)
        : "#/past-exams?question=" + encodeURIComponent(question.id)
    };
  }

  function sectionExamEntryById(questionId) {
    const cached = sectionExamEntryCache.get(questionId);
    if (cached) return cached;
    const statsEntry = statisticsExamQuestionIndex()[questionId];
    if (statsEntry) return statsEntry;
    const question = (Array.isArray(practiceQuestions) ? practiceQuestions : []).find(function (candidate) {
      return candidate.id === questionId;
    }) || (Array.isArray(writtenQuestions) ? writtenQuestions : []).find(function (candidate) {
      return candidate.id === questionId;
    });
    return sectionExamEntryFromQuestion(question);
  }

  function statisticsExamEntriesForSection(chapter, sectionIndex) {
    if (!chapter) return [];
    if (chapter.subjectId !== "statistics") {
      const key = chapter.id + "#" + sectionIndex;
      const seen = new Set();
      return (practiceSectionQuestions.get(key) || []).filter(function (question) {
        if (!question || seen.has(question.id)) return false;
        const refs = Array.isArray(question.sourceRefs) ? question.sourceRefs : [];
        const primary = refs.find(function (ref) {
          return ref.chapterId === chapter.id && ref.sectionIndex;
        });
        if (!primary || Number(primary.sectionIndex) !== Number(sectionIndex)) return false;
        seen.add(question.id);
        return true;
      }).map(sectionExamEntryFromQuestion).sort(function (a, b) {
        return Number(a.year) - Number(b.year) ||
          Number(a.session) - Number(b.session) ||
          Number(a.number) - Number(b.number);
      });
    }
    const conceptIds = new Set(statisticsConceptsForChapter(chapter.id).filter(function (concept) {
      return Number(concept.sectionIndex) === Number(sectionIndex);
    }).map(function (concept) {
      return concept.id;
    }));
    if (!conceptIds.size) return [];
    const index = statisticsExamQuestionIndex();
    return Object.keys(index).map(function (questionId) {
      return index[questionId];
    }).filter(function (entry) {
      return Boolean(entry && Array.isArray(entry.concepts) && entry.concepts.some(function (ref) {
        return conceptIds.has(ref.conceptId);
      }));
    }).sort(function (a, b) {
      return Number(a.year) - Number(b.year) ||
        Number(a.session) - Number(b.session) ||
        Number(a.number) - Number(b.number) ||
        String(a.type).localeCompare(String(b.type));
    });
  }

  function renderStatisticsExamDetail(entry) {
    if (!entry) return "";
    const subject = getSubject(entry.subject);
    const subjectLabel = subject ? subject.name : entry.subject;
    const kind = statisticsExamQuestionKind(entry);
    const lines = [
      '<div class="stat-exam-detail-meta">' + escapeHtml(String(entry.year) + " 年 · " + subjectLabel + " · " + kind) + "</div>"
    ];
    if (entry.type === "written") {
      lines.push(renderWrittenStem(entry));
      lines.push('<div class="qg-written-answer"><h4>參考解答</h4>' + (entry.answer || []).map(function (text) {
        return '<div class="qg-answer-block">' + renderWrittenAnswer(text) + "</div>";
      }).join("") + "</div>");
    } else {
      const answer = Array.isArray(entry.answer) ? entry.answer : [];
      const explanation = entry.explanation || pastExamExplanationFor(entry) || {};
      const options = (Array.isArray(entry.options) ? entry.options : []).map(function (text, index) {
        const letter = "ABCD"[index];
        const correct = answer.indexOf(letter) !== -1;
        const note = explanation.options ? explanation.options[letter] : "";
        return [
          '<div class="qg-option' + (correct ? " is-correct" : "") + '">',
          '  <span class="qg-option-letter">' + letter + "</span>",
          '  <div class="qg-option-content">',
          '    <p class="qg-option-text">' + renderInlineMath(text) + "</p>",
          note ? '    <p class="qg-option-note">' + renderInlineMath(note) + "</p>" : "",
          "  </div>",
          "</div>"
        ].join("");
      }).join("");
      lines.push('<div class="qg-question-stem">' + renderInlineMath(entry.stem) + "</div>");
      lines.push('<div class="qg-answer-line"><strong>答案</strong> ' + escapeHtml(answer.join("、") || "—") + "</div>");
      if (explanation.summary) lines.push('<div class="qg-explanation">' + renderInlineMath(explanation.summary) + "</div>");
      if (options) lines.push('<div class="qg-options">' + options + "</div>");
      if (!entry.explanation && !window.PAST_EXAM_EXPLANATIONS) {
        lines.push('<p class="stat-exam-loading">正在載入逐選項分析…</p>');
      }
    }
    lines.push('<div class="stat-exam-detail-footer"><a class="text-link" href="' + escapeHtml(entry.href) + '">在題庫中開啟題目 →</a></div>');
    return lines.join("");
  }

  function renderSectionExamLinks(chapter, section, sectionIndex, explicitEntries, options) {
    const opts = options || {};
    const entries = Array.isArray(explicitEntries) ? explicitEntries : statisticsExamEntriesForSection(chapter, sectionIndex);
    entries.forEach(function (entry) {
      if (entry && entry.id) sectionExamEntryCache.set(entry.id, entry);
    });
    if (!entries.length && !opts.showEmpty && chapter && chapter.subjectId !== "statistics") {
      return "";
    }
    if (!chapter) {
      return "";
    }
    const panelId = opts.panelId || ("stat-exam-detail-" + chapter.id + "-" + sectionIndex);
    const title = opts.title || "本節相關考古題";
    const sectionKey = opts.sectionKey || (chapter.id + "-" + sectionIndex);
    const emptyText = opts.emptyText || "目前考古題沒有直接對應這個學習重點。";
    const countText = entries.length + " 題";
    return [
      '<section class="stat-exam-links' + (entries.length ? "" : " is-empty") + '" data-stat-exam-section="' + escapeHtml(sectionKey) + '">',
      '  <div class="stat-exam-links-head">',
      "    <h3>" + escapeHtml(title) + "</h3>",
      '    <span class="stat-exam-count">' + countText + "</span>",
      "  </div>",
      entries.length
        ? '  <div class="stat-exam-chip-list">' + entries.map(function (entry) {
            const written = entry.type === "written";
            return [
              '<button type="button" class="stat-exam-chip' + (written ? " is-written" : "") + '" data-stat-exam-question="' + escapeHtml(entry.id) + '" aria-expanded="false" aria-controls="' + escapeHtml(panelId) + '" aria-label="' + escapeHtml(statisticsExamQuestionLabel(entry) + " " + statisticsExamQuestionKind(entry)) + '">',
              '  <span class="stat-exam-chip-label">' + escapeHtml(statisticsExamQuestionLabel(entry)) + "</span>",
              written ? '  <span class="qg-chip-session">Q' + escapeHtml(entry.session) + "</span>" : "",
              "</button>"
            ].join("");
          }).join("") + "</div>"
        : '  <p class="stat-exam-empty">' + escapeHtml(emptyText) + "</p>",
      entries.length ? '  <div class="stat-exam-detail qg-question-detail" id="' + escapeHtml(panelId) + '" hidden></div>' : "",
      "</section>"
    ].join("");
  }

  let statisticsExamPreviewTimer = null;
  let statisticsExamPreviewHideTimer = null;
  let statisticsExamPreviewElement = null;

  function ensureStatisticsExamPreview() {
    if (statisticsExamPreviewElement && document.body.contains(statisticsExamPreviewElement)) {
      return statisticsExamPreviewElement;
    }
    const element = document.createElement("div");
    element.className = "qg-preview stat-exam-preview";
    element.id = "stat-exam-preview";
    element.setAttribute("role", "tooltip");
    element.hidden = true;
    element.addEventListener("mouseenter", function () {
      if (statisticsExamPreviewHideTimer) {
        window.clearTimeout(statisticsExamPreviewHideTimer);
        statisticsExamPreviewHideTimer = null;
      }
    });
    element.addEventListener("mouseleave", function () {
      hideStatisticsExamPreview();
    });
    document.body.appendChild(element);
    statisticsExamPreviewElement = element;
    return element;
  }

  function hideStatisticsExamPreview() {
    if (statisticsExamPreviewTimer) {
      window.clearTimeout(statisticsExamPreviewTimer);
      statisticsExamPreviewTimer = null;
    }
    if (statisticsExamPreviewHideTimer) {
      window.clearTimeout(statisticsExamPreviewHideTimer);
      statisticsExamPreviewHideTimer = null;
    }
    if (statisticsExamPreviewElement) {
      statisticsExamPreviewElement.hidden = true;
      statisticsExamPreviewElement.textContent = "";
    }
  }

  function scheduleStatisticsExamPreviewHide() {
    if (statisticsExamPreviewTimer) {
      window.clearTimeout(statisticsExamPreviewTimer);
      statisticsExamPreviewTimer = null;
    }
    if (statisticsExamPreviewHideTimer) {
      window.clearTimeout(statisticsExamPreviewHideTimer);
    }
    statisticsExamPreviewHideTimer = window.setTimeout(function () {
      statisticsExamPreviewHideTimer = null;
      hideStatisticsExamPreview();
    }, 180);
  }

  function showStatisticsExamPreview(chip) {
    if (!chip || !document.body.contains(chip)) return;
    const entry = sectionExamEntryById(chip.getAttribute("data-stat-exam-question") || "");
    if (!entry) return;
    if (statisticsExamPreviewHideTimer) {
      window.clearTimeout(statisticsExamPreviewHideTimer);
      statisticsExamPreviewHideTimer = null;
    }
    const element = ensureStatisticsExamPreview();
    const kind = statisticsExamQuestionKind(entry);
    const label = statisticsExamQuestionLabel(entry);
    const isWritten = entry.type === "written";
    element.classList.toggle("is-written", isWritten);
    if (isWritten) {
      element.innerHTML = '<div class="qg-preview-title">' + escapeHtml(label + " · " + kind) + "</div>" + renderWrittenStem(entry);
    } else {
      const stem = String(entry.stem || "").replace(/\s+/g, " ").trim();
      const answer = Array.isArray(entry.answer) ? entry.answer : [];
      const options = (entry.options || []).map(function (text, index) {
        const letter = "ABCD"[index];
        const optionText = String(text || "").replace(/\s+/g, " ").trim();
        const correct = answer.indexOf(letter) !== -1;
        return '<span class="qg-preview-option' + (correct ? " is-correct" : "") + '"><span class="qg-preview-option-letter">' + letter + ".</span> " + escapeHtml(optionText.length > 90 ? optionText.slice(0, 90) + "…" : optionText) + "</span>";
      }).join("");
      element.innerHTML = [
        '<div class="qg-preview-title">' + escapeHtml(label + " · " + kind) + "</div>",
        '<div class="qg-preview-stem">' + escapeHtml(stem.length > 160 ? stem.slice(0, 160) + "…" : stem) + "</div>",
        options ? '<div class="qg-preview-options"><span class="qg-preview-options-label">選項</span>' + options + "</div>" : ""
      ].join("");
    }
    element.hidden = false;
    const rect = chip.getBoundingClientRect();
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    let left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 8) {
      top = rect.top - height - 8;
    }
    if (top < 8) top = 8;
    element.style.left = left + "px";
    element.style.top = top + "px";
    chip.setAttribute("aria-describedby", "stat-exam-preview");
  }

  function openStatisticsExamChip(chip, toggle) {
    if (!chip) return false;
    const entry = sectionExamEntryById(chip.getAttribute("data-stat-exam-question") || "");
    const block = chip.closest(".stat-exam-links");
    const panel = block ? block.querySelector(".stat-exam-detail") : null;
    if (!entry || !panel) return false;
    const already = chip.classList.contains("is-active") && !panel.hidden;
    block.querySelectorAll(".stat-exam-chip").forEach(function (other) {
      if (other !== chip) {
        other.classList.remove("is-active");
        other.setAttribute("aria-expanded", "false");
      }
    });
    if (toggle && already) {
      chip.classList.remove("is-active");
      chip.setAttribute("aria-expanded", "false");
      panel.hidden = true;
      panel.innerHTML = "";
      return false;
    }
    chip.classList.add("is-active");
    chip.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    panel.innerHTML = renderStatisticsExamDetail(entry);
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    if (entry.type === "choice" && !entry.explanation && !window.PAST_EXAM_EXPLANATIONS) {
      ensurePastExamExplanations().then(function () {
        if (!panel.hidden && chip.classList.contains("is-active")) {
          panel.innerHTML = renderStatisticsExamDetail(entry);
        }
      }).catch(function () {
        /* keep the answer and options even if the explanation bundle fails */
      });
    }
    return true;
  }

  function bindStatisticsExamEvents() {
    document.addEventListener("mouseover", function (event) {
      const chip = event.target && event.target.closest ? event.target.closest(".stat-exam-chip") : null;
      if (!chip) return;
      hideStatisticsExamPreview();
      statisticsExamPreviewTimer = window.setTimeout(function () {
        statisticsExamPreviewTimer = null;
        showStatisticsExamPreview(chip);
      }, 100);
    });

    document.addEventListener("mouseout", function (event) {
      const chip = event.target && event.target.closest ? event.target.closest(".stat-exam-chip") : null;
      if (!chip) return;
      const related = event.relatedTarget;
      if (related && related.closest && (related.closest(".stat-exam-chip") === chip || related.closest(".stat-exam-preview"))) return;
      scheduleStatisticsExamPreviewHide();
    });

    document.addEventListener("mouseover", function (event) {
      if (!statisticsExamPreviewElement || statisticsExamPreviewElement.hidden) return;
      const target = event.target;
      if (target && target.closest && (target.closest(".stat-exam-chip") || target.closest("#stat-exam-preview"))) return;
      hideStatisticsExamPreview();
    });

    document.addEventListener("scroll", function (event) {
      if (statisticsExamPreviewElement && event.target === statisticsExamPreviewElement) return;
      hideStatisticsExamPreview();
    }, true);
    window.addEventListener("resize", hideStatisticsExamPreview);

    document.addEventListener("click", function (event) {
      const chip = event.target && event.target.closest ? event.target.closest(".stat-exam-chip") : null;
      if (!chip) return;
      event.preventDefault();
      hideStatisticsExamPreview();
      openStatisticsExamChip(chip, true);
    });
  }

  function renderStatisticsChapterLinks(chapter) {
    const concepts = statisticsConceptsForChapter(chapter.id);
    const questions = statisticsQuestionsForChapter(chapter.id);
    const questionCountByConcept = new Map();
    questions.forEach(function (item) {
      item.refs.forEach(function (ref) {
        const key = ref.conceptId;
        questionCountByConcept.set(key, (questionCountByConcept.get(key) || 0) + 1);
      });
    });
    const conceptCards = concepts.map(function (concept) {
      const questionCount = questionCountByConcept.get(concept.id) || 0;
      return [
        '<article class="stat-concept-card">',
        '  <div class="stat-concept-card-head">' + renderStatConceptChip(concept, "") +
          '<span class="stat-concept-question-count' + (questionCount ? "" : " is-empty") + '">' +
          (questionCount ? questionCount + " 題" : "暫無直接考古題") + "</span></div>",
        "  <p>" + renderInlineMath(concept.shortDefinition) + "</p>",
        concept.formulaIds && concept.formulaIds.length
          ? (function () {
              const formula = statisticsFormulaById(concept.formulaIds[0]);
              return formula ? '<div class="stat-concept-card-formula">' + renderKatex(formula.latex, true) + "</div>" : "";
            })()
          : "",
        "</article>"
      ].join("");
    }).join("");
    return [
      '<section class="stat-chapter-links" id="stat-chapter-links">',
      '  <div class="stat-chapter-links-head">',
      "    <div>",
      '      <p class="eyebrow">知識連結</p>',
      "      <h2>本章統計概念</h2>",
      "    </div>",
      '    <span class="stat-chapter-links-count">' + concepts.length + " 個概念</span>",
      "  </div>",
      concepts.length
        ? '  <div class="stat-concept-grid">' + conceptCards + "</div>"
        : '  <p class="stat-empty-note">本章概念會隨課程建置逐步補齊。</p>',
      '  <p class="stat-chapter-links-note">相關考古題已列於各學習重點下方；「N 題」是該學習重點在 105–115 年考古題中的直接關聯題數。統計學是共同基礎科目，部分純統計概念在目前題庫沒有直接題目，會標示「暫無直接考古題」，不強行連結。</p>',
      "</section>"
    ].join("");
  }

  function questionGroupBuildSearchEntries(state) {
    const entries = [];
    state.questionMap.forEach(function (entry) {
      const question = entry.question;
      const chapter = entry.chapterId === "__special__" || entry.chapterId === "__other__" ? null : getChapter(entry.chapterId);
      const chapterText = entry.chapterId === "__special__"
        ? (state.specialLabel || questionGroupSpecialLabel(state.subjectId))
        : (entry.chapterId === "__other__" ? "其他／待分類" : (chapter ? questionGroupChapterLabel(chapter) : ""));
      const label = questionGroupQuestionLabel(question, entry.type);
      const kind = questionGroupQuestionKind(question, entry.type);
      const stem = String(question.stem || "").replace(/\s+/g, " ").trim();
      const options = Array.isArray(question.options) ? question.options.join(" ") : "";
      const answers = Array.isArray(question.answer) ? question.answer.join(" ") : String(question.answer || "");
      const rawText = [stem, options, answers].filter(Boolean).join(" · ");
      const searchText = normalize([stem, options, answers, chapterText, entry.label, label, kind, question.year, question.session, question.number].join(" "));
      entries.push({
        id: question.id,
        type: entry.type,
        label: label,
        kind: kind,
        chapterText: chapterText,
        groupLabel: entry.label,
        stem: stem,
        rawText: rawText,
        searchText: searchText
      });
    });
    return entries;
  }

  function questionGroupSearchResults(query) {
    if (!questionGroupState || !Array.isArray(questionGroupState.searchEntries)) {
      return [];
    }
    const source = normalize(query);
    if (!source) {
      return [];
    }
    const grams = characterBigrams(source);
    const rawQuery = String(query || "").trim().toLowerCase();
    return questionGroupState.searchEntries.map(function (item) {
      const index = item.searchText.indexOf(source);
      const exactScore = index !== -1 ? 1000 - Math.min(index, 300) + Math.min(source.length, 20) * 3 : 0;
      const fuzzyScore = characterFuzzyScore(grams, item.searchText) * 120;
      let snippet = item.stem.length > 110 ? item.stem.slice(0, 110) + "…" : item.stem;
      const rawIndex = rawQuery ? item.rawText.toLowerCase().indexOf(rawQuery) : -1;
      if (rawIndex !== -1) {
        const start = Math.max(0, rawIndex - 42);
        const end = Math.min(item.rawText.length, start + 118);
        snippet = (start > 0 ? "…" : "") + item.rawText.slice(start, end) + (end < item.rawText.length ? "…" : "");
      }
      return { item: item, score: Math.max(exactScore, fuzzyScore), snippet: snippet };
    }).filter(function (item) {
      return item.score > 18;
    }).sort(function (a, b) {
      return b.score - a.score || a.item.label.localeCompare(b.item.label, "zh-Hant");
    }).slice(0, 12);
  }

  function renderQuestionGroupSearchResults(query) {
    const panel = document.querySelector("[data-qg-search-results]");
    if (!panel) {
      return;
    }
    const source = String(query || "").trim();
    if (!source) {
      panel.hidden = true;
      panel.innerHTML = "";
      return;
    }
    const results = questionGroupSearchResults(source);
    panel.hidden = false;
    if (!results.length) {
      panel.innerHTML = '<p class="qg-search-empty">沒有符合「' + escapeHtml(source) + '」的題目。</p>';
      return;
    }
    panel.innerHTML = [
      '<p class="qg-search-count">找到 ' + results.length + ' 題</p>',
      results.map(function (result) {
        const item = result.item;
        return [
          '<button type="button" class="qg-search-result" data-qg-search-result="' + escapeHtml(item.id) + '" role="option">',
          '  <span class="qg-search-result-head"><span class="qg-search-result-label">' + escapeHtml(item.label) + '</span><span class="qg-search-result-meta">' + escapeHtml([item.chapterText].concat(item.groupLabel !== item.chapterText ? [item.groupLabel] : [], [item.kind]).filter(Boolean).join(" · ")) + "</span></span>",
          '  <span class="qg-search-result-stem">' + escapeHtml(result.snippet) + "</span>",
          "</button>"
        ].join("");
      }).join("")
    ].join("");
  }

  function questionGroupHideSearchResults() {
    const panel = document.querySelector("[data-qg-search-results]");
    if (panel) {
      panel.hidden = true;
      panel.innerHTML = "";
    }
  }

  function renderQuestionGroupsPage(subjectId, chapterId, groupLabel, questionId) {
    const totals = questionGroupSubjectTotals();
    const subject = getSubject(subjectId) || (content.subjects || []).find(function (item) {
      return item && item.id === subjectId;
    }) || (content.subjects || []).find(function (item) { return item && item.id === "investment"; });
    const state = buildQuestionGroupState(subject ? subject.id : "investment");
    if (!state) {
      return '<div class="page qg-page"><p class="empty-state">目前沒有題組資料。</p></div>';
    }
    state.searchEntries = questionGroupBuildSearchEntries(state);
    const selectedChapter = chapterId === "__special__" || chapterId === "__other__"
      ? chapterId
      : (chapterId && state.chapters.some(function (item) { return item.chapter.id === chapterId; }) ? chapterId : (state.chapters[0] ? state.chapters[0].chapter.id : ""));
    const totalGroups = state.chapters.reduce(function (sum, item) { return sum + item.groups.length; }, 0) + state.special.length + state.other.length;
    const totalChoice = state.chapters.reduce(function (sum, item) { return sum + item.choiceCount; }, 0) + state.special.reduce(function (sum, group) { return sum + group.choice.length; }, 0) + state.other.reduce(function (sum, group) { return sum + group.choice.length; }, 0);
    const totalWritten = state.chapters.reduce(function (sum, item) { return sum + item.writtenCount; }, 0) + state.special.reduce(function (sum, group) { return sum + group.written.length; }, 0) + state.other.reduce(function (sum, group) { return sum + group.written.length; }, 0);
    const tabs = (content.subjects || []).filter(function (item) {
      return item && item.kind !== "foundation";
    }).map(function (item) {
      const active = item.id === state.subjectId;
      return '<a class="qg-subject-tab' + (active ? " is-active" : "") + '" href="#/question-groups?subject=' + encodeURIComponent(item.id) + '"' + (active ? ' aria-current="page"' : "") + ">" + escapeHtml(questionGroupSubjectLabel(item)) + '<span>' + (totals[item.id] || 0) + " 題</span></a>";
    }).join("");
    const chapterJump = (state.special.length ? '<option value="__special__"' + (selectedChapter === "__special__" ? " selected" : "") + ">" + escapeHtml(state.specialLabel || questionGroupSpecialLabel(state.subjectId)) + "（" + state.special.reduce(function (sum, group) { return sum + group.choice.length + group.written.length; }, 0) + " 題）</option>" : "") + state.chapters.map(function (item) {
      return '<option value="' + escapeHtml(item.chapter.id) + '"' + (item.chapter.id === selectedChapter ? " selected" : "") + ">" + escapeHtml(chapterLabel(item.chapter) + " " + item.chapter.title) + "（" + item.total + " 題）</option>";
    }).join("");
    return [
      '<div class="page qg-page" data-qg-subject="' + escapeHtml(state.subjectId) + '" data-qg-assigned="' + state.assigned + '" data-qg-total="' + state.total + '">',
      renderPageHead("考古題 · 題組解析", "題組解析", "先選科目，再依章節與出題概念查看題組。每題可展開題目、解答與應用公式；標有「推導」的公式可直接查看推導。分組可手動調整，設定儲存在本機瀏覽器。"),
      '<nav class="qg-subject-tabs" aria-label="選擇科目">' + tabs + "</nav>",
      '<section class="qg-toolbar" aria-label="題組解析工具">',
      '  <div class="qg-toolbar-summary"><strong>' + escapeHtml(questionGroupSubjectLabel(state.subject)) + "</strong><span>" + state.total + " 題 · " + totalGroups + " 題組 · 選擇 " + totalChoice + " · 計算 " + totalWritten + "</span></div>",
      '  <label class="qg-jump"><span>跳到章節</span><select data-qg-chapter-jump>' + chapterJump + "</select></label>",
      '  <label class="qg-search-box"><span>搜尋題目</span><input type="search" data-qg-search placeholder="題幹、選項、章節或題組" autocomplete="off" aria-label="搜尋本科題目"></label>',
      "</section>",
      '<div class="qg-search-results" data-qg-search-results aria-live="polite" hidden></div>',
      '<p class="qg-note">自動分組先依章節與題幹關鍵字初分；同一題若跨章節，預設放在第一個章節。遇到不確定的題目時，展開題目後用「調整分組」選擇章節與題組，再按「決定分組」即可移動；也可選「其他／待分類」或建立新題組。章節依現有內容順序排列，若編號跳號代表該章目前沒有內容。自訂分組只存在這台裝置的瀏覽器，重新整理後仍會保留。</p>',
      '<div class="qg-chapter-list">' + renderQuestionGroupSpecial(state, selectedChapter) + state.chapters.map(function (item, index) {
        return renderQuestionGroupChapter(item, index + 1, selectedChapter);
      }).join("") + renderQuestionGroupOther(state) + "</div>",
      '<div class="notice qg-footnote"><strong>使用提醒：</strong>「選擇題」與「計算題」分開列出；計算題按鈕顯示年份與題號，滑鼠移入或螢幕閱讀器會讀出完整年度、次別與題號。公式若已有推導資料，會顯示「推導」提示。</div>',
      "</div>"
    ].join("");
  }

  function questionGroupExtractFormulas(texts) {
    const list = [];
    const seen = new Set();
    const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
    texts.forEach(function (text) {
      const source = String(text || "");
      let match;
      pattern.lastIndex = 0;
      while ((match = pattern.exec(source))) {
        const tex = String(match[1] !== undefined ? match[1] : match[2] || "").trim();
        if (!tex || seen.has(tex)) continue;
        seen.add(tex);
        list.push({ name: "題目／解析公式 " + (list.length + 1), latex: tex, source: "題目或解析" });
      }
    });
    return list;
  }

  function questionGroupSectionFormulas(entry) {
    const primary = entry.primary;
    if (!primary || !primary.chapter) {
      return [];
    }
    const chapter = primary.chapter;
    const section = primary.sectionIndex ? chapter.sections[primary.sectionIndex - 1] : null;
    const list = [];
    const seen = new Set();
    const add = function (formula) {
      if (!formula || !formula.latex) return;
      const key = formulaTexLookupKey(formula.latex);
      if (!key || seen.has(key)) return;
      seen.add(key);
      list.push(formula);
    };
    if (section) {
      const library = chapter.subjectId === "macro" ? macroFormulaLibrary() : investmentChapterFormulaLibrary();
      const group = (library.chapters || []).find(function (candidate) {
        return candidate && candidate.id === chapter.id;
      });
      ((group && group.entries) || []).filter(function (formula) {
        return formula && formula.sectionTitle === section.title;
      }).forEach(function (formula) {
        add({ id: formula.id, name: formula.name || "本節公式", latex: formula.latex, source: "本節公式" });
      });
      const formulaTex = formulaTexFor(chapter, section);
      if (formulaTex && formulaTex.tex) {
        add({ name: "本節公式", latex: formulaTex.tex, source: "本節公式" });
      }
    }
    return list;
  }

  function questionGroupFormulas(entry) {
    const question = entry.question;
    const texts = [question.stem];
    if (entry.type === "choice") {
      const explanation = pastExamExplanationFor(question);
      if (explanation) {
        texts.push(explanation.summary || "");
        Object.keys(explanation.options || {}).forEach(function (letter) {
          texts.push(explanation.options[letter] || "");
        });
      }
    } else {
      (Array.isArray(question.answer) ? question.answer : [question.answer]).forEach(function (text) {
        texts.push(text || "");
      });
    }
    const extracted = questionGroupExtractFormulas(texts);
    const sectionFormulas = questionGroupSectionFormulas(entry);
    const list = [];
    const seen = new Set();
    extracted.concat(sectionFormulas).forEach(function (formula) {
      const key = formulaTexLookupKey(formula.latex);
      if (!key || seen.has(key)) return;
      seen.add(key);
      list.push(formula);
    });
    return list.slice(0, 8);
  }

  function renderQuestionGroupFormula(formula) {
    const math = '<span class="ratio-math">' + renderKatex(formula.latex, true) + "</span>";
    return [
      '<div class="qg-formula">',
      '  <div class="qg-formula-name">' + escapeHtml(formula.name || "公式") + "</div>",
      formulaTriggerMarkup(math, { id: formula.id, name: formula.name || "公式", latex: formula.latex }),
      "</div>"
    ].join("");
  }

  function renderQuestionGroupSource(entry) {
    const question = entry.question;
    const session = questionGroupSessionFor(question);
    const primary = entry.primary;
    const chapter = primary && primary.chapter ? primary.chapter : (entry.chapterId !== "__other__" ? getChapter(entry.chapterId) : null);
    const source = [];
    if (chapter) {
      const section = primary && primary.sectionIndex ? chapter.sections[primary.sectionIndex - 1] : null;
      source.push('<a class="text-link" href="#/chapter/' + encodeURIComponent(chapter.id) + (section ? "?section=" + primary.sectionIndex : "") + '">' + escapeHtml(questionGroupChapterLabel(chapter)) + (section ? " · " + escapeHtml(sectionDisplayTitle(section)) : "") + "</a>");
    }
    source.push(escapeHtml(session.label || (question.year + " 年第 " + question.session + " 次")));
    source.push(escapeHtml(entry.type === "choice" ? "第 " + question.number + " 題" : "計算題第 " + question.number + " 題"));
    if (session.questionUrl) {
      source.push('<a class="text-link" href="' + escapeHtml(session.questionUrl) + '" target="_blank" rel="noopener noreferrer">原始試題 PDF →</a>');
    }
    return '<div class="qg-source">' + source.join('<span aria-hidden="true"> · </span>') + "</div>";
  }

  function renderQuestionGroupClassify(entry) {
    const question = entry.question;
    const subject = questionGroupState ? questionGroupState.subject : null;
    const chapters = questionGroupState ? questionGroupState.chapters : [];
    const currentChapterId = entry.chapterId || (entry.primary && entry.primary.chapter ? entry.primary.chapter.id : (chapters[0] ? chapters[0].chapter.id : ""));
    const specialLabels = questionGroupState ? questionGroupState.special.map(function (group) { return group.label; }) : [];
    const otherLabels = questionGroupState ? questionGroupState.other.map(function (group) { return group.label; }) : [];
    const labels = currentChapterId === "__special__"
      ? (specialLabels.length ? specialLabels : [(questionGroupState && questionGroupState.specialLabel) || "專有名詞與重要事件"])
      : (currentChapterId === "__other__" ? (otherLabels.length ? otherLabels : ["其他"]) : (questionGroupState && questionGroupState.chapterGroupLabels.get(currentChapterId) || []));
    const groupLabels = labels.indexOf(entry.label) === -1 ? labels.concat(entry.label) : labels.slice();
    const specialOption = questionGroupState && questionGroupState.special.length
      ? '<option value="__special__"' + (currentChapterId === "__special__" ? " selected" : "") + ">" + escapeHtml(questionGroupState.specialLabel || "專有名詞與重要事件") + "（科目最前）</option>"
      : "";
    const chapterOptions = specialOption + chapters.map(function (item) {
      return '<option value="' + escapeHtml(item.chapter.id) + '"' + (item.chapter.id === currentChapterId ? " selected" : "") + ">" + escapeHtml(chapterLabel(item.chapter) + " " + item.chapter.title) + "</option>";
    }).join("") + '<option value="__other__"' + (currentChapterId === "__other__" ? " selected" : "") + '>其他／待分類（移到科目最後）</option>';
    const groupOptions = groupLabels.map(function (label) {
      return '<option value="' + escapeHtml(label) + '"' + (label === entry.label ? " selected" : "") + ">" + escapeHtml(label) + "</option>";
    }).join("") + '<option value="__new__">＋建立新題組…</option>';
    return [
      '<details class="qg-classify" data-qg-classify="' + escapeHtml(question.id) + '">',
      "  <summary>調整分組</summary>",
      '  <div class="qg-classify-body">',
      '    <p class="qg-classify-current">目前：' + escapeHtml(entry.label) + "（" + escapeHtml(questionGroupSubjectLabel(subject)) + "）</p>",
      '    <label><span>章節</span><select data-qg-classify-chapter>' + chapterOptions + "</select></label>",
      '    <label><span>題組</span><select data-qg-classify-group>' + groupOptions + "</select></label>",
      '    <label class="qg-new-group" hidden><span>新題組名稱</span><input type="text" maxlength="40" placeholder="例如：存續期間計算" data-qg-new-group></label>',
      '    <div class="qg-classify-actions">',
      '      <button class="btn btn-primary btn-small" type="button" data-qg-classify-apply>決定分組</button>',
      questionGroupOverrideFor(question.id) ? '      <button class="btn btn-small" type="button" data-qg-classify-clear>清除此題自訂</button>' : "",
      "    </div>",
      '    <p class="qg-classify-note">自訂分組儲存在本機瀏覽器；重新整理後仍會保留。</p>',
      "  </div>",
      "</details>"
    ].join("");
  }

  function ensureQuestionGroupBody(groupElement) {
    if (!groupElement || !questionGroupState) return;
    const body = groupElement.querySelector("[data-qg-group-body]");
    if (!body || body.getAttribute("data-rendered") === "true") return;
    const group = questionGroupState.groupsByKey.get(groupElement.getAttribute("data-qg-group-key") || "");
    if (!group) {
      body.innerHTML = '<p class="qg-empty">找不到題組資料。</p>';
      return;
    }
    const choiceDetailId = "qg-detail-" + questionGroupSlug(group.key) + "-choice";
    const writtenDetailId = "qg-detail-" + questionGroupSlug(group.key) + "-written";
    body.innerHTML = [
      group.choice.length ? [
        '<section class="qg-kind-section" data-qg-kind="choice">',
        '  <h4>選擇題 <span>' + group.choice.length + " 題</span></h4>",
        '  <div class="qg-question-chip-list" role="list">' + group.choice.map(function (question) {
          return questionGroupQuestionChip({ question: question, type: "choice" }, choiceDetailId);
        }).join("") + "</div>",
        '  <div class="qg-question-detail" id="' + escapeHtml(choiceDetailId) + '" data-qg-question-detail="choice" hidden></div>',
        "</section>"
      ].join("") : "",
      group.written.length ? [
        '<section class="qg-kind-section" data-qg-kind="written">',
        '  <h4>計算題（含申論題） <span>' + group.written.length + " 題</span></h4>",
        '  <div class="qg-question-chip-list" role="list">' + group.written.map(function (question) {
          return questionGroupQuestionChip({ question: question, type: "written" }, writtenDetailId);
        }).join("") + "</div>",
        '  <div class="qg-question-detail" id="' + escapeHtml(writtenDetailId) + '" data-qg-question-detail="written" hidden></div>',
        "</section>"
      ].join("") : ""
    ].join("");
    body.setAttribute("data-rendered", "true");
  }

  function renderChoiceQuestionGroupBody(entry) {
    const question = entry.question;
    const explanation = pastExamExplanationFor(question);
    const answer = Array.isArray(question.answer) ? question.answer : [];
    const options = (question.options || []).map(function (text, index) {
      const letter = "ABCD"[index];
      const correct = answer.indexOf(letter) !== -1;
      const optionNote = explanation && explanation.options ? explanation.options[letter] : "";
      return [
        '<div class="qg-option' + (correct ? " is-correct" : "") + '">',
        '  <span class="qg-option-letter">' + letter + "</span>",
        '  <div class="qg-option-content">',
        '    <p class="qg-option-text">' + renderInlineMath(text) + "</p>",
        optionNote ? '    <p class="qg-option-note">' + renderInlineMath(optionNote) + "</p>" : "",
        "  </div>",
        "</div>"
      ].join("");
    }).join("");
    const formulas = questionGroupFormulas(entry);
    return [
      '<div class="qg-question-stem">' + renderInlineMath(question.stem) + "</div>",
      '<div class="qg-answer-line"><strong>答案</strong> ' + escapeHtml(answer.join("、") || "—") + "</div>",
      explanation && explanation.summary ? '<div class="qg-explanation">' + renderInlineMath(explanation.summary) + "</div>" : "",
      options ? '<div class="qg-options">' + options + "</div>" : "",
      formulas.length ? '<section class="qg-formulas"><h4>應用到的公式</h4><div class="qg-formula-list">' + formulas.map(renderQuestionGroupFormula).join("") + "</div></section>" : "",
      renderQuestionGroupStatistics(entry),
      renderQuestionGroupSource(entry),
      '<div class="qg-question-actions">' + reviewButtonHtml(reviewQuestionKey(question)) + "</div>",
      renderQuestionGroupClassify(entry)
    ].join("");
  }

  function renderWrittenQuestionGroupBody(entry) {
    const question = entry.question;
    const answers = Array.isArray(question.answer) ? question.answer : [String(question.answer || "")];
    const formulas = questionGroupFormulas(entry);
    return [
      renderWrittenStem(question),
      '<div class="qg-written-answer"><h4>解題過程</h4>' + answers.map(function (text) {
        return '<div class="qg-answer-block">' + renderWrittenAnswer(text) + "</div>";
      }).join("") + "</div>",
      formulas.length ? '<section class="qg-formulas"><h4>應用到的公式</h4><div class="qg-formula-list">' + formulas.map(renderQuestionGroupFormula).join("") + "</div></section>" : "",
      '<p class="qg-answer-note">' + escapeHtml(question.note || "本站參考解答（非官方）") + "</p>",
      renderQuestionGroupStatistics(entry),
      renderQuestionGroupSource(entry),
      '<div class="qg-question-actions">' + reviewButtonHtml(reviewQuestionKey(question)) + "</div>",
      renderQuestionGroupClassify(entry)
    ].join("");
  }

  function questionGroupDetailForChip(chip) {
    if (!chip) return null;
    const section = chip.closest(".qg-kind-section");
    return section ? section.querySelector("[data-qg-question-detail]") : null;
  }

  function openQuestionGroupChip(chip, toggle) {
    if (!chip || !questionGroupState) return false;
    const entry = questionGroupState.questionMap.get(chip.getAttribute("data-qg-question") || "");
    const panel = questionGroupDetailForChip(chip);
    if (!entry || !panel) return false;
    const group = chip.closest(".qg-group");
    const already = chip.classList.contains("is-active") && !panel.hidden;
    if (group) {
      group.querySelectorAll(".qg-question-chip").forEach(function (other) {
        if (other !== chip) {
          other.classList.remove("is-active");
          other.setAttribute("aria-expanded", "false");
        }
      });
      group.querySelectorAll(".qg-question-detail").forEach(function (other) {
        if (other !== panel) {
          other.hidden = true;
          other.innerHTML = "";
        }
      });
    }
    if (toggle && already) {
      chip.classList.remove("is-active");
      chip.setAttribute("aria-expanded", "false");
      panel.hidden = true;
      panel.innerHTML = "";
      return false;
    }
    chip.classList.add("is-active");
    chip.setAttribute("aria-expanded", "true");
    panel.hidden = false;
    panel.innerHTML = entry.type === "choice" ? renderChoiceQuestionGroupBody(entry) : renderWrittenQuestionGroupBody(entry);
    panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return true;
  }

  function renderStatConceptTooltipContent(concept) {
    const formula = (concept.formulaIds || []).map(statisticsFormulaById).filter(Boolean)[0] || null;
    const chapter = getChapter(concept.chapterId);
    const variables = formula && Array.isArray(formula.variables) ? formula.variables.slice(0, 4) : [];
    const from = encodeURIComponent(location.hash || "#/");
    return [
      '<div class="stat-concept-tooltip-head">',
      '  <span class="stat-concept-tooltip-kicker">統計觀念</span>',
      '  <button type="button" class="stat-concept-tooltip-close" data-stat-concept-close aria-label="關閉統計觀念">×</button>',
      "</div>",
      '<h2 id="stat-concept-tooltip-title">' + escapeHtml(concept.title) + "</h2>",
      '<p class="stat-concept-tooltip-definition">' + renderInlineMath(concept.shortDefinition) + "</p>",
      formula
        ? '<div class="stat-concept-tooltip-formula">' + renderKatex(formula.latex, true) + "</div>"
        : "",
      variables.length
        ? '<dl class="stat-concept-tooltip-vars">' + variables.map(function (variable) {
            return "<div><dt>" + renderInlineMath(variable.symbol) + "</dt><dd>" + renderInlineMath(variable.meaning) + "</dd></div>";
          }).join("") + "</dl>"
        : "",
      formula && formula.conditions
        ? '<p class="stat-concept-tooltip-note"><strong>適用條件：</strong>' + renderInlineMath(formula.conditions) + "</p>"
        : "",
      concept.applications && concept.applications.length
        ? '<p class="stat-concept-tooltip-note"><strong>應用：</strong>' + escapeHtml(concept.applications.slice(0, 2).map(function (item) { return item.description; }).join("；")) + "</p>"
        : "",
      chapter
        ? '<a class="text-link stat-concept-tooltip-link" href="#/chapter/' + escapeHtml(chapter.id) + "?section=" + (Number(concept.sectionIndex) || 1) + "&from=" + from + '">完整知識單元 →</a>'
        : "",
      '<p class="stat-concept-tooltip-hint">按 Escape 或點擊外部關閉</p>'
    ].join("");
  }

  function ensureStatConceptTooltip() {
    if (statConceptTooltip) return statConceptTooltip;
    statConceptTooltip = document.createElement("div");
    statConceptTooltip.className = "stat-concept-tooltip";
    statConceptTooltip.id = "stat-concept-tooltip";
    statConceptTooltip.setAttribute("role", "dialog");
    statConceptTooltip.setAttribute("aria-modal", "false");
    statConceptTooltip.setAttribute("aria-labelledby", "stat-concept-tooltip-title");
    statConceptTooltip.hidden = true;
    document.body.appendChild(statConceptTooltip);
    statConceptTooltip.addEventListener("click", function (event) {
      if (event.target.closest("[data-stat-concept-close]")) {
        closeStatConceptTooltip(true);
        return;
      }
      if (event.target.closest(".stat-concept-tooltip-link")) {
        closeStatConceptTooltip(false);
      }
    });
    return statConceptTooltip;
  }

  function positionStatConceptTooltip(trigger) {
    const tooltip = ensureStatConceptTooltip();
    const mobile = window.innerWidth <= 780 || window.matchMedia("(max-width: 780px)").matches;
    tooltip.classList.toggle("is-mobile", mobile);
    if (mobile) {
      tooltip.style.left = "";
      tooltip.style.top = "";
      tooltip.style.width = "";
      return;
    }
    const rect = trigger.getBoundingClientRect();
    const width = Math.min(360, window.innerWidth - 24);
    let left = rect.left + rect.width / 2 - width / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - width - 12));
    let top = rect.bottom + 10;
    const height = tooltip.offsetHeight || 260;
    if (top + height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - height - 10);
    }
    tooltip.style.left = left + "px";
    tooltip.style.top = top + "px";
    tooltip.style.width = width + "px";
  }

  function openStatConceptTooltip(trigger) {
    const concept = statisticsConceptById(trigger.getAttribute("data-stat-concept") || "");
    if (!concept) return;
    if (statConceptTooltipTrigger && statConceptTooltipTrigger !== trigger) {
      statConceptTooltipTrigger.setAttribute("aria-expanded", "false");
    }
    const tooltip = ensureStatConceptTooltip();
    tooltip.innerHTML = renderStatConceptTooltipContent(concept);
    tooltip.hidden = false;
    tooltip.classList.add("is-open");
    trigger.setAttribute("aria-expanded", "true");
    statConceptTooltipTrigger = trigger;
    positionStatConceptTooltip(trigger);
  }

  function closeStatConceptTooltip(restoreFocus) {
    if (!statConceptTooltip || !statConceptTooltipTrigger) return;
    const trigger = statConceptTooltipTrigger;
    statConceptTooltip.hidden = true;
    statConceptTooltip.classList.remove("is-open");
    statConceptTooltip.innerHTML = "";
    trigger.setAttribute("aria-expanded", "false");
    statConceptTooltipTrigger = null;
    if (restoreFocus) {
      try {
        trigger.focus({ preventScroll: true });
      } catch (error) {
        trigger.focus();
      }
    }
  }

  function toggleStatConceptTooltip(trigger) {
    if (statConceptTooltip && !statConceptTooltip.hidden && statConceptTooltipTrigger === trigger) {
      closeStatConceptTooltip(false);
    } else {
      openStatConceptTooltip(trigger);
    }
  }

  function questionGroupUpdateClassifyGroups(panel) {
    if (!panel || !questionGroupState) return;
    const chapterSelect = panel.querySelector("[data-qg-classify-chapter]");
    const groupSelect = panel.querySelector("[data-qg-classify-group]");
    if (!chapterSelect || !groupSelect) return;
    const chapterId = chapterSelect.value;
    const labels = chapterId === "__special__"
      ? (questionGroupState.special.length ? questionGroupState.special.map(function (group) { return group.label; }) : [questionGroupState.specialLabel || "專有名詞與重要事件"])
      : (chapterId === "__other__"
        ? (questionGroupState.other.length ? questionGroupState.other.map(function (group) { return group.label; }) : ["其他"])
        : (questionGroupState.chapterGroupLabels.get(chapterId) || []));
    const current = groupSelect.value;
    const options = labels.map(function (label) {
      return '<option value="' + escapeHtml(label) + '">' + escapeHtml(label) + "</option>";
    }).join("") + '<option value="__new__">＋建立新題組…</option>';
    groupSelect.innerHTML = options;
    if (labels.indexOf(current) !== -1) {
      groupSelect.value = current;
    } else if (labels.length) {
      groupSelect.value = labels[0];
    } else {
      groupSelect.value = "__new__";
    }
    questionGroupToggleNewGroup(panel);
  }

  function questionGroupToggleNewGroup(panel) {
    if (!panel) return;
    const groupSelect = panel.querySelector("[data-qg-classify-group]");
    const wrap = panel.querySelector(".qg-new-group");
    if (!groupSelect || !wrap) return;
    wrap.hidden = groupSelect.value !== "__new__";
  }

  function questionGroupNavigate(subjectId, chapterId, groupLabel, questionId) {
    const params = new URLSearchParams();
    params.set("subject", subjectId);
    if (chapterId) params.set("chapter", chapterId);
    if (groupLabel) params.set("group", groupLabel);
    if (questionId) params.set("q", questionId);
    const next = "#/question-groups?" + params.toString();
    if (location.hash === next) {
      render();
    } else {
      location.hash = next;
    }
  }

  function revealQuestionGroupTarget() {
    const route = parseRoute();
    if (route.parts[0] !== "question-groups") {
      return;
    }
    const chapterId = route.query.get("chapter") || "";
    const groupLabel = route.query.get("group") || "";
    const questionId = route.query.get("q") || "";
    window.requestAnimationFrame(function () {
      if (chapterId) {
        const chapter = document.querySelector('[data-qg-chapter="' + CSS.escape(chapterId) + '"]');
        if (chapter) chapter.open = true;
      }
      let targetGroup = null;
      if (groupLabel) {
        const groups = Array.prototype.slice.call(document.querySelectorAll(".qg-group"));
        targetGroup = groups.find(function (group) {
          return group.getAttribute("data-qg-group-label") === groupLabel;
        });
      }
      if (!targetGroup && questionId && questionGroupState) {
        const entry = questionGroupState.questionMap.get(questionId);
        if (entry) {
          targetGroup = document.querySelector('[data-qg-group-key="' + CSS.escape(entry.groupKey) + '"]');
        }
      }
      if (targetGroup) {
        targetGroup.open = true;
        ensureQuestionGroupBody(targetGroup);
      }
      window.requestAnimationFrame(function () {
        if (questionId) {
          const targetQuestion = document.querySelector('.qg-question-chip[data-qg-question="' + CSS.escape(questionId) + '"]');
          if (targetQuestion) {
            openQuestionGroupChip(targetQuestion, false);
            const section = targetQuestion.closest(".qg-kind-section");
            const panel = section ? section.querySelector(".qg-question-detail") : null;
            (panel || targetQuestion).scrollIntoView({ behavior: "smooth", block: "start" });
            return;
          }
        }
        if (targetGroup) {
          targetGroup.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
        if (chapterId) {
          const chapter = document.querySelector('[data-qg-chapter="' + CSS.escape(chapterId) + '"]');
          if (chapter) chapter.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  let questionGroupPreviewTimer = null;
  let questionGroupPreviewHideTimer = null;
  let questionGroupSearchTimer = null;
  let questionGroupPreviewElement = null;

  function ensureQuestionGroupPreview() {
    if (questionGroupPreviewElement && document.body.contains(questionGroupPreviewElement)) {
      return questionGroupPreviewElement;
    }
    const element = document.createElement("div");
    element.className = "qg-preview";
    element.id = "qg-preview";
    element.setAttribute("role", "tooltip");
    element.hidden = true;
    element.addEventListener("mouseenter", function () {
      if (questionGroupPreviewHideTimer) {
        window.clearTimeout(questionGroupPreviewHideTimer);
        questionGroupPreviewHideTimer = null;
      }
    });
    element.addEventListener("mouseleave", function () {
      questionGroupHidePreview();
    });
    document.body.appendChild(element);
    questionGroupPreviewElement = element;
    return element;
  }

  function questionGroupHidePreview() {
    if (questionGroupPreviewTimer) {
      window.clearTimeout(questionGroupPreviewTimer);
      questionGroupPreviewTimer = null;
    }
    if (questionGroupPreviewHideTimer) {
      window.clearTimeout(questionGroupPreviewHideTimer);
      questionGroupPreviewHideTimer = null;
    }
    if (questionGroupPreviewElement) {
      questionGroupPreviewElement.hidden = true;
      questionGroupPreviewElement.textContent = "";
    }
  }

  function questionGroupSchedulePreviewHide() {
    if (questionGroupPreviewHideTimer) {
      window.clearTimeout(questionGroupPreviewHideTimer);
    }
    questionGroupPreviewHideTimer = window.setTimeout(function () {
      questionGroupPreviewHideTimer = null;
      questionGroupHidePreview();
    }, 180);
  }

  function questionGroupHidePreviewOnScroll(event) {
    if (questionGroupPreviewElement && event.target === questionGroupPreviewElement) {
      return;
    }
    questionGroupHidePreview();
  }

  function questionGroupShowPreview(chip) {
    if (!chip || !questionGroupState || !document.body.contains(chip)) return;
    if (questionGroupPreviewHideTimer) {
      window.clearTimeout(questionGroupPreviewHideTimer);
      questionGroupPreviewHideTimer = null;
    }
    const entry = questionGroupState.questionMap.get(chip.getAttribute("data-qg-question") || "");
    if (!entry) return;
    const element = ensureQuestionGroupPreview();
    const question = entry.question;
    const label = questionGroupQuestionLabel(question, entry.type);
    const kind = questionGroupQuestionKind(question, entry.type);
    const isWritten = entry.type === "written";
    element.classList.toggle("is-written", isWritten);
    if (isWritten) {
      element.innerHTML = '<div class="qg-preview-title">' + escapeHtml(label + " · " + kind) + "</div>" + renderWrittenStem(question);
    } else {
      const stem = String(question.stem || "").replace(/\s+/g, " ").trim();
      const answer = Array.isArray(question.answer) ? question.answer : [];
      const options = Array.isArray(question.options) ? question.options : [];
      const optionHtml = options.map(function (text, index) {
        const letter = String.fromCharCode(65 + index);
        const optionText = String(text || "").replace(/\s+/g, " ").trim();
        const correct = answer.indexOf(letter) !== -1;
        return '<span class="qg-preview-option' + (correct ? " is-correct" : "") + '"><span class="qg-preview-option-letter">' + letter + ".</span> " + escapeHtml(optionText.length > 90 ? optionText.slice(0, 90) + "…" : optionText) + "</span>";
      }).join("");
      element.innerHTML = [
        '<div class="qg-preview-title">' + escapeHtml(label + " · " + kind) + "</div>",
        '<div class="qg-preview-stem">' + escapeHtml(stem.length > 160 ? stem.slice(0, 160) + "…" : stem) + "</div>",
        options.length ? '<div class="qg-preview-options"><span class="qg-preview-options-label">選項</span>' + optionHtml + "</div>" : ""
      ].join("");
    }
    element.hidden = false;
    const rect = chip.getBoundingClientRect();
    const width = element.offsetWidth;
    const height = element.offsetHeight;
    let left = Math.min(Math.max(8, rect.left), window.innerWidth - width - 8);
    let top = rect.bottom + 8;
    if (top + height > window.innerHeight - 8) {
      top = rect.top - height - 8;
    }
    if (top < 8) top = 8;
    element.style.left = left + "px";
    element.style.top = top + "px";
    chip.setAttribute("aria-describedby", "qg-preview");
  }

  function bindQuestionGroupEvents() {
    document.addEventListener("toggle", function (event) {
      const target = event.target;
      if (target && target.classList && target.classList.contains("qg-group") && target.open) {
        ensureQuestionGroupBody(target);
      }
    }, true);

    document.addEventListener("mouseover", function (event) {
      const chip = event.target && event.target.closest ? event.target.closest(".qg-question-chip") : null;
      if (!chip) return;
      questionGroupHidePreview();
      questionGroupPreviewTimer = window.setTimeout(function () {
        questionGroupPreviewTimer = null;
        questionGroupShowPreview(chip);
      }, 100);
    });

    document.addEventListener("mouseout", function (event) {
      const chip = event.target && event.target.closest ? event.target.closest(".qg-question-chip") : null;
      if (!chip) return;
      const related = event.relatedTarget;
      if (related && related.closest && (related.closest(".qg-question-chip") === chip || related.closest(".qg-preview.is-written"))) return;
      questionGroupSchedulePreviewHide();
    });

    document.addEventListener("scroll", questionGroupHidePreviewOnScroll, true);
    window.addEventListener("resize", questionGroupHidePreview);

    document.addEventListener("change", function (event) {
      const target = event.target;
      if (!target || !target.closest) return;
      if (target.closest("[data-qg-classify-chapter]")) {
        questionGroupUpdateClassifyGroups(target.closest(".qg-classify"));
        return;
      }
      if (target.closest("[data-qg-classify-group]")) {
        questionGroupToggleNewGroup(target.closest(".qg-classify"));
        return;
      }
      const jump = target.closest("[data-qg-chapter-jump]");
      if (jump && questionGroupState) {
        questionGroupNavigate(questionGroupState.subjectId, jump.value, "", "");
      }
    });

    document.addEventListener("input", function (event) {
      const input = event.target && event.target.closest ? event.target.closest("[data-qg-search]") : null;
      if (!input) return;
      if (questionGroupSearchTimer) {
        window.clearTimeout(questionGroupSearchTimer);
      }
      questionGroupSearchTimer = window.setTimeout(function () {
        questionGroupSearchTimer = null;
        renderQuestionGroupSearchResults(input.value);
      }, 80);
    });

    document.addEventListener("click", function (event) {
      const target = event.target && event.target.closest ? event.target : null;
      if (!target) return;
      const searchResult = target.closest("[data-qg-search-result]");
      if (searchResult) {
        const questionId = searchResult.getAttribute("data-qg-search-result") || "";
        const entry = questionGroupState ? questionGroupState.questionMap.get(questionId) : null;
        const input = document.querySelector("[data-qg-search]");
        if (input) input.value = "";
        questionGroupHideSearchResults();
        if (entry) {
          questionGroupNavigate(questionGroupState.subjectId, entry.chapterId, entry.label, questionId);
        }
        return;
      }
      if (!target.closest(".qg-search-box") && !target.closest("[data-qg-search-results]")) {
        questionGroupHideSearchResults();
      }
      const chip = target.closest(".qg-question-chip");
      if (chip) {
        event.preventDefault();
        questionGroupHidePreview();
        openQuestionGroupChip(chip, true);
        return;
      }
      const apply = target.closest("[data-qg-classify-apply]");
      if (apply) {
        const panel = apply.closest(".qg-classify");
        if (!panel || !questionGroupState) return;
        const chapterSelect = panel.querySelector("[data-qg-classify-chapter]");
        const groupSelect = panel.querySelector("[data-qg-classify-group]");
        const newGroup = panel.querySelector("[data-qg-new-group]");
        if (!chapterSelect || !groupSelect) return;
        let label = groupSelect.value;
        if (label === "__new__") {
          label = (newGroup && newGroup.value || "").trim();
          if (!label) {
            if (newGroup) newGroup.focus();
            return;
          }
        }
        const questionId = panel.getAttribute("data-qg-classify") || "";
        if (!questionId || !chapterSelect.value) return;
        questionGroupSetOverride(questionId, chapterSelect.value, label);
        questionGroupNavigate(questionGroupState.subjectId, chapterSelect.value, label, questionId);
        return;
      }
      const clear = target.closest("[data-qg-classify-clear]");
      if (clear) {
        const panel = clear.closest(".qg-classify");
        if (!panel || !questionGroupState) return;
        const questionId = panel.getAttribute("data-qg-classify") || "";
        if (!questionId) return;
        const entry = questionGroupState.questionMap.get(questionId);
        questionGroupClearOverride(questionId);
        const chapterSelect = panel.querySelector("[data-qg-classify-chapter]");
        const chapterId = entry && entry.primary && entry.primary.chapter
          ? entry.primary.chapter.id
          : (chapterSelect && chapterSelect.value && chapterSelect.value !== "__other__" ? chapterSelect.value : (questionGroupState.chapters[0] ? questionGroupState.chapters[0].chapter.id : ""));
        questionGroupNavigate(questionGroupState.subjectId, chapterId, "", questionId);
        return;
      }
    });

    document.addEventListener("keydown", function (event) {
      const input = event.target && event.target.closest ? event.target.closest("[data-qg-search]") : null;
      if (input && event.key === "Enter") {
        const first = document.querySelector("[data-qg-search-result]");
        if (first) {
          event.preventDefault();
          first.click();
        }
        return;
      }
      if (input && event.key === "Escape") {
        event.preventDefault();
        input.value = "";
        questionGroupHideSearchResults();
        return;
      }
      if (event.key === "Escape") {
        questionGroupHidePreview();
      }
    });
  }

  function renderMacroCurrentEventsCard() {
    return [
      '<a class="subject-written-cta" href="#/macro-current">',
      '  <div>',
      '    <p class="eyebrow">近二年時事 · 總經政策</p>',
      '    <strong>重要國際金融時事與臺灣政策</strong>',
      '    <span>安倍三箭、Fed FOMC 與利率、全球物價、公債市場、黃金、加密貨幣與穩定幣、AI 生產力、歐債與臺灣政策，整理成可答題的總經框架。</span>',
      '  </div>',
      '  <span class="subject-written-cta-arrow">查看時事整理 →</span>',
      '</a>'
    ].join("");
  }

  function ensureWrittenState() {
    if (writtenState) {
      return;
    }
    const route = parseRoute();
    const requestedChapter = route.query.get("chapter") || "";
    const requestedSession = route.query.get("session") || "";
    const scopedChapter = requestedChapter ? getChapter(requestedChapter) : null;
    const explicitSession = requestedSession ? normalizePracticeSessionFilter(requestedSession) : "all";
    writtenState = {
      chapter: scopedChapter ? scopedChapter.id : "",
      year: "all",
      subject: scopedChapter ? scopedChapter.subjectId : "all",
      session: scopedChapter ? "all" : explicitSession,
      topic: "",
      open: new Set(),
      answersOpen: false
    };
  }

  const WRITTEN_SUBJECT_SHORT = {
    law: "證券法規",
    investment: "投資學",
    accounting: "會計",
    macro: "總體",
    "futures-law": "期貨法規",
    "futures-risk": "風險管理",
    "futures-derivatives": "期貨選擇權"
  };

  function writtenSessionEntry(question) {
    const known = practiceSessionMap.get(question.sessionId);
    if (known) {
      return known;
    }
    return {
      id: question.sessionId,
      year: question.year,
      session: question.session,
      label: question.year + " 年第 " + question.session + " 次"
    };
  }

  function writtenSubjectEntry(subjectId) {
    const known = practiceSubjectMap.get(subjectId);
    if (known) {
      return known;
    }
    const base = (content.subjects || []).find(function (subject) {
      return subject.id === subjectId;
    }) || {};
    return {
      id: subjectId,
      name: base.name || subjectId,
      short: WRITTEN_SUBJECT_SHORT[subjectId] || base.name || subjectId,
      colorClass: base.colorClass || ""
    };
  }

  function writtenSubjectList() {
    const order = ["law", "investment", "accounting", "macro", "futures-law", "futures-risk", "futures-derivatives"];
    const ids = [];
    writtenQuestions.forEach(function (question) {
      if (ids.indexOf(question.subject) === -1) {
        ids.push(question.subject);
      }
    });
    return ids.sort(function (a, b) {
      const aIndex = order.indexOf(a);
      const bIndex = order.indexOf(b);
      return (aIndex === -1 ? 99 : aIndex) - (bIndex === -1 ? 99 : bIndex);
    }).map(writtenSubjectEntry);
  }

  function writtenAvailableSessionNumbers(year, subject) {
    const targetYear = typeof year === "undefined" ? writtenState.year : year;
    const targetSubject = typeof subject === "undefined" ? writtenState.subject : subject;
    return Array.from(new Set(writtenQuestions.filter(function (question) {
      if (targetYear !== "all" && Number(question.year) !== Number(targetYear)) {
        return false;
      }
      if (targetSubject !== "all" && question.subject !== targetSubject) {
        return false;
      }
      return Number.isInteger(question.session);
    }).map(function (question) {
      return question.session;
    }))).sort(function (a, b) { return a - b; });
  }

  function writtenSessionAvailable(session, year, subject) {
    if (session === "all") {
      return true;
    }
    return writtenAvailableSessionNumbers(year, subject).indexOf(Number(session)) !== -1;
  }

  function writtenFilteredQuestions() {
    ensureWrittenState();
    return writtenQuestions.filter(function (question) {
      if (writtenState.chapter && !questionBelongsToChapter(question, writtenState.chapter)) {
        return false;
      }
      if (writtenState.year !== "all" && question.year !== writtenState.year) {
        return false;
      }
      if (writtenState.session !== "all" && Number(question.session) !== Number(writtenState.session)) {
        return false;
      }
      if (writtenState.subject !== "all" && question.subject !== writtenState.subject) {
        return false;
      }
      if (writtenState.topic && !questionMatchesTopic(question, writtenState.topic)) {
        return false;
      }
      return true;
    });
  }

  function writtenSummaryText() {
    const questions = writtenFilteredQuestions();
    const sessionCount = new Set(questions.map(function (question) {
      return question.sessionId;
    })).size;
    const yearLabel = writtenState.year === "all" ? "全部年度" : writtenState.year + " 年";
    const subject = writtenState.subject === "all" ? null : writtenSubjectEntry(writtenState.subject);
    const subjectLabel = subject ? (subject.short || subject.name) : "全部科目";
    const total = questions.length;
    const searchCount = writtenFuzzyQuery.trim() ? (writtenFuzzyState.total || 0) : total;
    const topicSuffix = writtenState.topic ? " · 題型「" + escapeHtml(topicLabel(writtenState.topic)) + "」" : "";
    const chapterSuffix = escapeHtml(chapterScopeSummarySuffix(writtenChapterScopeChapter()));
    const sessionSuffix = writtenState.session && writtenState.session !== "all" ? " · 第 " + escapeHtml(writtenState.session) + " 次" : "";
    return '<span id="written-search-status" role="status" aria-live="polite"><strong>' + searchCount + "</strong>/" + total + "</span> 題 · " +
      sessionCount + " 次考試 · " + escapeHtml(yearLabel) + sessionSuffix + " · " + escapeHtml(subjectLabel) + topicSuffix + chapterSuffix;
  }

  function writtenMatchesMetadata(question) {
    if (!writtenState || !question) {
      return false;
    }
    if (writtenState.chapter && !questionBelongsToChapter(question, writtenState.chapter)) {
      return false;
    }
    if (writtenState.year !== "all" && Number(question.year) !== Number(writtenState.year)) {
      return false;
    }
    if (writtenState.session !== "all" && Number(question.session) !== Number(writtenState.session)) {
      return false;
    }
    if (writtenState.subject !== "all" && question.subject !== writtenState.subject) {
      return false;
    }
    if (writtenState.topic && !questionMatchesTopic(question, writtenState.topic)) {
      return false;
    }
    return true;
  }

  function writtenMatchesFilters(question) {
    return writtenMatchesMetadata(question);
  }

  function ensureWrittenFuzzyIndex() {
    if (writtenFuzzyState.index && writtenFuzzyState.source === writtenQuestions) {
      return Promise.resolve(writtenFuzzyState.index);
    }
    if (writtenFuzzyState.promise && writtenFuzzyState.source === writtenQuestions) {
      return writtenFuzzyState.promise;
    }
    const source = writtenQuestions;
    writtenFuzzyState.source = source;
    writtenFuzzyState.index = null;
    writtenFuzzyState.status = "loading";
    writtenFuzzyState.promise = loadMiniSearch().then(function (MiniSearchCtor) {
      if (writtenFuzzyState.source !== source) {
        return null;
      }
      const index = new MiniSearchCtor({
        fields: ["title", "text"],
        storeFields: ["year", "subject", "sessionId", "number"],
        searchOptions: {
          prefix: true,
          fuzzy: 0.2,
          combineWith: "AND",
          boost: { title: 2 }
        }
      });
      index.addAll(source.map(function (question) {
        return {
          id: question.id,
          title: question.stem,
          text: question.stem + " " + (question.kind || ""),
          year: question.year,
          subject: question.subject,
          sessionId: question.sessionId,
          number: question.number
        };
      }));
      if (writtenFuzzyState.source !== source) {
        return null;
      }
      writtenFuzzyState.index = index;
      writtenFuzzyState.status = "ready";
      writtenFuzzyState.promise = null;
      return index;
    }).catch(function (error) {
      if (writtenFuzzyState.source === source) {
        writtenFuzzyState.status = "error";
        writtenFuzzyState.promise = null;
      }
      if (window.console && typeof console.warn === "function") {
        console.warn("申論題模糊索引載入失敗：", error);
      }
      return null;
    });
    return writtenFuzzyState.promise;
  }

  function performWrittenFuzzySearch(query) {
    const normalizedQuery = normalize(query);
    const max = Math.max(1, writtenQuestions.length);
    if (!normalizedQuery) {
      return { results: [], total: 0 };
    }
    const matches = new Map();
    const byId = new Map(writtenQuestions.map(function (question) {
      return [question.id, question];
    }));

    writtenQuestions.forEach(function (question) {
      if (!writtenMatchesFilters(question)) {
        return;
      }
      const stemText = normalize(question.stem);
      const fullText = normalize(question.stem + " " + (question.kind || ""));
      const stemIndex = stemText.indexOf(normalizedQuery);
      const fullIndex = fullText.indexOf(normalizedQuery);
      if (stemIndex === -1 && fullIndex === -1) {
        return;
      }
      let relevance = stemIndex !== -1
        ? 1000 - Math.min(stemIndex, 200) - Math.min(stemText.length, 500) * 0.02
        : 400 - Math.min(fullIndex, 200);
      relevance += Math.min(fullText.split(normalizedQuery).length - 1, 8) * 2;
      matches.set(question.id, {
        question: question,
        relevance: relevance,
        match: stemIndex !== -1 ? "stem" : "text"
      });
    });

    if (writtenFuzzyState.index && writtenFuzzyState.source === writtenQuestions) {
      writtenFuzzyState.index.search(String(query), {
        limit: Math.max(max, 48),
        filter: writtenMatchesMetadata
      }).forEach(function (result) {
        if (matches.has(result.id)) {
          return;
        }
        const question = byId.get(result.id);
        if (!question) {
          return;
        }
        matches.set(result.id, {
          question: question,
          relevance: 300 + (Number(result.score) || 0),
          match: "similar"
        });
      });
    }

    if (normalizedQuery.length >= 3 && matches.size < max) {
      const queryGrams = characterBigrams(normalizedQuery);
      writtenQuestions.forEach(function (question) {
        if (matches.has(question.id) || !writtenMatchesFilters(question)) {
          return;
        }
        const titleScore = characterFuzzyScore(queryGrams, normalize(question.stem));
        const textScore = characterFuzzyScore(queryGrams, normalize(question.stem + " " + (question.kind || "")));
        const score = Math.max(titleScore, textScore * 0.95);
        if (score >= 0.42) {
          matches.set(question.id, {
            question: question,
            relevance: 40 + score * 60,
            match: "similar"
          });
        }
      });
    }

    const results = Array.from(matches.values()).sort(function (a, b) {
      return b.relevance - a.relevance ||
        String(a.question.id).localeCompare(String(b.question.id), "zh-Hant");
    });
    return { results: results.slice(0, max), total: results.length };
  }

  function renderWrittenSearchBox() {
    const query = writtenFuzzyQuery || "";
    return [
      '<div class="past-exam-search-field">',
      '  <span class="past-exam-search-icon" aria-hidden="true">⌕</span>',
      '  <label class="sr-only" for="written-search-input">搜尋申論題題幹或題型</label>',
      '  <input id="written-search-input" class="past-exam-search-input" type="search" data-written-search-input value="' + escapeHtml(query) + '" placeholder="模糊搜尋計算／申論題庫：題幹、題型或關鍵字…" autocomplete="off" enterkeyhint="search" aria-controls="written-search-results" aria-describedby="written-search-hint">',
      '  <button class="past-exam-search-clear" type="button" data-written-search-clear aria-label="清除申論題搜尋"' + (query ? "" : " hidden") + '>✕</button>',
      "</div>",
      '<p class="past-exam-search-hint" id="written-search-hint">與右上角搜尋相同的模糊比對，異體字會視為相同；只搜計算／申論題庫，並套用上方年度與科目篩選。按 Enter 開啟第一筆，↑↓ 可換題，Esc 清除。</p>'
    ].join("");
  }

  function renderWrittenJumpbar() {
    return writtenFuzzyQuery.trim()
      ? '<div class="past-exam-filter-jumpbar"><span>搜尋套用目前範圍</span><button class="past-exam-search-jump" type="button" data-written-search-results-jump>查看搜尋結果 ↓</button></div>'
      : "";
  }

  function writtenRefreshJumpbar() {
    const target = document.getElementById("written-filter-jumpbar");
    if (target) {
      target.innerHTML = renderWrittenJumpbar();
    }
  }

  function renderWrittenSidebarButton(question, selectedId) {
    const subject = writtenSubjectEntry(question.subject);
    const session = writtenSessionEntry(question);
    const sourceId = Array.isArray(question.sourceIds) && question.sourceIds.length
      ? question.sourceIds[0]
      : question.sourceId;
    const chapter = sourceId ? getChapter(sourceId) : null;
    const meta = [
      session.label || (question.year + " 年第 " + question.session + " 次"),
      subject.short || subject.name || question.subject,
      "第 " + question.number + " 題",
      question.kind || "計算／申論",
      chapter ? chapterLabel(chapter) + " " + chapter.title : ""
    ].filter(Boolean).join(" · ");
    const active = question.id === selectedId;
    return [
      '<button class="past-exam-search-result' + (active ? " is-active" : "") + '" type="button" data-written-open="' + escapeHtml(question.id) + '" title="' + escapeHtml(meta) + '"' + (active ? ' aria-current="true"' : "") + '>',
      '  <span class="past-exam-search-badge">' + (question.kind === "計算題" ? "計算" : "申論") + "</span>",
      '  <span class="past-exam-search-result-body">',
      "    <strong>" + renderSearchText(question.stem) + "</strong>",
      "  </span>",
      '  <span class="past-exam-search-arrow" aria-hidden="true">→</span>',
      "</button>"
    ].join("");
  }

  function renderWrittenSidebar() {
    const layout = document.getElementById("written-search-layout");
    const panel = document.getElementById("written-search-results-panel");
    const container = document.getElementById("written-search-results");
    const detail = document.getElementById("written-search-detail");
    const clear = document.querySelector("[data-written-search-clear]");
    if (clear) {
      clear.hidden = !writtenFuzzyQuery;
    }
    if (!container) {
      return;
    }
    const query = writtenFuzzyQuery.trim();
    const searching = Boolean(query);
    if (layout) {
      layout.hidden = false;
    }
    if (panel) {
      panel.hidden = false;
    }
    if (detail) {
      detail.hidden = false;
    }
    let questions;
    if (searching) {
      questions = (writtenFuzzyState.results || []).map(function (result) {
        return result.question;
      });
    } else {
      questions = writtenFilteredQuestions();
    }
    writtenRefreshSummary();
    if (!questions.length) {
      const label = searching ? "找不到「" + escapeHtml(query) + "」" : "目前沒有符合的題目";
      const hint = searching
        ? "試試較短的關鍵字，或清除本章範圍後再搜尋。"
        : (writtenState.chapter ? "本章目前沒有符合的題目，可顯示全部申論題後再找。" : "換一個年度或科目再試。");
      container.innerHTML = [
        '<div class="past-exam-search-empty">',
        "  <strong>" + label + "</strong>",
        "  <p>" + hint + "</p>",
        "</div>"
      ].join("");
      if (detail) {
        detail.innerHTML = '<div class="exam-search-placeholder"><strong>' + label + "</strong><p>" + hint + "</p></div>";
      }
      writtenFuzzyState.selectedId = null;
      return;
    }
    let selectedId = writtenFuzzyState.selectedId;
    if (!selectedId || !questions.some(function (question) { return question.id === selectedId; })) {
      selectedId = questions[0].id;
      writtenFuzzyState.selectedId = selectedId;
    }
    container.innerHTML = questions.map(function (question) {
      return renderWrittenSidebarButton(question, selectedId);
    }).join("");
    if (detail) {
      const selectedQuestion = writtenQuestions.find(function (question) {
        return question.id === selectedId;
      });
      detail.innerHTML = selectedQuestion ? renderWrittenCard(selectedQuestion) : "";
      refreshReviewButtons(detail);
    }
  }

  function writtenRefreshSummary() {
    const target = document.getElementById("written-filter-summary");
    if (target) {
      target.innerHTML = writtenSummaryText();
    }
  }

  function writtenSyncFilterChips() {
    document.querySelectorAll("[data-written-year]").forEach(function (button) {
      const value = button.dataset.writtenYear;
      const active = value === "all" ? writtenState.year === "all" : String(writtenState.year) === value;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-written-session]").forEach(function (button) {
      const active = String(button.dataset.writtenSession) === String(writtenState.session || "all");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    document.querySelectorAll("[data-written-subject]").forEach(function (button) {
      const active = button.dataset.writtenSubject === writtenState.subject;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
    writtenSyncTopicChips();
  }

  function writtenSessionButtonsHtml() {
    const current = writtenState ? writtenState.session || "all" : "all";
    const available = writtenState
      ? writtenAvailableSessionNumbers(writtenState.year, writtenState.subject)
      : [];
    const allActive = current === "all";
    return [
      '<button class="past-exam-chip' + (allActive ? " is-active" : "") + '" type="button" data-written-session="all" aria-pressed="' + allActive + '">全部次別</button>'
    ].concat(available.map(function (sessionNumber) {
      const active = String(current) === String(sessionNumber);
      return '<button class="past-exam-chip' + (active ? " is-active" : "") + '" type="button" data-written-session="' + sessionNumber + '" aria-pressed="' + active + '">第 ' + sessionNumber + " 次</button>";
    })).join("");
  }

  function writtenRefreshSessionRow() {
    if (!writtenState) {
      return;
    }
    if (!writtenSessionAvailable(writtenState.session, writtenState.year, writtenState.subject)) {
      writtenState.session = "all";
    }
    const target = document.getElementById("written-session-chips");
    if (target) {
      target.innerHTML = writtenSessionButtonsHtml();
    }
    writtenSyncFilterChips();
  }

  function writtenRefreshSearch(immediate) {
    if (writtenFuzzyState.timer) {
      window.clearTimeout(writtenFuzzyState.timer);
      writtenFuzzyState.timer = 0;
    }
    if (!writtenFuzzyQuery.trim()) {
      writtenFuzzyState.pending = false;
      writtenFuzzyState.results = [];
      writtenFuzzyState.total = 0;
      writtenFuzzyState.generation += 1;
      renderWrittenSidebar();
      return;
    }
    const run = function () {
      writtenFuzzyState.timer = 0;
      const query = writtenFuzzyQuery.trim();
      if (!query) {
        renderWrittenSidebar();
        return;
      }
      const generation = writtenFuzzyState.generation + 1;
      writtenFuzzyState.generation = generation;
      writtenFuzzyState.pending = false;
      const payload = performWrittenFuzzySearch(query);
      writtenFuzzyState.results = payload.results;
      writtenFuzzyState.total = payload.total;
      renderWrittenSidebar();
      if (writtenFuzzyState.index && writtenFuzzyState.source === writtenQuestions) {
        return;
      }
      ensureWrittenFuzzyIndex().then(function (index) {
        if (!index || generation !== writtenFuzzyState.generation || writtenFuzzyQuery.trim() !== query) {
          return;
        }
        const next = performWrittenFuzzySearch(query);
        writtenFuzzyState.results = next.results;
        writtenFuzzyState.total = next.total;
        renderWrittenSidebar();
      });
    };
    if (immediate) {
      run();
    } else {
      writtenFuzzyState.timer = window.setTimeout(run, 140);
    }
  }

  function writtenApplyFilterState() {
    writtenRefreshSessionRow();
    writtenSyncTopic();
    writtenSyncFilterChips();
    writtenRefreshTopicRow();
    writtenRefreshSummary();
    writtenRefreshSearch(true);
  }

  function writtenSelectQuestion(questionId, options) {
    ensureWrittenState();
    const question = writtenQuestions.find(function (item) {
      return item.id === questionId;
    });
    if (!question) {
      return;
    }
    writtenFuzzyState.selectedId = question.id;
    document.querySelectorAll("[data-written-open]").forEach(function (button) {
      const active = button.dataset.writtenOpen === question.id;
      button.classList.toggle("is-active", active);
      if (active) {
        button.setAttribute("aria-current", "true");
      } else {
        button.removeAttribute("aria-current");
      }
    });
    const detail = document.getElementById("written-search-detail");
    if (!detail) {
      return;
    }
    detail.innerHTML = renderWrittenCard(question);
    refreshReviewButtons(detail);
    if ((!options || options.scroll !== false) && window.matchMedia("(max-width: 900px)").matches) {
      const card = document.getElementById("written-" + question.id);
      (card || detail).scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function writtenMoveSelection(delta) {
    const buttons = Array.from(document.querySelectorAll("#written-search-results [data-written-open]"));
    if (!buttons.length) {
      return false;
    }
    const focused = document.activeElement && document.activeElement.closest
      ? document.activeElement.closest("[data-written-open]")
      : null;
    let index = focused ? buttons.indexOf(focused) : -1;
    if (index < 0) {
      index = buttons.findIndex(function (button) {
        return button.dataset.writtenOpen === writtenFuzzyState.selectedId;
      });
    }
    if (index < 0) {
      index = 0;
    }
    const nextIndex = (index + delta + buttons.length) % buttons.length;
    const next = buttons[nextIndex];
    if (!next) {
      return false;
    }
    writtenSelectQuestion(next.dataset.writtenOpen, { scroll: false });
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: "nearest" });
    return true;
  }

  function restoreWrittenFuzzySearch() {
    ensureWrittenState();
    const input = document.getElementById("written-search-input");
    if (input) {
      input.value = writtenFuzzyQuery;
    }
    writtenRefreshJumpbar();
    if (writtenFuzzyQuery.trim()) {
      writtenFuzzyState.pending = true;
      writtenRefreshSearch(true);
    } else {
      writtenFuzzyState.pending = false;
      writtenFuzzyState.results = [];
      writtenFuzzyState.total = 0;
      renderWrittenSidebar();
    }
  }

  function writtenTopicBaseQuestions() {
    ensureWrittenState();
    return writtenQuestions.filter(function (question) {
      if (writtenState.chapter && !questionBelongsToChapter(question, writtenState.chapter)) {
        return false;
      }
      if (writtenState.year !== "all" && question.year !== writtenState.year) {
        return false;
      }
      if (writtenState.session !== "all" && Number(question.session) !== Number(writtenState.session)) {
        return false;
      }
      if (writtenState.subject !== "all" && question.subject !== writtenState.subject) {
        return false;
      }
      return true;
    });
  }

  function renderWrittenTopicButtons() {
    const ranked = rankExamTopics(writtenTopicBaseQuestions());
    const selectedId = writtenState.topic || "";
    const selected = selectedId ? EXAM_TOPIC_MAP.get(selectedId) : null;
    const visible = ranked.slice(0, EXAM_TOPIC_LIMIT);
    if (selected && !visible.some(function (topic) { return topic.id === selected.id; })) {
      const selectedCount = ranked.find(function (topic) { return topic.id === selected.id; });
      if (selectedCount) {
        visible.push(selectedCount);
      }
    }
    if (!ranked.length) {
      return '<span class="past-exam-topic-empty">目前範圍沒有可統計的題型</span>';
    }
    return [
      '<button class="past-exam-chip past-exam-topic-chip' + (selectedId ? "" : " is-active") + '" type="button" data-written-topic="" aria-pressed="' + (!selectedId) + '">全部題型</button>'
    ].concat(visible.map(function (topic) {
      const active = topic.id === selectedId;
      return '<button class="past-exam-chip past-exam-topic-chip' + (active ? " is-active" : "") + '" type="button" data-written-topic="' + escapeHtml(topic.id) + '" aria-pressed="' + active + '" title="' + escapeHtml(topic.label + " · " + topic.count + " 題") + '">' + escapeHtml(topic.label) + ' <span class="past-exam-topic-count">' + topic.count + "</span></button>";
    })).join("");
  }

  function renderWrittenTopicRow() {
    if (!writtenTopicsOpen) {
      return "";
    }
    return [
      '<div class="past-exam-filter-row" id="written-topic-row">',
      '  <span class="past-exam-filter-label">題型</span>',
      '  <div class="past-exam-chips" id="written-topic-chips">' + renderWrittenTopicButtons() + "</div>",
      "</div>"
    ].join("");
  }

  function writtenSyncTopicChips() {
    document.querySelectorAll("[data-written-topic]").forEach(function (button) {
      const active = (button.dataset.writtenTopic || "") === (writtenState.topic || "");
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function writtenRefreshTopicRow() {
    const target = document.getElementById("written-topic-chips");
    if (!target) {
      return;
    }
    target.innerHTML = renderWrittenTopicButtons();
    writtenSyncTopicChips();
  }

  function writtenSyncTopic() {
    if (!writtenState.topic) {
      return;
    }
    const exists = rankExamTopics(writtenTopicBaseQuestions()).some(function (topic) {
      return topic.id === writtenState.topic;
    });
    if (!exists) {
      writtenState.topic = "";
    }
  }

  function writtenToggleTopics() {
    writtenTopicsOpen = !writtenTopicsOpen;
    if (!writtenTopicsOpen) {
      writtenState.topic = "";
    }
    const rows = document.getElementById("written-filter-rows");
    if (rows) {
      rows.innerHTML = renderWrittenFilters();
    }
    const button = document.querySelector("[data-written-topics-toggle]");
    if (button) {
      button.textContent = writtenTopicsOpen ? "收起題型排行" : "熱門題型排行";
      button.setAttribute("aria-expanded", writtenTopicsOpen ? "true" : "false");
    }
    if (!writtenTopicsOpen) {
      writtenApplyFilterState();
      return;
    }
    const target = document.getElementById("written-topic-row");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }

  function writtenRefreshAnswersToggle() {
    const button = document.querySelector("[data-written-answers-toggle]");
    if (!button) {
      return;
    }
    const open = Boolean(writtenState && writtenState.answersOpen);
    button.textContent = open ? "收合解答" : "開啟解答";
    button.setAttribute("aria-expanded", open ? "true" : "false");
  }

  function writtenToggleAnswers() {
    ensureWrittenState();
    writtenState.answersOpen = !writtenState.answersOpen;
    if (writtenState.answersOpen) {
      writtenQuestions.forEach(function (question) {
        writtenState.open.add(question.id);
      });
    } else {
      writtenState.open.clear();
    }
    writtenRefreshAnswersToggle();
    const detail = document.getElementById("written-search-detail");
    const selectedId = writtenFuzzyState.selectedId;
    if (!detail || !selectedId) {
      return;
    }
    const question = writtenQuestions.find(function (item) {
      return item.id === selectedId;
    });
    if (question) {
      detail.innerHTML = renderWrittenCard(question);
      refreshReviewButtons(detail);
    }
  }

  function renderWrittenFilters() {
    ensureWrittenState();
    if (writtenState.chapter) {
      return renderChapterScopeBar(writtenChapterScopeChapter(), "written") + renderWrittenTopicRow();
    }
    const years = Array.from(new Set(writtenQuestions.map(function (question) { return question.year; }))).sort(function (a, b) { return b - a; });
    const subjects = writtenSubjectList();
    return [
      '  <div class="past-exam-filter-row"><span class="past-exam-filter-label">年度</span>',
      '    <div class="past-exam-chips">',
      '      <button class="past-exam-chip' + (writtenState.year === "all" ? " is-active" : "") + '" type="button" data-written-year="all" aria-pressed="' + (writtenState.year === "all") + '">全部年度</button>',
      years.map(function (year) {
        return '<button class="past-exam-chip' + (writtenState.year === year ? " is-active" : "") + '" type="button" data-written-year="' + year + '" aria-pressed="' + (writtenState.year === year) + '">' + year + ' 年</button>';
      }).join(""),
      '    </div>',
      '  </div>',
      '  <div class="past-exam-filter-row past-exam-filter-row-session"><span class="past-exam-filter-label">次別</span>',
      '    <div class="past-exam-chips" id="written-session-chips">',
      writtenSessionButtonsHtml(),
      '    </div>',
      '  </div>',
      '  <div class="past-exam-filter-row past-exam-filter-row-subject"><span class="past-exam-filter-label">科目</span>',
      '    <div class="past-exam-chips">',
      '      <button class="past-exam-chip' + (writtenState.subject === "all" ? " is-active" : "") + '" type="button" data-written-subject="all" aria-pressed="' + (writtenState.subject === "all") + '">全部科目</button>',
      subjects.map(function (subject) {
        return '<button class="past-exam-chip' + (writtenState.subject === subject.id ? " is-active" : "") + '" type="button" data-written-subject="' + escapeHtml(subject.id) + '" aria-pressed="' + (writtenState.subject === subject.id) + '">' + escapeHtml(subject.short || subject.name) + '</button>';
      }).join(""),
      '    </div>',
      '    <div class="past-exam-filter-summary" id="written-filter-summary">' + writtenSummaryText() + '</div>',
      '  </div>',
      renderWrittenTopicRow()
    ].join("");
  }

  function escapeTexText(text) {
    return String(text).replace(/\\/g, "\\textbackslash{}").replace(/([{}%#&_~^])/g, "\\$1");
  }

  function clauseToTex(clause) {
    let tex = String(clause);
    [
      ["gY", "g_Y"], ["gA", "g_A"], ["gK", "g_K"], ["gN", "g_N"], ["gL", "g_L"],
      ["βU", "\\beta_U"], ["βL", "\\beta_L"], ["βp", "\\beta_p"], ["βi", "\\beta_i"], ["βm", "\\beta_m"],
      ["rf", "r_f"], ["RY", "R_Y"], ["Rm", "R_m"], ["Rp", "R_p"], ["Ri", "R_i"], ["Rj", "R_j"],
      ["Yd", "Y_d"], ["Tp", "T_p"], ["Ms", "M_s"], ["Md", "M_d"]
    ].forEach(function (pair) {
      tex = tex.split(pair[0]).join(pair[1]);
    });
    const monetaryContext = /(貨幣|M1A|M1B|通貨|存款|儲蓄|準貨幣|準備|乘數|流動性|央行|中間目標|防衛貨幣)/.test(tex);
    const performanceContext = /(Sharpe|Jensen|績效|衡量|α)/.test(tex);
    if (/M2/.test(tex) && performanceContext && !monetaryContext) {
      tex = tex.split("M2").join("M^2");
    } else if (/M1A|M1B|M2/.test(tex) && monetaryContext) {
      tex = tex.split("M1A").join("M_{1A}").split("M1B").join("M_{1B}").split("M2").join("M_2").split("M1").join("M_1");
    }
    [
      "TFP", "CAPM", "SML", "CML", "APT", "EPS", "ROE", "ROA", "EBIT", "EBITDA", "WACC",
      "NPV", "IRR", "DOL", "DFL", "DTL", "FCFE", "FCFF", "YTM", "VaR", "CVaR", "ETF",
      "GDP", "GNP", "NNP", "MPC", "MPS", "PDI", "LGD", "ECL", "OCI", "NWC", "CapEx", "DPS", "BVPS"
    ].forEach(function (word) {
      tex = tex.replace(new RegExp("\\b" + word + "\\b", "g"), "\\text{" + word + "}");
    });
    const greek = {
      "α": "\\alpha ", "β": "\\beta ", "γ": "\\gamma ", "δ": "\\delta ", "ε": "\\varepsilon ",
      "θ": "\\theta ", "λ": "\\lambda ", "μ": "\\mu ", "π": "\\pi ", "ρ": "\\rho ",
      "σ": "\\sigma ", "τ": "\\tau ", "φ": "\\phi ", "ω": "\\omega ",
      "Δ": "\\Delta ", "Σ": "\\sum ", "Π": "\\Pi ", "Ω": "\\Omega "
    };
    Object.keys(greek).forEach(function (key) {
      tex = tex.split(key).join(greek[key]);
    });
    tex = tex
      .replace(/＝/g, "=")
      .replace(/＋/g, "+")
      .replace(/−/g, "-")
      .replace(/×/g, "\\times ")
      .replace(/÷/g, "\\div ")
      .replace(/≈/g, "\\approx ")
      .replace(/≤/g, "\\le ")
      .replace(/≥/g, "\\ge ")
      .replace(/≠/g, "\\ne ")
      .replace(/∞/g, "\\infty ")
      .replace(/∈/g, "\\in ");
    tex = tex.replace(/√\(([^()]*)\)/g, "\\sqrt{$1}").replace(/√([A-Za-z0-9.]+)/g, "\\sqrt{$1}");
    tex = tex.replace(/\^\(([^()]*)\)/g, "^{$1}").replace(/\^(\\(?:[A-Za-z]+)|[A-Za-z0-9.]+)/g, "^{$1}");
    tex = tex.replace(/_\(([^()]*)\)/g, "_{$1}");
    // 填空題的連續底線不是下標；轉成可視底線，避免 KaTeX 解析失敗。
    tex = tex.replace(/_{2,}/g, function (run) {
      return "\\underline{\\hspace{" + (run.length * 0.45).toFixed(1) + "em}}";
    });
    tex = tex.replace(/%/g, "\\%").replace(/\$/g, "\\$").replace(/&/g, "\\&").replace(/#/g, "\\#");
    tex = tex.replace(/([\u3400-\u9fff\u3000-\u303f\uff00-\uffef]+)/g, function (chunk) {
      return "\\text{" + escapeTexText(chunk) + "}";
    });
    return tex;
  }

  function autoMathProseToHtml(text) {
    const source = String(text == null ? "" : text);
    const mathIndicator = /[＝＋−×÷≈≤≥≠√^_]|[αβγδεθλμπρστφωΔΣΠΩ]|\d+\s*%|[A-Za-z0-9)]\s*[=+*/]\s*[0-9A-Za-z(]/;
    return source.split(/([；。！？，])/).map(function (part) {
      if (!part) {
        return "";
      }
      if (/^[；。！？，]$/.test(part)) {
        return escapeHtml(part);
      }
      const cjkCount = (part.match(/[\u3400-\u9fff]/g) || []).length;
      if (part.length > 240 || (part.length > 72 && cjkCount >= 24) || !mathIndicator.test(part) || /[\uE000-\uF8FF\u0300-\u036F]/.test(part)) {
        return escapeHtml(part);
      }
      return '<span class="written-answer-math">' + renderKatex(clauseToTex(part), false) + "</span>";
    }).join("");
  }

  function renderWrittenAnswerText(text) {
    const source = String(text == null ? "" : text);
    const parts = [];
    const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(source))) {
      if (match.index > last) {
        parts.push(autoMathProseToHtml(source.slice(last, match.index)));
      }
      const display = match[1] !== undefined;
      const tex = display ? match[1] : match[2];
      parts.push('<span class="written-answer-math' + (display ? " is-display" : "") + '">' + renderKatex(tex, display) + "</span>");
      last = pattern.lastIndex;
    }
    if (last < source.length) {
      parts.push(autoMathProseToHtml(source.slice(last)));
    }
    return parts.join("");
  }

  function splitWrittenTableRow(line) {
    return String(line || "").trim().replace(/^\|/, "").replace(/\|$/, "").split("|").map(function (cell) {
      return cell.trim();
    });
  }

  function isWrittenTableStart(lines, index) {
    if (index + 1 >= lines.length) {
      return false;
    }
    const head = lines[index].trim();
    const separator = lines[index + 1].trim();
    return head.indexOf("|") !== -1 && /\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?/.test(separator);
  }

  function renderWrittenTable(lines, start) {
    const header = splitWrittenTableRow(lines[start]);
    const rows = [];
    let index = start + 2;
    while (index < lines.length && lines[index].indexOf("|") !== -1 && lines[index].trim()) {
      rows.push(splitWrittenTableRow(lines[index]));
      index += 1;
    }
    const headHtml = header.map(function (cell) {
      return "<th>" + renderWrittenAnswerText(cell) + "</th>";
    }).join("");
    const bodyHtml = rows.map(function (row) {
      return "<tr>" + header.map(function (_, cellIndex) {
        return "<td>" + renderWrittenAnswerText(row[cellIndex] || "") + "</td>";
      }).join("") + "</tr>";
    }).join("");
    return {
      html: '<div class="written-answer-table-wrap"><table class="written-answer-table"><thead><tr>' + headHtml + "</tr></thead><tbody>" + bodyHtml + "</tbody></table></div>",
      next: index
    };
  }

  function renderWrittenAnswer(text) {
    const source = String(text == null ? "" : text).replace(/\r\n?/g, "\n");
    const lines = source.split("\n");
    const blocks = [];
    let textLines = [];
    function flushText() {
      if (!textLines.length) {
        return;
      }
      blocks.push(textLines.map(function (line) {
        return renderWrittenAnswerText(line);
      }).join("<br>"));
      textLines = [];
    }
    let index = 0;
    while (index < lines.length) {
      if (isWrittenTableStart(lines, index)) {
        flushText();
        const table = renderWrittenTable(lines, index);
        blocks.push(table.html);
        index = table.next;
        continue;
      }
      textLines.push(lines[index]);
      index += 1;
    }
    flushText();
    return blocks.join("");
  }

  function renderInlineMath(text) {
    return renderWrittenAnswer(text).replace(/class="written-answer-math/g, 'class="inline-math');
  }

  // 搜尋結果只解析明確的 \(...\)／\[...\]，其餘文字一律轉義，
  // 避免把題幹中的一般符號誤判成數學式。
  function renderSearchText(text) {
    const source = String(text == null ? "" : text);
    const parts = [];
    const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(source))) {
      if (match.index > last) {
        parts.push(escapeHtml(source.slice(last, match.index)));
      }
      const display = match[1] !== undefined;
      const tex = display ? match[1] : match[2];
      parts.push('<span class="inline-math' + (display ? " is-display" : "") + '">' + renderKatex(tex, display) + "</span>");
      last = pattern.lastIndex;
    }
    if (last < source.length) {
      parts.push(escapeHtml(source.slice(last)));
    }
    return parts.join("");
  }

  function splitWrittenStemParagraphs(text) {
    let source = String(text == null ? "" : text).replace(/\r\n?/g, "\n").trim();
    if (!source) {
      return [];
    }
    const mathSegments = [];
    source = source.replace(/\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)/g, function (segment) {
      const token = "@@MATH" + mathSegments.length + "@@";
      mathSegments.push(segment);
      return token;
    });
    source = source.replace(/([。；：])\s*(?=(?:請問|試問|請回答|請計算|試求|請說明|請編製|請列出|請依|作答)[：:])/g, "$1\n");
    const marker = /(?=\([0-9]{1,2}\)|（[0-9]{1,2}）|\([A-Da-d]\)|（[A-Da-d]）|●|•|※|[一二三四五六七八九十]+、)/g;
    const parts = source.split(/\n+/).reduce(function (items, line) {
      return items.concat(line.split(marker));
    }, []).map(function (part) {
      return part.trim();
    }).filter(Boolean);

    function packSentences(value) {
      const sentences = value.match(/[^。！？]+[。！？]?/g) || [value];
      const packed = [];
      let current = "";
      sentences.forEach(function (sentence) {
        const clean = sentence.trim();
        if (!clean) {
          return;
        }
        if (!current) {
          current = clean;
        } else if (current.length + clean.length <= 150) {
          current += clean;
        } else {
          packed.push(current);
          current = clean;
        }
      });
      if (current) {
        packed.push(current);
      }
      return packed;
    }

    const paragraphs = [];
    parts.forEach(function (part) {
      const semicolonParts = part.length > 60 && /；/.test(part) ? part.split(/；+/) : [part];
      semicolonParts.forEach(function (piece) {
        const clean = piece.trim();
        if (!clean) {
          return;
        }
        packSentences(clean).forEach(function (sentence) {
          paragraphs.push(sentence);
        });
      });
    });
    const restored = paragraphs.map(function (paragraph) {
      return paragraph.replace(/@@MATH(\d+)@@/g, function (match, index) {
        return mathSegments[Number(index)] || match;
      });
    });
    return restored.length ? restored : [source];
  }

  function renderExplicitMathText(text) {
    const source = String(text == null ? "" : text);
    const parts = [];
    const pattern = /\\\[([\s\S]+?)\\\]|\\\(([\s\S]+?)\\\)/g;
    let last = 0;
    let match;
    while ((match = pattern.exec(source))) {
      if (match.index > last) {
        parts.push(escapeHtml(source.slice(last, match.index)));
      }
      const display = match[1] !== undefined;
      const tex = display ? match[1] : match[2];
      parts.push('<span class="inline-math">' + renderKatex(tex, display) + '</span>');
      last = pattern.lastIndex;
    }
    if (last < source.length) {
      parts.push(escapeHtml(source.slice(last)));
    }
    return parts.join("");
  }

  function renderWrittenTableBlock(block) {
    const columns = Array.isArray(block.columns) ? block.columns : [];
    const rows = Array.isArray(block.rows) ? block.rows : [];
    const compact = columns.length <= 2 ? " is-compact" : "";
    const cellLabel = function (cell) {
      return String(cell == null ? "" : cell)
        .replace(/\\\[[\s\S]*?\\\]|\\\([\s\S]*?\\\)/g, " ")
        .replace(/\u00a0/g, " ")
        .replace(/\s+/g, " ")
        .trim();
    };
    const head = columns.length
      ? '<thead><tr>' + columns.map(function (cell) {
        const label = cellLabel(cell);
        return label
          ? '<th scope="col"><span class="sr-only">' + escapeHtml(label) + '</span><span aria-hidden="true">' + renderInlineMath(cell) + '</span></th>'
          : '<td></td>';
      }).join("") + '</tr></thead>'
      : "";
    const body = rows.map(function (row) {
      return '<tr>' + row.map(function (cell, index) {
        const label = cellLabel(cell);
        const isRowHeader = block.rowHeader && index === 0 && label;
        const tag = isRowHeader ? "th" : "td";
        const scope = tag === "th" ? ' scope="row"' : "";
        const content = renderInlineMath(cell == null ? "" : cell);
        const inner = isRowHeader
          ? '<span class="sr-only">' + escapeHtml(label) + '</span><span aria-hidden="true">' + content + '</span>'
          : content;
        return '<' + tag + scope + '>' + inner + '</' + tag + '>';
      }).join("") + '</tr>';
    }).join("");
    return [
      '<div class="written-table-wrap">',
      block.caption ? '<p class="written-table-caption">' + renderInlineMath(block.caption) + '</p>' : "",
      '<table class="written-table' + compact + '">',
      head,
      '<tbody>' + body + '</tbody>',
      '</table>',
      block.note ? '<p class="written-table-note">' + renderInlineMath(block.note) + '</p>' : "",
      '</div>'
    ].join("");
  }

  function renderWrittenBlock(block) {
    if (!block || !block.type) {
      return "";
    }
    if (block.type === "table") {
      return renderWrittenTableBlock(block);
    }
    if (block.type === "plain") {
      return '<p class="written-stem-p">' + renderExplicitMathText(block.text || "") + '</p>';
    }
    if (block.type === "formula") {
      return '<div class="written-stem-formula">' + renderKatex(block.tex || "", true) + '</div>';
    }
    if (block.type === "list") {
      const tag = block.ordered ? "ol" : "ul";
      return '<' + tag + ' class="written-stem-list">' + (block.items || []).map(function (item) {
        return '<li>' + renderInlineMath(item) + '</li>';
      }).join("") + '</' + tag + '>';
    }
    if (block.type === "note") {
      return '<p class="written-stem-note">' + renderInlineMath(block.text || "") + '</p>';
    }
    if (block.type === "figure") {
      return '<figure class="written-stem-figure"' + (block.alt ? ' aria-label="' + escapeHtml(block.alt) + '"' : "") + '>' + (block.svg || "") + (block.caption ? '<figcaption>' + renderInlineMath(block.caption) + '</figcaption>' : "") + '</figure>';
    }
    return '<p class="written-stem-p">' + renderInlineMath(block.text || "") + '</p>';
  }

  function normalizeWrittenFormulaHint(text) {
    return String(text || "")
      .replace(/\(\s*e\s*(-?\d+(?:\.\d+)?)\s*=?\s*([0-9.]+)\s*[,，]\s*e\s*(-?\d+(?:\.\d+)?)\s*=?\s*([0-9.]+)\s*\)/g, "\\(e^{$1}=$2,\\ e^{$3}=$4\\)")
      .replace(/^e\s*(-?\d+(?:\.\d+)?)\s*[*×]\s*n\s*=?\s*$/g, "\\(e^{$1n}\\)")
      .replace(/\be\s*(-?\d+(?:\.\d+)?)(\s*%?)\s*[*×]?\s*0\.25\b/g, function (match, number, percent) {
        return "\\(e^{" + number + (percent ? "\\%" : "") + "\\times0.25}\\)";
      })
      .replace(/√\s*(\d+)\s*=\s*(\d+(?:\.\d+)?)/g, "\(\\sqrt{$1}=$2\)")
      .replace(/N\(\s*(-?\d+(?:\.\d+)?)\s*\)\s*=\s*([0-9.]+)/g, "\(N($1)=$2\)");
  }

  function writtenTableLikeLine(line) {
    return /\S\s{2,}\S/.test(String(line || ""));
  }

  function writtenTableCells(line) {
    return String(line || "").trim().split(/\s{2,}/).map(function (cell) { return normalizeWrittenFormulaHint(cell.trim()); }).filter(function (cell) { return cell.length > 0; });
  }

  function renderAutoWrittenTable(lines) {
    const rows = lines.map(writtenTableCells).filter(function (row) { return row.length > 0; });
    if (rows.length < 2) {
      return "";
    }
    const width = Math.max.apply(null, rows.map(function (row) { return row.length; }));
    const padded = rows.map(function (row) {
      const copy = row.slice();
      while (copy.length < width) copy.push("");
      return copy;
    });
    const columns = padded.shift();
    return renderWrittenTableBlock({ columns: columns, rows: padded });
  }

  function renderAutoWrittenStem(stem) {
    const normalized = String(stem || "").replace(/(\S[^\n]*\s{2,}[^\n]*)\n\s*\n(?=\S[^\n]*\s{2,})/g, "$1\n");
    const blocks = normalized.split(/\n\s*\n/).map(function (block) {
      return block.split(/\r?\n/).map(function (line) { return line.trim(); }).filter(Boolean);
    }).filter(function (block) { return block.length > 0; });
    for (let index = 0; index < blocks.length - 1; index += 1) {
      while (blocks[index].length && writtenTableLikeLine(blocks[index][blocks[index].length - 1]) && writtenTableLikeLine(blocks[index + 1][0])) {
        blocks[index + 1].unshift(blocks[index].pop());
      }
    }
    return blocks.map(function (lines) {
      if (lines.length >= 2 && lines.filter(writtenTableLikeLine).length >= 2) {
        const table = renderAutoWrittenTable(lines);
        if (table) {
          return table;
        }
      }
      const text = normalizeWrittenFormulaHint(lines.join(" ").replace(/\s+/g, " ").trim());
      if (!text) {
        return "";
      }
      const sub = /^(?:\([0-9]{1,2}\)|（[0-9]{1,2}）|\([A-Da-d]\)|（[A-Da-d]）|[0-9]{1,2}[.)、]|[一二三四五六七八九十]+、)/.test(text);
      return '<p class="written-stem-p' + (sub ? " is-sub" : "") + '">' + renderInlineMath(text) + '</p>';
    }).join("");
  }

  function renderWrittenStem(question) {
    const layout = writtenLayouts[question.id];
    if (Array.isArray(layout) && layout.length) {
      return '<div class="written-stem-body">' + layout.map(renderWrittenBlock).join("") + '</div>';
    }
    if (String(question.id).indexOf("futures-") === 0) {
      return '<div class="written-stem-body">' + renderAutoWrittenStem(question.stem) + '</div>';
    }
    const paragraphs = splitWrittenStemParagraphs(question.stem);
    return '<div class="written-stem-body">' + paragraphs.map(function (paragraph) {
      const sub = /^(?:\([0-9]{1,2}\)|（[0-9]{1,2}）|\([A-Da-d]\)|（[A-Da-d]）|[0-9]{1,2}[.)、]|[一二三四五六七八九十]+、)/.test(paragraph);
      return '<p class="written-stem-p' + (sub ? " is-sub" : "") + '">' + renderInlineMath(paragraph) + '</p>';
    }).join("") + '</div>';
  }

  function renderWrittenCard(question) {
    const session = writtenSessionEntry(question);
    const subject = writtenSubjectEntry(question.subject);
    const open = writtenState.open.has(question.id);
    const answers = Array.isArray(question.answer) ? question.answer : [String(question.answer || "")];
    return [
      '<article class="written-card" id="written-' + escapeHtml(question.id) + '">',
      '  <div class="past-exam-card-head">',
      practiceSubjectBadge(subject),
      '    <span>' + escapeHtml(session.label || "") + ' · 第 ' + question.number + ' 題</span>',
      '    <span class="written-kind">' + escapeHtml(question.kind || "計算／申論") + '</span>',
      '    <span class="written-reference">參考解答</span>',
      '  </div>',
      '  <div class="written-stem">' + renderWrittenStem(question) + '</div>',
      renderPracticeQuestionOrigin(question, session),
      '  <div class="written-actions">',
      '    <button class="btn btn-small" type="button" data-written-toggle="' + escapeHtml(question.id) + '">' + (open ? "收起解答" : "顯示參考解答") + '</button>',
      reviewButtonHtml(reviewQuestionKey(question)),
      session.questionUrl ? '    <a class="text-link" href="' + escapeHtml(session.questionUrl) + '" target="_blank" rel="noopener noreferrer">原始試題 PDF →</a>' : "",
      '  </div>',
      open ? '  <div class="written-answer">' + answers.map(function (text) {
        return '<div class="written-answer-block">' + renderWrittenAnswer(text) + '</div>';
      }).join("") + '<p class="written-answer-note">' + escapeHtml(question.note || "本站參考解答（非官方）") + '</p></div>' : "",
      '</article>'
    ].join("");
  }

  function renderWrittenExams(questionId) {
    ensureWrittenState();
    if (questionId) {
      writtenState.chapter = "";
      writtenState.year = "all";
      writtenState.subject = "all";
      writtenState.topic = "";
      writtenState.open.add(questionId);
      writtenFuzzyQuery = "";
      writtenFuzzyState.pending = false;
      writtenFuzzyState.results = [];
      writtenFuzzyState.total = 0;
      writtenFuzzyState.generation += 1;
      writtenFuzzyState.selectedId = questionId;
    }
    const years = Array.from(new Set(writtenQuestions.map(function (q) { return q.year; }))).sort(function (a, b) { return a - b; });
    return [
      '<div class="page written-page">',
      '  <section class="past-exam-hero past-exam-hero-compact">',
      '    <div class="past-exam-hero-copy">',
      '      <p class="eyebrow">考古題 · 計算與申論</p>',
      '      <h1>計算題與申論題</h1>',
      '      <aside class="past-exam-stats" aria-label="計算與申論題規模">',
      '        <div class="past-exam-stat"><strong>' + writtenQuestions.length + '</strong><span>題</span></div>',
      '        <div class="past-exam-stat"><strong>' + new Set(writtenQuestions.map(function (q) { return q.sessionId; })).size + '</strong><span>考試次別</span></div>',
      '        <div class="past-exam-stat"><strong>' + new Set(writtenQuestions.map(function (q) { return q.subject; })).size + '</strong><span>專業科目</span></div>',
      '        <div class="past-exam-stat"><strong>' + (years.length ? years[0] + "–" + years[years.length - 1] : "") + '</strong><span>年度</span></div>',
      '      </aside>',
      '      <div class="past-exam-hero-actions">',
      '        <a class="btn btn-primary" href="#/past-exams">回選擇題練習</a>',
      '        <button class="btn" type="button" data-written-topics-toggle aria-expanded="' + (writtenTopicsOpen ? "true" : "false") + '" aria-controls="written-filter-rows">' + (writtenTopicsOpen ? "收起題型排行" : "熱門題型排行") + "</button>",
      '        <button class="btn answers-toggle" type="button" data-written-answers-toggle aria-expanded="' + (writtenState.answersOpen ? "true" : "false") + '" aria-controls="written-search-detail">' + (writtenState.answersOpen ? "收合解答" : "開啟解答") + "</button>",
      '      </div>',
      '    </div>',
      '  </section>',
      '  <section class="past-exam-filter-shell" id="written-filters" aria-label="申論題篩選">',
      '    <div class="past-exam-search-jumpbar-slot" id="written-filter-jumpbar">' + renderWrittenJumpbar() + "</div>",
      '    <div class="past-exam-filter-rows" id="written-filter-rows">' + renderWrittenFilters() + "</div>",
      "  </section>",
      '  <div class="exam-search-layout" id="written-search-layout">',
      '    <aside class="past-exam-search-results-panel exam-search-sidebar" id="written-search-results-panel" role="region" aria-label="申論題題目列表">',
      '      <div class="past-exam-search-results" id="written-search-results"></div>',
      "    </aside>",
      '    <div class="exam-search-detail">',
      '      <div class="past-exam-search-shell" id="written-search" role="search" aria-label="申論題模糊搜尋">' + renderWrittenSearchBox() + "</div>",
      '      <div id="written-search-detail" aria-live="polite"></div>',
      "    </div>",
      "  </div>",
      '  <div class="notice"><strong>解答說明：</strong>申論與計算題沒有官方公告解答；題卡均標示「參考解答」，' + (years.length ? years[0] + "–" + years[years.length - 1] : "105–115") + ' 年 ' + writtenQuestions.length + ' 題均已提供完整參考解答；若與補習班、教材或官方答案不同，請以官方與正式教材為準。</div>',
      '</div>'
    ].join("");
  }

  function renderPastExamYearOverview() {
    const years = Array.from(new Set(practiceSessions.map(function (session) {
      return session.year;
    }))).sort(function (a, b) { return b - a; });
    return '<div class="past-exam-year-grid">' + years.map(function (year) {
      const sessions = practiceSessions.filter(function (session) {
        return session.year === year;
      }).sort(comparePracticeSessionsDesc);
      const questions = practiceQuestions.filter(function (question) {
        return question.year === year;
      });
      const yearStats = pastExamStats && pastExamStats.practice && pastExamStats.practice.years ? pastExamStats.practice.years[year] : null;
      const subjectCounts = practiceSubjects.map(function (subject) {
        const count = yearStats && yearStats.subjects
          ? (yearStats.subjects[subject.id] || 0)
          : questions.filter(function (question) { return question.subject === subject.id; }).length;
        return { subject: subject, count: count };
      }).filter(function (entry) {
        return entry.count > 0;
      });
      const countText = function (entries) {
        return entries.map(function (entry) {
          return (entry.subject.short || entry.subject.name) + " " + entry.count;
        }).join("、");
      };
      const securities = subjectCounts.filter(function (entry) {
        return String(entry.subject.id).indexOf("futures-") !== 0;
      });
      const futures = subjectCounts.filter(function (entry) {
        return String(entry.subject.id).indexOf("futures-") === 0;
      });
      const counts = [
        securities.length ? "證券：" + countText(securities) : "",
        futures.length ? "期貨：" + countText(futures) : ""
      ].filter(Boolean).join(" · ");
      const total = yearStats ? yearStats.count : questions.length;
      return [
        '<button class="past-exam-year-card" type="button" data-practice-year-jump="' + year + '">',
        '  <span class="past-exam-year-label">' + year + " 年</span>",
        "  <strong>" + total + " 題</strong>",
        "  <span>" + sessions.length + " 個場次 · " + sessions.map(function (session) { return escapeHtml(session.shortLabel || session.label); }).join("、") + "</span>",
        '  <span class="past-exam-year-counts">' + escapeHtml(counts) + "</span>",
        "</button>"
      ].join("");
    }).join("") + "</div>";
  }

  function renderPastExams(questionId) {
    ensurePracticeState();
    if (questionId) {
      practiceFocusQuestion(questionId);
    }
    if (!practiceQuestions.length) {
      return [
        '<div class="page past-exam-page">',
        renderPageHead("歷屆試題", "考古題練習庫", "練習題資料尚未載入。"),
        '<div class="notice">請確認 <code>assets/content-past-exams.js</code> 已正確載入。</div>',
        "</div>"
      ].join("");
    }
    const meta = practiceData.meta || {};
    const years = Array.from(new Set(practiceSessions.map(function (session) {
      return session.year;
    }))).sort(function (a, b) { return a - b; });
    const yearRange = years.length > 1 ? years[0] + "–" + years[years.length - 1] : String(years[0] || "");
    const officialUrl = meta.officialPageUrl || "https://www.sfi.org.tw/Node?id=217";
    const stat = function (value, label) {
      return '<div class="past-exam-stat"><strong>' + value + "</strong><span>" + label + "</span></div>";
    };

    return [
      '<div class="page past-exam-page' + (practiceState.mock && practiceState.mock.active ? " is-mock" : "") + '">',
      '  <section class="past-exam-hero past-exam-hero-compact">',
      '    <div class="past-exam-hero-copy">',
      '      <p class="eyebrow">' + practiceMockEyebrow() + '</p>',
      "      <h1>考古題練習庫</h1>",
      '      <aside class="past-exam-stats" aria-label="練習庫規模">',
      stat((pastExamStats && pastExamStats.practice && pastExamStats.practice.total) || practiceQuestions.length, "選擇題"),
      stat(practiceSessions.length, "場次"),
      stat(practiceSubjects.length, "專業科目"),
      stat(yearRange, "收錄年度"),
      "      </aside>",
      '      <div class="past-exam-hero-actions">',
      '        <button class="btn btn-primary" type="button" data-practice-start>開始練習</button>',
      '        <button class="btn past-exam-mock-toggle' + (practiceState.mock && practiceState.mock.active ? " is-active" : "") + '" type="button" data-practice-mock-toggle aria-pressed="' + (practiceState.mock && practiceState.mock.active ? "true" : "false") + '">' + (practiceState.mock && practiceState.mock.active ? "退出模擬考" : "模擬考") + "</button>",
      '        <a class="btn" href="#/past-exams/written">計算／申論題</a>',
      '        <a class="btn" href="' + escapeHtml(officialUrl) + '" target="_blank" rel="noopener noreferrer">證基會考題下載</a>',
      '        <button class="btn" type="button" data-practice-topics-toggle aria-expanded="' + (practiceTopicsOpen ? "true" : "false") + '" aria-controls="past-exam-filter-rows"' + (practiceState.mock && practiceState.mock.active ? " hidden" : "") + ">" + (practiceTopicsOpen ? "收起題型排行" : "熱門題型排行") + "</button>",
      "      </div>",
      "    </div>",
      "  </section>",
      '  <section class="past-exam-filter-shell" id="past-exam-filters" aria-label="' + (practiceState.mock && practiceState.mock.active ? "模擬考篩選" : "題庫篩選") + '">',
      '    <div class="past-exam-search-jumpbar-slot" id="past-exam-filter-jumpbar">' + renderPastExamJumpbar() + "</div>",
      '    <div class="past-exam-filter-rows" id="past-exam-filter-rows">' + renderPracticeFilters() + "</div>",
      "  </section>",
      '  <div class="exam-search-layout" id="past-exam-search-layout">',
      '    <aside class="past-exam-search-results-panel exam-search-sidebar" id="past-exam-search-results-panel" role="region" aria-label="選擇題題目列表">',
      '      <div class="past-exam-wrong-slot" id="past-exam-wrong-slot" hidden></div>',
      '      <div class="past-exam-search-results" id="past-exam-search-results"></div>',
      "    </aside>",
      '    <div class="exam-search-detail">',
      '      <div class="past-exam-search-shell" id="past-exam-search" role="search" aria-label="題庫模糊搜尋">' + renderPastExamSearchBox() + "</div>",
      '      <section class="past-exam-panel" id="past-exam-panel">' + renderPracticePanel() + "</section>",
      "    </div>",
      "  </div>",
      practiceState.chapter || (practiceState.mock && practiceState.mock.active) ? "" : [
        '  <section class="past-exam-overview">',
        '    <div class="section-heading">',
        "      <div>",
        '        <p class="eyebrow">年度一覽</p>',
        "        <h2>依考試年份挑選</h2>",
        "        <p>先選年度，再縮小到科目；練習紀錄只存在你的瀏覽器。</p>",
        "      </div>",
        "    </div>",
        renderPastExamYearOverview(),
        "  </section>"
      ].join(""),
      '  <div class="notice past-exam-notice"><strong>範圍與來源：</strong>' + escapeHtml(meta.sourceNote || "") + ' <a href="#/sources">資料來源</a></div>',
      '  <div class="notice"><strong>作答說明：</strong>' + escapeHtml(meta.disclaimer || "") + "</div>",
      "</div>"
    ].join("");
  }

  function handleWrittenClick(event) {
    if (!document.getElementById("written-search-layout")) {
      return false;
    }
    const searchClear = event.target.closest("[data-written-search-clear]");
    if (searchClear) {
      event.preventDefault();
      writtenFuzzyQuery = "";
      const input = document.getElementById("written-search-input");
      if (input) {
        input.value = "";
        input.focus();
      }
      writtenRefreshJumpbar();
      writtenFuzzyState.pending = false;
      writtenFuzzyState.results = [];
      writtenFuzzyState.total = 0;
      writtenFuzzyState.generation += 1;
      renderWrittenSidebar();
      return true;
    }

    const questionOpen = event.target.closest("[data-written-open]");
    if (questionOpen) {
      event.preventDefault();
      writtenSelectQuestion(questionOpen.dataset.writtenOpen);
      return true;
    }

    const resultsJump = event.target.closest("[data-written-search-results-jump]");
    if (resultsJump) {
      event.preventDefault();
      const target = document.getElementById("written-search-results-panel");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return true;
    }

    const answersToggle = event.target.closest("[data-written-answers-toggle]");
    if (answersToggle) {
      event.preventDefault();
      writtenToggleAnswers();
      return true;
    }

    const topicToggle = event.target.closest("[data-written-topics-toggle]");
    if (topicToggle) {
      event.preventDefault();
      writtenToggleTopics();
      return true;
    }

    const topicButton = event.target.closest("[data-written-topic]");
    if (topicButton) {
      event.preventDefault();
      ensureWrittenState();
      writtenState.topic = topicButton.dataset.writtenTopic || "";
      writtenApplyFilterState();
      return true;
    }

    const year = event.target.closest("[data-written-year]");
    if (year) {
      event.preventDefault();
      ensureWrittenState();
      writtenState.year = year.dataset.writtenYear === "all" ? "all" : Number(year.dataset.writtenYear);
      if (!writtenSessionAvailable(writtenState.session, writtenState.year, writtenState.subject)) {
        writtenState.session = "all";
      }
      writtenApplyFilterState();
      return true;
    }
    const session = event.target.closest("[data-written-session]");
    if (session) {
      event.preventDefault();
      ensureWrittenState();
      const targetSession = normalizePracticeSessionFilter(session.dataset.writtenSession);
      writtenState.session = writtenSessionAvailable(targetSession, writtenState.year, writtenState.subject)
        ? targetSession
        : "all";
      writtenSyncTopic();
      writtenSyncFilterChips();
      writtenRefreshTopicRow();
      writtenRefreshSummary();
      writtenRefreshSearch(true);
      return true;
    }
    const subject = event.target.closest("[data-written-subject]");
    if (subject) {
      event.preventDefault();
      ensureWrittenState();
      writtenState.subject = subject.dataset.writtenSubject;
      if (!writtenSessionAvailable(writtenState.session, writtenState.year, writtenState.subject)) {
        writtenState.session = "all";
      }
      writtenApplyFilterState();
      return true;
    }
    const toggle = event.target.closest("[data-written-toggle]");
    if (toggle) {
      event.preventDefault();
      ensureWrittenState();
      const id = toggle.dataset.writtenToggle;
      if (writtenState.open.has(id)) {
        writtenState.open.delete(id);
      } else {
        writtenState.open.add(id);
      }
      const card = document.getElementById("written-" + id);
      const question = writtenQuestions.find(function (item) { return item.id === id; });
      if (card && question) {
        card.outerHTML = renderWrittenCard(question);
        refreshReviewButtons(document.getElementById("written-search-detail"));
      }
      return true;
    }
    return false;
  }

  function handlePracticeClick(event) {
    if (!practiceState) {
      return false;
    }
    const searchClear = event.target.closest("[data-past-search-clear]");
    if (searchClear) {
      event.preventDefault();
      pastFuzzyQuery = "";
      practiceState.fuzzyQuery = "";
      const input = document.getElementById("past-exam-search-input");
      if (input) {
        input.value = "";
        input.focus();
      }
      practiceRefreshJumpbar();
      pastFuzzyState.pending = false;
      pastFuzzyState.results = [];
      pastFuzzyState.total = 0;
      pastFuzzyState.generation += 1;
      renderPracticeSidebar();
      return true;
    }

    const questionOpen = event.target.closest("[data-past-open]");
    if (questionOpen) {
      event.preventDefault();
      practiceSelectQuestion(questionOpen.dataset.pastOpen);
      return true;
    }

    const resultsJump = event.target.closest("[data-past-search-results-jump]");
    if (resultsJump) {
      event.preventDefault();
      const target = document.getElementById("past-exam-search-results-panel");
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return true;
    }

    const mockToggle = event.target.closest("[data-practice-mock-toggle]");
    if (mockToggle) {
      event.preventDefault();
      practiceToggleMock();
      return true;
    }

    const mockSetButton = event.target.closest("[data-practice-mock-set]");
    if (mockSetButton) {
      event.preventDefault();
      practiceSelectMockSet(mockSetButton.dataset.practiceMockSet);
      return true;
    }

    const mockShuffleButton = event.target.closest("[data-practice-mock-shuffle]");
    if (mockShuffleButton) {
      event.preventDefault();
      practiceShuffleMock();
      return true;
    }

    const topicToggle = event.target.closest("[data-practice-topics-toggle]");
    if (topicToggle) {
      event.preventDefault();
      practiceToggleTopics();
      return true;
    }

    const topicButton = event.target.closest("[data-practice-topic]");
    if (topicButton) {
      event.preventDefault();
      practiceState.topic = topicButton.dataset.practiceTopic || "";
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      return true;
    }

    const yearJump = event.target.closest("[data-practice-year-jump]");
    if (yearJump) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        return true;
      }
      const targetYear = String(yearJump.dataset.practiceYearJump);
      if (String(practiceState.year) !== targetYear) {
        practiceSetYear(targetYear, { scrollToPanel: true });
        return true;
      }
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      savePracticeFilterState();
      practiceScrollToPanel();
      return true;
    }

    const examButton = event.target.closest("[data-practice-exam]");
    if (examButton) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        return true;
      }
      practiceSetExamType(examButton.dataset.practiceExam || "all");
      return true;
    }

    const yearButton = event.target.closest("[data-practice-year]");
    if (yearButton) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        return true;
      }
      const targetYear = yearButton.dataset.practiceYear === "all" ? "all" : String(yearButton.dataset.practiceYear);
      if (String(practiceState.year) !== targetYear) {
        practiceSetYear(targetYear);
        return true;
      }
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      return true;
    }

    const sessionButton = event.target.closest("[data-practice-session]");
    if (sessionButton) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        return true;
      }
      const targetSession = normalizePracticeSessionFilter(sessionButton.dataset.practiceSession);
      practiceState.session = practiceSessionAvailable(targetSession, practiceState.examType, practiceState.year)
        ? targetSession
        : "all";
      practiceSyncTopic();
      practiceRefreshTopicRow();
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      savePracticeFilterState();
      return true;
    }

    const subjectButton = event.target.closest("[data-practice-subject]");
    if (subjectButton) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        practiceSetMockSubject(subjectButton.dataset.practiceSubject);
        return true;
      }
      practiceState.subject = subjectButton.dataset.practiceSubject;
      practiceSyncTopic();
      practiceRefreshTopicRow();
      practiceResetCursor(practiceFilteredQuestions());
      practiceSyncFilterChips();
      practiceRefreshPastSearch(true);
      practiceRefreshSummary();
      practiceRefreshPanel(true);
      savePracticeFilterState();
      if (parseRoute().query.has("subject")) {
        try {
          window.history.replaceState(null, "", "#/past-exams?year=" + practiceState.year);
        } catch (error) {
          /* file:// 或舊瀏覽器可能不允許 replaceState；不影響本次篩選。 */
        }
      }
      return true;
    }

    const answersResetButton = event.target.closest("[data-practice-answers-reset]");
    if (answersResetButton) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        const questions = practiceMockCurrentQuestions();
        let cleared = 0;
        questions.forEach(function (question) {
          const key = practiceMockAnswerKey(question);
          if (practiceMockAnswers.delete(key)) {
            cleared += 1;
          }
          practiceMockRevealed.delete(key);
        });
        if (!cleared) {
          toast("目前沒有已答題目");
          return true;
        }
        savePracticeMockState();
        practiceState.selected = null;
        practiceState.revealed = false;
        practiceRefreshSidebarAnsweredState();
        practiceRefreshPanel(true);
        toast("已將 " + cleared + " 題回復為未答");
        return true;
      }
      if (!practiceAnswersCleared) {
        practiceClearedAnswerIds.clear();
        practiceState.answers.forEach(function (value, id) {
          practiceClearedAnswerIds.add(id);
        });
        if (!practiceClearedAnswerIds.size) {
          toast("目前沒有已答題目");
          return true;
        }
        practiceAnswersCleared = true;
        practiceState.answersOpen = false;
        practiceState.browseAll = false;
        practiceState.browseRevealed.clear();
        practiceState.selected = null;
        practiceState.revealed = false;
        practiceRefreshAnswersToggle();
        practiceRefreshSidebarAnsweredState();
        practiceRefreshPanel(true);
        toast("已將 " + practiceClearedAnswerIds.size + " 題回復為未答");
      } else {
        practiceAnswersCleared = false;
        practiceClearedAnswerIds.clear();
        practiceState.selected = null;
        practiceState.revealed = false;
        practiceLoadCurrent(practiceFilteredQuestions());
        practiceRefreshSidebarAnsweredState();
        practiceRefreshPanel(true);
        toast("已恢復先前的作答紀錄");
      }
      return true;
    }

    const editScopeButton = event.target.closest("[data-practice-edit-scope]");
    if (editScopeButton) {
      event.preventDefault();
      openPracticeScopeEditor();
      return true;
    }

    const modeButton = event.target.closest("[data-practice-mode]");
    if (modeButton) {
      event.preventDefault();
      practiceState.mode = modeButton.dataset.practiceMode;
      if (practiceState.mode === "practice") {
        practiceLoadCurrent(practiceFilteredQuestions());
      } else {
        practiceState.wrongOnly = false;
        practiceState.wrongPreviousIndex = null;
        renderPracticeSidebar();
      }
      practiceRefreshPanel();
      return true;
    }

    const scoreToggle = event.target.closest("[data-practice-score-toggle]");
    if (scoreToggle) {
      event.preventDefault();
      practiceState.scoreOpen = !practiceState.scoreOpen;
      practiceRefreshPanel(true);
      return true;
    }

    const wrongOpenButton = event.target.closest("[data-practice-wrong-open]");
    if (wrongOpenButton) {
      event.preventDefault();
      practiceOpenWrongOnly();
      return true;
    }

    const wrongCloseButton = event.target.closest("[data-practice-wrong-close]");
    if (wrongCloseButton) {
      event.preventDefault();
      practiceCloseWrongOnly();
      return true;
    }

    const optionButton = event.target.closest("[data-practice-option]");
    if (optionButton) {
      event.preventDefault();
      if (!practiceState.revealed || practiceState.wrongOnly) {
        const letter = optionButton.dataset.practiceOption;
        const question = practiceFilteredQuestions()[practiceState.index];
        practiceState.selected = letter;
        if (question) {
          practiceRecordAnswer(question, letter);
        }
        practiceRefreshPanel();
      }
      return true;
    }

    const collapseButton = event.target.closest("[data-practice-collapse]");
    if (collapseButton) {
      event.preventDefault();
      practiceState.revealed = false;
      practiceRefreshPanel(true);
      return true;
    }

    const submitButton = event.target.closest("[data-practice-submit]");
    if (submitButton) {
      event.preventDefault();
      const questions = practiceFilteredQuestions();
      const question = questions[practiceState.index];
      const reveal = function () {
        if (question) {
          if (practiceState.selected) {
            if (practiceState.mock && practiceState.mock.active) {
              const key = practiceMockAnswerKey(question);
              practiceMockAnswers.set(key, practiceState.selected);
              practiceMockRevealed.add(key);
              savePracticeMockState();
            } else {
              practiceState.answers.set(question.id, practiceState.selected);
              practiceClearedAnswerIds.delete(question.id);
              savePracticeAnswers();
            }
          }
          practiceState.revealed = true;
          practiceRefreshSidebarAnsweredState();
          practiceRefreshPanel();
        }
      };
      if (question && !window.PAST_EXAM_EXPLANATIONS) {
        submitButton.disabled = true;
        toast("解析載入中…");
        ensurePastExamExplanations().then(reveal).catch(function () {
          submitButton.disabled = false;
          toast("解析載入失敗，先顯示基本答案。");
          reveal();
        });
      } else {
        reveal();
      }
      return true;
    }

    const nextButton = event.target.closest("[data-practice-next]");
    if (nextButton) {
      event.preventDefault();
      practiceStepQuestion(1);
      return true;
    }

    const prevButton = event.target.closest("[data-practice-prev]");
    if (prevButton) {
      event.preventDefault();
      practiceStepQuestion(-1);
      return true;
    }

    const retryButton = event.target.closest("[data-practice-retry]");
    if (retryButton) {
      event.preventDefault();
      const question = practiceFilteredQuestions()[practiceState.index];
      if (question) {
        if (practiceState.mock && practiceState.mock.active) {
          const key = practiceMockAnswerKey(question);
          practiceMockAnswers.delete(key);
          practiceMockRevealed.delete(key);
          savePracticeMockState();
        } else {
          practiceState.answers.delete(question.id);
          practiceClearedAnswerIds.delete(question.id);
          savePracticeAnswers();
        }
        practiceState.selected = null;
        practiceState.revealed = false;
        practiceRefreshSidebarAnsweredState();
        practiceRefreshPanel();
      }
      return true;
    }

    const restartButton = event.target.closest("[data-practice-restart]");
    if (restartButton) {
      event.preventDefault();
      practiceState.index = 0;
      practiceLoadCurrent(practiceFilteredQuestions());
      practiceRefreshPanel();
      return true;
    }

    const revealButton = event.target.closest("[data-practice-reveal]");
    if (revealButton) {
      event.preventDefault();
      const id = revealButton.dataset.practiceReveal;
      const revealQuestion = practiceQuestions.find(function (candidate) {
        return candidate.id === id;
      });
      const reveal = function () {
        practiceState.browseRevealed.add(id);
        practiceRefreshBrowseCard(id);
      };
      if (practiceState.browseRevealed.has(id)) {
        practiceState.browseRevealed.delete(id);
        practiceRefreshBrowseCard(id);
      } else if (!window.PAST_EXAM_EXPLANATIONS) {
        revealButton.disabled = true;
        toast("解析載入中…");
        ensurePastExamExplanations().then(reveal).catch(function () {
          revealButton.disabled = false;
          toast("解析載入失敗，先顯示基本答案。");
          reveal();
        });
      } else {
        reveal();
      }
      return true;
    }

    const loadExplanationsButton = event.target.closest("[data-practice-load-explanations]");
    if (loadExplanationsButton) {
      event.preventDefault();
      loadExplanationsButton.disabled = true;
      toast("解析載入中…");
      ensurePastExamExplanations().then(function () {
        practiceRefreshPanel(true);
      }).catch(function () {
        loadExplanationsButton.disabled = false;
        toast("解析載入失敗，請稍後再試。");
      });
      return true;
    }

    const answersToggle = event.target.closest("[data-practice-answers-toggle]");
    if (answersToggle) {
      event.preventDefault();
      practiceToggleAnswers();
      return true;
    }

    const browseAllButton = event.target.closest("[data-practice-browse-all]");
    if (browseAllButton) {
      event.preventDefault();
      practiceToggleAnswers();
      return true;
    }

    const pageButton = event.target.closest("[data-practice-page]");
    if (pageButton) {
      event.preventDefault();
      const questions = practiceFilteredQuestions();
      const pageCount = Math.max(1, Math.ceil(questions.length / 20));
      if (pageButton.dataset.practicePage === "prev" && practiceState.browsePage > 0) {
        practiceState.browsePage -= 1;
      } else if (pageButton.dataset.practicePage === "next" && practiceState.browsePage < pageCount - 1) {
        practiceState.browsePage += 1;
      }
      practiceRefreshPanel();
      practiceScrollToPanel();
      return true;
    }

    const startButton = event.target.closest("[data-practice-start]");
    if (startButton) {
      event.preventDefault();
      practiceState.mode = "practice";
      practiceState.wrongOnly = false;
      practiceState.wrongPreviousIndex = null;
      const questions = practiceFilteredQuestions();
      if (!questions.length) {
        return true;
      }
      const firstUnanswered = questions.findIndex(function (question) {
        return !practiceVisibleAnswer(question);
      });
      practiceState.index = firstUnanswered >= 0 ? firstUnanswered : 0;
      practiceLoadCurrent(questions);
      practiceRefreshPanel();
      practiceScrollToPanel();
      return true;
    }

    const clearButton = event.target.closest("[data-practice-clear]");
    if (clearButton) {
      event.preventDefault();
      if (practiceState.mock && practiceState.mock.active) {
        practiceExitMockMode();
        return true;
      }
      practiceState.subject = "all";
      practiceState.topic = "";
      pastFuzzyQuery = "";
      practiceState.fuzzyQuery = "";
      practiceRefreshJumpbar();
      pastFuzzyState.pending = false;
      pastFuzzyState.results = [];
      pastFuzzyState.total = 0;
      pastFuzzyState.generation += 1;
      renderPracticeSidebar();
      if (practiceState.year !== "all") {
        practiceSetYear("all");
      } else {
        practiceRefreshTopicRow();
        practiceResetCursor(practiceFilteredQuestions());
        practiceSyncFilterChips();
        practiceRefreshPastSearch(true);
        practiceRefreshSummary();
        practiceRefreshPanel(true);
        savePracticeFilterState();
      }
      return true;
    }

    return false;
  }

  function handleWrittenSearchInput(event) {
    if (!document.getElementById("written-search-layout")) {
      return false;
    }
    const input = event.target.closest("[data-written-search-input]");
    if (!input) {
      return false;
    }
    const hadQuery = Boolean(writtenFuzzyQuery.trim());
    writtenFuzzyQuery = input.value;
    const clear = document.querySelector("[data-written-search-clear]");
    if (clear) {
      clear.hidden = !writtenFuzzyQuery;
    }
    if (hadQuery !== Boolean(writtenFuzzyQuery.trim())) {
      writtenRefreshJumpbar();
    }
    writtenFuzzyState.pending = Boolean(writtenFuzzyQuery.trim());
    writtenFuzzyState.results = [];
    writtenFuzzyState.total = 0;
    renderWrittenSidebar();
    if (writtenFuzzyQuery.trim()) {
      writtenRefreshSearch(false);
    }
    return true;
  }

  function handlePastSearchInput(event) {
    if (!practiceState) {
      return false;
    }
    const input = event.target.closest("[data-past-search-input]");
    if (!input) {
      return false;
    }
    const hadQuery = Boolean(pastFuzzyQuery.trim());
    pastFuzzyQuery = input.value;
    practiceState.fuzzyQuery = pastFuzzyQuery;
    if (pastFuzzyQuery.trim()) {
      if (practiceState.wrongOnly) {
        practiceState.index = 0;
      }
      practiceState.wrongOnly = false;
      practiceState.wrongPreviousIndex = null;
    }
    const clear = document.querySelector("[data-past-search-clear]");
    if (clear) {
      clear.hidden = !pastFuzzyQuery;
    }
    if (hadQuery !== Boolean(pastFuzzyQuery.trim())) {
      practiceRefreshJumpbar();
    } else {
      practiceRefreshSummary();
    }
    pastFuzzyState.pending = Boolean(pastFuzzyQuery.trim());
    pastFuzzyState.results = [];
    pastFuzzyState.total = 0;
    renderPracticeSidebar();
    if (pastFuzzyQuery.trim()) {
      schedulePastFuzzySearch(false);
    }
    return true;
  }

  const homeFaqs = [
    {
      question: "這個網站適合誰？",
      answer: "適合準備證券投資分析人員與期貨交易分析人員考試的考生，以及需要快速複習證券四科與期貨三科的人。"
    },
    {
      question: "網站包含哪些科目與章節？",
      answer: "七科共 125 章、298 個學習單元、2,356 張名詞卡：總體經濟學 14 章、投資學 16 章、會計學 23 章、證券法規 21 章、期貨法規 20 章、風險管理 13 章、期貨與選擇權 18 章。"
    },
    {
      question: "有考古題與完整解答嗎？",
      answer: "有。收錄證券投資分析人員 107–115 年 30 次、3,836 題選擇題，以及期貨交易分析人員 105–115 年 34 次、3,563 題選擇題；合計 7,399 題，並含 666 題計算／申論題。選擇題均提供官方答案對照與逐選項參考解析（本站整理，非官方）。"
    },
    {
      question: "公式與法規如何呈現？",
      answer: "公式以本地 KaTeX 排版；法規收錄 15 部、1,507 條官方條文，並在資料來源頁列出官方連結、版本與查核日期。"
    },
    {
      question: "可以離線或用手機閱讀嗎？",
      answer: "可以。本站是靜態 HTML，支援手機與 file:// 直接開啟；練習紀錄只存在瀏覽器的 localStorage。"
    },
    {
      question: "內容是最新的嗎？",
      answer: "內容更新至 2026-10-24；考試範圍、法規與時事數據仍應以主管機關及官方公告為準。"
    }
  ];

  function renderHome() {
    const forecastCounts = forecastData.meta && forecastData.meta.counts ? forecastData.meta.counts : {};
    const forecastSeries = Number(forecastCounts.series) || (Array.isArray(forecastData.questions) ? forecastData.questions.length : 97);
    const forecastParts = Number(forecastCounts.parts) || 118;
    const foundationSubjects = content.subjects.filter(function (subject) {
      return subject.kind === "foundation";
    });
    const securitiesSubjects = content.subjects.filter(function (subject) {
      return String(subject.id).indexOf("futures-") !== 0 && subject.kind !== "foundation";
    });
    const futuresSubjects = content.subjects.filter(function (subject) {
      return String(subject.id).indexOf("futures-") === 0;
    });
    return [
      '<div class="page">',
      '  <section class="hero">',
      '    <div class="hero-grid">',
      '      <div class="hero-copy">',
      '        <p class="eyebrow">證券四科 × 期貨三科 · 考試備考</p>',
      "        <h1>把 <em>證券四科</em><br>與 <em>期貨三科</em><br>變成考試地圖。</h1>",
      '        <p class="lede">' + escapeHtml(content.meta.description) + "</p>",
      '        <div class="hero-actions">',
      '          <a class="btn btn-primary" href="#/subject/macro">前往總體經濟</a>',
      '          <a class="btn" href="#/subject/investment">前往投資學</a>',
      '          <a class="btn" href="#/subject/accounting">前往會計學</a>',
      '          <a class="btn" href="#/subject/law">前往證券法規</a>',
      '          <a class="btn" href="#/subject/statistics">前往統計學</a>',
      '          <a class="btn" href="#/subject/futures-law">前往期貨三科</a>',
      "        </div>",
      "      </div>",
      '      <div class="hero-aside">',
      '        <div class="exam-card">',
      '          <p class="eyebrow">考試資訊</p>',
      "          <h2>" + escapeHtml(content.meta.examName) + "</h2>",
      "          <p>以章節為骨架，將名詞、公式與考試重點壓縮成可以反覆複習的筆記。</p>",
      '          <ul class="exam-meta">',
      "            <li><span>主要科目</span><strong>" + escapeHtml(content.meta.subjectsLabel) + "</strong></li>",
      "            <li><span>章節範圍</span><strong>" + allChapters.length + " 章 / " + totalSections + " 個學習單元</strong></li>",
      "            <li><span>內容來源</span><strong>臺灣官方 + 繁體中文資料</strong></li>",
      "            <li><span>更新日期</span><strong>" + escapeHtml(content.meta.updated) + "</strong></li>",
      "          </ul>",
      "        </div>",
      "      </div>",
      "    </div>",
      '    <div class="hero-stats">',
      '      <div class="stat"><strong>' + content.subjects.length + "</strong><span>主要科目</span></div>",
      '      <div class="stat"><strong>' + allChapters.length + "</strong><span>章節</span></div>",
      '      <div class="stat"><strong>' + totalSections + "</strong><span>學習單元</span></div>",
      '      <div class="stat"><strong>' + totalTerms + "</strong><span>名詞卡</span></div>",
      "    </div>",
      "  </section>",
      foundationSubjects.length
        ? [
            '  <section class="home-section">',
            '    <div class="section-heading">',
            "      <div>",
            '        <p class="eyebrow">共同基礎</p>',
            "        <h2>統計學，先把投資與總經的數學語言補齊</h2>",
            "        <p>從資料描述、機率、抽樣推論、相關與迴歸，到 VaR 與績效評估。統計學是第 8 個學習科目，也是投資學、總體經濟與風險管理共用的知識底層；讀完一個概念，可以直接連到相關考古題。</p>",
            "      </div>",
            "    </div>",
            '    <div class="subject-grid">' + foundationSubjects.map(renderSubjectCard).join("") + "</div>",
            "  </section>"
          ].join("")
        : "",
      '  <section class="home-section">',
      '    <div class="section-heading">',
      "      <div>",
      '        <p class="eyebrow">證券投資分析人員</p>',
      "        <h2>證券四科，一條準備主線</h2>",
      "        <p>先建立總體框架，再進入投資學的金融體系、商品與分析工具，用會計學的分錄與報表把數字落回企業，最後用證券法規補足市場實務與自律規範；四科交會的地方，往往就是考題所在。</p>",
      "      </div>",
      "    </div>",
      '    <div class="subject-grid">' + securitiesSubjects.map(renderSubjectCard).join("") + "</div>",
      "  </section>",
      '  <section class="home-section">',
      '    <div class="section-heading">',
      "      <div>",
      '        <p class="eyebrow">期貨交易分析人員</p>',
      "        <h2>期貨三科，補齊法規、風險與衍生性商品</h2>",
      "        <p>期貨法規與自律規範建立法規架構；衍生性商品之風險管理訓練 VaR、壓力測試與避險思維；期貨、選擇權與其他衍生性商品則整理訂價、策略與主要商品。三科都附 105–115 年歷屆選擇題。</p>",
      "      </div>",
      "    </div>",
      '    <div class="subject-grid">' + futuresSubjects.map(renderSubjectCard).join("") + "</div>",
      "  </section>",
      '  <section class="home-section">',
      '    <div class="home-cta-grid">',
      '      <a class="subject-written-cta" href="#/past-exams">',
      '        <div>',
      '          <p class="eyebrow">歷屆試題</p>',
      '          <strong>用考古題練習庫檢查吸收程度</strong>',
      "          <span>收錄證券四科 3,836 題與期貨三科 3,563 題選擇題，可依考試、年度與科目篩選；先作答再看答案，練習紀錄只存在你的瀏覽器。</span>",
      '          <span class="subject-written-cta-note">7 科 · 11 個年度 · 64 個場次</span>',
      "        </div>",
      '        <span class="subject-written-cta-arrow">開始練考古題 →</span>',
      "      </a>",
      '      <a class="subject-written-cta" href="#/question-groups">',
      '        <div>',
      '          <p class="eyebrow">題組解析</p>',
      '          <strong>把考古題依章節與出題概念分組</strong>',
      "          <span>7 科 8,065 題依章節與概念整理成題組；選擇題與計算題分開列出，可展開題目、解答與公式，並手動調整分類。</span>",
      '          <span class="subject-written-cta-note">7 科 · 8,065 題 · 選擇題與計算題</span>',
      "        </div>",
      '        <span class="subject-written-cta-arrow">查看題組解析 →</span>',
      "      </a>",
      "    </div>",
      "  </section>",
      '  <section class="home-section">',
      '    <div class="section-heading">',
      "      <div>",
      '        <p class="eyebrow">學習流程</p>',
      "        <h2>怎麼用這個網站準備</h2>",
      "        <p>不要從第一頁硬背；先看地圖，再用名詞與考點收斂。</p>",
      "      </div>",
      "    </div>",
      '    <div class="howto">' + content.studySteps.map(function (step, index) {
        return [
          '<article class="step-card">',
          '  <span class="step-number">' + (index + 1) + "</span>",
          "  <h3>" + escapeHtml(step.title) + "</h3>",
          "  <p>" + escapeHtml(step.text) + "</p>",
          "</article>"
        ].join("");
      }).join("") + "</div>",
      "  </section>",
      '  <section class="home-section" id="faq">',
      '    <div class="section-heading">',
      "      <div>",
      '        <p class="eyebrow">常見問題</p>',
      "        <h2>關於這個備考站</h2>",
      "        <p>考試範圍、內容來源、考古題與使用方式。</p>",
      "      </div>",
      "    </div>",
      '    <div class="home-faq">' + homeFaqs.map(function (faq) {
        return [
          "<details>",
          "  <summary>" + escapeHtml(faq.question) + "</summary>",
          "  <p>" + escapeHtml(faq.answer) + "</p>",
          "</details>"
        ].join("");
      }).join("") + "</div>",
      "  </section>",
      '  <section class="home-section">',
      '    <div class="notice">',
      "      <strong>公式與內容校對：</strong>" + escapeHtml(content.meta.formulaNote) + ' <a href="#/sources">查看資料來源</a>',
      "    </div>",
      "  </section>",
      "</div>"
    ].join("");
  }

  function renderMacroExamDistribution() {
    const subject = getSubject("macro");
    const practice = pastExamStats && pastExamStats.practice ? pastExamStats.practice : null;
    const total = practice && practice.subjects ? Number(practice.subjects.macro) || 0 : 0;
    if (!subject || !total || !practice.chapters) {
      return "";
    }
    const rows = subject.chapters.map(function (chapter) {
      const count = Number(practice.chapters[chapter.id] && practice.chapters[chapter.id].count) || 0;
      return {
        chapter: chapter,
        count: count,
        percent: total ? (count / total) * 100 : 0
      };
    });
    const sorted = rows.slice().sort(function (a, b) { return b.count - a.count; });
    const top = sorted[0];
    const bottom = sorted[sorted.length - 1];
    return [
      '<section class="macro-exam-distribution" aria-labelledby="macro-exam-distribution-title">',
      '  <div class="section-heading">',
      '    <div>',
      '      <p class="eyebrow">考古題章節分布 · 107–115</p>',
      '      <h2 id="macro-exam-distribution-title">總體經濟 ' + total + " 題主要出處</h2>",
      '      <p>每題依主要命題概念歸入一章，百分比以 ' + total + " 題選擇題為分母；跨章題目不再重複計入。</p>",
      "    </div>",
      '    <span class="macro-exam-distribution-total">' + total + " 題</span>",
      "  </div>",
      '  <div class="macro-exam-distribution-list">',
      rows.map(function (row) {
        return [
          '<a class="macro-exam-distribution-row" href="#/chapter/' + escapeHtml(row.chapter.id) + '">',
          '  <span class="macro-exam-distribution-name"><span class="macro-exam-distribution-num">' + padNumber(row.chapter.number) + "</span>" + escapeHtml(row.chapter.title) + "</span>",
          '  <span class="macro-exam-distribution-bar" aria-hidden="true"><i style="width:' + row.percent.toFixed(1) + '%"></i></span>',
          '  <span class="macro-exam-distribution-count">' + row.count + " 題</span>",
          '  <span class="macro-exam-distribution-percent">' + row.percent.toFixed(1) + "%</span>",
          "</a>"
        ].join("");
      }).join(""),
      "  </div>",
      '  <p class="macro-exam-distribution-note">比例最高為第 ' + padNumber(top.chapter.number) + " 章「" + escapeHtml(top.chapter.title) + "」" + top.count + " 題（" + top.percent.toFixed(1) + "%）；最低為第 " + padNumber(bottom.chapter.number) + " 章「" + escapeHtml(bottom.chapter.title) + "」" + bottom.count + " 題（" + bottom.percent.toFixed(1) + "%）。</p>",
      "</section>"
    ].join("");
  }

  function subjectQuickHomeLabel(subject) {
    return {
      macro: "總體經濟學首頁",
      investment: "投資學首頁",
      accounting: "會計學首頁",
      law: "證券法規首頁"
    }[subject.id] || subject.name + "首頁";
  }

  function renderSubjectQuickNav(subject, activeChapterId, activeSpecial, activeFormula) {
    const specialActive = Boolean(activeSpecial);
    const formulaActive = Boolean(activeFormula);
    const homeActive = !activeChapterId && !specialActive && !formulaActive;
    const specialLink = subject.id === "macro"
      ? '<a class="subject-quick-nav-num' + (specialActive ? " is-active" : "") + '" href="#/macro/special" data-tooltip="第 15 章 總體經濟特殊情形圖解（補充）" aria-label="第 15 章 總體經濟特殊情形圖解（補充）"' + (specialActive ? ' aria-current="page"' : "") + ">15</a>"
      : "";
    const formulaHref = subject.id === "macro"
      ? "#/macro/formulas"
      : subject.id === "investment"
        ? "#/investment/chapter-formulas"
        : subject.id === "statistics"
          ? "#/statistics/formulas"
          : "";
    const formulaLabel = subject.name + "公式專區";
    const formulaLink = formulaHref
      ? '<a class="subject-quick-nav-formula' + (formulaActive ? " is-active" : "") + '" href="' + formulaHref + '" data-tooltip="' + escapeHtml(formulaLabel) + '" aria-label="' + escapeHtml(formulaLabel) + '"' + (formulaActive ? ' aria-current="page"' : "") + ">公式專區</a>"
      : "";
    return [
      '<nav class="subject-quick-nav" aria-label="快速切換章節">',
      '  <div class="subject-quick-nav-list">',
      '    <a class="subject-quick-nav-home' + (homeActive ? " is-active" : "") + '" href="#/subject/' + escapeHtml(subject.id) + '"' + (homeActive ? ' aria-current="page"' : "") + ">" + escapeHtml(subjectQuickHomeLabel(subject)) + "</a>",
      subject.chapters.map(function (chapter) {
        const label = "第 " + chapter.number + " 章 " + chapter.title;
        const active = chapter.id === activeChapterId;
        return '<a class="subject-quick-nav-num' + (active ? " is-active" : "") + '" href="#/chapter/' + escapeHtml(chapter.id) + '" data-tooltip="' + escapeHtml(label) + '" aria-label="' + escapeHtml(label) + '"' + (active ? ' aria-current="page"' : "") + ">" + padNumber(chapter.number) + "</a>";
      }).join(""),
      specialLink,
      formulaLink,
      "  </div>",
      "</nav>"
    ].join("");
  }

  function macroSpecialAxesLabel(group, caseEntry) {
    const override = caseEntry[7];
    if (override) {
      return override;
    }
    const axes = group[1] || "";
    return /^無座標軸/.test(axes) ? axes : "軸 " + axes;
  }

  function macroSpecialGroupNote(group) {
    const axes = group[1] || "";
    const description = group[2] || "";
    if (!axes) {
      return description;
    }
    return /^無座標軸/.test(axes) ? axes + "：" + description : "座標軸 " + axes + "：" + description;
  }

  function macroSpecialSvg(caseEntry) {
    const commands = Array.isArray(caseEntry[6]) ? caseEntry[6] : [];
    const vertical = caseEntry[4];
    const horizontal = caseEntry[5];
    const parts = [];
    if (vertical !== null) {
      parts.push('<path class="macro-special-axis" d="M40 50V200H290"/>');
      if (vertical) {
        parts.push('<text x="34" y="58" text-anchor="end">' + escapeHtml(vertical) + "</text>");
      }
      parts.push('<text x="290" y="216" text-anchor="end">' + escapeHtml(horizontal || "") + "</text>");
    }
    const classMap = {
      B: "macro-special-line macro-special-demand",
      R: "macro-special-line macro-special-supply",
      G: "macro-special-line macro-special-green",
      A: "macro-special-line macro-special-gold macro-special-thick",
      b: "macro-special-line macro-special-demand macro-special-dashed",
      r: "macro-special-line macro-special-supply macro-special-dashed",
      k: "macro-special-line macro-special-axis macro-special-dashed",
      K: "macro-special-line macro-special-axis"
    };
    commands.forEach(function (command) {
      if (!command) {
        return;
      }
      const code = command[0];
      if (code === "w") {
        parts.push('<path class="macro-special-arrow-path" marker-end="url(#macro-special-arrow)" d="' + escapeHtml(command.slice(2)) + '"/>');
        return;
      }
      if (classMap[code]) {
        parts.push('<path class="' + classMap[code] + '" d="' + escapeHtml(command.slice(2)) + '"/>');
        return;
      }
      const match = command.match(/^(\S) (-?\d+) (-?\d+) ?(.*)$/);
      if (!match) {
        return;
      }
      const x = match[2];
      const y = match[3];
      const text = match[4];
      if (code === "o" || code === "h") {
        parts.push('<circle class="macro-special-' + (code === "o" ? "point" : "hollow") + '" cx="' + x + '" cy="' + y + '" r="4"/>');
        return;
      }
      const anchor = code === "e" ? ' text-anchor="end"' : (code === "c" || code === "C" ? ' text-anchor="middle"' : "");
      const className = code === "T" || code === "C" ? ' class="macro-special-th"' : "";
      parts.push('<text x="' + x + '" y="' + y + '"' + anchor + className + ">" + escapeHtml(text) + "</text>");
    });
    return parts.join("");
  }

  // 原圖 viewBox 為 350×190；外擴 25% 後，原圖約占新畫布的 80%。
  const MACRO_SPECIAL_VIEWBOX = "-63.75 16.25 437.5 237.5";

  function renderMacroSpecialCases(options) {
    const groups = Array.isArray(window.MACRO_SPECIAL_GROUPS) ? window.MACRO_SPECIAL_GROUPS : [];
    const cases = Array.isArray(window.MACRO_SPECIAL_CASES) ? window.MACRO_SPECIAL_CASES : [];
    if (!groups.length || !cases.length) {
      return "";
    }
    const headingTag = options && options.headingTag === "h1" ? "h1" : "h2";
    let number = 0;
    const tableRows = [];
    const groupMarkup = groups.map(function (group, groupIndex) {
      const groupCases = cases.filter(function (entry) {
        return Number(entry[0]) === groupIndex;
      });
      if (!groupCases.length) {
        return "";
      }
      const cards = groupCases.map(function (entry) {
        number += 1;
        const current = number;
        const axesLabel = macroSpecialAxesLabel(group, entry);
        tableRows.push([
          "<tr>",
          "  <td>" + current + "</td>",
          "  <td>" + escapeHtml(entry[1]) + "</td>",
          "  <td>" + escapeHtml(group[0]) + "</td>",
          "  <td>" + escapeHtml(axesLabel) + "</td>",
          "  <td>" + escapeHtml(entry[2]) + "</td>",
          "  <td>" + escapeHtml(entry[3]) + "</td>",
          "</tr>"
        ].join(""));
        const facts = [
          ["特殊情形", entry[1]],
          ["使用模型（年代）", group[0]],
          ["座標軸（橫, 縱）", axesLabel],
          ["圖形特徵", entry[2]],
          ["政策含意", entry[3]]
        ].map(function (fact) {
          return '<div class="macro-special-fact"><dt>' + escapeHtml(fact[0]) + "</dt><dd>" + escapeHtml(fact[1]) + "</dd></div>";
        }).join("");
        return [
          '<figure class="macro-special-row">',
          '  <figcaption><b>' + current + ". " + escapeHtml(entry[1]) + "</b><span>" + escapeHtml(group[0]) + " · " + escapeHtml(axesLabel) + "</span></figcaption>",
          '  <svg class="macro-special-svg" viewBox="' + MACRO_SPECIAL_VIEWBOX + '" role="img" aria-label="' + escapeHtml(entry[1]) + '">' + macroSpecialSvg(entry) + "</svg>",
          '  <dl class="macro-special-facts">' + facts + "</dl>",
          "</figure>"
        ].join("");
      }).join("");
      return [
        '<section class="macro-special-group">',
        "  <h3>第 " + (groupIndex + 1) + " 組　" + escapeHtml(group[0]) + "</h3>",
        '  <p class="macro-special-group-note">' + escapeHtml(macroSpecialGroupNote(group)) + "</p>",
        '  <div class="macro-special-list">' + cards + "</div>",
        "</section>"
      ].join("");
    }).join("");
    return [
      '<section class="macro-special" id="macro-special" aria-labelledby="macro-special-heading">',
      '  <div class="macro-special-head">',
      "    <div>",
      '      <p class="eyebrow">總體經濟 · 特殊情形</p>',
      "      <" + headingTag + ' id="macro-special-heading">總體經濟特殊情形圖解</' + headingTag + ">",
      "      <p>" + cases.length + " 張圖、" + groups.length + " 個模型組別，依模型提出年代排序。實線＝原曲線，虛線＝政策或衝擊後，實心點＝均衡點；主色＝需求面，暖色＝供給面。匯率 e 的方向因模型而異，以各圖縱軸標示為準。</p>",
      "    </div>",
      '    <span class="macro-special-count">' + cases.length + " 張圖 · " + groups.length + " 組</span>",
      "  </div>",
      '  <svg class="macro-special-defs" width="0" height="0" aria-hidden="true"><defs><marker id="macro-special-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path class="macro-special-arrow-head" d="M2 1L8 5L2 9"/></marker></defs></svg>',
      groupMarkup,
      '  <h3 class="macro-special-table-title">對照總表</h3>',
      '  <div class="macro-special-table-wrap" role="region" aria-label="總體經濟特殊情形對照總表" tabindex="0">',
      '    <table class="macro-special-table">',
      '      <thead><tr><th scope="col">#</th><th scope="col">特殊情形</th><th scope="col">使用模型（年代）</th><th scope="col">座標軸（橫, 縱）</th><th scope="col">圖形特徵</th><th scope="col">政策含意</th></tr></thead>',
      "      <tbody>" + tableRows.join("") + "</tbody>",
      "    </table>",
      "  </div>",
      "</section>"
    ].join("");
  }

  function renderMacroSpecialPage() {
    const subject = getSubject("macro");
    return [
      '<div class="page subject-macro macro-special-page">',
      subject ? renderSubjectQuickNav(subject, null, true) : "",
      renderMacroSpecialCases({ headingTag: "h1" }),
      '  <div class="chapter-actions">',
      '    <a class="btn" href="#/subject/macro">← 回總體經濟學</a>',
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderSubject(subject) {
    const unitLabel = subjectUnitLabel(subject, true);
    const partGroups = subject.parts
      ? subject.parts.map(function (part) {
          return {
            number: part.number,
            title: part.title,
            page: part.page,
            chapters: subject.chapters.filter(function (chapter) {
              return chapter.part === part.number;
            })
          };
        })
      : [{ number: null, title: "", page: "", chapters: subject.chapters }];

    const partMarkup = partGroups.map(function (group) {
      return [
        '<section class="part-block">',
        group.title
          ? '<div class="part-heading"><div><h2>' + escapeHtml(group.title) + "</h2></div>" + (group.page ? '<span class="part-page">' + escapeHtml(group.page) + "</span>" : "") + "</div>"
          : "",
        '  <div class="chapter-list">' + group.chapters.map(function (chapter) {
          return renderChapterRow(chapter, subject);
        }).join("") + "</div>",
        "</section>"
      ].join("");
    }).join("");

    return [
      '<div class="page ' + escapeHtml(subject.colorClass) + '">',
      renderSubjectQuickNav(subject),
      '  <section class="subject-hero">',
      "    <div>",
      '      <p class="eyebrow">' + escapeHtml(subject.name) + " · " + subject.chapters.length + " 章</p>",
      "      <h1>" + escapeHtml(subject.name) + "</h1>",
      '      <p class="lede">' + renderInlineMath(subject.description) + "</p>",
      "    </div>",
      '    <div class="subject-hero-panel">',
      renderProgress(subject),
      "      <p>完成章節會自動保存在此瀏覽器；不需要登入，也不會上傳。</p>",
      '      <div class="subject-mini-stats">',
      "        <div><strong>" + subject.chapters.length + "</strong><span>章</span></div>",
      "        <div><strong>" + subjectSections(subject) + "</strong><span>" + unitLabel + "</span></div>",
      "        <div><strong>" + subjectTerms(subject) + "</strong><span>名詞卡</span></div>",
      "      </div>",
      "    </div>",
      "  </section>",
      renderSubjectExamSourceBlock(subject),
      subject.id === "macro"
        ? '<div class="subject-cta-grid">' + renderModelAtlasCard(subject) + renderMacroEvolutionCta() + renderNobelCta() + renderMacroSpecialCta() + "</div>"
        : "",
      subject.id === "macro" ? renderMacroExamDistribution() : "",
      subject.id === "investment" ? renderInvestmentFormulasCard() : "",
      subject.id === "investment" ? renderInvestmentTechnicalCard() : "",
      subject.id === "statistics" ? renderStatisticsFormulasCard() : "",
      subject.id === "statistics" ? renderStatisticsPracticeCard() : "",
      subject.id === "statistics" ? renderStatisticsCoverageCard() : "",
      subject.id === "accounting" ? '<div class="notice"><strong>IFRS 版本查核：</strong>2026 年考試仍請以金管會當年度認可之 IFRS 正體中文版為準。IASB 發布之 IFRS 18「財務報表之表達與揭露」自 2027-01-01 起適用；金管會規劃臺灣公開發行公司於 117 會計年度（2028 年）接軌，符合條件者可於認可後提前適用。IFRS 19 自 2027-01-01 起適用，屬符合條件子公司之減少揭露選項。本章節以現行教材與 IFRS 9／15／16／10 等為主，考前請再核對 <a href="https://www.sfb.gov.tw/ch/home.jsp?id=931&amp;parentpath=0%2C2%2C929" target="_blank" rel="noopener noreferrer">金管會 IFRS 推動情形</a>。</div>' : "",
      '  <div class="subject-parts">' + partMarkup + "</div>",
      subject.note
        ? '  <div class="notice"><strong>目錄說明：</strong>' + escapeHtml(subject.note) + "</div>"
        : "",
      '  <div class="notice">',
      "    <strong>提示：</strong>若某章的名詞或公式與你手上的教材不同，先確認版本與定義，再以主管機關公告或正式教材為準。",
      "  </div>",
      "</div>"
    ].join("");
  }

  function mermaidLabEntries() {
    const source = window.MERMAID_DIAGRAMS || {};
    return Object.keys(source).map(function (key) {
      return source[key];
    }).filter(function (entry) {
      return entry && diagrams[entry.key];
    }).sort(function (a, b) {
      return (Number(a.order) || 0) - (Number(b.order) || 0);
    });
  }

  function renderMermaidLab() {
    const entries = mermaidLabEntries();
    if (!entries.length) {
      return renderNotFound();
    }

    const existingCount = entries.filter(function (entry) { return !entry.createDiagram; }).length;
    const newCount = entries.filter(function (entry) { return entry.createDiagram; }).length;
    const index = entries.map(function (entry) {
      return '<a href="#/lab/mermaid?diagram=' + encodeURIComponent(entry.slug) + '">' +
        escapeHtml(entry.shortTitle || entry.key) + "</a>";
    }).join("");

    function renderLabCard(entry) {
      const diagram = diagrams[entry.key];
      const subject = getSubject(entry.subject);
      const chapter = getChapter(entry.chapterId);
      return [
        '<article class="mermaid-lab-card" id="mermaid-' + escapeHtml(entry.slug) + '">',
        '  <div class="mermaid-lab-card-head">',
        "    <div>",
        '      <p class="eyebrow">' + escapeHtml(subject ? subject.name : entry.subjectName) + " · " + escapeHtml(entry.chapterTitle || entry.chapterId) + "</p>",
        "      <h2>" + escapeHtml(entry.shortTitle || entry.title || entry.key) + "</h2>",
        "    </div>",
        '    <div class="mermaid-lab-card-meta">',
        "      <span>" + escapeHtml(entry.sectionTitle || "") + "</span>",
        chapter ? '<a class="text-link" href="#/chapter/' + escapeHtml(chapter.id) + "?section=" + (Number(entry.section) + 1) + '">回原章節 →</a>' : "",
        "    </div>",
        "  </div>",
        renderDiagram(Object.assign({}, diagram, { mermaid: entry })),
        "</article>"
      ].join("");
    }

    const subjectOrder = ["macro", "accounting", "investment"];
    const groups = subjectOrder.map(function (subjectId) {
      const subject = getSubject(subjectId);
      const groupEntries = entries.filter(function (entry) { return entry.subject === subjectId; });
      if (!groupEntries.length) return "";
      return [
        '<section class="mermaid-lab-group" aria-labelledby="mermaid-group-' + escapeHtml(subjectId) + '">',
        '  <div class="mermaid-lab-group-head">',
        '    <h2 id="mermaid-group-' + escapeHtml(subjectId) + '">' + escapeHtml(subject ? subject.name : subjectId) + "</h2>",
        "    <span>" + groupEntries.length + " 張</span>",
        "  </div>",
        '  <div class="mermaid-lab-list">' + groupEntries.map(renderLabCard).join("") + "</div>",
        "</section>"
      ].join("");
    }).join("");

    return [
      '<div class="page mermaid-lab">',
      '  <header class="page-head">',
      '    <p class="eyebrow">Mermaid × Pele · 第 2–5 步完成</p>',
      "    <h1>" + entries.length + " 張 Mermaid 圖表的 SVG／MMD 對照</h1>",
      '    <p class="lede">流程、樹狀與推導步驟改用 Mermaid；既有手繪 SVG 保留為 SVG 版，新推導圖另有建置時產生的靜態 SVG。連續函數曲線與精確座標圖仍保留原本手繪 SVG。</p>',
      "  </header>",
      '  <div class="mermaid-lab-intro">',
      "    <p><strong>轉換範圍：</strong>" + existingCount + " 張既有流程／樹狀圖，加上 " + newCount + " 張新推導圖（總體模型地圖、CAPM／SML、債券利率風險、選擇權定價、Black–Scholes）。每張圖上方可切換「SVG」與「MMD」；MMD 只在切換時才載入 Pele。右上角 <strong>◈</strong> 可切換全站風格，網站 CSS 與 Pele 會同步套用。31 張量化曲線圖與 1 張速查表保留原 SVG／表格，並以 32 組「相關圖表」連到 MMD 地圖或總覽。</p>",
      '    <span class="mermaid-lab-style-hint"><span aria-hidden="true">◈</span>右上角切換全站風格</span>',
      "  </div>",
      '  <nav class="mermaid-lab-index" aria-label="Mermaid 圖表索引">' + index + "</nav>",
      '  <div class="notice"><strong>輸出：</strong>每張圖的「複製 .mmd」與「下載 .mmd」可直接帶到其他網頁或應用程式；來源檔同步放在 <code>site/diagrams/mermaid/</code>（<a href="diagrams/mermaid/manifest.json" target="_blank" rel="noopener">manifest.json</a>）。T 字帳／速查表保留表格，連續函數曲線圖保留手繪 SVG。</div>',
      groups,
      "</div>"
    ].join("");
  }

  function renderMacroModels() {
    const subject = getSubject("macro");
    if (!subject) {
      return renderNotFound();
    }

    const groups = macroModelGroups();
    const total = countMacroModels(groups);
    const chaptersWithModels = groups.filter(function (group) {
      return group.entries.length > 0;
    }).length;

    const jumpLinks = groups.map(function (group) {
      const chapter = group.chapter;
      const label = chapterLabel(chapter) + " " + chapter.title;
      const emptyClass = group.entries.length ? "" : ' class="is-empty"';
      return [
        "<a" + emptyClass,
        ' href="#/models/macro?chapter=' + encodeURIComponent(chapter.id) + '"',
        ' aria-label="' + escapeHtml(label + "（" + group.entries.length + " 張模型）") + '">',
        escapeHtml(chapterLabel(chapter)),
        " <span>" + group.entries.length + "</span>",
        "</a>"
      ].join("");
    }).join("");

    const chapterSections = groups.map(function (group) {
      const chapter = group.chapter;
      const eyebrow = [chapterPartLabel(chapter), chapterLabel(chapter)].filter(Boolean).join(" · ");
      const entries = group.entries.map(function (entry) {
        return [
          '<article class="models-entry" id="' + escapeHtml(entry.anchor) + '">',
          '  <div class="models-entry-ref">',
          '    <span class="eyebrow">' + padNumber(entry.sectionIndex + 1) + "</span>",
          '    <a href="#/chapter/' + escapeHtml(chapter.id) + "?section=" + (entry.sectionIndex + 1) + '">' + escapeHtml(sectionDisplayTitle(entry.section)) + "</a>",
          "  </div>",
          renderDiagram(Object.assign({}, entry.diagram, {
            formula: entry.diagram.formula || modelSectionFormula(chapter, entry.section)
          }), { split: true }),
          "</article>"
        ].join("");
      }).join("");

      return [
        '<section class="models-chapter" id="models-' + escapeHtml(chapter.id) + '">',
        '  <div class="models-chapter-head">',
        "    <div>",
        '      <p class="eyebrow">' + escapeHtml(eyebrow) + "</p>",
        "      <h2>" + escapeHtml(chapterLabel(chapter) + " " + chapter.title) + "</h2>",
        "    </div>",
        '    <div class="models-chapter-side">',
        '      <span class="models-badge">' + group.entries.length + " 張模型</span>",
        '      <a class="text-link" href="#/chapter/' + escapeHtml(chapter.id) + '">讀本章 →</a>',
        "    </div>",
        "  </div>",
        entries || '  <p class="models-empty">本章以概念與制度說明為主，沒有獨立的模型圖；完整內容請見本章。</p>',
        "</section>"
      ].join("");
    }).join("");

    return [
      '<div class="page subject-macro">',
      '  <header class="chapter-head models-head">',
      "    <div>",
      '      <p class="eyebrow">總體模型總覽</p>',
      "      <h1>總體經濟模型總覽</h1>",
      '      <p class="lede">把 ' + subject.chapters.length + " 章用到的 " + total + " 張章節模型圖集中在同一頁；諾貝爾經濟學獎的 17 組代表模型與 58 屆資料已整合至「歷年諾貝爾經濟學獎」頁面。</p>",
      '      <div class="models-summary">',
      "        <span><strong>" + total + "</strong> 章節模型</span>",
      "        <span><strong>" + chaptersWithModels + "</strong> 章含模型</span>",
      "        <span><strong>" + subject.chapters.length + "</strong> 章</span>",
      "      </div>",
      "    </div>",
      '    <div class="chapter-head-side">',
      '      <a class="btn btn-small" href="#/subject/macro">← 回總經首頁</a>',
      '      <a class="btn btn-small" href="#/nobel">諾貝爾 17 組模型 →</a>',
      "    </div>",
      "  </header>",
      '  <div class="notice models-binding">',
      "    <strong>同步更新：</strong>本頁與各章模型圖共用同一份模型資料，不另存副本；諾貝爾經濟學獎模型與年表已整合至「歷年諾貝爾經濟學獎」，可從頁首或下方連結前往。",
      "  </div>",
      '  <nav class="models-jump" aria-label="模型章節快速跳轉">',
      '    <p class="eyebrow">模型快速跳轉</p>',
      jumpLinks,
      "  </nav>",
      '  <div class="models-list">' + chapterSections + "</div>",
      '  <footer class="models-foot">',
      "    <p>共 " + total + " 張章節模型圖；諾貝爾經濟學獎 17 組模型與 58 屆資料請見 <a href=\"#/nobel\">諾貝爾模型頁</a>。各章的概念、名詞與考試重點仍以章節頁為完整版本。</p>",
      '    <a href="#/models/macro">↑ 回到頂端</a>',
      "  </footer>",
      "</div>"
    ].join("");
  }

  function renderNobelPage() {
    const rows = Array.isArray(nobelData.rows) ? nobelData.rows : [];
    const groups = nobelModelGroups();
    const diagramGroups = groups.filter(function (group) {
      return Boolean(group.diagram);
    });
    const meta = nobelData.meta || {};
    const firstYear = rows.length ? rows[0].year : "";
    const lastYear = rows.length ? rows[rows.length - 1].year : "";
    const period = meta.period || (firstYear + "–" + lastYear);

    if (!rows.length) {
      return renderNotFound();
    }

    const modelJumpLinks = groups.map(function (group, index) {
      return [
        '<a href="#/nobel?group=' + encodeURIComponent(group.id) + '"',
        ' title="' + escapeHtml(group.title) + '"',
        ' aria-label="' + escapeHtml("諾貝爾模型 " + padNumber(index + 1) + " " + group.title + "，共 " + group.rows.length + " 屆") + '">',
        "諾貝爾 " + padNumber(index + 1),
        ' <span>' + group.rows.length + " 屆</span>",
        "</a>"
      ].join("");
    }).join("");

    return [
      '<div class="page subject-macro nobel-page">',
      '  <header class="chapter-head nobel-head">',
      "    <div>",
      '      <p class="eyebrow">諾貝爾經濟學獎 · ' + escapeHtml(period) + "</p>",
      "      <h1>歷年諾貝爾經濟學獎</h1>",
      '      <p class="lede">完整整合 ' + rows.length + " 屆資料的得主、主要理論、代表模型與核心結論，依 " + diagramGroups.length + " 組代表模型分組呈現：每組預設顯示第一屆，上方年份下拉可快速跳到包含該年份的模型，屆別晶片可在同一模組切換屆別資料。</p>",
      '      <div class="models-summary">',
      "        <span><strong>" + rows.length + "</strong> 屆資料</span>",
      "        <span><strong>" + diagramGroups.length + "</strong> 組模型</span>",
      "        <span><strong>" + escapeHtml(period) + "</strong> 年</span>",
      "      </div>",
      "    </div>",
      '    <div class="chapter-head-side">',
      '      <a class="btn btn-small" href="#/subject/macro">← 總經首頁</a>',
      '      <a class="btn btn-small btn-primary" href="#/models/macro">模型總覽 →</a>',
      "    </div>",
      "  </header>",
      '  <div class="notice nobel-source-note">',
      "    <strong>資料說明：</strong>" + escapeHtml(meta.sourceNote || "表格依使用者提供之整理建檔；年份、得主與學說請以官方公告為準。"),
      meta.officialUrl
        ? ' <a href="' + escapeHtml(meta.officialUrl) + '" target="_blank" rel="noopener noreferrer">諾貝爾獎官方獎項頁 ↗</a>'
        : "",
      "  </div>",
      '  <div class="notice nobel-formula-note">',
      "    <strong>閱讀方式：</strong>每一組模型是一張左右 1:1 的卡片：左側是模型標題、說明、屆別晶片、目前屆別的得主與複習公式，以及 SVG 模型圖（2025 屆公式已依官方科學背景修正）；右側是圖說與變數／參數。上方年份下拉會切換所屬模型的屆別並捲動到該模型；晶片只切換屆別資料，不跳頁、不改變畫面位置。畫面上的公式以 KaTeX 排版，同一組圖可能對應多個屆別，但不代表所有獎項共用同一條方程式。",
      "  </div>",
      '  <section class="nobel-table-section" aria-labelledby="nobel-table-heading">',
      '    <div class="section-heading nobel-section-heading">',
      "      <div>",
      '        <p class="eyebrow">17 組代表模型 · ' + escapeHtml(period) + "</p>",
      '        <h2 id="nobel-table-heading">17 組模型與歷屆得主</h2>',
      "      </div>",
      '      <span class="nobel-table-hint">每組預設第一屆；用上方年份下拉跳到所屬模型，或點屆別晶片在原地切換屆別資料。</span>',
      "    </div>",
      renderNobelYearJump(groups),
      '    <nav class="models-jump nobel-model-jump" id="nobel-models" aria-label="諾貝爾模型圖索引">',
      '      <p class="eyebrow">' + diagramGroups.length + " 組模型圖索引</p>",
      modelJumpLinks,
      "    </nav>",
      renderNobelModules(),
      "  </section>",
      '  <footer class="models-foot">',
      "    <p>共 " + rows.length + " 屆、 " + diagramGroups.length + " 組模型；每組預設第一屆，桌機左右 1:1、900px 以下單欄，官方年份與得主仍以諾貝爾獎官網為準。</p>",
      '    <a href="#/subject/macro">← 回總體經濟學</a>',
      "  </footer>",
      "</div>"
    ].join("");
  }

  function getLawArticleData(chapterId) {
    const futures = window.FUTURES_LAW_ARTICLES || {};
    if (futures[chapterId]) {
      return futures[chapterId];
    }
    const data = window.LAW_ARTICLES || {};
    return data[chapterId] || null;
  }

  function formatLawDate(value) {
    return /^\d{8}$/.test(String(value || ""))
      ? String(value).slice(0, 4) + "-" + String(value).slice(4, 6) + "-" + String(value).slice(6, 8)
      : String(value || "");
  }

  function normalizeLawArticleNo(value) {
    return String(value == null ? "" : value)
      .replace(/^第\s*/, "")
      .replace(/\s*條$/, "")
      .replace(/\s*之\s*/g, "-")
      .replace(/\s+/g, "");
  }

  function lawArticleAnchor(chapterId, sourceIndex, articleNo) {
    return "law-" + chapterId + "-" + sourceIndex + "-" + String(articleNo).replace(/[^0-9A-Za-z-]/g, "");
  }

  function lawSourceAliases(sourceName) {
    const aliases = [sourceName];
    if (sourceName === "證券交易法") aliases.push("證交法");
    if (sourceName === "證券交易法施行細則") aliases.push("證交法施行細則");
    if (sourceName === "證券投資信託及顧問法") aliases.push("投信投顧法");
    if (sourceName === "發行人募集與發行有價證券處理準則") aliases.push("募集發行準則", "募集與發行準則");
    return aliases;
  }

  function lawQuestionArticleRefs(question, officialSources, chapterId) {
    const text = [
      question.stem,
      ...(Array.isArray(question.options) ? question.options : []),
      ...(Array.isArray(question.answer) ? question.answer : []),
      question.note || ""
    ].join(" ");
    const sources = (officialSources || []).map(function (source, index) {
      const articleSet = new Set((source.articles || []).filter(function (article) {
        return article.type === "article";
      }).map(function (article) {
        return normalizeLawArticleNo(article.no);
      }));
      return {
        name: source.name,
        index: index,
        articleSet: articleSet,
        aliases: lawSourceAliases(source.name)
      };
    });
    const explicitRefs = [];
    (question.sourceRefs || []).forEach(function (ref) {
      if (!chapterId || ref.chapterId !== chapterId || !ref.articleNo) return;
      const no = normalizeLawArticleNo(ref.articleNo);
      const source = sources.find(function (candidate) {
        if (!candidate.articleSet.has(no)) return false;
        if (!ref.sourceName) return true;
        return candidate.aliases.some(function (alias) {
          return ref.sourceName === alias || ref.sourceName.endsWith(alias) || alias.endsWith(ref.sourceName);
        });
      });
      if (!source) return;
      const key = source.index + ":" + no;
      if (!explicitRefs.some(function (item) { return item.sourceIndex + ":" + item.no === key; })) {
        explicitRefs.push({ no: no, sourceIndex: source.index, sourceName: source.name });
      }
    });
    if (explicitRefs.length) {
      return explicitRefs;
    }
    const refs = [];
    const pattern = /第\s*(\d+(?:\s*-\s*\d+)?)\s*條(?:之\s*(\d+))?/g;
    let match;
    while ((match = pattern.exec(text))) {
      let no = match[1].replace(/\s/g, "");
      if (match[2]) no += "-" + match[2];
      const prefix = text.slice(Math.max(0, match.index - 36), match.index);
      const lawMatches = Array.from(prefix.matchAll(/([\u4e00-\u9fff]{3,30}(?:法|細則|準則|辦法|規則|公約|規範|守則|條例))/g));
      const mentionedLaw = lawMatches.length ? lawMatches[lawMatches.length - 1][1] : "";
      const genericLaw = /^(本法|本辦法|本準則|本規則|本細則|本公約|本規範|本守則|該法|該辦法|該準則|該規則|該細則|該公約|該規範|該守則)$/.test(mentionedLaw);
      let source = null;
      if (mentionedLaw && !genericLaw) {
        source = sources.find(function (candidate) {
          return candidate.aliases.some(function (alias) {
            return mentionedLaw === alias || mentionedLaw.endsWith(alias) || alias.endsWith(mentionedLaw);
          });
        }) || null;
        if (!source) continue;
      } else {
        source = sources.find(function (candidate) {
          return candidate.articleSet.has(no);
        }) || null;
        if (!source) continue;
      }
      const refKey = source.index + ":" + no;
      if (!refs.some(function (ref) { return ref.sourceIndex + ":" + ref.no === refKey; })) {
        refs.push({ no: no, sourceIndex: source.index, sourceName: source.name });
      }
    }
    return refs;
  }

  function sortLawQuestionEntries(entries) {
    entries.sort(function (a, b) {
      return (b.question.year - a.question.year) ||
        (b.question.session - a.question.session) ||
        (a.question.number - b.question.number) ||
        String(a.question.id).localeCompare(String(b.question.id));
    });
    return entries;
  }

  function lawArticleQuestionMap(chapter) {
    const data = getLawArticleData(chapter.id);
    const official = data && Array.isArray(data.official) ? data.official : [];
    const articleSet = new Set();
    const anchors = new Map();
    official.forEach(function (source, sourceIndex) {
      (source.articles || []).forEach(function (article) {
        if (article.type !== "article") return;
        const no = normalizeLawArticleNo(article.no);
        const key = sourceIndex + ":" + no;
        articleSet.add(key);
        anchors.set(key, lawArticleAnchor(chapter.id, sourceIndex, no));
      });
    });
    const map = new Map();
    const other = [];
    const entries = [];
    practiceQuestions.forEach(function (question) {
      entries.push({ question: question, kind: "choice" });
    });
    writtenQuestions.forEach(function (question) {
      entries.push({ question: question, kind: "written" });
    });
    entries.forEach(function (entry) {
      const refs = lawQuestionArticleRefs(entry.question, official, chapter.id);
      const inChapter = refs.filter(function (ref) {
        return articleSet.has(ref.sourceIndex + ":" + ref.no);
      });
      if (inChapter.length) {
        const primary = inChapter[0].sourceIndex + ":" + inChapter[0].no;
        if (!map.has(primary)) map.set(primary, []);
        map.get(primary).push(Object.assign({}, entry, { refs: inChapter }));
      } else {
        other.push(Object.assign({}, entry, { refs: [] }));
      }
    });
    map.forEach(function (entriesForArticle) {
      sortLawQuestionEntries(entriesForArticle);
    });
    sortLawQuestionEntries(other);
    return {
      map: map,
      other: other,
      anchors: anchors,
      total: entries.length,
      mapped: entries.length - other.length,
      articleSet: articleSet
    };
  }

  function lawQuestionMeta(entry) {
    const question = entry.question;
    const session = practiceSessionMap.get(question.sessionId) || {};
    const sessionLabel = session.label || (question.year + " 年第 " + question.session + " 次");
    const kind = entry.kind === "written" ? (question.kind || "申論題") : "選擇題";
    return sessionLabel + " · 第 " + question.number + " 題 · " + kind;
  }

  function lawQuestionLink(entry) {
    const id = encodeURIComponent(entry.question.id);
    return entry.kind === "written" ? "#/past-exams/written?question=" + id : "#/past-exams?question=" + id;
  }

  function renderLawWrittenAnswer(question) {
    const answers = Array.isArray(question.answer) ? question.answer : [];
    if (!answers.length) {
      return '<p class="law-answer-note">目前沒有參考解答。</p>';
    }
    return answers.map(function (text) {
      return '<div class="written-answer-block">' + renderWrittenAnswer(text) + "</div>";
    }).join("");
  }

  function renderLawAnswerBody(entry) {
    return '<p class="law-answer-note">本站參考解答（非官方）</p>' + renderLawWrittenAnswer(entry.question);
  }

  function renderLawQuestion(entry, chapter, articleData) {
    const question = entry.question;
    const isChoice = entry.kind === "choice";
    const refs = Array.isArray(entry.refs) ? entry.refs : [];
    const refLinks = refs.map(function (ref) {
      const anchor = articleData.anchors.get(ref.sourceIndex + ":" + ref.no);
      const label = "第" + ref.no + "條";
      return anchor ? '<a href="#' + escapeHtml(anchor) + '">' + escapeHtml(label) + "</a>" : escapeHtml(label);
    }).join("、");
    const contextLine = refLinks
      ? "相關條文：" + refLinks
      : (entry.context ? escapeHtml(entry.context) : "");
    const options = isChoice && Array.isArray(question.options)
      ? '<ol class="law-question-options">' + question.options.map(function (text, index) {
          const letter = "ABCD"[index];
          return '<li data-law-option="' + letter + '"><span class="law-question-letter">' + letter + '</span><span class="law-option-text">' + renderInlineMath(text) + '</span><span class="law-option-feedback" hidden></span></li>';
        }).join("") + "</ol>"
      : "";
    return [
      '<details class="law-question" id="law-question-' + escapeHtml(question.id) + '">',
      '  <summary class="law-question-summary">',
      '    <span class="law-question-meta">' + escapeHtml(lawQuestionMeta(entry)) + "</span>",
      "  </summary>",
      '  <div class="law-question-body">',
      contextLine ? '    <p class="law-question-refs">' + contextLine + "</p>" : "",
      '    <div class="law-question-full-stem">' + (isChoice ? renderInlineMath(question.stem) : renderWrittenStem(question)) + "</div>",
      options,
      isChoice ? '    <p class="law-question-hint">點開下方「完整參考解答」查看答案與選項解析。</p>' : "",
      '    <details class="law-answer" data-law-answer-question="' + escapeHtml(question.id) + '" data-law-answer-kind="' + (isChoice ? "choice" : "written") + '"' + (isChoice ? "" : ' data-law-answer-state="loaded"') + ">",
      "      <summary>完整參考解答</summary>",
      isChoice ? "" : '      <div class="law-answer-body">' + renderLawAnswerBody(entry) + "</div>",
      "    </details>",
      '    <div class="law-question-footer">',
      entry.showQuestionLink === false ? "" : '      <a class="text-link" href="' + escapeHtml(lawQuestionLink(entry)) + '">在題庫中開啟題目 →</a>',
      reviewButtonHtml(reviewQuestionKey(question)),
      "      <span>" + escapeHtml(question.note || "本站參考解答（非官方）") + "</span>",
      "    </div>",
      "  </div>",
      "</details>"
    ].join("");
  }

  function renderLawQuestionList(entries, chapter, articleData) {
    return '<div class="law-question-list">' + entries.map(function (entry) {
      return renderLawQuestion(entry, chapter, articleData);
    }).join("") + "</div>";
  }

  function renderLawOtherQuestions(entries, chapter, articleData, options) {
    if (!entries.length) return "";
    const noOfficial = options && options.noOfficial;
    return [
      '<details class="law-other-questions">',
      '  <summary><span>本章其他考古題</span><span>' + entries.length + " 題</span></summary>",
      '  <div class="law-other-questions-body">',
      '    <p class="law-other-note">' + (noOfficial
        ? "本章沒有逐條全文，以下列出本章考古題。"
        : "題目或解答未明確引用本章條號，集中列在這裡；仍可展開題目與完整參考解答。") + "</p>",
      renderLawQuestionList(entries, chapter, articleData),
      "  </div>",
      "</details>"
    ].join("");
  }

  function annotateLawChoiceOptions(details, question) {
    const card = details.closest(".law-question");
    if (!card) return;
    const explanation = pastExamExplanationFor(question);
    card.querySelectorAll(".law-question-options li[data-law-option]").forEach(function (option) {
      const letter = option.getAttribute("data-law-option");
      const correct = question.answer.indexOf(letter) !== -1;
      option.classList.toggle("is-correct", correct);
      const feedback = option.querySelector(".law-option-feedback");
      if (!feedback) return;
      const text = stripOptionVerdict(explanation && explanation.options && explanation.options[letter]
        ? explanation.options[letter]
        : fallbackOptionAnalysis(question, letter));
      feedback.innerHTML = "<strong>" + (correct ? "正解" : "非正解") + "</strong> " + renderInlineMath(text);
      feedback.hidden = false;
    });
    const summary = details.querySelector("summary");
    if (summary) summary.textContent = practiceAnswerText(question.answer);
    const hint = card.querySelector(".law-question-hint");
    if (hint) hint.textContent = "已顯示答案與選項解析。";
  }

  function hydrateLawAnswer(details) {
    if (!details || details.dataset.lawAnswerState === "loaded" || details.dataset.lawAnswerState === "loading") {
      return;
    }
    const entry = lawQuestionMap.get(details.dataset.lawAnswerQuestion || "");
    if (!entry) return;
    if (entry.kind === "written") return;
    if (window.PAST_EXAM_EXPLANATIONS) {
      annotateLawChoiceOptions(details, entry.question);
      details.dataset.lawAnswerState = "loaded";
      return;
    }
    details.dataset.lawAnswerState = "loading";
    const summary = details.querySelector("summary");
    if (summary) summary.textContent = "解析載入中…";
    ensurePastExamExplanations().then(function () {
      annotateLawChoiceOptions(details, entry.question);
      details.dataset.lawAnswerState = "loaded";
    }).catch(function () {
      annotateLawChoiceOptions(details, entry.question);
      details.dataset.lawAnswerState = "loaded";
    });
  }

  function renderLawSource(source, sourceIndex, chapter, articleData) {
    const articles = Array.isArray(source.articles) ? source.articles : [];
    const articleCount = articles.filter(function (article) {
      return article.type === "article";
    }).length;
    const sourceQuestionCount = articles.reduce(function (total, article) {
      if (article.type !== "article") return total;
      return total + (articleData.map.get(sourceIndex + ":" + normalizeLawArticleNo(article.no)) || []).length;
    }, 0);
    const rows = articles.map(function (article) {
      if (article.type === "heading") {
        return '<h3 class="law-chapter-heading">' + escapeHtml(article.text) + "</h3>";
      }
      const no = normalizeLawArticleNo(article.no);
      const questions = articleData.map.get(sourceIndex + ":" + no) || [];
      const anchor = lawArticleAnchor(chapter.id, sourceIndex, no);
      return [
        '<article class="law-article" id="' + escapeHtml(anchor) + '">',
        '  <div class="law-article-no">' + escapeHtml(article.no) + "</div>",
        '  <div class="law-article-text">' + escapeHtml(article.text).replace(/\r?\n/g, "<br>") + "</div>",
        questions.length
          ? '  <div class="law-article-practice">' + renderSectionExamLinks(chapter, null, 0, questions.map(function (entry) {
              return sectionExamEntryFromQuestion(entry.question, entry.kind);
            }), {
              panelId: "law-exam-" + String(chapter.id + "-" + sourceIndex + "-" + no).replace(/[^a-zA-Z0-9_-]/g, "-"),
              sectionKey: chapter.id + "-law-" + sourceIndex + "-" + no,
              title: "相關考古題"
            }) + "</div>"
          : "",
        "</article>"
      ].join("");
    }).join("");

    return [
      '<section class="law-source">',
      '  <div class="law-source-head">',
      '    <span class="law-source-badge">官方全文</span>',
      '    <span class="law-source-title">' + escapeHtml(source.name) + "</span>",
      '    <span class="law-source-count">' + articleCount + " 條" + (sourceQuestionCount ? " · " + sourceQuestionCount + " 題" : "") + "</span>",
      "  </div>",
      '  <div class="law-source-body">',
      '    <div class="law-source-meta">',
      '      <span>來源：<a href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener noreferrer">全國法規資料庫</a></span>',
      source.updated ? "      <span>法規異動：" + escapeHtml(formatLawDate(source.updated)) + "</span>" : "",
      "    </div>",
      '    <div class="law-article-list">' + (rows || '<p class="law-empty-note">目前沒有可顯示的條文。</p>') + "</div>",
      "  </div>",
      "</section>"
    ].join("");
  }

  function renderLawExternal(item) {
    return [
      '<article class="law-external-card">',
      '  <div class="law-external-head">',
      '    <span class="law-source-badge is-external">' + escapeHtml(item.badge || "官方連結") + "</span>",
      "    <h3>" + escapeHtml(item.name) + "</h3>",
      "  </div>",
      "  <p>" + escapeHtml(item.summary || "") + "</p>",
      item.note ? '  <p class="law-external-note">' + escapeHtml(item.note) + "</p>" : "",
      '  <a class="law-external-link" href="' + escapeHtml(item.url) + '" target="_blank" rel="noopener noreferrer">前往官方頁面查詢 <span aria-hidden="true">↗</span></a>',
      "</article>"
    ].join("");
  }

  function renderLawArticles(chapter) {
    const isFuturesLaw = chapter.subjectId === "futures-law";
    if (chapter.subjectId !== "law" && !isFuturesLaw) {
      return "";
    }
    const data = getLawArticleData(chapter.id);
    const official = data && Array.isArray(data.official) ? data.official : [];
    const external = data && Array.isArray(data.external) ? data.external : [];
    const articleData = lawArticleQuestionMap(chapter);
    if (!official.length && !external.length && !articleData.total) {
      return "";
    }

    const hasOfficial = official.length > 0;
    const heading = hasOfficial
      ? (isFuturesLaw ? "本章重點：法條" : "本章重點：法條與考古題")
      : (isFuturesLaw ? "本章法規與官方查詢" : "本章考古題");
    const kicker = hasOfficial ? "依法條排序" : (isFuturesLaw ? "官方查詢" : "考古題");
    const note = hasOfficial
      ? (isFuturesLaw
        ? "以下依官方條號排序；期貨選擇題已建立章節出處，但未逐題對應條號，題目列於本章「相關考古題」。條文由全國法規資料庫 Parquet 匯入（資料更新 2026-11-13，含「（刪除）」條文列），以官方網站最新公告為準。"
        : "以下依官方條號排序；題目預設收合，點選題目展開，再點「完整參考解答」查看答案與解析。題目或解答明確引用本章條號者列於該條之後；其餘 " + articleData.other.length + " 題集中在本章其他考古題。條文由全國法規資料庫 Open API 匯入（資料更新 2026-10-08，含「（刪除）」條文列），以官方網站最新公告為準。")
      : (isFuturesLaw
        ? "本章屬於公會自律規範或概括法規，沒有全國法規資料庫逐條全文；以下提供官方查詢連結與重點摘要，實際內容以主管機關與期貨公會最新公告為準。"
        : "本章屬於自律規範或概括法規，沒有逐條全文；以下題目預設收合，點選後展開，再點「完整參考解答」查看答案與解析。實際內容以主管機關與公會最新公告為準。");

    return [
      '<section class="section-block law-fulltext" id="section-fulltext">',
      '  <div class="section-kicker">' + escapeHtml(kicker) + "</div>",
      "  <h2>" + escapeHtml(heading) + "</h2>",
      '  <p class="law-fulltext-note">' + escapeHtml(note) + "</p>",
      official.length
        ? '  <div class="law-source-list">' + official.map(function (source, sourceIndex) {
            return renderLawSource(source, sourceIndex, chapter, articleData);
          }).join("") + "</div>"
        : "",
      external.length
        ? '  <div class="law-external-list">' + external.map(renderLawExternal).join("") + "</div>"
        : "",
      renderLawOtherQuestions(articleData.other, chapter, articleData, { noOfficial: !hasOfficial }),
      "</section>"
    ].join("");
  }

  function renderChapterWrittenQuestions(chapter) {
    if (!chapter || chapter.subjectId === "law" || chapter.subjectId === "futures-law" || !writtenQuestions.length) {
      return "";
    }
    const context = "本章：" + chapter.title;
    const entries = writtenQuestions.map(function (question) {
      return { question: question, kind: "written", refs: [], showQuestionLink: false, context: context };
    });
    sortLawQuestionEntries(entries);
    return [
      '<section class="section-block chapter-written-questions" id="section-written">',
      '  <div class="section-kicker">考古題</div>',
      "  <h2>本章申論／計算題</h2>",
      '  <details class="law-article-questions">',
      '    <summary class="law-article-question-head"><span>相關考古題</span><span>' + entries.length + " 題</span></summary>",
      renderLawQuestionList(entries, chapter, { anchors: new Map() }),
      "  </details>",
      "</section>"
    ].join("");
  }

  function renderChapter(chapter) {
    formulaChipRegistry = new Map();
    const subject = getSubject(chapter.subjectId);
    if (!subject) {
      return renderNotFound();
    }

    const done = progress.has(chapter.id);
    const lawData = getLawArticleData(chapter.id);
    const lawOfficial = lawData && Array.isArray(lawData.official) ? lawData.official : [];
    const lawExternal = lawData && Array.isArray(lawData.external) ? lawData.external : [];
    const hasLawStudy = (chapter.subjectId === "law" || chapter.subjectId === "futures-law") &&
      (lawOfficial.length || lawExternal.length || practiceQuestions.length || writtenQuestions.length);
    const lawToc = hasLawStudy ? [
      "<li>",
      '<a href="#/chapter/' + escapeHtml(chapter.id) + '?section=fulltext"',
      ' data-scroll-to="section-fulltext"',
      ' data-chapter-id="' + escapeHtml(chapter.id) + '"',
      ' data-section="fulltext">' + (chapter.subjectId === "futures-law" ? (lawOfficial.length ? "法條" : "法規查詢") : (lawOfficial.length ? "法條與考古題" : "本章考古題")) + "</a>",
      "</li>"
    ] : [];
    const sectionToc = chapter.sections.map(function (section, index) {
      return [
        "<li>",
        '<a href="#/chapter/' + escapeHtml(chapter.id) + "?section=" + (index + 1) + '"',
        ' data-scroll-to="section-' + (index + 1) + '"',
        ' data-chapter-id="' + escapeHtml(chapter.id) + '"',
        ' data-section="' + (index + 1) + '">',
        escapeHtml(sectionDisplayTitle(section)),
        "</a>",
        "</li>"
      ].join("");
    });
    const writtenToc = chapter.subjectId !== "law" && chapter.subjectId !== "futures-law" && writtenQuestions.length ? [
      "<li>",
      '<a href="#/chapter/' + escapeHtml(chapter.id) + '?section=written"',
      ' data-scroll-to="section-written"',
      ' data-chapter-id="' + escapeHtml(chapter.id) + '"',
      ' data-section="written">本章申論／計算題</a>',
      "</li>"
    ] : [];
    const tocItems = lawToc.concat(sectionToc, writtenToc).join("");

    return [
      '<div class="page ' + escapeHtml(subject.colorClass) + '" data-chapter-id="' + escapeHtml(chapter.id) + '">',
      renderSubjectQuickNav(subject, chapter.id),
      '  <header class="chapter-head">',
      "    <div>",
      "      <h1>" + escapeHtml(chapter.title) + "</h1>",
      '      <p class="lede">' + renderInlineMath(chapter.summary) + "</p>",
      "    </div>",
      '    <div class="chapter-head-side">',
      '      <button class="btn btn-small' + (done ? " is-done" : "") + '" type="button" data-complete-btn="' + escapeHtml(chapter.id) + '" aria-pressed="' + (done ? "true" : "false") + '">' + (done ? "✓ 已完成" : "標記本章完成") + "</button>",
      "    </div>",
      "  </header>",
      subject.id === "statistics" ? renderStatisticsReturnBar() : "",
      '  <div class="chapter-layout">',
      '    <aside class="chapter-toc">',
      "      <h2>本章導覽</h2>",
      '      <ul class="toc-list">' + tocItems + "</ul>",
      '      <div class="toc-progress">' + renderProgress(subject) + "</div>",
      "    </aside>",
      '    <article class="chapter-content">',
      '      <div class="chapter-summary"><strong>本章摘要：</strong>' + renderInlineMath(chapter.summary) + "</div>",
      renderChapterExamSourceBlock(chapter),
      chapter.note
        ? '      <div class="notice chapter-note"><strong>單元說明：</strong>' + escapeHtml(chapter.note) + "</div>"
        : "",
      renderLawArticles(chapter),
      chapter.sections.map(function (section, index) {
        return renderSection(section, index, subject, chapter);
      }).join(""),
      renderChapterWrittenQuestions(chapter),
      subject.id === "statistics" ? renderStatisticsChapterLinks(chapter) : "",
      renderChapterRefs(chapter),
      renderChapterNav(chapter),
      '      <div class="chapter-actions">',
      '        <button class="btn btn-primary btn-small' + (done ? " is-done" : "") + '" type="button" data-complete-btn="' + escapeHtml(chapter.id) + '" aria-pressed="' + (done ? "true" : "false") + '">' + (done ? "✓ 已完成" : "標記本章完成") + "</button>",
      '        <button class="btn btn-small" type="button" data-action="copy-link">複製本章連結</button>',
      '        <button class="btn btn-small" type="button" data-action="print">列印 / 存 PDF</button>',
      subject.id === "macro" ? '        <a class="btn btn-small" href="#/models/macro?chapter=' + escapeHtml(chapter.id) + '">模型總覽</a>' : "",
      subject.id === "investment" && chapter.id === "investment-15" ? '        <a class="btn btn-small" href="#/investment/technical">技術分析 50 指標 →</a>' : "",
      "      </div>",
      "    </article>",
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderSources() {
    const groups = content.sourceGroups.map(function (group) {
      const items = content.sources.filter(function (source) {
        return source.group === group.name;
      });
      return [
        '<section class="source-group">',
        "  <h2>" + escapeHtml(group.name) + "</h2>",
        '  <p class="lede">' + escapeHtml(group.description) + "</p>",
        '  <ul class="source-list">' + items.map(function (source) {
          return [
            '<li class="source-item">',
            '  <a href="' + escapeHtml(source.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(source.name) + "</a>",
            "  <p>" + escapeHtml(source.note) + "</p>",
            '  <span class="source-domain">' + escapeHtml(source.domain) + "</span>",
            "</li>"
          ].join("");
        }).join("") + "</ul>",
        "</section>"
      ].join("");
    }).join("");

    return [
      '<div class="page">',
      renderPageHead("來源與校對", "資料來源", "總體經濟學、投資學與會計學各自依不同目錄建構；內容以臺灣官方網站與繁體中文公開資料為主，每個章節頁面也會列出該章主要參考來源。"),
      '  <div class="notice">',
      "    <strong>公式校對：</strong>" + escapeHtml(content.meta.formulaNote),
      "  </div>",
      '  <div class="notice">',
      "    <strong>核對進度：</strong>截至 2026-10-24，諾貝爾年表 58 屆的年份與得主已對照官方 API（0 筆不一致），2026 屆學說概念已對照官方 popular information，2019–2020 屆公式與學說方向亦已對照官方科學背景（概念式）；投資學與總體經濟學 29 條公式已完成公開教材逐條核對（#27 BIS CIP、#28 SEC NAV 另經官方交叉核對）；21 張既有總體模型圖已完成公開教材逐條核對，全部為「通過（教材）」，B15 另經 CBC 官方外匯頁輔助，B12 的臺灣景氣指標以國發會頁面輔助；另有 2 張新增國民所得教學圖（國民所得會計帳流程圖、NFIA 觀念圖）與會計學 7 張教學流程圖（會計循環、主要財務報表架構、借記／貸記常用項目、交易到報表流程、財務分析總架構、杜邦分析、四表連結）為教學示意，已通過結構與章節綁定驗證，尚未逐條教材核對；投資學另有 32 條比例分析公式，集中於單一來源並與對應章節綁定，另有 7 項選擇權評價優先順序；會計公式 A1–A12 已完成核對（A1、A3、A4、A8、A12 依 IFRS 官方摘要，A5、A7 依 IFRS 9／16 準則本文，A2、A6、A9–A11 依公開教材）；會計代表性分錄與報表勾稽已檢查，各章例題逐題重算與諾貝爾其他屆公式仍待官方或教材逐條核對。",
      "  </div>",
      groups,
      '  <div class="notice">',
      "    <strong>免責聲明：</strong>" + escapeHtml(content.meta.disclaimer),
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderAbout() {
    return [
      '<div class="page">',
      renderPageHead("操作指南", "使用說明", "這是一個純靜態的考試複習網站：沒有帳號、沒有廣告，完成進度只存在你的瀏覽器。"),
      '  <div class="prose">',
      "    <h2>這個網站是什麼</h2>",
      "    <p>總體經濟學依《證券投資分析人員考試概要》的目錄整理；投資學依《投資學》目錄的 16 章整理；會計學依《會計學》目錄的 23 章整理；證券交易相關法規與實務依測驗範圍整理為 21 章、21 節。期貨三科依期貨交易分析人員測驗範圍各整理為 7 章。七個考試科目各自獨立，不互相混用章節；另設統計學共同基礎 12 章，作為投資學、總體經濟與風險管理的統計知識底層。全站共 " + content.subjects.length + " 個科目、" + allChapters.length + " 章、" + totalSections + " 個學習單元。每個章節包含核心概念、名詞速查、考試重點、記憶句與關鍵公式。</p>",
      "    <h2>怎麼使用</h2>",
      "    <ol>",
      "      <li>先從科目頁看章節地圖，確認章節的順序。</li>",
      "      <li>進入章節後，先讀「核心概念」，再用名詞卡補足定義。</li>",
      "      <li>讀完一個單元，只看「考試重點」與「一句話記憶」，測試自己能否回想。</li>",
      "      <li>把公式抄一次，確認每個符號的意義與適用條件。</li>",
      "      <li>用「總體經濟模型總覽」跨章比較模型；需要完整說明時，再回到所屬章節。</li>",
      "      <li>把常錯或想再看一次的題目按「加入複習題」，到「複習題」頁集中複習；左側題號一行一題，點選後在右側看題目與解答。</li>",
      "      <li>完成一章後按「標記本章完成」，回頭看科目進度。</li>",
      "    </ol>",
      "    <h2>內容製作與校對</h2>",
      "    <ul>",
      "      <li>總體經濟學的章節、節名與頁碼以 <code>documents/gross_economics_contents.md</code> 為依據，共 13 章、49 個來源節次（另加 1 個補充單元，共 50 節）。</li>",
      "      <li>投資學的章名與順序以 <code>documents/investment_contents.md</code> 為依據；該目錄只提供章名，頁面上的「學習重點」是本站編寫的複習單元，不冒充原書節名。</li>",
      "      <li>會計學的章名、順序與頁碼以 <code>documents/accounting_toc.md</code> 為依據；有列節名的章節照原節名呈現，未列節名的章節以「學習重點」標示，不冒充原書節名。第 23 章來源註明原書章號印為 22，本站依順序列為第 23 章。財務分析總架構、杜邦分析與四表連結的圖表內容另參考 <code>documents/accounting_contents.md</code>。</li>",
      "      <li>證券四科的來源目錄不同：總體經濟學使用 <code>gross_economics_contents.md</code>（第 11–13 章為金融市場）；投資學使用 <code>investment_contents.md</code>；會計學章節使用 <code>accounting_toc.md</code>、財務分析圖表使用 <code>accounting_contents.md</code>；證券法規使用 <code>securities_law_contents.md</code>。期貨三科依期貨交易分析人員測驗範圍整理；不以其中一科的章節補另一科。</li>",
      "      <li>依投資學來源目錄，章號由第十一章直接跳到第十三章；本站保留原始編號，不自行補章。</li>",
      "      <li>總體經濟學另設「模型總覽」（#/models/macro），依 13 章集中 33 張章節圖（含 1 張國民所得流程圖、1 張 NFIA 觀念圖、1 張 MMD 總體模型地圖、5 張學派模型補充與 4 張題庫導向圖）；「歷年諾貝爾經濟學獎」（#/nobel）則以 17 張模型模組呈現 58 屆資料，每組左右 1:1 排列屆別資料、模型圖與變數／參數，兩頁共用同一份模型資料。</li>",
      "      <li>「考古題練習庫」（#/past-exams）收錄證券四科 107–115 年 3,836 題與期貨三科 105–115 年 3,563 題選擇題；可依考試、年度與科目篩選，先作答再看答案。練習紀錄只存在瀏覽器，換裝置不會同步；申論題與計算題可在「計算／申論題」頁練習。</li>",
      "      <li>名詞與公式以臺灣官方網站（主計總處、中央銀行、金管會、證交所、期交所等）與繁體中文公開資料交叉核對。</li>",
      "      <li>同一公式若在不同來源有不同符號定義，應先確認假設與適用條件，再以官方或正式教材為準。</li>",
      "      <li>可將同一節內容交給 ChatGPT、Gemini 或 Claude 做獨立比較，特別檢查定義、公式符號、適用條件與數值例子；跨模型一致不代表一定正確，仍要回到原始來源。</li>",
      "      <li>若發現錯誤，請以主管機關公告與正式教材為最終依據。</li>",
      "    </ul>",
      "    <h2>進度與隱私</h2>",
      "    <p>章節完成進度、考古題作答紀錄、考古題年度／科目篩選與題目科目／章節編輯只儲存在瀏覽器的 localStorage；「複習題」清單儲存在瀏覽器 IndexedDB（<code>analyst-review-db</code>），都不會傳送到任何伺服器。清除瀏覽器資料、到「複習題」按清空，或按下方按鈕，即可重置。</p>",
      '    <p><button class="btn btn-small" type="button" data-action="reset-progress">清除章節進度</button> <button class="btn btn-small" type="button" data-action="reset-practice-progress">清除考古題紀錄</button></p>',
      "    <h2>免責聲明</h2>",
      "    <p>" + escapeHtml(content.meta.disclaimer) + "</p>",
      "  </div>",
      "</div>"
    ].join("");
  }

  function renderNotFound() {
    return [
      '<div class="page">',
      renderPageHead("錯誤", "找不到這個頁面", "網址可能已經改變，或這個章節不存在。"),
      '  <a class="btn btn-primary" href="#/">回到首頁</a>',
      "</div>"
    ].join("");
  }

  /* ----------------------------- app render ----------------------------- */

  function updateNav(route) {
    const active = {
      home: route.parts.length === 0,
      macro: (route.parts[0] === "models" && route.parts[1] === "macro") || route.parts[0] === "nobel" || (route.parts[0] === "macro" && (route.parts[1] === "evolution" || route.parts[1] === "special" || route.parts[1] === "formulas")),
      investment: route.parts[0] === "investment" && (route.parts[1] === "formulas" || route.parts[1] === "chapter-formulas"),
      accounting: false,
      law: false,
      "past-exams": route.parts[0] === "past-exams",
      "exam-forecast": route.parts[0] === "exam-forecast",
      "question-groups": route.parts[0] === "question-groups",
      review: route.parts[0] === "review",
      "mermaid-lab": route.parts[0] === "lab" && route.parts[1] === "mermaid",
      sources: route.parts[0] === "sources",
      about: route.parts[0] === "about"
    };

    if (route.parts[0] === "subject") {
      active[route.parts[1]] = true;
      if (String(route.parts[1]).indexOf("futures-") === 0) {
        active.futures = true;
      }
    }

    if (route.parts[0] === "chapter") {
      const chapter = getChapter(route.parts[1]);
      if (chapter) {
        active[chapter.subjectId] = true;
        if (String(chapter.subjectId).indexOf("futures-") === 0) {
          active.futures = true;
        }
      }
    }

    document.querySelectorAll(".main-nav a, .main-nav summary[data-nav]").forEach(function (link) {
      if (active[link.dataset.nav]) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  function setupSectionObserver() {
    if (sectionObserver) {
      sectionObserver.disconnect();
      sectionObserver = null;
    }

    const sections = document.querySelectorAll(".section-block");
    if (!sections.length) {
      return;
    }

    const tocLinks = document.querySelectorAll(".toc-list a");
    if (tocLinks.length) {
      tocLinks[0].classList.add("active");
    }

    if (!("IntersectionObserver" in window)) {
      return;
    }

    sectionObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          tocLinks.forEach(function (link) {
            const isActive = link.dataset.scrollTo === id;
            link.classList.toggle("active", isActive);
            if (isActive) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    }, {
      rootMargin: "-18% 0px -68% 0px",
      threshold: [0, 0.1, 0.5]
    });

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  }

  function updateReadingProgress() {
    if (!header || !readingProgress) {
      return;
    }
    const scrollY = window.scrollY;
    const delta = scrollY - lastHeaderScrollY;
    const menuOpen = Boolean(mainNav && mainNav.classList.contains("is-open"));
    const overlayOpen = document.body.classList.contains("search-open") || document.body.classList.contains("settings-open");
    const headerFocused = headerKeyboardFocus && header.contains(document.activeElement);
    if (scrollY < 80 || delta < -4 || menuOpen || overlayOpen || headerFocused) {
      header.classList.remove("is-header-hidden");
    } else if (delta > 4 && scrollY > 120) {
      header.classList.add("is-header-hidden");
    }
    document.body.classList.toggle(
      "header-hidden",
      header.classList.contains("is-header-hidden")
    );
    lastHeaderScrollY = scrollY;
    header.classList.toggle("is-scrolled", scrollY > 8);
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const percent = max > 0 ? Math.min(100, Math.max(0, (scrollY / max) * 100)) : 0;
    readingProgress.style.width = percent + "%";
  }

  const DEFAULT_DESCRIPTION = "證券投資分析人員與期貨交易分析人員考試備考站：總體經濟學、投資學、會計學、證券法規與期貨三科的章節筆記、名詞、KaTeX 公式、1,507 條法規、105–115 年 7,399 題考古題、題組解析與考前猜題。";

  function routeDescription(route) {
    const parts = route.parts || [];
    if (!parts.length) {
      return DEFAULT_DESCRIPTION;
    }
    if ((parts[0] === "macro" && parts[1] === "evolution") || (parts[0] === "subject" && parts[1] === "macro" && route.query.get("evolution"))) {
      return "總體經濟學學派演進圖：6 階段、10 節點、23 個模型連結與 15 個諾貝爾里程碑。";
    }
    if (parts[0] === "macro" && parts[1] === "formulas") {
      return "總體經濟學公式專區：依第 1–14 章順序整理 " + chapterFormulaCount(macroFormulaLibrary()) + " 條公式，重複公式只保留第一次出現，並可連回所屬章節。";
    }
    if (parts[0] === "statistics" && parts[1] === "practice") {
      return "統計學公式計算練習：第一波 " + statisticsExerciseList().length + " 題，涵蓋目前沒有直接官方考古題的 " + new Set(statisticsExerciseList().map(function (exercise) { return exercise.formulaId; })).size + " 條公式，附答案、計算步驟與常見錯誤。";
    }
    if (parts[0] === "statistics" && parts[1] === "formulas") {
      return "統計學公式專區：依 12 章、45 個學習重點順序整理 " + chapterFormulaCount(statisticsChapterFormulaLibrary()) + " 條公式，重複公式只保留第一次出現，並可連回所屬章節。";
    }
    if (parts[0] === "subject" && getSubject(parts[1])) {
      const subject = getSubject(parts[1]);
      return subject.name + "：" + subject.chapters.length + " 章、" + subjectSections(subject) + " 個學習單元；名詞、考試重點、公式與考古題。";
    }
    if (parts[0] === "investment" && parts[1] === "chapter-formulas") {
      return "投資學公式專區：依投資學章節順序整理 " + chapterFormulaCount(investmentChapterFormulaLibrary()) + " 條公式，重複公式只保留第一次出現，並可連回所屬章節。";
    }
    if (parts[0] === "investment" && parts[1] === "formulas") {
      return "投資學公式總表：32 條比例分析、66 條核心公式、7 項選擇權評價與 30 條 KaTeX 公式。";
    }
    if (parts[0] === "investment" && (parts[1] === "technical" || parts[1] === "technical-indicators")) {
      return "技術分析 50 指標：5 類指標、公式、參數、限制與章節連結。";
    }
    if (parts[0] === "lab" && parts[1] === "mermaid") {
      return "Mermaid × Pele 圖表總覽：17 張流程／樹狀／推導圖的 SVG／MMD 對照、.mmd 下載、全站風格與相關圖表連結。";
    }
    if (parts[0] === "models" && parts[1] === "macro") {
      return "總體經濟模型總覽：33 張章節模型圖、模型定義、變數、限制與 KaTeX 公式。";
    }
    if (parts[0] === "nobel") {
      return "17 組諾貝爾經濟學獎模型、58 屆年份與得主、KaTeX 公式與屆別切換。";
    }
    if (parts[0] === "chapter" && getChapter(parts[1])) {
      const chapter = getChapter(parts[1]);
      return chapterLabel(chapter) + " " + chapter.title + "：" + chapter.subjectName + "的名詞、考試重點、公式與考古題。";
    }
    if (parts[0] === "past-exams" && parts[1] === "written") {
      return "105–115 年 666 題計算／申論題，附完整參考解答、章節出處與題意檢核。";
    }
    if (parts[0] === "past-exams") {
      return "105–115 年 64 次、7,399 題選擇題（證券四科與期貨三科），逐選項解析、官方答案對照與考試／年度／科目篩選。";
    }
    if (parts[0] === "macro-current") {
      return "15 個近二年總經時事、20 則美國重大經濟新聞摘要、KaTeX 公式與考試框架。";
    }
    if (parts[0] === "question-groups") {
      return "依科目、章節與出題概念整理 8,065 題考古題：選擇題與計算題分開列出，可展開題目、解答與公式，並手動調整題組。";
    }
    if (parts[0] === "exam-forecast") {
      return "2026 年 12 月四科 97 題組／118 個部分考前猜題，含完整解答、39 條整合公式與敏感度分析。";
    }
    if (parts[0] === "review") {
      return "複習題：從考古題、計算／申論題與考前猜題加入的個人題目清單，儲存在瀏覽器 IndexedDB，可快速查看題目與參考解答。";
    }
    if (parts[0] === "sources") {
      return "29 個資料來源、官方連結、版本與查核紀錄。";
    }
    if (parts[0] === "about") {
      return "使用說明：章節閱讀、考古題練習、進度儲存與隱私。";
    }
    return DEFAULT_DESCRIPTION;
  }

  function setMetaContent(selector, value) {
    const node = document.head.querySelector(selector);
    if (node) {
      node.setAttribute("content", value);
    }
  }

  function updatePageMeta(route, title) {
    const description = routeDescription(route);
    setMetaContent('meta[name="description"]', description);
    setMetaContent('meta[property="og:description"]', description);
    setMetaContent('meta[name="twitter:description"]', description);
    setMetaContent('meta[property="og:title"]', title);
    setMetaContent('meta[name="twitter:title"]', title);
  }

  /* ---------------------- scrollable regions ---------------------- */
  /* KaTeX 的 inline-block 會讓 1–2px 的次像素誤差也變成 scroll container。
     這裡只把真正超出容器的公式／表格標成可捲動區域，並補上鍵盤焦點與名稱。 */

  const SCROLL_REGION_SELECTOR = [
    ".forecast-table-wrap",
    ".ratio-table-wrap",
    ".priority-table-wrap",
    ".written-table-wrap",
    ".written-answer-table-wrap",
    ".diagram-canvas",
    ".diagram-table",
    ".diagram-formula",
    ".option-formula",
    ".macro-current-formula-math",
    ".forecast-formula-math",
    ".written-stem-formula",
    ".nobel-year-canvas",
    ".formula-library-table .ratio-math",
    ".written-answer-table",
    ".diagram-code-panel pre",
    ".formula"
  ].join(",");

  let scrollRegionFrame = 0;
  let scrollRegionObserver = null;
  const scrollRegionOriginals = new WeakMap();

  function cleanScrollRegionText(value) {
    return String(value == null ? "" : value)
      .replace(/[\u200B-\u200D\uFEFF]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function truncateScrollRegionText(value, limit) {
    const text = cleanScrollRegionText(value);
    if (!text) return "";
    return text.length > limit ? text.slice(0, limit - 1) + "…" : text;
  }

  function nearestScrollRegionHeading(el) {
    let node = el;
    while (node && node !== main) {
      if (node.matches && node.matches("figure, section, article, details, .forecast-sensitivity-card")) {
        const heading = node.querySelector("figcaption, h2, h3, h4, summary");
        if (heading) {
          const text = truncateScrollRegionText(heading.textContent, 90);
          if (text) return text;
        }
      }
      node = node.parentElement;
    }
    return "";
  }

  function scrollRegionLabel(el) {
    const existing = cleanScrollRegionText(el.getAttribute("aria-label"));
    if (existing) return existing;

    if (el.classList.contains("inline-math") || el.classList.contains("written-answer-math")) {
      const rendered = el.querySelector(".katex-html");
      const text = truncateScrollRegionText(rendered ? rendered.textContent : el.textContent, 100);
      return "可橫向捲動的公式" + (text ? "：" + text : "");
    }

    if (el.matches("pre")) {
      return "可橫向捲動的程式碼";
    }

    if (el.matches(".diagram-canvas, .diagram-formula, .nobel-year-canvas")) {
      const text = nearestScrollRegionHeading(el);
      return "可橫向捲動的圖表" + (text ? "：" + text : "");
    }

    if (el.matches(".formula-library-table .ratio-math")) {
      const rendered = el.querySelector(".katex-html");
      const text = truncateScrollRegionText(rendered ? rendered.textContent : el.textContent, 100);
      return "可橫向捲動的公式" + (text ? "：" + text : "");
    }

    const table = el.matches("table") ? el : el.querySelector("table");
    if (table) {
      const caption = table.querySelector("caption");
      const text = caption ? truncateScrollRegionText(caption.textContent, 90) : nearestScrollRegionHeading(el);
      return "可橫向捲動的表格" + (text ? "：" + text : "");
    }

    const text = nearestScrollRegionHeading(el);
    return "可橫向捲動的內容" + (text ? "：" + text : "");
  }

  function hasFocusableScrollRegionChild(el) {
    const nodes = el.querySelectorAll('a[href], button, input, select, textarea, summary, [tabindex]:not([tabindex="-1"])');
    for (let index = 0; index < nodes.length; index += 1) {
      if (!nodes[index].closest('[aria-hidden="true"], [inert]')) return true;
    }
    return false;
  }

  function markScrollRegion(el, label) {
    if (!scrollRegionOriginals.has(el)) {
      scrollRegionOriginals.set(el, {
        tabindex: el.getAttribute("tabindex"),
        role: el.getAttribute("role"),
        ariaLabel: el.getAttribute("aria-label")
      });
    }
    const original = scrollRegionOriginals.get(el);
    el.classList.add("is-scrollable");
    el.setAttribute("data-scroll-region", "true");
    if (original.tabindex == null && !el.hasAttribute("tabindex")) el.setAttribute("tabindex", "0");
    if (original.role == null && !el.hasAttribute("role")) el.setAttribute("role", "group");
    if (original.ariaLabel == null) el.setAttribute("aria-label", label);
  }

  function clearScrollRegion(el) {
    el.classList.remove("is-scrollable");
    if (!el.hasAttribute("data-scroll-region")) return;
    el.removeAttribute("data-scroll-region");
    const original = scrollRegionOriginals.get(el);
    scrollRegionOriginals.delete(el);
    if (!original) return;
    if (original.tabindex == null) el.removeAttribute("tabindex");
    else el.setAttribute("tabindex", original.tabindex);
    if (original.role == null) el.removeAttribute("role");
    else el.setAttribute("role", original.role);
    if (original.ariaLabel == null) el.removeAttribute("aria-label");
    else el.setAttribute("aria-label", original.ariaLabel);
  }

  function refreshScrollableRegions() {
    if (!main) return;

    const mathNodes = Array.prototype.slice.call(main.querySelectorAll(".inline-math:not(.is-display), .written-answer-math:not(.is-display)"));
    const regionNodes = Array.prototype.slice.call(main.querySelectorAll(SCROLL_REGION_SELECTOR));
    mathNodes.forEach(clearScrollRegion);
    regionNodes.forEach(clearScrollRegion);

    const scrollableMath = mathNodes.filter(function (el) {
      if (el.closest('[aria-hidden="true"], [inert], details:not([open])')) return false;
      const katex = el.querySelector(".katex");
      const overflow = katex
        ? katex.getBoundingClientRect().width - el.clientWidth
        : el.scrollWidth - el.clientWidth;
      return overflow > (katex ? 0.5 : 2);
    });

    const scrollableRegions = regionNodes.filter(function (el) {
      if (el.closest('[aria-hidden="true"], [inert], details:not([open])')) return false;
      if (el.matches(".formula-library-table .ratio-math")) {
        const katex = el.querySelector(".katex");
        const overflow = katex
          ? katex.getBoundingClientRect().width - el.clientWidth
          : el.scrollWidth - el.clientWidth;
        return overflow > 2;
      }
      const style = window.getComputedStyle(el);
      const canScrollX = style.overflowX === "auto" || style.overflowX === "scroll";
      const canScrollY = style.overflowY === "auto" || style.overflowY === "scroll";
      /* 公式容器的垂直 overflow 多半是 KaTeX 上下標的次像素誤差，不應因此
         多出 Tab stop；真正需要垂直捲動的只有程式碼區塊。 */
      const checkVertical = el.matches("pre");
      return (canScrollX && el.scrollWidth - el.clientWidth > 2) ||
        (checkVertical && canScrollY && el.scrollHeight - el.clientHeight > 2);
    });

    scrollableMath.forEach(function (el) {
      markScrollRegion(el, scrollRegionLabel(el));
    });
    scrollableRegions.forEach(function (el) {
      if (hasFocusableScrollRegionChild(el)) return;
      markScrollRegion(el, scrollRegionLabel(el));
    });
  }

  function scheduleScrollRegionRefresh() {
    if (scrollRegionFrame) return;
    scrollRegionFrame = window.requestAnimationFrame(function () {
      scrollRegionFrame = 0;
      refreshScrollableRegions();
    });
  }

  function setupScrollRegionObservers() {
    if (scrollRegionObserver || !main) return;
    if (window.MutationObserver) {
      scrollRegionObserver = new MutationObserver(function () {
        scheduleScrollRegionRefresh();
      });
      scrollRegionObserver.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ["data-theme", "data-site-style"]
      });
      scrollRegionObserver.observe(main, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["open", "hidden"]
      });
    }
    document.addEventListener("toggle", scheduleScrollRegionRefresh, true);
    window.addEventListener("resize", scheduleScrollRegionRefresh, { passive: true });
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === "function") {
      document.fonts.ready.then(scheduleScrollRegionRefresh).catch(function () {
        /* 字型載入失敗時仍保留目前的量測結果。 */
      });
    }
    if (document.fonts && typeof document.fonts.addEventListener === "function") {
      document.fonts.addEventListener("loadingdone", scheduleScrollRegionRefresh);
    }
  }

  function scrollPageToTopInstant() {
    const root = document.documentElement;
    const previous = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    void root.offsetHeight;
    window.scrollTo(0, 0);
    root.style.scrollBehavior = previous;
  }

  function render() {
    const route = parseRoute();
    let html = "";
    let title = content.meta.title;
    const examBrand = "證券投資分析人員考試｜" + content.meta.title;

    if (route.parts.length === 0) {
      html = renderHome();
      title = "證券投資分析人員考試｜分析師備考站：總體經濟、投資學、會計學、證券法規";
    } else if ((route.parts[0] === "macro" && route.parts[1] === "evolution") || (route.parts[0] === "subject" && route.parts[1] === "macro" && route.query.get("evolution"))) {
      html = renderMacroEvolutionPage();
      title = "總體經濟學學派演進圖｜" + examBrand;
    } else if (route.parts[0] === "macro" && route.parts[1] === "special") {
      html = renderMacroSpecialPage();
      title = "總體經濟特殊情形圖解｜" + examBrand;
    } else if (route.parts[0] === "macro" && route.parts[1] === "formulas") {
      html = renderMacroFormulasPage();
      title = "總體經濟學公式專區｜" + examBrand;
    } else if (route.parts[0] === "statistics" && route.parts[1] === "practice") {
      html = renderStatisticsPracticePage();
      title = "統計學計算練習｜" + examBrand;
    } else if (route.parts[0] === "statistics" && route.parts[1] === "formulas") {
      html = renderStatisticsFormulasPage();
      title = "統計學公式專區｜" + examBrand;
    } else if (route.parts[0] === "subject" && getSubject(route.parts[1])) {
      const subject = getSubject(route.parts[1]);
      html = renderSubject(subject);
      title = subject.name + "｜" + examBrand;
    } else if (route.parts[0] === "investment" && route.parts[1] === "chapter-formulas") {
      html = renderInvestmentChapterFormulasPage();
      title = "投資學公式專區｜" + examBrand;
    } else if (route.parts[0] === "investment" && route.parts[1] === "formulas") {
      html = renderInvestmentFormulasPage();
      title = "投資學公式總表｜" + examBrand;
    } else if (route.parts[0] === "investment" && (route.parts[1] === "technical" || route.parts[1] === "technical-indicators")) {
      html = renderInvestmentTechnicalPage();
      title = "技術分析 50 指標｜" + examBrand;
    } else if (route.parts[0] === "lab" && route.parts[1] === "mermaid") {
      html = renderMermaidLab();
      title = "Mermaid × Pele 圖表總覽｜" + examBrand;
    } else if (route.parts[0] === "models" && route.parts[1] === "macro") {
      html = renderMacroModels();
      title = "總體經濟模型總覽｜" + examBrand;
    } else if (route.parts[0] === "nobel") {
      html = renderNobelPage();
      title = "歷年諾貝爾經濟學獎｜" + examBrand;
    } else if (route.parts[0] === "chapter" && getChapter(route.parts[1])) {
      const chapter = getChapter(route.parts[1]);
      html = renderChapter(chapter);
      title = chapterLabel(chapter) + " " + chapter.title + "｜" + examBrand;
    } else if (route.parts[0] === "past-exams" && route.parts[1] === "written") {
      html = renderWrittenExams(route.query.get("question"));
      title = "計算題與申論題｜" + examBrand;
    } else if (route.parts[0] === "past-exams") {
      html = renderPastExams(route.query.get("question"));
      title = "考古題練習庫｜" + examBrand;
    } else if (route.parts[0] === "macro-current") {
      html = renderMacroCurrentEvents();
      title = "近二年重要國際金融時事與總經政策｜" + examBrand;
    } else if (route.parts[0] === "question-groups") {
      html = renderQuestionGroupsPage(route.query.get("subject"), route.query.get("chapter"), route.query.get("group"), route.query.get("q"));
      title = "題組解析｜" + examBrand;
    } else if (route.parts[0] === "exam-forecast") {
      const forecastSubject = route.query.get("subject");
      const forecastLabel = { macro: "總體經濟學", investment: "投資學", accounting: "會計學", law: "證券法規" }[forecastSubject];
      html = renderExamForecastPage(forecastSubject);
      title = (forecastLabel || "2026 年 12 月") + "考前猜題｜" + examBrand;
    } else if (route.parts[0] === "review") {
      html = renderReviewPage();
      title = "複習題｜" + examBrand;
    } else if (route.parts[0] === "sources") {
      html = renderSources();
      title = "資料來源｜" + examBrand;
    } else if (route.parts[0] === "about") {
      html = renderAbout();
      title = "使用說明｜" + examBrand;
    } else {
      html = renderNotFound();
      title = "找不到頁面｜" + examBrand;
    }

    if (window.MermaidLab) {
      window.MermaidLab.reset();
    }
    main.innerHTML = html;
    closeTermTooltip();
    if (route.parts[0] === "chapter" && route.parts[1]) {
      const termChapter = getChapter(route.parts[1]);
      if (termChapter && termChapter.subjectId === "statistics") {
        decorateStatisticsTerms(main, termChapter);
        decorateStatisticsFormulaVariables(main, termChapter);
        upgradeStatisticsInlineFractions(main);
      }
    }
    if (suppressNextPageAnimation) {
      const page = main.querySelector(".page");
      if (page) page.classList.add("no-entry-animation");
      suppressNextPageAnimation = false;
    }
    refreshScrollableRegions();
    refreshReviewButtons(main);
    document.title = title;
    updatePageMeta(route, title);
    updateNav(route);
    updateProgressDisplays();
    setupSectionObserver();
    closeMobileMenu();

    if (route.parts[0] === "past-exams" && route.parts[1] !== "written") {
      restorePastFuzzySearch();
    } else if (route.parts[0] === "past-exams" && route.parts[1] === "written") {
      restoreWrittenFuzzySearch();
    } else if (route.parts[0] === "review") {
      ensureReviewExplanations();
    }

    if (route.parts[0] === "lab" && route.parts[1] === "mermaid" && route.query.get("diagram")) {
      const slug = route.query.get("diagram") || "";
      window.requestAnimationFrame(function () {
        const target = /^[a-z0-9-]+$/.test(slug) ? document.getElementById("mermaid-" + slug) : null;
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    } else if (route.parts[0] === "question-groups") {
      revealQuestionGroupTarget();
    } else if (route.parts[0] === "exam-forecast" && route.query.get("question")) {
      const questionId = route.query.get("question");
      window.requestAnimationFrame(function () {
        const targetId = forecastLegacyQuestionMap.get(questionId) || questionId;
        const target = document.getElementById("forecast-" + targetId);
        if (target) {
          target.open = true;
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    }

    if (route.parts[0] === "models" && route.parts[1] === "macro" && route.query.get("model")) {
      const modelAnchor = route.query.get("model") || "";
      window.requestAnimationFrame(function () {
        const target = /^model-macro-\d+-\d+(?:-\d+)?$/.test(modelAnchor) ? document.getElementById(modelAnchor) : null;
        if (target) {
          target.classList.remove("is-targeted");
          void target.offsetWidth;
          target.classList.add("is-targeted");
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          window.setTimeout(function () {
            target.classList.remove("is-targeted");
          }, 2600);
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    } else if (route.parts[0] === "models" && route.parts[1] === "macro" && route.query.get("chapter")) {
      const modelChapterId = route.query.get("chapter");
      window.requestAnimationFrame(function () {
        const target = document.getElementById("models-" + modelChapterId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    } else if (route.parts[0] === "nobel" && route.query.get("group")) {
      const groupId = route.query.get("group");
      window.requestAnimationFrame(function () {
        const target = document.getElementById("nobel-module-" + groupId) || document.getElementById("nobel-group-" + groupId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    } else if (route.parts[0] === "nobel" && route.query.get("year")) {
      const year = Number(route.query.get("year"));
      window.requestAnimationFrame(function () {
        const row = nobelRowForYear(year);
        const target = row ? document.getElementById("nobel-module-" + row.group) : null;
        if (target) {
          setNobelModuleYear(target, year, { syncSelect: true });
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    } else if (route.parts[0] === "nobel" && (route.query.get("table") || route.query.get("models"))) {
      const targetId = route.query.get("table") ? "nobel-table" : "nobel-models";
      window.requestAnimationFrame(function () {
        const target = document.getElementById(targetId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } else if (route.parts[0] === "past-exams" && route.parts[1] === "written" && route.query.get("question")) {
      const writtenId = route.query.get("question");
      window.requestAnimationFrame(function () {
        const target = document.getElementById("written-" + writtenId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } else if (route.parts[0] === "past-exams" && route.query.get("question")) {
      window.requestAnimationFrame(function () {
        const target = document.getElementById("past-exam-panel");
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    } else if (route.parts[0] === "macro-current" && route.query.get("event")) {
      const eventId = route.query.get("event") || "";
      window.requestAnimationFrame(function () {
        const target = document.getElementById("macro-event-" + eventId);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        } else {
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      });
    } else if (route.parts[0] === "chapter" && (route.query.get("section") || route.query.get("target") || route.query.get("highlight"))) {
      const sectionId = route.query.get("section") ? "section-" + route.query.get("section") : "";
      const targetId = route.query.get("target") || sectionId;
      const highlightQuery = route.query.get("highlight") || "";
      window.requestAnimationFrame(function () {
        const target = targetId
          ? (document.getElementById(targetId) || (sectionId ? document.getElementById(sectionId) : null))
          : document.querySelector(".chapter-content");
        if (target) {
          const disclosure = target.closest("details");
          if (disclosure) {
            disclosure.open = true;
          }
          const firstMark = highlightSearchMatches(target, highlightQuery);
          if (highlightQuery) {
            document.documentElement.classList.add("is-search-jump");
          }
          (firstMark || target).scrollIntoView({
            behavior: highlightQuery ? "auto" : "smooth",
            block: firstMark ? "center" : "start"
          });
          if (highlightQuery) {
            window.requestAnimationFrame(function () {
              window.requestAnimationFrame(function () {
                document.documentElement.classList.remove("is-search-jump");
              });
            });
          }
        }
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
    }

    window.requestAnimationFrame(updateReadingProgress);
  }

  /* ----------------------------- search ----------------------------- */
  /* 精確子字串搜尋優先；MiniSearch 只在第一次開啟搜尋時 lazy load，作為核心索引的模糊補位。 */

  function loadMiniSearch() {
    if (window.MiniSearch) {
      return Promise.resolve(window.MiniSearch);
    }
    if (miniSearchPromise) {
      return miniSearchPromise;
    }
    miniSearchPromise = new Promise(function (resolve, reject) {
      const script = document.createElement("script");
      const miniSearchFile = "vendor/minisearch.min.js";
      script.src = window.__assetUrl__ ? window.__assetUrl__(miniSearchFile) : (window.__ASSET_BASE__ || "assets/") + miniSearchFile;
      script.async = true;
      script.onload = function () {
        if (window.MiniSearch) {
          resolve(window.MiniSearch);
        } else {
          miniSearchPromise = null;
          reject(new Error("MiniSearch 載入後找不到 MiniSearch"));
        }
      };
      script.onerror = function () {
        miniSearchPromise = null;
        reject(new Error("無法載入 MiniSearch"));
      };
      document.head.appendChild(script);
    });
    return miniSearchPromise;
  }

  function ensureFuzzySearch() {
    if (fuzzyState.index) {
      return Promise.resolve(fuzzyState.index);
    }
    if (fuzzyState.promise) {
      return fuzzyState.promise;
    }
    const generation = fuzzyState.generation;
    fuzzyState.status = "loading";
    fuzzyState.promise = loadMiniSearch().then(function (MiniSearchCtor) {
      if (generation !== fuzzyState.generation) {
        return null;
      }
      const documents = searchState.fuzzyDocuments || [];
      if (!documents.length) {
        fuzzyState.status = "ready";
        fuzzyState.promise = null;
        return null;
      }
      const index = new MiniSearchCtor({
        fields: ["title", "sub", "text"],
        storeFields: ["type", "typeClass", "title", "sub", "href"],
        searchOptions: {
          prefix: true,
          fuzzy: 0.2,
          combineWith: "AND",
          boost: { title: 2, sub: 1.2 }
        }
      });
      index.addAll(documents);
      if (generation !== fuzzyState.generation) {
        return null;
      }
      fuzzyState.index = index;
      fuzzyState.status = "ready";
      fuzzyState.promise = null;
      return index;
    }).catch(function (error) {
      if (generation === fuzzyState.generation) {
        fuzzyState.status = "error";
        fuzzyState.promise = null;
      }
      throw error;
    });
    return fuzzyState.promise;
  }

  function performFuzzySearch(query, limit) {
    if (!fuzzyState.index) {
      return [];
    }
    const resultLimit = typeof limit === "number" ? Math.max(0, limit) : 24;
    if (!resultLimit) {
      return [];
    }
    return fuzzyState.index.search(query, {
      limit: Math.max(24, resultLimit)
    }).map(function (result) {
      return {
        id: result.id,
        type: result.type || "相似",
        typeClass: result.typeClass || "",
        title: result.title || "",
        sub: result.sub || "",
        href: result.href || "",
        relevance: Number(result.score) || 0,
        fuzzy: true
      };
    }).filter(function (result) {
      return Boolean(result.href) && searchScopeAllows(result);
    }).sort(function (a, b) {
      return b.relevance - a.relevance;
    }).slice(0, resultLimit);
  }

  function warmFuzzySearch() {
    if (fuzzyState.index || fuzzyState.status === "loading") {
      return;
    }
    ensureFuzzySearch().then(function (index) {
      if (index && searchOverlay && !searchOverlay.hidden && searchInput && searchInput.value.trim()) {
        renderSearchResults(searchInput.value);
      }
    }).catch(function (error) {
      if (window.console && typeof console.warn === "function") {
        console.warn("Fuzzy search unavailable:", error);
      }
    });
  }

  function updatePastSearchStatus(message, hidden) {
    if (!searchIndexStatus) {
      return;
    }
    if (hidden) {
      searchIndexStatus.hidden = true;
      return;
    }
    searchIndexStatus.hidden = false;
    searchIndexStatus.textContent = message;
  }

  function appendPastExamSearchIndex() {
    if (pastSearchLoaded) {
      return;
    }
    const data = Array.isArray(window.PAST_EXAM_SEARCH_INDEX) ? window.PAST_EXAM_SEARCH_INDEX : [];
    const subjectNames = {
      macro: "總體經濟學",
      investment: "投資學",
      accounting: "會計學",
      law: "證券法規",
      "futures-law": "期貨法規",
      "futures-risk": "風險管理",
      "futures-derivatives": "期貨與選擇權"
    };
    const pastFuzzyDocuments = [];
    data.forEach(function (question) {
      const isWritten = question.type === "written";
      const options = Array.isArray(question.options) ? question.options : [];
      const answer = Array.isArray(question.answer) ? question.answer : (question.answer ? [question.answer] : []);
      const text = [String(question.stem || "")].concat(options, answer).join(" ");
      const typeLabel = isWritten ? "計算／申論" : "考古題";
      const entry = {
        id: "past-" + question.id,
        type: "考古",
        typeClass: "",
        title: String(question.stem || "").slice(0, 90),
        sub: (question.year || "") + " 年 · " + (subjectNames[question.subject] || question.subject) + " · " + typeLabel,
        text: text,
        options: options,
        answer: answer,
        href: isWritten
          ? "#/past-exams/written?question=" + encodeURIComponent(question.id)
          : "#/past-exams?question=" + encodeURIComponent(question.id),
        nTitle: normalize(String(question.stem || "")),
        nSub: normalize((question.year || "") + " " + (subjectNames[question.subject] || question.subject) + " " + typeLabel),
        nText: normalize(text)
      };
      searchState.index.push(entry);
      pastFuzzyDocuments.push({
        id: entry.id,
        type: entry.type,
        typeClass: entry.typeClass,
        title: entry.title,
        sub: entry.sub,
        text: entry.text,
        href: entry.href
      });
    });
    searchState.fuzzyDocuments = (searchState.fuzzyDocuments || []).concat(pastFuzzyDocuments);
    if (fuzzyState.index) {
      fuzzyState.index.addAll(pastFuzzyDocuments);
    } else if (fuzzyState.status === "loading") {
      fuzzyState.generation += 1;
      fuzzyState.status = "idle";
      fuzzyState.promise = null;
      fuzzyState.index = null;
    }
    pastSearchLoaded = true;
    pastSearchLoading = false;
    updatePastSearchStatus("", true);
    if (searchOverlay && !searchOverlay.hidden && searchInput && searchInput.value.trim()) {
      renderSearchResults(searchInput.value);
    }
  }

  function preloadPastExamSearchIndex() {
    if (pastSearchLoaded || pastSearchLoading) {
      return;
    }
    if (Array.isArray(window.PAST_EXAM_SEARCH_INDEX) && window.PAST_EXAM_SEARCH_INDEX.length) {
      appendPastExamSearchIndex();
      return;
    }
    if (typeof window.__loadPastSearch !== "function") {
      updatePastSearchStatus("考古題索引尚未載入，請重新整理頁面。");
      return;
    }
    pastSearchLoading = true;
    updatePastSearchStatus("正在載入 8,065 題考古題索引…");
    window.__loadPastSearch().then(function () {
      appendPastExamSearchIndex();
    }).catch(function (error) {
      pastSearchLoading = false;
      updatePastSearchStatus("考古題索引載入失敗，請重新整理頁面。");
      if (window.console && typeof console.warn === "function") {
        console.warn("考古題搜尋索引載入失敗：", error);
      }
    });
  }

  function schedulePastExamSearchPreload() {
    const run = function () {
      preloadPastExamSearchIndex();
    };
    if (typeof window.requestIdleCallback === "function") {
      window.requestIdleCallback(run, { timeout: 2500 });
    } else {
      window.setTimeout(run, 400);
    }
  }

  function searchTextFromFormula(value) {
    return String(value || "")
      .replace(/\\[a-zA-Z]+/g, " ")
      .replace(/[{}$^_]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function searchTextFromTable(table) {
    if (!table) {
      return "";
    }
    return [
      table.title || "",
      Array.isArray(table.columns) ? table.columns.join(" ") : "",
      Array.isArray(table.rows) ? table.rows.map(function (row) {
        return Array.isArray(row) ? row.join(" ") : String(row || "");
      }).join(" ") : "",
      table.note || ""
    ].filter(Boolean).join(" ");
  }

  function searchTextFromDiagram(diagram) {
    if (!diagram) {
      return "";
    }
    const details = [];
    ["variables", "parameters"].forEach(function (field) {
      (Array.isArray(diagram[field]) ? diagram[field] : []).forEach(function (item) {
        if (Array.isArray(item)) {
          details.push(item.join(" "));
        } else if (item && typeof item === "object") {
          details.push([item.symbol, item.name, item.description].filter(Boolean).join(" "));
        } else if (item) {
          details.push(String(item));
        }
      });
    });
    return [
      diagram.title || "",
      diagram.caption || "",
      diagram.note || "",
      searchTextFromFormula(diagram.formula),
      details.join(" ")
    ].filter(Boolean).join(" ");
  }

  function searchTextFromSubsection(subsection, diagram) {
    if (!subsection) {
      return "";
    }
    return [
      subsection.title || "",
      Array.isArray(subsection.body) ? subsection.body.join(" ") : "",
      Array.isArray(subsection.highlights) ? subsection.highlights.join(" ") : "",
      searchTextFromTable(subsection.table),
      searchTextFromFormula(subsection.formula),
      subsection.formulaNote || "",
      searchTextFromDiagram(diagram)
    ].filter(Boolean).join(" ");
  }

  function searchTextFromSection(chapter, section, sectionIndex) {
    const formulaEntry = formulaTexFor(chapter, section);
    const subsectionDiagramKeys = new Set(
      (Array.isArray(section.subsections) ? section.subsections : [])
        .map(function (sub) { return sub.diagramKey; })
        .filter(Boolean)
    );
    const sectionDiagrams = getDiagrams(chapter.id, sectionIndex).filter(function (diagram) {
      return !subsectionDiagramKeys.has(diagram.key);
    });
    const ratioFormulas = chapter.subjectId === "investment" && section.layout !== "table-only"
      ? investmentRatioFormulas().filter(function (entry) {
          return entry.chapterId === chapter.id && entry.sectionTitle === section.title;
        })
      : [];
    const solution = examSolutionFor(chapter, sectionIndex + 1);
    const solutionText = solution ? [
      solution.focus || "",
      Array.isArray(solution.strategies) ? solution.strategies.join(" ") : "",
      Array.isArray(solution.examples) ? solution.examples.map(function (example) {
        return [
          example.takeaway || "",
          example.trap || "",
          Array.isArray(example.steps) ? example.steps.join(" ") : ""
        ].join(" ");
      }).join(" ") : ""
    ].join(" ") : "";
    const linkedRatioFormula = section.ratioFormulaId
      ? investmentRatioFormulas().find(function (entry) { return entry.id === section.ratioFormulaId; })
      : null;
    return [
      Array.isArray(section.body) ? section.body.join(" ") : "",
      Array.isArray(section.highlights) ? section.highlights.join(" ") : "",
      searchTextFromTable(section.table),
      Array.isArray(section.points) ? section.points.join(" ") : "",
      section.memory || "",
      searchTextFromFormula(section.formula),
      section.formulaNote || "",
      formulaEntry && formulaEntry.note ? formulaEntry.note : "",
      ratioFormulas.map(function (entry) {
        return [entry.name, entry.formula, entry.note].filter(Boolean).join(" ");
      }).join(" "),
      linkedRatioFormula ? [linkedRatioFormula.name, linkedRatioFormula.formula, linkedRatioFormula.note].filter(Boolean).join(" ") : "",
      sectionDiagrams.map(searchTextFromDiagram).join(" "),
      solutionText
    ].filter(Boolean).join(" ");
  }

  function buildSearchIndex() {
    const index = [];
    fuzzyState.index = null;
    fuzzyState.status = "idle";
    fuzzyState.promise = null;
    fuzzyState.generation += 1;

    allChapters.forEach(function (chapter) {
      index.push({
        type: "章",
        typeClass: "",
        title: chapterLabel(chapter) + " " + chapter.title,
        sub: chapter.subjectName + (chapter.partTitle ? " · " + chapter.partTitle : "") + " · " + chapter.sections.length + " " + subjectUnitLabel({ id: chapter.subjectId }),
        text: chapter.title + " " + chapter.summary,
        href: "#/chapter/" + chapter.id,
        chapterId: chapter.id,
        sectionIndex: null
      });

      chapter.sections.forEach(function (section, sectionIndex) {
        const sectionHref = "#/chapter/" + chapter.id + "?section=" + (sectionIndex + 1);
        const sectionContext = chapter.subjectName + " · " + chapterLabel(chapter) + " " + chapter.title;
        index.push({
          type: isFocusSection({ id: chapter.subjectId }, section) ? "重點" : "節",
          typeClass: "",
          title: sectionDisplayTitle(section),
          sub: sectionContext,
          text: searchTextFromSection(chapter, section, sectionIndex),
          href: sectionHref,
          target: "section-" + (sectionIndex + 1),
          chapterId: chapter.id,
          sectionIndex: sectionIndex + 1
        });

        const subsectionDiagramKeys = new Set(
          (Array.isArray(section.subsections) ? section.subsections : [])
            .map(function (sub) { return sub.diagramKey; })
            .filter(Boolean)
        );
        (Array.isArray(section.subsections) ? section.subsections : []).forEach(function (sub, subIndex) {
          const boundDiagram = sub.diagramKey ? diagrams[sub.diagramKey] : null;
      const diagram = boundDiagram ? Object.assign({ key: sub.diagramKey }, boundDiagram) : null;
          const text = searchTextFromSubsection(sub, diagram);
          if (!text) {
            return;
          }
          index.push({
            type: "小節",
            typeClass: "",
            title: sub.title || "補充 " + (subIndex + 1),
            sub: sectionContext + " · " + sectionDisplayTitle(section),
            text: text,
            href: sectionHref,
            target: "section-" + (sectionIndex + 1) + "-sub-" + (subIndex + 1),
            chapterId: chapter.id,
            sectionIndex: sectionIndex + 1
          });
        });

        getDiagrams(chapter.id, sectionIndex).filter(function (diagram) {
          return !subsectionDiagramKeys.has(diagram.key);
        }).forEach(function (diagram) {
          const text = searchTextFromDiagram(diagram);
          if (!text) {
            return;
          }
          index.push({
            type: "圖表",
            typeClass: "",
            title: diagram.title || "章節圖表",
            sub: sectionContext + " · " + sectionDisplayTitle(section),
            text: text,
            href: sectionHref,
            target: diagramAnchorId(diagram.key),
            chapterId: chapter.id,
            sectionIndex: sectionIndex + 1
          });
        });

        section.terms.forEach(function (term, termIndex) {
          index.push({
            type: "名詞",
            typeClass: "term",
            title: term[0],
            sub: chapter.title + " · " + sectionDisplayTitle(section),
            text: term[1],
            href: sectionHref,
            target: "section-" + (sectionIndex + 1) + "-term-" + (termIndex + 1),
            chapterId: chapter.id,
            sectionIndex: sectionIndex + 1
          });
        });
      });
    });

    (forecastData.questions || []).forEach(function (question) {
      const subject = getSubject(question.subject);
      index.push({
        type: "考前",
        typeClass: "",
        title: question.title,
        sub: (subject ? subject.name : question.subject) + " · " + question.topic + " · " + question.level,
        text: Array.isArray(question.parts)
          ? question.parts.map(function (part) { return [part.title, part.scenario].concat(part.ask || []).join(" "); }).join(" ")
          : [question.scenario].concat(question.ask || []).join(" "),
        href: "#/exam-forecast?subject=" + question.subject + "&question=" + encodeURIComponent(question.id)
      });
    });

    searchState.fuzzyDocuments = index.map(function (entry, entryIndex) {
      return Object.assign({}, entry, {
        id: "core-" + entryIndex
      });
    });
    searchState.index = searchState.fuzzyDocuments.map(function (entry) {
      return Object.assign({}, entry, {
        nTitle: normalize(entry.title),
        nSub: normalize(entry.sub),
        nText: normalize(entry.text)
      });
    });
    if (Array.isArray(window.PAST_EXAM_SEARCH_INDEX) && window.PAST_EXAM_SEARCH_INDEX.length) {
      pastSearchLoaded = false;
      appendPastExamSearchIndex();
    }
  }

  function searchScopeLabel(scope) {
    return {
      all: "全部",
      core: "章節名詞",
      past: "考古題"
    }[scope] || "全部";
  }

  function searchScopeAllows(result) {
    const scope = searchState.scope;
    if (scope === "all") {
      return true;
    }
    const type = result && result.type;
    if (scope === "past") {
      return type === "考古";
    }
    return ["章", "節", "重點", "小節", "圖表", "名詞"].indexOf(type) !== -1;
  }

  function syncSearchScopeButtons() {
    document.querySelectorAll("[data-search-scope]").forEach(function (button) {
      const active = button.dataset.searchScope === searchState.scope;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", active ? "true" : "false");
    });
  }

  function setSearchScope(scope) {
    if (["all", "core", "past"].indexOf(scope) === -1 || scope === searchState.scope) {
      return;
    }
    searchState.scope = scope;
    syncSearchScopeButtons();
    if (searchInput) {
      renderSearchResults(searchInput.value);
    }
  }

  function performSearch(query) {
    const normalizedQuery = normalize(query);
    if (!normalizedQuery) {
      return [];
    }

    return searchState.index.filter(searchScopeAllows).map(function (entry) {
      const titleIndex = entry.nTitle.indexOf(normalizedQuery);
      const subIndex = entry.nSub.indexOf(normalizedQuery);
      const textIndex = entry.nText.indexOf(normalizedQuery);
      if (titleIndex === -1 && subIndex === -1 && textIndex === -1) {
        return null;
      }
      let relevance = 0;
      if (titleIndex !== -1) {
        relevance = 1000 - Math.min(titleIndex, 200) - Math.min(entry.nTitle.length, 500) * 0.02;
      } else if (subIndex !== -1) {
        relevance = 700 - Math.min(subIndex, 200) - Math.min(entry.nSub.length, 500) * 0.02;
      } else {
        relevance = 400 - Math.min(textIndex, 200);
      }
      const occurrences = entry.nText.split(normalizedQuery).length - 1;
      relevance += Math.min(occurrences, 8) * 2;
      return { entry: entry, relevance: relevance };
    }).filter(Boolean).sort(function (a, b) {
      return b.relevance - a.relevance || a.entry.title.localeCompare(b.entry.title, "zh-Hant");
    }).slice(0, 24).map(function (item) {
      return Object.assign({}, item.entry, { relevance: item.relevance });
    });
  }

  function characterBigrams(value) {
    const text = normalize(value);
    const grams = new Set();
    if (!text) {
      return grams;
    }
    if (text.length === 1) {
      grams.add(text);
      return grams;
    }
    for (let index = 0; index < text.length - 1; index += 1) {
      grams.add(text.slice(index, index + 2));
    }
    return grams;
  }

  function characterFuzzyScore(queryGrams, value) {
    if (!queryGrams.size) {
      return 0;
    }
    const grams = characterBigrams(value);
    if (!grams.size) {
      return 0;
    }
    let overlap = 0;
    queryGrams.forEach(function (gram) {
      if (grams.has(gram)) {
        overlap += 1;
      }
    });
    const coverage = overlap / queryGrams.size;
    const dice = (2 * overlap) / (queryGrams.size + grams.size);
    return coverage * 0.75 + dice * 0.25;
  }

  function performCharacterFuzzySearch(query, limit) {
    const normalizedQuery = normalize(query);
    if (normalizedQuery.length < 3) {
      return [];
    }
    const queryGrams = characterBigrams(normalizedQuery);
    return searchState.index.filter(searchScopeAllows).map(function (entry) {
      const titleScore = characterFuzzyScore(queryGrams, entry.nTitle);
      const textScore = characterFuzzyScore(queryGrams, entry.nText);
      const score = Math.max(titleScore, textScore * 0.95);
      return { entry: entry, score: score };
    }).filter(function (item) {
      return item.score >= 0.45;
    }).sort(function (a, b) {
      return b.score - a.score || a.entry.title.localeCompare(b.entry.title, "zh-Hant");
    }).slice(0, typeof limit === "number" ? Math.max(0, limit) : 6).map(function (item) {
      return Object.assign({}, item.entry, {
        relevance: 40 + item.score * 60,
        fuzzy: true,
        characterFuzzy: true
      });
    });
  }

  function searchHref(result, query) {
    const base = result.href || ("#/chapter/" + result.chapterId + (result.sectionIndex ? "?section=" + result.sectionIndex : ""));
    if (!result.chapterId) {
      return base;
    }
    const queryIndex = base.indexOf("?");
    const path = queryIndex === -1 ? base : base.slice(0, queryIndex);
    const params = new URLSearchParams(queryIndex === -1 ? "" : base.slice(queryIndex + 1));
    if (result.target) {
      params.set("target", result.target);
    }
    if (query) {
      params.set("highlight", query);
    }
    const search = params.toString();
    return path + (search ? "?" + search : "");
  }

  function highlightSearchMatches(root, query) {
    if (!root) {
      return null;
    }
    const needle = String(query || "").trim();
    if (needle.length < 2) {
      return null;
    }
    const lowerNeedle = foldSearchVariants(needle).toLowerCase();
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        const parent = node.parentElement;
        if (!parent || !node.nodeValue || !node.nodeValue.trim()) {
          return NodeFilter.FILTER_REJECT;
        }
        if (parent.closest(".katex, svg, script, style, textarea, input, .sr-only, .term-ref, mark.search-highlight")) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    const nodes = [];
    while (walker.nextNode()) {
      nodes.push(walker.currentNode);
    }
    let firstMark = null;
    let count = 0;
    nodes.forEach(function (node) {
      if (count >= 30) {
        return;
      }
      const text = node.nodeValue;
      const lower = foldSearchVariants(text).toLowerCase();
      let index = lower.indexOf(lowerNeedle);
      if (index === -1) {
        return;
      }
      const fragment = document.createDocumentFragment();
      let last = 0;
      while (index !== -1 && count < 30) {
        fragment.appendChild(document.createTextNode(text.slice(last, index)));
        const mark = document.createElement("mark");
        mark.className = "search-highlight";
        mark.textContent = text.slice(index, index + needle.length);
        fragment.appendChild(mark);
        if (!firstMark) {
          firstMark = mark;
        }
        count += 1;
        last = index + needle.length;
        index = lower.indexOf(lowerNeedle, last);
      }
      fragment.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(fragment, node);
    });
    return firstMark;
  }

  function renderSearchResults(query) {
    if (!searchResults) {
      return;
    }

    const trimmed = query.trim();
    if (!trimmed) {
      searchState.results = [];
      searchState.active = -1;
      const macroSubject = getSubject("macro");
      const macroModelTotal = countMacroModels(macroModelGroups());
      const nobelTotal = countNobelModels(nobelGroupsWithDiagrams());
      const nobelYears = Array.isArray(nobelData.rows) ? nobelData.rows.length : 0;
      const scopeNote = searchState.scope === "all"
        ? ""
        : '<div class="search-scope-note">目前範圍：' + searchScopeLabel(searchState.scope) + '，輸入關鍵字開始搜尋。</div>';
      searchResults.innerHTML = [
        scopeNote,
        '<div class="search-group-label">快速前往</div>',
        '<a class="search-result" href="#/subject/macro"><span class="result-type">科目</span><span><strong>總體經濟學</strong><small>國民所得、貨幣、政策、成長與開放經濟</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/macro/evolution"><span class="result-type">圖解</span><span><strong>總體經濟學學派演進圖</strong><small>古典、凱因斯、貨幣、新古典、新凱因斯與現代研究前沿</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/macro/special"><span class="result-type">圖解</span><span><strong>總體經濟特殊情形圖解</strong><small>' + (Array.isArray(window.MACRO_SPECIAL_CASES) ? window.MACRO_SPECIAL_CASES.length : 21) + ' 張特殊情形圖、' + (Array.isArray(window.MACRO_SPECIAL_GROUPS) ? window.MACRO_SPECIAL_GROUPS.length : 15) + ' 個模型組別與對照總表</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/macro/formulas"><span class="result-type">公式</span><span><strong>總體經濟學公式專區</strong><small>依第 1–14 章順序整理 ' + chapterFormulaCount(macroFormulaLibrary()) + ' 條公式，重複公式只保留第一次出現</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/investment/chapter-formulas"><span class="result-type">公式</span><span><strong>投資學公式專區</strong><small>依投資學章節順序整理 ' + chapterFormulaCount(investmentChapterFormulaLibrary()) + ' 條公式，重複公式只保留第一次出現</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/statistics/formulas"><span class="result-type">公式</span><span><strong>統計學公式專區</strong><small>依 12 章、45 個學習重點整理 ' + chapterFormulaCount(statisticsChapterFormulaLibrary()) + ' 條公式，重複公式只保留第一次出現</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/statistics/practice"><span class="result-type">練習</span><span><strong>統計學計算練習</strong><small>第一波 ' + statisticsExerciseList().length + ' 題，涵蓋目前沒有直接官方考古題的公式；附答案、步驟與常見錯誤</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/subject/investment"><span class="result-type">科目</span><span><strong>投資學</strong><small>金融體系、利率與各類金融工具</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/subject/accounting"><span class="result-type">科目</span><span><strong>會計學</strong><small>現金與存貨、金融資產、報表分析與資本預算</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/past-exams"><span class="result-type">題庫</span><span><strong>考古題練習庫</strong><small>105–115 年證券與期貨選擇題；進入後可用題幹關鍵字搜尋</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/models/macro"><span class="result-type">模型</span><span><strong>總體經濟模型總覽</strong><small>' + macroModelTotal + ' 張章節模型圖，依 ' + (macroSubject ? macroSubject.chapters.length : 13) + ' 章整理；諾貝爾 17 組模型另見模型頁</small></span><span class="result-arrow">→</span></a>',
        '<a class="search-result" href="#/nobel"><span class="result-type">年表</span><span><strong>歷年諾貝爾經濟學獎</strong><small>' + nobelYears + ' 屆得主、代表模型與 ' + nobelTotal + ' 組 SVG 圖解</small></span><span class="result-arrow">→</span></a>',
        '<div class="search-group-label">試試這些名詞</div>',
        '<button class="search-result" type="button" data-query="GDP"><span class="result-type term">名詞</span><span><strong>GDP</strong><small>國內生產毛額</small></span><span class="result-arrow">→</span></button>',
        '<button class="search-result" type="button" data-query="菲利浦曲線"><span class="result-type term">名詞</span><span><strong>菲利浦曲線</strong><small>通膨與失業的短期取捨</small></span><span class="result-arrow">→</span></button>',
        '<button class="search-result" type="button" data-query="存續期間"><span class="result-type term">名詞</span><span><strong>存續期間</strong><small>債券價格對利率的敏感度</small></span><span class="result-arrow">→</span></button>',
        '<button class="search-result" type="button" data-query="存貨"><span class="result-type term">名詞</span><span><strong>存貨</strong><small>成本流動、評價與錯誤影響</small></span><span class="result-arrow">→</span></button>',
        '<button class="search-result" type="button" data-query="每股盈餘"><span class="result-type term">名詞</span><span><strong>每股盈餘</strong><small>基本與稀釋每股盈餘</small></span><span class="result-arrow">→</span></button>'
      ].join("");
      return;
    }

    const exactResults = performSearch(trimmed);
    const canFuzzy = trimmed.length >= 2;
    if (canFuzzy && fuzzyState.status === "idle") {
      warmFuzzySearch();
    }

    const exactIds = new Set(exactResults.map(function (result) { return result.id; }).filter(Boolean));
    const fuzzyLimit = Math.min(6, Math.max(0, 24 - exactResults.length));
    let fuzzyResults = [];
    if (canFuzzy && fuzzyState.index) {
      fuzzyResults = performFuzzySearch(trimmed, fuzzyLimit).filter(function (result) {
        return !result.id || !exactIds.has(result.id);
      });
    }
    if (canFuzzy && exactResults.length < 3) {
      const fuzzyIds = new Set(fuzzyResults.map(function (result) { return result.id; }).filter(Boolean));
      const characterResults = performCharacterFuzzySearch(trimmed, fuzzyLimit).filter(function (result) {
        return !exactIds.has(result.id) && !fuzzyIds.has(result.id);
      });
      fuzzyResults = fuzzyResults.concat(characterResults).sort(function (a, b) {
        return (b.relevance || 0) - (a.relevance || 0);
      });
    }

    const results = exactResults.concat(fuzzyResults);
    searchState.results = results;
    searchState.active = results.length ? 0 : -1;

    if (!results.length) {
      const loading = canFuzzy && (fuzzyState.status === "loading" || fuzzyState.status === "idle");
      const scopeText = searchState.scope === "past"
        ? "考古題"
        : searchState.scope === "core"
          ? "章節或名詞"
          : "章節、名詞或考古題";
      const examples = searchState.scope === "past" ? "存續期間、利率、匯率" : "GDP、利率、匯率";
      searchResults.innerHTML = '<div class="search-empty">找不到「' + escapeHtml(trimmed) + '」相關的' + scopeText + '。<br>試試較短的關鍵字，例如 ' + examples + '。' +
        (loading ? '<br><span class="search-fuzzy-loading">正在建立模糊搜尋…</span>' : "") + "</div>";
      return;
    }

    let resultIndex = 0;
    function renderResult(result) {
      const active = resultIndex === 0 ? " is-active" : "";
      resultIndex += 1;
      return [
        '<a class="search-result' + active + '" href="' + escapeHtml(searchHref(result, trimmed)) + '">',
        '  <span class="result-type ' + escapeHtml(result.typeClass) + '">' + escapeHtml(result.type) + "</span>",
        "  <span><strong>" + renderSearchText(result.title) + "</strong><small>" + renderSearchText(result.sub) + "</small></span>",
        '  <span class="result-arrow" aria-hidden="true">→</span>',
        "</a>"
      ].join("");
    }

    const exactMarkup = exactResults.map(renderResult).join("");
    const fuzzyMarkup = fuzzyResults.map(renderResult).join("");
    const fuzzyLabel = fuzzyResults.length
      ? '<div class="search-group-label">' + (exactResults.length ? "相似結果（模糊搜尋 · 依相關度）" : "找不到完全符合，以下是相似結果（依相關度）") + "</div>"
      : "";
    const loadingNote = !fuzzyResults.length && canFuzzy &&
      (fuzzyState.status === "loading" || fuzzyState.status === "idle")
      ? '<div class="search-fuzzy-loading">正在建立模糊搜尋…</div>'
      : "";
    searchResults.innerHTML = exactMarkup + fuzzyLabel + fuzzyMarkup + loadingNote;
  }

  function moveSearchActive(delta) {
    const links = Array.from(searchResults.querySelectorAll(".search-result[href]"));
    if (!links.length) {
      return;
    }
    searchState.active = (searchState.active + delta + links.length) % links.length;
    links.forEach(function (link, index) {
      link.classList.toggle("is-active", index === searchState.active);
    });
    links[searchState.active].scrollIntoView({ block: "nearest" });
  }

  function setSearchBackgroundInert(enabled) {
    Array.from(document.body.children).forEach(function (element) {
      if (element === searchOverlay || /^(SCRIPT|STYLE|LINK|META)$/.test(element.tagName)) {
        return;
      }
      if (enabled) {
        if (!element.hasAttribute("inert")) {
          element.dataset.searchInert = "true";
          element.setAttribute("inert", "");
        }
      } else if (element.dataset.searchInert === "true") {
        element.removeAttribute("inert");
        delete element.dataset.searchInert;
      }
    });
  }

  function searchFocusableElements() {
    if (!searchOverlay) {
      return [];
    }
    const selector = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
    return Array.from(searchOverlay.querySelectorAll(selector)).filter(function (element) {
      return !element.hidden && element.getClientRects().length > 0;
    });
  }

  function openSearch() {
    if (!searchOverlay || !searchInput) {
      return;
    }
    if (!searchOverlay.hidden) {
      searchInput.focus();
      return;
    }
    const activeElement = document.activeElement;
    searchReturnFocus = activeElement && activeElement !== document.body && typeof activeElement.focus === "function"
      ? activeElement
      : searchOpenButton;
    searchOverlay.hidden = false;
    setSearchBackgroundInert(true);
    if (header) {
      header.classList.remove("is-header-hidden");
    }
    document.body.classList.remove("header-hidden");
    document.body.classList.add("search-open");
    if (searchOpenButton) searchOpenButton.setAttribute("aria-expanded", "true");
    searchInput.value = "";
    syncSearchScopeButtons();
    renderSearchResults("");
    preloadPastExamSearchIndex();
    warmFuzzySearch();
    window.setTimeout(function () {
      searchInput.focus();
    }, 40);
  }

  function closeSearch() {
    if (!searchOverlay || !searchInput || searchOverlay.hidden) {
      return;
    }
    searchOverlay.hidden = true;
    setSearchBackgroundInert(false);
    document.body.classList.remove("search-open");
    if (searchOpenButton) searchOpenButton.setAttribute("aria-expanded", "false");
    searchInput.value = "";
    searchState.results = [];
    searchState.active = -1;
    if (searchResults) {
      searchResults.innerHTML = "";
    }
    const focusTarget = searchReturnFocus && document.contains(searchReturnFocus) ? searchReturnFocus : searchOpenButton;
    searchReturnFocus = null;
    if (focusTarget) {
      try {
        focusTarget.focus({ preventScroll: true });
      } catch (error) {
        focusTarget.focus();
      }
    }
  }

  function activateSearchResult() {
    const links = searchResults.querySelectorAll(".search-result[href]");
    if (!links.length) {
      return;
    }
    const active = links[searchState.active] || links[0];
    if (active) {
      closeSearch();
      active.click();
    }
  }

  /* ----------------------------- theme / menu ----------------------------- */

  function updateThemeOptions() {
    if (!themeOptions.length) {
      return;
    }
    const current = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    themeOptions.forEach(function (button) {
      const active = button.getAttribute("data-theme-option") === current;
      button.setAttribute("aria-pressed", active ? "true" : "false");
      button.classList.toggle("is-active", active);
    });
  }

  function setTheme(next) {
    const theme = next === "dark" ? "dark" : "light";
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch (error) {
      /* ignore storage errors */
    }
    updateThemeOptions();
    document.dispatchEvent(new CustomEvent("settings-menu-close"));
  }

  function closeMobileMenu() {
    if (!mainNav || !menuToggle) {
      return;
    }
    mainNav.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  function toggleMobileMenu() {
    if (!mainNav || !menuToggle) {
      return;
    }
    const isOpen = mainNav.classList.toggle("is-open");
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
  }

  /* ----------------------------- events ----------------------------- */

  function copyCurrentLink() {
    const url = window.location.href;
    const done = function () {
      toast("已複製本章連結");
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(done).catch(function () {
        fallbackCopy(url, done);
      });
    } else {
      fallbackCopy(url, done);
    }
  }

  function fallbackCopy(text, done) {
    const input = document.createElement("textarea");
    input.value = text;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    try {
      document.execCommand("copy");
      done();
    } catch (error) {
      toast("複製失敗，請手動複製網址");
    }
    document.body.removeChild(input);
  }

  function resetProgress() {
    if (!window.confirm("確定要清除所有章節的完成進度嗎？此動作無法復原。")) {
      return;
    }
    progress = new Set();
    saveProgress();
    updateProgressDisplays();
    toast("已清除章節進度");
  }

  function resetPracticeProgress() {
    if (!window.confirm("確定要清除所有考古題作答紀錄嗎？此動作無法復原。")) {
      return;
    }
    if (practiceState) {
      practiceState.answers.clear();
      practiceAnswersCleared = false;
      practiceClearedAnswerIds.clear();
      practiceState.selected = null;
      practiceState.revealed = false;
      practiceState.browseRevealed.clear();
      practiceState.browseAll = false;
      practiceMockAnswers.clear();
      practiceMockRevealed.clear();
      savePracticeAnswers();
      savePracticeMockState();
      if (document.getElementById("past-exam-panel")) {
        practiceRefreshSidebarAnsweredState();
        practiceRefreshPanel();
      }
    } else {
      try {
        window.localStorage.removeItem(PRACTICE_PROGRESS_KEY);
        window.localStorage.removeItem(PRACTICE_MOCK_PROGRESS_KEY);
      } catch (error) {
        /* localStorage 可能被停用。 */
      }
    }
    reviewAnswerCache = null;
    reviewAnswersCleared = false;
    reviewClearedAnswerIds.clear();
    reviewState.wrongOnly = false;
    reviewState.wrongPreviousKey = "";
    toast("已清除考古題紀錄");
  }

  function applyForecastFilters() {
    const bar = document.querySelector("[data-forecast-filter-bar]");
    if (!bar) return;
    const keyword = (bar.querySelector("[data-forecast-search]")?.value || "").trim().toLowerCase();
    const level = bar.querySelector("[data-forecast-level]")?.value || "all";
    const type = bar.querySelector("[data-forecast-type]")?.value || "all";
    const topic = bar.querySelector("[data-forecast-topic]")?.value || "all";
    let visible = 0;
    const cards = Array.from(document.querySelectorAll(".forecast-question"));
    cards.forEach(function (card) {
      const levels = (card.dataset.levels || card.dataset.level || "").split(" ");
      const haystack = (card.textContent || "").toLowerCase();
      const ok = (!keyword || haystack.indexOf(keyword) !== -1) &&
        (level === "all" || levels.indexOf(level) !== -1) &&
        (type === "all" || card.dataset.type === type) &&
        (topic === "all" || card.dataset.topic === topic);
      card.hidden = !ok;
      if (ok) visible += 1;
    });
    const count = bar.querySelector("[data-forecast-filter-count]");
    if (count) count.textContent = "顯示 " + visible + " / " + cards.length + " 題組";
  }

  function bindEvents() {
    if (header) {
      header.addEventListener("focusin", function () {
        headerKeyboardFocus = lastHeaderInputWasKeyboard;
        header.classList.remove("is-header-hidden");
        document.body.classList.remove("header-hidden");
      });
      header.addEventListener("focusout", function (event) {
        if (!header.contains(event.relatedTarget)) {
          headerKeyboardFocus = false;
        }
      });
    }
    document.addEventListener("keydown", function () {
      lastHeaderInputWasKeyboard = true;
    }, true);
    document.addEventListener("pointerdown", function () {
      lastHeaderInputWasKeyboard = false;
      headerKeyboardFocus = false;
    }, true);
    document.addEventListener("wheel", function () {
      lastHeaderInputWasKeyboard = false;
      headerKeyboardFocus = false;
    }, { capture: true, passive: true });

    document.addEventListener("click", function (event) {
      const target = event.target && event.target.closest ? event.target : null;
      const formulaTrigger = target ? target.closest("[data-formula-derivation]") : null;
      if (formulaTrigger) {
        event.preventDefault();
        openFormulaDerivation(formulaTrigger.getAttribute("data-formula-derivation"), formulaTrigger);
        return;
      }
      const tocLink = target ? target.closest(".macro-formula-toc-link") : null;
      if (tocLink && !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        const destination = document.getElementById(tocLink.getAttribute("data-target") || "");
        if (destination) {
          event.preventDefault();
          destination.scrollIntoView({ behavior: "smooth", block: "start" });
          return;
        }
      }
      const routeLink = target ? target.closest('a[href^="#/"]') : null;
      if (!routeLink || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const href = routeLink.getAttribute("href") || "";
      if (!href || href === location.hash) return;
      suppressNextPageAnimation = true;
    });

    document.addEventListener("keydown", function (event) {
      if (!formulaDerivationModal || formulaDerivationModal.hidden) {
        return;
      }
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        closeFormulaDerivation();
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const focusables = formulaDerivationFocusables();
      if (!focusables.length) {
        event.preventDefault();
        const dialog = formulaDerivationModal.querySelector(".formula-derivation-dialog");
        if (dialog) {
          dialog.focus();
        }
        return;
      }
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !formulaDerivationModal.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last || !formulaDerivationModal.contains(active)) {
        event.preventDefault();
        first.focus();
      }
      event.stopPropagation();
    }, true);

    window.addEventListener("hashchange", function () {
      closeFormulaDerivation();
      closeStatConceptTooltip(false);
      const nextRoute = parseRoute();
      if (!(nextRoute.parts[0] === "past-exams" && nextRoute.parts[1] !== "written")) {
        pastFuzzyQuery = "";
      }
      if (!(nextRoute.parts[0] === "past-exams" && nextRoute.parts[1] === "written")) {
        writtenFuzzyQuery = "";
      }
      closeSearch();
      closePracticeScopeEditor();
      hydrateData();
      practiceState = null;
      writtenState = null;
      render();
      updateReadingProgress();
      scrollPageToTopInstant();
    });

    window.addEventListener("scroll", updateReadingProgress, { passive: true });
    window.addEventListener("resize", updateReadingProgress);

    document.addEventListener("toggle", function (event) {
      const details = event.target;
      if (details && details.classList && details.classList.contains("law-answer") && details.open) {
        hydrateLawAnswer(details);
      }
    }, true);

    themeOptions.forEach(function (button) {
      button.addEventListener("click", function () {
        setTheme(button.getAttribute("data-theme-option"));
      });
    });

    document.addEventListener("click", function (event) {
      const chip = event.target.closest(".stat-concept-chip");
      if (chip) {
        event.preventDefault();
        toggleStatConceptTooltip(chip);
        return;
      }
      if (statConceptTooltip && !statConceptTooltip.hidden && !event.target.closest("#stat-concept-tooltip")) {
        closeStatConceptTooltip(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && statConceptTooltip && !statConceptTooltip.hidden) {
        closeStatConceptTooltip(true);
      }
    });

    window.addEventListener("resize", function () {
      if (statConceptTooltip && !statConceptTooltip.hidden && statConceptTooltipTrigger) {
        positionStatConceptTooltip(statConceptTooltipTrigger);
      }
    });

    window.addEventListener("scroll", function () {
      if (statConceptTooltip && !statConceptTooltip.hidden) {
        closeStatConceptTooltip(false);
      }
    }, { passive: true });

    if (menuToggle) {
      menuToggle.addEventListener("click", toggleMobileMenu);
    }

    if (mainNav) {
      mainNav.addEventListener("click", function (event) {
        if (event.target.closest("a")) {
          const dropdown = event.target.closest(".nav-dropdown");
          if (dropdown) {
            dropdown.removeAttribute("open");
          }
          closeMobileMenu();
        }
      });
    }

    if (searchOpenButton) {
      searchOpenButton.addEventListener("click", openSearch);
    }

    if (searchCloseButton) {
      searchCloseButton.addEventListener("click", closeSearch);
    }

    if (searchOverlay) {
      searchOverlay.addEventListener("click", function (event) {
        if (event.target === searchOverlay) {
          closeSearch();
        }
      });
    }

    document.querySelectorAll("[data-search-scope]").forEach(function (button) {
      button.addEventListener("click", function () {
        setSearchScope(button.dataset.searchScope);
      });
    });

    if (searchInput) {
      searchInput.addEventListener("input", function () {
        renderSearchResults(searchInput.value);
      });

      searchInput.addEventListener("keydown", function (event) {
        if (event.key === "ArrowDown") {
          event.preventDefault();
          moveSearchActive(1);
        } else if (event.key === "ArrowUp") {
          event.preventDefault();
          moveSearchActive(-1);
        } else if (event.key === "Enter") {
          event.preventDefault();
          activateSearchResult();
        } else if (event.key === "Escape") {
          event.preventDefault();
          closeSearch();
        }
      });
    }

    if (searchResults) {
      searchResults.addEventListener("click", function (event) {
        const suggestion = event.target.closest("[data-query]");
        if (suggestion) {
          event.preventDefault();
          searchInput.value = suggestion.dataset.query;
          renderSearchResults(suggestion.dataset.query);
          searchInput.focus();
          return;
        }
        if (event.target.closest("a")) {
          closeSearch();
        }
      });
    }

    document.addEventListener("keydown", function (event) {
      const target = event.target;
      const typing = target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      const isSearchOpen = searchOverlay && !searchOverlay.hidden;
      const sidebarQuestionButton = target && target.closest ? target.closest("[data-past-open]") : null;
      const writtenQuestionButton = target && target.closest ? target.closest("[data-written-open]") : null;

      if (isSearchOpen && event.key === "Tab") {
        const focusables = searchFocusableElements();
        if (!focusables.length) {
          event.preventDefault();
          return;
        }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;
        if (event.shiftKey) {
          if (active === first || !searchOverlay.contains(active)) {
            event.preventDefault();
            last.focus();
          }
        } else if (active === last || !searchOverlay.contains(active)) {
          event.preventDefault();
          first.focus();
        }
      }

      if (event.key === "Escape") {
        if (isSearchOpen) {
          closeSearch();
        } else {
          closeMobileMenu();
        }
        return;
      }

      if (!typing && !isSearchOpen && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey) {
        const key = event.key;
        const code = event.code || "";
        let letter = "";
        if (key === "1" || code === "Digit1" || code === "Numpad1") {
          letter = "A";
        } else if (key === "2" || code === "Digit2" || code === "Numpad2") {
          letter = "B";
        } else if (key === "3" || code === "Digit3" || code === "Numpad3") {
          letter = "C";
        } else if (key === "4" || code === "Digit4" || code === "Numpad4") {
          letter = "D";
        }
        if (letter && !document.querySelector(".scope-editor-panel") && (practiceQuickAnswer(letter) || reviewQuickAnswer(letter))) {
          event.preventDefault();
          return;
        }
      }

      if (!sidebarQuestionButton && !typing && !isSearchOpen && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey &&
        !document.querySelector(".scope-editor-panel") &&
        (event.key === "ArrowUp" || event.key === "ArrowDown")) {
        if (practiceStepQuestion(event.key === "ArrowDown" ? 1 : -1)) {
          event.preventDefault();
          return;
        }
      }

      if (!typing && !isSearchOpen && !event.metaKey && !event.ctrlKey && !event.altKey && isReviewRoute() &&
        (event.key === "ArrowDown" || event.key === "ArrowUp")) {
        if (moveReviewSelection(event.key === "ArrowDown" ? 1 : -1)) {
          event.preventDefault();
          return;
        }
      }

      if (!writtenQuestionButton && !typing && !isSearchOpen && !event.metaKey && !event.ctrlKey && !event.altKey && !event.shiftKey &&
        !document.querySelector(".scope-editor-panel") && isWrittenRoute() &&
        (event.key === "ArrowDown" || event.key === "ArrowUp")) {
        if (writtenMoveSelection(event.key === "ArrowDown" ? 1 : -1)) {
          event.preventDefault();
          return;
        }
      }

      if (!typing && (event.key === "/" || ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k"))) {
        event.preventDefault();
        openSearch();
      }
    });

    main.addEventListener("click", function (event) {
      if (handleReviewClick(event)) {
        return;
      }
      if (handleNobelClick(event)) {
        return;
      }
      if (handleWrittenClick(event)) {
        return;
      }
      if (handlePracticeClick(event)) {
        return;
      }

      const completeButton = event.target.closest("[data-complete-btn]");
      if (completeButton) {
        event.preventDefault();
        toggleChapter(completeButton.dataset.completeBtn);
        return;
      }

      const scrollLink = event.target.closest("[data-scroll-to]");
      if (scrollLink) {
        event.preventDefault();
        const target = document.getElementById(scrollLink.dataset.scrollTo);
        if (target) {
          target.scrollIntoView({ behavior: "smooth", block: "start" });
          if (scrollLink.dataset.chapterId && scrollLink.dataset.section) {
            try {
              window.history.replaceState(null, "", "#/chapter/" + scrollLink.dataset.chapterId + "?section=" + scrollLink.dataset.section);
            } catch (error) {
              /* ignore history errors */
            }
          }
        }
        return;
      }

      const clearForecast = event.target.closest("[data-forecast-clear]");
      if (clearForecast) {
        const bar = clearForecast.closest("[data-forecast-filter-bar]");
        if (bar) {
          bar.querySelectorAll("input, select").forEach(function (field) {
            field.value = field.tagName === "SELECT" ? "all" : "";
          });
          applyForecastFilters();
        }
        return;
      }

      const action = event.target.closest("[data-action]");
      if (!action) {
        return;
      }

      if (action.dataset.action === "copy-link") {
        event.preventDefault();
        copyCurrentLink();
      } else if (action.dataset.action === "print") {
        event.preventDefault();
        window.print();
      } else if (action.dataset.action === "reset-progress") {
        event.preventDefault();
        resetProgress();
      } else if (action.dataset.action === "reset-practice-progress") {
        event.preventDefault();
        resetPracticeProgress();
      }
    });

    main.addEventListener("change", function (event) {
      handleNobelChange(event);
      handleReviewImportChange(event);
    });

    main.addEventListener("input", function (event) {
      handleReviewSearchInput(event);
      handlePastSearchInput(event);
      handleWrittenSearchInput(event);
      if (event.target.closest("[data-forecast-filter-bar]")) applyForecastFilters();
    });

    main.addEventListener("mousedown", function (event) {
      if (event.button !== 0) {
        return;
      }
      const input = event.target.closest("[data-past-search-input]");
      if (!input || document.activeElement === input) {
        return;
      }
      event.preventDefault();
      input.focus({ preventScroll: true });
      input.select();
    });

    main.addEventListener("focusin", function (event) {
      if (event.target.closest("[data-review-search-input]")) {
        ensureReviewSearchIndex();
      }
      if (event.target.closest("[data-past-search-input]")) {
        ensurePastFuzzyIndex();
      }
      if (event.target.closest("[data-written-search-input]")) {
        ensureWrittenFuzzyIndex();
      }
    });

    main.addEventListener("keydown", function (event) {
      const reviewInput = event.target.closest("[data-review-search-input]");
      if (reviewInput) {
        if (event.key === "Enter") {
          event.preventDefault();
          const first = document.querySelector("[data-review-select]");
          if (first) {
            first.click();
          }
        } else if (event.key === "Escape") {
          event.preventDefault();
          clearReviewSearch();
        }
        return;
      }
      const input = event.target.closest("[data-past-search-input]");
      if (!input) {
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        const active = document.querySelector("#past-exam-search-results .past-exam-search-result.is-active");
        const first = active || document.querySelector("[data-past-open]");
        if (first) {
          first.click();
        }
      } else if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        if (pastFuzzyQuery.trim() && (pastFuzzyState.results || []).length) {
          event.preventDefault();
          practiceStepQuestion(event.key === "ArrowDown" ? 1 : -1);
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        pastFuzzyQuery = "";
        if (practiceState) {
          practiceState.fuzzyQuery = "";
        }
        input.value = "";
        practiceRefreshJumpbar();
        pastFuzzyState.pending = false;
        pastFuzzyState.results = [];
        pastFuzzyState.total = 0;
        pastFuzzyState.generation += 1;
        renderPracticeSidebar();
        input.focus();
      }
    });

    main.addEventListener("keydown", function (event) {
      const button = event.target.closest("[data-past-open]");
      if (!button) {
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        practiceMoveSelection(event.key === "ArrowDown" ? 1 : -1);
      }
    });

    main.addEventListener("keydown", function (event) {
      const input = event.target.closest("[data-written-search-input]");
      if (!input) {
        return;
      }
      if (event.key === "Enter") {
        event.preventDefault();
        const first = document.querySelector("[data-written-open]");
        if (first) {
          first.click();
        }
      } else if (event.key === "Escape") {
        event.preventDefault();
        writtenFuzzyQuery = "";
        input.value = "";
        writtenRefreshJumpbar();
        writtenFuzzyState.pending = false;
        writtenFuzzyState.results = [];
        writtenFuzzyState.total = 0;
        writtenFuzzyState.generation += 1;
        renderWrittenSidebar();
        input.focus();
      }
    });

    main.addEventListener("keydown", function (event) {
      const button = event.target.closest("[data-written-open]");
      if (!button) {
        return;
      }
      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        writtenMoveSelection(event.key === "ArrowDown" ? 1 : -1);
      }
    });

    main.addEventListener("change", function (event) {
      if (event.target.closest("[data-forecast-filter-bar]")) applyForecastFilters();
    });
  }

  /* ----------------------------- init ----------------------------- */

  window.__softRefreshApp = function () {
    closePracticeScopeEditor();
    hydrateData();
    practiceState = null;
    writtenState = null;
    buildSearchIndex();
    render();
    updateReadingProgress();
    scrollPageToTopInstant();
  };

  function init() {
    buildSearchIndex();
    bindEvents();
    bindQuestionGroupEvents();
    bindStatisticsExamEvents();
    setupScrollRegionObservers();
    updateThemeOptions();
    initReview();
    render();
    updateReadingProgress();
    schedulePastExamSearchPreload();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
