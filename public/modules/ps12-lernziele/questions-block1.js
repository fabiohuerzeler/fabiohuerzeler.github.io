/* ============================================================================
 * PS1-2 Lernziele — Fragenblock 1: Dr. Matthias Hartmann-Riemer Teil 1
 * 36 prüfungsnahe Aufgaben über alle 6 offiziellen Lernziele (HR 1.1 bis HR 1.6)
 * Grundlage: __Teil1_PS1_2_SystemischeTherapie_HS26.pdf (57 PDF-Seiten)
 * ============================================================================ */
(function () {
  window.PS12_LZ_QUESTIONS_B1 = [
    /* =========================================================================
     * HR 1.1: Systemische Psychotherapie definieren & grundsätzliche Ziele (6)
     * ========================================================================= */
    {
      id: "ps12-hr1-q01",
      goalId: "hr1-1",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 6,
      pageLabel: "HR Teil 1 · S. 6–8",
      type: "single",
      prompt:
        "Welche Aussage fasst den Zusammenhang zwischen allgemeinen Wirkfaktoren, spezifischen Interventionen und Passung gemäss Vorlesung am zutreffendsten zusammen?",
      options: [
        "Allgemeine Wirkfaktoren nach Grawe erklären die therapeutische Wirkung vollständig, sodass spezifische Techniken der Therapieschulen empirisch austauschbar bleiben.",
        "Spezifische Standardtechniken wie die paradoxe Intervention wirken unabhängig von Beziehung und Kontext, sobald sie manualgetreu eingesetzt werden.",
        "Allgemeine und spezifische Wirkfaktoren greifen synergetisch ineinander, wobei die Passung zwischen Patient:in, Therapeut:in und Methode zentral ist.",
        "Das Dodo-Vogel-Urteil widerlegt die Bedeutung allgemeiner Wirkfaktoren und belegt die generelle Überlegenheit störungsspezifischer Interventionen.",
        "Nach Orlinsky & Howard ist allein die Passung der gewählten Therapieschule zur ICD-10-Diagnose entscheidend für den Therapieerfolg.",
      ],
      answer: 2,
      explanation:
        "Auf S. 6 und S. 8 wird betont, dass allgemeine Wirkfaktoren nach Grawe (Beziehung, Ressourcenaktivierung, Problemaktualisierung, Klärung, Problembewältigung) und spezifische Wirkfaktoren synergetisch im Zusammenspiel mit Störungs- und Patient:innenmerkmalen wirken. Nach Orlinsky & Howard (1987, S. 8) ist die Passung zwischen Patient:in, Therapeut:in und Methode das zentrale Merkmal erfolgreicher Psychotherapie.",
      searchTerms: ["Äquivalenzhypothese", "Grawe", "synergetisch", "Passung", "Orlinsky"],
    },
    {
      id: "ps12-hr1-q02",
      goalId: "hr1-1",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 11,
      pageLabel: "HR Teil 1 · S. 11",
      type: "single",
      prompt:
        "In zwei Therapieschulen wird dasselbe psychische Phänomen mit völlig unterschiedlichen Fachbegriffen bezeichnet, was die schulenübergreifende Forschung erschwert. Welches Problem der Begriffsklärung («Lingua franca») beschreibt dies gemäss Folie?",
      options: [
        "Jingle Fallacy — derselbe Begriff wird irrtümlich für zwei verschiedene Konstrukte verwendet.",
        "Jangle Fallacy — unterschiedliche Begriffe werden für dasselbe psychologische Konstrukt verwendet.",
        "Äquivalenzhypothese — verschiedene Verfahren erzielen trotz unterschiedlicher Konzepte ähnliche Effekte.",
        "Kategorienfehler 1. Ordnung — Beobachter:in und beobachtetes System werden begrifflich vermischt.",
        "Konstruktivistische Unschärfe — subjektive Wirklichkeiten lassen prinzipiell keine Fachsprache zu.",
      ],
      answer: 1,
      explanation:
        "Gemäss der Matrix auf S. 11 liegt eine Jangle Fallacy vor, wenn unterschiedliche Begriffe für das gleiche Konstrukt verwendet werden. Umgekehrt liegt eine Jingle Fallacy vor, wenn der gleiche Begriff für unterschiedliche Konstrukte steht.",
      searchTerms: ["Lingua franca", "Jangle Fallacy", "Jingle Fallacy", "Konstrukt"],
    },
    {
      id: "ps12-hr1-q03",
      goalId: "hr1-1",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 13,
      pageLabel: "HR Teil 1 · S. 13–14 & 19–20",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Definition von Psychotherapie, Systembegriff und Zielen der Systemischen Therapie.",
      statements: [
        {
          text: "Nach Strotzka (1974) ist Psychotherapie ein bewusster und geplanter interaktioneller Prozess mit psychologischen Mitteln in Richtung auf ein definiertes, möglichst gemeinsam erarbeitetes Ziel.",
          correct: true,
          reason:
            "Richtig (S. 13): Strotzka definiert Psychotherapie als bewussten, geplanten interaktionellen Prozess mit meist verbalen, aber auch averbalen Mitteln auf Basis einer Theorie des normalen und pathologischen Verhaltens.",
        },
        {
          text: "Systemische Therapie ist gemäss von Sydow & Borst (2018) definitionsgemäss gleichzusetzen mit Paar- oder Familientherapie, da stets mehrere Angehörige anwesend sein müssen.",
          correct: false,
          reason:
            "Falsch (S. 19): Von Sydow & Borst (2018) betonen ausdrücklich, dass Systemische Therapie eine theoretische Orientierung ist, die NICHT mit Paar- oder Familientherapie gleichzusetzen ist.",
        },
        {
          text: "In der erweiterten Zieldefinition (S. 20) geht es darum, sowohl inter- als auch intrapersonelle symptomfördernde Interaktionen, dysfunktionale Lösungsversuche und starre Erzählungen infrage zu stellen.",
          correct: true,
          reason:
            "Richtig (S. 20): Der Dozent ergänzt die klassische Formulierung von von Sydow & Borst gezielt um «inter- und intrapersonelle Interaktionen und Strukturen», um neue, gesundheitsfördernde Lösungsversuche und Erzählungen anzuregen.",
        },
        {
          text: "Ein System wird im Skript ausschliesslich als soziales Beziehungsgeflecht zwischen Menschen definiert; biologische und psychische Prozesse zählen begrifflich zur Umwelt.",
          correct: false,
          reason:
            "Falsch (S. 14): Als lebende Systeme werden ausdrücklich biologische, psychische UND soziale Systeme unterschieden.",
        },
      ],
      explanation:
        "Systemische Therapie ist eine theoretische Orientierung (nicht bloss Mehrpersonensetting), versteht lebende Systeme auf biologischer, psychischer und sozialer Ebene (S. 14) und zielt darauf ab, Bedingungen für Selbstorganisationsprozesse zu schaffen (Schiepek, S. 19) sowie symptomfördernde inter- und intrapersonelle Muster zu verflüssigen (S. 20).",
      searchTerms: ["Strotzka", "Systemische Therapie", "von Sydow", "Schiepek", "Ziel"],
    },
    {
      id: "ps12-hr1-q04",
      goalId: "hr1-1",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 17,
      pageLabel: "HR Teil 1 · S. 17–18",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete therapeutische Handlungsweise dem passenden Merkmal einer systemischen Arbeitsweise bzw. des Ratinginventars Lösungsorientierter Interventionen (RLI, Schiepek) zu.",
      pairs: [
        {
          left: "Die Therapeutin erkundigt sich genau, in welchen Situationen, an welchen Orten und in Anwesenheit welcher Personen ein belastendes Verhalten auftritt — und wann es ausbleibt.",
          right: "Kontextsensitivität",
        },
        {
          left: "Statt eine starr festgeschriebene Etikettierung zu vergeben, entwirft der Therapeut vorläufige, jederzeit revidierbare Annahmen über mögliche Bedeutungen eines Problems.",
          right: "Hypothesenbildung statt starrer Diagnosen",
        },
        {
          left: "Wenn ein Klient einen Interventionsvorschlag ablehnt, respektiert die Therapeutin dessen Entscheidung als Ausdruck von Eigenständigkeit statt mangelnder Compliance.",
          right: "Autonomiewahrung («Recht auf Widerstand»)",
        },
        {
          left: "Die Therapeutin würdigt das Problemverhalten zunächst als bislang beste verfügbare Bewältigungsstrategie des Systems und regt dann andere Bedeutungszuweisungen an.",
          right: "Alternative Denkmuster und Würdigung von Lösungsversuchen",
        },
        {
          left: "Im Gespräch mit zerstrittenen Eltern achtet der Therapeut darauf, für die Sichtweisen beider Seiten gleichermassen verständnisvoll Partei zu ergreifen, ohne sich auf eine Seite zu schlagen.",
          right: "Allparteilichkeit und Neutralität",
        },
      ],
      options: [
        "Kontextsensitivität",
        "Hypothesenbildung statt starrer Diagnosen",
        "Autonomiewahrung («Recht auf Widerstand»)",
        "Alternative Denkmuster und Würdigung von Lösungsversuchen",
        "Allparteilichkeit und Neutralität",
      ],
      explanation:
        "Folien S. 17–18 beschreiben zentrale Erkennungsmerkmale systemischer Therapeut:innen (Kontextsensitivität «Wann? Wo? Mit wem? Wann nicht?», Hypothesen statt Diagnosen, Symptome als Lösungsversuche würdigen, Allparteilichkeit/Neutralität, «Recht auf Widerstand») sowie die 7 Dimensionen des RLI nach Schiepek (1997).",
      searchTerms: ["Ratinginventar", "RLI", "Schiepek", "kontextsensitiv", "Recht auf Widerstand"],
    },
    {
      id: "ps12-hr1-q05",
      goalId: "hr1-1",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 34,
      pageLabel: "HR Teil 1 · S. 34",
      type: "single",
      prompt:
        "Welche Vorgehensweise entspricht den «2 Grundheuristiken systemischen Handelns» (u. a. nach Martin Rufer und William Pinsof) auf Folie S. 34?",
      options: [
        "Man beginnt grundsätzlich im Einzelsetting zur biografischen Tiefenklärung und lädt Angehörige erst nach Abschluss der Klärungsarbeit ein.",
        "Man beginnt möglichst im relevanten Beziehungssystem und bevorzugt pragmatische Bewältigung vor Klärung («Erfasse komplex, handle einfach»).",
        "Man reduziert bereits die Diagnostik auf möglichst wenige Variablen, um danach hochkomplexe Mehrpersonen-Interventionen einzusetzen.",
        "Man stellt Klärungsarbeit über frühe Familienkonflikte grundsätzlich vor jede alltagsnahe Entlastung, damit Symptome nicht bloss verschoben werden.",
        "Man arbeitet nach dem Grundsatz «Erfasse einfach, handle komplex», indem für jedes Symptom ein eigenes manualisiertes Modul kombiniert wird.",
      ],
      answer: 1,
      explanation:
        "Folie S. 34 nennt zwei Grundheuristiken: (1) Fokussierung auf das relevante Beziehungssystem und möglichst Beginn in diesem (Familie → Paar/Ko-Eltern → Individuum) sowie (2) «Erfasse komplex, handle einfach» (Martin Rufer): Pragmatische Unterstützung bei der Problembewältigung kommt, wenn möglich, vor der Klärungsarbeit (Integrative Systemic Therapy, William Pinsof).",
      searchTerms: ["Grundheuristiken", "Erfasse komplex, handle einfach", "Rufer", "Pinsof"],
    },
    {
      id: "ps12-hr1-q06",
      goalId: "hr1-1",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 18,
      pageLabel: "HR Teil 1 · S. 18–20 & 35",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zum Ratinginventar Lösungsorientierter Interventionen (RLI) und zum systemischen Arbeitsmodell (abgeändert nach «Das wilob Modell», Fuchs 2018).",
      statements: [
        {
          text: "Zu den Kriterien des RLI nach Schiepek (1997) gehören unter anderem Zielorientierung, Ressourcenstärkung, Erzeugung neuer Information und konstruktive Kooperation.",
          correct: true,
          reason:
            "Richtig (S. 18): Das RLI umfasst genau diese Dimensionen neben Lösungsorientierung, Förderung alternativer Denkmuster und Neutralität.",
        },
        {
          text: "Nach Schiepek et al. (2013) besteht Systemische Therapie im Kern im Schaffen von Bedingungen für Selbstorganisationsprozesse.",
          correct: true,
          reason:
            "Richtig (S. 19): Diese prägnante Definition verknüpft Systemische Therapie direkt mit der Synergetik.",
        },
        {
          text: "Im dargestellten Arbeitsmodell (S. 35) werden Wirklichkeitskonstruktionen (Ausgangslage, Kontextfaktoren, Diagnostik) vollständig durch Möglichkeitskonstruktionen ersetzt und daher übersprungen.",
          correct: false,
          reason:
            "Falsch (S. 35): Das Arbeitsmodell integriert explizit alle vier Phasen — I: Problemorientierung (Wirklichkeitskonstruktionen), II: Ziel-/Ressourcenorientierung (Möglichkeitskonstruktionen), III: Handlungsorientierung und IV: Prozessorientierung.",
        },
        {
          text: "Das Arbeitsmodell schliesst den Einsatz diagnostischer Verfahren wie AMDP, OPD oder ICD-10 kategorisch aus, weil diese nicht systemisch sind.",
          correct: false,
          reason:
            "Falsch (S. 35): In Phase I («Wirklichkeitskonstruktionen») werden AMDP, OPD, ICD-10 und Systemische Diagnostik (z. B. Genogramm) ausdrücklich gemeinsam aufgeführt.",
        },
      ],
      explanation:
        "Systemische Therapie nach dem Arbeitsmodell (S. 35) verbindet fundierte Wirklichkeitskonstruktionen (inkl. Kontext, AMDP/OPD/ICD-10 und systemischer Diagnostik) mit Möglichkeitskonstruktionen (4 A’s, Ziele/GAS), Handlungsplanung und Prozessevaluation — stets gekoppelt an Grawes Wirkfaktoren und Schiepeks Generische Prinzipien.",
      searchTerms: ["wilob", "Arbeitsmodell", "Wirklichkeitskonstruktionen", "Möglichkeitskonstruktionen", "RLI"],
    },

    /* =========================================================================
     * HR 1.2: Theoretische Zuflüsse zur Systemischen Therapie nennen (6)
     * ========================================================================= */
    {
      id: "ps12-hr1-q07",
      goalId: "hr1-2",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 23,
      pageLabel: "HR Teil 1 · S. 23",
      type: "match",
      prompt:
        "Ordnen Sie jede Gruppe zentraler Vertreter:innen bzw. den historischen Impuls dem jeweiligen theoretischen Zufluss zur Systemischen Therapie zu.",
      pairs: [
        {
          left: "Norbert Wiener sowie die interdisziplinären Macy-Konferenzen (1946–1953)",
          right: "Kybernetik",
        },
        {
          left: "Ludwig von Bertalanffy (übergreifende Prinzipien offener und geschlossener Systeme)",
          right: "Allgemeine Systemtheorie",
        },
        {
          left: "Gregory Bateson und Paul Watzlawick (pragmatische Analyse von Interaktion und Mustern)",
          right: "Kommunikationstheorien",
        },
        {
          left: "Ernst von Glasersfeld und Heinz von Foerster (Erkenntnistheorie der subjektiven Wirklichkeitserzeugung)",
          right: "Radikaler Konstruktivismus",
        },
        {
          left: "Humberto Maturana und Francisco Varela (biologische Theorie sich selbst erzeugender lebender Systeme)",
          right: "Autopoiese",
        },
        {
          left: "Niklas Luhmann (Gesellschaft und soziale Systeme als operativ geschlossene Kommunikationssysteme)",
          right: "Soziologische Systemtheorie",
        },
        {
          left: "Hermann Haken und Günter Schiepek (Selbstorganisation, Attraktoren und Phasenübergänge)",
          right: "Synergetik",
        },
      ],
      options: [
        "Kybernetik",
        "Allgemeine Systemtheorie",
        "Kommunikationstheorien",
        "Radikaler Konstruktivismus",
        "Autopoiese",
        "Soziologische Systemtheorie",
        "Synergetik",
      ],
      explanation:
        "Folie S. 23 listet genau diese sieben theoretischen Zuflüsse mit ihren Schlüsselvertreter:innen auf: Kybernetik (Wiener, Macy-Konferenzen), Allgemeine Systemtheorie (von Bertalanffy), Kommunikationstheorien (Bateson, Watzlawick), Radikaler Konstruktivismus (von Glasersfeld, von Foerster), Autopoiese (Maturana & Varela), Soziologische Systemtheorie (Luhmann) und Synergetik (Haken & Schiepek).",
      searchTerms: ["Theoretische Zuflüsse", "Macy", "Bertalanffy", "Maturana", "Luhmann", "Haken"],
    },
    {
      id: "ps12-hr1-q08",
      goalId: "hr1-2",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 23,
      pageLabel: "HR Teil 1 · S. 23",
      type: "single",
      prompt:
        "Welche Zuordnung zwischen theoretischem Zufluss und zentralen Vertreter:innen ist gemäss Folie S. 23 korrekt?",
      options: [
        "Autopoiese — Hermann Haken & Günter Schiepek",
        "Allgemeine Systemtheorie — Niklas Luhmann & Norbert Wiener",
        "Radikaler Konstruktivismus — Ernst von Glasersfeld & Heinz von Foerster",
        "Synergetik — Humberto Maturana & Francisco Varela",
        "Soziologische Systemtheorie — Ludwig von Bertalanffy & Gregory Bateson",
      ],
      answer: 2,
      explanation:
        "Auf S. 23 ist der Radikale Konstruktivismus korrekt mit Ernst von Glasersfeld und Heinz von Foerster verknüpft. Autopoiese stammt von Maturana & Varela, Synergetik von Haken & Schiepek, Allgemeine Systemtheorie von Bertalanffy und Soziologische Systemtheorie von Luhmann.",
      searchTerms: ["Radikaler Konstruktivismus", "von Glasersfeld", "von Foerster", "Theoretische Zuflüsse"],
    },
    {
      id: "ps12-hr1-q09",
      goalId: "hr1-2",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 23,
      pageLabel: "HR Teil 1 · S. 23",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu den theoretischen Zuflüssen der Systemischen Therapie.",
      statements: [
        {
          text: "Die Macy-Konferenzen (1946–1953) und Norbert Wiener werden im Skript dem Zufluss der Kybernetik zugeordnet.",
          correct: true,
          reason:
            "Richtig (S. 23): Die Macy-Konferenzen waren das historische Forum für die Entwicklung der Kybernetik.",
        },
        {
          text: "Die Synergetik wurde von Hermann Haken begründet und von Günter Schiepek auf psychotherapeutische Veränderungsprozesse übertragen.",
          correct: true,
          reason:
            "Richtig (S. 23 & 27–30): Haken & Schiepek bilden das zentrale Autorenpaar für Synergetik und Generische Prinzipien.",
        },
        {
          text: "Humberto Maturana und Francisco Varela entwickelten die Soziologische Systemtheorie als Grundlage für Familieninterventionen.",
          correct: false,
          reason:
            "Falsch (S. 23): Maturana & Varela stehen für die Theorie der Autopoiese; die Soziologische Systemtheorie wird Niklas Luhmann zugeordnet.",
        },
        {
          text: "Alle sieben theoretischen Zuflüsse entstammen direkt der klinischen Psychiatrie und wurden eigens für die Familientherapie erfunden.",
          correct: false,
          reason:
            "Falsch (S. 23 & 37): Die Zuflüsse sind stark interdisziplinär (u. a. Physik/Synergetik, Biologie/Autopoiese, Mathematik/Kybernetik, Soziologie, Erkenntnistheorie).",
        },
      ],
      explanation:
        "Die Systemische Therapie schöpft aus sieben interdisziplinären Quellen ausserhalb der klassischen Psychiatrie — von der Kybernetik (Wiener/Macy-Konferenzen) über Biologie (Maturana/Varela) und Soziologie (Luhmann) bis zur Physik komplexer Systeme (Haken/Schiepek).",
      searchTerms: ["Macy Konferenzen", "Autopoiese", "Synergetik", "Soziologische Systemtheorie"],
    },
    {
      id: "ps12-hr1-q10",
      goalId: "hr1-2",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 23,
      pageLabel: "HR Teil 1 · S. 23",
      type: "single",
      prompt:
        "Welcher der folgenden Ansätze gehört gemäss der Übersicht auf Folie S. 23 NICHT zu den sieben ausdrücklich genannten theoretischen Zuflüssen der Systemischen Therapie?",
      options: [
        "Allgemeine Systemtheorie (von Bertalanffy)",
        "Theorie der Autopoiese (Maturana & Varela)",
        "Soziologische Systemtheorie (Luhmann)",
        "Kognitive Schematheorie (Beck & Young)",
        "Synergetik (Haken & Schiepek)",
      ],
      answer: 3,
      explanation:
        "Die Kognitive Schematheorie (Beck/Young) gehört zur kognitiven Verhaltenstherapie, nicht zu den sieben theoretischen Zuflüssen der Systemischen Therapie auf S. 23 (Kybernetik, Allgemeine Systemtheorie, Kommunikationstheorien, Radikaler Konstruktivismus, Autopoiese, Soziologische Systemtheorie, Synergetik).",
      searchTerms: ["Theoretische Zuflüsse", "Bertalanffy", "Luhmann", "Synergetik"],
    },
    {
      id: "ps12-hr1-q11",
      goalId: "hr1-2",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 23,
      pageLabel: "HR Teil 1 · S. 23–27 & 31",
      type: "match",
      prompt:
        "Verbinden Sie jede Fragestellung aus der systemischen Theoriebildung mit demjenigen Zufluss, aus dem das entsprechende Kernkonzept stammt.",
      pairs: [
        {
          left: "Wie lassen sich Steuerung, Regelkreise und Rückkopplungsprozesse in Maschinen, Organismen und Organisationen formal beschreiben?",
          right: "Kybernetik",
        },
        {
          left: "Wie entstehen aus dem Zusammenspiel vieler Teile spontan neue Muster (Ordnungsparameter) und sprunghafte Übergänge in einen neuen Zustand?",
          right: "Synergetik",
        },
        {
          left: "Warum haben Menschen keinen unmittelbaren Zugang zu einer objektiven Wahrheit, sondern erzeugen subjektive, mehr oder weniger brauchbare Wirklichkeiten?",
          right: "Radikaler Konstruktivismus",
        },
        {
          left: "Wie wirken Beziehungsbotschaften, Rückmeldungen und wiederkehrende Gesprächsmuster zwischen Familienmitgliedern?",
          right: "Kommunikationstheorien",
        },
        {
          left: "Wie erzeugen und erhalten lebende Systeme ihre eigenen Bestandteile aus sich heraus in Abgrenzung zur Umwelt?",
          right: "Autopoiese",
        },
      ],
      options: [
        "Kybernetik",
        "Synergetik",
        "Radikaler Konstruktivismus",
        "Kommunikationstheorien",
        "Autopoiese",
      ],
      explanation:
        "Jeder theoretische Zufluss (S. 23–27) liefert einen eigenen Baustein für den metatheoretischen Rahmen: Regelkreise/Steuerung (Kybernetik), spontane Musterbildung/Phasenübergänge (Synergetik), subjektive Wirklichkeitserzeugung (Radikaler Konstruktivismus), Interaktionsanalyse (Kommunikationstheorien) und biologische Selbsterzeugung (Autopoiese).",
      searchTerms: ["Kybernetik", "Synergetik", "Konstruktivismus", "Autopoiese", "Kommunikationstheorien"],
    },
    {
      id: "ps12-hr1-q12",
      goalId: "hr1-2",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 31,
      pageLabel: "HR Teil 1 · S. 23 & 31",
      type: "kprim",
      prompt:
        "Welche Aussagen über die Integration der theoretischen Zuflüsse im «Metatheoretischen Rahmen» (S. 31) treffen zu?",
      statements: [
        {
          text: "Der metatheoretische Rahmen verknüpft das biopsychosoziale Modell mit den allgemeinen Wirkfaktoren nach Grawe, der konstruktivistischen Haltung und den Generischen Prinzipien.",
          correct: true,
          reason:
            "Richtig (S. 31): Genau diese Bausteine bilden gemeinsam mit Positivismus und Interpretativismus den metatheoretischen Rahmen.",
        },
        {
          text: "Im metatheoretischen Rahmen schliesst die konstruktivistische Haltung jede naturwissenschaftlich-positivistische Perspektive (Suche nach wiederkehrenden Mustern) aus.",
          correct: false,
          reason:
            "Falsch (S. 31): Folie S. 31 führt sowohl den Positivismus (deduktiv, top-down, Psychotherapie als Wissenschaft) als auch den Interpretativismus (induktiv, bottom-up, Verstehen des Einzelfalles) nebeneinander auf.",
        },
        {
          text: "Die konstruktivistische Haltung wird als Erkenntnistheorie explizit mit der Kybernetik 2. Ordnung verknüpft.",
          correct: true,
          reason:
            "Richtig (S. 24 & 31): Anerkennung der Subjektivität des Erkennens, Erlebens und Bewertens (→ Kybernetik 2).",
        },
        {
          text: "Die Generischen Prinzipien selbstorganisierender lebendiger Systeme werden auf Folie S. 31 dem Zufluss der Kommunikationstheorie zugeordnet.",
          correct: false,
          reason:
            "Falsch (S. 31): Die Generischen Prinzipien entstammen ausdrücklich der Synergetik.",
        },
      ],
      explanation:
        "Folie S. 31 zeigt die Integration: Biopsychosoziales Modell + Grawe-Wirkfaktoren + Konstruktivismus (Kybernetik 2) + Generische Prinzipien (Synergetik) + Spannungsbogen aus Positivismus (Wissenschaft) und Interpretativismus (Einzelfallverstehen).",
      searchTerms: ["Metatheoretischer Rahmen", "Positivismus", "Interpretativismus", "Generische Prinzipien"],
    },

    /* =========================================================================
     * HR 1.3: Kybernetik 1 vs. 2, Konstruktivismus, Synergetik & Generische Prinzipien (6)
     * ========================================================================= */
    {
      id: "ps12-hr1-q13",
      goalId: "hr1-3",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 24,
      pageLabel: "HR Teil 1 · S. 24–26",
      type: "single",
      prompt:
        "Wie beschreibt die Vorlesung (S. 24–26) das Verhältnis zwischen Kybernetik 1. Ordnung, Kybernetik 2. Ordnung und Konstruktivismus?",
      options: [
        "Kybernetik 1. Ordnung betont die Subjektivität der beobachtenden Person, während Kybernetik 2. Ordnung eine neutrale Aussensteuerung von Systemen anstrebt.",
        "Konstruktivismus ist die erkenntnistheoretische Position zur formalen systemtheoretischen Methode der Kybernetik 2. Ordnung, bei der die beobachtende Person selbst Teil des Systems wird.",
        "Kybernetik 2. Ordnung ersetzt den Konstruktivismus, weil sie zwischen objektiver Wahrheit und subjektiver Wirklichkeit eindeutig mathematisch trennen kann.",
        "Kybernetik stammt von griechisch «kybernētes» und bezieht sich ausschliesslich auf technische Regelkreise, nicht auf lebende Organismen oder Organisationen.",
        "Nach Watzlawick führt der Übergang zur Kybernetik 2. Ordnung dazu, dass Therapeut:innen die einzig wahre Familienrealität objektiv rekonstruieren können.",
      ],
      answer: 1,
      explanation:
        "Auf S. 24 steht der zentrale Leitsatz: «Konstruktivismus ist die erkenntnistheoretische Position zur formalen systemtheoretischen Methode der Kybernetik 2. Ordnung!» Während Kybernetik 1. Ordnung ein System von aussen beobachtet und steuert, bezieht Kybernetik 2. Ordnung den/die Beobachter:in als Teil des beobachtenden Systems ein; Wahrheit weicht subjektiv konstruierten Wirklichkeiten (Watzlawick, S. 26).",
      searchTerms: ["Kybernetik 1", "Kybernetik 2", "kybernetes", "Konstruktivismus", "Watzlawick"],
    },
    {
      id: "ps12-hr1-q14",
      goalId: "hr1-3",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 27,
      pageLabel: "HR Teil 1 · S. 27",
      type: "match",
      prompt:
        "Ordnen Sie jede Beschreibung aus der Synergetik nach Hermann Haken (S. 27) dem exakt passenden Fachbegriff zu.",
      pairs: [
        {
          left: "Aus dem Zusammenspiel vieler einzelner Komponenten entsteht von unten nach oben (bottom-up) eine neuartige Qualität oder Struktur.",
          right: "Emergenz",
        },
        {
          left: "Wenige übergeordnete Muster legen von oben nach unten (top-down) fest, wie sich die einzelnen Elemente verhalten.",
          right: "Versklavungsprinzip",
        },
        {
          left: "Eine neue Struktur bildet sich spontan aus den internen Wechselwirkungen heraus, ohne dass eine zentrale Instanz sie direkt vorschreibt.",
          right: "Selbstorganisation",
        },
        {
          left: "Ein dominierender, stabiler Gesamtzustand, der das Verhalten der beteiligten Elemente bündelt und ordnet.",
          right: "Ordnungsparameter / Muster / Attraktor",
        },
        {
          left: "Ein von aussen eingebrachter Einfluss- oder Veränderungsimpuls, der das bestehende Gleichgewicht in Bewegung bringen kann.",
          right: "Kontrollparameter",
        },
        {
          left: "Der sprunghafte, qualitative Wechsel von einem bisher stabilen Gleichgewichtszustand in ein neuartiges Funktionsmuster.",
          right: "Phasenübergang",
        },
      ],
      options: [
        "Emergenz",
        "Versklavungsprinzip",
        "Selbstorganisation",
        "Ordnungsparameter / Muster / Attraktor",
        "Kontrollparameter",
        "Phasenübergang",
      ],
      explanation:
        "Folie S. 27 definiert genau diese sechs Kernbegriffe der Synergetik (Hermann Haken; Tschacher & Pfammatter, 2025): Selbstorganisation, Ordnungsparameter/Attraktor, Emergenz (bottom-up), Versklavungsprinzip (top-down), Phasenübergänge und Kontrollparameter (Veränderungsimpulse von aussen).",
      searchTerms: ["Synergetik", "Haken", "Ordnungsparameter", "Versklavungsprinzip", "Phasenübergänge"],
    },
    {
      id: "ps12-hr1-q15",
      goalId: "hr1-3",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 27,
      pageLabel: "HR Teil 1 · S. 27–28",
      type: "single",
      prompt:
        "In einer Familie hat sich über Jahre ein starres Konfliktmuster etabliert, das bei jedem Streit automatisch bestimmt, wer angreift, wer schweigt und wer vermittelt. Wie wird diese Top-down-Steuerung einzelner Familienmitglieder durch das übergeordnete Muster in der Synergetik bezeichnet?",
      options: [
        "Emergenz — weil das Verhalten bottom-up neu aus Einzelelementen hervorgeht.",
        "Versklavungsprinzip — übergeordnete Parameter lenken die Elemente top-down.",
        "Kontrollparameter — weil der Streit durch einen Impuls von aussen eskaliert.",
        "Phasenübergang — weil das System einen stabilen Zustand dauerhaft beibehält.",
        "Kairos — weil das Konfliktmuster im günstigen zeitlichen Moment einsetzt.",
      ],
      answer: 1,
      explanation:
        "Gemäss Folie S. 27 beschreibt das Versklavungsprinzip die Top-down-Wirkung: Haben sich Ordnungsparameter/Attraktoren einmal herausgebildet, «steuern» (versklaven) sie das Verhalten der einzelnen Elemente. Emergenz bezeichnet dagegen den Bottom-up-Prozess der Entstehung neuer Eigenschaften aus dem Zusammenspiel der Teile.",
      searchTerms: ["Versklavungsprinzip", "top-down", "bottom-up", "Emergenz", "Attraktor"],
    },
    {
      id: "ps12-hr1-q16",
      goalId: "hr1-3",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 29,
      pageLabel: "HR Teil 1 · S. 27–30",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Synergetik und den 8 Generischen Prinzipien (Haken & Schiepek).",
      statements: [
        {
          text: "Nach Haken & Schiepek (2006) dient das Wissen um die Generischen Prinzipien selbstorganisierender Prozesse dazu, therapeutisches Handeln zu organisieren, zu vereinfachen und zu begründen.",
          correct: true,
          reason:
            "Richtig (S. 29): Dies ist das wörtliche Kernzitat zur praktischen Bedeutung der Generischen Prinzipien.",
        },
        {
          text: "Das Prinzip «De-Stabilisierung / Fluktuationsverstärkung» soll in der Regel ganz zu Beginn einer Therapie noch vor dem Aufbau von Stabilität eingesetzt werden, um Zeit zu sparen.",
          correct: false,
          reason:
            "Falsch (S. 30): Zuerst wird Stabilität geschaffen (Prinzip 1: Sicherheit, Ressourcen, stabiler Rahmen), um Ängste und Überforderung zu reduzieren, BEVOR Veränderung/Destabilisierung angestossen wird.",
        },
        {
          text: "«Kairos» bezeichnet in der Roadmap für Veränderungsprozesse den günstigen Zeitpunkt, also die zeitliche Passung mit psychischen und sozialen Prozessen.",
          correct: true,
          reason:
            "Richtig (S. 30, Prinzip 6): Kairos steht für zeitliche Passung mit psychischen und sozialen Prozessen.",
        },
        {
          text: "«Re-Stabilisierung» bedeutet, zu den vertrauten Ausgangsmustern vor Therapiebeginn zurückzukehren, falls eine Destabilisierung zu stark war.",
          correct: false,
          reason:
            "Falsch (S. 30, Prinzip 8): Re-Stabilisierung meint das Sichern, Verankern und Generalisieren der NEU gebildeten Ordnungszustände und Verhaltensmuster im Alltag.",
        },
      ],
      explanation:
        "Die 8 Generischen Prinzipien (S. 30) bilden eine klinische Roadmap für selbstorganisierte Phasenübergänge: (1) Stabilität, (2) System-Muster erkennen, (3) Sinnbezug, (4) Kontrollparameter/Energetisierung, (5) De-Stabilisierung, (6) Kairos, (7) Symmetriebrechung und (8) Re-Stabilisierung der neuen Ordnung.",
      searchTerms: ["Generische Prinzipien", "Kairos", "Re-Stabilisierung", "De-Stabilisierung"],
    },
    {
      id: "ps12-hr1-q17",
      goalId: "hr1-3",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 30,
      pageLabel: "HR Teil 1 · S. 30",
      type: "match",
      prompt:
        "Ordnen Sie jede therapeutische Situation demjenigen Generischen Prinzip (Roadmap nach Haken & Schiepek, S. 30) zu, das darin primär umgesetzt wird.",
      pairs: [
        {
          left: "In den ersten Sitzungen schafft die Therapeutin Verlässlichkeit, klärt den Rahmen und aktiviert Stärken, damit Ängste und Überforderung abnehmen.",
          right: "1. Stabilität",
        },
        {
          left: "Gemeinsam wird herausgearbeitet, weshalb die angestrebte Veränderung für die Lebensgeschichte und Werte des Klienten persönlich bedeutsam und stimmig ist.",
          right: "3. Sinnbezug",
        },
        {
          left: "Durch gezielte Ressourcenaktivierung und Intensivierung von Emotionen wird die Veränderungsmotivation spürbar gesteigert.",
          right: "4. Kontrollparameter / Energetisierungen",
        },
        {
          left: "Durch eine unerwartete Perspektive und gezielte Konfrontation gerät das bisher starre Beziehungsschema ins Wanken und neue Schwankungen werden sichtbar.",
          right: "5. De-Stabilisierung / Fluktuationsverstärkung",
        },
        {
          left: "Die Therapeutin wartet bewusst ab, bis das Paar emotional aufnahmebereit ist, statt eine zentrale Rückmeldung verfrüht anzubringen.",
          right: "6. Kairos (günstiger Zeitpunkt)",
        },
        {
          left: "Als der Klient erstmals kurz ein neues, konstruktiveres Verhalten zeigt, greift die Therapeutin genau diesen kleinen Ansatz auf und verstärkt ihn gezielt.",
          right: "7. Symmetriebrechung",
        },
      ],
      options: [
        "1. Stabilität",
        "3. Sinnbezug",
        "4. Kontrollparameter / Energetisierungen",
        "5. De-Stabilisierung / Fluktuationsverstärkung",
        "6. Kairos (günstiger Zeitpunkt)",
        "7. Symmetriebrechung",
      ],
      explanation:
        "Folie S. 30 beschreibt alle 8 Generischen Prinzipien als konkrete Roadmap: Stabilität (Rahmen/Sicherheit), System-Muster (Erkennen), Sinnbezug (Kohärenz/Bedeutung), Kontrollparameter/Energetisierung (Motivation/Emotionen), De-Stabilisierung (starre Muster aufbrechen), Kairos (zeitliche Passung), Symmetriebrechung (neue funktionale Tendenzen aufgreifen und verstärken) und Re-Stabilisierung (Alltagsverankerung).",
      searchTerms: ["Generische Prinzipien", "Symmetriebrechung", "Sinnbezug", "Energetisierungen"],
    },
    {
      id: "ps12-hr1-q18",
      goalId: "hr1-3",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 30,
      pageLabel: "HR Teil 1 · S. 30",
      type: "single",
      prompt:
        "Nach einer intensiven Phase der Neuorientierung zeigt eine Familie in der Sitzung erstmals eine respektvollere Streitkultur. Im Alltag fällt sie jedoch rasch in alte Eskalationen zurück, weil das Neue kaum geübt und verankert wurde. Welches Generische Prinzip kam zu kurz?",
      options: [
        "Prinzip 2 — Erkennen der bestehenden System-Muster.",
        "Prinzip 5 — De-Stabilisierung und Fluktuationsverstärkung.",
        "Prinzip 8 — Re-Stabilisierung neu gebildeter Ordnungszustände im Alltag.",
        "Prinzip 3 — Herstellung von Sinnbezug und Kohärenz.",
        "Prinzip 4 — Aktivierung externer Kontrollparameter zur Destabilisierung.",
      ],
      answer: 2,
      explanation:
        "Wenn neue funktionale Muster in der Sitzung bereits entstehen (Symmetriebrechung hat stattgefunden), im Alltag aber wieder zerfallen, fehlt gemäss S. 30 vor allem Prinzip 8: Re-Stabilisierung — also das Sichern, Verankern und Generalisieren der neu gebildeten Ordnungszustände im Alltag.",
      searchTerms: ["Re-Stabilisierung", "Generalisieren", "Ordnungszustände", "Generische Prinzipien"],
    },

    /* =========================================================================
     * HR 1.4: Spannungsverhältnis Konstruktivismus, Expertenposition & Gesundheitssystem (6)
     * ========================================================================= */
    {
      id: "ps12-hr1-q19",
      goalId: "hr1-4",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 31,
      pageLabel: "HR Teil 1 · S. 31–32",
      type: "single",
      prompt:
        "Was bedeutet eine konstruktivistische Haltung in der Systemischen Therapie NICHT?",
      options: [
        "Anstelle starrer, endgültiger Wahrheitsansprüche werden vorläufige Hypothesen formuliert.",
        "Subjektive Sichtweisen von Erkennen, Erleben und Bewerten der Beteiligten werden ernst genommen.",
        "Interventionen werden eher als Anstösse bzw. Verstörungen (Perturbationen) verstanden denn als direkte Steuerung.",
        "Eine fundierte psychotherapeutische Ausbildung und klinische Fachkompetenz werden sekundär gegenüber der blossen Beziehung.",
        "Verschiedene Realitäten — etwa subjektive, medizinische und systemische Erklärungsmodelle — können nebeneinander transparent gemacht werden.",
      ],
      answer: 3,
      explanation:
        "Wie auch im Original-Mentimeter geprüft: Eine konstruktivistische Haltung macht eine fundierte psychotherapeutische Ausbildung und Fachkompetenz keinesfalls sekundär! Vielmehr bewegt sich die Systemische Therapie bewusst im Spannungsfeld zwischen konstruktivistischer Offenheit und professioneller klinischer Expertise (S. 31–32).",
      searchTerms: ["konstruktivistische Haltung", "Spannungsfeld", "Expertenposition", "Ausbildung"],
    },
    {
      id: "ps12-hr1-q20",
      goalId: "hr1-4",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 32,
      pageLabel: "HR Teil 1 · S. 32",
      type: "single",
      prompt:
        "Wie löst die Systemische Therapie gemäss Folie S. 32 das «Spannungsfeld 1» (Konstruktivismus vs. Positivismus bzw. Expertenposition in der klinischen Praxis)?",
      options: [
        "Durch konsequenten Verzicht auf jede Expert:innenrolle und strikte Beschränkung auf nicht-direktive Spiegelung.",
        "Durch bewusstes Pendeln zwischen Kybernetik 1 und 2 sowie zwischen In- und Up-Position (Minuchin).",
        "Durch klare Arbeitsteilung: Diagnostik erfolgt rein positivistisch durch Ärzt:innen, Therapie rein konstruktivistisch durch Psycholog:innen.",
        "Durch Aufgabe der konstruktivistischen Erkenntnistheorie zugunsten rein evidenzbasierter Behandlungsmanuale.",
        "Durch dauerhafte Einnahme der Up-Position, um dem Familiensystem eindeutige Verhaltensregeln vorzugeben.",
      ],
      answer: 1,
      explanation:
        "Folie S. 32 formuliert für Spannungsfeld 1 explizit zwei dynamische Bewegungen: (1) Pendeln zwischen Kybernetik 1 und Kybernetik 2 sowie (2) Pendeln zwischen In-Position (Joining & Akkommodation) und Up-Position (intervenierender Experte) in der Beziehungsgestaltung (nach Salvador Minuchin).",
      searchTerms: ["Spannungsfeld 1", "In- und Up-Position", "Minuchin", "Pendeln"],
    },
    {
      id: "ps12-hr1-q21",
      goalId: "hr1-4",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 32,
      pageLabel: "HR Teil 1 · S. 32",
      type: "single",
      prompt:
        "Wie geht eine systemische Therapeutin gemäss «Spannungsfeld 2» (S. 32) mit psychiatrischen Diagnosen und den Anforderungen des Gesundheitssystems um?",
      options: [
        "Sie lehnt ICD-10-Diagnosen grundsätzlich ab, da Krankheitskonzepte mit einer systemischen Perspektive unvereinbar sind.",
        "Sie verwendet Diagnosen gegenüber der Krankenkasse heimlich, verschweigt sie aber gegenüber der Klientin, um keine Stigmatisierung auszulösen.",
        "Sie prüft die Viabilität von Diagnosen und wahrt Autonomie durch Transparenz über verschiedene Realitäten.",
        "Sie betrachtet die medizinische Diagnose als einzig objektive Wahrheit und ordnet das subjektive Erklärungsmodell der Klientin unter.",
        "Sie ersetzt den Grundsatz des Shared Decision-Making durch eine rein systemische Hypothesenliste ohne medizinische Begriffe.",
      ],
      answer: 2,
      explanation:
        "Folie S. 32 löst Spannungsfeld 2 (Konstruktivismus vs. Gesundheitssystem/Diagnosen) über zwei Prinzipien: (1) Frage nach der Viabilität (Gangbarkeit, Brauchbarkeit) von Krankheitskonzepten und Diagnosen und (2) Wahrung der Autonomie durch Transparenz bezüglich verschiedener «Realitäten» (subjektives, medizinisches, systemisches Erklärungsmodell) und möglicher Interventionen (Informed Consent, Shared Decision-Making).",
      searchTerms: ["Spannungsfeld 2", "Viabilität", "Informed Consent", "Shared Decision-Making", "Diagnosen"],
    },
    {
      id: "ps12-hr1-q22",
      goalId: "hr1-4",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 31,
      pageLabel: "HR Teil 1 · S. 31–32",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu Positivismus, Interpretativismus und den Spannungsfeldern im metatheoretischen Rahmen.",
      statements: [
        {
          text: "Der Positivismus geht im metatheoretischen Rahmen von annähernd «objektiven», sich wiederholenden intra- und interpersonellen Mustern aus (deduktive Sichtweise, top-down).",
          correct: true,
          reason:
            "Richtig (S. 31): Positivismus steht für Psychotherapie als Wissenschaft (deduktiv, top-down).",
        },
        {
          text: "Der Interpretativismus betont, dass Wahrheit subjektiv ist (induktive Sichtweise, bottom-up), und zielt auf das Verstehen des Einzelfalles in der angewandten Praxis.",
          correct: true,
          reason:
            "Richtig (S. 31): Interpretativismus repräsentiert Psychotherapie als angewandte Wissenschaft (induktiv, bottom-up).",
        },
        {
          text: "Der Begriff «Viabilität» bezeichnet im Kontext von Diagnosen den Nachweis einer biologisch eindeutigen Krankheitsursache.",
          correct: false,
          reason:
            "Falsch (S. 32): Viabilität bedeutet «Gangbarkeit, Brauchbarkeit» — also wie hilfreich ein Konzept oder eine Diagnose für das Verstehen und Handeln im jeweiligen Kontext ist.",
        },
        {
          text: "Die Up-Position nach Minuchin meint das bedingungslose Anschliessen an die Familienkultur (Joining & Akkommodation), während die In-Position den direktiv intervenierenden Experten beschreibt.",
          correct: false,
          reason:
            "Falsch (S. 32): Es ist genau umgekehrt — In-Position = Joining & Akkommodation; Up-Position = intervenierender Experte.",
        },
      ],
      explanation:
        "Folien S. 31–32 stellen Positivismus (deduktiv/top-down, wiederkehrende Muster) und Interpretativismus (induktiv/bottom-up, Einzelfallverstehen) als komplementäre Pole dar und übersetzen diese in der Praxis ins Pendeln zwischen In-Position (Joining) und Up-Position (Expertise) sowie in die Frage nach Viabilität.",
      searchTerms: ["Positivismus", "Interpretativismus", "deduktiv", "induktiv", "Viabilität"],
    },
    {
      id: "ps12-hr1-q23",
      goalId: "hr1-4",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 31,
      pageLabel: "HR Teil 1 · S. 31–32",
      type: "match",
      prompt:
        "Ordnen Sie jede klinische Aussage derjenigen Perspektive bzw. Position aus dem metatheoretischen Rahmen und den Spannungsfeldern (S. 31–32) zu.",
      pairs: [
        {
          left: "«Studien zeigen wiederkehrende Zusammenhänge zwischen Schlafmangel, Rückzug und depressiven Symptomen — diese allgemeinen Muster prüfe ich hier deduktiv.»",
          right: "Positivismus (top-down)",
        },
        {
          left: "«Um diese konkrete Klientin zu verstehen, höre ich unvoreingenommen zu, welche ganz eigene Bedeutung die Erschöpfung in ihrer Lebenswelt hat.»",
          right: "Interpretativismus (bottom-up)",
        },
        {
          left: "«Ich schliesse mich zunächst wertschätzend der Sprache, den Werten und den gewohnten Umgangsformen der Familie an.»",
          right: "In-Position (Joining & Akkommodation)",
        },
        {
          left: "«In diesem Moment strukturiere ich das eskalierende Gespräch aktiv und schlage aus meiner Fachkompetenz heraus eine klare Übung vor.»",
          right: "Up-Position (intervenierender Experte)",
        },
        {
          left: "«Wir schauen gemeinsam, wofür eine ICD-10-Diagnose in Ihrer Situation hilfreich und gangbar ist — und welche anderen Sichtweisen zusätzlich nützlich sind.»",
          right: "Viabilität & Transparenz (Shared Decision-Making)",
        },
      ],
      options: [
        "Positivismus (top-down)",
        "Interpretativismus (bottom-up)",
        "In-Position (Joining & Akkommodation)",
        "Up-Position (intervenierender Experte)",
        "Viabilität & Transparenz (Shared Decision-Making)",
      ],
      explanation:
        "Die fünf Konzepte auf S. 31–32 lassen sich im Therapiealltag klar unterscheiden: Positivismus (allgemeine Muster, top-down), Interpretativismus (subjektiver Einzelfall, bottom-up), In-Position (Anschluss/Joining), Up-Position (strukturierende Expertise) und Viabilität/Transparenz im Umgang mit Diagnosen.",
      searchTerms: ["In-Position", "Up-Position", "Positivismus", "Interpretativismus", "Viabilität"],
    },
    {
      id: "ps12-hr1-q24",
      goalId: "hr1-4",
      unitId: "hr-grundlagen",
      skriptNum: 1,
      pageStart: 32,
      pageLabel: "HR Teil 1 · S. 32",
      type: "kprim",
      prompt:
        "Ein Patient fragt im Erstgespräch nach einer eindeutigen psychiatrischen Diagnose für seine Krankenkasse und möchte wissen, «was er wirklich hat». Welche Reaktionen entsprechen dem Umgang mit Spannungsfeld 2 (S. 32)?",
      statements: [
        {
          text: "Die Therapeutin macht transparent, dass das medizinische Diagnosemodell neben dem subjektiven Erleben und einer systemischen Sichtweise eine von mehreren möglichen «Realitäten» darstellt.",
          correct: true,
          reason:
            "Richtig (S. 32): Transparenz über verschiedene Realitäten (subjektives, medizinisches, systemisches Erklärungsmodell) wahrt die Autonomie.",
        },
        {
          text: "Sie bespricht mit dem Patienten im Sinne von Informed Consent und Shared Decision-Making, welche diagnostischen und therapeutischen Optionen bestehen und wofür eine Diagnose brauchbar ist.",
          correct: true,
          reason:
            "Richtig (S. 32): Informed Consent, Shared Decision-Making und die Frage nach Viabilität sind ausdrücklich genannt.",
        },
        {
          text: "Sie erklärt, dass systemische Psychotherapie sich grundsätzlich ausserhalb des Gesundheitssystems bewegt und deshalb keine Diagnosen stellen darf.",
          correct: false,
          reason:
            "Falsch (S. 32): Die Spannungsfelder entstehen gerade, WEIL sich die Systemische Therapie in verschiedenen, teils widersprüchlichen Systemen (inkl. Gesundheitssystem) bewegt.",
        },
        {
          text: "Sie verzichtet auf jede Aufklärung über medizinische Leitlinien oder Erklärungsmodelle, damit der Patient ausschliesslich in systemischen Begriffen denkt.",
          correct: false,
          reason:
            "Falsch (S. 32): Autonomie wird gerade durch Transparenz über verschiedene Erklärungsmodelle und mögliche Interventionen gewahrt, nicht durch Vorenthalten.",
        },
      ],
      explanation:
        "Im Gesundheitssystem balanciert die Systemische Therapie Konstruktivismus und medizinische Anforderungen durch Viabilitätsprüfung, Transparenz verschiedener Erklärungsmodelle sowie Informed Consent und Shared Decision-Making (S. 32).",
      searchTerms: ["Spannungsfeld 2", "Transparenz", "Erklärungsmodell", "Autonomie"],
    },

    /* =========================================================================
     * HR 1.5: Entstehungsgeschichte, konstruktivistische & emotionale Wende (6)
     * ========================================================================= */
    {
      id: "ps12-hr1-q25",
      goalId: "hr1-5",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 37,
      pageLabel: "HR Teil 1 · S. 37–38",
      type: "single",
      prompt:
        "Welche Aussage zur Entstehungsgeschichte der Systemischen Therapie ist gemäss Folie S. 37–38 richtig?",
      options: [
        "Sie wurde in den 1950er-Jahren von Murray Bowen als einzelnem Gründervater begründet und danach lediglich klinisch ausdifferenziert.",
        "Sie ist ausschliesslich zwischen 1950 und 1970 entstanden und hat sich seit der konstruktivistischen Wende nicht mehr weiterentwickelt.",
        "Es gibt keine einzelne Gründerpersönlichkeit; sie entstand über mehrere Generationen aus vielen interdisziplinären Impulsen und spiegelt auch gesellschaftliche Entwicklungen wider.",
        "Sie ging direkt aus Sigmund Freuds klassischer Triebtheorie hervor und übernahm deren geschlossenes Schulsystem.",
        "Sie begann erst nach 1980 mit dem Aufkommen des Radikalen Konstruktivismus, da vorher keine Familien behandelt wurden.",
      ],
      answer: 2,
      explanation:
        "Folie S. 37 (vgl. auch Original-Mentimeter) hebt drei Kernpunkte hervor: (1) keine einzelne Gründerpersönlichkeit, (2) Entwicklung aus vielen Impulsen (Familientherapie, System-, Kommunikationstheorie, Konstruktivismus) und (3) ein Prozess über mehrere Generationen als Abbild gesellschaftlicher Entwicklungen.",
      searchTerms: ["Entstehungsgeschichte", "Gründerpersönlichkeit", "Generationen", "Impulse"],
    },
    {
      id: "ps12-hr1-q26",
      goalId: "hr1-5",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 38,
      pageLabel: "HR Teil 1 · S. 38",
      type: "single",
      prompt:
        "Wie ordnet die historische Timeline (S. 38) die beiden grossen Wendepunkte in der Entwicklung der Systemischen Therapie zeitlich und konzeptuell ein?",
      options: [
        "Um ~1950 erfolgte die emotionale Wende und um ~1980 der Übergang zur Kybernetik 1. Ordnung.",
        "Um ~1980 markiert die konstruktivistische Wende den Schritt zu Kybernetik 2, gefolgt von der emotionalen Wende um ~1995.",
        "Um ~1980 löste die emotionale Wende den Radikalen Konstruktivismus ab, bevor um ~1995 die Mailänder Schule gegründet wurde.",
        "Beide Wendepunkte fanden bereits in den 1950er-Jahren im Umfeld der Macy-Konferenzen statt.",
        "Um ~1995 erfolgte die konstruktivistische Wende, die erstmals die Einbeziehung von Familien ermöglichte.",
      ],
      answer: 1,
      explanation:
        "Die Timeline auf S. 38 gliedert die Entwicklung klar: ab ~1950 Kybernetik 1, Kommunikationstheorien und frühe Familientherapie-Schulen; um ~1980 die Konstruktivistische Wende (Übergang zu Kybernetik 2, Konstruktivismus, Synergetik, Autopoiese, Lösungsorientierte Therapie, Reflecting Team, Narrative Therapie); um ~1995 die Emotionale Wende (mit neueren Strömungen wie Hypnosystemik, Neuer Autorität, Multifamilientherapie).",
      searchTerms: ["Timeline", "Konstruktivistische Wende", "Emotionale Wende", "1980", "1995"],
    },
    {
      id: "ps12-hr1-q27",
      goalId: "hr1-5",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 40,
      pageLabel: "HR Teil 1 · S. 40",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur frühen «Entdeckung des Familiensettings» (S. 40).",
      statements: [
        {
          text: "Zu Beginn wurden psychische Störungen häufig linear als Folge familiärer Einflüsse verstanden («Ursachensuche in der Familie»).",
          correct: true,
          reason:
            "Richtig (S. 40): Die frühe Familientherapie begann oft mit der Suche nach familiären Ursachen psychischer Erkrankungen.",
        },
        {
          text: "Das von Frieda Fromm-Reichmann geprägte Konzept der «schizophrenogenen Mutter» gilt heute als empirisch gut belegter Risikofaktor für Schizophrenie.",
          correct: false,
          reason:
            "Falsch (S. 40): Folie S. 40 betont ausdrücklich, dass die Vorstellung der «schizophrenogenen Mutter» wissenschaftlich NICHT belegt ist.",
        },
        {
          text: "Henry Richardson setzte 1945 mit der Veröffentlichung «Patients Have Families» einen wichtigen Impuls für die Einbeziehung der Familie in die Behandlung.",
          correct: true,
          reason:
            "Richtig (S. 40): Richardsons Werk von 1945 wird als wichtiger historischer Meilenstein genannt.",
        },
        {
          text: "Ab den 1940er-Jahren erfolgten erste systematische Einbeziehungen von Familien zunächst häufig in Form von Gruppentherapien, etwa für «Patienteneltern».",
          correct: true,
          reason:
            "Richtig (S. 40): Gruppentherapien z. B. für «Patienteneltern» bildeten eine frühe Form der Familieneinbeziehung.",
        },
      ],
      explanation:
        "Folie S. 40 zeigt die historischen Anfänge ab den 1940er-Jahren (Patienteneltern-Gruppen, Henry Richardson 1945 «Patients Have Families»), aber auch historische Irrwege wie die wissenschaftlich nicht belegte Hypothese der «schizophrenogenen Mutter» (Frieda Fromm-Reichmann).",
      searchTerms: ["Entdeckung des Familiensettings", "Fromm-Reichmann", "schizophrenogene Mutter", "Richardson"],
    },
    {
      id: "ps12-hr1-q28",
      goalId: "hr1-5",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 38,
      pageLabel: "HR Teil 1 · S. 38",
      type: "match",
      prompt:
        "Ordnen Sie jede Gruppe von Ansätzen und Vertreter:innen ihrer historischen Einordnung auf der Timeline (S. 38) zu.",
      pairs: [
        {
          left: "Wachstumsorientierter Ansatz (Satir), strukturell-strategische Konzepte (Minuchin, Haley) und MRI (Watzlawick u. a.)",
          right: "Frühe Familientherapie-Schulen (ab ~1950, Kybernetik 1)",
        },
        {
          left: "Bowen’sche Familiensystemtheorie, Kontextuelle Familientherapie (Boszormenyi-Nagy) und Heidelberger Schule (Stierlin)",
          right: "Mehrgenerationenperspektive (Brücke über die 1960er–1980er)",
        },
        {
          left: "Lösungsorientierte Therapie (de Shazer, Kim Berg), Reflecting Team (Tom Andersen) und Narrative Therapie (White & Epston)",
          right: "Post-Wende-Ansätze im Zeichen der Kybernetik 2 (ab ~1980)",
        },
        {
          left: "Hypnosystemische Therapie (Schmidt), Neue Autorität (Haim Omer) und Multifamilientherapie (Eia Asen)",
          right: "Neuere Entwicklungen nach der emotionalen Wende (ab ~1995)",
        },
        {
          left: "Recovery, Trialog, Soteria, Need-Adapted Treatment, Open Dialogue und SYMPA",
          right: "«Systemische Psychiatrie» (institutionelle Ansätze ab ~1980/1995)",
        },
      ],
      options: [
        "Frühe Familientherapie-Schulen (ab ~1950, Kybernetik 1)",
        "Mehrgenerationenperspektive (Brücke über die 1960er–1980er)",
        "Post-Wende-Ansätze im Zeichen der Kybernetik 2 (ab ~1980)",
        "Neuere Entwicklungen nach der emotionalen Wende (ab ~1995)",
        "«Systemische Psychiatrie» (institutionelle Ansätze ab ~1980/1995)",
      ],
      explanation:
        "Die Timeline auf S. 38 verortet die Schulen entlang der Übergänge von ~1950 (Kybernetik 1) über die konstruktivistische Wende (~1980, Kybernetik 2) bis zur emotionalen Wende (~1995) und den institutionellen Ansätzen der Systemischen Psychiatrie.",
      searchTerms: ["Timeline", "Reflecting Team", "Neue Autorität", "Multifamilientherapie", "SYMPA"],
    },
    {
      id: "ps12-hr1-q29",
      goalId: "hr1-5",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 40,
      pageLabel: "HR Teil 1 · S. 40",
      type: "single",
      prompt:
        "Welches historische Problem veranschaulicht das auf Folie S. 40 diskutierte Konzept der «schizophrenogenen Mutter» (Frieda Fromm-Reichmann)?",
      options: [
        "Eine frühe, wissenschaftlich unbelegte lineare Ursachensuche, die mütterliches Verhalten für Schizophrenie verantwortlich machte.",
        "Den Übergang von linearen Schuldzuweisungen zur ressourcenorientierten Mehrparteilichkeit nach der emotionalen Wende um 1995.",
        "Einen gut replizierten Befund der Mehrgenerationenperspektive zur genetischen Vererbung psychotischer Störungen.",
        "Die erfolgreiche Übertragung von Milton Ericksons Hypnotherapie auf stationäre Psychiatriestationen.",
        "Den Nachweis, dass Angehörige grundsätzlich aus der Behandlung schwer psychisch erkrankter Menschen ausgeschlossen werden sollten.",
      ],
      answer: 0,
      explanation:
        "Folie S. 40 führt die «schizophrenogene Mutter» (Frieda Fromm-Reichmann) als Beispiel für die frühe, heute überholte und wissenschaftlich nicht belegte lineare Ursachensuche in der Familie an — im Kontrast zur späteren wertschätzenden, zirkulären und entlastenden Haltung der Systemischen Therapie.",
      searchTerms: ["schizophrenogene Mutter", "Fromm-Reichmann", "Ursachensuche in der Familie"],
    },
    {
      id: "ps12-hr1-q30",
      goalId: "hr1-5",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 38,
      pageLabel: "HR Teil 1 · S. 37–38",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Zuordnungen von Pionier:innen und Ansätzen auf der historischen Timeline (S. 38).",
      statements: [
        {
          text: "Milton Erickson (Hypnotherapie) wird auf der Timeline als früher Impulsgeber bereits vor der konstruktivistischen Wende verortet.",
          correct: true,
          reason:
            "Richtig (S. 38): Ericksons Hypnotherapie steht links im frühen Abschnitt der Timeline (~1950–1980) und beeinflusste u. a. MRI, Lösungsorientierung und Hypnosystemik.",
        },
        {
          text: "Die Mailänder Schule (Mara Selvini Palazzoli) entstand erst nach der emotionalen Wende um 1995.",
          correct: false,
          reason:
            "Falsch (S. 38): Die Mailänder Schule liegt im Abschnitt vor/um die konstruktivistische Wende (~1970er/1980), lange vor 1995.",
        },
        {
          text: "Haim Omer («Neue Autorität») und Eia Asen («Multifamilientherapie») werden den jüngeren systemischen Entwicklungen ab etwa 1995 zugeordnet.",
          correct: true,
          reason:
            "Richtig (S. 38): Beide stehen im rechten Teil der Timeline nach ~1995.",
        },
        {
          text: "Soteria, Trialog, Open Dialogue und SYMPA sind auf der Timeline als Beispiele der «Systemischen Psychiatrie» zusammengefasst.",
          correct: true,
          reason:
            "Richtig (S. 38): Genau diese Konzepte (plus Recovery und Need-Adapted Treatment) stehen unter «Systemische Psychiatrie».",
        },
      ],
      explanation:
        "Die Timeline auf S. 38 zeigt die zeitliche Entwicklung von frühen Impulsen (Erickson, Satir, Minuchin, MRI, Mailänder Schule) über die konstruktivistische Wende (~1980) bis zur emotionalen Wende (~1995) und modernen Weiterentwicklungen (Schmidt, Omer, Asen, Systemische Psychiatrie).",
      searchTerms: ["Erickson", "Mailänder Schule", "Neue Autorität", "Multifamilientherapie", "Soteria"],
    },

    /* =========================================================================
     * HR 1.6: Frühe Schulen — Satir, Bowen, Boszormenyi-Nagy & Stierlin (6)
     * ========================================================================= */
    {
      id: "ps12-hr1-q31",
      goalId: "hr1-6",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 41,
      pageLabel: "HR Teil 1 · S. 41–44",
      type: "single",
      prompt:
        "Welches Muster gehört NICHT zu den 4 inkongruenten Kommunikations- und Bewältigungsmustern unter Stress (survival/coping stances) nach Virginia Satir?",
      options: [
        "Beschwichtigen (placate)",
        "Beschuldigen (blame)",
        "Rationalisieren (compute / over-rationalize)",
        "Ablenken (distract)",
        "Delegieren (delegate)",
      ],
      answer: 4,
      explanation:
        "Nach Virginia Satir (S. 41–42, vgl. auch Original-Mentimeter) sind die 4 Stressmuster: (1) Beschwichtigen, (2) Beschuldigen, (3) Rationalisieren und (4) Ablenken — Ziel der Therapie ist kongruente Kommunikation und Stärkung des Selbstwerts. «Delegation» ist hingegen ein Kernkonzept der Heidelberger Schule (Helm Stierlin, S. 53).",
      searchTerms: ["Virginia Satir", "Beschwichtigen", "Beschuldigen", "Rationalisieren", "Ablenken", "Kongruenz"],
    },
    {
      id: "ps12-hr1-q32",
      goalId: "hr1-6",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 41,
      pageLabel: "HR Teil 1 · S. 41–53",
      type: "match",
      prompt:
        "Ordnen Sie jede therapeutische Grundausrichtung der jeweiligen Pionierfigur der frühen systemischen Schulen zu.",
      pairs: [
        {
          left: "Erlebnisorientierte Arbeit im Hier und Jetzt («Sagen Sie es ihm direkt!»), Stärkung des Selbstwerts, kongruente Kommunikation und Arbeit mit Familienskulpturen.",
          right: "Virginia Satir (Wachstumsorientierte Familientherapie)",
        },
        {
          left: "Hochgradig analytische Arbeit über Generationen hinweg, Haltung als «distanzierter Coach», erstmaliger gezielter Einsatz von Genogrammen und Erhöhung der Selbstabgrenzung unter Stress.",
          right: "Murray Bowen (Bowen’sche Familiensystemtheorie)",
        },
        {
          left: "Beziehungsethik nach Martin Buber, Offenlegung unausgeglichener Beziehungskonten (Verdienst vs. Schuld) und Haltung der Mehrparteilichkeit für transgenerationale Versöhnung.",
          right: "Ivan Boszormenyi-Nagy (Kontextuelle Familientherapie)",
        },
        {
          left: "Pionier der systemischen Therapie im deutschsprachigen Raum, Integration psychoanalytischer und systemischer Konzepte (Kybernetik 2) mit Fokus auf elterliche Aufträge und gesunde Balance zwischen Bindung und Autonomie.",
          right: "Helm Stierlin (Heidelberger Schule)",
        },
      ],
      options: [
        "Virginia Satir (Wachstumsorientierte Familientherapie)",
        "Murray Bowen (Bowen’sche Familiensystemtheorie)",
        "Ivan Boszormenyi-Nagy (Kontextuelle Familientherapie)",
        "Helm Stierlin (Heidelberger Schule)",
      ],
      explanation:
        "Die vier frühen Schulen auf S. 41–53 unterscheiden sich markant in Haltung und Fokus: Satir (humanistisch-erlebnisorientiert, Selbstwert/Kongruenz), Bowen (analytisch, distanzierter Coach, Genogramm/Differenzierung), Boszormenyi-Nagy (Beziehungsethik, Beziehungskonten, Mehrparteilichkeit) und Stierlin (Heidelberger Schule, Delegation, bezogene Individuation).",
      searchTerms: ["Satir", "Bowen", "Boszormenyi-Nagy", "Stierlin", "Heidelberger Schule"],
    },
    {
      id: "ps12-hr1-q33",
      goalId: "hr1-6",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 47,
      pageLabel: "HR Teil 1 · S. 46–48",
      type: "single",
      prompt:
        "Was versteht Murray Bowen unter dem «Differenzierungsgrad des Selbst» und welche drei Reaktionsmuster treten gemäss Folie S. 47 bei niedrigem Differenzierungsgrad unter Stress auf?",
      options: [
        "Die Fähigkeit, Bindungen zugunsten völliger Unabhängigkeit abzubrechen; Stressmuster sind Beschwichtigen, Beschuldigen und Ablenken.",
        "Die Fähigkeit, auch bei emotionalem Stress selbstständig und beziehungsfähig zu bleiben; Stressmuster sind emotionale Fusion, emotionaler Cut-off und Triangulation.",
        "Das Mass an gerechtem Ausgleich im familiären Beziehungskonto; Stressmuster sind Parentifizierung, Sündenbockbildung und destruktive Legitimität.",
        "Die Fähigkeit, unbewusste elterliche Aufträge zu erkennen; Stressmuster sind Delegation, Loyalitätskonflikt und Vermächtnis.",
        "Die klare hierarchische Abgrenzung zwischen Eltern- und Kindersubsystem; Stressmuster sind Verstrickung, Koalition und Umleitung.",
      ],
      answer: 1,
      explanation:
        "Folie S. 47 definiert den Differenzierungsgrad nach Bowen exakt als Fähigkeit, auch bei emotionalem Stress selbstständig UND beziehungsfähig zu bleiben. Bei niedrigem Differenzierungsgrad zeigen sich drei Reaktionsmuster: (1) Emotionale Fusion, (2) Emotionaler Cut-off und (3) Triangulation (S. 47–48).",
      searchTerms: ["Bowen", "Differenzierungsgrad", "Emotionale Fusion", "cut-off", "Triangulation"],
    },
    {
      id: "ps12-hr1-q34",
      goalId: "hr1-6",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 51,
      pageLabel: "HR Teil 1 · S. 50–51",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Fallbeispiel der passenden dysfunktionalen Dynamik im Beziehungskonto nach Ivan Boszormenyi-Nagy (S. 51) zu.",
      pairs: [
        {
          left: "Nach der Trennung der Eltern gerät der 11-jährige Sohn zwischen die widersprüchlichen Erwartungen von Mutter und Vater: Zeigt er Zuneigung zum einen, fühlt er sich gegenüber dem anderen schuldig.",
          right: "Loyalitätskonflikt",
        },
        {
          left: "Eine Frau scheitert immer wieder kurz vor dem erfolgreichen Abschluss ihres Studiums, weil unbewusst das Gefühl wirkt, sie dürfe nicht erfolgreicher werden als ihre zeitlebens benachteiligte Mutter.",
          right: "Unsichtbare Loyalitäten (invisible loyalties)",
        },
        {
          left: "Die ungelösten Spannungen der Eltern werden unbewusst auf die rebellierende Tochter projiziert, die innerhalb der Familie als alleinige Ursache aller Probleme gilt.",
          right: "Sündenbock (Scapegoating)",
        },
        {
          left: "Ein zehnjähriger Junge tröstet Abend für Abend seine depressive Mutter, übernimmt den Haushalt und stellt eigene kindliche Bedürfnisse dauerhaft zurück, ohne dass sein Einsatz anerkannt wird.",
          right: "Parentifizierung",
        },
        {
          left: "Ein Mann, dem in der eigenen Kindheit schweres Unrecht widerfahren ist, fühlt sich unbewusst berechtigt, seinen heutigen Partner rücksichtslos auszunutzen und einzufordern, was ihm früher vorenthalten wurde.",
          right: "Destruktive Legitimität",
        },
      ],
      options: [
        "Loyalitätskonflikt",
        "Unsichtbare Loyalitäten (invisible loyalties)",
        "Sündenbock (Scapegoating)",
        "Parentifizierung",
        "Destruktive Legitimität",
      ],
      explanation:
        "Folie S. 51 beschreibt genau diese fünf dysfunktionalen Dynamiken der kontextuellen Familientherapie nach Boszormenyi-Nagy: Loyalitätskonflikt, unsichtbare Loyalitäten, Sündenbock (Scapegoating), Parentifizierung und destruktive Legitimität («Einfordern an der falschen Stelle»).",
      searchTerms: ["Boszormenyi-Nagy", "Parentifizierung", "Destruktive Legitimität", "Unsichtbare Loyalitäten", "Sündenbock"],
    },
    {
      id: "ps12-hr1-q35",
      goalId: "hr1-6",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 43,
      pageLabel: "HR Teil 1 · S. 43–44 & 50–52",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zu den Methoden von Virginia Satir und Ivan Boszormenyi-Nagy.",
      statements: [
        {
          text: "Bei Virginia Satirs Familienskulptur folgt der typische Ablauf dem Schema: IST-Skulptur (inkl. der 4 Kommunikationsmuster) → Erleben abfragen → WUNSCH-Skulptur.",
          correct: true,
          reason:
            "Richtig (S. 43): Genau dieser dreischrittige Ablauf ist für Satirs Familienskulptur angegeben.",
        },
        {
          text: "Die Familienrekonstruktion nach Satir ist ein reines Einzelgespräch ohne andere Personen, bei dem ausschliesslich aktuelle Paarkonflikte analysiert werden.",
          correct: false,
          reason:
            "Falsch (S. 43): Die Familienrekonstruktion ist ein Gruppenverfahren, bei dem eine Person ihre Familiengeschichte über drei Generationen hinweg biografisch und szenisch mit stellvertretenden Personen aufarbeitet.",
        },
        {
          text: "Die therapeutische Haltung der Mehrparteilichkeit nach Boszormenyi-Nagy bedeutet, dass der/die Therapeut:in nacheinander die Perspektive jedes Beteiligten einnimmt.",
          correct: true,
          reason:
            "Richtig (S. 52): Mehrparteilichkeit (nacheinander die Perspektive jedes Beteiligten einnehmen) ist die zentrale therapeutische Haltung der kontextuellen Familientherapie.",
        },
        {
          text: "Bei Boszormenyi-Nagy orientiert sich das Ordnungsprinzip der Gerechtigkeit in menschlichen Beziehungen philosophisch an Martin Buber.",
          correct: true,
          reason:
            "Richtig (S. 50): Folie S. 50 verweist explizit auf Gerechtigkeit als Ordnungsprinzip menschlicher Beziehungen (Martin Buber).",
        },
      ],
      explanation:
        "Satir (S. 43–44) arbeitet erlebnisorientiert mit Familienskulptur (IST → Erleben → WUNSCH) und Gruppen-Familienrekonstruktion über 3 Generationen; Boszormenyi-Nagy (S. 50–52) legt mit Mehrparteilichkeit unsichtbare Beziehungskonten offen, um transgenerationale Entlastung und Versöhnung zu ermöglichen.",
      searchTerms: ["Familienskulptur", "Familienrekonstruktion", "Mehrparteilichkeit", "Martin Buber"],
    },
    {
      id: "ps12-hr1-q36",
      goalId: "hr1-6",
      unitId: "hr-pioniere",
      skriptNum: 1,
      pageStart: 53,
      pageLabel: "HR Teil 1 · S. 53",
      type: "single",
      prompt:
        "Wie beschreibt Helm Stierlin (Heidelberger Schule, S. 53) die Konzepte «Delegation» und «Bezogene Individuation»?",
      options: [
        "Delegation bezeichnet bewusste, vertraglich festgehaltene Alltagsaufgaben im Haushalt; bezogene Individuation meint die vollständige emotionale Loslösung von der Herkunftsfamilie.",
        "Delegation ist unbewusste Auftragsübertragung der Eltern an Kinder; bezogene Individuation balanciert Bindung und Autonomie.",
        "Delegation ist stets pathologisch und entspricht der Parentifizierung; bezogene Individuation bezeichnet den emotionalen Cut-off bei niedrigem Differenzierungsgrad.",
        "Delegation beschreibt die Weitergabe therapeutischer Verantwortung an das Reflecting Team; bezogene Individuation meint die Auflösung von Subsystemgrenzen.",
        "Delegation und bezogene Individuation wurden von Helm Stierlin in strikter Ablehnung psychoanalytischer Konzepte im Rahmen der Kybernetik 1 entwickelt.",
      ],
      answer: 1,
      explanation:
        "Folie S. 53 beschreibt die Heidelberger Schule (Helm Stierlin, der psychoanalytische und systemische Konzepte im Sinne der Kybernetik 2 integrierte und Systemiker wie Fritz Simon und Gunther Schmidt prägte): Delegation = unbewusste Übertragung von Aufträgen von Eltern auf Kinder (pathologisch bei Widerspruch zu kindlichen Bedürfnissen oder Loyalitätskonflikt); bezogene Individuation = «gesunder» Weg zwischen Bezogenheit (Bindung) und Individuation (Abgrenzung/Autonomie).",
      searchTerms: ["Heidelberger Schule", "Helm Stierlin", "Delegation", "Bezogene Individuation"],
    },
  ];
})();
