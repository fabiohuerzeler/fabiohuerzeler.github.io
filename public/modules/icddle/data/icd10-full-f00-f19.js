/* ICD-10 Voll-Diagnostik (WHO Blue Book, Kapitel V(F)) — Blöcke F00–F09 & F10–F19 (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  window.ICD10_FULL_DATA.blocks.push(
    {
      id: "F00-F09",
      code: "F00–F09",
      name: "Organische, einschliesslich symptomatischer psychischer Störungen",
      enName: "Organic, including symptomatic, mental disorders",
      color: "#B45309",
      bg: "#FEF3C7",
      summary: "Nachweisbare zerebrale Erkrankung, Hirnverletzung oder systemische Erkrankung mit zerebraler Funktionsstörung."
    },
    {
      id: "F10-F19",
      code: "F10–F19",
      name: "Psychische und Verhaltensstörungen durch psychotrope Substanzen",
      enName: "Mental and behavioural disorders due to psychoactive substance use",
      color: "#C2410C",
      bg: "#FFEDD5",
      summary: "Kombination aus Substanzgruppe (3. Stelle F10–F19) und klinischem Syndrom (4. Stelle .0–.9 + ggf. 5. Stelle)."
    }
  );

  window.ICD10_FULL_DATA.substances = [
    { code: "F10", name: "Alkohol", en: "Alcohol" },
    { code: "F11", name: "Opioide", en: "Opioids" },
    { code: "F12", name: "Cannabinoide", en: "Cannabinoids" },
    { code: "F13", name: "Sedativa oder Hypnotika", en: "Sedatives or hypnotics" },
    { code: "F14", name: "Kokain", en: "Cocaine" },
    { code: "F15", name: "Andere Stimulanzien, einschliesslich Koffein", en: "Other stimulants, including caffeine" },
    { code: "F16", name: "Halluzinogene", en: "Hallucinogens" },
    { code: "F17", name: "Tabak", en: "Tobacco" },
    { code: "F18", name: "Flüchtige Lösungsmittel", en: "Volatile solvents" },
    { code: "F19", name: "Multipler Substanzgebrauch / andere psychotrope Substanzen", en: "Multiple drug use and other psychoactive substances" }
  ];

  function dementiaCoreGroup() {
    return {
      id: "dem_core",
      title: "Allgemeine Demenz-Kriterien (alle erforderlich)",
      rule: "all",
      note: "Nach WHO ICD-10 müssen Gedächtnisabnahme, Beeinträchtigung weiterer kognitiver Fähigkeiten, klares Bewusstsein, Affekt-/Sozialveränderungen und eine Dauer von mind. 6 Monaten vorliegen.",
      items: [
        { id: "d1", text: "Abnahme des Gedächtnisses (v.a. beim Erlernen neuer Informationen; in schwereren Fällen auch Abruf früher gelernter Inhalte), objektiviert durch Anamnese und neuropsychologische Testung" },
        { id: "d2", text: "Abnahme anderer kognitiver Fähigkeiten (Urteilsvermögen, Denkvermögen, Planen, Organisieren, Informationsverarbeitung) gegenüber einem früher höheren Leistungsniveau" },
        { id: "d3", text: "Alltagsfunktionen (Ankleiden, Essen, Körperpflege, Finanzen etc.) sind durch die kognitiven Einbussen spürbar beeinträchtigt" },
        { id: "d4", text: "Keine Bewusstseinstrübung (klares Bewusstsein über ausreichend lange Zeit zur Beurteilung; kein akutes Delir)" },
        { id: "d5", text: "Mindestens 1 Veränderung der emotionalen Kontrolle, des Sozialverhaltens oder der Motivation (Affektlabilität, Reizbarkeit, Apathie oder Vergröberung des Sozialverhaltens)" },
        { id: "d6", text: "Zeitkriterium: Symptome bestehen eindeutig seit mindestens 6 Monaten" }
      ]
    };
  }

  function dementiaFifthSpec() {
    return [
      {
        id: "dem5",
        label: "5. Stelle · Zusatzsymptomatik bei Demenz (WHO)",
        options: [
          { suffix: "", label: "Ohne 5. Stelle" },
          { suffix: "0", label: ".x0 · Ohne zusätzliche Symptome" },
          { suffix: "1", label: ".x1 · Mit anderen, vorwiegend wahnhaften Symptomen" },
          { suffix: "2", label: ".x2 · Mit anderen, vorwiegend halluzinatorischen Symptomen" },
          { suffix: "3", label: ".x3 · Mit anderen, vorwiegend depressiven Symptomen" },
          { suffix: "4", label: ".x4 · Mit anderen gemischten Symptomen" }
        ]
      }
    ];
  }

  function organicGeneralGroup(prefix) {
    return {
      id: prefix + "_org",
      title: "Allgemeine Kriterien für F06 (alle erforderlich)",
      rule: "all",
      note: "Zeitlicher und ätiologischer Zusammenhang mit zerebraler oder systemischer Grunderkrankung muss belegt sein.",
      items: [
        { id: "o1", text: "Objektiver Nachweis (Anamnese, körperlich-neurologische Untersuchung, Labor/Bildgebung) einer zerebralen Erkrankung, Schädigung oder systemischen Erkrankung mit bekannter Hirnbeteiligung" },
        { id: "o2", text: "Zeitlicher Zusammenhang (Wochen bis wenige Monate) zwischen Beginn der Grunderkrankung und Beginn des psychischen Syndroms" },
        { id: "o3", text: "Rückbildung oder deutliche Besserung der psychischen Störung nach Beseitigung oder Besserung der vermuteten Ursache (sofern reversibel)" },
        { id: "o4", text: "Fehlende Hinweise auf eine plausible alternative Verursachung (z.B. starke familiäre Belastung oder auslösender psychosozialer Stress)" }
      ]
    };
  }

  var F00_F19 = [
    /* ===================== F00–F09 ===================== */
    {
      code: "F00.0",
      block: "F00-F09",
      name: "Demenz bei Alzheimer-Krankheit, mit frühem Beginn (Typ 2)",
      enName: "Dementia in Alzheimer's disease with early onset",
      duration: "≥ 6 Monate",
      onset: "Beginn vor dem 65. Lebensjahr",
      summary: "Primär degenerative zerebrale Krankheit unklarer Ätiologie mit Beginn vor dem 65. Lebensjahr, meist rasch progredientem Verlauf und früh auftretenden multiplen Störungen höherer kortikaler Funktionen.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f000_spec",
          title: "Spezifische Kriterien Alzheimer Typ 2 (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Schleichender Beginn mit langsamer, aber stetiger Verschlechterung vor dem 65. Lebensjahr" },
            { id: "s2", text: "Relativ rasch progredienter Verlauf mit ausgeprägten kortikalen Ausfällen (Aphasie, Agraphie, Alexie, Apraxie)" },
            { id: "s3", text: "Keine klinischen oder apparativen Hinweise auf eine andere systemische oder zerebrale Demenzursache (z.B. Hypothyreose, Vitamin-B12-Mangel, Neurosyphilis, Subduralhämatom, Normaldruckhydrozephalus)" },
            { id: "s4", text: "Kein plötzlicher, apoplektiformer Beginn und keine frühen fokalen neurologischen Herdzeichen (Hemiparese, Gesichtsfeldausfälle, Ataxie)" }
          ]
        },
        {
          id: "f000_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Akutes Delir (F05) als primäre Erklärung der kognitiven Störung" },
            { id: "e2", text: "Depressive Pseudodemenz (F32/F33) erklärt das Vollbild besser" },
            { id: "e3", text: "Vaskuläre Demenz (F01) oder sekundäre behandelbare Demenzursache nachgewiesen" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Präsenile Demenz vom Alzheimer-Typ", "Primäre degenerative Demenz vom Alzheimer-Typ, präseniler Beginn"],
      excludes: ["Demenz bei Alzheimer-Krankheit mit spätem Beginn (F00.1)", "Vaskuläre Demenz (F01)"],
      dd: [
        { code: "F00.1", note: "Später Beginn (≥ 65 J.), meist langsamerer Verlauf und primär Gedächtnisstörung im Vordergrund." },
        { code: "F02.0", note: "Demenz bei Pick-Krankheit: frühe Persönlichkeitsveränderung und soziale Enthemmung vor Gedächtnisabbau." },
        { code: "F01.0", note: "Vaskuläre Demenz: akuter oder stufenweiser Verlauf mit fokalen neurologischen Zeichen." }
      ],
      codingNotes: "Zusätzlicher somatischer Code G30.0 (Alzheimer-Krankheit mit frühem Beginn) nach Kreuz-Stern-System (G30.0† F00.0*).",
      keywords: ["Alzheimer", "präsenil", "Demenz", "Aphasie", "Apraxie", "Gedächtnisverlust", "früher Beginn"]
    },
    {
      code: "F00.1",
      block: "F00-F09",
      name: "Demenz bei Alzheimer-Krankheit, mit spätem Beginn (Typ 1)",
      enName: "Dementia in Alzheimer's disease with late onset",
      duration: "≥ 6 Monate",
      onset: "Beginn ab dem 65. Lebensjahr (meist späte 70er oder danach)",
      summary: "Alzheimer-Demenz mit Beginn ab dem 65. Lebensjahr, typischerweise langsam progredientem Verlauf und im Vordergrund stehender Gedächtnisstörung.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f001_spec",
          title: "Spezifische Kriterien Alzheimer Typ 1 (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Klinischer Beginn ab dem 65. Lebensjahr" },
            { id: "s2", text: "Langsam progredienter Verlauf (über Jahre) mit führender Merkfähigkeits- und Gedächtnisstörung" },
            { id: "s3", text: "Ausschluss anderer zerebraler oder systemischer Ursachen (vaskulär, metabolisch, toxisch, raumfordernd)" }
          ]
        },
        {
          id: "f001_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Plötzlicher Beginn oder fokal-neurologische Ausfälle sprechend für vaskuläre Genese" },
            { id: "e2", text: "Symptome treten ausschliesslich im Rahmen eines Delirs (F05) auf" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Senile Demenz vom Alzheimer-Typ (SDAT)", "Primäre degenerative Demenz vom Alzheimer-Typ, seniler Beginn"],
      excludes: ["Demenz bei Alzheimer-Krankheit, früher Beginn (F00.0)"],
      dd: [
        { code: "F00.2", note: "Gemischte Alzheimer- und vaskuläre Demenz, wenn beide Pathologien wesentlich beitragen." },
        { code: "F32.1", note: "Depressive Episode im Alter (Pseudodemenz): subjektiv starke Klagen, rascherer Beginn, Besserung auf Antidepressiva." },
        { code: "F05.1", note: "Delir bei Demenz: akute Fluktuation und Bewusstseinstrübung zusätzlich zur Demenz." }
      ],
      codingNotes: "Zusätzlicher somatischer Code G30.1† F00.1*.",
      keywords: ["Alzheimer", "senil", "SDAT", "Demenz", "später Beginn", "Gedächtnis"]
    },
    {
      code: "F00.2",
      block: "F00-F09",
      name: "Demenz bei Alzheimer-Krankheit, atypische oder gemischte Form",
      enName: "Dementia in Alzheimer's disease, atypical or mixed type",
      duration: "≥ 6 Monate",
      summary: "Demenzen, die nicht exakt dem Bild von F00.0 oder F00.1 entsprechen, insbesondere gemischte Alzheimer- und vaskuläre Demenzen.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f002_spec",
          title: "Spezifische Kriterien (mind. 1 erforderlich)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "Sowohl Merkmale der Alzheimer-Demenz als auch klinische/bildgebende Hinweise auf eine vaskuläre Demenz liegen kombiniert vor" },
            { id: "s2", text: "Atypische Präsentation einer Alzheimer-Demenz, die weder F00.0 noch F00.1 eindeutig zugeordnet werden kann" }
          ]
        },
        {
          id: "f002_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Reine Alzheimer-Demenz (F00.0/F00.1) oder reine vaskuläre Demenz (F01) ausreichend spezifisch" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Atypische Demenz vom Alzheimer-Typ", "Gemischte Alzheimer- und vaskuläre Demenz"],
      excludes: ["Reine vaskuläre Demenz (F01)"],
      dd: [
        { code: "F01.1", note: "Multiinfarkt-Demenz ohne Alzheimer-Anteil." },
        { code: "F00.1", note: "Typische späte Alzheimer-Demenz ohne vaskuläre Läsionen." }
      ],
      codingNotes: "Zusätzlicher Code G30.8† F00.2*.",
      keywords: ["gemischte Demenz", "atypische Alzheimer", "vaskulär und Alzheimer"]
    },
    {
      code: "F01.0",
      block: "F00-F09",
      name: "Vaskuläre Demenz mit akutem Beginn",
      enName: "Vascular dementia of acute onset",
      duration: "≥ 6 Monate (oder klar etablierte post-infarzielle Demenz)",
      summary: "Vaskuläre Demenz, die sich rasch nach einer Serie von Schlaganfällen oder selten nach einem einzelnen grossen Hirninfarkt entwickelt.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f010_spec",
          title: "Vaskuläre Kriterien mit akutem Beginn (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Ungleichmässige («fleckförmige») Verteilung der kognitiven Ausfälle (einzelne Funktionen stark betroffen, andere relativ erhalten)" },
            { id: "s2", text: "Klinischer und/oder bildgebender Nachweis fokaler Hirnschädigung (z.B. einseitige spastische Schwäche, gesteigerte Reflexe, Babinski-Zeichen, Pseudobulbärparalyse, CT/MRI-Infarkt)" },
            { id: "s3", text: "Akute Entwicklung meist innerhalb von 1 Monat (max. 3 Monate) nach einem einzelnen grossen Infarkt oder einer Serie zerebrovaskulärer Ereignisse" },
            { id: "s4", text: "Anamnestisch oder klinisch gesicherte zerebrovaskuläre Erkrankung (Hypertonie, Schlaganfall, TIA)" }
          ]
        },
        {
          id: "f010_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Reversibles post-apoplektisches Delir ohne bleibendes Demenzsyndrom" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Akute vaskuläre Demenz nach Hirninfarkt"],
      excludes: ["Multiinfarkt-Demenz mit allmählichem Beginn (F01.1)"],
      dd: [
        { code: "F01.1", note: "Multiinfarkt-Demenz: schrittweiser Beginn nach mehreren kleineren ischämischen Episoden." },
        { code: "F01.2", note: "Subkortikale vaskuläre Demenz (Binswanger): tiefe Marklagerläsionen bei Hypertonie, Kortex relativ erhalten." }
      ],
      codingNotes: "Einsicht und Urteilsvermögen können vergleichsweise lange erhalten bleiben.",
      keywords: ["vaskuläre Demenz", "Schlaganfall", "Hirninfarkt", "akuter Beginn", "Herdzeichen"]
    },
    {
      code: "F01.1",
      block: "F00-F09",
      name: "Multiinfarkt-Demenz",
      enName: "Multi-infarct dementia",
      duration: "≥ 6 Monate",
      summary: "Vorwiegend kortikale vaskuläre Demenz mit allmählichem, stufenweisem Beginn nach mehreren vorübergehenden ischämischen Episoden (TIAs) oder kleineren Infarkten.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f011_spec",
          title: "Spezifische Kriterien Multiinfarkt-Demenz (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Stufenweiser, episodischer Verlauf nach mehreren kleineren ischämischen Ereignissen (TIAs / lakunäre oder kortikale Infarkte)" },
            { id: "s2", text: "Fleckförmiges kognitives Ausfallmuster mit relativ lange erhaltener Persönlichkeit und Einsicht" },
            { id: "s3", text: "Fokale neurologische Befunde und/oder bildgebender Nachweis multipler Hirninfarkte" }
          ]
        },
        {
          id: "f011_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Schleichend-kontinuierlicher Verlauf ohne vaskuläre Ereignisse oder Bildgebungsbefunde" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Vorwiegend kortikale vaskuläre Demenz"],
      excludes: ["Subkortikale vaskuläre Demenz (F01.2)"],
      dd: [
        { code: "F00.2", note: "Gemischte Alzheimer- und vaskuläre Demenz." },
        { code: "F01.2", note: "Subkortikale vaskuläre Demenz: Marklagerläsionen (Leukoaraiose) und subkortikale Verlangsamung." }
      ],
      codingNotes: "Zusätzliche kardiovaskuläre Grunderkrankung (z.B. Hypertonie I10) separat codieren.",
      keywords: ["Multiinfarkt", "vaskuläre Demenz", "stufenweise", "TIA", "kortikale Infarkte"]
    },
    {
      code: "F01.2",
      block: "F00-F09",
      name: "Subkortikale vaskuläre Demenz",
      enName: "Subcortical vascular dementia",
      duration: "≥ 6 Monate",
      summary: "Vaskuläre Demenz bei Hypertonie mit ischämischen Herden im tiefen Marklager der Grosshirnhemisphären (Morbus Binswanger); Hirnrinde meist erhalten.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f012_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Anamnese einer arteriellen Hypertonie" },
            { id: "s2", text: "Bildgebender/klinischer Nachweis tiefer Marklagerdestruktionen (subkortikale arteriosklerotische Enzephalopathie / Mikroangiopathie) bei relativ erhaltenem Kortex" },
            { id: "s3", text: "Subkortikales klinisches Profil (psychomotorische Verlangsamung, Exekutivstörung, Gangstörung, ggf. Blasenstörung)" }
          ]
        },
        {
          id: "f012_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Überwiegend kortikale Infarkte ohne wesentliche Marklagerbeteiligung" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Binswanger-Enzephalopathie mit Demenz", "Subkortikale arteriosklerotische Enzephalopathie"],
      excludes: ["Alzheimer-Demenz (F00)"],
      dd: [
        { code: "F00.1", note: "Klinisch manchmal ähnlich wie Alzheimer; CT/MRI zeigt jedoch ausgeprägte Marklagerläsionen." },
        { code: "F01.3", note: "Gemischte kortikale und subkortikale vaskuläre Demenz." }
      ],
      codingNotes: "Bei gemischter kortikaler und subkortikaler vaskulärer Demenz F01.3 codieren.",
      keywords: ["Binswanger", "subkortikal", "Marklager", "Mikroangiopathie", "Hypertonie", "vaskuläre Demenz"]
    },
    {
      code: "F01.3",
      block: "F00-F09",
      name: "Gemischte kortikale und subkortikale vaskuläre Demenz",
      enName: "Mixed cortical and subcortical vascular dementia",
      duration: "≥ 6 Monate",
      summary: "Vaskuläre Demenz mit kombinierten kortikalen und subkortikalen ischämischen Schädigungsmustern.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f013_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Nachweis sowohl kortikaler Infarkte als auch subkortikaler Marklagerläsionen" },
            { id: "s2", text: "Klinische Kombination aus kortikalen Herdzeichen und subkortikaler Verlangsamung/Exekutivstörung" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Gemischte vaskuläre Demenz"],
      excludes: ["Gemischte Alzheimer- und vaskuläre Demenz (F00.2)"],
      dd: [
        { code: "F00.2", note: "Kombination aus Alzheimer-Pathologie und vaskulärer Pathologie." }
      ],
      codingNotes: "Wenn vaskuläre Demenz nicht näher typisierbar ist, F01.8 oder F01.9 verwenden.",
      keywords: ["vaskuläre Demenz", "kortikal", "subkortikal", "gemischt"]
    },
    {
      code: "F02.0",
      block: "F00-F09",
      name: "Demenz bei Pick-Krankheit (Frontotemporale Demenz)",
      enName: "Dementia in Pick's disease",
      duration: "≥ 6 Monate",
      onset: "Meist zwischen dem 50. und 60. Lebensjahr",
      summary: "Progrediente Demenz mit frühem, ausgeprägtem Frontallappen-Syndrom (Persönlichkeitsveränderung, Enthemmung, Verflachung) vor den Gedächtnisstörungen.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f020_spec",
          title: "Spezifische Kriterien Pick-Krankheit (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Langsam fortschreitende Demenz mit Beginn meist im mittleren Lebensalter (50.–60. LJ)" },
            { id: "s2", text: "Vorherrschen frontaler Merkmale: Euphorie, emotionale Verflachung, Vergröberung des Sozialverhaltens, Enthemmung oder Apathie/Ruhelosigkeit" },
            { id: "s3", text: "Verhaltens- und Sprachstörungen (z.B. Sprachverarmung, Stereotypien) gehen den deutlichen Gedächtnisstörungen typischerweise voraus" }
          ]
        },
        {
          id: "f020_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Primäre Alzheimer-Demenz (F00) oder vaskuläre Demenz (F01) als Ursache" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Frontotemporale Demenz (Pick-Typ)"],
      excludes: ["Alzheimer-Demenz (F00)"],
      dd: [
        { code: "F00.0", note: "Alzheimer Typ 2: Gedächtnis- und parietotemporale Ausfälle stehen früher im Vordergrund." },
        { code: "F07.0", note: "Organische Persönlichkeitsstörung ohne progredientes Demenzsyndrom." }
      ],
      codingNotes: "Zusätzlicher somatischer Code G31.0† F02.0*.",
      keywords: ["Pick", "frontotemporal", "FTD", "Enthemmung", "Frontallappen", "Persönlichkeitsveränderung"]
    },
    {
      code: "F02.1",
      block: "F00-F09",
      name: "Demenz bei Creutzfeldt-Jakob-Krankheit",
      enName: "Dementia in Creutzfeldt-Jakob disease",
      duration: "Rasch progredient (Monate bis 1–2 Jahre)",
      summary: "Rasch fortschreitende Demenz mit ausgedehnten neurologischen Symptomen (Pyramidenbahn, Extrapyramidal, Myoklonien, Ataxie) und typischem EEG.",
      groups: [
        {
          id: "f021_spec",
          title: "Diagnostische Trias / Leitlinien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Sehr rasch progrediente Demenz (innerhalb von Monaten bis 1–2 Jahren, oft < 6 Monate bei eindeutigem Befund)" },
            { id: "s2", text: "Pyramidenbahn- und extrapyramidale Zeichen mit charakteristischen Myoklonien, Tremor, Choreoathetose oder zerebellärer Ataxie" },
            { id: "s3", text: "Charakteristisches triphasisches EEG (periodische scharfe Wellenkomplexe) bzw. typische Liquor-/MRI-Befunde" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Subakute spongiforme Enzephalopathie mit Demenz"],
      excludes: ["Andere rasch progrediente Enzephalopathien (metabolisch/autoimmun)"],
      dd: [
        { code: "F00.0", note: "Alzheimer-Demenz schreitet deutlich langsamer fort und zeigt keine frühen Myoklonien/triphasischen EEG-Muster." }
      ],
      codingNotes: "Zusätzlicher somatischer Code A81.0† F02.1*. Wegen rascher Progression kann die Diagnose schon vor 6 Monaten gestellt werden.",
      keywords: ["Creutzfeldt-Jakob", "Prionen", "Myoklonien", "triphasisches EEG", "rasch progrediente Demenz"]
    },
    {
      code: "F02.2",
      block: "F00-F09",
      name: "Demenz bei Huntington-Krankheit",
      enName: "Dementia in Huntington's disease",
      duration: "≥ 6 Monate",
      onset: "Meist 30.–50. Lebensjahr",
      summary: "Demenz als Teil einer ausgedehnten autosomal-dominant vererbten Hirndegeneration (Chorea Huntington) mit choreatischen Bewegungsstörungen und subkortikaler Verlangsamung.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f022_spec",
          title: "Spezifische Kriterien Huntington (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Familienanamnese einer Huntington-Krankheit (autosomal-dominant) oder genetischer Nachweis" },
            { id: "s2", text: "Unwillkürliche choreiforme Bewegungsstörungen (Gesicht, Hände, Schultern, Gang), typischerweise vor oder parallel zur Demenz" },
            { id: "s3", text: "Subkortikale kognitive Verlangsamung und häufig frühe depressive, ängstliche oder paranoid-reizbare Symptome" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Demenz bei Chorea Huntington"],
      excludes: ["Andere choreatische Syndrome ohne Huntington-Pathologie"],
      dd: [
        { code: "F02.3", note: "Parkinson-Demenz: Rigor/Akinese/Ruhetremor statt Chorea." }
      ],
      codingNotes: "Zusätzlicher somatischer Code G10† F02.2*.",
      keywords: ["Huntington", "Chorea", "autosomal-dominant", "subkortikale Demenz"]
    },
    {
      code: "F02.3",
      block: "F00-F09",
      name: "Demenz bei primärem Parkinson-Syndrom",
      enName: "Dementia in Parkinson's disease",
      duration: "≥ 6 Monate",
      summary: "Demenz, die sich im Verlauf einer gesicherten primären Parkinson-Krankheit entwickelt (subkortikale Verlangsamung, exekutive Störungen).",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f023_spec",
          title: "Spezifische Kriterien Parkinson-Demenz (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Gesicherte Diagnose eines primären Parkinson-Syndroms (Bradykinese plus Rigor, Ruhetremor oder posturale Instabilität)" },
            { id: "s2", text: "Kognitive Defizite sind nicht allein durch Parkinson-Medikation (z.B. Anticholinergika, Dopaminagonisten) oder Depression erklärbar" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Demenz bei Paralysis agitans / Parkinson-Krankheit"],
      excludes: ["Medikamenteninduziertes Delir bei Parkinson (F05)"],
      dd: [
        { code: "F05.0", note: "Akutes Delir durch dopaminerge oder anticholinerge Medikation." },
        { code: "F32.1", note: "Depressive Episode bei Parkinson-Krankheit." }
      ],
      codingNotes: "Zusätzlicher somatischer Code G20† F02.3*.",
      keywords: ["Parkinson", "Demenz", "Bradykinese", "Rigor", "Tremor"]
    },
    {
      code: "F02.4",
      block: "F00-F09",
      name: "Demenz bei HIV-Krankheit",
      enName: "Dementia in human immunodeficiency virus [HIV] disease",
      duration: "≥ 6 Monate (oder klar progredienter HIV-Enzephalopathie-Verlauf)",
      summary: "Subkortikale Demenz im Verlauf einer HIV-Infektion ohne andere erklärende opportunistische Begleiterkrankung (AIDS-Demenz-Komplex).",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f024_spec",
          title: "Spezifische Kriterien HIV-Demenz (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Nachgewiesene HIV-Infektion" },
            { id: "s2", text: "Typisches subkortikales Bild: Vergesslichkeit, Verlangsamung, Konzentrationsschwäche, Apathie, sozialer Rückzug, ggf. Ataxie, Hyperreflexie oder Tremor" },
            { id: "s3", text: "Ausschluss anderer gleichzeitig bestehender ZNS-Infektionen oder Tumoren (z.B. Toxoplasmose, ZNS-Lymphom) als primäre Ursache" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["AIDS-Demenz-Komplex", "HIV-Enzephalopathie mit Demenz"],
      excludes: ["ZNS-Opportunisten als primäre Ursache"],
      dd: [
        { code: "F05.0", note: "Akutes Delir im Rahmen systemischer Infekte." }
      ],
      codingNotes: "Zusätzlicher Code B22.0† F02.4*.",
      keywords: ["HIV", "AIDS-Demenz", "HIV-Enzephalopathie", "subkortikal"]
    },
    {
      code: "F02.8",
      block: "F00-F09",
      name: "Demenz bei anderenorts klassifizierten Krankheitsbildern",
      enName: "Dementia in other specified diseases classified elsewhere",
      duration: "≥ 6 Monate",
      summary: "Demenz als Manifestation oder Folge einer anderen definierten somatischen/neurologischen Erkrankung (z.B. Epilepsie, MS, Neurosyphilis, Hypothyreose, Vitamin-B12-Mangel, Intoxikation).",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f028_spec",
          title: "Ätiologischer Nachweis (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Gesicherte andere spezifische Grunderkrankung (z.B. Lewy-Körper-Krankheit, MS, Neurosyphilis, Morbus Wilson, Hypothyreose, B12-Mangel, Normaldruckhydrozephalus, chron. Intoxikation)" },
            { id: "s2", text: "Kausaler Zusammenhang zwischen Grunderkrankung und Demenzsyndrom klinisch plausibel" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Demenz bei Lewy-Körper-Krankheit", "Demenz bei Multipler Sklerose", "Demenz bei Neurosyphilis", "Demenz bei Vitamin-B12-Mangel / Hypothyreose"],
      excludes: ["Alzheimer-Demenz (F00)", "Vaskuläre Demenz (F01)"],
      dd: [
        { code: "F03", note: "Nicht näher bezeichnete Demenz, wenn die Ursache noch nicht geklärt ist." }
      ],
      codingNotes: "Grunderkrankung immer primär mit Kreuz-Code (†) verschlüsseln.",
      keywords: ["Lewy-Körper", "Multiple Sklerose", "Neurosyphilis", "Hypothyreose", "Vitamin B12", "sekundäre Demenz"]
    },
    {
      code: "F03",
      block: "F00-F09",
      name: "Nicht näher bezeichnete Demenz",
      enName: "Unspecified dementia",
      duration: "≥ 6 Monate",
      summary: "Restkategorie, wenn die allgemeinen Demenz-Kriterien erfüllt sind, aber ein spezifischer Typ (F00–F02) nicht sicher zugeordnet werden kann.",
      groups: [
        dementiaCoreGroup(),
        {
          id: "f03_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Spezifische Ätiologie nach F00, F01 oder F02 eindeutig feststellbar" },
            { id: "e2", text: "Akutes Delir (F05) ohne vorbestehende Demenz" }
          ]
        }
      ],
      specifiers: dementiaFifthSpec(),
      includes: ["Präsenile Demenz o.n.A.", "Senile Demenz o.n.A."],
      excludes: ["Senilität o.n.A. (R54)", "Demenz mit Delir (F05.1)"],
      dd: [
        { code: "F00.1", note: "Alzheimer-Demenz mit spätem Beginn." },
        { code: "F01.1", note: "Vaskuläre Demenz." }
      ],
      codingNotes: "Nur verwenden, wenn trotz Abklärung keine spezifische Zuordnung zu F00–F02 möglich ist.",
      keywords: ["Demenz", "nicht näher bezeichnet", "unspezifische Demenz"]
    },
    {
      code: "F04",
      block: "F00-F09",
      name: "Organisches amnestisches Syndrom, nicht durch Alkohol oder andere psychotrope Substanzen bedingt",
      enName: "Organic amnesic syndrome, not induced by alcohol and other psychoactive substances",
      duration: "Variabel (akut bis chronisch)",
      summary: "Ausgeprägte Beeinträchtigung des Kurz- und Langzeitgedächtnisses bei erhaltenem Immediatgedächtnis und ohne allgemeinen kognitiven Abbau oder Bewusstseinstrübung.",
      groups: [
        {
          id: "f04_core",
          title: "Kernsymptome (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte Gedächtnisstörung für neue Inhalte (anterograde Amnesie) und verminderter Abruf vergangener Erfahrungen (retrograde Amnesie), zeitliche Abfolge gestört" },
            { id: "c2", text: "Anamnestischer oder objektiver Nachweis einer Hirnschädigung/-erkrankung (insbes. Dienzephalon oder bilaterale mediale Temporallappen, z.B. Trauma, Hypoxie, Tumor, Enzephalitis, nicht-alkoholischer Thiaminmangel)" },
            { id: "c3", text: "Erhaltenes Immediatgedächtnis (sofortige Wiedergabe), keine Bewusstseinstrübung, keine Aufmerksamkeitsstörung und keine globale intellektuelle Beeinträchtigung (keine Demenz)" }
          ]
        },
        {
          id: "f04_opt",
          title: "Häufige Begleitsymptome (unterstützend, nicht obligat)",
          rule: "optional",
          items: [
            { id: "o1", text: "Konfabulationen (Füllen von Gedächtnislücken)" },
            { id: "o2", text: "Apathie, Antriebsmangel oder fehlende Krankheitseinsicht" }
          ]
        },
        {
          id: "f04_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Durch Alkohol oder andere psychotrope Substanzen bedingt (→ F1x.6 codieren)" },
            { id: "e2", text: "Dissoziative Amnesie (F44.0) ohne organische Hirnschädigung" },
            { id: "e3", text: "Vollbild einer Demenz (F00–F03) oder eines Delirs (F05)" }
          ]
        }
      ],
      includes: ["Nicht-alkoholisches Korsakow-Syndrom"],
      excludes: ["Alkoholisches/substanzbedingtes Korsakow-Syndrom (F10.6 / F1x.6)", "Dissoziative Amnesie (F44.0)", "Transiente globale Amnesie (G45.4)"],
      dd: [
        { code: "F1x.6", note: "Substanzinduziertes amnestisches Syndrom (z.B. alkoholisches Korsakow-Syndrom F10.6)." },
        { code: "F44.0", note: "Dissoziative Amnesie: psychogen, meist umschriebene traumatische Ereignisse, kein organischer Befund." }
      ],
      codingNotes: "Bei Alkohol- oder Substanzursache zwingend F10.6 bzw. F1x.6 statt F04 codieren.",
      keywords: ["amnestisches Syndrom", "Korsakow", "anterograde Amnesie", "Konfabulation", "Temporallappen"]
    },
    {
      code: "F05.0",
      block: "F00-F09",
      name: "Delir, nicht durch Alkohol oder andere psychotrope Substanzen bedingt (ohne Demenz)",
      enName: "Delirium, not superimposed on dementia, so described",
      duration: "Akuter Beginn, meist Tage bis < 4 Wochen (max. < 6 Monate)",
      summary: "Ätiologisch unspezifisches hirnorganisches Syndrom mit gleichzeitig auftretenden Störungen des Bewusstseins, der Aufmerksamkeit, der Wahrnehmung, des Denkens, des Gedächtnisses, der Psychomotorik, der Emotionalität und des Schlaf-Wach-Rhythmus.",
      groups: [
        {
          id: "f050_core",
          title: "Kernsymptome des Delirs (alle 5 Bereiche erforderlich)",
          rule: "all",
          note: "Schweregrad variiert von leicht bis sehr schwer; typisch ist der rasche Beginn und der fluktuierende Tagesverlauf.",
          items: [
            { id: "c1", text: "Störung des Bewusstseins und der Aufmerksamkeit (von Benommenheit bis Koma; verminderte Fähigkeit, Aufmerksamkeit zu richten, zu fokussieren und aufrechtzuerhalten)" },
            { id: "c2", text: "Globale Störung der Kognition (Wahrnehmungsverzerrungen, Illusionen/Halluzinationen meist optisch; gestörtes abstraktes Denken/Auffassung; gestörtes Kurzzeit- & Immediatgedächtnis; zeitliche, örtliche oder personelle Desorientiertheit)" },
            { id: "c3", text: "Psychomotorische Störungen (Hypo- oder Hyperaktivität, rascher unvorhersehbarer Wechsel, verlängerte Reaktionszeit, vermehrter/verminderter Redefluss, verstärkte Schreckreaktion)" },
            { id: "c4", text: "Störung des Schlaf-Wach-Rhythmus (Schlaflosigkeit, Umkehr des Rhythmus, nächtliche Verschlimmerung / «Sundowning», lebhafte Alpträume die ins Wachleben übergehen)" },
            { id: "c5", text: "Affektive Störungen (Depression, Angst, Furcht, Reizbarkeit, Euphorie, Apathie oder ratlose Verwirrtheit)" },
            { id: "c6", text: "Verlauf: Akuter Beginn mit deutlichen Tagesschwankungen (Fluktuation) und Gesamtdauer unter 6 Monaten" },
            { id: "c7", text: "Nachweis einer zugrunde liegenden somatischen/zerebralen Ursache (Infekt, Elektrolyt-/Stoffwechselstörung, postoperativ, Hypoxie, Medikation ohne Substanzabhängigkeit)" }
          ]
        },
        {
          id: "f050_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Durch Alkohol- oder Substanzentzug bedingt (→ F10.4 / F1x.4 codieren)" },
            { id: "e2", text: "Vorbestehende Demenz liegt zusätzlich vor (→ F05.1 codieren)" }
          ]
        }
      ],
      includes: ["Akutes hirnorganisches Syndrom", "Akuter Verwirrtheitszustand (nicht alkoholisch)", "Akute infektiöse Psychose"],
      excludes: ["Delirium tremens / Entzugsdelir (F10.4 / F1x.4)", "Delir bei Demenz (F05.1)"],
      dd: [
        { code: "F05.1", note: "Delir bei vorbestehender Demenz." },
        { code: "F1x.4", note: "Substanzentzugssyndrom mit Delir (z.B. F10.4 Alkoholdelir)." },
        { code: "F23.0", note: "Akute polymorphe psychotische Störung: klares Bewusstsein, keine organische Ursache." }
      ],
      codingNotes: "Wenn eine Demenz vorbesteht, F05.1 wählen. Zugrunde liegende körperliche Erkrankung zusätzlich codieren.",
      keywords: ["Delir", "Bewusstseinstrübung", "Desorientiertheit", "Fluktuation", "optische Halluzinationen", "Verwirrtheit", "Sundowning"]
    },
    {
      code: "F05.1",
      block: "F00-F09",
      name: "Delir bei Demenz",
      enName: "Delirium, superimposed on dementia",
      duration: "Akute Verschlechterung auf dem Boden einer ≥ 6 Mon. bestehenden Demenz",
      summary: "Vollbild eines akuten Delirs (F05.0), das sich auf eine bereits bestehende Demenz (F00–F03) aufpfropft.",
      groups: [
        {
          id: "f051_core",
          title: "Erforderliche Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Alle Kriterien eines Delirs (Bewusstseins-/Aufmerksamkeitsstörung, akute kognitive Verschlechterung, psychomotorische Störung, Schlaf-Wach-Störung, fluktuierender Verlauf)" },
            { id: "c2", text: "Gesicherte vorbestehende Demenz (F00–F03) vor Beginn des akuten Delirs" }
          ]
        },
        {
          id: "f051_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Substanz- oder Alkoholentzugsdelir (→ F1x.4)" }
          ]
        }
      ],
      includes: ["Delir auf dem Boden einer Alzheimer- oder vaskulären Demenz"],
      excludes: ["Delir ohne Demenz (F05.0)"],
      dd: [
        { code: "F05.0", note: "Delir ohne vorbestehende Demenz." },
        { code: "F00.1", note: "Alzheimer-Demenz ohne akute Bewusstseinsstörung." }
      ],
      codingNotes: "Zugrunde liegende Demenz (F00–F03) sowie den somatischen Auslöser des Delirs zusätzlich codieren.",
      keywords: ["Delir bei Demenz", "akute Verwirrtheit", "Demenz", "Bewusstseinstrübung"]
    },
    {
      code: "F06.0",
      block: "F00-F09",
      name: "Organische Halluzinose",
      enName: "Organic hallucinosis",
      duration: "Anhaltend oder wiederkehrend",
      summary: "Anhaltende oder wiederkehrende Halluzinationen (meist optisch oder akustisch) bei klarem Bewusstsein als Folge einer nachweisbaren organischen Erkrankung.",
      groups: [
        organicGeneralGroup("f060"),
        {
          id: "f060_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Anhaltende oder wiederkehrende Halluzinationen in beliebiger Sinnesmodalität (meist optisch oder akustisch)" },
            { id: "s2", text: "Auftreten bei klarem Bewusstsein (kein Delir) und ohne signifikanten intellektuellen Abbau" },
            { id: "s3", text: "Keine vorherrschende Affektstörung und keine vorherrschende Wahnbildung (Wahngedanken höchstens sekundär zur Halluzination)" }
          ]
        },
        {
          id: "f060_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Alkohol- oder substanzbedingte Halluzinose (→ F10.52 / F1x.52)" },
            { id: "e2", text: "Schizophrenie (F20) ohne nachweisbare organische Ursache" }
          ]
        }
      ],
      includes: ["Dermatozoenwahn bei organischer Ursache", "Organisch halluzinatorischer Zustand (nicht alkoholisch)"],
      excludes: ["Alkoholhalluzinose (F10.52)", "Schizophrenie (F20)"],
      dd: [
        { code: "F1x.5", note: "Substanzinduzierte psychotische Störung (z.B. Alkoholhalluzinose F10.52)." },
        { code: "F06.2", note: "Organische wahnhafte Störung: Wahnphänomene stehen im Vordergrund." }
      ],
      codingNotes: "Krankheitseinsicht kann erhalten sein oder fehlen.",
      keywords: ["organische Halluzinose", "optische Halluzinationen", "akustische Halluzinationen", "klares Bewusstsein"]
    },
    {
      code: "F06.1",
      block: "F00-F09",
      name: "Organische katatone Störung",
      enName: "Organic catatonic disorder",
      duration: "Variabel",
      summary: "Organisch bedingte Störung mit ausgeprägter psychomotorischer Hemmung (Stupor) oder Erregung und katatonen Phänomenen.",
      groups: [
        organicGeneralGroup("f061"),
        {
          id: "f061_spec",
          title: "Spezifische Kriterien (mind. 1 erforderlich)",
          rule: "min",
          min: 1,
          items: [
            { id: "s1", text: "Stupor (ausgeprägte Verminderung bis Fehlen spontaner Bewegungen mit Mutismus, Negativismus und starrer Haltung)" },
            { id: "s2", text: "Katatone Erregung (ausgeprägte motorische Unruhe mit oder ohne Aggressivität)" },
            { id: "s3", text: "Rascher, unvorhersehbarer Wechsel zwischen Stupor und Erregung (ggf. mit Stereotypien, wächserner Biegsamkeit / Flexibilitas cerea, impulsiven Handlungen)" }
          ]
        },
        {
          id: "f061_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Katatone Schizophrenie (F20.2) ohne organische Grunderkrankung" },
            { id: "e2", text: "Dissoziativer Stupor (F44.2)" }
          ]
        }
      ],
      includes: ["Organischer Stupor (z.B. bei Enzephalitis, CO-Intoxikation)"],
      excludes: ["Katatone Schizophrenie (F20.2)", "Dissoziativer Stupor (F44.2)"],
      dd: [
        { code: "F20.2", note: "Katatone Schizophrenie: keine nachweisbare körperliche/zerebrale Ursache." },
        { code: "F05.0", note: "Delir: Bewusstseinstrübung abklären." }
      ],
      codingNotes: "Besonders häufig bei Enzephalitis, Autoimmunenzephalitis oder Kohlenmonoxidvergiftung.",
      keywords: ["kataton", "Stupor", "Mutismus", "Flexibilitas cerea", "organische Katatonie"]
    },
    {
      code: "F06.2",
      block: "F00-F09",
      name: "Organische wahnhafte [schizophreniforme] Störung",
      enName: "Organic delusional [schizophrenia-like] disorder",
      duration: "Anhaltend oder wiederkehrend",
      summary: "Organisch bedingte Störung mit anhaltenden oder wiederkehrenden Wahnvorstellungen, ggf. begleitet von Halluzinationen oder schizophrenieähnlichen Symptomen.",
      groups: [
        organicGeneralGroup("f062"),
        {
          id: "f062_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Anhaltende oder wiederkehrende Wahnvorstellungen (Verfolgungs-, Körperveränderungs-, Eifersuchts-, Krankheits- oder Todeswahn) stehen im Vordergrund" },
            { id: "s2", text: "Klares Bewusstsein und erhaltene intellektuelle Grundfunktionen (keine Demenz, kein Delir)" }
          ]
        },
        {
          id: "f062_opt",
          title: "Mögliche Begleitphänomene (optional)",
          rule: "optional",
          items: [
            { id: "o1", text: "Halluzinationen, formale Denkstörungen oder vereinzelte katatone Symptome" }
          ]
        },
        {
          id: "f062_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Schizophrenie (F20) oder anhaltende wahnhafte Störung (F22) ohne nachweisbare organische Ursache" },
            { id: "e2", text: "Substanzinduzierte psychotische Störung (F1x.5)" }
          ]
        }
      ],
      includes: ["Paranoide und paranoid-halluzinatorische organische Zustände", "Schizophreniforme Psychose bei Epilepsie"],
      excludes: ["Schizophrenie (F20)", "Substanzinduzierte psychotische Störung (F1x.5)"],
      dd: [
        { code: "F20.0", note: "Paranoide Schizophrenie: kein kausaler Nachweis einer Hirn- oder Systemerkrankung." },
        { code: "F06.0", note: "Organische Halluzinose: Halluzinationen ohne dominierenden Wahn." }
      ],
      codingNotes: "Nicht allein aufgrund unspezifischer Befunde wie leichter Ventrikelerweiterung im CT diagnostizieren!",
      keywords: ["organischer Wahn", "schizophreniform", "Epilepsie-Psychose", "Wahnvorstellungen"]
    },
    {
      code: "F06.3",
      block: "F00-F09",
      name: "Organische affektive Störungen",
      enName: "Organic mood [affective] disorders",
      duration: "Entsprechend jeweiliger affektiver Episode",
      summary: "Veränderung der Stimmung oder des Affekts (manisch, bipolar, depressiv oder gemischt) als direkte Folge einer nachweisbaren organischen Erkrankung.",
      groups: [
        organicGeneralGroup("f063"),
        {
          id: "f063_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Klinisches Bild erfüllt die Kriterien einer manischen, hypomanischen, bipolaren, depressiven oder gemischten affektiven Störung (analog F30–F33)" },
            { id: "s2", text: "Direkte kausale Verursachung durch die körperliche/zerebrale Erkrankung (nicht blosse psychische Reaktion auf die Diagnose einer schweren Krankheit)" }
          ]
        },
        {
          id: "f063_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Primäre affektive Störung (F30–F39) oder Anpassungsstörung (F43.2) als psychische Reaktion auf körperliche Erkrankung" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f063_sub",
          label: "5. Stelle · Affektiver Subtyp",
          options: [
            { suffix: "", label: "F06.3 · Nicht näher differenziert" },
            { suffix: "0", label: "F06.30 · Organische manische Störung" },
            { suffix: "1", label: "F06.31 · Organische bipolare affektive Störung" },
            { suffix: "2", label: "F06.32 · Organische depressive Störung" },
            { suffix: "3", label: "F06.33 · Organische gemischte affektive Störung" }
          ]
        }
      ],
      includes: ["Postinfektiöse organische Depression", "Depression bei Hypothyreose oder Morbus Cushing", "Manie bei Steroidtherapie oder ZNS-Läsion"],
      excludes: ["Nicht-organische affektive Störungen (F30–F39)", "Anpassungsstörung bei somatischer Krankheit (F43.2)"],
      dd: [
        { code: "F32.1", note: "Primäre depressive Episode ohne direkte organische Ursache." },
        { code: "F43.2", note: "Anpassungsstörung: psychologische Reaktion auf das Wissen um eine körperliche Erkrankung." }
      ],
      codingNotes: "5. Stelle (.30–.33) präzisiert den affektiven Pol. Grunderkrankung separat codieren.",
      keywords: ["organische Depression", "organische Manie", "Hypothyreose", "Cushing", "affektiv organisch"]
    },
    {
      code: "F06.4",
      block: "F00-F09",
      name: "Organische Angststörung",
      enName: "Organic anxiety disorder",
      duration: "Variabel",
      summary: "Angststörung mit Merkmalen einer generalisierten Angststörung (F41.1) oder Panikstörung (F41.0) als direkte Folge einer organischen Erkrankung (z.B. Hyperthyreose, Phäochromozytom, Temporallappenepilepsie).",
      groups: [
        organicGeneralGroup("f064"),
        {
          id: "f064_spec",
          title: "Spezifische Kriterien (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Wesentliche deskriptive Merkmale einer Panikstörung (F41.0), einer generalisierten Angststörung (F41.1) oder einer Kombination beider sind erfüllt" }
          ]
        },
        {
          id: "f064_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Primäre Angststörung (F41) ohne somatische/zerebrale Ursache" }
          ]
        }
      ],
      includes: ["Angstsyndrom bei Hyperthyreose, Phäochromozytom, Hypoglykämie oder Temporallappenepilepsie"],
      excludes: ["Nicht-organische Angststörungen (F41)"],
      dd: [
        { code: "F41.0", note: "Panikstörung ohne organische Ursache." },
        { code: "F41.1", note: "Generalisierte Angststörung ohne organische Ursache." }
      ],
      codingNotes: "Somatische Grunderkrankung zusätzlich codieren.",
      keywords: ["organische Angst", "Hyperthyreose", "Phäochromozytom", "Panik organisch"]
    },
    {
      code: "F06.5",
      block: "F00-F09",
      name: "Organische dissoziative Störung",
      enName: "Organic dissociative disorder",
      duration: "Variabel",
      summary: "Dissoziatives Syndrom (entsprechend F44.0–F44.8) als nachweisbare Folge einer zerebralen oder systemischen Erkrankung.",
      groups: [
        organicGeneralGroup("f065"),
        {
          id: "f065_spec",
          title: "Spezifische Kriterien (erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Kriterien einer der dissoziativen Störungen (F44) — teilweiser oder vollständiger Verlust der normalen Integration von Erinnerungen, Identität, Wahrnehmung oder Bewegungskontrolle — sind erfüllt" }
          ]
        }
      ],
      includes: ["Organische dissoziative Zustände"],
      excludes: ["Nicht-organische dissoziative Störungen (F44)"],
      dd: [
        { code: "F44.0", note: "Dissoziative Störung psychogener Ätiologie." }
      ],
      codingNotes: "Nur vergeben, wenn ein klarer organischer Kausalzusammenhang gesichert ist.",
      keywords: ["organisch dissoziativ", "Dissoziation", "F06.5"]
    },
    {
      code: "F06.6",
      block: "F00-F09",
      name: "Organische emotional labile [asthenische] Störung",
      enName: "Organic emotionally labile [asthenic] disorder",
      duration: "Variabel",
      summary: "Organisch bedingte emotionale Inkontinenz oder Labilität, Ermüdbarkeit und vielfältige unangenehme körperliche Missempfindungen (Schwindel, Schmerzen).",
      groups: [
        organicGeneralGroup("f066"),
        {
          id: "f066_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Ausgeprägte und anhaltende emotionale Inkontinenz oder Affektlabilität" },
            { id: "s2", text: "Rasche Ermüdbarkeit (Asthenie) und/oder vielfältige körperliche Missempfindungen (Schwindel, Schmerzen)" }
          ]
        }
      ],
      includes: ["Zerebrovaskuläre/hypertensive asthenisch-emotionale Störung"],
      excludes: ["Somatoforme Störungen (F45)", "Neurasthenie (F48.0)"],
      dd: [
        { code: "F48.0", note: "Neurasthenie ohne organische Grunderkrankung." }
      ],
      codingNotes: "Häufig im Zusammenhang mit zerebrovaskulärer Erkrankung oder Hypertonie.",
      keywords: ["emotional labil", "asthenisch", "Affektinkontinenz", "Ermüdbarkeit", "organisch"]
    },
    {
      code: "F06.7",
      block: "F00-F09",
      name: "Leichte kognitive Störung",
      enName: "Mild cognitive disorder",
      duration: "Tage bis Wochen oder länger",
      summary: "Objektivierbare Abnahme der kognitiven Leistungsfähigkeit (Gedächtnis, Lernen, Konzentration) bei organischer Grunderkrankung, die nicht den Schweregrad einer Demenz, eines Delirs oder eines amnestischen Syndroms erreicht.",
      groups: [
        organicGeneralGroup("f067"),
        {
          id: "f067_spec",
          title: "Spezifische Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "s1", text: "Gedächtnisschwäche, Lernschwierigkeiten und verminderte Konzentrationsfähigkeit über längere Zeit, häufig mit geistiger Ermüdung" },
            { id: "s2", text: "Objektive kognitive Beeinträchtigung in neuropsychologischer Testung nachweisbar" },
            { id: "s3", text: "Schweregrad erreicht NICHT das Vollbild einer Demenz (F00–F03), eines organischen amnestischen Syndroms (F04) oder eines Delirs (F05)" }
          ]
        },
        {
          id: "f067_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Kriterien für Demenz (F00–F03), Delir (F05) oder postenzephalitisches/postkontusionelles Syndrom (F07.1/F07.2) sind erfüllt" }
          ]
        }
      ],
      includes: ["MCI bei somatischer/zerebraler Erkrankung"],
      excludes: ["Demenz (F00–F03)", "Postkontusionelles Syndrom (F07.2)"],
      dd: [
        { code: "F00.1", note: "Beginnende Demenz: wenn Alltagsfunktionen bereits klar beeinträchtigt und ≥ 6 Monate bestehend." },
        { code: "F07.2", note: "Organisches Psychosyndrom nach Schädel-Hirn-Trauma." }
      ],
      codingNotes: "Kann Infektionen oder körperlichen Erkrankungen vorausgehen, sie begleiten oder ihnen folgen.",
      keywords: ["leichte kognitive Störung", "MCI", "Konzentrationsstörung", "Gedächtnisschwäche", "organisch"]
    },
    {
      code: "F07.0",
      block: "F00-F09",
      name: "Organische Persönlichkeitsstörung",
      enName: "Organic personality disorder",
      duration: "Anhaltend (überdauernde Veränderung nach Hirnschädigung)",
      summary: "Deutliche Veränderung der prämorbiden habituellen Verhaltensmuster (Affekte, Bedürfnisse, Impulse, Kognition) infolge einer Hirnerkrankung, -schädigung oder -funktionsstörung.",
      groups: [
        {
          id: "f070_base",
          title: "Grundvoraussetzung (erforderlich)",
          rule: "all",
          items: [
            { id: "b1", text: "Gesicherte Anamnese oder Nachweis einer Hirnerkrankung, -schädigung oder -funktionsstörung (z.B. Frontallappenläsion, Schädel-Hirn-Trauma, Epilepsie, Tumor)" }
          ]
        },
        {
          id: "f070_traits",
          title: "Persönlichkeits- und Verhaltensänderungen (mind. 2 von 6 erforderlich)",
          rule: "min",
          min: 2,
          items: [
            { id: "t1", text: "Deutlich verminderte Fähigkeit, zielgerichtete Aktivitäten durchzuhalten (bes. solche mit längerer Zeitspanne und verzögerter Belohnung)" },
            { id: "t2", text: "Verändertes emotionales Verhalten: Affektlabilität, flache/ungerechtfertigte Heiterkeit (Euphorie, Witzelsucht), rascher Wechsel zu Reizbarkeit, Wut oder Aggression, oder dominierende Apathie" },
            { id: "t3", text: "Ausleben von Bedürfnissen und Impulsen ohne Rücksicht auf Konsequenzen oder soziale Konventionen (dissoziale Akte, Stehlen, unangemessene sexuelle Annäherungen, hemmungsloses Essen, Vernachlässigung der Körperpflege)" },
            { id: "t4", text: "Kognitive Störungen in Form von Misstrauen, paranoiden Ideen und/oder übermässiger Beschäftigung mit einem einzelnen (oft abstrakten) Thema (z.B. Religion, Recht/Unrecht)" },
            { id: "t5", text: "Ausgeprägte Veränderung der Sprachgeschwindigkeit und des Sprachflusses (Umständlichkeit, Überinklusivität, Klebrigkeit / Viskosität, Hypergraphie)" },
            { id: "t6", text: "Verändertes Sexualverhalten (Hyposexualität oder Wechsel der sexuellen Präferenz)" }
          ]
        },
        {
          id: "f070_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Primäre Persönlichkeitsstörung (F60) seit Jugend ohne Hirnschädigung" },
            { id: "e2", text: "Andauernde Persönlichkeitsänderung nach Extrembelastung oder psychischer Krankheit (F62)" }
          ]
        }
      ],
      includes: ["Frontallappensyndrom", "Persönlichkeitsstörung bei limbischer Epilepsie", "Lobotomie-Syndrom", "Organisches pseudopsychopathisches / pseudodepressives Syndrom"],
      excludes: ["Andauernde Persönlichkeitsänderung (F62)", "Postkontusionelles Syndrom (F07.2)", "Spezifische Persönlichkeitsstörungen (F60)"],
      dd: [
        { code: "F60.2", note: "Dissoziale Persönlichkeitsstörung: Beginn in Kindheit/Jugend ohne Hirnschädigung." },
        { code: "F02.0", note: "Pick-Demenz: fortschreitendes Demenzsyndrom." }
      ],
      codingNotes: "Typisch nach Frontallappen- oder Temporallappenläsionen (inkl. limbischer Epilepsie).",
      keywords: ["Frontallappensyndrom", "organische Persönlichkeitsstörung", "Witzelsucht", "Enthemmung", "Apathie", "Viskosität"]
    },
    {
      code: "F07.1",
      block: "F00-F09",
      name: "Postenzephalitisches Syndrom",
      enName: "Postencephalitic syndrome",
      duration: "Residual (häufig reversibel)",
      summary: "Unspezifische, variable Residual-Verhaltensänderungen nach überstandener viraler oder bakterieller Enzephalitis.",
      groups: [
        {
          id: "f071_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Gesicherte überstandene virale oder bakterielle Enzephalitis" },
            { id: "c2", text: "Residuale Verhaltens- und Befindensänderungen: Unwohlsein, Apathie, Reizbarkeit, kognitive Leistungsminderung, Schlaf-/Appetitstörungen oder verändertes Sexual-/Sozialverhalten" },
            { id: "c3", text: "Ggf. residuale neurologische Ausfälle (Lähmungen, Taubheit, Aphasie, Apraxie); im Gegensatz zu F07.0 prinzipiell reversibel" }
          ]
        }
      ],
      includes: ["Zustand nach Enzephalitis mit psychischen Restsymptomen"],
      excludes: ["Organische Persönlichkeitsstörung (F07.0)"],
      dd: [
        { code: "F07.0", note: "Organische Persönlichkeitsstörung: dauerhaft irreversibel und stärker persönlichkeitsverändernd." }
      ],
      codingNotes: "Reversibilität unterscheidet F07.1 wesentlich von F07.0.",
      keywords: ["postenzephalitisch", "Enzephalitis", "Residualsyndrom"]
    },
    {
      code: "F07.2",
      block: "F00-F09",
      name: "Organisches Psychosyndrom nach Schädel-Hirn-Trauma (Postkontusionelles Syndrom)",
      enName: "Postconcussional syndrome",
      duration: "Folgend auf Schädeltrauma",
      summary: "Syndrom nach Schädel-Hirn-Trauma (meist mit Bewusstlosigkeit) mit Kopfschmerzen, Schwindel, Erschöpfung, Reizbarkeit, Konzentrations-/Gedächtnisschwierigkeiten und verminderter Belastbarkeit.",
      groups: [
        {
          id: "f072_base",
          title: "Trauma-Nachweis (erforderlich)",
          rule: "all",
          items: [
            { id: "b1", text: "Anamnestisch gesichertes Schädel-Hirn-Trauma, in der Regel schwer genug, um Bewusstlosigkeit auszulösen" }
          ]
        },
        {
          id: "f072_sym",
          title: "Typische Symptome (mind. 3 erforderlich)",
          rule: "min",
          min: 3,
          items: [
            { id: "s1", text: "Kopfschmerzen, Schwindel (meist ohne typische Drehschwindel-Merkmale), allgemeines Unwohlsein oder rasche Erschöpfbarkeit" },
            { id: "s2", text: "Reizbarkeit, emotionale Labilität, Depression oder Angst" },
            { id: "s3", text: "Subjektive Konzentrations-, Gedächtnis- oder geistige Leistungsstörungen (ohne ausgeprägte objektive Defizite)" },
            { id: "s4", text: "Schlafstörungen" },
            { id: "s5", text: "Verminderte Toleranz gegenüber Stress, emotionaler Erregung oder Alkohol" },
            { id: "s6", text: "Übertriebene Beschäftigung mit den Beschwerden und Angst vor bleibendem Hirnschaden (hypochondrische Entwicklung)" }
          ]
        }
      ],
      includes: ["Postkommotionelles Syndrom", "Postkontusionelles Syndrom", "Posttraumatisches Hirnsyndrom (nicht psychotisch)"],
      excludes: ["Aktuelle intrakranielle Verletzung (S06)", "Organische Persönlichkeitsstörung (F07.0)"],
      dd: [
        { code: "F43.1", note: "PTBS: Intrusionen, Flashbacks, Vermeidung nach traumatischem Ereignis." },
        { code: "F45.0", note: "Somatoforme Störung ohne kausales Schädel-Hirn-Trauma." }
      ],
      codingNotes: "Ätiologie oft multifaktoriell (organisch + psychologisch).",
      keywords: ["Schädel-Hirn-Trauma", "SHT", "Postkontusionell", "Postkommotionell", "Kopfschmerzen", "Schwindel"]
    },
    {
      code: "F09",
      block: "F00-F09",
      name: "Nicht näher bezeichnete organische oder symptomatische psychische Störung",
      enName: "Unspecified organic or symptomatic mental disorder",
      duration: "Variabel",
      summary: "Restkategorie für organische oder symptomatische psychische Störungen, die keiner spezifischen Kategorie F00–F07 zugeordnet werden können.",
      groups: [
        {
          id: "f09_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Gesicherte oder hochwahrscheinliche organische/symptomatische Verursachung der psychischen Störung" },
            { id: "c2", text: "Keine spezifische Kategorie aus F00–F07 zutreffend" }
          ]
        }
      ],
      includes: ["Organische Psychose o.n.A.", "Symptomatische Psychose o.n.A."],
      excludes: ["Psychose o.n.A. ohne organische Ursache (F29)"],
      dd: [
        { code: "F06.2", note: "Organische wahnhafte Störung." },
        { code: "F29", note: "Nicht näher bezeichnete nichtorganische Psychose." }
      ],
      codingNotes: "Somatische Grunderkrankung wenn bekannt zusätzlich verschlüsseln.",
      keywords: ["organische Psychose", "symptomatische Psychose", "F09"]
    },

    /* ===================== F10–F19 (mit Substanz-Selektor F10–F19) ===================== */
    {
      code: "F1x.0",
      block: "F10-F19",
      name: "Akute Intoxikation durch psychotrope Substanzen",
      enName: "Acute intoxication",
      duration: "Vorübergehend (Stunden bis wenige Tage, dosisabhängig)",
      substancePicker: true,
      summary: "Vorübergehender Zustand nach Aufnahme einer psychotropen Substanz mit Störungen von Bewusstsein, Kognition, Wahrnehmung, Affekt, Verhalten oder physiologischen Funktionen.",
      groups: [
        {
          id: "f10_core",
          title: "Kriterien der akuten Intoxikation (alle erforderlich)",
          rule: "all",
          note: "Wähle oben die exakte Substanzgruppe (F10–F19) und unten bei Bedarf die 5. Stelle (.00–.07).",
          items: [
            { id: "c1", text: "Nachweisbare kürzliche Aufnahme einer psychotropen Substanz in ausreichend hoher Dosis" },
            { id: "c2", text: "Störungen des Bewusstseins, der Kognition, der Wahrnehmung, des Affekts, des Verhaltens oder anderer psychophysiologischer Funktionen (dosisabhängig und substanzspezifisch)" },
            { id: "c3", text: "Symptome sind direkt auf die akute pharmakologische Wirkung zurückzuführen und bilden sich mit Abbau der Substanz vollständig zurück (sofern keine Gewebeschäden/Komplikationen entstehen)" }
          ]
        },
        {
          id: "f10_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Schwerere anhaltende Substanzstörung (z.B. schädlicher Gebrauch .1, Abhängigkeit .2 oder psychotische Störung .5) ist die eigentliche Hauptdiagnose (dann nicht primär .0 codieren)" },
            { id: "e2", text: "Symptome besser erklärbar durch somatische Erkrankung (z.B. Schädel-Hirn-Trauma, Hypoglykämie) oder andere psychische Störung" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f10_5",
          label: "5. Stelle · Komplikationen der Intoxikation",
          options: [
            { suffix: "", label: "Ohne 5. Stelle" },
            { suffix: "0", label: ".00 · Unkompliziert" },
            { suffix: "1", label: ".01 · Mit Trauma oder anderer körperlicher Verletzung" },
            { suffix: "2", label: ".02 · Mit sonstigen medizinischen Komplikationen (z.B. Hämatemesis, Aspiration)" },
            { suffix: "3", label: ".03 · Mit Delir" },
            { suffix: "4", label: ".04 · Mit Wahrnehmungsstörungen" },
            { suffix: "5", label: ".05 · Mit Koma" },
            { suffix: "6", label: ".06 · Mit Krampfanfällen" },
            { suffix: "7", label: ".07 · Pathologischer Rausch (nur Alkohol F10.07)" }
          ]
        }
      ],
      includes: ["Akute Trunkenheit (F10.0)", "«Bad trip» bei Halluzinogenen (F16.0)", "Pathologischer Rausch (F10.07)"],
      excludes: ["Intoxikation im Sinne von Vergiftung (T36–T50)"],
      dd: [
        { code: "F1x.1", note: "Schädlicher Gebrauch: nachweisbare körperliche oder psychische Gesundheitsschädigung." },
        { code: "F1x.3", note: "Entzugssyndrom: Symptome nach Absetzen/Reduktion." },
        { code: "F05.0", note: "Organisches Delir anderer Ursache (z.B. Hypoglykämie, SHT)." }
      ],
      codingNotes: "F1x.0 nur als Hauptdiagnose verwenden, wenn kein anhaltenderes substanzbezogenes Problem (.1, .2, .5) vorliegt. Bei Begleitverletzungen 5. Stelle nutzen.",
      keywords: ["Intoxikation", "Rausch", "Trunkenheit", "Bad trip", "Alkohol", "Cannabis", "Opioide", "Kokain", "Substanzen"]
    },
    {
      code: "F1x.1",
      block: "F10-F19",
      name: "Schädlicher Gebrauch psychotroper Substanzen",
      enName: "Harmful use",
      duration: "Wiederholt / anhaltendes Konsummuster",
      substancePicker: true,
      summary: "Konsummuster einer psychotropen Substanz, das zu einer tatsächlichen körperlichen oder psychischen Gesundheitsschädigung führt (ohne dass ein Abhängigkeitssyndrom vorliegt).",
      groups: [
        {
          id: "f11_core",
          title: "Kriterien für schädlichen Gebrauch (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Eindeutiger Nachweis, dass der Substanzkonsum eine tatsächliche körperliche Gesundheitsschädigung (z.B. Hepatitis durch Injektion, Leberschaden) ODER eine psychische Schädigung (z.B. sekundäre depressive Episoden nach massivem Alkoholkonsum) verursacht oder wesentlich dazu beigetragen hat" },
            { id: "c2", text: "Art der Schädigung ist klar identifizierbar und dokumentierbar (blosse soziale Ablehnung, Verhaftung oder Ehekonflikte allein genügen nach WHO NICHT!)" }
          ]
        },
        {
          id: "f11_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Abhängigkeitssyndrom (F1x.2) liegt vor (Abhängigkeit hat Vorrang!)" },
            { id: "e2", text: "Psychotische Störung (F1x.5) oder andere spezifischere substanzbedingte Störung liegt vor" }
          ]
        }
      ],
      includes: ["Missbrauch psychotroper Substanzen (mit Gesundheitsschaden)"],
      excludes: ["Abhängigkeitssyndrom (F1x.2)", "Akute Intoxikation ohne Folgeschaden (F1x.0)"],
      dd: [
        { code: "F1x.2", note: "Abhängigkeitssyndrom: ≥ 3 von 6 Abhängigkeitskriterien innerhalb von 12 Monaten." },
        { code: "F1x.0", note: "Akute Intoxikation: einmaliger Rausch ohne nachweisbare Gesundheitsschädigung." }
      ],
      codingNotes: "Wichtiges WHO-Kriterium: Rein soziale Folgen (z.B. Führerscheinentzug, Streit) reichen für F1x.1 NICHT aus — es braucht einen dokumentierten körperlichen oder psychischen Gesundheitsschaden.",
      keywords: ["schädlicher Gebrauch", "Missbrauch", "Gesundheitsschädigung", "Alkoholmissbrauch", "Substanzmissbrauch"]
    },
    {
      code: "F1x.2",
      block: "F10-F19",
      name: "Abhängigkeitssyndrom",
      enName: "Dependence syndrome",
      duration: "Mindestens 3 Kriterien gleichzeitig während eines Zeitraums im letzten Jahr (12 Monate)",
      substancePicker: true,
      summary: "Gruppe von Verhaltens-, kognitiven und körperlichen Phänomenen, die sich nach wiederholtem Substanzgebrauch entwickeln — gekennzeichnet durch starkes Verlangen, Kontrollverlust, Toleranz, Entzug und Vernachlässigung anderer Interessen.",
      groups: [
        {
          id: "f12_crit",
          title: "Die 6 WHO-Abhängigkeitskriterien (mind. 3 von 6 innerhalb der letzten 12 Monate)",
          rule: "min",
          min: 3,
          note: "Mindestens 3 der folgenden 6 Kriterien müssen irgendwann im Verlauf des letzten Jahres gemeinsam vorgelegen haben.",
          items: [
            { id: "a", text: "(a) Starker Wunsch oder eine Art Zwang, psychotrope Substanzen zu konsumieren (Craving)" },
            { id: "b", text: "(b) Verminderte Kontrollfähigkeit bezüglich des Beginns, der Beendigung und der Menge des Konsums" },
            { id: "c", text: "(c) Körperliches Entzugssyndrom bei Beendigung oder Reduktion des Konsums (oder Konsum derselben/ähnlichen Substanz zur Milderung/Vermeidung von Entzugssymptomen)" },
            { id: "d", text: "(d) Nachweis einer Toleranz: Um die ursprünglich durch niedrigere Dosen erreichten Wirkungen hervorzurufen, sind zunehmend höhere Dosen erforderlich" },
            { id: "e", text: "(e) Fortschreitende Vernachlässigung anderer Vergnügen oder Interessen zugunsten des Substanzkonsums; erhöhter Zeitaufwand für Beschaffung, Konsum oder Erholung von den Folgen" },
            { id: "f", text: "(f) Anhaltender Substanzkonsum trotz Nachweises eindeutig schädlicher körperlicher, psychischer oder sozialer Folgen, obwohl der Betroffene sich der Art und des Ausmasses des Schadens bewusst ist (oder sein könnte)" }
          ]
        },
        {
          id: "f12_time",
          title: "Zeitkriterium (erforderlich)",
          rule: "all",
          items: [
            { id: "t1", text: "Die mind. 3 Kriterien lagen über einen gewissen Zeitraum gemeinsam innerhalb der letzten 12 Monate vor (z.B. ≥ 1 Monat oder wiederholt über 12 Monate)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f12_5",
          label: "5. Stelle · Klinischer Status der Abhängigkeit",
          options: [
            { suffix: "", label: "Ohne 5. Stelle" },
            { suffix: "0", label: ".20 · Gegenwärtig abstinent" },
            { suffix: "1", label: ".21 · Gegenwärtig abstinent, aber in beschützender Umgebung (Klinik/Haft)" },
            { suffix: "2", label: ".22 · Gegenwärtig Teilnahme an ärztlich überwachtem Ersatzprogramm (Substitution)" },
            { suffix: "3", label: ".23 · Gegenwärtig abstinent, aber Behandlung mit Aversiva/Hemmstoffen (z.B. Disulfiram, Naltrexon)" },
            { suffix: "4", label: ".24 · Gegenwärtiger Substanzgebrauch (aktive Abhängigkeit)" },
            { suffix: "5", label: ".25 · Ständiger Substanzgebrauch" },
            { suffix: "6", label: ".26 · Episodischer Substanzgebrauch (Dipsomanie)" }
          ]
        }
      ],
      includes: ["Chronischer Alkoholismus (F10.2)", "Drogensucht", "Opioid-/Benzodiazepin-/Tabakabhängigkeit"],
      excludes: ["Schädlicher Gebrauch ohne Abhängigkeit (F1x.1)"],
      dd: [
        { code: "F1x.1", note: "Schädlicher Gebrauch: < 3 Abhängigkeitskriterien, aber Gesundheitsschaden." },
        { code: "F1x.3", note: "Entzugssyndrom: bei akutem Entzug zusätzlich oder primär codieren, wenn Grund der Vorstellung." },
        { code: "F55", note: "Missbrauch von nicht-abhängigkeitserzeugenden Substanzen (z.B. Laxanzien, Analgetika)." }
      ],
      codingNotes: "Substanzklasse (F10–F19) oben wählen; bei multiplem chaotischem Konsum F19.2 verwenden. 5. Stelle bildet Abstinenz/Substitution/aktiven Konsum ab.",
      keywords: ["Abhängigkeit", "Sucht", "Craving", "Toleranz", "Kontrollverlust", "Entzug", "Alkoholismus", "3 von 6"]
    },
    {
      code: "F1x.3",
      block: "F10-F19",
      name: "Entzugssyndrom (ohne Delir)",
      enName: "Withdrawal state",
      duration: "Beginn Stunden bis Tage nach Absetzen/Reduktion; zeitlich begrenzt",
      substancePicker: true,
      summary: "Gruppe von Symptomen unterschiedlicher Zusammensetzung und Schwere nach vollständigem oder teilweisem Absetzen einer Substanz nach wiederholtem, meist langdauerndem oder hochdosiertem Konsum.",
      groups: [
        {
          id: "f13_core",
          title: "Kriterien für das Entzugssyndrom (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Klarer Nachweis eines kürzlichen Absetzens oder einer Reduktion einer psychotropen Substanz nach wiederholtem, meist langdauerndem und/oder hochdosiertem Konsum" },
            { id: "c2", text: "Substanzspezifische körperliche und/oder psychische Entzugssymptome (z.B. Alkohol: Tremor, Schwitzen, Tachykardie, Übelkeit, Unruhe, Angst; Opioide: Rhinorrhö, Tränenfluss, Muskelschmerzen, Durchfall, Mydriasis, Gänsehaut)" },
            { id: "c3", text: "Symptome werden durch erneute Zufuhr der Substanz rasch gelindert" }
          ]
        },
        {
          id: "f13_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Zusätzliches Delir vorhanden (→ F1x.4 codieren!)" },
            { id: "e2", text: "Symptome sind besser durch eine andere somatische oder psychische Störung erklärbar" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f13_5",
          label: "5. Stelle · Komplikation",
          options: [
            { suffix: "", label: "Ohne 5. Stelle" },
            { suffix: "0", label: ".30 · Unkompliziert" },
            { suffix: "1", label: ".31 · Mit Krampfanfällen" }
          ]
        }
      ],
      includes: ["Alkoholentzugssyndrom (F10.3)", "Opioidentzug (F11.3)", "Benzodiazepinentzug (F13.3)"],
      excludes: ["Entzugssyndrom mit Delir (F1x.4)"],
      dd: [
        { code: "F1x.4", note: "Entzugssyndrom mit Delir (Delirium tremens): Bewusstseinstrübung, Desorientiertheit, Halluzinationen." },
        { code: "F41.1", note: "Angststörungen: im Entzug oft ähnliche vegetative Angst, aber ohne vorangehenden Substanzentzug." }
      ],
      codingNotes: "Als Hauptdiagnose codieren, wenn der Entzug der Grund für die aktuelle Behandlung ist; begleitendes Abhängigkeitssyndrom (F1x.2) kann zusätzlich dokumentiert werden.",
      keywords: ["Entzug", "Tremor", "Schwitzen", "Krampfanfall", "Alkoholentzug", "Opioidentzug"]
    },
    {
      code: "F1x.4",
      block: "F10-F19",
      name: "Entzugssyndrom mit Delir",
      enName: "Withdrawal state with delirium",
      duration: "Akuter Notfall (meist 2–5 Tage, fluktuierend)",
      substancePicker: true,
      summary: "Entzugssyndrom (F1x.3), kompliziert durch ein Delir (F05) — klassisch als alkoholisches Delirium tremens (F10.4) oder Sedativa-/Hypnotika-Entzugsdelir (F13.4).",
      groups: [
        {
          id: "f14_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Alle Kriterien eines substanzbedingten Entzugssyndroms (F1x.3) nach Absetzen oder Reduktion" },
            { id: "c2", text: "Alle Kriterien eines Delirs (F05): Bewusstseinstrübung, Aufmerksamkeitsstörung, Desorientiertheit, fluktuierender Verlauf, Schlaf-Wach-Störung" },
            { id: "c3", text: "Häufig lebhafte Halluzinationen in beliebiger Modalität (typisch optisch/taktil, z.B. kleine Tiere), ausgeprägter Tremor, vegetative Entgleisung (Schwitzen, Tachykardie, Hypertonie), Angst oder Agitiertheit" }
          ]
        },
        {
          id: "f14_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Delir nicht durch Substanzentzug verursacht (→ F05.0 oder F05.1)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f14_5",
          label: "5. Stelle · Krampfanfälle",
          options: [
            { suffix: "", label: "Ohne 5. Stelle" },
            { suffix: "0", label: ".40 · Ohne Krampfanfälle" },
            { suffix: "1", label: ".41 · Mit Krampfanfällen" }
          ]
        }
      ],
      includes: ["Delirium tremens (alkoholbedingt, F10.4)", "Sedativa-Entzugsdelir (F13.4)"],
      excludes: ["Nicht-substanzbedingtes Delir (F05)"],
      dd: [
        { code: "F05.0", note: "Organisches Delir anderer Genese (Infekt, SHT, Stoffwechsel)." },
        { code: "F1x.3", note: "Entzugssyndrom ohne Bewusstseinstrübung/Delir." }
      ],
      codingNotes: "Potenziell lebensbedrohlicher medizinischer Notfall (v.a. Alkohol- und Benzodiazepin-Entzugsdelir).",
      keywords: ["Delirium tremens", "Entzugsdelir", "optische Halluzinationen", "Tremor", "Notfall"]
    },
    {
      code: "F1x.5",
      block: "F10-F19",
      name: "Psychotische Störung durch psychotrope Substanzen",
      enName: "Psychotic disorder",
      duration: "Beginn während oder ≤ 2 Wochen nach Konsum; Rückbildung teilw. ≤ 1 Mon., voll ≤ 6 Mon.",
      substancePicker: true,
      summary: "Psychotische Phänomene (Halluzinationen, Wahn, psychomotorische Störungen, abnormer Affekt), die während oder unmittelbar nach Substanzkonsum auftreten und nicht allein durch Intoxikation oder Entzug erklärbar sind.",
      groups: [
        {
          id: "f15_core",
          title: "Kriterien für substanzinduzierte psychotische Störung (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Lebhafte Halluzinationen (typisch akustisch, oft aber multimodal), Verkennungen, Wahnideen/Beziehungsideen (oft paranoid/Verfolgung), psychomotorische Störungen (Erregung oder Stupor) und/oder abnormer Affekt (intensive Angst bis Ekstase)" },
            { id: "c2", text: "Beginn der psychotischen Symptome während des Substanzkonsums ODER innerhalb von 2 Wochen nach Konsum" },
            { id: "c3", text: "Bewusstsein ist in der Regel klar (höchstens leichte Trübung, aber keine schwere Verwirrtheit wie beim Delir)" },
            { id: "c4", text: "Zeitverlauf: Typischerweise zumindest teilweise Rückbildung innerhalb von 1 Monat und vollständige Rückbildung innerhalb von 6 Monaten" }
          ]
        },
        {
          id: "f15_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Symptome sind lediglich Teil einer akuten Intoxikation (F1x.0) oder eines Entzugsdelirs (F1x.4)" },
            { id: "e2", text: "Verzögerter Beginn (> 2 Wochen nach Konsum) oder anhaltender Restzustand (→ F1x.7)" },
            { id: "e3", text: "Primäre Schizophrenie (F20) oder affektive Psychose (F30–F33) bestand bereits unabhängig vom Konsum" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f15_5",
          label: "5. Stelle · Klinische Ausprägung",
          options: [
            { suffix: "", label: "Ohne 5. Stelle" },
            { suffix: "0", label: ".50 · Schizophreniform" },
            { suffix: "1", label: ".51 · Vorwiegend wahnhaft" },
            { suffix: "2", label: ".52 · Vorwiegend halluzinatorisch (z.B. Alkoholhalluzinose F10.52)" },
            { suffix: "3", label: ".53 · Vorwiegend polymorph" },
            { suffix: "4", label: ".54 · Vorwiegend depressive Symptome" },
            { suffix: "5", label: ".55 · Vorwiegend manische Symptome" },
            { suffix: "6", label: ".56 · Gemischt" }
          ]
        }
      ],
      includes: ["Alkoholhalluzinose (F10.52)", "Alkoholischer Eifersuchtswahn (F10.51)", "Cannabis-/Amphetamin-/Kokainpsychose"],
      excludes: ["Verzögert auftretende psychotische Störung (> 2 Wo. nach Konsum, F1x.75)", "Schizophrenie (F20)"],
      dd: [
        { code: "F20.0", note: "Paranoide Schizophrenie: bei Persistenz > 6 Monate Diagnose revidieren!" },
        { code: "F1x.0", note: "Akute Intoxikation mit Wahrnehmungsstörungen (z.B. LSD-Rausch)." }
      ],
      codingNotes: "Nach WHO darf F1x.5 nicht vergeben werden, wenn die Psychose länger als 6 Monate anhält (dann F20–F29 erwägen).",
      keywords: ["Substanzpsychose", "Alkoholhalluzinose", "Cannabispsychose", "Amphetaminpsychose", "Eifersuchtswahn", "Halluzinationen"]
    },
    {
      code: "F1x.6",
      block: "F10-F19",
      name: "Amnestisches Syndrom durch psychotrope Substanzen",
      enName: "Amnesic syndrome",
      duration: "Chronisch / anhaltend",
      substancePicker: true,
      summary: "Chronische, ausgeprägte Beeinträchtigung des Kurzzeitgedächtnisses (und oft Langzeitgedächtnisses) bei erhaltenem Immediatgedächtnis infolge chronischen Substanzkonsums (klassisch alkoholisches Korsakow-Syndrom F10.6).",
      groups: [
        {
          id: "f16_core",
          title: "Kriterien für substanzbedingtes amnestisches Syndrom (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Ausgeprägte Störung des Kurzzeitgedächtnisses (Erlernen neuer Inhalte) und des Zeitsinns (Einordnung von Ereignissen in zeitliche Abfolge)" },
            { id: "c2", text: "Anamnestischer oder objektiver Nachweis eines chronischen (v.a. hochdosierten) Alkohol- oder Substanzkonsums" },
            { id: "c3", text: "Fehlen einer Störung des Immediatgedächtnisses, keine Bewusstseinstrübung und kein allgemeiner kognitiver Verfall (keine globale Demenz)" }
          ]
        },
        {
          id: "f16_opt",
          title: "Häufige Begleitsymptome (optional)",
          rule: "optional",
          items: [
            { id: "o1", text: "Konfabulationen (häufig, aber nicht zwingend für die Diagnose)" },
            { id: "o2", text: "Persönlichkeitsveränderungen (Apathie, Initiativverlust, Selbstvernachlässigung)" }
          ]
        },
        {
          id: "f16_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Nicht-alkoholische/nicht-substanzbedingte Ursache (→ F04)" },
            { id: "e2", text: "Globales Demenzsyndrom (→ F1x.73 Alkoholdemenz)" }
          ]
        }
      ],
      includes: ["Korsakow-Psychose/-Syndrom durch Alkohol (F10.6) oder andere Substanzen"],
      excludes: ["Nicht-alkoholisches Korsakow-Syndrom (F04)"],
      dd: [
        { code: "F04", note: "Organisches amnestisches Syndrom nicht durch Substanzen." },
        { code: "F1x.7", note: "Substanzbedingte Demenz (.73): globaler kognitiver Abbau." }
      ],
      codingNotes: "Bei Alkoholabhängigkeit häufig Folge einer Wernicke-Enzephalopathie (Thiamin-/Vitamin-B1-Mangel).",
      keywords: ["Korsakow", "amnestisches Syndrom", "Alkohol", "Konfabulation", "Vitamin B1", "Gedächtnis"]
    },
    {
      code: "F1x.7",
      block: "F10-F19",
      name: "Restzustand und verzögert auftretende psychotische Störung",
      enName: "Residual and late-onset psychotic disorder",
      duration: "Überdauert die direkte Substanzwirkung deutlich",
      substancePicker: true,
      summary: "Substanzinduzierte Veränderungen der Kognition, des Affekts, der Persönlichkeit oder des Verhaltens, die über den Zeitraum einer direkten Substanzwirkung hinaus fortbestehen (inkl. Flashbacks, Alkoholdemenz, verzögerte Psychose).",
      groups: [
        {
          id: "f17_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Beginn der Störung steht in direktem Zusammenhang mit dem Konsum der psychotropen Substanz" },
            { id: "c2", text: "Störung dauert eindeutig über den Zeitraum hinaus an, in dem eine direkte substanzbedingte Wirkung angenommen werden kann (bzw. bei .75 Beginn > 2 Wochen bis ≤ 6 Wochen nach Konsum)" },
            { id: "c3", text: "Eindeutige Abweichung oder Verschlechterung gegenüber dem früheren Funktionsniveau" }
          ]
        },
        {
          id: "f17_excl",
          title: "Ausschlusskriterien",
          rule: "exclude",
          items: [
            { id: "e1", text: "Akute psychotische Störung mit Beginn ≤ 2 Wochen nach Konsum (→ F1x.5)" },
            { id: "e2", text: "Isoliertes amnestisches Syndrom (→ F1x.6)" }
          ]
        }
      ],
      specifiers: [
        {
          id: "f17_5",
          label: "5. Stelle · Klinische Form des Restzustands",
          options: [
            { suffix: "", label: "Ohne 5. Stelle" },
            { suffix: "0", label: ".70 · Nachhallzustände (Flashbacks — episodisch, kurz, Sekunden bis Minuten)" },
            { suffix: "1", label: ".71 · Persönlichkeits- oder Verhaltensstörung" },
            { suffix: "2", label: ".72 · Affektive Restsymptomatik" },
            { suffix: "3", label: ".73 · Demenz (z.B. Alkoholdemenz F10.73)" },
            { suffix: "4", label: ".74 · Andere anhaltende kognitive Beeinträchtigung" },
            { suffix: "5", label: ".75 · Verzögert auftretende psychotische Störung (Beginn > 2 bis ≤ 6 Wo.)" }
          ]
        }
      ],
      includes: ["Alkoholdemenz (F10.73)", "Nachhallzustände / Flashbacks (z.B. F16.70)", "Chronisches hirnorganisches Alkoholsyndrom"],
      excludes: ["Korsakow-Syndrom (F1x.6)", "Akute Substanzpsychose (F1x.5)"],
      dd: [
        { code: "F1x.5", note: "Akute Substanzpsychose: Beginn während oder ≤ 2 Wochen nach Konsum." },
        { code: "F00.1", note: "Primäre Alzheimer-Demenz ohne kausalen Substanzabusus." }
      ],
      codingNotes: "5. Stelle (.70–.75) differenziert Flashbacks, Persönlichkeitsänderung, affektiven Restzustand, Demenz und verzögerte Psychose.",
      keywords: ["Flashbacks", "Nachhallzustände", "Alkoholdemenz", "Restzustand", "verzögerte Psychose"]
    },
    {
      code: "F1x.8",
      block: "F10-F19",
      name: "Sonstige psychische und Verhaltensstörungen durch psychotrope Substanzen",
      enName: "Other mental and behavioural disorders due to psychoactive substance use",
      duration: "Variabel",
      substancePicker: true,
      summary: "Andere eindeutig substanzbedingte psychische Störungen, die nicht den Kriterien von .0–.7 entsprechen.",
      groups: [
        {
          id: "f18_core",
          title: "Kriterien (alle erforderlich)",
          rule: "all",
          items: [
            { id: "c1", text: "Eindeutiger Kausalzusammenhang zwischen Substanzkonsum und psychischer/Verhaltensstörung" },
            { id: "c2", text: "Symptomatik entspricht keiner der spezifischeren Kategorien F1x.0 bis F1x.7" }
          ]
        }
      ],
      includes: ["Sonstige näher bezeichnete substanzinduzierte Störungen"],
      excludes: ["F1x.0–F1x.7"],
      dd: [
        { code: "F1x.9", note: "Nicht näher bezeichnete substanzbedingte Störung." }
      ],
      codingNotes: "Substanzklasse F10–F19 über den Selektor wählen.",
      keywords: ["sonstige Substanzstörung", "F1x.8"]
    }
  ];

  window.ICD10_FULL_DATA.disorders = window.ICD10_FULL_DATA.disorders.concat(F00_F19);
})();
