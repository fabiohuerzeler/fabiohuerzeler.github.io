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
      if (target && typeof target.closest === 'function' && target.closest('.zhaw-nav-btn')) {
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
            window.setTimeout(function () {
              syncSubTabs(true);
            }, 30);
          }
        }
      }
      window.setTimeout(applyRequestedSub, 30);
      window.setTimeout(function () {
        if (!subApplied && typeof subIndex === 'number' && subIndex >= 0) {
          applyRequestedSub();
        } else {
          syncSubTabs(false);
        }
      }, 150);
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
      var anchorIds = ['t1-ov', 't2-l', 't3-d', 't5-sf'];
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

  // 3. Inject unified ZHAW fonts & shared stylesheet
  function injectUnifiedStyles() {
    if (!document.head) return;

    var fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@500;600&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.appendChild(fontLink);

    var themeLink = document.createElement('link');
    themeLink.rel = 'stylesheet';
    themeLink.href = '/modules/zhaw-theme.css';
    document.head.appendChild(themeLink);
  }

  // 4. Unified Control Normalization (Consistent labels & spatial order across ALL modules)
  var isNormalizing = false;

  function classifyButton(btn) {
    if (!btn || btn.dataset.zhawNormalized === '1') return btn.dataset.zhawRole || null;

    var rawText = (btn.textContent || '').replace(/\s+/g, ' ').trim();
    var lower = rawText.toLowerCase();

    // Skip unified task nav buttons, answer option buttons, card tiles, tabs, and mindmap nodes
    if (
      btn.classList.contains('zhaw-nav-btn') ||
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

    // Next control: Weiter →
    if (
      /^(nächste|nächstes|nächster|weiter)(\s+(frage|karte|duell|fall|aufgabe|vignette|konzept|begriff|symptom|diagnose))?\s*(→|›|>)?$/i.test(lower) ||
      /^(weiter|nächste)\s*(→|›|>)$/i.test(lower)
    ) {
      btn.textContent = 'Weiter →';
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

    // Check / Evaluate control: Prüfen
    if (/^(✓\s*)?(prüfen|antwort prüfen|auswerten|check|überprüfen|lösung prüfen)$/i.test(lower)) {
      btn.textContent = 'Prüfen';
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

      // Apply uniform left-to-right ordering on recognized control bars:
      // [Zurücksetzen] [← Zurück] [Hinweis anzeigen]   <spacer>   [Prüfen] [Weiter →]
      containers.forEach(function (parent) {
        var children = Array.prototype.slice.call(parent.children);
        var roleBtns = children.filter(function (el) {
          return el.tagName === 'BUTTON' && el.dataset && el.dataset.zhawRole;
        });
        if (roleBtns.length >= 2 && children.length <= 6) {
          parent.classList.add('zhaw-action-bar');
          // Reset prior push class
          for (var j = 0; j < roleBtns.length; j++) {
            roleBtns[j].classList.remove('zhaw-push-right');
          }
          // Push the earliest right-side primary action (check first, else next) to the right
          var checkBtn = roleBtns.find(function (b) { return b.dataset.zhawRole === 'check'; });
          var nextBtn = roleBtns.find(function (b) { return b.dataset.zhawRole === 'next'; });
          var hasLeft = roleBtns.some(function (b) {
            return b.dataset.zhawRole === 'back' || b.dataset.zhawRole === 'reset' || b.dataset.zhawRole === 'hint';
          });
          if (hasLeft) {
            if (checkBtn) checkBtn.classList.add('zhaw-push-right');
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

    // Wait one microtask so module's own DOMContentLoaded boot finishes first
    window.setTimeout(function () {
      hookInternalTabFunctions();
      switchModuleTab(requestedTab, requestedSub);
      normalizeControls();
      syncSubTabs(true);

      // Observe DOM updates inside the module so dynamically rendered cards & sub-tabs stay synced
      if (typeof MutationObserver !== 'undefined' && document.body) {
        var rafScheduled = false;
        var observer = new MutationObserver(function () {
          if (rafScheduled) return;
          rafScheduled = true;
          window.requestAnimationFrame(function () {
            rafScheduled = false;
            normalizeControls();
            syncSubTabs(false);
          });
        });
        observer.observe(document.body, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['class'],
        });
      }
    }, 30);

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
})();
