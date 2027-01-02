/* ============================================================================
 * PS1-3 Lernziele — UI- & Prüfungs-Engine für HUMANdle (ZHAW)
 * Unterstützt alle offiziellen PS1-3 Prüfungsformate:
 *  - Typ A+ / A- (Single Choice), Typ N (Mehrfachauswahl z. B. 4 aus 8 mit
 *    exakter ZHAW-Teilpunkt-Skala), Kprim (4 Aussagen R/F) & Dropdown-Zuordnung
 *  - Übersicht nach den 4 Prüfungsblöcken (à 15 Fragen) ODER nach Foliensatz
 *  - Exakte PDF-Folien-Seitenangabe + direkter Originalfolien-Sprung
 *  - Full-Viewport Practice Stage ohne Scrollen + globaler Fortschritts-Zähler
 * ============================================================================ */
(function () {
  var STORAGE_KEY = "ps13_lernziele_mastery_v1";
  var PREF_KEY = "ps13_lernziele_prefs_v1";

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffleArray(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i];
      out[i] = out[j];
      out[j] = tmp;
    }
    return out;
  }

  function getAllQuestions() {
    var b1 = Array.isArray(window.PS13_LZ_QUESTIONS_B1) ? window.PS13_LZ_QUESTIONS_B1 : [];
    var b2 = Array.isArray(window.PS13_LZ_QUESTIONS_B2) ? window.PS13_LZ_QUESTIONS_B2 : [];
    var b3 = Array.isArray(window.PS13_LZ_QUESTIONS_B3) ? window.PS13_LZ_QUESTIONS_B3 : [];
    var b4 = Array.isArray(window.PS13_LZ_QUESTIONS_B4) ? window.PS13_LZ_QUESTIONS_B4 : [];
    var orig = Array.isArray(window.PS13_LZ_QUESTIONS_ORIG) ? window.PS13_LZ_QUESTIONS_ORIG : [];
    return [].concat(b1, b2, b3, b4, orig);
  }

  function loadMastery() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return {};
      var parsed = JSON.parse(raw);
      return parsed && typeof parsed === "object" ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function saveMastery(map) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (e) {}
  }

  function loadPrefs() {
    try {
      var raw = window.localStorage.getItem(PREF_KEY);
      var parsed = raw ? JSON.parse(raw) : {};
      return {
        subTab: parsed.subTab === "practice" ? "practice" : "overview",
        sortMode: parsed.sortMode === "skript" ? "skript" : "unit",
        filterGroup: typeof parsed.filterGroup === "string" ? parsed.filterGroup : "all",
        filterGoal: typeof parsed.filterGoal === "string" ? parsed.filterGoal : "all",
        filterType: typeof parsed.filterType === "string" ? parsed.filterType : "all",
        filterStatus: typeof parsed.filterStatus === "string" ? parsed.filterStatus : "all",
        openGroups:
          parsed.openGroups && typeof parsed.openGroups === "object"
            ? parsed.openGroups
            : { "unit-hu-grundlagen": true, "skript-1": true },
        lastQuestionId: typeof parsed.lastQuestionId === "string" ? parsed.lastQuestionId : null,
        lastQuestionAnswered: Boolean(parsed.lastQuestionAnswered),
        scopeBookmarks: parsed.scopeBookmarks && typeof parsed.scopeBookmarks === "object" && !Array.isArray(parsed.scopeBookmarks) ? parsed.scopeBookmarks : {},
      };
    } catch (e) {
      return {
        subTab: "overview",
        sortMode: "unit",
        filterGroup: "all",
        filterGoal: "all",
        filterType: "all",
        filterStatus: "all",
        openGroups: { "unit-hu-grundlagen": true, "skript-1": true },
        lastQuestionId: null,
        lastQuestionAnswered: false,
        scopeBookmarks: {},
      };
    }
  }

  function savePrefs(prefs) {
    try {
      window.localStorage.setItem(PREF_KEY, JSON.stringify(prefs));
    } catch (e) {}
  }

  function typeLabel(q) {
    var t = typeof q === "string" ? q : q && q.type;
    if (t === "single") {
      if (q && q.subtype === "A-") return "Typ A- · Ausschlussfrage";
      if (q && q.subtype === "A+") return "Typ A+ · Single Choice";
      return "Typ A · Single Choice";
    }
    if (t === "multi") {
      var cnt = q && typeof q.selectCount === "number" ? q.selectCount : (q && Array.isArray(q.answers) ? q.answers.length : 4);
      var tot = q && Array.isArray(q.options) ? q.options.length : 8;
      return "Typ N · " + cnt + " aus " + tot;
    }
    if (t === "kprim") return "Kprim · 4 Aussagen R/F";
    if (t === "match") return "Dropdown · Zuordnung";
    return "Aufgabe";
  }

  function parseDisplayedPageRange(pageLabel, fallbackStart) {
    var txt = String(pageLabel || "");
    var m = txt.match(/S\.\s*(\d+)(?:\s*[–-]\s*(\d+))?/i);
    if (m) {
      var start = parseInt(m[1], 10);
      var end = m[2] ? parseInt(m[2], 10) : start;
      if (start > 0) {
        return { start: start, end: end >= start ? end : start };
      }
    }
    var fb = typeof fallbackStart === "number" && fallbackStart > 0 ? Math.floor(fallbackStart) : null;
    return { start: fb, end: fb };
  }

  function openOriginalSource(moduleId, question, goal, skriptInfo) {
    var terms = [];
    if (question && Array.isArray(question.searchTerms)) {
      terms = question.searchTerms.slice();
    } else if (goal && goal.title) {
      terms = [goal.title];
    }
    var partNum =
      question && Object.prototype.hasOwnProperty.call(question, "sourcePartNum")
        ? question.sourcePartNum
        : skriptInfo && typeof skriptInfo.partNum === "number"
        ? skriptInfo.partNum
        : null;
    var range = parseDisplayedPageRange(
      question ? question.pageLabel : goal ? goal.pageLabel : "",
      question ? question.pageStart : goal ? goal.pageStart : null
    );
    var fileHint =
      (question && question.sourceFile) ||
      (skriptInfo && skriptInfo.file) ||
      null;
    var pageCount =
      (question && question.sourcePages) ||
      (skriptInfo && skriptInfo.pages) ||
      null;
    var skriptQuery = (skriptInfo && skriptInfo.code ? skriptInfo.code + " " : "") + (terms[0] || "");
    var title = question
      ? question.pageLabel + " · " + (goal ? goal.code : "PS1-3 Lernziel")
      : goal
      ? goal.pageLabel + " · " + goal.code
      : "PS1-3 Originalquellen";

    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          {
            type: "PSYCHDLE_OPEN_SOURCE",
            moduleId: moduleId,
            preferModuleId: "humandle",
            query: terms[0] || skriptQuery.trim(),
            terms: terms,
            title: title,
            targetSkriptNum: partNum,
            targetPage: range.start,
            targetPageEnd: range.end,
            targetFileHint: fileHint,
            targetPageCount: pageCount,
          },
          window.location.origin
        );
      }
    } catch (e) {}
  }

  function mount(container, opts) {
    if (!container) return;
    var catalog = window.PS13_LZ_CATALOG;
    if (!catalog) {
      container.innerHTML = '<div class="kp1lz-empty"><h3>Lernziele-Katalog wird geladen…</h3></div>';
      return;
    }

    var meta = catalog.meta || {};
    var moduleId = (opts && opts.moduleId) || "humandle";
    var questions = getAllQuestions();
    var mastery = loadMastery();
    var prefs = loadPrefs();
    var unitMap = {};
    var goalMap = {};
    var skriptMap = {};
    catalog.units.forEach(function (u) { unitMap[u.id] = u; });
    catalog.goals.forEach(function (g) { goalMap[g.id] = g; });
    catalog.skripts.forEach(function (s) { skriptMap[s.num] = s; });

    var xpGuard = window.psychdleCreateGuard
      ? window.psychdleCreateGuard()
      : { claim: function () { return true; }, resetScope: function () {} };

    var session = {
      queue: [],
      idx: 0,
      answered: false,
      resultStatus: null,
      points: 0,
      maxPoints: 1,
      singleChoice: null,
      singleOrder: null,
      multiOrder: null, // [{ origIdx, text }]
      multiSel: {}, // { origIdx: true }
      multiDetail: null, // { correctPicked, wrongPicked, selectCount, exceeded }
      kprimSel: {},
      matchSel: {},
      matchRows: null,
      matchOpts: null,
      roundCorrect: 0,
      roundAttempted: 0,
      roundErrors: [],
      finished: false,
      confirmReset: false,
      isErrorReview: false,
    };

    function sortQuestionsLinear(list) {
      return list.slice().sort(function (a, b) {
        if (a.skriptNum !== b.skriptNum) return a.skriptNum - b.skriptNum;
        var pa = typeof a.sortPage === "number" ? a.sortPage : a.pageStart;
        var pb = typeof b.sortPage === "number" ? b.sortPage : b.pageStart;
        if (pa !== pb) return pa - pb;
        return String(a.id).localeCompare(String(b.id));
      });
    }

    function sortQuestionsByUnit(list) {
      return list.slice().sort(function (a, b) {
        var ua = unitMap[a.unitId] ? unitMap[a.unitId].order : 99;
        var ub = unitMap[b.unitId] ? unitMap[b.unitId].order : 99;
        if (ua !== ub) return ua - ub;
        var ga = goalMap[a.goalId] ? goalMap[a.goalId].code : "";
        var gb = goalMap[b.goalId] ? goalMap[b.goalId].code : "";
        if (ga !== gb) return ga.localeCompare(gb);
        var pa = typeof a.sortPage === "number" ? a.sortPage : a.pageStart;
        var pb = typeof b.sortPage === "number" ? b.sortPage : b.pageStart;
        if (pa !== pb) return pa - pb;
        return String(a.id).localeCompare(String(b.id));
      });
    }

    function getStatus(qId) {
      var rec = mastery[qId];
      if (!rec) return "open";
      return rec.status || "open";
    }

    function getQuestionHistory(qId) {
      var rec = mastery[qId];
      if (!rec || !rec.attempts) {
        return { solved: false, attempts: 0, correctCount: 0, wrongCount: 0, lastResult: null };
      }
      var attempts = Number(rec.attempts) || 0;
      var hasSplit = typeof rec.correctCount === "number" && typeof rec.wrongCount === "number";
      var correctCount = hasSplit ? rec.correctCount : (rec.status === "mastered" ? attempts : 0);
      var wrongCount = hasSplit ? rec.wrongCount : (rec.status === "mastered" ? 0 : attempts);
      var lastResult = rec.lastResult || rec.status || null;
      return {
        solved: attempts > 0,
        attempts: attempts,
        correctCount: correctCount,
        wrongCount: wrongCount,
        lastResult: lastResult,
      };
    }

    function computeStats(qList) {
      var total = qList.length;
      var mastered = 0;
      var partial = 0;
      var learning = 0;
      for (var i = 0; i < total; i++) {
        var st = getStatus(qList[i].id);
        if (st === "mastered") mastered++;
        else if (st === "partial") partial++;
        else if (st === "learning") learning++;
      }
      var open = total - mastered - partial - learning;
      var pct = total > 0 ? Math.round((mastered / total) * 100) : 0;
      return { total: total, mastered: mastered, partial: partial, learning: learning, open: open, pct: pct };
    }

    function getQuestionsForScope(goalId, groupId) {
      var list = questions.filter(function (q) {
        if (goalId !== "all" && q.goalId !== goalId) return false;
        if (groupId !== "all") {
          if (prefs.sortMode === "skript") {
            if (String(q.skriptNum) !== String(groupId)) return false;
          } else {
            if (q.unitId !== groupId) return false;
          }
        }
        if (prefs.filterType === "orig") {
          if (!q.originBadge) return false;
        } else if (prefs.filterType !== "all" && q.type !== prefs.filterType) {
          return false;
        }
        if (prefs.filterStatus !== "all") {
          var st = getStatus(q.id);
          if (prefs.filterStatus === "todo" && st === "mastered") return false;
          if (prefs.filterStatus === "wrong" && st !== "learning" && st !== "partial") return false;
          if (prefs.filterStatus === "mastered" && st !== "mastered") return false;
        }
        return true;
      });
      return prefs.sortMode === "skript" ? sortQuestionsLinear(list) : sortQuestionsByUnit(list);
    }

    function getFilteredQuestions() {
      return getQuestionsForScope(prefs.filterGoal, prefs.filterGroup);
    }

    function getOrderedGoals() {
      return catalog.goals.slice().sort(function (a, b) {
        if (prefs.sortMode === "unit") {
          var ua = unitMap[a.unitId] ? unitMap[a.unitId].order : 99;
          var ub = unitMap[b.unitId] ? unitMap[b.unitId].order : 99;
          if (ua !== ub) return ua - ub;
          return String(a.code).localeCompare(String(b.code));
        }
        if (a.skriptNum !== b.skriptNum) return a.skriptNum - b.skriptNum;
        if (a.pageStart !== b.pageStart) return a.pageStart - b.pageStart;
        return String(a.id).localeCompare(String(b.id));
      });
    }

    function getAdjacentFilterTarget(dir) {
      if (session.isErrorReview) return null;
      if (prefs.filterGoal !== "all") {
        var orderedGoals = getOrderedGoals();
        var curIdx = -1;
        for (var i = 0; i < orderedGoals.length; i++) {
          if (orderedGoals[i].id === prefs.filterGoal) {
            curIdx = i;
            break;
          }
        }
        if (curIdx === -1) return null;
        for (var j = curIdx + dir; j >= 0 && j < orderedGoals.length; j += dir) {
          var candGoal = orderedGoals[j];
          if (getQuestionsForScope(candGoal.id, "all").length > 0) {
            return {
              kind: "goal",
              id: candGoal.id,
              codeLabel: candGoal.code,
              fullLabel: candGoal.code + ": " + candGoal.title,
            };
          }
        }
        return null;
      }

      if (prefs.filterGroup !== "all") {
        var orderedGroups = prefs.sortMode === "skript"
          ? catalog.skripts.slice().sort(function (a, b) { return a.num - b.num; }).map(function (s) {
              return { id: String(s.num), codeLabel: s.code, fullLabel: s.title };
            })
          : catalog.units.slice().sort(function (a, b) { return a.order - b.order; }).map(function (u) {
              return { id: u.id, codeLabel: u.short, fullLabel: u.title };
            });

        var curGrpIdx = -1;
        for (var gi = 0; gi < orderedGroups.length; gi++) {
          if (String(orderedGroups[gi].id) === String(prefs.filterGroup)) {
            curGrpIdx = gi;
            break;
          }
        }
        if (curGrpIdx === -1) return null;
        for (var gj = curGrpIdx + dir; gj >= 0 && gj < orderedGroups.length; gj += dir) {
          var candGrp = orderedGroups[gj];
          if (getQuestionsForScope("all", candGrp.id).length > 0) {
            return {
              kind: "group",
              id: candGrp.id,
              codeLabel: candGrp.codeLabel,
              fullLabel: candGrp.fullLabel,
            };
          }
        }
        return null;
      }

      return null;
    }

    function getScopeKey(sortMode, filterGoal, filterGroup, filterType, filterStatus) {
      var sMode = sortMode || prefs.sortMode;
      var fGoal = filterGoal != null ? filterGoal : prefs.filterGoal;
      var fGroup = filterGroup != null ? filterGroup : prefs.filterGroup;
      var fType = filterType != null ? filterType : prefs.filterType;
      var fStatus = filterStatus != null ? filterStatus : prefs.filterStatus;
      var base =
        fGoal !== "all"
          ? "goal:" + fGoal
          : fGroup !== "all"
          ? "group:" + sMode + ":" + fGroup
          : "all:" + sMode;
      if (fType !== "all" || fStatus !== "all") {
        base += "|t:" + fType + "|s:" + fStatus;
      }
      return base;
    }

    function markCurrentScopeCompleted() {
      if (session.isErrorReview) return;
      if (!prefs.scopeBookmarks || typeof prefs.scopeBookmarks !== "object") {
        prefs.scopeBookmarks = {};
      }
      prefs.scopeBookmarks[getScopeKey()] = {
        questionId: null,
        answered: true,
        completed: true,
        updatedAt: Date.now(),
      };
      savePrefs(prefs);
    }

    function stepToAdjacentFilter(target, landOnLast) {
      if (!target) return false;
      if (target.kind === "goal") {
        prefs.filterGoal = target.id;
        prefs.filterGroup = "all";
      } else if (target.kind === "group") {
        prefs.filterGroup = target.id;
        prefs.filterGoal = "all";
      }
      savePrefs(prefs);
      var nextQueue = getFilteredQuestions();
      var startIdx = landOnLast && nextQueue.length > 0 ? nextQueue.length - 1 : findResumeTargetIndex(nextQueue);
      rebuildSession(nextQueue, startIdx, false);
      render();
      return true;
    }

    function saveCurrentResumePointer(q, answeredFlag) {
      if (!q || session.isErrorReview) return;
      if (!prefs.scopeBookmarks || typeof prefs.scopeBookmarks !== "object") {
        prefs.scopeBookmarks = {};
      }
      prefs.scopeBookmarks[getScopeKey()] = {
        questionId: q.id,
        answered: Boolean(answeredFlag),
        completed: false,
        updatedAt: Date.now(),
      };
      prefs.lastQuestionId = q.id;
      prefs.lastQuestionAnswered = Boolean(answeredFlag);
      savePrefs(prefs);
    }

    function findResumeTargetIndex(queue) {
      if (!queue || !queue.length) return 0;
      var key = getScopeKey();
      var bm =
        prefs.scopeBookmarks && typeof prefs.scopeBookmarks === "object"
          ? prefs.scopeBookmarks[key]
          : null;

      if (bm && bm.completed) {
        return 0;
      }

      var targetId = bm && typeof bm.questionId === "string" ? bm.questionId : null;
      var advanceAfter = bm ? Boolean(bm.answered) : false;

      if (!targetId && prefs.lastQuestionId) {
        for (var p = 0; p < queue.length; p++) {
          if (queue[p].id === prefs.lastQuestionId) {
            targetId = prefs.lastQuestionId;
            advanceAfter = Boolean(prefs.lastQuestionAnswered);
            break;
          }
        }
      }

      if (!targetId) {
        var latestTs = 0;
        var latestId = null;
        for (var i = 0; i < queue.length; i++) {
          var rec = mastery[queue[i].id];
          if (rec && rec.updatedAt && rec.updatedAt > latestTs) {
            latestTs = rec.updatedAt;
            latestId = queue[i].id;
          }
        }
        if (latestId) {
          targetId = latestId;
          advanceAfter = true;
        }
      }

      if (targetId) {
        for (var j = 0; j < queue.length; j++) {
          if (queue[j].id === targetId) {
            if (advanceAfter) {
              return j + 1 < queue.length ? j + 1 : 0;
            }
            return j;
          }
        }
      }

      for (var k = 0; k < queue.length; k++) {
        if (getStatus(queue[k].id) === "open") return k;
      }
      return 0;
    }

    function prepareCurrentQuestionState() {
      session.answered = false;
      session.resultStatus = null;
      session.singleChoice = null;
      session.singleOrder = null;
      session.multiOrder = null;
      session.multiSel = {};
      session.multiDetail = null;
      session.kprimSel = {};
      session.matchSel = {};
      session.matchRows = null;
      session.matchOpts = null;

      var q = session.queue[session.idx];
      if (!q) return;

      if (prefs.subTab === "practice") {
        saveCurrentResumePointer(q, false);
      }

      if (q.type === "single") {
        session.singleOrder = shuffleArray(
          q.options.map(function (text, origIdx) {
            return { origIdx: origIdx, text: text };
          })
        );
      } else if (q.type === "multi") {
        session.multiOrder = shuffleArray(
          q.options.map(function (text, origIdx) {
            return { origIdx: origIdx, text: text };
          })
        );
      } else if (q.type === "match") {
        session.matchRows = shuffleArray(
          q.pairs.map(function (p, origIdx) {
            return { origIdx: origIdx, left: p.left, right: p.right, reason: p.reason || "" };
          })
        );
        var rawOpts = Array.isArray(q.options) && q.options.length > 0
          ? q.options.slice()
          : q.pairs.map(function (p) { return p.right; });
        var uniqueOpts = [];
        var seenOpts = {};
        for (var oi = 0; oi < rawOpts.length; oi++) {
          var optVal = String(rawOpts[oi]);
          if (!seenOpts[optVal]) {
            seenOpts[optVal] = true;
            uniqueOpts.push(optVal);
          }
        }
        session.matchOpts = shuffleArray(uniqueOpts);
      }
    }

    function rebuildSession(customQueue, startIdx, isErrorReview) {
      xpGuard.resetScope("ps13lz");
      session.isErrorReview = Boolean(isErrorReview);
      session.queue = Array.isArray(customQueue) ? customQueue.slice() : getFilteredQuestions();
      var safeIdx = typeof startIdx === "number" && startIdx >= 0 && startIdx < session.queue.length ? startIdx : 0;
      session.idx = safeIdx;
      session.roundCorrect = 0;
      session.roundAttempted = 0;
      session.roundErrors = [];
      session.finished = false;
      prepareCurrentQuestionState();
    }

    function rebuildSessionWithResume() {
      var qList = getFilteredQuestions();
      var targetIdx = findResumeTargetIndex(qList);
      rebuildSession(qList, targetIdx, false);
    }

    function syncDeepLink() {
      try {
        var activeQ = prefs.subTab === "practice" && session.queue[session.idx] ? session.queue[session.idx] : null;
        var itemId = null;
        if (prefs.subTab === "practice") {
          if (prefs.filterGoal !== "all") itemId = "lz-goal:" + prefs.filterGoal;
          else if (prefs.filterGroup !== "all") itemId = "lz-grp:" + prefs.filterGroup;
          else itemId = "lz-all";
        }
        var qNum = activeQ ? session.idx + 1 : null;
        window.zhawDeepItemState = {
          item: itemId,
          subapp: prefs.sortMode === "skript" ? 2 : 1,
          q: qNum,
        };
        if (window.parent && window.parent !== window) {
          window.parent.postMessage(
            {
              type: "PSYCHDLE_DEEP_STATE",
              moduleId: moduleId,
              item: itemId,
              subapp: prefs.sortMode === "skript" ? 2 : 1,
              q: qNum,
            },
            window.location.origin
          );
        }
      } catch (e) {}
    }

    window.ps13OpenDeepGoal = function (itemId, subapp) {
      var raw = itemId ? String(itemId).trim() : "";
      if (!raw) return false;
      var desiredSort = subapp === 2 ? "skript" : subapp === 1 ? "unit" : prefs.sortMode;
      var curQ = prefs.subTab === "practice" && session.queue[session.idx] ? session.queue[session.idx] : null;

      if (raw === "lz-all") {
        if (prefs.subTab === "practice" && prefs.sortMode === desiredSort && prefs.filterGoal === "all" && prefs.filterGroup === "all" && session.queue.length > 0) {
          window.setTimeout(syncDeepLink, 80);
          return true;
        }
        prefs.sortMode = desiredSort;
        prefs.filterGoal = "all";
        prefs.filterGroup = "all";
        prefs.subTab = "practice";
        savePrefs(prefs);
        rebuildSessionWithResume();
        render();
        return true;
      }

      if (raw.indexOf("lz-grp:") === 0) {
        var grpId = raw.slice(7);
        var validGrp = Boolean(unitMap[grpId] || skriptMap[Number(grpId)] || skriptMap[grpId]);
        if (!validGrp) return false;
        if (prefs.subTab === "practice" && prefs.sortMode === desiredSort && prefs.filterGoal === "all" && String(prefs.filterGroup) === String(grpId) && session.queue.length > 0) {
          window.setTimeout(syncDeepLink, 80);
          return true;
        }
        prefs.sortMode = desiredSort;
        prefs.filterGroup = grpId;
        prefs.filterGoal = "all";
        prefs.subTab = "practice";
        savePrefs(prefs);
        rebuildSessionWithResume();
        render();
        return true;
      }

      var isExplicitGoal = raw.indexOf("lz-goal:") === 0;
      var goalId = isExplicitGoal ? raw.slice(8) : raw;
      if (!goalId || !goalMap[goalId]) return false;
      if (!isExplicitGoal && curQ && curQ.goalId === goalId) {
        window.setTimeout(syncDeepLink, 80);
        return true;
      }
      if (prefs.subTab === "practice" && prefs.sortMode === desiredSort && prefs.filterGoal === goalId && prefs.filterGroup === "all" && session.queue.length > 0) {
        window.setTimeout(syncDeepLink, 80);
        return true;
      }
      prefs.sortMode = desiredSort;
      prefs.filterGoal = goalId;
      prefs.filterGroup = "all";
      prefs.subTab = "practice";
      savePrefs(prefs);
      rebuildSessionWithResume();
      render();
      return true;
    };

    function recordOutcome(q, status, points, maxPoints) {
      var prevHist = getQuestionHistory(q.id);
      var isCorrect = status === "mastered";
      mastery[q.id] = {
        status: status,
        lastResult: status,
        points: points,
        maxPoints: maxPoints,
        attempts: prevHist.attempts + 1,
        correctCount: prevHist.correctCount + (isCorrect ? 1 : 0),
        wrongCount: prevHist.wrongCount + (isCorrect ? 0 : 1),
        updatedAt: Date.now(),
      };
      saveMastery(mastery);
      saveCurrentResumePointer(q, true);

      session.answered = true;
      session.resultStatus = status;
      session.points = points;
      session.maxPoints = maxPoints;
      session.roundAttempted++;
      if (isCorrect) {
        session.roundCorrect++;
        if (xpGuard.claim("ps13lz", q.id) && window.psychdleAwardXp) {
          var xpAmt = q.type === "kprim" || q.type === "multi" || q.type === "match" ? 25 : 20;
          window.psychdleAwardXp(xpAmt, "PS1-3 Lernziel (" + typeLabel(q) + ")", { correctDelta: 1 });
        }
      } else {
        if (session.roundErrors.indexOf(q) === -1) session.roundErrors.push(q);
        if (window.psychdleSuppressFallbackXp) window.psychdleSuppressFallbackXp();
      }
    }

    function startPracticeWithFilter(optsFilter) {
      if (prefs.subTab === "overview" && window.zhawScrollMemory) {
        window.zhawScrollMemory.save("lernziele-ov");
      }
      if (optsFilter.sortMode) prefs.sortMode = optsFilter.sortMode;
      prefs.filterGroup = optsFilter.group != null ? optsFilter.group : "all";
      prefs.filterGoal = optsFilter.goal != null ? optsFilter.goal : "all";
      prefs.filterType = optsFilter.type != null ? optsFilter.type : "all";
      prefs.filterStatus = optsFilter.status != null ? optsFilter.status : "all";
      prefs.subTab = "practice";
      savePrefs(prefs);
      if (optsFilter && optsFilter.restart) {
        rebuildSession(getFilteredQuestions(), 0, false);
      } else {
        rebuildSessionWithResume();
      }
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function resumePractice() {
      if (prefs.subTab === "overview" && window.zhawScrollMemory) {
        window.zhawScrollMemory.save("lernziele-ov");
      }
      prefs.subTab = "practice";
      var qList = getFilteredQuestions();
      var hasTargetInCurrent =
        prefs.lastQuestionId &&
        qList.some(function (item) { return item.id === prefs.lastQuestionId; });

      if (!qList.length || (prefs.lastQuestionId && !hasTargetInCurrent)) {
        prefs.filterGroup = "all";
        prefs.filterGoal = "all";
        prefs.filterType = "all";
        prefs.filterStatus = "all";
        qList = getFilteredQuestions();
      }

      savePrefs(prefs);
      var targetIdx = findResumeTargetIndex(qList);
      rebuildSession(qList, targetIdx);
      render();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }

    function renderOverviewHtml() {
      var allStats = computeStats(questions);
      var todoCount = allStats.open + allStats.learning + allStats.partial;
      var wrongCount = allStats.learning + allStats.partial;
      var solvedAnyCount = allStats.mastered + wrongCount;
      var hasResumePoint = Boolean(prefs.lastQuestionId) || solvedAnyCount > 0;
      var activeGoalsCount = 0;
      catalog.goals.forEach(function (g) {
        if (questions.some(function (q) { return q.goalId === g.id; })) activeGoalsCount++;
      });

      var heroHtml =
        '<div class="kp1lz-hero">' +
          '<div class="kp1lz-hero-top">' +
            '<div>' +
              '<h2 class="kp1lz-title">' + esc(meta.title || "PS1-3 Lernziele-Trainer") + '</h2>' +
              '<p class="kp1lz-subtitle">' + esc(meta.subtitle || "") + '</p>' +
            '</div>' +
            '<div class="kp1lz-hero-actions">' +
              '<button type="button" id="kp1lz-resume" class="kp1lz-btn kp1lz-btn-primary"' + (questions.length ? '' : ' disabled') + '>' + esc(hasResumePoint ? 'Weitermachen' : (meta.startBtnFreshLabel || 'Starten')) + '</button>' +
              '<button type="button" id="kp1lz-repeat-wrong" class="kp1lz-btn"' + (wrongCount ? '' : ' disabled') + '>Falsch gelöste wiederholen (' + wrongCount + ')</button>' +
              '<button type="button" id="kp1lz-rst-ask" class="kp1lz-btn kp1lz-btn-reset"' + (questions.length ? '' : ' disabled') + '>Reset &amp; von vorne beginnen</button>' +
            '</div>' +
          '</div>' +
          '<div class="kp1lz-metrics">' +
            '<div>' +
              '<div class="kp1lz-metric-label">Mastery gesamt</div>' +
              '<div class="kp1lz-metric-val ' + (allStats.pct === 100 && allStats.total > 0 ? 'ok' : 'accent') + '">' + allStats.pct + ' %</div>' +
              '<div class="kp1lz-metric-sub">' + allStats.mastered + ' von ' + allStats.total + ' gemeistert</div>' +
            '</div>' +
            '<div>' +
              '<div class="kp1lz-metric-label">Aktive Fragen</div>' +
              '<div class="kp1lz-metric-val">' + allStats.total + '</div>' +
              '<div class="kp1lz-metric-sub">' + activeGoalsCount + ' von ' + catalog.goals.length + ' Lernzielen aktiv</div>' +
            '</div>' +
            '<div>' +
              '<div class="kp1lz-metric-label">Offen / Falsch gelöst</div>' +
              '<div class="kp1lz-metric-val">' + todoCount + '</div>' +
              '<div class="kp1lz-metric-sub">' + allStats.open + ' offen · ' + wrongCount + ' falsch / unsicher</div>' +
            '</div>' +
            '<div>' +
              '<div class="kp1lz-metric-label">Struktur</div>' +
              '<div class="kp1lz-metric-val">' + esc(meta.structureVal || "4 Blöcke · 60 MC") + '</div>' +
              '<div class="kp1lz-metric-sub">' + esc(meta.structureSub || "") + '</div>' +
            '</div>' +
          '</div>' +
          '<div class="kp1lz-bar-track"><div class="kp1lz-bar-fill ' + (allStats.pct === 100 && allStats.total > 0 ? 'full' : '') + '" style="width:' + allStats.pct + '%"></div></div>' +
          (session.confirmReset
            ? '<div class="kp1lz-confirm-box">' +
                '<span>' + esc(meta.resetConfirmText || "Gesamten Lernziele-Fortschritt zurücksetzen und von vorne beginnen?") + '</span>' +
                '<div class="kp1lz-hero-actions">' +
                  '<button type="button" id="kp1lz-rst-cancel" class="kp1lz-btn kp1lz-btn-sm">Abbrechen</button>' +
                  '<button type="button" id="kp1lz-rst-yes" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-reset">Ja, zurücksetzen &amp; von vorne starten</button>' +
                '</div>' +
              '</div>'
            : '') +
        '</div>';

      var toolbarHtml =
        '<div class="kp1lz-toolbar">' +
          '<div class="kp1lz-seg" role="tablist" aria-label="Sortierung der Lernziele">' +
            '<button type="button" data-sort="unit" class="kp1lz-seg-btn ' + (prefs.sortMode === "unit" ? "act" : "") + '">' + esc(meta.sortUnitLabel || "Nach Prüfungsblock") + '</button>' +
            '<button type="button" data-sort="skript" class="kp1lz-seg-btn ' + (prefs.sortMode === "skript" ? "act" : "") + '">' + esc(meta.sortSkriptLabel || "Nach Foliensatz") + '</button>' +
          '</div>' +
          '<div class="kp1lz-toolbar-right">' +
            '<button type="button" id="kp1lz-expand-all" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-subtle">Alle aufklappen</button>' +
            '<button type="button" id="kp1lz-collapse-all" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-subtle">Alle einklappen</button>' +
          '</div>' +
        '</div>';

      var groupsHtml = '<div class="kp1lz-groups">';

      if (prefs.sortMode === "skript") {
        catalog.skripts.forEach(function (sk) {
          var gKey = "skript-" + sk.num;
          var goalsInSkript = catalog.goals
            .filter(function (g) { return g.skriptNum === sk.num; })
            .sort(function (a, b) { return a.pageStart - b.pageStart; });
          var qsInSkript = questions.filter(function (q) { return q.skriptNum === sk.num; });
          var st = computeStats(qsInSkript);
          var isOpen = Boolean(prefs.openGroups[gKey]);

          groupsHtml += renderGroupCard({
            gKey: gKey,
            isOpen: isOpen,
            metaText: sk.lecturer + " · " + sk.pages + " Folien · " + goalsInSkript.length + " Lernziele",
            title: sk.title,
            stats: st,
            groupFilterId: String(sk.num),
            goals: goalsInSkript,
          });
        });
      } else {
        catalog.units.forEach(function (u) {
          var gKey = "unit-" + u.id;
          var goalsInUnit = catalog.goals
            .filter(function (g) { return g.unitId === u.id; })
            .sort(function (a, b) { return String(a.code).localeCompare(String(b.code)); });
          var qsInUnit = questions.filter(function (q) { return q.unitId === u.id; });
          var st = computeStats(qsInUnit);
          var isOpen = Boolean(prefs.openGroups[gKey]);

          groupsHtml += renderGroupCard({
            gKey: gKey,
            isOpen: isOpen,
            metaText: u.blockLabel + " · " + u.skriptShort + " · " + u.examScope,
            title: u.title,
            stats: st,
            groupFilterId: u.id,
            goals: goalsInUnit,
          });
        });
      }

      groupsHtml += '</div>';
      return heroHtml + toolbarHtml + groupsHtml;
    }

    function renderGroupCard(cfg) {
      var st = cfg.stats;
      var pctClass = st.total === 0 ? "" : st.pct === 100 ? "done" : "ready";
      var statLabel = st.total > 0 ? st.pct + " % Mastery" : "In Vorbereitung";
      var cntLabel = st.total > 0 ? st.mastered + " / " + st.total + " Fragen" : "0 Fragen (folgt)";

      var rowsHtml = cfg.goals.map(function (g) {
        var gQs = questions.filter(function (q) { return q.goalId === g.id; });
        var gst = computeStats(gQs);
        var typesPresent = [];
        if (gQs.some(function (q) { return q.type === "single"; })) typesPresent.push("Typ A");
        if (gQs.some(function (q) { return q.type === "multi"; })) typesPresent.push("Typ N");
        if (gQs.some(function (q) { return q.type === "kprim"; })) typesPresent.push("Kprim");
        if (gQs.some(function (q) { return q.type === "match"; })) typesPresent.push("Zuordnung");

        var origCnt = gQs.filter(function (q) { return Boolean(q.originBadge); }).length;

        var rightHtml = gQs.length > 0
          ? '<div class="kp1lz-goal-mastery"><strong>' + gst.pct + ' %</strong>' + gst.mastered + '/' + gst.total + ' Fragen</div>' +
            '<button type="button" data-practice-goal="' + esc(g.id) + '" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-primary">Üben</button>'
          : '<span class="kp1lz-goal-pending">Folgt in ' + esc(g.plannedPhase) + '</span>';

        return (
          '<div class="kp1lz-goal-row">' +
            '<div class="kp1lz-goal-main">' +
              '<div class="kp1lz-goal-meta">' +
                '<span class="kp1lz-goal-code">' + esc(g.code) + '</span>' +
                '<span aria-hidden="true">·</span>' +
                '<span class="kp1lz-goal-page">' + esc(g.pageLabel) + '</span>' +
                (typesPresent.length ? '<span aria-hidden="true">·</span><span>' + esc(typesPresent.join(" / ")) + '</span>' : '') +
                (origCnt > 0 ? '<span aria-hidden="true">·</span><span class="kp1lz-goal-orig">inkl. ' + origCnt + ' ' + (origCnt === 1 ? 'Original-Beispielfrage' : 'Original-Beispielfragen') + '</span>' : '') +
              '</div>' +
              '<h4 class="kp1lz-goal-title">' + esc(g.title) + '</h4>' +
              '<p class="kp1lz-goal-detail">' + esc(g.detail) + '</p>' +
            '</div>' +
            '<div class="kp1lz-goal-actions">' + rightHtml + '</div>' +
          '</div>'
        );
      }).join("");

      return (
        '<div class="kp1lz-group ' + (cfg.isOpen ? "open" : "") + '" data-gkey="' + esc(cfg.gKey) + '">' +
          '<div class="kp1lz-group-head" data-toggle-group="' + esc(cfg.gKey) + '">' +
            '<div class="kp1lz-group-left">' +
              '<div class="kp1lz-group-meta">' + esc(cfg.metaText) + '</div>' +
              '<h3 class="kp1lz-group-title">' + esc(cfg.title) + '</h3>' +
            '</div>' +
            '<div class="kp1lz-group-right">' +
              (st.total > 0
                ? '<button type="button" data-practice-group="' + esc(cfg.groupFilterId) + '" class="kp1lz-btn kp1lz-btn-sm">Abschnitt üben</button>'
                : '') +
              '<div class="kp1lz-group-stat">' +
                '<div class="kp1lz-group-pct ' + pctClass + '">' + statLabel + '</div>' +
                '<div class="kp1lz-group-cnt">' + cntLabel + '</div>' +
              '</div>' +
              '<span class="kp1lz-chev" aria-hidden="true">▾</span>' +
            '</div>' +
          '</div>' +
          '<div class="kp1lz-group-body">' + rowsHtml + '</div>' +
        '</div>'
      );
    }

    function renderPracticeHtml() {
      var groupOpts =
        '<option value="all">' +
        esc(prefs.sortMode === "skript" ? (meta.allSkriptsLabel || "Alle Foliensätze") : (meta.allUnitsLabel || "Alle 4 Prüfungsblöcke")) +
        '</option>';
      if (prefs.sortMode === "skript") {
        catalog.skripts.forEach(function (sk) {
          var cnt = questions.filter(function (q) { return q.skriptNum === sk.num; }).length;
          groupOpts += '<option value="' + sk.num + '"' + (String(prefs.filterGroup) === String(sk.num) ? ' selected' : '') + '>' + esc(sk.code) + ' (' + cnt + ' Fragen)</option>';
        });
      } else {
        catalog.units.forEach(function (u) {
          var cnt = questions.filter(function (q) { return q.unitId === u.id; }).length;
          groupOpts += '<option value="' + esc(u.id) + '"' + (prefs.filterGroup === u.id ? ' selected' : '') + '>' + esc(u.short) + ' (' + cnt + ' Fragen)</option>';
        });
      }

      var goalOpts = '<option value="all">Alle Lernziele (LZ)</option>';
      var orderedGoalsForSelect = getOrderedGoals();
      orderedGoalsForSelect.forEach(function (g) {
        var cnt = questions.filter(function (q) { return q.goalId === g.id; }).length;
        if (cnt === 0 && prefs.filterGoal !== g.id) return;
        goalOpts += '<option value="' + esc(g.id) + '"' + (prefs.filterGoal === g.id ? ' selected' : '') + '>' + esc(g.code + ": " + g.title + " (" + cnt + ")") + '</option>';
      });
      var selectedGoalObj = prefs.filterGoal !== "all" ? goalMap[prefs.filterGoal] : null;
      var goalSelectTitle = selectedGoalObj ? (selectedGoalObj.code + ": " + selectedGoalObj.title) : "Lernziel wählen";

      var filterHtml =
        '<div class="kp1lz-filterbar">' +
          '<div class="kp1lz-seg" role="tablist" aria-label="Reihenfolge">' +
            '<button type="button" data-psort="unit" class="kp1lz-seg-btn ' + (prefs.sortMode === "unit" ? "act" : "") + '">Prüfungsblock</button>' +
            '<button type="button" data-psort="skript" class="kp1lz-seg-btn ' + (prefs.sortMode === "skript" ? "act" : "") + '">Foliensatz</button>' +
          '</div>' +
          '<select id="kp1lz-f-group" class="kp1lz-select" aria-label="Prüfungsblock oder Foliensatz wählen">' + groupOpts + '</select>' +
          '<select id="kp1lz-f-goal" class="kp1lz-select kp1lz-select-goal" aria-label="Lernziel wählen" title="' + esc(goalSelectTitle) + '">' + goalOpts + '</select>' +
          '<select id="kp1lz-f-type" class="kp1lz-select" aria-label="Fragetyp wählen">' +
            '<option value="all"' + (prefs.filterType === "all" ? " selected" : "") + '>Alle Fragetypen</option>' +
            '<option value="single"' + (prefs.filterType === "single" ? " selected" : "") + '>Typ A+ / A- (Single Choice)</option>' +
            '<option value="multi"' + (prefs.filterType === "multi" ? " selected" : "") + '>Typ N (Mehrfachauswahl)</option>' +
            '<option value="kprim"' + (prefs.filterType === "kprim" ? " selected" : "") + '>Kprim (4 Aussagen R/F)</option>' +
            '<option value="match"' + (prefs.filterType === "match" ? " selected" : "") + '>Dropdown / Zuordnung</option>' +
            '<option value="orig"' + (prefs.filterType === "orig" ? " selected" : "") + '>Nur Original-Beispielfragen</option>' +
          '</select>' +
          '<select id="kp1lz-f-status" class="kp1lz-select" aria-label="Status filtern">' +
            '<option value="all"' + (prefs.filterStatus === "all" ? " selected" : "") + '>Alle Status</option>' +
            '<option value="wrong"' + (prefs.filterStatus === "wrong" ? " selected" : "") + '>Nur falsch / unsicher gelöste</option>' +
            '<option value="todo"' + (prefs.filterStatus === "todo" ? " selected" : "") + '>Nur offene &amp; unsichere</option>' +
            '<option value="mastered"' + (prefs.filterStatus === "mastered" ? " selected" : "") + '>Nur gemeisterte</option>' +
          '</select>' +
        '</div>';

      if (!session.queue.length) {
        return filterHtml +
          '<div class="kp1lz-empty">' +
            '<h3>Keine Aufgaben für diesen Filter</h3>' +
            '<p>Für die gewählte Kombination sind aktuell keine Fragen vorhanden (oder bereits alle gemeistert). Setze den Filter zurück oder wechsle zur Übersicht.</p>' +
            '<div class="kp1lz-hero-actions" style="justify-content:center;">' +
              '<button type="button" id="kp1lz-clear-filters" class="kp1lz-btn kp1lz-btn-primary">Alle aktiven Fragen laden</button>' +
              '<button type="button" id="kp1lz-back-overview" class="kp1lz-btn">Zur Übersicht</button>' +
            '</div>' +
          '</div>';
      }

      if (session.finished || session.idx >= session.queue.length) {
        var pctRound = session.roundAttempted > 0 ? Math.round((session.roundCorrect / session.roundAttempted) * 100) : 0;
        var errCount = session.roundErrors.length;
        return filterHtml +
          '<div class="kp1lz-empty">' +
            '<h3>Durchgang abgeschlossen</h3>' +
            '<p>Du hast <strong>' + session.roundCorrect + ' von ' + session.roundAttempted + '</strong> Fragen vollständig gemeistert (' + pctRound + ' %). Dein Mastery-Fortschritt wurde in HUMANdle gespeichert.</p>' +
            '<div class="kp1lz-hero-actions" style="justify-content:center;">' +
              (errCount > 0 ? '<button type="button" id="kp1lz-repeat-err" class="kp1lz-btn kp1lz-btn-primary">Fehlerhafte wiederholen (' + errCount + ')</button>' : '') +
              '<button type="button" id="kp1lz-restart-round" class="kp1lz-btn">Runde neu starten</button>' +
              '<button type="button" id="kp1lz-back-overview" class="kp1lz-btn">Zur Lernziel-Übersicht</button>' +
            '</div>' +
          '</div>';
      }

      var q = session.queue[session.idx];
      var goal = goalMap[q.goalId];
      var unit = unitMap[q.unitId];
      var total = session.queue.length;
      var progressPct = Math.round(((session.idx + (session.answered ? 1 : 0)) / total) * 100);
      var prevTarget = session.idx === 0 ? getAdjacentFilterTarget(-1) : null;
      var nextTarget = session.idx >= total - 1 ? getAdjacentFilterTarget(1) : null;
      var prevDisabled = session.idx === 0 && !prevTarget;
      var skipDisabled = session.idx >= total - 1 && !nextTarget;
      var prevLabel = session.idx > 0 ? "← Zurück" : (prevTarget ? "← " + esc(prevTarget.codeLabel) : "← Zurück");
      var prevTitle = prevTarget ? (' title="Zur letzten Frage von ' + esc(prevTarget.fullLabel) + '"') : "";
      var skipLabel = session.idx < total - 1 ? "Überspringen →" : (nextTarget ? esc(nextTarget.codeLabel) + " →" : "Überspringen →");
      var skipTitle = nextTarget ? (' title="Zur ersten Frage von ' + esc(nextTarget.fullLabel) + '"') : "";

      var nextBtnLabel = session.idx < total - 1
        ? 'Nächste Frage →'
        : (nextTarget ? ('Weiter zu ' + esc(nextTarget.codeLabel) + ' →') : 'Auswertung anzeigen →');

      var globalStats = computeStats(questions);
      var globalSolved = globalStats.mastered + globalStats.partial + globalStats.learning;
      var globalWrong = globalStats.learning + globalStats.partial;
      var globalProgressHtml =
        '<div class="kp1lz-history-inline kp1lz-global-progress" title="Gesamtfortschritt über alle ' + globalStats.total + ' Aufgaben">' +
          '<span>Gesamt gelöst: <strong>' + globalSolved + ' / ' + globalStats.total + '</strong></span>' +
          '<span aria-hidden="true">·</span>' +
          '<span>Noch nie: <strong>' + globalStats.open + '</strong></span>' +
          '<span aria-hidden="true">·</span>' +
          '<span class="kp1lz-hist-ok">Richtig: <strong>' + globalStats.mastered + '</strong></span>' +
          '<span aria-hidden="true">·</span>' +
          '<span class="kp1lz-hist-err">Falsch: <strong>' + globalWrong + '</strong></span>' +
        '</div>';

      var navHtml =
        '<div class="kp1lz-qnav">' +
          '<div class="kp1lz-qnav-left">' +
            '<button type="button" id="kp1lz-prev" class="kp1lz-btn kp1lz-btn-sm"' + (prevDisabled ? ' disabled' : '') + prevTitle + '>' + prevLabel + '</button>' +
            '<span class="kp1lz-qcounter">Frage ' + (session.idx + 1) + ' / ' + total + '</span>' +
            globalProgressHtml +
          '</div>' +
          '<div class="kp1lz-qnav-right">' +
            '<button type="button" id="kp1lz-open-source" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-subtle">Im Skript nachschlagen</button>' +
            '<button type="button" id="kp1lz-shuffle" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-subtle"' + (total < 2 ? ' disabled' : '') + '>Mischen</button>' +
            (session.answered
              ? '<button type="button" id="kp1lz-next-top" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-primary">' + nextBtnLabel + '</button>'
              : '<button type="button" id="kp1lz-skip" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-subtle"' + (skipDisabled ? ' disabled' : '') + skipTitle + '>' + skipLabel + '</button>') +
          '</div>' +
        '</div>' +
        '<div class="kp1lz-bar-track kp1lz-bar-slim"><div class="kp1lz-bar-fill" style="width:' + progressPct + '%"></div></div>';

      var hist = getQuestionHistory(q.id);
      var histStatusCls = !hist.solved
        ? "is-new"
        : hist.lastResult === "mastered"
        ? "is-ok"
        : hist.lastResult === "partial"
        ? "is-partial"
        : "is-err";
      var histStatusTxt = !hist.solved
        ? "○ Noch nicht gelöst"
        : hist.lastResult === "mastered"
        ? "✓ Schon gelöst · zuletzt richtig"
        : hist.lastResult === "partial"
        ? "◐ Schon gelöst · zuletzt teilweise richtig"
        : "✕ Schon gelöst · zuletzt falsch";

      var historyInlineHtml =
        '<div class="kp1lz-history-inline ' + histStatusCls + '">' +
          '<span class="kp1lz-hist-status ' + histStatusCls + '">' + histStatusTxt + '</span>' +
          '<span aria-hidden="true">·</span>' +
          '<span>Gelöst: <strong>' + hist.attempts + '×</strong></span>' +
          '<span aria-hidden="true">·</span>' +
          '<span class="kp1lz-hist-ok">Richtig: <strong>' + hist.correctCount + '×</strong></span>' +
          '<span aria-hidden="true">·</span>' +
          '<span class="kp1lz-hist-err">Falsch: <strong>' + hist.wrongCount + '×</strong></span>' +
        '</div>';

      var sourceStripHtml =
        '<div class="kp1lz-source-strip">' +
          '<div class="kp1lz-source-main">' +
            (q.originBadge
              ? '<span class="kp1lz-origin-badge">' + esc(q.originBadge) + '</span><span class="kp1lz-source-sep" aria-hidden="true">·</span>'
              : '') +
            (goal
              ? '<span class="kp1lz-source-goal-code">' + esc(goal.code) + ':</span> <span class="kp1lz-source-goal-title">' + esc(goal.title) + '</span>'
              : '') +
            '<span class="kp1lz-source-sep" aria-hidden="true">·</span>' +
            '<span class="kp1lz-source-page">' + esc(q.pageLabel) + '</span>' +
            '<span class="kp1lz-source-sep" aria-hidden="true">·</span>' +
            '<span class="kp1lz-source-meta">' + esc(unit ? unit.short : "") + ' · ' + esc(typeLabel(q)) + '</span>' +
          '</div>' +
          historyInlineHtml +
        '</div>';

      var bodyHtml = "";
      if (q.type === "single") {
        bodyHtml = renderSingleBody(q);
      } else if (q.type === "multi") {
        bodyHtml = renderMultiBody(q);
      } else if (q.type === "kprim") {
        bodyHtml = renderKprimBody(q);
      } else if (q.type === "match") {
        bodyHtml = renderMatchBody(q);
      }

      var feedbackHtml = "";
      if (session.answered) {
        var fbClass = session.resultStatus === "mastered" ? "ok" : session.resultStatus === "partial" ? "partial" : "err";
        var fbTitle = "";
        if (q.type === "kprim") {
          if (session.points === 2) fbTitle = "✓ Vollständig richtig (2 / 2 P. · Gemeistert)";
          else if (session.points === 1) fbTitle = "⚠ Teilweise richtig (1 / 2 P. · 3/4 korrekt)";
          else fbTitle = "✕ Noch unsicher (0 / 2 P. · ≤ 2/4 korrekt)";
        } else if (q.type === "multi") {
          var md = session.multiDetail || {};
          if (md.exceeded) {
            fbTitle = "✕ Zu viele angekreuzt (0 / 2 P. · Regel: max. " + md.selectCount + " Kreuze)";
          } else if (session.resultStatus === "mastered") {
            fbTitle = "✓ Vollständig richtig (" + session.points + " / 2 P. · " + md.correctPicked + "/" + md.selectCount + " korrekt · Gemeistert)";
          } else if (session.resultStatus === "partial") {
            fbTitle = "⚠ Teilweise richtig (" + String(session.points).replace(".", ",") + " / 2 P. · " + md.correctPicked + "/" + md.selectCount + " korrekt)";
          } else {
            fbTitle = "✕ Noch unsicher (" + String(session.points).replace(".", ",") + " / 2 P. · " + md.correctPicked + "/" + md.selectCount + " korrekt)";
          }
        } else {
          fbTitle = session.resultStatus === "mastered"
            ? "✓ Richtig gelöst · Frage gemeistert"
            : "✕ Noch nicht ganz · Zum Wiederholen vorgemerkt";
        }

        feedbackHtml =
          '<div class="kp1lz-feedback ' + fbClass + '">' +
            '<div class="kp1lz-feedback-head">' +
              '<div class="kp1lz-feedback-title-wrap">' +
                '<span class="kp1lz-feedback-title">' + fbTitle + '</span>' +
                '<span class="kp1lz-source-page kp1lz-fb-src">' + esc(q.pageLabel) + '</span>' +
              '</div>' +
              '<div class="kp1lz-feedback-btns">' +
                '<button type="button" id="kp1lz-open-source-fb" class="kp1lz-btn kp1lz-btn-sm">Originalfolie</button>' +
                '<button type="button" id="kp1lz-next" class="kp1lz-btn kp1lz-btn-sm kp1lz-btn-primary">' + nextBtnLabel + '</button>' +
              '</div>' +
            '</div>' +
            '<p class="kp1lz-feedback-body">' + esc(q.explanation) + '</p>' +
          '</div>';
      }

      return filterHtml +
        '<div class="kp1lz-quiz-card">' +
          navHtml +
          sourceStripHtml +
          '<h3 class="kp1lz-qprompt">' + esc(q.prompt) + '</h3>' +
          bodyHtml +
          feedbackHtml +
        '</div>';
    }

    function renderSingleBody(q) {
      if (!session.singleOrder) prepareCurrentQuestionState();
      var letters = ["A", "B", "C", "D", "E", "F"];
      var reasonsMap = window.PS13_LZ_OPTION_REASONS || {};
      var qReasons = Array.isArray(q.optionReasons) ? q.optionReasons : reasonsMap[q.id];
      var html = '<div class="kp1lz-opts">';
      session.singleOrder.forEach(function (item, viewIdx) {
        var cls = "kp1lz-opt";
        var stateLabel = "";
        var reasonHtml = "";
        if (session.answered) {
          var isRight = item.origIdx === q.answer;
          var isChosen = session.singleChoice === viewIdx;
          if (isRight) {
            cls += " is-right";
            stateLabel = isChosen ? "✓ Richtig gewählt" : "✓ Richtig";
          } else if (isChosen) {
            cls += " is-wrong";
            stateLabel = "✕ Gewählt";
          }
          var optReason = Array.isArray(qReasons) && qReasons[item.origIdx] ? qReasons[item.origIdx] : "";
          if (optReason) {
            cls += " has-reason";
            var prefix = isRight
              ? (isChosen ? "✓ Korrekt gewählt" : "✓ Gesuchte Lösung")
              : (isChosen ? "✕ Deine Wahl" : "• Einordnung");
            reasonHtml = '<div class="kp1lz-opt-reason"><strong>' + prefix + ':</strong> ' + esc(optReason) + '</div>';
          }
        }
        html +=
          '<button type="button" class="' + cls + '" data-single-opt="' + viewIdx + '"' + (session.answered ? ' disabled' : '') + '>' +
            '<div class="kp1lz-opt-top">' +
              '<span class="kp1lz-opt-key">' + (letters[viewIdx] || (viewIdx + 1)) + '</span>' +
              '<span class="kp1lz-opt-text">' + esc(item.text) + '</span>' +
              (stateLabel ? '<span class="kp1lz-opt-state">' + stateLabel + '</span>' : '') +
            '</div>' +
            reasonHtml +
          '</button>';
      });
      html += '</div>';
      return html;
    }

    function renderMultiBody(q) {
      if (!session.multiOrder) prepareCurrentQuestionState();
      var selectCount = typeof q.selectCount === "number" ? q.selectCount : q.answers.length;
      var ansSet = {};
      (q.answers || []).forEach(function (idx) { ansSet[idx] = true; });
      var pickedCount = Object.keys(session.multiSel).filter(function (k) { return session.multiSel[k]; }).length;

      var html = '<div class="kp1lz-multi-grid">';
      session.multiOrder.forEach(function (item) {
        var isPicked = Boolean(session.multiSel[item.origIdx]);
        var isCorrect = Boolean(ansSet[item.origIdx]);
        var cls = "kp1lz-opt kp1lz-multi-opt";
        var stateLabel = "";
        var boxChar = isPicked ? "☑" : "☐";

        if (!session.answered) {
          if (isPicked) cls += " is-picked";
        } else {
          if (isPicked && isCorrect) {
            cls += " is-right";
            stateLabel = "✓ Richtig";
          } else if (isPicked && !isCorrect) {
            cls += " is-wrong";
            stateLabel = "✕ Falsch";
          } else if (!isPicked && isCorrect) {
            cls += " is-missed";
            stateLabel = "✓ Wäre richtig";
          }
        }

        html +=
          '<button type="button" class="' + cls + '" data-multi-orig="' + item.origIdx + '"' + (session.answered ? ' disabled' : '') + '>' +
            '<span class="kp1lz-opt-key kp1lz-multi-box" aria-hidden="true">' + boxChar + '</span>' +
            '<span>' + esc(item.text) + '</span>' +
            (stateLabel ? '<span class="kp1lz-opt-state">' + stateLabel + '</span>' : '') +
          '</button>';
      });
      html += '</div>';

      if (!session.answered) {
        var overWarn = pickedCount > selectCount;
        var hintTxt = overWarn
          ? '⚠ ' + pickedCount + ' angekreuzt — Achtung: Bei mehr als ' + selectCount + ' Kreuzen gibt es nach ZHAW-Regel 0 Punkte!'
          : pickedCount + ' von ' + selectCount + ' ausgewählt · ZHAW-Skala: 4/4 = 2 P., 3/4 = 1,5 P., 2/4 = 1 P., 1/4 = 0,5 P. (> ' + selectCount + ' = 0 P.)';
        html +=
          '<div class="kp1lz-action-row">' +
            '<span class="kp1lz-status-hint' + (overWarn ? ' is-warn' : '') + '">' + hintTxt + '</span>' +
            '<button type="button" id="kp1lz-check-multi" class="kp1lz-btn kp1lz-btn-primary"' + (pickedCount === 0 ? ' disabled' : '') + '>✓ Typ N prüfen</button>' +
          '</div>';
      }
      return html;
    }

    function renderKprimBody(q) {
      var ratedCount = 0;
      q.statements.forEach(function (_, idx) {
        if (typeof session.kprimSel[idx] === "boolean") ratedCount++;
      });

      var html = '<div class="kp1lz-kprim-list">';
      q.statements.forEach(function (st, idx) {
        var val = session.kprimSel[idx];
        var rowCls = "kp1lz-kprim-row";
        if (session.answered) {
          rowCls += val === st.correct ? " is-ok" : " is-err";
        }
        var tCls = "kp1lz-tf-btn";
        var fCls = "kp1lz-tf-btn";
        if (!session.answered) {
          if (val === true) tCls += " sel-true";
          if (val === false) fCls += " sel-false";
        } else {
          if (st.correct === true) tCls += " ans-ok";
          else if (val === true) tCls += " ans-err";
          if (st.correct === false) fCls += " ans-ok";
          else if (val === false) fCls += " ans-err";
        }

        html +=
          '<div class="' + rowCls + '">' +
            '<div class="kp1lz-kprim-top">' +
              '<div class="kp1lz-kprim-text"><span class="kp1lz-kprim-idx">' + (idx + 1) + '.</span>' + esc(st.text) + '</div>' +
              '<div class="kp1lz-tf-group" role="group" aria-label="Aussage ' + (idx + 1) + '">' +
                '<button type="button" class="' + tCls + '" data-kp-idx="' + idx + '" data-kp-val="1"' + (session.answered ? ' disabled' : '') + '>Richtig</button>' +
                '<button type="button" class="' + fCls + '" data-kp-idx="' + idx + '" data-kp-val="0"' + (session.answered ? ' disabled' : '') + '>Falsch</button>' +
              '</div>' +
            '</div>' +
            (session.answered
              ? '<div class="kp1lz-kprim-reason"><strong>' + (val === st.correct ? '✓ Korrekt bewertet' : '✕ Soll: ' + (st.correct ? 'Richtig' : 'Falsch')) + ':</strong> ' + esc(st.reason) + '</div>'
              : '') +
          '</div>';
      });
      html += '</div>';

      if (!session.answered) {
        html +=
          '<div class="kp1lz-action-row">' +
            '<span class="kp1lz-status-hint">' + ratedCount + ' von ' + q.statements.length + ' Aussagen bewertet · ZHAW-Skala: 4/4 = 2 P., 3/4 = 1 P.</span>' +
            '<button type="button" id="kp1lz-check-kprim" class="kp1lz-btn kp1lz-btn-primary"' + (ratedCount < q.statements.length ? ' disabled' : '') + '>✓ Kprim prüfen</button>' +
          '</div>';
      }
      return html;
    }

    function renderMatchBody(q) {
      if (!session.matchRows) prepareCurrentQuestionState();
      var filled = 0;
      session.matchRows.forEach(function (r) {
        if (session.matchSel[r.origIdx]) filled++;
      });

      var matchReasonsMap = window.PS13_LZ_MATCH_REASONS || {};
      var qMatchReasons = Array.isArray(q.pairReasons) ? q.pairReasons : matchReasonsMap[q.id];
      var html = '<div class="kp1lz-match-list">';
      session.matchRows.forEach(function (r) {
        var cur = session.matchSel[r.origIdx] || "";
        var rowCls = "kp1lz-match-row";
        if (session.answered) {
          rowCls += cur === r.right ? " is-ok" : " is-err";
        }
        var rowReason = r.reason || (Array.isArray(qMatchReasons) ? qMatchReasons[r.origIdx] : "") || "";
        var optHtml = '<option value="">— Zuordnung wählen —</option>';
        session.matchOpts.forEach(function (optVal) {
          optHtml += '<option value="' + esc(optVal) + '"' + (cur === optVal ? ' selected' : '') + '>' + esc(optVal) + '</option>';
        });

        html +=
          '<div class="' + rowCls + '">' +
            '<div class="kp1lz-match-left">' + esc(r.left) + '</div>' +
            '<div class="kp1lz-match-right">' +
              '<select class="kp1lz-match-select" data-match-row="' + r.origIdx + '"' + (session.answered ? ' disabled' : '') + '>' + optHtml + '</select>' +
              (session.answered && cur !== r.right
                ? '<span class="kp1lz-match-corr">Richtig: ' + esc(r.right) + '</span>'
                : session.answered
                ? '<span class="kp1lz-match-corr">✓ Korrekt zugeordnet</span>'
                : '') +
            '</div>' +
            (session.answered && rowReason
              ? '<div class="kp1lz-match-reason"><strong>Erklärung:</strong> ' + esc(rowReason) + '</div>'
              : '') +
          '</div>';
      });
      html += '</div>';

      if (!session.answered) {
        html +=
          '<div class="kp1lz-action-row">' +
            '<span class="kp1lz-status-hint">' + filled + ' von ' + session.matchRows.length + ' zugeordnet</span>' +
            '<button type="button" id="kp1lz-check-match" class="kp1lz-btn kp1lz-btn-primary"' + (filled < session.matchRows.length ? ' disabled' : '') + '>✓ Zuordnung prüfen</button>' +
          '</div>';
      }
      return html;
    }

    var stageSyncRaf = null;
    var stageSyncTimer = null;
    var stageSyncTimer2 = null;
    var lastRenderedQId = null;

    function syncPracticeStageHeight() {
      var isVisible = Boolean(
        container &&
        container.offsetParent !== null &&
        !container.classList.contains("hidden") &&
        (!container.parentElement || !container.parentElement.classList.contains("hidden"))
      );
      var isPracticeDesktop = Boolean(
        isVisible &&
        prefs.subTab === "practice" &&
        window.innerWidth >= 768
      );
      var stageEl = container ? container.querySelector(".kp1lz-quiz-card, .kp1lz-empty") : null;

      if (!isPracticeDesktop) {
        if (document.documentElement.hasAttribute("data-kp1lz-practice")) {
          document.documentElement.removeAttribute("data-kp1lz-practice");
        }
        if (container) container.style.removeProperty("--kp1lz-stage-h");
        if (stageEl) stageEl.style.removeProperty("--kp1lz-stage-h");
        return;
      }

      var enteredPractice = document.documentElement.getAttribute("data-kp1lz-practice") !== "1";
      if (enteredPractice) {
        document.documentElement.setAttribute("data-kp1lz-practice", "1");
        if ((window.scrollY || 0) > 0) {
          window.scrollTo(0, 0);
        }
      }

      if (stageEl) {
        var rect = stageEl.getBoundingClientRect();
        var topPx = Math.max(0, Math.round(rect.top));
        var availH = Math.max(240, Math.floor(window.innerHeight - topPx - 10));
        var nextVal = availH + "px";
        if (container && container.style.getPropertyValue("--kp1lz-stage-h") !== nextVal) {
          container.style.setProperty("--kp1lz-stage-h", nextVal);
        }
        if (stageEl.style.getPropertyValue("--kp1lz-stage-h") !== nextVal) {
          stageEl.style.setProperty("--kp1lz-stage-h", nextVal);
        }
      }
    }

    function scheduleSyncStage() {
      syncPracticeStageHeight();
      if (stageSyncRaf) window.cancelAnimationFrame(stageSyncRaf);
      stageSyncRaf = window.requestAnimationFrame(function () {
        stageSyncRaf = null;
        syncPracticeStageHeight();
      });
      if (stageSyncTimer) window.clearTimeout(stageSyncTimer);
      stageSyncTimer = window.setTimeout(function () {
        stageSyncTimer = null;
        syncPracticeStageHeight();
      }, 120);
      if (stageSyncTimer2) window.clearTimeout(stageSyncTimer2);
      stageSyncTimer2 = window.setTimeout(function () {
        stageSyncTimer2 = null;
        syncPracticeStageHeight();
      }, 320);
    }

    container.__kp1lzSyncStage = scheduleSyncStage;
    if (!container.__kp1lzStageBound) {
      container.__kp1lzStageBound = true;
      var triggerSync = function () {
        if (typeof container.__kp1lzSyncStage === "function") {
          container.__kp1lzSyncStage();
        }
      };
      window.addEventListener("resize", triggerSync);
      window.addEventListener("load", triggerSync);
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(triggerSync);
      }
      if (typeof MutationObserver !== "undefined") {
        var visObs = new MutationObserver(triggerSync);
        visObs.observe(container, { attributes: true, attributeFilter: ["class", "style"] });
        if (container.parentElement && container.parentElement !== document.body) {
          visObs.observe(container.parentElement, { attributes: true, attributeFilter: ["class", "style"] });
        }
        visObs.observe(document.documentElement, { attributes: true, attributeFilter: ["class", "data-zhaw-booting"] });
      }
      if (typeof ResizeObserver !== "undefined") {
        var rObs = new ResizeObserver(triggerSync);
        rObs.observe(document.documentElement);
        rObs.observe(container);
      }
    }

    function render() {
      var curQNow = prefs.subTab === "practice" && session.queue && session.queue[session.idx] ? session.queue[session.idx] : null;
      var curQIdNow = curQNow ? curQNow.id : null;
      var sameQ = Boolean(curQIdNow && curQIdNow === lastRenderedQId);
      var prevScrollEl = container ? container.querySelector(".kp1lz-kprim-list, .kp1lz-match-list, .kp1lz-opts, .kp1lz-multi-grid") : null;
      var savedListScroll = (prevScrollEl && sameQ) ? prevScrollEl.scrollTop : 0;
      var savedWinY = sameQ ? (window.scrollY || document.documentElement.scrollTop || 0) : 0;

      var allStats = computeStats(questions);
      var subTabsHtml =
        '<div class="kp1lz-subtabs" role="tablist" aria-label="Lernziele-Ansicht">' +
          '<div class="kp1lz-subtabs-group">' +
            '<button type="button" id="kp1lz-tab-ov" role="tab" aria-selected="' + (prefs.subTab === "overview" ? "true" : "false") + '" class="kp1lz-stab ' + (prefs.subTab === "overview" ? "act active" : "") + '">📋 Übersicht</button>' +
            '<button type="button" id="kp1lz-tab-tr" role="tab" aria-selected="' + (prefs.subTab === "practice" ? "true" : "false") + '" class="kp1lz-stab ' + (prefs.subTab === "practice" ? "act active" : "") + '">✍️ Üben (A+/A-, Typ N, Kprim &amp; Zuordnung)</button>' +
          '</div>' +
          '<div class="kp1lz-subtabs-meta">' +
            allStats.mastered + ' / ' + allStats.total + ' gemeistert · ' + allStats.pct + ' % Mastery' +
          '</div>' +
        '</div>';

      var innerHtml = prefs.subTab === "overview" ? renderOverviewHtml() : renderPracticeHtml();
      var rootCls = "kp1lz-root" + (prefs.subTab === "practice" ? " is-practice" : "");
      container.innerHTML = '<div class="' + rootCls + '">' + subTabsHtml + innerHtml + '</div>';
      lastRenderedQId = curQIdNow;
      bindEvents();
      syncDeepLink();
      scheduleSyncStage();
      var applySavedScroll = function () {
        if (savedListScroll > 0) {
          var nextScrollEl = container.querySelector(".kp1lz-kprim-list, .kp1lz-match-list, .kp1lz-opts, .kp1lz-multi-grid");
          if (nextScrollEl) nextScrollEl.scrollTop = savedListScroll;
        }
        if (sameQ && savedWinY > 0 && (window.scrollY || document.documentElement.scrollTop || 0) !== savedWinY) {
          try { window.scrollTo({ top: savedWinY, behavior: "instant" }); } catch (e) { window.scrollTo(0, savedWinY); }
        }
      };
      applySavedScroll();
      if (sameQ && (savedListScroll > 0 || savedWinY > 0) && typeof window.requestAnimationFrame === "function") {
        window.requestAnimationFrame(applySavedScroll);
      }
    }

    function bindEvents() {
      var ovBtn = container.querySelector("#kp1lz-tab-ov");
      var trBtn = container.querySelector("#kp1lz-tab-tr");
      if (ovBtn) ovBtn.onclick = function () {
        var wasPractice = prefs.subTab !== "overview";
        prefs.subTab = "overview";
        session.confirmReset = false;
        savePrefs(prefs);
        render();
        if (wasPractice && window.zhawScrollMemory) {
          window.zhawScrollMemory.restore("lernziele-ov");
        }
      };
      if (trBtn) trBtn.onclick = function () {
        if (!session.queue.length) {
          resumePractice();
        } else {
          if (prefs.subTab === "overview" && window.zhawScrollMemory) {
            window.zhawScrollMemory.save("lernziele-ov");
          }
          prefs.subTab = "practice";
          savePrefs(prefs);
          render();
        }
      };

      var resumeBtn = container.querySelector("#kp1lz-resume");
      if (resumeBtn) resumeBtn.onclick = function () {
        resumePractice();
      };

      var repWrongBtn = container.querySelector("#kp1lz-repeat-wrong");
      if (repWrongBtn) repWrongBtn.onclick = function () {
        startPracticeWithFilter({ sortMode: prefs.sortMode, group: "all", goal: "all", type: "all", status: "wrong" });
      };

      container.querySelectorAll("[data-sort]").forEach(function (btn) {
        btn.onclick = function () {
          prefs.sortMode = btn.getAttribute("data-sort") === "skript" ? "skript" : "unit";
          prefs.filterGroup = "all";
          savePrefs(prefs);
          render();
        };
      });

      var expAll = container.querySelector("#kp1lz-expand-all");
      if (expAll) expAll.onclick = function () {
        if (prefs.sortMode === "skript") {
          catalog.skripts.forEach(function (s) { prefs.openGroups["skript-" + s.num] = true; });
        } else {
          catalog.units.forEach(function (u) { prefs.openGroups["unit-" + u.id] = true; });
        }
        savePrefs(prefs);
        render();
      };

      var colAll = container.querySelector("#kp1lz-collapse-all");
      if (colAll) colAll.onclick = function () {
        prefs.openGroups = {};
        savePrefs(prefs);
        render();
      };

      var rstAsk = container.querySelector("#kp1lz-rst-ask");
      if (rstAsk) rstAsk.onclick = function () {
        session.confirmReset = true;
        render();
      };
      var rstCancel = container.querySelector("#kp1lz-rst-cancel");
      if (rstCancel) rstCancel.onclick = function () {
        session.confirmReset = false;
        render();
      };
      var rstYes = container.querySelector("#kp1lz-rst-yes");
      if (rstYes) rstYes.onclick = function () {
        mastery = {};
        saveMastery(mastery);
        session.confirmReset = false;
        prefs.lastQuestionId = null;
        prefs.lastQuestionAnswered = false;
        prefs.scopeBookmarks = {};
        startPracticeWithFilter({ sortMode: "unit", group: "all", goal: "all", type: "all", status: "all", restart: true });
      };

      container.querySelectorAll("[data-toggle-group]").forEach(function (el) {
        el.onclick = function (ev) {
          if (ev.target && ev.target.closest("[data-practice-group]")) return;
          var key = el.getAttribute("data-toggle-group");
          prefs.openGroups[key] = !prefs.openGroups[key];
          savePrefs(prefs);
          render();
        };
      });

      container.querySelectorAll("[data-practice-group]").forEach(function (btn) {
        btn.onclick = function (ev) {
          ev.stopPropagation();
          startPracticeWithFilter({
            sortMode: prefs.sortMode,
            group: btn.getAttribute("data-practice-group"),
            goal: "all",
            type: "all",
            status: "all",
          });
        };
      });

      container.querySelectorAll("[data-practice-goal]").forEach(function (btn) {
        btn.onclick = function () {
          startPracticeWithFilter({
            sortMode: prefs.sortMode,
            group: "all",
            goal: btn.getAttribute("data-practice-goal"),
            type: "all",
            status: "all",
          });
        };
      });

      container.querySelectorAll("[data-psort]").forEach(function (btn) {
        btn.onclick = function () {
          prefs.sortMode = btn.getAttribute("data-psort") === "skript" ? "skript" : "unit";
          prefs.filterGroup = "all";
          savePrefs(prefs);
          rebuildSessionWithResume();
          render();
        };
      });

      var fGroup = container.querySelector("#kp1lz-f-group");
      if (fGroup) fGroup.onchange = function () {
        prefs.filterGroup = fGroup.value;
        prefs.filterGoal = "all";
        savePrefs(prefs);
        rebuildSessionWithResume();
        render();
      };

      var fGoal = container.querySelector("#kp1lz-f-goal");
      if (fGoal) fGoal.onchange = function () {
        prefs.filterGoal = fGoal.value;
        if (prefs.filterGoal !== "all") prefs.filterGroup = "all";
        savePrefs(prefs);
        rebuildSessionWithResume();
        render();
      };

      var fType = container.querySelector("#kp1lz-f-type");
      if (fType) fType.onchange = function () {
        prefs.filterType = fType.value;
        savePrefs(prefs);
        rebuildSessionWithResume();
        render();
      };

      var fStatus = container.querySelector("#kp1lz-f-status");
      if (fStatus) fStatus.onchange = function () {
        prefs.filterStatus = fStatus.value;
        savePrefs(prefs);
        rebuildSessionWithResume();
        render();
      };

      var clrFlt = container.querySelector("#kp1lz-clear-filters");
      if (clrFlt) clrFlt.onclick = function () {
        startPracticeWithFilter({ sortMode: prefs.sortMode, group: "all", goal: "all", type: "all", status: "all" });
      };

      var backOv = container.querySelector("#kp1lz-back-overview");
      if (backOv) backOv.onclick = function () {
        var wasPractice = prefs.subTab !== "overview";
        prefs.subTab = "overview";
        savePrefs(prefs);
        render();
        if (wasPractice && window.zhawScrollMemory) {
          window.zhawScrollMemory.restore("lernziele-ov");
        }
      };

      var repErr = container.querySelector("#kp1lz-repeat-err");
      if (repErr) repErr.onclick = function () {
        rebuildSession(session.roundErrors, 0, true);
        render();
      };

      var rstRnd = container.querySelector("#kp1lz-restart-round");
      if (rstRnd) rstRnd.onclick = function () {
        markCurrentScopeCompleted();
        rebuildSession(getFilteredQuestions(), 0, false);
        render();
      };

      var curQ = session.queue[session.idx];
      var curGoal = curQ ? goalMap[curQ.goalId] : null;
      var curSkript = curQ ? skriptMap[curQ.skriptNum] : curGoal ? skriptMap[curGoal.skriptNum] : null;

      var openSrc = container.querySelector("#kp1lz-open-source");
      if (openSrc && curQ) openSrc.onclick = function () { openOriginalSource(moduleId, curQ, curGoal, curSkript); };
      var openSrcFb = container.querySelector("#kp1lz-open-source-fb");
      if (openSrcFb && curQ) openSrcFb.onclick = function () { openOriginalSource(moduleId, curQ, curGoal, curSkript); };

      var prevBtn = container.querySelector("#kp1lz-prev");
      if (prevBtn) prevBtn.onclick = function () {
        if (session.idx > 0) {
          session.idx--;
          prepareCurrentQuestionState();
          render();
        } else {
          var adjPrev = getAdjacentFilterTarget(-1);
          if (adjPrev) stepToAdjacentFilter(adjPrev, true);
        }
      };

      var skipBtn = container.querySelector("#kp1lz-skip");
      if (skipBtn) skipBtn.onclick = function () {
        if (session.idx < session.queue.length - 1) {
          session.idx++;
          prepareCurrentQuestionState();
          render();
        } else {
          if (session.answered) markCurrentScopeCompleted();
          var adjNext = getAdjacentFilterTarget(1);
          if (adjNext) stepToAdjacentFilter(adjNext, false);
        }
      };

      var shufBtn = container.querySelector("#kp1lz-shuffle");
      if (shufBtn) shufBtn.onclick = function () {
        session.queue = shuffleArray(session.queue);
        session.idx = 0;
        prepareCurrentQuestionState();
        render();
      };

      function goNextQuestion() {
        if (session.idx < session.queue.length - 1) {
          session.idx++;
          prepareCurrentQuestionState();
          render();
        } else {
          markCurrentScopeCompleted();
          var adjNext = getAdjacentFilterTarget(1);
          if (adjNext) {
            stepToAdjacentFilter(adjNext, false);
          } else {
            session.finished = true;
            render();
          }
        }
        if (window.scrollY > 40) {
          window.scrollTo({ top: 0, behavior: "smooth" });
        }
      }

      var nextBtn = container.querySelector("#kp1lz-next");
      if (nextBtn) nextBtn.onclick = goNextQuestion;
      var nextTopBtn = container.querySelector("#kp1lz-next-top");
      if (nextTopBtn) nextTopBtn.onclick = goNextQuestion;

      if (!container.__kp1lzKeyBound) {
        container.__kp1lzKeyBound = true;
        document.addEventListener("keydown", function (ev) {
          if (!container || container.classList.contains("hidden")) return;
          if (container.offsetParent === null) return;
          if (prefs.subTab !== "practice" || !session.answered) return;
          var tag = ev.target && ev.target.tagName ? ev.target.tagName.toUpperCase() : "";
          if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
          if (ev.key === "Enter" || ev.key === "ArrowRight") {
            ev.preventDefault();
            var btn = container.querySelector("#kp1lz-next") || container.querySelector("#kp1lz-next-top");
            if (btn) btn.click();
          }
        });
      }

      // Answer handlers: Typ A+ / A-
      if (curQ && curQ.type === "single" && !session.answered) {
        container.querySelectorAll("[data-single-opt]").forEach(function (btn) {
          btn.onclick = function () {
            var viewIdx = Number(btn.getAttribute("data-single-opt"));
            var picked = session.singleOrder[viewIdx];
            session.singleChoice = viewIdx;
            var isOk = Boolean(picked && picked.origIdx === curQ.answer);
            recordOutcome(curQ, isOk ? "mastered" : "learning", isOk ? 1 : 0, 1);
            render();
          };
        });
      }

      // Answer handlers: Typ N (Mehrfachauswahl)
      if (curQ && curQ.type === "multi" && !session.answered) {
        container.querySelectorAll("[data-multi-orig]").forEach(function (btn) {
          btn.onclick = function () {
            var origIdx = Number(btn.getAttribute("data-multi-orig"));
            if (session.multiSel[origIdx]) delete session.multiSel[origIdx];
            else session.multiSel[origIdx] = true;
            render();
          };
        });
        var chkMulti = container.querySelector("#kp1lz-check-multi");
        if (chkMulti) chkMulti.onclick = function () {
          var selectCount = typeof curQ.selectCount === "number" ? curQ.selectCount : curQ.answers.length;
          var ansSet = {};
          (curQ.answers || []).forEach(function (idx) { ansSet[idx] = true; });
          var pickedKeys = Object.keys(session.multiSel).filter(function (k) { return session.multiSel[k]; });
          var exceeded = pickedKeys.length > selectCount;
          var correctPicked = 0;
          var wrongPicked = 0;
          pickedKeys.forEach(function (k) {
            if (ansSet[Number(k)]) correctPicked++;
            else wrongPicked++;
          });
          var pts = exceeded ? 0 : Math.round((correctPicked / selectCount) * 2 * 10) / 10;
          var status = !exceeded && correctPicked === selectCount && wrongPicked === 0
            ? "mastered"
            : pts >= 1
            ? "partial"
            : "learning";
          session.multiDetail = {
            correctPicked: correctPicked,
            wrongPicked: wrongPicked,
            selectCount: selectCount,
            exceeded: exceeded,
          };
          recordOutcome(curQ, status, pts, 2);
          render();
        };
      }

      // Answer handlers: Kprim
      if (curQ && curQ.type === "kprim" && !session.answered) {
        container.querySelectorAll("[data-kp-idx]").forEach(function (btn) {
          btn.onclick = function () {
            var idx = Number(btn.getAttribute("data-kp-idx"));
            var val = btn.getAttribute("data-kp-val") === "1";
            session.kprimSel[idx] = val;
            render();
          };
        });
        var chkKp = container.querySelector("#kp1lz-check-kprim");
        if (chkKp) chkKp.onclick = function () {
          var rightCount = 0;
          curQ.statements.forEach(function (st, idx) {
            if (session.kprimSel[idx] === st.correct) rightCount++;
          });
          var pts = rightCount === 4 ? 2 : rightCount === 3 ? 1 : 0;
          var status = pts === 2 ? "mastered" : pts === 1 ? "partial" : "learning";
          recordOutcome(curQ, status, pts, 2);
          render();
        };
      }

      // Answer handlers: Match / Dropdown
      if (curQ && curQ.type === "match" && !session.answered) {
        container.querySelectorAll("[data-match-row]").forEach(function (selEl) {
          selEl.onchange = function () {
            var rIdx = Number(selEl.getAttribute("data-match-row"));
            session.matchSel[rIdx] = selEl.value;
            render();
          };
        });
        var chkMt = container.querySelector("#kp1lz-check-match");
        if (chkMt) chkMt.onclick = function () {
          var rightCount = 0;
          session.matchRows.forEach(function (r) {
            if (session.matchSel[r.origIdx] === r.right) rightCount++;
          });
          var isOk = rightCount === session.matchRows.length;
          recordOutcome(curQ, isOk ? "mastered" : "learning", rightCount, session.matchRows.length);
          render();
        };
      }
    }

    if (prefs.subTab === "practice") {
      var initList = getFilteredQuestions();
      var initIdx = findResumeTargetIndex(initList);
      rebuildSession(initList, initIdx);
    }
    render();
  }

  window.PS13Lernziele = {
    mount: mount,
    getAllQuestions: getAllQuestions,
  };
})();
