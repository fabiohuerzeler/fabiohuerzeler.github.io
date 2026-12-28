/* =========================================================================
   KVTdle — FALL-NACHWEIS-LABOR: PROZENTUALER FIT & 42-FELD-TEXTANKER
   Vollständige Lösungstextstellen für alle 42 Sub-Kacheln x 6 Fälle (252 Slots)
   sowie kalibrierte Passungs-Rangliste (100% Fit / Teil-Fit / Unpassend).
   ========================================================================= */
(function (global) {
  'use strict';

  var SLOT_META = {
    s_int1: { kachel: 'k1', block: 'situativ', cls: 'S', family: 's_int', group: 's_int', label: 'S-Internal 1', short: 'S-Int. 1' },
    s_int2: { kachel: 'k1', block: 'situativ', cls: 'S', family: 's_int', group: 's_int', label: 'S-Internal 2', short: 'S-Int. 2' },
    s_ext1: { kachel: 'k1', block: 'situativ', cls: 'S', family: 's_ext', group: 's_ext', label: 'S-External 1', short: 'S-Ext. 1' },
    s_ext2: { kachel: 'k1', block: 'situativ', cls: 'S', family: 's_ext', group: 's_ext', label: 'S-External 2', short: 'S-Ext. 2' },

    r_kog:  { kachel: 'k2', block: 'situativ', cls: 'R', family: 'r_kog', group: null, label: 'R-Kognitiv', short: 'R-Kog.' },
    r_emo:  { kachel: 'k2', block: 'situativ', cls: 'R', family: 'r_emo', group: null, label: 'R-Emotional', short: 'R-Emo.' },
    r_phy:  { kachel: 'k2', block: 'situativ', cls: 'R', family: 'r_phy', group: null, label: 'R-Physiologisch', short: 'R-Phy.' },
    r_mot:  { kachel: 'k2', block: 'situativ', cls: 'R', family: 'r_mot', group: null, label: 'R-Motorisch', short: 'R-Mot.' },

    c_ki_p: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_ki_p', group: null, label: 'C kurz intern +', short: 'C k.i.+' },
    c_ki_n: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_ki_n', group: null, label: 'C kurz intern -', short: 'C k.i.-' },
    c_ke_p: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_ke_p', group: null, label: 'C kurz extern +', short: 'C k.e.+' },
    c_ke_n: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_ke_n', group: null, label: 'C kurz extern -', short: 'C k.e.-' },
    c_li_p: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_li_p', group: null, label: 'C lang intern +', short: 'C l.i.+' },
    c_li_n: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_li_n', group: null, label: 'C lang intern -', short: 'C l.i.-' },
    c_le_p: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_le_p', group: null, label: 'C lang extern +', short: 'C l.e.+' },
    c_le_n: { kachel: 'k3', block: 'situativ', cls: 'C', family: 'c_le_n', group: null, label: 'C lang extern -', short: 'C l.e.-' },

    o_ga1:  { kachel: 'k4', block: 'situativ', cls: 'O', family: 'o_ga', group: 'o_ga', label: 'Grundannahme 1', short: 'O-GA 1' },
    o_ga2:  { kachel: 'k4', block: 'situativ', cls: 'O', family: 'o_ga', group: 'o_ga', label: 'Grundannahme 2', short: 'O-GA 2' },
    o_ga3:  { kachel: 'k4', block: 'situativ', cls: 'O', family: 'o_ga', group: 'o_ga', label: 'Grundannahme 3', short: 'O-GA 3' },
    o_bs1:  { kachel: 'k4', block: 'situativ', cls: 'O', family: 'o_bs', group: 'o_bs', label: 'Bewältigungsstrategie 1', short: 'O-BS 1' },
    o_bs2:  { kachel: 'k4', block: 'situativ', cls: 'O', family: 'o_bs', group: 'o_bs', label: 'Bewältigungsstrategie 2', short: 'O-BS 2' },
    o_bs3:  { kachel: 'k4', block: 'situativ', cls: 'O', family: 'o_bs', group: 'o_bs', label: 'Bewältigungsstrategie 3', short: 'O-BS 3' },

    pf1:    { kachel: 'k5', block: 'kontext', cls: 'K', family: 'pf', group: 'pf', label: 'Personenfaktor 1', short: 'Person 1' },
    pf2:    { kachel: 'k5', block: 'kontext', cls: 'K', family: 'pf', group: 'pf', label: 'Personenfaktor 2', short: 'Person 2' },

    uf1:    { kachel: 'k6', block: 'kontext', cls: 'K', family: 'uf', group: 'uf', label: 'Umweltfaktor 1', short: 'Umwelt 1' },
    uf2:    { kachel: 'k6', block: 'kontext', cls: 'K', family: 'uf', group: 'uf', label: 'Umweltfaktor 2', short: 'Umwelt 2' },

    gb_bin: { kachel: 'k7', block: 'kontext', cls: 'K', family: 'gb_bin', group: null, label: 'Grundbedürfnis Bindung', short: 'GB Bindung' },
    gb_sw:  { kachel: 'k7', block: 'kontext', cls: 'K', family: 'gb_sw',  group: null, label: 'Grundbedürfnis Selbstwert', short: 'GB Selbstwert' },
    gb_kon: { kachel: 'k7', block: 'kontext', cls: 'K', family: 'gb_kon', group: null, label: 'Grundbedürfnis Kontrolle', short: 'GB Kontrolle' },
    gb_aut: { kachel: 'k7', block: 'kontext', cls: 'K', family: 'gb_aut', group: null, label: 'Grundbedürfnis Autonomie', short: 'GB Autonomie' },

    af1:    { kachel: 'k8', block: 'kontext', cls: 'K', family: 'af', group: 'af', label: 'Auslösender Faktor 1', short: 'Auslöser 1' },
    af2:    { kachel: 'k8', block: 'kontext', cls: 'K', family: 'af', group: 'af', label: 'Auslösender Faktor 2', short: 'Auslöser 2' },

    res_p:  { kachel: 'k9', block: 'therapie', cls: 'T', family: 'res_p', group: null, label: 'Personale Ressourcen', short: 'Res. personal' },
    res_s:  { kachel: 'k9', block: 'therapie', cls: 'T', family: 'res_s', group: null, label: 'Soziale Ressourcen', short: 'Res. sozial' },
    w1_1:   { kachel: 'k9', block: 'therapie', cls: 'T', family: 'w1', group: 'w1', label: '1. Welle (1)', short: '1. Welle (1)' },
    w1_2:   { kachel: 'k9', block: 'therapie', cls: 'T', family: 'w1', group: 'w1', label: '1. Welle (2)', short: '1. Welle (2)' },
    w2_1:   { kachel: 'k9', block: 'therapie', cls: 'T', family: 'w2', group: 'w2', label: '2. Welle (1)', short: '2. Welle (1)' },
    w2_2:   { kachel: 'k9', block: 'therapie', cls: 'T', family: 'w2', group: 'w2', label: '2. Welle (2)', short: '2. Welle (2)' },
    w3_1:   { kachel: 'k9', block: 'therapie', cls: 'T', family: 'w3', group: 'w3', label: '3. Welle (1)', short: '3. Welle (1)' },
    w3_2:   { kachel: 'k9', block: 'therapie', cls: 'T', family: 'w3', group: 'w3', label: '3. Welle (2)', short: '3. Welle (2)' },

    bez_m:  { kachel: 'k10', block: 'therapie', cls: 'T', family: 'bez_m', group: null, label: 'Motivorientierte Beziehung', short: 'Beziehung' },
    bez_r:  { kachel: 'k10', block: 'therapie', cls: 'T', family: 'bez_r', group: null, label: 'Rolle nach Motivation', short: 'Rolle (TTMC)' }
  };

  /* =========================================================================
     EXAKTE LÖSUNGSTEXTSTELLEN FÜR ALLE 42 SLOTS x 6 FÄLLE (252 EINTRÄGE)
     Jeder String ist eine exakte Verbatim-Stelle aus den jeweiligen sections.
     ========================================================================= */
  var CASE_SLOT_QUOTES = {
    c_sara: {
      s_int1: [
        'negativen Gedanken über soziale Situationen im Alltag (z. B. Streitigkeiten mit Freund:innen), über schulische Probleme (z. B. anstehende Prüfungen) und über sich selbst (z. B. «Fehler», die sie begangen habe)'
      ],
      s_int2: [
        'Sie versuche sich dann mit Medienkonsum abzulenken. Die Anspannung halte sie jedoch meistens nicht aus («Ich ertrage das nicht mehr.») und der Drang sich zu verletzen steige und steige.'
      ],
      s_ext1: [
        'Insbesondere abends ziehe sie sich in ihr Zimmer zurück'
      ],
      s_ext2: [
        'scharfen Gegenständen, welche sie im Zimmer horte (z. B. Rasierklingen oder Scherben)',
        'Extrem sei es nach einem Ausraster.'
      ],
      r_kog: [
        'katastrophalen Gedanken («Alles ist verloren.»)',
        '«Ich bin ein schlechter Mensch. Alle hassen mich.»',
        '«Ich ertrage das nicht mehr.»'
      ],
      r_emo: [
        'einem starken «Selbsthass»',
        'Verzweiflung und Wut bei Sara auslösen',
        'täglich starke Stimmungsschwankungen'
      ],
      r_phy: [
        'extreme Spannungszustände mit motorischer Unruhe, Zittern und Herzklopfen',
        'manchmal nicht ansprechbar, wie «in Trance» in sich gekehrt und reagiere nur langsam'
      ],
      r_mot: [
        'oberflächliches Ritzen an den Armen und Beinen mit scharfen Gegenständen',
        'Ritzen mit scharfen Objekten an den Armen und Beinen'
      ],
      c_ki_p: [
        'Während der Selbstverletzung und kurz danach fühle sie sich etwas besser und erleichtert.'
      ],
      c_ki_n: [
        'Sie berichtet aber von Schuldgefühlen gegenüber der Adoptivmutter.'
      ],
      c_ke_p: [
        'Die Adoptivmutter zeige sich stets sorgenvoll und gehe dann sehr behutsam mit Sara um.',
        'Seit der Belastungsreaktion der Adoptivmutter befasse er sich vermehrt mit den Schwierigkeiten von Sara.'
      ],
      c_ke_n: [
        'Inzwischen heisse es, dass sie «nur Aufmerksamkeit» suchen würde.',
        'Sie fühle sich enttäuscht und resigniert',
        'Man mache sich Sorgen, dass sie sich mal zu tief verletzen und verbluten könnte.'
      ],
      c_li_p: [
        'Manchmal habe sie Angst, dass die anderen mehr Probleme hätten als sie. Dann würde sie nicht mehr zu ihnen gehören.',
        'Andere Kolleg:innen würden sich auch selbstverletzen.'
      ],
      c_li_n: [
        'dass der Schweregrad der Selbstverletzungen tendenziell zunehme',
        'Es komme immer häufiger vor, dass die Wunden im Spital versorgt werden müssen.',
        'Am meisten würden sie die hässlichen Narben stören.'
      ],
      c_le_p: [
        'versuche Sara durch Liebe und Zuwendung von den Selbstverletzungen abzubringen',
        'damit die Freund:innen sehen würden, wie schlecht es ihr gehe und sie mehr Rücksicht auf sie nehmen würden',
        'Freund:innen treffe sie eher ausserhalb der Schule. Die meisten von ihnen zeigen auch auffälliges Verhalten'
      ],
      c_le_n: [
        'Diese Selbstverletzungen belasten die Adoptiveltern sehr.',
        'Die Schule habe bereits mit Sanktionen gedroht, weil sich Eltern der Mitschüler:innen beschwert hätten.',
        'Sara habe schon viele Freundschaften aufgrund dieser Ausbrüche «verloren».'
      ],
      o_ga1: [
        'Die Anspannung halte sie jedoch meistens nicht aus («Ich ertrage das nicht mehr.»)'
      ],
      o_ga2: [
        'weil sie nichts besonders gut könne',
        '«Ich bin ein schlechter Mensch. Alle hassen mich.»'
      ],
      o_ga3: [
        'Sie sei dann überzeugt, dass die andere Person sie nicht mehr mag.',
        'Alle seien gegen sie und niemand würde sie verstehen.'
      ],
      o_bs1: [
        'Dann verletze sie sich durch oberflächliches Ritzen an den Armen und Beinen',
        'Eventuell damit die Freund:innen sehen würden, wie schlecht es ihr gehe und sie mehr Rücksicht auf sie nehmen würden.'
      ],
      o_bs2: [
        'Gegenüber Gleichaltrigen verhalte sie sich allgemein sehr hilfsbereit, angepasst und unterwürfig.',
        'Sie verhalte sich sehr klammernd in engeren Beziehungen und sei häufig eifersüchtig.'
      ],
      o_bs3: [
        'Sie verhalte sich dann extrem aggressiv gegenüber dieser Person, schreie sie an, schubse und schlage sie.',
        'extreme Wutausbrüche mit (auto-)aggressivem Verhalten'
      ],
      pf1: [
        'Die Mutter sei bei der Geburt relativ jung gewesen. Sie soll Drogen konsumiert haben.'
      ],
      pf2: [
        'Sara zeigte bereits als Kleinkind grosse Mühe, sich zu regulieren. Sie zeigte sich trennungsängstlich (z. B. nicht alleine aufs WC gehen).'
      ],
      uf1: [
        'Sara sei in einem verwahrlosten Zustand im Alter von drei Monaten in Obhut der Behörden übergeben worden.',
        'Sara sei nach sechs Monaten im Kinderheim adoptiert worden. Die Verhältnisse dort seien desolat gewesen.',
        'Bei Konflikten mit Sara habe sie eher nachgegeben und sich aus den Konflikten zurückgezogen.',
        'Er sei bisher beruflich stark engagiert und viel abwesend von Zuhause gewesen.'
      ],
      uf2: [
        'Bereits im Kindergarten sei sie wegen aggressiver Impulsdurchbrüche gegenüber anderen Kindern sozial eher isoliert gewesen.',
        'In der Schulklasse sei sie inzwischen isoliert. Freund:innen treffe sie eher ausserhalb der Schule. Die meisten von ihnen zeigen auch auffälliges Verhalten und hätten viele Probleme.'
      ],
      gb_bin: [
        'Sie scheine solche Zurückweisungen bis heute als Liebesentzug zu erleben. Sara berichtet, sich jeweils als nicht verstanden und abgelehnt zu fühlen.',
        'Auf den Adoptivbruder sei sie extrem eifersüchtig und glaube, ihm gegenüber immer zu kurz zu kommen.',
        'Sara sei in einem verwahrlosten Zustand im Alter von drei Monaten in Obhut der Behörden übergeben worden.'
      ],
      gb_sw: [
        'Bereits im Kindergarten sei sie wegen aggressiver Impulsdurchbrüche gegenüber anderen Kindern sozial eher isoliert gewesen.',
        'Dann hätte sie keine Freunde mehr, weil sie nichts besonders gut könne.',
        'Sara sei keine besonders gute Schülerin.'
      ],
      gb_kon: [
        'Ihre Bezugspersonen würden überfordert reagieren, manchmal selber aggressiv reagieren, manchmal unterstützend, manchmal würden sie sich selber zurückziehen.',
        'Sara zeigte bereits als Kleinkind grosse Mühe, sich zu regulieren.',
        'Bei Konflikten mit Sara habe sie eher nachgegeben und sich aus den Konflikten zurückgezogen.'
      ],
      gb_aut: [
        'Gegenüber Gleichaltrigen verhalte sie sich allgemein sehr hilfsbereit, angepasst und unterwürfig.'
      ],
      af1: [
        'Aktuell sei sie in einer stationären Krisenintervention aufgrund suizidaler Äusserungen. Es handelt sich bereits um ihren dritten stationären Aufenthalt.'
      ],
      af2: [
        'Zur letzten suizidalen Krise sei es aufgrund eines Konfliktes mit den Adoptiveltern gekommen. Diese hätten in einem Gespräch gemeint, dass es eventuell das Beste sei, Sara würde in ein Heim gehen.'
      ],
      res_p: [
        'Irgendwann möchte sie gerne reisen. Sie tanze und höre gerne Musik.',
        'Gegenüber Gleichaltrigen verhalte sie sich allgemein sehr hilfsbereit'
      ],
      res_s: [
        'Die 46-jährige Adoptivmutter ist von Beruf Grundschullehrerin',
        'Seit der Belastungsreaktion der Adoptivmutter befasse er sich vermehrt mit den Schwierigkeiten von Sara.',
        'Bei tiefen Verletzungen melde sie sich jeweils weinend bei den Adoptiveltern, die sie dann ins Spital begleiten würden.'
      ],
      w1_1: [
        'scharfen Gegenständen, welche sie im Zimmer horte (z. B. Rasierklingen oder Scherben)'
      ],
      w1_2: [
        'der Drang sich zu verletzen steige und steige',
        'Sie versuche sich dann mit Medienkonsum abzulenken.'
      ],
      w2_1: [
        'Sie berichtet von katastrophalen Gedanken («Alles ist verloren.»), einem starken «Selbsthass» und dem Wunsch, sich selbst zu bestrafen («Ich bin ein schlechter Mensch. Alle hassen mich.»).',
        'Sara äussert sich ambivalent gegenüber einer Behandlung der Selbstverletzungen.'
      ],
      w2_2: [
        'Die Adoptivmutter zeige sich stets sorgenvoll und gehe dann sehr behutsam mit Sara um. Sie fühle sich verantwortlich und versuche Sara durch Liebe und Zuwendung von den Selbstverletzungen abzubringen.'
      ],
      w3_1: [
        'extreme Spannungszustände mit motorischer Unruhe, Zittern und Herzklopfen'
      ],
      w3_2: [
        'Irgendwann möchte sie gerne reisen. Sie tanze und höre gerne Musik.'
      ],
      bez_m: [
        'Sie zeigt sich im Kontakt misstrauisch und wenig kooperativ. Sie berichtet tendenziell in einem klagenden Ton. Alle seien gegen sie und niemand würde sie verstehen.',
        'Absagen von Verabredungen Verzweiflung und Wut bei Sara auslösen'
      ],
      bez_r: [
        'Sara äussert sich ambivalent gegenüber einer Behandlung der Selbstverletzungen. Am meisten würden sie die hässlichen Narben stören.'
      ]
    },

    c_andrea: {
      s_int1: [
        'schlug die Erleichterung rasch in tiefe Traurigkeit, Leere und heftige Wut auf sich selbst um («Wieder versagt! Ich schaffe es einfach nicht, normale Kontakte zu knüpfen.»).'
      ],
      s_int2: [
        'Die innere Anspannung und das Bedürfnis nach Trost und Betäubung wurden rasch übermächtig.'
      ],
      s_ext1: [
        'Sie war auf die Geburtstagsparty einer Mitschülerin eingeladen. Schon bei der Ankunft in der lauten, vollen Wohnung'
      ],
      s_ext2: [
        'Zu Hause angekommen — ihre Eltern waren auswärts essen',
        'Alleine in der Küche holte sie grosse Mengen Schokolade, Chips, Brot und Gebäck aus den Schränken'
      ],
      r_kog: [
        '«Alle finden mich hässlich und langweilig. Niemand will mit mir reden.»',
        '«Jetzt werde ich wieder dick und noch unansehnlicher!»'
      ],
      r_emo: [
        'Scham und starke Einsamkeit',
        'Ekel vor sich selbst, Herzrasen und panische Angst zuzunehmen'
      ],
      r_phy: [
        'ein unangenehmes Ziehen im Magen',
        'ein schmerzhaftes Völlegefühl («total vollgefressen»), Ekel vor sich selbst, Herzrasen'
      ],
      r_mot: [
        'Nach zwanzig Minuten verliess sie die Feier wortlos, ohne sich von jemandem zu verabschieden.',
        'ass alles in kurzer Zeit hastig auf',
        'ging sie ins Badezimmer und erbrach das Gegessene'
      ],
      c_ki_p: [
        'Auf dem Heimweg war sie zunächst kurz erleichtert, der unangenehmen Situation entkommen zu sein.',
        'Während des Essens fühlte sie sich für einige Minuten abgelenkt, beruhigt und innerlich etwas besser.',
        'Direkt nach dem Erbrechen liess die akute Angst vor der Gewichtszunahme spürbar nach'
      ],
      c_ki_n: [
        'begleitet von Erschöpfung und starker Scham',
        'Unmittelbar danach überfielen sie jedoch ein schmerzhaftes Völlegefühl («total vollgefressen»), Ekel vor sich selbst'
      ],
      c_ke_p: [
        'verliess sie die Feier wortlos, ohne sich von jemandem zu verabschieden',
        'der unangenehmen Situation entkommen zu sein'
      ],
      c_ke_n: [
        'sage Einladungen zu Partys, Geburtstagen und Klassenanlässen immer häufiger ab oder verlasse diese vorzeitig'
      ],
      c_li_p: [
        'Aus Panik vor Gewichtszunahme entdeckte sie das Erbrechen.',
        'liess die akute Angst vor der Gewichtszunahme spürbar nach'
      ],
      c_li_n: [
        'schämt sich zunehmend für ihr Geheimnis und fürchtet bleibende körperliche Schäden',
        'bemerkt zunehmende Müdigkeit, Halsschmerzen und Sorge vor Zahnschäden'
      ],
      c_le_p: [
        'Bisher wissen weder ihre Eltern noch ihre Mitschüler:innen von den Essanfällen.',
        'Offene Konflikte werden in der Familie vermieden und unter den Teppich gekehrt'
      ],
      c_le_n: [
        'Langfristig zieht sie sich immer weiter von Gleichaltrigen zurück, meidet fast alle Jugendaktivitäten'
      ],
      o_ga1: [
        'Sie habe sich tief eingeprägt, dass andere sie nicht ansehnlich finden und nicht mögen.'
      ],
      o_ga2: [
        'Andrea hat seit Jahren das Gefühl, neben ihrer Schwester blass, unscheinbar und weniger wertvoll zu wirken.',
        'Lob und Anerkennung erhält Andrea von ihm fast ausschliesslich für sehr gute Schulnoten oder diszipliniertes Verhalten.'
      ],
      o_ga3: [
        '«Wieder versagt! Ich schaffe es einfach nicht, normale Kontakte zu knüpfen.»'
      ],
      o_bs1: [
        'Häufig stehe sie am Rand, traue sich nicht, Gespräche zu beginnen, und verlasse die Feier nach kurzer Zeit wortlos.'
      ],
      o_bs2: [
        'Vor gut einem Jahr begann sie, strikte Diäten einzuhalten, worauf nach frustrierenden Abenden erste heimliche Essanfälle folgten. Aus Panik vor Gewichtszunahme entdeckte sie das Erbrechen.'
      ],
      o_bs3: [
        'Offene Konflikte werden in der Familie vermieden und unter den Teppich gekehrt',
        'kommentiert regelmässig Andreas Figur, Kleidung und Essverhalten (z. B. «Man muss sich im Griff haben»'
      ],
      pf1: [
        'Andrea beschreibt sich bereits seit dem Primarschulalter als eher schüchtern, ruhig und äusserst sensibel gegenüber Kritik oder abwertenden Blicken.'
      ],
      pf2: [
        'Seither vergleicht sie sich zwanghaft mit anderen Jugendlichen und in sozialen Medien.',
        'traue sich nicht, Gespräche zu beginnen'
      ],
      uf1: [
        'in einem gut situierten, stark leistungs- und aussehensorientierten Elternhaus auf',
        'kommentiert regelmässig Andreas Figur, Kleidung und Essverhalten',
        'Die 20-jährige ältere Schwester studiert Medizin, ist schlank, extrovertiert und gilt im Familienkreis als «perfekt», beliebt und vorbildlich.'
      ],
      uf2: [
        'wurde auf dem Pausenplatz sowie im Sportunterricht wiederholt von Mitschüler:innen wegen ihrer Figur gehänselt.'
      ],
      gb_bin: [
        'Emotionale Themen werden mit ihm kaum besprochen; Lob und Anerkennung erhält Andrea von ihm fast ausschliesslich für sehr gute Schulnoten oder diszipliniertes Verhalten.',
        'In grösseren Gruppen oder auf Partys fühle sie sich rasch fehl am Platz, beobachtet und innerlich einsam.'
      ],
      gb_sw: [
        'kommentiert regelmässig Andreas Figur, Kleidung und Essverhalten',
        'wurde auf dem Pausenplatz sowie im Sportunterricht wiederholt von Mitschüler:innen wegen ihrer Figur gehänselt.',
        'neben ihrer Schwester blass, unscheinbar und weniger wertvoll zu wirken'
      ],
      gb_kon: [
        'Die innere Anspannung und das Bedürfnis nach Trost und Betäubung wurden rasch übermächtig.',
        'wöchentlichen, teilweise bis zu dreimal pro Woche auftretenden Essanfällen'
      ],
      gb_aut: [
        'Offene Konflikte werden in der Familie vermieden und unter den Teppich gekehrt; bei Unstimmigkeiten herrscht stattdessen eisiges Schweigen.',
        '«Man muss sich im Griff haben», «Willst du wirklich noch eine Portion?»'
      ],
      af1: [
        'Mit dem Übertritt ins Gymnasium nahmen die sozialen Anlässe am Wochenende deutlich zu.'
      ],
      af2: [
        'Seit rund einem Jahr leide sie unter wöchentlichen, teilweise bis zu dreimal pro Woche auftretenden Essanfällen mit anschliessendem selbstinduziertem Erbrechen.',
        'meldet sich nach einem vertrauensvollen Gespräch mit der Schulsozialarbeiterin selbstständig in der ambulanten Psychotherapiepraxis an.'
      ],
      res_p: [
        'dass sie leidenschaftlich gerne zeichnet und illustriert, gute schulische Leistungen erbringt',
        'wirkt sie freundlich, reflektiert, gut kontaktfähig und deutlich motiviert, aktiv an einer Veränderung zu arbeiten.'
      ],
      res_s: [
        'zwei langjährige, verlässliche Kindheitsfreundinnen hat, bei denen sie sich grundsätzlich wohlfühlt, wenn sie zu zweit sind',
        'vertrauensvollen Gespräch mit der Schulsozialarbeiterin'
      ],
      w1_1: [
        'Vor gut einem Jahr begann sie, strikte Diäten einzuhalten',
        'Alleine in der Küche holte sie grosse Mengen Schokolade, Chips, Brot und Gebäck aus den Schränken'
      ],
      w1_2: [
        'verlasse die Feier nach kurzer Zeit wortlos',
        'traue sich nicht, Gespräche zu beginnen'
      ],
      w2_1: [
        '«Alle finden mich hässlich und langweilig. Niemand will mit mir reden.»'
      ],
      w2_2: [
        'Als sie sah, wie andere lachten und sich unterhielten, dachte sie sofort: «Alle finden mich hässlich und langweilig. Niemand will mit mir reden.»'
      ],
      w3_1: [
        'Die innere Anspannung und das Bedürfnis nach Trost und Betäubung wurden rasch übermächtig.'
      ],
      w3_2: [
        'Scham und starke Einsamkeit',
        'schlug die Erleichterung rasch in tiefe Traurigkeit, Leere und heftige Wut auf sich selbst um'
      ],
      bez_m: [
        'Lob und Anerkennung erhält Andrea von ihm fast ausschliesslich für sehr gute Schulnoten oder diszipliniertes Verhalten.',
        'kommentiert regelmässig Andreas Figur, Kleidung und Essverhalten'
      ],
      bez_r: [
        'Andrea äussert im Erstgespräch klar den Wunsch, diesen Kreislauf endlich zu durchbrechen',
        'deutlich motiviert, aktiv an einer Veränderung zu arbeiten'
      ]
    },

    c_fraua: {
      s_int1: [
        '«Die anderen haben ja völlig Recht sich zu beschweren — erst arbeite ich ohnehin schon so langsam, und dann will ich auch noch die beste Urlaubszeit für mich beanspruchen.»'
      ],
      s_int2: [
        'schossen Frau A. bereits erschöpft und angespannt folgende Gedanken durch den Kopf',
        'da sie grosse Angst hat, für unzuverlässig, faul oder unkollegial gehalten zu werden.'
      ],
      s_ext1: [
        'die wöchentliche Teambesprechung am vergangenen Dienstag zur Sommer-Urlaubsplanung'
      ],
      s_ext2: [
        'gleichzeitig meldeten auch zwei kinderlose Kolleginnen Interesse an genau diesem Zeitraum an.'
      ],
      r_kog: [
        '«Jetzt sind alle sauer auf mich. Ich bin viel zu egoistisch — ich muss mich einfach noch mehr anstrengen.»',
        '«Ich bin eine richtige Rabenmutter und eine schlechte Pflegerin.»'
      ],
      r_emo: [
        'intensive Schuldgefühle, ein schlechtes Gewissen und grosse Angst vor Ablehnung'
      ],
      r_phy: [
        'starke körperliche Anspannung, innere Unruhe, Nervosität, Druck im Nacken',
        'starken Nackenverspannungen, häufigen Spannungskopfschmerzen, Ein- und Durchschlafstörungen sowie leicht erhöhtem Blutdruck'
      ],
      r_mot: [
        'Daraufhin schwieg Frau A., schaute angespannt zu Boden, trug ihren Ferienwunsch nicht in die Liste ein',
        'arbeitete sie aus Schuldgefühl sogar noch mehr, übernahm freiwillig zwei ungeliebte Spätdienste',
        'zieht sich abends schweigend aufs Sofa oder ins Schlafzimmer zurück'
      ],
      c_ki_p: [
        'Kurzfristig vermied sie so eine direkte Konfrontation im Team, es kam zu keinem Streit, und ihre akute Anspannung sank beim Verlassen des Sitzungszimmers spürbar ab.'
      ],
      c_ki_n: [
        'Gleichzeitig blieb jedoch sofort Unzufriedenheit mit sich selbst und stundenlanges Grübeln zurück'
      ],
      c_ke_p: [
        'es kam zu keinem Streit'
      ],
      c_ke_n: [
        'ihr eigener Urlaubswunsch blieb unvertreten.'
      ],
      c_li_p: [
        'übernahm freiwillig zwei ungeliebte Spätdienste, um vermeintliche Fehler wiedergutzumachen',
        'gilt Frau A. seit Jahren als äusserst gewissenhaft'
      ],
      c_li_n: [
        'doch ihre negativen Selbstschemata verfestigen sich ohne jede Realitätsprüfung, die chronische Erschöpfung nimmt weiter zu'
      ],
      c_le_p: [
        'Langfristig erlebt das Team sie zwar als fügsam und fleissig'
      ],
      c_le_n: [
        'die familiären Belastungen verschärfen sich',
        'zog sich abends weiter von ihrem Ehemann und den Kindern zurück und strich auch die letzte geplante Wanderung'
      ],
      o_ga1: [
        '«Ich bin eine richtige Rabenmutter und eine schlechte Pflegerin.»',
        'weil sie ihm «keine gute Partnerin mehr» sei'
      ],
      o_ga2: [
        'Pflichterfüllung stand über allem, während Fehler oder das Äussern eigener Wünsche streng kritisiert oder als «Egoismus» gerügt wurden.',
        'Ich bin viel zu egoistisch — ich muss mich einfach noch mehr anstrengen.'
      ],
      o_ga3: [
        'da sie grosse Angst hat, für unzuverlässig, faul oder unkollegial gehalten zu werden.',
        'bei Widerspruch erlebte sie scharfe Zurückweisung.'
      ],
      o_bs1: [
        'Daraufhin schwieg Frau A., schaute angespannt zu Boden, trug ihren Ferienwunsch nicht in die Liste ein',
        'kann Bitten der Stationsleitung oder von Kolleginnen kaum ablehnen'
      ],
      o_bs2: [
        'arbeitete sie aus Schuldgefühl sogar noch mehr, übernahm freiwillig zwei ungeliebte Spätdienste',
        'habe danach aber aus schlechtem Gewissen sofort wieder voll weitergearbeitet.'
      ],
      o_bs3: [
        'wolle abends eigentlich nur noch von allen in Ruhe gelassen werden',
        'zieht sich abends schweigend aufs Sofa oder ins Schlafzimmer zurück'
      ],
      pf1: [
        'Beruflich gilt Frau A. seit Jahren als äusserst gewissenhaft, sorgfältig und fachlich sehr kompetent.'
      ],
      pf2: [
        'Frau A. kann Bitten der Stationsleitung oder von Kolleginnen kaum ablehnen',
        'Nach Feierabend grübelt sie oft stundenlang darüber nach, ob sie bei einer Bewohnerin etwas übersehen oder zu langsam gearbeitet habe.'
      ],
      uf1: [
        'wuchs als ältestes von drei Kindern in einem sehr strengen, pflichtbewussten Haushalt auf',
        'musste Frau A. schon ab dem neunten Lebensjahr viel Verantwortung im Haushalt und bei der Betreuung ihrer jüngeren Geschwister übernehmen.'
      ],
      uf2: [
        'Im Pflegeheim herrscht jedoch seit über einem Jahr chronischer Personalmangel mit ständigem Zeitdruck, kurzfristigen Dienstplanänderungen und häufigem Einspringen.'
      ],
      gb_bin: [
        'grosse Angst vor Ablehnung',
        'zieht sich abends schweigend aufs Sofa oder ins Schlafzimmer zurück und hat ein schlechtes Gewissen, weil sie ihm «keine gute Partnerin mehr» sei.'
      ],
      gb_sw: [
        '«Ich bin eine richtige Rabenmutter und eine schlechte Pflegerin.»',
        'habe sie das Gefühl, weder im Beruf noch in der Familie den Anforderungen gerecht zu werden'
      ],
      gb_kon: [
        'ihr «wachse inzwischen alles über den Kopf»',
        'chronischer Personalmangel mit ständigem Zeitdruck, kurzfristigen Dienstplanänderungen und häufigem Einspringen'
      ],
      gb_aut: [
        'trug ihren Ferienwunsch nicht in die Liste ein',
        'ob sie sich «überhaupt erlauben darf», kürzerzutreten und eigene Grenzen zu setzen'
      ],
      af1: [
        'Im Pflegeheim herrscht jedoch seit über einem Jahr chronischer Personalmangel mit ständigem Zeitdruck',
        'die wöchentliche Teambesprechung am vergangenen Dienstag zur Sommer-Urlaubsplanung'
      ],
      af2: [
        'Immer häufiger werde sie wegen Kleinigkeiten gegenüber ihren beiden Kindern laut',
        'vor wenigen Wochen erstmals für zehn Tage wegen akuter Erschöpfung und Nackenschmerzen krankgeschrieben gewesen',
        'kommt auf dringendes Anraten ihres Hausarztes zum psychotherapeutischen Erstgespräch'
      ],
      res_p: [
        'fachlich sehr kompetent',
        'wie sehr sie ihre Kinder liebe und wie wichtig ihr ihre Familie sei. Früher habe sie grosse Freude am Wandern in den Bergen und am gemeinsamen Backen gehabt'
      ],
      res_s: [
        'Er beschreibt sich als hilfsbereit und unterstützend, übernimmt Aufgaben im Haushalt und versucht sie immer wieder aufzumuntern oder zu gemeinsamen Ausflügen zu bewegen.',
        'auf dringendes Anraten ihres Hausarztes'
      ],
      w1_1: [
        'diese Aktivitäten jedoch im letzten halben Jahr komplett aufgegeben',
        'starken Nackenverspannungen, häufigen Spannungskopfschmerzen'
      ],
      w1_2: [
        'Frau A. kann Bitten der Stationsleitung oder von Kolleginnen kaum ablehnen',
        'trug ihren Ferienwunsch nicht in die Liste ein'
      ],
      w2_1: [
        '«Ich bin eine richtige Rabenmutter und eine schlechte Pflegerin.»',
        '«Jetzt sind alle sauer auf mich. Ich bin viel zu egoistisch — ich muss mich einfach noch mehr anstrengen.»'
      ],
      w2_2: [
        'doch ihre negativen Selbstschemata verfestigen sich ohne jede Realitätsprüfung'
      ],
      w3_1: [
        'Nach Feierabend grübelt sie oft stundenlang darüber nach',
        'mit vernichtender Selbstkritik beantwortet'
      ],
      w3_2: [
        'Pflichterfüllung stand über allem, während Fehler oder das Äussern eigener Wünsche streng kritisiert oder als «Egoismus» gerügt wurden.'
      ],
      bez_m: [
        'wirkt jedoch noch unsicher, ob sie sich «überhaupt erlauben darf», kürzerzutreten und eigene Grenzen zu setzen',
        'Sie wirkt beim Eintreten sichtlich erschöpft, angespannt und spricht leise.'
      ],
      bez_r: [
        'Im Gespräch zeigt sie sich kooperativ, wirkt jedoch noch unsicher, ob sie sich «überhaupt erlauben darf», kürzerzutreten und eigene Grenzen zu setzen.'
      ]
    },

    c_herrt: {
      s_int1: [
        'Herr T. stand unter starkem Prüfungsdruck und fühlte sich durch besorgte Fragen des Vaters innerlich eingeengt.'
      ],
      s_int2: [
        'Seither beobachtet er seine eigenen Gedanken mit äusserster Wachsamkeit auf «unmoralische» oder aggressive Impulse.'
      ],
      s_ext1: [
        'beim gemeinsamen Mittagessen',
        'bei gemeinsamen Mahlzeiten'
      ],
      s_ext2: [
        'Als der Vater am Tisch ein Brotmesser benutzte',
        'Als seine Mutter kürzlich zwanzig Minuten später als angekündigt vom Einkaufen zurückkehrte'
      ],
      r_kog: [
        'schoss Herrn T. plötzlich die bildhafte Vorstellung durch den Kopf, er könne dem Vater das Messer aus der Hand nehmen und ihm etwas antun.',
        'bewertet er ihn als moralischen Beweis dafür, im Innersten «böse und undankbar» zu sein.',
        '«Je öfter ich an so etwas denke, desto wahrscheinlicher wird es, dass ich die Kontrolle verliere und es wirklich tue.»'
      ],
      r_emo: [
        'Herr T. erschrak zutiefst',
        'heftige Schuldgefühle',
        'die intensive Angst, den Schreck und die Scham'
      ],
      r_phy: [
        'anhaltender innerer Unruhe, ausgeprägten Einschlafstörungen',
        'Schlafstörungen'
      ],
      r_mot: [
        'vermeidet Herr T. nun gemeinsame Mahlzeiten, isst alleine in seinem Zimmer, versucht aufkommende Gedanken krampfhaft zu unterdrücken und neutralisiert sie mental mit Gegenformeln'
      ],
      c_ki_p: [
        'Kurzfristig sinken Angst und Anspannung nach dem Rückzug oder Neutralisieren zwar spürbar ab'
      ],
      c_ki_n: [
        'Doch bereits kurz darauf drängen sich die unterdrückten Gedanken paradoxerweise noch häufiger und intensiver auf.'
      ],
      c_ke_p: [
        'und die Eltern loben seine Rücksichtnahme.'
      ],
      c_ke_n: [
        'sich zu Hause immer häufiger in seinem Zimmer verschanzt, gemeinsame Mahlzeiten mit seiner Familie meidet'
      ],
      c_li_p: [
        'immer ein «guter und vorbildlicher Sohn» zu sein',
        '«Ich liebe meine Eltern, ich bin ihnen unendlich dankbar»'
      ],
      c_li_n: [
        'Langfristig nehmen die Zwangsgedanken, Schlafstörungen, depressive Erschöpfung'
      ],
      c_le_p: [
        'unterstützen ihn nach eigenen Worten «hingebungsvoll» in seinem gesamten Studium, finanzieren seinen Lebensunterhalt, kochen täglich für ihn und nehmen ihm sämtliche Alltagspflichten ab.'
      ],
      c_le_n: [
        'soziale Isolation und die Blockierung einer eigenständigen Ablösung vom Elternhaus weiter zu.'
      ],
      o_ga1: [
        'bemüht, immer ein «guter und vorbildlicher Sohn» zu sein.'
      ],
      o_ga2: [
        '«Über seine Eltern darf man nicht einmal etwas Schlechtes denken»'
      ],
      o_ga3: [
        'bewertet er ihn als moralischen Beweis dafür, im Innersten «böse und undankbar» zu sein. Zudem ist er überzeugt: «Je öfter ich an so etwas denke, desto wahrscheinlicher wird es, dass ich die Kontrolle verliere und es wirklich tue.»'
      ],
      o_bs1: [
        'vermeidet Herr T. nun gemeinsame Mahlzeiten, isst alleine in seinem Zimmer'
      ],
      o_bs2: [
        'versucht aufkommende Gedanken krampfhaft zu unterdrücken und neutralisiert sie mental mit Gegenformeln'
      ],
      o_bs3: [
        'durch übertriebene Höflichkeit und Fürsorglichkeit'
      ],
      pf1: [
        'Schon als Kind und Jugendlicher lebte Herr T. sehr zurückgezogen, war vorsichtig, angepasst und hatte kaum engere Freunde.',
        'in ungewohnten sozialen Situationen mit Gleichaltrigen zeige er deutliche sozialphobische Tendenzen'
      ],
      pf2: [
        'ausgeprägtes Strukturbedürfnis',
        'bewertet er ihn als moralischen Beweis dafür, im Innersten «böse und undankbar» zu sein'
      ],
      uf1: [
        'unterstützen ihn nach eigenen Worten «hingebungsvoll» in seinem gesamten Studium, finanzieren seinen Lebensunterhalt, kochen täglich für ihn und nehmen ihm sämtliche Alltagspflichten ab.',
        'In der Familie herrschen unausgesprochene, aber sehr strenge moralische Massstäbe'
      ],
      uf2: [
        'hatte kaum engere Freunde. Er war stets ausgesprochen höflich',
        'In den letzten Jahren konzentrierte er sich fast ausschliesslich auf das anspruchsvolle Jurastudium'
      ],
      gb_bin: [
        'Partnerschaftliche Beziehungen habe er bislang nicht gehabt',
        'Ärger, Widerspruch oder offene Abgrenzung wurden in der Familie nie konstruktiv ausgetragen, sondern sofort mit Enttäuschung und moralischer Betroffenheit quittiert.'
      ],
      gb_sw: [
        'bewertet er ihn als moralischen Beweis dafür, im Innersten «böse und undankbar» zu sein',
        'bemüht, immer ein «guter und vorbildlicher Sohn» zu sein'
      ],
      gb_kon: [
        'das Gefühl, sein Leben nicht mehr im Griff zu haben',
        'dass ich die Kontrolle verliere und es wirklich tue'
      ],
      gb_aut: [
        'wohnt auch mit 29 Jahren noch im Haus seiner Eltern',
        'dass ihm diese enge Fürsorge und die ständigen Nachfragen nach seinem Lernfortschritt manchmal zu viel werden; gleichzeitig schämt er sich sofort für dieses Gefühl, da er auf keinen Fall undankbar erscheinen will.'
      ],
      af1: [
        'wobei der Leistungsdruck vor dem bevorstehenden Examen stark anstieg.'
      ],
      af2: [
        'Auslösend für die akute Verschlechterung war eine Situation beim gemeinsamen Mittagessen vor vier Monaten',
        'schoss Herrn T. plötzlich die bildhafte Vorstellung durch den Kopf, er könne dem Vater das Messer aus der Hand nehmen und ihm etwas antun.'
      ],
      res_p: [
        'Als persönliche Stärken zeigen sich eine hohe Intelligenz, grosse Zuverlässigkeit, ausgeprägtes Strukturbedürfnis sowie ein tiefes Interesse an klassischer Literatur und Geschichte.'
      ],
      res_s: [
        'Die Eltern (Vater 61 J., pensionierter Verwaltungsangestellter; Mutter 58 J., Hausfrau) unterstützen ihn nach eigenen Worten «hingebungsvoll»'
      ],
      w1_1: [
        'vermeidet Herr T. nun gemeinsame Mahlzeiten, isst alleine in seinem Zimmer, versucht aufkommende Gedanken krampfhaft zu unterdrücken und neutralisiert sie'
      ],
      w1_2: [
        'hatte kaum engere Freunde',
        'soziale Isolation und die Blockierung einer eigenständigen Ablösung vom Elternhaus'
      ],
      w2_1: [
        'obwohl er genau weiss, dass er seine Eltern liebt und so etwas niemals tun würde',
        'weil er nicht verstehe, «was plötzlich mit mir nicht stimmt»'
      ],
      w2_2: [
        'Doch bereits kurz darauf drängen sich die unterdrückten Gedanken paradoxerweise noch häufiger und intensiver auf.'
      ],
      w3_1: [
        '«Je öfter ich an so etwas denke, desto wahrscheinlicher wird es, dass ich die Kontrolle verliere und es wirklich tue.»'
      ],
      w3_2: [
        'die Blockierung einer eigenständigen Ablösung vom Elternhaus weiter zu'
      ],
      bez_m: [
        'zeigt jedoch spürbare Erleichterung, als er merkt, dass er nicht verurteilt wird.',
        'In der Familie herrschen unausgesprochene, aber sehr strenge moralische Massstäbe'
      ],
      bez_r: [
        'Im therapeutischen Kontakt wirkt er höflich, präzise und zunächst vorsichtig-abwägend'
      ]
    },

    c_lukas: {
      s_int1: [
        'richtet er seine gesamte Aufmerksamkeit nach innen, prüft heimlich seinen Puls am Handgelenk oder auf der Smartwatch und achtet auf jede kleinste körperliche Regung.',
        'Bemerkt er auch nur leichtes Herzklopfen oder leichte Wärme'
      ],
      s_int2: [
        'steigt eine deutliche Erwartungsangst an («Was, wenn es heute wieder losgeht und ich nicht rauskomme?»).'
      ],
      s_ext1: [
        'Schon bevor Lukas einen Zug oder ein Tram betritt'
      ],
      s_ext2: [
        'Sobald er alleine einsteigt und sich die Türen schliessen'
      ],
      r_kog: [
        '«Jetzt bekomme ich einen Herzinfarkt oder falle gleich mitten im Wagen um! Ich verliere die Kontrolle!»'
      ],
      r_emo: [
        'intensive Panik, Todesangst und Hilflosigkeit'
      ],
      r_phy: [
        'starkes Herzrasen, Schwindel, Atemnot, Engegefühl in der Brust, weiche Knie, Schweissausbrüche'
      ],
      r_mot: [
        'steigt Lukas an der nächsten Haltestelle fluchtartig aus. Inzwischen meidet er volle Züge, Trams und geschlossene Räume alleine fast vollständig und nutzt ausgeprägtes Sicherheitsverhalten (nur mit Begleitperson oder Auto fahren, Wasserflasche und Notfalltelefon griffbereit halten, ständig Puls kontrollieren).'
      ],
      c_ki_p: [
        'Kurzfristig klingt die Panik nach dem Aussteigen innerhalb weniger Minuten spürbar ab, was grosse Erleichterung bringt'
      ],
      c_ki_n: [
        'schämt sich aber gleichzeitig für die Verspätungen und Abbrüche.'
      ],
      c_ke_p: [
        'zudem erlebt er durch die Fahrdienste seiner Freunde unmittelbare Sicherheit'
      ],
      c_ke_n: [
        'Verspätungen und Abbrüche',
        'stieg er zwei Stationen zu früh aus'
      ],
      c_li_p: [
        'Um die Situation zu beenden, steigt Lukas an der nächsten Haltestelle fluchtartig aus.',
        'nutzt ausgeprägtes Sicherheitsverhalten'
      ],
      c_li_n: [
        'Langfristig verstärkt sich jedoch die «Angst vor der Angst» (Symptom Stress), Lukas traut seinem eigenen Körper immer weniger («Ich bin schwach und verletzlich»)'
      ],
      c_le_p: [
        'lasse er sich derzeit von Freunden mit dem Auto mitnehmen',
        'rät, sich «lieber zu schonen»'
      ],
      c_le_n: [
        'meidet zunehmend auch volle Hörsäle und Einkaufszentren und gerät in eine unangenehme Abhängigkeit von seinem Umfeld, die sein Studium ernsthaft gefährdet.'
      ],
      o_ga1: [
        'Harmlose körperliche Beschwerden wie Bauchschmerzen, Schwindel oder leichtes Herzklopfen nach dem Sport wurden von ihr sofort als potenziell gefährlich dramatisiert',
        '«Jetzt bekomme ich einen Herzinfarkt oder falle gleich mitten im Wagen um!'
      ],
      o_ga2: [
        'Lukas traut seinem eigenen Körper immer weniger («Ich bin schwach und verletzlich»)'
      ],
      o_ga3: [
        '«Pass bloss auf, es kann jederzeit etwas Schlimmes passieren!»'
      ],
      o_bs1: [
        'Inzwischen meidet er volle Züge, Trams und geschlossene Räume alleine fast vollständig',
        'steigt Lukas an der nächsten Haltestelle fluchtartig aus.'
      ],
      o_bs2: [
        'nutzt ausgeprägtes Sicherheitsverhalten (nur mit Begleitperson oder Auto fahren, Wasserflasche und Notfalltelefon griffbereit halten, ständig Puls kontrollieren)'
      ],
      o_bs3: [
        'Um überhaupt an die Hochschule zu gelangen, lasse er sich derzeit von Freunden mit dem Auto mitnehmen oder arbeite von zu Hause aus.'
      ],
      pf1: [
        'Lukas beschreibt sich selbst als schon immer körperlich sensibel; bereits als Jugendlicher nahm er in Stressphasen oder nach wenig Schlaf rasch Herzklopfen oder leichte Kreislaufreaktionen wahr.'
      ],
      pf2: [
        'Bemerkt er auch nur leichtes Herzklopfen oder leichte Wärme, denkt er augenblicklich: «Jetzt bekomme ich einen Herzinfarkt oder falle gleich mitten im Wagen um! Ich verliere die Kontrolle!»'
      ],
      uf1: [
        'Die 55-jährige Mutter (kaufmännische Angestellte) beschreibt er als liebevoll, aber sehr ängstlich und stark überbehütend. Schon in der Kindheit warnte sie ihn unentwegt vor Krankheiten, Unfällen und körperlichen Risiken'
      ],
      uf2: [
        'Der 58-jährige Vater (Techniker) war ruhig, sachlich und freundlich, hielt sich aber in Erziehungsfragen weitgehend zurück',
        'Harmlose körperliche Beschwerden wie Bauchschmerzen, Schwindel oder leichtes Herzklopfen nach dem Sport wurden von ihr sofort als potenziell gefährlich dramatisiert und ärztlich abgeklärt.'
      ],
      gb_bin: [
        'Vor fünf Monaten trennte sich seine damalige Freundin überraschend von ihm'
      ],
      gb_sw: [
        'Lukas traut seinem eigenen Körper immer weniger («Ich bin schwach und verletzlich»)',
        'fürchtet Lukas ernsthaft, sein Studium nicht mehr regulär abschliessen zu können.'
      ],
      gb_kon: [
        'Ich verliere die Kontrolle!»',
        'intensive Panik, Todesangst und Hilflosigkeit'
      ],
      gb_aut: [
        'sehr ängstlich und stark überbehütend',
        'gerät in eine unangenehme Abhängigkeit von seinem Umfeld'
      ],
      af1: [
        'Vor fünf Monaten trennte sich seine damalige Freundin überraschend von ihm, während gleichzeitig eine intensive Prüfungsphase mit mehreren schwierigen Modulen lief.'
      ],
      af2: [
        'Auf dem Weg zu einer Prüfung erlebte er in einem überfüllten, heissen Pendlerzug seine erste schwere Panikattacke mit massivem Herzrasen, Schwindel und dem Gefühl, keine Luft mehr zu bekommen.'
      ],
      res_p: [
        'eine ausgeprägte analytische Stärke, Freude an Bewegung — er spielte bis vor Kurzem leidenschaftlich gerne Basketball — sowie eine hohe Veränderungsmotivation und gute Problemlösefähigkeiten',
        'Lukas wurde als körperlich völlig gesund eingestuft.'
      ],
      res_s: [
        'verfügt Lukas über einen guten, verlässlichen Freundeskreis'
      ],
      w1_1: [
        'meidet er volle Züge, Trams und geschlossene Räume alleine fast vollständig und nutzt ausgeprägtes Sicherheitsverhalten'
      ],
      w1_2: [
        'nahm er in Stressphasen oder nach wenig Schlaf rasch Herzklopfen oder leichte Kreislaufreaktionen wahr'
      ],
      w2_1: [
        'Eine gründliche kardiologische und internistische Abklärung (EKG, Belastungs-EKG, grosses Blutbild) ergab keinerlei organischen Befund; Lukas wurde als körperlich völlig gesund eingestuft.'
      ],
      w2_2: [
        'Trotz dieser medizinischen Entwarnung hält sich die Angst hartnäckig.',
        '«Jetzt bekomme ich einen Herzinfarkt oder falle gleich mitten im Wagen um!'
      ],
      w3_1: [
        'richtet er seine gesamte Aufmerksamkeit nach innen, prüft heimlich seinen Puls am Handgelenk oder auf der Smartwatch'
      ],
      w3_2: [
        'seine Mobilität und Selbstständigkeit zurückzugewinnen',
        'sein Studium nicht mehr regulär abschliessen zu können'
      ],
      bez_m: [
        'ausgeprägte analytische Stärke',
        'gute Problemlösefähigkeiten',
        'seine Mobilität und Selbstständigkeit zurückzugewinnen'
      ],
      bez_r: [
        'Er zeigt sich im Erstgespräch sichtlich belastet, aber klar entschlossen und hoch motiviert, seine Mobilität und Selbstständigkeit zurückzugewinnen.'
      ]
    },

    c_elena: {
      s_int1: [
        'begann sie sofort noch im Bett über die verpasste Beförderung und den Konflikt mit ihrer Vorgesetzten zu grübeln.'
      ],
      s_int2: [
        'Bei dem Gedanken an das für den Nachmittag vereinbarte Kaffeetreffen mit ihrer besten Freundin erwartete sie sofort Überforderung und quälende Scham («Sie wird merken, wie kaputt und erfolglos ich bin, und über die Arbeit fragen»).'
      ],
      s_ext1: [
        'Am vergangenen Samstagmorgen wachte Elena gegen neun Uhr alleine in ihrer abgedunkelten Wohnung auf.'
      ],
      s_ext2: [
        'Ohne feste Tagesstruktur',
        'das für den Nachmittag vereinbarte Kaffeetreffen mit ihrer besten Freundin'
      ],
      r_kog: [
        '«Ich bin völlig wertlos, ich habe auf ganzer Linie versagt, meine Zukunft ist aussichtslos — ich muss perfekt sein, sonst zähle ich nichts!»'
      ],
      r_emo: [
        'Elena fühlte tiefe Traurigkeit, innere Leere, Hoffnungslosigkeit und Scham'
      ],
      r_phy: [
        'begleitet von bleierner Müdigkeit, schwerer körperlicher Erschöpfung und einem dumpfen Druck auf der Brust.'
      ],
      r_mot: [
        'Schliesslich schickte sie ihrer Freundin kurzfristig eine Textnachricht mit einer Ausrede, sagte das Treffen ab, drehte sich wieder um und blieb bis zum späten Nachmittag im abgedunkelten Zimmer liegen.',
        'hat vor sechs Wochen auch ihr geliebtes Chorsingen aufgegeben'
      ],
      c_ki_p: [
        'Kurzfristig vermied sie durch das Liegenbleiben und die Absage die erwartete Anstrengung, unangenehme Fragen zum Job und mögliche Scham, was zunächst eine minimale Entlastung brachte.'
      ],
      c_ki_n: [
        'Gleichzeitig vertieften sich jedoch unmittelbar Schuldgefühle wegen der Absage und endlose Grübelschleifen'
      ],
      c_ke_p: [
        'unangenehme Fragen zum Job'
      ],
      c_ke_n: [
        'die Freundin reagierte enttäuscht.'
      ],
      c_li_p: [
        'Sie wird merken, wie kaputt und erfolglos ich bin',
        'vermied sie durch das Liegenbleiben und die Absage die erwartete Anstrengung'
      ],
      c_li_n: [
        'Langfristig verliert Elena immer mehr positive Verstärker und Erfolgserlebnisse, ihre depressive Stimmung und Antriebslosigkeit vertiefen sich weiter'
      ],
      c_le_p: [
        'beantwortet Nachrichten erst nach Tagen',
        'am Wochenende oft den gesamten Tag alleine im Bett verbringe'
      ],
      c_le_n: [
        'und selbst nahestehende Freunde ziehen sich zunehmend verunsichert zurück.'
      ],
      o_ga1: [
        'ich muss perfekt sein, sonst zähle ich nichts!»',
        'Selbst gute Noten wurden kritisch kommentiert («Mit einer 5 bist du noch nicht gut genug — da war sicher noch mehr drin»)'
      ],
      o_ga2: [
        'In der Familie waren Zuwendung, Stolz und Anerkennung stark an schulische und berufliche Spitzenleistungen geknüpft.'
      ],
      o_ga3: [
        'Gefühle wie Traurigkeit, Überforderung oder Selbstzweifel hatten in der Familie keinen Platz und galten als Zeichen von Schwäche oder mangelnder Disziplin («Man reisst sich zusammen und jammert nicht»).'
      ],
      o_bs1: [
        'Elena war über ihre gesamte Schul-, Studien- und Berufszeit hinweg extrem ehrgeizig, gewissenhaft und perfektionistisch. Überdurchschnittliche Leistung und makellose Projektabschlüsse dienten ihr stets als wichtigste Quelle von Selbstwert und Anerkennung.'
      ],
      o_bs2: [
        'Stück für Stück zog sie sich aus ihrem Freundeskreis zurück',
        'blieb bis zum späten Nachmittag im abgedunkelten Zimmer liegen'
      ],
      o_bs3: [
        '«Man reisst sich zusammen und jammert nicht»'
      ],
      pf1: [
        'extrem ehrgeizig, gewissenhaft und perfektionistisch'
      ],
      pf2: [
        'Überdurchschnittliche Leistung und makellose Projektabschlüsse dienten ihr stets als wichtigste Quelle von Selbstwert und Anerkennung.',
        'endlose Grübelschleifen'
      ],
      uf1: [
        'wuchs zusammen mit einer zwei Jahre älteren Schwester in einem leistungsorientierten Akademikerhaushalt auf',
        'waren Zuwendung, Stolz und Anerkennung stark an schulische und berufliche Spitzenleistungen geknüpft',
        'Fehler führten zu kühler Enttäuschung'
      ],
      uf2: [
        'Gefühle wie Traurigkeit, Überforderung oder Selbstzweifel hatten in der Familie keinen Platz und galten als Zeichen von Schwäche oder mangelnder Disziplin'
      ],
      gb_bin: [
        'waren Zuwendung, Stolz und Anerkennung stark an schulische und berufliche Spitzenleistungen geknüpft',
        'Stück für Stück zog sie sich aus ihrem Freundeskreis zurück'
      ],
      gb_sw: [
        'Sie erlebt sich als völlige Versagerin, zweifelt an all ihren früheren Erfolgen',
        'Selbst gute Noten wurden kritisch kommentiert'
      ],
      gb_kon: [
        'Seit diesem Ereignis brach Elenas bisherige Bewältigungsstrategie zusammen.',
        'Ohne feste Tagesstruktur'
      ],
      gb_aut: [
        'hat vor sechs Wochen auch ihr geliebtes Chorsingen aufgegeben, weil ihr dafür «die Energie und Berechtigung» fehle.',
        'Mit einer 5 bist du noch nicht gut genug — da war sicher noch mehr drin'
      ],
      af1: [
        'Zu ihrer grossen Erschütterung wurde sie bei der Beförderung übergangen und eine extern rekrutierte Kollegin vorgezogen.'
      ],
      af2: [
        'Im anschliessenden Feedbackgespräch kam es zu einem belastenden Konflikt mit ihrer Vorgesetzten, die Elenas Arbeitsweise als «zu verbissen» kritisierte.'
      ],
      res_p: [
        'ihre hohe Zuverlässigkeit, ihre sprachliche Gewandtheit, ihre berufliche Fachkompetenz',
        'ihr geliebtes Chorsingen'
      ],
      res_s: [
        'ihre warmherzige Schwester sowie eine langjährige beste Freundin zu nennen, die sich regelmässig nach ihr erkundigt.'
      ],
      w1_1: [
        'verliert Elena immer mehr positive Verstärker und Erfolgserlebnisse',
        'hat vor sechs Wochen auch ihr geliebtes Chorsingen aufgegeben'
      ],
      w1_2: [
        'falle es ihr extrem schwer, morgens überhaupt aus dem Bett zu kommen',
        'Ohne feste Tagesstruktur'
      ],
      w2_1: [
        '«Ich bin völlig wertlos, ich habe auf ganzer Linie versagt, meine Zukunft ist aussichtslos'
      ],
      w2_2: [
        'ich muss perfekt sein, sonst zähle ich nichts!»'
      ],
      w3_1: [
        'begann sie sofort noch im Bett über die verpasste Beförderung und den Konflikt mit ihrer Vorgesetzten zu grübeln',
        'endlose Grübelschleifen'
      ],
      w3_2: [
        '«Mit einer 5 bist du noch nicht gut genug — da war sicher noch mehr drin»',
        '«Man reisst sich zusammen und jammert nicht»'
      ],
      bez_m: [
        'In der Familie waren Zuwendung, Stolz und Anerkennung stark an schulische und berufliche Spitzenleistungen geknüpft.',
        'sehe kaum noch Perspektiven'
      ],
      bez_r: [
        'äussert sich jedoch im Erstgespräch skeptisch und resigniert, ob eine Therapie bei ihr überhaupt etwas verändern könne («Bei mir ist wohl einfach die Luft draussen»).',
        'Gegenüber dem Therapieprozess zeigt sie sich zwar noch skeptisch und unsicher, bringt aber gleichzeitig einen spürbaren Leidensdruck mit.'
      ]
    }
  };

  /* =========================================================================
     KLINISCHE FIT-BEZIEHUNGEN ZWISCHEN KVT-FAMILIEN (PROZENTUALER FIT)
     ========================================================================= */
  var PAIR_RELATIONS = [
    // Situative Kette: S <-> R <-> O
    { a: 'r_kog', b: 'o_ga', pct: 80,
      pro: 'Situative automatische Gedanken spiegeln häufig direkt überdauernde Grundannahmen (O) wider.',
      con: 'In der Fallkonzeption trennen wir strikt zwischen dem akuten Gedanken in der konkreten Situation (R-Kognitiv) und dem überdauernden Schema (O-Grundannahme).' },
    { a: 'r_kog', b: 's_int', pct: 80,
      pro: 'Innere Gedanken und Grübelschleifen können sowohl als vorausgehender Auslöser (S-Internal) als auch als kognitive Reaktion (R-Kognitiv) wirken.',
      con: 'S-Internal beschreibt den vorausgehenden Zustand vor dem Problemverhalten, R-Kognitiv die zugespitzte Kognition im Moment des Problemverhaltens.' },
    { a: 'r_emo', b: 's_int', pct: 75,
      pro: 'Emotionale Anspannung oder Stimmungslagen leiten das Problemverhalten oft ein (S-Internal) und prägen gleichzeitig die emotionale Reaktion (R).',
      con: 'Für die saubere S-R-C-Trennung steht in S-Internal die Ausgangslage und in R-Emotional das akute Gefühl während der Reaktion.' },
    { a: 'r_mot', b: 'o_bs', pct: 80,
      pro: 'Das konkrete motorische Problemverhalten (R) ist oft die sichtbare Ausprägung einer überdauernden Bewältigungsstrategie (O).',
      con: 'R-Motorisch beschreibt die beobachtbare Handlung in dieser einen Episode; O-Bewältigungsstrategie meint das übergreifende Muster inklusive dahinterstehendem Bedürfnis.' },
    { a: 's_ext', b: 'af', pct: 75,
      pro: 'Ein äusserer Auslöser kann sowohl situativ (S-External) als auch biografisch-aktuell (Auslösender Faktor) relevant sein.',
      con: 'S-External benennt den konkreten Ort, Zeitpunkt oder Reiz einer einzelnen Episode; der Auslösende Faktor (Kachel 8) erklärt, warum die Symptomatik aktuell eskalierte.' },

    // Kontextuelle Kette: Personenfaktoren <-> Umweltfaktoren <-> Grundbedürfnisse <-> O
    { a: 'uf', b: 'gb_bin', pct: 80,
      pro: 'Familiäre oder soziale Belastungsfaktoren (Umweltfaktoren) führen fast immer direkt zu einer Verletzung des Bindungsbedürfnisses.',
      con: 'Umweltfaktoren (Kachel 6) beschreiben die äusseren Rahmenbedingungen (Was geschah im Umfeld?), Grundbedürfnis Bindung (Kachel 7) die daraus resultierende psychische Verletzung.' },
    { a: 'uf', b: 'gb_sw', pct: 80,
      pro: 'Kritik, Ausgrenzung oder Vergleiche im Umfeld (Kachel 6) greifen unmittelbar das Grundbedürfnis nach Selbstwert (Kachel 7) an.',
      con: 'Kachel 6 erfasst den sozialen Belastungsfaktor von aussen; Kachel 7 fokussiert explizit auf die Verletzung des Grundbedürfnisses nach Selbstwerterhöhung.' },
    { a: 'uf', b: 'gb_kon', pct: 75,
      pro: 'Unberechenbare, inkonsequente oder überfordernde Umweltbedingungen (Kachel 6) frustrieren Orientierung und Kontrolle (Kachel 7).',
      con: 'Kachel 6 bleibt auf der Ebene der Umweltbedingungen; Kachel 7 benennt konkret die Verletzung von Orientierung/Kontrolle.' },
    { a: 'uf', b: 'gb_aut', pct: 75,
      pro: 'Strenge Normen oder Überbehütung im Umfeld (Kachel 6) schränken die Autonomieentwicklung (Kachel 7) direkt ein.',
      con: 'Umweltfaktoren beschreiben das Verhalten der Bezugspersonen, Grundbedürfnis Autonomie die eingeschränkte Selbstbestimmung der Person.' },
    { a: 'pf', b: 'gb_kon', pct: 75,
      pro: 'Personale Regulationsdefizite (Kachel 5) hängen eng mit dem erlebten Kontrollverlust (Kachel 7) zusammen.',
      con: 'Kachel 5 erfasst die überdauernde Disposition der Person, Kachel 7 die spezifische Grundbedürfnisfrustration.' },
    { a: 'pf', b: 'gb_sw', pct: 75,
      pro: 'Ein vulnerables Selbstbild oder Perfektionismus (Kachel 5) korrespondiert eng mit einem verletzten Selbstwertbedürfnis (Kachel 7).',
      con: 'Personenfaktoren benennen biografische/temperamentelle Dispositionen; Kachel 7 ordnet explizit die vier Grundbedürfnisse zu.' },
    { a: 'pf', b: 'o_ga', pct: 70,
      pro: 'Personale Vulnerabilitäten bilden den Nährboden für dysfunktionale Grundannahmen (O).',
      con: 'Kachel 5 gehört zur kontextuellen Entstehungsgeschichte, Kachel 4 (O) zu den aktuell handlungsleitenden Schemata.' },
    { a: 'pf', b: 'o_bs', pct: 70,
      pro: 'Temperament und Defizite in der Emotionsregulation prägen, welche Bewältigungsstrategien (O) entwickelt werden.',
      con: 'Kachel 5 fragt nach der personalen Prädisposition, Kachel 4 nach der konkreten funktionalen Bewältigungsstrategie.' },
    { a: 'o_ga', b: 'gb_bin', pct: 75,
      pro: 'Grundannahmen über Ablehnung oder Verlassenwerden entstehen direkt aus Verletzungen des Bindungsbedürfnisses.',
      con: 'O-Grundannahmen formulieren die kognitive Überzeugung («Ich werde verlassen»), Kachel 7 das zugrunde liegende frustrierte Bedürfnis.' },
    { a: 'o_ga', b: 'gb_sw', pct: 75,
      pro: 'Selbstabwertende Grundannahmen stehen in direktem Zusammenhang mit einer Selbstwertverletzung.',
      con: 'In Kachel 4 wird der konkrete Glaubenssatz festgehalten, in Kachel 7 die biografische Bedürfnisverletzung.' },
    { a: 'o_bs', b: 'gb_aut', pct: 75,
      pro: 'Überanpassung oder Unterwerfung als Bewältigungsstrategie (O) frustriert systematisch das Grundbedürfnis nach Autonomie.',
      con: 'Kachel 4 fokussiert auf das strategische Verhaltensmuster, Kachel 7 auf das dadurch verletzte Grundbedürfnis.' },
    { a: 'o_bs', b: 'gb_kon', pct: 75,
      pro: 'Kontroll- oder Vermeidungsstrategien (O) dienen der Kompensation eines verletzten Kontrollbedürfnisses.',
      con: 'Kachel 4 beschreibt die Bewältigungsstrategie, Kachel 7 die zugrunde liegende Bedürfnisverletzung.' },
    { a: 'pf', b: 'uf', pct: 65,
      pro: 'Personale und familiär-soziale Belastungsfaktoren greifen im Vulnerabilitäts-Stress-Modell eng ineinander.',
      con: 'Kachel 5 erfasst personinterne/biologische Faktoren, Kachel 6 ausschliesslich familiäre, schulische oder soziale Umweltbedingungen.' },
    { a: 'uf', b: 'af', pct: 65,
      pro: 'Chronische Umweltbelastungen können bei einer Eskalation zum aktuellen Auslöser werden.',
      con: 'Umweltfaktoren (Kachel 6) wirken längerfristig prädisponierend, der Auslösende Faktor (Kachel 8) markiert den konkreten aktuellen Auslöser der Krise.' },

    // Konsequenzen untereinander (kurz/lang, intern/extern, +/-)
    { a: 'c_ki_p', b: 'c_li_p', pct: 75,
      pro: 'Beide Felder beschreiben internale positive bzw. entlastende Folgen (Funktionalität) des Problemverhaltens.',
      con: 'Achte auf die Zeitachse: kurzfristig tritt die Folge unmittelbar nach dem Verhalten ein, langfristig über Wochen/Monate.' },
    { a: 'c_ki_n', b: 'c_li_n', pct: 75,
      pro: 'Beide Felder erfassen unangenehme innere Folgen (C intern -) des Problemverhaltens.',
      con: 'Kurzfristig beschreibt unmittelbare Folgen wie Schuld oder Scham, langfristig die Chronifizierung, Narben oder Symptomverschärfung.' },
    { a: 'c_ke_p', b: 'c_le_p', pct: 75,
      pro: 'Beide Felder erfassen verstärkende Reaktionen aus dem sozialen Umfeld (C extern +).',
      con: 'Unterscheide zwischen unmittelbarer sozialer Reaktion in der Episode (kurzfristig) und stabilisierten Beziehungsmustern (langfristig).' },
    { a: 'c_ke_n', b: 'c_le_n', pct: 75,
      pro: 'Beide Felder beschreiben negative Rückmeldungen oder Verluste im Umfeld (C extern -).',
      con: 'Kurzfristig tritt die Reaktion unmittelbar nach dem Verhalten auf; langfristig zeigen sich soziale Isolation, Sanktionen oder Überlastung.' },
    { a: 'c_ki_p', b: 'c_ke_p', pct: 70,
      pro: 'Beide erfassen kurzfristige Verstärker, die das Problemverhalten unmittelbar aufrechterhalten.',
      con: 'Intern betrifft innere Zustände (Erleichterung, Spannungsabbau), extern sichtbare Reaktionen anderer Personen (Zuwendung, Schutz).' },
    { a: 'c_li_n', b: 'c_le_n', pct: 70,
      pro: 'Beide beschreiben gravierende langfristige Kosten des Problemverhaltens.',
      con: 'Intern umfasst eigene Symptome/Schemata/körperliche Schäden, extern Belastungen von Familie, Schule, Arbeit oder Freundschaften.' },

    // Therapieplanung (K9) & Beziehung (K10) Verknüpfungen mit Analysefeldern
    { a: 's_ext', b: 'w1', pct: 80,
      pro: 'Externale Auslöser (z. B. gehortete Klingen, Zug, Küche) sind der direkte Ansatzpunkt für Interventionen der 1. Welle (Stimuluskontrolle, Exposition).',
      con: 'Für die 1. Welle muss die Stelle klar als verhaltensorientierter Interventionsansatzpunkt (Stimuluskontrolle/Exposition/Aktivitätsaufbau) genutzt werden.' },
    { a: 'r_mot', b: 'w1', pct: 75,
      pro: 'Das konkrete motorische Problem- oder Vermeidungsverhalten ist der direkte Zielbereich verhaltensorientierter 1.-Welle-Methoden.',
      con: 'Kachel 2 beschreibt das Problemverhalten analytisch; Kachel 9 (1. Welle) leitet daraus gezielte Lern-/Verhaltensinterventionen ab.' },
    { a: 'r_kog', b: 'w2', pct: 80,
      pro: 'Dysfunktionale Kognitionen sind der klassische Ansatzpunkt für Interventionen der 2. Welle (Sokratischer Dialog, Umstrukturierung, Verhaltensexperiment).',
      con: 'Kachel 2 benennt die Kognition in der S-R-C-Analyse; Kachel 9 (2. Welle) nutzt sie als therapeutisches Arbeitsziel.' },
    { a: 'o_ga', b: 'w2', pct: 80,
      pro: 'Grundannahmen und starre Imperative werden in der 2. Welle direkt überprüft und umstrukturiert.',
      con: 'Kachel 4 erfasst die bestehende Grundannahme; Kachel 9 (2. Welle) fokussiert auf ihre kognitive Bearbeitung.' },
    { a: 'r_phy', b: 'w3', pct: 75,
      pro: 'Starke Spannungszustände und Körperreaktionen sind ein wichtiger Ansatzpunkt für 3.-Welle-Methoden (DBT-Stresstoleranz, Achtsamkeit).',
      con: 'Kachel 2 beschreibt das Symptom physiologisch; Kachel 9 (3. Welle) nutzt es für Achtsamkeits- oder Stresstoleranzinterventionen.' },
    { a: 'r_emo', b: 'w3', pct: 75,
      pro: 'Schmerzhafte primäre Emotionen (Scham, Einsamkeit, Anspannung) bilden den Kern emotionsfokussierter/akzeptanzbasierter 3.-Welle-Arbeit.',
      con: 'Kachel 2 beschreibt die Emotion im Problemverhalten; Kachel 9 (3. Welle) leitet Akzeptanz-, Mitgefühls- oder Emotionsarbeit ab.' },
    { a: 'res_p', b: 'w3', pct: 75,
      pro: 'Persönliche Werte, Interessen und Visionen (z. B. Reisen, Musik) dienen direkt der ACT-Werteorientierung in der 3. Welle.',
      con: 'Ressourcen benennen bestehende Stärken; die 3. Welle verknüpft sie explizit mit werteorientiertem Handeln.' },
    { a: 'res_s', b: 'w2', pct: 70,
      pro: 'Soziale Ressourcen (z. B. engagierte Eltern/Partner) können in der 2. Welle über Psychoedukation und Ressourcenaktivierung einbezogen werden.',
      con: 'Das Ressourcenfeld sammelt primär die vorhandenen Schutzfaktoren, während Kachel 9 (2. Welle) konkrete Interventionen plant.' },
    { a: 'bez_m', b: 'bez_r', pct: 80,
      pro: 'Motivorientierte Beziehungsgestaltung (Sachse) und Therapeut:innenrolle nach Veränderungsmotivation (TTMC) greifen im Therapieprozess direkt ineinander.',
      con: 'Beziehungsgestaltung (Sachse) orientiert sich an zentralen Beziehungsmotiven (Anerkennung, Verlässlichkeit, Autonomie); die Rolle (TTMC) richtet sich nach dem Motivationsstadium (z. B. Ambivalenz vs. Vorbereitung).' },
    { a: 'gb_bin', b: 'bez_m', pct: 75,
      pro: 'Das verletzte Bindungsbedürfnis zeigt direkt an, welche Beziehungsmotive (Wichtigkeit, Verlässlichkeit) komplementär bedient werden müssen.',
      con: 'Kachel 7 beschreibt die biografische Verletzung, Kachel 10 die daraus abgeleitete therapeutische Beziehungsgestaltung.' },
    { a: 'gb_sw', b: 'bez_m', pct: 75,
      pro: 'Ein verletztes Selbstwertbedürfnis verlangt nach leistungsfreier Anerkennung in der motivorientierten Beziehungsgestaltung.',
      con: 'Kachel 7 bleibt auf der Analyseebene, Kachel 10 übersetzt dies in das therapeutische Beziehungsangebot.' },
    { a: 'gb_aut', b: 'bez_m', pct: 75,
      pro: 'Frustrierte Autonomie ist ein direkter Hinweis auf das Beziehungsmotiv Autonomie & Grenzen in Kachel 10.',
      con: 'Kachel 7 erfasst die Bedürfnisverletzung, Kachel 10 die therapeutische Umsetzung.' },
    { a: 'res_p', b: 'res_s', pct: 70,
      pro: 'Beide Felder gehören zu den nutzbaren Ressourcen für die Therapieplanung.',
      con: 'Personale Ressourcen liegen in der Person selbst (Interessen, Fähigkeiten, Motivation), soziale Ressourcen im Umfeld (Familie, Freunde, Fachpersonen).' },
    { a: 'w1', b: 'w2', pct: 70,
      pro: 'Beide gehören zur verhaltenstherapeutischen Interventionsplanung und werden im Fall oft kombiniert.',
      con: '1. Welle setzt lerntheoretisch am Verhalten/Auslöser an (Exposition, Stimuluskontrolle, Aktivitätsaufbau), 2. Welle kognitiv an Gedanken und Grundannahmen.' },
    { a: 'w2', b: 'w3', pct: 70,
      pro: 'Beide arbeiten mit dem Umgang mit Gedanken und Gefühlen in der Therapieplanung.',
      con: '2. Welle prüft und verändert Gedankeninhalte (Umstrukturierung, Experiment), 3. Welle verändert die Haltung zu Erleben (Achtsamkeit, Akzeptanz, Defusion, Modusarbeit).' },
    { a: 'w1', b: 'w3', pct: 70,
      pro: 'Beide liefern konkrete Strategien für schwierige Situationen im Alltag.',
      con: '1. Welle nutzt klassische/operante Prinzipien (Stimuluskontrolle, Habituation), 3. Welle Achtsamkeit, Akzeptanz, Werte und Emotionsregulation.' }
  ];

  function normText(s) {
    return String(s || '')
      .toLowerCase()
      .replace(/ß/g, 'ss')
      .replace(/[«»„“"']/g, '')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function findQuoteSpansInCase(c, quoteList) {
    var spans = [];
    if (!c || !Array.isArray(c.sections) || !Array.isArray(quoteList)) return spans;
    quoteList.forEach(function (q) {
      if (!q) return;
      for (var si = 0; si < c.sections.length; si++) {
        var txt = String(c.sections[si].t || '');
        var pos = txt.indexOf(q);
        if (pos >= 0) {
          spans.push({ secIdx: si, start: pos, end: pos + q.length, text: q });
          break;
        }
      }
    });
    return spans;
  }

  function getCaseSolutionMap(c) {
    var map = {};
    if (!c || !c.id) return map;
    var qMap = CASE_SLOT_QUOTES[c.id] || {};
    Object.keys(SLOT_META).forEach(function (sk) {
      var quotes = qMap[sk] || [];
      map[sk] = findQuoteSpansInCase(c, quotes);
    });
    return map;
  }

  function spanOverlapScore(a, b) {
    if (!a || !b || a.secIdx !== b.secIdx) return 0;
    var inter = Math.min(a.end, b.end) - Math.max(a.start, b.start);
    if (inter <= 0) return 0;
    var aLen = Math.max(1, a.end - a.start);
    var bLen = Math.max(1, b.end - b.start);
    var covA = inter / aLen;
    var covB = inter / bLen;
    // Also accept meaningful partial highlight (at least 10 chars or 22% of either span)
    if (inter < 8 && covA < 0.35 && covB < 0.35) return 0;
    return Math.max(covA, covB);
  }

  function textOverlapFallback(aText, bText) {
    var na = normText(aText);
    var nb = normText(bText);
    if (!na || !nb || na.length < 6) return 0;
    if (nb.indexOf(na) >= 0 || na.indexOf(nb) >= 0) return 0.9;
    var wordsA = na.split(/[^a-zäöü0-9]+/).filter(function (w) { return w.length >= 4; });
    if (!wordsA.length) return 0;
    var hits = 0;
    wordsA.forEach(function (w) { if (nb.indexOf(w) >= 0) hits++; });
    var ratio = hits / wordsA.length;
    return ratio >= 0.45 ? ratio : 0;
  }

  function compareEvidenceToSpans(ev, spans) {
    var best = 0;
    var hasCoords = (typeof ev.secIdx === 'number' && typeof ev.start === 'number' && typeof ev.end === 'number');
    for (var i = 0; i < spans.length; i++) {
      var s = spans[i];
      var sc = hasCoords
        ? spanOverlapScore(ev, s)
        : (ev.text ? textOverlapFallback(ev.text, s.text) : 0);
      if (sc > best) best = sc;
    }
    return best;
  }

  function getPairRelation(targetSk, matchedSk) {
    if (targetSk === matchedSk) {
      return {
        pct: 100,
        pro: 'Die gewählte Textstelle belegt genau dieses Feld präzise und eindeutig.',
        con: null
      };
    }
    var tMeta = SLOT_META[targetSk];
    var mMeta = SLOT_META[matchedSk];
    if (!tMeta || !mMeta) {
      return {
        pct: 20,
        pro: 'Die Stelle stammt aus dem Falltext.',
        con: 'Die gewählte Textstelle passt inhaltlich nicht zu diesem Feld.'
      };
    }

    // Same sibling group (e.g. uf1 <-> uf2, s_int1 <-> s_int2, o_ga1..3)
    if (tMeta.group && tMeta.group === mMeta.group) {
      return {
        pct: 100,
        pro: 'Die Textstelle passt exakt in diese Kachel-Unterkategorie (Reihenfolge der Nummerierung ist austauschbar).',
        con: null
      };
    }

    // Explicit clinical pair matrix
    for (var i = 0; i < PAIR_RELATIONS.length; i++) {
      var r = PAIR_RELATIONS[i];
      if ((r.a === tMeta.family && r.b === mMeta.family) || (r.b === tMeta.family && r.a === mMeta.family)) {
        return { pct: r.pct, pro: r.pro, con: r.con };
      }
    }

    // Same Kachel, different sub-dimension
    if (tMeta.kachel === mMeta.kachel) {
      return {
        pct: 70,
        pro: 'Die Textstelle liegt bereits in der richtigen Oberkachel (' + tMeta.kachel.toUpperCase() + ').',
        con: 'Innerhalb der Kachel belegt sie jedoch primär «' + mMeta.label + '» statt «' + tMeta.label + '».'
      };
    }

    // Same major block (situativ / kontext / therapie)
    if (tMeta.block === mMeta.block) {
      var blkName = tMeta.block === 'situativ' ? 'Situative Problemanalyse (S-R-C-O)'
        : tMeta.block === 'kontext' ? 'Kontextuelle Problemanalyse (Entstehung/Auslöser)'
        : 'Therapieplanung & Beziehungsgestaltung';
      return {
        pct: 45,
        pro: 'Die Textstelle gehört zum selben Hauptbereich (' + blkName + ').',
        con: 'Klinisch-funktional gehört sie primär zu «' + mMeta.label + '» und beantwortet die Leitfrage von «' + tMeta.label + '» nicht direkt.'
      };
    }

    // Different major block
    return {
      pct: 15,
      pro: 'Die Textstelle ist eine reale Fallinformation.',
      con: 'Sie gehört in einen anderen Bereich der Fallkonzeption («' + mMeta.label + '») und ist für «' + tMeta.label + '» fachlich unpassend.'
    };
  }

  function keywordScore(slotObj, combinedText) {
    var kws = (slotObj && Array.isArray(slotObj.kw)) ? slotObj.kw : [];
    var nt = normText(combinedText);
    if (!nt || !kws.length) return { pct: 0, hits: 0, total: kws.length };
    var hits = 0;
    kws.forEach(function (w) {
      if (nt.indexOf(normText(w)) >= 0) hits++;
    });
    if (hits === 0) return { pct: 15, hits: 0, total: kws.length };
    if (hits >= 2 || hits >= Math.ceil(kws.length * 0.5)) return { pct: 100, hits: hits, total: kws.length };
    return { pct: 65, hits: hits, total: kws.length };
  }

  function snippet(txt, maxLen) {
    var s = String(txt || '').trim();
    if (s.length <= maxLen) return s;
    return s.slice(0, maxLen - 1) + '…';
  }

  function evaluateSlot(c, slotKey, assignedList, freeText, siblingClaims, solMap) {
    var meta = SLOT_META[slotKey];
    var slotObj = c && c.slots ? c.slots[slotKey] : null;
    var allSol = solMap || getCaseSolutionMap(c);
    var ownSpans = allSol[slotKey] || [];
    var modelQuote = ownSpans.length ? ownSpans[0].text : '';
    var modelText = slotObj ? slotObj.m : '';
    var evList = Array.isArray(assignedList) ? assignedList : [];
    var trimmedFree = String(freeText || '').trim();

    // Combine comments from assigned items + free text for hybrid keyword check
    var notesCombined = [trimmedFree];
    evList.forEach(function (ev) {
      if (ev.comment) notesCombined.push(ev.comment);
      if (ev.text) notesCombined.push(ev.text);
    });
    var kwRes = keywordScore(slotObj, notesCombined.join(' '));

    // Case A: Completely empty
    if (evList.length === 0 && !trimmedFree) {
      return {
        slotKey: slotKey,
        pct: 0,
        tier: 'empty',
        mode: 'empty',
        matchedSlotKey: null,
        matchedSlotLabel: null,
        modelQuote: modelQuote,
        modelText: modelText,
        ranking: [
          {
            rank: 1,
            pct: 100,
            isPrimary: true,
            isUserPick: false,
            slotKey: slotKey,
            label: meta ? meta.label : slotKey,
            quote: modelQuote,
            pro: modelText,
            con: null
          }
        ]
      };
    }

    // Case B: User assigned one or more highlighted text passages
    if (evList.length > 0) {
      // Check if any assigned passage hits this slot's own spans OR an unclaimed sibling slot's spans
      var groupKeys = (meta && meta.group)
        ? Object.keys(SLOT_META).filter(function (k) { return SLOT_META[k].group === meta.group; })
        : [slotKey];

      var bestExact = null;
      var duplicateSiblingHit = null;

      for (var ei = 0; ei < evList.length; ei++) {
        var ev = evList[ei];
        // Priority 1: exact own slot spans
        var ownOv = compareEvidenceToSpans(ev, ownSpans);
        if (ownOv > 0) {
          var claimId = slotKey;
          if (!siblingClaims || !siblingClaims[claimId]) {
            if (!bestExact || ownOv > bestExact.ov) {
              bestExact = { ev: ev, claimKey: claimId, ov: ownOv, isOwn: true };
            }
          } else {
            duplicateSiblingHit = { ev: ev, claimKey: claimId };
          }
        }
        // Priority 2: interchangeable sibling slot spans
        for (var gi = 0; gi < groupKeys.length; gi++) {
          var gk = groupKeys[gi];
          if (gk === slotKey) continue;
          var sibSpans = allSol[gk] || [];
          var sibOv = compareEvidenceToSpans(ev, sibSpans);
          if (sibOv > 0) {
            if (!siblingClaims || !siblingClaims[gk]) {
              if (!bestExact || (!bestExact.isOwn && sibOv > bestExact.ov)) {
                bestExact = { ev: ev, claimKey: gk, ov: sibOv, isOwn: false };
              }
            } else if (!duplicateSiblingHit) {
              duplicateSiblingHit = { ev: ev, claimKey: gk };
            }
          }
        }
      }

      if (bestExact) {
        if (siblingClaims) siblingClaims[bestExact.claimKey] = slotKey;
        var matchedSpans = allSol[bestExact.claimKey] || ownSpans;
        var matchedQuote = matchedSpans.length ? matchedSpans[0].text : modelQuote;
        var matchedModel = (c.slots[bestExact.claimKey] && c.slots[bestExact.claimKey].m) || modelText;
        var rankingOk = [
          {
            rank: 1,
            pct: 100,
            isPrimary: true,
            isUserPick: true,
            slotKey: slotKey,
            label: (meta ? meta.label : slotKey) + ' · Deine Zuordnung',
            quote: bestExact.ev.text || matchedQuote,
            pro: bestExact.isOwn
              ? 'Exakter Textbeleg für dieses Feld. Musterlösung: ' + matchedModel
              : 'Exakter Textbeleg für diese Unterkategorie (Reihenfolge der Nummerierung ist austauschbar). Musterlösung: ' + matchedModel,
            con: null
          }
        ];
        // Also see if this exact quote also overlaps another non-sibling slot (educational nuance)
        var altOverlap = null;
        Object.keys(allSol).forEach(function (otherSk) {
          if (otherSk === slotKey || groupKeys.indexOf(otherSk) >= 0) return;
          var ov2 = compareEvidenceToSpans(bestExact.ev, allSol[otherSk]);
          if (ov2 > 0 && !altOverlap) {
            var rel2 = getPairRelation(slotKey, otherSk);
            if (rel2.pct >= 70) {
              altOverlap = { sk: otherSk, rel: rel2 };
            }
          }
        });
        if (altOverlap) {
          rankingOk.push({
            rank: 2,
            pct: altOverlap.rel.pct,
            isPrimary: false,
            isUserPick: false,
            slotKey: altOverlap.sk,
            label: 'Verwandte Ebene: ' + SLOT_META[altOverlap.sk].label,
            quote: null,
            pro: altOverlap.rel.pro,
            con: altOverlap.rel.con
          });
        }
        return {
          slotKey: slotKey,
          pct: 100,
          tier: 'ok',
          mode: 'span',
          matchedSlotKey: bestExact.claimKey,
          matchedSlotLabel: SLOT_META[bestExact.claimKey] ? SLOT_META[bestExact.claimKey].label : slotKey,
          modelQuote: matchedQuote,
          modelText: matchedModel,
          ranking: rankingOk
        };
      }

      // Duplicate sibling quote (same passage assigned twice across e.g. uf1 and uf2)
      if (duplicateSiblingHit) {
        return {
          slotKey: slotKey,
          pct: 50,
          tier: 'partial',
          mode: 'duplicate',
          matchedSlotKey: duplicateSiblingHit.claimKey,
          matchedSlotLabel: SLOT_META[duplicateSiblingHit.claimKey] ? SLOT_META[duplicateSiblingHit.claimKey].label : slotKey,
          modelQuote: modelQuote,
          modelText: modelText,
          ranking: [
            {
              rank: 1,
              pct: 100,
              isPrimary: true,
              isUserPick: false,
              slotKey: slotKey,
              label: (meta ? meta.label : slotKey) + ' · Gesuchte zweite Stelle',
              quote: modelQuote,
              pro: 'Musterlösung: ' + modelText,
              con: null
            },
            {
              rank: 2,
              pct: 50,
              isPrimary: false,
              isUserPick: true,
              slotKey: duplicateSiblingHit.claimKey,
              label: 'Deine Zuordnung (bereits im Geschwisterfeld genutzt)',
              quote: duplicateSiblingHit.ev.text,
              pro: 'Die markierte Textstelle passt inhaltlich grundsätzlich in diese Kachel.',
              con: 'Du hast dieselbe Belegstelle bereits im anderen Feld dieser Kachel zugeordnet — hier wird ein weiterer eigenständiger Faktor aus dem Falltext gesucht.'
            }
          ]
        };
      }

      // Otherwise: find which OTHER slot(s) the user's highlighted passage(s) overlap with best
      var bestOther = null;
      evList.forEach(function (ev) {
        Object.keys(allSol).forEach(function (otherSk) {
          if (otherSk === slotKey) return;
          var ov = compareEvidenceToSpans(ev, allSol[otherSk]);
          if (ov > 0) {
            var rel = getPairRelation(slotKey, otherSk);
            if (!bestOther || rel.pct > bestOther.rel.pct || (rel.pct === bestOther.rel.pct && ov > bestOther.ov)) {
              bestOther = { sk: otherSk, ov: ov, rel: rel, ev: ev };
            }
          }
        });
      });

      if (bestOther) {
        var finalPct = bestOther.rel.pct;
        var extraNote = null;
        // If user also wrote strong slot-specific comment/Freitext, give small transparent credit (max +10, cap 90)
        var userNoteOnly = [trimmedFree].concat(evList.map(function (x) { return x.comment || ''; })).join(' ').trim();
        if (userNoteOnly) {
          var noteKw = keywordScore(slotObj, userNoteOnly);
          if (noteKw.hits >= 1 && finalPct < 85) {
            finalPct = Math.min(85, finalPct + 10);
            extraNote = 'Dein eigener Kommentar nennt bereits passende Kernbegriffe (+10% Bonus).';
          }
        }
        var tier = finalPct >= 80 ? 'partial' : (finalPct >= 45 ? 'partial' : 'bad');
        return {
          slotKey: slotKey,
          pct: finalPct,
          tier: tier,
          mode: 'span_other',
          matchedSlotKey: bestOther.sk,
          matchedSlotLabel: SLOT_META[bestOther.sk] ? SLOT_META[bestOther.sk].label : bestOther.sk,
          modelQuote: modelQuote,
          modelText: modelText,
          ranking: [
            {
              rank: 1,
              pct: 100,
              isPrimary: true,
              isUserPick: false,
              slotKey: slotKey,
              label: (meta ? meta.label : slotKey) + ' · 100% Optimal-Stelle',
              quote: modelQuote,
              pro: 'Musterlösung: ' + modelText,
              con: null
            },
            {
              rank: 2,
              pct: finalPct,
              isPrimary: false,
              isUserPick: true,
              slotKey: bestOther.sk,
              label: 'Deine Stelle gehört primär zu: ' + SLOT_META[bestOther.sk].label,
              quote: bestOther.ev.text,
              pro: bestOther.rel.pro + (extraNote ? ' ' + extraNote : ''),
              con: bestOther.rel.con
            }
          ]
        };
      }

      // Highlighted text didn't match any anchor span directly — fallback to keyword check on marked text + note
      var fbPct = kwRes.pct;
      var fbTier = fbPct >= 95 ? 'ok' : (fbPct >= 45 ? 'partial' : 'bad');
      return {
        slotKey: slotKey,
        pct: fbPct,
        tier: fbTier,
        mode: 'span_kw',
        matchedSlotKey: fbPct >= 65 ? slotKey : null,
        matchedSlotLabel: fbPct >= 65 ? (meta ? meta.label : slotKey) : 'Keine direkte Lösungsstelle',
        modelQuote: modelQuote,
        modelText: modelText,
        ranking: [
          {
            rank: 1,
            pct: 100,
            isPrimary: true,
            isUserPick: fbPct >= 95,
            slotKey: slotKey,
            label: (meta ? meta.label : slotKey) + ' · Muster-Stelle',
            quote: modelQuote,
            pro: 'Musterlösung: ' + modelText,
            con: null
          },
          {
            rank: 2,
            pct: fbPct,
            isPrimary: false,
            isUserPick: true,
            slotKey: null,
            label: 'Deine Markierung' + (fbPct >= 65 ? ' (inhaltlicher Treffer)' : ' (nicht als Belegstelle hinterlegt)'),
            quote: evList[0].text,
            pro: fbPct >= 65
              ? 'Deine Markierung bzw. Notiz deckt zentrale Schlüsselbegriffe dieses Feldes ab.'
              : 'Du hast eine Passage aus dem Falltext herangezogen.',
            con: fbPct >= 95
              ? null
              : 'Für einen präzisen Nachweis im Falltext liegt die treffendste Belegstelle an der oben gezeigten Muster-Stelle.'
          }
        ]
      };
    }

    // Case C: Freitext only (no text highlight assigned)
    var ftPct = kwRes.pct;
    var ftTier = ftPct >= 95 ? 'ok' : (ftPct >= 45 ? 'partial' : 'bad');
    return {
      slotKey: slotKey,
      pct: ftPct,
      tier: ftTier,
      mode: 'freitext',
      matchedSlotKey: ftPct >= 65 ? slotKey : null,
      matchedSlotLabel: 'Freitext-Notiz',
      modelQuote: modelQuote,
      modelText: modelText,
      ranking: [
        {
          rank: 1,
          pct: 100,
          isPrimary: true,
          isUserPick: ftPct >= 95,
          slotKey: slotKey,
          label: (meta ? meta.label : slotKey) + ' · Muster-Stelle im Text',
          quote: modelQuote,
          pro: 'Musterlösung: ' + modelText,
          con: null
        },
        {
          rank: 2,
          pct: ftPct,
          isPrimary: false,
          isUserPick: true,
          slotKey: null,
          label: 'Deine Freitext-Antwort (ohne Textmarkierung)',
          quote: snippet(trimmedFree, 110),
          pro: ftPct >= 65
            ? 'Inhaltlich erkennbare Fachbegriffe für dieses Feld.'
            : 'Eigene Notiz eingetragen.',
          con: ftPct >= 95
            ? 'Tipp: Markiere künftig zusätzlich die Textstelle links, dann wird der Fit noch präziser bewertet.'
            : 'Wichtige Kernaspekte fehlen noch — markiere am besten direkt die passende Belegstelle links im Falltext.'
        }
      ]
    };
  }

  function evaluateKachel(c, kid, slotKeys, evidenceBySlot, textsBySlot) {
    var keys = Array.isArray(slotKeys) ? slotKeys : [];
    var solMap = getCaseSolutionMap(c);
    var siblingClaims = {};
    var slotResults = {};
    var sum = 0;

    // Pass 1: evaluate slots that have exact own-span hits first so sibling claims are fair
    var ordered = keys.slice().sort(function (a, b) {
      var evA = (evidenceBySlot && evidenceBySlot[a]) || [];
      var evB = (evidenceBySlot && evidenceBySlot[b]) || [];
      var hitA = evA.some(function (ev) { return compareEvidenceToSpans(ev, solMap[a] || []) > 0; }) ? 0 : 1;
      var hitB = evB.some(function (ev) { return compareEvidenceToSpans(ev, solMap[b] || []) > 0; }) ? 0 : 1;
      return hitA - hitB;
    });

    ordered.forEach(function (sk) {
      var res = evaluateSlot(
        c,
        sk,
        (evidenceBySlot && evidenceBySlot[sk]) || [],
        (textsBySlot && textsBySlot[sk]) || '',
        siblingClaims,
        solMap
      );
      slotResults[sk] = res;
      sum += res.pct;
    });

    var avgPct = keys.length ? Math.round(sum / keys.length) : 0;
    return {
      kachelId: kid,
      pct: avgPct,
      slots: slotResults
    };
  }

  function buildSolutionSections(c, checkedKachelnSet, fullChecked) {
    if (!c || !Array.isArray(c.sections)) return [];
    var solMap = getCaseSolutionMap(c);
    var showAll = Boolean(fullChecked);
    var activeKeys = Object.keys(SLOT_META).filter(function (sk) {
      if (showAll) return true;
      return checkedKachelnSet && checkedKachelnSet.has(SLOT_META[sk].kachel);
    });

    return c.sections.map(function (sec, si) {
      var solSpans = [];
      activeKeys.forEach(function (sk) {
        var meta = SLOT_META[sk];
        var spans = solMap[sk] || [];
        var slotModel = (c.slots && c.slots[sk] && c.slots[sk].m) ? c.slots[sk].m : '';
        spans.forEach(function (sp) {
          if (sp.secIdx !== si) return;
          solSpans.push({
            start: sp.start,
            end: sp.end,
            cls: meta.cls,
            label: meta.kachel.toUpperCase() + ' · ' + meta.label,
            status: 'info',
            tooltip: meta.kachel.toUpperCase() + ' · ' + meta.label + (slotModel ? ' — ' + slotModel : '')
          });
        });
      });
      return {
        heading: sec.h,
        plainText: sec.t,
        solutions: solSpans
      };
    });
  }

  function getEvidenceBySlotFromAnns(anns) {
    var map = {};
    (anns || []).forEach(function (a) {
      if (!a || !Array.isArray(a.slots)) return;
      a.slots.forEach(function (st) {
        if (!st || !st.key) return;
        if (!map[st.key]) map[st.key] = [];
        map[st.key].push({
          annId: a.id,
          secIdx: a.secIdx,
          start: a.start,
          end: a.end,
          text: a.text || '',
          comment: a.comment || '',
          color: a.color || 'yellow'
        });
      });
    });
    return map;
  }

  global.KvtCaseFit = {
    SLOT_META: SLOT_META,
    CASE_SLOT_QUOTES: CASE_SLOT_QUOTES,
    getCaseSolutionMap: getCaseSolutionMap,
    evaluateSlot: evaluateSlot,
    evaluateKachel: evaluateKachel,
    buildSolutionSections: buildSolutionSections,
    getEvidenceBySlotFromAnns: getEvidenceBySlotFromAnns
  };
})(window);
