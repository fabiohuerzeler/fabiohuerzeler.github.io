/* ============================================================================
 * PS1-2 Lernziele — Fragenblock 2: Dr. Matthias Hartmann-Riemer Teil 2
 * 30 prüfungsnahe Aufgaben über alle 5 offiziellen Lernziele (HR 2.1 bis HR 2.5)
 * Grundlage: __Teil2_PS1_2_SystemischeTherapie_HS26.pdf (48 PDF-Seiten)
 * ============================================================================ */
(function () {
  window.PS12_LZ_QUESTIONS_B2 = [
    /* =========================================================================
     * HR 2.1: Kommunikationstheorie — 5 Axiome, Double-Bind & Expressed Emotion (6)
     * ========================================================================= */
    {
      id: "ps12-hr2-q01",
      goalId: "hr2-1",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 9,
      pageLabel: "HR Teil 2 · S. 9",
      type: "match",
      prompt:
        "Ordnen Sie jede Alltagsszene demjenigen der 5 metakommunikativen Axiome nach Paul Watzlawick u. a. (S. 9) zu, das darin primär veranschaulicht wird.",
      pairs: [
        {
          left: "Ein Mann erzählt von seinem belastenden Arbeitstag; seine Partnerin sagt nichts und blickt ununterbrochen auf ihr Smartphone — auch dieses Verhalten sendet eine deutliche Botschaft.",
          right: "1. Axiom: Man kann nicht nicht kommunizieren",
        },
        {
          left: "Der Satz «Die Ampel ist grün» übermittelt eine nüchterne Information, doch erst die Art, wie die beiden zueinander stehen, legt fest, ob er als Hinweis oder als Kritik ankommt.",
          right: "2. Axiom: Inhalts- und Beziehungsaspekt",
        },
        {
          left: "Sie zieht sich zurück, weil er nörgelt — er nörgelt, weil sie sich zurückzieht: Jede Seite erlebt das eigene Verhalten als Reaktion auf das Verhalten der anderen Person.",
          right: "3. Axiom: Zirkularität (Ursache und Wirkung)",
        },
        {
          left: "Während gesprochene Worte präzise Sachverhalte benennen, transportieren Tonfall, Mimik und Körperhaltung vor allem emotionale Bedeutungen und Nähe oder Distanz.",
          right: "4. Axiom: Digitale und analoge Modalität",
        },
        {
          left: "Zwei gleichrangige Kolleginnen verhandeln auf Augenhöhe, während in einer Eltern-Kind-Situation unterschiedliche Rollen und Zuständigkeiten das Gespräch prägen.",
          right: "5. Axiom: Symmetrische oder komplementäre Interaktion",
        },
      ],
      options: [
        "1. Axiom: Man kann nicht nicht kommunizieren",
        "2. Axiom: Inhalts- und Beziehungsaspekt",
        "3. Axiom: Zirkularität (Ursache und Wirkung)",
        "4. Axiom: Digitale und analoge Modalität",
        "5. Axiom: Symmetrische oder komplementäre Interaktion",
      ],
      explanation:
        "Folie S. 9 fasst die 5 Axiome nach Watzlawick u. a. zusammen: (1) Man kann nicht nicht kommunizieren, (2) Inhalts- und Beziehungsaspekt (wobei der Beziehungsaspekt den Inhaltsaspekt bestimmt), (3) Kommunikation ist immer Ursache und Wirkung (Zirkularität), (4) digital (Worte/Inhalt) und analog (Mimik, Gestik, Tonfall/Beziehung), (5) symmetrisch (Gleichrangigkeit) oder komplementär (unterschiedliche Rollen).",
      searchTerms: ["5 Axiome", "Watzlawick", "Inhalts- und Beziehungsaspekt", "digital", "symmetrisch"],
    },
    {
      id: "ps12-hr2-q02",
      goalId: "hr2-1",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 9,
      pageLabel: "HR Teil 2 · S. 9",
      type: "single",
      prompt:
        "Ein Paar streitet heftig über den scheinbar harmlosen Satz «Du hast schon wieder das Licht angelassen». Gemäss dem 2. und 4. Axiom nach Watzlawick: Warum eskaliert ein solcher Konflikt meist trotz klarer Sachinformation?",
      options: [
        "Weil der Inhaltsaspekt in der menschlichen Kommunikation grundsätzlich den Beziehungsaspekt dominiert und analoge Signale überlagert.",
        "Weil der Beziehungsaspekt den Inhaltsaspekt bestimmt und vor allem analoge Signale (Tonfall, Mimik, Gestik) vermitteln, wie die Sachinformation zu verstehen ist.",
        "Weil digitale Botschaften ausschliesslich über Gestik und Mimik transportiert werden und daher leicht missverstanden werden.",
        "Weil symmetrische Kommunikation im Paarsetting definitionsgemäss keinen Beziehungsaspekt enthält.",
        "Weil das 3. Axiom besagt, dass stets eine einzelne Person als lineare Ursache der Eskalation identifiziert werden kann.",
      ],
      answer: 1,
      explanation:
        "Nach dem 2. Axiom (S. 9) hat jede Kommunikation einen Inhalts- und einen Beziehungsaspekt, wobei der Beziehungsaspekt den Inhaltsaspekt bestimmt. Nach dem 4. Axiom vermitteln Worte (digital) vor allem Inhalte, während Tonfall, Mimik, Gestik und Verhalten (analog) vor allem die Beziehungsebene tragen.",
      searchTerms: ["Inhaltsaspekt", "Beziehungsaspekt", "digital", "analog", "Watzlawick"],
    },
    {
      id: "ps12-hr2-q03",
      goalId: "hr2-1",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 12,
      pageLabel: "HR Teil 2 · S. 12–13",
      type: "single",
      prompt:
        "Welche Kombination beschreibt die Bedingungen eines problematischen Double-Binds nach Gregory Bateson sowie die heutige empirische Bewertung der Double-Bind-Theorie der Schizophrenie korrekt?",
      options: [
        "Bereits ein einmaliger Widerspruch in einer beliebigen Alltagsbeziehung erzeugt einen pathogenen Double-Bind; Batesons Schizophrenie-Theorie ist heute gut repliziert.",
        "Vitale Beziehung, widersprüchliche Gebote, Metakommunikations- und Fluchtverbot bei Chronizität; die Schizophrenie-These blieb unbestätigt.",
        "Ein Double-Bind entsteht erst, wenn beide Botschaften rein verbal formuliert sind und das Kind die Situation jederzeit verlassen darf; sie gilt als Hauptursache psychotischer Episoden.",
        "Double-Binds kommen in gesunden Beziehungen nicht vor; problematisch werden sie allein durch mangelnde Intelligenz des Empfängers.",
        "Das tertiäre Gebot fordert ausdrücklich zur offenen Metakommunikation über den Widerspruch auf; empirisch erklärt dies vor allem schizophrene Rückfälle.",
      ],
      answer: 1,
      explanation:
        "Folien S. 12–13 halten fest: Double-Binds sind in Beziehungen zunächst normal. Problematisch werden sie bei 6 Bedingungen: (1) vitale Beziehung, (2) primäres Gebot, (3) widersprüchliches sekundäres Gebot, (4) tertiäres Gebot = Metakommunikationsverbot, (5) Verbot die Situation zu verlassen, (6) chronische Wiederholung. Batesons Annahme, dies löse Schizophrenie aus, wurde empirisch NICHT bestätigt (S. 13).",
      searchTerms: ["Double-Bind", "Bateson", "Metakommunikationsverbot", "Schizophrenie"],
    },
    {
      id: "ps12-hr2-q04",
      goalId: "hr2-1",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 8,
      pageLabel: "HR Teil 2 · S. 8 & 12–13",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Palo-Alto-Gruppe (MRI), Gregory Bateson und Paul Watzlawick.",
      statements: [
        {
          text: "Das Mental Research Institute (MRI) in Palo Alto (Kalifornien) wurde 1959 gegründet und ist eng mit der kommunikationstheoretischen Perspektive verbunden.",
          correct: true,
          reason:
            "Richtig (S. 8): Das MRI wurde 1959 gegründet und existiert noch heute.",
        },
        {
          text: "Auf Folie S. 8 wird Gregory Bateson vor allem mit Kybernetik 1 (zirkuläre Kausalität, Rückkopplungsschlaufen) verknüpft, während Paul Watzlawick v. a. in späteren Arbeiten stark konstruktivistisch geprägt war (Kybernetik 2).",
          correct: true,
          reason:
            "Richtig (S. 8): Genau diese Differenzierung zwischen Bateson (Kybernetik 1) und Watzlawicks späteren Arbeiten (Kybernetik 2) wird hervorgehoben.",
        },
        {
          text: "Nach Bateson kommen Doppelbotschaften (Double-Binds) ausschliesslich in schwer gestörten Familien vor und fehlen in normalen menschlichen Beziehungen vollständig.",
          correct: false,
          reason:
            "Falsch (S. 12): Die Folie betont ausdrücklich: «Double-Binds in Beziehungen sind normal (da wir Menschen widersprüchliche Wesen sind!)» — erst die sechs verschärfenden Bedingungen machen sie problematisch.",
        },
        {
          text: "Die Double-Bind-Theorie von Bateson gilt heute als wissenschaftlich bewiesene Hauptursache für die Entstehung von Schizophrenie.",
          correct: false,
          reason:
            "Falsch (S. 13): Die Folie warnt ausdrücklich: «Diese Theorie wurde empirisch nicht bestätigt!»",
        },
      ],
      explanation:
        "Die Palo-Alto-Gruppe am MRI (1959, S. 8) lieferte mit den 5 Axiomen (S. 9) und der Analyse zirkulärer Rückkopplungen bleibende Grundlagen; die spezifische ätiologische Double-Bind-Theorie der Schizophrenie (S. 13) gilt jedoch als empirisch nicht bestätigt.",
      searchTerms: ["MRI", "Palo Alto", "Bateson", "Watzlawick", "Double-Bind"],
    },
    {
      id: "ps12-hr2-q05",
      goalId: "hr2-1",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "HR Teil 2 · S. 16",
      type: "single",
      prompt:
        "Welche Aussage zum Expressed-Emotion-Konzept (insbesondere zum Status «High-Expressed-Emotion») trifft gemäss Folie S. 16 zu?",
      options: [
        "High-Expressed-Emotion beschreibt eine ausgeprägte emotionale Kälte ohne jegliche Anteilnahme und löst kausal eine Schizophrenie aus.",
        "Häufige Kritik, Feindseligkeit oder emotionales Überengagement — assoziiert mit erhöhtem Rückfallrisiko bei psychiatrischen Störungen.",
        "High-Expressed-Emotion meint ausschliesslich impulsives Streitverhalten unter Geschwistern und ist nur bei bipolaren Störungen erforscht.",
        "High-Expressed-Emotion bezeichnet eine besonders warme, unterstützende Familienkommunikation, die vor Rückfällen schützt.",
        "Das Expressed-Emotion-Konzept wurde ebenso wie die Double-Bind-Theorie empirisch vollständig widerlegt und spielt in der Sozialpsychiatrie keine Rolle mehr.",
      ],
      answer: 1,
      explanation:
        "Folie S. 16 (vgl. Original-Mentimeter): High-Expressed-Emotion steht für (1) häufige kritische Äusserungen, (2) Feindseligkeit oder (3) emotionales Überengagement im familiären oder Betreuungssystem. Es ist mit einem erhöhten Rückfallrisiko und ungünstigeren Verläufen (nicht aber als alleinige Krankheitsursache!) assoziiert und bildet ein Basiskonzept der Sozialpsychiatrie und Familienpsychologie.",
      searchTerms: ["Expressed-Emotion", "High-Expressed-Emotion", "Überengagement", "Rückfallrisiko"],
    },
    {
      id: "ps12-hr2-q06",
      goalId: "hr2-1",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 16,
      pageLabel: "HR Teil 2 · S. 16–17",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Bedeutung der kommunikationstheoretischen Perspektive für die klinische Praxis (S. 16–17).",
      statements: [
        {
          text: "Die Dynamik eines Familiensystems gilt als «machtvoller» als die Dynamik einzelner Mitglieder, weshalb Therapeut:innen sie respektieren und verstehen sollten.",
          correct: true,
          reason:
            "Richtig (S. 17): Genau diese Kernaussage steht als erster Praxisgrundsatz auf Folie S. 17.",
        },
        {
          text: "Da das Verhalten jedes Systemmitglieds gleichzeitig Ursache und Wirkung des Verhaltens anderer ist, greifen lineare Ursache-Wirkungs-Beschreibungen zu kurz — stattdessen werden zirkuläre Muster («Teufelskreise») herausgearbeitet.",
          correct: true,
          reason:
            "Richtig (S. 17): Das Herausarbeiten zirkulärer Muster ersetzt eindimensionale Schuldzuweisungen.",
        },
        {
          text: "Das Expressed-Emotion-Konzept erfasst ausschliesslich familiäre Beziehungen und lässt sich nicht auf professionelle Betreuungssysteme anwenden.",
          correct: false,
          reason:
            "Falsch (S. 16): Die Definition nennt ausdrücklich das emotionale Klima «seiner Familie oder dem Betreuungssystem».",
        },
        {
          text: "In der systemischen Praxis gilt besonderes Augenmerk Interaktionen wie Kritik, Feindseligkeit, hoher emotionaler Involviertheit und Grenzverletzungen.",
          correct: true,
          reason:
            "Richtig (S. 17): Genau diese vier Interaktionsmerkmale werden im dritten Praxis-Punkt aufgeführt.",
        },
      ],
      explanation:
        "Die kommunikationstheoretische Praxis (S. 16–17) achtet die Eigendynamik des Systems, arbeitet zirkuläre Teufelskreise heraus und richtet besonderes Augenmerk auf Kritik, Feindseligkeit, hohe emotionale Involviertheit und Grenzverletzungen in Familie und Betreuungssystem.",
      searchTerms: ["Teufelskreise", "Expressed-Emotion", "Grenzverletzungen", "Betreuungssystem"],
    },

    /* =========================================================================
     * HR 2.2: MRI-Ansatz, Strukturelle FT (Minuchin) & Mailänder Modell (6)
     * ========================================================================= */
    {
      id: "ps12-hr2-q07",
      goalId: "hr2-2",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 14,
      pageLabel: "HR Teil 2 · S. 14–15",
      type: "single",
      prompt:
        "Eine Patientin mit Einschlafstörungen strengt sich jeden Abend noch intensiver an einzuschlafen, was ihre Anspannung und Schlaflosigkeit weiter verstärkt. Im Sinne des MRI-Ansatzes (Watzlawick u. a., S. 14–15) verordnet der Therapeut ihr, wie gewohnt ins Bett zu gehen und bewusst die ganze Nacht wach zu bleiben. Wie ist dieses Vorgehen theoretisch einzuordnen?",
      options: [
        "Das verstärkte Bemühen einzuschlafen ist eine Lösung 2. Ordnung, während das Wachbleiben eine Lösung 1. Ordnung darstellt.",
        "Das angestrengte Einschlafen ist eine Lösung 1. Ordnung; die Symptomverschreibung soll eine Lösung 2. Ordnung anstossen.",
        "Die Intervention entspricht Minuchins Unbalancing, weil der Therapeut Partei für das Symptom ergreift.",
        "Es handelt sich um eine klassische Externalisierung nach White & Epston zur Dekonstruktion problemgesättigter Narrative.",
        "Das Vorgehen illustriert ein Reframing, da die Einschlafstörung lediglich positiv als «Autonomiephase» umbenannt wird.",
      ],
      answer: 1,
      explanation:
        "Im MRI-Ansatz (S. 14–15) halten erfolglose Lösungsversuche («mehr desselben» = Lösungen 1. Ordnung) das Problem aufrecht. Ziel ist es, diese Muster zu unterbrechen und qualitativ neue Lösungen (Lösungen 2. Ordnung) anzustossen — etwa durch paradoxe Intervention (Symptomverschreibung bei Einschlafstörungen, S. 15) oder Reframing («Trotzphase» → «Autonomiephase»).",
      searchTerms: ["MRI-Ansatz", "Lösungen 1. Ordnung", "Lösungen 2. Ordnung", "Paradoxe Intervention", "Reframing"],
    },
    {
      id: "ps12-hr2-q08",
      goalId: "hr2-2",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 20,
      pageLabel: "HR Teil 2 · S. 20",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Intervention in der Therapiesitzung der passenden Technik der Strukturellen Familientherapie nach Salvador Minuchin (S. 20) zu.",
      pairs: [
        {
          left: "Zu Gesprächsbeginn passt sich der Therapeut wertschätzend dem Tempo, der Sprache und den Umgangsformen der Familie an, um tragfähigen Kontakt aufzubauen.",
          right: "Joining (Anschluss und Beziehungsaufbau)",
        },
        {
          left: "Die Therapeutin skizziert systematisch, welche Subsysteme bestehen, wo Grenzen zu eng oder zu starr sind und wer sich gegen wen verbündet.",
          right: "Strukturdiagnostik (Family Mapping)",
        },
        {
          left: "Statt bloss über den gestrigen Streit zu berichten, bittet der Therapeut Eltern und Sohn, die strittige Situation direkt hier im Raum miteinander auszuhandeln.",
          right: "Inszenierung (Enactment)",
        },
        {
          left: "Die Therapeutin stellt die Stühle um, damit die Eltern nebeneinander sitzen, und vereinbart, dass Paarkonflikte künftig nicht mehr mit der Tochter besprochen werden.",
          right: "Grenzsetzung (Boundary Making)",
        },
        {
          left: "Um ein eingefahrenes Machtgefälle in Bewegung zu bringen, ergreift der Therapeut vorübergehend sehr deutlich Partei für den sonst verstummenden Vater.",
          right: "Veränderung des Gleichgewichts (Unbalancing)",
        },
      ],
      options: [
        "Joining (Anschluss und Beziehungsaufbau)",
        "Strukturdiagnostik (Family Mapping)",
        "Inszenierung (Enactment)",
        "Grenzsetzung (Boundary Making)",
        "Veränderung des Gleichgewichts (Unbalancing)",
      ],
      explanation:
        "Folie S. 20 nennt genau diese fünf zentralen Interventionen von Salvador Minuchin: Joining, Strukturdiagnostik (Family Mapping), Inszenierung (Enactment), Grenzsetzung (Boundary Making) und Veränderung des Gleichgewichts (Unbalancing).",
      searchTerms: ["Minuchin", "Family Mapping", "Enactment", "Boundary making", "Unbalancing"],
    },
    {
      id: "ps12-hr2-q09",
      goalId: "hr2-2",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 19,
      pageLabel: "HR Teil 2 · S. 19–20",
      type: "single",
      prompt:
        "In einer Familie verbündet sich die Mutter heimlich mit dem jugendlichen Sohn gegen den strengen Vater; gleichzeitig sind die Grenzen zwischen Eltern- und Kindersubsystem kaum noch erkennbar. Wie beschreibt Salvador Minuchin (S. 19–20) diese Konstellation präzise?",
      options: [
        "Als funktionale Allianz bei rigiden Grenzen, die durch eine stärkere Homöostase stabilisiert werden muss.",
        "Als generationsübergreifende Koalition bei diffusen Grenzen, die durch Umstrukturierung und klare Grenzen bearbeitet wird.",
        "Als normale Triangulation bei hohem Differenzierungsgrad, die durch distanziertes Coaching aufgelöst wird.",
        "Als positive Konnotation eines Familienspiels, das mit einer Schlussintervention belassen werden soll.",
        "Als gelungene Komplementarität, weil die Mutter die fehlende Durchsetzungskraft des Vaters ausgleicht.",
      ],
      answer: 1,
      explanation:
        "Minuchin (S. 19–20) unterscheidet präzise zwischen Allianz (Bindung zwischen Personen) und Koalition (Bindung zwischen Personen GEGEN eine dritte) sowie zwischen klaren, diffusen und rigiden Grenzen. Zu schwache/diffuse Grenzen und ungünstige Koalitionen führen zu Dysfunktion und werden durch Umstrukturierung (adäquate Hierarchien/Grenzen, Stärkung der Subsysteme) bearbeitet.",
      searchTerms: ["Minuchin", "Allianzen", "Koalitionen", "Grenzen", "Umstrukturierung"],
    },
    {
      id: "ps12-hr2-q10",
      goalId: "hr2-2",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 23,
      pageLabel: "HR Teil 2 · S. 23–24",
      type: "single",
      prompt:
        "Welche Charakterisierung des Mailänder Modells (Mara Selvini Palazzoli u. a., S. 23–24) ist vollständig zutreffend?",
      options: [
        "Wöchentliche Langzeittherapie über mehrere Jahre im Einzelsetting ohne Einwegspiegel, fokussiert auf individuelle Traumabearbeitung.",
        "«Lange Kurzzeittherapie» (≤ 10 Sitzungen mit grossen Abständen), klassisch mit Einwegspiegel sowie Hypothetisieren, Zirkularität und Neutralität.",
        "Kurzzeittherapie im Gruppensetting über 3 Generationen, bei der ein Reflecting Team seine Gedanken direkt vor der Familie bespricht.",
        "Manualisierte Verhaltenstherapie zur Behandlung von Angststörungen ohne familiäre Einbeziehung.",
        "Erlebnisorientiertes Körperverfahren, bei dem Familienmitglieder ihre Stressmuster als lebende Skulpturen darstellen.",
      ],
      answer: 1,
      explanation:
        "Folien S. 23–24 beschreiben das Mailänder Modell (Selvini Palazzoli u. a., «Paradoxon und Gegenparadoxon», 1975): «Lange Kurzzeittherapie» (≤ 10 Sitzungen mit grossen Abständen), klassisches Setting mit 1–2 Therapeut:innen bei der Familie und 2 hinter dem Einwegspiegel, geleitet von Hypothetisieren, Zirkularität und Neutralität sowie zirkulärem Fragen und Schlussinterventionen (z. B. Familienrituale).",
      searchTerms: ["Mailänder Modell", "Selvini Palazzoli", "lange Kurzzeittherapie", "Einwegspiegel", "Hypothetisieren"],
    },
    {
      id: "ps12-hr2-q11",
      goalId: "hr2-2",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 23,
      pageLabel: "HR Teil 2 · S. 19, 23 & 27",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Strukturellen Familientherapie, zum Mailänder Modell und zur praktischen Bedeutung von Strukturen und Chronifizierung.",
      statements: [
        {
          text: "Im Mailänder Modell bedeutet das «Paradoxon», dass die Familie zwar stark leidet, einer wirklichen Veränderung aber ausweicht, um das «pathologische Spiel» (Homöostase) aufrechtzuerhalten.",
          correct: true,
          reason:
            "Richtig (S. 23): Das Gegenparadoxon dient entsprechend als therapeutische Intervention, um dieses Familienspiel aus dem Gleichgewicht zu bringen.",
        },
        {
          text: "In der systemischen Praxis wird Chronifizierung (S. 27) primär als Folge eines unveränderlichen individuellen Defizits des Symptomträgers angesehen.",
          correct: false,
          reason:
            "Falsch (S. 27): Chronifizierung wird ausdrücklich als Ergebnis einer aktiven, meist nicht intendierten und unbewussten «Gemeinschaftsleistung» angesehen — nicht primär als individuelles Defizit.",
        },
        {
          text: "Die Frage «Woran würde deine Mutter merken, dass es dir besser geht?» ist ein klassisches Beispiel für zirkuläres Fragen aus dem Mailänder Modell.",
          correct: true,
          reason:
            "Richtig (S. 23): Genau dieses Beispiel ist auf Folie S. 23 für zirkuläres Fragen aufgeführt.",
        },
        {
          text: "Nach Minuchin versucht eine Familie über das Prinzip der Homöostase bestehende Strukturen auch dann aufrechtzuerhalten, wenn diese problematisch sind.",
          correct: true,
          reason:
            "Richtig (S. 19): Homöostase beschreibt genau diese Tendenz zur Aufrechterhaltung selbst problematischer Familienstrukturen.",
        },
      ],
      explanation:
        "Sowohl Minuchin (Homöostase, Symptomträger, S. 19) als auch das Mailänder Modell (Paradoxon/Gegenparadoxon, zirkuläres Fragen, S. 23) und die Praxiszusammenfassung (Chronifizierung als unbewusste «Gemeinschaftsleistung», S. 27) betrachten Probleme als interaktionell stabilisierte Muster.",
      searchTerms: ["Paradoxon", "Gegenparadoxon", "Homöostase", "Chronifizierung", "Gemeinschaftsleistung"],
    },
    {
      id: "ps12-hr2-q12",
      goalId: "hr2-2",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 15,
      pageLabel: "HR Teil 2 · S. 14–15, 19–20 & 23",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Beispiel dem exakt passenden Schlüsselkonzept aus MRI, Struktureller Familientherapie und Mailänder Modell zu.",
      pairs: [
        {
          left: "Die sogenannte «Trotzphase» eines Kleinkindes wird im Elterngespräch neu als wertvolle «Autonomiephase» mit guter Entwicklungsabsicht gedeutet.",
          right: "Reframing (MRI)",
        },
        {
          left: "Ein Kind übernimmt ungewollt die Rolle des «aggressiven Störenfrieds», hinter der sich strukturelle Spannungen im gesamten Familiensystem verbergen.",
          right: "Symptomträger (Strukturelle Familientherapie)",
        },
        {
          left: "Die Eltern erhalten am Ende der Sitzung vom Team hinter dem Einwegspiegel den Auftrag, ein genau festgelegtes Familienritual durchzuführen, um das starre Familienspiel zu irritieren.",
          right: "Schlussintervention / Gegenparadoxon (Mailänder Modell)",
        },
        {
          left: "Statt weiter mehr vom selben erfolglosen Kontrollverhalten anzuwenden, gelingt der Übergang zu einer qualitativ völlig neuen Interaktionsweise.",
          right: "Lösung 2. Ordnung (MRI)",
        },
      ],
      options: [
        "Reframing (MRI)",
        "Symptomträger (Strukturelle Familientherapie)",
        "Schlussintervention / Gegenparadoxon (Mailänder Modell)",
        "Lösung 2. Ordnung (MRI)",
      ],
      explanation:
        "Reframing und Lösungen 2. Ordnung prägen den MRI-Ansatz (S. 14–15), das Konzept des Symptomträgers die Strukturelle Familientherapie nach Minuchin (S. 19), und Schlussinterventionen (z. B. Familienrituale) sowie das Gegenparadoxon das Mailänder Modell (S. 23).",
      searchTerms: ["Reframing", "Symptomträger", "Schlussintervention", "Lösung 2. Ordnung"],
    },

    /* =========================================================================
     * HR 2.3: Lösungsorientiert, Hypnosystemisch, Narrativ & Reflecting Team (6)
     * ========================================================================= */
    {
      id: "ps12-hr2-q13",
      goalId: "hr2-3",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 30,
      pageLabel: "HR Teil 2 · S. 30",
      type: "single",
      prompt:
        "Was war gemäss Folie S. 30 («Die Sprache der Veränderung») der entscheidende Auslöser für die Entstehung der «modernen» Systemischen Therapie und wie veränderte sich das therapeutische Selbstverständnis?",
      options: [
        "Die Erkenntnis, dass Familieninterventionen zu weich waren — der Therapiestil wurde daher deutlich direktiver und expert:innenzentrierter.",
        "Kritik am autoritären Stil früher Schulen (Kybernetik 1) und konstruktivistische Wende — hin zu sprachbewussterer, reflexiverer Haltung.",
        "Die Einführung standardisierter Psychopharmaka, die Gesprächstherapie auf reine Medikamenten-Compliance verkürzte.",
        "Die Rückkehr zur linearen Ursachensuche in der Herkunftsfamilie nach dem Modell der frühen 1950er-Jahre.",
        "Die Abschaffung der konstruktivistischen Haltung zugunsten streng positivistischer Beobachtung hinter dem Einwegspiegel.",
      ],
      answer: 1,
      explanation:
        "Folie S. 30 nennt zwei Hauptimpulse: (1) Unzufriedenheit mit dem als autoritär empfundenen Stil der strukturellen Familientherapie und des Mailänder Modells (Kybernetik 1) und (2) die konstruktivistische Wende (Mitverantwortung der Beobachterin → Kybernetik 2). Folge: Systemische Therapie achtet viel mehr auf Sprache und ihre Wirkungen, wird bescheidener, reflexiver und weniger interventionistisch.",
      searchTerms: ["Sprache der Veränderung", "autoritär", "bescheidener", "reflexiver", "Kybernetik 2"],
    },
    {
      id: "ps12-hr2-q14",
      goalId: "hr2-3",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 31,
      pageLabel: "HR Teil 2 · S. 31–35",
      type: "match",
      prompt:
        "Ordnen Sie jede kurze Therapiesequenz dem exakt passenden Ansatz der «modernen» Systemischen Therapie (S. 31–35) zu.",
      pairs: [
        {
          left: "«Statt das Problem bis ins kleinste Detail zu analysieren: Wann hat es in den letzten zwei Wochen Momente gegeben, in denen Sie sich schon ein Stück handlungsfähiger erlebt haben?»",
          right: "Lösungsorientierte Kurzzeittherapie (de Shazer & Kim Berg)",
        },
        {
          left: "Der Therapeut würdigt das Problemgespräch ohne Abwertung und verbindet systemische Perspektiven gezielt mit hypnotherapeutischen Elementen nach Milton Erickson.",
          right: "Hypnosystemische Therapie (Gunther Schmidt)",
        },
        {
          left: "«Wenn ‹die Schwere› wieder versucht, Ihren Alltag zu übernehmen: Welche Geschichten über Ihre eigenen Stärken könnten dieser Erzählung etwas entgegensetzen?»",
          right: "Narrative Therapie (White & Epston)",
        },
        {
          left: "Nach dem Gespräch tauschen beobachtende Kolleg:innen ihre wertschätzenden Gedanken und verschiedenen Blickwinkel offen im Beisein der Familie aus, die anschliessend darauf reagiert.",
          right: "Reflektierendes Team / Reflecting Team (Tom Andersen)",
        },
      ],
      options: [
        "Lösungsorientierte Kurzzeittherapie (de Shazer & Kim Berg)",
        "Hypnosystemische Therapie (Gunther Schmidt)",
        "Narrative Therapie (White & Epston)",
        "Reflektierendes Team / Reflecting Team (Tom Andersen)",
      ],
      explanation:
        "Die vier modernen Ansätze (S. 31–35) sind klar profiliert: Lösungsorientierung (Ausnahmen, Wunderfrage, Skalierung, «Solution talk»), Hypnosystemik (Erickson + Systemik, Kritik an Abwertung von «problem talk»), Narrative Therapie (Dekonstruktion, Externalisierung, neue Lebensgeschichten) und Reflecting Team (offener Austausch vor der Familie).",
      searchTerms: ["de Shazer", "Kim Berg", "Gunther Schmidt", "White & Epston", "Tom Andersen"],
    },
    {
      id: "ps12-hr2-q15",
      goalId: "hr2-3",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 33,
      pageLabel: "HR Teil 2 · S. 31 & 33",
      type: "single",
      prompt:
        "Worin besteht gemäss Folie S. 33 ein zentraler Unterschied bzw. Kritikpunkt der Hypnosystemischen Therapie (Gunther Schmidt) gegenüber dem rein lösungsorientierten Ansatz (de Shazer & Kim Berg)?",
      options: [
        "Die Hypnosystemik lehnt jede Form von Ressourcenorientierung ab und konzentriert sich ausschliesslich auf traumatische Kindheitserinnerungen.",
        "Sie kritisiert die Abwertung des «problem talk» und kombiniert Hypnotherapie nach Erickson mit Systemischer Therapie.",
        "Die Hypnosystemik verbietet jegliche Einbeziehung von Familienmitgliedern und arbeitet nur mit klassischer Suggestion in Tiefentrance.",
        "Die Hypnosystemik ersetzt konstruktivistische Haltungen durch direkte paradoxe Verschreibungen im Stil der Kybernetik 1.",
        "Die Hypnosystemik kritisiert, dass im lösungsorientierten Ansatz zu viel über Probleme gesprochen wird, und verbietet Problembeschreibungen ganz.",
      ],
      answer: 1,
      explanation:
        "Folie S. 33 hält die zwei Kernpunkte der Hypnosystemischen Therapie (Gunther Schmidt u. a.) fest: (1) Kritik an der negativen Konnotation des «problem talk» im rein lösungsorientierten Ansatz («Solution talk not problem talk», S. 31) und (2) Kombination von Hypnotherapie nach Milton Erickson mit Systemischer Therapie.",
      searchTerms: ["Hypnosystemische Therapie", "Gunther Schmidt", "problem talk", "Erickson"],
    },
    {
      id: "ps12-hr2-q16",
      goalId: "hr2-3",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 34,
      pageLabel: "HR Teil 2 · S. 31 & 34–35",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur Lösungsorientierten Therapie, Narrativen Therapie und zum Reflecting Team.",
      statements: [
        {
          text: "Der Leitsatz «Die Person ist nicht das Problem, das Problem ist das Problem» beschreibt das Prinzip der Externalisierung in der Narrativen Therapie (White & Epston).",
          correct: true,
          reason:
            "Richtig (S. 34): Durch Externalisierung wird das Problem von der Identität der Person getrennt, problematische Narrative werden dekonstruiert und neue ressourcenorientierte Lebensgeschichten entwickelt.",
        },
        {
          text: "In der Narrativen Therapie entstehen Probleme aus problemgesättigten Erzählungen, die das Selbstbild prägen.",
          correct: true,
          reason:
            "Richtig (S. 34): Genau dies ist die zentrale konstruktivistische Annahme von White & Epston.",
        },
        {
          text: "Die Wunderfrage stammt ursprünglich aus der Strukturellen Familientherapie nach Salvador Minuchin und dient dort der Strukturdiagnostik.",
          correct: false,
          reason:
            "Falsch (S. 31, vgl. Original-Mentimeter): Die Wunderfrage stammt aus der Lösungsorientierten Kurzzeittherapie (Steve de Shazer & Insoo Kim Berg).",
        },
        {
          text: "Das Reflecting Team nach Tom Andersen gilt als konstruktivistische Weiterentwicklung des Mailänder Modells (Einwegspiegel).",
          correct: true,
          reason:
            "Richtig (S. 35): Statt verdeckter Experten-Beratung hinter dem Einwegspiegel werden die Reflexionen transparent vor der Familie geteilt.",
        },
      ],
      explanation:
        "Wunderfrage, Ausnahmen und Skalierung gehören zur Lösungsorientierten Kurzzeittherapie (S. 31); Dekonstruktion, Externalisierung und neue Lebensgeschichten zur Narrativen Therapie (S. 34); das Reflecting Team ist Tom Andersens konstruktivistische Öffnung des Mailänder Einwegspiegels (S. 35).",
      searchTerms: ["Externalisierung", "Dekonstruktion", "Wunderfrage", "Reflecting Team"],
    },
    {
      id: "ps12-hr2-q17",
      goalId: "hr2-3",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 31,
      pageLabel: "HR Teil 2 · S. 31 & 34",
      type: "match",
      prompt:
        "Ordnen Sie jede wörtliche therapeutische Frage bzw. Intervention der exakt passenden Methode zu.",
      pairs: [
        {
          left: "«Stellen Sie sich vor, heute Nacht während Sie schlafen geschieht eine unerklärliche Wendung und Ihr Anliegen ist gelöst — woran genau würden Sie es morgen früh als Erstes bemerken?»",
          right: "Wunderfrage",
        },
        {
          left: "«In welchen Situationen und in welchem Kontext der letzten Wochen ist das belastende Verhalten gar nicht oder deutlich schwächer aufgetreten?»",
          right: "Suche nach Ausnahmen",
        },
        {
          left: "«Wenn 1 für den tiefsten Punkt steht und 10 für ein sehr gutes Miteinander: Wo schätzen Sie die Qualität Ihrer Beziehung heute ein?»",
          right: "Skalierungsfrage",
        },
        {
          left: "«Wie gelingt es der ‹Angst› manchmal, Ihnen einzureden, dass Sie das Haus nicht verlassen sollten — und wann haben Sie ihr erfolgreich die Stirn geboten?»",
          right: "Externalisierung",
        },
      ],
      options: [
        "Wunderfrage",
        "Suche nach Ausnahmen",
        "Skalierungsfrage",
        "Externalisierung",
      ],
      explanation:
        "Wunderfrage, Suche nach Ausnahmen und Skalierungsfragen sind Kerntechniken der Lösungsorientierten Kurzzeittherapie (S. 31), während Externalisierung das Problem sprachlich von der Person ablöst (Narrative Therapie, S. 34).",
      searchTerms: ["Wunderfrage", "Ausnahmen", "Skalierungsfragen", "Externalisierung"],
    },
    {
      id: "ps12-hr2-q18",
      goalId: "hr2-3",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 35,
      pageLabel: "HR Teil 2 · S. 35",
      type: "single",
      prompt:
        "Welcher vierstufige Ablauf kennzeichnet die Arbeit mit dem Reflektierenden Team (Reflecting Team nach Tom Andersen, S. 35)?",
      options: [
        "Team berät geheim hinter dem Einwegspiegel → Therapeutin verliest eine fertige Schlussintervention → Familie verlässt den Raum → Nachbesprechung ohne Familie.",
        "Therapeutisches Gespräch → Reflecting Team hört zu → Team tauscht Beobachtungen und Gedanken vor der Familie aus → Familie reflektiert die neuen Perspektiven.",
        "Familie füllt Fragebögen aus → Team erstellt eine ICD-10-Diagnose → Familie stellt eine Skulptur → Team bewertet die Skulptur.",
        "Team interviewt die Familie direkt → Therapeutin schweigt → Team verordnet eine paradoxe Aufgabe → Abschluss ohne Rückmeldung.",
        "Therapeutisches Gespräch → Familie beobachtet eine andere Familie → Team entscheidet über die richtige Lösung → Familie stimmt zu.",
      ],
      answer: 1,
      explanation:
        "Folie S. 35 gibt den exakten Ablauf des Reflecting Teams vor: (1) Therapeutisches Gespräch → (2) Reflecting Team hört zu → (3) Team tauscht Beobachtungen und Gedanken VOR der Familie aus → (4) Familie reflektiert die neuen Perspektiven. Dadurch wird die frühere Experten-Distanz des Mailänder Einwegspiegels konstruktivistisch geöffnet.",
      searchTerms: ["Reflecting Team", "Tom Anderson", "Ablauf", "Perspektiven"],
    },

    /* =========================================================================
     * HR 2.4: «Systemische» Ansätze in psychiatrischen Institutionen (6)
     * ========================================================================= */
    {
      id: "ps12-hr2-q19",
      goalId: "hr2-4",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 36,
      pageLabel: "HR Teil 2 · S. 36–37",
      type: "match",
      prompt:
        "Ordnen Sie jede Beschreibung dem passenden Konzept der «Systemischen Therapie» in psychiatrischen Institutionen (S. 36–37) zu.",
      pairs: [
        {
          left: "Gleichberechtigter Erfahrungsaustausch auf Augenhöhe zwischen Betroffenen, Angehörigen und psychiatrischen Fachpersonen.",
          right: "Trialog",
        },
        {
          left: "Flexibles, längerfristiges Begleitmodell bei schweren psychischen Krisen unter aktivem Einbezug des sozialen Netzwerks.",
          right: "Bedürfnisangepasste Behandlung & Open Dialogue",
        },
        {
          left: "Konzept, das Selbstbestimmung, Hoffnung, persönliche Ressourcen und Lebensqualität ins Zentrum stellt statt bloss Symptomfreiheit.",
          right: "Recovery-Modell",
        },
        {
          left: "Strukturiertes Klinikkonzept von Schweitzer et al. (2005) mit partizipativer Zielplanung, Medikationsverhandlung und Patient:in als «Teamsupervisor».",
          right: "SYMPA (Systemtherapeutische Methoden psychiatrischer Akutversorgung)",
        },
      ],
      options: [
        "Trialog",
        "Bedürfnisangepasste Behandlung & Open Dialogue",
        "Recovery-Modell",
        "SYMPA (Systemtherapeutische Methoden psychiatrischer Akutversorgung)",
      ],
      explanation:
        "Folien S. 36–37 stellen diese vier institutionellen Ansätze ab den 1980er-Jahren vor: Trialog, Bedürfnisangepasste Behandlung & Open Dialogue, Recovery-Modell sowie SYMPA (Schweitzer et al., 2005).",
      searchTerms: ["Trialog", "Open Dialogue", "Recovery-Modell", "SYMPA", "Schweitzer"],
    },
    {
      id: "ps12-hr2-q20",
      goalId: "hr2-4",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 37,
      pageLabel: "HR Teil 2 · S. 37",
      type: "single",
      prompt:
        "Welcher Baustein gehört gemäss Folie S. 37 («SYMPAthische Psychiatrie», Schweitzer et al., 2005) ausdrücklich zum SYMPA-Konzept für die psychiatrische Akutversorgung?",
      options: [
        "Strikter Ausschluss von Angehörigen aus der Akutphase, um Überreizung zu vermeiden.",
        "Patient:in wirkt als «Teamsupervisor» in Behandlungskonferenzen mit, und der Austrittsbericht wird gemeinsam reflektiert.",
        "Diagnosen und Medikation werden ausschliesslich ohne Rücksprache ärztlich festgelegt, während Gespräche nur im Einzelsetting erfolgen.",
        "Systemische Intervision im Team wird durch eine rein hierarchische Chefvisite ersetzt.",
        "SYMPA kommt ausdrücklich mit weniger personellen und zeitlichen Ressourcen aus als die klassische Akutpsychiatrie.",
      ],
      answer: 1,
      explanation:
        "Folie S. 37 nennt alle SYMPA-Kernbausteine: (1) systemische Gespräche im Einzel-, Familien- und Gruppensetting, (2) systemisch-partizipative Therapiezielplanung mit Patient und ggf. Angehörigen, (3) Verhandeln über Medikation und Diagnose, (4) systemische Intervision im Team, (5) Patient als «Teamsupervisor» in wöchentlichen Behandlungskonferenzen (inkl. Reflecting Team) und (6) Austrittsbericht lesen lassen oder gemeinsam schreiben. Hinweis unten auf der Folie: «Benötigt Ressourcen!»",
      searchTerms: ["SYMPA", "Teamsupervisor", "Austrittsbericht", "Medikation", "Schweitzer"],
    },
    {
      id: "ps12-hr2-q21",
      goalId: "hr2-4",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 36,
      pageLabel: "HR Teil 2 · S. 36–37",
      type: "kprim",
      prompt:
        "Prüfen Sie die folgenden Aussagen zur Systemischen Psychiatrie und zu SYMPA (S. 36–37).",
      statements: [
        {
          text: "Die ab den 1980er-Jahren entwickelten Konzepte stellen Selbstbestimmung der Betroffenen, Begegnung auf Augenhöhe und Einbezug des sozialen Umfelds in den Mittelpunkt.",
          correct: true,
          reason:
            "Richtig (S. 36): Genau diese drei Leitprinzipien prägen die systemisch orientierte Psychiatrie ab den 1980er-Jahren.",
        },
        {
          text: "Im SYMPA-Konzept wird über Medikation und Diagnose mit den Betroffenen verhandelt, statt diese rein einseitig zu verordnen.",
          correct: true,
          reason:
            "Richtig (S. 37): «Verhandeln über Medikation und Diagnose» ist ein zentraler Baustein von SYMPA.",
        },
        {
          text: "SYMPA steht für «Systemische Methoden der psychosomatischen Ambulanz» und ist nicht für die psychiatrische Akutversorgung gedacht.",
          correct: false,
          reason:
            "Falsch (S. 37): SYMPA steht exakt für «Systemtherapeutische Methoden psychiatrischer Akutversorgung» (Schweitzer et al., 2005).",
        },
        {
          text: "Die Vorlesung weist ausdrücklich darauf hin, dass die Umsetzung von SYMPA im Klinikalltag Ressourcen benötigt.",
          correct: true,
          reason:
            "Richtig (S. 37): Auf der Folie ist «Benötigt Ressourcen!» als wichtiger Praxis-Hinweis hervorgehoben.",
        },
      ],
      explanation:
        "Systemische Psychiatrie (S. 36–37) überträgt Augenhöhe, Transparenz und Netzwerkorientierung in die stationäre Akutversorgung (SYMPA, Open Dialogue, Trialog, Recovery) — was jedoch entsprechende personelle und zeitliche Ressourcen erfordert.",
      searchTerms: ["SYMPA", "Akutversorgung", "Augenhöhe", "Ressourcen"],
    },
    {
      id: "ps12-hr2-q22",
      goalId: "hr2-4",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 37,
      pageLabel: "HR Teil 2 · S. 37",
      type: "single",
      prompt:
        "Welche Vorgehensweise auf einer psychiatrischen Akutstation widerspricht den auf Folie S. 37 genannten Prinzipien von SYMPA am deutlichsten?",
      options: [
        "Das Behandlungsteam führt regelmässig systemische Intervisionen durch.",
        "Auftragsklärung, Fallverständnis und Behandlungsprogramm werden gemeinsam mit der Patientin und ihren Angehörigen erarbeitet.",
        "Der Austrittsbericht wird ohne Einsicht der Patientin verfasst und direkt an Nachbehandler versandt.",
        "Die Patientin nimmt an der wöchentlichen Behandlungskonferenz teil und gibt dem Reflecting Team Rückmeldung.",
        "Über Vor- und Nachteile der Medikation sowie über die Diagnose wird offen verhandelt.",
      ],
      answer: 2,
      explanation:
        "SYMPA (S. 37) sieht ausdrücklich vor, den Austrittsbericht lesen zu lassen oder sogar gemeinsam zu schreiben, um Transparenz und Augenhöhe bis zum Abschluss der Akutbehandlung umzusetzen.",
      searchTerms: ["SYMPA", "Austrittsbericht", "partizipative Therapiezielplanung"],
    },
    {
      id: "ps12-hr2-q23",
      goalId: "hr2-4",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 36,
      pageLabel: "HR Teil 2 · S. 36",
      type: "single",
      prompt:
        "In einer psychiatrischen Klinik treffen sich regelmässig Menschen mit Psychose-Erfahrung, deren Eltern/Partner:innen sowie Pflegefachpersonen und Psycholog:innen zu einem offenen, hierarchiefreien Erfahrungsaustausch. Welches auf Folie S. 36 genannte Konzept beschreibt dieses Format exakt?",
      options: [
        "Multifamilientherapie",
        "Trialog",
        "Reflecting Team",
        "Gegenparadoxon",
        "Family Mapping",
      ],
      answer: 1,
      explanation:
        "Folie S. 36 definiert den Trialog genau als Erfahrungsaustausch zwischen den drei Gruppen: Betroffene, Angehörige und Fachpersonen auf Augenhöhe.",
      searchTerms: ["Trialog", "Betroffene", "Angehörige", "Fachpersonen"],
    },
    {
      id: "ps12-hr2-q24",
      goalId: "hr2-4",
      unitId: "hr-schulen2",
      skriptNum: 2,
      pageStart: 36,
      pageLabel: "HR Teil 2 · S. 36–37",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zum Vergleich von Recovery-Modell, Open Dialogue und klassischer Akutpsychiatrie (S. 36–37).",
      statements: [
        {
          text: "Im Recovery-Modell stehen Selbstbestimmung, Hoffnung, persönliche Ressourcen und Lebensqualität im Mittelpunkt — auch wenn Symptome nicht vollständig verschwinden.",
          correct: true,
          reason:
            "Richtig (S. 36): Diese vier Leitbegriffe definieren das Recovery-Modell auf der Folie.",
        },
        {
          text: "Bedürfnisangepasste Behandlung und Open Dialogue sind gezielt als flexible, längerfristige Konzepte für Patient:innen mit schweren psychiatrischen Erkrankungen unter Einbezug des sozialen Umfelds konzipiert.",
          correct: true,
          reason:
            "Richtig (S. 36): Gerade bei schweren psychiatrischen Erkrankungen wird flexibel und netzwerkorientiert gearbeitet.",
        },
        {
          text: "Im SYMPA-Konzept sind Einzelgespräche abgeschafft; Gespräche dürfen ausschliesslich in Grossgruppen stattfinden.",
          correct: false,
          reason:
            "Falsch (S. 37): Der erste SYMPA-Punkt nennt ausdrücklich «Systemische Gespräche im Einzel-, Familien- und Gruppensetting».",
        },
        {
          text: "Im SYMPA-Konzept kann das Reflecting Team in wöchentlichen Behandlungskonferenzen eingesetzt werden, wobei der Patient die Rolle eines «Teamsupervisors» einnimmt.",
          correct: true,
          reason:
            "Richtig (S. 37): Genau diese partizipative Einbindung der Patient:innenperspektive ist ein Markenzeichen von SYMPA.",
        },
      ],
      explanation:
        "Recovery, Open Dialogue, Trialog und SYMPA (S. 36–37) zeigen, dass systemische Haltungen (Ressourcen, Partizipation, soziales Umfeld, Transparenz) auch bei schweren psychiatrischen Erkrankungen im Akutsetting wirksam verankert werden können.",
      searchTerms: ["Recovery", "Open Dialogue", "SYMPA", "Einzel-, Familien- und Gruppensetting"],
    },

    /* =========================================================================
     * HR 2.5: Therapeutische Grundhaltung (Ochs), Beziehung & Ethik (6)
     * ========================================================================= */
    {
      id: "ps12-hr2-q25",
      goalId: "hr2-5",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 2,
      pageStart: 40,
      pageLabel: "HR Teil 2 · S. 40",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Leitprinzip der passenden der 4 Grundorientierungen der systemischen Haltung nach Ochs (2013, S. 40) zu.",
      pairs: [
        {
          left: "Der Blick richtet sich konsequent auf bereits vorhandene Stärken, Ausnahmen und konkrete Zukunftsentwürfe statt bloss auf Defizite.",
          right: "Lösungs- und Ressourcenorientierung",
        },
        {
          left: "Symptome werden stets in ihrem jeweiligen Umfeld, in wiederkehrenden Interaktionsschleifen und konkreten Rahmenbedingungen betrachtet.",
          right: "Muster- und Kontextorientierung",
        },
        {
          left: "Die Zusammenarbeit richtet sich präzise nach dem konkreten Anliegen und Mandat der hilfesuchenden Personen — nicht nach eigenen Therapeut:innen-Zielen.",
          right: "Auftrags- und Kundenorientierung",
        },
        {
          left: "Die therapeutische Allianz wird auf Augenhöhe, transparent und als gemeinsamer Aushandlungsprozess gestaltet.",
          right: "Kooperations- und Beziehungsorientierung",
        },
      ],
      options: [
        "Lösungs- und Ressourcenorientierung",
        "Muster- und Kontextorientierung",
        "Auftrags- und Kundenorientierung",
        "Kooperations- und Beziehungsorientierung",
      ],
      explanation:
        "Folie S. 40 fasst die Systemische Haltung nach Ochs (2013) in genau diesen vier Orientierungen zusammen: Lösungs- und Ressourcenorientierung, Muster- und Kontextorientierung, Auftrags- und Kundenorientierung sowie Kooperations- und Beziehungsorientierung.",
      searchTerms: ["Ochs", "Systemische Haltung", "Ressourcenorientierung", "Kontextorientierung", "Kundenorientierung"],
    },
    {
      id: "ps12-hr2-q26",
      goalId: "hr2-5",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 2,
      pageStart: 42,
      pageLabel: "HR Teil 2 · S. 42–43",
      type: "single",
      prompt:
        "Wie beschreibt Folie S. 42 (u. a. nach Loth & von Schlippe) das Zusammenspiel von «Metastabilität» und «Instabilität» in der therapeutischen Beziehung?",
      options: [
        "Die therapeutische Beziehung soll maximale Sicherheit ohne jede Irritation bieten, da Instabilität im System grundsätzlich schädlich ist.",
        "Veränderung braucht Instabilität auf Basis einer vertrauensvollen Beziehung (Metastabilität) — ohne Rahmen unethisch, nur Sicherheit lähmt.",
        "Die Beziehung entwickelte sich vom Kooperationsmodell (Kybernetik 1) zum direktiven Systemveränderungsmodell (Kybernetik 2), um Instabilität zu vermeiden.",
        "Metastabilität bedeutet, dass der Therapeut sich neutral heraushält und keinerlei vertrauensvolle Bindung eingeht.",
        "Die drei Schlüsselwörter der Beziehungsgestaltung lauten Autorität, Kontrolle und Deutungshoheit.",
      ],
      answer: 1,
      explanation:
        "Folie S. 42 formuliert die Balance exakt: Übergang vom Systemveränderungsmodell (Kybernetik I) zum Kooperationsmodell (Kybernetik 2); vertrauensvolle Beziehung = Metastabilität als Basis für herausfordernde Veränderung = Instabilität. Beide Extreme sind ungünstig: «Instabilität ohne sicheren Rahmen → ethisch nicht vertretbar» vs. «‹Nur› Sicherheit → Lähmung des therapeutischen Prozesses». Schlüsselwörter: Autonomie, Kooperation, Neutralität.",
      searchTerms: ["Metastabilität", "Instabilität", "Kooperationsmodell", "Loth & von Schlippe", "Lähmung"],
    },
    {
      id: "ps12-hr2-q27",
      goalId: "hr2-5",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 2,
      pageStart: 44,
      pageLabel: "HR Teil 2 · S. 44",
      type: "single",
      prompt:
        "Wie begründet Folie S. 44 den differenzierten Umgang mit den Begriffen «Klient:in» vs. «Patient:in» in der Systemischen Therapie?",
      options: [
        "Der Begriff «Patient:in» wird im gesamten Gesundheitssystem strikt abgelehnt, weil er die systemische Grundhaltung zerstört.",
        "Bevorzugt wird «Klient:in» (cliens = Kunde), doch im Gesundheitssystem ist «Patient:in» (patiens = leiden) oft anschlussfähiger.",
        "«Klient:in» leitet sich von lat. patiens ab und betont die Leidensperspektive, während «Patient:in» den Kundenstatus hervorhebt.",
        "«Patient:in» wird nur in der Paartherapie verwendet, «Klient:in» ausschliesslich in der stationären Akutpsychiatrie.",
        "Beide Begriffe sind etymologisch identisch und unterscheiden sich lediglich durch sprachliche Mode.",
      ],
      answer: 1,
      explanation:
        "Folie S. 44 differenziert kontextsensitiv: Bevorzugt wird «Klient:in» (lat. cliens = Kunde; betont Autonomie/Auftrag), doch im Rahmen des Gesundheitssystems erscheint «Patient:in» (lat. patiens = leiden, erdulden) passender, da er anschlussfähiger an die Sprache des Gesundheitssystems ist.",
      searchTerms: ["Patient", "Klientin", "cliens", "patiens", "anschlussfähiger"],
    },
    {
      id: "ps12-hr2-q28",
      goalId: "hr2-5",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 2,
      pageStart: 46,
      pageLabel: "HR Teil 2 · S. 46",
      type: "match",
      prompt:
        "Ordnen Sie jede psychotherapeutische Situation dem jeweils zentral berührten Medizinethik-Prinzip nach Beauchamp & Childress (2013, S. 46) zu.",
      pairs: [
        {
          left: "Vor Beginn einer Intervention klärt die Therapeutin umfassend über Nutzen, Risiken und Alternativen auf und holt ohne Druck die freie informierte Einwilligung (Informed Consent) ein.",
          right: "1. Respekt vor Autonomie (Autonomy)",
        },
        {
          left: "Der Therapeut wählt aktiv wirksame Massnahmen, die gezielt Linderung verschaffen sowie psychische Gesundheit und Lebensqualität fördern.",
          right: "2. Fürsorge (Beneficence)",
        },
        {
          left: "Eine stark konfrontative Übung wird bewusst unterlassen, weil sie die aktuell instabile Klientin gefährden oder retraumatisieren könnte.",
          right: "3. Nichtschaden (Non-Maleficence)",
        },
        {
          left: "Eine Praxis stellt sicher, dass Behandlungsplätze fair vergeben und alle Menschen unabhängig von Herkunft, Status oder Diagnose unvoreingenommen und respektvoll behandelt werden.",
          right: "4. Gerechtigkeit (Justice)",
        },
      ],
      options: [
        "1. Respekt vor Autonomie (Autonomy)",
        "2. Fürsorge (Beneficence)",
        "3. Nichtschaden (Non-Maleficence)",
        "4. Gerechtigkeit (Justice)",
      ],
      explanation:
        "Folie S. 46 definiert die vier ethischen Prinzipien nach Beauchamp & Childress (2013): (1) Respekt vor Autonomie (freie Willensbildung, Aufklärung, Informed Consent), (2) Fürsorge (aktives Handeln zum Wohl/Linderung), (3) Nichtschaden (keinen Schaden zufügen, vor Gefahren schützen, Missbrauch/unfreiwillige Eingriffe vermeiden) und (4) Gerechtigkeit (faire Ressourcenverteilung, unvoreingenommene respektvolle Behandlung).",
      searchTerms: ["Beauchamp & Childress", "Autonomie", "Fürsorge", "Nichtschaden", "Gerechtigkeit"],
    },
    {
      id: "ps12-hr2-q29",
      goalId: "hr2-5",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 2,
      pageStart: 46,
      pageLabel: "HR Teil 2 · S. 46",
      type: "single",
      prompt:
        "Ein Patient äussert im Gespräch konkrete Suizidabsichten, lehnt jedoch jede Schutzmassnahme und die Information von Angehörigen strikt ab. Welcher spezifische Prinzipienkonflikt nach Beauchamp & Childress (2013) wird auf Folie S. 46 für Situationen der Selbst- oder Fremdgefährdung ausdrücklich hervorgehoben?",
      options: [
        "Ein Konflikt zwischen dem Nicht-Schadens-Prinzip und dem Prinzip der Gerechtigkeit.",
        "Ein Konflikt zwischen dem Respekt vor Autonomie und der Fürsorgepflicht.",
        "Ein Konflikt zwischen therapeutischer Neutralität und dem Prinzip der Gerechtigkeit.",
        "Ein Konflikt zwischen dem Gebot der Allparteilichkeit und der Schweigepflicht.",
        "Ein Konflikt zwischen dem Kundenstatus («Klient:in») und der Neutralitätspflicht.",
      ],
      answer: 1,
      explanation:
        "Folie S. 46 weist direkt im Einleitungssatz darauf hin: «Es kann zu Situationen kommen, in denen (1) Respekt vor Autonomie und die (2) Fürsorgepflicht in Konflikt geraten (insbesondere bei Selbst- und Fremdgefährdung).»",
      searchTerms: ["Beauchamp & Childress", "Autonomie", "Fürsorgepflicht", "Selbst- und Fremdgefährdung"],
    },
    {
      id: "ps12-hr2-q30",
      goalId: "hr2-5",
      unitId: "hr-haltung-erstgespraech",
      skriptNum: 2,
      pageStart: 42,
      pageLabel: "HR Teil 2 · S. 39–46",
      type: "kprim",
      prompt:
        "Beurteilen Sie die folgenden Aussagen zur systemischen Grundhaltung, Beziehungsgestaltung und den klinischen Spannungsfeldern (S. 39–46).",
      statements: [
        {
          text: "Die therapeutische Beziehung in der Systemischen Therapie entwickelte sich historisch von einem Systemveränderungsmodell (Kybernetik I) hin zu einem Kooperationsmodell (Kybernetik 2).",
          correct: true,
          reason:
            "Richtig (S. 42): Diese Entwicklung spiegelt den Wandel nach der konstruktivistischen Wende wider.",
        },
        {
          text: "Auf Folie S. 45 werden die praktischen Spannungsfelder der Beziehungsgestaltung unter anderem durch die Pole «Nicht-Wissen vs. Wissen» und «Begleiten vs. Behandeln» illustriert.",
          correct: true,
          reason:
            "Richtig (S. 45): Genau diese beiden Gegensatzpaare ergänzen Spannungsfeld 1 und 2 auf der Folie.",
        },
        {
          text: "Im Sinne der konstruktivistischen Haltung ist eine systemische Psychotherapeutin im Gesundheitssystem nicht an medizinethische Richtlinien gebunden.",
          correct: false,
          reason:
            "Falsch (S. 46): Als Teil des Gesundheitssystems muss sich Psychotherapie ausdrücklich an medizinethischen Richtlinien (Beauchamp & Childress) orientieren.",
        },
        {
          text: "Die drei Schlüsselwörter der systemischen Beziehungsgestaltung auf Folie S. 42 lauten Autonomie, Kooperation und Neutralität.",
          correct: true,
          reason:
            "Richtig (S. 42): Genau diese drei Schlüsselwörter sind auf der Folie fett hervorgehoben.",
        },
      ],
      explanation:
        "Eine reife systemische Grundhaltung (S. 39–46) verbindet Ochs’ vier Orientierungen mit dem Kooperationsmodell (Autonomie, Kooperation, Neutralität), balanciert Metastabilität vs. Instabilität sowie Wissen vs. Nicht-Wissen und handelt verbindlich im Rahmen medizinethischer Prinzipien.",
      searchTerms: ["Kooperationsmodell", "Nicht-Wissen", "Begleiten vs. Behandeln", "Autonomie", "Neutralität"],
    },
  ];
})();
