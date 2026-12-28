/**
 * PS1-4 KVTdle Lernziele – Interaktive Zuordnungs-Engine & Schwächenanalyse
 * Rendert in #view-lernziele über window.renderPs14Lernziele(rootEl)
 * Schweizer Hochdeutsch (konsequent «ss», kein «ß»).
 */
(function () {
  "use strict";

  var STORAGE_KEY = "kvtdle_lernziele_v1";
  var BATCH_SIZE = 20;

  var state = {
    rootEl: null,
    subview: "overview", // "overview" | "train"
    mode: "random", // "random" | "errors"
    queue: [],
    index: 0,
    selectedFieldId: null,
    checked: false,
    lastResult: null, // { isCorrect, chosenId, correctId, xpAwarded }
    showHint: false,
    openLeitfragen: {}, // { kachelId: true }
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

  function loadProgress() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          return {
            byStmt: parsed.byStmt && typeof parsed.byStmt === "object" ? parsed.byStmt : {},
            confusions: parsed.confusions && typeof parsed.confusions === "object" ? parsed.confusions : {}
          };
        }
      }
    } catch (e) {
      // fallback to clean state
    }
    return { byStmt: {}, confusions: {} };
  }

  function saveProgress(prog) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prog));
    } catch (e) {
      // ignore quota errors
    }
  }

  function resetProgress() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (e) {
      // ignore
    }
    state.confirmReset = false;
    state.queue = [];
    state.index = 0;
    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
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
      topConfusions: confList.slice(0, 6)
    };
  }

  function startTraining(mode) {
    var prog = loadProgress();
    var allStmts = getAllStatements();
    var queue = [];

    if (mode === "errors") {
      var errIds = getOpenErrorIds(prog, allStmts);
      queue = shuffle(errIds);
      state.mode = "errors";
    } else {
      // Zufälliger Mix über alle 10 Kacheln: Ungelöste priorisieren, dann Rest auffüllen
      var unseen = [];
      var seen = [];
      allStmts.forEach(function (st) {
        var entry = prog.byStmt[st.id];
        if (!entry || entry.attempts === 0) {
          unseen.push(st.id);
        } else {
          seen.push(st.id);
        }
      });
      var pool = shuffle(unseen).concat(shuffle(seen));
      queue = pool.slice(0, Math.min(BATCH_SIZE, pool.length));
      state.mode = "random";
    }

    state.queue = queue;
    state.index = 0;
    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
    state.showHint = false;
    state.sessionRight = 0;
    state.sessionWrong = 0;
    state.subview = "train";
    state.confirmReset = false;
    render();
  }

  function getCurrentStmt() {
    if (state.index < 0 || state.index >= state.queue.length) return null;
    var map = getStmtMap();
    return map[state.queue[state.index]] || null;
  }

  function selectField(fieldId) {
    if (state.checked) return;
    state.selectedFieldId = fieldId;
    render();
  }

  function submitChoice() {
    if (state.checked || !state.selectedFieldId) return;
    var stmt = getCurrentStmt();
    if (!stmt) return;

    var prog = loadProgress();
    var chosenId = state.selectedFieldId;
    var correctId = stmt.fieldId;
    var isCorrect = chosenId === correctId;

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
      chosenId: chosenId,
      correctId: correctId,
      xpAwarded: xpAwarded
    };
    render();

    // Auf kleinen Bildschirmen sanft zur Aussage/Feedback zurückscrollen
    if (window.innerWidth <= 1020 && state.rootEl) {
      var panel = state.rootEl.querySelector(".ps14-stmt-panel");
      if (panel && typeof panel.scrollIntoView === "function") {
        panel.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function nextStatement() {
    if (!state.checked) return;
    state.index += 1;
    state.selectedFieldId = null;
    state.checked = false;
    state.lastResult = null;
    state.showHint = false;
    render();

    if (window.innerWidth <= 1020 && state.rootEl) {
      var toolbar = state.rootEl.querySelector(".ps14-train-toolbar");
      if (toolbar && typeof toolbar.scrollIntoView === "function") {
        toolbar.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  }

  function toggleLeitfrage(kachelId) {
    state.openLeitfragen[kachelId] = !state.openLeitfragen[kachelId];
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
    if (state.index >= state.queue.length) return;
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

  function renderSubnav(openErrorsCount) {
    var isOv = state.subview === "overview";
    return (
      '<div class="ps14-lz-subnav">' +
        '<div class="ps14-lz-subtabs">' +
          '<button type="button" class="ps14-lz-tab ' + (isOv ? "is-active" : "") + '" data-act="go-overview">📊 Übersicht &amp; Schwächenanalyse</button>' +
          '<button type="button" class="ps14-lz-tab ' + (!isOv ? "is-active" : "") + '" data-act="go-train">🎯 Zuordnungs-Training</button>' +
        '</div>' +
        '<div class="ps14-lz-quick-actions">' +
          '<button type="button" class="ps14-btn ps14-btn-primary ps14-btn-sm" data-act="start-random">🎯 Zufällig trainieren</button>' +
          '<button type="button" class="ps14-btn ps14-btn-warn ps14-btn-sm" data-act="start-errors" ' + (openErrorsCount === 0 ? "disabled" : "") + '>' +
            '🔁 Falsche wiederholen (' + openErrorsCount + ')' +
          '</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderOverview(analytics, catalog) {
    var solvedPct = analytics.totalStmts > 0
      ? Math.round((analytics.attemptedUnique / analytics.totalStmts) * 100)
      : 0;

    var hardestTitle = "Noch keine Daten";
    var hardestSub = "Starte eine erste Runde, um Schwächen zu erkennen.";
    if (analytics.hardestKachel) {
      hardestTitle = "K" + analytics.hardestKachel.kachel.num + " · " + analytics.hardestKachel.pct + "%";
      hardestSub = analytics.hardestKachel.kachel.shortTitle;
      if (analytics.hardestField) {
        hardestSub += " · Kniffligstes Feld: " + analytics.hardestField.field.label + " (" + analytics.hardestField.pct + "%)";
      }
    }

    var resetHtml = state.confirmReset
      ? '<span style="display:inline-flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
          '<button type="button" class="ps14-btn ps14-btn-warn ps14-btn-sm" data-act="confirm-reset">Wirklich alles zurücksetzen</button>' +
          '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="cancel-reset">Abbrechen</button>' +
        '</span>'
      : '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="ask-reset" ' + (analytics.totalAttempts === 0 ? "disabled" : "") + '>Fortschritt zurücksetzen</button>';

    var html =
      '<div class="ps14-hero">' +
        '<div class="ps14-hero-top">' +
          '<div>' +
            '<div class="ps14-hero-kicker">PS1-4 KVT · ZHAW IAP Fallprüfungs-Schema (10 Kacheln)</div>' +
            '<h2>Fall-Aussagen sicher den 10 Nachweis-Kacheln zuordnen</h2>' +
            '<p class="ps14-hero-desc">' +
              'Du erhältst jeweils eine zufällige klinische Aussage aus eigenständigen Fallvignetten (ohne Überschneidung mit dem Fall-Nachweis-Labor) und wählst das exakte Feld in den 10 Kacheln. ' +
              'Einzelne Kacheln lassen sich bewusst nicht isoliert trainieren – alle falsch zugeordneten Aussagen kannst du jedoch gesammelt wiederholen.' +
            '</p>' +
          '</div>' +
        '</div>' +
        '<div class="ps14-cta-row">' +
          '<button type="button" class="ps14-btn ps14-btn-primary" data-act="start-random">🎯 Zufälliges Training starten (' + BATCH_SIZE + ' Aussagen)</button>' +
          '<button type="button" class="ps14-btn ps14-btn-warn" data-act="start-errors" ' + (analytics.openErrors === 0 ? "disabled" : "") + '>' +
            '🔁 Alle falschen Aussagen wiederholen (' + analytics.openErrors + ')' +
          '</button>' +
          resetHtml +
        '</div>' +
      '</div>';

    // KPI Grid
    html +=
      '<div class="ps14-kpi-grid">' +
        '<div class="ps14-kpi">' +
          '<div class="ps14-kpi-label">Bearbeitete Aussagen</div>' +
          '<div class="ps14-kpi-val">' + analytics.attemptedUnique + ' / ' + analytics.totalStmts + '</div>' +
          '<div class="ps14-bar-track"><div class="ps14-bar-fill is-pri" style="width:' + solvedPct + '%"></div></div>' +
          '<div class="ps14-kpi-sub">' + solvedPct + '% des gesamten Pools geübt</div>' +
        '</div>' +
        '<div class="ps14-kpi">' +
          '<div class="ps14-kpi-label">Trefferquote gesamt</div>' +
          '<div class="ps14-kpi-val">' + (analytics.overallAcc != null ? analytics.overallAcc + "%" : "—") + '</div>' +
          '<div class="ps14-bar-track"><div class="ps14-bar-fill ' + getAccClass(analytics.overallAcc) + '" style="width:' + (analytics.overallAcc || 0) + '%"></div></div>' +
          '<div class="ps14-kpi-sub">' + analytics.totalCorrectAttempts + ' von ' + analytics.totalAttempts + ' Zuordnungen richtig</div>' +
        '</div>' +
        '<div class="ps14-kpi">' +
          '<div class="ps14-kpi-label">Offene Fehler</div>' +
          '<div class="ps14-kpi-val">' + analytics.openErrors + '</div>' +
          '<div class="ps14-kpi-sub">' + (analytics.openErrors > 0 ? "Bereit zur gemeinsamen Fehler-Wiederholung" : "Aktuell keine offenen Fehler") + '</div>' +
        '</div>' +
        '<div class="ps14-kpi">' +
          '<div class="ps14-kpi-label">Schwierigste Kachel</div>' +
          '<div class="ps14-kpi-val">' + esc(hardestTitle) + '</div>' +
          '<div class="ps14-kpi-sub">' + esc(hardestSub) + '</div>' +
        '</div>' +
      '</div>';

    // Top Verwechslungen
    if (analytics.topConfusions.length > 0) {
      html +=
        '<div class="ps14-confusions">' +
          '<div class="ps14-sec-head">' +
            '<h3>Häufigste Verwechslungen (Soll → fälschlich gewählt)</h3>' +
            '<span class="ps14-badge is-bad">Typische Prüfungsfallen</span>' +
          '</div>' +
          '<div class="ps14-conf-list">';
      analytics.topConfusions.forEach(function (c) {
        html +=
          '<div class="ps14-conf-item">' +
            '<span><strong>' + esc(c.correct.label) + '</strong> → verwechselt mit <strong>' + esc(c.chosen.label) + '</strong></span>' +
            '<span class="ps14-conf-cnt">' + c.count + '×</span>' +
          '</div>';
      });
      html += '</div></div>';
    }

    // 10-Kachel Statistik-Grid nach den 3 Blöcken
    catalog.blocks.forEach(function (blk) {
      html +=
        '<div class="ps14-block-group">' +
          '<div class="ps14-block-banner" style="color:' + esc(blk.accent) + '">' +
            '<span class="ps14-block-dot" style="background:' + esc(blk.accent) + '"></span>' +
            '<span>' + esc(blk.code + " · " + blk.title) + '</span>' +
          '</div>' +
          '<div class="ps14-stat-grid">';

      blk.kachelIds.forEach(function (kId) {
        var ks = analytics.kachelStats[kId];
        var k = ks.kachel;
        var accPct = ks.attempts > 0 ? Math.round((ks.correctAttempts / ks.attempts) * 100) : null;
        var badgeCls = getAccClass(accPct);
        var badgeText = accPct != null ? accPct + "% sicher" : "Noch offen";
        var coverPct = ks.total > 0 ? Math.round((ks.attempted / ks.total) * 100) : 0;

        html +=
          '<div class="ps14-stat-card blk-' + esc(k.block) + '">' +
            '<div class="ps14-stat-top">' +
              '<div>' +
                '<div class="ps14-stat-title">K' + k.num + ' · ' + esc(k.title) + '</div>' +
                '<div class="ps14-stat-meta">' + ks.attempted + ' / ' + ks.total + ' Aussagen geübt · ' + ks.attempts + ' Versuche' +
                  (ks.openErrors > 0 ? ' · <strong style="color:#be123c">' + ks.openErrors + ' offen falsch</strong>' : '') +
                '</div>' +
              '</div>' +
              '<span class="ps14-badge ' + badgeCls + '">' + esc(badgeText) + '</span>' +
            '</div>' +
            '<div class="ps14-bar-track"><div class="ps14-bar-fill ' + (accPct != null ? badgeCls : "is-pri") + '" style="width:' + coverPct + '%"></div></div>' +
            '<div class="ps14-field-rows">';

        k.fields.forEach(function (f) {
          var fs = analytics.fieldStats[f.id];
          var fPct = fs.attempts > 0 ? Math.round((fs.correctAttempts / fs.attempts) * 100) : null;
          var statusPart = "";
          if (fs.openErrors > 0) {
            statusPart = '<span class="ps14-field-row-err">' + fs.openErrors + ' falsch</span>';
          } else if (fPct != null) {
            statusPart = '<span class="ps14-field-row-ok">' + fPct + '%</span>';
          } else {
            statusPart = '<span>—</span>';
          }
          html +=
            '<div class="ps14-field-row">' +
              '<span class="ps14-field-row-name">' + esc(f.shortLabel) + '</span>' +
              '<span class="ps14-field-row-nums">' +
                '<span>' + fs.attempted + '/' + fs.total + '</span>' +
                statusPart +
              '</span>' +
            '</div>';
        });

        html += '</div></div>';
      });

      html += '</div></div>';
    });

    return html;
  }

  function renderTrainFinished(openErrorsCount) {
    var totalDone = state.sessionRight + state.sessionWrong;
    var acc = totalDone > 0 ? Math.round((state.sessionRight / totalDone) * 100) : 0;
    var title = state.mode === "errors"
      ? (openErrorsCount === 0 ? "Alle offenen Fehler gemeistert!" : "Fehler-Wiederholung abgeschlossen")
      : "Trainingsrunde abgeschlossen!";
    var desc = totalDone === 0
      ? "Aktuell liegen keine offenen fehlerhaften Aussagen vor. Starte einfach eine neue zufällige Runde über alle 10 Kacheln."
      : "Du hast " + state.sessionRight + " von " + totalDone + " Aussagen direkt richtig zugeordnet (" + acc + "%). " +
        (openErrorsCount > 0
          ? "Aktuell stehen noch " + openErrorsCount + " falsche Aussagen für die gesammelte Wiederholung bereit."
          : "Stark! Du hast aktuell null offene Fehler in der Übersicht.");

    return (
      '<div class="ps14-empty-card">' +
        '<h3>' + esc(title) + '</h3>' +
        '<p>' + esc(desc) + '</p>' +
        '<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:8px;">' +
          '<button type="button" class="ps14-btn ps14-btn-primary" data-act="start-random">🎯 Neue Zufallsrunde starten</button>' +
          (openErrorsCount > 0
            ? '<button type="button" class="ps14-btn ps14-btn-warn" data-act="start-errors">🔁 Offene Fehler wiederholen (' + openErrorsCount + ')</button>'
            : '') +
          '<button type="button" class="ps14-btn ps14-btn-ghost" data-act="go-overview">📊 Zur Übersicht</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderTrainer(prog, catalog, openErrorsCount) {
    if (!state.queue.length || state.index >= state.queue.length) {
      return renderTrainFinished(openErrorsCount);
    }

    var stmt = getCurrentStmt();
    if (!stmt) return renderTrainFinished(openErrorsCount);

    var prevEntry = prog.byStmt[stmt.id];
    var prevTag = "";
    if (prevEntry && prevEntry.attempts > 0) {
      prevTag = prevEntry.lastCorrect
        ? '<span class="ps14-badge is-ok">Bereits gelöst</span>'
        : '<span class="ps14-badge is-bad">Zuvor falsch</span>';
    }

    var modeTag = state.mode === "errors"
      ? '<span class="ps14-mode-tag is-errors">🔁 Fehler-Wiederholung</span>'
      : '<span class="ps14-mode-tag">🎯 Zufallsmix · Alle 10 Kacheln</span>';

    var html =
      '<div class="ps14-train-toolbar">' +
        '<div class="ps14-train-toolbar-left">' +
          modeTag +
          '<span class="ps14-counter">Aussage ' + (state.index + 1) + ' / ' + state.queue.length + '</span>' +
          '<span class="ps14-counter">· ' + state.sessionRight + ' ✓ / ' + state.sessionWrong + ' ✕</span>' +
        '</div>' +
        '<div class="ps14-train-toolbar-right">' +
          '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="reshuffle">🔀 Neu mischen</button>' +
          '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="go-overview">📊 Übersicht</button>' +
        '</div>' +
      '</div>';

    // Linke Seite: Aussage + Hint + Auswahl/Feedback
    var selectedField = state.selectedFieldId ? catalog.fieldMap[state.selectedFieldId] : null;
    var selectedKachel = selectedField ? catalog.kachelMap[selectedField.kachelId] : null;

    var leftHtml =
      '<div class="ps14-stmt-panel">' +
        '<div class="ps14-stmt-context">' +
          '<span>Fallvignette · ' + esc(stmt.context) + '</span>' +
          prevTag +
        '</div>' +
        '<div class="ps14-stmt-quote">«' + esc(stmt.statement) + '»</div>' +
        '<p class="ps14-stmt-prompt">Wähle rechts in den 10 Kacheln das genaue Feld aus, in das diese Aussage gehört.</p>';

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
          '</div>' +
        '</div>';
    } else {
      var res = state.lastResult;
      var corrField = catalog.fieldMap[res.correctId];
      var corrKachel = catalog.kachelMap[corrField.kachelId];
      var chField = catalog.fieldMap[res.chosenId];
      var chKachel = catalog.kachelMap[chField.kachelId];
      var diffBadge = stmt.difficulty === "ableiten"
        ? '<span class="ps14-badge is-warn">Klinische Ableitung</span>'
        : '<span class="ps14-badge is-muted">Direkte Angabe</span>';

      leftHtml += '<div class="ps14-fb ' + (res.isCorrect ? "is-ok" : "is-bad") + '">';
      leftHtml +=
        '<div class="ps14-fb-head">' +
          '<span>' + (res.isCorrect ? "✓ Richtig zugeordnet!" + (res.xpAwarded ? " (+10 XP)" : "") : "✕ Nicht ganz richtig") + '</span>' +
          diffBadge +
        '</div>';

      if (!res.isCorrect) {
        var wrongExplain = (stmt.traps && stmt.traps[res.chosenId])
          ? stmt.traps[res.chosenId]
          : catalog.explainWrongField(res.chosenId, res.correctId);

        leftHtml +=
          '<div class="ps14-fb-section">' +
            '<div class="ps14-fb-section-title is-bad">Warum «K' + chKachel.num + ' · ' + esc(chField.label) + '» hier nicht passt</div>' +
            '<div>' + esc(wrongExplain) + '</div>' +
          '</div>';
      }

      leftHtml +=
        '<div class="ps14-fb-section">' +
          '<div class="ps14-fb-section-title is-ok">' +
            (res.isCorrect ? "Begründung · " : "Warum «") +
            'K' + corrKachel.num + ' · ' + esc(corrField.label) +
            (res.isCorrect ? "" : "» richtig ist") +
          '</div>' +
          '<div>' + esc(stmt.whyRight) + '</div>' +
        '</div>';

      var isLast = state.index >= state.queue.length - 1;
      leftHtml +=
        '<div style="display:flex;justify-content:flex-end;">' +
          '<button type="button" class="ps14-btn ' + (res.isCorrect ? "ps14-btn-ok" : "ps14-btn-primary") + '" data-act="next">' +
            (isLast ? "Runde abschliessen →" : "Nächste Aussage →") +
          '</button>' +
        '</div>';
      leftHtml += '</div>';
    }

    leftHtml += '</div>';

    // Rechte Seite: Alle 10 Nachweis-Kacheln in den 3 Blöcken
    var rightHtml = '<div class="ps14-board-panel">';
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
        var hintOpen = !!state.openLeitfragen[k.id];
        var wrapCls = "ps14-fields-wrap";
        if (k.isMatrix) wrapCls += " is-matrix";
        else if (k.fields.length === 1) wrapCls += " is-single";
        else if (k.fields.length === 3 || k.fields.length === 6) wrapCls += " is-three";

        rightHtml +=
          '<div class="ps14-kachel blk-' + esc(k.block) + (isWide ? " is-wide" : "") + '">' +
            '<div class="ps14-kachel-head">' +
              '<div class="ps14-kachel-title">K' + k.num + ' · ' + esc(k.title) + '</div>' +
              '<button type="button" class="ps14-bulb ' + (hintOpen ? "is-open" : "") + '" title="Leitfrage anzeigen" data-act="toggle-kachel-hint" data-kachel="' + esc(k.id) + '">💡</button>' +
            '</div>';

        if (hintOpen) {
          rightHtml += '<div class="ps14-kachel-hint">' + esc(k.hint) + '</div>';
        }

        rightHtml += '<div class="' + wrapCls + '">';
        k.fields.forEach(function (f) {
          var btnCls = "ps14-field-btn";
          if (!state.checked && state.selectedFieldId === f.id) {
            btnCls += " is-selected";
          } else if (state.checked && state.lastResult) {
            if (f.id === state.lastResult.correctId) {
              btnCls += " is-correct";
            } else if (f.id === state.lastResult.chosenId && !state.lastResult.isCorrect) {
              btnCls += " is-wrong";
            }
          }
          rightHtml +=
            '<button type="button" class="' + btnCls + '" data-act="pick-field" data-field="' + esc(f.id) + '" ' + (state.checked ? "disabled" : "") + '>' +
              esc(f.shortLabel) +
            '</button>';
        });
        rightHtml += '</div></div>';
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
          '<button type="button" class="ps14-btn ps14-btn-primary ps14-btn-sm" data-act="submit" ' + (!selectedField ? "disabled" : "") + '>Prüfen ↵</button>' +
        '</div>';
    } else {
      var isLastMob = state.index >= state.queue.length - 1;
      mobileBar =
        '<div class="ps14-mobile-sticky-cta">' +
          '<div class="ps14-pick-summary" style="font-weight:700;color:' + (state.lastResult.isCorrect ? "#047857" : "#be123c") + '">' +
            (state.lastResult.isCorrect ? "✓ Richtig zugeordnet" : "✕ Siehe Begründung oben") +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" class="ps14-btn ps14-btn-ghost ps14-btn-sm" data-act="scroll-stmt">↑ Text</button>' +
            '<button type="button" class="ps14-btn ps14-btn-primary ps14-btn-sm" data-act="next">' + (isLastMob ? "Fertig →" : "Weiter →") + '</button>' +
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
    var analytics = computeAnalytics(prog, allStmts, catalog);

    var html = '<div class="ps14-lz-root">';
    html += renderSubnav(analytics.openErrors);
    if (state.subview === "overview") {
      html += renderOverview(analytics, catalog);
    } else {
      html += renderTrainer(prog, catalog, analytics.openErrors);
    }
    html += '</div>';

    state.rootEl.innerHTML = html;
  }

  function handleClick(e) {
    var btn = e.target.closest("[data-act]");
    if (!btn || btn.disabled) return;
    var act = btn.getAttribute("data-act");

    if (act === "go-overview") {
      state.subview = "overview";
      state.confirmReset = false;
      render();
    } else if (act === "go-train") {
      if (!state.queue.length || state.index >= state.queue.length) {
        startTraining("random");
      } else {
        state.subview = "train";
        render();
      }
    } else if (act === "start-random") {
      startTraining("random");
    } else if (act === "start-errors") {
      startTraining("errors");
    } else if (act === "reshuffle") {
      startTraining(state.mode);
    } else if (act === "pick-field") {
      selectField(btn.getAttribute("data-field"));
    } else if (act === "submit") {
      submitChoice();
    } else if (act === "next") {
      nextStatement();
    } else if (act === "toggle-hint") {
      state.showHint = !state.showHint;
      render();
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
