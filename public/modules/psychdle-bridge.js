(function () {
  var scriptEl = document.currentScript;
  var moduleId = (scriptEl && scriptEl.getAttribute('data-module')) || '';
  if (!moduleId) return;

  var CANONICAL_KEY = 'psychdle_canonical_state_' + moduleId;

  // Primary known keys + safe prefix patterns so future module updates (v2, v3, etc.)
  // automatically inherit existing player progress without ever losing save data.
  var KNOWN_KEYS = {
    amdpdle: ['amdpdle_beta_v1_state'],
    icddle: ['icddle_beta_v2_state'],
    kvtdle: ['kvtdle_v1_state'],
    freuddle: ['psydyn_b3_state']
  };
  var KEY_PREFIXES = {
    amdpdle: ['amdpdle_'],
    icddle: ['icddle_'],
    kvtdle: ['kvtdle_'],
    freuddle: ['psydyn_', 'freuddle_']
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

  function notifyParent(rawJson, storageKey, isInitial) {
    if (!window.parent || window.parent === window) return;
    try {
      window.parent.postMessage(
        {
          type: 'PSYCHDLE_MODULE_STATE',
          moduleId: moduleId,
          storageKey: storageKey,
          rawJson: rawJson,
          isInitial: !!isInitial
        },
        window.location.origin
      );
    } catch (e) {
      // Ignore cross-origin safety issues
    }
  }

  // Intercept BOTH getItem and setItem BEFORE the module's inline script executes.
  // If a module update introduces a new storage key (e.g. v1 -> v2), getItem transparently
  // migrates the canonical saved state so progress is preserved across updates!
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
        // Fallback: check legacy known keys for this module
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
      var result = origSetItem.call(this, key, value);
      if (this === window.localStorage && isModuleStateKey(key)) {
        var strVal = String(value || '');
        try {
          origSetItem.call(this, CANONICAL_KEY, strVal);
        } catch (e) {}
        notifyParent(strVal, key, false);
      }
      return result;
    };
  } catch (e) {
    // Fallback if Storage prototype is sealed
  }

  // Inject unified ZHAW academic light-theme adaptation for embedded mode
  function injectUnifiedStyle() {
    if (!document.head) return;

    var fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href =
      'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@600;700;800&display=swap';
    document.head.appendChild(fontLink);

    var style = document.createElement('style');
    style.id = 'psychdle-unified-bridge-css';
    style.textContent = [
      'html, body {',
      '  font-family: "DM Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;',
      '  background-color: #F8FAFC !important;',
      '  color: #0F172A !important;',
      '}',
      'h1, h2, h3, .brand-title, .card-title {',
      '  font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif !important;',
      '}',
      'footer { display: none !important; }',

      /* AMDPdle unified light sub-header */
      'body > header.bg-slate-900 {',
      '  background-color: #FFFFFF !important;',
      '  color: #0F172A !important;',
      '  border-bottom: 1px solid #E2E8F0 !important;',
      '  box-shadow: none !important;',
      '  position: sticky !important;',
      '  top: 0 !important;',
      '}',
      'body > header.bg-slate-900 .flex.flex-wrap.items-center.justify-between > div:first-child { display: none !important; }',
      'body > header.bg-slate-900 #hdr-sicher { background: #ECFDF5 !important; color: #047857 !important; border-color: #A7F3D0 !important; }',
      'body > header.bg-slate-900 #hdr-unsicher { background: #FFFBEB !important; color: #B45309 !important; border-color: #FDE68A !important; }',
      'body > header.bg-slate-900 #hdr-wdh { background: #FFF1F2 !important; color: #BE123C !important; border-color: #FECDD3 !important; }',
      'body > header.bg-slate-900 #hdr-offen { background: #F1F5F9 !important; color: #334155 !important; border-color: #CBD5E1 !important; }',
      'body > header.bg-slate-900 .nav-tab { color: #475569 !important; }',
      'body > header.bg-slate-900 .nav-tab:hover { background: #F1F5F9 !important; color: #0F172A !important; }',
      'body > header.bg-slate-900 .nav-tab.bg-teal-600, body > header.bg-slate-900 .nav-tab.bg-indigo-600 {',
      '  background: #005A9C !important;',
      '  color: #FFFFFF !important;',
      '}',

      /* ICDdle unified light sub-header */
      'header.hdr {',
      '  background: #FFFFFF !important;',
      '  color: #0F172A !important;',
      '  border-bottom: 1px solid #E2E8F0 !important;',
      '  box-shadow: none !important;',
      '}',
      'header.hdr .brand { display: none !important; }',
      'header.hdr .htop { padding: 8px 0 6px !important; justify-content: flex-end !important; }',
      'header.hdr .pill { background: #F1F5F9 !important; color: #334155 !important; border-color: #CBD5E1 !important; }',
      'header.hdr .p-ok { background: #ECFDF5 !important; color: #047857 !important; border-color: #A7F3D0 !important; }',
      'header.hdr .p-wn { background: #FFFBEB !important; color: #B45309 !important; border-color: #FDE68A !important; }',
      'header.hdr .p-er { background: #FFF1F2 !important; color: #BE123C !important; border-color: #FECDD3 !important; }',
      'header.hdr .p-st { background: #FFF7ED !important; color: #C2410C !important; border-color: #FED7AA !important; }',
      'header.hdr .ntab { color: #475569 !important; }',
      'header.hdr .ntab:hover { background: #F1F5F9 !important; color: #0F172A !important; }',
      'header.hdr .ntab.act { background: #005A9C !important; color: #FFFFFF !important; box-shadow: none !important; }',
      'header.hdr .banner { background: #F8FAFC !important; color: #475569 !important; border-top-color: #E2E8F0 !important; }',

      /* KVTdle, FREUDdle & future modules: trim duplicate brand lockup, keep progress & tabs */
      '.app-header .brand { display: none !important; }',
      '.app-header .header-inner { justify-content: flex-end !important; padding-top: 6px !important; padding-bottom: 6px !important; }',
      '.main-nav .nav-tab.active { color: #005A9C !important; border-bottom-color: #005A9C !important; }',
      '.tab-bar .tab-btn.active { background: #005A9C !important; color: #FFFFFF !important; border-color: #005A9C !important; }'
    ].join('\n');
    document.head.appendChild(style);
  }

  document.addEventListener('DOMContentLoaded', function () {
    injectUnifiedStyle();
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
      if (existing) notifyParent(existing, keyUsed, true);
    } catch (e) {}
  });
})();
