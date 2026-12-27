/* ============================================================================
 * PS1-2 Systemische Ansätze — Fragenblock 4 (Andrea Rey Teil 1 bis 3)
 * Abdeckung: 11 offizielle Lernziele (rey1-1 bis rey3-3) · 60 Prüfungsfragen
 * Formate: A-Typ (5 plausible Optionen), Kprim (4 R/F-Aussagen), 1:1-Zuordnung
 * Streng auf Basis der Original-Unterrichtsfolien (exakte 1-basierte PDF-Seiten)
 * ============================================================================ */
(function () {
  window.PS12_LZ_QUESTIONS_B4 = [
    /* ========================================================================
     * REY 1.1 — Systembegriff, Emergenz, Bio-psycho-soziales Modell & SystemischERes Denken
     * ======================================================================== */
    {
      id: "ps12-rey1-q01",
      goalId: "rey1-1",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 10,
      pageLabel: "Rey Teil 1 · S. 10 & 14–15",
      type: "single",
      prompt:
        "Welche Aussage trifft die systemtheoretische Bestimmung von System und Emergenz gemäss Andrea Rey (nach Strunk & Schiepek sowie Fritz B. Simon) am präzisesten?",
      options: [
        "Ein System ist vollständig gegen seine Umwelt abgeschottet und lässt sich über die Summe der Einzeleigenschaften seiner Teile erklären.",
        "Systemeigenschaften entstehen emergent aus Wechselwirkungen und lassen sich nicht durch Addition der Teile erklären.",
        "Ein System verfügt ausschliesslich über hierarchische Innenstrukturen; heterarchische Wechselwirkungen treten erst bei Störungen auf.",
        "Emergenz beschreibt das schrittweise Auflösen von Grenzen, bis System und Umwelt analytisch nicht mehr unterscheidbar sind.",
        "Funktionale Geschlossenheit bedeutet im systemischen Denkmodell, dass Austauschprozesse mit der Umwelt theoretisch ausgeschlossen sind.",
      ],
      answer: 1,
      explanation:
        "Nach Strunk & Schiepek (S. 10) ist ein System eine von der Umwelt abgegrenzte, funktional geschlossene Entität, die dennoch offen für Austauschprozesse mit ihrer Umwelt sein kann und hierarchische wie heterarchische Wechselwirkungen kennt. Nach Simon (S. 14–15) sind Systemeigenschaften emergent — also nicht durch blosse Addition der Teile oder lineare zeitliche Abfolgen erklärbar.",
      terms: ["Emergenz", "funktional geschlossene Entität", "Strunk", "Schiepek", "zirkuläre"],
    },
    {
      id: "ps12-rey1-q02",
      goalId: "rey1-1",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 11,
      pageLabel: "Rey Teil 1 · S. 11–12",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zum wissenschaftstheoretischen Entstehungshintergrund des systemischen Denkmodells und zum 10. Gebot nach Fritz B. Simon:",
      statements: [
        {
          text: "Im cartesianischen Objektivitätsideal sollten verschiedene Beobachtende beim selben Objekt zu denselben Ergebnissen gelangen, unabhängig von Beobachtungsprozedur und eigenen Eigenarten.",
          correct: true,
          reason:
            "Richtig (S. 11): Genau dieses auf Descartes zurückgehende Objektivitätsideal zitieren die Folien nach Simon (2013) — und halten fest, dass es lebenden psychischen und sozialen Systemen nicht gerecht wird.",
        },
        {
          text: "Das 10. Gebot des systemischen Denkens fordert, Paradoxien und Ambivalenzen als normal und erwartbar zu betrachten.",
          correct: true,
          reason:
            "Richtig (S. 12): Fritz Simons 10. Gebot lautet wörtlich, Paradoxien und Ambivalenzen als normal und erwartbar zu betrachten.",
        },
        {
          text: "Durch das 10. Gebot wird die klassische zweiwertige Logik («entweder wahr oder falsch») aufgehoben.",
          correct: true,
          reason:
            "Richtig (S. 12): Die Folie hebt explizit die Aufhebung der zweiwertigen Logik hervor, wonach Aussagen nur «wahr» oder «falsch» sein könnten.",
        },
        {
          text: "Die Trennung von geistiger und materieller Welt nach Descartes bildet das zentrale theoretische Fundament für das systemische Denken in Wechselwirkungen.",
          correct: false,
          reason:
            "Falsch (S. 11): Descartes’ klare Trennung von geistiger und materieller Welt begründet gerade das klassische westliche Wissenschaftsverständnis, von dem sich das systemische Denkmodell abgrenzt.",
        },
      ],
      terms: ["Descartes", "10. Gebot", "Paradoxien", "Ambivalenzen", "zweiwertigen Logik"],
    },
    {
      id: "ps12-rey1-q03",
      goalId: "rey1-1",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 16,
      pageLabel: "Rey Teil 1 · S. 16–19",
      type: "single",
      prompt:
        "Ein Berater wechselt von der Aussage «Diese Teamleiterin ist eben autoritär und unflexibel» zur Frage «In welchen Konstellationen im Unternehmen verhalten sich Führung und Team so, als ob nur klare Direktiven Sicherheit gäben?». Welches Konzept aus Teil 1 wird hier unmittelbar umgesetzt?",
      options: [
        "Die klassische Eigenschaftsdiagnostik zur Stabilisierung der Beobachtung 1. Ordnung",
        "Das Prinzip der Entropiezunahme zur Komplexitätssteigerung im Team",
        "Varga von Kibéds «systemischERes» Denken: Fokus auf Relationen, Kontexte und Choreografien",
        "Die lineare Ursachenanalyse nach dem cartesianischen Trennungsprinzip",
        "Die gezielte Fremdsteuerung sozialer Systeme über eindeutige Rollenzuschreibungen",
      ],
      answer: 2,
      explanation:
        "Nach Matthias Varga von Kibéd (S. 16–19) ist ein Zugang umso «systemischER», je mehr er von Eigenschaftszuschreibungen an Teile/Personen absieht — zugunsten von Relationen, Strukturen, Kontexten, Kontextualisierungen und Choreografien («In der Beziehung miteinander reagieren wir so, als ob wir soundso wären»).",
      terms: ["Varga von Kibéd", "systemischER", "Eigenschaften", "Choreografien", "Kontextualisierungen"],
    },
    {
      id: "ps12-rey1-q04",
      goalId: "rey1-1",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 19,
      pageLabel: "Rey Teil 1 · S. 19–20",
      type: "single",
      prompt:
        "Welche Konsequenz ergibt sich aus Varga von Kibéds «nichtkapitalistischer Sicht von menschlichen Eigenschaften» und dem Paradox der Systemsteuerung auf Folie 20?",
      options: [
        "Menschen gelten als feste Besitzer ihrer Eigenschaften, weshalb zielgerichtete Steuerung über klare Korrekturvorgaben am wirksamsten ist.",
        "Menschen sind Ort der Manifestation von Eigenschaften; steuern heisst, Impulse zu geben ohne festes Endergebnis.",
        "Weil Systeme nicht gezielt steuerbar sind, lassen sie sich grundsätzlich weder irritieren noch von aussen zerstören.",
        "Veränderungen entstehen erst, wenn beratende Personen die neue Struktur des Systems vorab verbindlich definieren und durchsetzen.",
        "Heinz von Foersters Handlungsmaxime verlangt, den Möglichkeitsraum auf eine einzige optimale Handlungsoption einzugrenzen.",
      ],
      answer: 1,
      explanation:
        "Nach Varga von Kibéd (S. 19) sind Menschen Ort der Manifestation — nicht Besitzer — von Eigenschaften, ganz im Sinne von Foersters Imperativ («Handle stets so, dass neue Handlungen möglich werden»). Folie 20 benennt das Paradox: Zerstörung ist möglich, zielgerichtete Steuerung hingegen nicht — steuern heisst (ver)störende Impulse zu setzen, ohne die neue Endform sicher zu kennen.",
      terms: ["Manifestation", "Handle stets so", "Zerstörung", "Impulse", "Möglichkeitsraum"],
    },
    {
      id: "ps12-rey1-q05",
      goalId: "rey1-1",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 4,
      pageLabel: "Rey Teil 1 · S. 4–5",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zu den etymologischen und begrifflichen Klärungen am Einstieg von Andrea Rey Teil 1:",
      statements: [
        {
          text: "Der Begriff «Symbiose» bezeichnet in der Biologie ursprünglich ein evolutionär entstandenes Zusammenleben zweier Arten zu beiderseitigem Vorteil, wird in der Psychologie aber häufig negativ konnotiert für Abhängigkeitsformen verwendet.",
          correct: true,
          reason:
            "Richtig (S. 4): Die Folie stellt genau diesen Bedeutungsunterschied zwischen Biologie (beiderseitiger Vorteil) und Psychologie (meist negativ konnotierte Abhängigkeit) heraus.",
        },
        {
          text: "«Konversation» leitet sich von lateinisch «con» (miteinander) und «versare» (sich hin und her bewegen) ab.",
          correct: true,
          reason:
            "Richtig (S. 5): Genau diese Herleitung unterstreicht den wechselseitigen Bewegungscharakter von Konversation.",
        },
        {
          text: "«Intervention» bedeutet wörtlich aus dem Lateinischen «von oben anordnen und festlegen».",
          correct: false,
          reason:
            "Falsch (S. 5): Intervention leitet sich von lat. «inter» (dazwischen) und «venire» (kommen) ab — also wörtlich «dazwischenkommen».",
        },
        {
          text: "Im systemischen Denkmodell zeigen Systeme unabhängig von ihrer jeweiligen Umwelt stets identische Merkmale und Verhaltensweisen.",
          correct: false,
          reason:
            "Falsch (S. 4): Im Gegenteil betont die Folie, dass Systeme in unterschiedlichen Umwelten unterschiedliche Merkmale und Verhaltensweisen zeigen können.",
        },
      ],
      terms: ["Sýstema", "Symbiose", "Konversation", "Intervention", "Wechselwirkungen"],
    },
    {
      id: "ps12-rey1-q06",
      goalId: "rey1-1",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 4,
      pageLabel: "Rey Teil 1 · S. 4–20",
      type: "match",
      prompt:
        "Ordnen Sie jede Umschreibung aus Teil 1 dem exakt passenden Begriff zu.",
      pairs: [
        {
          left: "Sich miteinander hin und her bewegen im wechselseitigen Austausch",
          right: "Konversation",
        },
        {
          left: "Dazwischenkommen in ein laufendes Geschehen als (ver)störender Impuls",
          right: "Intervention",
        },
        {
          left: "Entstehen von Ganzheitsmerkmalen, die sich nicht aus der Summe der Einzelteile ableiten lassen",
          right: "Emergenz",
        },
        {
          left: "Regularitäten, nach denen sich Kontexte und Kontextualisierungen in Beziehungen verändern",
          right: "Choreografie (Varga von Kibéd)",
        },
        {
          left: "Griechische Wurzel für ein zusammengestelltes, verbundenes Gebilde",
          right: "Sýstema",
        },
      ],
      options: [
        "Choreografie (Varga von Kibéd)",
        "Emergenz",
        "Intervention",
        "Konversation",
        "Sýstema",
      ],
      explanation:
        "Die fünf Kernbegriffe aus Rey Teil 1 (S. 4–5, 14–15, 17–18) fassen das systemische Grundverständnis zusammen: Sýstema (Gebilde/Verbundenes), Konversation (con + versare), Intervention (inter + venire), Emergenz (nicht-additive Ganzheitseigenschaften) und Choreografie als Regularität von Kontextveränderungen.",
      terms: ["Sýstema", "Konversation", "Intervention", "Emergenz", "Choreografien"],
    },

    /* ========================================================================
     * REY 1.2 — Kybernetik 1. & 2. Ordnung, Reflexivität & Zirkularität
     * ======================================================================== */
    {
      id: "ps12-rey1-q07",
      goalId: "rey1-2",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 22,
      pageLabel: "Rey Teil 1 · S. 21–23",
      type: "single",
      prompt:
        "Im Hörsaal-Experiment an der University of Illinois (von Foerster & Pörksen, S. 23) liess ein Dozent einen grossen Ball gegen einen kleinen Ball auf einer Schnur sausen. Was illustriert die unterschiedliche Beschreibung durch männliche und weibliche Studierende primär?",
      options: [
        "Dass eine streng kontrollierte Laboranordnung objektive Beobachtungen 1. Ordnung zuverlässig garantiert",
        "Dass jede Beschreibung eines Geschehens stets die jeweilige beobachtende Person mitreflektiert (Kybernetik 2)",
        "Dass physikalische Kausalketten in biologischen Systemen grundsätzlich nicht beobachtbar sind",
        "Dass sprachliche Missverständnisse durch präzisere technische Messgeräte vollständig beseitigt werden können",
        "Dass Regelkreise nur dann homöostatisch bleiben, wenn der Beobachter ausserhalb des Raumes steht",
      ],
      answer: 1,
      explanation:
        "Während männliche Studenten überwiegend das Wegschubsen aus Täter-/Aggressionsperspektive beschrieben, schilderten Studentinnen häufiger das Weggestossenwerden aus Opferperspektive. Das Beispiel veranschaulicht die Kybernetik 2. Ordnung (S. 22–23): Die beobachtende Person reflektiert sich in ihrer Beschreibung.",
      terms: ["Kybernetik 2. Ordnung", "Universität von Illinois", "Ball", "Beobachterin", "Pörksen"],
    },
    {
      id: "ps12-rey1-q08",
      goalId: "rey1-2",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 22,
      pageLabel: "Rey Teil 1 · S. 21–22",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Kybernetik sowie zur Unterscheidung zwischen Kybernetik 1. und 2. Ordnung:",
      statements: [
        {
          text: "Der Begriff Kybernetik geht auf das griechische «kybernetes» (Steuermann) zurück und bezeichnet eine Steuermannskunst auf Basis von Rückkopplungs- bzw. Korrekturzirkeln.",
          correct: true,
          reason:
            "Richtig (S. 21): Kybernetik = Steuermannskunst, die auf ineinandergreifenden, rückbezüglichen Korrekturzirkeln (Regelkreisen) beruht.",
        },
        {
          text: "In der Kybernetik 1. Ordnung wird das beobachtete System isoliert als Objekt betrachtet, das durch den Akt des Beobachtens nicht beeinflusst wird.",
          correct: true,
          reason:
            "Richtig (S. 22): Genau so definiert Simon (2013) die Kybernetik 1. Ordnung — als Beobachtung des Gegenstandes ohne Einbeziehung der Beobachter:in.",
        },
        {
          text: "In der Kybernetik 2. Ordnung wird das Gesamtsystem aus untersuchtem System und beobachtender Person zum Gegenstand («Beobachtung der Beobachtung»).",
          correct: true,
          reason:
            "Richtig (S. 22): Die Kybernetik 2. Ordnung untersucht ausdrücklich die aus untersuchtem System und Beobachter:in bestehenden Systeme.",
        },
        {
          text: "Ein homöostatischer Regelkreis funktioniert dadurch, dass er jegliche Umweltveränderungen ignoriert und seine eigenen Randbedingungen einfriert.",
          correct: false,
          reason:
            "Falsch (S. 21): Laut Simon hält der Regelkreis einen homöostatischen Zustand gerade dadurch ein, dass er Veränderungen der Umwelt bzw. seiner Randbedingungen aktiv ausgleicht.",
        },
      ],
      terms: ["Kybernetes", "Regelkreis", "Kybernetik 1. Ordnung", "Kybernetik 2. Ordnung", "homöostatischen"],
    },
    {
      id: "ps12-rey1-q09",
      goalId: "rey1-2",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 35,
      pageLabel: "Rey Teil 1 · S. 35–36",
      type: "single",
      prompt:
        "Worin liegt der präzise Unterschied zwischen «Reflexivität» und «Zirkularität» in den Grundkonzepten von Andrea Rey Teil 1?",
      options: [
        "Reflexivität bezeichnet lineare Rückmeldungen in technischen Systemen, während Zirkularität nur in der menschlichen Sprache vorkommt.",
        "Reflexivität bezieht die Theorie selbst in die Erklärung ein; Zirkularität beschreibt Rückkopplung von Wirkung auf Ursache.",
        "Zirkularität beschreibt das bewusste Nachdenken einer Einzelperson über sich selbst, während Reflexivität die objektive Analyse durch aussenstehende Forschende meint.",
        "Reflexivität ist die Voraussetzung für Kybernetik 1. Ordnung, während Zirkularität erst mit dem Übergang zur Kybernetik 2. Ordnung entsteht.",
        "Beide Begriffe sind in den Folien identisch definiert als das wiederholte Auftreten ungelöster Konflikte in Organisationen.",
      ],
      answer: 1,
      explanation:
        "Folie 35 definiert Reflexivität (mit Königswieser & Hillebrand): Erklärungsversuche und die Systemtheorie selbst sind Teil des Systemgeschehens und beziehen sich selbst immer in die Erklärung mit ein. Folie 36 definiert Zirkularität (mit Gunther Schmidt) als Ergebnis von Rückkopplungsprozessen, bei denen jedes Verhalten gleichzeitig Ursache und Wirkung des Verhaltens der anderen ist.",
      terms: ["Reflexivität", "Zirkularität", "Königswieser", "Schmidt", "Rückkopplungsprozessen"],
    },
    {
      id: "ps12-rey1-q10",
      goalId: "rey1-2",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 25,
      pageLabel: "Rey Teil 1 · S. 25 & 35–36",
      type: "kprim",
      prompt:
        "Prüfen Sie folgende Aussagen zu Margaret Meads Würdigung der Kybernetik sowie zu Reflexivität und Zirkularität:",
      statements: [
        {
          text: "Margaret Mead hob hervor, dass die Kybernetik eine interdisziplinäre Sprache bereitstellte, mit der Mitglieder vieler Fachrichtungen miteinander kommunizieren konnten.",
          correct: true,
          reason:
            "Richtig (S. 25): Mead betonte die Bedeutung der interdisziplinären Begriffe (Feedback, teleologische Mechanismen, Kybernetik) als gemeinsame Sprache über Fachgrenzen hinweg.",
        },
        {
          text: "Nach Gunther Schmidt ist in zirkulären Prozessen jedes Verhalten jedes Beteiligten gleichzeitig Ursache und Wirkung des Verhaltens der anderen Beteiligten.",
          correct: true,
          reason:
            "Richtig (S. 36): Dieses Zitat von Gunther Schmidt (2011) steht wörtlich als Kernbestimmung von Zirkularität auf Folie 36.",
        },
        {
          text: "Zirkularität bildet laut Folie 36 die Grundlage der Selbstorganisation von Systemen.",
          correct: true,
          reason:
            "Richtig (S. 36): Zirkularität wird explizit als Ergebnis von Rückkopplungsprozessen und als Grundlage der Selbstorganisation von Systemen benannt.",
        },
        {
          text: "Da die Systemtheorie ein objektives Meta-Gesetz formuliert, steht sie ausserhalb der Reflexivität und bleibt von ihren eigenen Annahmen unberührt.",
          correct: false,
          reason:
            "Falsch (S. 35): Königswieser & Hillebrand bezeichnen die Systemtheorie ausdrücklich als ein «Weltbild», einen eigensinnigen Erklärungsversuch, der sich selbst immer in die Erklärung mit einbezieht.",
        },
      ],
      terms: ["Margaret Mead", "interdisziplinären", "Reflexivität", "Zirkularität", "Selbstorganisation"],
    },
    {
      id: "ps12-rey1-q11",
      goalId: "rey1-2",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 26,
      pageLabel: "Rey Teil 1 · S. 25–26",
      type: "match",
      prompt:
        "Ordnen Sie jede der zitierten Perspektiven auf die Kybernetik (nach Heinz von Foerster, «KybernEthik») der passenden Persönlichkeit zu.",
      pairs: [
        {
          left: "Zweig der Mathematik, der sich mit Kontrolle, Rekursivität und Information befasst",
          right: "Gregory Bateson",
        },
        {
          left: "Wissenschaft von der effektiven Organisation («Hexenmeister des Managements»)",
          right: "Stafford Beer",
        },
        {
          left: "Wissenschaft von vertretbaren Metaphern («Kybernetiker der Kybernetiker»)",
          right: "Gordon Pask",
        },
        {
          left: "Interdisziplinäre Denk- und Sprachform, die Forschende verschiedener Disziplinen verbindet",
          right: "Margaret Mead",
        },
      ],
      options: [
        "Gordon Pask",
        "Gregory Bateson",
        "Margaret Mead",
        "Stafford Beer",
      ],
      explanation:
        "Auf den Folien 25–26 zitiert Andrea Rey vier klassische Charakterisierungen der Kybernetik aus Heinz von Foersters «KybernEthik»: Margaret Mead (interdisziplinäre Sprache), Gregory Bateson (Mathematik: Kontrolle, Rekursivität, Information), Stafford Beer (effektive Organisation) und Gordon Pask (vertretbare Metaphern).",
      terms: ["Gregory Bateson", "Stafford Beer", "Gordon Pask", "Margaret Mead", "KybernEthik"],
    },

    /* ========================================================================
     * REY 1.3 — Grundkräfte lebender Systeme: Autopoiese & Selbstorganisation
     * ======================================================================== */
    {
      id: "ps12-rey1-q12",
      goalId: "rey1-3",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 33,
      pageLabel: "Rey Teil 1 · S. 27 & 31–33",
      type: "single",
      prompt:
        "Wie grenzt Andrea Rey auf Folie 33 die beiden Grundkräfte «Autopoiese» und «Selbstorganisation» präzise voneinander ab?",
      options: [
        "Autopoiese erschafft und erhält die eigenen Elemente; Selbstorganisation ordnet sie und bildet interne Strukturen.",
        "Autopoiese wirkt ausschliesslich in sozialen Organisationen, während Selbstorganisation ein rein biologischer Prozess der Zellteilung ist.",
        "Selbstorganisation erzeugt neue Elemente aus dem Nichts, während Autopoiese bereits von aussen importierte Elemente lediglich in eine Reihenfolge bringt.",
        "Autopoiese führt zu zunehmender Entropie und Strukturabbau, während Selbstorganisation ausschliesslich Energie nach aussen abgibt.",
        "Autopoiese beschreibt den zielgerichteten Eingriff einer Führungsperson, während Selbstorganisation spontan ohne Grenzen abläuft.",
      ],
      answer: 0,
      explanation:
        "Folie 33 zieht die klare Trennlinie: Autopoiese = Fähigkeit des Systems, die eigenen Elemente selbst zu erschaffen & zu erhalten. Selbstorganisation = Fähigkeit des Systems, die eigenen Elemente selbst zu ordnen (interne Strukturen zu schaffen & aufrechtzuerhalten).",
      terms: ["Autopoiese", "Selbstorganisation", "Elemente", "Strukturen", "Unterschied"],
    },
    {
      id: "ps12-rey1-q13",
      goalId: "rey1-3",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 27,
      pageLabel: "Rey Teil 1 · S. 27–28",
      type: "single",
      prompt:
        "Weshalb dient das Beispiel von Zelle und Zellmembran (nach Simon, S. 27) als Schlüsselillustration für das Prinzip der Autopoiese?",
      options: [
        "Weil die Zellmembran von der Umwelt bereitgestellt wird und den Zellprozess danach einseitig von aussen steuert",
        "Weil der Prozess eine feste Grenze von aussen benötigt, die sich im Lauf der Zeit nicht mehr verändern darf",
        "Weil die Membran durch jene Dynamik entsteht, die sie begrenzt — und diese Dynamik ohne sie unmöglich wäre",
        "Weil biologische Zellen keinerlei Austausch mit ihrer Umgebung zulassen und damit Entropie vollständig vermeiden",
        "Weil Maturana und Varela damit nachweisen wollten, dass soziale Systeme identisch wie biologische Zellen aufgebaut sind",
      ],
      answer: 2,
      explanation:
        "Das Zellmembran-Beispiel (S. 27) zeigt die Selbstbezüglichkeit (rekursive Funktion) autopoietischer Systeme: Die Membran wird durch genau den Prozess erzeugt, den sie begrenzt, und ermöglicht zugleich erst, dass dieser Prozess stattfinden kann.",
      terms: ["Zelle", "Zellwand", "Membran", "Selbstbezüglichkeit", "rekursive"],
    },
    {
      id: "ps12-rey1-q14",
      goalId: "rey1-3",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 31,
      pageLabel: "Rey Teil 1 · S. 31–32",
      type: "single",
      prompt:
        "Welche Aussage zu Entropie, Negentropie und Information im Kontext der Selbstorganisation (Folie 31) ist zutreffend?",
      options: [
        "Entropie bezeichnet den gezielten Aufbau stabiler Strukturen durch Unterschiedsbildung.",
        "Negentropie entspricht der Zufallsverteilung und dem fortschreitenden Zerfall innerer Ordnung.",
        "Dissipative Strukturen halten ihre innere Ordnung aufrecht, indem sie sich energetisch vollständig von der Umwelt abkapseln.",
        "Die Abnahme von Entropie (Unterschiedsbildung bzw. Ordnungsaufbau) kann als Mass für Information («formation within») betrachtet werden.",
        "In sozialen Systemen entsteht Ordnung ausschliesslich über biologische Reaktionen, nicht über Kommunikation.",
      ],
      answer: 3,
      explanation:
        "Laut Folie 31 ist Entropie der Grad der Unordnung (Zerfall/Zufallsverteilung), Negentropie der Aufbau bzw. Erhalt von Strukturen durch Unterschiedsbildung, und die Abnahme von Entropie kann nach Simon als Mass für Information («formation within») betrachtet werden. Dissipative Strukturen nehmen Energie aus der Umwelt auf; in sozialen Systemen geschieht Strukturaufbau über Kommunikation.",
      terms: ["Entropie", "Negentropie", "Information", "Dissipative Strukturen", "Komplexitätsreduktion"],
    },
    {
      id: "ps12-rey1-q15",
      goalId: "rey1-3",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 27,
      pageLabel: "Rey Teil 1 · S. 27–28 & 31–32",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu Autopoiese und Selbstorganisation nach Andrea Rey Teil 1:",
      statements: [
        {
          text: "Das Konzept der Autopoiese stammt aus der biologischen Systemtheorie (Maturana & Varela) und wurde von Niklas Luhmann für die soziologische Systemtheorie weiterentwickelt.",
          correct: true,
          reason:
            "Richtig (S. 27): Genau diese Theorielinie (Maturana & Varela → Weiterentwicklung durch Luhmann 1984) wird auf Folie 27 genannt.",
        },
        {
          text: "Nach Lippmann (2013) ermöglicht Autopoiese bzw. Selbstorganisation lebenden Systemen, ihre Strukturen unter veränderten Umweltbedingungen — meist unter Erreichung höherer Komplexität — zu verändern und dadurch zu überleben.",
          correct: true,
          reason:
            "Richtig (S. 28): Folie 28 zitiert genau diese Bestimmung von Lippmann (2013).",
        },
        {
          text: "Bei der Selbstorganisation entstehen die Strukturen erst durch einen übergeordneten Bauplan von aussen, nicht aus dem Wechselspiel der wirksamen Kräfte.",
          correct: false,
          reason:
            "Falsch (S. 32): Laut Simon entstehen die Strukturen gerade allein durch das Wechselspiel der wirksamen Kräfte (Emergenz von Strukturen und Eigenschaften).",
        },
        {
          text: "Der Begriff «Organisation» steht bei Simon im Zusammenhang mit autopoietischen Systemen für die hierarchische Weisungsbefugnis einer Geschäftsleitung.",
          correct: false,
          reason:
            "Falsch (S. 27): Bei Simon (2013, S. 34) steht der Begriff «Organisation» ausdrücklich für «das abstrakte Muster eines Prozesses».",
        },
      ],
      terms: ["Maturana", "Varela", "Luhmann", "Lippmann", "Wechselspiel"],
    },
    {
      id: "ps12-rey1-q16",
      goalId: "rey1-3",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 31,
      pageLabel: "Rey Teil 1 · S. 27 & 31–33",
      type: "match",
      prompt:
        "Ordnen Sie jede systemtheoretische Bestimmung dem passenden Fachbegriff aus dem Block «Grundkräfte lebender Systeme» zu.",
      pairs: [
        {
          left: "Grad der Unordnung in einem komplexen System bis hin zur Zufallsverteilung",
          right: "Entropie",
        },
        {
          left: "Unterschiedsbildung sowie Aufbau, Erhalt oder Stärkung von Strukturen",
          right: "Negentropie",
        },
        {
          left: "Strukturen, die unter Aufnahme von Energie aus der Umwelt Ordnung aufrechterhalten",
          right: "Dissipative Strukturen",
        },
        {
          left: "Abnahme von Unordnung als «formation within»",
          right: "Information",
        },
        {
          left: "Fähigkeit eines Systems, sich selbst aus eigenen Bestandteilen immer wieder neu hervorzubringen",
          right: "Autopoiese",
        },
      ],
      options: [
        "Autopoiese",
        "Dissipative Strukturen",
        "Entropie",
        "Information",
        "Negentropie",
      ],
      explanation:
        "Folie 27 und Folie 31 führen diese fünf Begriffe präzise ein: Autopoiese (Selbsterzeugung), Entropie (Unordnung/Zerfall), Negentropie (Unterschiedsbildung/Ordnungsaufbau), Information (Reduktion von Entropie) und dissipative Strukturen (Energieaufnahme aus der Umwelt).",
      terms: ["Entropie", "Negentropie", "Dissipative Strukturen", "Information", "Autopoiese"],
    },
    {
      id: "ps12-rey1-q17",
      goalId: "rey1-3",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 27,
      pageLabel: "Rey Teil 1 · S. 27 & 31–33",
      type: "match",
      prompt:
        "Ordnen Sie jede Aussage oder jedes Phänomen derjenigen Dimension bzw. Erklärung zu, die in Teil 1 dafür steht.",
      pairs: [
        {
          left: "Schaffung von Ordnung durch das Ziehen von Grenzen und Bilden interner Muster",
          right: "Komplexitätsreduktion",
        },
        {
          left: "Abgrenzung zwischen Element-Erschaffung und Element-Ordnung",
          right: "Autopoiese vs. Selbstorganisation",
        },
        {
          left: "Die Interaktion der Teile erzeugt ein Ganzes mit neuartigen, nicht-additiven Merkmalen",
          right: "Emergenz von Strukturen und Eigenschaften",
        },
        {
          left: "Das Medium, über das soziale Systeme ihre innere Struktur fortlaufend ausbilden",
          right: "Kommunikation",
        },
      ],
      options: [
        "Autopoiese vs. Selbstorganisation",
        "Emergenz von Strukturen und Eigenschaften",
        "Kommunikation",
        "Komplexitätsreduktion",
      ],
      explanation:
        "Selbstorganisation bedeutet Komplexitätsreduktion durch Strukturbildung (S. 31); im sozialen System erfolgt dies über Kommunikation (S. 31); das Wechselspiel der Teile erzeugt Emergenz (S. 32); und Folie 33 unterscheidet Autopoiese (Elemente erschaffen) von Selbstorganisation (Elemente ordnen).",
      terms: ["Komplexitätsreduktion", "Kommunikation", "Emergenz", "Autopoiese", "Selbstorganisation"],
    },

    /* ========================================================================
     * REY 1.4 — Mechanistisches vs. systemisches Weltbild, Haltung & Transfer
     * ======================================================================== */
    {
      id: "ps12-rey1-q18",
      goalId: "rey1-4",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 37,
      pageLabel: "Rey Teil 1 · S. 37–38",
      type: "single",
      prompt:
        "Welche Kombination aus Rollenverständnis, Logik und Methodik gehört gemäss Königswieser & Hillebrand (Folie 37) eindeutig zum systemischen — und NICHT zum mechanistischen — Weltbild?",
      options: [
        "Rolle als Macher:in · formale Widerspruchsfreiheit · Lernen durch Versuch und Irrtum",
        "Rolle als Führende:r · Konzentration auf harte Fakten · Instruktion und Anordnung",
        "Impulsgeber:in / Gärtner:in · Integration von Widersprüchen · Dialog und Lernen des Lernens",
        "Rolle als objektive:r Gutachter:in · Unterscheidung richtig/falsch · lineare Kausalketten",
        "Rolle als Coach:in · Ausschluss von Widersprüchen · Fremdsteuerung nach unveränderlichen Gesetzen",
      ],
      answer: 2,
      explanation:
        "Folie 37 stellt das mechanistische und das systemische Weltbild (Königswieser & Hillebrand 2015) gegenüber: Zum systemischen Weltbild gehören Wirklichkeitskonstruktion, Selbststeuerung, Integration von Widersprüchen sowie harter und weicher Faktoren, Rollen wie Impulsgeber:in/Gärtner:in/Befähiger:in/Coach:in und Methoden wie Zuhören, Fragen, Dialog, Reflexion und Lernen des Lernens.",
      terms: ["Mechanistisches", "systemisches Weltbild", "Königswieser", "Gärtner", "Lernen des Lernens"],
    },
    {
      id: "ps12-rey1-q19",
      goalId: "rey1-4",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 39,
      pageLabel: "Rey Teil 1 · S. 39–40",
      type: "single",
      prompt:
        "Wie beschreibt Günter Bamberger (Folie 39) das Verhältnis zwischen dem Coachingraum (Beratungssystem) und dem Alltagsraum der bzw. des Coachee?",
      options: [
        "Die eigentlichen Entwicklungs- und Veränderungsprozesse finden innerhalb des geschützten Coachingraums statt und werden danach unverändert in den Alltag übertragen.",
        "Im Coachingraum entstehen Anstösse; die eigentliche Entwicklung vollzieht sich im Alltagsraum des Coachee.",
        "Der Coach beobachtet den Alltagsraum aus objektiver Distanz und liefert dort direkte Verhaltensinstruktionen.",
        "Systemisches Coaching fokussiert isoliert auf das benannte Problem, um den Lebenskontext bewusst auszuklammern.",
        "Coach und Coachee bilden im Alltagsraum ein dauerhaftes gemeinsames Arbeitssystem zur gegenseitigen Kontrolle.",
      ],
      answer: 1,
      explanation:
        "Folie 39 (nach Bamberger 2015) betont: Systemisch heisst, das Ganze — Problem im Lebenskontext und Person in ihrer sozialen Umwelt — im Blick zu behalten. Im gemeinsam geschaffenen Coachingraum entstehen Anregungen und Anstösse; die Entwicklungs- und Veränderungsprozesse selbst vollziehen sich im Alltagsraum der bzw. des Coachee.",
      terms: ["Bamberger", "Coachingraum", "Alltagsraum", "Beratungssystem", "Anstösse"],
    },
    {
      id: "ps12-rey1-q20",
      goalId: "rey1-4",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 38,
      pageLabel: "Rey Teil 1 · S. 38 & 40",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Grundhaltung der systemischen Beratungsperson und zum Transfer in die Organisationsberatung:",
      statements: [
        {
          text: "Die Grundhaltung in der systemischen Beratung wird als nicht-wertend, einschliessend und aufrichtig-mutig beschrieben — mit offenem Interesse und Mitgefühl für Neues und unterschiedliche Positionen.",
          correct: true,
          reason:
            "Richtig (S. 38): Genau diese Trias («nicht-wertend, einschliessend, aufrichtig-mutig») definiert die Grundhaltung der systemischen Beratungsperson.",
        },
        {
          text: "In der systemischen Organisationsberatung organisiert sich ein soziales System selbst um einen gemeinsamen Wesenskern (Produkt oder Service) in Wechselwirkung mit relevanten Umwelten (z. B. Markt, Wettbewerber).",
          correct: true,
          reason:
            "Richtig (S. 40): Folie 40 beschreibt Organisationen genau über diesen Wesenskern, gemeinsame Werte (Kultur/Subkulturen), Strukturen, Ressourcen und Umweltwechselwirkungen.",
        },
        {
          text: "Zu den typischen Phänomenen in der Organisationsberatung zählen Zielkonflikte zwischen Einheiten, unterlassene Entscheide auf höherer Hierarchieebene sowie unterschiedliche Perspektiven und Professionen.",
          correct: true,
          reason:
            "Richtig (S. 40): Alle drei Phänomene sind auf Folie 40 ausdrücklich unter «Mit welchen Phänomenen ist zu rechnen?» aufgeführt.",
        },
        {
          text: "In der systemischen Organisationsberatung werden technisch-wirtschaftliche Ressourcen als irrelevante Nebensache vollständig aus dem Blickfeld ausgeschlossen.",
          correct: false,
          reason:
            "Falsch (S. 40): Die Folie hält ausdrücklich fest, dass technisch-wirtschaftliche Ressourcen im Sinne von Beschaffen, Verwalten und Steuern sehr wohl zu organisieren und mitzudenken sind.",
        },
      ],
      terms: ["Grundhaltung", "aufrichtig-mutige", "Organisationsberatung", "Wesenskern", "Zielkonflikte"],
    },
    {
      id: "ps12-rey1-q21",
      goalId: "rey1-4",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 37,
      pageLabel: "Rey Teil 1 · S. 37",
      type: "match",
      prompt:
        "Ordnen Sie jedes Merkmal des mechanistischen Weltbilds (links) seinem direkten systemischen Gegenstück nach Königswieser & Hillebrand (rechts) zu.",
      pairs: [
        {
          left: "Objektivität, eine Wahrheit, unveränderliche Gesetze",
          right: "Wirklichkeitskonstruktion, viele «Wahrheiten», Thesen",
        },
        {
          left: "Richtig–falsch, schuldig–unschuldig",
          right: "Kontextabhängigkeit, Nützlichkeit, Anschlussfähigkeit",
        },
        {
          left: "Lineare Kausalketten",
          right: "Vielfältige Wechselwirkungen, Feedbackschleifen",
        },
        {
          left: "Linearer Fortschritt, reines Ändern",
          right: "Entwicklung: Ändern und Bewahren",
        },
        {
          left: "Harte Fakten, rein rationale Beziehungen",
          right: "Integration von harten und weichen Faktoren",
        },
      ],
      options: [
        "Entwicklung: Ändern und Bewahren",
        "Integration von harten und weichen Faktoren",
        "Kontextabhängigkeit, Nützlichkeit, Anschlussfähigkeit",
        "Vielfältige Wechselwirkungen, Feedbackschleifen",
        "Wirklichkeitskonstruktion, viele «Wahrheiten», Thesen",
      ],
      explanation:
        "Folie 37 stellt diese fünf Polaritäten nach Königswieser & Hillebrand (2015) unmittelbar einander gegenüber — zentral für das systemische Verständnis von Veränderung als «Ändern und Bewahren» sowie Nützlichkeit/Anschlussfähigkeit statt Schuldzuweisung.",
      terms: ["Königswieser", "Anschlussfähigkeit", "Feedbackschleifen", "bewahren", "weichen Faktoren"],
    },
    {
      id: "ps12-rey1-q22",
      goalId: "rey1-4",
      unitId: "rey-systemtheorie",
      skriptNum: 5,
      pageStart: 40,
      pageLabel: "Rey Teil 1 · S. 40",
      type: "match",
      prompt:
        "Ordnen Sie jede Komponente des systemischen Organisationsverständnisses (Folie 40) der passenden Funktion im System zu.",
      pairs: [
        {
          left: "Gemeinsames Produkt oder gemeinsamer Service, wofür die Organisation da ist",
          right: "Wesenskern",
        },
        {
          left: "Verständigung der Beteiligten auf gemeinsame Werte über Kommunikation",
          right: "Kultur und Subkulturen",
        },
        {
          left: "Dem Prozess des Organisierens Ordnung geben sowie Funktionen und Prozesse definieren",
          right: "Strukturen",
        },
        {
          left: "Markt, Wettbewerber und Bildungslandschaft im fortlaufenden Austausch",
          right: "Relevante Umwelten",
        },
      ],
      options: [
        "Kultur und Subkulturen",
        "Relevante Umwelten",
        "Strukturen",
        "Wesenskern",
      ],
      explanation:
        "Folie 40 strukturiert das systemische Organisationsverständnis über den Wesenskern (Produkt/Service), Kultur/Subkulturen (Werte über Kommunikation), Strukturen (Funktionen & Prozesse), technisch-wirtschaftliche Ressourcen und Wechselwirkungen mit relevanten Umwelten.",
      terms: ["Wesenskern", "Subkulturen", "Strukturen", "Umwelten", "Organisationsberatung"],
    },

    /* ========================================================================
     * REY 2.1 — Macht systemisch, Kommunikation & Modifiziertes Sender-Empfänger-Modell
     * ======================================================================== */
    {
      id: "ps12-rey2-q01",
      goalId: "rey2-1",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 4,
      pageLabel: "Rey Teil 2 · S. 4–5",
      type: "single",
      prompt:
        "Wie versteht Andrea Rey Macht (nach Hannah Arendt) und Kommunikation (nach Fritz B. Simon) im Einstieg von Teil 2?",
      options: [
        "Macht ist eine individuell messbare Eigenschaft einzelner Führungskräfte, und Kommunikation ist die zielgerichtete Leistung eines einzelnen Senders.",
        "Macht ist relationales Potential gemeinsamen Handelns; Kommunikation koordiniert Verhalten als Selbstorganisation.",
        "Macht verschwindet, sobald Menschen gemeinsam handeln, während Kommunikation nur dann stattfindet, wenn beide Seiten dieselben Absichten verfolgen.",
        "Kommunikation ersetzt Macht vollständig, indem sie Motive eindeutig und ohne Interpretationsspielraum überträgt.",
        "Sowohl Macht als auch Kommunikation sind konstante physikalische Grössen, die sich unabhängig vom Kontext messen lassen.",
      ],
      answer: 1,
      explanation:
        "Nach Hannah Arendt (S. 4) ist Macht immer ein Machtpotential, das niemand besitzt — sie entsteht zwischen Menschen beim gemeinsamen Handeln und verschwindet, wenn sie sich zerstreuen. Nach Simon (S. 5) dient Kommunikation der Verhaltenskoordination, beruht auf gegenseitigem Unterstellen von Absichten/Motiven und ist ein Selbstorganisationsphänomen: «Sie passiert.»",
      terms: ["Hannah Arendt", "Machtpotential", "Verhaltenskoordination", "Selbstorganisationsphänomen"],
    },
    {
      id: "ps12-rey2-q02",
      goalId: "rey2-1",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 6,
      pageLabel: "Rey Teil 2 · S. 6 & 11",
      type: "single",
      prompt:
        "Worin besteht der zentrale Unterschied zwischen dem klassischen Sender-Empfänger-Modell (Shannon & Weaver, 1949) und dem modifizierten Modell für nicht-triviale Systeme (S. 6 & 11)?",
      options: [
        "Im modifizierten Modell wird das Signal/Code-Element gestrichen, weil nicht-triviale Systeme direkt Bedeutungen austauschen.",
        "Im modifizierten Modell legt der Sender die Information verbindlich fest, während der Empfänger Störgeräusche herausfiltert.",
        "Übertragen wird nur ein Signal/Code; Sender und Empfänger weisen je eigenen Sinn zu — letztlich bestimmt der Hörer.",
        "Shannon & Weaver entwickelten ihr Modell speziell für komplexe Psychotherapiegespräche, das modifizierte Modell hingegen für technische Funkkanäle.",
        "Im modifizierten Modell entsteht Information nur dann, wenn Sender und Empfänger denselben Sinn rekonstruieren.",
      ],
      answer: 2,
      explanation:
        "Während Shannon & Weaver (1949) technische Signalübertragung modellierten («Sender → Information → Empfänger»), überträgt im modifizierten Modell (S. 6) nur das Signal/der Code zwischen zwei nicht-trivialen Systemen, die beide unabhängig Sinn/Bedeutung zuschreiben. Heinz von Foerster (S. 11) spitzt dies zu: «Der Hörer, nicht der Sprecher, bestimmt die Bedeutung einer Aussage.»",
      terms: ["Shannon", "Weaver", "Signal/Code", "Der Hörer", "Heinz von Foerster"],
    },
    {
      id: "ps12-rey2-q03",
      goalId: "rey2-1",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 8,
      pageLabel: "Rey Teil 2 · S. 7–8",
      type: "single",
      prompt:
        "Welchen Befund beschreibt der Physiker Carlo Rovelli («Helgoland», S. 8) zur Illustration des Grundsatzes «Wahrnehmung = Wahrgebung»?",
      options: [
        "Die Netzhautrezeptoren senden ein unverfälschtes Abbild der Umgebung ins Gehirn, das dort passiv abgespeichert wird.",
        "Der Grossteil der Signale läuft als Erwartungs-Vorausschau vom Gehirn zu den Augen; zurück kommen nur Abweichungen.",
        "Visuelle Signale werden im Auge bereits sprachlich codiert, bevor das Gehirn eigene Erwartungen bilden kann.",
        "Das Gehirn deaktiviert frühere Erfahrungen beim Sehen, um möglichst viele neue Lichtsignale objektiv aufzunehmen.",
        "Erwartungen entstehen erst nach vollständiger Verarbeitung aller eintreffenden Netzhautsignale im Grosshirn.",
      ],
      answer: 1,
      explanation:
        "Rovelli (S. 8) beschreibt die umgekehrte Blickrichtung der Verarbeitung: Das Gehirn erstellt aufgrund von Wissen und Vorerfahrungen eine Vorausschau und sendet sie an die Augen; nur wenn eine Abweichung zwischen Erwartung und Lichtsignal auftritt, wird diese Abweichung ans Gehirn zurückgemeldet.",
      terms: ["Carlo Rovelli", "Helgoland", "Vorausschau", "Abweichungen", "Wahrgebung"],
    },
    {
      id: "ps12-rey2-q04",
      goalId: "rey2-1",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 9,
      pageLabel: "Rey Teil 2 · S. 9 & 11",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zum Rätsel von Jürgen Stock (S. 9) und zu Heinz von Foersters Aussage über Sprecher und Hörer (S. 11):",
      statements: [
        {
          text: "Im Beispiel von Jürgen Stock («Ist sie nicht süss, meine kleine Tochter?») veranschaulicht die anfängliche Irritation, wie unbewusste Erwartungsmuster (hier geschlechtsbezogene Rollenbilder) unsere Deutung einer schlichten Textbeschreibung vorstrukturieren.",
          correct: true,
          reason:
            "Richtig (S. 9): Weil man bei «Schreibkraft» unbewusst eine Frau annimmt, erscheint der Satz zunächst unlösbar — bis man erkennt, dass die Schreibkraft der Vater (oder auch eine zweite Mutter) des Mädchens ist.",
        },
        {
          text: "Nach Heinz von Foerster ist es ein fundamentaler Irrtum zu glauben, dass der Sprecher festlegt, was ein Satz bedeutet.",
          correct: true,
          reason:
            "Richtig (S. 11): Von Foerster nennt genau diese alltägliche Annahme wörtlich einen «fundamentalen Irrtum».",
        },
        {
          text: "Wenn ein Gesprächspartner eine Aussage anders versteht als beabsichtigt, beweist dies nach dem modifizierten Kommunikationsmodell zwangsläufig, dass der Sprecher unpräzise formuliert hat.",
          correct: false,
          reason:
            "Falsch (S. 6 & 11): Da der Hörer den Lauten/Signalen eigenständig seinen Sinn verleiht, sind unterschiedliche Bedeutungszuschreibungen strukturell normal und kein blosses Sender-Versagen.",
        },
        {
          text: "Sprache bildet eine bereits unabhängig feststehende Wirklichkeit lediglich neutral ab, ohne selbst Wirklichkeit mitzuerzeugen.",
          correct: false,
          reason:
            "Falsch (S. 11): Der Folientitel lautet ausdrücklich «Sprache & Bilder erzeugen Wirklichkeit».",
        },
      ],
      terms: ["Jürgen Stock", "Schreibkraft", "Der Hörer", "fundamentaler Irrtum", "Sprache"],
    },
    {
      id: "ps12-rey2-q05",
      goalId: "rey2-1",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 4,
      pageLabel: "Rey Teil 2 · S. 4–6",
      type: "kprim",
      prompt:
        "Prüfen Sie folgende Aussagen zu Macht und Kommunikation aus systemischer Sicht (Teil 2, S. 4–6):",
      statements: [
        {
          text: "Nach Hannah Arendt ist Macht — anders als Kraft oder Stärke — nichts Unveränderliches, Messbares oder dauerhaft Verlässliches.",
          correct: true,
          reason:
            "Richtig (S. 4): Arendt grenzt Macht genau so von Kraft oder Stärke ab — sie ist immer ein relationales Machtpotential.",
        },
        {
          text: "Nach Fritz B. Simon beruht das Spiel der Kommunikation darauf, dass die Teilnehmenden sich bei der Interpretation gegenseitigen Verhaltens Absichten oder Motive unterstellen.",
          correct: true,
          reason:
            "Richtig (S. 5): Genau diese Formulierung aus Simon (2013, S. 93) steht auf Folie 5.",
        },
        {
          text: "Weil Kommunikation die bewusste Einzelleistung eines handelnden Subjekts ist, lässt sich ihr Verlauf durch sorgfältige Gesprächsvorbereitung vollständig kontrollieren.",
          correct: false,
          reason:
            "Falsch (S. 5): Simon hält ausdrücklich fest, dass Kommunikation NICHT die Leistung eines handelnden Subjekts ist, sondern ein Selbstorganisationsphänomen.",
        },
        {
          text: "Macht entsteht nach Hannah Arendt erst dann, wenn sich Gruppen auflösen und einzelne Akteure isoliert handeln.",
          correct: false,
          reason:
            "Falsch (S. 4): Genau umgekehrt — Macht entsteht zwischen Menschen, wenn sie zusammen handeln, und verschwindet, wenn sie sich zerstreuen.",
        },
      ],
      terms: ["Hannah Arendt", "Macht", "Absichten", "Motive", "Selbstorganisationsphänomen"],
    },
    {
      id: "ps12-rey2-q06",
      goalId: "rey2-1",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 4,
      pageLabel: "Rey Teil 2 · S. 4–11",
      type: "match",
      prompt:
        "Ordnen Sie jede Kernaussage aus Rey Teil 2 (S. 4–11) der passenden Autorin bzw. dem passenden Autor zu.",
      pairs: [
        {
          left: "Macht besitzt niemand; sie entsteht beim gemeinsamen Handeln und verschwindet bei Zerstreuung.",
          right: "Hannah Arendt",
        },
        {
          left: "Kommunikation ist keine Einzelleistung eines Subjekts, sondern ein Selbstorganisationsphänomen.",
          right: "Fritz B. Simon",
        },
        {
          left: "Das Gehirn sendet eine Erwartungs-Vorausschau an die Augen; zurückgemeldet werden nur Abweichungen.",
          right: "Carlo Rovelli",
        },
        {
          left: "Der Hörer — nicht der Sprecher — bestimmt die Bedeutung einer Aussage.",
          right: "Heinz von Foerster",
        },
        {
          left: "Technisches Modell der Signalübertragung von einem Sender an einen Empfänger (1949).",
          right: "Shannon & Weaver",
        },
      ],
      options: [
        "Carlo Rovelli",
        "Fritz B. Simon",
        "Hannah Arendt",
        "Heinz von Foerster",
        "Shannon & Weaver",
      ],
      explanation:
        "Alle fünf Autor:innen liefern auf den Folien 4–11 Bausteine für ein nicht-triviales Verständnis von Macht, Wahrnehmung und Kommunikation.",
      terms: ["Hannah Arendt", "Simon", "Rovelli", "Heinz von Foerster", "Shannon"],
    },

    /* ========================================================================
     * REY 2.2 — Unterschiede (Bateson) & Kalkül der Form (Spencer-Brown)
     * ======================================================================== */
    {
      id: "ps12-rey2-q07",
      goalId: "rey2-2",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 13,
      pageLabel: "Rey Teil 2 · S. 13",
      type: "single",
      prompt:
        "Wann wird laut Gregory Bateson und Folie 13 (Teil 2) eine Selektion überhaupt erst zu Information?",
      options: [
        "Sobald ein Sender ein Signal möglichst laut und ohne Nebengeräusche übermittelt",
        "Wenn klar ist, wogegen die Innenseite abgegrenzt und was auf der Aussenseite zugleich negiert wird",
        "Nur dann, wenn Sender und Empfänger identische Interpretationsschemata ohne jede Differenz besitzen",
        "Sobald alle Merkmale eines Phänomens vollständig und ohne jede Auslassung aufgezählt wurden",
        "Ausschliesslich dann, wenn eine Beobachtung mathematisch quantifiziert und objektiv bestätigt wurde",
      ],
      answer: 1,
      explanation:
        "Information besteht nach Bateson (1979) aus «Unterschieden, die einen Unterschied machen» (S. 13). Information wird genau dann gewonnen, wenn klar ist, wogegen die markierte Innenseite abgegrenzt wird — also was auf der Aussenseite gleichzeitig negiert wird.",
      terms: ["Bateson", "Unterschieden", "Innenseite", "Aussenseite", "Selektion"],
    },
    {
      id: "ps12-rey2-q08",
      goalId: "rey2-2",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 14,
      pageLabel: "Rey Teil 2 · S. 14–17",
      type: "single",
      prompt:
        "Wie beschreibt George Spencer-Browns «Laws of Form» (S. 14–17) die grundlegende Operation des Beobachtens und das Phänomen des «Re-Entry»?",
      options: [
        "Beobachten trennt Wahrnehmung und Sprache dauerhaft; Re-Entry bezeichnet das Verlassen des Systems in die objektive Umwelt.",
        "Beobachten koppelt Markieren (1.) und Benennen (2.); beim Re-Entry kehrt die Unterscheidung ins System zurück.",
        "Die 1. Unterscheidung findet ausschliesslich in der Sprache statt, während die 2. Unterscheidung unmarkierte Phänomene eliminiert.",
        "Re-Entry bedeutet, dass ein unmarkierter Raum dauerhaft unsichtbar bleibt und nicht mehr in die Selbstreflexion einbezogen werden kann.",
        "Spencer-Brown reserviert den Begriff der Unterscheidung für juristische Gesetze, nicht für alltägliche Verständigungsprozesse.",
      ],
      answer: 1,
      explanation:
        "Beobachten ist nach Spencer-Brown (S. 14–16) die Einheit von Unterscheiden (1. Unterscheidung: markierter vs. unmarkierter Zustand) und Bezeichnen (2. Unterscheidung: Bereich der Sprache/Namen, z. B. «System»/«Umwelt»). Beim Re-Entry (S. 17) wird die Unterscheidung Ich/Umwelt in das Individuum selbst wieder eingeführt — das ermöglicht Formung und Reflexion der eigenen Umweltbeziehung.",
      terms: ["Spencer-Brown", "Laws of Form", "erste Unterscheidung", "zweite Unterscheidung", "Re-Entry"],
    },
    {
      id: "ps12-rey2-q09",
      goalId: "rey2-2",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 13,
      pageLabel: "Rey Teil 2 · S. 13–16",
      type: "kprim",
      prompt:
        "Prüfen Sie folgende Aussagen zu Batesons Informationsbegriff und Spencer-Browns Kalkül der Form:",
      statements: [
        {
          text: "Nach Simon (S. 13) hängen kommunizierte Inhalte nicht nur von den Unterschieden ab, die für den «Sender» einen Unterschied machen, sondern ebenso von den Interpretationsschemata des «Empfängers».",
          correct: true,
          reason:
            "Richtig (S. 13): Genau diese doppelte Abhängigkeit von den jeweiligen Unterschiedsschemata beider Beteiligten zitiert Folie 13 nach Simon (2013).",
        },
        {
          text: "Soziale Systeme steuern sich laut Folie 13 über Vereinbarungen, mit deren Hilfe permanent Unterscheidungen (Selektionen) getroffen werden.",
          correct: true,
          reason:
            "Richtig (S. 13): Über Vereinbarungen werden fortlaufend Unterscheidungen getroffen; diese Selektion wird als Information bezeichnet.",
        },
        {
          text: "Die «erste Unterscheidung» nach Spencer-Brown gehört zum Bereich der Sprache/Namen, die «zweite Unterscheidung» hingegen zum noch namenlosen Bereich beobachtbarer Phänomene.",
          correct: false,
          reason:
            "Falsch (S. 15–16): Es ist genau umgekehrt — die 1. Unterscheidung betrifft den Bereich der beobachtbaren Phänomene (markierter vs. unmarkierter Zustand), die 2. Unterscheidung den Bereich der Sprache/Namen («innen»/«aussen», «System»/«Umwelt»).",
        },
        {
          text: "Im Kalkül der Form entsteht der unmarkierte Zustand erst, nachdem ein System alle Umweltfaktoren bewusst benannt hat.",
          correct: false,
          reason:
            "Falsch (S. 14–15): Mit jedem Ziehen einer Unterscheidung entsteht simultan ein markierter Zustand (Innenseite) und ein unmarkierter Rest-Raum (Aussenseite).",
        },
      ],
      terms: ["Bateson", "Interpretationsschemata", "Spencer-Brown", "markierter", "unmarkierter"],
    },
    {
      id: "ps12-rey2-q10",
      goalId: "rey2-2",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 2,
      pageLabel: "Rey Teil 2 · Film-Handout · S. 2–3",
      sourceFile: "Teil2_AO_Film_Gregory_Bateson_HS_26.pdf",
      sourcePages: 4,
      sourcePartNum: 2,
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zum Film «An Ecology of Mind» (Nora Bateson über Gregory Bateson) im Kontext von Andrea Rey Teil 2:",
      statements: [
        {
          text: "Der Film «An Ecology of Mind — A Daughter’s Portrait of Gregory Bateson» greift zentrale systemische Leitbegriffe wie Epistemologie, Differenz, Doppelbindung, Muster und Beziehungen auf.",
          correct: true,
          reason:
            "Richtig (Teil 2 S. 2 & Film-PDF S. 2): Genau diese Stichworte (Beziehungen, Kybernetik, Ökologie des Geistes, Epistemologie, Differenz, Doppelbindung, Muster, Veränderlichkeit, Schönheit) bilden die Themenliste zum Film.",
        },
        {
          text: "Eine zentrale Reflexionsfrage zum Film lautet, welche Antworten er auf die Frage gibt, wie Denken «gemacht» wird.",
          correct: true,
          reason:
            "Richtig (Film-PDF S. 3): Genau diese epistemologische Leitfrage («wie Denken ‹gemacht› wird») steht im Reflexionsleitfaden.",
        },
        {
          text: "Der Fokus auf «Differenz» bei Bateson bedeutet, dass Unterschiede erst durch objektive Messwerte ohne Beobachtungsbezug wirksam werden.",
          correct: false,
          reason:
            "Falsch (Teil 2 S. 13): Für Bateson ist Information ein Unterschied, der für ein System/einen Beobachter einen Unterschied macht — also stets beobachter- und systembezogen.",
        },
        {
          text: "Im Verständnis der «Ökologie des Geistes» wird menschliches Denken strikt getrennt von Beziehungen, Mustern und Kontexten untersucht.",
          correct: false,
          reason:
            "Falsch (Teil 2 S. 2): Gerade das vernetzte Zusammenspiel von Beziehungen, Mustern, Veränderlichkeit und Erkenntnistheorie macht Batesons Ökologie des Geistes aus.",
        },
      ],
      terms: ["Ecology of Mind", "Gregory Bateson", "Epistemologie", "Differenz", "Muster"],
    },
    {
      id: "ps12-rey2-q11",
      goalId: "rey2-2",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 14,
      pageLabel: "Rey Teil 2 · S. 13–17",
      type: "match",
      prompt:
        "Ordnen Sie jede Operation bzw. jedes Konzept aus dem Abschnitt zu Bateson und Spencer-Brown der treffenden Beschreibung zu.",
      pairs: [
        {
          left: "Vollziehen einer Handlung, durch die ein Bereich aus dem Hintergrund hervorgehoben wird",
          right: "Erste Unterscheidung (markierter vs. unmarkierter Zustand)",
        },
        {
          left: "Bezeichnen des hervorgehobenen Bereichs durch ein sprachliches Signal (z. B. «System» vs. «Umwelt»)",
          right: "Zweite Unterscheidung (Bereich der Sprache)",
        },
        {
          left: "Wiedereinführung der Grenze zwischen Ich und Umwelt in das Individuum selbst zur Selbstreflexion",
          right: "Re-Entry",
        },
        {
          left: "Selektion, bei der klar wird, welche Merkmale zugleich auf der Aussenseite negiert werden",
          right: "Information nach Bateson",
        },
      ],
      options: [
        "Erste Unterscheidung (markierter vs. unmarkierter Zustand)",
        "Information nach Bateson",
        "Re-Entry",
        "Zweite Unterscheidung (Bereich der Sprache)",
      ],
      explanation:
        "Folien 13–17 verbinden Batesons Informationsbegriff direkt mit Spencer-Browns «Laws of Form»: 1. Unterscheidung (Markierung), 2. Unterscheidung (Benennung/Sprache) und Re-Entry (Reflexion der System-Umwelt-Differenz im System selbst).",
      terms: ["erste Unterscheidung", "zweite Unterscheidung", "Re-Entry", "Bateson", "Information"],
    },

    /* ========================================================================
     * REY 2.3 — Watzlawick, Luhmann, Inferenzleiter & Beschreiben–Erklären–Bewerten
     * ======================================================================== */
    {
      id: "ps12-rey2-q12",
      goalId: "rey2-3",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 20,
      pageLabel: "Rey Teil 2 · S. 20",
      type: "single",
      prompt:
        "Welche Konsequenz folgt aus Niklas Luhmanns Unterscheidung dreier Typen autopoietischer Systeme (Folie 20) für das Verständnis sozialer Systeme?",
      options: [
        "Soziale Systeme bestehen aus Menschen als Basiselementen; Gedanken und Gefühle sind daher direkte Bestandteile der Organisation.",
        "Biologische, psychische und soziale Systeme teilen sich eine gemeinsame Operationslogik, die über biochemische Signale gesteuert wird.",
        "Elemente sind Kommunikationen, nicht Menschen — was nicht in die Kommunikation gelangt, existiert sozial nicht.",
        "Ein soziales System bleibt auch dann sozial wirksam, wenn alle Beteiligten ihre Gedanken für sich behalten und jegliche Kommunikation abbricht.",
        "Psychische Systeme operieren über Kommunikationen, während soziale Systeme über individuelle Wahrnehmungen operieren.",
      ],
      answer: 2,
      explanation:
        "Folie 20 differenziert nach Luhmann 3 autopoietische Systemtypen mit eigener Operationslogik: biologisch (biochemische Reaktionen), psychisch (Wahrnehmungen: Gefühle & Gedanken) und sozial (Kommunikationen). Elemente sozialer Systeme sind ausdrücklich Kommunikationen, nicht Menschen — was nicht in die Kommunikation kommt, existiert sozial nicht.",
      terms: ["Luhmann", "autopoietischen Systemen", "Kommunikationen", "Operationslogik", "sozial nicht"],
    },
    {
      id: "ps12-rey2-q13",
      goalId: "rey2-3",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 23,
      pageLabel: "Rey Teil 2 · S. 21–26",
      type: "single",
      prompt:
        "Was zeigt Paul Watzlawicks «Geschichte vom Hammer» im Zusammenhang mit den drei Vorgängen Beschreiben, Erklären und Bewerten (S. 21–26)?",
      options: [
        "Dass Handlungen im Alltag fast ausschliesslich auf sorgfältig geprüften, rein deskriptiven Beobachtungsdaten beruhen",
        "Dass alle drei Vorgänge im Alltag verschmelzen und unser Handeln eher Erklärungen/Bewertungen folgt als reinen Daten",
        "Dass eine Erklärung Beschreibungen semantisch voneinander trennt, um emotionale Eskalation zu verhindern",
        "Dass erst eine explizite Beleidigung des Gegenübers eine negative Bewertung auslösen kann",
        "Dass zwischen der Ebene der Akteure und der Ebene der Rezipierenden einer Geschichte keine Trennung der drei Vorgänge möglich ist",
      ],
      answer: 1,
      explanation:
        "Im Alltag verschmelzen Beschreiben, Erklären und Bewerten zu 1 Operation (S. 21 & 23); unsere Handlungen richten sich selten an reinen Beschreibungen/Daten, sondern an deren Erklärung und Bewertung — wie beim Mann in der Hammer-Geschichte, der aus einem flüchtigen Gruss eine ganze Eskalationsspirale konstruiert, bevor der Nachbar ein Wort sagt (S. 26).",
      terms: ["Geschichte vom Hammer", "Beschreiben", "Erklären", "Bewerten", "Handlungskonsequenz"],
    },
    {
      id: "ps12-rey2-q14",
      goalId: "rey2-3",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 1,
      pageLabel: "Rey Teil 2 · Inferenzleiter · S. 1",
      sourceFile: "Teil2_AO_Ladder_of_Inference.pdf",
      sourcePages: 2,
      sourcePartNum: 2,
      type: "single",
      prompt:
        "In welcher Reihenfolge (von unten nach oben) verlaufen die 7 Stufen der Inferenzleiter nach Chris Argyris, und wo greift die Rückkopplungsschleife («Feedback») an?",
      options: [
        "Wahrnehmung → Auswahl → Interpretation → Beurteilung → Schlussfolgerung → Überzeugung → Handlung (Feedback zur Auswahl).",
        "Wahrnehmung → Beurteilung → Auswahl → Überzeugung → Interpretation → Schlussfolgerung → Handlung; Handlungen löschen frühere Überzeugungen aus.",
        "Auswahl → Wahrnehmung → Interpretation → Schlussfolgerung → Beurteilung → Handlung → Überzeugung; Feedback wirkt nur zwischen Handlung und Wahrnehmung.",
        "Wahrnehmung → Interpretation → Auswahl → Schlussfolgerung → Überzeugung → Beurteilung → Handlung; alle 7 Stufen sind von aussen gleichermassen sichtbar.",
        "Überzeugung → Wahrnehmung → Auswahl → Interpretation → Beurteilung → Schlussfolgerung → Handlung; nur die mittleren fünf Stufen sind sichtbar.",
      ],
      answer: 0,
      explanation:
        "Das Handout «Ladder of Inference (Chris Argyris)» zeigt exakt diese 7 Stufen von unten nach oben: Wahrnehmung (sichtbar) → Auswahl → Interpretation → Beurteilung → Schlussfolgerung → Überzeugung → Handlung (sichtbar). Einmal entstandene Überzeugungen wirken als Feedback auf die Filter der Auswahl zurück.",
      terms: ["Ladder of Inference", "Chris Argyris", "Inferenzleiter", "Überzeugung", "Auswahl"],
    },
    {
      id: "ps12-rey2-q15",
      goalId: "rey2-3",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 18,
      pageLabel: "Rey Teil 2 · S. 18–19 & 24",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu Luhmanns Kommunikationsdimensionen, Watzlawicks Axiomen und Heinz von Foersters Verständnis von Erklärungen:",
      statements: [
        {
          text: "Die Sachdimension der Kommunikation markiert nach Spencer-Browns Terminologie ein «dies» und grenzt es gegen «anderes» ab, das unmarkiert bleibt.",
          correct: true,
          reason:
            "Richtig (S. 18): Folie 18 verbindet Luhmanns Sachdimension explizit mit Spencer-Browns Markierung von «dies» gegenüber dem unmarkierten «anderes».",
        },
        {
          text: "Die Zeitdimension umfasst Reversibilität/Irreversibilität (vorher/nachher) sowie Rhythmen und das richtige Timing von Interventionen.",
          correct: true,
          reason:
            "Richtig (S. 18): Die Zeitdimension betrifft «Verzeitung» (Vergangenheit/Gegenwart/Zukunft), Timing und Rhythmen von Interventionen, die z. B. zu häufig oder zu selten erfolgen können.",
        },
        {
          text: "Heinz von Foerster charakterisiert Erklärungen als Operationen, die Beschreibungen semantisch miteinander verbinden.",
          correct: true,
          reason:
            "Richtig (S. 24): Das Zitat «Erklärungen verbinden Beschreibungen semantisch» steht wörtlich auf Folie 24.",
        },
        {
          text: "Die Sozialdimension nach Luhmann befasst sich ausschliesslich mit sachlicher Richtigkeit, während Konsens und Dissens zur Sachdimension gehören.",
          correct: false,
          reason:
            "Falsch (S. 18): Konsens und Dissens sowie der Abgleich zwischen eigener Perspektive, Perspektive des anderen und deren Relation sind gerade die Kernmerkmale der Sozialdimension.",
        },
      ],
      terms: ["Sachdimension", "Sozialdimension", "Zeitdimension", "semantisch", "Watzlawick"],
    },
    {
      id: "ps12-rey2-q16",
      goalId: "rey2-3",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 18,
      pageLabel: "Rey Teil 2 · S. 18 & 20",
      type: "match",
      prompt:
        "Ordnen Sie jedes Beispiel bzw. jede Operationslogik dem passenden Konzept nach Niklas Luhmann (S. 18 & 20) zu.",
      pairs: [
        {
          left: "Biochemische Reaktionen als autopoietische Basisoperation",
          right: "Biologisches System",
        },
        {
          left: "Wahrnehmungen in Form von Gefühlen und Gedanken",
          right: "Psychisches System",
        },
        {
          left: "Fortlaufende Anschlüsse von Kommunikationen als Systemelemente",
          right: "Soziales System",
        },
        {
          left: "Beobachtung von Konsens und Dissens zwischen unterschiedlichen Perspektiven",
          right: "Sozialdimension der Kommunikation",
        },
        {
          left: "Beachten von Vorher/Nachher, Rhythmen und richtigem Interventionszeitpunkt",
          right: "Zeitdimension der Kommunikation",
        },
      ],
      options: [
        "Biologisches System",
        "Psychisches System",
        "Sozialdimension der Kommunikation",
        "Soziales System",
        "Zeitdimension der Kommunikation",
      ],
      explanation:
        "Folien 18 und 20 führen sowohl Luhmanns drei Sinndimensionen der Kommunikation (Sach-, Sozial-, Zeitdimension) als auch die drei autopoietischen Systemtypen (biologisch, psychisch, sozial) mit ihren je eigenen Operationslogiken ein.",
      terms: ["Biologische Systeme", "Psychische Systeme", "Soziale Systeme", "Sozialdimension", "Zeitdimension"],
    },
    {
      id: "ps12-rey2-q17",
      goalId: "rey2-3",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 25,
      pageLabel: "Rey Teil 2 · S. 25 & Inferenzleiter",
      type: "match",
      prompt:
        "Ordnen Sie jede Leitfrage bzw. Ebene der systematischen Trennung von Beschreiben, Erklären und Bewerten (S. 25) sowie der Sichtbarkeit in der Inferenzleiter zu.",
      pairs: [
        {
          left: "Welche Phänomene werden überhaupt «erkannt» und in die Wahrnehmung einbezogen (und welche nicht)?",
          right: "Beschreibung von Phänomenen",
        },
        {
          left: "Welche Hypothesen und Ursache-Wirkungs-Beziehungen werden für das Entstehen oder Fortbestehen konstruiert?",
          right: "Erklärung von Phänomenen",
        },
        {
          left: "Einordnung als positiv/negativ bzw. Freude und Bewahrung vs. Leiden und Beseitigung",
          right: "Bewertung von Phänomenen",
        },
        {
          left: "Die beiden einzigen von aussen direkt beobachtbaren Stufen der 7-stufigen Inferenzleiter",
          right: "Wahrnehmung (unten) und Handlung (oben)",
        },
      ],
      options: [
        "Beschreibung von Phänomenen",
        "Bewertung von Phänomenen",
        "Erklärung von Phänomenen",
        "Wahrnehmung (unten) und Handlung (oben)",
      ],
      explanation:
        "Folie 25 trennt gezielt Beschreibung (was wird erkannt?), Erklärung (welche Hypothesen/Kausalitäten?) und Bewertung (positiv/negativ, Bewahrung vs. Beseitigung); im Inferenzleiter-Handout sind nur die unterste Stufe (Wahrnehmung) und die oberste Stufe (Handlung) als «sichtbar» markiert.",
      terms: ["Beschreibung", "Erklärung", "Bewertung", "Inferenzleiter", "sichtbar"],
    },

    /* ========================================================================
     * REY 2.4 — Strukturelle Kopplung, Embodiment, Koevolution & Transfer
     * ======================================================================== */
    {
      id: "ps12-rey2-q18",
      goalId: "rey2-4",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 28,
      pageLabel: "Rey Teil 2 · S. 28–31",
      type: "single",
      prompt:
        "Welche Aussage charakterisiert «strukturelle Kopplung» (Humberto Maturana) und «Koevolution» gemäss Rey Teil 2 (S. 28–31) am zutreffendsten?",
      options: [
        "Strukturelle Kopplung bedeutet, dass ein System das andere von aussen gezielt umprogrammieren kann, ohne an bestehende Strukturen anzuknüpfen.",
        "Änderungen setzen an bestehenden Strukturen an; Koevolution ist ungerichtet und Fitness nur retrospektiv erkennbar.",
        "«Survival of the fittest» beweist vorausschauend, welches System nach objektiven, umweltunabhängigen Massstäben langfristig optimal funktionieren wird.",
        "Zwischen Organismus und Psyche besteht lediglich eine lockere, jederzeit auflösbare Kopplung — vergleichbar mit einer Mitgliedschaft in einer Organisation.",
        "Biologische Autonomie bedeutet nach Capra & Luisi, dass lebende Organismen für ihr Überleben nicht auf ihr umgebendes Medium angewiesen sind.",
      ],
      answer: 1,
      explanation:
        "Nach Maturana und Simon (S. 28–31) setzen interne Veränderungen an bestehenden Strukturen an (keine zielgerichtete Aussensteuerung), Änderungen innen und aussen begleiten einander zirkulär, Koevolution ist nicht zielgerichtet, Überleben ist Wirkung statt Absicht, und Fitness wird stets retrospektiv zugeschrieben. Organismus und Psyche bilden eine feste koevolutive Einheit (S. 28).",
      terms: ["Strukturelle Kopplung", "Maturana", "Koevolution", "retrospektiv", "Fitness"],
    },
    {
      id: "ps12-rey2-q19",
      goalId: "rey2-4",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 32,
      pageLabel: "Rey Teil 2 · S. 32–33",
      type: "single",
      prompt:
        "Wie ordnet Andrea Rey das evolutionäre Modell von Carl Weick (Variation, Selektion, Retention) und den Begriff der Viabilität (S. 32–33) für absichtsvolles Intervenieren in sozialen Systemen ein?",
      options: [
        "Absichtsvolles, zielgerichtetes Intervenieren ist zwischen gekoppelten Systemen denkunmöglich und darf daher nicht eingesetzt werden.",
        "Durch systematische Selektion wird stets die aus der Aussensicht objektiv beste Lösung dauerhaft abgesichert.",
        "Absichtsvolles Intervenieren ist möglich, unterliegt aber evolutionärer Logik; massgeblich ist aktuelle Tauglichkeit.",
        "Retention bezeichnet das einmalige Ausprobieren möglichst vieler neuer Reaktionsvarianten auf eine Umweltirritation.",
        "Für die Sicherung des Überlebens eines Systems sind absolute, von Umgebungsfaktoren unabhängige Qualitätsmassstäbe ausschlaggebend.",
      ],
      answer: 2,
      explanation:
        "Folie 32–33 (Weick & Viabilität): Variation = Reaktionsmöglichkeiten, Selektion = Versuch und Irrtum, Retention = Stabilisierung durch Wiederholung. Es geht nicht um die von aussen «beste», sondern um eine anschlussfähige, taugliche (viable) Lösung; absichtsvolles Intervenieren ist möglich, seine Zielerreichung hängt aber von der übergeordneten evolutionären Logik ab.",
      terms: ["Variation", "Selektion", "Retention", "Carl Weick", "Viabilität"],
    },
    {
      id: "ps12-rey2-q20",
      goalId: "rey2-4",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 28,
      pageLabel: "Rey Teil 2 · S. 28–31",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu struktureller Kopplung, Embodiment und Koevolution (Teil 2, S. 28–31):",
      statements: [
        {
          text: "Embodiment wird auf Folie 29 als Beispiel für die strukturelle Kopplung von Gedanken und Gefühlen (im Zusammenspiel mit dem Körper) angeführt.",
          correct: true,
          reason:
            "Richtig (S. 29): Der Folientitel lautet explizit «Embodiment: Strukturelle Kopplung von Gedanken & Gefühlen».",
        },
        {
          text: "Nach Capra & Luisi (S. 31) ist ein lebender Organismus zugleich biologisch autonom und für sein Überleben vollkommen auf das ihn umgebende Medium angewiesen.",
          correct: true,
          reason:
            "Richtig (S. 31): Genau dieses Paradox von biologischer Autonomie und existenzieller Umweltangewiesenheit begründet Koevolution.",
        },
        {
          text: "Strukturelle Kopplungen weisen unterschiedliche Festigkeitsgrade auf: Organismus und Psyche sind fest gekoppelt, während z. B. Organisation oder Herkunftsfamilie anders gekoppelte Beispiele darstellen.",
          correct: true,
          reason:
            "Richtig (S. 28): Folie 28 unterscheidet unterschiedliche Festigkeitsgrade und nennt Organismus/Psyche als feste Kopplung sowie Organisation und Herkunftsfamilie als weitere Beispiele.",
        },
        {
          text: "In der Koevolution verfolgen Systeme das bewusste Ziel des Überlebens; Überleben ist daher immer als geplante Absicht und nicht als Wirkung zu verstehen.",
          correct: false,
          reason:
            "Falsch (S. 30): Folie 30 hält das genaue Gegenteil fest: Koevolution ist nicht zielgerichtet, «Überleben = Wirkung, nicht Absicht».",
        },
      ],
      terms: ["Embodiment", "Capra", "Festigkeitsgrade", "Überleben", "Koevolution"],
    },
    {
      id: "ps12-rey2-q21",
      goalId: "rey2-4",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 34,
      pageLabel: "Rey Teil 2 · S. 34–35",
      type: "kprim",
      prompt:
        "Prüfen Sie folgende Aussagen zu den 15 Schritten hypnosystemischer Beratung nach Gunther Schmidt (2013) im Transfer-Abschnitt von Teil 2 (S. 34–35):",
      statements: [
        {
          text: "Der Prozess beginnt mit der Klärung der Zuweisungsdynamik und dem Aufbau des Beratungssystems als zieldienliches, würdigendes Kooperationssystem.",
          correct: true,
          reason:
            "Richtig (S. 34): Das sind exakt die Schritte 1 und 2 nach Schmidt (2013).",
        },
        {
          text: "Probleme werden kompetenzorientiert daraufhin untersucht, welche Bedürfnisse sich in den Symptomen melden und welche Kompetenz durch die sogenannten Probleme sichtbar wird.",
          correct: true,
          reason:
            "Richtig (S. 34): Genau dies beschreiben Schritt 5 (Bedürfnisse aus Vergleichen ableiten) und Schritt 9 (Kompetenz hinter den «sogenannten» Problemen).",
        },
        {
          text: "Sogenannte Rückfälle werden kompetenzorientiert als lösungsförderliche Lernprozesse und «Ehrenrunden» genutzt.",
          correct: true,
          reason:
            "Richtig (S. 35): Schritt 14 beschreibt wörtlich die kompetenzorientierte Nutzung von Rückfällen als Lernprozesse und Ehrenrunden.",
        },
        {
          text: "Um rasch in die Lösung zu kommen, sieht das Modell vor, Schilderungen des erlittenen Problem-Erlebens möglichst sofort zu unterbinden und keinen Raum dafür zu geben.",
          correct: false,
          reason:
            "Falsch (S. 34): Schritt 6 fordert im Gegenteil ausdrücklich: «Viel Raum geben für Schilderungen des erlittenen Problem-Erlebens».",
        },
      ],
      terms: ["hypnosystemischer Beratung", "Zuweisungsdynamik", "Ehrenrunden", "Ambivalenz Coaching", "Schmidt"],
    },
    {
      id: "ps12-rey2-q22",
      goalId: "rey2-4",
      unitId: "rey-kommunikation-kopplung",
      skriptNum: 6,
      pageStart: 32,
      pageLabel: "Rey Teil 2 · S. 32–35",
      type: "match",
      prompt:
        "Ordnen Sie jeden Mechanismus bzw. Beratungsschritt aus Teil 2 (S. 32–35) dem passenden Konzept zu.",
      pairs: [
        {
          left: "Erzeugen unterschiedlicher Reaktionsmöglichkeiten auf Irritationen aus der Umwelt",
          right: "Variation (Weick)",
        },
        {
          left: "Ausprobieren verschiedener Reaktionsmöglichkeiten nach Versuch und Irrtum",
          right: "Selektion (Weick)",
        },
        {
          left: "Stabilisierung eines bewährten Reaktionsmusters durch Wiederholung",
          right: "Retention (Weick)",
        },
        {
          left: "Erarbeiten von Sowohl-als-auch-Lösungen und dritten Wegen für eine optimale Ziel-Balance",
          right: "Ambivalenz-Coaching (Schmidt, Schritt 10)",
        },
        {
          left: "Umfunktionieren früherer Problemauslöser zur Aktivierung hilfreicher Lösungskompetenzen",
          right: "Nutzung von Kontextbedingungen & Auslösereizen (Schmidt, Schritt 12)",
        },
      ],
      options: [
        "Ambivalenz-Coaching (Schmidt, Schritt 10)",
        "Nutzung von Kontextbedingungen & Auslösereizen (Schmidt, Schritt 12)",
        "Retention (Weick)",
        "Selektion (Weick)",
        "Variation (Weick)",
      ],
      explanation:
        "Die drei evolutionären Mechanismen nach Carl Weick (S. 32) — Variation, Selektion, Retention — werden auf den Folien 34–35 durch Gunther Schmidts 15 Schritte hypnosystemischer Beratung (u. a. Ambivalenz-Coaching und Utilisation von Auslösereizen) in die Praxis übersetzt.",
      terms: ["Variation", "Selektion", "Retention", "Ambivalenz Coaching", "Auslösereizen"],
    },

    /* ========================================================================
     * REY 3.1 — Radikaler Konstruktivismus, Viabilität & Beobachtung 1./2. Ordnung
     * ======================================================================== */
    {
      id: "ps12-rey3-q01",
      goalId: "rey3-1",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 2,
      pageLabel: "Rey Teil 3 · S. 2",
      type: "single",
      prompt:
        "Was bedeutet der Begriff «Viabilität» im Radikalen Konstruktivismus nach Ernst von Glasersfeld (Rey Teil 3, S. 2)?",
      options: [
        "Die exakte, objektive Übereinstimmung einer inneren Vorstellung mit der äusseren Realität",
        "Die blosse Beliebigkeit von Illusionen und Fiktionen, die keinerlei Beschränkungen durch die Umwelt unterliegen",
        "Passung bzw. Funktionieren, solange eine Konstruktion nicht an Beschränkungen oder Hindernissen scheitert.",
        "Die mathematische Beweisbarkeit einer These durch einen unabhängigen, ausserhalb stehenden Beobachter",
        "Die vollständige Übernahme der Weltbeschreibung der Beratungsperson durch den Klienten",
      ],
      answer: 2,
      explanation:
        "Nach Ernst von Glasersfeld (S. 2) bedeutet Viabilität Passung bzw. Funktionieren: Etwas gilt als viabel, solange es nicht mit Beschränkungen oder Hindernissen in Konflikt gerät. Erkenntnisse sind dabei keine blossen Illusionen oder Fiktionen (Königswieser & Hillebrand), sondern aktive Konstruktionen, die für uns Sinn ergeben.",
      terms: ["Ernst von Glasersfeld", "Viabilität", "Passung", "Beschränkungen", "Illusionen"],
    },
    {
      id: "ps12-rey3-q02",
      goalId: "rey3-1",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 5,
      pageLabel: "Rey Teil 3 · S. 3–5",
      type: "single",
      prompt:
        "Wie fasst Heinz von Foerster (2008, Folie 5) den Kernanspruch dessen zusammen, was «Konstruktivismus» genannt wird?",
      options: [
        "Als dogmatisches Gegenmodell, das die Existenz einer physischen Umwelt grundsätzlich leugnet",
        "Als skeptische Haltung gegen die Selbstverständlichkeit des Realismus, die freieres Sprechen und andere Sichtweisen öffnet",
        "Als rein neurowissenschaftliche Messtheorie zur Bestimmung der Qualität äusserer Licht- und Schallreize",
        "Als Anleitung zur vollständigen Abschaffung von Beschreibungen und Sprache im Beratungsprozess",
        "Als Methode der Beobachtung 1. Ordnung, mit der beobachtende Eigenarten eliminiert werden sollen",
      ],
      answer: 1,
      explanation:
        "Folie 5 zitiert Heinz von Foerster (2008): Konstruktivismus sollte schlicht eine skeptische Haltung bleiben, die die Selbstverständlichkeit des Realismus in Zweifel zieht — damit man freier sprechen, auf andere Sichtweisen hinweisen und sich von vorgegebenen Urteilen und Denkweisen befreien kann.",
      terms: ["skeptische Haltung", "Realismus", "Heinz von Foerster", "Sichtweisen", "Urteilen"],
    },
    {
      id: "ps12-rey3-q03",
      goalId: "rey3-1",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 3,
      pageLabel: "Rey Teil 3 · S. 2–4",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zum Radikalen Konstruktivismus und zum «(Er)Rechnen von Realität» (Teil 3, S. 2–4):",
      statements: [
        {
          text: "Unser Gehirn registriert laut Folie 3 die Quantität eines Reizes aus der Umwelt, nicht aber unmittelbar seine Qualität.",
          correct: true,
          reason:
            "Richtig (S. 3): Genau dieser Grundsatz (Quantität statt Qualität) erklärt, weshalb Wahrnehmung eine interne Konstruktionsleistung ist.",
        },
        {
          text: "Nerven, die visuelle Reize verarbeiten, sind zu einem höheren Anteil intern miteinander vernetzt als nach aussen gerichtet.",
          correct: true,
          reason:
            "Richtig (S. 3): Folie 3 führt genau dieses neurobiologische Beispiel zur Stützung der internen Wirklichkeitskonstruktion an.",
        },
        {
          text: "Im Verständnis des Radikalen Konstruktivismus sind unsere Erkenntnisse über die Welt blosse Illusionen und Fiktionen ohne jeden Wirklichkeitsbezug.",
          correct: false,
          reason:
            "Falsch (S. 2): Königswieser & Hillebrand betonen ausdrücklich, dass unsere Konstruktionen NICHT «unwirklich» im Sinne von Illusionen und Fiktionen sind, sondern aktiv eine Wirklichkeit erzeugen, die für uns Sinn ergibt.",
        },
        {
          text: "Die Beobachtung 2. Ordnung klammert den Vorgang des Beobachtens aus, um das beobachtete Objekt als unmittelbare Ursache der Wahrnehmung zu beweisen.",
          correct: false,
          reason:
            "Falsch (S. 3): Beobachtung 1. Ordnung beobachtet einen Gegenstand; Beobachtung 2. Ordnung ist gerade die Beobachtung des Beobachtens.",
        },
      ],
      terms: ["Quantität", "Qualität", "intern vernetzt", "Beobachtung 2. Ordnung", "Errechnung"],
    },
    {
      id: "ps12-rey3-q04",
      goalId: "rey3-1",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 2,
      pageLabel: "Rey Teil 3 · S. 2–5",
      type: "kprim",
      prompt:
        "Prüfen Sie folgende Schlussfolgerungen aus Andrea Rey Teil 3 (S. 2–5) für die psychologische Beratungspraxis:",
      statements: [
        {
          text: "Im Radikalen Konstruktivismus gibt es keinen objektiven, unabhängigen Beobachter; Kommunikation wird deshalb als Sinnstiftungsprozess verstanden.",
          correct: true,
          reason:
            "Richtig (S. 2): Beide Aussagen stehen als zentrale Eckpunkte auf Folie 2.",
        },
        {
          text: "Die schrittweise Radikalisierung der Kognitionsformel auf Folie 4 führt von der «Errechnung einer Realität» über die «Errechnung von Beschreibungen» bis hin zu «Errechnungen von Errechnungen».",
          correct: true,
          reason:
            "Richtig (S. 4): Die vierstufige Kognitions-Kaskade auf Folie 4 verdeutlicht den rekursiven Charakter des Erkennens ohne direkten Zugriff auf eine objektive Aussenrealität.",
        },
        {
          text: "Wenn eine Klientin ein Erklärungsmodell besitzt, das in ihrem Alltag ohne Konflikt mit Hindernissen funktioniert, muss es dennoch durch das wissenschaftlich «wahrere» Modell der Beratungsperson ersetzt werden.",
          correct: false,
          reason:
            "Falsch (S. 2 & 5): Das Kriterium ist Viabilität (Passung/Funktionieren), nicht das Durchsetzen einer vermeintlich absoluten Wahrheit.",
        },
        {
          text: "Skeptischer Konstruktivismus nach Heinz von Foerster verhindert das Einnehmen eigener Standpunkte und zwingt zum völligen Schweigen.",
          correct: false,
          reason:
            "Falsch (S. 5): Von Foerster betont im Gegenteil, dass diese skeptische Haltung ein freieres Sprechen und das Aufmerksammachen auf andere Sichtweisen ermöglicht.",
        },
      ],
      terms: ["Sinnstiftungsprozess", "KOGNITION", "Errechnung", "Viabilität", "skeptische Haltung"],
    },
    {
      id: "ps12-rey3-q05",
      goalId: "rey3-1",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 2,
      pageLabel: "Rey Teil 3 · S. 2–5",
      type: "match",
      prompt:
        "Ordnen Sie jedes Konzept aus dem Einstieg von Rey Teil 3 (S. 2–5) seiner präzisen Bedeutung zu.",
      pairs: [
        {
          left: "Gangbarkeit einer Konstruktion, solange sie nicht an Beschränkungen oder Hindernissen scheitert",
          right: "Viabilität (Ernst von Glasersfeld)",
        },
        {
          left: "Unmittelbare Ausrichtung auf einen Gegenstand, ohne den eigenen Erkenntnisvorgang mitzureflektieren",
          right: "Beobachtung 1. Ordnung",
        },
        {
          left: "Reflexiver Blick darauf, wie und mit welchen Unterscheidungen beobachtet wird",
          right: "Beobachtung 2. Ordnung",
        },
        {
          left: "Skeptische Haltung, die die Selbstverständlichkeit des Realismus hinterfragt und andere Sichtweisen öffnet",
          right: "Konstruktivismus nach Heinz von Foerster",
        },
      ],
      options: [
        "Beobachtung 1. Ordnung",
        "Beobachtung 2. Ordnung",
        "Konstruktivismus nach Heinz von Foerster",
        "Viabilität (Ernst von Glasersfeld)",
      ],
      explanation:
        "Die vier Konzepte der Folien 2–5 bilden das erkenntnistheoretische Fundament von Teil 3: Viabilität, Beobachtung 1. vs. 2. Ordnung und Konstruktivismus als skeptische Haltung.",
      terms: ["Viabilität", "Beobachtung 1. Ordnung", "Beobachtung 2. Ordnung", "Heinz von Foerster"],
    },

    /* ========================================================================
     * REY 3.2 — Operationale Schliessung, Perturbation, Wahrgebung & Landkarte
     * ======================================================================== */
    {
      id: "ps12-rey3-q06",
      goalId: "rey3-2",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 6,
      pageLabel: "Rey Teil 3 · S. 6–7",
      type: "single",
      prompt:
        "Was besagt das Zusammenspiel von «operationaler Schliessung» und «Strukturdeterminiertheit» bei autopoietischen Systemen (Teil 3, S. 6–7)?",
      options: [
        "Das Nervensystem kodiert unmittelbar die objektive Natur jeder Reizursache und reagiert entsprechend direkt instruiert.",
        "Nervenzellen kodieren nur Intensität, nicht die Ursache; Umweltreize wirken bloss als Perturbationen auf interne Strukturen.",
        "Weil autopoietische Systeme operational geschlossen sind, können Umweltgeschehnisse keinerlei interne Umstrukturierung mehr auslösen.",
        "Strukturdeterminiertheit bedeutet, dass destruktive Eingriffe aus der Umwelt unmöglich sind, instruktive Steuerung hingegen zuverlässig gelingt.",
        "Autonomie eines Systems entsteht erst dann, wenn sämtliche Umweltkontakte abgebrochen werden.",
      ],
      answer: 1,
      explanation:
        "Folien 6–7 zeigen: Nervenzellen kodieren nach von Foerster nur die Intensität («so-und-soviel an dieser Stelle»), nicht das «Was» der Ursache. Autopoietische Systeme sind selbstbezogen und innengesteuert (Autonomie); Umweltgeschehnisse sind nur Auslöser (Perturbationen/Irritationen). Interne Umstrukturierung in Interaktion ist möglich, doch gilt das Paradox: Zerstörung ist möglich, instruktive Steuerung nicht.",
      terms: ["Operationale Schliessung", "Strukturdeterminiertheit", "Intensität", "Perturbationen", "Instruktion"],
    },
    {
      id: "ps12-rey3-q07",
      goalId: "rey3-2",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 11,
      pageLabel: "Rey Teil 3 · S. 11",
      type: "single",
      prompt:
        "Welche konkrete Gefahr entsteht laut Alfred Korzybskis Grundsatz «The map is not the territory» (Teil 3, S. 11), wenn Landkarte und Landschaft verwechselt werden?",
      options: [
        "Dass keine sprachlichen Begriffe mehr gebildet werden können, um komplexe Systeme zu beschreiben",
        "Dass die Landkarte zu stark vereinfacht wird und dadurch für die Navigation unbrauchbar bleibt",
        "Dass man das über ein Phänomen Gesagte mit diesem selbst verwechselt und auf Eigenarten des Beobachters reagiert",
        "Dass Klient:innen keine eigenen Konstruktionen mehr entwickeln können und objektivistische Daten bevorzugen",
        "Dass ein Zeichensystem (z. B. eine Speisekarte) seine grammatikalische Struktur verliert",
      ],
      answer: 2,
      explanation:
        "Folie 11 (nach Alfred Korzybski, 1933) warnt vor der Verwechslung von Zeichensystem (Landkarte/Speisekarte) und Bezeichnetem (Land/Speise): Wird nicht unterschieden, was über ein Phänomen gesagt wird und was das Phänomen selbst ist, droht die Gefahr, auf Eigenarten des Beobachters statt auf Merkmale des Sachverhalts zu reagieren.",
      terms: ["Korzybski", "map is not the territory", "Speisekarte", "Eigenarten des Beobachters"],
    },
    {
      id: "ps12-rey3-q08",
      goalId: "rey3-2",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 7,
      pageLabel: "Rey Teil 3 · S. 6–7",
      type: "kprim",
      prompt:
        "Prüfen Sie folgende Aussagen zu operationaler Schliessung und Strukturdeterminiertheit (Teil 3, S. 6–7):",
      statements: [
        {
          text: "Das Gehirn hat laut Folie 6 keinen direkten Zugang zur Aussenwelt und braucht diesen auch nicht; neuronale und motorische Korrelationen fungieren als Repräsentationen.",
          correct: true,
          reason:
            "Richtig (S. 6): Genau dies hält das Zitat nach Simon (2013, S. 49) zur operationalen Schliessung fest.",
        },
        {
          text: "Strukturdeterminiertheit schliesst Veränderung nicht aus: Interne Umstrukturierung in Interaktion mit der Umwelt bleibt möglich.",
          correct: true,
          reason:
            "Richtig (S. 7): Folie 7 betont ausdrücklich, dass Veränderung als interne Umstrukturierung in Interaktion mit der Umwelt möglich ist.",
        },
        {
          text: "Das Paradox autopoietischer Systeme besteht darin, dass destruktive Interaktion (Zerstörung) von aussen möglich ist, instruktive Steuerung hingegen nicht.",
          correct: true,
          reason:
            "Richtig (S. 7): Wörtlich auf Folie 7: «Paradox: Zerstörung ist möglich (destruktive Interaktion), Steuerung nicht (Instruktion)».",
        },
        {
          text: "Perturbationen aus der Umwelt legen eindeutig fest, mit welchem spezifischen Verhalten ein autopoietisches System antwortet.",
          correct: false,
          reason:
            "Falsch (S. 7): Umweltgeschehnisse sind lediglich Auslöser für innengesteuerte Verhaltensweisen — sie können die Reaktion des Systems gerade nicht determinieren.",
        },
      ],
      terms: ["Operationale Schliessung", "Korrelationen", "Strukturdeterminiertheit", "Perturbationen", "destruktive Interaktion"],
    },
    {
      id: "ps12-rey3-q09",
      goalId: "rey3-2",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 9,
      pageLabel: "Rey Teil 3 · S. 8–10 & 14",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zum Thema «Wahrnehmung = Wahrgebung» und zum Umgang mit Restriktionen (Teil 3, S. 8–10 & 14):",
      statements: [
        {
          text: "Mit dem Zitat von Marie von Ebner-Eschenbach («Nicht was wir erleben, sondern wie wir erleben, was wir erleben, macht unser Leben aus») wird der aktive Konstruktionscharakter der Wahrgebung betont.",
          correct: true,
          reason:
            "Richtig (S. 9): Genau dieses Zitat steht unter der Überschrift «Wahrnehmung = Wahrgebung».",
        },
        {
          text: "Karl Valentins Satz («Ich freue mich wenn’s regnet. Weil wenn ich mich nicht freue, regnet’s auch.») illustriert, dass wir den Umgang mit gegebenen Restriktionen selbst konstruieren.",
          correct: true,
          reason:
            "Richtig (S. 10): Die eigene Haltung gestaltet die Qualität unserer Wahrnehmung der Welt und die Wirkung, die die Welt auf uns hat.",
        },
        {
          text: "Gerhard Richters Zitat auf Folie 14 weist darauf hin, dass für uns unmittelbar die Dinge an sich sichtbar sind — völlig unabhängig vom reflektierten Schein.",
          correct: false,
          reason:
            "Falsch (S. 14): Richter schreibt genau umgekehrt, dass alles für uns sichtbar ist, «weil wir den Schein, den es reflektiert, wahrnehmen, nichts anderes ist sichtbar».",
        },
        {
          text: "«Den Umgang mit Restriktionen selbst konstruieren» bedeutet, dass äussere Begrenzungen wie Regen allein durch positive Haltung verschwinden.",
          correct: false,
          reason:
            "Falsch (S. 10): Der Regen bleibt als Restriktion bestehen («regnet’s auch») — selbst konstruiert wird die eigene Betrachtungsweise und damit die Wirkung auf uns.",
        },
      ],
      terms: ["Wahrgebung", "Ebner-Eschenbach", "Karl Valentin", "Restriktionen", "Gerhard Richter"],
    },
    {
      id: "ps12-rey3-q10",
      goalId: "rey3-2",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 6,
      pageLabel: "Rey Teil 3 · S. 6–11",
      type: "match",
      prompt:
        "Ordnen Sie jede Formulierung aus Rey Teil 3 (S. 6–11) dem exakt passenden Fachbegriff bzw. Prinzip zu.",
      pairs: [
        {
          left: "Nervenzellen kodieren nur «so-und-soviel an dieser Stelle», nicht das «Was» der äusseren Ursache",
          right: "Operationale Schliessung",
        },
        {
          left: "Umweltgeschehnisse dienen nur als Auslöser; Reaktionen folgen ausschliesslich internen Strukturen",
          right: "Strukturdeterminiertheit",
        },
        {
          left: "Anstösse aus der Umwelt, die ein System anregen können, ohne es instruktiv zu steuern",
          right: "Perturbationen / Verstörungen",
        },
        {
          left: "Warnung davor, Merkmale der Beschreibung (Speisekarte) mit dem Bezeichneten (Speise) gleichzusetzen",
          right: "«The map is not the territory» (Korzybski)",
        },
        {
          left: "Die eigene Betrachtungsweise bestimmt die Wirkung von Ereignissen auf uns",
          right: "Wahrnehmung = Wahrgebung",
        },
      ],
      options: [
        "Operationale Schliessung",
        "Perturbationen / Verstörungen",
        "Strukturdeterminiertheit",
        "Wahrnehmung = Wahrgebung",
        "«The map is not the territory» (Korzybski)",
      ],
      explanation:
        "Diese fünf Konzepte bilden das Herzstück von Rey 3.2 (S. 6–11): Operationale Schliessung, Strukturdeterminiertheit, Perturbation, Wahrgebung und Korzybskis Landkarten-Prinzip.",
      terms: ["Operationale Schliessung", "Strukturdeterminiertheit", "Perturbationen", "Wahrgebung", "Korzybski"],
    },

    /* ========================================================================
     * REY 3.3 — Triviale vs. nicht-triviale Maschinen & systemisches Menschenbild
     * ======================================================================== */
    {
      id: "ps12-rey3-q11",
      goalId: "rey3-3",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 20,
      pageLabel: "Rey Teil 3 · S. 17–20",
      type: "single",
      prompt:
        "Welche Merkmalskombination kennzeichnet eine «nicht-triviale Maschine» nach Heinz von Foerster und Fritz B. Simon (Teil 3, S. 17–20) eindeutig im Gegensatz zu einer trivialen Maschine?",
      options: [
        "Sie liefert bei identischem Input zuverlässig denselben Output, ist geschichtsunabhängig und analytisch bestimmbar.",
        "Ihre internen Zustände ändern sich fortlaufend; sie ist vergangenheitsabhängig, analytisch unbestimmbar und nicht linear steuerbar.",
        "Sie reagiert völlig zufällig ohne jeden Einfluss ihrer eigenen Vergangenheit und lässt sich deshalb von einer Aussenperspektive leicht korrigieren.",
        "Sie gilt zwar für einzelne Menschen, nicht jedoch für Organisationen, Unternehmen oder Staaten, da diese nach klaren Input-Output-Regeln funktionieren.",
        "Sie ist synthetisch unbestimmt, aber durch vollständige Beobachtung aller Inputs zuverlässig vorhersagbar.",
      ],
      answer: 1,
      explanation:
        "Triviale Maschinen sind geschichtsunabhängig, vorhersagbar und durch eine feste Input-Output-Relation bestimmt. Nicht-triviale Systeme — Menschen ebenso wie Paare, Familien, Organisationen, Unternehmen und Staaten (S. 20) — sind vergangenheitsabhängig, analytisch unbestimmbar und nicht durch geradlinige Ursache-Wirkungs-Beziehungen steuerbar.",
      terms: ["nichttriviale", "vergangenheitsabhängig", "analytisch unbestimmbar", "Input-Output", "Simon"],
    },
    {
      id: "ps12-rey3-q12",
      goalId: "rey3-3",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 21,
      pageLabel: "Rey Teil 3 · S. 21",
      type: "single",
      prompt:
        "Welche Aussage entspricht den «Grundannahmen im systemischen Denkmodell» nach Königswieser & Hildebrand (Folie 21) zu sozialen Systemen?",
      options: [
        "Soziale Systeme verändern sich ausschliesslich dann, wenn ausreichender Druck und Not von aussen auf sie einwirken.",
        "Sie reproduzieren sich über Kommunikation, bilden stabilisierende Welt-/Leitbilder und lernen auch proaktiv-kreativ.",
        "Sobald ein soziales System ein stabiles Leitbild ausgebildet hat, endet seine permanente Selbstveränderung.",
        "Leitbilder werden von der Umwelt von aussen in das soziale System projiziert, um dessen Eigenleben zu unterbinden.",
        "Weil soziale Systeme wie triviale Maschinen arbeiten, lassen sie sich durch eindeutige Leitbilder direkt von aussen steuern.",
      ],
      answer: 1,
      explanation:
        "Folie 21 (Königswieser & Hildebrand 2015) fasst vier Grundannahmen zusammen: Soziale Systeme sind keine trivialen Maschinen (autonomes Eigenleben), reproduzieren sich permanent über Kommunikation, verdichten ihr Ordnungsgefüge in Weltbildern/Leitbildern (Sicherheit & Stabilität) und lernen nicht nur aus Not/Druck von aussen, sondern auch proaktiv-kreativ.",
      terms: ["Grundannahmen", "Ordnungsgefüge", "Leitbilder", "proaktiv", "Königswieser"],
    },
    {
      id: "ps12-rey3-q13",
      goalId: "rey3-3",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 16,
      pageLabel: "Rey Teil 3 · S. 16 & 22",
      type: "single",
      prompt:
        "Welches Menschenbild verbinden Martin Buber (S. 16) und das «Systemische Menschenbild» mit Heinz von Foerster (S. 22) am Abschluss von Teil 3?",
      options: [
        "Der Mensch ist ein isoliertes, ausschliesslich autonomes Individuum, das erst durch das Lösen von Beziehungen zu seinem Sinn findet.",
        "Der Mensch ist vollständig durch seine Vergangenheit festgelegt und kann sich nicht mehr neu entscheiden.",
        "Er ist autonom, komplex, dialogisch auf Beziehung angewiesen, findet seinen Sinn selbst und kann sich stets neu entscheiden.",
        "Der Mensch wird primär als reagierender Organismus verstanden, dessen Wesen sich ohne Gegenüber vollständig aus seiner Einzelbiologie ergibt.",
        "Das systemische Menschenbild betont zwar Beziehungsabhängigkeit, lehnt jedoch Autonomie und eigene Sinnfindung ab.",
      ],
      answer: 2,
      explanation:
        "Folie 16 (Buber) beschreibt den Menschen in seiner Dialogik, Beziehungsmöglichkeit und Beziehungsfülle («gegenseitig präsentes Zu-zweien-Sein»). Folie 22 benennt die vier Säulen des systemischen Menschenbilds: autonom, komplex, auf Beziehung angewiesen und an ihr interessiert, sucht und findet seinen Sinn selbst — gekrönt von von Foersters Satz: «In jedem Augenblick kann ich entscheiden, wer ich bin.»",
      terms: ["Martin Buber", "Dialogik", "Systemisches Menschenbild", "autonom", "entscheiden, wer ich bin"],
    },
    {
      id: "ps12-rey3-q14",
      goalId: "rey3-3",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 20,
      pageLabel: "Rey Teil 3 · S. 15–20",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu trivialen und nicht-trivialen Maschinen nach Heinz von Foerster und Fritz B. Simon:",
      statements: [
        {
          text: "Die Welt ist nach Simon (2009) ein nicht-triviales System, gegenüber dem wir keine Aussenperspektive gewinnen und keine eindeutigen Input-Output-Relationen registrieren können.",
          correct: true,
          reason:
            "Richtig (Teil 3 S. 20 & HvF-PDF S. 4): Genau dieses Zitat aus Simon (2009, S. 39) bildet die Kerndefinition auf der Folie.",
        },
        {
          text: "Nicht nur einzelne Menschen, sondern auch Paarbeziehungen, Familien, Organisationen, Unternehmen und Staaten sind nicht-triviale Systeme.",
          correct: true,
          reason:
            "Richtig (Teil 3 S. 20 & HvF-PDF S. 4): Alle fünf genannten sozialen Subsysteme werden wörtlich als nicht-triviale Systeme aufgeführt.",
        },
        {
          text: "In der psychologischen Praxis folgt aus dem Konzept nicht-trivialer Maschinen, dass identische Interventionen bei derselben Person zu verschiedenen Zeitpunkten unterschiedlich wirken können.",
          correct: true,
          reason:
            "Richtig (Teil 3 S. 17–20): Da nicht-triviale Systeme vergangenheitsabhängig sind und ihren internen Zustand fortlaufend verändern, erzeugt derselbe Input nicht garantiert denselben Output.",
        },
        {
          text: "Eine triviale Maschine verändert durch jede ausgeführte Operation ihre eigene Übergangsregel und wird dadurch unvorhersagbar.",
          correct: false,
          reason:
            "Falsch (Teil 3 S. 17–19): Genau diese Zustands- und Regelveränderung kennzeichnet die NICHT-triviale Maschine; die triviale Maschine bleibt geschichtsunabhängig und vorhersagbar.",
        },
      ],
      terms: ["nichttriviales System", "Aussenperspektive", "Paarbeziehungen", "vergangenheitsabhängig", "Heinz von Foerster"],
    },
    {
      id: "ps12-rey3-q15",
      goalId: "rey3-3",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 21,
      pageLabel: "Rey Teil 3 · S. 16 & 21–22",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zu Martin Buber, den systemischen Grundannahmen und dem systemischen Menschenbild (Teil 3, S. 16 & 21–22):",
      statements: [
        {
          text: "Martin Buber versteht den Menschen als dynamische Zweiheit, in der sich das Menschsein im wechselseitigen, dialogischen «Zu-zweien-Sein» verwirklicht und erkennt.",
          correct: true,
          reason:
            "Richtig (S. 16): Buber beschreibt Gebendes/Empfangendes, Nachforschen/Erwidern als einander ergänzende Dialogik.",
        },
        {
          text: "Soziale Systeme projizieren ihr verdichtetes Ordnungsgefüge (Weltbilder) als Leitbilder aus der Innensicht in die Umwelt und geben sich damit Sicherheit und Stabilität.",
          correct: true,
          reason:
            "Richtig (S. 21): Genau diese Funktion von Welt- und Leitbildern beschreibt Folie 21 nach Königswieser & Hildebrand.",
        },
        {
          text: "Nach dem systemischen Menschenbild auf Folie 22 sucht und findet der Mensch seinen Sinn selbst.",
          correct: true,
          reason:
            "Richtig (S. 22): Das ist explizit der vierte Punkt des systemischen Menschenbilds auf Folie 22.",
        },
        {
          text: "Weil soziale Systeme nicht direkt beeinflussbar sind, bleiben sie starr in ihrem einmal gebildeten Ordnungsgefüge gefangen.",
          correct: false,
          reason:
            "Falsch (S. 21): Im Gegenteil sind soziale Systeme in permanenter Veränderung begriffen und schaffen über Kommunikation immer neue Ordnungsgefüge.",
        },
      ],
      terms: ["Martin Buber", "Zu-zweien-Sein", "Ordnungsgefüge", "Sinn selbst", "permanenter Veränderung"],
    },
    {
      id: "ps12-rey3-q16",
      goalId: "rey3-3",
      unitId: "rey-konstruktivismus",
      skriptNum: 7,
      pageStart: 16,
      pageLabel: "Rey Teil 3 · S. 16–22",
      type: "match",
      prompt:
        "Ordnen Sie jede Aussage bzw. jedes Zitat aus dem Abschluss von Teil 3 der passenden theoretischen Quelle bzw. Kategorie zu.",
      pairs: [
        {
          left: "«Betrachte den Menschen mit dem Menschen, und du siehst jeweils die dynamische Zweiheit … in dessen Dialogik …»",
          right: "Martin Buber (Das Problem des Menschen)",
        },
        {
          left: "«Paarbeziehungen, Familien, Organisationen, Unternehmen, Staaten sind analytisch unbestimmbar, vergangenheitsabhängig …»",
          right: "Fritz B. Simon (Nicht-triviale soziale Systeme)",
        },
        {
          left: "«In jedem Augenblick kann ich entscheiden, wer ich bin.»",
          right: "Heinz von Foerster (Systemisches Menschenbild)",
        },
        {
          left: "Soziale Systeme lernen nicht nur aus Not und Druck von aussen, sondern auch proaktiv-kreativ.",
          right: "Königswieser & Hildebrand (Grundannahmen)",
        },
      ],
      options: [
        "Fritz B. Simon (Nicht-triviale soziale Systeme)",
        "Heinz von Foerster (Systemisches Menschenbild)",
        "Königswieser & Hildebrand (Grundannahmen)",
        "Martin Buber (Das Problem des Menschen)",
      ],
      explanation:
        "Die Folien 16–22 führen diese vier Stimmen zu einem kohärenten Abschluss zusammen: Bubers Dialogik, Simons Charakterisierung nicht-trivialer Systeme, Königswieser & Hildebrands Grundannahmen sozialer Systeme und von Foersters Ethik der Selbstbestimmung.",
      terms: ["Martin Buber", "Fritz B. Simon", "Heinz von Foerster", "Königswieser"],
    },
  ];
})();
