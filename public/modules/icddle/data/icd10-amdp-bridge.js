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
    if (has(90) && (conscHits.length >= 1 || has(50))) {
      activate("f0_fluct", presentOf([90, 1, 2, 5, 6, 7, 101, 102]), "cluster");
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
    if (has(17) && has(18)) {
      activate("f6_anan", [17, 18], "cluster");
    }
    if (has(19) && memHits.length >= 1) {
      activate("f0_cort", presentOf([9, 12, 19]), "cluster");
    }
    if (has(21) && !has(22) && !has(66) && !has(82)) {
      activate("f4_obs", presentOf([20, 21, 30, 31]), "cluster");
    }

    // 4. Befürchtungen & Zwänge
    if (has(27)) {
      var hasDelus = presentOf([34, 35, 36, 37, 39, 40, 41, 45, 46]).length > 0;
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
    var delusHits = presentOf([35, 36, 37, 39, 40, 41, 44, 45]);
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
    var cogDepHits = presentOf([64, 71, 73, 74]);
    if (cogDepHits.length >= 1) {
      activate("f3_add_cog", presentOf([10, 64, 71, 73, 74]), "direkt");
    } else if (has(10) && hasDepContext) {
      activate("f3_add_cog", [10], "cluster");
    }
    var depSomCluster = presentOf([89, 91, 104, 106, 109]);
    if (has(89) || (hasDepContext && (has(91) || has(104) || depSomCluster.length >= 2))) {
      activate("f3_som", presentOf([89, 91, 62, 104, 106, 109]), "direkt");
    }

    // 8. Affektivität — manischer / hypomaner Pol & Mischzustände (inkl. 103 Schlafdauer)
    var maniaHits = presentOf([66, 72, 22, 82, 88, 93]);
    var severeMania = maniaHits.length >= 3 || has(22) || (has(45) && maniaHits.length >= 1) || (has(97) && maniaHits.length >= 2);
    if (severeMania) {
      activate("f3_mania", presentOf([66, 68, 72, 22, 82, 88, 93, 97, 103]), "direkt");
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
    if ((has(65) && (has(69) || has(20)) && panicVegHits.length < 3) || (has(65) && !has(29) && !has(63) && panicVegHits.length < 2)) {
      activate("f4_gas", presentOf([20, 65, 69, 111, 117, 118, 119, 122, 134]), "direkt");
    }
    if (has(20) && !has(65) && !has(30) && !has(31) && !has(63)) {
      activate("f4_obs", [20], "cluster");
    }

    // Vegetative & somatoforme Störungen (Somatik 111–130, 140)
    var autonHits = presentOf([111, 112, 114, 116, 117, 119, 120, 122, 124, 129, 134]);
    var withdVegHits = presentOf([112, 113, 119, 122, 134]);
    var isLikelyWithd = !has(65) && withdVegHits.length >= 2 && has(134) && has(122) && (has(83) || has(69) || has(101) || has(102) || has(112) || has(113));
    if (isLikelyWithd && !conscHits.length) {
      activate("f1_withd", presentOf([65, 69, 83, 101, 102, 112, 113, 119, 122, 134]), "cluster");
    } else if (conscHits.length >= 1 && (has(122) || has(134)) && has(50)) {
      activate("f1_dt", presentOf([2, 5, 6, 50, 51, 83, 122, 134]), "cluster");
    }

    if (autonHits.length >= 2 && !has(65) && !isLikelyWithd && !conscHits.length) {
      activate("f4_auton", presentOf([69, 111, 112, 114, 116, 117, 119, 120, 122, 124, 129, 134]), "direkt");
    }

    var somatMultiHits = presentOf([112, 114, 115, 116, 118, 124, 126, 127, 128, 140]);
    var painHits = presentOf([126, 127, 128]);
    var isNeuraPattern = (has(105) || has(62)) && !hasCoreDepMood && !conscHits.length && presentOf([10, 62, 105, 118, 126, 128]).length >= 3;
    if (isNeuraPattern) {
      activate("f4_neura", presentOf([62, 10, 105, 118, 126, 128]), "direkt");
    }
    if (somatMultiHits.length >= 3 && !has(65) && !conscHits.length && !isNeuraPattern) {
      activate("f4_somat", presentOf([70, 112, 114, 115, 116, 118, 124, 126, 127, 128, 140]), "direkt");
    } else if (has(70) && !has(63) && !painHits.length) {
      activate("f4_somat", [70], "cluster");
    }
    if (painHits.length >= 1 && (has(70) || painHits.length >= 2) && somatMultiHits.length < 3 && !isNeuraPattern) {
      activate("f4_pain", presentOf([70, 126, 127, 128]), "cluster");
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
    }
    if (has(107) && has(113)) {
      activate("f5_bul", [107, 113], "cluster");
    }
    if (has(109) && !hasDepContext) {
      activate("f5_sex", [109], "direkt");
    }

    // 11. Konversion, Katatonie, Negativsymptomatik, Neurologie & Motorik (inkl. 131–140)
    if (has(131)) {
      activate("f4_diss_mot", presentOf([131, 87, 133, 138, 140]), "direkt");
    }
    var negHits = presentOf([61, 79, 87, 92]);
    if (negHits.length >= 2 || (has(61) && has(80)) || (has(79) && has(80))) {
      activate("f2_neg", presentOf([61, 79, 80, 87, 92]), "direkt");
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
    } else if (has(87) && !negHits.length && !has(131)) {
      activate("f9_mut", [87], "cluster");
    } else if (has(87) && (has(80) || has(83) || has(132) || has(136))) {
      activate("f2_catat", presentOf([87, 80, 83, 132, 136]), "cluster");
    }
    if (has(10) && has(83) && !has(63) && !has(65) && !conscHits.length) {
      activate("f9_adhd", [10, 83], "cluster");
    }
    // Neurologische Herd-/Intoxikationszeichen (132–139)
    var intoxNeuro = presentOf([138, 139]);
    if (intoxNeuro.length >= 2 || (intoxNeuro.length >= 1 && (has(1) || has(2) || has(4)))) {
      activate("f1_intox", presentOf([1, 2, 4, 66, 138, 139]), "cluster");
    }
    var neuroAll = presentOf([132, 133, 134, 135, 136, 137, 138, 139]);
    if (neuroAll.length >= 2 && !has(65) && !isLikelyWithd && !has(131) && !hasPsyCore) {
      activate("f0_neuro", neuroAll, "cluster");
    }

    // 12. Persönlichkeit, Impulsivität, Suizidalität & Alltag
    var suicHits = presentOf([95, 96]);
    if (suicHits.length >= 1) {
      activate("f3_suic", suicHits, "direkt");
    }
    var bpsHits = presentOf([60, 75, 77, 96]);
    if ((has(77) && has(96)) || bpsHits.length >= 3 || (has(75) && has(77))) {
      activate("f6_bps", presentOf([60, 75, 77, 95, 96]), "cluster");
    }
    var impHits = presentOf([68, 77, 78, 94]);
    if (impHits.length >= 2 && !severeMania && !memHits.length) {
      activate("f6_imp", impHits, "cluster");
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

  window.ICD10_AMDP_BRIDGE = {
    domains: AMDP_DOMAINS,
    symptoms: AMDP_SYMPTOMS,
    byId: AMDP_BY_ID,
    critToAmdp: CRIT_TO_AMDP,
    formatAmdpBadge: formatAmdpBadge,
    translateAmdpToCriteria: translateAmdpToCriteria,
    parseAmdpText: parseAmdpText,
    loadAmdpDleSources: loadAmdpDleSources
  };
})();
