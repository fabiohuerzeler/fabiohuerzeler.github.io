/* ICD-10 Voll-Diagnostik (WHO Blue Book, Kapitel V(F)) — Blöcke F80–F89 & F90–F99 (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  window.ICD10_FULL_DATA.blocks.push(
    {
      id: "F80-F89",
      code: "F80–F89",
      name: "Entwicklungsstörungen",
      enName: "Disorders of psychological development",
      color: "#059669",
      bg: "#D1FAE5",
      summary: "Beginn ausnahmslos im Kleinkind- oder Kindesalter mit Einschränkung/Verzögerung biologisch reifungsabhängiger Funktionen (Sprache, schulische Fertigkeiten, Motorik, tiefgreifende Entwicklungsstörungen inkl. Autismus)."
    },
    {
      id: "F90-F99",
      code: "F90–F99",
      name: "Verhaltens- und emotionale Störungen mit Beginn in Kindheit und Jugend (inkl. F99)",
      enName: "Behavioural and emotional disorders with onset usually occurring in childhood and adolescence",
      color: "#E11D48",
      bg: "#FFE4E6",
      summary: "Hyperkinetische Störungen (ADHS), Störungen des Sozialverhaltens, emotionale Störungen des Kindesalters, Bindungsstörungen, Ticstörungen, Enuresis/Enkopresis und Stottern."
    }
  );

  function adhdGroups(prefix) {
    return [
      {
        id: prefix + "_inatt",
        title: "Unaufmerksamkeit (mind. 6 von 9 Symptomen über ≥ 6 Monate; WHO DCR/Blue Book)",
        rule: "min",
        min: 6,
        note: "Starke Ausprägung, unangemessen für Alter und Entwicklungsstand.",
        items: [
          { id: "u1", text: "Beachtet häufig Einzelheiten nicht oder macht Flüchtigkeitsfehler bei Schularbeiten/Tätigkeiten" },
          { id: "u2", text: "Hat oft Schwierigkeiten, Aufmerksamkeit bei Aufgaben oder beim Spiel länger aufrechtzuerhalten" },
          { id: "u3", text: "Scheint häufig nicht zuzuhören, wenn andere direkt sprechen" },
          { id: "u4", text: "Führt Anweisungen oft nicht vollständig durch und bringt Aufgaben nicht zu Ende (nicht aus Trotz/Unverständnis)" },
          { id: "u5", text: "Hat häufig Schwierigkeiten, Aufgaben und Aktivitäten zu organisieren" },
          { id: "u6", text: "Vermeidet oft oder hat Widerwillen gegen Aufgaben, die längere geistige Anstrengung erfordern" },
          { id: "u7", text: "Verliert häufig wichtige Gegenstände (Schulsachen, Stifte, Bücher, Spielzeug)" },
          { id: "u8", text: "Lässt sich leicht durch äussere Reize ablenken" },
          { id: "u9", text: "Ist bei Alltagstätigkeiten häufig vergesslich" }
        ]
      },
      {
        id: prefix + "_hyp",
        title: "Überaktivität / Hyperaktivität (mind. 3 von 5 Symptomen über ≥ 6 Monate)",
        rule: "min",
        min: 3,
        note: "ICD-10 verlangt für F90 SOWOHL Unaufmerksamkeit ALS AUCH Überaktivität UND Impulsivität!",
        items: [
          { id: "h1", text: "Zappelt häufig mit Händen oder Füssen oder rutscht auf dem Stuhl herum" },
          { id: "h2", text: "Steht in Situationen auf, in denen Sitzenbleiben erwartet wird" },
          { id: "h3", text: "Läuft häufig herum oder klettert exzessiv in unpassenden Situationen (bei Jugendlichen/Erwachsenen oft Gefühl innerer Unruhe)" },
          { id: "h4", text: "Ist beim Spielen unangemessen laut oder hat Schwierigkeiten, sich ruhig zu beschäftigen" },
          { id: "h5", text: "Anhaltendes Muster exzessiver motorischer Aktivität, das durch soziale Umgebung oder Aufforderungen kaum beeinflusst wird" }
        ]
      },
      {
        id: prefix + "_imp",
        title: "Impulsivität (mind. 1 von 4 Symptomen über ≥ 6 Monate)",
        rule: "min",
        min: 1,
        items: [
          { id: "im1", text: "Platzt häufig mit Antworten heraus, bevor die Frage beendet ist" },
          { id: "im2", text: "Kann häufig nicht warten, bis er/sie an der Reihe ist (z.B. in Schlangen oder Gruppenspielen)" },
          { id: "im3", text: "Unterbricht und stört andere häufig (platzt in Gespräche oder Spiele hinein)" },
          { id: "im4", text: "Redet häufig übermässig viel ohne angemessene Reaktion auf soziale Beschränkungen" }
        ]
      },
      {
        id: prefix + "_frame",
        title: "Rahmen-, Beginn- & Situationskriterien (alle erforderlich)",
        rule: "all",
        items: [
          { id: "fr1", text: "Früher Beginn: Erste Auffälligkeiten vor dem 6. Lebensjahr (spätestens vor dem 7. Lebensjahr)" },
          { id: "fr2", text: "Situationsübergreifendes Auftreten: Symptome zeigen sich in mindestens 2 Lebensbereichen (z.B. Zuhause UND Schule/Kita/Arbeit)" },
          { id: "fr3", text: "Dauer mindestens 6 Monate und deutlicher Leidensdruck oder klinisch relevante Beeinträchtigung sozialer/schulischer/beruflicher Funktionen" }
        ]
      }
    ];
  }

  var F80_F99 = [
    /* ===================== F80–F89 ===================== */
    {
      code: "F80.0",
      block: "F80-F89",
      name: "Umschriebene Entwicklungsstörungen des Sprechens und der Sprache (F80.0–F80.3)",
      enName: "Specific developmental disorders of speech and language",
      duration: "Beginn im frühen Kindesalter, stetiger Verlauf",
      summary: "Artikulationsstörung (F80.0), Expressive Sprachstörung (F80.1), Rezeptive Sprachstörung (F80.2) oder erworbene Aphasie mit Epilepsie / Landau-Kleffner-Syndrom (F80.3) ohne primäre Hörstörung, Intelligenzminderung oder neurologische Läsion.",
      groups: [
        {
          id: "f80_core",
          title: "Allgemeine Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Sprach- oder Sprechfähigkeit liegt deutlich (in standardisierten Tests ≥ 2 Standardabweichungen) unter dem Altersniveau und deutlich unter dem nonverbalen Intelligenzniveau" },
            { id: "c2", text: "Fehlen einer erklärenden Hörstörung, strukturellen Anomalie (z.B. Gaumenspalte), neurologischen Erkrankung (ausser Landau-Kleffner F80.3) oder tiefgreifenden Entwicklungsstörung (F84)" },
            { id: "c3", text: "Spezifisches Muster des unten gewählten Subtyps (F80.0 Artikulation; F80.1 expressive Sprache bei normalem Verständnis; F80.2 gestörtes Sprachverständnis meist inkl. expressiver Defizite)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f80_sub",
          label: "Exakter 4.-Stellen-Code (F80.0–F80.3)",
          options: [
            { suffix: "", label: "F80.0 · Artikulationsstörung (Dyslalie)" },
            { suffix: " (→ F80.1)", label: "F80.1 · Expressive Sprachstörung (Sprachverständnis normal)" },
            { suffix: " (→ F80.2)", label: "F80.2 · Rezeptive Sprachstörung (Sprachverständnis gestört)" },
            { suffix: " (→ F80.3)", label: "F80.3 · Erworbene Aphasie mit Epilepsie (Landau-Kleffner-Syndrom)" }
          ]
        }
      ],
      includes: ["Dyslalie (F80.0)", "Entwicklungsdysphasie expressiv (F80.1) / rezeptiv (F80.2)", "Landau-Kleffner-Syndrom (F80.3)"],
      excludes: ["Frühkindlicher Autismus (F84.0)", "Elektiver Mutismus (F94.0)", "Intelligenzminderung (F70–F79)"],
      dd: [
        { code: "F84.0", note: "Frühkindlicher Autismus: tiefgreifende Störung der sozialen Interaktion und stereotype Interessen." },
        { code: "F94.0", note: "Elektiver Mutismus: Sprachfähigkeit ist vorhanden, wird aber nur in ausgewählten Situationen genutzt." }
      ],
      codingNotes: "Bei F80.2 (rezeptive Sprachstörung) Hörtest (Audiometrie) und Autismus-Abklärung zwingend durchführen.",
      keywords: ["Sprachentwicklungsstörung", "Artikulationsstörung", "expressiv", "rezeptiv", "Landau-Kleffner", "F80"]
    },
    {
      code: "F81.0",
      block: "F80-F89",
      name: "Umschriebene Entwicklungsstörungen schulischer Fertigkeiten (F81.0–F81.3)",
      enName: "Specific developmental disorders of scholastic skills",
      duration: "Seit Beginn des schulischen Lernprozesses",
      summary: "Lese- und Rechtschreibstörung / Legasthenie (F81.0), isolierte Rechtschreibstörung (F81.1), Rechenstörung / Dyskalkulie (F81.2) oder kombinierte Störung schulischer Fertigkeiten (F81.3) bei normaler Gesamtintelligenz und angemessener Beschulung.",
      groups: [
        {
          id: "f81_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Spezifische schulische Fertigkeit (Lesen/Rechtschreiben bei F81.0, nur Rechtschreiben bei F81.1, Rechnen bei F81.2) ist im standardisierten Test deutlich unter dem Alters- und Intelligenzniveau (typischerweise ≥ 2 Standardabweichungen Diskrepanz)" },
            { id: "c2", text: "Störung bestand bereits in den frühen Schuljahren (nicht später erworben)" },
            { id: "c3", text: "Nicht allein Folge einer Intelligenzminderung (IQ < 70), unangemessener Beschulung, unkorrigierter Seh-/Hörstörung oder einer neurologischen Erkrankung" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f81_sub",
          label: "Exakter 4.-Stellen-Code (F81.0–F81.3)",
          options: [
            { suffix: "", label: "F81.0 · Lese- und Rechtschreibstörung (Legasthenie)" },
            { suffix: " (→ F81.1)", label: "F81.1 · Isolierte Rechtschreibstörung (Lesen im Normbereich)" },
            { suffix: " (→ F81.2)", label: "F81.2 · Rechenstörung (Dyskalkulie)" },
            { suffix: " (→ F81.3)", label: "F81.3 · Kombinierte Störung schulischer Fertigkeiten (Rechnen + Lesen/Rechtschreiben)" }
          ]
        }
      ],
      includes: ["Legasthenie (F81.0)", "Dyskalkulie (F81.2)", "Isolierte Rechtschreibstörung (F81.1)"],
      excludes: ["Intelligenzminderung (F70–F79)"],
      dd: [
        { code: "F70", note: "Leichte Intelligenzminderung: allgemeine kognitive Beeinträchtigung (IQ 50–69)." },
        { code: "F90.0", note: "ADHS: häufig komorbid — dann beide Codes vergeben!" }
      ],
      codingNotes: "Intelligenztest + standardisierter Lese-/Rechtschreib-/Rechentest zur Objektivierung der Diskrepanz.",
      keywords: ["Legasthenie", "LRS", "Dyskalkulie", "Rechenstörung", "Rechtschreibstörung", "F81"]
    },
    {
      code: "F82",
      block: "F80-F89",
      name: "Umschriebene Entwicklungsstörung der motorischen Funktionen",
      enName: "Specific developmental disorder of motor function",
      duration: "Seit früher Kindheit",
      summary: "Schwerwiegende Beeinträchtigung der Entwicklung motorischer Koordination (Fein- und/oder Grobmotorik, «Entwicklungsdyspraxie»), nicht allein durch Intelligenzminderung oder neurologische Erkrankung (z.B. Zerebralparese) erklärbar.",
      groups: [
        {
          id: "f82_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Motorische Koordinationsleistungen (Fein- oder Grobmotorik) liegen im standardisierten Test deutlich unter dem Alters- und Intelligenzniveau" },
            { id: "c2", text: "Beeinträchtigt schulische Leistungen oder Alltagsaktivitäten deutlich (z.B. Schreiben, Zeichnen, Ballspiele, Schuhe binden, Ungeschicklichkeit)" },
            { id: "c3", text: "Keine diagnostizierbare neurologische Erkrankung (z.B. Zerebralparese, Muskeldystrophie) und keine Intelligenzminderung (IQ < 70) als alleinige Erklärung" }
          ]
        }
      ],
      includes: ["Entwicklungsdyspraxie", "Syndrom des ungeschickten Kindes"],
      excludes: ["Zerebralparese (G80)", "Kombinierte umschriebene Entwicklungsstörungen (F83)"],
      dd: [
        { code: "F83", note: "Kombinierte umschriebene Entwicklungsstörungen (Sprache + Schule + Motorik gemischt)." }
      ],
      codingNotes: "Wenn gleichzeitig ausgeprägte Sprach- und schulische Entwicklungsstörungen vorliegen, F83 prüfen.",
      keywords: ["motorische Entwicklungsstörung", "Dyspraxie", "Koordination", "F82"]
    },
    {
      code: "F84.0",
      block: "F80-F89",
      name: "Frühkindlicher Autismus",
      enName: "Childhood autism",
      duration: "Beginn / Auffälligkeiten vor dem 3. Lebensjahr; lebenslang",
      summary: "Tiefgreifende Entwicklungsstörung mit abnormer oder beeinträchtigter Entwicklung vor dem 3. Lebensjahr und der charakteristischen Trias aus qualitativen Beeinträchtigungen der (1) gegenseitigen sozialen Interaktion, (2) Kommunikation und (3) begrenzten, repetitiven, stereotypen Verhaltensmustern und Interessen.",
      groups: [
        {
          id: "f840_onset",
          title: "Beginn-Kriterium (erforderlich)",
          rule: "all",
          items: [
            { id: "o1", text: "Abnorme oder beeinträchtigte Entwicklung manifestiert sich bereits VOR dem 3. Lebensjahr in mindestens einem Bereich (rezeptive/expressive Sprache, selektive soziale Bindung/Interaktion oder funktionales/symbolisches Spiel)" }
          ]
        },
        {
          id: "f840_soc",
          title: "1. Qualitative Beeinträchtigung der gegenseitigen sozialen Interaktion (mind. 2 erforderlich)",
          rule: "min",
          min: 2,
          items: [
            { id: "s1", text: "Unfähigkeit, Blickkontakt, Mimik, Körperhaltung und Gestik zur Regulation sozialer Interaktionen adäquat zu verwenden" },
            { id: "s2", text: "Unfähigkeit, entwicklungsgemässe Beziehungen zu Gleichaltrigen aufzubauen (trotz reichlicher Gelegenheiten)" },
            { id: "s3", text: "Mangel an sozio-emotionaler Gegenseitigkeit (z.B. mangelnde Reaktion auf Emotionen anderer, fehlende Verhaltensmodulation an den sozialen Kontext)" },
            { id: "s4", text: "Fehlender spontaner Wunsch, Freude, Interessen oder Erfolge mit anderen zu teilen (z.B. kein Zeigen/Bringen interessanter Objekte)" }
          ]
        },
        {
          id: "f840_com",
          title: "2. Qualitative Beeinträchtigung der Kommunikation (mind. 1 erforderlich)",
          rule: "min",
          min: 1,
          items: [
            { id: "cm1", text: "Verzögerung oder völliges Ausbleiben der gesprochenen Sprache ohne Kompensationsversuch durch Mimik/Gestik" },
            { id: "cm2", text: "Relative Unfähigkeit, einen sprachlichen Kontakt zu beginnen oder aufrechtzuerhalten (bei vorhandener Sprache)" },
            { id: "cm3", text: "Stereotyper, repetitiver oder idiosynkratischer Sprachgebrauch (z.B. Echolalie, Pronomenumkehr)" },
            { id: "cm4", text: "Fehlen von variierenden, spontanen Als-ob-Spielen oder sozialen Nachahmungsspielen" }
          ]
        },
        {
          id: "f840_rep",
          title: "3. Begrenzte, repetitive und stereotype Verhaltensmuster, Interessen und Aktivitäten (mind. 1 erforderlich)",
          rule: "min",
          min: 1,
          items: [
            { id: "r1", text: "Umfassende Beschäftigung mit einem oder mehreren stereotypen, begrenzten Interessen (abnorm in Inhalt, Fokus oder Intensität)" },
            { id: "r2", text: "Offensichtlich zwanghaftes Festhalten an spezifischen, nicht-funktionalen Handlungen oder Ritualen (Widerstand gegen Veränderungen)" },
            { id: "r3", text: "Stereotype und repetitive motorische Manierismen (z.B. Hand-/Fingerflattern, Verbiegen, Ganzkörperbewegungen)" },
            { id: "r4", text: "Vorwiegende Beschäftigung mit Teilobjekten oder nicht-funktionalen Elementen von Spielmaterial (Geruch, Oberfläche, Geräusch)" }
          ]
        },
        {
          id: "f840_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Rett-Syndrom (F84.2), desintegrative Störung des Kindesalters (F84.3) oder isolierte rezeptive Sprachstörung (F80.2)" }
          ]
        }
      ],
      includes: ["Kanner-Syndrom", "Autistische Störung", "Infantile Psychose (historisch)"],
      excludes: ["Asperger-Syndrom (F84.5 — keine allgemeine Sprach-/kognitive Verzögerung)", "Atypischer Autismus (F84.1)"],
      dd: [
        { code: "F84.5", note: "Asperger-Syndrom: normale Sprachentwicklung und normale kognitive Entwicklung in den ersten 3 Lebensjahren." },
        { code: "F84.1", note: "Atypischer Autismus: Beginn ≥ 3 Jahre ODER nicht alle 3 Symptomdomänen erfüllt." },
        { code: "F94.1", note: "Reaktive Bindungsstörung: deutliche Besserung bei veränderter, fürsorglicher Umgebung." }
      ],
      codingNotes: "Intelligenzniveau variiert stark (ca. 75 % haben begleitende Intelligenzminderung → dann F70–F73 zusätzlich codieren!). In ICD-11 mit F84.1/F84.5 zur Autismus-Spektrum-Störung zusammengefasst.",
      keywords: ["frühkindlicher Autismus", "Kanner", "Autismus", "ASS", "vor 3. Lebensjahr", "Stereotypien", "F84.0"]
    },
    {
      code: "F84.1",
      block: "F80-F89",
      name: "Atypischer Autismus",
      enName: "Atypical autism",
      duration: "Beginn ≥ 3 Jahre oder unvollständige Trias",
      summary: "Tiefgreifende Entwicklungsstörung, die sich vom frühkindlichen Autismus (F84.0) entweder durch das Erkrankungsalter (Manifestation erst ab dem 3. Lebensjahr) oder dadurch unterscheidet, dass nicht alle drei Symptomdomänen erfüllt sind.",
      groups: [
        {
          id: "f841_core",
          title: "Erforderliche Kriterien (mind. 1 zutreffend)",
          rule: "min",
          min: 1,
          items: [
            { id: "c1", text: "F84.10 Atypischer Autismus mit atypischem Erkrankungsalter: Alle 3 Autismus-Domänen erfüllt, aber erste Auffälligkeiten erst nach dem 3. Lebensjahr" },
            { id: "c2", text: "F84.11 Atypischer Autismus mit atypischer Symptomatologie: Beginn vor dem 3. Lebensjahr, aber nicht alle 3 Autismus-Domänen (Interaktion, Kommunikation, Stereotypien) sind vollständig erfüllt" },
            { id: "c3", text: "F84.12 Atypischer Autismus mit atypischem Erkrankungsalter UND atypischer Symptomatologie" }
          ]
        }
      ],
      includes: ["Atypische kindliche Psychose", "Intelligenzminderung mit autistischen Zügen"],
      excludes: ["Frühkindlicher Autismus (F84.0)", "Asperger-Syndrom (F84.5)"],
      dd: [
        { code: "F84.0", note: "Frühkindlicher Autismus: < 3 Jahre UND alle 3 Domänen." },
        { code: "F84.5", note: "Asperger-Syndrom: normale Sprachentwicklung und Intelligenz." }
      ],
      codingNotes: "Tritt besonders häufig bei schwer intelligenzgeminderten Kindern oder schwerer rezeptiver Sprachstörung auf.",
      keywords: ["atypischer Autismus", "F84.1", "Autismus-Spektrum"]
    },
    {
      code: "F84.2",
      block: "F80-F89",
      name: "Rett-Syndrom",
      enName: "Rett's syndrome",
      duration: "Beginn zwischen 7. und 24. Lebensmonat nach scheinbar normaler Frühentwicklung",
      summary: "Bisher fast ausschliesslich bei Mädchen beschriebene Entwicklungsstörung: nach scheinbar normaler früher Entwicklung Verlust erworbener manueller und sprachlicher Fähigkeiten, Verlangsamung des Kopfwachstums und typische «Händewasch»-Stereotypien.",
      groups: [
        {
          id: "f842_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Scheinbar normale prä-, peri- und frühe postnatale Entwicklung bis zum 5.–6. Lebensmonat mit normalem Kopfumfang bei Geburt" },
            { id: "c2", text: "Zwischen 7. und 24. Lebensmonat: teilweiser oder vollständiger Verlust der bereits erworbenen zielgerichteten Handmotorik und Sprache sowie Verlangsamung des Kopfwachstums" },
            { id: "c3", text: "Charakteristische mittellinienbezogene Handstereotypien (z.B. Händewinden, Händewaschen, Kneten, Hände-zum-Mund-Führen) und Verlust sozialen Engagements (später meist Ataxie/Apraxie, Hyperventilation, Skoliose, Epilepsie)" }
          ]
        }
      ],
      includes: ["Rett-Syndrom (MECP2-Mutation)"],
      excludes: ["Andere desintegrative Störung (F84.3)", "Frühkindlicher Autismus (F84.0)"],
      dd: [
        { code: "F84.3", note: "Heller-Syndrom (desintegrative Störung): normale Entwicklung mind. bis zum 2. Lebensjahr, kein Kopfwachstumsstopp/Händewasch-Stereotypie." }
      ],
      codingNotes: "Genetische Ursache (MECP2-Gen auf X-Chromosom) abklären; schwere Intelligenzminderung entwickelt sich praktisch immer.",
      keywords: ["Rett-Syndrom", "Händewaschen", "Mädchen", "Kopfwachstum", "F84.2"]
    },
    {
      code: "F84.3",
      block: "F80-F89",
      name: "Andere desintegrative Störung des Kindesalters (Heller-Syndrom)",
      enName: "Other childhood disintegrative disorder",
      duration: "Normale Entwicklung mind. bis zum 2. Lebensjahr, dann deutlicher Verlust über einige Monate",
      summary: "Nach einer eindeutigen Phase völlig normaler Entwicklung bis mindestens zum 2. Lebensjahr kommt es innerhalb weniger Monate zu einem tiefgreifenden Verlust bereits erworbener Fähigkeiten (Sprache, Spiel, Motorik, Darm-/Blasenkontrolle) mit autismusähnlichem Bild.",
      groups: [
        {
          id: "f843_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Eindeutig normale Entwicklung (Sprache, soziale Beziehungen, Spiel, adaptives Verhalten) bis mindestens zum Alter von 2 Jahren" },
            { id: "c2", text: "Eindeutiger Verlust bereits erworbener Fähigkeiten in mehreren Entwicklungsbereichen innerhalb einiger Monate (Sprache, Spiel, soziale Fertigkeiten, oft auch Blasen-/Darmkontrolle und Motorik)" },
            { id: "c3", text: "Auftreten charakteristischer autistischer Auffälligkeiten (Verlust der sozialen Gegenseitigkeit, Stereotypien, allgemeiner Interessenverlust an der Umwelt)" }
          ]
        }
      ],
      includes: ["Dementia infantilis", "Heller-Syndrom", "Symbiotische Psychose (historisch)"],
      excludes: ["Rett-Syndrom (F84.2)", "Landau-Kleffner-Syndrom (F80.3)"],
      dd: [
        { code: "F84.0", note: "Frühkindlicher Autismus: keine 2-jährige völlig normale Vorentwicklung mit plötzlichem massivem Regressionseinbruch." }
      ],
      codingNotes: "Neuropädiatrische Abklärung zum Ausschluss degenerativer Stoffwechsel- oder Hirnerkrankungen obligat.",
      keywords: ["Heller-Syndrom", "desintegrative Störung", "Regression", "Dementia infantilis", "F84.3"]
    },
    {
      code: "F84.5",
      block: "F80-F89",
      name: "Asperger-Syndrom",
      enName: "Asperger's syndrome",
      duration: "Entwicklungsbedingt seit Kindheit; lebenslang",
      summary: "Tiefgreifende Entwicklungsstörung mit denselben qualitativen Beeinträchtigungen der gegenseitigen sozialen Interaktion und begrenzten, stereotypen, repetitiven Interessen/Aktivitäten wie beim Autismus — jedoch OHNE allgemeine Entwicklungsverzögerung der Sprache oder der kognitiven Entwicklung.",
      groups: [
        {
          id: "f845_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "KEINE klinisch bedeutsame allgemeine Verzögerung der gesprochenen oder rezeptiven Sprache oder der kognitiven Entwicklung (einzelne Wörter bis 2. LJ, kommunikative Sätze bis 3. LJ; normale Intelligenz und altersgemässe Selbsthilfe/Neugier in den ersten 3 Jahren)" },
            { id: "c2", text: "Qualitative Beeinträchtigungen der gegenseitigen sozialen Interaktion (wie bei F84.0: Blickkontakt/Mimik/Gestik, mangelnde Gleichaltrigenbeziehungen, eingeschränkte sozio-emotionale Gegenseitigkeit)" },
            { id: "c3", text: "Ungewöhnlich intensive, umschriebene Sonderinteressen oder begrenzte, repetitive und stereotype Verhaltensmuster, Interessen und Aktivitäten (oft mit motorischer Ungeschicklichkeit)" }
          ]
        },
        {
          id: "f845_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Frühkindlicher Autismus (F84.0 — Sprach-/Entwicklungsverzögerung vor 3. LJ)" },
            { id: "e2", text: "Schizotype Störung (F21), Schizophrenia simplex (F20.6) oder schizoide Persönlichkeitsstörung (F60.1)" }
          ]
        }
      ],
      includes: ["Autistische Psychopathie (historisch)", "Schizoide Störung des Kindesalters"],
      excludes: ["Frühkindlicher Autismus (F84.0)", "Schizoide Persönlichkeitsstörung (F60.1)", "Zwangsstörung (F42)"],
      dd: [
        { code: "F84.0", note: "Frühkindlicher Autismus: frühe Sprach- oder Entwicklungsverzögerung vor 3. LJ." },
        { code: "F60.1", note: "Schizoide Persönlichkeitsstörung: keine tiefgreifenden umschriebenen Sonderinteressen und pragmatisch-nonverbalen Entwicklungsdefizite seit Kindheit." }
      ],
      codingNotes: "In ICD-11 in die Autismus-Spektrum-Störung (ohne Intelligenzminderung und ohne/mit leichter Sprachbeeinträchtigung) integriert.",
      keywords: ["Asperger", "Autismus-Spektrum", "Sonderinteressen", "normale Sprachentwicklung", "F84.5"]
    },

    /* ===================== F90–F99 ===================== */
    {
      code: "F90.0",
      block: "F90-F99",
      name: "Einfache Aktivitäts- und Aufmerksamkeitsstörung (ADHS)",
      enName: "Disturbance of activity and attention (ADHD)",
      duration: "≥ 6 Monate; Beginn vor dem 6./7. Lebensjahr; in ≥ 2 Lebensbereichen",
      summary: "Früh beginnende (meist erste 5 Lebensjahre) Kombination aus ausgeprägter, situationsübergreifender Unaufmerksamkeit, Überaktivität und Impulsivität — OHNE Kriterien einer Störung des Sozialverhaltens (F91).",
      groups: adhdGroups("f900").concat([
        {
          id: "f900_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Kriterien einer Störung des Sozialverhaltens (F91) sind zusätzlich voll erfüllt (→ F90.1 Hyperkinetische Störung des Sozialverhaltens!)" },
            { id: "e2", text: "Symptome sind besser erklärbar durch tiefgreifende Entwicklungsstörung (F84), Manie (F30), Depression (F32) oder Angststörung (F41)" }
          ]
        }
      ]),
      includes: ["ADHS (Aufmerksamkeitsdefizit-Hyperaktivitätsstörung)", "Aufmerksamkeitsdefizitstörung mit Hyperaktivität"],
      excludes: ["Hyperkinetische Störung des Sozialverhaltens (F90.1)", "Aufmerksamkeitsstörung ohne Hyperaktivität (F98.8)"],
      dd: [
        { code: "F90.1", note: "Hyperkinetische Störung des Sozialverhaltens: wenn ADHS + F91 gleichzeitig vorliegen." },
        { code: "F91.3", note: "Störung des Sozialverhaltens mit oppositionellem Trotzverhalten." },
        { code: "F30.0", note: "Hypomanie/Manie: episodischer Verlauf statt lebenslanger Entwicklungsstörung seit früher Kindheit." }
      ],
      codingNotes: "Wichtige ICD-10-Regel: Für F90.0 müssen Unaufmerksamkeit UND Hyperaktivität/Impulsivität vorliegen (reine Aufmerksamkeitsstörung ohne Hyperaktivität = F98.8). Auch im Erwachsenenalter codierbar (Beginn in der Kindheit retrospektiv belegen!).",
      keywords: ["ADHS", "ADHD", "Hyperaktivität", "Unaufmerksamkeit", "Impulsivität", "6 Monate", "F90.0"]
    },
    {
      code: "F90.1",
      block: "F90-F99",
      name: "Hyperkinetische Störung des Sozialverhaltens",
      enName: "Hyperkinetic conduct disorder",
      duration: "≥ 6 Monate",
      summary: "Kombinationsdiagnose nach ICD-10, wenn sowohl die vollständigen Kriterien einer hyperkinetischen Störung (F90.0) ALS AUCH die Kriterien einer Störung des Sozialverhaltens (F91) gleichzeitig erfüllt sind.",
      groups: [
        {
          id: "f901_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Allgemeine Kriterien einer hyperkinetischen Störung (F90.0: Unaufmerksamkeit ≥ 6, Überaktivität ≥ 3, Impulsivität ≥ 1, Beginn < 7. LJ, ≥ 2 Lebensbereiche, ≥ 6 Monate)" },
            { id: "c2", text: "Allgemeine Kriterien einer Störung des Sozialverhaltens (F91: wiederholtes, anhaltendes dissoziales, aggressives oder aufsässiges Verhalten über ≥ 6 Monate)" }
          ]
        }
      ],
      includes: ["ADHS mit Störung des Sozialverhaltens"],
      excludes: ["Einfache ADHS ohne F91 (F90.0)", "Isolierte Störung des Sozialverhaltens ohne ADHS (F91)"],
      dd: [
        { code: "F90.0", note: "Einfache ADHS ohne schwerwiegende Sozialverhaltensstörung." },
        { code: "F91.1", note: "Störung des Sozialverhaltens ohne ADHS." }
      ],
      codingNotes: "ICD-10 vermeidet Doppelcodierung von F90.0 + F91 und fasst diese klinisch häufige Kombination in F90.1 zusammen.",
      keywords: ["ADHS", "Sozialverhalten", "hyperkinetisch", "F90.1"]
    },
    {
      code: "F91.0",
      block: "F90-F99",
      name: "Störungen des Sozialverhaltens (F91.0–F91.2)",
      enName: "Conduct disorders (F91.0–F91.2)",
      duration: "≥ 6 Monate",
      summary: "Wiederholtes und anhaltendes Muster dissozialen, aggressiven oder aufsässigen Verhaltens, das weit über normale kindliche Streiche hinausgeht und Grundrechte anderer oder altersentsprechende soziale Normen schwer verletzt.",
      groups: [
        {
          id: "f91_beh",
          title: "Dissoziale/aggressive Verhaltensweisen (mind. 3 über ≥ 6 Monate; einige schwerwiegende bereits ab 1–2 bedeutsam)",
          rule: "min",
          min: 3,
          items: [
            { id: "b1", text: "Übermässiges Streiten, Tyrannisieren oder häufiges Beginnen von Schlägereien" },
            { id: "b2", text: "Grausamkeit gegenüber anderen Menschen oder Tieren" },
            { id: "b3", text: "Erhebliche mutwillige Zerstörung von Eigentum oder Brandstiftung" },
            { id: "b4", text: "Stehlen (mit oder ohne Konfrontation des Opfers, Einbruch, Raub)" },
            { id: "b5", text: "Wiederholtes Lügen zum eigenen Vorteil oder zur Vermeidung von Pflichten" },
            { id: "b6", text: "Wiederholtes Schuleschwänzen oder Weglaufen von zu Hause (vor dem 13. LJ beginnend)" },
            { id: "b7", text: "Ungewöhnlich häufige und schwere Wutausbrüche, schwerer Ungehorsam oder Gebrauch gefährlicher Waffen" }
          ]
        },
        {
          id: "f91_time",
          title: "Dauer- & Alterskriterium (alle erforderlich)",
          rule: "all",
          items: [
            { id: "t1", text: "Verhaltensmuster besteht anhaltend seit mindestens 6 Monaten (vereinzelte dissoziale Handlungen genügen NICHT!)" },
            { id: "t2", text: "Nicht allein Folge einer Schizophrenie, Manie, Depression, tiefgreifenden Entwicklungsstörung oder ADHS (bei ADHS → F90.1)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f91_sub",
          label: "Exakter 4.-Stellen-Code (F91.0–F91.2)",
          options: [
            { suffix: "", label: "F91.0 · Auf den familiären Rahmen beschränkte Störung des Sozialverhaltens" },
            { suffix: " (→ F91.1)", label: "F91.1 · Störung des Sozialverhaltens bei fehlenden sozialen Bindungen (isoliert von Gleichaltrigen)" },
            { suffix: " (→ F91.2)", label: "F91.2 · Störung des Sozialverhaltens bei vorhandenen sozialen Bindungen (in Peergroup integriert)" }
          ]
        }
      ],
      includes: ["Störung des Sozialverhaltens familiär (F91.0), unsozialisiert (F91.1), sozialisiert (F91.2)"],
      excludes: ["Oppositionelles Trotzverhalten ohne schwere Rechtsverletzung (F91.3)", "Hyperkinetische Störung des Sozialverhaltens (F90.1)", "Dissoziale Persönlichkeitsstörung ab 18 J. (F60.2)"],
      dd: [
        { code: "F91.3", note: "Oppositionelles Trotzverhalten: bei jüngeren Kindern (< 9–10 J.) ohne schwere Aggression/Delinquenz." },
        { code: "F92.0", note: "Kombinierte Störung des Sozialverhaltens und der Emotionen (z.B. mit Depression)." },
        { code: "F60.2", note: "Dissoziale Persönlichkeitsstörung: ab dem 18. Lebensjahr bei anhaltendem Muster." }
      ],
      codingNotes: "4. Stelle unterscheidet familiär begrenzt (.0), fehlende Peer-Bindungen (.1 — prognostisch ungünstiger) und vorhandene Peer-Bindungen (.2).",
      keywords: ["Störung des Sozialverhaltens", "Aggression", "Delinquenz", "Schuleschwänzen", "6 Monate", "F91"]
    },
    {
      code: "F91.3",
      block: "F90-F99",
      name: "Störung des Sozialverhaltens mit oppositionellem, aufsässigem Verhalten",
      enName: "Oppositional defiant disorder",
      duration: "≥ 6 Monate",
      onset: "Typischerweise bei jüngeren Kindern (unter 9–10 Jahren)",
      summary: "Deutlich aufsässiges, ungehorsames und provokatives Verhalten bei jüngeren Kindern — OHNE schwerwiegendere dissoziale oder aggressive Handlungen, welche das Gesetz oder grundlegende Rechte anderer verletzen.",
      groups: [
        {
          id: "f913_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Anhaltendes Muster von deutlich negativistischem, feindseligem, aufsässigem, provokativem und ungehorsamem Verhalten (über ≥ 6 Monate), das eindeutig über das Altersübliche hinausgeht (häufiges Wütendwerden, Streiten mit Erwachsenen, aktive Verweigerung von Regeln, absichtliches Ärgern, Empfindlichkeit, Nachtragendsein)" },
            { id: "c2", text: "KEINE schwerwiegenden dissozialen oder aggressiven Handlungen wie Grausamkeit, Waffen, Brandstiftung, Einbruch oder schwere Rechtsverletzungen (sonst F91.0–F91.2!)" }
          ]
        }
      ],
      includes: ["Oppositionelles Trotzverhalten (ODD)"],
      excludes: ["Schwerere Störungen des Sozialverhaltens (F91.0–F91.2)"],
      dd: [
        { code: "F91.0", note: "F91.0–.2: sobald schwerwiegendere Rechtsverletzungen/Aggressionen vorliegen." },
        { code: "F90.1", note: "Bei gleichzeitigem ADHS F90.1 prüfen." }
      ],
      codingNotes: "WHO warnt vor der Diagnose F91.3 bei älteren Jugendlichen, da dort meist bereits schwerere Formen (F91.1/F91.2) vorliegen.",
      keywords: ["oppositionelles Trotzverhalten", "ODD", "aufsässig", "provokativ", "F91.3"]
    },
    {
      code: "F92.0",
      block: "F90-F99",
      name: "Kombinierte Störung des Sozialverhaltens und der Emotionen (F92.0 depressiv / F92.8 sonstige)",
      enName: "Mixed disorders of conduct and emotions",
      duration: "≥ 6 Monate",
      summary: "Kombination aus anhaltendem aggressivem, dissozialem oder aufsässigem Verhalten (F91) UND deutlichen Symptomen von Depression (F92.0) oder Angst/anderen emotionalen Störungen (F92.8).",
      groups: [
        {
          id: "f92_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Kriterien für eine Störung des Sozialverhaltens (F91) sind erfüllt" },
            { id: "c2", text: "Zusätzlich sind die Kriterien einer depressiven Störung (F32/F34 → F92.0) ODER einer emotionalen/neurotischen Störung (F93/F40–F48 → F92.8) voll erfüllt" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f92_sub",
          label: "Subtyp",
          options: [
            { suffix: "", label: "F92.0 · Störung des Sozialverhaltens mit depressiver Störung" },
            { suffix: " (→ F92.8)", label: "F92.8 · Sonstige kombinierte Störung des Sozialverhaltens und der Emotionen (z.B. mit Angst)" }
          ]
        }
      ],
      includes: ["Depressive Störung des Sozialverhaltens (F92.0)"],
      excludes: ["Reine Störung des Sozialverhaltens (F91)", "Reine Depression (F32)"],
      dd: [
        { code: "F32.1", note: "Depressive Episode bei Jugendlichen (oft mit Reizbarkeit — F92.0 nur wenn volle F91-Kriterien zusätzlich erfüllt sind)." }
      ],
      codingNotes: "Erhöhtes Suizidrisiko bei F92.0 beachten!",
      keywords: ["kombinierte Störung", "Sozialverhalten und Emotionen", "depressives Sozialverhalten", "F92.0"]
    },
    {
      code: "F93.0",
      block: "F90-F99",
      name: "Emotionale Störung mit Trennungsangst des Kindesalters",
      enName: "Separation anxiety disorder of childhood",
      duration: "Beginn vor dem 6. Lebensjahr; Dauer ≥ 4 Wochen",
      summary: "Unrealistische, entwicklungsunangemessene, anhaltende Angst vor der Trennung von Hauptbezugspersonen (meist Eltern), die erstmals vor dem 6. Lebensjahr auftritt und zu deutlicher sozialer Beeinträchtigung (z.B. Schulverweigerung) führt.",
      groups: [
        {
          id: "f930_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Entwicklungsunangemessene, übermässige und anhaltende Angst vor Trennung von Bezugspersonen (Furcht vor Unheil/Verlust, Weigerung allein zu bleiben oder ohne Bezugsperson zu schlafen, Schulverweigerung, körperliche Beschwerden wie Bauch-/Kopfschmerzen bei Trennung, Trennungs-Alpträume)" },
            { id: "c2", text: "Beginn vor dem 6. Lebensjahr und Dauer mindestens 4 Wochen" },
            { id: "c3", text: "Deutliche Beeinträchtigung sozialer oder schulischer Funktionen; nicht Teil einer generalisierten Angststörung oder tiefgreifenden Entwicklungsstörung" }
          ]
        }
      ],
      includes: ["Trennungsangststörung im Kindesalter"],
      excludes: ["Phobische Störung des Kindesalters (F93.1)", "Soziale Ängstlichkeit des Kindesalters (F93.2)"],
      dd: [
        { code: "F93.1", note: "Phobische Störung des Kindesalters: entwicklungsbezogene Ängste (Dunkelheit, Tiere etc.) statt Trennungsfokus." },
        { code: "F93.2", note: "Soziale Ängstlichkeit des Kindesalters: Fremdeln/Angst vor Fremden bei intakten Familienbeziehungen." }
      ],
      codingNotes: "Für andere kindliche emotionale Störungen: F93.1 (Phobische Störung des Kindesalters), F93.2 (Störung mit sozialer Ängstlichkeit des Kindesalters) und F93.3 (Emotionale Störung mit Geschwisterrivalität).",
      keywords: ["Trennungsangst", "Schulverweigerung", "Kindesalter", "F93.0", "F93.1", "F93.2"]
    },
    {
      code: "F94.0",
      block: "F90-F99",
      name: "Elektiver Mutismus",
      enName: "Elective mutism",
      duration: "Anhaltend (Forschungskriterien ≥ 4 Wochen)",
      summary: "Deutliche, emotional bedingte Selektivität des Sprechens: das Kind zeigt in einigen Situationen (z.B. Zuhause) normale Sprachkompetenz, spricht aber in anderen definierbaren Situationen (z.B. Schule, Fremde) gar nicht.",
      groups: [
        {
          id: "f940_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Normales oder nahezu normales Sprachverständnis und ausreichende expressive Sprachfähigkeit für normale soziale Kommunikation (z.B. in der Familie)" },
            { id: "c2", text: "Vorhersagbares, konsistentes Nicht-Sprechen in spezifischen sozialen Situationen (z.B. Kindergarten, Schule, gegenüber Fremden), während in anderen Situationen gesprochen wird" },
            { id: "c3", text: "Keine tiefgreifende Entwicklungsstörung (F84), keine Schizophrenie und keine reine Sprachstörung (F80) als Erklärung" }
          ]
        }
      ],
      includes: ["Selektiver Mutismus"],
      excludes: ["Schizophrenie (F20)", "Frühkindlicher Autismus (F84.0)", "Sprachentwicklungsstörungen (F80)"],
      dd: [
        { code: "F40.1", note: "Soziale Phobie / F93.2 Soziale Ängstlichkeit: häufig komorbid mit elektivem Mutismus." }
      ],
      codingNotes: "Häufig assoziiert mit ausgeprägter sozialer Ängstlichkeit, Rückzug, Empfindlichkeit oder Trotz.",
      keywords: ["elektiver Mutismus", "selektiver Mutismus", "Nicht-Sprechen", "F94.0"]
    },
    {
      code: "F94.1",
      block: "F90-F99",
      name: "Reaktive Bindungsstörung des Kindesalters",
      enName: "Reactive attachment disorder of childhood",
      duration: "Beginn vor dem 5. Lebensjahr; anhaltend",
      summary: "Anhaltende Auffälligkeiten im sozialen Beziehungsmuster vor dem 5. Lebensjahr mit ängstlicher Überwachsamkeit, widersprüchlichen/ambivalenten Reaktionen auf Bezugspersonen, sozialem Rückzug und emotionaler Störung — als direkte Folge schwerer Vernachlässigung, Misshandlung oder Missbrauchs.",
      groups: [
        {
          id: "f941_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Beginn vor dem 5. Lebensjahr mit anhaltend gestörtem sozialem Beziehungsmuster (widersprüchliche/ambivalente Reaktionen bei Trennung und Wiedervereinigung — Annäherung, Vermeidung und Widerstand gegen Trost; ängstliche Überwachsamkeit / «frozen watchfulness», sozialer Rückzug, reduzierte Reaktionen auf Gleichaltrige)" },
            { id: "c2", text: "Eindeutige Hinweise auf schwere elterliche Vernachlässigung, körperlichen/emotionalen Missbrauch oder schwerwiegende Misshandlung" },
            { id: "c3", text: "Fähigkeit zu sozialer Gegenseitigkeit bleibt prinzipiell erhalten (deutliche Besserung bei Unterbringung in einer stabilen, fürsorglichen Umgebung — wichtiges Unterscheidungsmerkmal zu Autismus!)" }
          ]
        },
        {
          id: "f941_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Autismus / tiefgreifende Entwicklungsstörung (F84)" },
            { id: "e2", text: "Wahllose Distanzlosigkeit / diffuse Bindungen stehen im Vordergrund (→ F94.2 Bindungsstörung mit Enthemmung)" }
          ]
        }
      ],
      includes: ["Gehemmte Bindungsstörung des Kindesalters"],
      excludes: ["Bindungsstörung mit Enthemmung (F94.2)", "Frühkindlicher Autismus (F84.0)"],
      dd: [
        { code: "F94.2", note: "Bindungsstörung mit Enthemmung: wahlloses, distanzloses Anklammern an Fremde." },
        { code: "F84.0", note: "Frühkindlicher Autismus: keine kausale Vernachlässigung, keine rasche Besserung durch Umgebungswechsel." }
      ],
      codingNotes: "Kinderschutz und sichere Bindungsumgebung haben höchste Priorität.",
      keywords: ["reaktive Bindungsstörung", "Vernachlässigung", "Misshandlung", "Ambivalenz", "F94.1"]
    },
    {
      code: "F94.2",
      block: "F90-F99",
      name: "Bindungsstörung des Kindesalters mit Enthemmung",
      enName: "Disinhibited attachment disorder of childhood",
      duration: "Beginn in den ersten 5 Lebensjahren; häufig persistierend",
      summary: "Spezifisches Muster abnormen sozialen Verhaltens aus den ersten 5 Lebensjahren (oft nach häufigen Bezugspersonenwechseln / Heimaufenthalten) mit diffusen, nicht-selektiven Bindungen, distanzlosem Aufmerksamkeitsheischen und wahllos freundlichem Verhalten gegenüber Fremden.",
      groups: [
        {
          id: "f942_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Beginn in den ersten 5 Lebensjahren, meist nach wiederholten Wechseln der Bezugspersonen, Heimaufenthalten oder mangelnder Bindungskontinuität" },
            { id: "c2", text: "Diffuse, nicht-selektive Bindungen mit anklammerndem Verhalten im Kleinkindalter und/oder wahllos freundlichem, distanzlosem, aufmerksamkeitsheischendem Verhalten gegenüber Fremden in der mittleren Kindheit" },
            { id: "c3", text: "Meist kaum modulierte Beziehungen zu Gleichaltrigen; Persistenz oft auch nach späterer Umgebungsveränderung" }
          ]
        }
      ],
      includes: ["Enthemmte Bindungsstörung", "Institutionelles Syndrom (historisch)"],
      excludes: ["Reaktive Bindungsstörung (F94.1)", "ADHS (F90)"],
      dd: [
        { code: "F94.1", note: "Reaktive Bindungsstörung: ängstlich-gehemmter Rückzug statt Distanzlosigkeit." }
      ],
      codingNotes: "Abgrenzung zu ADHS-Impulsivität anhand der Bindungsanamnese und der spezifischen sozialen Distanzlosigkeit.",
      keywords: ["Bindungsstörung mit Enthemmung", "Distanzlosigkeit", "Heimkind", "F94.2"]
    },
    {
      code: "F95.0",
      block: "F90-F99",
      name: "Ticstörungen: Vorübergehend (F95.0) & Chronisch motorisch/vokal (F95.1)",
      enName: "Transient (F95.0) and Chronic motor or vocal tic disorder (F95.1)",
      duration: "F95.0: ≤ 12 Monate · F95.1: > 12 Monate",
      summary: "Unwillkürliche, rasche, wiederkehrende, nicht-rhythmische motorische Bewegungen (z.B. Blinzeln, Kopfschütteln, Schulterzucken) oder Lautäusserungen (Räuspern, Schniefen) — vorübergehend bis 12 Monate (F95.0) oder chronisch > 1 Jahr, aber NICHT motorisch und vokal kombiniert (F95.1).",
      groups: [
        {
          id: "f950_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Einzelne oder multiple motorische Tics (plötzliche, rasche, sich wiederholende, nicht-rhythmische Bewegungen) und/oder vokale Tics (Laute), typischerweise willentlich kurzzeitig unterdrückbar und bei Stress verstärkt" },
            { id: "c2", text: "Beginn vor dem 18. Lebensjahr; keine neurologische Bewegungsstörung (Chorea, Dystonie) oder Substanzwirkung als Ursache" },
            { id: "c3", text: "Zeit- und Typkriterium: F95.0 dauert ≤ 12 Monate; F95.1 dauert > 12 Monate, umfasst aber ENTWEDER nur motorische ODER nur vokale Tics (nicht beides!)" }
          ]
        },
        {
          id: "f950_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Multiple motorische UND mindestens ein vokaler Tic über > 1 Jahr (→ F95.2 Tourette-Syndrom!)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f950_sub",
          label: "Exakter 4.-Stellen-Code",
          options: [
            { suffix: "", label: "F95.0 · Vorübergehende Ticstörung (Dauer ≤ 12 Monate)" },
            { suffix: " (→ F95.1)", label: "F95.1 · Chronische motorische ODER vokale Ticstörung (Dauer > 1 Jahr)" }
          ]
        }
      ],
      includes: ["Vorübergehende Ticstörung (F95.0)", "Chronische motorische oder vokale Ticstörung (F95.1)"],
      excludes: ["Tourette-Syndrom (F95.2)"],
      dd: [
        { code: "F95.2", note: "Tourette-Syndrom: multiple motorische UND ≥ 1 vokaler Tic über > 1 Jahr." },
        { code: "F42.1", note: "Zwangshandlungen: zielgerichtet/ritualisiert zur Angstreduktion, nicht unwillkürlich-motorisch einschiessend." }
      ],
      codingNotes: "Zeitgrenze 12 Monate exakt prüfen (≤ 12 Mon. = F95.0; > 12 Mon. = F95.1 bzw. F95.2).",
      keywords: ["Ticstörung", "motorischer Tic", "vokaler Tic", "Blinzeln", "Räuspern", "12 Monate", "F95.0", "F95.1"]
    },
    {
      code: "F95.2",
      block: "F90-F99",
      name: "Kombinierte vokale und multiple motorische Ticstörung [de la Tourette-Syndrom]",
      enName: "Combined vocal and multiple motor tic disorder [de la Tourette syndrome]",
      duration: "> 1 Jahr (Beginn fast immer in Kindheit/Jugend)",
      summary: "Multiple motorische Tics UND ein oder mehrere vokale Tics (müssen nicht zwingend gleichzeitig aufgetreten sein) über mehr als 1 Jahr; typischerweise fluktuierender Verlauf, oft verstärkt in der Adoleszenz.",
      groups: [
        {
          id: "f952_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Multiple motorische Tics (mind. 2) UND mindestens ein vokaler Tic sind im Verlauf der Störung aufgetreten (müssen nicht unbedingt gleichzeitig bestanden haben)" },
            { id: "c2", text: "Dauer mehr als 1 Jahr (mit höchstens kurzen symptomfreien Intervallen von < 2–3 Monaten)" },
            { id: "c3", text: "Beginn in der Kindheit oder Adoleszenz (vor dem 18. LJ); Ausschluss anderer neurologischer Erkrankungen (z.B. Chorea)" }
          ]
        },
        {
          id: "f952_opt",
          title: "Fakultative Begleitphänomene (nicht für Diagnose erforderlich!)",
          rule: "optional",
          items: [
            { id: "o1", text: "Koprolalie (obszöne Wörter), Kopropraxie, Echolalie oder Echopraxie (tritt nur bei Minderheit auf!)" },
            { id: "o2", text: "Komorbide Zwangssymptome (F42) oder ADHS (F90)" }
          ]
        }
      ],
      includes: ["Gilles-de-la-Tourette-Syndrom", "Tourette-Syndrom"],
      excludes: ["Vorübergehende Ticstörung (F95.0)", "Chronische rein motorische oder rein vokale Ticstörung (F95.1)"],
      dd: [
        { code: "F95.1", note: "Chronische Ticstörung: entweder nur motorisch ODER nur vokal." },
        { code: "F42.1", note: "Zwangsstörung: häufig komorbid — dann beide codieren." }
      ],
      codingNotes: "Merke: Koprolalie ist KEIN Diagnosekriterium des Tourette-Syndroms!",
      keywords: ["Tourette", "Gilles de la Tourette", "motorische Tics", "vokale Tics", "Koprolalie", "F95.2"]
    },
    {
      code: "F98.0",
      block: "F90-F99",
      name: "Nichtorganische Enuresis",
      enName: "Nonorganic enuresis",
      duration: "Kind ≥ 5 Jahre (Entwicklungsalter ≥ 4 J.); mind. 2×/Monat (< 7 J.) bzw. ≥ 1×/Monat (≥ 7 J.) über ≥ 3 Monate",
      summary: "Unwillkürliches Einnässen am Tag und/oder in der Nacht (Enuresis diurna/nocturna), das nicht dem Entwicklungsalter des Kindes entspricht und nicht durch eine organische Störung (z.B. Harnwegsinfekt, Epilepsie, Diabetes, Fehlbildung) verursacht ist.",
      groups: [
        {
          id: "f980_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Chronologisches Alter mindestens 5 Jahre (und geistiges Entwicklungsalter mindestens 4 Jahre)" },
            { id: "c2", text: "Wiederholtes unwillkürliches (oder absichtliches) Einnässen in Kleidung oder Bett (tags und/oder nachts) über mindestens 3 Monate (Häufigkeit: mind. 2×/Monat bei Alter < 7 J. bzw. mind. 1×/Monat ab 7 J.)" },
            { id: "c3", text: "Ausschluss organischer Ursachen (Harnwegsinfekt, strukturelle Fehlbildung, Diabetes mellitus/insipidus, nächtliche Epilepsie, neurologische Blasenstörung)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f980_sub",
          label: "5. Stelle · Zeitpunkt",
          options: [
            { suffix: "", label: "F98.0 · Nicht differenziert" },
            { suffix: "0", label: "F98.00 · Enuresis nocturna (nur nachts)" },
            { suffix: "1", label: "F98.01 · Enuresis diurna (nur tagsüber)" },
            { suffix: "2", label: "F98.02 · Enuresis nocturna et diurna (nachts und tagsüber)" }
          ]
        }
      ],
      includes: ["Funktionelle / psychogene Enuresis", "Primäre und sekundäre Enuresis"],
      excludes: ["Organische Harninkontinenz (R32 / N39)"],
      dd: [
        { code: "F98.1", note: "Nichtorganische Enkopresis (oft komorbid)." }
      ],
      codingNotes: "Primäre Enuresis (nie trocken) vs. sekundäre Enuresis (nach mind. 6–12 Monaten Trockenheit, oft nach Belastung) klinisch unterscheiden.",
      keywords: ["Enuresis", "Einnässen", "Bettnässen", "5 Jahre", "F98.0"]
    },
    {
      code: "F98.1",
      block: "F90-F99",
      name: "Nichtorganische Enkopresis",
      enName: "Nonorganic encopresis",
      duration: "Kind ≥ 4 Jahre; mind. 1×/Monat über ≥ 6 Monate",
      summary: "Wiederholtes willkürliches oder unwillkürliches Absetzen von Stuhl an nicht dafür vorgesehenen Stellen (Kleidung, Boden) ab einem Entwicklungsalter von mindestens 4 Jahren ohne erklärende organische Erkrankung.",
      groups: [
        {
          id: "f981_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Chronologisches und geistiges Entwicklungsalter mindestens 4 Jahre" },
            { id: "c2", text: "Wiederholtes Absetzen von normalem oder fast normalem Stuhl an unangemessenen Orten (mind. 1×/Monat über mindestens 6 Monate)" },
            { id: "c3", text: "Ausschluss organischer Ursachen (z.B. Morbus Hirschsprung, Spina bifida, Analfissur/rein organische Obstipation ohne psychische Komponente)" }
          ]
        }
      ],
      includes: ["Funktionelle / psychogene Enkopresis (mit oder ohne Obstipation/Überlaufinkontinenz)"],
      excludes: ["Organische Stuhlinkontinenz (R15)"],
      dd: [
        { code: "F98.0", note: "Nichtorganische Enuresis." }
      ],
      codingNotes: "Somatische Abklärung auf chronische Obstipation mit Überlauf-Enkopresis ist zwingend erforderlich!",
      keywords: ["Enkopresis", "Einkoten", "4 Jahre", "6 Monate", "F98.1"]
    },
    {
      code: "F98.2",
      block: "F90-F99",
      name: "Fütterstörung (F98.2) & Pica (F98.3) im Kleinkind- und Kindesalter",
      enName: "Feeding disorder (F98.2) and Pica (F98.3) of infancy and childhood",
      duration: "≥ 1 Monat (Beginn < 6. LJ bei F98.2)",
      summary: "F98.2: Anhaltende Nahrungsverweigerung, extrem wählerisches Essverhalten oder Rumination im Säuglings-/Kleinkindalter (< 6 J.) mit mangelnder Gewichtszunahme/Gewichtsverlust ohne organische Krankheit. F98.3: Anhaltendes Essen nicht-essbarer Substanzen (Erde, Farbe, Papier).",
      groups: [
        {
          id: "f982_spec",
          title: "Spezifisches Syndrom (zutreffenden Typ markieren)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "F98.2 Fütterstörung: Anhaltende Nahrungsverweigerung / extrem wählerisches Essen (≥ 1 Mon.) vor dem 6. LJ mit fehlender Gewichtszunahme oder Gewichtsverlust bei ausreichendem Nahrungsangebot und ohne organische Erkrankung" },
            { id: "s2", text: "F98.3 Pica: Anhaltendes Essen nicht-essbarer Substanzen (Erde, Farbsplitter, Papier, Haare etc.) über ≥ 1 Monat bei Entwicklungsalter ≥ 2 Jahre ohne kulturelle Akzeptanz" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f982_sub",
          label: "Exakter 4.-Stellen-Code",
          options: [
            { suffix: "", label: "F98.2 · Fütterstörung im frühen Kindesalter" },
            { suffix: " (→ F98.3)", label: "F98.3 · Pica im Kindesalter" }
          ]
        }
      ],
      includes: ["Ruminationsstörung im Säuglingsalter (F98.2)", "Pica (F98.3)"],
      excludes: ["Anorexia nervosa (F50.0)"],
      dd: [
        { code: "F50.0", note: "Anorexia nervosa: Körperschemastörung und Angst vor Gewichtszunahme." }
      ],
      codingNotes: "Bei Pica unbedingt Bleivergiftung, Eisenmangel und Parasiten medizinisch abklären!",
      keywords: ["Fütterstörung", "Rumination", "Pica", "F98.2", "F98.3"]
    },
    {
      code: "F98.5",
      block: "F90-F99",
      name: "Stottern [Stammeln] (F98.5), Poltern (F98.6) & Stereotype Bewegungsstörungen (F98.4)",
      enName: "Stuttering (F98.5), Cluttering (F98.6) & Stereotyped movement disorders (F98.4)",
      duration: "Anhaltend (≥ 3 Monate bei Stottern/Poltern)",
      summary: "F98.5 Stottern: häufige Wiederholungen/Dehnungen von Lauten/Silben oder Blockierungen des Redeflusses. F98.6 Poltern: überstürzte, unrhythmische, schwer verständliche Sprechweise ohne Blockaden. F98.4 Stereotype Bewegungsstörungen: wiederholte, scheinbar ziel- und funktionslose motorische Verhaltensweisen (z.B. Kopfschlagen, Schaukeln).",
      groups: [
        {
          id: "f985_spec",
          title: "Spezifische Kriterien (zutreffenden Typ markieren)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "F98.5 Stottern: Häufige Wiederholungen oder Dehnungen von Lauten, Silben oder Wörtern sowie häufiges Zögern oder Pausen, die den rhythmischen Sprachfluss deutlich stören (mind. 3 Monate, deutliche Beeinträchtigung)" },
            { id: "s2", text: "F98.6 Poltern: Schnelle Sprechgeschwindigkeit mit Störung des Redeflusses, aber OHNE echte Stotter-Blockaden; sprunghafte, unrhythmische, oft schwer verständliche Sprache" },
            { id: "s3", text: "F98.4 Stereotype Bewegungsstörungen: Willkürliche, wiederholte, stereotype, nicht-funktionale (oft rhythmische) Bewegungen wie Körperschaukeln, Kopfschlagen, Selbstbeissen — nicht Teil von Autismus, Ticstörung oder Zwangsstörung" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f985_sub",
          label: "Exakter 4.-Stellen-Code",
          options: [
            { suffix: "", label: "F98.5 · Stottern [Stammeln]" },
            { suffix: " (→ F98.6)", label: "F98.6 · Poltern" },
            { suffix: " (→ F98.4)", label: "F98.4 · Stereotype Bewegungsstörungen" },
            { suffix: " (→ F98.8)", label: "F98.8 · Sonstige (z.B. Aufmerksamkeitsstörung OHNE Hyperaktivität / ADS, Nägelkauen, Daumenlutschen)" }
          ]
        }
      ],
      includes: ["Stottern (F98.5)", "Poltern (F98.6)", "Stereotype Bewegungsstörungen (F98.4)", "Aufmerksamkeitsstörung ohne Hyperaktivität / ADS (F98.8)"],
      excludes: ["Ticstörungen (F95)", "Zwangsstörung (F42)", "ADHS mit Hyperaktivität (F90.0)"],
      dd: [
        { code: "F95.0", note: "Ticstörungen: unwillkürlich, nicht-rhythmisch, plötzlich einschiessend." },
        { code: "F90.0", note: "ADHS: bei reiner Unaufmerksamkeit ohne Hyperaktivität F98.8 verwenden." }
      ],
      codingNotes: "Merke: Reine Aufmerksamkeitsstörung OHNE Hyperaktivität (ADS) wird in ICD-10 unter F98.8 codiert!",
      keywords: ["Stottern", "Poltern", "stereotype Bewegungsstörung", "ADS", "ohne Hyperaktivität", "F98.5", "F98.8"]
    },
    {
      code: "F99",
      block: "F90-F99",
      name: "Psychische Störung ohne nähere Angabe",
      enName: "Mental disorder, not otherwise specified",
      duration: "Variabel",
      summary: "Restkategorie, die nach WHO-Empfehlung nur verwendet werden darf, wenn keinerlei andere Kategorie aus F00–F98 anwendbar ist.",
      groups: [
        {
          id: "f99_core",
          title: "Kriterien (erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Klinisch bedeutsame psychische Störung liegt vor, aber keine Kategorie aus F00–F98 ist anwendbar oder die Datenlage erlaubt noch keine spezifischere Zuordnung" }
          ]
        }
      ],
      includes: ["Psychische Krankheit o.n.A."],
      excludes: ["Organische psychische Störung o.n.A. (F09)"],
      dd: [
        { code: "F09", note: "Organische psychische Störung o.n.A., falls organische Genese wahrscheinlich." }
      ],
      codingNotes: "WHO rät von der Verwendung von F99 ausdrücklich ab, wann immer eine spezifischere Verdachts- oder Restkategorie möglich ist.",
      keywords: ["nicht näher bezeichnet", "Restkategorie", "F99"]
    }
  ];

  window.ICD10_FULL_DATA.disorders = window.ICD10_FULL_DATA.disorders.concat(F80_F99);
})();
