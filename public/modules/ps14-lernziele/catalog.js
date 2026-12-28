/* ============================================================================
 * PS1-4 KVTdle Lernziele — Katalog aller 10 Fallkonzeptions-Kacheln & 35 Felder
 * Deckt alle 42 Pflicht-Slots + Bedürfnis (O) + Behandlungsziel (= 44 Elemente)
 * aus dem ZHAW IAP Prüfungsschema (Ukaegbu Okere / Kanfer et al. / Reinecker) ab.
 * Schweizer Hochdeutsch (konsequent «ss»).
 * ============================================================================ */
(function () {
  var BLOCKS = [
    {
      id: "situativ",
      code: "Block I",
      title: "Situative Verhaltensanalyse (SORKC)",
      accent: "#4f46e5",
      bg: "#eef2ff",
      border: "#c7d2fe",
      kachelIds: ["k1", "k2", "k3", "k4"]
    },
    {
      id: "kontext",
      code: "Block II",
      title: "Kontextuelle Analyse (Makroebene)",
      accent: "#d97706",
      bg: "#fffbeb",
      border: "#fde68a",
      kachelIds: ["k5", "k6", "k7", "k8"]
    },
    {
      id: "therapie",
      code: "Block III",
      title: "Ressourcen, Therapieplanung & Beziehung",
      accent: "#059669",
      bg: "#ecfdf5",
      border: "#a7f3d0",
      kachelIds: ["k9", "k10"]
    }
  ];

  var KACHELN = [
    {
      id: "k1",
      num: 1,
      block: "situativ",
      title: "Vorausgehende Bedingungen (S)",
      shortTitle: "Vorausgehende Bed. (S)",
      nachweisNote: "4 Slots im Nachweis (2× Int · 2× Ext)",
      hint: "In welcher Situation (S) tritt das Problemverhalten unmittelbar auf? Abgrenzung: Internal = nur subjektiv innen erlebbar (Grübeln, innere Unruhe, Körperwahrnehmung, gescheiterte Ablenkung, steigender Drang vor R) vs. External = objektiv von aussen beobachtbar (Ort, Tageszeit, Alleinsein, Personen, verfügbare Objekte, vorangehender Konflikt).",
      fields: [
        {
          id: "s_int",
          kachelId: "k1",
          label: "S-Internal (innere Reize)",
          shortLabel: "Internal (innere Reize)",
          rule: "Innere, nur subjektiv erlebbare Zustände UNMITTELBAR VOR dem Problemverhalten (Grübeln, Vorwegnahmen, Körperwahrnehmung, gescheiterte Ablenkung, ansteigender Handlungsdrang) – klar abzugrenzen von S-External (objektiv beobachtbare äussere Situationsmerkmale)."
        },
        {
          id: "s_ext",
          kachelId: "k1",
          label: "S-External (äussere Reize)",
          shortLabel: "External (äussere Reize)",
          rule: "Objektiv von aussen beobachtbare Situationsmerkmale UNMITTELBAR VOR dem Verhalten (Ort, Tageszeit, Alleinsein, anwesende Personen, verfügbare Objekte/Reize, soeben stattgefundener Konflikt) – klar abzugrenzen von S-Internal (innere Gedanken, Gefühle, Drang)."
        }
      ]
    },
    {
      id: "k2",
      num: 2,
      block: "situativ",
      title: "Problemverhalten (R)",
      shortTitle: "Problemverhalten (R)",
      nachweisNote: "4 Slots im Nachweis",
      hint: "Beschreibe die abhängige Reaktion (R) in der akuten Problemsituation auf den vier Ebenen: Kognitionen (Gedanken), Emotionen (Gefühle), Physiologie (Körper/Dissoziation) und Motorik (beobachtbare Handlung/Unterlassen).",
      fields: [
        {
          id: "r_kog",
          kachelId: "k2",
          label: "R-Kognitiv",
          shortLabel: "Kognitiv",
          rule: "Situationsbezogene automatische Gedanken, Bewertungen, bildhafte Vorstellungen oder innere Sätze WÄHREND der akuten Reaktion (R-kognitiv) – nicht dauerhafte Grundannahmen (O)."
        },
        {
          id: "r_emo",
          kachelId: "k2",
          label: "R-Emotional",
          shortLabel: "Emotional",
          rule: "Akut erlebte Gefühle und Affekte IN der Problemsituation (z. B. Angst, Verzweiflung, Wut, Scham, innere Leere, Anspannung) – nicht Gefühle erst als Folge danach (C)."
        },
        {
          id: "r_phy",
          kachelId: "k2",
          label: "R-Physiologisch",
          shortLabel: "Physiologisch",
          rule: "Akute körperlich-vegetative Begleitreaktionen WÄHREND der Problemsituation (z. B. Herzrasen, Zittern, Schwitzen, Muskelanspannung, Übelkeit, Atemnot, Dissoziation) – nicht angeborene Dispositionen (K5)."
        },
        {
          id: "r_mot",
          kachelId: "k2",
          label: "R-Motorisch",
          shortLabel: "Motorisch",
          rule: "Intersubjektiv beobachtbares offenes Verhalten oder Unterlassen IN der Situation (Exzess oder Defizit, z. B. Weglaufen, Kontrollieren, Trinken, Schweigen, Vermeiden)."
        }
      ]
    },
    {
      id: "k3",
      num: 3,
      block: "situativ",
      title: "Nachfolgende Bedingungen (C)",
      shortTitle: "Nachfolgende Bed. (C)",
      nachweisNote: "8 Slots im Nachweis (2×4 Matrix)",
      hint: "Welche kurzfristigen (unmittelbare Funktionalität) und langfristigen Konsequenzen folgen AUF das Problemverhalten? Trenne strikt intern (in der Person) vs. extern (im Umfeld) sowie positiv (erleichternd/gewinnbringend) vs. negativ (belastend/schädigend).",
      isMatrix: true,
      fields: [
        {
          id: "c_ki_p",
          kachelId: "k3",
          label: "C kurz · intern +",
          shortLabel: "Kurz intern +",
          rule: "Unmittelbar angenehme oder entlastende innere Folge direkt nach dem Verhalten (z. B. rascher Spannungsabbau, Angstreduktion, Erleichterung, Kontrollgefühl = negative Verstärkung C-)."
        },
        {
          id: "c_ki_n",
          kachelId: "k3",
          label: "C kurz · intern –",
          shortLabel: "Kurz intern –",
          rule: "Unmittelbar unangenehme innere Folge direkt nach dem Verhalten (z. B. sofortige Schuldgefühle, Scham, Selbstekel, Kater, Enttäuschung über sich selbst)."
        },
        {
          id: "c_ke_p",
          kachelId: "k3",
          label: "C kurz · extern +",
          shortLabel: "Kurz extern +",
          rule: "Unmittelbar günstige Reaktion der Umwelt direkt nach dem Verhalten (z. B. sofortige Fürsorge, Zuwendung, Beruhigung durch andere, rasche Entbindung von einer unangenehmen Aufgabe = C+)."
        },
        {
          id: "c_ke_n",
          kachelId: "k3",
          label: "C kurz · extern –",
          shortLabel: "Kurz extern –",
          rule: "Unmittelbar unangenehme Reaktion der Umwelt direkt nach dem Verhalten (z. B. sofortige Kritik, Streit, Enttäuschung, Ärger oder Sorge der Bezugspersonen)."
        },
        {
          id: "c_li_p",
          kachelId: "k3",
          label: "C lang · intern +",
          shortLabel: "Lang intern +",
          rule: "Über längere Zeit bestehender innerer Gewinn / Schutzfunktion (z. B. dauerhafte Vermeidung von Entwicklungs- oder Leistungsaufgaben, subjektive Zugehörigkeit zu einer Subkultur, Schutz vor Enttäuschungsrisiken)."
        },
        {
          id: "c_li_n",
          kachelId: "k3",
          label: "C lang · intern –",
          shortLabel: "Lang intern –",
          rule: "Über längere Zeit entstehende innere oder körperliche Schäden (z. B. Chronifizierung, Dosissteigerung, Narben, Folgeschäden, Verfestigung negativer Schemata, Erschöpfung)."
        },
        {
          id: "c_le_p",
          kachelId: "k3",
          label: "C lang · extern +",
          shortLabel: "Lang extern +",
          rule: "Über längere Zeit bestehende günstige Umweltreaktion (z. B. dauerhafte Rücksichtnahme, anhaltende Entlastung von Pflichten, ständige Schonung oder besondere Aufmerksamkeit durch Umfeld)."
        },
        {
          id: "c_le_n",
          kachelId: "k3",
          label: "C lang · extern –",
          shortLabel: "Lang extern –",
          rule: "Über längere Zeit entstehende negative Umweltfolgen (z. B. Verlust von Freundschaften, soziale Isolation, drohende Kündigung/Sanktionen, chronische Überlastung der Angehörigen, Verschuldung)."
        }
      ]
    },
    {
      id: "k4",
      num: 4,
      block: "situativ",
      title: "Relevante Schemata (O)",
      shortTitle: "Relevante Schemata (O)",
      nachweisNote: "6 Slots + Bedürfnis im Nachweis (3× GA · 3× BS)",
      hint: "Welche überdauernden Grundannahmen über sich/andere (O), habituellen Bewältigungsstrategien UND das jeweils dahinterstehende Grundbedürfnis (Bindung, Selbstwert, Kontrolle/Orientierung, Autonomie) steuern das Problemverhalten?",
      fields: [
        {
          id: "o_ga",
          kachelId: "k4",
          label: "Grundannahme (O)",
          shortLabel: "Grundannahme",
          rule: "Transsituational stabile, tief verankerte Überzeugung über sich selbst, andere oder die Welt (Schema-Ebene, oft aus wiederkehrenden Beziehungsmustern ableitbar) – nicht bloss ein einzelner Situationsgedanke (R-kognitiv)."
        },
        {
          id: "o_bs",
          kachelId: "k4",
          label: "Bewältigungsstrategie (O)",
          shortLabel: "Bewältigungsstrategie",
          rule: "Situationsübergreifendes, habituelles Schutz- oder Bewältigungsmuster (Fight/Überkompensation, Flight/Vermeidung, Freeze-Fawn/Überanpassung, Faint/Abschalten) – abzugrenzen vom dahinterstehenden Grundbedürfnis (O) und von einzelnen R-Handlungen."
        },
        {
          id: "o_bed",
          kachelId: "k4",
          label: "Dahinterstehendes Bedürfnis (O)",
          shortLabel: "Bedürfnis (O)",
          rule: "Das leitende psychische Grundbedürfnis (Bindung, Selbstwert, Kontrolle/Orientierung, Autonomie), das hinter einer überdauernden Bewältigungsstrategie bzw. Grundannahme in O steht und geschützt oder gesichert werden soll – abzugrenzen von der biografischen Bedürfnisverletzung in K7."
        }
      ]
    },
    {
      id: "k5",
      num: 5,
      block: "kontext",
      title: "Personenfaktoren",
      shortTitle: "Personenfaktoren",
      nachweisNote: "2 Slots im Nachweis",
      hint: "Welche prädisponierenden personalen Belastungsfaktoren (biologisch/hereditär/Temperament ODER psychisch/entwicklungsbezogen) erhöhten langfristig die Vulnerabilität?",
      fields: [
        {
          id: "pf_bio",
          kachelId: "k5",
          label: "Personenfaktor · Biologisch / Hereditär",
          shortLabel: "Biologisch / Hereditär",
          rule: "Prädisponierende biologische, genetisch-hereditäre, pränatale, somatische oder angeborene Temperamentsfaktoren in der Person (Vulnerabilität) – keine akuten Stresssymptome (R-physiologisch)."
        },
        {
          id: "pf_psy",
          kachelId: "k5",
          label: "Personenfaktor · Psychisch / Entwicklung",
          shortLabel: "Psychisch / Entwicklung",
          rule: "Prädisponierende psychische oder entwicklungsbezogene Merkmale der Person aus der Biografie (z. B. frühkindliche Regulationsstörungen, frühe Trennungsangst, langfristige Defizite in Emotionsregulation/Sozialkompetenz, frühes negatives Selbstbild)."
        }
      ]
    },
    {
      id: "k6",
      num: 6,
      block: "kontext",
      title: "Umweltfaktoren",
      shortTitle: "Umweltfaktoren",
      nachweisNote: "2 Slots im Nachweis",
      hint: "Welche prädisponierenden familiären/institutionellen oder sozialen/Peer-Belastungsfaktoren in der Lerngeschichte begünstigten die Störungsentstehung?",
      fields: [
        {
          id: "uf_fam",
          kachelId: "k6",
          label: "Umweltfaktor · Familiär / Institutionell",
          shortLabel: "Familiär / Institutionell",
          rule: "Prädisponierende Belastungen im Herkunfts- oder Familienkontext bzw. in Betreuungseinrichtungen (z. B. Erziehungsstil, Elternkonflikte, emotionale Vernachlässigung, Heimaufenthalt, Geschwisterrivalität)."
        },
        {
          id: "uf_soz",
          kachelId: "k6",
          label: "Umweltfaktor · Sozial / Peergruppe",
          shortLabel: "Sozial / Peergruppe",
          rule: "Prädisponierende Belastungen im ausserfamiliären sozialen Umfeld (z. B. Ausgrenzung in Kindergarten/Schule, Mobbing, soziale Isolation, Orientierung an verhaltensauffälligen Peers, belastendes Arbeits-/Ausbildungsklima)."
        }
      ]
    },
    {
      id: "k7",
      num: 7,
      block: "kontext",
      title: "Grundbedürfnisse (Verletzung)",
      shortTitle: "Grundbedürfnisse",
      nachweisNote: "4 Slots im Nachweis",
      hint: "Welches der 4 psychischen Grundbedürfnisse (Bindung, Selbstwert, Kontrolle/Orientierung, Autonomie nach Grawe/Epstein/Deci & Ryan) wird hier zentral verletzt oder frustriert?",
      fields: [
        {
          id: "gb_bin",
          kachelId: "k7",
          label: "Grundbedürfnis · Bindung",
          shortLabel: "Bindung",
          rule: "Verletzung des Bedürfnisses nach sicherer, verlässlicher emotionaler Nähe und Zugehörigkeit (z. B. Trennung, Verwahrlosung, emotionale Kälte, Zurückweisung, Geschwisterkonkurrenz um Liebe)."
        },
        {
          id: "gb_sw",
          kachelId: "k7",
          label: "Grundbedürfnis · Selbstwert",
          shortLabel: "Selbstwert",
          rule: "Verletzung des Bedürfnisses nach Anerkennung, Kompetenzerleben und persönlichem Wert (z. B. chronische Abwertung, Beschämung, Ausgrenzung, Gefühl des Versagens oder der Wertlosigkeit)."
        },
        {
          id: "gb_kon",
          kachelId: "k7",
          label: "Grundbedürfnis · Kontrolle / Orientierung",
          shortLabel: "Kontrolle / Orientierung",
          rule: "Verletzung des Bedürfnisses nach Vorhersagbarkeit, Klarheit, Struktur und Selbstwirksamkeit (z. B. inkonsequente/unberechenbare Erziehung, chaotische Lebensumstände, wiederholter Kontrollverlust, Ohnmacht)."
        },
        {
          id: "gb_aut",
          kachelId: "k7",
          label: "Grundbedürfnis · Autonomie",
          shortLabel: "Autonomie",
          rule: "Verletzung des Bedürfnisses nach Selbstbestimmung, Eigenständigkeit und Abgrenzung (z. B. Überbehütung, strenge Fremdbestimmung, erzwungene Unterwerfung/Überanpassung unter fremde Erwartungen)."
        }
      ]
    },
    {
      id: "k8",
      num: 8,
      block: "kontext",
      title: "Auslösender Faktor",
      shortTitle: "Auslösender Faktor",
      nachweisNote: "2 Slots im Nachweis",
      hint: "Was brachte das Fass aktuell zum Überlaufen? Trenne nach Folie 16: Akuter Stressor / kritisches Lebensereignis (z. B. Trennung, Rollenwechsel, Konflikteskalation, Heimdrohung) vs. Chronifizierung / Eskalationsschwelle (Zunahme Schweregrad, wiederholte Krisen, Wegfall letzter Strukturen).",
      fields: [
        {
          id: "af_akut",
          kachelId: "k8",
          label: "Auslösender Faktor · Akuter Stressor / Ereignis",
          shortLabel: "Akuter Stressor / Ereignis",
          rule: "Zeitnahes kritisches Lebensereignis, Rollenwechsel oder akuter äusserer Stressor (z. B. Pensionierung, Infarkt, Beförderung, Schulwechsel, drohende Platzierung), der die aktuelle Dekompensation auslöst – kein einzelner Alltagstrigger (S-external) und kein früher Kindheitsfaktor (K5/K6)."
        },
        {
          id: "af_chron",
          kachelId: "k8",
          label: "Auslösender Faktor · Chronifizierung / Eskalation",
          shortLabel: "Chronifizierung / Eskalation",
          rule: "Schleichende Zuspitzung, Chronifizierung, Schweregradzunahme oder Wegfall letzter Schutzstrukturen bis zur akuten Krisen- oder Anmeldeschwelle (analog Folie 16: wiederholte Kriseninterventionen) – abzugrenzen von langfristigen Einzelfolgen in C."
        }
      ]
    },
    {
      id: "k9",
      num: 9,
      block: "therapie",
      title: "Ressourcen & Therapieplanung",
      shortTitle: "Ressourcen & Therapie",
      nachweisNote: "8 Slots + Ziel im Nachweis (2 Res · 3×2 Wellen)",
      hint: "Welche personalen oder sozialen Ressourcen können genutzt werden, welcher Welle (1. Verhalten, 2. Kognitiv, 3. Achtsamkeit/ACT/DBT/Schema) entspricht eine Intervention – und welches konkrete Behandlungsziel (Ziel) wird verfolgt?",
      fields: [
        {
          id: "res_p",
          kachelId: "k9",
          label: "Personale Ressourcen",
          shortLabel: "Personale Ressourcen",
          rule: "Stärken, Interessen, Hobbys, Fähigkeiten, Zukunftsvisionen, Reflexionsfähigkeit oder Motivation in der Person selbst, die therapeutisch genutzt werden können."
        },
        {
          id: "res_s",
          kachelId: "k9",
          label: "Soziale Ressourcen",
          shortLabel: "Soziale Ressourcen",
          rule: "Unterstützende Beziehungen, verlässliche Bezugspersonen, engagierte Angehörige, tragfähiger Freundeskreis oder förderliche Strukturen im Umfeld."
        },
        {
          id: "w1",
          kachelId: "k9",
          label: "Therapieplanung · 1. Welle",
          shortLabel: "1. Welle (Verhalten)",
          rule: "Behaviorale Interventionen (1. Welle): Stimuluskontrolle, Exposition/Konfrontation, Habituation, Reaktionsverhinderung, Verhaltensaktivierung, operante Verstärkerpläne, Skillstraining/Rollenspiel oder Entspannungsverfahren."
        },
        {
          id: "w2",
          kachelId: "k9",
          label: "Therapieplanung · 2. Welle",
          shortLabel: "2. Welle (Kognitiv)",
          rule: "Kognitive Interventionen (2. Welle): Psychoedukation, Sokratischer Dialog, kognitive Umstrukturierung / Hinterfragen von Grundannahmen, 7-Spalten-Protokoll, Verhaltensexperiment, Selbstverbalisationstraining oder Ressourcenaktivierung."
        },
        {
          id: "w3",
          kachelId: "k9",
          label: "Therapieplanung · 3. Welle",
          shortLabel: "3. Welle (Achts./Schema)",
          rule: "Interventionen der 3. Welle: Achtsamkeit, Akzeptanz, kognitive Defusion und Werteorientierung (ACT), DBT-Stresstoleranz & Radikale Akzeptanz, Schematherapie/Modusarbeit/Stühlearbeit, emotionsfokussierte Arbeit oder Selbstmitgefühl."
        },
        {
          id: "ther_ziel",
          kachelId: "k9",
          label: "Therapieplanung · Behandlungsziel",
          shortLabel: "Behandlungsziel (Ziel)",
          rule: "Konkret formuliertes therapeutisches Behandlungsziel bzw. angestrebtes Veränderungsergebnis (Wozu wird interveniert? z. B. Habituation an Drang, realistischere Bewertung, Werteorientierung, Abbau von Vermeidung) – abzugrenzen von der gewählten Methode/Welle und von Ressourcen."
        }
      ]
    },
    {
      id: "k10",
      num: 10,
      block: "therapie",
      title: "Beziehungsgestaltung",
      shortTitle: "Beziehungsgestaltung",
      nachweisNote: "2 Slots im Nachweis",
      hint: "Was ist für eine schema-/motivorientierte Beziehungsgestaltung (Sachse: Wichtigkeit, Verlässlichkeit, Solidarität, Anerkennung, Autonomie, Grenzen) zentral – und welche Therapeutenrolle passt zur aktuellen Veränderungsmotivation (TTMC)?",
      fields: [
        {
          id: "bez_m",
          kachelId: "k10",
          label: "Motivorientierte Beziehung (Sachse)",
          shortLabel: "Motivorientiert (Sachse)",
          rule: "Komplementäre, schema-/motivorientierte Beziehungsgestaltung: zentrale Beziehungsmotive gezielt «füttern statt triggern» (Wichtigkeit, Verlässlichkeit, Solidarität, Anerkennung, Autonomie, klare Grenzen)."
        },
        {
          id: "bez_r",
          kachelId: "k10",
          label: "Rolle nach Motivation (TTMC)",
          shortLabel: "Rolle / Motivation (TTMC)",
          rule: "Anpassung der Therapeutenrolle an das Stadium der Veränderungsmotivation (TTMC: Absichtslosigkeit, Ambivalenz/Absichtsbildung, Vorbereitung, Handlung, Aufrechterhaltung) inkl. Validierung zur Vermeidung von Widerstand."
        }
      ]
    }
  ];

  // Lookup maps
  var BLOCK_MAP = {};
  BLOCKS.forEach(function (b) { BLOCK_MAP[b.id] = b; });

  var KACHEL_MAP = {};
  var FIELD_MAP = {};
  var ALL_FIELDS = [];
  KACHELN.forEach(function (k) {
    KACHEL_MAP[k.id] = k;
    k.fields.forEach(function (f) {
      FIELD_MAP[f.id] = f;
      ALL_FIELDS.push(f);
    });
  });

  // Präzise Abgrenzungserklärung, warum ein unpassendes Feld hier nicht greift
  function explainWrongField(chosenId, correctId) {
    var chosen = FIELD_MAP[chosenId];
    var correct = FIELD_MAP[correctId];
    if (!chosen || !correct) return "";
    return (
      "«" +
      chosen.label +
      "» erfasst stattdessen: " +
      chosen.rule
    );
  }

  // Klinische Nähe-Heuristik für Fallback-Fit-Werte, falls eine Aussage kein explizites ranking[] für ein Trap-Feld hat
  var CLOSE_PAIRS = {
    "gb_aut|uf_fam": 60, "gb_bin|uf_fam": 60, "gb_kon|uf_fam": 60, "gb_sw|uf_fam": 55,
    "gb_sw|uf_soz": 60, "gb_bin|uf_soz": 55, "gb_aut|o_bs": 55, "gb_aut|o_ga": 45,
    "gb_sw|o_ga": 50, "gb_bin|o_ga": 45, "gb_kon|pf_psy": 50, "gb_sw|pf_psy": 50,
    "o_ga|r_kog": 55, "o_bs|r_mot": 55, "o_bed|o_bs": 60, "o_bed|gb_bin": 55,
    "o_bed|gb_sw": 55, "o_bed|gb_kon": 55, "o_bed|gb_aut": 55, "o_bed|c_ki_p": 45,
    "s_int|r_kog": 45, "s_int|r_emo": 45, "s_int|r_phy": 45, "s_int|s_ext": 25,
    "r_emo|c_ki_n": 40, "r_phy|pf_bio": 30, "c_le_n|af_chron": 60, "c_le_n|af_akut": 45,
    "af_akut|af_chron": 55, "af_akut|uf_soz": 40, "af_akut|uf_fam": 40, "af_chron|c_li_n": 55,
    "pf_psy|o_ga": 45, "pf_psy|o_bs": 45, "pf_bio|uf_fam": 35,
    "w1|w2": 45, "w2|w3": 45, "w1|w3": 35, "w1|ther_ziel": 50, "w2|ther_ziel": 50, "w3|ther_ziel": 50,
    "res_p|res_s": 35, "res_p|w2": 40, "res_s|w2": 40, "bez_m|bez_r": 50, "bez_r|w2": 35, "bez_r|w3": 35
  };

  function pairScore(a, b) {
    if (a === b) return 100;
    var k1 = a + "|" + b;
    var k2 = b + "|" + a;
    if (CLOSE_PAIRS[k1] != null) return CLOSE_PAIRS[k1];
    if (CLOSE_PAIRS[k2] != null) return CLOSE_PAIRS[k2];
    var fa = FIELD_MAP[a];
    var fb = FIELD_MAP[b];
    if (fa && fb) {
      if (fa.kachelId === fb.kachelId) return 40;
      var ka = KACHEL_MAP[fa.kachelId];
      var kb = KACHEL_MAP[fb.kachelId];
      if (ka && kb && ka.block === kb.block) return 25;
    }
    return 15;
  }

  function defaultProForTrap(trapId, correctId) {
    var tf = FIELD_MAP[trapId];
    var cf = FIELD_MAP[correctId];
    if (!tf || !cf) return "Berührt einen angrenzenden Aspekt des Fallbeispiels.";
    if (tf.kachelId === cf.kachelId) {
      return "Liegt in derselben Kachel (K" + KACHEL_MAP[tf.kachelId].num + ") und grenzt inhaltlich unmittelbar an die Primärlösung an.";
    }
    var tk = KACHEL_MAP[tf.kachelId];
    var ck = KACHEL_MAP[cf.kachelId];
    if (tk && ck && tk.block === ck.block) {
      return "Gehört zum selben Analyseblock (" + BLOCK_MAP[tk.block].code + ") und lässt sich im Fallzusammenhang mitdenken.";
    }
    return "Einzelne Stichworte im Fallkontext oder in der Aussage streifen diesen Bereich am Rande.";
  }

  // Erstellt die vollständige, sortierte Passungs-Rangliste (100% Fit + Alternativen mit Dafür/Dagegen)
  function buildFitRanking(stmt, chosenId) {
    var list = [];
    var seen = {};

    // Rang 1: Immer der 100%-Fit
    list.push({
      fieldId: stmt.fieldId,
      pct: 100,
      isPrimary: true,
      isChosen: chosenId === stmt.fieldId,
      pro: stmt.whyRight,
      con: null
    });
    seen[stmt.fieldId] = true;

    // Explizite Ranking-Einträge bevorzugen (mit spezifischem pct, pro, con)
    if (Array.isArray(stmt.ranking) && stmt.ranking.length) {
      stmt.ranking.forEach(function (r) {
        if (!r || !r.fieldId || seen[r.fieldId] || !FIELD_MAP[r.fieldId]) return;
        seen[r.fieldId] = true;
        list.push({
          fieldId: r.fieldId,
          pct: Math.max(5, Math.min(85, Number(r.pct) || pairScore(stmt.fieldId, r.fieldId))),
          isPrimary: false,
          isChosen: chosenId === r.fieldId,
          pro: r.pro || defaultProForTrap(r.fieldId, stmt.fieldId),
          con: r.con || (stmt.traps && stmt.traps[r.fieldId]) || explainWrongField(r.fieldId, stmt.fieldId)
        });
      });
    }

    // Weitere hinterlegte Traps ergänzen, sofern noch nicht im Ranking
    if (stmt.traps && typeof stmt.traps === "object") {
      Object.keys(stmt.traps).forEach(function (tid) {
        if (seen[tid] || !FIELD_MAP[tid]) return;
        seen[tid] = true;
        list.push({
          fieldId: tid,
          pct: pairScore(stmt.fieldId, tid),
          isPrimary: false,
          isChosen: chosenId === tid,
          pro: defaultProForTrap(tid, stmt.fieldId),
          con: stmt.traps[tid]
        });
      });
    }

    // Falls der Nutzer ein ganz anderes Feld gewählt hat, ebenfalls klar einordnen
    if (chosenId && !seen[chosenId] && FIELD_MAP[chosenId]) {
      seen[chosenId] = true;
      var lowPct = Math.min(20, pairScore(stmt.fieldId, chosenId));
      list.push({
        fieldId: chosenId,
        pct: lowPct,
        isPrimary: false,
        isChosen: true,
        pro: lowPct >= 15
          ? "Liegt im selben übergeordneten Analysebereich, bildet aber nicht das Kernelement dieser Aussage."
          : "Kaum direkter Anknüpfungspunkt in dieser Aussage – gehört zu einer anderen Ebene des Fallmodells.",
        con: explainWrongField(chosenId, stmt.fieldId)
      });
    }

    // Absteigend nach Fit-% sortieren (100% immer ganz oben)
    list.sort(function (a, b) {
      if (a.isPrimary) return -1;
      if (b.isPrimary) return 1;
      if (b.pct !== a.pct) return b.pct - a.pct;
      return a.isChosen ? -1 : b.isChosen ? 1 : 0;
    });

    return list;
  }

  window.PS14_LZ_CATALOG = {
    version: "2.0",
    nachweisTotalElements: 44,
    nachweisSlotCount: 42,
    blocks: BLOCKS,
    kacheln: KACHELN,
    fields: ALL_FIELDS,
    blockMap: BLOCK_MAP,
    kachelMap: KACHEL_MAP,
    fieldMap: FIELD_MAP,
    explainWrongField: explainWrongField,
    buildFitRanking: buildFitRanking
  };
})();
