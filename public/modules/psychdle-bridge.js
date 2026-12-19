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
    themeLink.href = '/modules/zhaw-theme.css?v=10';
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
        // Only promote cards that contain real interactive exercise content (not tiny top filter/mode bars)
        var hasExerciseContent = Boolean(
          el.querySelector(
            '.zhaw-task-nav-bar, .opt, .ex-opt, .choice-btn, .option-btn, textarea, .code-prev, .lboard, .conn-board, .match-board, .dzone, [data-cz], [data-iz], [data-sz], .sort-buckets, .pbar, .progress-bar, .zhaw-action-bar, .zhaw-game-source-bar, .ex-footer'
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
        if (availStageH >= 380) {
          nextStageCard = stageCard;
          nextStageH = availStageH + 'px';
          nextIsSplitStage = Boolean(
            stageCard.querySelector('#case-body .case-layout, .lab-grid')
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
  }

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
      /^(nächste|nächstes|nächster|weiter)(\s+(frage|karte|duell|fall|aufgabe|vignette|konzept|begriff|symptom|diagnose|aussage|beispiel|wandelkarte|prüfungsfrage|6 paare|schule konstruieren))?(\s*\([^)]+\))?\s*(→|›|>)?$/i.test(lower) ||
      /^(weiter|nächste)\s*(→|›|>)$/i.test(lower) ||
      /^neue\s+runde\s*(→|›|>)?$/i.test(lower)
    ) {
      if (!/^neue\s+runde/i.test(lower)) {
        btn.textContent = 'Weiter →';
      }
      btn.classList.add('zhaw-ctrl-next');
      btn.dataset.zhawRole = 'next';
      btn.dataset.zhawNormalized = '1';
      return 'next';
    }

    // End-of-exam / summary evaluation button shown after the final question is answered
    if (/^auswertung(\s*(&|und)\s*sum-up)?\s*anzeigen\s*(→|›|>)?$/i.test(lower)) {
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
  var SOURCE_UI_NOISE = /^(richtig|falsch|korrekt|nicht ganz|teilweise richtig|super|perfekt|leider falsch|weiter|zurück|überspringen|prüfen|hinweis|tipp|erklärung|begründung|lösung|merke|anpassen|sicher|unsicher|wiederholen|wdh\.?|offen|originalquelle|originalquellen|originalquellen durchsuchen|auswertung|punkte|xp|streak|deck|runde\s*\d+|frage\s*\d+|aufgabe\s*\d+|duell\s*\d+|fall\s*\d+|karte\s*\d+|kriterium|kriterien|definition|beispiel|zitat|abgrenzung|vergleich|stufe\s*\d+|block\s*\d+|bereich\s*\d+|gruppe\s*\d+|kachel\s*\d+|nr\.?\s*\d+|schwierigkeit|leicht|mittel|schwer|vorwärts|rückwärts|a-typ|kprim|typ\s*n|neu mischen|neue runde|linien löschen|umgekehrt-modus|psyche|krankheit|technik|icd-10|icd-11|amdp|autor|autorin|jahr|quelle|quellen|status|modus|filter|themenblock|störungsgruppe|zeitkriterium|musterdefinition|musterlösung|amdp-definition|offizielle amdp-definition|gesuchtes konzept|gesuchte diagnose|erkannt|fehlend|ergänzen|keine|alle getroffen|übersicht|zusammenfassung|\d+\s*\/\s*\d+)$/i;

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

    // Strip leading feedback prefixes, option letters ("A) ", "B. "), or item numbers ("42. ", "Nr. 15 · ")
    s = s
      .replace(/^(richtig|falsch|korrekt ist|korrekt|lösung|gesuchtes konzept|gesuchte diagnose|gesucht|begriff|symptom|diagnose|konzept|merke|erklärung|begründung)\s*[:–—-]?\s*/i, '')
      .replace(/^nr\.?\s*\d+\s*[·:\-–—]\s*/i, '')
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
    return s;
  }

  function findContextRoot(el) {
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

    if (root) {
      var fullText = root.textContent || '';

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
          'strong, b, .code-prev, .bld, [class*="font-bold"], [class*="font-extrabold"], div[style*="font-weight:800"], div[style*="font-weight: 800"], div[style*="font-weight:700"], div[style*="font-weight: 700"]'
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

  function createSourceButton(onExtractTarget) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'zhaw-ctrl-source';
    btn.dataset.zhawRole = 'source';
    btn.dataset.zhawNormalized = '1';
    btn.title = 'Originalquellen nach Begriffen aus dieser Aufgabe durchsuchen';
    btn.innerHTML =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg><span>Originalquellen durchsuchen</span>';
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
          if (rafScheduled) return;
          rafScheduled = true;
          window.requestAnimationFrame(function () {
            rafScheduled = false;
            normalizeControls();
            syncSubTabs(false);
            syncViewportStage();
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
})();
