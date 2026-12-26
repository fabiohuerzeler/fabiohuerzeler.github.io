/* ============================================================================
 * KP1 Lernziele — Prüfungsnahes Fragenpaket Block 3 (Skript 4)
 * 42 anspruchsvolle Fragen über alle 5 Block-3-Lernziele (LZ 3.1 bis LZ 3.5)
 * ZHAW-Niveau: klinische Vignetten, ICD-10/11-Fallen, keine Wort-Spoiler
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B3 = [
    // =========================================================================
    // LZ 3.1: Traumabegriff, Trauma-Arten & Verläufe (S. 17–20, 28, 31) — 7 Fragen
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
        "Welches Kriterium grenzt ein «Trauma» im engeren Sinne der WHO/ICD-10 (Skript 4, S. 19) am präzisesten von einem sonstigen belastenden Lebensereignis (wie Scheidung oder Arbeitsplatzverlust) ab?",
      options: [
        "Ein Trauma muss zwingend wiederholt über mehrere Monate einwirken, während einmalige Ereignisse nur eine Anpassungsstörung auslösen.",
        "Ein Ereignis aussergewöhnlicher Bedrohung oder Katastrophe, das bei fast jedem tiefe Verzweiflung auslösen würde.",
        "Die Tatsache, dass die betroffene Person bereits vor dem Ereignis eine psychische Vulnerabilität oder Vorbehandlung aufwies.",
        "Das sofortige Auftreten einer Bewusstseinstrübung mit vollständiger Amnesie innerhalb der ersten 24 Stunden.",
        "Eine subjektive Überforderung, bei der ausschliesslich die individuelle Bewertung zählt und das Ereignis selbst keine Rolle spielt.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 19) zitiert die klassische WHO-Definition (ICD-10): Ein belastendes Ereignis aussergewöhnlicher Bedrohung oder katastrophenartigen Ausmasses, das bei fast jedem tiefe Verzweiflung hervorrufen würde (im Gegensatz zu alltäglichen/normativen Lebenskrisen wie Trennung oder Jobverlust, die eher F43.2 auslösen).",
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
        "Ordnen Sie jede Patientenäusserung dem passenden psychologischen Merkmal einer traumatischen Erfahrung (Skript 4, S. 19) bzw. dem abzugrenzenden Konzept zu.",
      pairs: [
        {
          left: "«Es kam aus dem Nichts — eine Sekunde vorher lachten wir noch, und im nächsten Moment lag alles in Trümmern.»",
          right: "Plötzliches, unvorhersehbares Auftreten",
        },
        {
          left: "«Ich war wie gelähmt vor Grauen und hatte das Gefühl, gleich nicht mehr zu überleben.»",
          right: "Tiefes Entsetzen / Angst",
        },
        {
          left: "«Egal, was ich versucht hätte — ich war der Situation völlig ausgeliefert und konnte nichts beeinflussen.»",
          right: "Subjektiver Kontrollverlust",
        },
        {
          left: "«Seitdem glaube ich nicht mehr daran, dass die Welt grundsätzlich sicher oder gerecht ist.»",
          right: "Infragestellung des eigenen Wertesystems",
        },
        {
          left: "«Seit ich krankgeschrieben bin, kümmert sich meine Familie endlich intensiv um mich und ich muss die überfordernde Arbeit nicht mehr aushalten.»",
          right: "Sekundärer Krankheitsgewinn",
        },
      ],
      options: [
        "Plötzliches, unvorhersehbares Auftreten",
        "Tiefes Entsetzen / Angst",
        "Subjektiver Kontrollverlust",
        "Infragestellung des eigenen Wertesystems",
        "Sekundärer Krankheitsgewinn",
      ],
      explanation:
        "Genau diese vier Erlebnisdimensionen (plötzliches Auftreten, Entsetzen, subjektiver Kontrollverlust, Erschütterung des Welt-/Wertesystems) kennzeichnen traumatische Situationen (Skript 4, S. 19).",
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
        "Beurteilen Sie folgende Aussagen zu prototypischen Verläufen nach potenziell traumatischen Ereignissen (Bonanno; Skript 4, S. 20, 28 & 31):",
      statements: [
        {
          text: "Die grosse Mehrheit der Menschen, die ein potenziell traumatisches Ereignis erleben, zeigt langfristig Resilienz oder erholt sich ohne chronische PTBS.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 20 & 28): Im Mittel entwickeln ca. 25 % eine PTBS; Resilienz und Erholung sind häufiger als chronische Verläufe.",
        },
        {
          text: "Nach einem schweren Trauma treten psychische Folgestörungen fast ausschliesslich in Form einer PTBS auf, kaum aber als Depression, Angst- oder Substanzstörung.",
          correct: false,
          reason: "Falsch (Skript 4, S. 31): Traumata können eine Vielzahl anderer Störungen nach sich ziehen (Depressionen, Angst-, Substanz-, dissoziative und somatoforme Störungen).",
        },
        {
          text: "Neben Resilienz, Erholung und chronischem Verlauf beschreibt Bonanno auch einen verzögerten Verlauf, bei dem Belastungssymptome erst zeitversetzt ansteigen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 20): Genau diese vier prototypischen Verlaufskurven (Resilienz, Erholung, verzögert, chronisch) werden unterschieden.",
        },
        {
          text: "Das Risiko, nach einem Trauma eine PTBS zu entwickeln, ist unabhängig von der Art des Traumas bei Verkehrsunfällen und sexueller Gewalt etwa gleich hoch.",
          correct: false,
          reason: "Falsch (Skript 4, S. 28): Zwischenmenschliche, v. a. sexuelle Gewalt führt mit ca. 50 % deutlich häufiger zu PTBS als Verkehrsunfälle oder schwere Organerkrankungen (~10 %).",
        },
      ],
      explanation:
        "Bonannos vier Verlaufsmuster, das hohe Gewicht zwischenmenschlicher Gewalt (~50 % vs. ~10 %) und die diagnostische Breite möglicher Traumafolgen prägen LZ 3.1 (Skript 4, S. 20, 28 & 31).",
      searchTerms: ["Bonanno", "25 %", "Vielzahl anderer Störungen", "Art des Traumas"],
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
        "Welche Trauma-Kategorie geht gemäss epidemiologischen Daten in Skript 4 (S. 28) mit dem höchsten bedingten PTBS-Risiko (ca. 50 %) einher?",
      options: [
        "Schwere Verkehrsunfälle mit stationärem Spitalaufenthalt.",
        "Naturkatastrophen wie Überschwemmungen oder Erdbeben.",
        "Physische und insbesondere sexuelle Gewalt durch andere Menschen.",
        "Diagnose einer plötzlich lebensbedrohlichen somatischen Organerkrankung.",
        "Unerwartete berufliche Kündigung oder wirtschaftlicher Konkurs.",
      ],
      answer: 2,
      explanation:
        "Skript 4 (S. 28): Interpersonelle, vorsätzliche Traumatisierungen — insbesondere physische und sexuelle Angriffe — weisen mit ~50 % das höchste PTBS-Risiko auf (Verkehrsunfälle/schwere Organerkrankungen liegen bei ca. 10 %).",
      searchTerms: ["Art des Traumas", "sexueller Art", "50 %", "Verkehrsunfallopfer"],
    },
    {
      id: "lz3-q05",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 19,
      pageLabel: "Skript 4 · S. 19 & 27",
      type: "single",
      prompt:
        "Wie verändert die ICD-11 das Traumakriterium im Vergleich zur älteren ICD-10-Formulierung («bei fast jedem tiefe Verzweiflung»)?",
      options: [
        "Die ICD-11 schliesst chronisch wiederholte Gewalterfahrungen aus dem Traumabegriff aus und beschränkt ihn auf einmalige Katastrophen.",
        "Sie richtet das Kriterium am extrem bedrohlichen Charakter im individuellen Erleben statt an einer Normreaktion aus.",
        "Die ICD-11 verzichtet für die PTBS vollständig auf ein auslösendes Ereignis und diagnostiziert allein nach Symptomen.",
        "Die ICD-11 verlangt neu, dass eine körperliche Verletzung mit mindestens dreitägiger Hospitalisierung stattgefunden hat.",
        "Die ICD-11 erweitert das Traumakriterium ausdrücklich auf normale Alltagsstressoren wie Prüfungsversagen oder Umzug.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 27): Die ICD-11 beschreibt die Exposition gegenüber einem extrem bedrohlichen oder entsetzlichen Ereignis (oder einer Serie von Ereignissen) stärker unter Einbezug des individuellen Erlebens und überwindet die starre Formel «bei fast jedem».",
      searchTerms: ["Trauma", "ICD-11", "individuellen Erleben", "Bedrohung"],
    },
    {
      id: "lz3-q06",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 20,
      pageLabel: "Skript 4 · S. 20 & 31",
      type: "match",
      prompt:
        "Ordnen Sie jede Verlaufsschilderung dem passenden prototypischen Traumaverlauf (Bonanno, Skript 4 S. 20) bzw. dem abzugrenzenden Störungsverlauf zu.",
      pairs: [
        {
          left: "In den ersten Tagen stark aufgewühlt, doch über die folgenden Monate hinweg durchwegs stabiles psychisches Funktionsniveau ohne klinisches Syndrom.",
          right: "Resilienz",
        },
        {
          left: "In den ersten Wochen deutliche Schlafstörungen und Schreckhaftigkeit, die innerhalb von sechs Monaten schrittweise vollständig abklingen.",
          right: "Erholung (Recovery)",
        },
        {
          left: "Direkt nach dem Ereignis scheinbar gefasst und funktionsfähig; erst vier Monate später setzen massive Albträume und Vermeidung ein.",
          right: "Verzögerter Verlauf",
        },
        {
          left: "Unmittelbar nach dem Ereignis starke Belastungssymptome, die ohne wesentliche Besserung über mehr als zwei Jahre fortbestehen.",
          right: "Chronischer Verlauf",
        },
        {
          left: "Auf eine mehrwöchige Phase tiefer Niedergeschlagenheit folgt abrupt eine Periode mit kaum Schlafbedarf, Ideenflucht und übersteigertem Tatendrang.",
          right: "Bipolarer Phasenwechsel",
        },
      ],
      options: [
        "Resilienz",
        "Erholung (Recovery)",
        "Verzögerter Verlauf",
        "Chronischer Verlauf",
        "Bipolarer Phasenwechsel",
      ],
      explanation:
        "Bonannos Verlaufsmodell (Skript 4, S. 20) zeigt, dass akute Erstsymptome noch keine Chronifizierung vorhersagen und verzögerte Verläufe klinisch nicht übersehen werden dürfen.",
      searchTerms: ["Bonanno", "Verlauf", "Resilienz", "Erholung"],
    },
    {
      id: "lz3-q07",
      goalId: "lz-3-bel-trauma",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 31,
      pageLabel: "Skript 4 · S. 19 & 31",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zum Zusammenhang zwischen belastenden Ereignissen, Traumafolgen und Diagnostik (Skript 4, S. 19, 31 & 34):",
      statements: [
        {
          text: "Im Gegensatz zu fast allen anderen Kapiteln der ICD-10 ist bei F43 ein definierter ätiologischer Faktor (Belastung bzw. Trauma) zwingendes Diagnosekriterium.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 19 & 34): F43-Störungen sind ausdrücklich als kausal durch ein Ereignis bedingt konzipiert (anders als sonst überwiegend ätiologieneutrale Diagnosen).",
        },
        {
          text: "Nach einem schweren Trauma treten psychische Folgestörungen fast ausschliesslich als PTBS auf; dissoziative oder depressive Störungen gelten nicht als Traumafolgen.",
          correct: false,
          reason: "Falsch (Skript 4, S. 31): Hoyer & Knappe betonen das breite Spektrum möglicher Traumafolgestörungen (u. a. Depressionen, Angst-, Substanz- und dissoziative Störungen).",
        },
        {
          text: "Wird eine schwere depressive Episode durch eine schmerzhafte Trennung ausgelöst, muss sie wegen des äusseren Auslösers zwingend als PTBS (F43.1) kodiert werden.",
          correct: false,
          reason: "Falsch (Skript 4, S. 19 & 34): Eine Trennung erfüllt kein Extremtrauma-Kriterium, und wenn volle Kriterien einer depressiven Episode vorliegen, ist F32 (nicht F43.1 und nicht F43.2) zu prüfen.",
        },
        {
          text: "In der Differenzialdiagnostik von F43 spielt es keine Rolle, ob ein Ereignis kausale Ursache war oder bloss eine vorbestehende Störung ausgelöst hat.",
          correct: false,
          reason: "Falsch (Skript 4, S. 34): Gerade die Trennung zwischen Auslöse- und Kausalfaktor ist für die F43-Diagnostik zentral.",
        },
      ],
      explanation:
        "Die Sonderstellung von F43 als ätiologisch definierte Kategorie und die Unterscheidung von Kausal- vs. Auslösefaktor sind zentrale Leitlinien von Block 3.",
      searchTerms: ["Auslöse- oder Kausalfaktoren", "dissoziative Störungen", "Hoyer & Knappe"],
    },

    // =========================================================================
    // LZ 3.2: PTBS, ABR & Anpassungsstörung (S. 24–34) — 9 Fragen
    // =========================================================================
    {
      id: "lz3-q08",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 26,
      pageLabel: "Skript 4 · S. 26",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete Patientenschilderung dem entsprechenden Hauptsymptomcluster der PTBS nach ICD-10 bzw. dem abzugrenzenden psychotischen Phänomen (Skript 4, S. 26) zu.",
      pairs: [
        {
          left: "Ein Unfallopfer riecht plötzlich Benzin und erlebt mitten im Supermarkt den Aufprall so lebhaft, als passiere er gerade erneut.",
          right: "Wiedererleben (Intrusionen / Flashbacks)",
        },
        {
          left: "Die Patientin nimmt täglich einen 40-minütigen Umweg in Kauf, um die Kreuzung und jegliche Gespräche über den Vorfall zu umgehen.",
          right: "Vermeidung",
        },
        {
          left: "Der Patient fühlt sich seit Wochen innerlich taub, wie hinter einer Glaswand, und empfindet weder Freude noch Nähe zu seiner Familie.",
          right: "Emotionale Stumpfheit (Numbing)",
        },
        {
          left: "Bereits das Zuschlagen einer Autotür lässt die Patientin extrem zusammenzucken; sie scannt permanent den Raum und schläft kaum durch.",
          right: "Vegetative Übererregbarkeit (Hyperarousal)",
        },
        {
          left: "Ein Patient ist überzeugt, dass fremde Mächte gezielt fremde Sätze von aussen direkt in seinen Kopf einspeisen, die nicht von ihm selbst stammen.",
          right: "Ich-Störung (Gedankeneingebung)",
        },
      ],
      options: [
        "Wiedererleben (Intrusionen / Flashbacks)",
        "Vermeidung",
        "Emotionale Stumpfheit (Numbing)",
        "Vegetative Übererregbarkeit (Hyperarousal)",
        "Ich-Störung (Gedankeneingebung)",
      ],
      explanation:
        "Skript 4 (S. 26) beschreibt die vier klassischen PTBS-Bereiche in der ICD-10: Intrusionen/Flashbacks, Vermeidung, Numbing/Teilnahmslosigkeit sowie Hyperarousal/Vigilanzsteigerung.",
      searchTerms: ["Intrusionen", "numbing", "Hyperarousal", "Vigilanzsteigerung"],
    },
    {
      id: "lz3-q09",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 32,
      pageLabel: "Skript 4 · S. 26, 32–33",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Szenario der passenden Diagnose bzw. klinischen Einordnung nach ICD-10 (Skript 4, S. 26 & 32–33) zu.",
      pairs: [
        {
          left: "Zwei Stunden nach einem schweren Hausbrand wirkt ein Betroffener erst wie betäubt und desorientiert, dann ruhelos; nach 48 Stunden klingen die Symptome weitgehend ab.",
          right: "F43.0 Akute Belastungsreaktion (ABR)",
        },
        {
          left: "Drei Monate nach einem gewaltsamen Überfall bestehen quälende Albträume, Flashbacks, massive Vermeidung von Dunkelheit und permanente Schreckhaftigkeit.",
          right: "F43.1 Posttraumatische Belastungsstörung (PTBS)",
        },
        {
          left: "Drei Wochen nach einer unerwarteten Kündigung und Scheidung entwickelt eine Person gedrückte Stimmung, Besorgnis und Überforderung im Alltag, ohne Kriterien einer vollen F32 zu erfüllen.",
          right: "F43.2 Anpassungsstörung",
        },
        {
          left: "Zehn Monate nach dem Verlust des Arbeitsplatzes dauern die ängstlich-depressiven Anpassungssymptome noch an, nachdem der Stressor längst beendet ist.",
          right: "Zeitkriterium von F43.2 überschritten (andere Diagnose prüfen)",
        },
        {
          left: "Seit sechs Wochen bestehen tiefgreifende Freudlosigkeit, massive Antriebslosigkeit, wertlose Selbstvorwürfe, Früherwachen und konkrete Suizidgedanken mit vollständiger Arbeitsunfähigkeit.",
          right: "F32.2 Schwere depressive Episode",
        },
      ],
      options: [
        "F43.0 Akute Belastungsreaktion (ABR)",
        "F43.1 Posttraumatische Belastungsstörung (PTBS)",
        "F43.2 Anpassungsstörung",
        "Zeitkriterium von F43.2 überschritten (andere Diagnose prüfen)",
        "F32.2 Schwere depressive Episode",
      ],
      explanation:
        "Skript 4 (S. 26, 32–33): F43.0 setzt unmittelbar (Minuten/Stunden) nach Extrembelastung ein und klingt binnen Stunden bis Tagen ab; F43.1 folgt nach Extremtrauma (Latenz Wochen bis Monate); F43.2 beginnt innerhalb 1 Monats nach normalem Lebensereignis und dauert i. d. R. maximal 6 Monate (Ausnahme längere depressive Reaktion bis 2 J.).",
      searchTerms: ["Betäubung", "F43.0", "F43.2", "6 Monate"],
    },
    {
      id: "lz3-q10",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 27,
      pageLabel: "Skript 4 · S. 27",
      type: "single",
      prompt:
        "Welche drei Zusatzsymptom-Domänen (Störungen der Selbstorganisation) kommen in der ICD-11 zu den drei Kernkriterien der PTBS hinzu, um eine Komplexe PTBS (kPTBS) zu diagnostizieren?",
      options: [
        "Akustische Halluzinationen, Wahngewissheit und ausgeprägte formale Denkstörungen.",
        "Emotionsregulationsprobleme, negatives Selbstkonzept und anhaltende Beziehungsprobleme.",
        "Wiederkehrende Panikattacken, agoraphobische Vermeidung und chronische Schmerzsymptome.",
        "Dissoziative Amnesie, Konversionslähmungen und starkes psychotropes Substanz-Craving.",
        "Ich-dystone Zwangsgedanken, neutralisierende Kontrollrituale und rigider Perfektionismus.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 27): ICD-11-PTBS = 3 Kernkriterien (Wiedererleben im Hier-und-Jetzt, Vermeidung, anhaltende Bedrohungswahrnehmung). Komplexe PTBS (kPTBS) = diese 3 PLUS 3 Störungen der Selbstorganisation: Emotionsregulationsprobleme, negatives Selbstkonzept (Scham/Schuld/Wertlosigkeit) und Beziehungsprobleme.",
      searchTerms: ["Emotionsregulationsprobleme", "Negatives Selbstkonzept", "Bedrohungswahrnehmung", "komplexen PTBS"],
    },
    {
      id: "lz3-q11",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 24,
      pageLabel: "Skript 4 · S. 24–25",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den strukturellen Veränderungen der stressassoziierten Störungen in der ICD-11 (Skript 4, S. 24–25):",
      statements: [
        {
          text: "Die Akute Belastungsreaktion (bisher F43.0) gilt in der ICD-11 nicht mehr als psychische Störung, sondern als normale Reaktion unter den Faktoren, die den Gesundheitszustand beeinflussen (Kapitel 24).",
          correct: true,
          reason: "Korrekt (Skript 4, S. 25): Die ABR wird entpathologisiert, weil eine kurzfristige Akutreaktion nach Extremstress nicht per se krankhaft ist.",
        },
        {
          text: "Die Anpassungsstörung wird in der ICD-11 schärfer über zwei positive Kernmerkmale definiert: anhaltende gedankliche Überbeschäftigung mit dem Stressor und Fehlanpassung.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 25): Damit verliert F43.2 den Charakter einer reinen Rest- bzw. Ausschlusskategorie.",
        },
        {
          text: "Die Anhaltende Trauerstörung wird neu aufgenommen und erfordert eine aussergewöhnlich lange (über kulturelle Normen hinaus, mind. 6 Monate) anhaltende, beeinträchtigende Trauerreaktion.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 25): Sie grenzt pathologisch anhaltende Trauer von normaler Trauer ab.",
        },
        {
          text: "In der ICD-11 werden PTBS und Komplexe PTBS so definiert, dass eine Patientin beide Diagnosen gleichzeitig als Doppeldiagnose erhalten soll.",
          correct: false,
          reason: "Falsch (Skript 4, S. 25 & 27): PTBS und kPTBS schliessen einander aus — wenn alle 6 Bereiche erfüllt sind, wird allein kPTBS (nicht PTBS + kPTBS) kodiert.",
        },
      ],
      explanation:
        "Wegfall der ABR als Störung, positive Neudefinition der Anpassungsstörung, Aufnahme der anhaltenden Trauerstörung und das Ausschlussverhältnis PTBS vs. kPTBS prägen die ICD-11 (Skript 4, S. 24–27).",
      searchTerms: ["Komplexe PTBS", "Anhaltende Trauerstörung", "Akute Belastungsreaktion", "Überbeschäftigung"],
    },
    {
      id: "lz3-q12",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 28,
      pageLabel: "Skript 4 · S. 28–30",
      type: "single",
      prompt:
        "Welche Aussage zur Epidemiologie der PTBS trifft gemäss Skript 4 (S. 28) zu?",
      options: [
        "Männer weisen eine doppelt so hohe PTBS-Lebenszeitprävalenz auf wie Frauen, da sie häufiger Arbeits- und Verkehrsunfälle erleben.",
        "Prävalenz 1–7 %, Frauen rund doppelt so häufig betroffen (~10 % vs. 5 %), ca. 25 % entwickeln nach Trauma eine PTBS.",
        "Fast 80 % aller Personen, die ein traumatisches Ereignis erleben, erfüllen im Anschluss die Vollkriterien einer PTBS.",
        "Die Lebenszeitprävalenz liegt bei 20–25 % ohne relevante Geschlechterunterschiede.",
        "Frauen entwickeln nur halb so häufig eine PTBS wie Männer, zeigen aber dreimal häufiger eine Akute Belastungsreaktion.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 28): Lebenszeitprävalenz 1–7 %, Frauen rund doppelt so häufig betroffen (10,4 % vs. 5 %, u. a. durch höhere Exposition gegenüber sexueller Gewalt), bedingte PTBS-Rate nach Trauma im Mittel ~25 %.",
      searchTerms: ["1 % - 7 %", "10.4 %", "doppelt so häufig", "25 %"],
    },
    {
      id: "lz3-q13",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 30,
      pageLabel: "Skript 4 · S. 30",
      type: "kprim",
      prompt:
        "In der Latent-Class-Analyse von Galatzer-Levy et al. (2013, Skript 4 S. 30) wurden Komorbiditätsmuster bei PTBS untersucht. Beurteilen Sie folgende Aussagen:",
      statements: [
        {
          text: "Eine PTBS tritt klinisch nur selten isoliert auf; häufig bestehen komorbide depressive Störungen, Angststörungen oder Substanzabhängigkeiten.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 30): Hohe Komorbidität ist eher die Regel als die Ausnahme.",
        },
        {
          text: "Die Gruppe mit hoher Komorbidität (Stimmungs-, Angst- und Substanzstörungen) weist im Vergleich zu gering komorbiden PTBS-Fällen deutlich höhere Suizidalitätsraten und stärkere Beeinträchtigung auf.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 30): Die hochkomorbide Subgruppe zeigt die stärkste klinische Belastung und höchste Suizidgedankenrate.",
        },
        {
          text: "Komorbider Substanzkonsum (oft als Selbstmedikationsversuch) geht in der Studie mit deutlich stärkerer Beeinträchtigung und höherem Suizidrisiko einher.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 30): Substanzabhängigkeit verschärft Verlauf, Komorbidität und Suizidalität massiv.",
        },
        {
          text: "Komorbide Symptome müssen bei PTBS in der Diagnostik mitabgeklärt werden, weil sie die Behandlungsplanung und Risikoabschätzung wesentlich beeinflussen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 30 & 34): Breite Diagnostik verhindert das Übersehen schwerer Begleiterkrankungen.",
        },
      ],
      explanation:
        "Galatzer-Levy et al. (2013, Skript 4 S. 30) zeigen eindrücklich, wie Komorbiditätsprofile Schweregrad und Suizidalität bei PTBS massiv prägen.",
      searchTerms: ["Galatzer-Levy", "Latent Class Analysis", "suicidal ideation", "substance dependent"],
    },
    {
      id: "lz3-q14",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 33,
      pageLabel: "Skript 4 · S. 32–34",
      type: "single",
      prompt:
        "Eine Patientin entwickelt zwei Wochen nach einer unerwarteten Trennung starke Niedergeschlagenheit, Interessenverlust, Schlafstörungen, Gewichtsverlust, Wertlosigkeitsgefühle und Konzentrationsstörungen — alle Kriterien einer mittelgradigen depressiven Episode (F32.1) sind über vier Wochen erfüllt. Welche Diagnoseregel der ICD-10 greift hier?",
      options: [
        "Da ein klares Lebensereignis vorausging, darf ausschliesslich F43.2 Anpassungsstörung kodiert werden.",
        "Da die Vollkriterien einer anderen spezifischen Störung (F32.1) erfüllt sind, wird F32.1 und nicht F43.2 vergeben.",
        "Weil der Stressor weniger als einen Monat zurückliegt, muss zwingend F43.0 Akute Belastungsreaktion kodiert werden.",
        "Es werden grundsätzlich F43.2 und F32.1 gemeinsam als Pflicht-Doppeldiagnose verschlüsselt.",
        "Wegen der hohen subjektiven Verzweiflung ist das Ereignis als Extremtrauma (F43.1 PTBS) zu werten.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 33–34): Die Anpassungsstörung (F43.2) ist in der ICD-10 nachrangig — sobald die Symptome in Art und Schweregrad die vollen Kriterien einer anderen spezifischen Störung (z. B. F32.1) erfüllen, hat diese Vorrang.",
      searchTerms: ["F43.2", "Anpassungsstörung", "Differenzialdiagnose", "Auslöse- oder Kausalfaktoren"],
    },
    {
      id: "lz3-q15",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 27,
      pageLabel: "Skript 4 · S. 26–27",
      type: "single",
      prompt:
        "Worin liegt ein zentraler Unterschied zwischen der PTBS-Definition in der ICD-11 und derjenigen in der ICD-10 bzw. im DSM-5?",
      options: [
        "Die ICD-11 erweitert die PTBS auf über 20 unspezifische Symptome inkl. Schlafstörungen und Konzentrationsprobleme.",
        "Sie konzentriert sich auf drei spezifische Kernsymptome (Wiedererleben, Vermeidung, Bedrohungswahrnehmung).",
        "Die ICD-11 streicht das Kriterium des Wiedererlebens (Intrusionen) zugunsten von emotionaler Taubheit.",
        "Die ICD-11 verlangt für die PTBS zwingend den Nachweis von Beziehungsstörungen und negativem Selbstkonzept.",
        "Die ICD-11 erlaubt die PTBS-Diagnose erst nach einer Mindestdauer von sechs Monaten.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 27): Um die klinische Nützlichkeit zu erhöhen und unspezifische Überschneidungen (z. B. Schlafstörungen, Konzentrationsprobleme) zu reduzieren, verdichtet die ICD-11 die PTBS auf 3 eng definierte Kernsymptome (Wiedererleben, Vermeidung, Bedrohungswahrnehmung).",
      searchTerms: ["Bedrohungswahrnehmung", "ICD-11", "PTBS", "Wiedererleben"],
    },
    {
      id: "lz3-q16",
      goalId: "lz-3-bel-ptbs",
      unitId: "belastung",
      skriptNum: 4,
      pageStart: 32,
      pageLabel: "Skript 4 · S. 26 & 32–34",
      type: "single",
      prompt:
        "Welche der folgenden Aussagen zum zeitlichen Verlauf von Akuter Belastungsreaktion (F43.0) und PTBS (F43.1) nach ICD-10 ist FALSCH?",
      options: [
        "Die Akute Belastungsreaktion tritt unmittelbar (innerhalb von Minuten bis Stunden) nach dem Extremstressor auf.",
        "Die Akute Belastungsreaktion klingt nach ICD-10 typischerweise rasch ab (innerhalb von Stunden bis wenigen Tagen).",
        "Eine PTBS beginnt nach ICD-10 gewöhnlich mit einer Latenz von einigen Wochen bis Monaten (selten mehr als 6 Monate) nach dem Trauma.",
        "Drei Tage Betäubung und Desorientiertheit direkt nach Trauma mit rascher Remission gelten bereits als PTBS.",
        "Ein Teil der Betroffenen entwickelt nach einer Akuten Belastungsreaktion im weiteren Verlauf keine PTBS, sondern erholt sich vollständig.",
      ],
      answer: 3,
      explanation:
        "Eine 3-tägige, rasch abklingende Akutreaktion unmittelbar nach einem Trauma entspricht einer Akuten Belastungsreaktion (F43.0) — keinesfalls einer PTBS (F43.1, Skript 4 S. 26 & 32).",
      searchTerms: ["F43.0", "F43.1", "Latenz", "Betäubung"],
    },

    // =========================================================================
    // LZ 3.3: Substanzstörungen — Konzepte, ICD-10 & ICD-11 (S. 38–51) — 8 Fragen
    // =========================================================================
    {
      id: "lz3-q17",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 38,
      pageLabel: "Skript 4 · S. 38–39",
      type: "single",
      prompt:
        "Nach Lindenmeyer (2001, Skript 4 S. 38): Welche pharmakologisch-lerntheoretische Dynamik macht eine psychotrope Substanz grundsätzlich zu einem Suchtmittel?",
      options: [
        "Eine Substanz gilt nur dann als Suchtmittel, wenn sie gesetzlich verboten ist und bereits beim ersten Konsum körperliche Entzugssymptome auslöst.",
        "Auf eine als angenehm erlebte Hauptwirkung folgt eine unangenehme Nach-/Nebenwirkung, die durch erneute Einnahme rasch beseitigt werden kann.",
        "Die Substanz bewirkt eine dauerhafte Hemmung des neuronalen Belohnungssystems, ohne akute Effekte auf das zentrale Nervensystem.",
        "Ein Suchtmittel erzeugt ausschliesslich psychische Abhängigkeit, während körperliche Toleranz nur bei Medikamenten auftritt.",
        "Eine Substanz wird erst dann zum Suchtmittel, wenn gleichzeitig mindestens zwei verschiedene Stoffe kombiniert werden.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 38): Psychotrope Substanzen wirken auf das ZNS und aktivieren das Belohnungssystem; nach Lindenmeyer (2001) entsteht Suchtpotenzial durch das Zusammenspiel aus angenehmer Hauptwirkung (positive Verstärkung) und unangenehmer Nachwirkung/Entzug, die durch erneuten Konsum gestoppt wird (negative Verstärkung).",
      searchTerms: ["Psychotrope Substanzen", "Lindenmeyer", "Belohnungssystem", "Hauptwirkung"],
    },
    {
      id: "lz3-q18",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 41,
      pageLabel: "Skript 4 · S. 41–42",
      type: "match",
      prompt:
        "Ordnen Sie jede konkrete klinische Beobachtung dem exakt passenden suchtmedizinischen Grundbegriff (Skript 4, S. 41–42) zu.",
      pairs: [
        {
          left: "Ein Patient braucht nach zwei Jahren doppelt so viele Gläser Wein wie früher, um denselben beruhigenden Effekt zu spüren.",
          right: "Toleranzentwicklung",
        },
        {
          left: "Schon beim Gedanken an das Feierabendbier entsteht ein kaum beherrschbares, körperlich spürbares Verlangen, sofort zu trinken.",
          right: "Craving",
        },
        {
          left: "Trotz erfolgreicher körperlicher Entgiftung kreisen die Gedanken weiter um die Substanz, um Anspannung und negative Gefühle zu regulieren.",
          right: "Psychische Abhängigkeit",
        },
        {
          left: "Eine Patientin konsumiert regelmässig und chaotisch Alkohol, Benzodiazepine und Kokain nebeneinander.",
          right: "Polytoxikomanie",
        },
        {
          left: "Nach plötzlichem Absetzen des Alkohols treten starkes Zittern, Schweissausbrüche, Übelkeit und innere Unruhe auf.",
          right: "Körperliches Entzugssyndrom",
        },
        {
          left: "Wiederholter Alkoholkonsum führt nachweislich zu erhöhten Leberwerten und Konflikten, ohne dass bislang Entzugssymptome, Dosissteigerung oder Kontrollverlust bestehen.",
          right: "Schädlicher Gebrauch",
        },
      ],
      options: [
        "Toleranzentwicklung",
        "Craving",
        "Psychische Abhängigkeit",
        "Polytoxikomanie",
        "Körperliches Entzugssyndrom",
        "Schädlicher Gebrauch",
      ],
      explanation:
        "Skript 4 (S. 41–42): Toleranz (Dosissteigerung für gleiche Wirkung), Craving (starkes Verlangen), psychische Abhängigkeit (überdauernde emotionale/kognitive Bindung), Entzugssyndrom (körperliche Gegenregulation) und Polytoxikomanie (multipler Substanzgebrauch).",
      searchTerms: ["Psychische Abhängigkeit", "Craving", "Toleranzentwicklung", "Polytoxikomanie"],
    },
    {
      id: "lz3-q19",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 45,
      pageLabel: "Skript 4 · S. 44–45",
      type: "match",
      prompt:
        "In der ICD-10 kombiniert die Codierung F1x.y die Substanz (F10 = Alkohol) mit dem klinischen Zustandsbild (4. Stelle). Ordnen Sie jedes Fallbeispiel dem passenden F10-Code zu.",
      pairs: [
        {
          left: "Ein Student hat auf einer Party stark getrunken, lallt, schwankt und zeigt vorübergehend enthemmtes Verhalten; sonst unauffälliger Konsum.",
          right: "F10.0 Akute Intoxikation",
        },
        {
          left: "Trotz deutlich erhöhter Leberwerte trinkt ein Mann weiter täglich grössere Mengen, erfüllt jedoch weder Entzug, Toleranz noch Kontrollverlust.",
          right: "F10.1 Schädlicher Gebrauch",
        },
        {
          left: "Seit 14 Monaten bestehen starkes Trinkverlangen, Kontrollverlust, Dosissteigerung und Vernachlässigung beruflicher Pflichten.",
          right: "F10.2 Abhängigkeitssyndrom",
        },
        {
          left: "Am zweiten Tag nach Trinkstopp entwickelt ein Patient Tremor, Schwitzen, Blutdruckanstieg und Übelkeit bei klarem Bewusstsein.",
          right: "F10.3 Entzugssyndrom",
        },
        {
          left: "Am dritten Tag nach Trinkstopp treten zusätzlich Desorientiertheit, Bewusstseinstrübung und optische Halluzinationen («weisse Mäuse») auf.",
          right: "F10.4 Entzugssyndrom mit Delir",
        },
        {
          left: "Während oder unmittelbar nach anhaltend schwerem Alkoholkonsum entwickelt ein Patient bei klarem Bewusstsein lebhafte Verfolgungsideen und beschimpfende Stimmen (Alkoholhalluzinose).",
          right: "F10.5 Psychotische Störung",
        },
      ],
      options: [
        "F10.0 Akute Intoxikation",
        "F10.1 Schädlicher Gebrauch",
        "F10.2 Abhängigkeitssyndrom",
        "F10.3 Entzugssyndrom",
        "F10.4 Entzugssyndrom mit Delir",
        "F10.5 Psychotische Störung",
      ],
      explanation:
        "Die ICD-10-Matrix (Skript 4, S. 44–45) trennt präzise zwischen .0 Intoxikation, .1 schädlichem Gebrauch (körperlicher/psychischer Schaden ohne Abhängigkeit), .2 Abhängigkeit (≥ 3 von 6 Kriterien im letzten Jahr), .3 Entzug und .4 Entzug mit Delir (lebensbedrohlicher Notfall!).",
      searchTerms: ["F10", "Intoxikation", "Entzugssyndrom", "Abhängigkeitssyndrom"],
    },
    {
      id: "lz3-q20",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 45,
      pageLabel: "Skript 4 · S. 44–46",
      type: "single",
      prompt:
        "Worin liegt der entscheidende diagnostische Unterschied zwischen F10.1 (Schädlicher Gebrauch) und F10.2 (Abhängigkeitssyndrom) in der ICD-10?",
      options: [
        "F10.1 setzt zwingend eine tägliche Mindestmenge von über 40 g Alkohol voraus, während F10.2 mengenunabhängig ist.",
        "F10.1 erfordert eine reale körperliche oder psychische Gesundheitsschädigung ohne erfüllte Abhängigkeit (F10.2).",
        "F10.1 wird vergeben, wenn nur soziale Konflikte (z. B. Streit mit Partner:in) auftreten, auch ohne gesundheitliche Schädigung.",
        "F10.2 darf nur vergeben werden, wenn ein körperliches Entzugssyndrom mit Delir dokumentiert ist.",
        "F10.1 und F10.2 werden in der ICD-10 immer gemeinsam als Doppeldiagnose kodiert.",
      ],
      answer: 1,
      explanation:
        "In der ICD-10 (Skript 4, S. 45) verlangt F10.1 eine nachweisbare psychische oder physische Gesundheitsschädigung (rein soziale Folgen genügen streng genommen nicht) bei gleichzeitigem Ausschluss von F10.2. Für F10.2 genügen mind. 3 von 6 Kriterien über 12 Monate — ein körperlicher Entzug ist nicht zwingend erforderlich.",
      searchTerms: ["F10", "schädlicher Gebrauch", "Abhängigkeitssyndrom"],
    },
    {
      id: "lz3-q21",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 48,
      pageLabel: "Skript 4 · S. 48–51",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den wichtigsten Änderungen bei Suchtstörungen beim Wechsel von der ICD-10 zur ICD-11 (Skript 4, S. 48–51):",
      statements: [
        {
          text: "Stoffgebundene Substanzstörungen und bestimmte Verhaltenssüchte (Glücksspielstörung, Computerspielstörung) werden neu in einem gemeinsamen Kapitel gebündelt.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 48): In der ICD-10 stand pathologisches Spielen noch getrennt unter F63 (Impulskontrollstörungen).",
        },
        {
          text: "Die sechs ICD-10-Abhängigkeitskriterien werden in der ICD-11 auf drei Kriterienpaare verdichtet, von denen mindestens zwei erfüllt sein müssen.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 51): (1) verminderte Kontrollfähigkeit, (2) Priorität des Konsums über Alltag/trotz Schaden, (3) physiologische Merkmale (Toleranz/Entzug).",
        },
        {
          text: "Der «gefährliche Substanzgebrauch» (riskanter Konsum ohne bereits eingetretenen Schaden) wird in der ICD-11 neu als vollwertige psychische Störung im Kapitel 06 kodiert.",
          correct: false,
          reason: "Falsch (Skript 4, S. 50): Um riskanten Konsum nicht voreilig zu pathologisieren, steht der gefährliche Substanzgebrauch in Kapitel 24 (Faktoren, die den Gesundheitszustand beeinflussen).",
        },
        {
          text: "Um eine Substanzabhängigkeit in der ICD-11 zu stellen, müssen zwingend physiologische Merkmale (Toleranz und Entzug) nachgewiesen werden.",
          correct: false,
          reason: "Falsch (Skript 4, S. 51): Da 2 von 3 Kriterien genügen, kann eine Abhängigkeit auch allein durch verminderte Kontrollfähigkeit plus Priorität des Konsums gestellt werden.",
        },
      ],
      explanation:
        "Zusammenführung mit Verhaltenssüchten, Reduktion auf 2-aus-3-Kriterien und Verortung des gefährlichen Gebrauchs in Kapitel 24 bilden den Kern des ICD-11-Wandels (Skript 4, S. 48–51).",
      searchTerms: ["Verhaltenssüchte", "gefährlicher Gebrauch", "Kapitel 24", "neu 3"],
    },
    {
      id: "lz3-q22",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 51,
      pageLabel: "Skript 4 · S. 51",
      type: "single",
      prompt:
        "Welche Kombination gibt die exakt drei vereinfachten Abhängigkeitskriterien der ICD-11 (Skript 4, S. 51; mind. 2 müssen vorliegen) korrekt wieder?",
      options: [
        "1. Körperliche Schädigung, 2. Juristische Konsequenzen und 3. Positive Familienanamnese.",
        "1. Verminderte Kontrollfähigkeit, 2. Priorität des Konsums und 3. Physiologische Merkmale.",
        "1. Tägliche Konsummenge über Schwellenwert, 2. Starkes Craving und 3. Polytoxikomanie.",
        "1. Akute Intoxikation, 2. Körperliches Entzugsdelir und 3. Amnestisches Syndrom.",
        "1. Psychische Abhängigkeit, 2. Fehlende Krankheitseinsicht und 3. Gescheiterte Entgiftung.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 51): Die drei verdichteten Kriterien der ICD-11 (2 von 3 über ≥ 12 Monate oder bei kontinuierlichem Konsum ≥ 3 Monate) sind: verminderte Kontrollfähigkeit, Priorität des Konsums über andere Lebensbereiche/trotz negativer Folgen sowie physiologische Merkmale.",
      searchTerms: ["Verminderte Kontrollfähigkeit", "Priorität des Konsums", "Physiologische Merkmale", "2 müssen vorliegen"],
    },
    {
      id: "lz3-q23",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 44,
      pageLabel: "Skript 4 · S. 44 & 48",
      type: "single",
      prompt:
        "Wie war das Pathologische Spielen in der ICD-10 klassifiziert und wie ändert sich diese Einordnung in der ICD-11?",
      options: [
        "In der ICD-10 stand es unter F10–F19 (Suchtkapitel), in der ICD-11 wird es zu den Zwangsstörungen verschoben.",
        "In der ICD-10 unter F63 (Impulskontrollstörungen), in der ICD-11 im gemeinsamen Suchtkapitel mit Substanzstörungen.",
        "In der ICD-10 existierte noch keine Diagnose für Glücksspiel; sie wird in der ICD-11 zusammen mit Kaufsucht und Internetsucht erstmals eingeführt.",
        "Sowohl in der ICD-10 als auch in der ICD-11 wird es als Unterform der manischen Episode (F30) klassifiziert.",
        "In der ICD-11 wird Pathologisches Spielen vollständig entpathologisiert und in Kapitel 24 verschoben.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 44 & 48): In der ICD-10 waren stoffgebundene Süchte (F10–F19) und pathologisches Spielen (F63.0) getrennt; die ICD-11 führt Substanzstörungen und die zwei anerkannten Verhaltenssüchte (Glücksspiel- und Computerspielstörung) in einem Kapitel zusammen.",
      searchTerms: ["F10-F19", "F63", "Pathologisches Spielen", "Verhaltenssüchte"],
    },
    {
      id: "lz3-q24",
      goalId: "lz-3-sub-def",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 40,
      pageLabel: "Skript 4 · S. 40–45",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Wirkung, Klassifikation und Kriterien psychotroper Substanzen (Skript 4, S. 40–45):",
      statements: [
        {
          text: "Psychotrope Substanzen wirken weitgehend dosisunabhängig — Alkohol erzeugt in jeder Menge ausschliesslich dieselbe sedierende Grundwirkung.",
          correct: false,
          reason: "Falsch (Skript 4, S. 40): Psychotrope Substanzen wirken dosisabhängig (z. B. wirkt Alkohol niedrig dosiert enthemmend/anregend, hoch dosiert stark sedierend bis komatös).",
        },
        {
          text: "Die Substanzklasse F10 in der ICD-10 bezeichnet Störungen durch Alkohol, während Opioide (F11), Cannabinoide (F12) und Sedativa (F13) eigene dreistellige Kategorien erhalten.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 44): Die 3. Stelle codiert die jeweilige Substanzklasse, die 4. Stelle das klinische Bild.",
        },
        {
          text: "Eine Alkoholabhängigkeit (F10.2) liegt nach ICD-10 nur vor, wenn alle sechs diagnostischen Kriterien innerhalb der letzten 12 Monate erfüllt sind.",
          correct: false,
          reason: "Falsch (Skript 4, S. 45): Es müssen mindestens 3 der 6 Kriterien irgendwann innerhalb der letzten 12 Monate gleichzeitig vorgelegen haben.",
        },
        {
          text: "In der ICD-11 entfällt die Kategorie «schädlicher Gebrauch» vollständig, sodass nur noch zwischen unauffälligem Konsum und Abhängigkeit unterschieden wird.",
          correct: false,
          reason: "Falsch (Skript 4, S. 50): Die ICD-11 differenziert im Gegenteil feiner (gefährlicher Gebrauch in Kap. 24, einzelne Episode schädlichen Gebrauchs, schädliches Muster, Abhängigkeit).",
        },
      ],
      explanation:
        "Dosisabhängigkeit, die 3./4.-Stellen-Logik der ICD-10 (3-aus-6-Regel) und die feinere Differenzierung von Konsummustern in der ICD-11 sind Kernpunkte von LZ 3.3.",
      searchTerms: ["dosisabhängig", "F10-F19", "Abhängigkeitssyndrom", "gefährlicher Gebrauch"],
    },

    // =========================================================================
    // LZ 3.4: Substanzstörungen — Epidemiologie, Verlauf & Folgen (S. 52–65) — 8 Fragen
    // =========================================================================
    {
      id: "lz3-q25",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 54,
      pageLabel: "Skript 4 · S. 54",
      type: "match",
      prompt:
        "Ordnen Sie jedes im Obsan-Kontext (Skript 4, S. 54) beschriebene Konsummuster dem exakt passenden Mengen- bzw. Schwellenwert zu.",
      pairs: [
        {
          left: "Chronisch risikoreicher Konsum bei Männern (durchschnittlich pro Tag)",
          right: "Über 40 g Reinalkohol pro Tag",
        },
        {
          left: "Chronisch risikoreicher Konsum bei Frauen (durchschnittlich pro Tag)",
          right: "Über 20 g Reinalkohol pro Tag",
        },
        {
          left: "Sehr hoher täglicher Konsum (rund acht Standardgläser bzw. ca. zwei Liter Bier pro Tag), der den Männer-Grenzwert um mehr als das Doppelte übersteigt",
          right: "Über 80 g Reinalkohol pro Tag",
        },
        {
          left: "Episodisch risikoreicher Konsum / Rauschtrinken bei Männern (mind. 1×/Monat)",
          right: "Mindestens 5 Standardgläser pro Gelegenheit",
        },
        {
          left: "Episodisch risikoreicher Konsum / Rauschtrinken bei Frauen (mind. 1×/Monat)",
          right: "Mindestens 4 Standardgläser pro Gelegenheit",
        },
        {
          left: "Moderater Anlasskonsum (z. B. zwei kleine Gläser Wein beim Abendessen), der die Rauschtrinken-Schwelle weder bei Frauen noch bei Männern erreicht",
          right: "Mindestens 2 Standardgläser pro Gelegenheit",
        },
      ],
      options: [
        "Über 40 g Reinalkohol pro Tag",
        "Über 20 g Reinalkohol pro Tag",
        "Über 80 g Reinalkohol pro Tag",
        "Mindestens 5 Standardgläser pro Gelegenheit",
        "Mindestens 4 Standardgläser pro Gelegenheit",
        "Mindestens 2 Standardgläser pro Gelegenheit",
      ],
      explanation:
        "Exakte Obsan-Schwellenwerte (Skript 4, S. 54): Chronisch risikoreich > 40 g/Tag (Männer) bzw. > 20 g/Tag (Frauen); Rauschtrinken ≥ 5 Gläser (Männer) bzw. ≥ 4 Gläser (Frauen) bei einer Gelegenheit mind. 1×/Monat.",
      searchTerms: ["40 g", "20 g", "Rauschtrinken", "Standardgläsern"],
    },
    {
      id: "lz3-q26",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 63,
      pageLabel: "Skript 4 · S. 63",
      type: "single",
      prompt:
        "Ein 54-jähriger Patient mit langjähriger schwerer Alkoholabhängigkeit wird verwirrt, mit ausgeprägter Gangunsicherheit (Ataxie) und Augenmuskellähmungen (Ophthalmoplegie/Nystagmus) notfallmässig eingeliefert. Welche Komplikation und Ursache liegen gemäss Skript 4 (S. 63) am wahrscheinlichsten vor?",
      options: [
        "Alkoholdelir (F10.4) infolge eines akuten Serotoninüberschusses im Hirnstamm.",
        "Wernicke-Enzephalopathie infolge eines schweren Vitamin-B1-Mangels (Thiamin).",
        "Alzheimer-Demenz (F00.1) infolge altersbedingter Amyloid-Ablagerungen.",
        "Alkoholhalluzinose (F10.5) infolge einer isolierten Dopaminblockade.",
        "Neurasthenie infolge einer leichten Schilddrüsenunterfunktion.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 63): Rund 10 % der chronisch Alkoholabhängigen entwickeln eine Wernicke-Enzephalopathie durch Thiaminmangel (Vitamin B1) mit der klassischen Trias Bewusstseinstrübung, Ataxie und Augenmuskelstörungen (Ophthalmoplegie/Nystagmus) — ein absoluter medizinischer Notfall (kann in ein Korsakow-Syndrom übergehen).",
      searchTerms: ["Wernicke", "Thiamin", "Vitamin B1", "Ataxie", "Ophthalmoplegie"],
    },
    {
      id: "lz3-q27",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 64,
      pageLabel: "Skript 4 · S. 64",
      type: "single",
      prompt:
        "Welche empirischen Rückfallquoten nennt Skript 4 (S. 64) für entgiftete Alkoholabhängige im Vergleich ohne vs. mit intensiver spezifischer therapeutischer Intervention?",
      options: [
        "Ohne Intervention werden ca. 30 % rückfällig, mit intensiver Intervention unter 10 %.",
        "Ohne Intervention rund 85 % Rückfälle, selbst mit intensiver Intervention noch rund 50 % binnen 1–2 Jahren.",
        "Ohne und mit Intervention liegt die Rückfallrate gleichermassen stabil bei etwa 25 %.",
        "Nach einer körperlichen Entgiftung bleiben rund 80 % dauerhaft abstinent, sodass eine Nachbehandlung selten nötig ist.",
        "Ohne Intervention werden ca. 50 % rückfällig, mit intensiver Intervention steigt die Quote auf 85 %.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 64): Eine reine körperliche Entgiftung ohne Weiterbehandlung führt bei ~85 % zum Rückfall; selbst mit intensiver spezifischer Therapie bleibt die Rückfallrate hoch (~50 % innerhalb von 1–2 Jahren) — was den chronisch-rezidivierenden Charakter der Suchterkrankung unterstreicht.",
      searchTerms: ["85 %", "50 %", "rückfällig", "intensiver Intervention"],
    },
    {
      id: "lz3-q28",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 62,
      pageLabel: "Skript 4 · S. 60–65",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Mortalität, Komorbidität und Versorgungslage bei Alkoholabhängigkeit (Skript 4, S. 52, 60–65):",
      statements: [
        {
          text: "Die Lebenserwartung von Menschen mit schwerer Alkoholabhängigkeit ist im Durchschnitt um etwa 15 Jahre verkürzt.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 62): Neben Organschäden (Leber, Herz-Kreislauf, Krebs) tragen Unfälle und Suizide stark dazu bei.",
        },
        {
          text: "Etwa 10–15 % der chronisch Alkoholabhängigen versterben durch Suizid.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 62): Alkoholabhängigkeit zählt neben der Depression zu den stärksten Suizidrisikofaktoren.",
        },
        {
          text: "Gemäss der Versorgungslücken-Studie von Kohn et al. erhalten über 80 % der alkoholabhängigen Menschen zeitnah eine fachspezifische Behandlung.",
          correct: false,
          reason: "Falsch (Skript 4, S. 65): Umgekehrt weist Alkoholabhängigkeit eine der grössten Behandlungslücken (Treatment Gap) aller psychischen Störungen auf — der überwiegende Teil bleibt unbehandelt.",
        },
        {
          text: "Depressive Störungen, Angststörungen, Persönlichkeitsstörungen sowie der komorbide Gebrauch weiterer Substanzen (Polytoxikomanie) treten bei Alkoholabhängigkeit sehr häufig auf.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 60): Hohe psychische Komorbidität erschwert Diagnostik und Rückfallprophylaxe.",
        },
      ],
      explanation:
        "Verkürzte Lebenserwartung (~15 Jahre), 10–15 % Suizidmortalität, massive Behandlungslücke (Kohn et al.) und hohe Komorbidität prägen das Bild von LZ 3.4.",
      searchTerms: ["10–15 %", "15 Jahre", "Polytoxikomanie", "Kohn"],
    },
    {
      id: "lz3-q29",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 52,
      pageLabel: "Skript 4 · S. 52–55",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu Häufigkeit und Geschlechterverteilung von Substanzstörungen stimmt gemäss Skript 4 (S. 52–54)?",
      options: [
        "Illegale Drogen wie Kokain und Heroin machen den weitaus grössten Teil aller Substanzabhängigkeiten aus, Alkohol liegt deutlich dahinter.",
        "Alkohol ist am häufigsten (ca. 5–7 % abhängig im Sucht-Survey), wobei Männer häufiger betroffen sind.",
        "Frauen sind von Alkoholabhängigkeit und Rauschtrinken etwa doppelt so häufig betroffen wie Männer.",
        "Die 12-Monats-Prävalenz von Substanzgebrauchsstörungen insgesamt liegt in Deutschland unter 2 %.",
        "Risikoreicher Alkoholkonsum betrifft ausschliesslich Personen mit einer diagnostizierten F10.2-Abhängigkeit.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 52–54): Alkohol ist das mit Abstand verbreitetste Suchtmittel (5–7 % abhängig im Sucht-Survey; 12-Monats-Prävalenz Substanzgebrauchsstörungen in DE 16,7 %); Männer sind häufiger betroffen als Frauen.",
      searchTerms: ["5-7 %", "Alkohol am häufigsten", "16.7 %", "risikoreicher Alkoholkonsum"],
    },
    {
      id: "lz3-q30",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 62,
      pageLabel: "Skript 4 · S. 61–64",
      type: "match",
      prompt:
        "Ordnen Sie jede klinische Kennzahl bzw. Komplikation aus Skript 4 (S. 52, 62–64) ihrer zutreffenden Bedeutung zu.",
      pairs: [
        {
          left: "Etwa 10 % der chronisch Alkoholabhängigen betroffen; Ursache ist ein Vitamin-B1-Mangel.",
          right: "Wernicke-Enzephalopathie",
        },
        {
          left: "Im Schnitt ca. 15 Jahre gegenüber der Allgemeinbevölkerung reduziert.",
          right: "Lebenserwartung bei schwerer Abhängigkeit",
        },
        {
          left: "Rückfallquote nach reiner Entgiftung ohne spezifische psychotherapeutische Nachbehandlung.",
          right: "Rund 85 %",
        },
        {
          left: "Anteil der chronisch Alkoholabhängigen, die im Verlauf durch Suizid versterben.",
          right: "Etwa 10–15 %",
        },
        {
          left: "Anteil der erwachsenen Bevölkerung mit manifester Abhängigkeit laut Sucht-Survey.",
          right: "Etwa 5–7 %",
        },
        {
          left: "Rückfallquote nach intensiver spezifischer psychotherapeutischer Behandlung (deutlich tiefer als nach reiner Entgiftung).",
          right: "Rund 50 %",
        },
      ],
      options: [
        "Wernicke-Enzephalopathie",
        "Lebenserwartung bei schwerer Abhängigkeit",
        "Rund 85 %",
        "Etwa 10–15 %",
        "Etwa 5–7 %",
        "Rund 50 %",
      ],
      explanation:
        "Die wichtigsten Prüfungszahlen aus Skript 4 (S. 52, 62–64) im direkten Überblick: 5–7 % abhängig, ~10 % Wernicke, −15 Jahre Lebenserwartung, 10–15 % Suizid, ~85 % Rückfall ohne Therapie (~50 % mit intensiver Therapie).",
      searchTerms: ["Wernicke", "Lebenserwartung", "85 %", "5-7 %"],
    },
    {
      id: "lz3-q31",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 61,
      pageLabel: "Skript 4 · S. 60–63",
      type: "single",
      prompt:
        "Warum ist bei komorbider Depression und Alkoholabhängigkeit die Reihenfolge und zeitliche Abfolge der Symptome klinisch so wichtig?",
      options: [
        "Weil Alkohol eine rein aufputschende Substanz ist, die depressive Symptome unmittelbar verhindert.",
        "Weil Alkohol selbst depressive Symptome auslösen kann, umgekehrt aber oft als Selbstmedikation dient.",
        "Weil die ICD-10 verbietet, eine depressive Episode und eine Alkoholabhängigkeit bei derselben Person zu diagnostizieren.",
        "Weil depressive Symptome nach einem Alkoholentzug grundsätzlich innerhalb von 24 Stunden dauerhaft verschwinden.",
        "Weil Alkoholabhängige mit Depression eine deutlich niedrigere Suizidrate haben als nicht-depressive Alkoholabhängige.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 60–62): Bidirektionaler Zusammenhang — Alkohol kann primär depressive Symptome induzieren (was sich oft nach einigen Wochen Abstinenz klärt) ODER sekundär als Selbstmedikation bei vorbestehender Depression/Angst dienen; die Kombination erhöht das Suizidrisiko stark.",
      searchTerms: ["Komorbidität", "Depression", "Alkoholabhängigkeit", "Suizid"],
    },
    {
      id: "lz3-q32",
      goalId: "lz-3-sub-epi",
      unitId: "substanz",
      skriptNum: 4,
      pageStart: 62,
      pageLabel: "Skript 4 · S. 62–64",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu körperlichen und psychosozialen Folgen chronischen Alkoholkonsums (Skript 4, S. 62–64):",
      statements: [
        {
          text: "Zu den typischen körperlichen Langzeitfolgen gehören Lebererkrankungen (Fettleber, Zirrhose), Herz-Kreislauf-Erkrankungen, erhöhtes Krebsrisiko sowie neurologische Schäden.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 62–63): Alkohol schädigt nahezu alle Organsysteme.",
        },
        {
          text: "Ein unbehandelter schwerer Alkoholentzug mit Delir (F10.4) ist zwar psychisch belastend, körperlich aber weitgehend harmlos.",
          correct: false,
          reason: "Falsch (Skript 4, S. 45 & 63): Das Alkoholdelir (Delirium tremens) ist ein potenziell lebensbedrohlicher internistisch-psychiatrischer Notfall (Kreislaufentgleisung, Krampfanfälle).",
        },
        {
          text: "Psychosoziale Folgen umfassen häufig Arbeitsplatzverlust, finanzielle Notlagen, familiäre Konflikte, soziale Isolation sowie Unfälle und Gewaltdelikte.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 62): Die sozialen Folgeprobleme verstärken ihrerseits Rückfallrisiko und Scham.",
        },
        {
          text: "Da Alkohol in der Gesellschaft kulturell akzeptiert ist, entsteht für Betroffene bei einem Abhängigkeitsproblem kaum Stigma oder Scham.",
          correct: false,
          reason: "Falsch (Skript 4, S. 65): Trotz normalisiertem Alkoholkonsum ist manifeste Alkoholabhängigkeit stark stigmatisiert, was wesentlich zur grossen Behandlungslücke beiträgt.",
        },
      ],
      explanation:
        "Somatische Organschäden, Lebensgefahr beim Entzugsdelir, psychosoziale Abwärtsspirale und hohe Stigmatisierung sind zentrale Aspekte von LZ 3.4.",
      searchTerms: ["Wernicke", "Entzugssyndrom", "Lebenserwartung", "Kohn"],
    },

    // =========================================================================
    // LZ 3.5: Essstörungen (S. 67–84) — 10 Fragen
    // =========================================================================
    {
      id: "lz3-q33",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 69,
      pageLabel: "Skript 4 · S. 69–74",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Patientenbild der exakt passenden Diagnose (ICD-10 bzw. neue ICD-11-Kategorie, Skript 4 S. 69–74) zu.",
      pairs: [
        {
          left: "17-jährige Patientin, BMI 15,8, strenges Hungern und exzessiver Sport, tiefgreifende Angst vor Gewichtszunahme, KEINE Essanfälle und kein Erbrechen.",
          right: "F50.00 Anorexia nervosa, restriktiver Typ",
        },
        {
          left: "19-jährige Patientin, BMI 16,2, stark untergewichtig mit Körperschemastörung, zusätzlich regelmässige Essanfälle gefolgt von selbstinduziertem Erbrechen.",
          right: "F50.01 Anorexia nervosa, aktiver (Binge-Purging-)Typ",
        },
        {
          left: "24-jährige Patientin, BMI 21,5 (Normalgewicht), wiederholte Essanfälle mit Kontrollverlust, danach Erbrechen und strenges Fasten, Selbstwert stark von Figur abhängig.",
          right: "F50.2 Bulimia nervosa",
        },
        {
          left: "32-jähriger Patient, BMI 29, wiederkehrende belastende Essanfälle mit Kontrollverlust und Ekelgefühlen, aber OHNE Erbrechen, Laxanzien oder kompensatorisches Fasten.",
          right: "Binge-Eating-Störung (neu ICD-11: 6B82)",
        },
        {
          left: "21-jährige Patientin, deutliches Untergewicht durch extreme Einschränkung der Essensauswahl wegen Ekel vor Texturen und Angst vor Verschlucken — OHNE Wunsch nach Schlankheit oder Körperschemastörung.",
          right: "ARFID / Vermeidend-restriktive Ernährungsstörung (neu ICD-11: 6B83)",
        },
        {
          left: "45-jähriger Patient mit BMI 34 durch chronisch überkalorische Ernährung und Bewegungsmangel, jedoch OHNE anfallsartigen Kontrollverlust beim Essen und ohne gegensteuernde Massnahmen.",
          right: "Adipositas (somatische Diagnose)",
        },
      ],
      options: [
        "F50.00 Anorexia nervosa, restriktiver Typ",
        "F50.01 Anorexia nervosa, aktiver (Binge-Purging-)Typ",
        "F50.2 Bulimia nervosa",
        "Binge-Eating-Störung (neu ICD-11: 6B82)",
        "ARFID / Vermeidend-restriktive Ernährungsstörung (neu ICD-11: 6B83)",
        "Adipositas (somatische Diagnose)",
      ],
      explanation:
        "Skript 4 (S. 69–74): Der entscheidende Unterschied zwischen F50.01 (AN Binge-Purging) und F50.2 (BN) ist das deutliche Untergewicht; Binge-Eating (6B82) hat keine regelmässige Kompensation; ARFID (6B83) hat KEINE Figur-/Gewichtssorge.",
      searchTerms: ["F50.00", "F50.01", "F50.2", "Binge-Eating", "Vermeidende restriktive"],
    },
    {
      id: "lz3-q34",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 70,
      pageLabel: "Skript 4 · S. 70–71",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den diagnostischen Kriterien und Schweregraden der Anorexia nervosa nach ICD-10 (Skript 4, S. 70–71):",
      statements: [
        {
          text: "In der ICD-10 gehört ein deutliches Untergewicht (BMI < 17,5 kg/m² bzw. mindestens 15 % unter dem erwarteten Gewicht) zu den diagnostischen Kriterien der Anorexia nervosa.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 70): Selbst herbeigeführter Gewichtsverlust unter diese Schwelle ist Kernelement der ICD-10-AN.",
        },
        {
          text: "Eine endokrine Störung (z. B. Amenorrhoe bei Frauen bzw. Libido-/Potenzverlust bei Männern) war in der ICD-10 noch Kriterium, entfällt aber in neueren Systemen wie DSM-5/ICD-11.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 70 & 72): Hormonelle Kontrazeptiva oder männliches Geschlecht machten das Amenorrhoe-Kriterium problematisch.",
        },
        {
          text: "Ein BMI unter 15 kg/m² markiert bereits den extremen (höchsten) Schweregrad der Anorexia nervosa.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 71): Schweregradabstufung (nach DSM-5/Skript): leicht ≥ 17, mittel 16–16,99, schwer 15–15,99, extrem < 15.",
        },
        {
          text: "Sobald eine stark untergewichtige Patientin (BMI 15,5) Essanfälle mit anschliessendem Erbrechen zeigt, wird sie statt als Anorexia nervosa zwingend als Bulimia nervosa (F50.2) diagnostiziert.",
          correct: false,
          reason: "Falsch (Skript 4, S. 70–71): Bei bestehendem AN-Untergewicht hat die Anorexia nervosa Vorrang — es handelt sich um den aktiven/Binge-Purging-Subtyp (F50.01).",
        },
      ],
      explanation:
        "BMI < 17,5, Schweregrade (extrem < 15), Wegfall der Amenorrhoe und der Vorrang von F50.01 vor F50.2 bei Untergewicht sind zentrale Prüfungsregeln (Skript 4, S. 70–72).",
      searchTerms: ["BMI < 17.5", "Amenorrhoe", "Schweregrad", "BMI < 15"],
    },
    {
      id: "lz3-q35",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 72,
      pageLabel: "Skript 4 · S. 72–74",
      type: "single",
      prompt:
        "Welche Veränderung kennzeichnet den Übergang von der ICD-10 zur ICD-11 bei Anorexia nervosa, Bulimia nervosa und neuen Essstörungen (Skript 4, S. 72–74)?",
      options: [
        "Bei der Bulimia nervosa wird die geforderte Mindestfrequenz der Essattacken von 1× auf 4× pro Woche erhöht.",
        "AN wird entstigmatisiert (inkl. > 20 % Gewichtsverlust in 6 Mon.); bei BN sinkt die Schwelle auf 1×/Woche.",
        "Die Binge-Eating-Störung wird aus dem Kapitel der Essstörungen gestrichen und dem Kapitel Adipositas zugeordnet.",
        "Bei der Anorexia nervosa wird das BMI-Kriterium auf < 15,0 kg/m² verschärft und die Körperschemastörung abgeschafft.",
        "Fütterstörungen des Kindesalters werden weiterhin streng getrennt in einem eigenen Kinderkapitel geführt.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 72–74): ICD-11 entstigmatisiert die AN-Formulierung («selbst herbeigeführt» entschärft), ergänzt raschen Gewichtsverlust (> 20 % in 6 Monaten), senkt bei BN die Frequenz auf mind. 1×/Woche über mind. 1–3 Monate (Skript: von 2× auf 1×/Woche) und integriert Kinder-Fütterstörungen, Binge-Eating (6B82) sowie ARFID (6B83).",
      searchTerms: ["20 %", "1-mal pro Woche", "Binge-Eating-Störung", "Fütterstörungen"],
    },
    {
      id: "lz3-q36",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 73,
      pageLabel: "Skript 4 · S. 72–74",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Definition von Essattacken, ARFID und Binge-Eating in der ICD-11 (Skript 4, S. 72–74):",
      statements: [
        {
          text: "In der ICD-11 zählt eine Episode nur dann als Essattacke (Binge), wenn eine objektiv normierte Mindestkalorienmenge überschritten wird; subjektiver Kontrollverlust genügt nicht.",
          correct: false,
          reason: "Falsch (Skript 4, S. 73): In der ICD-11 steht gerade das subjektive Erleben von Kontrollverlust im Vordergrund, nicht eine starre objektive Mindestmenge.",
        },
        {
          text: "Bei der vermeidend-restriktiven Ernährungsstörung (ARFID) stehen im Gegensatz zu Anorexia und Bulimia nervosa KEINE Sorgen um Körpergewicht oder Figur im Vordergrund.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 74): Das Fehlen einer Körperschemastörung bzw. Figur-/Gewichtssorge ist das Hauptabgrenzungskriterium von ARFID.",
        },
        {
          text: "Binge-Eating-Störung und Adipositas sind in der ICD-11 synonym, weshalb alle Personen mit einem BMI > 30 eine psychische Diagnose erhalten.",
          correct: false,
          reason: "Falsch (Skript 4, S. 79): Adipositas allein ist keine psychische Störung; Binge-Eating erfordert wiederkehrende Essattacken mit Kontrollverlust und deutlichem Leidensdruck (und kann auch ohne Adipositas auftreten).",
        },
        {
          text: "Die ICD-11 verschärft die Formulierung bei der Anorexia nervosa auf «vorsätzlich selbst herbeigeführtes Untergewicht», um die Eigenverantwortung zu betonen.",
          correct: false,
          reason: "Falsch (Skript 4, S. 72): Das Gegenteil ist richtig — die ICD-11 nutzt bewusst eine entstigmatisierende Formulierung ohne schuldzuweisendes «selbst herbeigeführt».",
        },
      ],
      explanation:
        "Kontrollverlust bei Essattacken, Figur-Unabhängigkeit bei ARFID, Abgrenzung Binge-Eating vs. Adipositas und Entstigmatisierung sind zentrale ICD-11-Punkte (Skript 4, S. 72–74 & 79).",
      searchTerms: ["Essattacke", "Kontrollverlust", "Stigmatisierung", "Körpergewicht und -form"],
    },
    {
      id: "lz3-q37",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 75,
      pageLabel: "Skript 4 · S. 75–76",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu typischen Begleitsymptomen und somatischen Folgen von Anorexia und Bulimia nervosa (Skript 4, S. 75–76):",
      statements: [
        {
          text: "Durch wiederholtes Erbrechen oder Abführmittelmissbrauch drohen schwere Elektrolytstörungen (insbesondere Kaliummangel / Hypokaliämie), die lebensbedrohliche Herzrhythmusstörungen auslösen können.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 76): Hypokaliämie zählt zu den gefährlichsten akuten medizinischen Komplikationen.",
        },
        {
          text: "Bei starkem Untergewicht können feine Körperbehaarung (Lanugobehaarung), Bradykardie, Hypotonie, Kälteempfindlichkeit und Osteoporose auftreten.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 76): Die körperlichen Anpassungen an den Hungerzustand betreffen Herz-Kreislauf, Haut/Haare, Hormonsystem und Knochensubstanz.",
        },
        {
          text: "Während sich viele somatische Folgen nach Gewichtsnormalisierung zurückbilden, können ausgeprägte Osteoporose oder Zahnschmelzschäden langfristig bestehen bleiben.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 76): Viele Hungerfolgen sind reversibel, doch Knochendichteverlust (Osteoporose) und Zahnschäden können dauerhaft bleiben.",
        },
        {
          text: "Verdeckte Verhaltensweisen (z. B. heimliches Kochen für andere, Zerstückeln von Essen, Wassertrinken vor dem Wiegen, weite Kleidung) erschweren im Alltag oft die Früherkennung.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 75): Hohe Scham und Ambivalenz gegenüber Veränderung prägen das klinische Bild.",
        },
      ],
      explanation:
        "Hypokaliämie, Lanugobehaarung, Osteoporose (teils irreversibel) und verdeckte Strategien gehören zu den wichtigsten medizinisch-klinischen Prüfpunkten (Skript 4, S. 75–76).",
      searchTerms: ["Lanugobehaarung", "Osteoporose", "Kalium", "somatische Folgen"],
    },
    {
      id: "lz3-q38",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 79,
      pageLabel: "Skript 4 · S. 79–80",
      type: "single",
      prompt:
        "Welche epidemiologische Kombination zu Essstörungen stimmt mit den Zahlen in Skript 4 (S. 79–80) überein?",
      options: [
        "AN Prävalenz ~5–7 % (Gipfel 25.–35. LJ), BN Prävalenz ~0,2 %, Geschlechterverhältnis bei beiden 1:1.",
        "AN ca. 0,5–1 % (Gipfel 14. & 18. LJ), BN ca. 1–3 % (18–35 J.); AN/BN ~85–90 % weiblich; BED 1,5 % w vs. 0,8 % m.",
        "BN beginnt typischerweise früher (um das 12. LJ) als AN (um das 28. LJ), und Binge-Eating tritt fast ausschliesslich bei Frauen auf.",
        "Adipositas ist in der Schweiz (ca. 12 %) die häufigste psychische Essstörung im Kapitel F50.",
        "Männer sind von Anorexia nervosa doppelt so häufig betroffen wie Frauen, werden aber wegen fehlender Amenorrhoe seltener erfasst.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 79–80): AN 0,5–1 % (Gipfel 14. & 18. LJ), BN 1–3 % (späterer Beginn 18–35 J.), ~85–90 % Frauen bei AN/BN, ausgeglicheneres Verhältnis bei Binge-Eating (1,5 % w vs. 0,8 % m), Adipositas (~12 % CH) keine primäre psychische Störung.",
      searchTerms: ["0.5-1 %", "14. und 18.", "85-90 %", "Adipositas"],
    },
    {
      id: "lz3-q39",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 83,
      pageLabel: "Skript 4 · S. 83",
      type: "single",
      prompt:
        "Welche Aussage zu Langzeitverlauf, Mortalität und Behandlungslage von Anorexia nervosa (AN) und Bulimia nervosa (BN) trifft gemäss Skript 4 (S. 83) zu?",
      options: [
        "Die Mortalität der Anorexia nervosa liegt unter 1 % und damit deutlich niedriger als bei Angststörungen.",
        "AN zeigt 8–20 % Mortalität (über 10–20 J.), bis 40 % Chronifizierung und ca. ein Drittel Übergang in BN.",
        "Bei der Bulimia nervosa werden rund 80 % der Betroffenen bereits im ersten Jahr erfolgreich stationär behandelt.",
        "Ein sehr früher Krankheitsbeginn der Anorexia nervosa vor dem 11. Lebensjahr gilt als prognostisch besonders günstig.",
        "Ein Übergang (Syndromshift) von einer Anorexia nervosa in eine Bulimia nervosa kommt klinisch praktisch nie vor.",
      ],
      answer: 1,
      explanation:
        "Skript 4 (S. 83): AN hat mit 8–20 % über 10–20 Jahre eine der höchsten Mortalitäten psychischer Störungen (bis 40 % chronisch, ~50 % (Teil-)Remission nach Ø 10 J., ~1/3 Übergang zu BN, Beginn < 11 J. prognostisch ungünstig). Bei BN bleiben ca. 80 % unbehandelt.",
      searchTerms: ["Mortalität", "8–20 %", "vor dem Alter von 11", "80 % werden nicht behandelt"],
    },
    {
      id: "lz3-q40",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 81,
      pageLabel: "Skript 4 · S. 81–82",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Differenzialdiagnostik und Komorbiditäten bei Essstörungen (Skript 4, S. 81–82):",
      statements: [
        {
          text: "Das zentrale Abgrenzungsmerkmal einer Anorexia nervosa gegenüber somatisch bedingtem Gewichtsverlust (z. B. Tumor, Darmerkrankung) oder Depression ist die tiefgreifende Körperschemastörung bzw. intensive Angst vor Gewichtszunahme.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 81): Bei somatischer Auszehrung oder Depression fehlt der aktive Wunsch nach Untergewicht / die Körperschemastörung.",
        },
        {
          text: "Organische Ursachen wie bestimmte Epilepsieformen oder Hirntumoren lösen nie Essanfälle oder Gewichtsverlust aus und müssen nicht mitabgeklärt werden.",
          correct: false,
          reason: "Falsch (Skript 4, S. 81): Skript 4 weist explizit auf organische Differenzialdiagnosen (u. a. Epilepsieformen, Hirntumoren, endokrine Störungen) hin.",
        },
        {
          text: "Zwischen Anorexia und Bulimia nervosa unterscheiden sich typische komorbide Persönlichkeitszüge: Bei AN finden sich häufiger anankastische/ängstliche Züge, bei BN häufiger emotional-instabile/impulsive Züge.",
          correct: true,
          reason: "Korrekt (Skript 4, S. 82): Neben Depression, Angst, Zwang und Substanzstörungen zeigen sich genau diese komorbiden Persönlichkeitsschwerpunkte.",
        },
        {
          text: "Die erhöhte Sterblichkeit bei Anorexia nervosa entsteht ausschliesslich durch körperliche Entkräftung; Suizidalität spielt kaum eine Rolle.",
          correct: false,
          reason: "Falsch (Skript 4, S. 82–83): Sowohl medizinische Komplikationen als auch ein stark erhöhtes Suizidrisiko tragen wesentlich zur hohen Mortalität bei.",
        },
      ],
      explanation:
        "Körperschemastörung als Leitdifferenzialmerkmal, organische Ausschlussdiagnostik, typische Persönlichkeitskomorbiditäten und Suizidrisiko sind zentrale Punkte von LZ 3.5.",
      searchTerms: ["Körperschemastörung", "Epilepsieformen", "Suizidrisiko", "anankastische"],
    },
    {
      id: "lz3-q41",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 70,
      pageLabel: "Skript 4 · S. 70–75",
      type: "single",
      prompt:
        "Warum bleiben schätzungsweise rund 80 % der Personen mit Bulimia nervosa (Skript 4, S. 83) unbehandelt, während eine Anorexia nervosa dem Umfeld deutlich häufiger auffällt?",
      options: [
        "Weil die Bulimia nervosa überhaupt keinen subjektiven Leidensdruck verursacht und stets nach wenigen Wochen spontan abheilt.",
        "Weil Betroffene meist normalgewichtig sind und Essanfälle sowie Gegenmassnahmen schamvoll verbergen.",
        "Weil die Bulimia nervosa in der ICD-10 keine abrechnungsfähige Diagnose darstellt.",
        "Weil bei der Bulimia nervosa im Gegensatz zur Anorexie keinerlei körperliche Folgeprobleme entstehen.",
        "Weil Bulimia nervosa erst ab dem 50. Lebensjahr auftritt und als normale Altersveränderung gedeutet wird.",
      ],
      answer: 1,
      explanation:
        "Bei Bulimia nervosa (Skript 4, S. 70, 75 & 83) liegt meist Normalgewicht vor, sodass das Umfeld die Störung kaum äusserlich erkennt; Scham und Heimlichkeit führen zu einer enormen Behandlungslücke (~80 % unbehandelt), obwohl erhebliche körperliche (z. B. Zahnschmelz, Elektrolyte) und psychische Belastungen bestehen.",
      searchTerms: ["80 % werden nicht behandelt", "Bulimia nervosa", "Normalgewicht", "Scham"],
    },
    {
      id: "lz3-q42",
      goalId: "lz-3-ess",
      unitId: "essstoerung",
      skriptNum: 4,
      pageStart: 71,
      pageLabel: "Skript 4 · S. 70–72",
      type: "single",
      prompt:
        "Welche Aussage trifft auf die kompensatorischen Massnahmen bei Bulimia nervosa (F50.2) NICHT zu?",
      options: [
        "Selbstinduziertes Erbrechen ist eine häufige, aber keineswegs die einzige Form gegensteuernden Verhaltens.",
        "Auch Abführmittel- oder Diuretikamissbrauch, periodisches strenges Fasten oder exzessiver Sport zählen als kompensatorische Massnahmen.",
        "Ohne selbstinduziertes Erbrechen darf die Diagnose einer Bulimia nervosa gemäss ICD-10/11 grundsätzlich nicht gestellt werden.",
        "Die kompensatorischen Massnahmen dienen dazu, der befürchteten Gewichtszunahme nach Essattacken entgegenzuwirken.",
        "Wiederkehrendes Erbrechen kann zu Zahnschmelzerosionen, Speicheldrüsenschwellung und Elektrolytstörungen führen.",
      ],
      answer: 2,
      explanation:
        "Skript 4 (S. 70–72 & 76): Erbrechen ist NICHT zwingend für BN — auch nicht-purgierende Gegenmassnahmen wie Fasten, strikte Diäten oder exzessiver Sport erfüllen das Kriterium kompensatorischen Verhaltens.",
      searchTerms: ["F50.2", "Bulimia nervosa", "Erbrechen", "Kalium"],
    },
  ];
})();
