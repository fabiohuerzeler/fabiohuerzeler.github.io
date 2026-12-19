/* ICD-10 Voll-Diagnostik (WHO Blue Book, Kapitel V(F)) — Blöcke F60–F69 & F70–F79 (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  window.ICD10_FULL_DATA.blocks.push(
    {
      id: "F60-F69",
      code: "F60–F69",
      name: "Persönlichkeits- und Verhaltensstörungen",
      enName: "Disorders of adult personality and behaviour",
      color: "#9333EA",
      bg: "#F3E8FF",
      summary: "Tief verwurzelte, anhaltende Persönlichkeitsstörungen (F60–F61), Persönlichkeitsänderungen (F62), Impulskontrollstörungen (F63), Geschlechtsidentitäts-/Sexualpräferenzstörungen (F64–F66) und artifizielle Störung (F68)."
    },
    {
      id: "F70-F79",
      code: "F70–F79",
      name: "Intelligenzminderung",
      enName: "Mental retardation",
      color: "#0D9488",
      bg: "#CCFBF1",
      summary: "Stehenbleiben oder unvollständige Entwicklung der geistigen Fähigkeiten (Kognition, Sprache, Motorik, Sozialkompetenz) mit IQ-Bereichen und 4. Stelle für Verhaltensstörungen."
    }
  );

  function f60GeneralGroup(prefix) {
    return {
      id: prefix + "_gen",
      title: "Allgemeine F60-Kriterien für Persönlichkeitsstörungen (alle 6 Kriterien a–f erforderlich)",
      rule: "all",
      note: "WHO ICD-10: Diagnose einer Persönlichkeitsstörung ist vor dem 16./17. Lebensjahr in der Regel unangemessen; alle 6 allgemeinen Kriterien müssen erfüllt sein.",
      items: [
        { id: "a", text: "(a) Deutliche Unausgeglichenheit in den Einstellungen und im Verhalten in mehreren Funktionsbereichen (Affektivität, Antrieb, Impulskontrolle, Wahrnehmen/Denken sowie Beziehungsgestaltung zu anderen)" },
        { id: "b", text: "(b) Das auffällige Verhaltensmuster ist andauernd und gleichförmig und nicht auf Episoden psychischer Krankheiten begrenzt" },
        { id: "c", text: "(c) Das auffällige Verhaltensmuster ist tiefgreifend und in vielen persönlichen und sozialen Situationen eindeutig unpassend" },
        { id: "d", text: "(d) Die Störungen beginnen immer in der Kindheit oder Jugend und manifestieren sich auf Dauer im Erwachsenenalter" },
        { id: "e", text: "(e) Die Störung führt zu deutlichem subjektivem Leiden (manchmal erst im späteren Verlauf)" },
        { id: "f", text: "(f) Die Störung ist meistens (aber nicht immer) mit deutlichen Einschränkungen der beruflichen und sozialen Leistungsfähigkeit verbunden" }
      ]
    };
  }

  function f60ExclGroup(prefix) {
    return {
      id: prefix + "_excl",
      title: "Ausschlusskriterien",
      rule: "exclude",
      items: [
        { id: "ex1", text: "Direkte Folge einer Hirnschädigung oder -erkrankung (→ F07.0 Organische Persönlichkeitsstörung)" },
        { id: "ex2", text: "Persönlichkeitsänderung erst im Erwachsenenalter nach Extrembelastung oder psychischer Erkrankung (→ F62)" }
      ]
    };
  }

  function f7xBehavSpec() {
    return [
      {
        id: "f7_4",
        label: "4. Stelle · Ausmass begleitender Verhaltensstörungen",
        options: [
          { suffix: "", label: "Ohne 4. Stelle" },
          { suffix: ".0", label: ".0 · Keine oder geringe Verhaltensstörung" },
          { suffix: ".1", label: ".1 · Deutliche Verhaltensstörung, die Beobachtung oder Behandlung erfordert" },
          { suffix: ".8", label: ".8 · Sonstige Verhaltensstörung" },
          { suffix: ".9", label: ".9 · Ohne Angabe einer Verhaltensstörung" }
        ]
      }
    ];
  }

  var F60_F79 = [
    /* ===================== F60–F69 ===================== */
    {
      code: "F60.0",
      block: "F60-F69",
      name: "Paranoide Persönlichkeitsstörung",
      enName: "Paranoid personality disorder",
      duration: "Seit Kindheit/Jugend, überdauernd im Erwachsenenalter",
      summary: "Tiefgreifendes Misstrauen, übertriebene Empfindlichkeit gegenüber Zurückweisung, Nachtragendsein, Verdrehen neutraler Handlungen als feindselig und streitsüchtiges Beharren auf eigenen Rechten.",
      groups: [
        f60GeneralGroup("f600"),
        {
          id: "f600_tr",
          title: "Spezifische Merkmale (mind. 3 von 7 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Übertriebene Empfindlichkeit gegenüber Rückschlägen und Zurücksetzungen" },
            { id: "b", text: "(b) Neigung, ständig Groll zu hegen (z.B. Beleidigungen, Verletzungen oder Missachtungen nicht zu verzeihen)" },
            { id: "c", text: "(c) Misstrauen und eine anhaltende Tendenz, Erlebtes zu verdrehen, indem neutrale oder freundliche Handlungen anderer als feindlich oder verächtlich missgedeutet werden" },
            { id: "d", text: "(d) Streitsüchtiges und beharrliches, situationsunangemessenes Bestehen auf eigenen Rechten" },
            { id: "e", text: "(e) Wiederholtes, unberechtigtes Misstrauen hinsichtlich der sexuellen Treue des Ehe- oder Sexualpartners" },
            { id: "f", text: "(f) Tendenz zu überhöhtem Selbstwertgefühl, das sich in ständiger Selbstbezogenheit äussert" },
            { id: "g", text: "(g) Beschäftigung mit unbegründeten «Verschwörungstheorien» zur Erklärung von Ereignissen in der näheren Umgebung oder weltweit" }
          ]
        },
        f60ExclGroup("f600")
      ],
      includes: ["Expansiv-paranoide Persönlichkeitsstörung", "Fanatische Persönlichkeitsstörung", "Querulatorische Persönlichkeitsstörung", "Sensitiv-paranoide Persönlichkeitsstörung"],
      excludes: ["Wahnhafte Störung (F22.0)", "Paranoide Schizophrenie (F20.0)"],
      dd: [
        { code: "F22.0", note: "Anhaltende wahnhafte Störung: fixierter Wahn statt blossem Misstrauens-Persönlichkeitsstil." },
        { code: "F21", note: "Schizotype Störung: magisches Denken, Exzentrik und Wahrnehmungsanomalien." }
      ],
      codingNotes: "In den ICD-10 Forschungskriterien (DCR) werden ≥ 4 von 7 Merkmalen gefordert; das WHO Blue Book (klinische Leitlinien) verlangt mindestens 3.",
      keywords: ["paranoide Persönlichkeitsstörung", "Misstrauen", "nachtragend", "Querulant", "Eifersucht", "F60.0"]
    },
    {
      code: "F60.1",
      block: "F60-F69",
      name: "Schizoide Persönlichkeitsstörung",
      enName: "Schizoid personality disorder",
      duration: "Seit Kindheit/Jugend, überdauernd im Erwachsenenalter",
      summary: "Rückzug von affektiven, sozialen und anderen Kontakten mit übermässiger Vorliebe für Fantasie, einzelgängerisches Verhalten und in sich gekehrte Zurückhaltung; eingeschränkte Fähigkeit, Gefühle auszudrücken und Freude zu erleben.",
      groups: [
        f60GeneralGroup("f601"),
        {
          id: "f601_tr",
          title: "Spezifische Merkmale (mind. 3 von 9 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Wenige oder gar keine Tätigkeiten bereiten Freude" },
            { id: "b", text: "(b) Emotionale Kühle, Distanziertheit oder abgeflachte Affektivität" },
            { id: "c", text: "(c) Eingeschränkte Fähigkeit, warme, zärtliche Gefühle oder auch Ärger anderen gegenüber zu zeigen" },
            { id: "d", text: "(d) Anscheinende Gleichgültigkeit gegenüber Lob oder Kritik" },
            { id: "e", text: "(e) Wenig Interesse an sexuellen Erfahrungen mit einer anderen Person (unter Berücksichtigung des Alters)" },
            { id: "f", text: "(f) Fast durchgängige Bevorzugung einzelgängerischer Beschäftigungen" },
            { id: "g", text: "(g) Übermässige Inanspruchnahme durch Fantasien und Introspektion" },
            { id: "h", text: "(h) Fehlen enger Freunde oder vertrauensvoller Beziehungen (oder höchstens eine) und fehlender Wunsch nach solchen Beziehungen" },
            { id: "i", text: "(i) Deutliche Unempfindlichkeit gegenüber geltenden sozialen Normen und Konventionen" }
          ]
        },
        f60ExclGroup("f601")
      ],
      includes: ["Schizoide Persönlichkeit"],
      excludes: ["Asperger-Syndrom (F84.5)", "Schizotype Störung (F21)", "Schizophrenia simplex (F20.6)"],
      dd: [
        { code: "F60.6", note: "Ängstlich-vermeidende Persönlichkeitsstörung: wünscht sich Nähe, vermeidet aber aus Angst vor Ablehnung (Schizoide wünschen kaum Nähe)." },
        { code: "F84.5", note: "Asperger-Syndrom: frühe Entwicklung stereotyper Sonderinteressen und nonverbale Kommunikationsstörung." }
      ],
      codingNotes: "Wichtiges Abgrenzungsmerkmal zu F60.6: fehlender Wunsch nach engen Beziehungen vs. Angst vor Zurückweisung.",
      keywords: ["schizoide Persönlichkeitsstörung", "Einzelgänger", "emotionale Kühle", "distanziert", "F60.1"]
    },
    {
      code: "F60.2",
      block: "F60-F69",
      name: "Dissoziale Persönlichkeitsstörung",
      enName: "Dissocial personality disorder",
      duration: "Seit Jugend/frühem Erwachsenenalter (oft Störung des Sozialverhaltens in der Kindheit)",
      summary: "Grosse Diskrepanz zwischen Verhalten und geltenden sozialen Normen: herzloses Unbeteiligtsein gegenüber Gefühlen anderer, Verantwortungslosigkeit, geringe Frustrationstoleranz, mangelndes Schuldbewusstsein und Unfähigkeit, aus negativen Erfahrungen zu lernen.",
      groups: [
        f60GeneralGroup("f602"),
        {
          id: "f602_tr",
          title: "Spezifische Merkmale (mind. 3 von 6 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Herzloses Unbeteiligtsein gegenüber den Gefühlen anderer" },
            { id: "b", text: "(b) Deutliche und andauernde Haltung von Verantwortungslosigkeit und Missachtung sozialer Normen, Regeln und Verpflichtungen" },
            { id: "c", text: "(c) Unfähigkeit zur Aufrechterhaltung dauerhafter Beziehungen, obwohl keine Schwierigkeiten bestehen, sie einzugehen" },
            { id: "d", text: "(d) Sehr geringe Frustrationstoleranz und niedrige Schwelle für aggressives, auch gewalttätiges Verhalten" },
            { id: "e", text: "(e) Fehlendes Schuldbewusstsein oder Unfähigkeit, aus negativen Erfahrungen (insbesondere Bestrafung) zu lernen" },
            { id: "f", text: "(f) Deutliche Neigung, andere zu beschuldigen oder plausible Rationalisierungen für das Verhalten anzubieten, das die Person in Konflikt mit der Gesellschaft gebracht hat" }
          ]
        },
        f60ExclGroup("f602")
      ],
      includes: ["Antisoziale Persönlichkeitsstörung", "Amoralische / asoziale / psychopathische / soziopathische Persönlichkeitsstörung"],
      excludes: ["Störungen des Sozialverhaltens im Kindes-/Jugendalter (F91)", "Emotional instabile Persönlichkeitsstörung (F60.3)"],
      dd: [
        { code: "F91.1", note: "Störung des Sozialverhaltens: bei Kindern/Jugendlichen < 18 Jahre (stützt später F60.2, ist aber nach ICD-10 keine zwingende Vorbedingung!)." },
        { code: "F60.30", note: "Impulsiver Typ der emotional instabilen Persönlichkeitsstörung: Impulsdurchbrüche ohne tiefgreifende Herzlosigkeit/Normverachtung." }
      ],
      codingNotes: "Anhaltende Reizbarkeit ist ein begleitendes Merkmal. Eine Störung des Sozialverhaltens in der Kindheit stützt die Diagnose, ist nach WHO ICD-10 aber nicht obligat.",
      keywords: ["dissozial", "antisozial", "Psychopathie", "Soziopathie", "Normverletzung", "fehlendes Schuldbewusstsein", "F60.2"]
    },
    {
      code: "F60.30",
      block: "F60-F69",
      name: "Emotional instabile Persönlichkeitsstörung: Impulsiver Typ",
      enName: "Emotionally unstable personality disorder: impulsive type",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Ausgeprägte Tendenz, Impulse ohne Berücksichtigung von Konsequenzen auszuleben, zusammen mit unvorhersehbarer, launenhafter Stimmung, emotionaler Instabilität und mangelnder Impulskontrolle (Ausbrüche von Gewalt/Drohverhalten bei Kritik).",
      groups: [
        f60GeneralGroup("f6030"),
        {
          id: "f6030_tr",
          title: "Spezifische Merkmale Impulsiver Typ (mind. 3 von 5 erforderlich, darunter zwingend Impuls-/Gewaltneigung)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Deutliche Tendenz, unerwartet und ohne Berücksichtigung der Konsequenzen zu handeln" },
            { id: "b", text: "(b) Deutliche Tendenz zu streitsüchtigem Verhalten und zu Konflikten mit anderen, insbesondere wenn impulsive Handlungen unterbunden oder getadelt werden" },
            { id: "c", text: "(c) Neigung zu Ausbrüchen von Wut oder Gewalt mit Unfähigkeit zur Kontrolle explosiven Verhaltens (Kernsymptom!)" },
            { id: "d", text: "(d) Schwierigkeiten in der Beibehaltung von Handlungen, die nicht unmittelbar belohnt werden" },
            { id: "e", text: "(e) Unbeständige und unberechenbare Stimmung" }
          ]
        },
        f60ExclGroup("f6030")
      ],
      includes: ["Aggressive / explosive Persönlichkeitsstörung"],
      excludes: ["Dissoziale Persönlichkeitsstörung (F60.2)", "Borderline-Typ (F60.31)"],
      dd: [
        { code: "F60.31", note: "Borderline-Typ: zusätzlich Identitätsstörung, chronische Leere, Angst vor Verlassenwerden, Selbstverletzung." },
        { code: "F60.2", note: "Dissoziale Persönlichkeitsstörung: fehlende Empathie und chronische Regelverletzung dominieren." }
      ],
      codingNotes: "Wenn zusätzlich ≥ 2 Borderline-Kernmerkmale erfüllt sind, direkt F60.31 codieren.",
      keywords: ["emotional instabil", "impulsiver Typ", "Wutausbrüche", "Impulskontrolle", "F60.30"]
    },
    {
      code: "F60.31",
      block: "F60-F69",
      name: "Emotional instabile Persönlichkeitsstörung: Borderline-Typ",
      enName: "Emotionally unstable personality disorder: borderline type",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Emotionale Instabilität und Impulsivität (F60.30) PLUS tiefgreifende Störungen von Selbstbild, Zielen und inneren Präferenzen, chronisches Gefühl innerer Leere, intensive aber instabile Beziehungen, Angst vor Verlassenwerden und selbstschädigendes/suizidales Verhalten.",
      groups: [
        f60GeneralGroup("f6031"),
        {
          id: "f6031_imp",
          title: "Impulsive Basismerkmale (mind. 3 von 5 erforderlich)",
          rule: "min",
          min: 3,
          items: [
            { id: "i1", text: "Deutliche Tendenz, unerwartet und ohne Berücksichtigung der Konsequenzen zu handeln" },
            { id: "i2", text: "Neigung zu streitsüchtigem Verhalten und Konflikten bei Kritik oder Begrenzung" },
            { id: "i3", text: "Neigung zu Wut- oder Gewaltausbrüchen mit mangelnder Kontrolle explosiven Verhaltens" },
            { id: "i4", text: "Schwierigkeiten, Handlungen ohne unmittelbare Belohnung durchzuhalten" },
            { id: "i5", text: "Unbeständige und launenhafte Stimmung (Affektinstabilität)" }
          ]
        },
        {
          id: "f6031_bps",
          title: "Borderline-Kernmerkmale (zusätzlich mind. 2 von 5 erforderlich)",
          rule: "min",
          min: 2,
          items: [
            { id: "b1", text: "Störungen und Unsicherheit bezüglich Selbstbild, Zielen und «inneren Präferenzen» (einschliesslich sexueller)" },
            { id: "b2", text: "Neigung, sich in intensive, aber instabile Beziehungen einzulassen, oft mit der Folge wiederholter emotionaler Krisen" },
            { id: "b3", text: "Übertriebene Bemühungen, das Verlassenwerden zu vermeiden" },
            { id: "b4", text: "Wiederholte Drohungen oder Handlungen mit Selbstbeschädigung / Suizidalität" },
            { id: "b5", text: "Anhaltende Gefühle von innerer Leere" }
          ]
        },
        f60ExclGroup("f6031")
      ],
      includes: ["Borderline-Persönlichkeitsstörung"],
      excludes: ["Impulsiver Typ ohne Borderline-Merkmale (F60.30)", "Bipolare Störung (F31)"],
      dd: [
        { code: "F31.6", note: "Bipolare Störung: abgrenzbare Episoden (≥ Tage/Wochen), nicht primär reaktive Stimmungswechsel über Stunden." },
        { code: "F43.1", note: "PTBS / Komplexe Traumafolgestörung (häufig komorbid!)." }
      ],
      codingNotes: "Nach ICD-10 müssen neben den allgemeinen F60-Kriterien mind. 3 Merkmale des impulsiven Typs UND mind. 2 der 5 Borderline-Kernmerkmale erfüllt sein.",
      keywords: ["Borderline", "Borderline-Persönlichkeitsstörung", "Selbstverletzung", "innere Leere", "Verlassenwerden", "Identitätsstörung", "F60.31"]
    },
    {
      code: "F60.4",
      block: "F60-F69",
      name: "Histrionische Persönlichkeitsstörung",
      enName: "Histrionic personality disorder",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Oberflächliche und labile Affektivität, Dramatisierung, Theatralik, Suggestibilität, ständiges Verlangen nach Anerkennung/Aufmerksamkeit und unangemessen verführerisches Verhalten.",
      groups: [
        f60GeneralGroup("f604"),
        {
          id: "f604_tr",
          title: "Spezifische Merkmale (mind. 3 von 6 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Dramatisierung bezüglich der eigenen Person, theatralisches Verhalten, übertriebener Ausdruck von Gefühlen" },
            { id: "b", text: "(b) Suggestibilität, leichte Beeinflussbarkeit durch andere Personen oder Umstände" },
            { id: "c", text: "(c) Oberflächliche und labile Affektivität" },
            { id: "d", text: "(d) Andauerndes Verlangen nach Aufregung, Anerkennung durch andere und nach Aktivitäten, bei denen die betreffende Person im Mittelpunkt der Aufmerksamkeit steht" },
            { id: "e", text: "(e) Unangemessen verführerisches Erscheinen oder Verhalten" },
            { id: "f", text: "(f) Übermässiges Interesse an körperlicher Attraktivität" }
          ]
        },
        f60ExclGroup("f604")
      ],
      includes: ["Hysterische Persönlichkeitsstörung", "Psychoinfantile Persönlichkeitsstörung"],
      excludes: ["Dissoziative Störungen (F44)", "Borderline-Persönlichkeitsstörung (F60.31)"],
      dd: [
        { code: "F60.31", note: "Borderline-Persönlichkeitsstörung: chronische Leere, Identitätsdiffusion und Selbstverletzung stehen stärker im Fokus." }
      ],
      codingNotes: "Begleitmerkmale sind oft Egozentrik, leichte Verletzbarkeit und manipulatives Verhalten zur Bedürfnisbefriedigung.",
      keywords: ["histrionisch", "Theatralik", "Aufmerksamkeit", "Suggestibilität", "Dramatisierung", "F60.4"]
    },
    {
      code: "F60.5",
      block: "F60-F69",
      name: "Anankastische [zwanghafte] Persönlichkeitsstörung",
      enName: "Anankastic personality disorder",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Gefühle von Zweifel, Perfektionismus, übertriebener Gewissenhaftigkeit, ständigen Kontrollen, Beschäftigung mit Details, Starrheit, Eigensinn und übermässiger Vorsicht.",
      groups: [
        f60GeneralGroup("f605"),
        {
          id: "f605_tr",
          title: "Spezifische Merkmale (mind. 3 von 8 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Übermässige Zweifel und Vorsicht" },
            { id: "b", text: "(b) Ständige Beschäftigung mit Details, Regeln, Listen, Ordnung, Organisation oder Plänen" },
            { id: "c", text: "(c) Perfektionismus, der die Fertigstellung von Aufgaben behindert" },
            { id: "d", text: "(d) Übermässige Gewissenhaftigkeit, Skrupelhaftigkeit und unverhältnismässige Leistungsbezogenheit unter Vernachlässigung von Vergnügen und zwischenmenschlichen Beziehungen" },
            { id: "e", text: "(e) Übertriebene Pedanterie und Befolgung sozialer Konventionen" },
            { id: "f", text: "(f) Rigidität und Eigensinn" },
            { id: "g", text: "(g) Unbegründetes Bestehen darauf, dass andere sich genau den eigenen Gewohnheiten unterordnen, oder unbegründete Abneigung dagegen, andere etwas machen zu lassen" },
            { id: "h", text: "(h) Andrängen beharrlicher und unerwünschter Gedanken oder Impulse" }
          ]
        },
        f60ExclGroup("f605")
      ],
      includes: ["Zwanghafte Persönlichkeitsstörung"],
      excludes: ["Zwangsstörung (F42)"],
      dd: [
        { code: "F42.2", note: "Zwangsstörung (OCD): ich-dystone Zwangsgedanken und -rituale mit innerem Widerstand (vs. ich-syntoner Perfektionismus bei F60.5)." }
      ],
      codingNotes: "Kann komorbid mit einer Zwangsstörung (F42) auftreten — dann beide codieren.",
      keywords: ["anankastisch", "zwanghafte Persönlichkeitsstörung", "Perfektionismus", "Rigidität", "Pedanterie", "F60.5"]
    },
    {
      code: "F60.6",
      block: "F60-F69",
      name: "Ängstliche (vermeidende) Persönlichkeitsstörung",
      enName: "Anxious [avoidant] personality disorder",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Andauernde Gefühle von Anspannung und Besorgtheit, Überzeugung sozial unbeholfen/minderwertig zu sein, übermässige Angst vor Kritik/Zurückweisung und Vermeidung sozialer Kontakte trotz Wunsch nach Nähe.",
      groups: [
        f60GeneralGroup("f606"),
        {
          id: "f606_tr",
          title: "Spezifische Merkmale (mind. 3 von 6 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Andauernde und umfassende Gefühle von Anspannung und Besorgtheit" },
            { id: "b", text: "(b) Überzeugung, selbst sozial unbeholfen, unattraktiv oder minderwertig im Vergleich mit anderen zu sein" },
            { id: "c", text: "(c) Übertriebene Sorge, in sozialen Situationen kritisiert oder abgelehnt zu werden" },
            { id: "d", text: "(d) Persönliche Kontakte nur, wenn Sicherheit besteht, gemocht zu werden" },
            { id: "e", text: "(e) Eingeschränkter Lebensstil wegen des Bedürfnisses nach körperlicher Sicherheit" },
            { id: "f", text: "(f) Vermeidung beruflicher oder sozialer Aktivitäten, die intensiven zwischenmenschlichen Kontakt bedingen, aus Furcht vor Kritik, Missbilligung oder Ablehnung" }
          ]
        },
        f60ExclGroup("f606")
      ],
      includes: ["Selbstunsichere / vermeidende Persönlichkeitsstörung"],
      excludes: ["Soziale Phobie (F40.1)", "Schizoide Persönlichkeitsstörung (F60.1)"],
      dd: [
        { code: "F40.1", note: "Soziale Phobie: oft spezifischer auf Leistungssituationen begrenzt (bei schwerer generalisierter sozialer Phobie hohe Überlappung)." },
        { code: "F60.1", note: "Schizoide Persönlichkeitsstörung: fehlender Wunsch nach Beziehungen." }
      ],
      codingNotes: "Überempfindlichkeit gegen Ablehnung und Kritik ist oft ein zentrales Begleitmerkmal.",
      keywords: ["ängstlich-vermeidend", "selbstunsicher", "Minderwertigkeitsgefühl", "Ablehnungsangst", "F60.6"]
    },
    {
      code: "F60.7",
      block: "F60-F69",
      name: "Abhängige (asthenische) Persönlichkeitsstörung",
      enName: "Dependent personality disorder",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Tiefgreifendes passives Anlehnen an andere Menschen bei wichtigen und unwichtigen Lebensentscheidungen, grosse Angst verlassen zu werden, Gefühle der Hilflosigkeit und Unterordnung eigener Bedürfnisse.",
      groups: [
        f60GeneralGroup("f607"),
        {
          id: "f607_tr",
          title: "Spezifische Merkmale (mind. 3 von 6 erforderlich; WHO Blue Book)",
          rule: "min",
          min: 3,
          items: [
            { id: "a", text: "(a) Bei den meisten wichtigen Lebensentscheidungen wird aktiv oder passiv an andere appelliert, die Verantwortung zu übernehmen" },
            { id: "b", text: "(b) Unterordnung eigener Bedürfnisse unter die anderer Personen, zu denen eine Abhängigkeit besteht, und unverhältnismässige Nachgiebigkeit gegenüber deren Wünschen" },
            { id: "c", text: "(c) Mangelnde Bereitschaft zur Äusserung selbst angemessener Ansprüche gegenüber Personen, von denen man abhängt" },
            { id: "d", text: "(d) Unbehagliches Gefühl beim Alleinsein aus übertriebener Angst, nicht für sich allein sorgen zu können" },
            { id: "e", text: "(e) Häufige Beschäftigung mit der Angst, von einer nahestehenden Person verlassen zu werden und auf sich selbst angewiesen zu sein" },
            { id: "f", text: "(f) Eingeschränkte Fähigkeit, Alltagsentscheidungen zu treffen, ohne ein übermässiges Mass an Ratschlägen und Bestätigungen von anderen" }
          ]
        },
        f60ExclGroup("f607")
      ],
      includes: ["Asthenische / inadäquate / passive / selbstunsicher-abhängige Persönlichkeitsstörung"],
      excludes: ["Borderline-Persönlichkeitsstörung (F60.31)"],
      dd: [
        { code: "F60.31", note: "Borderline-Persönlichkeitsstörung: reagiert auf Trennungsangst mit Wut/Instabilität statt passiver Unterordnung." }
      ],
      codingNotes: "Begleitend häufig Selbstwahrnehmung als hilflos, inkompetent und kraftlos.",
      keywords: ["abhängige Persönlichkeitsstörung", "asthenisch", "Unterordnung", "Hilflosigkeit", "Verlassenwerden", "F60.7"]
    },
    {
      code: "F60.8",
      block: "F60-F69",
      name: "Sonstige spezifische Persönlichkeitsstörungen (inkl. Narzisstische & Passiv-aggressive Persönlichkeitsstörung)",
      enName: "Other specific personality disorders (incl. narcissistic, passive-aggressive)",
      duration: "Seit Jugend, überdauernd im Erwachsenenalter",
      summary: "Persönlichkeitsstörungen, welche alle allgemeinen F60-Kriterien erfüllen, aber keiner der spezifischen Kategorien F60.0–F60.7 zugeordnet werden können (z.B. narzisstische, passiv-aggressive, exzentrische, haltlose oder unreife Persönlichkeitsstörungen).",
      groups: [
        f60GeneralGroup("f608"),
        {
          id: "f608_spec",
          title: "Spezifisches Muster (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Klar beschreibbares Persönlichkeitsmuster (z.B. Narzisstische Persönlichkeitsstörung: Grandiosität, Bedürfnis nach Bewunderung, Empathiemangel; oder Passiv-aggressive Persönlichkeitsstörung), das weder F60.0–F60.7 noch F61 (gemischte Persönlichkeitsstörung) besser entspricht" }
          ]
        },
        f60ExclGroup("f608")
      ],
      includes: ["Narzisstische Persönlichkeitsstörung", "Passiv-aggressive Persönlichkeitsstörung", "Exzentrische / haltlose / unreife / psychoneurotische Persönlichkeitsstörung"],
      excludes: ["Gemischte Persönlichkeitsstörung (F61.0)"],
      dd: [
        { code: "F61.0", note: "Gemischte Persönlichkeitsstörung: Merkmale mehrerer F60.0–F60.7-Störungen ohne klare Dominanz eines Typs." }
      ],
      codingNotes: "Wichtig für die Praxis: Die Narzisstische Persönlichkeitsstörung hat in ICD-10 keinen eigenen 4.-Stellen-Code, sondern wird unter F60.8 verschlüsselt!",
      keywords: ["narzisstische Persönlichkeitsstörung", "Narzissmus", "passiv-aggressiv", "F60.8"]
    },
    {
      code: "F61.0",
      block: "F60-F69",
      name: "Kombinierte und andere Persönlichkeitsstörungen (F61.0 gemischt / F61.1 störende Änderungen)",
      enName: "Mixed and other personality disorders",
      duration: "Anhaltend im Erwachsenenalter",
      summary: "F61.0: Persönlichkeitsstörungen mit Merkmalen mehrerer Störungen aus F60 ohne ein vorherrschendes Symptombild. F61.1: Störende Persönlichkeitsänderungen, die weder F60 noch F62 zuzuordnen sind.",
      groups: [
        f60GeneralGroup("f610"),
        {
          id: "f610_spec",
          title: "Spezifische Kriterien (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Deutliche, beeinträchtigende Merkmale aus mehreren F60-Kategorien liegen kombiniert vor, ohne dass eine einzelne Kategorie (F60.0–F60.7) eindeutig dominiert" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f610_sub",
          label: "Subtyp",
          options: [
            { suffix: "", label: "F61.0 · Gemischte Persönlichkeitsstörung" },
            { suffix: " (→ F61.1)", label: "F61.1 · Störende Persönlichkeitsänderungen" }
          ]
        }
      ],
      includes: ["Gemischte Persönlichkeitsstörung", "Kombinierte Persönlichkeitsstörung"],
      excludes: ["Akzentuierte Persönlichkeitszüge ohne Störungswert (Z73.1)"],
      dd: [
        { code: "F60.8", note: "F60.8: klares spezifisches Bild (z.B. Narzissmus) ausserhalb F60.0–F60.7." }
      ],
      codingNotes: "Wenn 2 spezifische Persönlichkeitsstörungen voll erfüllt sind, können auch beide F60-Codes nebeneinander gestellt werden; F61.0 bei echtem Mischbild ohne Vollbild eines Einzeltyps.",
      keywords: ["gemischte Persönlichkeitsstörung", "kombinierte Persönlichkeitsstörung", "F61.0"]
    },
    {
      code: "F62.0",
      block: "F60-F69",
      name: "Andauernde Persönlichkeitsänderung nach Extrembelastung",
      enName: "Enduring personality change after catastrophic experience",
      duration: "≥ 2 Jahre anhaltend",
      summary: "Über mindestens 2 Jahre bestehende, unflexible und maladaptive Persönlichkeitsveränderung nach katastrophenartiger Belastung (z.B. Konzentrationslager, Folter, Geiselnahme, anhaltende Lebensgefahr) — ohne vorherige Persönlichkeitsstörung.",
      groups: [
        {
          id: "f620_core",
          title: "Erforderliche Kriterien nach WHO (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Exposition gegenüber einer extremen, katastrophenartigen Belastung (so schwerwiegend, dass keine prämorbide Vulnerabilität zur Erklärung nötig ist — z.B. Folter, Gefangenschaft, Katastrophe, Terror)" },
            { id: "c2", text: "Eindeutige, zuvor nicht vorhandene und dauerhafte Veränderung der Wahrnehmung, Beziehung und Einstellung zur Umwelt und zu sich selbst (mind. 2 Merkmale: feindliche/misstrauische Haltung gegenüber der Welt, sozialer Rückzug, Gefühl der Leere/Hoffnungslosigkeit, chronisches Gefühl der Anspannung/Bedrohtheit, Entfremdung)" },
            { id: "c3", text: "Zeitkriterium: Die Persönlichkeitsänderung besteht seit mindestens 2 Jahren und führt zu deutlicher Beeinträchtigung zwischenmenschlicher/sozialer Funktionen" }
          ]
        },
        {
          id: "f620_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Vorbestehende Persönlichkeitsstörung (F60) erklärt das Muster bereits vor dem Trauma" },
            { id: "e2", text: "Hirnschädigung/-erkrankung als Ursache (→ F07.0)" }
          ]
        }
      ],
      includes: ["Persönlichkeitsänderung nach Konzentrationslager, Folter, Katastrophen oder Geiselhaft"],
      excludes: ["Posttraumatische Belastungsstörung (F43.1 — kann F62.0 vorausgehen!)"],
      dd: [
        { code: "F43.1", note: "PTBS: wenn Intrusionen/Flashbacks dominieren und Dauer < 2 Jahre (F62.0 kann chronischer Endzustand einer PTBS sein)." }
      ],
      codingNotes: "Nach WHO darf F62.0 erst nach ≥ 2 Jahren Dauer diagnostiziert werden.",
      keywords: ["Persönlichkeitsänderung", "Extrembelastung", "Folter", "Trauma", "2 Jahre", "F62.0"]
    },
    {
      code: "F62.1",
      block: "F60-F69",
      name: "Andauernde Persönlichkeitsänderung nach psychischer Krankheit",
      enName: "Enduring personality change after psychiatric illness",
      duration: "≥ 2 Jahre anhaltend nach Abklingen der psychischen Krankheit",
      summary: "Über mindestens 2 Jahre bestehende Persönlichkeitsänderung als Reaktion auf das traumatische Erleben einer schweren psychischen Erkrankung (z.B. übermässige Abhängigkeit, Überzeugung geschädigt/stigmatisiert zu sein, Passivität, sozialer Rückzug).",
      groups: [
        {
          id: "f621_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Vorausgegangene schwere psychische Erkrankung (z.B. Psychose, schwere Depression) ohne vorbestehende Persönlichkeitsstörung" },
            { id: "c2", text: "Anhaltende, mindestens 2 Jahre dauernde Persönlichkeitsveränderung: übermässige Abhängigkeit von anderen, Überzeugung dauerhaft verändert/stigmatisiert zu sein, Passivität, Interessenverlust, anhaltendes Klagen über Kranksein, dysphorische/labile Stimmung und soziale Funktionseinbusse" },
            { id: "c3", text: "NICHT erklärbar durch fortdauernde Restsymptomatik der ursprünglichen Krankheit (z.B. schizophrenes Residuum F20.5)" }
          ]
        }
      ],
      includes: ["Persönlichkeitsänderung nach schwerer psychischer Erkrankung"],
      excludes: ["Schizophrenes Residuum (F20.5)", "Vorbestehende Persönlichkeitsstörung (F60)"],
      dd: [
        { code: "F20.5", note: "Schizophrenes Residuum: direkte Negativsymptomatik der Schizophrenie." }
      ],
      codingNotes: "Zeitkriterium mindestens 2 Jahre; fremdanamnestische Bestätigung der prämorbiden Persönlichkeit wichtig.",
      keywords: ["Persönlichkeitsänderung", "nach psychischer Krankheit", "2 Jahre", "F62.1"]
    },
    {
      code: "F63.0",
      block: "F60-F69",
      name: "Pathologisches Spielen",
      enName: "Pathological gambling",
      duration: "Mindestens 2 Episoden innerhalb eines Jahres",
      summary: "Häufiges und wiederholtes episodenhaftes Glücksspiel, das die Lebensführung beherrscht und zum Verfall sozialer, beruflicher, materieller und familiärer Werte und Verpflichtungen führt.",
      groups: [
        {
          id: "f630_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederholtes (mind. 2 Episoden in 1 Jahr) episodenhaftes Glücksspiel ohne Gewinncharakter, das trotz persönlicher Not und Beeinträchtigung des Alltags fortgesetzt wird" },
            { id: "c2", text: "Intensiver, schwer kontrollierbarer Drang zum Spielen zusammen mit ständiger gedanklicher Beschäftigung mit dem Glücksspiel und den Begleitumständen" },
            { id: "c3", text: "Deutliche Schädigung sozialer, beruflicher, materieller oder familiärer Verpflichtungen (Verschuldung, Lügen, Gesetzesverstösse)" }
          ]
        },
        {
          id: "f630_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Exzessives Spielen tritt nur während einer manischen Episode auf (→ F30/F31)" },
            { id: "e2", text: "Glücksspiel primär im Rahmen einer dissozialen Persönlichkeitsstörung (F60.2)" }
          ]
        }
      ],
      includes: ["Zwanghaftes Spielen", "Glücksspielsucht"],
      excludes: ["Exzessives Spielen bei Manie (F30)", "Glücksspiel und Wetten als soziales Freizeitverhalten (Z72.6)"],
      dd: [
        { code: "F30.1", note: "Manische Episode: Glücksspiel nur während manischer Hochphase." }
      ],
      codingNotes: "In ICD-10 unter Impulskontrollstörungen (F63); in ICD-11 zu den Verhaltenssüchten verschoben.",
      keywords: ["pathologisches Spielen", "Glücksspielsucht", "Impulskontrollstörung", "F63.0"]
    },
    {
      code: "F63.1",
      block: "F60-F69",
      name: "Pathologische Brandstiftung [Pyromanie]",
      enName: "Pathological fire-setting [pyromania]",
      duration: "Wiederholte Handlungen",
      summary: "Wiederholte Brandstiftung oder Brandstiftungsversuche ohne offensichtliches Motiv (z.B. Geldgewinn, Rache, Vertuschung), begleitet von starker Faszination für Feuer, steigender innerer Anspannung vor und intensiver Erleichterung unmittelbar nach der Tat.",
      groups: [
        {
          id: "f631_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederholte Brandstiftung (oder Versuche) ohne erkennbares rationales Motiv (kein finanzieller Gewinn, keine Rache, kein politischer Extremismus)" },
            { id: "c2", text: "Ausgeprägtes Interesse am Betrachten von Bränden, Feuerwehren und Brandzubehör" },
            { id: "c3", text: "Gefühl zunehmender innerer Anspannung vor der Tat und intensive Erregung/Erleichterung unmittelbar nach der Ausführung" }
          ]
        },
        {
          id: "f631_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Brandstiftung im Rahmen von Schizophrenie (F20), dissozialer Persönlichkeitsstörung (F60.2), Störung des Sozialverhaltens (F91), Intoxikation (F1x) oder organischer Störung (F00–F09)" }
          ]
        }
      ],
      includes: ["Pyromanie"],
      excludes: ["Brandstiftung bei Störung des Sozialverhaltens (F91)", "Brandstiftung bei Schizophrenie (F20)"],
      dd: [
        { code: "F91.1", note: "Störung des Sozialverhaltens im Jugendalter." }
      ],
      codingNotes: "Echte Pyromanie ist klinisch selten — immer fremdmotivierte Brandstiftung und andere Achse-I-Störungen ausschliessen.",
      keywords: ["Pyromanie", "Brandstiftung", "Impulskontrolle", "F63.1"]
    },
    {
      code: "F63.2",
      block: "F60-F69",
      name: "Pathologisches Stehlen [Kleptomanie]",
      enName: "Pathological stealing [kleptomania]",
      duration: "Wiederholte Handlungen",
      summary: "Wiederholtes Unvermögen, dem Impuls zu widerstehen, Dinge zu stehlen, die weder zum persönlichen Gebrauch noch zur Bereicherung benötigt werden — mit steigender Spannung vor und Erleichterung/Befriedigung während/nach dem Stehlen.",
      groups: [
        {
          id: "f632_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederholtes Stehlen von Gegenständen, die nicht für den persönlichen Bedarf oder wegen ihres Geldwerts benötigt werden (werden oft weggeworfen, verschenkt oder gehortet)" },
            { id: "c2", text: "Zunehmendes Spannungsgefühl unmittelbar vor der Tat und Gefühl der Erleichterung oder Befriedigung während und unmittelbar nach dem Diebstahl" },
            { id: "c3", text: "Handlung erfolgt allein (ohne Komplizen), meist mit Versuchen des Verbergens, aber ohne langfristige Planung; zwischen den Episoden oft Angst, Niedergeschlagenheit und Schuldgefühle" }
          ]
        },
        {
          id: "f632_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Ladendiebstahl aus Bereicherung/Not, im Rahmen einer dissozialen Persönlichkeitsstörung (F60.2), Manie (F30), Depression (F32) oder Demenz (F00–F03)" }
          ]
        }
      ],
      includes: ["Kleptomanie"],
      excludes: ["Depressive Störung mit Stehlen (F32)", "Dissoziale Persönlichkeitsstörung (F60.2)"],
      dd: [
        { code: "F60.2", note: "Dissoziale Persönlichkeitsstörung: geplantes, wiederholtes deliktisches Verhalten mit allgemeiner Normverletzung." }
      ],
      codingNotes: "Sorgfältige Abgrenzung von gewöhnlichem Ladendiebstahl ohne Impulsspannungszyklus.",
      keywords: ["Kleptomanie", "pathologisches Stehlen", "Impulskontrolle", "F63.2"]
    },
    {
      code: "F63.3",
      block: "F60-F69",
      name: "Trichotillomanie",
      enName: "Trichotillomania",
      duration: "Wiederholtes Haareausreissen",
      summary: "Sichtbarer Haarverlust durch wiederholtes Unvermögen, dem Impuls zum Ausreissen der eigenen Haare zu widerstehen — typischerweise mit wachsender Spannung vorher und Erleichterung/Befriedigung danach.",
      groups: [
        {
          id: "f633_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Sichtbarer Haarverlust infolge wiederholten Versagens, dem Impuls zum Ausreissen eigener Haare (Kopf, Augenbrauen, Wimpern etc.) zu widerstehen" },
            { id: "c2", text: "Zunehmendes Spannungsgefühl vor dem Ausreissen und Gefühl der Erleichterung oder Befriedigung danach" }
          ]
        },
        {
          id: "f633_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Hautkrankheit/Entzündung als Ursache oder Reaktion auf Wahn/Halluzinationen (F20)" },
            { id: "e2", text: "Stereotype Bewegungsstörung mit Haareausreissen (F98.4)" }
          ]
        }
      ],
      includes: ["Pathologisches Haareausreissen"],
      excludes: ["Stereotype Bewegungsstörung (F98.4)"],
      dd: [
        { code: "F42.1", note: "Zwangsstörung: Zwangshandlung zur Abwendung eines befürchteten Unheils." }
      ],
      codingNotes: "Kann von Trichophagie (Verschlucken von Haaren → Bezoar-Risiko!) begleitet sein.",
      keywords: ["Trichotillomanie", "Haareausreissen", "Impulskontrollstörung", "F63.3"]
    },
    {
      code: "F64.0",
      block: "F60-F69",
      name: "Störungen der Geschlechtsidentität (ICD-10 historisch: F64.0–F64.2)",
      enName: "Gender identity disorders (ICD-10 historical: F64.0–F64.2)",
      duration: "Mindestens 2 Jahre (F64.0)",
      summary: "Historische ICD-10-Kategorie (Blue Book 1992): Wunsch, als Angehörige:r des anderen Geschlechts zu leben und anerkannt zu werden (F64.0, ≥ 2 Jahre), Transvestitismus unter Beibehaltung beider Geschlechtsrollen (F64.1) oder Störung der Geschlechtsidentität des Kindesalters (F64.2). Hinweis: In ICD-11 entpathologisiert («Geschlechtsinkongruenz» ausserhalb psychischer Störungen).",
      groups: [
        {
          id: "f640_core",
          title: "WHO ICD-10 Kriterien (F64.0)",
          rule: "all",
          items: [
            { id: "c1", text: "Anhaltender Wunsch, als Angehörige:r des anderen Geschlechts zu leben und anerkannt zu werden, meist verbunden mit Unbehagen/Nichtzugehörigkeitsgefühl gegenüber dem anatomischen Geschlecht" },
            { id: "c2", text: "Geschlechtsidentität besteht durchgängig seit mindestens 2 Jahren" },
            { id: "c3", text: "Nicht Symptom einer anderen psychischen Störung (z.B. Schizophrenie) und nicht verbunden mit chromosomaler/intersexueller Anomalie" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f64_sub",
          label: "ICD-10 Subkategorie",
          options: [
            { suffix: "", label: "F64.0 · Transsexualismus (ICD-10 Terminologie)" },
            { suffix: " (→ F64.1)", label: "F64.1 · Transvestitismus unter Beibehaltung beider Geschlechtsrollen" },
            { suffix: " (→ F64.2)", label: "F64.2 · Störung der Geschlechtsidentität des Kindesalters" }
          ]
        }
      ],
      includes: ["Transsexualismus (ICD-10)", "Geschlechtsdysphorie (DSM-5)", "Geschlechtsinkongruenz (ICD-11 HA60)"],
      excludes: ["Fetischistischer Transvestitismus mit sexueller Erregung (F65.1)"],
      dd: [
        { code: "F65.1", note: "Fetischistischer Transvestitismus: Kleidung des anderen Geschlechts primär zur sexuellen Erregung." }
      ],
      codingNotes: "Klinischer Hinweis: In der Schweiz/Europa wird ICD-10 formal noch verwendet (v.a. für Kostengutsprachen), fachlich und in ICD-11 wird die Entpathologisierung als «Geschlechtsinkongruenz» (HA60) betont.",
      keywords: ["Geschlechtsidentität", "Transsexualismus", "Geschlechtsdysphorie", "Geschlechtsinkongruenz", "F64.0"]
    },
    {
      code: "F65.0",
      block: "F60-F69",
      name: "Störungen der Sexualpräferenz [Paraphilien] (F65.0–F65.6)",
      enName: "Disorders of sexual preference (F65.0–F65.6)",
      duration: "Anhaltend / wiederkehrend (mind. 6 Monate in Forschungskriterien)",
      summary: "Wiederkehrende, intensive sexuell erregende Fantasien, Impulse oder Verhaltensweisen gerichtet auf unbelebte Objekte (Fetischismus .0), Kleidung (.1), Entblössen vor Fremden (Exhibitionismus .2), heimliches Beobachten (Voyeurismus .3), Kinder (Pädophilie .4), Schmerz/Demütigung (Sadomasochismus .5) oder multiple Formen (.6).",
      groups: [
        {
          id: "f65_core",
          title: "Allgemeine Kriterien für F65 (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederkehrende, intensive sexuelle Impulse und Fantasien, die sich auf die unten gewählte spezifische Paraphilie (F65.0–F65.6) beziehen" },
            { id: "c2", text: "Die Person hat diese Impulse ausgelebt ODER leidet deutlich darunter (bzw. es besteht Fremdgefährdung / Einbeziehung nicht-einwilligungsfähiger Personen)" },
            { id: "c3", text: "Anhaltendes Muster (typischerweise ≥ 6 Monate; nicht bloss vereinzelte experimentelle Handlung)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f65_sub",
          label: "Exakter 4.-Stellen-Code (F65.0–F65.6)",
          options: [
            { suffix: "", label: "F65.0 · Fetischismus" },
            { suffix: " (→ F65.1)", label: "F65.1 · Fetischistischer Transvestitismus" },
            { suffix: " (→ F65.2)", label: "F65.2 · Exhibitionismus" },
            { suffix: " (→ F65.3)", label: "F65.3 · Voyeurismus" },
            { suffix: " (→ F65.4)", label: "F65.4 · Pädophilie (Betroffene ≥ 16 J. & mind. 5 J. älter als Kind)" },
            { suffix: " (→ F65.5)", label: "F65.5 · Sadomasochismus (nur bei Leiden/Gefährdung/Ausschliesslichkeit)" },
            { suffix: " (→ F65.6)", label: "F65.6 · Multiple Störungen der Sexualpräferenz" },
            { suffix: " (→ F65.8)", label: "F65.8 · Sonstige (z.B. Frotteurismus, Telefon-Skatologie, Zoophilie)" }
          ]
        }
      ],
      includes: ["Fetischismus (F65.0)", "Exhibitionismus (F65.2)", "Voyeurismus (F65.3)", "Pädophilie (F65.4)", "Sadomasochismus (F65.5)"],
      excludes: ["Einvernehmliche sexuelle Varianten ohne Leidensdruck oder Fremdschädigung"],
      dd: [
        { code: "F64.0", note: "Störung der Geschlechtsidentität (bei F65.1 abgrenzen)." }
      ],
      codingNotes: "WHO betont: Einvernehmlicher BDSM ohne Leidensdruck/Verletzung ist keine Störung; bei Pädophilie (F65.4) gilt Kindeswohlgefährdung zwingend zu prüfen.",
      keywords: ["Paraphilie", "Sexualpräferenz", "Exhibitionismus", "Voyeurismus", "Pädophilie", "Fetischismus", "F65"]
    },
    {
      code: "F68.1",
      block: "F60-F69",
      name: "Artifizielle Störung [absichtliches Erzeugen oder Vortäuschen von Symptomen]",
      enName: "Intentional production or feigning of symptoms or disabilities, either physical or psychological [factitious disorder]",
      duration: "Wiederholt / anhaltend",
      summary: "Wiederholtes, absichtliches und durchgängiges Vortäuschen oder Selbstherbeiführen körperlicher oder psychischer Symptome ohne offensichtlichen äusseren Anreiz (wie Geld/Strafvermeidung) — Ziel ist das Einnehmen der Krankenrolle (Münchhausen-Syndrom).",
      groups: [
        {
          id: "f681_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Wiederholtes, absichtliches Erzeugen oder Vortäuschen körperlicher (z.B. Selbstverletzung, Infektion, Medikamenteneinnahme) oder psychischer Symptome" },
            { id: "c2", text: "KEINE nachgewiesene körperliche oder psychische Störung erklärt die Symptome ausreichend" },
            { id: "c3", text: "Fehlen offensichtlicher äusserer Anreize (wie Entschädigung, Arbeitsbefreiung, Strafvermeidung) — Motivation ist unklar/innerpsychisch (Einnehmen der Krankenrolle)" }
          ]
        },
        {
          id: "f681_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Simulation mit klarem äusserem Ziel (z.B. Versicherungsgeld, Haftvermeidung → Z76.5!)" },
            { id: "e2", text: "Unbewusste somatoforme (F45) oder dissoziative Störung (F44)" }
          ]
        }
      ],
      includes: ["Münchhausen-Syndrom", "Hospital-Hopper-Syndrom", "Wandernder Patient"],
      excludes: ["Simulation / Aggravation mit äusserem Anreiz (Z76.5)", "Ausgestaltung körperlicher Symptome aus psychischen Gründen (F68.0)"],
      dd: [
        { code: "F45.0", note: "Somatisierungsstörung: Symptome werden NICHT absichtlich vorgetäuscht oder selbst erzeugt." },
        { code: "F60.31", note: "Borderline-Persönlichkeitsstörung: Selbstverletzung dient der Spannungsregulation, nicht dem Vortäuschen einer medizinischen Krankheit." }
      ],
      codingNotes: "Für psychisch bedingte Ausgestaltung echter körperlicher Symptome F68.0 codieren; für bewusste Simulation mit äusserem Ziel Z76.5 (keine psychische Störung).",
      keywords: ["artifizielle Störung", "Münchhausen", "Vortäuschen", "Krankenrolle", "F68.1"]
    },

    /* ===================== F70–F79 ===================== */
    {
      code: "F70",
      block: "F70-F79",
      name: "Leichte Intelligenzminderung (IQ 50–69)",
      enName: "Mild mental retardation",
      duration: "Entwicklungsbedingt seit Kindheit",
      summary: "IQ im Bereich von 50–69 (entspricht beim Erwachsenen einem Intelligenzalter von ca. 9 bis unter 12 Jahren). Meist Lernschwierigkeiten in der Schule; viele Erwachsene können arbeiten, gute soziale Beziehungen pflegen und selbstständig leben.",
      groups: [
        {
          id: "f70_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Standardisierte Intelligenztestung zeigt einen IQ im Bereich von 50 bis 69 (ca. 2 bis 3,3 Standardabweichungen unter dem Mittelwert)" },
            { id: "c2", text: "Entsprechende Einschränkungen der adaptiven Alltagsfunktionen (Schul-/Lernfähigkeiten, Selbstständigkeit, soziale Kompetenz), nicht allein kulturell oder sensorisch bedingt" },
            { id: "c3", text: "Beginn während der Entwicklungsperiode (Kindheit/Jugend vor dem 18. Lebensjahr)" }
          ]
        }
      ],
      specifiers: f7xBehavSpec(),
      includes: ["Debilität (historisch)", "Leichte geistige Behinderung"],
      excludes: ["Demenz (erworbener Abbau im Erwachsenenalter, F00–F03)", "Umschriebene Entwicklungsstörungen (F80–F83)"],
      dd: [
        { code: "F81.0", note: "Umschriebene Entwicklungsstörung schulischer Fertigkeiten: normale Gesamtintelligenz." },
        { code: "F71", note: "Mittelgradige Intelligenzminderung: IQ 35–49." }
      ],
      codingNotes: "4. Stelle (.0/.1/.8/.9) beschreibt begleitende Verhaltensstörungen. IQ nie isoliert ohne adaptive Funktionsdiagnostik werten!",
      keywords: ["Intelligenzminderung", "IQ 50-69", "leicht", "geistige Behinderung", "F70"]
    },
    {
      code: "F71",
      block: "F70-F79",
      name: "Mittelgradige Intelligenzminderung (IQ 35–49)",
      enName: "Moderate mental retardation",
      duration: "Entwicklungsbedingt seit Kindheit",
      summary: "IQ im Bereich von 35–49 (Intelligenzalter Erwachsener ca. 6 bis unter 9 Jahre). Deutliche Entwicklungsverzögerungen in der Kindheit; die meisten erreichen jedoch ein gewisses Mass an Unabhängigkeit in der Selbstversorgung sowie grundlegende Kommunikations- und Kulturtechniken; als Erwachsene meist Unterstützung bei Wohnen und Arbeit nötig.",
      groups: [
        {
          id: "f71_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Standardisierter IQ im Bereich von 35 bis 49" },
            { id: "c2", text: "Deutliche Verzögerung von Sprachverständnis, Sprachgebrauch und Selbstversorgungs-/Alltagsfähigkeiten; Bedarf an strukturierter Unterstützung in Alltag und Beruf" },
            { id: "c3", text: "Beginn während der Entwicklungsperiode (Kindheit)" }
          ]
        }
      ],
      specifiers: f7xBehavSpec(),
      includes: ["Imbezillität (historisch)", "Mittelgradige geistige Behinderung"],
      excludes: ["Leichte Intelligenzminderung (F70)", "Schwere Intelligenzminderung (F72)"],
      dd: [
        { code: "F84.0", note: "Frühkindlicher Autismus (oft komorbid — dann beide Codes vergeben!)." }
      ],
      codingNotes: "Organische Ätiologie (z.B. Trisomie 21, Epilepsie) ist bei der Mehrzahl identifizierbar — somatischen Code zusätzlich verschlüsseln.",
      keywords: ["Intelligenzminderung", "IQ 35-49", "mittelgradig", "F71"]
    },
    {
      code: "F72",
      block: "F70-F79",
      name: "Schwere Intelligenzminderung (IQ 20–34)",
      enName: "Severe mental retardation",
      duration: "Entwicklungsbedingt seit Kindheit",
      summary: "IQ im Bereich von 20–34 (Intelligenzalter Erwachsener ca. 3 bis unter 6 Jahre). Dauernder Bedarf an Unterstützung und Betreuung; häufig ausgeprägte motorische Beeinträchtigungen oder weitere ZNS-Ausfälle.",
      groups: [
        {
          id: "f72_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "IQ im Bereich von 20 bis 34 (bei Nicht-Testbarkeit klinische Einschätzung des adaptiven Niveaus)" },
            { id: "c2", text: "Ausgeprägte Einschränkung von Sprache, Motorik und Selbstständigkeit mit andauerndem Unterstützungsbedarf" },
            { id: "c3", text: "Beginn in der frühen Kindheit" }
          ]
        }
      ],
      specifiers: f7xBehavSpec(),
      includes: ["Schwere geistige Behinderung"],
      excludes: ["Schwerste Intelligenzminderung (F73, IQ < 20)"],
      dd: [
        { code: "F73", note: "Schwerste Intelligenzminderung: IQ < 20, Intelligenzalter < 3 Jahre." }
      ],
      codingNotes: "Begleitende neurologische/genetische Grunderkrankungen und Epilepsien zusätzlich codieren.",
      keywords: ["Intelligenzminderung", "IQ 20-34", "schwer", "F72"]
    },
    {
      code: "F73",
      block: "F70-F79",
      name: "Schwerste Intelligenzminderung (IQ unter 20)",
      enName: "Profound mental retardation",
      duration: "Entwicklungsbedingt seit frühester Kindheit",
      summary: "IQ unter 20 (Intelligenzalter Erwachsener unter 3 Jahre). Hochgradige Einschränkung von Selbstversorgung, Kontinenz, Kommunikation und Beweglichkeit; meist schwere neurologische oder sensorische Mehrfachbehinderungen.",
      groups: [
        {
          id: "f73_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "IQ unter 20 (Intelligenzalter < 3 Jahre)" },
            { id: "c2", text: "Hochgradig eingeschränkte Fähigkeit, Aufforderungen zu verstehen/auszuführen; weitgehend fehlende oder rudimentäre nonverbale Kommunikation, Immobilität/Inkontinenz und ständige Pflegebedürftigkeit" }
          ]
        }
      ],
      specifiers: f7xBehavSpec(),
      includes: ["Schwerste geistige Behinderung"],
      excludes: ["Schwere Intelligenzminderung (F72)"],
      dd: [
        { code: "F79", note: "Nicht näher bezeichnete Intelligenzminderung (wenn Testung/Einstufung z.B. wegen Blindheit/Taubheit nicht möglich)." }
      ],
      codingNotes: "Organische Ätiologie und tiefgreifende Entwicklungsstörungen (z.B. Autismus) bei Vorliegen zusätzlich codieren.",
      keywords: ["Intelligenzminderung", "IQ unter 20", "schwerst", "F73"]
    }
  ];

  window.ICD10_FULL_DATA.disorders = window.ICD10_FULL_DATA.disorders.concat(F60_F79);
})();
