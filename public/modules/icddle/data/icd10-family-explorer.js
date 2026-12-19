/* =====================================================================
 * ICD-10 STÖRUNGSFAMILIEN & PROGRESSIVE EXPLORATIONS-ENGINE (F00–F99)
 * Gruppiert alle 164 ICD-10 Diagnosen in klinische Überdiagnosen/Familien,
 * ermittelt wahrscheinliche Unterformen (nur wenn tatsächlich differenziert)
 * und steuert das 3-stufige Explorationsfenster:
 *   1. Allgemeine Kriterien (dedupliziert & synchronisiert)
 *   2. Genauer: Schweregrad, Verlauf & Unterformen
 *   3. Ergebnis & genaue Diagnose (Erfüllt → Knapp verfehlt → Ausgeschlossen)
 * ===================================================================== */
(function () {
  "use strict";

  // 29 klinische Störungsfamilien (133 Unterformen); alle übrigen 31 Einzeldiagnosen
  // werden automatisch als eigenständige 1-Diagnose-Familien ergänzt → 164/164 abgedeckt.
  var FAMILY_DEFS = [
    {
      id: "fam_f00_demenz",
      codeRange: "F00–F03",
      name: "Demenz",
      subtitle: "Alzheimer, vaskulär, Pick/FTD, Parkinson, Huntington, Creutzfeldt-Jakob & NNB",
      description: "Chronisch-progrediente hirnorganische Störung (≥ 6 Monate) mit Abnahme von Gedächtnis und weiteren kognitiven Funktionen bei klarem Bewusstsein sowie spürbarer Alltagsbeeinträchtigung.",
      block: "F00-F09",
      codes: ["F00.0", "F00.1", "F00.2", "F01.0", "F01.1", "F01.2", "F01.3", "F02.0", "F02.1", "F02.2", "F02.3", "F02.4", "F02.8", "F03"],
      subGroupLabels: { F00: "F00 Alzheimer-Demenz", F01: "F01 Vaskuläre Demenz", F02: "F02 Demenz bei anderenorts klass. Krankheiten" }
    },
    {
      id: "fam_f05_delir",
      codeRange: "F05",
      name: "Delir (nicht substanzbedingt)",
      subtitle: "Ohne Demenz (F05.0) oder bei vorbestehender Demenz (F05.1)",
      description: "Akutes, fluktuierendes hirnorganisches Syndrom mit Bewusstseins- und Aufmerksamkeitsstörung, Desorientiertheit, Wahrnehmungsstörungen und gestörtem Schlaf-Wach-Rhythmus (ohne Substanzursache).",
      block: "F00-F09",
      codes: ["F05.0", "F05.1"]
    },
    {
      id: "fam_f06_org",
      codeRange: "F06.0–F06.6",
      name: "Organische psychische Störungen",
      subtitle: "Halluzinose, Katatonie, Wahn, affektiv, Angst, dissoziativ, emotional labil",
      description: "Psychische Syndrome (z.B. Halluzinose, Wahn, affektive oder Angststörungen), die in eindeutigem zeitlichem und ursächlichem Zusammenhang mit einer zerebralen oder systemischen Grunderkrankung auftreten.",
      block: "F00-F09",
      codes: ["F06.0", "F06.1", "F06.2", "F06.3", "F06.4", "F06.5", "F06.6"]
    },
    {
      id: "fam_f07_orgps",
      codeRange: "F07",
      name: "Organische Persönlichkeits- & Verhaltensstörungen",
      subtitle: "Organische Persönlichkeitsstörung, Postenzephalitisch, Postkontusionell nach SHT",
      description: "Anhaltende Veränderungen von Persönlichkeit, Impulskontrolle, Affekt oder Verhalten infolge einer Hirnerkrankung, Enzephalitis oder eines Schädel-Hirn-Traumas.",
      block: "F00-F09",
      codes: ["F07.0", "F07.1", "F07.2"]
    },
    {
      id: "fam_f1x_subst",
      codeRange: "F10–F19",
      name: "Störungen durch psychotrope Substanzen",
      subtitle: "Intoxikation, schädlicher Gebrauch, Abhängigkeit, Entzug, Delir, Psychose, Amnesie",
      description: "Psychische und Verhaltensstörungen durch Alkohol, Opioide, Cannabinoide, Sedativa, Stimulanzien oder andere Substanzen — von akuter Intoxikation über schädlichen Gebrauch und Abhängigkeit bis zu Entzug und substanzinduzierter Psychose.",
      block: "F10-F19",
      codes: ["F1x.0", "F1x.1", "F1x.2", "F1x.3", "F1x.4", "F1x.5", "F1x.6", "F1x.7", "F1x.8"]
    },
    {
      id: "fam_f20_schiz",
      codeRange: "F20",
      name: "Schizophrenie",
      subtitle: "Paranoid, hebephren, kataton, undifferenziert, postschizophren, Residuum, simplex",
      description: "Schwere psychotische Störung (≥ 1 Monat) mit grundlegenden Störungen von Denken, Wahrnehmung (z.B. Ich-Störungen, kommentierende Stimmen, Wahn) und inadäquatem oder verflachtem Affekt bei klarem Bewusstsein.",
      block: "F20-F29",
      codes: ["F20.0", "F20.1", "F20.2", "F20.3", "F20.4", "F20.5", "F20.6"]
    },
    {
      id: "fam_f22_wahn",
      codeRange: "F22",
      name: "Anhaltende wahnhafte Störung",
      subtitle: "Klassische wahnhafte Störung (F22.0) & sonstige Formen (F22.8)",
      description: "Länger bestehender (≥ 3 Monate), meist gut systematisierter Einzelwahn oder Wahnkomplex als einziges oder deutlichstes Merkmal, ohne ausgeprägte schizophrene Symptomatik.",
      block: "F20-F29",
      codes: ["F22.0", "F22.8"]
    },
    {
      id: "fam_f23_akut",
      codeRange: "F23",
      name: "Akute vorübergehende psychotische Störung",
      subtitle: "Polymorph ohne/mit Schizophreniesymptomen, schizophreniform, vorwiegend wahnhaft",
      description: "Abrupt oder akut (innert ≤ 2 Wochen) einsetzende psychotische Symptomatik mit Wahn, Halluzinationen oder rasch wechselndem polymorphem Bild und vollständiger Remission meist innert 1–3 Monaten.",
      block: "F20-F29",
      codes: ["F23.0", "F23.1", "F23.2", "F23.3"]
    },
    {
      id: "fam_f25_schizoaff",
      codeRange: "F25",
      name: "Schizoaffektive Störung",
      subtitle: "Gegenwärtig manisch (F25.0), depressiv (F25.1) oder gemischt (F25.2)",
      description: "Episodische Störung, bei der innerhalb derselben Krankheitsphase sowohl ausgeprägte affektive (manische, depressive oder gemischte) als auch typische schizophrene Symptome gleichzeitig deutlich ausgeprägt sind.",
      block: "F20-F29",
      codes: ["F25.0", "F25.1", "F25.2"]
    },
    {
      id: "fam_f30_manie",
      codeRange: "F30",
      name: "Manische Episode / Hypomanie",
      subtitle: "Hypomanie (F30.0), Manie ohne (F30.1) oder mit psychotischen Symptomen (F30.2)",
      description: "Erstmalige Phase gehobener oder gereizter Stimmung mit gesteigertem Antrieb, vermindertem Schlafbedürfnis, Rededrang und Enthemmung — von leichter Hypomanie (≥ 4 Tage) bis zur Manie mit/ohne Psychose (≥ 7 Tage).",
      block: "F30-F39",
      codes: ["F30.0", "F30.1", "F30.2"],
      severityOrder: ["F30.0", "F30.1", "F30.2"]
    },
    {
      id: "fam_f31_bipolar",
      codeRange: "F31",
      name: "Bipolare affektive Störung",
      subtitle: "Gegenwärtig hypomanisch, manisch, depressiv (leicht–schwer), gemischt oder remittiert",
      description: "Wiederholte (mind. 2) affektive Episoden mit deutlichen Stimmungs- und Aktivitätsschwankungen, wobei mindestens eine Episode hypomanisch, manisch oder gemischt war.",
      block: "F30-F39",
      codes: ["F31.0", "F31.1", "F31.2", "F31.3", "F31.4", "F31.5", "F31.6", "F31.7"],
      severityOrder: ["F31.3", "F31.4", "F31.5"]
    },
    {
      id: "fam_f32_dep",
      codeRange: "F32–F33",
      name: "Depression (Depressive Episode & Rezidivierend)",
      subtitle: "Leicht, mittelgradig, schwer ohne/mit psychotischen Symptomen · Erstmalig (F32) vs. Rezidivierend (F33)",
      description: "Affektive Störung (≥ 2 Wochen) mit gedrückter Stimmung, Interessen-/Freudverlust und Antriebsmangel sowie Zusatzsymptomen; unterteilt nach Schweregrad (leicht, mittelgradig, schwer ± Psychose) und Verlauf (erstmalig F32 vs. rezidivierend F33).",
      block: "F30-F39",
      codes: ["F32.0", "F32.1", "F32.2", "F32.3", "F33.0", "F33.1", "F33.2", "F33.3", "F33.4"],
      mode: "depression",
      subGroupLabels: { F32: "F32 Depressive Episode (erstmalig)", F33: "F33 Rezidivierende depressive Störung" },
      severityTracks: [
        ["F32.0", "F32.1", "F32.2", "F32.3"],
        ["F33.0", "F33.1", "F33.2", "F33.3"]
      ]
    },
    {
      id: "fam_f40_phobie",
      codeRange: "F40",
      name: "Phobische Störungen",
      subtitle: "Agoraphobie (F40.0), Soziale Phobie (F40.1), Spezifische Phobie (F40.2)",
      description: "Ausgeprägte, anhaltende und übersteigerte Angst vor eindeutig umschriebenen Situationen oder Objekten (z.B. öffentliche Plätze, soziale Bewertung, Tiere/Höhen), die typischerweise vermieden oder nur unter starker Qual ertragen werden.",
      block: "F40-F48",
      codes: ["F40.0", "F40.1", "F40.2"]
    },
    {
      id: "fam_f42_zwang",
      codeRange: "F42",
      name: "Zwangsstörung",
      subtitle: "Vorwiegend Zwangsgedanken (F42.0), Zwangshandlungen (F42.1) oder gemischt (F42.2)",
      description: "Wiederkehrende, als belastend und meist unsinnig erlebte Zwangsgedanken und/oder Zwangshandlungen (≥ 2 Wochen), gegen die innerer Widerstand geleistet wird und die den Alltag deutlich beeinträchtigen.",
      block: "F40-F48",
      codes: ["F42.0", "F42.1", "F42.2"]
    },
    {
      id: "fam_f43_belast",
      codeRange: "F43",
      name: "Reaktionen auf schwere Belastungen & Anpassungsstörungen",
      subtitle: "Akute Belastungsreaktion (F43.0), PTBS (F43.1), Anpassungsstörungen (F43.2)",
      description: "Psychische Störungen, die unmittelbar kausal durch ein aussergewöhnlich belastendes Lebensereignis/Trauma (F43.0, F43.1) oder eine einschneidende Lebensveränderung (F43.2) ausgelöst werden.",
      block: "F40-F48",
      codes: ["F43.0", "F43.1", "F43.2"]
    },
    {
      id: "fam_f44_dissoz",
      codeRange: "F44",
      name: "Dissoziative Störungen [Konversionsstörungen]",
      subtitle: "Amnesie, Fugue, Stupor, Bewegungs-/Sensibilitätsstörungen, sonstige (Ganser/DIS)",
      description: "Teilweiser oder vollständiger Verlust der normalen Integration von Erinnerungen, Identitätsbewusstsein, Wahrnehmung oder Bewegungskontrolle ohne erklärende körperliche Erkrankung, meist im Kontext psychischer Belastung.",
      block: "F40-F48",
      codes: ["F44.0", "F44.1", "F44.2", "F44.4", "F44.8"]
    },
    {
      id: "fam_f45_somato",
      codeRange: "F45",
      name: "Somatoforme Störungen",
      subtitle: "Somatisierungsstörung, undifferenziert, Hypochondrie, autonom, anhaltender Schmerz",
      description: "Wiederholte oder anhaltende körperliche Beschwerden bzw. Krankheitsängste mit häufiger medizinischer Abklärung trotz wiederholt unauffälliger Befunde und fehlender hinreichender somatischer Erklärung.",
      block: "F40-F48",
      codes: ["F45.0", "F45.1", "F45.2", "F45.3", "F45.4"]
    },
    {
      id: "fam_f50_anor",
      codeRange: "F50.0–F50.1",
      name: "Anorexia nervosa",
      subtitle: "Vollbild Anorexia nervosa (F50.0) & atypische Form (F50.1)",
      description: "Absichtlich selbst herbeigeführter oder aufrechterhaltener Gewichtsverlust mit ausgeprägter Angst vor Gewichtszunahme, Körperschemastörung und endokrinen Folgen (bei F50.1 fehlt mind. ein Schlüsselkriterium).",
      block: "F50-F59",
      codes: ["F50.0", "F50.1"]
    },
    {
      id: "fam_f50_bulim",
      codeRange: "F50.2–F50.3",
      name: "Bulimia nervosa",
      subtitle: "Vollbild Bulimia nervosa (F50.2) & atypische Form (F50.3)",
      description: "Wiederholte Essanfälle mit Kontrollverlust und anschliessenden gegensteuernden Massnahmen (z.B. Erbrechen, Laxanzien, Fasten) bei krankhafter Furcht vor Gewichtszunahme.",
      block: "F50-F59",
      codes: ["F50.2", "F50.3"]
    },
    {
      id: "fam_f51_schlaf",
      codeRange: "F51",
      name: "Nichtorganische Schlafstörungen",
      subtitle: "Insomnie, Hypersomnie, Schlaf-Wach-Rhythmus, Parasomnien",
      description: "Primär psychogen oder emotional bedingte Störungen von Schlafdauer, Schlafqualität, Schlaf-Wach-Rhythmus oder auffällige nächtliche Episoden (Schlafwandeln, Pavor nocturnus, Albträume) ohne primäre organische Ursache.",
      block: "F50-F59",
      codes: ["F51.0", "F51.1", "F51.2", "F51.3"]
    },
    {
      id: "fam_f60_ps",
      codeRange: "F60–F61",
      name: "Persönlichkeitsstörungen",
      subtitle: "Paranoid, schizoid, dissozial, impulsiv/Borderline, histrionisch, anankastisch, ängstlich, abhängig, kombiniert",
      description: "Tief verwurzelte, unflexible und überdauernde Muster von Erleben und Verhalten (Beginn meist Kindheit/Jugend), die deutlich von der kulturellen Norm abweichen und zu persönlichem Leiden oder sozialen Beeinträchtigungen führen.",
      block: "F60-F69",
      codes: ["F60.0", "F60.1", "F60.2", "F60.30", "F60.31", "F60.4", "F60.5", "F60.6", "F60.7", "F60.8", "F61.0"],
      severityOrder: ["F60.30", "F60.31"]
    },
    {
      id: "fam_f62_persaend",
      codeRange: "F62",
      name: "Andauernde Persönlichkeitsänderungen",
      subtitle: "Nach Extrembelastung (F62.0) oder nach psychischer Krankheit (F62.1)",
      description: "Später im Erwachsenenalter erworbene, mindestens 2 Jahre anhaltende tiefgreifende Veränderung der Persönlichkeit ohne vorbestehende Persönlichkeitsstörung — nach Extrembelastung oder schwerer psychischer Erkrankung.",
      block: "F60-F69",
      codes: ["F62.0", "F62.1"]
    },
    {
      id: "fam_f63_impuls",
      codeRange: "F63",
      name: "Abnorme Gewohnheiten & Impulskontrollstörungen",
      subtitle: "Pathologisches Spielen, Pyromanie, Kleptomanie, Trichotillomanie",
      description: "Wiederholte, kaum kontrollierbare Handlungen ohne vernünftige Motivation, die den eigenen Interessen oder anderen schaden und meist von innerer Anspannung vor und Erleichterung während der Handlung begleitet sind.",
      block: "F60-F69",
      codes: ["F63.0", "F63.1", "F63.2", "F63.3"]
    },
    {
      id: "fam_f70_iq",
      codeRange: "F70–F73",
      name: "Intelligenzminderung",
      subtitle: "Leicht (IQ 50–69), mittelgradig (35–49), schwer (20–34), schwerst (< 20)",
      description: "Stehengebliebene oder unvollständige Entwicklung der geistigen Fähigkeiten mit Beeinträchtigung von Kognition, Sprache, Motorik und sozialen Fertigkeiten — eingeteilt nach IQ-Bereich und Alltagsunterstützungsbedarf.",
      block: "F70-F79",
      codes: ["F70", "F71", "F72", "F73"]
    },
    {
      id: "fam_f84_autism",
      codeRange: "F84",
      name: "Tiefgreifende Entwicklungsstörungen (Autismus-Spektrum)",
      subtitle: "Frühkindlicher Autismus, atypisch, Rett, Heller, Asperger-Syndrom",
      description: "Früh beginnende Entwicklungsstörungen mit qualitativen Beeinträchtigungen in der gegenseitigen sozialen Interaktion und Kommunikation sowie eingeschränkten, repetitiven Interessen- und Verhaltensmustern.",
      block: "F80-F89",
      codes: ["F84.0", "F84.1", "F84.2", "F84.3", "F84.5"]
    },
    {
      id: "fam_f90_adhs",
      codeRange: "F90",
      name: "Hyperkinetische Störungen (ADHS)",
      subtitle: "Einfache ADHS (F90.0) & hyperkinetische Störung des Sozialverhaltens (F90.1)",
      description: "Früh beginnende (vor dem 6. Lebensjahr), situationsübergreifende Kombination aus ausgeprägter Unaufmerksamkeit, motorischer Hyperaktivität und Impulsivität (≥ 6 Monate), ggf. kombiniert mit Störung des Sozialverhaltens (F90.1).",
      block: "F90-F98",
      codes: ["F90.0", "F90.1"]
    },
    {
      id: "fam_f91_soz",
      codeRange: "F91–F92",
      name: "Störungen des Sozialverhaltens",
      subtitle: "Sozialverhalten (F91.0), oppositionell-aufsässig (F91.3), kombiniert mit Emotionen (F92.0)",
      description: "Wiederholtes und anhaltendes Muster (≥ 6 Monate) von dissozialem, aggressivem oder stark aufsässigem Verhalten, das altersentsprechende soziale Normen verletzt — ggf. kombiniert mit depressiver oder ängstlicher Symptomatik (F92.0).",
      block: "F90-F98",
      codes: ["F91.0", "F91.3", "F92.0"]
    },
    {
      id: "fam_f94_bind",
      codeRange: "F94.1–F94.2",
      name: "Bindungsstörungen des Kindesalters",
      subtitle: "Reaktiv (F94.1) oder mit Enthemmung (F94.2)",
      description: "Vor dem 5. Lebensjahr beginnende, anhaltende Auffälligkeiten im kindlichen Bindungs- und Beziehungsverhalten infolge schwerer Vernachlässigung, Misshandlung oder häufiger Bezugspersonenwechsel — gehemmt/ambivalent (F94.1) oder wahllos enthemmt (F94.2).",
      block: "F90-F98",
      codes: ["F94.1", "F94.2"]
    },
    {
      id: "fam_f95_tic",
      codeRange: "F95",
      name: "Ticstörungen (inkl. Tourette-Syndrom)",
      subtitle: "Vorübergehend / chronisch (F95.0/F95.1) & Tourette-Syndrom (F95.2)",
      description: "Unwillkürliche, rasche, wiederkehrende und nicht-rhythmische motorische Bewegungen oder vokale Lautäusserungen — unterschieden nach Dauer und dem kombinierten Auftreten multipler motorischer plus vokaler Tics (Tourette, F95.2).",
      block: "F90-F98",
      codes: ["F95.0", "F95.2"]
    }
  ];

  // Normalisiere Kriterientext für intelligente Deduplizierung über Unterformen hinweg
  function normCritText(txt) {
    return String(txt || "")
      .toLowerCase()
      .replace(/^\([a-z0-9]+\)\s*/i, "")
      .replace(/\s+/g, " ")
      .replace(/[«»„“"']/g, "")
      .trim();
  }

  // Baue vollständige Familienliste (Multi-Unterform + automatische 1-Code-Familien für alle übrigen)
  function buildFamilies(data) {
    var disorders = (data && data.disorders) || [];
    var byCode = {};
    for (var i = 0; i < disorders.length; i++) {
      byCode[disorders[i].code] = disorders[i];
    }

    var families = [];
    var assigned = {};

    for (var f = 0; f < FAMILY_DEFS.length; f++) {
      var def = FAMILY_DEFS[f];
      var validCodes = [];
      for (var c = 0; c < def.codes.length; c++) {
        if (byCode[def.codes[c]]) {
          validCodes.push(def.codes[c]);
          assigned[def.codes[c]] = def.id;
        }
      }
      if (!validCodes.length) continue;
      families.push({
        id: def.id,
        codeRange: def.codeRange,
        name: def.name,
        subtitle: def.subtitle || "",
        description: def.description || "",
        block: def.block || byCode[validCodes[0]].block,
        codes: validCodes,
        isMulti: validCodes.length > 1,
        mode: def.mode || "auto",
        subGroupLabels: def.subGroupLabels || null,
        severityOrder: def.severityOrder || null,
        severityTracks: def.severityTracks || null
      });
    }

    // Alle übrigen Einzeldiagnosen als eigenständige Familien ergänzen
    for (var j = 0; j < disorders.length; j++) {
      var d = disorders[j];
      if (assigned[d.code]) continue;
      var famId = "fam_single_" + d.code.replace(/[^a-zA-Z0-9]/g, "_");
      assigned[d.code] = famId;
      families.push({
        id: famId,
        codeRange: d.code,
        name: d.name,
        subtitle: "",
        description: d.summary || "",
        block: d.block,
        codes: [d.code],
        isMulti: false,
        mode: "single",
        subGroupLabels: null,
        severityOrder: null,
        severityTracks: null
      });
    }

    // Nach erster Code-Position im Original-Katalog sortieren
    var orderIdx = {};
    for (var oi = 0; oi < disorders.length; oi++) orderIdx[disorders[oi].code] = oi;
    families.sort(function (a, b) {
      return (orderIdx[a.codes[0]] || 0) - (orderIdx[b.codes[0]] || 0);
    });

    var famById = {};
    for (var k = 0; k < families.length; k++) famById[families[k].id] = families[k];

    return {
      families: families,
      famById: famById,
      codeToFamilyId: assigned
    };
  }

  // Ranking-Score für einen einzelnen Unterform-Treffer (höher = wahrscheinlicher)
  function subtypeLikelihoodKey(dr) {
    if (!dr) return [0, 0, 0, 0, 0];
    var whoScore = dr.ev.overall === "fulfilled" ? 3 : dr.ev.overall === "partial" ? 2 : dr.ev.overall === "excluded" ? -2 : 0;
    return [
      dr.isExcluded ? 0 : 1,
      dr.tier,
      dr.totalMatched,
      Math.round((dr.coverage || 0) * 1000),
      (dr.synonymMatched ? dr.synonymMatched.length : 0) * 10 + whoScore
    ];
  }

  function compareKeysDesc(a, b) {
    for (var i = 0; i < a.length; i++) {
      if (b[i] !== a[i]) return b[i] - a[i];
    }
    return 0;
  }

  function keysEqual(a, b) {
    for (var i = 0; i < a.length; i++) {
      if (a[i] !== b[i]) return false;
    }
    return true;
  }

  // Aggregiert die Einzelergebnisse von rankAllDisorders() in Familien-Karten
  // inkl. intelligenter «Wahrscheinliche Unterform»-Erkennung (nur wenn wirklich differenziert!)
  function rankFamilies(families, rankData, hasAnyActive) {
    var byCode = {};
    for (var i = 0; i < rankData.results.length; i++) {
      byCode[rankData.results[i].item.code] = rankData.results[i];
    }

    var out = [];
    for (var f = 0; f < families.length; f++) {
      var fam = families[f];
      var members = [];
      for (var c = 0; c < fam.codes.length; c++) {
        if (byCode[fam.codes[c]]) members.push(byCode[fam.codes[c]]);
      }
      if (!members.length) continue;

      // Mitglieder nach Wahrscheinlichkeit sortieren (für Spitzenwert der Familie)
      var sortedMembers = members.slice().sort(function (a, b) {
        return compareKeysDesc(subtypeLikelihoodKey(a), subtypeLikelihoodKey(b));
      });
      var lead = sortedMembers[0];

      var nonExcl = members.filter(function (m) { return !m.isExcluded; });
      var allExcluded = hasAnyActive && nonExcl.length === 0;

      // Prüfe erfüllte / festgelegte / teilweise geprüfte Unterformen
      var fulfilledMembers = members.filter(function (m) { return m.ev.overall === "fulfilled"; });
      var lockedMembers = members.filter(function (m) { return m.ev.role === "main" || m.ev.role === "sub"; });
      var partialMembers = members.filter(function (m) { return m.ev.overall === "partial"; });
      var exploredCount = members.filter(function (m) { return m.ev.totalChecked > 0; }).length;

      // Wahrscheinliche Unterform bestimmen — NUR wenn Unterformen NICHT alle gleich wahrscheinlich sind!
      var likelySubtypes = [];
      var likelyGroupHint = "";
      if (fam.isMulti && hasAnyActive && !allExcluded) {
        var bestKey = subtypeLikelihoodKey(sortedMembers[0]);
        var tied = [];
        for (var ti = 0; ti < sortedMembers.length; ti++) {
          if (keysEqual(subtypeLikelihoodKey(sortedMembers[ti]), bestKey)) {
            tied.push(sortedMembers[ti]);
          }
        }
        // Nur anzeigen, wenn NICHT alle Unterformen gleichauf liegen (mind. 1 klar schlechter)
        if (tied.length < members.length) {
          if (tied.length <= 2) {
            likelySubtypes = tied;
          } else if (fam.subGroupLabels) {
            // Prüfe ob alle Gleichplatzierten denselben 3-stelligen Präfix teilen (z.B. F33.* vs F32.*, F01.* vs F00.*)
            var prefSet = {};
            for (var pi = 0; pi < tied.length; pi++) {
              prefSet[tied[pi].item.code.slice(0, 3)] = true;
            }
            var prefs = Object.keys(prefSet);
            if (prefs.length === 1 && fam.subGroupLabels[prefs[0]]) {
              likelyGroupHint = fam.subGroupLabels[prefs[0]];
            }
          }
        }
      }

      // Deduplizierte gematchte Kriterien & Synonym-Treffer über aktive Familienmitglieder sammeln
      var okMap = {};
      var okList = [];
      var synMap = {};
      var synList = [];
      var exclReasons = [];
      var exclReasonSet = {};

      var sourceMembers = nonExcl.length ? nonExcl : members;
      for (var sm = 0; sm < sourceMembers.length; sm++) {
        var mObj = sourceMembers[sm];
        var okArr = mObj.matched.concat(mObj.supportiveNo);
        for (var oi = 0; oi < okArr.length; oi++) {
          if (!okMap[okArr[oi].id]) {
            okMap[okArr[oi].id] = true;
            okList.push(okArr[oi]);
          }
        }
        for (var si = 0; si < mObj.synonymMatched.length; si++) {
          var smItem = mObj.synonymMatched[si];
          if (!synMap[smItem.critId]) {
            synMap[smItem.critId] = true;
            synList.push(smItem);
          }
        }
      }
      if (allExcluded) {
        for (var em = 0; em < members.length; em++) {
          for (var er = 0; er < members[em].excludedReasons.length; er++) {
            var rTxt = members[em].excludedReasons[er];
            if (!exclReasonSet[rTxt]) {
              exclReasonSet[rTxt] = true;
              exclReasons.push(rTxt);
            }
          }
        }
      }

      var famTier = lead.tier;
      var famSynonymOnly = !allExcluded && lead.synonymOnly;
      var famHardExcluded = allExcluded && members.every(function (m) { return m.hardExcluded; });

      out.push({
        family: fam,
        members: members,
        sortedMembers: sortedMembers,
        lead: lead,
        tier: famTier,
        isExcluded: allExcluded,
        hardExcluded: famHardExcluded,
        synonymOnly: famSynonymOnly,
        allYesMatched: !allExcluded && lead.allYesMatched,
        totalMatched: lead.totalMatched,
        coverage: lead.coverage,
        matched: okList,
        synonymMatched: synList,
        excludedReasons: exclReasons,
        likelySubtypes: likelySubtypes,
        likelyGroupHint: likelyGroupHint,
        fulfilledMembers: fulfilledMembers,
        lockedMembers: lockedMembers,
        partialMembers: partialMembers,
        exploredCount: exploredCount
      });
    }

    // Familien nach Tier, exakter Trefferzahl, Abdeckung, Synonym-Treffern, Katalogreihenfolge sortieren
    out.sort(function (a, b) {
      if (b.tier !== a.tier) return b.tier - a.tier;
      if (b.totalMatched !== a.totalMatched) return b.totalMatched - a.totalMatched;
      if (b.coverage !== a.coverage) return b.coverage - a.coverage;
      if (b.synonymMatched.length !== a.synonymMatched.length) {
        return b.synonymMatched.length - a.synonymMatched.length;
      }
      return 0;
    });

    return out;
  }

  /* =====================================================================
   * EXPLORATIONS-PLANER (Schritt 1: Allgemein · Schritt 2: Genauer · Schritt 3: Ergebnis)
   * Baut für jede Familie eine saubere, deduplizierte Kriterien-Struktur mit
   * direkten Synchronisations-Targets auf alle Unterformen.
   * ===================================================================== */

  // Spezieller, hochpräziser Plan für Depression (F32–F33):
  // Alle 9 Schweregrade & Verlaufsformen werden aus EINER gemeinsamen Befragung exakt berechnet!
  function buildDepressionPlan(members, getCheckVal) {
    var byCode = {};
    for (var i = 0; i < members.length; i++) byCode[members[i].code] = members[i];

    var activeCodes = ["F32.0", "F32.1", "F32.2", "F32.3", "F33.0", "F33.1", "F33.2", "F33.3"];
    function groupIdFor(code, suffix) {
      return code.toLowerCase().replace(".", "") + "_" + suffix;
    }

    // 1. Hauptsymptome (3) — synchronisiert über alle 8 aktiven Depressionscodes
    var mainItems = [];
    var refF320 = byCode["F32.0"];
    var refMainGrp = refF320 && refF320.groups.find(function (g) { return g.id === "f320_main"; });
    if (refMainGrp) {
      for (var mi = 0; mi < refMainGrp.items.length; mi++) {
        var it = refMainGrp.items[mi];
        var targets = [];
        for (var ci = 0; ci < activeCodes.length; ci++) {
          var c = activeCodes[ci];
          if (byCode[c]) targets.push({ code: c, key: groupIdFor(c, "main") + ":" + it.id });
        }
        mainItems.push({ id: "dep_main_" + it.id, text: it.text, targets: targets, val: getCheckVal(targets) });
      }
    }

    // 2. Zusatzsymptome (7) — synchronisiert über alle 8 aktiven Depressionscodes
    var addItems = [];
    var refAddGrp = refF320 && refF320.groups.find(function (g) { return g.id === "f320_add"; });
    if (refAddGrp) {
      for (var ai = 0; ai < refAddGrp.items.length; ai++) {
        var ait = refAddGrp.items[ai];
        var atargets = [];
        for (var aci = 0; aci < activeCodes.length; aci++) {
          var ac = activeCodes[aci];
          if (byCode[ac]) atargets.push({ code: ac, key: groupIdFor(ac, "add") + ":" + ait.id });
        }
        addItems.push({ id: "dep_add_" + ait.id, text: ait.text, targets: atargets, val: getCheckVal(atargets) });
      }
    }

    // 3. Zeitkriterium ≥ 2 Wochen (synchronisiert auf f320_time:t1, f321_time:t1, f322_time:t1)
    var durTargets = [
      { code: "F32.0", key: "f320_time:t1" },
      { code: "F32.1", key: "f321_time:t1" },
      { code: "F32.2", key: "f322_time:t1" }
    ];
    var durVal = getCheckVal(durTargets);

    // 4. Allgemeine Ausschlüsse (Manie/Hypomanie → F31, Organik/Substanz → F06/F1x)
    var maniaTargets = [
      { code: "F33.0", key: "f330_excl:e1" },
      { code: "F33.1", key: "f331_excl:e1" },
      { code: "F33.2", key: "f332_excl:e2" },
      { code: "F33.3", key: "f333_excl:e1" }
    ];
    var orgTargets = [
      { code: "F32.0", key: "f320_excl:e2" },
      { code: "F32.1", key: "f321_excl:e2" }
    ];

    // Live-Zählung für automatische Schweregrad-Tendenzen
    var mainYes = mainItems.filter(function (x) { return x.val === "yes"; }).length;
    var addYes = addItems.filter(function (x) { return x.val === "yes"; }).length;
    var totalSym = mainYes + addYes;
    var severityHint = "Noch zu wenige Kriterien (mind. 2 Haupt- + 2 Zusatzsymptome für leichte Episode)";
    if (mainYes >= 3 && addYes >= 4) {
      severityHint = "Schwere Episode erreicht (" + mainYes + "/3 Haupt + " + addYes + "/7 Zusatz = " + totalSym + " Symptome)";
    } else if (mainYes >= 2 && addYes >= 4) {
      severityHint = "Mittelgradige Episode erreicht (" + mainYes + "/3 Haupt + " + addYes + "/7 Zusatz = " + totalSym + " Symptome)";
    } else if (mainYes >= 2 && addYes >= 3) {
      severityHint = "Leichte Episode erfüllt (" + mainYes + "/3 Haupt + " + addYes + "/7 Zusatz) · nur 1 Zusatzsymptom bis mittelgradig";
    } else if (mainYes >= 2 && addYes >= 2) {
      severityHint = "Leichte Episode erreicht (" + mainYes + "/3 Haupt + " + addYes + "/7 Zusatz = " + totalSym + " Symptome)";
    }

    var step1Sections = [
      {
        id: "dep_s1_main",
        title: "Depressive Hauptsymptome (3 Kriterien)",
        note: "Leicht/Mittelgradig: mind. 2 von 3 · Schwer: alle 3 von 3 erforderlich.",
        kind: "sym",
        items: mainItems
      },
      {
        id: "dep_s1_add",
        title: "Depressive Zusatzsymptome (7 Kriterien)",
        note: "Leicht: mind. 2 · Mittelgradig & Schwer: mind. 4 von 7 erforderlich.",
        kind: "sym",
        items: addItems
      },
      {
        id: "dep_s1_time",
        title: "Zeitkriterium & allgemeine Ausschlüsse",
        note: "Gilt für alle depressiven Episoden (F32 & F33).",
        kind: "mixed",
        items: [
          {
            id: "dep_dur_2w",
            text: "Episode dauert mindestens 2 Wochen an (bei extrem schwerem, raschem Beginn auch kürzer zulässig)",
            targets: durTargets,
            val: durVal,
            specialAction: "dep_duration"
          },
          {
            id: "dep_excl_mania",
            text: "Ausschluss: Gab es jemals eine eigenständige manische oder hypomanische Episode? (→ F31 Bipolare Störung)",
            targets: maniaTargets,
            val: getCheckVal(maniaTargets),
            isExclude: true,
            specialAction: "dep_mania_excl"
          },
          {
            id: "dep_excl_org",
            text: "Ausschluss: Eindeutige organische (F06.32) oder substanzbedingte Ursache (F1x)?",
            targets: orgTargets,
            val: getCheckVal(orgTargets),
            isExclude: true
          }
        ]
      }
    ];

    // SCHRITT 2: Genauer — Verlauf (F32 vs F33), Funktionsniveau, Psychotische Symptome, Somatisches Syndrom (.x1), Remission (F33.4)
    var recTargets = [
      { code: "F33.0", key: "f330_rec:r2" },
      { code: "F33.1", key: "f331_rec:r2" },
      { code: "F33.2", key: "f332_rec:r2" },
      { code: "F33.3", key: "f333_psych:p2" }
    ];
    var recVal = getCheckVal(recTargets);

    var psychItems = [];
    var refF323 = byCode["F32.3"];
    var refPsychGrp = refF323 && refF323.groups.find(function (g) { return g.id === "f323_psych"; });
    if (refPsychGrp) {
      for (var pi = 0; pi < refPsychGrp.items.length; pi++) {
        var pit = refPsychGrp.items[pi];
        var pTargets = [{ code: "F32.3", key: "f323_psych:" + pit.id }];
        psychItems.push({
          id: "dep_psych_" + pit.id,
          text: pit.text,
          targets: pTargets,
          val: getCheckVal(pTargets),
          specialAction: "dep_psych_item"
        });
      }
    }
    var schizoExclTargets = [
      { code: "F32.3", key: "f323_excl:e1" },
      { code: "F33.3", key: "f333_excl:e2" }
    ];

    var somCodes = ["F32.0", "F32.1", "F32.2", "F33.0", "F33.1"];
    var somItems = [];
    var refSomGrp = refF320 && refF320.groups.find(function (g) { return g.id === "f320_som"; });
    if (refSomGrp) {
      for (var smi = 0; smi < refSomGrp.items.length; smi++) {
        var smit = refSomGrp.items[smi];
        var smTargets = [];
        for (var sci = 0; sci < somCodes.length; sci++) {
          smTargets.push({ code: somCodes[sci], key: groupIdFor(somCodes[sci], "som") + ":" + smit.id });
        }
        somItems.push({
          id: "dep_som_" + smit.id,
          text: smit.text,
          targets: smTargets,
          val: getCheckVal(smTargets),
          isOptional: true
        });
      }
    }
    var somYesCount = somItems.filter(function (x) { return x.val === "yes"; }).length;

    var step2Sections = [
      {
        id: "dep_s2_course",
        title: "Verlauf: Erstmalige Episode (F32) vs. Rezidivierend (F33)",
        note: "Bestimmt automatisch, ob F32 (einzelne Episode) oder F33 (rezidivierend) zutrifft.",
        infoTitle: "F32 vs. F33 · Depressive Episode vs. Rezidivierende depressive Störung",
        infoText: "Bei einer erstmaligen depressiven Episode ohne frühere Phasen wird F32 codiert. Besteht in der Vorgeschichte mindestens eine frühere depressive Episode (≥ 2 Wochen) mit mehrmonatigem freiem Intervall (ohne Manie/Hypomanie), gilt F33 (rezidivierend) bzw. F33.4 bei aktueller Remission.",
        items: [
          {
            id: "dep_prev_ep",
            text: "Mindestens eine frühere depressive Episode (≥ 2 Wochen), getrennt durch mehrere symptomfreie Monate?",
            targets: recTargets,
            val: recVal,
            specialAction: "dep_recurrent"
          },
          {
            id: "dep_remitted",
            text: "Aktuell remittiert: Frühere rezidivierende Episoden bekannt, aber gegenwärtig seit Monaten beschwerdefrei? (→ F33.4)",
            targets: [
              { code: "F33.4", key: "f334_core:c1" },
              { code: "F33.4", key: "f334_core:c2" }
            ],
            val: getCheckVal([{ code: "F33.4", key: "f334_core:c2" }]),
            specialAction: "dep_remitted"
          }
        ]
      },
      {
        id: "dep_s2_func",
        title: "Schweregrad der Alltagsbeeinträchtigung",
        note: "Differenziert das Funktionsniveau zwischen leichter, mittelgradiger und schwerer Episode.",
        infoTitle: "Schweregradeinteilung (F32.0 / F32.1 / F32.2 bzw. F33.0–F33.2)",
        infoText: "Leicht (.0): ≥ 2 Haupt- und ≥ 2 Zusatzsymptome, Alltag meist unter Mühe fortführbar. Mittelgradig (.1): ≥ 2 Haupt- und ≥ 4 Zusatzsymptome, erhebliche Schwierigkeiten im Alltag. Schwer (.2): alle 3 Haupt- und ≥ 4 Zusatzsymptome, Alltag/Beruf kaum noch möglich.",
        items: [
          {
            id: "dep_func_mild",
            text: "Leicht (F32.0/F33.0): Keines der Symptome extrem stark; Alltag und Beruf können (unter Mühe) fortgeführt werden",
            targets: [{ code: "F32.0", key: "f320_time:t2" }],
            val: getCheckVal([{ code: "F32.0", key: "f320_time:t2" }]),
            specialAction: "dep_func_level",
            funcLevel: "mild"
          },
          {
            id: "dep_func_mod",
            text: "Mittelgradig (F32.1/F33.1): Erhebliche Schwierigkeiten, soziale, häusliche und berufliche Aktivitäten fortzusetzen",
            targets: [{ code: "F32.1", key: "f321_time:t2" }],
            val: getCheckVal([{ code: "F32.1", key: "f321_time:t2" }]),
            specialAction: "dep_func_level",
            funcLevel: "mod"
          },
          {
            id: "dep_func_sev",
            text: "Schwer (F32.2/F33.2): Einige Symptome besonders schwer; Alltag/Beruf kaum oder gar nicht mehr möglich",
            targets: [{ code: "F32.2", key: "f322_time:t2" }],
            val: getCheckVal([{ code: "F32.2", key: "f322_time:t2" }]),
            specialAction: "dep_func_level",
            funcLevel: "sev"
          }
        ]
      },
      {
        id: "dep_s2_psych",
        title: "Psychotische Symptome / Depressiver Stupor (F32.3 / F33.3)",
        note: "Falls mind. 1 zutrifft → schwere Episode MIT psychotischen Symptomen (.3); sonst ohne (.2).",
        infoCode: "F32.3",
        items: psychItems.concat([
          {
            id: "dep_excl_schiz",
            text: "Ausschluss: Dominieren typische schizophrene Erstrangsymptome? (→ F25.1 Schizoaffektive Störung)",
            targets: schizoExclTargets,
            val: getCheckVal(schizoExclTargets),
            isExclude: true
          }
        ])
      },
      {
        id: "dep_s2_som",
        title: "Somatisches Syndrom (optional · " + somYesCount + "/8 · ab 4 → .x1)",
        note: "Gilt als 5.-Stellen-Zusatzcodierung (.x0 ohne / .x1 mit somatischem Syndrom).",
        infoTitle: "Somatisches Syndrom (.x0 vs. .x1)",
        infoText: "Melancholisch-vegetative Zusatzsymptome (z.B. Interessenverlust, Morgentief, Früherwachen ≥ 2 h vor der Zeit, Appetit-/Gewichtsverlust, Libidoverlust, psychomotorische Hemmung/Agitation). Ab 4 von 8 Merkmalen wird bei leichter/mittelgradiger Episode .x1 codiert.",
        collapsedByDefault: true,
        items: somItems
      }
    ];

    return {
      banner: severityHint,
      step1Sections: step1Sections,
      step2Sections: step2Sections
    };
  }

  // Universeller Explorations-Planer für ALLE anderen Familien (28 Multi-Familien + 31 Einzeldiagnosen)
  function buildAutoPlan(fam, members, sortedMemberResults, getCheckVal) {
    // Einzeldiagnose (1 Code): Schritt 1 = Kern-/Symptomkriterien, Schritt 2 = Ausschlüsse & optionale Gruppen
    if (!fam.isMulti) {
      var d = members[0];
      var s1 = [];
      var s2 = [];
      for (var gi = 0; gi < d.groups.length; gi++) {
        var g = d.groups[gi];
        var mappedItems = [];
        for (var ii = 0; ii < g.items.length; ii++) {
          var t = [{ code: d.code, key: g.id + ":" + g.items[ii].id }];
          mappedItems.push({
            id: g.id + "_" + g.items[ii].id,
            text: g.items[ii].text,
            targets: t,
            val: getCheckVal(t),
            isExclude: g.rule === "exclude",
            isOptional: g.rule === "optional"
          });
        }
        var secObj = {
          id: g.id,
          title: g.title,
          note: g.note || "",
          rule: g.rule,
          min: g.min,
          items: mappedItems
        };
        if (g.rule === "exclude" || g.rule === "optional") s2.push(secObj);
        else s1.push(secObj);
      }
      return {
        banner: "Geprüfte Kriterien werden direkt für " + d.code + " ausgewertet.",
        step1Sections: s1,
        step2Sections: s2
      };
    }

    // Multi-Unterform-Familie: Finde alle Kriterien, die in ≥ 2 Unterformen wortgleich vorkommen!
    var textOccurrences = {}; // normText -> { text, isExclude, isOptional, groupTitle, targets: [], codesSet: {} }
    var textOrder = [];
    for (var mi = 0; mi < members.length; mi++) {
      var md = members[mi];
      for (var mgi = 0; mgi < md.groups.length; mgi++) {
        var mg = md.groups[mgi];
        for (var mii = 0; mii < mg.items.length; mii++) {
          var mit = mg.items[mii];
          var nk = (mg.rule === "exclude" ? "EX:" : mg.rule === "optional" ? "OP:" : "CR:") + normCritText(mit.text);
          if (!textOccurrences[nk]) {
            textOccurrences[nk] = {
              nk: nk,
              text: mit.text,
              isExclude: mg.rule === "exclude",
              isOptional: mg.rule === "optional",
              groupTitle: mg.title,
              groupRule: mg.rule,
              targets: [],
              codesSet: {}
            };
            textOrder.push(nk);
          }
          if (!textOccurrences[nk].codesSet[md.code]) {
            textOccurrences[nk].codesSet[md.code] = true;
          }
          textOccurrences[nk].targets.push({ code: md.code, key: mg.id + ":" + mit.id });
        }
      }
    }

    // Gemeinsame Kriterien (in ≥ 2 Unterformen) nach Schritt 1 heben!
    var sharedKeySet = {};
    var sharedCoreByGroup = {};
    var sharedCoreOrder = [];
    var sharedExclItems = [];

    for (var ti = 0; ti < textOrder.length; ti++) {
      var occ = textOccurrences[textOrder[ti]];
      var codeCount = Object.keys(occ.codesSet).length;
      if (codeCount >= 2 && !occ.isOptional) {
        sharedKeySet[occ.nk] = true;
        var rowObj = {
          id: "sh_" + ti,
          text: occ.text,
          targets: occ.targets,
          val: getCheckVal(occ.targets),
          isExclude: occ.isExclude,
          sharedCount: codeCount
        };
        if (occ.isExclude) {
          sharedExclItems.push(rowObj);
        } else {
          var gKey = occ.groupTitle.replace(/\s*\([^)]*\)\s*$/, "").trim() || "Allgemeine Kriterien";
          if (!sharedCoreByGroup[gKey]) {
            sharedCoreByGroup[gKey] = {
              id: "shgrp_" + sharedCoreOrder.length,
              title: occ.groupTitle,
              note: "Gemeinsames Grundkriterium — gilt synchron für " + codeCount + " Unterformen.",
              items: []
            };
            sharedCoreOrder.push(gKey);
          }
          sharedCoreByGroup[gKey].items.push(rowObj);
        }
      }
    }

    var step1Sections = [];
    for (var sg = 0; sg < sharedCoreOrder.length; sg++) {
      step1Sections.push(sharedCoreByGroup[sharedCoreOrder[sg]]);
    }
    if (sharedExclItems.length) {
      step1Sections.push({
        id: "sh_excl",
        title: "Gemeinsame Ausschlusskriterien",
        note: "Werden auf alle betroffenen Unterformen synchron angewendet.",
        items: sharedExclItems
      });
    }

    // Falls eine Familie KEINE wortgleichen gemeinsamen Kriterien hat (z.B. F90.0/F90.1, F40, F43, F45, F70-F73, F1x),
    // ziehe bei Familien mit einem Haupt-Kriterienblock (z.B. F90.0 ADHS) dessen Grundkriterien in Schritt 1,
    // ODER biete in Schritt 1 eine übersichtliche Eingangs-Auswahl der Kernkriterien jeder Unterform an!
    var step2Sections = [];
    var orderedDisorders = [];
    if (sortedMemberResults && sortedMemberResults.length) {
      for (var smi = 0; smi < sortedMemberResults.length; smi++) {
        orderedDisorders.push(sortedMemberResults[smi].item);
      }
    } else {
      orderedDisorders = members.slice();
    }

    if (step1Sections.length === 0 && fam.id === "fam_f90_adhs") {
      // ADHS: F90.0 Unaufmerksamkeit, Hyperaktivität, Impulsivität & Rahmenkriterien als Schritt 1;
      // F90.1 (Sozialverhalten-Komorbidität) & Ausschlüsse als Schritt 2!
      var adhs0 = members.find(function (m) { return m.code === "F90.0"; });
      var adhs1 = members.find(function (m) { return m.code === "F90.1"; });
      if (adhs0) {
        for (var ag = 0; ag < adhs0.groups.length; ag++) {
          var agObj = adhs0.groups[ag];
          var aRows = agObj.items.map(function (it) {
            var tgts = [{ code: "F90.0", key: agObj.id + ":" + it.id }];
            return { id: agObj.id + "_" + it.id, text: it.text, targets: tgts, val: getCheckVal(tgts), isExclude: agObj.rule === "exclude" };
          });
          var aSec = { id: agObj.id, title: agObj.title, note: agObj.note || "", items: aRows };
          if (agObj.rule === "exclude") step2Sections.push(aSec);
          else step1Sections.push(aSec);
        }
      }
      if (adhs1) {
        var f901Rows = adhs1.groups[0].items.map(function (it) {
          var tgts = [{ code: "F90.1", key: adhs1.groups[0].id + ":" + it.id }];
          return { id: "f901_" + it.id, text: it.text, targets: tgts, val: getCheckVal(tgts) };
        });
        step2Sections.unshift({
          id: "adhs_f901",
          title: "F90.1 · Abgrenzung: Zusätzliche Störung des Sozialverhaltens",
          note: "Wenn F90-Grundkriterien UND eine Störung des Sozialverhaltens (F91) erfüllt sind → F90.1 statt F90.0.",
          subtypeCode: "F90.1",
          items: f901Rows
        });
      }
      return {
        banner: "Prüfe zuerst die ADHS-Kerndomänen (Unaufmerksamkeit, Hyperaktivität, Impulsivität, Beginn < 6. LJ), danach die Abgrenzung zu F90.1.",
        step1Sections: step1Sections,
        step2Sections: step2Sections
      };
    }

    // Standard-Befüllung von Schritt 2 (alle unterform-spezifischen Kriterien)
    for (var od = 0; od < orderedDisorders.length; od++) {
      var subD = orderedDisorders[od];
      var specItems = [];
      for (var sg2 = 0; sg2 < subD.groups.length; sg2++) {
        var grp2 = subD.groups[sg2];
        for (var si2 = 0; si2 < grp2.items.length; si2++) {
          var item2 = grp2.items[si2];
          var nk2 = (grp2.rule === "exclude" ? "EX:" : grp2.rule === "optional" ? "OP:" : "CR:") + normCritText(item2.text);
          if (sharedKeySet[nk2]) continue;
          var t2 = [{ code: subD.code, key: grp2.id + ":" + item2.id }];
          specItems.push({
            id: subD.code + "_" + grp2.id + "_" + item2.id,
            text: item2.text,
            groupLabel: grp2.title,
            targets: t2,
            val: getCheckVal(t2),
            isExclude: grp2.rule === "exclude",
            isOptional: grp2.rule === "optional"
          });
        }
      }
      if (specItems.length) {
        step2Sections.push({
          id: "sub_" + subD.code.replace(/[^a-zA-Z0-9]/g, "_"),
          subtypeCode: subD.code,
          title: subD.code + " · " + subD.name,
          note: subD.duration ? "Zeitkriterium: " + subD.duration : "",
          items: specItems
        });
      }
    }

    // Falls Schritt 1 leer ist (alle Unterformen haben eigene distinkte Kriterien, z.B. F40 Phobien, F70–F73 IQ, F1x Substanz),
    // verschiebe die erste(n) Kernfrage(n) bzw. zeige die Unterformen direkt in Schritt 1 als Überblick + Differenzierung!
    if (step1Sections.length === 0) {
      // Ziehe jeweils die 1. Kern-Gruppe (ohne Ausschlüsse) in Schritt 1, und Ausschlüsse/Optionals in Schritt 2
      var s1Fallback = [];
      var s2Fallback = [];
      for (var fb = 0; fb < step2Sections.length; fb++) {
        var fSec = step2Sections[fb];
        var coreOnly = fSec.items.filter(function (x) { return !x.isExclude && !x.isOptional; });
        var restOnly = fSec.items.filter(function (x) { return x.isExclude || x.isOptional; });
        if (coreOnly.length) {
          s1Fallback.push({
            id: fSec.id + "_core",
            subtypeCode: fSec.subtypeCode,
            title: fSec.title,
            note: fSec.note,
            items: coreOnly
          });
        }
        if (restOnly.length) {
          s2Fallback.push({
            id: fSec.id + "_excl",
            subtypeCode: fSec.subtypeCode,
            title: fSec.title + " — Ausschlüsse & Zusatz",
            note: "",
            items: restOnly
          });
        }
      }
      step1Sections = s1Fallback;
      step2Sections = s2Fallback;
    }

    var sharedTotal = 0;
    for (var sc = 0; sc < step1Sections.length; sc++) sharedTotal += step1Sections[sc].items.length;

    return {
      banner:
        Object.keys(sharedKeySet).length > 0
          ? "Schritt 1 prüft die gemeinsamen Grundkriterien (" + sharedTotal + " Punkte) synchron für alle Unterformen; Schritt 2 differenziert die genaue Unterform."
          : "Prüfe die Kernsymptome der passenden Unterform(en) und anschliessend die Ausschlusskriterien für das genaue Gesamtergebnis.",
      step1Sections: step1Sections,
      step2Sections: step2Sections
    };
  }

  /* =====================================================================
   * ERGEBNIS- & DIAGNOSE-BEWERTUNG (Schritt 3)
   * Klassifiziert alle Unterformen in:
   *   1. fulfilled (Vollständig erfüllt — inkl. höchster Schweregrad zuerst)
   *   2. nearMiss  (Knapp verfehlt / fast erfüllt — mit exakter Angabe, was fehlt)
   *   3. open      (Noch offen / wenig geprüft)
   *   4. excluded  (Klar ausgeschlossen / Pflichtkriterien verfehlt — mit Grund)
   * ===================================================================== */
  function evaluateFamilyVerdict(fam, members, evaluateFn, peekEntryFn, composeCodeFn, composeNameFn) {
    var evaluated = [];

    for (var i = 0; i < members.length; i++) {
      var d = members[i];
      var ent = peekEntryFn(d.code);
      var ev = evaluateFn(d, ent);
      var checks = (ent && ent.checks) || {};

      // Berechne fehlende Kriterien & präzise Gründe
      var missingPoints = 0;
      var failedPoints = 0;
      var missingNotes = [];
      var excludedNotes = [];

      // OR-Gruppen berücksichtigen (z.B. F20 a-d ODER e-h)
      var orMemberIds = {};
      var orSets = d.orGroupSets || [];
      for (var os = 0; os < orSets.length; os++) {
        for (var osi = 0; osi < orSets[os].length; osi++) orMemberIds[orSets[os][osi]] = true;
      }

      for (var os2 = 0; os2 < orSets.length; os2++) {
        var orSum = ev.orSummaries[os2];
        if (!orSum) continue;
        if (orSum.failed) {
          failedPoints += 2;
          excludedNotes.push("Weder Grundkriterium (a–d) noch (e–h) erreichbar");
        } else if (!orSum.passed) {
          // Minimum der noch fehlenden Punkte über die OR-Gruppen
          var bestNeed = 99;
          var bestTitle = "";
          for (var oj = 0; oj < orSum.ids.length; oj++) {
            var og = ev.groupMap[orSum.ids[oj]];
            if (!og || og.status === "failed") continue;
            var need = Math.max(0, og.min - og.yes);
            if (need < bestNeed) {
              bestNeed = need;
              bestTitle = og.title;
            }
          }
          if (bestNeed < 99 && bestNeed > 0) {
            missingPoints += bestNeed;
            missingNotes.push("noch " + bestNeed + " Kriterium/Kriterien in «" + bestTitle.split("—")[0].trim() + "»");
          }
        }
      }

      for (var g = 0; g < ev.groups.length; g++) {
        var gr = ev.groups[g];
        if (gr.rule === "optional") continue;
        if (orMemberIds[gr.id]) continue;

        if (gr.rule === "exclude") {
          if (gr.status === "excluded") {
            failedPoints += 10;
            // Finde den konkreten ausgelösten Ausschlussgrund
            var origGrp = d.groups[g];
            var trigTexts = [];
            for (var ei = 0; ei < origGrp.items.length; ei++) {
              if (checks[origGrp.id + ":" + origGrp.items[ei].id] === "yes") {
                trigTexts.push(origGrp.items[ei].text);
              }
            }
            excludedNotes.push("Ausschluss aktiv: " + (trigTexts[0] || gr.title));
          }
        } else if (gr.rule === "all") {
          if (gr.no > 0) {
            failedPoints += gr.no;
            var origAll = d.groups[g];
            var noTexts = [];
            for (var ai = 0; ai < origAll.items.length; ai++) {
              if (checks[origAll.id + ":" + origAll.items[ai].id] === "no") {
                noTexts.push(origAll.items[ai].text);
              }
            }
            excludedNotes.push("Verneint (" + gr.no + "): " + (noTexts[0] || gr.title));
          } else if (gr.yes < gr.total) {
            var remAll = gr.total - gr.yes;
            missingPoints += remAll;
            missingNotes.push(remAll + " offen in «" + gr.title.replace(/\s*\([^)]*\)\s*$/, "") + "»");
          }
        } else if (gr.rule === "min") {
          var deficit = Math.max(0, gr.min - gr.yes);
          if (gr.status === "failed") {
            failedPoints += deficit;
            excludedNotes.push(
              gr.title.replace(/\s*\([^)]*\)\s*$/, "") + ": nur " + gr.yes + "/" + gr.min + " erreichbar (verfehlt)"
            );
          } else if (deficit > 0) {
            missingPoints += deficit;
            missingNotes.push(
              "fehlt noch " + deficit + " in «" + gr.title.replace(/\s*\([^)]*\)\s*$/, "") + "» (" + gr.yes + "/" + gr.min + ")"
            );
          }
        }
      }

      // Bucket-Klassifikation:
      // - fulfilled: ev.overall === "fulfilled"
      // - nearMiss:
      //     (a) Nicht ausgeschlossen, aber totalChecked > 0 und (missingPoints <= 2 ODER pct >= 55)
      //     (b) ODER knapp gescheitert (keine harte Ausschlussgruppe getriggert, sondern nur 1 Punkt an Schwelle verfehlt, z.B. 3/4 Zusatzsymptome!)
      // - excluded: harte Ausschlussgruppe getriggert ODER >1 Pflichtpunkt verfehlt
      // - open: kaum/nicht geprüft und nicht ausgeschlossen
      var bucket = "open";
      if (ev.overall === "fulfilled") {
        bucket = "fulfilled";
      } else if (ev.anyExclusionTriggered) {
        bucket = "excluded";
      } else if (ev.overall === "excluded") {
        // Knapp verfehlt (nur 1 Pflichtpunkt verfehlt & mind. 50% der restlichen Kriterien erfüllt!) vs. klar ausgeschlossen
        if (failedPoints <= 1 && ev.pct >= 50) {
          bucket = "nearMiss";
        } else {
          bucket = "excluded";
        }
      } else if (ev.totalChecked > 0 && (missingPoints <= 2 || ev.pct >= 50)) {
        bucket = "nearMiss";
      } else {
        bucket = "open";
      }

      evaluated.push({
        disorder: d,
        code: d.code,
        composedCode: composeCodeFn(d, ent),
        composedName: composeNameFn(d, ent),
        ev: ev,
        bucket: bucket,
        missingPoints: missingPoints,
        failedPoints: failedPoints,
        missingNotes: missingNotes,
        excludedNotes: excludedNotes,
        supersededBy: ""
      });
    }

    // Schweregrad-Hierarchie anwenden: Wenn in derselben Spur (z.B. F32.0 < F32.1 < F32.2 < F32.3
    // oder F33.0 < F33.1 < F33.2 < F33.3 oder F30.0 < F30.1 < F30.2) ein höherer Schweregrad erfüllt ist,
    // markiere niedrigere erfüllte Schweregrade sauber als «Überholt durch höheren Schweregrad».
    var tracks = [];
    if (fam.severityTracks) tracks = fam.severityTracks;
    else if (fam.severityOrder) tracks = [fam.severityOrder];

    var byEvalCode = {};
    for (var ec = 0; ec < evaluated.length; ec++) byEvalCode[evaluated[ec].code] = evaluated[ec];

    for (var tr = 0; tr < tracks.length; tr++) {
      var track = tracks[tr];
      var highestFulfilled = "";
      for (var ti = track.length - 1; ti >= 0; ti--) {
        var evObj = byEvalCode[track[ti]];
        if (evObj && evObj.bucket === "fulfilled") {
          if (!highestFulfilled) {
            highestFulfilled = evObj.composedCode;
          } else {
            evObj.supersededBy = highestFulfilled;
          }
        }
      }
    }

    var fulfilled = evaluated.filter(function (x) { return x.bucket === "fulfilled"; });
    // Primäre (nicht überholte) erfüllte Diagnosen zuerst, dann nach höchster Spezifität/Prozentzahl
    fulfilled.sort(function (a, b) {
      if (!!a.supersededBy !== !!b.supersededBy) return a.supersededBy ? 1 : -1;
      return b.ev.totalChecked - a.ev.totalChecked;
    });

    var nearMiss = evaluated.filter(function (x) { return x.bucket === "nearMiss"; });
    nearMiss.sort(function (a, b) {
      var aMiss = a.missingPoints + a.failedPoints;
      var bMiss = b.missingPoints + b.failedPoints;
      if (aMiss !== bMiss) return aMiss - bMiss;
      return b.ev.pct - a.ev.pct;
    });

    var open = evaluated.filter(function (x) { return x.bucket === "open"; });
    open.sort(function (a, b) { return b.ev.pct - a.ev.pct; });

    var excluded = evaluated.filter(function (x) { return x.bucket === "excluded"; });
    excluded.sort(function (a, b) {
      if (a.ev.anyExclusionTriggered !== b.ev.anyExclusionTriggered) {
        return a.ev.anyExclusionTriggered ? 1 : -1;
      }
      return b.ev.pct - a.ev.pct;
    });

    return {
      fulfilled: fulfilled,
      nearMiss: nearMiss,
      open: open,
      excluded: excluded,
      all: evaluated
    };
  }

  window.ICD10_FAMILY_EXPLORER = {
    FAMILY_DEFS: FAMILY_DEFS,
    buildFamilies: buildFamilies,
    rankFamilies: rankFamilies,
    buildDepressionPlan: buildDepressionPlan,
    buildAutoPlan: buildAutoPlan,
    evaluateFamilyVerdict: evaluateFamilyVerdict,
    normCritText: normCritText
  };
})();
