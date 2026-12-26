/* ============================================================================
 * KP1 Lernziele · Block 4 & Synthese (Skript 5 & Skript 6)
 * 32 Prüfungsfragen (Typ A, Kprim & Dropdown/Zuordnung) · 100 % folienbasiert
 * Quellen: Skript 5 (KP1_Vorlesungstermin5.pdf, S. 7–70) & Skript 6 (S. 3–23)
 * Offizieller Prüfungsrahmen (Reflexion Lernziele Block 4 & Skript 6 Q&A):
 *   - Persönlichkeitsstörungen: Allg. Kriterien + Erscheinungsbild F60.0–.7
 *   - Schizophrenie: Allg. Kriterien + Erscheinungsbild F20.0–.3 (F20.4–.6 ausgenommen)
 *   - Demenz: Allg. Kriterien + F00.0 & F00.1
 *   - Explizit ausgeklammert: Exkurs Wochenbett (S. 71–79), Liquormarker/NIA-AA,
 *     ICD-11-Codes auswendig, Borderline-Diagnostikskalen (IPDE/SKID)
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B4 = [
    // =========================================================================
    // PERSÖNLICHKEITSSTÖRUNGEN — LZ 4.1 (Skript 5, S. 7–23 + Skript 6 S. 17–19)
    // =========================================================================
    {
      id: "lz4-q01",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 13,
      pageLabel: "Skript 5 · S. 11 & 13 (+ Skript 6 · S. 17)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den allgemeinen ICD-10-Kriterien für spezifische Persönlichkeitsstörungen (Skript 5, S. 11 & 13):",
      statements: [
        {
          text: "Die normabweichenden Erfahrungs- und Verhaltensmuster müssen sich in mehr als einem von vier Bereichen zeigen: Kognition, Affektivität, Impulskontrolle/Bedürfnisbefriedigung oder Beziehungen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 13): Exakt diese vier Funktionsbereiche sind in den Kriterien für spezifische Persönlichkeitsstörungen definiert.",
        },
        {
          text: "Das resultierende Verhalten ist in diversen persönlichen und sozialen Situationen unflexibel, unangepasst oder unzweckmässig und führt zu Leidensdruck oder sozialen Nachteilen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 11 & 13): Starrheit/Unflexibilität über verschiedene Lebensbereiche sowie Leidensdruck bzw. nachteiliger Einfluss auf die Umwelt sind zentral.",
        },
        {
          text: "Die Abweichung ist stabil, von langer Dauer und beginnt typischerweise bereits im späten Kindesalter oder in der Adoleszenz.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 13): Stabil, von langer Dauer, Beginn im späten Kindesalter oder in der Adoleszenz.",
        },
        {
          text: "Eine spezifische Persönlichkeitsstörung (F60) darf in der ICD-10 auch dann vergeben werden, wenn die Verhaltensänderung direkt auf eine akute Hirnschädigung zurückgeht.",
          correct: false,
          reason: "Falsch (Skript 5, S. 13 & 23): Eine organische Erkrankung, Verletzung oder Funktionsstörung des Gehirns ist Ausschlusskriterium (dafür gilt F07).",
        },
      ],
      explanation:
        "Die allgemeinen Kriterien für spezifische Persönlichkeitsstörungen (Skript 5, S. 13; bestätigt in Skript 6, S. 17) sichern die Abgrenzung zu vorübergehenden Krisen, anderen Störungen und organischen Ursachen.",
      searchTerms: ["Kriterien für spezifische Persönlichkeitsstörungen", "Affektivität", "Impulskontrolle", "Adoleszenz"],
    },
    {
      id: "lz4-q02",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 14,
      pageLabel: "Skript 5 · S. 14–15",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Erscheinungsbild der passenden spezifischen Persönlichkeitsstörung (F60.0–F60.31; Skript 5, S. 14–15) zu.",
      pairs: [
        {
          left: "Misstrauisches, nachtragendes, selbstbezogenes Verhalten; übertriebene Empfindlichkeit gegenüber Zurückweisung; streitsüchtiges Bestehen auf eigene Rechte.",
          right: "Paranoide PS (F60.0)",
        },
        {
          left: "Wenig Interesse an sozialen Beziehungen, emotionale Kühle und Distanz, einzelgängerisches Leben und geringe Sensibilität für gesellschaftliche Regeln.",
          right: "Schizoide PS (F60.1)",
        },
        {
          left: "Mangelndes Mitgefühl und Schuldbewusstsein, Missachtung sozialer Normen, niedrige Frustrationstoleranz und niedrige Schwelle für aggressives Verhalten.",
          right: "Dissoziale PS (F60.2)",
        },
        {
          left: "Emotionale Instabilität und mangelnde Impulskontrolle mit Neigung zu Streit und Wutausbrüchen, oftmals als Reaktion auf Kritik.",
          right: "Emotional instabile PS, impulsiver Typ (F60.30)",
        },
        {
          left: "Unklares Selbstbild, chronisches Gefühl innerer Leere, häufig selbstverletzendes/suizidales Verhalten sowie intensive instabile Beziehungen mit massiver Verlassensangst.",
          right: "Emotional instabile PS, Borderline-Typ (F60.31)",
        },
      ],
      explanation:
        "Das klinische Erscheinungsbild von F60.0 bis F60.31 (Skript 5, S. 14–15) zählt unmittelbar zum offiziellen Block-4-Lernziel.",
      searchTerms: ["Paranoide PS", "Schizoide PS", "Dissoziale PS", "Borderline-Typ"],
    },
    {
      id: "lz4-q03",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 16,
      pageLabel: "Skript 5 · S. 16–17",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Erscheinungsbild der zutreffenden Persönlichkeitsstörung (F60.4–F60.7 & F61.0; Skript 5, S. 16–17) zu.",
      pairs: [
        {
          left: "Neigung zu Dramatisierung, Selbstinszenierung und Egozentrismus; andauerndes Bedürfnis nach Anerkennung; theatralische oder oberflächliche Affektivität.",
          right: "Histrionische PS (F60.4)",
        },
        {
          left: "Ständige Beschäftigung mit Details, ausgeprägter Perfektionismus, übermässige Pedanterie, rigides Denken sowie übertriebene Gewissenhaftigkeit und Vorsicht.",
          right: "Anankastische (zwanghafte) PS (F60.5)",
        },
        {
          left: "Andauerndes Gefühl von Anspannung, Unsicherheit und Minderwertigkeit; übertriebene Sorge vor Ablehnung mit Vermeidung sozialer Kontakte.",
          right: "Ängstliche (vermeidende) PS (F60.6)",
        },
        {
          left: "Unterordnung eigener Wünsche zur Konfliktvermeidung; alleiniges Treffen von Entscheidungen kaum möglich; Angst, auf sich selbst angewiesen zu sein.",
          right: "Abhängige (dependente) PS (F60.7)",
        },
        {
          left: "Vorliegen von Merkmalen mehrerer F60-Störungen ohne ein einzelnes vorherrschendes Symptombild.",
          right: "Kombinierte PS (F61.0)",
        },
      ],
      explanation:
        "Skript 5 (S. 16–17) stellt F60.4 bis F60.7 sowie die Abgrenzung zu F60.8 (z. B. narzisstische PS) und F61.0 (kombinierte PS) klar dar.",
      searchTerms: ["Histrionische PS", "Anankastische", "Ängstliche", "Kombinierte PS"],
    },
    {
      id: "lz4-q04",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 15,
      pageLabel: "Skript 5 · S. 15",
      type: "single",
      prompt:
        "Welche Merkmalsgruppe unterscheidet den Borderline-Typ (F60.31) am deutlichsten vom rein impulsiven Typ (F60.30) gemäss Skript 5 (S. 15)?",
      options: [
        "Völliges Fehlen von Mitgefühl und Schuldbewusstsein bei rein zweckgerichteter Regelverletzung.",
        "Unklares Selbstbild, chronische innere Leere, Selbstverletzung und massive Verlassensangst.",
        "Ausgeprägte emotionale Kühle, einzelgängerisches Leben und Gleichgültigkeit gegenüber Lob.",
        "Übertriebene Pedanterie, ständiger Perfektionismus und extreme Leistungsbezogenheit im Beruf.",
        "Theatralische Selbstinszenierung ohne jede Störung von Identität, Leeregefühl oder Suizidalität.",
      ],
      answer: 1,
      explanation:
        "Beide Typen teilen emotionale Instabilität und mangelnde Impulskontrolle; der Borderline-Typ (F60.31) zeichnet sich zusätzlich durch unklares Selbstbild/Ziele, chronisches Leeregefühl, häufige Selbstverletzung/Suizidalität sowie intensive, instabile Beziehungen bei massiver Verlassensangst aus (Skript 5, S. 15).",
      searchTerms: ["Borderline-Typ", "Impulsiver Typ", "innere Leere", "Verlassenwerden"],
    },
    {
      id: "lz4-q05",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 19,
      pageLabel: "Skript 5 · S. 19–20 (+ Skript 6 · S. 19)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Neugestaltung der Persönlichkeitsstörungen in der ICD-11 (Skript 5, S. 19–20 & Skript 6, S. 19):",
      statements: [
        {
          text: "Anstelle der früheren spezifischen Persönlichkeitsstörungskategorien führt die ICD-11 eine dimensionale Schweregraddiagnostik ein.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 19): Dimensionale Schweregraddiagnostik ersetzt die spezifischen Kategorien F60.0–F60.7.",
        },
        {
          text: "Ausser dem Borderline-Muster (wegen seiner hohen klinischen Relevanz) wird in der ICD-11 keine spezifische Persönlichkeitsstörung mehr gesondert ausgewiesen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 19 & Skript 6, S. 19): Nur die Borderline-Spezifikation bleibt aufgrund der klinischen Relevanz erhalten.",
        },
        {
          text: "Die ICD-11 verschärft das frühere Stabilitätskriterium und verlangt neu einen lückenlosen Nachweis der Persönlichkeitsstörung über mindestens zehn Jahre.",
          correct: false,
          reason: "Falsch (Skript 5, S. 19–20): Im Gegenteil — das starre Stabilitätskriterium wird aufgegeben zugunsten einer anhaltenden Dauer von 2 Jahren oder länger.",
        },
        {
          text: "Entwicklungsangemessene Identitätsprobleme während der Adoleszenz reichen in der ICD-11 bereits für die Vergabe einer Persönlichkeitsstörung aus.",
          correct: false,
          reason: "Falsch (Skript 5, S. 20): Eine PS soll ausdrücklich NICHT diagnostiziert werden, wenn die Muster entwicklungsangemessen (z. B. Identitätsaufbau in der Adoleszenz) oder primär sozial/kulturell erklärbar sind.",
        },
      ],
      explanation:
        "Die ICD-11 vollzieht bei Persönlichkeitsstörungen einen grundlegenden Wechsel hin zu einem dimensionalen Schweregradmodell (≥ 2 Jahre, nur Borderline-Muster als Zusatzspezifikation; Skript 5, S. 19–20).",
      searchTerms: ["dimensionale Schweregraddiagnostik", "Stabilitätskriteriums", "2 Jahre", "Borderline"],
    },
    {
      id: "lz4-q06",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 20,
      pageLabel: "Skript 5 · S. 20",
      type: "single",
      prompt:
        "Durch Störungen in welchen beiden zentralen Funktionsbereichen ist eine Persönlichkeitsstörung gemäss ICD-11 (Skript 5, S. 20) grundsätzlich gekennzeichnet?",
      options: [
        "Gedächtnisleistung im Kurzzeitbereich und Störungen der räumlich-zeitlichen Orientierung.",
        "Wahrnehmungsstörungen in Form akustischer Halluzinationen sowie motorischer Katatonie.",
        "Funktionieren von Aspekten des Selbst und/oder zwischenmenschliche Funktionsstörungen.",
        "Störung des Schlaf-Wach-Rhythmus und anhaltende autonome Herz-Kreislauf-Beschwerden.",
        "Wiederkehrende Essattacken mit Kontrollverlust sowie kompensatorisches Bewegungsverhalten.",
      ],
      answer: 2,
      explanation:
        "Skript 5 (S. 20) definiert die ICD-11-Persönlichkeitsstörung über Probleme im Funktionieren von Aspekten des Selbst (Identität, Selbstwert, Selbsteinschätzung, Selbststeuerung) und/oder zwischenmenschliche Funktionsstörungen (Beziehungsaufbau, Perspektivübernahme, Konfliktbewältigung).",
      searchTerms: ["Aspekten des Selbst", "zwischenmenschliche Funktionsstörungen", "Selbststeuerung", "ICD-11"],
    },
    {
      id: "lz4-q07",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 21,
      pageLabel: "Skript 5 · S. 21",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu Persönlichkeitsstörungen stimmt mit den Angaben in Skript 5 (S. 21) überein?",
      options: [
        "Gesamtprävalenz ~1 %; BPS in Kliniken unter 2 %; im höheren Alter nehmen PS-Symptome stark zu.",
        "Gesamtprävalenz ~25 %; Frauen sind über alle PS dreimal häufiger betroffen als Männer im Alltag.",
        "BPS-Suizidrate unter 0,5 %, paranoide PS über 15 %; Landbevölkerung deutlich häufiger betroffen.",
        "Dissoziale PS zu 80 % weiblich; BPS kommt bei männlichen Gefängnisinsassen kaum einmal vor.",
        "Gesamt ~10 %; BPS 1 % allgemein (22 % Klinik); gesamt 50:50, aber je Subtyp stark verschieden.",
      ],
      answer: 4,
      explanation:
        "Skript 5 (S. 21): Punktprävalenz PS gesamt ca. 10 %; BPS 1 % allgemein, aber 22 % stationär und 12 % ambulant; gesamt gleiche Geschlechterverteilung, aber 80 % dissoziale PS männlich & 80 % klinische BPS weiblich (zugleich zweithäufigste PS in männlicher Forensik/Gefängnis); Abnahme im Alter; Suizidrate BPS bis 10 % vs. paranoide PS < 1 %.",
      searchTerms: ["10%", "22%", "80 % dissoziale", "Suizidhäufigkeit"],
    },
    {
      id: "lz4-q08",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 22,
      pageLabel: "Skript 5 · S. 21–22",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Komorbiditäten und besonderen epidemiologischen Befunden bei Persönlichkeitsstörungen (Skript 5, S. 21–22):",
      statements: [
        {
          text: "Etwa 65 % aller Patientinnen und Patienten mit einer Persönlichkeitsstörung weisen eine weitere psychische Störung auf (höchste Überlappung mit 85 % bei BPS).",
          correct: true,
          reason: "Korrekt (Skript 5, S. 22): 65 % allgemein, 85 % bei Borderline-Persönlichkeitsstörung.",
        },
        {
          text: "Nur etwa 5 % der Menschen mit einer Persönlichkeitsstörung erfüllen gleichzeitig die Kriterien einer weiteren Persönlichkeitsstörung (scharfe Trennung).",
          correct: false,
          reason: "Falsch (Skript 5, S. 22): Ca. 50 % der Menschen mit PS weisen eine weitere PS auf — ein klarer Hinweis auf unscharfe kategoriale Grenzen.",
        },
        {
          text: "Bei der Borderline-Persönlichkeitsstörung sind in klinischen Stichproben rund 80 % weiblich; zugleich ist BPS die zweithäufigste PS bei männlichen Gefängnisinsassen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 21): Beide Befunde stehen explizit auf Folie 21 (Borderline-Typ häufiger bei Frauen, impulsiver Typ häufiger bei Männern).",
        },
        {
          text: "Die Komorbiditätsraten mit Angststörungen, Depressionen und Essstörungen liegen bei Persönlichkeitsstörungen jeweils durchwegs unter 10 %.",
          correct: false,
          reason: "Falsch (Skript 5, S. 22): Die Raten liegen viel höher — Angststörungen 50–60 %, Depressionen um 40 %, Essstörungen um 50 %.",
        },
      ],
      explanation:
        "Die extrem hohe Komorbidität (65 % gesamt, 85 % BPS, 50 % weitere PS) ist zugleich das stärkste empirische Argument für das dimensionale ICD-11-Modell (Skript 5, S. 21–22).",
      searchTerms: ["65 %", "85 %", "50%", "Gefängnisinsassen"],
    },
    {
      id: "lz4-q09",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 23,
      pageLabel: "Skript 5 · S. 23",
      type: "single",
      prompt:
        "Welche beiden zentralen Differenzialdiagnosen zu spezifischen Persönlichkeitsstörungen (F60) hebt Skript 5 (S. 23, Caspar 2018) hervor?",
      options: [
        "Andauernde Persönlichkeitsveränderungen (F62) sowie organische Persönlichkeitsstörungen (F07).",
        "Spezifische Phobien (F40.2) sowie akute alkoholbedingte Intoxikationen ohne Folgen (F10.0).",
        "Leichte depressive Episoden (F32.0) sowie vorübergehende Anpassungsstörungen (F43.2).",
        "Anorexia nervosa vom restriktiven Typ (F50.00) sowie anhaltende Schmerzstörungen (F45.4).",
        "Zyklothymie (F34.0) sowie vorwiegend gedankliche Zwangsstörungen im Erwachsenenalter (F42.0).",
      ],
      answer: 0,
      explanation:
        "Skript 5 (S. 23) nennt gezielt zwei Haupt-Differenzialdiagnosen: andauernde Persönlichkeitsveränderungen (F62, z. B. nach Extrembelastung F62.0) sowie Persönlichkeits- und Verhaltensstörungen aufgrund einer Krankheit, Schädigung oder Funktionsstörung des Gehirns (F07, z. B. F07.0).",
      searchTerms: ["F62", "F07", "organischen Persönlichkeitsstörung", "Extrembelastung"],
    },

    // =========================================================================
    // SCHIZOPHRENIE — LZ 4.2 (Skript 5, S. 24–54 + Skript 6 S. 20)
    // =========================================================================
    {
      id: "lz4-q10",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 30,
      pageLabel: "Skript 5 · S. 30",
      type: "match",
      prompt:
        "Ordnen Sie jeden Fachbegriff aus dem Psychose- und AMDP-Bereich der zutreffenden Beschreibung aus Skript 5 (S. 30) zu.",
      pairs: [
        {
          left: "Oberbegriff für psychische Störungen mit starker Beeinträchtigung des Realitätsbezugs.",
          right: "Psychose",
        },
        {
          left: "Spezifisches, diagnostisch umschriebenes Krankheitsbild innerhalb der psychotischen Störungen.",
          right: "Schizophrenie",
        },
        {
          left: "Veralteter Oberbegriff, der früher vor allem für Schizophrenie und «endogene» Depression verwendet wurde.",
          right: "Endogene Psychose",
        },
        {
          left: "AMDP-Bereich für das WIE des Denkens (z. B. inkohärent/zerfahren, Perseveration, Ideenflucht).",
          right: "Formale Denkstörungen",
        },
        {
          left: "AMDP-Bereich für das WAS des Denkens (z. B. Beziehungswahn, Grössenwahn, körperbezogene Wahnideen).",
          right: "Inhaltliche Denkstörungen",
        },
      ],
      explanation:
        "Skript 5 (S. 30) schärft die begriffliche Trennung zwischen Psychose (Oberbegriff) und Schizophrenie (umschriebenes Krankheitsbild) sowie die zugehörigen AMDP-Bereiche.",
      searchTerms: ["Realitätsbezugs", "Endogene Psychose", "WIE denkt", "WAS denkt"],
    },
    {
      id: "lz4-q11",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 31,
      pageLabel: "Skript 5 · S. 31",
      type: "match",
      prompt:
        "Ordnen Sie jede klinische Beschreibung dem zutreffenden der fünf Negativsymptome der Schizophrenie («5 A's», Skript 5, S. 31) zu.",
      pairs: [
        {
          left: "Armut des Sprachinhalts, sprachliche Hemmung und verzögerte sprachliche Reaktion (verminderte Expressivität).",
          right: "Alogie",
        },
        {
          left: "Reduzierter Affektausdruck sowie verminderte Mimik und Gestik — ausdrücklich NICHT auf das innere Erleben bezogen.",
          right: "Affektverflachung",
        },
        {
          left: "Deutlicher Verlust der Fähigkeit, Freude oder Vergnügen zu empfinden (vermindertes Erleben).",
          right: "Anhedonie",
        },
        {
          left: "Ausgeprägter sozialer Rückzug und vermindertes Bedürfnis nach sozialen Kontakten (vermindertes Erleben).",
          right: "Asozialität",
        },
        {
          left: "Reduktion der Initiierung und Aufrechterhaltung (Persistenz) zielgerichteter Aktivitäten.",
          right: "Avolition",
        },
      ],
      explanation:
        "Skript 5 (S. 31) gliedert die Negativsymptomatik klar in verminderte Expressivität (Alogie, Affektverflachung) und vermindertes Erleben (Anhedonie, Asozialität, Avolition).",
      searchTerms: ["Negativsymptomatik", "Verminderte Expressivität", "Vermindertes Erleben", "Sprachinhalts"],
    },
    {
      id: "lz4-q12",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 32,
      pageLabel: "Skript 5 · S. 31–34",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Positiv-/Negativsymptomatik, Halluzinationen und dem dimensionalen Psychosekontinuum (Skript 5, S. 31–34):",
      statements: [
        {
          text: "Halluzinationen sind wahrnehmungsähnliche Erfahrungen ohne externale Reizquelle, die sich der Kontrolle entziehen und wie normale Wahrnehmungen erlebt werden.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 32, APA 2015): Prinzipiell ist jede Sinnesmodalität möglich, besonders charakteristisch für Schizophrenie sind auditive Halluzinationen (Stimmenhören).",
        },
        {
          text: "Affektverflachung als Negativsymptom beschreibt vorwiegend fehlende innere Gefühle und äussert sich kaum in Mimik oder Gestik.",
          correct: false,
          reason: "Falsch (Skript 5, S. 31): Affektverflachung beschreibt genau die verminderte Expressivität (reduzierter Affektausdruck, Mimik, Gestik) — ausdrücklich «nicht auf das Erleben bezogen».",
        },
        {
          text: "In der Studie von Freeman et al. (2005) zur Normalbevölkerung berichteten weniger als 1 % der Befragten überhaupt jemals negative Kommentare über sich.",
          correct: false,
          reason: "Falsch (Skript 5, S. 34): 30–40 % berichteten negative Kommentare, 10–30 % mittlere Verfolgungsgedanken und 5 % eine Komplott-Sorge (dimensionales Kontinuum).",
        },
        {
          text: "Auditive Halluzinationen treten bei schwerer Schizophrenie auf und kommen bei Personen ohne Behandlungsbedarf in der Regel nicht vor.",
          correct: false,
          reason: "Falsch (Skript 5, S. 32–33, Johns et al. 2014): Die Folien zeigen ausdrücklich Merkmale auditiver Halluzinationen mit UND ohne Behandlungsbedarf (dimensionale Betrachtung).",
        },
      ],
      explanation:
        "Das Zusammenspiel aus exakter Symptomdefinition (S. 31–32) und dimensionalem Kontinuum paranoider Gedanken bzw. Stimmenhörens (S. 33–34) prägt das moderne Psychoseverständnis.",
      searchTerms: ["Halluzinationen", "Freeman", "30–40 %", "nicht auf das Erleben bezogen"],
    },
    {
      id: "lz4-q13",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 36,
      pageLabel: "Skript 5 · S. 36",
      type: "single",
      prompt:
        "Welche Kriterienregel gilt für die Vergabe der Diagnose Schizophrenie in der ICD-10 gemäss Skript 5 (S. 36)?",
      options: [
        "Mind. 4 Symptome aus den Gruppen 1–4 über mindestens 6 Monate ohne jedes Ausschlusskriterium.",
        "Mind. 1 eindeutiges Symptom aus 1–4 oder mind. 2 aus 5–8 fast ständig über mind. 1 Monat.",
        "Vorwiegend akustische Halluzinationen über 2 Wochen, auch während einer akuten Intoxikation.",
        "Mind. 3 Negativsymptome über 1 Jahr; Positivsymptome sind für die ICD-10-Diagnose irrelevant.",
        "Mind. 2 Symptome aus den Gruppen 1–4 über 48 Stunden, selbst bei eindeutiger Hirnerkrankung.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 36): Erforderlich sind mind. 1 eindeutiges Symptom (2+ wenn weniger eindeutig) der Gruppen 1–4 ODER mind. 2 der Gruppen 5–8, fast ständig über ≥ 1 Monat, und NICHT bei eindeutiger Hirnerkrankung, Intoxikation oder Entzug.",
      searchTerms: ["Gruppen 1–4", "Gruppen 5-8", "eines Monats", "Intoxikation"],
    },
    {
      id: "lz4-q14",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 38,
      pageLabel: "Skript 5 · S. 38–41",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Erscheinungsbild einem der vier prüfungsrelevanten Schizophrenietypen nach ICD-10 (F20.0–F20.3; Skript 5, S. 38–41) zu.",
      pairs: [
        {
          left: "Häufigste Form; ziemlich dauerhafte paranoide Wahnvorstellungen, meist begleitet von akustischen Halluzinationen.",
          right: "Paranoide Schizophrenie (F20.0)",
        },
        {
          left: "Affektive Veränderungen im Vordergrund: flache/unpassende Stimmung, Kichern, Grimassieren, Manierismen, zielloses Verhalten und eher flüchtiger Wahn.",
          right: "Hebephrene Schizophrenie (F20.1)",
        },
        {
          left: "Psychomotorische Störungen zwischen Extremen: Stupor/Mutismus, sinnlose Erregung, Haltungsstereotypien, Negativismus, wächserne Biegsamkeit.",
          right: "Katatone Schizophrenie (F20.2)",
        },
        {
          left: "Erfüllung der allgemeinen Schizophreniekriterien, ohne eindeutig einer der spezifischen Unterformen zu entsprechen.",
          right: "Undifferenzierte Schizophrenie (F20.3)",
        },
      ],
      explanation:
        "Gemäss Block-4-Lernziel und Skript 5 (S. 38–42) sind F20.0 bis F20.3 im Erscheinungsbild prüfungsrelevant (F20.4–F20.6 sind auf S. 42 ausdrücklich als nicht prüfungsrelevant markiert).",
      searchTerms: ["F20.0", "F20.1", "F20.2", "F20.3", "wächsernde Biegsamkeit"],
    },
    {
      id: "lz4-q15",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 44,
      pageLabel: "Skript 5 · S. 44",
      type: "single",
      prompt:
        "Welche zentrale Änderung kennzeichnet die Diagnosekriterien der Schizophrenie in der ICD-11 gegenüber der ICD-10 (Skript 5, S. 44)?",
      options: [
        "Das Zeitkriterium wird von einem Monat auf zwei volle Jahre kontinuierlicher Symptome angehoben.",
        "Die Erstrangsymptome nach Schneider erhalten noch höheres Gewicht: schon eines genügt über 3 Tage.",
        "Mind. 2 von 7 Symptomen über ≥ 1 Monat; Sonderrolle der Schneider-Erstrangsymptome abgeschwächt.",
        "Negativsymptome und katatone Störungen werden in der ICD-11 vollständig aus den Kriterien gestrichen.",
        "Verlaufs- und Symptomspezifikatoren entfallen komplett zugunsten von sieben starren Untertypen.",
      ],
      answer: 2,
      explanation:
        "Skript 5 (S. 44): Die ICD-11 verlangt mind. 2 von 7 Kernsymptomen über ≥ 1 Monat — dadurch wird die Sonderrolle der Erstrangsymptome nach Schneider (ICD-10 Gruppen 1–4) abgeschwächt; neu hinzu kommen Verlaufs- und Symptomspezifikatoren.",
      searchTerms: ["Schneider", "Erstrangssymptome", "Mindestens zwei", "Verlaufsspezifikatioren"],
    },
    {
      id: "lz4-q16",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 48,
      pageLabel: "Skript 5 · S. 48 (+ Skript 6 · S. 20)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum Langzeitverlauf der Schizophrenie über ≥ 20 Jahre (Molstrom et al., 2022; Skript 5, S. 48 & Skript 6, S. 20):",
      statements: [
        {
          text: "59,7 % der Betroffenen erreichten ein «moderate or better» Outcome, davon 35,5 % «good or better» und 24,2 % «recovered».",
          correct: true,
          reason: "Korrekt (Skript 5, S. 48): Exakte Ergebnisse der Meta-Analyse prospektiver Langzeitstudien über ≥ 20 Jahre.",
        },
        {
          text: "Die Daten widerlegen den Mythos, dass Schizophrenie unausweichlich einen kontinuierlich abbauenden Verlauf nimmt — Recovery ist möglich.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 48): «debunk the myth that schizophrenia inevitably has a deteriorating course. Recovery is certainly possible.»",
        },
        {
          text: "Dennoch verzeichneten 40,3 % ein «poor outcome», und die Prognose hat sich trotz über 100 Jahren Forschung nur begrenzt verbessert.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 48): Schizophrenie bleibt eine schwere, komplexe Erkrankung (40,3 % poor outcome).",
        },
        {
          text: "Laut der Studie entwickeln über 90 % aller Betroffenen innerhalb von 20 Jahren eine schwere, dauerhaft pflegebedürftige Verschlechterung.",
          correct: false,
          reason: "Falsch (Skript 5, S. 48): Knapp 60 % (59,7 %) erreichen mindestens ein moderates oder besseres Ergebnis, nicht unter 10 %.",
        },
      ],
      explanation:
        "Molstrom et al. (2022) zeichnen ein differenziertes, realistisches Bild: Recovery ist bei knapp einem Viertel (24,2 %) real, zugleich bleiben 40,3 % schwer beeinträchtigt (Skript 5, S. 48).",
      searchTerms: ["Molstrom", "59.7%", "24.2%", "40.3 %"],
    },
    {
      id: "lz4-q17",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 52,
      pageLabel: "Skript 5 · S. 52",
      type: "single",
      prompt:
        "Welche epidemiologische Darstellung zur Schizophrenie entspricht exakt den Angaben in Skript 5 (S. 52)?",
      options: [
        "Prävalenz 5–8 %, stark kulturabhängig; Frauen erkranken im Mittel deutlich früher als Männer.",
        "Prävalenz 0,1 %, Beginn meist ab 50 Jahren; Männer und Frauen haben je nur einen späten Gipfel.",
        "Prävalenz 3–4 %, Frauen dreimal häufiger betroffen; Erkrankungsgipfel liegt klar vor dem 14. LJ.",
        "Prävalenz 0,7–1 % kulturunabhängig, ~50:50; Männer früher, Frauen 2 Gipfel (20–29 & 30–39).",
        "Prävalenz 10 %, v. a. in Industriestaaten; Männer erkranken erst ab dem 40. Lebensjahr erstmals.",
      ],
      answer: 3,
      explanation:
        "Skript 5 (S. 52): Lebenszeitprävalenz 0,7–1 % relativ unabhängig von Kultur/Herkunft; Erkrankungsgipfel ~20–25 J.; Geschlechterverteilung ~50:50 (Männer wohl etwas häufiger und früher erkrankt: Median 20–29 J.; Frauen mit erstem Gipfel 20–29 J. und zweitem Gipfel 30–39 J.).",
      searchTerms: ["0.7-1 %", "20-25 Jahre", "zweite bei 30-39", "Kultur und Herkunft"],
    },
    {
      id: "lz4-q18",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 53,
      pageLabel: "Skript 5 · S. 50 & 53",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Komorbiditäten, Mortalität und Differenzialdiagnose der Schizophrenie (Skript 5, S. 50 & 53):",
      statements: [
        {
          text: "Bei der Abgrenzung zwischen Schizophrenie, schizoaffektiver Störung und psychotischer Manie oder Depression bringt oft erst die Verlaufsbeobachtung Klarheit.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 50): Zusätzliche Verlaufsinformationen (symptomfreie Phasen, Dauer) sind oft entscheidend.",
        },
        {
          text: "Substanzstörungen sind extrem häufig komorbid: Alkoholmissbrauch betrifft rund 57 % der männlichen Betroffenen, Drogenmissbrauch (v. a. Cannabis/Kokain) 21–41 %.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 53): Exakt diese Zahlen sind auf Folie 53 aufgeführt.",
        },
        {
          text: "Die erhöhte Mortalität beruht u. a. auf Suiziden (ca. 4,9 %), Verkehrsunfällen sowie häufigen unbehandelten und metabolischen körperlichen Erkrankungen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 53): Auch Gewichtszunahme durch körperliche Inaktivität und Antipsychotika sowie mangelnde Behandlungsadhärenz tragen bei.",
        },
        {
          text: "Auch Depressionen, Angststörungen (insbesondere Panikstörungen und PTBS) sowie Zwangsstörungen treten bei Schizophrenie häufig komorbid auf.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 53): Depressionen, Angst- (insb. Panik/PTBS) und Zwangsstörungen stehen ganz oben auf der Komorbiditätsliste. (Achtung: 4/4 richtig ist bei Kprim möglich!)",
        },
      ],
      explanation:
        "Hohe Sucht- und Affektkomorbidität, somatisch-metabolische Risiken und die Bedeutung des Längsschnittverlaufs für die Differenzialdiagnose sind zentral für Block 4 (Skript 5, S. 50 & 53).",
      searchTerms: ["Verlaufsbeobachtung", "57 %", "4.9 %", "Metabolische Erkrankungen"],
    },
    {
      id: "lz4-q19",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 48,
      pageLabel: "Skript 5 · S. 48 (+ Skript 6 · S. 20)",
      type: "single",
      prompt:
        "Wie ist «Recovery» beim Langzeitverlauf einer Schizophrenie gemäss der Studien-Definition in Skript 6 (S. 20, zu Skript 5 S. 48) genau definiert?",
      options: [
        "Das vollständige Absetzen aller Antipsychotika über mindestens vier Wochen nach Klinikentlassung.",
        "Klinische Remission (keine/leichte Symptome) UND soziale Remission, mind. eine davon ≥ 2 Jahre.",
        "Lediglich fehlende stationäre Einweisungen innerhalb der letzten sechs Monate nach Erstmanifestation.",
        "Vorliegen einer guten sozialen Integration bei unverändert floriden täglichen Wahnvorstellungen.",
        "Reine subjektive Zufriedenheit ohne Berücksichtigung von Beruf, Selbstständigkeit oder Symptomen.",
      ],
      answer: 1,
      explanation:
        "Skript 6 (S. 20) präzisiert die Recovery-Definition aus Molstrom et al. (2022): Sowohl klinische Remission (fehlende/leichte/grenzwertige Symptome ohne wesentliche Verhaltensbeeinflussung) als auch soziale Remission (gute soziale Funktion, Arbeit, Selbstständigkeit), wobei mindestens eine Komponente ≥ 2 Jahre anhält.",
      searchTerms: ["Recovery", "Clinical remission", "Social remission", "two years"],
    },

    // =========================================================================
    // DEMENZ — LZ 4.3 (Skript 5, S. 55–70 + Skript 6 S. 17 & 21)
    // =========================================================================
    {
      id: "lz4-q20",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 59,
      pageLabel: "Skript 5 · S. 59 (+ Skript 6 · S. 17)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den allgemeinen Definitions- und Diagnosekriterien einer Demenz (Skript 5, S. 59):",
      statements: [
        {
          text: "Eine Demenz ist ein Syndrom infolge einer meist chronischen oder fortschreitenden Hirnerkrankung mit Störung vieler höherer kortikaler Funktionen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 59): Betroffen sind u. a. Gedächtnis, Denken, Orientierung, Auffassung, Rechnen, Lernfähigkeit, Sprache und Urteilsvermögen.",
        },
        {
          text: "Das Bewusstsein ist bei einer Demenz grundsätzlich nicht getrübt (ausgenommen mögliche spätere Krankheitsstadien), und die Symptome bestehen > 6 Monate.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 59): Klares Bewusstsein (wichtig zur Abgrenzung vom Delir!) und Dauer > 6 Monate sind Kernkriterien.",
        },
        {
          text: "Veränderungen der emotionalen Kontrolle, des Sozialverhaltens oder der Motivation treten bei einer Demenz typischerweise erst nach jahrelangem Gedächtnisverlust auf.",
          correct: false,
          reason: "Falsch (Skript 5, S. 59): Solche Veränderungen treten ausdrücklich «gelegentlich auch vor kognitiven Symptomen auf».",
        },
        {
          text: "Ein plötzlich einsetzender Verwirrtheitszustand mit ausgeprägter Bewusstseinstrübung über 3 Tage erfüllt bereits die allgemeinen Demenzkriterien.",
          correct: false,
          reason: "Falsch (Skript 5, S. 59 & 69): Akuter Beginn mit Bewusstseinstrübung spricht für ein Delir, nicht für eine Demenz (> 6 Monate, klares Bewusstsein).",
        },
      ],
      explanation:
        "Die allgemeinen Demenzkriterien (kortikale Funktionen, klares Bewusstsein, > 6 Monate, emotionale/motivationale Vorläufer; Skript 5, S. 59) bilden das Fundament für Block 4.",
      searchTerms: ["Was ist eine Demenz", "Bewusstsein ist nicht getrübt", ">6 Monate", "emotionalen Kontrolle"],
    },
    {
      id: "lz4-q21",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 62,
      pageLabel: "Skript 5 · S. 62 (+ Skript 6 · S. 21)",
      type: "single",
      prompt:
        "Wie werden Demenzen beim Übergang von der ICD-10 (F0) zur ICD-11 strukturell neu eingeordnet (Skript 5, S. 62)?",
      options: [
        "Demenzen werden in der ICD-11 vollständig aus den psychischen Störungen in die Geriatrie verschoben.",
        "Demenzen und Depressionen werden im Alter zu einer einzigen gemeinsamen Diagnose zusammengelegt.",
        "Aufteilung in neurokognitive und sekundäre Störungen; Demenz steht neu in Kapitel 06 UND Kapitel 08.",
        "In der ICD-11 wird nur noch die vaskuläre Demenz kodiert; die Alzheimer-Demenz entfällt als Kategorie.",
        "Die Biomarker-Definition steht neu in Kapitel 06, das psychopathologische Syndrom dagegen in Kapitel 08.",
      ],
      answer: 2,
      explanation:
        "Skript 5 (S. 62): F0 teilt sich in neurokognitive Störungen und sekundär bedingte («organische») psychische Störungen; Demenzen stehen neu doppelt — in Kapitel 06 (psychopathologisches Syndrom/Dysfunktion) UND Kapitel 08 (Nervensystem: Biomarker/Pathophysiologie). Die exakten ICD-11-Kürzel müssen laut Skript 6 S. 21 nicht auswendig gelernt werden.",
      searchTerms: ["Neurokognitive Störungen", "Kapitel 06", "Kapitel 08", "Biomarker"],
    },
    {
      id: "lz4-q22",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 64,
      pageLabel: "Skript 5 · S. 63–65",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische bzw. pathophysiologische Merkmal dem passenden Demenzstadium bzw. Demenztyp (Skript 5, S. 63–65) zu.",
      pairs: [
        {
          left: "Zunehmende Gedächtnisstörungen, Interessenverlust an Hobbys, Wortfindungsstörungen, Verwechseln von Ereignissen (z. B. Autofahren aufgeben).",
          right: "Leichte Alzheimer-Demenz",
        },
        {
          left: "Zunehmend antriebsarm, Angehörige nicht mehr erkennbar, gelegentlich aggressiv-agitierte Phasen, gestörter Schlaf-Wach-Rhythmus, beginnende Harninkontinenz.",
          right: "Mittelgradige Alzheimer-Demenz",
        },
        {
          left: "Primär degenerative zerebrale Erkrankung mit unbekannter Ätiologie, meist schleichendem Beginn und stetigem Verlauf über Jahre.",
          right: "Demenz bei Alzheimer-Krankheit (Grundprinzip)",
        },
        {
          left: "Folge einer Hirninfarzierung durch Gefässerkrankung (inkl. Hypertonie); meist kleine Infarkte, die sich in ihrer Wirkung kumulieren.",
          right: "Vaskuläre Demenz",
        },
      ],
      explanation:
        "Skript 5 (S. 63–65) grenzt das klinische Bild der leichten und mittelgradigen Alzheimer-Demenz sowie die Pathophysiologie der vaskulären Demenz übersichtlich voneinander ab.",
      searchTerms: ["Leichte Alzheimer Demenz", "Mittelgradige Alzheimer Demenz", "Vaskuläre Demenz", "Infarzierung"],
    },
    {
      id: "lz4-q23",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 65,
      pageLabel: "Skript 5 · S. 63 & 65",
      type: "single",
      prompt:
        "Welche Ursache und welches Schädigungsmuster charakterisieren die vaskuläre Demenz gemäss Skript 5 (S. 65)?",
      options: [
        "Akuter Vitamin-B1-Mangel bei chronischem Alkoholismus mit reversibler Augenmuskellähmung.",
        "Primär degenerative Hirnerkrankung unbekannter Ätiologie ohne Beteiligung von Blutgefässen.",
        "Ergebnis kumulierender kleiner Hirninfarkte infolge vaskulärer Erkrankung (inkl. Hypertonie).",
        "Rein funktionelle Gedächtnisstörung im Rahmen einer schweren depressiven Episode ohne Hirnschaden.",
        "Angeborene Stoffwechselstörung, die überwiegend bereits vor dem 30. Lebensjahr erstmals ausbricht.",
      ],
      answer: 2,
      explanation:
        "Skript 5 (S. 65): Die vaskuläre Demenz resultiert aus Infarzierungen des Gehirns infolge vaskulärer Erkrankungen inkl. zerebrovaskulärer Hypertonie; die meist kleinen Infarkte kumulieren in ihrer Wirkung (Beginn gewöhnlich im späteren Lebensalter).",
      searchTerms: ["Infarzierung", "Hypertonie", "kumulieren", "Vaskuläre Demenz"],
    },
    {
      id: "lz4-q24",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 66,
      pageLabel: "Skript 5 · S. 66",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu Häufigkeit und Ursachenverteilung von Demenzen stimmt mit Skript 5 (S. 66, S3-Leitlinie) überein?",
      options: [
        "Exponentielle Alterszunahme (80–84 J.: 13–16 %), Frauen häufiger; 60–80 % Alzheimer, 5–10 % vask.",
        "Lineare Abnahme ab dem 75. Lebensjahr; Männer deutlich häufiger; 60 % vaskulär, 15 % Alzheimer.",
        "Gleichbleibende Rate von 5 % über alle Altersstufen ab 40 Jahren; Männer und Frauen exakt gleich.",
        "Über 50 % der über 65-Jährigen sind bereits erkrankt; vaskuläre Demenzen machen 80 % aus.",
        "Frauen erkranken nur halb so oft wie Männer; bei 80–84-Jährigen liegt die Prävalenz unter 2 %.",
      ],
      answer: 0,
      explanation:
        "Skript 5 (S. 66): Exponentielle Zunahme mit dem Alter (bei 80–84 Jahren 13–16 % der Bevölkerung), Frauen häufiger betroffen als Männer; Ursachen: 60–80 % Alzheimer-Krankheit und 5–10 % vaskuläre Demenz.",
      searchTerms: ["Exponentielle Zunahme", "13-16%", "60-80%", "5-10%"],
    },
    {
      id: "lz4-q25",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 69,
      pageLabel: "Skript 5 · S. 69–70",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Differenzialdiagnose und Verlauf von Demenzerkrankungen (Skript 5, S. 69–70):",
      statements: [
        {
          text: "Depressionen (Pseudodemenz) und Delir gelten im Skript als vernachlässigbar und zählen nicht zu den psychiatrischen Differenzialdiagnosen einer Demenz.",
          correct: false,
          reason: "Falsch (Skript 5, S. 69): Depression (Pseudodemenz) und Delir sind genau die zwei zentralen psychiatrischen Differenzialdiagnosen der Demenz.",
        },
        {
          text: "Eine Demenzerkrankung verläuft keineswegs nur progredient — sie kann progredient, konstant oder reversibel verlaufen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 70): «Eine Demenzerkrankung kann progredient, konstant oder reversibel sein.»",
        },
        {
          text: "Potenziell reversible Ursachen wie ein Normaldruck-Hydrozephalus oder ein Vitamin-B12-Mangel sind bei Demenzen ausgeschlossen (unter 0,1 % aller Fälle).",
          correct: false,
          reason: "Falsch (Skript 5, S. 70): Bis zu 10 % aller Demenzen haben eine potenziell reversible, bei rechtzeitigem Beginn behandelbare Ursache.",
        },
        {
          text: "Somatische Vorerkrankungen spielen differenzialdiagnostisch bei Verdacht auf Demenz keine Rolle und müssen nicht abgeklärt werden.",
          correct: false,
          reason: "Falsch (Skript 5, S. 69–70): «Viele somatische Erkrankungen» müssen abgeklärt werden — gerade auch wegen der bis zu 10 % potenziell reversiblen Ursachen.",
        },
      ],
      explanation:
        "Die konsequente Abgrenzung gegen Depression (Pseudodemenz), Delir und behandelbare somatische Ursachen (bis 10 % reversibel) ist klinisch entscheidend (Skript 5, S. 69–70).",
      searchTerms: ["Pseudodemenz", "Delir", "10%", "Normaldruck-Hydrozephalus", "Vitamin-B12-Mangel"],
    },
    {
      id: "lz4-q26",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 70,
      pageLabel: "Skript 5 · S. 70",
      type: "single",
      prompt:
        "Welcher Anteil aller Demenzen weist laut Skript 5 (S. 70) eine potenziell reversible Ursache auf, und welche zwei Beispiele werden genannt?",
      options: [
        "Rund 40 % aller Demenzen — beispielsweise Alzheimer-Krankheit im Frühstadium oder Schizophrenie.",
        "Weniger als 0,5 % aller Demenzen — und nur durch hochdosierte Antidepressiva günstig beeinflussbar.",
        "Rund 25 % aller Demenzen — beispielsweise vaskuläre Infarkte und chronische Panikstörungen.",
        "Bis zu 10 % aller Demenzen — z. B. Normaldruck-Hydrozephalus oder Vitamin-B12-Mangel.",
        "Rund 60 % aller Demenzen — sofern im ersten Jahr eine reine Gesprächstherapie durchgeführt wird.",
      ],
      answer: 3,
      explanation:
        "Skript 5 (S. 70): Bis zu 10 % aller Demenzen haben eine potenziell reversible Ursache (z. B. Normaldruck-Hydrozephalus oder Vitamin-B12-Mangel — beides behandelbar bei rechtzeitigem Beginn).",
      searchTerms: ["10%", "Normaldruck-Hydrozephalus", "Vitamin-B12-Mangel", "reversibel"],
    },
    {
      id: "lz4-q27",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 59,
      pageLabel: "Skript 5 · S. 59, 66, 69–70",
      type: "match",
      prompt:
        "Ordnen Sie jeden zentralen Kennwert bzw. jedes Abgrenzungsmerkmal zur Demenz (Skript 5) der passenden Beschreibung zu.",
      pairs: [
        {
          left: "Mindestdauer der kognitiven Symptome gemäss allgemeinen Demenzkriterien",
          right: "> 6 Monate (ohne Bewusstseinstrübung)",
        },
        {
          left: "Anteil der Alzheimer-Krankheit an allen Demenzsyndromen",
          right: "60–80 %",
        },
        {
          left: "Anteil der vaskulären Demenz an allen Demenzsyndromen",
          right: "5–10 %",
        },
        {
          left: "Anteil aller Demenzen mit potenziell reversibler Ursache (z. B. Vitamin B12)",
          right: "bis zu 10 %",
        },
        {
          left: "Prävalenz in der Altersgruppe der 80- bis 84-Jährigen",
          right: "13–16 %",
        },
      ],
      explanation:
        "Diese fünf Kernwerte aus Skript 5 (S. 59, 66, 70) fassen Diagnostik, Ursachenverteilung, Reversibilität und Altersabhängigkeit der Demenz kompakt zusammen.",
      searchTerms: [">6 Monate", "60-80%", "5-10%", "13-16%"],
    },

    // =========================================================================
    // DIAGNOSTIK-SYNTHESE & PRÜFUNGS-Q&A — LZ 4.4 (Skript 6, S. 3–23)
    // =========================================================================
    {
      id: "lz4-q28",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 3,
      pageLabel: "Skript 6 · S. 3–5",
      type: "match",
      prompt:
        "Skript 6 (S. 3–5) gibt eine Übersicht über deutschsprachige strukturierte diagnostische Interviews. Ordnen Sie jede Gruppe ihrem Einsatzbereich zu.",
      pairs: [
        {
          left: "Mini-DIPS Open Access (Margraf & Cwik, 2017)",
          right: "Diagnostisches Kurzinterview bei psychischen Störungen (Erwachsene, frei zugänglich)",
        },
        {
          left: "SCID-5-PD, SCID-5-AMPD, STiP-5.1, VDS30-Int, IPDE",
          right: "Erwachsenen-Interviews mit Fokus auf Persönlichkeitsstörungen / -funktionen",
        },
        {
          left: "CIDI, DIA-X-5, DIPS, MINI",
          right: "Breite strukturierte Diagnostik-Interviews für den Erwachsenenbereich",
        },
        {
          left: "DAWBA, K-SADS, Kinder-DIPS, MINI-KID, DISYPS-ILF",
          right: "Strukturierte Interviews für den Kinder- und Jugendbereich",
        },
        {
          left: "Baby-DIPS, DIPA, SIVA (0–6)",
          right: "Spezifische Interviews für Säuglings-, Kleinkind- und Vorschulalter",
        },
      ],
      explanation:
        "Die Übersicht auf Skript 6 (S. 3–5) trennt praxisnah zwischen offenen Kurzinterviews (Mini-DIPS), breiten Erwachsenen-Interviews, PS-spezifischen Verfahren sowie Kinder-/Jugend- und Vorschul-Interviews.",
      searchTerms: ["Mini-DIPS", "CIDI", "DIA-X-5", "DAWBA", "Baby-DIPS"],
    },
    {
      id: "lz4-q29",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 5,
      pageLabel: "Skript 6 · S. 4–5",
      type: "single",
      prompt:
        "Welche Gruppe nennt ausschliesslich diagnostische Interviews aus dem Kinder- und Jugendbereich gemäss Skript 6 (S. 5)?",
      options: [
        "CIDI, DIA-X-5, SCID-5-CV, IPDE und GMHAT-PC aus der klinischen Standarddiagnostik.",
        "Mini-DIPS, SCID-5-PD, STiP-5.1, PsyPAM sowie PAS-DD für das junge Erwachsenenalter.",
        "DIAMOND, VDS30-Int, SCID-5-AMPD, MINI sowie das Diagnostische Interview DIPS.",
        "DAWBA, DIPA, DISYPS-ILF, K-SADS, Kinder-DIPS, MINI-KID, SIVA (0–6) und Baby-DIPS.",
        "AMDP-System, ICD-10-Taschenführer, S3-Leitlinie Depression sowie der Global-Burden-Index.",
      ],
      answer: 3,
      explanation:
        "Alle acht Verfahren (DAWBA, DIPA, DISYPS-ILF, K-SADS, Kinder-DIPS, MINI-KID, SIVA 0–6 und Baby-DIPS) sind exakt auf Skript 6, S. 5 als Kinder- und Jugendinterviews aufgeführt.",
      searchTerms: ["Kinder- und Jugendbereich", "DAWBA", "K-SADS", "MINI-KID", "SIVA"],
    },
    {
      id: "lz4-q30",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 10,
      pageLabel: "Skript 6 · S. 10, 14–15, 18 & 21",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende methodische und fachliche Klarstellungen aus der Abschluss-Vorlesung (Skript 6, S. 10–21):",
      statements: [
        {
          text: "Die Vorgabe «nur klinisches Erscheinungsbild» bedeutet, typische Symptome und das Kernbild zu kennen, ohne exakte ICD-10-Kriterienlisten auswendig zu lernen.",
          correct: true,
          reason: "Korrekt (Skript 6, S. 10): Verdeutlicht am Beispiel F34.0 Zyklothymia.",
        },
        {
          text: "Für die Prüfung sollten die grossen ICD-10-Störungsbereiche (z. B. F3) bekannt sein, nicht jedoch spezifische alphanumerische ICD-11-Kürzel wie 6D80.",
          correct: true,
          reason: "Korrekt (Skript 6, S. 21): ICD-11-Kürzel müssen nicht auswendig gewusst werden.",
        },
        {
          text: "Welches die häufigste Substanzgebrauchsstörung in einer Übersicht ist, hängt auch davon ab, welche Substanzen (z. B. Nikotinabhängigkeit) überhaupt mitgezählt werden.",
          correct: true,
          reason: "Korrekt (Skript 6, S. 14): Genau diese methodische Einordnung erklärt abweichende Rangfolgen zwischen Quellen.",
        },
        {
          text: "Liquormarker für die Alzheimer-Krankheit sowie die NIA-/AA-Kriterien müssen gemäss Skript 6 für die KP1-Prüfung detailliert beherrscht werden.",
          correct: false,
          reason: "Falsch (Skript 6, S. 21): Beides wurde in der Q&A-Runde ausdrücklich mit «Nein» als nicht prüfungsrelevant ausgeschlossen.",
        },
      ],
      explanation:
        "Die Abschluss-Vorlesung (Skript 6) klärt sowohl methodische Stolpersteine (Substanzzählung, Altersgruppen in Prävalenzdaten) als auch klare Abgrenzungen des KP1-Prüfungsumfangs.",
      searchTerms: ["nur klinisches Erscheinungsbild", "Nikotinabhängigkeit", "6D80", "Liquormarker"],
    },
    {
      id: "lz4-q31",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 17,
      pageLabel: "Skript 6 · S. 10, 13, 17–21",
      type: "match",
      prompt:
        "Ordnen Sie jede diagnostische bzw. methodische Frage aus dem Q&A-Teil von Skript 6 der jeweils zutreffenden Einordnung zu.",
      pairs: [
        {
          left: "F34.0 Zyklothymie, F34.1 Dysthymie, F45.0–F45.4 und F10.0–F10.5",
          right: "Klinisches Erscheinungsbild (bzw. Klassifikationslogik), keine exakten Kriterienzahlen",
        },
        {
          left: "Allgemeine Kriterien für spezifische Persönlichkeitsstörungen (F60) und für Demenz",
          right: "Gehören zum verbindlichen Kernwissen (zuzüglich genannter Erscheinungsbilder/Typen)",
        },
        {
          left: "Entstehungsmodelle bei Alkohol/Essstörungen, IPDE/SKID-Skalen, Liquormarker, ICD-11-Codes",
          right: "Ausdrücklich nicht Bestandteil des KP1-Prüfungsstoffs",
        },
        {
          left: "Störungsbeginn vs. Gesamtprävalenz bei Zwangsstörungen (Skript 3, S. 72 vs. S. 73)",
          right: "Gesamtprävalenz ~gleich (S. 72), aber Jungen erkranken im Schnitt früher (S. 73)",
        },
        {
          left: "Höhere Prozentprävalenz bei kleinerer absoluter Fallzahl in Europa (Wittchen, S. 15)",
          right: "Erklärt sich durch unterschiedliche einbezogene Altersgruppen je Störung",
        },
      ],
      explanation:
        "Diese fünf Klärungen aus Skript 6 (S. 10–21) fassen die häufigsten Rückfragen und Missverständnisse aus allen vier Themenblöcken zusammen.",
      searchTerms: ["Fragen Block 4", "Altersgruppen", "Störungsbeginn", "nicht prüfungsrelevant"],
    },
    {
      id: "lz4-q32",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 8,
      pageLabel: "Skript 6 · S. 8 (+ Synthese Skript 3–5)",
      type: "single",
      prompt:
        "Welcher übergeordnete Trend zieht sich in den KP1-Vorlesungen (Skript 3–6) als roter Faden durch die wichtigsten Änderungen von ICD-10 zu ICD-11?",
      options: [
        "Rückkehr zu streng kategorialen Symptomzählungen ohne Berücksichtigung von Funktionsbeeinträchtigung.",
        "Trennung von Kinder- und Erwachsenendiagnosen in komplett getrennte, unverbundene Alterskapitel.",
        "Verpflichtende Einführung von Blut- und Liquormarkern für sämtliche affektive und Angststörungen.",
        "Vollständige Abschaffung aller psychotischen, neurokognitiven und stressassoziierten Diagnosekategorien.",
        "Mehr dimensionale Schweregrade/Specifier sowie neue Bilder wie kPTBS, BED und Verhaltenssüchte.",
      ],
      answer: 4,
      explanation:
        "Über alle Blöcke hinweg prägt die ICD-11 ein klarer roter Faden: mehr Dimensionalität & Schweregrad-/Verlaufsspecifier (Depression, PS, somatische Belastungsstörung, Schizophrenie), Lebensspannen-Perspektive («lifetime axis»), Entstigmatisierung und klinisch relevante neue Kategorien (kPTBS, anhaltende Trauer, BED, ARFID, Verhaltenssüchte).",
      searchTerms: ["Unterschiede in der ICD-11", "Specifier", "Rückblick: Erreichen Lernziele"],
    },
  ];
})();
