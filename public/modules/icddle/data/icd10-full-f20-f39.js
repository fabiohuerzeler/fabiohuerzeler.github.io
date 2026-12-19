/* ICD-10 Voll-Diagnostik (WHO Blue Book, Kapitel V(F)) — Blöcke F20–F29 & F30–F39 (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  window.ICD10_FULL_DATA.blocks.push(
    {
      id: "F20-F29",
      code: "F20–F29",
      name: "Schizophrenie, schizotype und wahnhafte Störungen",
      enName: "Schizophrenia, schizotypal and delusional disorders",
      color: "#7C3AED",
      bg: "#EDE9FE",
      summary: "Grundlegende Störungen von Denken und Wahrnehmung sowie inadäquater/verflachter Affekt bei klarem Bewusstsein."
    },
    {
      id: "F30-F39",
      code: "F30–F39",
      name: "Affektive Störungen",
      enName: "Mood [affective] disorders",
      color: "#2563EB",
      bg: "#DBEAFE",
      summary: "Grundstörung der Stimmung oder des Affekts (Depression oder Manie/Hypomanie), meist begleitet von verändertem Aktivitätsniveau."
    }
  );

  function f20CourseSpec() {
    return [
      {
        id: "f20_course",
        label: "5. Stelle · Verlauf (erst ab ≥ 1 Jahr Beobachtungszeit codieren)",
        options: [
          { suffix: "", label: "Ohne 5. Stelle (Verlauf < 1 Jahr)" },
          { suffix: "0", label: ".x0 · Kontinuierlich" },
          { suffix: "1", label: ".x1 · Episodisch, mit zunehmendem Residuum" },
          { suffix: "2", label: ".x2 · Episodisch, mit stabilem Residuum" },
          { suffix: "3", label: ".x3 · Episodisch, remittierend" },
          { suffix: "4", label: ".x4 · Unvollständige Remission" },
          { suffix: "5", label: ".x5 · Vollständige Remission" },
          { suffix: "8", label: ".x8 · Sonstiger Verlauf" },
          { suffix: "9", label: ".x9 · Verlauf unsicher / Beobachtungszeitraum zu kurz" }
        ]
      }
    ];
  }

  function f20BaseGroups(prefix) {
    return [
      {
        id: prefix + "_ad",
        title: "F20-Grundkriterien Gruppe (a)–(d) — mind. 1 eindeutig (ODER ≥ 2 aus e–h)",
        rule: "min",
        min: 1,
        note: "Ein einziges eindeutiges Symptom aus (a)–(d) erfüllt das Symptomkriterium der Schizophrenie (oder mind. 2 Symptome aus Gruppe e–h).",
        items: [
          { id: "a", text: "(a) Gedankenlautwerden, Gedankeneingebung, Gedankenentzug oder Gedankenausbreitung", hint: "Ich-Störungen / Erstrangsymptome" },
          { id: "b", text: "(b) Kontrollwahn, Beeinflussungswahn, Gefühl des Gemachten (bezogen auf Körperbewegungen, Gedanken, Tätigkeiten oder Empfindungen) oder Wahnwahrnehmungen" },
          { id: "c", text: "(c) Kommentierende oder dialogisierende Stimmen, die das Verhalten des Betroffenen laufend kommentieren oder miteinander über ihn sprechen, oder andere Stimmen aus einem Körperteil" },
          { id: "d", text: "(d) Anhaltender, kulturell unangemessener und völlig unrealistischer (bizarrer) Wahn (z.B. Wetter kontrollieren, Kontakt mit Ausserirdischen, übermenschliche Kräfte)" }
        ]
      },
      {
        id: prefix + "_eh",
        title: "F20-Grundkriterien Gruppe (e)–(h) — mind. 2 eindeutig (falls < 1 aus a–d)",
        rule: "min",
        min: 2,
        note: "Falls kein eindeutiges Symptom aus (a)–(d) vorliegt, müssen mind. 2 Symptome aus (e)–(h) bestehen.",
        items: [
          { id: "e", text: "(e) Anhaltende Halluzinationen jeder Sinnesmodalität, täglich über Wochen/Monate, begleitet von flüchtigen/halbgeformten Wahnideen oder anhaltenden überwertigen Ideen" },
          { id: "f", text: "(f) Gedankenabreissen oder Einschiebungen in den Gedankenfluss, was zu Zerfahrenheit, Danebenreden oder Neologismen führt" },
          { id: "g", text: "(g) Katatone Symptome wie Erregung, Haltungsstereotypien, wächserne Biegsamkeit (Flexibilitas cerea), Negativismus, Mutismus oder Stupor" },
          { id: "h", text: "(h) «Negative» Symptome wie auffällige Apathie, Sprachverarmung, verflachte oder inadäquate Affekte (nicht durch Depression oder Neuroleptika verursacht)" }
        ]
      },
      {
        id: prefix + "_time",
        title: "F20-Zeitkriterium (erforderlich)",
        rule: "all",
        items: [
          { id: "t1", text: "Die genannten Symptome bestanden eindeutig während der meisten Zeit einer psychotischen Episode von mindestens 1 Monat Dauer (oder zu irgendeiner Zeit während der meisten Tage)" }
        ]
      }
    ];
  }

  function f20ExclGroup(prefix) {
    return {
      id: prefix + "_excl",
      title: "F20-Ausschlusskriterien",
      rule: "exclude",
      items: [
        { id: "ex1", text: "Ausgeprägte depressive oder manische Symptome gingen den schizophrenen Symptomen eindeutig voraus (→ affektive Psychose / schizoaffektiv prüfen)" },
        { id: "ex2", text: "Manifeste Gehirnerkrankung (F06) oder Zustand von Substanzintoxikation/-entzug (F1x)" }
      ]
    };
  }

  function f23StressSpec() {
    return [
      {
        id: "f23_stress",
        label: "5. Stelle · Akute Belastung (innerhalb von 2 Wochen vor Beginn)",
        options: [
          { suffix: "", label: "Ohne 5. Stelle" },
          { suffix: "0", label: ".x0 · Ohne zugehörige akute Belastung" },
          { suffix: "1", label: ".x1 · Mit zugehöriger akuter Belastung" }
        ]
      }
    ];
  }

  function depMainGroup(prefix, minCount) {
    return {
      id: prefix + "_main",
      title: "Depressive Hauptsymptome (mind. " + minCount + " von 3 erforderlich)",
      rule: "min",
      min: minCount,
      note: "WHO ICD-10: Leicht/mittelgradig mind. 2 Hauptsymptome; schwer alle 3 Hauptsymptome.",
      items: [
        { id: "m1", text: "Depressive Stimmung in einem für die Betroffenen deutlich ungewöhnlichen Ausmass, die meiste Zeit des Tages, fast jeden Tag, im Wesentlichen unbeeinflusst von Umständen" },
        { id: "m2", text: "Interessenverlust oder Freudlosigkeit an Aktivitäten, die normalerweise angenehm waren (Anhedonie)" },
        { id: "m3", text: "Verminderter Antrieb oder gesteigerte Ermüdbarkeit (Energieverlust)" }
      ]
    };
  }

  function depAddGroup(prefix, minCount) {
    return {
      id: prefix + "_add",
      title: "Depressive Zusatzsymptome (mind. " + minCount + " von 7 erforderlich)",
      rule: "min",
      min: minCount,
      note: "Leicht ≥ 2 Zusatzsymptome (gesamt ≥ 4); mittelgradig ≥ 3–4 (gesamt ≥ 6); schwer ≥ 4 (gesamt ≥ 7–8).",
      items: [
        { id: "a1", text: "Verminderte Konzentration und Aufmerksamkeit" },
        { id: "a2", text: "Vermindertes Selbstwertgefühl und Selbstvertrauen" },
        { id: "a3", text: "Schuldgefühle und Gefühle von Wertlosigkeit (auch bei leichten Episoden)" },
        { id: "a4", text: "Negative und pessimistische Zukunftsperspektiven" },
        { id: "a5", text: "Suizidgedanken, erfolgte Selbstverletzung oder Suizidhandlungen" },
        { id: "a6", text: "Schlafstörungen jeder Art" },
        { id: "a7", text: "Verminderter Appetit (oder Gewichtsverlust)" }
      ]
    };
  }

  function somaticSyndromeGroup(prefix) {
    return {
      id: prefix + "_som",
      title: "Somatisches Syndrom (optional · ≥ 4 von 8 → 5. Stelle .x1 codieren)",
      rule: "optional",
      somaticThreshold: 4,
      note: "Bei mindestens 4 der folgenden 8 Merkmale liegt ein somatisches Syndrom vor (5. Stelle .x1). Bei schweren Episoden (F32.2/F33.2) gilt es praktisch immer als vorhanden.",
      items: [
        { id: "sm1", text: "Deutlicher Interessenverlust oder Verlust der Freude an normalerweise angenehmen Aktivitäten" },
        { id: "sm2", text: "Mangelnde Fähigkeit, auf eine freundliche Umgebung oder freudige Ereignisse emotional zu reagieren (Reagibilitätsverlust)" },
        { id: "sm3", text: "Frühmorgendliches Erwachen (2 Stunden oder mehr vor der gewohnten Zeit)" },
        { id: "sm4", text: "Morgentief (depressive Verstimmung morgens deutlich ausgeprägter)" },
        { id: "sm5", text: "Objektiver Befund einer ausgeprägten psychomotorischen Hemmung oder Agitiertheit (von anderen beobachtet)" },
        { id: "sm6", text: "Deutlicher Appetitverlust" },
        { id: "sm7", text: "Gewichtsverlust (≥ 5 % des Körpergewichts im vergangenen Monat)" },
        { id: "sm8", text: "Deutlicher Libidoverlust" }
      ]
    };
  }

  function somaticSpec() {
    return [
      {
        id: "som5",
        label: "5. Stelle · Somatisches Syndrom (≥ 4/8 Merkmale)",
        options: [
          { suffix: "", label: "Ohne 5. Stelle" },
          { suffix: "0", label: ".x0 · Ohne somatisches Syndrom" },
          { suffix: "1", label: ".x1 · Mit somatischem Syndrom (≥ 4/8)" }
        ]
      }
    ];
  }

  var F20_F39 = [
    /* ===================== F20–F29 ===================== */
    {
      code: "F20.0",
      block: "F20-F29",
      name: "Paranoide Schizophrenie",
      enName: "Paranoid schizophrenia",
      duration: "≥ 1 Monat (nahezu ständig)",
      summary: "Häufigste Schizophrenieform weltweit: geprägt von relativ stabilen, meist paranoiden Wahnvorstellungen, fast immer begleitet von (v.a. akustischen) Halluzinationen und Wahrnehmungsstörungen.",
      orGroupSets: [["f200_ad", "f200_eh"]],
      groups: f20BaseGroups("f200").concat([
        {
          id: "f200_sub",
          title: "Subtyp-Kriterien Paranoide Schizophrenie (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Wahnvorstellungen (Verfolgungs-, Beziehungs-, Abstammungs-, Sendungs-, Körperveränderungs- oder Eifersuchtswahn) und/oder Halluzinationen (kommentierende/befehlende Stimmen, Pfeifen/Brummen/Lachen, Geruchs-/Geschmacks- oder Körperhalluzinationen) stehen klar im Vordergrund" },
            { id: "s2", text: "Affektverflachung, katatone Symptome, Zerfahrenheit und Antriebsverlust sind NICHT dominierend (höchstens in leichter Form vorhanden)" }
          ]
        },
        f20ExclGroup("f200")
      ]),
      specifiers: f20CourseSpec(),
      includes: ["Paraphrene Schizophrenie"],
      excludes: ["Involutionsparanoia (F22.8)", "Paranoia (F22.0)"],
      dd: [
        { code: "F22.0", note: "Anhaltende wahnhafte Störung: keine anhaltenden akustischen Halluzinationen/Ich-Störungen." },
        { code: "F1x.5", note: "Substanzinduzierte psychotische Störung (z.B. Amphetamin-/Cannabispsychose)." },
        { code: "F25.0", note: "Schizoaffektive Störung: ausgeprägte affektive Episode gleichzeitig." }
      ],
      codingNotes: "Allgemeine F20-Kriterien (≥ 1 aus a–d ODER ≥ 2 aus e–h für ≥ 1 Monat) plus Dominanz von Wahn/Halluzinationen.",
      keywords: ["paranoide Schizophrenie", "Verfolgungswahn", "Stimmenhören", "Ich-Störungen", "Wahnwahrnehmung"]
    },
    {
      code: "F20.1",
      block: "F20-F29",
      name: "Hebephrene Schizophrenie",
      enName: "Hebephrenic schizophrenia",
      duration: "≥ 1 Monat (WHO empfiehlt 2–3 Monate kontinuierliche Beobachtung für sichere Subtyp-Diagnose)",
      onset: "Typischerweise Jugend- oder frühes Erwachsenenalter (15.–25. LJ)",
      summary: "Schizophrenieform mit im Vordergrund stehenden affektiven Veränderungen (flach, läppisch, unpassend), zerfahrenem Denken, unberechenbarem Verhalten und rascher Entwicklung von Negativsymptomatik.",
      orGroupSets: [["f201_ad", "f201_eh"]],
      groups: f20BaseGroups("f201").concat([
        {
          id: "f201_sub",
          title: "Subtyp-Kriterien Hebephrene Schizophrenie (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Ausgeprägte und anhaltende Affektverflachung oder inadäquater Affekt (Kichern, läppisches/selbstzufriedenes Lächeln, Grimassieren, Manierismen, Streiche, hypochondrische Klagen)" },
            { id: "s2", text: "Ausgeprägte formale Denkstörung (zerfahrene, weitschweifige, unzusammenhängende Sprache) und zielloses, unberechenbares Verhalten" },
            { id: "s3", text: "Wahnideen und Halluzinationen sind höchstens flüchtig und bruchstückhaft (nicht dominierend); typischer Beginn zwischen 15 und 25 Jahren" }
          ]
        },
        f20ExclGroup("f201")
      ]),
      specifiers: f20CourseSpec(),
      includes: ["Desorganisierte Schizophrenie", "Hebephrenie"],
      excludes: ["Paranoide Schizophrenie (F20.0)", "Schizophrenia simplex (F20.6)"],
      dd: [
        { code: "F20.0", note: "Paranoide Schizophrenie: systematisierter Wahn und Halluzinationen dominieren." },
        { code: "F30.1", note: "Manie: ansteckend gehobene Stimmung, kein bizarrer/verflachter Affekt." }
      ],
      codingNotes: "WHO empfiehlt 2–3 Monate kontinuierliche Beobachtung, um das charakteristische desorganisierte Verhalten sicher abzugrenzen.",
      keywords: ["Hebephrenie", "desorganisierte Schizophrenie", "läppischer Affekt", "Zerfahrenheit", "Manierismen"]
    },
    {
      code: "F20.2",
      block: "F20-F29",
      name: "Katatone Schizophrenie",
      enName: "Catatonic schizophrenia",
      duration: "≥ 1 Monat (katatones Verhalten mind. 2 Wochen im Vordergrund)",
      summary: "Schizophrenieform, die von ausgeprägten psychomotorischen Störungen geprägt ist, welche zwischen Extremen wie Stupor und Erregung oder Befehlsautomatismus und Negativismus wechseln können.",
      orGroupSets: [["f202_ad", "f202_eh"]],
      groups: f20BaseGroups("f202").concat([
        {
          id: "f202_sub",
          title: "Katatone Kernsymptome (mind. 1 über ≥ 2 Wochen im klinischen Bild dominierend)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "Stupor (ausgeprägte Verminderung der Reaktivität auf die Umgebung und spontaner Bewegungen) oder Mutismus" },
            { id: "s2", text: "Katatone Erregung (offensichtlich sinnlose, von äusseren Reizen unbeeinflusste motorische Aktivität)" },
            { id: "s3", text: "Haltungsstereotypien (freiwilliges Einnehmen und Beibehalten unangemessener oder bizarrer Körperhaltungen)" },
            { id: "s4", text: "Negativismus (offensichtlich unmotivierter Widerstand gegen alle Aufforderungen oder Bewegungsversuche bzw. Bewegung in Gegenrichtung)" },
            { id: "s5", text: "Rigor (Beibehalten einer starren Haltung gegen Bewegungsversuche)" },
            { id: "s6", text: "Wächserne Biegsamkeit (Flexibilitas cerea: Verharren der Gliedmassen in von aussen gegebenen Positionen)" },
            { id: "s7", text: "Andere Symptome wie Befehlsautomatismus und Perseveration von Wörtern/Sätzen" }
          ]
        },
        f20ExclGroup("f202")
      ]),
      specifiers: f20CourseSpec(),
      includes: ["Katatoner Stupor (schizophren)", "Schizophrene Katalepsie / Flexibilitas cerea"],
      excludes: ["Organische katatone Störung (F06.1)", "Dissoziativer Stupor (F44.2)"],
      dd: [
        { code: "F06.1", note: "Organische katatone Störung (z.B. Enzephalitis, Stoffwechselstörung, malignes neuroleptisches Syndrom)." },
        { code: "F32.3", note: "Schwere depressive Episode mit psychotischen/stuporösen Symptomen." }
      ],
      codingNotes: "Katatonie ist unspezifisch — immer sorgfältig Hirnerkrankungen, Stoffwechselstörungen und affektive Störungen ausschliessen!",
      keywords: ["katatone Schizophrenie", "Stupor", "Mutismus", "Flexibilitas cerea", "Negativismus", "Haltungsstereotypien"]
    },
    {
      code: "F20.3",
      block: "F20-F29",
      name: "Undifferenzierte Schizophrenie",
      enName: "Undifferentiated schizophrenia",
      duration: "≥ 1 Monat",
      summary: "Erfüllt die allgemeinen diagnostischen Kriterien einer Schizophrenie, passt aber zu keinem der Subtypen F20.0–F20.2 oder zeigt Merkmale mehrerer Subtypen ohne klare Dominanz.",
      orGroupSets: [["f203_ad", "f203_eh"]],
      groups: f20BaseGroups("f203").concat([
        {
          id: "f203_sub",
          title: "Subtyp-Abgrenzung (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Weder die Kriterien für paranoide (F20.0), hebephrene (F20.1) noch katatone (F20.2) Schizophrenie sind eindeutig vorherrschend (oder mehrere Subtyp-Merkmale sind gleich stark gemischt)" },
            { id: "s2", text: "Kriterien für schizophrenes Residuum (F20.5) oder postschizophrene Depression (F20.4) sind NICHT erfüllt" }
          ]
        },
        f20ExclGroup("f203")
      ]),
      specifiers: f20CourseSpec(),
      includes: ["Atypische Schizophrenie"],
      excludes: ["Postschizophrene Depression (F20.4)", "Schizophrenes Residuum (F20.5)"],
      dd: [
        { code: "F20.0", note: "Paranoide Schizophrenie, wenn Wahn/Halluzinationen klar dominieren." }
      ],
      codingNotes: "Nur verwenden, wenn nach Ausschöpfung der Kriterien keine Zuordnung zu F20.0–F20.2 möglich ist.",
      keywords: ["undifferenzierte Schizophrenie", "atypische Schizophrenie", "Mischbild"]
    },
    {
      code: "F20.4",
      block: "F20-F29",
      name: "Postschizophrene Depression",
      enName: "Post-schizophrenic depression",
      duration: "Depressive Episode ≥ 2 Wochen innerhalb von 12 Monaten nach schizophrener Episode",
      summary: "Länger anhaltende depressive Episode im Anschluss an eine schizophrene Erkrankung, während noch einige (meist negative oder abgeschwächte positive) schizophrene Symptome fortbestehen.",
      groups: [
        {
          id: "f204_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Innerhalb der letzten 12 Monate bestand eine Erkrankung, welche die allgemeinen Kriterien der Schizophrenie (F20) erfüllte" },
            { id: "c2", text: "Einige schizophrene Symptome (positiv oder negativ) sind weiterhin vorhanden, stehen aber nicht mehr im Vordergrund des klinischen Bildes" },
            { id: "c3", text: "Die depressiven Symptome sind ausgeprägt und belastend, erfüllen mindestens die Kriterien einer depressiven Episode (F32) und dauern mindestens 2 Wochen an" }
          ]
        },
        {
          id: "f204_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Keinerlei schizophrene Symptome mehr vorhanden (→ F32 Depressive Episode codieren)" },
            { id: "e2", text: "Floride schizophrene Symptome noch voll ausgeprägt (→ jeweiligen F20.0–.3 Subtyp belassen)" }
          ]
        }
      ],
      specifiers: f20CourseSpec(),
      includes: ["Depressive Episode im Anschluss an schizophrene Psychose"],
      excludes: ["Depressive Episode ohne schizophrene Restsymptome (F32)"],
      dd: [
        { code: "F32.1", note: "Depressive Episode: wenn keinerlei schizophrene Symptome mehr vorliegen." },
        { code: "F25.1", note: "Schizoaffektive Störung, depressiver Typ: floride schizophrene und depressive Symptome gleichzeitig." }
      ],
      codingNotes: "Erhöhtes Suizidrisiko beachten! Abgrenzung von neuroleptikainduzierter Akinesie/Dysphorie wichtig.",
      keywords: ["postschizophrene Depression", "Schizophrenie", "Depression", "Suizidrisiko"]
    },
    {
      code: "F20.5",
      block: "F20-F29",
      name: "Schizophrenes Residuum",
      enName: "Residual schizophrenia",
      duration: "≥ 1 Jahr anhaltende Negativsymptomatik nach früherer psychotischer Episode",
      summary: "Chronisches Stadium im Verlauf einer Schizophrenie mit langdauernden, wenn auch nicht zwingend irreversiblen «negativen» Symptomen nach mindestens einer eindeutigen psychotischen Episode in der Vorgeschichte.",
      groups: [
        {
          id: "f205_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte «negative» schizophrene Symptome: psychomotorische Verlangsamung, verminderte Aktivität, Affektverflachung, Passivität und Initiativemangel, Verarmung von Sprachmenge/-inhalt, geringe nonverbale Kommunikation (Mimik, Blickkontakt, Stimmmodulation), Vernachlässigung der Körperpflege und verminderte soziale Leistungsfähigkeit" },
            { id: "c2", text: "Mindestens eine eindeutige psychotische Episode in der Vorgeschichte, welche die diagnostischen Kriterien einer Schizophrenie (F20) erfüllte" },
            { id: "c3", text: "Zeitraum von mindestens 1 Jahr, in dem Intensität und Häufigkeit florider Symptome (Wahn, Halluzinationen) minimal oder deutlich zurückgegangen waren und das negative Syndrom vorherrschte" },
            { id: "c4", text: "Fehlen einer Demenz oder anderen organischen Hirnerkrankung sowie Fehlen einer chronischen Depression oder reinen Hospitalismus-Folge, welche die Negativsymptomatik erklären würde" }
          ]
        }
      ],
      specifiers: f20CourseSpec(),
      includes: ["Chronische undifferenzierte Schizophrenie", "Restzustand (schizophren)"],
      excludes: ["Schizophrenia simplex (F20.6 — nie eine floride Episode!)"],
      dd: [
        { code: "F20.6", note: "Schizophrenia simplex: schleichende Negativsymptomatik OHNE jemals vorausgegangene floride Psychose." },
        { code: "F32.1", note: "Chronische Depression." }
      ],
      codingNotes: "Unbedingt Vorgeschichte auf eine frühere floride F20-Episode prüfen (sonst F20.6).",
      keywords: ["Residuum", "Negativsymptomatik", "Affektverflachung", "Antriebsarmut", "chronische Schizophrenie"]
    },
    {
      code: "F20.6",
      block: "F20-F29",
      name: "Schizophrenia simplex",
      enName: "Simple schizophrenia",
      duration: "≥ 1 Jahr schleichende Verschlechterung",
      summary: "Seltene Störung mit schleichender, aber fortschreitender Entwicklung von merkwürdigem Verhalten, Unfähigkeit zur Bewältigung gesellschaftlicher Anforderungen und Leistungsabfall — OHNE Wahn oder Halluzinationen.",
      groups: [
        {
          id: "f206_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Langsame, fortschreitende Entwicklung der charakteristischen «negativen» Symptome eines schizophrenen Residuums (Affektverflachung, Antriebsverlust, Sprachverarmung, sozialer Rückzug) über mindestens 1 Jahr" },
            { id: "c2", text: "Deutlicher Verlust der sozialen, beruflichen oder schulischen Leistungsfähigkeit (häufig zielloses Herumtreiben, Rückzug, Selbstbezogenheit)" },
            { id: "c3", text: "KEINE Vorgeschichte von Halluzinationen, Wahnideen oder anderen Manifestationen einer früheren floriden psychotischen Episode" }
          ]
        },
        {
          id: "f206_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Frühere floride psychotische Episode (→ F20.5 Schizophrenes Residuum)" },
            { id: "e2", text: "Demenz oder andere organische Hirnerkrankung" }
          ]
        }
      ],
      specifiers: f20CourseSpec(),
      includes: ["Einfache Schizophrenie"],
      excludes: ["Schizophrenes Residuum (F20.5)", "Schizoide Persönlichkeitsstörung (F60.1)"],
      dd: [
        { code: "F20.5", note: "Residuum: frühere floride psychotische Episode liegt vor." },
        { code: "F60.1", note: "Schizoide Persönlichkeitsstörung: lebenslang stabiles Muster ohne progredienten Leistungsabfall." }
      ],
      codingNotes: "WHO warnt vor vorschneller Vergabe dieser Diagnose, da sie zuverlässig schwer zu stellen ist.",
      keywords: ["Schizophrenia simplex", "Negativsymptomatik", "Leistungsknick", "ohne Wahn"]
    },
    {
      code: "F21",
      block: "F20-F29",
      name: "Schizotype Störung",
      enName: "Schizotypal disorder",
      duration: "≥ 2 Jahre (kontinuierlich oder episodisch)",
      summary: "Störung mit exzentrischem Verhalten sowie Anomalien des Denkens und der Stimmung, die schizophren wirken, obwohl zu keinem Zeitpunkt eindeutige schizophrene Kernsymptome aufgetreten sind.",
      groups: [
        {
          id: "f21_sym",
          title: "Typische Merkmale (mind. 3–4 von 9 über ≥ 2 Jahre erforderlich)",
          rule: "min",
          min: 4,
          note: "WHO verlangt 3 oder 4 der folgenden Merkmale kontinuierlich oder episodisch über mindestens 2 Jahre.",
          items: [
            { id: "a", text: "(a) Inadäquater oder eingeschränkter Affekt; Person wirkt kalt und unnahbar" },
            { id: "b", text: "(b) Seltsames, exzentrisches oder eigentümliches Verhalten oder Erscheinungsbild" },
            { id: "c", text: "(c) Wenige soziale Bezüge und Tendenz zu sozialem Rückzug" },
            { id: "d", text: "(d) Sonderbare Ansichten oder magisches Denken, das das Verhalten beeinflusst und nicht mit subkulturellen Normen vereinbar ist" },
            { id: "e", text: "(e) Misstrauen oder paranoide Vorstellungen" },
            { id: "f", text: "(f) Zwanghaftes Grübeln ohne inneren Widerstand, oft mit dysmorphophoben, sexuellen oder aggressiven Inhalten" },
            { id: "g", text: "(g) Ungewöhnliche Wahrnehmungserlebnisse inkl. somatosensorischer (körperlicher) oder anderer Illusionen, Depersonalisation oder Derealisation" },
            { id: "h", text: "(h) Vages, umständliches, metaphorisches, übergenaues oder stereotypes Denken (seltsame Sprache ohne ausgeprägte Zerfahrenheit)" },
            { id: "i", text: "(i) Gelegentliche vorübergehende quasi-psychotische Episoden mit intensiven Illusionen, akustischen/anderen Halluzinationen und wahnähnlichen Ideen (meist ohne äusseren Anlass)" }
          ]
        },
        {
          id: "f21_time",
          title: "Verlaufskriterium (erforderlich)",
          rule: "all",
          items: [
            { id: "t1", text: "Dauer mindestens 2 Jahre (kontinuierlich oder episodisch) mit chronischem, leicht fluktuierendem Verlauf" }
          ]
        },
        {
          id: "f21_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Zu irgendeinem Zeitpunkt wurden die Kriterien einer Schizophrenie (F20) vollständig erfüllt" },
            { id: "e2", text: "Asperger-Syndrom (F84.5) oder schizoide Persönlichkeitsstörung (F60.1) erklärt das Bild besser" }
          ]
        }
      ],
      includes: ["Latente Schizophrenie", "Pseudoneurotische / pseudopsychopathische Schizophrenie", "Schizotype Persönlichkeitsstörung (DSM)"],
      excludes: ["Asperger-Syndrom (F84.5)", "Schizoide Persönlichkeitsstörung (F60.1)"],
      dd: [
        { code: "F20.6", note: "Schizophrenia simplex: progredienter Verlust der Leistungsfähigkeit." },
        { code: "F60.1", note: "Schizoide Persönlichkeitsstörung: fehlendes magisches Denken, keine ungewöhnlichen Wahrnehmungen." }
      ],
      codingNotes: "In ICD-10 unter F20–F29 klassifiziert (nicht unter F60 Persönlichkeitsstörungen). Häufiger bei Verwandten Schizophrener.",
      keywords: ["schizotyp", "magisches Denken", "Exzentrik", "Quasi-Psychose", "2 Jahre"]
    },
    {
      code: "F22.0",
      block: "F20-F29",
      name: "Wahnhafte Störung (Anhaltende wahnhafte Störung)",
      enName: "Delusional disorder",
      duration: "≥ 3 Monate",
      summary: "Entwicklung eines einzelnen Wahns oder einer Gruppe zusammenhängender Wahnideen, die meist lange, manchmal lebenslang anhalten, ohne anhaltende Halluzinationen oder schizophrene Persönlichkeitsveränderung.",
      groups: [
        {
          id: "f220_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ein einzelner Wahn oder eine Gruppe aufeinander bezogener Wahnideen (z.B. Verfolgungs-, Grössen-, Hypochondrie-, Eifersuchts-, Liebes- oder Querulantenwahn) bildet das auffälligste oder einzige klinische Merkmal" },
            { id: "c2", text: "Wahn besteht seit mindestens 3 Monaten und ist eindeutig persönlich (nicht kulturell/subkulturell geteilt)" },
            { id: "c3", text: "Abgesehen von den direkt mit dem Wahn verbundenen Handlungen/Einstellungen bleiben Affekt, Sprache und Verhalten weitgehend normal" }
          ]
        },
        {
          id: "f220_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Eindeutige und anhaltende akustische Halluzinationen (Stimmen), schizophrene Erstrangsymptome (Gedankenbeeinflussung, Kontrollwahn) oder ausgeprägte Affektverflachung" },
            { id: "e2", text: "Nachweis einer Hirnerkrankung (F06.2) oder Substanzursache (F1x.5)" },
            { id: "e3", text: "Wahn tritt ausschliesslich im Rahmen einer depressiven oder manischen Episode auf (F30–F33)" }
          ]
        }
      ],
      includes: ["Paranoia", "Paranoide Psychose", "Paranoider Zustand", "Spätparaphrenie", "Sensitiver Beziehungswahn"],
      excludes: ["Paranoide Persönlichkeitsstörung (F60.0)", "Paranoide Schizophrenie (F20.0)", "Psychogene paranoide Psychose (F23.3)"],
      dd: [
        { code: "F20.0", note: "Paranoide Schizophrenie: Stimmenhören, Ich-Störungen, bizarrer Wahn." },
        { code: "F60.0", note: "Paranoide Persönlichkeitsstörung: tiefgreifendes Misstrauen, aber kein fixierter Wahn." },
        { code: "F45.2", note: "Hypochondrische Störung: keine unkorrigierbare wahnhafte Überzeugung." }
      ],
      codingNotes: "Gelegentliche oder vorübergehende akustische Halluzinationen (v.a. bei älteren Patient:innen) schliessen F22.0 nicht aus, sofern sie nicht typisch schizophren sind und nur einen kleinen Teil des Bildes ausmachen.",
      keywords: ["wahnhafte Störung", "Paranoia", "Eifersuchtswahn", "Verfolgungswahn", "Liebeswahn", "3 Monate"]
    },
    {
      code: "F22.8",
      block: "F20-F29",
      name: "Sonstige anhaltende wahnhafte Störungen",
      enName: "Other persistent delusional disorders",
      duration: "≥ 3 Monate (oder nicht F22.0 entsprechend)",
      summary: "Restkategorie für anhaltende wahnhafte Störungen, die F22.0 nicht voll erfüllen — z.B. Wahn begleitet von anhaltenden halluzinatorischen Stimmen oder schizophrenen Symptomen, die nicht für F20 reichen.",
      groups: [
        {
          id: "f228_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Anhaltender Wahn (z.B. wahnhafte Dysmorphophobie, Involutionsparanoia, Querulantenwahn) über ≥ 3 Monate oder mit atypischen Begleitsymptomen" },
            { id: "c2", text: "Erfüllt weder die Kriterien für F22.0 noch für Schizophrenie (F20)" }
          ]
        }
      ],
      includes: ["Wahnhafte Dysmorphophobie", "Involutionsparanoia", "Querulantenwahn"],
      excludes: ["Wahnhafte Störung (F22.0)", "Schizophrenie (F20)"],
      dd: [
        { code: "F22.0", note: "Typische wahnhafte Störung ohne anhaltende Halluzinationen." }
      ],
      codingNotes: "Wahn von < 3 Monaten Dauer vorläufig unter F23 codieren.",
      keywords: ["Dysmorphophobie wahnhaft", "Querulantenwahn", "Involutionsparanoia", "F22.8"]
    },
    {
      code: "F23.0",
      block: "F20-F29",
      name: "Akute polymorphe psychotische Störung ohne Symptome einer Schizophrenie",
      enName: "Acute polymorphic psychotic disorder without symptoms of schizophrenia",
      duration: "Akuter Beginn (≤ 2 Wochen); vollständige Remission innerhalb von ≤ 3 Monaten",
      summary: "Akute psychotische Störung mit rasch wechselnden, vielgestaltigen Halluzinationen, Wahnideen und Wahrnehmungsstörungen sowie starker emotionaler Aufgewühltheit — ohne typische schizophrene Symptome.",
      groups: [
        {
          id: "f230_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Akuter Beginn: Übergang von einem nicht-psychotischen zu einem klar psychotischen Zustand innerhalb von 2 Wochen oder weniger (oft abrupt innerhalb von ≤ 48 Stunden)" },
            { id: "c2", text: "Mehrere Arten von Halluzinationen oder Wahnideen, die sich in Art und Intensität von Tag zu Tag oder sogar innerhalb desselben Tages verändern" },
            { id: "c3", text: "Ähnlich rasch wechselnder emotionaler Zustand (Ekstase, intensive Angst, Reizbarkeit, Ratlosigkeit)" },
            { id: "c4", text: "Keine ausreichenden Symptome für die Diagnose einer Schizophrenie (F20), einer manischen (F30) oder einer depressiven Episode (F32)" },
            { id: "c5", text: "Dauer überschreitet 3 Monate NICHT (meist Tage bis wenige Wochen mit vollständiger Remission)" }
          ]
        },
        {
          id: "f230_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Organische Hirnerkrankung (F06) oder Substanzintoxikation/-entzug (F1x)" },
            { id: "e2", text: "Persistenz der Symptome > 3 Monate (→ Diagnose ändern, z.B. F22/F28)" }
          ]
        }
      ],
      specifiers: f23StressSpec(),
      includes: ["Bouffée délirante ohne schizophrene Symptome", "Zykloide Psychose ohne schizophrene Symptome"],
      excludes: ["Akute polymorphe psychotische Störung mit Symptomen einer Schizophrenie (F23.1)"],
      dd: [
        { code: "F23.1", note: "Mit Symptomen einer Schizophrenie (dann max. 1 Monat Dauer!)." },
        { code: "F05.0", note: "Delir: Bewusstseinstrübung und organische Ursache." }
      ],
      codingNotes: "5. Stelle (.00 ohne / .01 mit akuter Belastung innerhalb von 2 Wochen vor Beginn) angeben.",
      keywords: ["Bouffée délirante", "zykloide Psychose", "akute polymorphe Psychose", "rasch wechselnd", "3 Monate"]
    },
    {
      code: "F23.1",
      block: "F20-F29",
      name: "Akute polymorphe psychotische Störung mit Symptomen einer Schizophrenie",
      enName: "Acute polymorphic psychotic disorder with symptoms of schizophrenia",
      duration: "Akuter Beginn (≤ 2 Wochen); Dauer der schizophrenen Symptome < 1 Monat",
      summary: "Wie F23.0 (akutes, polymorph wechselndes psychotisches Bild), jedoch liegen zusätzlich über die meiste Zeit typische Symptome einer Schizophrenie vor — Gesamtdauer unter 1 Monat.",
      groups: [
        {
          id: "f231_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Akuter Beginn (≤ 2 Wochen) mit polymorph wechselnden Halluzinationen, Wahnideen und emotionaler Labilität (wie F23.0)" },
            { id: "c2", text: "Zusätzlich sind typische Symptome einer Schizophrenie (F20 a–h) während der meisten Zeit seit Beginn vorhanden" },
            { id: "c3", text: "Dauer der schizophrenen Symptome ist KÜRZER als 1 Monat (bei Persistenz ≥ 1 Monat → Umcodierung in F20!)" }
          ]
        },
        {
          id: "f231_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Organische Ursache (F06) oder Substanzintoxikation/-entzug (F1x)" },
            { id: "e2", text: "Schizophrene Symptome dauern ≥ 1 Monat an (→ F20 Schizophrenie)" }
          ]
        }
      ],
      specifiers: f23StressSpec(),
      includes: ["Bouffée délirante mit schizophrenen Symptomen", "Zykloide Psychose mit schizophrenen Symptomen"],
      excludes: ["Schizophrenie (F20 — ab ≥ 1 Monat)"],
      dd: [
        { code: "F20.0", note: "Schizophrenie: sobald Symptome ≥ 1 Monat anhalten." },
        { code: "F23.2", note: "Akute schizophreniforme psychotische Störung: stabiles (nicht polymorph wechselndes) Bild < 1 Monat." }
      ],
      codingNotes: "Entscheidendes Zeitkriterium: < 1 Monat. Bei längerem Anhalten zwingend zu F20 wechseln.",
      keywords: ["akute polymorphe Psychose", "schizophrene Symptome", "< 1 Monat", "Bouffée délirante"]
    },
    {
      code: "F23.2",
      block: "F20-F29",
      name: "Akute schizophreniforme psychotische Störung",
      enName: "Acute schizophrenia-like psychotic disorder",
      duration: "Akuter Beginn (≤ 2 Wochen); Gesamtdauer < 1 Monat",
      summary: "Akute psychotische Störung mit vergleichsweise stabilen schizophrenen Symptomen (erfüllen die Symptomkriterien von F20), jedoch mit einer Dauer von weniger als 1 Monat.",
      groups: [
        {
          id: "f232_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Akuter Beginn der psychotischen Symptome (≤ 2 Wochen)" },
            { id: "c2", text: "Symptome erfüllen während der meisten Zeit die Symptomkriterien einer Schizophrenie (F20 a–d oder e–h)" },
            { id: "c3", text: "Kriterien für akute polymorphe psychotische Störung (rasch wechselndes klinisches Bild) sind NICHT erfüllt" },
            { id: "c4", text: "Gesamtdauer der Störung beträgt weniger als 1 Monat" }
          ]
        },
        {
          id: "f232_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Dauer ≥ 1 Monat (→ F20 Schizophrenie)" },
            { id: "e2", text: "Organische Ursache (F06) oder Substanzintoxikation (F1x)" }
          ]
        }
      ],
      specifiers: f23StressSpec(),
      includes: ["Akute (undifferenzierte) Schizophrenie < 1 Monat", "Kurze schizophreniforme Störung", "Oneirophrenie"],
      excludes: ["Schizophrenie (F20)", "Organische wahnhafte Störung (F06.2)"],
      dd: [
        { code: "F20.0", note: "Schizophrenie: ab 1 Monat Dauer." },
        { code: "F23.1", note: "Polymorph rasch wechselndes Bild mit schizophrenen Symptomen." }
      ],
      codingNotes: "Bei Fortbestehen über 1 Monat hinaus in F20 umcodieren.",
      keywords: ["schizophreniform", "akute Psychose", "< 1 Monat", "F23.2"]
    },
    {
      code: "F23.3",
      block: "F20-F29",
      name: "Sonstige akute vorwiegend wahnhafte psychotische Störungen",
      enName: "Other acute predominantly delusional psychotic disorders",
      duration: "Akuter Beginn (≤ 2 Wochen); Dauer < 3 Monate",
      summary: "Akute psychotische Störung mit vergleichsweise stabilen Wahnideen oder Halluzinationen, die aber weder die Kriterien einer Schizophrenie noch einer polymorphen Psychose erfüllen.",
      groups: [
        {
          id: "f233_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Akuter Beginn (≤ 2 Wochen)" },
            { id: "c2", text: "Relativ stabile Wahnideen und/oder Halluzinationen (oft Verfolgungs- oder Beziehungswahn; Halluzinationen meist akustisch) bilden die Hauptmerkmale" },
            { id: "c3", text: "Weder die Kriterien einer Schizophrenie (F20) noch einer polymorphen Psychose (F23.0) sind erfüllt" },
            { id: "c4", text: "Dauer unter 3 Monaten (bei Persistenz ≥ 3 Monate → F22.0 Wahnhafte Störung!)" }
          ]
        },
        {
          id: "f233_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Organische Ursache (F06) oder Substanzursache (F1x)" }
          ]
        }
      ],
      specifiers: f23StressSpec(),
      includes: ["Paranoide Reaktion", "Psychogene paranoide Psychose"],
      excludes: ["Anhaltende wahnhafte Störung (F22.0 — ab ≥ 3 Monaten)"],
      dd: [
        { code: "F22.0", note: "Anhaltende wahnhafte Störung: Dauer ≥ 3 Monate." }
      ],
      codingNotes: "Dauern die Wahnideen ≥ 3 Monate an, Diagnose in F22.0 ändern.",
      keywords: ["paranoide Reaktion", "akute wahnhafte Psychose", "< 3 Monate"]
    },
    {
      code: "F24",
      block: "F20-F29",
      name: "Induzierte wahnhafte Störung",
      enName: "Induced delusional disorder",
      duration: "Anhaltend, meist Besserung nach Trennung",
      summary: "Seltene wahnhafte Störung, die von zwei oder mehr Personen mit enger emotionaler Bindung geteilt wird; nur eine Person leidet an einer echten psychotischen Störung, bei der anderen sind die Wahnideen induziert (Folie à deux).",
      groups: [
        {
          id: "f24_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Zwei oder mehr Personen teilen denselben Wahn oder dasselbe Wahnsystem und bestärken sich gegenseitig in ihrer Überzeugung" },
            { id: "c2", text: "Ungewöhnlich enge emotionale Beziehung zwischen den Beteiligten (oft sozial isoliert)" },
            { id: "c3", text: "Zeitlicher oder kontextueller Nachweis, dass der Wahn bei der passiven Person durch Kontakt mit dem aktiv erkrankten Partner induziert wurde (und bei Trennung meist nachlässt)" }
          ]
        }
      ],
      includes: ["Folie à deux", "Induzierte paranoide oder psychotische Störung", "Symbiotische Psychose"],
      excludes: ["Gemeinsamer Wahn bei unabhängig erkrankten psychotischen Partnern"],
      dd: [
        { code: "F22.0", note: "Eigenständige anhaltende wahnhafte Störung ohne induzierenden Primärpartner." }
      ],
      codingNotes: "Der primär erkrankte Partner erhält seine eigene Psychose-Diagnose (z.B. F20.0 oder F22.0); der induzierte Partner erhält F24.",
      keywords: ["Folie à deux", "induzierter Wahn", "symbiotische Psychose"]
    },
    {
      code: "F25.0",
      block: "F20-F29",
      name: "Schizoaffektive Störung, gegenwärtig manisch",
      enName: "Schizoaffective disorder, manic type",
      duration: "Beide Symptomgruppen ausgeprägt und gleichzeitig während derselben Episode (mind. einige Tage bis Wochen)",
      summary: "Episodische Störung, bei der sowohl ausgeprägte schizophrene als auch ausgeprägte manische Symptome gleichzeitig innerhalb derselben Krankheitsphase auftreten.",
      groups: [
        {
          id: "f250_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte manische Stimmung (gehoben, expansiv oder stark gereizt/erregt) mit typischen manischen Begleitsymptomen (gesteigerte Aktivität, Grössenideen, Rededrang, vermindertes Schlafbedürfnis, Enthemmung)" },
            { id: "c2", text: "Mindestens 1, besser 2 typisch schizophrene Symptome (Gedankenlautwerden/-eingebung/-ausbreitung, Kontroll-/Beeinflussungswahn, kommentierende/dialogisierende Stimmen, bizarrer Wahn — nicht bloss stimmungskongruente Grössenideen!)" },
            { id: "c3", text: "Sowohl die affektiven als auch die schizophrenen Symptome sind ausgeprägt und bestehen GLEICHZEITIG oder innerhalb weniger Tage nacheinander in derselben Krankheitsphase" }
          ]
        },
        {
          id: "f250_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Stimmungskongruente Grössenideen/Halluzinationen allein im Rahmen einer psychotischen Manie (→ F30.2)" },
            { id: "e2", text: "Schizophrene und affektive Symptome treten nur in zeitlich völlig getrennten Episoden auf" },
            { id: "e3", text: "Organische (F06) oder substanzbedingte Ursache (F1x)" }
          ]
        }
      ],
      includes: ["Schizoaffektive Psychose, manischer Typ", "Schizophreniforme Psychose, manischer Typ"],
      excludes: ["Manie mit psychotischen Symptomen (F30.2)", "Paranoide Schizophrenie (F20.0)"],
      dd: [
        { code: "F30.2", note: "Manie mit psychotischen Symptomen: psychotische Phänomene sind rein stimmungskongruent oder untergeordnet." },
        { code: "F20.0", note: "Schizophrenie: affektive Symptome sind kurz oder leicht im Vergleich zur Psychose." }
      ],
      codingNotes: "In der Regel günstige Prognose mit voller Remission der Episoden innerhalb weniger Wochen.",
      keywords: ["schizoaffektiv", "manisch", "gleichzeitig", "Psychose und Manie"]
    },
    {
      code: "F25.1",
      block: "F20-F29",
      name: "Schizoaffektive Störung, gegenwärtig depressiv",
      enName: "Schizoaffective disorder, depressive type",
      duration: "Gleichzeitiges Bestehen ausgeprägter depressiver und schizophrener Symptome (mind. 2 Wochen)",
      summary: "Episodische Störung, bei der sowohl ausgeprägte depressive als auch ausgeprägte schizophrene Symptome gleichzeitig während derselben Krankheitsphase vorliegen.",
      groups: [
        {
          id: "f251_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte depressive Stimmung, begleitet von mind. 2 charakteristischen depressiven Symptomen (z.B. Verlangsamung, Schlafstörung, Energieverlust, Appetit-/Gewichtsverlust, Interessenverlust, Konzentrationsstörung, Schuldgefühle, Hoffnungslosigkeit, Suizidgedanken)" },
            { id: "c2", text: "Mindestens 1, besser 2 typisch schizophrene Symptome (Gedankeneingebung/-entzug/-ausbreitung, Kontrollwahn, kommentierende/dialogisierende Stimmen, bizarrer/stimmungsinkongruenter Wahn) während derselben Episode" },
            { id: "c3", text: "Gleichzeitiges und ausgeprägtes Vorliegen beider Symptomgruppen in derselben Krankheitsphase" }
          ]
        },
        {
          id: "f251_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Postschizophrene Depression (F20.4 — Depression tritt erst NACH Abklingen der floriden Psychose auf)" },
            { id: "e2", text: "Schwere depressive Episode mit psychotischen Symptomen (F32.3 — z.B. reine Schuld-/Verarmungswahnideen)" },
            { id: "e3", text: "Organische (F06) oder substanzbedingte Ursache (F1x)" }
          ]
        }
      ],
      includes: ["Schizoaffektive Psychose, depressiver Typ"],
      excludes: ["Postschizophrene Depression (F20.4)", "Schwere depressive Episode mit psychotischen Symptomen (F32.3)"],
      dd: [
        { code: "F32.3", note: "Schwere Depression mit psychotischen Symptomen: vorwiegend synthym (Schuld-, Versündigungs-, Verarmungswahn)." },
        { code: "F20.4", note: "Postschizophrene Depression: floride Psychose bereits abgeklungen." }
      ],
      codingNotes: "Episoden dauern oft etwas länger als beim manischen Typ und haben ein gewisses Risiko für ein Residualsyndrom.",
      keywords: ["schizoaffektiv", "depressiv", "gleichzeitig", "Psychose und Depression"]
    },
    {
      code: "F25.2",
      block: "F20-F29",
      name: "Gemischte schizoaffektive Störung",
      enName: "Schizoaffective disorder, mixed type",
      duration: "Gleichzeitiges Bestehen schizophrener und gemischt bipolar-affektiver Symptome",
      summary: "Störung, bei der Symptome einer Schizophrenie gleichzeitig mit einer gemischten bipolaren affektiven Störung (F31.6) auftreten.",
      groups: [
        {
          id: "f252_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Typische schizophrene Symptome (wie F20)" },
            { id: "c2", text: "Gleichzeitig gemischte manische und depressive Symptome (oder rascher Wechsel innerhalb von Stunden/Tagen) wie bei F31.6" }
          ]
        }
      ],
      includes: ["Zyklische Schizophrenie", "Gemischte schizophrene und affektive Psychose"],
      excludes: ["Bipolare Störung, gemischte Episode (F31.6)"],
      dd: [
        { code: "F31.6", note: "Gemischte bipolare Episode ohne ausgeprägte schizophrene Kernsymptome." }
      ],
      codingNotes: "Bei nicht näher bezeichneten schizoaffektiven Störungen F25.8 oder F25.9 verwenden.",
      keywords: ["schizoaffektiv", "gemischt", "zyklische Schizophrenie"]
    },
    {
      code: "F28",
      block: "F20-F29",
      name: "Sonstige nichtorganische psychotische Störungen",
      enName: "Other nonorganic psychotic disorders",
      duration: "Variabel",
      summary: "Wahnhafte oder halluzinatorische Störungen, die weder die Kriterien für Schizophrenie (F20), anhaltende wahnhafte Störungen (F22), akute Psychosen (F23) noch affektive Psychosen erfüllen.",
      groups: [
        {
          id: "f28_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte psychotische Symptome (Wahn und/oder Halluzinationen) nichtorganischer Genese" },
            { id: "c2", text: "Kriterien für F20, F22, F23, F25 sowie F30.2/F32.3 sind nicht erfüllt (z.B. chronische halluzinatorische Psychose ohne Wahn/Schizophrenie)" }
          ]
        }
      ],
      includes: ["Chronische halluzinatorische Psychose"],
      excludes: ["Organische Halluzinose (F06.0)", "Schizophrenie (F20)"],
      dd: [
        { code: "F29", note: "Nicht näher bezeichnete nichtorganische Psychose (bei fehlender Information)." }
      ],
      codingNotes: "Für unzureichend dokumentierte nichtorganische Psychosen F29 verwenden.",
      keywords: ["chronische halluzinatorische Psychose", "sonstige Psychose", "F28"]
    },

    /* ===================== F30–F39 ===================== */
    {
      code: "F30.0",
      block: "F30-F39",
      name: "Hypomanie",
      enName: "Hypomania",
      duration: "Mindestens mehrere Tage anhaltend",
      summary: "Leichtere Ausprägung der Manie mit anhaltend leicht gehobener Stimmung, gesteigertem Antrieb und Aktivität sowie ausgeprägtem Wohlbefinden — ohne schwere berufliche/soziale Entgleisung und ohne psychotische Symptome.",
      groups: [
        {
          id: "f300_main",
          title: "Kernkriterium Stimmung & Dauer (alle erforderlich)",
          rule: "all",
          items: [
            { id: "m1", text: "Anhaltend leicht gehobene Stimmung (oder Reizbarkeit) über mindestens mehrere aufeinanderfolgende Tage (deutlich anders als gewohnte euthyme Stimmung)" },
            { id: "m2", text: "Gesteigerter Antrieb und vermehrte Aktivität mit ausgeprägtem Gefühl von Wohlbefinden und körperlich-seelischer Leistungsfähigkeit" }
          ]
        },
        {
          id: "f300_sym",
          title: "Typische Begleitsymptome (mind. 3 empfohlen)",
          rule: "min",
          min: 3,
          items: [
            { id: "s1", text: "Gesteigerte Geselligkeit und Gesprächigkeit" },
            { id: "s2", text: "Übertriebene Vertraulichkeit" },
            { id: "s3", text: "Gesteigerte Libido / sexuelle Energie" },
            { id: "s4", text: "Vermindertes Schlafbedürfnis" },
            { id: "s5", text: "Leichte Ablenkbarkeit, verminderte Konzentration oder sprunghafte neue Pläne/Projekte" },
            { id: "s6", text: "Leicht leichtsinniges Verhalten oder leicht erhöhte Geldausgaben" }
          ]
        },
        {
          id: "f300_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Halluzinationen oder Wahnvorstellungen vorhanden (→ F30.2 Manie mit psychotischen Symptomen)" },
            { id: "e2", text: "Schwere Beeinträchtigung von Berufstätigkeit oder sozialer Akzeptanz / Hospitalisierung notwendig (→ F30.1 Manie)" },
            { id: "e3", text: "Frühere depressive, manische oder hypomanische Episode in der Vorgeschichte (→ F31 Bipolare Störung!)" }
          ]
        }
      ],
      includes: ["Einzelne hypomanische Episode"],
      excludes: ["Bipolare affektive Störung, gegenwärtig hypomanische Episode (F31.0)", "Zyklothymia (F34.0)"],
      dd: [
        { code: "F30.1", note: "Manie ohne psychotische Symptome: ≥ 1 Woche, schwere Funktionsbeeinträchtigung." },
        { code: "F31.0", note: "Bipolare Störung, hypomanisch: sobald bereits eine frühere affektive Episode bestand." },
        { code: "F34.0", note: "Zyklothymia: ≥ 2 Jahre chronische Instabilität mit leichten Höhen und Tiefen." }
      ],
      codingNotes: "F30.0 nur bei einer EINZELNEN hypomanischen Episode verwenden; bei früherer depressiver/affektiver Episode F31.0 codieren!",
      keywords: ["Hypomanie", "leicht gehobene Stimmung", "Antriebssteigerung", "Schlafbedürfnis", "mehrere Tage"]
    },
    {
      code: "F30.1",
      block: "F30-F39",
      name: "Manie ohne psychotische Symptome",
      enName: "Mania without psychotic symptoms",
      duration: "≥ 1 Woche (oder kürzer bei zwingender Hospitalisierung)",
      summary: "Stimmung ist den Umständen unangemessen gehoben (von sorgloser Heiterkeit bis zu kaum kontrollierbarer Erregung) mit massiv gesteigertem Antrieb, Ideenflucht, Grössenideen und schwerer Störung von Arbeit und Sozialleben.",
      groups: [
        {
          id: "f301_core",
          title: "Kernkriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Vorherrschend gehobene, expansive oder stark gereizte Stimmung, eindeutig abnorm für die Betroffenen und unangemessen für die Umstände" },
            { id: "c2", text: "Dauer mindestens 1 Woche und schwer genug, um die normale Arbeit und soziale Aktivitäten mehr oder weniger vollständig zu unterbrechen" }
          ]
        },
        {
          id: "f301_sym",
          title: "Manische Symptome (mind. 3 erforderlich; 4 falls Stimmung nur gereizt)",
          rule: "min",
          min: 3,
          items: [
            { id: "s1", text: "Gesteigerte Aktivität oder motorische Ruhelosigkeit" },
            { id: "s2", text: "Gesteigerte Gesprächigkeit (Rededrang / Logorrhö)" },
            { id: "s3", text: "Ideenflucht oder subjektives Gefühl des Gedankenrasens" },
            { id: "s4", text: "Verlust normaler sozialer Hemmungen mit unangemessenem oder distanzlosem Verhalten" },
            { id: "s5", text: "Vermindertes Schlafbedürfnis" },
            { id: "s6", text: "Überhöhte Selbsteinschätzung oder Grössenideen (ohne wahnhafte Realitätsverkennung)" },
            { id: "s7", text: "Ablenkbarkeit oder ständiger Wechsel von Aktivitäten/Plänen" },
            { id: "s8", text: "Tollkühnes oder leichtsinniges Verhalten ohne Risikobewusstsein (z.B. Kaufrausch, riskantes Fahren, unsinnige Geschäfte)" },
            { id: "s9", text: "Ausgeprägte Steigerung der Libido oder sexuelle Taktlosigkeit" }
          ]
        },
        {
          id: "f301_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Halluzinationen oder Wahn vorhanden (→ F30.2 Manie mit psychotischen Symptomen)" },
            { id: "e2", text: "Frühere affektive Episode bekannt (→ F31.1 Bipolare Störung, manisch)" },
            { id: "e3", text: "Organische (F06.30) oder substanzbedingte Ursache (F1x)" }
          ]
        }
      ],
      includes: ["Einzelne manische Episode ohne psychotische Symptome"],
      excludes: ["Bipolare Störung, manische Episode (F31.1)", "Manie mit psychotischen Symptomen (F30.2)"],
      dd: [
        { code: "F30.2", note: "Manie mit psychotischen Symptomen (Grössen-/Verfolgungswahn, Halluzinationen, zerfahrene Ideenflucht)." },
        { code: "F31.1", note: "Bipolare Störung: falls frühere depressive oder manische Episoden vorlagen." }
      ],
      codingNotes: "F30.1 nur für eine einzelne (erste) manische Episode ohne frühere affektive Episoden.",
      keywords: ["Manie", "Rededrang", "Ideenflucht", "Grössenideen", "Enthemmung", "1 Woche"]
    },
    {
      code: "F30.2",
      block: "F30-F39",
      name: "Manie mit psychotischen Symptomen",
      enName: "Mania with psychotic symptoms",
      duration: "≥ 1 Woche (oder sofort bei schwerem psychotischem Bild)",
      summary: "Schwerere Form der Manie (F30.1) mit Wahnvorstellungen (meist Grössen- oder Verfolgungswahn), Halluzinationen (z.B. direkt ansprechende Stimmen) oder bis zur Unverständlichkeit gesteigerter Ideenflucht/Erregung.",
      groups: [
        {
          id: "f302_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Alle Kriterien einer manischen Episode (F30.1) sind erfüllt" },
            { id: "c2", text: "Zusätzlich bestehen Wahnideen (z.B. Grössenwahn, religiöser Wahn, Abstammungs- oder Verfolgungswahn), Halluzinationen (Stimmen) ODER eine so extreme Erregung/Ideenflucht, dass normale Kommunikation unmöglich ist" }
          ]
        },
        {
          id: "f302_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Typische schizophrene Erstrangsymptome dominieren gleich stark (→ F25.0 Schizoaffektive Störung, manisch)" },
            { id: "e2", text: "Frühere affektive Episode bekannt (→ F31.2)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f302_cong",
          label: "Zusatzangabe · Stimmungskongruenz (WHO)",
          options: [
            { suffix: "", label: "F30.2 · Ohne Differenzierung" },
            { suffix: " (synthym)", label: "Mit stimmungskongruenten psychotischen Symptomen" },
            { suffix: " (parathym)", label: "Mit stimmungsinkongruenten psychotischen Symptomen" }
          ]
        }
      ],
      includes: ["Manischer Stupor", "Psychotische Manie (einzelne Episode)"],
      excludes: ["Schizoaffektive Störung, manisch (F25.0)", "Bipolare Störung, manisch mit psychot. Symptomen (F31.2)"],
      dd: [
        { code: "F25.0", note: "Schizoaffektive Störung: ausgeprägte schizophrene Kernsymptome (Ich-Störungen, bizarrer Wahn)." },
        { code: "F31.2", note: "Bei früherer affektiver Episode F31.2 codieren." }
      ],
      codingNotes: "Wahn und Halluzinationen können stimmungskongruent (synthym) oder stimmungsinkongruent (parathym) sein.",
      keywords: ["psychotische Manie", "Grössenwahn", "manischer Stupor", "synthym", "parathym"]
    },
    {
      code: "F31.0",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig hypomanische Episode",
      enName: "Bipolar affective disorder, current episode hypomanic",
      duration: "Aktuelle Hypomanie ≥ mehrere Tage + mind. 1 frühere affektive Episode",
      summary: "Bipolare Störung (mind. 2 affektive Episoden insgesamt), aktuell mit einer hypomanischen Episode.",
      groups: [
        {
          id: "f310_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Die gegenwärtige Episode erfüllt die Kriterien einer Hypomanie (F30.0: leicht gehobene/gereizte Stimmung und gesteigerter Antrieb ≥ mehrere Tage, ohne Psychose, ohne schwere Funktionsunterbrechung)" },
            { id: "c2", text: "In der Vorgeschichte lag mindestens eine weitere affektive Episode vor (hypomanisch, manisch, depressiv oder gemischt)" }
          ]
        },
        {
          id: "f310_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Organische (F06.31) oder substanzbedingte Ursache (F1x)" }
          ]
        }
      ],
      includes: ["Bipolar-II-Störung (gegenwärtig hypomanisch)"],
      excludes: ["Einzelne hypomanische Episode (F30.0)", "Zyklothymia (F34.0)"],
      dd: [
        { code: "F30.0", note: "Einzelne hypomanische Episode ohne frühere affektive Episoden." },
        { code: "F34.0", note: "Zyklothymia: leichte Schwankungen erreichen nicht den Vollgrad affektiver Episoden." }
      ],
      codingNotes: "Auch wiederholte rein manische/hypomanische Episoden werden in ICD-10 als bipolar (F31) klassifiziert!",
      keywords: ["bipolar", "hypomanisch", "Bipolar II", "F31.0"]
    },
    {
      code: "F31.1",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig manische Episode ohne psychotische Symptome",
      enName: "Bipolar affective disorder, current episode manic without psychotic symptoms",
      duration: "Aktuelle Manie ≥ 1 Woche + mind. 1 frühere affektive Episode",
      summary: "Bipolare Störung mit aktueller voll ausgeprägter Manie ohne psychotische Symptome.",
      groups: [
        {
          id: "f311_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Die gegenwärtige Episode erfüllt die Kriterien einer Manie ohne psychotische Symptome (F30.1: ≥ 1 Woche, schwere Funktionsstörung, Rededrang/Ideenflucht/Enthemmung/Schlafverlust)" },
            { id: "c2", text: "Mindestens eine weitere frühere affektive Episode (depressiv, hypomanisch, manisch oder gemischt)" }
          ]
        },
        {
          id: "f311_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Psychotische Symptome in der aktuellen Episode (→ F31.2)" }
          ]
        }
      ],
      includes: ["Bipolar-I-Störung, manisch ohne Psychose"],
      excludes: ["Einzelne manische Episode (F30.1)"],
      dd: [
        { code: "F31.2", note: "Mit psychotischen Symptomen." },
        { code: "F25.0", note: "Schizoaffektive Störung, manisch." }
      ],
      codingNotes: "Nach WHO ICD-10 genügt auch eine frühere manische Episode (rein manischer Verlauf zählt als F31).",
      keywords: ["bipolar", "manisch", "Bipolar I", "F31.1"]
    },
    {
      code: "F31.2",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig manische Episode mit psychotischen Symptomen",
      enName: "Bipolar affective disorder, current episode manic with psychotic symptoms",
      duration: "Aktuelle psychotische Manie + mind. 1 frühere affektive Episode",
      summary: "Bipolare Störung mit aktueller Manie begleitet von Wahnvorstellungen oder Halluzinationen.",
      groups: [
        {
          id: "f312_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Die gegenwärtige Episode erfüllt die Kriterien einer Manie mit psychotischen Symptomen (F30.2)" },
            { id: "c2", text: "Mindestens eine weitere frühere affektive Episode (depressiv, hypomanisch, manisch oder gemischt)" }
          ]
        }
      ],
      includes: ["Bipolar-I-Störung, psychotische Manie"],
      excludes: ["Schizoaffektive Störung, manisch (F25.0)"],
      dd: [
        { code: "F25.0", note: "Schizoaffektive Störung, manisch." }
      ],
      codingNotes: "Stimmungskongruenz/-inkongruenz klinisch dokumentieren.",
      keywords: ["bipolar", "psychotische Manie", "Grössenwahn", "F31.2"]
    },
    {
      code: "F31.3",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig leichte oder mittelgradige depressive Episode",
      enName: "Bipolar affective disorder, current episode mild or moderate depression",
      duration: "Aktuelle depressive Episode ≥ 2 Wochen + frühere (hypo-)manische/gemischte Episode",
      summary: "Bipolare Störung mit aktuell leichter (F32.0) oder mittelgradiger (F32.1) depressiver Episode nach mindestens einer früheren hypomanischen, manischen oder gemischten Episode.",
      groups: [
        depMainGroup("f313", 2),
        depAddGroup("f313", 2),
        {
          id: "f313_bip",
          title: "Bipolar- & Zeitkriterium (alle erforderlich)",
          rule: "all",
          items: [
            { id: "b1", text: "Aktuelle depressive Episode dauert mindestens 2 Wochen an (leicht ≥ 4 Gesamtsymptome oder mittelgradig ≥ 6 Gesamtsymptome)" },
            { id: "b2", text: "Mindestens eine eindeutig belegte frühere hypomanische, manische oder gemischte affektive Episode in der Vorgeschichte" }
          ]
        },
        somaticSyndromeGroup("f313")
      ],
      specifiers: somaticSpec(),
      includes: ["Bipolare Depression, leicht bis mittelgradig"],
      excludes: ["Rezidivierende depressive Störung (F33 — nie manisch/hypomanisch)"],
      dd: [
        { code: "F33.1", note: "Rezidivierende depressive Störung: sorgfältig nach früheren Hypomanien fragen!" },
        { code: "F31.4", note: "Schwere bipolare Depression (alle 3 Hauptsymptome + ≥ 4 Zusatzsymptome)." }
      ],
      codingNotes: "5. Stelle: .30 ohne / .31 mit somatischem Syndrom (≥ 4/8).",
      keywords: ["bipolare Depression", "leicht", "mittelgradig", "F31.3"]
    },
    {
      code: "F31.4",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig schwere depressive Episode ohne psychotische Symptome",
      enName: "Bipolar affective disorder, current episode severe depression without psychotic symptoms",
      duration: "Aktuelle schwere Depression ≥ 2 Wochen + frühere (hypo-)manische/gemischte Episode",
      summary: "Bipolare Störung mit aktuell schwerer depressiver Episode (F32.2) ohne psychotische Symptome.",
      groups: [
        depMainGroup("f314", 3),
        depAddGroup("f314", 4),
        {
          id: "f314_bip",
          title: "Bipolar- & Zeitkriterium (alle erforderlich)",
          rule: "all",
          items: [
            { id: "b1", text: "Schwere depressive Episode (alle 3 Haupt- + ≥ 4 Zusatzsymptome) über ≥ 2 Wochen (oder kürzer bei extrem rascher, schwerer Entwicklung)" },
            { id: "b2", text: "Mindestens eine frühere hypomanische, manische oder gemischte Episode in der Vorgeschichte" }
          ]
        },
        {
          id: "f314_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Psychotische Symptome oder depressiver Stupor vorhanden (→ F31.5)" }
          ]
        }
      ],
      includes: ["Schwere bipolare Depression ohne Psychose"],
      excludes: ["Mit psychotischen Symptomen (F31.5)"],
      dd: [
        { code: "F31.5", note: "Schwere bipolare Depression mit Wahn, Halluzinationen oder Stupor." },
        { code: "F33.2", note: "Rezidivierende unipolare schwere Depression." }
      ],
      codingNotes: "Somatisches Syndrom ist bei schwerer depressiver Episode fast immer vorhanden.",
      keywords: ["bipolare Depression", "schwer", "F31.4"]
    },
    {
      code: "F31.5",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig schwere depressive Episode mit psychotischen Symptomen",
      enName: "Bipolar affective disorder, current episode severe depression with psychotic symptoms",
      duration: "≥ 2 Wochen + frühere (hypo-)manische/gemischte Episode",
      summary: "Bipolare Störung mit aktuell schwerer depressiver Episode begleitet von Wahnideen, Halluzinationen oder depressivem Stupor.",
      groups: [
        depMainGroup("f315", 3),
        depAddGroup("f315", 4),
        {
          id: "f315_spec",
          title: "Psychotische & Bipolare Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "p1", text: "Zusätzlich Wahnideen (z.B. Versündigungs-, Verarmungs-, Katastrophen- oder nihilistischer Wahn), Halluzinationen (anklagende Stimmen, Fäulnisgerüche) ODER depressiver Stupor" },
            { id: "p2", text: "Mindestens eine frühere hypomanische, manische oder gemischte Episode in der Vorgeschichte" }
          ]
        }
      ],
      includes: ["Schwere bipolare Depression mit psychotischen Symptomen"],
      excludes: ["Schizoaffektive Störung, depressiv (F25.1)"],
      dd: [
        { code: "F25.1", note: "Schizoaffektive Störung: ausgeprägte schizophrene Erstrangsymptome." }
      ],
      codingNotes: "Hohes Suizidrisiko prüfen!",
      keywords: ["bipolare Depression", "psychotisch", "Stupor", "Schuldwahn", "F31.5"]
    },
    {
      code: "F31.6",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig gemischte Episode",
      enName: "Bipolar affective disorder, current episode mixed",
      duration: "Mindestens 2 Wochen gemischte oder rasch wechselnde Symptomatik",
      summary: "Bipolare Störung mit gleichzeitig bestehenden oder rasch (innerhalb von Stunden) wechselnden manischen, hypomanischen und depressiven Symptomen über mindestens 2 Wochen.",
      groups: [
        {
          id: "f316_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte manische/hypomanische UND ausgeprägte depressive Symptome treten gleichzeitig auf ODER wechseln rasch innerhalb von Stunden während der meisten Zeit der letzten mindestens 2 Wochen" },
            { id: "c2", text: "Mindestens eine frühere eindeutig gesicherte hypomanische, manische, depressive oder gemischte affektive Episode in der Vorgeschichte" }
          ]
        }
      ],
      includes: ["Gemischte bipolare Episode"],
      excludes: ["Einzelne gemischte affektive Episode ohne Vorgeschichte (F38.00)"],
      dd: [
        { code: "F38.00", note: "Einzelne gemischte affektive Episode ohne frühere Episode." },
        { code: "F60.31", note: "Borderline-Persönlichkeitsstörung: chronische Affektinstabilität seit Jugend, getriggert durch Beziehungskonflikte." }
      ],
      codingNotes: "Wenn erstmalige gemischte Episode ohne Vorgeschichte: F38.00 codieren.",
      keywords: ["gemischte Episode", "bipolar", "rascher Wechsel", "F31.6"]
    },
    {
      code: "F31.7",
      block: "F30-F39",
      name: "Bipolare affektive Störung, gegenwärtig remittiert",
      enName: "Bipolar affective disorder, currently in remission",
      duration: "Gegenwärtig keine signifikante affektive Symptomatik seit mehreren Monaten",
      summary: "Gesicherte bipolare Störung in der Vorgeschichte, gegenwärtig ohne akute depressive, manische oder gemischte Symptome (häufig unter Phasenprophylaxe).",
      groups: [
        {
          id: "f317_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Mindestens eine eindeutig gesicherte manische, hypomanische oder gemischte Episode UND mindestens eine weitere affektive Episode in der Vorgeschichte" },
            { id: "c2", text: "Gegenwärtig und seit mehreren Monaten keine klinisch relevante Stimmungsstörung mehr (ggf. unter prophylaktischer Medikation)" }
          ]
        }
      ],
      includes: ["Bipolare Störung in Remission / symptomfreies Intervall"],
      excludes: ["Aktuelle affektive Episode (F31.0–F31.6)"],
      dd: [
        { code: "F33.4", note: "Rezidivierende depressive Störung, gegenwärtig remittiert." }
      ],
      codingNotes: "Wichtig für Verlaufscodierung bei phasenprophylaktischer Langzeitbehandlung (z.B. Lithium).",
      keywords: ["bipolar", "remittiert", "Remission", "Phasenprophylaxe", "F31.7"]
    },
    {
      code: "F32.0",
      block: "F30-F39",
      name: "Leichte depressive Episode",
      enName: "Mild depressive episode",
      duration: "≥ 2 Wochen",
      summary: "Depressive Episode mit mindestens 2 Hauptsymptomen und mindestens 2 Zusatzsymptomen (insgesamt ≥ 4 Symptome) über mindestens 2 Wochen; Alltagsaktivitäten sind meist noch mit Mühe fortführbar.",
      groups: [
        depMainGroup("f320", 2),
        depAddGroup("f320", 2),
        {
          id: "f320_time",
          title: "Zeit- & Funktionskriterium (alle erforderlich)",
          rule: "all",
          items: [
            { id: "t1", text: "Episode dauert mindestens 2 Wochen an" },
            { id: "t2", text: "Keines der Symptome ist in sehr starkem Ausmass vorhanden; die meisten Alltags- und Berufsaktivitäten können (wenn auch unter Mühe) noch fortgeführt werden" }
          ]
        },
        somaticSyndromeGroup("f320"),
        {
          id: "f320_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Frühere depressive Episode (→ F33.0) oder frühere (hypo-)manische Episode (→ F31.3)" },
            { id: "e2", text: "Organische (F06.32) oder substanzbedingte Ursache (F1x)" }
          ]
        }
      ],
      specifiers: somaticSpec(),
      includes: ["Einzelne leichte depressive Episode"],
      excludes: ["Rezidivierende depressive Störung, leicht (F33.0)", "Dysthymia (F34.1)"],
      dd: [
        { code: "F32.1", note: "Mittelgradige depressive Episode: ≥ 6 Symptome, deutliche Schwierigkeiten im Alltag." },
        { code: "F34.1", note: "Dysthymia: chronisch ≥ 2 Jahre leicht depressiv." },
        { code: "F43.2", note: "Anpassungsstörung mit depressiver Reaktion nach Belastungsereignis." }
      ],
      codingNotes: "5. Stelle: F32.00 ohne / F32.01 mit somatischem Syndrom (≥ 4 von 8 Merkmalen).",
      keywords: ["leichte Depression", "depressive Episode", "2 Hauptsymptome", "2 Zusatzsymptome", "2 Wochen"]
    },
    {
      code: "F32.1",
      block: "F30-F39",
      name: "Mittelgradige depressive Episode",
      enName: "Moderate depressive episode",
      duration: "≥ 2 Wochen",
      summary: "Depressive Episode mit mindestens 2 Hauptsymptomen und mindestens 3–4 Zusatzsymptomen (insgesamt ≥ 6 Symptome) über mindestens 2 Wochen; erhebliche Schwierigkeiten bei Beruf, Haushalt und sozialen Aktivitäten.",
      groups: [
        depMainGroup("f321", 2),
        depAddGroup("f321", 4),
        {
          id: "f321_time",
          title: "Zeit- & Funktionskriterium (alle erforderlich)",
          rule: "all",
          items: [
            { id: "t1", text: "Episode dauert mindestens 2 Wochen an" },
            { id: "t2", text: "Erhebliche Schwierigkeiten, soziale, häusliche und berufliche Aktivitäten fortzusetzen (mind. 6 Gesamtsymptome, mehrere davon deutlich ausgeprägt)" }
          ]
        },
        somaticSyndromeGroup("f321"),
        {
          id: "f321_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Frühere depressive Episode (→ F33.1) oder frühere (hypo-)manische Episode (→ F31.3)" },
            { id: "e2", text: "Organische (F06.32) oder substanzbedingte Ursache (F1x)" }
          ]
        }
      ],
      specifiers: somaticSpec(),
      includes: ["Einzelne mittelgradige depressive Episode"],
      excludes: ["Rezidivierende depressive Störung, mittelgradig (F33.1)"],
      dd: [
        { code: "F32.2", note: "Schwere depressive Episode: alle 3 Hauptsymptome + ≥ 4 Zusatzsymptome, schwere Beeinträchtigung." },
        { code: "F33.1", note: "Bei wiederholter Episode F33.1 codieren!" }
      ],
      codingNotes: "5. Stelle: F32.10 ohne / F32.11 mit somatischem Syndrom (≥ 4/8).",
      keywords: ["mittelgradige Depression", "depressive Episode", "somatisches Syndrom", "2 Wochen"]
    },
    {
      code: "F32.2",
      block: "F30-F39",
      name: "Schwere depressive Episode ohne psychotische Symptome",
      enName: "Severe depressive episode without psychotic symptoms",
      duration: "≥ 2 Wochen (oder kürzer bei extrem rascher, schwerer Entwicklung)",
      summary: "Schwere depressive Episode mit allen 3 Hauptsymptomen und mindestens 4 stark ausgeprägten Zusatzsymptomen, erheblicher Verzweiflung/Agitiertheit oder Hemmung und deutlicher Suizidgefahr — ohne Wahn/Halluzinationen.",
      groups: [
        depMainGroup("f322", 3),
        depAddGroup("f322", 4),
        {
          id: "f322_time",
          title: "Schweregrad- & Zeitkriterium (alle erforderlich)",
          rule: "all",
          items: [
            { id: "t1", text: "Episode dauert mindestens 2 Wochen (bei ungewöhnlich schwerem und raschem Beginn auch kürzer zulässig)" },
            { id: "t2", text: "Einige der Symptome sind besonders schwer ausgeprägt; Betroffene sind in der Regel unfähig, soziale, berufliche oder häusliche Aktivitäten fortzuführen (ausser sehr begrenzt)" }
          ]
        },
        somaticSyndromeGroup("f322"),
        {
          id: "f322_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Wahnideen, Halluzinationen oder depressiver Stupor vorhanden (→ F32.3)" },
            { id: "e2", text: "Frühere depressive Episode (→ F33.2) oder frühere Manie/Hypomanie (→ F31.4)" }
          ]
        }
      ],
      includes: ["Agitierte Depression (einzelne Episode, ohne Psychose)", "Vitale Depression / Melancholie (einzelne Episode, ohne Psychose)"],
      excludes: ["Schwere depressive Episode mit psychotischen Symptomen (F32.3)", "Rezidivierend (F33.2)"],
      dd: [
        { code: "F32.3", note: "Mit psychotischen Symptomen (Wahn, Halluzinationen, Stupor)." },
        { code: "F33.2", note: "Rezidivierende schwere Depression." }
      ],
      codingNotes: "Suizidalität zwingend aktiv explorieren! Somatisches Syndrom gilt praktisch immer als erfüllt.",
      keywords: ["schwere Depression", "Suizidalität", "Melancholie", "3 Hauptsymptome", "4 Zusatzsymptome"]
    },
    {
      code: "F32.3",
      block: "F30-F39",
      name: "Schwere depressive Episode mit psychotischen Symptomen",
      enName: "Severe depressive episode with psychotic symptoms",
      duration: "≥ 2 Wochen (oder kürzer bei akut schwerem Bild)",
      summary: "Vollbild einer schweren depressiven Episode (F32.2), zusätzlich mit Wahnideen (v.a. Versündigungs-, Verarmungs- oder Katastrophenwahn), Halluzinationen (anklagende Stimmen, Verwesungsgerüche) oder depressivem Stupor.",
      groups: [
        depMainGroup("f323", 3),
        depAddGroup("f323", 4),
        {
          id: "f323_psych",
          title: "Psychotische Symptome / Stupor (mind. 1 erforderlich)",
          rule: "min",
          min: 1,
          items: [
            { id: "p1", text: "Wahnideen (typisch synthym: Versündigungs-, Schuld-, Verarmungs-, hypochondrischer/nihilistischer Wahn oder bevorstehende Katastrophe; ggf. auch parathym: Verfolgungs-/Beziehungswahn)" },
            { id: "p2", text: "Halluzinationen (typisch verleumderische/anklagende Stimmen oder Geruch nach Fäulnis/Verwesung)" },
            { id: "p3", text: "Depressiver Stupor (schwere psychomotorische Hemmung bis zur völligen Reglosigkeit)" }
          ]
        },
        {
          id: "f323_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Typische schizophrene Erstrangsymptome dominieren (→ F25.1 Schizoaffektive Störung, depressiv)" },
            { id: "e2", text: "Frühere depressive Episode (→ F33.3) oder frühere Manie/Hypomanie (→ F31.5)" }
          ]
        }
      ],
      includes: ["Psychotische Depression (einzelne Episode)", "Psychogene depressive Psychose"],
      excludes: ["Schizoaffektive Störung, depressiv (F25.1)", "Rezidivierend (F33.3)"],
      dd: [
        { code: "F25.1", note: "Schizoaffektive Störung, depressiv: ausgeprägte schizophrene Ich-Störungen/kommentierende Stimmen." },
        { code: "F20.2", note: "Katatone Schizophrenie (bei Stupor)." }
      ],
      codingNotes: "Hohes Suizid- und ggf. erweitertes Suizidrisiko abklären!",
      keywords: ["psychotische Depression", "Schuldwahn", "Verarmungswahn", "nihilistischer Wahn", "depressiver Stupor"]
    },
    {
      code: "F33.0",
      block: "F30-F39",
      name: "Rezidivierende depressive Störung, gegenwärtig leichte Episode",
      enName: "Recurrent depressive disorder, current episode mild",
      duration: "Mind. 2 Episoden (je ≥ 2 Wo., getrennt durch mehrere symptomfreie Monate)",
      summary: "Wiederholte depressive Episoden ohne jemals aufgetretene Manie oder Hypomanie; gegenwärtige Episode erfüllt F32.0.",
      groups: [
        depMainGroup("f330", 2),
        depAddGroup("f330", 2),
        {
          id: "f330_rec",
          title: "Rezidiv-Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "r1", text: "Aktuelle Episode erfüllt Kriterien einer leichten depressiven Episode (F32.0) seit ≥ 2 Wochen" },
            { id: "r2", text: "Mindestens eine frühere depressive Episode (≥ 2 Wochen), getrennt von der jetzigen durch mindestens mehrere Monate ohne signifikante affektive Störung" }
          ]
        },
        somaticSyndromeGroup("f330"),
        {
          id: "f330_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Jemals eine eigenständige manische oder hypomanische Episode (→ F31 Bipolare Störung!)" }
          ]
        }
      ],
      specifiers: somaticSpec(),
      includes: ["Wiederholte leichte unipolare Depression"],
      excludes: ["Bipolare Störung (F31)", "Kurze rezidivierende depressive Störung (< 2 Wo., F38.10)"],
      dd: [
        { code: "F31.3", note: "Bipolare Störung: immer aktiv nach früheren Hypomanien fragen!" },
        { code: "F34.1", note: "Dysthymia: chronisch ohne klare symptomfreie Intervalle (oder «Double Depression» beides codieren)." }
      ],
      codingNotes: "5. Stelle: .00 ohne / .01 mit somatischem Syndrom. Kurze hypomanische Nachschwankungen direkt nach Antidepressiva-Beginn schliessen F33 nach WHO nicht zwingend aus, spontane Hypomanien hingegen schon.",
      keywords: ["rezidivierende Depression", "leicht", "unipolar", "F33.0"]
    },
    {
      code: "F33.1",
      block: "F30-F39",
      name: "Rezidivierende depressive Störung, gegenwärtig mittelgradige Episode",
      enName: "Recurrent depressive disorder, current episode moderate",
      duration: "Mind. 2 Episoden (aktuell ≥ 2 Wochen)",
      summary: "Wiederholte unipolare depressive Episoden, gegenwärtig mittelgradige Episode (F32.1).",
      groups: [
        depMainGroup("f331", 2),
        depAddGroup("f331", 4),
        {
          id: "f331_rec",
          title: "Rezidiv-Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "r1", text: "Aktuelle mittelgradige depressive Episode (≥ 6 Gesamtsymptome, deutliche Alltagsbeeinträchtigung) seit ≥ 2 Wochen" },
            { id: "r2", text: "Mindestens eine frühere depressive Episode (≥ 2 Wochen), getrennt durch mindestens mehrere symptomfreie Monate" }
          ]
        },
        somaticSyndromeGroup("f331"),
        {
          id: "f331_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Jemals eine eigenständige manische oder hypomanische Episode (→ F31)" }
          ]
        }
      ],
      specifiers: somaticSpec(),
      includes: ["Wiederholte mittelgradige unipolare Depression"],
      excludes: ["Bipolare Störung (F31)"],
      dd: [
        { code: "F31.3", note: "Bipolare Depression." },
        { code: "F33.2", note: "Schwere rezidivierende Episode." }
      ],
      codingNotes: "5. Stelle: .10 ohne / .11 mit somatischem Syndrom (≥ 4/8).",
      keywords: ["rezidivierende Depression", "mittelgradig", "F33.1"]
    },
    {
      code: "F33.2",
      block: "F30-F39",
      name: "Rezidivierende depressive Störung, gegenwärtig schwere Episode ohne psychotische Symptome",
      enName: "Recurrent depressive disorder, current episode severe without psychotic symptoms",
      duration: "Mind. 2 Episoden (aktuell schwer ≥ 2 Wochen)",
      summary: "Wiederholte unipolare depressive Episoden, aktuell schwere Episode ohne psychotische Symptome (F32.2).",
      groups: [
        depMainGroup("f332", 3),
        depAddGroup("f332", 4),
        {
          id: "f332_rec",
          title: "Rezidiv-Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "r1", text: "Aktuelle schwere depressive Episode (alle 3 Haupt- + ≥ 4 Zusatzsymptome) über ≥ 2 Wochen (oder kürzer bei extrem schwerem Beginn)" },
            { id: "r2", text: "Mindestens eine frühere depressive Episode, getrennt durch mehrere symptomfreie Monate" }
          ]
        },
        {
          id: "f332_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Wahn, Halluzinationen oder Stupor (→ F33.3)" },
            { id: "e2", text: "Frühere Manie oder Hypomanie (→ F31.4)" }
          ]
        }
      ],
      includes: ["Endogene Depression ohne psychotische Symptome (rezidivierend)", "Saisonale affektive Störung (schwer, rezidivierend)"],
      excludes: ["Mit psychotischen Symptomen (F33.3)", "Bipolare Störung (F31.4)"],
      dd: [
        { code: "F33.3", note: "Mit psychotischen Symptomen." },
        { code: "F31.4", note: "Bipolare schwere Depression." }
      ],
      codingNotes: "Bei saisonalem Muster (z.B. Winterdepression) als klinischen Vermerk ergänzen.",
      keywords: ["rezidivierende Depression", "schwer", "endogene Depression", "F33.2"]
    },
    {
      code: "F33.3",
      block: "F30-F39",
      name: "Rezidivierende depressive Störung, gegenwärtig schwere Episode mit psychotischen Symptomen",
      enName: "Recurrent depressive disorder, current episode severe with psychotic symptoms",
      duration: "Mind. 2 Episoden (aktuell schwer mit Psychose)",
      summary: "Wiederholte unipolare depressive Störung, gegenwärtig schwere Episode mit Wahnideen, Halluzinationen oder depressivem Stupor.",
      groups: [
        depMainGroup("f333", 3),
        depAddGroup("f333", 4),
        {
          id: "f333_psych",
          title: "Psychotische & Rezidiv-Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "p1", text: "Wahnideen (Schuld-, Verarmungs-, Katastrophenwahn), Halluzinationen oder depressiver Stupor" },
            { id: "p2", text: "Mindestens eine frühere depressive Episode, getrennt durch mehrere symptomfreie Monate" }
          ]
        },
        {
          id: "f333_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Frühere Manie/Hypomanie (→ F31.5)" },
            { id: "e2", text: "Ausgeprägte schizophrene Kernsymptome (→ F25.1)" }
          ]
        }
      ],
      includes: ["Rezidivierende psychotische Depression"],
      excludes: ["Bipolare Störung (F31.5)", "Schizoaffektive Störung (F25.1)"],
      dd: [
        { code: "F25.1", note: "Schizoaffektive Störung, depressiver Typ." }
      ],
      codingNotes: "Akute Suizidalität abklären.",
      keywords: ["rezidivierend", "psychotische Depression", "Stupor", "F33.3"]
    },
    {
      code: "F33.4",
      block: "F30-F39",
      name: "Rezidivierende depressive Störung, gegenwärtig remittiert",
      enName: "Recurrent depressive disorder, currently in remission",
      duration: "Gegenwärtig seit mehreren Monaten symptomfrei",
      summary: "Gesicherte rezidivierende depressive Störung in der Vorgeschichte, gegenwärtig seit mehreren Monaten ohne depressive Symptomatik.",
      groups: [
        {
          id: "f334_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "In der Vergangenheit wurden die Kriterien einer rezidivierenden depressiven Störung (F33.0–F33.3) erfüllt" },
            { id: "c2", text: "Gegenwärtig und seit mehreren Monaten bestehen keine klinisch relevanten depressiven Symptome (ggf. unter Rückfallprophylaxe)" }
          ]
        }
      ],
      includes: ["Rezidivierende Depression in Remission"],
      excludes: ["Aktuelle depressive Episode (F33.0–F33.3)"],
      dd: [
        { code: "F31.7", note: "Bipolare Störung, gegenwärtig remittiert." }
      ],
      codingNotes: "Verwenden bei laufender Erhaltungs- oder Rückfallprophylaxe ohne akute Symptomatik.",
      keywords: ["Remission", "rezidivierende Depression", "F33.4"]
    },
    {
      code: "F34.0",
      block: "F30-F39",
      name: "Zyklothymia",
      enName: "Cyclothymia",
      duration: "≥ 2 Jahre (mit symptomfreien Phasen von höchstens wenigen Monaten)",
      summary: "Andauernde Instabilität der Stimmung mit zahlreichen Perioden leichter Depression und leichter gehobener Stimmung, von denen keine schwer oder anhaltend genug ist, um eine bipolare Störung oder rezidivierende Depression zu erfüllen.",
      groups: [
        {
          id: "f340_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Andauernde Instabilität der Stimmung über mindestens 2 Jahre mit wiederholten Perioden leichter Depression und leichter gehobener Stimmung (Hypomanie-ähnlich), oft unabhängig von Lebensereignissen" },
            { id: "c2", text: "Keine der depressiven oder gehobenen Phasen war jemals schwer oder langdauernd genug, um die Kriterien einer bipolaren affektiven Störung (F31) oder rezidivierenden depressiven Störung (F33) zu erfüllen" },
            { id: "c3", text: "Entwicklung meist im frühen Erwachsenenalter mit chronischem Verlauf (zwischendurch normale Stimmungsphasen von einigen Monaten möglich)" }
          ]
        },
        {
          id: "f340_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Voll ausgeprägte manische oder schwere/mittelgradige depressive Episode aufgetreten (→ F31 Bipolare Störung)" }
          ]
        }
      ],
      includes: ["Affektive Persönlichkeitsstörung", "Zyklothyme Persönlichkeit"],
      excludes: ["Bipolare affektive Störung (F31)"],
      dd: [
        { code: "F31.0", note: "Bipolare Störung: voll ausgeprägte affektive Episoden." },
        { code: "F60.31", note: "Borderline-Persönlichkeitsstörung: extrem kurzfristige, reaktive Stimmungsumschwünge (Stunden) plus Identitäts-/Beziehungsstörung." }
      ],
      codingNotes: "Häufiger bei Verwandten von Patient:innen mit bipolarer Störung; kann später in eine voll ausgeprägte F31 übergehen.",
      keywords: ["Zyklothymia", "Stimmungsinstabilität", "2 Jahre", "leicht gehoben", "leicht depressiv"]
    },
    {
      code: "F34.1",
      block: "F30-F39",
      name: "Dysthymia",
      enName: "Dysthymia",
      duration: "≥ 2 Jahre (mindestens mehrere Jahre)",
      summary: "Chronische, mindestens mehrere Jahre andauernde depressive Verstimmung, die weder schwer noch in ihren einzelnen Episoden anhaltend genug ist, um eine rezidivierende depressive Störung zu rechtfertigen.",
      groups: [
        {
          id: "f341_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Chronische depressive Verstimmung über mindestens 2 Jahre (meist viele Jahre) — Betroffene fühlen sich die meiste Zeit müde, niedergeschlagen, grüblerisch, freudlos und unzulänglich" },
            { id: "c2", text: "Bewältigung der grundlegenden Anforderungen des Alltags bleibt in der Regel erhalten; gelegentliche Phasen normalen Wohlbefindens dauern nur Tage bis Wochen" },
            { id: "c3", text: "Beginn meist im frühen Erwachsenenalter (oder im höheren Lebensalter nach Trauer/Belastung)" }
          ]
        },
        {
          id: "f341_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Jemals eine manische oder hypomanische Episode (→ F31 / F34.0)" },
            { id: "e2", text: "Ausschliesslich chronische Restsymptomatik nach abklingender schwerer Episode ohne langjährige dysthyme Basis" }
          ]
        }
      ],
      includes: ["Depressive Neurose", "Depressive Persönlichkeitsstörung", "Chronische depressive Verstimmung"],
      excludes: ["Angstdepression (leicht/nicht anhaltend, F41.2)", "Trauerreaktion < 2 Jahre (F43.2)"],
      dd: [
        { code: "F33.0", note: "Rezidivierende depressive Störung: abgrenzbare Episoden mit längeren symptomfreien Intervallen (bei Überlagerung = Double Depression beide codieren!)." },
        { code: "F41.2", note: "Angst und depressive Störung, gemischt." }
      ],
      codingNotes: "Tritt auf dem Boden einer Dysthymia eine voll ausgeprägte depressive Episode auf («Double Depression»), können F34.1 und F32/F33 gemeinsam codiert werden.",
      keywords: ["Dysthymia", "chronische Depression", "2 Jahre", "Double Depression", "depressive Neurose"]
    },
    {
      code: "F38.1",
      block: "F30-F39",
      name: "Andere rezidivierende affektive Störungen (inkl. kurze rezidivierende depressive Störung F38.10)",
      enName: "Other recurrent mood [affective] disorders (recurrent brief depressive disorder)",
      duration: "Kurze Episoden (2–3 Tage, < 2 Wochen), mind. 1×/Monat über ≥ 1 Jahr",
      summary: "Insbesondere die kurze rezidivierende depressive Störung (F38.10): wiederkehrende, schwere depressive Episoden, die nur wenige Tage dauern (< 2 Wochen), aber etwa monatlich über mindestens 1 Jahr auftreten.",
      groups: [
        {
          id: "f381_core",
          title: "Kriterien für F38.10 Kurze rezidivierende depressive Störung (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederholte kurze depressive Episoden, die symptombezogen einer leichten, mittelgradigen oder schweren depressiven Episode entsprechen" },
            { id: "c2", text: "Dauer der einzelnen Episoden jeweils unter 2 Wochen (typischerweise 2–3 Tage) mit vollständiger Rückbildung" },
            { id: "c3", text: "Auftreten etwa einmal pro Monat während des vergangenen Jahres (mind. 12 Episoden/Jahr), unabhängig vom Menstruationszyklus" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f381_5",
          label: "5. Stelle",
          options: [
            { suffix: "0", label: "F38.10 · Rezidivierende kurze depressive Störung" },
            { suffix: "", label: "F38.1 · Andere rezidivierende affektive Störung" }
          ]
        }
      ],
      includes: ["Rezidivierende kurze depressive Episoden (F38.10)"],
      excludes: ["Rezidivierende depressive Störung (F33 — Episoden ≥ 2 Wochen)"],
      dd: [
        { code: "F33.1", note: "Rezidivierende depressive Störung: Episoden ≥ 2 Wochen." },
        { code: "F34.1", note: "Dysthymia: kontinuierliche leichte Verstimmung." }
      ],
      codingNotes: "Für eine einzelne gemischte affektive Episode ohne Vorgeschichte F38.00 verwenden; für nicht näher bezeichnete affektive Störungen F39.",
      keywords: ["kurze rezidivierende Depression", "2–3 Tage", "monatlich", "F38.10", "F38.00"]
    }
  ];

  window.ICD10_FULL_DATA.disorders = window.ICD10_FULL_DATA.disorders.concat(F20_F39);
})();
