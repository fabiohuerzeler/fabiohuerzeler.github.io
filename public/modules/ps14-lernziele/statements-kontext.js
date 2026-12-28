/**
 * PS1-4 KVTdle Lernziele – Block II: Kontextuelle Verhaltensanalyse (Kacheln 5–8)
 * 56 Aussagen (pf_bio:6, pf_psy:6, uf_fam:6, uf_soz:6, gb_bin:6, gb_sw:6, gb_kon:6, gb_aut:6, af:8)
 * Null Ueberlappung mit den 6 Faellen im Fall-Nachweis-Labor.
 */
(function () {
  "use strict";

  window.PS14_LZ_STATEMENTS_KONTEXT = [
    // =========================================================================
    // K5 · PERSONENFAKTOREN – BIOLOGISCH / HEREDITÄR (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_pf_bio_01",
      fieldId: "pf_bio",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Sowohl bei Herrn M.s Vater als auch bei seinem älteren Bruder wurden im Erwachsenenalter Zwangsstörungen bzw. ausgeprägte Angsterkrankungen diagnostiziert.",
      hint: "Welcher Kontextfaktor erfasst familiäre Häufungen mit Hinweis auf genetische Vulnerabilität?",
      whyRight: "Die familiäre Häufung von Zwangs- und Angsterkrankungen bei Verwandten ersten Grades verweist auf eine hereditäre/biologische Vulnerabilität (K5: Personenfaktoren biologisch).",
      traps: {
        uf_fam: "Zwar spielen Eltern auch als Modell eine Rolle, die ausdrückliche diagnostische Häufung bei Vater und Bruder steht im PS1-4-Schema primär für genetische/hereditäre Belastungsfaktoren (K5 bio).",
        pf_psy: "Hier steht die familiär-genetische Vorbelastung im Vordergrund, nicht ein individuelles psychologisches Persönlichkeitsmerkmal."
      }
    },
    {
      id: "kvt_pf_bio_02",
      fieldId: "pf_bio",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Timon kam sechs Wochen zu früh zur Welt, benötigte nach der Geburt intensivmedizinische Überwachung und zeigte im ersten Lebensjahr starke Regulationsprobleme beim Schlafen und Essen.",
      hint: "Wohin gehören Frühgeburtlichkeit und frühkindliche biologische Startbedingungen?",
      whyRight: "Frühgeburtlichkeit und frühe neurobiologische Regulationsauffälligkeiten im Säuglingsalter gehören zu den biologischen/konstitutionellen Personenfaktoren (K5 bio).",
      traps: {
        uf_fam: "Die Frühgeburt ist kein Erziehungs- oder Umweltmerkmal, sondern eine biologische Personenbedingung.",
        af: "Ein Ereignis bei der Geburt vor 15 Jahren ist kein aktueller Auslöser (K8), sondern ein prädisponierender Faktor (K5)."
      }
    },
    {
      id: "kvt_pf_bio_03",
      fieldId: "pf_bio",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Seit Beginn der Perimenopause vor zwei Jahren treten bei Frau K. vermehrt hormonell bedingte nächtliche Hitzewallungen auf, die ihren Tiefschlaf wiederholt unterbrechen.",
      hint: "Handelt es sich bei hormonellen Hitzewallungen um eine situative Angstreaktion oder einen biologischen Personenfaktor?",
      whyRight: "Hormonelle Veränderungen in der Perimenopause als körperliche Vulnerabilitätsbedingung zählen zu den biologischen Personenfaktoren (K5 bio).",
      traps: {
        r_phy: "R-physiologisch erfasst akute autonome Reaktionen in der Problemszene (z. B. Herzrasen durch Grübeln); die hormonelle Umstellung ist ein überdauernder biologischer Faktor (K5).",
        af: "Falls die Umstellung eine dauerhafte körperliche Grundlage bildet, gehört sie in K5 bio; akute psychosoziale Einschnitte kämen in K8."
      }
    },
    {
      id: "kvt_pf_bio_04",
      fieldId: "pf_bio",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Aufgrund einer angeborenen Bindegewebsschwäche und einer familiär erhöhten Neigung zu Bluthochdruck war Herr R. bereits ab dem 40. Lebensjahr kardiologisch vorbelastet.",
      hint: "Unterscheide die langjährige körperliche Grunddisposition (K5) vom konkreten Herzinfarkt vor sechs Monaten (K8).",
      whyRight: "Die angeborene Bindegewebsschwäche und hereditäre Hypertonie bilden die somatisch-biologische Prädisposition im Hintergrund (K5 bio).",
      traps: {
        af: "Der akute Herzinfarkt vor einigen Monaten wäre der auslösende Faktor (K8); die angeborene und familiäre Vorbelastung seit Jahren ist K5 bio.",
        c_li_n: "Dies ist keine Folge des Schonverhaltens, sondern bestand schon lange vor Störungsbeginn."
      }
    },
    {
      id: "kvt_pf_bio_05",
      fieldId: "pf_bio",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Bereits als Baby reagierte Lea aussergewöhnlich schreckhaft auf laute Geräusche und neue Gesichter; sie galt von Geburt an als sehr reizempfindlich mit rasch anspringender vegetativer Erregbarkeit.",
      hint: "Wohin gehört ein von Geburt an beobachtbares gehemmtes Temperament (Behavioral Inhibition)?",
      whyRight: "Ein bereits im Säuglingsalter sichtbares, biologisch mitbedingtes Temperamentsmerkmal (hohe Reizempfindlichkeit / Behavioral Inhibition) gehört zu den biologisch-konstitutionellen Personenfaktoren (K5 bio).",
      traps: {
        r_phy: "Es geht nicht um eine einzelne aktuelle Angstreaktion, sondern um eine angeborene Grunddisposition seit dem Säuglingsalter.",
        uf_fam: "Schreckhaftigkeit von Geburt an ist eine Personenvariable, kein Merkmal der Eltern."
      }
    },
    {
      id: "kvt_pf_bio_06",
      fieldId: "pf_bio",
      difficulty: "ableiten",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "In der mütterlichen Linie kam Alkoholabhängigkeit über zwei Generationen hinweg vor, und Tobias verträgt nach eigenen Angaben seit seiner Jugend grosse Mengen Alkohol ohne rasche körperliche Warnsignale.",
      hint: "Welche biologische Komponente steckt hinter familiärer Suchtbelastung und geringer Alkoholsensitivität?",
      whyRight: "Eine genetisch mitbedingte geringe Alkoholsensitivität («viel vertragen») und familiäre Suchthäufung gelten als klassische biologisch-hereditäre Risikofaktoren (K5 bio).",
      traps: {
        c_li_n: "Hier wird nicht die erst später erworbene Toleranz beschrieben, sondern eine bereits seit Jugend bestehende familiär-biologische Disposition.",
        uf_fam: "Zwar prägen trinkende Angehörige auch sozial, die fehlenden körperlichen Warnsignale über zwei Generationen weisen hier klar auf K5 bio."
      }
    },

    // =========================================================================
    // K5 · PERSONENFAKTOREN – PSYCHOLOGISCH / LERNGESCHICHTLICH (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_pf_psy_01",
      fieldId: "pf_psy",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Schon seit der Primarschule zeigte Marco eine sehr niedrige Frustrationstoleranz und erhebliche Mühe, starke Wutgefühle eigenständig herunterzuregulieren.",
      hint: "Achte auf die zeitliche Perspektive (seit der Primarschule) und die Art der Einschränkung (Emotionsregulation).",
      whyRight: "Langjährig bestehende Defizite in der Emotionsregulation und niedrige Frustrationstoleranz zählen genau wie im Prüfungsbeispiel zu den psychologischen Personenfaktoren (K5 psy).",
      traps: {
        r_emo: "R-emotional betrifft die akute Wut in einer einzelnen Szene; eine seit der Primarschule bestehende Regulationsschwäche gehört in K5 psy.",
        pf_bio: "Hier stehen erlernte/psychologische Regulationsfähigkeiten im Fokus, keine rein somatischen oder genetischen Befunde."
      }
    },
    {
      id: "kvt_pf_psy_02",
      fieldId: "pf_psy",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Seit ihrer Jugend prägen ein brüchiges Selbstbild, ausgeprägte Selbstunsicherheit in Gruppen und eine starke Neigung zur selbstkritischen Grübelei Nadias Persönlichkeit.",
      hint: "Wohin gehören überdauernde psychologische Vulnerabilitäten wie negatives Selbstbild und Selbstunsicherheit?",
      whyRight: "Ein seit der Jugend bestehendes negatives Selbstbild und hohe Selbstunsicherheit gehören im 10-Kachel-Modell zu den psychologischen Personenfaktoren (K5 psy).",
      traps: {
        o_ga: "O-Grundannahmen werden als konkrete innere Glaubenssätze formuliert («Ich bin unfähig»); die übergeordnete biografische Beschreibung des Selbstbildes steht in K5 psy.",
        gb_sw: "K7 erklärt, durch welche Erfahrungen der Selbstwert verletzt wurde; K5 psy benennt das resultierende Personenmerkmal."
      }
    },
    {
      id: "kvt_pf_psy_03",
      fieldId: "pf_psy",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Bereits während der gesamten Mittelschulzeit hatte Jonas grosse Schwierigkeiten in der Selbstorganisation, realistischen Zeitplanung und im eigenständigen Strukturieren längerer Arbeiten.",
      hint: "Sind überdauernde Defizite in Selbstorganisation und Zeitplanung ein situativer Auslöser oder ein Personenfaktor?",
      whyRight: "Überdauernde Defizite in Selbstorganisation und Planungskompetenz (analog zu «desorganisiert» im Prüfungsbeispiel) sind psychologische Personenfaktoren (K5 psy).",
      traps: {
        s_ext: "Unordnung auf dem Tisch in einer konkreten Szene wäre S-external; jahrelange Defizite in Selbstorganisation gehören in K5 psy.",
        r_mot: "Es wird keine einzelne Ausweichhandlung beschrieben, sondern ein überdauerndes Kompetenzdefizit der Person."
      }
    },
    {
      id: "kvt_pf_psy_04",
      fieldId: "pf_psy",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen)",
      statement: "Seit einer schweren Magen-Darm-Grippe im Alter von neun Jahren zeigt Noemi eine ausgeprägte erhöhte Angstsensitivität gegenüber jeglichen körperlichen Magen- und Übelkeitssignalen.",
      hint: "Welche psychologische Disposition entstand damals und begleitet sie seither?",
      whyRight: "Die früh erworbene hohe Angstsensitivität gegenüber Körperempfindungen ist ein prädisponierender psychologischer Personenfaktor (K5 psy).",
      traps: {
        s_int: "Ein konkretes Völlegefühl heute im Restaurant ist S-internal; die seit dem 9. Lebensjahr bestehende Angstsensitivität gehört in K5 psy.",
        af: "Ein Erlebnis im Alter von neun Jahren liegt zwanzig Jahre zurück und ist ein Entstehungsfaktor (K5), kein aktueller Auslöser (K8)."
      }
    },
    {
      id: "kvt_pf_psy_05",
      fieldId: "pf_psy",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Alina fiel es schon als Jugendliche sehr schwer, Langeweile und leichte Niedergeschlagenheit ohne sofortige äussere Ablenkung auszuhalten; sie verfügt kaum über konstruktive Strategien zur Selbstberuhigung.",
      hint: "Wohin gehört ein überdauerndes Defizit an konstruktiven Selbstberuhigungsstrategien?",
      whyRight: "Das seit der Jugend bestehende Defizit in der eigenständigen Emotions- und Langeweileregulation ist ein psychologischer Personenfaktor (K5 psy).",
      traps: {
        o_bs: "K4 (O) benennt die aktive problematische Strategie (Shopping) samt Bedürfnis; K5 psy benennt das zugrunde liegende biografische Fähigkeitsdefizit.",
        s_int: "Es handelt sich um eine überdauernde Eigenschaft seit der Jugend, nicht um einen einzelnen abendlichen Auslöser."
      }
    },
    {
      id: "kvt_pf_psy_06",
      fieldId: "pf_psy",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Schon als junge Erwachsene fehlten Frau B. klare Kompetenzen zur Selbstabgrenzung; sie konnte eigene Überforderungssignale kaum wahrnehmen und tat sich extrem schwer damit, Konflikte auszuhalten.",
      hint: "Warum ist mangelnde Abgrenzungs- und Konfliktfähigkeit ein psychologischer Personenfaktor?",
      whyRight: "Langfristige Defizite in der Wahrnehmung eigener Grenzen und in der Konfliktfähigkeit gehören zu den psychologischen Personenfaktoren (K5 psy).",
      traps: {
        res_p: "Hier wird ausdrücklich ein Defizit/Belastungsfaktor beschrieben, keine Stärke oder Ressource.",
        uf_fam: "Es werden Fähigkeiten innerhalb von Frau B. beschrieben, nicht das Verhalten ihrer Eltern."
      }
    },

    // =========================================================================
    // K6 · UMWELTFAKTOREN – FAMILIÄR (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_uf_fam_01",
      fieldId: "uf_fam",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Beide Eltern sind Akademiker mit extrem hohen Leistungsansprüchen; gute Noten wurden zu Hause als selbstverständlich hingenommen, während eine Note 4,5 sofort zu enttäuschtem Schweigen führte.",
      hint: "Welche äusseren Entwicklungsbedingungen im Elternhaus prägten das Problem mit?",
      whyRight: "Überhöhte elterliche Leistungsansprüche und enttäuschtes Schweigen bei mittelmässigen Noten sind klassische familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        gb_sw: "Die daraus resultierende Verletzung des Selbstwerts gehört in K7; die konkrete Beschreibung des elterlichen Erziehungsverhaltens selbst gehört in K6 familiär.",
        c_ke_n: "Es wird das langjährige Erziehungsklima im Elternhaus beschrieben, nicht die situative Folge einer einzelnen Episode."
      }
    },
    {
      id: "kvt_uf_fam_02",
      fieldId: "uf_fam",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Leas Mutter leidet selbst unter Ängsten, warnte ihre Tochter seit dem Kindergarten ständig vor möglichen Gefahren und griff bei jedem kleinsten Problem sofort schützend ein.",
      hint: "Achte auf elterliches Modellverhalten und überbehütende Erziehung.",
      whyRight: "Ängstliches Modellverhalten und überbehütender Erziehungsstil der Mutter sind typische familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        pf_bio: "Hier geht es um beobachtbares Erziehungs- und Modellverhalten («warnte ständig», «griff sofort ein»), nicht um Genetik.",
        gb_aut: "Die Überbehütung als elterliches Verhalten gehört in K6 familiär; die daraus abgeleitete Einschränkung der Autonomie in K7."
      }
    },
    {
      id: "kvt_uf_fam_03",
      fieldId: "uf_fam",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "In Marcos Herkunftsfamilie herrschte ein cholerischer Umgangston: Der Vater verlor bei Kleinigkeiten die Fassung und schrie regelmässig, während die Mutter Konflikte still über sich ergehen liess.",
      hint: "Wohin gehört das familiäre Konflikt- und Modellverhalten in der Kindheit?",
      whyRight: "Der cholerische Vater als Aggressionsmodell und die konfliktvermeidende Mutter sind klassische familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        pf_psy: "Das Verhalten der Eltern ist eine äussere familiäre Bedingung (K6), kein Personenmerkmal von Marco.",
        uf_soz: "Es geht explizit um Vater und Mutter in der Herkunftsfamilie (familiär), nicht um ausserfamiliäre Peers."
      }
    },
    {
      id: "kvt_uf_fam_04",
      fieldId: "uf_fam",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Nachdem ihre Mutter früh chronisch erkrankte, übernahm Frau B. bereits ab dem zehnten Lebensjahr weitgehend den Haushalt und die Betreuung ihrer zwei jüngeren Geschwister (Parentifizierung).",
      hint: "Wohin gehört eine frühzeitige Rollenumkehr (Parentifizierung) in der Herkunftsfamilie?",
      whyRight: "Chronische Erkrankung der Mutter und die daraus entstandene Parentifizierung im Familiensystem sind zentrale familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        af: "Die Erkrankung der Mutter geschah vor über dreissig Jahren (Entstehungsbedingung K6), nicht als aktueller Auslöser heute (K8).",
        o_bs: "Die faktische Lebenssituation in der Kindheit gehört in K6 familiär; das spätere überangepasste Verhalten im Beruf gehört in O."
      }
    },
    {
      id: "kvt_uf_fam_05",
      fieldId: "uf_fam",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Da Alinas Eltern beruflich kaum Zeit hatten und emotional distanziert blieben, wurden Enttäuschungen oder Streitigkeiten zu Hause regelmässig mit grosszügigen Geschenken ausgeglichen.",
      hint: "Welche Lerngeschichte im Elternhaus ist hier beschrieben?",
      whyRight: "Emotionale Abwesenheit der Eltern kombiniert mit materieller Kompensation («Trost durch Geschenke») ist ein familiärer Umweltfaktor (K6 familiär).",
      traps: {
        res_s: "Grosszügige Geschenke als Ersatz für emotionale Präsenz stellen hier einen familiären Belastungs- und Lernfaktor dar, keine soziale Ressource.",
        gb_bin: "Die beschriebene Familiendynamik selbst steht in K6 familiär; die abgeleitete Bindungsverletzung in K7."
      }
    },
    {
      id: "kvt_uf_fam_06",
      fieldId: "uf_fam",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Herr M. wuchs in einem streng religiösen und überaus ordnungsfixierten Haushalt auf, in dem schon kleine Nachlässigkeiten als moralisches Versagen streng bestraft wurden.",
      hint: "Grenze familiäre Erziehungsregeln (K6) von heutigen Grundannahmen (O) ab.",
      whyRight: "Das streng ordnungsfixierte, bestrafende Erziehungsklima im Elternhaus ist ein familiärer Umweltfaktor (K6 familiär), aus dem spätere Schemata erst entstehen.",
      traps: {
        o_ga: "K4 (O) formuliert Herrn M.s heutige verinnerlichte Grundannahme; die Beschreibung des Elternhauses gehört in K6 familiär.",
        uf_soz: "Es wird konkret der Haushalt bzw. das Elternhaus beschrieben (familiär)."
      }
    },

    // =========================================================================
    // K6 · UMWELTFAKTOREN – SOZIAL / PEERS / SCHULE / BERUF (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_uf_soz_01",
      fieldId: "uf_soz",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "In der Oberstufe wurde Nadia über zwei Jahre hinweg von einer Clique in der Klasse wegen ihres Stotterns ausgelacht und systematisch von Pausengesprächen ausgeschlossen.",
      hint: "Welche ausserfamiliären sozialen Erfahrungen trugen zur Entstehung bei?",
      whyRight: "Langjähriges Mobbing und soziale Ausgrenzung in der Schulklasse sind klassische soziale Umweltfaktoren (K6 sozial).",
      traps: {
        uf_fam: "Die Ausgrenzung fand in der Schulklasse durch Gleichaltrige statt (sozial), nicht innerhalb der Familie.",
        gb_sw: "Die soziale Ausgrenzung als biografisches Ereignis gehört in K6 sozial; die daraus abgeleitete Selbstwertverletzung in K7."
      }
    },
    {
      id: "kvt_uf_soz_02",
      fieldId: "uf_soz",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Nach einem Schulwechsel mit zwölf Jahren fand David im neuen Dorf keinen Anschluss an Gleichaltrige und verbrachte seine Nachmittage fast ausschliesslich in Online-Foren.",
      hint: "Ordne fehlenden Peer-Anschluss nach einem Schulwechsel in Kachel 6 ein.",
      whyRight: "Soziale Isolation nach dem Schulwechsel und fehlender Anschluss in der Peergruppe sind soziale Umweltfaktoren (K6 sozial).",
      traps: {
        af: "Der Schulwechsel geschah vor sieben Jahren mit zwölf Jahren und ist daher ein biografischer Entstehungsfaktor (K6), kein aktueller Auslöser (K8).",
        c_le_n: "Hier ging die fehlende Einbindung dem exzessiven Gaming voraus (Entstehungsbedingung K6)."
      }
    },
    {
      id: "kvt_uf_soz_03",
      fieldId: "uf_soz",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "In seinem Handwerksbetrieb und dem regionalen Sportverein galt regelmässiges Feierabendtrinken über Jahre hinweg als selbstverständliche Norm und Zeichen von Kameradschaft.",
      hint: "Welche Rolle spielen kollegiale Trinknormen in Betrieb und Verein?",
      whyRight: "Ein stark alkoholfreundliches soziales Umfeld in Betrieb und Verein stellt einen wichtigen sozialen Umweltfaktor (K6 sozial) dar.",
      traps: {
        s_ext: "Gekühlte Flaschen am Freitagabend wären S-external; die über Jahre bestehende Trinkkultur in Betrieb und Verein ist K6 sozial.",
        res_s: "Obwohl Kameradschaft besteht, wirkt diese Trinknorm hier eindeutig als störungsbegünstigender sozialer Belastungsfaktor."
      }
    },
    {
      id: "kvt_uf_soz_04",
      fieldId: "uf_soz",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "In seinen zwei ersten längeren Beziehungen im jungen Erwachsenenalter wurde Fabian jeweils überraschend verlassen, nachdem seine damaligen Partnerinnen heimlich neue Kontakte geknüpft hatten.",
      hint: "Wohin gehören prägende ausserfamiliäre Beziehungserfahrungen vor der aktuellen Partnerschaft?",
      whyRight: "Wiederholte schmerzhafte Erfahrungen mit Untreue in früheren Partnerschaften sind bedeutsame soziale Umwelt- bzw. Lerngeschichtsfaktoren (K6 sozial).",
      traps: {
        s_int: "Eine plötzlich einschiessende Erinnerung in der Küche wäre S-internal; die biografische Tatsache der früheren Untreue-Erfahrungen gehört in K6 sozial.",
        uf_fam: "Frühere Liebesbeziehungen gehören zum ausserfamiliären sozialen Umfeld (K6 sozial), nicht zur Herkunftsfamilie."
      }
    },
    {
      id: "kvt_uf_soz_05",
      fieldId: "uf_soz",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Während der gesamten Gymnasialzeit reichte Jonas minimales Lernen am Vorabend für Bestnoten, sodass er im schulischen Umfeld nie strukturiertes Arbeiten oder Umgang mit Rückschlägen einüben musste.",
      hint: "Warum zählt eine dauerhafte Unterforderung im Schulumfeld zu K6 sozial?",
      whyRight: "Das langjährige schulische Umfeld ohne Lern- und Rückschlagsanforderung hat eine fehlende Lerngeschichte im Umgang mit Leistungsdruck begünstigt (K6 sozial).",
      traps: {
        res_p: "Hohe Intelligenz wäre eine Ressource; hier steht jedoch die problematische schulische Umweltbedingung (nie Lernen lernen müssen) im Vordergrund.",
        af: "Der Rückblick auf die gesamte Gymnasialzeit gehört zur Entstehungsgeschichte (K6), nicht zum aktuellen Auslöser."
      }
    },
    {
      id: "kvt_uf_soz_06",
      fieldId: "uf_soz",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "In ihrer früheren Anwaltskanzlei herrschte über acht Jahre hinweg eine ausgeprägte Überstundenkultur, in der das Ablehnen von Zusatzmandaten offen als mangelnde Loyalität abgewertet wurde.",
      hint: "Prüfe: Aktuelle akute Krise (K8) oder langjähriger sozialer/beruflicher Hintergrundfaktor (K6)?",
      whyRight: "Eine über acht Jahre erlebte toxische Leistungskultur im früheren Berufsumfeld ist ein klarer sozialer Umweltfaktor (K6 sozial).",
      traps: {
        af: "Ein achtjähriger Zeitraum in einer früheren Kanzlei ist kein aktueller Auslöser (K8), sondern ein langfristiger Umweltfaktor (K6 sozial).",
        c_ke_n: "Es handelt sich um das generelle frühere Berufsklima, nicht um eine situative Konsequenz nach einer einzelnen Handlung heute."
      }
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – BINDUNG (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_bin_01",
      fieldId: "gb_bin",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Durch die emotionale Unverfügbarkeit beider Eltern und das Abspeisen mit Geschenken statt echter Nähe wurde Alinas Grundbedürfnis nach verlässlicher emotionaler Zugehörigkeit zentral verletzt.",
      hint: "Welches der vier Grawe'schen Grundbedürfnisse steht bei Nähe, Geborgenheit und Zugehörigkeit im Mittelpunkt?",
      whyRight: "Emotionale Unverfügbarkeit der Bezugspersonen und mangelnde Nähe verletzen das Grundbedürfnis nach Bindung (K7 Bindung).",
      traps: {
        uf_fam: "Während K6 familiär das Elternverhalten sachlich beschreibt, leitet K7 ausdrücklich ab, welches Grundbedürfnis dadurch verletzt wurde – hier Bindung.",
        gb_sw: "Im Zentrum stehen fehlende Nähe und Zugehörigkeit (Bindung), nicht leistungsbezogene Abwertung (Selbstwert)."
      }
    },
    {
      id: "kvt_gb_bin_02",
      fieldId: "gb_bin",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Die wiederholten unerwarteten Trennungen nach heimlicher Untreue haben Fabians Vertrauen in sichere, treue Beziehungen nachhaltig erschüttert.",
      hint: "Welches Grundbedürfnis wird durch wiederholten Vertrauensbruch und Verlassenwerden am stärksten verletzt?",
      whyRight: "Wiederholtes Verlassenwerden und Vertrauensbruch in engen Partnerschaften stellen eine zentrale Verletzung des Grundbedürfnisses nach Bindung dar (K7 Bindung).",
      traps: {
        gb_kon: "Zwar geht auch Berechenbarkeit verloren, im Kern geht es hier aber um erschüttertes Vertrauen in sichere, verlässliche Beziehungen (Bindung).",
        o_ga: "Es wird keine wörtliche Grundannahme formuliert, sondern die biografische Verletzung des Bindungsbedürfnisses abgeleitet."
      }
    },
    {
      id: "kvt_gb_bin_03",
      fieldId: "gb_bin",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Nach dem frühen Tod ihrer Mutter im achten Lebensjahr und häufigen Betreuungswechseln bei verschiedenen Verwandten erlebte sie keine dauerhafte, verlässliche Bezugsperson.",
      hint: "Welche Grundbedürfnis-Verletzung lässt sich aus frühen Verlusten und wechselnden Bezugspersonen ableiten?",
      whyRight: "Früher Verlust der Mutter und häufig wechselnde Betreuungspersonen verletzen primär das Grundbedürfnis nach Bindung (K7 Bindung).",
      traps: {
        gb_kon: "Wechselnde Bezugspersonen betreffen auch Orientierung, der Kern des Verlusts einer verlässlichen Bezugsperson ist aber eindeutig Bindung.",
        uf_fam: "Im Prüfungsformat ist die Einordnung früher Beziehungsverluste unter die betroffenen Grundbedürfnisse zentral für K7 Bindung."
      }
    },
    {
      id: "kvt_gb_bin_04",
      fieldId: "gb_bin",
      difficulty: "ableiten",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Da elterliche Wärme und Zuneigung zu Hause fast ausschliesslich an schulische Spitzenleistungen gekoppelt waren, erlebte Timon Zuwendung stets als bedingt und jederzeit entziehbar.",
      hint: "Leite genau ab: Wenn elterliche Wärme jederzeit entzogen werden kann, welches Grundbedürfnis wird bedroht?",
      whyRight: "Bedingte Liebe und drohender Liebesentzug bei Fehlern verletzen das Grundbedürfnis nach sicherer, bedingungsloser Bindung (K7 Bindung).",
      traps: {
        gb_sw: "Auch Selbstwert ist mitbetroffen, aber der Fokus «elterliche Wärme ... als bedingt und jederzeit entziehbar» zielt genau auf Bindungssicherheit.",
        o_ga: "Es wird kein Glaubenssatz zitiert, sondern die biografische Bedürfnisverletzung abgeleitet."
      }
    },
    {
      id: "kvt_gb_bin_05",
      fieldId: "gb_bin",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Durch die jahrelange Ausgrenzung im Dorf und anhaltende Streitigkeiten mit seinem enttäuschten Vater fühlte sich David im realen Leben nirgends mehr wirklich willkommen und zugehörig.",
      hint: "Welches Grundbedürfnis entspricht dem Gefühl, willkommen und zugehörig zu sein?",
      whyRight: "Sich nirgends willkommen und zugehörig zu fühlen markiert klar eine Verletzung des Grundbedürfnisses nach Bindung (K7 Bindung).",
      traps: {
        gb_aut: "Autonomie meint Selbstbestimmung; hier geht es um fehlende Zugehörigkeit und emotionale Verbundenheit (Bindung).",
        uf_soz: "Die Ausgrenzung ist der Auslöser in K6; die abgeleitete innere Folge «nirgends willkommen und zugehörig» benennt die Verletzung von Bindung (K7)."
      }
    },
    {
      id: "kvt_gb_bin_06",
      fieldId: "gb_bin",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "In den konfliktreichen Phasen seiner Kindheit musste Marco erleben, dass emotionale Nähe sofort zerbrach, sobald Wut oder Meinungsverschiedenheiten aufkamen.",
      hint: "Vergleiche mit Folie 15 des Prüfungsbeispiels («Konflikte aufgrund emotionaler Reaktionen»).",
      whyRight: "Wie auf Folie 15 des Prüfungsbeispiels führt das Erleben, dass Konflikte und Affekte die Nähe sofort zerstören, zu einer Verletzung des Grundbedürfnisses nach Bindung (K7 Bindung).",
      traps: {
        gb_kon: "Im Fokus steht ausdrücklich das Zerbrechen emotionaler Nähe bei Konflikten – das ist Bindung.",
        uf_fam: "Es wird nicht bloss das Streitverhalten beschrieben, sondern gezielt abgeleitet, wie die emotionale Nähe/Bindung beeinträchtigt wurde."
      }
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – SELBSTWERT (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_sw_01",
      fieldId: "gb_sw",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Das zweijährige Verspotten ihres Stotterns vor der gesamten Schulklasse führte zu wiederholten tiefen Beschämungen und verletzte Nadias Erleben, ein wertvoller und kompetenter Mensch zu sein.",
      hint: "Welches Grundbedürfnis wird durch chronische Beschämung und Abwertung getroffen?",
      whyRight: "Anhaltende Beschämung und Entwertung vor Gleichaltrigen verletzen zentral das Grundbedürfnis nach Selbstwerterhöhung und Selbstwertschutz (K7 Selbstwert).",
      traps: {
        gb_bin: "Zwar erfolgte auch Ausgrenzung, der Fokus auf tiefe Beschämung und das Erleben, wertvoll/kompetent zu sein, steht klar für Selbstwert.",
        uf_soz: "Hier wird die innere Bedürfnisverletzung abgeleitet (K7), nicht nur der äussere Mobbingverlauf geschildert."
      }
    },
    {
      id: "kvt_gb_sw_02",
      fieldId: "gb_sw",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Weil sein Vater ihn ständig mit seinem älteren, angeblich «erfolgreicheren» Bruder verglich und abwertete, entwickelte Marco das tiefe Gefühl, nie zu genügen.",
      hint: "Abwertende Vergleiche und das Gefühl, nie zu genügen – welches der vier Grundbedürfnisse?",
      whyRight: "Dauerhafte Abwertung und ungünstige Geschwistervergleiche verletzen zentral das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_bin: "Im Vordergrund steht hier nicht Verlassenwerden, sondern Abwertung und das Gefühl des Ungenügens (Selbstwert).",
        o_ga: "Es wird der biografische Prozess der Selbstwertverletzung beschrieben (K7), keine aktuelle Grundannahme formuliert."
      }
    },
    {
      id: "kvt_gb_sw_03",
      fieldId: "gb_sw",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Weil Jonas in der Familie vor allem für mühelose Intelligenz gelobt wurde, brach sein Selbstwertgefühl massiv ein, sobald im Studium erstmals Anstrengung und mittelmässige Noten nötig wurden.",
      hint: "Welches Grundbedürfnis gerät ins Wanken, wenn Anerkennung allein an müheloser Brillanz hing?",
      whyRight: "Die fragile Bindung von Wertschätzung an mühelose Leistung führt bei ersten Rückschlägen zu einer akuten Verletzung des Grundbedürfnisses nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_kon: "Der Satz nennt explizit den Einbruch des Selbstwertgefühls bei nachlassender Bewunderung (K7 Selbstwert).",
        pf_psy: "Es geht um das verletzte Grundbedürfnis nach Anerkennung und Selbstwert (K7)."
      }
    },
    {
      id: "kvt_gb_sw_04",
      fieldId: "gb_sw",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Durch jahrelange kritische Kommentare ihrer Mutter über ihr Gewicht und ihre «schlechte Haltung» entstand früh ein nagendes Gefühl, körperlich mangelhaft und nicht vorzeigbar zu sein.",
      hint: "Leite das betroffene Grundbedürfnis aus chronischer körperbezogener Kritik ab.",
      whyRight: "Ständige Kritik am Äusseren und das Gefühl, «mangelhaft und nicht vorzeigbar» zu sein, markieren eine deutliche Verletzung des Grundbedürfnisses nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_aut: "Hier geht es nicht um fehlende Entscheidungsfreiheit (Autonomie), sondern um das Erleben von Mangelhaftigkeit (Selbstwert).",
        uf_fam: "Es wird nicht nur das Mutterverhalten geschildert, sondern explizit die innere Folge («Gefühl, mangelhaft zu sein») abgeleitet."
      }
    },
    {
      id: "kvt_gb_sw_05",
      fieldId: "gb_sw",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Nach Jahrzehnten, in denen sie ihre ganze Bedeutung aus fachlicher Anerkennung als Teamleiterin bezog, erlebt sie sich nach dem Ausscheiden als «nutzlos und ausrangiert».",
      hint: "Welches Grundbedürfnis ist verletzt, wenn sich jemand «nutzlos und ausrangiert» fühlt?",
      whyRight: "Das Erleben, ohne Berufsrolle «nutzlos und ausrangiert» zu sein, trifft direkt das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        af: "Die Pensionierung ist das Ereignis (K8); die abgeleitete Verletzung des Wertgefühls («nutzlos») gehört in K7 Selbstwert.",
        gb_bin: "Im Kern geht es hier um fehlende fachliche Bedeutung und Nützlichkeit (Selbstwert), nicht primär um eine nahe Bezugsperson."
      }
    },
    {
      id: "kvt_gb_sw_06",
      fieldId: "gb_sw",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Die ständigen moralischen Vorwürfe im Elternhaus, schon kleinste Versehen zeigten «Charakterschwäche», hinterliessen ein chronisches Gefühl eigener Unzulänglichkeit.",
      hint: "Moralische Abwertung bei kleinsten Fehlern – welches Grundbedürfnis leidet zentral?",
      whyRight: "Wenn kleinste Fehler als Charakterschwäche abgestempelt werden, entsteht ein chronisches Unzulänglichkeitsgefühl – eine tiefe Verletzung des Grundbedürfnisses nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_kon: "Unvorhersehbarkeit wäre Kontrolle; moralische Beschämung als «Charakterschwäche» trifft den Selbstwert.",
        o_ga: "Es beschreibt die biografische Auswirkung auf das Selbstwertbedürfnis (K7), keinen wörtlichen Glaubenssatz in O."
      }
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – KONTROLLE / ORIENTIERUNG (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_kon_01",
      fieldId: "gb_kon",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Da die Stimmung seines Vaters völlig unberechenbar umschlug und Regeln sich täglich änderten, wuchs Marco ohne verlässliche Vorhersagbarkeit und klare Orientierung auf.",
      hint: "Welches Grundbedürfnis ist bei Willkür, Unberechenbarkeit und fehlenden klaren Regeln verletzt?",
      whyRight: "Unberechenbare Stimmungswechsel und willkürliche Regeln verletzen klassisch das Grundbedürfnis nach Orientierung und Kontrolle (K7 Kontrolle/Orientierung).",
      traps: {
        gb_bin: "Zwar leidet auch die Beziehung, die Schlüsselbegriffe «unberechenbar», «Vorhersagbarkeit» und «klare Orientierung» verweisen eindeutig auf Kontrolle/Orientierung.",
        uf_fam: "Hier wird gezielt die resultierende Grundbedürfnis-Verletzung (fehlende Orientierung/Vorhersagbarkeit) formuliert."
      }
    },
    {
      id: "kvt_gb_kon_02",
      fieldId: "gb_kon",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Als ihr Vater plötzlich und ohne Vorwarnung an einer unerkannten Herzerkrankung starb, erlebte Céline die Welt erstmals als zutiefst unvorhersehbar und ausgeliefert.",
      hint: "Ohnmacht und plötzliche Unvorhersehbarkeit des Lebens – welches Grundbedürfnis?",
      whyRight: "Das plötzliche, unvorhersehbare Todesereignis und das tiefe Gefühl des Ausgeliefertseins verletzen zentral das Grundbedürfnis nach Kontrolle und Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        gb_bin: "Neben der Trauer betont die Aussage ausdrücklich Unvorhersehbarkeit und Ausgeliefertsein – das Kernmerkmal von Kontrolle/Orientierung.",
        af: "Falls der Verlust schon vor Jahren eintrat und ihr Weltbild prägte, steht hier die grundlegende Verletzung von Orientierung/Kontrolle im Fokus (K7)."
      }
    },
    {
      id: "kvt_gb_kon_03",
      fieldId: "gb_kon",
      difficulty: "direkt",
      context: "Noemi (29 J., Angst vor Erbrechen)",
      statement: "Während der schweren Magen-Darm-Grippe im Urlaub fühlte sie sich dem plötzlichen Kontrollverlust über den eigenen Körper stundenlang völlig hilflos ausgeliefert.",
      hint: "Hilflosigkeit gegenüber plötzlichem körperlichem Kontrollverlust – welches Grundbedürfnis?",
      whyRight: "Massives Ausgeliefertsein und erlebter Kontrollverlust über den eigenen Körper verletzen unmittelbar das Grundbedürfnis nach Kontrolle/Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        pf_psy: "Die spätere erhöhte Angstsensitivität ist K5 psy; die unmittelbare Verletzung des Sicherheits- und Kontrollerlebens ist K7 Kontrolle/Orientierung.",
        gb_aut: "Autonomie betrifft Selbstbestimmung gegenüber anderen; hier geht es um Steuerbarkeit und Vorhersagbarkeit (Kontrolle)."
      }
    },
    {
      id: "kvt_gb_kon_04",
      fieldId: "gb_kon",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Seit dem plötzlichen Infarkt mitten im Alltag ohne vorherige Warnsignale traut Herr R. den Signalen seines eigenen Körpers nicht mehr und erlebt sich im Alltag als ständig bedroht.",
      hint: "Wenn der eigene Körper «ohne Warnsignale» versagt, welches Grundbedürfnis wird erschüttert?",
      whyRight: "Der Verlust der Berechenbarkeit körperlicher Signale und das Erleben fehlender Vorwarnung verletzen das Grundbedürfnis nach Orientierung und Kontrolle (K7 Kontrolle/Orientierung).",
      traps: {
        gb_sw: "Es geht nicht um Scham oder Wertlosigkeit, sondern um Verlässlichkeit und Vorhersehbarkeit des eigenen Körpers (Kontrolle/Orientierung).",
        af: "Der Infarkt selbst ist K8; die daraus abgeleitete Erschütterung der körperlichen Orientierung und Kontrolle ist K7."
      }
    },
    {
      id: "kvt_gb_kon_05",
      fieldId: "gb_kon",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Durch die jahrelang fehlende Anleitung im Umgang mit starken Gefühlen erlebt sich Mira ihrer eigenen inneren Anspannung gegenüber als völlig steuerungsunfähig.",
      hint: "Denke an Folie 15 des Prüfungsbeispiels («defizitäre Selbstregulation» unter Kontrolle/Orientierung!).",
      whyRight: "Genau wie auf Folie 15 des offiziellen Prüfungsbeispiels beeinträchtigt das Erleben mangelnder Selbstregulation und Steuerungsfähigkeit das Grundbedürfnis nach Kontrolle/Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        pf_psy: "Zwar besteht auch ein Regulationsdefizit (K5), die Aussage betont hier aber gezielt das Erleben von Steuerungsunfähigkeit (Bedürfnis nach Kontrolle).",
        gb_aut: "Es geht um innere Steuerbarkeit der eigenen Anspannung (Kontrolle), nicht um Abgrenzung von fremder Bevormundung."
      }
    },
    {
      id: "kvt_gb_kon_06",
      fieldId: "gb_kon",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "In ihrer Jugend wechselten die Eltern zwischen völligem Gewährenlassen und plötzlichen harten Verboten, sodass Alina nie verlässlich einschätzen konnte, welche Konsequenzen ihr Verhalten hat.",
      hint: "Inkonsequentes Erziehungsverhalten – welches Grundbedürfnis wird dadurch laut Prüfungsbeispiel verletzt?",
      whyRight: "Wie auf Folie 15 des Prüfungsbeispiels verletzt inkonsequentes Erziehungsverhalten (fehlende Verlässlichkeit von Konsequenzen) das Grundbedürfnis nach Kontrolle und Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        gb_aut: "Unklare, wechselnde Regeln zerstören primär Orientierung und Vorhersagbarkeit (Kontrolle/Orientierung), nicht Autonomie.",
        uf_fam: "Der Fokus liegt ausdrücklich auf der Folge «nie verlässlich einschätzen konnte» – das ist die Bedürfnisverletzung (K7)."
      }
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – AUTONOMIE (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_aut_01",
      fieldId: "gb_aut",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Weil ihre überbehütende Mutter ihr fast alle Entscheidungen und Alltagsprobleme sofort abnahm, konnte Lea kaum Erfahrungen eigenständiger Selbstwirksamkeit und Unabhängigkeit sammeln.",
      hint: "Überbehütung verhindert eigenständiges Handeln – welches Grundbedürfnis wird verletzt?",
      whyRight: "Wenn Bezugspersonen alle Entscheidungen abnehmen und Eigenständigkeit blockieren, wird das Grundbedürfnis nach Autonomie verletzt (K7 Autonomie).",
      traps: {
        gb_kon: "Hier mangelt es nicht an Regeln oder Schutz, sondern an Raum für eigene Entscheidungen und Unabhängigkeit (Autonomie).",
        uf_fam: "Es wird gezielt abgeleitet, dass eigenständige Selbstwirksamkeit und Unabhängigkeit verletzt wurden (K7 Autonomie)."
      }
    },
    {
      id: "kvt_gb_aut_02",
      fieldId: "gb_aut",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Durch die frühe Verantwortung für Haushalt und Geschwister gab es für Frau B. kaum Raum für eigene Wünsche, freie Zeit oder selbstbestimmte Entwicklungsschritte.",
      hint: "Fehlender Raum für eigene Wünsche und Selbstbestimmung – welches Grundbedürfnis?",
      whyRight: "Das dauerhafte Zurückstellen eigener Wünsche und mangelnde Selbstbestimmung durch frühe Pflichtübernahme verletzen das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        gb_bin: "Im Fokus steht ausdrücklich der fehlende Raum für eigene Wünsche und Selbstbestimmung (Autonomie), nicht Beziehungsabbruch.",
        gb_sw: "Die Leistung wurde sogar geschätzt, doch die eigene Selbstbestimmung kam zu kurz (Autonomie)."
      }
    },
    {
      id: "kvt_gb_aut_03",
      fieldId: "gb_aut",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Sein Bildungsweg und sogar seine Hobbys wurden von den Eltern minutiös vorgegeben; eigene Interessen ausserhalb der naturwissenschaftlichen Fächer wurden systematisch übergangen.",
      hint: "Wenn Lebensweg und Hobbys fremdbestimmt werden, welches Grundbedürfnis leidet?",
      whyRight: "Fremdbestimmung von Lebensweg und Interessen sowie das Übergehen eigener Vorlieben verletzen klar das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        gb_sw: "Hier steht nicht Beschämung im Vordergrund, sondern Fremdbestimmung statt Selbstbestimmung (Autonomie).",
        gb_kon: "Die Eltern geben sogar sehr viel Struktur vor – verletzt wird daher nicht Orientierung, sondern Autonomie."
      }
    },
    {
      id: "kvt_gb_aut_04",
      fieldId: "gb_aut",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Aus ständiger Angst vor Ablehnung passt sich Nadia seit Jahren widerspruchslos den Meinungen anderer an und unterdrückt systematisch ihre eigenen Standpunkte.",
      hint: "Vergleiche mit Folie 15 des Prüfungsbeispiels («Unterwerfung aufgrund Angst, Beziehungen zu verlieren»).",
      whyRight: "Genau wie auf Folie 15 des Prüfungsbeispiels führt chronische Unterwerfung aus Angst vor Ablehnung zu einer anhaltenden Frustration des Grundbedürfnisses nach Autonomie (K7 Autonomie).",
      traps: {
        gb_bin: "Bindungsangst ist zwar der Auslöser der Anpassung, doch das dadurch systematisch unterdrückte Bedürfnis (eigene Standpunkte) ist Autonomie.",
        o_bs: "Die Formulierung hebt hier explizit das Unterdrücken eigener Standpunkte hervor – analog zur Autonomie-Spalte in K7."
      }
    },
    {
      id: "kvt_gb_aut_05",
      fieldId: "gb_aut",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Im strengen Elternhaus war jeder Widerspruch verboten; eigenständiges Ausprobieren oder abweichende Entscheidungen wurden sofort unterbunden, sodass Herr M. keinen Spielraum für eigene Urteile erlebte.",
      hint: "Verbot von Widerspruch und eigenständigem Ausprobieren – Kontrolle oder Autonomie?",
      whyRight: "Das Unterbinden von Widerspruch, eigenem Urteil und Ausprobieren schränkt das Grundbedürfnis nach Autonomie zentral ein (K7 Autonomie).",
      traps: {
        gb_kon: "Die Regeln waren starr und eindeutig; verletzt wurde daher nicht Orientierung, sondern der eigene Handlungsspielraum (Autonomie).",
        uf_fam: "Die Aussage leitet gezielt den fehlenden Spielraum für eigene Urteile und Entscheidungen ab (K7 Autonomie)."
      }
    },
    {
      id: "kvt_gb_aut_06",
      fieldId: "gb_aut",
      difficulty: "ableiten",
      context: "Sandro (31 J., Flug- und Höhenangst)",
      statement: "Weil er in seiner Kindheit bei jedem kleineren Risiko sofort zurückgepfiffen wurde («Das schaffst du nicht allein!»), traute er sich zunehmend nicht mehr zu, Herausforderungen selbstständig zu meistern.",
      hint: "Welches Grundbedürfnis wird blockiert, wenn Kinder nichts selbstständig ausprobieren dürfen?",
      whyRight: "Das systematische Untergraben eigener Bewältigungsversuche und Selbstständigkeit verletzt das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        gb_sw: "Auch das Kompetenzerleben leidet, aber das zentrale Motiv «nichts selbstständig ausprobieren dürfen» trifft die Autonomieentwicklung.",
        gb_bin: "Die Eltern waren präsent und besorgt – verletzt wurde nicht die Bindung, sondern die Autonomie."
      }
    },

    // =========================================================================
    // K8 · AUSLÖSENDER FAKTOR (8 Aussagen: 4 direkt, 4 ableiten)
    // =========================================================================
    {
      id: "kvt_af_01",
      fieldId: "af",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Vor vier Monaten wurde Frau S. nach 35 Dienstjahren regulär pensioniert; unmittelbar danach brach ihre Tagesstruktur weg und die depressive Rückzugssymptomatik setzte erstmals voll ein.",
      hint: "Welches zeitnahe Lebensereignis markiert den Beginn der aktuellen Episode?",
      whyRight: "Die Pensionierung vor vier Monaten als zeitnahes, kritisches Lebensereignis, das die aktuelle Symptomatik auslöste, gehört direkt in Kachel 8 (Auslösender Faktor).",
      traps: {
        s_ext: "S-external beschreibt wiederkehrende Alltagstrigger in einzelnen Szenen; die Pensionierung ist der übergeordnete makroanalytische Auslöser der Gesamtkrise (K8).",
        uf_soz: "K6 umfasst frühere, über Jahre wirkende Entstehungsbedingungen; das akute Übergangsereignis vor vier Monaten ist K8."
      }
    },
    {
      id: "kvt_af_02",
      fieldId: "af",
      difficulty: "direkt",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Auslösend für die heutige Symptomatik war ein unerwarteter, glimpflich verlaufener Herzinfarkt vor sieben Monaten, seit dem Herr R. trotz kardiologischer Freigabe jede Belastung fürchtet.",
      hint: "Warum gehört der Herzinfarkt vor sieben Monaten in K8 und nicht in K5 bio?",
      whyRight: "Der unerwartete Herzinfarkt vor sieben Monaten stellt das akute Schlüsselereignis dar, mit dem das aktuelle Störungsbild begann (K8 Auslösender Faktor).",
      traps: {
        pf_bio: "Angeborene Gefässschwäche oder familiärer Bluthochdruck gehören in K5 bio; der akute Infarkt als unmittelbarer Startpunkt der aktuellen Störung ist K8.",
        s_ext: "Das Treppensteigen im Alltag wäre S-external; der Infarkt vor sieben Monaten ist der übergeordnete Störungsauslöser (K8)."
      }
    },
    {
      id: "kvt_af_03",
      fieldId: "af",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Vor drei Monaten erhielt Nadia überraschend eine Beförderung zur stellvertretenden Projektleiterin, wodurch sie plötzlich wöchentliche Präsentationen vor der Geschäftsleitung halten muss.",
      hint: "Auch ein eigentlich «positives» Ereignis kann eine Störung auslösen – wo wird es eingeordnet?",
      whyRight: "Ein Rollenwechsel mit deutlich erhöhten sozialen Anforderungen (Beförderung vor drei Monaten) ist ein klassischer aktueller Auslöser (K8), auch wenn er äusserlich positiv erscheint.",
      traps: {
        s_ext: "Eine einzelne Teamsitzung ist S-external; die neue Berufsrolle seit drei Monaten ist der übergeordnete Auslöser der Dekompensation (K8).",
        res_s: "Die Beförderung wirkt hier primär als akuter Schwellenübertritt/Überforderungsauslöser (K8)."
      }
    },
    {
      id: "kvt_af_04",
      fieldId: "af",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Nach dem Übertritt ins neue Schulhaus nach den Sommerferien, bei dem ihre einzige enge Freundin in eine andere Klasse eingeteilt wurde, begannen Leas morgendliche Schulabsenzen.",
      hint: "Welcher aktuelle Übergang liess die latente Verletzlichkeit manifest werden?",
      whyRight: "Der kürzliche Schulhauswechsel samt Trennung von der wichtigsten Freundin nach den Sommerferien ist der unmittelbare Auslöser der aktuellen Symptomatik (K8).",
      traps: {
        uf_soz: "Langfristige Ausgrenzung über Jahre wäre K6; der konkrete aktuelle Übergang unmittelbar vor Symptombeginn gehört in K8.",
        s_ext: "Der Wecker am Montagmorgen ist S-external; der Schulwechsel als Auslöser der Gesamtproblematik ist K8."
      }
    },
    {
      id: "kvt_af_05",
      fieldId: "af",
      difficulty: "ableiten",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Die seit Jahren bestehende Trinkgewohnheit eskalierte in den letzten Monaten stark, bis sein Arbeitgeber nach zwei Vorfällen eine Alkoholkontrolle ankündigte und ihm die Kündigung in Aussicht stellte.",
      hint: "Vergleiche mit Folie 16 des Prüfungsbeispiels: Was gilt bei chronifizierten Störungen als aktueller Auslöser der Anmeldung/Krise?",
      whyRight: "Wie auf Folie 16 des Prüfungsbeispiels zählen bei bereits länger bestehenden Störungen die aktuelle Chronifizierung/Eskalation sowie eine akute äussere Zuspitzung (Kündigungsandrohung) als Auslösender Faktor (K8).",
      traps: {
        c_le_n: "Wenn die Eskalation und Kündigungsandrohung gezielt erklären, warum die Symptomatik jetzt als akute Krise in Behandlung kommt, gehören sie analog zum Prüfungsbeispiel in K8.",
        s_ext: "Die drohende Kündigung ist kein einzelner situativer Abend-Trigger, sondern die übergeordnete aktuelle Krisensituation (K8)."
      }
    },
    {
      id: "kvt_af_06",
      fieldId: "af",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Als vor zwei Monaten zusätzlich zur Personalunterbesetzung im Büro ihr Vater pflegebedürftig wurde, kippte ihre jahrelange Überlastung schlagartig in eine völlige Erschöpfung mit Krankschreibung.",
      hint: "Wohin gehört der «Tropfen, der das Fass zum Überlaufen brachte»?",
      whyRight: "Die doppelte akute Mehrbelastung (Personalmangel + plötzliche Pflegebedürftigkeit des Vaters vor zwei Monaten) fungierte als akuter Schwellenauslöser der Dekompensation (K8).",
      traps: {
        uf_fam: "Die frühe Parentifizierung als Kind gehört in K6; die plötzliche Pflegebedürftigkeit vor zwei Monaten ist der aktuelle Auslöser (K8).",
        c_li_n: "Es geht hier um das auslösende Zusammentreffen von Belastungen vor der Krankschreibung (K8)."
      }
    },
    {
      id: "kvt_af_07",
      fieldId: "af",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Obwohl Eifersucht schon länger schwelte, spitzte sich Fabians Kontrollverhalten massiv zu, seit seine Partnerin vor sechs Wochen eine neue Stelle mit häufigen Geschäftsreisen angetreten hat.",
      hint: "Was hat ein bereits latent vorhandenes Muster aktuell akut eskalieren lassen?",
      whyRight: "Der Stellenwechsel der Partnerin mit häufigen Geschäftsreisen vor sechs Wochen hat die bestehende Vulnerabilität akut getriggert und die Eskalation ausgelöst (K8).",
      traps: {
        s_ext: "Ein einzelnes entsperrtes Handy auf dem Tisch ist S-external; die veränderte Lebenssituation seit sechs Wochen ist K8.",
        uf_soz: "Die neue Stelle vor sechs Wochen gehört nicht zur früheren Biografie (K6), sondern zur aktuellen Auslösekonstellation (K8)."
      }
    },
    {
      id: "kvt_af_08",
      fieldId: "af",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Mit dem Beginn der Bachelorarbeit ohne vorgegebene Zwischenfristen sowie dem gleichzeitigen Auszug seines strukturierten Mitbewohners fiel die letzte äussere Tagesstruktur weg, und das Aufschieben eskalierte völlig.",
      hint: "Kann auch der plötzliche Wegfall schützender äusserer Strukturen ein K8-Auslöser sein?",
      whyRight: "Ja! Der gleichzeitige Wegfall äusserer Struktur (freie Bachelorarbeit + Auszug des Mitbewohners) markiert exakt den aktuellen Wendepunkt in die Dekompensation (K8).",
      traps: {
        s_ext: "Dies ist keine einzelne Schreibtischszene, sondern die übergeordnete Veränderung der Lebens- und Studiensituation (K8).",
        pf_psy: "Jonas' generelle Organisationsschwäche ist K5 psy; der aktuelle Wegfall der letzten Stützen ist K8."
      }
    }
  ];
})();
