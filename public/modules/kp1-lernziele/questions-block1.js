/* ============================================================================
 * KP1 Lernziele — Vollständiges Fragenpaket Block 1 (Skript 1 & 2)
 * 34 Fragen über alle 9 Block-1-Lernziele (Block 1A: 20 · Block 1B: 14)
 * Formate: 12x Typ A (5 Optionen), 11x Kprim (4 Aussagen R/F), 11x Zuordnung
 * 100 % folienbasiert (Skript 1 S. 18–79, Skript 2 S. 5–43, Skript 6 S. 11/15/23)
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B1 = [
    // =========================================================================
    // BLOCK 1A · SKRIPT 1 (20 Fragen: LZ 1.1 bis LZ 1.5)
    // =========================================================================

    // --- LZ 1.1: Begriff der psychischen Störung (S. 18–26) ---
    {
      id: "lz1-q01",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 23,
      pageLabel: "Skript 1 · S. 23–24",
      type: "single",
      prompt:
        "Gemäss der im Skript dargestellten DSM-5-Definition psychischer Störungen (APA): Welche Situation erfüllt für sich allein KEINE psychische Störung?",
      options: [
        "Ein klinisch bedeutsames Syndrom mit gestörter Emotionsregulation und erheblichem Alltagsleiden.",
        "Ein psychisches Muster mit dysfunktionalen kognitiven Prozessen und eingeschränkter Berufsfähigkeit.",
        "Eine kulturell anerkannte, erwartbare Trauerreaktion nach dem kürzlichen Tod einer geliebten Person.",
        "Eine Verhaltensstörung aufgrund psychobiologischer Dysfunktion mit relevanter sozialer Beeinträchtigung.",
        "Ein wiederkehrendes Erlebensmuster mit deutlichem Leidensdruck und beeinträchtigter Alltagsfunktion.",
      ],
      answer: 2,
      explanation:
        "Nach APA (Skript 1, S. 24) gilt eine normativ erwartete und kulturell anerkannte Reaktion auf übliche Stressoren oder Verlust (wie der Tod einer geliebten Person) explizit nicht als psychische Störung.",
      searchTerms: ["psychische Störung", "APA", "Verlust", "Trauer"],
    },
    {
      id: "lz1-q02",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 22,
      pageLabel: "Skript 1 · S. 21–22",
      type: "match",
      prompt:
        "Devianz beschreibt die Abweichung von einer Norm. Ordnen Sie jede klinische Einschätzung der passenden Normart aus Skript 1 zu.",
      pairs: [
        {
          left: "Ein Symptomwert liegt ausserhalb des üblichen Streubereichs der Bevölkerungsverteilung.",
          right: "Statistische Norm",
        },
        {
          left: "Die betroffene Person erlebt ihre anhaltende Niedergeschlagenheit selbst als stark belastend.",
          right: "Subjektive Norm",
        },
        {
          left: "Ein Verhalten verstösst deutlich gegen kulturell geteilte Konventionen einer Gesellschaft.",
          right: "Soziale Norm",
        },
        {
          left: "Aufgrund der Beschwerden kann die Person Beruf und Alltag nicht mehr bewältigen.",
          right: "Funktionsnorm",
        },
        {
          left: "Der psychische Zustand wird an einem theoretisch vollkommenen Idealbild von Gesundheit gemessen.",
          right: "Idealnorm",
        },
      ],
      explanation:
        "Skript 1 (S. 22) unterscheidet fünf Normarten zur Einordnung von Devianz: Statistische, Subjektive, Soziale, Funktions- und Idealnorm.",
      searchTerms: ["Devianz", "Arten von Normen", "Funktionsnorm", "Idealnorm"],
    },
    {
      id: "lz1-q03",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 20,
      pageLabel: "Skript 1 · S. 19–24",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Kennzeichen und Definition psychischer Störungen (Skript 1) jeweils als Richtig oder Falsch:",
      statements: [
        {
          text: "Psychische Erkrankungen zeigen Besonderheiten in Emotionen, Denken, Verhalten sowie körperlichen Funktionen und Empfindungen.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 20): Genau diese vier Bereiche definieren die klinischen Erscheinungsformen psychischer Erkrankungen.",
        },
        {
          text: "Politisch, religiös oder sexuell abweichendes Verhalten gilt nach APA bereits ohne zugrundeliegende Dysfunktion als psychische Störung.",
          correct: false,
          reason: "Falsch (Skript 1, S. 24): Sozial abweichende Verhaltensweisen und Konflikte mit der Gesellschaft sind keine psychischen Störungen, sofern keine psychologische, biologische oder entwicklungsbezogene Dysfunktion zugrunde liegt.",
        },
        {
          text: "Zu den vier zentralen Definitionsmerkmalen im Skript gehören Devianz, Leidensdruck, Beeinträchtigung sowie Selbst- oder Fremdgefährdung.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 21): Alle vier Kriterien werden zur Bestimmung psychischer Besonderheiten herangezogen.",
        },
        {
          text: "Die dimensionale Betrachtung teilt psychische Beschwerden strikt in die zwei getrennten Kategorien «gesund» und «krank» ohne Übergang ein.",
          correct: false,
          reason: "Falsch (Skript 1, S. 19): Eine strenge Zweiteilung entspricht der kategorialen Einteilung; die dimensionale Sicht beschreibt ein Kontinuum der Symptomausprägung.",
        },
      ],
      explanation:
        "Skript 1 (S. 19–24) kontrastiert dimensionale vs. kategoriale Sichtweisen, nennt die vier Kennzeichen (Devianz, Leidensdruck, Beeinträchtigung, Gefährdung) und grenzt normatives bzw. sozial abweichendes Verhalten ab.",
      searchTerms: ["Kennzeichen psychischer Erkrankungen", "Devianz", "Leidensdruck", "dimensional"],
    },
    {
      id: "lz1-q04",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 26,
      pageLabel: "Skript 1 · S. 25–26",
      type: "single",
      prompt:
        "Welchen Leitgedanken hebt die im Skript zitierte WHO-Leitlinie (2025) zur Weiterentwicklung der psychiatrischen Versorgung besonders hervor?",
      options: [
        "Den Schutz von Menschenrechten, ganzheitliche Behandlung, Prävention und Einbezug von Betroffenen.",
        "Die Konzentration psychiatrischer Versorgung auf langfristige geschlossene Anstalten zur Sicherheit.",
        "Die ausschliessliche Fokussierung auf medikamentöse Therapien ohne soziale oder präventive Massnahmen.",
        "Den Verzicht auf diagnostische Einordnungen zugunsten rein politischer Bewertungen psychischer Krisen.",
        "Die Beschränkung von Mitbestimmungsrechten bei stationären Aufnahmen zur einheitlichen Steuerung.",
      ],
      answer: 0,
      explanation:
        "Die WHO-2025-Leitlinie (Skript 1, S. 26) betont den Wandel vom «Wegsperren» hin zu Menschenrechten, holistischer/ambulanter und vernetzter Versorgung, Prävention, sozialen Faktoren sowie aktiver Beteiligung von Menschen mit eigener Erfahrung.",
      searchTerms: ["WHO 2025", "Mitbestimmung", "Prävention", "Münsterlingen"],
    },

    // --- LZ 1.2: Modellperspektiven & Integration (S. 28–41) ---
    {
      id: "lz1-q05",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 40,
      pageLabel: "Skript 1 · S. 28, 40–41",
      type: "single",
      prompt:
        "Welche Aussage charakterisiert das integrative Vulnerabilitäts-Stress-Modell im Vergleich zu einzelnen Modellperspektiven gemäss Skript 1 am treffendsten?",
      options: [
        "Es erklärt depressive Erkrankungen primär über ein neurobiologisches Serotonindefizit ohne Umwelteinflüsse.",
        "Es führt psychische Erkrankungen primär auf unbewusste frühkindliche Verlusterfahrungen zurück.",
        "Es ersetzt die kognitive Triade nach Beck vollständig durch isolierte genetische Erblichkeitsschätzungen.",
        "Es verknüpft individuelle Verletzlichkeit und belastende Ereignisse zur Erklärung der Störungsentstehung.",
        "Es gilt in der modernen Psychopathologie als endgültige, statische und allgemeingültige Gesamttheorie.",
      ],
      answer: 3,
      explanation:
        "Das Vulnerabilitäts-Stress-Modell (Skript 1, S. 40) integriert Disposition/Verletzlichkeit und akute Stressoren. Zugleich betont S. 41 ausdrücklich, dass keine vorliegende Theorie statisch, endgültig oder allgemeingültig ist.",
      searchTerms: ["Vulnerabilitäts-Stress-Modell", "Modellperspektiven", "Hoyer"],
    },
    {
      id: "lz1-q06",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 36,
      pageLabel: "Skript 1 · S. 36 (+ Skript 2 · S. 6)",
      type: "single",
      prompt:
        "Was beschreibt die kognitive Triade nach Aaron T. Beck im Rahmen der kognitiv-behavioralen Perspektive auf depressive Erkrankungen?",
      options: [
        "Die Kombination aus Serotonin-, Noradrenalin- und Dopaminmangel als biologische Hauptursache.",
        "Negative Grundannahmen einer Person über sich selbst, über die Umwelt bzw. Welt und über die Zukunft.",
        "Das Zusammenspiel aus genetischer Vererbung, strukturellen Hirnveränderungen und frühem Stress.",
        "Die Abfolge von objektiver Verlusterfahrung, unbewusster Trauerarbeit und pathologischer Melancholie.",
        "Das Gleichgewicht aus sozialer Norm, individueller Funktionsnorm und subjektivem Leidensdruck.",
      ],
      answer: 1,
      explanation:
        "Die kognitive Triade nach Aaron T. Beck (Skript 1, S. 36 & Skript 2, S. 6) umfasst drei systematisch verzerrte Bereiche: negative Ansichten über sich selbst, die Welt und die Zukunft.",
      searchTerms: ["kognitive Triade", "Beck", "kognitiv-behavioral"],
    },
    {
      id: "lz1-q07",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 29,
      pageLabel: "Skript 1 · S. 29–39",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den verschiedenen Modellperspektiven am Beispiel depressiver Erkrankungen (Skript 1):",
      statements: [
        {
          text: "Die Monoamin-Hypothese postuliert eine verringerte Verfügbarkeit von Serotonin, Noradrenalin und Dopamin, gilt jedoch heute als zu vereinfacht.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 29): Rund 90 % der Befragten (Pilkington et al., 2013) glauben an eine einfache «chemische Dysbalance», doch die reine Serotonin-Mangel-These greift zu kurz.",
        },
        {
          text: "Sigmund Freud unterscheidet bei Verlusterfahrungen zwischen gesunder Trauer und pathologischer Melancholie mit herabgesetztem Selbstgefühl und Selbstvorwürfen.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 38): In «Trauer und Melancholie» (1917) beschreibt Freud tiefe Verstimmung, Interessenverlust, Leistungshemmung und Selbstbeschimpfungen («Der Schatten des Objekts fiel auf das Ich»).",
        },
        {
          text: "Die kognitiv-behaviorale Perspektive berücksichtigt neben dysfunktionalen Kognitionen (Beck) auch Verstärkerverlust und Rückzugskreisläufe (Lewinsohn).",
          correct: true,
          reason: "Korrekt (Skript 1, S. 35–36): Sowohl die Verhaltensaktivierungs-/Verstärkerverlust-Perspektive (Lewinsohn & Graf) als auch Becks kognitive Triade gehören dazu.",
        },
        {
          text: "Laut Skript ersetzen moderne neurobiologische Befunde frühere psychologische Theorien vollständig und machen sie wissenschaftlich wertlos.",
          correct: false,
          reason: "Falsch (Skript 1, S. 41): Keine Theorie ist endgültig oder allgemeingültig; unterschiedliche Theorien leisten jeweils eigene aktuelle oder historische Erkenntnisbeiträge.",
        },
      ],
      explanation:
        "Skript 1 (S. 28–41) stellt neurobiologische, kognitiv-behaviorale und psychodynamische Modelle am Beispiel der Depression gegenüber und plädiert für eine integrative Perspektive.",
      searchTerms: ["Monoamin-Hypothese", "Freud", "Melancholie", "Lewinsohn"],
    },
    {
      id: "lz1-q08",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 28,
      pageLabel: "Skript 1 · S. 28–40",
      type: "match",
      prompt:
        "Ordnen Sie jeden Erklärungsfokus am Beispiel der Depression der passenden Modellperspektive aus Skript 1 zu.",
      pairs: [
        {
          left: "Strukturelle/funktionelle Hirnveränderungen, Genetik, frühe Stresseffekte und Neurotransmitter.",
          right: "Neurobiologische Perspektive",
        },
        {
          left: "Verlust positiver Verstärker, sozialer Rückzugskreislauf und negative kognitive Triade nach Beck.",
          right: "Kognitiv-behaviorale Perspektive",
        },
        {
          left: "Unbewusste Verarbeitung von Verlusterfahrungen, Selbstvorwürfe und Melancholie nach Freud.",
          right: "Psychodynamische Perspektive",
        },
        {
          left: "Wechselwirkung von individueller Verletzlichkeit (Disposition) und akuten Belastungsfaktoren.",
          right: "Integrative Perspektive (Vulnerabilitäts-Stress)",
        },
      ],
      explanation:
        "Skript 1 (S. 28–40) gliedert die ätiologischen Zugänge in neurobiologische, kognitiv-behaviorale, psychodynamische und integrative Modellperspektiven.",
      searchTerms: ["Modellperspektiven", "Neurobiologische", "Psychodynamische", "Vulnerabilitäts-Stress"],
    },

    // --- LZ 1.3: Klassifikationssysteme DSM-5 / ICD-10 / ICD-11 (S. 43–55) ---
    {
      id: "lz1-q09",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 45,
      pageLabel: "Skript 1 · S. 45, 52 & 55",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur psychiatrischen Klassifikation (Rosenhan-Studie, DSM-5, ICD-10 und ICD-11) jeweils als Richtig oder Falsch:",
      statements: [
        {
          text: "Die Rosenhan-Studie kritisierte Schubladendenken in der Diagnostik und gab einen wichtigen Anstoss für moderne operationalisierte Diagnostik.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 45): Rosenhan zeigte die Uneindeutigkeit unstandardisierter Diagnosen auf und förderte operationalisierte Kriterien.",
        },
        {
          text: "Die ICD-10 berücksichtigt im Vergleich zum DSM-5 deutlich expliziter geschlechtsspezifische Unterschiede und kulturelle Besonderheiten.",
          correct: false,
          reason: "Falsch (Skript 1, S. 52): Umgekehrt berücksichtigt das DSM-5 im Gegensatz zur ICD-10 geschlechtsspezifische Unterschiede und kulturelle Besonderheiten genauer.",
        },
        {
          text: "In der ICD-11 entfällt die Kategorie «Störungen mit Beginn in der Kindheit», um Störungen umfassender über die Lebensspanne zu berücksichtigen.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 55): Dies ist eine der zentralen strukturellen Neuerungen beim Übergang von ICD-10 zu ICD-11.",
        },
        {
          text: "Transsexualität wird in der ICD-11 neu als eigenständige Untergruppe im Kapitel der psychischen Störungen klassifiziert.",
          correct: false,
          reason: "Falsch (Skript 1, S. 55): Transsexualität wurde aus den psychischen Störungen entfernt und steht neu als Geschlechtsinkongruenz im Bereich der sexuellen Gesundheit.",
        },
      ],
      explanation:
        "Zentrale Unterschiede zwischen ICD-10, DSM-5 und ICD-11 sowie die historische Bedeutung der Rosenhan-Studie finden sich in Skript 1 auf den Seiten 45, 52 und 55.",
      searchTerms: ["Rosenhan", "DSM-5", "ICD-11", "Geschlechtsinkongruenz"],
    },
    {
      id: "lz1-q10",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 43,
      pageLabel: "Skript 1 · S. 43–46",
      type: "single",
      prompt:
        "Welche zentrale «Take-Home»-Einsicht vermittelt Skript 1 zur historischen Entwicklung psychiatrischer Klassifikationssysteme?",
      options: [
        "Psychiatrische Diagnosen bilden unveränderliche biologische Naturgesetze mit endgültiger Trennschärfe ab.",
        "Klassifikationssysteme sind nie ideal, sondern Konsensus-Systeme mit zeitlich begrenzten Diagnosekonstrukten.",
        "Unstandardisierte klinische Eindrücke sind zuverlässiger als explizit beschriebene diagnostische Kriterien.",
        "Die Entwicklung von ICD und DSM verlief unabhängig von gesellschaftlichen oder historischen Einflüssen.",
        "Seit der Rosenhan-Studie wurde auf kategoriale Diagnosen in Klinik und Forschung vollständig verzichtet.",
      ],
      answer: 1,
      explanation:
        "Skript 1 betont auf S. 43 («Klassifikationssysteme sind nie ideal! (Konsensus)») und S. 46 («Take Home: Diagnosen psychischer Störungen sind als zeitlich begrenzte Konstrukte anzusehen»), dass explizite Kriterien die Beurteilungszuverlässigkeit erhöhen, Systeme aber wandelbar bleiben.",
      searchTerms: ["Klassifikation psychischer Störungen", "Konsensus", "zeitlich begrenzte Konstrukte"],
    },
    {
      id: "lz1-q11",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 52,
      pageLabel: "Skript 1 · S. 51–52 (+ Skript 2 · S. 5)",
      type: "single",
      prompt:
        "Welche Aussage beschreibt das Verhältnis zwischen ICD-10 und DSM-5 gemäss den Vorlesungsfolien korrekt?",
      options: [
        "Das DSM-5 ist das verbindliche Klassifikationssystem der WHO für alle Spitäler im europäischen Raum.",
        "ICD-10 und DSM-5 sind inhaltlich deckungsgleich und unterscheiden sich lediglich in der deutschen Übersetzung.",
        "Die ICD-10 besitzt durchwegs härtere und speziellere Kriterien als das amerikanische Forschungssystem DSM-5.",
        "Das DSM-5 wird vorwiegend im europäischen Klinikalltag verwendet, während die ICD in den USA dominiert.",
        "Das DSM-5 enthält teils explizitere Kriterien, ist forschungsrelevant und diente als Wegweiser für die ICD-11.",
      ],
      answer: 4,
      explanation:
        "Gemäss Skript 1 (S. 51–52) und Skript 2 (S. 5) ist das DSM-5 das US-System mit spezielleren, teils expliziteren und «härteren» Kriterien, zentral für die Forschung, sensibler für Geschlecht/Kultur und ein Wegweiser für die ICD-11.",
      searchTerms: ["ICD-10 versus DSM-5", "Forschung", "Wegweiser"],
    },
    {
      id: "lz1-q12",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 55,
      pageLabel: "Skript 1 · S. 55",
      type: "match",
      prompt:
        "Ordnen Sie jede wesentliche Neuerung der ICD-11 (im Vergleich zur ICD-10) dem jeweils betroffenen Störungsbereich zu.",
      pairs: [
        {
          left: "Übergang zu einer dimensionalen Schweregraddiagnostik statt isolierter Einzelkategorien.",
          right: "Persönlichkeitsstörungen",
        },
        {
          left: "Neuaufnahme der komplexen PTBS sowie der anhaltenden Trauerstörung.",
          right: "Belastungs- / stressassoziierte Störungen",
        },
        {
          left: "Zusammenfassung als Fütter- und Essstörungen inkl. neuer Diagnose Binge-Eating-Störung.",
          right: "Essstörungen",
        },
        {
          left: "Erweiterung der Substanzklassen sowie Vereinfachung der Abhängigkeitskriterien (3 statt 6).",
          right: "Suchtstörungen",
        },
        {
          left: "Verlagerung aus den psychischen Störungen in den Bereich der sexuellen Gesundheit.",
          right: "Geschlechtsinkongruenz (vormals Transsexualität)",
        },
      ],
      explanation:
        "Alle fünf strukturellen Hauptänderungen von ICD-10 zu ICD-11 sind auf Skript 1, S. 55 zusammengefasst.",
      searchTerms: ["Änderungen von ICD-10 zu ICD-11", "dimensional", "komplexe PTBS", "Binge-Eating"],
    },

    // --- LZ 1.4: Wichtige epidemiologische Begriffe (S. 57–65 + Skript 6 S. 11 & 23) ---
    {
      id: "lz1-q13",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 60,
      pageLabel: "Skript 1 · S. 60–62",
      type: "match",
      prompt:
        "Ordnen Sie jede epidemiologische Definition aus Skript 1 dem jeweils zutreffenden Fachbegriff zu.",
      pairs: [
        {
          left: "Zahl der Neuerkrankungen in einem bestimmten Zeitraum innerhalb einer definierten Population.",
          right: "Inzidenz",
        },
        {
          left: "Anteil der Erkrankungsfälle zu einem genau festgelegten Zeitpunkt in einer definierten Population.",
          right: "Punktprävalenz",
        },
        {
          left: "Gleichzeitiges Vorliegen mehrerer verschiedener psychischer oder somatischer Erkrankungen.",
          right: "Komorbidität",
        },
        {
          left: "Summenmass der Krankheitslast aus Lebensjahren mit Behinderung (YLD) und vorzeitigem Tod (YLL).",
          right: "DALY",
        },
        {
          left: "Verbleibende Lebensjahre gewichtet nach Lebensqualität (1 = volle Gesundheit, 0 = Versterben).",
          right: "QALY",
        },
      ],
      explanation:
        "Die Kernbegriffe Prävalenzarten, Inzidenz, Komorbidität sowie DALY und QALY sind in Skript 1 auf den Seiten 60–62 definiert.",
      searchTerms: ["Inzidenz", "Punktprävalenz", "Komorbidität", "DALY", "QALY"],
    },
    {
      id: "lz1-q14",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 64,
      pageLabel: "Skript 1 · S. 63–65 (+ Skript 6 · S. 11)",
      type: "kprim",
      prompt:
        "In einer Studie (Skript 1, S. 65) entwickeln unter Medikament A 20 von 100 Personen eine Nebenwirkung, unter Placebo 50 von 100 Personen. Beurteilen Sie folgende Aussagen zu Risk Ratio (RR) und Odds Ratio (OR):",
      statements: [
        {
          text: "Das Risk Ratio (RR) beträgt 0,40, was einem um 60 % niedrigeren Nebenwirkungsrisiko unter Medikament A entspricht.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 65): RR = (20/100) / (50/100) = 0,40, also ein um 60 % reduziertes Risiko.",
        },
        {
          text: "Die Odds in der Placebo-Gruppe betragen 1,00, weil die Wahrscheinlichkeit für das Ereignis exakt bei p = 0,50 liegt.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 64–65): Odds = 50 / 50 = 1,00 (Ereignis tritt gleich wahrscheinlich ein wie nicht ein).",
        },
        {
          text: "Ein Odds Ratio (OR) von 2 zwischen Frauen und Männern bedeutet direkt, dass Frauen ein exakt doppelt so hohes Risiko haben.",
          correct: false,
          reason: "Falsch (Skript 1, S. 64): OR = 2 bedeutet ein doppeltes Odds (Chancenverhältnis), ausdrücklich nicht automatisch ein doppeltes Risiko.",
        },
        {
          text: "Risk Ratio und Odds Ratio weichen besonders bei sehr seltenen Ereignissen stark voneinander ab und stimmen bei häufigen überein.",
          correct: false,
          reason: "Falsch (Skript 1, S. 65): Umgekehrt liegen RR und OR bei seltenen Ereignissen nahe beieinander, weichen aber bei häufigen Ereignissen deutlich ab.",
        },
      ],
      explanation:
        "RR vergleicht Wahrscheinlichkeiten (Risiken), OR vergleicht Chancen (p/(1−p)). Bei häufigen Ereignissen (wie 20 % vs. 50 %) weichen RR (0,40) und OR (0,25) erheblich voneinander ab (Skript 1, S. 63–65).",
      searchTerms: ["Risk Ratio", "Odds Ratio", "Chancenverhältnis"],
    },
    {
      id: "lz1-q15",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 60,
      pageLabel: "Skript 1 · S. 60–61 (+ Skript 2 · S. 7)",
      type: "single",
      prompt:
        "In einer Gemeinde sind im Jahr 2024 insgesamt 500 von 10'000 Personen an einer Depression erkrankt. 80 davon entwickelten die Erkrankung im Jahr 2024 neu, 420 waren bereits vor 2024 erkrankt. Welche Aussage trifft zu?",
      options: [
        "Die 12-Monats-Prävalenz liegt bei 80/10'000 und die Inzidenz bei 500/10'000 Einwohner:innen.",
        "Die 12-Monats-Prävalenz liegt bei 500/10'000 und die Inzidenz bei 80/10'000 Einwohner:innen.",
        "Prävalenz und Inzidenz sind mit 500/10'000 identisch, weil beide denselben Jahreszeitraum betrachten.",
        "Die Inzidenz liegt bei 420/10'000, da nur bereits bestehende Fälle die Inzidenzrate bestimmen.",
        "Die Punktprävalenz liegt bei 80/10'000 und das Erkrankungsrisiko exakt bei 420/10'000 Personen.",
      ],
      answer: 1,
      explanation:
        "Originalbeispiel aus Skript 2, S. 7 (zu Skript 1, S. 60–61): Prävalenz umfasst alle erkrankten Personen im Zeitraum (500/10'000), während Inzidenz ausschliesslich die Neuerkrankungen zählt (80/10'000).",
      searchTerms: ["Prävalenz", "Inzidenz", "Neuerkrankungen"],
    },
    {
      id: "lz1-q16",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 62,
      pageLabel: "Skript 1 · S. 60–64 (+ Skript 6 · S. 11 & 23)",
      type: "kprim",
      prompt:
        "Prüfungsnahe Kprim-Aufgabe (vgl. Skript 6, S. 11 & 23): Beurteilen Sie folgende Aussagen zu epidemiologischen Kennzahlen:",
      statements: [
        {
          text: "Prävalenz kann ausschliesslich für einen einzelnen Zeitpunkt bestimmt werden, während Inzidenz immer einen Zeitraum voraussetzt.",
          correct: false,
          reason: "Falsch (Skript 1, S. 60 & Skript 6, S. 23): Prävalenz gibt es sowohl für einen Zeitpunkt (Punktprävalenz) als auch für Zeiträume (12-Monats- und Lebenszeitprävalenz).",
        },
        {
          text: "Ein QALY-Wert von 0,7 für ein Jahr mit Depression bedeutet, dass dieses Jahr als äquivalent zu 0,7 Jahren in voller Gesundheit gewertet wird.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 62 & Skript 6, S. 23): QALY gewichtet Lebensjahre zwischen 1 (volle Gesundheit) und 0 (Tod).",
        },
        {
          text: "Erkranken in einer Gruppe mit Kindheitstrauma 40 von 100 und ohne Trauma 20 von 100 an Depression, liegt das Risk Ratio bei 2,0 und das Odds Ratio bei rund 2,67.",
          correct: true,
          reason: "Korrekt (Skript 6, S. 11): RR = 0,40 / 0,20 = 2,0; OR = (40/60) / (20/80) = 0,67 / 0,25 ≈ 2,67.",
        },
        {
          text: "Sowohl beim Risk Ratio als auch beim Odds Ratio bedeutet ein Wert von 1, dass zwischen Merkmal und Erkrankung kein Zusammenhang besteht.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 64 & Skript 6, S. 11): RR = 1 bzw. OR = 1 zeigt identische Risiken bzw. Chancen in beiden Gruppen an.",
        },
      ],
      explanation:
        "Diese vier Prüfpunkte verbinden die Definitionen aus Skript 1 (S. 60–64) direkt mit den Prüfungsbeispielen aus Skript 6 (S. 11 & 23).",
      searchTerms: ["QALY", "Prävalenz", "Risk Ratio", "Odds Ratio"],
    },

    // --- LZ 1.5: Häufigkeit, Ersterkrankungsalter & Bevölkerungsgruppen (S. 66–76) ---
    {
      id: "lz1-q17",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 66,
      pageLabel: "Skript 1 · S. 66",
      type: "single",
      prompt:
        "Welchen Rang nehmen psychische Störungen gemäss Global Burden of Disease (2017, Skript 1 S. 66) bei den verlorenen Lebensjahren durch Tod oder Behinderung (DALY) ein?",
      options: [
        "Weltweit Rang 12 über alle Altersgruppen sowie Rang 4 bei Jugendlichen und jungen Erwachsenen.",
        "Weltweit Rang 2 über alle Altersgruppen sowie Rang 6 bei Jugendlichen und jungen Erwachsenen.",
        "Weltweit Rang 6 über alle Altersgruppen und Rang 1 bei Jugendlichen und jungen Erwachsenen.",
        "Weltweit Rang 1 über alle Altersgruppen und Rang 3 bei Jugendlichen und jungen Erwachsenen.",
        "Weltweit Rang 10 über alle Altersgruppen sowie Rang 2 bei Personen über 65 Lebensjahren.",
      ],
      answer: 2,
      explanation:
        "Laut Global Burden of Disease 2017 (Skript 1, S. 66) stehen psychische Störungen gemessen an DALYs weltweit an Platz 6 und in der Altersgruppe der Jugendlichen und jungen Erwachsenen sogar an Platz 1.",
      searchTerms: ["DALY", "Global Burden of Disease", "Platz 1", "Jugendlichen"],
    },
    {
      id: "lz1-q18",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 68,
      pageLabel: "Skript 1 · S. 68, 71, 73 & 76",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Epidemiologie und Krankheitslast psychischer Erkrankungen (Skript 1):",
      statements: [
        {
          text: "Gemäss einer ZHAW-Studie (Stucki et al., 2023) bilden psychische und Suchterkrankungen mit 14,6 % die grösste Krankheitsgruppe bei den Schweizer Gesundheitskosten.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 76): Bei Gesamtausgaben von CHF 77,7 Mrd. (2017) entfallen CHF 11,4 Mrd. (14,6 %) auf psychische und Suchterkrankungen (Platz 1 noch vor muskuloskelettalen Erkrankungen mit 14,1 %).",
        },
        {
          text: "In der niederländischen Studie (Ten Have et al., 2023) stiegen die psychischen Störungen während Covid-19 in allen Altersgruppen gleichmässig stark an.",
          correct: false,
          reason: "Falsch (Skript 1, S. 71): Über die Gesamtbevölkerung unterschieden sich die Raten vor vs. während Covid-19 nicht signifikant — aber es zeigte sich ein deutlicher Anstieg bei Kindern/Jugendlichen, insbesondere jungen Frauen.",
        },
        {
          text: "In europäischen Übersichten (Wittchen et al., 2011) kann eine Störung trotz höherer Prävalenz absolut weniger Betroffene zählen, wenn unterschiedliche Altersgruppen untersucht wurden.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 68 & Skript 6, S. 15): Genau auf diesen Effekt weist die Bildlegende ausdrücklich hin.",
        },
        {
          text: "Prävalenzunterschiede zwischen Studien entstehen unter anderem durch unterschiedliche Erhebungsmethoden, Klassifikationssysteme, Zeiträume und kulturelle Faktoren.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 73): Fremd- vs. Selbsteinschätzung, DSM vs. ICD, Untersuchungszeiträume sowie Stichprobe/Geschlecht/Stigma führen zu abweichenden Raten.",
        },
      ],
      explanation:
        "Die vier Aussagen greifen die zentralen epidemiologischen Kernfolien aus Skript 1 (S. 68, 71, 73 und 76) auf.",
      searchTerms: ["Gesundheitskosten", "Stucki", "Ten Have", "Wittchen"],
    },
    {
      id: "lz1-q19",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 73,
      pageLabel: "Skript 1 · S. 73",
      type: "single",
      prompt:
        "Welche Kombination nennt ausschliesslich im Skript aufgeführte Ursachen für unterschiedliche Prävalenzangaben psychischer Erkrankungen in der Literatur?",
      options: [
        "Fremd- vs. Selbsteinschätzung, DSM vs. ICD, Untersuchungszeiträume sowie Bevölkerungsgruppen und Kultur.",
        "Medikamentenpreise, Spitalbettenanzahl, Ausbildungsdauer der Behandelnden sowie Krankenkassenprämien.",
        "Ausschlusskriterien nach APA, Anzahl der AMDP-Bereiche, Therapieschule sowie Dauer des Erstgesprächs.",
        "Kognitive Triade nach Beck, Vererbbarkeitsindex, Serotoninspiegel sowie Anzahl früherer Episoden.",
        "Verhältnis von Typ-A- zu Kprim-Fragen, klinischer Eindruck, Jahreszeit sowie Stichproben-Randomisierung.",
      ],
      answer: 0,
      explanation:
        "Skript 1 (S. 73) benennt exakt vier Ursachenblöcke: Untersuchungsmethoden (Fremd-/Selbsteinschätzung), Klassifikationssysteme (DSM vs. ICD), Untersuchungszeiträume sowie untersuchte Bevölkerungsgruppen und kulturelle Faktoren (z. B. Geschlecht, Stigma).",
      searchTerms: ["Ursachen für unterschiedliche Angaben", "Prävalenz", "Fremd-", "Stigma"],
    },
    {
      id: "lz1-q20",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 66,
      pageLabel: "Skript 1 · S. 66–76",
      type: "match",
      prompt:
        "Ordnen Sie jeden im Skript vorgestellten epidemiologischen Schwerpunkt dem jeweils passenden zentralen Befund zu.",
      pairs: [
        {
          left: "Global Burden of Disease (2017) — DALYs",
          right: "Psychische Störungen: weltweit Rang 6, bei Jugendlichen/jungen Erwachsenen Rang 1",
        },
        {
          left: "ZHAW-Kostenstudie Schweiz (Stucki et al., 2023)",
          right: "Psychische & Suchterkrankungen mit 14,6 % (CHF 11,4 Mrd.) grösste Krankheitsgruppe",
        },
        {
          left: "Covid-19-Verlauf Niederlande (Ten Have et al., 2023)",
          right: "Gesamtprävalenz nicht signifikant verändert, aber Anstieg bei jungen Frauen & Jugendlichen",
        },
        {
          left: "Europäische Prävalenzdaten (Wittchen et al., 2011)",
          right: "Höhere Prozentrate kann kleinere Fallzahl bedeuten, da teils andere Altersgruppen erfasst sind",
        },
      ],
      explanation:
        "Diese vier Kernbefunde fassen die gesellschaftliche und epidemiologische Relevanz psychischer Erkrankungen aus Skript 1 (S. 66–76) zusammen.",
      searchTerms: ["Stucki", "Ten Have", "Global Burden of Disease", "Wittchen"],
    },

    // =========================================================================
    // BLOCK 1B · SKRIPT 2 (14 Fragen: LZ 1.6 bis LZ 1.9)
    // =========================================================================

    // --- LZ 1.6: Ziele, Struktur & Inhalt psychiatrisches Erstgespräch (S. 12–27) ---
    {
      id: "lz1-q21",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 15,
      pageLabel: "Skript 2 · S. 15–16 (+ Skript 3 · S. 5)",
      type: "single",
      prompt:
        "Welche Abfolge beschreibt die drei zentralen Phasen des psychiatrischen Erstgesprächs gemäss Skript 2 korrekt?",
      options: [
        "Anamnese erheben, psychopathologischen Befund notieren und ICD-10-Diagnose stellen.",
        "Begrüssung, standardisierter Symptomtest und Festlegung der medikamentösen Therapie.",
        "Fremdanamnese einholen, freie Assoziation zulassen und ohne Zusammenfassung enden.",
        "Eröffnung (Setting & offene Frage), Exploration (Erhebung) sowie Abschluss.",
        "Krankheitskonzept klären, Familienanamnese prüfen und erst am Ende Risiken klären.",
      ],
      answer: 3,
      explanation:
        "Skript 2 (S. 16, auch Aufwärmquiz Skript 3 S. 5) strukturiert das psychiatrische Erstgespräch klar in 1. Eröffnung, 2. Exploration und 3. Abschluss.",
      searchTerms: ["Struktur des psychiatrischen Erstgesprächs", "Eröffnung", "Exploration", "Abschluss"],
    },
    {
      id: "lz1-q22",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "Skript 2 · S. 16",
      type: "match",
      prompt:
        "Ordnen Sie jedes Element bzw. jede Beispielfrage der passenden Phase des psychiatrischen Erstgesprächs (Skript 2, S. 16) zu.",
      pairs: [
        {
          left: "Klärung von Ziel, Dauer und Schweigepflicht sowie offene Frage («Was führt Sie hierher?»).",
          right: "1. Eröffnung",
        },
        {
          left: "Strukturierung der Aussagen des Gegenübers und gezieltes Nachfragen zu Beschwerden.",
          right: "2. Exploration",
        },
        {
          left: "Erhebung der Anamnese sowie des psychopathologischen Befunds im Gespräch.",
          right: "2. Exploration",
        },
        {
          left: "Zusammenfassen des Gesprächsinhalts und Rückfrage, ob dies dem eigenen Erleben entspricht.",
          right: "3. Abschluss",
        },
        {
          left: "Nachfrage zum Befinden nach dem Gespräch («Wie war das jetzt für Sie?»), Dank & Procedere.",
          right: "3. Abschluss",
        },
      ],
      explanation:
        "Die konkrete Aufgabenverteilung auf Eröffnung, Exploration und Abschluss inklusive der wörtlichen Beispielfragen steht auf Skript 2, S. 16.",
      searchTerms: ["Eröffnung", "Exploration", "Abschluss", "Schweigepflicht"],
    },
    {
      id: "lz1-q23",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 20,
      pageLabel: "Skript 2 · S. 20–27",
      type: "match",
      prompt:
        "Skript 2 gliedert die Anamneseerhebung in fünf Bereiche. Ordnen Sie die jeweiligen Leitfragen dem passenden Anamnesebereich zu.",
      pairs: [
        {
          left: "Beschwerden, Auslöser, Verlauf, Fremd-/Selbstgefährdung, Freiwilligkeit, subjektives Krankheitskonzept.",
          right: "Anlass & Hauptproblem",
        },
        {
          left: "Genussmittel und Drogen: aktuell oder anamnestisch, regelmässig oder gelegentlich, wie viel?",
          right: "Substanzanamnese",
        },
        {
          left: "Frühere stationäre/ambulante Behandlungen, weitere psychische sowie somatische Leiden und Medikamente.",
          right: "Psychiatrische & somatische Vorgeschichte",
        },
        {
          left: "Psychiatrische Erkrankungen und Suizide/Suizidversuche bei Angehörigen; Eltern & Geschwister aktuell.",
          right: "Familienanamnese",
        },
        {
          left: "Arbeit, Wohnsituation, soziales Umfeld, Familie sowie ggf. einschneidende Lebensereignisse.",
          right: "Biographie & aktuelle soziale Situation",
        },
      ],
      explanation:
        "Alle fünf Anamnesebereiche und ihre konkreten Unterfragen sind in Skript 2 auf den Seiten 20–27 detailliert dargestellt.",
      searchTerms: ["Erhebung der Anamnese", "Substanzanamnese", "Familienanamnese", "Krankheitskonzept"],
    },
    {
      id: "lz1-q24",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 15,
      pageLabel: "Skript 2 · S. 15–27",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Zielen, Ablauf und Inhalten eines psychiatrischen Erstgesprächs (Skript 2):",
      statements: [
        {
          text: "Zu den drei Hauptzielen gehören Beziehungsaufbau, Erhebung von Anamnese/Befund sowie Entwicklung eines Verständnisses für die Situation.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 15): Genau diese drei Ziele bilden die Grundlage des Erstgesprächs.",
        },
        {
          text: "Die Abklärung von Selbst- und Fremdgefährdung sowie des subjektiven Krankheitskonzepts gehört zum Bereich «Anlass & Hauptproblem».",
          correct: true,
          reason: "Korrekt (Skript 2, S. 22): Ebenso wie Notfall vs. geplant, Freiwilligkeit, Auslöser, Verlauf und bisherige Behandlungsversuche.",
        },
        {
          text: "Somatische Vorerkrankungen und aktuelle Medikamente werden im psychiatrischen Erstgespräch bewusst ausgeklammert, da sie rein ärztlich sind.",
          correct: false,
          reason: "Falsch (Skript 2, S. 25): Somatische Erkrankungen (aktuell/anamnestisch) und Medikamente sind fester Bestandteil der Vorgeschichte.",
        },
        {
          text: "Ein psychiatrisches Erstgespräch sollte im Klinikalltag nach demselben starren Fragenkatalog ablaufen, unabhängig von der Verfassung des Gegenübers.",
          correct: false,
          reason: "Falsch (Skript 2, S. 17): Die Form des Gesprächs muss flexibel an die aktuellen Möglichkeiten des Gegenübers angepasst werden.",
        },
      ],
      explanation:
        "Ziele (S. 15), flexible Anpassung (S. 17) und die Anamnesebereiche (S. 20–27) sichern sowohl Beziehung als auch klinische Vollständigkeit.",
      searchTerms: ["Ziele des psychiatrischen Erstgesprächs", "Selbstgefährdung", "somatische Vorgeschichte"],
    },

    // --- LZ 1.7: Informationen im Erstgespräch einholen (S. 16–17, 29–30) ---
    {
      id: "lz1-q25",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "Skript 2 · S. 16–17",
      type: "single",
      prompt:
        "Wie sollten wichtige Informationen zu Beginn eines psychiatrischen Erstgesprächs gemäss Skript 2 idealerweise eröffnet und eingeholt werden?",
      options: [
        "Mit geschlossenen Ja/Nein-Checklisten ohne vorherige Klärung von Dauer oder Schweigepflicht.",
        "Durch sofortige Fremdanamnese der Angehörigen vor dem ersten Gespräch mit der betroffenen Person.",
        "Mit Klärung von Setting/Schweigepflicht, offener Einstiegsfrage und späterem gezieltem Nachfragen.",
        "Durch direkte Konfrontation mit der Verdachtsdiagnose, um die Krankheitseinsicht frühzeitig zu testen.",
        "Mit einer starren Abfolge biographischer Fragen ab der Kindheit vor jeder Klärung des Hauptanlasses.",
      ],
      answer: 2,
      explanation:
        "Nach Skript 2 (S. 16) startet die Eröffnung mit Settingklärung (Ziel, Dauer, Schweigepflicht) und einer offenen Frage; erst in der Exploration folgen Strukturierung und gezieltes Nachfragen, angepasst an das Gegenüber (S. 17).",
      searchTerms: ["Setting", "Schweigepflicht", "Offene Frage", "Exploration"],
    },
    {
      id: "lz1-q26",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 30,
      pageLabel: "Skript 2 · S. 30",
      type: "match",
      prompt:
        "Skript 2 (S. 30) unterscheidet Informationsquellen und Erfassungsmethoden für den psychopathologischen Befund. Ordnen Sie jeden Ansatz korrekt zu.",
      pairs: [
        {
          left: "Direkte Befragung und Verhaltensbeobachtung der betroffenen Person im Gespräch.",
          right: "Informationsquelle: Betroffene Person",
        },
        {
          left: "Einholen von Schilderungen naher Bezugspersonen (z. B. Partner:in, Familie).",
          right: "Informationsquelle: Fremdanamnese",
        },
        {
          left: "Einbezug von Berichten oder Rückmeldungen vorbehandelnder Ärzt:innen oder Therapeut:innen.",
          right: "Informationsquelle: Andere Fachpersonen",
        },
        {
          left: "Offenes klinisches Gespräch ohne fix vorgegebene Frageformulierung.",
          right: "Methode: Freie Exploration",
        },
        {
          left: "Standardisierte Erfassung von Symptomen und Schweregrad mittels Tests, Checklisten oder Fragebögen.",
          right: "Methode: Standardisierte Verfahren",
        },
      ],
      explanation:
        "Skript 2 (S. 30) listet exakt drei Personen-Informationsquellen (Betroffene, nahe Bezugspersonen/Fremdanamnese, andere Fachpersonen) sowie drei Erfassungsmethoden (freie Exploration, semistandardisierte Interviews, standardisierte Tests/Checklisten/Fragebögen).",
      searchTerms: ["Informationsquellen", "Fremdanamnese", "Erfassungsmethoden", "Exploration"],
    },
    {
      id: "lz1-q27",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 30,
      pageLabel: "Skript 2 · S. 16, 29–30",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Informationsgewinnung im psychiatrischen Erstgespräch (Skript 2):",
      statements: [
        {
          text: "Der psychopathologische Befund stützt sich im Gespräch ausschliesslich auf direkte Befragung, nicht auf Verhaltensbeobachtung.",
          correct: false,
          reason: "Falsch (Skript 2, S. 29–30): Beide Kanäle — aktive Befragung und direkte Verhaltensbeobachtung — fliessen in den Befund ein.",
        },
        {
          text: "Unter Fremdanamnese versteht man die Befragung naher Bezugspersonen als ergänzende Informationsquelle.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 30): Neben der betroffenen Person und anderen Fachpersonen liefern nahe Bezugspersonen wichtige Fremdanamnese-Daten.",
        },
        {
          text: "Im Gesprächsabschluss sollte bewusst auf eine Zusammenfassung verzichtet werden, um das Gegenüber nicht zu beeinflussen.",
          correct: false,
          reason: "Falsch (Skript 2, S. 16): Im Abschluss wird der Gesprächsinhalt zusammengefasst und rückgefragt, ob dies dem Erleben entspricht.",
        },
        {
          text: "Semistandardisierte Interviews sind gemäss Skript für die Erhebung psychopathologischer Symptome ungeeignet.",
          correct: false,
          reason: "Falsch (Skript 2, S. 30): Semistandardisierte Interviews gehören ausdrücklich zu den drei zentralen Erfassungsmethoden.",
        },
      ],
      explanation:
        "Skript 2 (S. 16 & 29–30) zeigt, wie offene Gesprächsführung, gezieltes Nachfragen, verschiedene Informationsquellen und Erfassungsmethoden ineinandergreifen.",
      searchTerms: ["Fremdanamnese", "Semistandardisierte Interviews", "Befragung und Beobachtung"],
    },

    // --- LZ 1.8: Verhältnis psychopathologischer Befund vs. Diagnose (S. 33–39) ---
    {
      id: "lz1-q28",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 37,
      pageLabel: "Skript 2 · S. 34 & 37 (+ Skript 3 · S. 6)",
      type: "single",
      prompt:
        "Wie verhalten sich der psychopathologische Befund und die psychiatrische Diagnose (nach ICD/DSM) gemäss Skript 2 zueinander?",
      options: [
        "Der Befund beschreibt die Krankheitsgeschichte seit der Kindheit, die Diagnose den aktuellen Moment.",
        "Psychopathologischer Befund und ICD-10-Diagnose sind synonym, sobald mindestens drei Symptome vorliegen.",
        "Die Diagnose wird in der Regel vor dem Befund gestellt, um danach gezielt passende Symptome zu suchen.",
        "Der Befund liefert bereits alle Verlaufskriterien, sodass keine ergänzende Anamnese mehr erforderlich ist.",
        "Der Befund beschreibt den aktuellen psychischen Zustand; die Diagnose ordnet in ein System ein.",
      ],
      answer: 4,
      explanation:
        "Skript 2 (S. 29 & 37): Der psychopathologische Befund ist die detaillierte, querschnittliche Beschreibung des aktuellen psychischen Zustands; die Diagnose ordnet gesammelte Befunde (inkl. Verlauf/Anamnese) in ein Klassifikationssystem ein und prüft Kriterien.",
      searchTerms: ["psychopathologischer Befund", "Diagnose", "Klassifikationssystem"],
    },
    {
      id: "lz1-q29",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 34,
      pageLabel: "Skript 2 · S. 34–35",
      type: "match",
      prompt:
        "Skript 2 (S. 34–35) unterscheidet die Ebenen des diagnostischen Prozesses sowie spezifische vs. unspezifische Symptome. Ordnen Sie die Beispiele korrekt zu.",
      pairs: [
        {
          left: "Kommentierende oder dialogische Stimmen, Intrusionen, Kontrollverlust beim Essen/Trinken.",
          right: "Spezifische / obligate Symptome (Leitsymptome)",
        },
        {
          left: "Grübeln, sozialer Rückzug, Schlafstörungen (bei vielen verschiedenen Störungen möglich).",
          right: "Unspezifische / fakultative Symptome (Nebensymptome)",
        },
        {
          left: "Depressives Syndrom oder paranoid-halluzinatorisches Syndrom.",
          right: "Ebene 2: Syndrom",
        },
        {
          left: "F20.0 Paranoide Schizophrenie (Bezeichnung einer klassifizierten Erkrankung).",
          right: "Ebene 3: Diagnose",
        },
      ],
      explanation:
        "Der diagnostische Prozess verläuft über Symptome (spezifisch vs. unspezifisch) → Syndrome → Diagnose als Krankheitsbezeichnung (Skript 2, S. 34–35).",
      searchTerms: ["Ebenen des diagnostischen Prozesses", "Syndrom", "obligate", "fakultative"],
    },
    {
      id: "lz1-q30",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 38,
      pageLabel: "Skript 2 · S. 38 (+ Skript 3 · S. 7)",
      type: "match",
      prompt:
        "Wie gut eignet sich das AMDP-System für die klassifikatorische Diagnostik nach ICD-10 (Stieglitz et al., 2023; Skript 2, S. 38)? Ordnen Sie die Störungsgruppen korrekt zu.",
      pairs: [
        {
          left: "Depressive Episode, Manische Episode, Bipolare affektive Störung",
          right: "Geeignet",
        },
        {
          left: "Schizophrenie und Zwangsstörung",
          right: "Geeignet",
        },
        {
          left: "Angststörungen",
          right: "Bedingt geeignet",
        },
        {
          left: "Organische Störungen",
          right: "Bedingt geeignet",
        },
        {
          left: "Persönlichkeitsstörungen und Störungen durch psychotrope Substanzen",
          right: "Ungeeignet",
        },
      ],
      explanation:
        "Gemäss Skript 2, S. 38 (Stieglitz et al., 2023, S. 72) ist AMDP geeignet für affektive Störungen, Schizophrenie und Zwangsstörung; bedingt geeignet für Angst- und organische Störungen; ungeeignet für Persönlichkeitsstörungen und Substanzstörungen.",
      searchTerms: ["AMDP-System", "geeignet", "bedingt geeignet", "ungeeignet"],
    },
    {
      id: "lz1-q31",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 35,
      pageLabel: "Skript 2 · S. 35, 37–38",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Rolle spezifischer Symptome und zur AMDP-Eignung für ICD-10-Diagnosen (Skript 2):",
      statements: [
        {
          text: "Schlafstörungen und sozialer Rückzug gelten als unspezifische (fakultative) Symptome, da sie bei zahlreichen psychischen Störungen auftreten.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 35): Ebenso wie Grübeln sind sie nicht störungsspezifisch.",
        },
        {
          text: "Das AMDP-System ist für die klassifikatorische ICD-10-Diagnostik von Persönlichkeitsstörungen besonders gut geeignet.",
          correct: false,
          reason: "Falsch (Skript 2, S. 38): Persönlichkeitsstörungen (und Störungen durch psychotrope Substanzen) sind mit AMDP explizit als «ungeeignet» eingestuft, da AMDP querschnittlich-symptomatisch erfasst.",
        },
        {
          text: "Für die ICD-10-Diagnostik von Schizophrenie, Zwangsstörung und depressiver Episode gilt das AMDP-System als geeignet.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 38): Alle drei stehen in der Spalte «geeignet».",
        },
        {
          text: "Intrusionen (unwillkürliche belastende Erinnerungen) werden im Skript als Beispiel für spezifische bzw. obligate Leitsymptome aufgeführt.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 35): Zusammen mit kommentierenden/dialogischen Stimmen und Kontrollverlust beim Essen/Trinken.",
        },
      ],
      explanation:
        "Die Unterscheidung spezifischer vs. unspezifischer Symptome (S. 35) und die AMDP-Eignungstabelle (S. 38) sind zentrale KP1-Prüfungspunkte aus Block 1B.",
      searchTerms: ["spezifisch", "unspezifisch", "AMDP", "Persönlichkeitsstörungen"],
    },

    // --- LZ 1.9: AMDP-Bereiche, Vorgehen & Befunderhebung (S. 29–32) ---
    {
      id: "lz1-q32",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 29,
      pageLabel: "Skript 2 · S. 29 & 32",
      type: "single",
      prompt:
        "Welche Charakterisierung beschreibt das Vorgehen beim psychopathologischen Befund nach dem AMDP-System (Skript 2) zutreffend?",
      options: [
        "Eine tiefenpsychologische Deutung unbewusster Konflikte entlang der gesamten bisherigen Biographie.",
        "Eine standardisierte Schweregrad-Skala von 0 bis 10 für alle 200 somatischen und psychischen Symptome.",
        "Eine retrospektive Familienbefragung ohne Einbezug des gegenwärtigen Erlebens oder Gesprächsverhaltens.",
        "Eine deskriptive, querschnittliche Beschreibung aktueller Symptome in 12 Bereichen (100 Merkmale).",
        "Eine rein freie Prosa-Notiz ohne fest definierte Begriffe, die jede Fachperson individuell formuliert.",
      ],
      answer: 3,
      explanation:
        "Skript 2 (S. 29 & 32): Der psychopathologische Befund ist deskriptiv und aktuell/querschnittlich, nutzt fest definierte Begriffe und umfasst im psychischen Teil des AMDP-Systems 12 Bereiche mit 100 Einzelsymptomen (in KP1 ohne Somatik & ohne Graduierung).",
      searchTerms: ["Definition psychopathologischer Befund", "12 Bereiche", "100 Einzelsymptome", "querschnittlich"],
    },
    {
      id: "lz1-q33",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 31,
      pageLabel: "Skript 2 · S. 31–32",
      type: "kprim",
      prompt:
        "Im Befundbeispiel von Skript 2 (S. 31) zeigt sich der Patient «wach, bewusstseinsklar, allseits orientiert», mit «gut systematisiertem Wahngebäude mit hoher Wahndynamik», «Verlangsamung und Inkohärenz im Denken», «Konzentrationsschwierigkeiten», «ängstlich-besorgter Grundhaltung mit Herabgestimmtheit bei gut erhaltener Schwingungsfähigkeit», ohne eruierbare Sinnestäuschungen/Ich-Störungen und ohne Krankheitseinsicht. Beurteilen Sie folgende Aussagen:",
      statements: [
        {
          text: "Im Bereich Bewusstsein und Orientierung liegt gemäss dem Befundtext kein pathologischer Befund vor.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 31): «wach, bewusstseinsklar, allseits orientiert» beschreibt einen unauffälligen Befund in den Bereichen 1 und 2.",
        },
        {
          text: "Verlangsamung und Inkohärenz im Denken gehören im AMDP-System zum Bereich der formalen Denkstörungen.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 31–32): «Formal fallen eine deutliche Verlangsamung und Inkohärenz im Denken auf» (Bereich 4).",
        },
        {
          text: "Der Befund belegt ausgeprägte akustische Halluzinationen und psychotische Ich-Störungen.",
          correct: false,
          reason: "Falsch (Skript 2, S. 31): Im Text heisst es ausdrücklich, dass Sinnestäuschungen oder psychotische Ich-Störungen im Gespräch «nicht eruierbar» sind.",
        },
        {
          text: "Fehlende Krankheitseinsicht wird im AMDP-System dem Bereich 12 («Andere Störungen») zugeordnet.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 31–32): Mangel an Krankheitseinsicht zählt zu den «Anderen Störungen» (Bereich 12).",
        },
      ],
      explanation:
        "Das Original-Befundbeispiel auf Skript 2 (S. 31) veranschaulicht, wie sowohl pathologische als auch unauffällige (negative) Befunde systematisch entlang der 12 AMDP-Bereiche (S. 32) dokumentiert werden.",
      searchTerms: ["Beispiel Psychopathologischer Befund", "Wahndynamik", "Inkohärenz", "Krankheitseinsicht"],
    },
    {
      id: "lz1-q34",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 32,
      pageLabel: "Skript 2 · S. 31–32",
      type: "match",
      prompt:
        "Ordnen Sie jeden Befundabschnitt aus dem Beispiel in Skript 2 (S. 31) dem zutreffenden AMDP-Bereich (S. 32) zu.",
      pairs: [
        {
          left: "Konzentrationsschwierigkeiten und beeinträchtigte Auffassung bei unauffälliger Merkfähigkeit.",
          right: "3. Aufmerksamkeits- und Gedächtnisstörungen",
        },
        {
          left: "Deutliche Verlangsamung und Inkohärenz im Gedankengang.",
          right: "4. Formale Denkstörungen",
        },
        {
          left: "Gut systematisiertes Wahngebäude mit hoher Wahndynamik, Beziehungs- und Verfolgungsideen.",
          right: "6. Wahn",
        },
        {
          left: "Ängstlich-besorgte Grundhaltung mit deutlicher Herabgestimmtheit bei erhaltener Schwingungsfähigkeit.",
          right: "9. Affektstörungen",
        },
        {
          left: "Fehlende Krankheitseinsicht bei glaubhafter Distanzierung von fremd-/selbstaggressiven Tendenzen.",
          right: "12. Andere Störungen",
        },
      ],
      explanation:
        "Jeder Abschnitt des strukturierten Befunds (S. 31) entspricht einer der 12 AMDP-Kategorien auf S. 32.",
      searchTerms: ["12 Bereiche", "Formale Denkstörungen", "Affektstörungen", "Andere Störungen"],
    },
  ];
})();
