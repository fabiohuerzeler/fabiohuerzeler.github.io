/* ICD-10 Voll-Diagnostik (WHO Blue Book, Kapitel V(F)) — Blöcke F40–F48 & F50–F59 (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  window.ICD10_FULL_DATA.blocks.push(
    {
      id: "F40-F48",
      code: "F40–F48",
      name: "Neurotische, Belastungs- und somatoforme Störungen",
      enName: "Neurotic, stress-related and somatoform disorders",
      color: "#0284C7",
      bg: "#E0F2FE",
      summary: "Phobische und sonstige Angststörungen, Zwangsstörungen, Reaktionen auf schwere Belastungen, dissoziative und somatoforme Störungen."
    },
    {
      id: "F50-F59",
      code: "F50–F59",
      name: "Verhaltensauffälligkeiten mit körperlichen Störungen und Faktoren",
      enName: "Behavioural syndromes associated with physiological disturbances and physical factors",
      color: "#DB2777",
      bg: "#FCE7F3",
      summary: "Essstörungen, nichtorganische Schlafstörungen, sexuelle Funktionsstörungen, Wochenbettstörungen und Missbrauch nicht-abhängigkeitserzeugender Substanzen."
    }
  );

  function ocdGeneralGroup(prefix) {
    return {
      id: prefix + "_ocd",
      title: "Allgemeine Zwangskriterien (a)–(d) & Zeitkriterium (alle erforderlich)",
      rule: "all",
      note: "Zwangsgedanken oder Zwangshandlungen müssen an den meisten Tagen über mindestens 2 Wochen bestehen und Belastung oder Beeinträchtigung verursachen.",
      items: [
        { id: "a", text: "(a) Gedanken oder Impulse werden als eigene Gedanken/Impulse des Betroffenen anerkannt (nicht von aussen eingegeben)" },
        { id: "b", text: "(b) Mindestens ein Gedanke oder eine Handlung stösst noch auf (oft vergeblichen) inneren Widerstand des Betroffenen (bei sehr chronischen Fällen kann der Widerstand minimal sein)" },
        { id: "c", text: "(c) Der Gedanke an die Ausführung der Handlung ist an sich nicht angenehm (blosse vorübergehende Erleichterung von Spannung/Angst gilt nicht als Vergnügen)" },
        { id: "d", text: "(d) Gedanken, Vorstellungen oder Impulse wiederholen sich in unangenehmer Weise" },
        { id: "t", text: "Zeitkriterium & Belastung: An den meisten Tagen während mindestens 2 aufeinanderfolgender Wochen vorhanden und Quelle von Leidensdruck oder Beeinträchtigung" }
      ]
    };
  }

  function dissocBaseGroup(prefix) {
    return {
      id: prefix + "_dbase",
      title: "Allgemeine Kriterien dissoziativer Störungen (alle erforderlich)",
      rule: "all",
      items: [
        { id: "d1", text: "Kein Nachweis einer körperlichen oder neurologischen Erkrankung, welche die Symptome hinreichend erklären könnte" },
        { id: "d2", text: "Überzeugender zeitlicher Zusammenhang mit psychosozialen Belastungen, unlösbaren/unerträglichen Konflikten oder gestörten Beziehungen (auch wenn dies vom Betroffenen verneint wird)" }
      ]
    };
  }

  var F40_F59 = [
    /* ===================== F40–F48 ===================== */
    {
      code: "F40.0",
      block: "F40-F48",
      name: "Agoraphobie",
      enName: "Agoraphobia",
      duration: "Anhaltend / wiederkehrend in typischen Situationen",
      summary: "Deutliche Furcht und Vermeidung von Situationen, aus denen eine Flucht schwierig oder peinlich sein könnte bzw. in denen keine Hilfe verfügbar wäre (Menschenmengen, öffentliche Plätze, allein reisen, weite Entfernung von zu Hause).",
      groups: [
        {
          id: "f400_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Psychische oder vegetative Symptome müssen primäre Manifestationen von Angst sein (nicht sekundär zu Wahn oder Zwangsgedanken)" },
            { id: "b", text: "(b) Die Angst beschränkt sich auf (oder tritt überwiegend auf in) mindestens 2 der folgenden Situationen: Menschenmengen, öffentliche Plätze, allein reisen, Reisen mit weiter Entfernung von zu Hause" },
            { id: "c", text: "(c) Die Vermeidung der phobischen Situation ist (oder war) ein herausragendes Merkmal" }
          ]
        },
        {
          id: "f400_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Symptome sind sekundär zu einer depressiven Episode (F32/F33), Schizophrenie (F20) oder Zwangsstörung (F42)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f400_5",
          label: "5. Stelle · Panikstörung",
          options: [
            { suffix: "", label: "F40.0 · Nicht differenziert" },
            { suffix: "0", label: "F40.00 · Ohne Panikstörung" },
            { suffix: "1", label: "F40.01 · Mit Panikstörung" }
          ]
        }
      ],
      includes: ["Platzangst", "Panikstörung mit Agoraphobie (F40.01)"],
      excludes: ["Panikstörung ohne Agoraphobie (F41.0)"],
      dd: [
        { code: "F41.0", note: "Panikstörung (ohne Agoraphobie): Panikattacken treten ohne situationsgebundene agoraphobische Vermeidung auf." },
        { code: "F40.1", note: "Soziale Phobie: Angst vor kritischer Bewertung durch andere im Zentrum." }
      ],
      codingNotes: "Nach WHO ICD-10 hat Agoraphobie mit Panikstörung den Code F40.01 (Vorrang vor F41.0!).",
      keywords: ["Agoraphobie", "Menschenmengen", "öffentliche Plätze", "Panikstörung", "Vermeidung", "allein reisen"]
    },
    {
      code: "F40.1",
      block: "F40-F48",
      name: "Soziale Phobien",
      enName: "Social phobias",
      duration: "Anhaltend / wiederkehrend",
      onset: "Häufig Beginn in der Adoleszenz",
      summary: "Ausgeprägte Furcht vor prüfender Betrachtung durch andere Menschen in verhältnismässig kleinen Gruppen (nicht Menschenmengen), führend zu Vermeidung sozialer Situationen; oft begleitet von Erröten, Zittern, Übelkeit oder Harndrang.",
      groups: [
        {
          id: "f401_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Psychische, verhaltensmässige oder vegetative Symptome (z.B. Erröten, Händezittern, Übelkeit, Harndrang) sind primäre Manifestationen von Angst (nicht sekundär zu Wahn oder Zwangsgedanken)" },
            { id: "b", text: "(b) Die Angst beschränkt sich auf (oder überwiegt in) bestimmten sozialen Situationen (z.B. Sprechen/Essen in der Öffentlichkeit, Begegnung mit anderen, kleine Gruppen) aus Furcht vor kritischer Bewertung oder Peinlichkeit" },
            { id: "c", text: "(c) Die phobischen Situationen werden wann immer möglich vermieden (oder nur unter starker Angst ertragen)" }
          ]
        },
        {
          id: "f401_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Wahn (F20/F22) oder schwere Depression (F32) als primäre Ursache des sozialen Rückzugs" },
            { id: "e2", text: "Primär agoraphobische Furcht vor grossen Menschenmengen ohne Fluchtweg (→ F40.0)" }
          ]
        }
      ],
      includes: ["Anthropophobie", "Soziale Neurose", "Soziale Angststörung"],
      excludes: ["Agoraphobie (F40.0)", "Ängstliche (vermeidende) Persönlichkeitsstörung (F60.6)"],
      dd: [
        { code: "F60.6", note: "Ängstlich-vermeidende Persönlichkeitsstörung: tiefgreifendes, generalisiertes Muster von Minderwertigkeitsgefühlen und Ablehnungsangst seit Jugend." },
        { code: "F40.0", note: "Agoraphobie: Angst vor Kontrollverlust/fehlender Fluchtmöglichkeit, nicht vor Bewertung." }
      ],
      codingNotes: "Kann umschrieben (z.B. öffentliches Sprechen) oder diffus (fast alle sozialen Situationen ausserhalb der Familie) sein.",
      keywords: ["soziale Phobie", "Erröten", "Zittern", "Bewertungsangst", "Peinlichkeit", "soziale Angst"]
    },
    {
      code: "F40.2",
      block: "F40-F48",
      name: "Spezifische (isolierte) Phobien",
      enName: "Specific (isolated) phobias",
      duration: "Anhaltend",
      summary: "Streng auf spezifische Objekte oder Situationen beschränkte Phobien (z.B. Tiere, Höhen, Donner, Dunkelheit, Fliegen, geschlossene Räume, Zahnarzt, Anblick von Blut/Verletzungen, Krankheitsansteckung).",
      groups: [
        {
          id: "f402_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Psychische oder vegetative Symptome sind primäre Manifestationen von Angst (nicht sekundär zu Wahn oder Zwangsgedanken)" },
            { id: "b", text: "(b) Die Angst ist auf die Gegenwart eines bestimmten phobischen Objekts oder einer spezifischen Situation beschränkt (z.B. Spinnen, Höhe, Enge, Fliegen, Blut/Spritzen)" },
            { id: "c", text: "(c) Die phobische Situation wird wann immer möglich vermieden (und verursacht klinisch relevanten Leidensdruck/Beeinträchtigung)" }
          ]
        },
        {
          id: "f402_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Überzeugung, bereits an einer schweren Krankheit zu leiden (→ F45.2 Hypochondrische Störung)" },
            { id: "e2", text: "Dysmorphophobie (→ F45.2)" }
          ]
        }
      ],
      includes: ["Akrophobie", "Klaustrophobie", "Tierphobien", "Blut-Spritzen-Verletzungsphobie", "Einfache Phobie"],
      excludes: ["Hypochondrische Störung / Nosophobie bei Krankheitsüberzeugung (F45.2)"],
      dd: [
        { code: "F40.0", note: "Agoraphobie: mehrere klassische agoraphobische Situationen." },
        { code: "F45.2", note: "Hypochondrie: anhaltende Überzeugung, eine Krankheit zu haben (vs. blosse Furcht vor Ansteckung/Strahlen)." }
      ],
      codingNotes: "Bei Blut-Spritzen-Verletzungsphobie tritt atypischerweise häufig ein Blutdruckabfall mit Ohnmacht (vasovagale Synkope) auf.",
      keywords: ["spezifische Phobie", "Klaustrophobie", "Akrophobie", "Tierphobie", "Flugangst", "Blutphobie"]
    },
    {
      code: "F41.0",
      block: "F40-F48",
      name: "Panikstörung [episodisch paroxysmale Angst]",
      enName: "Panic disorder [episodic paroxysmal anxiety]",
      duration: "Mehrere schwere Panikattacken innerhalb von ca. 1 Monat",
      summary: "Wiederkehrende schwere Angstattacken (Panik), die sich nicht auf eine spezifische Situation oder besondere Umstände beschränken und deshalb unvorhersehbar sind.",
      groups: [
        {
          id: "f410_core",
          title: "Kernkriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Mehrere schwere vegetative Angstattacken (Panikattacken) innerhalb eines Zeitraums von etwa 1 Monat" },
            { id: "b", text: "(b) Auftreten unter Umständen, in denen objektiv keine Gefahr besteht" },
            { id: "c", text: "(c) Attacken sind NICHT auf bekannte oder vorhersagbare Situationen beschränkt (spontan/unvorhersehbar)" },
            { id: "d", text: "(d) Zwischen den Attacken liegen weitgehend angstfreie Zeiträume (Erwartungsangst vor neuen Attacken ist jedoch häufig)" }
          ]
        },
        {
          id: "f410_sym",
          title: "Typische Paniksymptome (plötzlicher Beginn, Gipfel binnen Minuten; mehrere vorhanden)",
          rule: "min",
          min: 4,
          note: "Mindestens 4 Symptome (darunter mind. 1 vegetatives: Herzklopfen, Schwitzen, Zittern, Mundtrockenheit).",
          items: [
            { id: "s1", text: "Herzklopfen, Herzrasen oder verstärkter Herzschlag" },
            { id: "s2", text: "Schweissausbrüche" },
            { id: "s3", text: "Fein- oder grobschlägiges Zittern" },
            { id: "s4", text: "Mundtrockenheit" },
            { id: "s5", text: "Atembeschwerden oder Erstickungsgefühl" },
            { id: "s6", text: "Thoraxschmerzen, Druck- oder Beklemmungsgefühl" },
            { id: "s7", text: "Übelkeit oder abdominelle Missempfindungen" },
            { id: "s8", text: "Schwindel, Unsicherheit, Schwäche oder Benommenheit" },
            { id: "s9", text: "Derealisation oder Depersonalisation" },
            { id: "s10", text: "Angst vor Kontrollverlust, verrückt zu werden oder auszuflippen" },
            { id: "s11", text: "Angst zu sterben" },
            { id: "s12", text: "Hitzewallungen, Kälteschauer, Taubheits- oder Kribbelgefühle" }
          ]
        },
        {
          id: "f410_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Panikattacken treten im Rahmen einer etablierten Agoraphobie auf (→ F40.01 codieren!)" },
            { id: "e2", text: "Panikattacken sind sekundär zu einer depressiven Störung (F32/F33), einer somatischen Erkrankung (z.B. Hyperthyreose, Arrhythmie → F06.4) oder Substanzkonsum (F1x)" }
          ]
        }
      ],
      includes: ["Panikattacken (wiederkehrend)", "Panikzustand"],
      excludes: ["Panikstörung mit Agoraphobie (F40.01)"],
      dd: [
        { code: "F40.0", note: "Agoraphobie mit Panikstörung (F40.01): situationsbezogene Vermeidung zusätzlich vorhanden." },
        { code: "F06.4", note: "Organische Angststörung (Hyperthyreose, Phäochromozytom, Herzrhythmusstörung ausschliessen!)." }
      ],
      codingNotes: "Bei einer einzelnen Panikattacke noch kein F41.0; bei begleitender Agoraphobie immer F40.01 codieren.",
      keywords: ["Panikstörung", "Panikattacke", "Herzrasen", "Todesangst", "Erstickungsgefühl", "unvorhersehbar"]
    },
    {
      code: "F41.1",
      block: "F40-F48",
      name: "Generalisierte Angststörung (GAS)",
      enName: "Generalized anxiety disorder",
      duration: "An den meisten Tagen über mindestens mehrere Wochen, meist mehrere Monate",
      summary: "Anhaltende, generalisierte («frei flottierende») Angst, die nicht auf bestimmte Umgebungsbedingungen beschränkt ist — geprägt von Befürchtungen, motorischer Spannung und vegetativer Übererregbarkeit.",
      groups: [
        {
          id: "f411_core",
          title: "Die 3 WHO-Kernbereiche der GAS (alle 3 Bereiche + Zeitkriterium erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Befürchtungen: Sorge über zukünftiges Unglück (z.B. Angehörige könnten erkranken/verunglücken), Nervosität, Konzentrationsschwierigkeiten" },
            { id: "b", text: "(b) Motorische Spannung: körperliche Unruhe, Spannungskopfschmerzen, Zittern, Unfähigkeit sich zu entspannen" },
            { id: "c", text: "(c) Vegetative Übererregbarkeit: Benommenheit, Schwitzen, Tachykardie oder Tachypnoe, Oberbauchbeschwerden, Schwindelgefühle, Mundtrockenheit" },
            { id: "t", text: "Zeitkriterium: Primäre Angstsymptome an den meisten Tagen über mindestens mehrere Wochen, in der Regel aber mehrere Monate" }
          ]
        },
        {
          id: "f411_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Vollkriterien einer depressiven Episode (F32), Panikstörung (F41.0), phobischen Störung (F40) oder Zwangsstörung (F42) stehen primär im Vordergrund" },
            { id: "e2", text: "Organische Ursache (z.B. Hyperthyreose → F06.4) oder Koffein-/Substanzwirkung (F1x)" }
          ]
        }
      ],
      includes: ["Angstneurose", "Angstreaktion (generalisiert)", "Angstzustand"],
      excludes: ["Neurasthenie (F48.0)", "Angst und depressive Störung, gemischt (F41.2)"],
      dd: [
        { code: "F41.2", note: "Gemischte Angst- und depressive Störung: beides leicht vorhanden, keines erfüllt Vollkriterien." },
        { code: "F32.1", note: "Depressive Episode: oft begleitende Angst, aber gedrückte Stimmung/Anhedonie führend." }
      ],
      codingNotes: "Vorübergehende leichte depressive Symptome schliessen F41.1 nicht aus, solange die Vollkriterien einer Depression nicht erfüllt sind.",
      keywords: ["GAS", "generalisierte Angststörung", "frei flottierend", "Sorgen", "motorische Spannung", "vegetativ"]
    },
    {
      code: "F41.2",
      block: "F40-F48",
      name: "Angst und depressive Störung, gemischt",
      enName: "Mixed anxiety and depressive disorder",
      duration: "Anhaltend / subsyndromal",
      summary: "Sowohl Angst als auch Depression sind vorhanden, aber keine der beiden Symptomgruppen ist so stark ausgeprägt, dass eine eigenständige Diagnose gerechtfertigt wäre.",
      groups: [
        {
          id: "f412_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Gleichzeitiges Vorliegen von Angstsymptomen UND depressiven Symptomen" },
            { id: "c2", text: "Mindestens einige vegetative Symptome (z.B. Tremor, Herzklopfen, Mundtrockenheit, Magenbeschwerden) sind zumindest zeitweise vorhanden" },
            { id: "c3", text: "Weder die Angst- noch die Depressionssymptome sind für sich genommen schwer genug für eine separate Diagnose (F40/F41.0/F41.1 oder F32/F33)" }
          ]
        },
        {
          id: "f412_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Vollkriterien einer spezifischen Angst- ODER depressiven Störung sind erfüllt (dann beide oder die führende separat codieren!)" },
            { id: "e2", text: "Symptome sind eng an eine belastende Lebensveränderung gebunden (→ F43.22 Anpassungsstörung)" }
          ]
        }
      ],
      includes: ["Angstdepression (leicht oder nicht anhaltend)"],
      excludes: ["Persistierende Angstdepression / Dysthymia (F34.1)", "Anpassungsstörung, Angst und depressiv gemischt (F43.22)"],
      dd: [
        { code: "F43.2", note: "Anpassungsstörung (.22): klarer psychosozialer Auslöser." },
        { code: "F32.0", note: "Leichte depressive Episode: sobald Depressionskriterien voll erfüllt." }
      ],
      codingNotes: "Häufig in der Grundversorgung; niemals verwenden, wenn Vollkriterien von Depression UND Angststörung erfüllt sind (dann beide separat codieren!).",
      keywords: ["Angst und Depression gemischt", "subsyndromal", "F41.2"]
    },
    {
      code: "F42.0",
      block: "F40-F48",
      name: "Zwangsstörung, vorwiegend Zwangsgedanken oder Grübelzwang",
      enName: "Obsessive-compulsive disorder, predominantly obsessional thoughts or ruminations",
      duration: "An den meisten Tagen über ≥ 2 Wochen",
      summary: "Zwangsstörung mit im Vordergrund stehenden wiederkehrenden, belastenden Zwangsgedanken, Vorstellungen oder Zwangsimpulsen (oft aggressiv, obszön, sinnlos oder quälendes Grübeln/Unentschlossenheit).",
      groups: [
        ocdGeneralGroup("f420"),
        {
          id: "f420_spec",
          title: "Subtyp-Kriterium (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Vorwiegend Zwangsgedanken, mentale Vorstellungen, Impulse oder endloses quasi-philosophisches Grübeln (ohne dominierende sichtbare Zwangshandlungen)" }
          ]
        },
        {
          id: "f420_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Grübeln tritt ausschliesslich im Rahmen einer depressiven Episode auf (→ F32/F33)" },
            { id: "e2", text: "Schizophrenie (F20) mit Gedankenbeeinflussung/Ich-Störung" }
          ]
        }
      ],
      includes: ["Zwangsgedanken", "Grübelzwang"],
      excludes: ["Anankastische Persönlichkeitsstörung (F60.5)"],
      dd: [
        { code: "F42.2", note: "Zwangsgedanken und Zwangshandlungen gemischt (häufigste Form)." },
        { code: "F32.1", note: "Depressive Episode: depressives Grübeln ist ich-synton und stimmungskongruent." }
      ],
      codingNotes: "Wenn eine akute Depression sekundär auftritt, bessert sich die Zwangsstörung oft mit Behandlung der Depression; ansonsten primäre Störung zuerst codieren.",
      keywords: ["Zwangsgedanken", "Grübelzwang", "Zwangsstörung", "OCD", "2 Wochen"]
    },
    {
      code: "F42.1",
      block: "F40-F48",
      name: "Zwangsstörung, vorwiegend Zwangshandlungen [Zwangsrituale]",
      enName: "Obsessive-compulsive disorder, predominantly compulsive acts [obsessional rituals]",
      duration: "An den meisten Tagen über ≥ 2 Wochen",
      summary: "Zwangsstörung mit im Vordergrund stehenden stereotypen, wiederholten Zwangshandlungen (z.B. Waschen, Kontrollieren, Ordnen, Zählen), um ein objektiv unwahrscheinliches Unheil abzuwenden.",
      groups: [
        ocdGeneralGroup("f421"),
        {
          id: "f421_spec",
          title: "Subtyp-Kriterium (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Sichtbare Zwangshandlungen/Rituale (z.B. Händewaschen, Reinigen, wiederholtes Kontrollieren von Herd/Türen, Ordnen, symmetrisches Ausrichten) stehen klar im Vordergrund und beanspruchen oft Stunden am Tag" }
          ]
        },
        {
          id: "f421_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Schizophrenie (F20), Tourette-Syndrom (F95.2) oder organische Störung erklärt die Stereotypien besser" }
          ]
        }
      ],
      includes: ["Waschzwang", "Kontrollzwang", "Ordnungszwang", "Zwangsrituale"],
      excludes: ["Stereotype Bewegungsstörungen (F98.4)", "Anankastische Persönlichkeitsstörung (F60.5)"],
      dd: [
        { code: "F42.2", note: "Gemischte Form (Zwangsgedanken + Zwangshandlungen gleich stark)." },
        { code: "F60.5", note: "Anankastische Persönlichkeitsstörung: Perfektionismus und Starrheit sind ich-synton." }
      ],
      codingNotes: "F42.1 wählen, wenn Zwangsrituale klar dominieren; bei gleichwertigem Auftreten von Gedanken und Handlungen F42.2 codieren.",
      keywords: ["Zwangshandlungen", "Waschzwang", "Kontrollzwang", "Rituale", "OCD"]
    },
    {
      code: "F42.2",
      block: "F40-F48",
      name: "Zwangsgedanken und Zwangshandlungen, gemischt",
      enName: "Mixed obsessional thoughts and acts",
      duration: "An den meisten Tagen über ≥ 2 Wochen",
      summary: "Häufigste klinische Ausprägung der Zwangsstörung: sowohl Zwangsgedanken als auch Zwangshandlungen sind gleichermassen ausgeprägt.",
      groups: [
        ocdGeneralGroup("f422"),
        {
          id: "f422_spec",
          title: "Subtyp-Kriterium (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Sowohl quälende Zwangsgedanken als auch Zwangshandlungen/-rituale bestehen gemeinsam und sind annähernd gleich stark ausgeprägt" }
          ]
        }
      ],
      includes: ["Zwangsstörung gemischt"],
      excludes: ["Isolierte Zwangsgedanken (F42.0)", "Isolierte Zwangshandlungen (F42.1)"],
      dd: [
        { code: "F60.5", note: "Anankastische Persönlichkeitsstörung: keine ich-dystonen Zwangsrituale mit Abwehr." }
      ],
      codingNotes: "In der Praxis der häufigste F42-Subtyp, da Zwangsgedanken und neutralisierende Handlungen meist eng gekoppelt sind.",
      keywords: ["Zwangsstörung", "Zwangsgedanken", "Zwangshandlungen", "gemischt", "OCD"]
    },
    {
      code: "F43.0",
      block: "F40-F48",
      name: "Akute Belastungsreaktion",
      enName: "Acute stress reaction",
      duration: "Beginn binnen Minuten nach Ereignis; Abklingen binnen Stunden bis max. 2–3 Tagen",
      summary: "Vorübergehende Störung von beträchtlichem Schweregrad bei einem psychisch nicht manifest gestörten Menschen als Reaktion auf eine aussergewöhnliche körperliche oder seelische Belastung.",
      groups: [
        {
          id: "f430_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Unmittelbarer und eindeutiger zeitlicher Zusammenhang (innerhalb von Minuten, selten bis 1 Stunde) mit einer aussergewöhnlichen körperlichen oder psychischen Belastung (z.B. Unfall, Überfall, Katastrophe, plötzlicher Verlust)" },
            { id: "c2", text: "Gemischtes und meist wechselndes Bild: initialer Zustand von «Betäubung» (Bewusstseinseinengung, eingeschränkte Aufmerksamkeit, Desorientiertheit), gefolgt von weiterem Rückzug (bis dissoziativer Stupor) ODER Unruhe/Überaktivität (Fluchtreaktion, Fugue); häufig vegetative Panikzeichen (Tachykardie, Schwitzen, Erröten)" },
            { id: "c3", text: "Zeitverlauf: Symptome klingen rasch ab — bei Wegfall der Belastung binnen Stunden (max. 8 Std.), bei fortdauernder Belastung Abschwächung nach 24–48 Stunden und weitgehendes Abklingen innerhalb von 3 Tagen" }
          ]
        },
        {
          id: "f430_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Symptome bestehen länger als wenige Tage fort (→ F43.1 PTBS oder F43.2 Anpassungsstörung prüfen)" }
          ]
        }
      ],
      includes: ["Akute Krisenreaktion", "Nervenzusammenbruch (akut)", "Psychischer Schock", "Kampfermüdung"],
      excludes: ["Posttraumatische Belastungsstörung (F43.1)", "Anpassungsstörung (F43.2)"],
      dd: [
        { code: "F43.1", note: "PTBS: Latenz Wochen–Monate, Intrusionen/Flashbacks, anhaltender Verlauf." },
        { code: "F43.2", note: "Anpassungsstörung: weniger extremes Ereignis, Beginn ≤ 1 Monat, Dauer meist ≤ 6 Monate." }
      ],
      codingNotes: "Teilweise oder vollständige Amnesie für die Episode kann auftreten.",
      keywords: ["akute Belastungsreaktion", "Schock", "Betäubung", "Krise", "Minuten", "48 Stunden"]
    },
    {
      code: "F43.1",
      block: "F40-F48",
      name: "Posttraumatische Belastungsstörung (PTBS)",
      enName: "Post-traumatic stress disorder",
      duration: "Auftreten meist innerhalb von 6 Monaten nach Trauma (Latenz Wochen bis Monate)",
      summary: "Verzögerte oder protrahierte Reaktion auf ein belastendes Ereignis oder eine Situation aussergewöhnlicher Bedrohung oder katastrophenartigen Ausmasses — mit Intrusionen (Flashbacks/Alpträume), Vermeidung/Abstumpfung und vegetativer Übererregbarkeit.",
      groups: [
        {
          id: "f431_core",
          title: "Erforderliche Kriterien nach WHO ICD-10 (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Traumakriterium: Exposition gegenüber einem belastenden Ereignis oder einer Situation von aussergewöhnlicher Bedrohung oder katastrophenartigem Ausmass, die bei fast jedem eine tiefe Verzweiflung hervorrufen würde" },
            { id: "c2", text: "Wiedererleben (Intrusionen): Anhaltende Erinnerungen oder Wiedererleben der Belastung durch aufdringliche Nachhallerinnerungen (Flashbacks), lebendige Erinnerungen, sich wiederholende Alpträume oder innere Bedrängnis bei traumaähnlichen Reizen" },
            { id: "c3", text: "Vermeidung & emotionale Abstumpfung: Vermeidung von Umständen, die der Belastung ähneln oder mit ihr zusammenhängen; oft begleitet von emotionaler Taubheit, Gleichgültigkeit, Teilnahmslosigkeit und Anhedonie" },
            { id: "c4", text: "Entweder (a) teilweise/vollständige Unfähigkeit, wichtige Aspekte des Traumas zu erinnern, ODER (b) anhaltende Symptome erhöhter psychischer Sensitivität/Übererregung (mind. 2: Ein-/Durchschlafstörung, Reizbarkeit/Wutausbrüche, Konzentrationsstörung, Hypervigilanz, erhöhte Schreckhaftigkeit)" },
            { id: "c5", text: "Zeitkriterium: Beginn innerhalb von 6 Monaten nach dem traumatischen Ereignis (bei späterem Beginn > 6 Monate klinisch als verzögerter Beginn kennzeichnen)" }
          ]
        },
        {
          id: "f431_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Kein Ereignis aussergewöhnlicher Bedrohung/Katastrophenausmasses (→ F43.2 Anpassungsstörung prüfen)" },
            { id: "e2", text: "Chronische Persönlichkeitsveränderung über ≥ 2 Jahre nach Extrembelastung im Vordergrund (→ F62.0)" }
          ]
        }
      ],
      includes: ["Traumatische Neurose", "PTBS / PTSD"],
      excludes: ["Akute Belastungsreaktion (F43.0)", "Andauernde Persönlichkeitsänderung nach Extrembelastung (F62.0)"],
      dd: [
        { code: "F43.2", note: "Anpassungsstörung: alltäglichere Belastungen, keine ausgeprägten Flashbacks." },
        { code: "F62.0", note: "Andauernde Persönlichkeitsänderung nach Extrembelastung (≥ 2 Jahre)." }
      ],
      codingNotes: "Nach WHO ist PTBS in der Regel nur dann zu diagnostizieren, wenn sie innerhalb von 6 Monaten nach dem Trauma auftritt (Ausnahme: eindeutige typische Symptomatik mit verzögertem Beginn).",
      keywords: ["PTBS", "PTSD", "Trauma", "Flashbacks", "Intrusionen", "Hypervigilanz", "Vermeidung", "Alpträume"]
    },
    {
      code: "F43.2",
      block: "F40-F48",
      name: "Anpassungsstörungen",
      enName: "Adjustment disorders",
      duration: "Beginn ≤ 1 Monat nach Belastung; Dauer meist ≤ 6 Monate (ausser F43.21 bis 2 Jahre)",
      summary: "Zustände subjektiver Bedrängnis und emotionaler Beeinträchtigung, die soziale Funktionen und Leistungen behindern und während des Anpassungsprozesses an eine entscheidende Lebensveränderung oder ein belastendes Lebensereignis auftreten.",
      groups: [
        {
          id: "f432_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Identifizierbare psychosoziale Belastung oder entscheidende Lebensveränderung (nicht von katastrophenartigem Ausmass wie bei PTBS — z.B. Trauerfall, Trennung, Migration, Jobverlust, körperliche Erkrankung)" },
            { id: "c2", text: "Beginn der Symptome innerhalb von 1 Monat nach dem belastenden Ereignis oder der Lebensveränderung" },
            { id: "c3", text: "Emotionale und/oder Verhaltenssymptome (depressive Stimmung, Angst, Besorgnis, Gefühl der Überforderung, Einschränkung der Alltagsbewältigung; bei Jugendlichen oft Störung des Sozialverhaltens), die ohne die Belastung nicht aufgetreten wären" },
            { id: "c4", text: "Dauer überschreitet in der Regel 6 Monate nach Ende der Belastung nicht (Ausnahme: längere depressive Reaktion F43.21 bis max. 2 Jahre)" }
          ]
        },
        {
          id: "f432_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Symptome erfüllen Vollkriterien einer spezifischeren Störung (z.B. depressive Episode F32 oder PTBS F43.1)" },
            { id: "e2", text: "Normale, kulturell angemessene Trauerreaktion ohne ungewöhnliche Ausprägung oder Dauer (< 6 Monate)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f432_5",
          label: "5. Stelle · Klinische Ausprägung",
          options: [
            { suffix: "", label: "F43.2 · Nicht näher bezeichnet" },
            { suffix: "0", label: "F43.20 · Kurze depressive Reaktion (≤ 1 Monat)" },
            { suffix: "1", label: "F43.21 · Längere depressive Reaktion (> 1 Mon., ≤ 2 Jahre)" },
            { suffix: "2", label: "F43.22 · Angst und depressive Reaktion gemischt" },
            { suffix: "3", label: "F43.23 · Vorwiegende Beeinträchtigung anderer Gefühle (Ärger, Sorge, Anspannung)" },
            { suffix: "4", label: "F43.24 · Vorwiegende Störung des Sozialverhaltens (z.B. Trauerreaktion Jugendlicher)" },
            { suffix: "5", label: "F43.25 · Gemischte Störung von Gefühlen und Sozialverhalten" },
            { suffix: "8", label: "F43.28 · Sonstige näher bezeichnete Symptome" }
          ]
        }
      ],
      includes: ["Kulturschock", "Trauerreaktion (abnorm/protrahiert)", "Hospitalismus bei Kindern"],
      excludes: ["Trennungsangst in der Kindheit (F93.0)", "Depressive Episode (F32)"],
      dd: [
        { code: "F32.0", note: "Depressive Episode: wenn Depressionskriterien voll erfüllt, F32 bevorzugen." },
        { code: "F43.1", note: "PTBS: katastrophenartiges Trauma + Intrusionen/Flashbacks." }
      ],
      codingNotes: "5. Stelle (.20–.28) wählt das vorherrschende Beschwerdebild. Trauerreaktionen normaler Intensität und Dauer < 6 Monate sind keine F43.2!",
      keywords: ["Anpassungsstörung", "Lebenskrise", "Trauerreaktion", "Trennung", "1 Monat", "6 Monate"]
    },
    {
      code: "F44.0",
      block: "F40-F48",
      name: "Dissoziative Amnesie",
      enName: "Dissociative amnesia",
      duration: "Akut bis anhaltend",
      summary: "Verlust der Erinnerung für meist wichtige aktuelle (oft traumatische oder belastende) Ereignisse, zu ausgedehnt für gewöhnliche Vergesslichkeit und ohne organische Hirnerkrankung.",
      groups: [
        dissocBaseGroup("f440"),
        {
          id: "f440_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Teilweise oder vollständige Amnesie für kürzliche traumatische oder belastende Ereignisse (oft selektiv für das belastende Thema)" },
            { id: "s2", text: "Ausmass der Amnesie geht klar über normale Vergesslichkeit oder Müdigkeit hinaus; keine organische Ursache, keine Intoxikation" }
          ]
        }
      ],
      includes: ["Psychogene Amnesie"],
      excludes: ["Organisches amnestisches Syndrom (F04)", "Substanzbedingtes amnestisches Syndrom (F1x.6)", "Postiktale Amnesie bei Epilepsie"],
      dd: [
        { code: "F04", note: "Organisches amnestisches Syndrom: anterograde Lernstörung + nachweisbare Hirnschädigung." },
        { code: "F44.1", note: "Dissoziative Fugue: Amnesie PLUS zielgerichtetes Weggehen." }
      ],
      codingNotes: "Abgrenzung von bewusster Simulation (Z76.5) erfordert sorgfältige klinische Längsschnittbeobachtung.",
      keywords: ["dissoziative Amnesie", "Erinnerungslücke", "psychogene Amnesie", "F44.0"]
    },
    {
      code: "F44.1",
      block: "F40-F48",
      name: "Dissoziative Fugue",
      enName: "Dissociative fugue",
      duration: "Stunden bis Tage (selten länger)",
      summary: "Alle Merkmale einer dissoziativen Amnesie PLUS ein anscheinend zielgerichtetes Weggehen über den gewohnten Alltagsbereich hinaus bei äusserlich erhaltener Selbstversorgung.",
      groups: [
        dissocBaseGroup("f441"),
        {
          id: "f441_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Alle Merkmale einer dissoziativen Amnesie (F44.0)" },
            { id: "s2", text: "Zielgerichtetes Weggehen (Reisen) über die gewohnte Alltagsumgebung hinaus, oft an früher bekannte oder emotional bedeutsame Orte" },
            { id: "s3", text: "Aufrechterhaltung der grundlegenden Selbstversorgung (Essen, Waschen) und einfachen sozialen Interaktion (auf Fremde wirkt das Verhalten oft völlig unauffällig; gelegentlich Annahme einer neuen Identität)" }
          ]
        }
      ],
      includes: ["Psychogene Fugue"],
      excludes: ["Postiktale Fugue bei Epilepsie (G40)"],
      dd: [
        { code: "F44.0", note: "Dissoziative Amnesie ohne Ortswechsel." }
      ],
      codingNotes: "Epileptische Fugue (EEG/Anamnese) immer sicher ausschliessen.",
      keywords: ["dissoziative Fugue", "Weglaufen", "Amnesie", "F44.1"]
    },
    {
      code: "F44.2",
      block: "F40-F48",
      name: "Dissoziativer Stupor",
      enName: "Dissociative stupor",
      duration: "Vorübergehend",
      summary: "Beträchtliche Verringerung oder Fehlen willkürlicher Bewegungen und normaler Reaktionen auf äussere Reize (Licht, Geräusche, Berührung) bei erhaltenem Muskeltonus, normaler Atmung und psychogener Auslösung.",
      groups: [
        dissocBaseGroup("f442"),
        {
          id: "f442_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Ausgeprägte Verminderung oder Fehlen willkürlicher Bewegungen, Sprache und Reaktionen auf Licht, Geräusche und Berührung über längere Zeit (Person liegt/sitzt meist reglos)" },
            { id: "s2", text: "Normaler Muskeltonus, normale Haltung und Atmung (ggf. koordinierte Augenbewegungen) — weder Schlaf noch Bewusstlosigkeit" },
            { id: "s3", text: "Ausschluss von katatoner Schizophrenie (F20.2), depressivem (F32.3) oder manischem Stupor (F30.2) und organischem Stupor (F06.1)" }
          ]
        }
      ],
      includes: ["Psychogener Stupor"],
      excludes: ["Katatoner Stupor (F20.2)", "Depressiver Stupor (F32.3)", "Organische katatone Störung (F06.1)"],
      dd: [
        { code: "F20.2", note: "Katatone Schizophrenie." },
        { code: "F32.3", note: "Depressiver Stupor." }
      ],
      codingNotes: "Organische und schwere psychotische/depressive Ursachen zwingend ausschliessen.",
      keywords: ["dissoziativer Stupor", "Reglosigkeit", "psychogener Stupor", "F44.2"]
    },
    {
      code: "F44.4",
      block: "F40-F48",
      name: "Dissoziative Bewegungs-, Krampf- und Sensibilitätsstörungen (Konversionsstörungen F44.4–F44.7)",
      enName: "Dissociative motor, convulsion and sensory disorders",
      duration: "Akut bis chronisch",
      summary: "Teilweiser oder vollständiger Verlust der normalen Kontrolle über Körperbewegungen (F44.4), dissoziative Krampfanfälle (F44.5), dissoziative Sensibilitäts-/Empfindungsstörungen (F44.6) oder gemischt (F44.7) ohne erklärenden neurologischen Befund.",
      groups: [
        dissocBaseGroup("f444"),
        {
          id: "f444_spec",
          title: "Klinisches Bild (mind. 1 Bereich erforderlich)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "F44.4 Dissoziative Bewegungsstörung: Lähmung (vollständig/teilweise), Ataxie/Astasie-Abasie, Aphonie, Dysphonie, Tremor oder Koordinationsverlust ohne neurologische Läsion" },
            { id: "s2", text: "F44.5 Dissoziative Krampfanfälle (Pseudoanfälle): epilepsieähnliche Bewegungen, meist ohne Zungenbiss, schwere Sturzverletzungen oder Urininkontinenz; Bewusstsein erhalten oder träumerisch-stuporös" },
            { id: "s3", text: "F44.6 Dissoziative Sensibilitäts-/Empfindungsstörung: Sensibilitätsverlust mit anatomisch unplausiblen Grenzen (z.B. Handschuh-/Strumpfform) oder Verlust von Sehen (Tunnelsehen), Hören, Riechen ohne organischen Schaden" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f444_sub",
          label: "Exakter 4.-Stellen-Code (F44.4–F44.7)",
          options: [
            { suffix: "", label: "F44.4 · Dissoziative Bewegungsstörung" },
            { suffix: " (→ F44.5)", label: "F44.5 · Dissoziative Krampfanfälle" },
            { suffix: " (→ F44.6)", label: "F44.6 · Dissoziative Sensibilitäts- & Empfindungsstörungen" },
            { suffix: " (→ F44.7)", label: "F44.7 · Dissoziative Störung gemischt" }
          ]
        }
      ],
      includes: ["Psychogene Aphonie/Lähmung (F44.4)", "Psychogene nicht-epileptische Anfälle / PNES (F44.5)", "Psychogene Taubheit/Blindheit (F44.6)"],
      excludes: ["Somatisierungsstörung (F45.0)", "Artifizielle Störung (F68.1)"],
      dd: [
        { code: "F45.0", note: "Somatisierungsstörung: chronisch ≥ 2 Jahre multiple wechselnde körperliche Beschwerden." },
        { code: "F68.1", note: "Artifizielle Störung: absichtliches Erzeugen/Vortäuschen von Symptomen." }
      ],
      codingNotes: "Neurologische Ausschlussdiagnostik (insbes. MS, Myasthenie, Epilepsie) ist unverzichtbar! Für Trance-/Besessenheitszustände F44.3 und für Multiple Persönlichkeitsstörung/DIS F44.81 codieren.",
      keywords: ["Konversionsstörung", "dissoziative Lähmung", "Pseudoanfälle", "PNES", "Aphonie", "F44.4", "F44.5", "F44.6", "F44.7"]
    },
    {
      code: "F44.8",
      block: "F40-F48",
      name: "Sonstige dissoziative Störungen (inkl. Ganser-Syndrom F44.80 & Multiple Persönlichkeit F44.81)",
      enName: "Other dissociative [conversion] disorders (incl. Ganser & Multiple personality disorder)",
      duration: "Variabel",
      summary: "Umfasst das Ganser-Syndrom (F44.80: Vorbeireden), die Multiple Persönlichkeitsstörung / Dissoziative Identitätsstörung (F44.81) und vorübergehende dissoziative Störungen der Kindheit/Jugend (F44.82).",
      groups: [
        dissocBaseGroup("f448"),
        {
          id: "f448_spec",
          title: "Spezifisches Syndrom (mind. 1 zutreffend)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "F44.80 Ganser-Syndrom: «Vorbeireden» (approximative Antworten), meist begleitet von weiteren dissoziativen Symptomen in schwerer Belastungssituation" },
            { id: "s2", text: "F44.81 Multiple Persönlichkeitsstörung (DIS): Bestehen von zwei oder mehr unterscheidbaren Persönlichkeiten innerhalb eines Individuums (jeweils nur eine manifest), jede mit eigenen Erinnerungen/Verhaltensweisen, meist Amnesie für andere Teilpersönlichkeiten" },
            { id: "s3", text: "F44.82 / F44.88: Vorübergehende dissoziative Störung der Kindheit/Jugend oder psychogene Verwirrtheit / Dämmerzustand" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f448_5",
          label: "5. Stelle · Spezifische Form",
          options: [
            { suffix: "", label: "F44.8 · Nicht näher differenziert" },
            { suffix: "0", label: "F44.80 · Ganser-Syndrom" },
            { suffix: "1", label: "F44.81 · Multiple Persönlichkeitsstörung (DIS)" },
            { suffix: "2", label: "F44.82 · Vorübergehende dissoziative Störung der Kindheit/Jugend" },
            { suffix: "8", label: "F44.88 · Sonstige näher bezeichnete dissoziative Störungen (Dämmerzustand)" }
          ]
        }
      ],
      includes: ["Dissoziative Identitätsstörung (F44.81)", "Ganser-Syndrom (F44.80)", "Psychogener Dämmerzustand (F44.88)"],
      excludes: ["Depersonalisations-Derealisationssyndrom (F48.1)"],
      dd: [
        { code: "F48.1", note: "Depersonalisation/Derealisation: keine getrennten Identitäten oder Amnesien." },
        { code: "F60.31", note: "Borderline-Persönlichkeitsstörung: Identitätsunsicherheit, aber keine amnestischen Wechsel zwischen getrennten Persönlichkeiten." }
      ],
      codingNotes: "Für Trance- und Besessenheitszustände separaten Code F44.3 verwenden.",
      keywords: ["Multiple Persönlichkeit", "DIS", "Ganser-Syndrom", "Vorbeireden", "Dämmerzustand", "F44.81"]
    },
    {
      code: "F45.0",
      block: "F40-F48",
      name: "Somatisierungsstörung",
      enName: "Somatization disorder",
      duration: "≥ 2 Jahre",
      summary: "Multiple, wiederholt auftretende und häufig wechselnde körperliche Symptome (gastrointestinal, kardiovaskulär, urogenital, Haut/Schmerz) über mindestens 2 Jahre ohne ausreichende somatische Erklärung, mit hartnäckiger Weigerung, unauffällige Befunde zu akzeptieren.",
      groups: [
        {
          id: "f450_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Mindestens 2 Jahre lang anhaltende multiple und wechselnde körperliche Symptome (z.B. gastrointestinal, kardiopulmonal, urogenital, Haut/Schmerzen), für die keine ausreichende somatische Erklärung gefunden wurde" },
            { id: "b", text: "(b) Hartnäckige Weigerung, den Rat oder die Versicherung mehrerer Ärzt:innen zu akzeptieren, dass für die Symptome keine körperliche Erklärung vorliegt" },
            { id: "c", text: "(c) Gewisse Beeinträchtigung familiärer und sozialer Funktionen durch die Art der Symptome und das daraus resultierende Verhalten" }
          ]
        },
        {
          id: "f450_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Symptome bestehen kürzer als 2 Jahre oder sind weniger vielfältig (→ F45.1 Undifferenzierte somatoforme Störung)" },
            { id: "e2", text: "Körperliche Erkrankung erklärt die Beschwerden ausreichend; oder Schizophrenie (F20)/Depression (F32) mit somatischem Wahn" }
          ]
        }
      ],
      includes: ["Briquet-Syndrom", "Multiple psychosomatische Störung"],
      excludes: ["Undifferenzierte somatoforme Störung (F45.1)", "Hypochondrische Störung (F45.2)", "Artifizielle Störung (F68.1)"],
      dd: [
        { code: "F45.2", note: "Hypochondrie: Fokus liegt auf der Angst/Überzeugung einer bestimmten schweren Krankheit, nicht auf den Symptomen selbst." },
        { code: "F45.1", note: "Undifferenzierte somatoforme Störung: < 2 Jahre oder unvollständiges Bild." }
      ],
      codingNotes: "Typischer Beginn meist im frühen Erwachsenenalter; häufig komorbide Angst, Depression und Medikamentenabhängigkeit.",
      keywords: ["Somatisierungsstörung", "Briquet", "2 Jahre", "wechselnde körperliche Symptome", "Doctor-Hopping"]
    },
    {
      code: "F45.1",
      block: "F40-F48",
      name: "Undifferenzierte somatoforme Störung",
      enName: "Undifferentiated somatoform disorder",
      duration: "Mindestens mehrere Monate (aber < 2 Jahre oder nicht alle F45.0-Kriterien)",
      summary: "Vielfältige, wechselnde und hartnäckige körperliche Beschwerden ohne organische Ursache, welche jedoch das vollständige und typische klinische Bild der Somatisierungsstörung (F45.0) nicht erfüllen.",
      groups: [
        {
          id: "f451_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Zahlreiche, wechselnde oder hartnäckige körperliche Klagen ohne ausreichende somatische Erklärung" },
            { id: "c2", text: "Vollbild der Somatisierungsstörung (F45.0) wird nicht erreicht (z.B. Dauer < 2 Jahre, geringere Symptomzahl oder weniger dramatische Schilderung)" }
          ]
        }
      ],
      includes: ["Undifferenzierte psychosomatische Störung"],
      excludes: ["Somatisierungsstörung (F45.0)"],
      dd: [
        { code: "F45.0", note: "Somatisierungsstörung: ≥ 2 Jahre Vollbild." },
        { code: "F48.0", note: "Neurasthenie: primär geistige/körperliche Erschöpfbarkeit." }
      ],
      codingNotes: "Nur vergeben, wenn keine andere somatoforme Störung (F45.0, .2, .3, .4) spezifischer passt.",
      keywords: ["undifferenzierte somatoforme Störung", "körperliche Beschwerden", "F45.1"]
    },
    {
      code: "F45.2",
      block: "F40-F48",
      name: "Hypochondrische Störung",
      enName: "Hypochondriacal disorder",
      duration: "Anhaltend (mindestens mehrere Monate)",
      summary: "Beharrliche Beschäftigung mit der Möglichkeit, an einer oder mehreren schweren und fortschreitenden körperlichen Krankheiten zu leiden (inkl. nicht-wahnhafte Dysmorphophobie), trotz wiederholter negativer ärztlicher Abklärungen.",
      groups: [
        {
          id: "f452_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Anhaltende Überzeugung vom Vorhandensein mindestens einer ernsthaften körperlichen Krankheit, welche den Symptomen zugrunde liegt (auch wenn wiederholte Untersuchungen keine körperliche Ursache fanden) — ODER anhaltende Beschäftigung mit einer vermeintlichen Entstellung/Missbildung (Dysmorphophobie)" },
            { id: "b", text: "(b) Ständige Weigerung, den Rat und die Versicherung mehrerer Ärzt:innen zu akzeptieren, dass den Symptomen keine körperliche Krankheit oder Abnormität zugrunde liegt" }
          ]
        },
        {
          id: "f452_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Unkorrigierbarer bizarrer/somatischer Wahn im Rahmen einer Schizophrenie (F20), wahnhaften Störung (F22.0/F22.8) oder psychotischen Depression (F32.3)" },
            { id: "e2", text: "Angst entsteht nur im Rahmen akuter Panikattacken (→ F41.0)" }
          ]
        }
      ],
      includes: ["Körperdysmorphe Störung / Dysmorphophobie (nicht wahnhaft)", "Hypochondrische Neurose", "Hypochondrie", "Nosophobie"],
      excludes: ["Wahnhafte Dysmorphophobie (F22.8)", "Somatisierungsstörung (F45.0)"],
      dd: [
        { code: "F45.0", note: "Somatisierungsstörung: im Fokus stehen die Symptome selbst und deren Behandlung, nicht die Angst vor einer konkreten schweren Krankheit." },
        { code: "F22.8", note: "Wahnhafte Dysmorphophobie: völlig unkorrigierbare wahnhafte Überzeugung." }
      ],
      codingNotes: "Nach WHO ICD-10 ist die nicht-wahnhafte körperdysmorphe Störung (Dysmorphophobie) unter F45.2 eingeschlossen!",
      keywords: ["Hypochondrie", "Krankheitsangst", "Dysmorphophobie", "körperdysmorphe Störung", "Nosophobie"]
    },
    {
      code: "F45.3",
      block: "F40-F48",
      name: "Somatoforme autonome Funktionsstörung",
      enName: "Somatoform autonomic dysfunction",
      duration: "Anhaltend",
      summary: "Symptome werden vom Betroffenen so geschildert, als beruhten sie auf einer körperlichen Erkrankung eines überwiegend vegetativ innervierten Organsystems (Herz-Kreislauf, Magen-Darm, Atmung, Urogenital) ohne nachweisbare Organpathologie.",
      groups: [
        {
          id: "f453_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Anhaltende und belastende Symptome einer vegetativen Erregung (z.B. Herzklopfen, Schwitzen, Erröten, Zittern)" },
            { id: "b", text: "(b) Zusätzliche subjektive, unspezifische Symptome bezogen auf ein spezifisches Organ oder System (z.B. flüchtige Schmerzen, Brennen, Schwere, Engegefühl, Blähungen)" },
            { id: "c", text: "(c) Starke Beschäftigung mit und Leiden unter der Möglichkeit einer ernsthaften (oft unspezifischen) Störung des genannten Organs/Systems, das auf wiederholte ärztliche Erklärungen und Beruhigungen nicht anspricht" },
            { id: "d", text: "(d) Kein Nachweis einer wesentlichen strukturellen oder funktionellen Störung des betreffenden Organs oder Systems" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f453_5",
          label: "5. Stelle · Betroffenes Organsystem",
          options: [
            { suffix: "", label: "F45.3 · Nicht näher bezeichnet" },
            { suffix: "0", label: "F45.30 · Herz und Kreislaufsystem (Herzneurose, Da-Costa-Syndrom)" },
            { suffix: "1", label: "F45.31 · Oberes Verdauungssystem (Magenneurose, Aerophagie, psychogener Schluckauf)" },
            { suffix: "2", label: "F45.32 · Unteres Verdauungssystem (psychogener Reizdarm / Diarrhö)" },
            { suffix: "3", label: "F45.33 · Atmungssystem (psychogene Hyperventilation, Husten)" },
            { suffix: "4", label: "F45.34 · Urogenitalsystem (psychogene Dysurie, Pollakisurie)" },
            { suffix: "8", label: "F45.38 · Sonstige Organe oder Systeme" }
          ]
        }
      ],
      includes: ["Herzneurose (F45.30)", "Psychogene Hyperventilation (F45.33)", "Psychogenes Reizdarmsyndrom (F45.32)"],
      excludes: ["Psychologische Faktoren bei nachgewiesener organischer Krankheit (F54)"],
      dd: [
        { code: "F41.1", note: "Generalisierte Angststörung: Angst/Befürchtungen dominieren, nicht die Fixierung auf ein einzelnes vegetatives Organsystem." },
        { code: "F54", note: "F54: es liegt tatsächlich eine nachweisbare körperliche Krankheit vor (z.B. Asthma, Ulkus)." }
      ],
      codingNotes: "5. Stelle (.30–.38) bezeichnet das führende Organsystem.",
      keywords: ["Herzneurose", "Reizdarm", "Hyperventilation", "somatoform autonom", "vegetativ", "F45.3"]
    },
    {
      code: "F45.4",
      block: "F40-F48",
      name: "Anhaltende somatoforme Schmerzstörung",
      enName: "Persistent somatoform pain disorder",
      duration: "Anhaltend (in der Regel ≥ 6 Monate)",
      summary: "Andauernder, schwerer und quälender Schmerz, der durch einen physiologischen Prozess oder eine körperliche Störung nicht vollständig erklärt werden kann und in Verbindung mit emotionalen Konflikten oder psychosozialen Belastungen auftritt.",
      groups: [
        {
          id: "f454_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Andauernder, schwerer und quälender Schmerz (meist über Monate) steht ganz im Vordergrund" },
            { id: "c2", text: "Schmerz ist durch physiologische Prozesse oder eine körperliche Störung nicht vollständig erklärbar" },
            { id: "c3", text: "Auftreten in Verbindung mit emotionalen Konflikten oder psychosozialen Belastungen, die schwerwiegend genug sind, als wesentliche ursächliche Einflüsse zu gelten (häufig mit deutlich vermehrter Zuwendung/Unterstützung)" }
          ]
        },
        {
          id: "f454_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Schmerz im Rahmen einer depressiven Störung (F32/F33), Schizophrenie (F20) oder Somatisierungsstörung (F45.0)" },
            { id: "e2", text: "Rein muskulärer Spannungskopfschmerz oder bekannter psychophysiologischer Mechanismus (→ F54 + somatischer Code)" }
          ]
        }
      ],
      includes: ["Psychalgie", "Psychogener Rückenschmerz / Kopfschmerz", "Somatoforme Schmerzstörung"],
      excludes: ["Somatisierungsstörung (F45.0)", "Spannungskopfschmerz (G44.2)"],
      dd: [
        { code: "F45.0", note: "Somatisierungsstörung: multiple wechselnde Beschwerden neben Schmerzen." },
        { code: "F54", note: "Psychische Faktoren bei nachweisbarer körperlicher Erkrankung." }
      ],
      codingNotes: "In ICD-10-GM existiert zusätzlich F45.41 (Chronische Schmerzstörung mit somatischen und psychischen Faktoren).",
      keywords: ["Schmerzstörung", "somatoformer Schmerz", "Psychalgie", "chronischer Schmerz", "F45.4"]
    },
    {
      code: "F48.0",
      block: "F40-F48",
      name: "Neurasthenie",
      enName: "Neurasthenia",
      duration: "Anhaltend (mind. 3 Monate in Forschungskriterien)",
      summary: "Zwei sich überschneidende Typen: quälende geistige Ermüdbarkeit bereits nach geringer geistiger Anstrengung ODER körperliche Schwäche und Erschöpfung nach minimaler körperlicher Anstrengung, begleitet von Muskelschmerzen und Unfähigkeit zu entspannen.",
      groups: [
        {
          id: "f480_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Entweder anhaltende und quälende Klagen über gesteigerte geistige Ermüdbarkeit (Konzentrationsabfall, ablenkende Gedanken, Leistungsabfall) ODER über körperliche Schwäche und Erschöpfung schon nach minimaler Anstrengung" },
            { id: "c2", text: "Begleitet von unangenehmen körperlichen Symptomen wie Schwindelgefühl, Spannungskopfschmerzen, Muskelschmerzen, Schlafstörung, Reizbarkeit, Anhedonie oder Unfähigkeit zu entspannen" },
            { id: "c3", text: "Erholung durch normale Ruhe, Entspannung oder Ablenkung gelingt nicht oder nur extrem langsam" }
          ]
        },
        {
          id: "f480_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Depressive Episode (F32), Dysthymia (F34.1), Panikstörung (F41.0) oder GAS (F41.1) erfüllt — diese haben Vorrang!" },
            { id: "e2", text: "Organische Ursache (z.B. Postvirales Müdigkeitssyndrom G93.3, Hypothyreose, Anämie, F06.6)" }
          ]
        }
      ],
      includes: ["Ermüdungssyndrom (nicht-organisch)"],
      excludes: ["Postvirales Müdigkeitssyndrom (G93.3)", "Organische emotional labile Störung (F06.6)", "Burnout (Z73)"],
      dd: [
        { code: "F32.0", note: "Depressive Episode: hat Vorrang, wenn Depressionskriterien erfüllt sind." },
        { code: "F41.1", note: "GAS: hat Vorrang bei dominierender Angst." }
      ],
      codingNotes: "Nach WHO sind depressive Störungen und Angststörungen zuerst auszuschliessen.",
      keywords: ["Neurasthenie", "Erschöpfung", "Ermüdbarkeit", "F48.0"]
    },
    {
      code: "F48.1",
      block: "F40-F48",
      name: "Depersonalisations-Derealisationssyndrom",
      enName: "Depersonalization-derealization syndrome",
      duration: "Anhaltend oder wiederkehrend",
      summary: "Seltene eigenständige Störung, bei der Betroffene spontan klagen, dass die eigene geistige Aktivität, der Körper und/oder die Umgebung qualitativ verändert, unwirklich, fern oder automatisiert erscheinen — bei voller Realitätsprüfung.",
      groups: [
        {
          id: "f481_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Depersonalisation (Gefühl, die eigenen Gefühle/Erlebnisse seien losgelöst, fern, nicht wirklich eigen oder wie im Film/Automaten) UND/ODER Derealisation (Objekte, Menschen, Umgebung erscheinen unwirklich, fern, künstlich, farblos oder leblos)" },
            { id: "b", text: "(b) Einsicht und Realitätsprüfung bleiben vollständig erhalten: Betroffene wissen, dass es sich um eine subjektive Veränderung handelt und nicht um äussere Beeinflussung" },
            { id: "c", text: "(c) Klares Bewusstsein (kein toxischer Verwirrtheitszustand, keine Epilepsie)" }
          ]
        },
        {
          id: "f481_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Auftreten lediglich als sekundäres Symptom einer Schizophrenie (F20), Depression (F32), Panik-/Phobiestörung (F40/F41) oder Zwangsstörung (F42)" }
          ]
        }
      ],
      includes: ["Eigenständiges Depersonalisations-Derealisationssyndrom"],
      excludes: ["Sekundäre Depersonalisation bei Depression, Panikstörung oder Schizophrenie"],
      dd: [
        { code: "F20.0", note: "Schizophrenie: Verlust der Realitätsprüfung, Gefühl des von aussen Gemachten." },
        { code: "F41.0", note: "Panikstörung: Depersonalisation nur während akuter Panikattacken." }
      ],
      codingNotes: "Nur als Hauptdiagnose F48.1 codieren, wenn das Syndrom isoliert/primär und nicht im Rahmen einer anderen Störung auftritt.",
      keywords: ["Depersonalisation", "Derealisation", "Unwirklichkeitsgefühl", "wie im Film", "F48.1"]
    },

    /* ===================== F50–F59 ===================== */
    {
      code: "F50.0",
      block: "F50-F59",
      name: "Anorexia nervosa",
      enName: "Anorexia nervosa",
      duration: "Anhaltend",
      summary: "Absichtlich selbst herbeigeführter und/oder aufrechterhaltener Gewichtsverlust (BMI ≤ 17.5 kg/m²), ausgeprägte Körperschemastörung mit Angst vor Gewichtszunahme sowie endokrine Störung (Hypothalamus-Hypophysen-Gonaden-Achse).",
      groups: [
        {
          id: "f500_core",
          title: "Die 5 WHO-Kernkriterien der Anorexia nervosa (alle 5 erforderlich)",
          rule: "all",
          note: "Alle 5 Kriterien (a)–(e) sind für die sichere Diagnose F50.0 erforderlich (sonst F50.1 Atypische Anorexia nervosa prüfen).",
          items: [
            { id: "a", text: "(a) Körpergewicht mindestens 15 % unter dem erwarteten Gewicht (entweder durch Gewichtsverlust oder nie erreicht) ODER Quetelet-Index (BMI) ≤ 17.5 kg/m² (bei Kindern/Jugendlichen Ausbleiben der zu erwartenden Gewichtszunahme)" },
            { id: "b", text: "(b) Der Gewichtsverlust ist selbst herbeigeführt durch Vermeidung «fettmachender» Speisen UND mindestens eine der folgenden Massnahmen: selbstinduziertes Erbrechen, selbstinduziertes Abführen, übertriebene körperliche Aktivität, Gebrauch von Appetitzüglern oder Diuretika" },
            { id: "c", text: "(c) Körperschemastörung in Form einer spezifischen psychischen Störung: Angst, zu dick zu werden, besteht als tiefverwurzelte überwertige Idee; Betroffene legen eine sehr niedrige Gewichtsschwelle für sich selbst fest" },
            { id: "d", text: "(d) Umfassende endokrine Störung der Hypothalamus-Hypophysen-Gonaden-Achse: bei Frauen als Amenorrhö (ausser unter hormoneller Kontrazeption/Substitution), bei Männern als Libido- und Potenzverlust (ggf. erhöhte GH-/Cortisolspiegel, veränderte T3/Insulin-Werte)" },
            { id: "e", text: "(e) Bei Beginn vor der Pubertät ist die Abfolge der pubertären Entwicklungsschritte verzögert oder gehemmt (Wachstumsstopp, ausbleibende Brustentwicklung/primäre Amenorrhö bzw. kindliche Genitalien)" }
          ]
        },
        {
          id: "f500_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Gewichtsverlust durch organische Erkrankung, depressive Appetitlosigkeit (F32) oder Vergiftungswahn (F20)" }
          ]
        }
      ],
      includes: ["Magersucht", "Anorexia nervosa (restriktiver oder Purging-Typ)"],
      excludes: ["Atypische Anorexia nervosa (F50.1)", "Psychogener Appetitverlust (F50.8)", "Bulimia nervosa (F50.2)"],
      dd: [
        { code: "F50.1", note: "Atypische Anorexia nervosa: ein oder mehrere Kernkriterien (z.B. Amenorrhö oder starkes Untergewicht) fehlen." },
        { code: "F50.2", note: "Bulimia nervosa: meist Normalgewicht, im Vordergrund Essanfälle und Gegenmassnahmen." }
      ],
      codingNotes: "In ICD-10-GM Unterteilung in F50.00 (restriktiv) und F50.01 (aktiv/Purging). Hinweis: Kriterium (e) trifft nur bei präpubertärem Beginn zu (bei postpubertärem Beginn als nicht anwendbar / erfüllt werten).",
      keywords: ["Anorexia nervosa", "Magersucht", "BMI 17.5", "Amenorrhö", "Körperschemastörung", "Gewichtsverlust"]
    },
    {
      code: "F50.1",
      block: "F50-F59",
      name: "Atypische Anorexia nervosa",
      enName: "Atypical anorexia nervosa",
      duration: "Anhaltend",
      summary: "Störungen, die einige Kernmerkmale der Anorexia nervosa (F50.0) erfüllen, wobei aber ein oder mehrere Schlüsselsymptome (z.B. Amenorrhö oder ausgeprägtes Untergewicht ≤ 17.5) fehlen.",
      groups: [
        {
          id: "f501_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Typisches klinisches Gesamtbild einer Anorexia nervosa (restriktives Essverhalten, Angst vor Gewichtszunahme, Körperschemastörung)" },
            { id: "c2", text: "Ein oder mehrere der strengen F50.0-Kernkriterien (z.B. Amenorrhö oder BMI ≤ 17.5) sind nicht vollständig erfüllt (bzw. alle sind nur in milder Ausprägung vorhanden)" }
          ]
        }
      ],
      includes: ["Subsyndromale / atypische Magersucht"],
      excludes: ["Vollbild Anorexia nervosa (F50.0)"],
      dd: [
        { code: "F50.0", note: "Vollbild Anorexia nervosa." },
        { code: "F50.3", note: "Atypische Bulimia nervosa." }
      ],
      codingNotes: "Nicht verwenden, wenn Gewichtsverlust durch eine körperliche Erkrankung verursacht wird.",
      keywords: ["atypische Anorexie", "F50.1", "Essstörung"]
    },
    {
      code: "F50.2",
      block: "F50-F59",
      name: "Bulimia nervosa",
      enName: "Bulimia nervosa",
      duration: "Wiederholte Essanfälle (Forschungskriterien: mind. 2×/Woche über ≥ 3 Monate)",
      summary: "Syndrom gekennzeichnet durch wiederholte Anfälle von Heisshunger (Essattacken) und übertriebene Beschäftigung mit der Kontrolle des Körpergewichts, gefolgt von extremen Gegenmassnahmen (Erbrechen, Laxanzien, Fasten).",
      groups: [
        {
          id: "f502_core",
          title: "Die 3 WHO-Kernkriterien der Bulimia nervosa (alle 3 erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Andauernde Beschäftigung mit Essen, unwiderstehliche Gier nach Nahrungsmitteln sowie wiederholte Essattacken, bei denen grosse Mengen Nahrung in sehr kurzer Zeit konsumiert werden (mit Gefühl des Kontrollverlusts)" },
            { id: "b", text: "(b) Versuch, dem dickmachenden Effekt der Nahrung entgegenzusteuern durch mind. 1 Massnahme: selbstinduziertes Erbrechen, Missbrauch von Abführmitteln, zeitweilige Hungerperioden, Gebrauch von Appetitzüglern, Schilddrüsenpräparaten oder Diuretika (bei Diabetiker:innen Vernachlässigung der Insulinbehandlung)" },
            { id: "c", text: "(c) Krankhafte Furcht, dick zu werden; Betroffene setzen sich eine scharf definierte Gewichtsgrenze deutlich unterhalb des prämorbiden oder medizinisch gesunden Gewichts (häufig Vorgeschichte einer Anorexia nervosa)" }
          ]
        },
        {
          id: "f502_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Vollbild einer Anorexia nervosa mit Untergewicht BMI ≤ 17.5 liegt aktuell vor (→ F50.0 hat Vorrang!)" }
          ]
        }
      ],
      includes: ["Bulimie o.n.A.", "Ess-Brech-Sucht"],
      excludes: ["Anorexia nervosa mit Essanfällen/Erbrechen bei BMI ≤ 17.5 (F50.0)", "Atypische Bulimia nervosa (F50.3)"],
      dd: [
        { code: "F50.0", note: "Anorexia nervosa (Purging-Typ): bei BMI ≤ 17.5 immer Anorexie codieren!" },
        { code: "F50.3", note: "Atypische Bulimia nervosa: ein Kernmerkmal fehlt." }
      ],
      codingNotes: "Elektrolytstörungen (Hypokaliämie!), Zahnschmelzschäden und Speicheldrüsenschwellung somatisch prüfen.",
      keywords: ["Bulimia nervosa", "Bulimie", "Essanfälle", "Erbrechen", "Laxanzien", "Heisshunger"]
    },
    {
      code: "F50.3",
      block: "F50-F59",
      name: "Atypische Bulimia nervosa",
      enName: "Atypical bulimia nervosa",
      duration: "Anhaltend",
      summary: "Störungen mit typischen Merkmalen der Bulimia nervosa (F50.2), wobei jedoch ein oder mehrere Hauptmerkmale fehlen (z.B. Essanfälle ohne Erbrechen/übermässige Sorge um Figur oder normales/erhöhtes Gewicht ohne strenge Gewichtsgrenze).",
      groups: [
        {
          id: "f503_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederholte Essattacken und/oder kompensatorisches Verhalten entsprechend einem bulimischen Gesamtbild" },
            { id: "c2", text: "Ein oder mehrere Kernkriterien von F50.2 sind nicht vollständig erfüllt" }
          ]
        }
      ],
      includes: ["Binge-Eating-ähnliche oder subsyndromale Bulimie"],
      excludes: ["Vollbild Bulimia nervosa (F50.2)", "Essattacken bei anderen psychischen Störungen (F50.4)"],
      dd: [
        { code: "F50.2", note: "Vollbild Bulimia nervosa." },
        { code: "F50.4", note: "Essattacken als Reaktion auf belastende Ereignisse (z.B. Trauer, Unfall) mit Übergewicht." }
      ],
      codingNotes: "Für reaktives Überessen nach Belastungen F50.4, für psychogenes Erbrechen (z.B. bei dissoziativer/hypochondrischer Störung) F50.5 verwenden.",
      keywords: ["atypische Bulimie", "Binge Eating", "F50.3", "F50.4"]
    },
    {
      code: "F51.0",
      block: "F50-F59",
      name: "Nichtorganische Insomnie",
      enName: "Nonorganic insomnia",
      duration: "Mindestens 3× pro Woche über mindestens 1 Monat",
      summary: "Ungenügende Schlafdauer und/oder Schlafqualität über längere Zeit (Einschlafstörung, Durchschlafstörung oder frühmorgendliches Erwachen) mit deutlicher Tagesbeeinträchtigung und ohne primäre körperliche oder andere psychische Ursache.",
      groups: [
        {
          id: "f510_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Einschlafstörungen, Durchschlafstörungen oder schlechte Schlafqualität" },
            { id: "b", text: "(b) Schlafstörung tritt mindestens 3-mal pro Woche über mindestens 1 Monat auf" },
            { id: "c", text: "(c) Überwiegende Beschäftigung mit der Schlaflosigkeit und nachts sowie tagsüber übertriebene Sorge über deren negative Konsequenzen" },
            { id: "d", text: "(d) Die unbefriedigende Schlafdauer oder -qualität verursacht deutlichen Leidensdruck oder stört Alltags- und Berufsaktivitäten" }
          ]
        },
        {
          id: "f510_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Schlafstörung ist nur Symptom einer anderen psychischen Störung (z.B. Depression F32, GAS F41.1), organischen Schlafstörung (Schlafapnoe G47.3, Restless Legs) oder Substanzwirkung (F1x)" }
          ]
        }
      ],
      includes: ["Primäre nichtorganische Schlaflosigkeit"],
      excludes: ["Organische Insomnie (G47.0)", "Schlafapnoe (G47.3)"],
      dd: [
        { code: "F32.1", note: "Depressive Episode: Insomnie/Früherwachen ist häufiges Depressionssymptom (F51.0 nur zusätzlich, wenn Insomnie eigenständig im Fokus steht)." },
        { code: "F51.2", note: "Nichtorganische Störung des Schlaf-Wach-Rhythmus." }
      ],
      codingNotes: "Nur als Hauptdiagnose codieren, wenn Insomnie das primäre und eigenständige klinische Problem darstellt.",
      keywords: ["Insomnie", "Schlaflosigkeit", "Einschlafstörung", "Durchschlafstörung", "3x pro Woche", "1 Monat"]
    },
    {
      code: "F51.1",
      block: "F50-F59",
      name: "Nichtorganische Hypersomnie",
      enName: "Nonorganic hypersomnia",
      duration: "Täglich über > 1 Monat (oder wiederkehrend in kürzeren Perioden)",
      summary: "Exzessive Tagesschläfrigkeit und Schlafanfälle (nicht durch Schlafmangel erklärbar) oder verlängerter Übergang zum vollen Wachzustand (Schlaftrunkenheit) ohne organische Ursache (z.B. Narkolepsie, Schlafapnoe).",
      groups: [
        {
          id: "f511_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Exzessive Tagesschläfrigkeit oder Schlafanfälle (nicht durch ungenügende Nachtschlafdauer bedingt) ODER verlängerter Übergang bis zum vollen Wachzustand nach dem Aufwachen (Schlaftrunkenheit)" },
            { id: "b", text: "(b) Auftreten täglich über mehr als 1 Monat (oder wiederkehrend über kürzere Perioden) mit deutlichem Leidensdruck oder Beeinträchtigung im Alltag" },
            { id: "c", text: "(c) Keine Zusatzsymptome einer Narkolepsie (Kataplexie, Schlaflähmung, hypnagoge Halluzinationen) und keine klinischen Hinweise auf Schlafapnoe" },
            { id: "d", text: "(d) Fehlen einer neurologischen oder internistischen Erkrankung, welche die Tagesschläfrigkeit erklärt" }
          ]
        }
      ],
      includes: ["Psychogene Hypersomnie"],
      excludes: ["Narkolepsie (G47.4)", "Schlafapnoe (G47.3)", "Kleine-Levin-Syndrom (G47.8)"],
      dd: [
        { code: "F32.1", note: "Depressive Episode (v.a. atypische/bipolare Depression) kann mit Hypersomnie einhergehen." }
      ],
      codingNotes: "Narkolepsie und obstruktive Schlafapnoe immer medizinisch ausschliessen!",
      keywords: ["Hypersomnie", "Tagesschläfrigkeit", "Schlaftrunkenheit", "F51.1"]
    },
    {
      code: "F51.2",
      block: "F50-F59",
      name: "Nichtorganische Störung des Schlaf-Wach-Rhythmus",
      enName: "Nonorganic disorder of the sleep-wake schedule",
      duration: "Nahezu täglich über ≥ 1 Monat",
      summary: "Mangelnde Synchronität zwischen dem individuellen Schlaf-Wach-Rhythmus und dem gesellschaftlich/umgebungsbedingt erwünschten Rhythmus, führend zu Schlaflosigkeit zur Hauptschlafzeit und Schläfrigkeit am Tag.",
      groups: [
        {
          id: "f512_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "a", text: "(a) Schlaf-Wach-Muster des Betroffenen stimmt nicht mit dem in der Umgebung üblichen und gewünschten Rhythmus überein" },
            { id: "b", text: "(b) Folge ist Schlaflosigkeit während der Hauptschlafperiode und Hypersomnie während der Wachperiode, nahezu täglich über mindestens 1 Monat (oder wiederkehrend)" },
            { id: "c", text: "(c) Unbefriedigende Schlafdauer/-qualität/-zeitpunkte verursachen deutlichen Leidensdruck oder Beeinträchtigung im Alltag" }
          ]
        }
      ],
      includes: ["Psychogene Umkehr des zirkadianen Rhythmus", "Schlafphasenverzögerung (nichtorganisch)"],
      excludes: ["Organische Störung des Schlaf-Wach-Rhythmus (G47.2)"],
      dd: [
        { code: "F51.0", note: "Insomnie: Schlafzeiten normal, aber Ein-/Durchschlafen gestört." }
      ],
      codingNotes: "Schichtarbeit und Jetlag berücksichtigen.",
      keywords: ["Schlaf-Wach-Rhythmus", "zirkadian", "Schlafphasen", "F51.2"]
    },
    {
      code: "F51.3",
      block: "F50-F59",
      name: "Parasomnien: Schlafwandeln (F51.3), Pavor nocturnus (F51.4), Albträume (F51.5)",
      enName: "Sleepwalking (F51.3), Sleep terrors (F51.4), Nightmares (F51.5)",
      duration: "Wiederholte Episoden mit Leidensdruck oder Gefährdung",
      summary: "Umfasst die nichtorganischen Parasomnien: Schlafwandeln (F51.3, Tiefschlaf/Amnesie), Pavor nocturnus (F51.4, nächtliches Aufschrecken mit Panikschrei & Amnesie im Tiefschlaf) und Albträume (F51.5, REM-Schlaf mit raschem Erwachen & detaillierter Erinnerung).",
      groups: [
        {
          id: "f513_spec",
          title: "Spezifische Parasomnie-Kriterien (zutreffenden Typ markieren)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "F51.3 Schlafwandeln (Somnambulismus): Wiederholtes Aufstehen und Umhergehen im ersten Schlafdrittel (Tiefschlaf), leerer starrer Blick, kaum ansprechbar/erweckbar, nach Erwachen Amnesie für Episode" },
            { id: "s2", text: "F51.4 Pavor nocturnus (Nächtliches Aufschrecken): Wiederholtes Aufwachen im ersten Schlafdrittel mit Panikschrei, starker Angst, vegetativer Erregung (Tachykardie, Schwitzen), kaum tröstbar, Dauer 1–10 Min., weitgehende Amnesie am Morgen" },
            { id: "s3", text: "F51.5 Albträume (Angstträume): Wiederholtes Erwachen (meist 2. Nachthälfte / REM-Schlaf) mit detaillierter, lebhafter Erinnerung an extrem beängstigende Träume (Gefahr für Leben/Sicherheit/Selbstwert), sofortige volle Wachheit und Orientierung, deutlicher Leidensdruck" }
          ]
        },
        {
          id: "f513_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Nächtliche Epilepsie (z.B. Temporallappen-/Frontallappenepilepsie) oder substanzinduziertes Phänomen" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f513_sub",
          label: "Exakter 4.-Stellen-Code (F51.3 / F51.4 / F51.5)",
          options: [
            { suffix: "", label: "F51.3 · Schlafwandeln (Somnambulismus)" },
            { suffix: " (→ F51.4)", label: "F51.4 · Pavor nocturnus" },
            { suffix: " (→ F51.5)", label: "F51.5 · Albträume (Angstträume)" }
          ]
        }
      ],
      includes: ["Somnambulismus (F51.3)", "Pavor nocturnus (F51.4)", "Angstträume (F51.5)"],
      excludes: ["PTBS-Alpträume primär unter F43.1 codieren"],
      dd: [
        { code: "F43.1", note: "PTBS: wiederholte Trauma-Alpträume mit Intrusionen am Tag." }
      ],
      codingNotes: "Zentrale klinische Trennung: Pavor nocturnus = 1. Nachthälfte (NREM), schwer erweckbar, Amnesie. Albträume = 2. Nachthälfte (REM), sofort wach & orientiert, klare Erinnerung!",
      keywords: ["Schlafwandeln", "Somnambulismus", "Pavor nocturnus", "Albträume", "Parasomnie", "REM", "Tiefschlaf"]
    },
    {
      code: "F52.0",
      block: "F50-F59",
      name: "Nichtorganische sexuelle Funktionsstörungen (F52.0–F52.7)",
      enName: "Sexual dysfunction, not caused by organic disorder or disease",
      duration: "Anhaltend oder wiederkehrend (nicht bloss vereinzelt)",
      summary: "Unfähigkeit, an einer sexuellen Beziehung wie gewünscht teilzunehmen — fehlendes Verlangen (.0), Aversion/mangelnde Befriedigung (.1), Versagen genitaler Reaktionen (.2), Orgasmusstörung (.3), Ejaculatio praecox (.4), Vaginismus (.5), Dyspareunie (.6) oder gesteigertes Verlangen (.7).",
      groups: [
        {
          id: "f520_core",
          title: "Allgemeine Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Spezifische sexuelle Funktionsstörung (entsprechend dem unten gewählten 4.-Stellen-Code F52.0–F52.7) tritt häufig oder anhaltend auf (nicht nur vereinzelt) und verursacht Leidensdruck" },
            { id: "c2", text: "Nicht vollständig erklärbar durch organische Erkrankung, Medikamente/Substanzen (z.B. SSRI, Alkohol) oder eine andere vorherrschende psychische Störung (z.B. schwere Depression)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f520_sub",
          label: "Exakter 4.-Stellen-Code (F52.0–F52.7)",
          options: [
            { suffix: "", label: "F52.0 · Mangel oder Verlust von sexuellem Verlangen" },
            { suffix: " (→ F52.10)", label: "F52.10 · Sexuelle Aversion" },
            { suffix: " (→ F52.11)", label: "F52.11 · Mangelnde sexuelle Befriedigung" },
            { suffix: " (→ F52.2)", label: "F52.2 · Versagen genitaler Reaktionen (Erektions-/Lubrikationsstörung)" },
            { suffix: " (→ F52.3)", label: "F52.3 · Orgasmusstörung" },
            { suffix: " (→ F52.4)", label: "F52.4 · Ejaculatio praecox" },
            { suffix: " (→ F52.5)", label: "F52.5 · Nichtorganischer Vaginismus" },
            { suffix: " (→ F52.6)", label: "F52.6 · Nichtorganische Dyspareunie" },
            { suffix: " (→ F52.7)", label: "F52.7 · Gesteigertes sexuelles Verlangen" }
          ]
        }
      ],
      includes: ["Erektile Dysfunktion (nichtorganisch, F52.2)", "Vaginismus (F52.5)", "Dyspareunie (F52.6)", "Libidoverlust (F52.0)"],
      excludes: ["Organische sexuelle Dysfunktion (N48/N94)", "Störungen der Sexualpräferenz (F65)"],
      dd: [
        { code: "F32.1", note: "Depressive Episode: Libidoverlust oft sekundär zur Depression." }
      ],
      codingNotes: "Vor Vergabe von F52 immer somatische Ursachen (Gefässe, Hormone, Neurologie) und Medikations-Nebenwirkungen (SSRI, Antipsychotika, Betablocker) ausschliessen.",
      keywords: ["sexuelle Funktionsstörung", "Libidoverlust", "Erektionsstörung", "Vaginismus", "Dyspareunie", "Ejaculatio praecox", "F52"]
    },
    {
      code: "F53.0",
      block: "F50-F59",
      name: "Psychische oder Verhaltensstörungen im Wochenbett (F53.0 leicht / F53.1 schwer)",
      enName: "Mental and behavioural disorders associated with the puerperium, not elsewhere classified",
      duration: "Beginn innerhalb von 6 Wochen nach Entbindung",
      summary: "Nur verwenden für psychische Störungen im Zusammenhang mit dem Wochenbett (Beginn ≤ 6 Wochen post partum), die nicht die Kriterien für eine anderweitig klassifizierbare Störung (z.B. F32, F23) erfüllen oder bei denen ungenügende Informationen vorliegen.",
      groups: [
        {
          id: "f530_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Beginn der psychischen Störung innerhalb von 6 Wochen nach einer Entbindung (Wochenbett)" },
            { id: "c2", text: "Kriterien für spezifischere Kategorien (z.B. F32 Depressive Episode oder F23 Akute Psychose) sind nicht vollständig erfüllt oder nicht ausreichend dokumentierbar" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f530_sub",
          label: "Schweregrad",
          options: [
            { suffix: "", label: "F53.0 · Leichte psychische/Verhaltensstörungen im Wochenbett (postnatale/postpartale Depression o.n.A.)" },
            { suffix: " (→ F53.1)", label: "F53.1 · Schwere psychische/Verhaltensstörungen im Wochenbett (Wochenbettpsychose o.n.A.)" }
          ]
        }
      ],
      includes: ["Postpartale Depression o.n.A. (F53.0)", "Wochenbettpsychose o.n.A. (F53.1)"],
      excludes: ["Vollständig diagnostizierbare depressive Episode (F32) oder akute Psychose (F23) — diese bevorzugt codieren!"],
      dd: [
        { code: "F32.1", note: "Depressive Episode: WHO empfiehlt, wann immer möglich direkt F32/F33/F23 zu codieren (plus O99.3)." },
        { code: "F23.0", note: "Akute polymorphe Psychose im Wochenbett." }
      ],
      codingNotes: "WHO-Regel: F53 ist eine Ausweichkategorie! Wenn volle Kriterien einer Depression (F32) oder Psychose (F23) erfüllt sind, vorrangig diese codieren.",
      keywords: ["Wochenbett", "postpartale Depression", "Wochenbettpsychose", "6 Wochen", "F53"]
    },
    {
      code: "F54",
      block: "F50-F59",
      name: "Psychologische Faktoren oder Verhaltensfaktoren bei anderenorts klassifizierten Krankheiten",
      enName: "Psychological and behavioural factors associated with disorders or diseases classified elsewhere",
      duration: "Anhaltend / verlaufsbeeinflussend",
      summary: "Zusatzkategorie, um psychische oder Verhaltensfaktoren zu dokumentieren, die eine wesentliche Rolle bei der Ätiologie oder dem Verlauf einer nachweisbaren somatischen Erkrankung spielen (z.B. Asthma, Colitis ulcerosa, Urtikaria, Ulkus).",
      groups: [
        {
          id: "f54_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Nachgewiesene somatische Erkrankung (klassifiziert ausserhalb Kapitel V, z.B. Asthma J45, Colitis ulcerosa K51, Neurodermitis L20, Ulcus ventriculi K25)" },
            { id: "c2", text: "Psychische Belastungen, Konflikte oder ungünstige Verhaltensweisen beeinflussen Entstehung, Auslösung oder Verlauf der körperlichen Krankheit massgeblich" },
            { id: "c3", text: "Die psychischen Phänomene sind in der Regel leicht und unspezifisch und rechtfertigen für sich allein keine eigenständige Diagnose aus Kapitel V" }
          ]
        }
      ],
      includes: ["Psychologische Faktoren bei Asthma, Colitis ulcerosa, Dermatitis, Magenulkus, Migräne"],
      excludes: ["Somatoforme Störungen (F45 — keine erklärende organische Pathologie)"],
      dd: [
        { code: "F45.3", note: "Somatoforme autonome Funktionsstörung: KEINE nachweisbare organische Strukturerkrankung." }
      ],
      codingNotes: "Immer zusammen mit dem somatischen Code der zugrunde liegenden körperlichen Erkrankung verwenden.",
      keywords: ["psychosomatisch", "Asthma", "Colitis", "Ulkus", "F54"]
    },
    {
      code: "F55",
      block: "F50-F59",
      name: "Schädlicher Gebrauch von nicht-abhängigkeitserzeugenden Substanzen",
      enName: "Abuse of non-dependence-producing substances",
      duration: "Anhaltender, übermässiger Konsum",
      summary: "Anhaltender, medizinisch nicht gerechtfertigter Missbrauch von Arzneimitteln oder Naturheilmitteln ohne typisches Abhängigkeitssyndrom (z.B. Analgetika, Laxanzien, Antidepressiva, Antazida, Vitamine, Steroide/Hormone).",
      groups: [
        {
          id: "f55_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Anhaltender, unangemessener oder übermässiger Gebrauch von nicht-abhängigkeitserzeugenden Substanzen (z.B. Schmerzmittel wie Paracetamol/NSAR, Abführmittel, Nasentropfen, Antazida, Vitamine, Hormone, Kräutermittel)" },
            { id: "c2", text: "Versuche, den Konsum zu beenden oder einzuschränken, stossen auf Widerstand; oft entstehen körperliche Folgeschäden (z.B. Analgetikanephropathie, Elektrolytstörungen)" },
            { id: "c3", text: "KEIN echtes körperliches Abhängigkeitssyndrom mit Toleranz/Entzug wie bei psychotropen Substanzen (F10–F19)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f55_4",
          label: "4. Stelle · Substanzgruppe",
          options: [
            { suffix: "", label: "F55 · Nicht differenziert" },
            { suffix: ".0", label: "F55.0 · Antidepressiva" },
            { suffix: ".1", label: "F55.1 · Laxanzien (Abführmittel)" },
            { suffix: ".2", label: "F55.2 · Analgetika (Schmerzmittel)" },
            { suffix: ".3", label: "F55.3 · Antazida" },
            { suffix: ".4", label: "F55.4 · Vitamine" },
            { suffix: ".5", label: "F55.5 · Steroide oder Hormone" },
            { suffix: ".6", label: "F55.6 · Spezifische Kräuter oder Naturheilmittel" },
            { suffix: ".8", label: "F55.8 · Sonstige nicht-abhängigkeitserzeugende Substanzen (z.B. Diuretika)" }
          ]
        }
      ],
      includes: ["Laxanzienmissbrauch", "Analgetikamissbrauch (nicht-Opioid)", "Diuretikamissbrauch"],
      excludes: ["Psychotrope Substanzen inkl. Opioide/Benzodiazepine (F10–F19)"],
      dd: [
        { code: "F1x.2", note: "Abhängigkeitssyndrom bei psychotropen Substanzen (z.B. F11.2 Opioide, F13.2 Sedativa)." },
        { code: "F50.2", note: "Bulimia nervosa: Laxanzienmissbrauch zur Gewichtskontrolle." }
      ],
      codingNotes: "Wenn Laxanzien oder Diuretika gezielt zur Gewichtskontrolle bei Essstörung missbraucht werden, F50.0 oder F50.2 primär codieren.",
      keywords: ["Laxanzien", "Analgetika", "Schmerzmittel", "nicht-abhängigkeitserzeugend", "F55"]
    }
  ];

  window.ICD10_FULL_DATA.disorders = window.ICD10_FULL_DATA.disorders.concat(F40_F59);
})();
