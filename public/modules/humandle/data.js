/* HUMANdle — Meta-Pack Data Store (PS1-3 · ZHAW)
 * Populated incrementally from Paket 1 through Paket 6.
 */
window.HUMANDLE_DATA = {
  manifest: {
    id: "humandle",
    emoji: "🌱",
    route: "/humandle",
    iframeSrc: "/modules/humandle/index.html",
    storageKey: "humandle_v1_state",
    title: "HUMANdle",
    shortTitle: "HUMANdle",
    courseCode: "PS1-3 · ZHAW",
    subtitle: "Humanistische Psychotherapie & Ansätze",
    description:
      "Trainiert alle 4 Prüfungsblöcke der Humanistischen Psychotherapie mit 44 Kernkonzepten, 8 Praxisfällen, Abgrenzungsduellen, Zuordnungsdecks sowie 40 prüfungsnahen MC-Fragen in A+/A-, Typ N und Kprim.",
    accentColor: "#15803D",
    accentSoft: "#F0FDF4",
    totalItems: 44,
    itemLabel: "Konzepte",
    totalCases: 8,
    caseLabel: "Praxisfälle",
    modesCount: 5,
    highlights: ["44 Kernkonzepte", "8 Praxisfälle", "A+/A-, Typ N & Kprim"],
    examType: "closed-book-mc",
    modes: [
      {
        id: "tab1",
        emoji: "🗺️",
        label: "Mindmap & Selbstcheck",
        description: "Alle 4 Themenblöcke und 44 Kernkonzepte systematisch erkunden und aktiv abrufen.",
        category: "lernen"
      },
      {
        id: "tab2",
        emoji: "🔗",
        label: "Verbinden & Sortieren",
        description: "Begründer, Arbeitsfoki, Studienbefunde, Phasen und Grundmotivationen sicher zuordnen.",
        category: "ueben"
      },
      {
        id: "tab3",
        emoji: "⚔️",
        label: "Abgrenzung & Freitext",
        description: "Typische Prüfungs-Verwechslungspaare trennscharf abgrenzen und Fachbegriffe frei abrufen.",
        category: "ueben"
      },
      {
        id: "tab4",
        emoji: "🩺",
        label: "Fall- & Praxislabor",
        description: "8 realitätsnahe Therapiesitzungs-Vignetten anhand exakter Textbelege analysieren und vertiefen.",
        category: "fall"
      },
      {
        id: "tab5",
        emoji: "⚡",
        label: "Sprint, Vergleich & Prüfung",
        description: "Ebenen-Sprint, Modellvergleiche und realistische ZHAW-Prüfungsfragen (A+/A-, Typ N, Kprim) trainieren.",
        category: "pruefung"
      }
    ]
  },

  // Paket 1: Themenblöcke
  blocks: [
    {
      id: "b1",
      short: "Grundlagen",
      title: "1. Humanistisches Menschenbild & Grundlagen",
      color: "#15803D",
      summary:
        "Definition der HPT, Abstraktionsebenen von Beziehung, 5 Menschenbild-Postulate, humanistische Haltung, 6 Rogers-Bedingungen, VEE und die 3 Therapiephasen."
    },
    {
      id: "b2",
      short: "Geschichte & Empirie",
      title: "2. Geschichte & Wissenschaft",
      color: "#0369A1",
      summary:
        "Die 4 Kräfte, historische Entwicklung in den USA und im deutschsprachigen Raum, Carl Rogers sowie Psychotherapieforschung (NNT, Dodo-Bird, PAP-S, Kontextmodell, Wirkfaktoren, Elliott-Metaanalyse)."
    },
    {
      id: "b3",
      short: "Philosophie",
      title: "3. Philosophische Wurzeln",
      color: "#7C3AED",
      summary:
        "Die 5 philosophischen Grundkonzepte der HPT: Selbstaktualisierungstendenz, Phänomenologie und innerer Bezugsrahmen, Holismus/Gestaltpsychologie, Dialogphilosophie/Begegnung und Existenzialismus."
    },
    {
      id: "b4",
      short: "Ansätze",
      title: "4. Humanistische Ansätze",
      color: "#B45309",
      summary:
        "Begründer, Störungstheorien, Arbeitsfoki und Techniken von Personzentrierter Therapie, Gestalttherapie, Psychodrama, Körperpsychotherapie, Existenzanalyse/Logotherapie, EFT und Focusing."
    }
  ],

  // Paket 2: Kernkonzepte (44) — Paket 2A (c01–c22) geladen
  items: [
    {
      id: "c01",
      blockId: "b1",
      code: "HPT-Def",
      name: "Definition Humanistische Ansätze",
      shortDef: "Psychotherapeutische Ansätze mit theoretischer Heterogenität, aber paradigmatisch-methodischer Homogenität auf Basis desselben humanistischen Menschenbildes.",
      details: "Die Humanistischen Ansätze bilden keine einheitliche Einzelschule, sondern eine Familie diverser Verfahren. Sie unterscheiden sich in ihren Störungs- und Therapietheorien (theoretische Heterogenität), teilen jedoch ähnliche Prinzipien therapeutischer Arbeit (paradigmatisch-methodische Homogenität) und berufen sich auf dasselbe humanistische Menschenbild.",
      depth: "kern",
      keywords: ["heterogenität", "homogenität", "menschenbild", "störungstheorie", "therapietheorie"],
      synonyms: ["humanistische psychotherapie", "hpt", "humanistische ansätze"],
      hint: "Welcher Kontrast beschreibt das Verhältnis von Theorievielfalt und gemeinsamen Arbeitsprinzipien in der HPT?",
      example: "Personzentrierte Therapie, Gestalttherapie und Psychodrama haben unterschiedliche Theorien, teilen aber denselben Blick auf den Menschen.",
      source: "Hauptfolien, Folie 2"
    },
    {
      id: "c02",
      blockId: "b1",
      code: "Ebenen I-IV",
      name: "Vier Abstraktionsebenen von Beziehung",
      shortDef: "Modell nach Höger (2000) / Eckert & Kriz (2012), das Beziehungen von allgemeinen Merkmalen (I) bis zu störungsspezifischen Verhaltensweisen (IV) gliedert.",
      details: "Ebene I beschreibt Merkmale von Beziehungen im Allgemeinen (z. B. Therapeut-Patient-Beziehung), Ebene II übergreifende Merkmale (z. B. Empathie, Fürsorge), Ebene III Klassifikationen spezifischer Verhaltensformen (z. B. Deutung geben) und Ebene IV situations- bzw. störungsspezifische Verhaltensweisen (z. B. Angst vor dem Verlassenwerden ansprechen). Der Fokus der Vorlesung und HPT liegt auf Ebene II (Haltung statt Verhaltensanweisungen auf Ebene IV).",
      depth: "ueberblick",
      keywords: ["abstraktionsebenen", "haltung", "empathie", "verhaltensanweisungen", "ebene ii"],
      synonyms: ["beziehungsebenen", "vier abstraktionsebenen", "höger"],
      hint: "Auf welcher Pyramidenebene verortet die HPT ihren Schwerpunkt im Gegensatz zu konkreten Manual-Anweisungen?",
      example: "Ebene II: Empathie (Therapeut-Patient) bzw. Fürsorge (Mutter-Kind) statt Ebene IV: einzelne störungsspezifische Handlungsanweisungen.",
      source: "Hauptfolien, Folie 12; Zusatzfolien, Folie 21"
    },
    {
      id: "c03",
      blockId: "b1",
      code: "5 Postulate",
      name: "Humanistisches Menschenbild (Bugental)",
      shortDef: "Fünf Grundannahmen über den Menschen nach Bugental (1964) / Kriz (2023): holistisch, sozial, selbstreflexiv, selbstbestimmt und sinnorientiert.",
      details: "1. Holistisch: Der Mensch ist mehr als die Summe seiner Teile und wird in seiner Gesamtheit aus subjektiver Sicht erfasst. 2. Sozial: Existenz nur im Kontext anderer Menschen (manchmal im Konflikt mit sozialen/materiellen Anforderungen). 3. Selbstreflexiv: Der Mensch lebt reflexiv bewusst und macht sich seine Welt sprachlich verständlich. 4. Selbstbestimmt: Entscheidungsfreiheit trotz und angesichts aller Umstände. 5. Sinnorientiert: Streben nach sinnvollem, kongruentem und kohärentem Erleben.",
      depth: "kern",
      keywords: ["holistisch", "sozial", "selbstreflexiv", "selbstbestimmt", "sinnorientiert"],
      synonyms: ["menschenbild", "bugental", "fünf postulate"],
      hint: "Welche fünf Adjektive fassen die fünf Kernaussagen über das Menschsein in der HPT zusammen?",
      example: "«Der Mensch ist mehr als die Summe seiner Teile» und «hat Entscheidungsfreiheit».",
      source: "Hauptfolien, Folie 17; Zusatzfolien, Folie 23"
    },
    {
      id: "c04",
      blockId: "b1",
      code: "Krise",
      name: "Humanistisches Verständnis psychischer Krisen",
      shortDef: "Psychische Krisen entstehen, wenn sich ein Mensch von sich selbst entfremdet und sein Potenzial unter den gegebenen Umständen nicht entfalten kann.",
      details: "Im Schulenvergleich grenzt sich die HPT klar ab: Nicht ein chemisches Ungleichgewicht im Gehirn (biologisch), nicht falsch gelernte Denk- und Verhaltensmuster (kognitiv-behavioral) und nicht ein sich aufdrängender unbewusster Konflikt (tiefenpsychologisch) stehen im Zentrum, sondern Selbstentfremdung und blockierte Potenzialentfaltung.",
      depth: "kern",
      keywords: ["selbstentfremdung", "potenzial", "entfalten", "umstände", "krise"],
      synonyms: ["krisenverständnis", "psychische krise", "selbstentfremdung"],
      hint: "Welche Erklärung für eine psychische Krise betont innere Entfremdung und blockiertes Wachstum statt Defizite oder Triebe?",
      example: "Der Mensch hat sich von sich selbst entfremdet und kann sein Potenzial unter den gegebenen Umständen nicht entfalten.",
      source: "Hauptfolien, Folie 16"
    },
    {
      id: "c05",
      blockId: "b1",
      code: "Haltung",
      name: "Humanistisch-psychotherapeutische Haltung",
      shortDef: "Begleitende, nicht-direktive und authentische Grundhaltung, welche die Beziehung als zentralen Wirkfaktor und das Individuum im Hier und Jetzt in den Mittelpunkt stellt.",
      details: "Fünf Kernmerkmale prägen die Haltung: (1) Die psychotherapeutische Beziehung ist der zentrale Wirkfaktor (Methoden können eingesetzt werden, sind aber nicht Haupt-Wirkfaktor). (2) Begleitende statt führend-leitende Haltung (nicht-direktiv). (3) Echtheit, Authentizität und Kongruenz der Therapeut*innen. (4) Jeder Mensch ist ein Individuum (keine Diagnose) und wird in seiner Gesamtheit betrachtet. (5) Erleben im Hier und Jetzt (unmittelbares Erleben, Körper, Gefühl, Beziehung).",
      depth: "kern",
      keywords: ["beziehung", "nicht-direktiv", "kongruenz", "individuum", "hier und jetzt"],
      synonyms: ["humanistische haltung", "therapeutische haltung", "grundhaltung"],
      hint: "Wie verhalten sich Beziehung und Methoden zueinander und welche Rolle spielt die zeitliche Dimension?",
      example: "Begleitend im Hier und Jetzt auf das unmittelbare Erleben achten, statt den Menschen auf eine Diagnose zu reduzieren.",
      source: "Hauptfolien, Folie 18"
    },
    {
      id: "c06",
      blockId: "b1",
      code: "Rogers 6",
      name: "6 Bedingungen nach Carl Rogers (1957)",
      shortDef: "Die sechs notwendigen und hinreichenden Bedingungen für eine konstruktive Persönlichkeitsveränderung im Rahmen von Psychotherapie.",
      details: "1. Zwei Personen befinden sich in psychologischem Kontakt. 2. Der Klient befindet sich im Zustand der Inkongruenz, ist verletzbar bzw. ängstlich. 3. Der Therapeut ist in der Beziehung kongruent (Echtheit). 4. Der Therapeut erfährt bedingungsfreie positive Beachtung (Wertschätzung). 5. Der Therapeut versteht empathisch den inneren Bezugsrahmen des Klienten. 6. Der Klient nimmt Bedingungen Nr. 4 und 5 wenigstens in geringem Ausmass wahr.",
      depth: "kern",
      keywords: ["sechs", "kontakt", "inkongruenz", "kongruenz", "wertschätzung", "empathie"],
      synonyms: ["sechs bedingungen", "notwendige und hinreichende bedingungen", "rogers 1957"],
      hint: "Wie viele Bedingungen sind es exakt, und welche Bedingung stellt sicher, dass das Beziehungsangebot beim Klienten überhaupt ankommt?",
      example: "Prüfungsfalle: Es sind exakt 6 Bedingungen (nicht 7!), und Nr. 6 verlangt die Wahrnehmung von Nr. 4 und 5 durch die Klientenperson.",
      source: "Hauptfolien, Folie 19; Zusatzfolien, Folie 6 & 24"
    },
    {
      id: "c07",
      blockId: "b1",
      code: "3 Variablen",
      name: "Therapeut*innenvariablen & Therapeutisches Agens",
      shortDef: "Empathie, bedingungslose Wertschätzung und Kongruenz bilden die drei Therapeut*innenvariablen einer tragfähigen Therapiebeziehung als eigentliches therapeutisches Agens.",
      details: "In der Humanistischen Psychotherapie ist eine tragfähige psychotherapeutische Beziehung das therapeutische Agens (der wirksame Kern). Techniken und Methoden können hilfreich sein, sind aber keine zwingend notwendigen Ergänzungen zum Beziehungsangebot und nicht der Haupt-Wirkfaktor. Entscheidend ist nach Rogers (1951) vorwiegend, wie die Klientenperson das Beziehungsangebot erfährt.",
      depth: "kern",
      keywords: ["empathie", "wertschätzung", "kongruenz", "agens", "beziehung"],
      synonyms: ["therapeutenvariablen", "basisvariablen", "therapeutisches agens"],
      hint: "Welches Trio macht die Haltung auf Therapeutenseite aus und wie werden Techniken im Vergleich dazu gewichtet?",
      example: "Die tragfähige Beziehung ist das therapeutische Agens; Techniken sind keine zwingend notwendige Ergänzung.",
      source: "Hauptfolien, Folie 18–19, 34; Zusatzfolien, Folie 6"
    },
    {
      id: "c08",
      blockId: "b1",
      code: "VEE",
      name: "Verbalisierung emotionaler Erlebnisinhalte (VEE)",
      shortDef: "Mitteilen des empathischen Verstehens der persönlichen Gefühlswelt und Bedeutungen der Klientenperson auf verbaler, paraverbaler oder nonverbaler Ebene.",
      details: "Empathisches Verstehen bleibt in der HPT nicht nur ein innerer Vorgang der Therapeut*in, sondern wird aktiv kommuniziert: Die Therapeutenperson versucht, ihr Verstehen des emotionalen Erlebnisinhalts verbal, paraverbal oder nonverbal mitzuteilen, sodass die Klientenperson sich verstanden fühlt und ihr eigenes Erleben vertiefen kann.",
      depth: "kern",
      keywords: ["verbalisierung", "emotional", "empathie", "mitteilen", "nonverbal"],
      synonyms: ["vee", "empathisches verstehen", "spiegeln von gefühlen"],
      hint: "Wodurch wird inneres Einfühlen für die Klientenperson im Gespräch konkret wahrnehmbar?",
      example: "Nicht ungefiltert die eigene Meinung sagen und nicht nur schweigend zuhören, sondern das Verstandene einfühlsam zurückmelden.",
      source: "Hauptfolien, Folie 20; Zusatzfolien, Folie 19"
    },
    {
      id: "c09",
      blockId: "b1",
      code: "Phase 1-2",
      name: "Therapieprozess: Anfang und Mitte",
      shortDef: "Der Anfang dient Vertrauensaufbau, Setting und Auftragsklärung; die Mitte der Beziehung, Klientenentwicklung, Erlebens-/Emotionsarbeit und dem Prozess der Therapeut*in.",
      details: "Anfang (30 Sekunden bis mehrere Wochen): Vertrauen aufbauen, Beziehungsaufbau, Setting klären, therapeutischer Auftrag, Klärung von Zielen und Zusammenarbeit. Mitte (wenige Sitzungen bis mehrere Jahre): Fokus auf die therapeutische Beziehung, Entwicklung der Klient*in, den eigenen Prozess der Therapeut*in (wie sie sich in der Beziehung fühlt, ist zentral!) sowie Arbeit mit Erleben und Emotionen (z. B. Enttäuschung, Wut, Trauer).",
      depth: "kern",
      keywords: ["anfang", "mitte", "vertrauen", "erleben", "prozess"],
      synonyms: ["anfangsphase", "mittelphase", "therapiephasen"],
      hint: "In welcher Phase erfolgt die Arbeit mit dem Erleben und welche Rolle spielt das eigene Erleben der Therapeutenperson?",
      example: "Die Arbeit mit dem Erleben findet in der Mitte statt (nicht erst kurz vor Schluss), und der Prozess der Therapeut*in ist ausdrücklich wichtig.",
      source: "Zusatzfolien, Folie 3 & 7"
    },
    {
      id: "c10",
      blockId: "b1",
      code: "Phase 3",
      name: "Therapieprozess: Das Ende",
      shortDef: "Abschlussphase mit Rückschau, Symptomverbesserung und fortlaufender Persönlichkeitsentwicklung, wobei i. d. R. die Klientenperson den Zeitpunkt bestimmt.",
      details: "Das Ende umfasst eine oder mehrere Sitzungen (oder eine spätere Wiederaufnahme bei nicht abgeschlossenen Prozessen). Fokus sind Persönlichkeitsentwicklung, Symptomverbesserung und Rückschau auf den Prozess. Das Ende bestimmt in der Regel die Klientenperson (ggf. Ansprechen durch Therapeut*in). Wichtig: Mit dem Therapieende ist die Persönlichkeitsentwicklung nicht abgeschlossen.",
      depth: "kern",
      keywords: ["ende", "klientenperson", "rückschau", "symptomverbesserung", "entwicklung"],
      synonyms: ["endphase", "therapieende", "abschlussphase"],
      hint: "Wer bestimmt im humanistischen Verständnis üblicherweise das Therapieende, und ist die Entwicklung damit fertig?",
      example: "Rückschau auf den Prozess und Symptomverbesserung; die Persönlichkeitsentwicklung läuft über das Therapieende hinaus weiter.",
      source: "Zusatzfolien, Folie 3 & 7"
    },
    {
      id: "c11",
      blockId: "b2",
      code: "4 Kräfte",
      name: "Die vier Kräfte der Psychotherapie",
      shortDef: "Historische Abfolge von Psychoanalyse (1.), Behaviorismus (2.), Humanistischer Psychologie als «Dritter Kraft» (3.) und Systemischer Therapie (4.).",
      details: "1. Kraft: Psychoanalyse/Tiefenpsychologie (ab 1900; Kritik: enger Fokus auf Unbewusstes/Pathologisches, deterministisch). 2. Kraft: Behaviorismus (ab 1920–50er; Kritik: mechanistische Reparatur-Idee, blendet Komplexität aus). 3. Kraft: Humanistische Psychologie (ab 1950–60er; Fokus auf das Kreative/Gesunde, Komplexität, Ressourcen, Entwicklungspotenziale und Salutogenese – nicht per se gegen bisherige Richtungen). 4. Kraft: Systemische Therapie (ab 1970–80er; Fokus aufs System, weg vom Individuum).",
      depth: "kern",
      keywords: ["dritte kraft", "kreativ", "komplexität", "entwicklungspotenziale", "ressourcen", "salutogenese"],
      synonyms: ["vier kräfte", "dritte kraft", "vierte kraft"],
      hint: "Auf welche vier positiven menschlichen Aspekte wollte die Dritte Kraft im Gegensatz zu Pathologie und Mechanistik besonders fokussieren?",
      example: "Fokus der Dritten Kraft: das Kreative, die Komplexität, die Entwicklungspotenziale und die Ressourcen des Menschen.",
      source: "Hauptfolien, Folie 24; Zusatzfolien, Folie 9 & 26"
    },
    {
      id: "c12",
      blockId: "b2",
      code: "USA-Hist",
      name: "Gesellschaftliche Entwicklung USA (1930er–1980er)",
      shortDef: "Zeitgeschichtlicher Kontext der HPT-Entstehung in den USA vom New-Deal-Optimismus über die Human-Potential-Bewegung bis zur Reagan-Ära.",
      details: "Nach Helle (2014): 1930er: Great Depression, Wirtschafts-/Sozialreformen unter Roosevelt (New Deal) und pragmatisch-humanistischer Optimismus. 1940/50er: Stimmung kippt durch 2. WK, Angst/Misstrauen; Psychoanalyse wird zur Mode- und Massenerscheinung. 1960er: Human Potential Bewegung (Hippie-Kultur), Protest- und Befreiungsbewegungen, Zentren für Encounter/Beziehungs-/Sensitivity-Training. 1980er: Wieder zunehmend konservative Strömungen unter Ronald Reagan (1981–1989).",
      depth: "ueberblick",
      keywords: ["new deal", "human potential", "encounter", "1960er", "reagan"],
      synonyms: ["gesellschaftliche entwicklungen usa", "human potential bewegung", "helle 2014"],
      hint: "In welchem Jahrzehnt blühten Encounter-Gruppen und die Human-Potential-Bewegung auf, und was folgte in den 1980ern?",
      example: "1960er: Gleichberechtigung, Friedensbewegung und Encounter-Zentren; 1980er: konservativer Gegentrend unter Reagan.",
      source: "Hauptfolien, Folie 25"
    },
    {
      id: "c13",
      blockId: "b2",
      code: "AHP 1963",
      name: "Berufspolitik & Gründung der AHP (1963)",
      shortDef: "Institutionalisierung der Humanistischen Psychologie durch die Association for Humanistic Psychology (1963) und eine eigene APA-Abteilung.",
      details: "Wichtigste Gründungsmitglieder der AHP (1963): Charlotte Bühler, Abraham Maslow und Carl Rogers sowie Gordon Allport, James Bugental, Rollo May und Virginia Satir (nicht Sigmund Freud!). 1964 fragte die 1. AHP-Konferenz, warum dominante Paradigmen weder den einmaligen Menschen noch reale Lebensprobleme untersuchten. Eine APA-Abteilung sollte anti-wissenschaftlichen Hippie-Strömungen entgegenwirken. Rogers wirkte emanzipatorisch für Psychologen als eigenständigen Berufsstand neben der medizinisch-psychoanalytischen Dominanz.",
      depth: "kern",
      keywords: ["ahp", "1963", "maslow", "rogers", "bühler", "apa"],
      synonyms: ["association for humanistic psychology", "gründungsmitglieder", "berufspolitik"],
      hint: "Welche drei Hauptfiguren prägten die AHP-Gründung 1963, und warum wurde zusätzlich eine APA-Abteilung geschaffen?",
      example: "Gründungsmitglieder: Maslow, Rogers, Bühler, Allport, Bugental, May, Satir – gefordert wurde Forschung zu Kreativität, Gesundheit, Liebe und Sinn.",
      source: "Hauptfolien, Folie 26; Zusatzfolien, Folie 16"
    },
    {
      id: "c14",
      blockId: "b2",
      code: "Rogers",
      name: "Carl Rogers: Wissenschaftsverständnis & Machtverzicht",
      shortDef: "Carl R. Rogers (1902–1987) stellte Erfahrung über Theorie, fokussierte den Prozess statt reiner Diagnostik und verzichtete bewusst auf Therapeutenmacht.",
      details: "Rogers war am Prozess interessiert (nicht primär am Outcome) und fand Diagnostik zu einseitig, objektivierend und dehumanisierend, ohne per se gegen sie zu sein. Sein Leitsatz: «Erfahrung ist für mich die höchste Autorität» und «Zuerst kommt die Erfahrung, dann bildet sich eine Theorie». Er suchte adäquate Methoden für die Innensicht, galt rund ein Vierteljahrhundert als empirisch-methodisch führender Wissenschaftler (APA-Preise) und sah den «Verzicht auf die Macht des Therapeuten» als grösste Provokation für andere Schulen.",
      depth: "kern",
      keywords: ["erfahrung", "prozess", "machtverzicht", "empirisch", "innensicht"],
      synonyms: ["carl rogers", "carl ransom rogers", "verzicht auf macht"],
      hint: "Was kommt laut Rogers zuerst – Erfahrung oder Theorie – und was löste bei anderen Schulen den grössten Schock aus?",
      example: "«Zuerst kommt die Erfahrung, dann bildet sich eine Theorie» und «Verzicht auf die Macht des Therapeuten».",
      source: "Hauptfolien, Folie 27–28"
    },
    {
      id: "c15",
      blockId: "b2",
      code: "DACH-Hist",
      name: "Geschichte im deutschsprachigen Raum",
      shortDef: "Von der Berliner Schule der Gestaltpsychologie (1920er) über NS-Vertreibung, Tausch und GwG (1970) bis zur deutschen Sonderstellung ab 1999.",
      details: "1920er: International berühmte Berliner Schule der Gestaltpsychologie (Koffka, Wertheimer, Köhler, Goldstein, Gruhle, Lewin). 1930/40er: Nationalsozialismus vertreibt jüdische Forschende in die USA (u. a. Goldstein, Lore & Fritz Perls, Karl & Charlotte Bühler); die Gestaltpsychologie passte mit ihrer schöpferischen Freiheit nicht zum totalitären Regime. Ab 1960er: Reinhard Tausch (Hamburg) führt Rogers' Ansatz wegen Ärzte-Gerichtsdrohungen als «Gesprächspsychotherapie» ein. 1970: Gründung GwG. Seit 1999: Deutsches Psychotherapeutengesetz schliesst HPT aus (anerkannt: Psychodynamisch, VT, ab 2018 Systemisch).",
      depth: "kern",
      keywords: ["berliner schule", "emigration", "tausch", "gesprächspsychotherapie", "gwg", "1999"],
      synonyms: ["deutschsprachiger raum", "reinhard tausch", "psychotherapeutengesetz"],
      hint: "Warum benannte Reinhard Tausch den Ansatz um, und was geschah berufspolitisch 1999 in Deutschland?",
      example: "Tausch wählte den Begriff «Gesprächspsychotherapie» zur Abgrenzung unter Androhung von Gerichtsverfahren der Ärzteschaft.",
      source: "Hauptfolien, Folie 29–30; Zusatzfolien, Folie 17"
    },
    {
      id: "c16",
      blockId: "b2",
      code: "Theorie",
      name: "Störungstheorie vs. Therapietheorie",
      shortDef: "Unterscheidung zwischen der Erklärung von Problemen (Störungstheorie) und den wirksamen Veränderungsmechanismen (Therapietheorie).",
      details: "Psychotherapeutische Verfahren bauen logisch aufeinander auf: Das Menschenbild bildet das Fundament für Störungstheorie («Warum weint das Kind?») und Therapietheorie («Was hilft dem Kind?»), aus denen sich Therapieprozess und Outcome ergeben.",
      depth: "ueberblick",
      keywords: ["störungstheorie", "therapietheorie", "menschenbild", "prozess", "outcome"],
      synonyms: ["was ist psychotherapie", "warum weint das kind", "was hilft dem kind"],
      hint: "Welche zwei Fragen stehen in der Vorlesung sinnbildlich für Störungs- und Therapietheorie?",
      example: "Störungstheorie: «Warum weint das Kind?» vs. Therapietheorie: «Was hilft dem Kind?».",
      source: "Hauptfolien, Folie 32"
    },
    {
      id: "c17",
      blockId: "b2",
      code: "Evidenz",
      name: "Allgemeine Wirksamkeit von Psychotherapie & Grenzen",
      shortDef: "Psychotherapie zeigt mittlere bis grosse Effektstärken (d = 0.75–0.85; NNT = 3), weist aber auch Non-Response, begrenzte Remission und Risiken auf.",
      details: "Metaanalysen seit den 1970ern belegen d = 0.75–0.85 und NNT = 3 (Wampold & Imel, 2015). Gleichzeitig zeigen Strauss (2019) ca. 30 % Remissionsraten, hohe Non-Response und mögliche Verschlechterungen/unethische Schäden. Spontanremission auf Wartelisten: 8–18 % bei Depression in 12 Wochen (Mekonen, 2022), nur 4 % bei Zwang in 11 Wochen (Melkonian, 2022). Cuijpers et al. (2021): 41 % Ansprechrate, NNT 5.3 (vs. CAU) bzw. 3.9 (vs. WL), Remission 26–34 % vs. 7–13 % (WL), Verschlechterung 5 % vs. 12–13 % (WL). Hardy et al. (2019) empfehlen Information, Wahlmöglichkeiten, Partizipation und explizite Verträge gegen negative Erfahrungen.",
      depth: "kern",
      keywords: ["effektstärke", "nnt", "remission", "spontanremission", "cuijpers", "hardy"],
      synonyms: ["wirkt psychotherapie", "number needed to treat", "non-response"],
      hint: "Wie hoch ist die allgemeine Effektstärke und NNT, und welche Nuancen zeigen Strauss, Cuijpers und Hardy?",
      example: "NNT = 3 bedeutet: Drei Personen müssen eine Therapie machen, damit es einer davon besser geht als ohne Therapie.",
      source: "Hauptfolien, Folie 33"
    },
    {
      id: "c18",
      blockId: "b2",
      code: "Dodo-Bird",
      name: "Dodo-Bird Verdict",
      shortDef: "Empirischer Befund der Psychotherapieforschung, wonach alle etablierten Psychotherapieverfahren im Outcome in etwa gleich effektiv sind.",
      details: "Trotz unterschiedlicher Menschenbilder, Störungstheorien und Therapietheorien erreichen verschiedene Psychotherapieschulen vergleichbare Behandlungsergebnisse – zusammengefasst im Zitat «Everybody has won and all must have prizes» (Luborsky et al., 2002; Wampold & Imel, 2015).",
      depth: "kern",
      keywords: ["dodo-bird", "gleich effektiv", "outcome", "verfahren", "prizes"],
      synonyms: ["dodo bird verdict", "äquivalenzparadox", "everybody has won"],
      hint: "Wie lautet die prägnante Metapher dafür, dass unterschiedliche Therapieschulen ähnliche Ergebnisse erzielen?",
      example: "«Everybody has won and all must have prizes» – unterschiedliche Schulen, vergleichbares Outcome.",
      source: "Hauptfolien, Folie 35"
    },
    {
      id: "c19",
      blockId: "b2",
      code: "PAP-S",
      name: "PAP-S Studie (ZHAW)",
      shortDef: "Schweizer naturalistische Praxisstudie (8 Ansätze, 262 Transkripte), in der 50–73 % aller Interventionen unspezifisch waren und Beziehungsqualität sowie Leidensdruck das Outcome vorhersagten.",
      details: "Die Praxisstudie ambulante Psychotherapie Schweiz (von Wyl et al., 2016; Tschuschke et al., 2014; 2005–2012, 81 Therapeut*innen, verblindete Rater mit 100 Ratingfragen) fand: 50–73 % unspezifische/allgemeine Interventionen, 18–27 % Techniken anderer Schulen und nur 4.2–27.8 % spezifisch schulorientierte Interventionen. Outcome-Prädiktoren: höherer Leidensdruck und Qualität der therapeutischen Beziehung. Keinen Unterschied machten Konzept-/Manualtreue, Berufserfahrung, Sitzungszahl oder ICD-10-Diagnose.",
      depth: "kern",
      keywords: ["pap-s", "unspezifisch", "beziehung", "leidensdruck", "manualtreue", "transkripte"],
      synonyms: ["praxisstudie ambulante psychotherapie", "tschuschke", "von wyl"],
      hint: "Welche prozentuale Interventiongruppe dominierte in den verblindeten Transkript-Ratings und was machte KEINEN Unterschied für das Outcome?",
      example: "Nur 4.2–27.8 % schulspezifische, aber 50–73 % unspezifische Interventionen; Manualtreue und ICD-10-Diagnose zeigten keinen Effekt.",
      source: "Hauptfolien, Folie 36"
    },
    {
      id: "c20",
      blockId: "b2",
      code: "Kontextmodell",
      name: "Medizinisches vs. Kontextuelles Metamodell (3 Pathways)",
      shortDef: "Gegenüberstellung von Spezifität/RCTs (medizinisch) und Plausibilität/Kontextualität (kontextuell) mit den drei Wirkpfaden nach Wampold & Imel (2015).",
      details: "Das Medizinische Metamodell setzt auf spezifische Diagnosen, Ätiologien und Techniken (i. d. R. RCTs). Das Kontextuelle Metamodell setzt auf Plausibilität und Sinnstiftung in einer Beziehung. Ausgehend von Vertrauen, Verständnis und Expertise wirken drei Pfade auf Lebensqualität und Symptomreduktion: (1) care-pathway (reale Beziehung, Zugehörigkeit, soziale Verbindung), (2) expectancy-pathway (Erwartungen durch plausible Erklärung und Behandlung) und (3) specific-pathway (Aufgaben/Ziele -> therapeutische Handlungen -> gesunde Handlungen).",
      depth: "kern",
      keywords: ["spezifität", "plausibilität", "care-pathway", "expectancy-pathway", "specific-pathway"],
      synonyms: ["kontextmodell", "kontextuelles metamodell", "medizinisches metamodell", "wampold"],
      hint: "Auf welchem Grundprinzip beruht das kontextuelle Modell statt Spezifität, und wie heissen seine drei Wirkungspfade?",
      example: "1) care-pathway (reale Beziehung), 2) expectancy-pathway (Erwartungen), 3) specific-pathway (spezifische Bestandteile).",
      source: "Hauptfolien, Folie 37–38; Zusatzfolien, Folie 28"
    },
    {
      id: "c21",
      blockId: "b2",
      code: "Wirkfaktoren",
      name: "Effektstärken kontextueller vs. spezifischer Wirkfaktoren",
      shortDef: "Metaanalysen (Strauss, 2019; Wampold & Imel, 2015) zeigen mittlere bis grosse Effekte kontextueller Faktoren gegenüber sehr kleinen Effekten spezifischer Techniken.",
      details: "Cohen's d: 0.2–0.5 klein, 0.5–0.8 mittel, >0.8 stark. Gesamte Psychotherapie: d = 0.80. Kontextuelle Faktoren: Zielkonsens/Zusammenarbeit (0.72), Empathie (0.63), Allianz (0.57), Wertschätzung (0.56), Kongruenz/Echtheit (0.49), Person des Psychotherapeuten (0.35–0.55), kulturelle Adaptation (0.32). Spezifische Wirkfaktoren: Unterschiede zwischen Treatments (<0.20), störungsspezifische Kompetenz (0.14), Adhärenz (0.04), spezifische Techniken (0.01).",
      depth: "kern",
      keywords: ["zielkonsens", "empathie", "allianz", "adhärenz", "techniken", "effektstärke"],
      synonyms: ["strauss 2019", "kontextuelle faktoren", "spezifische wirkfaktoren"],
      hint: "Welcher kontextuelle Faktor hat die höchste Effektstärke (0.72), und wie gross ist im Vergleich der Effekt spezifischer Techniken?",
      example: "Zielkonsens (0.72) und Empathie (0.63) wirken deutlich stärker als Adhärenz (0.04) und spezifische Techniken (0.01).",
      source: "Hauptfolien, Folie 39"
    },
    {
      id: "c22",
      blockId: "b2",
      code: "Elliott",
      name: "Wirksamkeit Humanistischer Psychotherapie (Elliott et al.)",
      shortDef: "Metaanalyse von Elliott et al. (2013/2021) über 186/91 Outcome-Studien belegt grosse, über 12 Monate stabile Effekte und Gleichwertigkeit der HPT mit anderen Ansätzen.",
      details: "«The facts are friendly» (Carl Rogers): Personzentrierte und Experienzielle Psychotherapien sind gleich effektiv wie andere Therapieschulen (geringe KVT-Überlegenheit bei Angststörungen ggf. durch «therapeutic allegiance» oder Strukturierung erklärbar; grosse Studien wie Stiles et al., 2008 finden keinen Unterschied). Gegenüber unbehandelten Kontrollgruppen beträgt d = 0.81, im Prä-Post-Verlauf d = 0.93 und bleibt über 12 Monate stabil bei d = 0.88 (Symptomreduktion von 85 % auf 50 %).",
      depth: "kern",
      keywords: ["elliott", "0.81", "0.93", "0.88", "gleich effektiv", "allegiance"],
      synonyms: ["wirkt hpt", "elliott meta-analyse", "the facts are friendly"],
      hint: "Welche drei Effektstärken (Kontrollgruppe, Prä-Post, 12-Monats-Follow-up) belegt Elliott et al. für die HPT?",
      example: "Kontrollgruppe d = 0.81, Prä-Post d = 0.93, 12 Monate stabil d = 0.88 – «The facts are friendly».",
      source: "Hauptfolien, Folie 40"
    },
    {
      id: "c23",
      blockId: "b3",
      code: "AT / SAT",
      name: "Aktualisierungs- & Selbstaktualisierungstendenz",
      shortDef: "Organismische Grundtendenz jedes Lebewesens zur Selbsterhaltung und Entfaltung unter guten Bedingungen (AT) sowie deren menschlicher Teilbereich mit Selbstbezug (SAT).",
      details: "Die organismische Aktualisierungstendenz (AT) bezeichnet die Tendenz jedes Organismus, sich zu erhalten und unter günstigen Umständen zu entfalten (Metapher: Kartoffel im Keller; Beispiel: «Ich sehe eine Blume. Ich fühle Liebe.»). Die Selbstaktualisierungstendenz (SAT nach Carl Rogers) ist ein Teil der AT und beschreibt diese Tendenz spezifisch für den menschlichen Organismus mit Selbstbewusstsein (Beispiel: «Ich bin jemand, der diese Blume sieht. Ich bin jemand, der geliebt wird.»).",
      depth: "kern",
      keywords: ["aktualisierungstendenz", "selbstaktualisierung", "organismus", "entfaltung", "kartoffel"],
      synonyms: ["sat", "at", "organismische theorie", "selbstaktualisierungstendenz"],
      hint: "Wie unterscheidet sich die allgemeine organismische Tendenz von der spezifisch menschlichen Form mit Ich-Bezug?",
      example: "AT: «Ich fühle Liebe.» vs. SAT: «Ich bin jemand, der geliebt wird.» (Metapher: Kartoffel im Keller).",
      source: "Hauptfolien, Folie 15 & 42; Zusatzfolien, Folie 30"
    },
    {
      id: "c24",
      blockId: "b3",
      code: "Nicht-Dir.",
      name: "Prinzip der Nicht-Direktivität",
      shortDef: "Therapeutisches Vertrauen in die Selbstheilung und Selbstorganisation der Klientenperson statt vorgegebener Lernprozesse – ohne Zielvereinbarungen oder Interventionen auszuschliessen.",
      details: "Weil alle Ansätze der HPT auf die Aktualisierungstendenz vertrauen, geht es weniger um interventionistische Eingriffe oder vorgegebene Lernprozesse, sondern um die Konstellation günstiger Bedingungen (insbesondere der therapeutischen Beziehung), unter denen leidende Menschen ihre Ressourcen und Potenziale selbstorganisiert aktualisieren können. CAVE: Nicht-Direktivität heisst ausdrücklich nicht, dass keine Zielvereinbarungen getroffen oder Interventionen angeboten werden können.",
      depth: "kern",
      keywords: ["nicht-direktivität", "selbstorganisation", "selbstheilung", "bedingungen", "zielvereinbarungen"],
      synonyms: ["nicht-direktiv", "selbstorganisation", "begleitende haltung"],
      hint: "Welche wichtige Einschränkung (CAVE) verhindert, dass dieses Prinzip mit reiner Planlosigkeit verwechselt wird?",
      example: "Vertrauen in Selbstheilungskräfte heisst nicht, auf Zielvereinbarungen oder mögliche Interventionsangebote zu verzichten.",
      source: "Hauptfolien, Folie 18 & 43"
    },
    {
      id: "c25",
      blockId: "b3",
      code: "Phänom.",
      name: "Phänomenologische Grundhaltung",
      shortDef: "Der Mensch steht in seiner subjektiven Bedeutungsgebung im Zentrum des psychotherapeutischen Verstehens, Erklärens und Handelns – ohne vorschnelles Urteilen.",
      details: "Im Vergleich zu Behaviorismus (objektives Messen) und Tiefenpsychologie (objektive Analyse/Deutung) fokussiert die HPT auf subjektive Sinnkonstruktionen. Subjektive Bedeutungsgebung ist stets ein Wechselspiel innerer Prozesse und äusserer Bedingungen. Oft braucht es sowohl subjektive Lebenswelt als auch objektive Befunde (Asthma-Studie Kriz, 1994: medizinische Parameter korrelierten nahezu nicht mit der Befindlichkeit). Nach Asen & Fonagy (2014) verlangt die Haltung Zurückhaltung vor vorschnellen Vermutungen oder Urteilen.",
      depth: "kern",
      keywords: ["subjektiv", "bedeutungsgebung", "sinnkonstruktionen", "urteile", "wechselspiel"],
      synonyms: ["phänomenologie", "phänomenologische haltung", "subjektive sichtweise"],
      hint: "Was steht im Zentrum dieser Haltung statt objektiver Wahrheit oder therapeutischer Deutungen?",
      example: "Asthma-Studie (Kriz, 1994): Objektive medizinische Werte korrelierten kaum mit dem subjektiven Befinden der Jugendlichen.",
      source: "Hauptfolien, Folie 15 & 44; Zusatzfolien, Folie 13–14 & 30"
    },
    {
      id: "c26",
      blockId: "b3",
      code: "Bezugsrahmen",
      name: "Innerer Bezugsrahmen & Subjektives Erleben",
      shortDef: "Der gesamte Bereich der bewussten Erfahrungen (subjektive Realität) eines Menschen mit den vier Erlebensaspekten Gefühle, Sinneswahrnehmungen, Körperempfindungen und Gedanken.",
      details: "Der innere Bezugsrahmen («internal frame of reference», Rogers, 1959) umfasst alle Erfahrungen, die in einem gegebenen Moment dem Gewahrwerden bzw. Bewusstsein zugänglich sind: Empfindungen, Wahrnehmungen, Bedeutungen und Erinnerungen. Als vier zentrale Aspekte des subjektiven Erlebens gelten Gefühle, Sinneswahrnehmungen, Körperempfindungen und Gedanken (Kognition; auf Folie 46 zudem Bild) – im Gegensatz zu Fremdbeobachtungen, Diagnostik, Bewertungsbedingungen oder Feedback von anderen.",
      depth: "kern",
      keywords: ["bewusst", "subjektive realität", "gefühle", "sinneswahrnehmungen", "körperempfindungen", "gedanken"],
      synonyms: ["internal frame of reference", "innerer bezugsrahmen", "subjektives erleben"],
      hint: "Ist dieser Erfahrungsbereich bewusst oder unbewusst, und welche vier inneren Phänomene gehören zum subjektiven Erleben?",
      example: "Bewusste subjektive Realität (nicht «the murky zone»); Aspekte: Gefühle, Sinneswahrnehmungen, Körperempfindungen, Gedanken.",
      source: "Hauptfolien, Folie 44 & 46; Zusatzfolien, Folie 8 & 15"
    },
    {
      id: "c27",
      blockId: "b3",
      code: "Impl/Expl",
      name: "Implizit-Erahntes vs. Explizit-Symbolisiertes",
      shortDef: "Spannungsfeld zwischen dem körperlich-subjektiven Erlebensstrom («felt sense») und seiner kulturell-intersubjektiven Übersetzung in Sprache, Musik oder Malerei.",
      details: "Auf der Ebene des Impliziten/Erahnten wirkt der organismische Prozess (körperlich-subjektiv, Erlebensstrom, «felt sense», Bauchgefühl – Mensch als Organismus). Auf der Ebene des Expliziten/Symbolisierten stehen Kulturleistungen wie Sprache, Musik und Malerei (kulturell-intersubjektiv, «zur Sprache bringen» – Mensch als Mitglied einer sozialen Gemeinschaft). Die HPT unterstützt dabei, das implizite Körperwissen spürbar zu machen und stimmig zu symbolisieren (z. B. via Focusing, Kunsttherapie, Körperübungen).",
      depth: "kern",
      keywords: ["implizit", "explizit", "symbolisierung", "erlebensstrom", "körperlich"],
      synonyms: ["körperlich erahntes", "sprachlich symbolisiertes", "symbolisierung"],
      hint: "Welche zwei Pole verbinden den Menschen als spürenden Organismus und als sprechendes Mitglied der Gemeinschaft?",
      example: "Ein diffuses Bauchgefühl (implizit/erahnt) wird in der Therapie in stimmige Worte oder Bilder (explizit/symbolisiert) übersetzt.",
      source: "Hauptfolien, Folie 45–46"
    },
    {
      id: "c28",
      blockId: "b3",
      code: "Inkongruenz",
      name: "Inkongruenzmodell (Selbstkonzept vs. Erfahrung)",
      shortDef: "Personzentrierte Störungstheorie: Chronisch geringe Überschneidung zwischen bewusstem Selbstkonzept (SK) und organismischer Erfahrung (E) führt zu Spannungen und Symptomen.",
      details: "Das Selbstkonzept (SK) ist per Definition bewusst und nutzt oft vorgestanzte Phrasen; Erfahrung (E) umfasst Sinneswahrnehmung, Körperempfindung, Gefühl, Bild und Kognition. Bei hoher Überlappung kann viel Erfahrung vollständig symbolisiert werden (Kongruenz). Misslingt das Wechselspiel chronisch (z. B. bei wiederholten Traumatisierungen), entsteht Inkongruenz: Steckenbleiben in rein körperlichen Affekten ohne Symbolisierung (z. B. Flashbacks) oder in abgehobenen Sprechblasen (z. B. Intellektualisierung) erzeugt auf Dauer Symptome.",
      depth: "kern",
      keywords: ["selbstkonzept", "erfahrung", "inkongruenz", "flashbacks", "intellektualisierung"],
      synonyms: ["inkongruenzmodell", "sk und e", "symbolisierungsstörung"],
      hint: "Welche zwei gegensätzlichen Extreme entstehen, wenn körperliches Erleben und bewusste Sprache voneinander entkoppelt sind?",
      example: "Nur körperliche Affekte ohne Sprache (Flashbacks) oder abgehobene Sprechblasen ohne Gefühl (Intellektualisierung).",
      source: "Hauptfolien, Folie 46"
    },
    {
      id: "c29",
      blockId: "b3",
      code: "Holismus",
      name: "Holismus & Gestaltpsychologie",
      shortDef: "Ganzheitliche Sichtweise («Das Ganze ist etwas anderes als die Summe der Teile», Ehrenfels 1890) aus der Berliner Schule der Gestaltpsychologie im Gegensatz zum Atomismus.",
      details: "Holismus unterscheidet die physisch-objektive Welt (Atome) von der phänomenal-subjektiven Welt (Farben, Gerüche, Töne). Max Wertheimer (1906) forschte zu selbstregulativen Prozessen; die Berliner Schule der Gestaltpsychologie zeigte über Gestaltqualitäten (Melodie unabhängig von Instrument/Tonhöhe) und optische Täuschungen (z. B. Adelson-Schachbrett, Müller-Lyer) die Kontextabhängigkeit jeder Wahrnehmung. Gegenteil ist Atomismus/Reduktionismus. Die HPT erfasst den Menschen ganzheitlich im Kontext (Resilienz, Kohärenzgefühl, Selbstwirksamkeit).",
      depth: "kern",
      keywords: ["ehrenfels", "berliner schule", "gestaltqualitäten", "kontextabhängigkeit", "atomismus"],
      synonyms: ["gestaltpsychologie", "holismus", "reduktionismus", "wertheimer"],
      hint: "Aus welcher Stadt ging die Gestaltpsychologie hervor, und wie heisst ihr reduktionistisches Gegenkonzept?",
      example: "Eine Melodie bleibt erkennbar, auch wenn sie auf einem anderen Instrument oder höher gespielt wird; Gegenteil: Atomismus.",
      source: "Hauptfolien, Folie 15 & 47–49; Zusatzfolien, Folie 17 & 30"
    },
    {
      id: "c30",
      blockId: "b3",
      code: "Begegnung",
      name: "Konzept der Begegnung (Dialogphilosophie)",
      shortDef: "Dialogisches Prinzip «Nur am Du kann man zum Ich werden» (Buber/Moreno, 1923) als Grundlage für Selbstkonzept-Entwicklung und Mentalisierung.",
      details: "Martin Buber und Jacob Levi Moreno tauschten ihre Ideen aus (Ich-Du-Thematik, 1923). Entwicklungspsychologisch lernt das Kind nicht nur die Erste-Person-Perspektive («Ich», innere Prozesse), sondern über Bindungspersonen auch die Zweite-Person-Perspektive («Du», interpersonell/kulturell; ähnlich Mentalisierungsfähigkeit nach Fonagy). Durch empathische Symbolisierung («Das ist Traurigkeit») entwickelt sich ein stimmiges Selbstkonzept; chronisches Ausbleiben («Männer weinen nicht») führt zu Inkongruenz. Buber lehnte korrigierend-steuerndes Eingreifen in das Leben anderer ab.",
      depth: "kern",
      keywords: ["buber", "moreno", "ich-du", "mentalisierung", "selbstkonzept"],
      synonyms: ["dialogphilosophie", "ich und du", "martin buber"],
      hint: "Wie hängen die Erste- und Zweite-Person-Perspektive bei der Entwicklung kindlicher Selbstsymbolisierung zusammen?",
      example: "Gelungen: «Jetzt bist du traurig...» vs. fehlerhaft: «Männer weinen nicht.» (führt zu Inkongruenz).",
      source: "Hauptfolien, Folie 15 & 50; Zusatzfolien, Folie 5 & 30"
    },
    {
      id: "c31",
      blockId: "b3",
      code: "Nachsymb.",
      name: "Nachsymbolisierung & Anerkennung des Anderen",
      shortDef: "Therapeutische Übersetzung unverstandener, virulenter Erlebensdynamiken in Sprache und Ausdruck – bei voller Anerkennung der Andersheit ohne Verschmelzen.",
      details: "In der Begegnung bleibt der andere als «ein Anderer» anerkannt; es gibt kein Verschmelzen (Kriz, 2023: «das Fremde als das eigene Fremde erkennen und verstehen»). Therapeutisch wirkt Begegnung doppelt: als tragende, haltgebende Beziehung (Nachsozialisierung) und als Prozessziel (Beziehungsfähigkeit zu sich, anderen und Welt). Unverstandene Dynamiken aus Körper oder autobiografischem Gedächtnis werden nachsymbolisiert (z. B. Szenendarstellung, Emotionsarbeit, Reflexion über Vergänglichkeit).",
      depth: "kern",
      keywords: ["nachsymbolisierung", "verschmelzen", "andersheit", "nachsozialisierung", "erlebensdynamiken"],
      synonyms: ["begegnung in der therapie", "nachsozialisierung", "kein verschmelzen"],
      hint: "Was soll in der therapeutischen Beziehung gerade NICHT mit dem Gegenüber passieren, während Unverstandenes übersetzt wird?",
      example: "Unverstandene körperliche oder biografische Dynamiken werden durch Sprache oder Szenendarstellung nachsymbolisiert.",
      source: "Hauptfolien, Folie 51; Zusatzfolien, Folie 30"
    },
    {
      id: "c32",
      blockId: "b3",
      code: "Existenz",
      name: "Existenzialismus & Existenzielle Freiheit",
      shortDef: "Philosophie der Selbstverantwortung und Sinnstiftung: Wahl und Entscheidung sind unumgänglich, wobei Vergangenheit, Zukunft und Umstände mitbestimmend, aber nicht determinierend wirken.",
      details: "Der Mensch wird als authentisches, selbstbestimmtes Wesen betrachtet, das seinen Lebenssinn selbst erschaffen muss (Existenzphilosophen: Kierkegaard, Jaspers, Heidegger; Existenzialisten: Beauvoir, Sartre, Camus). Wahl und Entscheidung sind ein Muss menschlicher Existenz (Therapiebeispiel «Thelma», Bugental 1981: auch Akzeptieren ist eine Entscheidung). Existenzielle Freiheit (Längle, 2021) besteht nicht losgelöst von Vergangenheit, Zukunft und sozialen/materiellen Bedingungen – diese sind mitbestimmend, determinieren aber den subjektiven Sinn nicht.",
      depth: "kern",
      keywords: ["selbstverantwortung", "wahl", "entscheidung", "existenzielle freiheit", "sinn"],
      synonyms: ["existenzphilosophie", "existenzialismus", "thelma"],
      hint: "Lebt der Mensch laut Existenzphilosophie völlig unabhängig von Vergangenheit und Zukunft, oder wie wirken diese Bedingungen?",
      example: "Beispiel Thelma: Selbst wer sagt «Ich kann nichts tun», hat sich entschieden, das Bestehen der anderen Person zu akzeptieren.",
      source: "Hauptfolien, Folie 15 & 52–54; Zusatzfolien, Folie 5 & 30"
    },
    {
      id: "c33",
      blockId: "b4",
      code: "Foki",
      name: "Überblick Humanistische Ansätze & Arbeitsfoki",
      shortDef: "Zuordnung der 7 Kernansätze und weiterer Verfahren zu ihren spezifischen Schwerpunktbereichen («Arbeit mit...»).",
      details: "Spezifische Foki der Kernansätze: Beziehung (Personzentrierte Therapie), Persönlichkeitsanteile (Gestalttherapie), Aufstellungen (Psychodrama), Körper (Körperpsychotherapie), existenzielle Ebene (Existenzanalyse/Logotherapie), Emotionen (EFT), Experiencing (Focusing). Weitere Foki/Ansätze auf den Folien: Motivation (Motivational Interviewing), Prä-Therapie/Kontaktarbeit (Prouty), kreative Medien (Kunst-/Gestaltungstherapie), Imaginationen/Träume/Märchen (Finke) sowie Transaktionsanalyse, Erich Fromms humanistische Psychoanalyse und Irvin Yaloms & Rollo Mays Existential Psychotherapy.",
      depth: "ueberblick",
      keywords: ["beziehung", "persönlichkeitsanteile", "aufstellungen", "körper", "emotionen", "experiencing"],
      synonyms: ["unterschiedliche foki", "humanistische ansätze überblick", "weitere ansätze"],
      hint: "Welcher Ansatz arbeitet primär mit Aufstellungen, welcher mit Persönlichkeitsanteilen und welcher mit Experiencing?",
      example: "Personzentriert = Beziehung, Gestalt = Persönlichkeitsanteile, Psychodrama = Aufstellungen, Focusing = Experiencing.",
      source: "Hauptfolien, Folie 21 & 56–57; Zusatzfolien, Folie 32"
    },
    {
      id: "c34",
      blockId: "b4",
      code: "PCA-Basis",
      name: "Personzentrierte Psychotherapie: Entwicklung & Menschenbild",
      shortDef: "Von Carl R. Rogers ab den 1940ern begründeter Ansatz auf Basis eines vertrauenswürdigen, konstruktiven, sozialen und pro-aktiven Menschenbildes.",
      details: "Historische Bezeichnungen: früher Nicht-direktive Psychotherapie, dann Klientenzentrierte Psychotherapie, heute Personzentrierte Psychotherapie (Gesprächspsychotherapie) bzw. Personzentrierte- und experienzielle Psychotherapie (PCE). Weiterentwicklungen u. a. durch Gene Gendlin, Anne-Marie & Reinhard Tausch, Peter F. Schmid, Jobst Finke, Hans Swildens sowie David Mearns, Brian Thorne und John McLeod. Anwendung neben Psychotherapie auch in Beratung, Coaching und Pädagogik. Menschenbild: Tendenz zur Selbsterhaltung/-entfaltung sowie Bedürfnis nach Zuwendung, Anerkennung und Verbindung.",
      depth: "kern",
      keywords: ["rogers", "klientenzentriert", "personzentriert", "vertrauenswürdig", "konstruktiv"],
      synonyms: ["pca", "gesprächspsychotherapie", "klientenzentrierte psychotherapie"],
      hint: "Welche historischen Namensstufen durchlief dieser Ansatz seit den 1940er Jahren?",
      example: "Nicht-direktiv -> Klientenzentriert -> Personzentrierte (und experienzielle) Psychotherapie.",
      source: "Hauptfolien, Folie 58"
    },
    {
      id: "c35",
      blockId: "b4",
      code: "PCA-Mech",
      name: "Personzentrierte Erklärungsmechanismen (3 Veränderungswege)",
      shortDef: "Konstruktive Persönlichkeitsveränderung erfolgt durch Verstehen (Empathie mit «Als-ob»), Anerkennen (bedingungslose Wertschätzung) und Begegnen (Kongruenz).",
      details: "1. Verändern durch Verstehen (Empathie): Inneren Bezugsrahmen mit emotionalen Komponenten und Bedeutungen wahrnehmen, als ob man die andere Person sei – ohne jemals die «Als-ob»-Bedingung zu verlieren (kein Identifizieren/Nachspielen). 2. Verändern durch Anerkennen (bedingungslose Wertschätzung / unconditional positive regard): Wertfreie Zuwendung zu allem Erleben, einschliesslich schwieriger und selbst abgelehnter Anteile. 3. Verändern durch Begegnen (Kongruenz): Eigene Erfahrungen bewusst symbolisieren, sorgfältig für den Klientenprozess Relevantes auswählen und authentisch kommunizieren (nicht ungefiltert). Nicht dazu gehört «Verändern durch Verstärken/Konfrontation».",
      depth: "kern",
      keywords: ["verstehen", "anerkennen", "begegnen", "als-ob", "wertschätzung", "kongruenz"],
      synonyms: ["erklärungsmechanismen rogers", "als-ob-bedingung", "unconditional positive regard"],
      hint: "Welche wichtige Bedingung darf bei Empathie nie verloren gehen, und welcher vierte Mechanismus (Konfrontation/Verstärken) gehört NICHT dazu?",
      example: "Verstehen (Empathie «als ob»), Anerkennen (Wertschätzung) und Begegnen (Kongruenz) – nicht Verstärken/Konfrontation.",
      source: "Hauptfolien, Folie 59; Zusatzfolien, Folie 10 & 18–19"
    },
    {
      id: "c36",
      blockId: "b4",
      code: "Gestalt-1",
      name: "Gestalttherapie: Begründer, Stile & Grundbegriffe",
      shortDef: "Von Fritz und Laura Perls sowie Paul Goodman entwickelter Ansatz mit Leitidee «I and Thou, Here and Now!», Kontaktgrenze und Figur-Grund-Verhältnis.",
      details: "Fritz Perls (1893–1970) prägte den direktiv-konfrontativen Westküsten-Stil, Laura (Lore) Perls (1905–1990) den empathisch-beziehungsfokussierten Ostküsten-Stil, Paul Goodman den philosophischen Hintergrund (Weiterentwicklungen: Petzold, Zinker, Miriam & Erving Polster). Wurzeln liegen in Gestaltpsychologie, Psychoanalyse sowie Moreno und Buber. Zentralbegriffe: «Kontakt» an der Kontaktgrenze (Ich-Grenze, wo Ich und Du sich berühren/trennen) und das Figur-Grund-Verhältnis (ein Bedürfnis/eine Emotion tritt als Figur hervor und drängt nach Schliessung, z. B. Hunger verschwindet beim Verschlucken).",
      depth: "kern",
      keywords: ["perls", "westküsten-stil", "ostküsten-stil", "kontaktgrenze", "figur-grund"],
      synonyms: ["gestalttherapie", "fritz perls", "laura perls", "ich-grenze"],
      hint: "Wie unterscheiden sich der Westküsten- und der Ostküsten-Stil, und welche zwei zentralen Grundbegriffe prägen das Modell?",
      example: "Fritz Perls = Westküsten-Stil (konfrontativ) vs. Laura Perls = Ostküsten-Stil (empathisch, beziehungsfokussiert).",
      source: "Hauptfolien, Folie 56 & 60; Zusatzfolien, Folie 32"
    },
    {
      id: "c37",
      blockId: "b4",
      code: "Gestalt-2",
      name: "Gestalttherapie: Vorgehen & Techniken",
      shortDef: "Arbeit mit Gewahrsein im Hier und Jetzt («support and skillfull frustration») sowie vier Haupttechniken: Gestalt-Dialog, Wiederholen/Verstärken, Umkehrung und szenische Darstellung.",
      details: "Fokus sind Gewahrsein (Haltung, Tonfall, Gesten) und Achtsamkeit im Hier und Jetzt in tragfähiger Beziehung («support and skillfull frustration»). Ziel ist das Erkennen von Abwehrmechanismen/Projektionen und aktualisierten Konfliktfeldern im durchaus konfrontativen, erlebnis-, ressourcen- und lösungsorientierten Stil. Techniken: (1) Gestalt-Dialog (leerer Stuhl oder symbolischer Gegenstand für Person oder inneren Anteil inkl. Rollentausch), (2) Wiederholen und Verstärken (bis Verhalten zur Gestalt wird), (3) Umkehrung (Vermiedenes erkunden, z. B. «Ich bin nicht eifersüchtig...»), (4) Szenische Darstellung (Anteile vergegenständlichen, Szenen nachstellen).",
      depth: "kern",
      keywords: ["gewahrsein", "leerer stuhl", "wiederholen", "umkehrung", "szenische darstellung"],
      synonyms: ["stuhldialog", "gestalt-dialog", "support and skillfull frustration"],
      hint: "Welche vier konkreten Interventionstechniken nutzt dieser Ansatz zur Arbeit mit Persönlichkeitsanteilen?",
      example: "Leerer Stuhl (Gestalt-Dialog mit Rollentausch), Wiederholen/Verstärken, Umkehrung und szenische Darstellung.",
      source: "Hauptfolien, Folie 61"
    },
    {
      id: "c38",
      blockId: "b4",
      code: "PD-Basis",
      name: "Psychodrama: Begründer, Handeln & Soziometrie",
      shortDef: "Von Jacob Levi Moreno begründetes lösungsorientiertes Handlungsverfahren, bei dem stets die Protagonist*in führt und Gruppenbeziehungen mittels Soziometrie erfasst werden.",
      details: "Jacob Levi Moreno (1889–1974; 1925 in die USA ausgewandert; Weiterentwicklungen: Petzold, Schacht) definierte Psychodrama als Methode, die «Wahrheit der Seele durch Handeln» zu ergründen. Zentrale Prinzipien: Fokus aufs Handeln, Lösungsorientiertheit und klare Führung bei der Protagonist*in/Klient*in (ausdrücklich nicht manipulativ, leiterzentriert oder dirigistisch wie Aufstellungsarbeit nach Hellinger!). Soziometrie erfasst Gruppenstrukturen und Beziehungen im Raum oder auf Skalen. Krankheit = Verlust kreativer Handlungsfähigkeit; Gesundheit = Kreativität, Spontaneität, Aktionshunger und Verantwortung.",
      depth: "kern",
      keywords: ["moreno", "handeln", "lösungsorientiert", "protagonist", "soziometrie", "kreativität"],
      synonyms: ["psychodrama", "jacob levi moreno", "soziometrie"],
      hint: "Wer hat hier zwingend die Führung (im Gegensatz zu Hellinger), und wie heisst das Verfahren zur Erfassung von Gruppenstrukturen?",
      example: "Führung bei Protagonist*in (keine leiterzentrierte, dirigistische Führung); Soziometrie misst Beziehungen im Raum.",
      source: "Hauptfolien, Folie 56 & 62; Zusatzfolien, Folie 11 & 32"
    },
    {
      id: "c39",
      blockId: "b4",
      code: "PD-Praxis",
      name: "Psychodrama: 4 Elemente, 3 Phasen & Techniken",
      shortDef: "Strukturierter Ablauf aus Erwärmungs-, Aktions- und Integrationsphase auf der Bühne mit spezifischen Techniken wie Spiegeln, Doppeln, Rollenwechsel und Rollentausch.",
      details: "Als Gruppentherapie konzipiert (im Einzelsetting mit Gegenständen). 4 Elemente: Bühne (definierter Raum/Imagination), Protagonist (Person mit Anliegen), Szene (spontane oder nachgespielte Inszenierung) und Regisseur*in (unterstützende Leitungsperson). 3 Phasen: (1) Erwärmungs-/Initialphase (Bewegung, Problemfindung), (2) Aktions-/Handlungsphase (Rollenspiel, Problembearbeitung), (3) Integrations-/Abschlussphase (Gruppenfeedback, Sharing). Techniken: Spiegeln, Doppeln (Gefühle in Ich-Form für Klient*in ausdrücken), Rollenwechsel, Rollentausch (dialektischer Prozess). Wirkung: Handeln, Katharsis, Selbstwirksamkeit.",
      depth: "kern",
      keywords: ["bühne", "erwärmungsphase", "aktionsphase", "integrationsphase", "doppeln", "rollentausch"],
      synonyms: ["psychodrama phasen", "spiegeln", "doppeln", "sharing"],
      hint: "Wie heissen die drei aufeinanderfolgenden Ablaufphasen, und was genau bedeutet die Technik des Doppelns?",
      example: "Beim Doppeln drückt eine andere Person Gefühle in Ich-Form stellvertretend für die Protagonist*in aus; Abschluss durch Sharing.",
      source: "Hauptfolien, Folie 62–63"
    },
    {
      id: "c40",
      blockId: "b4",
      code: "Körper-PT",
      name: "Körperpsychotherapie (Wilhelm Reich & Nachfolger)",
      shortDef: "Psychotherapeutische Arbeit an chronischen körperlichen Verspannungen und Blockaden zur Verbindung von Körper, Emotion und Kognition – abgegrenzt von reiner Körpertherapie.",
      details: "Begründer Wilhelm Reich (1897–1957; Psychoanalytiker, Vegetotherapie zu Atem/Aggression, später umstrittene Auratherapie). >15 Weiterentwicklungen: Bioenergetik (Alexander Lowen), Biodynamik (Gerda Boyesen), Biosynthese (David Boadella), Gindler-Arbeit, integrative Bewegungstherapie (Petzold), psychodynamische Tanztherapie. Klare Abgrenzung zu reiner Körpertherapie ohne psychotherapeutischen Kontext (Alexandertechnik, Feldenkrais). Theorie: Anhaltender Stress/Gefühlsabwehr (z. B. flache Atmung gegen Trauer/Wut) erzeugt chronische Muskelverspannungen/Blockaden. Ziel: von Selbstentfremdung zu Selbstkontakt. Interventionen: Übungen ohne Berührung (Atem/Achtsamkeit), Entspannung, Entladung (bioenergetisch), haltgebend (Berührung/Kopfhalten), körperorientierte Rollenspiele.",
      depth: "kern",
      keywords: ["reich", "blockaden", "selbstkontakt", "bioenergetik", "körpertherapie", "atmung"],
      synonyms: ["körperpsychotherapie", "wilhelm reich", "vegetotherapie", "lowen"],
      hint: "Wodurch unterscheidet sich dieses Verfahren von Feldenkrais oder Alexandertechnik, und wie entstehen laut Theorie körperliche Blockaden?",
      example: "Flache Atmung zur Abwehr von Trauer oder Wut; Weg von Selbstentfremdung hin zu Selbstkontakt (keine reine Körpertherapie).",
      source: "Hauptfolien, Folie 56 & 64–65; Zusatzfolien, Folie 32"
    },
    {
      id: "c41",
      blockId: "b4",
      code: "EA-Theorie",
      name: "Existenzanalyse & Logotherapie: Noogene Neurose & 4 Grundmotivationen",
      shortDef: "Sinnorientierter Ansatz von Viktor Frankl und Alfred Längle (PEA) zur Bewältigung des existenziellen Vakuums auf Basis von vier Grundmotivationen.",
      details: "Viktor Frankl (1905–1997, «Trotzdem Ja zum Leben sagen») begründete Logotherapie/Existenzanalyse; Alfred Längle (geb. 1951) entwickelte die Personale Existenzanalyse (PEA). Eine «noogene Neurose» ist das Leiden an Sinnlosigkeit bzw. einem existenziellen Vakuum (kann Lebenskrisen, Depressionen, Phobien, Zwängen oder Süchten zugrunde liegen). 4 Grundmotivationen erfüllter Existenz (Längle): 1. Welt / in der Welt sein können (Raum, Halt, Schutz), 2. Leben / Wertsein mögen (Beziehung, Zeit, Nähe), 3. Selbstsein (Person) / Sosein dürfen (Beachtung, Gerechtigkeit, Wertschätzung, Authentizität), 4. Sinn/Werden / Sinn finden sollen (Betätigungsfeld, Kontext, Werte in der Zukunft).",
      depth: "kern",
      keywords: ["frankl", "längle", "noogene neurose", "existenzielles vakuum", "grundmotivationen"],
      synonyms: ["existenzanalyse", "logotherapie", "pea", "vier grundmotivationen"],
      hint: "Wie heisst das Leiden an Sinnlosigkeit, und welche vier Modalverben (können, mögen, dürfen, sollen) strukturieren Längles Grundmotivationen?",
      example: "1. Welt (können), 2. Leben (mögen), 3. Selbstsein (dürfen), 4. Sinn/Werden (sollen).",
      source: "Hauptfolien, Folie 56 & 66; Zusatzfolien, Folie 32"
    },
    {
      id: "c42",
      blockId: "b4",
      code: "EA-Praxis",
      name: "Existenzanalyse: Methoden & 3 Wege zum Sinn (Frankl)",
      shortDef: "Interventionen wie sokratischer Dialog, Dereflexion und Paradoxe Intention sowie die drei Wege zum Lebenssinn nach Viktor Frankl.",
      details: "Zentrale Methoden: Sokratischer Dialog, Sinnfindungsgespräche, Dereflexion bei Hyperreflexion (z. B. hypochondrische Ängste -> Symptome ignorieren) und Paradoxe Intention bei Erwartungsangst (befürchtete Symptome gezielt herbeiwünschen). Ziel ist innere Zustimmung zum eigenen Handeln als Realisierung existenzieller Freiheit (Längle, 2021). Die drei Wege zum Sinn nach Viktor Frankl lauten: (1) Etwas erschaffen, (2) Etwas Wertvolles erleben und bezeugen, (3) Eine Einstellung leben und vorleben – ausdrücklich nicht «Etwas haben/besitzen».",
      depth: "kern",
      keywords: ["dereflexion", "paradoxe intention", "sokratischer dialog", "erschaffen", "einstellung"],
      synonyms: ["drei wege zum sinn", "hyperreflexion", "erwartungsangst"],
      hint: "Welche Methode hilft bei Hyperreflexion, welche bei Erwartungsangst, und welcher vierte vermeintliche Sinn-Weg (Besitz) gehört NICHT zu Frankl?",
      example: "Dereflexion = Symptome ignorieren bei Hyperreflexion; Paradoxe Intention = befürchtete Symptome herbeiwünschen bei Erwartungsangst.",
      source: "Hauptfolien, Folie 67; Zusatzfolien, Folie 12"
    },
    {
      id: "c43",
      blockId: "b4",
      code: "EFT",
      name: "Emotionsfokussierte Psychotherapie (EFT)",
      shortDef: "Experienzielle Vertiefungsrichtung (u. a. Leslie Greenberg), die unmittelbar am Erleben arbeitet, sekundäre Emotionen entschlüsselt und primäre adaptive Emotionen aktiviert.",
      details: "Begründer/Entwickler: Laura Rice (Rogers-Schülerin), Thomas Elliott, Richard van Balen; Weiterentwicklungen: Jeanne Watson, Robert Elliott, Sue Johnson und Leslie Greenberg (heute prominentester Vertreter, ursprünglich PCA- und Gestalttherapeut, zahlreiche RCTs). Theorie: Primäre Emotionen sind schnell, automatisch und handlungsleitend (z. B. adaptive Wut bei Bedrohung -> Selbstverteidigung); sekundäre Emotionen verdecken primäre Emotionen (z. B. Ärger statt Angst, Wut statt Verletzung). Erfahrungen sind in emotionalen Schemata organisiert. Fokus liegt auf dem unmittelbaren Erleben (nicht «darüber sprechen») und der Bearbeitung selbstkritischer Anteile («innerer Kritiker»).",
      depth: "kern",
      keywords: ["greenberg", "primäre emotionen", "sekundäre emotionen", "schemata", "innerer kritiker"],
      synonyms: ["emotionsfokussierte psychotherapie", "eft", "leslie greenberg"],
      hint: "Wie verhalten sich sekundäre zu primären Emotionen, und welcher selbstabwertende Anteil wird gezielt bearbeitet?",
      example: "Sekundäre Wut verdeckt primäre Verletzung; Ziel ist Zugang zu adaptiven Emotionen durch direktes Erleben statt blosses Reden.",
      source: "Hauptfolien, Folie 56 & 68–69; Zusatzfolien, Folie 32"
    },
    {
      id: "c44",
      blockId: "b4",
      code: "Focusing",
      name: "Focusing (Gene Gendlin): Felt Sense, Felt Shift & 6 Schritte",
      shortDef: "Von Gene Gendlin entwickelte Methode zur achtsamen Symbolisierung vorsymbolischer Körperempfindungen («felt sense») bis zur spürbaren Veränderung («felt shift») in 6 Schritten.",
      details: "Eugene (Gene) T. Gendlin (1926–2017, Mitarbeiter von Rogers) entwickelte Focusing zur Vertiefung des Experiencing (Integration mit PCA = PCE). Anwendbar bei nichtlogischen Lösungsschritten (Entscheidungen, Konflikte, Belastungen, Kreativität). Fokus auf unklare, vorsymbolische Körperempfindungen («the murky zone»), nicht auf abgegriffene Phrasen. «Felt sense» = körperlich gefühlte, noch sprachlose Bedeutung; «felt shift» = spürbare Veränderung/Erleichterung durch stimmige Symbolisierung. Haltung: Absichtslosigkeit und bedingungslose positive Beachtung. 6 Schritte: 1. Raum schaffen (clearing a space), 2. Felt Sense kommen lassen (felt sense), 3. Griff finden (handle), 4. Vergleich (resonating), 5. Fragen (asking), 6. Aufnahme (receiving).",
      depth: "kern",
      keywords: ["gendlin", "felt sense", "felt shift", "murky zone", "clearing a space", "resonating"],
      synonyms: ["focusing", "gene gendlin", "pce", "experiencing"],
      hint: "Wie heisst der vorsymbolische Bereich unklarer Körperempfindungen, und wie lautet die exakte Abfolge der sechs Schritte?",
      example: "1. Clearing a space -> 2. Felt sense -> 3. Handle -> 4. Resonating -> 5. Asking -> 6. Receiving.",
      source: "Hauptfolien, Folie 56 & 70–71; Zusatzfolien, Folie 32"
    }
  ],

  // Paket 3: Verbinden, Sortieren & optional Matrix — geladen
  connectDecks: [
    {
      id: "con1",
      title: "Begründer & Humanistische Ansätze",
      pairs: [
        { left: "Carl Rogers", right: "Personzentrierte Psychotherapie", itemId: "c34" },
        { left: "Lore & Fritz Perls", right: "Gestalttherapie", itemId: "c36" },
        { left: "Jacob Levi Moreno", right: "Psychodrama", itemId: "c38" },
        { left: "Wilhelm Reich", right: "Körperpsychotherapie", itemId: "c40" },
        { left: "Viktor Frankl & Alfred Längle", right: "Existenzanalyse / Logotherapie", itemId: "c41" },
        { left: "Leslie Greenberg", right: "Emotionsfokussierte Psychotherapie (EFT)", itemId: "c43" },
        { left: "Gene Gendlin", right: "Focusing (Methode)", itemId: "c44" }
      ]
    },
    {
      id: "con2",
      title: "Arbeitsfoki («Arbeit mit...») & Ansätze",
      pairs: [
        { left: "Arbeit mit der Beziehung", right: "Personzentrierte Psychotherapie", itemId: "c34" },
        { left: "Arbeit mit Persönlichkeitsanteilen", right: "Gestalttherapie", itemId: "c37" },
        { left: "Arbeit mit Aufstellungen", right: "Psychodrama", itemId: "c39" },
        { left: "Arbeit mit dem Körper", right: "Körperpsychotherapie", itemId: "c40" },
        { left: "Arbeit mit der existenziellen Ebene", right: "Existenzanalyse / Logotherapie", itemId: "c41" },
        { left: "Arbeit mit Emotionen", right: "Emotionsfokussierte Psychotherapie (EFT)", itemId: "c43" },
        { left: "Arbeit mit dem Experiencing", right: "Focusing", itemId: "c44" }
      ]
    },
    {
      id: "con3",
      title: "Philosophische Wurzeln & Kernprinzipien",
      pairs: [
        { left: "Organismische Theorie (SAT)", right: "Innere Entfaltung unter günstigen Umständen (Kartoffel im Keller)", itemId: "c23" },
        { left: "Phänomenologische Haltung", right: "Subjektive Weltsicht und innerer Bezugsrahmen im Zentrum", itemId: "c25" },
        { left: "Holismus / Gestaltpsychologie", right: "Das Ganze ist etwas anderes als die Summe der Teile", itemId: "c29" },
        { left: "Dialogphilosophie (Begegnung)", right: "Nur am Du kann man zum Ich werden (Buber / Moreno)", itemId: "c30" },
        { left: "Nachsymbolisierung", right: "Unverstandene Erlebensdynamiken in Sprache und Ausdruck übersetzen", itemId: "c31" },
        { left: "Existenzialismus", right: "Selbstverantwortung, Wahl als Muss und eigene Sinnstiftung", itemId: "c32" }
      ]
    },
    {
      id: "con4",
      title: "Psychotherapieforschung: Studien & Kennzahlen",
      pairs: [
        { left: "Allgemeine Metaanalysen (seit 1970ern)", right: "Effektstärke d = 0.75–0.85 und NNT = 3", itemId: "c17" },
        { left: "Dodo-Bird Verdict (Luborsky et al.)", right: "Alle Psychotherapieverfahren sind in etwa gleich effektiv", itemId: "c18" },
        { left: "PAP-S Studie (ZHAW)", right: "50–73 % unspezifische Interventionen; Manualtreue ohne Effekt", itemId: "c19" },
        { left: "Kontextmodell (Wampold & Imel, 2015)", right: "Care-Pathway, Expectancy-Pathway und Specific-Pathway", itemId: "c20" },
        { left: "Zielkonsens & Empathie (Strauss, 2019)", right: "Starke bis mittlere Effekte (d = 0.72 bzw. d = 0.63)", itemId: "c21" },
        { left: "Spezifische Techniken & Adhärenz", right: "Sehr geringe Effektstärken (d = 0.01 bzw. d = 0.04)", itemId: "c21" },
        { left: "Metaanalyse zur HPT (Elliott et al.)", right: "Prä-Post d = 0.93 und 12-Monats-Stabilität d = 0.88", itemId: "c22" }
      ]
    }
  ],
  sortDecks: [
    {
      id: "sort1",
      title: "Die vier Kräfte der Psychotherapie",
      categories: [
        { id: "cat1", label: "1. Kraft: Psychoanalyse" },
        { id: "cat2", label: "2. Kraft: Behaviorismus" },
        { id: "cat3", label: "3. Kraft: Humanistische Psychologie" },
        { id: "cat4", label: "4. Kraft: Systemische Therapie" }
      ],
      cards: [
        { id: "sc01", text: "Entstehung ab 1900; enger Fokus auf die Dynamik des Unbewussten und Pathologischen", categoryId: "cat1", hint: "Welches älteste Paradigma wurde für seinen Fokus auf Defizite und Unbewusstes kritisiert?" },
        { id: "sc02", text: "Analytisch-deterministisches Menschenverständnis mit Fokus auf Bekämpfung von Psychopathologien", categoryId: "cat1", hint: "Achte auf das Stichwort «analytisch-deterministisch»." },
        { id: "sc03", text: "Entstehung ab 1920–50er; schliesst Komplexität der menschlichen Persönlichkeit aus", categoryId: "cat2", hint: "Welches Paradigma der 1920er–50er Jahre klammerte innere Komplexität aus?" },
        { id: "sc04", text: "Kausal-mechanistisches Verständnis und Idee, die «Maschine» Mensch zu reparieren", categoryId: "cat2", hint: "Das Stichwort «Maschine» verweist auf ein klassisches Reiz-Reaktions-Bild." },
        { id: "sc05", text: "Entstehung ab 1950–60er; Fokus auf das Kreative, Gesunde und die Komplexität des Menschen", categoryId: "cat3", hint: "Welche Kraft rückte Kreativität und Komplexität ins Zentrum?" },
        { id: "sc06", text: "Förderung von Ressourcen, Entwicklungspotenzialen und Salutogenese", categoryId: "cat3", hint: "Salutogenese und Potenzialentfaltung sind Kernthemen der Nachkriegs-Gegenbewegung." },
        { id: "sc07", text: "Entstehung ab 1970–80er; Blickwechsel weg vom einzelnen Individuum", categoryId: "cat4", hint: "Welche jüngste Kraft entstand ab den 1970er–80er Jahren?" },
        { id: "sc08", text: "Fokus auf das gesamte Beziehungs- und Kommunikationssystem", categoryId: "cat4", hint: "Der Name der Richtung steckt im Bezugsrahmen der sozialen Vernetzung." }
      ]
    },
    {
      id: "sort2",
      title: "Phasen des humanistischen Therapieprozesses",
      categories: [
        { id: "cat1", label: "Der Anfang" },
        { id: "cat2", label: "Die Mitte" },
        { id: "cat3", label: "Das Ende" }
      ],
      cards: [
        { id: "sc09", text: "Vertrauen aufbauen, Beziehungsaufbau und Klären des Settings", categoryId: "cat1", hint: "Was steht ganz zu Beginn einer Therapie an?" },
        { id: "sc10", text: "Klären des therapeutischen Auftrags, der Ziele und der Zusammenarbeit", categoryId: "cat1", hint: "Vertragliche und inhaltliche Ausrichtung vor der eigentlichen Tiefenarbeit." },
        { id: "sc11", text: "Dauer von 30 Sekunden bis mehreren Wochen", categoryId: "cat1", hint: "Welche Phase kann bereits in den ersten Momenten beginnen?" },
        { id: "sc12", text: "Therapeutische Arbeit mit dem Erleben (z. B. Rollenspiel, «Das gemeinsame Dritte»)", categoryId: "cat2", hint: "Prüfungsfalle aus Beispielfrage 3: Dies findet NICHT erst kurz vor Schluss statt." },
        { id: "sc13", text: "Arbeit mit tiefen Emotionen wie Enttäuschung, Wut und Trauer", categoryId: "cat2", hint: "Wofür braucht es bereits eine tragfähige Beziehung?" },
        { id: "sc14", text: "Fokus auf Entwicklung der Klient*in und den eigenen Prozess der Therapeut*in", categoryId: "cat2", hint: "Hauptarbeitsphase über wenige Sitzungen bis mehrere Jahre." },
        { id: "sc15", text: "Zeitpunkt wird in der Regel von der Klientenperson bestimmt", categoryId: "cat3", hint: "Wer entscheidet im humanistischen Ansatz üblicherweise über den Abschluss?" },
        { id: "sc16", text: "Rückschau auf den Prozess und Symptomverbesserung bei weiterlaufender Persönlichkeitsentwicklung", categoryId: "cat3", hint: "Bilanzierung ohne Anspruch, dass die Entwicklung abgeschlossen wäre." },
        { id: "sc17", text: "Eine oder mehrere Sitzungen sowie Option auf Wiederaufnahme bei nicht abgeschlossenen Prozessen", categoryId: "cat3", hint: "Beschreibt die offene Gestaltung des Therapieabschlusses." }
      ]
    },
    {
      id: "sort3",
      title: "Kontextuelle vs. Spezifische Wirkfaktoren (Strauss, 2019)",
      categories: [
        { id: "cat1", label: "Kontextuelle Faktoren (hohe bis mittlere ES)" },
        { id: "cat2", label: "Spezifische Wirkfaktoren (geringe ES)" }
      ],
      cards: [
        { id: "sc18", text: "Zielkonsens / Zusammenarbeit (ES = 0.72)", categoryId: "cat1", hint: "Stärkster einzelner Faktor in der Übersicht nach Wampold & Imel." },
        { id: "sc19", text: "Empathie (ES = 0.63)", categoryId: "cat1", hint: "Eine der drei Therapeut*innenvariablen mit mittlerer bis starker Effektstärke." },
        { id: "sc20", text: "Therapeutische Allianz (ES = 0.57) und Wertschätzung (ES = 0.56)", categoryId: "cat1", hint: "Beziehungsmerkmale im mittleren Effektstärkenbereich." },
        { id: "sc21", text: "Kongruenz / Echtheit (ES = 0.49) und Person des Psychotherapeuten (ES = 0.35–0.55)", categoryId: "cat1", hint: "Bezieht sich auf Authentizität und Person der Fachkraft statt Manual." },
        { id: "sc22", text: "Kulturelle Adaptation der Therapie (ES = 0.32)", categoryId: "cat1", hint: "Anpassung an den Lebens- und Kulturkontext der Klient*in." },
        { id: "sc23", text: "Spezifische Techniken (ES = 0.01)", categoryId: "cat2", hint: "Kleinster Wert in der gesamten Tabelle." },
        { id: "sc24", text: "Adhärenz / Manualtreue (ES = 0.04)", categoryId: "cat2", hint: "Wie stark wirkt striktes Befolgen eines Manuals gemäss Metaanalyse?" },
        { id: "sc25", text: "Kompetenz für störungsspezifische Therapie (ES = 0.14)", categoryId: "cat2", hint: "Störungsspezifische Fertigkeit mit kleiner Effektstärke." },
        { id: "sc26", text: "Unterschiede zwischen Treatments / Therapieschulen (ES < 0.20)", categoryId: "cat2", hint: "Stützt das Dodo-Bird Verdict." }
      ]
    },
    {
      id: "sort4",
      title: "Die 4 Grundmotivationen der Existenzanalyse (Längle)",
      categories: [
        { id: "cat1", label: "1. Welt (können)" },
        { id: "cat2", label: "2. Leben (mögen)" },
        { id: "cat3", label: "3. Selbstsein (dürfen)" },
        { id: "cat4", label: "4. Sinn/Werden (sollen)" }
      ],
      cards: [
        { id: "sc27", text: "Raum, Halt und Schutz in der Welt haben, um sein zu können", categoryId: "cat1", hint: "Grundlegendste Basis: Dasein-Können und Sicherheit." },
        { id: "sc28", text: "Schlagwort: «In der Welt sein können»", categoryId: "cat1", hint: "Achte auf das Modalverb «können»." },
        { id: "sc29", text: "Beziehung, Zeit und Nähe fühlen, um den Wert des Lebens zu spüren", categoryId: "cat2", hint: "Emotionale Zuwendung und Lebenswert." },
        { id: "sc30", text: "Schlagwort: «Wertsein-Mögen»", categoryId: "cat2", hint: "Achte auf das Modalverb «mögen»." },
        { id: "sc31", text: "Beachtung, Gerechtigkeit und Wertschätzung pflegen, um authentisch Person zu sein", categoryId: "cat3", hint: "Worum geht es beim eigenen Person-Sein und der Authentizität?" },
        { id: "sc32", text: "Schlagwort: «Sosein-Dürfen»", categoryId: "cat3", hint: "Achte auf das Modalverb «dürfen»." },
        { id: "sc33", text: "Betätigungsfeld, Kontext und Werte in der Zukunft sehen und fruchtbar werden", categoryId: "cat4", hint: "Zukunftsorientierung und eigener Beitrag zur Welt." },
        { id: "sc34", text: "Schlagwort: «Sinn finden»", categoryId: "cat4", hint: "Achte auf die Ausrichtung auf Zukunft und «sollen»." }
      ]
    }
  ],
  matrixItems: [],

  // Paket 4: Abgrenzungs-Duelle & Freitext-Erkennung — 45 Duelle (alle 44 Kernkonzepte abgedeckt)
  duels: [
    {
      id: "d01",
      blockId: "b1",
      prompt: "Personzentrierte Psychotherapie, Gestalttherapie und Psychodrama verfolgen unterschiedliche Störungs- und Therapietheorien, stützen sich aber auf gemeinsame Arbeitsprinzipien und dasselbe Menschenbild. Welcher Begriff beschreibt speziell die gemeinsamen Prinzipien therapeutischer Arbeit?",
      options: ["Paradigmatisch-methodische Homogenität", "Theoretische Heterogenität", "Konzeptuelle Monokultur"],
      correctIndex: 0,
      hint: "Achte darauf, ob nach der Vielfalt der Theorien oder nach den übereinstimmenden Arbeitsprinzipien gefragt ist.",
      comparison: {
        leftTitle: "Paradigmatisch-methodische Homogenität",
        leftPoints: ["Ähnliche Prinzipien therapeutischer Arbeit über alle Ansätze hinweg", "Gemeinsame Berufung auf das humanistische Menschenbild"],
        rightTitle: "Theoretische Heterogenität",
        rightPoints: ["Unterschiedliche Störungstheorien je nach Verfahren", "Unterschiedliche Therapietheorien innerhalb der HPT-Familie"]
      },
      explanation: "In der Definition der Humanistischen Ansätze bezeichnet die theoretische Heterogenität die Vielfalt an Störungs- und Therapietheorien, während die paradigmatisch-methodische Homogenität für die ähnlichen Prinzipien therapeutischer Arbeit steht."
    },
    {
      id: "d02",
      blockId: "b1",
      prompt: "Im Modell der vier Abstraktionsebenen von Beziehung (Höger; Eckert & Kriz) wird zwischen einer allgemeinen therapeutischen Haltung wie Empathie und einer konkreten Intervention wie «Angst vor dem Verlassenwerden ansprechen» unterschieden. Auf welcher Ebene liegt der Fokus der Humanistischen Psychotherapie?",
      options: ["Ebene IV: situations- bzw. störungsspezifische Verhaltensweisen", "Ebene II: übergreifende Merkmale von Beziehungen", "Ebene III: Klassifikationen spezifischer Verhaltensformen"],
      correctIndex: 1,
      hint: "Die Vorlesung betont ausdrücklich Haltung statt konkreter Verhaltensanweisungen.",
      comparison: {
        leftTitle: "Ebene II (HPT-Fokus)",
        leftPoints: ["Übergreifende Merkmale von Beziehungen (z. B. Empathie, Fürsorge)", "Fokus auf die humanistische Haltung statt starrer Anweisungen"],
        rightTitle: "Ebene IV (Kontrast)",
        rightPoints: ["Situations- bzw. störungsspezifische Verhaltensweisen", "Beispiel: Angst vor dem Verlassenwerden ansprechen oder in den Arm nehmen"]
      },
      explanation: "Die HPT legt ihren Schwerpunkt auf Ebene II (übergreifende Beziehungsmerkmale wie Empathie), nicht auf konkrete störungs- oder situationsspezifische Verhaltensanweisungen der Ebene IV."
    },
    {
      id: "d03",
      blockId: "b1",
      prompt: "Eine Therapeutin spürt während einer Sitzung eine starke eigene Ungeduld. Sie reflektiert dieses Gefühl bewusst, prüft, ob es für den Prozess des Klienten hilfreich ist, und teilt eine sorgfältig ausgewählte Rückmeldung authentisch mit. Welche Therapeut*innenvariable zeigt sie hier vorrangig?",
      options: ["Empathie (Verändern durch Verstehen)", "Bedingungslose Wertschätzung (Verändern durch Anerkennen)", "Kongruenz (Verändern durch Begegnen)"],
      correctIndex: 2,
      hint: "Es geht hier um das eigene Erleben der Therapeutin und dessen reflektierte, authentische Mitteilung – nicht um ungefiltertes Aussprechen.",
      comparison: {
        leftTitle: "Kongruenz / Echtheit",
        leftPoints: ["Eigene Erfahrungen in der Beziehung bewusst symbolisieren", "Sorgfältig auswählen, was für den Klientenprozess relevant ist, und authentisch kommunizieren"],
        rightTitle: "Empathie",
        rightPoints: ["Inneren Bezugsrahmen der Klientenperson wahrnehmen, «als ob» man sie wäre", "Die «Als-ob»-Bedingung geht dabei niemals verloren (keine Identifikation)"]
      },
      explanation: "Kongruenz bedeutet, das eigene Erleben bewusst verfügbar zu haben und prozessdienlich-authentisch einzubringen (nicht ungefiltert alles zu sagen). Empathie richtet sich hingegen mit gewahrter «Als-ob»-Grenze auf den inneren Bezugsrahmen des Gegenübers."
    },
    {
      id: "d04",
      blockId: "b2",
      prompt: "Ein Forschungsansatz erklärt Psychotherapiewirkung primär darüber, dass eine Behandlung für die Klientenperson Sinn ergibt und in einer vertrauensvollen Beziehung plausible Erklärungen anbietet, statt auf störungsspezifische Techniken in RCTs zu setzen. Welches Metamodell ist beschrieben?",
      options: ["Kontextuelles Metamodell", "Medizinisches Metamodell", "Atomistisches Störungsmodell"],
      correctIndex: 0,
      hint: "Achte auf das Schlüsselprinzip «Plausibilität und Sinnstiftung» versus «Spezifität».",
      comparison: {
        leftTitle: "Kontextuelles Metamodell",
        leftPoints: ["Basiert auf Plausibilität und Kontextualität (Dinge machen Sinn)", "Fokus auf eine therapeutische Beziehung, die Veränderung bewirkt"],
        rightTitle: "Medizinisches Metamodell",
        rightPoints: ["Basiert auf Spezifität (spezifische Diagnosen, Ätiologien und Therapien)", "Überprüfung in der Regel über randomisiert-kontrollierte Studien (RCTs)"]
      },
      explanation: "Das Kontextuelle Metamodell (Wampold & Imel) setzt auf Plausibilität, Sinnzusammenhang und Beziehung als Wirkfaktor, während das Medizinische Metamodell auf spezifische Diagnosen und spezifische Interventionen fokussiert."
    },
    {
      id: "d05",
      blockId: "b2",
      prompt: "Im Kontextmodell nach Wampold & Imel (2015) führen Vertrauen, Verständnis und Expertise über drei Pfade zu Lebensqualität und Symptomreduktion. Welcher Pfad beschreibt spezifisch die Wirkung einer plausiblen Erklärung für die Beschwerden und die dadurch entstehende Zuversicht auf Besserung?",
      options: ["The care-pathway", "The expectancy-pathway", "The specific-pathway"],
      correctIndex: 1,
      hint: "Welcher englische Begriff verweist auf die Erwartungshaltung durch Erklärung und Behandlung?",
      comparison: {
        leftTitle: "Expectancy-Pathway",
        leftPoints: ["Aufbau von Erwartungen durch plausible Erklärung der Problematik", "Glaube an die Wirksamkeit einer nachvollziehbaren Behandlungsform"],
        rightTitle: "Care-Pathway vs. Specific-Pathway",
        rightPoints: ["Care-Pathway: reale Beziehung, Zugehörigkeit und soziale Verbindung", "Specific-Pathway: Aufgaben/Ziele -> therapeutische Handlungen -> gesunde Handlungen"]
      },
      explanation: "Der Expectancy-Pathway beschreibt die Erzeugung von Veränderungserwartungen durch Erklärung und Behandlung, während der Care-Pathway die reale Beziehung und der Specific-Pathway konkrete Aufgaben und gesunde Handlungen abbildet."
    },
    {
      id: "d06",
      blockId: "b2",
      prompt: "In der Vorlesung wird Psychotherapie am Beispiel eines weinenden Kindes illustriert. Welche Ebene beantwortet die Frage «Was hilft dem Kind?» im Gegensatz zur Frage «Warum weint das Kind?»?",
      options: ["Störungstheorie", "Therapietheorie", "Menschenbild"],
      correctIndex: 1,
      hint: "Unterscheide zwischen der Erklärung des Leidens und der Erklärung des wirksamen Veränderungsprozesses.",
      comparison: {
        leftTitle: "Therapietheorie",
        leftPoints: ["Leitfrage: «Was hilft dem Kind?»", "Erklärt Bedingungen und Mechanismen konstruktiver Veränderung (z. B. Rogers' 6 Bedingungen)"],
        rightTitle: "Störungstheorie",
        rightPoints: ["Leitfrage: «Warum weint das Kind?»", "Erklärt Entstehung von Leid und Symptomen (z. B. Inkongruenzmodell)"]
      },
      explanation: "Aufbauend auf dem Menschenbild erklärt die Störungstheorie die Entstehung von Problemen («Warum weint das Kind?»), während die Therapietheorie begründet, was Veränderung ermöglicht («Was hilft dem Kind?»)."
    },
    {
      id: "d07",
      blockId: "b3",
      prompt: "Vergleiche die beiden Sätze: «Ich sehe eine Blume. Ich fühle Liebe.» versus «Ich bin jemand, der diese Blume sieht. Ich bin jemand, der geliebt wird.» Welches Konzept nach Carl Rogers wird durch den zweiten Satz mit bewusstem Selbstbezug illustriert?",
      options: ["Selbstaktualisierungstendenz (SAT)", "Allgemeine organismische Aktualisierungstendenz (AT)", "Noogene Neurose"],
      correctIndex: 0,
      hint: "Welche Tendenz ist ein spezifischer Teilbereich für den menschlichen Organismus mit Selbstbewusstsein?",
      comparison: {
        leftTitle: "Selbstaktualisierungstendenz (SAT)",
        leftPoints: ["Teil der AT, spezifisch für den menschlichen Organismus", "Beispiel mit Selbstbezug: «Ich bin jemand, der geliebt wird.»"],
        rightTitle: "Organismische Aktualisierungstendenz (AT)",
        rightPoints: ["Gilt für jeden Organismus (z. B. Kartoffel im Keller)", "Beispiel ohne reflektiertes Selbstkonzept: «Ich fühle Liebe.»"]
      },
      explanation: "Die organismische Aktualisierungstendenz (AT) gilt für alle Organismen; die Selbstaktualisierungstendenz (SAT) bildet jenen Teil der AT ab, der den Menschen in Bezug auf sein Selbst («Ich bin jemand, der...») betrifft."
    },
    {
      id: "d08",
      blockId: "b3",
      prompt: "Eine Prüfungsfrage fragt nach dem gesamten Bereich der bewussten Erfahrungen eines Menschen (Empfindungen, Wahrnehmungen, Bedeutungen und Erinnerungen), der seine subjektive Realität bildet. Welcher Fachbegriff ist gemeint – in Abgrenzung zum noch sprachlosen, vorsymbolischen Körpererleben?",
      options: ["The murky zone", "Innerer Bezugsrahmen", "Objektive Befundebene"],
      correctIndex: 1,
      hint: "Achte genau auf den Unterschied zwischen bewusst zugänglicher Erfahrungswelt (Rogers) und noch unklarem, vorsymbolischem Spüren (Gendlin).",
      comparison: {
        leftTitle: "Innerer Bezugsrahmen (Rogers)",
        leftPoints: ["Gesamter Bereich der bewussten Erfahrungen (subjektive Realität)", "Umfasst dem Bewusstsein zugängliche Empfindungen, Wahrnehmungen, Bedeutungen und Erinnerungen"],
        rightTitle: "«The murky zone» (Focusing / Gendlin)",
        rightPoints: ["Noch unklare, sprachlose Körperempfindungen", "Liegt auf einer vorsymbolischen Erfahrungsebene vor der Versprachlichung"]
      },
      explanation: "Der innere Bezugsrahmen («internal frame of reference») umfasst gemäss Rogers ausschliesslich die bewusste subjektive Realität; «the murky zone» beschreibt hingegen beim Focusing das noch unklare, vorsymbolische Erleben."
    },
    {
      id: "d09",
      blockId: "b3",
      prompt: "Ein Klient beschreibt seine Krise in perfekt formulierten, theoretisch abgehobenen Sätzen, ohne dabei irgendeinen emotionalen oder körperlichen Bezug zu spüren. Welches Ungleichgewicht aus dem Inkongruenzmodell liegt hier vor?",
      options: ["Steckenbleiben im Impliziten/Erahnten (wie bei Flashbacks)", "Steckenbleiben im Expliziten/Symbolisierten (wie bei Intellektualisierung)", "Vollständige Überlappung von Selbstkonzept und Erfahrung"],
      correctIndex: 1,
      hint: "Unterscheide zwischen rein körperlichen Affekten ohne Worte und abgehobenen Sprechblasen ohne spürbares Erleben.",
      comparison: {
        leftTitle: "Nur Explizites / Symbolisiertes",
        leftPoints: ["Abgehobene Sprechblasen und vorgestanzte Phrasen (Intellektualisierung)", "Entkoppelt vom körperlich-organismischen Erlebensstrom"],
        rightTitle: "Nur Implizites / Erahntes",
        rightPoints: ["Reine körperliche Affekte ohne sprachliche Einordnung (z. B. Flashbacks)", "Unverstandenes Erleben drängt ohne Symbolisierung als Symptom hervor"]
      },
      explanation: "Im Inkongruenzmodell erzeugen beide Extreme Spannungen: reine körperliche Affekte ohne Sprache (Flashbacks) ebenso wie abgehobene Sprechblasen ohne Erlebensbezug (Intellektualisierung)."
    },
    {
      id: "d10",
      blockId: "b3",
      prompt: "Während eine Perspektive das menschliche Erleben in isolierte Einzelelemente und einzelne Symptome zerlegt, betrachtet die Gegenposition Wahrnehmungs-, Erfahrungs- und Handlungsmuster nur im Gesamtkontext des Individuums als sinnhaft. Wie heisst das Gegenkonzept zum ganzheitlichen Holismus?",
      options: ["Atomismus / Reduktionismus", "Phänomenologie", "Dialogphilosophie"],
      correctIndex: 0,
      hint: "Welcher Begriff steht für die Zerlegung in isolierte Einzelteile?",
      comparison: {
        leftTitle: "Holismus / Gestaltpsychologie",
        leftPoints: ["«Das Ganze ist etwas anderes als die Summe der Teile» (Ehrenfels, 1890)", "Kontextabhängigkeit von Wahrnehmung, Erleben und Handeln (z. B. Melodie, optische Täuschungen)"],
        rightTitle: "Atomismus / Reduktionismus",
        rightPoints: ["Isolierte Analyse einzelner Elemente oder abgetrennter Symptome", "Verliert Sinnhaftigkeit und innere Zusammenhänge aus dem Blick"]
      },
      explanation: "Dem Holismus der Gestaltpsychologie und HPT steht der Atomismus bzw. Reduktionismus gegenüber, der durch die isolierte Betrachtung von Einzelelementen den Sinnzusammenhang verfehlt."
    },
    {
      id: "d11",
      blockId: "b4",
      prompt: "Innerhalb der frühen Gestalttherapie entwickelten sich zwei unterschiedliche Arbeitsstile: Einer arbeitete deutlich konfrontativer und direktiver, der andere stärker empathisch und auf Beziehung fokussiert. Welcher Stil geht auf Laura (Lore) Perls zurück?",
      options: ["Westküsten-Stil", "Ostküsten-Stil", "Berliner Stil"],
      correctIndex: 1,
      hint: "Ordne Fritz Perls und Laura Perls jeweils der US-Westküste oder US-Ostküste zu.",
      comparison: {
        leftTitle: "Ostküsten-Stil (Laura Perls)",
        leftPoints: ["Empathische Grundhaltung", "Stärker auf die therapeutische Beziehung fokussiert"],
        rightTitle: "Westküsten-Stil (Fritz Perls)",
        rightPoints: ["Direktiver Arbeitsstil", "Deutlich konfrontativer in der Arbeit mit Klient*innen"]
      },
      explanation: "Laura (Lore) Perls vertrat den empathischen, beziehungsfokussierten Ostküsten-Stil, während Fritz Perls den direktiv-konfrontativen Westküsten-Stil prägte."
    },
    {
      id: "d12",
      blockId: "b4",
      prompt: "Ein Angebot nutzt gezielte Bewegungs- und Haltungsübungen wie die Feldenkrais-Methode oder Alexandertechnik, verzichtet jedoch bewusst auf einen psychotherapeutischen Fokus und Kontext. Wie grenzt die Vorlesung solche Verfahren von der Körperpsychotherapie ab?",
      options: ["Sie gelten als reine Körpertherapie ohne psychotherapeutischen Fokus", "Sie bilden die Kerngruppe der humanistischen Vegetotherapie", "Sie sind Unterformen der Bioenergetik nach Alexander Lowen"],
      correctIndex: 0,
      hint: "Fehlt der psychotherapeutische Kontext, fehlt ein entscheidendes Wort im Begriff.",
      comparison: {
        leftTitle: "Körperpsychotherapie",
        leftPoints: ["Verbindet Körper, Emotionen und Kognitionen im psychotherapeutischen Kontext", "Begründer Wilhelm Reich; Nachfolger u. a. Lowen (Bioenergetik), Boyesen (Biodynamik), Boadella (Biosynthese)"],
        rightTitle: "Reine Körpertherapie",
        rightPoints: ["Körperlicher Zugang und Bewegungsansätze ohne psychotherapeutischen Fokus/Kontext", "Beispiele laut Folie: Alexandertechnik, Feldenkrais-Methode"]
      },
      explanation: "Verfahren wie Alexandertechnik und Feldenkrais sind reine Körpertherapien ohne psychotherapeutischen Kontext und ausdrücklich von der Körperpsychotherapie (Reich, Lowen, Boyesen, Boadella u. a.) abzugrenzen."
    },
    {
      id: "d13",
      blockId: "b4",
      prompt: "Ein Klient mit starker Erwartungsangst vor dem Erröten in Vorträgen wird im Rahmen der Logotherapie eingeladen, sich mit Humor gezielt vorzunehmen, so intensiv und sichtbar wie möglich zu erröten. Welche Methode der Existenzanalyse kommt hier zum Einsatz?",
      options: ["Dereflexion", "Paradoxe Intention", "Sokratischer Dialog"],
      correctIndex: 1,
      hint: "Unterscheide gezielt zwischen dem Ignorieren bei Hyperreflexion und dem Herbeiwünschen bei Erwartungsangst.",
      comparison: {
        leftTitle: "Paradoxe Intention",
        leftPoints: ["Indikation: Erwartungsangst, die genau das befürchtete Symptom hervorbringt", "Vorgehen: Sich die befürchteten Symptome bewusst herbeiwünschen"],
        rightTitle: "Dereflexion",
        rightPoints: ["Indikation: Hyperreflexion (z. B. hypochondrische Ängste)", "Vorgehen: Aufmerksamkeit weg vom Symptom lenken / Symptome ignorieren"]
      },
      explanation: "Die Paradoxe Intention setzt bei Erwartungsangst an (befürchtete Symptome herbeiwünschen), während die Dereflexion bei Hyperreflexion (z. B. hypochondrische Ängste) die übermässige Selbstbeobachtung abbaut."
    },
    {
      id: "d14",
      blockId: "b4",
      prompt: "In einer EFT-Sitzung reagiert eine Klientin auf eine tiefe Kränkung durch ihren Partner reflexartig mit lautem Ärger und schneidender Wut, sodass ihr eigentlicher Schmerz zunächst unsichtbar bleibt. Wie klassifiziert die Emotionsfokussierte Psychotherapie diesen verdeckenden Ärger?",
      options: ["Primäre adaptive Emotion", "Sekundäre Emotion", "Felt Shift"],
      correctIndex: 1,
      hint: "Welche Emotionsklasse legt sich schützend über eine ursprünglichere Emotion wie Verletzung oder Angst?",
      comparison: {
        leftTitle: "Sekundäre Emotionen",
        leftPoints: ["Verdecken zugrundeliegende primäre Emotionen", "Beispiele: Ärger statt Angst oder Wut statt Verletzung"],
        rightTitle: "Primäre Emotionen",
        rightPoints: ["Schnelle, automatische unmittelbare Reaktionen auf eine Situation", "Können adaptiv sein (z. B. Wut bei Bedrohung -> Selbstverteidigung)"]
      },
      explanation: "In der EFT nach Leslie Greenberg verdecken sekundäre Emotionen (wie Ärger statt Angst oder Wut statt Verletzung) die darunterliegenden primären Emotionen, welche therapeutisch aktiviert und zugänglich gemacht werden."
    },
    {
      id: "d15",
      blockId: "b1",
      prompt: "In den fünf Postulaten des humanistischen Menschenbildes nach James Bugental wird betont, dass ein Mensch trotz schwieriger äusserer und biografischer Umstände grundsätzlich Wahl- und Entscheidungsfreiheit behält. Welches der fünf Postulate ist beschrieben?",
      options: ["Holistisch", "Selbstreflexiv", "Selbstbestimmt"],
      correctIndex: 2,
      hint: "Unterscheide zwischen Ganzheitlichkeit, sprachlicher Selbstreflexion und Entscheidungsfreiheit.",
      comparison: {
        leftTitle: "Selbstbestimmt (Postulat 4)",
        leftPoints: ["Entscheidungsfreiheit trotz und angesichts aller Umstände", "Mensch bleibt aktiv Handelnder statt blosses Opfer von Bedingungen"],
        rightTitle: "Selbstreflexiv vs. Sinnorientiert",
        rightPoints: ["Selbstreflexiv (3): lebt reflexiv bewusst und erschliesst Welt sprachlich", "Sinnorientiert (5): Streben nach sinnvollem, kongruentem und kohärentem Erleben"]
      },
      explanation: "Bugentals 5 Postulate lauten: (1) holistisch, (2) sozial, (3) selbstreflexiv, (4) selbstbestimmt (Entscheidungsfreiheit trotz aller Umstände) und (5) sinnorientiert."
    },
    {
      id: "d16",
      blockId: "b1",
      prompt: "Wie grenzt sich das humanistische Verständnis psychischer Krisen im Schulenvergleich vom kognitiv-behavioralen und tiefenpsychologischen Verständnis ab?",
      options: ["Im Zentrum stehen falsch gelernte Denk- und Verhaltensmuster", "Im Zentrum steht ein sich aufdrängender unbewusster Triebkonflikt", "Im Zentrum stehen Selbstentfremdung und blockierte Potenzialentfaltung"],
      correctIndex: 2,
      hint: "Prüfe, welche der vier Störungsperspektiven (biologisch, kognitiv-behavioral, tiefenpsychologisch, humanistisch) den Verlust des Selbstkontakts fokussiert.",
      comparison: {
        leftTitle: "Humanistisches Krisenverständnis",
        leftPoints: ["Selbstentfremdung und blockierte Potenzialentfaltung stehen im Zentrum", "Krise als Signal gestörter Kongruenz und Entfremdung vom organismischen Erleben"],
        rightTitle: "Andere Therapieschulen",
        rightPoints: ["Kognitiv-behavioral: falsch gelernte Denk- und Verhaltensmuster", "Tiefenpsychologisch: unbewusster Konflikt; Biologisch: chemisches Ungleichgewicht"]
      },
      explanation: "Während biologische, kognitiv-behaviorale und tiefenpsychologische Modelle jeweils Gehirnchemie, Lernmuster oder unbewusste Konflikte fokussieren, versteht die HPT psychische Krisen primär als Selbstentfremdung und blockierte Potenzialentfaltung."
    },
    {
      id: "d17",
      blockId: "b1",
      prompt: "Eine Therapeutin verzichtet bewusst auf eine führend-anleitende Expertenrolle, orientiert sich am unmittelbaren Erleben im Hier und Jetzt und begegnet dem Gegenüber als einzigartigem Individuum statt als Diagnosekategorie. Welches Kernprinzip prägt diese Arbeitsweise?",
      options: ["Manualisierte störungsspezifische Anleitung", "Objektivierende Diagnostikorientierung", "Humanistisch-psychotherapeutische Haltung"],
      correctIndex: 2,
      hint: "Erinnere dich an die fünf Kernmerkmale der humanistischen Haltung (Beziehung, Begleiten, Echtheit, Individuum, Hier und Jetzt).",
      comparison: {
        leftTitle: "Humanistische Haltung",
        leftPoints: ["Begleitend statt führend-leitend (nicht-direktiv), Erleben im Hier und Jetzt", "Beziehung als Haupt-Wirkfaktor; Individuum in seiner Gesamtheit statt Diagnose"],
        rightTitle: "Direktiv-diagnostischer Ansatz",
        rightPoints: ["Führend-anleitende Steuerung anhand störungsspezifischer Manuale", "Kategoriale Diagnose bestimmt standardisierte Technikauswahl"]
      },
      explanation: "Die humanistisch-psychotherapeutische Haltung ruht auf fünf Kernmerkmalen: Beziehung als zentraler Wirkfaktor, begleitende Nicht-Direktivität, Echtheit/Kongruenz, Blick auf das gesamte Individuum und Erleben im Hier und Jetzt."
    },
    {
      id: "d18",
      blockId: "b1",
      prompt: "Eine Therapeutin empfindet aufrichtige Wertschätzung und tiefes empathisches Verstehen für ihren Klienten, doch der Klient spürt davon in der Sitzung überhaupt nichts. Welche der 6 notwendigen und hinreichenden Bedingungen nach Carl Rogers (1957) ist hier NICHT erfüllt?",
      options: ["Bedingung 1: Psychologischer Kontakt", "Bedingung 2: Inkongruenz des Klienten", "Bedingung 6: Wahrnehmung von Wertschätzung und Empathie durch den Klienten"],
      correctIndex: 2,
      hint: "Nach Rogers reicht es nicht, dass die Therapeut*in Wertschätzung und Empathie empfindet — was muss auf Klientenseite ankommen?",
      comparison: {
        leftTitle: "Bedingung 6 (Rogers, 1957)",
        leftPoints: ["Klient nimmt Wertschätzung (4) und Empathie (5) wenigstens in geringem Ausmass wahr", "Entscheidend ist, wie die Klientenperson das Beziehungsangebot tatsächlich erfährt"],
        rightTitle: "Bedingungen 3–5 (Therapeut*innenvariablen)",
        rightPoints: ["Kongruenz (3), bedingungsfreie Wertschätzung (4) und Empathie (5) der Therapeut*in", "Bleiben wirkungslos, wenn sie beim Klienten nicht ankommen (Bedingung 6)"]
      },
      explanation: "Rogers' 6. Bedingung verlangt ausdrücklich, dass der Klient die Wertschätzung und Empathie der Therapeutin mindestens in geringem Ausmass wahrnimmt — erst dadurch wird das Beziehungsangebot wirksam."
    },
    {
      id: "d19",
      blockId: "b1",
      prompt: "Statt ihr empathisches Verstehen nur still für sich zu behalten oder unbewusste Motive zu deuten, bringt die Therapeutin das erfasste emotionale Erleben des Klienten behutsam verbal, paraverbal und nonverbal zum Ausdruck, damit dieser sein Erleben vertiefen kann.",
      options: ["Verbalisierung emotionaler Erlebnisinhalte (VEE)", "Psychoanalytische Deutung", "Kognitive Disputation"],
      correctIndex: 0,
      hint: "Wie heisst die zentrale kommunikative Umsetzung von Empathie in der HPT?",
      comparison: {
        leftTitle: "Verbalisierung emotionaler Erlebnisinhalte (VEE)",
        leftPoints: ["Macht empathisches Verstehen verbal, paraverbal oder nonverbal für Klient*in spürbar", "Hilft der Klientenperson, sich verstanden zu fühlen und ihr Erleben zu vertiefen"],
        rightTitle: "Deutung / Disputation",
        rightPoints: ["Deutung legt Bedeutungen von aussen (aus fremdem Bezugsrahmen) nahe", "Disputation hinterfragt logisch-kognitiv statt im emotionalen Erleben mitzugehen"]
      },
      explanation: "Empathie bleibt in der HPT kein rein innerer Vorgang: Durch die Verbalisierung emotionaler Erlebnisinhalte (VEE) wird das Verstehen kommuniziert, sodass der Klient sich verstanden fühlt und sein Erleben vertiefen kann."
    },
    {
      id: "d20",
      blockId: "b1",
      prompt: "In welcher Phase des humanistischen Therapieprozesses stehen nicht nur die Entwicklung der Klient*in und die Arbeit an Emotionen wie Wut, Trauer oder Enttäuschung im Vordergrund, sondern ganz zentral auch der eigene Prozess der Therapeut*in (wie sie sich in der Beziehung fühlt)?",
      options: ["Anfangsphase", "Abschlussphase", "Mittelphase"],
      correctIndex: 2,
      hint: "Unterscheide zwischen erstem Vertrauens-/Auftragsaufbau und der längerfristigen gemeinsamen Beziehungs- und Emotionsarbeit.",
      comparison: {
        leftTitle: "Mittelphase (Sitzungen bis Jahre)",
        leftPoints: ["Fokus auf Beziehung, Entwicklung der Klient*in und Arbeit mit Erleben/Emotionen", "Eigener Prozess der Therapeut*in in der Beziehung ist ausdrücklich zentral"],
        rightTitle: "Anfangsphase (30 Sek. bis Wochen)",
        rightPoints: ["Vertrauen und Beziehung aufbauen, Setting und Auftrag klären", "Gemeinsame Klärung von Zielen und Zusammenarbeit"]
      },
      explanation: "Während die Anfangsphase Vertrauensaufbau, Setting und Auftrag klärt, bilden in der Mittelphase die therapeutische Beziehung, intensive Emotionsarbeit und auch das eigene Beziehungserleben der Therapeut*in den Kern."
    },
    {
      id: "d21",
      blockId: "b1",
      prompt: "Wie wird das Therapieende in der Humanistischen Psychotherapie verstanden — insbesondere hinsichtlich der Frage, wer es bestimmt und was es für die Persönlichkeitsentwicklung bedeutet?",
      options: ["Die Klientenperson bestimmt das Ende meist selbst; die Persönlichkeitsentwicklung ist damit nicht abgeschlossen", "Die Therapeutin legt das Ende anhand der erreichten Manual-Sitzungszahl verbindlich fest", "Ein Therapieende ist erst sinnvoll, wenn die Persönlichkeitsentwicklung vollständig abgeschlossen ist"],
      correctIndex: 0,
      hint: "Denke an Autonomie, Rückschau auf den Prozess und den lebenslangen Charakter von Entwicklung.",
      comparison: {
        leftTitle: "Therapieende in der HPT",
        leftPoints: ["Wird in der Regel von der Klientenperson bestimmt (ggf. Ansprechen durch Therapeut*in)", "Rückschau auf Prozess; Persönlichkeitsentwicklung ist mit dem Ende nicht abgeschlossen"],
        rightTitle: "Fehlannahmen zum Therapieende",
        rightPoints: ["Starre Beendigung allein durch Therapeut*in widerspricht der Nicht-Direktivität", "Entwicklung endet nicht mit der letzten Sitzung; spätere Wiederaufnahme ist möglich"]
      },
      explanation: "In der HPT bestimmt in der Regel die Klientenperson das Therapieende (ggf. nach Ansprechen durch die Therapeut*in); das Ende würdigt Entwicklung und Rückschau, schliesst die Persönlichkeitsentwicklung aber nicht ab."
    },
    {
      id: "d22",
      blockId: "b2",
      prompt: "Ab den 1950er- und 1960er-Jahren etablierte sich eine psychotherapeutische Richtung, die sich gegen den engen Pathologie-Fokus der Psychoanalyse und gegen die mechanistische Reparatur-Idee des Behaviorismus wandte und Kreativität, Ressourcen sowie Salutogenese betonte.",
      options: ["1. Kraft: Psychoanalyse / Tiefenpsychologie", "4. Kraft: Systemische Therapie", "3. Kraft: Humanistische Psychologie"],
      correctIndex: 2,
      hint: "Ordne die vier Kräfte der Psychotherapie zeitlich und thematisch richtig ein.",
      comparison: {
        leftTitle: "3. Kraft: Humanistische Psychologie (1950–60er)",
        leftPoints: ["Fokus auf das Kreative/Gesunde, Komplexität, Ressourcen und Salutogenese", "Versteht sich als Ergänzung, nicht per se gegen bisherige Richtungen"],
        rightTitle: "1., 2. und 4. Kraft",
        rightPoints: ["1. Kraft (ab 1900): Psychoanalyse; 2. Kraft (1920–50er): Behaviorismus", "4. Kraft (1970–80er): Systemische Therapie mit Fokus aufs System statt Individuum"]
      },
      explanation: "Die Humanistische Psychologie gilt als «Dritte Kraft» (1950–60er) neben Psychoanalyse (1. Kraft), Behaviorismus (2. Kraft) und der späteren Systemischen Therapie (4. Kraft, 1970–80er)."
    },
    {
      id: "d23",
      blockId: "b2",
      prompt: "In welchem Jahrzehnt prägten laut Helle (2014) die Human-Potential-Bewegung, die Hippie-Kultur, Protest- und Befreiungsbewegungen sowie Zentren für Encounter-, Beziehungs- und Sensitivity-Training die US-amerikanische Gesellschaft?",
      options: ["1960er-Jahre", "1930er-Jahre", "1940er-/1950er-Jahre"],
      correctIndex: 0,
      hint: "Trenne New Deal (1930er), Nachkriegsangst & Psychoanalyse-Boom (1940/50er), Human Potential (1960er) und Reagan-Konservatismus (1980er).",
      comparison: {
        leftTitle: "1960er-Jahre (USA)",
        leftPoints: ["Human-Potential-Bewegung, Hippie-Kultur, Protest- und Befreiungsbewegungen", "Zentren für Encounter-, Beziehungs- und Sensitivity-Training"],
        rightTitle: "1930er vs. 1940/50er vs. 1980er",
        rightPoints: ["1930er: Great Depression & New Deal; 1940/50er: 2. WK, Angst, Psychoanalyse-Mode", "1980er: zunehmend konservative Strömungen unter Ronald Reagan"]
      },
      explanation: "Helle (2014) ordnet die Human-Potential-Bewegung sowie Encounter- und Sensitivity-Zentren den 1960er-Jahren zu, während die 1940/50er vom Psychoanalyse-Boom und die 1980er von konservativen Gegenströmungen geprägt waren."
    },
    {
      id: "d24",
      blockId: "b2",
      prompt: "1963 wurde in den USA die Association for Humanistic Psychology (AHP) gegründet. Welche Personen zählen zu den wichtigsten Gründungsmitgliedern — und wer gehört ausdrücklich NICHT dazu?",
      options: ["Sigmund Freud, Carl Gustav Jung und Alfred Adler (nicht Carl Rogers)", "B. F. Skinner, John B. Watson und Albert Bandura (nicht Abraham Maslow)", "Charlotte Bühler, Abraham Maslow und Carl Rogers (nicht Sigmund Freud)"],
      correctIndex: 2,
      hint: "Welche drei Leitfiguren (plus u. a. Allport, Bugental, May, Satir) begründeten die AHP 1963?",
      comparison: {
        leftTitle: "AHP-Gründung (1963)",
        leftPoints: ["Zentrale Gründer*innen: Charlotte Bühler, Abraham Maslow, Carl Rogers (u. a. Allport, Bugental, May, Satir)", "APA-Abteilung sollte anti-wissenschaftlichen Hippie-Strömungen entgegenwirken"],
        rightTitle: "Berufspolitische Bedeutung (Rogers)",
        rightPoints: ["Sigmund Freud starb bereits 1939 und steht für die 1. Kraft (Psychoanalyse)", "Rogers wirkte emanzipatorisch für Psycholog*innen neben der medizinischen Dominanz"]
      },
      explanation: "Die AHP (1963) wurde u. a. von Charlotte Bühler, Abraham Maslow, Carl Rogers, Gordon Allport, James Bugental, Rollo May und Virginia Satir gegründet — Sigmund Freud gehörte ausdrücklich nicht dazu."
    },
    {
      id: "d25",
      blockId: "b2",
      prompt: "Carl Rogers erhielt hohe APA-Auszeichnungen als empirisch-methodisch führender Forscher. Was bezeichnete er selbst dennoch als die grösste Provokation seines Ansatzes für andere Therapieschulen?",
      options: ["Den Verzicht auf die Macht des Therapeuten", "Ein absolutes Verbot jeglicher psychologischer Diagnostik", "Die Ablehnung empirischer Psychotherapieforschung"],
      correctIndex: 0,
      hint: "Achte auf die Prüfungsfalle: Rogers war keineswegs forschungsfeindlich und nicht per se gegen Diagnostik.",
      comparison: {
        leftTitle: "Rogers' Wissenschaftsverständnis & Machtverzicht",
        leftPoints: ["«Erfahrung ist für mich die höchste Autorität» – Prozessfokus und adäquate Innensicht-Methoden", "Grösste Provokation für andere Schulen: «Verzicht auf die Macht des Therapeuten»"],
        rightTitle: "Typische Fehlannahmen über Rogers",
        rightPoints: ["Er war kein Gegner empirischer Forschung, sondern ein Vierteljahrhundert führender Forscher", "Er kritisierte objektivierende Diagnostik, war aber nicht per se gegen Diagnostik"]
      },
      explanation: "Carl Rogers war ein führender empirischer Prozessforscher (APA-Preise), der Diagnostik kritisch-differenziert sah und den «Verzicht auf die Macht des Therapeuten» als grösste Provokation für andere Schulen bezeichnete."
    },
    {
      id: "d26",
      blockId: "b2",
      prompt: "Warum führte Reinhard Tausch den Ansatz von Carl Rogers ab den 1960er-Jahren in Deutschland unter dem Namen «Gesprächspsychotherapie» ein — und wie ist der rechtliche Status der HPT in Deutschland seit 1999?",
      options: ["Weil der Begriff «Person» im Deutschen verboten war; seit 1999 ist die HPT das führende Richtlinienverfahren in Deutschland", "Wegen Gerichtsdrohungen von Ärzt*innen gegen «Psychotherapie»-Begriffe; seit 1999 schliesst das deutsche Psychotherapeutengesetz die HPT aus", "Auf Wunsch der Berliner Gestaltpsycholog*innen; seit 1999 sind alle HPT-Verfahren in Deutschland kassenanerkannt"],
      correctIndex: 1,
      hint: "Erinnere dich an Hamburg (Reinhard Tausch), die GwG-Gründung (1970) und die Anerkennung im deutschen Psychotherapeutengesetz.",
      comparison: {
        leftTitle: "Geschichte im deutschsprachigen Raum",
        leftPoints: ["Reinhard Tausch wählte wegen ärztlicher Gerichtsdrohungen den Namen «Gesprächspsychotherapie»", "Seit 1999 schliesst das deutsche Psychotherapeutengesetz die HPT aus (anerkannt: Psychodynamisch, VT, ab 2018 Systemisch)"],
        rightTitle: "Frühe Berliner Wurzeln (1920er–40er)",
        rightPoints: ["1920er: Berliner Schule der Gestaltpsychologie (Wertheimer, Köhler, Koffka, Lewin u. a.)", "1930/40er: Nationalsozialismus vertrieb jüdische Forschende (u. a. Perls, Bühler, Goldstein) in die USA"]
      },
      explanation: "Reinhard Tausch prägte wegen ärztlicher Gerichtsdrohungen den Namen «Gesprächspsychotherapie» (1970 GwG); seit 1999 ist die HPT im deutschen Psychotherapeutengesetz ausgeschlossen (im Gegensatz zu Psychodynamisch, VT und seit 2018 Systemisch)."
    },
    {
      id: "d27",
      blockId: "b2",
      prompt: "Metaanalysen belegen für Psychotherapie starke durchschnittliche Effekte (d = 0.75–0.85, NNT = 3), während neuere Übersichten (Strauss, 2019; Cuijpers et al., 2021) zugleich auf Non-Response, begrenzte Remissionsraten und ca. 5 % Verschlechterungen hinweisen. Was empfehlen Hardy et al. (2019) gegen negative Therapieerfahrungen?",
      options: ["Strengere Manualtreue ohne Mitsprache der Klient*innen", "Abwarten auf Spontanremission auf Wartelisten", "Information, Wahlmöglichkeiten, Partizipation und explizite Therapieverträge"],
      correctIndex: 2,
      hint: "Welche Massnahmen stärken Transparenz und Selbstbestimmung zur Vermeidung von Schäden?",
      comparison: {
        leftTitle: "Schutz vor negativen Erfahrungen (Hardy et al., 2019)",
        leftPoints: ["Umfassende Information, echte Wahlmöglichkeiten und aktive Partizipation", "Explizite Verträge und klare Vereinbarungen im Therapieprozess"],
        rightTitle: "Empirische Wirksamkeit & Grenzen",
        rightPoints: ["Wampold & Imel: d = 0.75–0.85, NNT = 3; Cuijpers: 41 % Ansprechrate, 5 % Verschlechterung (vs. 12–13 % WL)", "Spontanremission auf Wartelisten: 8–18 % bei Depression (12 Wo.), nur 4 % bei Zwang (11 Wo.)"]
      },
      explanation: "Psychotherapie wirkt im Mittel stark (d = 0.75–0.85), hat aber reale Grenzen (Non-Response, ~5 % Verschlechterung). Hardy et al. (2019) empfehlen dagegen Information, Wahlmöglichkeiten, Partizipation und explizite Verträge."
    },
    {
      id: "d28",
      blockId: "b2",
      prompt: "Trotz grundlegend verschiedener Menschenbilder, Störungstheorien und Methoden erzielen unterschiedliche Psychotherapieschulen in grossen Vergleichsstudien annähernd gleich gute Ergebnisse («Everybody has won and all must have prizes»). Welcher Fachbegriff fasst diesen Befund zusammen?",
      options: ["Dodo-Bird Verdict", "Therapeutic Allegiance", "Spontanremission"],
      correctIndex: 0,
      hint: "Welcher aus «Alice im Wunderland» entlehnte Begriff steht bei Luborsky et al. (2002) und Wampold & Imel (2015) für die Äquivalenz der Verfahren?",
      comparison: {
        leftTitle: "Dodo-Bird Verdict",
        leftPoints: ["Verschiedene Psychotherapieschulen erreichen vergleichbare Behandlungsergebnisse", "Zitat: «Everybody has won and all must have prizes» (Luborsky et al., 2002)"],
        rightTitle: "Therapeutic Allegiance",
        rightPoints: ["Verbundenheit/Überzeugung der Forschenden gegenüber «ihrem» Therapieverfahren", "Kann kleine beobachtete Unterschiede zwischen Schulen in Studien verzerren"]
      },
      explanation: "Das Dodo-Bird Verdict fasst zusammen, dass verschiedene Psychotherapieschulen trotz unterschiedlicher Theorien vergleichbare Ergebnisse erzielen, während «therapeutic allegiance» die Forschernähe zu einem Verfahren beschreibt."
    },
    {
      id: "d29",
      blockId: "b2",
      prompt: "In der ZHAW-Praxisstudie ambulante Psychotherapie Schweiz (PAP-S, 81 Therapeut*innen, verblindete Rater) zeigten sich nur 4.2–27.8 % spezifisch schulorientierte Interventionen. Welche Faktoren sagten den Therapieerfolg tatsächlich voraus — und welche machten KEINEN Unterschied?",
      options: ["Prädiktoren: strikte Manualtreue und ICD-10-Diagnose; kein Unterschied durch Beziehungsqualität", "Prädiktoren: höherer Leidensdruck und Qualität der therapeutischen Beziehung; kein Unterschied durch Manualtreue, Berufserfahrung, Sitzungszahl oder ICD-10-Diagnose", "Prädiktoren: lange Berufserfahrung und hohe Sitzungszahl; kein Unterschied durch Leidensdruck"],
      correctIndex: 1,
      hint: "Vergleiche den Anteil allgemeiner Interventionen (50–73 %) mit dem fehlenden Effekt von Konzepttreue und Berufserfahrung.",
      comparison: {
        leftTitle: "PAP-S Prädiktoren (ZHAW)",
        leftPoints: ["Höherer anfänglicher Leidensdruck und Qualität der therapeutischen Beziehung", "50–73 % der Interventionen waren unspezifisch/allgemein, 18–27 % aus anderen Schulen"],
        rightTitle: "Kein signifikanter Unterschied in PAP-S",
        rightPoints: ["Konzept- und Manualtreue sowie ICD-10-Diagnose", "Berufserfahrung und blosse Sitzungszahl"]
      },
      explanation: "Die PAP-S Studie (von Wyl et al., 2016; Tschuschke et al., 2014) zeigte, dass höherer Leidensdruck und Beziehungsqualität das Outcome vorhersagen, während Manualtreue, Berufserfahrung, Sitzungszahl und ICD-10-Diagnose keinen Unterschied machten."
    },
    {
      id: "d30",
      blockId: "b2",
      prompt: "Vergleiche die metaanalytischen Effektstärken (Cohen's d) von Wirkfaktoren in der Psychotherapie: Welche Gruppe erreicht mittlere bis hohe Effekte wie d = 0.72 (Zielkonsens), d = 0.63 (Empathie) und d = 0.57 (Allianz), im Gegensatz zu d = 0.04 (Adhärenz) und d = 0.01 (spezifische Techniken)?",
      options: ["Spezifische schulorientierte Wirkfaktoren", "Wartelisten-Spontaneffekte", "Kontextuelle (allgemeine) Wirkfaktoren"],
      correctIndex: 2,
      hint: "Ordne Zielkonsens, Empathie, Allianz, Wertschätzung und Kongruenz den kontextuellen versus spezifischen Faktoren zu.",
      comparison: {
        leftTitle: "Kontextuelle Wirkfaktoren",
        leftPoints: ["Zielkonsens/Zusammenarbeit (d = 0.72), Empathie (0.63), Allianz (0.57)", "Wertschätzung (0.56), Kongruenz (0.49), Therapeut*in-Person (0.35–0.55)"],
        rightTitle: "Spezifische Wirkfaktoren",
        rightPoints: ["Unterschiede zwischen Treatments (<0.20), störungsspezifische Kompetenz (0.14)", "Adhärenz (0.04) und spezifische Techniken (0.01)"]
      },
      explanation: "Empirisch zeigen kontextuelle Beziehungs- und Kooperationsfaktoren mittlere bis hohe Effektstärken (d = 0.49–0.72), während spezifische Techniken (0.01) und Manual-Adhärenz (0.04) verschwindend geringe Effekte aufweisen."
    },
    {
      id: "d31",
      blockId: "b2",
      prompt: "Laut den Metaanalysen von Elliott et al. («The facts are friendly») sind Personzentrierte und Experienzielle Psychotherapien ähnlich effektiv wie andere Verfahren (d = 0.81 vs. unbehandelt, d = 0.93 Prä-Post, stabil bei d = 0.88 nach 12 Monaten). Wie erklären die Autor*innen leichte KVT-Vorteile bei Angststörungen in manchen Studien?",
      options: ["Möglicherweise durch «therapeutic allegiance» oder höhere Strukturierung — grosse Studien wie Stiles et al. (2008) finden keinen Unterschied", "Durch die prinzipielle Unwirksamkeit humanistischer Verfahren bei Angststörungen", "Durch eine signifikant höhere Abbruchrate in der Personzentrierten Psychotherapie"],
      correctIndex: 0,
      hint: "Achte auf den englischen Fachbegriff für die Forschernähe zu einem bestimmten Verfahren.",
      comparison: {
        leftTitle: "Wirksamkeit HPT (Elliott et al.)",
        leftPoints: ["Gegenüber unbehandelten Gruppen d = 0.81; Prä-Post d = 0.93; nach 12 Monaten d = 0.88", "Grosse Studien (Stiles et al., 2008) finden keinen Wirksamkeitsunterschied zwischen Schulen"],
        rightTitle: "Erklärung leichter KVT-Vorteile bei Angst",
        rightPoints: ["Mögliche Rolle von «therapeutic allegiance» (Forschernähe) oder stärkerer Strukturierung", "Kein Beleg für eine grundsätzliche Unterlegenheit von PCE-Verfahren"]
      },
      explanation: "Elliott et al. zeigen hohe, stabile Effekte von PCE-Therapien (d = 0.81 bis 0.93); vereinzelt gefundene kleine KVT-Vorteile bei Angststörungen lassen sich u. a. durch «therapeutic allegiance» oder Strukturierung erklären."
    },
    {
      id: "d32",
      blockId: "b3",
      prompt: "Eine Studierende behauptet: «Weil die Humanistische Psychotherapie nicht-direktiv ist, dürfen Therapeut*innen weder Zielvereinbarungen treffen noch irgendwelche Interventionen anbieten.» Wie korrigiert die Vorlesung diese Aussage?",
      options: ["Die Aussage stimmt: Jede Zielvereinbarung widerspricht dem Prinzip der Nicht-Direktivität", "Nicht-Direktivität vertraut auf selbstorganisierte Aktualisierung, schliesst aber Zielvereinbarungen und Interventionsangebote ausdrücklich NICHT aus", "Nicht-Direktivität gilt nur in der Verhaltenstherapie, nicht in der HPT"],
      correctIndex: 1,
      hint: "Beachte das ausdrückliche «CAVE» in den Folien zum Prinzip der Nicht-Direktivität!",
      comparison: {
        leftTitle: "Prinzip der Nicht-Direktivität (HPT)",
        leftPoints: ["Schafft günstige Beziehungsbedingungen für selbstorganisierte Aktualisierung", "CAVE: Zielvereinbarungen und freiwillige Interventionsangebote sind ausdrücklich möglich"],
        rightTitle: "Missverständnis «Laissez-faire»",
        rightPoints: ["Verwechselt Nicht-Direktivität mit völliger Passivität oder Strukturverzicht", "Ignoriert, dass transparente Zusammenarbeit (Zielkonsens) zentral wirkt"]
      },
      explanation: "Nicht-Direktivität bedeutet Vertrauen in die Aktualisierungstendenz statt bevormundender Steuerung — schliesst aber Zielvereinbarungen und vorsichtige Interventionsangebote ausdrücklich nicht aus."
    },
    {
      id: "d33",
      blockId: "b3",
      prompt: "In einer Asthma-Studie (Kriz, 1994) korrelierten objektive medizinische Lungenparameter nahezu gar nicht mit der subjektiven Befindlichkeit der Patient*innen. Welche Grundhaltung der HPT (inkl. Zurückhaltung vor vorschnellen Urteilen nach Asen & Fonagy, 2014) wird dadurch begründet?",
      options: ["Behavioristischer Objektivismus", "Tiefenpsychologische Deutungshaltung", "Phänomenologische Grundhaltung"],
      correctIndex: 2,
      hint: "Welche philosophische Wurzel fokussiert auf subjektive Sinnkonstruktionen statt rein objektiver Messung oder Fremddeutung?",
      comparison: {
        leftTitle: "Phänomenologische Grundhaltung",
        leftPoints: ["Fokus auf subjektive Sinnkonstruktionen im Wechselspiel innen/aussen", "Zurückhaltung vor vorschnellen Vermutungen oder Urteilen (Asen & Fonagy, 2014)"],
        rightTitle: "Behaviorismus vs. Tiefenpsychologie",
        rightPoints: ["Behaviorismus: Fokus auf objektives Messen von Verhalten", "Tiefenpsychologie: Fokus auf objektive Analyse und Deutung unbewusster Prozesse"]
      },
      explanation: "Die phänomenologische Grundhaltung nimmt die subjektive Lebenswelt ernst — die Asthma-Studie (Kriz, 1994) zeigt eindrücklich, warum objektive Befunde allein subjektives Erleben nicht abbilden."
    },
    {
      id: "d34",
      blockId: "b3",
      prompt: "Ein Klient spürt vor einer schwierigen Entscheidung einen deutlichen Druck in der Brust und ein unbestimmtes Bauchgefühl, findet dafür aber noch keine passenden Worte. Auf welcher der beiden Erfahrungsebenen bewegt sich dieses körperlich-subjektive Wissen?",
      options: ["Implizit-Erahntes (organismischer Prozess)", "Explizit-Symbolisiertes (kulturelle Ebene)", "Bewusstes Selbstkonzept (vorgestanzte Phrasen)"],
      correctIndex: 0,
      hint: "Trenne den körperlichen Erlebensstrom («Mensch als Organismus») von Sprache, Musik und Malerei («Mensch als Mitglied einer Gemeinschaft»).",
      comparison: {
        leftTitle: "Implizit-Erahntes",
        leftPoints: ["Körperlich-subjektiver organismischer Erlebensstrom («felt sense», Bauchgefühl)", "Entspricht dem Menschen als lebendigem Organismus vor der Versprachlichung"],
        rightTitle: "Explizit-Symbolisiertes",
        rightPoints: ["Kulturell-intersubjektive Symbolisierung via Sprache, Musik oder Malerei", "Entspricht dem Menschen als Mitglied einer sozialen Gemeinschaft"]
      },
      explanation: "Im Modell von Implizitem und Explizitem steht das Implizit-Erahnte für den körperlich-organismischen Erlebensstrom («felt sense»), während das Explizit-Symbolisierte die kulturell-sprachliche Ausdrucksebene beschreibt."
    },
    {
      id: "d35",
      blockId: "b3",
      prompt: "Ein Kind erlebt ein überwältigendes Gefühl und eine feinfühlige Bezugsperson spiegelt ihm empathisch: «Das ist Traurigkeit.» Dadurch entwickelt es neben der Erste-Person-Perspektive («Ich») eine Zweite-Person-Perspektive («Du») und ein stimmiges Selbstkonzept. Auf welche philosophische Wurzel geht dieses Begegnungsmodell zurück?",
      options: ["Klassischer Behaviorismus", "Dialogphilosophie (Martin Buber & Jacob Levi Moreno)", "Atomistischer Reduktionismus"],
      correctIndex: 1,
      hint: "Welcher Denker prägte 1923 die Ich-Du-Thematik und lehnte korrigierend-steuerndes Eingreifen in das Leben anderer ab?",
      comparison: {
        leftTitle: "Dialogphilosophie / Begegnung (Buber & Moreno)",
        leftPoints: ["Ich-Du-Thematik (1923): Verbindung von Erste-Person- («Ich») und Zweite-Person-Perspektive («Du»)", "Empathische Symbolisierung bildet ein stimmiges Selbstkonzept; kein korrigierendes Eingreifen"],
        rightTitle: "Chronisches Ausbleiben von Begegnung",
        rightPoints: ["Abwertende Zuschreibungen («Männer weinen nicht») blockieren stimmige Symbolisierung", "Führt langfristig zu Inkongruenz und Selbstentfremdung"]
      },
      explanation: "Martin Buber (Ich–Du, 1923) und Jacob Levi Moreno prägten das Konzept der Begegnung: Empathische Symbolisierung durch Bindungspersonen ermöglicht ein stimmiges Selbstkonzept (ähnlich Mentalisierung nach Fonagy)."
    },
    {
      id: "d36",
      blockId: "b3",
      prompt: "In einer tiefen therapeutischen Begegnung bleibt das Gegenüber nach Jürgen Kriz (2023) stets als «ein Anderer» anerkannt («das Fremde als das eigene Fremde erkennen und verstehen»), während unverstandene Dynamiken aus Körper und autobiografischem Gedächtnis neu zur Sprache gebracht werden.",
      options: ["Symbiotische Verschmelzung", "Emotionale Identifikation ohne Grenze", "Nachsymbolisierung & Anerkennung des Anderen"],
      correctIndex: 2,
      hint: "Achte auf die klare Abgrenzung gegen ein Verschmelzen mit der Klient*in sowie auf die doppelte Wirkung von Begegnung.",
      comparison: {
        leftTitle: "Nachsymbolisierung & Anerkennung",
        leftPoints: ["Kein Verschmelzen: Der Andere bleibt in seiner Andersheit anerkannt (Kriz, 2023)", "Begegnung wirkt als haltgebende Nachsozialisierung und als Prozessziel (Nachsymbolisierung)"],
        rightTitle: "Verschmelzung / Identifikation",
        rightPoints: ["Verlust der Grenze zwischen eigenem und fremdem Erleben", "Widerspricht sowohl Bubers Dialogphilosophie als auch Rogers' «Als-ob»-Bedingung"]
      },
      explanation: "Begegnung in der HPT bedeutet ausdrücklich kein Verschmelzen, sondern Anerkennung der Andersheit (Kriz, 2023) und Nachsymbolisierung bislang unverstandener körperlicher oder biografischer Dynamiken."
    },
    {
      id: "d37",
      blockId: "b3",
      prompt: "In der existenzphilosophischen Grundlage der HPT (z. B. Fall «Thelma» bei Bugental, 1981; Längle, 2021) gilt existenzielle Freiheit als zentrales Prinzip. Wie verhalten sich Vergangenheit, Zukunft sowie soziale und materielle Bedingungen zu dieser Freiheit?",
      options: ["Sie sind mitbestimmend, determinieren den subjektiven Sinn aber nicht — auch Akzeptieren ist eine Entscheidung", "Existenzielle Freiheit besteht völlig losgelöst von äusseren Umständen und Vergangenheit", "Vergangenheit und äussere Bedingungen determinieren den subjektiven Sinn vollständig"],
      correctIndex: 0,
      hint: "Vermeide beide Extreme: weder absoluter Determinismus noch völlig bedingungslose Losgelöstheit.",
      comparison: {
        leftTitle: "Existenzielle Freiheit (Längle, 2021)",
        leftPoints: ["Vergangenheit, Zukunft und soziale/materielle Bedingungen sind mitbestimmend", "Sie determinieren den subjektiven Sinn jedoch nicht; Wahl und Entscheidung bleiben ein Muss"],
        rightTitle: "Extreme Fehldeutungen",
        rightPoints: ["Determinismus: leugnet jeden eigenen Entscheidungs- und Sinnspielraum", "Absolute Beliebigkeit: verkennt reale soziale, körperliche und biografische Grenzen"]
      },
      explanation: "Existenzielle Freiheit besteht nicht im luftleeren Raum: Äussere Bedingungen und Vergangenheit wirken mit, determinieren aber nicht den subjektiven Sinn — wie Bugentals Beispiel «Thelma» zeigt, ist selbst Akzeptieren eine Wahl."
    },
    {
      id: "d38",
      blockId: "b4",
      prompt: "Die sieben Kernansätze der Humanistischen Psychotherapie setzen jeweils eigene Schwerpunkte. Welcher Ansatz legt seinen spezifischen Arbeitsfokus laut Überblicksfolie auf «Persönlichkeitsanteile» — in Abgrenzung zu «Beziehung» und «Experiencing»?",
      options: ["Personzentrierte Psychotherapie", "Gestalttherapie", "Focusing"],
      correctIndex: 1,
      hint: "Ordne die Foki zu: Beziehung (PCA), Persönlichkeitsanteile (Gestalt), Aufstellungen (Psychodrama), Experiencing (Focusing).",
      comparison: {
        leftTitle: "Gestalttherapie -> Persönlichkeitsanteile",
        leftPoints: ["Spezifischer Arbeitsfokus: Persönlichkeitsanteile (z. B. Dialog auf leerem Stuhl)", "Daneben: Aufstellungen (Psychodrama), Körper (KPT), Emotionen (EFT), Existenz (EA)"],
        rightTitle: "Personzentrierte Therapie vs. Focusing",
        rightPoints: ["Personzentrierte Therapie: Arbeitsfokus Beziehung", "Focusing: Arbeitsfokus Experiencing (Vertiefung des vorsymbolischen Erlebens)"]
      },
      explanation: "Im Überblick der sieben Kernansätze fokussiert die Gestalttherapie auf Persönlichkeitsanteile, die Personzentrierte Psychotherapie auf Beziehung und Focusing auf Experiencing."
    },
    {
      id: "d39",
      blockId: "b4",
      prompt: "Wie verlief die historische Umbenennung von Carl Rogers' Ansatz von den frühen Anfängen bis heute?",
      options: ["Personzentrierte -> Verhaltenstherapeutische -> Tiefenpsychologische Therapie", "Klientenzentrierte -> Direktive -> Systemische Psychotherapie", "Nicht-direktive -> Klientenzentrierte -> Personzentrierte Psychotherapie (PCE)"],
      correctIndex: 2,
      hint: "Verfolge die Entwicklung vom Fokus auf die Methode («nicht-direktiv») über die Rolle («Klient») hin zum ganzen Menschen («Person»).",
      comparison: {
        leftTitle: "Entwicklung der Bezeichnung",
        leftPoints: ["1. Nicht-direktive -> 2. Klientenzentrierte -> 3. Personzentrierte Psychotherapie (PCE)", "Anwendung neben Psychotherapie auch in Beratung, Coaching und Pädagogik"],
        rightTitle: "Wichtige Weiterentwickler*innen",
        rightPoints: ["Gene Gendlin (Focusing), Anne-Marie & Reinhard Tausch, Peter F. Schmid", "Jobst Finke, Hans Swildens sowie Mearns, Thorne und McLeod"]
      },
      explanation: "Rogers' Ansatz entwickelte sich historisch von der «Nicht-direktiven» über die «Klientenzentrierte» zur heutigen «Personzentrierten» bzw. «Personzentrierten und experienziellen Psychotherapie (PCE)»."
    },
    {
      id: "d40",
      blockId: "b4",
      prompt: "In der Personzentrierten Psychotherapie unterscheidet man drei Erklärungsmechanismen für Veränderung. Welcher Weg beschreibt die wertfreie Zuwendung zu allem Erleben einschliesslich schwieriger und selbst abgelehnter Anteile — und was gehört ausdrücklich NICHT zu den drei Wegen?",
      options: ["Verändern durch Anerkennen (bedingungslose Wertschätzung); «Verändern durch Verstärken» gehört nicht dazu", "Verändern durch Verstärken; «Verändern durch Begegnen» gehört nicht dazu", "Verändern durch Konfrontation; «Verändern durch Verstehen» gehört nicht dazu"],
      correctIndex: 0,
      hint: "Die drei personzentrierten Veränderungswege heissen Verstehen, Anerkennen und Begegnen.",
      comparison: {
        leftTitle: "Verändern durch Anerkennen",
        leftPoints: ["Bedingungslose Wertschätzung (unconditional positive regard)", "Wertfreie Zuwendung zu allem Erleben, auch schwierigen oder selbst abgelehnten Anteilen"],
        rightTitle: "Die weiteren Wege (und Kontrast)",
        rightPoints: ["Verändern durch Verstehen (Empathie) & Verändern durch Begegnen (Kongruenz)", "NICHT dazu gehört «Verändern durch Verstärken» oder blosse Konfrontation"]
      },
      explanation: "Die drei personzentrierten Erklärungsmechanismen sind Verändern durch Verstehen (Empathie), Anerkennen (bedingungslose Wertschätzung) und Begegnen (Kongruenz) — nicht Verstärken oder Konfrontation."
    },
    {
      id: "d41",
      blockId: "b4",
      prompt: "Eine Klientin beteuert in der Gestalttherapie wiederholt mit angespannter Stimme: «Ich bin überhaupt nicht eifersüchtig auf meine Schwester.» Die Therapeutin lädt sie ein, experimentell genau das Gegenteil auszusprechen («Ich bin rasend eifersüchtig...») und das eigene Erleben dabei zu beobachten.",
      options: ["Wiederholen und Verstärken", "Umkehrung", "Gestalt-Dialog (Leerer Stuhl)"],
      correctIndex: 1,
      hint: "Welche der vier klassischen Gestalttherapie-Techniken erkundet gezielt das Vermiedene oder Gegenteilige?",
      comparison: {
        leftTitle: "Umkehrung (Gestalttherapie)",
        leftPoints: ["Lädt ein, das Vermiedene oder das genaue Gegenteil probeweise auszusprechen/zu erleben", "Macht abgewehrte Gefühle oder verborgene Anteile im Hier und Jetzt spürbar"],
        rightTitle: "Wiederholen & Verstärken vs. Gestalt-Dialog",
        rightPoints: ["Wiederholen/Verstärken: eine Geste oder Aussage steigern, bis sie zur klaren Gestalt wird", "Gestalt-Dialog: Gespräch mit leerem Stuhl / Symbol inkl. Rollentausch"]
      },
      explanation: "Die Umkehrung gehört zu den vier zentralen Gestalttechniken (neben Gestalt-Dialog, Wiederholen/Verstärken und Szenischer Darstellung) und macht abgewehrtes, vermiedenes Erleben experimentell zugänglich."
    },
    {
      id: "d42",
      blockId: "b4",
      prompt: "Jacob Levi Moreno verstand sein Verfahren als Methode, die «Wahrheit der Seele durch Handeln» zu ergründen, und ergänzte es durch Soziometrie zur Darstellung von Gruppenbeziehungen. Wodurch grenzt sich dieses Verfahren scharf von leiterzentrierter Aufstellungsarbeit (wie nach Hellinger) ab?",
      options: ["Im Psychodrama gibt allein die Leitungsperson vor, was alle Personen fühlen sollen", "Im Psychodrama wird ausschliesslich im stillen Einzelgespräch ohne Handeln gearbeitet", "Im Psychodrama liegt die klare Führung bei der Protagonist*in/Klient*in — ausdrücklich nicht manipulativ oder dirigistisch"],
      correctIndex: 2,
      hint: "Prüfe, bei wem im Psychodrama die Führung liegt und wie Krankheit/Gesundheit nach Moreno definiert werden.",
      comparison: {
        leftTitle: "Psychodrama (Jacob Levi Moreno)",
        leftPoints: ["Fokus aufs Handeln, Lösungsorientiertheit, klare Führung bei der Protagonist*in", "Gesundheit = Kreativität, Spontaneität, Aktionshunger, Verantwortung; Soziometrie"],
        rightTitle: "Dirigistische Aufstellungsarbeit (Kontrast)",
        rightPoints: ["Leiterzentriert, deutend und teils manipulativ (z. B. Hellinger)", "Steht im klaren Widerspruch zur humanistischen Autonomie und Protagonist*innenführung"]
      },
      explanation: "Morenos Psychodrama verbindet Handeln, Kreativität, Spontaneität und Soziometrie bei klarer Führung der Protagonist*in — und grenzt sich ausdrücklich von dirigistischen, leiterzentrierten Aufstellungen ab."
    },
    {
      id: "d43",
      blockId: "b4",
      prompt: "In der Aktionsphase einer Psychodrama-Gruppe tritt eine Gruppenteilnehmerin leicht versetzt hinter den Protagonisten und spricht dessen noch unausgesprochene Gefühle und innere Impulse behutsam in der Ich-Form für ihn aus.",
      options: ["Doppeln", "Spiegeln", "Rollentausch"],
      correctIndex: 0,
      hint: "Welche der vier Psychodrama-Techniken (Spiegeln, Doppeln, Rollenwechsel, Rollentausch) leiht der Klient*in eine Stimme in der Ich-Form?",
      comparison: {
        leftTitle: "Doppeln (Psychodrama)",
        leftPoints: ["Eine Person drückt unausgesprochene Gefühle/Impulse in der Ich-Form für Klient*in aus", "Hilft, verdecktes Erleben spürbar und sprachfähig zu machen"],
        rightTitle: "Spiegeln vs. Rollentausch",
        rightPoints: ["Spiegeln: Protagonist*in betrachtet die eigene Szene von aussen", "Rollentausch: Protagonist*in und Gegenüber tauschen dialektisch ihre Rollen"]
      },
      explanation: "Beim Doppeln spricht eine Mitspielende in der Ich-Form für die Protagonist*in, um innere Gefühle zu verdeutlichen; Spiegeln schafft Aussenperspektive und Rollentausch ermöglicht dialektischen Perspektivwechsel."
    },
    {
      id: "d44",
      blockId: "b4",
      prompt: "In der Personalen Existenzanalyse nach Alfred Längle (Weiterentwicklung von Viktor Frankls Logotherapie) fragt eine Klientin danach, ob sie wirklich so sein darf, wie sie ist, und ob sie Beachtung, Gerechtigkeit, Wertschätzung und Authentizität erfährt. Welche der 4 Grundmotivationen ist betroffen?",
      options: ["1. Grundmotivation: Welt / in der Welt sein können", "3. Grundmotivation: Selbstsein (Person) / Sosein dürfen", "4. Grundmotivation: Sinn / Werden / Sinn finden sollen"],
      correctIndex: 1,
      hint: "Ordne die 4 Grundmotivationen nach Längle: 1. Können (Welt/Halt), 2. Mögen (Leben/Nähe), 3. Dürfen (Selbstsein/Wertschätzung), 4. Sollen (Sinn/Zukunft).",
      comparison: {
        leftTitle: "3. Grundmotivation: Selbstsein / Dürfen",
        leftPoints: ["Kernfrage: Darf ich so sein, wie ich bin?", "Bedingungen: Beachtung, Gerechtigkeit, Wertschätzung und Authentizität"],
        rightTitle: "1., 2. und 4. Grundmotivation",
        rightPoints: ["1. Welt/Können (Raum, Halt, Schutz); 2. Leben/Mögen (Beziehung, Zeit, Nähe)", "4. Sinn/Sollen (Betätigungsfeld, Werte in der Zukunft; Mangel -> noogene Neurose)"]
      },
      explanation: "Alfred Längles 4 Grundmotivationen gliedern erfüllte Existenz in (1) Welt/Können, (2) Leben/Mögen, (3) Selbstsein/Dürfen (Beachtung, Gerechtigkeit, Wertschätzung, Authentizität) und (4) Sinn/Sollen."
    },
    {
      id: "d45",
      blockId: "b4",
      prompt: "Im 4. Schritt des Focusing nach Gene Gendlin vergleicht ein Klient ein gefundenes Wort («wie ein enger Knoten») sorgfältig mit seinem körperlichen Spüren («resonating»). Plötzlich passt das Wort genau, und er erlebt ein deutliches körperliches Aufatmen und eine unmittelbare innere Erleichterung.",
      options: ["Felt Sense", "Clearing a Space (Raum schaffen)", "Felt Shift"],
      correctIndex: 2,
      hint: "Unterscheide die noch sprachlose körperliche Bedeutung selbst von der spürbaren Veränderung/Erleichterung nach stimmiger Symbolisierung.",
      comparison: {
        leftTitle: "Felt Shift (Gendlin)",
        leftPoints: ["Unmittelbar spürbare körperliche Veränderung/Erleichterung durch stimmige Symbolisierung", "Signalisiert, dass der gefundene Griff («handle») exakt mit dem Erleben resoniert"],
        rightTitle: "Felt Sense (Gendlin)",
        rightPoints: ["Körperlich gefühlte, zunächst noch unklare und sprachlose Bedeutung («the murky zone»)", "Ausgangspunkt des 6-Schritte-Focusing-Prozesses in absichtsloser Haltung"]
      },
      explanation: "Im Focusing nach Gene Gendlin bezeichnet der «felt sense» die zunächst sprachlose, körperlich gefühlte Bedeutung, während der «felt shift» die spürbare körperliche Erleichterung und Bewegung nach stimmiger Symbolisierung ist."
    }
  ],
  freetextItems: [
    {
      id: "ft01",
      blockId: "b1",
      itemId: "c06",
      prompt: "Wie viele notwendige und hinreichende Bedingungen für eine konstruktive Persönlichkeitsveränderung formulierte Carl Rogers im Jahr 1957?",
      answer: "6",
      accepted: ["6", "sechs", "6 bedingungen", "sechs bedingungen"],
      hint: "Klassische Kprim-Prüfungsfalle aus Beispielfrage 2: Achte auf die exakte Zahl (nicht 7)."
    },
    {
      id: "ft02",
      blockId: "b1",
      itemId: "c08",
      prompt: "Wie heisst die in der Vorlesung geübte personzentrierte Gesprächstechnik (Abkürzung oder ausgeschrieben), bei der die Therapeutenperson die gefühlsmässige Bedeutung einer Klientenaussage einfühlsam in Worte fasst?",
      answer: "Verbalisierung emotionaler Erlebnisinhalte (VEE)",
      accepted: ["vee", "verbalisierung emotionaler erlebnisinhalte", "verbalisieren emotionaler erlebnisinhalte"],
      hint: "Drei Buchstaben als Kürzel; beginnt mit «Verbalisierung...»."
    },
    {
      id: "ft03",
      blockId: "b1",
      itemId: "c07",
      prompt: "Welcher Fachbegriff bezeichnet in der Humanistischen Psychotherapie die tragfähige psychotherapeutische Beziehung als eigentlichen wirksamen Kern (vgl. Beispielfrage 2: «Eine tragfähige psychotherapeutische Beziehung ist das ...»)?",
      answer: "Therapeutisches Agens",
      accepted: ["therapeutisches agens", "agens"],
      hint: "Zwei Wörter; das zweite Wort stammt aus dem Lateinischen und bedeutet «das Handelnde / Wirkende»."
    },
    {
      id: "ft04",
      blockId: "b1",
      itemId: "c09",
      prompt: "In welcher der drei Phasen des therapeutischen Prozesses stehen die Arbeit mit dem Erleben, tiefe Emotionen wie Enttäuschung, Wut oder Trauer sowie der Prozess der Therapeutenperson im Fokus?",
      answer: "Die Mitte",
      accepted: ["mitte", "die mitte", "mittelphase"],
      hint: "Es gibt Anfang, ... und Ende – diese Phase dauert wenige Sitzungen bis mehrere Jahre."
    },
    {
      id: "ft05",
      blockId: "b2",
      itemId: "c18",
      prompt: "Wie heisst der berühmte Befund der Psychotherapieforschung («Everybody has won and all must have prizes»), wonach alle etablierten Psychotherapieverfahren im Outcome ungefähr gleich effektiv sind?",
      answer: "Dodo-Bird Verdict",
      accepted: ["dodo-bird verdict", "dodo bird verdict", "dodo-bird-verdict", "dodo-bird", "dodo bird"],
      hint: "Englischer Begriff, benannt nach einem ausgestorbenen Vogel aus «Alice im Wunderland»."
    },
    {
      id: "ft06",
      blockId: "b2",
      itemId: "c15",
      prompt: "Unter welcher Bezeichnung führte Reinhard Tausch den personzentrierten Ansatz von Carl Rogers in Deutschland ein, nachdem die Ärzteschaft mit langjährigen Gerichtsverfahren gedroht hatte?",
      answer: "Gesprächspsychotherapie",
      accepted: ["gesprächspsychotherapie", "gespraechspsychotherapie"],
      hint: "Dieser Begriff steckt auch im Namen des 1970 gegründeten Verbands GwG."
    },
    {
      id: "ft07",
      blockId: "b2",
      itemId: "c19",
      prompt: "Wie lautet die Abkürzung der grossen ZHAW-Praxisstudie zur ambulanten Psychotherapie in der Schweiz (8 Ansätze, 262 Transkripte), in der 50–73 % der Interventionen unspezifisch waren?",
      answer: "PAP-S",
      accepted: ["pap-s", "paps", "praxisstudie ambulante psychotherapie schweiz", "praxisstudie ambulante psychotherapie - schweiz"],
      hint: "Vier Buchstaben mit Bindestrich vor dem Länderkürzel."
    },
    {
      id: "ft08",
      blockId: "b2",
      itemId: "c17",
      prompt: "Wie heisst die Kennzahl (Abkürzung oder ausgeschrieben), die angibt, wie viele Personen eine Therapie machen müssen, damit es einer Person besser geht als ohne Therapie (allgemeiner Wert laut Wampold & Imel = 3)?",
      answer: "NNT (Number Needed to Treat)",
      accepted: ["nnt", "number needed to treat"],
      hint: "Englische Drei-Buchstaben-Abkürzung mit zwei «N» zu Beginn."
    },
    {
      id: "ft09",
      blockId: "b3",
      itemId: "c26",
      prompt: "Wie nennt Carl Rogers den gesamten Bereich der bewussten Erfahrungen eines Menschen (Empfindungen, Wahrnehmungen, Bedeutungen und Erinnerungen), der dessen subjektive Realität bildet?",
      answer: "Innerer Bezugsrahmen",
      accepted: ["innerer bezugsrahmen", "der innere bezugsrahmen", "internal frame of reference"],
      hint: "Auf Englisch «internal frame of reference»; beginnt im Deutschen mit «Innerer ...»."
    },
    {
      id: "ft10",
      blockId: "b3",
      itemId: "c29",
      prompt: "Aus welcher international berühmten deutschen Schule der 1920er Jahre (Stadtname + Schule) ging die Gestaltpsychologie hervor?",
      answer: "Berliner Schule",
      accepted: ["berliner schule", "berliner schule der gestaltpsychologie", "berlin"],
      hint: "Prüfungsfrage aus Beispielfrage 13: Weder Bern noch Wien."
    },
    {
      id: "ft11",
      blockId: "b3",
      itemId: "c31",
      prompt: "Wie nennt Kriz (2023) im Rahmen des Konzepts der Begegnung den therapeutischen Prozess, unverstandene und virulente Erlebensdynamiken aus Körper oder autobiografischem Gedächtnis nachträglich in Sprache oder Darstellung zu übersetzen?",
      answer: "Nachsymbolisierung",
      accepted: ["nachsymbolisierung", "nachsymbolisieren", "nachsymbolisierung von unverständlichem"],
      hint: "Zusammengesetztes Substantiv mit der Vorsilbe «Nach-» und dem Wortstamm «Symbol»."
    },
    {
      id: "ft12",
      blockId: "b3",
      itemId: "c28",
      prompt: "Wie bezeichnet das personzentrierte Störungsmodell den spannungsgeladenen Zustand, wenn das bewusste Selbstkonzept (SK) und die organismische Erfahrung (E) chronisch kaum überlappen?",
      answer: "Inkongruenz",
      accepted: ["inkongruenz", "inkongruenzmodell"],
      hint: "Gegenteil der Therapeut*innenvariable Echtheit/Stimmigkeit."
    },
    {
      id: "ft13",
      blockId: "b4",
      itemId: "c38",
      prompt: "Wie heisst im Psychodrama nach Jacob Levi Moreno die Methode zur Erfassung von Gruppenstrukturen und zwischenmenschlichen Beziehungen im Raum oder auf einer Einschätzungsskala?",
      answer: "Soziometrie",
      accepted: ["soziometrie"],
      hint: "Zusammengesetzt aus dem Wortstamm für Gesellschaft/Gruppe und «-metrie» (Messen)."
    },
    {
      id: "ft14",
      blockId: "b4",
      itemId: "c41",
      prompt: "Wie bezeichnet Viktor Frankl in der Logotherapie das Leiden an der Sinnlosigkeit bzw. an einem zugrundeliegenden existenziellen Vakuum?",
      answer: "Noogene Neurose",
      accepted: ["noogene neurose", "noogenen neurose"],
      hint: "Zwei Wörter; das Adjektiv leitet sich vom griechischen «nous» (Geist/Sinn) ab."
    },
    {
      id: "ft15",
      blockId: "b4",
      itemId: "c44",
      prompt: "Wie nennt Gene Gendlin beim Focusing die körperlich gefühlte, aber (noch) nicht benennbare Bedeutung eines Themas (englischer Fachbegriff)?",
      answer: "Felt Sense",
      accepted: ["felt sense", "felt-sense"],
      hint: "Zwei kurze englische Wörter; bildet auch den zweiten der sechs Focusing-Schritte."
    },
    {
      id: "ft16",
      blockId: "b4",
      itemId: "c44",
      prompt: "Wie heisst beim Focusing nach Gene Gendlin die oft körperlich spürbare Erleichterung bzw. gefühlte Veränderung, sobald ein vorsymbolisches Erleben stimmig in Worte gefasst wird (englischer Fachbegriff)?",
      answer: "Felt Shift",
      accepted: ["felt shift", "felt-shift"],
      hint: "Beginnt wie der vorherige Begriff mit «Felt ...», das zweite Wort bedeutet Verschiebung/Veränderung."
    }
  ],

  // Paket 5: 2-Stufen-Fall- & Praxislabor (8 Fälle)
  cases: [
    {
      id: "case01",
      title: "Fall 1: Herr M. – Zwischen Stärkeanspruch und Erschöpfung",
      vignette: "Herr M. (34) kommt sichtbar verletzbar und ängstlich in die Sitzung, weil sein Selbstbild als stets belastbare Person im Widerspruch zu seiner aktuellen Erschöpfung steht. Die Therapeutin wendet sich ihm wertfrei zu – auch jenen schwachen Seiten, die er an sich selbst ablehnt und am liebsten weghaben möchte. Sie fühlt sich genau in seine innere Welt ein, als ob sie an seiner Stelle wäre, ohne sich jedoch mit ihm zu identifizieren. Durch ruhige, einfühlsame Rückmeldungen bringt sie die mitschwingenden Gefühle und Bedeutungen zur Sprache. Herr M. spürt deutlich, dass sie ihn versteht und annimmt, atmet auf und beginnt erstmals offen über seine Überforderung zu sprechen.",
      hint: "Achte auf die konkrete Wahrnehmung durch den Klienten, die Art der emotionalen Rückmeldung und die klare Grenze beim Einfühlen.",
      targetIds: ["c06", "c08", "c35"],
      evidenceQuotes: [
        {
          itemId: "c06",
          quote: "Herr M. spürt deutlich, dass sie ihn versteht und annimmt",
          reason: "Belegt explizit die 6. notwendige und hinreichende Bedingung nach Carl Rogers (1957), wonach die Klientenperson Empathie und bedingungsfreie positive Beachtung mindestens in geringem Ausmass wahrnehmen muss."
        },
        {
          itemId: "c08",
          quote: "Durch ruhige, einfühlsame Rückmeldungen bringt sie die mitschwingenden Gefühle und Bedeutungen zur Sprache.",
          reason: "Zeigt die Verbalisierung emotionaler Erlebnisinhalte (VEE) bzw. das aktive Mitteilen des empathischen Verstehens."
        },
        {
          itemId: "c35",
          quote: "als ob sie an seiner Stelle wäre, ohne sich jedoch mit ihm zu identifizieren.",
          reason: "Belegt den personzentrierten Erklärungsmechanismus «Verändern durch Verstehen» (Empathie unter strenger Wahrung der «Als-ob»-Bedingung)."
        }
      ],
      deepening: [
        {
          question: "Welche der sechs Bedingungen nach Carl Rogers (1957) zeigt sich bereits im allerersten Satz der Fallvignette auf Seiten von Herr M.?",
          options: [
            "Bedingung 2: Der Klient befindet sich im Zustand der Inkongruenz und ist verletzbar bzw. ängstlich.",
            "Bedingung 3: Der Klient ist in der Beziehung bereits vollständig kongruent.",
            "Bedingung 4: Der Klient bringt sich selbst bedingungsfreie positive Beachtung entgegen.",
            "Bedingung 7: Der Klient arbeitet selbstständig mit konfrontativen Techniken."
          ],
          correctIndex: 0,
          explanation: "Nach Rogers (1957) beschreibt Bedingung 2 den Ausgangszustand der Klientenperson (Inkongruenz, Verletzbarkeit/Ängstlichkeit). Zudem gibt es insgesamt nur 6 (nicht 7) Bedingungen."
        },
        {
          question: "Weshalb entspricht die wertfreie Zuwendung der Therapeutin zu Herr M.s abgelehnten schwachen Seiten genau dem personzentrierten Verständnis von Wertschätzung?",
          options: [
            "Weil bedingungslose Wertschätzung nur für die positiven Eigenschaften der Klientenperson gilt.",
            "Weil sich die Therapeutin allem Erleben ohne Wertung zuwendet – auch dem Teil, den der Klient selbst ablehnt und weghaben möchte.",
            "Weil die Therapeutin dadurch gezielt konfrontativ unerwünschte Eigenschaften verstärkt.",
            "Weil die Therapeutin ungefiltert jede eigene Bewertung äussern muss."
          ],
          correctIndex: 1,
          explanation: "«Verändern durch Anerkennen» (unconditional positive regard) umfasst ausdrücklich alle Gefühle – sowohl positive als auch schwierige oder von der Klientenperson selbst abgelehnte Anteile."
        }
      ]
    },
    {
      id: "case02",
      title: "Fall 2: Frau K. – Intensive Gefühle in der 18. Sitzung",
      vignette: "Frau K. (29) befindet sich in der 18. Therapiesitzung, nachdem Vertrauen, Setting und gemeinsame Ziele bereits in den ersten Wochen geklärt wurden. Heute arbeitet sie im unmittelbaren Erleben an intensiven Gefühlen von Enttäuschung, Wut und Trauer, während die Therapeutin auch ihren eigenen Prozess in der Beziehung achtsam wahrnimmt. Statt vorgegebene Lernprozesse durchzusetzen, vertraut die Therapeutin auf die selbstorganisierte Entfaltung von Frau K., obwohl gemeinsame Zielvereinbarungen bestehen. Sie hält sich mit vorschnellen Vermutungen oder Deutungen zurück und stellt ganz die subjektive Bedeutungsgebung von Frau K. ins Zentrum.",
      hint: "Prüfe, in welcher Therapiephase sich Frau K. befindet, wie Zielvereinbarungen mit der Haltung zusammenpassen und welche philosophische Wurzel die Zurückhaltung vor Deutungen begründet.",
      targetIds: ["c09", "c24", "c25"],
      evidenceQuotes: [
        {
          itemId: "c09",
          quote: "Heute arbeitet sie im unmittelbaren Erleben an intensiven Gefühlen von Enttäuschung, Wut und Trauer, während die Therapeutin auch ihren eigenen Prozess in der Beziehung achtsam wahrnimmt.",
          reason: "Kennzeichnet präzise die mittlere Therapiephase («Die Mitte»): Arbeit mit dem Erleben, tiefen Emotionen und bewusste Beachtung des eigenen Prozesses der Therapeutenperson."
        },
        {
          itemId: "c24",
          quote: "Statt vorgegebene Lernprozesse durchzusetzen, vertraut die Therapeutin auf die selbstorganisierte Entfaltung von Frau K., obwohl gemeinsame Zielvereinbarungen bestehen.",
          reason: "Illustriert das Prinzip der Nicht-Direktivität inklusive des wichtigen CAVE, dass Zielvereinbarungen und Interventionsangebote weiterhin möglich sind."
        },
        {
          itemId: "c25",
          quote: "Sie hält sich mit vorschnellen Vermutungen oder Deutungen zurück und stellt ganz die subjektive Bedeutungsgebung von Frau K. ins Zentrum.",
          reason: "Belegt die phänomenologische Grundhaltung (Zurückhaltung vor vorschnellem Urteilen nach Asen & Fonagy; subjektive Weltsicht statt objektiver Deutung)."
        }
      ],
      deepening: [
        {
          question: "Wie ist gemäss dem humanistischen Prozessverständnis das Ende dieser Therapie zu beurteilen, wenn Frau K. zu einem späteren Zeitpunkt eine deutliche Symptomverbesserung erreicht?",
          options: [
            "Das Ende bestimmt in der Regel die Therapeutenperson anhand eines standardisierten Tests.",
            "Mit dem Therapieende ist die Persönlichkeitsentwicklung von Frau K. vollständig abgeschlossen.",
            "Das Ende bestimmt in der Regel die Klientenperson; es folgt eine Rückschau, wobei die Persönlichkeitsentwicklung weiterläuft.",
            "Die Arbeit mit dem Erleben wird erst in der allerletzten Sitzung kurz vor Schluss thematisiert."
          ],
          correctIndex: 2,
          explanation: "Im humanistischen Prozessmodell bestimmt in der Regel die Klientenperson das Ende (mit Rückschau und Option auf Wiederaufnahme). Die Persönlichkeitsentwicklung ist mit dem Therapieende ausdrücklich nicht abgeschlossen."
        },
        {
          question: "Welche empirische Studie aus den Vorlesungsfolien unterstreicht die phänomenologische Haltung, wonach objektive Befunde allein die subjektive Lebenswelt nicht abbilden?",
          options: [
            "Die Asthma-Studie bei Jugendlichen (Kriz, 1994), in der medizinische Parameter nahezu nicht mit der subjektiven Befindlichkeit korrelierten.",
            "Die Metaanalyse von Melkonian et al. (2022) zu Spontanremissionen bei Zwangsstörungen.",
            "Das Dodo-Bird Verdict von Luborsky et al. (2002) zur Gleichwertigkeit aller Therapieschulen.",
            "Die Gründung der Association for Humanistic Psychology (AHP) im Jahr 1963."
          ],
          correctIndex: 0,
          explanation: "Die Asthma-Studie (Kriz, 1994) zeigt im Abschnitt Phänomenologie, dass objektive medizinische Parameter kaum mit dem subjektiven Befinden korrelierten und oft beide Perspektiven berücksichtigt werden müssen."
        }
      ]
    },
    {
      id: "case03",
      title: "Fall 3: Herr S. – Distanzierte Worte und wortlose Beklemmung",
      vignette: "Herr S. (42) wuchs mit dem Satz auf, dass Männer nicht weinen dürfen. In den Gesprächen beschreibt er seine Trennung zunächst in distanzierten, vorgestanzten Sprechblasen ohne spürbaren Gefühlsbezug, während ihn abends unvermittelt heftige körperliche Beklemmung ohne Worte überrollt. Die Therapeutin achtet auf das Zusammenspiel zwischen seinem körperlich erahnten Erlebensstrom und der kulturellen Sprache. In einer tragenden Beziehung, in der sie ihn klar als eigenständiges Gegenüber ohne Verschmelzen anerkennt, begleitet sie ihn dabei, die unverstandenen körperlichen Erlebensdynamiken schrittweise in stimmige Worte zu übersetzen.",
      hint: "Suche nach den zwei gegensätzlichen Polen gestörter Symbolisierung sowie nach dem dialogischen Ziel in der therapeutischen Begegnung.",
      targetIds: ["c27", "c28", "c31"],
      evidenceQuotes: [
        {
          itemId: "c28",
          quote: "beschreibt er seine Trennung zunächst in distanzierten, vorgestanzten Sprechblasen ohne spürbaren Gefühlsbezug, während ihn abends unvermittelt heftige körperliche Beklemmung ohne Worte überrollt.",
          reason: "Zeigt beide Extreme des Inkongruenzmodells: Intellektualisierung (nur abgehobene Sprechblasen) und reine körperliche Affekte ohne Symbolisierung."
        },
        {
          itemId: "c27",
          quote: "achtet auf das Zusammenspiel zwischen seinem körperlich erahnten Erlebensstrom und der kulturellen Sprache.",
          reason: "Verweist direkt auf das Wechselspiel von Implizit-Erahntem (organismisch-körperlich) und Explizit-Symbolisiertem (kulturell-intersubjektive Sprache)."
        },
        {
          itemId: "c31",
          quote: "in der sie ihn klar als eigenständiges Gegenüber ohne Verschmelzen anerkennt, begleitet sie ihn dabei, die unverstandenen körperlichen Erlebensdynamiken schrittweise in stimmige Worte zu übersetzen.",
          reason: "Belegt das therapeutische Konzept der Begegnung: Anerkennung der Andersheit ohne Verschmelzen und Nachsymbolisierung unverstandener Dynamiken."
        }
      ],
      deepening: [
        {
          question: "Wie erklärt das Konzept der Begegnung (Dialogphilosophie) den biografischen Einfluss des Satzes «Männer weinen nicht» auf Herr S.?",
          options: [
            "Solche Sätze fördern die Mentalisierungsfähigkeit durch klare kulturelle Regeln.",
            "Durch fehlende bzw. fehlerhafte Symbolisierung in der Kindheit werden innere Gefühle nicht verstanden und führen chronisch zu Inkongruenzen und Symptomen.",
            "Es handelt sich um ein rein biologisches Defizit ohne Bezug zur Zweite-Person-Perspektive.",
            "Martin Buber forderte, dass Bindungspersonen korrigierend und steuernd in das Gefühlsleben eingreifen müssen."
          ],
          correctIndex: 1,
          explanation: "Bleibt empathische Symbolisierung aus (z. B. «Männer weinen nicht» statt «Ich bin ein Mann und ich bin traurig»), können innere Prozesse nicht integriert werden, was zu Inkongruenzen und Symptomen führt."
        },
        {
          question: "Welche beiden Kreise überlappen im grafischen Inkongruenzmodell der personzentrierten Psychotherapie bei Herr S. zu Therapiebeginn nur sehr wenig?",
          options: [
            "Das bewusste Selbstkonzept (SK) und die organismische Erfahrung (E).",
            "Das Unbewusste (Es) und die äussere Realität (Über-Ich).",
            "Der Care-Pathway und der Specific-Pathway.",
            "Die Störungstheorie und die Therapieschulen-Adhärenz."
          ],
          correctIndex: 0,
          explanation: "Im Inkongruenzmodell stehen sich das per Definition bewusste Selbstkonzept (SK) und die Erfahrung (E: Sinneswahrnehmung, Körperempfindung, Gefühl, Bild, Kognition) gegenüber; geringe Überlappung bedeutet, dass wenig Erfahrung vollständig symbolisiert werden kann."
        }
      ]
    },
    {
      id: "case04",
      title: "Fall 4: Frau L. – Innere Leere nach dem Auszug der Kinder",
      vignette: "Frau L. (51) erlebt nach dem Auszug ihrer Kinder eine anhaltende innere Leere und ein starkes Leiden an Sinnlosigkeit, obwohl ihre äussere Lebenssituation stabil ist. Im Gespräch beharrt sie darauf, sie könne an ihrem festgefahrenen Alltag nichts ändern und habe gar keine Wahl. Mit gezielten Fragen im sokratischen Dialog macht der Therapeut behutsam sichtbar, dass auch das Hinnehmen der Situation eine eigene Entscheidung darstellt. Anschliessend erkunden beide gemeinsam, wie Frau L. trotz familiärer und zeitlicher Rahmenbedingungen wieder etwas erschaffen oder etwas Wertvolles erleben kann.",
      hint: "Verbinde das spezifische Leiden an Sinnlosigkeit mit dem existenzphilosophischen Umgang mit Wahlmöglichkeiten und den Wegen zum Sinn.",
      targetIds: ["c32", "c41", "c42"],
      evidenceQuotes: [
        {
          itemId: "c41",
          quote: "eine anhaltende innere Leere und ein starkes Leiden an Sinnlosigkeit",
          reason: "Belegt das Konzept der noogenen Neurose bzw. des existenziellen Vakuums aus der Existenzanalyse und Logotherapie."
        },
        {
          itemId: "c32",
          quote: "macht der Therapeut behutsam sichtbar, dass auch das Hinnehmen der Situation eine eigene Entscheidung darstellt.",
          reason: "Entspricht dem existenzialistischen Kernprinzip (analog zum Fallbeispiel «Thelma», Bugental 1981), dass Wahl und Entscheidung ein Muss menschlicher Existenz sind."
        },
        {
          itemId: "c42",
          quote: "wie Frau L. trotz familiärer und zeitlicher Rahmenbedingungen wieder etwas erschaffen oder etwas Wertvolles erleben kann.",
          reason: "Greift zwei der drei Wege zum Sinn nach Viktor Frankl auf (etwas erschaffen; etwas Wertvolles erleben und bezeugen) sowie das Arbeiten innerhalb realer Umstände."
        }
      ],
      deepening: [
        {
          question: "Welcher dritte Weg zum Sinn des Lebens nach Viktor Frankl fehlt in der Vignette neben «etwas erschaffen» und «etwas Wertvolles erleben und bezeugen»?",
          options: [
            "Etwas haben und besitzen.",
            "Eine Einstellung leben und vorleben.",
            "Sich völlig unabhängig von Vergangenheit und Zukunft machen.",
            "Sämtliche unangenehmen Gefühle durch Entladungstechniken beseitigen."
          ],
          correctIndex: 1,
          explanation: "Die drei Wege zum Sinn nach Frankl sind: (1) etwas erschaffen, (2) etwas Wertvolles erleben und bezeugen, (3) eine Einstellung leben und vorleben. «Etwas haben/besitzen» gehört ausdrücklich nicht dazu."
        },
        {
          question: "Welche der vier Grundmotivationen nach Alfred Längle ist bei Frau L. durch die Frage nach neuen Betätigungsfeldern und zukünftigen Werten vorrangig angesprochen?",
          options: [
            "1. Grundmotivation: Welt («in der Welt sein können»)",
            "2. Grundmotivation: Leben («Wertsein-Mögen»)",
            "3. Grundmotivation: Selbstsein / Person («Sosein-Dürfen»)",
            "4. Grundmotivation: Sinn/Werden («Sinn finden» / «sollen»)"
          ],
          correctIndex: 3,
          explanation: "Die 4. Grundmotivation («Sinn/Werden» – sollen) betrifft Betätigungsfeld, Kontext und Werte in der Zukunft, um seinen Teil zum Werden in der Welt beizutragen."
        }
      ]
    },
    {
      id: "case05",
      title: "Fall 5: Herr B. – Geballte Fäuste im inneren Konflikt",
      vignette: "Herr B. (38) schildert einen belastenden Konflikt zwischen einem strengen Leistungsanteil und einem erschöpften Anteil in sich. Statt nur einzelne Symptome isoliert zu betrachten, erfasst die Therapeutin ihn in seiner Gesamtheit und im Kontext seines Lebens. Im Hier und Jetzt lenkt sie sein Gewahrsein auf seine angespannte Haltung, seinen Tonfall und seine geballte Faust und lädt ihn ein, das Zusammenpressen der Hand zu wiederholen und zu verstärken, bis sich das unterdrückte Bedürfnis deutlich aus dem Hintergrund abhebt. Anschliessend setzt Herr B. seinen strengen Anteil auf einen leeren Stuhl, spricht ihn direkt an und wechselt selbst die Rolle.",
      hint: "Achte auf die ganzheitliche Sichtweise, das Hervortreten eines Bedürfnisses aus dem Hintergrund sowie die beiden konkreten erlebnisorientierten Techniken.",
      targetIds: ["c29", "c36", "c37"],
      evidenceQuotes: [
        {
          itemId: "c29",
          quote: "Statt nur einzelne Symptome isoliert zu betrachten, erfasst die Therapeutin ihn in seiner Gesamtheit und im Kontext seines Lebens.",
          reason: "Belegt das holistische Prinzip (im Gegensatz zum Atomismus/Reduktionismus): Wahrnehmung, Erleben und Handeln werden ganzheitlich im Gesamtkontext des Individuums verstanden."
        },
        {
          itemId: "c36",
          quote: "bis sich das unterdrückte Bedürfnis deutlich aus dem Hintergrund abhebt.",
          reason: "Zeigt das gestalttherapeutische Figur-Grund-Verhältnis, bei dem je nach Bedürfnislage eine Figur aus dem Hintergrund tritt und nach Schliessung drängt."
        },
        {
          itemId: "c37",
          quote: "setzt Herr B. seinen strengen Anteil auf einen leeren Stuhl, spricht ihn direkt an und wechselt selbst die Rolle.",
          reason: "Belegt den Gestalt-Dialog (leerer Stuhl inkl. Rollentausch), ergänzt durch das zuvor genannte Wiederholen und Verstärken sowie Gewahrsein im Hier und Jetzt."
        }
      ],
      deepening: [
        {
          question: "Wie unterscheiden sich die beiden historischen Arbeitsstile innerhalb der Gestalttherapie nach Fritz Perls und Laura (Lore) Perls?",
          options: [
            "Fritz Perls prägte den empathisch-beziehungsfokussierten Westküsten-Stil, Laura Perls den konfrontativen Ostküsten-Stil.",
            "Fritz Perls prägte den direktiv-konfrontativen Westküsten-Stil, Laura Perls den empathisch-beziehungsfokussierten Ostküsten-Stil.",
            "Beide lehnten jegliche Konfrontation strikt ab und arbeiteten ausschliesslich mit freier Assoziation.",
            "Paul Goodman begründete den Westküsten-Stil, während Fritz Perls rein körpertherapeutisch arbeitete."
          ],
          correctIndex: 1,
          explanation: "Fritz Perls steht für den direktiv-konfrontativen Westküsten-Stil, Laura (Lore) Perls für den empathischen, beziehungsfokussierten Ostküsten-Stil; Paul Goodman lieferte den philosophischen Hintergrund."
        },
        {
          question: "Welche beiden weiteren Techniken gehören neben «Gestalt-Dialog» und «Wiederholen und Verstärken» laut Vorlesung typischerweise zur Gestalttherapie?",
          options: [
            "Dereflexion und Paradoxe Intention.",
            "Soziometrie und Sharing.",
            "Umkehrung und szenische Darstellung.",
            "Clearing a Space und Resonating."
          ],
          correctIndex: 2,
          explanation: "Zu den vier aufgeführten Techniken der Gestalttherapie gehören Gestalt-Dialog (leerer Stuhl), Wiederholen und Verstärken, Umkehrung (Vermiedenes erkunden) und szenische Darstellung."
        }
      ]
    },
    {
      id: "case06",
      title: "Fall 6: Herr T. – Konflikt am Arbeitsplatz in der Gruppensitzung",
      vignette: "In einer Therapiegruppe bringt Herr T. (45) einen festgefahrenen Konflikt mit seinem Vorgesetzten ein, bei dem er sich nicht mehr fähig fühlt, kreativ zu handeln. Nach einer bewegten Initialphase zur Problemfindung betritt er einen klar definierten Bereich im Raum, um die Szene im Rollenspiel aktiv durchzuspielen, wobei er als betroffene Person durchgehend die Führung behält. An einer emotional blockierten Stelle tritt ein Gruppenmitglied hinter ihn und spricht unausgesprochene Gefühle in Ich-Form für ihn aus. Zum Abschluss teilen die anderen Teilnehmenden ihre persönlichen Resonanzen und Erfahrungen mit ihm.",
      hint: "Prüfe das Krankheitsverständnis, die klare Rollenverteilung bei der Führung sowie die spezifische Technik, bei der jemand Gefühle in Ich-Form ausdrückt.",
      targetIds: ["c38", "c39"],
      evidenceQuotes: [
        {
          itemId: "c38",
          quote: "um die Szene im Rollenspiel aktiv durchzuspielen, wobei er als betroffene Person durchgehend die Führung behält.",
          reason: "Belegt zentrale Prinzipien des Psychodramas nach Jacob Levi Moreno: Fokus aufs Handeln sowie Führung zwingend bei Protagonist*in/Klient*in (nicht leiterzentriert-dirigistisch)."
        },
        {
          itemId: "c39",
          quote: "tritt ein Gruppenmitglied hinter ihn und spricht unausgesprochene Gefühle in Ich-Form für ihn aus.",
          reason: "Zeigt exakt die psychodramatische Technik des Doppelns (Gefühle in Ich-Form für die Protagonist*in ausdrücken) innerhalb der Aktionsphase."
        }
      ],
      deepening: [
        {
          question: "In welcher exakten Reihenfolge verlaufen die drei strukturierten Phasen der im Fall dargestellten Gruppensitzung?",
          options: [
            "Aktionsphase -> Erwärmungsphase -> Integrationsphase",
            "Erwärmungs-/Initialphase -> Aktions-/Handlungsphase -> Integrations-/Abschlussphase",
            "Kontaktphase -> Figur-Grund-Phase -> Abschlussphase",
            "Clearing-Phase -> Handle-Phase -> Receiving-Phase"
          ],
          correctIndex: 1,
          explanation: "Das Psychodrama folgt den drei Phasen Erwärmungs-/Initialphase (Problemfindung), Aktions-/Handlungsphase (Rollenspiel/Problembearbeitung) und Integrations-/Abschlussphase (Gruppenfeedback/Sharing)."
        },
        {
          question: "Wodurch grenzt sich das Psychodrama nach Moreno gemäss Vorlesung deutlich von der Aufstellungsarbeit nach Hellinger ab?",
          options: [
            "Im Psychodrama übernimmt die Leitungsperson eine strikt dirigistische und leiterzentrierte Führung.",
            "Im Psychodrama wird ausschliesslich gesprochen und niemals im Raum gehandelt.",
            "Im Psychodrama behält immer die Protagonist*in/Klient*in die Führung – es wird nicht manipulativ, leiterzentriert oder dirigistisch vorgegangen.",
            "Das Psychodrama verzichtet im Gegensatz zu Hellinger vollständig auf Lösungsorientiertheit."
          ],
          correctIndex: 2,
          explanation: "Im Psychodrama liegt die Führung stets bei der Protagonist*in (lösungsorientiert, nicht manipulativ oder dirigistisch wie die Aufstellungsarbeit nach Hellinger)."
        }
      ]
    },
    {
      id: "case07",
      title: "Fall 7: Frau R. – Flache Atmung und chronische Verspannungen",
      vignette: "Frau R. (36) leidet unter langanhaltendem Stress, fühlt sich stark von sich selbst entfremdet und kann ihr eigenes Potenzial kaum noch entfalten. In der Sitzung zeigt sich eine auffallend flache Atmung, mit der sie unbewusst Gefühle wie Trauer und Wut abwehrt, begleitet von chronischen Muskelverspannungen im Nacken. Die Therapeutin baut eine reale, vertrauensvolle Beziehung auf und vermittelt eine plausible Erklärung dafür, wie anhaltender emotionaler Stress zu körperlichen Blockaden führt, was bei Frau R. spürbare Zuversicht weckt. Anschliessend verbinden beide über achtsame Atemübungen und sanfte Arbeit an der Körperhaltung schrittweise Körperempfindungen, Emotionen und Gedanken.",
      hint: "Verbinde das humanistische Krisenverständnis mit der körperorientierten Störungstheorie und den zwei wirksamen Pfaden aus Wampold & Imels Metamodell.",
      targetIds: ["c04", "c20", "c40"],
      evidenceQuotes: [
        {
          itemId: "c04",
          quote: "fühlt sich stark von sich selbst entfremdet und kann ihr eigenes Potenzial kaum noch entfalten.",
          reason: "Spiegelt das humanistische Verständnis psychischer Krisen wider (Selbstentfremdung und gehemmte Potenzialentfaltung)."
        },
        {
          itemId: "c20",
          quote: "baut eine reale, vertrauensvolle Beziehung auf und vermittelt eine plausible Erklärung dafür, wie anhaltender emotionaler Stress zu körperlichen Blockaden führt, was bei Frau R. spürbare Zuversicht weckt.",
          reason: "Illustriert den Care-Pathway (reale Beziehung) und den Expectancy-Pathway (Erwartung durch plausible Erklärung) des Kontextmodells nach Wampold & Imel (2015)."
        },
        {
          itemId: "c40",
          quote: "eine auffallend flache Atmung, mit der sie unbewusst Gefühle wie Trauer und Wut abwehrt, begleitet von chronischen Muskelverspannungen im Nacken.",
          reason: "Belegt die Störungstheorie der Körperpsychotherapie (chronische Anspannungen/Blockaden und flache Atmung zur Abwehr von Gefühlen wie Trauer oder Wut)."
        }
      ],
      deepening: [
        {
          question: "Welche beiden Verfahren gehören gemäss Vorlesung ausdrücklich NICHT zur Körperpsychotherapie, sondern zur reinen Körpertherapie ohne psychotherapeutischen Kontext?",
          options: [
            "Bioenergetik (Alexander Lowen) und Biodynamik (Gerda Boyesen).",
            "Biosynthese (David Boadella) und Integrative Bewegungstherapie (Hilarion Petzold).",
            "Alexandertechnik und Feldenkrais-Methode.",
            "Vegetotherapie (Wilhelm Reich) und psychodynamische Tanztherapie."
          ],
          correctIndex: 2,
          explanation: "Alexandertechnik und Feldenkrais-Methode sind reine Bewegungs-/Körpertherapien ohne psychotherapeutischen Fokus; Lowen, Boyesen, Boadella, Petzold und Reich gehören zur Körperpsychotherapie."
        },
        {
          question: "Wie nennt das Kontextmodell nach Wampold & Imel (2015) den dritten Wirkpfad, der im letzten Satz durch die konkreten Atem- und Haltungsübungen als gesunde Handlungen angesprochen wird?",
          options: [
            "The diagnostic-pathway",
            "The specific-pathway",
            "The allegiance-pathway",
            "The dodo-pathway"
          ],
          correctIndex: 1,
          explanation: "Im Kontextmodell umfasst der «specific-pathway» gemeinsame Aufgaben/Ziele, die über therapeutische Handlungen zu gesunden Handlungen führen."
        }
      ]
    },
    {
      id: "case08",
      title: "Fall 8: Frau N. – Hinter dem Ärger und im Bauchgefühl",
      vignette: "Frau N. (31) reagiert in Konflikten mit ihrer Familie sofort mit heftigem Ärger und innerer Selbstabwertung. Statt nur distanziert über das Problem zu sprechen, begleitet der Therapeut sie kleinschrittig ins unmittelbare emotionale Erleben, sodass sichtbar wird, dass ihr Ärger eigentlich eine tiefe Angst und Verletzung verdeckt und ein strenger innerer Kritiker sie abwertet. Als eine wichtige berufliche Entscheidung ansteht, schafft sie mit Unterstützung des Therapeuten zunächst innerlich Raum und richtet ihre Aufmerksamkeit in absichtsloser Haltung auf eine noch unklare, sprachlose Körperempfindung. Erst als sie einen passenden Ausdruck findet und dessen Stimmigkeit prüft, stellt sich eine spürbare körperliche Erleichterung ein.",
      hint: "Achte im ersten Teil auf verdeckende versus ursprüngliche Emotionen und im zweiten Teil auf die vorsymbolische Körperwahrnehmung bis zur spürbaren Veränderung.",
      targetIds: ["c43", "c44"],
      evidenceQuotes: [
        {
          itemId: "c43",
          quote: "begleitet der Therapeut sie kleinschrittig ins unmittelbare emotionale Erleben, sodass sichtbar wird, dass ihr Ärger eigentlich eine tiefe Angst und Verletzung verdeckt und ein strenger innerer Kritiker sie abwertet.",
          reason: "Belegt die Emotionsfokussierte Psychotherapie (EFT): Arbeit im unmittelbaren Erleben (nicht «darüber sprechen»), Entschlüsselung sekundärer Emotionen zugunsten primärer Emotionen sowie Bearbeitung des «inneren Kritikers»."
        },
        {
          itemId: "c44",
          quote: "schafft sie mit Unterstützung des Therapeuten zunächst innerlich Raum und richtet ihre Aufmerksamkeit in absichtsloser Haltung auf eine noch unklare, sprachlose Körperempfindung. Erst als sie einen passenden Ausdruck findet und dessen Stimmigkeit prüft, stellt sich eine spürbare körperliche Erleichterung ein.",
          reason: "Zeigt den Kernprozess des Focusing nach Gene Gendlin: Clearing a Space, absichtslose Haltung, Felt Sense in der «murky zone», Finden eines Griffs (Handle), Resonating und Felt Shift."
        }
      ],
      deepening: [
        {
          question: "Wer gilt heute als prominentester Vertreter der Emotionsfokussierten Psychotherapie (EFT), der ursprünglich PCA- und Gestalttherapeut war und zahlreiche RCT-Studien zur EFT durchführte?",
          options: [
            "Eugene (Gene) T. Gendlin",
            "Leslie Greenberg",
            "Jacob Levi Moreno",
            "Alfred Längle"
          ],
          correctIndex: 1,
          explanation: "Leslie Greenberg ist der prominenteste Vertreter der EFT (auf Basis von Laura Rice, Thomas Elliott und Richard van Balen); Gene Gendlin entwickelte Focusing."
        },
        {
          question: "Wie lauten die sechs Schritte der Focusing-Methode nach Gene Gendlin in korrekter Reihenfolge?",
          options: [
            "1. Felt Sense -> 2. Clearing a Space -> 3. Asking -> 4. Handle -> 5. Resonating -> 6. Receiving",
            "1. Clearing a Space -> 2. Felt Sense -> 3. Handle -> 4. Resonating -> 5. Asking -> 6. Receiving",
            "1. Clearing a Space -> 2. Resonating -> 3. Felt Sense -> 4. Handle -> 5. Receiving -> 6. Asking",
            "1. Erwärmung -> 2. Aktion -> 3. Handle -> 4. Resonating -> 5. Integration -> 6. Receiving"
          ],
          correctIndex: 1,
          explanation: "Die 6 Focusing-Schritte lauten exakt: 1. Einen Raum schaffen (clearing a space), 2. Felt Sense kommen lassen (felt sense), 3. Finden eines «Griffs» (handle), 4. Vergleich (resonating), 5. Fragen (asking), 6. Aufnahme (receiving)."
        }
      ]
    }
  ],

  // Paket 6: Sprint, Vergleichskarten & Prüfungsfragen (40 MC: A+/A-, Typ N, Kprim)
  sprintMeta: {
    title: "Zuordnung nach Theorie- & Wissensebene",
    choices: [
      "Menschenbild & Philosophie",
      "Störungstheorie",
      "Therapietheorie & Methode",
      "Geschichte & Empirie"
    ]
  },
  sprintItems: [
    {
      id: "sp01",
      itemId: "c03",
      prompt: "«Der Mensch ist mehr als die Summe seiner Teile» und lebt reflexiv bewusst, selbstbestimmt sowie sinnorientiert (Bugental, 1964).",
      correctIndex: 0,
      hint: "Formuliert diese Aussage eine Grundannahme über das Wesen des Menschen oder eine konkrete Behandlungstechnik?",
      explanation: "Die fünf Postulate nach Bugental (1964) bilden das Fundament des humanistischen Menschenbildes."
    },
    {
      id: "sp02",
      itemId: "c19",
      prompt: "In der ZHAW-Praxisstudie PAP-S (262 Transkripte) entfallen 50–73 % der Interventionen auf unspezifische Faktoren; Manualtreue macht keinen Unterschied.",
      correctIndex: 3,
      hint: "Achte auf Studienname, Stichprobengrösse und empirische Prozentwerte.",
      explanation: "Die PAP-S Studie ist ein zentraler empirischer Forschungsbefund zur allgemeinen Wirkweise von Psychotherapie."
    },
    {
      id: "sp03",
      itemId: "c28",
      prompt: "Chronisch geringe Überlappung zwischen bewusstem Selbstkonzept (SK) und Erfahrung (E) führt zu Spannungen, Flashbacks oder Intellektualisierung.",
      correctIndex: 1,
      hint: "Beantwortet diese Aussage «Warum entstehen Symptome?» oder «Was hilft dagegen?»?",
      explanation: "Das Inkongruenzmodell erklärt als personzentrierte Störungstheorie, wie psychische Spannungen und Symptome entstehen."
    },
    {
      id: "sp04",
      itemId: "c06",
      prompt: "Sechs notwendige und hinreichende Bedingungen nach Carl Rogers (1957) ermöglichen eine konstruktive Persönlichkeitsveränderung.",
      correctIndex: 2,
      hint: "Frage dich, ob hier das Problem erklärt oder die Bedingung für Veränderung beschrieben wird.",
      explanation: "Rogers' sechs Bedingungen bilden den Kern der personzentrierten Therapietheorie."
    },
    {
      id: "sp05",
      itemId: "c23",
      prompt: "Jeder Organismus trägt eine innere Tendenz zur Selbsterhaltung und Entfaltung unter günstigen Bedingungen in sich (Metapher: Kartoffel im Keller).",
      correctIndex: 0,
      hint: "Es handelt sich um eine der fünf philosophischen Grundwurzeln der HPT.",
      explanation: "Die organismische Aktualisierungstendenz ist die erste philosophische Grundannahme der Humanistischen Psychotherapie."
    },
    {
      id: "sp06",
      itemId: "c40",
      prompt: "Anhaltender Stress und die Abwehr von Gefühlen (z. B. flache Atmung gegen Trauer oder Wut) verfestigen sich als chronische Muskelverspannungen und Blockaden.",
      correctIndex: 1,
      hint: "Wird hier eine Übung angeleitet oder die Entstehung körperlicher Symptome erklärt?",
      explanation: "Dies beschreibt die Störungstheorie der Körperpsychotherapie nach Wilhelm Reich."
    },
    {
      id: "sp07",
      itemId: "c13",
      prompt: "1963 gründen unter anderem Charlotte Bühler, Abraham Maslow und Carl Rogers die Association for Humanistic Psychology (AHP).",
      correctIndex: 3,
      hint: "Achte auf Jahreszahl, Verbandsgründung und historische Persönlichkeiten.",
      explanation: "Die Gründung der AHP (1963) ist ein zentraler Meilenstein der berufspolitischen Geschichte der HPT."
    },
    {
      id: "sp08",
      itemId: "c37",
      prompt: "Im Gestalt-Dialog wird eine Person oder ein innerer Anteil auf einen leeren Stuhl gesetzt, direkt befragt und im Rollentausch erlebt.",
      correctIndex: 2,
      hint: "Beschreibt das ein konkretes praktisches Vorgehen in der Sitzung?",
      explanation: "Der Gestalt-Dialog (leerer Stuhl) ist eine spezifische therapeutische Methode der Gestalttherapie."
    },
    {
      id: "sp09",
      itemId: "c04",
      prompt: "Eine psychische Krise entsteht, wenn sich ein Mensch von sich selbst entfremdet und sein Potenzial unter den gegebenen Umständen nicht entfalten kann.",
      correctIndex: 1,
      hint: "Hier wird die Frage beantwortet, wie eine psychische Krise aus humanistischer Sicht entsteht.",
      explanation: "Das humanistische Krisenverständnis formuliert eine störungstheoretische Erklärung für psychisches Leiden."
    },
    {
      id: "sp10",
      itemId: "c29",
      prompt: "Wahrnehmung und Erleben sind kontextabhängig – eine Melodie bleibt erkennbar, auch wenn sie auf einem anderen Instrument gespielt wird (Ehrenfels, 1890).",
      correctIndex: 0,
      hint: "Bezieht sich dieses Prinzip auf die ganzheitliche Erkenntnis- und Wahrnehmungstheorie der HPT?",
      explanation: "Holismus und Gestaltqualitäten gehören zu den philosophischen Wurzeln der Humanistischen Psychotherapie."
    },
    {
      id: "sp11",
      itemId: "c42",
      prompt: "Bei Erwartungsangst wird das befürchtete Symptom bewusst herbeigewünscht (Paradoxe Intention); bei Hyperreflexion wird es ignoriert (Dereflexion).",
      correctIndex: 2,
      hint: "Hier geht es um gezielte existenzanalytische Interventionen gegen konkrete Angstformen.",
      explanation: "Paradoxe Intention und Dereflexion sind spezifische Methoden der Logotherapie und Existenzanalyse."
    },
    {
      id: "sp12",
      itemId: "c15",
      prompt: "Seit 1999 schliesst das deutsche Psychotherapeutengesetz die Humanistischen Psychotherapien trotz wissenschaftlicher Fundierung aus.",
      correctIndex: 3,
      hint: "Achte auf Jahreszahl und berufspolitische Entwicklung im deutschsprachigen Raum.",
      explanation: "Die deutsche Sonderstellung seit 1999 ist ein Kernthema der Geschichte der HPT im deutschsprachigen Raum."
    },
    {
      id: "sp13",
      itemId: "c41",
      prompt: "Die «noogene Neurose» beschreibt das Leiden an Sinnlosigkeit bzw. an einem zugrundeliegenden existenziellen Vakuum.",
      correctIndex: 1,
      hint: "Wird hier ein Krankheits- und Leidenskonzept definiert?",
      explanation: "Die noogene Neurose erklärt im Rahmen der Logotherapie die Entstehung sinnbezogener Störungen."
    },
    {
      id: "sp14",
      itemId: "c30",
      prompt: "«Nur am Du kann man zum Ich werden» – die Begegnung zwischen Ich und Du als dialogische Grundbedingung des Menschseins (Buber/Moreno, 1923).",
      correctIndex: 0,
      hint: "Welcher philosophischen Strömung entspringt dieses berühmte Zitat?",
      explanation: "Das Konzept der Begegnung aus der Dialogphilosophie bildet die vierte philosophische Wurzel der HPT."
    },
    {
      id: "sp15",
      itemId: "c44",
      prompt: "In sechs Schritten – von Clearing a Space bis Receiving – wird eine vorsymbolische Körperempfindung bis zur spürbaren Veränderung begleitet.",
      correctIndex: 2,
      hint: "Ein klar strukturierter Handlungsablauf zur Begleitung des inneren Prozesses.",
      explanation: "Die sechs Schritte des Focusing nach Gene Gendlin sind eine konkrete Methode innerhalb der HPT/PCE."
    },
    {
      id: "sp16",
      itemId: "c22",
      prompt: "Die Metaanalyse von Elliott et al. (2013/2021) über 186/91 Outcome-Studien belegt grosse, über 12 Monate stabile Effekte der HPT (Prä-Post d = 0.93, Follow-up d = 0.88).",
      correctIndex: 3,
      hint: "Metaanalytische Effektstärken zur Überprüfung der Wirksamkeit.",
      explanation: "Die Elliott-Metaanalyse ist der zentrale empirische Wirksamkeitsnachweis für die Humanistische Psychotherapie."
    }
  ],
  compareCards: [
    {
      id: "cmp01",
      topic: "Medizinisches vs. Kontextuelles Metamodell",
      question: "Worauf stützt sich das Kontextuelle Metamodell (Wampold & Imel, 2015) im Gegensatz zum Medizinischen Metamodell vorrangig?",
      options: [
        "Auf Plausibilität, Kontextualität und eine veränderungsbewirkende Beziehung",
        "Auf störungsspezifische Techniken und strikte Manualtreue in RCTs",
        "Auf isolierte biologische Ätiologien ohne Einbezug von Erwartungen"
      ],
      correctIndex: 0,
      leftLabel: "Medizinisches Metamodell",
      leftText: "Basiert auf Spezifität (spezifische Erklärungen, Diagnosen, Ätiologien und Therapien), in der Regel über RCTs geprüft.",
      rightLabel: "Kontextuelles Metamodell",
      rightText: "Basiert auf Plausibilität und Kontextualität (Dinge machen Sinn) mit den drei Pfaden Care-Pathway, Expectancy-Pathway und Specific-Pathway.",
      takeaway: "Verlagerung des Fokus von der spezifisch veränderungsbewirkenden Intervention hin zur therapeutischen Beziehung, die Veränderung bewirkt."
    },
    {
      id: "cmp02",
      topic: "Kontextuelle vs. Spezifische Wirkfaktoren (Strauss, 2019)",
      question: "Wie unterscheiden sich die Effektstärken kontextueller Faktoren und spezifischer Wirkfaktoren gemäss der Metaanalyse-Übersicht (Strauss, 2019)?",
      options: [
        "Spezifische Techniken (0.72) wirken deutlich stärker als Zielkonsens (0.01).",
        "Kontextuelle Faktoren wie Zielkonsens (0.72) und Empathie (0.63) erreichen mittlere bis hohe Effekte, während spezifische Techniken (0.01) und Adhärenz (0.04) kaum varianzaufklärend wirken.",
        "Beide Gruppen liegen exakt gleichauf bei einer mittleren Effektstärke von d = 0.50."
      ],
      correctIndex: 1,
      leftLabel: "Kontextuelle Faktoren",
      leftText: "Zielkonsens (0.72), Empathie (0.63), Allianz (0.57), Wertschätzung (0.56), Kongruenz (0.49), Therapeutenperson (0.35–0.55), kulturelle Adaptation (0.32).",
      rightLabel: "Spezifische Wirkfaktoren",
      rightText: "Treatment-Unterschiede (<0.20), störungsspezifische Kompetenz (0.14), Adhärenz (0.04) und spezifische Techniken (0.01).",
      takeaway: "Die Beziehungsvariablen und die Zusammenarbeit liefern gemäss empirischer Forschung den weitaus grössten Beitrag zur Wirksamkeit."
    },
    {
      id: "cmp03",
      topic: "Erste & Zweite Kraft vs. Dritte Kraft (Humanistische Psychologie)",
      question: "Worin liegt der zentrale Fokus der Humanistischen Psychologie im Vergleich zu Behaviorismus und Tiefenpsychologie?",
      options: [
        "Auf objektivem Messen, Beurteilen und der Reparatur der «Maschine» Mensch",
        "Auf objektiver Analyse und Deutung unbewusster Triebkonflikte",
        "Auf subjektiven Sinnkonstruktionen, Kreativität, Komplexität, Ressourcen und Entwicklungspotenzialen"
      ],
      correctIndex: 2,
      leftLabel: "1. & 2. Kraft (Tiefenpsychologie & Behaviorismus)",
      leftText: "1. Kraft (ab 1900): Fokus auf Unbewusstes, Pathologie und Determinismus. 2. Kraft (ab 1920–50er): Fokus auf objektives Messen und kausal-mechanistische Reparatur.",
      rightLabel: "3. Kraft (Humanistische Psychologie)",
      rightText: "Ab 1950–60er: Fokus auf subjektive Sinnkonstruktionen, das Kreative/Gesunde, Komplexität, Ressourcen, Entwicklungspotenziale und Salutogenese.",
      takeaway: "Die Dritte Kraft wandte sich nicht pauschal gegen bisherige Erkenntnisse, ergänzte sie aber um Komplexität, Gesundheit und subjektiven Sinn."
    },
    {
      id: "cmp04",
      topic: "Organismische Aktualisierungstendenz (AT) vs. Selbstaktualisierungstendenz (SAT)",
      question: "In welchem Verhältnis stehen Aktualisierungstendenz (AT) und Selbstaktualisierungstendenz (SAT) nach Carl Rogers zueinander?",
      options: [
        "Die SAT ist ein spezifischer Teil der AT, der den menschlichen Organismus mit Selbstbezug betrifft.",
        "Die AT gilt ausschliesslich für Menschen, während die SAT nur für Pflanzen wie Kartoffeln gilt.",
        "Beide Begriffe schliessen einander aus und gehören zu gegensätzlichen Therapieschulen."
      ],
      correctIndex: 0,
      leftLabel: "Aktualisierungstendenz (AT)",
      leftText: "Gilt für jeden Organismus (z. B. Kartoffel im Keller) als Tendenz zur Selbsterhaltung und Entfaltung. Beispiel: «Ich sehe eine Blume. Ich fühle Liebe.»",
      rightLabel: "Selbstaktualisierungstendenz (SAT)",
      rightText: "Teil der AT für den menschlichen Organismus mit bewusstem Selbstbezug. Beispiel: «Ich bin jemand, der diese Blume sieht. Ich bin jemand, der geliebt wird.»",
      takeaway: "Die SAT ist die spezifisch menschliche, selbstbezogene Ausprägung der allgemeinen organismischen Aktualisierungstendenz."
    },
    {
      id: "cmp05",
      topic: "Implizit-Erahntes vs. Explizit-Symbolisiertes",
      question: "Was unterscheidet das Implizit-Erahnte vom Explizit-Symbolisierten im phänomenologischen Modell der HPT?",
      options: [
        "Implizit-Erahntes ist rein kognitiv-sprachlich, während Explizit-Symbolisiertes rein unbewusste Reflexe umfasst.",
        "Implizit-Erahntes betrifft den körperlich-subjektiven Erlebensstrom («felt sense»), während Explizit-Symbolisiertes kulturell-intersubjektive Ausdrucksformen wie Sprache, Musik oder Malerei umfasst.",
        "Für psychische Gesundheit muss das Implizit-Erahnte vollständig durch objektive Diagnosen ersetzt werden."
      ],
      correctIndex: 1,
      leftLabel: "Implizites / Erahntes",
      leftText: "Organismischer Prozess, körperlich-subjektiv, Erlebensstrom, «felt sense» und Bauchgefühl – Mensch als Organismus in dieser Welt.",
      rightLabel: "Explizites / Symbolisiertes",
      rightText: "Sprache, Musik und Malerei (Kulturleistungen), kulturell-intersubjektiv, «zur Sprache bringen» – Mensch als Mitglied einer sozialen Gemeinschaft.",
      takeaway: "Störungen und Inkongruenzen entstehen, wenn das Wechselspiel zwischen körperlichem Erleben und stimmiger Symbolisierung chronisch misslingt."
    },
    {
      id: "cmp06",
      topic: "Gestalttherapie: Westküsten-Stil vs. Ostküsten-Stil",
      question: "Wie unterscheiden sich der Westküsten-Stil und der Ostküsten-Stil der Gestalttherapie hinsichtlich Begründerperson und Haltung?",
      options: [
        "Westküsten-Stil (Fritz Perls) = direktiv und konfrontativ; Ostküsten-Stil (Laura Perls) = empathisch und auf Beziehung fokussiert.",
        "Westküsten-Stil (Laura Perls) = empathisch; Ostküsten-Stil (Fritz Perls) = direktiv und konfrontativ.",
        "Westküsten-Stil (Paul Goodman) = körperorientiert; Ostküsten-Stil (Jacob Moreno) = soziometrisch."
      ],
      correctIndex: 0,
      leftLabel: "Westküsten-Stil (Fritz Perls)",
      leftText: "Direktiver und konfrontativer Arbeitsstil (1893–1970); später unter anderem von Leslie Greenberg als zu direktiv und unempathisch kritisiert.",
      rightLabel: "Ostküsten-Stil (Laura / Lore Perls)",
      rightText: "Empathischer und stärker auf die therapeutische Beziehung fokussierter Arbeitsstil (1905–1990).",
      takeaway: "Fritz Perls = Westküste (direktiv/konfrontativ), Laura Perls = Ostküste (empathisch/beziehungsfokussiert), Paul Goodman = philosophischer Hintergrund."
    },
    {
      id: "cmp07",
      topic: "Existenzanalyse: Dereflexion vs. Paradoxe Intention",
      question: "Welche Zuordnung von Indikation und Vorgehen stimmt für Dereflexion und Paradoxe Intention?",
      options: [
        "Dereflexion bei Erwartungsangst (Symptome herbeiwünschen) vs. Paradoxe Intention bei Hyperreflexion (Symptome ignorieren).",
        "Dereflexion bei Hyperreflexion (z. B. hypochondrische Ängste: Symptome ignorieren) vs. Paradoxe Intention bei Erwartungsangst (befürchtete Symptome herbeiwünschen).",
        "Beide Methoden sind ausschliesslich für die Anfangsphase der Körperpsychotherapie gedacht."
      ],
      correctIndex: 1,
      leftLabel: "Dereflexion",
      leftText: "Eingesetzt bei Hyperreflexion (z. B. hypochondrische Ängste): Aufmerksamkeit vom Symptom ablenken und Symptome ignorieren.",
      rightLabel: "Paradoxe Intention",
      rightText: "Eingesetzt bei Erwartungsangst, die Symptome erst hervorbringt: sich die befürchteten Symptome bewusst herbeiwünschen.",
      takeaway: "Merksatz: Hyperreflexion -> Dereflexion (wegsehen); Erwartungsangst -> Paradoxe Intention (herbeiwünschen)."
    },
    {
      id: "cmp08",
      topic: "EFT: Primäre vs. Sekundäre Emotionen",
      question: "Welche Rolle spielen sekundäre Emotionen im Verhältnis zu primären Emotionen in der Emotionsfokussierten Psychotherapie (EFT)?",
      options: [
        "Sekundäre Emotionen sind stets die schnellsten, unmittelbar adaptiven Basisreaktionen.",
        "Sekundäre Emotionen verdecken zugrundeliegende primäre Emotionen (z. B. Ärger statt Angst oder Wut statt Verletzung).",
        "Primäre Emotionen werden in der EFT vermieden, damit nur sachlich über Probleme gesprochen wird."
      ],
      correctIndex: 1,
      leftLabel: "Primäre Emotionen",
      leftText: "Schnell und automatisch auf eine Situation bezogen, z. B. adaptive Wut angesichts einer Bedrohung mit Selbstverteidigung als adäquater Reaktion.",
      rightLabel: "Sekundäre Emotionen",
      rightText: "Verdecken primäre Emotionen, z. B. Ärger anstatt Angst oder Wut anstatt Verletzung; in der Therapie werden sie entschlüsselt, um primäre Emotionen zu aktivieren.",
      takeaway: "EFT arbeitet im unmittelbaren Erleben (nicht im «Darüber-Sprechen»), um hinter sekundären Schutzgefühlen Zugang zu adaptiven primären Emotionen zu gewinnen."
    }
  ],
  examQuestions: [
    {
      id: "q01",
      blockId: "b1",
      type: "kprim",
      question: "Das therapeutische Beziehungsangebot ist der Kern der Humanistischen Psychotherapie. Beurteile jede der folgenden 4 Aussagen als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Eine tragfähige psychotherapeutische Beziehung ist das therapeutische Agens.",
          isTrue: true
        },
        {
          text: "Carl Rogers formulierte 7 Bedingungen für eine konstruktive Persönlichkeitsveränderung im Rahmen von Psychotherapie.",
          isTrue: false
        },
        {
          text: "Techniken und Methoden sind zwingend notwendige Ergänzungen zum therapeutischen Beziehungsangebot.",
          isTrue: false
        },
        {
          text: "Empathie, bedingungslose Wertschätzung und Kongruenz sind die drei Therapeut*innenvariablen einer tragfähigen Therapiebeziehung.",
          isTrue: true
        }
      ],
      hint: "Prüfe genau die exakte Anzahl der Bedingungen nach Rogers (1957) sowie den Stellenwert von Methoden gegenüber der Beziehung.",
      explanation: "Aussage 1 ist richtig: Die tragfähige Beziehung bildet das therapeutische Agens. Aussage 2 ist falsch: Carl Rogers formulierte exakt 6 (nicht 7) notwendige und hinreichende Bedingungen. Aussage 3 ist falsch: Methoden können eingesetzt werden, sind aber weder zwingend notwendig noch der Haupt-Wirkfaktor. Aussage 4 ist richtig: Empathie, bedingungslose Wertschätzung und Kongruenz sind die drei Therapeut*innenvariablen."
    },
    {
      id: "q02",
      blockId: "b1",
      type: "kprim",
      question: "Der therapeutische Prozess lässt sich in Anfang, Mitte und Ende einteilen. Beurteile jede der folgenden 4 Aussagen als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Am Anfang der Psychotherapie stehen der Beziehungsaufbau und das Aufbauen von Vertrauen.",
          isTrue: true
        },
        {
          text: "Die Arbeit mit dem Erleben wird erst am Ende, kurz vor Schluss, thematisiert.",
          isTrue: false
        },
        {
          text: "Mit dem Ende der Therapie ist die Persönlichkeitsentwicklung der Klientenperson abgeschlossen.",
          isTrue: false
        },
        {
          text: "Wie sich die Therapeutenperson in der Beziehung zur Klientenperson fühlt (Prozess der Therapeutenperson), ist unwichtig.",
          isTrue: false
        }
      ],
      hint: "Überlege, welche zentralen Arbeitsprozesse in die Mittelphase gehören und ob Persönlichkeitsentwicklung mit der letzten Sitzung endet.",
      explanation: "Aussage 1 ist richtig: Der Anfang fokussiert Vertrauen, Beziehungsaufbau, Setting und Auftragsklärung. Aussage 2 ist falsch: Die Arbeit mit dem Erleben und Emotionen findet in der Mitte statt. Aussage 3 ist falsch: Die Persönlichkeitsentwicklung läuft über das Therapieende hinaus weiter. Aussage 4 ist falsch: Der eigene Prozess der Therapeutenperson in der Beziehung ist ein ausdrücklicher Fokus der Mittelphase."
    },
    {
      id: "q03",
      blockId: "b1",
      type: "atyp",
      question: "Welche Aussage gibt die Definition der Humanistischen Ansätze aus der Vorlesung korrekt wieder? (Typ A+)",
      options: [
        "Sie zeichnen sich durch theoretische Homogenität und paradigmatisch-methodische Heterogenität aus.",
        "Sie bestehen aus diversen Ansätzen mit theoretischer Heterogenität, paradigmatisch-methodischer Homogenität und demselben humanistischen Menschenbild.",
        "Sie bilden eine einheitliche Therapieschule mit identischer Störungstheorie, aber unterschiedlichen Menschenbildern.",
        "Sie verzichten vollständig auf Störungs- und Therapietheorien zugunsten rein störungsspezifischer Verhaltensanweisungen."
      ],
      correctIndex: 1,
      hint: "Unterscheide sauber, wo Vielfalt (Heterogenität) und wo Gemeinsamkeit (Homogenität) besteht.",
      explanation: "Die Humanistischen Ansätze weisen theoretische Heterogenität (unterschiedliche Störungs- und Therapietheorien), aber paradigmatisch-methodische Homogenität (ähnliche Prinzipien therapeutischer Arbeit) auf und berufen sich auf dasselbe humanistische Menschenbild."
    },
    {
      id: "q04",
      blockId: "b1",
      type: "atyp",
      question: "Im Modell der vier Abstraktionsebenen von Beziehung (Höger, 2000; Eckert & Kriz, 2012): Auf welcher Ebene liegt der primäre Fokus der Humanistischen Psychotherapie? (Typ A+)",
      options: [
        "Ebene I: Merkmale von Beziehungen im Allgemeinen (z. B. Mutter-Kind-Beziehung)",
        "Ebene II: Übergreifende Merkmale von Beziehungen (z. B. Empathie als Grundhaltung)",
        "Ebene III: Klassifikationen spezifischer Verhaltensformen (z. B. eine Deutung geben)",
        "Ebene IV: Situations- bzw. störungsspezifische Verhaltensweisen (z. B. Angst vor Verlassenwerden ansprechen)"
      ],
      correctIndex: 1,
      hint: "Denke an den Vorlesungsfokus: Haltung kennenlernen statt konkreter Verhaltensanweisungen.",
      explanation: "Die Humanistische Psychotherapie fokussiert auf Ebene II (übergreifende Beziehungsmerkmale und Haltung wie Empathie) und ausdrücklich nicht auf konkrete situations- oder störungsspezifische Verhaltensanweisungen (Ebene IV)."
    },
    {
      id: "q05",
      blockId: "b1",
      type: "multi",
      question: "Welche vier Begriffe gehören zu den fünf zentralen Merkmalen des humanistischen Menschenbildes nach Bugental (1964) / Kriz (2023)? (Typ N: Wähle genau 4 Antworten)",
      options: [
        "Holistisch",
        "Deterministisch",
        "Sozial",
        "Mechanistisch",
        "Selbstreflexiv",
        "Defizitorientiert",
        "Sinnorientiert",
        "Diagnosezentriert"
      ],
      correctIndices: [0, 2, 4, 6],
      hint: "Neben «selbstbestimmt» umfasst das Menschenbild vier weitere positive Grunddimensionen des Menschseins.",
      explanation: "Die fünf Merkmale des humanistischen Menschenbildes nach Bugental (1964) / Kriz (2023) lauten: holistisch, sozial, selbstreflexiv, selbstbestimmt und sinnorientiert. Deterministisch, mechanistisch, defizitorientiert und diagnosezentriert sind Gegenkonzepte anderer Paradigmen."
    },
    {
      id: "q06",
      blockId: "b1",
      type: "atyp",
      question: "Welche Erklärung für das Erleben einer psychischen Krise entspricht dem humanistischen Menschenbild? (Typ A+)",
      options: [
        "Die Chemie im Gehirn ist aus dem Gleichgewicht geraten.",
        "Der Mensch hat falsche Denk- und Verhaltensmuster gelernt.",
        "Der Mensch hat sich von sich selbst entfremdet und kann sein Potenzial unter den gegebenen Umständen nicht entfalten.",
        "Ein unbewusster Konflikt drängt sich auf und will gedeutet und aufgelöst werden."
      ],
      correctIndex: 2,
      hint: "Grenze die humanistische Perspektive von der biologischen, kognitiv-behavioralen und tiefenpsychologischen Erklärung ab.",
      explanation: "Aus humanistischer Sicht entsteht eine psychische Krise, wenn ein Mensch sich von sich selbst entfremdet hat und sein Potenzial unter den gegebenen Umständen nicht entfalten kann. Die anderen Optionen repräsentieren biologische (A), kognitiv-behaviorale (B) und tiefenpsychologische (D) Sichtweisen."
    },
    {
      id: "q07",
      blockId: "b1",
      type: "atyp",
      question: "Welches Merkmal gehört NICHT zur humanistisch-psychotherapeutischen Haltung? (Typ A-)",
      options: [
        "Begleitende und nicht-direktive Haltung gegenüber der Klientenperson",
        "Fokus auf das unmittelbare Erleben im Hier und Jetzt",
        "Betrachtung jedes Menschen als Individuum in seiner Gesamtheit statt als Diagnose",
        "Führend-leitende Expertenhaltung, bei der spezifische Methoden der Haupt-Wirkfaktor sind"
      ],
      correctIndex: 3,
      hint: "Achte auf die Verneinung (Typ A-) und prüfe die Rolle von Führung und Methoden.",
      explanation: "Die humanistische Haltung ist ausdrücklich begleitend (nicht-direktiv) statt führend-leitend, und die psychotherapeutische Beziehung – nicht spezifische Methoden – bildet den zentralen Wirkfaktor."
    },
    {
      id: "q08",
      blockId: "b1",
      type: "atyp",
      question: "Was fordert die 6. notwendige und hinreichende Bedingung für Persönlichkeitsveränderung nach Carl Rogers (1957)? (Typ A+)",
      options: [
        "Zwei Personen befinden sich in psychologischem Kontakt.",
        "Der Therapeut ist in der therapeutischen Beziehung kongruent.",
        "Der Klient nimmt wenigstens in einem geringen Ausmass die bedingungsfreie positive Beachtung und das empathische Verstehen des Therapeuten wahr.",
        "Der Klient übernimmt am Ende der Therapie die theoretischen Konzepte des Therapeuten."
      ],
      correctIndex: 2,
      hint: "Die Bedingungen 3 bis 5 betreffen die Therapeutenperson – was muss als letzter Schritt auf Klientenseite geschehen?",
      explanation: "Bedingung 6 besagt, dass der Klient die Bedingungen Nr. 4 (bedingungsfreie positive Beachtung) und Nr. 5 (empathisches Verstehen) wenigstens in einem geringen Ausmass wahrnehmen muss. Option A ist Bedingung 1, Option B ist Bedingung 3."
    },
    {
      id: "q09",
      blockId: "b1",
      type: "atyp",
      question: "Empathisches Verstehen bedeutet in der Humanistischen Psychotherapie... (Typ A+)",
      options: [
        "...dass die Klientenperson ausschliesslich in ihren guten Eigenschaften bedingungslos wertgeschätzt wird.",
        "...dass die Therapeutenperson ungefiltert sagt, was sie gerade denkt.",
        "...dass die Therapeutenperson versucht, ihr Verstehen verbal, paraverbal oder nonverbal mitzuteilen.",
        "...dass die Klientenperson ohne jegliche Unterbrechung oder Rückmeldung weitersprechen kann."
      ],
      correctIndex: 2,
      hint: "Wie wird inneres Einfühlen für die Klientenperson in der Beziehung überhaupt spürbar?",
      explanation: "Empathisches Verstehen umfasst den aktiven Versuch der Therapeutenperson, das Verstandene verbal, paraverbal oder nonverbal mitzuteilen (vgl. auch VEE). Bedingungslose Wertschätzung gilt allem Erleben (nicht nur guten Eigenschaften), und Kongruenz ist kein ungefiltertes Aussprechen."
    },
    {
      id: "q10",
      blockId: "b1",
      type: "atyp",
      question: "Welche Aussage trifft auf die Endphase einer humanistischen Psychotherapie NICHT zu? (Typ A-)",
      options: [
        "Das Ende bestimmt in der Regel die Klientenperson, ggf. nach Ansprechen durch die Therapeutenperson.",
        "In der Endphase erfolgen eine Rückschau auf den Prozess sowie eine Betrachtung von Symptomverbesserung und Persönlichkeitsentwicklung.",
        "Bei nicht abgeschlossenen Prozessen ist eine spätere Wiederaufnahme der Therapie grundsätzlich möglich.",
        "Mit dem Abschlussgespräch gilt die Persönlichkeitsentwicklung der Klientenperson als endgültig abgeschlossen."
      ],
      correctIndex: 3,
      hint: "Achte auf die Verneinung (Typ A-) und darauf, wie Persönlichkeitsentwicklung über das Therapieende hinaus verstanden wird.",
      explanation: "Das Ende einer humanistischen Therapie kann eine oder mehrere Sitzungen umfassen (inkl. möglicher Wiederaufnahme), wird i. d. R. von der Klientenperson bestimmt und beinhaltet eine Rückschau – die Persönlichkeitsentwicklung ist damit jedoch nicht abgeschlossen."
    },
    {
      id: "q11",
      blockId: "b2",
      type: "multi",
      question: "Auf welche vier Aspekte wollte die «Dritte Kraft» der Psychotherapie insbesondere fokussieren? (Typ N: Wähle genau 4 Antworten)",
      options: [
        "Das Kreative des Menschen",
        "Das Unbewusste des Menschen",
        "Die Komplexität des Menschen",
        "Die Probleme des Menschen",
        "Die Entwicklungspotenziale des Menschen",
        "Die Objektivierung des Menschen",
        "Die Ressourcen des Menschen",
        "Die Diagnostik des Menschen"
      ],
      correctIndices: [0, 2, 4, 6],
      hint: "Wähle die vier salutogenetischen, wachstums- und ganzheitsorientierten Begriffe statt Defizit- oder Messbegriffen.",
      explanation: "Die «Dritte Kraft» (Humanistische Psychologie ab den 1950–60er Jahren) fokussierte auf das Kreative/Gesunde, die Komplexität, die Entwicklungspotenziale sowie die Ressourcen (und Salutogenese) des Menschen – in Abgrenzung zu Unbewusstem/Pathologie (1. Kraft) und Mechanistik/Objektivierung (2. Kraft)."
    },
    {
      id: "q12",
      blockId: "b2",
      type: "atyp",
      question: "Wer war NICHT Gründungsmitglied der Association for Humanistic Psychology (AHP, 1963)? (Typ A-)",
      options: [
        "Abraham Maslow",
        "Carl Rogers",
        "Charlotte Bühler",
        "Sigmund Freud"
      ],
      correctIndex: 3,
      hint: "Drei der genannten Personen gelten als die wichtigsten Gründungsfiguren der AHP – wer starb bereits 1939 und steht für die 1. Kraft?",
      explanation: "Wichtigste Gründungsmitglieder der AHP (1963) waren Charlotte Bühler, Abraham Maslow und Carl Rogers (sowie Gordon Allport, James Bugental, Rollo May und Virginia Satir). Sigmund Freud (1856–1939) begründete die Psychoanalyse (1. Kraft)."
    },
    {
      id: "q13",
      blockId: "b2",
      type: "atyp",
      question: "Welche gesellschaftliche Entwicklung ordnet Helle (2014) in den USA den 1960er Jahren zu? (Typ A+)",
      options: [
        "Weltwirtschaftskrise (Great Depression) und Sozialreformen unter Roosevelt («New Deal»)",
        "Zweiter Weltkrieg und Aufstieg der Psychoanalyse zur Mode- und Massenerscheinung",
        "«Human Potential Bewegung», gesellschaftliche Protestbewegungen sowie Encounter- und Sensitivity-Training",
        "Wieder zunehmend konservative Strömungen unter der Präsidentschaft von Ronald Reagan"
      ],
      correctIndex: 2,
      hint: "Ordne die vier historischen Phasen (1930er, 1940/50er, 1960er, 1980er) chronologisch richtig zu.",
      explanation: "In den 1960er Jahren entstanden die «Human Potential Bewegung» (Hippie-Kultur), Protest- und Gleichberechtigungsbewegungen sowie Zentren für Encounter-, Beziehungs- und Sensitivity-Training. Option A betrifft die 1930er, Option B die 1940/50er und Option D die 1980er."
    },
    {
      id: "q14",
      blockId: "b2",
      type: "kprim",
      question: "Prüfe folgende Aussagen zu Carl Rogers und zur Geschichte der HPT im deutschsprachigen Raum. Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Carl Rogers sah den «Verzicht auf die Macht des Therapeuten» als entscheidenden Grund dafür an, dass andere Therapieschulen erschüttert wurden.",
          isTrue: true
        },
        {
          text: "Carl Rogers vertrat das Prinzip «Zuerst kommt die Theorie, dann bildet sich die Erfahrung» und lehnte empirische Psychotherapieforschung ab.",
          isTrue: false
        },
        {
          text: "Reinhard Tausch führte den Ansatz von Carl Rogers unter Androhung von Gerichtsverfahren der Ärzteschaft als «Gesprächspsychotherapie» in Deutschland ein.",
          isTrue: true
        },
        {
          text: "Das deutsche Psychotherapeutengesetz von 1999 stärkte die Humanistischen Psychotherapien und nahm sie vollständig in die staatliche Anerkennung auf.",
          isTrue: false
        }
      ],
      hint: "Achte auf Rogers' exaktes Zitat zum Verhältnis von Erfahrung und Theorie sowie auf die deutsche Sonderstellung seit 1999.",
      explanation: "Aussage 1 ist richtig (Zitat Rogers, 1983). Aussage 2 ist falsch: Rogers betonte «Zuerst kommt die Erfahrung, dann bildet sich eine Theorie» und galt rund ein Vierteljahrhundert als einer der methodisch und empirisch ausgewiesensten Wissenschaftler. Aussage 3 ist richtig (Tausch, Hamburg). Aussage 4 ist falsch: Seit 1999 schliesst das deutsche Psychotherapeutengesetz die HPT aus (anerkannt: Psychodynamisch, VT, ab 2018 Systemisch)."
    },
    {
      id: "q15",
      blockId: "b2",
      type: "atyp",
      question: "In Metaanalysen zur allgemeinen Wirksamkeit von Psychotherapie wird eine «Number Needed to Treat» (NNT) von 3 berichtet (Wampold & Imel, 2015). Was bedeutet dieser Wert? (Typ A+)",
      options: [
        "Eine Psychotherapie muss mindestens 3 Monate dauern, um erste Spontanremissionen auszulösen.",
        "Drei Personen müssen eine Psychotherapie machen, damit es einer von ihnen besser geht im Vergleich zu Personen ohne Therapie.",
        "Nur 3 % aller Klient*innen sprechen auf eine ambulante Psychotherapie an.",
        "Drei verschiedene Therapieschulen müssen kombiniert werden, um eine mittlere Effektstärke zu erzielen."
      ],
      correctIndex: 1,
      hint: "Übersetze den englischen Begriff wörtlich als Anzahl behandelter Personen pro zusätzlichem Behandlungserfolg.",
      explanation: "NNT = 3 bedeutet, dass drei Personen eine Therapie machen müssen, damit es einer von ihnen besser geht im Vergleich zu unbehandelten Personen. Die aggregierten Effektstärken liegen bei d = 0.75–0.85."
    },
    {
      id: "q16",
      blockId: "b2",
      type: "atyp",
      question: "Welche Kernaussage beschreibt das sogenannte «Dodo-Bird Verdict» (Luborsky et al., 2002; Wampold & Imel, 2015) in der Psychotherapieforschung? (Typ A+)",
      options: [
        "Humanistische Verfahren sind ausschliesslich bei leichten Lebenskrisen wirksam, nicht bei klinischen Störungen.",
        "Je strenger Therapeut*innen ein störungsspezifisches Manual befolgen, desto überlegener ist ihr Behandlungsergebnis.",
        "Trotz unterschiedlicher Menschenbilder, Störungs- und Therapietheorien sind alle Psychotherapieverfahren im Outcome in etwa gleich effektiv.",
        "Spontanremissionen auf Wartelisten sind bei Depressionen genauso hoch wie Remissionsraten unter Psychotherapie."
      ],
      correctIndex: 2,
      hint: "Erinnere dich an das berühmte Zitat «Everybody has won and all must have prizes».",
      explanation: "Das Dodo-Bird Verdict besagt, dass alle etablierten Psychotherapieverfahren trotz unterschiedlicher Theorien und Menschenbilder ein vergleichbares Outcome erzielen («alle sind in etwa gleich effektiv»)."
    },
    {
      id: "q17",
      blockId: "b2",
      type: "kprim",
      question: "Prüfe folgende Aussagen zur ZHAW-Praxisstudie ambulante Psychotherapie Schweiz (PAP-S; von Wyl et al., 2016; Tschuschke et al., 2014). Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Mit 50–73 % machten unspezifische bzw. allgemeine Interventionen den grössten Anteil in den 262 verblindet gerateten Transkripten aus.",
          isTrue: true
        },
        {
          text: "Spezifische schulorientierte Interventionen lagen über alle untersuchten Therapierichtungen hinweg bei 4.2–27.8 %.",
          isTrue: true
        },
        {
          text: "Hohe Konzepttreue zum Therapiemanual und eine lange Berufserfahrung waren die stärksten Prädiktoren für ein gutes Outcome.",
          isTrue: false
        },
        {
          text: "Ein höherer Leidensdruck und die Qualität der therapeutischen Beziehung hatten einen positiven Effekt auf das Behandlungsergebnis.",
          isTrue: true
        }
      ],
      hint: "Erinnere dich daran, welche vier Variablen in der PAP-S Studie ausdrücklich KEINEN Unterschied für das Outcome machten.",
      explanation: "Aussagen 1, 2 und 4 sind richtig (50–73 % unspezifisch, 18–27 % andere Schulen, 4.2–27.8 % schulspezifisch; Leidensdruck und Beziehungsqualität beeinflussen das Outcome). Aussage 3 ist falsch: Konzepttreue zum Therapiemanual, Berufserfahrung, Sitzungszahl und ICD-10-Diagnose machten keinen Unterschied."
    },
    {
      id: "q18",
      blockId: "b2",
      type: "atyp",
      question: "Welcher Wirkpfad gehört NICHT zum Kontextmodell nach Wampold & Imel (2015)? (Typ A-)",
      options: [
        "The care-pathway (die reale Beziehung)",
        "The expectancy-pathway (Erwartungen durch Erklärung und Behandlung)",
        "The specific-pathway (spezifische Bestandteile / Aufgaben und gesunde Handlungen)",
        "The diagnostic-pathway (störungsspezifische Klassifikation nach ICD-10)"
      ],
      correctIndex: 3,
      hint: "Prüfe die drei englischen Pfade in Figure 2.2 (Contextual Model) – einer der Begriffe stammt aus dem medizinischen Denken.",
      explanation: "Das Kontextmodell nach Wampold & Imel (2015) kennt genau drei Pfade: (1) care-pathway, (2) expectancy-pathway und (3) specific-pathway. Einen «diagnostic-pathway» gibt es im Modell nicht."
    },
    {
      id: "q19",
      blockId: "b2",
      type: "atyp",
      question: "Welcher Wirkfaktor erreicht in der Metaanalyse-Übersicht nach Strauss (2019) / Wampold & Imel (2015) die höchste Effektstärke? (Typ A+)",
      options: [
        "Spezifische Techniken (ES = 0.01)",
        "Adhärenz / Manualtreue (ES = 0.04)",
        "Zielkonsens / Zusammenarbeit (ES = 0.72)",
        "Kulturelle Adaptation der Therapie (ES = 0.32)"
      ],
      correctIndex: 2,
      hint: "Vergleiche die Effektstärken kontextueller Faktoren (z. B. Zusammenarbeit, Empathie, Allianz) mit denen spezifischer Faktoren.",
      explanation: "In der Tabelle nach Strauss (2019) weist Zielkonsens/Zusammenarbeit mit ES = 0.72 die höchste Effektstärke unter den einzelnen Wirkfaktoren auf (gefolgt von Empathie 0.63, Allianz 0.57, Wertschätzung 0.56 und Kongruenz 0.49), während spezifische Techniken (0.01) und Adhärenz (0.04) kaum varianzaufklärend sind."
    },
    {
      id: "q20",
      blockId: "b2",
      type: "kprim",
      question: "Prüfe folgende Aussagen zur Wirksamkeit Humanistischer Psychotherapie gemäss der Metaanalyse von Elliott et al. (2013/2021). Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "In Kontrollgruppenvergleichsstudien ist HPT deutlich effektiver als keine Behandlung (ES von d = 0.81).",
          isTrue: true
        },
        {
          text: "In Prä-Post-Therapieverlaufsstudien zeigt sich eine deutliche Symptomverbesserung mit einer Effektstärke von d = 0.93.",
          isTrue: true
        },
        {
          text: "Die Effekte der HPT sind nur kurzfristig und sinken nach 12 Monaten auf unter d = 0.20 ab.",
          isTrue: false
        },
        {
          text: "In Therapieschulenvergleichsstudien erweist sich die HPT insgesamt als gleich effektiv wie andere Ansätze.",
          isTrue: true
        }
      ],
      hint: "Prüfe die drei Kennzahlen (Kontrollgruppe, Prä-Post, 12-Monats-Stabilität) aus der Elliott-Metaanalyse.",
      explanation: "Aussagen 1, 2 und 4 sind richtig (Kontrollgruppe d = 0.81, Prä-Post d = 0.93, gleich effektiv wie andere Ansätze; eine geringe KVT-Überlegenheit bei Angststörungen ist ggf. auf «therapeutic allegiance» oder Strukturierung zurückzuführen, während z. B. Stiles et al., 2008 keinen Unterschied fanden). Aussage 3 ist falsch: Die Wirkung bleibt über 12 Monate mit d = 0.88 stabil (Symptomreduktion von 85 % auf 50 %)."
    },
    {
      id: "q21",
      blockId: "b3",
      type: "kprim",
      question: "Prüfe folgende Aussagen zur Existenzphilosophie und Dialogphilosophie auf ihre Richtigkeit. Beurteile jede der 4 Aussagen als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "In der Existenzphilosophie wird der Mensch als ein authentisches, selbstbestimmtes Wesen angesehen.",
          isTrue: true
        },
        {
          text: "Der Mensch ist gemäss der Existenzphilosophie ein Wesen, das völlig unabhängig von seiner Vergangenheit und Zukunft lebt.",
          isTrue: false
        },
        {
          text: "Martin Buber vertrat die Meinung, dass der Mensch in das Leben anderer korrigierend und steuernd eingreifen muss.",
          isTrue: false
        },
        {
          text: "Eine der zentralen Aussagen der Existenzphilosophie ist, dass Wahl und Entscheidung ein Muss menschlicher Existenz sind.",
          isTrue: true
        }
      ],
      hint: "Achte darauf, wie Vergangenheit und Zukunft laut Kriz (2023) wirken (mitbestimmend vs. völlig unabhängig) und welche Haltung Martin Buber gegenüber dem Du vertrat.",
      explanation: "Aussage 1 ist richtig: Der Mensch gilt als authentisch, selbstbestimmt und selbstverantwortlich. Aussage 2 ist falsch: Biografische Vergangenheit, Zukunftsmöglichkeiten sowie soziale und materielle Strukturen sind mitbestimmend (sie determinieren den Sinn nur nicht). Aussage 3 ist falsch: Buber betont die dialogische Ich-Du-Begegnung und Anerkennung des Anderen, kein korrigierend-steuerndes Eingreifen. Aussage 4 ist richtig: Wahl und Entscheidung sind unumgänglich (vgl. Beispiel «Thelma»)."
    },
    {
      id: "q22",
      blockId: "b3",
      type: "multi",
      question: "Welche vier Begriffe sind Aspekte des subjektiven Erlebens? (Typ N: Wähle genau 4 Antworten)",
      options: [
        "Gefühle",
        "Bewertungsbedingungen",
        "Sinneswahrnehmungen",
        "Fremdbeobachtungen",
        "Körperempfindungen",
        "Diagnostik",
        "Gedanken",
        "Feedback von anderen"
      ],
      correctIndices: [0, 2, 4, 6],
      hint: "Wähle ausschliesslich jene vier Phänomene, die zur inneren Erfahrungswelt (E) der Person selbst gehören – keine äusseren Einschätzungen.",
      explanation: "Die vier Aspekte des subjektiven Erlebens sind Gefühle, Sinneswahrnehmungen, Körperempfindungen und Gedanken (Kognition; im Inkongruenzmodell zudem Bild). Bewertungsbedingungen, Fremdbeobachtungen, Diagnostik und Feedback von anderen betreffen hingegen Aussen- oder Bewertungsperspektiven."
    },
    {
      id: "q23",
      blockId: "b3",
      type: "atyp",
      question: "Wie wird die phänomenologische Grundhaltung der Humanistischen Psychotherapie beschrieben? (Typ A+)",
      options: [
        "Der Mensch trägt eine Tendenz zur Selbstaktualisierung in sich, worauf der therapeutische Prozess vertrauen kann.",
        "Der Mensch ist mehr als die Summe seiner Teile und daher in seiner Gesamtheit zu erfassen.",
        "Der Mensch steht in seiner subjektiven Bedeutungsgebung im Zentrum des psychotherapeutischen Verstehens, Erklärens und Handelns.",
        "Der Mensch kann sich im Rahmen von Psychotherapie entwickeln, wenn die notwendigen und hinreichenden Bedingungen nach Carl Rogers erfüllt sind."
      ],
      correctIndex: 2,
      hint: "Ordne die vier Optionen präzise den jeweiligen Konzepten zu: Organismische Theorie, Holismus, Phänomenologie und Therapietheorie.",
      explanation: "Die phänomenologische Grundhaltung stellt den Menschen in seiner subjektiven Bedeutungsgebung ins Zentrum. Option A beschreibt die Selbstaktualisierungstendenz, Option B den Holismus und Option D Rogers' Therapietheorie."
    },
    {
      id: "q24",
      blockId: "b3",
      type: "atyp",
      question: "Im Vergleich zum Behaviorismus und zur Tiefenpsychologie geht es in der Humanistischen Psychologie um folgenden Fokus: (Typ A+)",
      options: [
        "Subjektive Sinnkonstruktionen",
        "Objektives Messen und Beurteilen",
        "Objektive Analyse und Deutung",
        "Subjektive Selbstbeherrschung"
      ],
      correctIndex: 0,
      hint: "Welche Option entspricht dem phänomenologischen Fokus auf die innere Bedeutungswelt statt äusserer Messung oder Deutung?",
      explanation: "In der Humanistischen Psychologie stehen subjektive Sinnkonstruktionen im Zentrum, während der Behaviorismus auf objektives Messen/Beurteilen und die Tiefenpsychologie stärker auf Analyse und Deutung setzt."
    },
    {
      id: "q25",
      blockId: "b3",
      type: "atyp",
      question: "Was ist der «innere Bezugsrahmen» («internal frame of reference») des Menschen nach Carl Rogers? (Typ A+)",
      options: [
        "Der gesamte Bereich der unbewussten Erfahrungen, auch «the murky zone» genannt.",
        "Der gesamte Bereich der bewussten Erfahrungen, die subjektive Realität des Menschen.",
        "Der gesamte Bereich aller gegenwärtigen inneren körperlichen Affekte des Menschen ohne Erinnerungen.",
        "Der gesamte Bereich aller von aussen beschreibbaren Eigenschaften eines Menschen."
      ],
      correctIndex: 1,
      hint: "Prüfe genau, ob dieser Bereich bewusst oder unbewusst ist und ob er auch Erinnerungen einschliesst.",
      explanation: "Der innere Bezugsrahmen umfasst alle Erfahrungen, die in einem gegebenen Moment dem Bewusstsein zugänglich sind (Empfindungen, Wahrnehmungen, Bedeutungen und Erinnerungen) – also die subjektive Realität. «The murky zone» stammt hingegen aus Gendlins Focusing für vorsymbolische Körperempfindungen."
    },
    {
      id: "q26",
      blockId: "b3",
      type: "atyp",
      question: "Aus welcher Schule ging die Gestaltpsychologie hervor? (Typ A+)",
      options: [
        "Aus der Berner Schule",
        "Aus der Berliner Schule",
        "Aus der Wiener Schule",
        "Keine Antwort ist richtig"
      ],
      correctIndex: 1,
      hint: "Denke an die in den 1920er Jahren international berühmte deutsche Forschungsstätte von Wertheimer, Köhler, Koffka und Lewin.",
      explanation: "Die Gestaltpsychologie ging aus der Berliner Schule hervor (u. a. Kurt Koffka, Max Wertheimer, Wolfgang Köhler, Kurt Goldstein, Hans Gruhle und Kurt Lewin), die in den 1930er Jahren unter dem Nationalsozialismus zerschlagen wurde."
    },
    {
      id: "q27",
      blockId: "b3",
      type: "atyp",
      question: "Welche Aussage zur Selbstaktualisierungstendenz und zum daraus abgeleiteten Prinzip der Nicht-Direktivität trifft zu? (Typ A+)",
      options: [
        "Die Selbstaktualisierungstendenz gilt ausschliesslich für Pflanzen wie Kartoffeln, nicht für Menschen.",
        "Nicht-Direktivität bedeutet, dass in der HPT niemals Zielvereinbarungen getroffen oder Interventionen angeboten werden dürfen.",
        "Die Selbstaktualisierungstendenz ist ein Teil der allgemeinen organismischen Aktualisierungstendenz; Nicht-Direktivität schliesst Zielvereinbarungen oder Interventionsangebote ausdrücklich nicht aus.",
        "Durch das Prinzip der Nicht-Direktivität übernimmt die Therapeutenperson die aktive Steuerung vorgegebener Lernprozesse."
      ],
      correctIndex: 2,
      hint: "Achte auf das Verhältnis von AT zu SAT sowie auf das ausdrückliche «CAVE» auf der Folie zur Nicht-Direktivität.",
      explanation: "Die Selbstaktualisierungstendenz (SAT) ist ein Teil der allgemeinen organismischen Aktualisierungstendenz (AT) für den menschlichen Organismus. Nicht-Direktivität vertraut auf Selbstorganisation und Selbstheilung, heisst aber ausdrücklich nicht, dass keine Zielvereinbarungen getroffen oder Interventionen angeboten werden können."
    },
    {
      id: "q28",
      blockId: "b3",
      type: "kprim",
      question: "Prüfe folgende Aussagen zum Wechselspiel von Implizit-Erahntem und Explizit-Symbolisiertem sowie zum Inkongruenzmodell. Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Das Selbstkonzept (SK) ist im personzentrierten Inkongruenzmodell per Definition bewusst.",
          isTrue: true
        },
        {
          text: "Das Steckenbleiben in rein körperlichen Affekten ohne Symbolisierung (z. B. Flashbacks) führt zu Spannungen und auf Dauer zu Symptomen.",
          isTrue: true
        },
        {
          text: "Das Steckenbleiben in abgehobenen Sprechblasen ohne Erlebensbezug (z. B. Intellektualisierung) gilt als Zeichen vollständiger Kongruenz.",
          isTrue: false
        },
        {
          text: "Je grösser die Überschneidung zwischen Selbstkonzept (SK) und Erfahrung (E) ist, desto mehr Erfahrung kann vollständig symbolisiert werden.",
          isTrue: true
        }
      ],
      hint: "Erinnere dich an die beiden sich überlappenden Kreise (SK und E) und die beiden gegensätzlichen klinischen Beispiele (Flashbacks vs. Intellektualisierung).",
      explanation: "Aussage 1, 2 und 4 sind richtig (SK ist per Definition bewusst; grosse Überlappung von SK und E bedeutet, dass viel Erfahrung symbolisiert werden kann; reine körperliche Affekte wie Flashbacks erzeugen Inkongruenz). Aussage 3 ist falsch: Auch abgehobene Sprechblasen (Intellektualisierung) sind eine Form von Inkongruenz und führen auf Dauer zu Symptomen."
    },
    {
      id: "q29",
      blockId: "b3",
      type: "atyp",
      question: "Welche Aussage zu Holismus und Gestaltpsychologie ist FALSCH? (Typ A-)",
      options: [
        "Das Kernprinzip nach Christian von Ehrenfels (1890) lautet: «Das Ganze ist etwas anderes als die Summe der Teile».",
        "Optische Täuschungen und das Melodie-Beispiel zeigen die Kontextabhängigkeit menschlicher Wahrnehmung.",
        "Die physische Welt (z. B. Atome) unterscheidet sich von der phänomenalen Welt (z. B. Farben, Gerüche, Töne in der Wahrnehmung).",
        "Atomismus und Reduktionismus bilden das zentrale Arbeitsprinzip der ganzheitlichen Humanistischen Psychotherapie."
      ],
      correctIndex: 3,
      hint: "Suche die einzige Aussage, die Holismus mit seinem direkten Gegenbegriff verwechselt (Typ A-).",
      explanation: "Atomismus und Reduktionismus (isolierte Analyse von Einzelelementen) sind ausdrücklich das Gegenteil von Holismus und Gestaltpsychologie. Die anderen drei Aussagen geben die Folieninhalte exakt wieder."
    },
    {
      id: "q30",
      blockId: "b3",
      type: "kprim",
      question: "Prüfe folgende Aussagen zum Konzept der Begegnung (Dialogphilosophie) und zur Nachsymbolisierung. Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Der Leitsatz «Nur am Du kann man zum Ich werden» wird Martin Buber und Jacob Levi Moreno (1923) zugeschrieben.",
          isTrue: true
        },
        {
          text: "In der Begegnung verschmelzen Therapeutenperson und Klientenperson miteinander, damit keine Andersheit mehr besteht.",
          isTrue: false
        },
        {
          text: "Bleiben empathische Symbolisierungen in der Entwicklung chronisch aus (z. B. «Männer weinen nicht»), entstehen Inkongruenzen und psychische Störungen.",
          isTrue: true
        },
        {
          text: "In der HPT unterstützen Therapeut*innen die Nachsymbolisierung unverstandener, virulenter Erlebensdynamiken aus Körper oder autobiografischem Gedächtnis.",
          isTrue: true
        }
      ],
      hint: "Prüfe genau, wie Kriz (2023) den Umgang mit dem «Fremden» bzw. dem «Anderen» in der Begegnung beschreibt.",
      explanation: "Aussagen 1, 3 und 4 sind richtig. Aussage 2 ist falsch: In der Begegnung wird der andere ausdrücklich weiterhin als «ein Anderer» anerkannt – es gibt kein Verschmelzen."
    },
    {
      id: "q31",
      blockId: "b4",
      type: "atyp",
      question: "Im Personzentrierten Ansatz von Carl Rogers gibt es mehrere Erklärungsmechanismen für die konstruktive Persönlichkeitsveränderung im Rahmen von Psychotherapie. Welcher gehört NICHT dazu? (Typ A-)",
      options: [
        "Verändern durch Verstehen (Empathie)",
        "Verändern durch Verstärken (Konfrontation)",
        "Verändern durch Anerkennen (bedingungslose Wertschätzung)",
        "Verändern durch Begegnen (Kongruenz)"
      ],
      correctIndex: 1,
      hint: "Verknüpfe die drei Basisvariablen von Rogers mit ihren drei Verben – welcher vierte Begriff passt überhaupt nicht zum personzentrierten Vorgehen?",
      explanation: "Die drei personzentrierten Erklärungsmechanismen lauten: Verändern durch Verstehen (Empathie), Verändern durch Anerkennen (bedingungslose Wertschätzung) und Verändern durch Begegnen (Kongruenz). «Verändern durch Verstärken (Konfrontation)» gehört nicht dazu."
    },
    {
      id: "q32",
      blockId: "b4",
      type: "atyp",
      question: "Wie sollte der Prozess der Empathie / des empathischen Einfühlens idealerweise aus therapeutischer Sicht ablaufen? Der Prozess der Empathie besteht darin, sich in die andere Person einzufühlen... (Typ A+)",
      options: [
        "...indem man sich mit ihr identifiziert.",
        "...so dass man die andere Person nachspielen kann.",
        "...als ob man die andere Person ist.",
        "...um die andere Person zu werden."
      ],
      correctIndex: 2,
      hint: "Welche zentrale Bedingung (in Anführungszeichen bei Höger, 2012) darf beim Einfühlen niemals verloren gehen?",
      explanation: "Nach Höger (2012, S. 115) besteht Empathie darin, den inneren Bezugsrahmen eines anderen genau wahrzunehmen, «als ob man die andere Person sei, jedoch ohne jemals die 'Als-ob'-Bedingung zu verlieren» – ohne Identifikation oder Verschmelzung."
    },
    {
      id: "q33",
      blockId: "b4",
      type: "atyp",
      question: "Was entspricht NICHT dem Vorgehen des Psychodramas nach Jacob Levi Moreno? (Typ A-)",
      options: [
        "Fokus auf das Handeln",
        "Techniken wie z. B. Rollenspiele, Spiegeln und Doppeln",
        "Leiterzentrierte, dirigistische Führung",
        "Lösungsorientiertheit"
      ],
      correctIndex: 2,
      hint: "Denke an die klare Abgrenzung der Vorlesung gegenüber der Aufstellungsarbeit nach Hellinger.",
      explanation: "Im Psychodrama hat immer die Protagonist*in bzw. Klient*in die Führung – ausdrücklich nicht manipulativ, leiterzentriert oder dirigistisch (wie z. B. bei Hellinger). Handlungsfokus, Lösungsorientiertheit sowie Rollenspiele, Spiegeln und Doppeln sind dagegen typisch."
    },
    {
      id: "q34",
      blockId: "b4",
      type: "atyp",
      question: "Es gibt drei Wege zum Sinn des Lebens nach Viktor Frankl. Welcher gehört NICHT dazu? (Typ A-)",
      options: [
        "Etwas erschaffen",
        "Etwas Wertvolles erleben und bezeugen",
        "Eine Einstellung leben und vorleben",
        "Etwas haben / besitzen"
      ],
      correctIndex: 3,
      hint: "Prüfe die Grafik auf der Folie zur Existenzanalyse: Welcher materielle Aspekt ist dort nicht aufgeführt?",
      explanation: "Die drei Wege zum Sinn nach Viktor Frankl sind: (1) etwas erschaffen, (2) etwas Wertvolles erleben und bezeugen und (3) eine Einstellung leben und vorleben. «Etwas haben/besitzen» gehört nicht dazu."
    },
    {
      id: "q35",
      blockId: "b4",
      type: "kprim",
      question: "Prüfe folgende Aussagen zur Gestalttherapie. Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Fritz Perls prägte den direktiv-konfrontativen Westküsten-Stil, während Laura (Lore) Perls den empathisch-beziehungsfokussierten Ostküsten-Stil vertrat.",
          isTrue: true
        },
        {
          text: "Zentrale Konzepte der Gestalttherapie sind «Kontakt» an der Kontaktgrenze (Ich-Grenze) sowie das Figur-Grund-Verhältnis.",
          isTrue: true
        },
        {
          text: "Zu den typischen Techniken gehören Gestalt-Dialog (leerer Stuhl), Wiederholen und Verstärken, Umkehrung sowie szenische Darstellung.",
          isTrue: true
        },
        {
          text: "Die Leitidee der Gestalttherapie lautet «Damals und Dort» und schliesst konfrontative Bewusstwerdungsangebote grundsätzlich aus.",
          isTrue: false
        }
      ],
      hint: "Überprüfe die berühmte englische Leitidee («I and Thou, ...») und das Prinzip «support and skillfull frustration».",
      explanation: "Aussagen 1, 2 und 3 sind richtig. Aussage 4 ist falsch: Die Leitidee lautet «I and Thou, Here and Now!» (Ich und Du, Hier und Jetzt), und die Gestalttherapie arbeitet nach dem Prinzip «support and skillfull frustration» durchaus auch in einem konfrontativen Arbeitsstil."
    },
    {
      id: "q36",
      blockId: "b4",
      type: "atyp",
      question: "Welche Aussage zu den Elementen, Phasen und Techniken des Psychodramas (Moreno) ist korrekt? (Typ A+)",
      options: [
        "Beim «Doppeln» übernimmt die Gruppenleitung die autoritäre Deutung der gesamten Familiengeschichte.",
        "Der strukturierte Ablauf besteht aus Erwärmungs-/Initialphase, Aktions-/Handlungsphase und Integrations-/Abschlussphase (z. B. Sharing).",
        "Psychodrama kann ausschliesslich in grossen Gruppen und niemals in der Einzelpsychotherapie mit Gegenständen eingesetzt werden.",
        "Soziometrie bezeichnet das Ignorieren von Symptomen bei hypochondrischen Ängsten."
      ],
      correctIndex: 1,
      hint: "Prüfe die drei Phasen in der richtigen Reihenfolge sowie die korrekten Definitionen von Doppeln und Soziometrie.",
      explanation: "Der Ablauf im Psychodrama umfasst Erwärmungs-/Initialphase, Aktions-/Handlungsphase und Integrations-/Abschlussphase (mit Gruppenfeedback/Sharing). Doppeln bedeutet Gefühle in Ich-Form für den Klienten auszudrücken; Einzeltherapie mit Gegenständen ist möglich; Soziometrie erfasst Gruppenstrukturen."
    },
    {
      id: "q37",
      blockId: "b4",
      type: "kprim",
      question: "Prüfe folgende Aussagen zur Körperpsychotherapie. Beurteile jede Aussage als Richtig (true) oder Falsch (false).",
      statements: [
        {
          text: "Als Begründer der Körperpsychotherapie gilt Wilhelm Reich, der ab den 1930er Jahren mit direkter Körperarbeit (Vegetotherapie) arbeitete.",
          isTrue: true
        },
        {
          text: "Verfahren wie Alexandertechnik und die Feldenkrais-Methode gelten als reine Körpertherapien ohne psychotherapeutischen Fokus und werden von der Körperpsychotherapie abgegrenzt.",
          isTrue: true
        },
        {
          text: "Gemäss der Theorie können anhaltender Stress und Gefühlsabwehr (z. B. flache Atmung gegen Trauer oder Wut) zu chronischen Muskelverspannungen und Blockaden führen.",
          isTrue: true
        },
        {
          text: "Körperpsychotherapeutische Interventionen umfassen ausschliesslich direkte Berührungen und schliessen Atem- oder Achtsamkeitsübungen ohne Berührung aus.",
          isTrue: false
        }
      ],
      hint: "Prüfe die fünf Interventionsgruppen der Körperpsychotherapie auf Folie 65 (inkl. Übungen ohne Berührung).",
      explanation: "Aussagen 1, 2 und 3 sind richtig. Aussage 4 ist falsch: Zu den körperpsychotherapeutischen Interventionen gehören ausdrücklich auch Körperübungen ohne Berührung (z. B. Achtsamkeits- und Atemübungen), Entspannungstechniken, Entladungstechniken, haltgebende Interventionen und körperorientierte Rollenspiele."
    },
    {
      id: "q38",
      blockId: "b4",
      type: "atyp",
      question: "Welche Zuordnung von Methode und Indikation in der Existenzanalyse / Logotherapie (Frankl / Längle) stimmt? (Typ A+)",
      options: [
        "Dereflexion wird bei Erwartungsangst eingesetzt (Symptome herbeiwünschen); Paradoxe Intention bei Hyperreflexion (Symptome ignorieren).",
        "Dereflexion wird bei Hyperreflexion eingesetzt (z. B. hypochondrische Ängste: Symptome ignorieren); Paradoxe Intention bei Erwartungsangst (befürchtete Symptome herbeiwünschen).",
        "Noogene Neurose bezeichnet eine Entladungstechnik zur Lösung körperlicher Muskelblockaden.",
        "Die vier Grundmotivationen nach Längle lauten: Messen, Deuten, Konditionieren und Konfrontieren."
      ],
      correctIndex: 1,
      hint: "Verknüpfe «Hyperreflexion» mit der sprachlich verwandten Methode und «Erwartungsangst» mit dem paradoxen Herbeiwünschen.",
      explanation: "Dereflexion zielt auf Hyperreflexion (z. B. hypochondrische Ängste -> Symptome ignorieren), während Paradoxe Intention bei Erwartungsangst eingesetzt wird (befürchtete Symptome herbeiwünschen). Die 4 Grundmotivationen lauten Welt (können), Leben (mögen), Selbstsein (dürfen) und Sinn/Werden (sollen)."
    },
    {
      id: "q39",
      blockId: "b4",
      type: "atyp",
      question: "Welche Aussage charakterisiert die Emotionsfokussierte Psychotherapie (EFT, u. a. Leslie Greenberg) korrekt? (Typ A+)",
      options: [
        "Sekundäre Emotionen wie Ärger oder Wut verdecken oft zugrundeliegende primäre Emotionen wie Angst oder Verletzung; der Fokus liegt auf dem unmittelbaren Erleben statt im «darüber sprechen».",
        "EFT konzentriert sich ausschliesslich auf das sachliche Reden über Emotionen, um direktes emotionales Erleben zu vermeiden.",
        "Primäre Emotionen sind stets maladaptive Sekundärreaktionen, die vollständig unterdrückt werden müssen.",
        "EFT wurde von Wilhelm Reich als Alternative zur Bioenergetik entwickelt und verzichtet auf empirische RCT-Studien."
      ],
      correctIndex: 0,
      hint: "Prüfe den Unterschied zwischen primären und sekundären Emotionen sowie das Verhältnis von Erleben versus «darüber sprechen».",
      explanation: "In der EFT (u. a. Rice, Elliott, van Balen, Greenberg – mit zahlreichen RCT-Studien) stehen unmittelbares Erleben (nicht «darüber sprechen»), emotionale Schemata, die Entschlüsselung sekundärer Emotionen, die Aktivierung adaptiver primärer Emotionen sowie die Arbeit am «inneren Kritiker» im Zentrum."
    },
    {
      id: "q40",
      blockId: "b4",
      type: "multi",
      question: "Welche vier Begriffe gehören zur Focusing-Methode nach Gene Gendlin? (Typ N: Wähle genau 4 Antworten)",
      options: [
        "Felt Sense",
        "Soziometrie",
        "Felt Shift",
        "Paradoxe Intention",
        "Clearing a Space (Einen Raum schaffen)",
        "Westküsten-Stil",
        "Resonating (Vergleich)",
        "Noogene Neurose"
      ],
      correctIndices: [0, 2, 4, 6],
      hint: "Filtere die Begriffe aus Psychodrama, Gestalttherapie und Existenzanalyse heraus, sodass nur Kernbegriffe und Schritte des Focusing übrig bleiben.",
      explanation: "Felt Sense, Felt Shift, Clearing a Space (Schritt 1) und Resonating (Schritt 4) gehören zum Focusing nach Gene Gendlin (weitere Schritte: Handle, Asking, Receiving). Soziometrie stammt aus dem Psychodrama, Westküsten-Stil aus der Gestalttherapie sowie Paradoxe Intention und Noogene Neurose aus der Existenzanalyse."
    }
  ]
};
