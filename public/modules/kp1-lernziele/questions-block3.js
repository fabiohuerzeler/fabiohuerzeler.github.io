/* ============================================================================
 * KP1 Lernziele · Block 3 (Skript 4: Belastung/Trauma, Substanzgebrauch, Essstörungen)
 * 32 Prüfungsfragen (Typ A, Kprim & Dropdown/Zuordnung) · 100 % folienbasiert
 * Quellen: Skript 4 (KP1_Vorlesungstermin4.pdf, S. 15–83) & Skript 6 (Q&A S. 13)
 * Offizieller Prüfungsrahmen (Reflexion Lernziele Block 3):
 *   - Belastungsassoziiert: F43.1 (Fokus), F43.0, F43.2 + Zusatz-Lernziel Trauma
 *   - Substanzgebrauch: F10.0–F10.5 nur Erscheinungsbild & Klassifikationslogik
 *   - Essstörungen: F50.00, F50.01, F50.2 voll
 *   - Explizit ausgeklammert: Sucht-/Essstörungs-Entstehungsmodelle (S. 43 & 78)
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B3 = [
    // =========================================================================
    // BELASTUNGSASSOZIIERTE STÖRUNGEN — LZ 3.1: TRAUMABEGRIFF & VERLÄUFE (S. 15–23)
    // =========================================================================
    {
      id: "lz3-q01",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 19,
      pageLabel: "Skript 4 · S. 17 & 19",
      type: "single",
      prompt:
        "Welche Definition beschreibt den Traumabegriff gemäss WHO in Skript 4 (S. 19) zutreffend?",
      options: [
        "Jede alltägliche berufliche oder familiäre Überforderung, die länger als zwei Wochen anhält.",
        "Ein Ereignis aussergewöhnlicher Bedrohung oder Katastrophe, das bei fast jedem Verzweiflung auslöst.",
        "Eine rein biologische Überreaktion des Nervensystems ohne vorausgehendes äusseres Lebensereignis.",
        "Jede schmerzhafte Trennung oder Kündigung, sofern sie zu einer kurzfristigen Krankschreibung führt.",
        "Ein chronischer Konflikt im sozialen Umfeld, der sich vorwiegend durch Schlafstörungen äussert.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 19) zitiert die WHO-Definition: ein belastendes Ereignis oder eine Situation aussergewöhnlicher Bedrohung oder katastrophenartigen Ausmasses, die bei fast jedem eine tiefe Verzweiflung hervorrufen würde.",
      searchTerms: ["Was ist ein Trauma", "aussergewöhnlicher Bedrohung", "katastrophenartigen Ausmasses", "WHO"],
    },
    {
      id: "lz3-q02",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 19,
      pageLabel: "Skript 4 · S. 19",
      type: "match",
      prompt:
        "Ordnen Sie jedes psychologische Erlebensbeispiel einem der vier Kernmerkmale einer traumatischen Situation nach Skript 4 (S. 19) zu.",
      pairs: [
        {
          left: "Das Ereignis bricht ohne Vorwarnung über die betroffene Person herein.",
          right: "Plötzliches und unerwartetes Auftreten",
        },
        {
          left: "Intensive emotionale und kognitive Schockreaktion angesichts der Bedrohung.",
          right: "Entsetzen",
        },
        {
          left: "Erleben völliger Ohnmacht, das Geschehen nicht beeinflussen oder stoppen zu können.",
          right: "Subjektiv erlebter Kontrollverlust",
        },
        {
          left: "Erschütterung grundlegender Überzeugungen über Sicherheit, Gerechtigkeit und Verlässlichkeit.",
          right: "Infragestellung des bisherigen Wertesystems",
        },
      ],
      explanation:
        "Alle vier Merkmale einer traumatischen Situation (plötzliches Auftreten, Entsetzen, subjektiver Kontrollverlust, Infragestellung des Wertesystems) stehen direkt auf Skript 4, S. 19.",
      searchTerms: ["Kontrollverlust", "Entsetzen", "Wertesystems", "Plötzliches"],
    },
    {
      id: "lz3-q03",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 20,
      pageLabel: "Skript 4 · S. 20, 28 & 31",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu typischen psychischen Reaktionen und Erholungsverläufen nach traumatischen Ereignissen (Skript 4):",
      statements: [
        {
          text: "Die grosse Mehrheit traumatisierter Menschen erholt sich gemäss Shalev et al. (2009) und Bonanno et al. (2004) wieder ohne chronische Störung.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 20): Die grosse Mehrheit traumatisierter Menschen erholt sich.",
        },
        {
          text: "Im Mittel entwickeln rund 25 % aller mit einem traumatischen Ereignis konfrontierten Personen eine posttraumatische Belastungsstörung.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 28): Im Mittel entwickeln ca. 25 % der traumaexponierten Personen eine PTBS.",
        },
        {
          text: "Nach einem traumatischen Erlebnis entsteht im klinischen Bereich spezifisch eine PTBS; andere Störungen wie Depression oder Sucht folgen nicht daraus.",
          correct: false,
          reason: "Falsch (Skript 4, S. 31): Traumata können ebenso Depressionen, Substanz-, Persönlichkeits-, dissoziative, Angst- oder Essstörungen nach sich ziehen.",
        },
        {
          text: "Belastungsassoziierte Störungen beeinträchtigen in der Regel den affektiven Zustand, die Leistungsfähigkeit und soziale Beziehungen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 17): Genau diese drei Funktionsbereiche werden in der Definition hervorgehoben.",
        },
      ],
      explanation:
        "Resilienz und Spontanerholung sind nach Traumata häufiger als chronische PTBS (~25 % im Mittel); zugleich sind Traumafolgen diagnostisch deutlich breiter als nur PTBS (Skript 4, S. 17, 20, 28, 31).",
      searchTerms: ["grosse Mehrheit", "25 %", "Vielzahl anderer Störungen", "Bonanno"],
    },
    {
      id: "lz3-q04",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 28,
      pageLabel: "Skript 4 · S. 28",
      type: "single",
      prompt:
        "Wie hängt die Wahrscheinlichkeit, nach einem traumatischen Ereignis eine PTBS zu entwickeln, gemäss Skript 4 (S. 28, Sareen 2014) mit der Art des Traumas zusammen?",
      options: [
        "Verkehrsunfälle führen mit etwa 50 % am häufigsten zu PTBS, sexuelle Angriffe mit rund 10 %.",
        "Alle Trauma-Arten lösen unabhängig von ihrer Art nahezu identische PTBS-Raten von 25 % aus.",
        "Schwere Organerkrankungen bedingen mit rund 60 % das höchste Risiko für eine spätere PTBS.",
        "Physische/sexuelle Angriffe zeigen ca. 50 % PTBS-Rate, Unfälle/Organerkrankungen ca. 10 %.",
        "Nur Naturkatastrophen und Unfälle führen zur PTBS; zwischenmenschliche Gewalt liegt unter 5 %.",
      ],
      answer: 3,
      explanation:
        "Skript 4 (S. 28) betont die starke Abhängigkeit von der Trauma-Art: Am häufigsten folgt eine PTBS auf physische, v. a. sexuelle Angriffe (Prävalenzraten ca. 50 %), deutlich seltener auf Verkehrsunfälle oder schwere Organerkrankungen (ca. 10 %).",
      searchTerms: ["Art des Traumas", "sexueller Art", "50 %", "Verkehrsunfallopfer"],
    },
    {
      id: "lz3-q05",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 31,
      pageLabel: "Skript 4 · S. 19 & 31",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu möglichen Störungsbildern in Folge einer Traumatisierung (Skript 4, S. 19 & 31):",
      statements: [
        {
          text: "Zu den im Skript genannten Störungsbildern in Folge einer Traumatisierung zählen akute Belastungsstörung, Anpassungsstörung und PTBS.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 19): Diese stehen direkt unter «Störungsbilder in Folge einer Traumatisierung» (zusammen mit andauernder Persönlichkeitsänderung nach Extrembelastung).",
        },
        {
          text: "Traumatische Erlebnisse können auch dissoziative Störungen, Essstörungen und substanzbezogene Störungen nach sich ziehen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 31): Hoyer & Knappe (2022) nennen Depression, substanzbezogene, Persönlichkeits-, dissoziative, Angst- und Essstörungen.",
        },
        {
          text: "Sobald eine Person ein schweres Trauma erlebt hat, entwickelt sie in der grossen Mehrheit (über 85 %) eine chronische PTBS.",
          correct: false,
          reason: "Falsch (Skript 4, S. 20 & 28): Die grosse Mehrheit erholt sich; im Mittel entwickeln ca. 25 % eine PTBS.",
        },
        {
          text: "Eine Anpassungsstörung setzt zwingend ein katastrophales, lebensbedrohliches Extremtrauma im Sinne der WHO-Traumadefinition voraus.",
          correct: false,
          reason: "Falsch (Skript 4, S. 33): F43.2 entsteht nach einschneidenden Lebensveränderungen oder belastenden Lebensereignissen, nicht zwingend nach einem Extremtrauma.",
        },
      ],
      explanation:
        "Skript 4 (S. 19, 20, 31, 33) differenziert klar zwischen Extremtrauma, allgemeineren belastenden Lebensereignissen und dem breiten Spektrum möglicher Traumafolgestörungen.",
      searchTerms: ["Traumatisierung", "Hoyer & Knappe", "dissoziative Störungen", "Anpassungsstörung"],
    },

    // =========================================================================
    // BELASTUNGSASSOZIIERTE STÖRUNGEN — LZ 3.2: PTBS, ABR, F43.2 & ICD-11 (S. 24–34)
    // =========================================================================
    {
      id: "lz3-q06",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 26,
      pageLabel: "Skript 4 · S. 26",
      type: "match",
      prompt:
        "Ordnen Sie jede Symptomgruppe dem passenden klinischen Kernbereich der Posttraumatischen Belastungsstörung (PTBS, Skript 4, S. 26) zu.",
      pairs: [
        {
          left: "Sich aufdrängendes Wiedererleben des Traumas durch Flashbacks, Bilder oder Albträume.",
          right: "Intrusionen / Wiedererleben",
        },
        {
          left: "Gleichgültigkeit gegenüber anderen Menschen, Teilnahmelosigkeit und Anhedonie.",
          right: "Emotionale Taubheit («Numbing»)",
        },
        {
          left: "Aktives Ausweichen vor Orten, Gesprächen oder Reizen, die an das Trauma erinnern.",
          right: "Vermeidung traumaassoziierter Reize",
        },
        {
          left: "Vigilanzsteigerung, übermässige Schreckhaftigkeit und Schlaflosigkeit.",
          right: "Hyperarousal (erhöhtes Erregungsniveau)",
        },
      ],
      explanation:
        "Skript 4 (S. 26) beschreibt genau diese vier klinischen Hauptbereiche der PTBS nach ICD-10 (plus häufig assoziierte Angst, Depression und Suizidgedanken; Latenz Wochen bis Monate).",
      searchTerms: ["Intrusionen", "numbing", "Hyperarousal", "Vigilanzsteigerung"],
    },
    {
      id: "lz3-q07",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 25,
      pageLabel: "Skript 4 · S. 24–25",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den wichtigsten Änderungen im Kapitel «Störungen, die spezifisch stressassoziiert sind» in der ICD-11 (Skript 4, S. 24–25):",
      statements: [
        {
          text: "Die Komplexe PTBS und die Anhaltende (verlängerte) Trauerstörung wurden neu als eigenständige Störungsbilder aufgenommen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 24–25): Beide sind zentrale neue Diagnosen im stressassoziierten Kapitel der ICD-11.",
        },
        {
          text: "Die Akute Belastungsreaktion (F43.0) fällt in diesem Kapitel weg, da sie eher als «normale» Reaktion gilt und kein spezifischer Prädiktor für chronische Traumafolgen ist.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 25): Genau diese Begründung für den Wegfall von F43.0 als psychische Störung steht auf Folie 25.",
        },
        {
          text: "Bei der Anpassungsstörung wurden die Kriterien geschärft: gedankliche Überbeschäftigung mit dem Ereignis sowie mangelnde Anpassung mit Funktionsbeeinträchtigung.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 25): Beide neuen Schärfungskriterien für die Anpassungsstörung sind ausdrücklich aufgeführt.",
        },
        {
          text: "Reaktive Bindungsstörung und Bindungsstörung mit enthemmtem Verhalten wurden aus dem stressassoziierten Kapitel entfernt.",
          correct: false,
          reason: "Falsch (Skript 4, S. 24–25): Beide Kindheitsdiagnosen sind im Gegenteil NEU in diesem Kapitel aufgeführt.",
        },
      ],
      explanation:
        "Die Neugliederung der stressassoziierten Störungen in der ICD-11 (kPTBS, anhaltende Trauer, Wegfall ABR, Schärfung F43.2, Bindungsstörungen) ist zentraler Bestandteil von Block 3 (Skript 4, S. 24–25).",
      searchTerms: ["Komplexe PTBS", "Anhaltende Trauerstörung", "Akute Belastungsreaktion", "Überbeschäftigung"],
    },
    {
      id: "lz3-q08",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 27,
      pageLabel: "Skript 4 · S. 27",
      type: "single",
      prompt:
        "Welche drei Zusatzkriterien müssen in der ICD-11 über die drei PTBS-Kernkriterien hinaus erfüllt sein, um eine Komplexe PTBS (kPTBS) zu diagnostizieren (Skript 4, S. 27)?",
      options: [
        "Akustische Halluzinationen, formale Denkstörungen sowie fehlende Krankheitseinsicht im Gespräch.",
        "Emotionsregulationsprobleme, negatives Selbstkonzept und anhaltende Beziehungsprobleme.",
        "Schwere Alkoholabhängigkeit, chronische Schmerzstörung sowie wiederkehrende Panikattacken.",
        "Vollständige dissoziative Amnesie, manische Episoden sowie ausgeprägte Zwangshandlungen.",
        "Anhaltendes Untergewicht, ausgeprägte Körperschemastörung sowie hormonelle Veränderungen.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 27): In der ICD-11 umfasst PTBS 3 Kernkriterien (Wiedererleben, Vermeidung, anhaltende Bedrohungswahrnehmung) und richtet das Traumakriterium am individuellen Erleben aus; für die kPTBS kommen 3 weitere hinzu: Emotionsregulationsprobleme, negatives Selbstkonzept und anhaltende Probleme in zwischenmenschlichen Beziehungen.",
      searchTerms: ["Emotionsregulationsprobleme", "Negatives Selbstkonzept", "Bedrohungswahrnehmung", "komplexen PTBS"],
    },
    {
      id: "lz3-q09",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 28,
      pageLabel: "Skript 4 · S. 28 & 30",
      type: "single",
      prompt:
        "Welche epidemiologischen Kennzahlen zur PTBS nennt Skript 4 (S. 28, Sareen 2014)?",
      options: [
        "Lebenszeitprävalenz 15–25 %, Männer doppelt so häufig betroffen, ~75 % der Exponierten erkranken.",
        "Lebenszeitprävalenz 0,1–0,5 %, gleiche Verteilung nach Geschlecht, ~5 % nach sexuellen Angriffen.",
        "Lebenszeitprävalenz 1–7 %, Frauen etwa doppelt so häufig betroffen (10,4 % vs. 5 %), Ø 25 %.",
        "Lebenszeitprävalenz 8–12 %, Männer deutlich häufiger betroffen, Ø 60 % nach Verkehrsunfällen.",
        "Lebenszeitprävalenz 20–30 %, kein Einfluss der Trauma-Art, Frauen und Männer exakt 1:1.",
      ],
      answer: 2,
      explanation:
        "Skript 4 (S. 28): Lebenszeitprävalenz 1–7 %, Frauen etwa doppelt so häufig betroffen wie Männer (10,4 % vs. 5 %), und im Mittel entwickeln ca. 25 % der mit einem Trauma konfrontierten Personen eine PTBS.",
      searchTerms: ["1 % - 7 %", "10.4 %", "doppelt so häufig", "25 %"],
    },
    {
      id: "lz3-q10",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 30,
      pageLabel: "Skript 4 · S. 30",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den Ergebnissen der Latent-Class-Analyse von PTBS-Komorbiditäten (Galatzer-Levy et al., 2013; Skript 4, S. 30):",
      statements: [
        {
          text: "Die Analyse identifizierte drei Klassen: Stimmung/Angst, Stimmung/Angst/Substanzabhängigkeit sowie eine relativ reine PTBS-Klasse mit geringer Komorbidität.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 30): Genau diese Drei-Klassen-Lösung wurde bei n = 409 gefunden.",
        },
        {
          text: "Personen in den beiden hochkomorbiden Klassen zeigten nahezu 2,5-mal so hohe Raten an Suizidgedanken und stärkere PTBS-Symptome.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 30): Fast 2,5× höhere Suizidgedanken, schwerere PTBS-Symptomatik und höhere Wahrscheinlichkeit von Partnerschaftsgewalt.",
        },
        {
          text: "Frauen fielen in der Latent-Class-Analyse von Galatzer-Levy et al. deutlich häufiger als Männer in die Klasse mit zusätzlicher Substanzabhängigkeit.",
          correct: false,
          reason: "Falsch (Skript 4, S. 30): Männer fielen mit höchster Wahrscheinlichkeit in die Substanzabhängigkeits-Klasse («Men were most likely to fall into the substance dependent class»).",
        },
        {
          text: "Die niedrig-komorbide PTBS-Klasse ging in der Studie mit den höchsten Raten an Suizidgedanken und der stärksten Symptomausprägung einher.",
          correct: false,
          reason: "Falsch (Skript 4, S. 30): Die deutlich höheren Suizidgedanken und schwereren PTBS-Symptome traten in den beiden hochkomorbiden Klassen auf.",
        },
      ],
      explanation:
        "Galatzer-Levy et al. (2013, Skript 4 S. 30) verdeutlichen, wie stark hohe Komorbidität (Stimmung, Angst, Substanz) den Schweregrad und die Suizidalität bei PTBS erhöht.",
      searchTerms: ["Galatzer-Levy", "Latent Class Analysis", "suicidal ideation", "substance dependent"],
    },
    {
      id: "lz3-q11",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 32,
      pageLabel: "Skript 4 · S. 26, 32–33",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Merkmal der passenden ICD-10-Diagnose innerhalb der belastungsassoziierten Störungen (F43.0, F43.1, F43.2; Skript 4, S. 26 & 32–33) zu.",
      pairs: [
        {
          left: "Vorübergehende Reaktion nach aussergewöhnlicher Belastung; anfängliche «Betäubung», wechselndes Bild (Angst, Ärger, Rückzug), Amnesie möglich.",
          right: "Akute Belastungsreaktion (F43.0)",
        },
        {
          left: "Folgt einem Trauma mit Latenz von Wochen bis Monaten; Intrusionen, Numbing, Vermeidung und Hyperarousal.",
          right: "Posttraumatische Belastungsstörung (F43.1)",
        },
        {
          left: "Gestörter Anpassungsprozess nach einschneidender Lebensveränderung; meist nicht länger als 6 Monate; Alltagsroutine beeinträchtigt.",
          right: "Anpassungsstörung (F43.2)",
        },
        {
          left: "Fällt in der ICD-11 als eigenständige psychische Störung aus dem stressassoziierten Kapitel weg.",
          right: "Akute Belastungsreaktion (F43.0)",
        },
      ],
      explanation:
        "Skript 4 (S. 25, 26, 32–33) grenzt F43.0, F43.1 und F43.2 über Auslöser, zeitliche Latenz/Dauer, Leitsymptome und den ICD-11-Status klar voneinander ab.",
      searchTerms: ["Betäubung", "F43.0", "F43.2", "6 Monate"],
    },
    {
      id: "lz3-q12",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 34,
      pageLabel: "Skript 4 · S. 34",
      type: "single",
      prompt:
        "Welcher Grundsatz ist bei der Differenzialdiagnose belastungsassoziierter Störungen gemäss Skript 4 (S. 34) besonders zentral?",
      options: [
        "Wegen der vielfältigen Symptomatik ist das ganze Spektrum zu prüfen und Auslöse- von Kausalfaktor zu trennen.",
        "Belastungsassoziierte Störungen schliessen affektive und psychotische Differenzialdiagnosen meist aus.",
        "Jedes belastende Lebensereignis gilt diagnostisch automatisch als alleiniger Kausalfaktor einer Psychose.",
        "Vorbestehende Persönlichkeitsstörungen dürfen bei der Abklärung von Traumafolgen nicht berücksichtigt werden.",
        "Differenzialdiagnostisch ist vorwiegend zwischen F43.0 und F43.2, nicht aber gegen Angststörungen zu prüfen.",
      ],
      answer: 0,
      explanation:
        "Skript 4 (S. 34) betont: Weil die Symptomatik sehr vielfältig ist, muss das gesamte Spektrum (u. a. Angst, Depression, Modifikation vorbestehender PS, Psychosen) erwogen und zwischen belastenden Lebensereignissen als Auslöse- versus Kausalfaktoren differenziert werden.",
      searchTerms: ["Auslöse- oder Kausalfaktoren", "gesamte Spektrum", "Differenzialdiagnose bei belastungsassoziierten Störungen"],
    },

    // =========================================================================
    // SUBSTANZGEBRAUCHSSTÖRUNGEN — LZ 3.3: DEFINITION & KLASSIFIKATION (S. 35–51)
    // =========================================================================
    {
      id: "lz3-q13",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 38,
      pageLabel: "Skript 4 · S. 38–39",
      type: "single",
      prompt:
        "Wie charakterisiert Skript 4 (S. 38, inkl. Lindenmeyer 2001) psychotrope Substanzen und ihr Abhängigkeitspotenzial?",
      options: [
        "Sie wirken nur peripher auf Muskeln und lassen das neuronale Belohnungssystem völlig unbeeinflusst.",
        "Sie wirken direkt aufs ZNS, aktivieren das Belohnungssystem; erneute Einnahme stoppt Entzug/Nebenwirkung.",
        "Sie erzeugen zunächst unangenehme Hauptwirkungen und erst nach Jahren eine angenehme Entzugsreaktion.",
        "Sie umfassen primär illegale synthetische Drogen; legale Stoffe wie Alkohol zählen in der Regel nicht dazu.",
        "Sie führen nur dann zu Missbrauch, wenn von Beginn an keinerlei kurzfristiger positiver Effekt eintritt.",
      ],
      answer: 1,
      explanation:
        "Psychotrope Substanzen wirken direkt auf das ZNS (Wahrnehmung, Denken, Fühlen, Verhalten) und aktivieren bei exzessivem Konsum das neuronale Belohnungssystem. Nach Lindenmeyer (2001) ist ein Stoff ein Suchtmittel, wenn auf eine angenehme Hauptwirkung eine unangenehme Nebenwirkung folgt, die durch erneute Einnahme gestoppt werden kann (Skript 4, S. 38).",
      searchTerms: ["Psychotrope Substanzen", "Lindenmeyer", "Belohnungssystem", "Hauptwirkung"],
    },
    {
      id: "lz3-q14",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 42,
      pageLabel: "Skript 4 · S. 41–42",
      type: "match",
      prompt:
        "Ordnen Sie jede Definition dem passenden suchtmedizinischen Fachbegriff aus Skript 4 (S. 41–42, WHO / Falkai et al.) zu.",
      pairs: [
        {
          left: "Übermächtiges, unwiderstehliches Verlangen nach einer bestimmten Substanz (Suchtdruck / Craving).",
          right: "Psychische Abhängigkeit",
        },
        {
          left: "Gekennzeichnet durch Toleranzentwicklung (Dosissteigerung) sowie das Auftreten von Entzugserscheinungen.",
          right: "Physische (körperliche) Abhängigkeit",
        },
        {
          left: "Konsumverhalten, das bereits zu einer körperlichen und/oder psychischen Gesundheitsschädigung führt.",
          right: "Missbrauch / schädlicher Gebrauch",
        },
        {
          left: "Mehrfachabhängigkeit durch gleichzeitige Einnahme verschiedener Suchtmittel.",
          right: "Polytoxikomanie (polyvalente Sucht)",
        },
      ],
      explanation:
        "Skript 4 (S. 41–42) definiert exakt diese vier Kernbegriffe als Grundlage der Substanzdiagnostik.",
      searchTerms: ["Psychische Abhängigkeit", "Craving", "Toleranzentwicklung", "Polytoxikomanie"],
    },
    {
      id: "lz3-q15",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 44,
      pageLabel: "Skript 4 · S. 40 & 44",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Klassifikation von Suchterkrankungen in der ICD-10 und zum Wirkungsspektrum psychotroper Substanzen (Skript 4, S. 40 & 44):",
      statements: [
        {
          text: "Stoffgebundene Suchterkrankungen werden in der ICD-10 unter F10–F19 nach der jeweiligen Substanz und dem klinischen Zustandsbild kodiert.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 44): Zweidimensionale Logik aus psychotroper Substanz (z. B. F10 Alkohol) und klinischem Erscheinungsbild (z. B. Intoxikation).",
        },
        {
          text: "Nicht-stoffgebundene Suchterkrankungen wie pathologisches Spielen (F63.0) stehen in der ICD-10 bereits gemeinsam mit Alkohol im Kapitel F1.",
          correct: false,
          reason: "Falsch (Skript 4, S. 44): Pathologisches Spielen, Pyromanie und Kleptomanie stehen in der ICD-10 noch im Kapitel F63 (Impulskontrollstörungen) — erst in der ICD-11 werden sie zusammengeführt.",
        },
        {
          text: "Das psychotrope Wirkungsspektrum einzelner Substanzen bleibt gemäss Skript 4 unabhängig von der konsumierten Dosis weitgehend unverändert identisch.",
          correct: false,
          reason: "Falsch (Skript 4, S. 40): Die Übersicht zum Wirkungsspektrum hebt ausdrücklich hervor: «Wirkung stark dosisabhängig».",
        },
        {
          text: "Alkohol, Benzodiazepine und Opioide werden in der ICD-10 als legale bzw. ärztliche Stoffe allesamt ausserhalb des Kapitels F10–F19 eingeordnet.",
          correct: false,
          reason: "Falsch (Skript 4, S. 40 & 44): Alle drei gehören zu den psychotropen Substanzen, deren Störungen im ICD-10-Kapitel F10–F19 kodiert werden.",
        },
      ],
      explanation:
        "Die klare Trennung von F10–F19 (stoffgebunden) vs. F63 (nicht-stoffgebunden) in der ICD-10 bildet die Basis für das Verständnis des ICD-11-Wandels (Skript 4, S. 44 & 48).",
      searchTerms: ["F10-F19", "F63", "Pathologisches Spielen", "dosisabhängig"],
    },
    {
      id: "lz3-q16",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 45,
      pageLabel: "Skript 4 · S. 44–45",
      type: "match",
      prompt:
        "Gemäss Block-3-Lernziel sollen Sie die Logik und das klinische Erscheinungsbild von F10.0 bis F10.5 (Alkohol) aufzeigen können. Ordnen Sie jeden Code dem passenden klinischen Zustandsbild zu.",
      pairs: [
        {
          left: "Vorübergehender Rauschzustand nach Alkoholaufnahme mit Störungen von Bewusstsein, Kognition, Wahrnehmung oder Verhalten.",
          right: "F10.0 Akute Intoxikation",
        },
        {
          left: "Konsummuster, das bereits zu nachweislicher körperlicher oder psychischer Gesundheitsschädigung führt (ohne Vollbild Abhängigkeit).",
          right: "F10.1 Schädlicher Gebrauch",
        },
        {
          left: "Starkes Verlangen (Craving), Kontrollverlust, Toleranzentwicklung, Entzugssymptome und Fortsetzen trotz schädlicher Folgen.",
          right: "F10.2 Abhängigkeitssyndrom",
        },
        {
          left: "Typische vegetativ-psychische Symptome (z. B. Tremor, Unruhe, Schwitzen, Angst) nach Absetzen oder Reduktion nach anhaltendem Konsum.",
          right: "F10.3 Entzugssyndrom",
        },
        {
          left: "Halluzinationen, Wahnideen oder Verfolgungsgedanken während oder kurz nach Substanzgebrauch ohne Delir.",
          right: "F10.5 Psychotische Störung",
        },
      ],
      explanation:
        "Die ICD-10-Logik kombiniert die Substanz (F10 = Alkohol) mit der Nachkommastelle für das klinische Zustandsbild (.0 Intoxikation, .1 schädlicher Gebrauch, .2 Abhängigkeit, .3 Entzug, .4 Entzug mit Delir, .5 psychotische Störung).",
      searchTerms: ["F10", "Intoxikation", "Entzugssyndrom", "Abhängigkeitssyndrom"],
    },
    {
      id: "lz3-q17",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 48,
      pageLabel: "Skript 4 · S. 48 & 50–51",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den wichtigsten Änderungen bei Suchterkrankungen in der ICD-11 (Skript 4, S. 48, 50–51):",
      statements: [
        {
          text: "Stoffgebundene Substanzstörungen und nicht-stoffgebundene Verhaltenssüchte werden in der ICD-11 erstmals gemeinsam in einem übergeordneten Bereich zusammengeführt.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 48): «Störungen durch Substanzgebrauch oder Verhaltenssüchte».",
        },
        {
          text: "Der schädliche Gebrauch wird in der ICD-11 feiner differenziert in einzelne Episoden versus wiederholten (episodischen oder kontinuierlichen) Gebrauch.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 50): Genau diese Differenzierung bildet das Konsumspektrum adäquater ab.",
        },
        {
          text: "Die neue Kategorie «gefährlicher Gebrauch» steht in der ICD-11 nicht im Kapitel 6 (psychische Störungen), sondern im Kapitel 24.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 50–51): «Einführung der Kategorie gefährlicher Gebrauch (allerdings in Kapitel 24 und nicht 6)».",
        },
        {
          text: "Für die Diagnose einer Substanzabhängigkeit erhöht die ICD-11 die Anzahl der Kriterien von bisher 6 auf neu 10 Pflichtkriterien.",
          correct: false,
          reason: "Falsch (Skript 4, S. 51): Die Kriterien werden im Gegenteil von 6 (ICD-10) auf 3 vereinfacht, wovon 2 vorliegen müssen.",
        },
      ],
      explanation:
        "Zusammenführung mit Verhaltenssüchten, feinere Abbildung der Konsummuster (inkl. gefährlicher Gebrauch in Kap. 24) und Reduktion von 6 auf 3 Abhängigkeitskriterien prägen die ICD-11 (Skript 4, S. 48–51).",
      searchTerms: ["Verhaltenssüchte", "gefährlicher Gebrauch", "Kapitel 24", "neu 3"],
    },
    {
      id: "lz3-q18",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 51,
      pageLabel: "Skript 4 · S. 51",
      type: "single",
      prompt:
        "Welche drei vereinfachten Kriterien (wovon mindestens zwei vorliegen müssen) definieren eine Substanzabhängigkeit in der ICD-11 gemäss Skript 4 (S. 51)?",
      options: [
        "1) Täglicher Konsum ab 18 Uhr, 2) Stationäre Entgiftung, 3) Nachweis einer Leberzirrhose im Labor.",
        "1) Familiäre Vorbelastung, 2) Gleichzeitiger Konsum zweier Stoffe, 3) Verlust des Arbeitsplatzes.",
        "1) Akute Intoxikation im Spital, 2) Halluzinationen, 3) Fehlende Krankheitseinsicht seit 5 Jahren.",
        "1) Konsumbeginn vor dem 16. LJ, 2) Schulden durch Konsum, 3) Komorbide depressive Episode (F32).",
        "1) Kontrollverlust, 2) Konsumpriorität trotz Schaden, 3) Physiologische Merkmale (Toleranz/Entzug).",
      ],
      answer: 4,
      explanation:
        "Skript 4 (S. 51) nennt exakt die 3 vereinfachten ICD-11-Kriterien (mind. 2 nötig): (1) verminderte Kontrollfähigkeit (mit/ohne Craving), (2) Priorität des Konsums über Alltag & Fortsetzung trotz negativer Konsequenzen, (3) physiologische Merkmale (Toleranz/Entzug oder Konsum zur Entzugslinderung).",
      searchTerms: ["Verminderte Kontrollfähigkeit", "Priorität des Konsums", "Physiologische Merkmale", "2 müssen vorliegen"],
    },

    // =========================================================================
    // SUBSTANZGEBRAUCHSSTÖRUNGEN — LZ 3.4: EPIDEMIOLOGIE, FOLGEN & VERLAUF (S. 52–65)
    // =========================================================================
    {
      id: "lz3-q19",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 52,
      pageLabel: "Skript 4 · S. 52 & 54",
      type: "single",
      prompt:
        "Welche epidemiologischen Basiswerte zu Suchterkrankungen und risikoreichem Alkoholkonsum stimmen mit Skript 4 (S. 52 & 54) überein?",
      options: [
        "Rund 1 % der Bevölkerung ist abhängig; Cannabis ist weltweit deutlich häufiger als Alkohol.",
        "Rund 5–7 % sind abhängig (Alkohol am häufigsten); 12-Monatsprävalenz Substanzstörungen 16,7 % in DE.",
        "Chronisch risikoreicher Konsum beginnt in der CH bei über 100 g/Tag für Männer und 80 g/Tag für Frauen.",
        "Rauschtrinken ist in der CH erst ab mindestens 10 Standardgläsern pro Gelegenheit jede Woche definiert.",
        "Die 12-Monatsprävalenz von Substanzgebrauchsstörungen in Deutschland liegt bei unter 2,5 %.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 52): Sucht-Survey Deutschland 5–7 % abhängig, Alkohol am häufigsten; 12-Monatsprävalenz für Substanzgebrauchsstörungen in DE bei 16,7 % (Verweis auf Skript 1).",
      searchTerms: ["5-7 %", "Alkohol am häufigsten", "16.7 %", "risikoreicher Alkoholkonsum"],
    },
    {
      id: "lz3-q20",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 54,
      pageLabel: "Skript 4 · S. 54",
      type: "match",
      prompt:
        "Ordnen Sie jeden Schweizer Obsan-Grenzwert für risikoreichen Alkoholkonsum (Skript 4, S. 54) der passenden Konsumform und Zielgruppe zu.",
      pairs: [
        {
          left: "Regelmässig grosse Mengen von über 40 g reinem Alkohol pro Tag.",
          right: "Chronisch risikoreich — Männer",
        },
        {
          left: "Regelmässig grosse Mengen von über 20 g reinem Alkohol pro Tag.",
          right: "Chronisch risikoreich — Frauen",
        },
        {
          left: "5 oder mehr Standardgläser bei einer Gelegenheit, mindestens einmal pro Monat.",
          right: "Episodisch risikoreich (Rauschtrinken) — Männer",
        },
        {
          left: "4 oder mehr Standardgläser bei einer Gelegenheit, mindestens einmal pro Monat.",
          right: "Episodisch risikoreich (Rauschtrinken) — Frauen",
        },
      ],
      explanation:
        "Skript 4 (S. 54, Obsan-Indikator) unterscheidet klar zwischen chronisch risikoreichem Konsum (> 40 g Männer / > 20 g Frauen) und episodisch risikoreichem Konsum / Rauschtrinken (≥ 5 Gläser Männer / ≥ 4 Gläser Frauen mind. 1×/Monat).",
      searchTerms: ["40 g", "20 g", "Rauschtrinken", "Standardgläsern"],
    },
    {
      id: "lz3-q21",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 63,
      pageLabel: "Skript 4 · S. 63",
      type: "single",
      prompt:
        "Welche Ursache und klassische Symptomentrias kennzeichnen die Wernicke-Enzephalopathie bei chronisch Alkoholabhängigen gemäss Skript 4 (S. 63)?",
      options: [
        "Eisenmangel (~40 % betroffen); Trias aus Haarausfall, Kälteempfindlichkeit und niedriger Pulsfrequenz.",
        "Vitamin-D-Mangel (~2 % betroffen); Trias aus Knochenbrüchen, Hörverlust und wiederholten Krampfanfällen.",
        "Vitamin-B1-Mangel (~10 %); Trias aus Bewusstseinstrübung, Ataxie und Augenmuskelstörungen.",
        "Kaliumüberschuss (~25 % betroffen); Trias aus Bluthochdruck, Ideenflucht und anhaltender Schlaflosigkeit.",
        "Direkte Leberentzündung (~50 %); Trias aus Hautausschlag, Gelenkschmerzen und komplettem Sprachverlust.",
      ],
      answer: 2,
      explanation:
        "Skript 4 (S. 63): Ca. 10 % der chronisch Alkoholabhängigen entwickeln diese durch Thiamin-Mangel (Vitamin B1) bedingte Störung mit der klassischen Trias: Bewusstseinstrübung, Ataxie (Bewegungskoordinationsstörung) und Augenmuskelstörungen (Ophthalmoplegie, Nystagmus).",
      searchTerms: ["Wernicke", "Thiamin", "Vitamin B1", "Ataxie", "Ophthalmoplegie"],
    },
    {
      id: "lz3-q22",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 62,
      pageLabel: "Skript 4 · S. 60, 62, 64–65",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Folgen, Komorbiditäten und Versorgung bei Alkohol- und Suchterkrankungen (Skript 4, S. 60–65):",
      statements: [
        {
          text: "Etwa 10–15 % der Alkohol- und Drogenabhängigen begehen Suizid, und die Lebenserwartung Alkoholkranker ist um rund 20 % (ca. 15 Jahre) reduziert.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 62 & 64): Beide Kennzahlen (10–15 % Suizid; −20 % = 15 Jahre Lebenserwartung) sind ausdrücklich aufgeführt.",
        },
        {
          text: "Bei Alkoholabhängigen besteht durch Medikamentenmissbrauch (z. B. zur Entzugsvermeidung oder Wirkungsverstärkung) ein relevantes Risiko für eine Polytoxikomanie.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 64): Medikamentenmissbrauch als Ersatzstoff oder zur Effektverlängerung führt relativ häufig zu Polytoxikomanie.",
        },
        {
          text: "Auch bei pathologischem Glücksspiel treten affektive Störungen und Substanzabhängigkeiten häufig komorbid auf.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 60): «Komorbiditäten bei Glücksspiel: Affektive Störungen und Substanzabhängigkeiten sind häufig».",
        },
        {
          text: "Im Vergleich zu vielen anderen psychischen Störungen bleibt bei Alkoholabhängigkeit eine sehr grosse Versorgungslücke bestehen (Kohn et al., 2004).",
          correct: true,
          reason: "Korrekt (Skript 4, S. 65): «Sehr wenige Menschen mit Alkoholabhängigkeit werden behandelt!» (Achtung: 4/4 richtig ist bei Kprim möglich!)",
        },
      ],
      explanation:
        "Erhöhte Mortalität/Suizidalität, Polytoxikomanie-Gefahr und massive Unterversorgung bilden zentrale klinische Herausforderungen der Suchtmedizin (Skript 4, S. 60–65).",
      searchTerms: ["10–15 %", "15 Jahre", "Polytoxikomanie", "Kohn"],
    },
    {
      id: "lz3-q23",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 64,
      pageLabel: "Skript 4 · S. 64",
      type: "single",
      prompt:
        "Welche Rückfallquoten nach Entgiftung bei Alkoholabhängigkeit nennt Skript 4 (S. 64, Falkai et al., 2022)?",
      options: [
        "Ohne Therapie ca. 20 % Rückfall; mit intensiver Intervention weniger als 5 % innert 1–2 Jahren.",
        "Ohne Therapie ca. 50 % Rückfall; mit intensiver Intervention ca. 10 % innert 1–2 Jahren.",
        "Ohne Therapie ca. 40 % Rückfall; mit intensiver Intervention ca. 35 % innert 1–2 Jahren.",
        "Ohne spezifische Therapie ca. 85 % Rückfall; auch mit intensiver Intervention ca. 50 % (1–2 J.).",
        "Ohne Therapie ca. 95 % Rückfall; mit intensiver Intervention sind Rückfälle praktisch ausgeschlossen.",
      ],
      answer: 3,
      explanation:
        "Skript 4 (S. 64) nennt hohe Rückfallraten: Ca. 85 % aller entgifteten Alkoholabhängigen werden ohne spezifische therapeutische Intervention rückfällig, und auch mit intensiver Intervention liegt das Rückfallrisiko bei ca. 50 % innerhalb von 1–2 Jahren.",
      searchTerms: ["85 %", "50 %", "rückfällig", "intensiver Intervention"],
    },
    {
      id: "lz3-q24",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 62,
      pageLabel: "Skript 4 · S. 52, 62–64",
      type: "match",
      prompt:
        "Ordnen Sie jede epidemiologische oder klinische Kennzahl zu Alkoholerkrankungen aus Skript 4 dem zutreffenden Wert zu.",
      pairs: [
        {
          left: "Anteil Abhängiger in der Allgemeinbevölkerung (Sucht-Survey Deutschland)",
          right: "5–7 %",
        },
        {
          left: "Anteil chronisch Alkoholabhängiger mit Wernicke-Enzephalopathie",
          right: "ca. 10 %",
        },
        {
          left: "Suizidrate bei Alkohol- und Drogenabhängigen",
          right: "10–15 %",
        },
        {
          left: "Reduktion der Lebenserwartung Alkoholkranker gegenüber Allgemeinbevölkerung",
          right: "20 % (= ca. 15 Jahre)",
        },
        {
          left: "Rückfallquote entgifteter Alkoholabhängiger ohne spezifische Therapie",
          right: "ca. 85 %",
        },
      ],
      explanation:
        "Diese fünf Kernwerte aus Skript 4 (S. 52, 62–64) fassen Häufigkeit, neurologische Komplikation, Mortalität und Rückfallrisiko kompakt zusammen.",
      searchTerms: ["Wernicke", "Lebenserwartung", "85 %", "5-7 %"],
    },

    // =========================================================================
    // ESSSTÖRUNGEN — LZ 3.5 (S. 66–83; KEINE ENTSTEHUNGSMODELLE S. 78!)
    // =========================================================================
    {
      id: "lz3-q25",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 69,
      pageLabel: "Skript 4 · S. 69, 71 & 74",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Bild der passenden Essstörung bzw. dem zutreffenden Subtyp aus Skript 4 (S. 69, 71 & 74) zu.",
      pairs: [
        {
          left: "Selbst herbeigeführtes Untergewicht ohne aktive Gegenmassnahmen wie Erbrechen oder Abführen.",
          right: "Anorexia nervosa, restriktiver Typ (F50.00)",
        },
        {
          left: "Selbst herbeigeführtes Untergewicht mit aktiven Massnahmen (Erbrechen, Laxantien), teils mit Essanfällen.",
          right: "Anorexia nervosa, Binge-Eating/Purging-Typ (F50.01)",
        },
        {
          left: "Wiederkehrende Essanfälle gefolgt von unangemessenen gegensteuernden Massnahmen (z. B. selbstinduziertes Erbrechen).",
          right: "Bulimia nervosa (F50.2)",
        },
        {
          left: "Wiederkehrende Essanfälle ohne regelmässige Gegenmassnahmen; Betroffene oft übergewichtig oder adipös.",
          right: "Binge-Eating-Störung (ICD-11)",
        },
        {
          left: "Einschränkung oder Vermeidung der Nahrungsaufnahme OHNE verstärkte Beschäftigung mit Körpergewicht und -form.",
          right: "Vermeidende restriktive Ernährungsstörung (ICD-11)",
        },
      ],
      explanation:
        "Skript 4 (S. 69, 71, 74) grenzt die prüfungsrelevanten ICD-10-Diagnosen F50.00, F50.01 und F50.2 sauber gegen die neuen ICD-11-Kategorien Binge-Eating-Störung und ARFID ab.",
      searchTerms: ["F50.00", "F50.01", "F50.2", "Binge-Eating", "Vermeidende restriktive"],
    },
    {
      id: "lz3-q26",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 70,
      pageLabel: "Skript 4 · S. 70–71",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den ICD-10-Kriterien und zur BMI-Schweregradeinteilung der Anorexia nervosa (Skript 4, S. 70–71):",
      statements: [
        {
          text: "Zu den ICD-10-Kriterien gehören ein BMI < 17,5 (bzw. ≥ 15 % unter Normalgewicht), selbst herbeigeführter Gewichtsverlust und eine Körperschemastörung.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 70): Kriterien 1 bis 3 der Anorexia nervosa (F50.0).",
        },
        {
          text: "Auch eine umfassende endokrine Störung der Hypothalamus-Hypophysen-Gonaden-Achse (z. B. Amenorrhoe bzw. Libido-/Potenzverlust) gehört zu den ICD-10-Kriterien.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 70): Kriterium 4 der ICD-10-Anorexie.",
        },
        {
          text: "Gemäss der Schweregradeinteilung in Skript 4 (S. 71) gilt ein BMI unter 15 als «extrem», während ein BMI von 15 bis 15,99 als «schwer» eingestuft wird.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 71): Leicht ≥ 17, Mittel 16–16,99, Schwer 15–15,99, Extrem < 15.",
        },
        {
          text: "Bei der Anorexia nervosa vom Binge-Eating/Purging-Typ (F50.01) tritt definitionsgemäss kein selbstinduziertes Erbrechen oder Abführen auf.",
          correct: false,
          reason: "Falsch (Skript 4, S. 71): Gerade F50.01 ist durch aktive Massnahmen wie Erbrechen oder Abführen gekennzeichnet (F50.00 ist der restriktive Typ ohne solche Massnahmen).",
        },
      ],
      explanation:
        "ICD-10-Vollkriterien (S. 70), Subtypen F50.00/F50.01 und die vier BMI-Schweregrade (S. 71) gehören zum Kernstoff von Block 3.",
      searchTerms: ["BMI < 17.5", "Amenorrhoe", "Schweregrad", "BMI < 15"],
    },
    {
      id: "lz3-q27",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 72,
      pageLabel: "Skript 4 · S. 72–74",
      type: "single",
      prompt:
        "Welche Kombination fasst zentrale Änderungen bei Essstörungen in der ICD-11 gegenüber der ICD-10 (Skript 4, S. 72–74) korrekt zusammen?",
      options: [
        "AN streicht den BMI komplett; BN erhöht die Essanfall-Frequenz auf mindestens 4× pro Woche.",
        "Binge-Eating-Störung wird gestrichen; Fütterstörungen bei Kindern werden ins Kapitel F90 verlegt.",
        "AN: > 20 % Gewichtsverlust/6 Mon.; BN: 1×/Wo. über 3 Mon.; neu: BED, ARFID und Fütterstörungen.",
        "Vermeidende restriktive Ernährungsstörung setzt in der ICD-11 zwingend starke Gewichtssorgen voraus.",
        "AN wird in der ICD-11 über willkürliches Verhalten definiert, um klare Verantwortlichkeit zu betonen.",
      ],
      answer: 2,
      explanation:
        "Skript 4 (S. 72–74): AN nutzt entstigmatisierende Formulierungen + Zeitkriterium (> 20 % Gewichtsverlust in 6 Monaten); BN reduziert die Essattacken-Frequenz von 2× auf 1×/Woche über 3 Monate; neu im Kapitel sind Kinder-Fütterstörungen, Binge-Eating-Störung (6B82) und ARFID (6B83).",
      searchTerms: ["20 %", "1-mal pro Woche", "Binge-Eating-Störung", "Fütterstörungen"],
    },
    {
      id: "lz3-q28",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 73,
      pageLabel: "Skript 4 · S. 72–74",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Detailaussagen zu den ICD-11-Kriterien bei Anorexie, Bulimie und neuen Essstörungen (Skript 4, S. 72–74):",
      statements: [
        {
          text: "Eine Essattacke ist in Skript 4 definiert durch eine erheblich grössere Nahrungsmenge in begrenztem Zeitraum (z. B. binnen 2 h) verbunden mit Kontrollverlust.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 73): Genau diese zwei Definitionskriterien kennzeichnen eine Essattacke.",
        },
        {
          text: "Bei der Anorexia nervosa vermeidet die ICD-11 Formulierungen, die absichtliches oder willkürliches Verhalten unterstellen, um Stigmatisierung zu verringern.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 72): Entstigmatisierung durch Verzicht auf Unterstellung von Willkür/Absicht.",
        },
        {
          text: "Die vermeidend-restriktive Ernährungsstörung unterscheidet sich von der Anorexie dadurch, dass KEINE verstärkte Beschäftigung mit Körpergewicht und -form vorliegt.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 74): Einschränkung/Vermeidung der Nahrungsaufnahme ohne verstärkte Gewichts-/Figurbeschäftigung.",
        },
        {
          text: "Bei der Bulimia nervosa bleibt die erforderliche Frequenz der Essattacken in der ICD-11 unverändert bei mindestens 2-mal pro Woche über 6 Monate.",
          correct: false,
          reason: "Falsch (Skript 4, S. 73): Die Frequenz wird von 2-mal auf 1-mal pro Woche in einem Zeitraum von 3 Monaten reduziert.",
        },
      ],
      explanation:
        "Diese vier Präzisierungen aus Skript 4 (S. 72–74) bilden die häufigsten Vergleichspunkte zwischen ICD-10 und ICD-11 im Bereich Essstörungen.",
      searchTerms: ["Essattacke", "Kontrollverlust", "Stigmatisierung", "Körpergewicht und -form"],
    },
    {
      id: "lz3-q29",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 75,
      pageLabel: "Skript 4 · S. 75–76",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu psychologischen Merkmalen und körperlichen Veränderungen bei Anorexia nervosa (Skript 4, S. 75–76):",
      statements: [
        {
          text: "Typische psychologische bzw. Verhaltensmerkmale sind selektives Essverhalten, heimliches exzessives Wiegen, andere bekochen und Nicht-in-der-Öffentlichkeit-Essen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 75): Alle diese Verhaltensmuster sind ausdrücklich auf Folie 75 genannt.",
        },
        {
          text: "Zu den körperlichen Folgen gehören Amenorrhoe, Stoffwechselverlangsamung mit absinkender Körpertemperatur, Lanugobehaarung, Kaliummangel und vergrösserte Ventrikel.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 76): Alle genannten somatischen und neurobiologischen Veränderungen finden sich auf Folie 76 (inkl. Spätrisiken Infertilität und Osteoporose).",
        },
        {
          text: "Sämtliche körperlichen und neurobiologischen Veränderungen der Anorexie bleiben auch nach mehrmonatigem Normalgewicht dauerhaft irreversibel.",
          correct: false,
          reason: "Falsch (Skript 4, S. 76): Viele dieser Zeichen verschwinden in der Regel, wenn Normalgewicht 3 Monate lang erreicht ist.",
        },
        {
          text: "Als verdeckte gegensteuernde Massnahmen kommen neben Erbrechen auch Bewegungsdrang, Laxantien, Diuretika und Schilddrüsenpräparate vor.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 75): Genau diese verdeckten Gegenmassnahmen werden auf Folie 75 aufgelistet.",
        },
      ],
      explanation:
        "Das Zusammenspiel typischer verdeckter Verhaltensweisen (S. 75) und schwerer, aber oft reversibler somatischer Folgen (S. 76) ist klinisch hochrelevant.",
      searchTerms: ["Lanugobehaarung", "Osteoporose", "3 Monate", "Kalium"],
    },
    {
      id: "lz3-q30",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 80,
      pageLabel: "Skript 4 · S. 79–80",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu Essstörungen und Adipositas stimmt mit Skript 4 (S. 79–80) überein?",
      options: [
        "Adipositas gilt im ICD-10 als häufigste primäre psychische Störung; AN betrifft rund 8 % der Frauen.",
        "BN tritt typischerweise deutlich früher als AN auf, meist schon zwischen dem 10. und 13. Lebensjahr.",
        "Männer und Frauen sind bei Anorexia und Bulimia nervosa etwa im Verhältnis 50:50 gleich häufig betroffen.",
        "Das Binge-Eating-Syndrom betrifft rund 10 % der Männer und weniger als 0,2 % der jungen Frauen.",
        "AN 0,5–1 % (14./18. LJ), BN 1–3 % (18–35 J.), 85–90 % Frauen; Adipositas nicht primär psychisch.",
      ],
      answer: 4,
      explanation:
        "Skript 4 (S. 79–80): Adipositas (2022: 12 % in CH) gilt i. d. R. nicht als primäre psychische Störung; AN 0,5–1 % bei jungen Frauen (Gipfel 14. & 18. LJ); BN 1–3 % (Beginn 18–35 J.); Frauen machen 85–90 % aus; Binge-Eating 1,5 % Frauen vs. 0,8 % Männer.",
      searchTerms: ["Adipositas", "0.5-1 %", "14. und 18.", "85-90 %"],
    },
    {
      id: "lz3-q31",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 81,
      pageLabel: "Skript 4 · S. 81–82",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Differenzialdiagnose und Komorbiditäten von Essstörungen (Skript 4, S. 81–82):",
      statements: [
        {
          text: "Die Abgrenzung zu organischen Ursachen, Depressionen, Schizophrenie oder Zwängen gelingt meist gut, da dort in der Regel keine tiefgreifende Körperschemastörung besteht.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 81): Genau die fehlende tiefgreifende Körperschemastörung erleichtert die Abgrenzung.",
        },
        {
          text: "Zu den häufigen komorbiden Persönlichkeitsstörungen bei Essstörungen zählen die ängstliche (vermeidende), anankastische (zwanghafte) und emotional instabile PS.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 82): Alle drei PS-Formen sind ausdrücklich auf Folie 82 aufgeführt.",
        },
        {
          text: "Heisshungerattacken können differenzialdiagnostisch auch bei bestimmten neurologischen Erkrankungen wie einzelnen Epilepsieformen vorkommen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 81): «Heisshungerattacken bei bestimmten neurologischen Erkrankungen (z. B. bestimmte Epilepsieformen)».",
        },
        {
          text: "Bei Essstörungen besteht im Vergleich zur Allgemeinbevölkerung kein erhöhtes Suizidrisiko, und Substanzstörungen treten kaum komorbid auf.",
          correct: false,
          reason: "Falsch (Skript 4, S. 82): Es bestehen sowohl ein erhöhtes Suizidrisiko (12:100'000/Jahr) als auch komorbide Störungen durch psychotrope Substanzen.",
        },
      ],
      explanation:
        "Das Leitmerkmal der tiefgreifenden Körperschemastörung (S. 81) sowie das breite Komorbiditätsprofil inkl. Suizidrisiko (S. 82) sind zentrale Prüfpunkte.",
      searchTerms: ["Körperschemastörung", "Epilepsieformen", "Suizidrisiko", "anankastische"],
    },
    {
      id: "lz3-q32",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 83,
      pageLabel: "Skript 4 · S. 83",
      type: "single",
      prompt:
        "Welche Kombination charakterisiert Langzeitverlauf und Prognose von Anorexia nervosa und Bulimia nervosa gemäss Skript 4 (S. 83) korrekt?",
      options: [
        "AN: Mortalität unter 1 % und kaum chronisch; BN: über 90 % erhalten sofort im ersten Jahr Therapie.",
        "AN: bis 40 % chronisch, 8–20 % Mortalität, 1/3 zu BN; BN: ~80 % unbehandelt, ~50 % frei nach 5 J.",
        "AN: Beginn vor dem 11. LJ ist prognostisch besonders günstig; BN: über 70 % verlaufen dauerhaft chronisch.",
        "AN: vollständige Remission im Mittel nach 6 Monaten; BN: geht in rund 60 % der Fälle in Anorexie über.",
        "AN und BN zeigen identische Langzeitverläufe mit je 10 % Chronifizierung und unter 2 % Mortalität.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 83): AN — bis 40 % chronisch, ca. 50 % (Teil-)Remission im Mittel nach 10 J., ca. 1/3 Übergang zu BN, Mortalität 8–20 % nach 10–20 J., Beginn < 11 J. prognostisch ungünstig. BN — ca. 80 % unbehandelt, ca. 50 % symptomfrei nach 5 J., ca. 30 % Wechsel Phasen/Rückfälle, ca. 20 % chronisch.",
      searchTerms: ["Mortalität", "8–20 %", "vor dem Alter von 11", "80 % werden nicht behandelt"],
    },
  ];
})();
