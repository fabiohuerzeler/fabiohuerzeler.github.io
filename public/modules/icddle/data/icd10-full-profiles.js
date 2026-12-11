/* ICD-10 Voll-Diagnostik (F00–F99) — Globale Symptom-, Zeit-, Ausschluss- & Komorbiditäts-Matrix (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  /* 1. Strukturierte Eingabebereiche (11 klinische Domänen für alle F00–F99) */
  var CRITERIA_SECTIONS = [
    {
      id: "sec_time",
      title: "⏱️ Zeit-, Verlaufs-, Beginn- & Ausschlusskriterien",
      openDefault: true,
      items: [
        { id: "t_acute_days", label: "Akut · Minuten bis max. 3–5 Tage", hint: "z.B. Akute Belastungsreaktion (F43.0), akute Intoxikation (F1x.0), Delir (F05/F1x.4)", isTime: true },
        { id: "t_few_days", label: "Mehrere Tage (ca. 4–13 Tage / < 2 Wochen)", hint: "z.B. Hypomanie (F30.0), Manie ab 1 Wo. (F30.1), kurze rezid. Depression (F38.10)", isTime: true },
        { id: "t_1w", label: "Mindestens 1 Woche anhaltend", hint: "z.B. Manie (F30.1/.2), akute Psychose (F23), Anpassungsreaktion", isTime: true },
        { id: "t_2w", label: "Mindestens 2 Wochen anhaltend", hint: "z.B. Depressive Episode (F32/F33), Zwangsstörung (F42), gemischte Episode (F31.6)", isTime: true },
        { id: "t_lt1m", label: "Kürzer als 1 Monat (< 1 Monat)", hint: "z.B. Akute Psychose mit schizophrenen Symptomen (F23.1/.2), kurze depr. Reaktion (F43.20)", isTime: true },
        { id: "t_1m", label: "Mindestens 1 Monat anhaltend", hint: "z.B. Schizophrenie (F20), Panikstörung (F41.0), Insomnie/Hypersomnie (F51), PTBS", isTime: true },
        { id: "t_3m", label: "Mindestens 3 Monate anhaltend", hint: "z.B. Wahnhafte Störung (F22.0), GAS (F41.1), Enuresis (F98.0), Stottern (F98.5)", isTime: true },
        { id: "t_6m", label: "Mindestens 6 Monate anhaltend", hint: "z.B. Demenz (F00–F03), ADHS (F90), Sozialverhalten (F91), Schmerzstörung (F45.4), Enkopresis (F98.1)", isTime: true },
        { id: "t_1y", label: "Mindestens 1 Jahr (12 Monate) anhaltend", hint: "z.B. Abhängigkeit (F1x.2 in 12 Mon.), Residuum (F20.5), chron. Tics/Tourette (F95.1/.2), Path. Spielen", isTime: true },
        { id: "t_2y", label: "Chronisch · mindestens 2 Jahre anhaltend", hint: "z.B. Schizotyp (F21), Dysthymia (F34.1), Zyklothymia (F34.0), Somatisierung (F45.0), F62", isTime: true },
        { id: "o_early3", label: "Beginn bereits vor dem 3. Lebensjahr", hint: "Frühkindlicher Autismus (F84.0), Rett-Syndrom (F84.2)" },
        { id: "o_child", label: "Beginn in Kindheit oder Jugend (< 18 J.)", hint: "Persönlichkeitsstörungen (F60), Intelligenzminderung (F70–F73), F80–F98 (ADHS < 7 J.)" },
        { id: "o_late65", label: "Beginn im höheren Lebensalter (≥ 65 J.)", hint: "Alzheimer Typ 1 (F00.1), vaskuläre Demenz (F01)" },
        { id: "c_prev_aff", label: "Frühere depressive / affektive Episode in Vorgeschichte", hint: "Trennt F33 (rezidivierend) und F31 (bipolar) von Erstepisode (F30/F32)" },
        { id: "c_prev_man", label: "Frühere manische oder hypomanische Episode bekannt", hint: "Zwingend für Bipolare Störung (F31) · schliesst unipolare F32/F33 aus!" },
        { id: "c_prev_psy", label: "Frühere floride psychotische Episode bekannt", hint: "Relevant für Schizophrenes Residuum (F20.5) und Postschizophrene Depression (F20.4)" },
        { id: "c_puerp", label: "Beginn innerhalb von 6 Wochen nach Entbindung (Wochenbett)", hint: "F53 Wochenbettstörung (oder F32/F23 post partum)" },
        { id: "x_organic", label: "Nachweisbare Hirn- oder körperliche Erkrankung als Ursache", hint: "Stützt F00–F09 · Ausschlusskriterium für primäre nicht-organische Störungen!" },
        { id: "x_substance", label: "Aktuelle Substanzwirkung oder -entzug als Ursache", hint: "Stützt F10–F19 · Ausschlusskriterium für primäre nicht-substanzbedingte Störungen!" },
        { id: "x_delir_consc", label: "Bewusstseinstrübung & akute Desorientiertheit vorhanden", hint: "Leitsymptom Delir (F05 / F1x.4) · schliesst reine Demenz/Schizophrenie als alleinige Diagnose aus" }
      ]
    },
    {
      id: "sec_f0",
      title: "🧠 F00–F09 · Kognition, Demenz, Delir & Organik",
      openDefault: false,
      items: [
        { id: "f0_mem", label: "Gedächtnisabnahme (v.a. Neugedächtnis) & kognitive Einbussen", hint: "Kernsymptom Demenz (F00–F03), Amnestisches Syndrom (F04/F1x.6), MCI (F06.7)" },
        { id: "f0_adl", label: "Beeinträchtigung von Alltagsfunktionen + Affekt-/Sozialveränderung", hint: "Demenz-Kernkriterium (Ankleiden, Finanzen, Reizbarkeit/Apathie)" },
        { id: "f0_cort", label: "Frühe kortikale Ausfälle (Aphasie, Apraxie, Agraphie) vor 65. LJ", hint: "Typisch für Alzheimer Typ 2 (F00.0)" },
        { id: "f0_vasc", label: "Stufenweiser/akuter Verlauf nach Schlaganfall/TIA + fokale Herdzeichen", hint: "Vaskuläre Demenz (F01.0–F01.3) / Hypertonie / Marklagerläsionen" },
        { id: "f0_front", label: "Frühe Enthemmung, Persönlichkeitsveränderung, Witzelsucht / Frontallappen", hint: "Pick-Demenz (F02.0) oder Organische Persönlichkeitsstörung (F07.0)" },
        { id: "f0_neuro", label: "Spezifische neurologische Grunderkrankung (Parkinson, Chorea, Myoklonien, HIV, MS)", hint: "F02.1 CJD, F02.2 Huntington, F02.3 Parkinson, F02.4 HIV, F02.8 andere" },
        { id: "f0_amnes", label: "Isolierte anterograde/retrograde Amnesie + Konfabulation (ohne Demenz)", hint: "Amnestisches Syndrom (F04) / Korsakow-Syndrom (F1x.6)" },
        { id: "f0_fluct", label: "Akuter Beginn, fluktuierender Tagesverlauf, Schlaf-Wach-Umkehr (Sundowning)", hint: "Delir (F05.0, F05.1 bei Demenz, F1x.4 Entzugsdelir)" },
        { id: "f0_sht", label: "Nach Schädel-Hirn-Trauma: Kopfschmerz, Schwindel, Erschöpfung, Reizbarkeit", hint: "Postkontusionelles Syndrom (F07.2) / Postenzephalitisch (F07.1)" },
        { id: "f0_mci", label: "Objektive leichte kognitive Störung (noch KEINE Demenz)", hint: "Leichte kognitive Störung (F06.7)" }
      ]
    },
    {
      id: "sec_f1",
      title: "⚗️ F10–F19 · Psychotrope Substanzen & Abhängigkeit",
      openDefault: false,
      items: [
        { id: "f1_intox", label: "Akute Substanzaufnahme mit Rausch / Verhaltens- oder Wahrnehmungsstörung", hint: "F1x.0 Akute Intoxikation" },
        { id: "f1_harm", label: "Dokumentierter körperlicher oder psychischer Gesundheitsschaden durch Konsum", hint: "F1x.1 Schädlicher Gebrauch (rein soziale Folgen genügen nach WHO nicht!)" },
        { id: "f1_crav", label: "Starkes Verlangen / Craving oder Kontrollverlust beim Konsum", hint: "F1x.2 Abhängigkeitssyndrom (2 von 6 Kriterien)" },
        { id: "f1_tol", label: "Toleranzentwicklung (Dosissteigerung) & Vernachlässigung anderer Interessen", hint: "F1x.2 Abhängigkeitssyndrom" },
        { id: "f1_withd", label: "Körperliche Entzugssymptome nach Absetzen/Reduktion (Tremor, Schwitzen, Unruhe)", hint: "F1x.3 Entzugssyndrom · auch Kriterium für F1x.2 Abhängigkeit" },
        { id: "f1_dt", label: "Entzug mit Delir, Verwirrtheit, lebhaften Halluzinationen (z.B. Delirium tremens)", hint: "F1x.4 Entzugssyndrom mit Delir" },
        { id: "f1_psy", label: "Psychotische Symptome während oder ≤ 2 Wochen nach Substanzkonsum", hint: "F1x.5 Substanzinduzierte psychotische Störung (z.B. Alkoholhalluzinose)" },
        { id: "f1_res", label: "Flashbacks (Nachhallzustände) oder anhaltender kognitiver/affektiver Restzustand", hint: "F1x.7 Restzustand / Alkoholdemenz (.73) / verzögerte Psychose (.75)" },
        { id: "f55_nondep", label: "Missbrauch nicht-abhängigkeitserzeugender Mittel (Analgetika, Laxanzien, Vitamine)", hint: "F55 (keine psychotrope Substanzabhängigkeit)" }
      ]
    },
    {
      id: "sec_f2",
      title: "👁️ F20–F29 · Psychose, Wahn, Halluzinationen & Ich-Störungen",
      openDefault: false,
      items: [
        { id: "f2_ich", label: "Ich-Störungen (Gedankenlautwerden, -eingebung, -entzug, -ausbreitung)", hint: "F20 Gruppe (a) · Erstrangsymptom Schizophrenie" },
        { id: "f2_ctrl", label: "Kontroll-/Beeinflussungswahn, Gemachtheitsgefühl oder Wahnwahrnehmung", hint: "F20 Gruppe (b) · Erstrangsymptom" },
        { id: "f2_voices", label: "Kommentierende oder dialogisierende Stimmen (akustische Halluzinationen)", hint: "F20 Gruppe (c) · Paranoide Schizophrenie, schizoaffektiv" },
        { id: "f2_bizarre", label: "Bizarrer, kulturell völlig unrealistischer Wahn", hint: "F20 Gruppe (d)" },
        { id: "f2_delus", label: "Systematisierter Verfolgungs-, Beziehungs-, Eifersuchts- oder Grössenwahn", hint: "F20.0, F22.0, F23.3, F06.2, F30.2" },
        { id: "f2_hall", label: "Anhaltende Halluzinationen (akustisch, optisch, olfaktorisch, körperlich)", hint: "F20 Gruppe (e), F06.0, F1x.5, F28" },
        { id: "f2_formal", label: "Zerfahrenheit, Gedankenabreissen, Danebenreden oder Neologismen", hint: "F20 Gruppe (f) · v.a. Hebephrene Schizophrenie (F20.1)" },
        { id: "f2_catat", label: "Katatone Symptome (Stupor, Mutismus, Negativismus, Haltungsstereotypien, Flexibilitas)", hint: "F20.2 Katatone Schizophrenie, F06.1 Organische Katatonie" },
        { id: "f2_neg", label: "Negativsymptomatik (Affektverflachung, Apathie, Sprachverarmung, sozialer Rückzug)", hint: "F20 Gruppe (h), Residuum (F20.5), Schizophrenia simplex (F20.6)" },
        { id: "f2_heb", label: "Läppischer/inadäquater Affekt, Kichern, Manierismen, zielloses Verhalten (15–25 J.)", hint: "Hebephrene Schizophrenie (F20.1)" },
        { id: "f2_poly", label: "Rasch von Tag zu Tag/Stunde wechselnde polymorphe Halluzinationen & Wahnideen", hint: "Akute polymorphe psychotische Störung (F23.0 / F23.1)" },
        { id: "f2_styp", label: "Exzentrik, magisches Denken, Misstrauen, ungewöhnliche Wahrnehmungen (≥ 2 J.)", hint: "Schizotype Störung (F21)" },
        { id: "f2_folie", label: "Geteilter Wahn mit eng gebundener primär psychotischer Bezugsperson", hint: "Induzierte wahnhafte Störung / Folie à deux (F24)" },
        { id: "f2_saff", label: "Gleichzeitige ausgeprägte schizophrene UND affektive (manische/depressive) Symptome", hint: "Schizoaffektive Störung (F25.0–F25.2)" }
      ]
    },
    {
      id: "sec_f3",
      title: "🌗 F30–F39 · Depression, Manie & Somatisches Syndrom",
      openDefault: false,
      items: [
        { id: "f3_mood", label: "Depressive / gedrückte Stimmung (meiste Zeit des Tages, fast täglich)", hint: "Depressives Hauptsymptom 1/3 (F32, F33, F31.3–.5, F34.1)" },
        { id: "f3_anhed", label: "Interessenverlust und Freudlosigkeit (Anhedonie)", hint: "Depressives Hauptsymptom 2/3" },
        { id: "f3_energ", label: "Verminderter Antrieb / gesteigerte Ermüdbarkeit (Energieverlust)", hint: "Depressives Hauptsymptom 3/3" },
        { id: "f3_add_cog", label: "Konzentrationsstörung, Selbstwertverlust, Schuldgefühle oder Pessimismus", hint: "Depressive Zusatzsymptome (F32/F33)" },
        { id: "f3_suic", label: "Suizidgedanken, Selbstverletzung oder Suizidhandlungen", hint: "Depressives Zusatzsymptom · auch bei BPS (F60.31) & PTBS prüfen!" },
        { id: "f3_sleep_app", label: "Schlafstörungen und/oder Appetit- bzw. Gewichtsverlust", hint: "Depressive Zusatzsymptome · auch F51 prüfen" },
        { id: "f3_som", label: "Somatisches Syndrom (Morgentief, Früherwachen ≥ 2 Std., Hemmung/Agitation, Libidoverlust)", hint: "≥ 4/8 → 5. Stelle .x1 bei F32.0/.1, F33.0/.1, F31.3" },
        { id: "f3_sev_imp", label: "Schwere Alltagsunfähigkeit (Beruf/Haushalt kaum mehr fortführbar)", hint: "Spricht für schwere depressive Episode (F32.2/.3, F33.2/.3, F31.4/.5)" },
        { id: "f3_dep_psy", label: "Synthym-depressiver Wahn (Schuld-/Verarmungs-/Katastrophenwahn) oder Stupor", hint: "Schwere depressive Episode mit psychot. Symptomen (F32.3, F33.3, F31.5)" },
        { id: "f3_hypo", label: "Anhaltend leicht gehobene/gereizte Stimmung & gesteigerte Energie (Alltag intakt)", hint: "Hypomanie (F30.0 / F31.0)" },
        { id: "f3_mania", label: "Ausgeprägte Manie: Rededrang, Ideenflucht, Schlafverlust, Enthemmung, Funktionsbruch", hint: "Manie (F30.1/.2, F31.1/.2)" },
        { id: "f3_mixed", label: "Gleichzeitige oder stündlich wechselnde manische UND depressive Symptome", hint: "Gemischte Episode (F31.6) / Gemischte schizoaffektive Störung (F25.2)" },
        { id: "f3_chron_mild", label: "Chronische leichte Verstimmung (Dysthymia) oder leichte Höhen & Tiefs (Zyklothymia) ≥ 2 J.", hint: "F34.0 Zyklothymia · F34.1 Dysthymia" }
      ]
    },
    {
      id: "sec_f4_anx",
      title: "😰 F40–F42 · Angst, Phobien & Zwang",
      openDefault: false,
      items: [
        { id: "f4_panic", label: "Wiederkehrende spontane, unvorhersehbare Panikattacken (Herzrasen, Atemnot, Todesangst)", hint: "F41.0 Panikstörung · mit Agoraphobie → F40.01!" },
        { id: "f4_agora", label: "Angst & Vermeidung von Menschenmengen, öffentlichen Plätzen, allein/weit Reisen", hint: "F40.0 Agoraphobie (.00 ohne / .01 mit Panikstörung)" },
        { id: "f4_socph", label: "Angst vor kritischer Bewertung/Peinlichkeit in sozialen Situationen + Erröten/Zittern", hint: "F40.1 Soziale Phobien" },
        { id: "f4_specph", label: "Isolierte Angst & Vermeidung vor spezifischem Objekt/Situation (Tiere, Höhe, Blut, Fliegen)", hint: "F40.2 Spezifische Phobien" },
        { id: "f4_gas", label: "Frei flottierende anhaltende Sorgen + motorische Spannung + vegetative Übererregung", hint: "F41.1 Generalisierte Angststörung (GAS)" },
        { id: "f4_mixad", label: "Leichte Angst UND leichte Depression gleichzeitig (keines erfüllt Vollkriterien)", hint: "F41.2 Angst und depressive Störung, gemischt" },
        { id: "f4_obs", label: "Aufdringliche, ich-dystone Zwangsgedanken oder quälendes Grübeln mit innerem Widerstand", hint: "F42.0 / F42.2 Zwangsstörung (≥ 2 Wochen)" },
        { id: "f4_comp", label: "Stereotype Zwangshandlungen / Rituale (Waschen, Kontrollieren, Ordnen, Zählen)", hint: "F42.1 / F42.2 Zwangsstörung (≥ 2 Wochen)" }
      ]
    },
    {
      id: "sec_f4_str",
      title: "⚡ F43–F48 · Trauma, Belastung, Dissoziation & Somatoform",
      openDefault: false,
      items: [
        { id: "f4_asr", label: "Akute Betäubung/Desorientiertheit/Schock unmittelbar nach Extrembelastung (Minuten–3 Tage)", hint: "F43.0 Akute Belastungsreaktion" },
        { id: "f4_ptsd", label: "Katastrophentrauma + Intrusionen/Flashbacks/Alpträume + Vermeidung + Hypervigilanz", hint: "F43.1 PTBS (meist innerhalb von 6 Monaten nach Trauma)" },
        { id: "f4_adj", label: "Belastende Lebensveränderung (Trennung, Trauer, Jobverlust) → Symptome ≤ 1 Mon.", hint: "F43.2 Anpassungsstörungen (.20–.28)" },
        { id: "f4_diss_mem", label: "Psychogene Erinnerungslücke (Amnesie), zielgerichtetes Weglaufen (Fugue) oder Stupor", hint: "F44.0 Amnesie · F44.1 Fugue · F44.2 Stupor" },
        { id: "f4_diss_mot", label: "Neurologisch unerklärte Lähmung, Aphonie, Pseudoanfälle (PNES) oder Sensibilitätsausfall", hint: "F44.4–F44.7 Dissoziative Bewegungs-/Krampf-/Sensibilitätsstörungen" },
        { id: "f4_diss_id", label: "Vorbeireden (Ganser) oder getrennte Teilpersönlichkeiten mit Amnesien (DIS)", hint: "F44.80 Ganser-Syndrom · F44.81 Multiple Persönlichkeitsstörung" },
        { id: "f4_somat", label: "Multiple, wechselnde körperliche Beschwerden ohne Befund + Ablehnung ärztlicher Beruhigung", hint: "F45.0 Somatisierungsstörung (≥ 2 J.) · F45.1 Undifferenzierte somatoforme Störung" },
        { id: "f4_hypo", label: "Beharrliche Überzeugung einer schweren Krankheit oder körperlichen Entstellung (Dysmorphophobie)", hint: "F45.2 Hypochondrische Störung" },
        { id: "f4_auton", label: "Vegetative Symptome fixiert auf 1 Organsystem (Herzneurose, Reizdarm, Hyperventilation)", hint: "F45.3 Somatoforme autonome Funktionsstörung (.30–.38)" },
        { id: "f4_pain", label: "Andauernder, schwerer, organisch nicht voll erklärbarer Schmerz bei psychosozialem Konflikt", hint: "F45.4 Anhaltende somatoforme Schmerzstörung" },
        { id: "f4_neura", label: "Quälende geistige oder körperliche Erschöpfbarkeit ohne Erholung durch Ruhe", hint: "F48.0 Neurasthenie · F06.6 (falls organisch)" },
        { id: "f4_dpdr", label: "Unwirklichkeits-/Entfremdungsgefühl (Depersonalisation/Derealisation) bei voller Einsicht", hint: "F48.1 Depersonalisations-Derealisationssyndrom" }
      ]
    },
    {
      id: "sec_f5",
      title: "🍽️ F50–F54 · Essen, Schlaf, Sexualität & Psychosomatik",
      openDefault: false,
      items: [
        { id: "f5_anor", label: "Selbst herbeigeführtes Untergewicht (BMI ≤ 17.5), Körperschemastörung, Angst vor Zunahme, Amenorrhö", hint: "F50.0 Anorexia nervosa · F50.1 Atypische Anorexie" },
        { id: "f5_bul", label: "Wiederholte Essattacken + Gegenmassnahmen (Erbrechen, Laxanzien, Fasten) + Gewichtsfurcht", hint: "F50.2 Bulimia nervosa · F50.3 Atypische Bulimie" },
        { id: "f5_insom", label: "Ein-/Durchschlafstörung ≥ 3×/Woche über ≥ 1 Monat mit starker Sorge & Tagesbeeinträchtigung", hint: "F51.0 Nichtorganische Insomnie" },
        { id: "f5_hyper", label: "Exzessive Tagesschläfrigkeit / Schlaftrunkenheit > 1 Mon. (keine Narkolepsie/Apnoe)", hint: "F51.1 Nichtorganische Hypersomnie" },
        { id: "f5_circ", label: "Verschobener / umgekehrter zirkadianer Schlaf-Wach-Rhythmus", hint: "F51.2 Nichtorganische Störung des Schlaf-Wach-Rhythmus" },
        { id: "f5_para", label: "Schlafwandeln, nächtliches Aufschrecken (Pavor nocturnus) oder wiederkehrende Albträume", hint: "F51.3 / F51.4 / F51.5 Parasomnien" },
        { id: "f5_sex", label: "Anhaltende nichtorganische sexuelle Funktionsstörung (Libido, Erektion, Orgasmus, Vaginismus)", hint: "F52.0–F52.7" },
        { id: "f5_f54", label: "Nachgewiesene körperliche Krankheit (z.B. Asthma, Ulkus, Colitis), stark psychisch beeinflusst", hint: "F54 Psychologische Faktoren bei körperlicher Krankheit" }
      ]
    },
    {
      id: "sec_f6",
      title: "🎭 F60–F68 · Persönlichkeit, Impulskontrolle & Artifiziell",
      openDefault: false,
      items: [
        { id: "f6_base", label: "Tiefgreifendes, starres, situationsübergreifendes Persönlichkeitsmuster seit Jugend", hint: "Allgemeine Voraussetzung aller F60-Persönlichkeitsstörungen" },
        { id: "f6_para", label: "Übertriebenes Misstrauen, Nachtragendsein, Streitsucht, Missdeutung neutraler Handlungen", hint: "F60.0 Paranoide PS" },
        { id: "f6_schiz", label: "Emotionale Kühle, Einzelgänger, kaum Freude, KEIN Wunsch nach engen Beziehungen", hint: "F60.1 Schizoide PS" },
        { id: "f6_diss", label: "Herzlosigkeit, chronische Regel-/Normverletzung, Aggression, fehlendes Schuldbewusstsein", hint: "F60.2 Dissoziale PS" },
        { id: "f6_imp", label: "Impulsivität ohne Konsequenzdenken, Wut-/Gewaltausbrüche bei Kritik, launenhafte Stimmung", hint: "F60.30 Impulsiver Typ · auch Basis für F60.31 Borderline" },
        { id: "f6_bps", label: "Identitätsunsicherheit, innere Leere, Angst vor Verlassenwerden, instabile Beziehungen, Selbstverletzung", hint: "F60.31 Borderline-Typ (BPS)" },
        { id: "f6_hist", label: "Dramatisierung, Theatralik, Suggestibilität, Verlangen im Mittelpunkt zu stehen", hint: "F60.4 Histrionische PS" },
        { id: "f6_anan", label: "Starrer Perfektionismus, Pedanterie, Detailversessenheit, Rigidität, übermässige Zweifel", hint: "F60.5 Anankastische PS" },
        { id: "f6_avoi", label: "Minderwertigkeitsgefühl, starke Angst vor Kritik/Ablehnung, sozialer Rückzug trotz Bindungswunsch", hint: "F60.6 Ängstlich-vermeidende PS" },
        { id: "f6_dep", label: "Passive Unterordnung, Verantwortung abgeben, Angst allein zu sein / verlassen zu werden", hint: "F60.7 Abhängige PS" },
        { id: "f6_narc", label: "Grandiosität, Bedürfnis nach Bewunderung, Empathiemangel oder passiv-aggressives Muster", hint: "F60.8 Sonstige spezifische PS (inkl. Narzisstische PS) / F61.0 Gemischt" },
        { id: "f6_chg", label: "Dauerhafte Persönlichkeitsänderung ERST im Erwachsenenalter (≥ 2 J.) nach Extremtrauma/Krankheit", hint: "F62.0 / F62.1 Andauernde Persönlichkeitsänderung" },
        { id: "f6_ic", label: "Impulskontrollstörung: Path. Glücksspiel, Brandstiftung, Stehlen oder Haareausreissen", hint: "F63.0–F63.3 (Anspannung vorher → Erleichterung nachher)" },
        { id: "f6_gid", label: "Anhaltende Geschlechtsinkongruenz / Wunsch als anderes Geschlecht zu leben (≥ 2 J.)", hint: "F64.0 (ICD-10 historisch; in ICD-11 entpathologisiert)" },
        { id: "f6_para_sex", label: "Anhaltende paraphile sexuelle Impulse/Handlungen mit Leidensdruck oder Fremdgefährdung", hint: "F65.0–F65.6 Störungen der Sexualpräferenz" },
        { id: "f6_fact", label: "Absichtliches Erzeugen/Vortäuschen von Symptomen ohne äusseren Anreiz (Krankenrolle)", hint: "F68.1 Artifizielle Störung / Münchhausen-Syndrom" }
      ]
    },
    {
      id: "sec_f78",
      title: "🧩 F70–F89 · Intelligenz, Entwicklung & Autismus-Spektrum",
      openDefault: false,
      items: [
        { id: "f7_iq", label: "Intelligenzminderung (IQ < 70) + eingeschränkte adaptive Alltagsfunktionen seit Kindheit", hint: "F70 (50–69), F71 (35–49), F72 (20–34), F73 (< 20)" },
        { id: "f8_lang", label: "Umschriebene Sprach-/Artikulationsstörung bei normaler nonverbaler Intelligenz", hint: "F80.0–F80.3" },
        { id: "f8_sch", label: "Lese-/Rechtschreibstörung (Legasthenie) oder Rechenstörung (Dyskalkulie) bei normalem IQ", hint: "F81.0–F81.3" },
        { id: "f8_mot", label: "Ausgeprägte motorische Koordinationsstörung / Ungeschicklichkeit (Dyspraxie)", hint: "F82" },
        { id: "f8_aut", label: "Qualitative Störung sozialer Interaktion + Kommunikation + stereotype Sonderinteressen/Rituale", hint: "F84.0 Frühkindl. Autismus (< 3 J.), F84.1 Atypisch, F84.5 Asperger" },
        { id: "f8_asp", label: "Autistische Interaktion & Sonderinteressen OHNE frühe Sprach- oder kognitive Verzögerung", hint: "F84.5 Asperger-Syndrom" },
        { id: "f8_reg", label: "Verlust erworbener Hand-/Sprachfähigkeiten nach normaler Frühentwicklung (Händewaschen/Regression)", hint: "F84.2 Rett-Syndrom · F84.3 Desintegrative Störung (Heller)" }
      ]
    },
    {
      id: "sec_f9",
      title: "🧒 F90–F99 · ADHS, Sozialverhalten, Bindung, Tics & Kindesalter",
      openDefault: false,
      items: [
        { id: "f9_adhd", label: "Situationsübergreifende Unaufmerksamkeit + Hyperaktivität + Impulsivität seit < 7. LJ (≥ 6 Mon.)", hint: "F90.0 ADHS · F90.1 mit Störung des Sozialverhaltens" },
        { id: "f9_cd", label: "Anhaltendes dissoziales, aggressives, regelverletzendes Verhalten (≥ 6 Mon., Kinder/Jugend)", hint: "F91.0–F91.2 · F90.1 (mit ADHS) · F92.0 (mit Depression)" },
        { id: "f9_odd", label: "Oppositionelles, aufsässiges Trotzverhalten OHNE schwere Delinquenz/Gewalt", hint: "F91.3 (v.a. jüngere Kinder)" },
        { id: "f9_sep", label: "Entwicklungsunangemessene Trennungsangst vor dem 6. LJ (z.B. Schulverweigerung)", hint: "F93.0 Trennungsangst des Kindesalters" },
        { id: "f9_mut", label: "Situationsspezifisches Nicht-Sprechen bei vorhandener Sprachkompetenz (z.B. nur Zuhause)", hint: "F94.0 Elektiver Mutismus" },
        { id: "f9_att_inh", label: "Gehemmtes, ambivalentes Bindungsmuster & Überwachsamkeit nach Vernachlässigung (< 5 J.)", hint: "F94.1 Reaktive Bindungsstörung" },
        { id: "f9_att_dis", label: "Distanzloses, wahllos freundliches Anklammern an Fremde nach Bezugspersonenwechseln (< 5 J.)", hint: "F94.2 Bindungsstörung mit Enthemmung" },
        { id: "f9_tic", label: "Unwillkürliche, rasche motorische und/oder vokale Tics (Blinzeln, Zucken, Räuspern)", hint: "F95.0 (≤ 12 Mon.), F95.1 (> 1 J.), F95.2 Tourette (motorisch + vokal > 1 J.)" },
        { id: "f9_elim", label: "Nichtorganisches Einnässen (Enuresis ≥ 5 J.) oder Einkoten (Enkopresis ≥ 4 J.)", hint: "F98.0 Enuresis · F98.1 Enkopresis" },
        { id: "f9_feed", label: "Fütterstörung im Kleinkindalter (< 6 J.) oder Pica (Essen nicht-essbarer Dinge)", hint: "F98.2 / F98.3" },
        { id: "f9_stut", label: "Stottern, Poltern oder nicht-autistische stereotype Bewegungen / ADS ohne Hyperaktivität", hint: "F98.4 / F98.5 / F98.6 / F98.8" }
      ]
    }
  ];

  /* 2. Klinische Profile für ALLE 164 WHO ICD-10 Störungen (match / must / forbid / noSupports / times) */
  var PROFILES = {
    // F00–F09 Organisch
    "F00.0": { match: ["x_organic", "f0_mem", "f0_adl", "f0_cort", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc", "o_late65"], times: ["t_6m", "t_1y", "t_2y"] },
    "F00.1": { match: ["x_organic", "f0_mem", "f0_adl", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F00.2": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F01.0": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_vasc"], forbid: ["x_delir_consc"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F01.1": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_vasc"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F01.2": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F01.3": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_vasc"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.0": { match: ["x_organic", "f0_mem", "f0_adl", "f0_front", "t_6m"], must: ["f0_front"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.1": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_3m", "t_6m"], must: ["f0_neuro"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F02.2": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_6m"], must: ["f0_neuro"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.3": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "o_late65", "t_6m"], must: ["f0_neuro"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.4": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_6m"], must: ["f0_neuro"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.8": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F03":   { match: ["x_organic", "f0_mem", "f0_adl", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F04":   { match: ["x_organic", "f0_mem", "f0_amnes"], must: ["f0_amnes"], forbid: ["x_substance", "x_delir_consc"], times: [] },
    "F05.0": { match: ["x_organic", "x_delir_consc", "f0_fluct", "f2_hall", "t_acute_days"], must: ["x_delir_consc"], forbid: ["x_substance"], times: ["t_acute_days", "t_few_days", "t_1w", "t_lt1m"] },
    "F05.1": { match: ["x_organic", "x_delir_consc", "f0_fluct", "f0_mem", "f0_adl", "t_acute_days"], must: ["x_delir_consc", "f0_mem"], forbid: ["x_substance"], times: ["t_acute_days", "t_few_days", "t_1w", "t_lt1m"] },
    "F06.0": { match: ["x_organic", "f2_hall"], must: ["x_organic", "f2_hall"], forbid: ["x_substance", "x_delir_consc"], times: [] },
    "F06.1": { match: ["x_organic", "f2_catat"], must: ["x_organic", "f2_catat"], forbid: ["x_substance"], times: [] },
    "F06.2": { match: ["x_organic", "f2_delus", "f2_hall", "f2_ich"], must: ["x_organic", "f2_delus"], forbid: ["x_substance", "x_delir_consc"], times: [] },
    "F06.3": { match: ["x_organic", "f3_mood", "f3_anhed", "f3_energ", "f3_mania", "f3_hypo"], must: ["x_organic"], forbid: ["x_substance"], times: [] },
    "F06.4": { match: ["x_organic", "f4_panic", "f4_gas"], must: ["x_organic"], forbid: ["x_substance"], times: [] },
    "F06.5": { match: ["x_organic", "f4_diss_mem", "f4_diss_mot"], must: ["x_organic"], forbid: ["x_substance"], times: [] },
    "F06.6": { match: ["x_organic", "f4_neura", "f0_vasc"], must: ["x_organic"], forbid: [], times: [] },
    "F06.7": { match: ["x_organic", "f0_mem", "f0_mci"], must: ["x_organic", "f0_mci"], forbid: ["x_delir_consc"], times: [] },
    "F07.0": { match: ["x_organic", "f0_front", "f6_imp", "f6_diss", "f2_neg"], must: ["x_organic"], forbid: ["o_child"], times: ["t_6m", "t_1y", "t_2y"] },
    "F07.1": { match: ["x_organic", "f0_sht", "f4_neura"], must: ["x_organic"], forbid: [], times: [] },
    "F07.2": { match: ["x_organic", "f0_sht", "f4_neura", "f3_sleep_app"], must: ["f0_sht"], forbid: [], times: [] },
    "F09":   { match: ["x_organic"], must: ["x_organic"], forbid: [], times: [] },

    // F10–F19 Substanzen
    "F1x.0": { match: ["x_substance", "f1_intox", "t_acute_days"], must: ["f1_intox"], forbid: [], times: ["t_acute_days"] },
    "F1x.1": { match: ["x_substance", "f1_harm", "f3_mood"], must: ["f1_harm"], forbid: ["f1_crav", "f1_tol", "f1_withd"], times: [] },
    "F1x.2": { match: ["x_substance", "f1_crav", "f1_tol", "f1_withd", "f1_harm", "t_1y"], must: [], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F1x.3": { match: ["x_substance", "f1_withd", "t_acute_days", "t_few_days"], must: ["f1_withd"], forbid: ["x_delir_consc", "f1_dt"], times: ["t_acute_days", "t_few_days", "t_1w"] },
    "F1x.4": { match: ["x_substance", "f1_withd", "f1_dt", "x_delir_consc", "f0_fluct", "f2_hall", "t_acute_days"], must: ["f1_dt"], forbid: [], times: ["t_acute_days", "t_few_days", "t_1w"] },
    "F1x.5": { match: ["x_substance", "f1_psy", "f2_hall", "f2_delus", "t_1w", "t_2w", "t_1m"], must: ["f1_psy"], forbid: ["t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m", "t_1m", "t_3m"] },
    "F1x.6": { match: ["x_substance", "f0_amnes", "f0_mem", "t_6m"], must: ["f0_amnes"], forbid: ["x_delir_consc"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F1x.7": { match: ["x_substance", "f1_res", "f0_mem", "t_3m", "t_6m"], must: ["f1_res"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F1x.8": { match: ["x_substance"], must: ["x_substance"], forbid: [], times: [] },

    // F20–F29 Schizophrenie & Wahn
    "F20.0": { match: ["f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre", "f2_delus", "f2_hall", "t_1m"], must: [], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_acute_days", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.1": { match: ["f2_heb", "f2_formal", "f2_neg", "f2_ich", "f2_voices", "t_1m"], must: ["f2_heb"], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.2": { match: ["f2_catat", "f2_ich", "f2_voices", "f2_neg", "t_1m"], must: ["f2_catat"], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.3": { match: ["f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre", "f2_formal", "f2_neg", "f2_hall", "t_1m"], must: [], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.4": { match: ["c_prev_psy", "f3_mood", "f3_anhed", "f3_energ", "f2_neg", "t_2w"], must: ["c_prev_psy", "f3_mood"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F20.5": { match: ["c_prev_psy", "f2_neg", "t_1y"], must: ["c_prev_psy", "f2_neg"], forbid: ["x_organic", "x_substance"], times: ["t_1y", "t_2y"] },
    "F20.6": { match: ["f2_neg", "t_1y"], must: ["f2_neg"], forbid: ["c_prev_psy", "f2_voices", "f2_delus", "f2_hall", "x_organic"], noSupports: ["c_prev_psy"], times: ["t_1y", "t_2y"] },
    "F21":   { match: ["f2_styp", "f2_neg", "f4_dpdr", "t_2y"], must: ["f2_styp"], forbid: ["f2_ich", "f2_ctrl", "x_organic"], times: ["t_2y"] },
    "F22.0": { match: ["f2_delus", "t_3m"], must: ["f2_delus"], forbid: ["f2_ich", "f2_ctrl", "f2_voices", "f2_neg", "x_organic", "x_substance", "t_acute_days", "t_lt1m"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F22.8": { match: ["f2_delus", "f4_hypo", "t_3m"], must: ["f2_delus"], forbid: ["x_organic", "x_substance"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F23.0": { match: ["f2_poly", "f2_hall", "f2_delus", "t_acute_days", "t_few_days", "t_1w", "t_lt1m"], must: ["f2_poly"], forbid: ["f2_ich", "x_organic", "x_substance", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m", "t_1m"] },
    "F23.1": { match: ["f2_poly", "f2_ich", "f2_voices", "f2_delus", "t_acute_days", "t_few_days", "t_1w", "t_lt1m"], must: ["f2_poly"], forbid: ["x_organic", "x_substance", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m"] },
    "F23.2": { match: ["f2_ich", "f2_ctrl", "f2_voices", "f2_delus", "t_acute_days", "t_few_days", "t_1w", "t_lt1m"], must: [], forbid: ["f2_poly", "x_organic", "x_substance", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m"] },
    "F23.3": { match: ["f2_delus", "f2_hall", "t_acute_days", "t_1w", "t_2w", "t_lt1m"], must: ["f2_delus"], forbid: ["x_organic", "x_substance", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m", "t_1m"] },
    "F24":   { match: ["f2_folie", "f2_delus"], must: ["f2_folie"], forbid: ["x_organic"], times: [] },
    "F25.0": { match: ["f2_saff", "f3_mania", "f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre"], must: ["f3_mania"], forbid: ["x_organic", "x_substance"], times: ["t_1w", "t_2w", "t_1m", "t_3m"] },
    "F25.1": { match: ["f2_saff", "f3_mood", "f3_anhed", "f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre"], must: ["f3_mood"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F25.2": { match: ["f2_saff", "f3_mixed", "f2_ich", "f2_voices"], must: ["f3_mixed"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F28":   { match: ["f2_hall", "f2_delus"], must: [], forbid: ["x_organic", "x_substance"], times: [] },

    // F30–F39 Affektiv
    "F30.0": { match: ["f3_hypo", "t_few_days"], must: ["f3_hypo"], forbid: ["c_prev_aff", "c_prev_man", "f2_delus", "f2_hall", "x_organic", "x_substance"], noSupports: ["c_prev_aff"], times: ["t_few_days", "t_1w", "t_lt1m"] },
    "F30.1": { match: ["f3_mania", "t_1w"], must: ["f3_mania"], forbid: ["c_prev_aff", "c_prev_man", "f2_delus", "f2_hall", "x_organic", "x_substance"], noSupports: ["f2_delus", "c_prev_aff"], times: ["t_1w", "t_2w", "t_1m"] },
    "F30.2": { match: ["f3_mania", "f2_delus", "f2_hall", "t_1w"], must: ["f3_mania"], forbid: ["c_prev_aff", "c_prev_man", "x_organic", "x_substance"], times: ["t_1w", "t_2w", "t_1m"] },
    "F31.0": { match: ["f3_hypo", "c_prev_aff", "c_prev_man", "t_few_days"], must: ["f3_hypo"], forbid: ["x_organic", "x_substance"], times: ["t_few_days", "t_1w", "t_lt1m"] },
    "F31.1": { match: ["f3_mania", "c_prev_aff", "c_prev_man", "t_1w"], must: ["f3_mania"], forbid: ["f2_delus", "f2_hall", "x_organic", "x_substance"], noSupports: ["f2_delus"], times: ["t_1w", "t_2w", "t_1m"] },
    "F31.2": { match: ["f3_mania", "f2_delus", "f2_hall", "c_prev_aff", "c_prev_man", "t_1w"], must: ["f3_mania"], forbid: ["x_organic", "x_substance"], times: ["t_1w", "t_2w", "t_1m"] },
    "F31.3": { match: ["c_prev_man", "c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_sleep_app", "f3_som", "t_2w"], must: ["c_prev_man", "f3_mood"], forbid: ["f3_dep_psy", "x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F31.4": { match: ["c_prev_man", "c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "f3_sev_imp", "t_2w"], must: ["c_prev_man", "f3_mood", "f3_sev_imp"], forbid: ["f3_dep_psy", "x_organic"], noSupports: ["f3_dep_psy"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F31.5": { match: ["c_prev_man", "c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_dep_psy", "f3_suic", "f3_sev_imp", "t_2w"], must: ["c_prev_man", "f3_dep_psy"], forbid: ["x_organic"], times: ["t_2w", "t_1m", "t_3m"] },
    "F31.6": { match: ["f3_mixed", "c_prev_aff", "c_prev_man", "t_2w"], must: ["f3_mixed"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F31.7": { match: ["c_prev_man", "c_prev_aff"], must: ["c_prev_man"], forbid: ["f3_mood", "f3_mania", "f3_hypo"], times: [] },
    "F32.0": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_sleep_app", "f3_som", "t_2w"], must: ["f3_mood"], forbid: ["c_prev_aff", "c_prev_man", "f3_sev_imp", "f3_dep_psy", "x_organic", "t_acute_days"], noSupports: ["c_prev_aff", "c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F32.1": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "t_2w"], must: ["f3_mood"], forbid: ["c_prev_aff", "c_prev_man", "f3_dep_psy", "x_organic", "t_acute_days"], noSupports: ["c_prev_aff", "c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F32.2": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "f3_sev_imp", "t_2w"], must: ["f3_mood", "f3_anhed", "f3_energ"], forbid: ["c_prev_aff", "c_prev_man", "f3_dep_psy", "f2_delus", "x_organic"], noSupports: ["f3_dep_psy", "c_prev_aff"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F32.3": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_dep_psy", "f3_suic", "f3_sev_imp", "f2_delus", "f2_hall", "t_2w"], must: ["f3_mood", "f3_dep_psy"], forbid: ["c_prev_aff", "c_prev_man", "x_organic"], times: ["t_2w", "t_1m", "t_3m"] },
    "F33.0": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_sleep_app", "f3_som", "t_2w"], must: ["c_prev_aff", "f3_mood"], forbid: ["c_prev_man", "f3_sev_imp", "f3_dep_psy", "x_organic"], noSupports: ["c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F33.1": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "t_2w"], must: ["c_prev_aff", "f3_mood"], forbid: ["c_prev_man", "f3_dep_psy", "x_organic"], noSupports: ["c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F33.2": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "f3_sev_imp", "t_2w"], must: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ"], forbid: ["c_prev_man", "f3_dep_psy", "x_organic"], noSupports: ["c_prev_man", "f3_dep_psy"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F33.3": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_dep_psy", "f3_suic", "f3_sev_imp", "t_2w"], must: ["c_prev_aff", "f3_dep_psy"], forbid: ["c_prev_man", "x_organic"], times: ["t_2w", "t_1m", "t_3m"] },
    "F33.4": { match: ["c_prev_aff"], must: ["c_prev_aff"], forbid: ["c_prev_man", "f3_mood"], times: [] },
    "F34.0": { match: ["f3_chron_mild", "f3_hypo", "f3_mood", "t_2y"], must: ["f3_chron_mild"], forbid: ["f3_mania", "f3_sev_imp", "x_organic"], times: ["t_2y"] },
    "F34.1": { match: ["f3_chron_mild", "f3_mood", "f3_energ", "f3_add_cog", "t_2y"], must: ["f3_chron_mild"], forbid: ["c_prev_man", "f3_mania", "f3_hypo", "x_organic"], times: ["t_2y"] },
    "F38.1": { match: ["f3_mood", "f3_anhed", "f3_energ", "t_few_days", "t_1y"], must: ["f3_mood"], forbid: ["c_prev_man"], times: ["t_few_days", "t_1y"] },

    // F40–F48 Neurotisch/Belastung/Somatoform
    "F40.0": { match: ["f4_agora", "f4_panic"], must: ["f4_agora"], forbid: ["x_organic"], times: [] },
    "F40.1": { match: ["f4_socph", "f4_panic"], must: ["f4_socph"], forbid: ["x_organic"], times: [] },
    "F40.2": { match: ["f4_specph"], must: ["f4_specph"], forbid: ["x_organic"], times: [] },
    "F41.0": { match: ["f4_panic", "t_1m"], must: ["f4_panic"], forbid: ["f4_agora", "x_organic", "x_substance"], noSupports: ["f4_agora"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F41.1": { match: ["f4_gas", "f3_sleep_app", "t_1m", "t_3m", "t_6m"], must: ["f4_gas"], forbid: ["x_organic", "x_substance"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F41.2": { match: ["f4_mixad", "f3_mood", "f4_gas"], must: ["f4_mixad"], forbid: ["f3_sev_imp", "f4_panic"], times: [] },
    "F42.0": { match: ["f4_obs", "t_2w"], must: ["f4_obs"], forbid: ["f4_comp", "x_organic"], noSupports: ["f4_comp"], times: ["t_2w", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F42.1": { match: ["f4_comp", "t_2w"], must: ["f4_comp"], forbid: ["f4_obs", "x_organic"], noSupports: ["f4_obs"], times: ["t_2w", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F42.2": { match: ["f4_obs", "f4_comp", "t_2w"], must: ["f4_obs", "f4_comp"], forbid: ["x_organic"], times: ["t_2w", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F43.0": { match: ["f4_asr", "t_acute_days"], must: ["f4_asr"], forbid: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days"] },
    "F43.1": { match: ["f4_ptsd", "f3_sleep_app", "f4_dpdr", "t_1m", "t_3m", "t_6m"], must: ["f4_ptsd"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F43.2": { match: ["f4_adj", "f3_mood", "f4_gas", "t_1m", "t_3m", "t_6m"], must: ["f4_adj"], forbid: ["f4_ptsd", "f3_sev_imp"], times: ["t_1w", "t_2w", "t_lt1m", "t_1m", "t_3m", "t_6m"] },
    "F44.0": { match: ["f4_diss_mem", "f4_adj", "f4_ptsd"], must: ["f4_diss_mem"], forbid: ["x_organic", "x_substance"], times: [] },
    "F44.1": { match: ["f4_diss_mem", "f4_adj"], must: ["f4_diss_mem"], forbid: ["x_organic"], times: [] },
    "F44.2": { match: ["f4_diss_mem", "f2_catat"], must: ["f4_diss_mem"], forbid: ["x_organic"], times: [] },
    "F44.4": { match: ["f4_diss_mot", "f4_adj"], must: ["f4_diss_mot"], forbid: ["x_organic"], times: [] },
    "F44.8": { match: ["f4_diss_id", "f4_diss_mem", "f4_ptsd"], must: ["f4_diss_id"], forbid: ["x_organic"], times: [] },
    "F45.0": { match: ["f4_somat", "f4_pain", "t_2y"], must: ["f4_somat"], forbid: ["x_organic"], times: ["t_2y"] },
    "F45.1": { match: ["f4_somat", "t_6m"], must: ["f4_somat"], forbid: ["x_organic"], times: ["t_3m", "t_6m", "t_1y"] },
    "F45.2": { match: ["f4_hypo", "f4_somat"], must: ["f4_hypo"], forbid: ["f2_bizarre", "x_organic"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F45.3": { match: ["f4_auton", "f4_gas"], must: ["f4_auton"], forbid: ["x_organic"], times: [] },
    "F45.4": { match: ["f4_pain", "t_6m"], must: ["f4_pain"], forbid: ["x_organic"], times: ["t_6m", "t_1y", "t_2y"] },
    "F48.0": { match: ["f4_neura", "f3_energ", "f3_sleep_app", "t_3m"], must: ["f4_neura"], forbid: ["x_organic", "f3_sev_imp"], times: ["t_3m", "t_6m", "t_1y"] },
    "F48.1": { match: ["f4_dpdr"], must: ["f4_dpdr"], forbid: ["x_organic", "f2_ich"], times: [] },

    // F50–F59 Essen/Schlaf/Sexual/Wochenbett
    "F50.0": { match: ["f5_anor", "f3_sleep_app"], must: ["f5_anor"], forbid: ["x_organic"], times: [] },
    "F50.1": { match: ["f5_anor"], must: ["f5_anor"], forbid: ["x_organic"], times: [] },
    "F50.2": { match: ["f5_bul", "t_3m"], must: ["f5_bul"], forbid: ["f5_anor"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F50.3": { match: ["f5_bul"], must: ["f5_bul"], forbid: [], times: [] },
    "F51.0": { match: ["f5_insom", "f3_sleep_app", "t_1m"], must: ["f5_insom"], forbid: ["x_organic", "x_substance"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F51.1": { match: ["f5_hyper", "t_1m"], must: ["f5_hyper"], forbid: ["x_organic", "x_substance"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F51.2": { match: ["f5_circ", "f3_sleep_app", "t_1m"], must: ["f5_circ"], forbid: ["x_organic"], times: ["t_1m", "t_3m", "t_6m"] },
    "F51.3": { match: ["f5_para"], must: ["f5_para"], forbid: ["x_organic"], times: [] },
    "F52.0": { match: ["f5_sex"], must: ["f5_sex"], forbid: ["x_organic", "x_substance"], times: [] },
    "F53.0": { match: ["c_puerp", "f3_mood", "f2_hall"], must: ["c_puerp"], forbid: [], times: ["t_1w", "t_2w", "t_lt1m", "t_1m"] },
    "F54":   { match: ["f5_f54", "x_organic"], must: ["f5_f54"], forbid: [], times: [] },
    "F55":   { match: ["f55_nondep"], must: ["f55_nondep"], forbid: ["f1_crav", "f1_withd"], times: [] },

    // F60–F69 Persönlichkeit & Impulskontrolle
    "F60.0":  { match: ["f6_base", "f6_para", "o_child", "t_2y"], must: ["f6_para"], forbid: ["x_organic", "f2_voices"], times: ["t_2y"] },
    "F60.1":  { match: ["f6_base", "f6_schiz", "o_child", "t_2y"], must: ["f6_schiz"], forbid: ["x_organic", "f8_asp"], times: ["t_2y"] },
    "F60.2":  { match: ["f6_base", "f6_diss", "f6_imp", "o_child", "t_2y"], must: ["f6_diss"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.30": { match: ["f6_base", "f6_imp", "o_child", "t_2y"], must: ["f6_imp"], forbid: ["x_organic", "f6_bps"], noSupports: ["f6_bps"], times: ["t_2y"] },
    "F60.31": { match: ["f6_base", "f6_imp", "f6_bps", "f3_suic", "o_child", "t_2y"], must: ["f6_bps"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.4":  { match: ["f6_base", "f6_hist", "o_child", "t_2y"], must: ["f6_hist"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.5":  { match: ["f6_base", "f6_anan", "o_child", "t_2y"], must: ["f6_anan"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.6":  { match: ["f6_base", "f6_avoi", "f4_socph", "o_child", "t_2y"], must: ["f6_avoi"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.7":  { match: ["f6_base", "f6_dep", "o_child", "t_2y"], must: ["f6_dep"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.8":  { match: ["f6_base", "f6_narc", "o_child", "t_2y"], must: ["f6_narc"], forbid: ["x_organic"], times: ["t_2y"] },
    "F61.0":  { match: ["f6_base", "f6_para", "f6_bps", "f6_avoi", "f6_narc", "f6_anan", "o_child", "t_2y"], must: ["f6_base"], forbid: ["x_organic"], times: ["t_2y"] },
    "F62.0":  { match: ["f6_chg", "f4_ptsd", "t_2y"], must: ["f6_chg"], forbid: ["f6_base", "x_organic"], times: ["t_2y"] },
    "F62.1":  { match: ["f6_chg", "c_prev_psy", "t_2y"], must: ["f6_chg"], forbid: ["f6_base", "x_organic"], times: ["t_2y"] },
    "F63.0":  { match: ["f6_ic", "t_1y"], must: ["f6_ic"], forbid: ["f3_mania"], times: ["t_1y", "t_2y"] },
    "F63.1":  { match: ["f6_ic"], must: ["f6_ic"], forbid: [], times: [] },
    "F63.2":  { match: ["f6_ic"], must: ["f6_ic"], forbid: [], times: [] },
    "F63.3":  { match: ["f6_ic"], must: ["f6_ic"], forbid: [], times: [] },
    "F64.0":  { match: ["f6_gid", "t_2y"], must: ["f6_gid"], forbid: [], times: ["t_2y"] },
    "F65.0":  { match: ["f6_para_sex", "t_6m"], must: ["f6_para_sex"], forbid: [], times: ["t_6m", "t_1y", "t_2y"] },
    "F68.1":  { match: ["f6_fact"], must: ["f6_fact"], forbid: [], times: [] },

    // F70–F79 Intelligenzminderung
    "F70": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },
    "F71": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },
    "F72": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },
    "F73": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },

    // F80–F89 Entwicklung
    "F80.0": { match: ["f8_lang", "o_child"], must: ["f8_lang"], forbid: ["f7_iq", "f8_aut"], times: [] },
    "F81.0": { match: ["f8_sch", "o_child"], must: ["f8_sch"], forbid: ["f7_iq"], times: [] },
    "F82":   { match: ["f8_mot", "o_child"], must: ["f8_mot"], forbid: ["f7_iq"], times: [] },
    "F84.0": { match: ["f8_aut", "o_early3", "o_child", "f7_iq"], must: ["f8_aut"], forbid: ["f8_asp", "f8_reg"], times: [] },
    "F84.1": { match: ["f8_aut", "o_child", "f7_iq"], must: ["f8_aut"], forbid: [], times: [] },
    "F84.2": { match: ["f8_reg", "o_early3", "f7_iq"], must: ["f8_reg"], forbid: [], times: [] },
    "F84.3": { match: ["f8_reg", "f8_aut", "o_child"], must: ["f8_reg"], forbid: [], times: [] },
    "F84.5": { match: ["f8_asp", "f8_aut", "o_child"], must: ["f8_asp"], forbid: ["f7_iq"], times: [] },

    // F90–F99 Kinder- & Jugendpsychiatrie
    "F90.0": { match: ["f9_adhd", "o_child", "t_6m"], must: ["f9_adhd"], forbid: ["f9_cd"], noSupports: ["f9_cd"], times: ["t_6m", "t_1y", "t_2y"] },
    "F90.1": { match: ["f9_adhd", "f9_cd", "o_child", "t_6m"], must: ["f9_adhd", "f9_cd"], forbid: [], times: ["t_6m", "t_1y", "t_2y"] },
    "F91.0": { match: ["f9_cd", "o_child", "t_6m"], must: ["f9_cd"], forbid: ["f9_adhd"], times: ["t_6m", "t_1y", "t_2y"] },
    "F91.3": { match: ["f9_odd", "o_child", "t_6m"], must: ["f9_odd"], forbid: ["f9_cd"], times: ["t_6m", "t_1y", "t_2y"] },
    "F92.0": { match: ["f9_cd", "f3_mood", "f4_gas", "o_child", "t_6m"], must: ["f9_cd"], forbid: [], times: ["t_6m", "t_1y", "t_2y"] },
    "F93.0": { match: ["f9_sep", "o_child", "t_1m"], must: ["f9_sep"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F94.0": { match: ["f9_mut", "f4_socph", "o_child", "t_1m"], must: ["f9_mut"], forbid: ["f8_aut"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F94.1": { match: ["f9_att_inh", "o_child"], must: ["f9_att_inh"], forbid: ["f8_aut", "f9_att_dis"], times: [] },
    "F94.2": { match: ["f9_att_dis", "o_child"], must: ["f9_att_dis"], forbid: ["f8_aut", "f9_att_inh"], times: [] },
    "F95.0": { match: ["f9_tic", "o_child"], must: ["f9_tic"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F95.2": { match: ["f9_tic", "o_child", "t_1y", "f4_comp", "f9_adhd"], must: ["f9_tic"], forbid: ["t_acute_days", "t_lt1m"], times: ["t_1y", "t_2y"] },
    "F98.0": { match: ["f9_elim", "o_child", "t_3m"], must: ["f9_elim"], forbid: ["x_organic"], times: ["t_3m", "t_6m", "t_1y"] },
    "F98.1": { match: ["f9_elim", "o_child", "t_6m"], must: ["f9_elim"], forbid: ["x_organic"], times: ["t_6m", "t_1y"] },
    "F98.2": { match: ["f9_feed", "o_child", "t_1m"], must: ["f9_feed"], forbid: ["x_organic", "f5_anor"], times: ["t_1m", "t_3m", "t_6m"] },
    "F98.5": { match: ["f9_stut", "o_child", "t_3m"], must: ["f9_stut"], forbid: [], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F99":   { match: [], must: [], forbid: ["x_organic"], times: [] }
  };

  /* 3. Klinische Komorbiditäten pro ICD-10-Block und spezifischen Kerndiagnosen */
  var COMORB_BY_BLOCK = {
    "F00-F09": [
      { code: "F05.1", note: "Sehr hohes Risiko für akutes Delir bei vorbestehender Demenz (Infekt, Exsikkose, Medikation)." },
      { code: "F32.1", note: "Depressive Episoden treten häufig im Frühstadium von Demenzen oder nach Schlaganfall/SHT auf." },
      { code: "F41.1", note: "Angst- und Unruhezustände begleiten kognitive Abbauprozesse häufig." }
    ],
    "F10-F19": [
      { code: "F32.1", note: "Sehr hohe Komorbidität mit depressiven Episoden (gegenseitige Verstärkung / Selbstmedikation)." },
      { code: "F41.1", note: "Angststörungen (GAS, Soziale Phobie, Panikstörung) sind häufige Begleitstörungen bei Substanzkonsum." },
      { code: "F43.1", note: "PTBS häufig komorbid bei Alkohol-, Opioid- oder Sedativakonsum." },
      { code: "F60.2", note: "Dissoziale oder emotional instabile (F60.31) Persönlichkeitsstörungen treten überzufällig oft gemeinsam auf." }
    ],
    "F20-F29": [
      { code: "F1x.2", note: "Sehr häufiger komorbider Substanzkonsum (v.a. Tabak F17, Cannabis F12, Alkohol F10 — «Doppeldiagnose»)." },
      { code: "F20.4", note: "Depressive Episoden / postschizophrene Depression mit erhöhtem Suizidrisiko." },
      { code: "F40.1", note: "Soziale Ängste und Zwangssymptome (F42) begleiten schizophrene Störungen häufig." }
    ],
    "F30-F39": [
      { code: "F41.1", note: "Angststörungen (GAS, Panikstörung F41.0, Soziale Phobie F40.1) sind die häufigsten Komorbiditäten bei Depression." },
      { code: "F1x.2", note: "Substanzabhängigkeit / schädlicher Gebrauch (v.a. Alkohol F10 bei Depression und Bipolaren Störungen)." },
      { code: "F34.1", note: "Überlagerung von Dysthymia + depressiver Episode («Double Depression» — beide codieren!)." },
      { code: "F60.31", note: "Persönlichkeitsstörungen (z.B. Borderline, ängstlich-vermeidend, abhängig) erhöhen Chronifizierungsrisiko." }
    ],
    "F40-F48": [
      { code: "F32.1", note: "Sekundäre depressive Episoden entwickeln sich bei Angst-, Zwangs-, PTBS- und somatoformen Störungen sehr häufig." },
      { code: "F1x.1", note: "Schädlicher Gebrauch/Abhängigkeit von Alkohol oder Benzodiazepinen (F10/F13) als Selbstmedikation." },
      { code: "F40.0", note: "Hohe Komorbidität innerhalb der Angst- und Belastungsstörungen (z.B. Panik, Agoraphobie, Soziale Phobie)." },
      { code: "F51.0", note: "Anhaltende nichtorganische Schlafstörungen begleiten GAS, PTBS und Somatisierung häufig." }
    ],
    "F50-F59": [
      { code: "F32.1", note: "Depressive Episoden sind bei Essstörungen (F50) und chronischer Insomnie (F51.0) extrem häufig." },
      { code: "F42.2", note: "Zwangsstörungen und anankastische Züge (F60.5) besonders häufig bei Anorexia nervosa." },
      { code: "F60.31", note: "Borderline-PS und Impulskontroll-/Substanzprobleme (F1x) besonders häufig bei Bulimia nervosa." }
    ],
    "F60-F69": [
      { code: "F32.1", note: "Depressive Episoden / rezidivierende Depressionen treten bei fast allen Persönlichkeitsstörungen gehäuft auf." },
      { code: "F43.1", note: "PTBS und komplexe Traumafolgestörungen sind insbesondere bei Borderline-PS (F60.31) hochkomorbid." },
      { code: "F1x.2", note: "Substanzstörungen sind besonders häufig bei Cluster-B-Störungen (F60.2, F60.31)." },
      { code: "F40.1", note: "Soziale Phobie und Angststörungen hochkomorbid bei ängstlich-vermeidender/abhängiger PS (F60.6/.7)." }
    ],
    "F70-F79": [
      { code: "F84.0", note: "Tiefgreifende Entwicklungsstörungen / Autismus treten bei Intelligenzminderung deutlich häufiger auf." },
      { code: "F90.0", note: "Hyperkinetische Störungen (ADHS) und Verhaltensauffälligkeiten häufig komorbid." },
      { code: "F32.1", note: "Affektive und Angststörungen werden bei Intelligenzminderung oft übersehen (diagnostisches Overshadowing)." }
    ],
    "F80-F89": [
      { code: "F90.0", note: "ADHS tritt sehr häufig gemeinsam mit Autismus-Spektrum (F84) und LRS/Dyskalkulie (F81) auf." },
      { code: "F40.1", note: "Angststörungen (v.a. Soziale Phobie) und Depressionen (F32) sind häufige Begleiter bei Asperger/Autismus." },
      { code: "F70", note: "Intelligenzminderung bei frühkindlichem Autismus (F84.0) und Rett-Syndrom (F84.2) häufig komorbid." }
    ],
    "F90-F99": [
      { code: "F81.0", note: "Teilleistungsstörungen (LRS, Dyskalkulie) sehr häufig komorbid bei ADHS (F90) und F91." },
      { code: "F95.2", note: "Ticstörungen / Tourette-Syndrom und Zwangsstörungen (F42) treten oft gemeinsam mit ADHS auf." },
      { code: "F32.1", note: "Depressive und Angststörungen entwickeln sich häufig sekundär bei ADHS, Mutismus und Störungen des Sozialverhaltens." },
      { code: "F1x.1", note: "Erhöhtes Risiko für jugendlichen Substanzkonsum bei unbehandelter ADHS oder Störung des Sozialverhaltens." }
    ]
  };

  var COMORB_EXACT = {
    "F43.1": [
      { code: "F32.1", note: "Schwere/mittelgradige Depression ist die häufigste Begleitstörung bei PTBS." },
      { code: "F1x.2", note: "Alkohol-/Sedativa-Abhängigkeit zur Symptomdämpfung (Alpträume, Hyperarousal)." },
      { code: "F44.0", note: "Dissoziative Symptome/Störungen treten bei schweren Traumata häufig parallel auf." },
      { code: "F60.31", note: "Hohe Komorbidität bei frühen interpersonalen Traumatisierungen." }
    ],
    "F60.31": [
      { code: "F32.1", note: "Episodische Depressionen sind bei Borderline-PS sehr häufig." },
      { code: "F43.1", note: "PTBS liegt bei einem grossen Teil der Patient:innen mit BPS zusätzlich vor." },
      { code: "F50.2", note: "Bulimia nervosa / Essanfälle als dysfunktionale Emotionsregulation." },
      { code: "F1x.2", note: "Substanzmissbrauch/-abhängigkeit häufig komorbid." }
    ],
    "F95.2": [
      { code: "F90.0", note: "ADHS ist bei Tourette-Syndrom die häufigste Begleitstörung (ca. 50 %)." },
      { code: "F42.2", note: "Zwangsstörungen / Zwangssymptome treten bei Tourette sehr häufig auf." },
      { code: "F32.0", note: "Depressive Verstimmungen und Angststörungen infolge sozialer Belastung." }
    ]
  };

  window.ICD10_FULL_DATA.criteriaSections = CRITERIA_SECTIONS;
  window.ICD10_FULL_DATA.profiles = PROFILES;
  window.ICD10_FULL_DATA.comorbByBlock = COMORB_BY_BLOCK;
  window.ICD10_FULL_DATA.comorbExact = COMORB_EXACT;
})();
