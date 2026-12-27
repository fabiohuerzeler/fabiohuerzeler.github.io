/* ============================================================================
 * PS1-3 Humanistische Ansätze — Offizieller Lernziele-Katalog (HUMANdle · ZHAW)
 * Dozentin: Dr. phil. Theresa Tondorf (HS 2026)
 * Struktur: 2 Foliensätze (Hauptskript 73 S. + Zusatzfolien 34 S., ohne Exkurs-
 * Folien) · 4 offizielle Prüfungsblöcke à 15 Fragen (60 MC total) · 20 Lernziele
 * ============================================================================ */
(function () {
  window.PS13_LZ_CATALOG = {
    meta: {
      title: "PS1-3 Lernziele-Trainer (Humanistische Ansätze)",
      subtitle:
        "Systematische Prüfungsvorbereitung über alle 4 offiziellen Prüfungsblöcke (je 15 Fragen = 60 MC in A+, A-, Typ N & Kprim) nach Dr. phil. Theresa Tondorf — inkl. aller 15 Original-Beispielfragen und exaktem Seitensprung auf jede Folie.",
      structureVal: "4 Blöcke · 60 MC",
      structureSub: "20 Lernziele · 2 Skripts (ohne Exkurs)",
      resetConfirmText:
        "Gesamten PS1-3 Lernziele-Fortschritt (HUMANdle) zurücksetzen und von vorne beginnen?",
      sortUnitLabel: "Nach Prüfungsblock (1–4 · je 15 Fragen)",
      sortSkriptLabel: "Nach Foliensatz (Hauptskript & Zusatzfolien)",
      allUnitsLabel: "Alle 4 Prüfungsblöcke",
      allSkriptsLabel: "Alle Foliensätze (2)",
      startBtnFreshLabel: "Ab Block 1 starten",
    },

    skripts: [
      {
        num: 1,
        partNum: null,
        code: "Hauptskript",
        lecturer: "Dr. phil. Theresa Tondorf (Prüfungsstoff ohne Exkurs-Folien)",
        title: "Hauptskript · Humanistische Psychotherapie (S. 1–73)",
        file: "PS1-3_Humanistische Psychotherapie_Tondorf_HS2026.pdf",
        pages: 73,
        block: 1,
      },
      {
        num: 2,
        partNum: null,
        code: "Zusatzfolien",
        lecturer: "Dr. phil. Theresa Tondorf (SAFE-Phasen, Prüfungsinfo & 15 Beispielfragen)",
        title: "Zusatzfolien · Therapiephasen, Zusammenfassung & 15 Beispielfragen (S. 1–34)",
        file: "PS1-3_Humanistische Psychotherapie_Tondorf_HS2026_Zusatzfolien.pdf",
        pages: 34,
        block: 2,
      },
    ],

    units: [
      {
        id: "hu-grundlagen",
        block: 1,
        blockLabel: "Prüfungsblock 1",
        title: "Humanistisches Menschenbild & Grundlagen",
        short: "Block 1 · Menschenbild & Grundlagen",
        skriptNum: 1,
        skriptShort: "Hauptskript S. 3, 13–21 · Zusatz S. 4",
        pageRange: "S. 3, 13–21 & Zus. S. 4",
        examScope: "15 Prüfungsfragen · 5 Lernziele",
        order: 1,
      },
      {
        id: "hu-geschichte-wiss",
        block: 2,
        blockLabel: "Prüfungsblock 2",
        title: "Geschichte & Wissenschaft (Psychotherapieforschung)",
        short: "Block 2 · Geschichte & Wissenschaft",
        skriptNum: 1,
        skriptShort: "Hauptskript S. 24–41",
        pageRange: "S. 24–41",
        examScope: "15 Prüfungsfragen · 5 Lernziele",
        order: 2,
      },
      {
        id: "hu-philosophie",
        block: 3,
        blockLabel: "Prüfungsblock 3",
        title: "Philosophische Wurzeln der Humanistischen Psychotherapie",
        short: "Block 3 · Philosophische Wurzeln",
        skriptNum: 1,
        skriptShort: "Hauptskript S. 16, 42–55",
        pageRange: "S. 16, 42–55",
        examScope: "15 Prüfungsfragen · 5 Lernziele",
        order: 3,
      },
      {
        id: "hu-ansaetze",
        block: 4,
        blockLabel: "Prüfungsblock 4",
        title: "Humanistische Ansätze (7 Verfahren im Überblick & Detail)",
        short: "Block 4 · Humanistische Ansätze",
        skriptNum: 1,
        skriptShort: "Hauptskript S. 22, 56–72",
        pageRange: "S. 22, 56–72",
        examScope: "15 Prüfungsfragen · 5 Lernziele",
        order: 4,
      },
    ],

    goals: [
      /* ==================== BLOCK 1: MENSCHENBILD & GRUNDLAGEN (5 LZ) ==================== */
      {
        id: "hu1-1",
        code: "HU 1.1",
        skriptNum: 1,
        unitId: "hu-grundlagen",
        pageStart: 3,
        pageLabel: "Hauptskript · S. 3 & 18",
        title: "Definition der Humanistischen Ansätze & 5 Postulate des Menschenbilds erläutern",
        detail:
          "Theoretische Heterogenität vs. paradigmatisch-methodische Homogenität sowie die 5 Postulate nach Bugental (1964) / Kriz (2023): holistisch, sozial, selbstreflexiv, selbstbestimmt, sinnorientiert.",
        plannedPhase: "Schritt 2",
      },
      {
        id: "hu1-2",
        code: "HU 1.2",
        skriptNum: 1,
        unitId: "hu-grundlagen",
        pageStart: 13,
        pageLabel: "Hauptskript · S. 13–14 & 19",
        title: "Humanistisch-psychotherapeutische Haltung & Fokus auf das Hier und Jetzt beschreiben",
        detail:
          "Beziehung als zentraler Wirkfaktor (Methoden sekundär), begleitend-nicht-direktive Haltung, Echtheit/Authentizität/Kongruenz, Individuum statt Diagnose, unmittelbares Erleben im Hier & Jetzt.",
        plannedPhase: "Schritt 2",
      },
      {
        id: "hu1-3",
        code: "HU 1.3",
        skriptNum: 1,
        unitId: "hu-grundlagen",
        pageStart: 20,
        pageLabel: "Hauptskript · S. 20 & 60",
        title: "Therapietheorie nach Carl Rogers (1957): 6 Bedingungen & 3 Therapeut:innenvariablen",
        detail:
          "Psychologischer Kontakt, Inkongruenz der Klient:in, Kongruenz, bedingungsfreie positive Beachtung, empathisches Verstehen und Wahrnehmung durch die Klient:in als notwendige & hinreichende Bedingungen.",
        plannedPhase: "Schritt 2",
      },
      {
        id: "hu1-4",
        code: "HU 1.4",
        skriptNum: 1,
        unitId: "hu-grundlagen",
        pageStart: 21,
        pageLabel: "Hauptskript · S. 20–21, 45 & 60",
        title: "Empathisches Verstehen, innerer Bezugsrahmen, subjektives Erleben & VEE anwenden",
        detail:
          "«Als-ob»-Bedingung der Empathie, Mitteilen des Verstehens (verbal/paraverbal/nonverbal), innerer Bezugsrahmen, 4 Aspekte subjektiven Erlebens (Gefühle, Gedanken, Körperempfindungen, Sinneswahrnehmungen) & VEE.",
        plannedPhase: "Schritt 2",
      },
      {
        id: "hu1-5",
        code: "HU 1.5",
        skriptNum: 2,
        unitId: "hu-grundlagen",
        pageStart: 4,
        pageLabel: "Zusatzfolien · S. 4",
        title: "Phasen des humanistischen Therapieprozesses (Anfang, Mitte, Ende) unterscheiden",
        detail:
          "Aufgaben in Anfang (Vertrauen, Setting, Auftrag), Mitte (Beziehung, Erlebens- & Emotionsarbeit, Prozess der Therapeut:in) und Ende (Persönlichkeitsentwicklung, Rückschau, Klient:in bestimmt i. d. R. das Ende).",
        plannedPhase: "Schritt 2",
      },

      /* ==================== BLOCK 2: GESCHICHTE & WISSENSCHAFT (5 LZ) ==================== */
      {
        id: "hu2-1",
        code: "HU 2.1",
        skriptNum: 1,
        unitId: "hu-geschichte-wiss",
        pageStart: 25,
        pageLabel: "Hauptskript · S. 25",
        title: "Die «Dritte Kraft» von Psychoanalyse (1.), Behaviorismus (2.) & Systemik (4.) abgrenzen",
        detail:
          "Kritik an Erster Kraft (Unbewusstes/Defizite/Determinismus) und Zweiter Kraft (Maschine/Reduktionismus) sowie Fokus der Dritten Kraft auf Kreativität, Komplexität, Ressourcen, Entwicklungspotenziale und Salutogenese.",
        plannedPhase: "Schritt 3",
      },
      {
        id: "hu2-2",
        code: "HU 2.2",
        skriptNum: 1,
        unitId: "hu-geschichte-wiss",
        pageStart: 26,
        pageLabel: "Hauptskript · S. 26–29",
        title: "Gesellschaftliche & berufspolitische Entwicklung in den USA, AHP (1963) & Carl Rogers",
        detail:
          "Great Depression bis 1980er, Gründung der AHP (1963: Bühler, Maslow, Rogers, Allport, Bugental, May, Satir), APA-Abteilung gegen Hippie-Anti-Intellektualismus und Rogers’ emanzipatorische Rolle.",
        plannedPhase: "Schritt 3",
      },
      {
        id: "hu2-3",
        code: "HU 2.3",
        skriptNum: 1,
        unitId: "hu-geschichte-wiss",
        pageStart: 30,
        pageLabel: "Hauptskript · S. 30–31",
        title: "Geschichte im deutschsprachigen Raum: Berliner Schule, Vertreibung & Entwicklung ab 1960er",
        detail:
          "Berliner Schule der Gestaltpsychologie (Koffka, Wertheimer, Köhler), NS-Vertreibung (Goldstein, Perls, Bühler), Nachkriegsschweigen sowie akademische/rechtliche Entwicklung in Deutschland und der Schweiz.",
        plannedPhase: "Schritt 3",
      },
      {
        id: "hu2-4",
        code: "HU 2.4",
        skriptNum: 1,
        unitId: "hu-geschichte-wiss",
        pageStart: 33,
        pageLabel: "Hauptskript · S. 33–37",
        title: "Psychotherapieforschung: Störungs-/Therapietheorie, Wirksamkeit, Dodo-Bird & PAP-S",
        detail:
          "Unterschied Störungs- vs. Therapietheorie, Effektstärken d ≈ 0.8, Dodo-Bird-Verdict (Rosenzweig / Luborsky) und zentrale Befunde der ZHAW-Praxisstudie ambulante Psychotherapie Schweiz (PAP-S).",
        plannedPhase: "Schritt 3",
      },
      {
        id: "hu2-5",
        code: "HU 2.5",
        skriptNum: 1,
        unitId: "hu-geschichte-wiss",
        pageStart: 38,
        pageLabel: "Hauptskript · S. 38–41",
        title: "Medizinisches vs. Kontextuelles Metamodell (Wampold), Wirkfaktoren & Elliott-Metaanalyse",
        detail:
          "3 Pfade des Kontextmodells (echte Beziehung, Erwartungen, spezifische Bestandteile), Effektstärken nach Strauss (2019: Zielübereinstimmung, Empathie, Allianz, Wertschätzung) & Wirksamkeit der HPT (Elliott et al.).",
        plannedPhase: "Schritt 3",
      },

      /* ==================== BLOCK 3: PHILOSOPHISCHE WURZELN (5 LZ) ==================== */
      {
        id: "hu3-1",
        code: "HU 3.1",
        skriptNum: 1,
        unitId: "hu-philosophie",
        pageStart: 43,
        pageLabel: "Hauptskript · S. 16 & 43–44",
        title: "Selbstaktualisierungstendenz (Organismische Theorie) & Vertrauen in Potenziale erklären",
        detail:
          "Organismische Aktualisierungstendenz (Selbsterhaltung & Entfaltung unter günstigen Bedingungen, Kartoffel-Metapher), Selbstaktualisierungstendenz und therapeutisches Vertrauen statt vorgegebener Eingriffe.",
        plannedPhase: "Schritt 4",
      },
      {
        id: "hu3-2",
        code: "HU 3.2",
        skriptNum: 1,
        unitId: "hu-philosophie",
        pageStart: 45,
        pageLabel: "Hauptskript · S. 16 & 45–47",
        title: "Phänomenologische Haltung, körperlich Erahntes vs. sprachlich Symbolisiertes & Inkongruenz",
        detail:
          "Subjektive Bedeutungsgebung im Zentrum, Asthma-Studie (Kriz), innerer Bezugsrahmen, kein vorschnelles Urteilen, implizit Erahntes (Felt Sense) vs. explizit Symbolisiertes und Entstehung von Inkongruenz/Symptomen.",
        plannedPhase: "Schritt 4",
      },
      {
        id: "hu3-3",
        code: "HU 3.3",
        skriptNum: 1,
        unitId: "hu-philosophie",
        pageStart: 48,
        pageLabel: "Hauptskript · S. 16 & 48–50",
        title: "Holismus & Gestaltpsychologie: Ganzheitlichkeit, phänomenale Welt & Sinnorientierung",
        detail:
          "«Das Ganze ist etwas anderes als die Summe der Teile» (Ehrenfels, 1890), physische vs. phänomenale Welt (Adelson-Schachbrett-Illusion), Gestaltgesetze und ganzheitlich-sinnorientiertes Therapieverständnis.",
        plannedPhase: "Schritt 4",
      },
      {
        id: "hu3-4",
        code: "HU 3.4",
        skriptNum: 1,
        unitId: "hu-philosophie",
        pageStart: 51,
        pageLabel: "Hauptskript · S. 16 & 51–52",
        title: "Konzept der Begegnung (Dialogphilosophie): Ich–Du, Selbstkonzept & Nachsymbolisierung",
        detail:
          "«Nur am Du kann man zum Ich werden» (Buber/Moreno, 1923), 1.- vs. 2.-Person-Perspektive, gelungene vs. misslungene Symbolisierung in der Entwicklung, Anerkennung des Fremden ohne Verschmelzen & Nachsymbolisierung.",
        plannedPhase: "Schritt 4",
      },
      {
        id: "hu3-5",
        code: "HU 3.5",
        skriptNum: 1,
        unitId: "hu-philosophie",
        pageStart: 53,
        pageLabel: "Hauptskript · S. 16 & 53–55",
        title: "Existenzialismus (Existenzphilosophie): Wahl, Freiheit, Verantwortung & Lebenssinn",
        detail:
          "Kierkegaard, Jaspers, Heidegger, de Beauvoir, Sartre, Camus; selbstverantwortliche Sinnstiftung im Kontext von Vergangenheit/Zukunft/Umständen, «existenzielle Freiheit» (Längle) und Wahl-Beispiel (Thelma / Bugental).",
        plannedPhase: "Schritt 4",
      },

      /* ==================== BLOCK 4: HUMANISTISCHE ANSÄTZE (5 LZ) ==================== */
      {
        id: "hu4-1",
        code: "HU 4.1",
        skriptNum: 1,
        unitId: "hu-ansaetze",
        pageStart: 57,
        pageLabel: "Hauptskript · S. 22 & 57–58",
        title: "Überblick der 7 Humanistischen Ansätze: Begründer, Kernfokus & «Arbeit mit…» zuordnen",
        detail:
          "Sichere Zuordnung von Personzentriert (Beziehung), Focusing (Experiencing), EFT (Emotionen), Gestalt (Anteile), Psychodrama (Aufstellungen/Handeln), Existenzanalyse (existenzielle Ebene) & Körperpsychotherapie (Körper).",
        plannedPhase: "Schritt 5",
      },
      {
        id: "hu4-2",
        code: "HU 4.2",
        skriptNum: 1,
        unitId: "hu-ansaetze",
        pageStart: 59,
        pageLabel: "Hauptskript · S. 59–62",
        title: "Personzentrierte Psychotherapie (Rogers) & Gestalttherapie (Perls / Goodman) vertiefen",
        detail:
          "Rogers (Entwicklung, Menschenbild, 3 Erklärungsmechanismen: Verstehen/Anerkennen/Begegnen) sowie Fritz (Westküste) vs. Laura Perls (Ostküste), Goodman, Gewahrsein im Hier & Jetzt, «support and confront» & Stuhlarbeit.",
        plannedPhase: "Schritt 5",
      },
      {
        id: "hu4-3",
        code: "HU 4.3",
        skriptNum: 1,
        unitId: "hu-ansaetze",
        pageStart: 63,
        pageLabel: "Hauptskript · S. 63–66",
        title: "Psychodrama (Moreno) & Körperpsychotherapie (Reich) in Theorie, Ablauf & Techniken kennen",
        detail:
          "Moreno (Handeln, Lösungsorientierung, Protagonist:in führt — nicht Hellinger!, Soziometrie, Spiegeln/Doppeln/Rollentausch, 3 Phasen) sowie Wilhelm Reich (Vegetotherapie), Körperübungen mit/ohne Berührung & Erdung.",
        plannedPhase: "Schritt 5",
      },
      {
        id: "hu4-4",
        code: "HU 4.4",
        skriptNum: 1,
        unitId: "hu-ansaetze",
        pageStart: 67,
        pageLabel: "Hauptskript · S. 67–68",
        title: "Existenzanalyse & Logotherapie (Frankl & Längle): Sinnwege, 4 Grundmotivationen & Methoden",
        detail:
          "Frankls noogene Neurose, existenzielles Vakuum, 3 Wege zum Sinn, Dereflexion & paradoxe Intention sowie Alfred Längles Personale Existenzanalyse (PEA) mit den 4 Grundmotivationen und innerer Zustimmung.",
        plannedPhase: "Schritt 5",
      },
      {
        id: "hu4-5",
        code: "HU 4.5",
        skriptNum: 1,
        unitId: "hu-ansaetze",
        pageStart: 69,
        pageLabel: "Hauptskript · S. 69–72",
        title: "Emotionsfokussierte Psychotherapie (EFT) & Focusing (Gendlin) fachlich sicher abgrenzen",
        detail:
          "EFT (Rice, Elliott, van Balen, Greenberg, Johnson; primäre vs. sekundäre Emotionen, emotionale Schemata, Marker-geleitete Arbeit) und Focusing nach Gendlin (Experiencing, Felt Sense, Felt Shift, 6 Schritte).",
        plannedPhase: "Schritt 5",
      },
    ],
  };
})();
