/* ============================================================================
 * KP1 Lernziele — Prüfungsnahes Fragenpaket Block 4 (Skript 5 & 6)
 * 40 anspruchsvolle Fragen über alle 4 Block-4-Lernziele (je 10 Fragen pro LZ)
 * ZHAW-Niveau: klinische Vignetten, ICD-10/11-Fallen, keine Wort-Spoiler
 * ============================================================================ */
(function () {
  window.KP1_LZ_QUESTIONS_B4 = [
    // =========================================================================
    // LZ 4.1: Persönlichkeitsstörungen (Skript 5 S. 10–24 + Skript 6 S. 17/19) — 10 Fragen
    // =========================================================================
    {
      id: "lz4-q01",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 13,
      pageLabel: "Skript 5 · S. 11 & 13 (+ Skript 6 · S. 17)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den allgemeinen diagnostischen Kriterien einer spezifischen Persönlichkeitsstörung (F60) nach ICD-10 (Skript 5, S. 13):",
      statements: [
        {
          text: "Die deutliche Disharmonie in Einstellungen und Verhalten muss sich durchgängig über verschiedene persönliche und soziale Situationen erstrecken, nicht nur in einer einzelnen Krise.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 13): Tiefgreifende, unflexible Muster über breite Lebensbereiche (G2) gehören zu den Grundkriterien.",
        },
        {
          text: "Der Beginn liegt in der Kindheit oder Jugend, und das Muster manifestiert sich dauerhaft bis ins Erwachsenenalter (nicht erst akut ab dem 45. Lebensjahr).",
          correct: true,
          reason: "Korrekt (Skript 5, S. 13): Kriterium G4 verlangt einen Beginn in Kindheit/Adoleszenz und Persistenz im Erwachsenenalter.",
        },
        {
          text: "Wenn tiefgreifende Persönlichkeitsveränderungen erst nach einem schweren Schädel-Hirn-Trauma oder nach extremen Foltererfahrungen auftreten, wird regulär eine spezifische F60-Diagnose vergeben.",
          correct: false,
          reason: "Falsch (Skript 5, S. 13 & 23): Organische Hirnschädigungen (F07) und andauernde Persönlichkeitsänderungen nach Extrembelastung (F62) sind explizite Ausschluss-/Differenzialdiagnosen zu F60.",
        },
        {
          text: "Für die Diagnose einer Persönlichkeitsstörung genügt eine isolierte Auffälligkeit in einem einzigen Funktionsbereich (z. B. nur Impulskontrolle bei sonst unauffälligem Erleben).",
          correct: false,
          reason: "Falsch (Skript 5, S. 13): Gefordert sind Auffälligkeiten in mehreren Bereichen (z. B. Kognition, Affektivität, Impulskontrolle, zwischenmenschliche Beziehungen).",
        },
      ],
      explanation:
        "Die allgemeinen F60-Kriterien (Skript 5, S. 13) grenzen echte Persönlichkeitsstörungen gegen akute Krisen, andere psychische Störungen, Hirnschäden (F07) und spätere Persönlichkeitsänderungen (F62) ab.",
      searchTerms: ["Kriterien für spezifische Persönlichkeitsstörungen", "Affektivität", "Impulskontrolle", "Adoleszenz"],
    },
    {
      id: "lz4-q02",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 14,
      pageLabel: "Skript 5 · S. 14–15",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Muster der passenden spezifischen Persönlichkeitsstörung (F60.0–F60.6, Skript 5 S. 14–16) zu.",
      pairs: [
        {
          left: "Übermässige Empfindlichkeit gegenüber Rückschlägen, hartnäckiges Nachtragen von Kränkungen und misstrauische Fehldeutung neutraler Handlungen als feindselig.",
          right: "F60.0 Paranoide PS",
        },
        {
          left: "Ausgeprägte emotionale Kühle, Gleichgültigkeit gegenüber Lob oder Kritik und anhaltende Bevorzugung einzelgängerischer Tätigkeiten ohne Wunsch nach engen Bindungen.",
          right: "F60.1 Schizoide PS",
        },
        {
          left: "Herzloses Unbeteiligtsein gegenüber Gefühlen anderer, geringe Frustrationstoleranz mit Aggressionsneigung, Missachtung sozialer Normen und fehlendes Schuldbewusstsein.",
          right: "F60.2 Dissoziale PS",
        },
        {
          left: "Ausgeprägte Neigung zu unüberlegtem Handeln ohne Rücksicht auf Konsequenzen, geringe Impulskontrolle und heftige Gefühlsausbrüche, jedoch ohne chronische Identitätsdiffusion oder Selbstverletzungen.",
          right: "F60.30 Emotional-instabile PS, impulsiver Typ",
        },
        {
          left: "Unklares Selbstbild, chronisches inneres Leeregefühl, verzweifeltes Vermeiden von Verlassenwerden sowie wiederkehrende Selbstverletzungen in wechselhaften, spannungsreichen Beziehungen.",
          right: "F60.31 Emotional-instabile PS, Borderline-Typ",
        },
        {
          left: "Dauerhafte Anspannung, starke Minderwertigkeitsgefühle und übermässige Empfindlichkeit gegenüber Ablehnung führen zum Rückzug aus neuen Kontakten trotz ausgeprägtem Wunsch nach Zuneigung.",
          right: "F60.6 Ängstlich-vermeidende PS",
        },
      ],
      options: [
        "F60.0 Paranoide PS",
        "F60.1 Schizoide PS",
        "F60.2 Dissoziale PS",
        "F60.30 Emotional-instabile PS, impulsiver Typ",
        "F60.31 Emotional-instabile PS, Borderline-Typ",
        "F60.6 Ängstlich-vermeidende PS",
      ],
      explanation:
        "Skript 5 (S. 14–15) charakterisiert F60.0 (Misstrauen/Kränkung), F60.1 (emotionale Kühle/Einzelgängertum ohne Bindungswunsch — anders als F60.6!), F60.2 (Normmissachtung/fehlende Empathie) und F60.31 (Identität/Leere/Verlassensangst/Selbstverletzung).",
      searchTerms: ["Paranoide PS", "Schizoide PS", "Dissoziale PS", "Borderline-Typ"],
    },
    {
      id: "lz4-q03",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 16,
      pageLabel: "Skript 5 · S. 16–17",
      type: "match",
      prompt:
        "Ordnen Sie auch diese klinischen Beschreibungen der jeweils zutreffenden Diagnose (F60.4–F61.0, Skript 5 S. 16–17) zu.",
      pairs: [
        {
          left: "Theatralische Selbstdarstellung, oberflächliche und labile Affektivität, starke Suggestibilität sowie anhaltendes Verlangen nach Aufmerksamkeit und Anerkennung.",
          right: "F60.4 Histrionische PS",
        },
        {
          left: "Übermässiger Perfektionismus, rigide Beschäftigung mit Regeln und Listen, übersteigerte Gewissenhaftigkeit und Unfähigkeit, Aufgaben zu delegieren.",
          right: "F60.5 Anankastische (zwanghafte) PS",
        },
        {
          left: "Anhaltende Besorgnis über Kritik oder Ablehnung bei starkem Wunsch nach Nähe, verbunden mit Minderwertigkeitsgefühlen und Meidung neuer Kontakte.",
          right: "F60.6 Ängstlich-vermeidende PS",
        },
        {
          left: "Ausgeprägte Schwierigkeit, Alltagsentscheidungen ohne ausgiebigen Rat anderer zu treffen, Unterordnung eigener Bedürfnisse und Hilflosigkeitsgefühle beim Alleinsein.",
          right: "F60.7 Abhängige (asthenische) PS",
        },
        {
          left: "Ausgeprägte Züge mehrerer Persönlichkeitsstörungen gleichzeitig, ohne dass eine einzelne Kategorie eindeutig dominiert.",
          right: "F61.0 Kombinierte Persönlichkeitsstörung",
        },
        {
          left: "Tiefgreifendes Muster von Grandiosität, starkem Bedürfnis nach Bewunderung und Mangel an Einfühlungsvermögen, das in der ICD-10 unter der Restkategorie für andere spezifische Typen codiert wird.",
          right: "F60.8 Sonstige spezifische PS (z. B. narzisstisch)",
        },
      ],
      options: [
        "F60.4 Histrionische PS",
        "F60.5 Anankastische (zwanghafte) PS",
        "F60.6 Ängstlich-vermeidende PS",
        "F60.7 Abhängige (asthenische) PS",
        "F60.8 Sonstige spezifische PS (z. B. narzisstisch)",
        "F61.0 Kombinierte Persönlichkeitsstörung",
      ],
      explanation:
        "Skript 5 (S. 16–17) stellt F60.4–F60.7 sowie F60.8 (u. a. narzisstische PS, die in der ICD-10 keine eigene Unterziffer hat) und F61.0 (kombinierte PS) gegenüber.",
      searchTerms: ["Histrionische PS", "Anankastische", "Ängstliche", "Kombinierte PS"],
    },
    {
      id: "lz4-q04",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 14,
      pageLabel: "Skript 5 · S. 14 & 16",
      type: "single",
      prompt:
        "Worin liegt der entscheidende klinische Unterschied zwischen sozialem Rückzug bei einer schizoiden PS (F60.1) und sozialem Rückzug bei einer ängstlich-vermeidenden PS (F60.6)?",
      options: [
        "Bei der schizoiden PS besteht ein starker Wunsch nach Nähe, der aus Angst vor Kritik gehemmt wird; bei der ängstlich-vermeidenden PS besteht Gleichgültigkeit gegenüber Kontakten.",
        "Bei F60.1 fehlt der Wunsch nach engen Beziehungen; bei F60.6 besteht Wunsch nach Nähe, aber Angst vor Ablehnung.",
        "Die schizoide PS geht immer mit akustischen Halluzinationen einher, während die ängstlich-vermeidende PS frei von Angst ist.",
        "Die ängstlich-vermeidende PS beginnt erst im höheren Erwachsenenalter, die schizoide PS bereits im Säuglingsalter.",
        "Zwischen beiden Kategorien besteht inhaltlich kein Unterschied; sie bezeichnen denselben Befund bei Männern bzw. Frauen.",
      ],
      answer: 1,
      explanation:
        "Ein klassischer Prüfungsvergleich (Skript 5, S. 14 & 16): Schizoide Patient:innen suchen wenig Kontakt, weil ihnen das Bedürfnis und die Freude an Nähe fehlen; ängstlich-vermeidende Patient:innen wünschen sich Akzeptanz und Beziehungen, meiden sie aber aus Angst vor Kritik, Blamage und Zurückweisung.",
      searchTerms: ["Schizoide PS", "Ängstliche", "Persönlichkeitsstörungen"],
    },
    {
      id: "lz4-q05",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 15,
      pageLabel: "Skript 5 · S. 15",
      type: "single",
      prompt:
        "Welche Merkmalsgruppe unterscheidet in der ICD-10 den Borderline-Typ (F60.31) vom rein impulsiven Typ (F60.30) der emotional-instabilen Persönlichkeitsstörung?",
      options: [
        "Nur beim Borderline-Typ treten rasche Stimmungswechsel und Impulsdurchbrüche auf.",
        "Unklares Selbstbild, innere Leere, Verlassensangst, instabile Beziehungen und Selbstverletzung/Suizidalität.",
        "Nur beim impulsiven Typ bestehen zwischenmenschliche Konflikte, während Beziehungen beim Borderline-Typ stabil bleiben.",
        "Der Borderline-Typ wird in der ICD-11 abgeschafft, während der impulsive Typ als einzige Unterform erhalten bleibt.",
        "Der Borderline-Typ tritt ausschliesslich bei Frauen auf und kommt bei Männern in klinischen oder forensischen Settings nicht vor.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 15 & 19–21): Beide Typen teilen Impulsivität und emotionale Instabilität; F60.31 ergänzt Identitätsstörung, chronische Leere, Verlassensangst und selbstschädigendes Verhalten — und genau das «Borderline-Muster» bleibt als einzige Zusatzspezifikation auch in der ICD-11 erhalten.",
      searchTerms: ["Borderline-Typ", "Impulsiver Typ", "innere Leere", "Verlassenwerden"],
    },
    {
      id: "lz4-q06",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 19,
      pageLabel: "Skript 5 · S. 19–20 (+ Skript 6 · S. 19)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur radikalen Neuordnung der Persönlichkeitsstörungen in der ICD-11 (Skript 5, S. 19–20 & Skript 6, S. 19):",
      statements: [
        {
          text: "Die bisherigen kategorialen Einzeltypen (paranoid, schizoid, histrionisch usw.) werden durch eine dimensionale Schweregraddiagnostik (leicht, mittelgradig, schwer) ersetzt.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 19): Die enorme Überlappung und Komorbidität der alten Einzeltypen war der Hauptgrund für diesen Wechsel.",
        },
        {
          text: "Als einziger klassischer Typus bleibt das «Borderline-Muster» als optionale Zusatzspezifikation erhalten.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 19): Dies erfolgte insbesondere wegen der grossen klinischen und versorgungspraktischen Bedeutung der BPS.",
        },
        {
          text: "Das Stabilitätskriterium wird flexibilisiert: Eine Diagnose erfordert ein Muster über mindestens zwei Jahre (statt lebenslanger Unveränderlichkeit), wodurch Persönlichkeitsstörungen als veränderbar anerkannt werden.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 19–20): Damit wird auch die frühere Altersstarre aufgeweicht und Behandelbarkeit betont.",
        },
        {
          text: "In der ICD-11 muss zwingend sowohl das Selbst-Funktionieren als auch das zwischenmenschliche Funktionieren schwer beeinträchtigt sein; eines allein genügt nie.",
          correct: false,
          reason: "Falsch (Skript 5, S. 20): Definiert wird die Störung über Probleme im Funktionieren von Aspekten des Selbst UND/ODER zwischenmenschlichen Funktionsstörungen.",
        },
      ],
      explanation:
        "Dimensionale Schweregrad-Logik, Borderline-Muster als einzige Zusatzspezifikation, ≥ 2-Jahres-Stabilitätskriterium und Selbst- und/oder zwischenmenschliche Funktionsstörung bilden das ICD-11-Kernmodell (Skript 5, S. 19–20).",
      searchTerms: ["dimensionale Schweregraddiagnostik", "Stabilitätskriteriums", "2 Jahre", "Borderline"],
    },
    {
      id: "lz4-q07",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 20,
      pageLabel: "Skript 5 · S. 20",
      type: "single",
      prompt:
        "Welche beiden Kernbereiche bilden in der ICD-11 die Grundlage zur Einschätzung einer Persönlichkeitsstörung (Skript 5, S. 20)?",
      options: [
        "Intelligenzquotient und schulische Leistungsfähigkeit einerseits sowie berufliche Stabilität andererseits.",
        "Beeinträchtigungen im Funktionieren des Selbst und/oder zwischenmenschliche Funktionsstörungen.",
        "Anzahl bisheriger stationärer Aufenthalte einerseits sowie Vorliegen psychotischer Symptome andererseits.",
        "Ausmass an Angstsymptomen einerseits sowie Ausmass an vegetativen Schlafstörungen andererseits.",
        "Vorliegen kindlicher Traumata einerseits sowie genetische Belastung in der Familienanamnese andererseits.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 20) definiert das Kernkriterium der ICD-11-Persönlichkeitsstörung präzise über Funktionsbeeinträchtigungen des Selbst (Identität, Selbstwert, Selbsteinschätzung, Selbststeuerung) und/oder zwischenmenschliche Funktionsstörungen.",
      searchTerms: ["Aspekten des Selbst", "zwischenmenschliche Funktionsstörungen", "Selbststeuerung", "ICD-11"],
    },
    {
      id: "lz4-q08",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 21,
      pageLabel: "Skript 5 · S. 21–22",
      type: "single",
      prompt:
        "Welche epidemiologische Konstellation bei Persönlichkeitsstörungen trifft gemäss Skript 5 (S. 21–22) exakt zu?",
      options: [
        "Gesamtprävalenz ca. 1 %, Frauen insgesamt doppelt so häufig betroffen, Komorbidität unter 20 %.",
        "Gesamtprävalenz ~10 % (ausgeglichen); BPS ~1 % Bevölkerung, ~22 % stationär (~80 % w klinisch, dissoziale ~80 % m).",
        "Die Prävalenz von Persönlichkeitsstörungen nimmt mit steigendem Lebensalter stark exponentiell zu.",
        "Die Suizidrate ist bei der paranoiden PS am höchsten (~15 %) und bei der Borderline-PS am niedrigsten (< 1 %).",
        "Nur etwa 10 % der Patient:innen mit einer Persönlichkeitsstörung erfüllen Kriterien einer weiteren Persönlichkeitsstörung.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 21–22): PS gesamt ~10 % (ausgeglichenes Geschlechtsverhältnis gesamt, aber ~80 % dissoziale PS männlich & ~80 % klinische BPS weiblich — zugleich zweithäufigste PS in männlichen Gefängnissen); BPS ~1 % Bevölkerung, ~12 % ambulant, ~22 % stationär; Abnahme im Alter; Suizidrate BPS bis 10 % vs. paranoide PS < 1 %.",
      searchTerms: ["10%", "22%", "80 % dissoziale", "Suizidhäufigkeit"],
    },
    {
      id: "lz4-q09",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 22,
      pageLabel: "Skript 5 · S. 21–22",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Komorbidität, Settings und Suizidrisiko bei Persönlichkeitsstörungen (Skript 5, S. 21–22):",
      statements: [
        {
          text: "Psychische Komorbiditäten sind bei Persönlichkeitsstörungen eher selten (unter 25 %), da sie meist als isolierte Einzelstörung auftreten.",
          correct: false,
          reason: "Falsch (Skript 5, S. 22): Rund 65 % bei PS gesamt und ~85 % bei Borderline-PS weisen weitere psychische Komorbiditäten auf.",
        },
        {
          text: "In der ICD-10 erfüllen weniger als 10 % der Betroffenen mit einer Persönlichkeitsstörung gleichzeitig die Kriterien einer weiteren Persönlichkeitsstörung.",
          correct: false,
          reason: "Falsch (Skript 5, S. 22): Rund 50 % erfüllen gleichzeitig mindestens eine weitere PS — genau diese Überlappung stützt den Übergang zur dimensionalen ICD-11-Diagnostik.",
        },
        {
          text: "Obwohl die klinisch behandelte Borderline-Population zu rund 80 % weiblich ist, stellt die BPS in männlichen Justizvollzugsanstalten die zweithäufigste Persönlichkeitsstörung dar.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 21–22): Geschlechts- und Setting-Effekte verzerren klinische Stichproben stark (Frauen eher in Kliniken, Männer eher im Strafvollzug).",
        },
        {
          text: "Das Suizidrisiko ist über alle Persönlichkeitsstörungen hinweg gleich hoch (durchwegs unter 1 %).",
          correct: false,
          reason: "Falsch (Skript 5, S. 21): Bei der Borderline-PS liegt die Suizidrate bei bis zu 10 % (im Gegensatz zu < 1 % bei der paranoiden PS).",
        },
      ],
      explanation:
        "65 % / 85 % Komorbidität, 50 % Doppel-PS, Setting-Verzerrung (Klinik vs. Gefängnis) und bis zu 10 % Suizidrate bei BPS sind zentrale Fakten aus Skript 5 (S. 21–22).",
      searchTerms: ["65 %", "85 %", "50%", "Gefängnisinsassen"],
    },
    {
      id: "lz4-q10",
      goalId: "lz-4-ps",
      unitId: "persoenlichkeit",
      skriptNum: 5,
      pageStart: 23,
      pageLabel: "Skript 5 · S. 23",
      type: "single",
      prompt:
        "Ein bislang psychisch unauffälliger 48-jähriger Ingenieur entwickelt nach einem schweren Verkehrsunfall mit Frontallappenverletzung ausgeprägte Impulsivität, Taktlosigkeit und emotionale Labilität. Welche diagnostische Einordnung ist gemäss Skript 5 (S. 23) korrekt?",
      options: [
        "F60.30 Emotional-instabile Persönlichkeitsstörung, impulsiver Typ (später Beginn).",
        "F07 Organische Persönlichkeitsstörung aufgrund einer Schädigung des Gehirns.",
        "F62.0 Andauernde Persönlichkeitsänderung nach schwerer psychischer Extrembelastung.",
        "F60.2 Dissoziale Persönlichkeitsstörung mit sekundärer neurologischer Komorbidität.",
        "F61.0 Kombinierte Persönlichkeitsstörung mit vorwiegend impulsiven Merkmalen.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 23) trennt klar: Entsteht eine Persönlichkeitsveränderung im Erwachsenenalter durch Hirnschädigung/-erkrankung, liegt eine organische Persönlichkeitsstörung (F07) vor — NICHT F60 und nicht F62 (letzteres gilt für psychische Extrembelastungen wie Folter/KZ ohne direkte Hirnschädigung).",
      searchTerms: ["F07", "F62", "organischen Persönlichkeitsstörung", "Extrembelastung"],
    },

    // =========================================================================
    // LZ 4.2: Schizophrenie (Skript 5 S. 26–53 + Skript 6 S. 20) — 10 Fragen
    // =========================================================================
    {
      id: "lz4-q11",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 30,
      pageLabel: "Skript 5 · S. 30–32",
      type: "match",
      prompt:
        "Ordnen Sie jedes psychopathologische Konzept aus dem Schizophrenie-Kapitel (Skript 5, S. 30–32) der treffenden Beschreibung zu.",
      pairs: [
        {
          left: "Übergeordneter Sammelbegriff für schwere psychische Zustände mit tiefgreifendem Realitätsverlust (kommt z. B. auch bei schwerer Depression, Manie oder Substanzintoxikation vor).",
          right: "Psychose (Oberbegriff)",
        },
        {
          left: "Veränderungen im Ablauf und der Struktur des Denkens — also WIE gedacht wird (z. B. Zerfahrenheit, Gedankenabreissen, Neologismen).",
          right: "Formale Denkstörungen",
        },
        {
          left: "Unkorrigierbare, mit subjektiver Gewissheit vertretene Fehlüberzeugungen — also WAS gedacht wird (z. B. Verfolgungs- oder Beziehungsideen).",
          right: "Inhaltliche Denkstörungen (Wahn)",
        },
        {
          left: "Sinneswahrnehmungen ohne entsprechenden äusseren Reiz, die für die betroffene Person reale Wahrnehmungsqualität besitzen.",
          right: "Halluzinationen",
        },
        {
          left: "Aufhebung der Grenze zwischen eigenem Selbst und Umwelt (z. B. Gedankenausbreitung, Gedankeneingebung, Fremdbeeinflussung).",
          right: "Ich-Störungen",
        },
        {
          left: "Verminderung oder Verlust normaler psychischer Funktionen wie Antrieb, sprachliche Ausdruckskraft, affektive Schwingungsfähigkeit oder Genussfähigkeit.",
          right: "Negativsymptomatik",
        },
      ],
      options: [
        "Psychose (Oberbegriff)",
        "Formale Denkstörungen",
        "Inhaltliche Denkstörungen (Wahn)",
        "Halluzinationen",
        "Ich-Störungen",
        "Negativsymptomatik",
      ],
      explanation:
        "Skript 5 (S. 30–32) grenzt Psychose (Oberbegriff) von der spezifischen Diagnose Schizophrenie sowie die zentralen Symptomdomänen (WIE = formal, WAS = inhaltlich/Wahn, Sinneswahrnehmung ohne Reiz = Halluzination, Ich-Umwelt-Grenze = Ich-Störung) klar ab.",
      searchTerms: ["Realitätsbezugs", "WIE denkt", "WAS denkt", "Halluzinationen"],
    },
    {
      id: "lz4-q12",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 31,
      pageLabel: "Skript 5 · S. 31",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Beispiel exakt einem der fünf Kernphänomene der Negativsymptomatik bzw. dem abzugrenzenden psychomotorischen Phänomen (Skript 5, S. 31 & 40) zu.",
      pairs: [
        {
          left: "Extrem wortkarge, inhaltsarme Antworten mit verlängerter Antwortlatenz und kaum spontaner Sprachproduktion.",
          right: "Alogie (verminderte Expressivität)",
        },
        {
          left: "Starre Mimik, monotone Stimmlage und fehlende Gestik — unabhängig davon, ob im Inneren Gefühle vorhanden sind.",
          right: "Affektverflachung (verminderte Expressivität)",
        },
        {
          left: "Verlust der Fähigkeit, Freude oder Genuss bei früher angenehmen Aktivitäten zu erleben.",
          right: "Anhedonie (vermindertes Erleben)",
        },
        {
          left: "Fehlendes inneres Bedürfnis nach sozialen Kontakten und dauerhafter Rückzug aus Beziehungen.",
          right: "Asozialität (vermindertes Erleben)",
        },
        {
          left: "Ausgeprägter Mangel an Eigeninitiative, Zielverfolgung und Ausdauer bei alltäglichen Aufgaben.",
          right: "Avolition (vermindertes Erleben)",
        },
        {
          left: "Ausgeprägte psychomotorische Erstarrung mit fehlender Reaktion auf die Umgebung und aufgehobener Spontanbewegung sowie Sprachlosigkeit bei erhaltenem Bewusstsein.",
          right: "Katatoner Stupor",
        },
      ],
      options: [
        "Alogie (verminderte Expressivität)",
        "Affektverflachung (verminderte Expressivität)",
        "Anhedonie (vermindertes Erleben)",
        "Asozialität (vermindertes Erleben)",
        "Avolition (vermindertes Erleben)",
        "Katatoner Stupor",
      ],
      explanation:
        "Skript 5 (S. 31) trennt verminderte Expressivität (Alogie, Affektverflachung — nach aussen sichtbar, nicht zwingend auf das innere Erleben bezogen!) von vermindertem Erleben (Anhedonie, Asozialität, Avolition).",
      searchTerms: ["Negativsymptomatik", "Verminderte Expressivität", "Vermindertes Erleben", "Avolition"],
    },
    {
      id: "lz4-q13",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 36,
      pageLabel: "Skript 5 · S. 36",
      type: "single",
      prompt:
        "Welche Kriterienkombination muss nach ICD-10 (Skript 5, S. 36) erfüllt sein, damit die Diagnose einer Schizophrenie (F20) gestellt werden darf?",
      options: [
        "Mindestens 1 eindeutiges Symptom aus Gruppen 1–4 ODER 2 aus 5–8 über ≥ 1 Monat ohne organische/Substanzursache.",
        "Mindestens 3 Symptome aus den Gruppen 1–4 UND mindestens 3 aus den Gruppen 5–8 über mindestens 6 Monate ununterbrochen.",
        "Bereits ein einmaliges kurzes Stimmenhören über 48 Stunden genügt, sofern keine Depression vorliegt.",
        "Ausschliesslich Negativsymptomatik über 2 Wochen reicht aus, wenn zusätzlich eine positive Familienanamnese besteht.",
        "Mindestens 2 Symptome der Gruppen 1–4 über mindestens 1 Woche, auch wenn eine akute Amphetaminintoxikation vorliegt.",
      ],
      answer: 0,
      explanation:
        "Skript 5 (S. 36): ICD-10-Regel für F20 — mind. 1 eindeutiges Symptom aus Gruppen 1–4 (Ich-Störungen, Beeinflussungswahn, kommentierende/dialogische Stimmen, bizarrer Wahn) ODER mind. 2 aus Gruppen 5–8 (anhaltende Halluzinationen, Gedankenabreissen/Zerfahrenheit, Katatonie, Negativsymptomatik), fast ständig ≥ 1 Monat, keine hirnorganische Ursache/Intoxikation/Entzug.",
      searchTerms: ["Gruppen 1–4", "Gruppen 5-8", "eines Monats", "Intoxikation"],
    },
    {
      id: "lz4-q14",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 38,
      pageLabel: "Skript 5 · S. 38–42",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Zustandsbild dem passenden Schizophrenie-Subtyp bzw. der verwandten Diagnose nach ICD-10 (F20.0–F21, Skript 5 S. 38–42) zu.",
      pairs: [
        {
          left: "Verfolgungswahn und kommentierende Stimmen dominieren das Bild; Affekt- und Antriebsstörungen stehen deutlich im Hintergrund.",
          right: "F20.0 Paranoide Schizophrenie",
        },
        {
          left: "Früher Beginn (meist Jugend/junges Erwachsenenalter), läppisch-verflachter Affekt, zerfahrener Gedankengang und bizarres Verhalten dominieren vor Wahn/Halluzinationen.",
          right: "F20.1 Hebephrene Schizophrenie",
        },
        {
          left: "Ausgeprägte psychomotorische Phänomene wie Stupor, Negativismus, Haltungsstereotypien oder wächserne Biegsamkeit stehen im Vordergrund.",
          right: "F20.2 Katatone Schizophrenie",
        },
        {
          left: "Die allgemeinen Diagnosekriterien von F20 sind erfüllt, aber die Symptomatik passt weder eindeutig in einen einzelnen Subtyp noch überwiegt eine einzelne Kategorie klar.",
          right: "F20.3 Undifferenzierte Schizophrenie",
        },
        {
          left: "Über mindestens zwei Jahre exzentrisches Verhalten, magisches Denken, sozialer Rückzug und gelegentliche illusionäre Verkennungen, ohne dass jemals die vollen Kriterien einer Schizophrenie erfüllt sind.",
          right: "F21 Schizotype Störung",
        },
      ],
      options: [
        "F20.0 Paranoide Schizophrenie",
        "F20.1 Hebephrene Schizophrenie",
        "F20.2 Katatone Schizophrenie",
        "F20.3 Undifferenzierte Schizophrenie",
        "F21 Schizotype Störung",
      ],
      explanation:
        "Skript 5 (S. 38–42): F20.0 (häufigste Form: Wahn + Stimmen), F20.1 (Desorganisation/läppischer Affekt, junger Beginn), F20.2 (Motorik: Stupor/wächserne Biegsamkeit/Erregung) und F20.3 (Mischbild ohne Dominanz eines Subtyps) sind die vier prüfungsrelevanten Subtypen.",
      searchTerms: ["F20.0", "F20.1", "F20.2", "F20.3", "wächsernde Biegsamkeit"],
    },
    {
      id: "lz4-q15",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 44,
      pageLabel: "Skript 5 · S. 44",
      type: "single",
      prompt:
        "Welche zentrale Änderung bringt die ICD-11 bei der Diagnostik der Schizophrenie im Vergleich zur ICD-10 (Skript 5, S. 44)?",
      options: [
        "Die klassischen Subtypen (paranoid, hebephren, kataton) werden beibehalten und um vier weitere Untertypen ergänzt.",
        "Subtypen entfallen zugunsten von Verlaufs-/Symptomspezifikatoren; neu gelten ≥ 2 von 7 Kernsymptomen über ≥ 1 Monat.",
        "Das Mindestzeitkriterium wird von einem Monat auf sechs Monate erhöht, um die Diagnose an das DSM-5 anzugleichen.",
        "Halluzinationen und Wahn gehören in der ICD-11 nicht mehr zu den Kernsymptomen der Schizophrenie.",
        "Bei Vorliegen einer einzigen Ich-Störung genügt in der ICD-11 weiterhin bereits 1 Symptom für die Diagnose.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 44): Die ICD-11 schafft die instabilen Subtypen ab, verlangt neu mind. 2 von 7 Kernsymptomen (davon mind. 1 aus Wahn, Halluzinationen, formale Denkstörungen, Ich-Störungen) über ≥ 1 Monat (abschwächend für Schneider-Erstrangsymptome) und führt Verlaufs- sowie 6 dimensionale Symptomspezifikatoren ein.",
      searchTerms: ["Schneider", "Erstrangssymptome", "Mindestens zwei", "Verlaufsspezifikatioren"],
    },
    {
      id: "lz4-q16",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 32,
      pageLabel: "Skript 5 · S. 31–34",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Symptomverständnis und dimensionalem Kontinuum psychotischer Erfahrungen (Skript 5, S. 31–34):",
      statements: [
        {
          text: "Affektverflachung als Teil der verminderten Expressivität beschreibt das nach aussen gezeigte Ausdrucksverhalten und bedeutet nicht automatisch, dass die Person innerlich nichts empfindet.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 31): Verminderte Expressivität ist ausdrücklich nicht auf das innere Erleben bezogen.",
        },
        {
          text: "Nach dem Kontinuumsmodell (z. B. Freeman) kommen misstrauisch-paranoide Gedanken ausschliesslich bei klinisch manifesten Psychosen vor und fehlen in der Allgemeinbevölkerung fast völlig.",
          correct: false,
          reason: "Falsch (Skript 5, S. 33): Misstrauisch-paranoide Gedanken treten auf einer Pyramide auch bei rund 30–40 % der Allgemeinbevölkerung in abgeschwächter Form auf.",
        },
        {
          text: "Stimmenhören kommt ausschliesslich bei der Schizophrenie vor und tritt bei psychisch gesunden Menschen niemals auf.",
          correct: false,
          reason: "Falsch (Skript 5, S. 34): Auch ein Teil psychisch gesunder Menschen erlebt gelegentlich Stimmenhören (z. B. beim Einschlafen, unter Extremstress oder Trauer), meist ohne Leidensdruck/Beeinträchtigung.",
        },
        {
          text: "Eine Halluzination unterscheidet sich von einer Illusion dadurch, dass bei der Halluzination gar kein äusserer Sinnesreiz vorliegt, während bei der Illusion ein realer Reiz verkannt wird.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 32): Halluzination = Wahrnehmung ohne äusseren Reiz.",
        },
      ],
      explanation:
        "Expressivität vs. Erleben, Kontinuum paranoider Kognitionen (Freeman) und die Abgrenzung Halluzination vs. Illusion prägen ein modernes Psychoseverständnis (Skript 5, S. 31–34).",
      searchTerms: ["Halluzinationen", "Freeman", "30–40 %", "nicht auf das Erleben bezogen"],
    },
    {
      id: "lz4-q17",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 48,
      pageLabel: "Skript 5 · S. 48 (+ Skript 6 · S. 20)",
      type: "single",
      prompt:
        "Wie definiert die Meta-Analyse von Molstrom et al. (2022; Skript 5 S. 48 & Skript 6 S. 20) vollständige «Recovery» bei Schizophrenie, und wie hoch ist der Anteil der Betroffenen, die sie erreichen?",
      options: [
        "Ausschliesslich das Fehlen von Positivsymptomen über vier Wochen — erreicht von ca. 80 %.",
        "Klinische UND soziale Remission (mind. eine Komponente ≥ 2 Jahre) — erreicht von ca. 24,2 %.",
        "Vollständige Medikamentenfreiheit über zehn Jahre ohne Rückfall — erreicht von unter 2 %.",
        "Blosse Entlassung aus der stationären Akutbehandlung in den Alltag — erreicht von ca. 59,7 %.",
        "Fehlen von Negativsymptomatik bei weiter bestehendem Restwahn — erreicht von ca. 40,3 %.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 48) & Skript 6 (S. 20): Molstrom et al. (2022) finden 24,2 % Recovery (klinische + soziale Remission, mind. eine Komponente ≥ 2 J.), 59,7 % mit moderater/guter Entwicklung gesamt (günstiger Verlauf) und 40,3 % mit schwerem/chronisch beeinträchtigtem Verlauf.",
      searchTerms: ["Recovery", "Molstrom", "24.2%", "two years"],
    },
    {
      id: "lz4-q18",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 52,
      pageLabel: "Skript 5 · S. 52",
      type: "single",
      prompt:
        "Welche Aussage zur Epidemiologie der Schizophrenie (Prävalenz, Geschlechterverteilung, Erkrankungsgipfel) entspricht Skript 5 (S. 52) exakt?",
      options: [
        "Lebenszeitprävalenz 0,7–1 % (~50:50); Männer erkranken etwas früher, Frauen zeigen einen 2. Gipfel (30–39 J.).",
        "Die Lebenszeitprävalenz liegt bei 5–7 % und ist in westlichen Industrieländern viermal höher als in anderen Weltregionen.",
        "Frauen erkranken im Mittel zehn Jahre früher als Männer und machen rund 75 % aller Schizophrenie-Diagnosen aus.",
        "Der typische Erkrankungsgipfel liegt bei beiden Geschlechtern erst zwischen dem 45. und 55. Lebensjahr.",
        "Männer zeigen einen zweiten späten Erkrankungsgipfel nach dem 50. Lebensjahr, während Frauen ausschliesslich vor dem 20. Lebensjahr erkranken.",
      ],
      answer: 0,
      explanation:
        "Skript 5 (S. 52): Lebenszeitprävalenz 0,7–1 % (kultur-/herkunftsunabhängig), Geschlechterverhältnis ~50:50 (Männer leicht häufiger/früher: Gipfel 20–25 bzw. Median 20–29 J.; Frauen 1. Gipfel 20–29 J. + 2. Gipfel 30–39 J.).",
      searchTerms: ["0.7-1 %", "20-25 Jahre", "zweite bei 30-39", "Kultur und Herkunft"],
    },
    {
      id: "lz4-q19",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 50,
      pageLabel: "Skript 5 · S. 50 & 53",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu Komorbiditäten, körperlichen Risiken und Differenzialdiagnostik bei Schizophrenie (Skript 5, S. 50 & 53):",
      statements: [
        {
          text: "Eine substanzinduzierte Psychose (z. B. durch Cannabis, Stimulanzien) lässt sich im akuten Querschnitt oft kaum von einer Schizophrenie unterscheiden, sodass eine Verlaufsbeobachtung nach Abstinenz entscheidend ist.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 50): Erst der Längsschnittverlauf zeigt, ob die Psychose nach Substanzabbau abklingt oder persistiert.",
        },
        {
          text: "Die Komorbidität mit Substanzkonsumstörungen (ca. 40–57 %) sowie depressiven Symptomen ist bei Schizophrenie ausgesprochen hoch.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 53): Substanzkonsum (v. a. Nikotin, Cannabis, Alkohol) und Depressionen zählen zu den häufigsten Komorbiditäten.",
        },
        {
          text: "Etwa 4,9 % der Menschen mit Schizophrenie versterben durch Suizid, und zusätzlich tragen metabolische sowie kardiovaskuläre Erkrankungen zu einer verkürzten Lebenserwartung bei.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 53): Sowohl Suizidalität (~4,9 %) als auch somatisch-metabolische Risiken (u. a. Lebensstil & Antipsychotika-Nebenwirkungen) sind klinisch hochrelevant.",
        },
        {
          text: "Nach der Meta-Analyse von Molstrom et al. (2022) verlaufen über 90 % aller Schizophrenien unaufhaltsam degenerativ ohne Chance auf soziale Erholung.",
          correct: false,
          reason: "Falsch (Skript 5, S. 48): Knapp 60 % (59,7 %) zeigen ein moderates bis gutes Outcome, 24,2 % erreichen vollständige Recovery, während 40,3 % schwer beeinträchtigt bleiben.",
        },
      ],
      explanation:
        "Längsschnitt-Differenzialdiagnose, hohe Sucht-/Depressionskomorbidität, Suizid- (~4,9 %) & metabolisches Risiko sowie realistische Verlaufsprognosen (Molstrom) bilden den Abschluss von LZ 4.2.",
      searchTerms: ["Verlaufsbeobachtung", "57 %", "4.9 %", "Metabolische Erkrankungen"],
    },
    {
      id: "lz4-q20",
      goalId: "lz-4-schiz",
      unitId: "schizophrenie",
      skriptNum: 5,
      pageStart: 48,
      pageLabel: "Skript 5 · S. 36 & 50",
      type: "single",
      prompt:
        "Ein 24-jähriger Patient zeigt seit drei Wochen erstmals Verfolgungswahn, kommentierende Stimmen und gedrückte Stimmung. Welche differenzialdiagnostische Konsequenz ergibt sich nach ICD-10 unmittelbar?",
      options: [
        "Da bereits zwei Erstrangsymptome vorliegen, ist die Diagnose F20.0 Paranoide Schizophrenie nach 3 Wochen endgültig gesichert.",
        "Das 1-Monats-Kriterium von F20 fehlt noch; vorläufig sind u. a. F23, F32.3, schizoaffektive und organische Ursachen zu prüfen.",
        "Wegen der gedrückten Stimmung ist jede psychotische Diagnose ausgeschlossen und es darf nur F32.1 kodiert werden.",
        "Ab einer Dauer von zwei Wochen wird in der ICD-10 automatisch eine hebephrene Schizophrenie (F20.1) vergeben.",
        "Bei erstmaligem Auftreten im Alter von 24 Jahren ist eine Schizophrenie altersbedingt unwahrscheinlich und eine Demenz abzuklären.",
      ],
      answer: 1,
      explanation:
        "In der ICD-10 (Skript 5, S. 36 & 50) erfordert F20 eine Mindestdauer von ≥ 1 Monat. Bei 3 Wochen Dauer stehen akute vorübergehende psychotische Störungen (F23), affektive Psychosen, schizoaffektive Störungen sowie organische/substanzinduzierte Ursachen im differenzialdiagnostischen Vordergrund.",
      searchTerms: ["eines Monats", "Verlaufsbeobachtung", "F20", "Differenzialdiagnose"],
    },

    // =========================================================================
    // LZ 4.3: Demenz / Neurokognitive Störungen (Skript 5 S. 55–70 + Skript 6 S. 17/21) — 10 Fragen
    // =========================================================================
    {
      id: "lz4-q21",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 59,
      pageLabel: "Skript 5 · S. 59 (+ Skript 6 · S. 17)",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zu den allgemeinen diagnostischen Kriterien einer Demenz nach ICD-10 (Skript 5, S. 59):",
      statements: [
        {
          text: "Es liegt eine Abnahme höherer kortikaler Funktionen (insbesondere Gedächtnis und Denken/Urteilsvermögen) vor, die das Alltagsleben deutlich beeinträchtigt.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 59): Gedächtnisabnahme (v. a. Neugedächtnis) plus Beeinträchtigung weiterer kognitiver Funktionen mit Alltagsrelevanz.",
        },
        {
          text: "Für eine gesicherte Demenzdiagnose muss die Symptomatik mindestens sechs Monate lang bestehen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 59): Das > 6-Monate-Kriterium grenzt die Demenz gegen akute, vorübergehende Zustände ab.",
        },
        {
          text: "Im Unterschied zum akuten Delir ist das Bewusstsein bei einer reinen Demenz ausdrücklich nicht getrübt.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 59 & 69): Klares Bewusstsein ist ein zentrales Definitionsmerkmal der Demenz; Bewusstseinstrübung spricht für ein Delir.",
        },
        {
          text: "Veränderungen der emotionalen Kontrolle, des Sozialverhaltens oder der Motivation können den kognitiven Einbussen begleiten oder sogar vorausgehen.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 59): Genau dieser Hinweis verhindert, dass frühe Demenzen vorschnell allein als Depression oder Charakterveränderung abgetan werden.",
        },
      ],
      explanation:
        "Abnahme kortikaler Funktionen, klares Bewusstsein, Mindestdauer > 6 Monate und mögliche emotionale/motivationale Vorläufer bilden die vier Pfeiler der ICD-10-Demenzdefinition (Skript 5, S. 59).",
      searchTerms: ["Was ist eine Demenz", "Bewusstsein ist nicht getrübt", ">6 Monate", "emotionalen Kontrolle"],
    },
    {
      id: "lz4-q22",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 62,
      pageLabel: "Skript 5 · S. 62 (+ Skript 6 · S. 21)",
      type: "single",
      prompt:
        "Wie verändert sich die klassifikatorische Verortung von Demenzen beim Übergang von der ICD-10 zur ICD-11 (Skript 5, S. 62)?",
      options: [
        "Demenzen werden vollständig aus dem Psychiatriekapitel entfernt und ausschliesslich im Kapitel für Altersschwäche geführt.",
        "Doppelverortung in Kapitel 06 (psychopathologisches Syndrom) und Kapitel 08 (Nervensystem/Biomarker).",
        "Alzheimer-Demenz und vaskuläre Demenz werden in der ICD-11 zu einer einzigen ungeteilten Diagnose zusammengelegt.",
        "Das Kriterium der Alltagsbeeinträchtigung entfällt in der ICD-11, sodass bereits normales altersbedingtes Vergessen als Demenz gilt.",
        "In der ICD-11 wird das Delir abgeschafft und als akute Form der Alzheimer-Demenz klassifiziert.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 62): Die ICD-11 führt die Doppelverortung ein — Kapitel 06 (Neurokognitive Störungen: psychopathologisches Syndrom/Funktionsbeeinträchtigung) UND Kapitel 08 (Erkrankungen des Nervensystems: Ätiologie, Biomarker, Pathophysiologie).",
      searchTerms: ["Neurokognitive Störungen", "Kapitel 06", "Kapitel 08", "Biomarker"],
    },
    {
      id: "lz4-q23",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 63,
      pageLabel: "Skript 5 · S. 63–65",
      type: "match",
      prompt:
        "Ordnen Sie jedes klinische Verlaufs- oder Stadienbild der passenden Demenzform, dem Schweregrad bzw. der Differenzialdiagnose (Skript 5, S. 63–65) zu.",
      pairs: [
        {
          left: "Schleichender Beginn mit Kurzzeitgedächtnisstörungen, Wortfindungsproblemen und Schwierigkeiten bei komplexen Aufgaben (z. B. Finanzen), bei noch weitgehend erhaltener Selbstständigkeit.",
          right: "Leichte Alzheimer-Demenz",
        },
        {
          left: "Zunehmende zeitliche und örtliche Desorientiertheit, Verlust alltagspraktischer Fähigkeiten (Ankleiden, Kochen) und Angewiesensein auf regelmässige Unterstützung.",
          right: "Mittelgradige Alzheimer-Demenz",
        },
        {
          left: "Stufenförmige Verschlechterung nach wiederholten kleinen Hirninfarkten infolge durchblutungsbedingter Gefässerkrankungen bzw. Hypertonie, oft mit fokal-neurologischen Zeichen.",
          right: "Vaskuläre Demenz",
        },
        {
          left: "Akut innerhalb von Stunden bis Tagen einsetzende Desorientiertheit, schwankende Aufmerksamkeit und deutliche Bewusstseinstrübung (z. B. bei Infekt oder Medikamenten).",
          right: "Delir (akuter Verwirrtheitszustand)",
        },
        {
          left: "Rasch aufgetretene, subjektiv stark beklagte Gedächtnis- und Konzentrationsstörungen im Rahmen tiefer Niedergeschlagenheit, häufig mit «Ich weiss es nicht»-Antworten und guter Rückbildung nach Behandlung.",
          right: "Depressive Pseudodemenz",
        },
      ],
      options: [
        "Leichte Alzheimer-Demenz",
        "Mittelgradige Alzheimer-Demenz",
        "Vaskuläre Demenz",
        "Delir (akuter Verwirrtheitszustand)",
        "Depressive Pseudodemenz",
      ],
      explanation:
        "Skript 5 (S. 63–65 & 69) kontrastiert den schleichenden Verlauf der Alzheimer-Stadien, den kumulativen Infarktmechanismus der vaskulären Demenz und das akut fluktuierende, bewusstseinsgetrübte Delir.",
      searchTerms: ["Leichte Alzheimer Demenz", "Mittelgradige Alzheimer Demenz", "Vaskuläre Demenz", "Delir"],
    },
    {
      id: "lz4-q24",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 65,
      pageLabel: "Skript 5 · S. 63 & 65",
      type: "single",
      prompt:
        "Welche pathophysiologische Ursache liegt einer vaskulären Demenz (F01) gemäss Skript 5 (S. 65) zugrunde?",
      options: [
        "Eine akute Infektion der Hirnhäute mit rasch einsetzender Bewusstseinstrübung.",
        "Kumulierende Hirninfarzierungen infolge von Gefässerkrankungen bzw. arterieller Hypertonie.",
        "Ein isolierter Vitamin-B12-Mangel, der nach Substitution stets vollständig verschwindet.",
        "Eine primäre Degeneration ausschliesslich des Kleinhirns ohne Beteiligung der Grosshirnrinde.",
        "Eine angeborene genetische Stoffwechselstörung, die bereits im Jugendalter zu Demenz führt.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 65): Die vaskuläre Demenz entsteht durch Hirninfarzierungen bei Gefässerkrankungen (u. a. arterielle Hypertonie); die oft kleinen Infarkte addieren sich kumulativ (daher typischerweise stufenförmiger Verlauf im späteren Lebensalter).",
      searchTerms: ["Infarzierung", "Hypertonie", "kumulieren", "Vaskuläre Demenz"],
    },
    {
      id: "lz4-q25",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 66,
      pageLabel: "Skript 5 · S. 66",
      type: "single",
      prompt:
        "Welche epidemiologische Aussage zu Häufigkeit, Altersverlauf und Ursachenverteilung von Demenzen stimmt mit Skript 5 (S. 66) überein?",
      options: [
        "Die Prävalenz steigt ab dem 65. Lebensjahr linear um ca. 1 % pro Dekade; Männer sind deutlich häufiger betroffen als Frauen.",
        "Exponentielle Zunahme (80–84 J.: 13–16 %), Frauen häufiger; 60–80 % Alzheimer, 5–10 % vaskulär.",
        "Vaskuläre Demenzen machen 60–80 % aller Fälle aus, während die Alzheimer-Krankheit nur 5–10 % erklärt.",
        "Bei 80- bis 84-Jährigen liegt die Demenzprävalenz bereits bei über 60 % der Bevölkerung.",
        "Die Alzheimer-Demenz betrifft überwiegend 40- bis 60-Jährige und nimmt im hohen Alter wieder ab.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 66): Exponentielle Zunahme mit dem Alter (13–16 % bei 80–84 J.), Frauen häufiger betroffen (u. a. höhere Lebenserwartung); Ursachen: 60–80 % Alzheimer-Krankheit, 5–10 % vaskuläre Demenz (häufig auch Mischformen).",
      searchTerms: ["Exponentielle Zunahme", "13-16%", "60-80%", "5-10%"],
    },
    {
      id: "lz4-q26",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 69,
      pageLabel: "Skript 5 · S. 69–70",
      type: "kprim",
      prompt:
        "Beurteilen Sie folgende Aussagen zur Differenzialdiagnostik bei Verdacht auf eine Demenz (Skript 5, S. 69–70):",
      statements: [
        {
          text: "Eine schwere Depression im Alter kann kognitive Einbussen vortäuschen («depressive Pseudodemenz»), die sich bei wirksamer Depressionsbehandlung zurückbilden.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 69): Anders als bei Alzheimer klagen Depressive oft selbst stark über ihr schlechtes Gedächtnis und antworten typischerweise «Ich weiss es nicht», statt Defizite zu überspielen.",
        },
        {
          text: "Weniger als 1 % aller Demenzsyndrome beruhen auf potenziell reversiblen Ursachen, sodass eine somatische Labor- und Bildgebungsabklärung meist entbehrlich ist.",
          correct: false,
          reason: "Falsch (Skript 5, S. 70): Bis zu 10 % der Demenzsyndrome sind potenziell reversibel (z. B. Vitamin-B12-Mangel, Normaldruck-Hydrozephalus) und erfordern eine sorgfältige somatische Abklärung.",
        },
        {
          text: "Im Vergleich zur Alzheimer-Demenz setzt ein Delir meist akut (Stunden bis Tage) ein und geht mit Bewusstseinstrübung sowie rasch schwankendem Tagesverlauf einher.",
          correct: true,
          reason: "Korrekt (Skript 5, S. 69): Akuter Beginn + Bewusstseinstrübung + Fluktuation sind die Leitsignale des Delirs.",
        },
        {
          text: "Wenn eine ältere Person an einer Demenz leidet, ist das gleichzeitige Auftreten eines Delirs (z. B. bei Harnwegsinfekt) diagnostisch ausgeschlossen.",
          correct: false,
          reason: "Falsch (Skript 5, S. 69): Eine vorbestehende Demenz ist sogar einer der wichtigsten Risikofaktoren für ein aufgepfropftes Delir!",
        },
      ],
      explanation:
        "Abgrenzung gegen depressive Pseudodemenz, Delir (inkl. Delir bei Demenz) und ~10 % reversible Ursachen sind die klinisch wichtigsten Prüfpunkte von LZ 4.3 (Skript 5, S. 69–70).",
      searchTerms: ["Pseudodemenz", "Delir", "10%", "Normaldruck-Hydrozephalus", "Vitamin-B12-Mangel"],
    },
    {
      id: "lz4-q27",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 69,
      pageLabel: "Skript 5 · S. 69",
      type: "single",
      prompt:
        "Ein 74-jähriger Patient kommt in Begleitung seiner Frau: Seit drei Monaten ziehe er sich zurück, klage selbst verzweifelt «Mein Kopf funktioniert nicht mehr, ich vergesse alles!» und antworte bei Merkfähigkeitstests rasch «Weiss ich nicht», zeigt aber nach Ermutigung überraschend intakte Erinnerungsleistungen. Was liegt differenzialdiagnostisch am ehesten nahe?",
      options: [
        "Fortgeschrittene Alzheimer-Demenz (F00.1), weil das subjektive Klagen den kognitiven Verfall beweist.",
        "Depressive Pseudodemenz bei Altersdepression (antriebs-/konzentrationsbedingte Einbussen bei starkem Leidensdruck).",
        "Akutes Delir, weil ein schleichender Verlauf über drei Monate typisch für ein Delir ist.",
        "Vaskuläre Demenz, weil das Antwortverhalten «Weiss ich nicht» spezifisch für Hirninfarkte ist.",
        "Schizoide Persönlichkeitsstörung mit spätem Beginn im Rentenalter.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 69): Rascherer Beginn (Wochen/Monate), starkes eigenes Klagen über Gedächtnisprobleme, «Weiss-ich-nicht»-Antworten statt Fassadenwahrung/Konfabulation sowie Besserung bei Ermutigung sind klassische Hinweise auf eine depressive Pseudodemenz.",
      searchTerms: ["Pseudodemenz", "Depression", "Demenz", "Differenzialdiagnose"],
    },
    {
      id: "lz4-q28",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 70,
      pageLabel: "Skript 5 · S. 70",
      type: "single",
      prompt:
        "Welche Kombination nennt ausschliesslich potenziell REVERSIBLE (behandelbare) Ursachen eines Demenzsyndroms gemäss Skript 5 (S. 70)?",
      options: [
        "Alzheimer-Krankheit und fortgeschrittene Multiinfarkt-Demenz.",
        "Normaldruck-Hydrozephalus und schwerer Vitamin-B12-Mangel.",
        "Spätstadium der Parkinson-Demenz und genetische Chorea Huntington.",
        "Frontotemporale Degeneration und fortgeschrittene Lewy-Body-Demenz.",
        "Chronische Schizophrenie und anankastische Persönlichkeitsstörung.",
      ],
      answer: 1,
      explanation:
        "Skript 5 (S. 70) nennt ausdrücklich Normaldruck-Hydrozephalus und Vitamin-B12-Mangel als zentrale Beispiele für die bis zu 10 % potenziell reversiblen Demenzursachen.",
      searchTerms: ["10%", "Normaldruck-Hydrozephalus", "Vitamin-B12-Mangel", "reversibel"],
    },
    {
      id: "lz4-q29",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 63,
      pageLabel: "Skript 5 · S. 63",
      type: "single",
      prompt:
        "Wodurch unterscheiden sich F00.0 und F00.1 bei der Demenz bei Alzheimer-Krankheit in der ICD-10?",
      options: [
        "F00.0 bezeichnet die vaskuläre Form, F00.1 die rein degenerative Alzheimer-Form.",
        "F00.0 bezeichnet den frühen Beginn (< 65 Jahre), F00.1 den späten Beginn (≥ 65 Jahre).",
        "F00.0 bezeichnet eine leichte reversible Form, F00.1 eine schwere irreversible Form.",
        "F00.0 bezeichnet das Auftreten mit Delir, F00.1 das Auftreten ohne Delir.",
        "F00.0 wird nur bei Männern vergeben, F00.1 nur bei Frauen.",
      ],
      answer: 1,
      explanation:
        "In der ICD-10 (Skript 5, S. 63 & KP1-Lernziel) trennt die 4. Stelle bei F00 das Erkrankungsalter: F00.0 = Alzheimer-Demenz mit frühem Beginn (< 65 Jahre, rascherer Verlauf), F00.1 = mit spätem Beginn (≥ 65 Jahre, langsamerer Verlauf).",
      searchTerms: ["F00.0", "F00.1", "Alzheimer", "frühem Beginn"],
    },
    {
      id: "lz4-q30",
      goalId: "lz-4-demenz",
      unitId: "demenz",
      skriptNum: 5,
      pageStart: 59,
      pageLabel: "Skript 5 · S. 59, 66 & 70",
      type: "match",
      prompt:
        "Ordnen Sie jede klinisch-epidemiologische Kennzahl aus dem Demenzkapitel (Skript 5) ihrer exakten Bedeutung zu.",
      pairs: [
        {
          left: "Mindestdauer kognitiver Einbussen für eine gesicherte Demenzdiagnose nach ICD-10.",
          right: "Mehr als 6 Monate",
        },
        {
          left: "Anteil der Alzheimer-Krankheit an allen Demenzfällen.",
          right: "60–80 %",
        },
        {
          left: "Anteil der rein vaskulären Demenz an allen Demenzfällen.",
          right: "5–10 %",
        },
        {
          left: "Bevölkerungsprävalenz einer Demenz in der Altersgruppe der 80- bis 84-Jährigen.",
          right: "13–16 %",
        },
        {
          left: "Anteil der Demenzsyndrome mit potenziell reversibler, behandelbarer Ursache.",
          right: "Bis zu 10 %",
        },
        {
          left: "Ungefähre Bevölkerungsprävalenz einer Demenzerkrankung in der sehr hochaltrigen Altersgruppe ab 90 Jahren (massiver Anstieg gegenüber den 80- bis 84-Jährigen).",
          right: "Etwa 40–50 %",
        },
      ],
      options: [
        "Mehr als 6 Monate",
        "60–80 %",
        "5–10 %",
        "13–16 %",
        "Bis zu 10 %",
        "Etwa 40–50 %",
      ],
      explanation:
        "Diese fünf Kernwerte (Skript 5, S. 59, 66 & 70) decken Zeitkriterium, Ätiologieverteilung, Altersprävalenz und Reversibilität komplett ab.",
      searchTerms: [">6 Monate", "60-80%", "5-10%", "13-16%", "10%"],
    },

    // =========================================================================
    // LZ 4.4: Diagnostik-Synthese & Prüfungs-Q&A (Skript 6 S. 3–23) — 10 Fragen
    // =========================================================================
    {
      id: "lz4-q31",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 3,
      pageLabel: "Skript 6 · S. 3–5",
      type: "match",
      prompt:
        "Skript 6 (S. 3–5) stellt zentrale diagnostische Interviews bzw. Befundsysteme nach Zielgruppe und Einsatzbereich vor. Ordnen Sie jedes Verfahren korrekt zu.",
      pairs: [
        {
          left: "Ökonomisches, frei zugängliches (Open-Access) Kurzinterview für die häufigsten psychischen Störungen im Erwachsenenalter.",
          right: "Mini-DIPS",
        },
        {
          left: "Vollstrukturiertes Interview für grosse epidemiologische Studien (WHO-Tradition, Weiterentwicklung DIA-X-5).",
          right: "CIDI / DIA-X-5",
        },
        {
          left: "Spezifisches klinisches Interview zur vertieften Diagnostik von Persönlichkeitsstörungen (im Unterschied zu allgemeinen Achse-I-Verfahren).",
          right: "SKID-5-PD",
        },
        {
          left: "Verfahren speziell für das Säuglings-, Kleinkind- und Vorschulalter (0–6 Jahre).",
          right: "SIVA 0–6 / Baby-DIPS",
        },
        {
          left: "Etabliertes semistrukturiertes Verfahren für das Schulalter und die Adoleszenz.",
          right: "K-SADS / Kinder-DIPS",
        },
        {
          left: "Standardisiertes Dokumentationssystem im deutschsprachigen Raum zur strukturierten Erfassung des psychopathologischen Befunds (100 psychische und 40 somatische Merkmale).",
          right: "AMDP-System",
        },
      ],
      options: [
        "Mini-DIPS",
        "CIDI / DIA-X-5",
        "SKID-5-PD",
        "SIVA 0–6 / Baby-DIPS",
        "K-SADS / Kinder-DIPS",
        "AMDP-System",
      ],
      explanation:
        "Skript 6 (S. 3–5) ordnet Kurzinterviews (Mini-DIPS), vollstrukturierte Epidemiologie-Interviews (CIDI/DIA-X-5), PS-Spezialinterviews (SKID-5-PD) sowie Kinder-/Jugend- und Vorschulinterviews (K-SADS, Kinder-DIPS, DAWBA, MINI-KID, SIVA 0–6, Baby-DIPS) systematisch ein.",
      searchTerms: ["Mini-DIPS", "CIDI", "DIA-X-5", "K-SADS", "Baby-DIPS"],
    },
    {
      id: "lz4-q32",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 3,
      pageLabel: "Skript 6 · S. 3–5",
      type: "single",
      prompt:
        "Warum verbessern strukturierte bzw. semistandardisierte Interviews (wie Mini-DIPS oder SKID) die diagnostische Qualität gegenüber einer rein freien klinischen Urteilsbildung (Skript 6, S. 3–5)?",
      options: [
        "Weil sie die klinische Fachperson vollständig ersetzen und von medizinischen Laien ohne Training ausgewertet werden können.",
        "Weil sie die Reliabilität erhöhen, Bestätigungsfehler senken und Komorbiditäten systematisch aufdecken.",
        "Weil sie ausschliesslich biologische Marker messen und gar keine Fragen an die Patient:innen stellen.",
        "Weil sie grundsätzlich weniger Zeit benötigen als eine kurze freie Anamnese.",
        "Weil sie garantieren, dass keine Differenzialdiagnosen mehr abgewogen werden müssen.",
      ],
      answer: 1,
      explanation:
        "Strukturierte Interviews (Skript 6, S. 3–5) reduzieren kognitive Verzerrungen (z. B. voreilige Festlegung auf die erste Verdachtsdiagnose), sichern das Abprüfen aller Kriterien und decken Komorbiditäten systematisch auf.",
      searchTerms: ["Mini-DIPS", "strukturierte Interviews", "Reliabilität", "Komorbidität"],
    },
    {
      id: "lz4-q33",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 5,
      pageLabel: "Skript 6 · S. 4–5",
      type: "single",
      prompt:
        "Welches der folgenden diagnostischen Interviews gehört gemäss der Übersicht auf Skript 6 (S. 4–5) NICHT in den Kinder- und Jugendbereich, sondern in den Erwachsenenbereich?",
      options: [
        "K-SADS (semistrukturiertes Diagnostik-Interview)",
        "Kinder-DIPS (Diagnostisches Interview bei psychischen Störungen)",
        "DAWBA (Development and Well-Being Assessment)",
        "MINI-KID (Mini-International Neuropsychiatric Interview)",
        "SKID-5-CV (Strukturiertes Klinisches Interview für DSM-5)",
      ],
      answer: 4,
      explanation:
        "Skript 6 (S. 4–5): K-SADS, Kinder-DIPS, DAWBA, MINI-KID, DIPA, DISYPS-ILF, SIVA 0–6 und Baby-DIPS gehören zum Kinder-/Jugendbereich; das SKID-5 (CV/PD) ist das klassische Standardinterview für Erwachsene.",
      searchTerms: ["Kinder- und Jugendbereich", "DAWBA", "K-SADS", "MINI-KID", "SIVA"],
    },
    {
      id: "lz4-q34",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 8,
      pageLabel: "Skript 6 · S. 8 (+ Synthese Skript 3–5)",
      type: "single",
      prompt:
        "Welcher störungsübergreifende «rote Faden» kennzeichnet den Übergang von der ICD-10 zur ICD-11 quer durch fast alle KP1-Themenblöcke (Skript 1 & 3–6)?",
      options: [
        "Stärkere Betonung rein starrer Symptom-Abzählregeln und Abschaffung aller Schweregrad- und Verlaufsspecifier.",
        "Mehr Dimensionalität, Lebensspannen-Perspektive, Entstigmatisierung und klinisch neue Kategorien (z. B. kPTBS, BED, ARFID).",
        "Zusammenlegung aller psychischen Störungen in drei Grosskategorien (Neurose, Psychose, Organik).",
        "Verpflichtende Einführung von Blut- und Liquormarkern als Voraussetzung für jede psychische Diagnose.",
        "Strikte Trennung zwischen Störungen mit Beginn in der Kindheit und Störungen im Erwachsenenalter.",
      ],
      answer: 1,
      explanation:
        "Skript 1 (S. 55) und Skript 6 (S. 8): Über Depression, Angst, Zwang, Somatoform, Trauma, Sucht, Essstörungen, PS, Schizophrenie und Demenz hinweg prägen Dimensionalität/Specifier, Lifetime-Axis, Entstigmatisierung und neue praxisrelevante Diagnosen die ICD-11.",
      searchTerms: ["Unterschiede in der ICD-11", "Specifier", "dimensional", "Lebensspanne"],
    },
    {
      id: "lz4-q35",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 8,
      pageLabel: "Skript 6 · S. 8 (+ Skript 3–5)",
      type: "match",
      prompt:
        "Störungsübergreifender ICD-11-Querschnittstest: Ordnen Sie jede spezifische ICD-11-Änderung dem exakt passenden Störungsbereich zu.",
      pairs: [
        {
          left: "Wegfall von Haupt-/Zusatzkriterien zugunsten von 3 Symptomclustern plus Funktionsbeeinträchtigung beim Schweregrad.",
          right: "Depressive Störungen",
        },
        {
          left: "Wegfall des Kriteriums «medizinisch unerklärt»; Fokus auf übermässige symptombezogene Aufmerksamkeit und Besorgnis.",
          right: "Somatische Belastungsstörungen",
        },
        {
          left: "Entpathologisierung der akuten Schockreaktion (Kap. 24) und positive Neudefinition der Anpassungsstörung über Überbeschäftigung & Fehlanpassung.",
          right: "Belastungsassoziierte Störungen",
        },
        {
          left: "Abschaffung der klassischen Subtypen (paranoid, hebephren, kataton) und Abschwächung der Schneider-Erstrangsymptome (neu ≥ 2 von 7).",
          right: "Schizophrenie",
        },
        {
          left: "Doppelverortung in Kapitel 06 (psychopathologisches Syndrom) und Kapitel 08 (Nervensystem / Pathophysiologie).",
          right: "Demenz / Neurokognitive Störungen",
        },
        {
          left: "Ausgliederung aus dem Angstkapitel in ein eigenes Kapitel samt Aufnahme von Körperdysmorphie, pathologischem Horten, Trichotillomanie und Dermatillomanie.",
          right: "Zwangsstörungen",
        },
      ],
      options: [
        "Depressive Störungen",
        "Somatische Belastungsstörungen",
        "Belastungsassoziierte Störungen",
        "Schizophrenie",
        "Demenz / Neurokognitive Störungen",
        "Zwangsstörungen",
      ],
      explanation:
        "Diese störungsübergreifende Synthese bündelt fünf der wichtigsten ICD-11-Prüfungspunkte über alle Blöcke hinweg.",
      searchTerms: ["Unterschiede in der ICD-11", "3 Cluster", "medizinisch unerklärt", "Kapitel 06"],
    },
    {
      id: "lz4-q36",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 10,
      pageLabel: "Skript 6 · S. 10, 14–15, 18 & 21",
      type: "kprim",
      prompt:
        "In der Abschluss-Vorlesung (Skript 6) wurden häufige Verständnis- und Prüfungsfragen geklärt. Beurteilen Sie folgende Aussagen:",
      statements: [
        {
          text: "Die Entscheidung einer Studie, Tabak-/Nikotinabhängigkeit in «Substanzstörungen» einzubeziehen oder auszuschliessen, hat praktisch keinen Einfluss auf die Gesamtprävalenz.",
          correct: false,
          reason: "Falsch (Skript 6, S. 14): Das Ein- bzw. Ausschliessen von Nikotin verändert die Substanz-Gesamtprävalenz drastisch.",
        },
        {
          text: "Wenn eine Störung (z. B. Demenz ab 65+) eine höhere Prozentrate als eine andere Störung aufweist, hat sie automatisch auch eine höhere absolute Zahl Betroffener in der Gesamtbevölkerung.",
          correct: false,
          reason: "Falsch (Skript 6, S. 15 & Skript 1, S. 68): Unterschiedliche Bezugsaltersgruppen führen dazu, dass eine höhere Prozentzahl einer deutlich kleineren absoluten Fallzahl entsprechen kann.",
        },
        {
          text: "Für die KP1-Prüfung müssen komplexe medizinische Spezialdetails wie genaue ICD-11-Alphanumerik-Codes (z. B. 6D80) oder spezifische Liquormarker der Alzheimer-Forschung nicht auswendig gelernt werden.",
          correct: true,
          reason: "Korrekt (Skript 6, S. 18 & 21): Im Zentrum stehen klinisches Erscheinungsbild, diagnostische Logik, zentrale Unterschiede ICD-10/11 und Epidemiologie.",
        },
        {
          text: "Für F34.0 Zyklothymia und F34.1 Dysthymia müssen in der KP1-Prüfung vor allem sämtliche Detail-Unterziffern statt des klinischen Erscheinungsbilds auswendig beherrscht werden.",
          correct: false,
          reason: "Falsch (Skript 6, S. 10 & 12): Im Q&A wurde ausdrücklich klargestellt, dass das klinische Erscheinungsbild (nicht jede Detail-Unterziffer) prüfungsrelevant ist.",
        },
      ],
      explanation:
        "Skript 6 (S. 10, 14–15, 18, 21) schärft den Blick für methodische Fallstricke (Nikotin-Zählung, Altersbasis) und den präzisen Prüfungsumfang.",
      searchTerms: ["nur klinisches Erscheinungsbild", "Nikotinabhängigkeit", "6D80", "Liquormarker"],
    },
    {
      id: "lz4-q37",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 11,
      pageLabel: "Skript 6 · S. 11–15",
      type: "single",
      prompt:
        "Querschnitts-Prüfungsfalle aus Skript 6 (S. 11–15): Bei welcher Störung besteht trotz weitgehend ausgeglichener Gesamtprävalenz (~50:50) ein deutlicher Geschlechtsunterschied beim ERSTERKRANKUNGSALTER bzw. einem zweiten späten Gipfel?",
      options: [
        "Nur bei der unipolaren Depression (dort sind Männer und Frauen exakt gleich häufig betroffen).",
        "Bei Zwangsstörung (Jungen früher < 10. LJ) und Schizophrenie (Männer früher, Frauen 2. Gipfel 30–39 J.).",
        "Ausschliesslich bei der Anorexia nervosa, da dort 50 % Männer und 50 % Frauen betroffen sind.",
        "Nur bei der Alzheimer-Demenz, da Männer dort bereits ab 30 Jahren erkranken.",
        "Bei keiner der behandelten Störungen; Gesamtprävalenz und Ersterkrankungsalter verlaufen immer parallel.",
      ],
      answer: 1,
      explanation:
        "Skript 6 (S. 13) + Skript 3 (S. 72–73) + Skript 5 (S. 52): Genau bei Zwangsstörungen (~2 %, 1:1 gesamt, Jungen früher) und Schizophrenie (~0,7–1 %, ~50:50, Männer etwas früher, Frauen 2. Gipfel 30–39 J.) muss man Gesamtprävalenz und Altersverlauf auseinanderhalten!",
      searchTerms: ["Störungsbeginn", "gleichhäufig", "zweite bei 30-39", "Altersgruppen"],
    },
    {
      id: "lz4-q38",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 10,
      pageLabel: "Skript 6 · S. 10–22",
      type: "match",
      prompt:
        "Störungsübergreifende Zeitkriterien-Prüfung (ICD-10): Ordnen Sie jede Störung ihrer charakteristischen Mindest- bzw. Maximaldauer nach ICD-10 zu.",
      pairs: [
        {
          left: "Hypomanie (F30.0)",
          right: "Mindestens 4 aufeinanderfolgende Tage",
        },
        {
          left: "Depressive Episode (F32, Regelfall ohne Ausnahme)",
          right: "Mindestens 2 Wochen",
        },
        {
          left: "Schizophrenie (F20)",
          right: "Mindestens 1 Monat",
        },
        {
          left: "Demenz (F00–F03)",
          right: "Mindestens 6 Monate",
        },
        {
          left: "Dysthymia (F34.1) und Zyklothymia (F34.0)",
          right: "Mindestens 2 Jahre",
        },
        {
          left: "Akute Belastungsreaktion (F43.0) — rascher Beginn nach aussergewöhnlicher Belastung und rasches Abklingen",
          right: "Stunden bis wenige Tage",
        },
      ],
      options: [
        "Stunden bis wenige Tage",
        "Mindestens 4 aufeinanderfolgende Tage",
        "Mindestens 2 Wochen",
        "Mindestens 1 Monat",
        "Mindestens 6 Monate",
        "Mindestens 2 Jahre",
      ],
      explanation:
        "Das sichere Beherrschen der zentralen ICD-10-Zeitachsen (ABR Stunden–Tage, Hypomanie ≥ 4 Tage, Manie ≥ 1 Woche, Depression ≥ 2 Wochen, Schizophrenie/Panik ≥ 1 Monat, Demenz > 6 Monate, Dysthymia/Zyklothymia/Somatisierungsstörung ≥ 2 Jahre) löst viele klinische Vignetten sofort.",
      searchTerms: ["Zeitkriterium", "4 aufeinanderfolgende Tage", "eines Monats", ">6 Monate"],
    },
    {
      id: "lz4-q39",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 17,
      pageLabel: "Skript 6 · S. 10–22",
      type: "single",
      prompt:
        "Störungsübergreifende Differenzialdiagnostik: Bei welcher der folgenden Aussagen zur Abgrenzung zweier klinischer Konzepte liegt ein FEHLER vor?",
      options: [
        "Zwangsgedanken werden als eigene (wenn auch ungewollte) Gedanken erlebt; Gedankeneingebung als von aussen gemacht (Ich-Störung).",
        "Delir zeigt akuten Beginn und Bewusstseinstrübung; Demenz verläuft chronisch (> 6 Monate) bei klarem Bewusstsein.",
        "Schizoide PS meidet Kontakte mangels Bindungswunsch; ängstlich-vermeidende PS meidet Kontakte trotz Bindungswunsch aus Kritikangst.",
        "Bei der Somatisierungsstörung (F45.0) werden Symptome absichtlich vorgetäuscht; bei der Hypochondrie (F45.2) werden sie real erlebt.",
        "Bei der Anorexia nervosa Binge-Purging (F50.01) besteht deutliches Untergewicht; bei der Bulimia nervosa (F50.2) liegt meist Normalgewicht vor.",
      ],
      answer: 3,
      explanation:
        "Weder bei F45.0 noch bei F45.2 werden Symptome vorgetäuscht («KEIN Vortäuschen» gilt für das gesamte F45-Kapitel, Skript 3 S. 78). Alle vier anderen Gegenüberstellungen sind klinisch exakt korrekt.",
      searchTerms: ["Kein Vortäuschen", "Ich-Störung", "Delir", "F50.01"],
    },
    {
      id: "lz4-q40",
      goalId: "lz-4-syn",
      unitId: "synthese",
      skriptNum: 6,
      pageStart: 17,
      pageLabel: "Skript 6 · S. 10–23",
      type: "kprim",
      prompt:
        "Abschliessender Gesamtsynthese-Check quer über alle vier KP1-Blöcke: Beurteilen Sie folgende Aussagen als Richtig oder Falsch:",
      statements: [
        {
          text: "Im AMDP-System ist die klassifikatorische Eignung für Persönlichkeits- und Substanzstörungen als «ungeeignet» eingestuft, weil AMDP primär den akuten Querschnitt erfasst.",
          correct: true,
          reason: "Korrekt (Skript 2, S. 38): Längsschnittmuster (PS) und Konsum-/Entzugskriterien (Sucht) bildet AMDP nicht ab.",
        },
        {
          text: "Bei häufigen Ereignissen (z. B. 40 % vs. 20 %) liefert das Odds Ratio einen betragsmässig extremeren Wert als das Risk Ratio und darf nicht direkt als «doppeltes Risiko» gelesen werden.",
          correct: true,
          reason: "Korrekt (Skript 1, S. 64–65 & Skript 6, S. 11): Hier ist RR = 2,0, aber OR = 2,67.",
        },
        {
          text: "In der ICD-11 entfällt bei der bipolaren Störung die eigenständige Diagnose «Manische Episode», während bei der Schizophrenie die klassischen Subtypen erhalten bleiben.",
          correct: false,
          reason: "Falsch (Skript 3 S. 41 & Skript 5 S. 44): Der erste Teil stimmt, aber auch bei der Schizophrenie werden die klassischen Subtypen (paranoid, hebephren, kataton) in der ICD-11 abgeschafft.",
        },
        {
          text: "Sowohl bei der Anorexia nervosa als auch bei schweren Depressionen, bipolaren Störungen und Alkoholabhängigkeit besteht ein erheblich erhöhtes Suizidrisiko.",
          correct: true,
          reason: "Korrekt (Skript 3–5): Alle vier Störungsgruppen weisen deutlich erhöhte Suizid- und Mortalitätsrisiken auf.",
        },
      ],
      explanation:
        "Diese Synthese verbindet Kernkonzepte aus Block 1 (AMDP, RR/OR), Block 2 (Bipolar ICD-11), Block 3 (Sucht, Essstörungen) und Block 4 (Schizophrenie ICD-11).",
      searchTerms: ["AMDP-System", "Odds Ratio", "eigenständige diagnostische Kategorie", "Suizidrisiko"],
    },
  ];
})();
