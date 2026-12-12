/* AMDP ↔ ICD-10 Voll-Diagnostik Brücke (AMDP-System 11. Aufl., 19 Bereiche · 140 Symptome: Psychisch 1–100 + Somatisch 101–140 · Mapping auf alle 128 Diagnose-Kriterien, de-CH) */
(function () {
  var AMDP_DOMAINS = [
    // Psychischer Befund (Bereiche 1–12 · Items 1–100)
    { id: 1, part: "psych", name: "Bewusstseinsstörungen", short: "Bewusstsein", range: "1–4", color: "#2563EB" },
    { id: 2, part: "psych", name: "Orientierungsstörungen", short: "Orientierung", range: "5–8", color: "#0284C7" },
    { id: 3, part: "psych", name: "Aufmerksamkeits- & Gedächtnisstörungen", short: "Aufm. & Gedächtnis", range: "9–14", color: "#0D9488" },
    { id: 4, part: "psych", name: "Formale Denkstörungen", short: "Formales Denken", range: "15–26", color: "#059669" },
    { id: 5, part: "psych", name: "Befürchtungen und Zwänge", short: "Befürcht. & Zwänge", range: "27–32", color: "#65A30D" },
    { id: 6, part: "psych", name: "Wahn", short: "Wahn", range: "33–46", color: "#D97706" },
    { id: 7, part: "psych", name: "Sinnestäuschungen", short: "Sinnestäuschungen", range: "47–52", color: "#EA580C" },
    { id: 8, part: "psych", name: "Ich-Störungen", short: "Ich-Störungen", range: "53–58", color: "#DC2626" },
    { id: 9, part: "psych", name: "Störungen der Affektivität", short: "Affektivität", range: "59–79", color: "#E11D48" },
    { id: 10, part: "psych", name: "Antriebs- & psychomotorische Störungen", short: "Antrieb & Motorik", range: "80–88", color: "#9333EA" },
    { id: 11, part: "psych", name: "Circadiane Besonderheiten", short: "Circadian", range: "89–91", color: "#7C3AED" },
    { id: 12, part: "psych", name: "Andere Störungen", short: "Andere Störungen", range: "92–100", color: "#475569" },

    // Somatischer Befund (Bereiche 13–19 · Items 101–140)
    { id: 13, part: "somat", name: "Schlaf- und Vigilanzstörungen", short: "Schlaf & Vigilanz", range: "101–105", color: "#4F46E5" },
    { id: 14, part: "somat", name: "Appetenzstörungen", short: "Appetenz", range: "106–109", color: "#DB2777" },
    { id: 15, part: "somat", name: "Gastrointestinale Störungen", short: "Gastrointestinal", range: "110–116", color: "#D97706" },
    { id: 16, part: "somat", name: "Kardio-respiratorische Störungen", short: "Kardio-respiratorisch", range: "117–120", color: "#E11D48" },
    { id: 17, part: "somat", name: "Andere vegetative Störungen", short: "Vegetativum", range: "121–125", color: "#0D9488" },
    { id: 18, part: "somat", name: "Weitere körperliche Störungen", short: "Weitere Somatik", range: "126–131", color: "#64748B" },
    { id: 19, part: "somat", name: "Neurologische Störungen", short: "Neurologie", range: "132–140", color: "#7C3AED" }
  ];

  // [id, domainId, name, source, shortDef, aliases[]]
  var RAW_AMDP = [
    // 1. Bewusstseinsstörungen (1–4)
    [1, 1, "Bewusstseinsverminderung", "F", "Quantitative Minderung der Wachheit/Vigilanz (Benommenheit bis Koma)", ["vigilanzminderung", "somnolenz", "sopor", "koma"]],
    [2, 1, "Bewusstseinstrübung", "F", "Qualitative Störung der Bewusstseinsklarheit; Zusammenhänge unklar", ["verwirrtheit", "bewusstseinsunklarheit"]],
    [3, 1, "Bewusstseinseinengung", "SF", "Fokussierung auf wenige Inhalte mit verminderter Ansprechbarkeit (Tunnelblick)", ["tunnelblick"]],
    [4, 1, "Bewusstseinsverschiebung", "S", "Subjektives Erleben gesteigerter Intensität/Helligkeit der Wahrnehmung", ["bewusstseinserweiterung"]],

    // 2. Orientierungsstörungen (5–8)
    [5, 2, "Zeitliche Orientierungsstörung", "S", "Datum, Wochentag, Monat, Jahr oder Jahreszeit nicht gewusst", ["zeitlich desorientiert", "zeitliche desorientierung"]],
    [6, 2, "Örtliche Orientierungsstörung", "S", "Gegenwärtiger Aufenthaltsort nicht gewusst", ["örtlich desorientiert", "örtliche desorientierung"]],
    [7, 2, "Situative Orientierungsstörung", "S", "Aktuelle Situation im Sinnzusammenhang nicht erfasst", ["situativ desorientiert", "situative desorientierung"]],
    [8, 2, "Orientierungsstörung über die eigene Person", "S", "Persönliche biografische Grunddaten nicht gewusst", ["personale orientierungsstörung", "persönliche orientierungsstörung"]],

    // 3. Aufmerksamkeits- & Gedächtnisstörungen (9–14)
    [9, 3, "Auffassungsstörungen", "SF", "Erschwertes Erfassen von Bedeutungen/Zusammenhängen (inkl. Konkretismus)", ["auffassungsstörung", "konkretismus"]],
    [10, 3, "Konzentrationsstörungen", "SF", "Verminderte Ausdauer beim Aufrechterhalten der Aufmerksamkeit", ["konzentrationsstörung", "konzentrationsprobleme"]],
    [11, 3, "Merkfähigkeitsstörungen", "SF", "Neue Informationen können nicht über ca. 10 Minuten behalten werden", ["merkfähigkeitsstörung", "kurzzeitgedächtnisstörung"]],
    [12, 3, "Gedächtnisstörungen", "SF", "Speichern/Abrufen über > 10 Min. gestört (inkl. Amnesie, Raumorientierung)", ["gedächtnisstörung", "amnesie", "zeitgitterstörung", "raumorientierungsstörung"]],
    [13, 3, "Konfabulationen", "F", "Ausfüllen von Erinnerungslücken mit wechselnden, für real gehaltenen Einfällen", ["konfabulation", "konfabulieren"]],
    [14, 3, "Paramnesien", "S", "Erinnerungsverfälschungen/-täuschungen (inkl. Flashbacks/Intrusionen, Déjà-vu)", ["paramnesie", "flashback", "flashbacks", "deja-vu"]],

    // 4. Formale Denkstörungen (15–26)
    [15, 4, "Gehemmt", "S", "Subjektiv gebremstes, zähes Denken wie gegen inneren Widerstand", ["denkhemmung", "gehemmtes denken"]],
    [16, 4, "Verlangsamt", "F", "Beobachtbar schleppendes Denk- und Sprechtempo", ["denkverlangsamung", "verlangsamtes denken"]],
    [17, 4, "Umständlich", "F", "Weitschweifig, trennt Nebensächliches nicht vom Wesentlichen", ["umständliches denken", "weitschweifig"]],
    [18, 4, "Eingeengt", "F", "Inhaltlicher Denkumfang eingeschränkt; Haften an wenigen Themen", ["eingeengtes denken", "denkeinengung"]],
    [19, 4, "Perseverierend", "F", "Sinnloses Haftenbleiben an zuvor gebrauchten Worten/Angaben", ["perseveration", "perseverieren"]],
    [20, 4, "Grübeln", "S", "Ergebnisloses Gedankenkreisen um meist belastende Themen/Sorgen", ["gedankenkreisen"]],
    [21, 4, "Gedankendrängen", "S", "Subjektiver Druck vieler unbeherrschbarer, sich aufdrängender Gedanken", ["gedankenjagen", "gedankenflut"]],
    [22, 4, "Ideenflüchtig", "F", "Vermehrung von Einfällen ohne straffe Zielvorstellung", ["ideenflucht", "ideenflüchtiges denken"]],
    [23, 4, "Vorbeireden", "F", "Antwort ohne Bezug zur verstandenen Frage", ["vorbeireden"]],
    [24, 4, "Gesperrt/Gedankenabreissen", "SF", "Plötzlicher Abbruch eines flüssigen Gedankenganges ohne Grund", ["gesperrt", "gedankenabreissen", "denksperrung"]],
    [25, 4, "Inkohärent/zerfahren", "F", "Verlust des verständlichen sprachlichen Zusammenhangs bis zu Bruchstücken", ["inkohärent", "zerfahren", "zerfahrenheit", "inkohärenz"]],
    [26, 4, "Neologismen", "F", "Wortneubildungen oder unverständliche private Wortverwendungen", ["neologismus", "wortneubildungen"]],

    // 5. Befürchtungen und Zwänge (27–32)
    [27, 5, "Misstrauen", "SF", "Verhalten anderer wird ängstlich-unsicher oder feindselig auf sich bezogen", ["misstrauisch", "argwohn"]],
    [28, 5, "Hypochondrie", "S", "Ängstliche Befürchtung, ernsthaft krank zu sein oder zu werden", ["hypochondrisch", "krankheitsangst"]],
    [29, 5, "Phobien", "S", "Objekt-/situationsgebundene, als übertrieben erkannte Angst mit Vermeidung", ["phobie", "phobisch"]],
    [30, 5, "Zwangsdenken", "S", "Sich aufdrängende eigene, als unsinnig erlebte Gedanken gegen Widerstand", ["zwangsgedanken", "zwanghaftes denken"]],
    [31, 5, "Zwangsimpulse", "S", "Sich aufdrängende eigene Handlungsimpulse gegen inneren Widerstand", ["zwangsimpuls"]],
    [32, 5, "Zwangshandlungen", "S", "Wiederholte, ritualisierte Handlungen gegen inneren Widerstand", ["zwangshandlung", "zwangsrituale"]],

    // 6. Wahn (33–46)
    [33, 6, "Wahnstimmung", "S", "Diffuse, ahnungsvolle Gespanntheit im Vorfeld realitätsferner Überzeugungen", ["wahnstimmung"]],
    [34, 6, "Wahnwahrnehmung", "S", "Realer Wahrnehmung wird eine unkorrigierbare Sonderbedeutung zugeschrieben", ["wahnwahrnehmung"]],
    [35, 6, "Wahneinfall", "S", "Spontan ohne Wahrnehmungsanlass auftretende unkorrigierbare Überzeugung", ["wahneinfall", "wahneinfälle"]],
    [36, 6, "Wahngedanken", "S", "Überdauernde, verfestigte unkorrigierbare Überzeugungen", ["wahngedanke", "wahnideen"]],
    [37, 6, "Systematisierter Wahn", "S", "Logisch ausgestaltetes, in sich zusammenhängendes Wahngedankengebäude", ["wahnsystem"]],
    [38, 6, "Wahndynamik", "F", "Affektive Beteiligung und innere Bewegtheit im Zusammenhang mit dem Wahn", ["wahndynamik"]],
    [39, 6, "Beziehungswahn", "S", "Belanglose Ereignisse werden unkorrigierbar auf die eigene Person bezogen", ["beziehungsideen", "beziehungswahn"]],
    [40, 6, "Beeinträchtigungs- und Verfolgungswahn", "S", "Überzeugung, verfolgt, bedroht, bespitzelt oder geschädigt zu werden", ["verfolgungswahn", "beeinträchtigungswahn", "paranoid"]],
    [41, 6, "Eifersuchtswahn", "S", "Unkorrigierbare Überzeugung, von Partnerin/Partner betrogen zu werden", ["eifersuchtswahn"]],
    [42, 6, "Schuldwahn", "S", "Unkorrigierbare Überzeugung schwerer moralischer/persönlicher Schuld", ["schuldwahn", "versündigungswahn"]],
    [43, 6, "Verarmungswahn", "S", "Unkorrigierbare Überzeugung des völligen finanziellen Ruins", ["verarmungswahn"]],
    [44, 6, "Hypochondrischer Wahn", "S", "Unkorrigierbare Überzeugung, an schwerer/unheilbarer Krankheit zu leiden", ["hypochondrischer wahn", "nihilistischer wahn"]],
    [45, 6, "Grössenwahn", "S", "Unkorrigierbare Selbstüberschätzung besonderer Macht, Abstammung oder Mission", ["grössenwahn"]],
    [46, 6, "Sonstige Wahninhalte", "S", "Andere oder bizarre Wahninhalte (z.B. Abstammungs-, Liebes-, physikalischer Wahn)", ["bizarres wahn", "liebeswahn", "sonstige wahninhalte"]],

    // 7. Sinnestäuschungen (47–52)
    [47, 7, "Illusionen", "S", "Verfälschte Wahrnehmung tatsächlich vorhandener äusserer Reize", ["illusion", "illusionäre verkennung"]],
    [48, 7, "Stimmenhören", "S", "Hören menschlicher Stimmen ohne äussere Quelle (kommentierend/dialogisch)", ["akustische halluzinationen", "stimmenhören", "stimmen"]],
    [49, 7, "Andere akustische Halluzinationen", "S", "Hören von Geräuschen, Klopfen, Musik (Akoasmen) ohne Reizquelle", ["akoasmen", "geräuschhalluzinationen"]],
    [50, 7, "Optische Halluzinationen", "S", "Sehen von Lichtern, Gestalten, Tieren oder Szenen ohne Reizquelle", ["visuelle halluzinationen", "optische halluzination"]],
    [51, 7, "Körperhalluzinationen", "S", "Taktile oder leibliche Trugwahrnehmungen (Zönästhesien, Dermatozoen)", ["zönästhesien", "taktile halluzinationen", "leibhalluzinationen"]],
    [52, 7, "Geruchs- und Geschmackshalluzinationen", "S", "Riechen oder Schmecken ohne äusseren Reiz (olfaktorisch/gustatorisch)", ["geruchshalluzination", "geschmackshalluzination", "olfaktorisch"]],

    // 8. Ich-Störungen (53–58)
    [53, 8, "Derealisation", "S", "Umgebung wirkt fremd, unwirklich, kulissenhaft oder verändert", ["derealisation", "unwirklich"]],
    [54, 8, "Depersonalisation", "S", "Eigene Person oder Körperteile werden als fremd/losgelöst erlebt", ["depersonalisation", "entfremdung"]],
    [55, 8, "Gedankenausbreitung", "S", "Erleben, die eigenen Gedanken würden unmittelbar von anderen mitgewusst", ["gedankenausbreitung", "gedankenlesen"]],
    [56, 8, "Gedankenentzug", "S", "Erleben, die eigenen Gedanken würden von aussen weggenommen", ["gedankenentzug"]],
    [57, 8, "Gedankeneingebung", "S", "Erleben, fremde Gedanken würden von aussen in den Geist eingegeben", ["gedankeneingebung"]],
    [58, 8, "Andere Fremdbeeinflussungserlebnisse", "S", "Erleben, Gefühle, Impulse oder Handlungen seien von aussen gemacht", ["fremdbeeinflussung", "gemachte gefühle", "willensbeeinflussung"]],

    // 9. Störungen der Affektivität (59–79)
    [59, 9, "Ratlos", "F", "Hilflose, verwirrte Unfähigkeit, die aktuelle Situation einzuordnen", ["ratlosigkeit"]],
    [60, 9, "Gefühl der Gefühllosigkeit", "S", "Schmerzhaft erlebter Verlust der Fähigkeit, Freude oder Trauer zu spüren", ["gefühllosigkeit", "anhedonie", "freudlosigkeit", "interessenverlust"]],
    [61, 9, "Affektarm", "F", "Verminderte Anzahl und Tiefe der beobachtbaren Gefühlsregungen", ["affektverflachung", "affektarmut", "abgeflachter affekt"]],
    [62, 9, "Störung der Vitalgefühle", "S", "Herabsetzung des körperlich-seelischen Grundgefühls (Kraftlosigkeit, Mattigkeit)", ["vitalstörung", "vitalgefühle", "erschöpfung", "mattigkeit", "ermüdbarkeit"]],
    [63, 9, "Deprimiert", "SF", "Niedergedrückte, traurige, gedrückte Grundstimmung", ["depressiv", "gedrückte stimmung", "niedergeschlagen", "deprimiertheit"]],
    [64, 9, "Hoffnungslos", "S", "Pessimistische, verzweifelte Zukunftssicht ohne Aussicht auf Besserung", ["hoffnungslosigkeit", "verzweiflung", "pessimismus"]],
    [65, 9, "Ängstlich", "SF", "Gerichtetes oder ungerichtetes Gefühl von Bedrohung und Furcht", ["angst", "ängstlichkeit", "furcht", "panik"]],
    [66, 9, "Euphorisch", "SF", "Übersteigertes Wohlbefinden, gehobene bis ausgelassene Stimmung", ["euphorie", "gehobene stimmung", "hochgestimmt"]],
    [67, 9, "Dysphorisch", "SF", "Missmutige, verdriessliche, mürrisch-gereizte Verstimmung", ["dysphorie", "missmutig"]],
    [68, 9, "Gereizt", "SF", "Gesteigerte Erregbarkeit und niedrige Schwelle für Ärger/Aggression", ["gereiztheit", "reizbarkeit"]],
    [69, 9, "Innerlich unruhig", "S", "Subjektiv erlebte Anspannung, Getriebenheit und Nervosität", ["innere unruhe", "anspannung", "nervosität", "hyperarousal"]],
    [70, 9, "Klagsam/jammrig", "F", "Ausdrückliches, anhaltendes Klagen über seelisches oder körperliches Leid", ["klagsam", "jammrig", "klagsamkeit"]],
    [71, 9, "Insuffizienzgefühle", "S", "Vermindertes Selbstwertgefühl, Gefühl der Unzulänglichkeit und Wertlosigkeit", ["insuffizienzgefühl", "selbstwertverlust", "wertlosigkeit", "minderwertigkeit"]],
    [72, 9, "Gesteigertes Selbstwertgefühl", "S", "Überhöhte Einschätzung eigener Fähigkeiten, Bedeutung oder Leistung", ["selbstüberschätzung", "grössenideen"]],
    [73, 9, "Schuldgefühle", "S", "Übertriebene oder unbegründete Selbstvorwürfe (noch korrigierbar)", ["schuldgefühl", "selbstvorwürfe"]],
    [74, 9, "Verarmungsgefühle", "S", "Übertriebene Angst vor materiellem Verlust (noch korrigierbar)", ["verarmungsgefühl"]],
    [75, 9, "Ambivalent", "SF", "Gleichzeitiges Bestehen gegensätzlicher Gefühle oder Impulse", ["ambivalenz"]],
    [76, 9, "Parathymie", "F", "Inadäquater Affekt: Gefühlsausdruck passt nicht zum berichteten Inhalt", ["inadäquater affekt", "parathym"]],
    [77, 9, "Affektlabil", "SF", "Rascher, häufiger Stimmungswechsel auf geringe äussere oder innere Anstösse", ["affektlabilität", "stimmungsschwankungen"]],
    [78, 9, "Affektinkontinent", "F", "Überschiessende Affekte, die willentlich nicht mehr gebremst werden können", ["affektinkontinenz"]],
    [79, 9, "Affektstarr", "F", "Verharren in einer bestimmten Stimmung ohne modulierbare Schwingungsfähigkeit", ["affektstarre", "affektversteifung"]],

    // 10. Antriebs- & psychomotorische Störungen (80–88)
    [80, 10, "Antriebsarm", "SF", "Mangel an Initiative, Energie und Spontaneität", ["antriebsarmut", "antriebsmangel", "avolition"]],
    [81, 10, "Antriebsgehemmt", "S", "Subjektives Erleben gebremster Energie gegen inneren Widerstand", ["antriebshemmung"]],
    [82, 10, "Antriebsgesteigert", "SF", "Zunahme an Energie, Aktivität und Tatendrang (meist zielgerichtet)", ["antriebssteigerung", "hyperaktivität", "tatendrang"]],
    [83, 10, "Motorisch unruhig", "F", "Gesteigerte, oft ungerichtete Bewegungsaktivität (Agitation)", ["motorische unruhe", "agitation", "agitiert", "psychomotorische unruhe"]],
    [84, 10, "Parakinesen", "F", "Qualitativ abnorme Bewegungen (Stereotypien, Manierismen, Tics, Echopraxie)", ["parakinese", "stereotypien", "manierismen", "echopraxie", "kataton"]],
    [85, 10, "Manieriert/bizarr", "F", "Gekünstelte, verschrobene, unnatürlich wirkende Haltung, Mimik oder Sprache", ["manieriert", "bizarr", "verschroben"]],
    [86, 10, "Theatralisch", "F", "Übertrieben dramatische, auf Wirkung angelegte Selbstdarstellung", ["dramatisierung", "histrionisch"]],
    [87, 10, "Mutistisch", "F", "Wortkargheit bis völliges Verstummen bei intakter Sprachfähigkeit (inkl. Stupor)", ["mutismus", "stupor", "verstummen"]],
    [88, 10, "Logorrhoisch", "F", "Verstärkter, kaum unterbrechbarer Rededrang und Redefluss", ["logorrhoe", "rededrang"]],

    // 11. Circadiane Besonderheiten (89–91)
    [89, 11, "Morgens schlechter", "S", "Ausgeprägtes Morgentief der Beschwerden mit Besserung zum Abend", ["morgentief", "tagesschwankung"]],
    [90, 11, "Abends schlechter", "SF", "Zunahme von Beschwerden oder Verwirrtheit gegen Abend/Nacht (Sundowning)", ["abends schlechter", "sundowning"]],
    [91, 11, "Abends besser", "S", "Spürbare Aufhellung der Beschwerden in den Abendstunden", ["abendaufhellung"]],

    // 12. Andere Störungen (92–100)
    [92, 12, "Sozialer Rückzug", "SF", "Verminderung oder Abbruch sozialer Kontakte und Aktivitäten", ["rückzug", "soziale isolation"]],
    [93, 12, "Soziale Umtriebigkeit", "SF", "Gesteigertes, teils distanzgemindertes Aufsuchen sozialer Kontakte", ["distanzlosigkeit", "umtriebigkeit"]],
    [94, 12, "Aggressivität", "SF", "Verbale oder körperliche Feindseligkeit und Verletzungsabsicht gegen andere", ["aggressiv", "fremdaggression", "gewalt"]],
    [95, 12, "Suizidalität", "SF", "Gedanken, Pläne oder Handlungen, nicht mehr leben zu wollen", ["suizidalität", "suizidgedanken", "lebensüberdruss"]],
    [96, 12, "Selbstbeschädigung", "SF", "Absichtliche Selbstverletzung ohne Suizidabsicht", ["selbstbeschädigung", "selbstverletzung", "svv"]],
    [97, 12, "Mangel an Krankheitsgefühl", "S", "Person fühlt sich nicht oder weniger krank als tatsächlich", ["mangel an krankheitsgefühl", "fehlendes krankheitsgefühl"]],
    [98, 12, "Mangel an Krankheitseinsicht", "S", "Beschwerden werden nicht als Ausdruck einer psychischen Erkrankung gesehen", ["mangel an krankheitseinsicht", "fehlende krankheitseinsicht"]],
    [99, 12, "Ablehnung der Behandlung", "SF", "Person lehnt Behandlung ab oder kooperiert nicht", ["behandlungsablehnung", "ablehnung der behandlung"]],
    [100, 12, "Pflegebedürftigkeit", "SF", "Bei basalen Aktivitäten des täglichen Lebens auf fremde Hilfe angewiesen", ["pflegebedürftigkeit", "pflegebedürftig"]],

    // 13. Schlaf- und Vigilanzstörungen (101–105)
    [101, 13, "Einschlafstörungen", "S", "Verzögertes Einschlafen trotz Müdigkeit und Schlafmöglichkeit", ["einschlafstörung", "einschlafprobleme", "nicht einschlafen"]],
    [102, 13, "Durchschlafstörungen", "S", "Häufiges nächtliches Erwachen mit erschwertem Wiedereinschlafen", ["durchschlafstörung", "durchschlafprobleme", "nächtliches erwachen"]],
    [103, 13, "Verkürzung der Schlafdauer", "S", "Deutlich reduzierte Gesamtschlafdauer (inkl. vermindertes Schlafbedürfnis)", ["schlafdauer verkürzt", "vermindertes schlafbedürfnis", "wenig schlaf"]],
    [104, 13, "Früherwachen", "S", "Deutlich vorzeitiges Erwachen (typ. ≥ 2 Std. früher) ohne Wiedereinschlafen", ["früherwachen", "morgendliches früherwachen"]],
    [105, 13, "Müdigkeit", "S", "Subjektives Gefühl von Schlafbedürfnis, Schlappheit oder Tagesmüdigkeit", ["tagesmüdigkeit", "schläfrigkeit", "tagesschläfrigkeit", "erschöpft"]],

    // 14. Appetenzstörungen (106–109)
    [106, 14, "Appetit vermindert", "S", "Herabgesetztes Hungergefühl oder verminderte Nahrungsaufnahme", ["appetitverlust", "appetitmangel", "appetitlosigkeit", "gewichtsverlust"]],
    [107, 14, "Appetit vermehrt", "S", "Gesteigertes Hungergefühl, vermehrtes Essen oder Heisshunger", ["heisshunger", "essanfälle", "appetitsteigerung", "fressanfälle"]],
    [108, 14, "Durst vermehrt", "S", "Gesteigertes Durstgefühl mit erhöhter Flüssigkeitsaufnahme (Polydipsie)", ["polydipsie", "vermehrter durst"]],
    [109, 14, "Sexualität vermindert", "S", "Vermindertes sexuelles Verlangen oder herabgesetzte sexuelle Aktivität", ["libidoverlust", "verminderte libido", "sexualität reduziert"]],

    // 15. Gastrointestinale Störungen (110–116)
    [110, 15, "Hypersalivation", "SF", "Vermehrter Speichelfluss (z.B. vegetativ oder medikamentös bedingt)", ["speichelfluss", "sialorrhoe"]],
    [111, 15, "Mundtrockenheit", "S", "Trockenheitsgefühl im Mund- und Rachenraum", ["trockener mund", "xerostomie"]],
    [112, 15, "Übelkeit", "S", "Flaues Unwohlsein im Magen mit Brechreiz", ["nausea", "brechreiz"]],
    [113, 15, "Erbrechen", "SF", "Entleerung des Mageninhalts (spontan oder selbstinduziert)", ["erbrechen", "vomitus"]],
    [114, 15, "Magenbeschwerden", "S", "Druck-, Völle- oder Schmerzgefühl im Oberbauch / Magenbereich", ["magenschmerzen", "oberbauchbeschwerden", "bauchschmerzen"]],
    [115, 15, "Obstipation", "S", "Verstopfung bzw. deutlich verzögerte oder erschwerte Darmentleerung", ["verstopfung"]],
    [116, 15, "Diarrhoe", "S", "Durchfall bzw. häufiger, flüssiger Stuhlgang", ["durchfall", "diarrhö"]],

    // 16. Kardio-respiratorische Störungen (117–120)
    [117, 16, "Atembeschwerden", "SF", "Atemnot, Kurzatmigkeit, Erstickungsgefühl oder Hyperventilation", ["atemnot", "dyspnoe", "kurzatmigkeit", "erstickungsgefühl", "hyperventilation"]],
    [118, 16, "Schwindel", "SF", "Dreh-, Schwank- oder Benommenheitsschwindel, Unsicherheitsgefühl", ["schwindelgefühl", "benommenheit"]],
    [119, 16, "Herzklopfen", "S", "Subjektiv spürbar rascher, kräftiger oder unregelmässiger Herzschlag", ["herzrasen", "palpitationen", "tachykardie"]],
    [120, 16, "Herzdruck", "S", "Enge-, Druck- oder Schmerzgefühl in der Brust-/Herzgegend", ["brustenge", "brustschmerz", "engegefühl in der brust", "herzschmerzen"]],

    // 17. Andere vegetative Störungen (121–125)
    [121, 17, "Akkommodationsstörungen", "S", "Erschwerte Scharfeinstellung der Augen / verschwommenes Nahsehen", ["verschwommensehen", "sehstörungen"]],
    [122, 17, "Schwitzen vermehrt", "SF", "Gesteigerte Schweissneigung oder Schweissausbrüche (Hyperhidrose)", ["schweissausbrüche", "hyperhidrose", "starkes schwitzen"]],
    [123, 17, "Seborrhoe", "SF", "Vermehrt fettige, glänzende Gesichtshaut oder Kopfhaut (Salbengesicht)", ["salbengesicht", "seborrhö"]],
    [124, 17, "Miktionsstörungen", "S", "Störungen der Blasenentleerung (Harndrang, Harnverhalt, Einnässen)", ["blasenstörung", "harnverhalt", "harndrang", "einnässen", "enuresis"]],
    [125, 17, "Menstruationsstörungen", "S", "Zyklusunregelmässigkeiten, Abschwächung oder Ausbleiben der Regelblutung", ["amenorrhoe", "zyklusstörung", "ausbleiben der periode"]],

    // 18. Weitere körperliche Störungen (126–131)
    [126, 18, "Kopfdruck", "S", "Druck-, Spannungs- oder Schmerzgefühl im Kopfbereich", ["kopfschmerzen", "spannungskopfschmerz", "kopfdruck"]],
    [127, 18, "Rückenbeschwerden", "S", "Schmerzen, Verspannungen oder Druckgefühl im Rücken- und Nackenbereich", ["rückenschmerzen", "nackenschmerzen", "verspannungen"]],
    [128, 18, "Schweregefühl in den Beinen", "S", "Bleierne Schwere, Kraftlosigkeit oder Ziehen in den Beinen/Gliedern", ["bleierne schwere", "schwere beine", "gliederschmerzen"]],
    [129, 18, "Hitzegefühl", "S", "Subjektive Hitzewallungen oder anfallsartiges Wärmegefühl", ["hitzewallungen", "erröten"]],
    [130, 18, "Frösteln", "S", "Subjektives Kältegefühl, Kälteschauer oder Frieren", ["kälteschauer", "frieren"]],
    [131, 18, "Konversionssymptome", "SF", "Neurologisch anmutende Ausfälle (Lähmung, Anfälle, Blindheit, Aphonie) ohne organischen Befund", ["konversionssymptom", "dissoziative lähmung", "psychogene anfälle", "funktionelle ausfälle"]],

    // 19. Neurologische Störungen (132–140)
    [132, 19, "Rigor", "F", "Wächsern-zähe Muskeltonuserhöhung bei passiver Bewegung (Zahnradphänomen)", ["muskelsteifigkeit", "zahnradphänomen"]],
    [133, 19, "Muskeltonus erniedrigt", "SF", "Schlaffe Muskulatur bzw. herabgesetzter Grundtonus (Hypotonie)", ["muskelhypotonie", "schlaffer tonus"]],
    [134, 19, "Tremor", "SF", "Unwillkürliches rhythmisches Zittern (Hände, Finger, Kopf oder Stimme)", ["zittern", "händezittern", "feinschlägiger tremor"]],
    [135, 19, "Dyskinesien", "SF", "Unwillkürliche abnorme Bewegungen (z.B. orofazial, Dystonien, Zuckungen)", ["dyskinesie", "dystonie", "zuckungen", "blickkrampf"]],
    [136, 19, "Hypokinesien", "SF", "Bewegungsarmut, verlangsamte Motorik, verminderte Mimik/Mitbewegung", ["hypokinesie", "bradykinese", "akinese", "hypomimie"]],
    [137, 19, "Akathisie", "SF", "Quälende Sitzunruhe mit zwanghaftem Bewegungsdrang der Beine", ["sitzunruhe", "beine bewegen"]],
    [138, 19, "Ataxie", "SF", "Koordinations- und Gleichgewichtsstörung beim Gehen oder Greifen", ["gangunsicherheit", "koordinationsstörung", "torkeln"]],
    [139, 19, "Nystagmus", "F", "Unwillkürliche rhythmische Augenbewegungen (Augenzittern)", ["augenzittern"]],
    [140, 19, "Parästhesien", "S", "Missempfindungen wie Kribbeln, Ameisenlaufen oder Taubheitsgefühle", ["kribbeln", "taubheitsgefühl", "ameisenlaufen", "missempfindungen"]]
  ];

  var AMDP_SYMPTOMS = RAW_AMDP.map(function (r) {
    return {
      id: r[0],
      domain: r[1],
      part: r[0] <= 100 ? "psych" : "somat",
      name: r[2],
      source: r[3],
      def: r[4],
      aliases: r[5] || []
    };
  });

  var AMDP_BY_ID = {};
  for (var ai = 0; ai < AMDP_SYMPTOMS.length; ai++) {
    AMDP_BY_ID[AMDP_SYMPTOMS[ai].id] = AMDP_SYMPTOMS[ai];
  }

  /* Vollständiges 128-Kriterien-Pendant im AMDP-System (1–140: Psychisch 1–100 + Somatisch 101–140 + Kennzeichnung Verlauf / Anamnese) */
  var CRIT_TO_AMDP = {
    // 1. Stimmung, Affekt, Angst & Antrieb (19)
    f3_mood: { ids: [63, 67], kind: "exact" },
    f3_anhed: { ids: [60, 80], kind: "exact" },
    f3_energ: { ids: [62, 80, 81, 105], kind: "exact" },
    f3_add_cog: { ids: [10, 64, 71, 73, 74], kind: "exact" },
    f3_sev_imp: { ids: [100, 80], kind: "partial", note: "Alltagsfunktion + AMDP 100" },
    f3_chron_mild: { ids: [63, 67, 77], kind: "partial", note: "+ mehrjähriger Verlauf" },
    f4_mixad: { ids: [63, 65], kind: "exact" },
    f3_suic: { ids: [95, 96], kind: "exact" },
    f3_hypo: { ids: [66, 68, 72, 82, 88, 93, 103], kind: "exact" },
    f3_mania: { ids: [66, 68, 72, 22, 82, 88, 93, 97, 103], kind: "exact" },
    f3_mixed: { ids: [63, 66, 67, 68, 77, 82], kind: "exact" },
    f4_panic: { ids: [65, 69, 117, 118, 119, 120, 122, 129, 130, 134, 140], kind: "exact" },
    f4_gas: { ids: [20, 65, 69, 111, 117, 118, 119, 122, 134], kind: "exact" },
    f4_agora: { ids: [29, 118, 119], kind: "exact", note: "situativ: Plätze/ÖV/Reisen" },
    f4_socph: { ids: [29, 92, 122, 129, 134], kind: "exact", note: "situativ: soziale Bewertung" },
    f4_specph: { ids: [29], kind: "exact", note: "isoliertes Objekt/Situation" },
    f9_sep: { ids: [29, 65, 112, 114, 126], kind: "partial", note: "+ Kindheits-/Trennungskontext" },
    f2_neg: { ids: [61, 79, 80, 87, 92], kind: "exact" },
    f2_heb: { ids: [76, 85], kind: "exact" },

    // 2. Denken, Wahrnehmung & Realitätsbezug (17)
    f2_formal: { ids: [23, 24, 25, 26], kind: "exact" },
    f2_ich: { ids: [55, 56, 57], kind: "exact" },
    f4_obs: { ids: [20, 30, 31], kind: "exact" },
    f4_comp: { ids: [32], kind: "exact" },
    f2_ctrl: { ids: [34, 58], kind: "exact" },
    f2_delus: { ids: [35, 36, 37, 39, 40, 41, 45], kind: "exact" },
    f2_bizarre: { ids: [46], kind: "exact" },
    f3_dep_psy: { ids: [42, 43, 44], kind: "exact" },
    f2_folie: { ids: [36], kind: "partial", note: "+ geteilt mit Bezugsperson" },
    f2_styp: { ids: [27, 33, 47, 85], kind: "partial", note: "+ überdauernde Exzentrik" },
    f2_voices: { ids: [48], kind: "exact" },
    f2_hall: { ids: [49, 50, 51, 52], kind: "exact" },
    f2_poly: { ids: [33, 35, 38, 77], kind: "partial", note: "+ rascher stündlicher/täglicher Wechsel" },
    f2_saff: { ids: [36, 48, 63, 66], kind: "exact", note: "gleichzeitig ausgeprägt" },
    f4_dpdr: { ids: [53, 54], kind: "exact" },
    f4_diss_mem: { ids: [3, 12, 80], kind: "partial", note: "+ umschriebene Amnesie/Fugue" },
    f4_diss_id: { ids: [23, 12], kind: "partial", note: "+ getrennte Identitätszustände" },

    // 3. Bewusstsein, Kognition, Sprache & Entwicklung (18)
    x_delir_consc: { ids: [1, 2, 5, 6, 7, 59], kind: "exact" },
    f0_fluct: { ids: [90, 2, 101, 102, 105], kind: "partial", note: "+ Tagesfluktuation & Schlaf-Wach-Umkehr" },
    f0_mem: { ids: [9, 11, 12], kind: "exact" },
    f0_mci: { ids: [10, 11], kind: "partial", note: "+ Alltag intakt / Testbefund" },
    f0_adl: { ids: [12, 78, 100], kind: "exact" },
    f0_amnes: { ids: [11, 12, 13], kind: "exact" },
    f0_cort: { ids: [9, 12, 19], kind: "partial", note: "+ Sprache/Praxie/Schreiben" },
    f0_front: { ids: [61, 80, 93, 94], kind: "partial", note: "+ frühe soziale Enthemmung" },
    f9_adhd: { ids: [10, 83], kind: "partial", note: "+ seit Kindheit, ≥ 2 Lebensbereiche" },
    f7_iq: { ids: [9], kind: "partial", note: "+ Intelligenz- & Entwicklungsdiagnostik" },
    f8_lang: { ids: [], kind: "anamnese", note: "Sprachentwicklung / Logopädie (ausserhalb AMDP 1–140)" },
    f8_sch: { ids: [], kind: "anamnese", note: "Schulische Teilleistungsdiagnostik (ausserhalb AMDP 1–140)" },
    f8_mot: { ids: [], kind: "anamnese", note: "Motorische Entwicklungsdiagnostik (ausserhalb AMDP 1–140)" },
    f8_aut: { ids: [18, 61, 84, 92], kind: "partial", note: "+ Frühentwicklung & soziale Gegenseitigkeit" },
    f8_asp: { ids: [18, 92], kind: "partial", note: "+ Sonderinteressen, reguläre Sprachentwicklung" },
    f8_reg: { ids: [], kind: "anamnese", note: "Entwicklungsrückschritt / Pädiatrie (ausserhalb AMDP 1–140)" },
    f9_stut: { ids: [84], kind: "partial", note: "+ Redefluss / stereotype Bewegungen" },
    f9_mut: { ids: [87], kind: "exact", note: "situationsgebundenes Schweigen" },

    // 4. Körper, Schlaf, Essen, Motorik & Vegetativum (20)
    f3_sleep_app: { ids: [101, 102, 103, 104, 106, 107], kind: "exact" },
    f5_insom: { ids: [101, 102, 103, 104], kind: "exact" },
    f5_hyper: { ids: [105, 1], kind: "exact", note: "+ Tagesschläfrigkeit / Schlafanfälle" },
    f5_circ: { ids: [101, 102, 105, 89, 90], kind: "partial", note: "+ verschobener Schlaf-Wach-Rhythmus" },
    f5_para: { ids: [102], kind: "partial", note: "+ Schlafanamnese (Albträume/Schlafwandeln)" },
    f5_anor: { ids: [106, 125], kind: "partial", note: "+ Untergewicht & Körperschemastörung" },
    f5_bul: { ids: [107, 113], kind: "partial", note: "+ Essanfälle & Gegenmassnahmen" },
    f9_feed: { ids: [106, 113], kind: "partial", note: "+ Fütter-/Essanamnese im Kindesalter" },
    f9_elim: { ids: [124, 116], kind: "partial", note: "+ Ausscheidungsanamnese" },
    f3_som: { ids: [89, 91, 62, 104, 106, 109], kind: "exact" },
    f4_somat: { ids: [70, 112, 114, 115, 116, 118, 126, 127, 128, 140], kind: "exact" },
    f4_hypo: { ids: [28], kind: "exact" },
    f4_auton: { ids: [69, 111, 112, 114, 116, 117, 119, 120, 122, 124, 129, 134], kind: "exact" },
    f4_pain: { ids: [70, 126, 127, 128], kind: "partial", note: "+ anhaltender Schmerz ohne somatische Erklärung" },
    f4_neura: { ids: [62, 10, 105, 118, 126, 128], kind: "exact" },
    f5_f54: { ids: [], kind: "anamnese", note: "Somatische Grunderkrankung + psychische Einflussfaktoren" },
    f5_sex: { ids: [109], kind: "partial", note: "+ weitere sexuelle Funktionsstörungen" },
    f2_catat: { ids: [84, 87, 80, 83, 132, 135, 136], kind: "exact" },
    f4_diss_mot: { ids: [131, 87, 133, 138, 140], kind: "exact" },
    f9_tic: { ids: [84, 135], kind: "exact", note: "Tics / Parakinesen / Dyskinesien" },

    // 5. Persönlichkeit, Beziehungen, Verhalten & Impulse (20)
    f6_base: { ids: [], kind: "anamnese", note: "Biografischer Längsschnitt seit Jugend (AMDP = Querschnitt)" },
    f6_chg: { ids: [], kind: "anamnese", note: "Fremd-/Verlaufsanamnese im Erwachsenenalter" },
    f6_para: { ids: [27, 68], kind: "exact", note: "+ überdauerndes Muster" },
    f6_schiz: { ids: [61, 79, 92], kind: "partial", note: "+ biografischer Längsschnitt" },
    f6_avoi: { ids: [65, 71, 92], kind: "partial", note: "+ biografischer Längsschnitt" },
    f6_dep: { ids: [71], kind: "partial", note: "+ Bindungs-/Entscheidungsanamnese" },
    f9_att_inh: { ids: [27, 75, 92], kind: "partial", note: "+ frühkindliche Bindungsanamnese" },
    f9_att_dis: { ids: [93], kind: "partial", note: "+ frühkindliche Bindungsanamnese" },
    f6_imp: { ids: [68, 77, 78, 94], kind: "exact" },
    f6_bps: { ids: [60, 75, 77, 95, 96], kind: "exact" },
    f6_hist: { ids: [86, 77], kind: "exact" },
    f6_anan: { ids: [17, 18], kind: "partial", note: "+ Perfektionismus im Längsschnitt" },
    f6_narc: { ids: [72], kind: "partial", note: "+ Beziehungs-/Persönlichkeitsanamnese" },
    f6_diss: { ids: [94, 68], kind: "partial", note: "+ Sozial-/Normen-Anamnese" },
    f9_cd: { ids: [94], kind: "partial", note: "+ Verhaltensanamnese Kindheit/Jugend" },
    f9_odd: { ids: [68, 94], kind: "partial", note: "+ Verhaltensanamnese Kindheit/Jugend" },
    f6_ic: { ids: [69], kind: "partial", note: "+ Impulskontroll-Anamnese" },
    f6_fact: { ids: [86], kind: "partial", note: "+ Fremdanamnese / Aktenlage" },
    f6_para_sex: { ids: [], kind: "anamnese", note: "Sexual- und Verhaltensanamnese" },
    f6_gid: { ids: [], kind: "anamnese", note: "Identitäts- und Biografieanamnese" },

    // 6. Substanzen, Medikamente & Konsummuster (10)
    x_substance: { ids: [], kind: "anamnese", note: "Substanz-/Toxikologie-Anamnese (ausserhalb AMDP 1–140)" },
    f1_intox: { ids: [1, 2, 4, 66, 138, 139], kind: "partial", note: "+ akuter Substanzkonsum" },
    f1_withd: { ids: [65, 69, 83, 101, 102, 112, 113, 119, 122, 134], kind: "exact", note: "+ vegetativer Entzug nach Konsumpause" },
    f1_dt: { ids: [2, 5, 6, 50, 51, 83, 122, 134], kind: "exact", note: "+ Absetz-/Entzugskontext" },
    f1_harm: { ids: [], kind: "anamnese", note: "Dokumentierte Folgeschäden (Anamnese/Somatik)" },
    f1_crav: { ids: [], kind: "anamnese", note: "Suchtanamnese (Craving / Kontrollverlust)" },
    f1_tol: { ids: [], kind: "anamnese", note: "Suchtanamnese (Toleranz / Einengung)" },
    f1_psy: { ids: [40, 48, 50], kind: "partial", note: "+ enger zeitlicher Bezug zu Konsum" },
    f1_res: { ids: [14, 12], kind: "partial", note: "+ Konsumanamnese (Nachhall/Restzustand)" },
    f55_nondep: { ids: [], kind: "anamnese", note: "Medikamenten- & Mittelanamnese" },

    // 7. Auslöser, Belastungen & körperlich-organische Faktoren (8)
    f4_asr: { ids: [3, 59, 65, 69, 119, 122], kind: "partial", note: "+ unmittelbare Extrembelastung" },
    f4_ptsd: { ids: [14, 65, 69, 92, 101, 102], kind: "exact", note: "+ bedrohliches Ereignis (AMDP 14 = Flashbacks)" },
    f4_adj: { ids: [63, 65, 69], kind: "partial", note: "+ belastende Lebensveränderung" },
    c_puerp: { ids: [], kind: "anamnese", note: "Wochenbett-Anamnese (≤ 6 Wochen postpartal)" },
    x_organic: { ids: [], kind: "anamnese", note: "Somatische / neurologische Abklärung & Ausschluss" },
    f0_vasc: { ids: [78, 12, 138], kind: "partial", note: "+ vaskuläre Anamnese / Herdzeichen" },
    f0_neuro: { ids: [132, 133, 134, 135, 136, 137, 138, 139], kind: "partial", note: "+ neurologische / systemische Grunderkrankung" },
    f0_sht: { ids: [10, 62, 68, 105, 118, 126], kind: "partial", note: "+ Kopfverletzung / ZNS-Entzündung" },

    // 8. Zeitdauer, Beginn & Vorgeschichte (16)
    t_acute_days: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_few_days: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_1w: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_2w: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_lt1m: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_1m: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_3m: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_6m: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_1y: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    t_2y: { ids: [], kind: "anamnese", note: "Verlaufsanamnese · Zeitdauer" },
    o_early3: { ids: [], kind: "anamnese", note: "Biografische Anamnese · Erstbeginn" },
    o_child: { ids: [], kind: "anamnese", note: "Biografische Anamnese · Erstbeginn" },
    o_late65: { ids: [], kind: "anamnese", note: "Biografische Anamnese · Erstbeginn" },
    c_prev_aff: { ids: [], kind: "anamnese", note: "Vorgeschichte · frühere Phasen" },
    c_prev_man: { ids: [], kind: "anamnese", note: "Vorgeschichte · frühere Phasen" },
    c_prev_psy: { ids: [], kind: "anamnese", note: "Vorgeschichte · frühere Phasen" }
  };

  function formatAmdpBadge(critId) {
    var info = CRIT_TO_AMDP[critId];
    if (!info) return null;
    var items = (info.ids || [])
      .map(function (id) {
        return AMDP_BY_ID[id];
      })
      .filter(Boolean);
    var shortLabel = "";
    if (items.length > 0) {
      var shown = items.slice(0, 3).map(function (it) {
        return it.id + " " + it.name;
      });
      if (items.length > 3) shown.push("+" + (items.length - 3) + " weitere");
      shortLabel = "AMDP " + shown.join(" · ");
      if (info.note) shortLabel += " (" + info.note + ")";
    } else {
      shortLabel = info.note || "Anamnese / Verlauf";
    }
    var searchTokens = items
      .map(function (it) {
        return String(it.id) + " " + it.name + " " + (it.aliases || []).join(" ");
      })
      .join(" ")
      .toLowerCase();
    return {
      kind: info.kind,
      ids: info.ids || [],
      items: items,
      note: info.note || "",
      shortLabel: shortLabel,
      searchTokens: searchTokens
    };
  }

  /* Klinisch präzise Vorwärts-Übersetzung: AMDP-Befund (1–140) → Diagnose-Kriterien (Schritt 1) */
  function translateAmdpToCriteria(selectedIds) {
    var set = {};
    var ids = [];
    if (Array.isArray(selectedIds)) {
      for (var i = 0; i < selectedIds.length; i++) {
        var n = parseInt(selectedIds[i], 10);
        if (AMDP_BY_ID[n] && !set[n]) {
          set[n] = true;
          ids.push(n);
        }
      }
    } else if (selectedIds && typeof selectedIds === "object") {
      var keys = Object.keys(selectedIds);
      for (var k = 0; k < keys.length; k++) {
        var v = selectedIds[keys[k]];
        var idNum = parseInt(keys[k], 10);
        if (!AMDP_BY_ID[idNum]) continue;
        // Support both boolean true and AMDPdle { sev: 0|1|2|3 }
        var present = v === true || (v && typeof v === "object");
        if (present && !set[idNum]) {
          set[idNum] = true;
          ids.push(idNum);
        }
      }
    }
    ids.sort(function (a, b) {
      return a - b;
    });

    function has(id) {
      return !!set[id];
    }
    function presentOf(arr) {
      var out = [];
      for (var i = 0; i < arr.length; i++) {
        if (set[arr[i]]) out.push(arr[i]);
      }
      return out;
    }

    var criteria = {};
    var mappedMap = {}; // critId -> { critId, fromIds: [], rule: "direkt"|"cluster" }
    var consumedAmdp = {};

    function activate(critId, sourceIds, ruleType) {
      if (!sourceIds || !sourceIds.length) return;
      criteria[critId] = "yes";
      if (!mappedMap[critId]) {
        mappedMap[critId] = { critId: critId, fromIds: [], rule: ruleType || "direkt" };
      }
      for (var i = 0; i < sourceIds.length; i++) {
        if (mappedMap[critId].fromIds.indexOf(sourceIds[i]) === -1) {
          mappedMap[critId].fromIds.push(sourceIds[i]);
        }
        consumedAmdp[sourceIds[i]] = true;
      }
    }

    // 1. Bewusstsein & Orientierung
    var conscHits = presentOf([1, 2, 5, 6, 7, 8]);
    if (conscHits.length >= 1) {
      if (has(1) || has(2) || conscHits.length >= 2 || has(59)) {
        activate("x_delir_consc", presentOf([1, 2, 5, 6, 7, 8, 59]), "direkt");
      } else {
        activate("x_delir_consc", conscHits, "cluster");
      }
    }
    if (has(90)) {
      activate("f0_fluct", presentOf([90, 1, 2, 5, 6, 7, 101, 102]), conscHits.length >= 1 ? "direkt" : "cluster");
    }
    if (has(3) && !has(1) && !has(2)) {
      activate("f4_asr", [3], "cluster");
    }
    if (has(4)) {
      activate("f1_intox", [4], "cluster");
    }

    // 2. Gedächtnis, Merkfähigkeit, Auffassung & Konfabulationen
    var memHits = presentOf([11, 12]);
    if (memHits.length >= 1) {
      activate("f0_mem", presentOf([9, 11, 12]), "direkt");
    }
    if (has(13)) {
      activate("f0_amnes", presentOf([11, 12, 13]), "direkt");
      activate("f0_mem", presentOf([11, 12, 13]), "cluster");
    }
    if (has(14)) {
      activate("f4_ptsd", presentOf([14, 65, 69, 101, 102]), "direkt");
    }
    if (has(9) && !memHits.length && !has(1) && !has(2)) {
      activate("f0_mci", presentOf([9, 10]), "cluster");
    }

    // 3. Formales Denken
    var formalHits = presentOf([23, 24, 25, 26]);
    if (formalHits.length >= 1) {
      activate("f2_formal", formalHits, "direkt");
    }
    if (has(15) || has(16)) {
      activate("f3_energ", presentOf([15, 16, 62, 80, 81, 105]), "cluster");
    }
    if (has(17)) {
      if (memHits.length >= 1 || has(19)) {
        activate("f0_cort", presentOf([9, 12, 17, 19]), "cluster");
      } else {
        activate("f6_anan", presentOf([17, 18]), "cluster");
      }
    }
    if (has(18) && !has(17)) {
      if (has(63) || has(60)) {
        activate("f3_add_cog", [18], "cluster");
      } else {
        activate("f4_obs", presentOf([18, 20, 21, 30, 31]), "cluster");
      }
    }
    if (has(19)) {
      activate("f0_cort", presentOf([9, 12, 17, 19]), "cluster");
    }
    if (has(21) && !has(22) && !has(66) && !has(82)) {
      activate("f4_obs", presentOf([20, 21, 30, 31]), "cluster");
    }

    // 4. Befürchtungen & Zwänge
    var delusHits = presentOf([35, 36, 37, 38, 39, 40, 41, 44, 45]);
    if (has(27)) {
      var hasDelus = delusHits.length > 0 || has(34) || has(46);
      if (!hasDelus) activate("f6_para", presentOf([27, 68]), "cluster");
      else consumedAmdp[27] = true;
    }
    if (has(28)) {
      activate("f4_hypo", [28], "direkt");
    }
    if (has(29)) {
      activate("f4_specph", [29], "direkt");
      if (has(92) || (has(129) && has(122))) activate("f4_socph", presentOf([29, 92, 122, 129, 134]), "cluster");
    }
    var obsHits = presentOf([30, 31]);
    if (obsHits.length >= 1) {
      activate("f4_obs", obsHits, "direkt");
    }
    if (has(32)) {
      activate("f4_comp", [32], "direkt");
    }

    // 5. Wahn & Ich-Störungen
    var ctrlHits = presentOf([34, 58]);
    if (ctrlHits.length >= 1) {
      activate("f2_ctrl", ctrlHits, "direkt");
    }
    var ichHits = presentOf([55, 56, 57]);
    if (ichHits.length >= 1) {
      activate("f2_ich", ichHits, "direkt");
    }
    if (delusHits.length >= 1) {
      activate("f2_delus", delusHits, "direkt");
    }
    var depPsyHits = presentOf([42, 43]);
    if (depPsyHits.length >= 1) {
      activate("f3_dep_psy", depPsyHits, "direkt");
      if (!delusHits.length) activate("f2_delus", depPsyHits, "cluster");
    }
    if (has(46)) {
      activate("f2_bizarre", [46], "direkt");
    }
    if (has(33) && !delusHits.length && !ctrlHits.length) {
      activate("f2_styp", presentOf([33, 27, 47, 85]), "cluster");
    }

    // 6. Sinnestäuschungen & Entfremdung
    if (has(48)) {
      activate("f2_voices", [48], "direkt");
    }
    var hallHits = presentOf([49, 50, 51, 52]);
    if (hallHits.length >= 1) {
      activate("f2_hall", hallHits, "direkt");
    }
    if (has(47) && !has(48) && !hallHits.length) {
      if (conscHits.length >= 1) consumedAmdp[47] = true;
      else activate("f2_styp", presentOf([47, 33, 85]), "cluster");
    }
    var dpdrHits = presentOf([53, 54]);
    if (dpdrHits.length >= 1) {
      activate("f4_dpdr", dpdrHits, "direkt");
    }
    if (has(59) && !conscHits.length) {
      activate("f2_poly", [59], "cluster");
    }

    // 7. Affektivität — depressiver Pol (inkl. Somatik 104, 105, 106, 109)
    var depMoodHits = presentOf([63, 67]);
    if (depMoodHits.length >= 1) {
      activate("f3_mood", depMoodHits, "direkt");
    }
    if (has(60)) {
      activate("f3_anhed", [60], "direkt");
    }
    var energHits = presentOf([62, 80, 81]);
    var hasCoreDepMood = has(63) || has(60) || has(64) || has(71) || has(73);
    var hasDepContext = hasCoreDepMood || (presentOf([80, 81]).length > 0 && !has(105));
    if (has(80) || has(81) || (has(62) && hasCoreDepMood)) {
      activate("f3_energ", presentOf([62, 80, 81, 105]), "direkt");
    } else if (has(62) && !has(105) && !has(118) && !has(126) && !has(128)) {
      activate("f3_energ", [62], "direkt");
    } else if (has(105) && (has(63) || has(60))) {
      activate("f3_energ", [105], "cluster");
    }
    var isNeuraPattern =
      (has(105) || has(62)) &&
      !hasCoreDepMood &&
      !conscHits.length &&
      presentOf([10, 62, 105, 118, 126, 128]).length >= 3;
    var cogDepHits = presentOf([64, 71, 73, 74]);
    if (cogDepHits.length >= 1) {
      activate("f3_add_cog", presentOf([10, 64, 71, 73, 74]), "direkt");
    } else if (has(10)) {
      if (hasDepContext) {
        activate("f3_add_cog", [10], "cluster");
      } else if (isNeuraPattern) {
        consumedAmdp[10] = true;
      } else if (has(83) && !conscHits.length) {
        activate("f9_adhd", [10, 83], "cluster");
      } else if (memHits.length >= 1 || has(9)) {
        activate("f0_mci", presentOf([9, 10]), "cluster");
      } else if (!conscHits.length) {
        activate("f3_add_cog", [10], "cluster");
      }
    }
    var depSomCluster = presentOf([89, 91, 104, 106, 109]);
    if (has(89) || has(91) || (hasDepContext && (has(104) || depSomCluster.length >= 2))) {
      activate("f3_som", presentOf([89, 91, 62, 104, 106, 109]), "direkt");
    }

    // 8. Affektivität — manischer / hypomaner Pol & Mischzustände (inkl. 103 Schlafdauer)
    var maniaHits = presentOf([66, 72, 22, 82, 88, 93]);
    var severeMania =
      maniaHits.length >= 3 ||
      has(22) ||
      (has(45) && maniaHits.length >= 1) ||
      (has(97) && maniaHits.length >= 2);
    if (severeMania) {
      activate("f3_mania", presentOf([66, 68, 72, 22, 82, 88, 93, 97, 98, 99, 103]), "direkt");
    } else if (maniaHits.length >= 1) {
      activate("f3_hypo", presentOf([66, 68, 72, 82, 88, 93, 103]), "direkt");
    }
    if (has(63) && (has(66) || has(22) || has(82))) {
      activate("f3_mixed", presentOf([63, 66, 67, 68, 77, 22, 82]), "cluster");
    }

    // Gleichzeitig ausgeprägte Psychose + starker Stimmungspol
    var hasPsyCore = ichHits.length > 0 || has(48) || delusHits.length > 0 || ctrlHits.length > 0;
    var hasStrongMood = (has(63) && (has(60) || energHits.length > 0)) || severeMania;
    if (hasPsyCore && hasStrongMood) {
      activate("f2_saff", presentOf([36, 40, 48, 55, 56, 57, 63, 66, 82]), "cluster");
    }

    // 9. Angst, Panik, Vegetativum & Somatoforme Störungen (inkl. Somatik 111–130, 134, 140)
    var panicVegHits = presentOf([117, 118, 119, 120, 122, 129, 130, 134, 140]);
    if (has(65) && panicVegHits.length >= 2) {
      activate("f4_panic", presentOf([65, 69, 117, 118, 119, 120, 122, 129, 130, 134, 140]), "direkt");
    }
    if (has(65) && has(63) && !has(60) && !energHits.length && panicVegHits.length < 2) {
      activate("f4_mixad", [63, 65], "cluster");
    }
    if (
      (has(65) && (has(69) || has(20)) && panicVegHits.length < 3) ||
      (has(65) && !has(29) && !has(63) && panicVegHits.length < 2)
    ) {
      activate("f4_gas", presentOf([20, 65, 69, 111, 117, 118, 119, 122, 134]), "direkt");
    }
    if (has(20) && !has(65) && !has(30) && !has(31) && !has(63)) {
      activate("f4_obs", [20], "cluster");
    }

    // Vegetative & somatoforme Störungen (Somatik 110–130, 134, 140)
    var autonHits = presentOf([110, 111, 112, 113, 114, 116, 117, 118, 119, 120, 122, 124, 129, 130]);
    var withdVegHits = presentOf([112, 113, 119, 122, 134]);
    var isLikelyWithd =
      !has(65) &&
      withdVegHits.length >= 2 &&
      has(134) &&
      has(122) &&
      (has(83) || has(69) || has(101) || has(102) || has(112) || has(113));
    if (isLikelyWithd && !conscHits.length) {
      activate("f1_withd", presentOf([65, 69, 83, 101, 102, 112, 113, 119, 122, 134]), "cluster");
    } else if (conscHits.length >= 1 && (has(122) || has(134)) && has(50)) {
      activate("f1_dt", presentOf([2, 5, 6, 50, 51, 83, 122, 134]), "cluster");
    }

    var somatMultiHits = presentOf([112, 114, 115, 116, 118, 124, 126, 127, 128, 140]);
    var painHits = presentOf([126, 127]);
    if (isNeuraPattern) {
      activate("f4_neura", presentOf([62, 10, 105, 118, 126, 128]), "direkt");
    }
    if (somatMultiHits.length >= 3 && !has(65) && !conscHits.length && !isNeuraPattern) {
      activate("f4_somat", presentOf([70, 112, 114, 115, 116, 118, 124, 126, 127, 128, 140]), "direkt");
    } else if (has(70) && !has(63) && !painHits.length) {
      activate("f4_somat", [70], "cluster");
    }
    if (painHits.length >= 1 && somatMultiHits.length < 3 && !isNeuraPattern) {
      activate("f4_pain", presentOf([70, 126, 127]), painHits.length >= 2 || has(70) ? "direkt" : "cluster");
    }
    if (has(128) && !isNeuraPattern && somatMultiHits.length < 3) {
      if (hasCoreDepMood) activate("f3_energ", [128], "cluster");
      else activate("f4_neura", [128], "cluster");
    }

    var neuroAll = presentOf([132, 133, 134, 135, 136, 137, 138, 139]);
    var neuroNonTremor = presentOf([132, 133, 135, 136, 137, 138, 139]);

    if (autonHits.length >= 1 && !has(65) && !isLikelyWithd && !conscHits.length && !isNeuraPattern) {
      // Vermeide unnötige Übersteuerung von Bulimie (107+113) oder Somatisierungsstörung (3+ somatMultiHits)
      var onlyBulimiaVomit = autonHits.length === 1 && has(113) && has(107);
      var onlyHypersalivNeuro = autonHits.length === 1 && has(110) && neuroNonTremor.length >= 1;
      if (!onlyBulimiaVomit && !onlyHypersalivNeuro && somatMultiHits.length < 3) {
        activate(
          "f4_auton",
          presentOf([69, 110, 111, 112, 113, 114, 116, 117, 118, 119, 120, 122, 124, 129, 130, 134]),
          autonHits.length >= 2 ? "direkt" : "cluster"
        );
      }
    }
    if (has(69) && !has(65) && !isLikelyWithd && !autonHits.length && !hasDepContext) {
      activate("f4_gas", [69], "cluster");
    } else if (has(69) && hasDepContext && !has(65)) {
      consumedAmdp[69] = true;
    }

    // Weitere Einzel-Somatikitems (108, 115, 121, 123, 125, 140)
    if (has(108)) {
      if (conscHits.length >= 1 || has(4)) activate("f1_intox", [108], "cluster");
      else activate("f4_somat", [108], "cluster");
    }
    if (has(115) && somatMultiHits.length < 3) {
      if (hasDepContext) activate("f3_som", [115], "cluster");
      else activate("f4_somat", [115], "cluster");
    }
    if (has(121)) {
      if (neuroNonTremor.length >= 1) activate("f0_neuro", [121], "cluster");
      else activate("f4_somat", [121], "cluster");
    }
    if (has(123)) {
      activate("f0_neuro", [123], "cluster");
    }
    if (has(140) && !has(65) && !has(131) && somatMultiHits.length < 3) {
      activate("f4_somat", [140], "cluster");
    }

    // 10. Schlaf, Appetenz, Sexualität & Erschöpfung (Somatik 101–109, 113, 125)
    var insomHits = presentOf([101, 102, 103, 104]);
    var sleepAppHits = presentOf([101, 102, 103, 104, 106, 107]);
    if (hasDepContext && sleepAppHits.length >= 1) {
      activate("f3_sleep_app", sleepAppHits, "direkt");
    }
    if (insomHits.length >= 1 && !hasDepContext && !severeMania && maniaHits.length < 2 && !conscHits.length && !isLikelyWithd) {
      activate("f5_insom", insomHits, "direkt");
    }
    if (has(105) && !hasDepContext && !conscHits.length && !isNeuraPattern) {
      if (has(10) || has(62) || has(118) || has(126) || has(128)) {
        activate("f4_neura", presentOf([62, 10, 105, 118, 126, 128]), "direkt");
      } else if (!insomHits.length) {
        activate("f5_hyper", [105], "direkt");
      }
    }
    if (has(106) && has(125) && !hasDepContext) {
      activate("f5_anor", [106, 125], "cluster");
    } else {
      if (has(106) && !hasDepContext) {
        activate("f3_sleep_app", [106], "direkt");
      }
      if (has(125) && !has(106)) {
        activate("f4_somat", [125], "cluster");
      }
    }
    if (has(107) && has(113)) {
      activate("f5_bul", [107, 113], "cluster");
    } else if (has(107) && !hasDepContext) {
      activate("f5_bul", [107], "cluster");
    }
    if (has(109) && !hasDepContext) {
      activate("f5_sex", [109], "direkt");
    }

    // 11. Konversion, Katatonie, Negativsymptomatik, Neurologie & Motorik (inkl. 131–140)
    if (has(131)) {
      activate("f4_diss_mot", presentOf([131, 87, 133, 138, 140]), "direkt");
    }
    var negCoreHits = presentOf([61, 79, 92]);
    if (negCoreHits.length >= 1) {
      var isSocPhOnly = negCoreHits.length === 1 && has(92) && has(29);
      if (!isSocPhOnly) {
        activate("f2_neg", presentOf([61, 79, 80, 87, 92]), negCoreHits.length >= 2 || has(80) ? "direkt" : "cluster");
      }
    }
    var hebHits = presentOf([76, 85]);
    if (hebHits.length >= 1) {
      activate("f2_heb", hebHits, "direkt");
    }
    var catatNeuro = presentOf([132, 135, 136]);
    if (has(84)) {
      if (has(87) || has(80) || has(83) || hasPsyCore || catatNeuro.length > 0) {
        activate("f2_catat", presentOf([84, 87, 80, 83, 132, 135, 136]), "direkt");
      } else {
        activate("f9_tic", [84], "cluster");
      }
    } else if (has(87)) {
      if (has(80) || has(83) || has(132) || has(136) || hasPsyCore) {
        activate("f2_catat", presentOf([87, 80, 83, 132, 136]), "cluster");
      } else if (!has(131) && !negCoreHits.length) {
        activate("f9_mut", [87], "cluster");
      }
    }
    if (has(83) && !isLikelyWithd && !conscHits.length && !has(84) && !has(87) && !severeMania && !maniaHits.length) {
      if (has(10) && !has(63) && !has(65)) {
        activate("f9_adhd", [10, 83], "cluster");
      } else if (!has(65)) {
        activate("f4_gas", [83], "cluster");
      }
    }

    // Neurologische Herd-, EPS- & Intoxikationszeichen (132–139)
    var intoxNeuro = presentOf([138, 139]);
    var isIntoxNeuro = intoxNeuro.length >= 2 || (intoxNeuro.length >= 1 && (has(1) || has(2) || has(4)));
    if (isIntoxNeuro) {
      activate("f1_intox", presentOf([1, 2, 4, 66, 138, 139]), "cluster");
    }
    var isCatatNeuroActive = (has(84) || has(87)) && catatNeuro.length > 0;
    if (
      neuroNonTremor.length >= 1 &&
      !isIntoxNeuro &&
      !isCatatNeuroActive &&
      !(neuroNonTremor.length === 1 && has(133) && has(131))
    ) {
      activate("f0_neuro", presentOf([110, 121, 123, 132, 133, 134, 135, 136, 137, 138, 139]), neuroNonTremor.length >= 2 ? "direkt" : "cluster");
    } else if (has(134) && !has(65) && !isLikelyWithd && !conscHits.length && !autonHits.length) {
      activate("f0_neuro", [134], "cluster");
    }

    // 12. Persönlichkeit, Impulsivität, Suizidalität, Krankheitseinsicht & Alltag
    var suicHits = presentOf([95, 96]);
    if (suicHits.length >= 1) {
      activate("f3_suic", suicHits, "direkt");
    }
    var bpsHits = presentOf([60, 75, 77, 96]);
    var bpsActive = (has(77) && has(96)) || bpsHits.length >= 3 || (has(75) && has(77));
    if (bpsActive) {
      activate("f6_bps", presentOf([60, 75, 77, 95, 96]), "cluster");
    }
    if (has(75) && !bpsActive) {
      if (hasPsyCore) activate("f2_neg", [75], "cluster");
      else activate("f6_anan", [75], "cluster");
    }
    var impHits = presentOf([68, 77, 78, 94]);
    if (impHits.length >= 2 && !severeMania && !memHits.length) {
      activate("f6_imp", impHits, "cluster");
    } else {
      if (has(68) && !severeMania && !maniaHits.length && !has(27) && !has(63)) {
        activate("f3_hypo", [68], "cluster");
      } else if (has(68) && has(63) && !has(66) && !has(22) && !has(82)) {
        consumedAmdp[68] = true;
      }
      if (has(77) && !bpsActive && !has(86) && !(has(63) && (has(66) || has(22) || has(82)))) {
        if (memHits.length >= 1) activate("f0_adl", [77], "cluster");
        else activate("f6_imp", [77], "cluster");
      }
      if (has(78)) {
        if (memHits.length >= 1 || has(100)) activate("f0_adl", [78], "cluster");
        else activate("f6_imp", [78], "cluster");
      }
    }
    if (has(86)) {
      activate("f6_hist", presentOf([86, 77]), "direkt");
    }
    if (has(94) && impHits.length < 2 && !hasPsyCore && !severeMania) {
      activate("f6_diss", [94], "cluster");
    }
    if (has(100)) {
      if (memHits.length >= 1 || has(78)) {
        activate("f0_adl", presentOf([12, 78, 100]), "direkt");
      } else {
        activate("f3_sev_imp", presentOf([100, 80]), "direkt");
      }
    }
    var insightHits = presentOf([97, 98, 99]);
    if (insightHits.length >= 1 && !severeMania) {
      if (hasPsyCore) {
        for (var ii3 = 0; ii3 < insightHits.length; ii3++) consumedAmdp[insightHits[ii3]] = true;
      } else if (memHits.length >= 1 || conscHits.length >= 1) {
        activate("f0_adl", insightHits, "cluster");
      } else if (maniaHits.length >= 1) {
        activate("f3_mania", insightHits, "cluster");
      } else {
        activate("f2_delus", insightHits, "cluster");
      }
    }

    var mappedList = Object.keys(mappedMap).map(function (cid) {
      var entry = mappedMap[cid];
      return {
        critId: cid,
        rule: entry.rule,
        fromAmdp: entry.fromIds.map(function (id) {
          return AMDP_BY_ID[id];
        })
      };
    });

    var contextAmdp = ids
      .filter(function (id) {
        return !consumedAmdp[id];
      })
      .map(function (id) {
        return AMDP_BY_ID[id];
      });

    return {
      selectedIds: ids,
      criteria: criteria,
      mappedList: mappedList,
      contextAmdp: contextAmdp
    };
  }

  /* Parser für kopierte AMDP-Befundtexte (1–140, z.B. aus AMDPdle «📋 Befund kopieren» oder klinischen Berichten) */
  function parseAmdpText(text) {
    var raw = String(text || "");
    if (!raw.trim()) return [];
    var found = {};
    var lower = raw.toLowerCase();

    for (var i = 0; i < AMDP_SYMPTOMS.length; i++) {
      var sym = AMDP_SYMPTOMS[i];
      var nameLow = sym.name.toLowerCase();
      if (lower.indexOf(nameLow) !== -1) {
        found[sym.id] = true;
        continue;
      }
      var aliases = sym.aliases || [];
      for (var a = 0; a < aliases.length; a++) {
        var al = aliases[a].toLowerCase();
        if (al.length >= 5 && lower.indexOf(al) !== -1) {
          found[sym.id] = true;
          break;
        }
      }
    }

    var out = Object.keys(found).map(function (k) {
      return parseInt(k, 10);
    });
    out.sort(function (a, b) {
      return a - b;
    });
    return out;
  }

  /* Lese gespeicherte & aktive Befunde direkt aus AMDPdle (selbe Origin, localStorage) */
  function loadAmdpDleSources() {
    var sources = [];
    try {
      var rawDraft = localStorage.getItem("psychdle_hub_free_amdp_v1");
      if (rawDraft) {
        var d = JSON.parse(rawDraft);
        if (d && d.selected && Object.keys(d.selected).length > 0) {
          sources.push({
            id: "__draft__",
            isDraft: true,
            title: (d.title && d.title.trim()) || "Aktueller Entwurf aus AMDPdle",
            date: d.date || "",
            setting: d.setting || "",
            notes: d.notes || "",
            explNotes: d.explNotes || "",
            selected: d.selected,
            unauff: Array.isArray(d.unauff) ? d.unauff : []
          });
        }
      }
    } catch (e) {}

    try {
      var rawCases = localStorage.getItem("psychdle_hub_free_amdp_cases_v1");
      if (rawCases) {
        var arr = JSON.parse(rawCases);
        if (Array.isArray(arr)) {
          for (var i = 0; i < arr.length; i++) {
            var c = arr[i];
            if (!c || !c.selected) continue;
            sources.push({
              id: c.id || "case_" + i,
              isDraft: false,
              title: c.title || "Gespeicherter AMDP-Fall",
              date: c.date || "",
              setting: c.setting || "",
              notes: c.notes || "",
              explNotes: c.explNotes || "",
              selected: c.selected,
              unauff: Array.isArray(c.unauff) ? c.unauff : [],
              updatedAt: c.updatedAt || ""
            });
          }
        }
      }
    } catch (e) {}

    return sources;
  }

  /* =====================================================================
   * KLINISCHE SYNONYME & VERWANDTE BEGRIFFE (AMDP 1–140 & SCREENING-BAUM)
   * Ermöglicht Synonym-Treffer im Live-Diagnose-Ranking mit klarem Hinweis,
   * wenn der Wortlaut zwischen AMDP/Befund und ICD-10-Kriterium abweicht
   * (z.B. «Konzentrationsstörungen» ≈ «Aufmerksamkeitsstörung» bei ADHS,
   *  «Motorisch unruhig» ≈ «Überaktivität / Hyperaktivität» bei ADHS).
   * ===================================================================== */
  var AMDP_SYNONYMS = {
    // 1. Bewusstsein (1–4)
    1: [
      { critId: "f5_hyper", term: "Tagesschläfrigkeit / Somnolenz" },
      { critId: "f1_intox", term: "Sedierung / Bewusstseinsdämpfung im Rausch" },
      { critId: "f0_fluct", term: "Vigilanzminderung / Bewusstseinsschwankung" }
    ],
    2: [
      { critId: "f1_intox", term: "Verwirrtheit / Bewusstseinstrübung im Rausch" },
      { critId: "f1_dt", term: "Entzugsdelir mit Bewusstseinstrübung" },
      { critId: "f4_asr", term: "Akute Betäubung / Desorientierung nach Belastung" }
    ],
    3: [
      { critId: "f4_diss_mem", term: "Dissoziative Einengung / Fugue / Stupor" },
      { critId: "f4_ptsd", term: "Dissoziative Einengung nach Trauma" },
      { critId: "x_delir_consc", term: "Qualitative Bewusstseinsveränderung" }
    ],
    4: [
      { critId: "f4_dpdr", term: "Verändertes Wirklichkeits- / Wahrnehmungserleben" },
      { critId: "f2_styp", term: "Ungewöhnliche Wahrnehmungserlebnisse" },
      { critId: "f3_mania", term: "Intensiviertes / übersteigertes Erleben" }
    ],

    // 2. Orientierung (5–8)
    5: [
      { critId: "f0_mem", term: "Zeitliche Desorientierung bei kognitivem Abbau" },
      { critId: "f0_amnes", term: "Zeitliche Orientierungsstörung (amnestisch)" },
      { critId: "f1_dt", term: "Desorientiertheit im Entzugsdelir" }
    ],
    6: [
      { critId: "f0_mem", term: "Örtliche Desorientierung bei Demenz" },
      { critId: "f0_amnes", term: "Örtliche Orientierungsstörung (amnestisch)" },
      { critId: "f1_dt", term: "Desorientiertheit im Entzugsdelir" }
    ],
    7: [
      { critId: "f0_mem", term: "Situative Desorientierung bei Demenz" },
      { critId: "f1_dt", term: "Verwirrtheit im Entzugsdelir" },
      { critId: "f4_asr", term: "Situative Betäubung nach Extrembelastung" }
    ],
    8: [
      { critId: "f0_mem", term: "Verlust biografischer Grunddaten bei Demenz" },
      { critId: "f4_diss_mem", term: "Dissoziative Amnesie / Identitätsverlust (Fugue)" },
      { critId: "f4_diss_id", term: "Dissoziative Identitätsunsicherheit" }
    ],

    // 3. Aufmerksamkeit & Gedächtnis (9–14)
    9: [
      { critId: "f0_mem", term: "Kognitive Informationsverarbeitungsstörung" },
      { critId: "f0_mci", term: "Leichte kognitive Beeinträchtigung" },
      { critId: "f0_cort", term: "Erschwertes Sprach- / Sinnverständnis" },
      { critId: "f7_iq", term: "Verminderte geistige Auffassungsgabe" },
      { critId: "f9_adhd", term: "Aufnahme- / Aufmerksamkeitsdefizit" },
      { critId: "f2_formal", term: "Konkretismus / formale Denkauffälligkeit" }
    ],
    10: [
      { critId: "f9_adhd", term: "Aufmerksamkeitsstörung / Ablenkbarkeit (ADHS)" },
      { critId: "f3_add_cog", term: "Verminderte Konzentration / Aufmerksamkeit (Depression)" },
      { critId: "f0_mci", term: "Leichte Konzentrations- / kognitive Schwäche" },
      { critId: "f0_mem", term: "Kognitive Einbussen / Nachlassen der Aufmerksamkeit" },
      { critId: "f4_neura", term: "Geistige Ermüdbarkeit / Konzentrationsschwäche" },
      { critId: "f4_gas", term: "Konzentrationsprobleme bei Anspannung & Sorgen" },
      { critId: "f4_ptsd", term: "Konzentrationsstörung im Hyperarousal" },
      { critId: "f0_sht", term: "Postkommotionelle Konzentrationsschwäche" },
      { critId: "f9_stut", term: "Isolierte Aufmerksamkeitsstörung ohne Hyperaktivität" }
    ],
    11: [
      { critId: "f0_mci", term: "Leichte Merkfähigkeits- / Gedächtnisschwäche" },
      { critId: "f0_amnes", term: "Merkfähigkeitsstörung (Neugedächtnis)" },
      { critId: "f3_add_cog", term: "Konzentrations- / Merkprobleme (depressive Pseudodemenz)" },
      { critId: "f9_adhd", term: "Vergesslichkeit im Alltag / Arbeitsgedächtnis" }
    ],
    12: [
      { critId: "f0_amnes", term: "Amnestisches Syndrom / Gedächtnislücken" },
      { critId: "f0_adl", term: "Alltagsrelevante Gedächtniseinbussen" },
      { critId: "f4_diss_mem", term: "Psychogene / dissoziative Amnesie (Erinnerungslücke)" },
      { critId: "f1_res", term: "Substanzbedingter kognitiver Restzustand" }
    ],
    13: [
      { critId: "f0_mem", term: "Gedächtniseinbussen mit Erinnerungslücken" }
    ],
    14: [
      { critId: "f1_res", term: "Nachhallzustände / Flashbacks nach Substanzkonsum" },
      { critId: "f4_dpdr", term: "Déjà-vu / Entfremdungserleben" }
    ],

    // 4. Formales Denken (15–26)
    15: [
      { critId: "f3_som", term: "Psychomotorische Hemmung (somatisches Syndrom)" },
      { critId: "f2_neg", term: "Denk- / Sprachverarmung (Negativsymptomatik)" },
      { critId: "f0_mem", term: "Kognitive Verlangsamung" }
    ],
    16: [
      { critId: "f3_som", term: "Beobachtbare psychomotorische Verlangsamung" },
      { critId: "f2_neg", term: "Verlangsamte / verarmte Sprache" },
      { critId: "f0_mem", term: "Verlangsamte Informationsverarbeitung" }
    ],
    17: [
      { critId: "f6_anan", term: "Detailfixierung / Pedanterie" },
      { critId: "f0_cort", term: "Organische Umständlichkeit" },
      { critId: "f0_mem", term: "Kognitive Weitschweifigkeit" },
      { critId: "f2_styp", term: "Umständliche / verschrobene Sprache" }
    ],
    18: [
      { critId: "f3_add_cog", term: "Depressive gedankliche Einengung" },
      { critId: "f4_obs", term: "Gedankliches Haften / Kreisen" },
      { critId: "f6_anan", term: "Kognitive Starrheit / Rigidität" },
      { critId: "f8_aut", term: "Eingeschränkte, repetitive Interessen" },
      { critId: "f8_asp", term: "Enge Sonderinteressen" }
    ],
    19: [
      { critId: "f0_mem", term: "Kognitives Haftenbleiben bei Demenz" },
      { critId: "f2_formal", term: "Formale Denkstörung (Perseveration)" },
      { critId: "f8_aut", term: "Stereotype Wiederholungen" }
    ],
    20: [
      { critId: "f4_gas", term: "Anhaltendes Sich-Sorgen / Gedankenkreisen" },
      { critId: "f4_obs", term: "Quälendes Zwangsgrübeln" },
      { critId: "f3_add_cog", term: "Depressives Grübeln / Pessimismus" },
      { critId: "f5_insom", term: "Nächtliches Grübeln / Schlafbesorgnis" }
    ],
    21: [
      { critId: "f4_obs", term: "Aufdringliche, unbeherrschbare Gedanken" },
      { critId: "f3_mania", term: "Gedankenrasen / Ideenflucht (Manie)" },
      { critId: "f3_hypo", term: "Beschleunigter Gedankenfluss (Hypomanie)" },
      { critId: "f9_adhd", term: "Inneres Gedankenrasen / leichte Ablenkbarkeit" },
      { critId: "f4_gas", term: "Unkontrollierbare Gedankenflut / Sorgen" }
    ],
    22: [
      { critId: "f3_hypo", term: "Gesteigerter Ideenfluss / Rededrang" },
      { critId: "f2_formal", term: "Gelockerte Assoziationen / sprunghaftes Denken" },
      { critId: "f9_adhd", term: "Sprunghafte Aufmerksamkeit / rascher Themenwechsel" }
    ],
    23: [
      { critId: "f4_diss_id", term: "Vorbeireden (Ganser-Syndrom / Dissoziation)" }
    ],
    24: [
      { critId: "f2_ich", term: "Gedankenabreissen (nahe Gedankenentzug)" },
      { critId: "f4_diss_mem", term: "Plötzliche Denk- / Reaktionsblockierung" }
    ],
    25: [
      { critId: "x_delir_consc", term: "Zerfahrene / verwirrte Sprache im Delir" }
    ],
    26: [
      { critId: "f2_styp", term: "Eigenartige / metaphorische Sprache" }
    ],

    // 5. Befürchtungen & Zwänge (27–32)
    27: [
      { critId: "f6_para", term: "Durchgängiges Misstrauen / Argwohn" },
      { critId: "f2_styp", term: "Misstrauen & argwöhnische Ideen" },
      { critId: "f2_delus", term: "Argwohn / Vorstufe Verfolgungsideen" },
      { critId: "f9_att_inh", term: "Überwachsames, misstrauisches Kontaktverhalten" }
    ],
    28: [
      { critId: "f4_somat", term: "Anhaltende Krankheitsängste bei Körperbeschwerden" },
      { critId: "f4_gas", term: "Sorgen um die eigene Gesundheit" },
      { critId: "f3_dep_psy", term: "Übergang zu hypochondrischem Wahn" }
    ],
    29: [
      { critId: "f4_agora", term: "Situationsangst & Vermeidung (Plätze / ÖV / Reisen)" },
      { critId: "f4_socph", term: "Angst & Vermeidung in sozialen Situationen" },
      { critId: "f4_specph", term: "Objekt- / situationsgebundene Phobie" },
      { critId: "f9_sep", term: "Starke Trennungsangst im Kindesalter" }
    ],
    30: [
      { critId: "f6_anan", term: "Zwanghafte Grübelneigung / Perfektionismus" },
      { critId: "f4_gas", term: "Anhaltende quälende Sorgen" }
    ],
    31: [
      { critId: "f6_ic", term: "Aufdringliche Handlungsimpulse" },
      { critId: "f9_tic", term: "Vorgefühl / dranghafte Impulse (Tourette)" }
    ],
    32: [
      { critId: "f9_tic", term: "Komplexe Tics / zwanghafte Rituale (Tourette)" },
      { critId: "f6_anan", term: "Starre Ordnungs- / Kontrollrituale" }
    ],

    // 6. Wahn (33–46)
    33: [
      { critId: "f2_poly", term: "Hochdynamische, beginnende akute Psychose" },
      { critId: "f2_delus", term: "Vorfeld realitätsferner Überzeugungen" }
    ],
    34: [
      { critId: "f2_delus", term: "Wahnhafte Bedeutungszuschreibung" }
    ],
    35: [
      { critId: "f2_poly", term: "Akut einschiessende Wahneinfälle" },
      { critId: "f1_psy", term: "Substanzinduzierte Wahnphänomene" }
    ],
    36: [
      { critId: "f2_folie", term: "Geteilte Wahngedanken (induzierte Störung)" },
      { critId: "f1_psy", term: "Substanzinduzierte Wahngedanken" }
    ],
    37: [
      { critId: "f2_folie", term: "Systematisierter geteilter Wahn" }
    ],
    38: [
      { critId: "f2_poly", term: "Stark affektiv getönte Wahndynamik" }
    ],
    39: [
      { critId: "f2_styp", term: "Beziehungsideen (ohne vollen Wahn)" },
      { critId: "f1_psy", term: "Substanzinduziertes Beziehungserleben" }
    ],
    40: [
      { critId: "f1_psy", term: "Substanzinduzierter Verfolgungswahn" },
      { critId: "f6_para", term: "Abgrenzung paranoid-misstrauische Persönlichkeit" }
    ],
    41: [
      { critId: "f1_psy", term: "Substanzinduzierter Eifersuchtswahn (z.B. Alkohol)" }
    ],
    42: [
      { critId: "f3_add_cog", term: "Schwere Schuldüberzeugungen (depressives Spektrum)" }
    ],
    43: [
      { critId: "f3_add_cog", term: "Schwere Verarmungsüberzeugungen (depressives Spektrum)" }
    ],
    44: [
      { critId: "f3_dep_psy", term: "Hypochondrischer / nihilistischer Wahn bei Depression" },
      { critId: "f4_hypo", term: "Abgrenzung nicht-wahnhafte Hypochondrie" }
    ],
    45: [
      { critId: "f3_mania", term: "Grössenwahn / Grössenideen bei Manie" },
      { critId: "f6_narc", term: "Abgrenzung grandioses Selbstbild" }
    ],
    46: [
      { critId: "f2_delus", term: "Unkorrigierbare Wahninhalte" }
    ],

    // 7. Sinnestäuschungen (47–52)
    47: [
      { critId: "x_delir_consc", term: "Illusionäre Verkennungen im Delir" },
      { critId: "f2_hall", term: "Wahrnehmungstäuschungen / Halluzinationen" },
      { critId: "f1_intox", term: "Wahrnehmungsveränderung im Rausch" }
    ],
    48: [
      { critId: "f2_hall", term: "Akustische Sinnestäuschungen" },
      { critId: "f1_psy", term: "Substanzinduziertes Stimmenhören" },
      { critId: "f3_dep_psy", term: "Stimmen bei psychotischer Depression" }
    ],
    49: [
      { critId: "f2_voices", term: "Akustische Halluzinationen (Geräusche / Stimmen)" },
      { critId: "f1_psy", term: "Substanzinduzierte akustische Täuschungen" }
    ],
    50: [
      { critId: "f1_dt", term: "Optische Halluzinationen im Entzugsdelir" },
      { critId: "f1_psy", term: "Substanzinduzierte optische Halluzinationen" },
      { critId: "x_delir_consc", term: "Optische Trugwahrnehmungen im Delir" }
    ],
    51: [
      { critId: "f1_dt", term: "Taktile Halluzinationen im Entzugsdelir" },
      { critId: "f1_psy", term: "Substanzinduzierte Körperhalluzinationen" },
      { critId: "f4_somat", term: "Abgrenzung somatoforme Körpermissempfindungen" }
    ],
    52: [
      { critId: "f1_psy", term: "Substanzinduzierte Geruchs-/Geschmackshalluzinationen" },
      { critId: "f3_dep_psy", term: "Geruchshalluzinationen bei schwerer Depression" }
    ],

    // 8. Ich-Störungen (53–58)
    53: [
      { critId: "f4_panic", term: "Derealisation als Symptom einer Panikattacke" },
      { critId: "f4_ptsd", term: "Dissoziatives Entfremdungserleben nach Trauma" },
      { critId: "f2_styp", term: "Ungewöhnliches Entfremdungserleben" }
    ],
    54: [
      { critId: "f4_panic", term: "Depersonalisation als Symptom einer Panikattacke" },
      { critId: "f4_ptsd", term: "Dissoziation / Entfremdung bei PTBS" },
      { critId: "f4_diss_mem", term: "Dissoziatives Erleben" }
    ],
    55: [
      { critId: "f2_ctrl", term: "Ich-Grenzenstörung / Beeinflussungserleben" }
    ],
    56: [
      { critId: "f2_ctrl", term: "Fremdeingriff in eigene Gedanken" }
    ],
    57: [
      { critId: "f2_ctrl", term: "Gemachte / von aussen eingegebene Gedanken" }
    ],
    58: [
      { critId: "f2_ich", term: "Ich-Störung / Fremdbeeinflussung" }
    ],

    // 9. Affektivität (59–79)
    59: [
      { critId: "x_delir_consc", term: "Verwirrtheit / fehlende situative Einordnung" },
      { critId: "f4_asr", term: "Akute Betäubung / Überforderung nach Belastung" }
    ],
    60: [
      { critId: "f3_mood", term: "Depressiver Gefühlsverlust / Niedergeschlagenheit" },
      { critId: "f6_bps", term: "Chronisches Gefühl innerer Leere (Borderline)" },
      { critId: "f4_ptsd", term: "Emotionales Taubheitsgefühl (Numbing bei PTBS)" },
      { critId: "f2_neg", term: "Verflachtes / verarmtes Gefühlserleben" }
    ],
    61: [
      { critId: "f6_schiz", term: "Emotionale Kühle / verflachte Affektivität" },
      { critId: "f8_aut", term: "Verminderter mimisch-affektiver Ausdruck" },
      { critId: "f0_front", term: "Emotionale Abstumpfung (frontotemporal)" },
      { critId: "f3_anhed", term: "Eingeschränkte emotionale Schwingungsfähigkeit" }
    ],
    62: [
      { critId: "f3_energ", term: "Kraftlosigkeit / verminderter Antrieb" },
      { critId: "f3_som", term: "Körperlich-vitale Herabsetzung (somatisch)" },
      { critId: "f4_neura", term: "Mattigkeit / körperlich-geistige Erschöpfbarkeit" },
      { critId: "f0_sht", term: "Postkommotionelle Erschöpfung" }
    ],
    63: [
      { critId: "f3_chron_mild", term: "Chronisch gedrückte Verstimmung (Dysthymia)" },
      { critId: "f4_adj", term: "Depressive Reaktion auf Belastung (Anpassungsstörung)" },
      { critId: "f4_mixad", term: "Niedergeschlagenheit & Ängstlichkeit gemischt" }
    ],
    64: [
      { critId: "f3_mood", term: "Verzweifelte / gedrückte Grundstimmung" },
      { critId: "f3_suic", term: "Lebensüberdruss / Suizidalitätsrisiko" },
      { critId: "f4_adj", term: "Verzweiflung bei belastender Lebensveränderung" }
    ],
    65: [
      { critId: "f4_panic", term: "Akute Angstanfälle / Panik" },
      { critId: "f4_gas", term: "Anhaltende Ängstlichkeit & Sorgen" },
      { critId: "f4_agora", term: "Situationsangst auf öffentlichen Plätzen / Reisen" },
      { critId: "f4_socph", term: "Soziale Angst / Bewertungsangst" },
      { critId: "f4_specph", term: "Gerichtete Furcht / Phobie" },
      { critId: "f4_mixad", term: "Ängstlichkeit & Niedergeschlagenheit gemischt" },
      { critId: "f4_adj", term: "Ängstliche Anpassungsreaktion" },
      { critId: "f4_asr", term: "Akute Angst / Schock nach Extrembelastung" },
      { critId: "f4_ptsd", term: "Ängstliche Übererregbarkeit nach Trauma" },
      { critId: "f6_avoi", term: "Ängstliche Grundhaltung / Angst vor Ablehnung" },
      { critId: "f9_sep", term: "Trennungsangst im Kindesalter" }
    ],
    66: [
      { critId: "f3_mania", term: "Ausgeprägte Hochstimmung (Manie)" },
      { critId: "f3_hypo", term: "Gehobene Stimmung (Hypomanie)" },
      { critId: "f1_intox", term: "Rauscheuphorie bei Substanzkonsum" },
      { critId: "f3_mixed", term: "Gehobener Pol im Mischzustand" }
    ],
    67: [
      { critId: "f3_chron_mild", term: "Anhaltende missmutige Verstimmung (Dysthymia)" },
      { critId: "f3_hypo", term: "Gereizt-dysphorische Hypomanie" },
      { critId: "f3_mixed", term: "Dysphorischer Mischzustand" },
      { critId: "f6_imp", term: "Launenhaft-reizbare Stimmung" },
      { critId: "f4_adj", term: "Missmutige Belastungsreaktion" }
    ],
    68: [
      { critId: "f3_mood", term: "Gereizte / dysphorische Verstimmung (Depression)" },
      { critId: "f3_hypo", term: "Gereizte Grundstimmung (Hypomanie)" },
      { critId: "f3_mania", term: "Gereizt-erregbare Manie" },
      { critId: "f4_gas", term: "Reizbarkeit bei ständiger Anspannung" },
      { critId: "f4_ptsd", term: "Reizbarkeit / Wutausbrüche (PTBS-Hyperarousal)" },
      { critId: "f4_neura", term: "Reizbarkeit bei Erschöpfung (Neurasthenie)" },
      { critId: "f6_imp", term: "Niedrige Frustrationsschwelle / Wutausbrüche" },
      { critId: "f6_para", term: "Streitsucht / feindselige Gereiztheit" },
      { critId: "f9_odd", term: "Rasche Gereiztheit / aufsässiges Verhalten" },
      { critId: "f9_adhd", term: "Affektive Reizbarkeit / Impulsivität (ADHS)" },
      { critId: "f0_sht", term: "Organische Reizbarkeit nach Kopfverletzung" }
    ],
    69: [
      { critId: "f9_adhd", term: "Innere Getriebenheit / Unruhe (ADHS, v.a. Erwachsene)" },
      { critId: "f4_gas", term: "Nervosität / Anspannung / Nicht-entspannen-Können" },
      { critId: "f4_panic", term: "Ängstliche Erregung / Panikanspannung" },
      { critId: "f4_ptsd", term: "Übererregbarkeit / Hyperarousal" },
      { critId: "f4_adj", term: "Innere Anspannung bei Lebensbelastung" },
      { critId: "f1_withd", term: "Entzugsunruhe nach Absetzen" },
      { critId: "f3_som", term: "Agitierte Unruhe bei Depression" },
      { critId: "f6_ic", term: "Innere Anspannung vor Impulshandlungen" }
    ],
    70: [
      { critId: "f4_pain", term: "Anhaltendes Klagen über quälende Schmerzen" },
      { critId: "f3_mood", term: "Jammerig-gedrückte Stimmung" },
      { critId: "f4_hypo", term: "Klagen über befürchtete Krankheiten" }
    ],
    71: [
      { critId: "f6_avoi", term: "Minderwertigkeitsgefühl / Selbstunsicherheit" },
      { critId: "f6_dep", term: "Gefühl eigener Hilflosigkeit / Unzulänglichkeit" },
      { critId: "f4_socph", term: "Angst vor Versagen oder Kritik" }
    ],
    72: [
      { critId: "f3_mania", term: "Grössenideen / Selbstüberschätzung (Manie)" },
      { critId: "f6_narc", term: "Überhöhtes Selbstbild / Grandiosität" }
    ],
    73: [
      { critId: "f3_mood", term: "Depressive Selbstvorwürfe" },
      { critId: "f3_dep_psy", term: "Abgrenzung Schuldgefühl vs. Schuldwahn" }
    ],
    74: [
      { critId: "f3_mood", term: "Depressive Zukunfts-/Verarmungsangst" },
      { critId: "f3_dep_psy", term: "Abgrenzung Verarmungsgefühl vs. Verarmungswahn" }
    ],
    75: [
      { critId: "f6_anan", term: "Übermässige Entscheidungszweifel" },
      { critId: "f6_bps", term: "Widersprüchliches Erleben von Selbst & Beziehungen" },
      { critId: "f2_neg", term: "Affektive Ambivalenz (schizophrenes Spektrum)" },
      { critId: "f9_att_inh", term: "Ambivalentes Kontaktverhalten im Kindesalter" }
    ],
    76: [
      { critId: "f2_styp", term: "Unangemessener / verschrobener Affekt" }
    ],
    77: [
      { critId: "f6_bps", term: "Affektive Instabilität (Borderline)" },
      { critId: "f6_imp", term: "Launenhafte, rasch wechselnde Stimmung" },
      { critId: "f3_chron_mild", term: "Wiederkehrende Stimmungsschwankungen (Zyklothymia)" },
      { critId: "f3_mixed", term: "Rascher Stimmungswechsel im Mischzustand" },
      { critId: "f6_hist", term: "Oberflächliche, rasch wechselnde Affekte" },
      { critId: "f2_poly", term: "Stark schwankende Affekte (polymorphe Psychose)" },
      { critId: "f0_adl", term: "Organische Affektlabilität" }
    ],
    78: [
      { critId: "f0_adl", term: "Organische Affektinkontinenz (Demenz)" },
      { critId: "f0_vasc", term: "Affektinkontinenz nach Gefässereignis (vaskulär)" },
      { critId: "f6_imp", term: "Unkontrollierte emotionale Ausbrüche" },
      { critId: "f0_front", term: "Enthemmte Affektausbrüche (frontotemporal)" }
    ],
    79: [
      { critId: "f6_schiz", term: "Emotionale Kühle / fehlende Schwingungsfähigkeit" },
      { critId: "f3_mood", term: "Mangelnde affektive Aufhellbarkeit" }
    ],

    // 10. Antrieb & Psychomotorik (80–88)
    80: [
      { critId: "f3_anhed", term: "Interessen- und Initiativverlust" },
      { critId: "f2_neg", term: "Avolition / Antriebsverlust (Negativsymptomatik)" },
      { critId: "f4_neura", term: "Erschöpfung / mangelnde Kraft" },
      { critId: "f0_front", term: "Apathie / Antriebsverlust (frontotemporal)" },
      { critId: "f3_som", term: "Psychomotorische Hemmung" },
      { critId: "f2_catat", term: "Katatone Bewegungsarmut / Stupor" }
    ],
    81: [
      { critId: "f3_som", term: "Psychomotorische Hemmung (somatisches Syndrom)" },
      { critId: "f4_neura", term: "Rasche Erschöpfbarkeit bei Anstrengung" },
      { critId: "f2_neg", term: "Verlangsamter / gebremster Antrieb" }
    ],
    82: [
      { critId: "f9_adhd", term: "Motorische Überaktivität / Hyperaktivität (ADHS)" },
      { critId: "f3_mania", term: "Gesteigerter Tatendrang / Aktivität (Manie)" },
      { critId: "f3_hypo", term: "Erhöhte Energie / Aktivität (Hypomanie)" },
      { critId: "f3_mixed", term: "Antriebssteigerung im Mischzustand" }
    ],
    83: [
      { critId: "f9_adhd", term: "Überaktivität / Hyperaktivität / ständiges Zappeln (ADHS)" },
      { critId: "f4_gas", term: "Unruhe / Nervosität / Nicht-stillsitzen-Können" },
      { critId: "f3_mania", term: "Psychomotorische Unruhe / Rastlosigkeit (Manie)" },
      { critId: "f3_hypo", term: "Körperliche Unruhe / gesteigerte Aktivität" },
      { critId: "f1_withd", term: "Motorische Entzugsunruhe / Agitation" },
      { critId: "f1_dt", term: "Psychomotorische Unruhe im Entzugsdelir" },
      { critId: "f2_catat", term: "Katatone motorische Erregung" },
      { critId: "f3_som", term: "Agitierte Unruhe (somatisches Depressionssyndrom)" },
      { critId: "f4_ptsd", term: "Motorische Übererregbarkeit (Hyperarousal)" },
      { critId: "f0_fluct", term: "Psychomotorische Unruhe im Delir" }
    ],
    84: [
      { critId: "f9_tic", term: "Motorische Zuckungen / Tics" },
      { critId: "f2_catat", term: "Katatone Stereotypien / Manierismen / Echopraxie" },
      { critId: "f8_aut", term: "Repetitive motorische Stereotypien (Autismus)" },
      { critId: "f9_stut", term: "Stereotype Bewegungsstörung" }
    ],
    85: [
      { critId: "f2_styp", term: "Exzentrisches / verschrobenes Verhalten" },
      { critId: "f2_catat", term: "Katatone Manierismen / Haltungsstereotypien" }
    ],
    86: [
      { critId: "f6_fact", term: "Dramatisch überzeichnete Symptomdarstellung" }
    ],
    87: [
      { critId: "f9_mut", term: "Situationsgebundenes Schweigen (elektiver Mutismus)" },
      { critId: "f2_catat", term: "Katatoner Mutismus / Stupor" },
      { critId: "f4_diss_mot", term: "Dissoziativer Stimmverlust (Aphonie)" },
      { critId: "f4_diss_mem", term: "Dissoziativer Stupor / Erstarrung" },
      { critId: "f2_neg", term: "Ausgeprägte Sprachverarmung (Alogie)" }
    ],
    88: [
      { critId: "f3_mania", term: "Massiver Rededrang (Manie)" },
      { critId: "f9_adhd", term: "Übermässiges Reden / Hineinplatzen (ADHS)" }
    ],

    // 11. Circadian (89–91)
    89: [
      { critId: "f3_mood", term: "Morgentief bei depressiver Episode" },
      { critId: "f5_circ", term: "Tageszeitliche Rhythmusauffälligkeit" }
    ],
    90: [
      { critId: "f5_circ", term: "Verschobener / umgekehrter Schlaf-Wach-Rhythmus" },
      { critId: "x_delir_consc", term: "Abendliche Verwirrtheitszunahme (Sundowning)" }
    ],
    91: [
      { critId: "f3_mood", term: "Typische Abendaufhellung bei Depression" }
    ],

    // 12. Andere Störungen (92–100)
    92: [
      { critId: "f4_socph", term: "Vermeidung sozialer Kontakte / Begegnungen" },
      { critId: "f6_avoi", term: "Ängstlich-vermeidender Rückzug" },
      { critId: "f6_schiz", term: "Einzelgängertendenz / kaum Beziehungswunsch" },
      { critId: "f8_aut", term: "Erschwerte soziale Gegenseitigkeit / Rückzug" },
      { critId: "f8_asp", term: "Soziale Interaktionsbesonderheiten" },
      { critId: "f4_ptsd", term: "Rückzug & Entfremdung von anderen (PTBS)" },
      { critId: "f3_anhed", term: "Rückzug durch Interessen- & Freudverlust" }
    ],
    93: [
      { critId: "f3_mania", term: "Soziale Enthemmung / Distanzlosigkeit (Manie)" },
      { critId: "f0_front", term: "Frühe soziale Enthemmung / Taktlosigkeit" },
      { critId: "f9_att_dis", term: "Distanzloses Kontaktverhalten (Kindesalter)" }
    ],
    94: [
      { critId: "f6_imp", term: "Rasche Wutausbrüche / aggressive Impulse" },
      { critId: "f9_cd", term: "Aggressives, bedrohliches Verhalten (Kindheit/Jugend)" },
      { critId: "f9_odd", term: "Aufsässiges, provokantes Verhalten" },
      { critId: "f0_front", term: "Organische Enthemmung / Aggressivität" }
    ],
    95: [
      { critId: "f3_mood", term: "Schwere depressive Episode mit Suizidalität" },
      { critId: "f6_bps", term: "Wiederkehrende suizidale Krisen (Borderline)" }
    ],
    96: [
      { critId: "f6_bps", term: "Selbstverletzendes Verhalten (Borderline)" }
    ],
    97: [
      { critId: "f3_mania", term: "Fehlendes Krankheitsgefühl bei Manie" },
      { critId: "f0_adl", term: "Anosognosie / fehlende Einsicht bei Demenz" },
      { critId: "f5_anor", term: "Verleugnung des Untergewichts (Anorexie)" }
    ],
    98: [
      { critId: "f3_mania", term: "Fehlende Krankheitseinsicht bei Manie" },
      { critId: "f0_adl", term: "Fehlende Defiziteinsicht bei Demenz" }
    ],
    99: [
      { critId: "f3_mania", term: "Behandlungsablehnung bei Manie" },
      { critId: "f5_anor", term: "Therapieabwehr bei Essstörung" }
    ],
    100: [
      { critId: "f0_adl", term: "Verlust alltäglicher Selbstständigkeit (Demenz)" },
      { critId: "f3_sev_imp", term: "Schwere Alltagsunfähigkeit (schwere Depression)" }
    ],

    // 13. Schlaf & Vigilanz (101–105)
    101: [
      { critId: "f3_sleep_app", term: "Schlafstörungen (Depression / GAS / PTBS)" },
      { critId: "f4_gas", term: "Einschlafprobleme durch Sorgen & Anspannung" },
      { critId: "f4_ptsd", term: "Schlafstörung im Hyperarousal (PTBS)" },
      { critId: "f1_withd", term: "Schlaflosigkeit im Entzug" },
      { critId: "f5_circ", term: "Verschobener Schlaf-Wach-Rhythmus" },
      { critId: "f0_fluct", term: "Schlaf-Wach-Störung im Delir" }
    ],
    102: [
      { critId: "f3_sleep_app", term: "Durchschlafstörungen (Depression / GAS / PTBS)" },
      { critId: "f4_ptsd", term: "Nächtliches Erwachen / Albträume (PTBS)" },
      { critId: "f5_para", term: "Nächtliches Aufschrecken / Parasomnie" },
      { critId: "f1_withd", term: "Unruhiger Schlaf im Entzug" },
      { critId: "f0_fluct", term: "Nächtliche Unruhe / Schlaf-Wach-Umkehr" }
    ],
    103: [
      { critId: "f3_mania", term: "Vermindertes Schlafbedürfnis (Manie)" },
      { critId: "f3_hypo", term: "Reduzierter Schlafbedarf (Hypomanie)" },
      { critId: "f3_sleep_app", term: "Verkürzter Schlaf bei affektiver Störung" }
    ],
    104: [
      { critId: "f3_som", term: "Früherwachen ≥ 2 Std. (somatisches Depressionssyndrom)" },
      { critId: "f3_sleep_app", term: "Morgendliches Früherwachen bei Depression" }
    ],
    105: [
      { critId: "f4_neura", term: "Quälende Erschöpfbarkeit / rasche Ermüdung" },
      { critId: "f3_energ", term: "Gesteigerte Ermüdbarkeit / Kraftlosigkeit (Depression)" },
      { critId: "f0_sht", term: "Erschöpfung nach Kopfverletzung" },
      { critId: "f5_circ", term: "Tagesmüdigkeit bei Rhythmusstörung" }
    ],

    // 14. Appetenz (106–109)
    106: [
      { critId: "f3_som", term: "Appetit-/Gewichtsverlust (somatisches Syndrom)" },
      { critId: "f5_anor", term: "Verminderte Nahrungsaufnahme / Gewichtsverlust" },
      { critId: "f9_feed", term: "Nahrungsverweigerung im Kindesalter" }
    ],
    107: [
      { critId: "f3_sleep_app", term: "Deutliche Appetitveränderung (atypische Depression)" }
    ],
    108: [
      { critId: "f1_intox", term: "Vermehrter Durst bei Substanz-/Medikamentenwirkung" }
    ],
    109: [
      { critId: "f3_som", term: "Libidoverlust (somatisches Depressionssyndrom)" }
    ],

    // 15. Gastrointestinal (110–116)
    110: [
      { critId: "f0_neuro", term: "Hypersalivation (extrapyramidal / medikamentös)" }
    ],
    111: [
      { critId: "f4_gas", term: "Mundtrockenheit als vegetatives Angstsymptom" },
      { critId: "f4_panic", term: "Vegetative Begleitsymptomatik bei Panik" }
    ],
    112: [
      { critId: "f4_panic", term: "Übelkeit / Bauchbeschwerden bei Panikattacke" },
      { critId: "f4_socph", term: "Übelkeit bei sozialer Bewertungsangst" },
      { critId: "f1_withd", term: "Übelkeit im Substanzentzug" },
      { critId: "f4_somat", term: "Gastrointestinale Körperbeschwerden (Somatisierung)" },
      { critId: "f9_sep", term: "Körperbeschwerden bei Trennungsangst" }
    ],
    113: [
      { critId: "f5_bul", term: "Selbstinduziertes Erbrechen (Bulimia nervosa)" },
      { critId: "f5_anor", term: "Gegenmassnahmen / Erbrechen (Anorexie)" },
      { critId: "f1_withd", term: "Erbrechen im Entzug" },
      { critId: "f4_somat", term: "Wiederkehrendes Erbrechen ohne Organbefund" }
    ],
    114: [
      { critId: "f4_somat", term: "Magen-Darm-Beschwerden ohne Organbefund" },
      { critId: "f4_panic", term: "Abdominelle Missempfindung bei Panik" },
      { critId: "f9_sep", term: "Bauchschmerzen bei Trennungsangst" }
    ],
    115: [
      { critId: "f3_som", term: "Vegetative Obstipation bei schwerer Depression" },
      { critId: "f4_auton", term: "Funktionelle Darmstörung" }
    ],
    116: [
      { critId: "f4_somat", term: "Funktionelle Durchfälle ohne Organbefund" },
      { critId: "f9_elim", term: "Ausscheidungsauffälligkeiten im Kindesalter" }
    ],

    // 16. Kardio-respiratorisch (117–120)
    117: [
      { critId: "f4_panic", term: "Atemnot / Erstickungsgefühl bei Panikattacke" },
      { critId: "f4_gas", term: "Atembeschwerden bei vegetativer Angst" },
      { critId: "f4_somat", term: "Kardio-respiratorische Somatisierung" }
    ],
    118: [
      { critId: "f4_panic", term: "Schwindel / Ohnmachtsgefühl bei Panikattacke" },
      { critId: "f4_agora", term: "Schwindel / Unsicherheit auf öffentlichen Plätzen" },
      { critId: "f4_neura", term: "Schwindel bei Erschöpfung (Neurasthenie)" },
      { critId: "f0_sht", term: "Postkommotioneller Schwindel" },
      { critId: "f4_somat", term: "Funktioneller Schwindel ohne Organbefund" }
    ],
    119: [
      { critId: "f4_panic", term: "Herzrasen / Palpitationen bei Panikattacke" },
      { critId: "f4_gas", term: "Herzklopfen bei anhaltender Angst/Anspannung" },
      { critId: "f4_agora", term: "Herzklopfen in agoraphoben Situationen" },
      { critId: "f1_withd", term: "Pulsanstieg / Tachykardie im Entzug" },
      { critId: "f4_asr", term: "Vegetative Erregung bei akuter Belastung" }
    ],
    120: [
      { critId: "f4_panic", term: "Brustenge / Brustschmerz bei Panikattacke" },
      { critId: "f4_somat", term: "Funktionelle Brustbeschwerden ohne Befund" }
    ],

    // 17. Andere vegetative Störungen (121–125)
    121: [
      { critId: "f0_neuro", term: "Medikamentöse / neurologische Sehstörung" },
      { critId: "f4_diss_mot", term: "Funktionelle / dissoziative Sehstörung" }
    ],
    122: [
      { critId: "f4_panic", term: "Schweissausbrüche bei Panikattacke" },
      { critId: "f4_gas", term: "Vegetatives Schwitzen bei Angst" },
      { critId: "f4_socph", term: "Schwitzen in sozialen Situationen" },
      { critId: "f1_withd", term: "Starkes Schwitzen im Substanzentzug" },
      { critId: "f1_dt", term: "Vegetatives Beben / Schwitzen im Delir" },
      { critId: "f4_asr", term: "Vegetative Reaktion auf Extrembelastung" }
    ],
    123: [
      { critId: "f0_neuro", term: "Extrapyramidales Zeichen (Salbengesicht / Parkinson)" }
    ],
    124: [
      { critId: "f9_elim", term: "Einnässen / Enuresis im Kindesalter" },
      { critId: "f4_somat", term: "Funktionelle Blasenbeschwerden" }
    ],
    125: [
      { critId: "f5_anor", term: "Ausbleiben der Periode (Amenorrhoe bei Anorexie)" }
    ],

    // 18. Weitere körperliche Störungen (126–131)
    126: [
      { critId: "f4_somat", term: "Körperbeschwerden / Kopfschmerzen ohne Organbefund" },
      { critId: "f4_neura", term: "Spannungskopfschmerz bei Neurasthenie" },
      { critId: "f0_sht", term: "Kopfschmerz nach Schädel-Hirn-Trauma" },
      { critId: "f4_gas", term: "Spannungskopfschmerz bei chronischer Anspannung" }
    ],
    127: [
      { critId: "f4_somat", term: "Funktionelle Rückenschmerzen ohne Organbefund" },
      { critId: "f4_gas", term: "Muskelverspannung bei anhaltender Sorge" },
      { critId: "f4_neura", term: "Muskelschmerzen bei Erschöpfung" }
    ],
    128: [
      { critId: "f3_energ", term: "Bleierne Erschöpfung / Kraftlosigkeit (Depression)" },
      { critId: "f4_somat", term: "Wechselnde Gliederbeschwerden (Somatisierung)" },
      { critId: "f4_pain", term: "Anhaltende Glieder-/Körperschmerzen" }
    ],
    129: [
      { critId: "f4_panic", term: "Hitzewallungen bei Panikattacke" },
      { critId: "f4_socph", term: "Erröten in sozialen Situationen" },
      { critId: "f4_somat", term: "Vegetative Missempfindungen" }
    ],
    130: [
      { critId: "f4_panic", term: "Kälteschauer / Frösteln bei Panikattacke" },
      { critId: "f1_withd", term: "Frieren / Kälteschauer im Entzug" }
    ],
    131: [
      { critId: "f4_somat", term: "Körperliche Ausfälle ohne Organbefund" }
    ],

    // 19. Neurologische Störungen (132–140)
    132: [
      { critId: "f2_catat", term: "Katatoner Rigor / Haltungsstarre" }
    ],
    133: [
      { critId: "f4_diss_mot", term: "Funktionelle Lähmung / schlaffer Tonus" }
    ],
    134: [
      { critId: "f1_withd", term: "Entzugstremor / Zittern nach Absetzen" },
      { critId: "f1_dt", term: "Grobschlägiges Beben im Entzugsdelir" },
      { critId: "f4_panic", term: "Zittern / Beben bei Panikattacke" },
      { critId: "f4_gas", term: "Zittern bei vegetativer Übererregung" },
      { critId: "f4_socph", term: "Zittern vor anderen (soziale Angst)" },
      { critId: "f4_auton", term: "Vegetatives Zittern" }
    ],
    135: [
      { critId: "f9_tic", term: "Unwillkürliche motorische Zuckungen / Tics" },
      { critId: "f2_catat", term: "Katatone Bewegungsauffälligkeiten" }
    ],
    136: [
      { critId: "f2_catat", term: "Katatone Bewegungsarmut / Stupor" },
      { critId: "f3_energ", term: "Psychomotorische Verlangsamung" }
    ],
    137: [
      { critId: "f9_adhd", term: "Quälende Sitzunruhe / Bewegungsdrang (ADHS)" },
      { critId: "f4_gas", term: "Körperliche Unruhe / Nicht-stillsitzen-Können" }
    ],
    138: [
      { critId: "f1_intox", term: "Gangunsicherheit / Torkeln im Rausch" },
      { critId: "f0_vasc", term: "Fokales neurologisches Zeichen (vaskulär)" },
      { critId: "f8_mot", term: "Motorische Koordinationsschwäche" },
      { critId: "f4_diss_mot", term: "Funktionelle Gangstörung (Astasie-Abasie)" }
    ],
    139: [
      { critId: "f1_intox", term: "Nystagmus bei Substanzintoxikation" }
    ],
    140: [
      { critId: "f4_panic", term: "Kribbeln / Taubheitsgefühl bei Panik / Hyperventilation" },
      { critId: "f4_diss_mot", term: "Dissoziative Gefühls- / Sensibilitätsausfälle" }
    ]
  };

  /* Synonyme zwischen Screening-Kriterien im Symptom- & Befundbaum (auch ohne AMDP-Tab wirksam) */
  var CRIT_SYNONYMS = {
    f3_add_cog: [
      { critId: "f9_adhd", term: "Aufmerksamkeitsstörung / Ablenkbarkeit (ADHS)" },
      { critId: "f0_mci", term: "Leichte Konzentrations- / Gedächtnisschwäche" },
      { critId: "f4_neura", term: "Geistige Erschöpfbarkeit / Konzentrationsmangel" },
      { critId: "f4_gas", term: "Konzentrationsprobleme durch ständige Sorgen" },
      { critId: "f4_ptsd", term: "Konzentrationsstörung im Hyperarousal" },
      { critId: "f6_avoi", term: "Minderwertigkeits- / Selbstwertproblematik" }
    ],
    f4_gas: [
      { critId: "f9_adhd", term: "Innere / motorische Unruhe & Getriebenheit (ADHS)" },
      { critId: "f4_panic", term: "Angst & vegetative Übererregung" },
      { critId: "f4_ptsd", term: "Anhaltende Übererregbarkeit / Anspannung" },
      { critId: "f4_auton", term: "Vegetative Begleitsymptome" },
      { critId: "f1_withd", term: "Unruhe & vegetative Übererregung im Entzug" }
    ],
    f3_energ: [
      { critId: "f4_neura", term: "Rasche geistige/körperliche Erschöpfbarkeit" },
      { critId: "f5_hyper", term: "Ausgeprägte Tagesmüdigkeit / Schläfrigkeit" },
      { critId: "f2_neg", term: "Antriebsverlust / Avolition" },
      { critId: "f0_sht", term: "Erschöpfung nach Kopfverletzung" }
    ],
    f3_anhed: [
      { critId: "f2_neg", term: "Interessenlosigkeit / verflachter Affekt" },
      { critId: "f6_bps", term: "Chronische innere Leere" },
      { critId: "f4_ptsd", term: "Emotionales Taubheitsgefühl / Rückzug" },
      { critId: "f6_schiz", term: "Verminderte Genussfähigkeit" }
    ],
    f3_mood: [
      { critId: "f3_chron_mild", term: "Langjährig gedrückte Grundstimmung (Dysthymia)" },
      { critId: "f4_adj", term: "Depressive Reaktion auf Belastung" },
      { critId: "f4_mixad", term: "Gedrückte Stimmung & Ängstlichkeit gemischt" }
    ],
    f3_hypo: [
      { critId: "f9_adhd", term: "Erhöhte Energie / Überaktivität / Rededrang (ADHS)" },
      { critId: "f3_mania", term: "Übergang zu ausgeprägter Manie" },
      { critId: "f6_imp", term: "Gereiztheit & Impulsivität" }
    ],
    f3_mania: [
      { critId: "f3_hypo", term: "Milde Ausprägung: Hypomanie" },
      { critId: "f9_adhd", term: "Motorische Überaktivität / Impulsivität / Rededrang" },
      { critId: "f6_narc", term: "Grössenideen / überhöhtes Selbstbild" }
    ],
    f3_sleep_app: [
      { critId: "f5_insom", term: "Anhaltende Ein- oder Durchschlafstörung" },
      { critId: "f5_anor", term: "Deutlicher Appetit- bzw. Gewichtsverlust" },
      { critId: "f1_withd", term: "Schlaflosigkeit im Substanzentzug" },
      { critId: "f4_gas", term: "Schlafstörungen bei Sorgen & Anspannung" },
      { critId: "f4_ptsd", term: "Schlafstörungen nach Trauma" }
    ],
    f5_insom: [
      { critId: "f3_sleep_app", term: "Schlafstörung als Depressions-/Angstsymptom" },
      { critId: "f3_som", term: "Früherwachen / Schlafstörung (somatisch)" },
      { critId: "f5_circ", term: "Gestörter Schlaf-Wach-Rhythmus" },
      { critId: "f4_gas", term: "Schlafprobleme bei innerer Unruhe" },
      { critId: "f4_ptsd", term: "Schlafstörung bei Übererregbarkeit" },
      { critId: "f1_withd", term: "Schlaflosigkeit im Entzug" }
    ],
    f5_hyper: [
      { critId: "f3_energ", term: "Gesteigerte Ermüdbarkeit / Antriebsmangel" },
      { critId: "f4_neura", term: "Erschöpfbarkeit ohne Erholung durch Schlaf" }
    ],
    f4_panic: [
      { critId: "f4_agora", term: "Panikartige Angst auf Plätzen / unterwegs" },
      { critId: "f4_gas", term: "Stark ausgeprägte Angst & vegetative Erregung" },
      { critId: "f4_auton", term: "Vegetative Herz-/Atembeschwerden" }
    ],
    f4_specph: [
      { critId: "f4_agora", term: "Situationsgebundene Angst (Plätze / ÖV)" },
      { critId: "f4_socph", term: "Soziale Bewertungsangst" },
      { critId: "f9_sep", term: "Trennungsangst im Kindesalter" }
    ],
    f4_obs: [
      { critId: "f4_gas", term: "Anhaltendes quälendes Grübeln / Sorgen" },
      { critId: "f6_anan", term: "Zwanghafte Detailkontrolle & Zweifel" }
    ],
    f4_auton: [
      { critId: "f4_panic", term: "Vegetative Symptome einer Panikattacke" },
      { critId: "f4_gas", term: "Vegetative Übererregung bei GAS" },
      { critId: "f4_somat", term: "Anhaltende körperliche Beschwerden" },
      { critId: "f1_withd", term: "Vegetative Entzugszeichen" }
    ],
    f4_somat: [
      { critId: "f4_auton", term: "Organbezogene vegetative Beschwerden" },
      { critId: "f4_pain", term: "Anhaltende körperliche Schmerzen" },
      { critId: "f4_hypo", term: "Krankheitsbefürchtungen bei Körperbeschwerden" },
      { critId: "f4_neura", term: "Erschöpfung mit vielfältigen Körperbeschwerden" }
    ],
    f4_pain: [
      { critId: "f4_somat", term: "Schmerzen im Rahmen einer Somatisierungsstörung" },
      { critId: "f4_neura", term: "Muskel-/Kopfschmerzen bei Erschöpfung" }
    ],
    f4_neura: [
      { critId: "f3_energ", term: "Antriebsmangel & rasche Ermüdbarkeit" },
      { critId: "f0_sht", term: "Erschöpfung / Schwindel nach Kopfverletzung" }
    ],
    f4_dpdr: [
      { critId: "f4_panic", term: "Entfremdungserleben während Panikattacken" },
      { critId: "f4_ptsd", term: "Dissoziatives Erleben nach Trauma" },
      { critId: "f2_styp", term: "Ungewöhnliches Entfremdungserleben" }
    ],
    f4_ptsd: [
      { critId: "f4_asr", term: "Akute Reaktion unmittelbar nach Trauma" },
      { critId: "f4_adj", term: "Belastungsreaktion auf kritisches Ereignis" },
      { critId: "f6_chg", term: "Anhaltende Wesensänderung nach Extrembelastung" }
    ],
    f4_adj: [
      { critId: "f3_mood", term: "Depressive Verstimmung nach Auslöser" },
      { critId: "f4_mixad", term: "Angst & Depression gemischt" },
      { critId: "f4_asr", term: "Akute Belastungsreaktion" }
    ],
    f2_neg: [
      { critId: "f3_anhed", term: "Freud- und Interessenverlust" },
      { critId: "f3_energ", term: "Antriebsmangel" },
      { critId: "f6_schiz", term: "Emotionale Kühle & Rückzug" },
      { critId: "f8_aut", term: "Verminderte soziale Gegenseitigkeit" }
    ],
    f2_voices: [
      { critId: "f2_hall", term: "Akustische Sinnestäuschungen" },
      { critId: "f1_psy", term: "Substanzinduziertes Stimmenhören" }
    ],
    f2_hall: [
      { critId: "f2_voices", term: "Stimmenhören (akustische Halluzination)" },
      { critId: "f1_psy", term: "Substanzinduzierte Sinnestäuschungen" },
      { critId: "f1_dt", term: "Halluzinationen im Entzugsdelir" }
    ],
    f2_delus: [
      { critId: "f3_dep_psy", term: "Wahnhafte Überzeugungen bei schwerer Depression" },
      { critId: "f2_bizarre", term: "Unkorrigierbare / bizarre Überzeugungen" },
      { critId: "f1_psy", term: "Substanzinduzierte Realitätsverkennung" },
      { critId: "f6_para", term: "Abgrenzung paranoides Misstrauen" }
    ],
    f0_mem: [
      { critId: "f0_mci", term: "Leichte kognitive Gedächtnisschwäche" },
      { critId: "f0_amnes", term: "Isolierte Merkfähigkeitsstörung" },
      { critId: "f4_diss_mem", term: "Psychogene Erinnerungslücke (Amnesie)" }
    ],
    f0_mci: [
      { critId: "f0_mem", term: "Beginnende Gedächtnis-/Kognitionsabnahme" },
      { critId: "f9_adhd", term: "Aufmerksamkeits-/Konzentrationsschwäche" },
      { critId: "f3_add_cog", term: "Depressive Konzentrationsschwäche" }
    ],
    f6_imp: [
      { critId: "f9_adhd", term: "Impulsivität & fehlende Verhaltensbremsung (ADHS)" },
      { critId: "f9_odd", term: "Rasche Gereiztheit & Wutausbrüche" },
      { critId: "f9_cd", term: "Impulsiv-aggressives Verhalten" },
      { critId: "f6_bps", term: "Emotionale Instabilität (Borderline)" }
    ],
    f3_suic: [
      { critId: "f6_bps", term: "Selbstverletzung / suizidale Krisen (Borderline)" }
    ],
    f9_tic: [
      { critId: "f2_catat", term: "Stereotype Bewegungen / Manierismen" },
      { critId: "f8_aut", term: "Motorische Stereotypien" },
      { critId: "f9_stut", term: "Stereotype Bewegungsstörung" }
    ],
    f9_mut: [
      { critId: "f2_catat", term: "Katatoner Mutismus / Schweigen" },
      { critId: "f4_diss_mot", term: "Dissoziativer Stimmverlust" },
      { critId: "f4_diss_mem", term: "Dissoziativer Stupor" }
    ]
  };

  /* Berechnet alle klinischen Synonym-Zielkriterien aus aktiven AMDP-Items und/oder Screening-Kriterien */
  function getSynonymMatches(amdpSelectedIds, yesCritIds, critMap) {
    var byTargetCrit = {}; // targetCritId -> [{ sourceLabel, targetTerm, fromAmdp }]
    var seenPair = {};

    function addSyn(targetCritId, sourceLabel, targetTerm, fromAmdp) {
      if (!targetCritId) return;
      var key = targetCritId + "::" + sourceLabel;
      if (seenPair[key]) return;
      seenPair[key] = true;
      if (!byTargetCrit[targetCritId]) byTargetCrit[targetCritId] = [];
      byTargetCrit[targetCritId].push({
        sourceLabel: sourceLabel,
        targetTerm: targetTerm,
        fromAmdp: !!fromAmdp
      });
    }

    var aIds = Array.isArray(amdpSelectedIds) ? amdpSelectedIds : [];
    for (var i = 0; i < aIds.length; i++) {
      var aid = parseInt(aIds[i], 10);
      var sym = AMDP_BY_ID[aid];
      var syns = AMDP_SYNONYMS[aid];
      if (!sym || !syns) continue;
      var sLbl = "AMDP " + sym.id + " «" + sym.name + "»";
      for (var j = 0; j < syns.length; j++) {
        addSyn(syns[j].critId, sLbl, syns[j].term, true);
      }
    }

    // Wenn im Symptom-Baum manuell Kriterien gewählt wurden (oder ergänzend zu AMDP):
    // Vermeide doppelte Baum-Synonyme für Kriterien, die ausschliesslich aus AMDP abgeleitet wurden,
    // wenn AMDP selbst bereits spezifischere Synonyme liefert.
    var yIds = Array.isArray(yesCritIds) ? yesCritIds : [];
    for (var k = 0; k < yIds.length; k++) {
      var yid = yIds[k];
      var cSyns = CRIT_SYNONYMS[yid];
      if (!cSyns) continue;
      var cObj = critMap && critMap[yid];
      var cLbl = cObj ? "«" + cObj.label + "»" : yid;
      for (var m = 0; m < cSyns.length; m++) {
        var target = cSyns[m].critId;
        // Wenn bereits ein spezifischeres AMDP-Synonym für dasselbe Zielkriterium existiert, nicht überlagern
        var existing = byTargetCrit[target];
        if (existing && existing.some(function (x) { return x.fromAmdp; })) continue;
        addSyn(target, cLbl, cSyns[m].term, false);
      }
    }

    return byTargetCrit;
  }

  window.ICD10_AMDP_BRIDGE = {
    domains: AMDP_DOMAINS,
    symptoms: AMDP_SYMPTOMS,
    byId: AMDP_BY_ID,
    critToAmdp: CRIT_TO_AMDP,
    amdpSynonyms: AMDP_SYNONYMS,
    critSynonyms: CRIT_SYNONYMS,
    formatAmdpBadge: formatAmdpBadge,
    translateAmdpToCriteria: translateAmdpToCriteria,
    getSynonymMatches: getSynonymMatches,
    parseAmdpText: parseAmdpText,
    loadAmdpDleSources: loadAmdpDleSources
  };
})();
