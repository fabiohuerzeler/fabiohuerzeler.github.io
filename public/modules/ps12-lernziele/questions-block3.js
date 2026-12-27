/* ============================================================================
 * PS1-2 Lernziele — Fragenblock 3: Dr. Matthias Hartmann-Riemer Teil 3 & Teil 4
 * 62 prüfungsnahe Aufgaben über 11 offizielle Lernziele (HR 3.1–3.6 & HR 4.1–4.5)
 * Grundlage: __Teil3_PS1_2_SystemischeTherapie_HS26.pdf (38 PDF-Seiten)
 *          & __Teil4_PS1_2_SystemischeTherapie_HS26.pdf (34 PDF-Seiten)
 * ============================================================================ */
(function () {
  window.PS12_LZ_QUESTIONS_B3 = [
    /* =========================================================================
     * HR 3.1: Joining & Allparteilichkeit im Erstgespräch (6)
     * ========================================================================= */
    {
      id: "ps12-hr3-q01",
      goalId: "hr3-1",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 6,
      pageLabel: "HR Teil 3 · S. 6",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Verhaltensweise zu Beginn eines Familiengesprächs dem passenden Baustein des Joinings (nach Minuchin, S. 6) zu.",
      pairs: [
        {
          left: "Die Therapeutin erkundigt sich locker nach der Anreise und spricht den jugendlichen Sohn neugierig auf sein Skateboard an.",
          right: "Einstiegsfragen & Bezugnahme auf Mitgebrachtes",
        },
        {
          left: "Der Therapeut gleicht Sprechtempo, Wortwahl und Körperhaltung behutsam an den Stil der Familie an.",
          right: "Pacing",
        },
        {
          left: "Die Therapeutin knüpft wertschätzend an die familiäre Bedeutung von Zusammenhalt und Verlässlichkeit an, soweit dies ethisch vertretbar ist.",
          right: "Anschluss an Werte und Überzeugungen",
        },
        {
          left: "Zu Beginn lässt der Therapeut zunächst die dominierende Mutter das Wort ergreifen, statt die bestehende Rangordnung sofort infrage zu stellen.",
          right: "Respektieren offensichtlicher Hierarchien und Bündnisse",
        },
        {
          left: "Im weiteren Verlauf wechselt die Therapeutin flexibel zwischen validierend-fragendem Verstehen und aktiv strukturierender Führung.",
          right: "Pendeln zwischen In-Position (Kyb II) und Up-Position (Kyb I)",
        },
      ],
      options: [
        "Einstiegsfragen & Bezugnahme auf Mitgebrachtes",
        "Pacing",
        "Anschluss an Werte und Überzeugungen",
        "Respektieren offensichtlicher Hierarchien und Bündnisse",
        "Pendeln zwischen In-Position (Kyb II) und Up-Position (Kyb I)",
      ],
      explanation:
        "Folie S. 6 beschreibt Joining nach Minuchin über genau diese Elemente: alltagsnahe Einstiegsfragen (z. B. Anreise, Skateboard), Pacing, ethisch vertretbarer Anschluss an Werte/Überzeugungen, anfängliches Respektieren bestehender Hierarchien/Bündnisse sowie das flexible Pendeln zwischen In-Position (Kyb II: validierend, fragend) und Up-Position (Kyb I: strukturierend, Expertenstatus).",
      searchTerms: ["Joining", "Pacing", "In-Position", "Up-Position", "Hierarchien"],
    },
    {
      id: "ps12-hr3-q02",
      goalId: "hr3-1",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 8,
      pageLabel: "HR Teil 3 · S. 8",
      type: "match",
      prompt:
        "Ordnen Sie jedes Vorgehen im Erstgespräch der passenden der 4 idealtypischen Phasen (abgeändert nach Bruchhaus Steinert, 2018, S. 8) zu.",
      pairs: [
        {
          left: "Beziehungsaufbau zu allen Beteiligten, Orientierung über den strukturellen Rahmen, Transparenz über Vorabinformationen sowie Angst- und Spannungsabbau.",
          right: "1. Einleitungsphase",
        },
        {
          left: "Erfassen von aktuellem Anlass, Auftrags- und Problemkontext, bisherigen Lösungsversuchen, Ressourcen und Zielen aller Teilnehmenden.",
          right: "2. Explorationsphase",
        },
        {
          left: "Wertschätzende Zusammenfassung, positive Konnotation des Engagements aller Beteiligten und Einholen von Feedback zum Modellvorschlag («Pitching»).",
          right: "3. Konklusionsphase",
        },
        {
          left: "Feedback zum Gespräch einholen, offene Themen klären, konkretes Vorgehen verbindlich vereinbaren und Verabschiedung.",
          right: "4. Abschlussphase",
        },
      ],
      options: [
        "1. Einleitungsphase",
        "2. Explorationsphase",
        "3. Konklusionsphase",
        "4. Abschlussphase",
      ],
      explanation:
        "Folie S. 8 gliedert das systemische Erstgespräch in vier Phasen: Einleitungsphase (Joining, Rahmen, Transparenz), Explorationsphase (Anlass, Kontext, Lösungsversuche, Ressourcen, Ziele), Konklusionsphase (wertschätzende Zusammenfassung, positive Konnotation, Modellvorschlag/«Pitching») und Abschlussphase (Feedback, Verbindlichkeit, konkretes Vorgehen).",
      searchTerms: ["Phasenverlauf", "Einleitungsphase", "Explorationsphase", "Konklusionsphase", "pitching"],
    },
    {
      id: "ps12-hr3-q03",
      goalId: "hr3-1",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 9,
      pageLabel: "HR Teil 3 · S. 6–9",
      type: "single",
      prompt:
        "Im Fallbeispiel «Gamen anstatt Schule» (S. 9) eröffnet der Vater das Erstgespräch mit: «Lukas muss kapieren, dass er sich gerade seine ganze Zukunft verbaut.» Der 15-jährige Lukas zieht die Kapuze tief ins Gesicht und murmelt: «Ich habe kein Problem, die beiden übertreiben komplett.» Welche Reaktion setzt Allparteilichkeit und Joining am stimmigsten um?",
      options: [
        "Die Therapeutin bestätigt dem Vater sofort, dass nächtliches Gamen schädlich ist, und vereinbart mit ihm ein striktes Bildschirmverbot für Lukas.",
        "Die Therapeutin nimmt Lukas vor seinen Eltern in Schutz und erklärt dem Vater, dass dessen strenger Ton das eigentliche Problem sei.",
        "Sie würdigt sowohl die Sorge der Eltern als auch Lukas’ Erscheinen und lädt alle Perspektiven gleichwertig ein.",
        "Die Therapeutin schickt die Eltern sofort aus dem Raum, um im Einzelgespräch herauszufinden, wer objektiv recht hat.",
        "Die Therapeutin ignoriert Lukas’ Kommentar vollständig, um die elterliche Autorität dauerhaft zu stärken.",
      ],
      answer: 2,
      explanation:
        "Allparteilichkeit im Joining (S. 6–9) bedeutet, zu ALLEN Familienmitgliedern eine positive, wertschätzende Beziehung aufzubauen — weder einseitig Partei für die Eltern noch gegen sie zu ergreifen, sondern das Engagement/die Sorge der Eltern ebenso zu würdigen wie die Sichtweise und das Erscheinen des Jugendlichen.",
      searchTerms: ["Allparteilichkeit", "Joining", "Gamen anstatt Schule", "Erstgespräch"],
    },
    {
      id: "ps12-hr3-q04",
      goalId: "hr3-1",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 10,
      pageLabel: "HR Teil 3 · S. 10",
      type: "single",
      prompt:
        "Welche doppelte Rolle spielt die Sitzordnung im systemischen Erstgespräch gemäss Folie S. 10?",
      options: [
        "Sie ist ausschliesslich eine organisatorische Nebensache ohne therapeutischen Wert.",
        "Sie wird grundsätzlich vorab fest von der Therapeutin vorgegeben, damit sich Familien nicht frei setzen können.",
        "Sie liefert «diagnostische» Information über Dynamiken, und die Therapeutin darf bei Bedarf aktiv eingreifen.",
        "Sie darf aus Gründen der Neutralität unter keinen Umständen durch die Therapeutin verändert werden.",
        "Sie dient ausschliesslich dazu, in der Abschlussphase den Vertrag zu unterschreiben.",
      ],
      answer: 2,
      explanation:
        "Folie S. 10 fasst die doppelte Funktion prägnant zusammen («Sitzordnung als Information oder Intervention»): (1) Die frei gewählte Sitzordnung liefert diagnostische Hinweise auf Nähe, Bündnisse und Dynamiken; (2) die Therapeutin kann auch aktiv eingreifen, um eine therapeutisch sinnvolle Arbeitsgrundlage zu schaffen.",
      searchTerms: ["Sitzordnung", "Information", "Intervention", "Beziehungsdynamiken"],
    },
    {
      id: "ps12-hr3-q05",
      goalId: "hr3-1",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 6,
      pageLabel: "HR Teil 3 · S. 6–8",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zu Joining, Transparenz und Phasen des Erstgesprächs.",
      statements: [
        {
          text: "Im Joining gilt die Regel, dass der Anschluss an Werte und Überzeugungen der Familie nur so weit erfolgt, wie dies ethisch und persönlich vertretbar ist.",
          correct: true,
          reason:
            "Richtig (S. 6): Die Folie formuliert diese klare ethische Grenze ausdrücklich in Klammern.",
        },
        {
          text: "In der Einleitungsphase gehört Transparenz über Vorabinformationen (z. B. aus einem telefonischen Vorgespräch oder einer Zuweisung) ausdrücklich dazu.",
          correct: true,
          reason:
            "Richtig (S. 8): Transparenz über Vorabinformation verhindert Misstrauen und heimliche Koalitionen.",
        },
        {
          text: "In der Konklusionsphase wird das Engagement aller Beteiligten positiv konnotiert und Interesse für die gemeinsame Therapie geweckt («Pitching»).",
          correct: true,
          reason:
            "Richtig (S. 8): Genau diese Ziele sind für die Konklusionsphase aufgeführt.",
        },
        {
          text: "Während des gesamten Erstgesprächs muss die Therapeutin starr in der In-Position verbleiben und darf niemals strukturierend in die Up-Position wechseln.",
          correct: false,
          reason:
            "Falsch (S. 6): Die Therapeutin pendelt bewusst und flexibel zwischen In-Position (Kyb II: validierend, fragend) und Up-Position (Kyb I: strukturierend, Expertenstatus).",
        },
      ],
      explanation:
        "Ein gelungenes systemisches Erstgespräch (S. 6–8) verbindet ethisch reflektiertes Joining, Transparenz über Vorabinformationen, flexibles Pendeln zwischen In- und Up-Position sowie einen klaren vierphasigen Aufbau bis zur verbindlichen Abschlussphase.",
      searchTerms: ["Joining", "Transparenz", "Vorabinformation", "Konklusionsphase"],
    },
    {
      id: "ps12-hr3-q06",
      goalId: "hr3-1",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 6,
      pageLabel: "HR Teil 3 · S. 6–7",
      type: "single",
      prompt:
        "Weshalb empfiehlt die Vorlesung (S. 6), offensichtliche Hierarchien und Bündnisse im Familiensystem zu Beginn des Erstgesprächs zunächst zu respektieren (z. B. das «Familienoberhaupt» zuerst sprechen zu lassen)?",
      options: [
        "Weil bestehende Machtstrukturen in der Systemischen Therapie grundsätzlich unverändert bleiben sollen.",
        "Weil anfängliches Anschliessen den Kontakt erleichtert und Abwehr vermeidet, bevor flexibel interveniert wird.",
        "Weil im Erstgespräch ausschliesslich die Person mit dem höchsten Status befragt werden darf.",
        "Weil Kinder und Jugendliche im systemischen Erstgespräch erst ab der dritten Sitzung einbezogen werden.",
        "Weil dies die einzige Möglichkeit ist, dauerhaft in der Up-Position (Kybernetik I) zu bleiben.",
      ],
      answer: 1,
      explanation:
        "Das anfängliche Respektieren offensichtlicher Hierarchien und Bündnisse ist Teil des Joinings (S. 6): Nur wer tragfähigen Anschluss ans System findet, kann im weiteren Prozess glaubwürdig alle Perspektiven einholen und flexibel zwischen In- und Up-Position pendeln.",
      searchTerms: ["Joining", "Hierarchien", "Bündnisse", "Familienoberhaupt"],
    },

    /* =========================================================================
     * HR 3.2: Auftrags- & Zielklärung sowie die 4 A's (6)
     * ========================================================================= */
    {
      id: "ps12-hr3-q07",
      goalId: "hr3-2",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 13,
      pageLabel: "HR Teil 3 · S. 13",
      type: "match",
      prompt:
        "Ordnen Sie jedes Beispiel aus dem Therapiebeginn exakt dem passenden der «4 A’s der Auftragsklärung» nach von Schlippe & Schweitzer (S. 13) zu.",
      pairs: [
        {
          left: "Nach einem heftigen Streit gestern Abend und einer schriftlichen Empfehlung der Kinderärztin meldet sich die Familie genau jetzt an.",
          right: "1. Anlass",
        },
        {
          left: "«Eigentlich wünsche ich mir vor allem wieder eine vertrauensvollere, ruhigere Beziehung zu meinem Sohn.»",
          right: "2. Anliegen",
        },
        {
          left: "«Wir möchten, dass Sie unsere Gespräche moderieren und uns konkrete Impulse geben, wie wir aus Eskalationen aussteigen können.»",
          right: "3. Auftrag",
        },
        {
          left: "Gemeinsam werden zunächst sechs Sitzungen à 60 Minuten im Zweiwochenrhythmus mit beiden Eltern und dem Sohn verbindlich vereinbart.",
          right: "4. Abmachung (Kontrakt)",
        },
      ],
      options: [
        "1. Anlass",
        "2. Anliegen",
        "3. Auftrag",
        "4. Abmachung (Kontrakt)",
      ],
      explanation:
        "Folie S. 13 unterscheidet die 4 A’s nach von Schlippe & Schweitzer klar: (1) Anlass = aktueller Auslöser/Grund, (2) Anliegen = eigentliches Ziel / gewünschte Veränderung der Klient:in, (3) Auftrag = konkrete Erwartung & Rolle an die beratende Person, (4) Abmachung (Kontrakt) = verbindliche Rahmenvereinbarung (Dauer, Häufigkeit, Setting, Beteiligte).",
      searchTerms: ["4 A's", "Anlass", "Anliegen", "Auftrag", "Abmachung", "Kontrakt"],
    },
    {
      id: "ps12-hr3-q08",
      goalId: "hr3-2",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 13,
      pageLabel: "HR Teil 3 · S. 13",
      type: "single",
      prompt:
        "Ein Vater schreibt Ihnen per Mail: «Seit Monaten eskalieren die Konflikte mit meinem Sohn massiv. Ich wünsche mir endlich wieder eine bessere Beziehung zu ihm.» Auf welches der 4 A’s nach von Schlippe & Schweitzer verweist der Satz «Ich wünsche mir eine bessere Beziehung zu ihm» am ehesten?",
      options: [
        "Auf den Anlass, weil er die akute Zuweisung beschreibt.",
        "Auf das Anliegen, weil er die gewünschte Veränderung jenseits des Problems ausdrückt.",
        "Auf den Auftrag, weil er bereits genau festlegt, welche Methode die Therapeutin anwenden soll.",
        "Auf die Abmachung (Kontrakt), weil damit Setting und Sitzungsfrequenz verbindlich geklärt sind.",
        "Auf den Problemkontext, weil es sich um eine diagnostische Zuschreibung handelt.",
      ],
      answer: 1,
      explanation:
        "Wie auch im Original-Mentimeter geprüft (S. 13): Der Wunsch nach einer besseren Beziehung entspricht dem Anliegen (eigentliches Ziel / gewünschte Veränderung). Die eskalierenden Konflikte bilden den Anlass; der konkrete Auftrag an die Therapeutin und die Abmachung (Kontrakt) werden erst gemeinsam ausgehandelt.",
      searchTerms: ["4 A's", "Anliegen", "Anlass", "Auftrag", "von Schlippe"],
    },
    {
      id: "ps12-hr3-q09",
      goalId: "hr3-2",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 14,
      pageLabel: "HR Teil 3 · S. 14",
      type: "match",
      prompt:
        "Ordnen Sie jede Leitfrage bzw. Übersetzung dem passenden Element der «Systemischen Problembeschreibung» (S. 14) zu.",
      pairs: [
        {
          left: "Die statische Zuschreibung «Er ist aggressiv» wird verflüssigt zu: «Er zeigt aggressives Verhalten, wenn …».",
          right: "Muster (Verflüssigung von Zuschreibungen)",
        },
        {
          left: "In welchen Situationen, an welchen Orten und mit wem tritt die Schwierigkeit auf — und wann bleibt sie aus (Ausnahmen)?",
          right: "Kontext",
        },
        {
          left: "Welchen guten Grund oder welche Schutzfunktion könnte das belastende Verhalten innerhalb der Familie erfüllen?",
          right: "Funktion (Reframing)",
        },
        {
          left: "Wie reagieren die anderen auf das Verhalten — und wie hält gerade dieser gut gemeinte Lösungsversuch das Problem ungewollt aufrecht?",
          right: "Zirkularität",
        },
        {
          left: "Wer genau leidet am stärksten unter dem aktuellen Zustand, und wer möchte tatsächlich etwas verändern?",
          right: "Problembesitzer klären",
        },
      ],
      options: [
        "Muster (Verflüssigung von Zuschreibungen)",
        "Kontext",
        "Funktion (Reframing)",
        "Zirkularität",
        "Problembesitzer klären",
      ],
      explanation:
        "Folie S. 14 zeigt die fünf Schritte einer systemischen Problembeschreibung: Verflüssigung statischer Eigenschaften zu beobachtbaren Mustern, Kontext/Ausnahmen, mögliche Schutzfunktion (Reframing), zirkuläre Aufrechterhaltung und Klärung der Problembesitzer:innen.",
      searchTerms: ["Problembeschreibung", "Verflüssigung", "Problembesitzer", "Schutzfunktion", "Zirkularität"],
    },
    {
      id: "ps12-hr3-q10",
      goalId: "hr3-2",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 15,
      pageLabel: "HR Teil 3 · S. 12 & 15",
      type: "single",
      prompt:
        "Welche Zielformulierung erfüllt die Kriterien einer systemischen Zielbeschreibung (S. 15) am besten?",
      options: [
        "«Ich möchte in Zukunft einfach nicht mehr so oft traurig und antriebslos sein.»",
        "«Mein Partner soll endlich einsehen, dass er sich ändern muss und weniger stur ist.»",
        "«Ich plane in den nächsten sechs Wochen mindestens zweimal pro Woche eine mir wichtige, freudvolle Aktivität.»",
        "«Wir wollen alle familiären Probleme ein für alle Mal vollständig lösen, ohne konkrete Zwischenschritte festzulegen.»",
        "«Die Therapeutin definiert das Therapieziel anhand der ICD-10-Leitlinie, unabhängig von den persönlichen Werten des Klienten.»",
      ],
      answer: 2,
      explanation:
        "Folie S. 15 nennt drei Kernkriterien systemischer Zielbeschreibungen: (1) Passung zu persönlichen Werten und Zielen, (2) Annäherungsziele statt Vermeidungsziele («häufiger Freude haben» statt «weniger traurig sein») und (3) konkret, beobachtbar und in nützlicher Frist erreichbar («SMART Goals»), inkl. regelmässiger Evaluation im Verlauf.",
      searchTerms: ["Zielbeschreibung", "Annäherungsziele", "Vermeidungszielen", "SMART Goals"],
    },
    {
      id: "ps12-hr3-q11",
      goalId: "hr3-2",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 12,
      pageLabel: "HR Teil 3 · S. 12–15",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Auftrags- und Zielklärung in der Systemischen Therapie.",
      statements: [
        {
          text: "Die Übereinstimmung der Ziele von Therapeut:in und Patient:in gilt empirisch als bedeutender allgemeiner Wirkfaktor.",
          correct: true,
          reason:
            "Richtig (S. 12): Genau damit begründet die Vorlesung die zentrale Bedeutung sorgfältiger Auftrags- und Zielklärung.",
        },
        {
          text: "In der systemischen Zielbeschreibung werden Vermeidungsziele («weniger traurig sein») grundsätzlich Annäherungszielen («häufiger Freude haben») vorgezogen.",
          correct: false,
          reason:
            "Falsch (S. 15): Es ist genau umgekehrt — Annäherungsziele sind Vermeidungszielen vorzuziehen.",
        },
        {
          text: "Die Klärung des «Problembesitzers» fragt danach, wer eigentlich unter dem Zustand leidet und wer überhaupt Veränderung anstrebt.",
          correct: true,
          reason:
            "Richtig (S. 14): Gerade bei Zuweisungen (z. B. Schule, Eltern) weichen Symptomträger und Problembesitzer häufig voneinander ab.",
        },
        {
          text: "Sobald die Auftrags- und Zielklärung im Erstgespräch abgeschlossen ist, bleibt sie unveränderlich festgeschrieben und wird im Therapieverlauf nicht mehr überprüft.",
          correct: false,
          reason:
            "Falsch (S. 15): Die Auftrags- und Zielklärung bildet den Ausgangspunkt und wird im Verlauf regelmässig evaluiert.",
        },
      ],
      explanation:
        "Zielübereinstimmung ist ein zentraler Wirkfaktor (S. 12). Systemische Auftragsklärung arbeitet mit den 4 A’s, verflüssigt statische Problemzuschreibungen, klärt Problembesitzer:innen und formuliert wertepassende, beobachtbare Annäherungsziele, die laufend evaluiert werden (S. 13–15).",
      searchTerms: ["Zielübereinstimmung", "Wirkfaktor", "Annäherungsziele", "evaluiert"],
    },
    {
      id: "ps12-hr3-q12",
      goalId: "hr3-2",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 14,
      pageLabel: "HR Teil 3 · S. 14",
      type: "single",
      prompt:
        "Warum übersetzt eine systemische Therapeutin die Aussage «Mein Sohn ist eben aggressiv» gezielt in «Ihr Sohn zeigt aggressives Verhalten, wenn …» (S. 14)?",
      options: [
        "Um die Schwere des Problems herunterzuspielen und das Verhalten zu entschuldigen.",
        "Um starre Zuschreibungen zu verflüssigen und kontextabhängige Muster sowie Ansatzpunkte sichtbar zu machen.",
        "Um eine eindeutige Persönlichkeitsstörung nach ICD-10 nachzuweisen.",
        "Um das Gespräch vom Familiensystem weg ausschliesslich auf die genetische Veranlagung zu lenken.",
        "Weil Verhaltensbeschreibungen in der Systemischen Therapie keine Ausnahmen zulassen.",
      ],
      answer: 1,
      explanation:
        "Die Übersetzung von «Sein» («ist aggressiv») in «Verhalten im Kontext» («zeigt aggressives Verhalten, wenn…») ist die klassische Verflüssigung von Zuschreibungen (S. 14): Sie löst festgefrorene Etiketten auf und öffnet den Blick für Ausnahmen und veränderbare Interaktionsmuster.",
      searchTerms: ["Verflüssigung", "Zuschreibungen", "aggressiv", "Muster"],
    },

    /* =========================================================================
     * HR 3.3: Systemische Diagnostik & 4 Dimensionen nach Davidson et al. (6)
     * ========================================================================= */
    {
      id: "ps12-hr3-q13",
      goalId: "hr3-3",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "HR Teil 3 · S. 19",
      type: "match",
      prompt:
        "Ordnen Sie jede diagnostische Leitfrage der exakt passenden der «4 Dimensionen der Systemdiagnostik» nach Davidson, Quinn & Josephson (2003, S. 19) zu.",
      pairs: [
        {
          left: "Welche Muster, Werte, Geheimnisse und Krisen prägen die Familiengeschichte und werden über Generationen weitergegeben?",
          right: "1. Historische Dimension (→ Mehrgenerationenperspektive)",
        },
        {
          left: "Wie sind Hierarchien, Grenzen zwischen Subsystemen sowie Allianzen und Koalitionen aktuell organisiert?",
          right: "2. Strukturelle Dimension (→ Salvador Minuchin)",
        },
        {
          left: "Wie kommunizieren die Beteiligten aktuell miteinander, und welche zirkulären Muster halten das Problem aufrecht?",
          right: "3. Prozessbezogene Dimension (→ Kommunikationstheorie, z. B. Watzlawick)",
        },
        {
          left: "In welcher Phase oder an welchem Übergang im familiären und individuellen Lebenszyklus befindet sich das System gerade?",
          right: "4. Entwicklungspsychologische Dimension (z. B. Combrinck-Graham)",
        },
      ],
      options: [
        "1. Historische Dimension (→ Mehrgenerationenperspektive)",
        "2. Strukturelle Dimension (→ Salvador Minuchin)",
        "3. Prozessbezogene Dimension (→ Kommunikationstheorie, z. B. Watzlawick)",
        "4. Entwicklungspsychologische Dimension (z. B. Combrinck-Graham)",
      ],
      explanation:
        "Folie S. 19 ordnet die 4 Dimensionen nach Davidson, Quinn & Josephson (2003) präzise den theoretischen Traditionen zu: (1) Historisch (Mehrgenerationenperspektive), (2) Strukturell (Minuchin), (3) Prozessbezogen (Kommunikationstheorie/Watzlawick) und (4) Entwicklungspsychologisch (Lebenszyklus-Übergänge, z. B. Combrinck-Graham, 1985).",
      searchTerms: ["Davidson", "4 Dimensionen", "Systemdiagnostik", "Combrinck-Graham", "prozessbezogen"],
    },
    {
      id: "ps12-hr3-q14",
      goalId: "hr3-3",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "HR Teil 3 · S. 19",
      type: "single",
      prompt:
        "In einem Erstgespräch analysiert eine Therapeutin, ob zwischen Mutter und Sohn eine generationsübergreifende Koalition gegen den Vater besteht und wie durchlässig die Grenzen zwischen Eltern- und Kindersubsystem sind. Welche der 4 Dimensionen der Systemdiagnostik (Davidson et al., 2003) steht im Fokus?",
      options: [
        "Historische Dimension",
        "Strukturelle Dimension",
        "Prozessbezogene Dimension",
        "Entwicklungspsychologische Dimension",
        "Kategorial-nosologische Dimension",
      ],
      answer: 1,
      explanation:
        "Wie auch im Original-Mentimeter geprüft (S. 19): Hierarchien, Grenzen, Allianzen und Koalitionen gehören zur strukturellen Dimension (angelehnt an Salvador Minuchin).",
      searchTerms: ["strukturelle Dimension", "Davidson", "Hierarchien", "Koalitionen"],
    },
    {
      id: "ps12-hr3-q15",
      goalId: "hr3-3",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 17,
      pageLabel: "HR Teil 3 · S. 17–18",
      type: "single",
      prompt:
        "Wie unterscheidet sich das Verständnis von Diagnostik in der Systemischen Therapie (S. 17–18) grundsätzlich vom traditionell-medizinischen Krankheitsmodell?",
      options: [
        "Systemische Diagnostik ist eine einmalige, objektive Befunderhebung vor Therapiebeginn, die ohne Beteiligung der Klient:in abgeschlossen wird.",
        "Sie ist ein zirkulär-dialogischer Prozess ab dem Erstkontakt, der Hypothesen laufend im Austausch überprüft.",
        "Systemische Diagnostik konzentriert sich ausschliesslich auf möglichst lückenlose Defiziterfassung, um eine «Problemtrance» zu verstärken.",
        "Systemische Diagnostik trennt Diagnostik und Intervention zeitlich strikt, damit diagnostische Fragen das System nicht beeinflussen.",
        "Systemische Diagnostik verzichtet auf jede Hypothesenbildung und sammelt ausschliesslich biomedizinische Laborwerte.",
      ],
      answer: 1,
      explanation:
        "Folien S. 17–18 zeigen das Spannungsfeld: In der Systemischen Therapie orientiert man sich primär am beklagten Problem (nicht starr an Diagnosen); zu problemzentrierte Diagnostik kann sogar eine «Problemtrance» erzeugen. Systemische Diagnostik versteht sich stattdessen als zirkulärer, dialogischer Prozess ab dem Erstkontakt mit fortlaufender Hypothesenprüfung im Austausch mit der Klient:in.",
      searchTerms: ["Problemtrance", "dialogischer Prozess", "Hypothesen", "Diagnostik"],
    },
    {
      id: "ps12-hr3-q16",
      goalId: "hr3-3",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "HR Teil 3 · S. 19",
      type: "single",
      prompt:
        "Bei einem Paar treten erstmals heftige Konflikte auf, kurz nachdem das jüngste Kind zum Studium ausgezogen ist («Empty-Nest»-Übergang). Welche Dimension der Systemdiagnostik nach Davidson, Quinn & Josephson (2003) erfasst diesen Auslöser am treffendsten?",
      options: [
        "Historische Dimension",
        "Strukturelle Dimension",
        "Prozessbezogene Dimension",
        "Entwicklungspsychologische Dimension",
        "Somatische Dimension",
      ],
      answer: 3,
      explanation:
        "Die entwicklungspsychologische Dimension (S. 19, u. a. Combrinck-Graham, 1985) fragt ausdrücklich danach, in welcher Phase oder an welchem Übergang im Lebenszyklus sich Familie und Individuen gerade befinden (z. B. Geburt, Pubertät, Auszug der Kinder, Pensionierung).",
      searchTerms: ["Entwicklungspsychologische Dimension", "Lebenszyklus", "Combrinck-Graham"],
    },
    {
      id: "ps12-hr3-q17",
      goalId: "hr3-3",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 17,
      pageLabel: "HR Teil 3 · S. 17–19",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Rolle der Diagnostik in der Systemischen Therapie.",
      statements: [
        {
          text: "Eine stark problemzentrierte Diagnostik kann aus systemischer Sicht kontraproduktiv sein, wenn sie beim Klientensystem eine «Problemtrance» erzeugt.",
          correct: true,
          reason:
            "Richtig (S. 17): Genau diese Gefahr wird auf Folie S. 17 ausdrücklich hervorgehoben.",
        },
        {
          text: "In der Systemischen Therapie wird Diagnostik als laufender, dialogischer Prozess ab dem Erstkontakt verstanden, in dem Hypothesen gemeinsam überprüft und angepasst werden.",
          correct: true,
          reason:
            "Richtig (S. 18): Diagnostik und Therapie sind nicht starr getrennt, sondern zirkulär-dialogisch verschränkt.",
        },
        {
          text: "In den 4 Dimensionen nach Davidson et al. (2003) entspricht die prozessbezogene Dimension der Mehrgenerationenperspektive, während die historische Dimension auf Watzlawick verweist.",
          correct: false,
          reason:
            "Falsch (S. 19): Es ist genau umgekehrt — historisch → Mehrgenerationenperspektive; prozessbezogen → Kommunikationstheorie (z. B. Watzlawick).",
        },
        {
          text: "Diagnosen sind in der Systemischen Therapie umstritten, weil man sich primär am beklagten Problem und am Kontext orientiert und nicht allein an diagnostischen Kategorien.",
          correct: true,
          reason:
            "Richtig (S. 17): Dies erklärt das diagnostische Spannungsfeld zu Beginn des Kapitels.",
        },
      ],
      explanation:
        "Systemische Diagnostik (S. 17–19) meidet eine verengende Problemtrance, bleibt dialogisch-hypothesengeleitet ab dem Erstkontakt und betrachtet Systeme mehrdimensional (historisch, strukturell, prozessbezogen, entwicklungspsychologisch).",
      searchTerms: ["Problemtrance", "zirkulärer", "Davidson", "Mehrgenerationenperspektive"],
    },
    {
      id: "ps12-hr3-q18",
      goalId: "hr3-3",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 3,
      pageStart: 19,
      pageLabel: "HR Teil 3 · S. 19",
      type: "single",
      prompt:
        "Welche Kombination ordnet die 4 Dimensionen der Systemdiagnostik (Davidson et al., 2003) vollständig korrekt ihren Bezugskonzepten auf Folie S. 19 zu?",
      options: [
        "Historisch = Lebenszyklus; Strukturell = Watzlawick; Prozessbezogen = Minuchin; Entwicklungspsychologisch = Mehrgenerationen",
        "Historisch (Mehrgenerationen), strukturell (Minuchin), prozessbezogen (Watzlawick), entwicklungspsychologisch (Lebenszyklus)",
        "Historisch = Genogramm-Symbole; Strukturell = Satir; Prozessbezogen = Bowen; Entwicklungspsychologisch = Hellinger",
        "Historisch = Strotzka; Strukturell = Schiepek; Prozessbezogen = Ochs; Entwicklungspsychologisch = Beauchamp & Childress",
        "Historisch = Kybernetik 1; Strukturell = Kybernetik 2; Prozessbezogen = Positivismus; Entwicklungspsychologisch = Interpretativismus",
      ],
      answer: 1,
      explanation:
        "Folie S. 19 verknüpft exakt: (1) Historisch → Mehrgenerationenperspektive, (2) Strukturell → Salvador Minuchin, (3) Prozessbezogen → Kommunikationstheoretische Perspektive (Watzlawick) und (4) Entwicklungspsychologisch → Lebenszyklus-Phasen/Übergänge (Combrinck-Graham, 1985).",
      searchTerms: ["Davidson", "Minuchin", "Watzlawick", "Combrinck-Graham"],
    },

    /* =========================================================================
     * HR 3.4: Zweck & Zusammensetzung eines Genogramms (5)
     * ========================================================================= */
    {
      id: "ps12-hr3-q19",
      goalId: "hr3-4",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 21,
      pageLabel: "HR Teil 3 · S. 21–22",
      type: "single",
      prompt:
        "Welche Aussage beschreibt Zusammensetzung, Umfang und Einsatzbereich eines Genogramms gemäss Folien S. 21–22 zutreffend?",
      options: [
        "Es bildet ausschliesslich die aktuelle Kernfamilie (Eltern und Kinder) ab und eignet sich nicht für die Einzeltherapie.",
        "Es bildet 3–4 Generationen mit «harten» und «weichen» Daten grafisch ab und eignet sich auch für Einzeltherapie.",
        "Es enthält ausschliesslich «harte» demografische Daten wie Alter und Beruf; emotionale Beziehungsqualitäten dürfen nicht eingezeichnet werden.",
        "Es wird immer im Verborgenen ohne Wissen der Klient:in erstellt, damit diese nicht durch die eigene Familiengeschichte beeinflusst wird.",
        "Es ersetzt jede weitere Gesprächsführung und dient allein der genetischen Risikoberechnung.",
      ],
      answer: 1,
      explanation:
        "Nach McGoldrick & Gerson (S. 21–22) umfasst ein Genogramm in der Regel 3–4 Generationen, verknüpft «harte» Daten (Geschlecht, rechtliche Beziehungen, Alter, Wohnort, Beruf, Herkunft, Krankheiten) mit «weichen» Informationen (Beziehungsqualitäten, Eigenschaften, Familienatmosphäre), kann gemeinsam erarbeitet werden und eignet sich besonders auch für die Systemische Einzeltherapie.",
      searchTerms: ["Genogramm", "3-4 Generationen", "harte Informationen", "weiche Informationen", "Einzeltherapie"],
    },
    {
      id: "ps12-hr3-q20",
      goalId: "hr3-4",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 22,
      pageLabel: "HR Teil 3 · S. 22",
      type: "match",
      prompt:
        "Ordnen Sie jeden Begriff bzw. jedes Merkmal der Genogrammarbeit (S. 22) der exakt passenden Kategorie zu.",
      pairs: [
        {
          left: "Geschlecht, Alter, rechtliche Bindungen, Wohnort, Beruf, Herkunft und dokumentierte Krankheiten.",
          right: "«Harte» Informationen im Genogramm",
        },
        {
          left: "Emotionale Nähe, Konflikte, Abbrüche, zugeschriebene Eigenschaften und die «Familienatmosphäre».",
          right: "«Weiche» Informationen im Genogramm",
        },
        {
          left: "Einsatz des Genogramms für einen raschen Überblick über komplexe Familienstrukturen und als Quelle zur Hypothesenbildung.",
          right: "Ansatz nach Monica McGoldrick",
        },
        {
          left: "Vertiefte biografische Auswertung des Genogramms als qualitative Sequenzanalyse.",
          right: "Ansatz nach Bruno Hildenbrand",
        },
      ],
      options: [
        "«Harte» Informationen im Genogramm",
        "«Weiche» Informationen im Genogramm",
        "Ansatz nach Monica McGoldrick",
        "Ansatz nach Bruno Hildenbrand",
      ],
      explanation:
        "Folie S. 22 unterscheidet sowohl «harte» vs. «weiche» Informationen als auch die zwei wichtigen Ansätze der Genogrammarbeit: (1) rascher Überblick & Quelle zur Hypothesenbildung sensu Monica McGoldrick vs. (2) qualitative Sequenzanalyse sensu Bruno Hildenbrand.",
      searchTerms: ["McGoldrick", "Hildenbrand", "Sequenzanalyse", "harte", "weiche"],
    },
    {
      id: "ps12-hr3-q21",
      goalId: "hr3-4",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 22,
      pageLabel: "HR Teil 3 · S. 21–22",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Genogrammarbeit in der Systemischen Therapie.",
      statements: [
        {
          text: "Für Therapeut:innen dient das Genogramm unter anderem als Instrument zur Dokumentation, Hypothesenbildung und systemischen Analyse.",
          correct: true,
          reason:
            "Richtig (S. 22): Genau diese drei Funktionen für Therapeut:innen werden ausdrücklich genannt.",
        },
        {
          text: "Das Grundgerüst eines Genogramms besteht nach McGoldrick & Gerson aus Symbolen für die Familienmitglieder und Linien, die ihre Beziehungen zueinander beschreiben.",
          correct: true,
          reason:
            "Richtig (S. 21): Symbole repräsentieren Personen, Linien ihre biologischen, rechtlichen und emotionalen Beziehungen.",
        },
        {
          text: "Der Ansatz nach Bruno Hildenbrand versteht die Genogrammarbeit vor allem als schnellen, oberflächlichen Kurzüberblick ohne qualitative Tiefe.",
          correct: false,
          reason:
            "Falsch (S. 22): Der rasche Überblick & Hypothesenquelle entspricht Monica McGoldrick; Bruno Hildenbrand steht für die vertiefte qualitative Sequenzanalyse.",
        },
        {
          text: "Ein typisches Genogramm umfasst in der Regel 3–4 Generationen (z. B. Kinder, Patient:in/Geschwister, Eltern, Grosseltern).",
          correct: true,
          reason:
            "Richtig (S. 22 & 26): Genau dieser Umfang von 3–4 Generationen wird als Standard angegeben.",
        },
      ],
      explanation:
        "Das Genogramm (S. 21–26) macht mehrgenerationale Strukturen über 3–4 Generationen sichtbar, kombiniert harte und weiche Daten und lässt sich flexibel sowohl pragmatisch-hypothesenbildend (McGoldrick) als auch tiefenanalytisch (Hildenbrand) nutzen.",
      searchTerms: ["Genogrammarbeit", "McGoldrick", "Hildenbrand", "Dokumentation"],
    },
    {
      id: "ps12-hr3-q22",
      goalId: "hr3-4",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 22,
      pageLabel: "HR Teil 3 · S. 22",
      type: "single",
      prompt:
        "Worin liegt der zentrale Unterschied zwischen den beiden auf Folie S. 22 genannten Ansätzen der Genogrammarbeit nach Monica McGoldrick und Bruno Hildenbrand?",
      options: [
        "McGoldrick arbeitet nur mit 2 Generationen, Hildenbrand nur mit Einzelpersonen ohne Familie.",
        "McGoldrick nutzt es für raschen Überblick und Hypothesen, Hildenbrand als qualitative Sequenzanalyse.",
        "McGoldrick verbietet «weiche» Beziehungsdaten, während Hildenbrand auf Symbole verzichtet.",
        "McGoldrick setzt das Genogramm nur in der Akutpsychiatrie ein, Hildenbrand nur in der Organisationsberatung.",
        "McGoldrick entwickelte den Ansatz für Paartherapie, Hildenbrand für Familienaufstellungen nach Hellinger.",
      ],
      answer: 1,
      explanation:
        "Folie S. 22 kontrastiert genau diese beiden Ansätze: (1) Rascher Überblick über komplexe Familienstrukturen und Quelle zur Hypothesenbildung (sensu Monica McGoldrick) vs. (2) Genogrammarbeit als qualitative Sequenzanalyse (sensu Bruno Hildenbrand).",
      searchTerms: ["McGoldrick", "Hildenbrand", "Sequenzanalyse", "Hypothesenbildung"],
    },
    {
      id: "ps12-hr3-q23",
      goalId: "hr3-4",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 22,
      pageLabel: "HR Teil 3 · S. 21–22",
      type: "single",
      prompt:
        "Welche Angabe gehört im Genogramm gemäss Folie S. 22 zu den «weichen» (und NICHT zu den «harten») Informationen?",
      options: [
        "Geburtsjahr und aktueller Wohnort der Grossmutter",
        "Rechtliches Scheidungsdatum der Eltern",
        "Beruf und dokumentierte chronische Erkrankungen des Vaters",
        "Emotionale Beziehungsqualität und erlebte Familienatmosphäre",
        "Biologisches Geschlecht und Herkunftsland der Geschwister",
      ],
      answer: 3,
      explanation:
        "Auf Folie S. 22 zählen Geschlecht, rechtliche Beziehung, Alter, Wohnort, Beruf, Herkunft und Krankheiten zu den «harten» Informationen; Beziehungsqualitäten, zugeschriebene Eigenschaften und die «Familienatmosphäre» bilden die «weichen» Informationen.",
      searchTerms: ["weiche Informationen", "harte Informationen", "Familienatmosphäre", "Genogramm"],
    },

    /* =========================================================================
     * HR 3.5: Ressourcenaktivierung, Ressourceninterview & Reframing (5)
     * ========================================================================= */
    {
      id: "ps12-hr3-q24",
      goalId: "hr3-5",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 27,
      pageLabel: "HR Teil 3 · S. 27",
      type: "match",
      prompt:
        "Ordnen Sie jedes therapeutische Vorgehen dem passenden der 3 Themenstränge ressourcenorientierter Arbeit (S. 27) zu.",
      pairs: [
        {
          left: "Die Therapeutin anerkennt ausdrücklich, wie viel Kraft und Kreativität die Familie bereits aufgebracht hat, um die Krise bisher zu bewältigen.",
          right: "1. Würdigung bisheriger Problemlösungsversuche",
        },
        {
          left: "Mithilfe eines strukturierten Interviews (z. B. nach Schiepek) werden bislang übersehene Stärken, Hobbys und soziale Unterstützungsquellen systematisch erschlossen.",
          right: "2. Bisher unentdeckte oder ungenutzte Fähigkeiten und Potenziale",
        },
        {
          left: "Ein von aussen als «stur» kritisiertes Verhalten wird gemeinsam auf seine schützende, selbstbehauptende Qualität hin neu betrachtet.",
          right: "3. Ressourcenseite des Problemverhaltens (positives Umdeuten / Reframing)",
        },
      ],
      options: [
        "1. Würdigung bisheriger Problemlösungsversuche",
        "2. Bisher unentdeckte oder ungenutzte Fähigkeiten und Potenziale",
        "3. Ressourcenseite des Problemverhaltens (positives Umdeuten / Reframing)",
      ],
      explanation:
        "Folie S. 27 strukturiert ressourcenorientierte/-aktivierende Arbeit in exakt drei Themenstränge: (1) Würdigung bisheriger Problemlösungsversuche, (2) unentdeckte/ungenutzte Fähigkeiten & Potenziale (z. B. Ressourceninterview nach Schiepek) und (3) Ressourcenseite des Problemverhaltens selbst (positives Umdeuten / Reframing → Watzlawick).",
      searchTerms: ["Ressourcenaktivierung", "Themenstränge", "Ressourceninterview", "Reframing"],
    },
    {
      id: "ps12-hr3-q25",
      goalId: "hr3-5",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 28,
      pageLabel: "HR Teil 3 · S. 27–28",
      type: "single",
      prompt:
        "Nach welchen vier Kriterien werden Ressourcen im Ressourceninterview nach Günter Schiepek (S. 28, Bezug zur Synergetik) eingestuft?",
      options: [
        "Häufigkeit, Diagnosebezug, Vererbbarkeit und Therapiedauer",
        "Ausprägung (Skala 1–10), Potenzial, Ziel und Relevanz",
        "Anlass, Anliegen, Auftrag und Abmachung",
        "Stabilität, Destabilisierung, Kairos und Symmetriebrechung",
        "Inhaltsaspekt, Beziehungsaspekt, Digitalität und Symmetrie",
      ],
      answer: 1,
      explanation:
        "Folie S. 28 nennt ausdrücklich die vier Einstufungsdimensionen im Ressourceninterview nach Günter Schiepek: (1) Ausprägung (1–10), (2) Potenzial, (3) Ziel und (4) Relevanz.",
      searchTerms: ["Ressourceninterview", "Schiepek", "Ausprägung", "Potenzial", "Relevanz"],
    },
    {
      id: "ps12-hr3-q26",
      goalId: "hr3-5",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 29,
      pageLabel: "HR Teil 3 · S. 27 & 29",
      type: "single",
      prompt:
        "In der Gruppenaufgabe auf Folie S. 29 beschreibt sich eine Studentin, die immer erst auf den letzten Drücker lernt, frustriert als «undiszipliniert und faul». Welche Intervention illustriert ein gelungenes systemisches Reframing (positive Umdeutung)?",
      options: [
        "«Sie müssen endlich lernen, sich strenger zu disziplinieren — Faulheit gefährdet Ihren Abschluss.»",
        "«Unter Zeitdruck bündeln Sie Ihre Energie enorm fokussiert — wo könnte diese Stärke künftig noch hilfreich sein?»",
        "«Das liegt vermutlich an einer ungelösten Delegation aus Ihrer Kindheit, die wir erst tiefenanalytisch aufdecken müssen.»",
        "«Sprechen Sie am besten gar nicht mehr über das Lernen, damit Sie nicht in eine Problemtrance geraten.»",
        "«Vermutlich ist das Studium fachlich nicht das Richtige für Sie, sonst würden Sie früher anfangen.»",
      ],
      answer: 1,
      explanation:
        "Reframing (S. 27 & 29) würdigt die Ressourcenseite des Problemverhaltens selbst, ohne es zu bagatellisieren: Im Beispiel wird hinter dem späten Lernstart die Fähigkeit zu hoher Druckresistenz, rascher Fokussierung oder Priorisierung sichtbar — das öffnet Spielraum für neue, bewusstere Strategien.",
      searchTerms: ["Reframing", "positive Umdeutung", "Ressourcenseite", "Problemverhalten"],
    },
    {
      id: "ps12-hr3-q27",
      goalId: "hr3-5",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 27,
      pageLabel: "HR Teil 3 · S. 27–29",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Ressourcenorientierung und positiven Umdeutung (S. 27–29).",
      statements: [
        {
          text: "Ressourcenorientierung gilt als zentrale Grundlage der Systemischen Therapie und beruht auf der Annahme, dass Klient:innen Expert:innen für sich selbst sind und Veränderung autonom steuern (Kybernetik 2 → Selbstorganisation).",
          correct: true,
          reason:
            "Richtig (S. 27): Die Folie verknüpft Ressourcenorientierung direkt mit Kybernetik 2 und Selbstorganisation.",
        },
        {
          text: "Positive Umdeutung (Reframing) bedeutet, problematisches oder verletzendes Verhalten (z. B. heimliches Lesen von Nachrichten) kritiklos gutzuheissen.",
          correct: false,
          reason:
            "Falsch (S. 27 & 29): Reframing sucht nach der möglichen positiven Schutz- oder Bedürfnisabsicht hinter dem Verhalten (z. B. Bedürfnis nach Sicherheit/Bindung), ohne grenzverletzendes Verhalten einfach zu billigen.",
        },
        {
          text: "Das Ressourceninterview nach Schiepek ist theoretisch mit der Synergetik verknüpft und schätzt Ressourcen u. a. hinsichtlich Ausprägung (1–10) und Relevanz ein.",
          correct: true,
          reason:
            "Richtig (S. 28): Genau dieser Synergetik-Bezug und die vier Dimensionen sind auf S. 28 aufgeführt.",
        },
        {
          text: "Zur ressourcenaktivierenden Arbeit gehört auch die Würdigung bereits unternommener Problemlösungsversuche, selbst wenn diese bisher nicht zum gewünschten Erfolg führten.",
          correct: true,
          reason:
            "Richtig (S. 27): Dies ist ausdrücklich der erste der drei Themenstränge ressourcenorientierter Arbeit.",
        },
      ],
      explanation:
        "Ressourcenaktivierung (S. 27–29) ruht auf Autonomie und Selbstorganisation (Kybernetik 2) und verbindet Würdigung bisheriger Lösungsversuche, systematische Potenzialerschliessung (Schiepek) und konstruktives Reframing.",
      searchTerms: ["Ressourcenorientierung", "Selbstorganisation", "Kybernetik 2", "Reframing"],
    },
    {
      id: "ps12-hr3-q28",
      goalId: "hr3-5",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 29,
      pageLabel: "HR Teil 3 · S. 29",
      type: "single",
      prompt:
        "Ein Vater beklagt, seine jugendliche Tochter sei «extrem stur», weshalb es ständig eskaliere (Fallbeispiel S. 29). Welche Perspektive nutzt den Mechanismus des Reframings im Sinne von Watzlawick?",
      options: [
        "Die «Sturheit» wird als Willensstärke und Standhaftigkeit gewürdigt, die später auch schützend wirken kann.",
        "Dem Vater wird eine Verhaltensliste gegeben, wie er die Sturheit seiner Tochter konsequent bestrafen kann.",
        "Die Tochter wird diagnostisch als oppositionell-trotzig eingestuft, damit der Vater entlastet wird.",
        "Die Therapeutin erklärt dem Vater, dass er selbst mindestens genauso stur sei wie seine Tochter.",
        "Das Thema wird komplett gewechselt, um Konflikte gar nicht erst zu benennen.",
      ],
      answer: 0,
      explanation:
        "Reframing (S. 27 & 29) rahmt ein negativ etikettiertes Verhalten in einen neuen, ressourcenorientierten Bedeutungszusammenhang um («stur» → «willensstark / eigenständig / standhaft»), wodurch starre Konflikteskalationen verflüssigt werden.",
      searchTerms: ["Reframing", "stur", "Watzlawick", "Umdeutung"],
    },

    /* =========================================================================
     * HR 3.6: Verschiedene Systemische Fragetechniken unterscheiden (6)
     * ========================================================================= */
    {
      id: "ps12-hr3-q29",
      goalId: "hr3-6",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 31,
      pageLabel: "HR Teil 3 · S. 31–35",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Therapeut:innen-Frage der exakt passenden der 4 Hauptarten systemischen Fragens (S. 31–35) zu.",
      pairs: [
        {
          left: "«Wenn ich Ihren Mann fragen würde, was Sie mit Ihren beiden Kindern zusammen am meisten geniessen — was würde er mir wohl antworten?»",
          right: "1. Zirkuläres Fragen",
        },
        {
          left: "«Wer ist heute mit dem meisten Optimismus hergekommen, wer ist am skeptischsten — und wie viele Prozent Ihres Herzens wollen bleiben?»",
          right: "2. Unterschiede verdeutlichen (Rangreihen / Prozentfragen / Skalierung)",
        },
        {
          left: "«Wer hatte eigentlich die Idee zu diesem Termin, warum gerade jetzt, und wem wird das Problem wann gezeigt?»",
          right: "3. Wirklichkeitskonstruktionen (Auftrags- und Problemkontext)",
        },
        {
          left: "«Was müssten Sie tun, um Ihr Problem dauerhaft zu verewigen — und was soll sich im Rahmen dieser Therapie auf keinen Fall verändern?»",
          right: "4. Möglichkeitskonstruktionen & hypothetisches Fragen",
        },
      ],
      options: [
        "1. Zirkuläres Fragen",
        "2. Unterschiede verdeutlichen (Rangreihen / Prozentfragen / Skalierung)",
        "3. Wirklichkeitskonstruktionen (Auftrags- und Problemkontext)",
        "4. Möglichkeitskonstruktionen & hypothetisches Fragen",
      ],
      explanation:
        "Folien S. 31–35 unterscheiden genau diese vier Hauptarten systemischen Fragens: (1) Zirkuläres Fragen (Perspektivwechsel «um die Ecke»), (2) Unterschiede verdeutlichen (Skalierung, Rangreihen, Prozent-, Übereinstimmungsfragen), (3) Wirklichkeitskonstruktionen (Auftrags- und Problemkontext) und (4) Möglichkeitskonstruktionen / hypothetisches Fragen (sowohl Verbesserungs- als auch Verschlimmerungsfragen!).",
      searchTerms: ["Systemisches Fragen", "Zirkuläres Fragen", "Rangreihen", "Wirklichkeitskonstruktionen", "Möglichkeitskonstruktionen"],
    },
    {
      id: "ps12-hr3-q30",
      goalId: "hr3-6",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 32,
      pageLabel: "HR Teil 3 · S. 30–32",
      type: "single",
      prompt:
        "Eine Therapeutin fragt eine Ehefrau in Anwesenheit ihres Partners: «Wenn ich Ihren Mann fragen würde, was Sie mit Ihren beiden Kindern zusammen am meisten geniessen, was würde er mir sagen?» Um welche Frageart handelt es sich und welche Hauptwirkung hat sie?",
      options: [
        "Skalierungsfrage — sie quantifiziert das subjektive Belastungsniveau auf einer Skala von 1–10.",
        "Zirkuläre Frage — sie regt Perspektivwechsel an und macht Beziehungsdynamiken sichtbar.",
        "Verschlimmerungsfrage — sie zeigt auf, wie das Paar die Beziehung aktiv sabotieren könnte.",
        "Auftragskontextfrage — sie klärt, wer die Initiative zum Erstgespräch ergriffen hat.",
        "Ablenkungsfrage — sie unterbricht die Problemtrance durch ein völlig unverwandtes Thema.",
      ],
      answer: 1,
      explanation:
        "Wie auch im Original-Mentimeter geprüft (S. 30–32): Beim zirkulären Fragen wird eine Person gebeten, die Perspektive einer anderen Person einzunehmen («um die Ecke fragen»). Das fördert Perspektivwechsel und macht wechselseitige (Mit-)Verantwortung sichtbar.",
      searchTerms: ["Zirkuläres Fragen", "Perspektivwechsel", "Mitverantwortung"],
    },
    {
      id: "ps12-hr3-q31",
      goalId: "hr3-6",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 33,
      pageLabel: "HR Teil 3 · S. 33",
      type: "match",
      prompt:
        "Ordnen Sie jedes wörtliche Beispiel aus Folie S. 33 («Unterschiede verdeutlichen») der exakt passenden Unterform zu.",
      pairs: [
        {
          left: "«Auf einer Skala von 1 bis 10: Wie stark belastet ist Ihr Mann aktuell durch den Konflikt?»",
          right: "Skalierungsfrage",
        },
        {
          left: "«Angenommen, man könnte der Familie kündigen — wer würde als Erstes kündigen, wer als Zweites und wer zuletzt?»",
          right: "Rangreihenfrage",
        },
        {
          left: "«Was denken Sie: Wie viel Prozent des Herzens Ihrer Frau möchten sich derzeit trennen, und wie viel Prozent möchten bei Ihnen bleiben?»",
          right: "Prozentfrage",
        },
        {
          left: "«Sehen Sie das genauso wie Ihr Mann, oder würden Sie seiner Einschätzung eher widersprechen?»",
          right: "Übereinstimmungsfrage",
        },
      ],
      options: [
        "Skalierungsfrage",
        "Rangreihenfrage",
        "Prozentfrage",
        "Übereinstimmungsfrage",
      ],
      explanation:
        "Folie S. 33 unterteilt «Unterschiede verdeutlichen» in genau diese vier konkreten Unterformen: Skalierung, Rangreihen («der Familie kündigen»), Prozentfragen (Ambivalenz in Anteilen) und Übereinstimmungsfragen.",
      searchTerms: ["Unterschiede verdeutlichen", "Skalierung", "Rangreihen", "Prozentfragen", "Übereinstimmungsfragen"],
    },
    {
      id: "ps12-hr3-q32",
      goalId: "hr3-6",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 35,
      pageLabel: "HR Teil 3 · S. 35",
      type: "single",
      prompt:
        "Welche Frage auf Folie S. 35 gehört zu den problemorientierten hypothetischen Fragen («Verschlimmerungsfragen») und verfolgt dennoch ein klares therapeutisches Ziel?",
      options: [
        "«Wie oft ist das Problem in der letzten Woche nicht aufgetreten, und was haben Sie da anders gemacht?»",
        "«Was soll sich im Rahmen dieser Therapie auf keinen Fall verändern?»",
        "«Was müssten Sie ganz gezielt tun, um Ihr Problem zu verewigen oder noch weiter zu verschlimmern?»",
        "«Wenn über Nacht eine Fee Ihr Problem wegzaubern würde: Was würden Sie am Morgen danach als Erstes tun?»",
        "«Wer hat die Schwierigkeit in der Familie als Erster als Problem bezeichnet?»",
      ],
      answer: 2,
      explanation:
        "Folie S. 35 unterteilt Möglichkeitskonstruktionen in (1) lösungsorientierte «Verbesserungsfragen» (Ausnahmen, Ressourcenfrage «was soll sich auf keinen Fall verändern», Wunderfrage) und (2) problemorientierte «Verschlimmerungsfragen» («Was müssen Sie tun, um Ihr Problem zu verewigen oder zu verschlimmern?» sowie Reframing: «Wofür wäre es gut, das Problem noch eine Weile zu behalten?»). Sie machen eigene Steuerungsmöglichkeiten und Ambivalenzen spürbar.",
      searchTerms: ["Verschlimmerungsfragen", "Verbesserungsfragen", "Möglichkeitskonstruktionen", "Wunderfrage"],
    },
    {
      id: "ps12-hr3-q33",
      goalId: "hr3-6",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 34,
      pageLabel: "HR Teil 3 · S. 34–35",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zu Wirklichkeits- und Möglichkeitskonstruktionen im systemischen Fragen (S. 30–35).",
      statements: [
        {
          text: "Die Frage «Was soll sich im Rahmen dieser Therapie auf keinen Fall verändern?» zählt zu den ressourcenorientierten Verbesserungsfragen im Bereich der Möglichkeitskonstruktionen.",
          correct: true,
          reason:
            "Richtig (S. 35): Sie richtet die Aufmerksamkeit auf bewahrenswerte Stärken und funktionierende Bereiche.",
        },
        {
          text: "Fragen wie «Wer hatte die Idee zu diesem Kontakt?» und «Was müsste ich tun, um Ihre Erwartungen zu erfüllen?» gehören zu den Wirklichkeitskonstruktionen im Auftragskontext.",
          correct: true,
          reason:
            "Richtig (S. 34): Folie S. 34 unterscheidet bei Wirklichkeitskonstruktionen explizit Fragen zum Auftragskontext vs. Fragen zum Problemkontext.",
        },
        {
          text: "Die Wurzeln des systemischen Fragens liegen gemäss Folie S. 30 ausschliesslich in der Psychoanalyse und im Behaviorismus.",
          correct: false,
          reason:
            "Falsch (S. 30): Als Wurzeln werden der lösungsorientierte Ansatz (de Shazer & Kim Berg) und die Praxis der Paar- und Familientherapie im Mehrpersonensetting (Mehrgenerationenperspektive) genannt.",
        },
        {
          text: "Problemorientierte «Verschlimmerungsfragen» sind im systemischen Fragen tabu, weil sie stets schädlich wirken.",
          correct: false,
          reason:
            "Falsch (S. 35): Verschlimmerungsfragen («Was müssen Sie tun, um das Problem zu verewigen?») und Fragen nach dem Nutzen des Problems sind gezielte hypothetische Instrumente der Möglichkeitskonstruktion.",
        },
      ],
      explanation:
        "Systemisches Fragen (S. 30–35) verbindet die Erkundung bestehender Wirklichkeitskonstruktionen (Auftrags-/Problemkontext) mit gezielten Unterschieds-, zirkulären und hypothetischen Fragen (sowohl Verbesserungs- als auch Verschlimmerungsfragen).",
      searchTerms: ["Auftragskontext", "Problemkontext", "Verbesserungsfragen", "Verschlimmerungsfragen"],
    },
    {
      id: "ps12-hr3-q34",
      goalId: "hr3-6",
      unitId: "hr-methoden-settings",
      skriptNum: 3,
      pageStart: 34,
      pageLabel: "HR Teil 3 · S. 34 & 36",
      type: "single",
      prompt:
        "Im Fallbeispiel «Heinz und Ursula» (S. 36) meldet sich Ursula per Mail, weil emotionale Nähe fehle und Heinz ständig im Hobby-Raum bei seinen Modellflugzeugen sei. Welche Frage zielt spezifisch auf die Wirklichkeitskonstruktion des Problemkontexts (S. 34) ab?",
      options: [
        "«Angenommen, über Nacht geschieht ein Wunder — wie verbringen Sie beide den morgigen Abend?»",
        "«Aus welchen Verhaltensweisen besteht das Problem genau — und wie reagiert Heinz auf Ihren Wunsch nach Nähe?»",
        "«Auf einer Skala von 1 bis 10: Wie zufrieden ist Heinz aktuell mit Ihrer Partnerschaft?»",
        "«Was müssten Sie beide tun, damit Heinz künftig überhaupt nicht mehr aus dem Hobby-Raum kommt?»",
        "«Welche gemeinsamen Momente sollen sich in Ihrer Beziehung auf keinen Fall verändern?»",
      ],
      answer: 1,
      explanation:
        "Fragen zum Problemkontext (Wirklichkeitskonstruktionen, S. 34) klären, aus welchen konkreten Verhaltensweisen «das Problem» besteht, wem/wo/wann es gezeigt wird (und wann nicht), wer wie reagiert und was sich in den Beziehungen seit Beginn verändert hat.",
      searchTerms: ["Problemkontext", "Wirklichkeitskonstruktionen", "Verhaltensweisen"],
    },

    /* =========================================================================
     * HR 4.1: Beide Hauptformen der Skulpturverfahren & Einsatzmöglichkeiten (5)
     * ========================================================================= */
    {
      id: "ps12-hr4-q01",
      goalId: "hr4-1",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 5,
      pageLabel: "HR Teil 4 · S. 5–7",
      type: "single",
      prompt:
        "Welchen theoretischen Hintergrund veranschaulicht das auf Folie S. 5–6 genannte Heider-Simmel-Experiment (1944) für den Einsatz von Skulpturverfahren?",
      options: [
        "Menschen können soziale Beziehungen nur über ausführliche verbale Sprache erfassen, nicht über räumliche Bewegungen.",
        "Menschen deuten nonverbale und räumliche Hinweise spontan sozial — deshalb sind Skulpturen gut anschlussfähig.",
        "Geometrische Figuren rufen im Gruppensetting stets eine stärkere Problemtrance hervor als lebende Personen.",
        "Nur Kinder im Vorschulalter können mit symbolischen Beziehungsdarstellungen wie Figuren oder Puppen arbeiten.",
        "Das Experiment belegte erstmals die Wirksamkeit von Bert Hellingers Familienstellen.",
      ],
      answer: 1,
      explanation:
        "Folien S. 5–6 begründen Skulpturverfahren evolutionär und entwicklungspsychologisch (Heider-Simmel-Experiment, 1944): Schon aus minimalen nonverbalen/räumlichen Informationen ziehen Menschen intuitiv Rückschlüsse auf Nähe, Abwendung und Dominanz; symbolische Darstellungen (Genogramm, Familie in Tieren, Sandspiel, Skulptur) sind daher universell anschlussfähig.",
      searchTerms: ["Heider-Simmel", "nonverbalen", "symbolische Darstellungen", "Skulpturverfahren"],
    },
    {
      id: "ps12-hr4-q02",
      goalId: "hr4-1",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 7,
      pageLabel: "HR Teil 4 · S. 7",
      type: "single",
      prompt:
        "Welche beiden Hauptformen der Skulpturverfahren unterscheidet die Systemische Therapie (S. 7) und welche allgemeinen Wirkfaktoren werden über den IST- bzw. SOLL-Zustand primär angesprochen?",
      options: [
        "Verbale vs. schriftliche Skulptur — IST dient der Diagnostik, SOLL der Medikationsplanung.",
        "Lebende Skulptur und Figuren-/Objektskulptur — IST macht Muster erlebbar, SOLL erprobt Veränderung symbolisch.",
        "Systemische Aufstellung nach Hellinger vs. Hypnotherapie — beide verzichten bewusst auf einen SOLL-Zustand.",
        "Genogramm vs. Familienbrett — nur im Gruppensetting einsetzbar.",
        "Inside-Out-Skulptur vs. Outside-In-Skulptur — nur bei Paaren indiziert.",
      ],
      answer: 1,
      explanation:
        "Folie S. 7 nennt Virginia Satir als zentrale Begründerin und unterscheidet die zwei Hauptformen: (1) «Lebende Skulpturen» (mit anwesender Familie in persona ODER mit Stellvertreter:innen) und (2) Skulpturen mit Figuren/Objekten. Typisch ist die Abfolge IST-Zustand (Problem-/Ressourcenaktivierung, Klärung) → SOLL-Zustand (symbolische Erprobung → Klärung & Problembewältigung).",
      searchTerms: ["Lebende Skulpturen", "Figuren/Objekten", "IST-Zustand", "SOLL-Zustand", "Satir"],
    },
    {
      id: "ps12-hr4-q03",
      goalId: "hr4-1",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 6,
      pageLabel: "HR Teil 4 · S. 6–8",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zum theoretischen Hintergrund und den Grundlagen von Skulpturverfahren.",
      statements: [
        {
          text: "Zu den Methoden symbolischer Beziehungsdarstellung in der Psychotherapie zählen neben Skulpturverfahren auch Genogramm, Malen/Zeichnen (z. B. «Familie in Tieren») und Sandspieltherapie.",
          correct: true,
          reason:
            "Richtig (S. 6): Genau diese vier Methoden werden als Beispiele symbolischer Beziehungsdarstellung aufgeführt.",
        },
        {
          text: "Eine «lebende Skulptur» kann ausschliesslich mit der tatsächlich anwesenden Herkunftsfamilie (in persona) durchgeführt werden, niemals mit Stellvertreter:innen.",
          correct: false,
          reason:
            "Falsch (S. 7 & 10): Lebende Skulpturen können sowohl mit der anwesenden Familie (in persona) als auch mit stellvertretenden Personen (z. B. Gruppen, Supervision, Selbsterfahrung) aufgestellt werden.",
        },
        {
          text: "Virginia Satir gilt als zentrale Begründerin von Skulpturverfahren und verband sie mit ihren 4 Stress-/Kommunikationsmustern mit dem Ziel Kongruenz.",
          correct: true,
          reason:
            "Richtig (S. 7–8): Satirs Familienskulptur und ihre 4 Kommunikationsmuster bilden das historische Fundament.",
        },
        {
          text: "Im SOLL-Zustand einer Skulptur werden gewünschte Veränderungen symbolisch erprobt, was vor allem Klärung und Problembewältigung anspricht.",
          correct: true,
          reason:
            "Richtig (S. 7): IST → Problem-/Ressourcenaktivierung & Klärung; SOLL → Klärung & Problembewältigung.",
        },
      ],
      explanation:
        "Skulpturverfahren (S. 5–8) nutzen unsere intuitive nonverbale Beziehungswahrnehmung, gehen massgeblich auf Virginia Satir zurück und verbinden im IST- und SOLL-Zustand Diagnostik, Erleben und Veränderungserprobung.",
      searchTerms: ["Familie in Tieren", "Sandspieltherapie", "in persona", "Problembewältigung"],
    },
    {
      id: "ps12-hr4-q04",
      goalId: "hr4-1",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 6,
      pageLabel: "HR Teil 4 · S. 6–7 & 14",
      type: "match",
      prompt:
        "Ordnen Sie jedes therapeutische Setting bzw. Ziel der am besten passenden symbolischen Darstellungsform (S. 6–7 & 14) zu.",
      pairs: [
        {
          left: "Eine vierköpfige Familie ist vollständig im Raum und soll ihre erlebten Distanzen und Körperhaltungen direkt leiblich spüren.",
          right: "Lebende Skulptur (in persona)",
        },
        {
          left: "Eine Einzelperson arbeitet in einer Selbsterfahrungs- oder Supervisionsgruppe ihre Drei-Generationen-Familie szenisch mit anderen Teilnehmenden auf.",
          right: "Lebende Skulptur mit Stellvertreter:innen (z. B. Familienrekonstruktion)",
        },
        {
          left: "Eine Klientin im Einzelsetting möchte rasch und niedrigschwellig innere Repräsentationen ihres Arbeitsteams oder ihrer Familie auf dem Tisch visualisieren.",
          right: "Skulptur mit Figuren oder Objekten",
        },
        {
          left: "Ein Kind drückt Beziehungsqualitäten zeichnerisch aus, indem es Familienmitglieder als verschiedene Tierarten darstellt.",
          right: "Malen / Zeichnen (z. B. «Familie in Tieren»)",
        },
      ],
      options: [
        "Lebende Skulptur (in persona)",
        "Lebende Skulptur mit Stellvertreter:innen (z. B. Familienrekonstruktion)",
        "Skulptur mit Figuren oder Objekten",
        "Malen / Zeichnen (z. B. «Familie in Tieren»)",
      ],
      explanation:
        "Je nach Setting und Ziel stehen verschiedene symbolische Verfahren zur Verfügung (S. 6–7, 10, 14): lebende Skulptur in persona, Stellvertreter-Skulptur im Gruppensetting, Figuren-/Objektskulptur (ideal im Einzel- und Mehrpersonensetting) sowie projektives Zeichnen wie «Familie in Tieren».",
      searchTerms: ["in persona", "Stellvertreter", "Figuren oder Objekten", "Familie in Tieren"],
    },
    {
      id: "ps12-hr4-q05",
      goalId: "hr4-1",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 7,
      pageLabel: "HR Teil 4 · S. 7 & 11",
      type: "single",
      prompt:
        "Welche Aussage zu den Skulpturverfahren in der Systemischen Psychotherapie ist NICHT korrekt?",
      options: [
        "Eine Familienskulptur zeigt nicht objektiv, wie eine Familie «ist», sondern wie Beziehungen von einer bestimmten Person wahrgenommen und erlebt werden.",
        "Typischerweise werden im Prozess zunächst der IST-Zustand und anschliessend ein gewünschter SOLL-Zustand erarbeitet.",
        "Die Familienaufstellung nach Bert Hellinger gilt in den systemischen Fachverbänden als wissenschaftlich fundiertes Kernverfahren.",
        "Die zwei Hauptformen sind «lebende Skulpturen» und Skulpturen mit Figuren oder Objekten.",
        "Skulpturverfahren verschränken Diagnostik und Intervention eng miteinander und liefern schnelle Orientierung.",
      ],
      answer: 2,
      explanation:
        "Wie auch im Original-Mentimeter geprüft (S. 7, 11–12): Aussage C ist falsch — Bert Hellingers Familienstellen wird wegen fragwürdiger, empirisch nicht belegter Annahmen und dogmatischer/destruktiver Äusserungen klar von systemischen Skulpturverfahren abgegrenzt; systemische Fachverbände haben sich ausdrücklich davon distanziert.",
      searchTerms: ["Hellinger", "Skulpturverfahren", "objektiv", "IST-Zustand"],
    },

    /* =========================================================================
     * HR 4.2: Vorgehen & Wirkungsweise der «lebenden Skulptur» inkl. Hellinger (6)
     * ========================================================================= */
    {
      id: "ps12-hr4-q06",
      goalId: "hr4-2",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 9,
      pageLabel: "HR Teil 4 · S. 9",
      type: "match",
      prompt:
        "Ordnen Sie jedes räumlich-körperliche Gestaltungselement der lebenden Familienskulptur (S. 9) seiner symbolischen Bedeutung zu.",
      pairs: [
        {
          left: "Wie nahe oder weit entfernt die Bildhauer:in zwei Familienmitglieder im Raum platziert.",
          right: "Emotionale Nähe und Distanz",
        },
        {
          left: "Eine Person steht auf einem Stuhl, während eine andere kniet oder am Boden sitzt.",
          right: "Hierarchische Strukturierung (Macht)",
        },
        {
          left: "Zugewandter oder abgewandter Blick, ausgestreckte Arme, verschränkte Hände und Gesichtsausdruck.",
          right: "Differenzierte Beziehungsqualitäten (z. B. Zuneigung, Ärger)",
        },
        {
          left: "Die Bildhauer:in ordnet sich ganz zum Schluss selbst in das gestellte Bild ein und alle verharren kurz still, um Empfindungen wahrzunehmen.",
          right: "Vervollständigung und Erleben des IST-Zustands",
        },
      ],
      options: [
        "Emotionale Nähe und Distanz",
        "Hierarchische Strukturierung (Macht)",
        "Differenzierte Beziehungsqualitäten (z. B. Zuneigung, Ärger)",
        "Vervollständigung und Erleben des IST-Zustands",
      ],
      explanation:
        "Folie S. 9 nennt die exakten Grundelemente der lebenden Familienskulptur: räumlicher Abstand = emotionale Nähe; Oben/Unten = Hierarchie/Macht; Mimik, Blickrichtung und Gestik = differenzierte Beziehungsstrukturen; am Schluss stellt sich die Bildhauer:in selbst dazu, alle verharren im IST-Zustand und werden zu ihren Empfindungen befragt, gefolgt vom SOLL-Wunschbild.",
      searchTerms: ["Bildhauer", "Oben/unten", "Mimik", "IST-Zustand", "SOLL-Zustand"],
    },
    {
      id: "ps12-hr4-q07",
      goalId: "hr4-2",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 10,
      pageLabel: "HR Teil 4 · S. 10",
      type: "match",
      prompt:
        "Ordnen Sie jede klinische Variation der Familienskulptur der passenden Erweiterungsform auf Folie S. 10 zu.",
      pairs: [
        {
          left: "Ein Familienmitglied formt die Skulptur aus seiner eigenen subjektiven Innensicht.",
          right: "Inside-Out-Perspektive",
        },
        {
          left: "Die Therapeutin bringt ergänzend ihre eigene Wahrnehmung der Beziehungsdynamik als hypothetisches Bild ein.",
          right: "Outside-In-Perspektive",
        },
        {
          left: "Alle anwesenden Familienmitglieder suchen sich gleichzeitig ihren eigenen Platz so, wie sie ihre Beziehungen im Moment erleben.",
          right: "Simultan-Skulptur",
        },
        {
          left: "Ein leerer Stuhl oder ein schwerer Tisch wird in das Bild integriert, um eine verstorbene Grossmutter, eine schwere Erkrankung oder ein Symptom darzustellen.",
          right: "Symbolische Einbeziehung Nicht-Anwesender / Ereignisse / Symptome",
        },
      ],
      options: [
        "Inside-Out-Perspektive",
        "Outside-In-Perspektive",
        "Simultan-Skulptur",
        "Symbolische Einbeziehung Nicht-Anwesender / Ereignisse / Symptome",
      ],
      explanation:
        "Folie S. 10 führt diese wichtigen Erweiterungen der Familienskulptur auf: Stellvertreter im Gruppensetting (z. B. Familienrekonstruktion, SySt Institut), Inside-Out- vs. Outside-In-Perspektive, Simultan-Skulptur sowie symbolische Einbeziehung nicht anwesender Personen, Ereignisse, Krankheiten oder Symptome (z. B. durch Möbelstücke).",
      searchTerms: ["Inside-Out", "Outside-In", "Simultan Skulptur", "Möbelstücke"],
    },
    {
      id: "ps12-hr4-q08",
      goalId: "hr4-2",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 11,
      pageLabel: "HR Teil 4 · S. 11",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden klinisch-ethischen Hinweise zum Einsatz der lebenden Familienskulptur (S. 11).",
      statements: [
        {
          text: "Eine Familienskulptur zeigt nicht objektiv, wie eine Familie ist, sondern wie Beziehungen aus der Sicht einer bestimmten Person wahrgenommen und erlebt werden.",
          correct: true,
          reason:
            "Richtig (S. 11): Sie bleibt stets eine subjektive Wirklichkeitskonstruktion (konstruktivistische Haltung).",
        },
        {
          text: "Da die Familienskulptur bestimmte verbale Widerstandsformen unterlaufen kann, muss die Therapeutin besonders sorgfältig darauf achten, die Integrität der Familie zu wahren.",
          correct: true,
          reason:
            "Richtig (S. 11): Gerade wegen ihrer hohen emotionalen Intensität verlangt die Methode besondere Achtsamkeit und Schutz der Integrität.",
        },
        {
          text: "Die Methode sollte möglichst konfrontativ eingesetzt werden, um bei den Eltern gezielt Schuldgefühle auszulösen und rasche Einsicht zu erzwingen.",
          correct: false,
          reason:
            "Falsch (S. 11): Die Folie warnt ausdrücklich: «Methode umsichtig und systemisch (bescheiden, hypothetisierend) einsetzen, soll nicht Schuldgefühle induzieren oder verstärken.»",
        },
        {
          text: "Problematische Muster, die in einer Skulptur sichtbar werden, können sowohl Bedingungen als auch Folgen individueller Störungen sein.",
          correct: true,
          reason:
            "Richtig (S. 11): Dies entspricht der zirkulären Perspektive statt einseitiger Schuldzuweisung.",
        },
      ],
      explanation:
        "Folie S. 11 betont trotz der hohen Wirksamkeit der Familienskulptur vier unverzichtbare Vorsichtsmassnahmen: bescheiden-hypothetisierender Einsatz ohne Schuldinduktion, Subjektivität des Bildes, Zirkularität von Muster und Störung sowie Wahrung der familiären Integrität.",
      searchTerms: ["Widerstandsformen", "Integrität", "Schuldgefühle", "hypothetisierend"],
    },
    {
      id: "ps12-hr4-q09",
      goalId: "hr4-2",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 12,
      pageLabel: "HR Teil 4 · S. 12",
      type: "single",
      prompt:
        "Aus welchen Gründen haben sich systemische Fachverbände gemäss Folie S. 12 ausdrücklich von Bert Hellingers Familienaufstellung/Familienstellen distanziert?",
      options: [
        "Weil Hellinger ausschliesslich mit Playmobilfiguren statt mit menschlichen Stellvertreter:innen arbeitete.",
        "Wegen fehlender empirischer Basis der Annahmen sowie dogmatischer, teils destruktiver Aussagen Hellingers.",
        "Weil das Verfahren in den 1990er-Jahren kaum Bekanntheit erlangte und zu selten angewendet wurde.",
        "Weil Hellinger jede Form von Stellvertreterarbeit im Gruppensetting ablehnte.",
        "Weil sein Ansatz zu bescheiden und zu konstruktivistisch war, um klinische Wirkung zu entfalten.",
      ],
      answer: 1,
      explanation:
        "Folie S. 12 grenzt Hellingers Familienstellen (ab den 1990er-Jahren populär) klar ab: (1) theoretische Annahmen sind wissenschaftlich fragwürdig und empirisch nicht ausreichend belegt, (2) dogmatische, teilweise destruktive Äusserungen (z. B. zu Frauen und Geschlechterrollen) → (3) systemische Fachverbände haben sich ausdrücklich distanziert.",
      searchTerms: ["Hellinger", "Familienstellen", "Fachverbände", "Geschlechterrollen", "dogmatische"],
    },
    {
      id: "ps12-hr4-q10",
      goalId: "hr4-2",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 9,
      pageLabel: "HR Teil 4 · S. 9",
      type: "single",
      prompt:
        "An welcher Stelle im typischen Ablauf einer lebenden Familienskulptur (S. 9) positioniert sich die «Bildhauer:in» selbst im Raum?",
      options: [
        "Ganz zu Beginn, bevor die anderen Familienmitglieder aufgestellt werden.",
        "Am Schluss der Aufstellung, bevor alle im IST-Zustand verharren und nachspüren.",
        "Überhaupt nicht — die Bildhauer:in beobachtet stets nur von ausserhalb des Bildes.",
        "Erst nach Abschluss der Sitzung im schriftlichen Rückblick.",
        "Nur im SOLL-Zustand, niemals im IST-Zustand.",
      ],
      answer: 1,
      explanation:
        "Gemäss Folie S. 9 platziert die Bildhauer:in zuerst die übrigen Familienmitglieder (Abstand, Oben/Unten, Mimik/Blickrichtung/Gestik) und wird AM SCHLUSS gebeten, sich selbst dazu zu stellen; danach verharren alle in der Position und nehmen ihre Empfindungen wahr (IST), bevor das Wunschbild (SOLL) gestellt und nochmals befragt wird.",
      searchTerms: ["Bildhauer", "selbst dazu zu stellen", "verharren", "Ablauf"],
    },
    {
      id: "ps12-hr4-q11",
      goalId: "hr4-2",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 11,
      pageLabel: "HR Teil 4 · S. 10–11",
      type: "single",
      prompt:
        "Welche persönliche Haltung bzw. Kompetenz der Therapeutin nennt Folie S. 11 ausdrücklich als hilfreiche Voraussetzung für die Skulpturarbeit?",
      options: [
        "Einen streng autoritären, unnahbaren Expertenstatus ohne Humor.",
        "Humorvoll-selbstverständlichen Zugang, kombiniert mit umsichtigem, hypothetisierendem Vorgehen.",
        "Eine strikte Beschränkung auf starre Standard-Aufstellungsprotokolle ohne kreativen Freiraum.",
        "Die Bereitschaft, verdeckte Wahrheiten über die Familie autoritär zu verkünden.",
        "Einen Verzicht auf die Befragung der Beteiligten nach dem Stellen der Skulptur.",
      ],
      answer: 1,
      explanation:
        "Folie S. 11 hebt hervor, dass Skulpturarbeit ohne grossen Aufwand viel kreativen Freiraum bietet und die Therapeutin «einen humorvollen und selbstverständlichen Zugang» sowie eine umsichtige, bescheidene, hypothetisierende Haltung benötigt.",
      searchTerms: ["humorvollen", "selbstverständlichen Zugang", "Fazit", "Familienskulptur"],
    },

    /* =========================================================================
     * HR 4.3: Beziehungen mit Figuren oder Objekten darstellen (5)
     * ========================================================================= */
    {
      id: "ps12-hr4-q12",
      goalId: "hr4-3",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 14,
      pageLabel: "HR Teil 4 · S. 14",
      type: "match",
      prompt:
        "Ordnen Sie jedes visuelle Merkmal einer Skulptur mit Figuren oder Objekten dem passenden Deutungs-Blickwinkel gemäss Folie S. 14 zu.",
      pairs: [
        {
          left: "Zwei Holzfiguren stehen dicht beieinander, während eine dritte Figur ganz am Rand des Bretts positioniert wird.",
          right: "Beziehungsnähe oder Intensität (Nähe und Distanz)",
        },
        {
          left: "Eine Figur blickt eine andere direkt an, während diese sich seitlich wegdreht.",
          right: "Emotionale Qualität (Blickrichtung)",
        },
        {
          left: "Eine deutlich grössere Figur oder eine auf einen Sockel erhöhte Figur überragt die übrigen.",
          right: "Macht und Einfluss (Grössenunterschiede oder Erhöhungen)",
        },
        {
          left: "Die Klientin wählt für den Vater einen Löwen, für die Mutter eine schützende Eule und für sich selbst eine zurückgezogene Schildkröte.",
          right: "Persönlichkeitseigenschaften und Beziehungsqualität (Art der Figur, z. B. Tiere)",
        },
      ],
      options: [
        "Beziehungsnähe oder Intensität (Nähe und Distanz)",
        "Emotionale Qualität (Blickrichtung)",
        "Macht und Einfluss (Grössenunterschiede oder Erhöhungen)",
        "Persönlichkeitseigenschaften und Beziehungsqualität (Art der Figur, z. B. Tiere)",
      ],
      explanation:
        "Folie S. 14 nennt genau diese vier Blickwinkel zur Auswertung von Figuren-/Objektskulpturen: Nähe/Distanz → Beziehungsnähe/Intensität; Blickrichtung → emotionale Qualität; Grössenunterschiede/Erhöhungen → Macht und Einfluss; Art der Figur (z. B. Tiere) → Persönlichkeitseigenschaften und Beziehungsqualität (hilfsbereit, dominant, vermeidend).",
      searchTerms: ["Figuren", "Blickrichtung", "Grössenunterschiede", "Art der Figur", "Tiere"],
    },
    {
      id: "ps12-hr4-q13",
      goalId: "hr4-3",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 15,
      pageLabel: "HR Teil 4 · S. 15",
      type: "single",
      prompt:
        "Welche beiden evaluierten und auch quantitativ auswertbaren Verfahren für Skulpturen mit Figuren nennt Folie S. 15 ausdrücklich?",
      options: [
        "AMDP und OPD-3",
        "Familiensystem-Test (FAST) und Playmobil-Familienskulptur (FSPlay)",
        "RLI nach Schiepek und GAS (Goal Attainment Scaling)",
        "SYMPA und Open Dialogue",
        "Internal Family Systems (IFS) und Ego-State-Test",
      ],
      answer: 1,
      explanation:
        "Folie S. 15 nennt exakt zwei evaluierte, auch quantitativ auswertbare Verfahren: (1) Familiensystem-Test (FAST) und (2) Familienskulptur mit Playmobilfiguren (FSPlay).",
      searchTerms: ["FAST", "Familiensystem-Test", "FSPlay", "Playmobilfiguren", "quantitativ"],
    },
    {
      id: "ps12-hr4-q14",
      goalId: "hr4-3",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 14,
      pageLabel: "HR Teil 4 · S. 14–16",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Skulpturarbeit mit Figuren oder Objekten (S. 14–16).",
      statements: [
        {
          text: "Sie ermöglicht es, innere Repräsentationen des sozialen Kontexts (z. B. Familie oder Arbeitsteam) symbolisch darzustellen.",
          correct: true,
          reason:
            "Richtig (S. 14): Dadurch werden komplexe Beziehungsvorstellungen sichtbar und besprechbar.",
        },
        {
          text: "Skulpturen mit Figuren eignen sich ausschliesslich für die Einzeltherapie und sind im Paar-, Familien- oder Teamsetting unbrauchbar.",
          correct: false,
          reason:
            "Falsch (S. 14): Sie können ausdrücklich sowohl im Einzel- als auch im Mehrpersonensetting (Paare, Familie, Teams) gut angewendet werden.",
        },
        {
          text: "Der typische dreischrittige Ablauf umfasst: (1) Auswahl der Figuren/Objekte, (2) aktuelle Skulptur (IST-Zustand) und (3) Erarbeiten des Wunschbildes (SOLL-Zustand).",
          correct: true,
          reason:
            "Richtig (S. 16): Genau dieser Ablauf steht auf Folie S. 16.",
        },
        {
          text: "Verfahren wie FAST und FSPlay lassen sich nicht nur qualitativ im Gespräch nutzen, sondern sind auch evaluiert und quantitativ auswertbar.",
          correct: true,
          reason:
            "Richtig (S. 15): Genau diese empirische Fundierung hebt Folie S. 15 hervor.",
        },
      ],
      explanation:
        "Die Skulptur mit Figuren/Objekten (S. 14–16) macht innere Repräsentationen im Einzel- und Mehrpersonensetting rasch zugänglich, folgt dem Schema Figurenwahl → IST → SOLL und ist über FAST und FSPlay auch empirisch evaluiert.",
      searchTerms: ["innere Repräsentationen", "FAST", "FSPlay", "Ablauf"],
    },
    {
      id: "ps12-hr4-q15",
      goalId: "hr4-3",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 16,
      pageLabel: "HR Teil 4 · S. 14 & 16",
      type: "single",
      prompt:
        "Worin liegt ein besonderer klinischer Vorteil der Arbeit mit Figuren oder Objekten gegenüber der lebenden Familienskulptur (S. 14 & 16)?",
      options: [
        "Sie erfordert keine therapeutische Begleitung und kann ohne Rücksprache automatisch diagnostiziert werden.",
        "Sie macht innere Systemrepräsentationen sichtbar und veränderbar — auch wenn andere nicht anwesend sind.",
        "Sie bildet familiäre Machtstrukturen objektiv und unabhängig von der subjektiven Wahrnehmung ab.",
        "Sie verzichtet auf den Vergleich zwischen IST- und SOLL-Zustand und spart dadurch Zeit.",
        "Sie erlaubt es, auf die Wahl von Blickrichtungen und Distanzen zu verzichten.",
      ],
      answer: 1,
      explanation:
        "Während die lebende Familienskulptur in persona anwesende Familienmitglieder (oder eine Gruppe von Stellvertreter:innen) braucht, lassen sich mit Figuren/Objekten (S. 14) innere Repräsentationen von Familie oder Arbeitsteam niedrigschwellig sowohl im Einzelsetting als auch im Mehrpersonensetting darstellen und vom IST zum SOLL weiterentwickeln.",
      searchTerms: ["Einzel- und Mehrpersonensetting", "innere Repräsentationen", "Figuren"],
    },
    {
      id: "ps12-hr4-q16",
      goalId: "hr4-3",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 14,
      pageLabel: "HR Teil 4 · S. 14 & 16",
      type: "single",
      prompt:
        "Eine Klientin stellt im Einzelsetting ihr Arbeitsteam mit Tierfiguren auf: Die Abteilungsleiterin stellt sie als grossen Greifvogel auf einen hohen Holzklotz, sich selbst abgewandt als kleinen Igel in eine Ecke. Welche beiden Dimensionen gemäss Folie S. 14 sind hier besonders augenfällig genutzt?",
      options: [
        "Ausschliesslich das Generationenalter und die biologische Verwandtschaft.",
        "Grösse/Erhöhung (Macht), Figurenart (Beziehungsqualität) sowie Blickrichtung und Distanz (Nähe).",
        "Ausschliesslich die quantitative Normskala des FAST-Tests.",
        "Die 4 A’s der Auftragsklärung (Anlass, Anliegen, Auftrag, Abmachung).",
        "Die 4 Kommunikationsmuster nach Virginia Satir ohne räumliche Dimension.",
      ],
      answer: 1,
      explanation:
        "Alle vier auf Folie S. 14 genannten Lesarten greifen hier ineinander: hoher Holzklotz/Grösse (Macht & Einfluss), Tierwahl Greifvogel vs. Igel (Eigenschaften/dominant vs. schützend-vermeidend), abgewandte Blickrichtung (emotionale Qualität) und räumliche Entfernung in der Ecke (Distanz).",
      searchTerms: ["Grössenunterschiede", "Art der Figur", "Blickrichtung", "Nähe und Distanz"],
    },

    /* =========================================================================
     * HR 4.4: Arbeit mit «inneren Anteilen» & das «Systemische» daran (6)
     * ========================================================================= */
    {
      id: "ps12-hr4-q17",
      goalId: "hr4-4",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 20,
      pageLabel: "HR Teil 4 · S. 20",
      type: "match",
      prompt:
        "Ordnen Sie jedes bekannte Konzept zur Arbeit mit inneren Anteilen dem auf Folie S. 20 genannten Autor bzw. Therapieansatz zu.",
      pairs: [
        {
          left: "Inneres Team",
          right: "Friedemann Schulz von Thun",
        },
        {
          left: "Inneres Parlament",
          right: "Hypnosystemische Therapie (Gunther Schmidt)",
        },
        {
          left: "Innere Familie (Internal Family Systems / IFS)",
          right: "Richard Schwartz",
        },
        {
          left: "Inneres Kind",
          right: "Transaktionsanalyse",
        },
        {
          left: "Ego-States (Ego-State-Therapy)",
          right: "John & Helen Watkins (Watkins & Watkins)",
        },
      ],
      options: [
        "Friedemann Schulz von Thun",
        "Hypnosystemische Therapie (Gunther Schmidt)",
        "Richard Schwartz",
        "Transaktionsanalyse",
        "John & Helen Watkins (Watkins & Watkins)",
      ],
      explanation:
        "Folie S. 20 listet genau diese fünf verwandten Zugänge auf: Inneres Team (Schulz von Thun), Inneres Parlament (Hypnosystemische Therapie, Schmidt), Innere Familie (Internal Family Systems, Schwartz), Inneres Kind (Transaktionsanalyse) und Ego-States (Watkins & Watkins).",
      searchTerms: ["Inneres Team", "Inneres Parlament", "IFS", "Schwartz", "Watkins"],
    },
    {
      id: "ps12-hr4-q18",
      goalId: "hr4-4",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 22,
      pageLabel: "HR Teil 4 · S. 22",
      type: "single",
      prompt:
        "Bei welchem Störungsbild ist die Arbeit mit «inneren Anteilen» gemäss Folie S. 22 ausdrücklich NICHT indiziert?",
      options: [
        "Bei depressiven Episoden mit starkem inneren Kritiker",
        "Bei traumatischen Erfahrungen bzw. posttraumatischer Belastungsstörung",
        "Bei psychosomatischen Störungen",
        "Bei akuter Psychose bzw. Schizophrenie",
        "Bei Beziehungskonflikten mit Ambivalenz im Einzelsetting",
      ],
      answer: 3,
      explanation:
        "Folie S. 22 (vgl. Original-Mentimeter) hält klar fest: Die Arbeit mit inneren Anteilen bietet sich bei fast allen Fragestellungen an — insbesondere auch bei traumatischen Erfahrungen in der Vergangenheit —, ist aber «nur bei akuter Psychose nicht indiziert!»",
      searchTerms: ["akuter Psychose", "nicht indiziert", "traumatischen Erfahrungen", "inneren Anteilen"],
    },
    {
      id: "ps12-hr4-q19",
      goalId: "hr4-4",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 21,
      pageLabel: "HR Teil 4 · S. 19 & 21",
      type: "single",
      prompt:
        "Was genau macht gemäss Folie S. 21 das «Systemische» an der Arbeit mit inneren Anteilen aus?",
      options: [
        "Der Versuch, objektiv existierende, neurobiologisch getrennte Persönlichkeitsanteile wissenschaftlich nachzuweisen.",
        "Die gezielte Bekämpfung und Auslöschung «schlechter» oder destruktiver Persönlichkeitsanteile.",
        "Übertragung von Mehrpersonen-Kompetenzen aufs innere System mit konstruktivistischer, ressourcenorientierter Haltung.",
        "Die Pflicht, alle Familienmitglieder in den Raum zu holen, damit diese die inneren Anteile der Patientin spielen.",
        "Die ausschliessliche Anwendung von standardisierten Fragebögen zur Ego-State-Diagnostik.",
      ],
      answer: 2,
      explanation:
        "Folie S. 21 benennt präzise, was das Systemische an der Anteile-Arbeit ist: (1) Übertragung der im Mehrpersonensetting erlernten systemischen Fertigkeiten auf Teilpersönlichkeiten, (2) konstruktivistische Haltung (keine «wirklich-wirklichen» Anteile objektiv entdecken, sondern am relevanten Erleben / Kundenorientierung ansetzen) und (3) Ressourcenorientierung (gute Absicht auch destruktiv wirkender Anteile würdigen → «no bad parts»; Haltung der Integration statt Bekämpfung, S. 19).",
      searchTerms: ["Das Systemische", "no bad parts", "wirklich-wirkliche", "Integration"],
    },
    {
      id: "ps12-hr4-q20",
      goalId: "hr4-4",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 22,
      pageLabel: "HR Teil 4 · S. 22",
      type: "match",
      prompt:
        "Ordnen Sie jede Beschreibung dem exakt passenden der 4 Ablauf-Schritte der klinischen Arbeit mit inneren Anteilen (S. 22) zu.",
      pairs: [
        {
          left: "Gemeinsames Verständnis aufbauen, dass die menschliche Persönlichkeit aus verschiedenen inneren Stimmen und Teilpersönlichkeiten besteht.",
          right: "Schritt 1: Einführung des Konzepts eines «multiplen Selbst»",
        },
        {
          left: "Behutsame Annäherung und Wahrnehmung insbesondere jener Anteile, die bisher abgelehnt wurden (z. B. bedürftige oder verletzliche Seiten).",
          right: "Schritt 2: Unterstützung bei der Kontaktaufnahme",
        },
        {
          left: "Aufbau einer übergeordneten inneren Führungsinstanz (Self-Leadership), die nach Anhörung aller Stimmen besonnen Entscheidungen trifft.",
          right: "Schritt 3: Konstruktion einer «Vorsitzenden» / «Teamleitenden»",
        },
        {
          left: "Förderung von Dialog, Versöhnung und Kooperation zwischen den Teilpersönlichkeiten und der inneren Leitung («Familientherapie mit inneren Anteilen»).",
          right: "Schritt 4: In-Beziehung-Bringen der Anteile",
        },
      ],
      options: [
        "Schritt 1: Einführung des Konzepts eines «multiplen Selbst»",
        "Schritt 2: Unterstützung bei der Kontaktaufnahme",
        "Schritt 3: Konstruktion einer «Vorsitzenden» / «Teamleitenden»",
        "Schritt 4: In-Beziehung-Bringen der Anteile",
      ],
      explanation:
        "Folie S. 22 strukturiert die klinische Praxis in genau diese vier Schritte: (1) Einführung «multiples Selbst», (2) Kontaktaufnahme (besonders zu abgelehnten/verletzlichen Anteilen), (3) Konstruktion einer «Vorsitzenden» / «Teamleitenden» (Self-Leadership, IFS) und (4) In-Beziehung-Bringen (Versöhnung, Kooperation — «Familientherapie» mit inneren Anteilen).",
      searchTerms: ["multiplen Selbst", "Vorsitzenden", "self-leadership", "In-Beziehung-Bringen"],
    },
    {
      id: "ps12-hr4-q21",
      goalId: "hr4-4",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 23,
      pageLabel: "HR Teil 4 · S. 22–23",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur praktischen Umsetzung der Arbeit mit inneren Anteilen (S. 19 & 22–23).",
      statements: [
        {
          text: "Die beiden wichtigsten auf Folie S. 23 genannten Methodengruppen für die innere Beziehungsarbeit sind Imaginationstechniken (z. B. Konferenztisch) und Externalisierungstechniken (z. B. Figuren/Objekte oder Stühlearbeit).",
          correct: true,
          reason:
            "Richtig (S. 23): Beide Wege machen die Dynamik zwischen den inneren Anteilen konkret erleb- und gestaltbar.",
        },
        {
          text: "Bei traumatischen Erfahrungen in der Vergangenheit der Patient:in gilt die Arbeit mit inneren Anteilen als grundsätzlich kontraindiziert.",
          correct: false,
          reason:
            "Falsch (S. 22): Sie ist im Gegenteil «insbesondere geeignet bei traumatischen Erfahrungen»; kontraindiziert ist sie nur bei akuter Psychose.",
        },
        {
          text: "Durch alltagssprachliche Bilder wie den «inneren Schweinehund» oder den «inneren Kritiker» ist das Konzept für viele Menschen leicht anschlussfähig.",
          correct: true,
          reason:
            "Richtig (S. 19): Die Verankerung in der Alltagssprache erleichtert den Einstieg erheblich.",
        },
        {
          text: "Die «Vorsitzende» bzw. «Teamleitende» (Self-Leadership) soll unangenehme Anteile stummschalten, ohne sie anzuhören.",
          correct: false,
          reason:
            "Falsch (S. 19 & 22): Die Vorsitzende trifft Entscheidungen, NACHDEM sie die unterschiedlichen Stimmen gehört hat — Leitprinzip ist Integration statt Bekämpfung.",
        },
      ],
      explanation:
        "Die innere Beziehungsarbeit (S. 19–23) arbeitet integrativ («no bad parts»), nutzt Imagination (Konferenztisch) und Externalisierung (Figuren, Stühlearbeit), eignet sich besonders auch bei Trauma und ist nur bei akuter Psychose kontraindiziert.",
      searchTerms: ["Imaginationstechniken", "Konferenztisch", "Externalisierungstechniken", "Stühlearbeit"],
    },
    {
      id: "ps12-hr4-q22",
      goalId: "hr4-4",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 23,
      pageLabel: "HR Teil 4 · S. 23",
      type: "single",
      prompt:
        "Eine Therapeutin bittet ihren Klienten, für seinen «strengen Antreiber», seine «erschöpfte Seite» und seine «kluge Teamleiterin» jeweils einen eigenen Stuhl im Raum aufzustellen und die Positionen nacheinander einzunehmen. Welcher Methodengruppe nach Folie S. 23 entspricht dieses Vorgehen?",
      options: [
        "Imaginationstechnik mit geschlossenen Augen am inneren Konferenztisch",
        "Externalisierungstechnik (hier Stühlearbeit neben Figuren/Objekten)",
        "Quantitative Strukturdiagnostik nach dem FAST-Verfahren",
        "Paradoxe Symptomverschreibung nach dem MRI-Ansatz",
        "Multifamilientherapeutische Gruppenintervention nach Eia Asen",
      ],
      answer: 1,
      explanation:
        "Folie S. 23 unterscheidet für die «innere Beziehungsarbeit» zwei wichtige Methoden: (1) Imaginationstechniken (z. B. innerer Konferenztisch mit geschlossenen Augen) und (2) Externalisierungstechniken (Skulpturen mit Objekten/Figuren oder Stühlearbeit).",
      searchTerms: ["Externalisierungstechniken", "Stühlearbeit", "Imaginationstechniken"],
    },

    /* =========================================================================
     * HR 4.5: Verschiedene Settings der Systemischen Therapie (6)
     * ========================================================================= */
    {
      id: "ps12-hr4-q23",
      goalId: "hr4-5",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 26,
      pageLabel: "HR Teil 4 · S. 25–27",
      type: "single",
      prompt:
        "Wie begründet die Vorlesung (S. 25–27) anhand des «fraktalen Aufbaus von Systemen», dass Systemische Therapie nicht nur in Familien, sondern auch im Einzelsetting, in Paaren, Gruppen und Helfersystemen wirksam ist?",
      options: [
        "Weil jedes Individuum im Einzelsetting gezwungen wird, seine Familie mindestens dreimal einzuladen.",
        "Weil Systemdynamiken fraktal auf allen Ebenen wirken — intrapsychisch, in Dyaden, Familien und Gruppen.",
        "Weil im Einzelsetting auf systemische Methoden verzichtet und stattdessen klassische Psychoanalyse angewendet wird.",
        "Weil der Begriff «fraktal» bedeutet, dass nur grössere Gruppen ab 6 Familien als echte Systeme gelten.",
        "Weil Paare und Einzelpersonen exakt identische Interventionen ohne Anpassung benötigen.",
      ],
      answer: 1,
      explanation:
        "Folien S. 25–26 nutzen das Prinzip des fraktalen Aufbaus: Systemdynamiken (Synergetik, Generische Prinzipien) wirken auf allen Systemebenen — intrapsychisch (z. B. innere Anteile), in Dyaden (Paare), in Familien, Gruppen und komplexen Helfersystemen. Systemische Haltung und Methodik sind daher auf jeder Ebene wirksam.",
      searchTerms: ["fraktal", "Systemebenen", "intrapsychisch", "Settings"],
    },
    {
      id: "ps12-hr4-q24",
      goalId: "hr4-5",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 27,
      pageLabel: "HR Teil 4 · S. 27",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Entwicklung und Methodik der Systemischen Einzeltherapie (S. 27).",
      statements: [
        {
          text: "Zu den vier genannten Treibern der Entwicklung hin zum Einzelsetting gehören die konstruktivistische Wende, der stärkere Fokus auf allgemeine Wirkfaktoren, Erkenntnisse aus der Synergetik und die Integration bindungstheoretischer Konzepte.",
          correct: true,
          reason:
            "Richtig (S. 27): Genau diese vier historischen/fachlichen Treiber sind auf Folie S. 27 aufgeführt.",
        },
        {
          text: "Systemische Einzeltherapie kommt ohne typisch systemische Methoden aus, weil Genogrammarbeit, zirkuläres Fragen und Skulpturen nur mit mehreren anwesenden Personen funktionieren.",
          correct: false,
          reason:
            "Falsch (S. 27): Als bewährte Methoden der Einzeltherapie werden ausdrücklich Genogrammarbeit, Ressourcenaktivierung/Reframing, Systemisches Fragen, Skulpturarbeit mit Figuren/Objekten und die Arbeit mit inneren Anteilen genannt.",
        },
        {
          text: "Während Systemische Therapie lange als Synonym für Familientherapie galt, ist das Familiensetting heute kein zwingendes Merkmal mehr.",
          correct: true,
          reason:
            "Richtig (S. 27): Das systemische Verständnis definiert sich über Haltung und Perspektive, nicht über die Anzahl Stühle im Raum.",
        },
        {
          text: "Die Arbeit mit inneren Anteilen zählt ausdrücklich zu den bewährten Methoden der Systemischen Einzeltherapie.",
          correct: true,
          reason:
            "Richtig (S. 27): Sie überträgt systemische Mehrpersonen-Kompetenzen auf das innere System.",
        },
      ],
      explanation:
        "Folie S. 27 zeigt, warum die Systemische Einzeltherapie heute fest etabliert ist (4 Treiber: konstruktivistische Wende, allgemeine Wirkfaktoren, Synergetik, Bindungstheorie) und welche systemischen Kernmethoden sich im Einzelsetting besonders bewährt haben.",
      searchTerms: ["Systemische Einzeltherapie", "Treiber", "bindungstheoretischer", "Methoden"],
    },
    {
      id: "ps12-hr4-q25",
      goalId: "hr4-5",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 28,
      pageLabel: "HR Teil 4 · S. 28–30",
      type: "single",
      prompt:
        "Welche drei zentralen Prinzipien hebt Folie S. 28 speziell für die Systemische Paartherapie hervor?",
      options: [
        "Rettung der Ehe um jeden Preis, lineare Schuldklärung und Einzelgespräche ohne Wissen des Partners.",
        "Allparteilichkeit, Neutralität bezüglich Beziehungsformen/Zielen und zirkuläre Problembeschreibungen.",
        "Strikte Parteinahme für die stärker leidende Person, Vermeidung von Hypothesen und Verbot von Trennungsgedanken.",
        "Diagnostik nach ICD-10, medikamentöse Einstellung und Verhaltensverträge ohne Beziehungsebene.",
        "Ausschluss der Herkunftsfamilien, ausschliessliche Konfrontation und Verzicht auf Auftragsklärung.",
      ],
      answer: 1,
      explanation:
        "Folie S. 28 nennt exakt drei Schlüsselprinzipien der Systemischen Paartherapie (ergänzt durch das integrative Paartherapie-Modell von Jelloushek auf S. 29): (1) Allparteilichkeit, (2) Neutralität (v. a. bezüglich Beziehungsformen und Therapiezielen — z. B. Bleiben vs. Trennen) und (3) Fokus auf zirkuläre Problembeschreibungen.",
      searchTerms: ["Paartherapie", "Allparteilichkeit", "Neutralität", "Beziehungsformen", "Jelloushek"],
    },
    {
      id: "ps12-hr4-q26",
      goalId: "hr4-5",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 31,
      pageLabel: "HR Teil 4 · S. 31",
      type: "single",
      prompt:
        "Welche Aussage zur Multifamilien- und Paargruppentherapie (nach Eia Asen u. a., S. 31) ist vollständig korrekt?",
      options: [
        "Sie behandelt stets höchstens zwei Familien gleichzeitig und funktioniert am besten, wenn die Familien möglichst völlig unterschiedliche Probleme haben.",
        "6–8 Familien gleichzeitig mit zwei Therapeut:innen, meist halb-offen und am wirksamsten bei ähnlichen Problemen.",
        "Sie schliesst ergänzende Einzel-, Paar- oder Familiensitzungen strikt aus und darf nur ambulant 2 Stunden pro Woche stattfinden.",
        "Sie arbeitet in einem streng geschlossenen Gruppenformat ohne Austausch zwischen erfahrenen und neuen Familien.",
        "Sie verzichtet bewusst auf gruppentherapeutische Wirkfaktoren wie Modelllernen, um Vergleiche zwischen Familien zu vermeiden.",
      ],
      answer: 1,
      explanation:
        "Folie S. 31 beschreibt Eia Asens Multifamilientherapie detailliert: 6–8 (max. 10) Familien/Paare, 2 Therapeut:innen (aktiv + beobachtend), ambulant (2 Std./Woche) bis stationär (6 Std./Tag, 4 Tage/Woche), ergänzende ad-hoc Intra-Familienarbeit, am wirksamsten bei ähnlichen Schwierigkeiten/Störungsbildern, meist halb-offenes Format (Wissenstransfer von Erfahrenen zu Neuen) sowie gruppentherapeutische Wirkfaktoren (gegenseitige Unterstützung, Modelllernen, nicht allein sein).",
      searchTerms: ["Multifamilientherapie", "Eia Asen", "halb-offenes", "6–8", "Modelllernen"],
    },
    {
      id: "ps12-hr4-q27",
      goalId: "hr4-5",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 26,
      pageLabel: "HR Teil 4 · S. 26–32",
      type: "match",
      prompt:
        "Ordnen Sie jedes charakteristische Merkmal dem exakt passenden Setting der Systemischen Therapie (S. 26–32) zu.",
      pairs: [
        {
          left: "Genogramm, Figuren-Skulpturen und Arbeit mit inneren Anteilen; gestützt durch konstruktivistische Wende, Wirkfaktoren, Synergetik und Bindungstheorie.",
          right: "Systemische Einzeltherapie",
        },
        {
          left: "Besondere Neutralität gegenüber Beziehungsformen und Ausgang der Beziehung (z. B. Bleiben oder Trennen) sowie zirkuläre Konfliktbeschreibung (u. a. Jelloushek).",
          right: "Systemische Paartherapie",
        },
        {
          left: "Zentrale historische Wurzel; flexibles Arbeiten mit verschiedenen Subsystemen (Kinder, Elternpaar, Dyaden) unter Verbindung klassischer Kyb-1-Methoden mit moderner Kyb-2-Haltung.",
          right: "Systemische Familientherapie",
        },
        {
          left: "6–8 Familien/Paare mit ähnlichen Problemen im meist halb-offenen Format mit zwei Therapeut:innen und gegenseitigem Modelllernen (Eia Asen).",
          right: "Multifamilien- und Paargruppentherapie",
        },
        {
          left: "Einbezug von Betroffenen, Angehörigen und Institutionen über Trialog, Open Dialogue, Recovery, Therapieversammlungen und selektiven/zurückhaltenden Umgang mit Medikation.",
          right: "Arbeit mit komplexen Helfersystemen",
        },
      ],
      options: [
        "Systemische Einzeltherapie",
        "Systemische Paartherapie",
        "Systemische Familientherapie",
        "Multifamilien- und Paargruppentherapie",
        "Arbeit mit komplexen Helfersystemen",
      ],
      explanation:
        "Folien S. 26–32 fächern die fünf zentralen systemischen Settings mit ihren jeweiligen Besonderheiten auf: Einzeltherapie, Paartherapie, Familientherapie, Multifamilien-/Paargruppentherapie (Eia Asen) und Arbeit mit komplexen Helfersystemen.",
      searchTerms: ["Einzeltherapie", "Paartherapie", "Familientherapie", "Multifamilientherapie", "Helfersystemen"],
    },
    {
      id: "ps12-hr4-q28",
      goalId: "hr4-5",
      unitId: "hr-methoden-settings",
      skriptNum: 4,
      pageStart: 30,
      pageLabel: "HR Teil 4 · S. 30–32",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Systemischen Familientherapie, Multifamilientherapie und Arbeit mit komplexen Helfersystemen (S. 30–32).",
      statements: [
        {
          text: "In der modernen Systemischen Familientherapie werden klassische Ansätze (z. B. Strukturelle FT, Mailänder Schule) weiterhin genutzt, jedoch stets angepasst an eine moderne Kybernetik-2-Haltung (Ressourcen-, Kundenorientierung, Augenhöhe).",
          correct: true,
          reason:
            "Richtig (S. 30): Genau diese Verbindung von klassischem Repertoire und moderner Haltung wird hervorgehoben.",
        },
        {
          text: "Wenn in einer Familientherapie phasenweise mit einzelnen Subsystemen (z. B. nur Elternpaar oder Eltern-Kind-Dyade) gearbeitet wird, ist die Integration in den Gesamtprozess unter Wahrung von Neutralität bzw. Allparteilichkeit entscheidend.",
          correct: true,
          reason:
            "Richtig (S. 30): Flexibles Arbeiten mit Subsystemen gelingt nur ohne heimliche Bündnisse gegen abwesende Mitglieder.",
        },
        {
          text: "In der Multifamilientherapie (Eia Asen) ist das halb-offene Format nachteilig, weil erfahrene Familien neue Teilnehmende eher verunsichern als unterstützen.",
          correct: false,
          reason:
            "Falsch (S. 31): Das halb-offene Format wird gerade wegen des Transfers von Wissen und Kompetenzen von erfahreneren Teilnehmenden zu den neuen Familien gezielt genutzt.",
        },
        {
          text: "Zur systemischen Arbeit mit komplexen Helfersystemen (S. 32) gehören Leitprinzipien wie Kontinuität, Transparenz, Gleichwertigkeit, Therapieversammlungen, Respekt gegenüber anderen Realitäten und ein selektiver/zurückhaltender Umgang mit Medikation.",
          correct: true,
          reason:
            "Richtig (S. 32): Genau diese Schlagwörter sind unten auf Folie S. 32 zusammengefasst.",
        },
      ],
      explanation:
        "Ob in der Familientherapie (Subsystem-Integration, S. 30), in der Multifamilientherapie (halb-offener Kompetenztransfer, S. 31) oder in komplexen Helfersystemen (Transparenz, Gleichwertigkeit, Therapieversammlungen, S. 32): Durchgängig prägt die moderne Kybernetik-2-Haltung alle Settings.",
      searchTerms: ["Subsystemen", "halb-offenes", "Therapieversammlungen", "Helfersystemen"],
    },
  ];
})();
