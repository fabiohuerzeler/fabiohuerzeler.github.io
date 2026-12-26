/* ============================================================================
 * KP1 Lernziele — Prüfungsnahes Fragenpaket Block 2 (Skript 3)
 * 48 anspruchsvolle Fragen über alle 6 Block-2-Lernziele (je 8 Fragen pro LZ)
 * ZHAW-Niveau: klinische Vignetten, ICD-10/11-Fallen, keine Wort-Spoiler
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B2 = [
    // =========================================================================
    // LZ 2.1: Affektive Störungen allgemein (S. 16–20 + Skript 6 S. 10 & 12)
    // =========================================================================
    {
      id: "lz2-q01",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19 (+ Skript 6 · S. 10)",
      type: "single",
      prompt:
        "Eine 38-jährige Patientin berichtet über seit über drei Jahren bestehende, wechselnde Phasen: Mal fühle sie sich wochenlang niedergeschlagen und kraftlos, dann wieder mehrere Tage auffallend tatendurstig, redselig und optimistisch. Keine Phase war je so stark, dass ihre Berufstätigkeit ernsthaft beeinträchtigt gewesen wäre. Welche Diagnose entspricht diesem Erscheinungsbild am ehesten?",
      options: [
        "F34.1 Dysthymia",
        "F34.0 Zyklothymia",
        "F31.0 Bipolare affektive Störung, gegenwärtig hypomanische Episode",
        "F33.0 Rezidivierende depressive Störung, gegenwärtig leichte Episode",
        "F30.0 Hypomanie als isolierte affektive Episode",
      ],
      answer: 1,
      explanation:
        "F34.0 Zyklothymia (Skript 3 S. 19 & Skript 6 S. 10) bezeichnet eine anhaltende Stimmungsinstabilität mit zahlreichen Perioden leichter depressiver Verstimmungen und leichter Gehobenheit/Hypomanien, die nie die Schwere oder Dauer für eine bipolare Störung (F31) oder rezidivierende Depression (F33) erreichen.",
      searchTerms: ["Zyklothymia", "F34.0", "Instabilität der Stimmung", "Hypomanien"],
    },
    {
      id: "lz2-q02",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 17–19 (+ Skript 6 · S. 10)",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Verlaufsmuster der jeweils zutreffenden affektiven Diagnose nach ICD-10 zu.",
      pairs: [
        {
          left: "Erstmalige, seit vier Wochen anhaltende gedrückte Stimmung mit Interessenverlust, Antriebsmangel, Schuldgefühlen und Früherwachen.",
          right: "F32 Depressive Episode",
        },
        {
          left: "Über mehr als zwei Jahre bestehende chronische gedrückte Verstimmung, die meist nicht die volle Schwere einer mittelgradigen Episode erreicht.",
          right: "F34.1 Dysthymia",
        },
        {
          left: "Über Jahre anhaltendes Auf und Ab zwischen subklinischer Niedergeschlagenheit und kurzen Phasen erhöhter Energie ohne schwere Episoden.",
          right: "F34.0 Zyklothymia",
        },
        {
          left: "Wiederholte ausgeprägte Tiefphasen mit Antriebsverlust über die letzten sechs Jahre, ohne dass jemals eine manische oder hypomanische Phase auftrat.",
          right: "F33 Rezidivierende depressive Störung",
        },
        {
          left: "Vor zwei Jahren eine schwere depressive Phase; aktuell seit zehn Tagen extrem euphorisch, kaum Schlafbedarf und grössenwahnhafte Geschäftspläne.",
          right: "F31 Bipolare affektive Störung",
        },
        {
          left: "Erstmalige, seit zwei Wochen bestehende massiv gehobene und gereizte Stimmung mit Rededrang, kaum Schlafbedarf und Selbstüberschätzung, ohne frühere depressive oder gehobene Episoden.",
          right: "F30 Manische Episode",
        },
      ],
      options: [
        "F30 Manische Episode",
        "F31 Bipolare affektive Störung",
        "F32 Depressive Episode",
        "F33 Rezidivierende depressive Störung",
        "F34.0 Zyklothymia",
        "F34.1 Dysthymia",
      ],
      explanation:
        "Skript 3 (S. 19) und Skript 6 (S. 10 & 12) grenzen akute Episoden (F30/F32), wiederkehrende unipolare Verläufe (F33), bipolare Verläufe (F31) und anhaltende subsyndromale Störungen (F34.0 Zyklothymia, F34.1 Dysthymia) klar gegeneinander ab.",
      searchTerms: ["Definition der affektiven Störungen", "Dysthymia", "Zyklothymia", "F31"],
    },
    {
      id: "lz2-q03",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 17–20 (+ Skript 6 · S. 12)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Systematik und Abgrenzung affektiver Störungen in der ICD-10 (Skript 3 & Skript 6):",
      statements: [
        {
          text: "Im Kapitel F3 stehen klinisch eine krankhafte Veränderung von Stimmung (Affektivität) und Aktivitätsniveau bzw. Antrieb im Vordergrund.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 19): Die Verschiebung von Stimmung (Depression vs. Gehobenheit/Gereiztheit) und Aktivitätsniveau bildet den gemeinsamen Kern aller affektiven Störungen.",
        },
        {
          text: "Eine einzelne erstmalige manische Episode ohne depressive Vorgeschichte wird in der ICD-10 unter F30 und noch nicht unter F31 kodiert.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 39): Erst ab mindestens zwei affektiven Episoden (mind. eine manisch/hypomanisch/gemischt) wird in der ICD-10 F31 vergeben — im Gegensatz zur ICD-11.",
        },
        {
          text: "Sobald eine Person zwei schwere depressive Episoden im Abstand von drei Jahren erlebt hat, wird in der ICD-10 die Diagnose F34.1 Dysthymia vergeben.",
          correct: false,
          reason: "Falsch (Skript 3, S. 19): Wiederholte depressive Episoden ohne Manie entsprechen F33 (Rezidivierende depressive Störung), während F34.1 eine jahrelange, chronisch-subsyndromale Verstimmung beschreibt.",
        },
        {
          text: "Unipolare depressive Störungen zeigen in der Bevölkerung ein deutlich ausgeglicheneres Geschlechterverhältnis als bipolare Störungen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 26 & 42): Es verhält sich genau umgekehrt — bei unipolaren Depressionen sind Frauen etwa doppelt so häufig betroffen, bei bipolaren Störungen gibt es keine Geschlechterunterschiede.",
        },
      ],
      explanation:
        "Die saubere Trennung zwischen F30, F31, F32, F33 und F34 sowie die gegenläufigen Geschlechtsverhältnisse (Depression 2:1 w:m vs. Bipolar ~1:1) sind klassische Prüfungsfallen.",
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
        "Welcher Befund gehört im Gegensatz zum depressiven Syndrom typischerweise zum manischen Syndrom, kann jedoch auch bei gereizter statt euphorischer Grundstimmung auftreten?",
      options: [
        "Verlangsamtes Denken mit ausgeprägtem Gefühl der Gefühllosigkeit, Rückzug und Entscheidungshemmung.",
        "Beschleunigter Gedankengang, Antriebssteigerung und überhöhte Selbsteinschätzung.",
        "Anhaltende frei flottierende Sorge um alltägliche Risiken mit motorischer Anspannung und Unruhe.",
        "Morgentief mit quälender Unfähigkeit, Freude an zuvor beliebten Aktivitäten zu empfinden.",
        "Wiederkehrende, als sinnlos erkannte Kontrollhandlungen zur Spannungsreduktion.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 17–19 & 37): Manische Phasen müssen nicht euphorisch sein — auch reizbar-dysphorische Stimmung in Kombination mit Antriebssteigerung, vermindertem Schlafbedürfnis, Ideenflucht und Selbstüberschätzung kennzeichnet die Manie.",
      searchTerms: ["Antriebssteigerung", "Selbstüberschätzung", "Ideenflucht", "Manie"],
    },
    {
      id: "lz2-q05",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19–20",
      type: "single",
      prompt:
        "Ein Patient leidet seit vier Jahren fast durchgehend an gedrückter Stimmung, Müdigkeit und Pessimismus, bewältigt aber seinen Beruf im Wesentlichen. Vor zwei Monaten trat zusätzlich eine schwere depressive Episode mit Suizidgedanken auf («Double Depression»). Welche Aussage trifft auf das Verhältnis von Dysthymia (F34.1) und depressiver Episode (F32/F33) zu?",
      options: [
        "Dysthymia schliesst eine gleichzeitige oder überlagerte depressive Episode diagnostisch grundsätzlich aus.",
        "Auf dem Boden einer Dysthymia können zusätzlich volle depressive Episoden auftreten, beide bleiben klinisch abgrenzbar.",
        "Dysthymia unterscheidet sich von F32 ausschliesslich dadurch, dass sie genetisch bedingt ist und nicht auf Psychotherapie anspricht.",
        "Sobald eine depressive Episode abklingt, geht sie definitionsgemäss immer in eine Dysthymia über.",
        "Dysthymia bezeichnet eine depressive Episode mit besonders kurzer Dauer von weniger als zwei Wochen.",
      ],
      answer: 1,
      explanation:
        "Dysthymia (F34.1, Skript 3 S. 19) ist chronisch (mind. 2 Jahre) und meist milder ausgeprägt als F32/F33, kann aber durch akute depressive Episoden überlagert werden («Double Depression»).",
      searchTerms: ["Dysthymia", "F34.1", "depressive Episode"],
    },
    {
      id: "lz2-q06",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19 & 42",
      type: "single",
      prompt:
        "Welche Aussage zur Geschlechtsverteilung im Kapitel der affektiven Störungen trifft gemäss Skript 3 zu?",
      options: [
        "Sowohl unipolare Depressionen als auch bipolare Störungen treten bei Frauen etwa doppelt so häufig auf wie bei Männern.",
        "Unipolare Depressionen betreffen Frauen rund doppelt so häufig wie Männer, während bei bipolaren Störungen keine Geschlechterunterschiede bestehen.",
        "Bipolare Störungen treten bei Männern doppelt so häufig auf wie bei Frauen, während unipolare Depressionen gleich verteilt sind.",
        "Geschlechtsunterschiede zeigen sich bei der Depression erst ab dem 60. Lebensjahr, im jungen Erwachsenenalter sind beide Geschlechter gleich betroffen.",
        "Dysthymia und manische Episoden betreffen nahezu ausschliesslich männliche Patienten, während Zyklothymia nur bei Frauen vorkommt.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 26 & 42): Bei unipolaren Depressionen sind Frauen doppelt so häufig betroffen (Frauen 10–25 %, Männer 8–12 % Lebenszeit); bei bipolaren Störungen bestehen hingegen keine Geschlechterunterschiede.",
      searchTerms: ["Frauen", "Geschlechterunterschiede", "Lebenszeit-Prävalenzraten"],
    },
    {
      id: "lz2-q07",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19 & 31",
      type: "kprim",
      prompt:
        "Ein Kliniker grenzt verschiedene Stimmungsveränderungen im Kapitel F3 und darüber hinaus ab. Beurteilen Sie folgende Aussagen:",
      statements: [
        {
          text: "Die meisten affektiven Störungen verlaufen episodisch bzw. neigen zu Rückfällen, wobei zwischen den Episoden häufig vollständige oder teilweise Remission auftritt.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 19 & 35): Episodischer Verlauf und Rezidivneigung sind kennzeichnend (75 % der Depressionen rezidivierend; auch bei Bipolar hohes Rezidivrisiko).",
        },
        {
          text: "Bei einer gemischten Episode (F31.6) wechseln manische und depressive Symptome rasch ab oder treten zeitgleich nebeneinander auf.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 19 & 39): Gemischte Episoden verbinden Merkmale beider Pole.",
        },
        {
          text: "Eine einzelne, vorübergehende depressive Verstimmung von fünf Tagen nach einer schweren Kündigung rechtfertigt im Regelfall sofort die Diagnose F32.1.",
          correct: false,
          reason: "Falsch (Skript 3, S. 23 & 31): Für F32 gilt grundsätzlich das 2-Wochen-Zeitkriterium (Ausnahme nur bei ungewöhnlich schweren, rasch auftretenden Symptomen); sonst eher normale Reaktion oder Anpassungsstörung.",
        },
        {
          text: "Psychotische Symptome (z. B. Schuld- oder Verarmungswahn) schliessen eine affektive Diagnose aus und erzwingen eine Schizophrenie-Diagnose.",
          correct: false,
          reason: "Falsch (Skript 3, S. 19 & 31): Sowohl schwere depressive Episoden (F32.3) als auch Manien (F30.2/F31.2) können mit psychotischen Symptomen einhergehen.",
        },
      ],
      explanation:
        "Episodizität, gemischte Episoden, Zeitkriterium vs. Belastungsreaktion sowie psychotische Ausprägungen innerhalb von F3 bilden das Grundgerüst der affektiven Klassifikation.",
      searchTerms: ["affektiven Störungen", "Verlauf", "F32", "F31"],
    },
    {
      id: "lz2-q08",
      goalId: "lz-2-aff-allg",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "Skript 3 · S. 19–20 (+ Skript 6 · S. 10)",
      type: "single",
      prompt:
        "Worin unterscheiden sich F34.0 Zyklothymia und F31 Bipolare affektive Störung im klinischen Erscheinungsbild am wesentlichsten?",
      options: [
        "Bei der Zyklothymia treten nur depressive Phasen ohne gehobene Stimmung auf, bei F31 hingegen nur manische Phasen.",
        "Bei der Zyklothymia erreichen die jahrelangen Schwankungen nicht den Schweregrad voller manischer oder schwerer depressiver Episoden.",
        "Die Zyklothymia beginnt erst nach dem 50. Lebensjahr, während bipolare Störungen ausschliesslich in der Adoleszenz auftreten.",
        "Bei der Zyklothymia stehen psychotische Wahnideen im Vordergrund, die bei bipolaren Störungen fehlen.",
        "Die Zyklothymia dauert maximal sechs Monate, während F31 mindestens zwei Jahre ohne Unterbruch bestehen muss.",
      ],
      answer: 1,
      explanation:
        "Zyklothymia (F34.0, Skript 3 S. 19 & Skript 6 S. 10) ist eine chronische (≥ 2 Jahre), subsyndromale Instabilität mit zahlreichen leichten depressiven und hypomanischen Perioden unterhalb der vollen F31-Schwelle.",
      searchTerms: ["Zyklothymia", "F34.0", "F31", "Instabilität"],
    },

    // =========================================================================
    // LZ 2.2: Unipolare Depression (S. 22–35)
    // =========================================================================
    {
      id: "lz2-q09",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 23,
      pageLabel: "Skript 3 · S. 23–25",
      type: "single",
      prompt:
        "Frau M. (57) berichtet erstmals seit zwei Monaten über fast durchgehend bedrückte Stimmung und rasche Ermüdbarkeit. Über den Besuch ihrer Enkelkinder könne sie sich aber noch freuen. Zusätzlich bestehen Konzentrationsprobleme, Früherwachen, Grübeln und zeitweise Todesgedanken. Welche ICD-10-Diagnose trifft am ehesten zu?",
      options: [
        "Keine depressive Episode, weil nicht alle drei Hauptsymptome erfüllt sind (Freudfähigkeit teilweise erhalten).",
        "F32.0 Leichte depressive Episode, da bei zwei Hauptsymptomen maximal eine leichte Ausprägung kodiert wird.",
        "F32.1 Mittelgradige depressive Episode (erstmalig, 2 Hauptsymptome und mindestens 3 Zusatzsymptome).",
        "F32.2 Schwere depressive Episode ohne psychotische Symptome, weil bereits zeitweise Todesgedanken bestehen.",
        "F33.1 Rezidivierende depressive Störung, gegenwärtig mittelgradige Episode, weil die Dauer über 4 Wochen liegt.",
      ],
      answer: 2,
      explanation:
        "In der ICD-10 (Skript 3 S. 23–25, vgl. E-Lerneinheit Frau M.) genügen für F32.1 genau 2 Hauptsymptome (gedrückte Stimmung + Ermüdbarkeit/Antriebsmangel; Interessen-/Freudverlust ist hier nicht voll erfüllt) plus 3–4 Zusatzsymptome. Da es die erste Episode ist, gilt F32 (nicht F33); F32.2 würde alle 3 Hauptsymptome verlangen.",
      searchTerms: ["F32.1", "Hauptsymptome", "Zusatzsymptome", "depressive Episode"],
    },
    {
      id: "lz2-q10",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 23,
      pageLabel: "Skript 3 · S. 23–25",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den diagnostischen Kriterien einer depressiven Episode (F32) nach ICD-10:",
      statements: [
        {
          text: "Für eine leichte und mittelgradige depressive Episode reichen mindestens zwei Hauptsymptome; erst für die schwere Episode sind alle drei Hauptsymptome erforderlich.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 23–25): Leicht = 2 Haupt + 2 Zusatz; Mittel = 2 Haupt + 3–4 Zusatz; Schwer = alle 3 Haupt + ≥ 4 Zusatz.",
        },
        {
          text: "Eine depressive Episode darf nach ICD-10 auch bei kürzerer Dauer als zwei Wochen diagnostiziert werden, wenn die Symptome ungewöhnlich schwer sind und sehr rasch auftreten.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 23–25): Die ICD-10 sieht diese explizite Ausnahme vom 2-Wochen-Zeitkriterium vor.",
        },
        {
          text: "In der ICD-10 wird der Schweregrad primär durch die subjektive Intensität jedes einzelnen Symptoms bestimmt, nicht durch das Abzählen von Haupt- und Zusatzsymptomen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 23 & 30): Genau umgekehrt — die ICD-10 zählt das Vorhandensein von Haupt- und Zusatzsymptomen; erst die ICD-11 gewichtet Intensität und Funktionsbeeinträchtigung.",
        },
        {
          text: "Wenn eine Person sich zwischendurch kurzzeitig aufhellen kann (z. B. beim Besuch von Angehörigen), schliesst dies eine depressive Episode nach ICD-10 automatisch aus.",
          correct: false,
          reason: "Falsch (Skript 3, S. 23): Betroffene müssen nicht pausenlos ohne jede Aufhellung traurig sein; entscheidend ist, dass die Kriterien überwiegend über mind. 2 Wochen erfüllt sind.",
        },
      ],
      explanation:
        "Die ICD-10-Schwellenregeln (2 vs. 3 Hauptsymptome, 2-Wochen-Ausnahme, Zähllogik vs. ICD-11-Gewichtung) entsprechen direkt dem Prüfungsniveau der E-Lerneinheit.",
      searchTerms: ["F32", "Hauptsymptome", "Zeitkriterium", "ICD-11"],
    },
    {
      id: "lz2-q11",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 30,
      pageLabel: "Skript 3 · S. 30",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den Neuerungen bei depressiven Störungen beim Übergang von der ICD-10 zur ICD-11 (Skript 3, S. 30):",
      statements: [
        {
          text: "Die Unterscheidung in Haupt- und Zusatzsymptome entfällt; stattdessen werden die Symptome in drei Cluster (affektiv, kognitiv-behavioral, neurovegetativ) gegliedert.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 30): Insgesamt mind. 5 von 10 Symptomen über mind. 2 Wochen, inkl. mind. eines Symptoms aus dem affektiven Cluster.",
        },
        {
          text: "Für die Schweregradbestimmung werden Symptome nicht mehr nur gezählt, sondern Symptomzahl, Symptomausprägung und Funktionsbeeinträchtigung gemeinsam bewertet.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 30): Das ist der entscheidende Paradigmenwechsel gegenüber der starren ICD-10-Zählregel.",
        },
        {
          text: "Die ICD-11 führt klinische Specifier ein (z. B. mit ausgeprägten Angstsymptomen, melancholisch, saisonales Muster, peripartaler Beginn).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 30): Zusatzkodierungen/Specifier ermöglichen eine klinisch präzisere Beschreibung.",
        },
        {
          text: "Das Mindestzeitkriterium einer depressiven Episode bleibt in der ICD-11 unverändert bei mindestens zwei Wochen (fast täglich, die meiste Zeit des Tages).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 30): Trotz neuer Cluster- und Schweregradlogik bleibt die 2-Wochen-Grenze unverändert bestehen.",
        },
      ],
      explanation:
        "Skript 3 (S. 30) zeigt die vier Kernpunkte der ICD-11-Depression: 3 Cluster statt Haupt-/Zusatzsymptome, Schweregrad inkl. Ausprägung & Funktionsbeeinträchtigung, Specifier und Beibehaltung der 2-Wochen-Grenze.",
      searchTerms: ["3 Cluster", "Haupt- und Zusatzkriterien", "Specifiern", "Funktionsbeeinträchtigung"],
    },
    {
      id: "lz2-q12",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 26,
      pageLabel: "Skript 3 · S. 26 & 35",
      type: "single",
      prompt:
        "Welche Kombination epidemiologischer Kennzahlen zur unipolaren Depression stimmt mit Skript 3 (S. 26, 32 & 35) vollständig überein?",
      options: [
        "Lebenszeitprävalenz 10–20 %, Frauen doppelt so häufig betroffen, Behandlungsquote rund 50 %, etwa 75 % verlaufen rezidivierend.",
        "Lebenszeitprävalenz 3–6 %, keine Geschlechterunterschiede, Behandlungsquote rund 80 %, etwa 75 % verlaufen einphasig.",
        "Lebenszeitprävalenz 10–20 %, Männer doppelt so häufig betroffen, Komorbidität rund 25 %, etwa 50 % verlaufen chronisch.",
        "Lebenszeitprävalenz 20–35 %, Frauen doppelt so häufig betroffen, Behandlungsquote rund 20 %, Suizidrisiko unter 2 %.",
        "Lebenszeitprävalenz 10–20 %, Frauen doppelt so häufig betroffen, Komorbidität rund 75 %, aber nur 25 % verlaufen rezidivierend.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 26, 32, 35): Lebenszeitprävalenz 10–20 % (Frauen 2× häufiger), Behandlungsquote 50 %, Komorbidität ~75 %, Verlauf: nur 25 % einphasig, 75 % rezidivierend, 15–30 % chronisch, Suizidrisiko 10–15 %.",
      searchTerms: ["Lebenszeit-Prävalenzraten", "Behandlungsquote", "rezidivierend", "75 %"],
    },
    {
      id: "lz2-q13",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 31,
      pageLabel: "Skript 3 · S. 31",
      type: "match",
      prompt:
        "Bei der Abklärung depressiver Symptome müssen zentrale Differenzialdiagnosen geprüft werden (Skript 3, S. 31). Ordnen Sie jedes Fallbild der passenden differenzialdiagnostischen Kategorie zu.",
      pairs: [
        {
          left: "Antriebslosigkeit, Gewichtszunahme und gedrückte Stimmung normalisieren sich nach Behandlung einer ausgeprägten Schilddrüsenunterfunktion.",
          right: "Organisch bedingte affektive Störung",
        },
        {
          left: "Vor drei Jahren bestand eine zweiwöchige Phase mit kaum Schlafbedarf, Ideenflucht und riskanten Einkäufen; jetzt liegt eine Depression vor.",
          right: "Bipolare affektive Störung",
        },
        {
          left: "Anhaltende körperliche und geistige Mattigkeit schon nach minimaler Anstrengung mit Muskelschmerzen und Reizbarkeit im Vordergrund.",
          right: "Neurasthenie / Erschöpfungssyndrom",
        },
        {
          left: "Starke Niedergeschlagenheit und Sehnsucht nach dem Tod der Mutter vor drei Wochen bei erhaltener Selbstachtung und wellenförmigem Verlauf.",
          right: "Normative Trauerreaktion",
        },
        {
          left: "Ausgeprägte depressive Symptomatik tritt zeitgleich mit schizophrenietypischen kommentierenden Stimmen und Verfolgungswahn auf.",
          right: "Schizoaffektive Störung",
        },
        {
          left: "Seit dem frühen Erwachsenenalter durchgehend rigider Perfektionismus, übersteigerte Gewissenhaftigkeit und Detailfixierung ohne abgrenzbare depressive Stimmungseinbrüche.",
          right: "Anankastische Persönlichkeitsstörung",
        },
      ],
      options: [
        "Organisch bedingte affektive Störung",
        "Bipolare affektive Störung",
        "Neurasthenie / Erschöpfungssyndrom",
        "Normative Trauerreaktion",
        "Schizoaffektive Störung",
        "Anankastische Persönlichkeitsstörung",
      ],
      explanation:
        "Skript 3 (S. 31) betont als zentrale Differenzialdiagnosen der Depression: organische Ursachen (z. B. Hypothyreose), bipolare Störungen, schizoaffektive Störungen, Trauer-/Anpassungsreaktionen, Demenz (Pseudodemenz) und Neurasthenie.",
      searchTerms: ["Differenzialdiagnostische Abgrenzung", "Neurasthenie", "schizoaffektive", "Trauerreaktionen"],
    },
    {
      id: "lz2-q14",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 31,
      pageLabel: "Skript 3 · S. 31–32",
      type: "single",
      prompt:
        "Warum wird eine unipolare Depression in der hausärztlichen Praxis gemäss Skript 3 (S. 26 & 31–32) häufig übersehen oder erst spät erkannt?",
      options: [
        "Weil Betroffene im Erstgespräch typischerweise eine euphorische Grundstimmung zeigen, die den Befund verdeckt.",
        "Weil häufig körperliche Beschwerden (Schlaf, Schmerz, Magen-Darm) im Vordergrund stehen und Komorbiditäten das Bild überlagern.",
        "Weil die ICD-10 erst ab einer Krankheitsdauer von mindestens sechs Monaten eine Behandlungsindikation vorsieht.",
        "Weil nur rund 10 % der Betroffenen an einer weiteren psychischen Störung leiden und daher selten Fachpersonen aufsuchen.",
        "Weil bei depressiven Episoden grundsätzlich keine kognitiven oder somatischen Begleitsymptome auftreten.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 26 & 31–32): Rund 50 % der Betroffenen bleiben unbehandelt; körperliche Symptome und Schlafstörungen stehen in der Primärversorgung oft im Vordergrund (somatisierte Präsentation), und ~75 % weisen Komorbiditäten (Angst, Substanz, Schmerz) auf.",
      searchTerms: ["vordergründig", "Schlafstörungen", "Komorbiditäten", "Behandlungsquote"],
    },
    {
      id: "lz2-q15",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 35,
      pageLabel: "Skript 3 · S. 26 & 35",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Verlauf, Chronifizierung und Suizidalität bei unipolaren Depressionen (Skript 3, S. 26 & 35):",
      statements: [
        {
          text: "Rund 75 % aller Betroffenen erleben lediglich eine einzelne depressive Episode, während nur etwa 25 % einen rezidivierenden Verlauf zeigen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 35): Es ist genau umgekehrt — nur etwa 25 % bleiben einphasig, rund 75 % verlaufen rezidivierend.",
        },
        {
          text: "Weniger als 5 % der unipolaren Depressionen nehmen im Langzeitverlauf einen chronischen Verlauf.",
          correct: false,
          reason: "Falsch (Skript 3, S. 35): Bei schätzungsweise 15–30 % der Betroffenen entwickelt sich ein chronischer Verlauf.",
        },
        {
          text: "Das Suizidrisiko ist gegenüber der Allgemeinbevölkerung massiv erhöht (etwa 10–15 % versterben durch Suizid, 20–60 % unternehmen einen Suizidversuch).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 26): Unipolare Depression zählt zu den wichtigsten Risikofaktoren für Suizidalität.",
        },
        {
          text: "Komorbiditäten sind bei unipolaren Depressionen eher die Ausnahme (unter 20 %), weshalb meist eine isolierte Monodiagnose vorliegt.",
          correct: false,
          reason: "Falsch (Skript 3, S. 32): Etwa 75 % der depressiven Patient:innen haben mindestens eine komorbide Störung (v. a. Angst-, Substanz-, somatoforme oder Persönlichkeitsstörungen).",
        },
      ],
      explanation:
        "Verlaufskennzahlen (25 % einphasig, 75 % rezidivierend, 15–30 % chronisch), hohes Suizidrisiko und 75 % Komorbidität charakterisieren die unipolare Depression (Skript 3, S. 26, 32, 35).",
      searchTerms: ["Verlauf depressiver Episoden", "einphasig", "15-30%", "Suizidrisiko"],
    },
    {
      id: "lz2-q16",
      goalId: "lz-2-aff-dep",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 23,
      pageLabel: "Skript 3 · S. 23–25",
      type: "single",
      prompt:
        "Welche Symptomgruppe gehört gemäss ICD-10 vollständig zu den DREI Hauptsymptomen einer depressiven Episode (F32) und NICHT zu den Zusatzsymptomen?",
      options: [
        "Depressive Stimmung, Schlafstörungen, Appetitverlust und Suizidgedanken.",
        "Depressive Stimmung, Interessen-/Freudverlust und verminderter Antrieb.",
        "Interessenverlust, vermindertes Selbstwertgefühl und Konzentrationsmangel.",
        "Antriebsmangel, Schuldgefühle und pessimistische Zukunftsperspektiven.",
        "Gedrückte Stimmung, Appetitminderung und psychomotorische Hemmung.",
      ],
      answer: 1,
      explanation:
        "Die exakt drei Hauptsymptome in der ICD-10 (Skript 3, S. 23–25) sind: (1) depressive Stimmung, (2) Interessenverlust und Freudlosigkeit sowie (3) Verminderung des Antriebs / erhöhte Ermüdbarkeit. Schlaf, Appetit, Konzentration, Selbstwert, Schuldgefühle, Zukunftsperspektive und Suizidgedanken sind Zusatzsymptome.",
      searchTerms: ["Hauptsymptome", "Zusatzsymptome", "F32", "Antrieb"],
    },

    // =========================================================================
    // LZ 2.3: Bipolare Störungen (S. 36–45)
    // =========================================================================
    {
      id: "lz2-q17",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 38,
      pageLabel: "Skript 3 · S. 37–38",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Entscheidungskriterium eindeutig der Hypomanie, der Manie oder der Zyklothymia nach ICD-10 (Skript 3, S. 19 & 37–38) zu.",
      pairs: [
        {
          left: "Mindestdauer von vier aufeinanderfolgenden Tagen mit leicht gehobener oder gereizter Stimmung.",
          right: "Hypomanie",
        },
        {
          left: "Mindestdauer von mindestens einer Woche (oder kürzer bei stationärer Behandlungsbedürftigkeit).",
          right: "Manie",
        },
        {
          left: "Das berufliche und soziale Funktionsniveau ist deutlich beeinträchtigt oder ganz unterbrochen.",
          right: "Manie",
        },
        {
          left: "Berufliche und soziale Alltagsbewältigung bleibt im Wesentlichen erhalten, es besteht keine Hospitalisierungspflicht.",
          right: "Hypomanie",
        },
        {
          left: "Psychotische Symptome wie Grössenwahn oder Halluzinationen können als Begleitmerkmal auftreten.",
          right: "Manie",
        },
        {
          left: "Über mindestens zwei Jahre anhaltende Stimmungsinstabilität mit zahlreichen Phasen leichter Depression und leicht gehobener Stimmung unterhalb voller Episodenschwellen.",
          right: "Zyklothymia",
        },
      ],
      options: [
        "Hypomanie",
        "Manie",
        "Zyklothymia",
      ],
      explanation:
        "Skript 3 (S. 37–38): Hypomanie (≥ 4 Tage, leichtere Ausprägung, keine Psychose, Funktionsniveau erhalten) vs. Manie (≥ 1 Woche oder Hospitalisierung, deutliche Funktionsbeeinträchtigung, psychotische Symptome möglich).",
      searchTerms: ["Hypomanie", "Manie", "4 aufeinanderfolgende Tage", "Funktionsniveau"],
    },
    {
      id: "lz2-q18",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 39,
      pageLabel: "Skript 3 · S. 37–39",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur manischen Episode und zur ICD-10-Diagnostik bipolarer Störungen (vgl. E-Lerneinheit & Skript 3, S. 37–39):",
      statements: [
        {
          text: "Durch die Ideenflucht erleben sich Betroffene in einer Manie oft als besonders leistungsfähig, beginnen vieles neu und zeigen häufig vermindertes Schlafbedürfnis.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 37): Die Gedankenbeschleunigung wird typischerweise ich-synton als Kreativität und Leistungsstärke erlebt — nicht als ich-dyston.",
        },
        {
          text: "Ideenflucht in der Manie wird von Betroffenen fast immer als ich-dyston und quälend erlebt, weshalb sie früh selbst Hilfe suchen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 37): Gerade die fehlende Krankheitseinsicht und das ich-syntone Erleben der Leistungssteigerung führen oft dazu, dass Angehörige statt der Betroffenen Hilfe initiieren.",
        },
        {
          text: "Eine Patientin mit aktueller manischer Episode und einer dokumentierten depressiven Episode vor vier Jahren erhält in der ICD-10 die Diagnose F31 (nicht F30).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 39): Sobald mindestens zwei affektive Episoden vorliegen (mind. eine manisch/hypomanisch/gemischt), greift F31.",
        },
        {
          text: "Wenn eine Person bereits früher eine manische Episode hatte und nun erneut manisch wird, wird in der ICD-10 erneut F30 vergeben, da es für wiederholte Manien keine bipolare Kodierung gibt.",
          correct: false,
          reason: "Falsch (Skript 3, S. 39): Auch zwei manische Episoden ohne dazwischenliegende Depression werden in der ICD-10 als F31 (Bipolare affektive Störung) klassifiziert.",
        },
      ],
      explanation:
        "Ich-syntones Erleben der Ideenflucht und die ICD-10-Regel für F30 vs. F31 (≥ 2 Episoden → F31, auch bei rein manischen Rezidiven) sind klassische ZHAW-Prüfungspunkte.",
      searchTerms: ["F30", "F31", "Ideenflucht", "mindestens zwei affektive Episoden"],
    },
    {
      id: "lz2-q19",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 41,
      pageLabel: "Skript 3 · S. 41",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den Veränderungen bei bipolaren Störungen von der ICD-10 zur ICD-11 (Skript 3, S. 41):",
      statements: [
        {
          text: "In der ICD-11 entfällt die eigenständige Diagnose «Manische Episode»; bereits eine einzige manische Episode reicht für die Diagnose einer Bipolar-I-Störung aus.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): Weil nach einer ersten Manie im Verlauf fast immer weitere Episoden folgen, entfällt die isolierte Kategorie F30.",
        },
        {
          text: "Die Kriterien der Manie werden in der ICD-11 enger gefasst: Neben euphorischer/gereizter/expansiver Stimmung muss zwingend auch erhöhte Aktivität bzw. Energie vorliegen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): Das Kriterium wird strenger (Stimmung UND erhöhte Aktivität/Energie), nicht lockerer.",
        },
        {
          text: "Die ICD-11 unterscheidet erstmals explizit zwischen Bipolar Typ I (mit Manie) und Bipolar Typ II (mit Hypomanie und depressiven Episoden).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): Analog zum DSM-5 wird Bipolar II als eigene Kategorie eingeführt.",
        },
        {
          text: "In der ICD-11 werden Zusatzspezifikationen (z. B. psychotische Symptome, Remissionsgrad) abgeschafft, um die Codierung zu vereinfachen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 41): Im Gegenteil bietet die ICD-11 detaillierte Nachkomma-Spezifikationen (z. B. Remission, Angst, Psychose).",
        },
      ],
      explanation:
        "Skript 3 (S. 41): Wegfall der Einzel-Manie, strengeres Energiekriterium, Einführung von Bipolar Typ II und detaillierte Specifier sind die vier Kernänderungen.",
      searchTerms: ["erhöhte Energie", "Typ II", "einzelnen manischen", "eigenständige diagnostische Kategorie"],
    },
    {
      id: "lz2-q20",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 42,
      pageLabel: "Skript 3 · S. 42",
      type: "single",
      prompt:
        "Warum vergehen bei bipolaren Störungen im Durchschnitt 5 bis 10 Jahre vom Erstbeginn (typisch 17–25 Jahre) bis zur korrekten Diagnosestellung (Skript 3, S. 42)?",
      options: [
        "Weil das erste Symptom fast immer eine ausgeprägte psychotische Manie ist, die zunächst als Demenz fehlgedeutet wird.",
        "Weil sie oft depressiv beginnt, Hypomanien ich-synton wirken und die Diagnose erst im Längsschnitt klar wird.",
        "Weil die ICD-10 eine Mindestbeobachtungsdauer von fünf Jahren vorschreibt, bevor F31 vergeben werden darf.",
        "Weil bipolare Störungen bei Männern erst nach dem 40. Lebensjahr erstmals manische Symptome zeigen.",
        "Weil komorbide Erkrankungen bei bipolaren Störungen extrem selten sind und die Betroffenen kaum Kontakt zum Gesundheitssystem haben.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 42 & 45): Bipolare Störungen beginnen oft depressiv, Hypomanien werden selten als Krankheit berichtet (ich-synton), und depressive Phasen dominieren die symptomatische Zeit — daher oft lange Fehldiagnose als unipolare Depression.",
      searchTerms: ["17-25", "5-10 Jahre", "Beurteilung im Verlauf", "depressive Phasen überwiegen"],
    },
    {
      id: "lz2-q21",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 42,
      pageLabel: "Skript 3 · S. 42–45",
      type: "single",
      prompt:
        "Welche Aussage zu Epidemiologie, Verlauf und Risiko bipolarer Störungen trifft gemäss Skript 3 (S. 42–45) NICHT zu?",
      options: [
        "Die Lebenszeitprävalenz liegt über das bipolare Spektrum bei etwa 3–6 % ohne relevante Geschlechterunterschiede.",
        "Betroffene verbringen im Langzeitverlauf rund 50 % der Zeit symptomatisch, wobei depressive Phasen klar überwiegen.",
        "Das lebenslange Rezidivrisiko ist sehr hoch und 25–50 % der Betroffenen unternehmen im Lebensverlauf einen Suizidversuch.",
        "Häufige Komorbiditäten umfassen Angststörungen, Substanzkonsumstörungen und ADHS.",
        "Manische Phasen überwiegen zeitlich deutlich gegenüber depressiven Phasen, was das Suizidrisiko senkt.",
      ],
      answer: 4,
      explanation:
        "Das Gegenteil ist richtig (Skript 3, S. 45): Depressive Phasen überwiegen zeitlich deutlich (~50 % der Zeit symptomatisch), und das Suizidrisiko gehört mit 25–50 % Suizidversuchen im Lebensverlauf zu den höchsten in der Psychiatrie.",
      searchTerms: ["3-6%", "50% der Zeit symptomatisch", "depressive Phasen überwiegen", "25-50%"],
    },
    {
      id: "lz2-q22",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 43,
      pageLabel: "Skript 3 · S. 43–44",
      type: "single",
      prompt:
        "Ein 23-jähriger Mann zeigt starke Impulsivität, Ablenkbarkeit, Rededrang und wechselnde Stimmung. Welche differenzialdiagnostische bzw. komorbide Konstellation ist bei bipolaren Störungen laut Skript 3 (S. 43) besonders bedeutsam?",
      options: [
        "ADHS, Substanzstörungen, Angststörungen sowie emotional-instabile Persönlichkeitsstörungen.",
        "Die Abgrenzung von einer rein somatoformen autonomen Funktionsstörung ohne affektive Beteiligung.",
        "Der Ausschluss einer Anorexia nervosa, da Gewichtsverlust das Hauptkriterium der Manie darstellt.",
        "Die Abgrenzung von einer Alzheimer-Demenz, weil bipolare Störungen primär Gedächtnisverlust verursachen.",
        "Der Ausschluss einer spezifischen Phobie, da diese am häufigsten mit Grössenwahn verwechselt wird.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 43–44) hebt als zentrale Komorbiditäten und Differenzialdiagnosen bipolarer Störungen ADHS, Substanzgebrauchsstörungen, Angststörungen, Borderline-Persönlichkeitsstörung und Schizophrenie/schizoaffektive Störungen hervor.",
      searchTerms: ["ADHS", "Komorbidität", "Substanz", "Borderline"],
    },
    {
      id: "lz2-q23",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 38,
      pageLabel: "Skript 3 · S. 37–39",
      type: "single",
      prompt:
        "Ein 29-jähriger Architekt schläft seit fünf Tagen nur drei Stunden pro Nacht, spricht schneller, wirkt ungewöhnlich kontaktfreudig und sprüht vor Ideen. Er erledigt seine Büroprojekte jedoch zuverlässig, zeigt keine psychotischen Symptome und benötigt keine stationäre Aufnahme. Früher hatte er bereits zwei depressive Episoden. Welche Diagnose trifft nach ICD-10 zu?",
      options: [
        "F30.0 Hypomanie als erstmalige, isolierte affektive Episode",
        "F30.1 Manie ohne psychotische Symptome als Einzelepisode",
        "F31.0 Bipolare affektive Störung, gegenwärtig hypomanische Episode",
        "F31.1 Bipolare affektive Störung, gegenwärtig manische Episode ohne Psychose",
        "F34.0 Zyklothymia mit subsyndromalen Stimmungsschwankungen",
      ],
      answer: 2,
      explanation:
        "Dauer ≥ 4 Tage (5 Tage), keine Psychose, erhaltenes berufliches Funktionsniveau → hypomanische Episode. Da bereits frühere depressive Episoden vorlagen (≥ 2 affektive Episoden), wird nicht F30.0, sondern F31.0 kodiert (Skript 3, S. 37–39).",
      searchTerms: ["F31.0", "Hypomanie", "4 aufeinanderfolgende Tage", "Funktionsniveau"],
    },
    {
      id: "lz2-q24",
      goalId: "lz-2-aff-bip",
      unitId: "affektiv",
      skriptNum: 3,
      pageStart: 39,
      pageLabel: "Skript 3 · S. 39–41",
      type: "kprim",
      prompt:
        "Vergleichen Sie die Diagnose-Logik einer erstmaligen manischen Episode ohne frühere depressive Phase in ICD-10 vs. ICD-11:",
      statements: [
        {
          text: "In der ICD-10 wird eine erstmalige manische Episode ohne anamnestische Vorepisoden als F30 (Manische Episode) verschlüsselt.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 39): F31 erfordert in der ICD-10 mindestens zwei affektive Episoden.",
        },
        {
          text: "In der ICD-11 genügt bereits diese einzelne manische Episode für die Diagnose einer Bipolar-I-Störung.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 41): Die eigenständige Kategorie «Manische Episode» existiert in der ICD-11 nicht mehr.",
        },
        {
          text: "Eine einzelne hypomanische Episode ohne jemals erlebte depressive Episode genügt in der ICD-11 bereits für die Diagnose einer Bipolar-II-Störung.",
          correct: false,
          reason: "Falsch (Skript 3, S. 41): Bipolar Typ II verlangt mindestens eine hypomanische UND mindestens eine depressive Episode (im Unterschied zu Bipolar I, wo eine einzelne Manie reicht).",
        },
        {
          text: "Bei einer Manie mit psychotischen Symptomen (z. B. Grössenwahn) muss die Episode gemäss ICD-10 mindestens eine Woche gedauert haben, auch wenn sofort hospitalisiert wird.",
          correct: false,
          reason: "Falsch (Skript 3, S. 38): Bei Notwendigkeit einer stationären Aufnahme (Hospitalisierung) entfällt die 1-Wochen-Mindestdauer.",
        },
      ],
      explanation:
        "Die feinen Abgrenzungen zwischen ICD-10 (F30 vs. F31) und ICD-11 (Bipolar I ab 1 Manie vs. Bipolar II = Hypomanie + Depression) sowie die Hospitalisierungsausnahme sind klassische ZHAW-Prüfungskriterien.",
      searchTerms: ["F30", "F31", "Typ II", "einzelnen manischen"],
    },

    // =========================================================================
    // LZ 2.4: Angststörungen (S. 47–65 + Skript 6 S. 22)
    // =========================================================================
    {
      id: "lz2-q25",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 49,
      pageLabel: "Skript 3 · S. 49–58",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Kernmerkmal der passenden Angststörung bzw. der abzugrenzenden Diagnose aus Skript 3 zu.",
      pairs: [
        {
          left: "Über Monate anhaltende, frei flottierende Sorgen um Alltagsthemen mit motorischer Spannung und vegetativer Übererregbarkeit.",
          right: "Generalisierte Angststörung (F41.1)",
        },
        {
          left: "Wiederholte, plötzlich aus heiterem Himmel einschiessende Angstanfälle ohne klaren äusseren Auslöser mit rascher Erwartungsangst.",
          right: "Panikstörung (F41.0)",
        },
        {
          left: "Ausgeprägte Vermeidung von Situationen, aus denen eine Flucht schwierig oder Hilfe bei plötzlicher Hilflosigkeit kaum verfügbar wäre.",
          right: "Agoraphobie (F40.0)",
        },
        {
          left: "Angst vor kritischer Bewertung und Blamage in überschaubaren Gruppen (z. B. Vortrag, Essen vor anderen), nicht in anonymen Menschenmengen.",
          right: "Soziale Phobie (F40.1)",
        },
        {
          left: "Streng auf einzelne Objekte/Situationen (z. B. Spritzen, Spinnen, Höhe) begrenzte Furcht, wegen der Betroffene relativ selten Behandlung aufsuchen.",
          right: "Spezifische Phobie (F40.2)",
        },
        {
          left: "Innerhalb eines Monats nach einer belastenden Lebensveränderung (z. B. Kündigung) treten ängstliche Besorgnis und Überforderung auf, die nach Wegfall des Auslösers zeitlich begrenzt abklingen.",
          right: "Anpassungsstörung (F43.2)",
        },
      ],
      options: [
        "Generalisierte Angststörung (F41.1)",
        "Panikstörung (F41.0)",
        "Agoraphobie (F40.0)",
        "Soziale Phobie (F40.1)",
        "Spezifische Phobie (F40.2)",
        "Anpassungsstörung (F43.2)",
      ],
      explanation:
        "Skript 3 (S. 49–58, vgl. E-Lerneinheit Block2_Q8): Spontan-durchgehend (GAS), spontan-anfallsartig (Panikstörung), situationsgebunden-Flucht/Hilfe (Agoraphobie), Bewertungsangst in kleineren Gruppen (Soziale Phobie), eng umschrieben & selten behandelt (Spezifische Phobie).",
      searchTerms: ["Formen der Angst", "frei flottierend", "Agoraphobie", "Soziale Phobie"],
    },
    {
      id: "lz2-q26",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 51,
      pageLabel: "Skript 3 · S. 51–56",
      type: "single",
      prompt:
        "Herr L. vermeidet Züge, Busse und lange Tunnels, weil ihn dort der Gedanke «Hier kann ich nicht weg, wenn mir schwindlig wird oder ich umkippe!» überkommt. Im Auto hat er in Tunnels Angst, nicht gefahrlos aussteigen zu können; ausserdem wäre es ihm peinlich, wenn andere seinen Zusammenbruch sähen. Welche Diagnose trifft am ehesten zu?",
      options: [
        "Spezifische Phobie (Klaustrophobie), weil Züge und Tunnels enge geschlossene Räume sind.",
        "Soziale Phobie, weil ihm ein Zusammenbruch vor anderen Personen peinlich wäre.",
        "Panikstörung ohne Agoraphobie, weil er typische vegetative Symptome einer Panikattacke beschreibt.",
        "Agoraphobie, weil fehlende Flucht- oder Hilfemöglichkeit in mehreren typischen Situationen zentral ist.",
        "Generalisierte Angststörung, weil seine Sorgen verschiedene Verkehrsmittel betreffen.",
      ],
      answer: 3,
      explanation:
        "Vgl. Original-E-Lerneinheitsfall Herr L. (Skript 3, S. 51–52): Die zentrale Kognition («Hier kann ich nicht weg / bekomme keine Hilfe / kann nicht anhalten») über mehrere typische Situationen (ÖV, Tunnel, unterwegs) definiert die Agoraphobie — sekundäre Scham oder Paniksymptome ändern daran nichts.",
      searchTerms: ["Agoraphobie", "Flucht schwierig", "Panikstörung", "Soziale Phobie"],
    },
    {
      id: "lz2-q27",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 53,
      pageLabel: "Skript 3 · S. 53 (+ Skript 6 · S. 22)",
      type: "single",
      prompt:
        "Herr M. (28) erlebt seit zwei Jahren vor Team-Meetings und Firmenfesten starkes Herzklopfen, Schwitzen und Erröten aus Sorge, etwas Dummes zu sagen und sich vor Kolleg:innen zu blamieren. Mit engen Freund:innen und der Familie ist er völlig beschwerdefrei. Welche Diagnose passt am besten?",
      options: [
        "F40.0 Agoraphobie (Vermeidung grösserer, unübersichtlicher Menschenansammlungen).",
        "F40.1 Soziale Phobie (Bewertungsangst in überschaubaren sozialen Situationen).",
        "F41.0 Panikstörung (wiederholte spontane Attacken mit Herzklopfen und Schwitzen).",
        "F41.1 Generalisierte Angststörung (anhaltende Sorgen über mehr als zwei Jahre).",
        "F60.6 Ängstlich-vermeidende Persönlichkeitsstörung (trotz vertrautem Umfeld).",
      ],
      answer: 1,
      explanation:
        "Original-Prüfungsbeispiel aus Skript 6, S. 22 (zu Skript 3, S. 53): Kernangst vor negativer Bewertung/Blamage in Leistung- und Interaktionssituationen mit typischen Begleitsymptomen (Erröten, Zittern) bei Beschwerdefreiheit im vertrauten Rahmen = F40.1 Soziale Phobie.",
      searchTerms: ["Soziale Phobie", "F40.1", "blamieren", "Beispielfrage"],
    },
    {
      id: "lz2-q28",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 55,
      pageLabel: "Skript 3 · S. 55–56",
      type: "single",
      prompt:
        "Welche Aussage zu den diagnostischen Kriterien einer Panikstörung (F41.0) nach ICD-10 trifft NICHT zu?",
      options: [
        "Während einer Panikattacke können neben körperlichen Symptomen auch Ich-Störungen (Depersonalisation oder Derealisation) auftreten.",
        "Sekundär zu den vegetativen Symptomen entsteht häufig die Angst zu sterben, die Kontrolle zu verlieren oder verrückt zu werden.",
        "Panikattacken sind bei der Panikstörung nicht an spezifische, objektiv gefährliche Situationen gebunden und für Betroffene unvorhersehbar.",
        "Zwei schwere Panikattacken innerhalb von zwei Tagen erfüllen das ICD-10-Zeitkriterium bereits vollständig.",
        "Die Agoraphobie kann in der ICD-10 sowohl mit als auch ohne begleitende Panikstörung verschlüsselt werden.",
      ],
      answer: 3,
      explanation:
        "Vgl. E-Lerneinheit Block2_Q10 (Skript 3, S. 55–56): Die ICD-10 fordert mehrere schwere vegetativ geprägte Panikanfälle innerhalb eines Zeitraums von etwa einem Monat (nicht bloss zwei Attacken an zwei Tagen).",
      searchTerms: ["Panikstörung", "Depersonalisation", "F41.0", "Agoraphobie"],
    },
    {
      id: "lz2-q29",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 59,
      pageLabel: "Skript 3 · S. 59–60",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den Neuerungen im Bereich der Angststörungen beim Übergang von der ICD-10 zur ICD-11 (Skript 3, S. 59–60):",
      statements: [
        {
          text: "Durch die Lebensspannen-Perspektive («lifetime axis») werden neu auch die Trennungsangststörung und der selektive Mutismus im Kapitel der Angststörungen geführt.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 59): Beide Störungen standen in ICD-10 noch im Kindheits-/Jugendkapitel und gelten neu über die gesamte Lebensspanne.",
        },
        {
          text: "Für die Panikstörung wird neu die anhaltende Besorgnis bzw. Furcht vor dem Auftreten weiterer Panikattacken selbst diagnostisch relevant.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 59–60): Die Erwartungsangst («Angst vor der Angst») bzw. Vermeidungsverhalten wird expliziter Kriteriumsbestandteil.",
        },
        {
          text: "Für die Generalisierte Angststörung führt die ICD-11 ein Alternativkriterium (übermässige Sorgen über mehrere Lebensbereiche) zur «frei flottierenden Angst» ein.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 60): Damit können sowohl frei flottierende Angst als auch ausgeprägte Sorgen über mehrere Bereiche die GAS begründen.",
        },
        {
          text: "In der ICD-11 werden Zwangsstörungen und PTBS erstmals neu in das Kapitel der Angststörungen integriert.",
          correct: false,
          reason: "Falsch (Skript 3, S. 59–60): Umgekehrt werden Zwangsstörungen und stressassoziierte Störungen (inkl. PTBS) in der ICD-11 in eigene, vom Angstkapitel getrennte Kapitel ausgelagert.",
        },
      ],
      explanation:
        "Skript 3 (S. 59–60): Lifetime-Axis (Trennungsangst, selektiver Mutismus), signifikante Funktionsbeeinträchtigung, Furcht vor der Panikattacke, GAS-Alternativkriterium sowie Auslagerung von Zwang und PTBS sind zentrale ICD-11-Punkte.",
      searchTerms: ["lifetime axis", "Trennungsangststörung", "Alternativkriterium", "Furcht vor der Panikattacke"],
    },
    {
      id: "lz2-q30",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 62,
      pageLabel: "Skript 3 · S. 62–65",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Epidemiologie, Verlauf und Differenzialdiagnostik von Angststörungen (Skript 3, S. 62–65):",
      statements: [
        {
          text: "Angststörungen sind vergleichsweise selten (12-Monats-Prävalenz ca. 2–3 %), wobei die Panikstörung deutlich häufiger vorkommt als spezifische Phobien.",
          correct: false,
          reason: "Falsch (Skript 3, S. 62): Angststörungen sind die häufigste Störungsgruppe überhaupt (bis 15–20 % 12-Monats-Prävalenz), und spezifische Phobien machen den grössten Anteil aus.",
        },
        {
          text: "Da Angst ein hochspezifisches Leitsymptom ist, lässt sich eine Angststörung klinisch sehr leicht von Depressionen, Psychosen und somatischen Erkrankungen trennen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 64): Angst ist ein unspezifisches, transdiagnostisches Symptom — die Abgrenzung zu normaler Angst, Depression, Psychosen, Intoxikation und organischen Erkrankungen (v. a. kardiopulmonal/endokrin) ist zentral.",
        },
        {
          text: "Unbehandelte Angststörungen zeigen in der Regel eine sehr hohe Spontanremissionsrate von über 70 % innerhalb des ersten Jahres.",
          correct: false,
          reason: "Falsch (Skript 3, S. 65): Die Spontanremissionsrate ist eher gering, weil Vermeidungsverhalten («Angst vor der Angst») zur Chronifizierung führt.",
        },
        {
          text: "Vor der Diagnose einer Panikstörung oder GAS ist eine sorgfältige körperliche Abklärung wichtig, um organische Ursachen (z. B. Schilddrüsenüberfunktion, Herzrhythmusstörungen) auszuschliessen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 64): Organische Erkrankungen und Substanzen/Entzug können Panik- und Angstsymptome täuschend echt imitieren.",
        },
      ],
      explanation:
        "Hohe Prävalenz (v. a. spezifische Phobien), geringe Spontanremission, Unspezifität des Symptoms Angst und somatische Abklärung sind Kernpunkte von LZ 2.4 (Skript 3, S. 62–65).",
      searchTerms: ["spezifische Phobie", "bis zu 20 %", "körperliche Untersuchung", "eher geringer"],
    },
    {
      id: "lz2-q31",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 64,
      pageLabel: "Skript 3 · S. 64",
      type: "match",
      prompt:
        "Angst tritt bei vielen Störungsbildern auf. Ordnen Sie jede klinische Konstellation der passenden differenzialdiagnostischen Abgrenzung (Skript 3, S. 64) zu.",
      pairs: [
        {
          left: "Heftige Verfolgungsangst speist sich aus unkorrigierbarer Überzeugung, vom Geheimdienst über Mikrochips überwacht zu werden.",
          right: "Psychotische Störung (Wahngewissheit)",
        },
        {
          left: "Starke Unruhe und Angstgefühle treten zeitlich begrenzt bei akutem Kokainkonsum oder beim plötzlichen Absetzen von Alkohol auf.",
          right: "Substanzinduzierte Angst (Intoxikation / Entzug)",
        },
        {
          left: "Plötzliche Herzrasen- und Atemnotattacken gehen auf eine bislang unentdeckte Schilddrüsenüberfunktion zurück.",
          right: "Organisch bedingte Angststörung",
        },
        {
          left: "Die Ängste treten ausschliesslich während schwerer Phasen tiefer Niedergeschlagenheit mit Antriebslosigkeit und Hoffnungslosigkeit auf.",
          right: "Depressive Episode (sekundäre Angst)",
        },
        {
          left: "Angst vor realer Bedrohung bei einem bevorstehenden riskanten Eingriff, proportional zum Anlass und ohne anhaltende Vermeidung.",
          right: "Normale / funktionale Angst",
        },
        {
          left: "Nach einem akuten seelischen Konflikt treten plötzliche Erinnerungsausfälle oder Lähmungserscheinungen ohne neurologisches Korrelat auf, während die bewusste Angstwahrnehmung auffallend abgekoppelt bleibt.",
          right: "Dissoziative Störung",
        },
      ],
      options: [
        "Psychotische Störung (Wahngewissheit)",
        "Substanzinduzierte Angst (Intoxikation / Entzug)",
        "Organisch bedingte Angststörung",
        "Depressive Episode (sekundäre Angst)",
        "Normale / funktionale Angst",
        "Dissoziative Störung",
      ],
      explanation:
        "Skript 3 (S. 64) hebt genau diese fünf zentralen Abgrenzungen hervor: normale Angst, Depression, Psychose/Wahn, Substanzwirkung/Entzug und organische Ursachen.",
      searchTerms: ["Wahngewissheit", "Intoxikation", "körperliche Untersuchung", "Differenzialdiagnose"],
    },
    {
      id: "lz2-q32",
      goalId: "lz-2-angst",
      unitId: "angst",
      skriptNum: 3,
      pageStart: 59,
      pageLabel: "Skript 3 · S. 59–60",
      type: "single",
      prompt:
        "Welche Veränderung betrifft die Abgrenzung von Phobien (F40) und anderen Angststörungen (F41) sowie die Agoraphobie beim Wechsel zur ICD-11 (Skript 3, S. 59–60)?",
      options: [
        "In der ICD-11 werden Phobien und sonstige Angststörungen noch strikter in getrennte Unterkapitel aufgespalten als in der ICD-10.",
        "Die Trennung F40/F41 entfällt; bei Agoraphobie zählt der Kerngedanke (keine Flucht/Hilfe) statt starrer Situationslisten.",
        "Agoraphobie wird in der ICD-11 vollständig abgeschafft und als Unterform der Panikstörung geführt.",
        "Für Angststörungen entfällt in der ICD-11 das Kriterium der funktionellen Beeinträchtigung zugunsten reiner Symptomzahlen.",
        "In der ICD-11 dürfen spezifische Phobien nicht mehr bei Erwachsenen, sondern nur noch im Kindesalter diagnostiziert werden.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 59–60, vgl. E-Lerneinheit Block2_Q12): Die ICD-11 hebt die künstliche Trennung von F40/F41 auf, verlangt generell signifikante funktionelle Beeinträchtigung (oder deutlichen Leidensdruck) und fokussiert bei der Agoraphobie auf die Kernbefürchtung (Flucht schwierig / Hilfe nicht erreichbar).",
      searchTerms: ["Agoraphobie", "Flucht schwierig", "funktionelle Beeinträchtigung", "ICD-11"],
    },

    // =========================================================================
    // LZ 2.5: Zwangsstörungen (S. 67–75)
    // =========================================================================
    {
      id: "lz2-q33",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 69,
      pageLabel: "Skript 3 · S. 69–70",
      type: "single",
      prompt:
        "Welches Merkmal spricht bei einer Patientin mit sich aufdrängenden, belastenden Gedanken GEGEN eine Zwangsstörung (F42) und eher für eine psychotische Ich-Störung (Schizophrenie)?",
      options: [
        "Die Gedanken drängen sich der Patientin wiederholt und gegen ihren bewussten Willen auf.",
        "Der Versuch, den Gedanken zu unterdrücken oder das Ritual zu unterlassen, löst starke innere Anspannung aus.",
        "Die Patientin erlebt die Gedanken als von aussen durch fremde Personen in ihren Kopf eingegeben.",
        "Die Patientin erkennt den Inhalt des Gedankens zumindest teilweise als übertrieben oder unsinnig.",
        "Die Patientin verheimlicht die Gedanken jahrelang aus ausgeprägtem Schamgefühl.",
      ],
      answer: 2,
      explanation:
        "Vgl. E-Lerneinheit Block2_Q15 (Skript 3, S. 69–70 & 75): Zwangsgedanken werden als EIGENE (wenn auch ungewollte, ich-dystone) Gedanken erlebt. Das Erleben, Gedanken würden von aussen eingegeben, ist eine Gedankeneingebung (Ich-Störung → Schizophrenie).",
      searchTerms: ["Zwangsstörung", "Ich-Dystonie", "Schizophrenie", "Wahnerkrankungen"],
    },
    {
      id: "lz2-q34",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 69,
      pageLabel: "Skript 3 · S. 69–70",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Beispiel dem jeweils zutreffenden Zwangskonzept bzw. der passenden Differenzialdiagnose zu.",
      pairs: [
        {
          left: "Sich wiederholt aufdrängendes Bild, ein Kind zu verletzen, verbunden mit der Angst, man könnte es tatsächlich tun (was jedoch nicht geschieht).",
          right: "Zwangsimpuls",
        },
        {
          left: "Wiederkehrende, gegen den Willen ausgeführte Kontroll- oder Waschrituale, deren Unterlassung massive Angst und Anspannung auslöst.",
          right: "Zwangshandlung",
        },
        {
          left: "Unkorrigierbare, mit absoluter Gewissheit vertretene Überzeugung ohne Bedürfnis nach Realitätsprüfung oder Distanzierung.",
          right: "Wahnphänomen",
        },
        {
          left: "Überdauernder, als stimmig (ich-synton) erlebter Perfektionismus mit Starrheit und Detailverliebtheit ohne klassische Zwangsrituale.",
          right: "Anankastische Persönlichkeitsstörung",
        },
        {
          left: "Anhaltendes, kreisendes Nachdenken über vergangene Fehler im Rahmen einer gedrückten Stimmung ohne neutralisierende Rituale.",
          right: "Depressives Grübeln",
        },
        {
          left: "Sich wiederholt und gegen inneren Widerstand aufdrängende, als unsinnig erlebte Vorstellung (z. B. ansteckende Keime an den Händen), die deutliche Anspannung auslöst.",
          right: "Zwangsgedanke",
        },
      ],
      options: [
        "Zwangsgedanke",
        "Zwangsimpuls",
        "Zwangshandlung",
        "Wahnphänomen",
        "Anankastische Persönlichkeitsstörung",
        "Depressives Grübeln",
      ],
      explanation:
        "Skript 3 (S. 69–70 & 75): Zwangsimpulse (Angst vor eigener Ausführung, ohne dass es passiert), Zwangshandlungen (neutralisierende Rituale), Wahn (unkorrigierbare Gewissheit), anankastische PS (ich-syntoner Perfektionismus/Starrheit) und depressives Grübeln müssen sauber getrennt werden.",
      searchTerms: ["Zwangsstörung", "anankastische", "Wahnerkrankungen", "stereotyp wiederholt"],
    },
    {
      id: "lz2-q35",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 71,
      pageLabel: "Skript 3 · S. 71",
      type: "single",
      prompt:
        "Welche diagnostische Konsequenz ergibt sich aus den Änderungen der ICD-11 bei der Zwangsstörung (Skript 3, S. 71)?",
      options: [
        "Da Einsicht und Ich-Dystonie entfallen können (Spezifikation), wird die Abgrenzung zu Psychosen zentral.",
        "Das Zeitkriterium wird von zwei Wochen auf mindestens sechs Monate verschärft, wodurch milde Verläufe entfallen.",
        "Zwangshandlungen ohne gleichzeitige Zwangsgedanken sind in der ICD-11 nicht mehr eigenständig diagnostizierbar.",
        "Körperdysmorphe Störung und pathologisches Horten werden aus dem Zwangskapitel in die Persönlichkeitsstörungen verschoben.",
        "Zwangsstörungen bleiben in der ICD-11 unverändert ein Unterkapitel der neurotischen und Angststörungen (F4).",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 71): In der ICD-11 sind Krankheitseinsicht und Ich-Dystonie keine zwingenden Pflichtkriterien mehr (Einsichtsgrad wird kodiert: gut/ausreichend vs. gering/fehlend); ausserdem ersetzt funktionelle Beeinträchtigung/Leidensdruck das starre Zeitkriterium.",
      searchTerms: ["Ich-Dystonie", "Krankheitseinsicht", "Zeitkriterium", "psychotischen Störungen"],
    },
    {
      id: "lz2-q36",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 71,
      pageLabel: "Skript 3 · S. 71",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Bild der passenden Diagnose aus dem ICD-11-Zwangsspektrum bzw. der abzugrenzenden somatoformen Diagnose (Skript 3, S. 71 & 80) zu.",
      pairs: [
        {
          left: "Quälende Überzeugung, ein körperliches Merkmal sei entstellt oder hässlich, obwohl es objektiv kaum oder nicht sichtbar ist.",
          right: "Körperdysmorphe Störung",
        },
        {
          left: "Anhaltende, belastende Überzeugung, einen abstossenden Körpergeruch auszusondern, den andere nicht wahrnehmen.",
          right: "Olfaktorische Referenzstörung (Eigengeruchswahn)",
        },
        {
          left: "Ausgeprägte Schwierigkeit, Besitztümer unabhängig von ihrem Wert wegzuwerfen, sodass Wohnräume kaum noch nutzbar sind.",
          right: "Pathologisches Horten",
        },
        {
          left: "Wiederkehrendes, kaum kontrollierbares Ausreissen eigener Haare mit sichtbarem Haarverlust.",
          right: "Trichotillomanie",
        },
        {
          left: "Wiederkehrendes Bearbeiten und Aufkratzen der eigenen Haut mit resultierenden Hautläsionen.",
          right: "Dermatillomanie (Skin-Picking-Störung)",
        },
        {
          left: "Über Jahre hinweg multiple, wechselnde körperliche Beschwerden in verschiedenen Organsystemen ohne ausreichenden Organbefund und hartnäckiges Drängen auf medizinische Abklärungen.",
          right: "Somatisierungsstörung",
        },
      ],
      options: [
        "Körperdysmorphe Störung",
        "Olfaktorische Referenzstörung (Eigengeruchswahn)",
        "Pathologisches Horten",
        "Trichotillomanie",
        "Dermatillomanie (Skin-Picking-Störung)",
        "Somatisierungsstörung",
      ],
      explanation:
        "Skript 3 (S. 71) führt genau diese fünf Störungsbilder als neue bzw. neu in das Zwangsspektrum-Kapitel verschobene Kategorien der ICD-11 auf.",
      searchTerms: ["körperdysmorphe Störung", "Eigengeruchswahn", "Pathologisches Horten", "Trichotillomanie"],
    },
    {
      id: "lz2-q37",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 72,
      pageLabel: "Skript 3 · S. 72–73 (+ Skript 6 · S. 13)",
      type: "single",
      prompt:
        "Welche Aussage zu Geschlechterverteilung und Störungsbeginn bei Zwangsstörungen löst die in Skript 3 (S. 72–73) und Skript 6 (S. 13) besprochene Prüfungsfalle korrekt auf?",
      options: [
        "Frauen erkranken insgesamt doppelt so häufig an Zwangsstörungen wie Männer und zeigen auch den deutlich früheren Beginn vor dem 10. Lebensjahr.",
        "Die Gesamtprävalenz (~2 %) ist ausgeglichen, doch Jungen beginnen früher (< 10. LJ) und Frauen holen ab der Adoleszenz auf.",
        "Männer weisen eine doppelt so hohe Lebenszeitprävalenz auf wie Frauen, weil Zwangsstörungen nach dem 35. Lebensjahr fast nur bei Männern beginnen.",
        "Zwangsstörungen beginnen typischerweise erst zwischen dem 35. und 45. Lebensjahr (Ø 39,5 Jahre) ohne geschlechtsspezifische Altersunterschiede.",
        "Die Gesamtprävalenz liegt bei etwa 10–15 %, wobei isolierte Zwangsgedanken (F42.0) 75 % aller Fälle ausmachen.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 72–73) und Skript 6 (S. 13): Gesamtprävalenz ~2 %, insgesamt etwa gleich häufig bei Frauen und Männern; durchschnittlicher Beginn 19,5 Jahre, aber männlicher Frühbeginn (fast 1/4 < 10. LJ) vs. steiler weiblicher Anstieg in der Adoleszenz; Beginn nach Mitte 30 ist selten.",
      searchTerms: ["19,5", "vor dem 10. Lebensjahr", "gleichhäufig", "Störungsbeginn"],
    },
    {
      id: "lz2-q38",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 69,
      pageLabel: "Skript 3 · S. 69–74",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Erscheinungsbild, Verlauf und Komorbiditäten bei Zwangsstörungen (Skript 3, S. 69–74):",
      statements: [
        {
          text: "Bei rund 75 % der Betroffenen treten ausschliesslich isolierte Zwangsgedanken ohne begleitende Zwangshandlungen auf (F42.0).",
          correct: false,
          reason: "Falsch (Skript 3, S. 69–70): Rund 75 % zeigen die gemischte Form (Zwangsgedanken UND Zwangshandlungen, F42.2).",
        },
        {
          text: "Zwischen Symptombeginn und professioneller Behandlung vergehen wegen ausgeprägtem Schamgefühl häufig viele Jahre (durchschnittliche Krankheitsdauer ~8,9 Jahre).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 70 & 73): Scham und Verheimlichung führen zu stark verzögerter Diagnosestellung.",
        },
        {
          text: "Zu den häufigsten Komorbiditäten zählen depressive Symptome, Angststörungen und Persönlichkeitsstörungen (insbesondere die anankastische PS).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 74, vgl. E-Lerneinheit Block2_Q14): Depressive, Angst- und anankastische PS dominieren die Komorbidität (nicht wahnhafte oder dissoziale PS).",
        },
        {
          text: "Eine Zwangsstörung beginnt in rund der Hälfte aller Fälle erst nach dem 40. Lebensjahr im Anschluss an somatische Erkrankungen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 73): Ein Erstbeginn nach Mitte 30 ist ausdrücklich selten (Ø 19,5 Jahre).",
        },
      ],
      explanation:
        "75-%-Mischform, Scham/lange Dauer (Ø 8,9 J.), früher Beginn (Ø 19,5 J., selten nach Mitte 30) und das Komorbiditätsprofil bilden das Kernwissen zu LZ 2.5.",
      searchTerms: ["75%", "8,9 Jahre", "Mitte 30", "Scham"],
    },
    {
      id: "lz2-q39",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 75,
      pageLabel: "Skript 3 · S. 75",
      type: "single",
      prompt:
        "Worin liegt der entscheidende klinische Unterschied zwischen einer Zwangsstörung (F42) und einer anankastischen (zwanghaften) Persönlichkeitsstörung (F60.5)?",
      options: [
        "Bei der Zwangsstörung treten nur Gedanken ohne Handlungen auf, bei der anankastischen PS nur motorische Handlungen.",
        "Bei F42 werden Symptome meist ich-dyston und aufgedrängt erlebt, bei F60.5 Perfektionismus meist ich-synton.",
        "Die anankastische Persönlichkeitsstörung schliesst eine komorbide Zwangsstörung gemäss ICD-10 diagnostisch aus.",
        "Die Zwangsstörung beginnt immer erst im Erwachsenenalter, die anankastische PS hingegen vor dem 10. Lebensjahr.",
        "Bei der anankastischen PS bestehen zwingend wahnhafte Überzeugungen, die bei F42 nie vorkommen.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 74–75): Bei F42 sind Zwangsgedanken/-handlungen umschrieben, aufdrängend und überwiegend ich-dyston (Widerstand); bei F60.5 sind Perfektionismus, Rigorismus und Kontrollbedürfnis überdauernde, ich-syntone Persönlichkeitszüge — beide können zudem komorbid auftreten.",
      searchTerms: ["anankastische", "Ich-Dystonie", "Differenzialdiagnose bei Zwangsstörungen"],
    },
    {
      id: "lz2-q40",
      goalId: "lz-2-zwang",
      unitId: "zwang",
      skriptNum: 3,
      pageStart: 75,
      pageLabel: "Skript 3 · S. 74–75",
      type: "kprim",
      prompt:
        "Eine Diagnostikerin prüft differenzialdiagnostische Überschneidungen mit Zwangsstörungen (Skript 3, S. 75). Beurteilen Sie folgende Aussagen:",
      statements: [
        {
          text: "Wiederkehrendes, «zwanghaft» anmutendes Trinken bei Alkoholabhängigkeit wird wegen des Kontrollverlusts regulär als Zwangsstörung (F42) kodiert.",
          correct: false,
          reason: "Falsch (Skript 3, S. 75): Essstörungen, Störungen des Sexualverhaltens und Substanzabhängigkeiten gehören zu den expliziten Differenzialdiagnosen und werden nicht unter F42 verschlüsselt.",
        },
        {
          text: "Zwangssymptome schliessen das gleichzeitige Vorliegen einer depressiven Episode aus, weshalb eine «anankastische Depression» klinisch nicht vorkommt.",
          correct: false,
          reason: "Falsch (Skript 3, S. 75): Zwangssymptome können sekundär im Rahmen einer Depression («anankastische Depression») auftreten und bilden eine wichtige Differenzialdiagnose.",
        },
        {
          text: "Wahnphänomene lassen sich von klassischen Zwangssymptomen unter anderem durch ihre Unkorrigierbarkeit und das fehlende Argumentations- bzw. Distanzierungsbedürfnis abgrenzen.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 75, vgl. E-Lerneinheit Block2_Q16): Beim Wahn besteht Gewissheit ohne kritische Distanz.",
        },
        {
          text: "Wahnhafte Störungen und dissoziale Persönlichkeitsstörungen gehören zu den häufigsten Komorbiditäten bei Zwangsstörungen.",
          correct: false,
          reason: "Falsch (Skript 3, S. 74, vgl. E-Lerneinheit Block2_Q14): Am häufigsten komorbid sind Depression, Angststörungen und die anankastische PS.",
        },
      ],
      explanation:
        "Die Differenzialdiagnosen auf Skript 3 (S. 75) verhindern Verwechslungen zwischen echten Zwängen (F42) und Wahn, Sucht, Essstörungen, anankastischer Depression oder anankastischer PS.",
      searchTerms: ["Differenzialdiagnose bei Zwangsstörungen", "Abhängigkeitserkrankungen", "anankastische", "Wahnerkrankungen"],
    },

    // =========================================================================
    // LZ 2.6: Somatoforme Störungen (S. 77–87)
    // =========================================================================
    {
      id: "lz2-q41",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 80,
      pageLabel: "Skript 3 · S. 79–80",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Patientenbild der passenden somatoformen bzw. abzugrenzenden Diagnose nach ICD-10 (Skript 3, S. 79–80) zu.",
      pairs: [
        {
          left: "Seit über zwei Jahren multiple, wechselnde Beschwerden aus verschiedenen Organsystemen (Magen-Darm, Haut, Schmerz) ohne hinreichenden Organbefund und hartnäckige Forderung nach weiteren Untersuchungen.",
          right: "F45.0 Somatisierungsstörung",
        },
        {
          left: "Beharrliche Überzeugung, an einer schweren, fortschreitenden Erkrankung (z. B. Hirntumor) zu leiden, wobei wiederholte unauffällige Befunde nicht beruhigen.",
          right: "F45.2 Hypochondrische Störung",
        },
        {
          left: "Herzklopfen, Schweissausbrüche, Zittern oder Reizdarmbeschwerden, die der Patient einem vegetativ innervierten Organsystem zuschreibt, ohne organische Schädigung.",
          right: "F45.3 Somatoforme autonome Funktionsstörung",
        },
        {
          left: "Andauerndes, quälendes Ziehen und Stechen im unteren Rücken ohne ausreichende physiologische Erklärung, in engem Zusammenhang mit emotionalen Konflikten.",
          right: "F45.4 Anhaltende somatoforme Schmerzstörung",
        },
        {
          left: "Nach einer schweren psychischen Belastung verliert eine Patientin plötzlich die Stimme oder entwickelt eine Gangunfähigkeit ohne neurologischen Befund, was als unbewusste Abspaltung von Funktionen verstanden wird.",
          right: "F44 Dissoziative Störung",
        },
        {
          left: "Eine Patientin manipuliert absichtlich ihre Fieberkurve und injiziert sich verunreinigte Substanzen, um wiederholt die Krankenrolle einzunehmen — ohne äusseren materiellen Vorteil.",
          right: "F68.1 Artifizielle Störung (Vortäuschen)",
        },
      ],
      options: [
        "F45.0 Somatisierungsstörung",
        "F45.2 Hypochondrische Störung",
        "F45.3 Somatoforme autonome Funktionsstörung",
        "F45.4 Anhaltende somatoforme Schmerzstörung",
        "F44 Dissoziative Störung",
        "F68.1 Artifizielle Störung (Vortäuschen)",
      ],
      explanation:
        "Skript 3 (S. 80) grenzt die vier prüfungsrelevanten F45-Untergruppen ab: F45.0 (multipel, wechselnd, ≥ 2 J.), F45.2 (Krankheitsüberzeugung/Angst im Vordergrund), F45.3 (vegetativ innervierte Systeme wie Herz/Magen-Darm) und F45.4 (anhaltender quälender Schmerz).",
      searchTerms: ["Somatisierungsstörung", "Hypochondrische Störung", "autonome Funktionsstörung", "Schmerzstörung"],
    },
    {
      id: "lz2-q42",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 78,
      pageLabel: "Skript 3 · S. 78–80",
      type: "single",
      prompt:
        "Worin liegt der zentrale Unterschied zwischen einer somatoformen Störung (F45) und Simulation bzw. einer artifiziellen Störung?",
      options: [
        "Bei somatoformen Störungen liegen stets leichte organische Befunde vor, bei der Simulation hingegen gar keine.",
        "Bei somatoformen Störungen werden die körperlichen Beschwerden real erlebt und NICHT absichtlich vorgetäuscht oder herbeigeführt.",
        "Bei somatoformen Störungen lehnen Betroffene medizinische Abklärungen grundsätzlich ab, während Simulierende diese einfordern.",
        "Somatoforme Störungen treten nur im Rahmen von Depressionen auf, Simulation hingegen bei Persönlichkeitsstörungen.",
        "Bei somatoformen Störungen fehlen psychosoziale Belastungsfaktoren vollständig, während sie bei Simulation im Vordergrund stehen.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 78): Ein zentrales Hauptmerkmal somatoformer Störungen ist ausdrücklich «KEIN Vortäuschen» — die Symptome und der Leidensdruck sind real erlebt, obwohl kein hinreichender organischer Befund vorliegt.",
      searchTerms: ["Hauptmerkmal", "Kein Vortäuschen", "somatoforme"],
    },
    {
      id: "lz2-q43",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 81,
      pageLabel: "Skript 3 · S. 81",
      type: "kprim",
      prompt:
        "Die ICD-11 bringt bei den somatoformen Störungen einen fundamentalen Paradigmenwechsel (Skript 3, S. 81). Beurteilen Sie folgende Aussagen:",
      statements: [
        {
          text: "Die frühere Kernforderung, dass Symptome «medizinisch unerklärt» sein müssen, entfällt in der ICD-11; auch bei nachgewiesener körperlicher Erkrankung ist die Diagnose möglich.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 81): Entscheidend ist neu die «übermässige» Aufmerksamkeit, Besorgnis und Beschäftigung mit den Symptomen (Somatische Belastungsstörung), nicht die Abwesenheit eines Organbefunds.",
        },
        {
          text: "Die neue Kategorie «Somatische Belastungsstörungen» wird in der ICD-11 dimensional nach Schweregrad (leicht, mittel, schwer) abgestuft.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 81): Statt der starren F45-Einzelkategorien steht das Ausmass der Belastung und Einschränkung im Vordergrund.",
        },
        {
          text: "Die Hypochondrie (Krankheitsangststörung) wird in der ICD-11 aus dem somatoformen Bereich in das Kapitel der Zwangsstörungen und verwandten Störungen verschoben.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 71 & 81): Genau diese Neuzuordnung (Hypochondrie ins Zwangsspektrum) nimmt die ICD-11 vor.",
        },
        {
          text: "Neu aufgenommen im Kapitel der Störungen des körperlichen Erlebens wird in der ICD-11 die Körper-Integritäts-Identitätsstörung (BIID).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 81): Sie wird im Skript ausdrücklich als neue Kategorie genannt.",
        },
      ],
      explanation:
        "Wegfall von «medizinisch unerklärt», Fokus auf übermässige symptombezogene Belastung mit Schweregraden, Verschiebung der Hypochondrie und Neuaufnahme von BIID markieren den ICD-11-Wandel (Skript 3, S. 81).",
      searchTerms: ["medizinisch unerklärt", "übermässige", "Somatische Belastungsstörungen", "Körper-Integritäts-Identitätsstörung"],
    },
    {
      id: "lz2-q44",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 82,
      pageLabel: "Skript 3 · S. 82–85",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu den einzelnen somatoformen Störungen stimmt gemäss Skript 3 (S. 82) exakt?",
      options: [
        "Die Hypochondrische Störung (F45.2) ist die häufigste somatoforme Störung mit einer Punktprävalenz bis 25 %.",
        "Die somatoforme autonome Funktionsstörung (F45.3) ist mit bis zu 25 % die häufigste Form (ohne Geschlechterunterschiede).",
        "Bei der anhaltenden somatoformen Schmerzstörung (F45.4) sind Männer dreimal häufiger betroffen als Frauen.",
        "In hausärztlichen Praxen ist die Somatisierungsstörung mit unter 1 % deutlich seltener als in der Allgemeinbevölkerung (10 %).",
        "Komorbiditäten mit Depressionen oder Angststörungen liegen bei somatoformen Störungen bei unter 25 %.",
      ],
      answer: 1,
      explanation:
        "Skript 3 (S. 82–83): Somatoforme autonome Funktionsstörung = häufigste somatoforme Störung (bis 25 % Punktprävalenz, keine Geschlechterunterschiede); Somatisierungsstörung = 2–4 % Lebenszeit (hausärztlich bis 20 %, Frauen häufiger); Schmerzstörung = keine Geschlechterunterschiede; Komorbidität ~75 %.",
      searchTerms: ["2-4%", "hausärztlichen Praxen", "häufigste somatoforme Störung", "Keine Geschlechterunterschiede"],
    },
    {
      id: "lz2-q45",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 80,
      pageLabel: "Skript 3 · S. 80",
      type: "single",
      prompt:
        "Worin liegt der wesentliche klinische Unterschied zwischen F45.0 Somatisierungsstörung und F45.2 Hypochondrischer Störung nach ICD-10?",
      options: [
        "Bei F45.0 stehen wechselnde körperliche Symptome im Fokus, bei F45.2 die Angst vor einer schweren Erkrankung.",
        "Bei F45.0 lassen sich Betroffene durch einen unauffälligen Arztbefund rasch beruhigen; bei F45.2 bestehen hingegen gar keine körperlichen Wahrnehmungen.",
        "F45.0 betrifft nur ein einzelnes Organsystem, während F45.2 zwingend Beschwerden aus mindestens vier Organsystemen voraussetzt.",
        "F45.2 tritt nur bei Frauen auf, während F45.0 keinerlei Geschlechtsunterschiede zeigt.",
        "F45.0 verläuft fast immer akut und selbstlimitierend, während F45.2 nach spätestens sechs Monaten abklingt.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 80): Bei F45.0 stehen multiple, wechselnde Beschwerden über ≥ 2 Jahre im Fokus; bei F45.2 steht nicht das Symptom selbst, sondern die Interpretation bzw. Krankheitsangst/-überzeugung («Ich habe Krebs / MS») im Vordergrund, wobei unauffällige Befunde nicht akzeptiert werden.",
      searchTerms: ["Somatisierungsstörung", "Hypochondrische Störung", "Krankheitsangst im Vordergrund", "F45.2"],
    },
    {
      id: "lz2-q46",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 86,
      pageLabel: "Skript 3 · S. 86",
      type: "match",
      prompt:
        "Skript 3 (S. 86) beschreibt typische klinische und therapeutische Herausforderungen im Umgang mit somatoformen Störungen. Ordnen Sie jede Fallbeobachtung dem passenden Fachbegriff zu.",
      pairs: [
        {
          left: "Ein Patient wechselt innerhalb eines Jahres sechsmal den Facharzt, weil ihn kein unauffälliger Befund dauerhaft beruhigt.",
          right: "Doctor-Hopping",
        },
        {
          left: "Die Patientin besteht starr darauf, dass allein eine noch unentdeckte körperliche Ursache hinter ihren Beschwerden stecke, und lehnt psychische Zusammenhänge ab.",
          right: "Fixierung auf Organogenese",
        },
        {
          left: "Zu Beginn wird der neue Spezialist überschwänglich idealisiert («Endlich jemand, der mir hilft!»), um nach dem ersten negativen Befund schroff entwertet zu werden.",
          right: "Koryphäen-Killer-Syndrom",
        },
        {
          left: "Obwohl die chronischen Schmerzen stark belasten, führen sie ungewollt zu Schonung, Zuwendung durch Angehörige und Entlastung von beruflichem Druck.",
          right: "Funktionalität des Dysfunktionalen",
        },
        {
          left: "Die Patientin erkennt allmählich an, dass ihre körperlichen Beschwerden real sind, aber wesentlich durch Stress und emotionale Belastungen mitverursacht und aufrechterhalten werden.",
          right: "Krankheitseinsicht",
        },
      ],
      options: [
        "Doctor-Hopping",
        "Fixierung auf Organogenese",
        "Koryphäen-Killer-Syndrom",
        "Funktionalität des Dysfunktionalen",
        "Krankheitseinsicht",
      ],
      explanation:
        "Skript 3 (S. 86) benennt diese vier klassischen Interaktions- und Aufrechterhaltungsmuster bei somatoformen Störungen, die für Gesprächsführung und Therapieplanung zentral sind.",
      searchTerms: ["Organogenese", "Doctor-Hopping", "Koryphäen-Killer-Syndrom", "Funktionalität des Dysfunktionalen"],
    },
    {
      id: "lz2-q47",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 83,
      pageLabel: "Skript 3 · S. 82–86",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Verlauf, Komorbidität und Differenzialdiagnostik bei somatoformen Störungen (Skript 3, S. 82–86):",
      statements: [
        {
          text: "Etwa 75 % der Patient:innen mit somatoformen Störungen weisen weitere psychische Komorbiditäten auf (v. a. Depressionen, Angst- und Substanzstörungen).",
          correct: true,
          reason: "Korrekt (Skript 3, S. 83): Die Komorbiditätsrate ist mit rund 75 % sehr hoch.",
        },
        {
          text: "Vor allem die Somatisierungsstörung (F45.0) und die anhaltende somatoforme Schmerzstörung (F45.4) neigen zu Chronifizierung und erheblicher Alltagsbeeinträchtigung.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 84–85): Beide Verläufe sind häufig langwierig, wobei die individuelle Prognose insgesamt variabel bleibt.",
        },
        {
          text: "Sobald einmal eine somatoforme Störung diagnostiziert wurde, sollten künftige körperliche Beschwerden nicht mehr medizinisch abgeklärt werden, um das Krankheitsverhalten nicht zu verstärken.",
          correct: false,
          reason: "Falsch (Skript 3, S. 84–86): Auch Menschen mit somatoformer Störung können reale somatische Erkrankungen entwickeln; erforderlich ist eine angemessene, abgestimmte medizinische Abklärung ohne endlose unnötige Doppeldiagnostik.",
        },
        {
          text: "Wahnartige Überzeugungen über körperliche Veränderungen (z. B. verfaulte Organe bei psychotischer Depression oder Schizophrenie) müssen differenzialdiagnostisch von der Hypochondrie abgegrenzt werden.",
          correct: true,
          reason: "Korrekt (Skript 3, S. 84): Hypochondrischer Wahn im Rahmen einer Psychose unterscheidet sich durch Wahngewissheit und psychotische Begleitsymptomatik von F45.2.",
        },
      ],
      explanation:
        "Hohe Komorbidität (~75 %), Chronifizierungsrisiko bei F45.0/F45.4, somatische Sorgfalt und Abgrenzung von hypochondrischem Wahn sind Kernpunkte von LZ 2.6.",
      searchTerms: ["75 %", "Chronifizierung", "Prognose", "Hypochondrische"],
    },
    {
      id: "lz2-q48",
      goalId: "lz-2-som",
      unitId: "somatoform",
      skriptNum: 3,
      pageStart: 81,
      pageLabel: "Skript 3 · S. 81",
      type: "single",
      prompt:
        "Warum galt das bisherige ICD-10-Kriterium «medizinisch unerklärte körperliche Symptome» in der Fachwelt als problematisch und wurde in der ICD-11 abgeschafft (Skript 3, S. 81)?",
      options: [
        "Weil es Körper und Psyche dualistisch trennte, stigmatisierte und Personen mit realer Grunderkrankung ausschloss.",
        "Weil moderne Bildgebung inzwischen für 100 % aller somatoformen Symptome eine eindeutige organische Ursache nachweisen kann.",
        "Weil das Kriterium nur für Kinder und Jugendliche formuliert war und bei Erwachsenen nicht angewendet werden konnte.",
        "Weil in der ICD-11 alle körperbezogenen Beschwerden wieder dem Kapitel der depressiven Episoden zugeordnet wurden.",
        "Weil Ärzt:innen nach ICD-10 überhaupt keine körperlichen Untersuchungen vor einer Psychotherapie durchführen durften.",
      ],
      answer: 0,
      explanation:
        "Skript 3 (S. 81): Der Ausschlussbegriff «medizinisch unerklärt» war diagnostisch unscharf (viele Betroffene fühlten sich nicht ernst genommen) und schloss Patienten aus, die z. B. nach einem realen Herzinfarkt eine massiv übersteigerte symptombezogene Angst/Beschäftigung entwickelten.",
      searchTerms: ["medizinisch unerklärt", "übermässige", "Somatische Belastungsstörungen"],
    },
  ];
})();
