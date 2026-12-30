/* =========================================================================
   ZHAW Shared Case-Lab Engine: Text-Selection Assignment + Percentage-Fit
   Used across AMDPdle, ICDdle, FREUDdle, HUMANdle & SYSTEMdle Falllabore
   (Swiss German de-CH: strictly "ss")
   ========================================================================= */
(function () {
  if (typeof window === 'undefined') return;

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/[«»„“"‚‘'’.,;:!?()[\]{}–—-]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function truncate(s, maxLen) {
    var str = String(s || '').trim();
    if (str.length <= maxLen) return str;
    return str.slice(0, Math.max(10, maxLen - 1)).trim() + '…';
  }

  function getEvidenceByItem(moduleId, caseId) {
    var map = {};
    if (!window.zhawCaseAnnotator || typeof window.zhawCaseAnnotator.getAnns !== 'function') {
      return map;
    }
    var anns = window.zhawCaseAnnotator.getAnns(moduleId, caseId) || [];
    for (var i = 0; i < anns.length; i++) {
      var a = anns[i];
      if (!a || !Array.isArray(a.slots) || !a.slots.length) continue;
      for (var j = 0; j < a.slots.length; j++) {
        var sl = a.slots[j];
        if (!sl || !sl.key) continue;
        var k = String(sl.key);
        if (!map[k]) map[k] = [];
        map[k].push({
          annId: a.id,
          secIdx: typeof a.secIdx === 'number' ? a.secIdx : 0,
          start: typeof a.start === 'number' ? a.start : null,
          end: typeof a.end === 'number' ? a.end : null,
          text: String(a.text || ''),
          comment: String(a.comment || ''),
          color: a.color || 'yellow'
        });
      }
    }
    return map;
  }

  function spanOverlap(ev, sp) {
    if (!ev || !sp) return { hit: false, score: 0 };
    var hasEvCoords = typeof ev.start === 'number' && typeof ev.end === 'number' && ev.end > ev.start;
    var hasSpCoords = typeof sp.start === 'number' && typeof sp.end === 'number' && sp.end > sp.start;

    if (hasEvCoords && hasSpCoords) {
      var evSec = typeof ev.secIdx === 'number' ? ev.secIdx : 0;
      var spSec = typeof sp.secIdx === 'number' ? sp.secIdx : 0;
      if (evSec !== spSec) return { hit: false, score: 0 };
      var ovStart = Math.max(ev.start, sp.start);
      var ovEnd = Math.min(ev.end, sp.end);
      var ov = Math.max(0, ovEnd - ovStart);
      if (ov <= 0) return { hit: false, score: 0 };
      var evLen = ev.end - ev.start;
      var spLen = sp.end - sp.start;
      var minLen = Math.max(1, Math.min(evLen, spLen));
      var maxLen = Math.max(1, Math.max(evLen, spLen));
      var rMin = ov / minLen;
      var rMax = ov / maxLen;
      var hit = (ov >= 6 && rMin >= 0.28) || ov >= 20 || rMax >= 0.22;
      return { hit: hit, score: hit ? Math.max(rMin, rMax) : 0 };
    }

    // Fallback ONLY when numeric coordinates are unavailable
    var a = normText(ev.text);
    var b = normText(sp.text);
    if (!a || !b) return { hit: false, score: 0 };
    if (a.indexOf(b) !== -1 || b.indexOf(a) !== -1) {
      return { hit: true, score: 0.9 };
    }
    var aWords = a.split(' ').filter(function (w) { return w.length >= 4; });
    var bSet = {};
    b.split(' ').filter(function (w) { return w.length >= 4; }).forEach(function (w) { bSet[w] = true; });
    var shared = 0;
    for (var i = 0; i < aWords.length; i++) {
      if (bSet[aWords[i]]) shared++;
    }
    var denom = Math.max(1, Math.min(aWords.length, Object.keys(bSet).length));
    var ratio = shared / denom;
    return { hit: shared >= 2 && ratio >= 0.38, score: ratio };
  }

  function bestSpanMatch(evList, spans) {
    var best = { hit: false, score: 0, ev: null, span: null };
    if (!Array.isArray(evList) || !evList.length || !Array.isArray(spans) || !spans.length) return best;
    for (var i = 0; i < evList.length; i++) {
      for (var j = 0; j < spans.length; j++) {
        var r = spanOverlap(evList[i], spans[j]);
        if (r.hit && r.score > best.score) {
          best = { hit: true, score: r.score, ev: evList[i], span: spans[j] };
        }
      }
    }
    return best;
  }

  function filterSolutionSpans(allSpans, opts) {
    var o = opts || {};
    var full = Boolean(o.fullChecked);
    var checkedGroups = o.checkedGroupIds instanceof Set ? o.checkedGroupIds : new Set(o.checkedGroupIds || []);
    var selSet = o.selectedIds instanceof Set ? o.selectedIds : new Set(o.selectedIds || []);
    if (!full && checkedGroups.size === 0) return [];
    var out = [];
    for (var i = 0; i < (allSpans || []).length; i++) {
      var sp = allSpans[i];
      if (!sp) continue;
      if (!full && sp.groupId && !checkedGroups.has(String(sp.groupId))) continue;
      var isHit = sp.itemId != null ? selSet.has(String(sp.itemId)) : Boolean(sp.isHit);
      out.push({
        secIdx: typeof sp.secIdx === 'number' ? sp.secIdx : 0,
        start: sp.start,
        end: sp.end,
        label: sp.label || '',
        cls: isHit ? 'hit' : 'miss'
      });
    }
    return out;
  }

  function statusForPct(pct, isEmpty) {
    if (isEmpty || pct === 0) return 'empty';
    if (pct >= 95) return 'ok';
    if (pct >= 45) return 'partial';
    return 'bad';
  }

  function evaluateCase(cfg) {
    var targets = Array.isArray(cfg.targets) ? cfg.targets : [];
    var selArr = cfg.selectedIds instanceof Set ? Array.from(cfg.selectedIds) : (Array.isArray(cfg.selectedIds) ? cfg.selectedIds : []);
    var selSet = new Set(selArr.map(String));
    var evByItem = cfg.evidenceByItem || {};
    var itemLookup = typeof cfg.itemLookup === 'function' ? cfg.itemLookup : function (id) { return { id: id, label: String(id), groupId: '', groupLabel: '' }; };
    var itemNoun = cfg.itemNoun || 'Konzept';
    var groupNoun = cfg.groupNoun || 'Kachel';
    var targetById = {};
    var targetsByGroup = {};

    targets.forEach(function (t) {
      var id = String(t.id);
      targetById[id] = t;
      var gid = String(t.groupId || '');
      if (!targetsByGroup[gid]) targetsByGroup[gid] = [];
      targetsByGroup[gid].push(t);
    });

    // Helper: find if any evidence in evList matches another target's span
    function findBestOtherTargetForEv(evList, excludeId) {
      var best = null;
      for (var i = 0; i < targets.length; i++) {
        var ot = targets[i];
        if (String(ot.id) === String(excludeId)) continue;
        var m = bestSpanMatch(evList, ot.spans || []);
        if (m.hit && (!best || m.score > best.score)) {
          best = { target: ot, score: m.score, ev: m.ev, span: m.span };
        }
      }
      return best;
    }

    var targetResults = [];
    var extraResults = [];
    var byGroup = {};

    function ensureGrp(gid, gLabel) {
      var k = String(gid || '');
      if (!byGroup[k]) {
        byGroup[k] = {
          groupId: k,
          groupLabel: gLabel || k,
          targets: [],
          extras: [],
          fitPct: 100,
          status: 'ok',
          hitCount: 0,
          targetCount: 0,
          extraCount: 0
        };
      }
      if (gLabel && !byGroup[k].groupLabel) byGroup[k].groupLabel = gLabel;
      return byGroup[k];
    }

    // 1. Evaluate every target
    targets.forEach(function (t) {
      var tid = String(t.id);
      var gid = String(t.groupId || '');
      var grp = ensureGrp(gid, t.groupLabel);
      grp.targetCount++;

      var isSel = selSet.has(tid);
      var evList = evByItem[tid] || [];
      var primaryQuote = (t.spans && t.spans[0] && t.spans[0].text) ? t.spans[0].text : '';
      var rec = {
        kind: 'target',
        id: tid,
        label: t.label,
        groupId: gid,
        groupLabel: t.groupLabel || '',
        selected: isSel,
        evList: evList,
        primaryQuote: primaryQuote,
        reason: t.reason || '',
        fitPct: 0,
        status: 'empty',
        badgeText: '0% Übersehen',
        ranking: []
      };

      if (isSel) {
        grp.hitCount++;
        var ownMatch = bestSpanMatch(evList, t.spans || []);
        if (ownMatch.hit) {
          rec.fitPct = 100;
          rec.status = 'ok';
          rec.badgeText = '100% Fit';
          rec.ranking.push({
            rank: 1,
            pct: 100,
            isPrimary: true,
            isUser: true,
            title: t.label + ' (Deine Wahl + Textbeleg)',
            quote: ownMatch.ev ? ownMatch.ev.text : primaryQuote,
            pro: t.reason || ('Korrekt erkannt und direkt an der passenden Schlüsselstelle im Falltext belegt.'),
            con: ''
          });
        } else if (evList.length > 0) {
          var otherHit = findBestOtherTargetForEv(evList, tid);
          if (otherHit) {
            rec.fitPct = 75;
            rec.status = 'partial';
            rec.badgeText = '75% Teil-Fit';
            rec.ranking.push({
              rank: 1,
              pct: 100,
              isPrimary: true,
              isUser: false,
              title: 'Muster-Nachweis für «' + t.label + '»',
              quote: primaryQuote,
              pro: t.reason || ('Diese Textstelle belegt «' + t.label + '» eindeutig im Falltext.'),
              con: ''
            });
            rec.ranking.push({
              rank: 2,
              pct: 75,
              isPrimary: false,
              isUser: true,
              title: 'Deine Markierung bei «' + t.label + '»',
              quote: otherHit.ev ? otherHit.ev.text : evList[0].text,
              pro: itemNoun + ' «' + t.label + '» ist im Fall korrekt gesucht.',
              con: 'Die zugeordnete Textstelle belegt klinisch primär «' + otherHit.target.label + '» statt «' + t.label + '».'
            });
          } else {
            rec.fitPct = 70;
            rec.status = 'partial';
            rec.badgeText = '70% Teil-Fit';
            rec.ranking.push({
              rank: 1,
              pct: 100,
              isPrimary: true,
              isUser: false,
              title: 'Muster-Nachweis für «' + t.label + '»',
              quote: primaryQuote,
              pro: t.reason || ('Trifft die zentrale Schlüsselstelle für «' + t.label + '» exakt.'),
              con: ''
            });
            rec.ranking.push({
              rank: 2,
              pct: 70,
              isPrimary: false,
              isUser: true,
              title: 'Deine Markierung bei «' + t.label + '»',
              quote: evList[0].text,
              pro: itemNoun + ' «' + t.label + '» ist im Fall korrekt vorhanden.',
              con: 'Die markierte Stelle liegt ausserhalb der eigentlichen Schlüsselstelle (vergleiche #1).'
            });
          }
        } else {
          // Selected via checkbox without marking a text passage
          rec.fitPct = 85;
          rec.status = 'partial';
          rec.badgeText = '85% Teil-Fit · ohne Textbeleg';
          rec.ranking.push({
            rank: 1,
            pct: 100,
            isPrimary: true,
            isUser: false,
            title: 'Muster-Nachweis für «' + t.label + '»',
            quote: primaryQuote,
            pro: t.reason || ('Belegt «' + t.label + '» eindeutig direkt im Falltext.'),
            con: ''
          });
          rec.ranking.push({
            rank: 2,
            pct: 85,
            isPrimary: false,
            isUser: true,
            title: 'Deine Wahl: «' + t.label + '» (nur angekreuzt)',
            quote: '',
            pro: itemNoun + ' «' + t.label + '» korrekt identifiziert.',
            con: 'Noch keine Textstelle aus dem Falltext zugeordnet – markiere beim nächsten Mal die Belegstelle links und klicke das ' + itemNoun + ' rechts an für 100% Fit.'
          });
        }
      } else {
        rec.fitPct = 0;
        rec.status = 'empty';
        rec.badgeText = '0% Übersehen';
        rec.ranking.push({
          rank: 1,
          pct: 100,
          isPrimary: true,
          isUser: false,
          title: 'Gesucht: ' + t.label + (t.groupLabel ? ' (' + t.groupLabel + ')' : ''),
          quote: primaryQuote,
          pro: t.reason || ('Im Falltext klar belegtes ' + itemNoun + '.'),
          con: 'Wurde noch nicht ausgewählt.'
        });
      }

      targetResults.push(rec);
      grp.targets.push(rec);
    });

    // 2. Evaluate extra / non-target selections
    selArr.forEach(function (rawId) {
      var xid = String(rawId);
      if (targetById[xid]) return;
      var info = itemLookup(xid) || { id: xid, label: xid, groupId: '', groupLabel: '' };
      var gid = String(info.groupId || '');
      var grp = ensureGrp(gid, info.groupLabel);
      grp.extraCount++;

      var evList = evByItem[xid] || [];
      var spanHit = findBestOtherTargetForEv(evList, xid);
      var sameGroupTargets = targetsByGroup[gid] || [];

      var rec = {
        kind: 'extra',
        id: xid,
        label: info.label || xid,
        groupId: gid,
        groupLabel: info.groupLabel || '',
        selected: true,
        evList: evList,
        fitPct: 15,
        status: 'bad',
        badgeText: '15% Unpassend',
        ranking: []
      };

      if (spanHit) {
        var sameGrp = String(spanHit.target.groupId || '') === gid;
        rec.fitPct = sameGrp ? 70 : 55;
        rec.status = 'partial';
        rec.badgeText = rec.fitPct + '% Teil-Fit';
        rec.ranking.push({
          rank: 1,
          pct: 100,
          isPrimary: true,
          isUser: false,
          title: spanHit.target.label + (spanHit.target.groupLabel ? ' (' + spanHit.target.groupLabel + ')' : ''),
          quote: (spanHit.span && spanHit.span.text) ? spanHit.span.text : (spanHit.ev ? spanHit.ev.text : ''),
          pro: spanHit.target.reason || ('Diese Textstelle belegt spezifisch «' + spanHit.target.label + '».'),
          con: ''
        });
        rec.ranking.push({
          rank: 2,
          pct: rec.fitPct,
          isPrimary: false,
          isUser: true,
          title: 'Deine Wahl: ' + rec.label,
          quote: spanHit.ev ? spanHit.ev.text : '',
          pro: sameGrp
            ? ('Du hast sowohl eine relevante Textstelle als auch den richtigen ' + groupNoun + ' (' + (info.groupLabel || gid) + ') getroffen.')
            : ('Du hast eine echte Schlüsselstelle im Falltext erkannt.'),
          con: 'Im Falltext erfüllt diese Stelle jedoch spezifisch «' + spanHit.target.label + '» statt «' + rec.label + '».'
        });
      } else if (sameGroupTargets.length > 0) {
        var refT = sameGroupTargets[0];
        rec.fitPct = 60;
        rec.status = 'partial';
        rec.badgeText = '60% Teil-Fit';
        rec.ranking.push({
          rank: 1,
          pct: 100,
          isPrimary: true,
          isUser: false,
          title: refT.label + (refT.groupLabel ? ' (' + refT.groupLabel + ')' : ''),
          quote: (refT.spans && refT.spans[0] && refT.spans[0].text) ? refT.spans[0].text : '',
          pro: refT.reason || ('Das passende ' + itemNoun + ' in diesem ' + groupNoun + '.'),
          con: ''
        });
        rec.ranking.push({
          rank: 2,
          pct: 60,
          isPrimary: false,
          isUser: true,
          title: 'Deine Wahl: ' + rec.label,
          quote: evList.length ? evList[0].text : '',
          pro: 'Richtiger ' + groupNoun + ' (' + (info.groupLabel || gid) + ') – klinisch nahe Verwandtschaft.',
          con: 'Die spezifischen Kriterien im Falltext sprechen gegen «' + rec.label + '» und präziser für «' + refT.label + '».'
        });
      } else {
        var topTarget = targets[0];
        rec.fitPct = 15;
        rec.status = 'bad';
        rec.badgeText = '15% Unpassend';
        if (topTarget) {
          rec.ranking.push({
            rank: 1,
            pct: 100,
            isPrimary: true,
            isUser: false,
            title: 'Passend im Fall: ' + targets.map(function (t) { return t.label; }).slice(0, 3).join(' · ') + (targets.length > 3 ? ' …' : ''),
            quote: (topTarget.spans && topTarget.spans[0] && topTarget.spans[0].text) ? topTarget.spans[0].text : '',
            pro: 'Diese Ziel-' + itemNoun + 'e sind direkt durch Schlüsselstellen im Text abgestützt.',
            con: ''
          });
        }
        rec.ranking.push({
          rank: 2,
          pct: 15,
          isPrimary: false,
          isUser: true,
          title: 'Deine Wahl: ' + rec.label + (info.groupLabel ? ' (' + info.groupLabel + ')' : ''),
          quote: evList.length ? evList[0].text : '',
          pro: 'Aktive Hypothesenprüfung über mehrere ' + groupNoun + 'e hinweg.',
          con: 'Im Falltext finden sich keine hinreichenden Anhaltspunkte für «' + rec.label + '».'
        });
      }

      extraResults.push(rec);
      grp.extras.push(rec);
    });

    // 3. Per-group fit percentage
    Object.keys(byGroup).forEach(function (gid) {
      var g = byGroup[gid];
      if (g.targets.length === 0) {
        if (g.extras.length === 0) {
          g.fitPct = 100;
          g.status = 'ok';
        } else {
          var avgEx = Math.round(g.extras.reduce(function (s, e) { return s + e.fitPct; }, 0) / g.extras.length);
          g.fitPct = avgEx;
          g.status = statusForPct(avgEx, false);
        }
      } else {
        var base = g.targets.reduce(function (s, t) { return s + t.fitPct; }, 0) / g.targets.length;
        var pen = g.extras.reduce(function (s, e) { return s + ((100 - e.fitPct) * 0.25 / g.targets.length); }, 0);
        if (base === 0 && g.extras.length > 0) {
          var bestEx = Math.max.apply(null, g.extras.map(function (e) { return e.fitPct; }));
          g.fitPct = Math.round(bestEx * 0.65);
        } else {
          g.fitPct = Math.max(0, Math.min(100, Math.round(base - pen)));
        }
        g.status = statusForPct(g.fitPct, g.targets.every(function (t) { return !t.selected; }) && g.extras.length === 0);
      }
    });

    // 4. Overall case fit percentage
    var overallFitPct = 0;
    if (targetResults.length > 0) {
      var tAvg = targetResults.reduce(function (s, t) { return s + t.fitPct; }, 0) / targetResults.length;
      if (tAvg === 0 && extraResults.length > 0) {
        var bestOverallEx = Math.max.apply(null, extraResults.map(function (e) { return e.fitPct; }));
        overallFitPct = Math.round(bestOverallEx * 0.65);
      } else {
        var exPen = extraResults.reduce(function (s, e) {
          return s + ((100 - e.fitPct) * 0.22 / Math.max(1, targetResults.length));
        }, 0);
        overallFitPct = Math.max(0, Math.min(100, Math.round(tAvg - exPen)));
      }
    }

    var exactCount = targetResults.filter(function (t) { return t.fitPct === 100; }).length;
    var hitCount = targetResults.filter(function (t) { return t.selected; }).length;
    var missCount = targetResults.length - hitCount;

    return {
      overallFitPct: overallFitPct,
      overallStatus: statusForPct(overallFitPct, hitCount === 0 && extraResults.length === 0),
      targetCount: targetResults.length,
      hitCount: hitCount,
      exactCount: exactCount,
      missCount: missCount,
      extraCount: extraResults.length,
      exactAll: hitCount === targetResults.length && extraResults.length === 0,
      targets: targetResults,
      extras: extraResults,
      byGroup: byGroup
    };
  }

  function renderAssignBanner(bannerId, itemPlural) {
    var id = bannerId || 'zcf-assign-banner';
    var lbl = itemPlural || 'eine Kachel / ein Konzept';
    return (
      '<div id="' + esc(id) + '" class="zcf-assign-banner" style="display:none;" data-ann-ignore="1">' +
        '<div class="zcf-assign-banner-txt">' +
          '<strong>📌 Textstelle aktiv – klicke jetzt auf ' + esc(lbl) + ' zum Zuordnen:</strong> ' +
          '<span class="zcf-assign-banner-quote"></span>' +
        '</div>' +
        '<button type="button" class="zcf-assign-cancel" data-zcf-cancel-assign="1">Abbrechen</button>' +
      '</div>'
    );
  }

  function updateAssignBanner(rootEl, panelSelector, pending, bannerId) {
    var root = rootEl || document;
    var panel = panelSelector ? root.querySelector(panelSelector) : null;
    var banner = root.querySelector('#' + (bannerId || 'zcf-assign-banner'));
    if (panel) panel.classList.toggle('zcf-is-assigning', Boolean(pending));
    if (banner) {
      if (pending && pending.text) {
        banner.style.display = 'flex';
        var qEl = banner.querySelector('.zcf-assign-banner-quote');
        if (qEl) {
          var qTxt = '«' + truncate(pending.text, 95) + '»';
          if (pending.comment) qTxt += ' · Kommentar: ' + truncate(pending.comment, 50);
          qEl.textContent = qTxt;
        }
        var cancelBtn = banner.querySelector('[data-zcf-cancel-assign]');
        if (cancelBtn) {
          cancelBtn.onclick = function (e) {
            e.stopPropagation();
            if (window.zhawCaseAnnotator && typeof window.zhawCaseAnnotator.closePopover === 'function') {
              window.zhawCaseAnnotator.closePopover();
            }
          };
        }
      } else {
        banner.style.display = 'none';
      }
    }
  }

  function renderItemEvChips(evList, opts) {
    if (!Array.isArray(evList) || !evList.length) return '';
    var o = opts || {};
    var locked = Boolean(o.locked);
    var slotKey = o.slotKey != null ? String(o.slotKey) : '';
    return (
      '<div class="zcf-ev-list" data-ann-ignore="1">' +
        evList.map(function (ev) {
          var colCls = ev.color && ev.color !== 'yellow' ? ' c-' + esc(ev.color) : '';
          return (
            '<div class="zcf-ev-chip' + colCls + '">' +
              '<div class="zcf-ev-body">' +
                '<span class="zcf-ev-quote">«' + esc(truncate(ev.text, 120)) + '»</span>' +
                (ev.comment ? '<span class="zcf-ev-note">💬 ' + esc(ev.comment) + '</span>' : '') +
              '</div>' +
              (!locked
                ? '<button type="button" class="zcf-ev-rm" data-zcf-rm-ann="' + esc(ev.annId) + '" data-zcf-rm-slot="' + esc(slotKey) + '" title="Textstelle entfernen">×</button>'
                : '') +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderAssignCta(label) {
    return '<div class="zcf-assign-cta" data-ann-ignore="1">+ ' + esc(label || 'Markierte Textstelle hier zuordnen') + '</div>';
  }

  function renderRankRows(ranking) {
    if (!Array.isArray(ranking) || !ranking.length) return '';
    return (
      '<div class="zcf-rank-list">' +
        ranking.map(function (r) {
          var cls = r.isPrimary
            ? 'is-primary'
            : (r.pct >= 45 ? 'is-user-partial' : 'is-user-bad');
          var badgeCls = r.pct >= 95 ? 'is-ok' : (r.pct >= 45 ? 'is-partial' : 'is-bad');
          return (
            '<div class="zcf-rank-row ' + cls + '">' +
              '<div class="zcf-rank-head">' +
                '<span>#' + r.rank + ' ' + esc(r.title) + '</span>' +
                '<span class="zcf-fit-badge ' + badgeCls + '">' + r.pct + '% Fit</span>' +
              '</div>' +
              (r.quote ? '<span class="zcf-rank-quote">«' + esc(truncate(r.quote, 190)) + '»</span>' : '') +
              (r.pro ? '<div class="zcf-fit-pro"><strong>Dafür:</strong> ' + esc(r.pro) + '</div>' : '') +
              (r.con ? '<div class="zcf-fit-con"><strong>Dagegen:</strong> ' + esc(r.con) + '</div>' : '') +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderGroupFitBox(grpRes, opts) {
    if (!grpRes) return '';
    var o = opts || {};
    var groupNoun = o.groupNoun || 'Kachel';
    var rows = [].concat(grpRes.targets || [], grpRes.extras || []);
    var badgeCls = 'is-' + (grpRes.status || 'ok');
    if (rows.length === 0) {
      return (
        '<div class="zcf-grp-fit is-ok">' +
          '<div class="zcf-grp-fit-head">' +
            '<span>✓ ' + esc(groupNoun) + ' korrekt frei gelassen</span>' +
            '<span class="zcf-fit-badge is-ok">100% Fit</span>' +
          '</div>' +
        '</div>'
      );
    }
    return (
      '<div class="zcf-grp-fit ' + badgeCls + '">' +
        '<div class="zcf-grp-fit-head">' +
          '<span>' + esc(groupNoun) + '-Passung (' + grpRes.hitCount + '/' + grpRes.targetCount + ' erkannt' + (grpRes.extraCount ? ', +' + grpRes.extraCount + ' zusätzlich' : '') + ')</span>' +
          '<span class="zcf-fit-badge ' + badgeCls + '">' + grpRes.fitPct + '% Fit</span>' +
        '</div>' +
        rows.map(function (item) {
          return (
            '<div class="zcf-item-fit-block">' +
              '<div class="zcf-item-fit-title">' +
                '<strong>' + esc(item.label) + '</strong>' +
                '<span class="zcf-fit-badge is-' + esc(item.status) + '">' + esc(item.badgeText) + '</span>' +
              '</div>' +
              renderRankRows(item.ranking) +
            '</div>'
          );
        }).join('') +
      '</div>'
    );
  }

  function renderCaseFitPanel(evalRes, opts) {
    if (!evalRes) return '';
    var o = opts || {};
    var title = o.title || 'Passungs-Rangliste & Textnachweis-Auswertung';
    var badgeCls = 'is-' + (evalRes.overallStatus || 'partial');
    var allItems = [].concat(evalRes.targets || [], evalRes.extras || []);
    // Sort so user hits & partials appear cleanly, followed by extras and missed
    return (
      '<div class="zcf-panel ' + badgeCls + '">' +
        '<div class="zcf-panel-head">' +
          '<div>' +
            '<div class="zcf-panel-title">' + esc(title) + '</div>' +
            '<div class="zcf-panel-sub">' +
              evalRes.hitCount + ' / ' + evalRes.targetCount + ' Ziel-Treffer' +
              (evalRes.exactCount > 0 ? ' (' + evalRes.exactCount + '× mit exaktem Textbeleg)' : '') +
              (evalRes.extraCount > 0 ? ' · ' + evalRes.extraCount + ' Zusatzwahl' + (evalRes.extraCount > 1 ? 'en' : '') : '') +
              (evalRes.missCount > 0 ? ' · ' + evalRes.missCount + ' übersehen' : '') +
            '</div>' +
          '</div>' +
          '<div class="zcf-panel-score">' +
            '<span class="zcf-fit-badge zcf-fit-badge-lg ' + badgeCls + '">' + evalRes.overallFitPct + '% Gesamt-Fit</span>' +
          '</div>' +
        '</div>' +
        '<div class="zcf-panel-items">' +
          allItems.map(function (item) {
            var kindTag = item.kind === 'extra' ? '<span class="zcf-kind-tag is-extra">Zusatzwahl</span>' : '';
            return (
              '<div class="zcf-item-fit-block">' +
                '<div class="zcf-item-fit-title">' +
                  '<span><strong>' + esc(item.label) + '</strong>' + (item.groupLabel ? ' <span class="zcf-item-grp">· ' + esc(item.groupLabel) + '</span>' : '') + ' ' + kindTag + '</span>' +
                  '<span class="zcf-fit-badge is-' + esc(item.status) + '">' + esc(item.badgeText) + '</span>' +
                '</div>' +
                renderRankRows(item.ranking) +
              '</div>'
            );
          }).join('') +
        '</div>' +
      '</div>'
    );
  }

  function bindRemoveButtons(rootEl, moduleId, caseId, onAfterRemove) {
    if (!rootEl) return;
    rootEl.querySelectorAll('[data-zcf-rm-ann]').forEach(function (btn) {
      btn.onclick = function (e) {
        e.stopPropagation();
        e.preventDefault();
        var annId = btn.getAttribute('data-zcf-rm-ann');
        var slotKey = btn.getAttribute('data-zcf-rm-slot');
        if (window.zhawCaseAnnotator && typeof window.zhawCaseAnnotator.detachSlotFromAnn === 'function') {
          window.zhawCaseAnnotator.detachSlotFromAnn(moduleId, caseId, annId, slotKey, { skipRerender: true });
        }
        if (typeof onAfterRemove === 'function') onAfterRemove(slotKey, annId);
      };
    });
  }

  window.zhawCaseFit = {
    esc: esc,
    getEvidenceByItem: getEvidenceByItem,
    spanOverlap: spanOverlap,
    bestSpanMatch: bestSpanMatch,
    filterSolutionSpans: filterSolutionSpans,
    evaluateCase: evaluateCase,
    renderAssignBanner: renderAssignBanner,
    updateAssignBanner: updateAssignBanner,
    renderItemEvChips: renderItemEvChips,
    renderAssignCta: renderAssignCta,
    renderGroupFitBox: renderGroupFitBox,
    renderCaseFitPanel: renderCaseFitPanel,
    bindRemoveButtons: bindRemoveButtons
  };
})();
