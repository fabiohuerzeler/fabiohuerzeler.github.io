/* ============================================================================
 * KP1 Lernziele · Block 2 (Skript 3: Affektive, Angst-, Zwangs- & Somatoforme Störungen)
 * 36 Prüfungsfragen (Typ A, Kprim & Dropdown/Zuordnung) · 100 % folienbasiert
 * Quellen: Skript 3 (KP1_Vorlesungstermin3.pdf, S. 16–86) & Skript 6 (Q&A S. 10, 12, 13, 22)
 * Offizieller Prüfungsrahmen (Reflexion Lernziele Block 2):
 *   - Affektiv: F30–F33 voll · F34.0/F34.1 nur klinisches Erscheinungsbild
 *   - Angst/Zwang: F40.0–.2, F41.0–.1, F42.0–.2 voll
 *   - Somatoform: F45.0, F45.2–.4 nur klinisches Erscheinungsbild
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B2 = [
    // =========================================================================
    // AFFEKTIVE STÖRUNGEN — LZ 2.1: ALLGEMEINES & VERLAUFSTYPEN (S. 16–24)
    // =========================================================================
    {
      id: "lz2-q01",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19 (+ Skript 6 · S. 10)",
      type: "match",
      prompt:
        "Ordnen Sie jedes der vier im Skript definierten affektiven Störungsbilder seinem charakteristischen klinischen Erscheinungsbild zu.",
      pairs: [
        {
          left: "Heterogenes Bild mit gedrückter Stimmung, Hemmung von Denken und Antrieb sowie körperlich-vegetativen Störungen.",
          right: "Depression (F32 / F33)",
        },
        {
          left: "Euphorische oder gereizte Stimmungslage, Enthemmung, Selbstüberschätzung und Ideenflucht.",
          right: "Manie (F30)",
        },
        {
          left: "Chronische, über mindestens zwei Jahre andauernde depressive Verstimmung mit vergleichsweise geringer Ausprägung.",
          right: "Dysthymie (F34.1)",
        },
        {
          left: "Andauernde Stimmungsinstabilität mit zahlreichen Perioden depressiver und leicht gehobener Stimmung unterhalb der F31/F33-Schwelle.",
          right: "Zyklothymie (F34.0)",
        },
      ],
      explanation:
        "Skript 3 (S. 19) und das Prüfungsbeispiel in Skript 6 (S. 10) grenzen Depression, Manie, Dysthymie und Zyklothymie über ihr klinisches Erscheinungsbild ab. Für F34.0 und F34.1 ist ausdrücklich nur das Erscheinungsbild prüfungsrelevant.",
      searchTerms: ["Definition der affektiven Störungen", "Dysthymia", "Zyklothymia", "Ideenflucht"],
    },
    {
      id: "lz2-q02",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19 (+ Skript 6 · S. 10)",
      type: "single",
      prompt:
        "Welche klinische Beschreibung trifft gemäss Skript 3 und Skript 6 präzise auf das Erscheinungsbild der Zyklothymie (F34.0) zu?",
      options: [
        "Einmalige schwere depressive Episode mit psychotischen Symptomen und ausgeprägter Denkhemmung.",
        "Über mindestens zwei Jahre anhaltende rein depressive Verstimmung ohne jede gehobene Phase.",
        "Wiederholte ausgeprägte manische Episoden mit zwingender stationärer Behandlungsnotwendigkeit.",
        "Anhaltende Stimmungsinstabilität mit depressiven und hypomanen Phasen unterhalb von F31/F33.",
        "Kurzzeitige reaktive Stimmungsschwankungen über wenige Tage unmittelbar nach einem Verlust.",
      ],
      answer: 3,
      explanation:
        "Skript 6 (S. 10) und Skript 3 (S. 19) definieren F34.0 Zyklothymia als andauernde Instabilität der Stimmung mit zahlreichen Perioden depressiver Verstimmungen und Hypomanien, die nicht schwer oder lang genug für F31 oder F33 sind.",
      searchTerms: ["Zyklothymia", "F34.0", "Instabilität der Stimmung", "Hypomanien"],
    },
    {
      id: "lz2-q03",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 17–19 (+ Skript 6 · S. 12)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Einordnung affektiver Störungen im ICD-10 (Skript 3 & Skript 6):",
      statements: [
        {
          text: "Die unipolare Depression wird im ICD-10 unter F32 (einzelne Episode) und F33 (rezidivierend) abgebildet, während F31 die bipolare Störung umfasst.",
          correct: true,
          reason: "Korrekt (Skript 6, S. 12 & Skript 3, S. 39): F32/F33 bilden unipolare Depressionen ab, F31 ist das bipolare Gegenstück.",
        },
        {
          text: "Bei der Dysthymie (F34.1) wechseln sich regelhaft ausgeprägte manische Episoden mit kurzen Phasen tiefer Depression ab.",
          correct: false,
          reason: "Falsch (Skript 3, S. 19): Dysthymie bezeichnet eine chronische (mind. 2 Jahre), gering ausgeprägte depressive Verstimmung ohne Manien.",
        },
        {
          text: "Eine krankhafte Veränderung der Stimmung bildet das gemeinsame Grundmerkmal der gesamten Gruppe affektiver Störungen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 19): Affektive Störungen sind definiert durch eine krankhafte Veränderung der Stimmung.",
        },
        {
          text: "Für die Prüfungsabgrenzung im KP1-Modul müssen bei Zyklothymie (F34.0) und Dysthymie (F34.1) sämtliche ICD-10-Diagnosekriterien auswendig gekonnt werden.",
          correct: false,
          reason: "Falsch (Reflexion Lernziele Block 2 & Skript 6, S. 10): Für F34.0 und F34.1 ist ausdrücklich nur das klinische Erscheinungsbild, nicht die genauen Diagnosekriterien, prüfungsrelevant.",
        },
      ],
      explanation:
        "Die Kombination aus Skript 3 (S. 19) und den Klärungen in Skript 6 (S. 10 & 12) trennt sauber zwischen F30–F33 (volle Kriterien) und F34.0/F34.1 (nur Erscheinungsbild).",
      searchTerms: ["F32", "F33", "F31", "Dysthymia", "Zyklothymia"],
    },
    {
      id: "lz2-q04",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 17,
      pageLabel: "Skript 3 · S. 17–19",
      type: "single",
      prompt:
        "Im Einstiegsbeispiel aus Skript 3 (S. 17–18) zeigt eine Person gehobene/gereizte Stimmung, Antriebssteigerung, beschleunigtes Denken und Selbstüberschätzung. Welchem Syndrombild entspricht diese Konstellation?",
      options: [
        "Einer anhaltenden Dysthymie mit chronisch gedrückter Stimmung und geringer Ausprägung.",
        "Einer manischen Episode mit Stimmungshebung, Enthemmung, Ideenflucht und Selbstüberschätzung.",
        "Einer schweren depressiven Episode mit Denkhemmung, Antriebshemmung und Schlafstörungen.",
        "Einer somatoformen autonomen Funktionsstörung mit rein vegetativen Herz-Kreislauf-Beschwerden.",
        "Einer sozialen Phobie mit Erwartungsangst vor Bewertung und ausgeprägtem Vermeidungsverhalten.",
      ],
      answer: 1,
      explanation:
        "Im Fallbeispiel «John» (Skript 3, S. 17–19) repräsentieren gehobene/gereizte Stimmung, Antriebssteigerung, beschleunigtes Denken/Ideenflucht und Selbstüberschätzung das klassische manische Bild (im Kontrast zum depressiven Bild bei «Alison»).",
      searchTerms: ["Antriebssteigerung", "Selbstüberschätzung", "Ideenflucht", "Manie"],
    },

    // =========================================================================
    // AFFEKTIVE STÖRUNGEN — LZ 2.2: UNIPOLARE DEPRESSION (S. 25–36)
    // =========================================================================
    {
      id: "lz2-q05",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 26,
      pageLabel: "Skript 3 · S. 26",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zur unipolaren Depression stimmt mit den Angaben in Skript 3 (S. 26) überein?",
      options: [
        "Lebenszeitprävalenz 1–2 %, Männer doppelt so häufig betroffen, Behandlungsquote etwa 90 %.",
        "Lebenszeitprävalenz 3–6 %, gleiches Geschlechterverhältnis, Suizidversuchsrate unter 5 %.",
        "Lebenszeitprävalenz 10–20 %, Frauen doppelt so häufig betroffen, Behandlungsquote rund 50 %.",
        "Lebenszeitprävalenz 25–35 %, keine Geschlechtsunterschiede, Behandlungsquote rund 15 %.",
        "Lebenszeitprävalenz 5–8 %, Männer etwas häufiger betroffen, Suizidrisiko entspricht der Norm.",
      ],
      answer: 2,
      explanation:
        "Skript 3 (S. 26) nennt eine Lebenszeitprävalenz von 10–20 % (Männer 8–12 %, Frauen 10–25 %; Frauen doppelt so häufig betroffen), ein stark erhöhtes Suizidrisiko (10–15 %; 20–60 % unternehmen einen Suizidversuch) und eine Behandlungsquote von 50 %.",
      searchTerms: ["Lebenszeit-Prävalenzraten", "Behandlungsquote", "Suizidrisiko", "Frauen"],
    },
    {
      id: "lz2-q06",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 30,
      pageLabel: "Skript 3 · S. 30",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den Neuerungen bei depressiven Störungen in der ICD-11 gegenüber der ICD-10 (Skript 3, S. 30):",
      statements: [
        {
          text: "In der ICD-11 entfällt die klassische Unterscheidung zwischen Haupt- und Zusatzkriterien; stattdessen werden Symptome in 3 Cluster gegliedert.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 30): Keine Unterscheidung mehr in Haupt- und Zusatzkriterien, stattdessen Einteilung in 3 Cluster.",
        },
        {
          text: "Zur Bestimmung des Schweregrads werden in der ICD-11 weiterhin nur die gezählten Einzelsymptome nach einem fixen Summenscore addiert.",
          correct: false,
          reason: "Falsch (Skript 3, S. 30): Symptome werden nicht mehr bloss gezählt; Anzahl und Schwere der Symptome werden gemeinsam mit der Funktionsbeeinträchtigung berücksichtigt.",
        },
        {
          text: "Über sogenannte Specifier lassen sich für alle affektiven Störungen klinische Zusatzmerkmale wie «mit ausgeprägten Angstsymptomen» kodieren.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 30): Specifier (z. B. mit ausgeprägten Angstsymptomen) ergänzen die Kodierung aller affektiven Störungen.",
        },
        {
          text: "In der ICD-11 darf eine depressive Episode nur noch vergeben werden, wenn alle drei Symptomcluster gleichzeitig vollständig erfüllt sind.",
          correct: false,
          reason: "Falsch (Skript 3, S. 30): Eine solche Vollständigkeitsregel aller drei Cluster existiert nicht; entscheidend ist die Gesamtschau aus Symptomzahl, Schwere und Beeinträchtigung.",
        },
      ],
      explanation:
        "Die ICD-11 flexibilisiert die Depressionsdiagnostik (Wegfall Haupt-/Zusatzkriterien, 3 Cluster, Einbezug der Funktionsbeeinträchtigung und klinische Specifier; Skript 3, S. 30).",
      searchTerms: ["3 Cluster", "Haupt- und Zusatzkriterien", "Specifiern", "Funktionsbeeinträchtigung"],
    },
    {
      id: "lz2-q07",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 30,
      pageLabel: "Skript 3 · S. 30",
      type: "single",
      prompt:
        "Wodurch unterscheidet sich die Schweregradbestimmung einer depressiven Episode in der ICD-11 grundlegend von der Logik in der ICD-10 (Skript 3, S. 30)?",
      options: [
        "Symptome werden nicht mehr bloss gezählt; Anzahl, Schwere und Funktionsbeeinträchtigung zählen.",
        "Der Schweregrad wird neu primär über die Dauer der Episode in vollen Monaten festgelegt.",
        "Eine schwere Episode darf in der ICD-11 nur noch bei zusätzlichen psychotischen Symptomen kodiert werden.",
        "Die Unterscheidung zwischen leichter, mittelgradiger und schwerer Depression wurde ganz abgeschafft.",
        "Der Schweregrad richtet sich in der ICD-11 primär nach der Anzahl früherer stationärer Aufenthalte.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 30) hebt hervor: Für den Schweregrad werden Symptome in der ICD-11 nicht mehr einfach abgezählt, sondern Anzahl und Schwere der Symptome gemeinsam mit der resultierenden Funktionsbeeinträchtigung bewertet.",
      searchTerms: ["Schweregrad", "nicht mehr gezählt", "Funktionsbeeinträchtigung", "ICD-11"],
    },
    {
      id: "lz2-q08",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 31,
      pageLabel: "Skript 3 · S. 31",
      type: "match",
      prompt:
        "Ordnen Sie jede klinische Konstellation der jeweils vorrangigen Differenzialdiagnose zur unipolaren Depression (Skript 3, S. 31) zu.",
      pairs: [
        {
          left: "Depressives Bild mit zusätzlichen Wahnideen oder Halluzinationen.",
          right: "Schizoaffektive Störung / schizophrene Psychose",
        },
        {
          left: "Primär körperlich geäusserte Beschwerden ohne vordergründige Klage über Traurigkeit.",
          right: "Somatoforme Störungen / Hypochondrie / Neurasthenie",
        },
        {
          left: "Depressive Symptomatik nach einer oder mehreren früheren manischen bzw. hypomanen Episoden.",
          right: "Bipolare Störung",
        },
        {
          left: "Depressive Verstimmung als indirekte Folge einer körperlichen Erkrankung oder Substanzeinnahme.",
          right: "Organisches / substanzinduziertes depressives Syndrom",
        },
        {
          left: "Depressive Reaktion im unmittelbaren Kontext belastender Lebensereignisse, Traumata oder Verluste.",
          right: "Anpassungsstörung / PTBS / Trauerreaktion",
        },
      ],
      explanation:
        "Alle fünf differenzialdiagnostischen Konstellationen entsprechen direkt der Übersicht auf Skript 3, S. 31.",
      searchTerms: ["Differenzialdiagnostische Abgrenzung", "Neurasthenie", "schizoaffektive", "Trauerreaktionen"],
    },
    {
      id: "lz2-q09",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 31,
      pageLabel: "Skript 3 · S. 31–32",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Differenzialdiagnose und Komorbiditäten depressiver Störungen (Skript 3, S. 31–32):",
      statements: [
        {
          text: "Rund 75 % der Patientinnen und Patienten mit einer depressiven Erkrankung weisen mindestens eine weitere psychische Störung auf.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 32): Etwa 75 % zeigen mindestens eine komorbide psychische Störung (v. a. Angst-, somatoforme, Essstörungen, Alkoholabusus/-abhängigkeit).",
        },
        {
          text: "Klassifikatorisch zentrale Depressionssymptome stehen im subjektiven Erleben der Betroffenen im Vordergrund, Schlafstörungen dagegen kaum.",
          correct: false,
          reason: "Falsch (Skript 3, S. 31): Klassifikatorisch zentrale Symptome müssen für Betroffene nicht vordergründig sein — zentral können subjektiv z. B. Schlafstörungen oder körperliche Beschwerden sein.",
        },
        {
          text: "Bei einer sich primär körperlich äussernden Depression müssen dennoch depressive Stimmung, Interesse-/Freudlosigkeit und/oder Antriebsstörung vorliegen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 31): Genau dieses Abgrenzungskriterium gegen reine somatoforme Störungen wird auf der Folie hervorgehoben.",
        },
        {
          text: "Zu den typischen Komorbiditäten depressiver Störungen zählen Angststörungen, somatoforme Störungen, Essstörungen sowie Alkoholabusus/-abhängigkeit.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 32): Alle vier Störungsgruppen sind explizit nach Falkai et al. (2020) aufgeführt.",
        },
      ],
      explanation:
        "Hohe Komorbidität (~75 %) und häufig somatisch bzw. über Schlafstörungen getarnte Präsentationen sind klinisch zentrale Prüfpunkte der Depression (Skript 3, S. 31–32).",
      searchTerms: ["75 %", "Komorbiditäten bei depressiven Störungen", "Schlafstörungen", "vordergründig"],
    },
    {
      id: "lz2-q10",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 35,
      pageLabel: "Skript 3 · S. 35",
      type: "single",
      prompt:
        "Welche Verteilung beschreibt den Langzeitverlauf depressiver Episoden gemäss Skript 3 (S. 35, Möller et al., 2017) korrekt?",
      options: [
        "Rund 75 % verlaufen einmalig einphasig, 25 % rezidivierend und unter 5 % entwickeln einen chronischen Verlauf.",
        "Rund 50 % verlaufen einphasig, 50 % rezidivierend und etwa 5–10 % nehmen einen chronischen Krankheitsverlauf.",
        "Nur 25 % verlaufen einphasig, 75 % verlaufen rezidivierend und 15–30 % zeigen einen chronischen Verlauf.",
        "Etwa 40 % verlaufen einphasig, 40 % gehen in eine bipolare Störung über und 20 % verlaufen chronisch.",
        "Rund 10 % verlaufen einphasig, 30 % verlaufen rezidivierend und 60 % bleiben lebenslang voll chronisch.",
      ],
      answer: 2,
      explanation:
        "Skript 3 (S. 35) hält drei zentrale Verlaufskennzahlen fest: Nur 25 % verlaufen einphasig, 75 % verlaufen rezidivierend und bei 15–30 % tritt ein chronischer Verlauf auf.",
      searchTerms: ["Verlauf depressiver Episoden", "einphasig", "rezidivierend", "15-30%"],
    },
    {
      id: "lz2-q11",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 26,
      pageLabel: "Skript 3 · S. 26, 32 & 35",
      type: "match",
      prompt:
        "Ordnen Sie jeder epidemiologischen oder Verlaufskennzahl der unipolaren Depression die jeweils zutreffende Grössenordnung aus Skript 3 zu.",
      pairs: [
        {
          left: "Lebenszeitprävalenz unipolarer Depressionen insgesamt",
          right: "10–20 % (Frauen 2× häufiger)",
        },
        {
          left: "Anteil Betroffener mit mindestens einer komorbiden psychischen Störung",
          right: "ca. 75 %",
        },
        {
          left: "Anteil der Erkrankten, die eine professionelle Behandlung erhalten (Behandlungsquote)",
          right: "ca. 50 %",
        },
        {
          left: "Anteil der Depressionen, die lediglich einphasig (ohne Rückfall) verlaufen",
          right: "nur ca. 25 %",
        },
        {
          left: "Anteil Betroffener mit chronischem Verlauf der Depression",
          right: "15–30 %",
        },
      ],
      explanation:
        "Diese fünf Kernwerte aus Skript 3 (S. 26, 32, 35) fassen Prävalenz, Versorgungslücke, Komorbidität und Rückfallneigung der unipolaren Depression zusammen.",
      searchTerms: ["Behandlungsquote", "Lebenszeit", "einphasig", "Chronischer Verlauf"],
    },

    // =========================================================================
    // AFFEKTIVE STÖRUNGEN — LZ 2.3: BIPOLARE STÖRUNGEN (S. 37–45)
    // =========================================================================
    {
      id: "lz2-q12",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 38,
      pageLabel: "Skript 3 · S. 37–38",
      type: "match",
      prompt:
        "Vergleichen Sie Manie und Hypomanie gemäss Skript 3 (S. 37–38). Ordnen Sie jedes Merkmal korrekt zu.",
      pairs: [
        {
          left: "Mindestdauer ≥ 4 aufeinanderfolgende Tage; abgeschwächte Intensität bei gleicher Symptomqualität.",
          right: "Hypomanie",
        },
        {
          left: "Mindestdauer ≥ 1 Woche; deutlich abnorme gehobene, expansive oder gereizte Stimmung.",
          right: "Manie",
        },
        {
          left: "Psychotische Symptome können begleitend auftreten (Kodierung F30.2 möglich).",
          right: "Manie",
        },
        {
          left: "Keine psychotischen Merkmale, oft keine Hospitalisierung nötig; Produktivität teils subjektiv gesteigert.",
          right: "Hypomanie",
        },
      ],
      explanation:
        "Skript 3 (S. 37–38) unterscheidet Hypomanie und Manie klar über Mindestdauer (≥ 4 Tage vs. ≥ 1 Woche), Psychosefreiheit, Hospitalisierungsbedarf und Funktionsniveau.",
      searchTerms: ["Hypomanie", "Manie", "4 aufeinanderfolgende Tage", "Funktionsniveau"],
    },
    {
      id: "lz2-q13",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 39,
      pageLabel: "Skript 3 · S. 39",
      type: "single",
      prompt:
        "Wann wird in der ICD-10 die Diagnose einer bipolaren affektiven Störung (F31) vergeben und wie wird eine erstmalige Manie ohne Vorgeschichte kodiert (Skript 3, S. 39)?",
      options: [
        "Erst ab drei getrennten manischen Episoden; eine einzelne Manie wird unter F34.0 kodiert.",
        "Bereits bei einer einzelnen manischen Episode ohne jede weitere Episode wird direkt F31 vergeben.",
        "Bei zwei ausschliesslich depressiven Episoden innerhalb eines Jahres wird bereits F31 kodiert.",
        "Mindestens zwei Episoden (eine manisch/hypoman/gemischt) für F31; eine erste Manie ist F30.",
        "Nur wenn Manie und Depression unmittelbar ohne symptomfreies Intervall ineinander übergehen.",
      ],
      answer: 3,
      explanation:
        "Nach Skript 3 (S. 39) erfordert F31 in der ICD-10 mindestens zwei affektive Episoden, davon mind. eine manisch, hypomanisch oder gemischt. Eine erste Manie ohne frühere Episode wird zunächst als F30 kodiert; retrospektive frühere Depressionen überführen sie jedoch direkt in F31.",
      searchTerms: ["F30", "F31", "mindestens zwei affektive Episoden", "Retrospektiv"],
    },
    {
      id: "lz2-q14",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 41,
      pageLabel: "Skript 3 · S. 41",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den Neuerungen bei bipolaren Störungen in der ICD-11 (Skript 3, S. 41):",
      statements: [
        {
          text: "Für die Diagnose einer bipolaren Störung reicht in der ICD-11 neu eine einzelne manische oder gemischte Episode aus, weshalb die eigenständige Manie-Kategorie entfällt.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): Eine einzelne manische oder gemischte Episode genügt neu für eine bipolare Störung; die eigenständige Manie entfällt.",
        },
        {
          text: "Die Kriterien der manischen Episode sind in der ICD-11 strenger: Neben euphorischer, gereizter oder expansiver Stimmung muss erhöhte Energie als zweites Hauptkriterium vorliegen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): Erhöhte Energie ist neu zwingendes zweites Hauptkriterium.",
        },
        {
          text: "Die Bipolare Störung Typ II ist in der ICD-11 erstmals ausdrücklich als eigene Kategorie enthalten.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): «Neu enthalten: Bipolare Störung Typ II».",
        },
        {
          text: "Nachkommastellen hinter dem Punkt wurden in der ICD-11 gestrichen, sodass Schweregrade und psychotische Symptome nicht mehr kodiert werden können.",
          correct: false,
          reason: "Falsch (Skript 3, S. 41): Im Gegenteil — Erweiterungen hinter dem Punkt kodieren explizit Schweregrad und weitere Symptomspezifikationen (z. B. mit psychotischen Symptomen).",
        },
      ],
      explanation:
        "Skript 3 (S. 41) fasst die vier Kernänderungen zusammen: Einzelne Manie genügt, strengere Manie-Kriterien (Energie), neu Bipolar Typ II sowie detaillierte Nachkomma-Spezifikationen.",
      searchTerms: ["erhöhte Energie", "Typ II", "einzelnen manischen", "eigenständige diagnostische Kategorie"],
    },
    {
      id: "lz2-q15",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 42,
      pageLabel: "Skript 3 · S. 42",
      type: "single",
      prompt:
        "Welche Angaben zu Ersterkrankungsalter, Diagnosezeitpunkt, Prävalenz und Geschlechterverteilung bipolarer Erkrankungen nennt Skript 3 (S. 42)?",
      options: [
        "Beginn meist 17–25 J., Diagnose oft 5–10 J. später, Prävalenz 3–6 %, keine Geschlechtsunterschiede.",
        "Beginn meist 35–45 J., Diagnose meist sofort im 1. Jahr, Prävalenz 10–20 %, Frauen 2× häufiger.",
        "Beginn meist vor dem 10. LJ, Diagnose nach 1–2 Jahren, Prävalenz 0,5–1 %, Männer 3× häufiger.",
        "Beginn meist nach dem 50. LJ, Diagnose nach 2–3 Jahren, Prävalenz 8–12 %, Frauen deutlich häufiger.",
        "Beginn meist 12–16 J., Diagnose nach 15–20 Jahren, Prävalenz unter 0,5 %, Männer leicht häufiger.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 42): Typisches Ersterkrankungsalter 17–25 Jahre, Diagnose typischerweise 5–10 Jahre nach Onset (Beurteilung im Verlauf nötig), Lebenszeitprävalenz 3–6 % und keine Geschlechterunterschiede.",
      searchTerms: ["17-25", "5-10 Jahre", "3-6%", "Keine Geschlechterunterschiede"],
    },
    {
      id: "lz2-q16",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 43,
      pageLabel: "Skript 3 · S. 42–45",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Komorbiditäten und klinischem Verlauf bipolarer Erkrankungen (Skript 3, S. 42–45):",
      statements: [
        {
          text: "Zu den im Skript genannten häufigen Komorbiditäten bipolarer Störungen gehören Angststörungen, Persönlichkeitsstörungen, ADHS und Alkohol-/Drogenabusus.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 43): Exakt diese vier komorbiden Bereiche sind auf Folie 43 aufgeführt.",
        },
        {
          text: "Im Langzeitverlauf sind Betroffene etwa 50 % der Zeit symptomatisch, wobei manische Phasen zeitlich deutlich überwiegen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 45): Betroffene sind zwar ca. 50 % der Zeit symptomatisch, aber depressive Phasen überwiegen deutlich.",
        },
        {
          text: "Das Suizidrisiko ist bei bipolaren Störungen hoch: 25–50 % der Betroffenen unternehmen im Lebensverlauf einen Suizidversuch.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 45): 25–50 % aller Patientinnen und Patienten unternehmen im Lebensverlauf einen Suizidversuch.",
        },
        {
          text: "Weil die erste Episode oft depressiv ist und der Verlauf beobachtet werden muss, vergehen bis zur bipolaren Diagnose häufig 5–10 Jahre.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 42): Diagnoseverzögerung von typischerweise 5–10 Jahren nach Onset wegen Beurteilung im Verlauf.",
        },
      ],
      explanation:
        "Die Kombination aus häufigen Komorbiditäten (inkl. ADHS & Substanzabusus), überwiegender depressiver Symptomzeit (~50 % symptomatisch) und hohem Suizidrisiko prägt die klinische Realität bipolarer Störungen.",
      searchTerms: ["ADHS", "50% der Zeit symptomatisch", "depressive Phasen überwiegen", "25-50%"],
    },
    {
      id: "lz2-q17",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 45,
      pageLabel: "Skript 3 · S. 45",
      type: "single",
      prompt:
        "Welche Kombination beschreibt den Langzeitverlauf bipolarer Erkrankungen gemäss Skript 3 (S. 45) zutreffend?",
      options: [
        "Geringes Rezidivrisiko, meist unter 10 % der Zeit symptomatisch, Suizidrisiko kaum erhöht.",
        "Hohes lebenslanges Rezidivrisiko, etwa 50 % symptomatisch mit dominierenden manischen Phasen.",
        "Nach einer ersten manischen Episode heilen etwa 75 % dauerhaft ohne weitere affektive Phasen aus.",
        "Etwa 80 % der Zeit symptomfrei, ausgeglichenes Verhältnis von Manie und Depression, 5 % Suizidversuche.",
        "Hohes Rezidivrisiko, rund 50 % symptomatisch mit mehr Depressionen, 25–50 % Suizidversuche.",
      ],
      answer: 4,
      explanation:
        "Skript 3 (S. 45) nennt drei Kernaussagen zum Verlauf: hohes lebenslanges Rezidivrisiko, etwa 50 % der Zeit symptomatisch (depressive Phasen überwiegen) sowie hohes Suizidrisiko (25–50 % mit Suizidversuch im Lebensverlauf).",
      searchTerms: ["Rezidivrisiko", "depressive Phasen überwiegen", "25-50%", "Verlauf"],
    },

    // =========================================================================
    // ANGSTSTÖRUNGEN — LZ 2.4 (S. 46–65 + SKRIPT 6 S. 22)
    // =========================================================================
    {
      id: "lz2-q18",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 49,
      pageLabel: "Skript 3 · S. 49–50",
      type: "match",
      prompt:
        "Ordnen Sie jede Beschreibung der passenden Angstform bzw. Angststörungsgruppe nach Skript 3 (S. 49–50) zu.",
      pairs: [
        {
          left: "Zeitlich relativ stabiles Persönlichkeitsmerkmal ohne zwingende klinische Beeinträchtigung.",
          right: "Dispositionelle Ängstlichkeit",
        },
        {
          left: "In Häufigkeit, Intensität oder Dauer unangemessene Angst mit Vermeidung und bedeutsamem Leiden.",
          right: "Pathologische Angst",
        },
        {
          left: "Spontane (objekt-/situationsunabhängige) Angst, die anfallsartig auftritt.",
          right: "Panikstörung (F41.0)",
        },
        {
          left: "Spontane (objekt-/situationsunabhängige) Angst, die durchgehend anhält.",
          right: "Generalisierte Angststörung (F41.1)",
        },
        {
          left: "Objekt- oder situationsgebundene Angst (z. B. bestimmte Orte, Tiere, soziale Bewertung).",
          right: "Phobische Störungen (F40)",
        },
      ],
      explanation:
        "Skript 3 (S. 49–50) trennt Primäremotion, dispositionelle Ängstlichkeit und pathologische Angst und gliedert Angststörungen systematisch in spontane (anfallsartig F41.0 vs. durchgehend F41.1) sowie objekt-/situationsgebundene Angst (F40).",
      searchTerms: ["Formen der Angst", "Dispositionelle Ängstlichkeit", "Spontane", "situationsgebundene"],
    },
    {
      id: "lz2-q19",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 55,
      pageLabel: "Skript 3 · S. 55–58",
      type: "single",
      prompt:
        "Welcher klinische Unterschied trennt eine Panikstörung (F41.0) am klarsten von einer generalisierten Angststörung (F41.1) gemäss Skript 3 (S. 55–58)?",
      options: [
        "Panikstörungen sind streng an bestimmte Tiere gebunden, während GAS nur im Beruf auftritt.",
        "F41.0 zeigt abgrenzbare, unerwartete Attacken; F41.1 anhaltende, frei flottierende Sorgen.",
        "Bei F41.1 treten rein psychische Sorgen auf, körperliche Anspannung oder Unruhe fehlen.",
        "F41.0 dauert pro Episode mindestens mehrere Wochen, während F41.1 nach 10 Minuten abklingt.",
        "F41.0 tritt selten zusammen mit Agoraphobie auf, F41.1 dagegen typischerweise gemeinsam.",
      ],
      answer: 1,
      explanation:
        "Nach Skript 3 (S. 56 & 58) kennzeichnen wiederholte, abgrenzbare, unerwartete Panikattacken mit rascher Erwartungsangst die Panikstörung (häufig mit Agoraphobie), während die GAS durch generalisierte, lang anhaltende, frei flottierende Angst, motorische Spannung und vegetative Übererregbarkeit geprägt ist.",
      searchTerms: ["Panikstörung", "frei flottierend", "Erwartungsangst", "motorische Spannung"],
    },
    {
      id: "lz2-q20",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 53,
      pageLabel: "Skript 3 · S. 53 (+ Skript 6 · S. 22)",
      type: "single",
      prompt:
        "Ein 28-jähriger Softwareentwickler erlebt seit 3 Jahren in Team-Meetings starkes Herzklopfen, Schwitzen, Erröten und Händezittern aus Angst, sich zu blamieren. Er meldet sich vor Meetings krank und meidet Firmenfeste, fühlt sich bei seinem engsten Freund und der Familie jedoch wohl. Welche Diagnose trifft am ehesten zu?",
      options: [
        "F40.0 Agoraphobie mit ausgeprägter Angst vor öffentlichen Plätzen und Verkehrsmitteln.",
        "F40.2 Spezifische (isolierte) Phobie bezogen auf geschlossene Räume am Arbeitsplatz.",
        "F40.1 Soziale Phobie mit Furcht vor Bewertung, Erröten/Zittern und sozialer Vermeidung.",
        "F41.0 Panikstörung mit rein situationsunabhängigen, völlig unerwarteten Panikattacken.",
        "F41.1 Generalisierte Angststörung mit frei flottierenden Alltagssorgen in allen Bereichen.",
      ],
      answer: 2,
      explanation:
        "Dies entspricht dem Original-Prüfungsbeispiel in Skript 6 (S. 22, Herr M., 28 J.): Kernangst vor Blamage/Bewertung in sozialen Situationen (Meetings, Firmenfeste), typische Symptome (Erröten, Zittern) und Beschwerdefreiheit im vertrauten Kreis sprechen eindeutig für F40.1 Soziale Phobie.",
      searchTerms: ["Soziale Phobie", "F40.1", "blamieren", "Beispielfrage"],
    },
    {
      id: "lz2-q21",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 59,
      pageLabel: "Skript 3 · S. 59–60",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum Wandel der Angststörungen beim Übergang von ICD-10 zu ICD-11 (Skript 3, S. 59–60):",
      statements: [
        {
          text: "Die frühere Trennung zwischen phobischen Störungen (F40) und anderen Angststörungen (F41) wird in der ICD-11 aufgehoben.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 59): Alle primär durch Angst oder Furcht charakterisierten Störungen liegen gemeinsam im Kapitel der Angst- und furchtbezogenen Störungen.",
        },
        {
          text: "Durch die Auflösung der Kindheitskategorie («lifetime axis») können Trennungsangststörung und selektiver Mutismus neu auch im Erwachsenenalter diagnostiziert werden.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 60): Altersbezogene Symptomausprägungen werden über die Lebensspanne abgebildet.",
        },
        {
          text: "«Angst und depressive Störung, gemischt» wird in der ICD-11 den affektiven Störungen zugeordnet, während die hypochondrische Störung ins Zwangskapitel wandert.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 60): Beide Umgliederungen werden auf Folie 60 ausdrücklich hervorgehoben.",
        },
        {
          text: "Eine signifikante funktionelle Beeinträchtigung ist für die Vergabe einer Angststörung in der ICD-11 immer zwingend erforderlich.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 59): «Es ist immer eine signifikante funktionelle Beeinträchtigung zur Diagnosestellung notwendig.» (Achtung: 4/4 richtig ist bei Kprim möglich!)",
        },
      ],
      explanation:
        "Alle vier Punkte auf Skript 3 (S. 59–60) treffen zu — inklusive der wichtigen Kprim-Regel, dass gelegentlich auch 4 von 4 Aussagen richtig sein können.",
      searchTerms: ["lifetime axis", "Trennungsangststörung", "selektive Mutismus", "funktionelle Beeinträchtigung"],
    },
    {
      id: "lz2-q22",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 59,
      pageLabel: "Skript 3 · S. 59–60",
      type: "match",
      prompt:
        "Ordnen Sie jede spezifische ICD-11-Änderung aus Skript 3 (S. 59–60) der jeweils betroffenen Diagnose zu.",
      pairs: [
        {
          left: "Alternativkriterium zur frei flottierenden Angst: übermässige Besorgnis in Bereichen wie Familie, Gesundheit, Finanzen oder Beruf.",
          right: "Generalisierte Angststörung",
        },
        {
          left: "Die Furcht vor der Attacke selbst wird ausdrücklich als diagnostisch relevant gewichtet.",
          right: "Panikstörung",
        },
        {
          left: "Stärkerer Fokus auf die Kernsymptomatik: Angst/Vermeidung von Situationen, aus denen Flucht schwierig und keine Hilfe verfügbar wäre.",
          right: "Agoraphobie",
        },
        {
          left: "Nach Auflösung der Kindheitskategorie («lifetime axis») neu auch im Erwachsenenalter diagnostizierbar.",
          right: "Trennungsangst & selektiver Mutismus",
        },
        {
          left: "Wird in der ICD-11 nicht mehr bei den somatoformen, sondern neu unter den Zwangsstörungen klassifiziert.",
          right: "Hypochondrische Störung",
        },
      ],
      explanation:
        "Die gezielten diagnostischen Präzisierungen und Kapitelverschiebungen der ICD-11 (Skript 3, S. 59–60) sind zentrale Block-2-Lernziele.",
      searchTerms: ["Alternativkriterium", "Flucht schwierig", "Furcht vor der Panikattacke", "Zwangsstörungen"],
    },
    {
      id: "lz2-q23",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 62,
      pageLabel: "Skript 3 · S. 62 & 65",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Epidemiologie und Spontanverlauf von Angststörungen (Skript 3, S. 62 & 65):",
      statements: [
        {
          text: "Angststörungen erreichen eine Lebenszeitprävalenz von bis zu 20 %, wobei die spezifische Phobie die häufigste einzelne Angsterkrankung darstellt.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 62): Lebenszeitprävalenz bis 20 %, häufigste Angsterkrankung ist die spezifische Phobie.",
        },
        {
          text: "Männer sind über alle Angststörungen hinweg deutlich häufiger betroffen als Frauen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 62): Frauen sind häufiger von Angststörungen betroffen als Männer.",
        },
        {
          text: "Der spontane Verlauf ist häufig ungünstig («Angst vor der Angst», Vermeidung, soziale Isolierung), mit bedeutsamer Chronifizierung v. a. bei Agoraphobie und sozialer Phobie.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 65): Chronifizierung ist insbesondere bei Agoraphobie und sozialer Phobie bedeutsam.",
        },
        {
          text: "Soziale und spezifische funktionelle Beeinträchtigungen (z. B. beruflich) sind bei der generalisierten Angststörung tendenziell stärker ausgeprägt als bei allen anderen Angststörungen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 65): Skript 3 hält ausdrücklich fest, dass diese Beeinträchtigungen bei der GAS eher geringer sind als bei den anderen Angststörungen.",
        },
      ],
      explanation:
        "Hohe Prävalenz (bis 20 %, v. a. spezifische Phobien, Frauen häufiger) und der ungünstige Spontanverlauf mit Vermeidungsspirale bilden das epidemiologische Profil der Angststörungen (Skript 3, S. 62 & 65).",
      searchTerms: ["spezifische Phobie", "bis zu 20 %", "Angst vor der Angst", "eher geringer"],
    },
    {
      id: "lz2-q24",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 64,
      pageLabel: "Skript 3 · S. 64",
      type: "match",
      prompt:
        "Ordnen Sie jedes differenzialdiagnostische Leitmerkmal der entsprechenden Abgrenzung zu Angststörungen (Skript 3, S. 64, Falkai et al.) zu.",
      pairs: [
        {
          left: "Psychologisch nachvollziehbar ableitbar und ohne bedeutsame soziale Behinderung.",
          right: "Normale Angst",
        },
        {
          left: "Wahnhafte Angst mit absoluter Wahngewissheit.",
          right: "Schizophrene Psychose",
        },
        {
          left: "Im Vordergrund stehende depressive Verstimmung und phasenhafter Verlauf.",
          right: "Depressive Störung",
        },
        {
          left: "Angstsymptomatik im Rahmen von Intoxikation oder Entzug.",
          right: "Drogenabhängigkeit / Substanzstörung",
        },
        {
          left: "Angst- und Übererregungssymptome nach einem vorausgegangenen Trauma.",
          right: "Posttraumatische Belastungsstörung",
        },
      ],
      explanation:
        "Skript 3 (S. 64) nennt neben diesen fünf Abgrenzungen ausserdem organische Störungen (sorgfältige körperliche Untersuchung!), Anpassungs-, Zwangs- und Persönlichkeitsstörungen.",
      searchTerms: ["Wahngewissheit", "psychologisch ableitbar", "Intoxikation", "körperliche Untersuchung"],
    },

    // =========================================================================
    // ZWANGSSTÖRUNGEN — LZ 2.5 (S. 66–75 + SKRIPT 6 S. 13)
    // =========================================================================
    {
      id: "lz2-q25",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 69,
      pageLabel: "Skript 3 · S. 69–70",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Definition, Erscheinungsbild und Erkennung von Zwangsstörungen (Skript 3, S. 69–70):",
      statements: [
        {
          text: "Zwänge umfassen Vorstellungen, Handlungsimpulse und Handlungen, die sich aufdrängen, stereotyp wiederholt werden und gegen die sich Betroffene vergebens wehren.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 69): Exakt diese drei Definitionsmerkmale kennzeichnen Zwänge.",
        },
        {
          text: "Bei rund 75 % der Betroffenen treten Zwangsgedanken und Zwangshandlungen in Kombination auf.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 69): Etwa drei Viertel der Betroffenen zeigen gemischte Zwangsgedanken und -handlungen (F42.2).",
        },
        {
          text: "Da Zwangssymptome sehr auffällig sind, werden sie in psychiatrischen Erstgesprächen in der Regel sofort von den Betroffenen spontan berichtet.",
          correct: false,
          reason: "Falsch (Skript 3, S. 69): Zwänge werden in Erstgesprächen aus Scham häufig übersehen und müssen gezielt erfragt werden.",
        },
        {
          text: "Im ICD-10 werden F42.0 (vorwiegend Zwangsgedanken), F42.1 (vorwiegend Zwangshandlungen) und F42.2 (gemischt) unterschieden.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 70): Genau diese drei Subkategorien gehören auch zum offiziellen Block-2-Lernziel.",
        },
      ],
      explanation:
        "Die Kombination aus Aufdrängen/Widerstand, 75-%-Mischform und häufigem Übersehen wegen Scham ist klinisch entscheidend (Skript 3, S. 69–70).",
      searchTerms: ["stereotyp wiederholt", "75%", "Scham", "F42.2"],
    },
    {
      id: "lz2-q26",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 71,
      pageLabel: "Skript 3 · S. 71",
      type: "single",
      prompt:
        "Welche konzeptionelle Neuerung gilt für die Diagnose einer Zwangsstörung in der ICD-11 gegenüber der ICD-10 (Skript 3, S. 71)?",
      options: [
        "Zwangsstörungen werden in der ICD-11 komplett den Persönlichkeitsstörungen zugerechnet.",
        "Eine Zwangsstörung darf neu nur noch gestellt werden, wenn Zwangshandlungen 3 Stunden dauern.",
        "Krankheitseinsicht und Ich-Dystonie sind nicht mehr zwingend; ihr Grad lässt sich kodieren.",
        "Zwangsgedanken ohne sichtbare äussere Rituale gelten in der ICD-11 nicht mehr als Störung.",
        "Bei fehlender Krankheitseinsicht wird die Abgrenzung zu psychotischen Störungen überflüssig.",
      ],
      answer: 2,
      explanation:
        "Skript 3 (S. 71): In der ICD-11 sind Krankheitseinsicht und Ich-Dystonie nicht mehr zwingend (Grad kodierbar; Abgrenzung zu Psychosen wird damit wichtiger), und das explizite Zeitkriterium wird durch Leidensdruck bzw. funktionelle Beeinträchtigung ersetzt.",
      searchTerms: ["Ich-Dystonie", "Krankheitseinsicht", "Zeitkriterium", "psychotischen Störungen"],
    },
    {
      id: "lz2-q27",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 71,
      pageLabel: "Skript 3 · S. 71",
      type: "match",
      prompt:
        "Ordnen Sie jede Beschreibung der passenden neuen bzw. neu eingeordneten Diagnose im ICD-11-Kapitel «Zwangsstörung und verwandte Störungen» (Skript 3, S. 71) zu.",
      pairs: [
        {
          left: "Anhaltende Beschäftigung mit kaum oder objektiv nicht wahrnehmbaren äusseren Makeln.",
          right: "Körperdysmorphe Störung",
        },
        {
          left: "Überzeugung, einen unangenehmen Körpergeruch abzugeben (neu im Zwangskapitel).",
          right: "Eigengeruchswahn",
        },
        {
          left: "Früher bei den somatoformen Störungen (F45.2), in der ICD-11 neu im Zwangskapitel eingeordnet.",
          right: "Hypochondrie",
        },
        {
          left: "Übermässiges Ansammeln und Unfähigkeit, Gegenstände wegzuwerfen («Messie-Syndrom»).",
          right: "Pathologisches Horten",
        },
        {
          left: "Wiederkehrende körperbezogene Verhaltensweisen wie Trichotillomanie oder Skin-Picking-Disorder.",
          right: "Störung des repetitiven Verhaltens",
        },
      ],
      explanation:
        "Skript 3 (S. 71) führt exakt diese fünf Diagnosen als neue bzw. neu in das Zwangskapitel verschobene Kategorien der ICD-11 auf.",
      searchTerms: ["körperdysmorphe Störung", "Eigengeruchswahn", "Pathologisches Horten", "Trichotillomanie"],
    },
    {
      id: "lz2-q28",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 72,
      pageLabel: "Skript 3 · S. 72–73 (+ Skript 6 · S. 13)",
      type: "single",
      prompt:
        "Wie unterscheiden sich Geschlechterverteilung und Störungsbeginn bei Zwangsstörungen gemäss Skript 3 (S. 72–73) und der Prüfungs-Klärung in Skript 6 (S. 13)?",
      options: [
        "Frauen erkranken insgesamt dreimal häufiger und typischerweise früher als Jungen vor dem 10. LJ.",
        "Insgesamt etwa gleich häufig (Prävalenz ~2 %), doch Jungen erkranken im Schnitt früher.",
        "Männer sind insgesamt viermal häufiger betroffen, Frauen erkranken erst nach dem 40. Lebensjahr.",
        "Die Lebenszeitprävalenz liegt bei rund 12 %, mit den meisten Neuerkrankungen zwischen 40 und 55.",
        "Jungen und Mädchen weisen in jedem Lebensjahrzehnt exakt dieselbe altersbezogene Inzidenzkurve auf.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 72–73) und Skript 6 (S. 13) klären genau diese beliebte Prüfungsfalle: Die Gesamtprävalenz (~2 %) ist bei Frauen und Männern etwa gleich (S. 72), aber beim Störungsbeginn (S. 73, Ø 19,5 J.) erkranken Jungen früher (fast 1/4 vor dem 10. LJ), während bei Frauen die Inzidenz ab dem 10. LJ in der Adoleszenz steil ansteigt.",
      searchTerms: ["19,5", "vor dem 10. Lebensjahr", "gleichhäufig", "Störungsbeginn"],
    },
    {
      id: "lz2-q29",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 73,
      pageLabel: "Skript 3 · S. 73–74",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Verlauf und Komorbiditäten von Zwangsstörungen (Skript 3, S. 73–74):",
      statements: [
        {
          text: "Wer bis Mitte 30 keine Zwangsstörung entwickelt hat, erkrankt gemäss Ruscio et al. (2010) mit hoher Wahrscheinlichkeit nicht mehr daran.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 73): Kaum Neuerkrankungen nach dem frühen 4. Lebensjahrzehnt.",
        },
        {
          text: "Betroffene leben im Mittel nur etwa 1,5 Jahre mit einer Zwangsstörung, da die Erkrankung meist rasch spontan remittiert.",
          correct: false,
          reason: "Falsch (Skript 3, S. 73): Die mittlere Krankheitsdauer beträgt 8,9 Jahre — ein Hinweis auf den oft chronischen Verlauf und verzögerte Diagnose/Behandlung.",
        },
        {
          text: "Rund 30 % der Betroffenen weisen komorbide depressive Symptome auf, und rund 30 % berichten eine eigenständige Depression in der Vorgeschichte.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 74): Beide Werte liegen bei ca. 30 %.",
        },
        {
          text: "Auch Angststörungen (je ca. 18–19 %) sowie Persönlichkeitsstörungen (v. a. anankastische PS mit 24,7 %) treten häufig komorbid auf.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 74, Brakoulias et al., 2017): GAS 19,3 %, spezifische Phobie 19,2 %, soziale Phobie 18,5 %, anankastische PS 24,7 %.",
        },
      ],
      explanation:
        "Lange Krankheitsdauer (Ø 8,9 J.), seltenes Ersterkrankungsalter nach Mitte 30 und hohe Komorbidität mit Depression, Angst und anankastischer PS prägen das Bild (Skript 3, S. 73–74).",
      searchTerms: ["8,9 Jahre", "Mitte 30", "30 %", "24.7 %"],
    },
    {
      id: "lz2-q30",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 75,
      pageLabel: "Skript 3 · S. 75",
      type: "single",
      prompt:
        "Welche Zusammenstellung enthält ausschliesslich im Skript (S. 75) aufgeführte Differenzialdiagnosen der Zwangsstörung?",
      options: [
        "Alzheimer-Demenz, vaskuläre Demenz, Delir, akute Belastungsreaktion und Dysthymie.",
        "Wahnerkrankungen/Schizophrenie, Essstörungen, Sucht, anankastische PS und Depression.",
        "Somatisierungsstörung, Hypomanie, Agoraphobie, Zyklothymie und dissoziative Amnesie.",
        "Panikstörung, ADHS, selektiver Mutismus, Trennungsangst und paranoide Persönlichkeit.",
        "Körper-Integritäts-Störung, Anpassungsstörung, soziale Phobie, Manie und Neurasthenie.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 75) listet exakt diese Differenzialdiagnosen: Wahnerkrankungen (z. B. Schizophrenie), Essstörungen, Störungen des Sexualverhaltens, zwanghaft anmutende Substanzzufuhr/Abhängigkeit, anankastische PS und anankastische Depression.",
      searchTerms: ["Differenzialdiagnose bei Zwangsstörungen", "anankastische", "Wahnerkrankungen", "Abhängigkeitserkrankungen"],
    },

    // =========================================================================
    // SOMATOFORME STÖRUNGEN — LZ 2.6 (S. 76–86; F45 NUR ERSCHEINUNGSBILD!)
    // =========================================================================
    {
      id: "lz2-q31",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 80,
      pageLabel: "Skript 3 · S. 79–80",
      type: "match",
      prompt:
        "Für somatoforme Störungen (F45) ist gemäss Lernzielen das klinische Erscheinungsbild (nicht einzelne ICD-10-Kriterienzahlen) prüfungsrelevant. Ordnen Sie jedes Erscheinungsbild korrekt zu.",
      pairs: [
        {
          left: "Multiple, wechselnde körperliche Symptome aus mehreren Organsystemen mit deutlicher Beeinträchtigung und Ablehnung psychologischer Erklärungen.",
          right: "Somatisierungsstörung (F45.0)",
        },
        {
          left: "Überzeugung, an einer schweren Krankheit zu leiden; Krankheitsangst steht im Vordergrund, negative Befunde beruhigen nicht (inkl. Dysmorphophobie).",
          right: "Hypochondrische Störung (F45.2)",
        },
        {
          left: "Vegetative Symptome wie Palpitationen, Schwitzen oder Zittern, beschränkt auf ein Organsystem (z. B. Herz-Kreislauf, Magen-Darm, Atmung).",
          right: "Somatoforme autonome Funktionsstörung (F45.3)",
        },
        {
          left: "Schmerz als einziges oder dominierendes Symptom ohne ausreichende organische Erklärung, verbunden mit emotionalem Konflikt oder psychosozialer Belastung.",
          right: "Anhaltende somatoforme Schmerzstörung (F45.4)",
        },
      ],
      explanation:
        "Skript 3 (S. 80) stellt das typische klinische Erscheinungsbild der vier prüfungsrelevanten F45-Störungsbilder (F45.0, F45.2, F45.3, F45.4) übersichtlich gegenüber.",
      searchTerms: ["Somatisierungsstörung", "Hypochondrische Störung", "autonome Funktionsstörung", "Schmerzstörung"],
    },
    {
      id: "lz2-q32",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 78,
      pageLabel: "Skript 3 · S. 78 & 80",
      type: "single",
      prompt:
        "Welches klinische Grundmerkmal verbindet somatoforme Störungen (F45), und wodurch hebt sich das Erscheinungsbild der hypochondrischen Störung (F45.2) darin ab?",
      options: [
        "Alle F45-Störungen beruhen auf bewusstem Vortäuschen; bei F45.2 fehlt jeglicher Leidensdruck.",
        "Bei F45 sind organische Befunde in der Regel gesichert; F45.2 betrifft primär das Herzsystem.",
        "Bei F45.2 steht die Angst vor einer schweren Krankheit im Fokus, nicht bloss die Beschwerden.",
        "F45.0 und F45.4 verursachen kaum Leidensdruck, während nur F45.2 ärztliche Abklärungen auslöst.",
        "Alle F45-Störungen klingen nach einem einzelnen unauffälligen Arztbefund meist vollständig ab.",
      ],
      answer: 2,
      explanation:
        "Gemeinsames Hauptmerkmal (Skript 3, S. 78 & 80): anhaltende/wiederholte körperliche Symptome ohne hinreichende organische Erklärung, KEIN Vortäuschen, relevanter Leidensdruck und psychische Mitbeteiligung. Bei F45.2 steht die Überzeugung/Krankheitsangst im Vordergrund (nicht die Symptome selbst), und negative Befunde werden nicht akzeptiert.",
      searchTerms: ["Hauptmerkmal", "Kein Vortäuschen", "Krankheitsangst im Vordergrund", "F45.2"],
    },
    {
      id: "lz2-q33",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 81,
      pageLabel: "Skript 3 · S. 81",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum fundamentalen Wandel von den somatoformen Störungen (ICD-10) zur ICD-11 (Skript 3, S. 81):",
      statements: [
        {
          text: "Das Kapitel heisst neu «Somatische Belastungsstörungen oder Störungen der Körpererfahrung» und strebt eine weniger stigmatisierende Beschreibung an.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 81): Neuer Kapiteltitel und ausdrücklicher Versuch einer weniger stigmatisierenden Formulierung.",
        },
        {
          text: "In der ICD-11 entfällt das frühere Kriterium, dass körperliche Symptome zwingend «medizinisch unerklärt» sein müssen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 81): Wegfall des Kriteriums «medizinisch unerklärt» — auch bei vorliegender körperlicher Erkrankung ist die Diagnose möglich, wenn übermässige Aufmerksamkeit/Belastung besteht.",
        },
        {
          text: "Statt der medizinischen Unerklärbarkeit rücken «übermässige» Aufmerksamkeit auf Symptome sowie eine Schweregradeinstufung ins Zentrum.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 81): «übermässige» Aufmerksamkeit und Einstufung des Schweregrads sind zentrale ICD-11-Merkmale.",
        },
        {
          text: "Die Körper-Integritäts-Identitätsstörung wurde in der ICD-11 gestrichen und in das Kapitel der Schizophrenie verschoben.",
          correct: false,
          reason: "Falsch (Skript 3, S. 81): Die Körper-Integritäts-Identitätsstörung ist im Gegenteil eine NEUE Diagnose in genau diesem ICD-11-Kapitel.",
        },
      ],
      explanation:
        "Der Wegfall von «medizinisch unerklärt» zugunsten der «übermässigen» symptombezogenen Aufmerksamkeit und Schweregradabstufung markiert einen fundamentalen Paradigmenwechsel (Skript 3, S. 81).",
      searchTerms: ["medizinisch unerklärt", "übermässige", "Körper-Integritäts-Identitätsstörung", "Somatische Belastungsstörungen"],
    },
    {
      id: "lz2-q34",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 82,
      pageLabel: "Skript 3 · S. 82",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu somatoformen Störungen entspricht den Daten aus Skript 3 (S. 82)?",
      options: [
        "Somatisierungsstörung: 2–4 % Lebenszeit, bis 20 % bei Hausärzten; F45.3 ist die häufigste.",
        "Somatisierungsstörung: bis 25 % in der Allgemeinbevölkerung; Männer deutlich häufiger betroffen.",
        "Somatoforme Schmerzstörung: über 30 % Lebenszeitprävalenz mit starkem Überwiegen von Frauen.",
        "Somatoforme autonome Funktionsstörung: extrem selten (< 0,5 %) und nur bei Frauen nachweisbar.",
        "In hausärztlichen Praxen spielen somatoforme Störungen mit unter 1 % kaum eine klinische Rolle.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 82): Somatisierungsstörung 2–4 % Lebenszeit (in hausärztlichen Praxen bis zu 20 %, Frauen häufiger); somatoforme autonome Funktionsstörung ist die häufigste somatoforme Störung (Punktprävalenz bis 25 %, keine Geschlechterunterschiede); auch bei der Schmerzstörung keine Geschlechterunterschiede.",
      searchTerms: ["2-4%", "hausärztlichen Praxen", "20%", "häufigste somatoforme Störung"],
    },
    {
      id: "lz2-q35",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 83,
      pageLabel: "Skript 3 · S. 82–85",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Komorbiditäten, Geschlechterverteilung und Verlauf somatoformer Störungen (Skript 3, S. 82–85):",
      statements: [
        {
          text: "Komorbide psychische Störungen liegen bei rund 75 % der Betroffenen vor — vor allem Depressionen, Angsterkrankungen und Persönlichkeitsstörungen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 83): Ca. 75 % Komorbidität mit genau diesen drei Störungsgruppen.",
        },
        {
          text: "Bei der somatoformen autonomen Funktionsstörung und der somatoformen Schmerzstörung zeigen sich im Skript deutliche Geschlechterunterschiede zulasten von Männern.",
          correct: false,
          reason: "Falsch (Skript 3, S. 82): Für beide Störungen werden explizit «Keine Geschlechterunterschiede» angegeben (nur bei der Somatisierungsstörung sind Frauen häufiger betroffen).",
        },
        {
          text: "Somatisierungsstörung und somatoforme Schmerzstörung weisen häufig einen längerfristigen Verlauf mit Tendenz zur Chronifizierung auf.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 85): Längerfristiger Verlauf und Chronifizierungstendenz bei beiden Störungsbildern.",
        },
        {
          text: "Die Prognose somatoformer Störungen verläuft einheitlich schlecht, ohne grosse individuelle Unterschiede im Behandlungsansprechen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 85): Die Prognose ist individuell sehr unterschiedlich, mit grossen Unterschieden im Ansprechen auf eine Behandlung.",
        },
      ],
      explanation:
        "Hohe Komorbidität (~75 %), Chronifizierungsrisiko bei F45.0/F45.4 und individuell sehr variable Prognose fassen S. 82–85 von Skript 3 zusammen.",
      searchTerms: ["75 %", "Chronifizierung", "Prognose", "Keine Geschlechterunterschiede"],
    },
    {
      id: "lz2-q36",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 86,
      pageLabel: "Skript 3 · S. 86",
      type: "match",
      prompt:
        "Skript 3 (S. 86) illustriert typische Herausforderungen in der Therapie somatoformer Störungen mit konkreten Zitaten. Ordnen Sie jedes Muster korrekt zu.",
      pairs: [
        {
          left: "«Wie soll denn Reden da helfen?» — feste Annahme einer rein körperlichen Ursache.",
          right: "Überzeugung einer Organogenese",
        },
        {
          left: "«Da muss doch was sein» — Drängen auf immer weitere (auch invasive) medizinische Abklärungen.",
          right: "Wunsch nach weiterer Diagnostik",
        },
        {
          left: "«Ich bilde mir das doch nicht ein» — Angst, nicht ernst genommen oder abgewertet zu werden.",
          right: "Stigmatisierungsangst",
        },
        {
          left: "Wiederholter Arztwechsel mit rascher Idealisierung neuer und Entwertung bisheriger Behandelnder.",
          right: "Doctor-Hopping / Koryphäen-Killer-Syndrom",
        },
        {
          left: "Zielkonflikte rund um Berentung oder Zuwendung/Entlastung durch Angehörige.",
          right: "Funktionalität des Dysfunktionalen",
        },
      ],
      explanation:
        "Die therapeutischen Herausforderungen auf Skript 3 (S. 86) helfen, typische Interaktionsmuster bei somatoformen Störungen klinisch einzuordnen.",
      searchTerms: ["Organogenese", "Doctor-Hopping", "Koryphäen-Killer-Syndrom", "Funktionalität des Dysfunktionalen"],
    },
  ];
})();
