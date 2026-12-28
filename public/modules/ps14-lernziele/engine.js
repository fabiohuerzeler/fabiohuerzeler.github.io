/**
 * PS1-4 KVTdle Lernziele – Interaktive Zuordnungs-Engine & Schwächenanalyse
 * Rendert in #view-lernziele über window.renderPs14Lernziele(rootEl)
 * Schweizer Hochdeutsch (konsequent «ss», kein «ß»).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "kvtdle_lernziele_v1";

  var state = {
    rootEl: null,
    subview: "overview", // "overview" | "train"
    mode: "random", // "random" | "errors"
    errorQueue: [],
    errorIndex: 0,
    errorSkippedCount: 0,
    selectedFieldId: null,
    checked: false,
    lastResult: null, // { isCorrect, chosenId, correctId, xpAwarded }
    showHint: false,
    openLeitfragen: {}, // { kachelId: true }
    openKacheln: {}, // { kachelId: true } im Trainer (standardmässig eingeklappt)
    keepAllOpen: false, // true nach «Alles ausklappen», bleibt über Aussagen erhalten
    openOverviewKacheln: {}, // { kachelId: true } in der Übersicht
    ovSort: "schema", // "schema" | "weakest"
    sessionRight: 0,
    sessionWrong: 0,
    confirmReset: false,
    listenersBound: false
  };

  function getCatalog() {
    return window.PS14_LZ_CATALOG;
  }

  function getAllStatements() {
    var s1 = window.PS14_LZ_STATEMENTS_SITUATIV || [];
    var s2 = window.PS14_LZ_STATEMENTS_KONTEXT || [];
    var s3 = window.PS14_LZ_STATEMENTS_THERAPIE || [];
    return s1.concat(s2, s3);
  }

  function getStmtMap() {
    var map = {};
    getAllStatements().forEach(function (st) {
      map[st.id] = st;
    });
    return map;
  }

  function normalizeLegacyFieldId(id) {
    return id === "af" ? "af_akut" : id;
  }

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          var byStmt = parsed.byStmt && typeof parsed.byStmt === "object" ? parsed.byStmt : {};
          Object.keys(byStmt).forEach(function (sid) {
            if (byStmt[sid] && byStmt[sid].lastChosen === "af") {
              byStmt[sid].lastChosen = "af_akut";
            }
          });
          var rawConf = parsed.confusions && typeof parsed.confusions === "object" ? parsed.confusions : {};
          var confusions = {};
          Object.keys(rawConf).forEach(function (key) {
            var cnt = rawConf[key];
            if (!cnt || cnt <= 0) return;
            var parts = key.split("::");
            if (parts.length !== 2) return;
            var a = normalizeLegacyFieldId(parts[0]);
            var b = normalizeLegacyFieldId(parts[1]);
            if (a === b) return;
            var nk = a + "::" + b;
            confusions[nk] = (confusions[nk] || 0) + cnt;
          });
          var deck = parsed.deck && typeof parsed.deck === "object" ? parsed.deck : null;
          return {
            byStmt: byStmt,
            confusions: confusions,
            deck: deck
          };
        }
      }
    } catch (e) {
      // fallback to clean state
    }
    return { byStmt: {}, confusions: {}, deck: null };
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (e) {
      // ignore quota errors
    }
  }

  /**
   * Stellt sicher, dass ein persistenter, randomisierter Gesamtdurchlauf über alle Aussagen existiert:
   * - currentId bleibt fixiert, bis der Nutzende antwortet + weitergeht ODER überspringt.
   * - order enthält alle noch nicht bearbeiteten, nicht übersprungenen Aussagen (randomisiert).
   * - skipped enthält übersprungene Aussagen – sie kommen ganz am Schluss nach allen übrigen.
   * - doneIds enthält die im aktuellen Gesamtdurchlauf bereits erledigten Aussagen.
   */
  function ensureDeck(prog, allStmts) {
    var stmtMap = {};
    var allIds = [];
    allStmts.forEach(function (st) {
      stmtMap[st.id] = true;
      allIds.push(st.id);
    });

    var changed = false;
    var deck = prog.deck;

    if (!deck || !Array.isArray(deck.order) || !Array.isArray(deck.skipped) || !Array.isArray(deck.doneIds)) {
      // Erst-Initialisierung oder Migration aus bestehendem Fortschritt
      var doneInit = [];
      var unseenInit = [];
      allStmts.forEach(function (st) {
        var entry = prog.byStmt[st.id];
        if (entry && entry.attempts > 0) {
          doneInit.push(st.id);
        } else {
          unseenInit.push(st.id);
        }
      });
      var shuffledInit = shuffle(unseenInit);
      var firstId = shuffledInit.length > 0 ? shuffledInit.shift() : null;
      deck = {
        order: shuffledInit,
        skipped: [],
        doneIds: doneInit,
        currentId: firstId,
        currentFromSkipped: false
      };
      prog.deck = deck;
      saveProgress(prog);
      return deck;
    }

    // Bestehendes Deck gegen aktuellen Aussagen-Pool bereinigen & neue Aussagen anhängen
    var seen = {};
    var cleanDone = [];
    deck.doneIds.forEach(function (id) {
      if (stmtMap[id] && !seen[id]) {
        seen[id] = true;
        cleanDone.push(id);
      } else {
        changed = true;
      }
    });

    var cleanCurrent = null;
    var fromSkipped = !!deck.currentFromSkipped;
    if (deck.currentId && stmtMap[deck.currentId] && !seen[deck.currentId]) {
      cleanCurrent = deck.currentId;
      seen[cleanCurrent] = true;
    } else if (deck.currentId) {
      changed = true;
      fromSkipped = false;
    }

    var cleanOrder = [];
    deck.order.forEach(function (id) {
      if (stmtMap[id] && !seen[id]) {
        seen[id] = true;
        cleanOrder.push(id);
      } else {
        changed = true;
      }
    });

    var cleanSkipped = [];
    deck.skipped.forEach(function (id) {
      if (stmtMap[id] && !seen[id]) {
        seen[id] = true;
        cleanSkipped.push(id);
      } else {
        changed = true;
      }
    });

    // Neu hinzugekommene Aussagen zufällig in den Rest einreihen
    var missing = [];
    allIds.forEach(function (id) {
      if (!seen[id]) {
        missing.push(id);
      }
    });
    if (missing.length > 0) {
      cleanOrder = cleanOrder.concat(shuffle(missing));
      changed = true;
    }

    // Falls keine aktive Aussage fixiert ist, nächste aus order (oder sonst skipped) ziehen
    if (!cleanCurrent) {
      if (cleanOrder.length > 0) {
        cleanCurrent = cleanOrder.shift();
        fromSkipped = false;
        changed = true;
      } else if (cleanSkipped.length > 0) {
        cleanCurrent = cleanSkipped.shift();
        fromSkipped = true;
        changed = true;
      }
    }

    deck.doneIds = cleanDone;
    deck.order = cleanOrder;
    deck.skipped = cleanSkipped;
    deck.currentId = cleanCurrent;
    deck.currentFromSkipped = fromSkipped;
    prog.deck = deck;

    if (changed) {
      saveProgress(prog);
    }
    return deck;
  }

  function resetProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    state.confirmReset = false;
    state.mode = "random";
    state.errorQueue = [];
    state.errorIndex = 0;
    state.errorSkippedCount = 0;
    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
    state.showHint = false;
    state.sessionRight = 0;
    state.sessionWrong = 0;
    state.subview = "overview";
    render();
  }

  function shuffle(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function getOpenErrorIds(prog, allStmts) {
    var ids = [];
    allStmts.forEach(function (st) {
      var entry = prog.byStmt[st.id];
      if (entry && entry.attempts > 0 && !entry.lastCorrect) {
        ids.push(st.id);
      }
    });
    return ids;
  }

  function computeAnalytics(prog, allStmts, catalog) {
    var totalStmts = allStmts.length;
    var attemptedUnique = 0;
    var currentlyCorrectUnique = 0;
    var openErrors = 0;
    var totalAttempts = 0;
    var totalCorrectAttempts = 0;

    var fieldStats = {};
    catalog.fields.forEach(function (f) {
      fieldStats[f.id] = {
        field: f,
        total: 0,
        attempted: 0,
        currentlyCorrect: 0,
        openErrors: 0,
        attempts: 0,
        correctAttempts: 0,
        wrongAttempts: 0
      };
    });

    var kachelStats = {};
    catalog.kacheln.forEach(function (k) {
      kachelStats[k.id] = {
        kachel: k,
        total: 0,
        attempted: 0,
        currentlyCorrect: 0,
        openErrors: 0,
        attempts: 0,
        correctAttempts: 0,
        wrongAttempts: 0
      };
    });

    allStmts.forEach(function (st) {
      var fs = fieldStats[st.fieldId];
      if (!fs) return;
      var ks = kachelStats[fs.field.kachelId];
      fs.total += 1;
      if (ks) ks.total += 1;

      var entry = prog.byStmt[st.id];
      if (entry && entry.attempts > 0) {
        attemptedUnique += 1;
        fs.attempted += 1;
        if (ks) ks.attempted += 1;

        totalAttempts += entry.attempts;
        totalCorrectAttempts += entry.correct || 0;

        fs.attempts += entry.attempts;
        fs.correctAttempts += entry.correct || 0;
        fs.wrongAttempts += entry.wrong || 0;

        if (ks) {
          ks.attempts += entry.attempts;
          ks.correctAttempts += entry.correct || 0;
          ks.wrongAttempts += entry.wrong || 0;
        }

        if (entry.lastCorrect) {
          currentlyCorrectUnique += 1;
          fs.currentlyCorrect += 1;
          if (ks) ks.currentlyCorrect += 1;
        } else {
          openErrors += 1;
          fs.openErrors += 1;
          if (ks) ks.openErrors += 1;
        }
      }
    });

    var overallAcc = totalAttempts > 0 ? Math.round((totalCorrectAttempts / totalAttempts) * 100) : null;

    // Schwierigste Kachel ermitteln (tiefste Trefferquote bei mind. 1 Versuch; Gleichstand: mehr Fehler)
    var hardestKachel = null;
    catalog.kacheln.forEach(function (k) {
      var ks = kachelStats[k.id];
      if (ks.attempts === 0) return;
      var acc = ks.correctAttempts / ks.attempts;
      if (
        !hardestKachel ||
        acc < hardestKachel.acc ||
        (acc === hardestKachel.acc && ks.wrongAttempts > hardestKachel.stats.wrongAttempts)
      ) {
        hardestKachel = { kachel: k, stats: ks, acc: acc, pct: Math.round(acc * 100) };
      }
    });

    // Schwierigstes Einzelfeld ermitteln
    var hardestField = null;
    catalog.fields.forEach(function (f) {
      var fs = fieldStats[f.id];
      if (fs.attempts === 0) return;
      var acc = fs.correctAttempts / fs.attempts;
      if (
        !hardestField ||
        acc < hardestField.acc ||
        (acc === hardestField.acc && fs.wrongAttempts > hardestField.stats.wrongAttempts)
      ) {
        hardestField = { field: f, stats: fs, acc: acc, pct: Math.round(acc * 100) };
      }
    });

    // Top Verwechslungen
    var confList = [];
    Object.keys(prog.confusions || {}).forEach(function (key) {
      var cnt = prog.confusions[key];
      if (!cnt || cnt <= 0) return;
      var parts = key.split("::");
      if (parts.length !== 2) return;
      var correctField = catalog.fieldMap[parts[0]];
      var chosenField = catalog.fieldMap[parts[1]];
      if (!correctField || !chosenField) return;
      confList.push({
        correct: correctField,
        chosen: chosenField,
        count: cnt
      });
    });
    confList.sort(function (a, b) {
      return b.count - a.count;
    });

    // Schwächste Einzelfelder (mind. 1 Versuch, nach tiefster Quote sortiert)
    var weakestFields = [];
    catalog.fields.forEach(function (f) {
      var fs = fieldStats[f.id];
      if (!fs || fs.attempts === 0) return;
      var acc = fs.correctAttempts / fs.attempts;
      weakestFields.push({
        field: f,
        kachel: catalog.kachelMap[f.kachelId],
        stats: fs,
        acc: acc,
        pct: Math.round(acc * 100)
      });
    });
    weakestFields.sort(function (a, b) {
      if (a.acc !== b.acc) return a.acc - b.acc;
      if (b.stats.openErrors !== a.stats.openErrors) return b.stats.openErrors - a.stats.openErrors;
      if (b.stats.wrongAttempts !== a.stats.wrongAttempts) return b.stats.wrongAttempts - a.stats.wrongAttempts;
      return a.kachel.num - b.kachel.num;
    });

    // Kacheln nach Schwäche sortiert (geübte zuerst: tiefste Quote / meiste Fehler; ungeübte am Schluss)
    var kachelnByWeakness = catalog.kacheln.slice().sort(function (a, b) {
      var ka = kachelStats[a.id];
      var kb = kachelStats[b.id];
      var aHas = ka.attempts > 0;
      var bHas = kb.attempts > 0;
      if (aHas && !bHas) return -1;
      if (!aHas && bHas) return 1;
      if (!aHas && !bHas) return a.num - b.num;
      var aAcc = ka.correctAttempts / ka.attempts;
      var bAcc = kb.correctAttempts / kb.attempts;
      if (aAcc !== bAcc) return aAcc - bAcc;
      if (kb.openErrors !== ka.openErrors) return kb.openErrors - ka.openErrors;
      return a.num - b.num;
    });

    return {
      totalStmts: totalStmts,
      attemptedUnique: attemptedUnique,
      currentlyCorrectUnique: currentlyCorrectUnique,
      openErrors: openErrors,
      totalAttempts: totalAttempts,
      totalCorrectAttempts: totalCorrectAttempts,
      overallAcc: overallAcc,
      fieldStats: fieldStats,
      kachelStats: kachelStats,
      hardestKachel: hardestKachel,
      hardestField: hardestField,
      weakestFields: weakestFields.slice(0, 5),
      kachelnByWeakness: kachelnByWeakness,
      topConfusions: confList.slice(0, 5)
    };
  }

  function startNewFullPass() {
    if (state.subview === "overview" && window.zhawScrollMemory) {
      window.zhawScrollMemory.save("ps14-lz-ov");
    }
    var prog = loadProgress();
    var allStmts = getAllStatements();
    var allIds = allStmts.map(function (st) { return st.id; });
    var shuffled = shuffle(allIds);
    var firstId = shuffled.length > 0 ? shuffled.shift() : null;
    prog.deck = {
      order: shuffled,
      skipped: [],
      doneIds: [],
      currentId: firstId,
      currentFromSkipped: false
    };
    saveProgress(prog);

    state.mode = "random";
    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
    state.showHint = false;
    if (!state.keepAllOpen) {
      state.openKacheln = {};
    }
    state.sessionRight = 0;
    state.sessionWrong = 0;
    state.subview = "train";
    state.confirmReset = false;
    render();
  }

  function startTraining(mode) {
    if (state.subview === "overview" && window.zhawScrollMemory) {
      window.zhawScrollMemory.save("ps14-lz-ov");
    }
    var prog = loadProgress();
    var allStmts = getAllStatements();

    if (mode === "errors") {
      var errIds = getOpenErrorIds(prog, allStmts);
      state.errorQueue = shuffle(errIds);
      state.errorIndex = 0;
      state.errorSkippedCount = 0;
      state.mode = "errors";
      state.selectedFieldId = null;
      state.checked = false;
      state.lastResult = null;
      state.showHint = false;
      if (!state.keepAllOpen) {
        state.openKacheln = {};
      }
      state.sessionRight = 0;
      state.sessionWrong = 0;
      state.subview = "train";
      state.confirmReset = false;
      render();
      return;
    }

    // Random-Modus: immer exakt beim fixierten Stand im Gesamtdurchlauf weitermachen
    var deck = ensureDeck(prog, allStmts);
    var stayingOnSame =
      state.mode === "random" &&
      deck.currentId &&
      state.lastResult &&
      state.checked;

    state.mode = "random";
    if (!stayingOnSame) {
      state.selectedFieldId = null;
      state.checked = false;
      state.lastResult = null;
      state.showHint = false;
      if (!state.keepAllOpen) {
        state.openKacheln = {};
      }
    }
    state.subview = "train";
    state.confirmReset = false;
    render();
  }

  function getCurrentStmt(progOpt, allStmtsOpt) {
    var map = getStmtMap();
    if (state.mode === "errors") {
      if (state.errorIndex < 0 || state.errorIndex >= state.errorQueue.length) return null;
      return map[state.errorQueue[state.errorIndex]] || null;
    }
    var prog = progOpt || loadProgress();
    var allStmts = allStmtsOpt || getAllStatements();
    var deck = ensureDeck(prog, allStmts);
    return deck.currentId ? (map[deck.currentId] || null) : null;
  }

  function canSkipCurrent(progOpt, allStmtsOpt) {
    if (state.checked) return false;
    if (state.mode === "errors") {
      return state.errorQueue.length - state.errorIndex > 1;
    }
    var prog = progOpt || loadProgress();
    var allStmts = allStmtsOpt || getAllStatements();
    var deck = ensureDeck(prog, allStmts);
    if (!deck.currentId) return false;
    return deck.order.length > 0 || deck.skipped.length > 0;
  }

  function selectField(fieldId) {
    if (state.checked) return;
    state.selectedFieldId = fieldId;
    render();
  }

  function submitChoice() {
    if (state.checked || !state.selectedFieldId) return;
    var stmt = getCurrentStmt();
    var catalog = getCatalog();
    if (!stmt || !catalog) return;

    var prog = loadProgress();
    var chosenId = state.selectedFieldId;
    var correctId = stmt.fieldId;
    var isCorrect = chosenId === correctId;
    var ranking = typeof catalog.buildFitRanking === "function"
      ? catalog.buildFitRanking(stmt, chosenId)
      : [];
    var chosenEntry = null;
    for (var i = 0; i < ranking.length; i++) {
      if (ranking[i].fieldId === chosenId) {
        chosenEntry = ranking[i];
        break;
      }
    }
    var chosenPct = chosenEntry ? chosenEntry.pct : (isCorrect ? 100 : 0);
    var isPartial = !isCorrect && chosenPct >= 45;

    var entry = prog.byStmt[stmt.id] || {
      attempts: 0,
      correct: 0,
      wrong: 0,
      lastCorrect: false,
      lastChosen: null,
      xpClaimed: false,
      updatedAt: 0
    };

    entry.attempts += 1;
    if (isCorrect) {
      entry.correct += 1;
      state.sessionRight += 1;
    } else {
      entry.wrong += 1;
      state.sessionWrong += 1;
      var confKey = correctId + "::" + chosenId;
      prog.confusions[confKey] = (prog.confusions[confKey] || 0) + 1;
    }
    // Strenge 100%-Regel: Nur der 100%-Fit zählt als vollständig gelöst; Teil-Fits bleiben trainierbar
    entry.lastCorrect = isCorrect;
    entry.lastChosen = chosenId;
    entry.updatedAt = Date.now();

    var xpAwarded = false;
    if (isCorrect && !entry.xpClaimed) {
      entry.xpClaimed = true;
      xpAwarded = true;
      if (typeof window.psychdleAwardXp === "function") {
        window.psychdleAwardXp(10, "KVT Fall-Zuordnung", { correctDelta: 1 });
      }
    }

    prog.byStmt[stmt.id] = entry;
    saveProgress(prog);

    state.checked = true;
    state.lastResult = {
      isCorrect: isCorrect,
      isPartial: isPartial,
      chosenPct: chosenPct,
      chosenId: chosenId,
      correctId: correctId,
      xpAwarded: xpAwarded,
      ranking: ranking
    };
    // Kachel des 100%-Fits (und der eigenen Wahl) automatisch aufklappen, damit die Markierung sichtbar ist
    var correctFieldObj = catalog.fieldMap[correctId];
    var chosenFieldObj = catalog.fieldMap[chosenId];
    if (correctFieldObj) state.openKacheln[correctFieldObj.kachelId] = true;
    if (chosenFieldObj) state.openKacheln[chosenFieldObj.kachelId] = true;
    render();

    // Auf kleinen Bildschirmen sanft zum Feedback (inkl. Weiter-Button) scrollen
    if (window.innerWidth <= 1020 && state.rootEl) {
      var fbEl = state.rootEl.querySelector(".ps14-fb") || state.rootEl.querySelector(".ps14-stmt-panel");
      if (fbEl && typeof fbEl.scrollIntoView === "function") {
        fbEl.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function nextStatement() {
    if (!state.checked) return;
    if (state.mode === "errors") {
      state.errorIndex += 1;
    } else {
      var prog = loadProgress();
      var allStmts = getAllStatements();
      var deck = ensureDeck(prog, allStmts);
      if (deck.currentId) {
        if (deck.doneIds.indexOf(deck.currentId) === -1) {
          deck.doneIds.push(deck.currentId);
        }
        if (deck.order.length > 0) {
          deck.currentId = deck.order.shift();
          deck.currentFromSkipped = false;
        } else if (deck.skipped.length > 0) {
          deck.currentId = deck.skipped.shift();
          deck.currentFromSkipped = true;
        } else {
          deck.currentId = null;
          deck.currentFromSkipped = false;
        }
        prog.deck = deck;
        saveProgress(prog);
      }
    }

    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
    state.showHint = false;
    if (!state.keepAllOpen) {
      state.openKacheln = {};
    }
    render();

    if (window.innerWidth <= 1020 && state.rootEl) {
      var toolbar = state.rootEl.querySelector(".ps14-train-toolbar");
      if (toolbar && typeof toolbar.scrollIntoView === "function") {
        toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function skipStatement() {
    if (state.checked) return;
    if (state.mode === "errors") {
      if (state.errorQueue.length - state.errorIndex <= 1) return;
      var skippedErr = state.errorQueue.splice(state.errorIndex, 1)[0];
      state.errorQueue.push(skippedErr);
      state.errorSkippedCount += 1;
    } else {
      var prog = loadProgress();
      var allStmts = getAllStatements();
      var deck = ensureDeck(prog, allStmts);
      if (!deck.currentId) return;
      if (deck.order.length === 0 && deck.skipped.length === 0) return;

      // Aktuelle Aussage ans Ende der Übersprungen-Liste legen (kommt nach allen anderen dran)
      deck.skipped.push(deck.currentId);
      if (deck.order.length > 0) {
        deck.currentId = deck.order.shift();
        deck.currentFromSkipped = false;
      } else {
        deck.currentId = deck.skipped.shift();
        deck.currentFromSkipped = true;
      }
      prog.deck = deck;
      saveProgress(prog);
    }

    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
    state.showHint = false;
    if (!state.keepAllOpen) {
      state.openKacheln = {};
    }
    render();
  }

  function toggleLeitfrage(kachelId) {
    state.openLeitfragen[kachelId] = !state.openLeitfragen[kachelId];
    render();
  }

  function toggleKachel(kachelId) {
    if (state.openKacheln[kachelId]) {
      delete state.openKacheln[kachelId];
      state.keepAllOpen = false;
    } else {
      state.openKacheln[kachelId] = true;
    }
    render();
  }

  function expandAllKacheln() {
    var catalog = getCatalog();
    if (!catalog) return;
    catalog.kacheln.forEach(function (k) {
      state.openKacheln[k.id] = true;
    });
    state.keepAllOpen = true;
    render();
  }

  function collapseAllKacheln() {
    state.openKacheln = {};
    state.keepAllOpen = false;
    render();
  }

  function toggleOverviewKachel(kachelId) {
    if (state.openOverviewKacheln[kachelId]) {
      delete state.openOverviewKacheln[kachelId];
    } else {
      state.openOverviewKacheln[kachelId] = true;
    }
    render();
  }

  function expandAllOverviewKacheln() {
    var catalog = getCatalog();
    if (!catalog) return;
    catalog.kacheln.forEach(function (k) {
      state.openOverviewKacheln[k.id] = true;
    });
    render();
  }

  function collapseAllOverviewKacheln() {
    state.openOverviewKacheln = {};
    render();
  }

  function isViewVisible() {
    if (!state.rootEl) return false;
    if (state.rootEl.classList.contains("hidden")) return false;
    return state.rootEl.offsetParent !== null;
  }

  function handleAdvanceKey() {
    if (!isViewVisible()) return;
    if (state.subview !== "train") return;
    if (!getCurrentStmt()) return;
    if (!state.checked) {
      if (state.selectedFieldId) {
        submitChoice();
      }
    } else {
      nextStatement();
    }
  }

  function bindGlobalListenersOnce() {
    if (state.listenersBound) return;
    state.listenersBound = true;

    window.addEventListener("keydown", function (e) {
      if (e.key !== "Enter") return;
      if (!isViewVisible() || state.subview !== "train") return;
      var tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : "";
      if (tag === "textarea" || tag === "input") return;
      if (state.checked || state.selectedFieldId) {
        e.preventDefault();
        handleAdvanceKey();
      }
    });

    window.addEventListener("message", function (e) {
      if (e && e.data && e.data.type === "PSYCHDLE_TRIGGER_NEXT_ON_ENTER") {
        handleAdvanceKey();
      }
    });
  }

  function getAccClass(pct) {
    if (pct == null) return "is-muted";
    if (pct >= 80) return "is-ok";
    if (pct >= 60) return "is-warn";
    return "is-bad";
  }

  function getFitTierClass(pct, isPrimary) {
    if (isPrimary || pct >= 100) return "is-ok";
    if (pct >= 45) return "is-partial";
    return "is-bad";
  }

  function renderSubnav(openErrorsCount, deck, totalStmts) {
    var isOv = state.subview === "overview";
    var doneCnt = deck ? deck.doneIds.length : 0;
    var trainLabel = doneCnt > 0
      ? "Zuordnungs-Training (" + doneCnt + "/" + totalStmts + ")"
      : "Zuordnungs-Training";

    var rightHtml = "";
    if (!isOv && openErrorsCount > 0 && state.mode !== "errors") {
      rightHtml =
        '<div class="ps14-lz-quick-actions">' +
          '<button type="button" class="ps14-btn ps14-btn-warn ps14-btn-sm" data-act="start-errors">' +
            'Fehler wiederholen (' + openErrorsCount + ')' +
          '</button>' +
        '</div>';
    }

    return (
      '<div class="ps14-lz-subnav">' +
        '<div class="ps14-lz-subtabs" role="tablist">' +
          '<button type="button" role="tab" aria-selected="' + (isOv ? "true" : "false") + '" class="ps14-lz-tab ' + (isOv ? "is-active" : "") + '" data-act="go-overview">Übersicht &amp; Schwächenanalyse</button>' +
          '<button type="button" role="tab" aria-selected="' + (!isOv ? "true" : "false") + '" class="ps14-lz-tab ' + (!isOv ? "is-active" : "") + '" data-act="go-train">' + esc(trainLabel) + '</button>' +
        '</div>' +
        rightHtml +
      '</div>'
    );
  }

  function renderOverviewKachelRow(k, analytics) {
    var ks = analytics.kachelStats[k.id];
    var accPct = ks.attempts > 0 ? Math.round((ks.correctAttempts / ks.attempts) * 100) : null;
    var accCls = getAccClass(accPct);
    var coverPct = ks.total > 0 ? Math.round((ks.attempted / ks.total) * 100) : 0;
    var isOvOpen = !!state.openOverviewKacheln[k.id];
    var fieldCount = k.fields.length;

    var accText = accPct != null ? (accPct + "%") : "Offen";
    var errText = ks.openErrors > 0 ? (ks.openErrors + " offen") : "";

    var html =
      '<div class="ps14-acc-item' + (isOvOpen ? " is-open" : "") + '">' +
        '<button type="button" class="ps14-acc-row" data-act="toggle-ov-kachel" data-kachel="' + esc(k.id) + '" aria-expanded="' + (isOvOpen ? "true" : "false") + '">' +
          '<div class="ps14-acc-main">' +
            '<span class="ps14-acc-code blk-' + esc(k.block) + '">K' + k.num + '</span>' +
            '<div class="ps14-acc-titles">' +
              '<span class="ps14-acc-title">' + esc(k.title) + '</span>' +
              '<span class="ps14-acc-sub">' + fieldCount + (fieldCount === 1 ? " Feld" : " Felder") +
                (ks.attempts > 0 ? " · " + ks.attempts + (ks.attempts === 1 ? " Versuch" : " Versuche") : "") +
              '</span>' +
            '</div>' +
          '</div>' +
          '<div class="ps14-acc-prog">' +
            '<span class="ps14-acc-frac">' + ks.attempted + '/' + ks.total + '</span>' +
            '<span class="ps14-acc-bar"><span class="ps14-bar-fill ' + (accPct != null ? accCls : "is-pri") + '" style="width:' + coverPct + '%"></span></span>' +
          '</div>' +
          '<div class="ps14-acc-metrics">' +
            '<span class="ps14-acc-pct ' + accCls + '">' + esc(accText) + '</span>' +
            (errText ? '<span class="ps14-acc-err">' + esc(errText) + '</span>' : '') +
          '</div>' +
          '<span class="ps14-acc-chev" aria-hidden="true">▸</span>' +
        '</button>';

    if (isOvOpen) {
      html += '<div class="ps14-acc-body">';
      k.fields.forEach(function (f) {
        var fs = analytics.fieldStats[f.id];
        var fPct = fs.attempts > 0 ? Math.round((fs.correctAttempts / fs.attempts) * 100) : null;
        var fCls = getAccClass(fPct);
        var fStatus = "";
        if (fs.openErrors > 0) {
          fStatus = '<span class="ps14-field-row-err">' + fs.openErrors + ' offen</span>';
        } else if (fPct != null) {
          fStatus = '<span class="ps14-field-row-ok">✓</span>';
        } else {
          fStatus = '<span class="ps14-field-row-muted">—</span>';
        }
        html +=
          '<div class="ps14-acc-field">' +
            '<span class="ps14-acc-field-name">' + esc(f.shortLabel) + '</span>' +
            '<span class="ps14-acc-field-frac">' + fs.attempted + '/' + fs.total + '</span>' +
            '<span class="ps14-acc-field-pct ' + fCls + '">' + (fPct != null ? fPct + "%" : "—") + '</span>' +
            '<span class="ps14-acc-field-st">' + fStatus + '</span>' +
          '</div>';
      });
      html += '</div>';
    }

    html += '</div>';
    return html;
  }

  function renderOverview(analytics, catalog, deck) {
    var fieldCount = catalog.fields.length;
    var doneCnt = deck ? deck.doneIds.length : 0;
    var skippedCnt = deck ? deck.skipped.length : 0;
    var hasActive = deck && !!deck.currentId;
    var deckPct = analytics.totalStmts > 0 ? Math.round((doneCnt / analytics.totalStmts) * 100) : 0;

    var heroCtaLabel = hasActive
      ? (doneCnt > 0
          ? "Training fortsetzen · Aussage " + Math.min(doneCnt + 1, analytics.totalStmts) + " / " + analytics.totalStmts
          : "Training starten")
      : "Neuen Durchlauf starten";
    var heroCtaAct = hasActive ? "start-random" : "new-full-pass";

    var hardestVal = "—";
    var hardestSub = "Nach dem ersten Versuch sichtbar";
    if (analytics.hardestKachel) {
      hardestVal = "K" + analytics.hardestKachel.kachel.num + " · " + analytics.hardestKachel.pct + "%";
      hardestSub = analytics.hardestKachel.kachel.shortTitle;
    }

    var html =
      '<div class="ps14-ov">' +
        // 1. Kompakter Kopfbereich mit klarem Hauptfokus
        '<div class="ps14-ov-head">' +
          '<div class="ps14-ov-title-wrap">' +
            '<h2>Übersicht &amp; Schwächenanalyse</h2>' +
            '<p class="ps14-ov-sub">' +
              analytics.totalStmts + ' Aussagen · 10 Kacheln · ' + fieldCount + ' Felder · Fortschritt bleibt automatisch gespeichert' +
            '</p>' +
          '</div>' +
          '<div class="ps14-ov-actions">' +
            '<button type="button" class="ps14-btn ps14-btn-primary" data-act="' + heroCtaAct + '">' + esc(heroCtaLabel) + '</button>' +
            '<button type="button" class="ps14-btn ' + (analytics.openErrors > 0 ? "ps14-btn-warn" : "ps14-btn-ghost") + '" data-act="start-errors" ' + (analytics.openErrors === 0 ? "disabled" : "") + '>' +
              'Fehler wiederholen (' + analytics.openErrors + ')' +
            '</button>' +
          '</div>' +
        '</div>' +

        // 2. Einheitliche 4-Kennzahlen-Leiste (1 flache Fläche mit feinen Trennlinien)
        '<div class="ps14-kpi-strip">' +
          '<div class="ps14-kpi-cell">' +
            '<div class="ps14-kpi-label">Gesamtfortschritt</div>' +
            '<div class="ps14-kpi-val">' + doneCnt + ' <span class="ps14-kpi-denom">/ ' + analytics.totalStmts + '</span></div>' +
            '<div class="ps14-bar-track"><div class="ps14-bar-fill is-pri" style="width:' + deckPct + '%"></div></div>' +
            '<div class="ps14-kpi-sub">' + deckPct + '% erledigt' + (skippedCnt > 0 ? ' · ' + skippedCnt + ' übersprungen' : '') + '</div>' +
          '</div>' +
          '<div class="ps14-kpi-cell">' +
            '<div class="ps14-kpi-label">100%-Fit-Quote</div>' +
            '<div class="ps14-kpi-val ' + getAccClass(analytics.overallAcc) + '">' + (analytics.overallAcc != null ? analytics.overallAcc + "%" : "—") + '</div>' +
            '<div class="ps14-kpi-sub">' + (analytics.totalAttempts > 0 ? analytics.totalCorrectAttempts + ' von ' + analytics.totalAttempts + ' Zuordnungen' : 'Noch keine Zuordnungen') + '</div>' +
          '</div>' +
          '<div class="ps14-kpi-cell">' +
            '<div class="ps14-kpi-label">Offene Fehler</div>' +
            '<div class="ps14-kpi-val' + (analytics.openErrors > 0 ? ' is-bad' : '') + '">' + analytics.openErrors + '</div>' +
            '<div class="ps14-kpi-sub">' + (analytics.openErrors > 0 ? 'Gemeinsam wiederholbar' : 'Aktuell keine offenen Fehler') + '</div>' +
          '</div>' +
          '<div class="ps14-kpi-cell">' +
            '<div class="ps14-kpi-label">Grösster Fokus</div>' +
            '<div class="ps14-kpi-val">' + esc(hardestVal) + '</div>' +
            '<div class="ps14-kpi-sub">' + esc(hardestSub) + '</div>' +
          '</div>' +
        '</div>';

    // 3. Schwächenanalyse (2-spaltig, nur sobald Daten vorhanden sind)
    if (analytics.totalAttempts > 0) {
      var weakRowsHtml = "";
      var realWeak = analytics.weakestFields.filter(function (w) {
        return w.pct < 100 || w.stats.openErrors > 0;
      });
      if (realWeak.length > 0) {
        realWeak.forEach(function (w) {
          var cls = getAccClass(w.pct);
          weakRowsHtml +=
            '<div class="ps14-weak-row">' +
              '<span class="ps14-weak-code blk-' + esc(w.kachel.block) + '">K' + w.kachel.num + '</span>' +
              '<span class="ps14-weak-name">' + esc(w.field.shortLabel) + '</span>' +
              '<span class="ps14-weak-nums">' +
                '<span class="ps14-acc-pct ' + cls + '">' + w.pct + '%</span>' +
                (w.stats.openErrors > 0 ? '<span class="ps14-acc-err">' + w.stats.openErrors + ' offen</span>' : '') +
              '</span>' +
            '</div>';
        });
      } else {
        weakRowsHtml = '<div class="ps14-weak-empty">Alle bisher geprüften Felder sitzen bei 100%.</div>';
      }

      var confRowsHtml = "";
      if (analytics.topConfusions.length > 0) {
        analytics.topConfusions.forEach(function (c) {
          confRowsHtml +=
            '<div class="ps14-weak-row">' +
              '<span class="ps14-conf-pair">' +
                '<strong>' + esc(c.correct.shortLabel) + '</strong>' +
                '<span class="ps14-conf-arrow" aria-hidden="true">→</span>' +
                '<span>' + esc(c.chosen.shortLabel) + '</span>' +
              '</span>' +
              '<span class="ps14-conf-count">' + c.count + '×</span>' +
            '</div>';
        });
      } else {
        confRowsHtml = '<div class="ps14-weak-empty">Noch keine Verwechslungsmuster erfasst.</div>';
      }

      html +=
        '<div class="ps14-weak-grid">' +
          '<div class="ps14-panel">' +
            '<div class="ps14-panel-head">' +
              '<h3>Schwierigste Felder</h3>' +
              '<span class="ps14-panel-note">Tiefste Trefferquote</span>' +
            '</div>' +
            '<div class="ps14-weak-list">' + weakRowsHtml + '</div>' +
          '</div>' +
          '<div class="ps14-panel">' +
            '<div class="ps14-panel-head">' +
              '<h3>Häufigste Verwechslungen</h3>' +
              '<span class="ps14-panel-note">100%-Fit → gewählt</span>' +
            '</div>' +
            '<div class="ps14-weak-list">' + confRowsHtml + '</div>' +
          '</div>' +
        '</div>';
    }

    // 4. Fortschritt nach Kachel (saubere tabellarische Akkordeon-Zeilen)
    var ovOpenCount = catalog.kacheln.filter(function (k) {
      return !!state.openOverviewKacheln[k.id];
    }).length;
    var isWeakSort = state.ovSort === "weakest";

    html +=
      '<div class="ps14-list-head">' +
        '<h3>Fortschritt nach Kachel</h3>' +
        '<div class="ps14-list-controls">' +
          '<div class="ps14-seg" role="group" aria-label="Sortierung">' +
            '<button type="button" class="ps14-seg-btn' + (!isWeakSort ? " is-active" : "") + '" data-act="ov-sort" data-sort="schema">Nach Schema</button>' +
            '<button type="button" class="ps14-seg-btn' + (isWeakSort ? " is-active" : "") + '" data-act="ov-sort" data-sort="weakest">Schwächste zuerst</button>' +
          '</div>' +
          '<div class="ps14-fold-links">' +
            '<button type="button" class="ps14-link-btn" data-act="expand-all-ov-kacheln" ' + (ovOpenCount === catalog.kacheln.length ? "disabled" : "") + '>Alle ausklappen</button>' +
            '<span class="ps14-link-sep" aria-hidden="true">·</span>' +
            '<button type="button" class="ps14-link-btn" data-act="collapse-all-ov-kacheln" ' + (ovOpenCount === 0 ? "disabled" : "") + '>Alle einklappen</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (isWeakSort) {
      html += '<div class="ps14-acc-group">';
      analytics.kachelnByWeakness.forEach(function (k) {
        html += renderOverviewKachelRow(k, analytics);
      });
      html += '</div>';
    } else {
      catalog.blocks.forEach(function (blk) {
        html +=
          '<div class="ps14-block-section">' +
            '<div class="ps14-block-label blk-' + esc(blk.id) + '">' +
              '<span>' + esc(blk.code + " · " + blk.title) + '</span>' +
            '</div>' +
            '<div class="ps14-acc-group">';
        blk.kachelIds.forEach(function (kId) {
          var k = catalog.kachelMap[kId];
          if (k) html += renderOverviewKachelRow(k, analytics);
        });
        html += '</div></div>';
      });
    }

    // 5. Ruhige Fusszeile für Reset
    var resetHtml = state.confirmReset
      ? '<span class="ps14-reset-confirm">' +
          '<span class="ps14-reset-warn">Gesamten Lernstand löschen?</span>' +
          '<button type="button" class="ps14-btn ps14-btn-warn ps14-btn-sm" data-act="confirm-reset">Wirklich zurücksetzen</button>' +
          '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="cancel-reset">Abbrechen</button>' +
        '</span>'
      : '<button type="button" class="ps14-link-btn" data-act="ask-reset" ' + (analytics.totalAttempts === 0 && doneCnt === 0 ? "disabled" : "") + '>Fortschritt zurücksetzen</button>';

    html +=
      '<div class="ps14-ov-footer">' +
        '<span class="ps14-ov-footer-note">Klicke eine Kachel an, um die einzelnen Felder anzuzeigen.</span>' +
        resetHtml +
      '</div>';

    html += '</div>';
    return html;
  }

  function renderTrainFinished(openErrorsCount, totalStmts) {
    var totalDone = state.sessionRight + state.sessionWrong;
    var acc = totalDone > 0 ? Math.round((state.sessionRight / totalDone) * 100) : 0;
    var isErrMode = state.mode === "errors";
    var title = isErrMode
      ? (openErrorsCount === 0 ? "Alle offenen Fehler gemeistert!" : "Fehler-Wiederholung abgeschlossen")
      : "Alle " + totalStmts + " Aussagen durchgearbeitet!";
    var desc = isErrMode
      ? (totalDone === 0
          ? "Aktuell liegen keine offenen fehlerhaften Aussagen vor. Du kannst im Gesamtdurchlauf weitertrainieren."
          : "Du hast in dieser Fehler-Runde " + state.sessionRight + " von " + totalDone + " Aussagen direkt mit 100% Fit zugeordnet (" + acc + "%). " +
            (openErrorsCount > 0
              ? "Aktuell stehen noch " + openErrorsCount + " offene Aussagen bereit."
              : "Stark! Du hast aktuell null offene Fehler in der Übersicht."))
      : "Du hast alle " + totalStmts + " Aussagen inklusive übersprungener Aufgaben im Gesamtdurchlauf bearbeitet. " +
        (openErrorsCount > 0
          ? "Aktuell stehen noch " + openErrorsCount + " Aussagen (inkl. Teil-Fits) für die gesammelte Fehler-Wiederholung bereit."
          : "Stark! Du hast aktuell null offene Fehler in der Übersicht.");

    var primaryBtn = isErrMode
      ? '<button type="button" class="ps14-btn ps14-btn-primary" data-act="start-random">🎯 Zurück zum Gesamtdurchlauf</button>'
      : '<button type="button" class="ps14-btn ps14-btn-primary" data-act="new-full-pass">🔄 Neuen Gesamtdurchlauf starten (' + totalStmts + ' Aussagen)</button>';

    return (
      '<div class="ps14-empty-card">' +
        '<h3>' + esc(title) + '</h3>' +
        '<p>' + esc(desc) + '</p>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">' +
          primaryBtn +
          (openErrorsCount > 0
            ? '<button type="button" class="ps14-btn ps14-btn-warn" data-act="start-errors">🔁 Offene Fehler wiederholen (' + openErrorsCount + ')</button>'
            : '') +
          '<button type="button" class="ps14-btn ps14-btn-ghost" data-act="go-overview">📊 Zur Übersicht</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderFitRanking(ranking, catalog) {
    if (!ranking || !ranking.length) return "";
    var html =
      '<div class="ps14-ranking-wrap">' +
        '<div class="ps14-ranking-head">' +
          '<span class="ps14-ranking-title">Passungs-Rangliste · Prüfungs-Einordnung</span>' +
          '<span class="ps14-ranking-legend">100% = beste Hauptzuordnung</span>' +
        '</div>' +
        '<div class="ps14-ranking-list">';

    ranking.forEach(function (item, idx) {
      var field = catalog.fieldMap[item.fieldId];
      if (!field) return;
      var kachel = catalog.kachelMap[field.kachelId];
      var tierCls = getFitTierClass(item.pct, item.isPrimary);
      var itemCls = "ps14-rank-item " + tierCls + (item.isChosen ? " is-chosen" : "");
      var rankNum = idx + 1;

      html +=
        '<div class="' + itemCls + '">' +
          '<div class="ps14-rank-top">' +
            '<div class="ps14-rank-label-wrap">' +
              '<span class="ps14-rank-num">#' + rankNum + '</span>' +
              '<span class="ps14-rank-field">K' + kachel.num + ' · ' + esc(field.label) + '</span>' +
              (item.isChosen ? '<span class="ps14-rank-chosen-mark">· Deine Wahl</span>' : '') +
            '</div>' +
            '<span class="ps14-rank-pct ' + tierCls + '">' + item.pct + '%</span>' +
          '</div>' +
          '<div class="ps14-rank-bar-track">' +
            '<div class="ps14-rank-bar-fill ' + tierCls + '" style="width:' + item.pct + '%"></div>' +
          '</div>' +
          '<div class="ps14-rank-reasons">';

      if (item.isPrimary) {
        html +=
          '<div class="ps14-rank-line">' +
            '<span class="ps14-rank-key is-ok">Entscheidend:</span> ' +
            '<span>' + esc(item.pro) + '</span>' +
          '</div>';
      } else {
        if (item.pro) {
          html +=
            '<div class="ps14-rank-line">' +
              '<span class="ps14-rank-key is-pro">Dafür:</span> ' +
              '<span>' + esc(item.pro) + '</span>' +
            '</div>';
        }
        if (item.con) {
          html +=
            '<div class="ps14-rank-line">' +
              '<span class="ps14-rank-key is-con">Dagegen:</span> ' +
              '<span>' + esc(item.con) + '</span>' +
            '</div>';
        }
      }

      html += '</div></div>';
    });

    html += '</div></div>';
    return html;
  }

  function renderTrainer(prog, catalog, openErrorsCount, allStmts, deck) {
    var totalStmts = allStmts.length;
    var stmt = getCurrentStmt(prog, allStmts);
    if (!stmt) {
      return renderTrainFinished(openErrorsCount, totalStmts);
    }

    var isErrMode = state.mode === "errors";
    var curPos = isErrMode ? (state.errorIndex + 1) : Math.min(deck.doneIds.length + 1, totalStmts);
    var curTotal = isErrMode ? state.errorQueue.length : totalStmts;
    var isLast = isErrMode
      ? (state.errorIndex >= state.errorQueue.length - 1)
      : (deck.order.length === 0 && deck.skipped.length === 0);
    var skippedWaiting = isErrMode ? 0 : deck.skipped.length;
    var isFromSkipped = !isErrMode && !!deck.currentFromSkipped;
    var allowSkip = canSkipCurrent(prog, allStmts);
    var overallDoneForBar = isErrMode ? state.errorIndex : deck.doneIds.length;
    var overallPct = curTotal > 0 ? Math.round((overallDoneForBar / curTotal) * 100) : 0;

    var prevEntry = prog.byStmt[stmt.id];
    var prevTag = "";
    if (prevEntry && prevEntry.attempts > 0) {
      prevTag = prevEntry.lastCorrect
        ? '<span class="ps14-prev-note is-ok">✓ Bereits 100% gelöst</span>'
        : '<span class="ps14-prev-note is-bad">↺ Noch im Fehler-Training</span>';
    }

    var modeTag = isErrMode
      ? '<span class="ps14-mode-tag is-errors">🔁 Fehler-Wiederholung</span>'
      : '<span class="ps14-mode-tag">🎯 Gesamtdurchlauf · Alle 10 Kacheln</span>';
    var skippedTag = isFromSkipped
      ? '<span class="ps14-mode-tag is-skipped">⏭ Übersprungene Aussage</span>'
      : '';

    var topActionBtn = state.checked && state.lastResult
      ? '<button type="button" class="ps14-btn ' + (state.lastResult.isCorrect ? "ps14-btn-ok" : "ps14-btn-primary") + ' ps14-btn-sm" data-act="next">' +
          (isLast ? "Durchlauf abschliessen →" : "Nächste Aussage →") +
        '</button>'
      : '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="skip" ' + (!allowSkip ? "disabled" : "") + ' title="Ans Ende des Durchlaufs schieben">⏭ Überspringen</button>';

    var html =
      '<div class="ps14-train-toolbar">' +
        '<div class="ps14-train-toolbar-top">' +
          '<div class="ps14-train-toolbar-left">' +
            modeTag +
            skippedTag +
            '<span class="ps14-counter">Aussage ' + curPos + ' / ' + curTotal + '</span>' +
            '<span class="ps14-counter">· ' + overallDoneForBar + ' erledigt (' + overallPct + '%)</span>' +
            (skippedWaiting > 0 ? '<span class="ps14-counter ps14-counter-skip">· ' + skippedWaiting + ' übersprungen</span>' : '') +
          '</div>' +
          '<div class="ps14-train-toolbar-right">' +
            topActionBtn +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="go-overview">📊 Übersicht</button>' +
          '</div>' +
        '</div>' +
        '<div class="ps14-train-progress-track"><div class="ps14-train-progress-fill" style="width:' + overallPct + '%"></div></div>' +
      '</div>';

    // Linke Seite: Fallkontext + Aussage + Hint + Auswahl/Feedback mit Passungs-Rangliste
    var selectedField = state.selectedFieldId ? catalog.fieldMap[state.selectedFieldId] : null;
    var selectedKachel = selectedField ? catalog.kachelMap[selectedField.kachelId] : null;

    var leftHtml =
      '<div class="ps14-stmt-panel">' +
        '<div class="ps14-stmt-meta-row">' +
          '<span class="ps14-stmt-kicker">Fallkontext</span>' +
          prevTag +
        '</div>' +
        '<div class="ps14-context-box">' + esc(stmt.context) + '</div>' +
        '<div class="ps14-stmt-kicker">Aussage zum Zuordnen</div>' +
        '<div class="ps14-stmt-quote">«' + esc(stmt.statement) + '»</div>' +
        '<p class="ps14-stmt-prompt">Wähle rechts in den 10 Kacheln das Feld mit der besten Passung (100%-Fit) für diese Aussage.</p>';

    if (stmt.hint && !state.checked) {
      leftHtml +=
        '<div>' +
          '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="toggle-hint">' +
            (state.showHint ? '💡 Denkimpuls ausblenden' : '💡 Denkimpuls anzeigen') +
          '</button>' +
        '</div>';
      if (state.showHint) {
        leftHtml += '<div class="ps14-hint-box"><strong>Denkimpuls:</strong> ' + esc(stmt.hint) + '</div>';
      }
    }

    if (!state.checked) {
      leftHtml +=
        '<div class="ps14-pick-bar">' +
          '<div class="ps14-pick-summary">' +
            (selectedField && selectedKachel
              ? 'Gewählt: <strong>K' + selectedKachel.num + ' · ' + esc(selectedField.label) + '</strong>'
              : 'Noch kein Feld ausgewählt – tippe rechts auf das passende Kachel-Feld.') +
          '</div>' +
          '<div class="ps14-pick-actions">' +
            '<button type="button" class="ps14-btn ps14-btn-primary" data-act="submit" ' + (!selectedField ? "disabled" : "") + '>Zuordnung prüfen ↵</button>' +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="skip" ' + (!allowSkip ? "disabled" : "") + '>⏭ Überspringen</button>' +
          '</div>' +
        '</div>';
    } else {
      var res = state.lastResult;
      var fbStateCls = res.isCorrect ? "is-ok" : (res.isPartial ? "is-partial" : "is-bad");
      var fbHeadline = res.isCorrect
        ? "✓ 100% Fit · Beste Zuordnung" + (res.xpAwarded ? " (+10 XP)" : "")
        : res.isPartial
          ? "◐ " + res.chosenPct + "% Fit · Argumentierbar, aber nicht der beste Fit"
          : "✕ " + res.chosenPct + "% Fit · Nicht passend";
      var diffText = stmt.difficulty === "ableiten" ? "Klinische Ableitung" : "Direkte Angabe";

      var nextBtnLabel = isLast ? "Durchlauf abschliessen →" : "Nächste Aussage →";
      var nextBtnCls = res.isCorrect ? "ps14-btn-ok" : "ps14-btn-primary";

      leftHtml += '<div class="ps14-fb ' + fbStateCls + '">';
      leftHtml +=
        '<div class="ps14-fb-head">' +
          '<div class="ps14-fb-head-text">' +
            '<span>' + esc(fbHeadline) + '</span>' +
            '<span class="ps14-fb-diff">' + esc(diffText) + '</span>' +
          '</div>' +
          '<button type="button" class="ps14-btn ' + nextBtnCls + ' ps14-btn-sm ps14-fb-next-top" data-act="next">' +
            nextBtnLabel +
          '</button>' +
        '</div>';

      if (res.isPartial) {
        leftHtml +=
          '<div class="ps14-fb-subnote">' +
            'An der Prüfung liesse sich dieser Aspekt teilweise mitargumentieren – die treffsicherste Hauptzuordnung ist jedoch der 100%-Fit. ' +
            'Die Aussage bleibt für dein Präzisionstraining in der Fehler-Wiederholung.' +
          '</div>';
      }

      leftHtml += renderFitRanking(res.ranking, catalog);

      leftHtml +=
        '<div style="display:flex;justify-content:flex-end;">' +
          '<button type="button" class="ps14-btn ' + nextBtnCls + '" data-act="next">' +
            nextBtnLabel +
          '</button>' +
        '</div>';
      leftHtml += '</div>';
    }

    leftHtml += '</div>';

    // Lookup für Runner-ups nach Prüfung
    var rankById = {};
    if (state.checked && state.lastResult && Array.isArray(state.lastResult.ranking)) {
      state.lastResult.ranking.forEach(function (r) {
        rankById[r.fieldId] = r;
      });
    }

    // Rechte Seite: Alle 10 Nachweis-Kacheln in den 3 Blöcken (einzeln & gesammelt ein-/ausklappbar)
    var openBoardCount = catalog.kacheln.filter(function (k) {
      return !!state.openKacheln[k.id];
    }).length;
    var rightHtml =
      '<div class="ps14-board-panel">' +
        '<div class="ps14-fold-bar">' +
          '<span class="ps14-fold-title">10 Nachweis-Kacheln (' + openBoardCount + '/' + catalog.kacheln.length + ' aufgeklappt)</span>' +
          '<div class="ps14-fold-actions">' +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="expand-all-kacheln" ' + (openBoardCount === catalog.kacheln.length ? "disabled" : "") + '>Alles ausklappen</button>' +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="collapse-all-kacheln" ' + (openBoardCount === 0 ? "disabled" : "") + '>Alles einklappen</button>' +
          '</div>' +
        '</div>';

    catalog.blocks.forEach(function (blk) {
      rightHtml +=
        '<div class="ps14-board-block">' +
          '<div class="ps14-block-banner" style="color:' + esc(blk.accent) + '">' +
            '<span class="ps14-block-dot" style="background:' + esc(blk.accent) + '"></span>' +
            '<span>' + esc(blk.code + " · " + blk.title) + '</span>' +
          '</div>' +
          '<div class="ps14-board-kacheln">';

      blk.kachelIds.forEach(function (kId) {
        var k = catalog.kachelMap[kId];
        var isWide = k.isMatrix || k.fields.length === 3 || k.fields.length >= 5 || k.id === "k10";
        var isOpen = !!state.openKacheln[k.id];
        var hintOpen = !!state.openLeitfragen[k.id];
        var wrapCls = "ps14-fields-wrap";
        if (k.isMatrix) wrapCls += " is-matrix";
        else if (k.fields.length === 1) wrapCls += " is-single";
        else if (k.fields.length === 3 || k.fields.length === 6) wrapCls += " is-three";

        // Status-Hinweis im Kachel-Header (besonders hilfreich im eingeklappten Zustand)
        var statusChip = "";
        var hasSelected = !state.checked && selectedField && selectedField.kachelId === k.id;
        if (hasSelected) {
          statusChip = '<span class="ps14-kachel-chip is-sel">✓ Gewählt</span>';
        } else if (state.checked && state.lastResult) {
          var kHasCorrect = k.fields.some(function (f) { return f.id === state.lastResult.correctId; });
          var kHasChosenWrong = !state.lastResult.isCorrect && k.fields.some(function (f) { return f.id === state.lastResult.chosenId; });
          var bestAltPct = 0;
          k.fields.forEach(function (f) {
            var r = rankById[f.id];
            if (r && !r.isPrimary && r.pct >= 45 && r.pct > bestAltPct) bestAltPct = r.pct;
          });
          if (kHasCorrect) {
            statusChip = '<span class="ps14-kachel-chip is-ok">✓ 100%</span>';
          } else if (kHasChosenWrong) {
            statusChip = '<span class="ps14-kachel-chip ' + (state.lastResult.isPartial ? "is-partial" : "is-bad") + '">' +
              (state.lastResult.isPartial ? "◐ " : "✕ ") + state.lastResult.chosenPct + '%</span>';
          } else if (bestAltPct >= 45) {
            statusChip = '<span class="ps14-kachel-chip is-partial">' + bestAltPct + '%</span>';
          }
        }

        rightHtml +=
          '<div class="ps14-kachel blk-' + esc(k.block) + (isWide ? " is-wide" : "") + (isOpen ? " is-open" : " is-collapsed") + (hasSelected ? " has-selected" : "") + '">' +
            '<div class="ps14-kachel-head">' +
              '<button type="button" class="ps14-kachel-toggle" data-act="toggle-kachel" data-kachel="' + esc(k.id) + '" aria-expanded="' + (isOpen ? "true" : "false") + '">' +
                '<div class="ps14-kachel-title-wrap">' +
                  '<div class="ps14-kachel-title">K' + k.num + ' · ' + esc(k.title) + '</div>' +
                  (k.nachweisNote ? '<div class="ps14-kachel-submeta">' + esc(k.nachweisNote) + '</div>' : '') +
                '</div>' +
                '<span class="ps14-kachel-toggle-meta">' +
                  statusChip +
                  '<span class="ps14-chevron" aria-hidden="true">' + (isOpen ? "▲" : "▼") + '</span>' +
                '</span>' +
              '</button>' +
              '<button type="button" class="ps14-bulb ' + (hintOpen ? "is-open" : "") + '" title="Leitfrage anzeigen" aria-label="Leitfrage ein- oder ausblenden" aria-expanded="' + (hintOpen ? "true" : "false") + '" data-act="toggle-kachel-hint" data-kachel="' + esc(k.id) + '">💡</button>' +
            '</div>';

        if (hintOpen) {
          rightHtml += '<div class="ps14-kachel-hint">' + esc(k.hint) + '</div>';
        }

        if (isOpen) {
          rightHtml += '<div class="' + wrapCls + '">';
          k.fields.forEach(function (f) {
            var btnCls = "ps14-field-btn";
            var pctSuffix = "";
            if (!state.checked && state.selectedFieldId === f.id) {
              btnCls += " is-selected";
            } else if (state.checked && state.lastResult) {
              var rEntry = rankById[f.id];
              if (f.id === state.lastResult.correctId) {
                btnCls += " is-correct";
                pctSuffix = ' <span class="ps14-field-pct">100%</span>';
              } else if (f.id === state.lastResult.chosenId && !state.lastResult.isCorrect) {
                btnCls += state.lastResult.isPartial ? " is-partial" : " is-wrong";
                pctSuffix = ' <span class="ps14-field-pct">' + state.lastResult.chosenPct + '%</span>';
              } else if (rEntry && rEntry.pct >= 45) {
                btnCls += " is-alt";
                pctSuffix = ' <span class="ps14-field-pct">' + rEntry.pct + '%</span>';
              }
            }
            rightHtml +=
              '<button type="button" class="' + btnCls + '" data-act="pick-field" data-field="' + esc(f.id) + '" ' + (state.checked ? "disabled" : "") + '>' +
                esc(f.shortLabel) + pctSuffix +
              '</button>';
          });
          rightHtml += '</div>';
        }

        rightHtml += '</div>';
      });

      rightHtml += '</div></div>';
    });
    rightHtml += '</div>';

    // Mobile Sticky CTA unten
    var mobileBar = "";
    if (!state.checked) {
      mobileBar =
        '<div class="ps14-mobile-sticky-cta">' +
          '<div class="ps14-pick-summary" style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' +
            (selectedField && selectedKachel
              ? '<strong>K' + selectedKachel.num + ' · ' + esc(selectedField.shortLabel) + '</strong>'
              : 'Feld in Kachel wählen') +
          '</div>' +
          '<div style="display:flex;gap:6px;flex-shrink:0;">' +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="skip" ' + (!allowSkip ? "disabled" : "") + '>⏭</button>' +
            '<button type="button" class="ps14-btn ps14-btn-primary ps14-btn-sm" data-act="submit" ' + (!selectedField ? "disabled" : "") + '>Prüfen ↵</button>' +
          '</div>' +
        '</div>';
    } else {
      var mobColor = state.lastResult.isCorrect
        ? "#047857"
        : state.lastResult.isPartial
          ? "#b45309"
          : "#be123c";
      var mobText = state.lastResult.isCorrect
        ? "✓ 100% Fit · Beste Zuordnung"
        : state.lastResult.isPartial
          ? "◐ " + state.lastResult.chosenPct + "% Fit · Siehe Rangliste"
          : "✕ " + state.lastResult.chosenPct + "% Fit · Siehe Rangliste";
      mobileBar =
        '<div class="ps14-mobile-sticky-cta">' +
          '<div class="ps14-pick-summary" style="font-weight:700;color:' + mobColor + '">' +
            esc(mobText) +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="scroll-stmt">↑ Rangliste</button>' +
            '<button type="button" class="ps14-btn ps14-btn-primary ps14-btn-sm" data-act="next">' + (isLast ? "Fertig →" : "Weiter →") + '</button>' +
          '</div>' +
        '</div>';
    }

    html += '<div class="ps14-train-grid">' + leftHtml + rightHtml + '</div>' + mobileBar;
    return html;
  }

  function render() {
    if (!state.rootEl) return;
    var catalog = getCatalog();
    var allStmts = getAllStatements();
    if (!catalog || !allStmts.length) {
      state.rootEl.innerHTML = '<div class="ps14-empty-card"><h3>Daten werden geladen…</h3></div>';
      return;
    }

    var prog = loadProgress();
    var deck = ensureDeck(prog, allStmts);
    var analytics = computeAnalytics(prog, allStmts, catalog);

    var rootCls = "ps14-lz-root" + (state.subview === "train" ? " is-train" : "");
    var html = '<div class="' + rootCls + '">';
    html += renderSubnav(analytics.openErrors, deck, allStmts.length);
    if (state.subview === "overview") {
      html += renderOverview(analytics, catalog, deck);
    } else {
      html += renderTrainer(prog, catalog, analytics.openErrors, allStmts, deck);
    }
    html += '</div>';

    state.rootEl.innerHTML = html;
  }

  function handleClick(e) {
    var btn = e.target.closest("[data-act]");
    if (!btn || btn.disabled) return;
    var act = btn.getAttribute("data-act");

    if (act === "go-overview") {
      var wasTrain = state.subview !== "overview";
      state.subview = "overview";
      state.confirmReset = false;
      render();
      if (wasTrain && window.zhawScrollMemory) {
        window.zhawScrollMemory.restore("ps14-lz-ov");
      }
    } else if (act === "go-train") {
      if (state.mode === "errors" && state.errorIndex < state.errorQueue.length) {
        if (state.subview === "overview" && window.zhawScrollMemory) {
          window.zhawScrollMemory.save("ps14-lz-ov");
        }
        state.subview = "train";
        render();
      } else {
        startTraining("random");
      }
    } else if (act === "start-random") {
      startTraining("random");
    } else if (act === "new-full-pass") {
      startNewFullPass();
    } else if (act === "start-errors") {
      startTraining("errors");
    } else if (act === "skip") {
      skipStatement();
    } else if (act === "pick-field") {
      selectField(btn.getAttribute("data-field"));
    } else if (act === "submit") {
      submitChoice();
    } else if (act === "next") {
      nextStatement();
    } else if (act === "toggle-hint") {
      state.showHint = !state.showHint;
      render();
    } else if (act === "toggle-kachel") {
      toggleKachel(btn.getAttribute("data-kachel"));
    } else if (act === "expand-all-kacheln") {
      expandAllKacheln();
    } else if (act === "collapse-all-kacheln") {
      collapseAllKacheln();
    } else if (act === "toggle-ov-kachel") {
      toggleOverviewKachel(btn.getAttribute("data-kachel"));
    } else if (act === "ov-sort") {
      var sortVal = btn.getAttribute("data-sort");
      if (sortVal === "schema" || sortVal === "weakest") {
        state.ovSort = sortVal;
        render();
      }
    } else if (act === "expand-all-ov-kacheln") {
      expandAllOverviewKacheln();
    } else if (act === "collapse-all-ov-kacheln") {
      collapseAllOverviewKacheln();
    } else if (act === "toggle-kachel-hint") {
      toggleLeitfrage(btn.getAttribute("data-kachel"));
    } else if (act === "ask-reset") {
      state.confirmReset = true;
      render();
    } else if (act === "cancel-reset") {
      state.confirmReset = false;
      render();
    } else if (act === "confirm-reset") {
      resetProgress();
    } else if (act === "scroll-stmt") {
      var panel = state.rootEl && state.rootEl.querySelector(".ps14-stmt-panel");
      if (panel && typeof panel.scrollIntoView === "function") {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  window.renderPs14Lernziele = function (rootEl) {
    if (!rootEl) return;
    if (state.rootEl !== rootEl) {
      if (state.rootEl) {
        state.rootEl.removeEventListener("click", handleClick);
      }
      state.rootEl = rootEl;
      state.rootEl.addEventListener("click", handleClick);
    }
    bindGlobalListenersOnce();
    render();
  };
})();
