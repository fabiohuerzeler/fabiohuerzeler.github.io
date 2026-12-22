(function () {
  try {
    var fetchDesc = Object.getOwnPropertyDescriptor(window, 'fetch');
    if (fetchDesc && fetchDesc.get && !fetchDesc.set && fetchDesc.configurable) {
      var _fetch = window.fetch;
      Object.defineProperty(window, 'fetch', {
        get: function () { return _fetch; },
        set: function (val) { _fetch = val; },
        configurable: true,
        enumerable: true
      });
    }
  } catch (e) {}

  var scriptEl = document.currentScript;
  var moduleId = (scriptEl && scriptEl.getAttribute('data-module')) || '';
  if (!moduleId) return;

  var isPreviewMode = false;
  try {
    isPreviewMode = new URLSearchParams(window.location.search).get('preview') === '1';
  } catch (e) {}

  // Synchronous anti-flash boot cloak: keeps body invisible on matching #F8FAFC canvas until
  // zhaw-theme.css, target tab, target sub-tab, and viewport stage sizing have all finished.
  var themeCssLoaded = false;
  var bootRevealed = false;
  try {
    if (document.documentElement) {
      document.documentElement.classList.add('zhaw-booting');
      var bootStyle = document.createElement('style');
      bootStyle.id = 'zhaw-boot-cloak';
      bootStyle.textContent =
        'html.zhaw-booting{background:#F8FAFC!important;}' +
        'html.zhaw-booting body{opacity:0!important;background:#F8FAFC!important;}';
      (document.head || document.documentElement).appendChild(bootStyle);
    }
  } catch (e) {}

  var CANONICAL_KEY = 'psychdle_canonical_state_' + moduleId;

  var KNOWN_KEYS = {
    amdpdle: ['amdpdle_beta_v1_state'],
    icddle: ['icddle_beta_v2_state'],
    kvtdle: ['kvtdle_v1_state'],
    freuddle: ['psydyn_b3_state'],
    humandle: ['humandle_v1_state'],
    systemdle: ['systemdle_v1_state']
  };
  var KEY_PREFIXES = {
    amdpdle: ['amdpdle_'],
    icddle: ['icddle_'],
    kvtdle: ['kvtdle_'],
    freuddle: ['psydyn_', 'freuddle_'],
    humandle: ['humandle_'],
    systemdle: ['systemdle_']
  };

  var DEFAULT_FIRST_TAB = {
    amdpdle: 'mindmap',
    icddle: 'mindmap',
    kvtdle: 'board',
    freuddle: 'tab1',
    humandle: 'tab1',
    systemdle: 'tab1'
  };

  function isModuleStateKey(key) {
    if (!key || typeof key !== 'string') return false;
    if (key === CANONICAL_KEY || key.indexOf('psychdle_hub_') === 0) return false;
    var exactList = KNOWN_KEYS[moduleId] || [];
    if (exactList.indexOf(key) !== -1) return true;
    var prefixes = KEY_PREFIXES[moduleId] || [moduleId + '_'];
    for (var i = 0; i < prefixes.length; i++) {
      if (key.indexOf(prefixes[i]) === 0) return true;
    }
    return false;
  }

  function postToParent(payload) {
    if (!window.parent || window.parent === window) return;
    try {
      window.parent.postMessage(payload, window.location.origin);
    } catch (e) {}
  }

  var navXpSuppressUntil = 0;

  document.addEventListener(
    'click',
    function (event) {
      var target = event.target;
      if (
        target &&
        typeof target.closest === 'function' &&
        (target.closest('.zhaw-nav-btn') || target.closest('.zhaw-mastery-bar'))
      ) {
        navXpSuppressUntil = Date.now() + 800;
      }
    },
    true
  );

  function isNavSuppressed() {
    return Date.now() < navXpSuppressUntil;
  }

  function notifyState(rawJson, storageKey, isInitial) {
    if (isPreviewMode) return;
    postToParent({
      type: 'PSYCHDLE_MODULE_STATE',
      moduleId: moduleId,
      storageKey: storageKey,
      rawJson: rawJson,
      isInitial: !!isInitial,
      isNavigation: isNavSuppressed()
    });
  }

  function notifyActiveTab(tabId) {
    if (isPreviewMode) return;
    if (!tabId || tabId === 'start') return;
    postToParent({
      type: 'PSYCHDLE_ACTIVE_TAB',
      moduleId: moduleId,
      tabId: tabId
    });
  }

  // Direct complexity-weighted XP channel for all module games & exercises
  window.psychdleAwardXp = function (xp, reason, meta) {
    if (isPreviewMode || isNavSuppressed()) return;
    var amount = Math.round(Number(xp) || 0);
    if (amount <= 0) return;
    var opts = meta && typeof meta === 'object' ? meta : {};
    postToParent({
      type: 'PSYCHDLE_AWARD_XP',
      moduleId: moduleId,
      xp: amount,
      reason: String(reason || ''),
      correctDelta: Math.max(0, Math.round(Number(opts.correctDelta) || 0)),
      casesDelta: Math.max(0, Math.round(Number(opts.casesDelta) || 0))
    });
  };

  // Explicitly suppress parent fallback localStorage-diff XP when an answer is corrected/retried for 0 XP
  window.psychdleSuppressFallbackXp = function () {
    if (isPreviewMode) return;
    postToParent({
      type: 'PSYCHDLE_AWARD_XP',
      moduleId: moduleId,
      xp: 0,
      reason: '',
      correctDelta: 0,
      casesDelta: 0
    });
  };

  // Per-round XP attempt guard: blocks XP on immediate retry/correction within the same round,
  // while resetting cleanly on new rounds/resets so returning later after learning awards full XP.
  window.psychdleCreateGuard = function () {
    var map = Object.create(null);
    return {
      claim: function (scope, key) {
        var k = String(scope) + '::' + String(key);
        if (map[k]) return false;
        map[k] = true;
        return true;
      },
      has: function (scope, key) {
        return !!map[String(scope) + '::' + String(key)];
      },
      resetScope: function (scope) {
        var prefix = String(scope) + '::';
        Object.keys(map).forEach(function (k) {
          if (k.indexOf(prefix) === 0) delete map[k];
        });
      },
      resetAll: function () {
        map = Object.create(null);
      }
    };
  };

  // Fisher-Yates in-place shuffle ensuring the first element changes when length > 1
  window.zhawShuffleInPlace = function (arr, avoidFirst) {
    if (!Array.isArray(arr) || arr.length <= 1) return arr;
    var prevFirst = arguments.length >= 2 ? avoidFirst : arr[0];
    for (var i = arr.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    if (prevFirst !== undefined && arr[0] === prevFirst) {
      var k = 1 + Math.floor(Math.random() * (arr.length - 1));
      var t2 = arr[0];
      arr[0] = arr[k];
      arr[k] = t2;
    }
    return arr;
  };

  function formatTaskNavLabel(raw) {
    var s = String(raw || '').trim();
    if (!s) return '';
    var frac = s.match(/(\d+)\s*\/\s*(\d+)/);
    if (frac) return frac[1] + '/' + frac[2];
    var runde = s.match(/runde\s*(\d+)/i);
    if (runde) return 'Runde ' + runde[1];
    return s;
  }

  // Unified Back / Position (x/x or Runde) / Shuffle / Skip task navigation bar across all 6 modules
  window.zhawTaskNav = function (opts) {
    var o = opts || {};
    var canPrev = o.canPrev !== false;
    var canSkip = o.canSkip !== false;
    var hasShuffle = !!(o.shuffleId || o.shuffleClick);
    var canShuffle = o.canShuffle !== false;
    var prevAttr = o.prevId
      ? ' id="' + o.prevId + '"'
      : o.prevClick
      ? ' onclick="' + o.prevClick + '"'
      : '';
    var skipAttr = o.skipId
      ? ' id="' + o.skipId + '"'
      : o.skipClick
      ? ' onclick="' + o.skipClick + '"'
      : '';
    var shuffleAttr = o.shuffleId
      ? ' id="' + o.shuffleId + '"'
      : o.shuffleClick
      ? ' onclick="' + o.shuffleClick + '"'
      : '';
    var compactLabel = formatTaskNavLabel(o.label);
    var label = compactLabel ? '<span class="zhaw-nav-pos">' + compactLabel + '</span>' : '';
    var shuffleBtn = hasShuffle
      ? '<button type="button" class="zhaw-nav-btn zhaw-nav-shuffle"' +
        shuffleAttr +
        (canShuffle ? '' : ' disabled') +
        ' title="Aufgabenreihenfolge zufällig mischen" aria-label="Aufgabenreihenfolge mischen">🔀 Mischen</button>'
      : '';
    var mid = hasShuffle
      ? '<div class="zhaw-nav-mid">' + label + shuffleBtn + '</div>'
      : label;
    return (
      '<div class="zhaw-task-nav-bar" role="group" aria-label="Aufgabennavigation">' +
      '<button type="button" class="zhaw-nav-btn zhaw-nav-prev"' +
      prevAttr +
      (canPrev ? '' : ' disabled') +
      '>← Zurück</button>' +
      mid +
      '<button type="button" class="zhaw-nav-btn zhaw-nav-skip"' +
      skipAttr +
      (canSkip ? '' : ' disabled') +
      '>Überspringen →</button>' +
      '</div>'
    );
  };

  // Universal persistent per-game Mastery Tracker (Richtig / Falsch / Nur Falsche wiederholen / Zurücksetzen)
  (function initZhawGameTracker() {
    var STORAGE_KEY = 'psychdle_game_mastery_v1_' + moduleId;
    var store = {};
    var errQueues = {};
    var handlers = {};

    function loadStore() {
      try {
        var raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          var parsed = JSON.parse(raw);
          if (parsed && typeof parsed === 'object') store = parsed;
        }
      } catch (e) {
        store = {};
      }
    }

    function saveStore() {
      if (isPreviewMode) return;
      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
      } catch (e) {}
    }

    loadStore();

    function ensureGame(gameId) {
      var k = String(gameId || 'default');
      if (!store[k] || typeof store[k] !== 'object') {
        store[k] = { correct: {}, wrong: {}, mode: 'all' };
      }
      if (!store[k].correct || typeof store[k].correct !== 'object') store[k].correct = {};
      if (!store[k].wrong || typeof store[k].wrong !== 'object') store[k].wrong = {};
      if (store[k].mode !== 'errors') store[k].mode = 'all';
      return store[k];
    }

    function escapeHtml(str) {
      return String(str == null ? '' : str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function getStats(gameId, allIds) {
      var g = ensureGame(gameId);
      var correctIds = [];
      var wrongIds = [];
      var total = 0;

      if (Array.isArray(allIds) && allIds.length > 0) {
        total = allIds.length;
        for (var i = 0; i < allIds.length; i++) {
          var id = String(allIds[i]);
          if (g.wrong[id]) wrongIds.push(id);
          else if (g.correct[id]) correctIds.push(id);
        }
      } else {
        Object.keys(g.wrong).forEach(function (id) {
          if (g.wrong[id]) wrongIds.push(id);
        });
        Object.keys(g.correct).forEach(function (id) {
          if (g.correct[id] && !g.wrong[id]) correctIds.push(id);
        });
      }

      var openCount = total > 0 ? Math.max(0, total - correctIds.length) : 0;
      return {
        total: total,
        correctCount: correctIds.length,
        wrongCount: wrongIds.length,
        openCount: openCount,
        mode: g.mode === 'errors' ? 'errors' : 'all',
        correctIds: correctIds,
        wrongIds: wrongIds,
      };
    }

    function record(gameId, itemId, isCorrect) {
      if (itemId == null || itemId === '') return;
      var g = ensureGame(gameId);
      var id = String(itemId);
      if (isCorrect) {
        g.correct[id] = 1;
        delete g.wrong[id];
      } else {
        g.wrong[id] = 1;
        delete g.correct[id];
      }
      saveStore();
    }

    function setMode(gameId, mode, allIds) {
      var g = ensureGame(gameId);
      var nextMode = mode === 'errors' ? 'errors' : 'all';
      g.mode = nextMode;
      if (nextMode === 'errors') {
        var st = getStats(gameId, allIds);
        errQueues[gameId] = st.wrongIds.slice();
      } else {
        delete errQueues[gameId];
      }
      saveStore();
      return nextMode;
    }

    function nextErrorRound(gameId, allIds) {
      var g = ensureGame(gameId);
      var st = getStats(gameId, allIds);
      if (st.wrongIds.length === 0) {
        g.mode = 'all';
        delete errQueues[gameId];
      } else {
        g.mode = 'errors';
        errQueues[gameId] = st.wrongIds.slice();
      }
      saveStore();
      return errQueues[gameId] || [];
    }

    function reset(gameId) {
      var g = ensureGame(gameId);
      g.correct = {};
      g.wrong = {};
      g.mode = 'all';
      delete errQueues[gameId];
      saveStore();
    }

    function getActiveItems(gameId, allItems, getId) {
      var list = Array.isArray(allItems) ? allItems : [];
      var idFn =
        typeof getId === 'function'
          ? getId
          : function (it, idx) {
              return it && it.id != null ? String(it.id) : String(idx);
            };
      var idMap = Object.create(null);
      var allIds = [];
      for (var i = 0; i < list.length; i++) {
        var id = String(idFn(list[i], i));
        allIds.push(id);
        idMap[id] = list[i];
      }
      var stats = getStats(gameId, allIds);
      if (stats.mode !== 'errors') {
        return {
          items: list,
          allIds: allIds,
          isErrMode: false,
          stats: stats,
          doneErrors: false,
        };
      }
      if (!Array.isArray(errQueues[gameId])) {
        errQueues[gameId] = stats.wrongIds.slice();
      }
      var qIds = errQueues[gameId];
      var errItems = [];
      for (var q = 0; q < qIds.length; q++) {
        if (idMap[qIds[q]] !== undefined) {
          errItems.push(idMap[qIds[q]]);
        }
      }
      if (errItems.length === 0 && stats.wrongIds.length > 0) {
        errQueues[gameId] = stats.wrongIds.slice();
        for (var q2 = 0; q2 < errQueues[gameId].length; q2++) {
          if (idMap[errQueues[gameId][q2]] !== undefined) {
            errItems.push(idMap[errQueues[gameId][q2]]);
          }
        }
      }
      return {
        items: errItems,
        allIds: allIds,
        isErrMode: true,
        stats: stats,
        doneErrors: errItems.length === 0,
      };
    }

    function register(gameId, cfg) {
      handlers[String(gameId)] = cfg || {};
    }

    function renderBar(opts) {
      var o = opts || {};
      var gameId = String(o.gameId || 'default');
      var stats = getStats(gameId, o.allIds);
      var isErr = stats.mode === 'errors';
      var allLabel = o.allLabel
        ? String(o.allLabel)
        : stats.total > 0
        ? 'Alle (' + stats.total + ')'
        : 'Alle Aufgaben';
      var errDisabled = stats.wrongCount === 0 && !isErr ? ' disabled' : '';
      var okText =
        stats.total > 0
          ? '✓ Richtig: ' + stats.correctCount + '/' + stats.total
          : '✓ Richtig: ' + stats.correctCount;
      var pct = stats.total > 0 ? Math.round((stats.correctCount / stats.total) * 100) : 0;
      var progressHtml =
        stats.total > 0 && !o.hideProgress
          ? '<div class="zhaw-mastery-progress"><div class="zhaw-mastery-progress-fill" style="width:' +
            pct +
            '%"></div></div>'
          : '';

      return (
        '<div class="zhaw-mastery-wrap" data-zhaw-mastery-game="' +
        escapeHtml(gameId) +
        '">' +
        '<div class="zhaw-mastery-bar" role="region" aria-label="Lernfortschritt und Wiederholung">' +
        '<div class="zhaw-mastery-modes">' +
        '<button type="button" class="zhaw-mb-btn zhaw-mb-all' +
        (!isErr ? ' is-active' : '') +
        '" data-zhaw-mb-all="' +
        escapeHtml(gameId) +
        '" data-zhaw-role="mastery" data-zhaw-normalized="1">' +
        escapeHtml(allLabel) +
        '</button>' +
        '<button type="button" class="zhaw-mb-btn zhaw-mb-err' +
        (isErr ? ' is-active' : stats.wrongCount > 0 ? ' has-errors' : '') +
        '"' +
        errDisabled +
        ' data-zhaw-mb-err="' +
        escapeHtml(gameId) +
        '" data-zhaw-role="mastery" data-zhaw-normalized="1">🔁 Nur Falsche wiederholen (' +
        stats.wrongCount +
        ')</button>' +
        '</div>' +
        '<div class="zhaw-mastery-stats">' +
        '<span class="zhaw-mb-stat is-ok">' +
        escapeHtml(okText) +
        '</span>' +
        '<span class="zhaw-mb-stat ' +
        (stats.wrongCount > 0 ? 'is-bad' : 'is-zero') +
        '">✗ Falsch: ' +
        stats.wrongCount +
        '</span>' +
        '<button type="button" class="zhaw-mb-btn zhaw-mb-reset" data-zhaw-mb-reset="' +
        escapeHtml(gameId) +
        '" data-zhaw-role="mastery" data-zhaw-normalized="1" title="Fortschritt für dieses Spiel zurücksetzen">↺ Zurücksetzen</button>' +
        '</div>' +
        '</div>' +
        progressHtml +
        '</div>'
      );
    }

    function renderErrDoneBanner(opts) {
      var o = opts || {};
      var gameId = String(o.gameId || 'default');
      var stats = getStats(gameId, o.allIds);
      if (stats.wrongCount > 0) {
        return (
          '<div class="zhaw-err-done-banner is-more">' +
          '<div>' +
          '<div class="zhaw-err-done-title">Fehler-Runde abgeschlossen – noch ' +
          stats.wrongCount +
          (stats.wrongCount === 1 ? ' Aufgabe' : ' Aufgaben') +
          ' offen</div>' +
          '<div class="zhaw-err-done-sub">Alles, was beim ersten Versuch richtig war, wurde aus der Fehlerliste entfernt.</div>' +
          '</div>' +
          '<div class="zhaw-err-done-actions">' +
          '<button type="button" class="zhaw-mb-btn zhaw-mb-err is-active" data-zhaw-mb-next-err="' +
          escapeHtml(gameId) +
          '" data-zhaw-role="mastery" data-zhaw-normalized="1">🔁 Nächste Fehler-Runde (' +
          stats.wrongCount +
          ') →</button>' +
          '<button type="button" class="zhaw-mb-btn zhaw-mb-all" data-zhaw-mb-all="' +
          escapeHtml(gameId) +
          '" data-zhaw-role="mastery" data-zhaw-normalized="1">Alle Aufgaben</button>' +
          '</div>' +
          '</div>'
        );
      }
      return (
        '<div class="zhaw-err-done-banner is-clean">' +
        '<div>' +
        '<div class="zhaw-err-done-title">🎉 Alle Fehler erfolgreich gemeistert!</div>' +
        '<div class="zhaw-err-done-sub">Aktuell gibt es keine offenen Fehler mehr in diesem Spiel.</div>' +
        '</div>' +
        '<div class="zhaw-err-done-actions">' +
        '<button type="button" class="zhaw-mb-btn zhaw-mb-all is-active" data-zhaw-mb-all="' +
        escapeHtml(gameId) +
        '" data-zhaw-role="mastery" data-zhaw-normalized="1">Zurück zu allen Aufgaben</button>' +
        '<button type="button" class="zhaw-mb-btn zhaw-mb-reset" data-zhaw-mb-reset="' +
        escapeHtml(gameId) +
        '" data-zhaw-role="mastery" data-zhaw-normalized="1">↺ Neu beginnen</button>' +
        '</div>' +
        '</div>'
      );
    }

    document.addEventListener('click', function (ev) {
      var target = ev.target && ev.target.closest ? ev.target.closest('[data-zhaw-mb-all], [data-zhaw-mb-err], [data-zhaw-mb-reset], [data-zhaw-mb-next-err]') : null;
      if (!target || target.disabled) return;
      var gid, h;
      if (target.hasAttribute('data-zhaw-mb-all')) {
        gid = target.getAttribute('data-zhaw-mb-all');
        h = handlers[gid] || {};
        setMode(gid, 'all', typeof h.getAllIds === 'function' ? h.getAllIds() : null);
        if (typeof h.onModeChange === 'function') h.onModeChange('all');
        else if (typeof h.onRender === 'function') h.onRender();
      } else if (target.hasAttribute('data-zhaw-mb-err')) {
        gid = target.getAttribute('data-zhaw-mb-err');
        h = handlers[gid] || {};
        var allIds = typeof h.getAllIds === 'function' ? h.getAllIds() : null;
        var st = getStats(gid, allIds);
        if (st.wrongCount === 0) return;
        setMode(gid, 'errors', allIds);
        if (typeof h.onModeChange === 'function') h.onModeChange('errors');
        else if (typeof h.onRender === 'function') h.onRender();
      } else if (target.hasAttribute('data-zhaw-mb-next-err')) {
        gid = target.getAttribute('data-zhaw-mb-next-err');
        h = handlers[gid] || {};
        nextErrorRound(gid, typeof h.getAllIds === 'function' ? h.getAllIds() : null);
        if (typeof h.onModeChange === 'function') h.onModeChange(ensureGame(gid).mode);
        else if (typeof h.onRender === 'function') h.onRender();
      } else if (target.hasAttribute('data-zhaw-mb-reset')) {
        gid = target.getAttribute('data-zhaw-mb-reset');
        h = handlers[gid] || {};
        reset(gid);
        if (typeof h.onReset === 'function') h.onReset();
        else if (typeof h.onModeChange === 'function') h.onModeChange('all');
        else if (typeof h.onRender === 'function') h.onRender();
      }
    });

    window.zhawGameTracker = {
      record: record,
      getStats: getStats,
      getMode: function (gameId) {
        return ensureGame(gameId).mode;
      },
      setMode: setMode,
      nextErrorRound: nextErrorRound,
      reset: reset,
      getActiveItems: getActiveItems,
      register: register,
      renderBar: renderBar,
      renderErrDoneBanner: renderErrDoneBanner,
      getWrongIds: function (gameId, allIds) {
        return getStats(gameId, allIds).wrongIds;
      },
    };
  })();

  // 1. Update-safe localStorage interception (getItem + setItem) BEFORE module scripts run
  try {
    var origGetItem = Storage.prototype.getItem;
    var origSetItem = Storage.prototype.setItem;

    Storage.prototype.getItem = function (key) {
      var val = origGetItem.call(this, key);
      if (this === window.localStorage && val === null && isModuleStateKey(key)) {
        var canonical = origGetItem.call(this, CANONICAL_KEY);
        if (canonical) {
          try {
            origSetItem.call(this, key, canonical);
          } catch (e) {}
          return canonical;
        }
        var fallbacks = KNOWN_KEYS[moduleId] || [];
        for (var i = 0; i < fallbacks.length; i++) {
          if (fallbacks[i] !== key) {
            var legacy = origGetItem.call(this, fallbacks[i]);
            if (legacy) {
              try {
                origSetItem.call(this, CANONICAL_KEY, legacy);
                origSetItem.call(this, key, legacy);
              } catch (e) {}
              return legacy;
            }
          }
        }
      }
      return val;
    };

    Storage.prototype.setItem = function (key, value) {
      if (isPreviewMode && this === window.localStorage && isModuleStateKey(key)) {
        return;
      }
      var result = origSetItem.call(this, key, value);
      if (this === window.localStorage && isModuleStateKey(key)) {
        var strVal = String(value || '');
        try {
          origSetItem.call(this, CANONICAL_KEY, strVal);
        } catch (e) {}
        notifyState(strVal, key, false);
      }
      return result;
    };
  } catch (e) {}

  // 2. Programmatic tab switching driven by Psychdle Hub's unified ZHAW Tab Strip
  function switchModuleTab(tabId, subIndex) {
    var target = tabId || DEFAULT_FIRST_TAB[moduleId];
    if (!target) return;
    try {
      if (moduleId === 'amdpdle' && typeof window.switchTab === 'function') {
        window.switchTab(target);
      } else if (moduleId === 'icddle' && typeof window.goTab === 'function') {
        window.goTab(target);
      } else if (moduleId === 'kvtdle' && typeof window.showView === 'function') {
        window.showView(target);
      } else if (moduleId === 'freuddle') {
        if (typeof window.showScreen === 'function') window.showScreen('app');
        if (typeof window.switchTab === 'function') window.switchTab(target);
      } else if ((moduleId === 'humandle' || moduleId === 'systemdle') && typeof window.switchTab === 'function') {
        window.switchTab(target);
      } else {
        // Generic fallback for future modules: click button[data-tab="..."] or call switchTab
        var btn = document.querySelector('[data-tab="' + target + '"]');
        if (btn && typeof btn.click === 'function') {
          btn.click();
        } else if (typeof window.switchTab === 'function') {
          window.switchTab(target);
        }
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
      var subApplied = false;
      function applyRequestedSub() {
        syncSubTabs(true);
        if (
          !subApplied &&
          typeof subIndex === 'number' &&
          subIndex >= 0 &&
          hoistedSubButtons[subIndex] &&
          typeof hoistedSubButtons[subIndex].click === 'function'
        ) {
          subApplied = true;
          if (!isActiveSubBtn(hoistedSubButtons[subIndex])) {
            hoistedSubButtons[subIndex].click();
            window.scrollTo({ top: 0, behavior: 'instant' });
            syncSubTabs(true);
          }
        }
      }
      // Try synchronously first so sub-tab 0 never flashes before the requested sub-tab
      applyRequestedSub();
      if (!subApplied && typeof subIndex === 'number' && subIndex >= 0) {
        window.setTimeout(applyRequestedSub, 25);
        window.setTimeout(function () {
          if (!subApplied) applyRequestedSub();
          else syncSubTabs(false);
        }, 120);
      }
    } catch (e) {}
  }

  // 2b. Level-3 Sub-Tab Hoisting (discovers active category's sub-games and syncs with parent collapsible bar)
  var hoistedSubButtons = [];
  var lastSubTabsJson = '';

  function isBranchVisible(el) {
    var cur = el;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (cur.classList && cur.classList.contains('hidden')) return false;
      if (cur !== el) {
        var cs = window.getComputedStyle(cur);
        if (cs && (cs.display === 'none' || cs.visibility === 'hidden')) return false;
      }
      cur = cur.parentElement;
    }
    return Boolean(el && el.isConnected);
  }

  function isActiveSubBtn(btn) {
    if (!btn || !btn.classList) return false;
    return (
      btn.classList.contains('active') ||
      btn.classList.contains('act') ||
      btn.classList.contains('primary') ||
      btn.classList.contains('bg-indigo-600') ||
      btn.classList.contains('bg-teal-600')
    );
  }

  function findHoistedSubTabGroup() {
    var candidates = [];
    if (moduleId === 'amdpdle') {
      var anchorIds = ['t1-ov', 't2-l', 't3-d', 't4-vig', 't5-sf'];
      for (var a = 0; a < anchorIds.length; a++) {
        var anchor = document.getElementById(anchorIds[a]);
        if (anchor && anchor.parentElement) candidates.push(anchor.parentElement);
      }
    } else if (moduleId === 'freuddle') {
      var freudTabs = ['tab1', 'tab2', 'tab3', 'tab4', 'tab5'];
      for (var f = 0; f < freudTabs.length; f++) {
        var panel = document.getElementById(freudTabs[f]);
        if (!panel) continue;
        var bar = panel.querySelector(':scope > .subtab-bar');
        if (bar) candidates.push(bar);
      }
    } else if (moduleId === 'kvtdle') {
      var kvtBoardSub = document.querySelector('#view-board .subtabs');
      if (kvtBoardSub) candidates.push(kvtBoardSub);
      var kvtIds = ['view-sys', 'view-duel', 'view-sprint'];
      for (var k = 0; k < kvtIds.length; k++) {
        var sec = document.getElementById(kvtIds[k]);
        if (!sec) continue;
        var row = sec.querySelector(':scope > .flex-row.mb-1');
        if (row) candidates.push(row);
      }
    } else {
      var generic = document.querySelectorAll('.subtabs');
      for (var g = 0; g < generic.length; g++) {
        candidates.push(generic[g]);
      }
    }

    for (var i = 0; i < candidates.length; i++) {
      var container = candidates[i];
      if (!isBranchVisible(container)) continue;
      var btns = Array.prototype.slice.call(container.querySelectorAll(':scope > button'));
      if (btns.length >= 2) {
        return { container: container, buttons: btns };
      }
    }
    return null;
  }

  function syncSubTabs(forcePost) {
    try {
      var found = findHoistedSubTabGroup();
      var items = [];
      if (found) {
        if (found.container.getAttribute('data-zhaw-hoisted-subtabs') !== '1') {
          found.container.setAttribute('data-zhaw-hoisted-subtabs', '1');
        }
        found.container.style.setProperty('display', 'none', 'important');
        hoistedSubButtons = found.buttons;
        for (var i = 0; i < found.buttons.length; i++) {
          var btn = found.buttons[i];
          items.push({
            index: i,
            label: (btn.textContent || '').replace(/\s+/g, ' ').trim(),
            active: isActiveSubBtn(btn),
          });
        }
      } else {
        hoistedSubButtons = [];
      }

      var json = JSON.stringify(items);
      if (!isPreviewMode && (forcePost || json !== lastSubTabsJson)) {
        lastSubTabsJson = json;
        window.parent.postMessage(
          {
            type: 'PSYCHDLE_SUBTABS',
            moduleId: moduleId,
            items: items,
          },
          window.location.origin
        );
      }
    } catch (e) {}
  }

  // Listen for tab & sub-tab commands from the parent React shell
  window.addEventListener('message', function (event) {
    if (event.origin !== window.location.origin) return;
    var data = event.data;
    if (!data || typeof data !== 'object') return;
    if (data.type === 'PSYCHDLE_TRIGGER_NEXT_ON_ENTER' && data.moduleId === moduleId) {
      if (typeof window.zhawTriggerNextOnEnter === 'function') {
        window.zhawTriggerNextOnEnter();
      }
      return;
    }
    if (data.type === 'PSYCHDLE_SWITCH_TAB' && data.moduleId === moduleId && typeof data.tabId === 'string') {
      var targetSub = typeof data.subIndex === 'number' ? data.subIndex : null;
      switchModuleTab(data.tabId, targetSub);
    } else if (
      data.type === 'PSYCHDLE_SELECT_SUBTAB' &&
      data.moduleId === moduleId &&
      typeof data.index === 'number'
    ) {
      var targetBtn = hoistedSubButtons[data.index];
      if (!targetBtn) {
        syncSubTabs(false);
        targetBtn = hoistedSubButtons[data.index];
      }
      if (targetBtn && typeof targetBtn.click === 'function') {
        targetBtn.click();
        window.scrollTo({ top: 0, behavior: 'instant' });
        window.setTimeout(function () {
          syncSubTabs(true);
        }, 25);
      }
    } else if (data.type === 'PSYCHDLE_REQUEST_SUBTABS' && data.moduleId === moduleId) {
      syncSubTabs(true);
    }
  });

  // Notify parent shell when cursor moves, clicks/taps, or scrolls inside the iframe so the Module dropdown reliably closes
  var lastIframePtrSent = 0;
  var lastIframeScrollSent = 0;
  function notifyParentIframePointer(kind) {
    try {
      if (window.parent && window.parent !== window) {
        window.parent.postMessage(
          { type: 'PSYCHDLE_IFRAME_POINTER', kind: kind, moduleId: moduleId },
          window.location.origin
        );
      }
    } catch (e) {}
  }
  window.addEventListener(
    'pointermove',
    function () {
      var now = Date.now();
      if (now - lastIframePtrSent < 220) return;
      lastIframePtrSent = now;
      notifyParentIframePointer('move');
    },
    { passive: true }
  );
  window.addEventListener(
    'pointerdown',
    function () {
      notifyParentIframePointer('down');
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'wheel',
    function () {
      var now = Date.now();
      if (now - lastIframeScrollSent < 500) return;
      lastIframeScrollSent = now;
      notifyParentIframePointer('wheel');
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'scroll',
    function () {
      var now = Date.now();
      if (now - lastIframeScrollSent < 500) return;
      lastIframeScrollSent = now;
      notifyParentIframePointer('scroll');
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'touchmove',
    function () {
      var now = Date.now();
      if (now - lastIframeScrollSent < 500) return;
      lastIframeScrollSent = now;
      notifyParentIframePointer('touchmove');
    },
    { passive: true, capture: true }
  );

  // 3. Inject unified ZHAW fonts & shared stylesheet as early as possible
  var stylesInjected = false;
  function injectUnifiedStyles() {
    if (stylesInjected || !document.head) return;
    stylesInjected = true;

    var fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.appendChild(fontLink);

    var themeLink = document.createElement('link');
    themeLink.rel = 'stylesheet';
    themeLink.href = '/modules/zhaw-theme.css?v=22';
    themeLink.onload = function () {
      themeCssLoaded = true;
    };
    themeLink.onerror = function () {
      themeCssLoaded = true;
    };
    document.head.appendChild(themeLink);
  }
  injectUnifiedStyles();

  // 3b. Dynamic Screen-Format Detection, Full-Viewport Stage Sizing & Radial Mindmap Geometry Engine
  window.zhawMindmapLayout = function (opts) {
    opts = opts || {};
    var minVw = opts.minVw || 1040;
    var vh = opts.vh || 700;
    var hubRatioX = opts.hubRatioX || 0.72;
    var hubRatioY = opts.hubRatioY || 0.67;
    var marginX = opts.marginX || 42;
    var marginY = opts.marginY || 34;
    var maxPillW = opts.maxPillW || 210;

    var docW = Math.max(320, document.documentElement.clientWidth || window.innerWidth || 1280);
    var docH = Math.max(420, document.documentElement.clientHeight || window.innerHeight || 800);
    var padX = docW < 640 ? 36 : 84;
    var reservedY = docW < 640 ? 190 : 185;
    var availW = Math.max(300, docW - padX);
    var availH = Math.max(380, docH - reservedY);
    var rawAr = availW / availH;
    var ar = Math.max(1.18, Math.min(2.45, rawAr));

    var vw = Math.max(minVw, Math.round(vh * ar));
    var cx = Math.round(vw / 2);
    var cy = Math.round(vh / 2);
    var rxLeaf = Math.max(260, Math.round(cx - marginX));
    var ryLeaf = Math.max(210, Math.round(cy - marginY));
    var rxHub = Math.min(Math.round(rxLeaf * hubRatioX), Math.round(cx - maxPillW / 2 - 20));
    var ryHub = Math.round(ryLeaf * hubRatioY);

    return {
      vw: vw,
      vh: vh,
      cx: cx,
      cy: cy,
      rxHub: rxHub,
      ryHub: ryHub,
      rxLeaf: rxLeaf,
      ryLeaf: ryLeaf,
      isCompact: docW < 640,
      ar: ar,
    };
  };

  function setCssVarIfChanged(el, prop, val) {
    if (!el) return;
    if (el.style.getPropertyValue(prop) !== val) {
      el.style.setProperty(prop, val);
    }
  }

  function removeCssVarIfSet(el, prop) {
    if (!el) return;
    if (el.style.getPropertyValue(prop)) {
      el.style.removeProperty(prop);
    }
  }

  var lastViewportSig = '';
  function syncViewportStage() {
    if (!document.documentElement || !document.body) return;
    var vwPx = Math.max(320, window.innerWidth || document.documentElement.clientWidth || 1280);
    var vhPx = Math.max(360, window.innerHeight || document.documentElement.clientHeight || 800);
    var screenClass =
      vwPx < 640 ? 'mobile' : vwPx < 1024 ? 'tablet' : vwPx < 1680 ? 'laptop' : vwPx < 2240 ? 'desktop' : 'ultrawide';
    if (document.documentElement.getAttribute('data-zhaw-screen') !== screenClass) {
      document.documentElement.setAttribute('data-zhaw-screen', screenClass);
    }

    // Shared viewport-locked height for split-pane diagnostic & case labs (always fits cleanly inside 100dvh)
    var fdTargetH = Math.max(420, Math.round(vhPx - 24)) + 'px';
    setCssVarIfChanged(document.documentElement, '--zhaw-fd-h', fdTargetH);
    setCssVarIfChanged(document.documentElement, '--zhaw-lab-h', fdTargetH);

    // KVTdle Fall-Nachweis-Labor exact remaining height
    var kvtCaseLayout = document.querySelector('#view-cases .case-layout');
    if (kvtCaseLayout && kvtCaseLayout.offsetParent !== null && vwPx >= 1021) {
      var kvtTop = Math.max(0, Math.round(kvtCaseLayout.getBoundingClientRect().top));
      var kvtH = Math.max(400, Math.round(vhPx - kvtTop - 16)) + 'px';
      setCssVarIfChanged(document.documentElement, '--zhaw-kvt-case-h', kvtH);
    }

    // 1. Identify and size all visible Radial Mindmap SVGs & enclosing cards (idempotent)
    var activeMmCards = new Set();
    var mmSvgs = document.querySelectorAll(
      'svg[data-zhaw-mindmap="1"], svg.mindmap-svg, svg#mindmap-svg, svg[onmouseleave*="MmHoverClearNow"]'
    );
    var hasVisibleMindmap = false;
    for (var m = 0; m < mmSvgs.length; m++) {
      var svg = mmSvgs[m];
      if (svg.getAttribute('data-zhaw-mindmap') !== '1') {
        svg.setAttribute('data-zhaw-mindmap', '1');
      }
      var svgBox = svg.getBoundingClientRect();
      if (svgBox.width < 10 && (!svg.parentElement || svg.parentElement.offsetParent === null)) continue;
      hasVisibleMindmap = true;
      var mmCard = svg.closest('.card, .panel, .mindmap-wrap, .mm-wrap, .mindmap-canvas, div.bg-white');
      if (mmCard && mmCard.offsetParent !== null) {
        activeMmCards.add(mmCard);
        if (mmCard.getAttribute('data-zhaw-mm-card') !== '1') {
          mmCard.setAttribute('data-zhaw-mm-card', '1');
        }
        if (vwPx >= 640) {
          var mmRect = mmCard.getBoundingClientRect();
          var mmTop = Math.max(0, Math.round(mmRect.top + (window.scrollY || 0)));
          var cardAvailH = Math.max(400, Math.round(vhPx - Math.min(mmTop, 220) - 16));
          setCssVarIfChanged(mmCard, '--zhaw-mm-card-h', cardAvailH + 'px');
        } else {
          removeCssVarIfSet(mmCard, '--zhaw-mm-card-h');
        }
      }
    }

    var prevMmCards = document.querySelectorAll('[data-zhaw-mm-card="1"]');
    for (var p = 0; p < prevMmCards.length; p++) {
      if (!activeMmCards.has(prevMmCards[p])) {
        prevMmCards[p].removeAttribute('data-zhaw-mm-card');
        removeCssVarIfSet(prevMmCards[p], '--zhaw-mm-card-h');
      }
    }

    // 2. Single-Card Interactive Exercise Stage Fill (strictly bounded to viewport, idempotent — no DOM thrash)
    var nextStageCard = null;
    var nextStageH = '';
    var nextIsSplitStage = false;
    var nextIsSortStage = false;

    if (vwPx >= 768 && !hasVisibleMindmap) {
      var candidates = document.querySelectorAll(
        'main .card, main .panel, main .ex-card, main .check-card, main .view-sec:not(.hidden) .bg-white.rounded-2xl, .wrap .card, .app-main .card, .app-main .ex-card, .app-main .check-card, .container .panel'
      );
      var stageCards = [];
      for (var c = 0; c < candidates.length; c++) {
        var el = candidates[c];
        if (el.offsetParent === null) continue;
        if (el.getAttribute('data-zhaw-mm-card') === '1') continue;
        if (el.style && el.style.textAlign === 'center') continue;
        // Skip nested cards inside another card or multi-column grid/lab layouts
        if (
          el.parentElement &&
          el.parentElement.closest(
            '.card, .panel, .ex-card, .check-card, .kachel-grid, .concept-grid, .grid-blocks, .grid-2, .g2, .g3, .g5, .g12, .lab-grid, .case-layout, .studio-grid, .fd-grid, .fd-dd-grid, .ifd-wrap, .compare-grid, .wandel-grid'
          )
        ) {
          continue;
        }
        // Skip free-diagnosis / free-befund header cards that sit above a split-pane workbench
        if (el.querySelector('#fa-save, #fd-save')) continue;
        // Skip explicitly opted-out overview/list/accordion cards so expanding blocks never gets crushed by fixed stage flex height
        if (el.getAttribute('data-zhaw-no-stage') === '1' || el.querySelector('.kachel-grid, .block-section')) continue;
        // Only promote cards that contain real interactive exercise content (not tiny top filter/mode bars)
        var hasExerciseContent = Boolean(
          el.querySelector(
            '.zhaw-task-nav-bar, .opt, .ex-opt, .choice-btn, .option-btn, textarea, .code-prev, .lboard, .conn-board, .match-board, .dzone, [data-cz], [data-iz], [data-sz], .sort-buckets, [data-zhaw-sort-grid="1"], .pbar, .progress-bar, .zhaw-action-bar, .zhaw-game-source-bar, .ex-footer'
          )
        );
        if (!hasExerciseContent) continue;
        stageCards.push(el);
      }

      if (stageCards.length === 1) {
        var stageCard = stageCards[0];
        var stRect = stageCard.getBoundingClientRect();
        // Use document-relative top so scrolling never shrinks the locked card height
        var docTop = Math.max(0, Math.round(stRect.top + (window.scrollY || 0)));
        var availStageH = Math.round(vhPx - docTop - 14);
        if (availStageH >= 300) {
          nextStageCard = stageCard;
          nextStageH = availStageH + 'px';
          nextIsSplitStage = Boolean(
            stageCard.querySelector('#case-body .case-layout, .lab-grid')
          );
          nextIsSortStage = Boolean(
            stageCard.querySelector('.sort-buckets, [data-zhaw-sort-grid="1"]')
          );
        }
      }
    }

    // Reconcile stage card attributes ONLY when changed (prevents layout thrashing & scroll jank)
    var prevStages = document.querySelectorAll('[data-zhaw-stage-card="1"]');
    for (var s = 0; s < prevStages.length; s++) {
      if (prevStages[s] !== nextStageCard) {
        prevStages[s].removeAttribute('data-zhaw-stage-card');
        prevStages[s].removeAttribute('data-zhaw-split-stage');
        prevStages[s].removeAttribute('data-zhaw-sort-stage');
        removeCssVarIfSet(prevStages[s], '--zhaw-stage-h');
      }
    }

    if (nextStageCard) {
      if (nextStageCard.getAttribute('data-zhaw-stage-card') !== '1') {
        nextStageCard.setAttribute('data-zhaw-stage-card', '1');
      }
      if (nextIsSplitStage) {
        if (nextStageCard.getAttribute('data-zhaw-split-stage') !== '1') {
          nextStageCard.setAttribute('data-zhaw-split-stage', '1');
        }
      } else if (nextStageCard.hasAttribute('data-zhaw-split-stage')) {
        nextStageCard.removeAttribute('data-zhaw-split-stage');
      }
      if (nextIsSortStage) {
        if (nextStageCard.getAttribute('data-zhaw-sort-stage') !== '1') {
          nextStageCard.setAttribute('data-zhaw-sort-stage', '1');
        }
      } else if (nextStageCard.hasAttribute('data-zhaw-sort-stage')) {
        nextStageCard.removeAttribute('data-zhaw-sort-stage');
      }
      setCssVarIfChanged(nextStageCard, '--zhaw-stage-h', nextStageH);
      if (document.documentElement.getAttribute('data-zhaw-locked-stage') !== '1') {
        document.documentElement.setAttribute('data-zhaw-locked-stage', '1');
      }
    } else if (hasVisibleMindmap && vwPx >= 640) {
      if (document.documentElement.getAttribute('data-zhaw-locked-stage') !== '1') {
        document.documentElement.setAttribute('data-zhaw-locked-stage', '1');
      }
    } else if (document.documentElement.hasAttribute('data-zhaw-locked-stage')) {
      document.documentElement.removeAttribute('data-zhaw-locked-stage');
    }

    restoreScrollLockIfActive();
  }

  // Universal Interaction Scroll-Lock: prevents any game re-render from jumping scrollTop back to 0
  var activeScrollLock = null;
  var SCROLL_PANE_SELECTOR =
    '.sort-pool, [data-zhaw-sort-pool="1"], .sort-bucket, .dzone, [data-sz], [data-iz], [data-cz], [data-zhaw-bucket-items="1"], .sort-bucket-items, .zhaw-lab-konzept-scroll, .lab-diag-list, .case-text-panel, .zhaw-amdp-vig-accordions, #fa-dom-scroll, #fa-sel-scroll, #ifd-crit-scroll, #ifd-diag-scroll, #fd-crit-scroll, #fd-diag-scroll';

  function getScrollPaneKey(el, idx) {
    if (el.id) return 'id:' + el.id;
    var attr =
      el.getAttribute('data-sz') ||
      el.getAttribute('data-cz') ||
      el.getAttribute('data-iz') ||
      el.getAttribute('data-zhaw-scroll-id');
    if (attr) return 'attr:' + attr;
    if (el.hasAttribute('data-zhaw-bucket-items') || el.classList.contains('sort-bucket-items')) {
      var host = el.closest('[data-sz], [data-cz], [data-iz], .sort-bucket, .dzone');
      if (host) {
        var hAttr = host.getAttribute('data-sz') || host.getAttribute('data-cz') || host.getAttribute('data-iz');
        if (hAttr) return 'bi:' + hAttr;
      }
    }
    return 'idx:' + idx;
  }

  function isNavigationTrigger(target) {
    if (!target || !target.closest) return false;
    var btn = target.closest('button, a, [role="tab"]');
    if (!btn) return false;
    if (
      btn.matches(
        '.ntab, .stab, .tab-btn, .nav-tab, .subtab-btn, [data-tab], .zhaw-task-nav-bar button, .zhaw-mastery-bar button, #ex-nx, #mnx, #hnx, #dnx, #tnx, #s-again, #l-next, #lnx, #t2-new, #lnew, #sort-reset-btn, #s-reset-done, #sort-mode-all, #sort-mode-err'
      )
    ) {
      return true;
    }
    var txt = (btn.textContent || '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (
      /^(weiter|nächste|zurück|überspringen|neue runde|neu starten|nochmals|mischen|zurücksetzen|alle \d+ neu)/.test(txt) ||
      txt.indexOf('weiter →') >= 0 ||
      txt.indexOf('nächste ') >= 0
    ) {
      return true;
    }
    return false;
  }

  function captureScrollLock(e) {
    try {
      if (e && isNavigationTrigger(e.target)) {
        activeScrollLock = null;
        return;
      }
      var stageEl = document.querySelector('[data-zhaw-stage-card="1"]');
      var panes = {};
      var paneNodes = document.querySelectorAll(SCROLL_PANE_SELECTOR);
      for (var i = 0; i < paneNodes.length; i++) {
        var top = paneNodes[i].scrollTop || 0;
        if (top > 0) {
          panes[getScrollPaneKey(paneNodes[i], i)] = top;
        }
      }
      activeScrollLock = {
        winY: window.scrollY || document.documentElement.scrollTop || 0,
        stageY: stageEl ? stageEl.scrollTop || 0 : 0,
        panes: panes,
        expiresAt: Date.now() + 450,
      };
    } catch (err) {}
  }

  function restoreScrollLockIfActive() {
    if (!activeScrollLock) return;
    if (Date.now() > activeScrollLock.expiresAt) {
      activeScrollLock = null;
      return;
    }
    try {
      var lock = activeScrollLock;
      var stageEl = document.querySelector('[data-zhaw-stage-card="1"]');
      if (stageEl && lock.stageY > 0 && stageEl.scrollHeight > stageEl.clientHeight) {
        if (Math.abs((stageEl.scrollTop || 0) - lock.stageY) > 1) {
          stageEl.scrollTop = lock.stageY;
        }
      }
      var curWinY = window.scrollY || document.documentElement.scrollTop || 0;
      if (lock.winY > 0 && Math.abs(curWinY - lock.winY) > 1) {
        try {
          window.scrollTo({ top: lock.winY, behavior: 'instant' });
        } catch (e2) {
          window.scrollTo(0, lock.winY);
        }
      }
      if (lock.panes && Object.keys(lock.panes).length > 0) {
        var paneNodes = document.querySelectorAll(SCROLL_PANE_SELECTOR);
        for (var i = 0; i < paneNodes.length; i++) {
          var key = getScrollPaneKey(paneNodes[i], i);
          if (lock.panes[key] !== undefined && paneNodes[i].scrollHeight > paneNodes[i].clientHeight) {
            if (Math.abs((paneNodes[i].scrollTop || 0) - lock.panes[key]) > 1) {
              paneNodes[i].scrollTop = lock.panes[key];
            }
          }
        }
      }
    } catch (err) {}
  }

  document.addEventListener('pointerdown', captureScrollLock, true);
  document.addEventListener('change', captureScrollLock, true);
  document.addEventListener('drop', captureScrollLock, true);

  var mmResizeTimer = null;
  function handleViewportResize() {
    syncViewportStage();
    if (mmResizeTimer) window.clearTimeout(mmResizeTimer);
    mmResizeTimer = window.setTimeout(function () {
      var vwPx = Math.max(320, window.innerWidth || 1280);
      var vhPx = Math.max(360, window.innerHeight || 800);
      var sig = Math.round(vwPx / 48) + 'x' + Math.round(vhPx / 48);
      if (sig !== lastViewportSig) {
        lastViewportSig = sig;
        if (typeof window.__zhawOnMindmapResize === 'function') {
          try {
            window.__zhawOnMindmapResize();
          } catch (e) {}
        }
      }
      syncViewportStage();
    }, 150);
  }
  window.addEventListener('resize', handleViewportResize, { passive: true });

  // 4. Unified Control Normalization (Consistent labels & spatial order across ALL modules)
  var isNormalizing = false;

  function classifyButton(btn) {
    if (!btn || btn.dataset.zhawNormalized === '1') return btn.dataset.zhawRole || null;

    var rawText = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    var lower = rawText.toLowerCase();

    // Skip unified task nav buttons, answer option buttons, card tiles, tabs, and mindmap nodes
    if (
      btn.classList.contains('zhaw-nav-btn') ||
      btn.classList.contains('zhaw-mb-btn') ||
      btn.classList.contains('opt') ||
      btn.classList.contains('choice-btn') ||
      btn.classList.contains('mm-node') ||
      btn.classList.contains('mm-nd') ||
      btn.classList.contains('stab') ||
      btn.classList.contains('nav-tab') ||
      btn.classList.contains('ntab') ||
      btn.classList.contains('tab-btn')
    ) {
      return null;
    }

    // Remove misleading "Direkt zur App" / "Zur App" phrasing if any appears inside views
    if (/direkt zur app|zur app/i.test(rawText)) {
      btn.textContent = rawText.replace(/direkt zur app|zur app/gi, 'Training starten');
      btn.dataset.zhawNormalized = '1';
      return null;
    }

    // Back control: ← Zurück
    if (/^(←|‹|<)?\s*(zurück|vorherige|vorheriges|vorheriger|prev)(\s|$)/i.test(lower) && !/zurücksetzen/i.test(lower)) {
      btn.textContent = '← Zurück';
      btn.classList.add('zhaw-ctrl-back');
      btn.dataset.zhawRole = 'back';
      btn.dataset.zhawNormalized = '1';
      return 'back';
    }

    // Next control: Weiter → / Neue Runde → (all post-solution advance controls across all 6 modules)
    if (
      /^(nächste|nächstes|nächster|weiter)(\s+(frage|karte|duell|fall|aufgabe|vignette|konzept|begriff|symptom|diagnose|aussage|beispiel|wandelkarte|prüfungsfrage|6 paare|schule konstruieren))?(\s*(→|›|>))?(\s*\([^)]+\))?\s*(→|›|>)?$/i.test(lower) ||
      /^(weiter|nächste)\s*(\(enter\))?\s*(→|›|>)$/i.test(lower) ||
      /^neue\s+(runde|8\s+karten)\s*(→|›|>)$/i.test(lower)
    ) {
      if (!/^neue\s+/i.test(lower)) {
        btn.textContent = 'Weiter →';
      }
      btn.classList.add('zhaw-ctrl-next');
      btn.dataset.zhawRole = 'next';
      btn.dataset.zhawNormalized = '1';
      return 'next';
    }

    // End-of-exam / end-of-case / summary evaluation buttons shown after checking
    if (
      /^(abschluss-)?auswertung(\s*(&|und)\s*sum-up)?\s*(anzeigen|abschliessen)\s*(→|›|>|✓)?$/i.test(lower) ||
      /^(fall|falllabor)\s+abschliessen(\s*(&|und)\s*nächster\s+fall)?\s*(→|›|>|✓)?$/i.test(lower) ||
      /^alle\s+\d+\s+fälle\s+abgeschlossen/i.test(lower)
    ) {
      btn.classList.add('zhaw-ctrl-next');
      btn.dataset.zhawRole = 'next';
      btn.dataset.zhawNormalized = '1';
      return 'next';
    }

    // Hint control: Hinweis anzeigen / Hinweis ausblenden (preserve optional counter like "(2)")
    if (/^(💡\s*)?(tipp|hinweis)(\s+(anzeigen|einblenden|zeigen|ausblenden|verbergen))?(\s*\(\d+\))?$/i.test(lower)) {
      var countMatch = rawText.match(/\(\d+\)/);
      var suffix = countMatch ? ' ' + countMatch[0] : '';
      if (/ausblenden|verbergen/i.test(lower)) {
        btn.textContent = 'Hinweis ausblenden' + suffix;
      } else {
        btn.textContent = 'Hinweis anzeigen' + suffix;
      }
      btn.classList.add('zhaw-ctrl-hint');
      btn.dataset.zhawRole = 'hint';
      btn.dataset.zhawNormalized = '1';
      return 'hint';
    }

    // Check / Evaluate control: Prüfen (covers plain Prüfen, counters like "Prüfen (2/6)", and domain labels like "Verbindungen prüfen", "Code prüfen", "Kprim prüfen", "Stufe 1 prüfen (2 gewählt)", "Auswerten")
    if (
      /^(✓\s*)?(prüfen|antwort prüfen|antworten prüfen|lösung prüfen|überprüfen|check|auswerten)$/i.test(lower)
    ) {
      btn.textContent = 'Prüfen';
      btn.classList.add('zhaw-ctrl-check');
      btn.dataset.zhawRole = 'check';
      btn.dataset.zhawNormalized = '1';
      return 'check';
    }
    if (
      /^(✓\s*)?(prüfen\s*\(\d+\s*\/\s*\d+\)|[a-zäöü0-9\-\s:]{1,28}\s+(prüfen|auswerten)(\s*\([^)]+\))?\s*(✓)?)$/i.test(lower) &&
      !/zurücksetzen|neu\s+starten|prüfung\s+starten|prüfungsmodus|prüfungsfragen/i.test(lower)
    ) {
      btn.classList.add('zhaw-ctrl-check');
      btn.dataset.zhawRole = 'check';
      btn.dataset.zhawNormalized = '1';
      return 'check';
    }

    // Reset control: Zurücksetzen (leave two-step confirmation "Wirklich zurücksetzen?" readable)
    if (/(zurücksetzen|reset)/i.test(lower) && !/wirklich/i.test(lower) && rawText.length <= 32) {
      btn.textContent = 'Zurücksetzen';
      btn.classList.add('zhaw-ctrl-reset');
      btn.dataset.zhawRole = 'reset';
      btn.dataset.zhawNormalized = '1';
      return 'reset';
    }

    return null;
  }

  // 4b. Smart clinical/academic context extraction for Local PDF Original Source Viewer
  var SOURCE_UI_NOISE = /^(richtig|falsch|korrekt|nicht ganz|teilweise richtig|super|perfekt|leider falsch|weiter|zurück|überspringen|prüfen|hinweis|tipp|erklärung|begründung|lösung|merke|anpassen|sicher|unsicher|wiederholen|wdh\.?|offen|originalquelle|originalquellen|originalquellen durchsuchen|auswertung|punkte|xp|streak|deck|runde\s*\d+|frage\s*\d+|aufgabe\s*\d+|duell\s*\d+|fall\s*\d+|karte\s*\d+|kriterium|kriterien|definition|beispiel|zitat|abgrenzung|vergleich|stufe\s*\d+|block\s*\d+|bereich\s*\d+|gruppe\s*\d+|kachel\s*\d+|nr\.?\s*\d+|schwierigkeit|leicht|mittel|schwer|vorwärts|rückwärts|a-typ|kprim|typ\s*n|neu mischen|neue runde|linien löschen|umgekehrt-modus|psyche|krankheit|technik|icd-10|icd-11|amdp|autor|autorin|jahr|quelle|quellen|status|modus|filter|themenblock|störungsgruppe|zeitkriterium|musterdefinition|musterlösung|amdp-definition|offizielle amdp-definition|gesuchtes konzept|gesuchte diagnose|erkannt|fehlend|ergänzen|keine|alle getroffen|übersicht|zusammenfassung|kernwissen|überblick|unterapps sicher|pflicht-slots|alles ausklappen|alles einklappen|\d+\s*\/\s*\d+)$/i;

  var SOURCE_NOISE_PATTERNS = [
    /\beinstufung\b/i,
    /\beingestuft\b/i,
    /\bselbsteinschätzung\b/i,
    /\bselbstcheck\b/i,
    /\blernstatus\b/i,
    /\bautomatisch\s+als\b/i,
    /\bmit\s+(block|kachel|bereichs|gruppen)?-?hinweis\b/i,
    /\brichtig\s+verbunden\b/i,
    /\bsch[lü]sselbegriffe\s+erkannt\b/i,
    /\b\+\d+\s*xp\b/i,
    /^(ergebnis|durchgang|durchlauf|duell-runde|freitext-runde|mc-runde|wandel|treffer)\b/i,
    /^(erkannt|erkannte\s+stichwörter|fehlend|ergänzen|kernbegriffe\s+zum\s+merken)\b/i,
    /^(stark|teilweise|richtig|noch\s+nicht|noch\s+lückenhaft)\s+(getroffen|erkannt)/i,
    /^(alle\s+\d+|alle\s*\(\d+\)|nur\s+offene|verbunden:\s*\d+\/\d+)/i,
    /^(kachel|block|bereich|gruppe|stufe)\s*\d+\b/i,
    /^(klicke|verbinde|wähle|ordne|ziehe|markiere|tippe|gib|erkläre|beschreibe|begründe|welche[rs]?|was\s+ist|wie\s+lautet|wie\s+heisst|stichwörter\s+genügen)\b/i,
  ];

  var PROMPT_STOPWORDS = {
    aber: 1, alle: 1, allem: 1, allen: 1, alles: 1, andere: 1, anderen: 1, anderer: 1,
    auch: 1, aufgabe: 1, aussage: 1, begriffe: 1, beispiel: 1, bereich: 1, besonders: 1,
    beschreibung: 1, dabei: 1, dadurch: 1, dafür: 1, dagegen: 1, daher: 1, damit: 1, danach: 1,
    darauf: 1, daraus: 1, darin: 1, darüber: 1, darum: 1, dieser: 1, diese: 1, dieses: 1,
    diesem: 1, diesen: 1, durch: 1, eigenschaften: 1, einfach: 1, einige: 1, erste: 1,
    ersten: 1, erscheinungsbild: 1, form: 1, frage: 1, gegenüber: 1, genau: 1, gerade: 1,
    häufig: 1, hierbei: 1, immer: 1, indem: 1, jedoch: 1, keine: 1, keinem: 1, keinen: 1,
    keiner: 1, konzept: 1, konzepte: 1, können: 1, könnte: 1, menschen: 1, merkmal: 1,
    merkmale: 1, mittel: 1, möglich: 1, nicht: 1, nichts: 1, patient: 1, patienten: 1,
    patientin: 1, person: 1, personen: 1, prozess: 1, rahmen: 1, regel: 1, selbst: 1,
    situation: 1, sobald: 1, sogar: 1, solche: 1, sollen: 1, sollte: 1, sondern: 1, sowie: 1,
    spielt: 1, statt: 1, stelle: 1, störung: 1, symptom: 1, symptome: 1, therapie: 1,
    typisch: 1, unter: 1, verfahren: 1, verhalten: 1, vielen: 1, während: 1, wegen: 1,
    weiter: 1, welche: 1, werden: 1, wieder: 1, wichtig: 1, wirklich: 1, wobei: 1, wurde: 1,
    wurden: 1, würde: 1, zeigen: 1, zeigt: 1, zwischen: 1,
  };

  function cleanCandidateTerm(raw) {
    if (!raw) return '';
    var s = String(raw)
      .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF✅❌⚠️🔁💡⚡🎯🧠📋🛋️🌱🌀📄📖🩺🎓✍️🔗⚔️🗺️🏠⏱️✓✕~↺]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Reject obvious UI/feedback/status sentences before stripping prefixes
    for (var p = 0; p < SOURCE_NOISE_PATTERNS.length; p++) {
      if (SOURCE_NOISE_PATTERNS[p].test(s)) return '';
    }

    // Strip leading feedback prefixes, option letters ("A) ", "B. "), internal concept codes ("H1.3 · ", "S2.4 · "), or item numbers ("42. ", "Nr. 15 · ")
    s = s
      .replace(/^(richtig|falsch|korrekt ist|korrekt|lösung|gesuchtes konzept|gesuchte diagnose|gesucht|begriff|symptom|diagnose|konzept|merke|erklärung|begründung|folien-spickzettel)\s*[:–—-]?\s*/i, '')
      .replace(/^nr\.?\s*\d+\s*[·:\-–—]\s*/i, '')
      .replace(/^[HS]\d+(?:\.\d+)?\s*[·:\-–—]\s*/i, '')
      .replace(/^[A-F]\s*[)\.]\s+/, '')
      .replace(/^\d{1,3}\.\s+/, '')
      .replace(/\s+(AMDP|ICD-10|KVT|Klinisch|Basis|Vertiefung)$/i, '')
      .replace(/^[:–—·\-•\s]+|[:–—·\-•!?\s]+$/g, '')
      .trim();

    if (!s || s.length < 3 || s.length > 76) return '';
    if (SOURCE_UI_NOISE.test(s)) return '';
    for (var p2 = 0; p2 < SOURCE_NOISE_PATTERNS.length; p2++) {
      if (SOURCE_NOISE_PATTERNS[p2].test(s)) return '';
    }
    if (/^\d+(\s*[\/%]\s*\d+)?$/.test(s)) return '';
    // Reject internal module item codes (e.g. H1.3, S2.4, B1) that don't appear in PDFs, while keeping ICD-10 F-codes
    if (/^[HSB]\d+(?:\.\d+)?$/i.test(s)) return '';
    return s;
  }

  function findContextRoot(el) {
    if (el && el.getAttribute) {
      if (el.getAttribute('data-zhaw-tile-card') === '1' || el.getAttribute('data-zhaw-ov-filterbar') === '1') {
        return el;
      }
    }
    if (el && el.closest) {
      var directTile = el.closest('[data-zhaw-tile-card="1"]');
      if (directTile) return directTile;
      var directFilterBar = el.closest('[data-zhaw-ov-filterbar="1"]');
      if (directFilterBar) return directFilterBar;
    }
    if (
      el &&
      (el.id === 't5-body' ||
        el.id === 't4-body' ||
        (el.classList && el.classList.contains('ifd-wrap')))
    ) {
      return el;
    }
    var cur = el;
    var best = null;
    while (cur && cur !== document.body && cur !== document.documentElement) {
      if (
        cur.classList &&
        (cur.classList.contains('card') ||
          cur.classList.contains('ex-card') ||
          cur.classList.contains('check-card') ||
          cur.classList.contains('panel') ||
          cur.classList.contains('bg-white') ||
          cur.classList.contains('kachel-card') ||
          cur.classList.contains('mm-card') ||
          cur.classList.contains('ifd-wrap'))
      ) {
        best = cur;
        if ((cur.textContent || '').trim().length >= 90) {
          return cur;
        }
      }
      cur = cur.parentElement;
    }
    return best || document.querySelector('main') || document.body;
  }

  function extractItemLabel(el) {
    if (!el) return '';
    // Prefer bold title child inside multi-line items (e.g. ICDdle "F32.1 · Mittelgradige depressive Episode" without duration line)
    var titleEl = el.querySelector('.bld, strong, b, .font-bold, [class*="font-bold"]');
    if (titleEl && (titleEl.textContent || '').trim().length >= 3) {
      return (titleEl.textContent || '').trim();
    }
    return (el.textContent || '').trim();
  }

  function extractSiblingValueAfterLabel(labelEl) {
    if (!labelEl) return '';
    var parts = [];
    var node = labelEl.nextSibling;
    while (node) {
      if (node.nodeType === 3) {
        var t = (node.nodeValue || '').trim();
        if (t) parts.push(t);
      } else if (node.nodeType === 1) {
        var tag = (node.tagName || '').toUpperCase();
        if (tag === 'BR' || tag === 'DIV' || tag === 'P') break;
        var txt = (node.textContent || '').trim();
        if (txt) parts.push(txt);
      }
      node = node.nextSibling;
    }
    return parts.join(' ').replace(/\s+/g, ' ').trim();
  }

  function extractKeywordsFromPromptText(text, pushTerm, maxAdd) {
    if (!text) return;
    var added = 0;
    // Prefer capitalized German nouns & compound clinical terms (5+ chars)
    var tokens = text.match(/\b[A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ\-]{4,}\b/g) || [];
    for (var i = 0; i < tokens.length && added < maxAdd; i++) {
      var tok = tokens[i].replace(/^-+|-+$/g, '');
      if (tok.length < 5) continue;
      if (PROMPT_STOPWORDS[tok.toLowerCase()]) continue;
      var beforeLen = added;
      if (pushTerm(tok)) {
        added = beforeLen + 1;
      }
    }
  }

  function extractSourceContext(triggerEl) {
    var root = findContextRoot(triggerEl);
    var terms = [];
    var seen = {};
    var MAX_TERMS = 18;

    function pushTerm(raw) {
      if (terms.length >= MAX_TERMS) return false;
      var cleaned = cleanCandidateTerm(raw);
      if (!cleaned) return false;
      var key = cleaned.toLowerCase();
      if (seen[key]) return false;
      seen[key] = true;
      terms.push(cleaned);
      return true;
    }

    if (root && root.getAttribute && root.getAttribute('data-zhaw-ov-filterbar') === '1') {
      var ovSearchInp = root.querySelector('input[type="text"], input:not([type])');
      var typedQuery = ovSearchInp ? (ovSearchInp.value || '').trim() : '';
      if (typedQuery) {
        return {
          query: typedQuery,
          terms: [typedQuery],
          title: 'Suche: ' + typedQuery,
        };
      }
      return {
        query: '',
        terms: [],
        title: 'Kachel-Ansicht · Originalquellen',
      };
    }

    var isTileCardRoot = Boolean(root && root.getAttribute && root.getAttribute('data-zhaw-tile-card') === '1');

    if (root) {
      var fullText = root.textContent || '';

      // 0. Dedicated single-tile card extraction (Kachel-Ansicht cards across all 6 modules)
      if (isTileCardRoot) {
        var tileHeadings = root.querySelectorAll(
          'h1, h2, h3, h4, .kachel-title, .card-title, .bld, [class*="font-extrabold"], span[style*="font-weight:800"], span[style*="font-weight: 800"], div[style*="font-weight:800"], div[style*="font-weight: 800"]'
        );
        for (var th = 0; th < tileHeadings.length; th++) {
          if (!isBranchVisible(tileHeadings[th])) continue;
          if (tileHeadings[th].closest('button')) continue;
          var thText = (tileHeadings[th].textContent || '').replace(/\s+/g, ' ').trim();
          var thParts = thText.split(/\s*[·|—–]\s*/);
          for (var thp = 0; thp < thParts.length; thp++) {
            pushTerm(thParts[thp]);
          }
        }
        // ICD-10 codes on ICDdle tiles
        var tileCodes = fullText.match(/\bF\d{2}(?:\.\d{1,2})?\b/gi) || [];
        for (var tc = 0; tc < tileCodes.length && tc < 4; tc++) {
          pushTerm(tileCodes[tc].toUpperCase());
        }
        // KVTdle subapp chips inside .kachel-card
        var tileChips = root.querySelectorAll('.chip');
        for (var tchip = 0; tchip < tileChips.length && terms.length < MAX_TERMS; tchip++) {
          if (!isBranchVisible(tileChips[tchip])) continue;
          pushTerm(tileChips[tchip].textContent || '');
        }
        // FREUDdle author line (e.g. "Sigmund Freud · MS 5, PPT IV")
        var authorRows = root.querySelectorAll('div[style*="font-weight:600"], div[style*="font-weight: 600"]');
        for (var ar = 0; ar < authorRows.length && terms.length < MAX_TERMS; ar++) {
          if (!isBranchVisible(authorRows[ar])) continue;
          var aPart = ((authorRows[ar].textContent || '').split('·')[0] || '').trim();
          if (aPart && aPart.length <= 50 && !/^(MS|PPT|S\.|Folie|Block)/i.test(aPart)) {
            pushTerm(aPart);
          }
        }
        var tileFinal = terms.slice(0, MAX_TERMS);
        return {
          query: tileFinal[0] || '',
          terms: tileFinal,
          title:
            tileFinal.length > 3
              ? tileFinal[0] + ' (+' + (tileFinal.length - 1) + ' Begriffe)'
              : tileFinal.slice(0, 2).join(' · '),
        };
      }

      // 1. Line-matching / Connect boards (extract EVERY left concept + concise right concepts so user can pick specific ones out of 10+)
      var connectLeft = root.querySelectorAll(
        '[data-ll], [data-cl], .connect-item[data-side="l"], #match-left .match-item, #match-left > button, #match-left > div'
      );
      var connectRight = root.querySelectorAll(
        '[data-lr], [data-cr], .connect-item[data-side="r"], #match-right .match-item, #match-right > button, #match-right > div'
      );
      var hasConnectBoard = connectLeft.length > 0 || connectRight.length > 0;

      for (var cl = 0; cl < connectLeft.length; cl++) {
        if (!isBranchVisible(connectLeft[cl])) continue;
        pushTerm(extractItemLabel(connectLeft[cl]));
      }
      for (var cr = 0; cr < connectRight.length; cr++) {
        if (!isBranchVisible(connectRight[cr])) continue;
        var rightLabel = extractItemLabel(connectRight[cr]);
        if (rightLabel.length <= 68) {
          pushTerm(rightLabel);
        }
      }

      // 2. Sort & drag-and-drop game cards (including unplaced pool cards and already-placed items in buckets)
      var sortCards = root.querySelectorAll(
        '.sort-card, .sort-item, .dcard, [data-sort-id], [data-card-id], [data-cc], [data-ic], [data-sc], [data-cz] .bld, [data-iz] .bg-white, [data-sz] .bg-white'
      );
      for (var sc = 0; sc < sortCards.length; sc++) {
        if (!isBranchVisible(sortCards[sc])) continue;
        var sLabel = extractItemLabel(sortCards[sc]);
        if (sLabel.length <= 84) pushTerm(sLabel);
      }

      // 2b. Active locked/selected diagnoses & symptoms in Free Diagnosis / Free Befund / Voll-Diagnostik workbenches
      var diagChips = root.querySelectorAll(
        '.lab-chip, .fd-code, .ifd-code, [data-fdlock], #fa-sel-scroll .font-bold'
      );
      for (var dc = 0; dc < diagChips.length && terms.length < MAX_TERMS; dc++) {
        if (!isBranchVisible(diagChips[dc])) continue;
        var dLabel = (diagChips[dc].textContent || '').replace(/×$/, '').trim();
        if (dLabel.length <= 76) pushTerm(dLabel);
      }

      // 3. Exact ICD-10 codes (e.g. F32.1, F20.0, F41.1) — skip duplicates if connect board already listed them
      if (!hasConnectBoard) {
        var codes = fullText.match(/\bF\d{2}(?:\.\d{1,2})?\b/gi) || [];
        for (var c = 0; c < codes.length && c < 6; c++) {
          pushTerm(codes[c].toUpperCase());
        }
      }

      // 4. Headings & card titles inside the active card
      if (!hasConnectBoard) {
        var headings = root.querySelectorAll('h1, h2, h3, h4, .card-title');
        for (var h = 0; h < headings.length; h++) {
          if (!isBranchVisible(headings[h])) continue;
          var hText = (headings[h].textContent || '').trim();
          var parts = hText.split(/\s*[·|—–]\s*/);
          for (var hp = 0; hp < parts.length; hp++) {
            pushTerm(parts[hp]);
          }
        }
      }

      // 5. Bold / emphasized solution titles, inline bold concept headings, and label-value pairs (e.g. "Gesuchtes Konzept: ...")
      if (!hasConnectBoard) {
        var emphasized = root.querySelectorAll(
          'strong, b, .code-prev, .bld, [class*="font-bold"], [class*="font-extrabold"], span[style*="font-weight:800"], span[style*="font-weight: 800"], div[style*="font-weight:800"], div[style*="font-weight: 800"], div[style*="font-weight:700"], div[style*="font-weight: 700"]'
        );
        for (var s = 0; s < emphasized.length && terms.length < MAX_TERMS; s++) {
          var stEl = emphasized[s];
          if (!isBranchVisible(stEl)) continue;
          if (stEl.closest('button')) continue;
          if (stEl.closest('.zhaw-task-nav-bar')) continue;

          var stText = (stEl.textContent || '').replace(/\s+/g, ' ').trim();
          if (!stText) continue;

          // Handle label-value pairs such as "<strong>Gesuchtes Konzept:</strong> Sokratischer Dialog"
          if (/^(gesuchtes?\s+konzept|gesuchte\s+diagnose|lösung|konzept|begriff|diagnose|symptom)\s*:$/i.test(stText)) {
            var val = extractSiblingValueAfterLabel(stEl);
            if (val && val.length <= 76) {
              pushTerm(val);
            }
            continue;
          }

          // Handle "Musterlösung (Sigmund Freud, 1923):" -> extract author name cleanly
          var authorMatch = stText.match(/^musterlösung\s*\(([^,)]+)/i);
          if (authorMatch && authorMatch[1]) {
            pushTerm(authorMatch[1]);
            continue;
          }

          // Handle comma-separated keyword lists inside <b> (e.g. "✓ Erkannt: <b>Empathie, Kongruenz</b>")
          if (stText.indexOf(',') !== -1 && stText.length <= 140) {
            var commaParts = stText.split(/\s*,\s*/);
            if (commaParts.length >= 2 && commaParts.length <= 8) {
              for (var cp = 0; cp < commaParts.length; cp++) {
                pushTerm(commaParts[cp]);
              }
              continue;
            }
          }

          if (stText.length <= 76) {
            var subParts = stText.split(/\s*[·|]\s*/);
            for (var sp = 0; sp < subParts.length; sp++) {
              pushTerm(subParts[sp]);
            }
          }
        }
      }

      // 6. Keyword chips shown in solution feedback (e.g. FREUDdle .kw-chip)
      if (!hasConnectBoard) {
        var kwChips = root.querySelectorAll('.kw-chip');
        for (var kw = 0; kw < kwChips.length && terms.length < MAX_TERMS; kw++) {
          if (!isBranchVisible(kwChips[kw])) continue;
          pushTerm(kwChips[kw].textContent || '');
        }
      }

      // 7. Multiple-choice / Duell / Option buttons (allows picking specific answer options to look up before or after checking)
      if (!hasConnectBoard) {
        var opts = root.querySelectorAll('.opt, .choice-btn, .ex-opt, .mc-opt');
        for (var op = 0; op < opts.length && terms.length < MAX_TERMS; op++) {
          var opEl = opts[op];
          if (!isBranchVisible(opEl)) continue;
          if (opEl.closest('.zhaw-task-nav-bar') || opEl.dataset.zhawRole) continue;
          var opLabel = extractItemLabel(opEl);
          if (opLabel.length <= 72) {
            pushTerm(opLabel);
          }
        }
      }

      // 8. Fallback for Umgekehrt-Modus / vignettes / single-choice questions BEFORE checking
      if (!hasConnectBoard && terms.length < 2) {
        var quotes = root.querySelectorAll('blockquote, .bq, .ex-ctx, .q-text, .prompt-box, .ex-q');
        for (var q = 0; q < quotes.length && terms.length < 8; q++) {
          if (!isBranchVisible(quotes[q])) continue;
          extractKeywordsFromPromptText(quotes[q].textContent || '', pushTerm, 6);
        }
      }
    }

    var finalTerms = terms.slice(0, MAX_TERMS);
    var primaryQuery = finalTerms[0] || '';
    var title =
      finalTerms.length > 3
        ? finalTerms.length + ' Begriffe aus Aufgabe'
        : finalTerms.slice(0, 2).join(' · ');

    return {
      query: primaryQuery,
      terms: finalTerms,
      title: title,
    };
  }

  function createSourceButton(onExtractTarget, opts) {
    opts = opts || {};
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zhaw-ctrl-source' + (opts.extraClass ? ' ' + opts.extraClass : '');
    btn.dataset.zhawRole = 'source';
    btn.dataset.zhawNormalized = '1';
    btn.title = opts.title || 'Originalquellen nach Begriffen aus dieser Aufgabe durchsuchen';
    btn.innerHTML =
      '<svg width="' + (opts.compact ? '12' : '14') + '" height="' + (opts.compact ? '12' : '14') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span>' + (opts.label || 'Originalquellen durchsuchen') + '</span>';
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      ev.stopPropagation();
      var ctx = extractSourceContext(onExtractTarget || btn);
      postToParent({
        type: 'PSYCHDLE_OPEN_SOURCE',
        moduleId: moduleId,
        query: ctx.query,
        terms: ctx.terms,
        title: ctx.title,
      });
    });
    return btn;
  }

  function attachSourceBesideAnchor(anchorBtn) {
    var parent = anchorBtn.parentElement;
    if (!parent) return;

    // If this action container already has a source button, mark anchor bound and avoid duplicates
    if (
      parent.querySelector(':scope > button[data-zhaw-role="source"]') ||
      (parent.classList.contains('zhaw-next-pair') &&
        parent.querySelector('button[data-zhaw-role="source"]'))
    ) {
      anchorBtn.dataset.zhawSourceBound = '1';
      return;
    }

    var srcBtn = createSourceButton(anchorBtn);
    anchorBtn.dataset.zhawSourceBound = '1';

    if (parent.classList.contains('zhaw-action-bar')) {
      parent.insertBefore(srcBtn, anchorBtn);
    } else {
      var pair = document.createElement('span');
      pair.className = 'zhaw-next-pair';
      parent.insertBefore(pair, anchorBtn);
      pair.appendChild(srcBtn);
      pair.appendChild(anchorBtn);
    }
  }

  function injectSourceButtons() {
    if (isPreviewMode || !document.body) return;

    // 0. Clean up any orphaned zhaw-next-pair wrappers whose anchor check/next button was removed by a game state update
    var existingPairs = document.body.querySelectorAll('span.zhaw-next-pair');
    for (var p = 0; p < existingPairs.length; p++) {
      var pairEl = existingPairs[p];
      var hasAnchor = pairEl.querySelector(
        'button[data-zhaw-role="check"], button[data-zhaw-role="next"]'
      );
      if (!hasAnchor && pairEl.parentElement) {
        pairEl.parentElement.removeChild(pairEl);
      }
    }

    // A. Place Originalquellen durchsuchen directly beside EVERY visible Prüfen (even when disabled!) and Weiter/Neue Runde button
    var anchorBtns = document.body.querySelectorAll(
      'button[data-zhaw-role="check"], button[data-zhaw-role="next"]'
    );
    var cardsWithPrimarySource = new Set();

    for (var i = 0; i < anchorBtns.length; i++) {
      var anchorBtn = anchorBtns[i];
      if (!isBranchVisible(anchorBtn)) continue;
      if (anchorBtn.closest('.zhaw-task-nav-bar')) continue;

      var cardRoot = findContextRoot(anchorBtn);
      if (cardRoot) {
        cardsWithPrimarySource.add(cardRoot);
      }

      if (anchorBtn.dataset.zhawSourceBound === '1') continue;

      // If this card already has another non-fallback source button inside the same action row, skip duplicate
      if (
        anchorBtn.parentElement &&
        anchorBtn.parentElement.querySelector(':scope > button[data-zhaw-role="source"]')
      ) {
        anchorBtn.dataset.zhawSourceBound = '1';
        continue;
      }

      attachSourceBesideAnchor(anchorBtn);
    }

    // Remove fallback source bars from any card that now has a primary Prüfen/Weiter source button
    cardsWithPrimarySource.forEach(function (card) {
      var fallbacks = card.querySelectorAll('[data-zhaw-fallback-source="1"]');
      for (var f = 0; f < fallbacks.length; f++) {
        if (fallbacks[f].parentElement) {
          fallbacks[f].parentElement.removeChild(fallbacks[f]);
        }
      }
    });

    // B. Ensure games WITHOUT a currently visible Prüfen/Weiter button (e.g. Duell, Sprint, 1-click MC, Matrix, Vergleiche before answering)
    // ALWAYS show a crisp Originalquellen durchsuchen button at the bottom of the game card
    var taskNavs = document.body.querySelectorAll('.zhaw-task-nav-bar');
    for (var t = 0; t < taskNavs.length; t++) {
      var navBar = taskNavs[t];
      if (!isBranchVisible(navBar)) continue;
      var gameCard = findContextRoot(navBar);
      if (!gameCard || gameCard === document.body) continue;

      // Check if this game card already has any visible source button
      var existingBtns = gameCard.querySelectorAll('button[data-zhaw-role="source"]');
      var hasVisibleSource = false;
      for (var eb = 0; eb < existingBtns.length; eb++) {
        if (isBranchVisible(existingBtns[eb])) {
          hasVisibleSource = true;
          break;
        }
      }
      if (hasVisibleSource) continue;

      var fallbackBar = document.createElement('div');
      fallbackBar.className = 'zhaw-game-source-bar';
      fallbackBar.setAttribute('data-zhaw-fallback-source', '1');
      fallbackBar.appendChild(createSourceButton(gameCard));
      gameCard.appendChild(fallbackBar);
    }

    // C. Also provide a clean Originalquellen durchsuchen button inside active radial mindmap detail panels
    var mmDetailIds = [
      'amdp-mm-below',
      'icd-mm-below',
      'kvt-mm-below',
      'mindmap-detail',
      'humandle-mm-below',
      'systemdle-mm-below',
    ];
    for (var m = 0; m < mmDetailIds.length; m++) {
      var box = document.getElementById(mmDetailIds[m]);
      if (!box || !isBranchVisible(box)) continue;
      var textLen = (box.textContent || '').trim().length;
      if (textLen < 40) continue;
      if (box.querySelector('button[data-zhaw-role="source"]')) continue;
      var targetCard = box.querySelector('.card, .panel, .bg-white') || box;
      var row = document.createElement('div');
      row.className = 'zhaw-mm-source-row';
      row.appendChild(createSourceButton(targetCard));
      targetCard.appendChild(row);
    }

    // D. Universal Active Exercise & Tool Coverage:
    // Catch any interactive game/quiz/sorter/workbench card that lacks both Prüfen/Weiter AND .zhaw-task-nav-bar
    // (e.g. ICDdle Cluster-Sortierer, ICDdle KP1 Prüfungsfragen Single-Choice pre-answer, ICDdle Freie Diagnose & F00–F99,
    // AMDPdle ICD-10-Eignung, AMDPdle Freier Befund, AMDPdle Original-Quiz Single-Choice pre-answer, KVTdle Kachel-Studio)
    var universalCards = document.body.querySelectorAll(
      'main .card, main .ex-card, main .check-card, main .panel, main .fd-head, main .view-sec:not(.hidden) .bg-white.rounded-2xl, .wrap .card, .wrap .fd-head, .app-main .card, .app-main .ex-card, .app-main .check-card, .container .panel, #t5-body > .bg-white, #t4-body > .bg-white, #t2-body > .bg-white'
    );
    for (var u = 0; u < universalCards.length; u++) {
      var uCard = universalCards[u];
      if (!isBranchVisible(uCard)) continue;
      if (uCard.style && uCard.style.textAlign === 'center') continue;
      // Skip nested cards inside another card, multi-card tile grids, or radial mindmap detail panels (handled by Strategy C)
      if (
        uCard.parentElement &&
        uCard.parentElement.closest(
          '.card, .ex-card, .check-card, .panel, .kachel-grid, .concept-grid, .grid-blocks, .mm-below, #amdp-mm-below, #icd-mm-below, #kvt-mm-below, #mindmap-detail, #humandle-mm-below, #systemdle-mm-below'
        )
      ) {
        continue;
      }
      // Skip radial mindmap canvas cards (Strategy C handles selected nodes cleanly)
      if (
        uCard.getAttribute('data-zhaw-mm-card') === '1' ||
        uCard.querySelector('svg[data-zhaw-mindmap="1"], svg.mindmap-svg, svg#mindmap-svg')
      ) {
        continue;
      }

      // Skip if this card already has any visible source button
      var uExisting = uCard.querySelectorAll('button[data-zhaw-role="source"]');
      var uHasVisible = false;
      for (var ue = 0; ue < uExisting.length; ue++) {
        if (isBranchVisible(uExisting[ue])) {
          uHasVisible = true;
          break;
        }
      }
      if (uHasVisible) continue;

      // Require real interactive game, quiz, sorter, studio, or diagnostic workbench content
      var isFreeWorkbenchHead =
        uCard.classList.contains('fd-head') || Boolean(uCard.querySelector('#fa-save'));
      var hasInteractiveGame =
        isFreeWorkbenchHead ||
        Boolean(
          uCard.querySelector(
            '[data-cc], [data-cz], [data-ic], [data-iz], [data-sc], [data-sz], .dcard, .dzone, .sort-card, .sort-buckets, .opt, .ex-opt, .mc-opt, .choice-btn, .choice-grid, .studio-grid, .lboard, .conn-board, .match-board, .code-prev, .ex-match-list, textarea'
          )
        );
      if (!hasInteractiveGame) continue;

      // For split-pane diagnostic workbench headers, extract context from the full enclosing workbench (#t5-body / .ifd-wrap / #t4-body)
      var extractTarget = uCard;
      if (isFreeWorkbenchHead) {
        extractTarget =
          uCard.closest('.ifd-wrap') ||
          uCard.closest('#t5-body') ||
          uCard.closest('#t4-body') ||
          uCard;
      }

      var uBar = document.createElement('div');
      uBar.className = 'zhaw-game-source-bar';
      uBar.setAttribute('data-zhaw-fallback-source', '1');
      uBar.appendChild(createSourceButton(extractTarget));
      uCard.appendChild(uBar);
    }

    // E. Universal Kachel-Ansicht (Tile View) Coverage across ALL 6 modules:
    // E1. Top search/filter toolbar beside the Kachel-Ansicht / Radial-Mindmap switcher
    var allToolbarBtns = document.body.querySelectorAll('button');
    for (var tb = 0; tb < allToolbarBtns.length; tb++) {
      var tBtn = allToolbarBtns[tb];
      if (!isBranchVisible(tBtn)) continue;
      if (tBtn.dataset && tBtn.dataset.zhawRole) continue;
      var tbTxt = (tBtn.textContent || '').replace(/\s+/g, ' ').trim();
      var isLayoutSwitch =
        tBtn.id === 'mm-layout-btn' ||
        tBtn.id === 'mlay' ||
        tBtn.id === 'kvt-layout-btn' ||
        tBtn.id === 'fov-layout-btn' ||
        /kachel-ansicht|radial-mindmap/i.test(tbTxt);
      if (!isLayoutSwitch) continue;

      var toolbarRow = tBtn.parentElement;
      if (!toolbarRow) continue;
      var filterCard =
        toolbarRow.closest('.card, .panel, .bg-white') || toolbarRow.parentElement || toolbarRow;
      filterCard.setAttribute('data-zhaw-ov-filterbar', '1');

      if (!toolbarRow.querySelector('button[data-zhaw-role="source"]')) {
        toolbarRow.appendChild(
          createSourceButton(filterCard, {
            compact: true,
            extraClass: 'zhaw-ctrl-source--toolbar',
            title: 'Originalquellen für dieses Modul durchsuchen',
          })
        );
      }
    }

    // E2. Individual Kachel cards in KVTdle 10-Kachel-Board (.kachel-grid > .kachel-card)
    var kvtTiles = document.body.querySelectorAll('.kachel-grid > .kachel-card');
    for (var kt = 0; kt < kvtTiles.length; kt++) {
      var kTile = kvtTiles[kt];
      if (!isBranchVisible(kTile)) continue;
      kTile.setAttribute('data-zhaw-tile-card', '1');
      if (kTile.querySelector('button[data-zhaw-role="source"]')) continue;
      var kRow = document.createElement('div');
      kRow.className = 'zhaw-tile-source-row';
      kRow.appendChild(
        createSourceButton(kTile, {
          compact: true,
          extraClass: 'zhaw-ctrl-source--tile',
          title: 'Originalquellen zu dieser Kachel durchsuchen',
        })
      );
      kTile.appendChild(kRow);
    }

    // E3. Individual Symptom / ICD-10 / Concept tile cards across AMDPdle, ICDdle, FREUDdle, HUMANdle, SYSTEMdle
    var statusAnchorBtns = document.body.querySelectorAll(
      'button[data-stid][data-stval="sicher"], button[onclick*="icdMmSetSt("][onclick*="\'sicher\'"], button[onclick*="setConceptStatus("][onclick*="\'sicher\'"], button[onclick*="setItemStatus("][onclick*="\'sicher\'"]'
    );
    for (var sa = 0; sa < statusAnchorBtns.length; sa++) {
      var sBtn = statusAnchorBtns[sa];
      if (!isBranchVisible(sBtn)) continue;
      // Find enclosing multi-card grid (Kachel-Ansicht accordion grid or Mindmap domain grid)
      var tileGrid = sBtn.closest('.grid, .grid-2, [style*="grid-template-columns"]');
      if (!tileGrid) continue;
      // Walk up from sBtn to the direct child card of tileGrid
      var tileCard = sBtn;
      while (tileCard && tileCard.parentElement && tileCard.parentElement !== tileGrid) {
        tileCard = tileCard.parentElement;
      }
      if (!tileCard || tileCard.parentElement !== tileGrid) continue;
      tileCard.setAttribute('data-zhaw-tile-card', '1');
      if (tileCard.querySelector('button[data-zhaw-role="source"]')) continue;

      var tRow = document.createElement('div');
      tRow.className = 'zhaw-tile-source-row';
      tRow.appendChild(
        createSourceButton(tileCard, {
          compact: true,
          extraClass: 'zhaw-ctrl-source--tile',
          title: 'Originalquellen zu diesem Begriff durchsuchen',
        })
      );
      tileCard.appendChild(tRow);
    }
  }

  function normalizeControls() {
    if (isNormalizing || !document.body) return;
    isNormalizing = true;
    try {
      var buttons = document.body.querySelectorAll('button');
      var containers = new Set();

      for (var i = 0; i < buttons.length; i++) {
        var btn = buttons[i];
        var role = classifyButton(btn);
        if (role && btn.parentElement) {
          containers.add(btn.parentElement);
        }
      }

      // First mark recognized multi-button action bars
      containers.forEach(function (parent) {
        var children = Array.prototype.slice.call(parent.children);
        var roleBtns = children.filter(function (el) {
          return el.tagName === 'BUTTON' && el.dataset && el.dataset.zhawRole;
        });
        if (roleBtns.length >= 2 && children.length <= 7) {
          parent.classList.add('zhaw-action-bar');
        }
      });

      // Inject Originalquellen durchsuchen buttons beside Prüfen / Weiter, in games without Prüfen yet, and in mindmap detail cards
      injectSourceButtons();

      // Apply uniform left-to-right ordering on recognized control bars:
      // [Zurücksetzen] [← Zurück] [Hinweis anzeigen]   <spacer>   [Originalquellen durchsuchen] [Prüfen] [Weiter →]
      containers.forEach(function (parent) {
        if (!parent.classList.contains('zhaw-action-bar')) return;
        var children = Array.prototype.slice.call(parent.children);
        var roleBtns = children.filter(function (el) {
          return el.tagName === 'BUTTON' && el.dataset && el.dataset.zhawRole;
        });
        if (roleBtns.length >= 2) {
          for (var j = 0; j < roleBtns.length; j++) {
            roleBtns[j].classList.remove('zhaw-push-right');
          }
          var sourceBtn = roleBtns.find(function (b) { return b.dataset.zhawRole === 'source'; });
          var checkBtn = roleBtns.find(function (b) { return b.dataset.zhawRole === 'check'; });
          var nextBtn = roleBtns.find(function (b) { return b.dataset.zhawRole === 'next'; });
          var hasLeft = roleBtns.some(function (b) {
            return b.dataset.zhawRole === 'back' || b.dataset.zhawRole === 'reset' || b.dataset.zhawRole === 'hint';
          });
          if (hasLeft) {
            if (sourceBtn) sourceBtn.classList.add('zhaw-push-right');
            else if (checkBtn) checkBtn.classList.add('zhaw-push-right');
            else if (nextBtn) nextBtn.classList.add('zhaw-push-right');
          }
        }
      });
    } finally {
      isNormalizing = false;
    }
  }

  // Wrap internal tab functions so internal jumps (e.g. "Schwächste Kachel üben") sync back to React
  function hookInternalTabFunctions() {
    if (moduleId === 'amdpdle' && typeof window.switchTab === 'function') {
      var origAmdp = window.switchTab;
      window.switchTab = function (tab) {
        var res = origAmdp.apply(this, arguments);
        notifyActiveTab(tab);
        normalizeControls();
        syncSubTabs(true);
        return res;
      };
    } else if (moduleId === 'icddle' && typeof window.goTab === 'function') {
      var origIcd = window.goTab;
      window.goTab = function (t) {
        var res = origIcd.apply(this, arguments);
        notifyActiveTab(t);
        normalizeControls();
        syncSubTabs(true);
        return res;
      };
    } else if (moduleId === 'kvtdle' && typeof window.showView === 'function') {
      var origKvt = window.showView;
      window.showView = function (view) {
        var target = view === 'start' ? 'board' : view;
        var res = origKvt.call(this, target);
        notifyActiveTab(target);
        normalizeControls();
        syncSubTabs(true);
        return res;
      };
    } else if (moduleId === 'freuddle' && typeof window.switchTab === 'function') {
      var origFreud = window.switchTab;
      window.switchTab = function (tab, sub) {
        if (typeof window.showScreen === 'function') window.showScreen('app');
        var res = origFreud.apply(this, arguments);
        notifyActiveTab(tab);
        normalizeControls();
        syncSubTabs(true);
        return res;
      };
      if (typeof window.switchSub === 'function') {
        var origFreudSub = window.switchSub;
        window.switchSub = function () {
          var res = origFreudSub.apply(this, arguments);
          syncSubTabs(false);
          return res;
        };
      }
    } else if ((moduleId === 'humandle' || moduleId === 'systemdle') && typeof window.switchTab === 'function') {
      var origHuman = window.switchTab;
      window.switchTab = function (tab) {
        var res = origHuman.apply(this, arguments);
        notifyActiveTab(tab);
        normalizeControls();
        syncSubTabs(true);
        return res;
      };
      if (typeof window.setSub === 'function') {
        var origSetSub = window.setSub;
        window.setSub = function () {
          var res = origSetSub.apply(this, arguments);
          syncSubTabs(false);
          return res;
        };
      }
    }
  }

  function finishBootReveal() {
    if (bootRevealed) return;
    bootRevealed = true;
    try {
      syncViewportStage();
      if (document.documentElement) {
        document.documentElement.classList.remove('zhaw-booting');
      }
      var cloak = document.getElementById('zhaw-boot-cloak');
      if (cloak && cloak.parentNode) cloak.parentNode.removeChild(cloak);
    } catch (e) {}
    postToParent({
      type: 'PSYCHDLE_BOOT_READY',
      moduleId: moduleId,
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    injectUnifiedStyles();

    // Determine initial requested tab & sub-tab from query string (?tab=...&sub=...)
    var params = new URLSearchParams(window.location.search);
    var requestedTab = params.get('tab') || DEFAULT_FIRST_TAB[moduleId];
    var rawSubParam = params.get('sub');
    var requestedSub =
      rawSubParam !== null && rawSubParam !== '' && !isNaN(Number(rawSubParam))
        ? Math.max(0, parseInt(rawSubParam, 10))
        : null;

    // Wait one tick so module's own DOMContentLoaded boot finishes first (while body is cloaked)
    window.setTimeout(function () {
      hookInternalTabFunctions();
      switchModuleTab(requestedTab, requestedSub);
      normalizeControls();
      syncSubTabs(true);
      syncViewportStage();

      // Observe DOM updates inside the module so dynamically rendered cards & sub-tabs stay synced
      if (typeof MutationObserver !== 'undefined' && document.body) {
        var rafScheduled = false;
        var observer = new MutationObserver(function () {
          restoreScrollLockIfActive();
          if (rafScheduled) return;
          rafScheduled = true;
          window.requestAnimationFrame(function () {
            rafScheduled = false;
            normalizeControls();
            syncSubTabs(false);
            syncViewportStage();
            restoreScrollLockIfActive();
          });
        });
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class'],
        });
      }

      // Reveal once zhaw-theme.css has applied and layout has painted (with hard 240ms safety cap)
      var waitStart = Date.now();
      function tryReveal() {
        if (themeCssLoaded || Date.now() - waitStart >= 240) {
          normalizeControls();
          syncSubTabs(true);
          syncViewportStage();
          window.requestAnimationFrame(function () {
            window.requestAnimationFrame(finishBootReveal);
          });
          return;
        }
        window.setTimeout(tryReveal, 16);
      }
      tryReveal();
    }, 10);

    // Absolute safety net: never leave the page cloaked if anything unexpected happens
    window.setTimeout(finishBootReveal, 600);

    // Emit initial persisted state to parent Hub
    try {
      var existing = window.localStorage.getItem(CANONICAL_KEY);
      var keyUsed = CANONICAL_KEY;
      if (!existing) {
        var known = KNOWN_KEYS[moduleId] || [];
        for (var i = 0; i < known.length; i++) {
          var v = window.localStorage.getItem(known[i]);
          if (v) {
            existing = v;
            keyUsed = known[i];
            window.localStorage.setItem(CANONICAL_KEY, v);
            break;
          }
        }
      }
      if (existing) notifyState(existing, keyUsed, true);
    } catch (e) {}
  });

  // =========================================================================
  // 7. SHARED CASE TEXT ANNOTATOR (Highlights + Comments + Solution Overlay)
  // =========================================================================
  (function initCaseAnnotator() {
    var COLORS = [
      { id: 'yellow', label: 'Gelb', dot: '#facc15' },
      { id: 'blue', label: 'Blau', dot: '#38bdf8' },
      { id: 'green', label: 'Grün', dot: '#4ade80' },
      { id: 'pink', label: 'Pink', dot: '#f472b6' }
    ];
    var COLOR_KEY = 'psychdle_ann_active_color_v1';
    var activeColor = 'yellow';
    try {
      var savedCol = window.localStorage.getItem(COLOR_KEY);
      if (savedCol && COLORS.some(function (c) { return c.id === savedCol; })) activeColor = savedCol;
    } catch (e) {}

    var layerModes = {}; // key (mod::case) -> 'both' | 'solution' | 'user'
    var clearArmKeys = {}; // key -> timestamp
    var listCollapsedKeys = {}; // key -> boolean
    var rerenderMap = {}; // key -> fn
    var lastSectionsMap = {}; // key -> sections array (for overlap lookup)

    function escHtml(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function truncateText(s, maxLen) {
      var str = String(s || '').trim();
      if (str.length <= maxLen) return str;
      return str.slice(0, Math.max(1, maxLen - 1)) + '…';
    }

    function storageKey(modId) {
      return 'psychdle_case_anns_v1_' + String(modId || moduleId || 'default');
    }

    function loadAll(modId) {
      try {
        var raw = window.localStorage.getItem(storageKey(modId));
        if (!raw) return {};
        var parsed = JSON.parse(raw);
        return parsed && typeof parsed === 'object' ? parsed : {};
      } catch (e) {
        return {};
      }
    }

    function saveAll(modId, map) {
      try {
        window.localStorage.setItem(storageKey(modId), JSON.stringify(map || {}));
      } catch (e) {}
    }

    function getAnns(modId, caseId) {
      var all = loadAll(modId);
      var list = all[String(caseId)];
      return Array.isArray(list) ? list : [];
    }

    function setAnns(modId, caseId, list) {
      var all = loadAll(modId);
      all[String(caseId)] = list;
      saveAll(modId, all);
    }

    function stateKey(modId, caseId) {
      return String(modId || moduleId) + '::' + String(caseId);
    }

    function getLayerMode(modId, caseId) {
      return layerModes[stateKey(modId, caseId)] || 'both';
    }

    function setLayerMode(modId, caseId, mode) {
      layerModes[stateKey(modId, caseId)] = mode;
    }

    function overlaps(aStart, aEnd, bStart, bEnd) {
      return Math.max(aStart, bStart) < Math.min(aEnd, bEnd);
    }

    function buildSectionHtml(plainText, userAnns, solutions, opts) {
      var text = String(plainText == null ? '' : plainText);
      var len = text.length;
      if (!len) return '';

      var showUser = opts.showUser !== false;
      var showSol = Boolean(opts.showSol);

      var uList = showUser
        ? (userAnns || []).filter(function (a) {
            return a && typeof a.start === 'number' && typeof a.end === 'number' && a.end > a.start && a.start < len;
          }).map(function (a) {
            return {
              id: a.id,
              start: Math.max(0, Math.min(len, a.start)),
              end: Math.max(0, Math.min(len, a.end)),
              color: a.color || 'yellow',
              comment: a.comment || ''
            };
          })
        : [];

      var sList = showSol
        ? (solutions || []).filter(function (s) {
            return s && typeof s.start === 'number' && typeof s.end === 'number' && s.end > s.start && s.start < len;
          }).map(function (s) {
            return {
              start: Math.max(0, Math.min(len, s.start)),
              end: Math.max(0, Math.min(len, s.end)),
              label: s.label || '',
              status: s.status || 'info',
              cls: s.cls || '',
              tooltip: s.tooltip || s.label || ''
            };
          })
        : [];

      var ptsSet = {};
      ptsSet[0] = true;
      ptsSet[len] = true;
      for (var i = 0; i < uList.length; i++) {
        ptsSet[uList[i].start] = true;
        ptsSet[uList[i].end] = true;
      }
      for (var j = 0; j < sList.length; j++) {
        ptsSet[sList[j].start] = true;
        ptsSet[sList[j].end] = true;
      }

      var pts = Object.keys(ptsSet)
        .map(function (k) { return parseInt(k, 10); })
        .sort(function (a, b) { return a - b; });

      var out = [];
      for (var p = 0; p < pts.length - 1; p++) {
        var a = pts[p];
        var b = pts[p + 1];
        if (b <= a) continue;

        var uHits = [];
        for (var ui = 0; ui < uList.length; ui++) {
          if (uList[ui].start <= a && uList[ui].end >= b) uHits.push(uList[ui]);
        }
        var sHits = [];
        for (var si = 0; si < sList.length; si++) {
          if (sList[si].start <= a && sList[si].end >= b) sHits.push(sList[si]);
        }

        var chunk = escHtml(text.slice(a, b));
        if (uHits.length && sHits.length) {
          var topU = uHits[uHits.length - 1];
          var topS = sHits[0];
          var solLabels = sHits
            .map(function (x) { return x.label; })
            .filter(Boolean)
            .join(', ');
          var tip = (solLabels ? 'Lösung: ' + solLabels + ' · ' : '') +
            (topU.comment ? 'Dein Kommentar: ' + topU.comment : 'Deine Markierung (Klicken zum Bearbeiten)');
          var kvtCls = topS.cls ? ' zhaw-ann-kvt-' + escHtml(topS.cls) : '';
          out.push(
            '<mark class="zhaw-ann-mark zhaw-ann-overlap zhaw-ann-c-' + escHtml(topU.color) +
            ' zhaw-ann-sol-' + escHtml(topS.status) + kvtCls +
            '" data-ann-uid="' + escHtml(topU.id) + '" title="' + escHtml(tip) + '">' + chunk + '</mark>'
          );
        } else if (uHits.length) {
          var u = uHits[uHits.length - 1];
          var uTip = u.comment ? 'Kommentar: ' + u.comment + ' (Klicken zum Bearbeiten)' : 'Klicken zum Kommentieren oder Löschen';
          out.push(
            '<mark class="zhaw-ann-mark zhaw-ann-u zhaw-ann-c-' + escHtml(u.color) +
            '" data-ann-uid="' + escHtml(u.id) + '" title="' + escHtml(uTip) + '">' + chunk + '</mark>'
          );
        } else if (sHits.length) {
          var s = sHits[0];
          var sKvtCls = s.cls ? ' zhaw-ann-kvt-' + escHtml(s.cls) : '';
          out.push(
            '<mark class="zhaw-ann-mark zhaw-ann-sol zhaw-ann-sol-' + escHtml(s.status) + sKvtCls +
            '" title="' + escHtml(s.tooltip) + '">' + chunk + '</mark>'
          );
        } else {
          out.push(chunk);
        }

        // Inline end-tags for user annotations ending at b
        for (var ue = 0; ue < uList.length; ue++) {
          if (uList[ue].end === b) {
            var ann = uList[ue];
            var hasNote = Boolean(ann.comment && ann.comment.trim());
            out.push(
              '<button type="button" class="zhaw-ann-note-tag zhaw-ann-c-' + escHtml(ann.color) +
              (hasNote ? ' has-note' : '') +
              '" data-ann-ignore="1" data-zhaw-normalized="1" data-ann-edit="' + escHtml(ann.id) +
              '" title="' + escHtml(hasNote ? ann.comment : 'Kommentar hinzufügen') + '">' +
              '💬' + (hasNote ? ' ' + escHtml(truncateText(ann.comment, 34)) : '') +
              '</button>'
            );
          }
        }

        // Inline end-tags for solution spans ending at b
        for (var se = 0; se < sList.length; se++) {
          if (sList[se].end === b && sList[se].label) {
            var sol = sList[se];
            var sTagKvt = sol.cls ? ' zhaw-ann-kvt-tag-' + escHtml(sol.cls) : '';
            out.push(
              '<span class="zhaw-ann-sol-tag zhaw-ann-sol-tag-' + escHtml(sol.status) + sTagKvt +
              '" data-ann-ignore="1" title="' + escHtml(sol.tooltip) + '">' +
              escHtml(sol.label) +
              '</span>'
            );
          }
        }
      }
      return out.join('');
    }

    function parseBracketClues(rawText, resolverFn) {
      var str = String(rawText == null ? '' : rawText);
      var re = /\[\[([^|\]]+)\|([^\]]+)\]\]/g;
      var plain = '';
      var solutions = [];
      var last = 0;
      var m;
      while ((m = re.exec(str)) !== null) {
        plain += str.slice(last, m.index);
        var start = plain.length;
        var phrase = m[1];
        var tag = m[2];
        plain += phrase;
        var end = plain.length;
        var resolved = typeof resolverFn === 'function' ? resolverFn(phrase, tag) : null;
        if (resolved !== false) {
          var meta = resolved && typeof resolved === 'object' ? resolved : {};
          solutions.push({
            start: start,
            end: end,
            label: meta.label !== undefined ? meta.label : tag,
            status: meta.status || 'info',
            cls: meta.cls || '',
            tooltip: meta.tooltip || tag
          });
        }
        last = re.lastIndex;
      }
      plain += str.slice(last);
      return { plainText: plain, solutions: solutions };
    }

    function fromSegments(segments, resolverFn) {
      var plain = '';
      var solutions = [];
      var list = Array.isArray(segments) ? segments : [];
      for (var i = 0; i < list.length; i++) {
        var seg = list[i];
        var t = String((seg && seg.t) || '');
        var start = plain.length;
        plain += t;
        var end = plain.length;
        if (seg && seg.cid) {
          var resolved = typeof resolverFn === 'function' ? resolverFn(seg) : null;
          if (resolved !== false) {
            var meta = resolved && typeof resolved === 'object' ? resolved : {};
            solutions.push({
              start: start,
              end: end,
              label: meta.label !== undefined ? meta.label : seg.cid,
              status: meta.status || 'info',
              cls: meta.cls || '',
              tooltip: meta.tooltip || meta.label || seg.cid
            });
          }
        }
      }
      return { plainText: plain, solutions: solutions };
    }

    function fromQuotes(plainText, quoteItems) {
      var text = String(plainText == null ? '' : plainText);
      var lowerText = text.toLowerCase();
      var solutions = [];
      var items = Array.isArray(quoteItems) ? quoteItems : [];
      for (var i = 0; i < items.length; i++) {
        var item = items[i];
        if (!item) continue;
        var q = String(item.txt || item.quote || '');
        if (!q) continue;
        var idx = text.indexOf(q);
        if (idx === -1) {
          idx = lowerText.indexOf(q.toLowerCase());
        }
        if (idx !== -1) {
          solutions.push({
            start: idx,
            end: idx + q.length,
            label: item.label || item.cls || '',
            status: item.status || 'info',
            cls: item.cls || '',
            tooltip: item.tooltip || item.reason || item.label || q
          });
        }
      }
      return solutions;
    }

    function render(opts) {
      opts = opts || {};
      var modId = String(opts.moduleId || moduleId || 'default');
      var caseId = String(opts.caseId || 'case');
      var checked = Boolean(opts.checked);
      var key = stateKey(modId, caseId);
      var sections = Array.isArray(opts.sections) ? opts.sections : [];
      var userAnns = getAnns(modId, caseId);
      var layer = checked ? getLayerMode(modId, caseId) : 'user';
      var showUser = !checked || layer !== 'solution';
      var showSol = checked && layer !== 'user';
      var clearArmed = Boolean(clearArmKeys[key] && Date.now() - clearArmKeys[key] < 5000);
      var listCollapsed = Boolean(listCollapsedKeys[key]);

      lastSectionsMap[key] = sections;

      // Count overlaps when checked
      var overlapCount = 0;
      var totalSolCount = 0;
      for (var sIdx = 0; sIdx < sections.length; sIdx++) {
        var secSols = (sections[sIdx] && sections[sIdx].solutions) || [];
        totalSolCount += secSols.length;
      }
      if (checked) {
        for (var ua = 0; ua < userAnns.length; ua++) {
          var annItem = userAnns[ua];
          var secObj = sections[annItem.secIdx];
          if (!secObj || !Array.isArray(secObj.solutions)) continue;
          var matched = secObj.solutions.some(function (sol) {
            return overlaps(annItem.start, annItem.end, sol.start, sol.end);
          });
          if (matched) overlapCount++;
        }
      }

      var colorBtns = COLORS.map(function (c) {
        var act = c.id === activeColor ? ' active' : '';
        return (
          '<button type="button" class="zhaw-ann-swatch' + act + '" data-zhaw-normalized="1" data-ann-color="' +
          c.id + '" title="Markierfarbe: ' + c.label + '" aria-label="' + c.label + '">' +
          '<span style="background:' + c.dot + '"></span></button>'
        );
      }).join('');

      var layerHtml = checked
        ? '<div class="zhaw-ann-layers" role="group" aria-label="Ebenen-Ansicht">' +
            '<button type="button" class="zhaw-ann-layer-btn' + (layer === 'both' ? ' active' : '') + '" data-zhaw-normalized="1" data-ann-layer="both">Übereinander</button>' +
            '<button type="button" class="zhaw-ann-layer-btn' + (layer === 'solution' ? ' active' : '') + '" data-zhaw-normalized="1" data-ann-layer="solution">Nur Lösung</button>' +
            '<button type="button" class="zhaw-ann-layer-btn' + (layer === 'user' ? ' active' : '') + '" data-zhaw-normalized="1" data-ann-layer="user">Nur Meine</button>' +
          '</div>'
        : '';

      var legendExtra = opts.legendHtml ? '<span class="zhaw-ann-legend-extra">' + opts.legendHtml + '</span>' : '';
      var legendHtml = checked
        ? '<div class="zhaw-ann-legend">' +
            '<span class="zhaw-ann-leg-item"><span class="zhaw-ann-leg-chip leg-user"></span>Deine Markierung</span>' +
            '<span class="zhaw-ann-leg-item"><span class="zhaw-ann-leg-chip leg-sol"></span>Lösung (' + totalSolCount + ')</span>' +
            '<span class="zhaw-ann-leg-item"><span class="zhaw-ann-leg-chip leg-overlap"></span>Übereinander (' + overlapCount + ' Treffer)</span>' +
            legendExtra +
          '</div>'
        : '';

      var sectionsHtml = sections.map(function (sec, idx) {
        var secAnns = userAnns.filter(function (a) { return a.secIdx === idx; });
        var rendered = buildSectionHtml(sec.plainText || '', secAnns, sec.solutions || [], {
          showUser: showUser,
          showSol: showSol
        });
        var headingHtml = sec.heading ? '<div class="zhaw-ann-sec-head">' + escHtml(sec.heading) + '</div>' : '';
        return headingHtml + '<div class="zhaw-ann-sec" data-sec-idx="' + idx + '">' + rendered + '</div>';
      }).join('');

      var notesListHtml = '';
      if (userAnns.length > 0) {
        var sorted = userAnns.slice().sort(function (a, b) {
          if (a.secIdx !== b.secIdx) return a.secIdx - b.secIdx;
          return a.start - b.start;
        });
        var itemsHtml = sorted.map(function (a) {
          var secObj = sections[a.secIdx];
          var secTitle = secObj && secObj.heading ? secObj.heading : '';
          var matchedLabels = [];
          if (checked && secObj && Array.isArray(secObj.solutions)) {
            for (var si = 0; si < secObj.solutions.length; si++) {
              var sol = secObj.solutions[si];
              if (overlaps(a.start, a.end, sol.start, sol.end) && sol.label) {
                if (matchedLabels.indexOf(sol.label) === -1) matchedLabels.push(sol.label);
              }
            }
          }
          var colObj = COLORS.filter(function (c) { return c.id === a.color; })[0] || COLORS[0];
          var matchBadge = checked
            ? (matchedLabels.length
                ? '<span class="zhaw-ann-match-badge ok">✓ Lösung: ' + escHtml(matchedLabels.join(', ')) + '</span>'
                : '<span class="zhaw-ann-match-badge neutral">Eigene Markierung</span>')
            : '';
          return (
            '<div class="zhaw-ann-note-row">' +
              '<span class="zhaw-ann-note-dot" style="background:' + colObj.dot + '"></span>' +
              '<div class="zhaw-ann-note-main">' +
                '<div class="zhaw-ann-note-quote">«' + escHtml(truncateText(a.text, 90)) + '»' +
                  (secTitle ? ' <span class="zhaw-ann-note-sec">(' + escHtml(secTitle) + ')</span>' : '') +
                  ' ' + matchBadge +
                '</div>' +
                (a.comment ? '<div class="zhaw-ann-note-body">💬 ' + escHtml(a.comment) + '</div>' : '') +
              '</div>' +
              '<div class="zhaw-ann-note-actions">' +
                '<button type="button" class="zhaw-ann-mini-btn" data-zhaw-normalized="1" data-ann-edit="' + escHtml(a.id) + '" title="Kommentar bearbeiten">✏️</button>' +
                '<button type="button" class="zhaw-ann-mini-btn del" data-zhaw-normalized="1" data-ann-del="' + escHtml(a.id) + '" title="Markierung löschen">✕</button>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        notesListHtml =
          '<div class="zhaw-ann-notes-box">' +
            '<button type="button" class="zhaw-ann-notes-head" data-zhaw-normalized="1" data-ann-toggle-list="1">' +
              '<span>📝 Deine Markierungen &amp; Kommentare (' + userAnns.length + ')</span>' +
              '<span>' + (listCollapsed ? '▼' : '▲') + '</span>' +
            '</button>' +
            (listCollapsed ? '' : '<div class="zhaw-ann-notes-body">' + itemsHtml + '</div>') +
          '</div>';
      }

      return (
        '<div class="zhaw-ann-wrap" data-zhaw-ann-root="' + escHtml(key) + '" data-ann-mod="' + escHtml(modId) + '" data-ann-case="' + escHtml(caseId) + '" data-ann-checked="' + (checked ? '1' : '0') + '">' +
          '<div class="zhaw-ann-bar">' +
            '<div class="zhaw-ann-bar-left">' +
              '<div class="zhaw-ann-swatches">' + colorBtns + '</div>' +
              '<span class="zhaw-ann-hint">Text markieren zum Hervorheben &amp; Kommentieren</span>' +
            '</div>' +
            '<div class="zhaw-ann-bar-right">' +
              layerHtml +
              (userAnns.length > 0
                ? '<button type="button" class="zhaw-ann-clear-btn' + (clearArmed ? ' armed' : '') + '" data-zhaw-normalized="1" data-ann-clear="1">' +
                    (clearArmed ? 'Wirklich löschen?' : '↺ Löschen (' + userAnns.length + ')') +
                  '</button>'
                : '') +
            '</div>' +
          '</div>' +
          legendHtml +
          '<div class="zhaw-ann-body">' + sectionsHtml + '</div>' +
          notesListHtml +
        '</div>'
      );
    }

    // Singleton floating popover for creating / editing highlights & comments
    var popEl = null;
    var popState = null;

    function closePopover() {
      if (popEl) {
        popEl.style.display = 'none';
      }
      popState = null;
    }

    function ensurePopover() {
      if (popEl && document.body.contains(popEl)) return popEl;
      popEl = document.createElement('div');
      popEl.className = 'zhaw-ann-pop';
      popEl.setAttribute('data-ann-ignore', '1');
      popEl.style.display = 'none';
      document.body.appendChild(popEl);

      document.addEventListener('mousedown', function (e) {
        if (!popEl || popEl.style.display === 'none') return;
        if (popEl.contains(e.target)) return;
        closePopover();
      }, true);

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && popEl && popEl.style.display !== 'none') {
          closePopover();
        }
      });

      return popEl;
    }

    function positionPopover(rect) {
      var pop = ensurePopover();
      pop.style.display = 'block';
      pop.style.visibility = 'hidden';
      var vw = window.innerWidth || 1024;
      var vh = window.innerHeight || 768;
      var pw = Math.min(340, vw - 20);
      pop.style.width = pw + 'px';
      var ph = pop.offsetHeight || 190;

      var left = (rect ? rect.left : vw / 2 - pw / 2);
      left = Math.max(10, Math.min(vw - pw - 10, left));

      var top = rect ? rect.bottom + 8 : vh / 2 - ph / 2;
      if (top + ph > vh - 10 && rect && rect.top - ph - 8 > 10) {
        top = rect.top - ph - 8;
      }
      top = Math.max(10, Math.min(vh - ph - 10, top));

      pop.style.left = Math.round(left) + 'px';
      pop.style.top = Math.round(top) + 'px';
      pop.style.visibility = 'visible';
    }

    function openPopover(cfg) {
      popState = cfg;
      var pop = ensurePopover();
      var chosenColor = cfg.color || activeColor;

      var swatches = COLORS.map(function (c) {
        return (
          '<button type="button" class="zhaw-ann-swatch' + (c.id === chosenColor ? ' active' : '') +
          '" data-zhaw-normalized="1" data-pop-color="' + c.id + '" title="' + c.label + '">' +
          '<span style="background:' + c.dot + '"></span></button>'
        );
      }).join('');

      pop.innerHTML =
        '<div class="zhaw-ann-pop-head">' +
          '<span class="zhaw-ann-pop-title">' + (cfg.editId ? 'Markierung bearbeiten' : 'Stelle markieren &amp; kommentieren') + '</span>' +
          '<div class="zhaw-ann-swatches">' + swatches + '</div>' +
        '</div>' +
        '<div class="zhaw-ann-pop-quote">«' + escHtml(truncateText(cfg.text, 100)) + '»</div>' +
        '<textarea class="zhaw-ann-pop-input" rows="2" placeholder="Kommentar oder Begründung dazuschreiben (optional)...">' +
          escHtml(cfg.comment || '') +
        '</textarea>' +
        '<div class="zhaw-ann-pop-actions">' +
          (cfg.editId
            ? '<button type="button" class="zhaw-ann-pop-btn danger" data-zhaw-normalized="1" data-pop-del="1">Löschen</button>'
            : '<span></span>') +
          '<div class="zhaw-ann-pop-right">' +
            '<button type="button" class="zhaw-ann-pop-btn" data-zhaw-normalized="1" data-pop-cancel="1">Abbrechen</button>' +
            '<button type="button" class="zhaw-ann-pop-btn primary" data-zhaw-normalized="1" data-pop-save="1">Speichern</button>' +
          '</div>' +
        '</div>';

      positionPopover(cfg.rect);

      var ta = pop.querySelector('.zhaw-ann-pop-input');
      if (ta) {
        ta.focus();
        ta.setSelectionRange(ta.value.length, ta.value.length);
        ta.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' && !ev.shiftKey) {
            ev.preventDefault();
            commitPopover();
          }
        });
      }

      pop.querySelectorAll('[data-pop-color]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          chosenColor = btn.getAttribute('data-pop-color') || 'yellow';
          popState.color = chosenColor;
          activeColor = chosenColor;
          try { window.localStorage.setItem(COLOR_KEY, activeColor); } catch (e) {}
          pop.querySelectorAll('[data-pop-color]').forEach(function (b) {
            b.classList.toggle('active', b === btn);
          });
        });
      });

      var cancelBtn = pop.querySelector('[data-pop-cancel]');
      if (cancelBtn) cancelBtn.addEventListener('click', closePopover);

      var saveBtn = pop.querySelector('[data-pop-save]');
      if (saveBtn) saveBtn.addEventListener('click', commitPopover);

      var delBtn = pop.querySelector('[data-pop-del]');
      if (delBtn) {
        delBtn.addEventListener('click', function () {
          if (!popState || !popState.editId) return;
          var list = getAnns(popState.modId, popState.caseId).filter(function (a) {
            return a.id !== popState.editId;
          });
          setAnns(popState.modId, popState.caseId, list);
          var key = stateKey(popState.modId, popState.caseId);
          closePopover();
          if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
        });
      }
    }

    function commitPopover() {
      if (!popState || !popEl) return;
      var ta = popEl.querySelector('.zhaw-ann-pop-input');
      var comment = ta ? ta.value.trim() : '';
      var color = popState.color || activeColor;
      var list = getAnns(popState.modId, popState.caseId).slice();

      if (popState.editId) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].id === popState.editId) {
            list[i] = Object.assign({}, list[i], { color: color, comment: comment });
            break;
          }
        }
      } else {
        list.push({
          id: 'a_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          secIdx: popState.secIdx,
          start: popState.start,
          end: popState.end,
          text: popState.text,
          color: color,
          comment: comment
        });
      }

      setAnns(popState.modId, popState.caseId, list);
      var key = stateKey(popState.modId, popState.caseId);
      try {
        var sel = window.getSelection();
        if (sel) sel.removeAllRanges();
      } catch (e) {}
      closePopover();
      if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
    }

    function isIgnoredNode(node, stopEl) {
      var cur = node && node.nodeType === 3 ? node.parentNode : node;
      while (cur && cur !== stopEl && cur !== document.body) {
        if (cur.getAttribute && cur.getAttribute('data-ann-ignore') === '1') return true;
        cur = cur.parentNode;
      }
      return false;
    }

    function getOffsetsInSection(secEl, range) {
      var walker = document.createTreeWalker(secEl, NodeFilter.SHOW_TEXT, null);
      var offset = 0;
      var start = -1;
      var end = -1;
      var node;
      while ((node = walker.nextNode())) {
        if (isIgnoredNode(node, secEl)) continue;
        var textLen = node.nodeValue ? node.nodeValue.length : 0;
        if (node === range.startContainer) {
          start = offset + Math.min(textLen, Math.max(0, range.startOffset));
        }
        if (node === range.endContainer) {
          end = offset + Math.min(textLen, Math.max(0, range.endOffset));
        }
        offset += textLen;
      }
      // Handle element-container boundary edge cases
      if (start === -1 || end === -1) {
        var preRange = document.createRange();
        preRange.selectNodeContents(secEl);
        preRange.setEnd(range.startContainer, range.startOffset);
        var tmp1 = preRange.cloneContents();
        tmp1.querySelectorAll('[data-ann-ignore="1"]').forEach(function (el) { el.remove(); });
        start = (tmp1.textContent || '').length;

        var preRange2 = document.createRange();
        preRange2.selectNodeContents(secEl);
        preRange2.setEnd(range.endContainer, range.endOffset);
        var tmp2 = preRange2.cloneContents();
        tmp2.querySelectorAll('[data-ann-ignore="1"]').forEach(function (el) { el.remove(); });
        end = (tmp2.textContent || '').length;
      }
      if (end < start) {
        var swap = start;
        start = end;
        end = swap;
      }
      return { start: start, end: end };
    }

    function bind(container, rerenderFn) {
      if (!container) return;
      var roots = container.matches && container.matches('[data-zhaw-ann-root]')
        ? [container]
        : Array.prototype.slice.call(container.querySelectorAll('[data-zhaw-ann-root]'));

      roots.forEach(function (root) {
        var key = root.getAttribute('data-zhaw-ann-root');
        var modId = root.getAttribute('data-ann-mod');
        var caseId = root.getAttribute('data-ann-case');
        if (!key) return;
        rerenderMap[key] = rerenderFn;

        if (root.dataset.zhawAnnBound === '1') return;
        root.dataset.zhawAnnBound = '1';

        // Color swatch click
        root.querySelectorAll('[data-ann-color]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            activeColor = btn.getAttribute('data-ann-color') || 'yellow';
            try { window.localStorage.setItem(COLOR_KEY, activeColor); } catch (e) {}
            root.querySelectorAll('[data-ann-color]').forEach(function (b) {
              b.classList.toggle('active', b === btn);
            });
          });
        });

        // Layer switcher click
        root.querySelectorAll('[data-ann-layer]').forEach(function (btn) {
          btn.addEventListener('click', function () {
            var mode = btn.getAttribute('data-ann-layer') || 'both';
            setLayerMode(modId, caseId, mode);
            if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
          });
        });

        // Toggle notes list collapse
        var toggleListBtn = root.querySelector('[data-ann-toggle-list]');
        if (toggleListBtn) {
          toggleListBtn.addEventListener('click', function () {
            listCollapsedKeys[key] = !listCollapsedKeys[key];
            if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
          });
        }

        // Inline 2-click clear all
        var clearBtn = root.querySelector('[data-ann-clear]');
        if (clearBtn) {
          clearBtn.addEventListener('click', function () {
            var armed = Boolean(clearArmKeys[key] && Date.now() - clearArmKeys[key] < 5000);
            if (!armed) {
              clearArmKeys[key] = Date.now();
              if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
              return;
            }
            delete clearArmKeys[key];
            setAnns(modId, caseId, []);
            closePopover();
            if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
          });
        }

        // Delete individual annotation from notes list
        root.querySelectorAll('[data-ann-del]').forEach(function (btn) {
          btn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            var id = btn.getAttribute('data-ann-del');
            var list = getAnns(modId, caseId).filter(function (a) { return a.id !== id; });
            setAnns(modId, caseId, list);
            closePopover();
            if (typeof rerenderMap[key] === 'function') rerenderMap[key]();
          });
        });

        // Edit individual annotation from inline comment chip or notes list
        root.querySelectorAll('[data-ann-edit]').forEach(function (btn) {
          btn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            var id = btn.getAttribute('data-ann-edit');
            var found = getAnns(modId, caseId).filter(function (a) { return a.id === id; })[0];
            if (!found) return;
            openPopover({
              modId: modId,
              caseId: caseId,
              editId: found.id,
              secIdx: found.secIdx,
              start: found.start,
              end: found.end,
              text: found.text,
              color: found.color,
              comment: found.comment,
              rect: btn.getBoundingClientRect()
            });
          });
        });

        // Clicking an existing user highlight opens edit popover (only if no text is selected)
        root.querySelectorAll('[data-ann-uid]').forEach(function (markEl) {
          markEl.addEventListener('click', function (ev) {
            var sel = window.getSelection();
            if (sel && !sel.isCollapsed && sel.toString().trim().length > 0) return;
            ev.stopPropagation();
            var id = markEl.getAttribute('data-ann-uid');
            var found = getAnns(modId, caseId).filter(function (a) { return a.id === id; })[0];
            if (!found) return;
            openPopover({
              modId: modId,
              caseId: caseId,
              editId: found.id,
              secIdx: found.secIdx,
              start: found.start,
              end: found.end,
              text: found.text,
              color: found.color,
              comment: found.comment,
              rect: markEl.getBoundingClientRect()
            });
          });
        });

        // Text selection inside any section -> open annotation popover
        function handleSelectionEnd() {
          window.setTimeout(function () {
            var sel = window.getSelection();
            if (!sel || sel.isCollapsed || sel.rangeCount === 0) return;
            var range = sel.getRangeAt(0);
            if (!range || range.collapsed) return;

            var startNode = range.startContainer.nodeType === 3 ? range.startContainer.parentElement : range.startContainer;
            var endNode = range.endContainer.nodeType === 3 ? range.endContainer.parentElement : range.endContainer;
            if (!startNode || !endNode) return;
            var secA = startNode.closest ? startNode.closest('.zhaw-ann-sec') : null;
            var secB = endNode.closest ? endNode.closest('.zhaw-ann-sec') : null;
            if (!secA || secA !== secB || !root.contains(secA)) return;

            var secIdx = parseInt(secA.getAttribute('data-sec-idx') || '0', 10);
            var offsets = getOffsetsInSection(secA, range);
            var sections = lastSectionsMap[key] || [];
            var plain = (sections[secIdx] && sections[secIdx].plainText) || '';
            var start = Math.max(0, Math.min(plain.length, offsets.start));
            var end = Math.max(0, Math.min(plain.length, offsets.end));

            // Trim leading/trailing whitespace from selection range
            while (start < end && /\s/.test(plain.charAt(start))) start++;
            while (end > start && /\s/.test(plain.charAt(end - 1))) end--;

            var selectedText = plain.slice(start, end);
            if (!selectedText || selectedText.length < 2) return;

            openPopover({
              modId: modId,
              caseId: caseId,
              editId: null,
              secIdx: secIdx,
              start: start,
              end: end,
              text: selectedText,
              color: activeColor,
              comment: '',
              rect: range.getBoundingClientRect()
            });
          }, 15);
        }

        root.querySelectorAll('.zhaw-ann-sec').forEach(function (secEl) {
          secEl.addEventListener('mouseup', handleSelectionEnd);
          secEl.addEventListener('touchend', handleSelectionEnd);
        });
      });
    }

    window.zhawCaseAnnotator = {
      render: render,
      bind: bind,
      parseBracketClues: parseBracketClues,
      fromSegments: fromSegments,
      fromQuotes: fromQuotes,
      buildSectionHtml: buildSectionHtml,
      getAnns: getAnns,
      setAnns: setAnns
    };
  })();

  // =========================================================================
  // SHARED SMART LÜCKENTEXT (CLOZE) ENGINE FOR ALL 6 MODULES
  // =========================================================================
  (function initZhawCloze() {
    var NEG_WORDS = { kein: 1, keine: 1, keinen: 1, keiner: 1, keines: 1, keinem: 1, nicht: 1, ohne: 1 };
    var FILLER_WORDS = {
      ausreichend: 1, ausreichende: 1, ausreichenden: 1, ausreichender: 1,
      hinreichend: 1, hinreichende: 1, hinreichenden: 1,
      eindeutig: 1, eindeutige: 1, eindeutigen: 1,
      klar: 1, klare: 1, klaren: 1,
      genuegend: 1, genuegende: 1,
      der: 1, die: 1, das: 1, des: 1, dem: 1, den: 1,
      ein: 1, eine: 1, einen: 1, einer: 1, eines: 1, einem: 1,
      und: 1, oder: 1, sowie: 1, mit: 1, bei: 1, von: 1, vom: 1, zu: 1, zum: 1, zur: 1,
      in: 1, im: 1, an: 1, am: 1, auf: 1, fuer: 1, ueber: 1, durch: 1, als: 1, wie: 1, bis: 1
    };

    function escHtml(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    function isWordChar(ch) {
      return /[A-Za-zÀ-ÖØ-öø-ÿ0-9]/.test(ch);
    }

    function normDe(s) {
      return String(s == null ? '' : s)
        .toLowerCase()
        .replace(/ä/g, 'ae')
        .replace(/ö/g, 'oe')
        .replace(/ü/g, 'ue')
        .replace(/ß/g, 'ss');
    }

    function normKey(s) {
      return normDe(s).replace(/[^a-z0-9]+/g, ' ').trim();
    }

    function levenshtein(a, b) {
      if (a === b) return 0;
      if (!a.length) return b.length;
      if (!b.length) return a.length;
      var prev = [];
      for (var j = 0; j <= b.length; j++) prev[j] = j;
      for (var i = 1; i <= a.length; i++) {
        var cur = [i];
        for (var k = 1; k <= b.length; k++) {
          var cost = a.charAt(i - 1) === b.charAt(k - 1) ? 0 : 1;
          cur[k] = Math.min(cur[k - 1] + 1, prev[k] + 1, prev[k - 1] + cost);
        }
        prev = cur;
      }
      return prev[b.length];
    }

    function buildNormMap(text) {
      var chars = [];
      var origStart = [];
      var origEnd = [];
      var lastSpace = true;
      for (var i = 0; i < text.length; i++) {
        var ch = text.charAt(i);
        var low = ch.toLowerCase();
        var rep = null;
        if (low === 'ä') rep = 'ae';
        else if (low === 'ö') rep = 'oe';
        else if (low === 'ü') rep = 'ue';
        else if (low === 'ß') rep = 'ss';
        else if (/[a-z0-9]/.test(low)) rep = low;
        if (rep) {
          for (var r = 0; r < rep.length; r++) {
            chars.push(rep.charAt(r));
            origStart.push(i);
            origEnd.push(i + 1);
          }
          lastSpace = false;
        } else if (!lastSpace) {
          chars.push(' ');
          origStart.push(i);
          origEnd.push(i + 1);
          lastSpace = true;
        }
      }
      while (chars.length && chars[chars.length - 1] === ' ') {
        chars.pop();
        origStart.pop();
        origEnd.pop();
      }
      return {
        normStr: chars.join(''),
        origStart: origStart,
        origEnd: origEnd
      };
    }

    function expandToWordBounds(text, start, end) {
      var s = Math.max(0, start);
      var e = Math.min(text.length, end);
      while (s > 0 && isWordChar(text.charAt(s - 1))) s--;
      while (e < text.length && isWordChar(text.charAt(e))) e++;
      return { start: s, end: e };
    }

    function overlapsAny(ranges, s, e) {
      for (var i = 0; i < ranges.length; i++) {
        if (s < ranges[i].end && e > ranges[i].start) return true;
      }
      return false;
    }

    function findAllNormOccurrences(normStr, needle, requireWholeWord) {
      var out = [];
      if (!needle) return out;
      var pos = 0;
      while (pos <= normStr.length - needle.length) {
        var idx = normStr.indexOf(needle, pos);
        if (idx === -1) break;
        var end = idx + needle.length;
        var atWordStart = idx === 0 || normStr.charAt(idx - 1) === ' ';
        var atWordEnd = end === normStr.length || normStr.charAt(end) === ' ';
        if (!requireWholeWord || (atWordStart && atWordEnd)) {
          out.push({ idx: idx, end: end, atWordStart: atWordStart, atWordEnd: atWordEnd });
        }
        pos = idx + 1;
      }
      out.sort(function (a, b) {
        if (a.atWordStart !== b.atWordStart) return a.atWordStart ? -1 : 1;
        return a.idx - b.idx;
      });
      return out;
    }

    function locateKeywordInText(text, normMap, kw, usedRanges) {
      var normStr = normMap.normStr;
      var origStart = normMap.origStart;
      var origEnd = normMap.origEnd;

      function tryNeedle(needle, requireWordStart) {
        var n = normKey(needle);
        if (!n || n.length < 2) return null;
        var hits = findAllNormOccurrences(normStr, n, false);
        for (var i = 0; i < hits.length; i++) {
          if (requireWordStart && !hits[i].atWordStart) continue;
          var rawS = origStart[hits[i].idx];
          var rawE = origEnd[hits[i].end - 1];
          var exp = expandToWordBounds(text, rawS, rawE);
          if (!overlapsAny(usedRanges, exp.start, exp.end)) {
            return exp;
          }
        }
        return null;
      }

      // Pass 1: direct match (full keyword, or slash-separated variants)
      var direct = tryNeedle(kw, false);
      if (direct) return direct;
      if (String(kw).indexOf('/') !== -1) {
        var parts = String(kw).split('/');
        for (var p = 0; p < parts.length; p++) {
          var sub = tryNeedle(parts[p], false);
          if (sub) return sub;
        }
      }

      // Pass 2: multi-word, numeric-phrase & negation phrase match
      // (e.g. "keine organische erklärung" -> "ohne ausreichende organische Erklärung",
      //       "2 hauptsymptome" -> "2 von 3 Hauptsymptomen",
      //       "2 episoden" -> "2 affektive Episoden",
      //       "7 stufen" -> "7-stufiges")
      var toks = normKey(kw).split(' ').filter(Boolean);
      if (toks.length >= 2) {
        var hasNeg = !!NEG_WORDS[toks[0]];
        var coreToks = hasNeg ? toks.slice(1) : toks;
        var contentToks = coreToks.filter(function (t) {
          return (t.length >= 3 || /^\d+$/.test(t)) && !FILLER_WORDS[t];
        });
        if (!contentToks.length) contentToks = coreToks;

        // 2a. Try matching core phrase directly, then pulling in preceding negation word if applicable
        var coreMatch = tryNeedle(coreToks.join(' '), false);
        if (!coreMatch && contentToks.length >= 2) {
          // 2b. Match first content token (or stem / exact digit) and check remaining content tokens within a tight clause window
          var firstTok = contentToks[0];
          var firstIsNum = /^\d+$/.test(firstTok);
          var firstStem = firstIsNum ? firstTok : (firstTok.length >= 6 ? firstTok.slice(0, firstTok.length - 2) : firstTok);
          var firstHits = findAllNormOccurrences(normStr, firstStem, firstIsNum);
          for (var fh = 0; fh < firstHits.length; fh++) {
            var anchorS = origStart[firstHits[fh].idx];
            var anchorE = origEnd[firstHits[fh].end - 1];
            var winEnd = Math.min(text.length, anchorE + 58);
            var clauseSlice = text.slice(anchorS, winEnd);
            var stopPunct = clauseSlice.search(/[.;!?]/);
            if (stopPunct !== -1) clauseSlice = clauseSlice.slice(0, stopPunct);
            var sliceMap = buildNormMap(clauseSlice);
            var maxLocalEnd = anchorE - anchorS;
            var allOk = true;
            for (var ct = 1; ct < contentToks.length; ct++) {
              var ctTok = contentToks[ct];
              var ctIsNum = /^\d+$/.test(ctTok);
              var ctStem = ctIsNum ? ctTok : (ctTok.length >= 6 ? ctTok.slice(0, ctTok.length - 2) : ctTok);
              var cHits = findAllNormOccurrences(sliceMap.normStr, ctStem, ctIsNum);
              if (!cHits.length) {
                allOk = false;
                break;
              }
              var cEnd = sliceMap.origEnd[cHits[0].end - 1];
              if (cEnd > maxLocalEnd) maxLocalEnd = cEnd;
            }
            if (allOk) {
              var cand = expandToWordBounds(text, anchorS, anchorS + maxLocalEnd);
              if (!overlapsAny(usedRanges, cand.start, cand.end)) {
                coreMatch = cand;
                break;
              }
            }
          }
        }

        if (coreMatch) {
          if (hasNeg) {
            var lookbackStart = Math.max(0, coreMatch.start - 32);
            var before = text.slice(lookbackStart, coreMatch.start);
            // Do not cross sentence/clause boundaries
            var boundaryIdx = Math.max(
              before.lastIndexOf('.'),
              before.lastIndexOf(';'),
              before.lastIndexOf(','),
              before.lastIndexOf(':')
            );
            var localBefore = boundaryIdx !== -1 ? before.slice(boundaryIdx + 1) : before;
            var negMatch = localBefore.match(/\b(ohne|kein(?:e|en|er|es|em)?|nicht)\b/i);
            if (negMatch && typeof negMatch.index === 'number') {
              var negAbsStart = lookbackStart + (boundaryIdx !== -1 ? boundaryIdx + 1 : 0) + negMatch.index;
              if (!overlapsAny(usedRanges, negAbsStart, coreMatch.end)) {
                return { start: negAbsStart, end: coreMatch.end };
              }
            }
          }
          return coreMatch;
        }
      }

      // Pass 3: German stem match & suspended-hyphen compound match for single words
      if (toks.length === 1 && toks[0].length >= 5) {
        var tok = toks[0];
        var minStem = Math.max(4, Math.min(tok.length - 1, Math.ceil(tok.length * 0.68)));
        for (var cut = tok.length - 1; cut >= minStem; cut--) {
          var stemHit = tryNeedle(tok.slice(0, cut), true);
          if (stemHit) return stemHit;
        }
        // Suspended hyphen (e.g. "aktionsphase" -> "Aktions-" in "Aktions- und Integrationsphase")
        if (tok.length >= 9) {
          for (var split = 5; split <= tok.length - 4; split++) {
            var head = tok.slice(0, split);
            var tail = tok.slice(split);
            var headHits = findAllNormOccurrences(normStr, head, true);
            for (var hh = 0; hh < headHits.length; hh++) {
              var hS = origStart[headHits[hh].idx];
              var hE = origEnd[headHits[hh].end - 1];
              if (text.charAt(hE) === '-') {
                var afterHyphen = normKey(text.slice(hE, Math.min(text.length, hE + 48)));
                if (afterHyphen.indexOf(tail) !== -1) {
                  var hExp = expandToWordBounds(text, hS, hE);
                  if (!overlapsAny(usedRanges, hExp.start, hExp.end)) {
                    return hExp;
                  }
                }
              }
            }
          }
        }
      }

      return null;
    }

    function extractFallbackNouns(text, maxCount) {
      var matches = [];
      var re = /\b[A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ]{4,}\b/g;
      var m;
      var seen = {};
      while ((m = re.exec(text)) !== null) {
        var word = m[0];
        var nk = normKey(word);
        if (FILLER_WORDS[nk] || seen[nk]) continue;
        seen[nk] = true;
        matches.push({ start: m.index, end: m.index + word.length, kw: word.toLowerCase(), answer: word });
      }
      matches.sort(function (a, b) { return b.answer.length - a.answer.length; });
      return matches.slice(0, maxCount || 3);
    }

    // Rich domain-specific semantic clue rules: explain WHAT is asked without leaking the word
    var SEMANTIC_CLUES = [
      // Zeitkriterien & exakte Zeitdauern
      [/\b10 minuten\b/, '⏱️ Zeitgrenze', 'AMDP-Zeitgrenze zwischen Merkfähigkeit (kurz) und Gedächtnis (lang)'],
      [/\b4 tage\b/, '⏱️ Zeitkriterium', 'Kurze Mindestdauer in Tagen (Typisch für Hypomanie)'],
      [/\b1 woche\b/, '⏱️ Zeitkriterium', 'Mindestdauer in Wochen (oder stationäre Aufnahme erforderlich)'],
      [/\b2 wochen\b/, '⏱️ Zeitkriterium', 'Wie viele Wochen müssen die Symptome mindestens anhalten?'],
      [/\b1 monat\b/, '⏱️ Zeitkriterium', 'Wie lange (in Monaten) muss die Symptomatik mindestens bestehen?'],
      [/\b3 monate\b/, '⏱️ Zeitkriterium', 'Mindestdauer in Monaten (Vierteljahr)'],
      [/\b6 monate\b/, '⏱️ Zeitkriterium', 'Mindestdauer in Monaten (ein halbes Jahr)'],
      [/\b2 jahre\b/, '⏱️ Zeitkriterium', 'Langzeit-Mindestdauer in Jahren für chronische Verläufe'],
      [/\b(tag|tage|tagen|woche|wochen|monat|monate|monaten|jahr|jahre|jahren|stund\w*|minut\w*|mindestdauer|zeitraum)\b/, '⏱️ Zeitkriterium', 'Gesuchte Zeitdauer bzw. Zeiteinheit für dieses Kriterium'],

      // Anzahl Haupt-/Zusatzsymptome & Episoden
      [/\b\d+\s+(von\s+\d+\s+)?hauptsymptom/, '🔢 Hauptsymptome', 'Wie viele der zentralen Hauptsymptome sind mindestens erforderlich?'],
      [/\b\d+\s+(von\s+\d+\s+)?(zusatzsymptom|nebensymptom)/, '🔢 Zusatzsymptome', 'Wie viele Zusatzsymptome müssen mindestens vorliegen?'],
      [/\b\d+\s*(\-|–|bis)\s*\d+\s+symptom/, '🔢 Gesamtsymptome', 'Wie viele Symptome insgesamt (Haupt- + Zusatzsymptome) sind gefordert?'],
      [/\b\d+\s+\w*\s*episod/, '🔢 Episodenanzahl', 'Wie viele Episoden müssen mindestens aufgetreten sein?'],
      [/\b\d+\s+(stuf|eben|well|phas|saeul|schritt)/, '🔢 Stufen / Ebenen', 'Wie viele Stufen, Ebenen oder Phasen umfasst dieses Modell?'],

      // Spezifische Ausschlüsse & Abgrenzungen
      [/\b(kein|keine|ohne)\b.*\borganisch\w*\b/, '🚫 Ausschluss', 'Medizinische Befunde reichen als körperliche Ursache nicht aus'],
      [/\b(kein|keine|ohne)\b.*\bvortaeusch\w*\b/, '🚫 Abgrenzung', 'Beschwerden werden nicht absichtlich hergestellt oder simuliert'],
      [/\b(kein|keine|ohne)\b.*\bpsychos\w*\b/, '🚫 Ausschluss', 'Schwere Realitätsverkennung (Wahn/Halluzinationen) darf hier nicht vorliegen'],
      [/\b(kein|keine|ohne)\b.*\beinbruch\b/, '🚫 Funktionsniveau', 'Massive Beeinträchtigung in Beruf oder Alltag fehlt hier ausdrücklich'],
      [/\b(kein|keine|ohne)\b.*\breiz\b/, '🚫 Wahrnehmung', 'Sinneseindruck entsteht, obwohl in der Aussenwelt kein Auslöser vorhanden ist'],
      [/\b(kein|keine|ohne)\b.*\bzusammenhang\b/, '🚫 Denkablauf', 'Antwort oder Gedankengang hat keinen logischen Bezug zum vorherigen Inhalt'],
      [/\b(kein|keine|ohne)\b.*\bgrund\b/, '🚫 Auslöser fehlt', 'Geschieht unvermittelt, ohne erkennbare äussere oder innere Ursache'],
      [/\b(kein|keine|ohne)\b.*\b(suizid|toetung)/, '🚫 Abgrenzung', 'Selbstschädigung erfolgt ausdrücklich ohne Todeswunsch'],
      [/\b(kein|keine|keinen|nicht|ohne|ausschluss\w*|vortaeusch\w*|unabhaeng\w*)\b/, '🚫 Ausschluss', 'Ausschlusskriterium: Was darf hier ausdrücklich nicht vorliegen?'],

      // Cluster & Diagnostik-Typen
      [/\bcluster\s*[abc]\b/, '📋 Cluster', 'Einordnung in eine der drei Persönlichkeitsstörungs-Gruppen (A, B oder C)'],
      [/\bfruehere?\s+manie\b/, '🔄 Vorgeschichte', 'Welche gegensätzliche Stimmungsepisode muss bereits früher aufgetreten sein?'],
      [/\berste\s+episode\b/, '⏱️ Verlauf', 'Verlaufsmerkmal: Erstmaliges Auftreten (im Unterschied zu wiederkehrend)'],
      [/\bbipolar\w*\b/, '🔄 Verlaufstyp', 'Störungstyp mit Wechsel zwischen depressiven und manischen/hypomanen Phasen'],
      [/\brezidivier\w*\b/, '🔄 Verlaufstyp', 'Verlaufsform mit wiederholtem Auftreten derselben Episodenart'],
      [/\bchronisch\w*|persistier\w*|anhaltend\w*|dauerhaft\w*\b/, '⏱️ Langzeitverlauf', 'Zeitmerkmal für einen über sehr lange Zeit bestehenden Zustand'],
      [/\bakut\w*|ploetzlich\w*\b/, '⏱️ Beginn', 'Zeitmerkmal für ein rasches, unvermitteltes Einsetzen'],
      [/\bremiss\w*|intervall\w*\b/, '⏱️ Verlauf', 'Phase zwischen zwei Episoden bzw. Abklingen der Beschwerden'],

      // Schweregrad & Art der Störung
      [/\b(leicht|mittelgradig|schwer|mild|subsyndrom)\w*\b/, '📊 Schweregrad', 'Abstufung, wie stark ausgeprägt die Episode bzw. Störung ist'],
      [/\bquantitativ\w*\b/, '📊 Art der Störung', 'Betrifft das Ausmass bzw. den Grad (mehr oder weniger stark ausgeprägt)'],
      [/\bqualitativ\w*\b/, '📊 Art der Störung', 'Betrifft die Beschaffenheit (inhaltlich verändert/getrübt statt nur mehr/weniger)'],
      [/\bsubjektiv\w*\b/, '👁️ Perspektive', 'Nur von der betroffenen Person selbst innerlich erlebt (nicht von aussen sichtbar)'],
      [/\bbeobachtbar\w*|objektiv\w*\b/, '👁️ Perspektive', 'Von aussen durch die untersuchende Person direkt feststellbar'],

      // Psychopathologie: Bewusstsein, Orientierung, Gedächtnis, Denken, Wahrnehmung, Ich
      [/\bwachheit\b/, '🧠 Bewusstsein', 'Zustand geistiger Munterkeit und voller Ansprechbarkeit'],
      [/\bvigilanz\b/, '🧠 Bewusstsein', 'Medizinischer Fachbegriff für das Ausmass der Wachheit bzw. Weckbarkeit'],
      [/\bbenommen\w*\b/, '🧠 Bewusstsein', 'Leichteste Stufe verminderter Wachheit mit verlangsamtem Denken'],
      [/\b(somnolenz|schlaefrig\w*)\b/, '🧠 Bewusstsein', 'Ausgeprägte Schläfrigkeit, aus der die Person aber leicht weckbar ist'],
      [/\bsopor\b/, '🧠 Bewusstsein', 'Tiefer Schlafzustand, aus dem erst starke Reize kurzzeitig wecken'],
      [/\bkoma\b/, '🧠 Bewusstsein', 'Tiefste Stufe der Bewusstlosigkeit, überhaupt nicht mehr weckbar'],
      [/\b(klarheit|verwirrt\w*|unklar\w*|truebung)\b/, '🧠 Bewusstsein', 'Wie geordnet und klar Eindrücke und Zusammenhänge erfasst werden'],
      [/\b(einengung|tunnel\w*|fokussiert\w*)\b/, '🧠 Bewusstsein', 'Aufmerksamkeitsfeld zieht sich stark auf einen einzelnen Ausschnitt zusammen'],
      [/\b(datum|wochentag|jahreszeit|uhrzeit)\b/, '🧭 Orientierung', 'Bestandteil der zeitlichen Orientierung im AMDP-Befund'],
      [/\b(aufenthaltsort|ort|stadt|gebaeude|klinik)\b/, '🧭 Orientierung', 'Bestandteil der örtlichen Orientierung (wo man sich befindet)'],
      [/\b(autobiograf\w*|geburtstag|alter|name)\b/, '🧭 Orientierung', 'Persönliche biografische Angabe zur Orientierung über die eigene Person'],
      [/\bkonkretismus|sprichwort\w*\b/, '🧠 Auffassung', 'Wörtliches statt übertragenes Verstehen von bildhaften Redewendungen'],
      [/\b(aufmerksamkeit|ausdauer|konzentrat\w*)\b/, '🧠 Kognition', 'Fähigkeit, geistig über längere Zeit bei einer Sache zu bleiben'],
      [/\b(amnesie|luecken|speichern|abrufen|merken|behalten|zeitgitter|raumorientierung)\b/, '🧠 Gedächtnis', 'Funktion des Einprägens, Speicherns oder Abrufens von Erinnerungen'],
      [/\b(konfabulat\w*|einfaelle|erfunden|fuellen)\b/, '🧠 Gedächtnis', 'Erinnerungslücken werden unbewusst mit wechselnden Einfällen überbrückt'],
      [/\b(paramnes\w*|deja|jamais|verfaelschung|erinnerungstaeuschung)\b/, '🧠 Gedächtnis', 'Inhaltliche Verzerrung oder Täuschung von Erinnerungen'],
      [/\b(flashback\w*|intrusion\w*)\b/, '🧠 Wiedererleben', 'Plötzliches, unwillkürliches Aufblitzen belastender Erinnerungsbilder'],
      [/\b(gebremst|zaeh|schleppend|langsam|tempo|sprechtempo|blockiert)\b/, '🧠 Denktempo', 'Verlangsamter oder zäh empfundener Fluss von Gedanken bzw. Sprache'],
      [/\b(nebensaechlich|wesentlich|weitschweifig|detail)\b/, '🧠 Denkabgrenzung', 'Unterscheidung zwischen Kernthema und unwichtigen Nebensächlichkeiten'],
      [/\b(haften|persever\w*|wiederhol\w*|verhaftet|umfang)\b/, '🧠 Denkflexibilität', 'Festkleben an denselben Worten oder stark begrenzten Themen'],
      [/\b(ergebnislos|kreisen|gruebel\w*|sorgen)\b/, '🧠 Grübeln', 'Immer wiederkehrendes, zu keiner Lösung kommendes Gedankenkreisen'],
      [/\b(ideenflucht|hoelzchen|stoeckchen|sprunghaft|druck)\b/, '🧠 Denkfluss', 'Überfülle oder rasches Wegspringen von Gedanken ohne klares Ziel'],
      [/\b(abbruch|abreissen|gesperrt|faden)\b/, '🧠 Denkfluss', 'Plötzliches, unerklärliches Abreissen eines zuvor flüssigen Gedankens'],
      [/\b(inkohaer\w*|zerfahren\w*|bruchstueck\w*|wortsalat|unverstaendlich\w*)\b/, '🧠 Sprachlogik', 'Sätze verlieren jeden nachvollziehbaren inneren Zusammenhang'],
      [/\b(neologism\w*|wortneubildung\w*|neuschoepfung\w*|unkonventionell)\b/, '🧠 Sprache', 'Neu erfundene Wörter oder ganz eigenwillige Wortbedeutungen'],
      [/\b(ueberzeugung|unverrueckbar|korrigierbar|wahn\w*|bizarr|intrige)\b/, '🧠 Realitätsprüfung', 'Realitätsferne, nicht korrigierbare Fehlannahme trotz Gegenbeweisen'],
      [/\b(halluzin\w*|stimmen|kommentier\w*|dialogisier\w*|trugwahrnehm\w*)\b/, '👁️ Wahrnehmung', 'Trugwahrnehmung ohne entsprechenden äusseren Reiz'],
      [/\b(illusion\w*|fehlinterpret\w*)\b/, '👁️ Wahrnehmung', 'Verfälschtes Deuten eines tatsächlich vorhandenen äusseren Reizes'],
      [/\b(derealisat\w*|depersonalisat\w*|unwirklich\w*|entfremd\w*|dissoziat\w*)\b/, '🧩 Entfremdung', 'Umwelt oder eigene Person wirken fremd, unwirklich oder abgetrennt'],
      [/\b(fremd|von aussen|gemacht|gesteuert|eingebung|entzug|ausbreitung)\b/, '🧩 Ich-Grenzen', 'Erleben, dass eigene Gedanken/Handlungen von aussen beeinflusst oder gelenkt werden'],
      [/\b(zwang\w*|aufdrang|aufdraeng\w*|unsinnig|repetitiv|kompulsion|obsession)\b/, '🔁 Zwang', 'Wiederkehrender, als unvernünftig erlebter Gedanke oder Handlungsdrang'],
      [/\b(widerstand)\b/, '🛡️ Gegenkraft', 'Innere Abwehr, mit der sich die Person gegen einen Impuls oder Gedanken wehrt'],
      [/\b(vermeidung|vermeid\w*|flucht)\b/, '🏃 Bewältigung', 'Aktives Umgehen gefürchteter Reize, Orte oder Situationen'],
      [/\b(stupor|kataton\w*|starr\w*|mutis\w*)\b/, '🧬 Motorik', 'Extreme Bewegungs- oder Sprachhemmung bei erhaltenem Bewusstsein'],
      [/\b(antrieb\w*|initiative|energie|kraft|erschoepf\w*|mued\w*)\b/, '⚡ Antrieb', 'Inneres Aktivitäts- und Energieniveau zum Anpacken von Handlungen'],
      [/\b(drang|impuls\w*)\b/, '⚡ Impuls', 'Starker innerer Druck, sofort einem Handlungsimpuls nachzugeben'],

      // Affekte, Emotionen & Somatik
      [/\b(stimmung\w*|depress\w*|manisch\w*|hypoman\w*|euphor\w*|traurig\w*|freud\w*)\b/, '❤️ Stimmung', 'Grundlegende emotionale Tönung (gedrückt, gehoben oder freudlos)'],
      [/\b(affekt\w*|gefuehl\w*|emotion\w*|ambival\w*|parathym\w*|labil\w*)\b/, '❤️ Affekt', 'Aktuelle Gefühlsregung, deren Beweglichkeit oder Stimmigkeit'],
      [/\b(angst\w*|aengst\w*|panik\w*|phob\w*|furcht|befuerchtung\w*)\b/, '❤️ Angst', 'Intensives Bedrohungs- oder Furchterleben'],
      [/\b(schuld\w*|scham|hoffnung\w*|verzweifl\w*|hilflos\w*|leer\w*)\b/, '❤️ Gefühlsinhalt', 'Belastendes emotionales Erleben (z. B. Wertlosigkeit, Ohnmacht, Ausweglosigkeit)'],
      [/\b(gereizt\w*|wut|aggressiv\w*|feindselig\w*|misstrau\w*|argwohn|eifersucht)\b/, '❤️ Ärger / Misstrauen', 'Abwehrende, angreifende oder misstrauisch-angespannte Haltung'],
      [/\b(anspannung|spannung\w*|stress|erregung|hyperarousal|unruh\w*|zitter\w*)\b/, '⚡ Erregung', 'Innerer Druckzustand oder körperlich-nervöse Überaktivierung'],
      [/\b(organsystem\w*|organ\w*|koerper\w*|somat\w*|vegetat\w*|physiolog\w*)\b/, '🧬 Körperlich', 'Physische Funktionsbereiche oder unwillkürliche Körperreaktionen'],
      [/\b(schlaf\w*|appetit\w*|gewicht\w*|libido|schmerz\w*|herz\w*|atem\w*|schwindel|erbrech\w*|bmi)\b/, '🧬 Vegetativ', 'Körpernahe Grundfunktion bzw. leibliche Beschwerde'],
      [/\b(substanz\w*|alkohol\w*|drogen\w*|entzug\w*|toleranz|intoxik\w*)\b/, '🧪 Substanz', 'Bezug zu psychoaktiven Stoffen (Konsum, Gewöhnung oder Absetzen)'],
      [/\b(suizid\w*|selbstverletz\w*|selbstbeschaedig\w*|ritzen)\b/, '⚠️ Selbstgefährdung', 'Gegen das eigene Leben oder den eigenen Körper gerichtetes Verhalten'],

      // KVT / Lernpsychologie / SORKC
      [/\b(internal\w*)\b/, '↕️ Quelle (innen)', 'Herkunft aus dem Inneren der Person (Gedanken, Gefühle, Körperzustand)'],
      [/\b(external\w*)\b/, '↕️ Quelle (aussen)', 'Herkunft aus der äusseren Umgebung oder dem Verhalten anderer'],
      [/\b(kurzfrist\w*|unmittelbar\w*)\b/, '⏱️ Zeitperspektive', 'Wirkung tritt direkt und sofort nach dem Verhalten ein'],
      [/\b(langfrist\w*)\b/, '⏱️ Zeitperspektive', 'Spätfolge, die erst über längere Zeit hinweg entsteht'],
      [/\b(positiv\w*)\b/, '↕️ Vorzeichen', 'Hinzufügen eines Reizes (oder angenehme Bewertung)'],
      [/\b(negativ\w*)\b/, '↕️ Vorzeichen', 'Wegfall/Entfernen eines Reizes (oder unangenehme Bewertung)'],
      [/\b(verstaerk\w*)\b/, '🛠️ Lernprinzip', 'Konsequenz, die die Häufigkeit eines Verhaltens erhöht'],
      [/\b(bestraf\w*)\b/, '🛠️ Lernprinzip', 'Konsequenz, die die Auftretenswahrscheinlichkeit eines Verhaltens senkt'],
      [/\b(loesch\w*)\b/, '🛠️ Lernprinzip', 'Verhalten nimmt ab, weil die bisherige Verstärkung ausbleibt'],
      [/\b(entfern\w*|wegfall\w*)\b/, '↕️ Mechanismus', 'Ein Reiz wird weggenommen oder beendet'],
      [/\b(zunehm\w*|zunahm\w*|steig\w*|erhoeh\w*|gesteig\w*)\b/, '↕️ Richtung', 'Etwas nimmt zu, wird häufiger oder stärker'],
      [/\b(abnahm\w*|abnehm\w*|sink\w*|vermind\w*|reduzier\w*|verarmt\w*)\b/, '↕️ Richtung', 'Etwas nimmt ab, wird schwächer oder seltener'],
      [/\b(ausloes\w*)\b/, '⚙️ Faktor', 'Reiz oder Ereignis, das eine Reaktion in Gang setzt'],
      [/\b(aufrechterhalt\w*)\b/, '⚙️ Faktor', 'Mechanismus, der dafür sorgt, dass ein Problem bestehen bleibt'],
      [/\b(konsequenz\w*|funktional\w*|funktion\w*)\b/, '⚙️ SORKC-Ebene', 'Nachfolgende Wirkung bzw. Zweck eines Verhaltens'],
      [/\b(kontingenz\w*|regelhaft\w*)\b/, '⚙️ Zusammenhang', 'Verlässliche, gesetzmässige Kopplung zwischen Verhalten und Folge'],
      [/\b(exposit\w*|konfront\w*|habituat\w*|desensibil\w*)\b/, '🛠️ KVT-Technik', 'Gezielte Annäherung an angstauslösende Reize zur Gewöhnung'],
      [/\b(sokrat\w*|umstruktur\w*|kognitiv\w*|schema\w*|grundannahm\w*)\b/, '🛠️ Kognitive Ebene', 'Zentrale Überzeugungsmuster oder deren gezielte Überprüfung'],
      [/\b(akzeptanz|achtsam\w*|skill\w*|validier\w*)\b/, '🛠️ 3. Welle', 'Wertfreies Annehmen, Präsenz im Moment oder konkrete Regulationsfertigkeit'],
      [/\b(stimulus\w*|selbstmanagement|psychoeduk\w*|modelllern\w*|shaping|chaining|token|rollenspiel)\b/, '🛠️ Intervention', 'Spezifische verhaltenstherapeutische Methode oder Übung'],

      // Psychodynamik / FREUDdle
      [/\b(konflikt\w*)\b/, '🧩 Psychodynamik', 'Innerseelischer Gegensatz zwischen widerstreitenden Wünschen, Geboten oder Ängsten'],
      [/\b(abwehr\w*|verdraeng\w*|projektion\w*|spalt\w*|regress\w*|fixier\w*|kompromiss\w*|sublimier\w*|rationalisier\w*)\b/, '🧩 Abwehr', 'Unbewusster Schutzmechanismus des Ichs gegen belastende Gefühle oder Konflikte'],
      [/\b(unbewusst\w*)\b/, '🧩 Topik', 'Psychischer Bereich ausserhalb der bewussten Zugänglichkeit'],
      [/\b(vorbewusst\w*)\b/, '🧩 Topik', 'Inhalte, die nicht gerade im Fokus stehen, aber leicht erinnerbar sind'],
      [/\b(bewusst\w*)\b/, '🧩 Topik', 'Psychischer Bereich, der aktuell klar wahrgenommen und reflektiert wird'],
      [/\b(uebertragung\w*)\b/, '🛠️ Beziehung', 'Frühere Beziehungsmuster werden unbewusst auf die Therapeut:in übertragen'],
      [/\b(gegenuebertragung\w*)\b/, '🛠️ Beziehung', 'Gefühle und Resonanzen, die in der Therapeut:in ausgelöst werden'],
      [/\b(deut\w*)\b/, '🛠️ PSA-Technik', 'Intervention, die unbewusste Zusammenhänge behutsam in Worte fasst'],
      [/\b(abstinenz|neutralit\w*|setting|grundregel|assoziat\w*)\b/, '🛠️ Rahmen / Regel', 'Zentrale methodische oder organisatorische Regel im psychoanalytischen Verfahren'],
      [/\b(hypnose|kathars\w*|abreagier\w*)\b/, '🕰️ Frühphase', 'Frühe Behandlungsmethode zur Lösung abgespaltener Affekte (vor der freien Assoziation)'],
      [/\b(mentalisier\w*)\b/, '🧩 Struktur', 'Fähigkeit, eigene und fremde innere Zustände (Gefühle, Absichten) nachzuvollziehen'],
      [/\b(traumarbeit|verdichtung|verschiebung|symbol\w*|manifest\w*|latent\w*)\b/, '🌙 Traumlehre', 'Mechanismus oder Ebene der psychoanalytischen Traumdeutung'],
      [/\b(oral\w*|anal\w*|phallisch\w*|latenz\w*|genital\w*|oedip\w*)\b/, '🔄 Entwicklungsphase', 'Psychosexuelle Entwicklungsstufe nach Freud'],
      [/\b(kindheit\w*|fruehkind\w*|biograf\w*)\b/, '🕰️ Biografie', 'Frühe Lebensphase bzw. prägende Erfahrungen der Vergangenheit'],
      [/\b(metapsycholog\w*|naturwissenschaft\w*|neurophysiolog\w*|kausal\w*)\b/, '🔬 Wissenschaftstheorie', 'Wissenschaftstheoretische Einordnung oder Erklärungsansatz der Psychoanalyse'],
      [/\b(trieb\w*|es|ich|ueber ich|objekt\w*|bindung\w*|struktur\w*)\b/, '🧩 Instanz / Modell', 'Grundbaustein der psychodynamischen Persönlichkeits- oder Beziehungstheorie'],

      // Humanistisch / HUMANdle
      [/\b(empath\w*)\b/, '🛠️ Basisvariable', 'Einfühlendes Verstehen der inneren Erlebenswelt des Gegenübers'],
      [/\b(kongruenz\w*)\b/, '🛠️ Basisvariable', 'Echtheit und Stimmigkeit zwischen innerem Erleben und äusserem Auftreten'],
      [/\b(wertschaetz\w*)\b/, '🛠️ Basisvariable', 'Bedingungsfreie, wohlwollende Annahme der Person'],
      [/\b(als ob)\b/, '🛠️ Empathie-Grenze', 'Wichtige Qualität beim Mitfühlen: sich hineinversetzen, ohne die eigene Grenze zu verlieren'],
      [/\b(inkongruenz\w*)\b/, '⚙️ Störungsmodell', 'Spannungszustand durch Widerspruch zwischen Selbstbild und tatsächlicher Erfahrung'],
      [/\b(aktualisier\w*)\b/, '⚙️ Menschenbild', 'Angeborene Wachstumstendenz zur Entfaltung eigener Potenziale'],
      [/\b(menschenbild\w*|haltung\w*)\b/, '🧭 Grundhaltung', 'Grundlegende Sicht auf den Menschen bzw. innere therapeutische Einstellung'],
      [/\b(heterogen\w*|homogen\w*|vielfalt|einheitlich\w*)\b/, '📊 Vielfalt', 'Wie stark sich Strömungen oder Merkmale voneinander unterscheiden bzw. gleichen'],
      [/\b(autonomie|selbstbestimm\w*)\b/, '🧭 Grundbedürfnis', 'Bedürfnis nach Eigenständigkeit, Wahlfreiheit und Selbstbestimmung'],
      [/\b(selbstwert\w*|wert\w*)\b/, '🧭 Grundbedürfnis', 'Bedürfnis nach Anerkennung, eigener Bedeutsamkeit und Wertgefühl'],
      [/\b(kontrolle|orientier\w*)\b/, '🧭 Grundbedürfnis', 'Bedürfnis nach Übersicht, Vorhersagbarkeit und Einflussmöglichkeit'],
      [/\b(verbalisier\w*|spiegel\w*|fokus|dialog|machtverzicht)\b/, '🛠️ Humanist. Praxis', 'Gesprächs- oder Haltungsprinzip der humanistischen Psychotherapie'],
      [/\b(dodo|pap s|effektstaerk\w*|metaanalys\w*|wirksamkeit\w*|evidenz\w*)\b/, '📈 Empirie', 'Empirischer Forschungsbefund, Studie oder Wirksamkeitskennwert'],

      // Systemisch / SYSTEMdle
      [/\b(autopoies\w*|selbsterzeug\w*)\b/, '⚙️ Systemtheorie', 'Prinzip der eigenständigen Selbsterzeugung und Selbsterhaltung lebender Systeme'],
      [/\b(homoeostas\w*|gleichgewicht)\b/, '⚙️ Systemtheorie', 'Tendenz eines Systems, einen bestehenden Zustand stabil zu halten'],
      [/\b(kybernetik|steuermann\w*|rueckkoppl\w*)\b/, '⚙️ Systemtheorie', 'Lehre von Steuerung, Regelung und Rückmeldeschleifen'],
      [/\b(zirkul\w*|wechselwirk\w*)\b/, '⚙️ Systemprinzip', 'Wechselseitige Beeinflussung statt einseitiger Ursache-Wirkung-Kette'],
      [/\b(ursache\w*)\b/, '↔️ Kausalität', 'Auslösender Grund am Anfang einer linearen Erklärungskette'],
      [/\b(wirkung\w*)\b/, '↔️ Kausalität', 'Ergebnis oder Folge, die auf einen Auslöser zurückgeführt wird'],
      [/\b(viabilit\w*|konstruktiv\w*)\b/, '⚙️ Erkenntnis', 'Leitidee: Nicht «absolut wahr», sondern im Kontext «brauchbar/gangbar»'],
      [/\b(grenz\w*|subsystem\w*|umwelt\w*|netzwerk\w*)\b/, '⚙️ Systemstruktur', 'Struktureller Baustein, wie Bereiche innerhalb und ausserhalb eines Systems geordnet sind'],
      [/\b(hypothes\w*|reframing|wunderfrag\w*|genogramm|skulptur\w*|joining|paradox\w*|ressourc\w*)\b/, '🛠️ Syst. Methode', 'Typische systemische Fragetechnik, Intervention oder Arbeitsweise'],

      // Personen & Jahreszahlen
      [/\b(18\d\d|19\d\d|20\d\d)\b/, '📅 Jahreszahl', 'Historische Jahreszahl bzw. zeitliche Einordnung'],
      [/\b(freud|rogers|perls|beck|ellis|bandura|pavlov|skinner|linehan|hayes|grawe|kanfer|watzlawick|luhmann|maturana|varela|minuchin|selvini|shazer|bateson|klein|winnicott|bowlby|kohut|kernberg|jung|adler|breuer|gendlin|greenberg|yalom|frankl|moreno|kriz|wampold|strauss|meichenbaum|young|kabat|segal|watson|thorndike|wolpe|seligman|fischer|riedesser|anna|charcot|bleuler|kraepelin|jaspers|schneider)\b/, '👤 Person', 'Name einer prägenden Autorin, eines Begründers oder einer Fallperson'],

      // Häufige allgemeine Begriffe mit präziser Umschreibung
      [/\bmultiple\w*\b/, '🔢 Vielzahl', 'Eigenschaft dafür, dass viele verschiedene Beschwerden gleichzeitig auftreten'],
      [/\bwechselnd\w*\b/, '🔄 Dynamik', 'Eigenschaft dafür, dass Beschwerden sich laufend verändern oder verlagern'],
      [/\bstabil\w*|instabil\w*\b/, '🔄 Beständigkeit', 'Wie gleichmässig oder schwankend ein Zustand über die Zeit bleibt'],
      [/\bgleichzeitig\w*\b/, '⏱️ Zeitbezug', 'Zwei Vorgänge laufen parallel im selben Moment ab'],
      [/\bspontan\w*\b/, '⚡ Auslösung', 'Entsteht von selbst ohne erkennbaren äusseren Anstoss'],
      [/\b(uebertrieben\w*|unangemessen\w*)\b/, '📊 Bewertung', 'Wird im Verhältnis zum Anlass als deutlich zu stark eingeschätzt'],
      [/\b(beziehung\w*|buendnis|allianz|sozial\w*|eltern|andere|umfeld|person\w*)\b/, '🤝 Soziales', 'Zwischenmenschliche Verbindung, Bezugspersonen oder soziales Umfeld'],
      [/\b(alltag\w*|beruf\w*)\b/, '🏠 Alltag', 'Konkrete Auswirkungen auf die tägliche Lebensführung oder Arbeit'],
      [/\b(gedank\w*|denken|kognit\w*)\b/, '🧠 Gedanklich', 'Mentale Ebene: innere Vorstellungen, Bewertungen oder Denkprozess'],
      [/\b(handlung\w*|verhalten\w*|motor\w*|bewegung\w*|gestik|ausdruck)\b/, '🏃 Verhalten', 'Äusserlich sichtbare Aktivität, Motorik oder Ausdrucksform'],
      [/\b(verstehen|bedeutung\w*|zusammenhang\w*|sinn\w*|erfassen)\b/, '💡 Sinn-Ebene', 'Geistiges Erfassen von Bedeutung, Logik oder Verknüpfungen'],
      [/\b(situation\w*|kontext\w*)\b/, '📍 Kontext', 'Konkreter äusserer Rahmen oder aktuelle Begebenheit'],
      [/\b(erfahrung\w*|erleben|selbst\w*|identitaet\w*)\b/, '🪞 Erleben', 'Persönliches inneres Erleben, Selbstbild oder gemachte Erfahrung'],
      [/\b(real\w*|realitaet\w*|falsch\w*|taeusch\w*)\b/, '🔍 Wirklichkeit', 'Bezug zu den objektiven Tatsachen (echt vs. verzerrt)'],
      [/\b(kritik\w*|einsicht\w*|urteil\w*)\b/, '🔍 Einschätzung', 'Fähigkeit zur realistischen Prüfung bzw. Anerkennung der Lage'],
      [/\b(anpassung\w*|flexib\w*)\b/, '🔄 Anpassung', 'Fähigkeit, sich auf veränderte Anforderungen einzustellen'],
      [/\b(vertrauen\w*)\b/, '🤝 Sicherheit', 'Gefühl, sich auf sich selbst oder andere verlassen zu können'],
      [/\b(zukunft\w*)\b/, '⏱️ Perspektive', 'Blick nach vorn (Erwartungen oder Perspektive)'],
      [/\b(therapietheor\w*|stoerungstheor\w*)\b/, '📚 Theorieebene', 'Übergeordneter theoretischer Rahmen zu Entstehung oder Behandlung von Problemen'],
      [/\b(symptom\w*|krank\w*|stoerung\w*)\b/, '🩺 Klinisch', 'Bezeichnung für Krankheitszeichen oder klinische Beeinträchtigung'],
      [/\b(psychisch\w*|seelisch\w*)\b/, '🧠 Seelisch', 'Betrifft die seelische Ebene (im Gegensatz zum rein Körperlichen)'],
      [/\b(prozess\w*|entwicklung\w*|phase\w*)\b/, '🔄 Ablauf', 'Dynamischer Verlauf oder Entwicklungsabschnitt über Zeit'],
      [/\b(ziel\w*|motiv\w*|beduerfnis\w*)\b/, '🎯 Ausrichtung', 'Innerer Beweggrund oder angestrebter Endzustand'],
      [/\b(modell\w*|theor\w*|prinzip\w*|regel\w*|faktor\w*|element\w*|ebene\w*|struktur\w*)\b/, '⚙️ Konzept', 'Theoretischer Baustein, Grundsatz oder Ordnungsprinzip'],
      [/\b(unangenehm\w*|belastend\w*|leid\w*)\b/, '❤️ Qualität', 'Wird emotional als belastend, schmerzhaft oder aversiv erlebt']
    ];

    function sanitizeClueLeak(clue, answer, kw) {
      var ansWords = normKey(answer).split(' ').filter(function (w) { return w.length >= 5; });
      var kwWords = normKey(kw).split(' ').filter(function (w) { return w.length >= 5; });
      var forbidden = ansWords.concat(kwWords);
      var clueNormTokens = normKey(clue).split(' ');
      for (var i = 0; i < forbidden.length; i++) {
        if (clueNormTokens.indexOf(forbidden[i]) !== -1) return false;
      }
      return true;
    }

    function buildContextClue(answer, kw, beforeText, afterText, sectionLabel, inText) {
      var trimmed = String(answer || '').trim();
      var lower = trimmed.toLowerCase();
      var words = trimmed.split(/\s+/).filter(Boolean);
      var wCount = words.length;
      var bef = normKey(String(beforeText || '').slice(-38));
      var aft = normKey(String(afterText || '').slice(0, 38));

      // German case-based POS detection ONLY for real inline sentence text (extra keywords are stored lowercase)
      var isInlineAdj = inText && wCount === 1 && /^[a-zäöü]/.test(trimmed) && /(bar|lich|haft|ig|isch|los|voll|end|nd|sam|iv|ell|al|er|en|e)$/.test(lower);
      var isInlineVerb = inText && wCount === 1 && /^[a-zäöü]/.test(trimmed) && /(en|ern|eln)$/.test(lower);
      var isExtraNoun = !inText && wCount === 1 && /(ung|heit|keit|taet|tät|ion|ik|ie|schaft|ismus|theorie|modell|ebene|ebenen|bild|analyse|therapie|stoerung|störung|regel|phase|stufe|prozess|prinzip|system|faktor|kriterium|kriterien|technik|methode|form|art|begriff|zustand|bereich)$/.test(lower);
      var isExtraAdj = !inText && wCount === 1 && !isExtraNoun && /(bar|lich|haft|ig|isch|los|voll|sam|iv|ell|al)$/.test(lower);

      if (/(^|\s)(ohne|kein|keine|keinen|nicht)$/.test(bef)) {
        return { shortLabel: '🚫 Ausschluss', tooltip: 'Was darf hier laut Definition ausdrücklich nicht vorliegen?' };
      }
      if (/(^|\s)(durch|mittels|per|anhand)$/.test(bef)) {
        return { shortLabel: '⚙️ Mittel / Weg', tooltip: 'Wodurch wird das Beschriebene ausgelöst, erreicht oder umgesetzt?' };
      }
      if (/(^|\s)(fuehrt zu|fuehren zu|bewirkt|ermoeglicht|dient|zur|zum)$/.test(bef)) {
        return { shortLabel: '🎯 Folge / Zweck', tooltip: 'Welche Wirkung, Folge oder welcher Zweck entsteht hier?' };
      }
      if (/(^|\s)(zwischen)$/.test(bef)) {
        return { shortLabel: '↔️ Verhältnis', tooltip: 'Welche Pole, Ebenen oder Beteiligten stehen hier im Verhältnis?' };
      }
      if (/(^|\s)(vs|statt|gegenueber|abgrenzung)$/.test(bef)) {
        return { shortLabel: '⚖️ Gegenpol', tooltip: 'Wovon wird das Konzept an dieser Stelle direkt abgegrenzt?' };
      }
      if (/(^|\s)(z b|wie|etwa|beispielsweise)$/.test(bef)) {
        return { shortLabel: '📌 Beispiel', tooltip: 'Welches konkrete Beispiel nennt die Definition an dieser Stelle?' };
      }
      if (/(^|\s)(als)$/.test(bef)) {
        return { shortLabel: '🏷️ Einordnung', tooltip: 'Als was wird dieses Phänomen hier charakterisiert oder erlebt?' };
      }
      if (/(^|\s)(mind|mindestens|ueber|seit)$/.test(bef)) {
        return { shortLabel: '🔢 Schwellenwert', tooltip: 'Welche Mindestanzahl, Grenze oder Zeitspanne ist hier gefordert?' };
      }
      if (/(^|\s)(in verschiedenen|in mehreren|auf verschiedenen)$/.test(bef)) {
        return { shortLabel: '📍 Bereiche', tooltip: 'In welchen konkreten Bereichen oder Ebenen tritt dies auf?' };
      }
      if (/^(wird|werden|ist|sind|kann|koennen|fuehrt|bewirkt|zeigt|bleibt)/.test(aft) && wCount === 1) {
        return { shortLabel: '🧩 Kernbegriff', tooltip: 'Welcher zentrale Begriff ist hier das handelnde bzw. beschriebene Thema?' };
      }
      if (wCount >= 2) {
        return {
          shortLabel: '🔑 ' + wCount + '-Wort-Begriff',
          tooltip: 'Formulierung aus ' + wCount + ' Wörtern, die dieses Merkmal präzise auf den Punkt bringt'
        };
      }
      if (isInlineVerb && !isInlineAdj) {
        return { shortLabel: '⚡ Vorgang', tooltip: 'Verb / Tätigkeit: Was geschieht oder wird in diesem Schritt getan?' };
      }
      if (isInlineAdj || isExtraAdj) {
        return { shortLabel: '✨ Eigenschaft', tooltip: 'Eigenschaftswort: Wie ist dieses Merkmal näher beschaffen?' };
      }
      if (!inText) {
        if (isExtraNoun) {
          return { shortLabel: '📚 Fachbegriff', tooltip: 'Zentraler theoretischer Fachbegriff aus der offenen Abfrage zu diesem Thema' };
        }
        return { shortLabel: '🔑 Kernbegriff', tooltip: 'Zusätzlicher Schlüsselbegriff aus der offenen Abfrage zu diesem Thema' };
      }
      if (sectionLabel && sanitizeClueLeak(sectionLabel, answer, kw)) {
        return { shortLabel: '🔑 ' + sectionLabel, tooltip: 'Zentrales Hauptwort im Abschnitt «' + sectionLabel + '», das den Kernpunkt benennt' };
      }
      return { shortLabel: '🔑 Kernbegriff', tooltip: 'Zentrales Hauptwort, das diesen Aspekt der Definition auf den Punkt bringt' };
    }

    function classifyHint(kw, answer, beforeText, afterText, sectionLabel, inText) {
      var nk = normKey(kw);
      var na = normKey(answer);
      var combined = (nk + ' ' + na).trim();
      var aft = normKey(String(afterText || '').slice(0, 40));
      var sec = normKey(sectionLabel || '');
      var hasNum = /\b\d+\b/.test(combined);
      var isYear = /\b(18\d\d|19\d\d|20\d\d)\b/.test(combined);

      // Context-coupled numeric checks (e.g. "2" before "Hauptsymptomen" or "Wochen")
      if (hasNum && !isYear) {
        if (/^hauptsymptom/.test(aft)) {
          return { shortLabel: '🔢 Hauptsymptome', tooltip: 'Wie viele der zentralen Hauptsymptome sind mindestens erforderlich?' };
        }
        if (/^(zusatz|neben)/.test(aft)) {
          return { shortLabel: '🔢 Zusatzsymptome', tooltip: 'Wie viele Zusatzsymptome müssen mindestens vorliegen?' };
        }
        if (/^(tag|woche|monat|jahr|stund|minut)/.test(aft) || sec === 'zeitkriterium') {
          return { shortLabel: '⏱️ Zeitkriterium', tooltip: 'Welche Mindestdauer bzw. welcher Zeitraum ist hier gefordert?' };
        }
      }

      // Check dedicated semantic rules first (making sure the clue does not leak the answer word)
      for (var i = 0; i < SEMANTIC_CLUES.length; i++) {
        if (SEMANTIC_CLUES[i][0].test(combined)) {
          var candTip = SEMANTIC_CLUES[i][2];
          if (sanitizeClueLeak(candTip, answer, kw)) {
            return { shortLabel: SEMANTIC_CLUES[i][1], tooltip: candTip };
          }
        }
      }

      // Fallback: rich grammatical + surrounding-clause context clue
      return buildContextClue(answer, kw, beforeText, afterText, sectionLabel, inText);
    }

    function deduplicateItemHints(blanks) {
      var usedFinal = {};
      for (var i = 0; i < blanks.length; i++) {
        var b = blanks[i];
        var base = b.tooltip || '';
        if (!usedFinal[base]) {
          usedFinal[base] = true;
          continue;
        }
        var words = String(b.answer || '').trim().split(/\s+/).filter(Boolean);
        var candidates = [];
        if (words.length >= 2) {
          candidates.push(base + ' (' + words.length + '-Wort-Ausdruck)');
        }
        if (b.inText && /^[a-zäöü]/.test(String(b.answer || '').trim())) {
          candidates.push(base + ' (Eigenschaft / Vorgang)');
        }
        if (b.sectionLabel && sanitizeClueLeak(b.sectionLabel, b.answer, b.kw)) {
          candidates.push(base + ' (Abschnitt: ' + b.sectionLabel + ')');
        }
        candidates.push(base + ' (weiterer Teilaspekt, Lücke ' + (b.idx + 1) + ')');

        var chosen = candidates[candidates.length - 1];
        for (var c = 0; c < candidates.length; c++) {
          if (!usedFinal[candidates[c]]) {
            chosen = candidates[c];
            break;
          }
        }
        b.tooltip = chosen;
        usedFinal[chosen] = true;
      }
    }

    /**
     * Build a Cloze specification from one string OR an array of paragraph objects [{ label?, text, optional? }]
     * and a list of keywords.
     * opts.includeExtras (default true; false in AMDPdle so free-text synonym helpers don't spawn extra blanks).
     */
    function build(textOrSections, keywords, opts) {
      var o = opts || {};
      var includeExtras = typeof o.includeExtras === 'boolean'
        ? o.includeExtras
        : (moduleId !== 'amdpdle');

      var rawSections = Array.isArray(textOrSections)
        ? textOrSections.filter(function (s) { return s && String(s.text || '').trim(); })
        : [{ label: '', text: String(textOrSections || '').trim(), optional: false }];

      // Preserve exact count of non-empty keywords
      var kwList = [];
      (Array.isArray(keywords) ? keywords : []).forEach(function (k) {
        var clean = String(k || '').trim();
        var nk = normKey(clean);
        if (!clean || !nk) return;
        kwList.push(clean);
      });

      // Match longer phrases first so multi-word keywords claim their full span before single words overlap them
      var orderedKws = kwList
        .map(function (kw, origOrder) { return { kw: kw, origOrder: origOrder, len: normKey(kw).length, matched: false }; })
        .sort(function (a, b) { return b.len - a.len || a.origOrder - b.origOrder; });

      var secData = rawSections.map(function (sec) {
        var txt = String(sec.text || '').trim();
        return {
          label: sec.label || '',
          text: txt,
          optional: !!sec.optional,
          normMap: buildNormMap(txt),
          used: [],
          hits: []
        };
      });

      orderedKws.forEach(function (entry) {
        for (var s = 0; s < secData.length; s++) {
          var found = locateKeywordInText(secData[s].text, secData[s].normMap, entry.kw, secData[s].used);
          if (found) {
            entry.matched = true;
            secData[s].used.push(found);
            secData[s].hits.push({
              start: found.start,
              end: found.end,
              kw: entry.kw,
              answer: secData[s].text.slice(found.start, found.end)
            });
            break;
          }
        }
      });

      // Keep required sections + any optional section that actually matched at least one keyword
      var activeSections = secData.filter(function (sd) {
        return !sd.optional || sd.hits.length > 0;
      });
      if (!activeSections.length && secData.length) {
        activeSections = [secData[0]];
      }

      var inlineCount = activeSections.reduce(function (acc, sd) { return acc + sd.hits.length; }, 0);
      // Fallback to extracted nouns only if zero blanks would otherwise exist
      if ((kwList.length === 0 || (!includeExtras && inlineCount === 0)) && activeSections.length) {
        var fallbacks = extractFallbackNouns(activeSections[0].text, 3);
        fallbacks.forEach(function (fb) {
          activeSections[0].hits.push(fb);
        });
      }

      // Build ordered inline blanks & paragraph segments in natural reading order
      var blanks = [];
      var paragraphs = activeSections.map(function (sd) {
        sd.hits.sort(function (a, b) { return a.start - b.start; });
        var segs = [];
        var cursor = 0;
        for (var i = 0; i < sd.hits.length; i++) {
          var h = sd.hits[i];
          if (h.start > cursor) {
            segs.push({ type: 'text', text: sd.text.slice(cursor, h.start) });
          }
          var idx = blanks.length;
          var beforeTxt = sd.text.slice(Math.max(0, h.start - 50), h.start);
          var afterTxt = sd.text.slice(h.end, Math.min(sd.text.length, h.end + 50));
          var hintInfo = classifyHint(h.kw, h.answer, beforeTxt, afterTxt, sd.label, true);
          var blankObj = {
            idx: idx,
            kw: h.kw,
            answer: h.answer,
            start: h.start,
            end: h.end,
            inText: true,
            sectionLabel: sd.label || '',
            shortLabel: hintInfo.shortLabel,
            tooltip: hintInfo.tooltip
          };
          blanks.push(blankObj);
          segs.push({ type: 'blank', blankIdx: idx });
          cursor = h.end;
        }
        if (cursor < sd.text.length) {
          segs.push({ type: 'text', text: sd.text.slice(cursor) });
        }
        return {
          label: sd.label,
          text: sd.text,
          segments: segs
        };
      });

      // Add remaining unmatched keywords as supplemental blanks when includeExtras is true
      var extraBlanks = [];
      if (includeExtras) {
        orderedKws
          .filter(function (entry) { return !entry.matched; })
          .sort(function (a, b) { return a.origOrder - b.origOrder; })
          .forEach(function (entry) {
            var idx = blanks.length;
            var hintInfo = classifyHint(entry.kw, entry.kw, '', '', '', false);
            var extraObj = {
              idx: idx,
              kw: entry.kw,
              answer: entry.kw,
              start: -1,
              end: -1,
              inText: false,
              sectionLabel: '',
              shortLabel: hintInfo.shortLabel,
              tooltip: hintInfo.tooltip
            };
            blanks.push(extraObj);
            extraBlanks.push(extraObj);
          });
      }

      deduplicateItemHints(blanks);

      return {
        blanks: blanks,
        extraBlanks: extraBlanks,
        paragraphs: paragraphs,
        total: blanks.length
      };
    }

    function tokenStemMatch(a, b) {
      if (a === b) return true;
      var minLen = Math.min(a.length, b.length);
      if (minLen >= 4) {
        var prefixLen = Math.max(4, minLen - 2);
        if (a.slice(0, prefixLen) === b.slice(0, prefixLen)) return true;
        if (a.indexOf(b) === 0 || b.indexOf(a) === 0) return true;
      }
      // Handle German ablaut stems (e.g. "zunehm" <-> "zunahme", "abnahm" <-> "abnehmen")
      if (minLen >= 5 && a.slice(0, 2) === b.slice(0, 2)) {
        var ca = a.replace(/[aeiou]/g, '');
        var cb = b.replace(/[aeiou]/g, '');
        if (Math.min(ca.length, cb.length) >= 4 && (ca === cb || ca.indexOf(cb) === 0 || cb.indexOf(ca) === 0)) {
          return true;
        }
      }
      var maxDist = minLen >= 9 ? 2 : minLen >= 5 ? 1 : 0;
      return maxDist > 0 && levenshtein(a, b) <= maxDist;
    }

    function isBlankMatch(userRaw, answerRaw, kwRaw) {
      var u = normKey(userRaw);
      if (!u) return false;
      var a = normKey(answerRaw);
      var k = normKey(kwRaw);

      if (u === a || (k && u === k)) return true;

      var uToks = u.split(' ').filter(Boolean);
      var aToks = a.split(' ').filter(Boolean);
      var kToks = k ? k.split(' ').filter(Boolean) : [];

      // Single-word comparison (allows stem / inflected / compound / minor typo match)
      if (uToks.length === 1 && (aToks.length === 1 || kToks.length === 1)) {
        var targets = [];
        if (aToks.length === 1) targets.push(aToks[0]);
        if (kToks.length === 1 && kToks[0] !== aToks[0]) targets.push(kToks[0]);
        for (var i = 0; i < targets.length; i++) {
          var t = targets[i];
          if (u === t) return true;
          if (t.length >= 4 && u.indexOf(t) !== -1) return true;
          if (u.length >= 3 && (t.indexOf(u) === 0 || u.indexOf(t) === 0)) {
            if (u.length >= Math.max(3, Math.floor(t.length * 0.6))) return true;
          }
          if (tokenStemMatch(u, t)) return true;
        }
      }

      // Open-mode parity: if keyword is a single stem >= 4 chars and user wrote a phrase containing that stem (same negation polarity)
      if (k && kToks.length === 1 && kToks[0].length >= 4 && !NEG_WORDS[kToks[0]]) {
        var uHasNegForSingle = uToks.some(function (t) { return !!NEG_WORDS[t]; });
        if (!uHasNegForSingle && uToks.some(function (uc) { return uc.indexOf(kToks[0]) !== -1 || tokenStemMatch(uc, kToks[0]); })) {
          return true;
        }
      }

      // Multi-word / negation-phrase comparison (e.g. "keine organische erklärung" vs "ohne ausreichende organische Erklärung")
      function matchAgainstPhrase(targetToks) {
        if (!targetToks.length) return false;
        var tHasNeg = targetToks.some(function (t) { return !!NEG_WORDS[t]; });
        var uHasNeg = uToks.some(function (t) { return !!NEG_WORDS[t]; });
        if (tHasNeg !== uHasNeg) return false;

        var tContent = targetToks.filter(function (t) { return !NEG_WORDS[t] && !FILLER_WORDS[t]; });
        var uContent = uToks.filter(function (t) { return !NEG_WORDS[t] && !FILLER_WORDS[t]; });
        if (!tContent.length) return tHasNeg && uHasNeg;
        if (!uContent.length) return false;

        return tContent.every(function (tc) {
          return uContent.some(function (uc) { return tokenStemMatch(uc, tc); });
        });
      }

      if (matchAgainstPhrase(aToks)) return true;
      if (kToks.length && matchAgainstPhrase(kToks)) return true;

      // Full-string typo tolerance for longer phrases
      if (u.length >= 6 && a.length >= 6 && levenshtein(u, a) <= (a.length >= 12 ? 2 : 1)) return true;
      if (k && u.length >= 6 && k.length >= 6 && levenshtein(u, k) <= (k.length >= 12 ? 2 : 1)) return true;

      return false;
    }

    function grade(spec, values) {
      var vals = Array.isArray(values) ? values : [];
      var perBlank = [];
      var hitLabels = [];
      var missLabels = [];
      var hits = 0;
      for (var i = 0; i < spec.blanks.length; i++) {
        var b = spec.blanks[i];
        var uv = String(vals[b.idx] || '').trim();
        var ok = isBlankMatch(uv, b.answer, b.kw);
        if (ok) {
          hits++;
          hitLabels.push(b.answer);
        } else {
          missLabels.push(b.answer);
        }
        perBlank.push({
          idx: b.idx,
          ok: ok,
          userVal: uv,
          expected: b.answer,
          kw: b.kw
        });
      }
      var total = spec.blanks.length;
      var ratio = total ? hits / total : 0;
      var pct = Math.round(ratio * 100);
      var suggested = ratio >= 0.65 ? 'sicher' : ratio >= 0.3 ? 'unsicher' : 'wiederholen';
      return {
        hits: hits,
        misses: total - hits,
        total: total,
        ratio: ratio,
        pct: pct,
        suggested: suggested,
        perBlank: perBlank,
        hitLabels: hitLabels,
        missLabels: missLabels
      };
    }

    function makeInitialHint(answer) {
      var words = String(answer || '').trim().split(/\s+/).filter(Boolean);
      if (!words.length) return '…';
      return words.map(function (w) { return w.charAt(0) + '…'; }).join(' ');
    }

    function render(spec, values, checked, res, opts) {
      var o = opts || {};
      var vals = Array.isArray(values) ? values : [];
      var showInitials = !!o.showInitials;
      var headBadge = checked && res
        ? '<span class="zhaw-cloze-meta ' + (res.ratio >= 0.65 ? 'ok' : res.ratio >= 0.3 ? 'warn' : 'bad') + '">Erkannt: ' + res.hits + '/' + res.total + ' (' + res.pct + '%)</span>'
        : '<span class="zhaw-cloze-meta">' + spec.total + (spec.total === 1 ? ' Lücke' : ' Lücken') + ' · 💡 = Tipp · Enter = weiter</span>';

      function renderBlankSlot(b) {
        var uv = String(vals[b.idx] || '');
        if (!checked) {
          var chW = Math.max(9, Math.min(32, b.answer.length + 2));
          var ph = showInitials ? makeInitialHint(b.answer) : (b.inText ? ('Lücke ' + (b.idx + 1)) : ('Begriff ' + (b.idx + 1)));
          var tipText = b.tooltip || 'Zentraler Begriff zu diesem Punkt der Definition';
          return (
            '<span class="zhaw-cloze-slot" data-cloze-slot="' + b.idx + '">' +
            '<input type="text" class="zhaw-cloze-inp" data-cloze-idx="' + b.idx + '"' +
            ' value="' + escHtml(uv) + '"' +
            ' placeholder="' + escHtml(ph) + '"' +
            ' style="width:' + chW + 'ch"' +
            ' autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"' +
            ' aria-label="Lücke ' + (b.idx + 1) + ' von ' + spec.total + '" />' +
            '<button type="button" class="zhaw-cloze-bulb" data-cloze-bulb="' + b.idx + '"' +
            ' aria-label="Tipp zu Lücke ' + (b.idx + 1) + ' anzeigen" aria-expanded="false" title="Tipp anzeigen">💡</button>' +
            '<span class="zhaw-cloze-tip" role="tooltip">' +
            '<span class="zhaw-cloze-tip-head">' + escHtml(b.shortLabel || '💡 Hinweis') + '</span>' +
            '<span class="zhaw-cloze-tip-txt">' + escHtml(tipText) + '</span>' +
            '<button type="button" class="zhaw-cloze-tip-x" aria-label="Tipp schliessen">×</button>' +
            '</span>' +
            '</span>'
          );
        }
        var pb = res && res.perBlank ? res.perBlank[b.idx] : null;
        if (pb && pb.ok) {
          return '<span class="zhaw-cloze-ok" title="' + (uv ? 'Deine Eingabe: ' + escHtml(uv) : 'Korrekt') + '">✓ ' + escHtml(b.answer) + '</span>';
        }
        return (
          '<span class="zhaw-cloze-bad" title="' + escHtml(b.tooltip || '') + '">' +
          (uv.trim() ? '<del>' + escHtml(uv.trim()) + '</del> → ' : '') +
          '<strong>' + escHtml(b.answer) + '</strong>' +
          '</span>'
        );
      }

      var bodyHtml = spec.paragraphs.map(function (p) {
        var line = p.segments.map(function (seg) {
          if (seg.type === 'text') return escHtml(seg.text);
          return renderBlankSlot(spec.blanks[seg.blankIdx]);
        }).join('');

        return (
          '<div class="zhaw-cloze-para">' +
          (p.label ? '<span class="zhaw-cloze-label">' + escHtml(p.label) + ':</span> ' : '') +
          line +
          '</div>'
        );
      }).join('');

      var extrasHtml = '';
      if (spec.extraBlanks && spec.extraBlanks.length > 0) {
        extrasHtml = (
          '<div class="zhaw-cloze-extras">' +
          '<div class="zhaw-cloze-extras-head">Weitere gesuchte Kernbegriffe / Kriterien (' + spec.extraBlanks.length + '):</div>' +
          '<div class="zhaw-cloze-extras-grid">' +
          spec.extraBlanks.map(function (b) {
            return (
              '<div class="zhaw-cloze-extra-item">' +
              '<span class="zhaw-cloze-extra-cat">' + escHtml(b.shortLabel || '🔑 Kernbegriff') + '</span>' +
              renderBlankSlot(b) +
              '</div>'
            );
          }).join('') +
          '</div>' +
          '</div>'
        );
      }

      return (
        '<div class="zhaw-cloze-box" data-zhaw-cloze-root="1">' +
        '<div class="zhaw-cloze-head">' +
        '<span class="zhaw-cloze-title">🧩 Lückentext ausfüllen</span>' +
        headBadge +
        '</div>' +
        '<div class="zhaw-cloze-body">' + bodyHtml + '</div>' +
        extrasHtml +
        '</div>'
      );
    }

    function positionTooltip(slot) {
      if (!slot) return;
      var tip = slot.querySelector('.zhaw-cloze-tip');
      if (!tip) return;
      slot.classList.remove('tip-align-left', 'tip-align-right');
      try {
        var box = slot.closest('.zhaw-cloze-box');
        var bounds = box ? box.getBoundingClientRect() : { left: 8, right: window.innerWidth - 8 };
        var slotRect = slot.getBoundingClientRect();
        var center = slotRect.left + slotRect.width / 2;
        var halfTip = Math.min(148, (tip.offsetWidth || 250) / 2);
        if (center - halfTip < Math.max(8, bounds.left + 4)) {
          slot.classList.add('tip-align-left');
        } else if (center + halfTip > Math.min(window.innerWidth - 8, bounds.right - 4)) {
          slot.classList.add('tip-align-right');
        }
      } catch (e) {}
    }

    function closeAllTips(scope) {
      var target = scope || document;
      var openSlots = target.querySelectorAll('.zhaw-cloze-slot.tip-open');
      for (var i = 0; i < openSlots.length; i++) {
        openSlots[i].classList.remove('tip-open');
        var btn = openSlots[i].querySelector('.zhaw-cloze-bulb');
        if (btn) btn.setAttribute('aria-expanded', 'false');
      }
    }

    var globalClozeDismissBound = false;
    function ensureGlobalTipDismiss() {
      if (globalClozeDismissBound) return;
      globalClozeDismissBound = true;
      document.addEventListener('click', function (ev) {
        if (ev.target && typeof ev.target.closest === 'function' && ev.target.closest('.zhaw-cloze-slot')) {
          return;
        }
        closeAllTips(document);
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape') closeAllTips(document);
      });
    }

    function bind(container, valuesArr, onChange, onSubmit, opts) {
      var o = opts || {};
      var root = (container && container.querySelector) ? (container.querySelector('[data-zhaw-cloze-root="1"]') || container) : null;
      if (!root) return;
      ensureGlobalTipDismiss();

      // Bind clickable lightbulb hint toggles (never auto-open on hover or focus!)
      var bulbs = Array.prototype.slice.call(root.querySelectorAll('button.zhaw-cloze-bulb'));
      bulbs.forEach(function (btn) {
        btn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          var slot = btn.closest('.zhaw-cloze-slot');
          if (!slot) return;
          var willOpen = !slot.classList.contains('tip-open');
          closeAllTips(root);
          if (willOpen) {
            slot.classList.add('tip-open');
            btn.setAttribute('aria-expanded', 'true');
            positionTooltip(slot);
          }
        });
      });

      var closeBtns = Array.prototype.slice.call(root.querySelectorAll('button.zhaw-cloze-tip-x'));
      closeBtns.forEach(function (xBtn) {
        xBtn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          closeAllTips(root);
        });
      });

      var inputs = Array.prototype.slice.call(root.querySelectorAll('input.zhaw-cloze-inp'));
      if (!inputs.length) return;
      inputs.forEach(function (inp, pos) {
        var idx = parseInt(inp.getAttribute('data-cloze-idx') || String(pos), 10);
        inp.addEventListener('input', function () {
          if (Array.isArray(valuesArr)) valuesArr[idx] = inp.value;
          if (typeof onChange === 'function') onChange(idx, inp.value);
        });
        inp.addEventListener('keydown', function (ev) {
          if (ev.key !== 'Enter') return;
          ev.preventDefault();
          closeAllTips(root);
          if (ev.ctrlKey || ev.metaKey || pos >= inputs.length - 1) {
            if (typeof onSubmit === 'function') onSubmit();
          } else {
            inputs[pos + 1].focus();
            if (typeof inputs[pos + 1].select === 'function') inputs[pos + 1].select();
          }
        });
      });
      if (o.autofocus && inputs[0] && document.activeElement !== inputs[0]) {
        try {
          var activeTag = document.activeElement ? document.activeElement.tagName : '';
          if (activeTag !== 'INPUT' && activeTag !== 'TEXTAREA') {
            inputs[0].focus();
          }
        } catch (e) {}
      }
    }

    window.zhawCloze = {
      build: build,
      grade: grade,
      render: render,
      bind: bind,
      normKey: normKey,
      classifyHint: classifyHint
    };
  })();

  // =====================================================================
  // 10. Universal Auto-Grow Textareas (Falllabore & Freitext-Kacheln)
  //     Textfelder und ihre Kacheln wachsen automatisch mit dem Text,
  //     damit man bei viel Text nicht innerhalb der Kachel scrollen muss.
  // =====================================================================
  (function initAutoGrowTextareas() {
    if (window.__zhawAutoGrowInit) return;
    window.__zhawAutoGrowInit = true;

    function getScrollAncestors(el) {
      var list = [];
      var cur = el ? el.parentElement : null;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        try {
          var cs = window.getComputedStyle(cur);
          var oy = cs ? cs.overflowY : '';
          if ((oy === 'auto' || oy === 'scroll') && cur.scrollHeight > cur.clientHeight) {
            list.push({ el: cur, top: cur.scrollTop });
          }
        } catch (e) {}
        cur = cur.parentElement;
      }
      return list;
    }

    function fitTextarea(ta) {
      if (!ta || ta.tagName !== 'TEXTAREA') return;
      if (ta.getAttribute('data-no-autogrow') === '1') return;
      // Skip hidden textareas so we never collapse them to 0px
      if (ta.offsetParent === null && ta.clientWidth === 0) return;

      var cs = null;
      try { cs = window.getComputedStyle(ta); } catch (e) {}
      var isBorderBox = !cs || cs.boxSizing === 'border-box';
      var borderY = isBorderBox && cs
        ? (parseFloat(cs.borderTopWidth) || 0) + (parseFloat(cs.borderBottomWidth) || 0)
        : 0;
      var minH = cs ? (parseFloat(cs.minHeight) || 0) : 0;

      var winX = window.scrollX || window.pageXOffset || 0;
      var winY = window.scrollY || window.pageYOffset || 0;
      var anc = getScrollAncestors(ta);

      ta.style.overflowY = 'hidden';
      ta.style.height = 'auto';
      var nextH = Math.ceil(Math.max(minH, ta.scrollHeight + borderY));
      if (nextH > 0) {
        ta.style.height = nextH + 'px';
      }

      for (var i = 0; i < anc.length; i++) {
        if (anc[i].el.scrollTop !== anc[i].top) anc[i].el.scrollTop = anc[i].top;
      }
      if ((window.scrollY || window.pageYOffset || 0) !== winY) {
        try { window.scrollTo(winX, winY); } catch (e) {}
      }
    }

    function fitAll(root) {
      var scope = (root && root.querySelectorAll) ? root : document;
      var list = scope.querySelectorAll('textarea');
      for (var i = 0; i < list.length; i++) {
        fitTextarea(list[i]);
      }
    }

    var rafId = 0;
    function scheduleFitAll() {
      if (rafId) return;
      rafId = (window.requestAnimationFrame || function (fn) { return setTimeout(fn, 16); })(function () {
        rafId = 0;
        fitAll(document);
      });
    }

    document.addEventListener('input', function (ev) {
      if (ev.target && ev.target.tagName === 'TEXTAREA') {
        fitTextarea(ev.target);
      }
    }, true);

    window.addEventListener('resize', scheduleFitAll, { passive: true });
    window.addEventListener('load', scheduleFitAll);

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', scheduleFitAll);
    } else {
      scheduleFitAll();
    }

    try {
      var mo = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          var m = mutations[i];
          if (m.addedNodes && m.addedNodes.length) {
            for (var j = 0; j < m.addedNodes.length; j++) {
              var n = m.addedNodes[j];
              if (n.nodeType === 1 && (n.tagName === 'TEXTAREA' || (n.querySelector && n.querySelector('textarea')))) {
                scheduleFitAll();
                return;
              }
            }
          }
        }
      });
      var startObserve = function () {
        if (document.body) {
          mo.observe(document.body, { childList: true, subtree: true });
          scheduleFitAll();
        }
      };
      if (document.body) startObserve();
      else document.addEventListener('DOMContentLoaded', startObserve);
    } catch (e) {}

    window.zhawAutoGrow = fitAll;
  })();

  // =====================================================================
  // 11. Global Enter-to-Weiter Shortcut (nach dem Prüfen in allen 6 Modulen)
  //     Sobald eine Aufgabe/Runde geprüft wurde und ein aktiver «Weiter»-
  //     Button sichtbar ist, löst die Enter-Taste diesen direkt aus.
  // =====================================================================
  (function initEnterToNext() {
    if (window.__zhawEnterToNextInit) return;
    window.__zhawEnterToNextInit = true;

    function isVisibleAndEnabled(el) {
      if (!el || !el.isConnected) return false;
      if (el.disabled || el.getAttribute('aria-disabled') === 'true') return false;
      var cs;
      try {
        cs = window.getComputedStyle(el);
      } catch (e) {
        return false;
      }
      if (!cs || cs.display === 'none' || cs.visibility === 'hidden' || cs.opacity === '0' || cs.pointerEvents === 'none') {
        return false;
      }
      var rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return false;
      // Walk ancestors to guard against hidden tab containers / opacity:0 parents
      var cur = el.parentElement;
      while (cur && cur !== document.body && cur !== document.documentElement) {
        try {
          var pcs = window.getComputedStyle(cur);
          if (pcs && (pcs.display === 'none' || pcs.visibility === 'hidden' || pcs.opacity === '0')) return false;
        } catch (e) {}
        cur = cur.parentElement;
      }
      return true;
    }

    function isOverlayOpen() {
      var overlays = document.querySelectorAll(
        '#cmodal.open, #confirm-modal:not(.hidden), .modal.open, .modal-bg.open, .zhaw-ann-pop, [role="dialog"], [aria-modal="true"]'
      );
      for (var i = 0; i < overlays.length; i++) {
        var ov = overlays[i];
        if (!ov || !ov.isConnected) continue;
        try {
          var cs = window.getComputedStyle(ov);
          if (cs && cs.display !== 'none' && cs.visibility !== 'hidden' && cs.opacity !== '0') {
            var r = ov.getBoundingClientRect();
            if (r.width > 0 && r.height > 0) return true;
          }
        } catch (e) {}
      }
      return false;
    }

    function isEditableElement(el) {
      if (!el || el.nodeType !== 1) return false;
      if (el.disabled || el.readOnly || el.getAttribute('aria-disabled') === 'true') return false;
      var tag = el.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
      if (tag === 'INPUT') {
        var t = (el.type || 'text').toLowerCase();
        if (t !== 'button' && t !== 'submit' && t !== 'reset') return true;
      }
      if (el.isContentEditable) return true;
      return false;
    }

    function matchesNextLabel(rawText) {
      var lower = String(rawText || '').replace(/\s+/g, ' ').trim().toLowerCase();
      if (!lower || lower.length > 80) return false;
      if (/^alle\s+\d+\s+fälle\s+abgeschlossen/i.test(lower)) return true;
      if (/überspringen|zurück|prüfen|auswerten|hinweis|tipp|originalquelle|neu mischen/i.test(lower)) {
        if (!/^(abschluss-)?auswertung(\s*(&|und)\s*sum-up)?\s*(anzeigen|abschliessen)/i.test(lower)) {
          return false;
        }
      }
      return (
        /^(nächste|nächstes|nächster|weiter)(\s+(frage|karte|duell|fall|aufgabe|vignette|konzept|begriff|symptom|diagnose|aussage|beispiel|wandelkarte|prüfungsfrage|6 paare|schule konstruieren))?(\s*(→|›|>))?(\s*\([^)]+\))?\s*(→|›|>)?$/i.test(lower) ||
        /^(weiter|nächste)\s*(\(enter\))?\s*(→|›|>)$/i.test(lower) ||
        /^neue\s+(runde|8\s+karten)\s*(→|›|>)$/i.test(lower) ||
        /^(abschluss-)?auswertung(\s*(&|und)\s*sum-up)?\s*(anzeigen|abschliessen)\s*(→|›|>|✓)?$/i.test(lower) ||
        /^(fall|falllabor)\s+abschliessen(\s*(&|und)\s*nächster\s+fall)?\s*(→|›|>|✓)?$/i.test(lower)
      );
    }

    function isInsideIgnoredZone(btn) {
      if (!btn || typeof btn.closest !== 'function') return false;
      return Boolean(
        btn.closest('.zhaw-task-nav, #cmodal, #confirm-modal, .modal, .modal-bg, .zhaw-ann-pop, [role="dialog"], [aria-modal="true"]')
      );
    }

    function findActiveNextButton() {
      if (!document.body) return null;
      // 1. Prefer explicitly classified post-check Weiter buttons
      var tagged = document.body.querySelectorAll('button[data-zhaw-role="next"], button.zhaw-ctrl-next');
      for (var i = 0; i < tagged.length; i++) {
        var b = tagged[i];
        if (!isInsideIgnoredZone(b) && isVisibleAndEnabled(b)) return b;
      }
      // 2. Fallback scan for freshly rendered Weiter buttons before MutationObserver normalization
      var allBtns = document.body.querySelectorAll('button');
      for (var j = 0; j < allBtns.length; j++) {
        var btn = allBtns[j];
        if (isInsideIgnoredZone(btn)) continue;
        if (!isVisibleAndEnabled(btn)) continue;
        if (matchesNextLabel(btn.textContent)) return btn;
      }
      return null;
    }

    function triggerNext() {
      if (isOverlayOpen()) return false;
      if (isEditableElement(document.activeElement)) return false;
      var nextBtn = findActiveNextButton();
      if (!nextBtn) return false;
      try {
        nextBtn.click();
        return true;
      } catch (e) {
        return false;
      }
    }

    // Capture phase runs BEFORE any input/document/window bubble listener:
    // - If user is typing in an active input/textarea (e.g. pressing Enter to submit),
    //   isEditableElement returns true AND no Weiter button exists yet -> event passes through normally.
    // - Once checked and Weiter is visible & enabled, Enter triggers Weiter exactly ONCE
    //   and stops propagation so module-specific Enter listeners (Sprint/Zeitkriterien/S-F-SF) never double-fire.
    window.addEventListener('keydown', function (e) {
      if (e.key !== 'Enter') return;
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (e.isComposing || e.repeat) return;
      if (isOverlayOpen()) return;
      if (isEditableElement(e.target) || isEditableElement(document.activeElement)) return;

      var nextBtn = findActiveNextButton();
      if (!nextBtn) return;

      e.preventDefault();
      e.stopPropagation();
      if (typeof e.stopImmediatePropagation === 'function') {
        e.stopImmediatePropagation();
      }
      try {
        nextBtn.click();
      } catch (err) {}
    }, true);

    window.zhawTriggerNextOnEnter = triggerNext;
  })();
})();
