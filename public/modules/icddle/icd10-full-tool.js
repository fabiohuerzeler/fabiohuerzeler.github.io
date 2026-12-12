/* ICD-10 Voll-Diagnostik (F00–F99) — 3-Schritt-Klinikworkflow wie Freie Diagnose + WHO Blue Book Vollkriterien (de-CH) */
(function () {
  var CASES_STORAGE_KEY = "psychdle_hub_icd10_full_cases_v1";
  var DRAFT_STORAGE_KEY = "psychdle_hub_icd10_full_draft_v1";

  var SECTION_COLORS = {
    dom_affekt: "#2563EB",
    dom_denken: "#DC2626",
    dom_kogn: "#7C3AED",
    dom_koerper: "#DB2777",
    dom_beziehung: "#9333EA",
    dom_substanz: "#EA580C",
    dom_kontext: "#0891B2",
    dom_zeit: "#4F46E5"
  };

  var state = {
    caseId: null,
    caseTitle: "",
    caseNotes: "",
    criteria: {}, // { [critId]: "yes" | "no" }
    inputMode: "tree", // "tree" | "amdp"
    amdpSelected: [], // number[] (1..140)
    amdpMappedIds: [], // critIds auto-activated from AMDP
    openAmdpDoms: [],
    expandedAmdpTags: [], // critIds whose "+x weitere" AMDP badge is expanded
    amdpSearch: "",
    showAmdpPaste: false,
    amdpPasteText: "",
    openSecs: [],
    critSearch: "",
    diagSearch: "",
    blockFilter: "ALL",
    quickFilter: "all", // all | checked | fulfilled | locked
    diagViewMode: "families", // "families" (default grouped) | "single" (all 164 codes)
    showExcluded: true,
    expandedCodes: [],
    expandedDdCodes: [],
    exploreFamilyId: null, // currently open Exploration Window family id
    exploreStep: 1, // 1: Allgemein, 2: Genauer/Unterformen, 3: Ergebnis & Diagnose
    exploreSubtypeOrder: [], // frozen subtype code order for the active exploration session
    exploreOpenSecs: {}, // { [secId]: true|false } locked section open states during active session
    exploreFocusSub: "", // optional subtype code to scroll/expand in Step 2
    exploreInfoKey: "", // active '?' diagnosis description key inside Exploration Window
    exploreInfoSubCode: "", // optional selected subtype inside family header '?' description
    globalSubstance: "F10",
    showSaved: false,
    confirmReset: false,
    confirmDeleteId: null,
    toast: "",
    toastTimer: null,
    entries: {} // { [code]: { checks: {}, substance: "F10", specifiers: {}, role: ""|"main"|"sub", note: "" } }
  };

  function getData() {
    return (
      window.ICD10_FULL_DATA || {
        blocks: [],
        substances: [],
        disorders: [],
        criteriaTree: [],
        criteriaSections: [],
        profiles: {},
        comorbByBlock: {},
        comorbExact: {}
      }
    );
  }

  function getAmdpBridge() {
    return window.ICD10_AMDP_BRIDGE || null;
  }

  function getFamilyExplorer() {
    return window.ICD10_FAMILY_EXPLORER || null;
  }

  var cachedFamilyReg = null;
  var cachedFamilyCount = -1;
  function getFamilyRegistry(data) {
    var fx = getFamilyExplorer();
    if (!fx || !data || !data.disorders) return null;
    if (cachedFamilyReg && cachedFamilyCount === data.disorders.length) return cachedFamilyReg;
    cachedFamilyReg = fx.buildFamilies(data);
    cachedFamilyCount = data.disorders.length;
    return cachedFamilyReg;
  }

  function syncAmdpToCriteria() {
    var bridge = getAmdpBridge();
    if (!bridge) return null;
    // Remove previously AMDP-auto-activated criteria that are still "yes"
    var prev = state.amdpMappedIds || [];
    for (var i = 0; i < prev.length; i++) {
      if (state.criteria[prev[i]] === "yes") {
        delete state.criteria[prev[i]];
      }
    }
    var res = bridge.translateAmdpToCriteria(state.amdpSelected || []);
    var nextMapped = [];
    var cKeys = Object.keys(res.criteria || {});
    for (var k = 0; k < cKeys.length; k++) {
      var cid = cKeys[k];
      if (state.criteria[cid] !== "no") {
        state.criteria[cid] = "yes";
        nextMapped.push(cid);
      }
    }
    state.amdpMappedIds = nextMapped;
    return res;
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function compareCodes(a, b) {
    var ma = String(a).match(/^([A-Z])(\d+)(?:x)?(?:\.(\d+))?/);
    var mb = String(b).match(/^([A-Z])(\d+)(?:x)?(?:\.(\d+))?/);
    if (!ma || !mb) return String(a).localeCompare(String(b));
    if (ma[1] !== mb[1]) return ma[1].localeCompare(mb[1]);
    var na = parseInt(ma[2], 10);
    var nb = parseInt(mb[2], 10);
    if (na !== nb) return na - nb;
    var sa = ma[3] || "";
    var sb = mb[3] || "";
    if (sa !== sb) return sa.localeCompare(sb);
    return String(a).localeCompare(String(b));
  }

  function loadDraft() {
    try {
      var raw = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state.caseId = parsed.caseId || null;
        state.caseTitle = typeof parsed.caseTitle === "string" ? parsed.caseTitle : "";
        state.caseNotes = typeof parsed.caseNotes === "string" ? parsed.caseNotes : "";
        if (parsed.criteria && typeof parsed.criteria === "object") state.criteria = parsed.criteria;
        if (parsed.inputMode === "amdp" || parsed.inputMode === "tree") state.inputMode = parsed.inputMode;
        if (Array.isArray(parsed.amdpSelected)) state.amdpSelected = parsed.amdpSelected;
        if (Array.isArray(parsed.amdpMappedIds)) state.amdpMappedIds = parsed.amdpMappedIds;
        if (Array.isArray(parsed.openAmdpDoms)) state.openAmdpDoms = parsed.openAmdpDoms;
        if (Array.isArray(parsed.openSecs)) {
          state.openSecs = parsed.openSecs.filter(function (id) {
            return typeof id === "string" && id.indexOf("sec_") !== 0;
          });
        }
        if (Array.isArray(parsed.expandedCodes)) state.expandedCodes = parsed.expandedCodes;
        if (typeof parsed.globalSubstance === "string") state.globalSubstance = parsed.globalSubstance;
        if (typeof parsed.showExcluded === "boolean") state.showExcluded = parsed.showExcluded;
        if (parsed.entries && typeof parsed.entries === "object") state.entries = parsed.entries;
        if (state.amdpSelected && state.amdpSelected.length > 0) {
          syncAmdpToCriteria();
        }
      }
    } catch (e) {}
  }

  function saveDraft() {
    try {
      localStorage.setItem(
        DRAFT_STORAGE_KEY,
        JSON.stringify({
          caseId: state.caseId,
          caseTitle: state.caseTitle,
          caseNotes: state.caseNotes,
          criteria: state.criteria,
          inputMode: state.inputMode,
          amdpSelected: state.amdpSelected,
          amdpMappedIds: state.amdpMappedIds,
          openAmdpDoms: state.openAmdpDoms,
          openSecs: state.openSecs,
          expandedCodes: state.expandedCodes,
          globalSubstance: state.globalSubstance,
          showExcluded: state.showExcluded,
          entries: state.entries
        })
      );
    } catch (e) {}
  }

  function loadSavedCases() {
    try {
      var raw = localStorage.getItem(CASES_STORAGE_KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (e) {
      return [];
    }
  }

  function writeSavedCases(list) {
    try {
      localStorage.setItem(CASES_STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function getEntry(code) {
    if (!state.entries[code]) {
      state.entries[code] = {
        checks: {},
        substance: state.globalSubstance || "F10",
        specifiers: {},
        role: "",
        note: ""
      };
    }
    return state.entries[code];
  }

  function peekEntry(code) {
    return state.entries[code] || null;
  }

  function composeCode(disorder, entry) {
    var code = disorder.code;
    var e = entry || peekEntry(disorder.code);
    if (disorder.substancePicker) {
      var sub = (e && e.substance) || state.globalSubstance || "F10";
      code = code.replace(/^F1x/, sub);
    }
    if (disorder.specifiers && disorder.specifiers.length && e && e.specifiers) {
      for (var i = 0; i < disorder.specifiers.length; i++) {
        var sp = disorder.specifiers[i];
        var val = e.specifiers[sp.id];
        if (!val) continue;
        var redir = val.match(/→\s*(F\d{2}(?:\.\d{1,2})?)/);
        if (redir) {
          code = redir[1];
        } else {
          code = code + val;
        }
      }
    }
    return code;
  }

  function composeDisplayName(disorder, entry) {
    var name = disorder.name;
    var e = entry || peekEntry(disorder.code);
    if (disorder.substancePicker) {
      var data = getData();
      var subCode = (e && e.substance) || state.globalSubstance || "F10";
      var subObj = null;
      for (var i = 0; i < data.substances.length; i++) {
        if (data.substances[i].code === subCode) {
          subObj = data.substances[i];
          break;
        }
      }
      if (subObj) {
        name = name.replace(/durch psychotrope Substanzen/i, "durch " + subObj.name);
        if (name === disorder.name) {
          name = disorder.name + " (" + subObj.name + ")";
        }
      }
    }
    return name;
  }

  function resolveDisorderByCode(targetCode) {
    var data = getData();
    var i;
    for (i = 0; i < data.disorders.length; i++) {
      if (data.disorders[i].code === targetCode) return { disorder: data.disorders[i], substance: null };
    }
    if (/^F1[0-9]\.(\d)/.test(targetCode)) {
      var m = targetCode.match(/^(F1[0-9])\.(\d)/);
      var f1Code = "F1x." + m[2];
      for (i = 0; i < data.disorders.length; i++) {
        if (data.disorders[i].code === f1Code) {
          return { disorder: data.disorders[i], substance: m[1] };
        }
      }
    }
    var p3 = String(targetCode || "").slice(0, 3);
    for (i = 0; i < data.disorders.length; i++) {
      if (data.disorders[i].code.indexOf(p3) === 0) {
        return { disorder: data.disorders[i], substance: null };
      }
    }
    return null;
  }

  /* =====================================================================
   * WHO FULL CRITERIA EVALUATION (per disorder)
   * ===================================================================== */
  function evaluateDisorder(disorder, entry) {
    var e = entry || peekEntry(disorder.code);
    var checks = (e && e.checks) || {};
    var groupResults = [];
    var groupMap = {};
    var totalChecked = 0;
    var totalRequiredItems = 0;
    var totalRequiredYes = 0;
    var anyExclusionTriggered = false;
    var exclusionsTotal = 0;
    var exclusionsCleared = 0;
    var somaticInfo = null;

    for (var gi = 0; gi < disorder.groups.length; gi++) {
      var g = disorder.groups[gi];
      var yes = 0;
      var no = 0;
      var total = g.items.length;
      for (var ii = 0; ii < total; ii++) {
        var k = g.id + ":" + g.items[ii].id;
        var v = checks[k];
        if (v === "yes") yes++;
        else if (v === "no") no++;
      }
      var unanswered = total - yes - no;
      totalChecked += yes + no;

      var status = "pending";
      var label = "";

      if (g.rule === "all") {
        totalRequiredItems += total;
        totalRequiredYes += yes;
        if (no > 0) {
          status = "failed";
          label = yes + "/" + total + " (nicht erfüllt)";
        } else if (yes === total && total > 0) {
          status = "passed";
          label = yes + "/" + total + " ✓";
        } else {
          status = "pending";
          label = yes + "/" + total;
        }
      } else if (g.rule === "min") {
        var minReq = g.min || 1;
        totalRequiredItems += minReq;
        totalRequiredYes += Math.min(yes, minReq);
        if (yes >= minReq) {
          status = "passed";
          label = yes + "/" + total + " (mind. " + minReq + " ✓)";
        } else if (yes + unanswered < minReq) {
          status = "failed";
          label = yes + "/" + total + " (mind. " + minReq + " verfehlt)";
        } else {
          status = "pending";
          label = yes + "/" + total + " (mind. " + minReq + ")";
        }
      } else if (g.rule === "exclude") {
        exclusionsTotal += total;
        exclusionsCleared += no;
        if (yes > 0) {
          status = "excluded";
          anyExclusionTriggered = true;
          label = yes + " Ausschlussgrund aktiv ⛔";
        } else if (no === total && total > 0) {
          status = "passed";
          label = "Alle " + total + " ausgeschlossen ✓";
        } else {
          status = "pending";
          label = no + "/" + total + " geprüft";
        }
      } else {
        status = "optional";
        label = yes + "/" + total + " optional";
        if (g.somaticThreshold) {
          somaticInfo = {
            yes: yes,
            total: total,
            threshold: g.somaticThreshold,
            met: yes >= g.somaticThreshold
          };
          label =
            yes +
            "/" +
            total +
            (yes >= g.somaticThreshold
              ? " (≥ " + g.somaticThreshold + " → .x1)"
              : " (ab " + g.somaticThreshold + " → .x1)");
        }
      }

      var gr = {
        id: g.id,
        title: g.title,
        rule: g.rule,
        min: g.min || total,
        yes: yes,
        no: no,
        unanswered: unanswered,
        total: total,
        status: status,
        label: label
      };
      groupResults.push(gr);
      groupMap[g.id] = gr;
    }

    var orMemberIds = {};
    var orSets = disorder.orGroupSets || [];
    var allOrPassed = true;
    var anyOrFailed = false;
    var orSummaries = [];

    for (var os = 0; os < orSets.length; os++) {
      var setIds = orSets[os];
      var setPassed = false;
      var setAllFailed = true;
      for (var si = 0; si < setIds.length; si++) {
        orMemberIds[setIds[si]] = true;
        var gm = groupMap[setIds[si]];
        if (!gm) continue;
        if (gm.status === "passed") setPassed = true;
        if (gm.status !== "failed") setAllFailed = false;
      }
      if (!setPassed) allOrPassed = false;
      if (setAllFailed) anyOrFailed = true;
      orSummaries.push({ ids: setIds, passed: setPassed, failed: setAllFailed });
    }

    var allMandatoryPassed = true;
    var anyMandatoryFailed = false;
    for (var j = 0; j < groupResults.length; j++) {
      var r = groupResults[j];
      if (r.rule === "optional" || r.rule === "exclude") continue;
      if (orMemberIds[r.id]) continue;
      if (r.status === "failed") anyMandatoryFailed = true;
      if (r.status !== "passed") allMandatoryPassed = false;
    }

    var overall = "untouched";
    if (anyExclusionTriggered || anyMandatoryFailed || anyOrFailed) {
      overall = "excluded";
    } else if (allMandatoryPassed && allOrPassed && totalChecked > 0) {
      overall = "fulfilled";
    } else if (totalChecked > 0) {
      overall = "partial";
    }

    var pct = totalRequiredItems > 0 ? Math.min(100, Math.round((totalRequiredYes / totalRequiredItems) * 100)) : 0;

    return {
      overall: overall,
      totalChecked: totalChecked,
      pct: pct,
      groups: groupResults,
      groupMap: groupMap,
      orSummaries: orSummaries,
      anyExclusionTriggered: anyExclusionTriggered,
      exclusionsTotal: exclusionsTotal,
      exclusionsCleared: exclusionsCleared,
      somaticInfo: somaticInfo,
      role: (e && e.role) || ""
    };
  }

  /* =====================================================================
   * GLOBAL RANKING ENGINE (mirrors Freie Diagnose for all 164 F00–F99)
   * ===================================================================== */
  function getChildNodes(node) {
    return (node && (node.subgroups || node.children)) || [];
  }

  function collectTreeNodeIds(nodes, out) {
    var list = nodes || [];
    for (var i = 0; i < list.length; i++) {
      var n = list[i];
      if (n.id) out.push(n.id);
      var kids = getChildNodes(n);
      if (kids.length) collectTreeNodeIds(kids, out);
    }
    return out;
  }

  function buildCritMap(data) {
    var map = {};
    function walkNodes(nodes) {
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var items = n.items || [];
        for (var j = 0; j < items.length; j++) {
          map[items[j].id] = items[j];
        }
        var kids = getChildNodes(n);
        if (kids.length) walkNodes(kids);
      }
    }
    if (data.criteriaTree && data.criteriaTree.length) {
      walkNodes(data.criteriaTree);
    } else {
      walkNodes(data.criteriaSections || []);
    }
    return map;
  }

  function rankAllDisorders(criteriaOverride) {
    var data = getData();
    var critState = criteriaOverride || state.criteria || {};
    var critMap = buildCritMap(data);
    var profiles = data.profiles || {};

    var yesIds = [];
    var noIds = [];
    var keys = Object.keys(critState);
    for (var k = 0; k < keys.length; k++) {
      var cid = keys[k];
      if (!critMap[cid]) continue;
      if (critState[cid] === "yes") yesIds.push(cid);
      else if (critState[cid] === "no") noIds.push(cid);
    }
    var hasAnyActive = yesIds.length > 0 || noIds.length > 0;
    var activeTimeYes = yesIds.filter(function (id) {
      return critMap[id] && critMap[id].isTime;
    });

    var noSet = {};
    for (var ns0 = 0; ns0 < noIds.length; ns0++) noSet[noIds[ns0]] = true;

    var bridge = getAmdpBridge();
    var synByTargetCrit =
      hasAnyActive && bridge && typeof bridge.getSynonymMatches === "function"
        ? bridge.getSynonymMatches(state.amdpSelected || [], yesIds, critMap)
        : {};

    var results = [];
    for (var i = 0; i < data.disorders.length; i++) {
      var d = data.disorders[i];
      var prof = profiles[d.code] || { match: [], must: [], forbid: [], noSupports: [], times: [] };
      var ev = evaluateDisorder(d, peekEntry(d.code));

      var matchSet = {};
      var mArr = prof.match || [];
      for (var mi = 0; mi < mArr.length; mi++) matchSet[mArr[mi]] = true;

      var mustSet = {};
      var muArr = prof.must || [];
      for (var mui = 0; mui < muArr.length; mui++) mustSet[muArr[mui]] = true;

      var forbidSet = {};
      var fArr = prof.forbid || [];
      for (var fi = 0; fi < fArr.length; fi++) forbidSet[fArr[fi]] = true;

      var noSupSet = {};
      var nsArr = prof.noSupports || [];
      for (var nsi = 0; nsi < nsArr.length; nsi++) noSupSet[nsArr[nsi]] = true;

      var timesArr = prof.times || [];
      var timesSet = {};
      for (var ti = 0; ti < timesArr.length; ti++) timesSet[timesArr[ti]] = true;

      var matched = [];
      var matchedIdSet = {};
      var unmatchedYes = [];
      var excludedReasons = [];
      var supportiveNo = [];
      var neutralTimeCount = 0;

      for (var yi = 0; yi < yesIds.length; yi++) {
        var yid = yesIds[yi];
        var yObj = critMap[yid];
        if (forbidSet[yid]) {
          excludedReasons.push("Ausschluss: " + yObj.label);
        } else if (matchSet[yid] || (yObj.isTime && timesSet[yid])) {
          matched.push(yObj);
          matchedIdSet[yid] = true;
        } else if (yObj.isTime && timesArr.length === 0) {
          neutralTimeCount++;
        } else {
          unmatchedYes.push(yObj);
        }
      }

      for (var ni = 0; ni < noIds.length; ni++) {
        var nid = noIds[ni];
        var nObj = critMap[nid];
        if (mustSet[nid]) {
          excludedReasons.push("Fehlendes Kernkriterium: " + nObj.label);
        } else if (noSupSet[nid]) {
          supportiveNo.push(nObj);
        }
      }

      if (activeTimeYes.length > 0 && timesArr.length > 0) {
        var timeFits = false;
        for (var at = 0; at < activeTimeYes.length; at++) {
          if (timesSet[activeTimeYes[at]]) {
            timeFits = true;
            break;
          }
        }
        if (!timeFits) {
          excludedReasons.push("Zeitkriterium passt nicht (" + (d.duration || "WHO-Dauer") + ")");
        }
      }

      if (ev.overall === "excluded") {
        excludedReasons.push("WHO-Vollkriterien: Ausschluss / Pflichtkriterium verfehlt");
      }

      // Klinische Synonym-Treffer prüfen (nur für Kriterien in prof.match, die nicht bereits exakt getroffen, verneint oder verboten sind)
      var synonymMatched = [];
      if (hasAnyActive && excludedReasons.length === 0) {
        for (var smi = 0; smi < mArr.length; smi++) {
          var targetCid = mArr[smi];
          if (matchedIdSet[targetCid] || noSet[targetCid] || forbidSet[targetCid]) continue;
          var synHits = synByTargetCrit[targetCid];
          if (synHits && synHits.length) {
            synonymMatched.push({
              critId: targetCid,
              critLabel: critMap[targetCid] ? critMap[targetCid].label : targetCid,
              sources: synHits
            });
          }
        }
      }

      var hardExcluded = excludedReasons.length > 0;
      var zeroMatchExcluded =
        yesIds.length > 0 && matched.length === 0 && synonymMatched.length === 0 && ev.overall !== "fulfilled";
      var isExcluded = hardExcluded || zeroMatchExcluded;

      var totalMatched = matched.length + supportiveNo.length;
      var synonymOnly = !isExcluded && totalMatched === 0 && synonymMatched.length > 0 && ev.overall !== "fulfilled";
      var effectiveYesCount = yesIds.length - neutralTimeCount;
      var allYesMatched =
        effectiveYesCount > 0 && matched.length >= effectiveYesCount && unmatchedYes.length === 0 && !hardExcluded;
      var coverage = effectiveYesCount > 0 ? matched.length / effectiveYesCount : 0;

      var tier = 0;
      if (!hasAnyActive) {
        tier = 99;
      } else if (isExcluded) {
        tier = 0;
      } else if (allYesMatched || ev.overall === "fulfilled") {
        tier = 5;
      } else if (totalMatched >= 3) {
        tier = 4;
      } else if (totalMatched === 2) {
        tier = 3;
      } else if (totalMatched === 1) {
        tier = 2;
      } else if (synonymMatched.length > 0) {
        tier = 1;
      } else {
        tier = 0;
      }

      results.push({
        item: d,
        ev: ev,
        matched: matched,
        synonymMatched: synonymMatched,
        synonymOnly: synonymOnly,
        supportiveNo: supportiveNo,
        unmatchedYes: unmatchedYes,
        excludedReasons: excludedReasons,
        hardExcluded: hardExcluded,
        zeroMatchExcluded: zeroMatchExcluded,
        isExcluded: isExcluded,
        totalMatched: totalMatched,
        allYesMatched: allYesMatched,
        coverage: coverage,
        tier: tier
      });
    }

    if (!hasAnyActive) {
      results.sort(function (a, b) {
        return compareCodes(a.item.code, b.item.code);
      });
    } else {
      results.sort(function (a, b) {
        if (a.isExcluded !== b.isExcluded) return a.isExcluded ? 1 : -1;
        if (!a.isExcluded) {
          if (b.tier !== a.tier) return b.tier - a.tier;
          var af = a.ev.overall === "fulfilled" ? 1 : 0;
          var bf = b.ev.overall === "fulfilled" ? 1 : 0;
          if (bf !== af) return bf - af;
          if (b.totalMatched !== a.totalMatched) return b.totalMatched - a.totalMatched;
          if (b.coverage !== a.coverage) return b.coverage - a.coverage;
          if (b.synonymMatched.length !== a.synonymMatched.length) {
            return b.synonymMatched.length - a.synonymMatched.length;
          }
          if (b.ev.pct !== a.ev.pct) return b.ev.pct - a.ev.pct;
          return compareCodes(a.item.code, b.item.code);
        }
        if (a.hardExcluded !== b.hardExcluded) return a.hardExcluded ? 1 : -1;
        if (a.excludedReasons.length !== b.excludedReasons.length) {
          return a.excludedReasons.length - b.excludedReasons.length;
        }
        return compareCodes(a.item.code, b.item.code);
      });
    }

    return {
      hasAnyActive: hasAnyActive,
      yesIds: yesIds,
      noIds: noIds,
      critMap: critMap,
      results: results
    };
  }

  /* =====================================================================
   * STYLES (reusing Freie Diagnose tokens + WHO full-criteria styles)
   * ===================================================================== */
  function injectStyles() {
    if (document.getElementById("ifd-styles-v12")) return;
    ["ifd-styles", "ifd-styles-v2", "ifd-styles-v3", "ifd-styles-v4", "ifd-styles-v5", "ifd-styles-v6", "ifd-styles-v7", "ifd-styles-v8", "ifd-styles-v9", "ifd-styles-v10", "ifd-styles-v11"].forEach(function (oldId) {
      var el = document.getElementById(oldId);
      if (el && el.parentNode) el.parentNode.removeChild(el);
    });
    var css = [
      ".ifd-wrap { display: flex; flex-direction: column; gap: 14px; width: 100%; min-width: 0; max-width: 100%; overflow-x: hidden; }",
      ".ifd-wrap select { display: block; width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }",
      ".ifd-toast { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 9px; background: #ECFDF5; border: 1px solid #6EE7B7; color: #065F46; font-size: 0.78rem; font-weight: 700; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-filter-bar { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 240px); gap: 8px; margin-bottom: 8px; width: 100%; min-width: 0; max-width: 100%; }",
      "@media (max-width: 680px) { .ifd-filter-bar { grid-template-columns: minmax(0, 1fr); } }",
      ".ifd-overview-grid { display: grid; grid-template-columns: minmax(0, 1.75fr) minmax(0, 1fr); gap: 8px; width: 100%; min-width: 0; max-width: 100%; }",
      "@media (max-width: 720px) { .ifd-overview-grid { grid-template-columns: minmax(0, 1fr); } }",
      ".ifd-ov-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 9px 11px; display: flex; flex-direction: column; gap: 4px; width: 100%; min-width: 0; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-ov-card.time { background: #FFFBEB; border-color: #FDE68A; }",
      ".ifd-ov-lbl { font-size: 0.68rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; overflow-wrap: anywhere; }",
      ".ifd-ov-card.time .ifd-ov-lbl { color: #92400E; }",
      ".ifd-ov-txt { font-size: 0.78rem; color: #0F172A; line-height: 1.46; overflow-wrap: anywhere; }",
      ".ifd-ov-meta { display: flex; flex-direction: column; gap: 4px; font-size: 0.75rem; color: #78350F; line-height: 1.38; overflow-wrap: anywhere; }",
      ".ifd-ov-meta strong { color: #92400E; }",
      ".ifd-mode-sw { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 5px; margin-bottom: 9px; padding: 4px; border-radius: 10px; background: #F1F5F9; border: 1px solid #E2E8F0; width: 100%; max-width: 100%; }",
      ".ifd-mode-btn { border: none; background: transparent; color: #475569; border-radius: 7px; padding: 6px 8px; font-size: 0.75rem; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; justify-content: center; gap: 5px; transition: 0.14s; min-width: 0; max-width: 100%; text-align: center; line-height: 1.25; }",
      ".ifd-mode-btn:hover { color: #0F172A; }",
      ".ifd-mode-btn.act { background: #FFFFFF; color: #0F172A; box-shadow: 0 1px 3px rgba(15,23,42,.1); }",
      ".ifd-mode-btn.act.amdp { color: #0F766E; }",
      ".ifd-amdp-tag { display: inline-flex; flex-wrap: wrap; align-items: center; gap: 4px; margin-top: 3px; padding: 2px 6px; border-radius: 5px; font-size: 0.66rem; font-weight: 700; background: #F0FDFA; border: 1px solid #99F6E4; color: #115E59; line-height: 1.38; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-amdp-tag.partial { background: #F8FAFC; border-color: #CBD5E1; color: #475569; }",
      ".ifd-amdp-tag.anamnese { background: #F8FAFC; border-color: #E2E8F0; color: #64748B; font-weight: 600; }",
      ".ifd-amdp-more { display: inline-flex; align-items: center; gap: 2px; border: 1px solid #5EEAD4; background: #FFFFFF; color: #0F766E; border-radius: 4px; padding: 0 5px; font-size: 0.64rem; font-weight: 800; cursor: pointer; line-height: 1.45; vertical-align: baseline; }",
      ".ifd-amdp-more:hover { background: #CCFBF1; border-color: #14B8A6; }",
      ".ifd-amdp-tag.partial .ifd-amdp-more { border-color: #94A3B8; color: #334155; }",
      ".ifd-amdp-tag.partial .ifd-amdp-more:hover { background: #E2E8F0; }",
      ".fd-tier-syn { background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D; }",
      ".fd-score-pill.syn { background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D; }",
      ".fd-tag-syn { font-size: 0.68rem; font-weight: 700; padding: 2px 7px; border-radius: 6px; background: #FFFBEB; color: #92400E; border: 1px solid #FCD34D; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-syn-disclaimer { margin-top: 7px; padding: 6px 9px; border-radius: 8px; background: #FFFBEB; border: 1px solid #FCD34D; color: #78350F; font-size: 0.71rem; line-height: 1.44; overflow-wrap: anywhere; }",
      ".ifd-syn-disclaimer strong { color: #92400E; }",
      ".ifd-amdp-box { margin-bottom: 9px; padding: 9px 10px; border-radius: 10px; background: #F0FDFA; border: 1px solid #99F6E4; display: flex; flex-direction: column; gap: 7px; width: 100%; min-width: 0; max-width: 100%; overflow-x: hidden; }",
      ".ifd-amdp-imp-row { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-amdp-imp-row select { flex: 1 1 140px; min-width: 0; max-width: 100%; font-size: 0.76rem; padding: 5px 8px; border-radius: 7px; border: 1px solid #99F6E4; background: #FFFFFF; }",
      ".ifd-amdp-map { margin-bottom: 9px; padding: 8px 10px; border-radius: 10px; background: #EEF2FF; border: 1px solid #C7D2FE; display: flex; flex-direction: column; gap: 6px; width: 100%; min-width: 0; max-width: 100%; overflow-x: hidden; }",
      ".ifd-amdp-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 6px 8px; border-radius: 8px; border: 1px solid #E2E8F0; background: #FFFFFF; cursor: pointer; transition: 0.12s; min-width: 0; max-width: 100%; }",
      ".ifd-amdp-row:hover { border-color: #5EEAD4; background: #F0FDFA; }",
      ".ifd-amdp-row.sel { background: #ECFDF5; border-color: #6EE7B7; }",
      ".ifd-amdp-num { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.72rem; font-weight: 800; color: #0F766E; min-width: 26px; flex-shrink: 0; margin-top: 1px; }",
      ".ifd-amdp-src { font-size: 0.64rem; font-weight: 800; padding: 1px 5px; border-radius: 4px; background: #F1F5F9; color: #475569; border: 1px solid #CBD5E1; flex-shrink: 0; }",
      ".ifd-amdp-chk { width: 20px; height: 20px; border-radius: 6px; border: 1.5px solid #CBD5E1; background: #FFFFFF; color: #FFFFFF; display: inline-flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 800; flex-shrink: 0; margin-top: 1px; }",
      ".ifd-amdp-row.sel .ifd-amdp-chk { background: #059669; border-color: #059669; }",
      ".ifd-amdp-part-hdr { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; margin: 4px 0 6px; padding: 5px 9px; border-radius: 8px; background: #F0FDFA; border: 1px solid #99F6E4; color: #115E59; font-size: 0.72rem; font-weight: 800; letter-spacing: 0.02em; max-width: 100%; }",
      ".ifd-amdp-part-hdr.somat { margin-top: 12px; background: #FDF2F8; border-color: #FBCFE8; color: #9D174D; }",
      ".ifd-qtabs { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 9px; max-width: 100%; }",
      ".ifd-qtab { border: 1px solid #CBD5E1; background: #FFFFFF; color: #475569; border-radius: 8px; padding: 3px 9px; font-size: 0.72rem; font-weight: 700; cursor: pointer; max-width: 100%; }",
      ".ifd-qtab.act { background: #0F172A; border-color: #0F172A; color: #FFFFFF; }",
      ".ifd-subst-inline { margin: 2px 0 8px; padding: 8px 10px; border-radius: 9px; background: #FFF7ED; border: 1px solid #FDBA74; display: flex; flex-direction: column; gap: 5px; width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-subst-inline label { font-size: 0.72rem; font-weight: 800; color: #9A3412; }",
      ".ifd-dom-sub { font-size: 0.69rem; font-weight: 500; color: #64748B; line-height: 1.3; margin-top: 2px; text-align: left; overflow-wrap: anywhere; }",
      ".ifd-tree-children { display: flex; flex-direction: column; gap: 6px; min-width: 0; max-width: 100%; }",
      ".ifd-subgrp { border: 1px solid #E2E8F0; border-left-width: 3px; border-radius: 9px; background: #FFFFFF; overflow: hidden; min-width: 0; max-width: 100%; }",
      ".ifd-subgrp-l2 { background: #F8FAFC; border-left-width: 2.5px; margin-top: 2px; }",
      ".ifd-subgrp-btn { width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 8px; padding: 7px 10px; background: #F8FAFC; border: none; cursor: pointer; text-align: left; font-size: 0.79rem; font-weight: 700; color: #1E293B; min-width: 0; }",
      ".ifd-subgrp-btn:hover { background: #F1F5F9; }",
      ".ifd-subgrp-l2 > .ifd-subgrp-btn { background: #F1F5F9; font-size: 0.76rem; padding: 6px 9px; color: #334155; }",
      ".ifd-subgrp-l2 > .ifd-subgrp-btn:hover { background: #E2E8F0; }",
      ".ifd-subgrp-body { padding: 6px 8px 8px; display: flex; flex-direction: column; gap: 5px; background: #FFFFFF; border-top: 1px solid #E2E8F0; min-width: 0; max-width: 100%; }",
      ".ifd-act-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-bottom: 9px; padding: 7px 8px; border-radius: 9px; background: #F8FAFC; border: 1px solid #E2E8F0; max-height: 108px; overflow-y: auto; max-width: 100%; }",
      ".ifd-act-chip { display: inline-flex; align-items: center; gap: 5px; padding: 2px 7px; border-radius: 7px; font-size: 0.7rem; font-weight: 700; background: #ECFDF5; border: 1px solid #86EFAC; color: #065F46; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-act-chip.no { background: #FEF2F2; border-color: #FCA5A5; color: #991B1B; }",
      ".ifd-act-chip.amdp { background: #F0FDFA; border-color: #5EEAD4; color: #115E59; }",
      ".ifd-act-chip button { border: none; background: transparent; color: inherit; cursor: pointer; font-weight: 800; padding: 0 2px; line-height: 1; opacity: 0.75; flex-shrink: 0; }",
      ".ifd-act-chip button:hover { opacity: 1; }",
      ".ifd-who-pill { font-size: 0.69rem; font-weight: 800; padding: 2px 8px; border-radius: 999px; white-space: nowrap; max-width: 100%; }",
      ".ifd-who-pill.fulfilled { background: #D1FAE5; color: #065F46; border: 1px solid #6EE7B7; }",
      ".ifd-who-pill.partial { background: #FEF3C7; color: #92400E; border: 1px solid #FCD34D; }",
      ".ifd-who-pill.excluded { background: #FEE2E2; color: #991B1B; border: 1px solid #FCA5A5; }",
      ".ifd-role-btn { border: 1.5px solid #C7D2FE; background: #EEF2FF; color: #3730A3; border-radius: 7px; padding: 3px 7px; font-size: 0.71rem; font-weight: 800; cursor: pointer; }",
      ".ifd-role-btn.sub { border-color: #5EEAD4; background: #F0FDFA; color: #0F766E; }",
      ".ifd-who-box { margin-top: 10px; padding-top: 11px; border-top: 1.5px solid #E2E8F0; display: flex; flex-direction: column; gap: 10px; width: 100%; min-width: 0; max-width: 100%; overflow-x: hidden; overflow-wrap: anywhere; }",
      ".ifd-who-box > * { width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-who-box select, .ifd-who-box textarea { display: block; width: 100%; max-width: 100%; min-width: 0; box-sizing: border-box; }",
      ".ifd-who-box select { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }",
      ".ifd-en-name { font-size: 0.75rem; color: #64748B; font-style: italic; min-width: 0; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-meta-chips { display: flex; flex-wrap: wrap; gap: 5px; max-width: 100%; }",
      ".ifd-meta-chip { font-size: 0.72rem; font-weight: 600; padding: 2px 8px; border-radius: 7px; background: #F8FAFC; border: 1px solid #E2E8F0; color: #334155; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-banner { border-radius: 10px; padding: 10px 12px; border: 1.5px solid #E2E8F0; background: #F8FAFC; width: 100%; min-width: 0; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-banner.fulfilled { background: #ECFDF5; border-color: #6EE7B7; color: #065F46; }",
      ".ifd-banner.partial { background: #FFFBEB; border-color: #FCD34D; color: #92400E; }",
      ".ifd-banner.excluded { background: #FEF2F2; border-color: #FCA5A5; color: #991B1B; }",
      ".ifd-banner-title { font-size: 0.82rem; font-weight: 800; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; min-width: 0; max-width: 100%; }",
      ".ifd-banner-title > span { min-width: 0; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-banner-chips { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 6px; max-width: 100%; }",
      ".ifd-gchip { font-size: 0.7rem; font-weight: 700; padding: 2px 7px; border-radius: 6px; background: rgba(255,255,255,.8); border: 1px solid rgba(15,23,42,.12); color: #1E293B; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-gchip.ok { background: #D1FAE5; border-color: #6EE7B7; color: #065F46; }",
      ".ifd-gchip.bad { background: #FEE2E2; border-color: #FCA5A5; color: #991B1B; }",
      ".ifd-spec-box { background: #F8FAFC; border: 1.5px solid #CBD5E1; border-radius: 10px; padding: 9px 11px; display: flex; flex-direction: column; gap: 6px; width: 100%; min-width: 0; max-width: 100%; overflow-x: hidden; }",
      ".ifd-spec-box > div { width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-spec-title { font-size: 0.76rem; font-weight: 800; color: #1E293B; overflow-wrap: anywhere; }",
      ".ifd-group { border: 1.5px solid #E2E8F0; border-radius: 10px; overflow: hidden; background: #FFFFFF; width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-group.passed { border-color: #86EFAC; }",
      ".ifd-group.failed, .ifd-group.excluded { border-color: #FCA5A5; }",
      ".ifd-group-hdr { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 6px; padding: 8px 11px; background: #F8FAFC; border-bottom: 1px solid #E2E8F0; min-width: 0; max-width: 100%; }",
      ".ifd-group-hdr > div { min-width: 0; max-width: 100%; }",
      ".ifd-group.passed .ifd-group-hdr { background: #ECFDF5; border-bottom-color: #A7F3D0; }",
      ".ifd-group.failed .ifd-group-hdr, .ifd-group.excluded .ifd-group-hdr { background: #FEF2F2; border-bottom-color: #FECACA; }",
      ".ifd-group-title { font-size: 0.8rem; font-weight: 800; color: #0F172A; overflow-wrap: anywhere; }",
      ".ifd-group-note { font-size: 0.73rem; color: #475569; padding: 6px 11px 0; line-height: 1.4; overflow-wrap: anywhere; }",
      ".ifd-group-body { padding: 7px 9px 9px; display: flex; flex-direction: column; gap: 5px; width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-crit { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; padding: 7px 9px; border-radius: 8px; border: 1px solid #E2E8F0; background: #FFFFFF; width: 100%; min-width: 0; max-width: 100%; }",
      ".ifd-crit.yes, .ifd-crit.ex-ok { background: #ECFDF5; border-color: #86EFAC; }",
      ".ifd-crit.no, .ifd-crit.ex-hit { background: #FEF2F2; border-color: #FCA5A5; }",
      ".ifd-crit-txt { font-size: 0.79rem; color: #0F172A; line-height: 1.4; flex: 1; min-width: 0; max-width: 100%; overflow-wrap: anywhere; word-break: break-word; }",
      ".ifd-crit-txt > div { min-width: 0; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-crit-hint { font-size: 0.71rem; color: #64748B; margin-top: 2px; overflow-wrap: anywhere; }",
      ".ifd-toggles { display: flex; flex-wrap: wrap; gap: 4px; flex-shrink: 0; max-width: 100%; }",
      ".ifd-tbtn { border: 1.5px solid #CBD5E1; background: #FFFFFF; color: #475569; border-radius: 7px; padding: 4px 8px; font-size: 0.72rem; font-weight: 700; cursor: pointer; white-space: nowrap; max-width: 100%; }",
      "@media (max-width: 640px) { .ifd-crit { flex-direction: column; align-items: stretch; gap: 6px; padding: 8px; } .ifd-toggles { width: 100%; justify-content: flex-end; flex-shrink: 1; } .ifd-tbtn { white-space: normal; text-align: center; } .ifd-who-pill { white-space: normal; } .ifd-mode-btn { font-size: 0.71rem; padding: 6px 5px; } .ifd-group-hdr { padding: 8px 9px; } .ifd-group-body { padding: 6px 7px 8px; } .ifd-banner { padding: 8px 10px; } .ifd-spec-box, .ifd-ref-card { padding: 8px 9px; } }",
      ".ifd-tbtn.yes:hover { border-color: #10B981; color: #059669; }",
      ".ifd-tbtn.no:hover { border-color: #EF4444; color: #DC2626; }",
      ".ifd-tbtn.yes.act { background: #059669; border-color: #059669; color: #FFFFFF; }",
      ".ifd-tbtn.no.act { background: #DC2626; border-color: #DC2626; color: #FFFFFF; }",
      ".ifd-som-hint { margin: 7px 9px 0; padding: 7px 10px; border-radius: 8px; background: #EEF2FF; border: 1px solid #A5B4FC; color: #3730A3; font-size: 0.75rem; font-weight: 700; display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-ref-card { background: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 10px; padding: 10px 12px; display: flex; flex-direction: column; gap: 8px; width: 100%; min-width: 0; max-width: 100%; overflow-x: hidden; overflow-wrap: anywhere; }",
      ".ifd-ref-card > div { min-width: 0; max-width: 100%; }",
      ".ifd-ref-h { font-size: 0.72rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.04em; color: #475569; margin-bottom: 3px; }",
      ".ifd-ref-p { font-size: 0.78rem; color: #1E293B; line-height: 1.46; overflow-wrap: anywhere; }",
      ".ifd-ref-cols { display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); gap: 8px; width: 100%; min-width: 0; max-width: 100%; }",
      "@media (max-width: 680px) { .ifd-ref-cols { grid-template-columns: minmax(0, 1fr); } }",
      ".ifd-dd-jump { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.73rem; font-weight: 800; padding: 2px 7px; border-radius: 6px; border: 1.5px solid #A5B4FC; background: #EEF2FF; color: #3730A3; cursor: pointer; white-space: nowrap; flex-shrink: 0; }",
      ".ifd-dd-jump:hover { background: #4F46E5; color: #FFFFFF; border-color: #4F46E5; }",
      ".ifd-coding-note { padding: 8px 10px; border-radius: 8px; background: #FFFBEB; border: 1px solid #FDE68A; color: #78350F; font-size: 0.76rem; line-height: 1.44; overflow-wrap: anywhere; }",
      ".ifd-flash { box-shadow: 0 0 0 3px rgba(79,70,229,.35) !important; border-color: #4F46E5 !important; }",
      /* Grouped family view & segmented toggle */
      ".ifd-view-seg { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 9px; background: #F1F5F9; border: 1px solid #E2E8F0; flex-shrink: 0; }",
      ".ifd-view-btn { border: none; background: transparent; color: #475569; font-size: 0.72rem; font-weight: 700; padding: 5px 10px; border-radius: 6px; cursor: pointer; white-space: nowrap; transition: background 0.14s, color 0.14s; }",
      ".ifd-view-btn:hover { color: #0F172A; }",
      ".ifd-view-btn.act { background: #FFFFFF; color: #0F172A; box-shadow: 0 1px 2px rgba(15,23,42,.08); }",
      ".ifd-fam-meta { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; font-size: 0.73rem; color: #64748B; margin-top: 3px; font-variant-numeric: tabular-nums; }",
      ".ifd-fam-likely { margin-top: 6px; padding: 6px 9px; border-radius: 8px; background: #F8FAFC; border: 1px solid #CBD5E1; font-size: 0.75rem; color: #1E293B; line-height: 1.4; }",
      ".ifd-fam-likely strong { color: #1E3A8A; }",
      ".ifd-fam-done { margin-top: 6px; padding: 6px 9px; border-radius: 8px; background: #ECFDF5; border: 1px solid #86EFAC; font-size: 0.75rem; color: #065F46; line-height: 1.4; display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }",
      ".ifd-explore-btn { display: inline-flex; align-items: center; justify-content: center; border: 1px solid #312E81; background: #4F46E5; color: #FFFFFF; border-radius: 8px; padding: 6px 12px; font-size: 0.74rem; font-weight: 700; line-height: 1.2; cursor: pointer; white-space: nowrap; transition: background 0.14s, border-color 0.14s, color 0.14s; }",
      ".ifd-explore-btn:hover { background: #4338CA; }",
      ".ifd-explore-btn.ifd-exp-muted { background: #FFFFFF; color: #3730A3; border-color: #A5B4FC; }",
      ".ifd-explore-btn.ifd-exp-muted:hover { background: #EEF2FF; border-color: #818CF8; }",
      /* Progressive 3-step Exploration Window Modal */
      ".ifd-exp-backdrop { position: fixed; inset: 0; z-index: 9999; background: rgba(15, 23, 42, 0.52); backdrop-filter: blur(2px); display: flex; align-items: center; justify-content: center; padding: 14px; }",
      ".ifd-exp-modal { width: 100%; max-width: 860px; max-height: calc(100vh - 28px); background: #FFFFFF; border: 1px solid #CBD5E1; border-radius: 14px; box-shadow: 0 24px 60px rgba(15, 23, 42, 0.25); display: flex; flex-direction: column; overflow: hidden; }",
      ".ifd-exp-hdr { padding: 14px 18px 12px; border-bottom: 1px solid #E2E8F0; background: #FFFFFF; display: flex; align-items: flex-start; justify-content: space-between; gap: 12px; flex-shrink: 0; }",
      ".ifd-exp-title-row { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; }",
      ".ifd-exp-code { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.82rem; font-weight: 800; color: #3730A3; font-variant-numeric: tabular-nums; }",
      ".ifd-exp-title { font-size: 1.04rem; font-weight: 800; color: #0F172A; line-height: 1.25; }",
      ".ifd-exp-sub { font-size: 0.76rem; color: #64748B; margin-top: 3px; line-height: 1.38; font-variant-numeric: tabular-nums; }",
      ".ifd-exp-close { border: 1px solid #CBD5E1; background: #FFFFFF; color: #475569; border-radius: 8px; padding: 6px 11px; font-size: 0.76rem; font-weight: 700; cursor: pointer; white-space: nowrap; flex-shrink: 0; }",
      ".ifd-exp-close:hover { background: #F1F5F9; color: #0F172A; }",
      ".ifd-exp-steps { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); border-bottom: 1px solid #E2E8F0; background: #F8FAFC; flex-shrink: 0; }",
      ".ifd-exp-step { border: none; border-bottom: 2px solid transparent; background: transparent; padding: 10px 12px; cursor: pointer; text-align: left; display: flex; align-items: center; justify-content: space-between; gap: 6px; font-size: 0.78rem; font-weight: 700; color: #64748B; transition: background 0.14s, color 0.14s; min-width: 0; }",
      ".ifd-exp-step:hover { background: #F1F5F9; color: #0F172A; }",
      ".ifd-exp-step.act { background: #FFFFFF; color: #0F172A; border-bottom-color: #4F46E5; }",
      ".ifd-exp-step-cnt { font-family: 'IBM Plex Mono', ui-monospace, monospace; font-size: 0.71rem; font-variant-numeric: tabular-nums; color: #475569; white-space: nowrap; }",
      ".ifd-exp-step.act .ifd-exp-step-cnt { color: #4F46E5; font-weight: 800; }",
      ".ifd-exp-body { flex: 1 1 auto; overflow-y: auto; overflow-x: hidden; padding: 16px 18px 20px; display: flex; flex-direction: column; gap: 16px; background: #FFFFFF; }",
      ".ifd-exp-banner { padding: 10px 13px; border-radius: 9px; background: #F8FAFC; border: 1px solid #E2E8F0; font-size: 0.78rem; color: #334155; line-height: 1.45; font-variant-numeric: tabular-nums; }",
      ".ifd-exp-sec { border-bottom: 1px solid #E2E8F0; padding-bottom: 14px; display: flex; flex-direction: column; gap: 8px; }",
      ".ifd-exp-sec:last-child { border-bottom: none; padding-bottom: 4px; }",
      ".ifd-exp-sec-hdr { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; }",
      ".ifd-exp-sec-btn { border: none; background: transparent; padding: 0; cursor: pointer; text-align: left; display: flex; align-items: center; gap: 8px; flex: 1; min-width: 0; }",
      ".ifd-exp-sec-title { font-size: 0.86rem; font-weight: 800; color: #0F172A; line-height: 1.3; }",
      ".ifd-exp-sec-note { font-size: 0.74rem; color: #64748B; line-height: 1.4; }",
      ".ifd-exp-rows { display: flex; flex-direction: column; gap: 5px; }",
      ".ifd-exp-row { display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; padding: 8px 10px; border-radius: 8px; border: 1px solid #E2E8F0; background: #FFFFFF; transition: background 0.12s, border-color 0.12s; }",
      ".ifd-exp-row.yes, .ifd-exp-row.ex-ok { background: #ECFDF5; border-color: #86EFAC; }",
      ".ifd-exp-row.no, .ifd-exp-row.ex-hit { background: #FEF2F2; border-color: #FCA5A5; }",
      ".ifd-exp-row-txt { flex: 1; min-width: 0; font-size: 0.8rem; color: #0F172A; line-height: 1.42; overflow-wrap: anywhere; }",
      ".ifd-exp-row-meta { font-size: 0.71rem; color: #64748B; margin-top: 2px; }",
      ".ifd-exp-ftr { padding: 12px 18px; border-top: 1px solid #E2E8F0; background: #F8FAFC; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px; flex-shrink: 0; }",
      /* Verdict buckets in Step 3 */
      ".ifd-verd-sec { display: flex; flex-direction: column; gap: 8px; }",
      ".ifd-verd-hdr { display: flex; align-items: center; justify-content: space-between; font-size: 0.8rem; font-weight: 800; padding-bottom: 6px; border-bottom: 1px solid #E2E8F0; font-variant-numeric: tabular-nums; }",
      ".ifd-verd-hdr.ok { color: #065F46; border-bottom-color: #A7F3D0; }",
      ".ifd-verd-hdr.near { color: #92400E; border-bottom-color: #FDE68A; }",
      ".ifd-verd-hdr.open { color: #475569; }",
      ".ifd-verd-hdr.excl { color: #991B1B; border-bottom-color: #FECACA; }",
      ".ifd-verd-row { padding: 11px 13px; border-radius: 10px; border: 1px solid #E2E8F0; background: #FFFFFF; display: flex; flex-direction: column; gap: 7px; }",
      ".ifd-verd-row.ok { background: #F0FDF4; border-color: #86EFAC; }",
      ".ifd-verd-row.ok.superseded { background: #F8FAFC; border-color: #CBD5E1; opacity: 0.88; }",
      ".ifd-verd-row.near { background: #FFFBEB; border-color: #FDE68A; }",
      ".ifd-verd-row.excl { background: #FEF2F2; border-color: #FECACA; opacity: 0.88; }",
      ".ifd-verd-top { display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 8px; }",
      ".ifd-verd-reason { font-size: 0.76rem; color: #334155; line-height: 1.42; }",
      /* Diagnosis '?' short-description buttons & inline info box inside Exploration Window */
      ".ifd-exp-info-btn { width: 22px; height: 22px; border-radius: 999px; border: 1px solid #CBD5E1; background: #FFFFFF; color: #475569; font-size: 0.72rem; font-weight: 800; line-height: 1; display: inline-flex; align-items: center; justify-content: center; cursor: pointer; flex-shrink: 0; padding: 0; transition: background 0.14s, color 0.14s, border-color 0.14s; vertical-align: middle; }",
      ".ifd-exp-info-btn:hover { background: #EEF2FF; border-color: #818CF8; color: #3730A3; }",
      ".ifd-exp-info-btn.act { background: #4F46E5; border-color: #4F46E5; color: #FFFFFF; }",
      ".ifd-exp-info-box { padding: 10px 12px; border-radius: 9px; background: #F8FAFC; border: 1px solid #CBD5E1; display: flex; flex-direction: column; gap: 5px; width: 100%; max-width: 100%; overflow-wrap: anywhere; }",
      ".ifd-exp-info-hdr { display: flex; align-items: flex-start; justify-content: space-between; gap: 8px; font-size: 0.78rem; font-weight: 800; color: #0F172A; line-height: 1.35; }",
      ".ifd-exp-info-close { border: none; background: transparent; color: #64748B; font-size: 0.8rem; font-weight: 800; cursor: pointer; padding: 0 3px; line-height: 1; flex-shrink: 0; }",
      ".ifd-exp-info-close:hover { color: #0F172A; }",
      ".ifd-exp-info-txt { font-size: 0.78rem; color: #1E293B; line-height: 1.48; }",
      ".ifd-exp-info-meta { font-size: 0.72rem; color: #64748B; line-height: 1.4; font-variant-numeric: tabular-nums; }",
      ".ifd-exp-info-subs { display: flex; flex-wrap: wrap; gap: 5px; margin-top: 3px; padding-top: 6px; border-top: 1px solid #E2E8F0; }",
      ".ifd-exp-info-subbtn { border: 1px solid #CBD5E1; background: #FFFFFF; color: #334155; border-radius: 6px; padding: 3px 7px; font-size: 0.7rem; font-weight: 700; cursor: pointer; font-family: 'IBM Plex Mono', ui-monospace, monospace; transition: background 0.12s, color 0.12s, border-color 0.12s; white-space: nowrap; }",
      ".ifd-exp-info-subbtn:hover { background: #EEF2FF; border-color: #818CF8; color: #3730A3; }",
      ".ifd-exp-info-subbtn.act { background: #4F46E5; border-color: #4F46E5; color: #FFFFFF; }",
      ".ifd-exp-info-subdetail { margin-top: 4px; padding-top: 7px; border-top: 1px solid #E2E8F0; display: flex; flex-direction: column; gap: 3px; }",
      "@media (max-width: 640px) { .ifd-exp-backdrop { padding: 6px; } .ifd-exp-modal { max-height: calc(100vh - 12px); border-radius: 12px; } .ifd-exp-hdr { padding: 11px 12px; } .ifd-exp-body { padding: 12px; } .ifd-exp-ftr { padding: 10px 12px; } .ifd-exp-step { padding: 9px 7px; font-size: 0.72rem; flex-direction: column; align-items: flex-start; gap: 2px; } .ifd-exp-row { flex-direction: column; align-items: stretch; gap: 6px; } .ifd-exp-info-btn { width: 26px; height: 26px; font-size: 0.76rem; } }"
    ].join("\n");
    var st = document.createElement("style");
    st.id = "ifd-styles-v12";
    st.textContent = css;
    document.head.appendChild(st);
  }

  function showToast(msg) {
    state.toast = msg;
    if (state.toastTimer) clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(function () {
      state.toast = "";
      render();
    }, 2600);
    render();
  }

  /* =====================================================================
   * REPORT EXPORT & LOCAL CASE PERSISTENCE
   * ===================================================================== */
  function buildClinicalReport() {
    var data = getData();
    var rank = rankAllDisorders();
    var lines = [];
    var now = new Date();
    var dateStr =
      now.toLocaleDateString("de-CH") +
      " " +
      now.toLocaleTimeString("de-CH", { hour: "2-digit", minute: "2-digit" });

    lines.push("ICD-10 VOLL-DIAGNOSTIK (WHO Kapitel V(F), F00–F99) — KLINISCHER BERICHT");
    lines.push("=====================================================================");
    lines.push("Fallbezeichnung: " + (state.caseTitle.trim() || "(ohne Titel)"));
    lines.push("Erstellt am:     " + dateStr);
    if (state.caseNotes.trim()) lines.push("Fallnotizen:     " + state.caseNotes.trim());
    lines.push("");

    lines.push("1. ERFASSTE KRITERIEN & SYMPTOME (SCREENING)");
    lines.push("---------------------------------------------------------------------");
    if (rank.yesIds.length) {
      lines.push("  ✓ Zutreffend (" + rank.yesIds.length + "):");
      for (var yi = 0; yi < rank.yesIds.length; yi++) {
        lines.push("    • " + rank.critMap[rank.yesIds[yi]].label);
      }
    }
    if (rank.noIds.length) {
      lines.push("  ✕ Verneint / Ausgeschlossen (" + rank.noIds.length + "):");
      for (var ni = 0; ni < rank.noIds.length; ni++) {
        lines.push("    • " + rank.critMap[rank.noIds[ni]].label);
      }
    }
    if (!rank.yesIds.length && !rank.noIds.length) {
      lines.push("  (keine globalen Screening-Kriterien markiert)");
    }
    var bridgeRep = getAmdpBridge();
    if (bridgeRep && state.amdpSelected && state.amdpSelected.length) {
      var psychIds = state.amdpSelected.filter(function (id) { return id <= 100; });
      var somatIds = state.amdpSelected.filter(function (id) { return id > 100; });
      lines.push("  Überführter AMDP-Befund (" + state.amdpSelected.length + " Merkmale, 1–140):");
      if (psychIds.length) {
        lines.push(
          "    Psychisch (1–100): " +
            psychIds
              .map(function (id) {
                var s = bridgeRep.byId[id];
                return s ? s.id + " " + s.name : String(id);
              })
              .join(", ")
        );
      }
      if (somatIds.length) {
        lines.push(
          "    Somatisch (101–140): " +
            somatIds
              .map(function (id) {
                var s = bridgeRep.byId[id];
                return s ? s.id + " " + s.name : String(id);
              })
              .join(", ")
        );
      }
    }
    lines.push("");

    var mains = [];
    var subs = [];
    var checkedOthers = [];

    for (var i = 0; i < data.disorders.length; i++) {
      var d = data.disorders[i];
      var e = peekEntry(d.code);
      if (!e) continue;
      var ev = evaluateDisorder(d, e);
      var obj = { d: d, e: e, ev: ev, code: composeCode(d, e), name: composeDisplayName(d, e) };
      if (e.role === "main") mains.push(obj);
      else if (e.role === "sub") subs.push(obj);
      else if (ev.totalChecked > 0 || (e.note && e.note.trim())) checkedOthers.push(obj);
    }

    function pushDiagSection(title, list) {
      lines.push(title);
      lines.push("---------------------------------------------------------------------");
      if (!list.length) {
        lines.push("  (keine)");
        lines.push("");
        return;
      }
      for (var k = 0; k < list.length; k++) {
        var it = list[k];
        var stLabel =
          it.ev.overall === "fulfilled"
            ? "WHO-VOLLKRITERIEN ERFÜLLT"
            : it.ev.overall === "excluded"
            ? "WHO-AUSSCHLUSS / NICHT ERFÜLLT"
            : it.ev.overall === "partial"
            ? "WHO-CHECKLISTE TEILWEISE (" + it.ev.pct + " %)"
            : "WHO-CHECKLISTE OFFEN";
        lines.push("• " + it.code + " — " + it.name + " [" + stLabel + "]");
        if (it.ev.totalChecked > 0) {
          for (var g = 0; g < it.d.groups.length; g++) {
            var grp = it.d.groups[g];
            var gr = it.ev.groupMap[grp.id];
            lines.push("    " + grp.title + ": " + gr.label);
            for (var ii = 0; ii < grp.items.length; ii++) {
              var ck = it.e.checks[grp.id + ":" + grp.items[ii].id];
              if (!ck) continue;
              var mark =
                grp.rule === "exclude"
                  ? ck === "no"
                    ? "✓ Ausgeschlossen"
                    : "⛔ AUSSCHLUSSGRUND VORHANDEN"
                  : ck === "yes"
                  ? "✓ Erfüllt"
                  : "✕ Nicht erfüllt";
              lines.push("      [" + mark + "] " + grp.items[ii].text);
            }
          }
        }
        if (it.e.note && it.e.note.trim()) {
          lines.push("    Klinische Notiz: " + it.e.note.trim());
        }
        lines.push("");
      }
    }

    pushDiagSection("2. FESTGELEGTE HAUPTDIAGNOSE(N)", mains);
    pushDiagSection("3. FESTGELEGTE NEBENDIAGNOSE(N) / KOMORBIDITÄTEN", subs);

    var lockedAll = mains.concat(subs);
    if (lockedAll.length) {
      var agg = collectDDAndComorb(lockedAll, rank.results);
      if (agg.ddList.length) {
        lines.push("4. WICHTIGE DIFFERENTIALDIAGNOSEN (DD)");
        lines.push("---------------------------------------------------------------------");
        for (var di = 0; di < agg.ddList.length; di++) {
          var dd = agg.ddList[di];
          lines.push(
            "  ↔ " + dd.displayCode + (dd.displayName ? " — " + dd.displayName : "") + ": " + dd.notes.join(" · ")
          );
        }
        lines.push("");
      }
      if (agg.comorbList.length) {
        lines.push("5. WAHRSCHEINLICHE KOMORBIDITÄTEN");
        lines.push("---------------------------------------------------------------------");
        for (var ci = 0; ci < agg.comorbList.length; ci++) {
          var cm = agg.comorbList[ci];
          lines.push(
            "  + " + cm.displayCode + (cm.displayName ? " — " + cm.displayName : "") + ": " + cm.notes.join(" · ")
          );
        }
        lines.push("");
      }
    }

    if (checkedOthers.length) {
      pushDiagSection("6. WEITERE GEPRÜFTE WHO-KANDIDATEN", checkedOthers);
    }

    return lines.join("\n");
  }

  function saveCurrentCase(asNew) {
    var cases = loadSavedCases();
    var nowIso = new Date().toISOString();
    var data = getData();
    var lockedSummary = [];
    for (var i = 0; i < data.disorders.length; i++) {
      var d = data.disorders[i];
      var e = peekEntry(d.code);
      if (e && (e.role === "main" || e.role === "sub")) {
        lockedSummary.push((e.role === "main" ? "HD " : "ND ") + composeCode(d, e));
      }
    }
    var title = state.caseTitle.trim();
    if (!title) {
      title = lockedSummary.length
        ? "Fall · " + lockedSummary.slice(0, 3).join(", ")
        : "ICD-10 Fall vom " + new Date().toLocaleDateString("de-CH");
      state.caseTitle = title;
    }

    var cleanEntries = {};
    var keys = Object.keys(state.entries);
    for (var k = 0; k < keys.length; k++) {
      var ek = keys[k];
      var ent = state.entries[ek];
      if (!ent) continue;
      var hasChecks = ent.checks && Object.keys(ent.checks).length > 0;
      var hasSpecs =
        ent.specifiers &&
        Object.keys(ent.specifiers).some(function (sk) {
          return !!ent.specifiers[sk];
        });
      if (hasChecks || hasSpecs || ent.role || (ent.note && ent.note.trim())) {
        cleanEntries[ek] = JSON.parse(JSON.stringify(ent));
      }
    }

    var critCount = Object.keys(state.criteria).filter(function (ck) {
      return state.criteria[ck] === "yes" || state.criteria[ck] === "no";
    }).length;

    if (!asNew && state.caseId) {
      var found = false;
      for (var c = 0; c < cases.length; c++) {
        if (cases[c].id === state.caseId) {
          cases[c].title = title;
          cases[c].notes = state.caseNotes;
          cases[c].updatedAt = nowIso;
          cases[c].lockedSummary = lockedSummary;
          cases[c].critCount = critCount;
          cases[c].criteria = JSON.parse(JSON.stringify(state.criteria));
          cases[c].amdpSelected = (state.amdpSelected || []).slice();
          cases[c].amdpMappedIds = (state.amdpMappedIds || []).slice();
          cases[c].globalSubstance = state.globalSubstance;
          cases[c].entries = cleanEntries;
          found = true;
          break;
        }
      }
      if (!found) asNew = true;
    }

    if (asNew || !state.caseId) {
      var newId = "ifd_" + Date.now() + "_" + Math.floor(Math.random() * 1000);
      state.caseId = newId;
      cases.unshift({
        id: newId,
        title: title,
        notes: state.caseNotes,
        createdAt: nowIso,
        updatedAt: nowIso,
        lockedSummary: lockedSummary,
        critCount: critCount,
        criteria: JSON.parse(JSON.stringify(state.criteria)),
        amdpSelected: (state.amdpSelected || []).slice(),
        amdpMappedIds: (state.amdpMappedIds || []).slice(),
        globalSubstance: state.globalSubstance,
        entries: cleanEntries
      });
    }

    writeSavedCases(cases);
    saveDraft();
    showToast(asNew ? "✓ Als neuen Fall lokal gespeichert" : "✓ Fall lokal aktualisiert");
  }

  function loadCaseById(id) {
    var cases = loadSavedCases();
    for (var i = 0; i < cases.length; i++) {
      if (cases[i].id === id) {
        var c = cases[i];
        state.caseId = c.id;
        state.caseTitle = c.title || "";
        state.caseNotes = c.notes || "";
        state.criteria = JSON.parse(JSON.stringify(c.criteria || {}));
        state.amdpSelected = Array.isArray(c.amdpSelected) ? c.amdpSelected.slice() : [];
        state.amdpMappedIds = Array.isArray(c.amdpMappedIds) ? c.amdpMappedIds.slice() : [];
        state.globalSubstance = c.globalSubstance || "F10";
        state.entries = JSON.parse(JSON.stringify(c.entries || {}));
        state.expandedCodes = [];
        state.showSaved = false;
        state.confirmDeleteId = null;
        state.confirmReset = false;
        if (state.amdpSelected && state.amdpSelected.length > 0) {
          syncAmdpToCriteria();
        }
        saveDraft();
        showToast("✓ Fall «" + c.title + "» geladen");
        return;
      }
    }
  }

  function deleteCaseById(id) {
    var cases = loadSavedCases().filter(function (c) {
      return c.id !== id;
    });
    writeSavedCases(cases);
    if (state.caseId === id) {
      state.caseId = null;
      saveDraft();
    }
    state.confirmDeleteId = null;
    showToast("✓ Gespeicherten Fall gelöscht");
  }

  function resetCase() {
    state.caseId = null;
    state.caseTitle = "";
    state.caseNotes = "";
    state.criteria = {};
    state.amdpSelected = [];
    state.amdpMappedIds = [];
    state.amdpSearch = "";
    state.amdpPasteText = "";
    state.showAmdpPaste = false;
    state.entries = {};
    state.expandedCodes = [];
    state.critSearch = "";
    state.diagSearch = "";
    state.blockFilter = "ALL";
    state.quickFilter = "all";
    state.confirmReset = false;
    saveDraft();
    showToast("✓ Neuer leerer Fall gestartet");
  }

  /* =====================================================================
   * DD & COMORBIDITY AGGREGATION (Step 3)
   * ===================================================================== */
  function collectDDAndComorb(lockedItems, rankedResults) {
    var data = getData();
    var lockedCodes = {};
    for (var li = 0; li < lockedItems.length; li++) {
      lockedCodes[lockedItems[li].d.code] = true;
    }

    var scoreLookup = {};
    for (var ri = 0; ri < rankedResults.length; ri++) {
      scoreLookup[rankedResults[ri].item.code] = rankedResults[ri];
    }

    var ddMap = {};
    var comorbMap = {};

    for (var i = 0; i < lockedItems.length; i++) {
      var lk = lockedItems[i];
      var d = lk.d;
      var fromLabel = composeCode(d, lk.e);

      // 1. Differential diagnoses from WHO disorder.dd
      var dds = d.dd || [];
      for (var di = 0; di < dds.length; di++) {
        var ddItem = dds[di];
        var res = resolveDisorderByCode(ddItem.code);
        var canonCode = res ? res.disorder.code : ddItem.code;
        if (lockedCodes[canonCode]) continue;
        var mapKey = res ? canonCode : ddItem.code;
        if (!ddMap[mapKey]) {
          ddMap[mapKey] = {
            rawCode: ddItem.code,
            canonCode: res ? canonCode : null,
            displayCode: res ? composeCode(res.disorder, peekEntry(canonCode)) : ddItem.code,
            displayName: res ? composeDisplayName(res.disorder, peekEntry(canonCode)) : "",
            substance: res ? res.substance : null,
            from: [fromLabel],
            notes: [ddItem.note]
          };
        } else {
          if (ddMap[mapKey].from.indexOf(fromLabel) === -1) ddMap[mapKey].from.push(fromLabel);
          if (ddMap[mapKey].notes.indexOf(ddItem.note) === -1) ddMap[mapKey].notes.push(ddItem.note);
        }
      }

      // 2. Probable Comorbidities from exact + block tables
      var exactCm = (data.comorbExact && data.comorbExact[d.code]) || [];
      var blockCm = (data.comorbByBlock && data.comorbByBlock[d.block]) || [];
      var allCm = exactCm.concat(blockCm);
      for (var ci = 0; ci < allCm.length; ci++) {
        var cmItem = allCm[ci];
        var cres = resolveDisorderByCode(cmItem.code);
        var cCanon = cres ? cres.disorder.code : cmItem.code;
        if (lockedCodes[cCanon]) continue;
        var cKey = cres ? cCanon : cmItem.code;
        if (!comorbMap[cKey]) {
          comorbMap[cKey] = {
            rawCode: cmItem.code,
            canonCode: cres ? cCanon : null,
            displayCode: cres ? composeCode(cres.disorder, peekEntry(cCanon)) : cmItem.code,
            displayName: cres ? composeDisplayName(cres.disorder, peekEntry(cCanon)) : "",
            substance: cres ? cres.substance : null,
            from: [fromLabel],
            notes: [cmItem.note]
          };
        } else {
          if (comorbMap[cKey].from.indexOf(fromLabel) === -1) comorbMap[cKey].from.push(fromLabel);
          if (comorbMap[cKey].notes.indexOf(cmItem.note) === -1) comorbMap[cKey].notes.push(cmItem.note);
        }
      }
    }

    function sortEntries(objMap) {
      var arr = Object.keys(objMap).map(function (k) {
        return objMap[k];
      });
      arr.sort(function (a, b) {
        var ra = a.canonCode ? scoreLookup[a.canonCode] : null;
        var rb = b.canonCode ? scoreLookup[b.canonCode] : null;
        var sa = ra && !ra.isExcluded ? ra.totalMatched : -1;
        var sb = rb && !rb.isExcluded ? rb.totalMatched : -1;
        if (sb !== sa) return sb - sa;
        return compareCodes(a.displayCode, b.displayCode);
      });
      return arr;
    }

    return {
      ddList: sortEntries(ddMap),
      comorbList: sortEntries(comorbMap),
      scoreLookup: scoreLookup
    };
  }

  /* =====================================================================
   * HELPER: OPEN & SCROLL TO A SPECIFIC DISORDER'S FULL CRITERIA
   * ===================================================================== */
  function openAndFocusDisorder(targetCode, substanceOverride) {
    var resolved = resolveDisorderByCode(targetCode);
    if (!resolved) return;
    var code = resolved.disorder.code;
    if (substanceOverride || resolved.substance) {
      var ent = getEntry(code);
      ent.substance = substanceOverride || resolved.substance;
    }
    var famReg = getFamilyRegistry(getData());
    if (state.diagViewMode === "families" && famReg && famReg.codeToFamilyId[code]) {
      state.exploreFamilyId = famReg.codeToFamilyId[code];
      state.exploreStep = 1;
      state.exploreSubtypeOrder = [];
      state.exploreOpenSecs = {};
      state.exploreFocusSub = code;
      state.exploreInfoKey = "";
      state.exploreInfoSubCode = "";
      saveDraft();
      render();
      return;
    }
    if (state.expandedCodes.indexOf(code) === -1) {
      state.expandedCodes.push(code);
    }
    // Ensure it is visible in the ranking list
    state.showExcluded = true;
    if (state.blockFilter !== "ALL" && resolved.disorder.block !== state.blockFilter) {
      state.blockFilter = "ALL";
    }
    if (state.quickFilter !== "all") {
      state.quickFilter = "all";
    }
    if (state.diagSearch) {
      state.diagSearch = "";
    }
    saveDraft();
    render();
    var cardEl = document.getElementById("ifd-card-" + code.replace(/[^a-zA-Z0-9_-]/g, "_"));
    var scrollEl = document.getElementById("ifd-diag-scroll");
    if (cardEl && scrollEl) {
      var relTop = cardEl.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top + scrollEl.scrollTop - 12;
      scrollEl.scrollTop = Math.max(0, relTop);
      try {
        scrollEl.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) {}
      cardEl.classList.add("ifd-flash");
      setTimeout(function () {
        if (cardEl) cardEl.classList.remove("ifd-flash");
      }, 1600);
    }
  }

  function matchesDiagSearch(disorder, q, blockObj) {
    if (!q) return true;
    var hay = [
      disorder.code,
      composeCode(disorder, peekEntry(disorder.code)),
      disorder.name,
      disorder.enName,
      disorder.summary,
      disorder.duration || "",
      blockObj ? blockObj.name + " " + blockObj.code : "",
      (disorder.includes || []).join(" "),
      (disorder.keywords || []).join(" ")
    ]
      .join(" ")
      .toLowerCase();
    if (hay.indexOf(q) !== -1) return true;
    for (var gi = 0; gi < disorder.groups.length; gi++) {
      var g = disorder.groups[gi];
      for (var ii = 0; ii < g.items.length; ii++) {
        if (g.items[ii].text.toLowerCase().indexOf(q) !== -1) return true;
      }
    }
    return false;
  }

  /* =====================================================================
   * RENDER EXPANDED FULL WHO CRITERIA PANEL INSIDE A RANKED CARD
   * ===================================================================== */
  function renderWhoChecklistHtml(d, ev, data, entryOverride, opts) {
    var ent = entryOverride || getEntry(d.code);
    var composedCode = composeCode(d, ent);
    var hideDdJump = !!(opts && opts.hideDdJump);
    var extraFooterHtml = (opts && opts.extraFooterHtml) || "";

    // Substance selector for F1x.*
    var substHtml = "";
    if (d.substancePicker) {
      var subOpts = "";
      for (var si = 0; si < data.substances.length; si++) {
        var sb = data.substances[si];
        subOpts +=
          '<option value="' +
          esc(sb.code) +
          '"' +
          ((ent.substance || state.globalSubstance) === sb.code ? " selected" : "") +
          ">" +
          esc(sb.code) +
          " · " +
          esc(sb.name) +
          " (" +
          esc(sb.en) +
          ")</option>";
      }
      substHtml =
        '<div class="ifd-spec-box" style="background:#FFF7ED;border-color:#FDBA74;">' +
        '<div class="ifd-spec-title" style="color:#9A3412;">⚗️ 3. Stelle · Substanzklasse (F10–F19) — Code aktualisiert sich live</div>' +
        '<select data-subst-code="' +
        esc(d.code) +
        '">' +
        subOpts +
        "</select>" +
        "</div>";
    }

    // WHO Banner
    var bannerTitle =
      ev.overall === "fulfilled"
        ? "✅ Alle erforderlichen WHO ICD-10 Vollkriterien erfüllt!"
        : ev.overall === "excluded"
        ? "⛔ WHO-Vollkriterien nicht erfüllt oder Ausschlusskriterium aktiv"
        : ev.overall === "partial"
        ? "🟡 WHO-Prüfung läuft — noch fehlende Pflichtkriterien (" + ev.pct + " %)"
        : "📋 Vollständige WHO ICD-10 Kriterienprüfung (Blue Book)";

    var bannerSub = "";
    if (ev.overall === "fulfilled" && ev.exclusionsTotal > 0 && ev.exclusionsCleared < ev.exclusionsTotal) {
      bannerSub =
        '<div style="font-size:0.73rem;margin-top:3px;opacity:0.9;">Hinweis: ' +
        (ev.exclusionsTotal - ev.exclusionsCleared) +
        " Ausschlusskriterium/-kriterien noch nicht mit «Nein (OK)» bestätigt.</div>";
    }

    var gChipsHtml = "";
    for (var gc = 0; gc < ev.groups.length; gc++) {
      var grc = ev.groups[gc];
      var gcCls =
        grc.status === "passed"
          ? " ok"
          : grc.status === "failed" || grc.status === "excluded"
          ? " bad"
          : "";
      gChipsHtml +=
        '<span class="ifd-gchip' +
        gcCls +
        '">' +
        esc(grc.title.split("(")[0].trim().slice(0, 30)) +
        ": " +
        esc(grc.label) +
        "</span>";
    }

    var bannerHtml =
      '<div class="ifd-banner ' +
      ev.overall +
      '">' +
      '<div class="ifd-banner-title"><span>' +
      bannerTitle +
      '</span><span style="font-family:IBM Plex Mono,monospace;font-size:0.78rem;">' +
      esc(composedCode) +
      "</span></div>" +
      bannerSub +
      '<div class="ifd-banner-chips">' +
      gChipsHtml +
      "</div></div>";

    // Criteria groups
    var groupsHtml = "";
    for (var gi = 0; gi < d.groups.length; gi++) {
      var grp = d.groups[gi];
      var gRes = ev.groupMap[grp.id];
      var isExcl = grp.rule === "exclude";
      var gQuickBtn = isExcl
        ? '<button type="button" class="btn btn-sm" data-wgrp-no="' +
          esc(d.code) +
          "|" +
          esc(grp.id) +
          '">✓ Alle ausgeschlossen</button>'
        : '<button type="button" class="btn btn-sm" data-wgrp-yes="' +
          esc(d.code) +
          "|" +
          esc(grp.id) +
          '">✓ Alle erfüllt</button>';
      var gClearBtn =
        gRes.yes + gRes.no > 0
          ? '<button type="button" class="btn btn-sm" data-wgrp-clr="' +
            esc(d.code) +
            "|" +
            esc(grp.id) +
            '" title="Gruppe zurücksetzen">↺</button>'
          : "";

      var itemsHtml = "";
      for (var ii = 0; ii < grp.items.length; ii++) {
        var it = grp.items[ii];
        var ckKey = grp.id + ":" + it.id;
        var ckVal = ent.checks[ckKey] || "";
        var rowCls = "";
        if (isExcl) {
          if (ckVal === "no") rowCls = " ex-ok";
          else if (ckVal === "yes") rowCls = " ex-hit";
        } else {
          if (ckVal === "yes") rowCls = " yes";
          else if (ckVal === "no") rowCls = " no";
        }

        var btnHtml = isExcl
          ? '<button type="button" class="ifd-tbtn yes' +
            (ckVal === "no" ? " act" : "") +
            '" data-wchk="' +
            esc(d.code) +
            "|" +
            esc(ckKey) +
            '" data-wval="no">✓ Nein (OK)</button>' +
            '<button type="button" class="ifd-tbtn no' +
            (ckVal === "yes" ? " act" : "") +
            '" data-wchk="' +
            esc(d.code) +
            "|" +
            esc(ckKey) +
            '" data-wval="yes">⛔ Ja (Ausschluss)</button>'
          : '<button type="button" class="ifd-tbtn yes' +
            (ckVal === "yes" ? " act" : "") +
            '" data-wchk="' +
            esc(d.code) +
            "|" +
            esc(ckKey) +
            '" data-wval="yes">✓ Ja</button>' +
            '<button type="button" class="ifd-tbtn no' +
            (ckVal === "no" ? " act" : "") +
            '" data-wchk="' +
            esc(d.code) +
            "|" +
            esc(ckKey) +
            '" data-wval="no">✕ Nein</button>';

        itemsHtml +=
          '<div class="ifd-crit' +
          rowCls +
          '">' +
          '<div class="ifd-crit-txt"><div>' +
          esc(it.text) +
          "</div>" +
          (it.hint ? '<div class="ifd-crit-hint">' + esc(it.hint) + "</div>" : "") +
          "</div>" +
          '<div class="ifd-toggles">' +
          btnHtml +
          "</div></div>";
      }

      var somHtml = "";
      if (grp.somaticThreshold && ev.somaticInfo && ev.somaticInfo.met) {
        somHtml =
          '<div class="ifd-som-hint">' +
          "<span>✨ Somatisches Syndrom erfüllt (" +
          ev.somaticInfo.yes +
          "/" +
          ev.somaticInfo.total +
          " ≥ " +
          ev.somaticInfo.threshold +
          ") → 5. Stelle .x1 empfohlen!</span>" +
          '<button type="button" class="btn btn-sm btn-p" data-apply-som="' +
          esc(d.code) +
          '">5. Stelle .x1 setzen</button>' +
          "</div>";
      }

      groupsHtml +=
        '<div class="ifd-group ' +
        gRes.status +
        '">' +
        '<div class="ifd-group-hdr">' +
        '<div><span class="ifd-group-title">' +
        esc(grp.title) +
        '</span> <span style="font-size:0.72rem;font-weight:700;color:#475569;">· ' +
        esc(gRes.label) +
        "</span></div>" +
        '<div class="row" style="gap:4px;">' +
        gQuickBtn +
        gClearBtn +
        "</div></div>" +
        (grp.note ? '<div class="ifd-group-note">' + esc(grp.note) + "</div>" : "") +
        somHtml +
        '<div class="ifd-group-body">' +
        itemsHtml +
        "</div></div>";
    }

    // Specifiers (4th/5th char)
    var specHtml = "";
    if (d.specifiers && d.specifiers.length) {
      var spRows = "";
      for (var spi = 0; spi < d.specifiers.length; spi++) {
        var sp = d.specifiers[spi];
        var curVal = (ent.specifiers && ent.specifiers[sp.id]) || "";
        var hasEmptyOpt = sp.options.length > 0 && (sp.options[0].suffix === "" || sp.options[0].code === "");
        var spOpts = hasEmptyOpt ? "" : '<option value="">— Nicht spezifiziert —</option>';
        for (var oi = 0; oi < sp.options.length; oi++) {
          var op = sp.options[oi];
          var opVal = op.suffix !== undefined ? op.suffix : op.code || "";
          spOpts +=
            '<option value="' +
            esc(opVal) +
            '"' +
            (curVal === opVal ? " selected" : "") +
            ">" +
            esc(op.label) +
            "</option>";
        }
        spRows +=
          '<div><label class="tx-xs bld" style="color:#475569;display:block;margin-bottom:3px;">' +
          esc(sp.label) +
          '</label><select data-wspec="' +
          esc(d.code) +
          "|" +
          esc(sp.id) +
          '">' +
          spOpts +
          "</select></div>";
      }
      specHtml =
        '<div class="ifd-spec-box">' +
        '<div class="ifd-spec-title">🔢 4./5. Stelle · WHO-Verlaufs- &amp; Zusatzcodierung</div>' +
        spRows +
        "</div>";
    }

    // Reference block: Summary, Includes/Excludes, Coding Notes, clickable DD
    var incHtml = (d.includes || []).length
      ? '<div><div class="ifd-ref-h">Inklusive (Enthält)</div><div class="ifd-ref-p">' +
        d.includes.map(esc).join(" · ") +
        "</div></div>"
      : "";
    var excHtml = (d.excludes || []).length
      ? '<div><div class="ifd-ref-h">Exklusive (Ausschlüsse)</div><div class="ifd-ref-p">' +
        d.excludes.map(esc).join(" · ") +
        "</div></div>"
      : "";

    var ddRowsHtml = "";
    if (!hideDdJump && d.dd && d.dd.length) {
      for (var ddi = 0; ddi < d.dd.length; ddi++) {
        var ddObj = d.dd[ddi];
        ddRowsHtml +=
          '<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:7px;padding:6px 8px;border-radius:8px;background:#FFFFFF;border:1px solid #E2E8F0;font-size:0.76rem;color:#1E293B;min-width:0;max-width:100%;">' +
          '<button type="button" class="ifd-dd-jump" data-open-dd="' +
          esc(ddObj.code) +
          '">' +
          esc(ddObj.code) +
          " ↗</button>" +
          '<span style="flex:1;min-width:0;overflow-wrap:break-word;">' +
          esc(ddObj.note) +
          "</span></div>";
      }
    }

    var overviewTimeRows = "";
    if (d.duration) {
      overviewTimeRows += "<div>⏱️ <strong>Zeitkriterium:</strong> " + esc(d.duration) + "</div>";
    }
    if (d.onset) {
      overviewTimeRows += "<div>📅 <strong>Beginn:</strong> " + esc(d.onset) + "</div>";
    }
    if (d.course) {
      overviewTimeRows += "<div>📈 <strong>Verlauf:</strong> " + esc(d.course) + "</div>";
    }
    if (!overviewTimeRows) {
      overviewTimeRows = "<div>⏱️ Kein starres Mindest-Zeitkriterium angegeben.</div>";
    }

    var overviewHtml =
      '<div class="ifd-overview-grid">' +
      '<div class="ifd-ov-card">' +
      '<div class="ifd-ov-lbl">🩺 Klinisches Bild (Überblick · WHO Blue Book)</div>' +
      '<div class="ifd-ov-txt">' +
      esc(d.summary || "Keine Kurzbeschreibung hinterlegt.") +
      "</div></div>" +
      '<div class="ifd-ov-card time">' +
      '<div class="ifd-ov-lbl">⏱️ Zeitkriterium &amp; Verlauf</div>' +
      '<div class="ifd-ov-meta">' +
      overviewTimeRows +
      "</div></div>" +
      "</div>";

    var refHtml =
      '<div class="ifd-ref-card">' +
      (incHtml || excHtml ? '<div class="ifd-ref-cols">' + incHtml + excHtml + "</div>" : "") +
      (d.codingNotes
        ? '<div class="ifd-coding-note"><strong>💡 Codierhinweis:</strong> ' + esc(d.codingNotes) + "</div>"
        : "") +
      (ddRowsHtml
        ? '<div style="min-width:0;max-width:100%;"><div class="ifd-ref-h">Direkte Differentialdiagnosen (Klick öffnet Vollkriterien)</div><div style="display:flex;flex-direction:column;gap:5px;min-width:0;max-width:100%;">' +
          ddRowsHtml +
          "</div></div>"
        : "") +
      '<div><div class="ifd-ref-h">Klinische Einzelnotiz zu ' +
      esc(composedCode) +
      '</div><textarea rows="2" data-wnote="' +
      esc(d.code) +
      '" placeholder="z.B. Begründung, Verlauf, Fremdanamnese, Ausschlussdiagnostik...">' +
      esc(ent.note || "") +
      "</textarea></div>" +
      "</div>";

    return (
      '<div class="ifd-who-box">' +
      '<div class="bet" style="gap:8px;">' +
      '<div class="ifd-en-name">WHO: ' +
      esc(d.enName || "") +
      "</div>" +
      (ev.totalChecked > 0
        ? '<button type="button" class="btn btn-sm" data-wreset-diag="' +
          esc(d.code) +
          '">↺ Checkliste leeren</button>'
        : "") +
      "</div>" +
      overviewHtml +
      substHtml +
      bannerHtml +
      groupsHtml +
      specHtml +
      refHtml +
      extraFooterHtml +
      "</div>"
    );
  }

  /* =====================================================================
   * PROGRESSIVES EXPLORATIONSFENSTER (Familien-Check & Unterform-Auswertung)
   * ===================================================================== */
  var activeExploreItemMap = {};

  function getExploreCheckVal(targets) {
    if (!targets || !targets.length) return "";
    for (var i = 0; i < targets.length; i++) {
      var ent = peekEntry(targets[i].code);
      if (ent && ent.checks && ent.checks[targets[i].key]) {
        return ent.checks[targets[i].key];
      }
    }
    return "";
  }

  function setTargetsValue(targets, val) {
    for (var i = 0; i < targets.length; i++) {
      var ent = getEntry(targets[i].code);
      if (!val) delete ent.checks[targets[i].key];
      else ent.checks[targets[i].key] = val;
    }
  }

  // Automatische Synchronisation abgeleiteter Depressions-Kriterien (F33 r1, Somatisches Syndrom .x1)
  function syncDepressionDerivedChecks() {
    var f320 = peekEntry("F32.0");
    var ck = (f320 && f320.checks) || {};
    var mainYes = 0;
    var mainNo = 0;
    ["m1", "m2", "m3"].forEach(function (id) {
      if (ck["f320_main:" + id] === "yes") mainYes++;
      else if (ck["f320_main:" + id] === "no") mainNo++;
    });
    var addYes = 0;
    var addNo = 0;
    ["a1", "a2", "a3", "a4", "a5", "a6", "a7"].forEach(function (id) {
      if (ck["f320_add:" + id] === "yes") addYes++;
      else if (ck["f320_add:" + id] === "no") addNo++;
    });
    var durVal = ck["f320_time:t1"] || "";

    // Synchronisiere f330_rec:r1, f331_rec:r1, f332_rec:r1 anhand Dauer + Haupt-/Zusatzsymptome
    var recChecks = [
      { code: "F33.0", key: "f330_rec:r1", ok: durVal === "yes" && mainYes >= 2 && addYes >= 2, fail: durVal === "no" || mainNo > 1 || addNo > 5 },
      { code: "F33.1", key: "f331_rec:r1", ok: durVal === "yes" && mainYes >= 2 && addYes >= 4, fail: durVal === "no" || mainNo > 1 || addNo > 3 },
      { code: "F33.2", key: "f332_rec:r1", ok: durVal === "yes" && mainYes >= 3 && addYes >= 4, fail: durVal === "no" || mainNo > 0 || addNo > 3 }
    ];
    for (var i = 0; i < recChecks.length; i++) {
      var rc = recChecks[i];
      var rEnt = getEntry(rc.code);
      if (rc.ok) rEnt.checks[rc.key] = "yes";
      else if (rc.fail) rEnt.checks[rc.key] = "no";
      else delete rEnt.checks[rc.key];
    }

    // Somatisches Syndrom (.x1) automatisch setzen wenn ≥ 4 von 8 zutreffen
    var somYes = 0;
    ["sm1", "sm2", "sm3", "sm4", "sm5", "sm6", "sm7", "sm8"].forEach(function (id) {
      if (ck["f320_som:" + id] === "yes") somYes++;
    });
    if (somYes >= 4) {
      var somCodes = ["F32.0", "F32.1", "F32.2", "F33.0", "F33.1"];
      for (var si = 0; si < somCodes.length; si++) {
        var res = resolveDisorderByCode(somCodes[si]);
        if (!res || !res.disorder.specifiers) continue;
        var sEnt = getEntry(somCodes[si]);
        sEnt.specifiers = sEnt.specifiers || {};
        for (var spI = 0; spI < res.disorder.specifiers.length; spI++) {
          var sp = res.disorder.specifiers[spI];
          for (var opI = 0; opI < sp.options.length; opI++) {
            var sVal = sp.options[opI].suffix !== undefined ? sp.options[opI].suffix : sp.options[opI].code || "";
            if (sVal === "1" || sVal === ".1") {
              sEnt.specifiers[sp.id] = sVal;
              break;
            }
          }
        }
      }
    }
  }

  function applyExploreItemCheck(famId, item, clickedVal) {
    if (!item) return;
    var nextVal = item.val === clickedVal ? "" : clickedVal;

    if (famId === "fam_f32_dep") {
      if (item.specialAction === "dep_recurrent") {
        // Frühere depressive Episode: Ja -> F33 aktiv, F32 ausgeschlossen; Nein -> F33 ausgeschlossen, F32 frei (sofern keine Manie)
        setTargetsValue(item.targets, nextVal);
        var f330e = peekEntry("F33.0");
        var maniaYes = !!(f330e && f330e.checks && f330e.checks["f330_excl:e1"] === "yes");
        var f32PrevTargets = [
          { code: "F32.0", key: "f320_excl:e1" },
          { code: "F32.1", key: "f321_excl:e1" },
          { code: "F32.2", key: "f322_excl:e2" },
          { code: "F32.3", key: "f323_excl:e2" }
        ];
        if (nextVal === "yes") setTargetsValue(f32PrevTargets, "yes");
        else if (nextVal === "no") setTargetsValue(f32PrevTargets, maniaYes ? "yes" : "no");
        else setTargetsValue(f32PrevTargets, maniaYes ? "yes" : "");
        syncDepressionDerivedChecks();
        return;
      }
      if (item.specialAction === "dep_mania_excl") {
        setTargetsValue(item.targets, nextVal);
        var f330r = peekEntry("F33.0");
        var recYes = !!(f330r && f330r.checks && f330r.checks["f330_rec:r2"] === "yes");
        var f32ManTargets = [
          { code: "F32.0", key: "f320_excl:e1" },
          { code: "F32.1", key: "f321_excl:e1" },
          { code: "F32.2", key: "f322_excl:e2" },
          { code: "F32.3", key: "f323_excl:e2" }
        ];
        if (nextVal === "yes") setTargetsValue(f32ManTargets, "yes");
        else if (nextVal === "no") setTargetsValue(f32ManTargets, recYes ? "yes" : "no");
        else setTargetsValue(f32ManTargets, recYes ? "yes" : "");
        syncDepressionDerivedChecks();
        return;
      }
      if (item.specialAction === "dep_remitted") {
        var r334 = getEntry("F33.4");
        if (nextVal === "yes") {
          r334.checks["f334_core:c1"] = "yes";
          r334.checks["f334_core:c2"] = "yes";
        } else if (nextVal === "no") {
          r334.checks["f334_core:c2"] = "no";
        } else {
          delete r334.checks["f334_core:c1"];
          delete r334.checks["f334_core:c2"];
        }
        return;
      }
      if (item.specialAction === "dep_func_level") {
        if (nextVal === "yes") {
          getEntry("F32.0").checks["f320_time:t2"] = item.funcLevel === "mild" ? "yes" : "no";
          getEntry("F32.1").checks["f321_time:t2"] = item.funcLevel === "mod" ? "yes" : "no";
          getEntry("F32.2").checks["f322_time:t2"] = item.funcLevel === "sev" ? "yes" : "no";
        } else {
          setTargetsValue(item.targets, nextVal);
        }
        syncDepressionDerivedChecks();
        return;
      }
      if (item.specialAction === "dep_psych_item") {
        setTargetsValue(item.targets, nextVal);
        var e323 = peekEntry("F32.3");
        var ck323 = (e323 && e323.checks) || {};
        var anyPYes = ck323["f323_psych:p1"] === "yes" || ck323["f323_psych:p2"] === "yes" || ck323["f323_psych:p3"] === "yes";
        var allPNo = ck323["f323_psych:p1"] === "no" && ck323["f323_psych:p2"] === "no" && ck323["f323_psych:p3"] === "no";
        var p333 = getEntry("F33.3");
        var e322 = getEntry("F32.2");
        var e332 = getEntry("F33.2");
        if (anyPYes) {
          p333.checks["f333_psych:p1"] = "yes";
          e322.checks["f322_excl:e1"] = "yes";
          e332.checks["f332_excl:e1"] = "yes";
        } else if (allPNo) {
          p333.checks["f333_psych:p1"] = "no";
          e322.checks["f322_excl:e1"] = "no";
          e332.checks["f332_excl:e1"] = "no";
        } else {
          delete p333.checks["f333_psych:p1"];
          delete e322.checks["f322_excl:e1"];
          delete e332.checks["f332_excl:e1"];
        }
        syncDepressionDerivedChecks();
        return;
      }
      setTargetsValue(item.targets, nextVal);
      syncDepressionDerivedChecks();
      return;
    }

    setTargetsValue(item.targets, nextVal);
  }

  function renderExploreModalHtml(data, famEntry) {
    var fx = getFamilyExplorer();
    if (!fx || !famEntry) return "";
    var fam = famEntry.family;
    var members = famEntry.members.map(function (m) { return m.item; });

    // Reihenfolge der Unterformen beim Öffnen einfrieren, damit beim Ankreuzen nichts umherspringt!
    if (!state.exploreSubtypeOrder || state.exploreSubtypeOrder.length !== famEntry.sortedMembers.length) {
      state.exploreSubtypeOrder = famEntry.sortedMembers.map(function (m) { return m.item.code; });
    }
    var memberResByCode = {};
    for (var mri = 0; mri < famEntry.members.length; mri++) {
      memberResByCode[famEntry.members[mri].item.code] = famEntry.members[mri];
    }
    var frozenOrderedMembers = [];
    for (var foi = 0; foi < state.exploreSubtypeOrder.length; foi++) {
      var mMatch = memberResByCode[state.exploreSubtypeOrder[foi]];
      if (mMatch) frozenOrderedMembers.push(mMatch);
    }
    if (frozenOrderedMembers.length !== famEntry.members.length) {
      frozenOrderedMembers = famEntry.sortedMembers;
    }

    var plan =
      fam.mode === "depression"
        ? fx.buildDepressionPlan(members, getExploreCheckVal)
        : fx.buildAutoPlan(fam, members, frozenOrderedMembers, getExploreCheckVal);

    var verdict = fx.evaluateFamilyVerdict(fam, members, evaluateDisorder, peekEntry, composeCode, composeDisplayName);
    var evByCode = {};
    for (var vi = 0; vi < verdict.all.length; vi++) evByCode[verdict.all[vi].code] = verdict.all[vi];

    // Registriere Items für Klick-Handler
    activeExploreItemMap = {};
    var s1Answered = 0;
    var s1Total = 0;
    var s2Answered = 0;
    var s2Total = 0;

    function registerSections(secs, isStep1) {
      for (var si = 0; si < secs.length; si++) {
        for (var ii = 0; ii < secs[si].items.length; ii++) {
          var it = secs[si].items[ii];
          activeExploreItemMap[it.id] = it;
          if (isStep1) {
            s1Total++;
            if (it.val) s1Answered++;
          } else {
            s2Total++;
            if (it.val) s2Answered++;
          }
        }
      }
    }
    registerSections(plan.step1Sections, true);
    registerSections(plan.step2Sections, false);

    // Falls Schritt 2 leer ist (seltene Einzeldiagnose ohne Ausschlüsse), biete trotzdem Step 1 + Step 3 sauber an
    var hasStep2 = plan.step2Sections.length > 0;
    var curStep = state.exploreStep || 1;
    if (curStep === 2 && !hasStep2) curStep = 3;

    var memberByCode = {};
    for (var mbc = 0; mbc < members.length; mbc++) {
      memberByCode[members[mbc].code] = members[mbc];
    }

    function renderInfoBtn(infoKey, label) {
      var isAct = state.exploreInfoKey === infoKey;
      var lbl = "Kurzbeschreibung: " + (label || "Diagnose");
      return (
        '<button type="button" class="ifd-exp-info-btn' +
        (isAct ? " act" : "") +
        '" data-exp-info="' +
        esc(infoKey) +
        '" title="' +
        esc(lbl) +
        '" aria-label="' +
        esc(lbl) +
        '" aria-expanded="' +
        (isAct ? "true" : "false") +
        '">?</button>'
      );
    }

    function renderDisorderInfoBox(d, composedCodeOpt, composedNameOpt) {
      if (!d) return "";
      var ent = peekEntry(d.code);
      var codeTxt = composedCodeOpt || composeCode(d, ent);
      var nameTxt = composedNameOpt || composeDisplayName(d, ent);
      var metaParts = [];
      if (d.duration) metaParts.push("Dauer: " + d.duration);
      if (d.onset) metaParts.push("Beginn: " + d.onset);
      if (d.includes && d.includes.length) metaParts.push("Inkl.: " + d.includes.slice(0, 2).join(", "));
      return (
        '<div class="ifd-exp-info-box" role="region" aria-label="Kurzbeschreibung der Diagnose">' +
        '<div class="ifd-exp-info-hdr">' +
        '<span><span class="ifd-exp-code" style="font-size:0.74rem;margin-right:6px;">' +
        esc(codeTxt) +
        "</span>" +
        esc(nameTxt) +
        "</span>" +
        '<button type="button" class="ifd-exp-info-close" data-exp-info-close="1" title="Schliessen" aria-label="Beschreibung schliessen">✕</button>' +
        "</div>" +
        '<div class="ifd-exp-info-txt">' +
        esc(d.summary || "Keine Kurzbeschreibung hinterlegt.") +
        "</div>" +
        (metaParts.length ? '<div class="ifd-exp-info-meta">' + esc(metaParts.join(" · ")) + "</div>" : "") +
        "</div>"
      );
    }

    function renderCustomInfoBox(title, text) {
      return (
        '<div class="ifd-exp-info-box" role="region" aria-label="Kurzbeschreibung">' +
        '<div class="ifd-exp-info-hdr">' +
        "<span>" +
        esc(title) +
        "</span>" +
        '<button type="button" class="ifd-exp-info-close" data-exp-info-close="1" title="Schliessen" aria-label="Beschreibung schliessen">✕</button>' +
        "</div>" +
        '<div class="ifd-exp-info-txt">' +
        esc(text) +
        "</div></div>"
      );
    }

    function renderHeaderInfoBox() {
      if (state.exploreInfoKey !== "fam") return "";
      if (!fam.isMulti && members[0]) {
        return renderDisorderInfoBox(members[0]);
      }
      var subBtns = "";
      for (var sbi2 = 0; sbi2 < frozenOrderedMembers.length; sbi2++) {
        var sd = frozenOrderedMembers[sbi2].item;
        var scCode = composeCode(sd, peekEntry(sd.code));
        var isSel = state.exploreInfoSubCode === sd.code;
        subBtns +=
          '<button type="button" class="ifd-exp-info-subbtn' +
          (isSel ? " act" : "") +
          '" data-exp-info-sub="' +
          esc(sd.code) +
          '" title="' +
          esc(sd.name) +
          '">' +
          esc(scCode) +
          "</button>";
      }
      var subDetailHtml = "";
      if (state.exploreInfoSubCode && memberByCode[state.exploreInfoSubCode]) {
        var subDis = memberByCode[state.exploreInfoSubCode];
        var subEnt = peekEntry(subDis.code);
        var sMeta = [];
        if (subDis.duration) sMeta.push("Dauer: " + subDis.duration);
        if (subDis.onset) sMeta.push("Beginn: " + subDis.onset);
        subDetailHtml =
          '<div class="ifd-exp-info-subdetail">' +
          '<div style="font-size:0.75rem;font-weight:800;color:#0F172A;">' +
          '<span class="ifd-exp-code" style="font-size:0.72rem;margin-right:5px;">' +
          esc(composeCode(subDis, subEnt)) +
          "</span>" +
          esc(composeDisplayName(subDis, subEnt)) +
          "</div>" +
          '<div class="ifd-exp-info-txt">' +
          esc(subDis.summary || "") +
          "</div>" +
          (sMeta.length ? '<div class="ifd-exp-info-meta">' + esc(sMeta.join(" · ")) + "</div>" : "") +
          "</div>";
      }
      return (
        '<div class="ifd-exp-info-box" role="region" aria-label="Kurzbeschreibung der Diagnosefamilie">' +
        '<div class="ifd-exp-info-hdr">' +
        '<span><span class="ifd-exp-code" style="font-size:0.74rem;margin-right:6px;">' +
        esc(fam.codeRange) +
        "</span>" +
        esc(fam.name) +
        "</span>" +
        '<button type="button" class="ifd-exp-info-close" data-exp-info-close="1" title="Schliessen" aria-label="Beschreibung schliessen">✕</button>' +
        "</div>" +
        '<div class="ifd-exp-info-txt">' +
        esc(fam.description || fam.subtitle || "") +
        "</div>" +
        '<div class="ifd-exp-info-subs">' +
        '<span style="font-size:0.7rem;color:#64748B;align-self:center;margin-right:2px;">Unterform:</span>' +
        subBtns +
        "</div>" +
        subDetailHtml +
        "</div>"
      );
    }

    function renderExploreRows(secs, isStep2) {
      var html = "";
      for (var si = 0; si < secs.length; si++) {
        var sec = secs[si];
        var subEval = sec.subtypeCode ? evByCode[sec.subtypeCode] : null;
        // Initialen Aufklapp-Zustand nur EINMALIG beim ersten Anzeigen festlegen,
        // damit ein Abschnitt beim Ankreuzen von «Nein» niemals unter dem Cursor zuklappt!
        if (state.exploreOpenSecs[sec.id] === undefined) {
          var initCollapsed = !!sec.collapsedByDefault;
          if (isStep2 && subEval && subEval.bucket === "excluded" && state.exploreFocusSub !== sec.subtypeCode) {
            initCollapsed = true;
          }
          state.exploreOpenSecs[sec.id] = !initCollapsed;
        }
        var isOpen = state.exploreFocusSub === sec.subtypeCode ? true : !!state.exploreOpenSecs[sec.id];

        var secInfoDisorder = sec.subtypeCode
          ? memberByCode[sec.subtypeCode]
          : sec.infoCode
          ? memberByCode[sec.infoCode]
          : null;
        var hasSecInfo = !!(secInfoDisorder || sec.infoText);
        var secInfoKey = "sec:" + sec.id;
        var secInfoBoxHtml = "";
        if (hasSecInfo && state.exploreInfoKey === secInfoKey) {
          secInfoBoxHtml = secInfoDisorder
            ? renderDisorderInfoBox(secInfoDisorder)
            : renderCustomInfoBox(sec.infoTitle || sec.title, sec.infoText);
        }

        var secAns = 0;
        for (var ai = 0; ai < sec.items.length; ai++) {
          if (sec.items[ai].val) secAns++;
        }

        var subStatusText = "";
        if (subEval) {
          if (subEval.bucket === "fulfilled") {
            subStatusText = '<span style="color:#065F46;font-weight:800;">✓ Erfüllt</span>';
          } else if (subEval.bucket === "excluded") {
            subStatusText = '<span style="color:#991B1B;font-weight:700;">✕ Ausgeschlossen</span>';
          } else if (subEval.ev.totalChecked > 0) {
            subStatusText = '<span style="color:#92400E;font-weight:700;">' + subEval.ev.pct + " %</span>";
          }
        }

        var rowsInner = "";
        if (isOpen) {
          for (var ri = 0; ri < sec.items.length; ri++) {
            var it = sec.items[ri];
            var rowCls = "ifd-exp-row";
            if (it.isExclude) {
              if (it.val === "no") rowCls += " ex-ok";
              else if (it.val === "yes") rowCls += " ex-hit";
            } else {
              if (it.val === "yes") rowCls += " yes";
              else if (it.val === "no") rowCls += " no";
            }
            var yesLbl = it.isExclude ? "⛔ Vorhanden" : "✓ Ja";
            var noLbl = it.isExclude ? "✓ Ausgeschlossen" : "✕ Nein";
            var yesBtnCls = it.isExclude ? "no" : "yes";
            var noBtnCls = it.isExclude ? "yes" : "no";

            rowsInner +=
              '<div class="' +
              rowCls +
              '">' +
              '<div class="ifd-exp-row-txt">' +
              "<div>" +
              esc(it.text) +
              "</div>" +
              (it.groupLabel
                ? '<div class="ifd-exp-row-meta">' + esc(it.groupLabel) + "</div>"
                : it.sharedCount && it.sharedCount > 1
                ? '<div class="ifd-exp-row-meta">Gilt synchron für ' + it.sharedCount + " Unterformen</div>"
                : "") +
              "</div>" +
              '<div class="ifd-toggles">' +
              '<button type="button" class="ifd-tbtn ' +
              yesBtnCls +
              (it.val === "yes" ? " act" : "") +
              '" data-exp-chk="' +
              esc(it.id) +
              '" data-exp-val="yes">' +
              yesLbl +
              "</button>" +
              '<button type="button" class="ifd-tbtn ' +
              noBtnCls +
              (it.val === "no" ? " act" : "") +
              '" data-exp-chk="' +
              esc(it.id) +
              '" data-exp-val="no">' +
              noLbl +
              "</button>" +
              "</div></div>";
          }
        }

        var secIdAttr = sec.subtypeCode ? ' id="ifd-exp-sub-' + esc(sec.subtypeCode.replace(/[^a-zA-Z0-9_-]/g, "_")) + '"' : "";
        html +=
          '<div class="ifd-exp-sec"' +
          secIdAttr +
          ">" +
          '<div class="ifd-exp-sec-hdr">' +
          '<div style="display:flex;align-items:center;gap:7px;flex:1;min-width:0;">' +
          '<button type="button" class="ifd-exp-sec-btn" data-exp-sec-toggle="' +
          esc(sec.id) +
          '">' +
          '<span style="color:#64748B;font-size:0.72rem;width:14px;flex-shrink:0;">' +
          (isOpen ? "▼" : "▶") +
          "</span>" +
          '<span class="ifd-exp-sec-title">' +
          esc(sec.title) +
          "</span>" +
          "</button>" +
          (hasSecInfo ? renderInfoBtn(secInfoKey, sec.title) : "") +
          "</div>" +
          '<div class="row" style="gap:8px;font-size:0.72rem;color:#64748B;font-variant-numeric:tabular-nums;flex-shrink:0;">' +
          subStatusText +
          "<span>" +
          secAns +
          "/" +
          sec.items.length +
          "</span>" +
          (isOpen && fam.mode !== "depression" && sec.items.length > 1
            ? '<button type="button" class="btn btn-sm" data-exp-sec-all="' +
              esc(sec.id) +
              '|yes" title="Alle in diesem Abschnitt auf Ja">Alle Ja</button>' +
              '<button type="button" class="btn btn-sm" data-exp-sec-all="' +
              esc(sec.id) +
              '|no" title="Alle in diesem Abschnitt auf Nein">Alle Nein</button>'
            : "") +
          "</div></div>" +
          secInfoBoxHtml +
          (sec.note && isOpen ? '<div class="ifd-exp-sec-note">' + esc(sec.note) + "</div>" : "") +
          (isOpen ? '<div class="ifd-exp-rows">' + rowsInner + "</div>" : "") +
          "</div>";
      }
      return html;
    }

    // Substanz-Auswahl bei F1x oben im Explorationsfenster
    var substBarHtml = "";
    if (fam.id === "fam_f1x_subst" && data.substances && data.substances.length) {
      var sOpts = "";
      for (var sbi = 0; sbi < data.substances.length; sbi++) {
        var subObj = data.substances[sbi];
        sOpts +=
          '<option value="' +
          esc(subObj.code) +
          '"' +
          (state.globalSubstance === subObj.code ? " selected" : "") +
          ">" +
          esc(subObj.code + " · " + subObj.name) +
          "</option>";
      }
      substBarHtml =
        '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:8px 11px;border-radius:9px;background:#FFF7ED;border:1px solid #FDBA74;">' +
        '<span class="tx-xs bld" style="color:#9A3412;">Substanzklasse (F10–F19):</span>' +
        '<select id="ifd-exp-subst" style="flex:1;min-width:190px;padding:5px 8px;font-size:0.78rem;">' +
        sOpts +
        "</select></div>";
    }

    var hdrInfoHtml = renderHeaderInfoBox();
    var bodyHtml = "";
    if (curStep === 1) {
      bodyHtml =
        hdrInfoHtml +
        substBarHtml +
        '<div class="ifd-exp-banner">' +
        esc(plan.banner) +
        "</div>" +
        renderExploreRows(plan.step1Sections, false);
    } else if (curStep === 2) {
      bodyHtml =
        hdrInfoHtml +
        substBarHtml +
        '<div class="ifd-exp-banner">' +
        (fam.isMulti
          ? "Prüfe jetzt die spezifischen Merkmale zur genauen Eingrenzung von Schweregrad, Verlauf oder Unterform."
          : "Prüfe Ausschlusskriterien und optionale Zusatzmerkmale.") +
        "</div>" +
        renderExploreRows(plan.step2Sections, true);
    } else {
      // SCHRITT 3: ERGEBNIS & GENAUE DIAGNOSE
      var vHtml = "";
      var primaryFulfilled = verdict.fulfilled.filter(function (x) { return !x.supersededBy; });

      var summaryText = "";
      if (primaryFulfilled.length > 0) {
        summaryText =
          "<strong>Genaue Diagnose ermittelt:</strong> " +
          primaryFulfilled
            .map(function (x) {
              return esc(x.composedCode + " " + x.composedName);
            })
            .join(" · ");
      } else if (verdict.nearMiss.length > 0) {
        summaryText =
          "Noch keine Unterform vollständig erfüllt — <strong>" +
          verdict.nearMiss.length +
          " " +
          (verdict.nearMiss.length === 1 ? "Diagnose knapp verfehlt / teilweise erfüllt" : "Diagnosen knapp verfehlt / teilweise erfüllt") +
          "</strong>. Prüfe die fehlenden Punkte unten oder klicke auf «Weiter prüfen →».";
      } else if (verdict.excluded.length === verdict.all.length && verdict.all.length > 0) {
        summaryText = "Alle Unterformen dieser Störungsfamilie sind anhand der geprüften Kriterien ausgeschlossen bzw. nicht erfüllt.";
      } else {
        summaryText = "Es wurden noch nicht genügend Kriterien in Schritt 1 & 2 geprüft, um eine genaue Unterform festzulegen.";
      }
      vHtml += '<div class="ifd-exp-banner">' + summaryText + "</div>";

      // 1. VOLLSTÄNDIG ERFÜLLT
      if (verdict.fulfilled.length > 0) {
        var okRows = "";
        for (var fi = 0; fi < verdict.fulfilled.length; fi++) {
          var fObj = verdict.fulfilled[fi];
          var fEnt = peekEntry(fObj.code);
          var isMain = fEnt && fEnt.role === "main";
          var isSub = fEnt && fEnt.role === "sub";

          // Inline 4./5.-Stelle Specifier falls vorhanden
          var specInline = "";
          if (fObj.disorder.specifiers && fObj.disorder.specifiers.length) {
            var spBits = "";
            for (var spi = 0; spi < fObj.disorder.specifiers.length; spi++) {
              var sp = fObj.disorder.specifiers[spi];
              var curV = (fEnt && fEnt.specifiers && fEnt.specifiers[sp.id]) || "";
              var spOpts = '<option value="">— ' + esc(sp.label) + " —</option>";
              for (var oi = 0; oi < sp.options.length; oi++) {
                var op = sp.options[oi];
                var oVal = op.suffix !== undefined ? op.suffix : op.code || "";
                spOpts +=
                  '<option value="' +
                  esc(oVal) +
                  '"' +
                  (curV === oVal ? " selected" : "") +
                  ">" +
                  esc(op.label) +
                  "</option>";
              }
              spBits +=
                '<select data-wspec="' +
                esc(fObj.code + "|" + sp.id) +
                '" style="padding:4px 8px;font-size:0.74rem;max-width:340px;">' +
                spOpts +
                "</select>";
            }
            specInline = '<div class="row" style="gap:6px;flex-wrap:wrap;">' + spBits + "</div>";
          }

          var fInfoKey = "verdict:" + fObj.code;
          okRows +=
            '<div class="ifd-verd-row ok' +
            (fObj.supersededBy ? " superseded" : "") +
            '">' +
            '<div class="ifd-verd-top">' +
            '<div style="flex:1;min-width:180px;">' +
            '<div class="row" style="gap:7px;align-items:center;">' +
            '<span class="fd-code">' +
            esc(fObj.composedCode) +
            "</span>" +
            '<span class="bld" style="font-size:0.88rem;color:#0F172A;">' +
            esc(fObj.composedName) +
            "</span>" +
            renderInfoBtn(fInfoKey, fObj.composedCode + " " + fObj.composedName) +
            "</div>" +
            '<div class="ifd-verd-reason" style="margin-top:3px;">' +
            (fObj.supersededBy
              ? "Mindestkriterien erfüllt, aber klinisch überholt durch höheren Schweregrad <strong>" + esc(fObj.supersededBy) + "</strong>."
              : "Alle erforderlichen WHO-Kriterien erfüllt (" +
                fObj.ev.pct +
                " % · " +
                fObj.ev.exclusionsCleared +
                "/" +
                fObj.ev.exclusionsTotal +
                " Ausschlüsse geprüft).") +
            "</div></div>" +
            '<div class="row" style="gap:5px;flex-shrink:0;">' +
            '<button type="button" class="btn btn-sm' +
            (isMain ? " btn-p" : "") +
            '" data-exp-lock="' +
            esc(fObj.code) +
            '|main">' +
            (isMain ? "✓ Hauptdiagnose (HD)" : "+ Als HD festlegen") +
            "</button>" +
            '<button type="button" class="btn btn-sm' +
            (isSub ? " btn-p" : "") +
            '" data-exp-lock="' +
            esc(fObj.code) +
            '|sub">' +
            (isSub ? "✓ Nebendiagnose (ND)" : "+ Als ND") +
            "</button>" +
            "</div></div>" +
            (state.exploreInfoKey === fInfoKey ? renderDisorderInfoBox(fObj.disorder, fObj.composedCode, fObj.composedName) : "") +
            specInline +
            "</div>";
        }
        vHtml +=
          '<div class="ifd-verd-sec">' +
          '<div class="ifd-verd-hdr ok"><span>✅ Vollständig erfüllt · Genaue Diagnose</span><span>' +
          verdict.fulfilled.length +
          "</span></div>" +
          okRows +
          "</div>";
      }

      // 2. KNAPP VERFEHLT / TEILWEISE ERFÜLLT
      if (verdict.nearMiss.length > 0) {
        var nearRows = "";
        for (var ni = 0; ni < verdict.nearMiss.length; ni++) {
          var nObj = verdict.nearMiss[ni];
          var nInfoKey = "verdict:" + nObj.code;
          var reasons = nObj.excludedNotes.concat(nObj.missingNotes).slice(0, 3);
          nearRows +=
            '<div class="ifd-verd-row near">' +
            '<div class="ifd-verd-top">' +
            '<div style="flex:1;min-width:180px;">' +
            '<div class="row" style="gap:7px;align-items:center;">' +
            '<span class="fd-code">' +
            esc(nObj.composedCode) +
            "</span>" +
            '<span class="bld" style="font-size:0.84rem;color:#0F172A;">' +
            esc(nObj.composedName) +
            "</span>" +
            renderInfoBtn(nInfoKey, nObj.composedCode + " " + nObj.composedName) +
            '<span class="tx-xs" style="color:#92400E;font-weight:700;font-variant-numeric:tabular-nums;">' +
            nObj.ev.pct +
            " %</span>" +
            "</div>" +
            '<div class="ifd-verd-reason" style="margin-top:3px;">' +
            (reasons.length ? "<strong>Was fehlt:</strong> " + reasons.map(esc).join(" · ") : "Teilweise erfüllt — restliche Kriterien noch offen.") +
            "</div></div>" +
            (hasStep2
              ? '<button type="button" class="btn btn-sm" data-exp-jump-sub="' +
                esc(nObj.code) +
                '">Weiter prüfen →</button>'
              : '<button type="button" class="btn btn-sm" data-exp-step="1">Kriterien prüfen →</button>') +
            "</div>" +
            (state.exploreInfoKey === nInfoKey ? renderDisorderInfoBox(nObj.disorder, nObj.composedCode, nObj.composedName) : "") +
            "</div>";
        }
        vHtml +=
          '<div class="ifd-verd-sec">' +
          '<div class="ifd-verd-hdr near"><span>🟡 Knapp verfehlt / Teilweise erfüllt</span><span>' +
          verdict.nearMiss.length +
          "</span></div>" +
          nearRows +
          "</div>";
      }

      // 3. NOCH OFFEN / NICHT GEPRÜFT
      if (verdict.open.length > 0) {
        var openRows = "";
        for (var oi2 = 0; oi2 < verdict.open.length; oi2++) {
          var oObj = verdict.open[oi2];
          var oInfoKey = "verdict:" + oObj.code;
          openRows +=
            '<div class="ifd-verd-row">' +
            '<div class="ifd-verd-top">' +
            '<div style="flex:1;min-width:160px;">' +
            '<div class="row" style="gap:7px;align-items:center;">' +
            '<span class="fd-code">' +
            esc(oObj.composedCode) +
            '</span><span style="font-size:0.82rem;font-weight:700;color:#334155;">' +
            esc(oObj.composedName) +
            "</span>" +
            renderInfoBtn(oInfoKey, oObj.composedCode + " " + oObj.composedName) +
            "</div>" +
            (oObj.missingNotes.length
              ? '<div class="ifd-verd-reason" style="margin-top:2px;color:#64748B;">' + esc(oObj.missingNotes[0]) + "</div>"
              : "") +
            "</div>" +
            (hasStep2
              ? '<button type="button" class="btn btn-sm" data-exp-jump-sub="' + esc(oObj.code) + '">Prüfen →</button>'
              : "") +
            "</div>" +
            (state.exploreInfoKey === oInfoKey ? renderDisorderInfoBox(oObj.disorder, oObj.composedCode, oObj.composedName) : "") +
            "</div>";
        }
        vHtml +=
          '<div class="ifd-verd-sec">' +
          '<div class="ifd-verd-hdr open"><span>⚪ Noch offen / Nicht weiter exploriert</span><span>' +
          verdict.open.length +
          "</span></div>" +
          openRows +
          "</div>";
      }

      // 4. KLAR AUSGESCHLOSSEN / NICHT ERFÜLLT
      if (verdict.excluded.length > 0) {
        var exRows = "";
        for (var exi = 0; exi < verdict.excluded.length; exi++) {
          var eObj = verdict.excluded[exi];
          var eInfoKey = "verdict:" + eObj.code;
          var exReason = eObj.excludedNotes.length
            ? eObj.excludedNotes.slice(0, 2).map(esc).join(" · ")
            : "Erforderliche Kriterien nicht erfüllt.";
          exRows +=
            '<div class="ifd-verd-row excl">' +
            '<div class="ifd-verd-top">' +
            '<div style="flex:1;min-width:160px;">' +
            '<div class="row" style="gap:7px;align-items:center;">' +
            '<span class="fd-code">' +
            esc(eObj.composedCode) +
            '</span><span style="font-size:0.82rem;font-weight:700;color:#7F1D1D;">' +
            esc(eObj.composedName) +
            "</span>" +
            renderInfoBtn(eInfoKey, eObj.composedCode + " " + eObj.composedName) +
            "</div>" +
            '<div class="ifd-verd-reason" style="margin-top:2px;color:#991B1B;">' +
            exReason +
            "</div></div></div>" +
            (state.exploreInfoKey === eInfoKey ? renderDisorderInfoBox(eObj.disorder, eObj.composedCode, eObj.composedName) : "") +
            "</div>";
        }
        vHtml +=
          '<div class="ifd-verd-sec">' +
          '<div class="ifd-verd-hdr excl"><span>⛔ Klar ausgeschlossen / Nicht erfüllt</span><span>' +
          verdict.excluded.length +
          "</span></div>" +
          exRows +
          "</div>";
      }

      bodyHtml = hdrInfoHtml + substBarHtml + vHtml;
    }

    var totalFamChecked = 0;
    for (var fc = 0; fc < verdict.all.length; fc++) totalFamChecked += verdict.all[fc].ev.totalChecked;

    var step2Title = fam.isMulti ? "2. Genauer & Unterformen" : "2. Ausschlüsse & Zusatz";
    var nextStepBtn =
      curStep === 1
        ? '<button type="button" class="ifd-explore-btn" data-exp-step="' +
          (hasStep2 ? "2" : "3") +
          '">' +
          (hasStep2 ? "Weiter: " + step2Title.replace(/^2\.\s*/, "") + " →" : "Auswerten: Ergebnis anzeigen →") +
          "</button>"
        : curStep === 2
        ? '<button type="button" class="ifd-explore-btn" data-exp-step="3">Auswerten: Genaue Diagnose →</button>'
        : '<button type="button" class="ifd-explore-btn" id="ifd-exp-done">Fertig &amp; Schliessen</button>';

    var prevStepBtn =
      curStep === 1
        ? '<button type="button" class="btn btn-sm" id="ifd-exp-close-ftr">Abbrechen</button>'
        : '<button type="button" class="btn btn-sm" data-exp-step="' +
          (curStep === 3 && !hasStep2 ? "1" : String(curStep - 1)) +
          '">← Zurück</button>';

    return (
      '<div id="ifd-exp-backdrop" class="ifd-exp-backdrop" role="dialog" aria-modal="true" aria-label="Diagnose explorieren">' +
      '<div class="ifd-exp-modal">' +
      '<div class="ifd-exp-hdr">' +
      '<div style="min-width:0;flex:1;">' +
      '<div class="ifd-exp-title-row" style="align-items:center;">' +
      '<span class="ifd-exp-code">' +
      esc(fam.codeRange) +
      "</span>" +
      '<span class="ifd-exp-title">' +
      esc(fam.name) +
      "</span>" +
      renderInfoBtn("fam", fam.codeRange + " " + fam.name) +
      "</div>" +
      '<div class="ifd-exp-sub">' +
      (fam.isMulti ? fam.codes.length + " Unterformen · " : "Einzeldiagnose · ") +
      (verdict.fulfilled.length > 0
        ? '<strong style="color:#065F46;">' + verdict.fulfilled.length + " erfüllt</strong>"
        : verdict.nearMiss.length > 0
        ? '<strong style="color:#92400E;">' + verdict.nearMiss.length + " knapp verfehlt</strong>"
        : "Schrittweise WHO-Kriterienprüfung") +
      "</div></div>" +
      '<button type="button" id="ifd-exp-close" class="ifd-exp-close">✕ Schliessen</button>' +
      "</div>" +
      '<div class="ifd-exp-steps">' +
      '<button type="button" class="ifd-exp-step' +
      (curStep === 1 ? " act" : "") +
      '" data-exp-step="1"><span>1. Allgemeine Kriterien</span><span class="ifd-exp-step-cnt">' +
      s1Answered +
      "/" +
      s1Total +
      "</span></button>" +
      '<button type="button" class="ifd-exp-step' +
      (curStep === 2 ? " act" : "") +
      '" data-exp-step="2"' +
      (!hasStep2 ? ' disabled style="opacity:0.45;cursor:not-allowed;"' : "") +
      "><span>" +
      step2Title +
      '</span><span class="ifd-exp-step-cnt">' +
      (hasStep2 ? s2Answered + "/" + s2Total : "—") +
      "</span></button>" +
      '<button type="button" class="ifd-exp-step' +
      (curStep === 3 ? " act" : "") +
      '" data-exp-step="3"><span>3. Ergebnis &amp; Diagnose</span><span class="ifd-exp-step-cnt">' +
      (verdict.fulfilled.length > 0 ? "✓ " + verdict.fulfilled.length : verdict.nearMiss.length > 0 ? "~ " + verdict.nearMiss.length : "—") +
      "</span></button>" +
      "</div>" +
      '<div id="ifd-exp-scroll" class="ifd-exp-body">' +
      bodyHtml +
      "</div>" +
      '<div class="ifd-exp-ftr">' +
      prevStepBtn +
      '<div class="row" style="gap:6px;">' +
      (totalFamChecked > 0
        ? '<button type="button" class="btn btn-sm" id="ifd-exp-reset">↺ Familie zurücksetzen</button>'
        : "") +
      nextStepBtn +
      "</div></div>" +
      "</div></div>"
    );
  }

  /* =====================================================================
   * MAIN RENDER
   * ===================================================================== */
  var mountContainer = null;

  function render() {
    if (!mountContainer) return;
    injectStyles();
    var data = getData();
    if (!data.disorders || !data.disorders.length) {
      mountContainer.innerHTML =
        '<div class="card">ICD-10 Vollkriterien-Daten konnten nicht geladen werden. Bitte Seite neu laden.</div>';
      return;
    }

    // Preserve ALL scroll positions synchronously
    var prevWinY = window.scrollY || document.documentElement.scrollTop || 0;
    var prevCritEl = document.getElementById("ifd-crit-scroll");
    var prevCritTop = prevCritEl ? prevCritEl.scrollTop : 0;
    var prevDiagEl = document.getElementById("ifd-diag-scroll");
    var prevDiagTop = prevDiagEl ? prevDiagEl.scrollTop : 0;
    var prevSavedEl = document.getElementById("ifd-saved-scroll");
    var prevSavedTop = prevSavedEl ? prevSavedEl.scrollTop : 0;
    var prevExpEl = document.getElementById("ifd-exp-scroll");
    var prevExpTop = prevExpEl ? prevExpEl.scrollTop : 0;

    var savedCases = loadSavedCases();
    var activeSaved = null;
    for (var sc = 0; sc < savedCases.length; sc++) {
      if (savedCases[sc].id === state.caseId) {
        activeSaved = savedCases[sc];
        break;
      }
    }

    var blockMap = {};
    for (var bi = 0; bi < data.blocks.length; bi++) {
      blockMap[data.blocks[bi].id] = data.blocks[bi];
    }

    var rank = rankAllDisorders();
    var hasAnyActive = rank.hasAnyActive;
    var results = rank.results;

    // Collect locked & counts
    var lockedList = [];
    var countChecked = 0;
    var countFulfilled = 0;
    var excludedCount = 0;
    var synonymOnlyCount = 0;

    for (var ri = 0; ri < results.length; ri++) {
      var r = results[ri];
      if (r.ev.totalChecked > 0 || r.ev.role) countChecked++;
      if (r.ev.overall === "fulfilled") countFulfilled++;
      if (r.isExcluded) excludedCount++;
      if (r.synonymOnly) synonymOnlyCount++;
      if (r.ev.role === "main" || r.ev.role === "sub") {
        lockedList.push({ d: r.item, e: peekEntry(r.item.code), ev: r.ev });
      }
    }
    lockedList.sort(function (a, b) {
      if (a.ev.role !== b.ev.role) return a.ev.role === "main" ? -1 : 1;
      return compareCodes(a.d.code, b.d.code);
    });
    var candidateCount = results.length - excludedCount;
    var exactCandidateCount = candidateCount - synonymOnlyCount;

    var openSet = {};
    for (var oi = 0; oi < state.openSecs.length; oi++) openSet[state.openSecs[oi]] = true;
    var expSet = {};
    for (var ei = 0; ei < state.expandedCodes.length; ei++) expSet[state.expandedCodes[ei]] = true;

    var cq = (state.critSearch || "").trim().toLowerCase();
    var dq = (state.diagSearch || "").trim().toLowerCase();

    // Filter ranked disorders
    var filteredResults = [];
    for (var fr = 0; fr < results.length; fr++) {
      var itemR = results[fr];
      var dItem = itemR.item;
      var isLocked = itemR.ev.role === "main" || itemR.ev.role === "sub";
      if (state.blockFilter !== "ALL" && dItem.block !== state.blockFilter) continue;
      if (state.quickFilter === "checked" && itemR.ev.totalChecked === 0 && !isLocked) continue;
      if (state.quickFilter === "fulfilled" && itemR.ev.overall !== "fulfilled") continue;
      if (state.quickFilter === "locked" && !isLocked) continue;
      if (hasAnyActive && !state.showExcluded && itemR.isExcluded && !isLocked) continue;
      if (!matchesDiagSearch(dItem, dq, blockMap[dItem.block])) continue;
      filteredResults.push(itemR);
    }

    // ------------------------------------------------------------------
    // Saved Cases Drawer HTML
    // ------------------------------------------------------------------
    var savedDrawerHtml = "";
    if (state.showSaved) {
      var savedRowsHtml = "";
      if (!savedCases.length) {
        savedRowsHtml =
          '<p class="tx-xs mut">Noch keine Fälle gespeichert. Klicke oben auf <strong>«💾 Fall speichern»</strong>, um deine aktuelle Diagnose hier abzulegen.</p>';
      } else {
        for (var si = 0; si < savedCases.length; si++) {
          var cs = savedCases[si];
          var isActCase = cs.id === state.caseId;
          var dt = cs.updatedAt
            ? new Date(cs.updatedAt).toLocaleString("de-CH", { dateStyle: "short", timeStyle: "short" })
            : "";
          var sumTxt =
            cs.lockedSummary && cs.lockedSummary.length
              ? cs.lockedSummary.join(" · ")
              : "Noch keine Diagnose festgelegt";
          var delBtn =
            state.confirmDeleteId === cs.id
              ? '<button type="button" class="btn btn-sm btn-er" data-del-confirm="' +
                esc(cs.id) +
                '">Wirklich löschen?</button>'
              : '<button type="button" class="btn btn-sm" data-del-ask="' + esc(cs.id) + '">🗑️</button>';
          savedRowsHtml +=
            '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 11px;border-radius:11px;background:#FFFFFF;border:1.5px solid ' +
            (isActCase ? "#4F46E5" : "#E2E8F0") +
            ';">' +
            '<div style="min-width:0;flex:1;">' +
            '<div class="bld" style="font-size:0.81rem;color:#0F172A;">' +
            esc(cs.title) +
            (isActCase ? ' <span style="font-size:0.7rem;color:#4F46E5;">(aktiv)</span>' : "") +
            "</div>" +
            '<div class="tx-xs mut" style="margin-top:2px;">' +
            esc(sumTxt) +
            (cs.critCount ? " · " + cs.critCount + " Kriterien" : "") +
            (dt ? " · " + esc(dt) : "") +
            "</div></div>" +
            '<div class="row" style="gap:5px;flex-shrink:0;">' +
            '<button type="button" class="btn btn-sm btn-p" data-load-case="' +
            esc(cs.id) +
            '">Laden</button>' +
            delBtn +
            "</div></div>";
        }
        savedRowsHtml =
          '<div id="ifd-saved-scroll" class="g2" style="max-height:220px;overflow-y:auto;padding-right:2px;">' +
          savedRowsHtml +
          "</div>";
      }
      savedDrawerHtml =
        '<div style="margin:10px 0 12px;padding:12px;border-radius:13px;background:#F8FAFC;border:1px solid #E2E8F0;">' +
        '<div class="bet mb2">' +
        '<strong class="tx-xs" style="color:#0F172A;">📁 Lokal gespeicherte ICD-10 Voll-Fälle (' +
        savedCases.length +
        ")</strong>" +
        '<button type="button" id="ifd-close-saved" class="btn btn-sm">Schliessen</button>' +
        "</div>" +
        savedRowsHtml +
        "</div>";
    }

    // ------------------------------------------------------------------
    // Left Column: 1. Diagnosefreie Symptom- & Befunderfassung (Baum + AMDP-Befund)
    // ------------------------------------------------------------------
    var amdpBridge = getAmdpBridge();
    var treeNodes =
      data.criteriaTree && data.criteriaTree.length ? data.criteriaTree : data.criteriaSections || [];

    function renderCritRow(it) {
      var st = state.criteria[it.id] || "";
      var amdpInfo = amdpBridge ? amdpBridge.formatAmdpBadge(it.id) : null;
      var amdpTagHtml = "";
      if (amdpInfo) {
        var amdpIcon = amdpInfo.kind === "anamnese" ? "📋 " : "🧠 ";
        var amdpItems = amdpInfo.items || [];
        if (amdpItems.length > 3) {
          var isAmdpExp = (state.expandedAmdpTags || []).indexOf(it.id) >= 0;
          var visibleItems = isAmdpExp ? amdpItems : amdpItems.slice(0, 3);
          var listTxt = visibleItems
            .map(function (x) {
              return x.id + " " + x.name;
            })
            .join(" · ");
          var moreBtnHtml = isAmdpExp
            ? '<button type="button" class="ifd-amdp-more" data-amdp-tag-exp="' +
              esc(it.id) +
              '" title="AMDP-Liste einklappen">▲ weniger</button>'
            : '<button type="button" class="ifd-amdp-more" data-amdp-tag-exp="' +
              esc(it.id) +
              '" title="Alle ' +
              amdpItems.length +
              ' AMDP-Symptome anzeigen">+' +
              (amdpItems.length - 3) +
              " weitere ▼</button>";
          amdpTagHtml =
            '<div class="ifd-amdp-tag ' +
            esc(amdpInfo.kind) +
            '"><span>' +
            amdpIcon +
            "AMDP " +
            esc(listTxt) +
            "</span>" +
            moreBtnHtml +
            (amdpInfo.note ? " <span>(" + esc(amdpInfo.note) + ")</span>" : "") +
            "</div>";
        } else {
          amdpTagHtml =
            '<div class="ifd-amdp-tag ' +
            esc(amdpInfo.kind) +
            '">' +
            amdpIcon +
            esc(amdpInfo.shortLabel) +
            "</div>";
        }
      }
      return (
        '<div class="fd-crit-row ' +
        (st === "yes" ? "st-yes" : st === "no" ? "st-no" : "") +
        '">' +
        '<div class="fd-crit-txt" data-ifd-cycle="' +
        esc(it.id) +
        '">' +
        '<div class="fd-crit-lbl">' +
        esc(it.label) +
        "</div>" +
        (it.hint ? '<div class="fd-crit-hint">' + esc(it.hint) + "</div>" : "") +
        amdpTagHtml +
        "</div>" +
        '<div class="fd-tri">' +
        '<button type="button" data-ifd-set="' +
        esc(it.id) +
        '" data-val="yes" title="Trifft zu" class="fd-tbtn yes ' +
        (st === "yes" ? "act" : "") +
        '">✓</button>' +
        '<button type="button" data-ifd-set="' +
        esc(it.id) +
        '" data-val="no" title="Trifft nicht zu / verneint" class="fd-tbtn no ' +
        (st === "no" ? "act" : "") +
        '">✕</button>' +
        "</div></div>"
      );
    }

    function countNodeActive(node) {
      var act = 0;
      var total = 0;
      var items = node.items || [];
      for (var i = 0; i < items.length; i++) {
        total++;
        var v = state.criteria[items[i].id];
        if (v === "yes" || v === "no") act++;
      }
      var kids = getChildNodes(node);
      for (var k = 0; k < kids.length; k++) {
        var sub = countNodeActive(kids[k]);
        act += sub.act;
        total += sub.total;
      }
      return { act: act, total: total };
    }

    function filterTreeNode(node, q, ancestorMatch) {
      if (!q) return node;
      var selfMatch =
        ancestorMatch ||
        (node.title && node.title.toLowerCase().indexOf(q) !== -1) ||
        (node.subtitle && node.subtitle.toLowerCase().indexOf(q) !== -1);

      var matchedItems = [];
      var items = node.items || [];
      for (var i = 0; i < items.length; i++) {
        var cIt = items[i];
        var amdpInfo = amdpBridge ? amdpBridge.formatAmdpBadge(cIt.id) : null;
        if (
          selfMatch ||
          cIt.label.toLowerCase().indexOf(q) !== -1 ||
          (cIt.hint && cIt.hint.toLowerCase().indexOf(q) !== -1) ||
          (amdpInfo &&
            (amdpInfo.searchTokens.indexOf(q) !== -1 ||
              amdpInfo.shortLabel.toLowerCase().indexOf(q) !== -1))
        ) {
          matchedItems.push(cIt);
        }
      }

      var matchedChildren = [];
      var kids = getChildNodes(node);
      for (var k = 0; k < kids.length; k++) {
        var filteredChild = filterTreeNode(kids[k], q, selfMatch);
        if (filteredChild) matchedChildren.push(filteredChild);
      }

      if (!matchedItems.length && !matchedChildren.length) return null;
      return {
        id: node.id,
        title: node.title,
        subtitle: node.subtitle,
        color: node.color,
        showSubstancePicker: node.showSubstancePicker,
        items: matchedItems,
        subgroups: matchedChildren
      };
    }

    function renderTreeNode(node, depth, accentColor) {
      var stats = countNodeActive(node);
      var isOpen = !!cq || !!openSet[node.id];
      var nodeColor = node.color || SECTION_COLORS[node.id] || accentColor || "#4F46E5";

      var bodyHtml = "";
      if (isOpen) {
        var extraSubHtml = "";
        if (node.showSubstancePicker && data.substances && data.substances.length) {
          var gSubOpts = "";
          for (var gs = 0; gs < data.substances.length; gs++) {
            var gsb = data.substances[gs];
            gSubOpts +=
              '<option value="' +
              esc(gsb.code) +
              '"' +
              (state.globalSubstance === gsb.code ? " selected" : "") +
              ">" +
              esc(gsb.name) +
              "</option>";
          }
          extraSubHtml =
            '<div class="ifd-subst-inline">' +
            '<label for="ifd-global-subst">⚗️ Optional: Substanzklasse angeben (falls Konsum im Vordergrund steht):</label>' +
            '<select id="ifd-global-subst">' +
            gSubOpts +
            "</select></div>";
        }

        var childrenHtml = "";
        var kids = getChildNodes(node);
        for (var c = 0; c < kids.length; c++) {
          childrenHtml += renderTreeNode(kids[c], depth + 1, nodeColor);
        }

        var rowsHtml = "";
        var items = node.items || [];
        for (var ci = 0; ci < items.length; ci++) {
          rowsHtml += renderCritRow(items[ci]);
        }

        if (depth === 0) {
          bodyHtml =
            '<div class="fd-sec-body">' +
            extraSubHtml +
            (childrenHtml ? '<div class="ifd-tree-children">' + childrenHtml + "</div>" : "") +
            rowsHtml +
            "</div>";
        } else {
          bodyHtml =
            '<div class="ifd-subgrp-body">' +
            (childrenHtml ? '<div class="ifd-tree-children">' + childrenHtml + "</div>" : "") +
            rowsHtml +
            "</div>";
        }
      }

      if (depth === 0) {
        return (
          '<div class="fd-sec">' +
          '<button type="button" data-ifd-sec="' +
          esc(node.id) +
          '" class="fd-sec-btn" style="align-items:flex-start;">' +
          '<span style="display:flex;align-items:flex-start;gap:8px;min-width:0;">' +
          '<span style="width:9px;height:9px;border-radius:999px;background:' +
          nodeColor +
          ';flex-shrink:0;margin-top:5px;"></span>' +
          '<span style="display:flex;flex-direction:column;min-width:0;">' +
          "<span>" +
          esc(node.title) +
          "</span>" +
          (node.subtitle ? '<span class="ifd-dom-sub">' + esc(node.subtitle) + "</span>" : "") +
          "</span></span>" +
          '<span class="row" style="gap:6px;font-size:0.7rem;color:#64748B;flex-shrink:0;margin-top:2px;">' +
          (stats.act > 0
            ? '<strong style="color:#4F46E5;">' + stats.act + " aktiv</strong>"
            : '<span style="color:#94A3B8;">' + stats.total + "</span>") +
          "<span>" +
          (isOpen ? "▲" : "▼") +
          "</span></span></button>" +
          bodyHtml +
          "</div>"
        );
      }

      var subCls = depth >= 2 ? "ifd-subgrp ifd-subgrp-l2" : "ifd-subgrp";
      return (
        '<div class="' +
        subCls +
        '" style="border-left-color:' +
        nodeColor +
        ';">' +
        '<button type="button" data-ifd-sec="' +
        esc(node.id) +
        '" class="ifd-subgrp-btn">' +
        "<span>" +
        esc(node.title) +
        "</span>" +
        '<span class="row" style="gap:6px;font-size:0.69rem;color:#64748B;flex-shrink:0;">' +
        (stats.act > 0
          ? '<strong style="color:#4F46E5;">' + stats.act + " aktiv</strong>"
          : '<span style="color:#94A3B8;">' + stats.total + "</span>") +
        "<span>" +
        (isOpen ? "▲" : "▼") +
        "</span></span></button>" +
        bodyHtml +
        "</div>"
      );
    }

    var critSectionsHtml = "";
    for (var s = 0; s < treeNodes.length; s++) {
      var filteredNode = filterTreeNode(treeNodes[s], cq, false);
      if (!filteredNode) continue;
      critSectionsHtml += renderTreeNode(filteredNode, 0, filteredNode.color);
    }
    if (!critSectionsHtml) {
      critSectionsHtml =
        '<div class="card" style="text-align:center;color:#64748B;font-size:0.81rem;">Kein Symptom oder Befundmerkmal für diesen Suchbegriff gefunden.</div>';
    }

    // Active symptom summary chips (visible at a glance across all collapsed branches)
    var activeChipsHtml = "";
    if (hasAnyActive) {
      var critLookup = buildCritMap(data);
      var chipItems = "";
      for (var yi = 0; yi < rank.yesIds.length; yi++) {
        var yObj = critLookup[rank.yesIds[yi]];
        if (!yObj) continue;
        chipItems +=
          '<span class="ifd-act-chip">✓ ' +
          esc(yObj.label) +
          '<button type="button" data-ifd-rm="' +
          esc(yObj.id) +
          '" title="Entfernen">×</button></span>';
      }
      for (var ni = 0; ni < rank.noIds.length; ni++) {
        var nObj = critLookup[rank.noIds[ni]];
        if (!nObj) continue;
        chipItems +=
          '<span class="ifd-act-chip no">✕ ' +
          esc(nObj.label) +
          '<button type="button" data-ifd-rm="' +
          esc(nObj.id) +
          '" title="Entfernen">×</button></span>';
      }
      if (chipItems) {
        activeChipsHtml = '<div class="ifd-act-chips">' + chipItems + "</div>";
      }
    }

    // ------------------------------------------------------------------
    // Right Column: 2. Live-Diagnose-Ranking (alle 164 F00–F99)
    // ------------------------------------------------------------------
    function tierMeta(tier) {
      if (tier === 5) {
        return {
          cls: "fd-tier-top",
          label: "🟢 Höchste Wahrscheinlichkeit · Alle ausgewählten Kriterien exakt zutreffend / WHO erfüllt"
        };
      }
      if (tier === 4) return { cls: "fd-tier-multi", label: "🔵 Mehrere Kriterien exakt zutreffend (3+)" };
      if (tier === 3) return { cls: "fd-tier-two", label: "🟦 2 Kriterien exakt zutreffend" };
      if (tier === 2) return { cls: "fd-tier-one", label: "🟠 1 Kriterium exakt zutreffend" };
      if (tier === 1) {
        return {
          cls: "fd-tier-syn",
          label: "🟡 Mögliche Diagnosen über klinische Synonyme (nicht exakter ICD-10-Wortlaut)"
        };
      }
      return { cls: "fd-tier-excl", label: "⛔ Ausgeschlossen / keine zutreffenden Kriterien" };
    }

    var famExplorer = getFamilyExplorer();
    var famReg = getFamilyRegistry(data);
    var useFamilyView = !!(famExplorer && famReg && state.diagViewMode === "families");

    var allRankedFamilies = famExplorer && famReg ? famExplorer.rankFamilies(famReg.families, rank, hasAnyActive) : [];
    var filteredFamilies = [];
    var famExactCount = 0;
    var famSynOnlyCount = 0;
    var famExclCount = 0;
    var famCheckedCount = 0;
    var famFulfilledCount = 0;
    var famLockedCount = 0;

    if (allRankedFamilies.length) {
      for (var fi0 = 0; fi0 < allRankedFamilies.length; fi0++) {
        var fe = allRankedFamilies[fi0];
        var famLocked = fe.lockedMembers.length > 0;
        var famChecked = fe.exploredCount > 0 || famLocked;
        var famFulfilled = fe.fulfilledMembers.length > 0;
        if (famChecked) famCheckedCount++;
        if (famFulfilled) famFulfilledCount++;
        if (famLocked) famLockedCount++;
        if (fe.isExcluded) famExclCount++;
        else if (fe.synonymOnly) famSynOnlyCount++;
        else famExactCount++;

        if (state.blockFilter !== "ALL" && fe.family.block !== state.blockFilter) continue;
        if (state.quickFilter === "checked" && !famChecked) continue;
        if (state.quickFilter === "fulfilled" && !famFulfilled) continue;
        if (state.quickFilter === "locked" && !famLocked) continue;
        if (hasAnyActive && !state.showExcluded && fe.isExcluded && !famLocked) continue;

        if (dq) {
          var famHay = (fe.family.codeRange + " " + fe.family.name + " " + fe.family.subtitle).toLowerCase();
          var anyMemberMatch = famHay.indexOf(dq) !== -1;
          if (!anyMemberMatch) {
            for (var fm = 0; fm < fe.members.length; fm++) {
              if (matchesDiagSearch(fe.members[fm].item, dq, blockMap[fe.members[fm].item.block])) {
                anyMemberMatch = true;
                break;
              }
            }
          }
          if (!anyMemberMatch) continue;
        }
        filteredFamilies.push(fe);
      }
    }

    var diagListHtml = "";
    var lastTier = null;

    if (useFamilyView) {
      for (var dfi = 0; dfi < filteredFamilies.length; dfi++) {
        var feCard = filteredFamilies[dfi];
        var famObj = feCard.family;
        var blkFam = blockMap[famObj.block];
        var famHasLocked = feCard.lockedMembers.length > 0;

        if (hasAnyActive && feCard.tier !== lastTier) {
          lastTier = feCard.tier;
          var tmFam = tierMeta(feCard.tier);
          var cntFamTier = 0;
          for (var tcf = 0; tcf < filteredFamilies.length; tcf++) {
            if (filteredFamilies[tcf].tier === feCard.tier) cntFamTier++;
          }
          diagListHtml +=
            '<div class="fd-tier-hdr ' + tmFam.cls + '"><span>' + tmFam.label + "</span><span>" + cntFamTier + "</span></div>";
        }

        var famScoreBadge = "";
        if (!hasAnyActive) {
          famScoreBadge = "";
        } else if (feCard.isExcluded) {
          famScoreBadge = feCard.hardExcluded
            ? '<span class="fd-score-pill excl">✕ Ausgeschlossen</span>'
            : '<span class="fd-score-pill zero">0 Treffer</span>';
        } else if (feCard.synonymOnly) {
          famScoreBadge =
            '<span class="fd-score-pill syn">≈ Synonym-Treffer (' + feCard.synonymMatched.length + ")</span>";
        } else if (feCard.allYesMatched) {
          famScoreBadge = '<span class="fd-score-pill all">✓ ' + feCard.totalMatched + " zutreffend (Top)</span>";
        } else if (feCard.totalMatched >= 2) {
          famScoreBadge = '<span class="fd-score-pill part">' + feCard.totalMatched + " zutreffend</span>";
        } else {
          famScoreBadge = '<span class="fd-score-pill one">1 zutreffend</span>';
        }

        // Clean unboxed metadata line
        var metaParts = [];
        if (blkFam) metaParts.push(esc(blkFam.code));
        if (famObj.isMulti) metaParts.push(famObj.codes.length + " Unterformen / Schweregrade");
        else if (feCard.lead.item.duration) metaParts.push("Dauer: " + esc(feCard.lead.item.duration));
        if (feCard.exploredCount > 0 && feCard.fulfilledMembers.length === 0) {
          metaParts.push(feCard.exploredCount + " geprüft");
        }

        // Wahrscheinliche Unterform — NUR anzeigen wenn anhand der Symptome tatsächlich differenziert!
        var likelyHtml = "";
        if (feCard.likelySubtypes.length > 0) {
          var lNames = feCard.likelySubtypes.map(function (st) {
            return "<strong>" + esc(st.item.code) + "</strong> " + esc(st.item.name);
          });
          likelyHtml =
            '<div class="ifd-fam-likely">Wahrscheinliche Unterform: ' + lNames.join(" · ") + "</div>";
        } else if (feCard.likelyGroupHint) {
          likelyHtml =
            '<div class="ifd-fam-likely">Wahrscheinliche Richtung: <strong>' + esc(feCard.likelyGroupHint) + "</strong></div>";
        }

        // Bereits explorierte / erfüllte / festgelegte Unterformen hervorheben
        var doneHtml = "";
        if (feCard.fulfilledMembers.length > 0 || feCard.lockedMembers.length > 0) {
          var doneParts = [];
          if (feCard.fulfilledMembers.length > 0) {
            doneParts.push(
              "<strong>✓ WHO erfüllt:</strong> " +
                feCard.fulfilledMembers
                  .map(function (fm2) {
                    return esc(composeCode(fm2.item, peekEntry(fm2.item.code)) + " " + composeDisplayName(fm2.item, peekEntry(fm2.item.code)));
                  })
                  .join(" · ")
            );
          }
          if (feCard.lockedMembers.length > 0) {
            doneParts.push(
              "<strong>📌 Festgelegt:</strong> " +
                feCard.lockedMembers
                  .map(function (lm) {
                    var rLbl = lm.ev.role === "main" ? "HD " : "ND ";
                    return esc(rLbl + composeCode(lm.item, peekEntry(lm.item.code)));
                  })
                  .join(", ")
            );
          }
          doneHtml = '<div class="ifd-fam-done">' + doneParts.join(" · ") + "</div>";
        }

        // Tags & Synonym-Disclaimer
        var fTagsHtml = "";
        var fSynDiscHtml = "";
        if (
          hasAnyActive &&
          (feCard.matched.length > 0 || feCard.synonymMatched.length > 0 || feCard.excludedReasons.length > 0)
        ) {
          var fTagInner = "";
          for (var ftm = 0; ftm < Math.min(feCard.matched.length, 6); ftm++) {
            fTagInner += '<span class="fd-tag-ok">✓ ' + esc(feCard.matched[ftm].label) + "</span>";
          }
          if (feCard.matched.length > 6) {
            fTagInner += '<span class="fd-tag-ok">+' + (feCard.matched.length - 6) + " weitere</span>";
          }
          if (!feCard.synonymOnly && feCard.synonymMatched.length > 0) {
            for (var fsm = 0; fsm < Math.min(feCard.synonymMatched.length, 2); fsm++) {
              var fsFirst = feCard.synonymMatched[fsm].sources[0];
              fTagInner +=
                '<span class="fd-tag-syn" title="Kein exakter ICD-10-Wortlaut, sondern klinisch verwandter Begriff / Synonym">≈ Synonym: ' +
                esc(fsFirst.sourceLabel + " ≈ " + fsFirst.targetTerm) +
                "</span>";
            }
          }
          for (var fer = 0; fer < Math.min(feCard.excludedReasons.length, 3); fer++) {
            fTagInner += '<span class="fd-tag-ex">✕ ' + esc(feCard.excludedReasons[fer]) + "</span>";
          }
          if (fTagInner) fTagsHtml = '<div class="fd-tags">' + fTagInner + "</div>";

          if (feCard.synonymOnly && feCard.synonymMatched.length > 0) {
            var fSynPairs = [];
            for (var fsdi = 0; fsdi < feCard.synonymMatched.length; fsdi++) {
              var fsmItem = feCard.synonymMatched[fsdi];
              for (var fssi = 0; fssi < Math.min(fsmItem.sources.length, 2); fssi++) {
                var fSrc = fsmItem.sources[fssi];
                fSynPairs.push(esc(fSrc.sourceLabel) + " ≈ <em>" + esc(fSrc.targetTerm) + "</em>");
              }
            }
            fSynDiscHtml =
              '<div class="ifd-syn-disclaimer">' +
              "<strong>⚠️ Synonym-Hinweis (nicht exakter ICD-10-Wortlaut):</strong> " +
              fSynPairs.slice(0, 4).join(" · ") +
              " — klinisch verwandter Begriff, bitte im Explorationsfenster exakt prüfen." +
              "</div>";
          }
        }

        // Direkte Festlegen-Aktion für 1-Code-Diagnosen
        var singleQuickLock = "";
        if (!famObj.isMulti) {
          var singleCode = famObj.codes[0];
          var sLocked = feCard.lead.ev.role === "main" || feCard.lead.ev.role === "sub";
          singleQuickLock =
            (sLocked
              ? '<button type="button" data-ifd-role="' +
                esc(singleCode) +
                '" class="ifd-role-btn ' +
                (feCard.lead.ev.role === "sub" ? "sub" : "") +
                '">' +
                (feCard.lead.ev.role === "main" ? "HD" : "ND") +
                "</button>"
              : "") +
            '<button type="button" data-ifd-lock="' +
            esc(singleCode) +
            '" class="fd-lock-btn ' +
            (sLocked ? "act" : "") +
            '">' +
            (sLocked ? "✓ Festgelegt" : "+ Festlegen") +
            "</button>";
        }

        diagListHtml +=
          '<div class="fd-dcard ' +
          (famHasLocked ? "locked " : "") +
          (hasAnyActive && feCard.isExcluded ? "excl" : "") +
          '">' +
          '<div class="fd-dtop">' +
          '<div style="flex:1 1 200px;min-width:0;max-width:100%;">' +
          '<div class="row" style="gap:6px;margin-bottom:3px;">' +
          '<span class="fd-code">' +
          esc(famObj.codeRange) +
          "</span>" +
          famScoreBadge +
          "</div>" +
          '<div class="bld" style="font-size:0.89rem;color:#0F172A;overflow-wrap:anywhere;">' +
          esc(famObj.name) +
          "</div>" +
          '<div class="ifd-fam-meta">' +
          metaParts.join(' <span aria-hidden="true">·</span> ') +
          "</div></div>" +
          '<div class="row" style="gap:6px;flex-shrink:0;justify-content:flex-end;align-items:center;max-width:100%;">' +
          singleQuickLock +
          '<button type="button" data-exp-open="' +
          esc(famObj.id) +
          '" class="ifd-explore-btn' +
          (hasAnyActive && feCard.isExcluded ? " ifd-exp-muted" : "") +
          '">' +
          (feCard.exploredCount > 0 ? "Weiter explorieren →" : "Explorieren →") +
          "</button>" +
          "</div></div>" +
          likelyHtml +
          doneHtml +
          fTagsHtml +
          fSynDiscHtml +
          "</div>";
      }
    } else {
      for (var di = 0; di < filteredResults.length; di++) {
        var dr = filteredResults[di];
        var d = dr.item;
        var ev = dr.ev;
        var blk = blockMap[d.block];
        var isLocked = ev.role === "main" || ev.role === "sub";
        var isExp = !!expSet[d.code];
        var compCode = composeCode(d, peekEntry(d.code));
        var compName = composeDisplayName(d, peekEntry(d.code));

        if (hasAnyActive && dr.tier !== lastTier) {
          lastTier = dr.tier;
          var tm = tierMeta(dr.tier);
          var cntInTier = 0;
          for (var tc = 0; tc < filteredResults.length; tc++) {
            if (filteredResults[tc].tier === dr.tier) cntInTier++;
          }
          diagListHtml +=
            '<div class="fd-tier-hdr ' + tm.cls + '"><span>' + tm.label + "</span><span>" + cntInTier + "</span></div>";
        }

        var scoreBadge = "";
        if (!hasAnyActive) {
          scoreBadge = d.duration ? '<span class="bdg b-tm">⏱️ ' + esc(d.duration) + "</span>" : "";
        } else if (dr.isExcluded) {
          scoreBadge = dr.hardExcluded
            ? '<span class="fd-score-pill excl">✕ Ausgeschlossen</span>'
            : '<span class="fd-score-pill zero">0 Treffer</span>';
        } else if (dr.synonymOnly) {
          scoreBadge =
            '<span class="fd-score-pill syn">≈ Synonym-Treffer (' + dr.synonymMatched.length + ")</span>";
        } else if (dr.allYesMatched) {
          scoreBadge = '<span class="fd-score-pill all">✓ ' + dr.totalMatched + " zutreffend (Top)</span>";
        } else if (dr.totalMatched >= 2) {
          scoreBadge = '<span class="fd-score-pill part">' + dr.totalMatched + " zutreffend</span>";
        } else {
          scoreBadge = '<span class="fd-score-pill one">1 zutreffend</span>';
        }

        var whoPill = "";
        if (ev.overall === "fulfilled") {
          whoPill = '<span class="ifd-who-pill fulfilled">✅ WHO erfüllt</span>';
        } else if (ev.overall === "excluded") {
          whoPill = '<span class="ifd-who-pill excluded">⛔ WHO Ausschluss</span>';
        } else if (ev.overall === "partial") {
          whoPill = '<span class="ifd-who-pill partial">🟡 WHO ' + ev.pct + " %</span>";
        }

        var tagsHtml = "";
        var synDisclaimerHtml = "";
        if (
          hasAnyActive &&
          (dr.matched.length > 0 ||
            dr.supportiveNo.length > 0 ||
            dr.synonymMatched.length > 0 ||
            dr.excludedReasons.length > 0)
        ) {
          var okChips = dr.matched.concat(dr.supportiveNo);
          var tagInner = "";
          for (var tmi = 0; tmi < Math.min(okChips.length, 6); tmi++) {
            tagInner += '<span class="fd-tag-ok">✓ ' + esc(okChips[tmi].label) + "</span>";
          }
          if (okChips.length > 6) {
            tagInner += '<span class="fd-tag-ok">+' + (okChips.length - 6) + " weitere</span>";
          }
          if (!dr.synonymOnly && dr.synonymMatched.length > 0) {
            for (var smt = 0; smt < Math.min(dr.synonymMatched.length, 3); smt++) {
              var smObj = dr.synonymMatched[smt];
              var firstSrc = smObj.sources[0];
              tagInner +=
                '<span class="fd-tag-syn" title="Kein exakter ICD-10-Wortlaut, sondern klinisch verwandter Begriff / Synonym">≈ Synonym: ' +
                esc(firstSrc.sourceLabel + " ≈ " + firstSrc.targetTerm) +
                "</span>";
            }
          }
          for (var tei = 0; tei < dr.excludedReasons.length; tei++) {
            tagInner += '<span class="fd-tag-ex">✕ ' + esc(dr.excludedReasons[tei]) + "</span>";
          }
          if (tagInner) {
            tagsHtml = '<div class="fd-tags">' + tagInner + "</div>";
          }
          if (dr.synonymOnly && dr.synonymMatched.length > 0) {
            var synPairs = [];
            for (var sdi = 0; sdi < dr.synonymMatched.length; sdi++) {
              var smItem = dr.synonymMatched[sdi];
              for (var ssi = 0; ssi < Math.min(smItem.sources.length, 2); ssi++) {
                var srcPair = smItem.sources[ssi];
                synPairs.push(esc(srcPair.sourceLabel) + " ≈ <em>" + esc(srcPair.targetTerm) + "</em>");
              }
            }
            synDisclaimerHtml =
              '<div class="ifd-syn-disclaimer">' +
              "<strong>⚠️ Synonym-Hinweis (nicht exakter ICD-10-Wortlaut):</strong> " +
              synPairs.slice(0, 4).join(" · ") +
              " — klinisch verwandter Begriff, bitte exakte WHO-Vollkriterien prüfen." +
              "</div>";
          }
        }

        var roleToggleBtn = isLocked
          ? '<button type="button" data-ifd-role="' +
            esc(d.code) +
            '" class="ifd-role-btn ' +
            (ev.role === "sub" ? "sub" : "") +
            '" title="Zwischen Hauptdiagnose (HD) und Nebendiagnose (ND) wechseln">' +
            (ev.role === "main" ? "HD" : "ND") +
            "</button>"
          : "";

        diagListHtml +=
          '<div id="ifd-card-' +
          esc(d.code.replace(/[^a-zA-Z0-9_-]/g, "_")) +
          '" class="fd-dcard ' +
          (isLocked ? "locked " : "") +
          (hasAnyActive && dr.isExcluded ? "excl" : "") +
          '">' +
          '<div class="fd-dtop">' +
          '<div style="flex:1 1 180px;min-width:0;max-width:100%;">' +
          '<div class="row" style="gap:5px;margin-bottom:4px;">' +
          '<span class="fd-code">' +
          esc(compCode) +
          "</span>" +
          (blk
            ? '<span class="bdg" style="background:' +
              blk.bg +
              ";color:" +
              blk.color +
              ';border-color:transparent;">' +
              esc(blk.code) +
              "</span>"
            : "") +
          scoreBadge +
          whoPill +
          (hasAnyActive && d.duration ? '<span class="bdg b-tm">⏱️ ' + esc(d.duration) + "</span>" : "") +
          "</div>" +
          '<div class="bld" style="font-size:0.86rem;color:#0F172A;overflow-wrap:anywhere;">' +
          esc(compName) +
          "</div></div>" +
          '<div class="row" style="gap:5px;flex-shrink:1;max-width:100%;">' +
          '<button type="button" data-ifd-exp="' +
          esc(d.code) +
          '" class="btn btn-sm" style="' +
          (isExp ? "background:#EEF2FF;border-color:#818CF8;color:#3730A3;" : "") +
          '">' +
          (isExp ? "Vollkriterien ▲" : "Vollkriterien ▼") +
          "</button>" +
          roleToggleBtn +
          '<button type="button" data-ifd-lock="' +
          esc(d.code) +
          '" class="fd-lock-btn ' +
          (isLocked ? "act" : "") +
          '">' +
          (isLocked ? "✓ Festgelegt" : "+ Festlegen") +
          "</button>" +
          "</div></div>" +
          tagsHtml +
          synDisclaimerHtml +
          (isExp ? renderWhoChecklistHtml(d, ev, data) : "") +
          "</div>";
      }
    }

    if (!diagListHtml) {
      diagListHtml =
        '<div class="card" style="text-align:center;color:#64748B;font-size:0.82rem;">Keine ICD-10 Diagnosen für den aktuellen Filter gefunden.</div>';
    }

    // Aktives Explorationsfenster rendern falls geöffnet
    var activeFamEntry = null;
    if (state.exploreFamilyId && allRankedFamilies.length) {
      for (var afi = 0; afi < allRankedFamilies.length; afi++) {
        if (allRankedFamilies[afi].family.id === state.exploreFamilyId) {
          activeFamEntry = allRankedFamilies[afi];
          break;
        }
      }
    }
    var exploreModalHtml = activeFamEntry ? renderExploreModalHtml(data, activeFamEntry) : "";

    // Block <select> options
    var blockOpts = '<option value="ALL">Alle Blöcke F00–F99 (' + data.disorders.length + ")</option>";
    for (var bo = 0; bo < data.blocks.length; bo++) {
      var blkO = data.blocks[bo];
      var bCnt = 0;
      for (var bc = 0; bc < data.disorders.length; bc++) {
        if (data.disorders[bc].block === blkO.id) bCnt++;
      }
      blockOpts +=
        '<option value="' +
        esc(blkO.id) +
        '"' +
        (state.blockFilter === blkO.id ? " selected" : "") +
        ">" +
        esc(blkO.code) +
        " · " +
        esc(blkO.name.slice(0, 26)) +
        (blkO.name.length > 26 ? "…" : "") +
        " (" +
        bCnt +
        ")</option>";
    }

    // ------------------------------------------------------------------
    // Step 3: Differentialdiagnosen & Wahrscheinliche Komorbiditäten
    // ------------------------------------------------------------------
    var ddComorbHtml = "";
    if (lockedList.length > 0) {
      var agg = collectDDAndComorb(lockedList, results);

      var lockedChipsHtml = "";
      for (var lci = 0; lci < lockedList.length; lci++) {
        var lk = lockedList[lci];
        var isMain = lk.ev.role === "main";
        var lCode = composeCode(lk.d, lk.e);
        var lName = composeDisplayName(lk.d, lk.e);
        var stIcon =
          lk.ev.overall === "fulfilled" ? "✅" : lk.ev.overall === "excluded" ? "⛔" : lk.ev.overall === "partial" ? "🟡" : "";
        lockedChipsHtml +=
          '<span class="lab-chip" style="background:' +
          (isMain ? "#4F46E5" : "#0F766E") +
          ";color:#FFFFFF;border-color:" +
          (isMain ? "#4F46E5" : "#0F766E") +
          ';">' +
          '<button type="button" data-ifd-role="' +
          esc(lk.d.code) +
          '" style="background:rgba(255,255,255,.2);border:none;color:#FFFFFF;border-radius:5px;padding:1px 5px;font-size:0.68rem;font-weight:800;cursor:pointer;margin-right:4px;" title="HD/ND wechseln">' +
          (isMain ? "HD" : "ND") +
          "</button>" +
          '<span data-open-dd="' +
          esc(lk.d.code) +
          '" style="cursor:pointer;">' +
          esc(lCode) +
          " · " +
          esc(lName) +
          (stIcon ? " " + stIcon : "") +
          "</span>" +
          '<button type="button" data-ifd-lock="' +
          esc(lk.d.code) +
          '" class="lab-chip-rm" style="color:#E0E7FF;" title="Entfernen">×</button>' +
          "</span>";
      }

      var expDdSet = {};
      for (var edi = 0; edi < (state.expandedDdCodes || []).length; edi++) {
        expDdSet[state.expandedDdCodes[edi]] = true;
      }

      var ddCardsHtml = "";
      if (agg.ddList.length) {
        for (var ddi = 0; ddi < agg.ddList.length; ddi++) {
          var dd = agg.ddList[ddi];
          var rSc = dd.canonCode ? agg.scoreLookup[dd.canonCode] : null;
          var ddExpKey = dd.canonCode ? "dd:" + dd.canonCode : "";
          var ddIsExp = !!(ddExpKey && expDdSet[ddExpKey]);
          var hitTag =
            hasAnyActive && rSc && !rSc.isExcluded && rSc.totalMatched > 0
              ? '<span class="fd-score-pill part">' + rSc.totalMatched + " Kriterien passen</span>"
              : "";
          var ddWhoBadge = "";
          if (rSc && rSc.ev.overall === "fulfilled") {
            ddWhoBadge = '<span class="ifd-who-pill fulfilled">✅ WHO erfüllt</span>';
          } else if (rSc && rSc.ev.overall === "excluded") {
            ddWhoBadge = '<span class="ifd-who-pill excluded">⛔ WHO Ausschluss</span>';
          } else if (rSc && rSc.ev.overall === "partial") {
            ddWhoBadge = '<span class="ifd-who-pill partial">🟡 WHO ' + rSc.ev.pct + " %</span>";
          }
          ddCardsHtml +=
            '<div class="fd-dd-item">' +
            '<div class="bet" style="gap:6px;margin-bottom:4px;">' +
            '<div class="row" style="gap:5px;">' +
            '<span class="fd-code">' +
            esc(dd.displayCode) +
            "</span>" +
            '<strong style="font-size:0.79rem;color:#0F172A;">' +
            esc(dd.displayName) +
            "</strong>" +
            hitTag +
            ddWhoBadge +
            "</div>" +
            '<div class="row" style="gap:4px;">' +
            (dd.canonCode
              ? '<button type="button" data-toggle-dd-who="' +
                esc(ddExpKey) +
                '" data-dd-sub="' +
                esc(dd.substance || "") +
                '" class="btn btn-sm" style="' +
                (ddIsExp ? "background:#EEF2FF;border-color:#818CF8;color:#3730A3;" : "") +
                '">' +
                (ddIsExp ? "📖 Vollkriterien ▲" : "📖 Vollkriterien ▼") +
                "</button>" +
                '<button type="button" data-ifd-lock-dd="' +
                esc(dd.canonCode) +
                '" data-role-set="main" class="btn btn-sm">+ Festlegen</button>'
              : "") +
            "</div></div>" +
            '<p class="tx-xs" style="color:#334155;line-height:1.5;">' +
            dd.notes.map(esc).join(" · ") +
            "</p>" +
            '<div class="tx-xs mut" style="margin-top:3px;font-size:0.68rem;">Relevant zu: ' +
            esc(dd.from.join(", ")) +
            "</div>" +
            (ddIsExp && rSc ? renderWhoChecklistHtml(rSc.item, rSc.ev, data) : "") +
            "</div>";
        }
      } else {
        ddCardsHtml =
          '<p class="tx-xs mut mt2">Keine weiteren offenen Differentialdiagnosen (alle direkten DD bereits festgelegt).</p>';
      }

      var comorbCardsHtml = "";
      if (agg.comorbList.length) {
        for (var cmi = 0; cmi < agg.comorbList.length; cmi++) {
          var cm = agg.comorbList[cmi];
          var cSc = cm.canonCode ? agg.scoreLookup[cm.canonCode] : null;
          var cmExpKey = cm.canonCode ? "cm:" + cm.canonCode : "";
          var cmIsExp = !!(cmExpKey && expDdSet[cmExpKey]);
          var cHitTag =
            hasAnyActive && cSc && !cSc.isExcluded && cSc.totalMatched > 0
              ? '<span class="fd-score-pill all">' + cSc.totalMatched + " Treffer im Fall</span>"
              : "";
          var cmWhoBadge = "";
          if (cSc && cSc.ev.overall === "fulfilled") {
            cmWhoBadge = '<span class="ifd-who-pill fulfilled">✅ WHO erfüllt</span>';
          } else if (cSc && cSc.ev.overall === "excluded") {
            cmWhoBadge = '<span class="ifd-who-pill excluded">⛔ WHO Ausschluss</span>';
          } else if (cSc && cSc.ev.overall === "partial") {
            cmWhoBadge = '<span class="ifd-who-pill partial">🟡 WHO ' + cSc.ev.pct + " %</span>";
          }
          comorbCardsHtml +=
            '<div class="fd-dd-item" style="border-color:#DCFCE7;">' +
            '<div class="bet" style="gap:6px;margin-bottom:4px;">' +
            '<div class="row" style="gap:5px;">' +
            '<span class="fd-code" style="background:#ECFDF5;color:#065F46;border-color:#A7F3D0;">' +
            esc(cm.displayCode) +
            "</span>" +
            '<strong style="font-size:0.79rem;color:#0F172A;">' +
            esc(cm.displayName) +
            "</strong>" +
            cHitTag +
            cmWhoBadge +
            "</div>" +
            '<div class="row" style="gap:4px;">' +
            (cm.canonCode
              ? '<button type="button" data-toggle-dd-who="' +
                esc(cmExpKey) +
                '" data-dd-sub="' +
                esc(cm.substance || "") +
                '" class="btn btn-sm" style="' +
                (cmIsExp ? "background:#ECFDF5;border-color:#34D399;color:#065F46;" : "") +
                '">' +
                (cmIsExp ? "📖 Prüfen ▲" : "📖 Prüfen ▼") +
                "</button>" +
                '<button type="button" data-ifd-lock-dd="' +
                esc(cm.canonCode) +
                '" data-role-set="sub" class="btn btn-sm">+ Als ND</button>'
              : "") +
            "</div></div>" +
            '<p class="tx-xs" style="color:#334155;line-height:1.5;">' +
            cm.notes.map(esc).join(" · ") +
            "</p>" +
            '<div class="tx-xs mut" style="margin-top:3px;font-size:0.68rem;">Häufig bei: ' +
            esc(cm.from.join(", ")) +
            "</div>" +
            (cmIsExp && cSc ? renderWhoChecklistHtml(cSc.item, cSc.ev, data) : "") +
            "</div>";
        }
      } else {
        comorbCardsHtml = '<p class="tx-xs mut mt2">Alle typischen Komorbiditäten sind bereits festgelegt.</p>';
      }

      ddComorbHtml =
        '<div id="ifd-dd-section" class="fd-dd-panel">' +
        '<div class="bet mb2">' +
        "<div>" +
        '<span class="bdg b-kr" style="margin-bottom:4px;">🎯 3. Diagnose-Festlegung aktiv (' +
        lockedList.length +
        ")</span>" +
        '<h3 class="bld" style="font-size:1.02rem;color:#0F172A;">Differentialdiagnosen &amp; Wahrscheinliche Komorbiditäten</h3>' +
        "</div>" +
        '<div class="row" style="gap:6px;">' +
        '<button type="button" id="ifd-save-2" class="btn btn-p btn-sm">💾 Fall lokal speichern</button>' +
        '<button type="button" id="ifd-copy-sum" class="btn btn-sm">📋 Diagnosebericht kopieren</button>' +
        "</div></div>" +
        '<div class="row" style="gap:6px;margin-bottom:10px;">' +
        lockedChipsHtml +
        "</div>" +
        '<div class="fd-dd-grid">' +
        '<div class="fd-dd-box">' +
        '<div class="bet">' +
        '<strong style="font-size:0.84rem;color:#312E81;">⚖️ Wichtige Differentialdiagnosen (DD)</strong>' +
        '<span class="tx-xs mut">WHO-Abgrenzung prüfen</span>' +
        "</div>" +
        ddCardsHtml +
        "</div>" +
        '<div class="fd-dd-box" style="background:#F0FDF4;border-color:#BBF7D0;">' +
        '<div class="bet">' +
        '<strong style="font-size:0.84rem;color:#065F46;">🔗 Wahrscheinliche Komorbiditäten</strong>' +
        '<span class="tx-xs" style="color:#047857;">Häufige Begleitstörungen</span>' +
        "</div>" +
        comorbCardsHtml +
        "</div></div></div>";
    } else {
      ddComorbHtml =
        '<div class="card mt3" style="text-align:center;border:1.5px dashed #CBD5E1;background:#F8FAFC;">' +
        '<p class="tx-sm bld" style="color:#334155;">🎯 Schritt 3: Auf eine oder mehrere Diagnosen festlegen</p>' +
        '<p class="tx-xs mut mt2">Prüfe bei deinen Top-Kandidaten rechts die <strong>«Vollkriterien ▼»</strong> nach WHO ICD-10 und klicke auf <strong>«+ Festlegen»</strong> — danach erscheinen hier automatisch passende <strong>Differentialdiagnosen (DD)</strong> und <strong>wahrscheinliche Komorbiditäten</strong>.</p>' +
        "</div>";
    }

    var resetBtnHtml = state.confirmReset
      ? '<button type="button" id="ifd-reset-confirm" class="btn btn-sm btn-er">Wirklich neu starten?</button>' +
        '<button type="button" id="ifd-reset-cancel" class="btn btn-sm">Abbrechen</button>'
      : '<button type="button" id="ifd-reset-ask" class="btn btn-sm btn-er">＋ Neuer Fall</button>';

    // Build AMDP-Befund workbench HTML when in "amdp" mode
    var amdpPaneHtml = "";
    if (amdpBridge && state.inputMode === "amdp") {
      var amdpSelSet = {};
      for (var asi = 0; asi < state.amdpSelected.length; asi++) {
        amdpSelSet[state.amdpSelected[asi]] = true;
      }
      var amdpOpenSet = {};
      for (var aoi = 0; aoi < state.openAmdpDoms.length; aoi++) {
        amdpOpenSet[state.openAmdpDoms[aoi]] = true;
      }
      var aq = (state.amdpSearch || "").trim().toLowerCase();
      var amdpSources = amdpBridge.loadAmdpDleSources();
      var critLookupAmdp = buildCritMap(data);
      var amdpTrans = amdpBridge.translateAmdpToCriteria(state.amdpSelected);

      // 1. AMDPdle Importer + Paste toggle
      var impSelectHtml = "";
      if (amdpSources.length > 0) {
        var srcOpts = "";
        for (var sri = 0; sri < amdpSources.length; sri++) {
          var srcObj = amdpSources[sri];
          var cntSel = Object.keys(srcObj.selected || {}).length;
          srcOpts +=
            '<option value="' +
            esc(srcObj.id) +
            '">' +
            (srcObj.isDraft ? "📝 " : "📁 ") +
            esc(srcObj.title) +
            " (" +
            cntSel +
            " Merkmale)</option>";
        }
        impSelectHtml =
          '<div class="ifd-amdp-imp-row">' +
          '<select id="ifd-amdp-src-sel">' +
          srcOpts +
          "</select>" +
          '<button type="button" id="ifd-amdp-import" class="btn btn-sm btn-p">Übernehmen</button>' +
          '<button type="button" id="ifd-amdp-toggle-paste" class="btn btn-sm">📋 Text einfügen</button>' +
          "</div>";
      } else {
        impSelectHtml =
          '<div class="bet" style="gap:6px;">' +
          '<span class="tx-xs" style="color:#115E59;">Markiere Merkmale direkt im vollständigen 140er-AMDP-Bogen (Psychisch 1–100 &amp; Somatisch 101–140) oder übernimm Befunde aus <strong>AMDPdle → Freier Befund</strong>.</span>' +
          '<button type="button" id="ifd-amdp-toggle-paste" class="btn btn-sm" style="flex-shrink:0;">📋 Befundtext einfügen</button>' +
          "</div>";
      }

      var pasteBoxHtml = state.showAmdpPaste
        ? '<div style="display:flex;flex-direction:column;gap:5px;padding-top:4px;border-top:1px solid #99F6E4;">' +
          '<textarea id="ifd-amdp-paste-ta" rows="3" placeholder="Kopierten AMDP-Befundtext hier einfügen (1–140, z.B. 63 Deprimiert, 104 Früherwachen, 119 Herzklopfen, 48 Stimmenhören...)">' +
          esc(state.amdpPasteText || "") +
          "</textarea>" +
          '<div class="row" style="gap:6px;justify-content:flex-end;">' +
          '<button type="button" id="ifd-amdp-parse-btn" class="btn btn-sm btn-p">✓ AMDP-Merkmale erkennen &amp; überführen</button>' +
          "</div></div>"
        : "";

      var amdpImportBoxHtml =
        '<div class="ifd-amdp-box">' +
        '<div style="font-size:0.73rem;font-weight:800;color:#0F766E;">🧠 AMDP-Befund direkt in Diagnose überführen</div>' +
        impSelectHtml +
        pasteBoxHtml +
        "</div>";

      // 2. Live Mapping Summary (Selected AMDP -> Derived Criteria + Quick-Jump to Duration/Exclusions)
      var amdpMappingBoxHtml = "";
      if (state.amdpSelected.length > 0) {
        var amdpChips = "";
        for (var ci2 = 0; ci2 < state.amdpSelected.length; ci2++) {
          var sItem = amdpBridge.byId[state.amdpSelected[ci2]];
          if (!sItem) continue;
          amdpChips +=
            '<span class="ifd-act-chip amdp">' +
            esc(sItem.id + " " + sItem.name) +
            '<button type="button" data-amdp-toggle="' +
            sItem.id +
            '" title="Entfernen">×</button></span>';
        }
        var mappedRows = "";
        for (var mi = 0; mi < amdpTrans.mappedList.length; mi++) {
          var mp = amdpTrans.mappedList[mi];
          var cObj = critLookupAmdp[mp.critId];
          if (!cObj) continue;
          var srcNums = mp.fromAmdp
            .map(function (x) {
              return x.id;
            })
            .join(", ");
          mappedRows +=
            '<span class="ifd-act-chip">✓ ' +
            esc(cObj.label) +
            ' <span style="opacity:0.72;">(AMDP ' +
            esc(srcNums) +
            ")</span></span>";
        }
        var ctxNoteHtml =
          amdpTrans.contextAmdp && amdpTrans.contextAmdp.length
            ? '<div class="tx-xs" style="color:#475569;"><strong>Klinischer Zusatzkontext (AMDP):</strong> ' +
              amdpTrans.contextAmdp
                .map(function (x) {
                  return esc(x.id + " " + x.name);
                })
                .join(" · ") +
              "</div>"
            : "";

        var topCand = results.length && !results[0].isExcluded ? results[0] : null;
        var topCodePreview = topCand ? composeCode(topCand.item, peekEntry(topCand.item.code)) : "";
        var liveBadgeHtml =
          hasAnyActive && candidateCount > 0
            ? '<span class="tx-xs" style="color:#065F46;font-weight:700;">→ ' +
              candidateCount +
              " mögliche " +
              (candidateCount === 1 ? "Diagnose" : "Diagnosen") +
              (topCodePreview ? " · Top: " + esc(topCodePreview) : "") +
              "</span>"
            : "";

        amdpMappingBoxHtml =
          '<div class="ifd-amdp-map">' +
          '<div class="bet" style="gap:6px;">' +
          '<div style="display:flex;flex-wrap:wrap;align-items:center;gap:6px;min-width:0;">' +
          '<span class="tx-xs bld" style="color:#312E81;">✓ ' +
          state.amdpSelected.length +
          " AMDP-" +
          (state.amdpSelected.length === 1 ? "Merkmal" : "Merkmale") +
          " → " +
          amdpTrans.mappedList.length +
          " Diagnose-" +
          (amdpTrans.mappedList.length === 1 ? "Kriterium" : "Kriterien") +
          " aktiv</span>" +
          liveBadgeHtml +
          "</div>" +
          '<div class="row" style="gap:5px;">' +
          (hasAnyActive
            ? '<button type="button" id="ifd-amdp-jump-diag" class="btn btn-sm" style="background:#ECFDF5;border-color:#6EE7B7;color:#065F46;">↓ Live-Diagnose (' +
              candidateCount +
              ")</button>"
            : "") +
          '<button type="button" id="ifd-amdp-jump-time" class="btn btn-sm" style="background:#FFFFFF;border-color:#A5B4FC;color:#3730A3;">⏱️ Zeitdauer &amp; Ausschlüsse →</button>' +
          "</div>" +
          "</div>" +
          '<div style="display:flex;flex-wrap:wrap;gap:4px;max-height:74px;overflow-y:auto;">' +
          amdpChips +
          "</div>" +
          (mappedRows
            ? '<div style="display:flex;flex-wrap:wrap;gap:4px;padding-top:4px;border-top:1px solid #C7D2FE;max-height:84px;overflow-y:auto;">' +
              mappedRows +
              "</div>"
            : "") +
          ctxNoteHtml +
          "</div>";
      }

      // 3. 19-Domain Interactive AMDP-140 Accordion (Psychisch 1–100 + Somatisch 101–140)
      var amdpDomsHtml = "";
      var psychActTotal = state.amdpSelected.filter(function (id) { return id <= 100; }).length;
      var somatActTotal = state.amdpSelected.filter(function (id) { return id > 100; }).length;
      var shownPsychHdr = false;
      var shownSomatHdr = false;
      for (var di2 = 0; di2 < amdpBridge.domains.length; di2++) {
        var domObj = amdpBridge.domains[di2];
        var domSyms = [];
        var domAct = 0;
        for (var si2 = 0; si2 < amdpBridge.symptoms.length; si2++) {
          var symObj = amdpBridge.symptoms[si2];
          if (symObj.domain !== domObj.id) continue;
          if (amdpSelSet[symObj.id]) domAct++;
          if (
            !aq ||
            String(symObj.id) === aq ||
            symObj.name.toLowerCase().indexOf(aq) !== -1 ||
            symObj.def.toLowerCase().indexOf(aq) !== -1 ||
            domObj.name.toLowerCase().indexOf(aq) !== -1 ||
            (symObj.aliases || []).some(function (al) {
              return al.toLowerCase().indexOf(aq) !== -1;
            })
          ) {
            domSyms.push(symObj);
          }
        }
        if (aq && !domSyms.length) continue;

        if (domObj.part === "psych" && !shownPsychHdr) {
          shownPsychHdr = true;
          amdpDomsHtml +=
            '<div class="ifd-amdp-part-hdr">' +
            "<span>🧠 Psychischer Befund (Bereiche 1–12 · Items 1–100)</span>" +
            (psychActTotal > 0 ? "<span>" + psychActTotal + " aktiv</span>" : "<span>100 Items</span>") +
            "</div>";
        } else if (domObj.part === "somat" && !shownSomatHdr) {
          shownSomatHdr = true;
          amdpDomsHtml +=
            '<div class="ifd-amdp-part-hdr somat">' +
            "<span>🩺 Somatischer Befund (Bereiche 13–19 · Items 101–140)</span>" +
            (somatActTotal > 0 ? "<span>" + somatActTotal + " aktiv</span>" : "<span>40 Items</span>") +
            "</div>";
        }

        var dOpen = !!aq || !!amdpOpenSet[domObj.id];
        var dBodyHtml = "";
        if (dOpen) {
          var sRows = "";
          for (var sri2 = 0; sri2 < domSyms.length; sri2++) {
            var sy = domSyms[sri2];
            var isSelA = !!amdpSelSet[sy.id];
            sRows +=
              '<div class="ifd-amdp-row ' +
              (isSelA ? "sel" : "") +
              '" data-amdp-toggle="' +
              sy.id +
              '">' +
              '<span class="ifd-amdp-num">' +
              sy.id +
              "</span>" +
              '<div style="flex:1;min-width:0;">' +
              '<div style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;">' +
              '<span class="bld" style="font-size:0.79rem;color:#0F172A;">' +
              esc(sy.name) +
              "</span>" +
              '<span class="ifd-amdp-src">' +
              esc(sy.source) +
              "</span></div>" +
              '<div style="font-size:0.7rem;color:#64748B;line-height:1.35;margin-top:1px;">' +
              esc(sy.def) +
              "</div></div>" +
              '<span class="ifd-amdp-chk">' +
              (isSelA ? "✓" : "") +
              "</span></div>";
          }
          dBodyHtml = '<div class="fd-sec-body">' + sRows + "</div>";
        }

        amdpDomsHtml +=
          '<div class="fd-sec">' +
          '<button type="button" data-amdp-dom="' +
          domObj.id +
          '" class="fd-sec-btn">' +
          '<span style="display:flex;align-items:center;gap:7px;">' +
          '<span style="width:9px;height:9px;border-radius:999px;background:' +
          domObj.color +
          ';flex-shrink:0;"></span>' +
          "<span>" +
          esc(domObj.id + ". " + domObj.name) +
          ' <span style="font-weight:600;color:#94A3B8;font-size:0.71rem;">(' +
          esc(domObj.range) +
          ")</span></span></span>" +
          '<span class="row" style="gap:6px;font-size:0.7rem;color:#64748B;flex-shrink:0;">' +
          (domAct > 0 ? '<strong style="color:#0F766E;">' + domAct + " aktiv</strong>" : "") +
          "<span>" +
          (dOpen ? "▲" : "▼") +
          "</span></span></button>" +
          dBodyHtml +
          "</div>";
      }
      if (!amdpDomsHtml) {
        amdpDomsHtml =
          '<div class="card" style="text-align:center;color:#64748B;font-size:0.81rem;">Kein AMDP-Merkmal für diesen Suchbegriff gefunden.</div>';
      }

      amdpPaneHtml =
        amdpImportBoxHtml +
        amdpMappingBoxHtml +
        '<div class="mb3">' +
        '<input id="ifd-amdp-search" type="text" value="' +
        esc(state.amdpSearch) +
        '" placeholder="🔍 AMDP-Merkmal oder Nummer (1–140) suchen (z.B. 48, 104, Früherwachen, 119, Herzklopfen, 131)..." />' +
        "</div>" +
        '<div id="ifd-crit-scroll" style="width:100%;max-width:100%;max-height:700px;overflow-y:auto;overflow-x:hidden;padding-right:3px;">' +
        amdpDomsHtml +
        "</div>";
    }

    var step1ModeSwitchHtml = amdpBridge
      ? '<div class="ifd-mode-sw" role="tablist" aria-label="Eingabemodus Befund">' +
        '<button type="button" role="tab" aria-selected="' +
        (state.inputMode === "tree" ? "true" : "false") +
        '" data-ifd-inmode="tree" class="ifd-mode-btn ' +
        (state.inputMode === "tree" ? "act" : "") +
        '">🌳 Symptom-Baum (128)</button>' +
        '<button type="button" role="tab" aria-selected="' +
        (state.inputMode === "amdp" ? "true" : "false") +
        '" data-ifd-inmode="amdp" class="ifd-mode-btn amdp ' +
        (state.inputMode === "amdp" ? "act" : "") +
        '">📋 AMDP-Befund (1–140)' +
        (state.amdpSelected.length > 0 ? " (" + state.amdpSelected.length + ")" : "") +
        "</button></div>"
      : "";

    var leftPaneBodyHtml =
      state.inputMode === "amdp" && amdpBridge
        ? amdpPaneHtml
        : '<div class="mb3">' +
          '<input id="ifd-csearch" type="text" value="' +
          esc(state.critSearch) +
          '" placeholder="🔍 Symptome, AMDP-Nr./Begriff oder Dauer suchen (z.B. Schlaf, 48, Deprimiert, Angst, 2 Wochen)..." />' +
          "</div>" +
          activeChipsHtml +
          '<div id="ifd-crit-scroll" style="width:100%;max-width:100%;max-height:760px;overflow-y:auto;overflow-x:hidden;padding-right:3px;">' +
          critSectionsHtml +
          "</div>";

    mountContainer.innerHTML =
      '<div class="ifd-wrap">' +
      // TOP HEADER CARD
      '<div class="fd-head">' +
      '<div class="bet mb2">' +
      "<div>" +
      '<div class="row" style="gap:6px;margin-bottom:4px;">' +
      '<span class="bdg b-kr">📖 WHO ICD-10 Voll-Diagnostik (F00–F99)</span>' +
      (activeSaved
        ? '<span class="bdg" style="background:#EEF2FF;color:#3730A3;border-color:#C7D2FE;">📂 Geladen: ' +
          esc(activeSaved.title) +
          "</span>"
        : '<span class="tx-xs mut">Alle ' + data.disorders.length + " Diagnosen · Ranking + vollständige WHO-Kriterien</span>") +
      (state.toast ? '<span class="ifd-toast">' + esc(state.toast) + "</span>" : "") +
      "</div>" +
      '<h2 class="bld" style="font-size:1.08rem;color:#0F172A;">Klinisches ICD-10 Diagnose-Tool (F00–F99)</h2>' +
      '<p class="tx-xs mut" style="margin-top:2px;">' +
      "1. Links Symptome im <strong>Symptom-Baum</strong> oder direkt als <strong>AMDP-Befund (1–140)</strong> erfassen → " +
      "2. Rechts das Live-Ranking prüfen und per <strong>«Vollkriterien ▼»</strong> jede WHO-Checkliste (inkl. 4./5. Stelle) exakt verifizieren → " +
      "3. Mit <strong>«+ Festlegen»</strong> unten automatisch Differentialdiagnosen &amp; Komorbiditäten abrufen." +
      "</p></div>" +
      '<div class="row" style="gap:6px;">' +
      '<button type="button" id="ifd-save" class="btn btn-p btn-sm">' +
      (activeSaved ? "💾 Änderungen speichern" : "💾 Fall speichern") +
      "</button>" +
      (activeSaved ? '<button type="button" id="ifd-save-new" class="btn btn-sm">💾 Als neuen Fall</button>' : "") +
      '<button type="button" id="ifd-toggle-saved" class="btn btn-sm" style="' +
      (state.showSaved ? "background:#0F172A;border-color:#0F172A;color:#FFFFFF;" : "") +
      '">📁 Gespeicherte Fälle (' +
      savedCases.length +
      ")</button>" +
      (lockedList.length > 0
        ? '<button type="button" id="ifd-jump-dd" class="btn btn-sm" style="background:#ECFDF5;border-color:#A7F3D0;color:#065F46;">🎯 DD &amp; Komorb. (' +
          lockedList.length +
          ")</button>"
        : "") +
      '<button type="button" id="ifd-copy-top" class="btn btn-sm">📋 Bericht kopieren</button>' +
      resetBtnHtml +
      "</div></div>" +
      savedDrawerHtml +
      '<div class="g2" style="gap:10px;">' +
      '<div><label class="tx-xs bld" style="color:#475569;display:block;margin-bottom:3px;" for="ifd-title">Falltitel / Kürzel (optional)</label>' +
      '<input id="ifd-title" type="text" value="' +
      esc(state.caseTitle) +
      '" placeholder="z.B. Fall · Frau S., 38 J. (AMDP / Erstgespräch)" /></div>' +
      '<div><label class="tx-xs bld" style="color:#475569;display:block;margin-bottom:3px;" for="ifd-notes">Kurze Fallnotizen / Befundkontext</label>' +
      '<input id="ifd-notes" type="text" value="' +
      esc(state.caseNotes) +
      '" placeholder="z.B. Seit 4 Wochen, somatisch unauffällig, Selbstbericht + Fremdanamnese..." /></div>' +
      "</div></div>" +
      // MAIN 2-COLUMN WORKSPACE
      '<div class="fd-grid">' +
      // LEFT PANE: 1. Symptome & Befund erfassen (diagnosefrei + AMDP-Befund)
      '<div class="fd-panel">' +
      '<div class="bet mb2">' +
      "<div>" +
      '<h3 class="bld" style="font-size:0.92rem;color:#0F172A;">1. Symptome &amp; Befund erfassen</h3>' +
      '<p class="tx-xs mut">' +
      (hasAnyActive
        ? '<strong style="color:#059669;">✓ ' +
          rank.yesIds.length +
          ' zutreffend</strong> · <strong style="color:#DC2626;">✕ ' +
          rank.noIds.length +
          " verneint</strong>" +
          (state.amdpSelected.length > 0
            ? ' · <strong style="color:#0F766E;">🧠 ' + state.amdpSelected.length + " AMDP</strong>"
            : "")
        : "Diagnosefrei nach Befund- &amp; Erlebnisbereichen oder direkt per AMDP-Befund (1–140)") +
      "</p></div>" +
      '<div class="row" style="gap:4px;">' +
      '<button type="button" id="ifd-secs-open" class="btn btn-sm" title="Alle Bereiche öffnen">Alle auf</button>' +
      '<button type="button" id="ifd-secs-close" class="btn btn-sm" title="Alle Bereiche schliessen">Alle zu</button>' +
      (hasAnyActive || state.amdpSelected.length > 0
        ? '<button type="button" id="ifd-clear-crit" class="btn btn-sm">↺ Leeren</button>'
        : "") +
      "</div></div>" +
      step1ModeSwitchHtml +
      leftPaneBodyHtml +
      "</div>" +
      // RIGHT PANE: 2. Live-Diagnose-Ranking + WHO Vollkriterien / Exploration
      '<div id="ifd-diag-panel" class="fd-panel">' +
      '<div class="bet mb2" style="gap:8px;align-items:flex-start;">' +
      '<div style="min-width:0;flex:1;">' +
      '<h3 class="bld" style="font-size:0.92rem;color:#0F172A;">2. Live-Diagnose-Ranking (' +
      (useFamilyView
        ? filteredFamilies.length + " / " + allRankedFamilies.length + " Störungsbilder"
        : filteredResults.length + " / " + data.disorders.length) +
      ")</h3>" +
      '<p class="tx-xs mut">' +
      (hasAnyActive
        ? "Sortiert nach Wahrscheinlichkeit · <strong>" +
          (useFamilyView ? famExactCount : exactCandidateCount) +
          "</strong> exakt" +
          ((useFamilyView ? famSynOnlyCount : synonymOnlyCount) > 0
            ? ' · <strong style="color:#92400E;">' +
              (useFamilyView ? famSynOnlyCount : synonymOnlyCount) +
              "</strong> über Synonyme"
            : "") +
          " · <strong>" +
          (useFamilyView ? famExclCount : excludedCount) +
          "</strong> ausgeschlossen/0 Treffer"
        : useFamilyView
        ? "Gruppiert nach Störungsbildern (F00–F99) — klicke «Explorieren →» für Schweregrad &amp; Unterform"
        : "Anfangsstatus: Alle " + data.disorders.length + " WHO ICD-10 Einzelcodes sortiert nach Code (F00–F99)") +
      "</p></div>" +
      '<div class="row" style="gap:6px;flex-wrap:wrap;justify-content:flex-end;">' +
      (famExplorer && famReg
        ? '<div class="ifd-view-seg" role="tablist" aria-label="Ansicht wählen">' +
          '<button type="button" class="ifd-view-btn' +
          (useFamilyView ? " act" : "") +
          '" data-ifd-dview="families">Störungsbilder (' +
          allRankedFamilies.length +
          ")</button>" +
          '<button type="button" class="ifd-view-btn' +
          (!useFamilyView ? " act" : "") +
          '" data-ifd-dview="single">Einzelcodes (' +
          data.disorders.length +
          ")</button></div>"
        : "") +
      (hasAnyActive
        ? '<button type="button" id="ifd-toggle-excl" class="btn btn-sm">' +
          (state.showExcluded
            ? "Ausgeschlossene ausblenden (" + (useFamilyView ? famExclCount : excludedCount) + ")"
            : "Ausgeschlossene anzeigen (" + (useFamilyView ? famExclCount : excludedCount) + ")") +
          "</button>"
        : "") +
      "</div></div>" +
      '<div class="ifd-filter-bar">' +
      '<input id="ifd-dsearch" type="text" value="' +
      esc(state.diagSearch) +
      '" placeholder="🔍 Diagnosen &amp; WHO-Kriterien filtern (Code, Name, Symptom)..." />' +
      '<select id="ifd-block-filter">' +
      blockOpts +
      "</select></div>" +
      '<div class="ifd-qtabs">' +
      '<button type="button" class="ifd-qtab ' +
      (state.quickFilter === "all" ? "act" : "") +
      '" data-ifd-qtab="all">Alle (' +
      (useFamilyView ? allRankedFamilies.length : data.disorders.length) +
      ")</button>" +
      '<button type="button" class="ifd-qtab ' +
      (state.quickFilter === "checked" ? "act" : "") +
      '" data-ifd-qtab="checked">WHO geprüft (' +
      (useFamilyView ? famCheckedCount : countChecked) +
      ")</button>" +
      '<button type="button" class="ifd-qtab ' +
      (state.quickFilter === "fulfilled" ? "act" : "") +
      '" data-ifd-qtab="fulfilled">✅ WHO erfüllt (' +
      (useFamilyView ? famFulfilledCount : countFulfilled) +
      ")</button>" +
      '<button type="button" class="ifd-qtab ' +
      (state.quickFilter === "locked" ? "act" : "") +
      '" data-ifd-qtab="locked">📌 Festgelegt (' +
      (useFamilyView ? famLockedCount : lockedList.length) +
      ")</button>" +
      "</div>" +
      '<div id="ifd-diag-scroll" style="width:100%;max-width:100%;max-height:760px;overflow-y:auto;overflow-x:hidden;padding-right:4px;">' +
      diagListHtml +
      "</div></div>" +
      "</div>" +
      // BOTTOM PANEL: 3. DD & Komorbiditäten
      ddComorbHtml +
      exploreModalHtml +
      "</div>";

    // Restore ALL scroll positions synchronously (prevents jump-to-top bug!)
    var newCritEl = document.getElementById("ifd-crit-scroll");
    if (newCritEl) newCritEl.scrollTop = prevCritTop;
    var newDiagEl = document.getElementById("ifd-diag-scroll");
    if (newDiagEl) newDiagEl.scrollTop = prevDiagTop;
    var newSavedEl = document.getElementById("ifd-saved-scroll");
    if (newSavedEl) newSavedEl.scrollTop = prevSavedTop;
    var newExpEl = document.getElementById("ifd-exp-scroll");
    if (newExpEl) {
      if (state.exploreFocusSub && state.exploreStep === 2) {
        var focusTarget = document.getElementById("ifd-exp-sub-" + state.exploreFocusSub.replace(/[^a-zA-Z0-9_-]/g, "_"));
        if (focusTarget) {
          newExpEl.scrollTop = Math.max(0, focusTarget.offsetTop - 16);
        } else {
          newExpEl.scrollTop = prevExpTop;
        }
        state.exploreFocusSub = "";
      } else {
        newExpEl.scrollTop = prevExpTop;
      }
    }
    if ((window.scrollY || document.documentElement.scrollTop || 0) !== prevWinY) {
      try {
        window.scrollTo({ top: prevWinY, behavior: "instant" });
      } catch (e) {
        window.scrollTo(0, prevWinY);
      }
    }

    bindEvents();
  }

  /* =====================================================================
   * EVENT BINDING
   * ===================================================================== */
  function bindEvents() {
    var titleEl = document.getElementById("ifd-title");
    if (titleEl) {
      titleEl.oninput = function (e) {
        state.caseTitle = e.target.value;
        saveDraft();
      };
    }
    var notesEl = document.getElementById("ifd-notes");
    if (notesEl) {
      notesEl.oninput = function (e) {
        state.caseNotes = e.target.value;
        saveDraft();
      };
    }

    var saveBtn = document.getElementById("ifd-save");
    if (saveBtn) saveBtn.onclick = function () { saveCurrentCase(false); };
    var saveBtn2 = document.getElementById("ifd-save-2");
    if (saveBtn2) saveBtn2.onclick = function () { saveCurrentCase(false); };
    var saveNewBtn = document.getElementById("ifd-save-new");
    if (saveNewBtn) saveNewBtn.onclick = function () { saveCurrentCase(true); };

    var toggleSavedBtn = document.getElementById("ifd-toggle-saved");
    if (toggleSavedBtn) {
      toggleSavedBtn.onclick = function () {
        state.showSaved = !state.showSaved;
        state.confirmDeleteId = null;
        render();
      };
    }
    var closeSavedBtn = document.getElementById("ifd-close-saved");
    if (closeSavedBtn) {
      closeSavedBtn.onclick = function () {
        state.showSaved = false;
        render();
      };
    }

    var jumpDd = document.getElementById("ifd-jump-dd");
    if (jumpDd) {
      jumpDd.onclick = function () {
        var el = document.getElementById("ifd-dd-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      };
    }

    function doCopy() {
      var txt = buildClinicalReport();
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(
          function () { showToast("✓ Klinischer Diagnosebericht kopiert"); },
          function () { showToast("Hinweis: Kopieren nicht erlaubt"); }
        );
      } else {
        showToast("Hinweis: Zwischenablage nicht verfügbar");
      }
    }
    var copyTop = document.getElementById("ifd-copy-top");
    if (copyTop) copyTop.onclick = doCopy;
    var copySum = document.getElementById("ifd-copy-sum");
    if (copySum) copySum.onclick = doCopy;

    var rstAsk = document.getElementById("ifd-reset-ask");
    if (rstAsk) {
      rstAsk.onclick = function () {
        state.confirmReset = true;
        render();
      };
    }
    var rstConf = document.getElementById("ifd-reset-confirm");
    if (rstConf) rstConf.onclick = resetCase;
    var rstCancel = document.getElementById("ifd-reset-cancel");
    if (rstCancel) {
      rstCancel.onclick = function () {
        state.confirmReset = false;
        render();
      };
    }

    // Saved case buttons
    mountContainer.querySelectorAll("[data-load-case]").forEach(function (b) {
      b.onclick = function () { loadCaseById(b.getAttribute("data-load-case")); };
    });
    mountContainer.querySelectorAll("[data-del-ask]").forEach(function (b) {
      b.onclick = function () {
        state.confirmDeleteId = b.getAttribute("data-del-ask");
        render();
      };
    });
    mountContainer.querySelectorAll("[data-del-confirm]").forEach(function (b) {
      b.onclick = function () { deleteCaseById(b.getAttribute("data-del-confirm")); };
    });

    // Step 1 input mode switcher (Symptom-Baum vs. AMDP-Befund)
    mountContainer.querySelectorAll("[data-ifd-inmode]").forEach(function (b) {
      b.onclick = function () {
        var nextMode = b.getAttribute("data-ifd-inmode");
        if (nextMode === "tree" || nextMode === "amdp") {
          state.inputMode = nextMode;
          saveDraft();
          render();
        }
      };
    });

    // AMDP-Befund controls (Import from AMDPdle, Paste parser, Search, Accordions, Item toggle)
    var amdpImpBtn = document.getElementById("ifd-amdp-import");
    if (amdpImpBtn) {
      amdpImpBtn.onclick = function () {
        var bridge = getAmdpBridge();
        var selEl = document.getElementById("ifd-amdp-src-sel");
        if (!bridge || !selEl) return;
        var chosenId = selEl.value;
        var sources = bridge.loadAmdpDleSources();
        var matchSrc = null;
        for (var i = 0; i < sources.length; i++) {
          if (sources[i].id === chosenId) {
            matchSrc = sources[i];
            break;
          }
        }
        if (!matchSrc) return;
        var ids = Object.keys(matchSrc.selected || {})
          .map(function (k) {
            return parseInt(k, 10);
          })
          .filter(function (n) {
            return !!bridge.byId[n];
          })
          .sort(function (a, b) {
            return a - b;
          });
        state.amdpSelected = ids;
        if (!state.caseTitle.trim() && matchSrc.title && !matchSrc.isDraft) {
          state.caseTitle = matchSrc.title;
        }
        if (!state.caseNotes.trim()) {
          var noteParts = [];
          if (matchSrc.setting) noteParts.push(matchSrc.setting);
          if (matchSrc.notes) noteParts.push(matchSrc.notes);
          if (noteParts.length) state.caseNotes = noteParts.join(" · ");
        }
        var res = syncAmdpToCriteria();
        saveDraft();
        showToast(
          "✓ AMDP-Befund übernommen: " +
            ids.length +
            " Merkmale → " +
            (res ? res.mappedList.length : 0) +
            " Diagnose-Kriterien"
        );
      };
    }

    var amdpTogglePaste = document.getElementById("ifd-amdp-toggle-paste");
    if (amdpTogglePaste) {
      amdpTogglePaste.onclick = function () {
        state.showAmdpPaste = !state.showAmdpPaste;
        render();
      };
    }
    var amdpPasteTa = document.getElementById("ifd-amdp-paste-ta");
    if (amdpPasteTa) {
      amdpPasteTa.oninput = function (e) {
        state.amdpPasteText = e.target.value;
      };
    }
    var amdpParseBtn = document.getElementById("ifd-amdp-parse-btn");
    if (amdpParseBtn) {
      amdpParseBtn.onclick = function () {
        var bridge = getAmdpBridge();
        if (!bridge) return;
        var parsedIds = bridge.parseAmdpText(state.amdpPasteText || "");
        if (!parsedIds.length) {
          showToast("Keine AMDP-Symptome im Text erkannt");
          return;
        }
        var merged = {};
        for (var i = 0; i < state.amdpSelected.length; i++) merged[state.amdpSelected[i]] = true;
        for (var j = 0; j < parsedIds.length; j++) merged[parsedIds[j]] = true;
        state.amdpSelected = Object.keys(merged)
          .map(function (k) {
            return parseInt(k, 10);
          })
          .sort(function (a, b) {
            return a - b;
          });
        state.showAmdpPaste = false;
        var res = syncAmdpToCriteria();
        saveDraft();
        showToast(
          "✓ " +
            parsedIds.length +
            " AMDP-Merkmale erkannt → " +
            (res ? res.mappedList.length : 0) +
            " Diagnose-Kriterien aktiv"
        );
      };
    }

    var amdpJumpDiag = document.getElementById("ifd-amdp-jump-diag");
    if (amdpJumpDiag) {
      amdpJumpDiag.onclick = function () {
        var diagPanel = document.getElementById("ifd-diag-panel");
        if (diagPanel && typeof diagPanel.scrollIntoView === "function") {
          diagPanel.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      };
    }

    var amdpJumpTime = document.getElementById("ifd-amdp-jump-time");
    if (amdpJumpTime) {
      amdpJumpTime.onclick = function () {
        state.inputMode = "tree";
        var wantOpen = ["dom_zeit", "sg_dauer", "dom_kontext", "sg_somat_cause", "dom_substanz", "sg_sub_akut"];
        for (var i = 0; i < wantOpen.length; i++) {
          if (state.openSecs.indexOf(wantOpen[i]) === -1) state.openSecs.push(wantOpen[i]);
        }
        saveDraft();
        render();
      };
    }

    var amdpSearchEl = document.getElementById("ifd-amdp-search");
    if (amdpSearchEl) {
      amdpSearchEl.oninput = function (e) {
        state.amdpSearch = e.target.value;
        render();
        var el = document.getElementById("ifd-amdp-search");
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      };
    }

    mountContainer.querySelectorAll("[data-amdp-dom]").forEach(function (b) {
      b.onclick = function () {
        var domId = parseInt(b.getAttribute("data-amdp-dom"), 10);
        var idx = state.openAmdpDoms.indexOf(domId);
        if (idx >= 0) state.openAmdpDoms.splice(idx, 1);
        else state.openAmdpDoms.push(domId);
        saveDraft();
        render();
      };
    });

    mountContainer.querySelectorAll("[data-amdp-toggle]").forEach(function (el) {
      el.onclick = function () {
        var symId = parseInt(el.getAttribute("data-amdp-toggle"), 10);
        var idx = state.amdpSelected.indexOf(symId);
        if (idx >= 0) state.amdpSelected.splice(idx, 1);
        else {
          state.amdpSelected.push(symId);
          state.amdpSelected.sort(function (a, b) {
            return a - b;
          });
        }
        syncAmdpToCriteria();
        saveDraft();
        render();
      };
    });

    // Left pane search & controls
    var cSearch = document.getElementById("ifd-csearch");
    if (cSearch) {
      cSearch.oninput = function (e) {
        state.critSearch = e.target.value;
        render();
        var el = document.getElementById("ifd-csearch");
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      };
    }
    var secsOpen = document.getElementById("ifd-secs-open");
    if (secsOpen) {
      secsOpen.onclick = function () {
        if (state.inputMode === "amdp" && getAmdpBridge()) {
          state.openAmdpDoms = getAmdpBridge().domains.map(function (d) {
            return d.id;
          });
        } else {
          var d = getData();
          var roots = d.criteriaTree && d.criteriaTree.length ? d.criteriaTree : d.criteriaSections || [];
          state.openSecs = collectTreeNodeIds(roots, []);
        }
        saveDraft();
        render();
      };
    }
    var secsClose = document.getElementById("ifd-secs-close");
    if (secsClose) {
      secsClose.onclick = function () {
        if (state.inputMode === "amdp") {
          state.openAmdpDoms = [];
        } else {
          state.openSecs = [];
        }
        saveDraft();
        render();
      };
    }
    var clearCrit = document.getElementById("ifd-clear-crit");
    if (clearCrit) {
      clearCrit.onclick = function () {
        state.criteria = {};
        state.amdpSelected = [];
        state.amdpMappedIds = [];
        saveDraft();
        render();
      };
    }

    var gSubst = document.getElementById("ifd-global-subst");
    if (gSubst) {
      gSubst.onchange = function (e) {
        state.globalSubstance = e.target.value;
        // Also update F1x entries that haven't been manually locked to another substance
        var keys = Object.keys(state.entries);
        for (var i = 0; i < keys.length; i++) {
          if (keys[i].indexOf("F1x") === 0) {
            state.entries[keys[i]].substance = state.globalSubstance;
          }
        }
        saveDraft();
        render();
      };
    }

    // Section accordions
    mountContainer.querySelectorAll("[data-ifd-sec]").forEach(function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-ifd-sec");
        var idx = state.openSecs.indexOf(id);
        if (idx >= 0) state.openSecs.splice(idx, 1);
        else state.openSecs.push(id);
        saveDraft();
        render();
      };
    });

    // Global criteria buttons (✓ / ✕ / cycle)
    mountContainer.querySelectorAll("[data-ifd-set]").forEach(function (b) {
      b.onclick = function () {
        var cid = b.getAttribute("data-ifd-set");
        var val = b.getAttribute("data-val");
        if (state.criteria[cid] === val) delete state.criteria[cid];
        else state.criteria[cid] = val;
        saveDraft();
        render();
      };
    });
    mountContainer.querySelectorAll("[data-amdp-tag-exp]").forEach(function (b) {
      b.onclick = function (e) {
        if (e) {
          e.stopPropagation();
          e.preventDefault();
        }
        var cid = b.getAttribute("data-amdp-tag-exp");
        var idx = state.expandedAmdpTags.indexOf(cid);
        if (idx >= 0) state.expandedAmdpTags.splice(idx, 1);
        else state.expandedAmdpTags.push(cid);
        render();
      };
    });
    mountContainer.querySelectorAll("[data-ifd-cycle]").forEach(function (el) {
      el.onclick = function (e) {
        if (e && e.target && e.target.closest && e.target.closest("[data-amdp-tag-exp]")) return;
        var cid = el.getAttribute("data-ifd-cycle");
        var cur = state.criteria[cid] || "";
        if (!cur) state.criteria[cid] = "yes";
        else if (cur === "yes") state.criteria[cid] = "no";
        else delete state.criteria[cid];
        saveDraft();
        render();
      };
    });
    mountContainer.querySelectorAll("[data-ifd-rm]").forEach(function (b) {
      b.onclick = function () {
        var cid = b.getAttribute("data-ifd-rm");
        delete state.criteria[cid];
        saveDraft();
        render();
      };
    });

    // Right pane search, block filter, quick tabs, excluded toggle
    var dSearch = document.getElementById("ifd-dsearch");
    if (dSearch) {
      dSearch.oninput = function (e) {
        state.diagSearch = e.target.value;
        render();
        var el = document.getElementById("ifd-dsearch");
        if (el) {
          el.focus();
          el.setSelectionRange(el.value.length, el.value.length);
        }
      };
    }
    var blkSel = document.getElementById("ifd-block-filter");
    if (blkSel) {
      blkSel.onchange = function (e) {
        state.blockFilter = e.target.value;
        render();
      };
    }
    var tExcl = document.getElementById("ifd-toggle-excl");
    if (tExcl) {
      tExcl.onclick = function () {
        state.showExcluded = !state.showExcluded;
        saveDraft();
        render();
      };
    }
    mountContainer.querySelectorAll("[data-ifd-qtab]").forEach(function (b) {
      b.onclick = function () {
        state.quickFilter = b.getAttribute("data-ifd-qtab");
        render();
      };
    });

    // Expand / Collapse WHO Full Criteria inside card
    mountContainer.querySelectorAll("[data-ifd-exp]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-ifd-exp");
        var idx = state.expandedCodes.indexOf(code);
        if (idx >= 0) state.expandedCodes.splice(idx, 1);
        else state.expandedCodes.push(code);
        saveDraft();
        render();
      };
    });

    // Lock / Unlock diagnosis (toggle main / off)
    mountContainer.querySelectorAll("[data-ifd-lock]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-ifd-lock");
        var ent = getEntry(code);
        if (ent.role === "main" || ent.role === "sub") {
          ent.role = "";
        } else {
          // If no main diagnosis exists yet, lock as main; otherwise still main (user can toggle HD/ND)
          ent.role = "main";
        }
        saveDraft();
        render();
      };
    });

    // Lock directly from DD/Comorb panel with specified role
    mountContainer.querySelectorAll("[data-ifd-lock-dd]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-ifd-lock-dd");
        var rSet = b.getAttribute("data-role-set") || "sub";
        var ent = getEntry(code);
        ent.role = rSet;
        saveDraft();
        render();
      };
    });

    // Toggle HD / ND role on a locked diagnosis
    mountContainer.querySelectorAll("[data-ifd-role]").forEach(function (b) {
      b.onclick = function (e) {
        e.stopPropagation();
        var code = b.getAttribute("data-ifd-role");
        var ent = getEntry(code);
        ent.role = ent.role === "main" ? "sub" : "main";
        saveDraft();
        render();
      };
    });

    // Toggle inline WHO Full Criteria right inside Step 3 DD / Comorbidity cards
    mountContainer.querySelectorAll("[data-toggle-dd-who]").forEach(function (b) {
      b.onclick = function () {
        var key = b.getAttribute("data-toggle-dd-who");
        var sub = b.getAttribute("data-dd-sub");
        var code = key.split(":")[1];
        if (sub && code) {
          var ent = getEntry(code);
          ent.substance = sub;
        }
        state.expandedDdCodes = state.expandedDdCodes || [];
        var idx = state.expandedDdCodes.indexOf(key);
        if (idx >= 0) state.expandedDdCodes.splice(idx, 1);
        else state.expandedDdCodes.push(key);
        render();
      };
    });

    // Open & jump to DD / Comorbidity / Locked chip
    mountContainer.querySelectorAll("[data-open-dd]").forEach(function (b) {
      b.onclick = function () {
        openAndFocusDisorder(b.getAttribute("data-open-dd"));
      };
    });

    // WHO Checklist inside expanded cards:
    // 1. Individual item toggle
    mountContainer.querySelectorAll("[data-wchk]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wchk").split("|");
        var code = parts[0];
        var ckKey = parts[1];
        var val = b.getAttribute("data-wval");
        var ent = getEntry(code);
        if (ent.checks[ckKey] === val) delete ent.checks[ckKey];
        else ent.checks[ckKey] = val;
        saveDraft();
        render();
      };
    });

    // 2. Group quick buttons (all yes / all no / clear)
    mountContainer.querySelectorAll("[data-wgrp-yes]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wgrp-yes").split("|");
        var res = resolveDisorderByCode(parts[0]);
        if (!res) return;
        var ent = getEntry(parts[0]);
        for (var g = 0; g < res.disorder.groups.length; g++) {
          if (res.disorder.groups[g].id === parts[1]) {
            var grp = res.disorder.groups[g];
            for (var ii = 0; ii < grp.items.length; ii++) {
              ent.checks[grp.id + ":" + grp.items[ii].id] = "yes";
            }
          }
        }
        saveDraft();
        render();
      };
    });

    mountContainer.querySelectorAll("[data-wgrp-no]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wgrp-no").split("|");
        var res = resolveDisorderByCode(parts[0]);
        if (!res) return;
        var ent = getEntry(parts[0]);
        for (var g = 0; g < res.disorder.groups.length; g++) {
          if (res.disorder.groups[g].id === parts[1]) {
            var grp = res.disorder.groups[g];
            for (var ii = 0; ii < grp.items.length; ii++) {
              ent.checks[grp.id + ":" + grp.items[ii].id] = "no";
            }
          }
        }
        saveDraft();
        render();
      };
    });

    mountContainer.querySelectorAll("[data-wgrp-clr]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wgrp-clr").split("|");
        var res = resolveDisorderByCode(parts[0]);
        if (!res) return;
        var ent = getEntry(parts[0]);
        for (var g = 0; g < res.disorder.groups.length; g++) {
          if (res.disorder.groups[g].id === parts[1]) {
            var grp = res.disorder.groups[g];
            for (var ii = 0; ii < grp.items.length; ii++) {
              delete ent.checks[grp.id + ":" + grp.items[ii].id];
            }
          }
        }
        saveDraft();
        render();
      };
    });

    // 3. Reset checklist for single disorder
    mountContainer.querySelectorAll("[data-wreset-diag]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-wreset-diag");
        var ent = getEntry(code);
        ent.checks = {};
        saveDraft();
        render();
      };
    });

    // 4. Substance picker inside card
    mountContainer.querySelectorAll("[data-subst-code]").forEach(function (sel) {
      sel.onchange = function (e) {
        var code = sel.getAttribute("data-subst-code");
        var ent = getEntry(code);
        ent.substance = e.target.value;
        state.globalSubstance = e.target.value;
        saveDraft();
        render();
      };
    });

    // 5. 4th/5th-char specifiers
    mountContainer.querySelectorAll("[data-wspec]").forEach(function (sel) {
      sel.onchange = function (e) {
        var parts = sel.getAttribute("data-wspec").split("|");
        var ent = getEntry(parts[0]);
        ent.specifiers = ent.specifiers || {};
        ent.specifiers[parts[1]] = e.target.value;
        saveDraft();
        render();
      };
    });

    // 6. Apply somatic syndrome .x1 helper
    mountContainer.querySelectorAll("[data-apply-som]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-apply-som");
        var res = resolveDisorderByCode(code);
        if (!res || !res.disorder.specifiers) return;
        var ent = getEntry(code);
        ent.specifiers = ent.specifiers || {};
        for (var i = 0; i < res.disorder.specifiers.length; i++) {
          var sp = res.disorder.specifiers[i];
          for (var j = 0; j < sp.options.length; j++) {
            var sVal = sp.options[j].suffix !== undefined ? sp.options[j].suffix : sp.options[j].code || "";
            if (sVal === "1" || sVal === ".1") {
              ent.specifiers[sp.id] = sVal;
              break;
            }
          }
        }
        saveDraft();
        render();
      };
    });

    // 7. Per-disorder note
    mountContainer.querySelectorAll("[data-wnote]").forEach(function (ta) {
      ta.oninput = function (e) {
        var code = ta.getAttribute("data-wnote");
        var ent = getEntry(code);
        ent.note = e.target.value;
        saveDraft();
      };
    });

    // 8. Grouped Family View Toggle (Störungsbilder vs. Einzelcodes)
    mountContainer.querySelectorAll("[data-ifd-dview]").forEach(function (b) {
      b.onclick = function () {
        var mode = b.getAttribute("data-ifd-dview");
        if (mode === state.diagViewMode) return;
        state.diagViewMode = mode;
        render();
      };
    });

    // 9. Open Exploration Window Modal
    mountContainer.querySelectorAll("[data-exp-open]").forEach(function (b) {
      b.onclick = function () {
        state.exploreFamilyId = b.getAttribute("data-exp-open");
        state.exploreStep = 1;
        state.exploreSubtypeOrder = [];
        state.exploreOpenSecs = {};
        state.exploreFocusSub = "";
        state.exploreInfoKey = "";
        state.exploreInfoSubCode = "";
        render();
      };
    });

    // 10. Exploration Window Modal controls
    function closeExploreModal() {
      state.exploreFamilyId = null;
      state.exploreSubtypeOrder = [];
      state.exploreOpenSecs = {};
      state.exploreFocusSub = "";
      state.exploreInfoKey = "";
      state.exploreInfoSubCode = "";
      render();
    }
    var expCloseBtn = document.getElementById("ifd-exp-close");
    if (expCloseBtn) expCloseBtn.onclick = closeExploreModal;
    var expCloseFtr = document.getElementById("ifd-exp-close-ftr");
    if (expCloseFtr) expCloseFtr.onclick = closeExploreModal;
    var expDoneBtn = document.getElementById("ifd-exp-done");
    if (expDoneBtn) expDoneBtn.onclick = closeExploreModal;
    var expBackdrop = document.getElementById("ifd-exp-backdrop");
    if (expBackdrop) {
      expBackdrop.onclick = function (e) {
        if (e.target === expBackdrop) closeExploreModal();
      };
    }

    mountContainer.querySelectorAll("[data-exp-info]").forEach(function (b) {
      b.onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        var k = b.getAttribute("data-exp-info") || "";
        if (state.exploreInfoKey === k) {
          state.exploreInfoKey = "";
          state.exploreInfoSubCode = "";
        } else {
          state.exploreInfoKey = k;
          state.exploreInfoSubCode = "";
          if (k === "fam") {
            var scElTop = document.getElementById("ifd-exp-scroll");
            if (scElTop) scElTop.scrollTop = 0;
          }
        }
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-info-close]").forEach(function (b) {
      b.onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        state.exploreInfoKey = "";
        state.exploreInfoSubCode = "";
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-info-sub]").forEach(function (b) {
      b.onclick = function (e) {
        if (e && e.stopPropagation) e.stopPropagation();
        var sc = b.getAttribute("data-exp-info-sub") || "";
        state.exploreInfoSubCode = state.exploreInfoSubCode === sc ? "" : sc;
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-step]").forEach(function (b) {
      b.onclick = function () {
        if (b.disabled) return;
        var stNum = parseInt(b.getAttribute("data-exp-step"), 10) || 1;
        state.exploreStep = stNum;
        state.exploreInfoKey = "";
        state.exploreInfoSubCode = "";
        var scEl = document.getElementById("ifd-exp-scroll");
        if (scEl) scEl.scrollTop = 0;
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-chk]").forEach(function (b) {
      b.onclick = function () {
        var itemId = b.getAttribute("data-exp-chk");
        var val = b.getAttribute("data-exp-val");
        var item = activeExploreItemMap[itemId];
        if (!item) return;
        applyExploreItemCheck(state.exploreFamilyId, item, val);
        saveDraft();
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-sec-toggle]").forEach(function (b) {
      b.onclick = function () {
        var sid = b.getAttribute("data-exp-sec-toggle");
        var cur = state.exploreOpenSecs[sid];
        // Determine current visual state from DOM sibling rows
        var parentSec = b.closest(".ifd-exp-sec");
        var isCurrentlyOpen = parentSec ? !!parentSec.querySelector(".ifd-exp-rows") : cur !== false;
        state.exploreOpenSecs[sid] = !isCurrentlyOpen;
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-sec-all]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-exp-sec-all").split("|");
        var val = parts[1];
        var secEl = b.closest(".ifd-exp-sec");
        if (!secEl) return;
        secEl.querySelectorAll('[data-exp-chk][data-exp-val="' + val + '"]').forEach(function (btn) {
          var item = activeExploreItemMap[btn.getAttribute("data-exp-chk")];
          if (item && item.val !== val) {
            applyExploreItemCheck(state.exploreFamilyId, item, val);
          }
        });
        saveDraft();
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-jump-sub]").forEach(function (b) {
      b.onclick = function () {
        var subCode = b.getAttribute("data-exp-jump-sub");
        state.exploreStep = 2;
        state.exploreFocusSub = subCode;
        state.exploreOpenSecs["sub_" + subCode.replace(/[^a-zA-Z0-9]/g, "_")] = true;
        render();
      };
    });

    mountContainer.querySelectorAll("[data-exp-lock]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-exp-lock").split("|");
        var code = parts[0];
        var role = parts[1];
        var ent = getEntry(code);
        ent.role = ent.role === role ? "" : role;
        saveDraft();
        showToast(ent.role ? code + " als " + (role === "main" ? "Hauptdiagnose (HD)" : "Nebendiagnose (ND)") + " festgelegt." : code + " Festlegung entfernt.");
        render();
      };
    });

    var expSubst = document.getElementById("ifd-exp-subst");
    if (expSubst) {
      expSubst.onchange = function (e) {
        var v = e.target.value;
        state.globalSubstance = v;
        var famRegNow = getFamilyRegistry(getData());
        var famObjNow = famRegNow && famRegNow.famById[state.exploreFamilyId];
        if (famObjNow) {
          for (var ci = 0; ci < famObjNow.codes.length; ci++) {
            getEntry(famObjNow.codes[ci]).substance = v;
          }
        }
        saveDraft();
        render();
      };
    }

    var expResetBtn = document.getElementById("ifd-exp-reset");
    if (expResetBtn) {
      expResetBtn.onclick = function () {
        var famRegNow = getFamilyRegistry(getData());
        var famObjNow = famRegNow && famRegNow.famById[state.exploreFamilyId];
        if (famObjNow) {
          for (var ci = 0; ci < famObjNow.codes.length; ci++) {
            var ent = peekEntry(famObjNow.codes[ci]);
            if (ent) ent.checks = {};
          }
        }
        saveDraft();
        render();
      };
    }
  }

  // Escape-Taste schliesst das Explorationsfenster sauber
  if (!window.__ifdEscBound) {
    window.__ifdEscBound = true;
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && state.exploreFamilyId) {
        state.exploreFamilyId = null;
        state.exploreSubtypeOrder = [];
        state.exploreOpenSecs = {};
        state.exploreFocusSub = "";
        state.exploreInfoKey = "";
        state.exploreInfoSubCode = "";
        render();
      }
    });
  }

  /* =====================================================================
   * REUSABLE EXAM HELPER FOR "FREIE DIAGNOSE (60)" (Volle Kriterien)
   * ===================================================================== */
  var examDisorderCache = {};

  function findFullByCode(code) {
    var list = getData().disorders || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].code === code) return list[i];
    }
    return null;
  }

  function cloneDisorder(base, overrides) {
    var copy = JSON.parse(JSON.stringify(base));
    var ks = Object.keys(overrides || {});
    for (var i = 0; i < ks.length; i++) copy[ks[i]] = overrides[ks[i]];
    return copy;
  }

  function getExamDisorder(examCode) {
    if (examDisorderCache[examCode]) return examDisorderCache[examCode];
    var direct = findFullByCode(examCode);
    if (direct) {
      examDisorderCache[examCode] = direct;
      return direct;
    }

    var built = null;
    if (examCode === "F00–F03") {
      var f000 = findFullByCode("F00.0");
      if (f000) {
        built = cloneDisorder(f000, {
          code: "F00–F03",
          name: "Allgemeine Kriterien Demenz (F00–F03)",
          enName: "General criteria for Dementia (WHO Blue Book)",
          duration: "≥ 6 Monate",
          onset: "Meist schleichend / progredient (oder stufenweise bei F01)",
          groups: f000.groups.filter(function (g) { return g.id === "dem_core" || g.id === "f000_excl"; }),
          specifiers: []
        });
      }
    } else if (examCode === "F20") {
      var f200 = findFullByCode("F20.0");
      if (f200) {
        built = cloneDisorder(f200, {
          code: "F20",
          name: "Allgemeine Kriterien Schizophrenie (F20)",
          enName: "General criteria for Schizophrenia (WHO Blue Book)",
          groups: f200.groups.filter(function (g) { return g.id !== "f200_sub"; }),
          specifiers: []
        });
      }
    } else if (examCode === "F60") {
      var f600 = findFullByCode("F60.0");
      if (f600) {
        built = cloneDisorder(f600, {
          code: "F60",
          name: "Allgemeine Kriterien Persönlichkeitsstörung (F60)",
          enName: "General criteria for Specific Personality Disorders (WHO Blue Book)",
          groups: f600.groups.filter(function (g) { return g.id === "f600_gen" || g.id === "f600_excl"; }),
          specifiers: []
        });
      }
    } else if (examCode === "F33.0–F33.3") {
      var f331 = findFullByCode("F33.1");
      if (f331) {
        built = cloneDisorder(f331, {
          code: "F33.0–F33.3",
          name: "Rezidivierende depressive Störung (leicht bis schwer)",
          enName: "Recurrent depressive disorder (WHO Blue Book)",
          groups: f331.groups.map(function (g) {
            if (g.id === "f331_add") {
              return {
                id: g.id,
                title: "Depressive Zusatzsymptome (F33.0: mind. 2 · F33.1: 3–4 · F33.2/.3: ≥ 4)",
                rule: "min",
                min: 2,
                note: "Schweregrad der aktuellen Episode wie bei F32: leicht (2 Haupt + 2 Zusatz), mittelgradig (2 + 3–4), schwer (3 + 4; .3 mit psychotischen Symptomen).",
                items: g.items
              };
            }
            return g;
          })
        });
      }
    } else if (examCode === "F40.00" || examCode === "F40.01") {
      var f400 = findFullByCode("F40.0");
      if (f400) {
        var withPanic = examCode === "F40.01";
        built = cloneDisorder(f400, {
          code: examCode,
          name: withPanic ? "Agoraphobie mit Panikstörung" : "Agoraphobie ohne Panikstörung",
          enName: withPanic ? "Agoraphobia with panic disorder" : "Agoraphobia without panic disorder",
          specifiers: [],
          groups: f400.groups.concat([
            {
              id: withPanic ? "f4001_pan" : "f4000_nopan",
              title: withPanic ? "5. Stelle .01 · Panikstörung vorhanden (erforderlich)" : "5. Stelle .00 · Keine Panikstörung (erforderlich)",
              rule: "all",
              items: [
                {
                  id: "sub",
                  text: withPanic
                    ? "Zusätzlich treten wiederkehrende Panikattacken im Sinne einer Panikstörung auf (hierarchisch F40.01 statt F41.0 codieren)."
                    : "Es liegt KEINE Panikstörung vor (keine wiederkehrenden spontanen Panikattacken)."
                }
              ]
            }
          ])
        });
      }
    } else if (examCode === "F50.00" || examCode === "F50.01") {
      var f500 = findFullByCode("F50.0");
      if (f500) {
        var isPurging = examCode === "F50.01";
        built = cloneDisorder(f500, {
          code: examCode,
          name: isPurging ? "Anorexia nervosa, Binge-Eating/Purging-Typus" : "Anorexia nervosa, restriktiver Typus",
          enName: isPurging ? "Anorexia nervosa, binge-eating/purging type" : "Anorexia nervosa, restricting type",
          specifiers: [],
          groups: f500.groups.concat([
            {
              id: isPurging ? "f5001_purg" : "f5000_rest",
              title: isPurging ? "5. Stelle .01 · Aktive Massnahmen / Essanfälle (erforderlich)" : "5. Stelle .00 · Restriktiver Typus (erforderlich)",
              rule: "all",
              items: [
                {
                  id: "sub",
                  text: isPurging
                    ? "Gewichtsverlust zusätzlich durch aktive Massnahmen wie selbstinduziertes Erbrechen, Laxanzien-/Diuretika-Missbrauch und/oder wiederkehrende Essanfälle."
                    : "Gewichtsverlust ausschliesslich durch Fasten, strikte Diät oder exzessiven Sport — KEIN regelmässiges Erbrechen, Abführen oder Essanfälle."
                }
              ]
            }
          ])
        });
      }
    }

    if (built) examDisorderCache[examCode] = built;
    return built;
  }

  function bindChecklistEvents(container, getEntryFn, getDisorderFn, onChangeFn) {
    if (!container) return;

    container.querySelectorAll("[data-wchk]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wchk").split("|");
        var code = parts[0];
        var ckKey = parts[1];
        var val = b.getAttribute("data-wval");
        var ent = getEntryFn(code);
        if (ent.checks[ckKey] === val) delete ent.checks[ckKey];
        else ent.checks[ckKey] = val;
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-wgrp-yes]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wgrp-yes").split("|");
        var dis = getDisorderFn(parts[0]);
        if (!dis) return;
        var ent = getEntryFn(parts[0]);
        for (var g = 0; g < dis.groups.length; g++) {
          if (dis.groups[g].id === parts[1]) {
            var grp = dis.groups[g];
            for (var ii = 0; ii < grp.items.length; ii++) {
              ent.checks[grp.id + ":" + grp.items[ii].id] = "yes";
            }
          }
        }
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-wgrp-no]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wgrp-no").split("|");
        var dis = getDisorderFn(parts[0]);
        if (!dis) return;
        var ent = getEntryFn(parts[0]);
        for (var g = 0; g < dis.groups.length; g++) {
          if (dis.groups[g].id === parts[1]) {
            var grp = dis.groups[g];
            for (var ii = 0; ii < grp.items.length; ii++) {
              ent.checks[grp.id + ":" + grp.items[ii].id] = "no";
            }
          }
        }
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-wgrp-clr]").forEach(function (b) {
      b.onclick = function () {
        var parts = b.getAttribute("data-wgrp-clr").split("|");
        var dis = getDisorderFn(parts[0]);
        if (!dis) return;
        var ent = getEntryFn(parts[0]);
        for (var g = 0; g < dis.groups.length; g++) {
          if (dis.groups[g].id === parts[1]) {
            var grp = dis.groups[g];
            for (var ii = 0; ii < grp.items.length; ii++) {
              delete ent.checks[grp.id + ":" + grp.items[ii].id];
            }
          }
        }
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-wreset-diag]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-wreset-diag");
        var ent = getEntryFn(code);
        ent.checks = {};
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-wspec]").forEach(function (sel) {
      sel.onchange = function (e) {
        var parts = sel.getAttribute("data-wspec").split("|");
        var ent = getEntryFn(parts[0]);
        ent.specifiers = ent.specifiers || {};
        ent.specifiers[parts[1]] = e.target.value;
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-apply-som]").forEach(function (b) {
      b.onclick = function () {
        var code = b.getAttribute("data-apply-som");
        var dis = getDisorderFn(code);
        if (!dis || !dis.specifiers) return;
        var ent = getEntryFn(code);
        ent.specifiers = ent.specifiers || {};
        for (var i = 0; i < dis.specifiers.length; i++) {
          var sp = dis.specifiers[i];
          for (var j = 0; j < sp.options.length; j++) {
            var sVal = sp.options[j].suffix !== undefined ? sp.options[j].suffix : sp.options[j].code || "";
            if (sVal === "1" || sVal === ".1") {
              ent.specifiers[sp.id] = sVal;
              break;
            }
          }
        }
        onChangeFn(true);
      };
    });

    container.querySelectorAll("[data-wnote]").forEach(function (ta) {
      ta.oninput = function (e) {
        var code = ta.getAttribute("data-wnote");
        var ent = getEntryFn(code);
        ent.note = e.target.value;
        onChangeFn(false);
      };
    });
  }

  loadDraft();

  window.renderIcd10FullTool = function (container) {
    mountContainer = container;
    render();
  };

  window.ICD10_FULL_HELPER = {
    ensureStyles: injectStyles,
    getExamDisorder: getExamDisorder,
    evaluateDisorder: evaluateDisorder,
    composeCode: composeCode,
    renderChecklistHtml: function (disorder, entry, opts) {
      injectStyles();
      var ev = evaluateDisorder(disorder, entry);
      return renderWhoChecklistHtml(disorder, ev, getData(), entry, opts);
    },
    bindChecklistEvents: bindChecklistEvents
  };

  window._icd10FullInternals = {
    rankAllDisorders: rankAllDisorders,
    evaluateDisorder: evaluateDisorder,
    composeCode: composeCode,
    composeDisplayName: composeDisplayName,
    collectDDAndComorb: collectDDAndComorb,
    resolveDisorderByCode: resolveDisorderByCode
  };
})();
