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
  var isDuelMode = false;
  var duelSeedVal = 0;
  var duelRoomId = '';
  var duelSubMode = '';
  try {
    var initQs = new URLSearchParams(window.location.search);
    isPreviewMode = initQs.get('preview') === '1';
    isDuelMode = initQs.get('duel') === '1';
    if (isDuelMode) {
      duelSeedVal = (parseInt(initQs.get('duelSeed') || '424242', 10) || 424242) >>> 0;
      if (duelSeedVal === 0) duelSeedVal = 424242;
      duelRoomId = String(initQs.get('duelRoom') || '').slice(0, 64);
      duelSubMode = String(initQs.get('duelSubMode') || '')
        .replace(/[^a-zA-Z0-9_\-:]/g, '')
        .slice(0, 60);
      // Deterministic Mulberry32 PRNG so all duel players get identical question & option order
      var _mulberryState = duelSeedVal;
      window.zhawDuelSeed = duelSeedVal;
      window.zhawReseedDuelPrng = function (nextSeed) {
        var parsed = (parseInt(nextSeed, 10) || duelSeedVal || 424242) >>> 0;
        if (parsed === 0) parsed = 424242;
        _mulberryState = parsed;
        window.zhawDuelSeed = parsed;
      };
      Math.random = function () {
        _mulberryState = (_mulberryState + 0x6d2b79f5) >>> 0;
        var t = _mulberryState;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
      // Sandbox localStorage in Duel Mode so all players start from 100% identical state
      // without personal lastQuestionId/filter/mastery drift and without polluting solo progress
      try {
        var _duelMemStorage = Object.create(null);
        var _realLocalStorage = window.localStorage;
        var _origGetItem = Storage.prototype.getItem;
        var _origSetItem = Storage.prototype.setItem;
        var _origRemoveItem = Storage.prototype.removeItem;
        var _origClear = Storage.prototype.clear;
        var _origKey = Storage.prototype.key;
        Storage.prototype.getItem = function (k) {
          if (this === _realLocalStorage) {
            var ks = String(k);
            return Object.prototype.hasOwnProperty.call(_duelMemStorage, ks) ? _duelMemStorage[ks] : null;
          }
          return _origGetItem.call(this, k);
        };
        Storage.prototype.setItem = function (k, v) {
          if (this === _realLocalStorage) {
            _duelMemStorage[String(k)] = String(v);
            return;
          }
          return _origSetItem.call(this, k, v);
        };
        Storage.prototype.removeItem = function (k) {
          if (this === _realLocalStorage) {
            delete _duelMemStorage[String(k)];
            return;
          }
          return _origRemoveItem.call(this, k);
        };
        Storage.prototype.clear = function () {
          if (this === _realLocalStorage) {
            _duelMemStorage = Object.create(null);
            return;
          }
          return _origClear.call(this);
        };
        Storage.prototype.key = function (idx) {
          if (this === _realLocalStorage) {
            var keys = Object.keys(_duelMemStorage);
            return idx >= 0 && idx < keys.length ? keys[idx] : null;
          }
          return _origKey.call(this, idx);
        };
      } catch (e) {}

      if (document.documentElement) {
        document.documentElement.classList.add('zhaw-duel-mode');
      }
    }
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
    if (isPreviewMode || isDuelMode) return;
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
      if (isDuelMode) {
        store = {};
        return;
      }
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
      if (isPreviewMode || isDuelMode) return;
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

  // 1. Update-safe localStorage interception (getItem + setItem + duel sandbox) BEFORE module scripts run
  var duelMemStore = Object.create(null);
  try {
    var origGetItem = Storage.prototype.getItem;
    var origSetItem = Storage.prototype.setItem;
    var origRemoveItem = Storage.prototype.removeItem;

    Storage.prototype.getItem = function (key) {
      if (isDuelMode && this === window.localStorage) {
        return Object.prototype.hasOwnProperty.call(duelMemStore, key) ? duelMemStore[key] : null;
      }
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
      if (isDuelMode && this === window.localStorage) {
        duelMemStore[String(key)] = String(value == null ? '' : value);
        return;
      }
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

    Storage.prototype.removeItem = function (key) {
      if (isDuelMode && this === window.localStorage) {
        delete duelMemStore[String(key)];
        return;
      }
      return origRemoveItem.call(this, key);
    };
  } catch (e) {}

  // 2. Programmatic tab switching driven by Psychdle Hub's unified ZHAW Tab Strip
  function switchModuleTab(tabId, subIndex) {
    var target = tabId || DEFAULT_FIRST_TAB[moduleId];
    if (!target) return;
    if (isDuelMode && typeof window.zhawReseedDuelPrng === 'function') {
      window.zhawReseedDuelPrng(duelSeedVal);
    }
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
    } else if (data.type === 'PSYCHDLE_DEEP_NAV' && data.moduleId === moduleId && typeof data.tabId === 'string') {
      var deepSub = typeof data.subIndex === 'number' ? data.subIndex : null;
      applyDeepNavigation(data.tabId, deepSub, {
        item: data.item !== undefined ? data.item : null,
        subapp: typeof data.subapp === 'number' ? data.subapp : null,
        q: typeof data.q === 'number' ? data.q : null,
      });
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
          syncDeepState(true);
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
    themeLink.href = '/modules/zhaw-theme.css?v=45';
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
  var lastSortPoolSig = '';
  var lastSortPoolLockPx = 0;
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
            '.zhaw-task-nav-bar, .opt, .ex-opt, .choice-btn, .option-btn, .kprim-row, .kprim-list, .kp-btn, .kprim-btn, textarea, .code-prev, .lboard, .conn-board, .match-board, .dzone, [data-cz], [data-iz], [data-sz], .sort-buckets, [data-zhaw-sort-grid="1"], .pbar, .progress-bar, .zhaw-action-bar, .zhaw-game-source-bar, .ex-footer'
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
        var availStageH = Math.max(420, Math.round(vhPx - docTop - 14));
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
      if (nextIsSortStage) {
        var sortPool = nextStageCard.querySelector('.sort-pool, [data-zhaw-sort-pool="1"]');
        var sortGrid = nextStageCard.querySelector('.sort-buckets, [data-zhaw-sort-grid="1"]');
        if (sortPool && sortGrid) {
          var activeDeckBtn = nextStageCard.querySelector(
            '.tab.on, .deck-btn.active, .btn-primary[data-deck], .btn-accent, .btn.on, .subtab.on, .chip.on, .chip.active, .pill.active, .seg-btn.active'
          );
          var navLbl = nextStageCard.querySelector('.zhaw-task-nav-label');
          var modeOn = nextStageCard.querySelector('.zhaw-gt-tab.on');
          var poolRect = sortPool.getBoundingClientRect();
          var deckSig = [
            nextStageCard.id || '',
            navLbl ? String(navLbl.textContent || '').trim() : '',
            activeDeckBtn ? String(activeDeckBtn.textContent || '').trim().slice(0, 32) : '',
            modeOn ? String(modeOn.textContent || '').trim().slice(0, 24) : '',
            Math.round(poolRect.width / 16),
            Math.round(vhPx / 20),
          ].join('|');
          var poolItems = sortPool.querySelectorAll(
            '.sort-card, .sort-item, .dcard, [data-sc], [data-ic], [data-cc]'
          ).length;
          var placedItems = sortGrid.querySelectorAll(
            '.sort-card, .sort-item, .dcard, [data-sc], [data-ic], [data-cc]'
          ).length;
          var hasSortFeedback = Boolean(
            nextStageCard.querySelector('#sort-feedback:not(:empty), .fb-ok, .fb-warn')
          );
          if (deckSig !== lastSortPoolSig) {
            lastSortPoolSig = deckSig;
            lastSortPoolLockPx = 0;
            removeCssVarIfSet(sortPool, '--zhaw-pool-min-h');
          }
          if (poolItems > 0) {
            var stageHNum = parseInt(nextStageH, 10) || vhPx;
            var maxPoolH = Math.max(120, Math.round(stageHNum * 0.58));
            if (placedItems === 0 || lastSortPoolLockPx === 0) {
              removeCssVarIfSet(sortPool, '--zhaw-pool-min-h');
              var natH = Math.min(maxPoolH, Math.ceil(sortPool.scrollHeight));
              lastSortPoolLockPx = Math.max(42, natH);
            } else {
              var curNeed = Math.min(maxPoolH, Math.ceil(sortPool.scrollHeight));
              if (curNeed > lastSortPoolLockPx) {
                lastSortPoolLockPx = curNeed;
              }
            }
            setCssVarIfChanged(sortPool, '--zhaw-pool-min-h', lastSortPoolLockPx + 'px');
          } else if (hasSortFeedback) {
            removeCssVarIfSet(sortPool, '--zhaw-pool-min-h');
          } else if (lastSortPoolLockPx > 0) {
            setCssVarIfChanged(sortPool, '--zhaw-pool-min-h', lastSortPoolLockPx + 'px');
          }
        }
      } else {
        lastSortPoolSig = '';
        lastSortPoolLockPx = 0;
      }
      if (document.documentElement.getAttribute('data-zhaw-locked-stage') !== '1') {
        document.documentElement.setAttribute('data-zhaw-locked-stage', '1');
      }
    } else if (hasVisibleMindmap && vwPx >= 640) {
      lastSortPoolSig = '';
      lastSortPoolLockPx = 0;
      if (document.documentElement.getAttribute('data-zhaw-locked-stage') !== '1') {
        document.documentElement.setAttribute('data-zhaw-locked-stage', '1');
      }
    } else if (document.documentElement.hasAttribute('data-zhaw-locked-stage')) {
      lastSortPoolSig = '';
      lastSortPoolLockPx = 0;
      document.documentElement.removeAttribute('data-zhaw-locked-stage');
    }

    // Synchronize any mounted Lernziele practice stage immediately after layout/cloak/theme updates
    var lzHosts = document.querySelectorAll('#sec-lernziele, #ps11-lernziele-root, #app, [id*="lernziele"]');
    for (var lh = 0; lh < lzHosts.length; lh++) {
      var host = lzHosts[lh];
      if (host && typeof host.__kp1lzSyncStage === 'function') {
        try {
          host.__kp1lzSyncStage();
        } catch (e) {}
      } else if (host && typeof host.__ps12lzSyncStage === 'function') {
        try {
          host.__ps12lzSyncStage();
        } catch (e) {}
      }
    }

    restoreScrollLockIfActive();
  }

  // Universal Interaction Scroll-Lock: prevents button/card/eval re-renders from jumping scrollTop back to 0
  // Strictly touch-scroll-safe: NEVER arms on touch-scroll drags and cancels immediately on wheel/touchmove/scroll-keys.
  var activeScrollLock = null;
  var scrollLockTimers = [];
  var touchStartX = 0;
  var touchStartY = 0;
  var touchScrollingUntil = 0;
  var SCROLL_PANE_SELECTOR =
    '.lab-card, .case-layout > div:first-child, .case-layout > div:last-child, .case-kacheln-panel, .lab-grid > div:first-child, .sheet-box, .sheet-groups-scroll, .kp1lz-quiz-card, .kp1lz-opts, .kp1lz-kprim-list, .kp1lz-match-list, .kp1lz-multi-grid, .ps14-stmt-panel, .ps14-board-panel, .sort-pool, [data-zhaw-sort-pool="1"], .sort-bucket, .dzone, [data-sz], [data-iz], [data-cz], [data-zhaw-bucket-items="1"], .sort-bucket-items, .zhaw-lab-konzept-scroll, .lab-diag-list, .case-text-panel, .zhaw-amdp-vig-accordions, #fa-dom-scroll, #fa-sel-scroll, #ifd-crit-scroll, #ifd-diag-scroll, #ifd-exp-scroll, #fd-crit-scroll, #fd-diag-scroll, #fd-saved-scroll';

  var CANONICAL_PANE_CLASSES = [
    'lab-card',
    'case-kacheln-panel',
    'case-text-panel',
    'sheet-groups-scroll',
    'sheet-box',
    'zhaw-lab-konzept-scroll',
    'lab-diag-list',
    'zhaw-amdp-vig-accordions',
    'kp1lz-quiz-card',
    'kp1lz-opts',
    'kp1lz-kprim-list',
    'kp1lz-match-list',
    'kp1lz-multi-grid',
    'ps14-stmt-panel',
    'ps14-board-panel',
    'sort-pool',
  ];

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
    if (el.classList) {
      for (var c = 0; c < CANONICAL_PANE_CLASSES.length; c++) {
        if (el.classList.contains(CANONICAL_PANE_CLASSES[c])) {
          return 'cls:' + CANONICAL_PANE_CLASSES[c];
        }
      }
    }
    if (el.parentElement && el.parentElement.classList) {
      if (el.parentElement.classList.contains('case-layout')) {
        return el === el.parentElement.firstElementChild ? 'layout:case-left' : 'layout:case-right';
      }
      if (el.parentElement.classList.contains('lab-grid')) {
        return el === el.parentElement.firstElementChild ? 'layout:lab-left' : 'layout:lab-right';
      }
    }
    return 'idx:' + idx;
  }

  function isInteractiveLockTarget(target) {
    if (!target || !target.closest) return false;
    return Boolean(
      target.closest(
        'button, input, select, textarea, label, summary, [role="button"], [role="checkbox"], [role="radio"], [role="option"], .opt, .opt-btn, .ex-opt, .choice-btn, .option-btn, .mc-opt, .ans-btn, .quiz-opt, .sf-btn, .duel-opt, .pill-opt, .zhaw-sq-opt, .kp1lz-opt, .kp1lz-tf-btn, .kp-btn, .kprim-btn, .sort-card, .sort-item, .dcard, .lab-chip, .lab-diag-row, .sheet-item, .fd-chip, [data-lab-deep-q], [data-eq], [data-eo], [data-do], [data-opt], [data-single-opt], [data-kp], [data-sc], [data-ic], [data-cc], [data-sz], [data-iz], [data-cz], [data-fdlock], .zhaw-mb-btn'
      )
    );
  }

  function isAnswerOrCheckTarget(target) {
    if (!target || !target.closest) return false;
    return Boolean(
      target.closest(
        '.opt, .opt-btn, .ex-opt, .choice-btn, .option-btn, .mc-opt, .ans-btn, .quiz-opt, .sf-btn, .duel-opt, .pill-opt, .zhaw-sq-opt, .kp1lz-opt, .kp1lz-tf-btn, .kp-btn, .kprim-btn, [data-lab-deep-q], [data-eq], [data-eo], [data-do], [data-opt], [data-single-opt], [data-kp], .lab-diag-row, .sheet-item, .zhaw-ctrl-check, .zhaw-ctrl-hint, [data-zhaw-role="check"], [data-zhaw-role="hint"], #labCheckBtn, #labHintBtn, #v-eval, #kp1lz-check-kprim, #kp1lz-check-match, [data-act="submit"], [data-act="toggle-hint"]'
      )
    );
  }

  function isNavigationTrigger(target) {
    if (!target || !target.closest) return false;
    // Answer options, Kprim toggles, Hints & Check/Evaluate buttons are NEVER navigation triggers
    if (isAnswerOrCheckTarget(target)) return false;
    var btn = target.closest('button, a, [role="tab"]');
    if (!btn) return false;
    if (
      btn.matches(
        '.ntab, .stab, .tab-btn, .nav-tab, .subtab-btn, [data-tab], [data-act="go-overview"], [data-act="go-train"], [data-act="next"], [data-act="skip"], #kp1lz-tab-ov, #kp1lz-tab-tr, #kp1lz-back-overview, #kp1lz-next, #kp1lz-next-top, #kp1lz-prev, #kp1lz-skip, .zhaw-studio-back, .zhaw-task-nav-bar button, .zhaw-mastery-bar button, [data-zhaw-role="next"], [data-zhaw-role="back"], .zhaw-ctrl-next, .zhaw-ctrl-back, #labNextBtn, #v-next-case, #ex-nx, #mnx, #hnx, #dnx, #tnx, #s-again, #l-next, #lnx, #t2-new, #lnew, #sort-reset-btn, #s-reset-done, #sort-mode-all, #sort-mode-err'
      )
    ) {
      return true;
    }
    var txt = (btn.textContent || '').replace(/^[\s←→↺🔁🎯📊🗺️⏭]+/, '').replace(/\s+/g, ' ').trim().toLowerCase();
    if (
      txt.length <= 42 &&
      (/^(weiter|nächste|nächstes|nächster|zurück|überspringen|neue runde|neu starten|nochmals|mischen|zurücksetzen|alle \d+ neu)/.test(txt) ||
        txt.indexOf('weiter →') >= 0 ||
        txt.indexOf('nächster fall') >= 0 ||
        txt.indexOf('nächste frage') >= 0 ||
        txt.indexOf('zurück zur') >= 0 ||
        txt.indexOf('zurück zum') >= 0)
    ) {
      return true;
    }
    return false;
  }

  function clearScrollLockTimers() {
    while (scrollLockTimers.length) {
      window.clearTimeout(scrollLockTimers.pop());
    }
  }

  function cancelScrollLock() {
    activeScrollLock = null;
    clearScrollLockTimers();
  }

  var savedScrollPositions = {};
  function getCurrentScrollY() {
    return window.scrollY || document.documentElement.scrollTop || (document.body ? document.body.scrollTop : 0) || 0;
  }
  function saveScrollPosition(key) {
    var k = String(key || 'default');
    savedScrollPositions[k] = getCurrentScrollY();
  }
  function applyInstantScrollY(y) {
    var targetY = Math.max(0, Number(y) || 0);
    cancelScrollLock();
    try {
      window.scrollTo({ top: targetY, behavior: 'instant' });
    } catch (e) {
      window.scrollTo(0, targetY);
    }
  }
  function restoreScrollPosition(key) {
    var k = String(key || 'default');
    if (savedScrollPositions[k] === undefined) return;
    var targetY = savedScrollPositions[k];
    applyInstantScrollY(targetY);
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(function () {
        applyInstantScrollY(targetY);
        window.requestAnimationFrame(function () {
          applyInstantScrollY(targetY);
        });
      });
    }
    window.setTimeout(function () {
      applyInstantScrollY(targetY);
    }, 60);
  }
  window.zhawScrollMemory = {
    save: saveScrollPosition,
    restore: restoreScrollPosition,
    cancelLock: cancelScrollLock,
    get: function (key) { return savedScrollPositions[String(key || 'default')]; }
  };

  function scheduleScrollLockPulses() {
    clearScrollLockTimers();
    if (!activeScrollLock) return;
    if (typeof window.requestAnimationFrame === 'function') {
      window.requestAnimationFrame(function () {
        restoreScrollLockIfActive();
        window.requestAnimationFrame(function () {
          restoreScrollLockIfActive();
        });
      });
    }
    scrollLockTimers.push(window.setTimeout(restoreScrollLockIfActive, 45));
    scrollLockTimers.push(window.setTimeout(restoreScrollLockIfActive, 120));
  }

  function captureScrollLock(e) {
    try {
      if (Date.now() < touchScrollingUntil) {
        cancelScrollLock();
        return;
      }
      // On touch devices, NEVER lock scroll on pointerdown (that catches every scroll swipe!);
      // tap interactions are captured cleanly on click/change instead.
      if (e && e.type === 'pointerdown' && e.pointerType === 'touch') {
        return;
      }
      if (e && isNavigationTrigger(e.target)) {
        cancelScrollLock();
        return;
      }
      if (e && !isInteractiveLockTarget(e.target)) {
        return;
      }
      var now = Date.now();
      var prev = activeScrollLock && activeScrollLock.capturedAt && now - activeScrollLock.capturedAt < 260 ? activeScrollLock : null;

      var stageEl = document.querySelector('[data-zhaw-stage-card="1"]');
      var curWinY = window.scrollY || document.documentElement.scrollTop || 0;
      var curStageY = stageEl ? stageEl.scrollTop || 0 : 0;
      var panes = {};
      var paneNodes = document.querySelectorAll(SCROLL_PANE_SELECTOR);
      for (var i = 0; i < paneNodes.length; i++) {
        var top = paneNodes[i].scrollTop || 0;
        if (top > 0) {
          panes[getScrollPaneKey(paneNodes[i], i)] = top;
        }
      }

      // Guard against synthetic follow-up click/change events overwriting a freshly captured non-zero lock
      // AFTER an innerHTML replacement momentarily collapsed scrollTop to 0!
      if (prev) {
        if (curWinY === 0 && prev.winY > 0) curWinY = prev.winY;
        if (curStageY === 0 && prev.stageY > 0) curStageY = prev.stageY;
        if (prev.panes) {
          var prevKeys = Object.keys(prev.panes);
          for (var pk = 0; pk < prevKeys.length; pk++) {
            var k = prevKeys[pk];
            if (prev.panes[k] > 0 && !panes[k]) {
              panes[k] = prev.panes[k];
            }
          }
        }
      }

      var hasAnyScroll = curWinY > 0 || curStageY > 0 || Object.keys(panes).length > 0;
      if (!hasAnyScroll && !prev) {
        activeScrollLock = null;
        return;
      }

      activeScrollLock = {
        winY: curWinY,
        stageY: curStageY,
        panes: panes,
        isTouchMode: (window.innerWidth || 1280) < 768,
        capturedAt: prev ? prev.capturedAt : now,
        expiresAt: now + 450,
      };
      if (e && (e.type === 'click' || e.type === 'change' || e.type === 'drop')) {
        scheduleScrollLockPulses();
      }
    } catch (err) {}
  }

  function restoreScrollLockIfActive() {
    if (!activeScrollLock) return;
    if (Date.now() < touchScrollingUntil || Date.now() > activeScrollLock.expiresAt) {
      cancelScrollLock();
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
      // On mobile/touch viewports, restore winY whenever a DOM re-render jumped scroll upward significantly;
      // on desktop, preserve exact winY.
      var shouldRestoreWinY = lock.isTouchMode
        ? lock.winY > 40 && (curWinY <= 4 || lock.winY - curWinY > 40)
        : lock.winY > 0 && Math.abs(curWinY - lock.winY) > 1;
      if (shouldRestoreWinY) {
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

  window.addEventListener(
    'touchstart',
    function (e) {
      if (e.touches && e.touches.length === 1) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      }
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'touchmove',
    function (e) {
      if (e.touches && e.touches.length === 1) {
        var dx = Math.abs(e.touches[0].clientX - touchStartX);
        var dy = Math.abs(e.touches[0].clientY - touchStartY);
        if (dx > 6 || dy > 6) {
          cancelScrollLock();
          touchScrollingUntil = Date.now() + 450;
        }
      }
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'wheel',
    function () {
      cancelScrollLock();
    },
    { passive: true, capture: true }
  );
  window.addEventListener(
    'keydown',
    function (e) {
      if (
        e.key === 'PageUp' ||
        e.key === 'PageDown' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === 'ArrowUp' ||
        e.key === 'ArrowDown'
      ) {
        cancelScrollLock();
      }
    },
    { passive: true, capture: true }
  );

  document.addEventListener('pointerdown', captureScrollLock, true);
  document.addEventListener('click', captureScrollLock, true);
  document.addEventListener('change', captureScrollLock, true);
  document.addEventListener('drop', captureScrollLock, true);

  var mmResizeTimer = null;
  var lastResizeVw = Math.max(320, window.innerWidth || 1280);
  var lastResizeVh = Math.max(360, window.innerHeight || 800);
  function handleViewportResize() {
    var vwPx = Math.max(320, window.innerWidth || 1280);
    var vhPx = Math.max(360, window.innerHeight || 800);
    // On mobile (<768px), ignore vertical-only height jitter caused by browser URL bar hiding/showing during scroll
    if (vwPx < 768 && Math.abs(vwPx - lastResizeVw) < 4 && Math.abs(vhPx - lastResizeVh) < 180) {
      return;
    }
    lastResizeVw = vwPx;
    lastResizeVh = vhPx;
    syncViewportStage();
    if (mmResizeTimer) window.clearTimeout(mmResizeTimer);
    mmResizeTimer = window.setTimeout(function () {
      var curVw = Math.max(320, window.innerWidth || 1280);
      var curVh = Math.max(360, window.innerHeight || 800);
      var sig = Math.round(curVw / 48) + 'x' + Math.round(curVh / 48);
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

  // 4b. Smart clinical/academic Kernbegriffe extraction for Local PDF Original Source Viewer
  var SOURCE_UI_NOISE = /^(richtig|falsch|korrekt|nicht ganz|teilweise richtig|teilweise|super|perfekt|leider falsch|genau|exakt|stark|knapp|fast|prima|bravo|weiter|zurück|überspringen|prüfen|hinweis|tipp|erklärung|begründung|lösung|merke|anpassen|sicher|unsicher|wiederholen|wdh|offen|originalquelle|originalquellen|originalquellen durchsuchen|auswertung|punkte|xp|streak|deck|runde|frage|aufgabe|duell|fall|karte|kriterium|kriterien|definition|beispiel|zitat|abgrenzung|vergleich|stufe|block|bereich|gruppe|kachel|schwierigkeit|leicht|mittel|schwer|vorwärts|rückwärts|a-typ|kprim|typ\s*n|neu mischen|neue runde|linien löschen|umgekehrt-modus|psyche|krankheit|technik|icd-10|icd-11|amdp|kp1|autor|autorin|jahr|quelle|quellen|status|modus|filter|themenblock|störungsgruppe|zeitkriterium|musterdefinition|musterlösung|amdp-definition|offizielle amdp-definition|gesuchtes konzept|gesuchte diagnose|zielkonzepte|zielkonzepte dieses falls|erkannt|fehlend|ergänzen|übersehen|übersehene symptome|gewählt|ausgewählt|treffer|keine|alle getroffen|übersicht|zusammenfassung|kernwissen|überblick|unterapps sicher|pflicht-slots|alles ausklappen|alles einklappen|single choice|mehrfachauswahl|zuordnung|quick-check|mini-check|mini-prüfungsfrage|prüfungsfrage|prüfungsfragen|volle kriterien|nur erscheinungsbild|erscheinungsbild|logik|erscheinungsbild\s*\/\s*logik|direkter vergleich|korrektur|wandel|ja|nein|stimmt|stimmt nicht|trifft zu|trifft nicht zu|\d+\s*\/\s*\d+)$/i;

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
    /\b\+?0?\d+\s*xp\b/i,
    /\btasten\s+\d/i,
    /\bbeantwortet\b/i,
    /\bgewählt\b/i,
    /\bkorrektur\b/i,
    /\bkprim-falle\b/i,
    /^(frage|aufgabe|karte|duell|fall|runde|stufe|kachel|block|bereich|gruppe|nr\.?|teil|schritt|vignette|beispiel|item|paar|kapitel)\s*\d+(\s*\/\s*\d+)?(\s*[·:\-–—].*)?$/i,
    /^\d+\s*\/\s*\d+(\s+.*)?$/i,
    /^(richtig|falsch|korrekt|nicht\s+ganz|teilweise|leider|super|perfekt|exakt|übersehen|lösung|treffer|fehlend|ergänzen)(\b|[!?.:–—-])/i,
    /^(ergebnis|durchgang|durchlauf|duell-runde|freitext-runde|mc-runde|wandel-vergleich|direkter\s+vergleich|hier\s+die|hier\s+der|schau\s+dir|prüfe\s+die|beantworte\s+zuerst)\b/i,
    /^(erkannt|erkannte\s+stichwörter|kernbegriffe\s+zum\s+merken|zielkonzepte|volle\s+kriterien|nur\s+erscheinungsbild)\b/i,
    /^(stark|teilweise|richtig|noch\s+nicht|noch\s+lückenhaft)\s+(getroffen|erkannt)/i,
    /^(alle\s+\d+|alle\s*\(\d+\)|nur\s+offene|nur\s+fehler|verbunden:\s*\d+\/\d+)/i,
    /^(klicke|verbinde|wähle|ordne|ziehe|markiere|tippe|gib|erkläre|beschreibe|begründe|welche[rsmn]?|was\s+ist|was\s+gilt|was\s+ändert|was\s+bleibt|was\s+geschieht|was\s+ersetzt|wie\s+lautet|wie\s+heisst|wie\s+verändert|wie\s+funktioniert|wie\s+wird|wie\s+werden|warum\s+sind|wo\s+ordnet|stichwörter\s+genügen)\b/i,
    /^(mindestens|höchstens|maximal|minimal|genau|streng|über|unter|länger\s+als|kürzer\s+als)\s+\d+/i,
  ];

  var PROMPT_STOPWORDS = {
    akute: 1, akuten: 1, akuter: 1, aber: 1, abgrenzung: 1, abklingen: 1, abschnitt: 1, aktuelle: 1, aktuellen: 1, aktueller: 1,
    alle: 1, allem: 1, allen: 1, aller: 1, alles: 1, alltag: 1, allgemein: 1, allgemeine: 1,
    allgemeinen: 1, alternative: 1, analysiere: 1, andere: 1, anderen: 1, anderer: 1, anderes: 1,
    änderung: 1, änderungen: 1, anpassung: 1, anpassungen: 1, ansatz: 1, ansätze: 1, antwort: 1,
    antworten: 1, anzahl: 1, arbeit: 1, arten: 1, aspekt: 1, aspekte: 1, auch: 1, aufgabe: 1,
    aufgaben: 1, aufgrund: 1, ausdruck: 1, auslöser: 1, ausnahme: 1, ausnahmen: 1, aussage: 1,
    aussagen: 1, auswahl: 1, auswertung: 1, basis: 1, bedeutung: 1, bedingung: 1, bedingungen: 1,
    beginn: 1, begriff: 1, begriffe: 1, begründung: 1, beide: 1, beiden: 1, beider: 1, beispiel: 1,
    beispiele: 1, belastung: 1, bereich: 1, bereiche: 1, bereichen: 1, bericht: 1, berichtet: 1,
    beruf: 1, beschreibung: 1, beschwerden: 1, besonders: 1, bestehende: 1, bestimmte: 1,
    bestimmten: 1, betroffene: 1, betroffenen: 1, bezug: 1, bezüglich: 1, bild: 1, bisherige: 1,
    bisherigen: 1, bisheriger: 1, block: 1, check: 1, circa: 1, dabei: 1, dadurch: 1, dafür: 1,
    dagegen: 1, daher: 1, damit: 1, danach: 1, darauf: 1, daraus: 1, darin: 1, darüber: 1, darum: 1,
    dauer: 1, definition: 1, denken: 1, deren: 1, deshalb: 1, deutlich: 1, diagnose: 1, diagnosen: 1,
    diagnostik: 1, direkt: 1, direkte: 1, direkter: 1, diese: 1, diesem: 1, diesen: 1, dieser: 1,
    dieses: 1, durch: 1, ebene: 1, ebenen: 1, eigene: 1, eigenen: 1, eigener: 1, eigenschaft: 1,
    eigenschaften: 1, einfluss: 1, einfach: 1, eingang: 1, einige: 1, einigen: 1, einteilung: 1,
    einzelne: 1, einzelnen: 1, einzelner: 1, eltern: 1, ende: 1, entsprechend: 1, entwicklung: 1,
    episode: 1, episoden: 1, ereignis: 1, ereignisse: 1, erfahrung: 1, ergebnis: 1, ergebnisse: 1,
    erklärung: 1, erleben: 1, erscheinungsbild: 1, erste: 1, ersten: 1, erster: 1, erwachsene: 1,
    erwachsenen: 1, faktor: 1, faktoren: 1, fall: 1, fälle: 1, fallbeispiel: 1, falsch: 1,
    familie: 1, fehler: 1, fokus: 1, folge: 1, folgen: 1, folgende: 1, folgenden: 1, folgender: 1,
    folie: 1, folien: 1, form: 1, formen: 1, frage: 1, fragen: 1, frequenz: 1, frühe: 1, früher: 1,
    frühere: 1, früheren: 1, fühlen: 1, funktion: 1, ganze: 1, ganzen: 1, gegen: 1, gegenüber: 1,
    gegensatz: 1, gemeinsam: 1, gemeinsame: 1, gemeinsamen: 1, genau: 1, gerade: 1, gesamt: 1,
    gesamtzahl: 1, gespräch: 1, gewicht: 1, gewählt: 1, gleich: 1, gleiche: 1, gleichzeitig: 1,
    grenze: 1, gross: 1, grosse: 1, grossen: 1, grund: 1, gründe: 1, grundlage: 1, grundlagen: 1,
    gruppe: 1, gruppen: 1, handeln: 1, häufig: 1, häufigkeit: 1, haupt: 1, heute: 1, heutige: 1,
    hierbei: 1, hinsichtlich: 1, hinweis: 1, hinweise: 1, höchstens: 1, immer: 1, indem: 1, inhalt: 1, inhalte: 1,
    innerhalb: 1, intervall: 1, intervention: 1, jahre: 1, jahren: 1, jede: 1, jedem: 1, jeden: 1,
    jeder: 1, jedes: 1, jedoch: 1, kachel: 1, kapitel: 1, karte: 1, kategorie: 1, kategorien: 1,
    keine: 1, keinem: 1, keinen: 1, keiner: 1, kern: 1, kinder: 1, kindern: 1, klassifikation: 1,
    klein: 1, kleine: 1, klient: 1, klienten: 1, klientin: 1, klinisch: 1, klinische: 1,
    klinischen: 1, kombi: 1, kombination: 1, kontext: 1, konzept: 1, konzepte: 1, konzepten: 1,
    können: 1, könnte: 1, korrekt: 1, korrektur: 1, krankheit: 1, kriterium: 1, kriterien: 1,
    kurze: 1, kurzen: 1, lange: 1, langen: 1, latenz: 1, leben: 1, lebens: 1, leicht: 1, leichte: 1,
    leichten: 1, leider: 1, lernziel: 1, lernziele: 1, liste: 1, logik: 1, lösung: 1, lösungen: 1,
    maximal: 1, mehrere: 1, mehreren: 1, meist: 1, meisten: 1, mensch: 1, menschen: 1, merkmal: 1,
    merkmale: 1, merkmalen: 1, methode: 1, methoden: 1, mindestdauer: 1, mindestens: 1, minuten: 1,
    mittel: 1, mittelgradige: 1, modell: 1, modelle: 1, modul: 1, modus: 1, möglich: 1, mögliche: 1,
    monat: 1, monate: 1, monaten: 1, muster: 1, musterlösung: 1, neben: 1, neuer: 1, neue: 1,
    neuen: 1, neues: 1, neuerung: 1, neuerungen: 1, nicht: 1, nichts: 1, niveau: 1, nummer: 1,
    obergrenze: 1, offen: 1, ohne: 1, originalquelle: 1, originalquellen: 1, paar: 1, paare: 1,
    paradigmenwechsel: 1, partner: 1, patient: 1, patienten: 1, patientin: 1, perfekt: 1, person: 1, personen: 1,
    phase: 1, phasen: 1, praxis: 1, prinzip: 1, problem: 1, probleme: 1, profil: 1, prozess: 1,
    prozesse: 1, prüfung: 1, prüfungsfrage: 1, prüfungsfragen: 1, punkt: 1, punkte: 1, quelle: 1,
    quellen: 1, quick: 1, rahmen: 1, regel: 1, regeln: 1, reguläre: 1, reihe: 1, richtig: 1,
    rolle: 1, runde: 1, satz: 1, sätze: 1, schritt: 1, schwelle: 1, schwellen: 1, schwer: 1,
    schwere: 1, schweren: 1, schweregrad: 1, seite: 1, seiten: 1, selbst: 1, selten: 1, sicher: 1,
    sicht: 1, sinn: 1, situation: 1, situationen: 1, skala: 1, sobald: 1, sofort: 1, sogar: 1,
    solche: 1, solchen: 1, sollen: 1, sollte: 1, sondern: 1, sonst: 1, sowie: 1, späte: 1,
    später: 1, spezifisch: 1, spezifische: 1, spezifischen: 1, spickzettel: 1, spielt: 1,
    sprache: 1, sprechen: 1, sprint: 1, stark: 1, starke: 1, starken: 1, statt: 1, status: 1,
    stelle: 1, stellen: 1, störung: 1, störungen: 1, struktur: 1, strukturelle: 1, strukturellen: 1, strukturen: 1, stufe: 1,
    stunden: 1, subtyp: 1, subtypen: 1, suche: 1, super: 1, symptom: 1, symptome: 1, symptomen: 1,
    symptomatik: 1, syndrom: 1, syndrome: 1, system: 1, systeme: 1, tabelle: 1, tage: 1, tagen: 1,
    tasten: 1, technik: 1, techniken: 1, teil: 1, teile: 1, teilweise: 1, text: 1, thema: 1,
    themen: 1, theorie: 1, theorien: 1, therapie: 1, therapeut: 1, therapeutin: 1, tipp: 1,
    treffer: 1, trotz: 1, typ: 1, typen: 1, typisch: 1, typische: 1, typischen: 1, typischer: 1,
    typus: 1, übergang: 1, überblick: 1, übersehen: 1, übersehene: 1, übersicht: 1, übrige: 1,
    umfeld: 1, umgang: 1, ungefähr: 1, unsicher: 1, unter: 1, unterschied: 1, unterschiede: 1,
    unterscheidung: 1, ursache: 1, ursachen: 1, verfahren: 1, vergleich: 1, verhalten: 1,
    verlauf: 1, verwendung: 1, viele: 1, vielen: 1, vignette: 1, volle: 1, vollen: 1, vorrang: 1,
    während: 1, wahrnehmen: 1, wahrnehmung: 1, wandel: 1, warum: 1, wegen: 1, weise: 1, weiter: 1,
    weitere: 1, weiteren: 1, welche: 1, welchen: 1, welcher: 1, welches: 1, wenig: 1, weniger: 1,
    werden: 1, wert: 1, werte: 1, wichtig: 1, wichtige: 1, wichtigen: 1, wieder: 1, wirklich: 1,
    wirkung: 1, wissen: 1, wobei: 1, woche: 1, wochen: 1, wort: 1, worte: 1, wörter: 1, wurde: 1,
    wurden: 1, würde: 1, zahl: 1, zeichen: 1, zeigen: 1, zeigt: 1, zeit: 1, zeitkriterium: 1,
    zeitraum: 1, zentrale: 1, zentralen: 1, zentraler: 1, ziel: 1, ziele: 1, zielkonzepte: 1,
    zitat: 1, zuerst: 1, zugunsten: 1, zusammen: 1, zusammenfassung: 1, zusammenhang: 1,
    zustand: 1, zustände: 1, zusätzlich: 1, zwischen: 1, zwingend: 1,
  };

  var KNOWN_CLINICAL_ACRONYMS = /\b(PTBS|KPTBS|GAS|KVT|BIID|ARFID|ADHS|ASS|OCD|BPD|BMI|SORKC|CBASP|MBSR|MBCT|DBT|ACT|EMDR|MMST|MoCA|GAF|OPD|SKID|BDI|HAMD|DSM-5|ICD-10|ICD-11)\b/g;

  function cleanCandidateTerm(raw) {
    if (!raw) return '';
    var s = String(raw)
      .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF✅❌⚠️🔁💡⚡🎯🧠📋🛋️🌱🌀📄📖🩺🎓✍️🔗⚔️🗺️🏠⏱️✓✗✕~↺☑☐]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();

    // Reject obvious UI/feedback/status sentences before stripping prefixes
    for (var p = 0; p < SOURCE_NOISE_PATTERNS.length; p++) {
      if (SOURCE_NOISE_PATTERNS[p].test(s)) return '';
    }

    // Strip leading feedback/UI prefixes, option letters ("A) ", "B. "), internal concept codes ("H1.3 · "), or numbering ("42. ", "Nr. 15 · ")
    s = s
      .replace(/^(richtig|falsch|korrekt ist|korrekt|nicht ganz|teilweise richtig|lösung|gesuchtes konzept|gesuchte diagnose|gesucht|begriff|symptom|diagnose|konzept|merke|erklärung|begründung|folien-spickzettel|quick-check|mini-check|mini-prüfungsfrage|prüfungsfrage)\s*[:–—-]\s*/i, '')
      .replace(/^nr\.?\s*\d+\s*[·:\-–—]\s*/i, '')
      .replace(/^[HS]\d+(?:\.\d+)?\s*[·:\-–—]\s*/i, '')
      .replace(/^[A-F]\s*[)\.]\s+/, '')
      .replace(/^\d{1,3}\.\s+/, '')
      .replace(/\s+(übersehen|richtig|falsch|lösung|korrekt|gewählt|ausgewählt|treffer|fehlend|offen|sicher|unsicher|wdh\.?|neu|AMDP|ICD-10|ICD-11|KVT|Klinisch|Basis|Vertiefung)$/i, '')
      .replace(/^[:–—·\-•\s«"„]+|[:–—·\-•!?.\s»"“]+$/g, '')
      .trim();

    if (!s || s.length < 3 || s.length > 68) return '';
    if (SOURCE_UI_NOISE.test(s)) return '';
    for (var p2 = 0; p2 < SOURCE_NOISE_PATTERNS.length; p2++) {
      if (SOURCE_NOISE_PATTERNS[p2].test(s)) return '';
    }
    if (/^\d+(\s*[\/%–\-]\s*\d+)?$/.test(s)) return '';
    // Reject internal module item codes (e.g. H1.3, S2.4, B1) that don't appear in PDFs, while keeping ICD-10 F-codes & ICD-11 6A-6E/QE codes
    if (/^[HSB]\d+(?:\.\d+)?$/i.test(s)) return '';
    // Reject standalone question sentences or clauses with semicolons/question marks
    if (/[?;]/.test(s)) return '';
    return s;
  }

  function isLikelySentence(text) {
    if (!text) return false;
    var s = text.trim();
    if (s.length > 52) return true;
    if (/[?;]/.test(s)) return true;
    var words = s.split(/\s+/);
    if (words.length >= 6) return true;
    if (/^(sie|er|es|wir|man|die|der|das|ein|eine|bei|nach|in\s+der|im\s+kapitel|für|ohne|mit|weil|wenn|sofern|während|obwohl|mindestens|höchstens|maximal|nur\s+die|keine\s+einzige|alle\s+vier|beide\s+)/i.test(s) && words.length >= 4) {
      return true;
    }
    return false;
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

  function cloneWithoutChrome(el) {
    var clone = el.cloneNode(true);
    var trash = clone.querySelectorAll(
      '.ex-tag, .ex-chk, .kbd-badge, .tag, .badge, .bdg, .pill, .score-pill, .zhaw-badge, .zhaw-task-nav-bar, .zhaw-mode-bar, .zhaw-ctrl-source, [data-zhaw-role], svg'
    );
    for (var i = 0; i < trash.length; i++) {
      if (trash[i].parentNode) trash[i].parentNode.removeChild(trash[i]);
    }
    return clone;
  }

  function extractItemLabel(el) {
    if (!el) return '';
    var cleaned = cloneWithoutChrome(el);
    // Prefer a substantive bold title child inside multi-line items (e.g. ICDdle "F32.1 · Mittelgradige depressive Episode" without duration line),
    // skipping pure numbering prefixes like "1." or "A)".
    var titleEls = cleaned.querySelectorAll('.bld, strong, b, .font-bold, [class*="font-bold"]');
    for (var i = 0; i < titleEls.length; i++) {
      var t = (titleEls[i].textContent || '').replace(/\s+/g, ' ').trim();
      if (t.length >= 4 && !/^([A-F][).]?|\d{1,3}\.?)$/i.test(t) && !SOURCE_UI_NOISE.test(t.replace(/[.!?]+$/, ''))) {
        return t;
      }
    }
    return (cleaned.textContent || '').replace(/\s+/g, ' ').trim();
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
    if (!text) return 0;
    var added = 0;
    var cleanText = String(text)
      .replace(/[\u{1F300}-\u{1FAFF}\u2600-\u27BF✅❌⚠️🔁💡⚡🎯🧠📋🛋️🌱🌀📄📖🩺🎓✍️🔗⚔️🗺️🏠⏱️✓✗✕~↺]/gu, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (!cleanText) return 0;

    // 1. Explicit ICD-10 (F00–F99) and ICD-11 (6A00–6E99, QE00–QE99) diagnostic codes
    var diagCodes = cleanText.match(/\b(?:F\d{2}(?:\.\d{1,2})?|6[A-E]\d{2}(?:\.\d)?|QE\d{2})\b/g) || [];
    for (var dc = 0; dc < diagCodes.length && added < maxAdd; dc++) {
      if (pushTerm(diagCodes[dc].toUpperCase())) added++;
    }

    // 2. Quoted concepts («Manie», «Borderline-Muster», «medizinisch unerklärt», «Gefährlicher Gebrauch»)
    var quoteRe = /[«„"“]([^»”"“]{3,42})[»”"“]/g;
    var qm;
    while ((qm = quoteRe.exec(cleanText)) !== null && added < maxAdd) {
      var qVal = (qm[1] || '').trim();
      if (qVal && !isLikelySentence(qVal) && !PROMPT_STOPWORDS[qVal.toLowerCase()]) {
        if (pushTerm(qVal)) added++;
      }
    }

    // 3. Recognized clinical/psychology acronyms (PTBS, KPTBS, GAS, BIID, ARFID, SORKC, etc.)
    var acronyms = cleanText.match(KNOWN_CLINICAL_ACRONYMS) || [];
    for (var ac = 0; ac < acronyms.length && added < maxAdd; ac++) {
      var acr = acronyms[ac];
      if (acr === 'ICD-10' || acr === 'ICD-11') continue;
      if (pushTerm(acr)) added++;
    }

    // 4. Multi-word clinical phrases (capitalized OR lowercase clinical adjective + clinical noun, e.g. "Akute Belastungsreaktion", "bipolare Störungen", "Somatische Belastungsstörung", "Sokratischer Dialog")
    var clinicalNounRe = /\b([A-Za-zÄÖÜäöüß]{2,}(?:ische[rns]?|tive[rns]?|ende[rns]?|äre[rns]?|ale[rns]?|ute[rns]?|are[rns]?|kte[rns]?|xe[rns]?|ne[rns]?|ge[rns]?|te[rns]?|er))\s+(Störung(?:en)?|Episode(?:n)?|Phobie(?:n)?|Belastungsreaktion|Belastungsstörung|Angststörung(?:en)?|Trauer(?:störung)?|Psychose(?:n)?|Depression(?:en)?|Schizophrenie|Persönlichkeitsstörung(?:en)?|Therapie|Dialog|Denkstörung(?:en)?|Halluzination(?:en)?|PTBS)\b/g;
    var cnm;
    while ((cnm = clinicalNounRe.exec(cleanText)) !== null && added < maxAdd) {
      var cAdj = cnm[1];
      var cNoun = cnm[2];
      var cAdjLow = cAdj.toLowerCase();
      if (cAdjLow.length < 4 || /^(eine|einer|eines|einem|einen|diese|dieser|dieses|diesem|diesen|welche|welcher|welches|welchen|alle|aller|allen|andere|anderen|anderer|weitere|weiteren|bisherige|bisherigen|frühere|früheren|aktuelle|aktuellen|einzelne|einzelnen|typische|typischen|spezifische|spezifischen|allgemeine|allgemeinen|zentrale|zentralen|wichtige|wichtigen|beide|beiden|keine|keiner|keinen|solche|solchen|unter|über|gegen|hinter|nach|vor|für|mit|oder|aber|sowie|während|wegen|durch|ohne|seit|trotz|statt|neben)$/.test(cAdjLow)) continue;
      var formattedAdj = cAdj.charAt(0).toUpperCase() + cAdj.slice(1);
      if (pushTerm(formattedAdj + ' ' + cNoun)) added++;
    }

    var phraseRe = /\b([A-ZÄÖÜ][a-zäöüß]{1,}(?:ische[rns]?|tive[rns]?|ende[rns]?|äre[rns]?|ale[rns]?|ute[rns]?|are[rns]?|kte[rns]?|xe[rns]?|ne[rns]?|ge[rns]?|te[rns]?))\s+([A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ\-]{3,})\b/g;
    var pm;
    while ((pm = phraseRe.exec(cleanText)) !== null && added < maxAdd) {
      var adj = pm[1];
      var noun = pm[2];
      var adjLow = adj.toLowerCase();
      var nounLow = noun.toLowerCase();
      if (PROMPT_STOPWORDS[adjLow] && PROMPT_STOPWORDS[nounLow]) continue;
      if (adjLow === 'welche' || adjLow === 'diese' || adjLow === 'alle' || adjLow === 'einige' || adjLow === 'keine' || adjLow === 'solche' || adjLow === 'folgende' || adjLow === 'weitere' || adjLow === 'andere' || adjLow === 'beide' || adjLow === 'bisherige' || adjLow === 'frühere' || adjLow === 'aktuelle' || adjLow === 'typische' || adjLow === 'zentrale' || adjLow === 'wichtige' || adjLow === 'spezifische' || adjLow === 'allgemeine' || adjLow === 'einzelne' || adjLow === 'strukturelle') continue;
      if (nounLow === 'aussage' || nounLow === 'aussagen' || nounLow === 'frage' || nounLow === 'fragen' || nounLow === 'antwort' || nounLow === 'antworten' || nounLow === 'kriterien' || nounLow === 'kriterium' || nounLow === 'änderung' || nounLow === 'änderungen' || nounLow === 'neuerung' || nounLow === 'kategorie' || nounLow === 'kapitel' || nounLow === 'diagnose' || nounLow === 'diagnosen') continue;
      if (pushTerm(adj + ' ' + noun)) added++;
    }

    // 5. High-signal capitalized German domain nouns & hyphenated compounds (5+ chars)
    var tokens = cleanText.match(/\b[A-ZÄÖÜ][a-zäöüßA-ZÄÖÜ\-]{4,}\b/g) || [];
    for (var i = 0; i < tokens.length && added < maxAdd; i++) {
      var tok = tokens[i].replace(/^-+|-+$/g, '');
      if (tok.length < 5) continue;
      var low = tok.toLowerCase();
      if (PROMPT_STOPWORDS[low]) continue;
      // Skip sentence-initial common verbs/conjunctions/pronouns that are only capitalized at sentence start
      if (/^(wird|werden|sind|haben|hatte|kann|können|muss|müssen|darf|dürfen|soll|sollte|bleibt|bleiben|entfällt|entfallen|gehört|gehören|gilt|gelten|zeigt|zeigen|tritt|treten|führt|führen|steht|stehen|liegt|liegen|setzt|setzen|verlangt|erfordert|nennt|beschreibt|bezeichnet|umfasst|betrifft|enthält|bringt|nimmt|wechselt|wandert|zieht|heisst|erlaubt|streicht|hebt|senkt|spielt|prüfe|schau|wähle|ordne|nenne|gib|klicke|markiere)$/i.test(low)) {
        continue;
      }
      if (pushTerm(tok)) added++;
    }
    return added;
  }

  function extractSourceContext(triggerEl) {
    var root = findContextRoot(triggerEl);
    var terms = [];
    var seen = {};
    var MAX_TERMS = 12;

    function pushTerm(raw) {
      if (terms.length >= MAX_TERMS) return false;
      var cleaned = cleanCandidateTerm(raw);
      if (!cleaned) return false;
      var key = cleaned.toLowerCase();
      if (seen[key]) return false;
      // Avoid redundant single-word substring when a multi-word clinical phrase containing it is already listed (or vice versa for exact plural/singular noise)
      for (var ei = 0; ei < terms.length; ei++) {
        var exKey = terms[ei].toLowerCase();
        if (exKey.indexOf(' ') !== -1 && key.indexOf(' ') === -1 && exKey.indexOf(key) !== -1) {
          return false;
        }
      }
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
      // 0. Dedicated single-tile card extraction (Kachel-Ansicht cards across all 6 modules)
      if (isTileCardRoot) {
        MAX_TERMS = 14;
        var fullTileText = root.textContent || '';
        var tileHeadings = root.querySelectorAll(
          'h1, h2, h3, h4, .kachel-title, .card-title, .bld, [class*="font-extrabold"], span[style*="font-weight:800"], span[style*="font-weight: 800"], div[style*="font-weight:800"], div[style*="font-weight: 800"]'
        );
        for (var th = 0; th < tileHeadings.length; th++) {
          if (!isBranchVisible(tileHeadings[th])) continue;
          if (tileHeadings[th].closest('button')) continue;
          var thText = (cloneWithoutChrome(tileHeadings[th]).textContent || '').replace(/\s+/g, ' ').trim();
          var thParts = thText.split(/\s*[·|—–]\s*/);
          for (var thp = 0; thp < thParts.length; thp++) {
            pushTerm(thParts[thp]);
          }
        }
        // ICD-10 / ICD-11 codes on ICDdle tiles
        var tileCodes = fullTileText.match(/\b(?:F\d{2}(?:\.\d{1,2})?|6[A-E]\d{2}(?:\.\d)?|QE\d{2})\b/gi) || [];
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

      // 1. Line-matching / Connect boards (extract EVERY left concept + concise right concepts so user can pick specific ones)
      var connectLeft = root.querySelectorAll(
        '[data-ll], [data-cl], .connect-item[data-side="l"], #match-left .match-item, #match-left > button, #match-left > div'
      );
      var connectRight = root.querySelectorAll(
        '[data-lr], [data-cr], .connect-item[data-side="r"], #match-right .match-item, #match-right > button, #match-right > div'
      );
      var hasConnectBoard = connectLeft.length > 0 || connectRight.length > 0;
      if (hasConnectBoard) {
        MAX_TERMS = 18;
      }

      for (var cl = 0; cl < connectLeft.length; cl++) {
        if (!isBranchVisible(connectLeft[cl])) continue;
        pushTerm(extractItemLabel(connectLeft[cl]));
      }
      for (var cr = 0; cr < connectRight.length; cr++) {
        if (!isBranchVisible(connectRight[cr])) continue;
        var rightLabel = extractItemLabel(connectRight[cr]);
        if (!isLikelySentence(rightLabel)) {
          pushTerm(rightLabel);
        }
      }

      // 2. Sort & drag-and-drop game cards (including unplaced pool cards and already-placed items in buckets)
      var sortCards = root.querySelectorAll(
        '.sort-card, .sort-item, .dcard, [data-sort-id], [data-card-id], [data-cc], [data-ic], [data-sc], [data-cz] .bld, [data-iz] .bg-white, [data-sz] .bg-white'
      );
      if (sortCards.length > 0) {
        MAX_TERMS = 18;
      }
      for (var sc = 0; sc < sortCards.length; sc++) {
        if (!isBranchVisible(sortCards[sc])) continue;
        var sLabel = extractItemLabel(sortCards[sc]);
        if (!isLikelySentence(sLabel)) pushTerm(sLabel);
      }

      // 2b. Active locked/selected diagnoses & symptoms in Free Diagnosis / Free Befund / Voll-Diagnostik workbenches
      var diagChips = root.querySelectorAll(
        '.lab-chip, .fd-code, .ifd-code, [data-fdlock], #fa-sel-scroll .font-bold'
      );
      for (var dc = 0; dc < diagChips.length && terms.length < MAX_TERMS; dc++) {
        if (!isBranchVisible(diagChips[dc])) continue;
        var dLabel = (diagChips[dc].textContent || '').replace(/×$/, '').trim();
        if (dLabel.length <= 68) pushTerm(dLabel);
      }

      // 3. QUESTION / TASK CORE TERMS FIRST: Headings, question prompts, vignettes, and context boxes
      if (!hasConnectBoard) {
        var headings = root.querySelectorAll('h1, h2, h3, h4, .card-title, .ex-q, .q-text, .zhaw-sq-q');
        for (var h = 0; h < headings.length && terms.length < MAX_TERMS; h++) {
          var hEl = headings[h];
          if (!isBranchVisible(hEl)) continue;
          if (hEl.closest('.zhaw-task-nav-bar, .zhaw-mode-bar, .subtabs, button')) continue;
          var hText = (cloneWithoutChrome(hEl).textContent || '').replace(/\s+/g, ' ').trim();
          if (!hText) continue;

          // If heading is a question sentence or long prompt, extract its Kernbegriffe instead of discarding it!
          if (isLikelySentence(hText) || /^(welche|was|wie|warum|wo|wann|worin|wodurch|ordne|wähle|nenne|bestimme|erkläre|beschreibe)\b/i.test(hText)) {
            extractKeywordsFromPromptText(hText, pushTerm, 6);
          } else {
            // Concise concept title (e.g. "4. Somatoforme Störungen · Somatische Belastungsstörung (F45 → 6C20)" or "Hypomanie (F30.0) – Mindestdauer")
            var codeMatches = hText.match(/\b(?:F\d{2}(?:\.\d{1,2})?|6[A-E]\d{2}(?:\.\d)?|QE\d{2})\b/g) || [];
            for (var cm = 0; cm < codeMatches.length; cm++) {
              pushTerm(codeMatches[cm].toUpperCase());
            }
            var strippedParens = hText.replace(/\([^)]*\)/g, ' ');
            var parts = strippedParens.split(/\s*[·|—–]\s*/);
            for (var hp = 0; hp < parts.length; hp++) {
              var part = parts[hp].trim();
              if (!part) continue;
              if (isLikelySentence(part)) {
                extractKeywordsFromPromptText(part, pushTerm, 4);
              } else {
                pushTerm(part);
              }
            }
          }
        }

        // Vignettes, case descriptions, quote boxes, and question context blocks
        var promptBlocks = root.querySelectorAll('blockquote, .bq, .ex-ctx, .vignette-box, .prompt-box, .case-text, .vig');
        for (var pb = 0; pb < promptBlocks.length && terms.length < MAX_TERMS; pb++) {
          var pbEl = promptBlocks[pb];
          if (!isBranchVisible(pbEl)) continue;
          if (pbEl.closest('.zhaw-task-nav-bar, .zhaw-mode-bar')) continue;
          var pbText = (cloneWithoutChrome(pbEl).textContent || '').replace(/\s+/g, ' ').trim();
          if (!pbText) continue;
          extractKeywordsFromPromptText(pbText, pushTerm, 6);
        }
      }

      // 4. Explicit structured solution labels & keyword chips (NEVER grab arbitrary bold UI counters/verdicts!)
      if (!hasConnectBoard) {
        var kwChips = root.querySelectorAll('.kw-chip, .lab-target-hl, .code-prev');
        for (var kw = 0; kw < kwChips.length && terms.length < MAX_TERMS; kw++) {
          if (!isBranchVisible(kwChips[kw])) continue;
          pushTerm(kwChips[kw].textContent || '');
        }

        var labelEls = root.querySelectorAll('strong, b');
        for (var s = 0; s < labelEls.length && terms.length < MAX_TERMS; s++) {
          var stEl = labelEls[s];
          if (!isBranchVisible(stEl)) continue;
          if (stEl.closest('button, .zhaw-task-nav-bar, .zhaw-mode-bar')) continue;
          var stText = (stEl.textContent || '').replace(/\s+/g, ' ').trim();
          if (!stText) continue;

          // Handle explicit label-value pairs such as "<strong>Gesuchtes Konzept:</strong> Sokratischer Dialog"
          if (/^(gesuchtes?\s+konzept|gesuchte\s+diagnose|lösung|konzept|begriff|diagnose|symptom|zielkonzept)\s*:$/i.test(stText)) {
            var val = extractSiblingValueAfterLabel(stEl);
            if (val && !isLikelySentence(val)) {
              pushTerm(val);
            }
            continue;
          }

          // Handle "Musterlösung (Sigmund Freud, 1923):" -> extract author name cleanly
          var authorMatch = stText.match(/^musterlösung\s*\(([^,)]+)/i);
          if (authorMatch && authorMatch[1]) {
            pushTerm(authorMatch[1]);
          }
        }
      }

      // 5. Concise concept answer options (ONLY crisp clinical/concept terms — NEVER status badges like "Übersehen" or full sentences!)
      if (!hasConnectBoard) {
        var opts = root.querySelectorAll('.opt, .opt-btn, .choice-btn, .ex-opt, .mc-opt');
        for (var op = 0; op < opts.length && terms.length < MAX_TERMS; op++) {
          var opEl = opts[op];
          if (!isBranchVisible(opEl)) continue;
          if (opEl.closest('.zhaw-task-nav-bar, .zhaw-mode-bar') || opEl.dataset.zhawRole) continue;
          var opLabel = extractItemLabel(opEl);
          if (!opLabel) continue;
          // If it's a concise concept/term (e.g. "Avolition", "Halluzinationen", "Anhaltende Trauer", "F32.1 · Mittelgradige Depression"), add directly
          if (!isLikelySentence(opLabel)) {
            var opParts = opLabel.split(/\s*[·|]\s*/);
            for (var opp = 0; opp < opParts.length && terms.length < MAX_TERMS; opp++) {
              pushTerm(opParts[opp]);
            }
          }
        }
      }

      // 6. Fallback: if a question had long sentence options and we still found < 3 terms, mine domain terms from the options & prompt text
      if (!hasConnectBoard && terms.length < 3) {
        var fallbackOpts = root.querySelectorAll('.opt, .opt-btn, .choice-btn, .ex-opt, .mc-opt');
        for (var fo = 0; fo < fallbackOpts.length && terms.length < 8; fo++) {
          if (!isBranchVisible(fallbackOpts[fo])) continue;
          if (fallbackOpts[fo].closest('.zhaw-task-nav-bar, .zhaw-mode-bar') || fallbackOpts[fo].dataset.zhawRole) continue;
          extractKeywordsFromPromptText(extractItemLabel(fallbackOpts[fo]), pushTerm, 3);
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

    var hasDirectInput = Boolean(
      parent.querySelector(
        ':scope > input:not([type="checkbox"]):not([type="radio"]):not([type="hidden"]):not([type="file"])'
      )
    );
    if (hasDirectInput) {
      parent.classList.add('zhaw-input-action-row');
    }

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

    // C. Also provide a clean Originalquellen durchsuchen button inside active Concept Studios & radial mindmap detail panels
    var visibleStudios = document.body.querySelectorAll('.zhaw-studio');
    for (var vs = 0; vs < visibleStudios.length; vs++) {
      var stBox = visibleStudios[vs];
      if (!isBranchVisible(stBox)) continue;
      if (stBox.querySelector('button[data-zhaw-role="source"]')) continue;
      var stFoot = stBox.querySelector('.zhaw-studio-footer');
      if (stFoot) {
        stFoot.appendChild(createSourceButton(stBox));
      } else {
        var stRow = document.createElement('div');
        stRow.className = 'zhaw-mm-source-row';
        stRow.appendChild(createSourceButton(stBox));
        stBox.appendChild(stRow);
      }
    }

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
      // Skip nested cards inside another card, multi-card tile grids, studio shells, or radial mindmap detail panels (handled by Strategy C)
      if (
        uCard.classList.contains('zhaw-kachel-tile') ||
        uCard.classList.contains('zhaw-kv-card') ||
        uCard.classList.contains('zhaw-kv-shell') ||
        uCard.classList.contains('zhaw-ov-card') ||
        uCard.classList.contains('zhaw-ccard') ||
        uCard.classList.contains('zhaw-studio') ||
        uCard.querySelector('.zhaw-kachel-board, .zhaw-kv-shell, .zhaw-studio') ||
        (uCard.parentElement &&
          uCard.parentElement.closest(
            '.card, .ex-card, .check-card, .panel, .kachel-grid, .concept-grid, .grid-blocks, .zhaw-kachel-board, .zhaw-kv-shell, .zhaw-kv-card, .zhaw-ov-grid, .zhaw-ov-card, .zhaw-concept-grid, .zhaw-studio, .zhaw-fc-deck, .mm-below, #amdp-mm-below, #icd-mm-below, #kvt-mm-below, #mindmap-detail, #humandle-mm-below, #systemdle-mm-below'
          ))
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

    // E3. Individual Overview Cards (.zhaw-ov-card) across AMDPdle, ICDdle, FREUDdle, HUMANdle, SYSTEMdle
    var ovCards = document.body.querySelectorAll('.zhaw-ov-card');
    for (var oc = 0; oc < ovCards.length; oc++) {
      var oCard = ovCards[oc];
      if (!isBranchVisible(oCard)) continue;
      oCard.setAttribute('data-zhaw-tile-card', '1');
      if (oCard.querySelector('button[data-zhaw-role="source"]')) continue;
      var srcSlot = oCard.querySelector('.zhaw-ov-card-src');
      var srcBtn = createSourceButton(oCard, {
        compact: true,
        extraClass: 'zhaw-ctrl-source--tile',
        title: 'Originalquellen zu diesem Begriff durchsuchen',
      });
      if (srcSlot) {
        srcSlot.appendChild(srcBtn);
      } else {
        var oRow = document.createElement('div');
        oRow.className = 'zhaw-tile-source-row';
        oRow.appendChild(srcBtn);
        oCard.appendChild(oRow);
      }
    }

    // E4. Fallback for legacy Symptom / ICD-10 / Concept tile cards
    var statusAnchorBtns = document.body.querySelectorAll(
      'button[data-stid][data-stval="sicher"], button[onclick*="icdMmSetSt("][onclick*="\'sicher\'"], button[onclick*="setConceptStatus("][onclick*="\'sicher\'"], button[onclick*="setItemStatus("][onclick*="\'sicher\'"]'
    );
    for (var sa = 0; sa < statusAnchorBtns.length; sa++) {
      var sBtn = statusAnchorBtns[sa];
      if (!isBranchVisible(sBtn)) continue;
      if (sBtn.closest('.zhaw-ov-card, .zhaw-studio')) continue;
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
      if (typeof window.showScreen === 'function') {
        var origFreudScreen = window.showScreen;
        window.showScreen = function (name) {
          var safeName = name === 'start' || name === 'goals' ? 'app' : name;
          return origFreudScreen.call(this, safeName);
        };
      }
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

  // 2c. Universal Deep-Link Capture & Restore (Detailansicht items, KVTdle subapps, Mini-Prüfungsfragen, and all game/quiz/case question numbers)
  var lastDeepStateJson = '';
  var isApplyingDeepLink = false;
  var deepUnlockTimer = null;

  function findVisibleTaskNavBar() {
    var bars = document.querySelectorAll('.zhaw-task-nav-bar');
    for (var i = 0; i < bars.length; i++) {
      if (isBranchVisible(bars[i])) return bars[i];
    }
    return null;
  }

  function parseTaskNavPos(bar) {
    if (!bar) return null;
    var posEl = bar.querySelector('.zhaw-nav-pos');
    if (!posEl) return null;
    var txt = (posEl.textContent || '').trim();
    var frac = txt.match(/^(\d+)\s*\/\s*(\d+)$/);
    if (frac) {
      return { cur: parseInt(frac[1], 10), total: parseInt(frac[2], 10) };
    }
    var rnd = txt.match(/runde\s*(\d+)/i);
    if (rnd) {
      return { cur: parseInt(rnd[1], 10), total: 999 };
    }
    return null;
  }

  function collectDeepState() {
    var item = null;
    var subapp = null;
    var q = null;

    // 1. Active Concept Studio Detailansicht (AMDPdle, ICDdle, SYSTEMdle, HUMANdle, FREUDdle)
    var studios = document.querySelectorAll('.zhaw-studio[data-zhaw-studio-item]');
    var activeStudio = null;
    for (var s = 0; s < studios.length; s++) {
      if (isBranchVisible(studios[s])) {
        activeStudio = studios[s];
        break;
      }
    }
    if (activeStudio) {
      var rawItem = activeStudio.getAttribute('data-zhaw-studio-item');
      if (rawItem) item = rawItem;
      var qBox = activeStudio.querySelector('.zhaw-studio-quiz[data-zhaw-sq-key]');
      if (qBox && window.zhawConceptStudio && typeof window.zhawConceptStudio.getQuizIndex === 'function') {
        var qIdx = window.zhawConceptStudio.getQuizIndex(qBox.getAttribute('data-zhaw-sq-key'));
        if (typeof qIdx === 'number' && qIdx > 0) {
          q = qIdx + 1;
        }
      }
      return { item: item, subapp: subapp, q: q };
    }

    // 2. Active KVTdle Kachel-Studio
    if (window.zhawDeepItemState && window.zhawDeepItemState.item) {
      var kvtStudio = document.querySelector('#view-board .studio-grid');
      if (kvtStudio && isBranchVisible(kvtStudio)) {
        return {
          item: String(window.zhawDeepItemState.item),
          subapp:
            typeof window.zhawDeepItemState.subapp === 'number' && window.zhawDeepItemState.subapp >= 1
              ? window.zhawDeepItemState.subapp
              : 1,
          q: null,
        };
      }
    }

    // 3. Any active Game / Quiz / Case / Duel / Sprint / Matrix with .zhaw-task-nav-bar
    var navBar = findVisibleTaskNavBar();
    var pos = parseTaskNavPos(navBar);
    if (pos && pos.cur >= 1) {
      q = pos.cur;
    }

    return { item: item, subapp: subapp, q: q };
  }

  function syncDeepState(forcePost) {
    if (isPreviewMode || isApplyingDeepLink) return;
    try {
      var st = collectDeepState();
      var json = JSON.stringify(st);
      if (forcePost || json !== lastDeepStateJson) {
        lastDeepStateJson = json;
        postToParent({
          type: 'PSYCHDLE_DEEP_STATE',
          moduleId: moduleId,
          item: st.item,
          subapp: st.subapp,
          q: st.q,
        });
      }
    } catch (e) {}
  }

  function stepTaskNavToTarget(targetQ) {
    if (!(typeof targetQ === 'number' && targetQ >= 1)) return;
    var guard = 0;
    while (guard < 160) {
      guard++;
      var bar = findVisibleTaskNavBar();
      var pos = parseTaskNavPos(bar);
      if (!bar || !pos) break;
      var clamped = pos.total && pos.total < 999 ? Math.min(targetQ, pos.total) : targetQ;
      if (pos.cur === clamped) break;
      var btn = clamped > pos.cur ? bar.querySelector('.zhaw-nav-skip') : bar.querySelector('.zhaw-nav-prev');
      if (!btn || btn.disabled || typeof btn.click !== 'function') break;
      var beforeCur = pos.cur;
      btn.click();
      var afterPos = parseTaskNavPos(findVisibleTaskNavBar());
      if (!afterPos || afterPos.cur === beforeCur) break;
    }
  }

  function applyDeepTarget(target, onDone) {
    target = target || {};
    var hasItemSpec = target.item !== undefined;
    var hasQSpec = typeof target.q === 'number' && target.q >= 1;
    if (!hasItemSpec && !hasQSpec) {
      if (typeof onDone === 'function') onDone();
      return;
    }

    isApplyingDeepLink = true;
    if (deepUnlockTimer) window.clearTimeout(deepUnlockTimer);
    deepUnlockTimer = window.setTimeout(function () {
      isApplyingDeepLink = false;
      syncDeepState(true);
    }, 900);

    try {
      if (hasItemSpec && typeof window.zhawOpenDeepItem === 'function') {
        if (target.item) {
          window.zhawOpenDeepItem(String(target.item), target.subapp || 1);
        } else {
          // Only close if a studio is currently open
          var hasOpenStudio =
            Boolean(document.querySelector('.zhaw-studio[data-zhaw-studio-item]')) ||
            Boolean(window.zhawDeepItemState && window.zhawDeepItemState.item);
          if (hasOpenStudio) {
            window.zhawOpenDeepItem(null, null);
          }
        }
      }
    } catch (e) {}

    window.setTimeout(function () {
      try {
        if (hasQSpec) {
          var studios = document.querySelectorAll('.zhaw-studio[data-zhaw-studio-item]');
          var activeStudio = null;
          for (var s = 0; s < studios.length; s++) {
            if (isBranchVisible(studios[s])) {
              activeStudio = studios[s];
              break;
            }
          }
          if (activeStudio) {
            var qBox = activeStudio.querySelector('.zhaw-studio-quiz[data-zhaw-sq-key]');
            if (qBox && window.zhawConceptStudio && typeof window.zhawConceptStudio.setQuizIndex === 'function') {
              window.zhawConceptStudio.setQuizIndex(qBox.getAttribute('data-zhaw-sq-key'), target.q - 1);
            }
          } else {
            stepTaskNavToTarget(target.q);
          }
        }
        normalizeControls();
        syncSubTabs(false);
        syncViewportStage();
      } catch (e) {}

      if (deepUnlockTimer) {
        window.clearTimeout(deepUnlockTimer);
        deepUnlockTimer = null;
      }
      isApplyingDeepLink = false;
      syncDeepState(true);
      if (typeof onDone === 'function') onDone();
    }, 55);
  }

  function applyDeepNavigation(tabId, subIndex, target) {
    isApplyingDeepLink = true;
    switchModuleTab(tabId, subIndex);
    window.setTimeout(function () {
      applyDeepTarget(target);
    }, typeof subIndex === 'number' ? 60 : 25);
  }

  document.addEventListener('DOMContentLoaded', function () {
    injectUnifiedStyles();

    // Determine initial requested tab, sub-tab, item, subapp & question from query string
    var params = new URLSearchParams(window.location.search);
    var requestedTab = params.get('tab') || DEFAULT_FIRST_TAB[moduleId];
    var rawSubParam = params.get('sub');
    var requestedSub =
      rawSubParam !== null && rawSubParam !== '' && !isNaN(Number(rawSubParam))
        ? Math.max(0, parseInt(rawSubParam, 10))
        : null;
    var requestedItem = params.get('item');
    var rawSubapp = params.get('subapp');
    var requestedSubapp =
      rawSubapp !== null && rawSubapp !== '' && !isNaN(Number(rawSubapp))
        ? Math.max(1, parseInt(rawSubapp, 10))
        : null;
    var rawQ = params.get('q');
    var requestedQ =
      rawQ !== null && rawQ !== '' && !isNaN(Number(rawQ))
        ? Math.max(1, parseInt(rawQ, 10))
        : null;
    var hasBootDeepTarget = Boolean(requestedItem || requestedQ);

    // Wait one tick so module's own DOMContentLoaded boot finishes first (while body is cloaked)
    window.setTimeout(function () {
      hookInternalTabFunctions();
      if (hasBootDeepTarget) isApplyingDeepLink = true;
      switchModuleTab(requestedTab, requestedSub);
      normalizeControls();
      syncSubTabs(true);
      syncViewportStage();

      if (hasBootDeepTarget) {
        window.setTimeout(function () {
          applyDeepTarget({
            item: requestedItem || undefined,
            subapp: requestedSubapp,
            q: requestedQ,
          });
        }, requestedSub !== null ? 65 : 20);
      } else {
        window.setTimeout(function () {
          syncDeepState(true);
        }, 60);
      }

      // Observe DOM updates inside the module so dynamically rendered cards, sub-tabs & deep URLs stay synced
      if (typeof MutationObserver !== 'undefined' && document.body) {
        var rafScheduled = false;
        var observer = new MutationObserver(function (mutations) {
          // Ignore high-frequency drag/selection class toggles (e.g. .drag-over / .over / .sel)
          // so Sortierer drag & drop never triggers layout reflows.
          var relevant = false;
          for (var mi = 0; mi < mutations.length; mi++) {
            var mut = mutations[mi];
            if (mut.type === 'childList') {
              relevant = true;
              break;
            }
            if (mut.type === 'attributes' && mut.target && mut.target.nodeType === 1) {
              var tag = mut.target.tagName;
              var tid = mut.target.id || '';
              if (
                tag === 'SECTION' ||
                tag === 'MAIN' ||
                tid.indexOf('sec-') === 0 ||
                (mut.target.classList &&
                  (mut.target.classList.contains('tab-pane') ||
                    mut.target.classList.contains('panel') ||
                    mut.target.classList.contains('sub-pane')))
              ) {
                relevant = true;
                break;
              }
            }
          }
          if (!relevant) return;
          restoreScrollLockIfActive();
          if (rafScheduled) return;
          rafScheduled = true;
          window.requestAnimationFrame(function () {
            rafScheduled = false;
            normalizeControls();
            syncSubTabs(false);
            if (!isDuelMode) syncDeepState(false);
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
    var keepOpenSelectorMap = {}; // key -> CSS selector where mousedown keeps popover open
    var popoverHintMap = {}; // key -> optional hint text shown inside popover
    var pendingChangeCbMap = {}; // key -> callback(pendingOrNull)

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
              comment: a.comment || '',
              slots: Array.isArray(a.slots) ? a.slots : []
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
          var sTip = sHits.length > 1
            ? sHits.map(function (x) { return x.tooltip || x.label; }).filter(Boolean).join(' | ')
            : s.tooltip;
          out.push(
            '<mark class="zhaw-ann-mark zhaw-ann-sol zhaw-ann-sol-' + escHtml(s.status) + sKvtCls +
            '" title="' + escHtml(sTip) + '">' + chunk + '</mark>'
          );
        } else {
          out.push(chunk);
        }

        // Inline end-tags for user annotations ending at b
        for (var ue = 0; ue < uList.length; ue++) {
          if (uList[ue].end === b) {
            var ann = uList[ue];
            var hasNote = Boolean(ann.comment && ann.comment.trim());
            var annSlots = Array.isArray(ann.slots) ? ann.slots : [];
            if (annSlots.length > 0) {
              for (var asl = 0; asl < annSlots.length; asl++) {
                var stItem = annSlots[asl];
                if (!stItem || !stItem.label) continue;
                out.push(
                  '<button type="button" class="zhaw-ann-slot-tag" data-ann-ignore="1" data-zhaw-normalized="1" data-ann-edit="' +
                  escHtml(ann.id) + '" title="Zugewiesen zu: ' + escHtml(stItem.label) + ' (Klicken zum Bearbeiten)">' +
                  escHtml(stItem.label) +
                  '</button>'
                );
              }
            }
            if (hasNote || annSlots.length === 0) {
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
      keepOpenSelectorMap[key] = opts.keepOpenSelector || '';
      popoverHintMap[key] = opts.popoverHint || '';
      if (typeof opts.onPendingChange === 'function') {
        pendingChangeCbMap[key] = opts.onPendingChange;
      }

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
          var slotBadgesHtml = '';
          if (Array.isArray(a.slots) && a.slots.length > 0) {
            slotBadgesHtml = a.slots.map(function (stItem) {
              return stItem && stItem.label
                ? '<span class="zhaw-ann-slot-chip">' + escHtml(stItem.label) + '</span>'
                : '';
            }).join(' ');
          }
          return (
            '<div class="zhaw-ann-note-row">' +
              '<span class="zhaw-ann-note-dot" style="background:' + colObj.dot + '"></span>' +
              '<div class="zhaw-ann-note-main">' +
                '<div class="zhaw-ann-note-quote">«' + escHtml(truncateText(a.text, 90)) + '»' +
                  (secTitle ? ' <span class="zhaw-ann-note-sec">(' + escHtml(secTitle) + ')</span>' : '') +
                  (slotBadgesHtml ? ' ' + slotBadgesHtml : '') +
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
              '<span class="zhaw-ann-hint">' + escHtml(opts.hintText || 'Text markieren zum Hervorheben & Kommentieren') + '</span>' +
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

    function notifyPending(prevState, nextState) {
      var target = nextState || prevState;
      if (!target) return;
      var k = stateKey(target.modId, target.caseId);
      var cb = pendingChangeCbMap[k];
      if (typeof cb === 'function') {
        try { cb(nextState ? Object.assign({}, nextState) : null); } catch (e) {}
      }
    }

    function closePopover() {
      var prev = popState;
      if (popEl) {
        popEl.style.display = 'none';
      }
      popState = null;
      if (prev) notifyPending(prev, null);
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
        if (popState) {
          var k = stateKey(popState.modId, popState.caseId);
          var keepSel = keepOpenSelectorMap[k];
          if (keepSel && e.target && e.target.closest && e.target.closest(keepSel)) {
            return;
          }
        }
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

      var popKey = stateKey(cfg.modId, cfg.caseId);
      var popHint = popoverHintMap[popKey] || '';

      pop.innerHTML =
        '<div class="zhaw-ann-pop-head">' +
          '<span class="zhaw-ann-pop-title">' + (cfg.editId ? 'Markierung bearbeiten' : 'Stelle markieren &amp; kommentieren') + '</span>' +
          '<div class="zhaw-ann-swatches">' + swatches + '</div>' +
        '</div>' +
        '<div class="zhaw-ann-pop-quote">«' + escHtml(truncateText(cfg.text, 100)) + '»</div>' +
        (popHint ? '<div class="zhaw-ann-pop-assign-hint">' + escHtml(popHint) + '</div>' : '') +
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
      notifyPending(null, cfg);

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

    function getPending() {
      if (!popState || !popEl || popEl.style.display === 'none') return null;
      var ta = popEl.querySelector('.zhaw-ann-pop-input');
      return Object.assign({}, popState, {
        comment: ta ? ta.value.trim() : (popState.comment || '')
      });
    }

    function assignPendingToSlot(slotKey, slotLabel, opts) {
      var cur = getPending();
      if (!cur) return null;
      var list = getAnns(cur.modId, cur.caseId).slice();
      var color = cur.color || activeColor;
      var saved = null;

      if (cur.editId) {
        for (var i = 0; i < list.length; i++) {
          if (list[i].id === cur.editId) {
            var slots = Array.isArray(list[i].slots) ? list[i].slots.slice() : [];
            if (!slots.some(function (s) { return s && s.key === slotKey; })) {
              slots.push({ key: slotKey, label: slotLabel });
            }
            saved = Object.assign({}, list[i], {
              color: color,
              comment: cur.comment,
              slots: slots
            });
            list[i] = saved;
            break;
          }
        }
      }
      if (!saved) {
        // Check if an existing annotation covers the exact same range in the same section
        for (var j = 0; j < list.length; j++) {
          if (list[j].secIdx === cur.secIdx && list[j].start === cur.start && list[j].end === cur.end) {
            var exSlots = Array.isArray(list[j].slots) ? list[j].slots.slice() : [];
            if (!exSlots.some(function (s) { return s && s.key === slotKey; })) {
              exSlots.push({ key: slotKey, label: slotLabel });
            }
            saved = Object.assign({}, list[j], {
              color: color,
              comment: cur.comment || list[j].comment || '',
              slots: exSlots
            });
            list[j] = saved;
            break;
          }
        }
      }
      if (!saved) {
        saved = {
          id: 'a_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
          secIdx: cur.secIdx,
          start: cur.start,
          end: cur.end,
          text: cur.text,
          color: color,
          comment: cur.comment,
          slots: [{ key: slotKey, label: slotLabel }]
        };
        list.push(saved);
      }

      setAnns(cur.modId, cur.caseId, list);
      var key = stateKey(cur.modId, cur.caseId);
      try {
        var sel = window.getSelection();
        if (sel) sel.removeAllRanges();
      } catch (e) {}
      closePopover();
      if (!(opts && opts.skipRerender) && typeof rerenderMap[key] === 'function') {
        rerenderMap[key]();
      }
      return saved;
    }

    function detachSlotFromAnn(modId, caseId, annId, slotKey, opts) {
      var list = getAnns(modId, caseId).slice();
      var next = [];
      for (var i = 0; i < list.length; i++) {
        var item = list[i];
        if (item.id !== annId) {
          next.push(item);
          continue;
        }
        var remSlots = (Array.isArray(item.slots) ? item.slots : []).filter(function (s) {
          return s && s.key !== slotKey;
        });
        if (remSlots.length > 0 || (item.comment && item.comment.trim())) {
          next.push(Object.assign({}, item, { slots: remSlots }));
        }
      }
      setAnns(modId, caseId, next);
      var key = stateKey(modId, caseId);
      if (!(opts && opts.skipRerender) && typeof rerenderMap[key] === 'function') {
        rerenderMap[key]();
      }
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
      setAnns: setAnns,
      getPending: getPending,
      assignPendingToSlot: assignPendingToSlot,
      detachSlotFromAnn: detachSlotFromAnn,
      closePopover: closePopover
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

    // =====================================================================
    // 4-Tier Fine-Distractor Dropdown Cloze Engine (Zero Cross-Blank Leakage)
    // =====================================================================

    function hashString32(str) {
      var h = 2166136261 >>> 0;
      var s = String(str || '');
      for (var i = 0; i < s.length; i++) {
        h ^= s.charCodeAt(i);
        h = Math.imul(h, 16777619) >>> 0;
      }
      return h >>> 0;
    }

    function createSeededRng(seed) {
      var st = (seed >>> 0) || 1337;
      return function () {
        st = (st + 0x6d2b79f5) >>> 0;
        var t = st;
        t = Math.imul(t ^ (t >>> 15), t | 1);
        t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
      };
    }

    function seededShuffle(arr, seed) {
      var out = arr.slice();
      var rng = createSeededRng(seed);
      for (var i = out.length - 1; i > 0; i--) {
        var j = Math.floor(rng() * (i + 1));
        var tmp = out[i];
        out[i] = out[j];
        out[j] = tmp;
      }
      return out;
    }

    function toSwissGerman(s) {
      return String(s || '').replace(/ß/g, 'ss');
    }

    function detectGermanSuffix(word) {
      var w = normKey(word);
      if (w.length < 5) return '';
      var suffixes = [
        'schaft', 'ismus', 'ieren', 'ungen', 'heiten', 'keiten', 'taeten', 'ionen',
        'ung', 'heit', 'keit', 'taet', 'ion', 'ik', 'ie', 'isch', 'lich', 'haft',
        'bar', 'sam', 'los', 'voll', 'iv', 'ell', 'al', 'en', 'er', 'es', 'em', 'e', 't'
      ];
      for (var i = 0; i < suffixes.length; i++) {
        var sf = suffixes[i];
        if (w.length > sf.length + 2 && w.slice(-sf.length) === sf) return sf;
      }
      return '';
    }

    function isLikelyAcronym(str) {
      return /^[A-ZÄÖÜ0-9\-]{2,8}$/.test(String(str || '').trim());
    }

    function isWordCap(str) {
      return /^[A-ZÄÖÜ]/.test(String(str || '').trim());
    }

    function countWords(str) {
      return String(str || '').trim().split(/\s+/).filter(Boolean).length;
    }

    // Curated ZHAW Clinical Psychology & Psychotherapy minimal-pair contrast clusters
    // Strictly Swiss German (ss, zero sharp-s). Items within each cluster are
    // clinically confusable siblings from the exact same semantic/grammatical class.
    var FINE_CONTRASTS = [
      // --- AMDP: Bewusstsein (quantitativ & qualitativ) ---
      ['Benommenheit', 'Somnolenz', 'Sopor', 'Koma'],
      ['Bewusstseinstrübung', 'Bewusstseinseinengung', 'Bewusstseinsverschiebung', 'Bewusstseinsverminderung'],
      ['Wachheit', 'Vigilanz', 'Klarheit', 'Luzidität', 'Ansprechbarkeit'],
      ['quantitativ', 'qualitativ', 'formal', 'inhaltlich', 'primär', 'sekundär'],
      ['subjektiv', 'objektiv', 'beobachtbar', 'fremdbeurteilt', 'selbstberichtet', 'exploriert'],

      // --- AMDP: Orientierung ---
      ['zeitliche Orientierung', 'örtliche Orientierung', 'situative Orientierung', 'Orientierung zur eigenen Person'],
      ['zeitlich', 'örtlich', 'situativ', 'autopsychisch', 'allopsychisch'],
      ['Datum', 'Wochentag', 'Jahreszeit', 'Uhrzeit', 'Aufenthaltsort', 'Geburtsdatum'],

      // --- AMDP: Aufmerksamkeit, Auffassung & Gedächtnis ---
      ['Auffassungsstörungen', 'Konzentrationsstörungen', 'Merkfähigkeitsstörungen', 'Gedächtnisstörungen', 'Konfabulationen', 'Paramnesien'],
      ['Auffassung', 'Konzentration', 'Merkfähigkeit', 'Gedächtnis', 'Aufmerksamkeit', 'Ausdauer'],
      ['Amnesie', 'Paramnesie', 'Konfabulation', 'Hypermnesie', 'Zeitgitterstörung', 'Erinnerungsverfälschung'],
      ['Déjà-vu', 'Jamais-vu', 'Konfabulation', 'Paramnesie', 'Flashback', 'Pseudologie'],
      ['Konkretismus', 'Neologismen', 'Vorbeireden', 'Perseveration', 'Umständlichkeit'],
      ['Sprichwörter', 'Metaphern', 'Redewendungen', 'Fachbegriffe', 'Alltagsfragen'],
      ['Kurzzeitgedächtnis', 'Langzeitgedächtnis', 'Arbeitsgedächtnis', 'Merkfähigkeit', 'Altgedächtnis'],

      // --- AMDP: Formales Denken ---
      ['gehemmt', 'verlangsamt', 'eingeengt', 'gesperrt', 'umständlich', 'perseverierend', 'grübelnd', 'ideenflüchtig', 'inkohärent', 'zerfahren', 'vorbeiredend'],
      ['Denkhemmung', 'Denkverlangsamung', 'Umständlichkeit', 'Eingeengtheit', 'Perseveration', 'Grübeln', 'Gedankendrängen', 'Ideenflucht', 'Gedankenabreissen', 'Sperrung', 'Inkohärenz', 'Zerfahrenheit', 'Vorbeireden', 'Neologismen'],
      ['gehemmtes Denken', 'verlangsamtes Denken', 'eingeengtes Denken', 'umständliches Denken', 'ideenflüchtiges Denken', 'inkohärentes Denken', 'zerfahrenes Denken'],
      ['Gedankendrängen', 'Ideenflucht', 'Grübeln', 'Zwangsgedanken', 'Gedankenabreissen', 'Gedankensperrung'],
      ['Gedankenabreissen', 'Gedankensperrung', 'Gedankenentzug', 'Denkhemmung', 'Denkverlangsamung'],
      ['Wortneubildungen', 'Wortsalat', 'Satzbruchstücke', 'Sprichwortdeutungen', 'Umschreibungen'],
      ['roter Faden', 'Zielvorstellung', 'Gedankengang', 'Assoziationskette', 'Zusammenhang'],
      ['Nebensächliches', 'Wesentliches', 'Details', 'Kernthema', 'Assoziationen'],

      // --- AMDP: Befürchtungen & Zwänge ---
      ['Misstrauen', 'Hypochondrie', 'Phobien', 'Zwangsgedanken', 'Zwangsimpulse', 'Zwangshandlungen'],
      ['Zwangsgedanken', 'Zwangsimpulse', 'Zwangshandlungen', 'überwertige Ideen', 'Wahngedanken', 'Grübeln'],
      ['Obsessionen', 'Kompulsionen', 'Phobien', 'Intrusionen', 'Impulse', 'Rituale'],
      ['unsinnig', 'übertrieben', 'unangemessen', 'aufdrängend', 'ich-dyston', 'ich-synton'],
      ['innerer Widerstand', 'Vermeidungsverhalten', 'Kontrollverlust', 'Realitätsprüfung', 'Krankheitseinsicht'],

      // --- AMDP: Wahn ---
      ['Wahnstimmung', 'Wahnwahrnehmung', 'Wahneinfall', 'Wahngedanken', 'systematisierter Wahn', 'Wahndynamik'],
      ['Beziehungswahn', 'Beeinträchtigungswahn', 'Verfolgungswahn', 'Verarmungswahn', 'Schuldwahn', 'Grössenwahn', 'Liebeswahn', 'Eifersuchtswahn', 'hypochondrischer Wahn', 'nihilistischer Wahn'],
      ['unverrückbar', 'unkorrigierbar', 'unbeirrbar', 'realitätsfern', 'bizarr', 'systematisiert'],
      ['Wahngewissheit', 'Realitätsprüfung', 'Krankheitseinsicht', 'Kritikfähigkeit', 'Überzeugungsgrad'],

      // --- AMDP: Sinnestäuschungen ---
      ['Illusionen', 'Stimmenhören', 'akustische Halluzinationen', 'optische Halluzinationen', 'Körperhalluzinationen', 'Geruchshalluzinationen', 'Pseudohalluzinationen'],
      ['Halluzination', 'Illusion', 'Pseudohalluzination', 'Wahnwahrnehmung', 'Derealisation', 'Intrusion'],
      ['kommentierende Stimmen', 'dialogisierende Stimmen', 'imperative Stimmen', 'Gedankenlautwerden', 'Akoasmen'],
      ['äusserer Reiz', 'realer Reiz', 'Sinneseindruck', 'Fehlinterpretation', 'Trugwahrnehmung'],

      // --- AMDP: Ich-Störungen ---
      ['Derealisation', 'Depersonalisation', 'Gedankenausbreitung', 'Gedankenentzug', 'Gedankeneingebung', 'Fremdbeeinflussungserlebnisse', 'Willensbeeinflussung'],
      ['Gedankenausbreitung', 'Gedankenentzug', 'Gedankeneingebung', 'Gedankenlautwerden', 'Gedankenabreissen', 'Gedankendrängen'],
      ['unwirklich', 'entfremdet', 'fremdgesteuert', 'gemacht', 'abgespalten', 'aufgelöst'],
      ['Ich-Grenzen', 'Realitätsprüfung', 'Selbstkonzept', 'Körperschema', 'Identitätsgefühl'],

      // --- AMDP: Affektivität ---
      ['Ratlosigkeit', 'Gefühl der Gefühllosigkeit', 'Affektarmut', 'Störung der Vitalgefühle', 'Deprimiertheit', 'Hoffnungslosigkeit', 'Ängstlichkeit', 'Euphorie', 'Dysphorie', 'Gereiztheit', 'innere Unruhe', 'Klagen', 'Insuffizienzgefühle', 'gesteigertes Selbstwertgefühl', 'Schuldgefühle', 'Verarmungsgefühle', 'Ambivalenz', 'Parathymie', 'Affektlabilität', 'Affektinkontinenz', 'Affektstarre'],
      ['Affektlabilität', 'Affektinkontinenz', 'Affektstarre', 'Affektarmut', 'Affektverflachung', 'Parathymie', 'Paramimie'],
      ['Parathymie', 'Paramimie', 'Ambivalenz', 'Affektstarre', 'Affektlabilität', 'Affektinkontinenz'],
      ['Deprimiertheit', 'Dysphorie', 'Euphorie', 'Ängstlichkeit', 'Gereiztheit', 'Hoffnungslosigkeit', 'Anhedonie'],
      ['Schuldgefühle', 'Insuffizienzgefühle', 'Verarmungsgefühle', 'Schamgefühle', 'Hoffnungslosigkeit', 'Wertlosigkeit'],
      ['Stimmung', 'Affekt', 'Antrieb', 'Vitalgefühl', 'Emotion', 'Erregung'],
      ['gedrückt', 'gehoben', 'gereizt', 'dysphorisch', 'euphorisch', 'ängstlich', 'abgeflacht', 'labil'],

      // --- AMDP: Antrieb & Psychomotorik ---
      ['Antriebsarmut', 'Antriebshemmung', 'Antriebssteigerung', 'motorische Unruhe', 'Parakinesen', 'Manierismen', 'theatralisches Verhalten', 'Mutismus', 'Logorrhö'],
      ['Stupor', 'Mutismus', 'Katatonie', 'Negativismus', 'Echolalie', 'Echopraxie', 'Flexibilitas cerea'],
      ['Antrieb', 'Psychomotorik', 'Affektivität', 'Vigilanz', 'Initiative', 'Willensbildung'],
      ['gehemmt', 'gesteigert', 'vermindert', 'verarmt', 'blockiert', 'enthemmt', 'erhöht'],

      // --- AMDP: Zirkadiane & somatische Merkmale ---
      ['Morgentief', 'Abendtief', 'Tagesschwankungen', 'Abendaufhellung', 'Schlafstörungen'],
      ['Einschlafstörungen', 'Durchschlafstörungen', 'Früherwachen', 'Schlafverkürzung', 'Hypersomnie'],
      ['Appetitminderung', 'Appetitsteigerung', 'Gewichtsverlust', 'Gewichtszunahme', 'Libidoverlust', 'Erschöpfbarkeit'],

      // --- ICD-10 / ICD-11: Schweregrad, Verlauf, Kriterien ---
      ['leicht', 'mittelgradig', 'schwer', 'subsyndromal', 'vollremittiert', 'teilremittiert', 'mild'],
      ['akut', 'chronisch', 'episodisch', 'rezidivierend', 'persistierend', 'phasisch', 'protrahiert', 'subakut'],
      ['bipolar', 'unipolar', 'rezidivierend', 'zyklothym', 'dysthym', 'anhaltend'],
      ['depressive Episode', 'manische Episode', 'hypomanische Episode', 'gemischte Episode', 'erste Episode', 'rezidivierende Episode'],
      ['Manie', 'Hypomanie', 'Depression', 'Dysthymie', 'Zyklothymie', 'Bipolar-I-Störung', 'Bipolar-II-Störung'],
      ['Hauptsymptom', 'Zusatzsymptom', 'Leitsymptom', 'Erstrangsymptom', 'Zweitrangsymptom', 'Begleitsymptom'],
      ['Hauptsymptome', 'Zusatzsymptome', 'Leitsymptome', 'Erstrangsymptome', 'Negativsymptome', 'Positivsymptome'],
      ['Zeitkriterium', 'Ausschlusskriterium', 'Schweregradkriterium', 'Verlaufskriterium', 'Leitkriterium'],
      ['Komorbidität', 'Differenzialdiagnose', 'Ausschlussdiagnose', 'Verdachtsdiagnose', 'Zusatzcodierung'],
      ['Cluster A', 'Cluster B', 'Cluster C'],
      ['paranoid', 'schizoid', 'schizotyp', 'dissozial', 'emotional instabil', 'histrionisch', 'narzisstisch', 'ängstlich-vermeidend', 'abhängig', 'anankastisch', 'zwanghaft'],
      ['Agoraphobie', 'soziale Phobie', 'spezifische Phobie', 'Panikstörung', 'generalisierte Angststörung'],
      ['Anpassungsstörung', 'akute Belastungsreaktion', 'PTBS', 'komplexe PTBS', 'anhaltende Trauerstörung'],
      ['Flashbacks', 'Intrusionen', 'Hyperarousal', 'Vermeidung', 'Übererregbarkeit', 'Dissoziation', 'Albträume'],
      ['Somatisierungsstörung', 'hypochondrische Störung', 'anhaltende somatoforme Schmerzstörung', 'autonome Funktionsstörung', 'Konversionsstörung'],
      ['dissoziative Amnesie', 'dissoziative Fugue', 'dissoziativer Stupor', 'dissoziative Krampfanfälle', 'Konversionsstörung', 'Depersonalisationsstörung'],
      ['Simulation', 'artifizielle Störung', 'Hypochondrie', 'Somatisierung', 'Aggravation'],
      ['Anorexia nervosa', 'Bulimia nervosa', 'Binge-Eating-Störung', 'atypische Anorexie', 'atypische Bulimie'],
      ['Toleranzentwicklung', 'Entzugssyndrom', 'Kontrollverlust', 'Craving', 'schädlicher Gebrauch', 'Abhängigkeitssyndrom', 'Intoxikation'],
      ['Positivsymptomatik', 'Negativsymptomatik', 'kognitive Symptomatik', 'affektive Symptomatik', 'psychomotorische Symptomatik'],
      ['Funktionsniveau', 'Leidensdruck', 'Alltagsbeeinträchtigung', 'Krankheitseinsicht', 'Realitätsprüfung'],
      ['stationäre Aufnahme', 'psychotische Symptome', 'organische Ursache', 'Substanzwirkung', 'Funktionsverlust'],

      // --- KVT: Lernpsychologie, SORKC, Kognition & 3. Welle ---
      ['positive Verstärkung', 'negative Verstärkung', 'positive Bestrafung', 'negative Bestrafung', 'Löschung', 'intermittierende Verstärkung'],
      ['Verstärkung', 'Bestrafung', 'Löschung', 'Habituation', 'Sensitivierung', 'Extinktion', 'Generalisierung', 'Diskrimination'],
      ['positiv', 'negativ', 'neutral', 'aversiv', 'appetitiv', 'kontingent'],
      ['kurzfristig', 'langfristig', 'mittelfristig', 'unmittelbar', 'verzögert', 'dauerhaft'],
      ['internal', 'external', 'intrinsisch', 'extrinsisch', 'situativ', 'dispositionell'],
      ['Zunahme', 'Abnahme', 'Erhöhung', 'Verminderung', 'Steigerung', 'Reduktion', 'Abschwächung', 'Aufrechterhaltung'],
      ['Hinzufügen', 'Entfernen', 'Wegfall', 'Entzug', 'Darbietung', 'Beendigung', 'Ausbleiben'],
      ['Stimulus', 'Organismus', 'Reaktion', 'Kontingenz', 'Konsequenz', 'Kontiguität'],
      ['Kontingenz', 'Kontiguität', 'Konsequenz', 'Korrelation', 'Kausalität', 'Konditionierung'],
      ['klassisches Konditionieren', 'operantes Konditionieren', 'Modelllernen', 'Beobachtungslernen', 'Gegenkonditionierung', 'Extinktionslernen'],
      ['Exposition', 'systematische Desensibilisierung', 'Reizkonfrontation', 'Reaktionsverhinderung', 'kognitive Umstrukturierung', 'sokratischer Dialog', 'Verhaltensexperiment', 'Psychoedukation', 'Verhaltensaktivierung', 'Selbstmanagement', 'Stimuluskontrolle'],
      ['Shaping', 'Chaining', 'Prompting', 'Fading', 'Token-Economy', 'Modelllernen', 'Rollenspiel'],
      ['automatische Gedanken', 'Grundannahmen', 'Schemata', 'kognitive Verzerrungen', 'kognitive Triade', 'Bewertungsmuster'],
      ['Katastrophisieren', 'Schwarz-Weiss-Denken', 'Übergeneralisierung', 'Selektive Abstraktion', 'Personalisierung', 'Emotionales Begründen', 'Gedankenlesen'],
      ['Akzeptanz', 'Achtsamkeit', 'kognitive Defusion', 'Werteorientierung', 'psychische Flexibilität', 'Validierung', 'Radikale Akzeptanz'],
      ['prädisponierende Faktoren', 'auslösende Faktoren', 'aufrechterhaltende Faktoren', 'Schutzfaktoren', 'Risikofaktoren'],
      ['auslösend', 'aufrechterhaltend', 'prädisponierend', 'stabilisierend', 'verstärkend', 'protektiv'],
      ['horizontale Verhaltensanalyse', 'vertikale Verhaltensanalyse', 'Makroanalyse', 'Mikroanalyse', 'PlanAnalyse'],
      ['Diathese-Stress-Modell', 'Zwei-Faktoren-Modell', 'Teufelskreismodell', 'Vulnerabilitäts-Stress-Modell', 'SORKC-Modell'],
      ['1. Welle', '2. Welle', '3. Welle'],
      ['kognitiv', 'emotional', 'physiologisch', 'motorisch', 'behavioural', 'vegetativ'],

      // --- FREUDdle: Psychodynamik & Psychoanalyse ---
      ['Unbewusstes', 'Vorbewusstes', 'Bewusstes'],
      ['unbewusst', 'vorbewusst', 'bewusst', 'verdrängt', 'abgespalten', 'latent', 'manifest'],
      ['Es', 'Ich', 'Über-Ich', 'Ich-Ideal', 'Selbst'],
      ['Lustprinzip', 'Realitätsprinzip', 'Moralprinzip', 'Wiederholungszwang', 'Konstanzprinzip'],
      ['Primärprozess', 'Sekundärprozess', 'Traumarbeit', 'Kompromissbildung', 'Sublimierung'],
      ['Verdrängung', 'Projektion', 'projektive Identifizierung', 'Spaltung', 'Regression', 'Fixierung', 'Reaktionsbildung', 'Verschiebung', 'Rationalisierung', 'Intellektualisierung', 'Sublimierung', 'Verleugnung', 'Isolierung', 'Ungeschehenmachen', 'Idealisierung', 'Entwertung'],
      ['Übertragung', 'Gegenübertragung', 'Widerstand', 'Deutung', 'Klärung', 'Konfrontation', 'Durcharbeiten', 'Arbeitsbündnis'],
      ['freie Assoziation', 'gleichschwebende Aufmerksamkeit', 'Abstinenz', 'Neutralität', 'Anonymität', 'Grundregel'],
      ['Holding', 'Containing', 'Mentalisierung', 'Spiegelung', 'Triangulierung', 'Objektkonstanz'],
      ['Konfliktpathologie', 'Strukturpathologie', 'Traumafolge', 'Ich-Schwäche', 'Neurosenstruktur'],
      ['Konflikt', 'Struktur', 'Abwehr', 'Kompromiss', 'Trieb', 'Objektbeziehung', 'Bindung'],
      ['manifester Trauminhalt', 'latenter Traumgedanke', 'Traumarbeit', 'sekundäre Bearbeitung', 'Tagesrest'],
      ['Verdichtung', 'Verschiebung', 'Symbolisierung', 'sekundäre Bearbeitung', 'Dramatisierung'],
      ['orale Phase', 'anale Phase', 'phallische Phase', 'Latenzphase', 'genitale Phase', 'ödipale Phase'],
      ['oral', 'anal', 'phallisch', 'latenz', 'genital', 'ödipal', 'präödipal'],
      ['Hypnose', 'Katharsis', 'Abreagieren', 'Suggestion', 'freie Assoziation', 'Deutung'],
      ['Metapsychologie', 'Hermeneutik', 'Naturwissenschaft', 'Neurophysiologie', 'Sinnverstehen', 'Kausalität'],
      ['klassische Psychoanalyse', 'tiefenpsychologisch fundierte Psychotherapie', 'Kurzzeitpsychotherapie', 'Fokaltherapie', 'analytische Psychotherapie'],

      // --- HUMANdle: Humanistische Psychotherapie ---
      ['Empathie', 'Kongruenz', 'bedingungsfreie positive Wertschätzung', 'Echtheit', 'Akzeptanz', 'Präsenz', 'Transparenz'],
      ['Wertschätzung', 'Empathie', 'Kongruenz', 'Akzeptanz', 'Echtheit', 'Wärme', 'Validierung'],
      ['Aktualisierungstendenz', 'Selbstaktualisierung', 'Inkongruenz', 'Selbstkonzept', 'organismisches Erleben', 'Bewertungsbedingungen'],
      ['Inkongruenz', 'Kongruenz', 'Dissonanz', 'Ambivalenz', 'Entfremdung', 'Abwehr'],
      ['Als-ob-Qualität', 'Nicht-Direktivität', 'Machtverzicht', 'Selbstexploration', 'Verbalisierung', 'Spiegelung'],
      ['Hier und Jetzt', 'Figur-Grund-Prozess', 'Kontaktgrenze', 'unabgeschlossene Gestalt', 'Leerer Stuhl', 'Gewahrsein'],
      ['Focusing', 'Felt Sense', 'Emotionsfokussierte Therapie', 'Gestalttherapie', 'Logotherapie', 'Psychodrama', 'Existenzanalyse'],
      ['primäre Emotionen', 'sekundäre Emotionen', 'instrumentelle Emotionen', 'maladaptive Emotionen', 'adaptive Emotionen'],
      ['paradoxe Intention', 'Dereflexion', 'Sinnfindung', 'Rollentausch', 'Doppeln', 'Spiegeln'],
      ['Autonomie', 'Bindung', 'Kompetenz', 'Selbstwerterhöhung', 'Orientierung', 'Kontrolle', 'Selbstbestimmung', 'Zugehörigkeit'],
      ['Dodo-Bird-Verdikt', 'allgemeine Wirkfaktoren', 'spezifische Techniken', 'therapeutische Allianz', 'Effektstärke', 'Metaanalyse', 'Evidenzbasierung'],
      ['Heterogenität', 'Homogenität', 'Vielfalt', 'Einheitlichkeit', 'Pluralität', 'Kohärenz'],
      ['heterogen', 'homogen', 'vielfältig', 'einheitlich', 'pluralistisch', 'integrativ'],
      ['Menschenbild', 'Störungstheorie', 'Therapietheorie', 'Veränderungstheorie', 'Grundhaltung', 'Methodenlehre'],

      // --- SYSTEMdle: Systemische Therapie ---
      ['Autopoiese', 'Allopoiese', 'Homöostase', 'Morphogenese', 'Emergenz', 'Perturbation', 'Selbstorganisation'],
      ['Kybernetik 1. Ordnung', 'Kybernetik 2. Ordnung', 'lineare Kausalität', 'zirkuläre Kausalität'],
      ['operationale Geschlossenheit', 'strukturelle Kopplung', 'informationelle Offenheit', 'energetische Offenheit', 'Selbstreferenz'],
      ['Äquifinalität', 'Multifinalität', 'Homöostase', 'Morphogenese', 'Zirkularität', 'Emergenz'],
      ['zirkulär', 'linear', 'rekursiv', 'systemisch', 'kausal', 'kontextuell', 'relational'],
      ['Ursache', 'Wirkung', 'Wechselwirkung', 'Rückkopplung', 'Auslöser', 'Bedingung'],
      ['Konstruktivismus', 'radikaler Konstruktivismus', 'sozialer Konstruktivismus', 'Realismus', 'Objektivismus', 'Positivismus'],
      ['Viabilität', 'Objektivität', 'Wahrheit', 'Brauchbarkeit', 'Plausibilität', 'Realität'],
      ['positive Rückkopplung', 'negative Rückkopplung', 'Selbstregulation', 'Eskalation', 'Stabilisierung'],
      ['diffuse Grenzen', 'starre Grenzen', 'klare Grenzen', 'durchlässige Grenzen', 'offene Grenzen'],
      ['Triangulation', 'Koalition', 'Allianz', 'Parentifizierung', 'Verstrickung', 'Loslösung', 'Delegation'],
      ['Symmetrie', 'Komplementarität', 'Metakommunikation', 'Doppelbindung', 'Interpunktion', 'Eskalation'],
      ['Inhaltsaspekt', 'Beziehungsaspekt', 'Appellaspekt', 'Selbstoffenbarung', 'Metakommunikation'],
      ['Symptomträger', 'Indexpatient', 'Subsystem', 'Bezugssystem', 'Helfer-System', 'Problemsystem'],
      ['zirkuläres Fragen', 'Wunderfrage', 'Skalierungsfrage', 'Ausnahmefrage', 'hypothetische Frage', 'Verschlimmerungsfrage'],
      ['Reframing', 'positive Konnotation', 'paradoxe Intervention', 'Symptomverschreibung', 'Externalisierung', 'Umdeutung'],
      ['Genogramm', 'Familienskulptur', 'Systembrett', 'Reflecting Team', 'Zeitlinie', 'Netzwerkkarte'],
      ['Joining', 'Allparteilichkeit', 'Neutralität', 'Hypothesenbildung', 'Auftragsklärung', 'Ressourcenorientierung', 'Lösungsorientierung', 'Splitting'],

      // --- Theoretiker & Autor:innen (nach Schulen gruppiert!) ---
      ['Freud', 'Breuer', 'Jung', 'Adler', 'Klein', 'Winnicott', 'Bowlby', 'Kohut', 'Kernberg', 'Fonagy', 'Charcot', 'Erikson', 'Ferenczi'],
      ['Pavlov', 'Skinner', 'Watson', 'Thorndike', 'Bandura', 'Wolpe', 'Beck', 'Ellis', 'Kanfer', 'Meichenbaum', 'Linehan', 'Hayes', 'Young', 'Grawe', 'Seligman'],
      ['Rogers', 'Perls', 'Maslow', 'Yalom', 'Frankl', 'Gendlin', 'Greenberg', 'Moreno', 'Buber', 'Kriz', 'Wampold', 'Elliott'],
      ['Bateson', 'Watzlawick', 'Luhmann', 'Maturana', 'Varela', 'Minuchin', 'Selvini Palazzoli', 'de Shazer', 'Satir', 'Stierlin', 'von Foerster', 'von Glasersfeld', 'Andersen', 'White', 'Ludewig'],
      ['Kraepelin', 'Bleuler', 'Jaspers', 'Schneider', 'Kretschmer', 'Huber'],

      // --- Allgemeine klinisch-wissenschaftliche Kontraste ---
      ['intern', 'extern', 'intrinsisch', 'extrinsisch', 'situativ', 'dispositionell'],
      ['reduziert', 'gesteigert', 'vermindert', 'erhöht', 'verlangsamt', 'beschleunigt', 'abgeschwächt', 'blockiert'],
      ['schleppend', 'stockend', 'gehemmt', 'beschleunigt', 'sprunghaft', 'abgehackt', 'zähflüssig'],
      ['verfestigt', 'flüchtig', 'wechselhaft', 'unkorrigierbar', 'korrigierbar', 'überwertig', 'schwankend'],
      ['überdauernd', 'vorübergehend', 'episodisch', 'situativ', 'flüchtig', 'phasisch', 'reaktiv'],
      ['organismisch', 'intrapsychisch', 'interpersonal', 'kognitiv', 'behavioural', 'systemisch', 'somatisch'],
      ['Konflikte', 'Strukturen', 'Abwehrmechanismen', 'Kompromisse', 'Objektbeziehungen', 'Bindungsmuster'],
      ['stabil', 'instabil', 'wechselnd', 'konstant', 'fluktuierend', 'schwankend', 'starr'],
      ['gleichzeitig', 'nacheinander', 'wechselweise', 'periodisch', 'spontan', 'reaktiv'],
      ['spontan', 'reaktiv', 'situationsgebunden', 'ausgelöst', 'willkürlich', 'unwillkürlich'],
      ['multiple', 'einzelne', 'isolierte', 'wechselnde', 'konstante', 'diffuse'],
      ['psychisch', 'somatisch', 'organisch', 'vegetativ', 'sozial', 'kognitiv', 'affektiv'],
      ['Vermeidung', 'Flucht', 'Konfrontation', 'Bewältigung', 'Sicherheitsverhalten', 'Kontrolle'],
      ['Belastung', 'Entlastung', 'Überforderung', 'Anspannung', 'Erregung', 'Erschöpfung'],
      ['Beziehung', 'Allianz', 'Bindung', 'Interaktion', 'Kommunikation', 'Abgrenzung']
    ];

    // Pre-index FINE_CONTRASTS for fast exact & inflected stem lookup
    var CONTRAST_INDEX = [];
    (function buildContrastIndex() {
      for (var c = 0; c < FINE_CONTRASTS.length; c++) {
        var cluster = FINE_CONTRASTS[c];
        var entries = [];
        for (var i = 0; i < cluster.length; i++) {
          var raw = toSwissGerman(cluster[i]);
          entries.push({
            raw: raw,
            norm: normKey(raw),
            wc: countWords(raw),
            isCap: isWordCap(raw)
          });
        }
        CONTRAST_INDEX.push(entries);
      }
    })();

    // Module Corpus Registry (populated by each module via window.zhawCloze.registerCorpus)
    var corpusTerms = [];
    var corpusTermKeys = Object.create(null);
    var registeredItemIds = Object.create(null);

    function addCorpusCandidate(rawTerm, itemId, group) {
      var clean = toSwissGerman(String(rawTerm || '')
        .replace(/^[\s\-–—•·,.;:()«»"']+/, '')
        .replace(/[\s\-–—•·,.;:()«»"']+$/, '')
        .replace(/\s+/g, ' '));
      if (!clean || clean.length < 2 || clean.length > 56) return;
      var nk = normKey(clean);
      if (!nk || nk.length < 2 || FILLER_WORDS[nk]) return;
      if (countWords(clean) > 5) return;

      var dedupeKey = nk + '|' + String(group || '') + '|' + String(itemId || '');
      if (corpusTermKeys[dedupeKey]) return;
      corpusTermKeys[dedupeKey] = true;

      var toks = nk.split(' ').filter(Boolean);
      var lastTok = toks[toks.length - 1] || nk;
      // Skip uncapitalized raw keyword stems that are actually German nouns (e.g. "assoziation", "gruppe 1-4")
      if (!isWordCap(clean) && toks.length === 1 && /(ung|heit|keit|taet|ion|ik|ismus|schaft)$/.test(nk)) {
        clean = clean.charAt(0).toUpperCase() + clean.slice(1);
      }
      if (/^gruppe\s+\d/i.test(clean)) return;
      corpusTerms.push({
        raw: clean,
        norm: nk,
        itemId: String(itemId || ''),
        group: String(group || ''),
        wc: toks.length,
        isCap: isWordCap(clean),
        hasDigit: /\d/.test(clean),
        suffix: detectGermanSuffix(lastTok),
        len: clean.length
      });
    }

    function registerCorpus(entries) {
      if (!Array.isArray(entries)) return;
      for (var i = 0; i < entries.length; i++) {
        var e = entries[i];
        if (!e) continue;
        var itemId = String(e.id || e.itemId || ('item_' + i));
        if (registeredItemIds[itemId]) continue;
        registeredItemIds[itemId] = true;
        var group = String(e.group || e.domain || e.block || e.k || '');
        var text = String(e.text || '');
        var kws = Array.isArray(e.keywords) ? e.keywords : [];

        // Locate inline surface forms from text when available so casing & phrasing match real sentences
        var normMap = text ? buildNormMap(text) : null;
        var used = [];
        for (var k = 0; k < kws.length; k++) {
          var kw = String(kws[k] || '').trim();
          if (!kw) continue;
          var matchedSurface = '';
          if (normMap) {
            var hit = locateKeywordInText(text, normMap, kw, used);
            if (hit) {
              used.push(hit);
              matchedSurface = text.slice(hit.start, hit.end);
            }
          }
          if (matchedSurface) {
            addCorpusCandidate(matchedSurface, itemId, group);
          } else if (kw.indexOf('/') !== -1) {
            var parts = kw.split('/');
            for (var p = 0; p < parts.length; p++) {
              addCorpusCandidate(parts[p], itemId, group);
            }
          } else {
            addCorpusCandidate(kw, itemId, group);
          }
        }
      }
    }

    // German surface form harmony: match capitalization & adjective/participle inflection of `answer`
    function applyAdjectiveInflection(baseWord, suffix) {
      if (!suffix) return baseWord;
      var w = toSwissGerman(String(baseWord || '').trim());
      if (!w) return w;
      if (w.slice(-suffix.length).toLowerCase() === suffix) return w;
      // Handle adjectives ending in -e (e.g. "müde" + "en" -> "müden")
      if (w.slice(-1).toLowerCase() === 'e' && /^e[nrms]?$/.test(suffix)) {
        return w.slice(0, -1) + suffix;
      }
      // Handle adjectives ending in -el (e.g. "flexibel" + "e" -> "flexible", "labil" stays "labile")
      if (/el$/i.test(w) && w.length >= 5 && /^e[nrms]?$/.test(suffix)) {
        return w.slice(0, -2) + 'l' + suffix;
      }
      return w + suffix;
    }

    function adaptSurfaceForm(candidate, answer, matchedBase) {
      var cand = toSwissGerman(String(candidate || '').trim());
      var ans = String(answer || '').trim();
      if (!cand || !ans) return cand;

      // Single-word adjective/participle inflection harmony when matched against a curated base form
      if (matchedBase && countWords(cand) === 1 && countWords(ans) === 1 && countWords(matchedBase) === 1) {
        var ansLower = ans.toLowerCase();
        var baseLower = matchedBase.toLowerCase();
        var infSuffix = '';
        if (ansLower.indexOf(baseLower) === 0 && ansLower.length > baseLower.length) {
          var tail = ansLower.slice(baseLower.length);
          if (/^(e|en|er|es|em)$/.test(tail)) {
            infSuffix = tail;
          }
        } else if (baseLower.slice(-1) === 'e' && ansLower.indexOf(baseLower.slice(0, -1)) === 0) {
          var tailE = ansLower.slice(baseLower.length - 1);
          if (/^(e|en|er|es|em)$/.test(tailE)) {
            infSuffix = tailE;
          }
        }
        if (infSuffix && !isWordCap(cand)) {
          cand = applyAdjectiveInflection(cand, infSuffix);
        }
      }

      // Multi-word leading adjective inflection harmony (e.g. "positiver Verstärkung" -> "negativer Verstärkung")
      if (matchedBase && countWords(cand) >= 2 && countWords(ans) >= 2 && countWords(matchedBase) >= 2) {
        var ansWords = ans.split(/\s+/);
        var baseWords = matchedBase.split(/\s+/);
        var candWords = cand.split(/\s+/);
        var a0 = ansWords[0].toLowerCase();
        var b0 = baseWords[0].toLowerCase();
        if (a0 !== b0 && !isWordCap(ansWords[0]) && !isWordCap(candWords[0])) {
          var stemB0 = b0.replace(/(e|en|er|es|em)$/, '');
          var stemA0 = a0.replace(/(e|en|er|es|em)$/, '');
          if (stemB0.length >= 4 && stemA0 === stemB0) {
            var aEnd = a0.slice(stemA0.length);
            var c0Stem = candWords[0].replace(/(e|en|er|es|em)$/i, '');
            if (c0Stem.length >= 4 && /^(e|en|er|es|em)?$/.test(aEnd)) {
              candWords[0] = applyAdjectiveInflection(c0Stem, aEnd);
              cand = candWords.join(' ');
            }
          }
        }
      }

      // Capitalization harmony (skip acronyms/ICD codes)
      if (!isLikelyAcronym(cand) && !/^[A-Z]\d/.test(cand)) {
        var ansCap = isWordCap(ans);
        var candCap = isWordCap(cand);
        if (ansCap && !candCap) {
          cand = cand.charAt(0).toUpperCase() + cand.slice(1);
        } else if (!ansCap && candCap && countWords(cand) === 1 && matchedBase) {
          // Only lowercase single words when adapted from an adjective/verb contrast cluster
          cand = cand.charAt(0).toLowerCase() + cand.slice(1);
        }
      }

      return cand;
    }

    // Specialized distractor generator for durations, ICD codes, years, waves/orders, counts & negations
    function generatePatternDistractors(answer, beforeText, afterText) {
      var ans = toSwissGerman(String(answer || '').trim());
      var out = [];

      // 1. ICD-10/11 diagnostic code (e.g. F32, F41.0, F60.3, F33.2)
      var icdMatch = ans.match(/^([A-Z])(\d{2})(?:\.(\d))?$/);
      if (icdMatch) {
        var letter = icdMatch[1];
        var major = parseInt(icdMatch[2], 10);
        var sub = icdMatch[3] !== undefined ? parseInt(icdMatch[3], 10) : -1;
        if (sub >= 0) {
          var subDeltas = [1, -1, 2, -2, 3];
          for (var sd = 0; sd < subDeltas.length; sd++) {
            var ns = sub + subDeltas[sd];
            if (ns >= 0 && ns <= 9 && ns !== sub) {
              out.push(letter + (major < 10 ? '0' : '') + major + '.' + ns);
            }
          }
        } else {
          var majDeltas = [1, -1, 2, -2, 3];
          for (var md = 0; md < majDeltas.length; md++) {
            var nm = major + majDeltas[md];
            if (nm >= 0 && nm <= 99 && nm !== major) {
              out.push(letter + (nm < 10 ? '0' : '') + nm);
            }
          }
        }
        return out;
      }

      // 2. Clinical duration phrases (preserving optional leading prefix like "mind.", "mindestens", "≥", "über", "seit")
      var durMatch = ans.match(/^((?:mind\.?|mindestens|über|seit|ab|ca\.?|≥|>|<)\s+)?(\d+(?:[.,]\d+)?)\s*(Minuten?|Stunden?|Tage?n?|Wochen?|Monate?n?|Jahre?n?)$/i);
      if (durMatch) {
        var pref = durMatch[1] || '';
        var num = parseFloat(durMatch[2].replace(',', '.'));
        var unitRaw = durMatch[3];
        var unitLow = unitRaw.toLowerCase();
        var isDativN = /n$/.test(unitLow) && !/wochen$|minuten$|stunden$/.test(unitLow);
        var dativeSuffix = isDativN ? 'n' : '';
        var ladders = [];
        if (/^minut/.test(unitLow)) {
          ladders = ['2 Minuten', '5 Minuten', '10 Minuten', '15 Minuten', '30 Minuten', '60 Minuten'];
        } else if (/^stund/.test(unitLow)) {
          ladders = ['1 Stunde', '6 Stunden', '12 Stunden', '24 Stunden', '48 Stunden', '72 Stunden'];
        } else if (/^tag/.test(unitLow)) {
          ladders = ['2 Tage' + dativeSuffix, '4 Tage' + dativeSuffix, '7 Tage' + dativeSuffix, '1 Woche', '2 Wochen', '14 Tage' + dativeSuffix];
        } else if (/^woch/.test(unitLow)) {
          ladders = ['4 Tage' + dativeSuffix, '1 Woche', '2 Wochen', '4 Wochen', '6 Wochen', '3 Monate' + dativeSuffix, '6 Monate' + dativeSuffix];
        } else if (/^monat/.test(unitLow)) {
          ladders = ['2 Wochen', '1 Monat', '3 Monate' + dativeSuffix, '6 Monate' + dativeSuffix, '12 Monate' + dativeSuffix, '2 Jahre' + dativeSuffix];
        } else if (/^jahr/.test(unitLow)) {
          ladders = ['6 Monate' + dativeSuffix, '1 Jahr', '2 Jahre' + dativeSuffix, '3 Jahre' + dativeSuffix, '5 Jahre' + dativeSuffix];
        }
        // Pick closest neighbors around current value
        var curKey = normKey(num + ' ' + unitRaw);
        var curIdx = -1;
        for (var li = 0; li < ladders.length; li++) {
          if (normKey(ladders[li]) === curKey) { curIdx = li; break; }
        }
        var orderedLadders = [];
        if (curIdx !== -1) {
          var offsets = [-1, 1, -2, 2, -3, 3];
          for (var oi = 0; oi < offsets.length; oi++) {
            var idx = curIdx + offsets[oi];
            if (idx >= 0 && idx < ladders.length) orderedLadders.push(ladders[idx]);
          }
        } else {
          orderedLadders = ladders;
        }
        for (var k = 0; k < orderedLadders.length; k++) {
          var candDur = (pref + orderedLadders[k]).trim();
          if (normKey(candDur) !== normKey(ans)) out.push(candDur);
        }
        return out;
      }

      // 3. Year (1800–2026)
      if (/^(18\d\d|19\d\d|20[0-2]\d)$/.test(ans)) {
        var yr = parseInt(ans, 10);
        var yDeltas = [-8, 6, -15, 12, -4, 18];
        for (var yi = 0; yi < yDeltas.length; yi++) {
          var ny = yr + yDeltas[yi];
          if (ny >= 1840 && ny <= 2025 && ny !== yr) out.push(String(ny));
        }
        return out;
      }

      // 4. "X von Y" or "X von Y Noun" (e.g. "3 von 6", "2 von 3 Hauptsymptomen")
      var ratioMatch = ans.match(/^((?:mind\.?|mindestens|≥)\s+)?(\d+)\s+von\s+(\d+)(\s+.+)?$/i);
      if (ratioMatch) {
        var rPref = ratioMatch[1] || '';
        var n1 = parseInt(ratioMatch[2], 10);
        var n2 = parseInt(ratioMatch[3], 10);
        var rTail = ratioMatch[4] || '';
        var rCands = [
          [Math.max(1, n1 - 1), n2],
          [Math.min(n2, n1 + 1), n2],
          [n1, n2 + 1],
          [Math.max(1, n1 + 1), n2 + 1],
          [Math.max(1, n1 - 1), Math.max(2, n2 - 1)]
        ];
        for (var ri = 0; ri < rCands.length; ri++) {
          var aN = rCands[ri][0];
          var bN = rCands[ri][1];
          if (aN <= bN && (aN !== n1 || bN !== n2)) {
            out.push((rPref + aN + ' von ' + bN + rTail).trim());
          }
        }
        return out;
      }

      // 5. Range + noun (e.g. "4–5 Symptome", "2-3 Episoden")
      var rangeMatch = ans.match(/^((?:mind\.?|mindestens)\s+)?(\d+)\s*([–\-]|bis)\s*(\d+)(\s+.+)?$/i);
      if (rangeMatch) {
        var rgPref = rangeMatch[1] || '';
        var lo = parseInt(rangeMatch[2], 10);
        var sep = rangeMatch[3];
        var hi = parseInt(rangeMatch[4], 10);
        var rgTail = rangeMatch[5] || '';
        var span = Math.max(1, hi - lo);
        var shifts = [-2, 2, -1, 3, 1];
        for (var si = 0; si < shifts.length; si++) {
          var nlo = lo + shifts[si];
          var nhi = nlo + span;
          if (nlo >= 1 && nlo !== lo) {
            out.push((rgPref + nlo + (sep === 'bis' ? ' bis ' : sep) + nhi + rgTail).trim());
          }
        }
        return out;
      }

      // 6. Ordinal + noun (e.g. "1. Ordnung", "2. Welle", "3. Phase")
      var ordMatch = ans.match(/^(\d+)\.\s+(.+)$/);
      if (ordMatch) {
        var onum = parseInt(ordMatch[1], 10);
        var otail = ordMatch[2];
        var oCands = [1, 2, 3, 4, 5];
        for (var oi2 = 0; oi2 < oCands.length; oi2++) {
          if (oCands[oi2] !== onum) out.push(oCands[oi2] + '. ' + otail);
        }
        return out;
      }

      // 7. Count + noun (e.g. "2 Hauptsymptome", "3 Zusatzsymptome", "7 Stufen", "4 Phasen", "7-stufiges")
      var countMatch = ans.match(/^((?:mind\.?|mindestens|≥)\s+)?(\d+)(\s+|\-)([A-Za-zÄÖÜäöü][A-Za-zÄÖÜäöü\-]*)$/);
      if (countMatch) {
        var cPref = countMatch[1] || '';
        var cNum = parseInt(countMatch[2], 10);
        var cSep = countMatch[3];
        var cNoun = countMatch[4];
        var cDeltas = [-1, 1, 2, -2, 3];
        for (var ci = 0; ci < cDeltas.length; ci++) {
          var nc = cNum + cDeltas[ci];
          if (nc >= 1 && nc !== cNum) {
            var nounAdj = cNoun;
            if (nc === 1 && /symptome$/i.test(nounAdj)) nounAdj = nounAdj.slice(0, -1);
            else if (nc === 1 && /symptomen$/i.test(nounAdj)) nounAdj = nounAdj.slice(0, -2);
            else if (nc === 1 && /episoden$/i.test(nounAdj)) nounAdj = nounAdj.slice(0, -1);
            else if (nc === 1 && /stufen$/i.test(nounAdj)) nounAdj = nounAdj.slice(0, -1);
            else if (nc === 1 && /phasen$/i.test(nounAdj)) nounAdj = nounAdj.slice(0, -1);
            else if (nc === 1 && /kriterien$/i.test(nounAdj)) nounAdj = nounAdj.replace(/en$/i, 'um');
            out.push((cPref + nc + cSep + nounAdj).trim());
          }
        }
        return out;
      }

      // 8. Standalone integer (e.g. "2", "3", "6")
      if (/^\d{1,3}$/.test(ans)) {
        var nVal = parseInt(ans, 10);
        var step = nVal >= 20 ? 5 : nVal >= 10 ? 2 : 1;
        var nDeltas = [-step, step, step * 2, -step * 2, step * 3];
        for (var ni = 0; ni < nDeltas.length; ni++) {
          var nn = nVal + nDeltas[ni];
          if (nn >= 1 && nn !== nVal) out.push(String(nn));
        }
        return out;
      }

      // 9. Written German numerals (e.g. "zwei", "drei", "vier", "sechs", "erste", "zweite")
      var cardWords = ['zwei', 'drei', 'vier', 'fünf', 'sechs', 'sieben', 'acht', 'neun', 'zehn'];
      var ansLow = ans.toLowerCase();
      var cardIdx = cardWords.indexOf(ansLow);
      if (cardIdx !== -1) {
        var cOff = [-1, 1, -2, 2, 3];
        for (var wi = 0; wi < cOff.length; wi++) {
          var wj = cardIdx + cOff[wi];
          if (wj >= 0 && wj < cardWords.length) {
            var wCand = cardWords[wj];
            if (isWordCap(ans)) wCand = wCand.charAt(0).toUpperCase() + wCand.slice(1);
            out.push(wCand);
          }
        }
        return out;
      }

      // 10. Negation / exclusion phrases (e.g. "ohne organische Erklärung", "KEINE Psychose", "kein Funktionsverlust")
      var negPrefixMatch = ans.match(/^(ohne|keine?n?|nicht)\s+(.+)$/i);
      if (negPrefixMatch) {
        var negWord = negPrefixMatch[1];
        var negCore = negPrefixMatch[2];
        var nLow = negWord.toLowerCase();
        var isAllCapsNeg = negWord.length >= 3 && negWord === negWord.toUpperCase();
        var isCapNeg = isWordCap(negWord);
        function fmtPref(p) {
          if (isAllCapsNeg) return p.toUpperCase();
          if (isCapNeg) return p.charAt(0).toUpperCase() + p.slice(1);
          return p;
        }
        if (nLow === 'ohne') {
          out.push(fmtPref('mit') + ' ' + negCore);
          out.push(fmtPref('nur bei') + ' ' + negCore);
          out.push(fmtPref('trotz') + ' ' + negCore);
        } else if (nLow === 'nicht') {
          out.push(fmtPref('stets') + ' ' + negCore);
          out.push(fmtPref('immer') + ' ' + negCore);
          out.push(fmtPref('meistens') + ' ' + negCore);
        } else {
          out.push(fmtPref('mit') + ' ' + negCore);
          out.push(fmtPref('stets') + ' ' + negCore);
          out.push(fmtPref('häufig') + ' ' + negCore);
        }
        // Also generate subtle core-swapped variants if core matches a curated contrast
        var coreContrasts = lookupCuratedContrasts(negCore, negCore);
        for (var cc = 0; cc < coreContrasts.length && cc < 3; cc++) {
          out.push(negWord + ' ' + coreContrasts[cc]);
        }
        return out;
      }

      return out;
    }

    // Lookup curated minimal-pair contrasts (exact match OR German inflected stem match)
    function lookupCuratedContrasts(answer, kw) {
      var ansNorm = normKey(answer);
      var kwNorm = normKey(kw || '');
      var results = [];
      var seen = Object.create(null);

      function collectFromCluster(cluster, matchedEntry) {
        for (var j = 0; j < cluster.length; j++) {
          var sib = cluster[j];
          if (sib.norm === matchedEntry.norm || sib.norm === ansNorm) continue;
          var adapted = adaptSurfaceForm(sib.raw, answer, matchedEntry.raw);
          var ak = normKey(adapted);
          if (!ak || ak === ansNorm || seen[ak]) continue;
          seen[ak] = true;
          results.push(adapted);
        }
      }

      // Pass A: exact match against cluster entry
      for (var c = 0; c < CONTRAST_INDEX.length; c++) {
        var cl = CONTRAST_INDEX[c];
        for (var i = 0; i < cl.length; i++) {
          if (cl[i].norm === ansNorm || (kwNorm && cl[i].norm === kwNorm)) {
            collectFromCluster(cl, cl[i]);
            break;
          }
        }
      }

      // Pass B: inflected / stem match (e.g. "verlangsamten" -> "verlangsamt", "positiver Verstärkung" -> "positive Verstärkung")
      if (results.length < 3) {
        var ansWords = ansNorm.split(' ').filter(Boolean);
        for (var c2 = 0; c2 < CONTRAST_INDEX.length; c2++) {
          var cl2 = CONTRAST_INDEX[c2];
          for (var i2 = 0; i2 < cl2.length; i2++) {
            var entry = cl2[i2];
            if (entry.wc !== ansWords.length) continue;
            var eWords = entry.norm.split(' ').filter(Boolean);
            var matched = false;
            if (ansWords.length === 1 && ansWords[0].length >= 5 && entry.norm.length >= 5) {
              var aW = ansWords[0];
              var eW = entry.norm;
              // Exact inflection check: base + (e|en|er|es|em|s)
              var strippedA = aW.replace(/(e|en|er|es|em|s)$/, '');
              var strippedE = eW.replace(/(e|en|er|es|em|s)$/, '');
              if (strippedA.length >= 4 && strippedA === strippedE) {
                matched = true;
              }
            } else if (ansWords.length >= 2) {
              var allWordsStemMatch = true;
              for (var wi = 0; wi < ansWords.length; wi++) {
                var sa = ansWords[wi].replace(/(e|en|er|es|em|s)$/, '');
                var se = eWords[wi].replace(/(e|en|er|es|em|s)$/, '');
                if (sa !== se) {
                  allWordsStemMatch = false;
                  break;
                }
              }
              if (allWordsStemMatch) matched = true;
            }
            if (matched) {
              collectFromCluster(cl2, entry);
              break;
            }
          }
        }
      }

      return results;
    }

    // Check if candidate is too close to the exact answer (trivial inflection duplicate rather than genuine contrast)
    function isTrivialDuplicate(candNorm, ansNorm) {
      if (candNorm === ansNorm) return true;
      var cToks = candNorm.split(' ').filter(Boolean);
      var aToks = ansNorm.split(' ').filter(Boolean);
      if (cToks.length === 1 && aToks.length === 1) {
        var cs = cToks[0].replace(/(e|en|er|es|em|s|n)$/, '');
        var as = aToks[0].replace(/(e|en|er|es|em|s|n)$/, '');
        if (cs.length >= 4 && cs === as) return true;
        if (Math.abs(cToks[0].length - aToks[0].length) <= 2 &&
            (cToks[0].indexOf(aToks[0]) === 0 || aToks[0].indexOf(cToks[0]) === 0)) {
          return true;
        }
      } else if (cToks.length === aToks.length && cToks.length >= 2) {
        var allSameStem = true;
        for (var ti = 0; ti < cToks.length; ti++) {
          var cts = cToks[ti].replace(/(e|en|er|es|em|s|n)$/, '');
          var ats = aToks[ti].replace(/(e|en|er|es|em|s|n)$/, '');
          if (cts !== ats) { allSameStem = false; break; }
        }
        if (allSameStem) return true;
      }
      return false;
    }

    // Check strict zero cross-blank leakage + zero visible-text leakage
    function isForbiddenCandidate(candNorm, ansNorm, otherBlanksNorms, otherBlankTokens, visibleTextNorm, allowVisible) {
      if (!candNorm || candNorm.length < 1) return true;
      if (isTrivialDuplicate(candNorm, ansNorm)) return true;

      // HARD RULE 1: NEVER match any OTHER blank's answer or keyword in the same Lückentext!
      if (otherBlanksNorms[candNorm]) return true;
      var cToks = candNorm.split(' ').filter(Boolean);
      if (cToks.length === 1) {
        var cStem = cToks[0].replace(/(e|en|er|es|em|s)$/, '');
        if (cStem.length >= 4 && otherBlankTokens[cStem]) return true;
      } else {
        // Multi-word candidate must not match any other blank's core phrase
        for (var obKey in otherBlanksNorms) {
          if (!Object.prototype.hasOwnProperty.call(otherBlanksNorms, obKey)) continue;
          if (obKey.length >= 5 && (candNorm === obKey || candNorm.indexOf(obKey) !== -1 || obKey.indexOf(candNorm) !== -1)) {
            return true;
          }
        }
      }

      // HARD RULE 2: Avoid terms already visibly printed verbatim in the surrounding visible text
      if (!allowVisible && visibleTextNorm && candNorm.length >= 4) {
        if ((' ' + visibleTextNorm + ' ').indexOf(' ' + candNorm + ' ') !== -1) {
          return true;
        }
      }

      return false;
    }

    function scoreCorpusCandidate(cand, ansMeta, itemGroup, seedSalt) {
      var score = 0;
      if (itemGroup && cand.group && cand.group === itemGroup) score += 48;
      if (cand.wc === ansMeta.wc) score += 32;
      else if (Math.abs(cand.wc - ansMeta.wc) === 1) score += 6;
      else score -= 30;

      if (cand.isCap === ansMeta.isCap) score += 24;
      else score -= 18;

      if (cand.hasDigit !== ansMeta.hasDigit) score -= 45;

      if (ansMeta.suffix && cand.suffix === ansMeta.suffix) score += 22;

      // Fine compound contrast bonus: shared prefix >= 4 chars with contrasting tail
      // (e.g. "Gedanken-entzug" vs "Gedanken-eingebung", "Affekt-labilität" vs "Affekt-inkontinenz")
      if (cand.wc === 1 && ansMeta.wc === 1 && cand.norm.length >= 7 && ansMeta.norm.length >= 7) {
        var commonPref = 0;
        var maxP = Math.min(cand.norm.length, ansMeta.norm.length);
        while (commonPref < maxP && cand.norm.charAt(commonPref) === ansMeta.norm.charAt(commonPref)) {
          commonPref++;
        }
        if (commonPref >= 4 && commonPref <= maxP - 3) {
          score += 36;
        }
        // Shared compound tail >= 5 chars (e.g. "Verfolgungs-wahn" vs "Beziehungs-wahn")
        var commonSuf = 0;
        while (commonSuf < maxP && cand.norm.charAt(cand.norm.length - 1 - commonSuf) === ansMeta.norm.charAt(ansMeta.norm.length - 1 - commonSuf)) {
          commonSuf++;
        }
        if (commonSuf >= 5 && commonSuf <= maxP - 3) {
          score += 30;
        }
      }

      // Multi-word partial overlap bonus (same head noun or modifier, contrasting other word)
      if (cand.wc >= 2 && ansMeta.wc >= 2) {
        var cSet = cand.norm.split(' ');
        var aSet = ansMeta.norm.split(' ');
        var sharedW = 0;
        for (var i = 0; i < cSet.length; i++) {
          if (cSet[i].length >= 4 && aSet.indexOf(cSet[i]) !== -1) sharedW++;
        }
        if (sharedW > 0 && sharedW < Math.max(cSet.length, aSet.length)) {
          score += 26;
        }
      }

      // Length similarity (prevents dropdown width from giving away the answer)
      var lenDiff = Math.abs(cand.len - ansMeta.len);
      score += Math.max(0, 14 - lenDiff);

      // Deterministic variety jitter
      score += (hashString32(cand.norm + '|' + seedSalt) % 7);
      return score;
    }

    // Emergency clean domain fallback pool (used only if corpus is empty & no curated cluster matched)
    var EMERGENCY_FALLBACKS_CAP = [
      'Realitätsprüfung', 'Affektregulation', 'Krankheitseinsicht', 'Verhaltensanalyse',
      'Funktionsniveau', 'Differenzialdiagnose', 'Selbstkonzept', 'Beziehungsmuster',
      'Wahrnehmungsverzerrung', 'Bewältigungsstrategie', 'Verlaufskriterium', 'Kontextfaktor'
    ];
    var EMERGENCY_FALLBACKS_LOW = [
      'situationsgebunden', 'überdauernd', 'wechselhaft', 'eingeschränkt',
      'unangemessen', 'subjektiv', 'beobachtbar', 'kontextabhängig',
      'reaktiv', 'anhaltend', 'ausgeprägt', 'vermindert'
    ];

    function generateOptionsForBlank(blank, allBlanks, visibleTextNorm, opts) {
      var ans = toSwissGerman(String(blank.answer || '').trim());
      var ansNorm = normKey(ans);
      var itemId = String((opts && opts.itemId) || '');
      var itemGroup = String((opts && opts.group) || '');
      var textSig = String((opts && opts.textSig) || '');
      var duelSeed = (typeof window.zhawDuelSeed === 'number' && window.zhawDuelSeed) ? window.zhawDuelSeed : 1337;
      var seedSalt = itemId + '|' + textSig + '|' + blank.idx + '|' + duelSeed;
      var blankSeed = hashString32(seedSalt);

      // Build strict forbidden maps from ALL OTHER blanks in the same item
      var otherBlanksNorms = Object.create(null);
      var otherBlankTokens = Object.create(null);
      for (var bi = 0; bi < allBlanks.length; bi++) {
        if (bi === blank.idx) continue;
        var ob = allBlanks[bi];
        var obAns = normKey(ob.answer);
        var obKw = normKey(ob.kw);
        if (obAns) otherBlanksNorms[obAns] = true;
        if (obKw) otherBlanksNorms[obKw] = true;
        var obToks = (obAns + ' ' + obKw).split(' ').filter(Boolean);
        for (var ti = 0; ti < obToks.length; ti++) {
          var tStem = obToks[ti].replace(/(e|en|er|es|em|s)$/, '');
          if (tStem.length >= 4 && !FILLER_WORDS[obToks[ti]]) {
            otherBlankTokens[tStem] = true;
          }
        }
      }

      var distractors = [];
      var pickedNorms = Object.create(null);
      pickedNorms[ansNorm] = true;

      function tryAddDistractor(rawCand, allowVisible) {
        if (distractors.length >= 3) return false;
        var clean = toSwissGerman(String(rawCand || '').trim());
        if (!clean) return false;
        var cn = normKey(clean);
        if (!cn || pickedNorms[cn]) return false;
        if (isForbiddenCandidate(cn, ansNorm, otherBlanksNorms, otherBlankTokens, visibleTextNorm, !!allowVisible)) {
          return false;
        }
        pickedNorms[cn] = true;
        distractors.push(clean);
        return true;
      }

      // Tier 0: Pattern-based distractors (durations, ICD codes, years, counts, ordinals, negations)
      var patternCands = generatePatternDistractors(ans, blank.beforeText, blank.afterText);
      if (patternCands.length > 0) {
        var patShuffled = seededShuffle(patternCands, blankSeed ^ 0x517cc1b7);
        for (var pi = 0; pi < patShuffled.length && distractors.length < 3; pi++) {
          tryAddDistractor(patShuffled[pi], false);
        }
        // For tight clinical durations/counts where a number might appear elsewhere in text, allow visible if still < 3
        for (var pi2 = 0; pi2 < patShuffled.length && distractors.length < 3; pi2++) {
          tryAddDistractor(patShuffled[pi2], true);
        }
      }

      // Tier 1: Curated ZHAW minimal-pair clinical contrasts (with German inflection & casing harmony)
      if (distractors.length < 3) {
        var curatedCands = lookupCuratedContrasts(ans, blank.kw);
        if (curatedCands.length > 0) {
          var curShuffled = seededShuffle(curatedCands, blankSeed ^ 0x9e3779b9);
          for (var ci = 0; ci < curShuffled.length && distractors.length < 3; ci++) {
            tryAddDistractor(curShuffled[ci], false);
          }
        }
      }

      // Tier 2 & 3: Module Peer Corpus (same-group preferred, then global module corpus)
      if (distractors.length < 3 && corpusTerms.length > 0) {
        var ansToks = ansNorm.split(' ').filter(Boolean);
        var ansMeta = {
          norm: ansNorm,
          wc: ansToks.length,
          isCap: isWordCap(ans),
          hasDigit: /\d/.test(ans),
          suffix: detectGermanSuffix(ansToks[ansToks.length - 1] || ansNorm),
          len: ans.length
        };

        var scored = [];
        var seenCorp = Object.create(null);
        for (var ci2 = 0; ci2 < corpusTerms.length; ci2++) {
          var ct = corpusTerms[ci2];
          if (itemId && ct.itemId && ct.itemId === itemId) continue;
          if (seenCorp[ct.norm] || pickedNorms[ct.norm]) continue;
          if (ct.len < Math.max(2, Math.floor(ans.length * 0.35)) || ct.len > Math.max(46, ans.length + 18)) continue;
          if (isForbiddenCandidate(ct.norm, ansNorm, otherBlanksNorms, otherBlankTokens, visibleTextNorm, false)) continue;
          seenCorp[ct.norm] = true;
          var adaptedCorp = adaptSurfaceForm(ct.raw, ans, null);
          scored.push({
            raw: adaptedCorp,
            norm: normKey(adaptedCorp),
            score: scoreCorpusCandidate(ct, ansMeta, itemGroup, seedSalt)
          });
        }
        scored.sort(function (a, b) { return b.score - a.score; });
        for (var sc = 0; sc < scored.length && distractors.length < 3; sc++) {
          tryAddDistractor(scored[sc].raw, false);
        }
      }

      // Tier 4: Curated contrasts allowing visible overlap (only if still < 3)
      if (distractors.length < 3) {
        var curatedFallback = lookupCuratedContrasts(ans, blank.kw);
        for (var cf = 0; cf < curatedFallback.length && distractors.length < 3; cf++) {
          tryAddDistractor(curatedFallback[cf], true);
        }
      }

      // Tier 5: Emergency domain fallback pool (guarantees every dropdown always has 4 clean options)
      if (distractors.length < 3) {
        var pool = isWordCap(ans) ? EMERGENCY_FALLBACKS_CAP : EMERGENCY_FALLBACKS_LOW;
        var shPool = seededShuffle(pool, blankSeed ^ 0x85ebca6b);
        for (var ep = 0; ep < shPool.length && distractors.length < 3; ep++) {
          tryAddDistractor(shPool[ep], true);
        }
      }

      var allOpts = [ans].concat(distractors.slice(0, 3));
      return seededShuffle(allOpts, blankSeed ^ 0xc2b2ae35);
    }

    /**
     * Build a Dropdown Cloze specification from one string OR an array of paragraph objects [{ label?, text, optional? }]
     * and a list of keywords.
     * Defaults to inline-only blanks (includeExtras = false) so every blank sits inside real sentence context.
     */
    function build(textOrSections, keywords, opts) {
      var o = opts || {};
      var includeExtras = typeof o.includeExtras === 'boolean' ? o.includeExtras : false;

      var rawSections = Array.isArray(textOrSections)
        ? textOrSections.filter(function (s) { return s && String(s.text || '').trim(); })
        : [{ label: '', text: String(textOrSections || '').trim(), optional: false }];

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
      var visibleParts = [];
      var paragraphs = activeSections.map(function (sd) {
        sd.hits.sort(function (a, b) { return a.start - b.start; });
        var segs = [];
        var cursor = 0;
        for (var i = 0; i < sd.hits.length; i++) {
          var h = sd.hits[i];
          if (h.start > cursor) {
            var visSlice = sd.text.slice(cursor, h.start);
            segs.push({ type: 'text', text: visSlice });
            visibleParts.push(visSlice);
          }
          var idx = blanks.length;
          var beforeTxt = sd.text.slice(Math.max(0, h.start - 50), h.start);
          var afterTxt = sd.text.slice(h.end, Math.min(sd.text.length, h.end + 50));
          var blankObj = {
            idx: idx,
            kw: h.kw,
            answer: toSwissGerman(h.answer),
            start: h.start,
            end: h.end,
            inText: true,
            sectionLabel: sd.label || '',
            beforeText: beforeTxt,
            afterText: afterTxt,
            options: []
          };
          blanks.push(blankObj);
          segs.push({ type: 'blank', blankIdx: idx });
          cursor = h.end;
        }
        if (cursor < sd.text.length) {
          var tailSlice = sd.text.slice(cursor);
          segs.push({ type: 'text', text: tailSlice });
          visibleParts.push(tailSlice);
        }
        return {
          label: sd.label,
          text: sd.text,
          segments: segs
        };
      });

      var extraBlanks = [];
      if (includeExtras) {
        orderedKws
          .filter(function (entry) { return !entry.matched; })
          .sort(function (a, b) { return a.origOrder - b.origOrder; })
          .forEach(function (entry) {
            var idx = blanks.length;
            var extraObj = {
              idx: idx,
              kw: entry.kw,
              answer: toSwissGerman(entry.kw),
              start: -1,
              end: -1,
              inText: false,
              sectionLabel: '',
              beforeText: '',
              afterText: '',
              options: []
            };
            blanks.push(extraObj);
            extraBlanks.push(extraObj);
          });
      }

      // Generate 4 finely crafted dropdown options (1 right + 3 fine distractors) per blank
      var visibleTextNorm = normKey(visibleParts.join(' '));
      var textSig = activeSections.map(function (sd) { return sd.text.slice(0, 64); }).join('|');
      var genOpts = {
        itemId: o.itemId || '',
        group: o.group || '',
        textSig: textSig
      };
      for (var bIdx = 0; bIdx < blanks.length; bIdx++) {
        blanks[bIdx].options = generateOptionsForBlank(blanks[bIdx], blanks, visibleTextNorm, genOpts);
      }

      return {
        blanks: blanks,
        extraBlanks: extraBlanks,
        paragraphs: paragraphs,
        total: blanks.length
      };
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
        // Exact normalized comparison so fine distractors (e.g. Gedankenentzug vs Gedankeneingebung) never get false positives
        var ok = Boolean(uv) && normKey(uv) === normKey(b.answer);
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

    function render(spec, values, checked, res, opts) {
      var vals = Array.isArray(values) ? values : [];
      var headBadge = checked && res
        ? '<span class="zhaw-cloze-meta ' + (res.ratio >= 0.65 ? 'ok' : res.ratio >= 0.3 ? 'warn' : 'bad') + '">Korrekt: ' + res.hits + '/' + res.total + ' (' + res.pct + '%)</span>'
        : '<span class="zhaw-cloze-meta">' + spec.total + (spec.total === 1 ? ' Lücke' : ' Lücken') + ' · Erst überlegen, dann wählen</span>';

      function renderBlankSlot(b) {
        var uv = String(vals[b.idx] || '');
        if (!checked) {
          var optionsList = Array.isArray(b.options) && b.options.length ? b.options : [b.answer];
          var optsHtml = '<option value="">– Lücke ' + (b.idx + 1) + ' –</option>' +
            optionsList.map(function (opt) {
              var isSel = uv && normKey(uv) === normKey(opt);
              return '<option value="' + escHtml(opt) + '"' + (isSel ? ' selected' : '') + '>' + escHtml(opt) + '</option>';
            }).join('');
          return (
            '<span class="zhaw-cloze-slot" data-cloze-slot="' + b.idx + '">' +
            '<select class="zhaw-cloze-sel' + (uv ? ' has-val' : '') + '" data-cloze-idx="' + b.idx + '"' +
            ' aria-label="Lücke ' + (b.idx + 1) + ' von ' + spec.total + '">' +
            optsHtml +
            '</select>' +
            '</span>'
          );
        }
        var pb = res && res.perBlank ? res.perBlank[b.idx] : null;
        if (pb && pb.ok) {
          return '<span class="zhaw-cloze-ok" title="Deine Auswahl: ' + escHtml(uv || b.answer) + '">✓ ' + escHtml(b.answer) + '</span>';
        }
        return (
          '<span class="zhaw-cloze-bad">' +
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

    function bind(container, valuesArr, onChange, onSubmit, opts) {
      var root = (container && container.querySelector) ? (container.querySelector('[data-zhaw-cloze-root="1"]') || container) : null;
      if (!root) return;

      var selects = Array.prototype.slice.call(root.querySelectorAll('select.zhaw-cloze-sel'));
      if (!selects.length) return;
      selects.forEach(function (sel, pos) {
        var idx = parseInt(sel.getAttribute('data-cloze-idx') || String(pos), 10);
        sel.addEventListener('change', function () {
          var val = sel.value || '';
          sel.classList.toggle('has-val', Boolean(val));
          if (Array.isArray(valuesArr)) valuesArr[idx] = val;
          if (typeof onChange === 'function') onChange(idx, val);
        });
        sel.addEventListener('keydown', function (ev) {
          if (ev.key === 'Enter' && (ev.ctrlKey || ev.metaKey)) {
            ev.preventDefault();
            if (typeof onSubmit === 'function') onSubmit();
          }
        });
      });
    }

    window.zhawCloze = {
      build: build,
      grade: grade,
      render: render,
      bind: bind,
      registerCorpus: registerCorpus,
      normKey: normKey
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

  // =====================================================================
  // 12. Shared Visual Kachel-Board & Concept Studio Engine (All 6 Modules)
  //     - Pictorial Block Kacheln & 100% Clickable Concept Cards
  //     - 2-Column Concept Studio with Top Reiter Tabs, Scannable Points,
  //       Visual Aspect Tiles, Collapsible Reference Example (<details>)
  //       & Randomized Anti-Smoking-Gun Mini-Check
  // =====================================================================
  (function initZhawConceptStudio() {
    if (window.zhawConceptStudio) return;

    var quizState = Object.create(null); // conceptKey -> { qIdx, picked, showHint, order }
    var quizRegistry = Object.create(null); // conceptKey -> { questions, accentColor, label }
    var accState = Object.create(null); // boardKey -> { openMap: { groupId: bool } }
    var studioXpGuard = typeof window.psychdleCreateGuard === 'function' ? window.psychdleCreateGuard() : null;

    function esc(s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    }

    var ICONS = {
      network: '<svg viewBox="0 0 24 24"><circle cx="12" cy="5" r="2.5"/><circle cx="5" cy="18" r="2.5"/><circle cx="19" cy="18" r="2.5"/><path d="M10.8 7.2L6.2 15.8M13.2 7.2l4.6 8.6M7.5 18h9"/></svg>',
      compass: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>',
      brain: '<svg viewBox="0 0 24 24"><path d="M9.5 4a3.5 3.5 0 0 0-3.5 3.5c0 .4.07.78.2 1.13A3.5 3.5 0 0 0 5 11.5c0 1.24.64 2.33 1.61 2.95A3.2 3.2 0 0 0 9.5 19.5H12V4H9.5z"/><path d="M14.5 4a3.5 3.5 0 0 1 3.5 3.5c0 .4-.07.78-.2 1.13A3.5 3.5 0 0 1 19 11.5c0 1.24-.64 2.33-1.61 2.95A3.2 3.2 0 0 1 14.5 19.5H12V4h2.5z"/></svg>',
      layers: '<svg viewBox="0 0 24 24"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 12 12 17 22 12"/><polyline points="2 17 12 22 22 17"/></svg>',
      heart: '<svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>',
      chat: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
      eye: '<svg viewBox="0 0 24 24"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/><circle cx="12" cy="12" r="3"/></svg>',
      clock: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 15.5 14"/></svg>',
      scale: '<svg viewBox="0 0 24 24"><path d="M12 3v18M5 7h14M6 7l-3 7h6l-3-7zm12 0l-3 7h6l-3-7zM8 21h8"/></svg>',
      sparkles: '<svg viewBox="0 0 24 24"><path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>',
      users: '<svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
      book: '<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>',
      shield: '<svg viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
      pulse: '<svg viewBox="0 0 24 24"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
      puzzle: '<svg viewBox="0 0 24 24"><path d="M19.439 7.85c-.049.322.059.648.289.878l1.568 1.568c.47.47.706 1.087.706 1.704s-.235 1.233-.706 1.704l-1.611 1.611a.98.98 0 0 1-.837.276c-.47-.07-.802-.48-.968-.925a2.501 2.501 0 1 0-3.214 3.214c.446.166.855.497.925.968a.979.979 0 0 1-.276.837l-1.61 1.61a2.404 2.404 0 0 1-1.705.707 2.402 2.402 0 0 1-1.704-.706l-1.568-1.568a1.026 1.026 0 0 0-.877-.29c-.493.074-.84.504-1.02.968a2.5 2.5 0 1 1-3.237-3.237c.464-.18.894-.527.967-1.02a1.026 1.026 0 0 0-.289-.877l-1.568-1.568A2.402 2.402 0 0 1 1.998 12c0-.617.236-1.234.706-1.704L4.23 8.77c.24-.24.581-.353.917-.303.515.077.877.528 1.073 1.01a2.5 2.5 0 1 0 3.259-3.259c-.482-.196-.933-.558-1.01-1.073-.05-.336.062-.676.303-.917l1.525-1.525A2.402 2.402 0 0 1 12 2c.617 0 1.234.236 1.704.706l1.568 1.568c.23.23.556.338.877.29.493-.074.84-.504 1.02-.968a2.5 2.5 0 1 1 3.237 3.237c-.464.18-.894.527-.967 1.02z"/></svg>',
      target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>'
    };
    var ICON_KEYS = Object.keys(ICONS);

    function iconSvg(key, fallbackIdx) {
      if (key && ICONS[key]) return ICONS[key];
      return ICONS[ICON_KEYS[(Number(fallbackIdx) || 0) % ICON_KEYS.length]];
    }

    function pickIconForText(text, idx) {
      var s = String(text || '').toLowerCase();
      if (/system|kybernetik|vernetz|kopplung/.test(s)) return 'network';
      if (/konstrukt|wahrnehm|erkenn|bewusst/.test(s)) return 'eye';
      if (/kommunik|gespräch|frage|dialog|sprache|bezieh/.test(s)) return 'chat';
      if (/schulen|geschichte|ursprung|histor|klassik|freud|theorie|grundlag/.test(s)) return 'book';
      if (/haltung|menschenbild|ethik|wert|empathie|person|human/.test(s)) return 'heart';
      if (/diagnost|klassif|kriter|zeit|verlauf|icd/.test(s)) return 'clock';
      if (/interven|method|technik|setting|praxis|skulptur|übung/.test(s)) return 'puzzle';
      if (/affekt|stimmung|angst|depression|antrieb|psychomot/.test(s)) return 'pulse';
      if (/wahn|ich-stör|denken|gedächtnis|orientier|kognit|psyche/.test(s)) return 'brain';
      if (/familie|gruppe|paar|sozial|team|organis/.test(s)) return 'users';
      if (/abgrenz|vergleich|konflikt|spannung|dynamik/.test(s)) return 'scale';
      if (/schutz|abwehr|widerstand|bindung|trauma|stabil/.test(s)) return 'shield';
      return ICON_KEYS[(Number(idx) || 0) % ICON_KEYS.length];
    }

    // -----------------------------------------------------------------
    // Curated ZHAW Glossary for Schlüsselbegriffe Lernkärtchen
    // -----------------------------------------------------------------
    var TERM_GLOSSARY = {
      // --- SYSTEMdle: Grundlagen, Kybernetik, Systemtheorie & Konstruktivismus ---
      'kybernetik': 'Lehre von Steuerung, Regelung und Rückkopplung in dynamischen Systemen (Norbert Wiener, Macy-Konferenzen 1946–1953).',
      'kybernetik 1': 'Kybernetik beobachteter Systeme: Fokus auf Steuerung, Soll-Ist-Abgleich und äussere Korrektur durch aussenstehende Beobachter:innen.',
      'kybernetik 2': 'Kybernetik beobachtender Systeme (Heinz von Foerster): Beobachter:in ist selbst Teil des Systems und ko-konstruiert Wirklichkeit.',
      'kybernetik 1. ordnung': 'Lehre von Steuerung und Regelung beobachteter Systeme (Soll-Ist-Abgleich, Rückkopplung, Beobachter steht aussen).',
      'kybernetik 2. ordnung': 'Kybernetik beobachtender Systeme (von Foerster): Beobachter:in ist selbst Teil des Systems und ko-konstruiert Wirklichkeit.',
      'bertalanffy': 'Ludwig von Bertalanffy: Begründer der Allgemeinen Systemtheorie; beschrieb offene lebende Systeme im ständigen Austausch mit ihrer Umwelt.',
      'kommunikationstheorien': 'Theorien menschlicher Kommunikation (u. a. Bateson, Watzlawick): Fokus auf Beziehungsebene, Rückkopplung, Axiome und paradoxe Muster.',
      'luhmann': 'Niklas Luhmann: Begründer der Soziologischen Systemtheorie; sieht soziale Systeme als autopoietische, selbstreferenzielle Kommunikationssysteme.',
      'maturana': 'Humberto Maturana: Biologe und Mitbegründer der Autopoiese-Theorie (mit Varela); prägte strukturelle Kopplung und Strukturdeterminiertheit.',
      'varela': 'Francisco Varela: Neurobiologe und Mitbegründer von Autopoiese und Embodiment; betonte die verkörperte Kognition lebender Systeme.',
      'von glasersfeld': 'Ernst von Glasersfeld: Hauptvertreter des Radikalen Konstruktivismus; ersetzte «objektive Wahrheit» durch Viabilität (Gangbarkeit).',
      'bateson': 'Gregory Bateson: Anthropologe und Systempionier; prägte Double-Bind-Theorie, zirkuläre Kommunikation und «Information als Unterschied, der einen Unterschied macht».',
      'korzybski': 'Alfred Korzybski: Begründer der Allgemeinen Semantik; prägte den Leitsatz «Die Landkarte ist nicht die Landschaft» (Unterscheidung von Modell und Realität).',
      'spencer-brown': 'George Spencer-Brown: Mathematiker («Laws of Form»); analysierte Erkenntnis als Ziehen einer Unterscheidung («Draw a distinction») samt blindem Fleck.',
      'shannon': 'Claude Shannon: Begründer der mathematischen Informationstheorie (Sender-Empfänger-Kanal); unterscheidet sich vom systemischen Bedeutungsmodell.',
      'argyris': 'Chris Argyris: Organisationsforscher; beschrieb die «Leiter der Schlussfolgerungen» (7 Stufen von Rohdaten zu Überzeugungen und Handlungen).',
      'schiepek': 'Günter Schiepek: Klinischer Psychologe und Synergetik-Forscher; übertrug mit Hermann Haken die 8 generischen Prinzipien auf Psychotherapie.',
      'satir': 'Virginia Satir: Pionierin der erlebnisorientierten Familientherapie; entwickelte Familienskulptur, Selbstwertfokus und 4 Stress-Kommunikationsmuster.',
      'stierlin': 'Helm Stierlin: Begründer der Heidelberger Schule; prägte Konzepte wie Delegation, bezogene Individuation und Mehrgenerationenperspektive.',
      'erickson': 'Milton H. Erickson: Begründer der modernen Hypnotherapie; inspirierte lösungs- und ressourcenorientierte sowie hypnosystemische Ansätze.',
      'jelloushek': 'Hans Jelloushek: Systemischer Paartherapeut; betonte das Verständnis der «Hintergrundebene» hinter akuten Paarkonflikten.',
      'eia asen': 'Eia Asen: Pionier der Multifamilientherapie (MFT); arbeitet mit 6–8 Familien gleichzeitig zur Aktivierung von Modelllernen und Selbsthilfe.',
      'mcgoldrick': 'Monica McGoldrick: Wegbereiterin der klinischen Genogrammarbeit; systematisierte Symbole und Mehrgenerationen-Analyse.',
      'hildenbrand': 'Bruno Hildenbrand: Systemischer Soziologe und Therapeut; prägte im deutschsprachigen Raum die klinisch-rekonstruktive Genogrammarbeit.',
      'richardson': 'Harry B. Richardson: Verfasste 1945 «Patients Have Families» – ein früher Meilenstein, der die Familie als relevanten Kontext von Krankheit beschrieb.',
      'descartes': 'René Descartes: Begründer des neuzeitlichen Dualismus (Subjekt vs. Objekt); dient im Konstruktivismus als Kontrastfolie zur Beobachterabhängigkeit.',
      'behandlung des systems': 'Haltung der Kybernetik 1. Ordnung: Therapeut:in greift von aussen steuernd, reparierend und defizitorientiert ein.',
      'handeln im system': 'Haltung der Kybernetik 2. Ordnung: Therapeut:in ist Teil des Systems, arbeitet intersubjektiv, ressourcenorientiert und respektiert Autonomie.',
      'heteronomie': 'Fremdbestimmung: Verhalten und Veränderung werden als von aussen instruierbar und steuerbar gedacht (Kybernetik 1. Ordnung).',
      'autonomie': 'Selbstbestimmung und Selbstorganisation lebender Systeme: Veränderung entsteht im System selbst, nicht durch äussere Instruktion.',
      'verstörungen': 'Gezielte Impulse (Perturbationen) statt starrer Instruktionen, die das System anregen, eigene neue Muster zu entwickeln.',
      'perturbation': 'Anstoss bzw. Verstörung von aussen, dessen Wirkung allein von der inneren Struktur des Systems bestimmt wird.',
      'irritation': 'Systemischer Anstoss von aussen, der ein autopoietisches System anregt, eigenständig neue Lösungen zu erzeugen statt Instruktionen zu befolgen.',
      'probabel': 'Wahrscheinlich statt sicher planbar: Entwicklungsprozesse in nicht-trivialen Systemen lassen sich nicht linear vorhersagen.',
      'autopoiese': 'Selbsterzeugung und Selbsterhaltung lebender Systeme (Maturana & Varela): Das System produziert seine eigenen Elemente selbst.',
      'selbsterzeugung': 'Kernprinzip der Autopoiese: Lebende und soziale Systeme erzeugen die Bestandteile, aus denen sie bestehen, laufend selbst.',
      'selbstorganisation': 'Fähigkeit komplexer Systeme, ohne äussere Zentralsteuerung spontan geordnete Muster und Übergänge hervorzubringen.',
      'strukturelle kopplung': 'Wechselseitige Anpassung zwischen System und Umwelt ohne direkte Instruktion (Koevolution).',
      'strukturdeterminiertheit': 'Was ein äusserer Impuls auslöst, hängt von der aktuellen inneren Struktur des Systems ab, nicht vom Reiz allein.',
      'viabilität': 'Gangbarkeit bzw. Nützlichkeit einer Sichtweise (von Glasersfeld) – entscheidend ist, ob sie funktioniert, nicht ob sie «objektiv wahr» ist.',
      'gangbarkeit': 'Deutsche Übersetzung von Viabilität (von Glasersfeld): Eine Konstruktion bewährt sich, wenn sie im Erleben und Handeln passend funktioniert.',
      'schlüssel-schloss': 'Metapher des Radikalen Konstruktivismus (von Glasersfeld): Wissen passt zur Realität wie ein Schlüssel zum Schloss – es zeigt Gangbarkeit, kein Abbild.',
      'radikaler konstruktivismus': 'Erkenntnistheorie (von Glasersfeld, von Foerster): Wirklichkeit wird durch Beobachter:innen aktiv konstruiert und anhand ihrer Viabilität geprüft.',
      'konstruktivismus': 'Erkenntnistheorie: Wirklichkeit wird durch Beobachter:innen aktiv konstruiert statt passiv abgebildet.',
      'wahrgebung': 'Gegenbegriff zur «Wahrnehmung» (von Foerster): Wir nehmen Realität nicht passiv auf, sondern «geben» ihr durch Unterscheidungen aktiv Bedeutung.',
      'wahrnehmung': 'Im Konstruktivismus kein passives Abbilden der Aussenwelt, sondern aktives Errechnen und Konstruieren durch das Nervensystem.',
      'er-rechnen von realität': 'Heinz von Foerster: Realität wird nicht abgebildet, sondern im geschlossenen neuronalen Netzwerk aktiv berechnet und erzeugt.',
      'beobachterabhängigkeit': 'Jede Aussage über ein System hängt untrennbar von der Perspektive und den Unterscheidungen der beobachtenden Person ab.',
      'kippbild': 'Mehrdeutige Figur (z. B. Ente/Kaninchen): Veranschaulicht Beobachterabhängigkeit und sprunghafte Phasenübergänge zwischen Attraktoren.',
      'geschlossenes netzwerk': 'Operationale Geschlossenheit des Nervensystems: Es verarbeitet nur eigene interne Zustandsänderungen ohne direkten Zugang zur Aussenwelt.',
      'sensomotorischer zirkel': 'Zirkuläre Rückkopplung zwischen Wahrnehmung und Handlung, aus der stabile Eigenverhalten und Wirklichkeitsmodelle entstehen.',
      'eigenverhalten': 'Stabile, wiederkehrende Muster, die durch wiederholte rekursive Operationen eines geschlossenen Systems entstehen (von Foerster).',
      'kein direkter zugang': 'Konstruktivistische Grundannahme: Lebende Systeme haben keinen unvermittelten Zugang zu einer «objektiven» Umwelt an sich.',
      'innengesteuert': 'Merkmal strukturdeterminierter Systeme: Veränderungen werden von der inneren Systemstruktur gesteuert, nicht linear von aussen bestimmt.',
      'keine instruktion': 'Autopoietische Systeme lassen sich nicht direkt instruieren; Therapie bietet Verstörungen und Kontexte für Selbstorganisation.',
      'destruktive interaktion': 'Einwirkung von aussen, die so stark ist, dass sie die Autopoiese bzw. strukturelle Integrität eines Systems zerstört.',
      'map is not the territory': 'Alfred Korzybski: Unsere mentalen Modelle, Diagnosen und Landkarten sind stets Vereinfachungen und niemals die ganze Wirklichkeit selbst.',
      'landkarte': 'Metapher für mentale Modelle und Theorien: Sie helfen zur Orientierung, sind aber niemals identisch mit der realen Landschaft.',
      'landschaft': 'Metapher für die komplexe gelebte Wirklichkeit, die jede theoretische «Landkarte» oder Diagnose übersteigt.',
      'festigkeitsgrade': 'Konstruktivistische Differenzierung: Nicht alles ist beliebig veränderbar – soziale und biologische Konstruktionen haben unterschiedliche Stabilität.',
      'koevolutive einheit': 'System und Umwelt entwickeln sich in dauerhafter wechselseitiger Anpassung gemeinsam weiter (Maturana & Varela).',
      'embodiment': 'Wechselseitige Einheit von Körper, Erleben und Kognition: Psychische Prozesse sind untrennbar verkörpert.',
      'koevolution': 'Gemeinsame, wechselseitig gekoppelte Entwicklung von System und Umwelt bzw. von Interaktionspartnern über die Zeit.',
      'variation': 'Erster Evolutionsmechanismus (auch in Therapie): Erzeugen neuer Ideen, Perspektiven und Verhaltensalternativen.',
      'selektion': 'Zweiter Evolutionsmechanismus: Auswahl jener neuen Muster und Lösungen, die sich im Systemkontext als nützlich (viabel) erweisen.',
      'retention': 'Dritter Evolutionsmechanismus: Stabilisierung und Verankerung bewährter neuer Muster im Alltag (vgl. Restabilisierung).',
      'retrospektiv': 'Rückblickend erschliessbar: Komplexe Entwicklungsverläufe lassen sich im Nachhinein erklären, aber nicht exakt vorausberechnen.',
      'signal': 'Physikalischer Impuls im Sender-Empfänger-Modell (Shannon), der erst durch die Bedeutungszuschreibung der Empfänger:in zu Information wird.',
      'bedeutungszuschreibung': 'Aktive Sinngebung durch das empfangende System: Kommunikation überträgt keine fertigen Bedeutungen, sondern löst interne Konstruktionen aus.',
      'draw a distinction': 'Spencer-Brown: Jede Beobachtung beginnt damit, eine Grenze zu ziehen und etwas zu bezeichnen, während anderes unbezeichnet bleibt.',
      'markierte seite': 'Spencer-Brown: Die aktiv bezeichnete und fokussierte Seite einer Unterscheidung (im Kontrast zum unmarkierten Hintergrund).',
      'blinder fleck': 'Jede Beobachtung nutzt eine Unterscheidung, die sie im Moment des Beobachtens selbst nicht sehen kann (nur durch Beobachtung 2. Ordnung).',
      're-entry': 'Spencer-Brown / Luhmann: Wiedereintritt einer Unterscheidung in das durch sie Unterschiedene (Selbstreflexion eines Systems).',
      '7 stufen': 'Leiter der Schlussfolgerungen (Chris Argyris): Weg von beobachtbaren Rohdaten über Auswahl und Interpretation bis zu Überzeugungen und Handeln.',
      'dichte beschreibung': 'Beobachtung nah an konkreten, sinnlich wahrnehmbaren Daten und Handlungen statt vorschneller abstrakter Etikettierungen.',
      'verdünnen': 'Gegenbewegung zur voreiligen Interpretation: Abstrakte Urteile wieder auf konkrete Beobachtungen und Daten zurückführen.',
      'ausschlussverhältnis': 'Luhmann: Psychische Systeme (Bewusstsein/Gedanken) und soziale Systeme (Kommunikation) sind operational getrennt und bilden füreinander Umwelt.',
      'sach- sozial- zeitdimension': 'Luhmanns drei Sinndimensionen jeder Kommunikation: Worüber (sachlich), zwischen wem (sozial) und wann/wie lange (zeitlich).',
      'interaktion organisation gesellschaft': 'Luhmanns drei Ebenen sozialer Systeme: Interaktion (Anwesenheit), Organisation (Mitgliedschaft/Entscheidungen) und Gesellschaft (alle Kommunikationen).',
      'nicht-triviale maschine': 'System mit veränderlichem innerem Zustand (von Foerster): geschichtsabhängig, analytisch unbestimmbar und nicht vorhersagbar.',
      'triviale maschine': 'Vorhersagbares Reiz-Reaktions-System mit konstantem Zusammenhang zwischen Input und Output.',
      'innerer zustand': 'Bei nicht-trivialen Systemen verändert jede Operation den inneren Zustand, sodass gleicher Input später anderen Output erzeugt.',
      'vergangenheitsabhängig': 'Eigenschaft nicht-trivialer Systeme: Frühere Erfahrungen prägen dauerhaft die aktuellen Reaktionsmöglichkeiten.',
      'unvoraussagbar': 'Nicht-triviale Systeme entziehen sich exakter Vorhersage; Therapie arbeitet daher mit Wahrscheinlichkeiten (probabel) und Feedback.',
      'transcomputational': 'Komplexität lebender und sozialer Systeme übersteigt prinzipiell jede rechnerische Berechenbarkeit (von Foerster).',
      'synthetisch determiniert': 'Nicht-triviale Maschinen folgen zwar internen Regeln, sind aber von aussen analytisch nicht vollständig rekonstruierbar.',
      'paradoxien': 'Selbstbezügliche Widersprüche in Kommunikation oder Logik, die in der Systemtherapie produktiv zur Musterunterbrechung genutzt werden können.',
      'reflexivität': 'Fähigkeit eines Systems oder einer Therapeut:in, das eigene Beobachten, Denken und Handeln selbst zum Gegenstand zu machen.',
      'zirkularität': 'Wechselseitige Beeinflussung in Rückkopplungsschleifen statt einfacher linearer Ursache-Wirkungs-Ketten.',
      'rückkopplung': 'Zirkuläre Rückmeldung von Systemwirkungen an den Ausgangspunkt: stabilisierend (negativ/Homöostase) oder verstärkend (positiv/Eskalation).',
      'interpunktion': 'Watzlawicks 3. Axiom: Subjektive Gliederung endloser Kommunikationsschleifen in «Ursache» und «Wirkung» (Henne-Ei-Konflikt).',
      'henne-ei': 'Alltagsmetapher für unterschiedliche Interpunktion in Beziehungen: Beide Seiten erleben das eigene Verhalten als Reaktion auf das Gegenüber.',
      'eigenschaftszuschreibung': 'Verdinglichung von Verhalten als feste Persönlichkeitseigenschaft statt Sicht auf relationale Muster im Kontext.',
      'relationen': 'Systemischer Fokus auf Beziehungen und Muster zwischen Personen statt auf isolierte Eigenschaften Einzelner.',
      'choreografie': 'Metapher für wiederkehrende, aufeinander abgestimmte Interaktionsabläufe in Familien oder Paaren.',
      'möglichkeitsraum': 'Spektrum an denk- und handlungsfähigen Optionen eines Systems, das durch systemische Therapie gezielt erweitert wird.',
      'entropie': 'Tendenz geschlossener Systeme zu Unordnung und Energieverlust; offene lebende Systeme wirken ihr durch Stoff- und Informationsaustausch entgegen.',
      'negentropie': 'Aufbau und Erhalt geordneter Strukturen in offenen Systemen durch Austausch mit der Umwelt (Schrödinger / Bertalanffy).',
      'bio-psycho-sozial': 'Ganzheitliches Modell von Gesundheit und Krankheit aus biologischen, psychischen und sozialen Wechselwirkungen.',
      'positivismus': 'Wissenschaftstheoretische Haltung, die von einer objektiv messbaren, beobachterunabhängigen Wirklichkeit ausgeht.',
      'interpretativismus': 'Wissenschaftstheoretische Haltung: Soziale Wirklichkeit entsteht durch subjektive Bedeutungsgebung und wird verstehend erschlossen.',
      'informed consent': 'Informierte Einwilligung der Klient:in auf Basis transparenter Aufklärung über Ziele, Vorgehen, Risiken und Alternativen.',
      'schizophrenogene mutter': 'Historisch überholtes, pathologisierendes Konzept (1940er/50er), von dem sich die moderne Systemtherapie klar distanziert.',
      'konstruktivistische wende': 'Übergang in den 1980er-Jahren von Kybernetik 1 (Steuerung/Intervention) zu Kybernetik 2 (Ko-Konstruktion, Haltung, Dialog).',
      'emotionale wende': 'Neuere Öffnung der Systemischen Therapie für Bindung, Emotionen, Körpererleben und erlebnisorientiertes Arbeiten.',
      'selbstwert': 'Bei Virginia Satir zentraler Schlüssel für psychische Gesundheit und kongruente Kommunikation statt stressbedingter Schutzmuster.',
      'beschwichtigen': 'Satirs Stressmuster: Eigene Bedürfnisse verleugnen, um Harmonie zu sichern und Ablehnung zu vermeiden.',
      'beschuldigen': 'Satirs Stressmuster: Andere angreifen und dominieren, um eigene Verletzlichkeit und Angst zu überdecken.',
      'rationalisieren': 'Satirs Stressmuster («Computer»): Gefühle ausblenden und rein sachlich-intellektuell argumentieren, um Kontrolle zu behalten.',
      'ablenken': 'Satirs Stressmuster («Irrelevant»): Thema wechseln oder clownesk ausweichen, um Spannung und Schmerz nicht spüren zu müssen.',
      'lebendes bild': 'Grundprinzip der Familienskulptur (Satir): Innere Beziehungserfahrungen werden räumlich-körperlich dargestellt.',
      'ist-skulptur': 'Räumliche Darstellung der aktuell erlebten Nähe, Distanz, Hierarchie und Dynamik im System.',
      'wunsch-skulptur': 'Räumliche Darstellung eines erwünschten Zielzustands (SOLL-Bild) zur Aktivierung von Veränderungsenergie.',
      'simultan-skulptur': 'Skulpturvariante, bei der mehrere Systemmitglieder gleichzeitig ihre erlebte Position im Raum einnehmen.',
      'stellvertreter': 'Personen oder Figuren, die abwesende Systemmitglieder oder innere Anteile in einer Aufstellung/Skulptur repräsentieren.',
      'distanzierter coach': 'Bowens therapeutische Haltung: Ruhige, emotional differenzierte Präsenz ohne sich in Familiendreiecke ziehen zu lassen.',
      'emotionale fusion': 'Bowen: Starke unreflektierte emotionale Verschmelzung in Beziehungen bei niedrigem Differenzierungsgrad.',
      'emotionaler cut-off': 'Bowen: Abrupter innerer oder äusserer Kontaktabbruch zur Herkunftsfamilie als scheinbare Lösung gegen Verschmelzung.',
      'triangulation': 'Einbezug einer dritten Person (oft eines Kindes) zur Spannungsabfuhr in einem ungelösten Konflikt zwischen zwei Personen.',
      'beziehungsethik': 'Boszormenyi-Nagy: Zentrale Dimension von Fairness, Vertrauen und ausgewogenem Geben und Nehmen über Generationen.',
      'beziehungskonten': 'Boszormenyi-Nagy: Inneres Gleichgewicht von Verdiensten und Verpflichtungen zwischen Familienmitgliedern.',
      'mehrparteilichkeit': 'Boszormenyi-Nagy: Aktive, faire Parteinahme für die berechtigten Anliegen aller – auch abwesender – Familienmitglieder.',
      'loyalitätskonflikt': 'Innere Zerrissenheit (oft bei Kindern), wenn die Treue zu einer Bezugsperson als Verrat an einer anderen erlebt wird.',
      'unsichtbare loyalitäten': 'Unbewusste, tief wirkende Verpflichtungen gegenüber der Herkunftsfamilie, die aktuelle Beziehungen und Symptome steuern.',
      'sündenbock': 'Systemmitglied, auf das Konflikte und Spannungen des Gesamtsystems verschoben werden, um andere Beziehungen zu entlasten.',
      'parentifizierung': 'Rollenumkehr: Ein Kind übernimmt dauerhaft emotionale oder praktische Elternaufgaben für überforderte Eltern.',
      'destruktive legitimität': 'Boszormenyi-Nagy: Aus erlittenem Unrecht abgeleitete innere «Berechtigung», nun selbst andere (oft Unschuldige) zu schädigen.',
      'delegation': 'Helm Stierlin: Unausgesprochene elterliche Aufträge an Kinder, unerfüllte Lebenswünsche oder Konflikte der Eltern zu erfüllen.',
      'bezogene individuation': 'Helm Stierlin: Reifen zur eigenständigen Person bei gleichzeitiger Erhaltung tragfähiger familiärer Verbundenheit.',
      'beziehungsaspekt': '2. Axiom nach Watzlawick: Definiert, wie die Beziehung zwischen den Sprechenden verstanden wird, und bestimmt den Inhaltsaspekt.',
      'digital': '4. Axiom nach Watzlawick: Sprachlich-symbolische Kommunikation (Worte, Begriffe) – präzise für Inhalte, aber beziehungsarm.',
      'analog': '4. Axiom nach Watzlawick: Nonverbale und paraverbale Kommunikation (Mimik, Tonfall, Haltung) – zentral für die Beziehungsebene.',
      'symmetrisch': '5. Axiom nach Watzlawick: Gleichberechtigte Beziehung auf Augenhöhe mit Risiko wechselseitiger Konkurrenz-Eskalation.',
      'komplementär': '5. Axiom nach Watzlawick: Sich ergänzende ungleiche Positionen (z. B. dominant/nachgebend) mit Risiko starrer Verfestigung.',
      'zwickmühle': 'Double-Bind-Situation: Widersprüchliche Botschaften auf verschiedenen Ebenen, aus denen kein Ausweg durch Metakommunikation möglich ist.',
      'metakommunikationsverbot': 'Kernbedingung des Double-Bind: Der offensichtliche Widerspruch darf in der Beziehung nicht angesprochen oder verlassen werden.',
      'brief therapy center': 'Palo-Alto-Forschungszentrum (MRI, u. a. Watzlawick, Weakland, Fisch): Fokus auf dysfunktionale Lösungsversuche und Kurzzeittherapie.',
      'paradoxe intervention': 'Strategische Intervention (z. B. Symptomverschreibung), die Widerstand umlenkt und starre Muster unterbricht.',
      'gegenparadoxon': 'Mailänder Schule: Therapeutische Intervention, die eine paradoxe Familiendynamik durch eine wertschätzende Umdeutung auflöst.',
      'überengagement': 'Komponente von High Expressed Emotion (EE): Überfürsorgliche, grenzüberschreitende emotionale Verstrickung von Angehörigen.',
      'hierarchien': 'Strukturelle Familientherapie (Minuchin): Klare Generationsgrenzen und Führungsverantwortung der Eltern gegenüber Kindern.',
      'grenzen': 'Minuchin: Regeln, wer wie an einem Subsystem teilnimmt – ideal sind klare Grenzen statt diffuser (Verstrickung) oder starrer (Loslösung).',
      'subsysteme': 'Minuchin: Funktionelle Teileinheiten einer Familie (z. B. Paar-, Eltern-, Geschwistersubsystem) mit eigenen Aufgaben.',
      'allianzen': 'Minuchin: Funktionale, offene Verbündung zweier Systemmitglieder auf Basis gemeinsamer Interessen (ohne gegen Dritte zu arbeiten).',
      'koalitionen': 'Minuchin: Problematische (oft verdeckte) Verbündung zweier Personen gegen ein drittes Systemmitglied (z. B. Elternteil + Kind gegen anderen Elternteil).',
      'joining': 'Minuchin: Wertschätzendes Anknüpfen und Eingliedern der Therapeut:in in die Sprache und Kultur der Familie als Basis für Interventionen.',
      'family mapping': 'Minuchin: Strukturelle Skizze von Grenzen, Subsystemen, Hierarchien, Allianzen und Koalitionen in der Familie.',
      'enactment': 'Aktive szenische Inszenierung eines typischen Interaktions- oder Beziehungsmusters direkt in der Therapiesitzung (Minuchin bzw. Psychodynamik).',
      'boundary making': 'Minuchin: Gezielte Intervention zur Klärung diffuser oder Lockerung starrer Grenzen zwischen Subsystemen.',
      'unbalancing': 'Minuchin: Bewusste zeitweise Parteinahme der Therapeut:in, um erstarrte Macht- und Rollenmuster im System aufzubrechen.',
      'hypothetisieren': 'Mailänder Prinzip (neben Zirkularität und Neutralität): Bilden vorläufiger, prüfbarer und nützlicher Annahmen statt starrer Diagnosen.',
      'einwegspiegel': 'Setting der Mailänder Schule: Hinter dem Spiegel beobachtendes Team unterstützt die Therapeut:in mit Rückmeldungen und Hypothesen.',
      'solution talk': 'Lösungsfokussierte Gesprächsführung (de Shazer & Berg): Fokus auf Ressourcen, Ausnahmen und gewünschte Zukunft statt «Problem Talk».',
      'ausnahmen': 'Lösungsorientierter Ansatz: Situationen, in denen das Problem nicht oder schwächer auftrat – zeigen bereits vorhandene Kompetenzen.',
      'skalierungsfragen': 'Einschätzung von Zustand, Zuversicht oder Fortschritt auf einer Skala (z. B. 0–10), um kleine Schritte messbar zu machen.',
      'hypnosystemisch': 'Integrativer Ansatz nach Gunther Schmidt: Verbindet Ericksons Hypnotherapie mit systemischem Denken (Fokus auf Aufmerksamkeitslenkung).',
      'problemgesättigte erzählungen': 'Narrativer Ansatz (White & Epston): Einseitige, verfestigte Lebensgeschichten, die Ressourcen und Ausnahmen ausblenden.',
      'trialog': 'Gleichberechtigter Austausch zwischen Psychiatrie-Erfahrenen, Angehörigen und Fachpersonen auf Augenhöhe.',
      'open dialogue': 'Finnischer netzwerkorientierter Ansatz (Jaakko Seikkula) bei akuten Psychosen: sofortige Hilfe, Einbezug des Netzwerks, Dialogizität und Toleranz für Unsicherheit.',
      'recovery': 'Genesungskonzept: Selbstbestimmtes, sinnvolles Leben mit oder trotz psychischer Erkrankung statt blosser Symptomfreiheit.',
      'sympa': 'Projekt «Systemische Therapie in der Psychiatrie» (Schweitzer et al.): Einführung systemischer Prinzipien in stationäre Psychiatrie-Teams.',
      'kooperationsmodell': 'Systemisches Rahmenmodell (Loth & von Schlippe) zur strukturierten Klärung von Zusammenarbeit, Zielen und Verantwortung.',
      'metastabilität': 'Zustand scheinbarer Stabilität, bei dem ein System nahe am Übergang steht und schon kleine Anstösse Musterwandel auslösen können.',
      'instabilität': 'Synergetische Übergangsphase (Fluktuation), in der alte Muster brüchig werden und Selbstorganisation neue Ordnung ermöglicht.',
      'sichere basis': 'Verlässliche, vertrauensvolle therapeutische Beziehung (vgl. Bindungstheorie & Prinzip 1 Stabilität) als Voraussetzung für Veränderung.',
      'patiens': 'Lateinische Wurzel von «Patient:in» (der/die Erduldende) – in der Systemtherapie kontrastiert mit dem aktiven Begriff «Cliens».',
      'pacing': 'Wertschätzendes Abholen und Spiegeln der aktuellen Sichtweise und Sprache der Klient:in vor dem «Leading» (neue Impulse).',
      'anlass': '1. A der Auftragsklärung: Konkreter äusserer Auslöser («Warum gerade jetzt?»), der zur Kontaktaufnahme geführt hat.',
      'anliegen': '2. A der Auftragsklärung: Persönlicher Wunsch bzw. subjektives Ziel der Klient:in («Was soll sich verändern?»).',
      'auftrag': '3. A der Auftragsklärung: Konkrete Arbeitsbitte der Klient:in an die Therapeut:in («Wobei genau soll ich Sie unterstützen?»).',
      'abmachung': '4. A der Auftragsklärung (Kontrakt): Verbindliche, gegenseitige Vereinbarung über Ziele, Setting, Frequenz und Rahmen.',
      'kontrakt': 'Verbindliche Arbeitsvereinbarung (4. A) über Ziel, Setting, Grenzen und Zusammenarbeit zwischen Klient:in und Therapeut:in.',
      'verflüssigung': 'Systemische Technik, starre Eigenschaftszuschreibungen («Er ist depressiv») wieder in beobachtbare Prozesse und Kontexte aufzulösen.',
      'problembesitzer': 'Klärung, wer tatsächlich unter einem Problem leidet und Veränderung wünscht (oft nicht identisch mit dem «Symptomträger»).',
      'annäherungsziele': 'Positiv formulierte Ziele («Was soll stattdessen da sein?»), die handlungsleitender und motivierender sind als reine Vermeidungsziele.',
      'vermeidungsziele': 'Negativ formulierte Ziele («Weniger Angst haben»), die Aufmerksamkeit ungewollt auf das Problem fixieren und in Annäherungsziele übersetzt werden.',
      'smart': 'Kriterien gut formulierter Ziele: Spezifisch, Messbar, Attraktiv/Akzeptiert, Realistisch und Terminiert.',
      'problemtrance': 'Hypnosystemischer Begriff (Gunther Schmidt): Einengende innere Fokussierung auf Defizite und Ohnmacht, die das Problem verstärkt.',
      'ressourceninterview': 'Strukturierte Erfassung individueller, sozialer und biografischer Stärken als Gegengewicht zur defizitorientierten Anamnese.',
      'wirklichkeitskonstruktionen': 'Systemische Fragen, die bisherige Sichtweisen, Muster und Bedeutungen im System erkunden und bewusst machen.',
      'möglichkeitskonstruktionen': 'Systemische Fragen (z. B. Wunderfrage, Hypothetische Fragen), die neue Perspektiven und Zukunftsoptionen eröffnen.',
      'verschlimmerungsfragen': 'Paradox-systemische Frage («Was müssten Sie tun, damit es noch schlimmer wird?»), um Problem-aufrechterhaltende Muster und Eigenmacht sichtbar zu machen.',
      'fast': 'Family System Test (Gehring): Standardisiertes Figurenverfahren zur Erfassung von familiärer Kohäsion und Hierarchie (IST-, IDEAL-, Konfliktbild).',
      'fsplay': 'Systembrett / Familienbrett mit Holzfiguren zur visuellen Darstellung von Nähe, Distanz, Blickrichtungen und Grössenverhältnissen.',
      'stühlearbeit': 'Erlebnisorientierte Methode zur Externalisierung und Dialogführung zwischen verschiedenen inneren Anteilen oder Bezugspersonen.',
      'fraktal': 'Selbstähnlichkeit auf verschiedenen Systemebenen: Ähnliche Konflikt- oder Beziehungsmuster zeigen sich sowohl innen als auch in Beziehungen.',
      'hintergrundebene': 'Paartherapie (Jelloushek): Tiefere biografische Verletzungen, Bindungswünsche und Loyalitäten hinter wiederkehrenden Oberflächenstreits.',
      'modelllernen': 'Zentraler Wirkmechanismus in der Multifamilientherapie (Asen): Familien beobachten Lösungsstrategien anderer Familien und probieren sie selbst aus.',
      'allparteilichkeit': 'Wertschätzende, bewegliche Parteinahme für die Perspektive jedes einzelnen Systemmitglieds nacheinander.',
      'neutralität': 'Systemische Grundhaltung (Mailänder Modell): keine Bewertung von «Schuld» oder «richtig/falsch», offen für alle Sichtweisen.',
      'hypothesenbildung': 'Vorläufige, prüfbare und nützliche Annahmen über Muster und Bedeutungen – ersetzen starre Wahrheitsdiagnosen.',
      'reframing': 'Umdeutung eines Verhaltens oder Symptoms in einen neuen, sinnvollen und ressourcenorientierten Bedeutungsrahmen.',
      'positives umdeuten': 'Reframing bzw. positive Konnotation: Ein problematisches Verhalten wird in seiner ursprünglich schützenden oder sinnvollen Funktion gewürdigt.',
      'positive konnotation': 'Wertschätzende Würdigung der ursprünglich sinnvollen Schutz- oder Beziehungsfunktion eines Problemverhaltens.',
      'zirkuläres fragen': 'Fragen über Dritte («Was würde X sagen, woran man merkt…?»), um Beziehungsmuster und Unterschiede sichtbar zu machen.',
      'wunderfrage': 'Lösungsorientierte Intervention (de Shazer): öffnet konkrete Vorstellungen einer erwünschten Zukunft ohne das Problem.',
      'skalierungsfrage': 'Einschätzung von Zustand, Zuversicht oder Fortschritt auf einer Skala (z. B. 0–10), um kleine Unterschiede greifbar zu machen.',
      'genogramm': 'Grafische Darstellung von Familienstruktur, Beziehungen, Mustern und Lebensereignissen über mehrere Generationen.',
      'skulpturverfahren': 'Räumlich-körperliche Darstellung von Nähe, Distanz, Macht und Rollen im System (IST- und SOLL-Zustand).',
      'systemdiagnostik': 'Mehrdimensionale Erfassung von Struktur, Dynamik, Lebenszyklus und Mehrgenerationenmustern statt reiner Defizitliste.',
      'auftragsklärung': 'Systematische Klärung von Anlass, Anliegen, Auftrag und Kontrakt/Abmachung (4 A’s) zu Beginn der Zusammenarbeit.',
      'synergetik': 'Theorie der Selbstorganisation komplexer Systeme (Haken & Schiepek) mit Phasenübergängen und 8 generischen Prinzipien.',
      'stabilität': '1. Generisches Prinzip (Haken & Schiepek): Sicherheit, Struktur, Vertrauen und Ressourcen als Basis vor jeder Destabilisierung.',
      'sinnbezug': '3. Generisches Prinzip (Haken & Schiepek): Veränderung gelingt nur, wenn sie mit persönlichen Werten, Zielen und Kohärenz verknüpft ist.',
      'kairos': 'Günstiger Zeitpunkt bzw. zeitliche Passung (6. Generisches Prinzip), in dem das System besonders empfänglich für einen Veränderungsimpuls ist.',
      'symmetriebrechung': '7. Generisches Prinzip: Moment im instabilen Übergang, in dem kleine Anstösse den Ausschlag für ein neues funktionales Muster geben.',
      'destabilisierung': '5. Generisches Prinzip (Haken & Schiepek): Gezielte Erhöhung von Fluktuationen, um starre, dysfunktionale Muster in Bewegung zu bringen.',
      'restabilisierung': '8. Generisches Prinzip (Haken & Schiepek): Neue, funktionale Muster nach dem Phasenübergang im Alltag verankern und generalisieren.',
      'sozialer kontext': 'Einbettung von Erleben und Symptomen in Beziehungen, Regeln und Umweltbedingungen statt isolierter Betrachtung.',
      'interaktionen': 'Wechselseitige kommunikative Abläufe zwischen Systemmitgliedern, die Muster aufrechterhalten oder verändern.',
      'lösungsversuche': 'Bisherige Bewältigungsstrategien, die gut gemeint sind, das Problem aber ungewollt stabilisieren können.',
      'erzählungen': 'Subjektive Bedeutungs- und Lebensgeschichten (Narrative), die Wahrnehmung und Handlungsspielräume prägen.',
      '2 grundheuristiken': 'Die beiden systemischen Grundheuristiken: «Erfasse komplex – handle einfach» und «Komplexität zuerst erweitern, dann fokussieren».',
      'erfasse komplex handle einfach': 'Systemische Grundheuristik: Zunächst vielfältige Perspektiven und Muster erfassen, dann mit einer gezielten, klaren Intervention ansetzen.',
      'therapeutische beziehung': 'Kooperative Arbeitsbeziehung auf Augenhöhe als zentraler allgemeiner Wirkfaktor (sichere Basis, Passung, Zielkonsens).',
      'in- und up-position': 'Spannungsfeld therapeutischer Haltung: Gleichzeitig teilnehmend «im System» (In) und reflektierend-steuernd «über dem Prozess» (Up).',
      'differenzierungsgrad': 'Bowen: Fähigkeit einer Person, Denken und Fühlen zu unterscheiden und in Beziehungen eigenständig statt verschmolzen zu bleiben.',
      'niedriger differenzierungsgrad': 'Bowen: Starke emotionale Verschmelzung (Fusion) oder abrupter Kontaktabbruch (Cut-off) unter Stress, erhöhte Triangulierungsneigung.',
      'deutschsprachiger raum': 'Entwicklung der Systemischen Therapie im DACH-Raum (u. a. Helm Stierlin / Heidelberger Schule, Jürgen Kriz, Arist von Schlippe).',
      'inhaltsaspekt': '2. Axiom nach Watzlawick: Die sachliche Information («Was» gesagt wird), die stets durch den Beziehungsaspekt bestimmt wird.',
      'widersprüchliche botschaften': 'Kernmerkmal der Double-Bind-Situation: Unvereinbare Aussagen auf Inhalts- und Beziehungsebene ohne Möglichkeit zur Metakommunikation.',
      'lösung 1. ordnung': 'MRI-Ansatz: Veränderung innerhalb der bestehenden Systemregeln («mehr desselben»), die das Problem oft ungewollt stabilisiert.',
      'lösung 2. ordnung': 'MRI-Ansatz: Veränderung der zugrunde liegenden Systemregeln oder Perspektive selbst – echter qualitativer Musterwechsel.',
      '5 phasen': 'Klassischer Ablauf einer Mailänder Sitzung: Vorsitzung, Sitzung, Zwischensitzung (Team-Reflexion), Schlussintervention und Nachsitzung.',
      'dekonstruktion': 'Narrativer Ansatz: Problemgesättigte, einengende Lebensgeschichten hinterfragen und verborgene Ausnahmen («unique outcomes») sichtbar machen.',
      'externalisierung': 'Narrativer Ansatz (White & Epston): Das Problem sprachlich von der Person trennen («Die Person ist nicht das Problem, das Problem ist das Problem»).',
      'loth und von schlippe': 'Autoren des systemischen Kooperations- und Auftragsklärungsmodells (Anlass, Anliegen, Auftrag, Abmachung/Kontrakt).',
      'cliens': 'Lateinische Wurzel von «Klient:in» (Schützling/Auftraggeber:in) – betont aktive Partnerschaft statt passiver Patient:innenrolle.',
      '3-4 generationen': 'Standardumfang eines klinischen Genogramms, um transgenerationale Muster, Loyalitäten und Lebensereignisse sichtbar zu machen.',
      'harte und weiche informationen': 'Genogrammarbeit: Harte Daten (Geburts-, Heirats-, Todesdaten, Berufe) ergänzt um weiche Daten (Beziehungsqualität, Konflikte, Ressourcen).',
      'oben und unten': 'Skulpturverfahren: Räumliche Höhenunterschiede (Stehen vs. Knien/Sitzen) machen Macht-, Hierarchie- und Abhängigkeitsverhältnisse sichtbar.',
      'hellinger distanzierung': 'Klare Abgrenzung systemischer Fachverbände von Bert Hellingers Familienstellen wegen fehlender Empirie, Dogmatismus und fehlender Transparenz.',
      'mehrpersonensetting nach innen': 'Arbeit mit inneren Anteilen: Übertragung familientherapeutischer Fertigkeiten auf innere Stimmen und Teilpersönlichkeiten.',
      '6-8 familien': 'Typische Gruppengrösse in der Multifamilientherapie (MFT nach Eia Asen) für gegenseitiges Modelllernen und Entlastung.',
      'wechselwirkung': 'Zirkuläre gegenseitige Beeinflussung der Elemente eines Systems statt einseitiger linearer Ursache-Wirkungs-Ketten.',
      'high-ee': 'High Expressed Emotion: Hohe Kritik, Feindseligkeit oder emotionales Überengagement im familiären Umfeld – Prädiktor für Rückfallrisiko.',
      'ordnungsparameter': 'Langsam veränderliche Makrogrössen (Muster / Attraktoren), die das Verhalten vieler schnell veränderlicher Systemelemente bündeln.',
      'emergenz': 'Entstehung qualitativ neuer Eigenschaften oder Muster auf der Makroebene (bottom-up), die sich nicht aus einzelnen Elementen allein vorhersagen lassen.',
      'versklavungsprinzip': 'Rückwirkung der Ordnungsparameter auf die einzelnen Elemente (top-down), wodurch ein stabiles Muster aufrechterhalten wird (zirkuläre Kausalität).',
      'kontrollparameter': 'Einflussgrössen und Veränderungsimpulse von aussen (z. B. Energie, Motivation, Ressourcen), die ein System an einen Instabilitätspunkt führen können.',
      'phasenübergänge': 'Qualitativer Wechsel von einem stabilen Attraktor über eine Phase der Instabilität hin zu einem neuen stabilen Muster (vgl. Kippbild Ente / Kaninchen).',
      'steuermannskunst': 'Ursprüngliche Bedeutung von Kybernetik (griech. kybernetike): Lehre von der Steuerung und Regelung komplexer Systeme durch Rückkopplung.',
      'regelkreis': 'Geschlossener Rückkopplungsmechanismus (Soll-Ist-Vergleich), über den ein System Abweichungen erkennt und ausgleicht (z. B. Thermostat).',
      'beobachter': 'In der Kybernetik 2. Ordnung ist die beobachtende Person stets Teil des beobachteten Systems und konstruiert Wirklichkeit aktiv mit.',
      'beobachtung der beobachtung': 'Kernprinzip der Kybernetik 2. Ordnung (Heinz von Foerster): Untersucht wird nicht das System allein, sondern das Gesamtsystem aus beobachtetem System und Beobachter:in.',
      'homöostase': 'Tendenz eines Systems, durch negative Rückkopplung einen stabilen Gleichgewichtszustand aufrechtzuerhalten (selbst bei dysfunktionalen Mustern).',
      'innensicht': 'Phänomenologischer Fokus (Rogers): Verstehen der subjektiven Erlebniswelt von innen statt rein objektivierender Aussendiagnostik.',
      'subjektive realität': 'Innerer Bezugsrahmen (Rogers): Die gesamte bewusste Erlebniswelt einer Person als massgebliche Grundlage therapeutischen Verstehens.',
      'selbstheilung': 'Vertrauen der Humanistischen Psychotherapie in die organismischen Selbstregulations- und Wachstumskräfte unter förderlichen Beziehungsbedingungen.',
      'zielvereinbarungen': 'CAVE zur Nicht-Direktivität: Gemeinsame Zielvereinbarungen und Interventionsangebote sind mit Nicht-Direktivität ausdrücklich vereinbar.',
      'selbstverantwortung': 'Existenzielle Grundannahme: Menschen tragen trotz äusserer Bedingungen Verantwortung für ihre Stellungnahme, Wahl und Sinngebung.',
      'sinneswahrnehmungen': 'Einer der vier zentralen Aspekte subjektiven Erlebens (neben Gefühlen, Körperempfindungen und Gedanken).',
      'körperempfindungen': 'Leibliche Resonanzen als einer der vier Aspekte subjektiven Erlebens und Grundlage des Felt Sense.',
      'psychoanalyse': 'Erste Kraft der Psychotherapie (Sigmund Freud): Fokus auf Unbewusstes, intrapsychische Konflikte, Abwehr und Übertragung.',
      'beziehungssystem': 'Das für Problem und Lösung relevante soziale Netzwerk (Familie, Partnerschaft, Team), das mental oder real in die Therapie einbezogen wird.',
      'passung': 'Stimmigkeit zwischen Anliegen, Lebenswelt der Klient:innen und therapeutischem Angebot – zentraler allgemeiner Wirkfaktor.',

      // --- HUMANdle: Humanistische Psychotherapie, Rogers, Gestalt, Psychodrama, Existenz, EFT, Focusing ---
      'heterogenität': 'Theoretische Vielfalt der humanistischen Verfahren in ihren jeweiligen Störungs- und Therapietheorien.',
      'homogenität': 'Paradigmatisch-methodische Gemeinsamkeit der humanistischen Verfahren auf Basis desselben Menschenbildes und ähnlicher Grundhaltungen.',
      'menschenbild': 'Grundlegende philosophisch-anthropologische Annahmen über den Menschen (in der HPT: ganzheitlich, sozial, selbstreflexiv, selbstbestimmt, sinnorientiert).',
      'störungstheorie': 'Erklärungsmodell einer psychotherapeutischen Schule, wie psychisches Leid entsteht und aufrechterhalten wird (fundiert auf dem Menschenbild).',
      'therapietheorie': 'Konzeption, über welche Wirkprinzipien, Haltungen und Prozesse Veränderung und Heilung in der Therapie entstehen.',
      'holistisch': 'Bugentals 1. Grundannahme: Der Mensch ist mehr als die Summe seiner Teile und wird in seiner subjektiven Gesamtheit erfasst.',
      'selbstreflexiv': 'Bugentals 3. Grundannahme: Der Mensch lebt bewusst reflektierend und macht sich seine Welt sprachlich und symbolisch verständlich.',
      'selbstbestimmt': 'Bugentals 4. Grundannahme: Grundsätzliche Entscheidungs- und Wahlfreiheit trotz und angesichts begrenzender Lebensumstände.',
      'sinnorientiert': 'Bugentals 5. Grundannahme: Grundlegendes menschliches Streben nach sinnvollem, kongruentem und kohärentem Erleben.',
      'selbstentfremdung': 'Humanistisches Krisenverständnis: Abspaltung vom eigenen organismischen Erleben und blockierte Potenzialentfaltung.',
      'nicht-direktiv': 'Therapeutische Haltung (Rogers): Die Klient:in bestimmt Themen, Tempo und Richtung; die Therapeut:in lenkt nicht mit Expert:innen-Vorgaben.',
      'nicht-direktivität': 'Vertrauen in die Selbstheilungskräfte der Klient:in: Verzicht auf dirigistische Führung zugunsten förderlicher Beziehungsbedingungen.',
      'hier und jetzt': 'Humanistischer Erlebnis-Fokus: Unmittelbare Wahrnehmung aktueller Gefühle, Körperempfindungen und Beziehungsmuster in der Gegenwart.',
      'salutogenese': 'Perspektive auf Gesundheitserhalt, Ressourcen und Entwicklungspotenziale (Antonovsky) statt einseitiger Pathogenese/Defizitsuche.',
      'dritte kraft': 'Historische Bezeichnung für die Humanistische Psychologie (neben Psychoanalyse als 1. Kraft und Behaviorismus als 2. Kraft).',
      'machtverzicht': 'Humanistische Grundhaltung: Bewusster Verzicht auf Expert:innen-Dominanz zugunsten von Begegnung auf Augenhöhe und Selbstbestimmung.',
      'emigration': 'Verlust prägender humanistischer/gestaltpsychologischer Impulse im deutschsprachigen Raum durch Verfolgung und Emigration in der NS-Zeit.',
      'human potential': 'Human Potential Movement (1960er USA): Gesellschaftliche Bewegung zur Entfaltung menschlicher Kreativität, Begegnung und Selbsterfahrung.',
      'encounter': 'Intensive humanistische Gruppenform (u. a. Rogers), in der offene, kongruente Begegnung und persönliches Wachstum im Zentrum stehen.',
      'ahp': 'Association for Humanistic Psychology (gegründet 1961/1963 u. a. von Maslow, Rogers, Bühler) als organisatorische Heimat der «Dritten Kraft».',
      'maslow': 'Abraham Maslow: Mitbegründer der Humanistischen Psychologie; bekannt für Bedürfnispyramide, Selbstverwirklichung und Gipfelerfahrungen.',
      'rogers': 'Carl R. Rogers: Begründer der Personzentrierten Psychotherapie; formulierte Aktualisierungstendenz sowie Empathie, Wertschätzung und Kongruenz.',
      'bühler': 'Charlotte Bühler: Pionierin der Humanistischen Psychologie und Entwicklungspsychologie; erforschte Lebenslauf, Intentionalität und Sinnorientierung.',
      'berliner schule': 'Gestaltpsychologische Forschungstradition (Wertheimer, Köhler, Koffka, Lewin), die das holistische Prinzip «Das Ganze ist mehr als die Summe seiner Teile» prägte.',
      'tausch': 'Reinhard Tausch: Pionier der Gesprächspsychotherapie im deutschsprachigen Raum; übertrug und erforschte Rogers’ Ansatz empirisch.',
      'gesprächspsychotherapie': 'Deutschsprachige Bezeichnung für Carl Rogers’ Personzentrierte Psychotherapie (geprägt durch Tausch und die GwG).',
      'gwg': 'Gesellschaft für Personzentrierte Psychotherapie und Beratung (gegründet 1970) als bedeutender Fachverband im deutschsprachigen Raum.',
      'cuijpers': 'Pim Cuijpers: Psychotherapieforscher; Meta-Analysen zur Wirksamkeit von Psychotherapie (u. a. NNT, Verfahrensvergleiche, Spontanremission).',
      'hardy': 'Gillian Hardy: Psychotherapieforscherin; empirische Befunde zur therapeutischen Beziehung, Prozessforschung und Wirkfaktoren.',
      'elliott': 'Robert Elliott: Führender Forscher zur Wirksamkeit humanistischer und erlebnisorientierter Therapien (Meta-Analysen mit hohen Prä-Post-Effektstärken).',
      'dodo-bird': 'Dodo-Bird-Verdikt (Luborsky/Wampold): «Alle haben gewonnen und alle verdienen Preise» – ähnliche Gesamtwirksamkeit evidenzbasierter Verfahren.',
      'pap-s': 'Praxisstudie Ambulante Psychotherapie Schweiz (von Wyl et al.): Naturalistische Versorgungsstudie zur Wirksamkeit ambulanter Psychotherapie.',
      'effektstärke': 'Statistisches Mass (z. B. Cohen’s d / Hedges’ g) für die Grösse eines Therapieeffekts unabhängig von der Stichprobengrösse.',
      'nnt': 'Number Needed to Treat: Anzahl Personen, die behandelt werden müssen, damit eine zusätzliche Person gesundet (niedriger Wert = höhere Wirksamkeit).',
      'spontanremission': 'Besserung psychischer Beschwerden über die Zeit auch ohne formale Psychotherapie – wichtiger Vergleichsmassstab in der Wirksamkeitsforschung.',
      'allegiance': 'Forschungsbias durch die theoretische Überzeugung der Studienautor:innen: Verfahren schneiden oft besser ab, wenn Forschende ihnen nahestehen.',
      'manualtreue': 'Adhärenz an ein standardisiertes Therapiemanual; in der Prozessforschung oft schwächer wirksam als Allianz, Empathie und Flexibilität.',
      'care-pathway': '1. Wirkpfad im Kontextuellen Modell (Wampold): Heilende Wirkung einer empathischen, vertrauensvollen und echten therapeutischen Beziehung.',
      'expectancy-pathway': '2. Wirkpfad im Kontextuellen Modell (Wampold): Plausibles Erklärungsmodell weckt Hoffnung, Sinn und realistische Besserungserwartung.',
      'specific-pathway': '3. Wirkpfad im Kontextuellen Modell (Wampold): Stimmige therapeutische Handlungen führen zu konkreten, gesundheitsfördernden Alltagserfahrungen.',
      'zielkonsens': 'Gemeinsame Übereinstimmung von Klient:in und Therapeut:in über Therapieziele und Vorgehen – empirisch stark belegter Wirkfaktor.',
      'allianz': 'Therapeutische Arbeitsbeziehung aus emotionaler Bindung, Zielkonsens und Einigkeit über Aufgaben (Bordin).',
      'adhärenz': 'Grad der Übereinstimmung des therapeutischen Handelns mit einem definierten Manual oder Behandlungsprotokoll.',
      'aktualisierungstendenz': 'Angeborenes menschliches Grundstreben nach Wachstum, Entfaltung, Autonomie und Selbstregulation (Carl Rogers).',
      'selbstaktualisierung': 'Teilbereich der Aktualisierungstendenz (Rogers), der auf die Erhaltung und Entfaltung des bewussten Selbstkonzepts gerichtet ist.',
      'kartoffel': 'Rogers’ berühmte Metapher: Selbst im dunklen Keller treiben Kartoffeln zarte Triebe zum Licht – Sinnbild der unzerstörbaren Aktualisierungstendenz.',
      'kongruenz': 'Echtheit und Transparenz der Therapeut:in: Übereinstimmung zwischen innerem Erleben, Bewusstsein und Kommunikation.',
      'inkongruenz': 'Spannung bzw. Widerspruch zwischen dem eigenen organismischen Erleben und dem bewussten Selbstkonzept (Quelle psychischer Störungen nach Rogers).',
      'empathie': 'Einfühlendes Verstehen der inneren Bezugswelt der Klient:in «als ob» es die eigene wäre – ohne die Grenze zu verlieren.',
      'als-ob': 'Präzisierung von Empathie (Rogers): Sich tief einfühlen, «als ob» man die andere Person wäre, ohne die eigene Identität und Grenze zu verlieren.',
      'wertschätzung': 'Bedingungsfreie positive Beachtung und Akzeptanz der Person unabhängig von einzelnen Verhaltensweisen.',
      'selbstkonzept': 'Organisiertes Bild von sich selbst, geprägt durch eigene Erfahrungen und verinnerlichte Bewertungsbedingungen.',
      'bewertungsbedingungen': 'Verinnerlichte Bedingungen («Ich bin nur wertvoll, wenn…»), die zu Selbstentfremdung und Inkongruenz führen.',
      'symbolisierung': 'Personzentrierte Theorie (Rogers): Genaue, unverzerrte Integration von organismischem Erleben ins bewusste Selbstkonzept.',
      'nachsymbolisierung': 'Nachträgliches sprachliches und emotionales Erfassen zuvor verzerrter oder verleugneter Erfahrungen im Therapieprozess.',
      'erlebensstrom': 'Kontinuierlicher innerer Fluss aus Gefühlen, Körperempfindungen, Wahrnehmungen und Bedeutungen (Gendlin / Rogers).',
      'experiencing': 'Unmittelbares, körperlich-emotionales Erleben im Moment (Gendlin) als zentraler Veränderungsmotor in humanistischen Therapien.',
      'intellektualisierung': 'Abstandnehmen vom unmittelbaren Gefühl durch rein abstraktes, kopflastiges Analysieren statt spürendem Erleben.',
      'abstraktionsebenen': 'Modell nach Höger / Eckert & Kriz: Gliedert Beziehung von allgemeinen Merkmalen (I) über Haltung (II) bis zu spezifischen Verhaltensweisen (IV).',
      'ebene ii': 'Ebene der übergreifenden therapeutischen Grundhaltung (Empathie, Wertschätzung, Kongruenz) – Kernfokus humanistischer Ansätze.',
      'haltung': 'Innere professionelle Ausrichtung der Therapeut:in (Ebene II), die wirksamer ist als isolierte Einzeltechniken.',
      'verhaltensanweisungen': 'Konkrete Gesprächstechniken auf Ebene III/IV, die nur eingebettet in eine echte Grundhaltung glaubwürdig wirken.',
      'verbalisierung': 'Einfühlsames Spiegeln und In-Worte-Fassen der emotionalen Erlebnisinhalte der Klient:in (VEE).',
      'klientenzentriert': 'Frühere Bezeichnung für Rogers’ Ansatz: Fokus auf das Erleben und die Selbststeuerung der Klient:in statt auf Störungsmanuale.',
      'personzentriert': 'Moderne Bezeichnung für Rogers’ Ansatz: Betont die Begegnung von Person zu Person auf Augenhöhe.',
      'ehrenfels': 'Christian von Ehrenfels: Beschrieb 1890 «Gestaltqualitäten» (z. B. Melodie bleibt trotz Transposition erkennbar) – Grundstein der Gestaltpsychologie.',
      'gestaltqualitäten': 'Übersummativität und Transponierbarkeit: Ein Ganzes besitzt Eigenschaften, die über die blosse Summe seiner Einzelteile hinausgehen.',
      'atomismus': 'Gegenposition zur Gestaltpsychologie: Zerlegung des Erlebens in isolierte Einzelelemente ohne Blick auf den Gesamtzusammenhang.',
      'buber': 'Martin Buber: Dialogphilosoph; unterschied die echte, wechselseitige «Ich-Du»-Begegnung von der instrumentellen «Ich-Es»-Beziehung.',
      'ich-du': 'Martin Buber: Unmittelbare, wertschätzende Begegnung zweier Subjekte auf Augenhöhe ohne Verdinglichung (Kern humanistischen Beziehungsverständnisses).',
      'nachsozialisierung': 'Korrigierende Beziehungserfahrung in der Therapie, die frühere Entfremdung und rigide Bewertungsbedingungen mildert.',
      'existenzielle freiheit': 'Menschliche Fähigkeit, angesichts gegebener Umstände selbst Stellung zu beziehen, zu wählen und Verantwortung zu tragen.',
      'perls': 'Fritz & Laura Perls: Begründer:innen der Gestalttherapie; verbanden Psychoanalyse, Gestaltpsychologie und Existenzphilosophie zu erlebnisorientierter Arbeit im Hier und Jetzt.',
      'westküsten-stil': 'Expressiver, konfrontativer Gestalttherapie-Stil (später Fritz Perls, Esalen/Kalifornien) mit Fokus auf unmittelbare Selbstverantwortung.',
      'ostküsten-stil': 'Dialogischer, beziehungs- und körperorientierter Gestalttherapie-Stil (Laura Perls, Paul Goodman, New York) mit sanfterer Kontaktarbeit.',
      'kontaktgrenze': 'Gestalttherapie: Dynamische Schnittstelle zwischen Organismus und Umwelt, an der Begegnung, Austausch und Abgrenzung stattfinden.',
      'figur-grund': 'Gestaltprinzip: Das aktuell drängendste Bedürfnis tritt klar als «Figur» vor dem «Grund» hervor und weicht nach Befriedigung zurück.',
      'gewahrsein': 'Awareness (Gestalttherapie): Waches, unverzerrtes Wahrnehmen von Körper, Gefühlen, Gedanken und Kontakt im Hier und Jetzt.',
      'leerer stuhl': 'Gestalt- und EFT-Technik: Dialog mit einer abwesenden Bezugsperson oder einem eigenen inneren Anteil zur Klärung unerledigter Gefühle.',
      'moreno': 'Jacob L. Moreno: Begründer des Psychodramas, der Soziometrie und der Gruppenpsychotherapie; stellte Spontaneität und szenisches Handeln ins Zentrum.',
      'kreativität': 'Psychodrama (Moreno): Spontane, neue Antwort auf eine alte oder neue Situation – Gegenteil von erstarrter «Kulturkonserve».',
      'soziometrie': 'Morenos Methode zur empirischen Erfassung und Visualisierung von Anziehung, Ablehnung und Beziehungsstrukturen in Gruppen.',
      'protagonist': 'Im Psychodrama das Gruppenmitglied, dessen persönliches Thema stellvertretend auf der Bühne szenisch bearbeitet wird.',
      'erwärmungsphase': '1. Phase im Psychodrama: Vertrauensaufbau, Themenfindung und Einstimmung der Gruppe und der Protagonist:in.',
      'aktionsphase': '2. Phase im Psychodrama: Szenische Darstellung auf der Bühne mit Techniken wie Rollentausch, Doppeln und Spiegeln.',
      'integrationsphase': '3. Phase im Psychodrama (Sharing & Rollenfeedback): Zurückholen in die Gruppe, Teilen eigener Resonanzen und Alltagsübertragung.',
      'doppeln': 'Psychodrama-Technik: Eine Hilfs-Ich-Person spricht unausgesprochene innere Gefühle und Gedanken der Protagonist:in in der Ich-Form aus.',
      'rollentausch': 'Kerntechnik im Psychodrama: Protagonist:in wechselt in die Rolle des Gegenübers, um dessen Perspektive unmittelbar zu erleben.',
      'reich': 'Wilhelm Reich: Pionier der Körperpsychotherapie; prägte das Konzept der «Charakter- und Muskelpanzerung» durch chronisch blockierte Emotionen.',
      'bioenergetik': 'Körperpsychotherapeutischer Ansatz (Alexander Lowen, nach Reich): Arbeitet mit Atmung, Erdung und Bewegung zum Lösen chronischer Spannungen.',
      'frankl': 'Viktor E. Frankl: Begründer der Logotherapie und Existenzanalyse («Wille zum Sinn»); betonte geistige Freiheit trotz schwerster Umstände.',
      'längle': 'Alfried Längle: Weiterentwickler der modernen Existenzanalyse; formulierte die 4 existenzanalytischen Grundmotivationen.',
      'grundmotivationen': 'Alfried Längle: 1. Sein-Können (Halt/Schutz), 2. Leben-Mögen (Beziehung/Wert), 3. Selbstsein-Dürfen (Authentizität), 4. Sinn-Wollen (Zukunft).',
      'noogene neurose': 'Existenzanalyse/Logotherapie (Frankl): Psychisches Leiden infolge von Sinnkrise, Wertkonflikt oder existenziellem Vakuum.',
      'existenzielles vakuum': 'Frankl: Gefühl innerer Leere und Sinnlosigkeit, das entsteht, wenn weder Instinkte noch Traditionen noch eigener Sinn Halt geben.',
      'dereflexion': 'Logotherapie (Frankl): Umlenkung übermässiger selbstkritischer Selbstbeobachtung (Hyperreflexion) weg vom Symptom hin auf sinnvolle Inhalte.',
      'paradoxe intention': 'Logotherapie (Frankl): Humorvolles absichtliches Herbeiwünschen des gefürchteten Symptoms, um die lähmende Erwartungsangst zu brechen.',
      'sokratischer dialog': 'Fragende Gesprächsführung (u. a. Existenzanalyse/KVT), die Klient:innen hilft, eigene Werte, Widersprüche und Sinnquellen selbst zu entdecken.',
      'greenberg': 'Leslie Greenberg: Mitbegründer der Emotionsfokussierten Therapie (EFT); erforschte, wie maladaptive Emotionen durch neue adaptive Emotionen transformiert werden.',
      'primäre emotionen': 'EFT (Greenberg): Unmittelbare, authentische Erstreaktionen auf eine Situation (adaptiv z. B. gesunde Trauer/Wut oder maladaptiv z. B. alte Scham).',
      'sekundäre emotionen': 'EFT (Greenberg): Reaktive Schutz- oder Folgegefühle, die eine verletzlichere primäre Emotion überdecken (z. B. Wut über tiefer Angst/Scham).',
      'innerer kritiker': 'EFT / Gestalt (Zwei-Stuhl-Dialog): Abwertender innerer Selbstanteil, der Selbstzweifel erzeugt und in den Dialog mit dem verletzten Selbst gebracht wird.',
      'gendlin': 'Eugene T. Gendlin: Philosoph und Psychologe (Schüler Rogers’); entdeckte das «Focusing» und den körperlich gespürten «Felt Sense».',
      'felt sense': 'Focusing (Gendlin): Ganzheitliches, zunächst noch vages körperlich-emotionales Gespür für eine Situation, aus dem klare neue Bedeutung erwächst.',
      'felt shift': 'Focusing (Gendlin): Spürbare körperliche Erleichterung und innere Verschiebung, wenn ein passendes Wort oder Bild den Felt Sense genau trifft.',
      'clearing a space': '1. Schritt im Focusing (Gendlin): Inneres Freiraum-Schaffen, indem belastende Themen zunächst wahrgenommen und mit etwas Abstand abgelegt werden.',
      'resonating': 'Focusing-Schritt (Gendlin): Hin- und Herprüfen zwischen gefundenem Wort/Symbol («Handle») und dem körperlichen Felt Sense auf genaue Stimmigkeit.',
      'murky zone': 'Focusing (Gendlin): Der noch unscharfe, körperlich spürbare Übergangsbereich («Felt Sense»), aus dem neue Bedeutung entsteht.',
      'self-leadership': 'Arbeit mit inneren Anteilen: Führung durch ein mitfühlendes, ruhiges Selbst, das zwischen inneren Stimmen vermittelt.',
      'no bad parts': 'Grundhaltung der Teilearbeit: Selbst belastende oder destruktiv wirkende innere Anteile verfolgen ursprünglich eine gute Schutzabsicht.',

      // --- FREUDdle: Psychoanalyse, Psychodynamik, Objektbeziehung, Selbstpsychologie, Mentalisierung ---
      'unbewusst': 'Psychoanalyse: Psychische Inhalte, Konflikte und Wünsche ausserhalb des bewussten Zugangs, die dennoch Erleben und Symptome steuern.',
      'vorbewusst': 'Topisches Modell (Freud): Inhalte, die aktuell nicht bewusst sind, aber ohne grösseren Widerstand ins Bewusstsein gerufen werden können.',
      'dynamisches unbewusstes': 'Freud: Durch aktive Verdrängung vom Bewusstsein ferngehaltene Konflikte und Wünsche, die dennoch dynamisch weiterwirken.',
      'metapsychologie': 'Freuds theoretische Grundlegung der Psychoanalyse aus topischer, dynamischer und ökonomischer Perspektive.',
      'kompromiss': 'Freud: Ein Symptom entsteht als Kompromissbildung zwischen verdrängtem Wunsch/Triebimpuls und der Abwehr des Ich.',
      'hysterie': 'Historischer Ausgangspunkt der Psychoanalyse (Breuer & Freud): Körperliche Symptome ohne organische Ursache als Ausdruck psychischer Konflikte.',
      'hypnose': 'Frühe Methode Breuers & Freuds (vor der freien Assoziation), um Zugang zu verdrängten traumatischen Erinnerungen zu gewinnen.',
      'suggestion': 'Direkte Beeinflussung durch die Therapeut:in – von Freud zugunsten von freier Assoziation und Einsicht überwunden.',
      'eingeklemmter affekt': 'Affekt-Trauma-Modell (Breuer & Freud): Bei einem Trauma nicht abreagierte Emotion, die wie ein Fremdkörper im Seelenleben weiterwirkt.',
      'schreckaffekt': 'Plötzliche emotionale Überwältigung im frühen Traumamodell, die eine normale seelische Verarbeitung blockiert.',
      'fremdkörper': 'Freuds Metapher im Affekt-Trauma-Modell: Die unverarbeitete traumatische Erinnerung wirkt wie ein eingedrungener Splitter dauerhaft weiter.',
      'konversion': 'Umsetzung eines unbewussten psychischen Konflikts oder eingeklemmten Affekts in ein körperliches Symptom ohne organischen Befund.',
      'abreaktion': 'Kathartische Methode (Breuer & Freud): Nachträgliche emotionale Entladung eines zuvor «eingeklemmten» traumatischen Affekts.',
      'kathartisch': 'Reinigende emotionale Entladung verdrängter Affekte durch Wiedererinnern und Aussprechen (Vorläufer der eigentlichen Psychoanalyse).',
      'paradigmenwechsel': 'Freuds Wende 1897: Übergang von der reinen Verführungstheorie (reales Trauma) zur Bedeutung subjektiver Wünsche, Phantasien und innerer Konflikte.',
      'wunscherfüllung': 'Freuds zentrale Traumthese: Der Traum ist eine (durch Zensur entstellte) halluzinatorische Erfüllung eines unbewussten Wunsches.',
      'seelischer apparat': 'Freuds Modell psychischer Strukturen und Prozesse (zuerst topisch: Ubw/Vbw/Bw, später strukturell: Es/Ich/Über-Ich).',
      'hüter des schlafs': 'Freuds Funktion des Traums: Störende innere Wünsche oder äussere Reize werden in Traumbilder umgearbeitet, damit der Schlaf erhalten bleibt.',
      'via regia': 'Freuds Bezeichnung des Traums als «Königsweg zur Kenntnis des Unbewussten im Seelenleben».',
      'tagesrest': 'Aktuelles, oft unscheinbares Erlebnis vom Vortag, an das der unbewusste Wunsch bei der Traumbildung anknüpft.',
      'latenter traumgedanke': 'Der verborgene, unbewusste Konflikt- und Wunschgehalt hinter dem oberflächlich erinnerten (manifesten) Trauminhalt.',
      'traumarbeit': 'Unbewusste Umwandlung latenter Traumgedanken in den manifesten Traum durch Verdichtung, Verschiebung, Symbolisierung und sekundäre Bearbeitung.',
      'zensur': 'Psychische Schutzinstanz zwischen Unbewusstem und Bewusstsein, die anstössige Wünsche entstellt oder zurückhält.',
      'verdichtung': 'Mechanismus der Traumarbeit: Mehrere Personen, Gedanken oder Bedeutungen verschmelzen zu einer einzigen verdichteten Traumfigur.',
      'verschiebung': 'Mechanismus der Traumarbeit und Abwehr: Die emotionale Besetzung wird von einem bedeutsamen, konfliktbeladenen Inhalt auf ein harmloses Detail verlagert.',
      'jung': 'Carl Gustav Jung: Begründer der Analytischen Psychologie; erweiterte das Unbewusste um das kollektive Unbewusste und Archetypen.',
      'triebmodell': 'Freuds frühes Modell psychischer Energie (Libido/Aggression) und psychosexueller Entwicklungsphasen.',
      'somatische quelle': 'Körperlicher Ursprungsort eines Triebs (erogene Zone) im Freudschen Triebmodell neben Drang, Ziel und Objekt.',
      'triebrepräsentanzen': 'Psychische Ausdrucksformen biologischer Triebe im Seelenleben in Form von Vorstellungen/Phantasien und Affekten.',
      'versagung': 'Frustration eines Triebwunsches durch innere oder äussere Realität – zentraler Auslöser für Regression, Konflikt oder Sublimierung.',
      'abwehr': 'Unbewusste Schutzmechanismen des Ich zur Bewältigung von Angst, Scham und intrapsychischen Konflikten.',
      'sexualtrieb': 'Triebkraft (Libido) auf Lustgewinn und Bindung gerichtet; in Freuds 1. Triebtheorie dem Selbsterhaltungstrieb gegenübergestellt.',
      'selbsterhaltungstrieb': 'Ich-Triebe zur Sicherung des physischen Überlebens (Hunger, Schutz) in Freuds 1. Triebtheorie (1910).',
      'narzissmus': 'Besetzung des eigenen Selbst mit Libido (gesundes Selbstwertgefühl vs. pathologische Selbstwertregulation und Grandiosität).',
      'ich-libido': 'Freuds 2. Triebtheorie (1914): Auf das eigene Selbst gerichtete psychische Energie im Wechselspiel mit der Objektlibido.',
      'objektlibido': 'Freuds 2. Triebtheorie (1914): Auf äussere Bezugspersonen (Objekte) gerichtete Bindungs- und Liebesenergie.',
      'todestrieb': 'Freuds 3. Triebtheorie (1920, Thanatos): Hypothetischer Grundtrieb nach Spannungsabbau, Wiederholung und Destruktion (Gegenpol zu Eros).',
      'eros': 'Lebenstrieb in Freuds später Triebtheorie (1920): Streben nach Verbindung, Erhalt und immer grösseren Einheiten (Gegenpol zu Thanatos).',
      'thanatos': 'Bezeichnung für den Todes- bzw. Destruktionstrieb in Freuds 3. Triebtheorie (1920).',
      'identifikation': 'Unbewusste Übernahme von Eigenschaften, Werten oder Rollen wichtiger Bezugspersonen (z. B. Über-Ich-Bildung am Ende der Ödipusphase).',
      'inzestverbot': 'Kulturelle und psychische Grenze in der ödipalen Entwicklung, die Triebverzicht, Identifikation und spätere reife Partnerwahl ermöglicht.',
      'autoerotisch': 'Frühe kindliche Lustgewinnung am eigenen Körper (z. B. Lutschen) noch vor der gerichteten Objektwahl.',
      'oral': '1. psychosexuelle Phase (1. Lebensjahr): Mundzone, Geborgenheit, Abhängigkeit, Einverleiben und Urvertrauen.',
      'anal': '2. psychosexuelle Phase (2.–3. Lebensjahr): Autonomie, Kontrolle, Festhalten vs. Loslassen und Machtkämpfe.',
      'phallisch': '3. psychosexuelle Phase (3.–5. Lebensjahr): Ödipale Triangulierung, Geschlechtsidentität, Rivalität und Über-Ich-Entwicklung.',
      'latenz': '4. psychosexuelle Phase (ca. 6.–11. Lebensjahr): Beruhigung der Triebspannung, Fokus auf Lernen, Sozialisation und Gleichaltrige.',
      'genital': '5. psychosexuelle Phase (ab Pubertät): Integration der Partialtriebe unter reifer Beziehungs- und Liebesfähigkeit.',
      'partialtriebe': 'Einzelne frühkindliche Triebkomponenten (oral, anal, phallisch), die sich erst in der reifen Entwicklung integrieren.',
      'fixierung': 'Haftenbleiben psychischer Energie auf einer früheren Entwicklungsstufe durch übermässige Verwöhnung oder starke Versagung.',
      'regression': 'Unbewusstes (oft reversibles) Zurückfallen auf frühere, kindlichere Erlebens- oder Bewältigungsmodi unter Belastung.',
      'ersatzbefriedigung': 'Umwegige, oft symptomatische Befriedigung eines verdrängten Wunsches, wenn die direkte Erfüllung blockiert ist.',
      'lustprinzip': 'Steuerungsprinzip des Es: Streben nach sofortiger Triebabfuhr, Lustgewinn und Unlustvermeidung ohne Rücksicht auf Realität.',
      'realitätsprinzip': 'Steuerungsprinzip des Ich: Berücksichtigt äussere Bedingungen und ermöglicht Triebaufschub zugunsten langfristiger Sicherheit.',
      'primärprozess': 'Funktionsweise des Unbewussten/Es: sprunghaft, assoziativ, zeitlos, geprägt von Verdichtung, Verschiebung und sofortiger Wunscherfüllung.',
      'sekundärprozess': 'Funktionsweise des bewussten Ich: logisch, zeitlich geordnet, realitätsprüfend und fähig zum gedanklichen Probehandeln.',
      'triebaufschub': 'Zentrale Ich-Leistung unter dem Realitätsprinzip: Impulse nicht sofort auszuleben, sondern Bedingungen und Folgen abzuwägen.',
      'probehandeln': 'Denken als energiesparendes inneres Durchspielen von Handlungsalternativen vor der realen Umsetzung (Sekundärprozess).',
      'signalangst': 'Freuds 2. Angsttheorie (1926): Vom Ich erzeugtes Warnsignal bei drohendem Konflikt, das gezielt Abwehrmechanismen aktiviert.',
      'strukturmodell': 'Freuds Instanzenmodell (1923) aus Es (Triebe), Ich (Realitätsprüfung/Vermittlung) und Über-Ich (Gewissen/Ideale).',
      'es': 'Instanz im Strukturmodell (1923): Unbewusster Sitz von Trieben, Wünschen und Affekten, gesteuert vom Lustprinzip.',
      'ich': 'Vermittelnde Instanz zwischen Es, Über-Ich und Aussenwelt; zuständig für Realitätsprüfung, Abwehr, Planung und Selbstregulation.',
      'über-ich': 'Verinnerlichte elterliche und gesellschaftliche Normen, Gewissen und Ich-Ideal im Strukturmodell (1923).',
      'wiederholungszwang': 'Unbewusste Tendenz, belastende frühe Beziehungsmuster immer wieder neu zu inszenieren – oft im unbewussten Versuch einer Bewältigung.',
      'mentzos': 'Stavros Mentzos: Psychodynamischer Theoretiker; konzipierte Symptome als «Modus der konfliktverarbeitenden Bewältigung» (z. B. Autonomie vs. Abhängigkeit).',
      'modus der konfliktverarbeitung': 'Mentzos: Psychische Symptome sind aktive, wenn auch kostspielige Schutz- und Lösungsversuche für unbewusste Grundkonflikte.',
      'grundregel': 'Psychoanalytische Aufforderung zur freien Assoziation: Alles aussprechen, was durch den Kopf geht, ohne Zensur oder Auswahl.',
      'freie assoziation': 'Zentrale analytische Methode: Unzensiertes Aussprechen von Einfällen, Bildern und Gefühlen zur Erschliessung unbewusster Zusammenhänge.',
      'gleichschwebend': 'Gleichschwebende Aufmerksamkeit: Non-selektives, offenes Zuhören der Analytiker:in als Pendant zur freien Assoziation.',
      'bion': 'Wilfred R. Bion: Britischer Psychoanalytiker; prägte «Containing» und die Haltung «without memory and desire» (offen ohne Vorurteil).',
      'without memory and desire': 'Wilfred Bion: Therapeutische Offenheit im Hier und Jetzt ohne starre Erwartungen, Vorwissen oder eigenen Veränderungsdruck.',
      'abstinenz': 'Analytische Regel: Keine Befriedigung eigener (narzisstischer/sexueller) Bedürfnisse der Therapeut:in und bewusste professionelle Grenzziehung.',
      'narzisstische gratifikation': 'Selbstwert-Befriedigung der Therapeut:in auf Kosten der Patient:in – genau davor schützt die Abstinenzregel.',
      'übertragung': 'Unbewusstes Wiedererleben früher Beziehungsmuster und Affekte in der aktuellen Beziehung zur Therapeut:in.',
      'gegenübertragung': 'Gesamtheit der bewussten und unbewussten emotionalen Reaktionen der Therapeut:in auf die Patient:in – zentrales diagnostisches Instrument.',
      'reinszenierung': 'Wiederholung früher unbewusster Beziehungsszenen im aktuellen therapeutischen Kontakt (vgl. Übertragung / Enactment).',
      'sandler': 'Joseph Sandler: Beschrieb «Rollenübernahmebereitschaft» (Role-Responsiveness) – wie Patient:innen unbewusst vertraute Rollenangebote an Therapeut:innen richten.',
      'rollenangebote': 'Sandler: Unbewusste Beziehungsappelle der Patient:in, durch die die Therapeut:in in vertraute Rollen früher Bezugspersonen gezogen wird.',
      'klüwer': 'Rolf Klüwer: Prägte den Begriff «Handlungsdialog» – unbewusstes wechselseitiges Agieren zwischen Patient:in und Therapeut:in als Erkenntnisquelle.',
      'handlungsdialog': 'Klüwer: Szenisches Zusammenspiel von Aktion und Reaktion in der Therapie, das später gemeinsam reflektiert und versprachlicht wird.',
      'arbeitsbündnis': 'Working Alliance (Greenson / Zetzel): Bewusster, kooperativer Teil der Therapiebeziehung, der das gemeinsame Arbeiten auch bei Konflikten trägt.',
      'working alliance': 'Kooperatives Arbeitsbündnis aus emotionaler Tragfähigkeit und gemeinsamer Bereitschaft zur Reflexion.',
      'therapeutische ich-spaltung': 'Fähigkeit der Patient:in, Gefühle intensiv zu erleben und sie zugleich mit dem «analysierenden Ich» aus einer Als-ob-Distanz zu betrachten.',
      'analysierendes ich': 'Reflektierender Anteil des Ich, der gemeinsam mit der Therapeut:in das eigene Erleben und Übertragungsmuster betrachten kann.',
      'lehranalyse': 'Eigene tiefgehende Selbsterfahrung von Psychoanalytiker:innen zur Reflexion blinder Flecken und zur Nutzung der Gegenübertragung.',
      'widerstand': 'Unbewusste Schutzkräfte gegen schmerzhafte Einsichten oder Veränderungen im therapeutischen Prozess.',
      'durcharbeiten': 'Wiederholtes Erkennen, Durchleben und Integrieren eines Konflikts in verschiedenen Alltagssituationen, bis dauerhafte Veränderung gelingt.',
      'ich-funktionen': 'Leistungen des Ich (Realitätsprüfung, Affektregulation, Impulskontrolle, Urteilsvermögen, Abwehr und synthetische Funktion).',
      'ich-stärke': 'Fähigkeit des Ich, innere Konflikte, Affekte und äussere Belastungen flexibel zu integrieren, ohne in starre Abwehr oder Dekompensation zu kippen.',
      'anna freud': 'Begründerin der Ich-Psychologie und Kinderanalyse; systematisierte 1936 die Abwehrmechanismen («Das Ich und die Abwehrmechanismen»).',
      'abwehrmechanismen': 'Unbewusste Schutzstrategien des Ich gegen Angst und Konflikte – geordnet von unreifen (z. B. Spaltung) bis zu reifen (z. B. Sublimierung, Humor).',
      'heinz hartmann': 'Hauptvertreter der Ich-Psychologie (1939): Beschrieb primäre autonome Ich-Funktionen (Wahrnehmung, Denken, Motorik), die unabhängig von Konflikten reifen.',
      'primäre autonome ich-funktionen': 'Heinz Hartmann (1939): Angeborene, konfliktfreie Ich-Anlagen (z. B. Wahrnehmung, Gedächtnis, Sprache, Motorik) zur Anpassung an die Umwelt.',
      'ebene 1': 'Unreife, realitätsverändernde Abwehr auf niedrigem Strukturniveau (z. B. psychotische Verleugnung, projektive Verzerrung).',
      'ebene 2': 'Beziehungsverändernde Abwehr auf mittlerem Strukturniveau (z. B. Spaltung, Idealisierung/Entwertung, projektive Identifizierung).',
      'ebene 3': 'Reifere, rein intrapsychische Abwehr auf höherem Strukturniveau (z. B. Verdrängung, Intellektualisierung, Rationalisierung, Sublimierung).',
      'verdrängung': 'Reifer Abwehrmechanismus: Ausblenden belastender Konflikte, Wünsche oder Erinnerungen aus dem Bewusstsein.',
      'spaltung': 'Unreifer Abwehrmechanismus: Rigide Trennung von Selbst- und Objektrepräsentanzen in «nur gut» vs. «nur böse».',
      'projektion': 'Zuschreibung eigener abgewehrter Impulse, Gefühle oder Eigenschaften an andere Personen.',
      'selbst-objekt-beziehungsrepräsentanzen': 'Verinnerlichte innere Bilder von sich selbst, den wichtigen Bezugspersonen und den zugehörigen emotionalen Beziehungserfahrungen.',
      'reexternalisierung': 'Unbewusstes Nach-aussen-Tragen innerer Beziehungsmuster auf aktuelle Beziehungen, sodass alte Szenen erneut erlebt werden.',
      'melanie klein': 'Pionierin der Objektbeziehungstheorie und Kinderanalyse (Spieltechnik); beschrieb frühe Spaltung, paranoid-schizoide und depressive Position.',
      'kinderanalyse': 'Psychoanalytische Arbeit mit Kindern über Spiel und Zeichnen als kindgerechtes Äquivalent zur freien Assoziation (Melanie Klein / Anna Freud).',
      'fairbairn': 'W. Ronald D. Fairbairn: Radikaler Objektbeziehungstheoretiker – der Mensch sucht primär nach Beziehung/Objekt, nicht primär nach blosser Trieblust.',
      'winnicott': 'Donald W. Winnicott: Kinderarzt und Psychoanalytiker; prägte «Good enough mother», «Holding Environment», Übergangsobjekt und «Falsches Selbst».',
      'nursing couple': 'Winnicott: Ein Baby existiert psychisch nie allein, sondern stets nur als dyadische Beziehungseinheit mit seiner Bezugsperson.',
      'good enough mother': 'Winnicott: Eine «hinreichend gute» Bezugsperson, die verlässlich schützt, aber durch dosierte Unvollkommenheit gesunde Autonomie ermöglicht.',
      'holding environment': 'Winnicott: Haltender, verlässlicher emotionaler und physischer Schutzraum, der kindliche Selbstentwicklung und Integration trägt.',
      'falsches selbst': 'Winnicott: Überangepasste Schutzfassade, wenn ein Kind früh die Bedürfnisse der Bezugsperson statt der eigenen Impulse bedienen muss.',
      'ich-synton': 'Erleben oder Verhalten, das als stimmig und zum eigenen Selbst gehörig empfunden wird (oft bei Persönlichkeitsstörungen, wenig Leidensdruck).',
      'ich-dyston': 'Erleben oder Symptom, das als fremd, störend und belastend empfunden wird (z. B. Zwangsgedanken, Phobien – hoher Leidensdruck).',
      'konfliktpathologie': 'Psychische Störung bei gut entwickelter Ich-Struktur infolge unbewusster innerer Konflikte (vs. Struktur-/Defizitpathologie).',
      'affektregulierung': 'Fähigkeit, eigene Emotionen wahrzunehmen, zu modulieren und zu beruhigen – zentrales Ziel strukturorientierter Psychotherapie.',
      'kohut': 'Heinz Kohut: Begründer der Selbstpsychologie; stellte Selbstwert, Selbstkohärenz, Spiegelung und Selbstobjekte in den Mittelpunkt.',
      'selbstpsychologie': 'Psychodynamische Strömung (Heinz Kohut): Fokus auf Entwicklung eines stabilen Selbst durch empathische Spiegelung und Selbstobjekterfahrungen.',
      'selbstpathologie': 'Störungen des Selbstgefühls und der Selbstkohärenz (z. B. narzisstische Verletzlichkeit, Fragmentierungsangst) durch frühe Empathiedefizite.',
      'gesunder narzissmus': 'Stabiles, realistisches Selbstwertgefühl, Vitalität und gesunde Selbstbehauptung aus früher empathischer Spiegelung (Kohut).',
      'selbstkohärenz': 'Inneres Gefühl von Ganzheit, Kontinuität und Stabilität des eigenen Selbst im Unterschied zu Fragmentierung.',
      'fragmentierung': 'Kohut: Schmerzhaftes Gefühl inneren Zerfallens oder drohenden Selbstverlusts bei schwerer Kränkung oder fehlendem Halt.',
      'selbstobjekt': 'Kohut: Eine Bezugsperson, die psychisch als Teil des eigenen Selbst erlebt wird und lebenswichtige Spiegelungs- oder Beruhigungsfunktionen übernimmt.',
      'grössenselbst': 'Kohut: Frühkindliches Bedürfnis nach Bewunderung und Grösse, das bei gesunder Entwicklung durch dosierte Frustration in reifen Ehrgeiz mündet.',
      'dosierte frustration': 'Kohut («optimale Frustration»): Kleine, bewältigbare Enttäuschungen ermöglichen die Verinnerlichung von Selbstregulationsfunktionen.',
      'nachentwicklung': 'Strukturbezogenes Therapieziel: Nachreifen fehlender Ich- und Selbstregulationsfunktionen in einer verlässlichen therapeutischen Beziehung.',
      'daniel stern': 'Säuglingsforscher (1985): Zeigte, dass Babys von Geburt an aktive soziale Interaktionspartner sind, die affektive Abstimmung suchen.',
      'still face': 'Experiment (Tronick): Ein plötzlich ausdrucksloses Gesicht der Bezugsperson löst beim Säugling rasch Stress aus – Beleg für interaktive Affektregulation.',
      'fonagy': 'Peter Fonagy: Mitbegründer des Mentalisierungskonzepts und der MBT; verband Bindungstheorie, Psychoanalyse und Entwicklungspsychologie.',
      'gergely': 'György Gergely: Entwicklungspsychologe; formulierte mit Fonagy das soziale Biofeedback-Modell der markierten Affektspiegelung.',
      'mentalisierung': 'Fähigkeit (Fonagy), eigenes und fremdes Verhalten anhand innerer mentaler Zustände (Gefühle, Absichten, Wünsche) zu verstehen.',
      'mentalisation': 'Fähigkeit (Fonagy), eigenes und fremdes Verhalten anhand innerer mentaler Zustände (Gefühle, Absichten, Wünsche) zu verstehen.',
      'affektspiegelung': 'Elterliches Aufgreifen und Zurückspiegeln kindlicher Gefühle, wodurch das Kind eigene Emotionen erst erkennen und benennen lernt.',
      'markierung': 'Fonagy & Gergely: Leicht übertriebenes Spiegeln (z. B. Ammensprache) signalisiert dem Kind: «Das ist dein Gefühl, nicht meine eigene Panik.»',
      'ammensprache': 'Melodische, betonte Sprechweise gegenüber Säuglingen als typische Form markierter Affektspiegelung.',
      'metakognition': 'Fähigkeit zum «Denken über das eigene Denken» und zur Reflexion innerer Überzeugungen und Bewertungsprozesse.',

      // --- AMDPdle & ICDdle: Klinische Psychopathologie & Diagnostik ---
      'selbstbeurteilung': 'AMDP-Merkmal «S»: Erfassung ausschliesslich über die subjektive Schilderung der Patient:in.',
      'fremdbeurteilung': 'AMDP-Merkmal «F»: Erfassung ausschliesslich über die direkte Beobachtung durch die Untersuchende.',
      'zeitkriterium': 'Mindestdauer von Symptomen, die gemäss ICD-10/ICD-11 für eine sichere Diagnosestellung erfüllt sein muss.',
      'differentialdiagnose': 'Systematische Abgrenzung ähnlicher Störungsbilder anhand von Leitsymptomen, Verlauf und Ausschlusskriterien.',
      'vigilanz': 'Quantitative Wachheit bzw. Bewusstseinshelligkeit (AMDP: gestört bei Bewusstseinsverminderung von Benommenheit bis Koma).',
      'somnolenz': 'Ausgeprägte pathologische Schläfrigkeit; Patient:in ist aber durch laute Ansprache oder leichte Reize noch erweckbar.',
      'sopor': 'Tiefer Schlafzustand, aus dem die Patient:in nur noch durch starke Schmerzreize kurzfristig erweckbar ist.',
      'koma': 'Schwerste Bewusstseinsverminderung: Patient:in ist auch durch stärkste äussere Reize nicht mehr erweckbar.',
      'ideenflucht': 'Formale Denkstörung (typisch bei Manie): Beschleunigter, sprunghafter Gedankenfluss mit raschem Themenwechsel bei erhaltenem Zielverlust.',
      'logorrhö': 'Gesteigerter, kaum unterbrechbarer Rededrang mit hohem Sprechtempo (typisch bei manischen Episoden).',
      'stupor': 'Zustand weitgehender körperlicher Regungslosigkeit und fehlender Reaktion auf Reize bei erhaltenem Bewusstsein.',
      'wahn': 'Krankhaft falsche, unkorrigierbare Überzeugung mit subjektiver Gewissheit, die mit der Realität unvereinbar ist.',
      'halluzinationen': 'Sinnestäuschungen ohne entsprechenden äusseren Reiz, die mit voller Realitätsgewissheit erlebt werden.',
      'anhedonie': 'Verlust der Fähigkeit, Freude, Genuss oder Lust zu empfinden – zentrales Hauptsymptom der depressiven Episode.',
      'depersonalisation': 'Ich-Störung: Befremdliches Gefühl, sich selbst, dem eigenen Körper oder dem eigenen Erleben fremd oder unwirklich zu sein.',
      'derealisation': 'Ich-Störung: Gefühl, die vertraute Umgebung wirke unwirklich, künstlich, fremd oder wie hinter einer Glaswand.',
      'perseveration': 'Formale Denkstörung: Unwillkürliches Haftenbleiben an zuvor gebrauchten Wörtern, Sätzen oder Themen.',
      'neologismus': 'Wortneubildung mit eigenwilliger, für Aussenstehende nicht unmittelbar verständlicher Bedeutung.',
      'parathymie': 'Inadäquater Affekt: Gefühlsausdruck passt nicht zum berichteten Inhalt (z. B. Lachen beim Erzählen eines tragischen Verlusts).',
      'ambivalenz': 'Gleichzeitiges, quälendes Nebeneinander widersprüchlicher Gefühle, Wünsche oder Impulse gegenüber derselben Person oder Sache.',
      'mutismus': 'Verstummen bzw. Nichtsprechen trotz intakter Sprechorgane (z. B. bei Katatonie, schwerer Depression oder selektivem Mutismus).',
      'hypomanie': 'ICD-10 F30.0: Mindestens 4 Tage leicht gehobene/gereizte Stimmung und gesteigerte Energie ohne Psychose und ohne schweren Funktionseinbruch.',
      'manie': 'ICD-10 F30.1/F30.2: Mindestens 1 Woche stark gehobene oder gereizte Stimmung mit schwerer Funktionsstörung (Enthemmung, Schlaf↓, Ideenflucht).',
      'dysthymia': 'ICD-10 F34.1: Chronisch depressive Verstimmung über mindestens 2 Jahre, die nicht den Schweregrad einer mittelgradigen/schweren Episode erreicht.',
      'zyklothymia': 'ICD-10 F34.0: Über mindestens 2 Jahre anhaltende Stimmungsinstabilität mit zahlreichen leichten depressiven und hypomanen Phasen.',
      'flashbacks': 'Lebhaftes, unwillkürliches Wiedererleben traumatischer Szenen im Hier und Jetzt (Leitsymptom der PTBS, F43.1).',
      'intrusionen': 'Aufdrängende, unkontrollierbare Erinnerungen, Bilder oder Albträume an ein belastendes Ereignis.',
      'hyperarousal': 'Anhaltende vegetative Übererregung (Schreckhaftigkeit, Schlafstörung, Reizbarkeit, Hypervigilanz) nach Trauma.',
      'dissoziation': 'Teilweise oder vollständige Abspaltung von Integration zwischen Erinnerung, Identität, Wahrnehmung und Körperkontrolle.',
      'konfabulation': 'Unbewusstes Ausfüllen von Gedächtnislücken mit frei erfundenen, aber für real gehaltenen Inhalten (ohne Täuschungsabsicht).',
      'zwangsgedanken': 'Wiederkehrende, aufdrängende und als ich-dyston/belastend erlebte Gedanken oder Impulse, gegen die innerer Widerstand geleistet wird.',
      'zwangshandlungen': 'Stereotype, wiederholte Verhaltensweisen oder mentale Rituale zur kurzfristigen Neutralisierung von Angst oder Anspannung.'
    };

    // Generic search-index words & bare numbers that should NEVER appear as standalone Lernkärtchen
    var JUNK_KEYWORDS = {
      real: 1, alltag: 1, stress: 1, krise: 1, anfang: 1, mitte: 1, ende: 1, sechs: 1,
      leicht: 1, mittelgradig: 1, frühere: 1, verhalten: 1, theorie: 1, daten: 1, erwachsen: 1,
      umstände: 1, sprache: 1, kontakt: 1, erleben: 1, prozess: 1, entwicklung: 1, beziehung: 1,
      individuum: 1, elemente: 1, ordnung: 1, wirkung: 1, ursache: 1, kontext: 1, struktur: 1,
      dynamik: 1, konflikt: 1, kindheit: 1, symptom: 1, suboptimal: 1, bewusstwerden: 1, verstehen: 1,
      naturwissenschaft: 1, kausal: 1, dynamisch: 1, deutung: 1, psychisch: 1, trauma: 1,
      quantitativ: 1, qualitativ: 1, aufgegeben: 1, subjektiv: 1, phantasie: 1, wunsch: 1,
      assoziation: 1, metapher: 1, objekt: 1, begehren: 1, eifersucht: 1, rivale: 1,
      kontrolle: 1, verwöhnung: 1, reversibel: 1, bewusst: 1, deskriptiv: 1, wächter: 1,
      unlust: 1, erregung: 1, motivation: 1, affekt: 1, vermittler: 1, werte: 1, normen: 1,
      funktional: 1, setting: 1, couch: 1, sessel: 1, frequenz: 1, indikation: 1, bezahlung: 1,
      unlogisch: 1, unwillkürlich: 1, neutral: 1, rollen: 1, hypothese: 1, timing: 1, integration: 1,
      membran: 1, reiter: 1, anpassung: 1, früh: 1, reif: 1, angeboren: 1, neurose: 1, psychose: 1,
      sicherheit: 1, defizitär: 1, spiel: 1, zeichnen: 1, lücken: 1, defizit: 1, depression: 1,
      interaktiv: 1, intrapsychisch: 1, empirisch: 1, übertrieben: 1, repräsentanzen: 1,
      potenzial: 1, entfalten: 1, agens: 1, emotional: 1, mitteilen: 1, nonverbal: 1, vertrauen: 1,
      rückschau: 1, kreativ: 1, komplexität: 1, ressourcen: 1, erfahrung: 1, outcome: 1, remission: 1,
      verfahren: 1, prizes: 1, unspezifisch: 1, leidensdruck: 1, transkripte: 1, spezifität: 1,
      plausibilität: 1, techniken: 1, organismus: 1, entfaltung: 1, bedingungen: 1, urteile: 1,
      wechselspiel: 1, gefühle: 1, gedanken: 1, implizit: 1, explizit: 1, körperlich: 1,
      verschmelzen: 1, andersheit: 1, wahl: 1, entscheidung: 1, sinn: 1, aufstellungen: 1,
      körper: 1, emotionen: 1, vertrauenswürdig: 1, konstruktiv: 1, anerkennen: 1, begegnen: 1,
      wiederholen: 1, umkehrung: 1, handeln: 1, lösungsorientiert: 1, bühne: 1, blockaden: 1,
      atmung: 1, erschaffen: 1, einstellung: 1, schemata: 1, diagnosen: 1, kritik: 1,
      feindseligkeit: 1, rückfallrisiko: 1, transparenz: 1, augenhöhe: 1, fürsorge: 1,
      nichtschaden: 1, sitzordnung: 1, hypothesen: 1, historisch: 1, strukturell: 1,
      prozessbezogen: 1, symbole: 1, würdigung: 1, potenziale: 1, bildhauer: 1, abstand: 1,
      figuren: 1, blickrichtung: 1, einzeltherapie: 1, paartherapie: 1, umwelt: 1, abgegrenzt: 1,
      unterschiede: 1, unterschied: 1, objektivität: 1, operationen: 1, auswahl: 1, überzeugung: 1,
      feedback: 1, kommunikation: 1, energie: 1, manisch: 1, depressiv: 1, gemischt: 1, gleichzeitig: 1,
      sozial: 1, klarheit: 1, verwirrt: 1, unklar: 1, schläfrig: 1, benommen: 1, wachheit: 1
    };

    function isJunkKeyword(rawTerm) {
      var s = String(rawTerm || '').trim().toLowerCase();
      if (!s || s.length < 3) return true;
      // Reject bare years, decimals, ranges, or counts ("1963", "0.81", "3-4", "1,5", "4 tage", "2 wochen", "6-7 symptome")
      if (/^\d/.test(s)) return true;
      if (JUNK_KEYWORDS[s]) return true;
      return false;
    }

    // Token-overlap similarity between two German texts (used to prevent flashcards from repeating the Kerngedanke!)
    function textOverlapRatio(a, b) {
      var na = String(a || '').toLowerCase().replace(/[^a-zäöüß0-9\s]/g, ' ').trim();
      var nb = String(b || '').toLowerCase().replace(/[^a-zäöüß0-9\s]/g, ' ').trim();
      if (!na || !nb) return 0;
      if (na === nb) return 1;
      if (nb.length >= 24 && na.indexOf(nb) !== -1) return 1;
      if (na.length >= 24 && nb.indexOf(na) !== -1) return 1;
      var ta = na.split(/\s+/).filter(function (w) { return w.length >= 4; });
      var tb = nb.split(/\s+/).filter(function (w) { return w.length >= 4; });
      if (!ta.length || !tb.length) return 0;
      var setB = Object.create(null);
      for (var i = 0; i < tb.length; i++) setB[tb[i]] = true;
      var hit = 0;
      for (var j = 0; j < ta.length; j++) if (setB[ta[j]]) hit++;
      return hit / Math.min(ta.length, tb.length);
    }

    // Format German keyword nicely (avoid all-lowercase tags like "behandlung des systems" or "pap-s")
    function formatTermTitle(raw) {
      var s = String(raw || '').trim();
      if (!s) return '';
      var lowerWords = { des: 1, der: 1, die: 1, das: 1, im: 1, in: 1, am: 1, an: 1, auf: 1, für: 1, mit: 1, von: 1, vom: 1, zu: 1, zum: 1, zur: 1, und: 1, oder: 1, als: 1, bei: 1, nach: 1, über: 1, unter: 1, vs: 1 };
      var upperWords = { icd: 1, 'icd-10': 1, 'icd-11': 1, amdp: 1, kvt: 1, sorkc: 1, vee: 1, ptbs: 1, adhs: 1, i: 1, ii: 1, iii: 1, iv: 1, st: 1, sf: 1, eq: 1, iq: 1, 'pap-s': 1, ee: 1, mri: 1, smart: 1, nnt: 1, eft: 1, hpt: 1, apa: 1, gwg: 1, opd: 1, psa: 1, mft: 1, ahp: 1, fast: 1, fsplay: 1, sympa: 1 };
      return s.split(/\s+/).map(function (w, idx) {
        var lw = w.toLowerCase();
        if (upperWords[lw]) return lw.toUpperCase();
        if (idx > 0 && lowerWords[lw]) return lw;
        // Handle hyphenated words cleanly (e.g. "dodo-bird" -> "Dodo-Bird", "high-ee" -> "High-EE", "self-leadership" -> "Self-Leadership")
        if (w.indexOf('-') !== -1 && !/^\d/.test(w)) {
          return w.split('-').map(function (seg, si) {
            if (!seg) return '';
            var lseg = seg.toLowerCase();
            if (upperWords[lseg]) return lseg.toUpperCase();
            if (si > 0 && (lseg === 'und' || lseg === 'oder' || lseg === 'ob')) return lseg;
            if (/[A-ZÄÖÜ]/.test(seg)) return seg;
            return seg.charAt(0).toUpperCase() + seg.slice(1);
          }).join('-');
        }
        // Preserve already mixed-case tokens (e.g. "SORKC", "ICD-11", "Verstörungen")
        if (/[A-ZÄÖÜ]/.test(w)) return w;
        return w.charAt(0).toUpperCase() + w.slice(1);
      }).join(' ');
    }

    // Clean typography helper: replace ASCII -> with → and add wrap-friendly spaces around long slash-compounds
    function prettyTypography(raw) {
      return String(raw || '')
        .replace(/\s*->\s*/g, ' → ')
        .replace(/([A-Za-zÄÖÜäöüß]{5,})\/([A-Za-zÄÖÜäöüß]{5,})/g, '$1 / $2');
    }

    function protectAbbrevs(str) {
      return String(str || '')
        .replace(/\b(z\.\s*B|bzw|ca|Dr|Prof|etc|vgl|vs|v\.\s*a|u\.\s*a|d\.\s*h|sog|inkl|exkl|Nr|S|Jh|Mio|Mrd|Abb|Tab|griech|lat|dt|engl|franz|psych|syst|therap)\./gi, function (m) {
          return m.replace(/\./g, '\uE000');
        })
        .replace(/(\d+)\.(?=\s*(?:Jh|Ordnung|Kraft|Termin|Block|Semester|Welle|Phase|Stufe|Schritt|Ebene|Jahr|Monat|Woche|Tag|Aufl|Gen|Hälfte|Teil|und|bis|-))/gi, '$1\uE000');
    }

    function restoreAbbrevs(str) {
      return String(str || '').replace(/\uE000/g, '.');
    }

    // Parenthesis- & guillemet-aware sentence splitter (NEVER breaks open/close parentheses!)
    function splitSentencesSafe(rawText) {
      var safe = protectAbbrevs(String(rawText || '').replace(/\s+/g, ' ').trim());
      if (!safe) return [];
      var out = [];
      var cur = '';
      var parDepth = 0;
      var inGuillemet = false;
      for (var i = 0; i < safe.length; i++) {
        var ch = safe[i];
        if (ch === '(') parDepth++;
        else if (ch === ')' && parDepth > 0) parDepth--;
        else if (ch === '«') inGuillemet = true;
        else if (ch === '»') inGuillemet = false;
        cur += ch;
        if (parDepth === 0 && !inGuillemet && (ch === '.' || ch === '!' || ch === '?')) {
          var next1 = safe[i + 1];
          var next2 = safe[i + 2];
          var restAfter = safe.slice(i + 2);
          // Do NOT split right before a continuing numbered item like "(2) ..." or "(3) ..."
          var isNextEnum = /^\(\s*\d{1,2}\s*\)/.test(restAfter);
          if (next1 === ' ' && next2 && /[A-ZÄÖÜ«„(0-9]/.test(next2) && !isNextEnum) {
            if (cur.trim()) out.push(restoreAbbrevs(cur.trim()));
            cur = '';
            i++; // consume separating space
          }
        }
      }
      if (cur.trim()) out.push(restoreAbbrevs(cur.trim()));
      return out;
    }

    // Parenthesis- & guillemet-aware semicolon splitter (NEVER splits inside "(griech. ...; Haken)")
    function splitTopLevelSemicolons(str) {
      var s = String(str || '');
      var parts = [];
      var cur = '';
      var parDepth = 0;
      var inGuillemet = false;
      for (var i = 0; i < s.length; i++) {
        var ch = s[i];
        if (ch === '(') parDepth++;
        else if (ch === ')' && parDepth > 0) parDepth--;
        else if (ch === '«') inGuillemet = true;
        else if (ch === '»') inGuillemet = false;
        if (parDepth === 0 && !inGuillemet && ch === ';') {
          if (cur.trim()) parts.push(cur.trim());
          cur = '';
          continue;
        }
        cur += ch;
      }
      if (cur.trim()) parts.push(cur.trim());
      return parts;
    }

    // Extract a genuine, term-specific explanation for a Schlüsselbegriff.
    // NEVER repeats the Kerngedanke (conceptLead) or a numbered-list intro sentence!
    // Returns '' when no genuine term-specific explanation exists (so junk tokens are cleanly hidden).
    function explainKeyword(rawTerm, ctxText, conceptTitle, conceptLead) {
      var term = String(rawTerm || '').trim();
      var key = term.toLowerCase();
      if (!key) return '';

      // Priority 1: Exact match in curated ZHAW Glossary (always runs before junk filter so e.g. "3-4 generationen" works)
      if (TERM_GLOSSARY[key]) return prettyTypography(TERM_GLOSSARY[key]);

      // Reject bare numbers, years & generic search-index noise
      if (isJunkKeyword(term)) return '';

      // Priority 1b: Safe singular/plural match in curated Glossary (strict >= 78% length similarity)
      var gKeys = Object.keys(TERM_GLOSSARY);
      for (var g = 0; g < gKeys.length; g++) {
        var gk = gKeys[g];
        if (key.length >= 7 && gk.length >= 7) {
          var minL = Math.min(key.length, gk.length);
          var maxL = Math.max(key.length, gk.length);
          if (minL / maxL >= 0.78 && (key.indexOf(gk) === 0 || gk.indexOf(key) === 0)) {
            return prettyTypography(TERM_GLOSSARY[gk]);
          }
        }
      }

      // Priority 2: Term-specific definition explicitly present inside this tab's own detailsText
      // (STRICTLY excluding conceptLead repetition and numbered-list intro sentences!)
      var full = String(ctxText || '').replace(/\s+/g, ' ').trim();
      if (full) {
        var rawSents = splitSentencesSafe(full);
        var sents = [];
        for (var rs = 0; rs < rawSents.length; rs++) {
          var subS = splitTopLevelSemicolons(rawSents[rs]);
          for (var ss = 0; ss < subS.length; ss++) {
            if (subS[ss].trim()) sents.push(subS[ss].trim());
          }
        }

        var needles = [key];
        if (key.length > 7) needles.push(key.slice(0, key.length - 2));
        for (var n = 0; n < needles.length; n++) {
          var nd = needles[n];
          for (var si = 0; si < sents.length; si++) {
            var candSent = sents[si];
            if (candSent.toLowerCase().indexOf(nd) === -1 || candSent.length < 24) continue;

            // Case A: Inline numbered list -> pull ONLY the specific matching item WITHOUT prepending numList.intro!
            var numList = extractInlineNumberedList(candSent);
            if (numList && numList.items.length >= 2) {
              for (var ni = 0; ni < numList.items.length; ni++) {
                var nIt = numList.items[ni];
                var nTitle = String(nIt.title || '').trim();
                var nSub = String(nIt.sub || '').trim();
                if ((nTitle.toLowerCase().indexOf(nd) !== -1 || nSub.toLowerCase().indexOf(nd) !== -1) && nSub.length >= 18) {
                  var itemText = nTitle ? (nTitle + ': ' + nSub) : nSub;
                  itemText = prettyTypography(itemText);
                  if (textOverlapRatio(itemText, conceptLead) < 0.62) {
                    itemText = itemText.charAt(0).toUpperCase() + itemText.slice(1);
                    return /[.!?»"]$/.test(itemText) ? itemText : (itemText + '.');
                  }
                }
              }
              // Never dump the entire numbered list intro or full list as a single term's definition!
              continue;
            }

            // Case B: Immediate parenthetical gloss right after the term: "Term (Erklärung...)"
            var hit = prettyTypography(candSent);
            var idx = hit.toLowerCase().indexOf(nd);
            var after = hit.slice(idx);
            var parM = after.match(/^[^.!?()]{0,42}\(([^)]{14,190})\)/);
            if (parM && parM[1]) {
              var pDef = parM[1].trim().replace(/\.$/, '');
              var pFull = formatTermTitle(term) + ': ' + pDef.charAt(0).toUpperCase() + pDef.slice(1) + '.';
              if (textOverlapRatio(pFull, conceptLead) < 0.62) return pFull;
            }

            // Case C: Explicit "Term: Erklärung" or "Term = Erklärung" clause (never a 4+ comma enumeration!)
            var commaCount = (hit.match(/,/g) || []).length;
            if (commaCount < 4 && textOverlapRatio(hit, conceptLead) < 0.58) {
              var sp = splitTitleAndDetail(hit);
              if (sp.title && sp.title.toLowerCase().indexOf(nd) !== -1 && sp.sub && sp.sub.length >= 18) {
                var spTxt = sp.title + ': ' + sp.sub;
                spTxt = spTxt.charAt(0).toUpperCase() + spTxt.slice(1);
                return /[.!?»"]$/.test(spTxt) ? spTxt : (spTxt + '.');
              }
            }
          }
        }
      }

      // NEVER repeat conceptLead or generic "Prüfungsbegriff zu..." filler!
      return '';
    }

    // -----------------------------------------------------------------
    // SMART STRUCTURED SPICKZETTEL PARSER
    // Eliminates ugly inline (1)...(2)... prose, open parentheses & dense walls!
    // -----------------------------------------------------------------
    // Split text on top-level commas (outside parentheses & guillemets) + final " und " / " sowie "
    function splitTopLevelCommas(str) {
      var parts = [];
      var cur = '';
      var parDepth = 0;
      var inGuillemet = false;
      for (var i = 0; i < str.length; i++) {
        var ch = str[i];
        if (ch === '(') parDepth++;
        else if (ch === ')' && parDepth > 0) parDepth--;
        else if (ch === '«') inGuillemet = true;
        else if (ch === '»') inGuillemet = false;

        if (parDepth === 0 && !inGuillemet && ch === ',') {
          if (cur.trim()) parts.push(cur.trim());
          cur = '';
          continue;
        }
        cur += ch;
      }
      if (cur.trim()) parts.push(cur.trim());

      // Also split final " X sowie Y" or " X und Y" outside parentheses & guillemets
      if (parts.length >= 2) {
        var last = parts[parts.length - 1];
        var conjs = [' sowie ', ' und '];
        for (var ci = 0; ci < conjs.length; ci++) {
          var conj = conjs[ci];
          var cLen = conj.length;
          var splitIdx = -1;
          parDepth = 0;
          inGuillemet = false;
          for (var j = 0; j <= last.length - cLen; j++) {
            var c2 = last[j];
            if (c2 === '(') parDepth++;
            else if (c2 === ')' && parDepth > 0) parDepth--;
            else if (c2 === '«') inGuillemet = true;
            else if (c2 === '»') inGuillemet = false;
            if (parDepth === 0 && !inGuillemet && last.slice(j, j + cLen).toLowerCase() === conj) {
              var leftPart = last.slice(0, j).trim();
              var rightPart = last.slice(j + cLen).trim();
              var minSide = conj === ' sowie ' ? 10 : 16;
              if (leftPart.length >= minSide && rightPart.length >= minSide) {
                splitIdx = j;
                break;
              }
            }
          }
          if (splitIdx !== -1) {
            parts[parts.length - 1] = last.slice(0, splitIdx).trim();
            parts.push(last.slice(splitIdx + cLen).trim());
            break;
          }
        }
      }
      return parts;
    }

    // Parse a numbered item string into { title, sub } cleanly (no messy trailing parentheses)
    function splitTitleAndDetail(raw) {
      var s = String(raw || '').replace(/^[\s,;:–—-]+/, '').replace(/[\s,;]+$/, '').replace(/\s+(?:und|sowie)\s*$/i, '').replace(/\.$/, '').trim();
      // Case 1: "Stabilität (Sicherheit, Ressourcen, Rahmen vor Veränderung)"
      var parenEnd = s.match(/^([^()]{2,64}?)\s*\(([^()]{6,})\)\s*$/);
      if (parenEnd) {
        return { title: parenEnd[1].trim(), sub: parenEnd[2].trim() };
      }
      // Case 2: "Holistisch: Der Mensch ist mehr als..." (never split gender colons like Patient:innen)
      var colonM = s.match(/:\s+/);
      var colonIdx = colonM ? colonM.index : -1;
      if (colonIdx > 1 && colonIdx <= 48 && s.indexOf('http') !== 0) {
        var head = s.slice(0, colonIdx).trim();
        var rest = s.slice(colonIdx + colonM[0].length).trim();
        if (rest.length >= 8 && head.split(/\s+/).length <= 6) {
          return { title: head, sub: rest };
        }
      }
      // Case 3: "Title – Detail" or "Title — Detail"
      var dashM = s.match(/^([^–—]{3,48}?)\s+[–—]\s+(.{8,})$/);
      if (dashM) {
        return { title: dashM[1].trim(), sub: dashM[2].trim() };
      }
      return { title: '', sub: s };
    }

    // Try extracting inline numbered list: "(1) ... (2) ..." OR "1) ... 2) ..." OR "1. ... 2. ..."
    function extractInlineNumberedList(text) {
      var s = String(text || '').trim();
      var patterns = [
        { re: /\(\s*(\d{1,2})\s*\)\s*/g, kind: 'paren' },
        { re: /(?:^|[\s:;])(\d{1,2})\)\s+/g, kind: 'rparen' },
        { re: /(?:^|(?<=[.!?:\s]))(\d{1,2})\.\s+(?=[A-ZÄÖÜ«„])/g, kind: 'dot' }
      ];

      function parenDepthAt(str, pos) {
        var d = 0;
        for (var k = 0; k < pos; k++) {
          if (str[k] === '(') d++;
          else if (str[k] === ')' && d > 0) d--;
        }
        return d;
      }

      for (var p = 0; p < patterns.length; p++) {
        var re = patterns[p].re;
        var kind = patterns[p].kind;
        re.lastIndex = 0;
        var matches = [];
        var m;
        while ((m = re.exec(s)) !== null) {
          // Never treat closing parenthesis like "(Kybernetik 1)" or "(2. Ordnung)" as a numbered list marker!
          if (kind !== 'paren' && parenDepthAt(s, m.index + 1) > 0) continue;
          var num = parseInt(m[1], 10);
          if (matches.length === 0 && num !== 1) continue;
          if (matches.length > 0 && num !== matches[matches.length - 1].num + 1) continue;
          matches.push({
            num: num,
            start: m.index,
            bodyStart: m.index + m[0].length
          });
        }
        if (matches.length >= 2) {
          var intro = s.slice(0, matches[0].start).replace(/[:–—\s]+$/, '').trim();
          var items = [];
          for (var i = 0; i < matches.length; i++) {
            var endIdx = i + 1 < matches.length ? matches[i + 1].start : s.length;
            var chunk = s.slice(matches[i].bodyStart, endIdx);
            var parsed = splitTitleAndDetail(chunk);
            items.push({ num: matches[i].num, title: parsed.title, sub: parsed.sub });
          }
          return { intro: intro, items: items };
        }
      }

      // Pattern 4: Roman-numeral labeled enumerations ("Ebene I ..., Ebene II ..., Ebene III ..., Ebene IV ...")
      var romanMap = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 };
      var romRe = /\b(Ebene|Stufe|Phase|Typ)\s+(I|II|III|IV|V|VI)\b/g;
      var romMatches = [];
      var rm;
      while ((rm = romRe.exec(s)) !== null) {
        var rNum = romanMap[rm[2]];
        if (!rNum) continue;
        if (romMatches.length === 0 && rNum !== 1) continue;
        if (romMatches.length > 0 && rNum !== romMatches[romMatches.length - 1].num + 1) continue;
        romMatches.push({ num: rNum, label: rm[1] + ' ' + rm[2], start: rm.index, bodyStart: rm.index + rm[0].length });
      }
      if (romMatches.length >= 3) {
        var rIntro = s.slice(0, romMatches[0].start).replace(/[:–—,\s]+$/, '').trim();
        var rItems = [];
        for (var ri = 0; ri < romMatches.length; ri++) {
          var rEnd = ri + 1 < romMatches.length ? romMatches[ri + 1].start : s.length;
          var rBody = s.slice(romMatches[ri].bodyStart, rEnd)
            .replace(/^[\s,:–—-]+/, '')
            .replace(/[\s,;]+$/, '')
            .replace(/\s+(?:und|sowie)\s*$/i, '')
            .replace(/\.$/, '')
            .trim();
          rItems.push({ num: romMatches[ri].num, title: romMatches[ri].label, sub: rBody });
        }
        return { intro: rIntro, items: rItems };
      }

      return null;
    }

    // Try breaking a dense single paragraph (>145 chars) into a crisp heading + short bullet list
    function parseDenseSentenceToGroup(sent) {
      var s = String(sent || '').trim();
      if (s.length < 140) return null;

      // Pattern A: "In der Ersten Kybernetik («Behandlung des Systems»: ...) gelten A, B, C und D."
      // or "Topic (gloss): A, B, C und D."
      var colonIdx = -1;
      var parD = 0;
      for (var i = 0; i < s.length; i++) {
        if (s[i] === '(') parD++;
        else if (s[i] === ')' && parD > 0) parD--;
        else if (parD === 0 && s[i] === ':' && s[i + 1] === ' ') {
          colonIdx = i;
          break;
        }
      }

      if (colonIdx > 8 && colonIdx < 130) {
        var headRaw = s.slice(0, colonIdx).trim();
        var bodyRaw = s.slice(colonIdx + 1).trim().replace(/\.$/, '');
        var clauses = splitTopLevelCommas(bodyRaw);
        if (clauses.length >= 3) {
          var gMatch = headRaw.match(/^([^(]+?)\s*\(([^)]+)\)(.*)$/);
          var title = headRaw;
          var gloss = '';
          if (gMatch) {
            title = (gMatch[1].trim() + (gMatch[3] ? ' ' + gMatch[3].trim() : '')).trim();
            gloss = gMatch[2].trim();
          }
          return { title: title, gloss: gloss, bullets: clauses };
        }
      }

      // Pattern B: "In der X (gloss) gelten/sind/umfasst/unterscheidet man A, B, C und D."
      var verbSplit = s.match(/^(.{12,115}?)\s+(gelten|sind|umfasst|umfassen|gehören|kennzeichnen|unterscheidet man|zeigt sich|zeigen sich|prägt|prägen|bestehen aus)\s+(.{60,})$/i);
      if (verbSplit) {
        var vClauses = splitTopLevelCommas(verbSplit[3].replace(/\.$/, ''));
        if (vClauses.length >= 3) {
          var vh = verbSplit[1].trim();
          var vg = '';
          var gm2 = vh.match(/^([^(]+?)\s*\(([^)]+)\)\s*$/);
          if (gm2) {
            vh = gm2[1].trim();
            vg = gm2[2].trim();
          }
          return { title: vh, gloss: vg, bullets: vClauses };
        }
      }

      return null;
    }

    // Parenthesis-safe array splitter kept exported for compatibility
    function splitToPoints(rawText, maxPoints) {
      var txt = String(rawText || '').replace(/\s+/g, ' ').trim();
      if (!txt) return [];
      var sents = splitSentencesSafe(txt);
      // Only collapse whole-text numbered list when the text is one single numbered block (not multi-sentence mix)
      if (sents.length === 1) {
        var numList = extractInlineNumberedList(txt);
        if (numList && numList.items.length >= 2) {
          return numList.items.map(function (it) {
            return it.title ? (it.title + ': ' + it.sub) : it.sub;
          });
        }
      }
      var rawParts = [];
      for (var si = 0; si < sents.length; si++) {
        var sentItem = sents[si];
        // Never break a sentence containing an inline numbered list "(1) ...; (2) ..." across separate units
        if (extractInlineNumberedList(sentItem)) {
          rawParts.push(sentItem);
          continue;
        }
        var sc = splitTopLevelSemicolons(sentItem);
        for (var j = 0; j < sc.length; j++) {
          if (sc[j].trim()) rawParts.push(sc[j].trim());
        }
      }
      var limit = maxPoints || 6;
      var merged = [];
      for (var i = 0; i < rawParts.length; i++) {
        if (merged.length > 0 && rawParts[i].length < 28) {
          merged[merged.length - 1] += ' ' + rawParts[i];
        } else {
          merged.push(rawParts[i]);
        }
      }
      return merged.slice(0, limit);
    }

    // Format Kerngedanke box cleanly (ZERO raw "(1) ... (2) ..." inline prose!)
    function renderLeadHtml(leadText) {
      var clean = prettyTypography(String(leadText || '').replace(/\s+/g, ' ').trim());
      if (!clean) return '';
      var numList = extractInlineNumberedList(clean);
      if (numList && numList.items.length >= 2) {
        return (
          (numList.intro ? '<p class="zhaw-studio-lead-text">' + esc(numList.intro) + '</p>' : '') +
          '<ol class="zhaw-lead-list">' +
            numList.items.map(function (it) {
              var body = it.title
                ? '<strong>' + esc(prettyTypography(it.title)) + ':</strong> ' + esc(prettyTypography(it.sub))
                : esc(prettyTypography(it.sub));
              return '<li><span class="zhaw-lead-num">' + it.num + '</span><span>' + body + '</span></li>';
            }).join('') +
          '</ol>'
        );
      }
      return '<p class="zhaw-studio-lead-text">' + esc(clean) + '</p>';
    }

    // Format a single short bullet point nicely (bold lead-in, consistent explanations in bullet lists)
    function formatPointHtml(point, enrichBareTerm) {
      var s = prettyTypography(String(point || '').trim());
      var parsed = splitTitleAndDetail(s);
      if (parsed.title && parsed.sub) {
        return '<strong>' + esc(parsed.title) + ':</strong> ' + esc(parsed.sub);
      }
      // If inside a concept bullet list and this bullet is a bare single term (e.g. "Selbstorganisation"), enrich from glossary or bold consistently
      if (enrichBareTerm && s.length <= 42 && s.indexOf('(') === -1 && s.indexOf(':') === -1) {
        var gk = s.toLowerCase().replace(/\.$/, '');
        if (TERM_GLOSSARY[gk]) {
          return '<strong>' + esc(s.replace(/\.$/, '')) + ':</strong> ' + esc(prettyTypography(TERM_GLOSSARY[gk]));
        }
        return '<strong>' + esc(s) + '</strong>';
      }
      // Move a long trailing parenthetical (>24 chars) onto a clean subtle second line
      var trailPar = s.match(/^(.{25,}?)\s*\(([^()]{24,})\)\.?\s*$/);
      if (trailPar) {
        return esc(trailPar[1].trim()) + '<span class="zhaw-studio-point-gloss">' + esc(trailPar[2].trim()) + '</span>';
      }
      return esc(s);
    }

    // Render a numbered item list as either a crisp 2-column grid or uniform vertical rows
    function renderNumItemsBlock(intro, items) {
      var parts = [];
      if (intro) {
        parts.push('<p class="zhaw-sp-intro">' + esc(prettyTypography(intro)) + '</p>');
      }
      var useGrid = items.length >= 3 && items.every(function (it) { return (it.title.length + it.sub.length) <= 148; });
      if (useGrid) {
        parts.push('<div class="zhaw-sp-numgrid">');
        items.forEach(function (it) {
          parts.push(
            '<div class="zhaw-sp-numcard">' +
              '<span class="zhaw-sp-num">' + it.num + '</span>' +
              '<div class="zhaw-sp-numbody">' +
                (it.title ? '<div class="zhaw-sp-numtitle">' + esc(prettyTypography(it.title)) + '</div>' : '') +
                (it.sub ? '<div class="zhaw-sp-numsub">' + esc(prettyTypography(it.sub)) + '</div>' : '') +
              '</div>' +
            '</div>'
          );
        });
        parts.push('</div>');
      } else {
        parts.push('<ul class="zhaw-studio-points">');
        items.forEach(function (it) {
          var rowText = it.title
            ? '<strong>' + esc(prettyTypography(it.title)) + ':</strong> ' + esc(prettyTypography(it.sub))
            : esc(prettyTypography(it.sub));
          parts.push(
            '<li class="zhaw-studio-point">' +
              '<span class="zhaw-sp-num">' + it.num + '</span>' +
              '<span class="zhaw-studio-point-text">' + rowText + '</span>' +
            '</li>'
          );
        });
        parts.push('</ul>');
      }
      return parts.join('');
    }

    // Render Structured Spickzettel HTML (Numbered Grids + Clause Groups + Clean Short Points, ZERO 1-2-1 resets!)
    function renderStructuredSpickzettel(detailsText, explicitPoints) {
      var units = [];
      if (Array.isArray(explicitPoints) && explicitPoints.length) {
        for (var ep = 0; ep < explicitPoints.length; ep++) {
          var epStr = String(explicitPoints[ep] || '').replace(/\s+/g, ' ').trim();
          if (epStr) units.push(epStr);
        }
      } else {
        var raw = String(detailsText || '').replace(/\s+/g, ' ').trim();
        if (!raw) return '';
        units = splitSentencesSafe(raw);
      }

      if (!units.length) return '';

      // Fast-path: if we already have >= 4 compact "Title: Sub" items (e.g., Haken & Schiepek 8 Prinzipien), show crisp 2-col grid
      if (units.length >= 4 && units.every(function (u) { return u.length <= 152 && !extractInlineNumberedList(u) && !parseDenseSentenceToGroup(u); })) {
        var parsedAll = units.map(function (u, i) {
          var sp = splitTitleAndDetail(u);
          return { num: i + 1, title: sp.title, sub: sp.sub };
        });
        var titledCount = parsedAll.filter(function (x) { return Boolean(x.title); }).length;
        if (titledCount >= Math.ceil(units.length * 0.6)) {
          return '<div class="zhaw-sp-wrap">' + renderNumItemsBlock('', parsedAll) + '</div>';
        }
      }

      // Pre-scan: does this Spickzettel contain an explicit extracted numbered list?
      // If yes, standalone extra points use subtle accent dots (•) so numbering NEVER resets 1, 2, 1!
      var hasExtractedNumBlock = units.some(function (u) {
        var n = extractInlineNumberedList(u);
        return Boolean(n && n.items.length >= 2);
      });

      var blocks = [];
      var plainQueue = [];
      var plainCounter = 0;

      function flushPlain() {
        if (!plainQueue.length) return;
        blocks.push(
          '<ul class="zhaw-studio-points">' +
          plainQueue.map(function (pt) {
            plainCounter++;
            var marker = hasExtractedNumBlock
              ? '<span class="zhaw-sp-dot" aria-hidden="true"></span>'
              : '<span class="zhaw-sp-num">' + plainCounter + '</span>';
            return (
              '<li class="zhaw-studio-point">' +
                marker +
                '<span class="zhaw-studio-point-text">' + formatPointHtml(pt, false) + '</span>' +
              '</li>'
            );
          }).join('') +
          '</ul>'
        );
        plainQueue = [];
      }

      function processUnit(unitStr) {
        var st = String(unitStr || '').trim();
        if (!st) return;

        // 1. Inline numbered list inside this unit? (e.g. "(1) ... (2) ... (3) ...")
        var subNum = extractInlineNumberedList(st);
        if (subNum && subNum.items.length >= 2) {
          var intro = subNum.intro || '';
          // If the intro before (1) itself contains earlier sentences, process those earlier sentences first
          if (intro.length > 145) {
            var introSents = splitSentencesSafe(intro);
            if (introSents.length > 1) {
              for (var is = 0; is < introSents.length - 1; is++) {
                processUnit(introSents[is]);
              }
              intro = introSents[introSents.length - 1];
            }
          }
          flushPlain();
          blocks.push(renderNumItemsBlock(intro, subNum.items));
          return;
        }

        // 2. Dense multi-clause group (e.g., Kybernetik 1 vs. Kybernetik 2, Synergetik Zentrale Konzepte)
        var grp = parseDenseSentenceToGroup(st);
        if (grp) {
          flushPlain();
          blocks.push(
            '<div class="zhaw-sp-group">' +
              '<div class="zhaw-sp-group-head">' +
                '<span class="zhaw-sp-group-title">' + esc(prettyTypography(grp.title)) + '</span>' +
                (grp.gloss ? '<span class="zhaw-sp-group-gloss">· ' + esc(prettyTypography(grp.gloss)) + '</span>' : '') +
              '</div>' +
              '<ul class="zhaw-sp-sublist">' +
                grp.bullets.map(function (b) {
                  var cap = b.charAt(0).toUpperCase() + b.slice(1);
                  return '<li>' + formatPointHtml(cap, true) + '</li>';
                }).join('') +
              '</ul>' +
            '</div>'
          );
          return;
        }

        // 3. Top-level semicolon-separated clauses (>100 chars, NEVER splitting inside parentheses!)
        if (st.indexOf(';') !== -1 && st.length > 100) {
          var scParts = splitTopLevelSemicolons(st);
          if (scParts.length >= 2) {
            for (var sc = 0; sc < scParts.length; sc++) {
              var piece = scParts[sc];
              var capPiece = piece.charAt(0).toUpperCase() + piece.slice(1);
              var pieceGrp = parseDenseSentenceToGroup(capPiece);
              if (pieceGrp) {
                processUnit(capPiece);
              } else {
                plainQueue.push(capPiece);
              }
            }
            return;
          }
        }

        plainQueue.push(st);
      }

      for (var ui = 0; ui < units.length; ui++) {
        processUnit(units[ui]);
      }
      flushPlain();

      return '<div class="zhaw-sp-wrap">' + blocks.join('') + '</div>';
    }

    // Strict Anti-Smoking-Gun Length Balance Check
    function isLengthBalanced(options, correctIndex) {
      if (!Array.isArray(options) || options.length < 2) return false;
      if (correctIndex < 0 || correctIndex >= options.length) return false;
      var lens = options.map(function (o) { return String(o || '').trim().length; });
      var ansLen = lens[correctIndex];
      if (!ansLen) return false;
      var others = lens.filter(function (_, i) { return i !== correctIndex; });
      var avgOther = others.reduce(function (a, b) { return a + b; }, 0) / others.length;
      var maxOther = Math.max.apply(null, others);
      var minOther = Math.min.apply(null, others);
      var avgAll = lens.reduce(function (a, b) { return a + b; }, 0) / lens.length;
      var ratio = ansLen / Math.max(1, avgOther);

      if (avgAll >= 34) {
        if (ratio > 1.32 || ratio < 0.72) return false;
        if (ansLen > maxOther * 1.24) return false;
        if (ansLen < minOther * 0.72) return false;
        return true;
      }
      if (ratio > 1.62 || ratio < 0.56) return false;
      if (ansLen > maxOther * 1.48 && ansLen - maxOther > 14) return false;
      return true;
    }

    // Pick N distractors whose character lengths closely match correctText (anti-smoking-gun)
    function pickBalancedDistractors(correctText, poolTexts, count) {
      var want = count || 2;
      var target = String(correctText || '').trim();
      var targetNorm = target.toLowerCase();
      var targetLen = target.length;
      var seen = Object.create(null);
      seen[targetNorm] = true;

      var cands = [];
      for (var i = 0; i < (poolTexts || []).length; i++) {
        var t = String(poolTexts[i] || '').trim();
        if (!t) continue;
        var k = t.toLowerCase();
        if (seen[k]) continue;
        seen[k] = true;
        cands.push({ text: t, diff: Math.abs(t.length - targetLen) });
      }
      cands.sort(function (a, b) { return a.diff - b.diff; });
      var topSlice = cands.slice(0, Math.min(cands.length, Math.max(want * 3, 6)));
      if (typeof window.zhawShuffleInPlace === 'function' && topSlice.length > 1) {
        window.zhawShuffleInPlace(topSlice);
      }
      topSlice.sort(function (a, b) { return (a.diff - b.diff) * 0.65 + (Math.random() - 0.5) * 14; });
      return topSlice.slice(0, want).map(function (x) { return x.text; });
    }

    function redactAnswer(text, answerName) {
      var out = String(text || '');
      var ans = String(answerName || '').trim();
      if (!ans || ans.length < 4) return out;
      var parts = ans.split(/[:–—(]/).map(function (p) { return p.trim(); }).filter(function (p) { return p.length >= 5; });
      if (parts.indexOf(ans) === -1) parts.unshift(ans);
      for (var i = 0; i < parts.length; i++) {
        try {
          var re = new RegExp(parts[i].replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
          out = out.replace(re, '«…»');
        } catch (e) {}
      }
      return out;
    }

    function clipSentence(text, maxLen) {
      var s = String(text || '').replace(/\s+/g, ' ').trim();
      if (!s) return '';
      // Never truncate short or medium options mid-sentence with "…" — allow complete readable sentences
      var softCap = Math.max(Number(maxLen) || 0, 280);
      if (s.length <= softCap) return s;

      // For very long multi-sentence texts (> 280 chars), keep complete sentence(s) ending cleanly at . ! ?
      var abbr = /(?:z\.?\s*B|bzw|ca|d\.?\s*h|u\.?\s*a|usw|vgl|ggw|ggf|evtl|inkl|exkl|mind|max|min|dr|prof|nr|abs|art|s|f|ff)$/i;
      var bestEnd = -1;
      var depthParen = 0;
      var inGuillemet = false;
      for (var i = 0; i < s.length; i++) {
        var ch = s[i];
        if (ch === '(') depthParen++;
        else if (ch === ')' && depthParen > 0) depthParen--;
        else if (ch === '«') inGuillemet = true;
        else if (ch === '»') inGuillemet = false;
        if (depthParen === 0 && !inGuillemet && (ch === '.' || ch === '!' || ch === '?')) {
          var nextCh = s[i + 1];
          if (!nextCh || /\s/.test(nextCh)) {
            var beforeDot = s.slice(Math.max(0, i - 10), i);
            if (!abbr.test(beforeDot)) {
              if (i + 1 <= softCap) {
                bestEnd = i + 1;
              } else if (bestEnd === -1) {
                bestEnd = i + 1;
                break;
              } else {
                break;
              }
            }
          }
        }
      }
      if (bestEnd > 0) return s.slice(0, bestEnd).trim();
      return s;
    }

    // Collect genuinely explained, non-repetitive flashcards strictly for THIS tab
    function collectExplainedFlashcards(keywords, ctxText, conceptTitle, conceptLead) {
      var rawList = (keywords || []).filter(Boolean);
      var out = [];
      var seenTerms = Object.create(null);
      var seenDefs = [];

      for (var i = 0; i < rawList.length; i++) {
        var rawKw = rawList[i];
        var termTitle = typeof rawKw === 'object' && rawKw !== null
          ? formatTermTitle(rawKw.term || rawKw.label || '')
          : formatTermTitle(rawKw);
        if (!termTitle) continue;
        var termKey = termTitle.toLowerCase();
        if (seenTerms[termKey]) continue;

        var defText = typeof rawKw === 'object' && rawKw !== null && rawKw.def
          ? prettyTypography(rawKw.def)
          : explainKeyword(rawKw, ctxText, conceptTitle, conceptLead);
        if (!defText || defText.length < 18) continue;

        // Avoid duplicate cards with near-identical explanations
        var isDupDef = false;
        for (var d = 0; d < seenDefs.length; d++) {
          if (textOverlapRatio(defText, seenDefs[d]) >= 0.85) {
            isDupDef = true;
            break;
          }
        }
        if (isDupDef) continue;

        seenTerms[termKey] = true;
        seenDefs.push(defText);
        out.push({ term: termTitle, def: defText });
        if (out.length >= 8) break;
      }
      return out;
    }

    // Normalize title/option string for giveaway comparison
    function normMatchStr(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/^\s*(?:f\d{2}(?:\.\d+)?|amdp\s*#?\d+|\d+\.)\s*[·–—:-]?\s*/i, '')
        .replace(/[^a-zäöüß0-9\s]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
    }

    // Detect if an option trivially gives away the current tab's title/code
    function isTitleGiveaway(optText, conceptTitle) {
      var oRaw = String(optText || '').trim();
      var cRaw = String(conceptTitle || '').trim();
      if (!oRaw || !cRaw) return false;
      // Direct ICD code match (e.g. F30.0 in option when tab is F30.0)
      var codeM = cRaw.match(/\b(F\d{2}(?:\.\d+)?)\b/i);
      if (codeM && oRaw.toUpperCase().indexOf(codeM[1].toUpperCase()) !== -1) return true;

      var o = normMatchStr(oRaw);
      var c = normMatchStr(cRaw);
      if (!o || !c) return false;
      if (o === c) return true;
      if (o.length >= 7 && c.indexOf(o) !== -1 && o.length / c.length >= 0.6) return true;
      if (c.length >= 7 && o.indexOf(c) !== -1 && c.length / o.length >= 0.6) return true;
      if (textOverlapRatio(o, c) >= 0.78) return true;
      return false;
    }

    // Detect if a question's options simply list other tabs' titles (cross-tab discrimination!)
    function optionsAreTabTitles(options, allTabNames) {
      if (!Array.isArray(options) || !Array.isArray(allTabNames) || !allTabNames.length) return false;
      var hits = 0;
      for (var i = 0; i < options.length; i++) {
        var optN = normMatchStr(options[i]);
        if (!optN || optN.length < 5) continue;
        for (var j = 0; j < allTabNames.length; j++) {
          var tN = allTabNames[j];
          if (!tN || tN.length < 5) continue;
          if (optN === tN || (optN.length >= 8 && tN.length >= 8 && (optN.indexOf(tN) !== -1 || tN.indexOf(optN) !== -1))) {
            hits++;
            break;
          }
        }
      }
      return hits >= 2;
    }

    // Extract structured { title, sub } pairs EXCLUSIVELY from THIS tab's own detailsText / points / tiles
    function extractWithinTabPairs(detailsText, points, tiles, conceptTitle) {
      var pairs = [];
      var tilePairs = [];
      var seen = Object.create(null);

      function addPair(title, sub, isTile) {
        var t = String(title || '').replace(/^[\uD800-\uDBFF][\uDC00-\uDFFF]\s*|^[^\wÄÖÜäöüß]+/, '').trim();
        var s = prettyTypography(String(sub || '').replace(/\s+/g, ' ').replace(/\.$/, '').trim());
        if (!t || t.length < 2 || t.length > 72) return;
        if (!s || s.length < 8 || /^—/.test(s) || /^siehe\s+vorlesungsfolien/i.test(s)) return;
        if (normMatchStr(t) === normMatchStr(conceptTitle)) return;
        var k = t.toLowerCase();
        if (seen[k]) return;
        seen[k] = true;
        var obj = { title: t, sub: s };
        pairs.push(obj);
        if (isTile) tilePairs.push(obj);
      }

      // 1. Explicit tiles inside THIS tab (e.g., FREUDdle's 3-pillar triad)
      if (Array.isArray(tiles)) {
        for (var ti = 0; ti < tiles.length; ti++) {
          if (tiles[ti] && tiles[ti].label && tiles[ti].text) {
            addPair(tiles[ti].label, tiles[ti].text, true);
          }
        }
      }

      // 2. Numbered lists & structured groups inside THIS tab's detailsText / points
      var units = [];
      if (Array.isArray(points) && points.length) {
        for (var pi = 0; pi < points.length; pi++) {
          var ps = String(points[pi] || '').trim();
          if (ps) units.push(ps);
        }
      }
      if (detailsText) {
        var sents = splitSentencesSafe(String(detailsText));
        for (var si = 0; si < sents.length; si++) units.push(sents[si]);
      }

      for (var u = 0; u < units.length; u++) {
        var st = units[u];
        var numList = extractInlineNumberedList(st);
        if (numList && numList.items.length >= 2) {
          for (var ni = 0; ni < numList.items.length; ni++) {
            var nIt = numList.items[ni];
            if (nIt.title && nIt.sub) addPair(nIt.title, nIt.sub, false);
          }
          continue;
        }
        var grp = parseDenseSentenceToGroup(st);
        if (grp && grp.bullets.length >= 3) {
          for (var bi = 0; bi < grp.bullets.length; bi++) {
            var bSp = splitTitleAndDetail(grp.bullets[bi]);
            if (bSp.title && bSp.sub) addPair(bSp.title, bSp.sub, false);
          }
          continue;
        }
        var scParts = splitTopLevelSemicolons(st);
        for (var sc = 0; sc < scParts.length; sc++) {
          var sp = splitTitleAndDetail(scParts[sc]);
          if (sp.title && sp.sub) addPair(sp.title, sp.sub, false);
        }
      }

      return { pairs: pairs, tilePairs: tilePairs };
    }

    function buildQuestionsForConcept(cfg) {
      var c = cfg.concept || {};
      var allItems = cfg.allItems || [];
      var getName = cfg.getName || function (it) { return it.name || it.title || ''; };
      var getDef = cfg.getDef || function (it) { return it.shortDef || it.summary || it.def || ''; };
      var cName = String(getName(c) || '').trim();
      var cDef = String(getDef(c) || '').trim();
      var cDetails = String(cfg.detailsText || c.details || '').trim();
      var cKeywords = Array.isArray(cfg.keywords) ? cfg.keywords : (Array.isArray(c.keywords) ? c.keywords : (Array.isArray(c.kw) ? c.kw : []));
      var cPoints = Array.isArray(cfg.points) ? cfg.points : [];
      var cTiles = Array.isArray(cfg.tiles) ? cfg.tiles : [];
      var allTabNames = allItems.map(function (it) { return normMatchStr(getName(it)); }).filter(Boolean);

      var out = [];
      var usedIds = Object.create(null);

      function pushUnique(q) {
        if (!q || !Array.isArray(q.options) || q.options.length < 2) return false;
        if (q.correctIndex < 0 || q.correctIndex >= q.options.length) return false;
        if (q.id && usedIds[q.id]) return false;
        // Double-check ZERO duplicate options
        var optSeen = Object.create(null);
        for (var oi = 0; oi < q.options.length; oi++) {
          var ok = String(q.options[oi] || '').trim().toLowerCase();
          if (!ok || optSeen[ok]) return false;
          optSeen[ok] = true;
        }
        if (q.id) usedIds[q.id] = true;
        out.push(q);
        return true;
      }

      // 1. Strictly filtered module-provided questions (must be within-tab, zero tab-title giveaway, balanced!)
      var explicit = cfg.matchedQuestions || [];
      for (var i = 0; i < explicit.length; i++) {
        var q = explicit[i];
        if (!q || !Array.isArray(q.options) || q.options.length < 2) continue;
        if (q.correctIndex < 0 || q.correctIndex >= q.options.length) continue;
        if (!q.isWithinTab) {
          if (isTitleGiveaway(q.options[q.correctIndex], cName)) continue;
          if (optionsAreTabTitles(q.options, allTabNames)) continue;
        }
        if (isLengthBalanced(q.options, q.correctIndex)) {
          pushUnique(q);
        }
      }

      // 2. Extract within-tab structured pairs & genuine flashcards ONLY from THIS tab
      var extracted = extractWithinTabPairs(cDetails, cPoints, cTiles, cName);
      var pairs = extracted.pairs;
      var tilePairs = extracted.tilePairs;
      var cNameNorm = normMatchStr(cName);
      var explainedCards = collectExplainedFlashcards(cKeywords, cDetails, cName, cDef)
        .filter(function (fc) { return normMatchStr(fc.term) !== cNameNorm; });

      // 3. Within-Tab Tile-Triad Check (e.g., FREUDdle: Modell der Psyche / Krankheitsmodell / Behandlungstechnik)
      if (tilePairs.length >= 3 && out.length < 4) {
        for (var tp = 0; tp < tilePairs.length && out.length < 2; tp++) {
          var tTarget = tilePairs[tp];
          var tOthers = tilePairs.filter(function (_, idx) { return idx !== tp; });
          var tOpts = [clipSentence(tTarget.sub, 160), clipSentence(tOthers[0].sub, 160), clipSentence(tOthers[1].sub, 160)];
          if (isLengthBalanced(tOpts, 0)) {
            pushUnique({
              id: 'wt_tile_' + String(c.id || cName) + '_' + tp,
              badge: 'Themen-Vertiefung',
              prompt: 'Was beschreibt im Thema «' + cName + '» den Bereich «' + tTarget.title + '»?',
              options: tOpts,
              correctIndex: 0,
              hint: 'Unterscheide die einzelnen Säulen innerhalb dieses Themas sauber voneinander.',
              explanation: tTarget.title + ': ' + tTarget.sub
            });
          } else {
            // Reverse direction: Quote -> Tile Name (always cleanly balanced!)
            var revOpts = [tTarget.title, tOthers[0].title, tOthers[1].title];
            if (isLengthBalanced(revOpts, 0)) {
              pushUnique({
                id: 'wt_tilerev_' + String(c.id || cName) + '_' + tp,
                badge: 'Themen-Vertiefung',
                prompt: 'Zu welchem Bereich von «' + cName + '» gehört diese Aussage?',
                quote: redactAnswer(tTarget.sub, tTarget.title),
                options: revOpts,
                correctIndex: 0,
                hint: 'Achte darauf, ob der Fokus auf psychischer Struktur, Störungsentstehung oder therapeutischer Technik liegt.',
                explanation: tTarget.title + ': ' + tTarget.sub
              });
            }
          }
        }
      }

      // 4. Within-Tab Strukturpunkt-Check (Beschreibung -> Teilaspekt, ALL 3 options from THIS tab!)
      var nonTilePairs = pairs.filter(function (p) {
        return !tilePairs.some(function (tp2) { return tp2.title === p.title; });
      });
      var structPairs = nonTilePairs.length >= 3 ? nonTilePairs : pairs;

      if (structPairs.length >= 3 && out.length < 4) {
        var addedStruct = 0;
        for (var sp = 0; sp < structPairs.length && addedStruct < 2 && out.length < 4; sp++) {
          // Pick spaced indices so Question 1 and Question 2 test different parts of the list
          var pickIdx = (sp * 2) % structPairs.length;
          var pTarget = structPairs[pickIdx];
          var poolTitles = structPairs
            .filter(function (_, idx) { return idx !== pickIdx; })
            .map(function (x) { return x.title; });
          var dTitles = pickBalancedDistractors(pTarget.title, poolTitles, 2);
          if (dTitles.length === 2) {
            var spOpts = [pTarget.title, dTitles[0], dTitles[1]];
            if (isLengthBalanced(spOpts, 0)) {
              var okPush = pushUnique({
                id: 'wt_struct_' + String(c.id || cName) + '_' + pickIdx,
                badge: 'Struktur-Check',
                prompt: 'Welcher Teilaspekt gehört im Thema «' + cName + '» zu folgender Beschreibung?',
                quote: redactAnswer(pTarget.sub, pTarget.title),
                options: spOpts,
                correctIndex: 0,
                hint: 'Prüfe die einzelnen Strukturpunkte dieses Themas und ordne die Beschreibung exakt zu.',
                explanation: pTarget.title + ': ' + pTarget.sub
              });
              if (okPush) addedStruct++;
            }
          }
        }
      }

      // 5. Within-Tab Paarungs-Check (Korrekte Zuordnung vs. 2 vertauschte Paarungen aus DIESEM Tab!)
      if (structPairs.length >= 3 && out.length < 4) {
        // Pick 3 pairs whose sub lengths are closest so all 3 pairings are balanced
        var sortedByLen = structPairs.slice().sort(function (a, b) {
          return (a.title.length + a.sub.length) - (b.title.length + b.sub.length);
        });
        var bestTrip = null;
        var bestSpread = 9999;
        for (var t0 = 0; t0 <= sortedByLen.length - 3; t0++) {
          var l0 = sortedByLen[t0].title.length + sortedByLen[t0].sub.length;
          var l2 = sortedByLen[t0 + 2].title.length + sortedByLen[t0 + 2].sub.length;
          if (l2 - l0 < bestSpread) {
            bestSpread = l2 - l0;
            bestTrip = [sortedByLen[t0], sortedByLen[t0 + 1], sortedByLen[t0 + 2]];
          }
        }
        if (bestTrip) {
          var pA = bestTrip[0], pB = bestTrip[1], pC = bestTrip[2];
          var optOk = pA.title + ' → ' + clipSentence(pA.sub, 120);
          var optSwap1 = pB.title + ' → ' + clipSentence(pC.sub, 120);
          var optSwap2 = pC.title + ' → ' + clipSentence(pB.sub, 120);
          var pairOpts = [optOk, optSwap1, optSwap2];
          if (isLengthBalanced(pairOpts, 0)) {
            pushUnique({
              id: 'wt_pair_' + String(c.id || cName),
              badge: 'Zuordnungs-Check',
              prompt: 'Welche Zuordnung innerhalb von «' + cName + '» ist inhaltlich korrekt?',
              options: pairOpts,
              correctIndex: 0,
              hint: 'Achte darauf, welche zwei Begriffe und Beschreibungen hier vertauscht wurden.',
              explanation: 'Korrekt: ' + pA.title + ' → ' + pA.sub + '. (Dagegen gehört zu ' + pB.title + ': ' + pB.sub + '; zu ' + pC.title + ': ' + pC.sub + '.)'
            });
          }
        }
      }

      // 6. Within-Tab Schlüsselbegriff-Check (ALL 3 terms from THIS tab's explained flashcards!)
      if (explainedCards.length >= 3 && out.length < 4) {
        var addedFc = 0;
        for (var fi = 0; fi < explainedCards.length && addedFc < 2 && out.length < 4; fi++) {
          var fcTarget = explainedCards[fi];
          var fcPool = explainedCards
            .filter(function (_, idx) { return idx !== fi; })
            .map(function (x) { return x.term; });
          var fcDists = pickBalancedDistractors(fcTarget.term, fcPool, 2);
          if (fcDists.length === 2) {
            var fcOpts = [fcTarget.term, fcDists[0], fcDists[1]];
            if (isLengthBalanced(fcOpts, 0)) {
              var okFc = pushUnique({
                id: 'wt_fc_' + String(c.id || cName) + '_' + fi,
                badge: 'Begriffs-Check',
                prompt: 'Welcher Schlüsselbegriff aus «' + cName + '» entspricht folgender Definition?',
                quote: redactAnswer(fcTarget.def, fcTarget.term),
                options: fcOpts,
                correctIndex: 0,
                hint: 'Vergleiche die Definition mit den Schlüsselbegriffen dieses aktuellen Themas.',
                explanation: fcTarget.term + ': ' + fcTarget.def
              });
              if (okFc) addedFc++;
            }
          }
        }
      }

      // 7. Within-Tab 2-Pol-Check (for concise 2-aspect tabs with < 3 pairs/cards)
      if (!out.length && pairs.length === 2) {
        var bOpts = [pairs[0].title, pairs[1].title];
        pushUnique({
          id: 'wt_bin_pair_' + String(c.id || cName),
          badge: 'Unterscheidungs-Check',
          prompt: 'Welchem der beiden Teilaspekte von «' + cName + '» entspricht folgende Beschreibung?',
          quote: redactAnswer(pairs[0].sub, pairs[0].title),
          options: bOpts,
          correctIndex: 0,
          hint: 'Grenze die beiden Kernaspekte dieses Themas sauber voneinander ab.',
          explanation: pairs[0].title + ': ' + pairs[0].sub
        });
      }

      if (!out.length && explainedCards.length === 2) {
        pushUnique({
          id: 'wt_bin_fc_' + String(c.id || cName),
          badge: 'Begriffs-Check',
          prompt: 'Welcher der beiden Schlüsselbegriffe aus «' + cName + '» wird hier beschrieben?',
          quote: redactAnswer(explainedCards[0].def, explainedCards[0].term),
          options: [explainedCards[0].term, explainedCards[1].term],
          correctIndex: 0,
          hint: 'Prüfe, welcher der beiden Begriffe genau auf diese Definition passt.',
          explanation: explainedCards[0].term + ': ' + explainedCards[0].def
        });
      }

      // 7b. Within-Tab "Nicht A, nicht B, sondern C" contrast check (strictly from THIS tab's text!)
      if (!out.length && cDetails) {
        var contrastM = cDetails.match(/Nicht\s+([^,.;]{12,95}),\s*nicht\s+([^,.;]{12,95})(?:,|\s+und)\s+nicht\s+([^,.;]{12,95})\s+stehen\s+im\s+Zentrum,\s*sondern\s+([^.]{10,120})\./i);
        if (contrastM) {
          var cOptOk = contrastM[4].trim();
          var cOpt1 = contrastM[1].trim();
          var cOpt2 = contrastM[2].trim();
          cOptOk = cOptOk.charAt(0).toUpperCase() + cOptOk.slice(1);
          cOpt1 = cOpt1.charAt(0).toUpperCase() + cOpt1.slice(1);
          cOpt2 = cOpt2.charAt(0).toUpperCase() + cOpt2.slice(1);
          pushUnique({
            id: 'wt_contrast_' + String(c.id || cName),
            badge: 'Abgrenzungs-Check',
            prompt: 'Was steht gemäss «' + cName + '» im Zentrum?',
            options: [cOptOk, cOpt1, cOpt2],
            correctIndex: 0,
            hint: 'Grenze das Kernverständnis dieses Themas von den im Text ausdrücklich verneinten Erklärungsmodellen ab.',
            explanation: 'Im Zentrum steht: ' + cOptOk + '.'
          });
        }
      }

      // 8. Final safe fallback: explicit within-tab exam question (even with slight length variance)
      if (!out.length && explicit.length) {
        for (var ef = 0; ef < explicit.length; ef++) {
          var eq = explicit[ef];
          if (eq && (eq.isWithinTab || (!isTitleGiveaway(eq.options[eq.correctIndex], cName) && !optionsAreTabTitles(eq.options, allTabNames)))) {
            if (pushUnique(eq)) break;
          }
        }
      }

      // 9. Compact within-tab comprehension fallback when a short tab has 0 structured pairs & < 2 flashcards
      if (!out.length && cDetails && cDetails.length >= 45) {
        var detSents = splitSentencesSafe(cDetails);
        var caveSent = detSents.find(function (s) { return /\bCAVE\b|heisst ausdrücklich nicht|besteht nicht losgelöst/i.test(s); });
        var numMatch = cDetails.match(/d\s*=\s*(0\.\d+)[^.]{0,60}d\s*=\s*(0\.\d+)[^.]{0,60}d\s*=\s*(0\.\d+)/i);
        if (numMatch) {
          pushUnique({
            id: 'wt_eff_' + String(c.id || cName),
            badge: 'Befund-Check',
            prompt: 'Welche Effektstärke (Cohen’s d) zeigt sich im Prä-Post-Verlauf bei «' + cName + '»?',
            options: [
              'd = ' + numMatch[2] + ' (Prä-Post-Verlauf)',
              'd = ' + numMatch[1] + ' (Gegenüber Kontrollgruppe)',
              'd = ' + numMatch[3] + ' (Nach 12 Monaten Katamnese)'
            ],
            correctIndex: 0,
            hint: 'Unterscheide die drei berichteten Effektstärken: Kontrollgruppenvergleich, Prä-Post und 12-Monats-Katamnese.',
            explanation: 'Kontrollgruppe: d = ' + numMatch[1] + ', Prä-Post: d = ' + numMatch[2] + ', 12-Monats-Katamnese: d = ' + numMatch[3] + '.'
          });
        } else if (caveSent) {
          pushUnique({
            id: 'wt_cave_' + String(c.id || cName),
            badge: 'Prüfungs-Check',
            prompt: 'Welche Differenzierung ist bei «' + cName + '» prüfungsrelevant?',
            options: [
              clipSentence(caveSent.replace(/^CAVE:\s*/i, ''), 160),
              'Das Prinzip schliesst jede Form von Strukturierung, Zielklärung oder Rahmenbedingungen grundsätzlich aus.',
              'Das Prinzip gilt ausschliesslich für rein medikamentöse oder verhaltenstherapeutische Kurzzeitsettings.'
            ],
            correctIndex: 0,
            hint: 'Achte genau auf die im Text hervorgehobene Einschränkung bzw. Präzisierung.',
            explanation: caveSent
          });
        } else if (detSents.length >= 2) {
          // Quote a specific aspect from this tab vs. a clear negation of its core statement
          var keySent = clipSentence(detSents[0], 165);
          pushUnique({
            id: 'wt_core_' + String(c.id || cName),
            badge: 'Prüfungs-Check',
            prompt: 'Welche Aussage entspricht der Kernaussage von «' + cName + '»?',
            options: [
              keySent,
              'Im Zentrum steht ausschliesslich eine standardisierte Symptomdiagnostik von aussen ohne Berücksichtigung der subjektiven Perspektive.',
              'Therapeutische Wirksamkeit entsteht primär durch direktive Expert:innen-Vorgaben statt durch persönliche Erfahrung und Beziehung.'
            ],
            correctIndex: 0,
            hint: 'Vergleiche die Optionen mit den zentralen Grundsätzen dieses aktuellen Themas.',
            explanation: keySent
          });
        }
      }

      return out.slice(0, 4);
    }

    function ensureQuizEntry(key, questions) {
      var qs = Array.isArray(questions) ? questions : [];
      if (!qs.length) return null;
      var st = quizState[key];
      if (!st || st.qIdx >= qs.length) {
        var order = qs[0].options.map(function (_, i) { return i; });
        if (typeof window.zhawShuffleInPlace === 'function') {
          window.zhawShuffleInPlace(order);
        } else {
          order.sort(function () { return Math.random() - 0.5; });
        }
        st = { qIdx: 0, picked: null, showHint: false, order: order };
        quizState[key] = st;
      } else if (!Array.isArray(st.order) || st.order.length !== qs[st.qIdx].options.length) {
        var ord2 = qs[st.qIdx].options.map(function (_, i) { return i; });
        if (typeof window.zhawShuffleInPlace === 'function') {
          window.zhawShuffleInPlace(ord2);
        }
        st.order = ord2;
      }
      return st;
    }

    function renderQuizInnerHtml(key) {
      var reg = quizRegistry[key];
      if (!reg || !reg.questions || !reg.questions.length) {
        return '<div class="zhaw-sq-head"><span class="zhaw-sq-title">🎯 Mini-Check</span></div><p class="zhaw-sq-sub">Für dieses Konzept ist aktuell kein Mini-Check hinterlegt.</p>';
      }
      var qs = reg.questions;
      var st = ensureQuizEntry(key, qs);
      var q = qs[st.qIdx];
      var answered = st.picked !== null;
      var isOk = answered && st.picked === q.correctIndex;
      var letters = ['A', 'B', 'C', 'D'];

      var optsHtml = st.order.map(function (origIdx, posIdx) {
        var cls = 'zhaw-sq-opt';
        if (answered) {
          if (origIdx === q.correctIndex) cls += ' is-correct';
          else if (origIdx === st.picked) cls += ' is-wrong';
          else cls += ' is-dim';
        }
        return (
          '<button type="button" class="' + cls + '" data-zhaw-sq-pick="' + esc(key) + '" data-zhaw-sq-orig="' + origIdx + '"' +
          (answered ? ' disabled' : '') + '>' +
          '<span class="zhaw-sq-opt-ltr">' + (letters[posIdx] || String(posIdx + 1)) + '</span>' +
          '<span class="zhaw-sq-opt-txt">' + esc(q.options[origIdx]) + '</span>' +
          '</button>'
        );
      }).join('');

      var hintHtml = '';
      if (q.hint && !answered) {
        hintHtml = st.showHint
          ? '<div class="zhaw-sq-hint-box"><strong>Hinweis:</strong> ' + esc(q.hint) + '</div>'
          : '<button type="button" class="zhaw-sq-hint-btn" data-zhaw-sq-hint="' + esc(key) + '">💡 Hinweis anzeigen</button>';
      }

      var fbHtml = '';
      if (answered) {
        var nextLabel = qs.length > 1 ? '↻ Nächste Frage (' + ((st.qIdx + 1) % qs.length + 1) + '/' + qs.length + ')' : '↺ Nochmal mischen';
        fbHtml =
          '<div class="zhaw-sq-fb ' + (isOk ? 'is-ok' : 'is-bad') + '">' +
          '<div class="zhaw-sq-fb-title">' + (isOk ? '✓ Richtig!' : '✗ Nicht ganz — richtig ist: ' + esc(q.options[q.correctIndex])) + '</div>' +
          (q.explanation ? '<div>' + esc(q.explanation) + '</div>' : '') +
          '<div class="zhaw-sq-fb-actions">' +
          '<button type="button" class="zhaw-sq-refresh" data-zhaw-sq-next="' + esc(key) + '">' + nextLabel + '</button>' +
          '</div>' +
          '</div>';
      }

      var topRefreshLabel = qs.length > 1 ? '↻ Frage ' + (st.qIdx + 1) + '/' + qs.length : '↺ Mischen';

      return (
        '<div class="zhaw-sq-head">' +
          '<div>' +
            '<div class="zhaw-sq-title">🎯 Mini-Prüfungsfrage</div>' +
            (q.badge ? '<div class="zhaw-sq-sub">' + esc(q.badge) + ' · randomisiert</div>' : '<div class="zhaw-sq-sub">Randomisierte Kurzprüfung</div>') +
          '</div>' +
          '<button type="button" class="zhaw-sq-refresh" data-zhaw-sq-next="' + esc(key) + '" title="Neue Frage oder Optionen neu mischen">' + topRefreshLabel + '</button>' +
        '</div>' +
        '<p class="zhaw-sq-prompt">' + esc(q.prompt) + '</p>' +
        (q.quote ? '<div class="zhaw-sq-quote">«' + esc(q.quote) + '»</div>' : '') +
        hintHtml +
        '<div class="zhaw-sq-opts">' + optsHtml + '</div>' +
        fbHtml
      );
    }

    function closeAllDropdowns(exceptWrap) {
      var openWraps = document.querySelectorAll('.zhaw-dd-wrap.is-open');
      for (var di = 0; di < openWraps.length; di++) {
        if (exceptWrap && openWraps[di] === exceptWrap) continue;
        openWraps[di].classList.remove('is-open');
        var trig = openWraps[di].querySelector('[data-zhaw-dd-toggle]');
        if (trig) trig.setAttribute('aria-expanded', 'false');
      }
    }

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') closeAllDropdowns(null);
    });

    // Delegated click handler for Mini-Checks, Lernkärtchen Flashcards, Accordions & Subnav Dropdowns
    document.addEventListener('click', function (ev) {
      var ddToggle = ev.target && ev.target.closest ? ev.target.closest('[data-zhaw-dd-toggle]') : null;
      if (ddToggle) {
        var wrap = ddToggle.closest('.zhaw-dd-wrap');
        if (!wrap) return;
        var willOpen = !wrap.classList.contains('is-open');
        closeAllDropdowns(willOpen ? wrap : null);
        wrap.classList.toggle('is-open', willOpen);
        ddToggle.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (willOpen) {
          var actOpt = wrap.querySelector('.zhaw-dd-opt.is-active');
          if (actOpt && typeof actOpt.scrollIntoView === 'function') {
            try { actOpt.scrollIntoView({ block: 'nearest' }); } catch (e) {}
          }
        }
        return;
      }

      var ddOpt = ev.target && ev.target.closest ? ev.target.closest('[data-zhaw-dd-opt]') : null;
      if (ddOpt) {
        closeAllDropdowns(null);
        return;
      }

      if (!(ev.target && ev.target.closest && ev.target.closest('.zhaw-dd-wrap'))) {
        closeAllDropdowns(null);
      }

      var target = ev.target && ev.target.closest
        ? ev.target.closest('[data-zhaw-sq-pick],[data-zhaw-sq-hint],[data-zhaw-sq-next],[data-zhaw-fc-toggle],[data-zhaw-fc-all],[data-zhaw-acc-toggle],[data-zhaw-acc-all]')
        : null;
      if (!target) return;

      // 1. Mini-Check actions
      if (target.hasAttribute('data-zhaw-sq-pick')) {
        var key = target.getAttribute('data-zhaw-sq-pick');
        var origIdx = Number(target.getAttribute('data-zhaw-sq-orig'));
        var reg = quizRegistry[key];
        if (!reg || !reg.questions || !reg.questions.length) return;
        var st = ensureQuizEntry(key, reg.questions);
        if (st.picked !== null) return;
        st.picked = origIdx;
        var q = reg.questions[st.qIdx];
        var ok = origIdx === q.correctIndex;
        var xpKey = key + '::' + (q.id || st.qIdx);
        var firstTry = studioXpGuard ? studioXpGuard.claim('studio_quiz', xpKey) : true;
        if (ok && firstTry && typeof window.psychdleAwardXp === 'function') {
          window.psychdleAwardXp(4, 'Konzept-Studio Mini-Check richtig', { correctDelta: 1 });
        } else if (!firstTry && typeof window.psychdleSuppressFallbackXp === 'function') {
          window.psychdleSuppressFallbackXp();
        }
        var box = target.closest('.zhaw-studio-quiz');
        if (box) box.innerHTML = renderQuizInnerHtml(key);
        return;
      }

      if (target.hasAttribute('data-zhaw-sq-hint')) {
        var hKey = target.getAttribute('data-zhaw-sq-hint');
        var hReg = quizRegistry[hKey];
        if (!hReg) return;
        var hSt = ensureQuizEntry(hKey, hReg.questions);
        hSt.showHint = true;
        var hBox = target.closest('.zhaw-studio-quiz');
        if (hBox) hBox.innerHTML = renderQuizInnerHtml(hKey);
        return;
      }

      if (target.hasAttribute('data-zhaw-sq-next')) {
        var nKey = target.getAttribute('data-zhaw-sq-next');
        var nReg = quizRegistry[nKey];
        if (!nReg || !nReg.questions || !nReg.questions.length) return;
        var nSt = ensureQuizEntry(nKey, nReg.questions);
        var nextIdx = (nSt.qIdx + 1) % nReg.questions.length;
        var ord = nReg.questions[nextIdx].options.map(function (_, i) { return i; });
        if (typeof window.zhawShuffleInPlace === 'function') {
          window.zhawShuffleInPlace(ord);
        }
        quizState[nKey] = { qIdx: nextIdx, picked: null, showHint: false, order: ord };
        var nBox = target.closest('.zhaw-studio-quiz');
        if (nBox) nBox.innerHTML = renderQuizInnerHtml(nKey);
        syncDeepState(true);
        return;
      }

      // 2. Interactive Schlüsselbegriffe Lernkärtchen flip
      if (target.hasAttribute('data-zhaw-fc-toggle')) {
        var flipped = target.classList.toggle('is-flipped');
        target.setAttribute('aria-pressed', flipped ? 'true' : 'false');
        var front = target.querySelector('.zhaw-fc-front');
        var back = target.querySelector('.zhaw-fc-back');
        if (front) front.style.display = flipped ? 'none' : '';
        if (back) back.style.display = flipped ? '' : 'none';
        return;
      }

      if (target.hasAttribute('data-zhaw-fc-all')) {
        var deck = target.closest('.zhaw-fc-deck');
        if (!deck) return;
        var cards = deck.querySelectorAll('.zhaw-fc-card');
        var anyUnflipped = false;
        for (var ci = 0; ci < cards.length; ci++) {
          if (!cards[ci].classList.contains('is-flipped')) { anyUnflipped = true; break; }
        }
        for (var cj = 0; cj < cards.length; cj++) {
          cards[cj].classList.toggle('is-flipped', anyUnflipped);
          cards[cj].setAttribute('aria-pressed', anyUnflipped ? 'true' : 'false');
          var f = cards[cj].querySelector('.zhaw-fc-front');
          var b = cards[cj].querySelector('.zhaw-fc-back');
          if (f) f.style.display = anyUnflipped ? 'none' : '';
          if (b) b.style.display = anyUnflipped ? '' : 'none';
        }
        target.textContent = anyUnflipped ? 'Alle zuklappen' : 'Alle umdrehen';
        return;
      }

      // 3. KVTdle-Style Accordion Toggle / Expand All / Collapse All
      if (target.hasAttribute('data-zhaw-acc-toggle')) {
        var boardId = target.getAttribute('data-zhaw-board') || 'default';
        var gid = target.getAttribute('data-zhaw-acc-toggle');
        var acc = target.closest('.zhaw-kv-acc');
        if (!acc) return;
        var body = acc.querySelector('.zhaw-kv-acc-body');
        var chev = target.querySelector('.zhaw-kv-acc-chev');
        var isNowOpen = target.getAttribute('aria-expanded') !== 'true';
        target.setAttribute('aria-expanded', isNowOpen ? 'true' : 'false');
        if (body) body.style.display = isNowOpen ? '' : 'none';
        if (chev) chev.textContent = isNowOpen ? '▲' : '▼';
        if (!accState[boardId]) accState[boardId] = Object.create(null);
        accState[boardId][gid] = isNowOpen;
        if (isNowOpen && typeof injectSourceButtons === 'function') {
          try { injectSourceButtons(); } catch (e) {}
        }
        return;
      }

      if (target.hasAttribute('data-zhaw-acc-all')) {
        var action = target.getAttribute('data-zhaw-acc-all');
        var bId = target.getAttribute('data-zhaw-board') || 'default';
        var shell = target.closest('.zhaw-kv-shell');
        if (!shell) return;
        var openAll = action === 'open';
        if (!accState[bId]) accState[bId] = Object.create(null);
        var accBtns = shell.querySelectorAll('.zhaw-kv-acc-btn');
        for (var ai = 0; ai < accBtns.length; ai++) {
          var ab = accBtns[ai];
          var agid = ab.getAttribute('data-zhaw-acc-toggle');
          ab.setAttribute('aria-expanded', openAll ? 'true' : 'false');
          accState[bId][agid] = openAll;
          var aBox = ab.closest('.zhaw-kv-acc');
          var aBody = aBox ? aBox.querySelector('.zhaw-kv-acc-body') : null;
          var aChev = ab.querySelector('.zhaw-kv-acc-chev');
          if (aBody) aBody.style.display = openAll ? '' : 'none';
          if (aChev) aChev.textContent = openAll ? '▲' : '▼';
        }
        if (openAll && typeof injectSourceButtons === 'function') {
          try { injectSourceButtons(); } catch (e) {}
        }
      }
    });

    function statusNorm(s) {
      var v = String(s || '').toLowerCase();
      if (v === 'sicher') return 'sicher';
      if (v === 'unsicher') return 'unsicher';
      if (v === 'wiederholen') return 'wiederholen';
      return 'offen';
    }

    function statusGlyph(s) {
      var st = statusNorm(s);
      if (st === 'sicher') return '✅ ';
      if (st === 'unsicher') return '⚠️ ';
      if (st === 'wiederholen') return '🔁 ';
      return '';
    }

    // Render Single KVTdle-Benchmark Pastel Kachel Card (Zero Truncation!)
    function renderKvCardHtml(b) {
      var items = b.items || [];
      var total = b.totalCount != null ? b.totalCount : items.length;
      var sicher = b.doneCount != null ? b.doneCount : items.filter(function (it) { return statusNorm(it.status) === 'sicher'; }).length;
      var pct = total ? Math.round((sicher / total) * 100) : 0;
      var color = b.color || '#005a9c';
      var bg = b.bg || '#f0f9ff';
      var bd = b.bd || '#bae6fd';
      var badgeTxt = b.badge || (total + ' ' + (b.itemNoun || 'Konzepte'));

      var chipsHtml = items.map(function (it) {
        var dot = statusGlyph(it.status);
        var itemClick = it.onclick ? ' onclick="event.stopPropagation();' + it.onclick + '"' : ' onclick="event.stopPropagation();"';
        return (
          '<button type="button" class="zhaw-kv-chip"' + itemClick + '>' +
            dot + esc(it.label) +
          '</button>'
        );
      }).join('');

      return (
        '<div class="zhaw-kv-card" role="button" tabindex="0" style="--zk-color:' + esc(color) + ';--zk-bg:' + esc(bg) + ';--zk-bd:' + esc(bd) + ';"' +
        (b.onclick ? ' onclick="' + b.onclick + '"' : '') +
        ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click();}">' +
          '<div class="zhaw-kv-card-top">' +
            '<div>' +
              '<div class="zhaw-kv-kicker">' + esc(b.kicker || '') + '</div>' +
              '<h3 class="zhaw-kv-title">' + esc(b.title) + '</h3>' +
            '</div>' +
            '<span class="zhaw-kv-badge">' + esc(badgeTxt) + '</span>' +
          '</div>' +
          (b.desc ? '<p class="zhaw-kv-desc">' + esc(b.desc) + '</p>' : '') +
          (items.length ? '<div class="zhaw-kv-chips">' + chipsHtml + '</div>' : '') +
          '<div class="zhaw-kv-foot">' +
            '<div class="zhaw-kv-foot-row">' +
              '<span>' + esc(b.progressLabel || 'Konzepte sicher') + '</span>' +
              '<span>' + sicher + '/' + total + '</span>' +
            '</div>' +
            '<div class="zhaw-kv-bar"><div class="zhaw-kv-bar-fill" style="width:' + pct + '%;"></div></div>' +
          '</div>' +
        '</div>'
      );
    }

    // Render KVTdle-Benchmark Kachel-Board (supports grouped accordions OR flat array)
    function renderKachelBoard(input) {
      // Backwards-compatible: if an array of block tiles is passed directly, wrap cleanly
      var cfg = Array.isArray(input)
        ? { boardId: moduleId + '_board', heading: 'Kacheln', totalAll: input.length, groups: [{ id: 'all', title: '', cards: input, openByDefault: true }] }
        : (input || {});

      var boardId = cfg.boardId || (moduleId + '_board');
      var groups = (cfg.groups || []).filter(function (g) { return g && g.cards && g.cards.length > 0; });
      var totalShown = 0;
      for (var gi = 0; gi < groups.length; gi++) totalShown += groups[gi].cards.length;
      var totalAll = cfg.totalAll || totalShown;
      var baseHeading = cfg.heading || 'Kacheln';
      var heading = baseHeading.indexOf('(') !== -1 ? baseHeading : (baseHeading + ' (' + totalShown + ' von ' + totalAll + ')');
      var hasAccordions = groups.length > 1 || (groups.length === 1 && Boolean(groups[0].title));

      if (!groups.length) {
        return '<div class="zhaw-kv-shell" data-zhaw-no-stage="1"><p style="margin:1.25rem 0;text-align:center;color:#64748b;font-size:0.86rem;">' + esc(cfg.emptyText || 'Keine Treffer für diesen Filter.') + '</p></div>';
      }

      var saved = accState[boardId] || Object.create(null);
      var bodyHtml = '';

      if (hasAccordions) {
        bodyHtml = groups.map(function (g, idx) {
          var isOpen = cfg.autoOpen
            ? true
            : (saved[g.id] !== undefined ? Boolean(saved[g.id]) : (g.openByDefault !== undefined ? Boolean(g.openByDefault) : idx === 0));
          var dotColor = g.color || '#005a9c';
          var noun = g.cards.length === 1 ? (cfg.unitSingular || 'Kachel') : (cfg.unitPlural || 'Kacheln');
          return (
            '<div class="zhaw-kv-acc">' +
              '<button type="button" class="zhaw-kv-acc-btn" aria-expanded="' + (isOpen ? 'true' : 'false') + '" data-zhaw-board="' + esc(boardId) + '" data-zhaw-acc-toggle="' + esc(g.id) + '">' +
                '<span class="zhaw-kv-acc-left">' +
                  '<span class="zhaw-kv-acc-dot" style="background:' + esc(dotColor) + ';"></span>' +
                  '<span class="zhaw-kv-acc-title">' +
                    esc(g.title) +
                    ' <span class="zhaw-kv-acc-count">(' + g.cards.length + ' ' + esc(noun) + ')</span>' +
                  '</span>' +
                '</span>' +
                '<span class="zhaw-kv-acc-chev">' + (isOpen ? '▲' : '▼') + '</span>' +
              '</button>' +
              '<div class="zhaw-kv-acc-body" style="' + (isOpen ? '' : 'display:none;') + '">' +
                '<div class="zhaw-kv-grid" data-count="' + g.cards.length + '">' +
                  g.cards.map(renderKvCardHtml).join('') +
                '</div>' +
              '</div>' +
            '</div>'
          );
        }).join('');
      } else {
        bodyHtml = '<div class="zhaw-kv-grid" data-count="' + groups[0].cards.length + '">' + groups[0].cards.map(renderKvCardHtml).join('') + '</div>';
      }

      return (
        '<div class="zhaw-kv-shell" data-zhaw-no-stage="1">' +
          '<div class="zhaw-kv-head">' +
            '<h3 class="zhaw-kv-head-title">' + esc(heading) + '</h3>' +
            (hasAccordions
              ? '<div class="zhaw-kv-head-actions">' +
                  '<button type="button" class="zhaw-kv-ctrl-btn" data-zhaw-board="' + esc(boardId) + '" data-zhaw-acc-all="open">Alles ausklappen</button>' +
                  '<button type="button" class="zhaw-kv-ctrl-btn" data-zhaw-board="' + esc(boardId) + '" data-zhaw-acc-all="close">Alles einklappen</button>' +
                '</div>'
              : '') +
          '</div>' +
          bodyHtml +
        '</div>'
      );
    }

    // Render Single Individual Clickable Kachel Card inside an Accordion Dropdown
    function renderOvCardHtml(it, grp) {
      var color = it.color || (grp && grp.color) || '#005a9c';
      var bg = it.bg || (grp && grp.bg) || '#f8fafc';
      var bd = it.bd || (grp && grp.bd) || '#e2e8f0';
      var st = statusNorm(it.status);
      var statusBtns = (it.statusButtons || []).map(function (sb) {
        var active = st === sb.val;
        var cls = 'zhaw-st-mini' + (active ? ' is-' + sb.val : '');
        var attr = sb.dataAttrs ? ' ' + sb.dataAttrs : '';
        var clk = sb.onclick ? ' onclick="event.stopPropagation();' + sb.onclick + '"' : ' onclick="event.stopPropagation();"';
        return '<button type="button" class="' + cls + '"' + attr + clk + '>' + sb.label + '</button>';
      }).join('');

      var rightBadge = it.rightBadgeHtml
        ? '<span class="zhaw-ov-card-rbadge">' + it.rightBadgeHtml + '</span>'
        : (it.rightTag ? '<span class="zhaw-ov-card-rbadge"><span class="zhaw-ov-card-tag">' + esc(it.rightTag) + '</span></span>' : '');

      var badgesRow = it.badgesHtml
        ? '<div class="zhaw-ov-card-badges">' + it.badgesHtml + '</div>'
        : '';

      return (
        '<div class="zhaw-ov-card" role="button" tabindex="0" style="--zk-color:' + esc(color) + ';--zk-bg:' + esc(bg) + ';--zk-bd:' + esc(bd) + ';"' +
        (it.onclick ? ' onclick="' + it.onclick + '"' : '') +
        ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click();}">' +
          '<div class="zhaw-ov-card-body">' +
            '<div class="zhaw-ov-card-top">' +
              '<h4 class="zhaw-ov-card-title">' + esc(it.title) + '</h4>' +
              rightBadge +
            '</div>' +
            badgesRow +
            (it.desc ? '<p class="zhaw-ov-card-desc">' + esc(prettyTypography(it.desc)) + '</p>' : '') +
          '</div>' +
          '<div class="zhaw-ov-card-foot">' +
            '<div class="zhaw-ov-card-meta-row">' +
              '<span class="zhaw-ov-card-cat">' + esc(it.catLabel || '') + '</span>' +
              (statusBtns ? '<div class="zhaw-ccard-sts">' + statusBtns + '</div>' : '') +
            '</div>' +
            '<div class="zhaw-ov-card-subfoot">' +
              '<span class="zhaw-ov-card-open">Detailansicht &amp; Mini-Check →</span>' +
              '<span class="zhaw-ov-card-src"></span>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    // Render Unified Accordion Dropdown Board where each Block/Category is a Dropdown
    // and expanding it reveals its sub-items as full-width clickable individual Kacheln!
    function renderAccordionBoard(cfg) {
      cfg = cfg || {};
      var boardId = cfg.boardId || (moduleId + '_ov_board');
      var groups = (cfg.groups || []).filter(function (g) { return g && g.items && g.items.length > 0; });
      var heading = cfg.heading || 'Übersicht';
      var subtitle = cfg.subtitle !== undefined ? cfg.subtitle : 'Status wird automatisch gespeichert · Karte anklicken für Detailansicht';
      var cols = cfg.columns === 2 ? 2 : 3;

      if (!groups.length) {
        return '<div class="zhaw-kv-shell" data-zhaw-no-stage="1"><p style="margin:1.25rem 0;text-align:center;color:#64748b;font-size:0.86rem;">' + esc(cfg.emptyText || 'Keine Treffer für diesen Filter.') + '</p></div>';
      }

      var saved = accState[boardId] || Object.create(null);
      var bodyHtml = groups.map(function (g, idx) {
        var isOpen = cfg.autoOpen
          ? true
          : (saved[g.id] !== undefined ? Boolean(saved[g.id]) : (g.openByDefault !== undefined ? Boolean(g.openByDefault) : idx === 0));
        var dotColor = g.color || '#005a9c';
        var total = g.totalCount != null ? g.totalCount : g.items.length;
        var done = g.doneCount != null ? g.doneCount : g.items.filter(function (x) { return statusNorm(x.status) === 'sicher'; }).length;
        var isDoneAll = total > 0 && done >= total;
        var metaText = g.meta ? ' <span class="zhaw-kv-acc-count">(' + esc(g.meta) + ')</span>' : '';

        return (
          '<div class="zhaw-kv-acc">' +
            '<button type="button" class="zhaw-kv-acc-btn" aria-expanded="' + (isOpen ? 'true' : 'false') + '" data-zhaw-board="' + esc(boardId) + '" data-zhaw-acc-toggle="' + esc(g.id) + '">' +
              '<span class="zhaw-kv-acc-left">' +
                '<span class="zhaw-kv-acc-dot" style="background:' + esc(dotColor) + ';"></span>' +
                '<span class="zhaw-kv-acc-title">' +
                  esc(g.title) +
                  metaText +
                '</span>' +
              '</span>' +
              '<span class="zhaw-kv-acc-right">' +
                '<span class="zhaw-kv-acc-stat' + (isDoneAll ? ' is-complete' : '') + '">' + done + '/' + total + ' sicher</span>' +
                '<span class="zhaw-kv-acc-chev">' + (isOpen ? '▲' : '▼') + '</span>' +
              '</span>' +
            '</button>' +
            '<div class="zhaw-kv-acc-body" style="' + (isOpen ? '' : 'display:none;') + '">' +
              '<div class="zhaw-ov-grid" data-cols="' + cols + '" data-count="' + g.items.length + '">' +
                g.items.map(function (it) { return renderOvCardHtml(it, g); }).join('') +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="zhaw-kv-shell" data-zhaw-no-stage="1">' +
          '<div class="zhaw-kv-head">' +
            '<div class="zhaw-ov-head-left">' +
              '<h3 class="zhaw-kv-head-title">' + esc(heading) + '</h3>' +
              (subtitle ? '<p class="zhaw-ov-sub">' + esc(subtitle) + '</p>' : '') +
            '</div>' +
            '<div class="zhaw-kv-head-actions">' +
              '<button type="button" class="zhaw-kv-ctrl-btn" data-zhaw-board="' + esc(boardId) + '" data-zhaw-acc-all="open">Alles ausklappen</button>' +
              '<button type="button" class="zhaw-kv-ctrl-btn" data-zhaw-board="' + esc(boardId) + '" data-zhaw-acc-all="close">Alles einklappen</button>' +
            '</div>' +
          '</div>' +
          bodyHtml +
        '</div>'
      );
    }

    function scrollToStudioTop() {
      setTimeout(function () {
        var el = document.querySelector('.zhaw-studio');
        if (el && typeof el.scrollIntoView === 'function') {
          var rect = el.getBoundingClientRect();
          if (rect.top < 0 || rect.top > window.innerHeight * 0.45) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      }, 20);
    }

    // Render Single Clickable Concept Card (Search & Radial Block Preview)
    function renderConceptCard(c) {
      var color = c.color || '#005a9c';
      var bg = c.bg || '#f0f9ff';
      var bd = c.bd || '#bae6fd';
      var st = statusNorm(c.status);
      var statusBtns = (c.statusButtons || []).map(function (sb) {
        var active = st === sb.val;
        var cls = 'zhaw-st-mini' + (active ? ' is-' + sb.val : '');
        var attr = sb.dataAttrs ? ' ' + sb.dataAttrs : '';
        var clk = sb.onclick ? ' onclick="event.stopPropagation();' + sb.onclick + '"' : ' onclick="event.stopPropagation();"';
        return '<button type="button" class="' + cls + '"' + attr + clk + '>' + sb.label + '</button>';
      }).join('');

      return (
        '<div class="zhaw-ccard' + (c.selected ? ' is-selected' : '') + '" role="button" tabindex="0" style="--zk-color:' + esc(color) + ';--zk-bg:' + esc(bg) + ';--zk-bd:' + esc(bd) + ';"' +
        (c.onclick ? ' onclick="' + c.onclick + '"' : '') +
        ' onkeydown="if(event.key===\'Enter\'||event.key===\' \'){event.preventDefault();this.click();}">' +
          '<div>' +
            '<div class="zhaw-ccard-kicker">' +
              '<span>' + esc(c.kicker || '') + '</span>' +
              (c.rightBadgeHtml || (c.rightMeta ? '<span style="font-family:DM Sans,sans-serif;color:#64748b;font-weight:700;">' + esc(c.rightMeta) + '</span>' : '')) +
            '</div>' +
            '<h4 class="zhaw-ccard-title">' + esc(c.title) + '</h4>' +
            (c.desc ? '<p class="zhaw-ccard-desc">' + esc(c.desc) + '</p>' : '') +
          '</div>' +
          '<div class="zhaw-ccard-foot">' +
            '<span class="zhaw-ccard-cta">Details &amp; Mini-Check →</span>' +
            (statusBtns ? '<div class="zhaw-ccard-sts">' + statusBtns + '</div>' : '') +
          '</div>' +
        '</div>'
      );
    }

    // Render Interactive Schlüsselbegriffe Lernkärtchen Deck under Mini-Prüfungsfrage
    function renderFlashcardsDeck(keywords, ctxText, conceptTitle, conceptLead) {
      var cards = collectExplainedFlashcards(keywords, ctxText, conceptTitle, conceptLead);
      if (!cards.length) return '';

      var cardsHtml = cards.map(function (card) {
        return (
          '<button type="button" class="zhaw-fc-card" data-zhaw-fc-toggle="1" aria-pressed="false">' +
            '<span class="zhaw-fc-front">' +
              '<span class="zhaw-fc-term" style="display:block;margin-bottom:8px;">' + esc(card.term) + '</span>' +
              '<span class="zhaw-fc-cue"><span>Lernkärtchen</span><span>Umdrehen ↻</span></span>' +
            '</span>' +
            '<span class="zhaw-fc-back" style="display:none;">' +
              '<span class="zhaw-fc-term" style="display:block;margin-bottom:4px;">' + esc(card.term) + '</span>' +
              '<span class="zhaw-fc-def" style="display:block;">' + esc(card.def) + '</span>' +
            '</span>' +
          '</button>'
        );
      }).join('');

      if (!cardsHtml) return '';

      return (
        '<div class="zhaw-fc-deck">' +
          '<div class="zhaw-fc-head">' +
            '<div>' +
              '<div class="zhaw-fc-title">🃏 Schlüsselbegriffe · Lernkärtchen</div>' +
              '<div class="zhaw-fc-sub">Antippen zum Umdrehen &amp; Prüfen (' + cards.length + ')</div>' +
            '</div>' +
            '<button type="button" class="zhaw-sq-refresh" data-zhaw-fc-all="1">Alle umdrehen</button>' +
          '</div>' +
          '<div class="zhaw-fc-grid">' + cardsHtml + '</div>' +
        '</div>'
      );
    }

    // Unified Sub-Navigation Dropdown Bar (used by all 6 modules: AMDPdle, ICDdle, SYSTEMdle, HUMANdle, FREUDdle, KVTdle)
    function renderSubnavDropdown(opts) {
      opts = opts || {};
      var items = Array.isArray(opts.items) ? opts.items : [];
      if (items.length <= 1) return '';

      var color = opts.color || '#005a9c';
      var bg = opts.bg || '#f0f9ff';
      var bd = opts.bd || '#bae6fd';
      var activeIdx = 0;
      for (var i = 0; i < items.length; i++) {
        if (String(items[i].id) === String(opts.activeId)) {
          activeIdx = i;
          break;
        }
      }
      var activeItem = items[activeIdx] || items[0];
      var activeLabel = activeItem.tabLabel || activeItem.label || activeItem.title || '';
      var activeSt = statusGlyph(activeItem.status).trim();
      var doneCount = 0;
      for (var j = 0; j < items.length; j++) {
        if (statusNorm(items[j].status) === 'sicher') doneCount++;
      }

      var prevItem = activeIdx > 0 ? items[activeIdx - 1] : null;
      var nextItem = activeIdx < items.length - 1 ? items[activeIdx + 1] : null;

      var optionsHtml = items.map(function (it, idx) {
        var isAct = idx === activeIdx;
        var lbl = it.tabLabel || it.label || it.title || '';
        var stIcon = statusGlyph(it.status).trim();
        return (
          '<button type="button" role="option" aria-selected="' + (isAct ? 'true' : 'false') + '" class="zhaw-dd-opt' + (isAct ? ' is-active' : '') + '" data-zhaw-dd-opt="1"' +
          (it.onclick ? ' onclick="' + it.onclick + '"' : '') + '>' +
            '<span class="zhaw-dd-opt-idx">' + (idx + 1) + '.</span>' +
            (stIcon ? '<span class="zhaw-dd-opt-st">' + stIcon + '</span>' : '') +
            '<span class="zhaw-dd-opt-lbl">' + esc(lbl) + '</span>' +
            (isAct ? '<span class="zhaw-dd-opt-chk">✓</span>' : '') +
          '</button>'
        );
      }).join('');

      var rightParts = [];
      if (opts.includeStepper) {
        rightParts.push(
          '<div class="zhaw-studio-stepper">' +
            '<button type="button" class="zhaw-studio-step-btn"' + (prevItem && prevItem.onclick ? ' onclick="' + prevItem.onclick + '"' : ' disabled') + ' title="Vorheriger Eintrag">‹</button>' +
            '<span class="zhaw-studio-step-pos">' + (activeIdx + 1) + ' / ' + items.length + '</span>' +
            '<button type="button" class="zhaw-studio-step-btn"' + (nextItem && nextItem.onclick ? ' onclick="' + nextItem.onclick + '"' : ' disabled') + ' title="Nächster Eintrag">›</button>' +
          '</div>'
        );
      } else {
        rightParts.push('<span class="zhaw-dd-prog">' + doneCount + ' / ' + items.length + ' sicher</span>');
      }

      return (
        '<div class="zhaw-dd-bar" style="--zk-color:' + esc(color) + ';--zk-bg:' + esc(bg) + ';--zk-bd:' + esc(bd) + ';">' +
          '<div class="zhaw-dd-main">' +
            '<span class="zhaw-dd-lbl">' + esc(opts.label || 'Auswahl im Block:') + '</span>' +
            '<div class="zhaw-dd-wrap">' +
              '<button type="button" class="zhaw-dd-trigger" data-zhaw-dd-toggle="1" aria-haspopup="listbox" aria-expanded="false">' +
                '<span class="zhaw-dd-trigger-left">' +
                  '<span class="zhaw-dd-pos">' + (activeIdx + 1) + ' / ' + items.length + '</span>' +
                  (activeSt ? '<span class="zhaw-dd-trigger-st">' + activeSt + '</span>' : '') +
                  '<span class="zhaw-dd-trigger-txt">' + esc(activeLabel) + '</span>' +
                '</span>' +
                '<span class="zhaw-dd-chev" aria-hidden="true">' +
                  '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>' +
                '</span>' +
              '</button>' +
              '<div class="zhaw-dd-menu" role="listbox" aria-label="' + esc(opts.ariaLabel || 'Einträge im Block') + '">' +
                '<div class="zhaw-dd-menu-head">' +
                  '<span>' + esc(opts.menuTitle || ('Alle ' + items.length + ' Einträge')) + '</span>' +
                  '<span>' + doneCount + '/' + items.length + ' sicher</span>' +
                '</div>' +
                '<div class="zhaw-dd-list">' + optionsHtml + '</div>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="zhaw-dd-right">' + rightParts.join('') + '</div>' +
        '</div>'
      );
    }

    // Render Complete 2-Column Concept Studio
    function renderStudio(cfg) {
      var color = cfg.color || '#005a9c';
      var bg = cfg.bg || '#f0f9ff';
      var bd = cfg.bd || '#bae6fd';
      var blockItems = cfg.blockItems || [];
      var activeIdx = -1;
      for (var i = 0; i < blockItems.length; i++) {
        if (String(blockItems[i].id) === String(cfg.activeId)) {
          activeIdx = i;
          break;
        }
      }
      var prevItem = activeIdx > 0 ? blockItems[activeIdx - 1] : null;
      var nextItem = activeIdx >= 0 && activeIdx < blockItems.length - 1 ? blockItems[activeIdx + 1] : null;

      var qKey = String(cfg.quizKey || (moduleId + '::' + cfg.activeId));
      quizRegistry[qKey] = {
        questions: cfg.questions || [],
        accentColor: color
      };

      // Clean Sub-Navigation Dropdown Selector (replaces cluttered multi-row pill walls)
      var tabsHtml = renderSubnavDropdown({
        items: blockItems,
        activeId: cfg.activeId,
        label: cfg.dropdownLabel || 'Thema wählen:',
        ariaLabel: 'Konzepte im Block',
        color: color,
        bg: bg,
        bd: bd,
        includeStepper: false
      });

      var metaParts = [];
      if (cfg.kicker) metaParts.push('<span>' + esc(cfg.kicker) + '</span>');
      if (cfg.metaItems && cfg.metaItems.length) {
        cfg.metaItems.forEach(function (m) {
          if (!m) return;
          if (metaParts.length) metaParts.push('<span class="zhaw-studio-kicker-sep">·</span>');
          metaParts.push('<span class="zhaw-studio-kicker-meta">' + esc(m) + '</span>');
        });
      }

      var tilesHtml = (cfg.tiles && cfg.tiles.length)
        ? '<div class="zhaw-studio-tiles">' +
          cfg.tiles.map(function (t) {
            var valHtml = t.html;
            if (!valHtml) {
              var rawT = String(t.text || '');
              var tNum = extractInlineNumberedList(rawT);
              if (tNum && tNum.items.length >= 2) {
                valHtml =
                  (tNum.intro ? '<div style="margin-bottom:6px;font-weight:600;">' + esc(tNum.intro) + '</div>' : '') +
                  '<div style="display:flex;flex-direction:column;gap:5px;">' +
                    tNum.items.map(function (it) {
                      return (
                        '<div style="display:flex;align-items:flex-start;gap:7px;">' +
                          '<span class="zhaw-sp-num" style="width:19px;height:19px;font-size:0.68rem;">' + it.num + '</span>' +
                          '<span>' + (it.title ? '<strong>' + esc(it.title) + ':</strong> ' : '') + esc(it.sub) + '</span>' +
                        '</div>'
                      );
                    }).join('') +
                  '</div>';
              } else {
                valHtml = esc(rawT);
              }
            }
            return (
              '<div class="zhaw-studio-tile' + (t.tone ? ' tone-' + esc(t.tone) : '') + '">' +
                '<div class="zhaw-studio-tile-head">' + esc(t.label) + '</div>' +
                '<div class="zhaw-studio-tile-val">' + valHtml + '</div>' +
              '</div>'
            );
          }).join('') +
          '</div>'
        : '';

      // Structured Spickzettel (smartly parsed — zero inline (1)(2) prose walls!)
      var spHtml = renderStructuredSpickzettel(cfg.detailsText || '', Array.isArray(cfg.points) ? cfg.points : null);
      var pointsSectionHtml = spHtml
        ? '<div>' +
            '<h4 class="zhaw-studio-sec-title">' + esc(cfg.pointsTitle || 'Folien-Spickzettel & Strukturpunkte') + '</h4>' +
            spHtml +
          '</div>'
        : '';

      // Collapsible Reference Example(s)
      var refs = Array.isArray(cfg.examples)
        ? cfg.examples.filter(function (ex) { return ex && ex.text; })
        : (cfg.exampleText ? [{ title: cfg.exampleTitle || 'Praxis- & Referenzbeispiel anzeigen', text: cfg.exampleText }] : []);
      var refHtml = refs.map(function (ex) {
        return (
          '<details class="zhaw-studio-ref">' +
            '<summary><span>' + esc(ex.title || 'Praxis- & Referenzbeispiel anzeigen') + '</span><span class="zhaw-studio-ref-chev">▶</span></summary>' +
            '<div class="zhaw-studio-ref-body">' + esc(ex.text) + '</div>' +
          '</details>'
        );
      }).join('');

      // Interactive Schlüsselbegriffe Lernkärtchen placed directly UNDER Mini-Prüfungsfrage in right column!
      var ctxBlob = [
        cfg.lead || '',
        cfg.detailsText || '',
        Array.isArray(cfg.points) ? cfg.points.join(' ') : '',
        (cfg.tiles || []).map(function (t) { return (t.label || '') + ': ' + (t.text || ''); }).join(' '),
        refs.map(function (r) { return r.text; }).join(' ')
      ].join(' ');
      var flashcardsHtml = renderFlashcardsDeck(cfg.keywords || [], ctxBlob, cfg.title || '', cfg.lead || '');

      var curSt = statusNorm(cfg.status);
      var statusButtonsHtml = (cfg.statusButtons || []).map(function (sb) {
        var active = curSt === sb.val;
        var cls = 'zhaw-studio-st-btn' + (active ? ' is-' + sb.val : '');
        var attr = sb.dataAttrs ? ' ' + sb.dataAttrs : '';
        var clk = sb.onclick ? ' onclick="' + sb.onclick + '"' : '';
        return '<button type="button" class="' + cls + '"' + attr + clk + '>' + sb.label + '</button>';
      }).join('');

      var stepperHtml = blockItems.length > 1
        ? '<div class="zhaw-studio-stepper">' +
            '<button type="button" class="zhaw-studio-step-btn"' + (prevItem && prevItem.onclick ? ' onclick="' + prevItem.onclick + '"' : ' disabled') + ' title="Vorheriges Konzept">‹</button>' +
            '<span class="zhaw-studio-step-pos">' + (activeIdx + 1) + ' / ' + blockItems.length + '</span>' +
            '<button type="button" class="zhaw-studio-step-btn"' + (nextItem && nextItem.onclick ? ' onclick="' + nextItem.onclick + '"' : ' disabled') + ' title="Nächstes Konzept">›</button>' +
          '</div>'
        : '';

      var deepItemId = (moduleId === 'icddle' && cfg.kicker) ? String(cfg.kicker) : String(cfg.activeId != null ? cfg.activeId : '');

      return (
        '<div class="zhaw-studio' + (cfg.isPreview ? ' is-preview' : '') + '" data-zhaw-studio-item="' + esc(deepItemId) + '" style="--zk-color:' + esc(color) + ';--zk-bg:' + esc(bg) + ';--zk-bd:' + esc(bd) + ';">' +
          '<div class="zhaw-studio-topbar">' +
            '<div class="zhaw-studio-top-left">' +
              (cfg.backOnclick ? '<button type="button" class="zhaw-studio-back" onclick="' + cfg.backOnclick + '">' + esc(cfg.backLabel || '← Zurück zur Übersicht') + '</button>' : '') +
              '<div class="zhaw-studio-crumb">' +
                '<strong>' + esc(cfg.blockTitle || '') + '</strong>' +
                (cfg.source ? '<span>·</span><span>' + esc(cfg.source) + '</span>' : '') +
                (cfg.isPreview ? '<span class="zhaw-studio-preview-note">Vorschau · Klick zum Fixieren</span>' : '') +
              '</div>' +
            '</div>' +
            stepperHtml +
          '</div>' +
          tabsHtml +
          '<div class="zhaw-studio-grid">' +
            '<div class="zhaw-studio-sheet">' +
              '<div class="zhaw-studio-hero">' +
                (metaParts.length ? '<div class="zhaw-studio-kicker-row">' + metaParts.join('') + '</div>' : '') +
                '<h2 class="zhaw-studio-title">' + esc(cfg.title || '') + '</h2>' +
              '</div>' +
              (cfg.lead ? (
                '<div class="zhaw-studio-lead">' +
                  '<div class="zhaw-studio-lead-ic">' + iconSvg(cfg.leadIcon || 'target') + '</div>' +
                  '<div class="zhaw-studio-lead-body">' +
                    '<div class="zhaw-studio-lead-label">' + esc(cfg.leadLabel || 'Kerngedanke') + '</div>' +
                    renderLeadHtml(cfg.lead) +
                  '</div>' +
                '</div>'
              ) : '') +
              tilesHtml +
              pointsSectionHtml +
              refHtml +
              '<div class="zhaw-studio-footer">' +
                '<div class="zhaw-studio-status-grp">' +
                  '<span class="zhaw-studio-status-lbl">Selbstcheck:</span>' +
                  statusButtonsHtml +
                '</div>' +
              '</div>' +
            '</div>' +
            '<div class="zhaw-studio-side">' +
              '<aside class="zhaw-studio-quiz" data-zhaw-sq-key="' + esc(qKey) + '">' +
                renderQuizInnerHtml(qKey) +
              '</aside>' +
              flashcardsHtml +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }

    function getQuizIndex(key) {
      var st = quizState[key];
      return st && typeof st.qIdx === 'number' ? st.qIdx : 0;
    }

    function setQuizIndex(key, idx) {
      var reg = quizRegistry[key];
      if (!reg || !reg.questions || !reg.questions.length) return;
      var safeIdx = Math.max(0, Math.min(reg.questions.length - 1, Math.floor(Number(idx) || 0)));
      var ord = reg.questions[safeIdx].options.map(function (_, i) { return i; });
      if (typeof window.zhawShuffleInPlace === 'function') {
        window.zhawShuffleInPlace(ord);
      }
      quizState[key] = { qIdx: safeIdx, picked: null, showHint: false, order: ord };
      var boxes = document.querySelectorAll('.zhaw-studio-quiz[data-zhaw-sq-key]');
      for (var i = 0; i < boxes.length; i++) {
        if (boxes[i].getAttribute('data-zhaw-sq-key') === key) {
          boxes[i].innerHTML = renderQuizInnerHtml(key);
        }
      }
    }

    window.zhawConceptStudio = {
      iconSvg: iconSvg,
      pickIconForText: pickIconForText,
      splitToPoints: splitToPoints,
      renderStructuredSpickzettel: renderStructuredSpickzettel,
      formatTermTitle: formatTermTitle,
      explainKeyword: explainKeyword,
      isLengthBalanced: isLengthBalanced,
      pickBalancedDistractors: pickBalancedDistractors,
      redactAnswer: redactAnswer,
      clipSentence: clipSentence,
      buildQuestionsForConcept: buildQuestionsForConcept,
      renderKachelBoard: renderKachelBoard,
      renderAccordionBoard: renderAccordionBoard,
      renderConceptCard: renderConceptCard,
      renderSubnavDropdown: renderSubnavDropdown,
      renderStudio: renderStudio,
      getQuizIndex: getQuizIndex,
      setQuizIndex: setQuizIndex,
      scrollToStudioTop: scrollToStudioTop,
      saveOverviewScroll: function (key) {
        if (window.zhawScrollMemory) window.zhawScrollMemory.save(key || 'studio');
      },
      restoreOverviewScroll: function (key) {
        if (window.zhawScrollMemory) window.zhawScrollMemory.restore(key || 'studio');
      }
    };
  })();

  // =====================================================================
  // 13. Universal 2-Player Duel Mode Adapter (All 6 Modules)
  //     - Solo trigger button ([data-zhaw-create-duel]) -> parent modal
  //     - In ?duel=1: captures answer summary & verdict, engages instant
  //       spoiler-free Blind-Wait Curtain until BOTH players answer,
  //       reveals native solution on PSYCHDLE_DUEL_REVEAL, and synchronizes
  //       «Nächste Frage →» advancement via PSYCHDLE_DUEL_ADVANCE.
  // =====================================================================
  (function initZhawDuelAdapter() {
    if (!isDuelMode) return;

    var roundSubmitted = false;
    var pendingSubmissionLock = false;
    var roundRevealed = false;
    var allowNativeAdvance = false;
    var allowNativeSyncAction = false;
    var isApplyingDuelSubMode = false;
    var duelSubModeBootDone = false;
    var pendingEvalTimer = null;
    var quietConnectTimer = null;
    var isMutatingDuelUi = false;
    var domSyncScheduled = false;
    var spoilerRafScheduled = false;
    var pendingSyncQueue = [];

    var capturedSummary = '';
    var capturedOptionIndex = -1;
    var capturedAnswerKind = 'other'; // 'mc' | 'freetext' | 'connect' | 'other'
    var capturedDetailJson = '';
    var preSubmitKprimPicks = null;
    var preSubmitClozeVals = null;
    var capturedXp = 0;
    var capturedCorrectDelta = 0;
    var capturedTrackerResult = null; // null | true | false
    var capturedSuppressFallback = false;
    var lastRevealSubmissions = null;
    var duelStatusText = 'Warte auf Mitspieler:innen – sobald alle geantwortet haben, wird aufgelöst.';

    function cleanLabel(str, maxLen) {
      var s = String(str || '').replace(/\s+/g, ' ').trim();
      var lim = maxLen || 180;
      return s.length > lim ? s.slice(0, lim - 1) + '…' : s;
    }

    function cleanLabelPreserveNewlines(str, maxLen) {
      var s = String(str || '')
        .replace(/\r\n/g, '\n')
        .replace(/[ \t]+\n/g, '\n')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
      var lim = maxLen || 1150;
      return s.length > lim ? s.slice(0, lim - 1) + '…' : s;
    }

    function normalizeMatchText(str) {
      return String(str || '')
        .toLowerCase()
        .replace(/^[a-f]\s*[:.)\-]?\s+/i, '')
        .replace(/\s+/g, ' ')
        .trim();
    }

    function extractCleanOptionText(btn) {
      if (!btn) return '';
      try {
        var clone = btn.cloneNode(true);
        var strip = clone.querySelectorAll(
          '.kp1lz-opt-key, .kp1lz-opt-state, .kp1lz-opt-reason, .opt-letter, .opt-key, .zhaw-duel-pick-overlay, .zhaw-duel-multi-badges, .zhaw-duel-cloze-badge, .zhaw-sort-fix-hint'
        );
        for (var i = 0; i < strip.length; i++) {
          if (strip[i] && strip[i].parentNode) strip[i].parentNode.removeChild(strip[i]);
        }
        var txt = cleanLabel(clone.textContent, 240);
        if (txt) return txt;
      } catch (e) {}
      return cleanLabel(btn.textContent, 240);
    }

    function getSortCardKey(card) {
      if (!card) return '';
      var attrKey = card.getAttribute('data-sort-key');
      if (attrKey) return String(attrKey).trim().slice(0, 32);
      var raw = extractCleanOptionText(card).replace(/^[✓✗❌↺•·]\s*/, '');
      return normalizeMatchText(raw).slice(0, 32);
    }

    function isConnectNodeLike(el) {
      if (!el) return false;
      if (
        el.hasAttribute('data-ll') ||
        el.hasAttribute('data-lr') ||
        el.hasAttribute('data-cl') ||
        el.hasAttribute('data-cr')
      ) {
        return true;
      }
      var cls = el.className && typeof el.className === 'string' ? el.className : '';
      return /\b(conn-node|match-item|connect-item)\b/.test(cls);
    }

    function detectSelfRatingOverride(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return null;
      var raw =
        btn.getAttribute('data-dcovr') ||
        btn.getAttribute('data-fto') ||
        btn.getAttribute('data-ov') ||
        btn.getAttribute('data-fo') ||
        '';
      if (!raw) {
        var oc = btn.getAttribute('onclick') || '';
        var m = oc.match(/(?:setDefStatus|setSubStatus|overrideCCStatus|overrideFTStatus|setItemStatus)\s*\([^)]*['"](sicher|unsicher|wiederholen)['"]/i);
        if (m) raw = m[1];
      }
      if (!raw) {
        var cls = btn.className || '';
        if (/\bbtn-sicher\b/.test(cls)) raw = 'sicher';
        else if (/\bbtn-unsicher\b/.test(cls)) raw = 'unsicher';
        else if (/\b(btn-wdh|btn-wiederholen)\b/.test(cls)) raw = 'wiederholen';
        else if (/\bstatus-btn\b/.test(cls)) {
          var t = cleanLabel(btn.textContent, 40).toLowerCase();
          if (t.indexOf('sicher') !== -1 && t.indexOf('unsicher') === -1) raw = 'sicher';
          else if (t.indexOf('unsicher') !== -1) raw = 'unsicher';
          else if (t.indexOf('wiederhol') !== -1 || t.indexOf('wdh') !== -1) raw = 'wiederholen';
        }
      }
      var norm = String(raw || '').toLowerCase().trim();
      if (norm === 'sicher') return { key: 'sicher', verdict: 'correct', points: 1 };
      if (norm === 'unsicher') return { key: 'unsicher', verdict: 'partial', points: 0.5 };
      if (norm === 'wiederholen') return { key: 'wiederholen', verdict: 'wrong', points: 0 };
      return null;
    }

    function isOptionButtonLike(btn, allowDisabled) {
      if (!btn || btn.tagName !== 'BUTTON') return false;
      if (!allowDisabled && btn.disabled) return false;
      if (
        btn.closest('.zhaw-task-nav-bar, .zhaw-mastery-wrap, .zhaw-dd-bar, .subtabs, .subtab-bar, .kp1lz-qnav, .kp1lz-filterbar, nav, header, #cmodal, .zhaw-ann-pop, .status-btn-group')
      ) {
        return false;
      }
      if (isConnectNodeLike(btn) || detectSelfRatingOverride(btn)) return false;
      var cls = btn.className || '';
      if (/\b(kp1lz-tf-btn|kp-btn|kprim-btn)\b/.test(cls)) return false;

      if (
        btn.hasAttribute('data-single-opt') ||
        btn.hasAttribute('data-do') ||
        btn.hasAttribute('data-eo')
      ) {
        return true;
      }
      if (
        /\b(kp1lz-opt|opt|opt-btn|ex-opt|choice-btn|option-btn|ans-btn|quiz-opt|sf-btn|duel-opt|pill-opt|mc-opt|zhaw-sq-opt)\b/.test(cls)
      ) {
        return true;
      }
      var oc = btn.getAttribute('onclick') || '';
      if (
        /\b(ans|answer|pick|choose|selectOpt|checkOpt|guess|vote|answerQuiz|checkSF|pickOpt|answerDuel|pickDuel|answerSprint|pickSprint|answerWandel|answerMCAtyp|answerMatrixL1|answerMatrixL2|pickCompare|answerExam30|answerSubQuiz|answerCaseStage2|pickCaseDeep)\s*\(/i.test(oc)
      ) {
        return true;
      }
      return false;
    }

    function getVisibleOptionButtons() {
      var allBtns = document.querySelectorAll('button');
      var out = [];
      for (var i = 0; i < allBtns.length; i++) {
        var b = allBtns[i];
        if (!isBranchVisible(b)) continue;
        if (isOptionButtonLike(b, true)) {
          out.push(b);
        }
      }
      return out;
    }

    function findVisibleFreetextInput() {
      var nodes = document.querySelectorAll('textarea, input[type="text"], input:not([type])');
      var best = null;
      for (var i = 0; i < nodes.length; i++) {
        var el = nodes[i];
        if (!isBranchVisible(el)) continue;
        if (el.closest('.zhaw-ann-pop, .zhaw-dd-bar, .kp1lz-filterbar, header, nav, #cmodal, #zhaw-duel-curtain, [data-zhaw-cloze-root="1"]')) continue;
        if (el.classList.contains('zhaw-cloze-inp')) continue;
        var type = (el.getAttribute('type') || '').toLowerCase();
        if (type === 'search' || type === 'hidden' || type === 'checkbox' || type === 'radio') continue;
        var ph = (el.getAttribute('placeholder') || '').toLowerCase();
        if (/\b(suche|suchen|filter|durchsuchen)\b/.test(ph)) continue;
        if (el.tagName === 'TEXTAREA') return el;
        if (!best) best = el;
      }
      return best;
    }

    function findVisibleKprimRows() {
      return Array.prototype.slice.call(
        document.querySelectorAll('.kp1lz-kprim-row, .kprim-row')
      ).filter(isBranchVisible);
    }

    function getKprimRowButtons(row) {
      if (!row) return { trueBtn: null, falseBtn: null };
      var btns = Array.prototype.slice.call(
        row.querySelectorAll('.kp1lz-tf-btn, .kp-btn, .kprim-btn')
      );
      var trueBtn = null;
      var falseBtn = null;
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        var v = b.getAttribute('data-kp-val');
        if (v === '1') trueBtn = b;
        else if (v === '0') falseBtn = b;
        else {
          var t = cleanLabel(b.textContent, 30).toLowerCase();
          if (t.indexOf('richtig') !== -1 || t === '+') trueBtn = b;
          else if (t.indexOf('falsch') !== -1 || t === '-' || t === '–') falseBtn = b;
        }
      }
      if (!trueBtn && btns.length >= 1) trueBtn = btns[0];
      if (!falseBtn && btns.length >= 2) falseBtn = btns[1];
      return { trueBtn: trueBtn, falseBtn: falseBtn };
    }

    function snapshotPreSubmitMultiInputs() {
      var kRows = findVisibleKprimRows();
      if (kRows.length > 0) {
        preSubmitKprimPicks = kRows.map(function (row) {
          var pair = getKprimRowButtons(row);
          if (pair.trueBtn && /\b(sel-true|sel-t|on|sel|active)\b/.test(pair.trueBtn.className || '')) return 1;
          if (pair.falseBtn && /\b(sel-false|sel-f|on|sel|active)\b/.test(pair.falseBtn.className || '')) return 0;
          return null;
        });
      } else {
        preSubmitKprimPicks = null;
      }

      var cInps = Array.prototype.slice.call(
        document.querySelectorAll('[data-zhaw-cloze-root="1"] .zhaw-cloze-sel, [data-zhaw-cloze-root="1"] .zhaw-cloze-inp')
      ).filter(isBranchVisible);
      if (cInps.length > 0) {
        preSubmitClozeVals = cInps.map(function (inp) {
          return cleanLabel(inp.value, 42);
        });
      } else {
        preSubmitClozeVals = null;
      }
    }

    function findVisibleMatchRows() {
      return Array.prototype.slice.call(
        document.querySelectorAll('.kp1lz-match-row, .ex-match-row')
      ).filter(isBranchVisible);
    }

    function findVisibleDropdownClozeSelects() {
      return Array.prototype.slice.call(
        document.querySelectorAll('select.ex-cloze-sel')
      ).filter(isBranchVisible);
    }

    function findVisibleClozeResultSpans() {
      return Array.prototype.slice.call(
        document.querySelectorAll('[data-zhaw-cloze-root="1"] .zhaw-cloze-ok, [data-zhaw-cloze-root="1"] .zhaw-cloze-bad')
      ).filter(isBranchVisible);
    }

    function findVisibleEvaluatedSortCards() {
      var cards = Array.prototype.slice.call(
        document.querySelectorAll('.sort-card, .sort-item, .dcard, [data-zhaw-sort-card="1"], [data-sc], [data-ic], [data-cc]')
      ).filter(isBranchVisible);
      var evaluated = cards.filter(function (c) {
        var cls = (c.className || '').toLowerCase();
        return /\b(ok|bad|er|err|correct|wrong|is-ok|is-err|border-emerald-|border-rose-)\b/.test(cls);
      });
      return evaluated.length >= 2 ? evaluated : [];
    }

    function isSortPoolIncomplete() {
      var grids = Array.prototype.slice.call(
        document.querySelectorAll('[data-zhaw-sort-grid="1"], .sort-buckets')
      ).filter(isBranchVisible);
      if (!grids.length) return false;
      if (findVisibleEvaluatedSortCards().length > 0) return false;
      var unplaced = Array.prototype.slice.call(
        document.querySelectorAll(
          '[data-zhaw-sort-pool="1"] [data-sc], [data-zhaw-sort-pool="1"] [data-ic], [data-zhaw-sort-pool="1"] [data-cc], [data-zhaw-sort-pool="1"] .sort-card, [data-zhaw-sort-pool="1"] .sort-item, .sort-pool .sort-card, .sort-pool .sort-item, .sort-pool .dcard'
        )
      ).filter(isBranchVisible);
      return unplaced.length > 0;
    }

    function captureMultiItemDetailFromDom() {
      // 1. Kprim rows
      var kRows = findVisibleKprimRows();
      if (kRows.length > 0) {
        var kItems = [];
        var hasEval = false;
        for (var i = 0; i < kRows.length; i++) {
          var row = kRows[i];
          var rCls = (row.className || '').toLowerCase();
          var isOk = /\b(is-ok|ok|kp-ok|correct)\b/.test(rCls);
          var isErr = /\b(is-err|bad|er|err|kp-bad|wrong)\b/.test(rCls);
          if (isOk || isErr) hasEval = true;
          var pair = getKprimRowButtons(row);
          var pick = preSubmitKprimPicks && typeof preSubmitKprimPicks[i] === 'number' ? preSubmitKprimPicks[i] : null;
          if (pick === null && pair.trueBtn && pair.falseBtn) {
            var tCls = (pair.trueBtn.className || '').toLowerCase();
            var fCls = (pair.falseBtn.className || '').toLowerCase();
            if (/\bans-err\b/.test(tCls)) pick = 1;
            else if (/\bans-err\b/.test(fCls)) pick = 0;
            else if (isOk && /\bans-ok\b/.test(tCls)) pick = 1;
            else if (isOk && /\bans-ok\b/.test(fCls)) pick = 0;
            else if (/\b(sel-true|sel-t|on|sel|active)\b/.test(tCls)) pick = 1;
            else if (/\b(sel-false|sel-f|on|sel|active)\b/.test(fCls)) pick = 0;
          }
          kItems.push({ o: isOk ? 1 : 0, p: pick === 1 ? 1 : 0 });
        }
        if (hasEval) {
          try {
            return JSON.stringify({ t: 'kprim', items: kItems }).slice(0, 1550);
          } catch (e) {}
        }
      }

      // 2. Dropdown-Match rows (.kp1lz-match-row, .ex-match-row)
      var mRows = findVisibleMatchRows();
      if (mRows.length > 0) {
        var mItems = [];
        var mEval = false;
        for (var m = 0; m < mRows.length; m++) {
          var mRow = mRows[m];
          var mrCls = (mRow.className || '').toLowerCase();
          var mOk = /\b(is-ok|ok|correct)\b/.test(mrCls);
          var mErr = /\b(is-err|er|err|bad|wrong)\b/.test(mrCls);
          if (mOk || mErr) mEval = true;
          var sel = mRow.querySelector('select');
          var key = (sel && (sel.getAttribute('data-match-row') || sel.getAttribute('data-msel'))) || String(m);
          var pickTxt = '';
          if (sel) {
            pickTxt = cleanLabel(
              (sel.selectedOptions && sel.selectedOptions[0] ? sel.selectedOptions[0].textContent : sel.value),
              36
            );
            if (/^—.*—$/.test(pickTxt)) pickTxt = '';
          }
          mItems.push({ k: String(key), o: mOk ? 1 : 0, p: pickTxt });
        }
        if (mEval) {
          try {
            return JSON.stringify({ t: 'match', items: mItems }).slice(0, 1550);
          } catch (e) {}
        }
      }

      // 3. Dropdown-Cloze (.ex-cloze-sel)
      var dSels = findVisibleDropdownClozeSelects();
      if (dSels.length > 0) {
        var dItems = [];
        var dEval = false;
        for (var d = 0; d < dSels.length; d++) {
          var ds = dSels[d];
          var dsOk = ds.classList.contains('ok');
          var dsErr = ds.classList.contains('er');
          if (dsOk || dsErr) dEval = true;
          var dKey = ds.getAttribute('data-csel') || String(d);
          var dPick = cleanLabel(
            (ds.selectedOptions && ds.selectedOptions[0] ? ds.selectedOptions[0].textContent : ds.value),
            30
          );
          if (/^—.*—$/.test(dPick)) dPick = '';
          dItems.push({ k: String(dKey), o: dsOk ? 1 : 0, p: dPick });
        }
        if (dEval) {
          try {
            return JSON.stringify({ t: 'dcloze', items: dItems }).slice(0, 1550);
          } catch (e) {}
        }
      }

      // 4. Text-Cloze (window.zhawCloze)
      var cSpans = findVisibleClozeResultSpans();
      if (cSpans.length > 0) {
        var cItems = [];
        for (var c = 0; c < cSpans.length; c++) {
          var cOk = cSpans[c].classList.contains('zhaw-cloze-ok');
          var cPick = preSubmitClozeVals && preSubmitClozeVals[c] ? cleanLabel(preSubmitClozeVals[c], 24) : '';
          cItems.push({ o: cOk ? 1 : 0, p: cPick });
        }
        try {
          return JSON.stringify({ t: 'cloze', items: cItems }).slice(0, 1550);
        } catch (e) {}
      }

      // 5. Sort / Category Assignment cards
      var sCards = findVisibleEvaluatedSortCards();
      if (sCards.length > 0) {
        var sItems = [];
        for (var s = 0; s < sCards.length; s++) {
          var card = sCards[s];
          var sCls = (card.className || '').toLowerCase();
          var sOk = /\b(ok|correct|is-ok|border-emerald-)\b/.test(sCls);
          var sKey = getSortCardKey(card);
          var bucketEl = card.closest('.sort-bucket, .dzone, [data-sz], [data-iz], [data-cz]');
          var bHead = bucketEl ? bucketEl.querySelector('.sort-bucket-head, .sort-bucket-title, [data-zhaw-bucket-head="1"], h4, h3, strong') : null;
          var sPick = bHead ? cleanLabel(bHead.textContent, 26) : '';
          sItems.push({ k: sKey, o: sOk ? 1 : 0, p: sPick });
        }
        try {
          return JSON.stringify({ t: 'sort', items: sItems }).slice(0, 1550);
        } catch (e) {}
      }

      return '';
    }

    function findVisibleConnectBoard() {
      var candidates = [
        { board: '#lboard', left: '[data-ll]', right: '[data-lr]', svg: '#lsvg, svg' },
        { board: '#conn-board', left: '[data-cl]', right: '[data-cr]', svg: '#conn-svg, svg' },
        { board: '.conn-board', left: '[data-cl], [data-ll], .conn-col-l .conn-node', right: '[data-cr], [data-lr], .conn-col-r .conn-node', svg: 'svg' },
        { board: '#match-board', left: '.match-col:first-child .match-item, [data-side="l"]', right: '.match-col:last-child .match-item, [data-side="r"]', svg: '#match-svg, svg' }
      ];
      for (var c = 0; c < candidates.length; c++) {
        var spec = candidates[c];
        var boards = document.querySelectorAll(spec.board);
        for (var b = 0; b < boards.length; b++) {
          var board = boards[b];
          if (!isBranchVisible(board)) continue;
          var lNodes = Array.prototype.slice.call(board.querySelectorAll(spec.left)).filter(isBranchVisible);
          var rNodes = Array.prototype.slice.call(board.querySelectorAll(spec.right)).filter(isBranchVisible);
          if (lNodes.length >= 2 && rNodes.length >= 2) {
            return {
              board: board,
              leftBtns: lNodes,
              rightBtns: rNodes,
              svg: board.querySelector(spec.svg) || null,
            };
          }
        }
      }
      // Generic fallback (e.g. AMDPdle [data-ll]/[data-lr] or KVTdle .connect-item[data-side="l"])
      var looseLeft = Array.prototype.slice.call(
        document.querySelectorAll('[data-ll], .connect-item[data-side="l"]')
      ).filter(isBranchVisible);
      var looseRight = Array.prototype.slice.call(
        document.querySelectorAll('[data-lr], .connect-item[data-side="r"]')
      ).filter(isBranchVisible);
      if (looseLeft.length >= 2 && looseRight.length >= 2) {
        var container = looseLeft[0].parentElement;
        while (container && container !== document.body && !container.contains(looseRight[0])) {
          container = container.parentElement;
        }
        if (container && container !== document.body) {
          return {
            board: container,
            leftBtns: looseLeft,
            rightBtns: looseRight,
            svg: container.querySelector('svg') || null,
          };
        }
      }
      return null;
    }

    function isGreenColorStr(str) {
      var s = String(str || '').toLowerCase();
      if (!s) return false;
      return (
        s.indexOf('16a34a') !== -1 ||
        s.indexOf('10b981') !== -1 ||
        s.indexOf('059669') !== -1 ||
        s.indexOf('22c55e') !== -1 ||
        s.indexOf('15803d') !== -1 ||
        s.indexOf('047857') !== -1 ||
        s.indexOf('emerald') !== -1 ||
        s.indexOf('green') !== -1 ||
        s.indexOf('var(--ok)') !== -1 ||
        /rgb\(\s*(?:16|22|34|5|21|4)\s*,\s*(?:163|185|197|150|128|120)/.test(s)
      );
    }

    function isRedColorStr(str) {
      var s = String(str || '').toLowerCase();
      if (!s) return false;
      return (
        s.indexOf('dc2626') !== -1 ||
        s.indexOf('ef4444') !== -1 ||
        s.indexOf('e11d48') !== -1 ||
        s.indexOf('f43f5e') !== -1 ||
        s.indexOf('b91c1c') !== -1 ||
        s.indexOf('rose') !== -1 ||
        s.indexOf('red') !== -1 ||
        s.indexOf('var(--bad)') !== -1 ||
        s.indexOf('var(--err)') !== -1 ||
        /rgb\(\s*(?:220|239|225|244|185)\s*,\s*(?:38|68|29|63|28)/.test(s)
      );
    }

    function getSvgPointToViewport(svg, x, y) {
      var rect = svg.getBoundingClientRect();
      var vb = svg.viewBox && svg.viewBox.baseVal;
      if (vb && vb.width > 0 && vb.height > 0) {
        return {
          x: rect.left + ((x - vb.x) / vb.width) * rect.width,
          y: rect.top + ((y - vb.y) / vb.height) * rect.height,
        };
      }
      return { x: rect.left + x, y: rect.top + y };
    }

    function getViewportToSvgPoint(svg, vx, vy) {
      var rect = svg.getBoundingClientRect();
      var vb = svg.viewBox && svg.viewBox.baseVal;
      if (vb && vb.width > 0 && vb.height > 0 && rect.width > 0 && rect.height > 0) {
        return {
          x: vb.x + ((vx - rect.left) / rect.width) * vb.width,
          y: vb.y + ((vy - rect.top) / rect.height) * vb.height,
        };
      }
      return { x: vx - rect.left, y: vy - rect.top };
    }

    function captureConnectPairsFromDom() {
      var cb = findVisibleConnectBoard();
      if (!cb) return '';
      var pairs = [];
      var seenLeft = {};

      if (cb.svg) {
        var lines = cb.svg.querySelectorAll('line:not(.zhaw-duel-svg-other)');
        var leftRects = cb.leftBtns.map(function (el) { return el.getBoundingClientRect(); });
        var rightRects = cb.rightBtns.map(function (el) { return el.getBoundingClientRect(); });

        for (var i = 0; i < lines.length; i++) {
          var line = lines[i];
          var x1 = parseFloat(line.getAttribute('x1') || '0');
          var y1 = parseFloat(line.getAttribute('y1') || '0');
          var x2 = parseFloat(line.getAttribute('x2') || '0');
          var y2 = parseFloat(line.getAttribute('y2') || '0');
          var p1 = getSvgPointToViewport(cb.svg, x1, y1);
          var p2 = getSvgPointToViewport(cb.svg, x2, y2);
          var leftPt = p1.x <= p2.x ? p1 : p2;
          var rightPt = p1.x <= p2.x ? p2 : p1;

          var bestL = -1;
          var bestLDist = 1e9;
          for (var li = 0; li < leftRects.length; li++) {
            var lr = leftRects[li];
            var cy = lr.top + lr.height / 2;
            var dL = Math.abs(leftPt.y - cy) + Math.abs(leftPt.x - lr.right) * 0.25;
            if (dL < bestLDist) {
              bestLDist = dL;
              bestL = li;
            }
          }

          var bestR = -1;
          var bestRDist = 1e9;
          for (var ri = 0; ri < rightRects.length; ri++) {
            var rr = rightRects[ri];
            var rcy = rr.top + rr.height / 2;
            var dR = Math.abs(rightPt.y - rcy) + Math.abs(rightPt.x - rr.left) * 0.25;
            if (dR < bestRDist) {
              bestRDist = dR;
              bestR = ri;
            }
          }

          if (bestL >= 0 && bestR >= 0 && !seenLeft[bestL]) {
            seenLeft[bestL] = true;
            var strokeAttr =
              (line.getAttribute('stroke') || '') +
              ' ' +
              (line.style && line.style.stroke ? line.style.stroke : '') +
              ' ' +
              (line.getAttribute('class') || '');
            var lCls = (cb.leftBtns[bestL].className || '').toLowerCase();
            var ok = false;
            if (isGreenColorStr(strokeAttr)) ok = true;
            else if (isRedColorStr(strokeAttr)) ok = false;
            else if (/\b(ok|correct|right|is-ok|is-right|matched-ok|border-emerald-|bg-emerald-|border-green-|bg-green-)\b/.test(lCls)) ok = true;
            pairs.push({ l: bestL, r: bestR, ok: ok });
          }
        }
      }

      if (pairs.length === 0) {
        // Fallback: inspect left node classes if no SVG lines are present
        for (var k = 0; k < cb.leftBtns.length; k++) {
          var cls = (cb.leftBtns[k].className || '').toLowerCase();
          if (/\b(ok|correct|right|is-ok|is-right|border-emerald-|bg-emerald-|border-green-)\b/.test(cls)) {
            pairs.push({ l: k, r: -1, ok: true });
          } else if (/\b(er|err|bad|wrong|is-bad|is-wrong|border-rose-|bg-rose-|border-red-)\b/.test(cls)) {
            pairs.push({ l: k, r: -1, ok: false });
          }
        }
      }

      if (!pairs.length) return '';
      try {
        return JSON.stringify(pairs).slice(0, 1500);
      } catch (e) {
        return '';
      }
    }

    function hasInteractiveProtectedDescendant(el) {
      if (!el || !el.querySelector) return false;
      if (
        el.querySelector(
          'button[data-do], button[data-eo], button[data-single-opt], .kp1lz-opt, .opt, .opt-btn, .ex-opt, .choice-btn, .option-btn, .ans-btn, .quiz-opt, .sf-btn, .duel-opt, .pill-opt, .mc-opt, .zhaw-sq-opt, textarea, input[type="text"], #lboard, #conn-board, #match-board, .conn-board, [data-ll], [data-cl], .connect-item, .zhaw-task-nav-bar, #zhaw-duel-curtain'
        )
      ) {
        return true;
      }
      var btns = el.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        if (isOptionButtonLike(btns[i], true)) return true;
      }
      return false;
    }

    function tagDuelSpoilersInDom() {
      if (!(pendingSubmissionLock || roundSubmitted) || roundRevealed) return;
      isMutatingDuelUi = true;
      try {
        // 1. Tag Tailwind / generic feedback & explanation wrappers (e.g. AMDPdle animate-fade, bg-emerald-50/rose-50/amber-50, Gegenüberstellung, Anpassen)
        var candidates = document.querySelectorAll(
          '.animate-fade, .bg-emerald-50, .bg-rose-50, .bg-red-50, .bg-amber-50, .bg-green-50, .border-emerald-200, .border-emerald-300, .border-rose-200, .border-rose-300, .border-amber-200, .border-amber-300, .status-btn-group, .fb-ok, .fb-warn, .fb-err, .fb-bad, .result, .solution, .musterloesung, [data-dcovr], [data-fto], [data-ov], [data-fo]'
        );
        for (var i = 0; i < candidates.length; i++) {
          var node = candidates[i];
          if (!node || node === document.body || node === document.documentElement) continue;
          if (node.closest('#zhaw-duel-curtain, header, nav, .zhaw-task-nav-bar')) continue;
          if (node.tagName === 'BUTTON' && isOptionButtonLike(node, true)) continue;
          if (isConnectNodeLike(node)) continue;
          if (hasInteractiveProtectedDescendant(node)) continue;
          // Walk up to an immediate wrapper div if it is a pure feedback container without protected descendants
          var target = node;
          if (
            node.hasAttribute('data-dcovr') ||
            node.hasAttribute('data-fto') ||
            node.hasAttribute('data-ov') ||
            node.hasAttribute('data-fo') ||
            node.classList.contains('status-btn-group')
          ) {
            var p = node.parentElement;
            if (p && p !== document.body && !hasInteractiveProtectedDescendant(p)) {
              target = p;
              var gp = p.parentElement;
              if (gp && gp !== document.body && !hasInteractiveProtectedDescendant(gp) && /\b(bet|mt-|space-y-|p-4|p-3|card|fb)\b/.test(gp.className || '')) {
                target = gp;
              }
            }
          }
          target.setAttribute('data-zhaw-duel-spoiler', '1');
        }

        // 2. Tag any visible Next button so player cannot see/click it while waiting
        var allBtns = document.querySelectorAll('button');
        for (var b = 0; b < allBtns.length; b++) {
          var btn = allBtns[b];
          if (btn.closest('#zhaw-duel-curtain, .zhaw-task-nav-bar')) continue;
          if (isNextButtonLike(btn) || detectSelfRatingOverride(btn)) {
            btn.setAttribute('data-zhaw-duel-spoiler', '1');
          }
        }

        // 3. Tag any remaining visible solution / comparison / self-rating blocks by text signature
        var blocks = document.querySelectorAll('div, section, article');
        for (var k = 0; k < blocks.length; k++) {
          var blk = blocks[k];
          if (blk.children && blk.children.length > 10) continue;
          if (blk.getAttribute('data-zhaw-duel-spoiler') === '1') continue;
          if (blk.closest('[data-zhaw-duel-spoiler="1"], #zhaw-duel-curtain, header, nav, .zhaw-task-nav-bar')) continue;
          if (hasInteractiveProtectedDescendant(blk)) continue;
          var txt = cleanLabel(blk.textContent, 160);
          if (!txt || txt.length < 6) continue;
          if (
            /^(✅|❌|⚠️|✓|✕)?\s*(richtig abgegrenzt|nicht ganz|falsch abgegrenzt|korrekte antwort|richtige antwort|musterlösung|gegenüberstellung|offizielle amdp-definition|automatische einstufung|auswertung:|anpassen:|warum die alternativen nicht passen|so bewertet)/i.test(txt)
          ) {
            blk.setAttribute('data-zhaw-duel-spoiler', '1');
          }
        }
      } catch (e) {}
      isMutatingDuelUi = false;
    }

    function clearDuelSpoilersInDom() {
      isMutatingDuelUi = true;
      try {
        var tagged = document.querySelectorAll('[data-zhaw-duel-spoiler]');
        for (var i = 0; i < tagged.length; i++) {
          tagged[i].removeAttribute('data-zhaw-duel-spoiler');
        }
      } catch (e) {}
      isMutatingDuelUi = false;
    }

    function clearDuelPickMarkersAndOverlays() {
      isMutatingDuelUi = true;
      try {
        var attrs = ['data-zhaw-duel-picked', 'data-zhaw-duel-state', 'data-zhaw-duel-ft-input', 'data-zhaw-duel-row', 'data-zhaw-duel-btn', 'data-zhaw-duel-sel'];
        for (var a = 0; a < attrs.length; a++) {
          var els = document.querySelectorAll('[' + attrs[a] + ']');
          for (var i = 0; i < els.length; i++) els[i].removeAttribute(attrs[a]);
        }
        var overlays = document.querySelectorAll(
          '.zhaw-duel-pick-overlay, .zhaw-duel-multi-badges, .zhaw-duel-cloze-badge, .zhaw-duel-ft-panel, .zhaw-duel-inline-summary, .zhaw-duel-svg-other'
        );
        for (var j = 0; j < overlays.length; j++) {
          if (overlays[j].parentNode) overlays[j].parentNode.removeChild(overlays[j]);
        }
      } catch (e) {}
      isMutatingDuelUi = false;
    }

    function reapplyPickedHighlight() {
      if (!(pendingSubmissionLock || roundSubmitted) || roundRevealed) return;
      isMutatingDuelUi = true;
      try {
        // Re-apply neutral blue pick marker on Kprim rows while waiting
        if (Array.isArray(preSubmitKprimPicks) && preSubmitKprimPicks.length > 0) {
          var kRows = findVisibleKprimRows();
          for (var r = 0; r < kRows.length; r++) {
            var pair = getKprimRowButtons(kRows[r]);
            var pv = preSubmitKprimPicks[r];
            if (pair.trueBtn) {
              if (pv === 1) pair.trueBtn.setAttribute('data-zhaw-duel-picked', '1');
              else pair.trueBtn.removeAttribute('data-zhaw-duel-picked');
            }
            if (pair.falseBtn) {
              if (pv === 0) pair.falseBtn.setAttribute('data-zhaw-duel-picked', '1');
              else pair.falseBtn.removeAttribute('data-zhaw-duel-picked');
            }
          }
        }

        if (capturedOptionIndex < 0 && !capturedSummary) {
          isMutatingDuelUi = false;
          return;
        }
        var opts = getVisibleOptionButtons();
        if (!opts.length) {
          isMutatingDuelUi = false;
          return;
        }
        var targetBtn = null;
        var normTarget = normalizeMatchText(capturedSummary);
        if (normTarget) {
          for (var i = 0; i < opts.length; i++) {
            var cand = normalizeMatchText(extractCleanOptionText(opts[i]));
            if (cand && (cand === normTarget || cand.indexOf(normTarget) === 0 || normTarget.indexOf(cand) === 0)) {
              targetBtn = opts[i];
              break;
            }
          }
        }
        if (!targetBtn && capturedOptionIndex >= 0 && capturedOptionIndex < opts.length) {
          targetBtn = opts[capturedOptionIndex];
        }
        for (var k = 0; k < opts.length; k++) {
          if (opts[k] === targetBtn) {
            opts[k].setAttribute('data-zhaw-duel-picked', '1');
          } else {
            opts[k].removeAttribute('data-zhaw-duel-picked');
          }
        }
      } catch (e) {}
      isMutatingDuelUi = false;
    }

    function formatDuelNameList(subs) {
      if (!Array.isArray(subs) || subs.length === 0) return '';
      var others = [];
      var hasMe = false;
      for (var i = 0; i < subs.length; i++) {
        var s = subs[i];
        if (!s) continue;
        if (s.isMe) hasMe = true;
        else others.push(String(s.displayName || 'Spieler:in'));
      }
      var names = others.slice();
      if (hasMe) names.push('Du');
      if (names.length <= 1) return names[0] || '';
      if (names.length === 2) return names[0] + ' & ' + names[1];
      return names.slice(0, -1).join(', ') + ' & ' + names[names.length - 1];
    }

    function makeSimpleBadge(text, cls, inlineCloze) {
      var el = document.createElement('span');
      el.className = (inlineCloze ? 'zhaw-duel-cloze-badge ' : 'zhaw-duel-pick-chip ') + cls;
      el.textContent = text;
      return el;
    }

    function makePlayerChip(item, overrideVerdict) {
      var v = overrideVerdict || item.verdict || 'wrong';
      var chip = document.createElement('span');
      var verdictCls =
        v === 'correct'
          ? 'is-correct'
          : v === 'partial'
          ? (item.isMe ? 'is-partial-me' : 'is-partial-other')
          : (item.isMe ? 'is-wrong-me' : 'is-wrong-other');
      var iconTxt = v === 'correct' ? '✓' : v === 'partial' ? '◐' : '✕';
      var baseName = String(item.displayName || 'Spieler:in');
      var labelName = item.isMe ? baseName + ' (Du)' : baseName;
      chip.className = 'zhaw-duel-pick-chip ' + (item.isMe ? 'is-me ' : 'is-other ') + verdictCls;
      chip.textContent = labelName + ' ' + iconTxt;
      return chip;
    }

    function isNativeCorrectOptionButton(btn) {
      if (!btn) return false;
      var cls = (btn.className || '').toLowerCase();
      if (
        /\b(is-right|is-missed|ok|correct|right|is-ok|ans-ok)\b/.test(cls) ||
        cls.indexOf('border-emerald-') !== -1 ||
        cls.indexOf('bg-emerald-') !== -1 ||
        cls.indexOf('border-green-') !== -1 ||
        cls.indexOf('bg-green-') !== -1
      ) {
        return true;
      }
      return false;
    }

    function renderDuelOptionOverlays(submissions) {
      if (!Array.isArray(submissions) || submissions.length === 0) return 0;
      var opts = getVisibleOptionButtons();
      if (!opts.length) return 0;

      var optNormTexts = opts.map(function (btn) {
        return normalizeMatchText(extractCleanOptionText(btn));
      });

      var buckets = new Array(opts.length);
      var matchedCount = 0;

      for (var s = 0; s < submissions.length; s++) {
        var sub = submissions[s];
        if (!sub) continue;
        var matchIdx = -1;
        var subNorm = normalizeMatchText(sub.answerSummary);

        if (subNorm) {
          for (var i = 0; i < optNormTexts.length; i++) {
            var optTxt = optNormTexts[i];
            if (!optTxt) continue;
            if (optTxt === subNorm) {
              matchIdx = i;
              break;
            }
          }
          if (matchIdx === -1) {
            for (var j = 0; j < optNormTexts.length; j++) {
              var optTxt2 = optNormTexts[j];
              if (!optTxt2) continue;
              if (optTxt2.indexOf(subNorm) === 0 || subNorm.indexOf(optTxt2) === 0) {
                matchIdx = j;
                break;
              }
            }
          }
        }

        if (
          matchIdx === -1 &&
          typeof sub.optionIndex === 'number' &&
          sub.optionIndex >= 0 &&
          sub.optionIndex < opts.length
        ) {
          matchIdx = sub.optionIndex;
        }

        if (matchIdx >= 0) {
          matchedCount++;
          if (!buckets[matchIdx]) buckets[matchIdx] = [];
          buckets[matchIdx].push(sub);
        }
      }

      if (matchedCount === 0) return 0;

      for (var bIdx = 0; bIdx < opts.length; bIdx++) {
        var btn = opts[bIdx];
        var group = buckets[bIdx] || [];
        var hasCorrectSub = false;
        var hasMyWrong = false;
        var hasOtherWrong = false;
        var hasMyPartial = false;
        var hasOtherPartial = false;

        for (var g = 0; g < group.length; g++) {
          var subItem = group[g];
          if (subItem.verdict === 'correct') {
            hasCorrectSub = true;
          } else if (subItem.verdict === 'partial') {
            if (subItem.isMe) hasMyPartial = true;
            else hasOtherPartial = true;
          } else {
            if (subItem.isMe) hasMyWrong = true;
            else hasOtherWrong = true;
          }
        }

        var isCorrectOpt = hasCorrectSub || isNativeCorrectOptionButton(btn);
        if (isCorrectOpt) {
          btn.setAttribute('data-zhaw-duel-state', 'correct');
        } else if (hasMyWrong) {
          btn.setAttribute('data-zhaw-duel-state', 'wrong-me');
        } else if (hasMyPartial) {
          btn.setAttribute('data-zhaw-duel-state', 'partial-me');
        } else if (hasOtherWrong) {
          btn.setAttribute('data-zhaw-duel-state', 'wrong-other');
        } else if (hasOtherPartial) {
          btn.setAttribute('data-zhaw-duel-state', 'partial-other');
        } else {
          btn.setAttribute('data-zhaw-duel-state', 'unpicked');
        }

        if (group.length > 0) {
          var row = document.createElement('div');
          row.className = 'zhaw-duel-pick-overlay';
          // Put my chip first for quick scannability
          var sorted = group.slice().sort(function (a, b) {
            return (b.isMe ? 1 : 0) - (a.isMe ? 1 : 0);
          });
          for (var p = 0; p < sorted.length; p++) {
            row.appendChild(makePlayerChip(sorted[p], isCorrectOpt ? 'correct' : sorted[p].verdict));
          }
          btn.appendChild(row);
        }
      }

      return matchedCount;
    }

    function renderDuelConnectOverlays(submissions) {
      var cb = findVisibleConnectBoard();
      if (!cb) return 0;

      var parsedSubs = [];
      for (var s = 0; s < submissions.length; s++) {
        var sub = submissions[s];
        if (!sub) continue;
        var pairs = null;
        if (typeof sub.detailJson === 'string' && sub.detailJson) {
          try {
            var arr = JSON.parse(sub.detailJson);
            if (Array.isArray(arr) && arr.length > 0) pairs = arr;
          } catch (e) {}
        }
        parsedSubs.push({ sub: sub, pairs: pairs });
      }

      var hasAnyPairs = parsedSubs.some(function (x) { return Boolean(x.pairs && x.pairs.length); });
      if (!hasAnyPairs) {
        return 0;
      }

      var showNames = submissions.length > 2;

      // Apply 2-layer Kachel + Einordnung logic to every connection row
      for (var li = 0; li < cb.leftBtns.length; li++) {
        var node = cb.leftBtns[li];
        var myPair = null;
        var rightSubs = [];
        var wrongOtherSubs = [];

        for (var p = 0; p < parsedSubs.length; p++) {
          var entry = parsedSubs[p];
          if (!entry.pairs) continue;
          var found = null;
          for (var q = 0; q < entry.pairs.length; q++) {
            if (entry.pairs[q] && entry.pairs[q].l === li) {
              found = entry.pairs[q];
              break;
            }
          }
          if (!found) continue;
          if (entry.sub.isMe) {
            myPair = found;
          }
          if (found.ok) {
            rightSubs.push(entry.sub);
          } else if (!entry.sub.isMe) {
            wrongOtherSubs.push(entry.sub);
          }
        }

        var myOk = myPair ? Boolean(myPair.ok) : true;
        node.setAttribute('data-zhaw-duel-row', myOk ? 'me-ok' : 'me-err');

        var row = document.createElement('div');
        row.className = 'zhaw-duel-multi-badges';

        if (showNames) {
          if (rightSubs.length > 0) {
            row.appendChild(makeSimpleBadge('✓ ' + formatDuelNameList(rightSubs), 'is-correct', false));
          }
          if (!myOk) {
            row.appendChild(makeSimpleBadge('✕ Du', 'is-wrong-me', false));
          }
          if (wrongOtherSubs.length > 0) {
            row.appendChild(makeSimpleBadge('✕ ' + formatDuelNameList(wrongOtherSubs), 'is-wrong-other', false));
          }
        } else {
          if (myOk && wrongOtherSubs.length > 0) {
            row.appendChild(makeSimpleBadge('✕ ' + String(wrongOtherSubs[0].displayName || 'Andere'), 'is-wrong-other', false));
          } else if (!myOk && rightSubs.length > 0) {
            row.appendChild(makeSimpleBadge('✓ ' + String(rightSubs[0].displayName || 'Andere'), 'is-correct', false));
          } else if (!myOk && rightSubs.length === 0) {
            row.appendChild(makeSimpleBadge('✕ Beide falsch', 'is-wrong-me', false));
          }
        }

        if (row.childNodes.length > 0) {
          node.appendChild(row);
        }
      }

      // Draw other players' wrong SVG lines in dashed yellow so differences are instantly visible
      if (cb.svg) {
        for (var p2 = 0; p2 < parsedSubs.length; p2++) {
          var e2 = parsedSubs[p2];
          if (!e2.pairs || e2.sub.isMe) continue;
          for (var q2 = 0; q2 < e2.pairs.length; q2++) {
            var pr = e2.pairs[q2];
            if (!pr || pr.ok) continue;
            if (pr.l < 0 || pr.l >= cb.leftBtns.length || pr.r < 0 || pr.r >= cb.rightBtns.length) continue;
            var lRect = cb.leftBtns[pr.l].getBoundingClientRect();
            var rRect = cb.rightBtns[pr.r].getBoundingClientRect();
            var sp1 = getViewportToSvgPoint(cb.svg, lRect.right, lRect.top + lRect.height / 2);
            var sp2 = getViewportToSvgPoint(cb.svg, rRect.left, rRect.top + rRect.height / 2);
            var svgLine = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            svgLine.setAttribute('class', 'zhaw-duel-svg-other');
            svgLine.setAttribute('x1', String(Math.round(sp1.x * 10) / 10));
            svgLine.setAttribute('y1', String(Math.round(sp1.y * 10) / 10));
            svgLine.setAttribute('x2', String(Math.round(sp2.x * 10) / 10));
            svgLine.setAttribute('y2', String(Math.round(sp2.y * 10) / 10));
            svgLine.setAttribute('stroke', '#eab308');
            svgLine.setAttribute('stroke-width', '2.5');
            svgLine.setAttribute('stroke-dasharray', '6,4');
            svgLine.setAttribute('stroke-linecap', 'round');
            svgLine.setAttribute('opacity', '0.92');
            cb.svg.appendChild(svgLine);
          }
        }
      }

      return parsedSubs.length;
    }

    function appendMultiRowBadges(container, myOk, rightSubs, wrongOtherEntries, showNames, inlineCloze) {
      var target = container;
      if (!target) return;

      function add(text, cls) {
        target.appendChild(makeSimpleBadge(text, cls, inlineCloze));
      }

      if (showNames) {
        if (rightSubs.length > 0) {
          add('✓ ' + formatDuelNameList(rightSubs), 'is-correct');
        }
        if (!myOk) {
          add('✕ Du', 'is-wrong-me');
        }
        if (wrongOtherEntries.length > 0) {
          var wrongSubs = wrongOtherEntries.map(function (e) { return e.sub; });
          var distinctPicks = [];
          for (var w = 0; w < wrongOtherEntries.length; w++) {
            var pk = wrongOtherEntries[w].pick;
            if (pk && distinctPicks.indexOf(pk) === -1) distinctPicks.push(pk);
          }
          if (wrongOtherEntries.length === 1 && wrongOtherEntries[0].pick) {
            add('✕ ' + String(wrongOtherEntries[0].sub.displayName || 'Andere') + ': ' + wrongOtherEntries[0].pick, 'is-wrong-other');
          } else {
            add('✕ ' + formatDuelNameList(wrongSubs), 'is-wrong-other');
          }
        }
        return;
      }

      // 2-player concise 2-layer logic
      if (myOk && wrongOtherEntries.length === 0) {
        // Both right -> pure green tile, zero extra clutter
        return;
      }
      if (myOk && wrongOtherEntries.length > 0) {
        // Me right, other wrong -> Green tile + Yellow badge
        var wPick = wrongOtherEntries[0].pick;
        add(wPick ? '✕ ' + wPick : '✕ Andere falsch', 'is-wrong-other');
        return;
      }
      if (!myOk && rightSubs.length > 0) {
        // Me wrong, other right -> Red tile + Green badge
        add('✓ ' + String(rightSubs[0].displayName || 'Andere') + ' richtig', 'is-correct');
        return;
      }
      // Both wrong -> Red tile + Red badge (no green!)
      var oPick = wrongOtherEntries.length > 0 ? wrongOtherEntries[0].pick : '';
      add(oPick ? '✕ Beide falsch (' + oPick + ')' : '✕ Beide falsch', 'is-wrong-me');
    }

    function renderDuelMultiItemOverlays(submissions) {
      if (!Array.isArray(submissions) || submissions.length === 0) return 0;

      var parsed = [];
      var multiType = '';
      for (var s = 0; s < submissions.length; s++) {
        var sub = submissions[s];
        if (!sub || typeof sub.detailJson !== 'string' || !sub.detailJson) continue;
        try {
          var obj = JSON.parse(sub.detailJson);
          if (obj && !Array.isArray(obj) && typeof obj.t === 'string' && Array.isArray(obj.items)) {
            if (!multiType) multiType = obj.t;
            parsed.push({ sub: sub, items: obj.items });
          }
        } catch (e) {}
      }
      if (!multiType || parsed.length === 0) return 0;

      var showNames = submissions.length > 2;

      // ---- 1. KPRIM ----
      if (multiType === 'kprim') {
        var kRows = findVisibleKprimRows();
        if (!kRows.length) return 0;

        for (var i = 0; i < kRows.length; i++) {
          var row = kRows[i];
          var myItem = null;
          var rightSubs = [];
          var wrongOtherSubs = [];

          for (var p = 0; p < parsed.length; p++) {
            var it = parsed[p].items[i];
            if (!it) continue;
            if (parsed[p].sub.isMe) myItem = it;
            if (it.o) rightSubs.push(parsed[p].sub);
            else if (!parsed[p].sub.isMe) wrongOtherSubs.push(parsed[p].sub);
          }

          var rCls = (row.className || '').toLowerCase();
          var myOk = myItem ? Boolean(myItem.o) : /\b(is-ok|ok|kp-ok|correct)\b/.test(rCls);

          // Layer 1: Whole tile (Green = I'm right, Red = I'm wrong)
          row.setAttribute('data-zhaw-duel-row', myOk ? 'me-ok' : 'me-err');

          // Layer 2: Buttons (Richtig / Falsch)
          var pair = getKprimRowButtons(row);
          if (pair.trueBtn && pair.falseBtn) {
            var corrBtn = null;
            var wrongBtn = null;
            if (pair.trueBtn.classList.contains('ans-ok')) {
              corrBtn = pair.trueBtn;
              wrongBtn = pair.falseBtn;
            } else if (pair.falseBtn.classList.contains('ans-ok')) {
              corrBtn = pair.falseBtn;
              wrongBtn = pair.trueBtn;
            } else if (myItem) {
              var pickedTrue = myItem.p === 1;
              if (myOk) {
                corrBtn = pickedTrue ? pair.trueBtn : pair.falseBtn;
                wrongBtn = pickedTrue ? pair.falseBtn : pair.trueBtn;
              } else {
                wrongBtn = pickedTrue ? pair.trueBtn : pair.falseBtn;
                corrBtn = pickedTrue ? pair.falseBtn : pair.trueBtn;
              }
            }

            if (corrBtn && wrongBtn) {
              // Correct button: GREEN if >=1 player got it right; NEUTRAL WHITE if BOTH/ALL got it wrong!
              corrBtn.setAttribute('data-zhaw-duel-btn', rightSubs.length > 0 ? 'correct' : 'correct-none');
              // Wrong button: RED if I picked it; YELLOW if I was right & other(s) picked it; NEUTRAL if nobody picked it!
              if (!myOk) {
                wrongBtn.setAttribute('data-zhaw-duel-btn', 'wrong-me');
              } else if (wrongOtherSubs.length > 0) {
                wrongBtn.setAttribute('data-zhaw-duel-btn', 'wrong-other');
              } else {
                wrongBtn.setAttribute('data-zhaw-duel-btn', 'neutral');
              }
            }
          }

          // For > 2 players: label each color group clearly with names ('Person Y & Du' in green, 'Person X' in yellow, 'Du' in red)
          if (showNames) {
            var badges = document.createElement('div');
            badges.className = 'zhaw-duel-multi-badges is-right';
            if (rightSubs.length > 0) {
              badges.appendChild(makeSimpleBadge('✓ ' + formatDuelNameList(rightSubs), 'is-correct', false));
            }
            if (!myOk) {
              badges.appendChild(makeSimpleBadge('✕ Du', 'is-wrong-me', false));
            }
            if (wrongOtherSubs.length > 0) {
              badges.appendChild(makeSimpleBadge('✕ ' + formatDuelNameList(wrongOtherSubs), 'is-wrong-other', false));
            }
            var topBar = row.querySelector('.kp1lz-kprim-top');
            if (topBar && topBar.parentNode) {
              topBar.parentNode.insertBefore(badges, topBar.nextSibling);
            } else {
              row.appendChild(badges);
            }
          }
        }
        return kRows.length;
      }

      // ---- 2. DROPDOWN MATCH (.kp1lz-match-row, .ex-match-row) ----
      if (multiType === 'match') {
        var mRows = findVisibleMatchRows();
        if (!mRows.length) return 0;

        for (var m = 0; m < mRows.length; m++) {
          var mRow = mRows[m];
          var sel = mRow.querySelector('select');
          var rowKey = (sel && (sel.getAttribute('data-match-row') || sel.getAttribute('data-msel'))) || String(m);

          var mMyItem = null;
          var mRightSubs = [];
          var mWrongOther = [];
          for (var mp = 0; mp < parsed.length; mp++) {
            var foundM = null;
            for (var mq = 0; mq < parsed[mp].items.length; mq++) {
              if (String(parsed[mp].items[mq].k) === String(rowKey)) {
                foundM = parsed[mp].items[mq];
                break;
              }
            }
            if (!foundM) foundM = parsed[mp].items[m];
            if (!foundM) continue;
            if (parsed[mp].sub.isMe) mMyItem = foundM;
            if (foundM.o) mRightSubs.push(parsed[mp].sub);
            else if (!parsed[mp].sub.isMe) mWrongOther.push({ sub: parsed[mp].sub, pick: foundM.p || '' });
          }

          var mrCls = (mRow.className || '').toLowerCase();
          var mMyOk = mMyItem ? Boolean(mMyItem.o) : /\b(is-ok|ok|correct)\b/.test(mrCls);

          mRow.setAttribute('data-zhaw-duel-row', mMyOk ? 'me-ok' : 'me-err');
          if (sel) sel.setAttribute('data-zhaw-duel-sel', mMyOk ? 'correct' : 'wrong-me');

          var mBadges = document.createElement('div');
          mBadges.className = 'zhaw-duel-multi-badges';
          appendMultiRowBadges(mBadges, mMyOk, mRightSubs, mWrongOther, showNames, false);
          if (mBadges.childNodes.length > 0) {
            var mRightWrap = mRow.querySelector('.kp1lz-match-right') || (sel ? sel.parentElement : mRow);
            if (mRightWrap) mRightWrap.appendChild(mBadges);
          }
        }
        return mRows.length;
      }

      // ---- 3. DROPDOWN CLOZE (select.ex-cloze-sel) ----
      if (multiType === 'dcloze') {
        var dSels = findVisibleDropdownClozeSelects();
        if (!dSels.length) return 0;

        for (var d = 0; d < dSels.length; d++) {
          var ds = dSels[d];
          var dKey = ds.getAttribute('data-csel') || String(d);
          var dMyItem = null;
          var dRightSubs = [];
          var dWrongOther = [];
          for (var dp = 0; dp < parsed.length; dp++) {
            var foundD = null;
            for (var dq = 0; dq < parsed[dp].items.length; dq++) {
              if (String(parsed[dp].items[dq].k) === String(dKey)) {
                foundD = parsed[dp].items[dq];
                break;
              }
            }
            if (!foundD) foundD = parsed[dp].items[d];
            if (!foundD) continue;
            if (parsed[dp].sub.isMe) dMyItem = foundD;
            if (foundD.o) dRightSubs.push(parsed[dp].sub);
            else if (!parsed[dp].sub.isMe) dWrongOther.push({ sub: parsed[dp].sub, pick: foundD.p || '' });
          }

          var dMyOk = dMyItem ? Boolean(dMyItem.o) : ds.classList.contains('ok');
          ds.setAttribute('data-zhaw-duel-sel', dMyOk ? 'correct' : 'wrong-me');

          var dFrag = document.createDocumentFragment();
          appendMultiRowBadges(dFrag, dMyOk, dRightSubs, dWrongOther, showNames, true);
          if (dFrag.childNodes.length > 0 && ds.parentNode) {
            ds.parentNode.insertBefore(dFrag, ds.nextSibling);
          }
        }
        return dSels.length;
      }

      // ---- 4. TEXT CLOZE (window.zhawCloze) ----
      if (multiType === 'cloze') {
        var cSpans = findVisibleClozeResultSpans();
        if (!cSpans.length) return 0;

        for (var c = 0; c < cSpans.length; c++) {
          var sp = cSpans[c];
          var cMyItem = null;
          var cRightSubs = [];
          var cWrongOther = [];
          for (var cp = 0; cp < parsed.length; cp++) {
            var cit = parsed[cp].items[c];
            if (!cit) continue;
            if (parsed[cp].sub.isMe) cMyItem = cit;
            if (cit.o) cRightSubs.push(parsed[cp].sub);
            else if (!parsed[cp].sub.isMe) cWrongOther.push({ sub: parsed[cp].sub, pick: cit.p || '' });
          }
          var cMyOk = cMyItem ? Boolean(cMyItem.o) : sp.classList.contains('zhaw-cloze-ok');
          var cFrag = document.createDocumentFragment();
          appendMultiRowBadges(cFrag, cMyOk, cRightSubs, cWrongOther, showNames, true);
          if (cFrag.childNodes.length > 0 && sp.parentNode) {
            sp.parentNode.insertBefore(cFrag, sp.nextSibling);
          }
        }
        return cSpans.length;
      }

      // ---- 5. SORT / CATEGORY ASSIGNMENT CARDS ----
      if (multiType === 'sort') {
        var sCards = findVisibleEvaluatedSortCards();
        if (!sCards.length) return 0;

        for (var sc = 0; sc < sCards.length; sc++) {
          var card = sCards[sc];
          var cKey = getSortCardKey(card);
          var sMyItem = null;
          var sRightSubs = [];
          var sWrongOther = [];
          for (var sp2 = 0; sp2 < parsed.length; sp2++) {
            var foundS = null;
            for (var sq = 0; sq < parsed[sp2].items.length; sq++) {
              if (parsed[sp2].items[sq].k === cKey) {
                foundS = parsed[sp2].items[sq];
                break;
              }
            }
            if (!foundS) continue;
            if (parsed[sp2].sub.isMe) sMyItem = foundS;
            if (foundS.o) sRightSubs.push(parsed[sp2].sub);
            else if (!parsed[sp2].sub.isMe) sWrongOther.push({ sub: parsed[sp2].sub, pick: foundS.p || '' });
          }
          var scCls = (card.className || '').toLowerCase();
          var sMyOk = sMyItem ? Boolean(sMyItem.o) : /\b(ok|correct|is-ok|border-emerald-)\b/.test(scCls);
          card.setAttribute('data-zhaw-duel-row', sMyOk ? 'me-ok' : 'me-err');

          var sBadges = document.createElement('div');
          sBadges.className = 'zhaw-duel-multi-badges';
          appendMultiRowBadges(sBadges, sMyOk, sRightSubs, sWrongOther, showNames, false);
          if (sBadges.childNodes.length > 0) {
            card.appendChild(sBadges);
          }
        }
        return sCards.length;
      }

      return 0;
    }

    function getDuelStateClassForSub(sub) {
      if (!sub) return 'is-wrong-other';
      if (sub.verdict === 'correct') return 'is-correct';
      if (sub.verdict === 'partial') return sub.isMe ? 'is-partial-me' : 'is-partial-other';
      return sub.isMe ? 'is-wrong-me' : 'is-wrong-other';
    }

    function renderDuelFreetextOverlays(submissions) {
      var isFreetextRound =
        capturedAnswerKind === 'freetext' ||
        submissions.some(function (s) { return s && s.answerKind === 'freetext'; });
      var ftInput = findVisibleFreetextInput();
      if (!isFreetextRound && !ftInput) return 0;

      var mySub = null;
      var otherSubs = [];
      for (var i = 0; i < submissions.length; i++) {
        var sub = submissions[i];
        if (!sub) continue;
        if (sub.isMe) mySub = sub;
        else otherSubs.push(sub);
      }

      if (ftInput && mySub) {
        var inputState =
          mySub.verdict === 'correct'
            ? 'correct'
            : mySub.verdict === 'partial'
            ? 'partial-me'
            : 'wrong-me';
        ftInput.setAttribute('data-zhaw-duel-ft-input', inputState);
      }

      var panel = document.createElement('div');
      panel.className = 'zhaw-duel-ft-panel';
      panel.setAttribute('data-zhaw-duel-ft-panel', '1');

      function appendFtCard(sub, compact) {
        var card = document.createElement('div');
        card.className = 'zhaw-duel-ft-card ' + getDuelStateClassForSub(sub);

        var head = document.createElement('div');
        head.className = 'zhaw-duel-ft-head';

        var nameEl = document.createElement('span');
        nameEl.className = 'zhaw-duel-ft-name';
        nameEl.textContent = sub.isMe
          ? String(sub.displayName || 'Du') + ' (Du)'
          : String(sub.displayName || 'Spieler:in');

        head.appendChild(nameEl);
        head.appendChild(makePlayerChip(sub, sub.verdict));
        card.appendChild(head);

        if (!compact) {
          var body = document.createElement('div');
          body.className = 'zhaw-duel-ft-body';
          body.textContent = String(sub.answerSummary || '(Keine Eingabe)');
          card.appendChild(body);
        }

        panel.appendChild(card);
      }

      if (mySub) {
        // If native textarea is still visible with my text inside, show a compact colored status header for me
        // (or full card if the module hid/cleared the native textarea)
        var inputHasText = Boolean(ftInput && cleanLabel(ftInput.value, 20));
        appendFtCard(mySub, inputHasText);
      }

      for (var o = 0; o < otherSubs.length; o++) {
        appendFtCard(otherSubs[o], false);
      }

      // Mount directly below the native input (or its direct action wrapper)
      var anchor = null;
      if (ftInput && ftInput.parentElement) {
        anchor = ftInput;
        var parentEl = ftInput.parentElement;
        if (parentEl && (parentEl.classList.contains('flex') || parentEl.classList.contains('input-row') || parentEl.classList.contains('row'))) {
          anchor = parentEl;
        }
      } else {
        anchor =
          document.querySelector('.kp1lz-feedback, .fb-box, .fb, .fb-ok, .fb-warn, .fb-err, .fb-bad, .feedback, .ex-fb, .result-box, .zcf-panel, .animate-fade') ||
          document.querySelector('main, #app, .card, .wrap');
      }

      if (anchor && anchor.parentNode) {
        if (ftInput) {
          anchor.parentNode.insertBefore(panel, anchor.nextSibling);
        } else {
          anchor.parentNode.insertBefore(panel, anchor);
        }
        return submissions.length;
      }

      return 0;
    }

    function renderDuelInlineSummary(submissions) {
      if (!Array.isArray(submissions) || !submissions.length) return 0;
      var target =
        document.querySelector('.kp1lz-feedback, .fb-box, .fb, .fb-ok, .fb-warn, .fb-err, .fb-bad, .feedback, .ex-fb, .result-box, .zcf-panel, .animate-fade') ||
        document.querySelector('#lboard, #conn-board, #match-board, .conn-board, main, #app, .card');
      if (!target || !target.parentNode) return 0;

      var wrap = document.createElement('div');
      wrap.className = 'zhaw-duel-inline-summary';
      var lbl = document.createElement('span');
      lbl.className = 'zhaw-duel-inline-summary-lbl';
      lbl.textContent = 'Duell-Auswertung:';
      wrap.appendChild(lbl);

      var sorted = submissions.slice().sort(function (a, b) {
        return (b.isMe ? 1 : 0) - (a.isMe ? 1 : 0);
      });
      for (var i = 0; i < sorted.length; i++) {
        wrap.appendChild(makePlayerChip(sorted[i], sorted[i].verdict));
      }

      target.parentNode.insertBefore(wrap, target);
      return submissions.length;
    }

    function renderDuelRevealOverlays(submissions) {
      if (!Array.isArray(submissions) || submissions.length === 0) return 0;
      isMutatingDuelUi = true;
      var matched = 0;
      try {
        // Clean stale reveal overlays/attributes before fresh render
        var cleanAttrs = ['data-zhaw-duel-state', 'data-zhaw-duel-ft-input', 'data-zhaw-duel-row', 'data-zhaw-duel-btn', 'data-zhaw-duel-sel'];
        for (var a = 0; a < cleanAttrs.length; a++) {
          var els = document.querySelectorAll('[' + cleanAttrs[a] + ']');
          for (var s = 0; s < els.length; s++) els[s].removeAttribute(cleanAttrs[a]);
        }
        var stale = document.querySelectorAll(
          '.zhaw-duel-pick-overlay, .zhaw-duel-multi-badges, .zhaw-duel-cloze-badge, .zhaw-duel-ft-panel, .zhaw-duel-inline-summary, .zhaw-duel-svg-other'
        );
        for (var r = 0; r < stale.length; r++) {
          if (stale[r].parentNode) stale[r].parentNode.removeChild(stale[r]);
        }

        var isConnectRound =
          capturedAnswerKind === 'connect' ||
          submissions.some(function (sub) { return sub && sub.answerKind === 'connect'; });
        var isFreetextRound =
          capturedAnswerKind === 'freetext' ||
          submissions.some(function (sub) { return sub && sub.answerKind === 'freetext'; });

        // 1. Multi-item exercises (Kprim, Dropdown-Match, Dropdown-Cloze, Text-Cloze, Sort)
        matched = renderDuelMultiItemOverlays(submissions);

        // 2. Connect board
        if (matched === 0 && isConnectRound) {
          matched = renderDuelConnectOverlays(submissions);
        }
        // 3. Freitext
        if (matched === 0 && isFreetextRound) {
          matched = renderDuelFreetextOverlays(submissions);
        }
        // 4. Single / Multiple Choice options
        if (matched === 0) {
          matched = renderDuelOptionOverlays(submissions);
        }
        // 5. Fallback detectors
        if (matched === 0) {
          matched = renderDuelConnectOverlays(submissions);
        }
        if (matched === 0) {
          matched = renderDuelFreetextOverlays(submissions);
        }
        if (matched === 0) {
          matched = renderDuelInlineSummary(submissions);
        }
      } catch (e) {}
      isMutatingDuelUi = false;
      return matched;
    }

    function ensureCurtain() {
      var existing = document.getElementById('zhaw-duel-curtain');
      if (existing) return existing;
      if (!document.body) return null;
      var el = document.createElement('div');
      el.id = 'zhaw-duel-curtain';
      el.className = 'zhaw-duel-curtain';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      el.innerHTML =
        '<div class="zhaw-duel-curtain-card">' +
          '<div class="zhaw-duel-spinner" aria-hidden="true"></div>' +
          '<div class="zhaw-duel-curtain-body">' +
            '<div class="zhaw-duel-curtain-title">Antwort eingereicht ✓</div>' +
            '<div class="zhaw-duel-curtain-sub" id="zhaw-duel-curtain-sub">Warte auf Mitspieler:innen…</div>' +
          '</div>' +
        '</div>';
      document.body.appendChild(el);
      return el;
    }

    function updateCurtainText() {
      var el = ensureCurtain();
      if (!el) return;
      var subEl = document.getElementById('zhaw-duel-curtain-sub');
      if (subEl) {
        subEl.textContent = duelStatusText;
      }
    }

    function engageCurtain() {
      if (roundRevealed) return;
      ensureCurtain();
      updateCurtainText();
      if (document.documentElement) {
        document.documentElement.classList.add('zhaw-duel-waiting');
      }
      tagDuelSpoilersInDom();
      reapplyPickedHighlight();
      if (typeof window.queueMicrotask === 'function') {
        window.queueMicrotask(function () {
          tagDuelSpoilersInDom();
          reapplyPickedHighlight();
        });
      }
      window.requestAnimationFrame(function () {
        tagDuelSpoilersInDom();
        reapplyPickedHighlight();
      });
      window.setTimeout(function () {
        tagDuelSpoilersInDom();
        reapplyPickedHighlight();
      }, 40);
    }

    function liftCurtain() {
      if (document.documentElement) {
        document.documentElement.classList.remove('zhaw-duel-waiting');
      }
      clearDuelSpoilersInDom();
    }

    function resetRoundSignals() {
      roundSubmitted = false;
      pendingSubmissionLock = false;
      roundRevealed = false;
      capturedSummary = '';
      capturedOptionIndex = -1;
      capturedAnswerKind = 'other';
      capturedDetailJson = '';
      preSubmitKprimPicks = null;
      preSubmitClozeVals = null;
      capturedXp = 0;
      capturedCorrectDelta = 0;
      capturedTrackerResult = null;
      capturedSuppressFallback = false;
      lastRevealSubmissions = null;
      if (pendingEvalTimer) {
        window.clearTimeout(pendingEvalTimer);
        pendingEvalTimer = null;
      }
      if (quietConnectTimer) {
        window.clearTimeout(quietConnectTimer);
        quietConnectTimer = null;
      }
      liftCurtain();
      clearDuelPickMarkersAndOverlays();
    }

    function startDuelDomObserver() {
      if (!document.body || typeof MutationObserver === 'undefined') return;
      var observer = new MutationObserver(function () {
        if (isMutatingDuelUi) return;
        if (!pendingSubmissionLock && !roundSubmitted && !roundRevealed) return;
        if ((pendingSubmissionLock || roundSubmitted) && !roundRevealed) {
          if (spoilerRafScheduled) return;
          spoilerRafScheduled = true;
          window.requestAnimationFrame(function () {
            spoilerRafScheduled = false;
            if ((pendingSubmissionLock || roundSubmitted) && !roundRevealed) {
              tagDuelSpoilersInDom();
              reapplyPickedHighlight();
            }
          });
          return;
        }
        if (roundRevealed && Array.isArray(lastRevealSubmissions) && lastRevealSubmissions.length > 0) {
          if (domSyncScheduled) return;
          domSyncScheduled = true;
          window.requestAnimationFrame(function () {
            domSyncScheduled = false;
            if (!roundRevealed || !Array.isArray(lastRevealSubmissions)) return;
            var hasExisting =
              document.querySelector('.zhaw-duel-pick-overlay, .zhaw-duel-multi-badges, .zhaw-duel-cloze-badge, .zhaw-duel-ft-panel, .zhaw-duel-inline-summary, [data-zhaw-duel-state], [data-zhaw-duel-row], [data-zhaw-duel-btn], [data-zhaw-duel-sel], [data-zhaw-duel-ft-input]');
            if (!hasExisting) {
              renderDuelRevealOverlays(lastRevealSubmissions);
            }
          });
        }
      });
      observer.observe(document.body, {
        childList: true,
        subtree: true,
      });
    }

    // Wrap psychdleAwardXp, psychdleSuppressFallbackXp, and zhawGameTracker.record to observe exact outcome
    var origAwardXp = window.psychdleAwardXp;
    if (typeof origAwardXp === 'function') {
      window.psychdleAwardXp = function (xp, reason, meta) {
        if (isSortPoolIncomplete()) {
          return origAwardXp.apply(this, arguments);
        }
        var amt = Math.round(Number(xp) || 0);
        if (amt > 0 && !roundSubmitted && !roundRevealed) {
          capturedXp += amt;
          if (meta && typeof meta.correctDelta === 'number') {
            capturedCorrectDelta += Math.max(0, Math.round(meta.correctDelta));
          }
          pendingSubmissionLock = true;
          engageCurtain();
          scheduleFinalizeEvaluation(85);
        }
        return origAwardXp.apply(this, arguments);
      };
    }

    var origSuppress = window.psychdleSuppressFallbackXp;
    if (typeof origSuppress === 'function') {
      window.psychdleSuppressFallbackXp = function () {
        if (isSortPoolIncomplete()) {
          return origSuppress.apply(this, arguments);
        }
        if (!roundSubmitted && !roundRevealed) {
          capturedSuppressFallback = true;
          pendingSubmissionLock = true;
          engageCurtain();
          scheduleFinalizeEvaluation(85);
        }
        return origSuppress.apply(this, arguments);
      };
    }

    if (window.zhawGameTracker && typeof window.zhawGameTracker.record === 'function') {
      var origRecord = window.zhawGameTracker.record;
      window.zhawGameTracker.record = function (gameId, itemId, isCorrect) {
        if (isSortPoolIncomplete()) {
          return origRecord.apply(this, arguments);
        }
        if (!roundSubmitted && !roundRevealed) {
          capturedTrackerResult = Boolean(isCorrect);
          pendingSubmissionLock = true;
          engageCurtain();
          scheduleFinalizeEvaluation(75);
        }
        return origRecord.apply(this, arguments);
      };
    }

    function isShuffleButtonLike(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return false;
      if (btn.id === 'kp1lz-shuffle' || btn.id === 'icd-r' || btn.id === 'clr' || btn.classList.contains('zhaw-nav-shuffle')) return true;
      var lower = cleanLabel(btn.textContent, 50).toLowerCase();
      return /^((?:🔀|↻)\s*)?(mischen|randomisieren|zufällig mischen|neu mischen)$/i.test(lower);
    }

    function isSkipButtonLike(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return false;
      if (btn.id === 'kp1lz-skip' || btn.classList.contains('zhaw-nav-skip')) return true;
      var lower = cleanLabel(btn.textContent, 50).toLowerCase();
      return /^überspringen(\s*→)?$/i.test(lower);
    }

    function isPrevButtonLike(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return false;
      if (btn.id === 'kp1lz-prev' || btn.classList.contains('zhaw-nav-prev')) return true;
      var lower = cleanLabel(btn.textContent, 50).toLowerCase();
      return /^(←\s*)?zurück$/i.test(lower);
    }

    function isNextButtonLike(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return false;
      if (
        btn.id === 'kp1lz-next' ||
        btn.id === 'kp1lz-next-top' ||
        btn.getAttribute('data-zhaw-role') === 'next' ||
        btn.classList.contains('zhaw-ctrl-next')
      ) {
        return true;
      }
      var lower = cleanLabel(btn.textContent, 80).toLowerCase();
      if (!lower) return false;
      if (/überspringen|zurück|prüfen|auswerten|hinweis|tipp|originalquelle|mischen/i.test(lower)) {
        return false;
      }
      return /^(nächste|nächstes|nächster|weiter)(\s+(frage|karte|duell|fall|aufgabe|vignette|konzept|begriff|symptom|diagnose|aussage|beispiel|wandelkarte|prüfungsfrage|6 paare|schule konstruieren))?(\s*\([^)]+\))?\s*(→|›|>)?$/i.test(lower) ||
        /^neue\s+(runde|8\s+karten)\s*(→|›|>)?$/i.test(lower);
    }

    function isCheckButtonLike(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return false;
      if (
        btn.id === 'kp1lz-check-kprim' ||
        btn.id === 'kp1lz-check-match' ||
        btn.id === 'ex-check-cloze' ||
        btn.getAttribute('data-zhaw-role') === 'check' ||
        btn.classList.contains('zhaw-ctrl-check')
      ) {
        return true;
      }
      var lower = cleanLabel(btn.textContent, 60).toLowerCase();
      return /^(✓\s*)?(prüfen|auswerten|überprüfen|antwort prüfen|kprim prüfen|zuordnung prüfen|lückentext prüfen|sortierung prüfen|einordnung prüfen|bewertung prüfen|fall auswerten|lösung prüfen|abgeben|check)(\s|$|✓|→)/i.test(lower);
    }

    function collectInputSummaryFromDom() {
      var ft = findVisibleFreetextInput();
      if (ft) {
        var val = cleanLabelPreserveNewlines(ft.value, 1150);
        return val || '(Keine Eingabe)';
      }

      var clozeSels = Array.prototype.slice.call(
        document.querySelectorAll('[data-zhaw-cloze-root="1"] select.zhaw-cloze-sel')
      ).filter(isBranchVisible);
      if (clozeSels.length > 0) {
        var filled = clozeSels.filter(function (s) { return Boolean(s.value); }).length;
        return filled + '/' + clozeSels.length + ' Lücken gewählt';
      }

      var checked = document.querySelectorAll(
        '.kp-btn.sel, .kprim-btn.sel, .kprim-btn.active, .kp1lz-tf-btn.sel-true, .kp1lz-tf-btn.sel-false, input[type="checkbox"]:checked'
      );
      if (checked.length > 0) {
        return checked.length + ' Auswahl(en) geprüft';
      }
      return '';
    }

    function inspectDomFeedback() {
      var fbSelectors = [
        '.kp1lz-feedback', '.fb-box', '.fb', '.fb-ok', '.fb-warn', '.fb-err', '.fb-bad',
        '.feedback', '.ex-fb', '.result-box', '.zcf-panel',
        '.zhaw-sq-fb', '.zhaw-kachel-res', '#fb', '#feedback', '[id$="-fb"]', '[id$="-feedback"]', '[id$="-res"]'
      ];
      var bestText = '';
      var hasOkClass = false;
      var hasBadClass = false;
      var hasWarnClass = false;

      for (var i = 0; i < fbSelectors.length; i++) {
        var nodes = document.querySelectorAll(fbSelectors[i]);
        for (var j = 0; j < nodes.length; j++) {
          var node = nodes[j];
          var txt = cleanLabel(node.textContent, 320);
          if (!txt) continue;
          bestText = txt;
          var cls = (node.className || '').toLowerCase();
          if (/\b(ok|good|correct|fb-ok|success)\b/.test(cls)) hasOkClass = true;
          if (/\b(er|err|bad|wrong|fb-bad|fb-err|danger)\b/.test(cls)) hasBadClass = true;
          if (/\b(warn|partial|fb-warn)\b/.test(cls)) hasWarnClass = true;
        }
      }

      // Also inspect Tailwind feedback panels (e.g. AMDPdle .animate-fade with bg-emerald-50 / bg-rose-50 / bg-amber-50)
      if (!bestText) {
        var twNodes = document.querySelectorAll('.animate-fade, .bg-emerald-50, .bg-rose-50, .bg-amber-50');
        for (var t = 0; t < twNodes.length; t++) {
          var tn = twNodes[t];
          if (tn.tagName === 'BUTTON' || hasInteractiveProtectedDescendant(tn)) continue;
          var tTxt = cleanLabel(tn.textContent, 320);
          if (!tTxt) continue;
          if (/richtig abgegrenzt|nicht ganz|auswertung|einstufung|treffer|übereinstimmung|musterlösung|falsch/i.test(tTxt)) {
            bestText = tTxt;
            var tCls = (tn.className || '').toLowerCase();
            if (tCls.indexOf('emerald') !== -1 || tCls.indexOf('green') !== -1) hasOkClass = true;
            if (tCls.indexOf('rose') !== -1 || tCls.indexOf('red') !== -1) hasBadClass = true;
            if (tCls.indexOf('amber') !== -1 || tCls.indexOf('yellow') !== -1) hasWarnClass = true;
            break;
          }
        }
      }

      var okOpt = document.querySelector(
        '.kp1lz-opt.is-right, .opt.ok, .opt.correct, .ex-opt.ok, .choice-btn.correct, .zhaw-sq-opt.is-ok, button[data-do].border-emerald-500, button[data-eo].border-emerald-500, button[data-do].bg-emerald-50, button[data-eo].bg-emerald-50'
      );
      var erOpt = document.querySelector(
        '.kp1lz-opt.is-wrong, .opt.er, .opt.wrong, .ex-opt.er, .choice-btn.wrong, .zhaw-sq-opt.is-bad, button[data-do].border-rose-500, button[data-eo].border-rose-500, button[data-do].bg-rose-50, button[data-eo].bg-rose-50'
      );
      var hasNextBtn = false;
      var btns = document.querySelectorAll('button');
      for (var b = 0; b < btns.length; b++) {
        if (!btns[b].disabled && isNextButtonLike(btns[b])) {
          hasNextBtn = true;
          break;
        }
      }

      var evaluated = Boolean(
        capturedTrackerResult !== null ||
        capturedXp > 0 ||
        capturedSuppressFallback ||
        bestText ||
        okOpt ||
        erOpt ||
        hasNextBtn
      );

      return {
        evaluated: evaluated,
        text: bestText,
        hasOkClass: hasOkClass,
        hasBadClass: hasBadClass,
        hasWarnClass: hasWarnClass,
        hasOkOpt: Boolean(okOpt),
        hasErOpt: Boolean(erOpt),
      };
    }

    function computeOutcomeFromSignals(info) {
      var verdict = 'wrong';
      var points = 0;
      var extraSummary = '';

      var pctMatch = info.text.match(/(\d{1,3})\s*%\s*(?:fit|übereinstimmung|treffer|richtig|korrekt)/i);
      var fracMatch = info.text.match(/(\d+(?:[.,]\d+)?)\s*(?:\/|von)\s*(\d+(?:[.,]\d+)?)\s*(?:richtig|korrekt|punkte|pkt|treffer|paare)/i);
      var detailRatio = null;
      if (!pctMatch && !fracMatch && capturedDetailJson) {
        try {
          var parsedDet = JSON.parse(capturedDetailJson);
          if (
            parsedDet &&
            Array.isArray(parsedDet.items) &&
            parsedDet.items.length > 0 &&
            (parsedDet.t === 'sort' || parsedDet.t === 'kprim' || parsedDet.t === 'match' || parsedDet.t === 'dcloze' || parsedDet.t === 'cloze')
          ) {
            var detOk = 0;
            for (var di = 0; di < parsedDet.items.length; di++) {
              if (parsedDet.items[di] && parsedDet.items[di].o) detOk++;
            }
            detailRatio = { ok: detOk, total: parsedDet.items.length };
          }
        } catch (e) {}
      }

      if (detailRatio) {
        var dr = detailRatio.total > 0 ? Math.max(0, Math.min(1, detailRatio.ok / detailRatio.total)) : 0;
        points = Math.round(dr * 100) / 100;
        verdict = dr >= 0.85 ? 'correct' : dr >= 0.4 ? 'partial' : 'wrong';
        extraSummary = detailRatio.ok + '/' + detailRatio.total + ' richtig';
      } else if (capturedTrackerResult !== null && !pctMatch && !fracMatch) {
        verdict = capturedTrackerResult ? 'correct' : 'wrong';
        points = capturedTrackerResult ? 1 : 0;
      } else if (pctMatch) {
        var pct = Math.max(0, Math.min(100, parseInt(pctMatch[1], 10) || 0));
        var ratio = Math.round((pct / 100) * 100) / 100;
        points = ratio;
        verdict = pct >= 80 ? 'correct' : pct >= 40 ? 'partial' : 'wrong';
        extraSummary = pct + '% Fit';
      } else if (fracMatch) {
        var num = parseFloat(String(fracMatch[1]).replace(',', '.')) || 0;
        var den = parseFloat(String(fracMatch[2]).replace(',', '.')) || 1;
        var r = den > 0 ? Math.max(0, Math.min(1, num / den)) : 0;
        points = Math.round(r * 100) / 100;
        verdict = r >= 0.85 ? 'correct' : r >= 0.4 ? 'partial' : 'wrong';
        extraSummary = num + '/' + den + ' richtig';
      } else if (/einstufung[^a-zäöü]*unsicher|\bunsicher\s*⚠️/i.test(info.text)) {
        verdict = 'partial';
        points = 0.5;
      } else if (/einstufung[^a-zäöü]*wiederholen|\bwiederholen\s*🔁/i.test(info.text)) {
        verdict = 'wrong';
        points = 0;
      } else if (/einstufung[^a-zäöü]*sicher|\bsicher\s*✅/i.test(info.text)) {
        verdict = 'correct';
        points = 1;
      } else if (capturedXp > 0 || capturedCorrectDelta > 0) {
        verdict = 'correct';
        points = 1;
      } else if (info.hasErOpt || info.hasBadClass || /^(❌|✕|nicht ganz|falsch)/i.test(info.text)) {
        verdict = 'wrong';
        points = 0;
      } else if (info.hasWarnClass || /\b(teilweise|fast richtig|teillösung|unsicher)\b/i.test(info.text)) {
        verdict = 'partial';
        points = 0.5;
      } else if (info.hasOkClass || (/^(✓|✅|richtig|korrekt|perfekt|stark|super)/i.test(info.text) && !/\bfalsch\b/i.test(info.text))) {
        verdict = 'correct';
        points = 1;
      } else if (info.hasOkOpt && !info.hasErOpt) {
        verdict = 'correct';
        points = 1;
      } else {
        verdict = 'wrong';
        points = 0;
      }

      var finalSummary;
      if (capturedAnswerKind === 'freetext') {
        finalSummary = capturedSummary || '(Keine Eingabe)';
      } else {
        finalSummary = capturedSummary || extraSummary || 'Antwort eingereicht';
        if (capturedSummary && extraSummary && capturedSummary.indexOf(extraSummary) === -1) {
          finalSummary = capturedSummary + ' (' + extraSummary + ')';
        }
      }

      return {
        verdict: verdict,
        points: points,
        answerSummary:
          capturedAnswerKind === 'freetext'
            ? cleanLabelPreserveNewlines(finalSummary, 1150)
            : cleanLabel(finalSummary, 350),
        optionIndex: capturedOptionIndex,
        answerKind: capturedAnswerKind,
        detailJson: capturedDetailJson,
        xpEarned: capturedXp,
      };
    }

    function finalizeEvaluationNow() {
      if (roundSubmitted) return;
      var info = inspectDomFeedback();
      if (!info.evaluated) {
        pendingSubmissionLock = false;
        liftCurtain();
        return;
      }

      // 1. Capture per-item multi-answer details (Kprim, Dropdown-Match, Dropdown-Cloze, Text-Cloze, Sort)
      if (capturedAnswerKind === 'other') {
        var multiJson = captureMultiItemDetailFromDom();
        if (multiJson) {
          capturedDetailJson = multiJson;
        }
      }

      // 2. If this round evaluated a connect board, capture the exact SVG/node pairs now
      if ((capturedAnswerKind === 'other' && !capturedDetailJson) || capturedAnswerKind === 'connect') {
        var cb = findVisibleConnectBoard();
        if (cb) {
          capturedAnswerKind = 'connect';
          var pairsJson = captureConnectPairsFromDom();
          if (pairsJson) capturedDetailJson = pairsJson;
        }
      }

      // 3. If this round evaluated a freetext field without earlier capture, capture it now
      if (capturedAnswerKind === 'other' && !capturedDetailJson) {
        var ft = findVisibleFreetextInput();
        if (ft) {
          capturedAnswerKind = 'freetext';
          capturedSummary = cleanLabelPreserveNewlines(ft.value, 1150) || '(Keine Eingabe)';
        }
      }

      roundSubmitted = true;
      pendingSubmissionLock = true;
      var outcome = computeOutcomeFromSignals(info);
      capturedSummary = outcome.answerSummary;
      engageCurtain();
      postToParent({
        type: 'PSYCHDLE_DUEL_ANSWER',
        moduleId: moduleId,
        answerSummary: outcome.answerSummary,
        optionIndex: outcome.optionIndex,
        answerKind: outcome.answerKind,
        detailJson: outcome.detailJson,
        verdict: outcome.verdict,
        points: outcome.points,
        xpEarned: outcome.xpEarned,
      });
    }

    function scheduleFinalizeEvaluation(delayMs) {
      if (roundSubmitted) return;
      if (pendingEvalTimer) window.clearTimeout(pendingEvalTimer);
      pendingEvalTimer = window.setTimeout(function () {
        pendingEvalTimer = null;
        finalizeEvaluationNow();
      }, delayMs || 100);
    }

    function scheduleQuietConnectCheck(delayMs) {
      if (roundSubmitted || roundRevealed) return;
      if (quietConnectTimer) window.clearTimeout(quietConnectTimer);
      quietConnectTimer = window.setTimeout(function () {
        quietConnectTimer = null;
        if (roundSubmitted || roundRevealed) return;
        var info = inspectDomFeedback();
        if (info.evaluated) {
          finalizeEvaluationNow();
        }
      }, delayMs || 130);
    }

    function isAnswerSelect(sel) {
      if (!sel || sel.tagName !== 'SELECT') return false;
      var id = sel.id || '';
      if (
        id === 'hd2' ||
        id === 'hd3' ||
        id === 'hd4' ||
        id === 'mh0' ||
        id === 'mh1' ||
        id === 'mh2' ||
        id === 'sel-era' ||
        id === 'sel-author' ||
        id === 'sel-illness' ||
        id === 'sel-tech'
      ) {
        return true;
      }
      if (
        sel.classList.contains('kp1lz-match-select') ||
        sel.classList.contains('ex-cloze-sel') ||
        sel.classList.contains('zhaw-cloze-sel') ||
        sel.hasAttribute('data-match-row') ||
        sel.hasAttribute('data-msel') ||
        sel.hasAttribute('data-csel') ||
        sel.hasAttribute('data-subst-code') ||
        sel.hasAttribute('data-wspec')
      ) {
        return true;
      }
      if (
        sel.closest(
          '.kp1lz-match-row, .ex-match-row, [data-zhaw-cloze-root="1"], .ex-cloze, .slot-field'
        )
      ) {
        return true;
      }
      return false;
    }

    function getVisibleNavSelects() {
      var all = document.querySelectorAll('select');
      var out = [];
      for (var i = 0; i < all.length; i++) {
        var s = all[i];
        if (!isBranchVisible(s) || isAnswerSelect(s)) continue;
        out.push(s);
      }
      return out;
    }

    function getVisibleCustomDropdownOpts() {
      var bars = document.querySelectorAll('.zhaw-dd-bar');
      for (var b = 0; b < bars.length; b++) {
        if (isBranchVisible(bars[b])) {
          return Array.prototype.slice.call(bars[b].querySelectorAll('.zhaw-dd-opt'));
        }
      }
      return [];
    }

    function executeLocalSyncAction(action, target) {
      var tgt = String(target || '');
      if (action === 'select') {
        if (tgt.indexOf('dd:') === 0) {
          var ddIdx = parseInt(tgt.slice(3), 10);
          var opts = getVisibleCustomDropdownOpts();
          if (ddIdx >= 0 && ddIdx < opts.length) {
            opts[ddIdx].click();
            return true;
          }
          return false;
        }
        var eqIdx = tgt.indexOf('=');
        if (eqIdx === -1) return false;
        var keySpec = tgt.slice(0, eqIdx);
        var val = tgt.slice(eqIdx + 1);
        var sel = null;
        if (keySpec.indexOf('id:') === 0) {
          var selId = keySpec.slice(3);
          var byId = document.getElementById(selId);
          if (byId && byId.tagName === 'SELECT') sel = byId;
        } else if (keySpec.indexOf('idx:') === 0) {
          var navIdx = parseInt(keySpec.slice(4), 10);
          var navSelects = getVisibleNavSelects();
          if (navIdx >= 0 && navIdx < navSelects.length) sel = navSelects[navIdx];
        }
        if (sel) {
          var hasOpt = false;
          for (var o = 0; o < sel.options.length; o++) {
            if (sel.options[o].value === val) {
              hasOpt = true;
              break;
            }
          }
          if (hasOpt) {
            sel.value = val;
            sel.dispatchEvent(new Event('change', { bubbles: true }));
            return true;
          }
        }
        return false;
      }

      if (action === 'psort') {
        if (tgt === '__clear_filters__') {
          var clrBtn = document.getElementById('kp1lz-clear-filters');
          if (clrBtn && isBranchVisible(clrBtn)) {
            clrBtn.click();
            return true;
          }
          return false;
        }
        var psBtn = document.querySelector('button[data-psort="' + tgt.replace(/"/g, '') + '"]');
        if (psBtn && isBranchVisible(psBtn)) {
          psBtn.click();
          return true;
        }
        return false;
      }

      var btns = document.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        var b = btns[i];
        if (!isBranchVisible(b) || b.disabled) continue;
        if (
          (action === 'shuffle' && isShuffleButtonLike(b)) ||
          (action === 'skip' && isSkipButtonLike(b)) ||
          (action === 'prev' && isPrevButtonLike(b))
        ) {
          b.click();
          return true;
        }
      }
      return false;
    }

    function runQueuedSyncEvent(evt) {
      if (!evt || !evt.action) return;
      if (typeof window.zhawReseedDuelPrng === 'function' && evt.syncSeed) {
        window.zhawReseedDuelPrng(evt.syncSeed);
      }
      resetRoundSignals();
      allowNativeSyncAction = true;
      isApplyingDuelSubMode = true;
      try {
        executeLocalSyncAction(evt.action, evt.target || '');
      } finally {
        allowNativeSyncAction = false;
        isApplyingDuelSubMode = false;
      }
    }

    function drainPendingSyncQueue() {
      if (!pendingSyncQueue.length) return;
      var copy = pendingSyncQueue.slice();
      pendingSyncQueue = [];
      for (var i = 0; i < copy.length; i++) {
        runQueuedSyncEvent(copy[i]);
      }
      window.requestAnimationFrame(function () {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
    }

    function detectSubModeFromButton(btn) {
      if (!btn || btn.tagName !== 'BUTTON') return '';
      var dcdir = btn.getAttribute('data-dcdir') || btn.getAttribute('data-ckdir');
      if (dcdir) return 'dir:' + dcdir;
      var oc = btn.getAttribute('onclick') || '';
      var dirMatch = oc.match(/set(?:Def|CC)Dir\(\s*['"]([^'"]+)['"]\s*\)/);
      if (dirMatch) return 'dir:' + dirMatch[1];

      if (btn.id === 'm-e') return 'mx:easy';
      if (btn.id === 'm-m') return 'mx:med';
      if (btn.id === 'm-h') return 'mx:hard';
      if (btn.id === 'mx-lvl-1') return 'mx:1';
      if (btn.id === 'mx-lvl-2') return 'mx:2';
      if (btn.id === 'mx-lvl-3') return 'mx:3';

      var mxMatch = oc.match(/(?:MAT_LVL|UI\.mxLevel)\s*=\s*['"]([^'"]+)['"]/);
      if (mxMatch) return 'mx:' + mxMatch[1];

      var conDeckMatch = oc.match(/initConnectRound\(\s*(\d+)\s*,/);
      if (conDeckMatch && !btn.closest('.zhaw-task-nav-bar') && oc.indexOf('UI.conHist=[]') !== -1) {
        return 'deck:' + conDeckMatch[1];
      }
      var sortDeckMatch = oc.match(/UI\.sortDeckIdx\s*=\s*(\d+)\s*;/);
      if (sortDeckMatch) return 'deck:' + sortDeckMatch[1];

      return '';
    }

    function applyDuelSubModeOnce() {
      var mode = duelSubMode;
      var curTab = '';
      try {
        curTab = new URLSearchParams(window.location.search).get('tab') || '';
      } catch (e) {}

      // Default Lernziele duel sessions directly into Practice view even if subMode is empty
      if (!mode && curTab === 'lernziele') {
        mode = moduleId === 'kvtdle' ? 'lz:train' : 'lz:skript:all';
      }
      if (!mode) return true;

      var applied = false;
      isApplyingDuelSubMode = true;
      try {
        if (typeof window.zhawReseedDuelPrng === 'function') {
          window.zhawReseedDuelPrng(duelSeedVal);
        }

        if (mode.indexOf('dir:') === 0) {
          var dirVal = mode.slice(4);
          var dirBtn =
            document.querySelector('button[data-dcdir="' + dirVal + '"]') ||
            document.querySelector('button[data-ckdir="' + dirVal + '"]');
          if (dirBtn && isBranchVisible(dirBtn)) {
            dirBtn.click();
            applied = true;
          } else {
            var allDirBtns = document.querySelectorAll('button');
            for (var d = 0; d < allDirBtns.length; d++) {
              var bOc = allDirBtns[d].getAttribute('onclick') || '';
              if (
                isBranchVisible(allDirBtns[d]) &&
                (bOc.indexOf("setDefDir('" + dirVal + "')") !== -1 ||
                  bOc.indexOf('setDefDir("' + dirVal + '")') !== -1 ||
                  bOc.indexOf("setCCDir('" + dirVal + "')") !== -1 ||
                  bOc.indexOf('setCCDir("' + dirVal + '")') !== -1)
              ) {
                allDirBtns[d].click();
                applied = true;
                break;
              }
            }
          }
        } else if (mode.indexOf('mx:') === 0) {
          var mxVal = mode.slice(3);
          var mxEl = null;
          if (mxVal === 'easy') mxEl = document.getElementById('m-e');
          else if (mxVal === 'med') mxEl = document.getElementById('m-m');
          else if (mxVal === 'hard') mxEl = document.getElementById('m-h');
          else if (mxVal === '1' || mxVal === '2' || mxVal === '3') {
            mxEl = document.getElementById('mx-lvl-' + mxVal);
          }
          if (mxEl && isBranchVisible(mxEl)) {
            mxEl.click();
            applied = true;
          } else {
            var allMxBtns = document.querySelectorAll('button');
            for (var x = 0; x < allMxBtns.length; x++) {
              var xOc = allMxBtns[x].getAttribute('onclick') || '';
              if (
                isBranchVisible(allMxBtns[x]) &&
                (xOc.indexOf("MAT_LVL='" + mxVal + "'") !== -1 ||
                  xOc.indexOf("UI.mxLevel='" + mxVal + "'") !== -1)
              ) {
                allMxBtns[x].click();
                applied = true;
                break;
              }
            }
          }
        } else if (mode.indexOf('deck:') === 0) {
          var deckVal = mode.slice(5);
          var sortSel = document.getElementById('sort-deck-select');
          if (sortSel && isBranchVisible(sortSel)) {
            if (sortSel.value !== deckVal) {
              sortSel.value = deckVal;
              sortSel.dispatchEvent(new Event('change', { bubbles: true }));
            }
            applied = true;
          }
          if (!applied) {
            var selects = document.querySelectorAll('select');
            for (var s = 0; s < selects.length; s++) {
              var sOc = selects[s].getAttribute('onchange') || '';
              if (
                isBranchVisible(selects[s]) &&
                (sOc.indexOf('initConnect(') !== -1 || sOc.indexOf('initSort(') !== -1)
              ) {
                if (selects[s].value !== deckVal) {
                  selects[s].value = deckVal;
                  selects[s].dispatchEvent(new Event('change', { bubbles: true }));
                }
                applied = true;
                break;
              }
            }
          }
          if (!applied) {
            var deckBtns = document.querySelectorAll('button');
            for (var k = 0; k < deckBtns.length; k++) {
              var kOc = deckBtns[k].getAttribute('onclick') || '';
              if (
                isBranchVisible(deckBtns[k]) &&
                ((kOc.indexOf('UI.conHist=[]') !== -1 &&
                  kOc.indexOf('initConnectRound(' + deckVal + ',') !== -1) ||
                  kOc.indexOf('UI.sortDeckIdx=' + deckVal + ';') !== -1)
              ) {
                deckBtns[k].click();
                applied = true;
                break;
              }
            }
          }
        } else if (mode.indexOf('mctype:') === 0) {
          var mcVal = mode.slice(7);
          var mcSelects = document.querySelectorAll('select');
          for (var mc = 0; mc < mcSelects.length; mc++) {
            var mcOc = mcSelects[mc].getAttribute('onchange') || '';
            if (isBranchVisible(mcSelects[mc]) && mcOc.indexOf('S.mcType=this.value') !== -1) {
              if (mcSelects[mc].value !== mcVal) {
                mcSelects[mc].value = mcVal;
                mcSelects[mc].dispatchEvent(new Event('change', { bubbles: true }));
              }
              applied = true;
              break;
            }
          }
        } else if (mode === 'lz:train') {
          var trainBtn = document.querySelector('button[data-act="go-train"]');
          if (trainBtn) {
            if (trainBtn.getAttribute('aria-selected') !== 'true') {
              trainBtn.click();
            }
            applied = true;
          }
        } else if (mode.indexOf('lz:') === 0) {
          var parts = mode.split(':');
          var targetSort = parts[1] || 'skript';
          var targetType = parts[2] || 'all';
          var practiceTab = document.getElementById('kp1lz-tab-tr');
          if (practiceTab && practiceTab.getAttribute('aria-selected') !== 'true') {
            practiceTab.click();
          }
          var sortBtn = document.querySelector('button[data-psort="' + targetSort + '"]');
          var typeSel = document.getElementById('kp1lz-f-type');
          if (sortBtn && typeSel) {
            if (!sortBtn.classList.contains('act')) {
              sortBtn.click();
              typeSel = document.getElementById('kp1lz-f-type');
            }
            if (typeSel && typeSel.value !== targetType) {
              if (typeof window.zhawReseedDuelPrng === 'function') {
                window.zhawReseedDuelPrng(duelSeedVal);
              }
              typeSel.value = targetType;
              typeSel.dispatchEvent(new Event('change', { bubbles: true }));
            }
            applied = true;
          }
        }
      } catch (e) {}
      isApplyingDuelSubMode = false;
      return applied;
    }

    function scheduleDuelSubModeBoot() {
      var delays = [45, 130, 260, 480, 850];
      for (var i = 0; i < delays.length; i++) {
        (function (delay) {
          window.setTimeout(function () {
            if (duelSubModeBootDone) return;
            if (applyDuelSubModeOnce()) {
              duelSubModeBootDone = true;
              drainPendingSyncQueue();
              window.scrollTo({ top: 0, behavior: 'instant' });
            }
          }, delay);
        })(delays[i]);
      }
      window.setTimeout(function () {
        if (!duelSubModeBootDone) {
          duelSubModeBootDone = true;
          drainPendingSyncQueue();
        }
      }, 950);
    }

    // Intercept ALL navigation/filter/deck/case <select> changes so ALL duel players stay synchronized instantaneously
    document.addEventListener(
      'change',
      function (ev) {
        if (isApplyingDuelSubMode || allowNativeSyncAction) return;
        var sel = ev.target;
        if (!sel || sel.tagName !== 'SELECT') return;
        if (isAnswerSelect(sel)) return;
        if (!isBranchVisible(sel)) return;

        var targetSpec = '';
        if (sel.id) {
          targetSpec = 'id:' + sel.id + '=' + String(sel.value || '');
        } else {
          var navSelects = getVisibleNavSelects();
          var navIdx = navSelects.indexOf(sel);
          if (navIdx < 0) return;
          targetSpec = 'idx:' + navIdx + '=' + String(sel.value || '');
        }

        ev.preventDefault();
        ev.stopPropagation();
        if (typeof ev.stopImmediatePropagation === 'function') {
          ev.stopImmediatePropagation();
        }
        postToParent({
          type: 'PSYCHDLE_DUEL_ACTION',
          moduleId: moduleId,
          action: 'select',
          target: targetSpec.slice(0, 140),
        });
      },
      true
    );

    // Intercept clicks in capture phase:
    // - Self-rating override («Anpassen: Sicher / Unsicher / Wdh.») -> live color & score sync for everyone!
    // - Abfragerichtung / Stufe / Deck / Lernziele-Sort -> broadcast synchronously to ALL players!
    // - Shuffle / Skip / Prev -> broadcast synchronously to ALL players via Firestore!
    // - Next -> synchronize ready state across ALL players
    // - Option / Check / Connect -> lock immediately with zero spoilers until ALL players answer
    document.addEventListener(
      'click',
      function (ev) {
        var btn = ev.target && ev.target.closest ? ev.target.closest('button') : null;
        if (!btn) return;

        // Live self-rating override («Anpassen: Sicher / Unsicher / Wdh.») after reveal
        if (roundRevealed) {
          var ovr = detectSelfRatingOverride(btn);
          if (ovr) {
            if (Array.isArray(lastRevealSubmissions)) {
              lastRevealSubmissions = lastRevealSubmissions.map(function (sub) {
                if (sub && sub.isMe) {
                  return Object.assign({}, sub, {
                    verdict: ovr.verdict,
                    points: ovr.points,
                  });
                }
                return sub;
              });
            }
            postToParent({
              type: 'PSYCHDLE_DUEL_OVERRIDE',
              moduleId: moduleId,
              verdict: ovr.verdict,
              points: ovr.points,
            });
            // Re-render overlays right after the module processes its own click handler / re-render
            window.setTimeout(function () {
              if (roundRevealed && Array.isArray(lastRevealSubmissions)) {
                renderDuelRevealOverlays(lastRevealSubmissions);
              }
            }, 35);
            window.setTimeout(function () {
              if (roundRevealed && Array.isArray(lastRevealSubmissions)) {
                renderDuelRevealOverlays(lastRevealSubmissions);
              }
            }, 130);
            return;
          }
        }

        // Prevent leaving Lernziele Practice back to static Overview during an active duel
        if (
          !isApplyingDuelSubMode &&
          (btn.id === 'kp1lz-tab-ov' ||
            btn.id === 'kp1lz-back-overview' ||
            btn.getAttribute('data-act') === 'go-overview')
        ) {
          ev.preventDefault();
          ev.stopPropagation();
          if (typeof ev.stopImmediatePropagation === 'function') {
            ev.stopImmediatePropagation();
          }
          return;
        }

        // Synchronized Lernziele Sort-Mode ([data-psort]), Clear-Filters, and Custom Dropdown (.zhaw-dd-opt)
        if (!allowNativeSyncAction && !isApplyingDuelSubMode && !btn.disabled) {
          var psortVal = btn.getAttribute('data-psort');
          if (psortVal) {
            ev.preventDefault();
            ev.stopPropagation();
            if (typeof ev.stopImmediatePropagation === 'function') {
              ev.stopImmediatePropagation();
            }
            postToParent({
              type: 'PSYCHDLE_DUEL_ACTION',
              moduleId: moduleId,
              action: 'psort',
              target: String(psortVal).slice(0, 40),
            });
            return;
          }
          if (btn.id === 'kp1lz-clear-filters') {
            ev.preventDefault();
            ev.stopPropagation();
            if (typeof ev.stopImmediatePropagation === 'function') {
              ev.stopImmediatePropagation();
            }
            postToParent({
              type: 'PSYCHDLE_DUEL_ACTION',
              moduleId: moduleId,
              action: 'psort',
              target: '__clear_filters__',
            });
            return;
          }
          if (btn.classList.contains('zhaw-dd-opt')) {
            var ddOpts = getVisibleCustomDropdownOpts();
            var ddIdx = ddOpts.indexOf(btn);
            if (ddIdx >= 0) {
              ev.preventDefault();
              ev.stopPropagation();
              if (typeof ev.stopImmediatePropagation === 'function') {
                ev.stopImmediatePropagation();
              }
              postToParent({
                type: 'PSYCHDLE_DUEL_ACTION',
                moduleId: moduleId,
                action: 'select',
                target: 'dd:' + ddIdx,
              });
              return;
            }
          }
        }

        // Synchronized Abfragerichtung / Matrix-Stufe / Deck change
        if (!isApplyingDuelSubMode && !btn.disabled) {
          var nextSubBtn = detectSubModeFromButton(btn);
          if (nextSubBtn) {
            if (nextSubBtn !== duelSubMode) {
              ev.preventDefault();
              ev.stopPropagation();
              if (typeof ev.stopImmediatePropagation === 'function') {
                ev.stopImmediatePropagation();
              }
              postToParent({
                type: 'PSYCHDLE_DUEL_CHANGE_SUBMODE',
                moduleId: moduleId,
                subMode: nextSubBtn,
              });
            }
            return;
          }
        }

        // Synchronized Shuffle / Skip / Prev
        if (!allowNativeSyncAction) {
          var syncAct = isShuffleButtonLike(btn)
            ? 'shuffle'
            : isSkipButtonLike(btn)
            ? 'skip'
            : isPrevButtonLike(btn)
            ? 'prev'
            : '';
          if (syncAct && !btn.disabled) {
            ev.preventDefault();
            ev.stopPropagation();
            if (typeof ev.stopImmediatePropagation === 'function') {
              ev.stopImmediatePropagation();
            }
            postToParent({
              type: 'PSYCHDLE_DUEL_ACTION',
              moduleId: moduleId,
              action: syncAct,
            });
            return;
          }
        }

        // Intercept native «Weiter / Nächste Frage» clicks so all players advance together
        if (isNextButtonLike(btn) && !allowNativeAdvance) {
          ev.preventDefault();
          ev.stopPropagation();
          if (typeof ev.stopImmediatePropagation === 'function') {
            ev.stopImmediatePropagation();
          }
          if (roundRevealed) {
            btn.disabled = true;
            btn.textContent = 'Bereit ✓ · Warte auf Mitspieler:innen…';
            postToParent({
              type: 'PSYCHDLE_DUEL_REQUEST_NEXT',
              moduleId: moduleId,
            });
          }
          return;
        }

        if (roundSubmitted) return;

        if (isOptionButtonLike(btn, false)) {
          var visibleOpts = getVisibleOptionButtons();
          capturedAnswerKind = 'mc';
          capturedDetailJson = '';
          capturedOptionIndex = visibleOpts.indexOf(btn);
          if (capturedOptionIndex < 0 && btn.hasAttribute('data-single-opt')) {
            capturedOptionIndex = parseInt(btn.getAttribute('data-single-opt') || '-1', 10);
          }
          capturedSummary = extractCleanOptionText(btn);
          pendingSubmissionLock = true;
          btn.setAttribute('data-zhaw-duel-picked', '1');
          engageCurtain();
          scheduleFinalizeEvaluation(110);
        } else if (isCheckButtonLike(btn)) {
          capturedOptionIndex = -1;
          snapshotPreSubmitMultiInputs();
          var hasMultiPre = Boolean(
            findVisibleKprimRows().length > 0 ||
            findVisibleMatchRows().length > 0 ||
            findVisibleDropdownClozeSelects().length > 0 ||
            (preSubmitClozeVals && preSubmitClozeVals.length > 0)
          );
          var ft = hasMultiPre ? null : findVisibleFreetextInput();
          var cb = hasMultiPre ? null : findVisibleConnectBoard();
          if (ft) {
            capturedAnswerKind = 'freetext';
            capturedDetailJson = '';
            capturedSummary = cleanLabelPreserveNewlines(ft.value, 1150) || '(Keine Eingabe)';
          } else if (cb) {
            capturedAnswerKind = 'connect';
            capturedSummary = 'Verbindungen geprüft';
          } else {
            capturedAnswerKind = 'other';
            capturedDetailJson = '';
            var inpSum = collectInputSummaryFromDom();
            capturedSummary = inpSum || cleanLabel(btn.textContent, 80);
          }
          pendingSubmissionLock = true;
          engageCurtain();
          scheduleFinalizeEvaluation(140);
        } else if (isConnectNodeLike(btn)) {
          // Connect boards often auto-evaluate on the final pair click; monitor quietly without premature lock
          scheduleQuietConnectCheck(130);
        }
      },
      true
    );

    window.addEventListener(
      'keydown',
      function (ev) {
        if (ev.key !== 'Enter' || ev.altKey || ev.metaKey || ev.isComposing) {
          return;
        }
        var target = ev.target;
        var isInput = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT');

        if (!roundSubmitted && isInput) {
          // In zhawCloze, Ctrl+Enter on dropdown submits
          if (target.classList && (target.classList.contains('zhaw-cloze-inp') || target.classList.contains('zhaw-cloze-sel'))) {
            snapshotPreSubmitMultiInputs();
            capturedOptionIndex = -1;
            capturedAnswerKind = 'other';
            capturedDetailJson = '';
            scheduleQuietConnectCheck(160);
            return;
          }
          if (target.tagName === 'SELECT') return;
          // Plain Enter in <input> or Ctrl+Enter in <textarea> submits freetext in most modules
          var triggersSubmit =
            (target.tagName === 'INPUT' && !ev.ctrlKey && !ev.shiftKey) ||
            (target.tagName === 'TEXTAREA' && ev.ctrlKey && !ev.shiftKey);
          if (triggersSubmit) {
            var v = cleanLabelPreserveNewlines(target.value, 1150);
            capturedOptionIndex = -1;
            capturedAnswerKind = 'freetext';
            capturedDetailJson = '';
            capturedSummary = v || '(Keine Eingabe)';
            pendingSubmissionLock = true;
            engageCurtain();
            scheduleFinalizeEvaluation(150);
          }
          return;
        }

        if (ev.ctrlKey || ev.shiftKey) return;

        if (roundSubmitted && !allowNativeAdvance) {
          ev.preventDefault();
          ev.stopPropagation();
          if (typeof ev.stopImmediatePropagation === 'function') {
            ev.stopImmediatePropagation();
          }
          if (roundRevealed) {
            postToParent({
              type: 'PSYCHDLE_DUEL_REQUEST_NEXT',
              moduleId: moduleId,
            });
          }
        }
      },
      true
    );

    // Receive live sync commands from DuelPage.tsx
    window.addEventListener('message', function (event) {
      if (event.origin !== window.location.origin) return;
      var data = event.data;
      if (!data || typeof data !== 'object' || data.moduleId !== moduleId) return;

      if (data.type === 'PSYCHDLE_DUEL_STATUS') {
        if (typeof data.statusText === 'string' && data.statusText) {
          duelStatusText = data.statusText;
        }
        updateCurtainText();
      } else if (data.type === 'PSYCHDLE_DUEL_REVEAL') {
        roundRevealed = true;
        pendingSubmissionLock = false;
        liftCurtain();
        var subs = Array.isArray(data.submissions) ? data.submissions : [];
        lastRevealSubmissions = subs;
        renderDuelRevealOverlays(subs);
        window.setTimeout(function () {
          if (roundRevealed && Array.isArray(lastRevealSubmissions)) {
            renderDuelRevealOverlays(lastRevealSubmissions);
          }
        }, 70);
      } else if (data.type === 'PSYCHDLE_DUEL_SYNC_ACTION') {
        var evts =
          Array.isArray(data.events) && data.events.length > 0
            ? data.events
            : data.action
            ? [{ action: data.action, target: data.target || '', syncSeed: data.syncSeed || 0 }]
            : [];
        if (!evts.length) return;
        if (!duelSubModeBootDone) {
          for (var qi = 0; qi < evts.length; qi++) {
            pendingSyncQueue.push(evts[qi]);
          }
          return;
        }
        for (var ei = 0; ei < evts.length; ei++) {
          runQueuedSyncEvent(evts[ei]);
        }
        window.requestAnimationFrame(function () {
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
      } else if (data.type === 'PSYCHDLE_DUEL_ADVANCE') {
        resetRoundSignals();
        allowNativeAdvance = true;
        allowNativeSyncAction = true;
        try {
          var advanced = false;
          try {
            if (typeof window.zhawTriggerNextOnEnter === 'function') {
              advanced = Boolean(window.zhawTriggerNextOnEnter());
            }
          } catch (e) {}
          if (!advanced) {
            var btns = document.querySelectorAll('button');
            for (var i = 0; i < btns.length; i++) {
              var b = btns[i];
              if (!isBranchVisible(b)) continue;
              if (isNextButtonLike(b)) {
                b.disabled = false;
                b.click();
                advanced = true;
                break;
              }
            }
          }
          if (!advanced) {
            executeLocalSyncAction('skip', '');
          }
        } finally {
          allowNativeAdvance = false;
          allowNativeSyncAction = false;
        }
        window.requestAnimationFrame(function () {
          window.scrollTo({ top: 0, behavior: 'instant' });
        });
      }
    });

    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () {
        ensureCurtain();
        startDuelDomObserver();
        scheduleDuelSubModeBoot();
      });
    } else {
      ensureCurtain();
      startDuelDomObserver();
      scheduleDuelSubModeBoot();
    }
  })();
})();
