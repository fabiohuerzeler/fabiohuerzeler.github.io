/* ============================================================================
 * KP1 Lernziele — Prüfungsnahes Fragenpaket Block 1 (Skript 1 & 2)
 * 54 anspruchsvolle Fragen über alle 9 Block-1-Lernziele (je 6 Fragen pro LZ)
 * ZHAW-Niveau: plausible Distraktoren, keine Wort-Spoiler, klinische Vignetten
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B1 = [
    // =========================================================================
    // BLOCK 1A · SKRIPT 1 (30 Fragen: LZ 1.1 bis LZ 1.5, je 6 Fragen)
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
        "Nach der im Skript vorgestellten DSM-5-Definition psychischer Störungen (APA): Welche Konstellation schliesst eine psychische Störung aus, obwohl deutliche Belastungen oder Konflikte bestehen?",
      options: [
        "Eine anhaltende Störung der Emotionsregulation, bei der die betroffene Person subjektiv keinen eigenen Leidensdruck angibt.",
        "Ein wiederkehrendes Verhalten, das in scharfem Konflikt mit gesellschaftlichen Konventionen steht, ohne psychobiologische Dysfunktion.",
        "Ein psychisches Syndrom mit ausgeprägten körperlichen Beschwerden, für das kein organischer Organbefund nachweisbar ist.",
        "Eine depressive Episode nach einer schmerzhaften Trennung, die mit deutlicher Beeinträchtigung der Arbeitsfähigkeit einhergeht.",
        "Ein Syndrom mit veränderter Kognition und Realitätsprüfung, das erst im späteren Erwachsenenalter nach Belastungen auftritt.",
      ],
      answer: 1,
      explanation:
        "Gemäss APA-Definition (Skript 1, S. 24) gelten sozial abweichende Verhaltensweisen (z. B. politischer, religiöser oder sexueller Art) und Konflikte zwischen Individuum und Gesellschaft nicht als psychische Störungen, sofern sie nicht aus einer zugrundeliegenden Dysfunktion resultieren. Ein fehlender subjektiver Leidensdruck (z. B. Manie, Wahn) schliesst hingegen eine Störung nicht aus.",
      searchTerms: ["psychische Störung", "APA", "Dysfunktion", "sozial abweichende"],
    },
    {
      id: "lz1-q02",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 21,
      pageLabel: "Skript 1 · S. 21–22",
      type: "match",
      prompt:
        "Ordnen Sie jedes konkrete klinische Fallbeispiel derjenigen Normart zu, die im jeweiligen Beispiel primär herangezogen wird.",
      pairs: [
        {
          left: "Eine Person erzielt in einem Depressionsfragebogen einen Wert, der mehr als zwei Standardabweichungen über dem Bevölkerungsdurchschnitt liegt.",
          right: "Statistische Norm",
        },
        {
          left: "Ein Mann schläft trotz hoher Arbeitsleistung seit Monaten kaum noch und leidet stark unter seiner inneren Erschöpfung, obwohl sein Umfeld nichts bemerkt.",
          right: "Subjektive Norm",
        },
        {
          left: "In einem kulturellen Kontext wird lautes Weinen auf einer Beerdigung erwartet, während dasselbe Verhalten im Sitzungszimmer als befremdlich bewertet wird.",
          right: "Soziale Norm",
        },
        {
          left: "Aufgrund ausgeprägter Ängste kann eine Studentin weder öffentliche Verkehrsmittel nutzen noch ihre Prüfungen absolvieren.",
          right: "Funktionsnorm",
        },
        {
          left: "Ein Konzept definiert psychische Gesundheit als vollkommenen Zustand innerer Ausgeglichenheit, Selbstverwirklichung und Konfliktfreiheit.",
          right: "Idealnorm",
        },
        {
          left: "Eine Abweichung wird anhand messbarer körperlicher Prozesse, etwa neuroendokriner Dysregulation oder veränderter Gehirnstrukturen, definiert.",
          right: "Biologische Norm",
        },
      ],
      options: [
        "Statistische Norm",
        "Subjektive Norm",
        "Soziale Norm",
        "Funktionsnorm",
        "Idealnorm",
        "Biologische Norm",
      ],
      explanation:
        "Skript 1 (S. 22) unterscheidet fünf Normarten zur Beurteilung von Devianz: Statistische (Verteilungsabweichung), Subjektive (eigenes Erleben/Leiden), Soziale (kulturelle Konvention), Funktions- (Alltags-/Rollenbewältigung) und Idealnorm (theoretischer Vollkommenheitsmassstab).",
      searchTerms: ["Devianz", "Arten von Normen", "Funktionsnorm", "Idealnorm"],
    },
    {
      id: "lz1-q03",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 19,
      pageLabel: "Skript 1 · S. 19–24",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Abgrenzung von «gesund» und «krank» sowie zur Definition psychischer Störungen (Skript 1):",
      statements: [
        {
          text: "Eine statistische Abweichung von der Bevölkerungsnorm ist für sich genommen weder hinreichend noch zwingend krankheitswertig (z. B. Hochbegabung).",
          correct: true,
          reason: "Korrekt (Skript 1, S. 21–22): Statistische Seltenheit allein begründet keine Störung; es bedarf zusätzlicher Kriterien wie Dysfunktion, Leidensdruck oder Beeinträchtigung.",
        },
        {
          text: "Die kategoriale Betrachtung erleichtert klinische Entscheidungen (z. B. Behandlungsindikation), verliert aber Informationen über Übergangsbereiche und Schweregrade.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 19): Kategoriale Grenzen sind handlungspraktisch, während dimensionale Ansätze kontinuierliche Übergänge abbilden.",
        },
        {
          text: "Nach APA muss bei jeder psychischen Störung zwingend ein deutlicher subjektiver Leidensdruck der betroffenen Person selbst vorliegen.",
          correct: false,
          reason: "Falsch (Skript 1, S. 23–24): Psychische Störungen gehen «gewöhnlich» mit Leidensdruck ODER Beeinträchtigung einher; bei fehlender Einsicht (z. B. Manie, Demenz) kann subjektiver Leidensdruck fehlen.",
        },
        {
          text: "Eine erwartbare, kulturell anerkannte Reaktion auf einen üblichen Stressor oder den Verlust einer nahestehenden Person erfüllt nach APA keine psychische Störung.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 24): Genau dieses Ausschlusskriterium grenzt normative Trauer- und Belastungsreaktionen von Störungen ab.",
        },
      ],
      explanation:
        "Skript 1 (S. 19–24) zeigt die Grenzen einzelner Normbegriffe, den Kontrast dimensional vs. kategorial sowie die zentralen Ein- und Ausschlussklauseln der APA-Definition.",
      searchTerms: ["dimensional", "kategorial", "APA", "Leidensdruck"],
    },
    {
      id: "lz1-q04",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 21,
      pageLabel: "Skript 1 · S. 20–22",
      type: "single",
      prompt:
        "Ein 34-jähriger Patient befindet sich in einer ausgeprägten manischen Episode: Er schläft kaum, verschenkt Ersparnisse und erlebt sich als besonders kreativ und beschwerdefrei. Welcher kritische Punkt der vier Definitionsmerkmale nach Skript 1 zeigt sich hier am deutlichsten?",
      options: [
        "Eine Störung liegt nur vor, wenn alle vier Merkmale (Devianz, Leidensdruck, Beeinträchtigung, Gefährdung) gleichzeitig erfüllt sind.",
        "Subjektiver Leidensdruck kann trotz schwerer Beeinträchtigung fehlen, weshalb kein einzelnes Merkmal allein ausreicht.",
        "Da die subjektive Norm nicht verletzt ist, ist eine psychiatrische Diagnose nach kategorialer Logik erst bei Selbstgefährdung zulässig.",
        "In solchen Fällen greift primär die statistische Norm, weil die Funktionsnorm bei gesteigertem Antrieb unauffällig bleibt.",
        "Das Beispiel belegt, dass psychische Störungen ausschliesslich über die soziale Norm des Umfelds definiert werden können.",
      ],
      answer: 1,
      explanation:
        "Skript 1 (S. 21–22) betont, dass keines der vier Kennzeichen (Devianz, Leidensdruck, Beeinträchtigung, Selbst-/Fremdgefährdung) für sich allein hinreichend oder bei jeder Störung zwingend vorhanden ist — gerade bei Manie oder Psychosen fehlt oft der subjektive Leidensdruck.",
      searchTerms: ["Kennzeichen psychischer Erkrankungen", "Leidensdruck", "Beeinträchtigung", "Devianz"],
    },
    {
      id: "lz1-q05",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 25,
      pageLabel: "Skript 1 · S. 25–26",
      type: "single",
      prompt:
        "Welche Schwerpunktsetzung unterscheidet die im Skript diskutierte WHO-Leitlinie (2025) vom historischen Modell der psychiatrischen Versorgung am treffendsten?",
      options: [
        "Sie schlägt vor, ambulante Angebote zugunsten zentralisierter psychiatrischer Fachkliniken auszubauen, um Qualitätsstandards zu vereinheitlichen.",
        "Sie fordert die Ablösung standardisierter Diagnosesysteme, da jede diagnostische Einordnung zwangsläufig zu Stigmatisierung führe.",
        "Sie verlagert den Fokus auf Menschenrechte, ganzheitliche gemeindenahe Versorgung, Prävention, soziale Determinanten und Peer-Beteiligung.",
        "Sie priorisiert biomedizinische Früherkennung über psychosoziale Faktoren, um die Krankheitslast junger Erwachsener rascher zu senken.",
        "Sie sieht vor, die Indikation stationärer Aufnahmen stärker an sozialer Devianz statt an funktionaler Beeinträchtigung auszurichten.",
      ],
      answer: 2,
      explanation:
        "Die WHO-Leitlinie 2025 (Skript 1, S. 26) markiert den Wandel weg von reiner Verwahrung hin zu menschenrechtsbasierter, ganzheitlicher und vernetzter Versorgung, Prävention, Berücksichtigung sozialer Bedingungen sowie aktiver Mitbestimmung von Betroffenen.",
      searchTerms: ["WHO 2025", "Menschenrechte", "Prävention", "Mitbestimmung"],
    },
    {
      id: "lz1-q06",
      goalId: "lz-1-1",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 19,
      pageLabel: "Skript 1 · S. 19–22",
      type: "kprim",
      prompt:
        "Ein Forschungsteam vergleicht dimensionale und kategoriale Ansätze zur Beschreibung psychischer Gesundheit. Welche Aussagen treffen gemäss Skript 1 zu?",
      statements: [
        {
          text: "Im dimensionalen Verständnis werden Symptome als Ausprägungen auf einem Kontinuum betrachtet, sodass zwischen unauffällig und klinisch bedeutsam fliessende Übergänge bestehen.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 19): Die dimensionale Perspektive bildet graduelle Abstufungen ab.",
        },
        {
          text: "Im klinischen Alltag werden kategoriale Entscheidungen heute vollständig durch rein dimensionale Schweregrad-Profile ohne Schwellenwerte ersetzt.",
          correct: false,
          reason: "Falsch (Skript 1, S. 19): Behandlungs-, Kostenübernahme- und Forschungsentscheidungen verlangen im klinischen Alltag weiterhin kategoriale Schwellenwerte trotz kontinuierlicher Symptomverteilung.",
        },
        {
          text: "Die Idealnorm ist für die klinische Routinediagnostik besonders hilfreich, weil sie präzise empirische Cut-off-Werte für Störungen liefert.",
          correct: false,
          reason: "Falsch (Skript 1, S. 22): Die Idealnorm setzt einen theoretischen Vollkommenheitsmassstab, der kaum erreichbar ist und keine empirischen Schwellenwerte liefert.",
        },
        {
          text: "Veränderungen körperlicher Funktionen (z. B. Schlaf, Appetit, Schmerz) werden im Gegenstandsbereich psychischer Erkrankungen grundsätzlich ausgeklammert und rein somatisch gewertet.",
          correct: false,
          reason: "Falsch (Skript 1, S. 20): Neben Emotion, Denken und Verhalten zählen auch Veränderungen körperlicher Funktionen und Empfindungen ausdrücklich zum Erscheinungsbild psychischer Erkrankungen.",
        },
      ],
      explanation:
        "Skript 1 (S. 19–22) verknüpft die dimensionale/kategoriale Debatte mit den vier klinischen Symptom-Ebenen und den Grenzen der fünf Normarten.",
      searchTerms: ["dimensional", "kategorial", "Idealnorm", "körperlichen Funktionen"],
    },

    // --- LZ 1.2: Modellperspektiven & Integration (S. 28–41) ---
    {
      id: "lz1-q07",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 29,
      pageLabel: "Skript 1 · S. 29–33",
      type: "single",
      prompt:
        "Welche Einschätzung zur neurobiologischen Perspektive auf depressive Erkrankungen (insbesondere zur Monoamin-Hypothese) entspricht der Darstellung in Skript 1 am genauesten?",
      options: [
        "Die Monoamin-Hypothese gilt heute als empirisch widerlegt, weshalb Neurotransmitter in aktuellen ätiologischen Modellen keine Rolle mehr spielen.",
        "Ein isolierter Serotoninmangel erklärt eine Depression nicht hinreichend, obwohl das Bild der chemischen Dysbalance weit verbreitet ist.",
        "Genetische Faktoren determinieren das Depressionsrisiko weitgehend unabhängig von frühen Stresseffekten oder Umweltbedingungen.",
        "Neurobiologische Befunde zeigen für die Depression eine eindeutige hirnstrukturelle Signatur, die als diagnostischer Biomarker eingesetzt wird.",
        "Die Monoamin-Hypothese bezieht sich ausschliesslich auf Dopamin, während Serotonin und Noradrenalin erst im Vulnerabilitäts-Stress-Modell ergänzt wurden.",
      ],
      answer: 1,
      explanation:
        "Skript 1 (S. 29) zitiert Pilkington et al. (2013): Rund 90 % glauben an eine einfache «chemische Dysbalance», doch die reine Monoamin-Mangel-These (Serotonin, Noradrenalin, Dopamin) greift zu kurz und muss im Zusammenspiel mit Genetik, Hirnnetzwerken und frühen Stresseffekten gesehen werden.",
      searchTerms: ["Monoamin-Hypothese", "Pilkington", "Serotonin", "chemische Dysbalance"],
    },
    {
      id: "lz1-q08",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 35,
      pageLabel: "Skript 1 · S. 35–38",
      type: "single",
      prompt:
        "Eine Patientin zieht sich nach dem Verlust ihrer Stelle zunehmend zurück, unternimmt keine angenehmen Aktivitäten mehr und erlebt dadurch noch weniger positive Rückmeldungen, was ihre Niedergeschlagenheit weiter verstärkt. Welchem Erklärungsansatz aus Skript 1 entspricht dieser Mechanismus am präzisesten?",
      options: [
        "Der kognitiven Triade nach Aaron T. Beck (negative Sicht auf Selbst, Welt und Zukunft).",
        "Dem Verstärkerverlust-Modell nach Lewinsohn innerhalb der kognitiv-behavioralen Perspektive.",
        "Freuds psychoanalytischer Abgrenzung zwischen normaler Trauerarbeit und pathologischer Melancholie.",
        "Der Monoamin-Hypothese im Rahmen der neurobiologischen Stressachsen- und Neurotransmitter-Regulation.",
        "Der sozialen Normabweichung im kategorialen Krankheitsmodell nach DSM-5.",
      ],
      answer: 1,
      explanation:
        "Während Beck auf systematisch verzerrte negative Grundannahmen (Selbst, Welt, Zukunft) fokussiert, beschreibt Lewinsohns Verstärkerverlust-Modell (Skript 1, S. 35) genau die Abwärtsspirale aus Rückzug, reduzierter positiver Verstärkung und zunehmender Depressivität.",
      searchTerms: ["Lewinsohn", "Verstärkerverlust", "Beck", "kognitiv-behavioral"],
    },
    {
      id: "lz1-q09",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 38,
      pageLabel: "Skript 1 · S. 38",
      type: "single",
      prompt:
        "Worin liegt gemäss Sigmund Freuds klassischer Arbeit «Trauer und Melancholie» (Skript 1, S. 38) der entscheidende Unterschied zwischen gesunder Trauer und pathologischer Melancholie?",
      options: [
        "Bei der Trauer fehlen Schlafstörungen und Interessenverlust, während diese Symptome für die Melancholie charakteristisch sind.",
        "Bei der Trauer bleibt das Selbstwertgefühl intakt, während bei der Melancholie Selbstvorwürfe und Ich-Verarmung hinzutreten.",
        "Trauer tritt ausschliesslich nach dem Tod einer Person auf, während Melancholie nur durch genetische Disposition ohne äusseren Anlass entsteht.",
        "In der Trauer richten sich aggressive Impulse gegen das Umfeld, während in der Melancholie vor allem soziale Normkonflikte dominieren.",
        "Die Melancholie klingt im Gegensatz zur Trauer typischerweise rascher ab, geht jedoch immer mit psychotischen Sinnestäuschungen einher.",
      ],
      answer: 1,
      explanation:
        "Nach Freud (1917, Skript 1 S. 38) teilen Trauer und Melancholie tiefe Verstimmung, Interessenverlust und Hemmung — aber die Störung des Selbstgefühls (Selbstbeschimpfungen, «Der Schatten des Objekts fiel auf das Ich») unterscheidet die Melancholie von der Trauer.",
      searchTerms: ["Freud", "Trauer und Melancholie", "Selbstgefühl", "Schatten des Objekts"],
    },
    {
      id: "lz1-q10",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 28,
      pageLabel: "Skript 1 · S. 28–40",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Konzept bzw. Fallmerkmal dem passenden theoretischen Zugang aus Skript 1 zu.",
      pairs: [
        {
          left: "«Ich bin wertlos, niemand kann mir helfen und es wird nie wieder besser werden.»",
          right: "Kognitives Modell nach Beck",
        },
        {
          left: "Sozialer Rückzug senkt die Rate belohnender Alltagserfahrungen und hält die gedrückte Stimmung aufrecht.",
          right: "Verstärkerverlust-Modell (Lewinsohn)",
        },
        {
          left: "Unbewusste Verarbeitung eines Objektverlusts mündet in gegen das eigene Ich gerichtete Selbstvorwürfe.",
          right: "Psychodynamischer Zugang (Freud)",
        },
        {
          left: "Genetische Risikoallele interagieren mit frühen Stresserfahrungen und veränderter Neurotransmission.",
          right: "Neurobiologischer Zugang",
        },
        {
          left: "Eine geringe anlagebedingte Belastbarkeit führt erst beim Zusammentreffen mit einem akuten Lebensereignis zur Erkrankung.",
          right: "Vulnerabilitäts-Stress-Modell",
        },
        {
          left: "Eine Patientin wird anhand festgelegter Ein- und Ausschlusskriterien eindeutig einer abgrenzbaren diagnostischen Klasse zugeordnet (erfüllt vs. nicht erfüllt).",
          right: "Kategoriales Klassifikationsmodell",
        },
      ],
      options: [
        "Kognitives Modell nach Beck",
        "Verstärkerverlust-Modell (Lewinsohn)",
        "Psychodynamischer Zugang (Freud)",
        "Neurobiologischer Zugang",
        "Vulnerabilitäts-Stress-Modell",
        "Kategoriales Klassifikationsmodell",
      ],
      explanation:
        "Skript 1 (S. 28–40) fächert am Beispiel der Depression die neurobiologischen, verhaltenstherapeutischen (Lewinsohn), kognitiven (Beck), psychodynamischen (Freud) und integrativen (Vulnerabilität-Stress) Zugänge auf.",
      searchTerms: ["Beck", "Lewinsohn", "Freud", "Vulnerabilitäts-Stress-Modell"],
    },
    {
      id: "lz1-q11",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 40,
      pageLabel: "Skript 1 · S. 40–41",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum Vulnerabilitäts-Stress-Modell und zum wissenschaftstheoretischen Status psychologischer Störungsmodelle (Skript 1, S. 40–41):",
      statements: [
        {
          text: "Im Vulnerabilitäts-Stress-Modell kann eine sehr hohe individuelle Verletzlichkeit bereits bei relativ geringen Alltagsbelastungen eine Episode auslösen.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 40): Entscheidend ist das Wechselspiel aus Disposition (Vulnerabilität) und Ausmass der Belastung (Stress).",
        },
        {
          text: "Umgekehrt kann auch eine Person mit geringer Grundvulnerabilität erkranken, wenn aussergewöhnlich starke oder anhaltende Stressoren einwirken.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 40): Hoher Stress kann die Erkrankungsschwelle auch bei niedriger Ausgangsverletzlichkeit überschreiten.",
        },
        {
          text: "Vulnerabilität umfasst im integrativen Modell nicht nur genetische, sondern auch biographische, kognitive und psychosoziale Risikofaktoren.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 40): Sowohl biologische als auch frühe psychosoziale Erfahrungen, Bindungsmuster und kognitive Schemata tragen zur individuellen Vulnerabilität bei.",
        },
        {
          text: "Gemäss Fazit in Skript 1 (Hoyer) gilt keine vorliegende Störungstheorie als endgültig, statisch oder allgemeingültig.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 41): Theorien bleiben vorläufige Arbeitsmodelle mit jeweils eigenem Erkenntnisbeitrag.",
        },
      ],
      explanation:
        "Das integrative Vulnerabilitäts-Stress-Modell (Skript 1, S. 40–41) erklärt die Schwellenwert-Interaktion von Disposition und Belastung und warnt vor monokausaler Verabsolutierung einzelner Theorien.",
      searchTerms: ["Vulnerabilitäts-Stress-Modell", "Hoyer", "endgültig", "Disposition"],
    },
    {
      id: "lz1-q12",
      goalId: "lz-1-2",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 36,
      pageLabel: "Skript 1 · S. 36–41",
      type: "single",
      prompt:
        "Welche Aussage trifft auf die drei Komponenten der kognitiven Triade nach Aaron T. Beck NICHT zu?",
      options: [
        "Negative Sicht auf die eigene Person (z. B. sich als unfähig oder schuldig erleben).",
        "Negative Sicht auf die Umwelt bzw. Welt (z. B. Anforderungen als unüberwindbar erleben).",
        "Negative Sicht auf die Zukunft (z. B. Erwartung anhaltender Hoffnungslosigkeit).",
        "Die drei negativen Sichtweisen verstärken sich wechselseitig und stabilisieren die depressive Symptomatik.",
        "Negative Sicht auf die frühkindliche Bindungsgeschichte als primäre Ursache unbewusster Schuldgefühle.",
      ],
      answer: 4,
      explanation:
        "Becks kognitive Triade (Skript 1, S. 36) bezieht sich auf Selbst, Welt/Umwelt und Zukunft — nicht auf unbewusste frühkindliche Objektbeziehungen (dies entspricht dem psychodynamischen Zugang).",
      searchTerms: ["kognitive Triade", "Beck", "Selbst", "Zukunft"],
    },

    // --- LZ 1.3: Klassifikationssysteme DSM-5 / ICD-10 / ICD-11 (S. 43–55) ---
    {
      id: "lz1-q13",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 45,
      pageLabel: "Skript 1 · S. 43–46",
      type: "single",
      prompt:
        "Welches historische Problem machte die Rosenhan-Studie («On Being Sane in Insane Places», Skript 1 S. 45) sichtbar und welche zentrale Konsequenz förderte sie?",
      options: [
        "Sie zeigte, dass standardisierte Fragebögen zu falsch-negativen Diagnosen führen, und stärkte daher die freie klinische Intuition.",
        "Sie demonstrierte die geringe Zuverlässigkeit unstandardisierter Diagnosen und gab Anstoss für operationalisierte Kriterien.",
        "Sie belegte, dass Schizophrenie nicht von affektiven Störungen abgrenzbar ist, und führte zur Abschaffung kategorialer Systeme.",
        "Sie wies nach, dass stationäre Behandlung grundsätzlich unwirksam ist, und begründete die rein medikamentöse Ambulantisierung.",
        "Sie deckte auf, dass das DSM-5 strengere Schwellenwerte als die ICD-10 verwendet, was zur Einführung der ICD-11 führte.",
      ],
      answer: 1,
      explanation:
        "In Rosenhans Experiment (Skript 1, S. 45) erhielten gesunde Pseudopatient:innen aufgrund einer einzigen erfundenen Halluzination die Diagnose Schizophrenie und ihr normales Verhalten wurde im Licht des Labels umgedeutet — ein starker Impuls für explizite, operationalisierte Diagnosekriterien.",
      searchTerms: ["Rosenhan", "operationalisierte", "Schubladendenken", "Klassifikation"],
    },
    {
      id: "lz1-q14",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 51,
      pageLabel: "Skript 1 · S. 51–52 (+ Skript 2 · S. 5)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum Vergleich zwischen ICD-10 und DSM-5 (Skript 1, S. 51–52 & Skript 2, S. 5):",
      statements: [
        {
          text: "Die ICD-10 wird von der WHO herausgegeben und bildet im europäischen bzw. schweizerischen Klinikalltag das verbindliche Verschlüsselungssystem.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 51–52): Die ICD ist das internationale WHO-System und im klinischen Alltag (inkl. Abrechnung) massgeblich.",
        },
        {
          text: "Das DSM-5 weist gegenüber der ICD-10 häufig explizitere bzw. strengere Kriterien auf und spielt international eine zentrale Rolle in der Forschung.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 52 & Skript 2, S. 5): Genau diese beiden Punkte (explizitere/härtere Kriterien, Forschungsrelevanz) hebt das Skript hervor.",
        },
        {
          text: "Die ICD-10 berücksichtigt kulturelle Besonderheiten und geschlechtsspezifische Unterschiede differenzierter als das DSM-5.",
          correct: false,
          reason: "Falsch (Skript 1, S. 52): Umgekehrt geht das DSM-5 expliziter auf Geschlechts- und Kulturbesonderheiten ein als die ICD-10.",
        },
        {
          text: "Das DSM-5 entstand historisch erst nach der ICD-11 und übernahm deren strukturelle Neuerungen für den US-amerikanischen Raum.",
          correct: false,
          reason: "Falsch (Skript 1, S. 52): Das DSM-5 erschien 2013 deutlich vor der ICD-11 und diente ausdrücklich als «Wegweiser» für die ICD-11.",
        },
      ],
      explanation:
        "Skript 1 (S. 51–52) und Skript 2 (S. 5) stellen ICD-10 (WHO, klinischer Alltag) und DSM-5 (APA, forschungsleitend, teils härtere Kriterien, kultur-/geschlechtssensibler, Wegweiser für ICD-11) gegenüber.",
      searchTerms: ["ICD-10 versus DSM-5", "WHO", "Forschung", "Wegweiser"],
    },
    {
      id: "lz1-q15",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 55,
      pageLabel: "Skript 1 · S. 55",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Neuerung der ICD-11 dem jeweils betroffenen Kapitel bzw. Konzept zu.",
      pairs: [
        {
          left: "Statt starrer Einzeltypen steht neu ein übergreifender Schweregrad (leicht, mittel, schwer) mit optionalen Merkmalsdomänen im Zentrum.",
          right: "Persönlichkeitsstörungen",
        },
        {
          left: "Neu aufgenommen werden eine chronifizierte Form nach anhaltender Traumatisierung sowie pathologisch anhaltende Verlustreaktionen.",
          right: "Stressassoziierte Störungen",
        },
        {
          left: "Wiederkehrende Essanfälle ohne kompensatorische Massnahmen erhalten eine eigenständige Hauptdiagnose.",
          right: "Fütter- und Essstörungen",
        },
        {
          left: "Die bisherigen sechs Abhängigkeitskriterien werden auf drei zentrale Kriterienpaare verdichtet und die Stoffklassen erweitert.",
          right: "Störungen durch Substanzgebrauch",
        },
        {
          left: "Ein Phänomen wird entpathologisiert, aus dem Psychiatriekapitel herausgelöst und der sexuellen Gesundheit zugeordnet.",
          right: "Geschlechtsinkongruenz",
        },
        {
          left: "Bei depressiven Episoden entfallen starre Haupt- und Zusatzsymptomlisten zugunsten dreier Cluster, während das Funktionsniveau den Schweregrad mitbestimmt.",
          right: "Affektive Störungen",
        },
        {
          left: "Störungen mit aufdringlichen Ritualen und Impulsen werden aus dem Angstkapitel ausgegliedert und bilden gemeinsam mit Körperdysmorphie, Horten und Hair-Pulling ein eigenes Kapitel.",
          right: "Zwangsspektrumstörungen",
        },
      ],
      options: [
        "Persönlichkeitsstörungen",
        "Stressassoziierte Störungen",
        "Fütter- und Essstörungen",
        "Störungen durch Substanzgebrauch",
        "Geschlechtsinkongruenz",
        "Affektive Störungen",
        "Zwangsspektrumstörungen",
      ],
      explanation:
        "Diese fünf strukturellen Hauptänderungen von ICD-10 zu ICD-11 sind auf Skript 1, S. 55 im Überblick dargestellt.",
      searchTerms: ["Änderungen von ICD-10 zu ICD-11", "dimensional", "komplexe PTBS", "Binge-Eating"],
    },
    {
      id: "lz1-q16",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 55,
      pageLabel: "Skript 1 · S. 55",
      type: "single",
      prompt:
        "Welche der folgenden Aussagen zu den allgemeinen Veränderungen beim Übergang von der ICD-10 zur ICD-11 trifft NICHT zu?",
      options: [
        "Die eigenständige Kategorie «Störungen mit Beginn in der Kindheit und Jugend» entfällt zugunsten einer Lebensspannen-Perspektive.",
        "Bei Persönlichkeitsstörungen wird der kategoriale Ansatz weitgehend durch ein dimensionales Schweregradmodell abgelöst.",
        "Neu werden unter anderem die komplexe PTBS, die anhaltende Trauerstörung und die Binge-Eating-Störung explizit aufgenommen.",
        "Zur Schärfung der Trennschärfe werden dimensionale Elemente gestrichen und strengere Kategorien eingeführt.",
        "Transsexualität wird aus dem Kapitel der psychischen Störungen entfernt und neu als Geschlechtsinkongruenz geführt.",
      ],
      answer: 3,
      explanation:
        "Das Gegenteil ist der Fall (Skript 1, S. 55): Die ICD-11 stärkt dimensionale Elemente (z. B. Schweregrad bei Persönlichkeitsstörungen, Symptomdomänen bei Schizophrenie, Gewichtung bei Depression), statt sie zu entfernen.",
      searchTerms: ["Änderungen von ICD-10 zu ICD-11", "Lebensspanne", "dimensional", "Geschlechtsinkongruenz"],
    },
    {
      id: "lz1-q17",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 43,
      pageLabel: "Skript 1 · S. 43–46",
      type: "single",
      prompt:
        "Warum bezeichnet Skript 1 psychiatrische Diagnosen als «zeitlich begrenzte Konstrukte» und Klassifikationssysteme als «Konsensus-Systeme»?",
      options: [
        "Weil psychiatrische Diagnosen aus Datenschutzgründen nach spätestens fünf Jahren aus der Krankenakte gelöscht werden müssen.",
        "Weil sie auf fachlicher Übereinkunft nach aktuellem Wissensstand beruhen und sich mit neuer Evidenz wandeln.",
        "Weil die Validität psychiatrischer Diagnosen heute vollständig über biologische Laborparameter abgesichert ist und nur die Codes wechseln.",
        "Weil diagnostische Kriterien nur für Forschungsstudien verbindlich sind, im klinischen Alltag jedoch frei interpretiert werden dürfen.",
        "Weil psychische Störungen grundsätzlich selbstlimitierend verlaufen und daher nur zeitlich befristet vergeben werden können.",
      ],
      answer: 1,
      explanation:
        "Skript 1 (S. 43 & 46) unterstreicht: Klassifikationssysteme sind nie ideal, sondern historisch und gesellschaftlich geprägte Konsensus-Systeme (z. B. Entpathologisierung von Homosexualität und Transsexualität, Neuaufnahme komplexer PTBS).",
      searchTerms: ["Konsensus", "zeitlich begrenzte Konstrukte", "Klassifikationssysteme"],
    },
    {
      id: "lz1-q18",
      goalId: "lz-1-3",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 45,
      pageLabel: "Skript 1 · S. 43–55",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Nutzen und Grenzen operationalisierter Klassifikationssysteme (Skript 1):",
      statements: [
        {
          text: "Explizite diagnostische Kriterien senken typischerweise die Beurteilerübereinstimmung (Reliabilität), weil sie den klinischen Ermessensspielraum zu stark einengen.",
          correct: false,
          reason: "Falsch (Skript 1, S. 43–46): Das Gegenteil trifft zu — gerade die Erhöhung der Interrater-Reliabilität war das zentrale Ziel operationalisierter Kriterien.",
        },
        {
          text: "Hohe Reliabilität einer Diagnose garantiert automatisch auch eine hohe inhaltliche Validität des zugrundeliegenden Störungskonstrukts.",
          correct: false,
          reason: "Falsch (Skript 1, S. 43–46): Zwei Fachpersonen können sich streng an dieselben Kriterien halten (hohe Reliabilität), auch wenn das Konstrukt selbst noch unscharf oder revisionsbedürftig ist.",
        },
        {
          text: "Klassifikationssysteme können eine hilfreiche gemeinsame Fachsprache schaffen, bergen aber auch das Risiko von Stigmatisierung und Schubladendenken.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 43–45): Das Skript stellt genau diesen Nutzen-Risiko-Zielkonflikt heraus.",
        },
        {
          text: "Neue Diagnosen in der ICD-11 (wie Gaming Disorder oder Binge-Eating) werden erst aufgenommen, wenn für sie ein eindeutiger Labor-Biomarker nachgewiesen wurde.",
          correct: false,
          reason: "Falsch (Skript 1, S. 43 & 55): Änderungen in ICD/DSM entstehen durch internationale Experten- und Konsensusverfahren auf klinisch-empirischer Basis, nicht über einzelne Labor-Biomarker.",
        },
      ],
      explanation:
        "Operationalisierte Diagnostik (Skript 1, S. 43–55) erhöht Transparenz und Reliabilität, bleibt aber ein fortlaufend zu prüfendes Konsensus-Werkzeug.",
      searchTerms: ["Klassifikation", "Reliabilität", "Stigmatisierung", "Konsensus"],
    },

    // --- LZ 1.4: Wichtige epidemiologische Begriffe (S. 57–65 + Skript 6 S. 11 & 23) ---
    {
      id: "lz1-q19",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 60,
      pageLabel: "Skript 1 · S. 60–62",
      type: "match",
      prompt:
        "Ordnen Sie jedes konkrete epidemiologische Rechen- oder Forschungsbeispiel dem passenden Fachbegriff zu.",
      pairs: [
        {
          left: "Von 10'000 Einwohner:innen entwickeln 80 Personen im Verlauf des Jahres 2024 erstmals eine depressive Episode.",
          right: "Inzidenz",
        },
        {
          left: "Am Stichtag 1. Oktober erfüllen 4,5 % einer repräsentativen Stichprobe die Kriterien einer Angststörung.",
          right: "Punktprävalenz",
        },
        {
          left: "Eine Patientin erfüllt gleichzeitig die Kriterien einer sozialen Phobie und einer Alkoholabhängigkeit.",
          right: "Komorbidität",
        },
        {
          left: "Eine Gesundheitsanalyse addiert durch chronische Depression beeinträchtigte Lebensjahre und durch Suizid verlorene Lebensjahre.",
          right: "DALY",
        },
        {
          left: "Eine Therapie gewinnt zwei zusätzliche Lebensjahre, die jeweils mit dem Lebensqualitätsgewicht 0,75 bewertet werden (1,5 Einheiten).",
          right: "QALY",
        },
        {
          left: "In einer retrospektiven Bevölkerungsbefragung berichten 18 % der Befragten, mindestens einmal im bisherigen Leben eine depressive Episode erlebt zu haben.",
          right: "Lebenszeitprävalenz",
        },
        {
          left: "Eine Fall-Kontroll-Studie berechnet das Verhältnis der Erkrankungschance bei exponierten Personen zur Erkrankungschance bei nicht exponierten Personen (Wert = 3,2).",
          right: "Odds Ratio",
        },
      ],
      options: [
        "Inzidenz",
        "Punktprävalenz",
        "Lebenszeitprävalenz",
        "Komorbidität",
        "DALY",
        "QALY",
        "Odds Ratio",
      ],
      explanation:
        "Skript 1 (S. 60–62) unterscheidet Inzidenz (Neuerkrankungen im Zeitraum), Punkt-/12-Monats-/Lebenszeitprävalenz, Komorbidität sowie die Gesundheitsmasse DALY (verlorene gesunde Jahre: YLL + YLD) und QALY (qualitätsgewichtete gewonnene/verbleibende Lebensjahre).",
      searchTerms: ["Inzidenz", "Punktprävalenz", "Komorbidität", "DALY", "QALY"],
    },
    {
      id: "lz1-q20",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 60,
      pageLabel: "Skript 1 · S. 60–61 (+ Skript 2 · S. 7)",
      type: "single",
      prompt:
        "In einer Stadt mit 10'000 Personen sind im Jahr 2024 insgesamt 500 Personen an einer Depression erkrankt. 420 waren bereits vor 2024 erkrankt, 80 erkrankten 2024 neu. Welche Aussage ist korrekt?",
      options: [
        "Die 12-Monats-Prävalenz beträgt 5,0 % und die 12-Monats-Inzidenz beträgt 0,8 %.",
        "Die 12-Monats-Prävalenz beträgt 4,2 % und die 12-Monats-Inzidenz beträgt 0,8 %.",
        "Die Punktprävalenz beträgt 5,0 % und die Lebenszeitprävalenz beträgt 4,2 %.",
        "Die 12-Monats-Prävalenz beträgt 0,8 % und die 12-Monats-Inzidenz beträgt 5,0 %.",
        "Die 12-Monats-Inzidenz beträgt 4,2 %, weil chronische Verläufe bei der Berechnung mitgezählt werden.",
      ],
      answer: 0,
      explanation:
        "Originalbeispiel aus Skript 2, S. 7 (zu Skript 1, S. 60–61): Die 12-Monats-Prävalenz erfasst alle im Zeitraum Erkrankten (500 / 10'000 = 5,0 %), die Inzidenz nur die Neuerkrankungen (80 / 10'000 = 0,8 %).",
      searchTerms: ["Prävalenz", "Inzidenz", "Neuerkrankungen"],
    },
    {
      id: "lz1-q21",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 64,
      pageLabel: "Skript 1 · S. 63–65 (+ Skript 6 · S. 11)",
      type: "single",
      prompt:
        "In einer Kohorte erkranken 40 von 100 Personen mit Kindheitstrauma an einer Depression, aber nur 20 von 100 Personen ohne Kindheitstrauma. Welche Werte ergeben sich für Risk Ratio (RR) und Odds Ratio (OR)?",
      options: [
        "RR = 2,00 und OR = 2,00 (beide Kennzahlen sind identisch).",
        "RR = 2,00 und OR ≈ 2,67 (das OR überschätzt das relative Risiko).",
        "RR ≈ 2,67 und OR = 2,00 (das RR ist bei häufigen Ereignissen grösser).",
        "RR = 0,50 und OR ≈ 0,38 (das Risiko ist in der exponierten Gruppe halbiert).",
        "RR = 1,50 und OR = 2,00 (die Basisrate wird vom Zähler abgezogen).",
      ],
      answer: 1,
      explanation:
        "Originalbeispiel aus Skript 6, S. 11 (zu Skript 1, S. 63–65): RR = 0,40 / 0,20 = 2,00. Odds mit Trauma = 40/60 = 0,667; Odds ohne Trauma = 20/80 = 0,25; OR = 0,667 / 0,25 = 2,67. Bei häufigen Ereignissen entfernt sich das OR weiter von 1 als das RR.",
      searchTerms: ["Risk Ratio", "Odds Ratio", "Kindheitstrauma"],
    },
    {
      id: "lz1-q22",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 64,
      pageLabel: "Skript 1 · S. 63–65",
      type: "kprim",
      prompt:
        "Unter Medikament A entwickeln 20 von 100 Personen eine Nebenwirkung, unter Placebo 50 von 100 (Skript 1, S. 65). Beurteilen Sie folgende Aussagen zu Risk Ratio (RR) und Odds Ratio (OR):",
      statements: [
        {
          text: "Das Risk Ratio beträgt 0,40; das Nebenwirkungsrisiko ist unter Medikament A somit um 60 % tiefer als unter Placebo.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 65): RR = 0,20 / 0,50 = 0,40 (60 % relative Risikoreduktion).",
        },
        {
          text: "Das Odds Ratio beträgt in diesem Beispiel 0,25 und weicht damit deutlich vom Risk Ratio ab.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 65): Odds A = 20/80 = 0,25; Odds Placebo = 50/50 = 1,00; OR = 0,25 / 1,00 = 0,25.",
        },
        {
          text: "Bei sehr seltenen Erkrankungen (z. B. 0,1 % vs. 0,2 %) liegen Risk Ratio und Odds Ratio numerisch sehr nahe beieinander.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 65): Weil 1 − p bei kleinem p nahe 1 liegt, gilt OR ≈ RR bei seltenen Ereignissen.",
        },
        {
          text: "Ein Odds Ratio von 2,5 darf bei häufigen psychischen Störungen direkt als «2,5-fach höheres Erkrankungsrisiko» interpretiert werden.",
          correct: false,
          reason: "Falsch (Skript 1, S. 64–65): OR ist ein Chancenverhältnis (p/(1−p)), kein Risikoverhältnis — bei häufigen Störungen überschätzt OR das RR systematisch.",
        },
      ],
      explanation:
        "Skript 1 (S. 63–65) schärft die Unterscheidung von Risiko (p) vs. Odds (p/(1−p)) und zeigt, weshalb OR nur bei seltenen Ereignissen näherungsweise als RR gelesen werden darf.",
      searchTerms: ["Risk Ratio", "Odds Ratio", "Chancenverhältnis", "seltenen"],
    },
    {
      id: "lz1-q23",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 60,
      pageLabel: "Skript 1 · S. 60–64 (+ Skript 6 · S. 23)",
      type: "kprim",
      prompt:
        "Prüfungsnahe Kprim-Aufgabe (vgl. Skript 6, S. 23): Beurteilen Sie folgende Aussagen zu epidemiologischen Kennzahlen:",
      statements: [
        {
          text: "Wenn eine neue Therapie das Überleben chronisch Erkrankter verbessert, ohne die Heilungsrate zu erhöhen, kann die Prävalenz steigen, obwohl die Inzidenz unverändert bleibt.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 60–61): Prävalenz hängt von Inzidenz UND Krankheitsdauer ab; längere Dauer erhöht die Prävalenz bei konstanter Inzidenz.",
        },
        {
          text: "Die Punktprävalenz einer kurz dauernden, episodischen Störung ist in der Regel deutlich höher als deren 12-Monats-Prävalenz.",
          correct: false,
          reason: "Falsch (Skript 1, S. 60): Umgekehrt ist die Punktprävalenz immer kleiner oder höchstens gleich gross wie die 12-Monats- und Lebenszeitprävalenz.",
        },
        {
          text: "Hohe DALY-Werte einer Erkrankung signalisieren eine hohe Krankheitslast, während hohe QALY-Werte für viele qualitätsgewichtete Lebensjahre stehen.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 62): DALYs messen verlorene gesunde Jahre (niedriger = besser), QALYs messen gewonnene/erlebte gesunde Jahre (höher = besser).",
        },
        {
          text: "Ein Risk Ratio von 1,0 bedeutet, dass in beiden untersuchten Gruppen überhaupt niemand erkrankt ist.",
          correct: false,
          reason: "Falsch (Skript 1, S. 64): RR = 1,0 bedeutet lediglich, dass das Risiko in beiden Gruppen gleich hoch ist (z. B. je 20 %).",
        },
      ],
      explanation:
        "Prävalenz vs. Inzidenz, die umgekehrte Polung von DALY und QALY sowie der Nullwert (1,0) von RR/OR sind zentrale Prüfungsfallen in Block 1A und Skript 6.",
      searchTerms: ["QALY", "DALY", "Prävalenz", "Inzidenz"],
    },
    {
      id: "lz1-q24",
      goalId: "lz-1-4",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 62,
      pageLabel: "Skript 1 · S. 61–62",
      type: "single",
      prompt:
        "Worin liegt der konzeptionelle Kernunterschied zwischen DALY und QALY gemäss Skript 1 (S. 62)?",
      options: [
        "DALY erfasst ausschliesslich somatische Erkrankungen, während QALY speziell für psychische Störungen entwickelt wurde.",
        "DALY misst durch Behinderung und Tod verlorene Jahre, QALY die lebensqualitätsgewichteten gelebten Jahre.",
        "DALY bezieht sich auf die Punktprävalenz einer Klinikstichprobe, QALY auf die Lebenszeitinzidenz der Gesamtbevölkerung.",
        "DALY berücksichtigt nur vorzeitige Mortalität (YLL), während QALY nur die subjektive Krankheitsdauer (YLD) einbezieht.",
        "Bei DALY entspricht 1 voller Gesundheit und 0 dem Tod, während bei QALY 1 einem verlorenen Lebensjahr entspricht.",
      ],
      answer: 1,
      explanation:
        "DALY (Disability-Adjusted Life Years = YLL + YLD) quantifiziert verlorene gesunde Lebensjahre (Krankheitslast); QALY (Quality-Adjusted Life Years, 1 = volle Gesundheit, 0 = Tod) quantifiziert qualitätsgewichtete Lebensjahre (Skript 1, S. 62).",
      searchTerms: ["DALY", "QALY", "YLL", "YLD"],
    },

    // --- LZ 1.5: Häufigkeit, Ersterkrankungsalter & Bevölkerungsgruppen (S. 66–76) ---
    {
      id: "lz1-q25",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 66,
      pageLabel: "Skript 1 · S. 66–68",
      type: "single",
      prompt:
        "Warum stehen psychische Störungen bei Jugendlichen und jungen Erwachsenen gemessen an DALYs weltweit an Platz 1 (über alle Altersgruppen Platz 6, Skript 1 S. 66)?",
      options: [
        "Weil die Mortalität psychischer Störungen im Jugendalter höher ist als die kombinierte Sterblichkeit durch Herz-Kreislauf-Erkrankungen im Alter.",
        "Weil viele psychische Störungen bereits früh im Lebensverlauf beginnen und über Jahre starke Beeinträchtigungen (YLD) verursachen.",
        "Weil Global-Burden-of-Disease-Analysen bei Jugendlichen ausschliesslich QALY-Werte und keine körperlichen Erkrankungen erheben.",
        "Weil Angststörungen und Demenzen ihre höchste Inzidenz gemeinsam zwischen dem 15. und 25. Lebensjahr erreichen.",
        "Weil die Lebenszeitprävalenz psychischer Störungen im Jugendalter rechnerisch höher ist als im höheren Erwachsenenalter.",
      ],
      answer: 1,
      explanation:
        "Gemäss Skript 1 (S. 66–69) setzen viele psychische Störungen früh (Kindheit, Jugend, junges Erwachsenenalter) ein und führen bei geringer somatischer Konkurrenzlast im jungen Alter zu enormen YLD/DALY-Werten (Rang 1 bei Jugendlichen/jungen Erwachsenen, Rang 6 gesamt).",
      searchTerms: ["Global Burden of Disease", "DALY", "Jugendlichen", "Platz 1"],
    },
    {
      id: "lz1-q26",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 73,
      pageLabel: "Skript 1 · S. 73",
      type: "single",
      prompt:
        "Zwei europäische Studien finden für dieselbe Störung deutlich unterschiedliche 12-Monats-Prävalenzen (8 % vs. 15 %). Welcher Faktor zählt gemäss Skript 1 (S. 73) NICHT zu den vier zentralen methodischen/kontextuellen Ursachen dafür?",
      options: [
        "Unterschiedliche Erhebungsmethoden (z. B. klinische Fremdeinschätzung vs. Selbstbeurteilungsfragebogen).",
        "Verwendung unterschiedlicher Klassifikationssysteme mit abweichenden Schwellenwerten (z. B. DSM vs. ICD).",
        "Abweichende Untersuchungszeiträume (z. B. Erhebung vor vs. während gesellschaftlicher Krisen).",
        "Unterschiede in der untersuchten Bevölkerungsgruppe sowie kulturelle Faktoren wie Stigma oder Geschlechterrollen.",
        "Die Verwendung unterschiedlicher psychotherapeutischer Behandlungsverfahren in der jeweiligen Versorgungsregion.",
      ],
      answer: 4,
      explanation:
        "Skript 1 (S. 73) nennt exakt vier Ursachenblöcke für abweichende Prävalenzangaben: Untersuchungsmethoden (Fremd-/Selbsteinschätzung), Klassifikationssysteme (DSM vs. ICD), Untersuchungszeiträume sowie untersuchte Bevölkerungsgruppen und kulturelle Faktoren (z. B. Geschlecht, Stigma).",
      searchTerms: ["Ursachen für unterschiedliche Angaben", "Prävalenz", "Fremd-", "Stigma"],
    },
    {
      id: "lz1-q27",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 68,
      pageLabel: "Skript 1 · S. 68–76",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu epidemiologischen Befunden und Versorgungsdaten aus Skript 1 (S. 68–76):",
      statements: [
        {
          text: "Laut der ZHAW-Kostenstudie (Stucki et al., 2023) stellen psychische und Suchterkrankungen mit 14,6 % (CHF 11,4 Mrd.) den grössten Ausgabenposten im Schweizer Gesundheitswesen dar.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 76): Sie liegen knapp vor den muskuloskelettalen Erkrankungen (14,1 %) auf Platz 1.",
        },
        {
          text: "In der niederländischen Verlaufsstudie (Ten Have et al., 2023) verdoppelte sich die Gesamtprävalenz psychischer Störungen während der Covid-19-Pandemie über alle Altersgruppen.",
          correct: false,
          reason: "Falsch (Skript 1, S. 71): Über die Gesamtbevölkerung zeigte sich kein signifikanter Anstieg — wohl aber eine deutliche Zunahme bei Kindern/Jugendlichen und jungen Frauen.",
        },
        {
          text: "Wenn in einer Übersichtstabelle (Wittchen et al., 2011) Störung A eine höhere Prozent-Prävalenz als Störung B zeigt, muss Störung A zwingend auch mehr absolut Betroffene aufweisen.",
          correct: false,
          reason: "Falsch (Skript 1, S. 68 & Skript 6, S. 15): Wenn die Prozentangaben auf unterschiedlich grossen Altersgruppen basieren (z. B. nur 65+ bei Demenz), kann eine höhere Prozentrate einer kleineren absoluten Fallzahl entsprechen.",
        },
        {
          text: "Geschlechtsunterschiede in Prävalenzen betreffen je nach Störungsgruppe unterschiedliche Richtungen (z. B. häufiger Depression/Angst bei Frauen, häufiger Alkoholstörungen bei Männern).",
          correct: true,
          reason: "Korrekt (Skript 1, S. 70–73): Internalisierende Störungen (Depression, Angst, Essstörungen) sind bei Frauen häufiger, externalisierende/Substanzstörungen häufiger bei Männern.",
        },
      ],
      explanation:
        "Die vier Aussagen prüfen den kritischen Umgang mit Schweizer Kostendaten (Stucki), Pandemie-Verläufen (Ten Have), Altersgruppen-Bezugsgrössen (Wittchen) und Geschlechtsmustern (Skript 1, S. 68–76).",
      searchTerms: ["Stucki", "Ten Have", "Wittchen", "Gesundheitskosten"],
    },
    {
      id: "lz1-q28",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 68,
      pageLabel: "Skript 1 · S. 68 (+ Skript 6 · S. 15)",
      type: "single",
      prompt:
        "In einer epidemiologischen Übersicht (Wittchen et al., 2011; Skript 1 S. 68) wird für Störung X eine Prävalenz von 5,4 % bei 6,3 Mio. Betroffenen angegeben, für Störung Y jedoch 3,4 % bei 11,1 Mio. Betroffenen. Was erklärt diesen scheinbaren Widerspruch?",
      options: [
        "Bei Störung X wurde die Punktprävalenz berichtet, bei Störung Y hingegen die kumulierte Lebenszeitinzidenz.",
        "Die beiden Prozentangaben beziehen sich auf unterschiedlich grosse Alters-Teilpopulationen (z. B. 65+ vs. 18–65).",
        "Störung X weist eine höhere Komorbiditätsrate auf, sodass Betroffene in der Prozentrate doppelt gezählt wurden.",
        "Die Angaben für Störung X stammen aus dem DSM-5, während für Störung Y die weiter gefasste ICD-10 verwendet wurde.",
        "Störung Y verläuft überwiegend chronisch, weshalb die absolute Zahl höher ausfällt als der prozentuale Anteil.",
      ],
      answer: 1,
      explanation:
        "Original-Prüfungshinweis aus Skript 1, S. 68 und Skript 6, S. 15: Eine höhere Prozentzahl (z. B. Demenz ab 65 Jahren) kann auf eine deutlich kleinere Bezugspopulation bezogen sein und daher weniger absolute Betroffene ergeben als eine niedrigere Prozentrate in der breiten Gesamtpopulation.",
      searchTerms: ["Wittchen", "Altersgruppen", "Prävalenz", "Fallzahl"],
    },
    {
      id: "lz1-q29",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 66,
      pageLabel: "Skript 1 · S. 66–76",
      type: "match",
      prompt:
        "Ordnen Sie jedes epidemiologische Muster dem jeweils passenden empirischen Befund bzw. der zugrundeliegenden Erhebung zu.",
      pairs: [
        {
          left: "Weltweit Platz 6 über alle Altersgruppen, aber Platz 1 bei 10- bis 24-Jährigen gemessen an verlorenen gesunden Lebensjahren.",
          right: "Global Burden of Disease (2017)",
        },
        {
          left: "Mit 14,6 % bzw. CHF 11,4 Mrd. grösster Einzelposten unter den Krankheitsgruppen noch vor muskuloskelettalen Leiden.",
          right: "Schweizer Gesundheitskosten (Stucki et al., 2023)",
        },
        {
          left: "Kein signifikanter Anstieg über alle Erwachsenen insgesamt, wohl aber deutliche Zunahme bei jungen Frauen und Jugendlichen.",
          right: "Covid-19-Längsschnitt (Ten Have et al., 2023)",
        },
        {
          left: "Angststörungen bilden die häufigste Störungsgruppe insgesamt, wobei Prozentraten je nach Altersbasis verschieden viele Personen bedeuten.",
          right: "Europäische Übersicht (Wittchen et al., 2011)",
        },
        {
          left: "Acht psychisch gesunde Pseudopatient:innen simulierten eine einzelne akustische Täuschung, wurden stationär aufgenommen und erhielten trotz unauffälligen Verhaltens die Entlassdiagnose «in Remission».",
          right: "Rosenhan-Feldstudie (1973)",
        },
      ],
      options: [
        "Global Burden of Disease (2017)",
        "Schweizer Gesundheitskosten (Stucki et al., 2023)",
        "Covid-19-Längsschnitt (Ten Have et al., 2023)",
        "Europäische Übersicht (Wittchen et al., 2011)",
        "Rosenhan-Feldstudie (1973)",
      ],
      explanation:
        "Die vier grossen empirischen Referenzstudien in Skript 1 (S. 66–76) beleuchten Krankheitslast (GBD), volkswirtschaftliche Kosten (Stucki), Pandemieeffekte (Ten Have) und europäische Prävalenzen (Wittchen).",
      searchTerms: ["Global Burden of Disease", "Stucki", "Ten Have", "Wittchen"],
    },
    {
      id: "lz1-q30",
      goalId: "lz-1-5",
      unitId: "b1a",
      skriptNum: 1,
      pageStart: 69,
      pageLabel: "Skript 1 · S. 69–73",
      type: "single",
      prompt:
        "Welche Aussage zum typischen Ersterkrankungsalter (Age of Onset) psychischer Störungen trifft gemäss epidemiologischen Befunden im Skript zu?",
      options: [
        "Die Mehrheit aller psychischen Störungen manifestiert sich erstmals nach dem 40. Lebensjahr im Zuge beruflicher Belastungen.",
        "Ein Grossteil der psychischen Störungen beginnt bereits vor dem 25. Lebensjahr.",
        "Angst- und Impulskontrollstörungen treten typischerweise später auf als affektive Störungen und Demenzen.",
        "Schizophrenie und Substanzstörungen beginnen in der Regel vor dem 12. Lebensjahr, Depressionen erst ab dem 50. Lebensjahr.",
        "Das Ersterkrankungsalter verteilt sich gleichmässig über alle Lebensdekaden ohne erkennbare Häufung.",
      ],
      answer: 1,
      explanation:
        "Epidemiologische Studien (Skript 1, S. 66–70) belegen einen frühen Krankheitsbeginn: Ein Grossteil psychischer Störungen beginnt vor dem 25. Lebensjahr (Angststörungen oft schon in Kindheit/Jugend, Psychosen/Substanzstörungen im jungen Erwachsenenalter; Demenzen hingegen im höheren Alter).",
      searchTerms: ["Ersterkrankungsalter", "Jugendlichen", "Prävalenz"],
    },

    // =========================================================================
    // BLOCK 1B · SKRIPT 2 (24 Fragen: LZ 1.6 bis LZ 1.9, je 6 Fragen)
    // =========================================================================

    // --- LZ 1.6: Ziele, Struktur & Inhalt psychiatrisches Erstgespräch (S. 12–27) ---
    {
      id: "lz1-q31",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 15,
      pageLabel: "Skript 2 · S. 15–16 (+ Skript 3 · S. 5)",
      type: "single",
      prompt:
        "Welche Zuordnung beschreibt die drei Hauptphasen des psychiatrischen Erstgesprächs und ihren jeweiligen Schwerpunkt gemäss Skript 2 (S. 16) korrekt?",
      options: [
        "1. Anamnese (Vorgeschichte), 2. Befund (AMDP-Checkliste), 3. Diagnosestellung (ICD-10-Codierung).",
        "1. Eröffnung (Setting & offene Frage), 2. Exploration (Anamnese & Befund), 3. Abschluss (Zusammenfassung & Procedere).",
        "1. Beziehungsaufbau (freies Erzählen ohne Zeitrahmen), 2. Risikoprüfung (Suizidalität), 3. Fremdanamnese mit Angehörigen.",
        "1. Eröffnung (somatische Abklärung), 2. Exploration (Familienanamnese), 3. Abschluss (verbindliche Therapieplanung).",
        "1. Settingklärung, 2. Standardisierte Testdiagnostik, 3. Offene Rückfrage zum Hauptanlass.",
      ],
      answer: 1,
      explanation:
        "Skript 2 (S. 16, auch Aufwärmquiz Skript 3 S. 5) strukturiert das Erstgespräch in 1. Eröffnung (Setting, Schweigepflicht, offene Frage), 2. Exploration (Strukturierung, Nachfragen, Anamnese & Befund) und 3. Abschluss (Zusammenfassung, Rückfrage zum Erleben, Dank & weiteres Vorgehen).",
      searchTerms: ["Struktur des psychiatrischen Erstgesprächs", "Eröffnung", "Exploration", "Abschluss"],
    },
    {
      id: "lz1-q32",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "Skript 2 · S. 16",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Gesprächshandlung bzw. diagnostische Aktivität der passenden Phase rund um das Erstgespräch (Skript 2, S. 16) zu.",
      pairs: [
        {
          left: "Rahmenbedingungen zu Dauer und Vertraulichkeit benennen und mit «Was führt Sie heute zu mir?» beginnen.",
          right: "Eröffnung",
        },
        {
          left: "Schilderungen ordnen, gezielt nach Beginn, Auslösern und Verlauf fragen und den psychischen Zustand beobachten.",
          right: "Exploration",
        },
        {
          left: "Gehörtes gebündelt spiegeln und prüfen: «Habe ich das so richtig verstanden, oder fehlt etwas Wichtiges?»",
          right: "Abschluss",
        },
        {
          left: "Nach der Belastung durch das Gespräch fragen («Wie war das jetzt für Sie?»), danken und nächste Schritte vereinbaren.",
          right: "Abschluss",
        },
        {
          left: "Systematisch nach früheren Behandlungen, Medikamenten, Substanzkonsum und familiären Vorbelastungen fragen.",
          right: "Exploration",
        },
        {
          left: "Nach Verabschiedung der Patientin werden erhobene Befunde, offene Differenzialdiagnosen und weitere Abklärungsschritte im interdisziplinären Kollegium reflektiert.",
          right: "Nachbesprechung im Team",
        },
      ],
      options: [
        "Eröffnung",
        "Exploration",
        "Abschluss",
        "Nachbesprechung im Team",
      ],
      explanation:
        "Skript 2 (S. 16) teilt die konkreten Gesprächsaufgaben klar auf Eröffnung, Exploration und Abschluss auf.",
      searchTerms: ["Eröffnung", "Exploration", "Abschluss", "Schweigepflicht"],
    },
    {
      id: "lz1-q33",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 20,
      pageLabel: "Skript 2 · S. 20–27",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Information aus einem Erstgespräch dem passenden Anamnese- bzw. Befundbereich aus Skript 2 (S. 20–32) zu.",
      pairs: [
        {
          left: "Patient kommt auf Drängen seiner Partnerin, glaubt selbst an ein «Burnout durch den Chef» und verneint akute Suizidgedanken.",
          right: "Anlass & Hauptproblem",
        },
        {
          left: "Trinkt abends 3–4 Bier «zum Abschalten», früher gelegentlich Cannabis, aktueller Konsum seit zwei Monaten gesteigert.",
          right: "Substanzanamnese",
        },
        {
          left: "Vor fünf Jahren teilstationäre Behandlung, aktuelle Schilddrüsenmedikation sowie Migräne bekannt.",
          right: "Psychiatrische & somatische Vorgeschichte",
        },
        {
          left: "Mutter litt wiederholt an depressiven Phasen, ein Onkel mütterlicherseits starb durch Suizid.",
          right: "Familienanamnese",
        },
        {
          left: "Lebt allein, arbeitet 80 % in der Logistik, nach Scheidung vor einem Jahr kaum noch Kontakte zu Freunden oder Bekannten.",
          right: "Biographie & aktuelle soziale Situation",
        },
        {
          left: "Im aktuellen Gespräch wirkt die Patientin wach und allseits orientiert, der Gedankengang ist verlangsamt, der Affekt niedergedrückt und schwingungsarm.",
          right: "Psychopathologischer Befund",
        },
      ],
      options: [
        "Anlass & Hauptproblem",
        "Substanzanamnese",
        "Psychiatrische & somatische Vorgeschichte",
        "Familienanamnese",
        "Biographie & aktuelle soziale Situation",
        "Psychopathologischer Befund",
      ],
      explanation:
        "Skript 2 (S. 20–27) ordnet Freiwilligkeit, Krankheitskonzept und Gefährdung dem Bereich «Anlass & Hauptproblem» zu, Konsumgewohnheiten der Substanzanamnese, frühere Behandlungen/Somatik/Medikamente der Vorgeschichte, Erkrankungen/Suizide bei Angehörigen der Familienanamnese und Beruf/Wohnen/Umfeld der Biographie & sozialen Situation.",
      searchTerms: ["Erhebung der Anamnese", "Substanzanamnese", "Familienanamnese", "Krankheitskonzept"],
    },
    {
      id: "lz1-q34",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 15,
      pageLabel: "Skript 2 · S. 15–25",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Zielen und Inhalten des psychiatrischen Erstgesprächs (Skript 2):",
      statements: [
        {
          text: "Der Beziehungsaufbau ist kein blosses Beiwerk, sondern eines der drei expliziten Hauptziele des Erstgesprächs neben Datenerhebung und Situationsverständnis.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 15): Beziehungsaufbau, Erhebung von Anamnese/Befund und Entwicklung eines Verständnisses für die Situation stehen gleichrangig.",
        },
        {
          text: "Das subjektive Krankheitskonzept der betroffenen Person wird im Bereich «Biographie & aktuelle soziale Situation» erst am Gesprächsende erfasst.",
          correct: false,
          reason: "Falsch (Skript 2, S. 22): Das subjektive Krankheitskonzept gehört bereits zum ersten Anamnesebereich «Anlass & Hauptproblem».",
        },
        {
          text: "Die Frage nach aktuellen somatischen Erkrankungen und Medikamenten gehört in die psychiatrische Anamnese, da körperliche Faktoren psychische Symptome verursachen oder beeinflussen können.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 25): Somatische Vorgeschichte und Medikation sind Pflichtbestandteil der Erhebung.",
        },
        {
          text: "Fragen zu Freiwilligkeit, Zuweisungskontext und Gefährdung werden im Erstgespräch bewusst zurückgestellt, bis ein vollständiger AMDP-Befund vorliegt.",
          correct: false,
          reason: "Falsch (Skript 2, S. 22): Notfall/geplant, Freiwilligkeit sowie Selbst- und Fremdgefährdung gehören bereits zum ersten Bereich «Anlass & Hauptproblem».",
        },
      ],
      explanation:
        "Skript 2 (S. 15–25) verbindet Beziehungsaufbau, strukturiertes Erfassen aller fünf Anamnesebereiche und klinische Sicherheitsabklärung.",
      searchTerms: ["Ziele des psychiatrischen Erstgesprächs", "Krankheitskonzept", "Freiwilligkeit", "somatische"],
    },
    {
      id: "lz1-q35",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 22,
      pageLabel: "Skript 2 · S. 20–27",
      type: "single",
      prompt:
        "Welche Information gehört gemäss der Gliederung in Skript 2 (S. 22) in den Bereich «Anlass & Hauptproblem» und NICHT erst in die «Psychiatrische & somatische Vorgeschichte»?",
      options: [
        "Frühere stationäre Aufenthalte vor mehreren Jahren wegen anderer Beschwerden.",
        "Aktuell bestehende chronische körperliche Erkrankungen wie Hypertonie oder Diabetes.",
        "Regelmässig eingenommene Dauermedikation für somatische Vorerkrankungen.",
        "Akute Selbst-/Fremdgefährdung und das subjektive Krankheitskonzept.",
        "Psychiatrische Diagnosen und Suizidversuche bei Eltern oder Geschwistern.",
      ],
      answer: 3,
      explanation:
        "Skript 2 (S. 22) verortet Beschwerden, Auslöser, Verlauf, bisherige Bewältigungsversuche, Freiwilligkeit, Selbst-/Fremdgefährdung und subjektives Krankheitskonzept direkt unter «Anlass & Hauptproblem».",
      searchTerms: ["Anlass", "Hauptproblem", "Selbstgefährdung", "Krankheitskonzept"],
    },
    {
      id: "lz1-q36",
      goalId: "lz-1-6",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 17,
      pageLabel: "Skript 2 · S. 16–18",
      type: "single",
      prompt:
        "Ein Patient kommt stark erregt, misstrauisch und mit rasendem Gedankengang ins Erstgespräch. Wie sollte die Gesprächsführung gemäss Skript 2 (S. 17) angepasst werden?",
      options: [
        "Alle fünf Anamnesebereiche sollten dennoch in fester Reihenfolge vollständig durchgearbeitet werden, damit keine Lücken entstehen.",
        "Gesprächsdauer, Struktur und Fragetiefe werden flexibel an die Belastbarkeit angepasst; Beziehung und Sicherheit haben Vorrang.",
        "Die Exploration wird ohne Eröffnungsphase abgebrochen, bis der Patient ein standardisiertes Selbstbeurteilungsinstrument ausgefüllt hat.",
        "Setting und Schweigepflicht sollten zunächst unerwähnt bleiben, um das Misstrauen nicht zusätzlich zu aktivieren.",
        "Das Gespräch sollte vollständig offen und unstrukturiert geführt werden, damit der Patient seinen Gedankengang frei ausbreiten kann.",
      ],
      answer: 1,
      explanation:
        "Skript 2 (S. 17) betont die flexible Anpassung der Gesprächsform an die aktuelle Belastbarkeit des Gegenübers: Bei akuter Erregung oder Denkzerfahrenheit braucht es klare, knappe Strukturierung, Transparenz und Priorisierung statt starrer Checklisten oder völliger Strukturlosigkeit.",
      searchTerms: ["Anpassung", "Erstgespräch", "Möglichkeiten des Gegenübers"],
    },

    // --- LZ 1.7: Informationen im Erstgespräch einholen (S. 16–17, 29–30) ---
    {
      id: "lz1-q37",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "Skript 2 · S. 16–17",
      type: "single",
      prompt:
        "Welche Kombination von Gesprächstechniken entspricht dem empfohlenen Vorgehen beim Übergang von der Eröffnung zur Exploration (Skript 2, S. 16)?",
      options: [
        "Zuerst geschlossene Ja/Nein-Fragen zur schnellen Eingrenzung, danach eine offene Frage zum Gesamtbefinden.",
        "Zuerst offene Einstiegsfrage für das freie Schildern, danach schrittweises Strukturieren und gezieltes Nachfragen.",
        "Durchgehend offene Fragen während des gesamten Gesprächs, um Suggestiveffekte vollständig zu vermeiden.",
        "Durchgehend geschlossene Kriterienfragen aus dem Klassifikationsmanual, um sofort alle Ausschlusskriterien zu prüfen.",
        "Zuerst vollständige Fremdanamnese mit Bezugspersonen, danach Konfrontation der betroffenen Person mit den Ergebnissen.",
      ],
      answer: 1,
      explanation:
        "Nach dem Trichterprinzip (Skript 2, S. 16) startet man nach der Settingklärung mit einer offenen Frage, lässt die Person zunächst frei schildern und strukturiert bzw. vertieft in der Exploration über gezielte (auch geschlossene) Nachfragen.",
      searchTerms: ["Offene Frage", "Exploration", "Strukturierung", "gezieltes Nachfragen"],
    },
    {
      id: "lz1-q38",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 30,
      pageLabel: "Skript 2 · S. 29–30",
      type: "match",
      prompt:
        "Ordnen Sie jedes konkrete klinische Vorgehen der passenden Kategorie (Informationsquelle vs. Erfassungsmethode, Skript 2 S. 30) zu.",
      pairs: [
        {
          left: "Eine Therapeutin achtet während der Schilderungen gezielt auf Mimik, Blickkontakt, Sprechtempo und Haltung.",
          right: "Quelle: Betroffene Person (Beobachtung)",
        },
        {
          left: "Mit Einwilligung des Patienten schildert die Ehefrau, dass er seit drei Wochen nachts kaum schläft und ungewöhnlich gereizt ist.",
          right: "Quelle: Nahe Bezugspersonen (Fremdanamnese)",
        },
        {
          left: "Der Hausarzt übermittelt Laborbefunde und die Liste früherer Verordnungsversuche.",
          right: "Quelle: Andere Fachpersonen",
        },
        {
          left: "Die Diagnostikerin nutzt einen Leitfaden mit vorgegebenen Einstiegsfragen, formuliert aber klinische Vertiefungsfragen flexibel selbst.",
          right: "Methode: Semistandardisiertes Interview",
        },
        {
          left: "Der Patient füllt vor dem Termin einen 21-Item-Depressionsfragebogen zur quantitativen Schweregradeinschätzung aus.",
          right: "Methode: Standardisierte Verfahren",
        },
        {
          left: "Die Untersucherin führt das Gespräch ohne vorgegebenen Fragenkatalog und folgt offen den spontanen Schilderungen des Patienten.",
          right: "Methode: Freie Exploration",
        },
      ],
      options: [
        "Quelle: Betroffene Person (Beobachtung)",
        "Quelle: Nahe Bezugspersonen (Fremdanamnese)",
        "Quelle: Andere Fachpersonen",
        "Methode: Freie Exploration",
        "Methode: Semistandardisiertes Interview",
        "Methode: Standardisierte Verfahren",
      ],
      explanation:
        "Skript 2 (S. 30) gliedert die Datengewinnung in drei Quellen (Betroffene via Befragung/Beobachtung, nahe Bezugspersonen/Fremdanamnese, andere Fachpersonen) und drei Methoden (freie Exploration, semistandardisierte Interviews, standardisierte Tests/Checklisten/Fragebögen).",
      searchTerms: ["Informationsquellen", "Fremdanamnese", "Semistandardisierte Interviews", "Standardisierte"],
    },
    {
      id: "lz1-q39",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 29,
      pageLabel: "Skript 2 · S. 29–30",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Kombination verschiedener Informationskanäle und Methoden im Erstgespräch (Skript 2, S. 29–30):",
      statements: [
        {
          text: "Im psychopathologischen Befund werden sowohl Selbstauskünfte (Befragung) als auch objektive Verhaltensbeobachtungen (z. B. Mimik, Psychomotorik, Sprechweise) zusammengeführt.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 29–30): Erst die Verbindung aus Befragung und Beobachtung erlaubt ein vollständiges Bild.",
        },
        {
          text: "Eine Fremdanamnese durch Angehörige ist bei fehlender Krankheitseinsicht (z. B. akute Manie) aus methodischen Gründen nicht zulässig und bleibt auf freiwillige Selbstberichte beschränkt.",
          correct: false,
          reason: "Falsch (Skript 2, S. 30): Gerade bei eingeschränkter Krankheitseinsicht, kognitiven Defiziten oder akuten Manien/Psychosen liefern Bezugspersonen entscheidende Verlaufsdaten (unter Beachtung der Schweigepflicht/Notfallregeln).",
        },
        {
          text: "Standardisierte Fragebögen ersetzen im Erstgespräch die freie Exploration, weil sie eine höhere Reliabilität und geringere Verzerrung aufweisen.",
          correct: false,
          reason: "Falsch (Skript 2, S. 30): Standardisierte Verfahren ergänzen das klinische Gespräch, ersetzen aber weder Beziehungsaufbau noch Verhaltensbeobachtung und klinische Exploration.",
        },
        {
          text: "Im AMDP-System wird kein Unterschied gemacht, ob ein Symptom subjektiv berichtet oder äusserlich beobachtet wird, da beide Quellen identisch kodiert werden.",
          correct: false,
          reason: "Falsch (Skript 2, S. 29–32): Viele AMDP-Symptome (z. B. Denkhemmung = subjektiv vs. verlangsamt = beobachtbar) trennen genau diese beiden Informationsquellen.",
        },
      ],
      explanation:
        "Befragung, Beobachtung, Fremdanamnese und (semi-)standardisierte Verfahren ergänzen sich systematisch (Skript 2, S. 29–30).",
      searchTerms: ["Befragung und Beobachtung", "Fremdanamnese", "Standardisierte", "AMDP"],
    },
    {
      id: "lz1-q40",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "Skript 2 · S. 16",
      type: "single",
      prompt:
        "Welchen klinischen Zweck erfüllt das aktive Zusammenfassen mit Rückfrage («Habe ich Sie da richtig verstanden?») im Abschluss des Erstgesprächs (Skript 2, S. 16)?",
      options: [
        "Es dient primär der juristischen Absicherung der Schweigepflichtsentbindung gegenüber Zuweisenden.",
        "Es überprüft das gemeinsame Problemverständnis, korrigiert Missverständnisse und stärkt die therapeutische Arbeitsbeziehung.",
        "Es ersetzt die schriftliche Dokumentation des psychopathologischen Befunds nach AMDP.",
        "Es prüft standardisiert die kognitive Merkfähigkeit und Auffassungsgabe der betroffenen Person.",
        "Es dient dazu, die betroffene Person von der gestellten Verdachtsdiagnose zu überzeugen.",
      ],
      answer: 1,
      explanation:
        "Skript 2 (S. 16) betont im Abschluss das Zusammenfassen und Rückfragen, ob die Zusammenfassung dem eigenen Erleben entspricht — dies sichert Korrektheit der Daten und das Gefühl des Verstandenwerdens.",
      searchTerms: ["Abschluss", "Zusammenfassen", "Erleben", "Beziehungsaufbau"],
    },
    {
      id: "lz1-q41",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 30,
      pageLabel: "Skript 2 · S. 30 (+ Skript 6 · S. 5)",
      type: "single",
      prompt:
        "Worin liegt der wesentliche Vorteil eines semistandardisierten Interviews gegenüber einer rein freien Exploration bei der Informationsgewinnung?",
      options: [
        "Es verzichtet vollständig auf klinische Beurteilung durch Fachpersonen und kann von Betroffenen selbstständig ausgefüllt werden.",
        "Es verbindet systematische Vollständigkeit bei Komorbiditäten mit flexiblem klinischem Nachfragen.",
        "Es dauert im klinischen Alltag stets weniger als zehn Minuten und ersetzt jede somatische Abklärung.",
        "Es erfasst ausschliesslich querschnittliche Symptome der letzten 24 Stunden, ohne biographische Verzerrung.",
        "Es garantiert eine 100-prozentige diagnostische Validität unabhängig von der Kooperationsbereitschaft des Gegenübers.",
      ],
      answer: 1,
      explanation:
        "Semistandardisierte Interviews (Skript 2, S. 30 & Skript 6, S. 4–5) reduzieren Auslassungs- und Bestätigungsfehler gegenüber rein freien Gesprächen, lassen der Fachperson aber Raum für klinisches Nachfragen und Klärung.",
      searchTerms: ["Semistandardisierte Interviews", "freie Exploration", "Komorbidität"],
    },
    {
      id: "lz1-q42",
      goalId: "lz-1-7",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 30,
      pageLabel: "Skript 2 · S. 16–30",
      type: "kprim",
      prompt:
        "Eine Psychologin erhebt im Erstgespräch den Eindruck, dass ein Patient suizidale Gedanken andeutet, aber ausweicht. Welche Aussagen zum professionellen Einholen sensibler Informationen treffen zu?",
      statements: [
        {
          text: "Selbst- und Fremdgefährdung müssen im Erstgespräch aktiv und klar angesprochen werden, auch wenn die betroffene Person das Thema nicht von sich aus vertieft.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 22): Die Klärung von Selbst- und Fremdgefährdung ist unverzichtbarer Teil des Erstgesprächs.",
        },
        {
          text: "Das direkte Ansprechen von Suizidgedanken gilt klinisch als riskant, weil es erst die Idee einer Selbsttötung wecken kann.",
          correct: false,
          reason: "Falsch: Direktes, empathisches Nachfragen löst keine Suizidalität aus, sondern entlastet Betroffene häufig und ist diagnostisch zwingend.",
        },
        {
          text: "Beim Einholen von Fremdanamnese (z. B. Angehörige) ist die Schweigepflicht bzw. eine Einwilligung zu beachten, ausser bei akuter Notlage/Gefährdung.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 16 & 30): Schweigepflicht wird bereits in der Eröffnung transparent geklärt.",
        },
        {
          text: "Auch fehlende oder unauffällige Befunde (z. B. glaubhafte Distanzierung von Suizidalität) sollten explizit dokumentiert werden.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 31): Das Befundbeispiel dokumentiert ausdrücklich sowohl pathologische als auch negative Befunde (z. B. Distanzierung von selbst-/fremdaggressiven Tendenzen).",
        },
      ],
      explanation:
        "Aktive Risikoklärung, Beachtung der Schweigepflicht und Dokumentation negativer Befunde gehören zu den Kernstandards des Erstgesprächs (Skript 2, S. 16, 22, 30–31).",
      searchTerms: ["Selbstgefährdung", "Schweigepflicht", "Distanzierung", "Fremdanamnese"],
    },

    // --- LZ 1.8: Verhältnis psychopathologischer Befund vs. Diagnose (S. 33–39) ---
    {
      id: "lz1-q43",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 37,
      pageLabel: "Skript 2 · S. 34 & 37 (+ Skript 3 · S. 6)",
      type: "single",
      prompt:
        "Warum reicht ein noch so sorgfältig erhobener psychopathologischer Befund (AMDP) allein für eine gesicherte ICD-10-Diagnose in der Regel NICHT aus?",
      options: [
        "Weil der psychopathologische Befund nur subjektive Beschwerden dokumentiert und keine beobachtbaren Merkmale enthält.",
        "Weil der Befund nur den Querschnitt zeigt, Diagnosen aber zusätzlich Verlauf, Dauer und Ausschlusskriterien verlangen.",
        "Weil das AMDP-System ausschliesslich für das DSM-5 entwickelt wurde und nicht auf ICD-10-Kategorien übertragbar ist.",
        "Weil der psychopathologische Befund erst nach Festlegung einer vorläufigen Hauptdiagnose regelkonform erhoben werden darf.",
        "Weil der Befund nur unspezifische Nebensymptome abbildet, während spezifische Leitsymptome allein durch Laborwerte bestimmbar sind.",
      ],
      answer: 1,
      explanation:
        "Skript 2 (S. 29 & 37): Der psychopathologische Befund ist querschnittlich (aktueller Zustand). Für eine Diagnose braucht es zusätzlich Längsschnitt-/Anamneseinformationen (z. B. Dauer ≥ 2 Wochen, frühere Episoden, Ausschluss organischer/substanzbedingter Ursachen).",
      searchTerms: ["psychopathologischer Befund", "Diagnose", "querschnittlich", "Verlauf"],
    },
    {
      id: "lz1-q44",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 34,
      pageLabel: "Skript 2 · S. 34–35",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Beispiel der passenden Ebene bzw. Symptomart im diagnostischen Prozess (Skript 2, S. 34–35) zu.",
      pairs: [
        {
          left: "Dialogische Stimmen, die über den Patienten sprechen, oder sich aufdrängende Intrusionen nach einem Trauma.",
          right: "Spezifisches / obligates Symptom",
        },
        {
          left: "Einschlafprobleme, sozialer Rückzug und anhaltendes Grübeln (treten quer über viele Störungen hinweg auf).",
          right: "Unspezifisches / fakultatives Symptom",
        },
        {
          left: "Regelmässig gemeinsam auftretendes Muster aus gedrückter Stimmung, Antriebsmangel, Interessenverlust und Schlafstörungen.",
          right: "Syndrom",
        },
        {
          left: "Klassifikatorische Einordnung als «F32.1 Mittelgradige depressive Episode» nach Prüfung von Dauer und Ausschlusskriterien.",
          right: "Diagnose",
        },
        {
          left: "Bei derselben Patientin bestehen im selben Zeitraum nebeneinander eine eigenständige Panikstörung und eine rezidivierende depressive Störung.",
          right: "Komorbidität",
        },
      ],
      options: [
        "Spezifisches / obligates Symptom",
        "Unspezifisches / fakultatives Symptom",
        "Syndrom",
        "Diagnose",
        "Komorbidität",
      ],
      explanation:
        "Skript 2 (S. 34–35) unterscheidet die Stufen Symptom (spezifisch/obligat vs. unspezifisch/fakultativ) → Syndrom (Symptomkomplex) → Diagnose (klassifizierte Erkrankung).",
      searchTerms: ["Ebenen des diagnostischen Prozesses", "Syndrom", "obligate", "fakultative"],
    },
    {
      id: "lz1-q45",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 38,
      pageLabel: "Skript 2 · S. 38 (+ Skript 3 · S. 7)",
      type: "match",
      prompt:
        "Wie stuft Skript 2 (S. 38, nach Stieglitz et al., 2023) die Eignung des AMDP-Systems für die klassifikatorische ICD-10-Diagnostik der folgenden Störungen ein?",
      pairs: [
        {
          left: "Schizophrenie (F20)",
          right: "Geeignet",
        },
        {
          left: "Depressive und manische Episoden (F30–F33)",
          right: "Geeignet",
        },
        {
          left: "Zwangsstörung (F42)",
          right: "Geeignet",
        },
        {
          left: "Angststörungen (F40–F41) und organische Störungen (F0)",
          right: "Bedingt geeignet",
        },
        {
          left: "Persönlichkeitsstörungen (F60) und Störungen durch psychotrope Substanzen (F1)",
          right: "Ungeeignet",
        },
      ],
      options: [
        "Geeignet",
        "Bedingt geeignet",
        "Ungeeignet",
      ],
      explanation:
        "Exakte Eignungstabelle nach Stieglitz et al. (2023, Skript 2 S. 38): Geeignet für affektive Störungen, Schizophrenie und Zwangsstörung; bedingt geeignet für Angst- und organische Störungen; ungeeignet für Persönlichkeits- und Substanzstörungen.",
      searchTerms: ["AMDP-System", "geeignet", "bedingt geeignet", "ungeeignet"],
    },
    {
      id: "lz1-q46",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 38,
      pageLabel: "Skript 2 · S. 37–38",
      type: "single",
      prompt:
        "Warum wird das AMDP-System im Skript (S. 38) für die klassifikatorische Diagnostik von Persönlichkeitsstörungen und Substanzstörungen als «ungeeignet» eingestuft?",
      options: [
        "Weil Betroffene dieser beiden Gruppen grundsätzlich keine Krankheitseinsicht haben und daher nicht exploriert werden können.",
        "Weil AMDP akute Querschnittssymptome erfasst, diese Störungen aber überdauernde Muster und Konsumverläufe verlangen.",
        "Weil im AMDP-System keinerlei Begriffe für Affektivität, Antrieb oder Impulsivität enthalten sind.",
        "Weil Persönlichkeits- und Substanzstörungen in der ICD-10 nicht zum Kapitel F der psychischen Störungen zählen.",
        "Weil das AMDP-System ausschliesslich bei stationär behandelten Patient:innen angewendet werden darf.",
      ],
      answer: 1,
      explanation:
        "AMDP beschreibt den aktuellen psychischen Querschnitt (Skript 2, S. 29 & 38). Persönlichkeitsstörungen (langfristige, durchgängige Verhaltens- und Beziehungsmuster seit Jugend) und Substanzstörungen (Konsummuster, Toleranz, Entzug, Kontrollverlust) lassen sich darüber nicht klassifikatorisch abbilden.",
      searchTerms: ["AMDP-System", "Persönlichkeitsstörungen", "ungeeignet", "querschnittlich"],
    },
    {
      id: "lz1-q47",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 34,
      pageLabel: "Skript 2 · S. 34–38",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum Verhältnis von Symptom, Syndrom, Befund und Diagnose (Skript 2, S. 34–38):",
      statements: [
        {
          text: "Dasselbe Syndrom (z. B. ein depressives Syndrom) kann bei unterschiedlichen Diagnosen auftreten (z. B. unipolare Depression, bipolare Störung oder organische Störung).",
          correct: true,
          reason: "Korrekt (Skript 2, S. 34–37): Ein Syndrom ist diagnostisch noch nicht eindeutig; erst Verlauf, Kontext und Ausschlusskriterien bestimmen die Diagnose.",
        },
        {
          text: "Unspezifische (fakultative) Symptome wie Schlafstörungen oder Grübeln sind klinisch wertlos und werden im Befund weggelassen.",
          correct: false,
          reason: "Falsch (Skript 2, S. 35): Unspezifische Symptome liefern wichtige Hinweise auf Schweregrad, Belastung und Verlauf — sie reichen nur allein nicht für eine spezifische Diagnose.",
        },
        {
          text: "Für die Diagnostik von Angststörungen und organischen Störungen gilt das AMDP-System als «bedingt geeignet».",
          correct: true,
          reason: "Korrekt (Skript 2, S. 38): Beide Gruppen stehen in der mittleren Spalte «bedingt geeignet».",
        },
        {
          text: "Ein psychopathologischer Befund verfolgt eine deskriptive Logik und verzichtet bewusst auf ätiologische Ursachenzuschreibungen.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 29 & 37): Der Befund beschreibt beobachtete und erfragte Phänomene theoriefrei, ohne bereits Ursachen zu deuten.",
        },
      ],
      explanation:
        "Skript 2 (S. 29, 34–38) trennt deskriptiven Querschnitt (Befund), Symptomkombination (Syndrom) und klassifikatorische Einordnung (Diagnose).",
      searchTerms: ["Syndrom", "Diagnose", "AMDP", "deskriptiv"],
    },
    {
      id: "lz1-q48",
      goalId: "lz-1-8",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 35,
      pageLabel: "Skript 2 · S. 35",
      type: "single",
      prompt:
        "Welches der folgenden Symptome zählt im diagnostischen Prozess gemäss Skript 2 (S. 35) zu den UNSPEZIFISCHEN (fakultativen) Symptomen statt zu den spezifischen Leitsymptomen?",
      options: [
        "Kommentierende oder dialogische akustische Halluzinationen.",
        "Sich aufdrängende traumatische Intrusionen (Flashbacks).",
        "Wiederkehrender Kontrollverlust beim Essen oder Substanzkonsum.",
        "Anhaltendes Grübeln und sozialer Rückzug.",
        "Gedankenausbreitung und Gedankeneingebung.",
      ],
      answer: 3,
      explanation:
        "Skript 2 (S. 35) nennt Grübeln, sozialen Rückzug und Schlafstörungen als klassische Beispiele für unspezifische (fakultative) Symptome, da sie bei zahlreichen Störungsbildern vorkommen.",
      searchTerms: ["spezifisch", "unspezifisch", "Grübeln", "sozialer Rückzug"],
    },

    // --- LZ 1.9: AMDP-Bereiche, Vorgehen & Befunderhebung (S. 29–32) ---
    {
      id: "lz1-q49",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 29,
      pageLabel: "Skript 2 · S. 29–32",
      type: "single",
      prompt:
        "Welche Beschreibung charakterisiert Aufbau und Anwendungslogik des psychischen Befunds nach dem AMDP-System (wie in KP1 gelehrt, Skript 2 S. 29 & 32) zutreffend?",
      options: [
        "Es umfasst 12 psychische Bereiche mit 100 fest definierten Einzelsymptomen und dokumentiert den aktuellen Querschnitt deskriptiv.",
        "Es umfasst 6 psychische Bereiche mit 50 Symptomen und bewertet vorrangig lebensgeschichtliche Auslösefaktoren.",
        "Es erhebt ausschliesslich vom Patienten selbst berichtete Symptome, um subjektive Bewertungen durch Untersucher:innen zu vermeiden.",
        "Es kombiniert psychische und somatische Symptome zu einem Summen-Score, ab dem automatisch eine ICD-10-Diagnose vergeben wird.",
        "Es erlaubt bewusst freie, alltagssprachliche Formulierungen ohne feste Glossardefinitionen, um Individualität zu wahren.",
      ],
      answer: 0,
      explanation:
        "Gemäss Skript 2 (S. 29 & 32) ist der AMDP-Befund deskriptiv, querschnittlich, stützt sich auf präzise definierte Begriffe und gliedert den psychischen Befund in 12 Bereiche mit 100 Einzelsymptomen (in KP1 ohne Somatik-Teil und ohne Graduierung).",
      searchTerms: ["Definition psychopathologischer Befund", "12 Bereiche", "100 Einzelsymptome"],
    },
    {
      id: "lz1-q50",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 32,
      pageLabel: "Skript 2 · S. 32",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Patientenphänomen dem zutreffenden AMDP-Bereich (Skript 2, S. 32) zu.",
      pairs: [
        {
          left: "Eine Patientin beschreibt, ihr Denken laufe «wie gegen einen zähen Widerstand», obwohl sie äusserlich fliessend spricht.",
          right: "Formale Denkstörungen",
        },
        {
          left: "Ein Patient ist unkorrigierbar überzeugt, dass sein Nachbar über die Heizungsrohre geheime Botschaften sendet.",
          right: "Wahn",
        },
        {
          left: "Ein Patient hört im leeren Zimmer deutlich zwei Stimmen, die sein Verhalten laufend kommentieren.",
          right: "Sinnestäuschungen",
        },
        {
          left: "Eine Patientin erlebt ihre eigenen Gedanken plötzlich als von fremder Hand in ihren Kopf eingesetzt.",
          right: "Ich-Störungen",
        },
        {
          left: "Ein Patient zeigt im gesamten Gespräch kaum mimische Regung und berichtet über tiefes Gefühl der Gefühllosigkeit.",
          right: "Affektstörungen",
        },
        {
          left: "Ein Patient verliert im Gespräch wiederholt den Faden, kann drei genannte Begriffe nach fünf Minuten nicht mehr abrufen und wirkt leicht ablenkbar.",
          right: "Aufmerksamkeits- und Gedächtnisstörungen",
        },
        {
          left: "Eine Patientin wird von aufdringlichen Kontaminationsängsten geplagt und muss sich nach jeder Berührung einer Türklinke wiederholt nach festem Ritual die Hände waschen.",
          right: "Befürchtungen und Zwänge",
        },
      ],
      options: [
        "Aufmerksamkeits- und Gedächtnisstörungen",
        "Formale Denkstörungen",
        "Befürchtungen und Zwänge",
        "Wahn",
        "Sinnestäuschungen",
        "Ich-Störungen",
        "Affektstörungen",
      ],
      explanation:
        "Denkhemmung (subjektiv «wie gegen Widerstand») = Formale Denkstörungen (Bereich 4); unkorrigierbare Fehlüberzeugung = Wahn (6); Wahrnehmung ohne äusseren Reiz = Sinnestäuschungen (7); Gedankeneingebung = Ich-Störungen (8); Affektarmut/Gefühl der Gefühllosigkeit = Affektstörungen (9).",
      searchTerms: ["12 Bereiche", "Formale Denkstörungen", "Ich-Störungen", "Sinnestäuschungen"],
    },
    {
      id: "lz1-q51",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 32,
      pageLabel: "Skript 2 · S. 31–32",
      type: "match",
      prompt:
        "Ordnen Sie auch diese häufig verwechselten Phänomene dem jeweils korrekten AMDP-Bereich (Skript 2, S. 32) zu.",
      pairs: [
        {
          left: "Ein Patient weiss nicht mehr, welches Jahr wir haben und in welchem Spital er sich gerade befindet.",
          right: "Orientierungsstörungen",
        },
        {
          left: "Eine Patientin muss gegen ihren Willen wiederholt kontrollieren, ob der Herd aus ist, obwohl sie dies selbst als unsinnig erkennt.",
          right: "Befürchtungen und Zwänge",
        },
        {
          left: "Ein Patient berichtet, jede noch so kleine Handlung koste enorme innere Überwindung und Energie.",
          right: "Antriebs- und psychomotorische Störungen",
        },
        {
          left: "Eine Patientin äussert konkrete Lebensüberdrussgedanken und verweigert gleichzeitig jegliche Behandlungseinsicht.",
          right: "Andere Störungen",
        },
        {
          left: "Ein Patient fühlt sich morgens wie gelähmt und deutlich niedergeschlagener als am späten Abend.",
          right: "Circadiane Besonderheiten",
        },
        {
          left: "Ein Patient wirkt benommen, reagiert erst auf wiederholtes lautes Ansprechen und kann das Gespräch kaum wach verfolgen.",
          right: "Bewusstseinsstörungen",
        },
      ],
      options: [
        "Bewusstseinsstörungen",
        "Orientierungsstörungen",
        "Befürchtungen und Zwänge",
        "Antriebs- und psychomotorische Störungen",
        "Circadiane Besonderheiten",
        "Andere Störungen",
      ],
      explanation:
        "Zeit-/Ortsdesorientierung = Bereich 2; Kontrollzwang = Bereich 5; Antriebshemmung = Bereich 10; Morgentief = Bereich 11 (Circadiane Besonderheiten); Suizidalität & Mangel an Krankheitseinsicht = Bereich 12 (Andere Störungen).",
      searchTerms: ["Orientierungsstörungen", "Befürchtungen und Zwänge", "Circadiane Besonderheiten", "Andere Störungen"],
    },
    {
      id: "lz1-q52",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 32,
      pageLabel: "Skript 2 · S. 31–32",
      type: "single",
      prompt:
        "Ein Patient spricht im Erstgespräch extrem langsam, macht lange Pausen und braucht lange für Antworten. Auf Nachfrage verneint er jedoch, dass ihm das Denken innerlich schwerfalle. Welches AMDP-Symptom liegt vor?",
      options: [
        "Gehemmtes Denken (weil das Denken subjektiv wie gegen einen inneren Widerstand erlebt wird).",
        "Verlangsamtes Denken (weil der verzögerte Ablauf beobachtbar ist, ohne subjektives Bremserleben).",
        "Grübeln (weil der Patient gedanklich beharrlich an unangenehmen Alltagsthemen hängenbleibt).",
        "Gedankenabreissen (weil der Gedankengang plötzlich und ohne erkennbaren Anlass vollständig abbricht).",
        "Antriebshemmung (weil der Bereich der formalen Denkstörungen nur inhaltliche Sprachfehler erfasst).",
      ],
      answer: 1,
      explanation:
        "Eine klassische AMDP-Differenzierung (Skript 2, S. 31–32): «Verlangsamt» ist ein objektiver Beobachtungsbefund (Fremdbeurteilung des verzögerten Ablaufs), während «Gehemmt» das subjektiv berichtete Erleben beschreibt, wie gegen einen Widerstand zu denken.",
      searchTerms: ["Formale Denkstörungen", "Verlangsamung", "Gehemmt", "AMDP"],
    },
    {
      id: "lz1-q53",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 31,
      pageLabel: "Skript 2 · S. 31–32",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Zuordnung und Abgrenzung von AMDP-Symptomen (Skript 2, S. 31–32):",
      statements: [
        {
          text: "Grübeln (kreisende, unangenehme Gedanken) gehört im AMDP-System zu den formalen Denkstörungen und nicht zu «Befürchtungen und Zwängen».",
          correct: true,
          reason: "Korrekt (Skript 2, S. 32): Grübeln wird im AMDP-System im Bereich 4 (Formale Denkstörungen) erfasst, Zwangsgedanken im Bereich 5.",
        },
        {
          text: "Depersonalisation und Derealisation werden im AMDP-System dem Bereich der Ich-Störungen (Bereich 8) und nicht den Sinnestäuschungen zugeordnet.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 32): Beide Phänomene betreffen das Erleben des eigenen Selbst bzw. der Umweltrealität und stehen unter den Ich-Störungen (Bereich 8).",
        },
        {
          text: "Suizidalität, Selbstbeschädigung und Mangel an Krankheitseinsicht fallen gemeinsam in den AMDP-Bereich 12 («Andere Störungen»).",
          correct: true,
          reason: "Korrekt (Skript 2, S. 31–32): Genau diese klinisch zentralen Merkmale sind im 12. Bereich gebündelt.",
        },
        {
          text: "Unauffällige Bereiche (z. B. «wach, bewusstseinsklar, allseits orientiert») werden in einem vollständigen psychopathologischen Befund explizit mitdokumentiert.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 31): Das Originalbeispiel im Skript zeigt, dass negative Befunde systematisch festgehalten werden.",
        },
      ],
      explanation:
        "Die saubere Zuordnung von Grenzbegriffen (Grübeln = formal, Depersonalisation = Ich-Störung, Suizidalität/Einsicht = Andere Störungen) sowie negative Befunde sind Kernkompetenzen von LZ 1.9.",
      searchTerms: ["12 Bereiche", "Formale Denkstörungen", "Ich-Störungen", "Andere Störungen"],
    },
    {
      id: "lz1-q54",
      goalId: "lz-1-9",
      unitId: "b1b",
      skriptNum: 2,
      pageStart: 32,
      pageLabel: "Skript 2 · S. 31–32",
      type: "single",
      prompt:
        "Worin besteht der entscheidende Unterschied zwischen «Affektarm» und «Affektstarr» im AMDP-Bereich Affektstörungen?",
      options: [
        "Affektarm meint reduzierte Gefühlsvielfalt; affektstarr meint fehlende Schwingungsfähigkeit bei Verharren in einer Stimmung.",
        "Affektarm tritt ausschliesslich bei Depressionen auf; affektstarr kommt ausschliesslich bei der paranoiden Schizophrenie vor.",
        "Affektarm ist ein rein subjektives Erleben des Patienten; affektstarr bezeichnet den schnellen Wechsel von Weinen zu Lachen.",
        "Affektarm meint mangelnden Antrieb zur Alltagsbewältigung; affektstarr meint eine motorische Bewegungslosigkeit (Stupor).",
        "Affektarm bedeutet, dass Gefühle nicht zur Situation passen (Parathymie); affektstarr bedeutet übermässige Gereiztheit.",
      ],
      answer: 0,
      explanation:
        "Im AMDP-Bereich 9 (Affektstörungen, Skript 2 S. 31–32) meint «affektarm» eine Verminderung der Anzahl und Tiefe gezeigter Affekte, während «affektstarr» die fehlende affektive Modulations-/Schwingungsfähigkeit trotz äusserer Anregung bezeichnet (z. B. im Befundbeispiel S. 31: «bei gut erhaltener Schwingungsfähigkeit» = nicht affektstarr).",
      searchTerms: ["Affektstörungen", "Schwingungsfähigkeit", "Affektarm", "AMDP"],
    },
  ];
})();
