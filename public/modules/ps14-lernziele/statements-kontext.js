/**
 * PS1-4 KVTdle Lernziele – Block II: Kontextuelle Verhaltensanalyse (Kacheln 5–8)
 * 60 Aussagen (pf_bio:6, pf_psy:6, uf_fam:6, uf_soz:6, gb_bin:6, gb_sw:6, gb_kon:6, gb_aut:6, af_akut:6, af_chron:6)
 * Ausgewogene Balance zwischen Fallkontext und fokussierter Aussage + klinische Passungs-Rangliste (ranking).
 * Null Ueberlappung mit den 6 Faellen im Fall-Nachweis-Labor. Konsequent Schweizer Hochdeutsch («ss»).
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
      context: "Herr M. (47 J., Kontrollzwänge) · Familienanamnese zur störungsspezifischen Vorbelastung.",
      statement: "Bei seinem Vater und seinem älteren Bruder wurden ebenfalls Zwangsstörungen bzw. ausgeprägte Angsterkrankungen diagnostiziert.",
      hint: "Welcher Kontextfaktor erfasst familiäre Häufungen mit Hinweis auf genetische Vulnerabilität?",
      whyRight: "Die diagnostizierte Häufung bei Verwandten ersten Grades verweist klar auf eine hereditäre/biologische Vulnerabilität (K5 biologisch/hereditär).",
      traps: {
        uf_fam: "Zwar wirken Eltern auch als Lernmodell, die ausdrückliche diagnostische Häufung über Verwandte ersten Grades steht im PS1-4-Schema aber primär für genetische Vorbelastung (K5 bio).",
        pf_psy: "Hier steht die familiär-genetische Disposition im Vordergrund, nicht eine erworbene psychische Eigenschaft."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Betroffene Familienangehörige können im Alltag zusätzlich ängstliches Modellverhalten vorleben.",
          con: "Im Zitat wird kein Erziehungs- oder Interaktionsverhalten genannt, sondern ausschliesslich die klinische Häufung bei Verwandten ersten Grades (hereditär = K5 bio)."
        },
        {
          fieldId: "pf_psy",
          pct: 25,
          pro: "Gehört ebenfalls zu den prädisponierenden Personenfaktoren in Kachel 5.",
          con: "Beschreibt keine individuelle psychische Lerngeschichte, sondern eine genetisch-familiäre Vulnerabilität."
        }
      ]
    },
    {
      id: "kvt_pf_bio_02",
      fieldId: "pf_bio",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium) · Frühe Entwicklungsanamnese rund um Geburt und Säuglingsalter.",
      statement: "Timon kam sechs Wochen zu früh zur Welt, brauchte intensivmedizinische Überwachung und zeigte im ersten Lebensjahr starke Regulationsprobleme beim Schlafen und Essen.",
      hint: "Wohin gehören Frühgeburtlichkeit und frühkindliche biologische Startbedingungen?",
      whyRight: "Frühgeburtlichkeit und frühe neurobiologische Startbedingungen im Säuglingsalter gehören zu den biologisch-konstitutionellen Personenfaktoren (K5 bio).",
      traps: {
        pf_psy: "Zwar spielen Regulationsprobleme in die Entwicklung hinein, die Kombination aus Frühgeburt und Intensivmedizin verweist primär auf biologisch-konstitutionelle Faktoren (K5 bio).",
        uf_fam: "Die Frühgeburt ist kein Erziehungs- oder Umweltmerkmal, sondern eine biologische Personenbedingung.",
        af_akut: "Ein Ereignis bei der Geburt vor 15 Jahren ist kein aktueller Auslöser (K8), sondern ein prädisponierender Faktor (K5)."
      },
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 50,
          pro: "Frühe Schlaf- und Essregulationsprobleme berühren auch die psychologische Entwicklungsanamnese.",
          con: "Frühgeburtlichkeit und intensivmedizinische Versorgung kennzeichnen eindeutig die somatisch-biologische Startbedingung (K5 bio)."
        },
        {
          fieldId: "uf_fam",
          pct: 15,
          pro: "Eine Frühgeburt kann das elterliche Fürsorgeverhalten sekundär stark belasten.",
          con: "Die Aussage benennt keine Reaktion der Eltern, sondern rein körperliche Befunde bei Timon selbst."
        }
      ]
    },
    {
      id: "kvt_pf_bio_03",
      fieldId: "pf_bio",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen) · Medizinische Abklärung zum Verlauf der letzten zwei Jahre.",
      statement: "Seit Beginn der Perimenopause treten vermehrt hormonell bedingte nächtliche Hitzewallungen auf, die ihren Tiefschlaf wiederholt unterbrechen.",
      hint: "Handelt es sich bei hormonellen Hitzewallungen um eine akute Angstreaktion oder einen biologischen Personenfaktor?",
      whyRight: "Hormonelle Veränderungen in der Perimenopause bilden eine somatisch-biologische Vulnerabilitätsbedingung der Person (K5 bio).",
      traps: {
        r_phy: "R-physiologisch erfasst akute autonome Stressreaktionen in der Problemszene (z. B. Herzrasen durch Grübeln); die hormonelle Umstellung ist eine überdauernde biologische Grundlage (K5).",
        af_akut: "Wenn die hormonelle Umstellung als dauerhafte körperliche Grundlage über Jahre wirkt, steht sie in K5 bio; ein einzelnes akutes Lebensereignis gehört in K8."
      },
      ranking: [
        {
          fieldId: "af_akut",
          pct: 45,
          pro: "Der Eintritt in die Perimenopause vor zwei Jahren könnte zeitlich auch als biologischer Mit-Auslöser diskutiert werden.",
          con: "Im PS1-4-Modell werden hormonelle und somatische Körperbedingungen primär als biologische Personenfaktoren (K5 bio) verortet."
        },
        {
          fieldId: "r_phy",
          pct: 35,
          pro: "Hitzewallungen sind unmittelbar körperlich spürbar und stören den Schlaf direkt.",
          con: "R-physiologisch meint die vom Problemverhalten abhängige autonome Reaktion in der Szene – hormonelle Umstellungen sind eine somatische Hintergrundbedingung."
        }
      ]
    },
    {
      id: "kvt_pf_bio_04",
      fieldId: "pf_bio",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten) · Medizinische Vorgeschichte lange vor dem Herzinfarkt vor sieben Monaten.",
      statement: "Aufgrund einer angeborenen Bindegewebsschwäche und familiärer Neigung zu Bluthochdruck war Herr R. bereits ab dem 40. Lebensjahr kardiologisch vorbelastet.",
      hint: "Unterscheide die langjährige körperliche Grunddisposition (K5) vom späteren akuten Ereignis (K8).",
      whyRight: "Angeborene Bindegewebsschwäche und hereditäre Hypertonie bilden die somatisch-biologische Prädisposition im Hintergrund (K5 bio).",
      traps: {
        af_akut: "Der akute Herzinfarkt vor sieben Monaten wäre K8 (akuter Stressor); die seit dem 40. Lebensjahr bestehende Vorbelastung ist K5 bio.",
        c_li_n: "Dies ist keine Folge seines Schonverhaltens, sondern bestand lange vor Störungsbeginn."
      },
      ranking: [
        {
          fieldId: "af_akut",
          pct: 25,
          pro: "Kardiologische Diagnosen stehen thematisch nah am späteren Herzinfarkt als Krisenauslöser.",
          con: "«Angeboren» und «ab dem 40. Lebensjahr» markieren eindeutig eine langjährige Prädisposition (K5 bio), keinen akuten Stressor."
        },
        {
          fieldId: "r_phy",
          pct: 15,
          pro: "Betrifft das Herz-Kreislauf-System.",
          con: "Somatische Grunderkrankungen gehören nie zu R-physiologisch, sondern immer in K5 bio."
        }
      ]
    },
    {
      id: "kvt_pf_bio_05",
      fieldId: "pf_bio",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung) · Bericht der Eltern über Leas frühestes Temperament im Säuglingsalter.",
      statement: "Von Geburt an reagierte Lea aussergewöhnlich schreckhaft auf neue Reize und zeigte eine rasch anspringende vegetative Erregbarkeit.",
      hint: "Wohin gehört ein von Geburt an beobachtbares gehemmtes Temperament (Behavioral Inhibition)?",
      whyRight: "Ein bereits ab Geburt sichtbares, konstitutionelles Temperamentsmerkmal (hohe Reizempfindlichkeit / Behavioral Inhibition) gehört zu den biologischen Personenfaktoren (K5 bio).",
      traps: {
        pf_psy: "Zwar prägt Temperament die psychische Entwicklung, die explizite Markierung «von Geburt an» und «vegetative Erregbarkeit» verortet es klar bei K5 bio.",
        r_phy: "Es geht nicht um eine akute Einzelszene, sondern um eine angeborene Grunddisposition seit Geburt.",
        uf_fam: "Schreckhaftigkeit von Geburt an ist eine Personenvariable, kein Merkmal der Eltern."
      },
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 55,
          pro: "Gehemmtes Temperament bildet eine Schnittstelle zwischen biologischer Anlage und psychischer Verletzlichkeit.",
          con: "«Von Geburt an» und «rasch anspringende vegetative Erregbarkeit» zielen gezielt auf die konstitutionell-biologische Disposition (K5 bio)."
        },
        {
          fieldId: "r_phy",
          pct: 20,
          pro: "Vegetative Erregbarkeit klingt nach physiologischen Symptomen.",
          con: "Hier wird ein lebenslanges Temperamentsmerkmal beschrieben, keine akute Reaktion in einer konkreten Auslösesituation."
        }
      ]
    },
    {
      id: "kvt_pf_bio_06",
      fieldId: "pf_bio",
      difficulty: "ableiten",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum) · Anamnese zu genetischer Suchtbelastung und körperlicher Alkoholverträglichkeit.",
      statement: "In der mütterlichen Linie kam Alkoholabhängigkeit über zwei Generationen vor, und Tobias verträgt seit seiner Jugend grosse Mengen Alkohol ohne frühe körperliche Warnsignale.",
      hint: "Welche biologische Komponente steckt hinter familiärer Suchthäufung und geringer Alkoholsensitivität?",
      whyRight: "Genetisch mitbedingte geringe Alkoholsensitivität («viel vertragen») und familiäre Suchthäufung über zwei Generationen sind klassische biologisch-hereditäre Risikofaktoren (K5 bio).",
      traps: {
        c_li_n: "Hier wird keine erst später erworbene Toleranz beschrieben, sondern eine bereits seit der Jugend bestehende familiär-biologische Disposition.",
        uf_fam: "Zwar prägen trinkende Angehörige auch sozial, die fehlenden körperlichen Warnsignale und Zwei-Generationen-Häufung verweisen hier klar auf K5 bio."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Suchtprobleme in der Familie können auch über soziales Modelllernen im familiären Umfeld wirken.",
          con: "Die körperlich niedrige Alkoholsensitivität («ohne frühe körperliche Warnsignale») und die Mehrgenerationen-Häufung sind primär biologisch-hereditär (K5 bio)."
        },
        {
          fieldId: "c_li_n",
          pct: 30,
          pro: "Hohe Alkoholmengen vertragen zu können erinnert auf den ersten Blick an erworbene Toleranzentwicklung.",
          con: "Die Formulierung «seit seiner Jugend» kennzeichnet eine prädisponierende Ausgangsbedingung vor der aktuellen Störung, keine langfristige Konsequenz."
        }
      ]
    },

    // =========================================================================
    // K5 · PERSONENFAKTOREN – PSYCHISCH / ENTWICKLUNG (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_pf_psy_01",
      fieldId: "pf_psy",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche) · Entwicklungsanamnese zu seinen emotionalen Fertigkeiten seit der Kindheit.",
      statement: "Seit der Primarschule zeigt Marco eine sehr niedrige Frustrationstoleranz und grosse Mühe, starke Wut eigenständig herunterzuregulieren.",
      hint: "Achte auf die zeitliche Perspektive (seit der Primarschule) und die Art der Einschränkung.",
      whyRight: "Langjährig bestehende Defizite in der Emotionsregulation und niedrige Frustrationstoleranz gehören genau wie im Prüfungsbeispiel zu den psychologischen Personenfaktoren (K5 psy).",
      traps: {
        r_emo: "R-emotional betrifft akute Wut in einer Einzelszene; eine seit der Primarschule bestehende Regulationsschwäche gehört in K5 psy.",
        pf_bio: "Hier stehen psychologische Regulationsfähigkeiten im Fokus, keine genetischen oder somatischen Befunde."
      },
      ranking: [
        {
          fieldId: "pf_bio",
          pct: 35,
          pro: "Eine früh sichtbare niedrige Frustrationstoleranz kann teils auch temperamentbedingt mitangelegt sein.",
          con: "Im ZHAW-Prüfungsbeispiel (Folie 14) werden Regulationsstörungen und Defizite der Emotionsregulation klar unter psychologischen/personalen Entwicklungsfaktoren (K5 psy) geführt."
        },
        {
          fieldId: "r_emo",
          pct: 25,
          pro: "Wut als Emotion wird ausdrücklich erwähnt.",
          con: "«Seit der Primarschule» verweist auf eine überdauernde biografische Vulnerabilität, nicht auf eine akute situative Reaktion."
        }
      ]
    },
    {
      id: "kvt_pf_psy_02",
      fieldId: "pf_psy",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag) · Biografische Einschätzung ihrer persönlichen Vulnerabilität.",
      statement: "Seit ihrer Jugend prägen ein brüchiges Selbstbild, ausgeprägte Selbstunsicherheit in Gruppen und eine Neigung zu selbstkritischem Grübeln Nadias Persönlichkeit.",
      hint: "Wohin gehören überdauernde psychologische Vulnerabilitäten wie negatives Selbstbild und Selbstunsicherheit?",
      whyRight: "Ein seit der Jugend bestehendes negatives Selbstbild und chronische Selbstunsicherheit gehören im 10-Kachel-Modell zu den psychologischen Personenfaktoren (K5 psy).",
      traps: {
        o_ga: "O-Grundannahmen werden als konkrete innere Glaubenssätze formuliert («Ich bin unfähig»); die biografische Beschreibung von Selbstbild und Persönlichkeitsmerkmal steht in K5 psy.",
        gb_sw: "K7 erklärt, durch welche Erfahrungen der Selbstwert verletzt wurde; K5 psy benennt das resultierende Personenmerkmal."
      },
      ranking: [
        {
          fieldId: "o_ga",
          pct: 50,
          pro: "Ein brüchiges Selbstbild hängt inhaltlich eng mit negativen Grundannahmen über sich selbst zusammen.",
          con: "Auf Ebene O werden konkrete kognitive Grundannahmen ausformuliert; hier wird das übergeordnete biografische Personenmerkmal benannt (K5 psy, analog Folie 14 «negatives Selbstbild»)."
        },
        {
          fieldId: "gb_sw",
          pct: 40,
          pro: "Ein brüchiges Selbstbild deutet mittelbar auf ein früher verletztes Selbstwertbedürfnis hin.",
          con: "Die Aussage benennt keine Verletzungserfahrung, sondern beschreibt Nadias bestehende psychische Vulnerabilität (K5 psy)."
        }
      ]
    },
    {
      id: "kvt_pf_psy_03",
      fieldId: "pf_psy",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium) · Rückblick auf seine Arbeits- und Lernkompetenzen in der Mittelschule.",
      statement: "Während der gesamten Mittelschulzeit hatte Jonas grosse Mühe mit Selbstorganisation, realistischer Zeitplanung und dem Strukturieren längerer Arbeiten.",
      hint: "Sind überdauernde Defizite in Selbstorganisation und Zeitplanung ein situativer Auslöser oder ein Personenfaktor?",
      whyRight: "Überdauernde Defizite in Selbstorganisation und Planungskompetenz (analog zu «desorganisiert» im Prüfungsbeispiel) sind psychologische Personenfaktoren (K5 psy).",
      traps: {
        s_ext: "Unordnung auf dem Tisch in einer konkreten Szene wäre S-external; jahrelange Defizite in Selbstorganisation gehören in K5 psy.",
        r_mot: "Es wird keine einzelne Ausweichhandlung beschrieben, sondern ein überdauerndes Kompetenzdefizit der Person."
      },
      ranking: [
        {
          fieldId: "uf_soz",
          pct: 30,
          pro: "Die Mittelschulzeit wird als zeitlicher Rahmen genannt.",
          con: "Beschrieben werden nicht Mängel der Schule, sondern Jonas' eigene Defizite in Selbstorganisation und Planung (K5 psy)."
        },
        {
          fieldId: "r_mot",
          pct: 20,
          pro: "Planungsprobleme schlagen sich später im Aufschiebeverhalten nieder.",
          con: "Die Aussage fasst ein langjähriges Personenmerkmal zusammen, keine konkrete Handlung in einer Problemsituation."
        }
      ]
    },
    {
      id: "kvt_pf_psy_04",
      fieldId: "pf_psy",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen) · Lerngeschichtliche Folge einer schweren Magen-Darm-Grippe im Alter von neun Jahren.",
      statement: "Seither besteht bei Noemi eine stark erhöhte Angstsensitivität gegenüber sämtlichen körperlichen Magen- und Übelkeitssignalen.",
      hint: "Welche überdauernde psychologische Disposition begleitet Noemi seither als Vulnerabilität?",
      whyRight: "Die früh erworbene, langjährig bestehende Angstsensitivität gegenüber Körperempfindungen ist ein prädisponierender psychologischer Personenfaktor (K5 psy).",
      traps: {
        s_int: "Ein konkretes Völlegefühl heute im Restaurant ist S-internal; die seit zwanzig Jahren bestehende Angstsensitivität gehört in K5 psy.",
        af_akut: "Ein Erlebnis im Alter von neun Jahren liegt zwanzig Jahre zurück und begründet eine Prädisposition (K5), keinen aktuellen Auslöser (K8)."
      },
      ranking: [
        {
          fieldId: "s_int",
          pct: 40,
          pro: "Körperliche Magensignale fungieren in der akuten Situation oft als interne Trigger.",
          con: "«Seither besteht» kennzeichnet kein akutes Signal im Restaurant, sondern eine über Jahrzehnte stabile Personen-Disposition (K5 psy)."
        },
        {
          fieldId: "o_ga",
          pct: 35,
          pro: "Hohe Angstsensitivität geht oft mit bedrohlichen Bewertungsschemata einher.",
          con: "Es wird kein Glaubenssatz formuliert, sondern ein psychologischer Vulnerabilitätsfaktor in der Person benannt."
        }
      ]
    },
    {
      id: "kvt_pf_psy_05",
      fieldId: "pf_psy",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping) · Anamnese zu ihren Bewältigungskompetenzen seit der Jugend.",
      statement: "Alina fällt es seit der Jugend schwer, Langeweile oder leichte Niedergeschlagenheit auszuhalten; sie verfügt kaum über konstruktive Strategien zur Selbstberuhigung.",
      hint: "Wohin gehört ein überdauerndes Defizit an konstruktiven Selbstberuhigungsstrategien?",
      whyRight: "Das seit der Jugend bestehende Defizit in der eigenständigen Affekt- und Langeweileregulation ist ein psychologischer Personenfaktor (K5 psy).",
      traps: {
        o_bs: "K4 (O) benennt die aktive problematische Bewältigungsstrategie (Shopping); K5 psy benennt das zugrunde liegende biografische Fähigkeitsdefizit.",
        s_int: "Es handelt sich um eine überdauernde Eigenschaft seit der Jugend, nicht um einen einzelnen abendlichen Auslöser."
      },
      ranking: [
        {
          fieldId: "o_bs",
          pct: 50,
          pro: "Das Fehlen konstruktiver Selbstberuhigung erklärt mit, warum sie auf dysfunktionale Coping-Muster ausweicht.",
          con: "K4 benennt das aktive Schutz- oder Vermeidungsmuster; hier steht das seit der Jugend bestehende Kompetenzdefizit im Fokus (K5 psy)."
        },
        {
          fieldId: "gb_kon",
          pct: 35,
          pro: "Mangelnde Selbstberuhigung berührt das Erleben innerer Steuerbarkeit.",
          con: "Die Aussage beschreibt sachlich ein Entwicklungsdefizit der Person (K5 psy), nicht die biografische Verletzungserfahrung selbst."
        }
      ]
    },
    {
      id: "kvt_pf_psy_06",
      fieldId: "pf_psy",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein) · Entwicklung ihrer Selbstwahrnehmung seit dem jungen Erwachsenenalter.",
      statement: "Bereits als junge Erwachsene fehlten ihr klare Kompetenzen zur Selbstabgrenzung; eigene Überforderungssignale nahm sie kaum wahr und Konflikte konnte sie schwer aushalten.",
      hint: "Warum zählen langjährige Defizite in Abgrenzung und Konfliktfähigkeit zu K5 psy?",
      whyRight: "Langfristige Defizite in der Wahrnehmung eigener Grenzen und in der Konfliktfähigkeit sind prädisponierende psychologische Personenfaktoren (K5 psy).",
      traps: {
        o_bs: "Überangepasstes Ja-Sagen wäre die aktive O-Strategie; das biografische Fehlen von Abgrenzungskompetenz und Körperwahrnehmung ist K5 psy.",
        res_p: "Hier wird ausdrücklich ein Defizit beschrieben, keine Ressource."
      },
      ranking: [
        {
          fieldId: "o_bs",
          pct: 50,
          pro: "Konflikte schwer aushalten zu können grenzt eng an konfliktvermeidende Bewältigungsstrategien in O.",
          con: "Die Formulierung betont biografisch fehlende Fertigkeiten («fehlten klare Kompetenzen», «nahm kaum wahr») – typisch für K5 psy."
        },
        {
          fieldId: "gb_aut",
          pct: 35,
          pro: "Schwache Abgrenzung hängt oft mit früher frustrierter Autonomie zusammen.",
          con: "Es wird keine Fremdbestimmung durch andere beschrieben, sondern ein Kompetenzdefizit innerhalb der Person."
        }
      ]
    },

    // =========================================================================
    // K6 · UMWELTFAKTOREN – FAMILIÄR / INSTITUTIONELL (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_uf_fam_01",
      fieldId: "uf_fam",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium) · Familienanamnese zum Umgang mit schulischen Leistungen zu Hause.",
      statement: "Beide Eltern stellen extrem hohe Leistungsansprüche; Spitzennoten gelten als selbstverständlich, während eine Note 4,5 sofort zu enttäuschtem Schweigen führt.",
      hint: "Welche äusseren Entwicklungsbedingungen im Elternhaus prägten das Problem mit?",
      whyRight: "Überhöhte elterliche Leistungsansprüche und enttäuschtes Schweigen als langjähriges Erziehungsklima sind klassische familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        gb_sw: "Die daraus abgeleitete Verletzung von Selbstwert/Bindung gehört in K7; die konkrete Beschreibung des Elternverhaltens selbst gehört in K6 familiär.",
        c_ke_n: "Es wird das langjährige Erziehungsklima beschrieben, nicht die situative Folge einer einzelnen Episode."
      },
      ranking: [
        {
          fieldId: "gb_sw",
          pct: 55,
          pro: "Enttäuschtes Schweigen bei einer 4,5 lässt eine Selbstwertverletzung sehr plausibel ableiten.",
          con: "Die Aussage beschreibt rein das beobachtbare Elternverhalten und Familienklima – das ist sachlich K6 familiär; K7 benennt erst die innere Bedürfnisverletzung."
        },
        {
          fieldId: "gb_bin",
          pct: 45,
          pro: "Enttäuschtes Schweigen wirkt als bedingter Zuwendungsentzug.",
          con: "Beschrieben wird der elterliche Erziehungsstil als äussere Umweltbedingung (K6 familiär), noch nicht Timons inneres Bindungserleben."
        }
      ]
    },
    {
      id: "kvt_uf_fam_02",
      fieldId: "uf_fam",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung) · Familienanamnese zum Erziehungsverhalten ihrer Mutter seit dem Kindergarten.",
      statement: "Die selbst ängstliche Mutter warnte Lea seit dem Kindergarten ständig vor möglichen Gefahren und griff bei jedem kleinsten Hindernis sofort schützend ein.",
      hint: "Achte auf elterliches Modellverhalten und überbehütende Erziehung.",
      whyRight: "Ängstliches Modellverhalten und ein überbehütender Erziehungsstil der Mutter sind klassische familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        gb_aut: "Die daraus resultierende Einschränkung von Eigenständigkeit gehört in K7; die Beschreibung des mütterlichen Erziehungsstils selbst steht in K6 familiär.",
        pf_bio: "Hier geht es um beobachtbares Erziehungs- und Modellverhalten («warnte ständig», «griff ein»), nicht um Genetik."
      },
      ranking: [
        {
          fieldId: "gb_aut",
          pct: 60,
          pro: "Ständiges schützendes Eingreifen schränkt kindliche Selbstständigkeit stark ein – in der Prüfung als Folgewirkung gut argumentierbar.",
          con: "Der Satz schildert ausschliesslich das Erziehungs- und Modellverhalten der Mutter (Umweltbedingung = K6 familiär), ohne Leas inneres Erleben zu benennen."
        },
        {
          fieldId: "pf_bio",
          pct: 30,
          pro: "Eine selbst ängstliche Mutter könnte auch auf eine genetische Anlage hindeuten.",
          con: "Der Schwerpunkt liegt klar auf dem aktiven Warnen und Eingreifen als Lernumwelt (K6 familiär)."
        }
      ]
    },
    {
      id: "kvt_uf_fam_03",
      fieldId: "uf_fam",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche) · Familienanamnese zum Konfliktstil seiner Eltern.",
      statement: "In seiner Herkunftsfamilie verlor der Vater bei Kleinigkeiten schreiend die Fassung, während die Mutter Konflikte still über sich ergehen liess.",
      hint: "Wohin gehört das familiäre Konflikt- und Modellverhalten in der Kindheit?",
      whyRight: "Der cholerische Vater als Aggressionsmodell und die konfliktvermeidende Mutter sind klassische familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        pf_psy: "Das Verhalten der Eltern ist eine äussere familiäre Bedingung (K6), kein Personenmerkmal von Marco.",
        uf_soz: "Es geht explizit um Vater und Mutter in der Herkunftsfamilie (familiär), nicht um ausserfamiliäre Peers."
      },
      ranking: [
        {
          fieldId: "gb_kon",
          pct: 45,
          pro: "Unbeherrschte Ausbrüche bei Kleinigkeiten können ein Gefühl von Unberechenbarkeit erzeugen.",
          con: "Hier werden nur die Verhaltensmuster von Vater und Mutter beschrieben (familiäre Lernumwelt = K6 familiär), nicht Marcos Bedürfniserleben."
        },
        {
          fieldId: "gb_bin",
          pct: 35,
          pro: "Ein angespanntes Elternhaus erschwert sichere Bindungserfahrungen.",
          con: "Fokus der Aussage ist die beobachtbare Familien- und Modellstruktur (K6 familiär)."
        }
      ]
    },
    {
      id: "kvt_uf_fam_04",
      fieldId: "uf_fam",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein) · Familienanamnese aus ihrer Kindheit und Jugend.",
      statement: "Nach der frühen chronischen Erkrankung ihrer Mutter übernahm Frau B. bereits ab dem zehnten Lebensjahr weitgehend den Haushalt und die Betreuung zweier jüngerer Geschwister.",
      hint: "Wohin gehört eine frühzeitige Rollenumkehr (Parentifizierung) in der Herkunftsfamilie?",
      whyRight: "Chronische Erkrankung der Mutter und die daraus entstandene Parentifizierung im Familiensystem sind zentrale familiäre Umweltfaktoren (K6 familiär).",
      traps: {
        gb_aut: "Der fehlende Raum für eigene Wünsche wäre die Bedürfnisverletzung (K7); die faktische familiäre Rollenumkehr selbst ist K6 familiär.",
        af_akut: "Die Erkrankung geschah vor über dreissig Jahren (Entstehungsbedingung K6), nicht als aktueller Auslöser heute (K8)."
      },
      ranking: [
        {
          fieldId: "gb_aut",
          pct: 55,
          pro: "Frühe Parentifizierung schränkt altersgemässe Freiheit und Selbstbestimmung stark ein.",
          con: "Der Satz beschreibt die objektive familiäre Lebenssituation und Rollenverteilung (K6 familiär), noch nicht die innere Bedürfnisfrustration."
        },
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "Verantwortung übernehmen wurde später zu ihrem habituellen Schutzmuster.",
          con: "Hier steht die biografische Kindheitssituation ab dem zehnten Lebensjahr im Fokus, nicht das heutige transsituationale Schema."
        }
      ]
    },
    {
      id: "kvt_uf_fam_05",
      fieldId: "uf_fam",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping) · Familienanamnese zum Umgang der Eltern mit Konflikten.",
      statement: "Beide Eltern waren beruflich kaum anwesend, blieben emotional distanziert und glichen Enttäuschungen zu Hause regelmässig mit grosszügigen Geschenken aus.",
      hint: "Welche Lerngeschichte im Elternhaus ist hier beschrieben?",
      whyRight: "Emotionale Abwesenheit der Eltern kombiniert mit materieller Kompensation («Trost durch Geschenke») ist ein klassischer familiärer Umweltfaktor (K6 familiär).",
      traps: {
        gb_bin: "Die abgeleitete Bindungsverletzung steht in K7; die sachliche Beschreibung des Elternverhaltens gehört in K6 familiär.",
        res_s: "Grosszügige Geschenke als Ersatz für emotionale Präsenz sind hier ein familiärer Belastungs- und Lernfaktor, keine soziale Ressource."
      },
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 60,
          pro: "Emotionale Distanz und Abwesenheit beider Eltern weisen stark auf eine Bindungsverletzung hin.",
          con: "Die Aussage beschreibt konkret das elterliche Verhaltens- und Verstärkungsmuster (materielle Kompensation = K6 familiär), ohne Alinas Bedürfniserleben auszuformulieren."
        },
        {
          fieldId: "c_ke_p",
          pct: 20,
          pro: "Geschenke erinnern an positive Verstärkung von aussen.",
          con: "Es geht um das biografische Erziehungsmuster in der Kindheit (K6), nicht um eine Konsequenz nach heutigem Online-Shopping."
        }
      ]
    },
    {
      id: "kvt_uf_fam_06",
      fieldId: "uf_fam",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge) · Familienanamnese zum Erziehungsklima im Elternhaus.",
      statement: "Herr M. wuchs in einem streng religiösen, extrem ordnungsfixierten Haushalt auf, in dem selbst kleine Nachlässigkeiten streng bestraft wurden.",
      hint: "Grenze familiäre Erziehungsregeln (K6) von heutigen Grundannahmen (O) ab.",
      whyRight: "Das streng ordnungsfixierte, bestrafende Erziehungsklima im Elternhaus ist ein familiärer Umweltfaktor (K6 familiär), aus dem spätere Schemata erst entstehen.",
      traps: {
        o_ga: "K4 (O) formuliert Herrn M.s heutige verinnerlichte Grundannahme; die Beschreibung des Elternhauses gehört in K6 familiär.",
        uf_soz: "Es wird konkret der Haushalt bzw. das Elternhaus beschrieben (familiär)."
      },
      ranking: [
        {
          fieldId: "gb_aut",
          pct: 45,
          pro: "Strenge Bestrafung bei kleinen Nachlässigkeiten engt kindliche Spielräume deutlich ein.",
          con: "Der Satz beschreibt die äussere Struktur des Elternhauses (K6 familiär), nicht direkt die subjektive Bedürfnisverletzung."
        },
        {
          fieldId: "o_ga",
          pct: 40,
          pro: "Aus einem solchen Elternhaus entsteht häufig eine strenge Verantwortlichkeits-Grundannahme.",
          con: "Hier wird noch kein verinnerlichter Glaubenssatz formuliert, sondern das historische Aufwachsen geschildert."
        }
      ]
    },

    // =========================================================================
    // K6 · UMWELTFAKTOREN – SOZIAL / PEERGRUPPE (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_uf_soz_01",
      fieldId: "uf_soz",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag) · Schulanamnese zur Erfahrung mit Gleichaltrigen.",
      statement: "In der Oberstufe wurde Nadia zwei Jahre lang von einer Klassenclique wegen ihres Stotterns ausgelacht und konsequent von Pausengesprächen ausgeschlossen.",
      hint: "Welche ausserfamiliären sozialen Erfahrungen trugen zur Entstehung bei?",
      whyRight: "Langjähriges Mobbing und soziale Ausgrenzung in der Schulklasse sind klassische soziale Umweltfaktoren (K6 sozial).",
      traps: {
        gb_sw: "Die soziale Ausgrenzung als biografisches Ereignis gehört in K6 sozial; die daraus abgeleitete Selbstwertverletzung in K7.",
        uf_fam: "Die Ausgrenzung fand in der Schulklasse durch Gleichaltrige statt (sozial), nicht innerhalb der Familie."
      },
      ranking: [
        {
          fieldId: "gb_sw",
          pct: 55,
          pro: "Zweijähriges Auslachen vor Gleichaltrigen verletzt naheliegenderweise den Selbstwert.",
          con: "Die Aussage schildert faktisch das äussere Peer-Verhalten in der Oberstufe (K6 sozial) und leitet noch keine innere Bedürfnisverletzung ab."
        },
        {
          fieldId: "gb_bin",
          pct: 45,
          pro: "Systematischer Ausschluss aus Pausengesprächen trifft auch das Zugehörigkeitserleben.",
          con: "Im ZHAW-Schema (Folie 14) stehen Ausgrenzung und Isolation in der Peergruppe primär unter sozialen Umweltfaktoren (K6 sozial)."
        }
      ]
    },
    {
      id: "kvt_uf_soz_02",
      fieldId: "uf_soz",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming) · Biografische Entwicklung seit der frühen Jugend.",
      statement: "Nach einem Schulwechsel mit zwölf Jahren fand David im neuen Dorf keinen Anschluss an Gleichaltrige und verbrachte seine Nachmittage fast nur noch in Online-Foren.",
      hint: "Ordne fehlenden Peer-Anschluss vor sieben Jahren in Kachel 6 ein.",
      whyRight: "Fehlender Anschluss in der Peergruppe seit dem 12. Lebensjahr ist ein prädisponierender sozialer Umweltfaktor (K6 sozial).",
      traps: {
        af_akut: "Der Schulwechsel geschah vor sieben Jahren und ist daher ein biografischer Entstehungsfaktor (K6), kein aktueller Auslöser (K8).",
        c_le_n: "Hier ging die fehlende soziale Einbindung dem späteren exzessiven Gaming voraus (Entstehungsbedingung K6)."
      },
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 50,
          pro: "Keinen Anschluss zu finden berührt das Bedürfnis nach Zugehörigkeit.",
          con: "Die Aussage beschreibt den äusseren sozialen Lebensumstand nach dem Umzug (K6 sozial), nicht primär das innere Bindungserleben."
        },
        {
          fieldId: "c_le_n",
          pct: 30,
          pro: "Soziale Isolation kann im Verlauf auch eine langfristige Folge von Gaming sein.",
          con: "Durch «mit zwölf Jahren nach einem Schulwechsel» steht der Faktor eindeutig am Anfang der Entstehungsgeschichte (K6 sozial)."
        }
      ]
    },
    {
      id: "kvt_uf_soz_03",
      fieldId: "uf_soz",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum) · Anamnese zu seinem ausserfamiliären Arbeits- und Freizeitumfeld.",
      statement: "In seinem Handwerksbetrieb und dem regionalen Sportverein galt regelmässiges Feierabendtrinken über Jahre hinweg als selbstverständliche Norm der Kameradschaft.",
      hint: "Welche Rolle spielen kollegiale Trinknormen in Betrieb und Verein?",
      whyRight: "Ein stark alkoholfreundliches soziales Umfeld in Betrieb und Verein über Jahre hinweg ist ein prädisponierender sozialer Umweltfaktor (K6 sozial).",
      traps: {
        s_ext: "Gekühlte Flaschen am Freitagabend wären S-external; die über Jahre bestehende Trinkkultur in Betrieb und Verein ist K6 sozial.",
        res_s: "Obwohl Kameradschaft besteht, wirkt diese Trinknorm hier eindeutig als störungsbegünstigender Belastungsfaktor."
      },
      ranking: [
        {
          fieldId: "s_ext",
          pct: 35,
          pro: "Trinkrunden im Verein können im Alltag auch als konkrete äussere Trigger auftreten.",
          con: "«Über Jahre hinweg als selbstverständliche Norm» beschreibt die makroanalytische soziale Lernumwelt (K6 sozial), keine einzelne Szene."
        },
        {
          fieldId: "c_le_p",
          pct: 30,
          pro: "Kameradschaft beim Trinken wirkt langfristig sozial verstärkend.",
          con: "Beschrieben wird das bestehende soziale Normklima in Betrieb und Verein (Umweltfaktor K6), nicht die Folge einzelner Konsumepisoden."
        }
      ]
    },
    {
      id: "kvt_uf_soz_04",
      fieldId: "uf_soz",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle) · Frühere Partnerschaftsanamnese im jungen Erwachsenenalter.",
      statement: "In seinen zwei ersten längeren Beziehungen wurde Fabian jeweils überraschend verlassen, nachdem seine damaligen Partnerinnen heimlich neue Kontakte geknüpft hatten.",
      hint: "Wohin gehören prägende ausserfamiliäre Beziehungserfahrungen vor der heutigen Partnerschaft?",
      whyRight: "Wiederholte Untreue-Erfahrungen in früheren Partnerschaften sind prägende ausserfamiliäre Lerngeschichts- und Umweltfaktoren (K6 sozial).",
      traps: {
        gb_bin: "Die daraus abgeleitete Bindungsverletzung steht in K7; die faktischen Erlebnisse in früheren Partnerschaften sind K6 sozial.",
        s_int: "Eine plötzlich einschiessende Erinnerung in der Küche wäre S-internal; die biografische Tatsache früherer Untreue gehört in K6 sozial."
      },
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 60,
          pro: "Überraschend betrogen und verlassen zu werden verletzt massiv das Bindungsvertrauen.",
          con: "Die Aussage zählt sachlich die früheren äusseren Beziehungsereignisse auf (K6 sozial), ohne Fabians innere Bedürfnisverletzung auszuformulieren."
        },
        {
          fieldId: "uf_fam",
          pct: 20,
          pro: "Betrifft ebenfalls enge soziale Beziehungen in der Biografie.",
          con: "Frühere Liebesbeziehungen im Erwachsenenalter zählen zum ausserfamiliären sozialen Umfeld (K6 sozial), nicht zur Herkunftsfamilie."
        }
      ]
    },
    {
      id: "kvt_uf_soz_05",
      fieldId: "uf_soz",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium) · Rückblick auf die Rahmenbedingungen seiner Gymnasialzeit.",
      statement: "Im Gymnasium reichte minimales Lernen am Vorabend jahrelang für Bestnoten, sodass das schulische Umfeld ihm nie strukturiertes Arbeiten oder Umgang mit Rückschlägen abverlangte.",
      hint: "Warum zählt eine dauerhafte Unterforderung im Schulumfeld zu K6 sozial?",
      whyRight: "Das schulische Umfeld ohne Lern- und Rückschlagsanforderung schuf eine ungünstige äussere Lernumwelt (K6 sozial).",
      traps: {
        pf_psy: "Jonas' eigene Organisationsschwäche ist K5 psy; hier steht die beschriebene schulische Anforderungsstruktur («das schulische Umfeld ... abverlangte») im Vordergrund.",
        res_p: "Hohe Begabung wäre eine Ressource; hier steht jedoch die problematische schulische Lernbedingung im Fokus.",
        af_akut: "Die gesamte Gymnasialzeit gehört zur Entstehungsgeschichte (K6), nicht zum aktuellen Auslöser."
      },
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 50,
          pro: "Das fehlende Einüben strukturierter Lernstrategien mündet direkt in ein persönliches Kompetenzdefizit.",
          con: "Die Aussage fokussiert ausdrücklich die fehlende Anforderung durch das schulische Umfeld (K6 sozial)."
        },
        {
          fieldId: "res_p",
          pct: 25,
          pro: "Bestnoten mit minimalem Aufwand weisen indirekt auf gute kognitive Begabung hin.",
          con: "Der Satz problematisiert nicht eine nutzbare Stärke, sondern eine ungünstige schulische Lernbedingung."
        }
      ]
    },
    {
      id: "kvt_uf_soz_06",
      fieldId: "uf_soz",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein) · Berufsbiografie aus den acht Jahren vor ihrer jetzigen Stelle.",
      statement: "In ihrer früheren Anwaltskanzlei herrschte acht Jahre lang eine extreme Überstundenkultur, in der das Ablehnen von Zusatzmandaten offen als mangelnde Loyalität abgewertet wurde.",
      hint: "Prüfe: Aktuelle Krise (K8) oder langjähriger beruflich-sozialer Hintergrundfaktor (K6)?",
      whyRight: "Eine über acht Jahre erlebte toxische Leistungskultur im früheren Berufsumfeld ist ein klarer sozialer Umweltfaktor (K6 sozial).",
      traps: {
        af_akut: "Ein achtjähriger Zeitraum in einer früheren Kanzlei ist kein aktueller Auslöser (K8), sondern ein langfristiger Umweltfaktor (K6 sozial).",
        c_ke_n: "Es geht um das langjährige frühere Berufsklima, nicht um eine situative Folge heute."
      },
      ranking: [
        {
          fieldId: "af_chron",
          pct: 40,
          pro: "Eine achtjährige Überstundenkultur trägt langfristig zur Erschöpfung bei.",
          con: "Durch «in ihrer früheren Anwaltskanzlei» liegt diese Phase in der Vorgeschichte (prädisponierender Umweltfaktor K6 sozial), nicht an der aktuellen Krisenschwelle."
        },
        {
          fieldId: "c_ke_n",
          pct: 25,
          pro: "Abwertung bei Ablehnung klingt nach negativer externer Rückmeldung.",
          con: "Beschrieben wird das historische Berufsklima über acht Jahre, keine Konsequenz nach heutigem Problemverhalten."
        }
      ]
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – BINDUNG (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_bin_01",
      fieldId: "gb_bin",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping) · Ihre Eltern waren beruflich kaum da und ersetzten Zeit durch Geschenke.",
      statement: "Durch die fehlende emotionale Verfügbarkeit blieb Alinas zentrales Erleben von echter Nähe, Geborgenheit und verlässlicher Zugehörigkeit dauerhaft unerfüllt.",
      hint: "Welches der vier Grundbedürfnisse steht bei Nähe, Geborgenheit und Zugehörigkeit im Mittelpunkt?",
      whyRight: "Unerfüllte Nähe, Geborgenheit und verlässliche Zugehörigkeit benennen direkt die Verletzung des Grundbedürfnisses nach Bindung (K7 Bindung).",
      traps: {
        uf_fam: "Das Elternverhalten steht bereits im Kontext; die Aussage leitet gezielt das unerfüllte Grundbedürfnis (Nähe/Zugehörigkeit = K7 Bindung) ab.",
        gb_sw: "Im Zentrum stehen Nähe und Zugehörigkeit (Bindung), nicht Leistungs- oder Wertabwertung (Selbstwert)."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Die fehlende emotionale Verfügbarkeit verweist auf das familiäre Aufwachsen im Kontext.",
          con: "Der Fokus der Aussage liegt auf der abgeleiteten inneren Bedürfnisfrustration («Erleben von Nähe, Geborgenheit und Zugehörigkeit unerfüllt» = K7 Bindung)."
        },
        {
          fieldId: "gb_sw",
          pct: 30,
          pro: "Mangelnde Zuwendung kann sekundär auch den Selbstwert schwächen.",
          con: "Die Schlüsselbegriffe «Nähe, Geborgenheit und Zugehörigkeit» definieren eindeutig Bindung."
        }
      ]
    },
    {
      id: "kvt_gb_bin_02",
      fieldId: "gb_bin",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle) · Zwei frühere Partnerinnen beendeten die Beziehung nach heimlicher Untreue.",
      statement: "Die wiederholten Vertrauensbrüche erschütterten Fabians tiefes Vertrauen in sichere, verlässliche und treue emotionale Beziehungen nachhaltig.",
      hint: "Welches Grundbedürfnis wird durch Vertrauensbruch und Verlust sicherer emotionaler Beziehungen verletzt?",
      whyRight: "Das erschütterte Vertrauen in sichere, verlässliche emotionale Beziehungen markiert direkt eine Verletzung des Grundbedürfnisses nach Bindung (K7 Bindung).",
      traps: {
        gb_kon: "Zwar ging auch Vorhersagbarkeit verloren, im Kern geht es hier aber ausdrücklich um sichere emotionale Beziehungen (Bindung).",
        o_ga: "Es wird kein wörtlicher Glaubenssatz formuliert, sondern die biografische Verletzung des Bindungsbedürfnisses abgeleitet."
      },
      ranking: [
        {
          fieldId: "gb_kon",
          pct: 50,
          pro: "Heimliche Untreue erschüttert auch die Vorhersagbarkeit und Orientierung in Partnerschaften.",
          con: "Im Zentrum stehen «sichere, treue emotionale Beziehungen» – das ist der Kern des Bindungsbedürfnisses (K7 Bindung)."
        },
        {
          fieldId: "o_ga",
          pct: 45,
          pro: "Erschüttertes Beziehungvertrauen bildet oft die Basis für eine Grundannahme wie «Niemand ist treu».",
          con: "Die Aussage benennt noch keinen kognitiven Glaubenssatz (O), sondern die biografische Bedürfnisverletzung (K7)."
        }
      ]
    },
    {
      id: "kvt_gb_bin_03",
      fieldId: "gb_bin",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung) · Nach dem frühen Tod ihrer Mutter lebte sie wechselnd bei verschiedenen Verwandten.",
      statement: "Durch den frühen Verlust und die ständigen Wechsel fehlte ihr über prägende Jahre hinweg eine beständige, emotional tragende Bezugsperson.",
      hint: "Welche Grundbedürfnis-Verletzung lässt sich aus dem Fehlen einer beständigen Bezugsperson ableiten?",
      whyRight: "Das Fehlen einer beständigen, emotional tragenden Bezugsperson verletzt primär das Grundbedürfnis nach Bindung (K7 Bindung).",
      traps: {
        gb_kon: "Häufige Wechsel beeinträchtigen auch Orientierung, der Kern «emotional tragende Bezugsperson» ist aber eindeutig Bindung.",
        uf_fam: "Der Kontext schildert die familiären Wechsel; die Aussage arbeitet die zentrale Bindungsverletzung heraus (K7 Bindung)."
      },
      ranking: [
        {
          fieldId: "gb_kon",
          pct: 50,
          pro: "Ständige Betreuungswechsel untergraben auch äussere Struktur und Vorhersagbarkeit.",
          con: "Der Schwerpunkt liegt auf der fehlenden «emotional tragenden Bezugsperson» – das Kernmerkmal von Bindung (K7)."
        },
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Verlust der Mutter und Betreuungswechsel sind biografische Familienereignisse.",
          con: "Die Aussage verdichtet gezielt das psychische Defizit (fehlende emotionale Bezugsperson = K7 Bindung)."
        }
      ]
    },
    {
      id: "kvt_gb_bin_04",
      fieldId: "gb_bin",
      difficulty: "ableiten",
      context: "Timon (15 J., Leistungsdruck im Gymnasium) · Zu Hause erhielt er Wärme fast nur bei Spitzennoten.",
      statement: "Timon erlebte elterliche Zuneigung zeitlebens als bedingt und bei jedem Fehler sofort entziehbar, sodass sich keine sichere emotionale Verbundenheit einstellen konnte.",
      hint: "Wenn Zuneigung jederzeit entziehbar wirkt, welches Grundbedürfnis bleibt chronisch ungesichert?",
      whyRight: "Bedingte Zuneigung und fehlende sichere emotionale Verbundenheit verletzen zentral das Grundbedürfnis nach Bindung (K7 Bindung).",
      traps: {
        gb_sw: "Selbstwert ist mitbetroffen, aber der Fokus auf «elterliche Zuneigung entziehbar» und «sichere emotionale Verbundenheit» zielt direkt auf Bindung.",
        o_ga: "Es wird keine wörtliche Grundannahme zitiert, sondern das verletzte Bedürfnis abgeleitet."
      },
      ranking: [
        {
          fieldId: "gb_sw",
          pct: 60,
          pro: "Leistungsgebundene Anerkennung trifft stark das Erleben des eigenen Werts – in der Prüfung gut ergänzend argumentierbar.",
          con: "Die Formulierung zielt explizit auf «Zuneigung entziehbar» und «sichere emotionale Verbundenheit», was primär Bindung (K7) definiert."
        },
        {
          fieldId: "o_ga",
          pct: 40,
          pro: "Aus bedingter Liebe entsteht oft die Grundannahme «Ich bin nur bei Bestnoten liebenswert».",
          con: "Hier wird das biografische Beziehungserleben («erlebte ... sodass sich keine Verbundenheit einstellen konnte») beschrieben, kein aktueller Glaubenssatz."
        }
      ]
    },
    {
      id: "kvt_gb_bin_05",
      fieldId: "gb_bin",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming) · Nach Jahren der Ausgrenzung im Dorf und Streitigkeiten mit dem Vater.",
      statement: "In seiner realen Lebenswelt erlebte sich David nirgends mehr als wirklich willkommen, angenommen und dazugehörig.",
      hint: "Welches Grundbedürfnis entspricht dem Erleben, willkommen und dazugehörig zu sein?",
      whyRight: "Sich nirgends willkommen, angenommen und dazugehörig zu fühlen markiert klar die Verletzung des Grundbedürfnisses nach Bindung (K7 Bindung).",
      traps: {
        gb_sw: "«Angenommen» berührt auch Selbstwert, aber «willkommen und dazugehörig» zielt im Kern auf soziale Verbundenheit (Bindung).",
        uf_soz: "Die äussere Ausgrenzung steht im Kontext; die Aussage benennt das verletzte innere Grundbedürfnis (K7 Bindung)."
      },
      ranking: [
        {
          fieldId: "gb_sw",
          pct: 50,
          pro: "Nicht angenommen zu werden schwächt gleichzeitig das Gefühl eigenen Werts.",
          con: "Der Kern «willkommen und dazugehörig» entspricht im Grawe-Modell direkt dem Bindungsbedürfnis."
        },
        {
          fieldId: "uf_soz",
          pct: 30,
          pro: "Der Kontext verweist auf jahrelange Ausgrenzung im Dorf.",
          con: "Die Aussage selbst beschreibt nicht mehr das Verhalten des Dorfes, sondern Davids inneres Zugehörigkeitsdefizit (K7 Bindung)."
        }
      ]
    },
    {
      id: "kvt_gb_bin_06",
      fieldId: "gb_bin",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche) · In der Kindheit eskalierten Meinungsverschiedenheiten im Elternhaus rasch.",
      statement: "Marco machte immer wieder die schmerzhafte Erfahrung, dass emotionale Nähe und Verbundenheit sofort abbrachen, sobald Wut oder Widerspruch aufkamen.",
      hint: "Vergleiche mit Folie 15 des Prüfungsbeispiels («Konflikte aufgrund emotionaler Reaktionen»).",
      whyRight: "Wie auf Folie 15 des Prüfungsbeispiels verletzt das Erleben, dass emotionale Nähe bei Konflikten sofort abbricht, das Grundbedürfnis nach Bindung (K7 Bindung).",
      traps: {
        gb_aut: "Zwar wird Widerspruch erwähnt, der Satz fokussiert aber klar den sofortigen Abbruch von «emotionaler Nähe und Verbundenheit» (Bindung).",
        uf_fam: "Es wird gezielt abgeleitet, wie die emotionale Bindung beeinträchtigt wurde (K7)."
      },
      ranking: [
        {
          fieldId: "gb_aut",
          pct: 45,
          pro: "Wenn Widerspruch bestraft wird, kann auch die eigene Abgrenzungsfreiheit (Autonomie) leiden.",
          con: "Zentraler Verlust in der Aussage ist der Abbruch von «emotionaler Nähe und Verbundenheit» – exakt wie unter Bindung auf Folie 15."
        },
        {
          fieldId: "gb_kon",
          pct: 30,
          pro: "Plötzliche Beziehungsabbrüche wirken auch verunsichernd.",
          con: "Der emotionale Kern liegt nicht in fehlenden Regeln, sondern in bedrohter Nähe (Bindung)."
        }
      ]
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – SELBSTWERT (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_sw_01",
      fieldId: "gb_sw",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag) · Sie wurde in der Oberstufe zwei Jahre lang wegen ihres Stotterns verspottet.",
      statement: "Die wiederholten tiefen Beschämungen vor der Klasse verletzten nachhaltig Nadias Erleben, ein wertvoller und kompetenter Mensch zu sein.",
      hint: "Welches Grundbedürfnis wird durch chronische Beschämung und Entwertung getroffen?",
      whyRight: "Anhaltende Beschämung und die Verletzung des Erlebens, wertvoll und kompetent zu sein, treffen direkt das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_bin: "Der Fokus liegt ausdrücklich auf tiefer Beschämung sowie Wert- und Kompetenzerleben (Selbstwert), nicht primär auf Verlassenwerden.",
        uf_soz: "Das Mobbing steht im Kontext; die Aussage benennt die innere Bedürfnisverletzung (K7 Selbstwert)."
      },
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 40,
          pro: "Spott in der Klasse geht häufig mit sozialer Ausgrenzung einher.",
          con: "Beschämung und beschädigtes Kompetenz-/Werterleben sind die Leitindikatoren für Selbstwert (K7)."
        },
        {
          fieldId: "uf_soz",
          pct: 30,
          pro: "Bezieht sich auf die Schulklasse aus dem Kontext.",
          con: "Die Aussage benennt nicht das Mobbingverhalten als Fakt, sondern dessen Auswirkung auf das Selbstwertbedürfnis."
        }
      ]
    },
    {
      id: "kvt_gb_sw_02",
      fieldId: "gb_sw",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche) · Sein Vater verglich ihn ständig abwertend mit dem älteren Bruder.",
      statement: "Durch die chronischen Abwertungen und ungünstigen Vergleiche verfestigte sich bei Marco das schmerzhafte Gefühl, nie zu genügen und minderwertig zu sein.",
      hint: "Abwertende Vergleiche und das Gefühl, nie zu genügen – welches der vier Grundbedürfnisse?",
      whyRight: "Dauerhafte Abwertung und das Erleben, «nie zu genügen und minderwertig zu sein», verletzen zentral das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        o_ga: "Es wird die biografische Bedürfnisverletzung beschrieben («verfestigte sich das Gefühl»), kein isolierter kognitiver Glaubenssatz auf Ebene O.",
        gb_bin: "Im Vordergrund steht hier Abwertung/Minderwertigkeit (Selbstwert), nicht Trennungsangst."
      },
      ranking: [
        {
          fieldId: "o_ga",
          pct: 55,
          pro: "«Nie zu genügen» liegt inhaltlich sehr nah an einer Grundannahme in K4.",
          con: "Die kausale Herleitung aus biografischer Abwertung («Durch die chronischen Abwertungen...») verortet die Aussage als verletztes Grundbedürfnis (K7 Selbstwert)."
        },
        {
          fieldId: "uf_fam",
          pct: 40,
          pro: "Der Hintergrund ist das abwertende Vergleichsverhalten des Vaters.",
          con: "Das Elternverhalten liegt bereits im Kontext; die Aussage benennt das verletzte innere Bedürfnis (Selbstwert)."
        }
      ]
    },
    {
      id: "kvt_gb_sw_03",
      fieldId: "gb_sw",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium) · In der Familie erhielt er Lob fast nur für mühelose Intelligenz.",
      statement: "Sobald im Studium erstmals Anstrengung und mittelmässige Noten auftraten, brach sein Erleben persönlicher Anerkennung und eigener Wertigkeit massiv ein.",
      hint: "Welches Grundbedürfnis gerät ins Wanken, wenn Anerkennung allein an müheloser Brillanz hing?",
      whyRight: "Der Einbruch von persönlicher Anerkennung und eigener Wertigkeit bei ersten Rückschlägen trifft zentral das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_kon: "Im Fokus steht ausdrücklich der Einbruch von Anerkennung und Wertigkeit (Selbstwert), nicht fehlende Struktur.",
        pf_psy: "Es geht um das frustrierte Grundbedürfnis nach Wertschätzung und Anerkennung (K7)."
      },
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 40,
          pro: "Ein fragiles Selbstbild ist zugleich eine psychologische Vulnerabilität.",
          con: "Der Satz fokussiert gezielt den Einbruch von Anerkennung und Wertigkeit – das Kernkriterium von K7 Selbstwert."
        },
        {
          fieldId: "gb_kon",
          pct: 30,
          pro: "Erstmals nicht mühelos zu bestehen nimmt auch etwas Sicherheit.",
          con: "Zentral verletzt ist das Erleben von Anerkennung und eigenem Wert (Selbstwert)."
        }
      ]
    },
    {
      id: "kvt_gb_sw_04",
      fieldId: "gb_sw",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung) · Ihre Mutter kritisierte jahrelang ihr Gewicht und ihre «schlechte Haltung».",
      statement: "Dadurch entstand bei Mira früh ein nagendes inneres Erleben, körperlich mangelhaft und nicht vorzeigbar zu sein.",
      hint: "Leite das betroffene Grundbedürfnis aus dem Erleben eigener Mangelhaftigkeit ab.",
      whyRight: "Das nagende Erleben, «mangelhaft und nicht vorzeigbar» zu sein, markiert klar eine Verletzung des Grundbedürfnisses nach Selbstwert (K7 Selbstwert).",
      traps: {
        o_ga: "Die Aussage beschreibt das früh entstandene Mangelhaftigkeits-Erleben infolge der Kritik (K7), keine wörtliche O-Grundannahme.",
        gb_aut: "Hier geht es nicht um fehlende Entscheidungsfreiheit (Autonomie), sondern um das Erleben von Mangelhaftigkeit (Selbstwert)."
      },
      ranking: [
        {
          fieldId: "o_ga",
          pct: 55,
          pro: "«Mangelhaft und nicht vorzeigbar» lässt sich leicht zu einer Grundannahme in O weiterdenken.",
          con: "Durch den biografischen Bezug («Dadurch entstand früh...») steht hier die zugrunde liegende Selbstwertverletzung (K7) im Mittelpunkt."
        },
        {
          fieldId: "pf_psy",
          pct: 40,
          pro: "Ein negatives Körperbild kann auch als psychologischer Personenfaktor auftauchen.",
          con: "Die direkte Ableitung aus der elterlichen Abwertung (Kontext) auf das Mangelhaftigkeitserleben zielt spezifisch auf K7 Selbstwert."
        }
      ]
    },
    {
      id: "kvt_gb_sw_05",
      fieldId: "gb_sw",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung) · Jahrzehntelang bezog sie ihre Hauptanerkennung aus ihrer Rolle als Teamleiterin.",
      statement: "Mit dem Wegfall fachlicher Rückmeldungen erlebt sie sich im Kern als «nutzlos und ausrangiert».",
      hint: "Welches Grundbedürfnis ist verletzt, wenn sich jemand «nutzlos und ausrangiert» fühlt?",
      whyRight: "Das Erleben, ohne Berufsrolle «nutzlos und ausrangiert» zu sein, trifft direkt das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        af_akut: "Die Pensionierung selbst ist das Ereignis (K8); die abgeleitete Verletzung des Wertgefühls («nutzlos») gehört in K7 Selbstwert.",
        o_ga: "Hier wird das aktuelle Bedürfnisdefizit nach dem Rollenverlust beschrieben (K7), keine generalisierte Lebensregel."
      },
      ranking: [
        {
          fieldId: "o_ga",
          pct: 50,
          pro: "«Nutzlos und ausrangiert» klingt an eine aktivierte Selbstwert-Grundannahme an.",
          con: "Die Aussage benennt das verletzte Erleben nach Wegfall von Anerkennung – typisch für die Analyse verletzter Grundbedürfnisse (K7 Selbstwert)."
        },
        {
          fieldId: "af_akut",
          pct: 35,
          pro: "Der Wegfall der Rolle hängt direkt mit der Pensionierung zusammen.",
          con: "Die Pensionierung liegt im Kontext; fokussiert wird das verletzte Werterleben (K7 Selbstwert)."
        }
      ]
    },
    {
      id: "kvt_gb_sw_06",
      fieldId: "gb_sw",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge) · Im Elternhaus wurden kleinste Versehen moralisch als «Charakterschwäche» gerügt.",
      statement: "Die wiederkehrende moralische Beschämung hinterliess ein tiefsitzendes Erleben eigener Unzulänglichkeit und mangelnder Güte.",
      hint: "Moralische Beschämung und Erleben eigener Unzulänglichkeit – welches Grundbedürfnis leidet zentral?",
      whyRight: "Chronische moralische Beschämung und das Erleben eigener Unzulänglichkeit verletzen tief das Grundbedürfnis nach Selbstwert (K7 Selbstwert).",
      traps: {
        gb_kon: "Unvorhersehbarkeit wäre Kontrolle; moralische Beschämung und Unzulänglichkeit treffen direkt den Selbstwert.",
        o_ga: "Es wird die biografische Verletzung des Selbstwertbedürfnisses abgeleitet (K7), kein aktueller Glaubenssatz formuliert."
      },
      ranking: [
        {
          fieldId: "o_ga",
          pct: 50,
          pro: "Tiefsitzende Unzulänglichkeit speist häufig eine Grundannahme über persönliche Fehlerhaftigkeit.",
          con: "Die Aussage fokussiert die biografische Auswirkung von Beschämung auf das Werterleben (K7 Selbstwert)."
        },
        {
          fieldId: "uf_fam",
          pct: 35,
          pro: "Die moralische Rüge stammt aus dem Elternhaus im Kontext.",
          con: "Hier wird bereits die innere Verletzung («Erleben eigener Unzulänglichkeit») statt des äusseren Elternverhaltens benannt."
        }
      ]
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – KONTROLLE / ORIENTIERUNG (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_kon_01",
      fieldId: "gb_kon",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche) · Die Stimmung seines Vaters schlug unberechenbar um und Regeln änderten sich täglich.",
      statement: "In dieser Willkür fehlten Marco verlässliche Vorhersagbarkeit, klare Regeln und das Gefühl, Situationen sicher einschätzen zu können.",
      hint: "Welches Grundbedürfnis ist bei fehlender Vorhersagbarkeit und mangelnder Orientierung verletzt?",
      whyRight: "Fehlende Vorhersagbarkeit, unklare Regeln und mangelnde Einschätzbarkeit verletzen klassisch das Grundbedürfnis nach Kontrolle und Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        gb_bin: "Die Schlüsselbegriffe «Vorhersagbarkeit», «klare Regeln» und «sicher einschätzen» verweisen eindeutig auf Kontrolle/Orientierung.",
        uf_fam: "Das Vaterverhalten steht im Kontext; die Aussage benennt das verletzte Grundbedürfnis (K7 Kontrolle/Orientierung)."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Die Willkür geht auf das familiäre Klima im Kontext zurück.",
          con: "Die Aussage fokussiert klar das unerfüllte psychische Grundbedürfnis (Vorhersagbarkeit und Orientierung = K7)."
        },
        {
          fieldId: "gb_bin",
          pct: 35,
          pro: "Unberechenbare Eltern belasten indirekt auch die Bindungssicherheit.",
          con: "Regeln, Vorhersagbarkeit und Einschätzbarkeit definieren exakt Kontrolle/Orientierung."
        }
      ]
    },
    {
      id: "kvt_gb_kon_02",
      fieldId: "gb_kon",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste) · Ihr Vater verstarb in ihrer Jugend plötzlich und ohne Vorwarnung an einer unerkannten Herzerkrankung.",
      statement: "Durch dieses schockierende Ereignis erlebte Céline die Welt erstmals als zutiefst unvorhersehbar und sich selbst als ohnmächtig ausgeliefert.",
      hint: "Ohnmacht und plötzliche Unvorhersehbarkeit – welches Grundbedürfnis?",
      whyRight: "Das Erleben von Unvorhersehbarkeit und ohnmächtigem Ausgeliefertsein verletzt zentral das Grundbedürfnis nach Kontrolle und Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        gb_bin: "Neben der Trauer betont die Aussage ausdrücklich Unvorhersehbarkeit und Ausgeliefertsein – das Kernmerkmal von Kontrolle/Orientierung.",
        af_akut: "Der Verlust liegt Jahre zurück (Jugend); im Fokus steht die grundlegende Verletzung von Orientierung und Kontrolle (K7)."
      },
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 50,
          pro: "Der plötzliche Tod eines Elternteils stellt immer auch einen schweren Bindungsverlust dar.",
          con: "Die Aussage hebt ausdrücklich «unvorhersehbar» und «ohnmächtig ausgeliefert» hervor – das Leitkriterium für Kontrolle/Orientierung (K7)."
        },
        {
          fieldId: "o_ga",
          pct: 40,
          pro: "Die Welt als unvorhersehbar zu erleben prägt spätere Grundannahmen.",
          con: "Hier wird die ursprüngliche biografische Bedürfniserschütterung beschrieben, noch kein aktueller Glaubenssatz."
        }
      ]
    },
    {
      id: "kvt_gb_kon_03",
      fieldId: "gb_kon",
      difficulty: "direkt",
      context: "Noemi (29 J., Angst vor Erbrechen) · Schwere Magen-Darm-Grippe im Urlaub mit stundenlangem Erbrechen.",
      statement: "Noemi erlebte sich dem plötzlichen Kontrollverlust über den eigenen Körper stundenlang völlig hilflos ausgeliefert.",
      hint: "Hilflosigkeit gegenüber plötzlichem körperlichem Kontrollverlust – welches Grundbedürfnis?",
      whyRight: "Massives Ausgeliefertsein und erlebter körperlicher Kontrollverlust verletzen unmittelbar das Grundbedürfnis nach Kontrolle/Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        pf_psy: "Die spätere erhöhte Angstsensitivität ist K5 psy; das akute Ausgeliefertsein und der Kontrollverlust betreffen K7 Kontrolle/Orientierung.",
        gb_aut: "Autonomie betrifft Selbstbestimmung gegenüber anderen; hier geht es um Steuerbarkeit und Vorhersagbarkeit (Kontrolle)."
      },
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 35,
          pro: "Das Erlebnis bahnte ihre langfristige Angstsensitivität mit an.",
          con: "Im Zentrum steht das subjektive Erleben von Hilflosigkeit und Kontrollverlust (K7 Kontrolle/Orientierung)."
        },
        {
          fieldId: "gb_aut",
          pct: 25,
          pro: "Hilflosigkeit fühlt sich auch nach mangelnder Eigenmacht an.",
          con: "Körperliche Steuerbarkeit und Vorhersagbarkeit gehören im Grawe-Modell zu Kontrolle/Orientierung, nicht zu Autonomie."
        }
      ]
    },
    {
      id: "kvt_gb_kon_04",
      fieldId: "gb_kon",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten) · Vor sieben Monaten traf ihn ein unerwarteter Herzinfarkt mitten im Alltag.",
      statement: "Da der Körper ohne jede Vorwarnung versagte, ging sein Vertrauen in die Berechenbarkeit und Steuerbarkeit körperlicher Signale verloren.",
      hint: "Wenn der eigene Körper «ohne Vorwarnung» versagt, welches Grundbedürfnis wird erschüttert?",
      whyRight: "Der Verlust der Berechenbarkeit und Steuerbarkeit körperlicher Signale verletzt das Grundbedürfnis nach Kontrolle und Orientierung (K7 Kontrolle/Orientierung).",
      traps: {
        af_akut: "Der Herzinfarkt selbst steht im Kontext (K8); die abgeleitete Erschütterung von Berechenbarkeit und Steuerbarkeit gehört in K7.",
        gb_sw: "Es geht nicht um Scham oder Wertlosigkeit, sondern um Vorhersehbarkeit und Steuerbarkeit (Kontrolle/Orientierung)."
      },
      ranking: [
        {
          fieldId: "af_akut",
          pct: 40,
          pro: "Das Versagen des Körpers knüpft zeitlich direkt an den Herzinfarkt an.",
          con: "Der Infarkt als Ereignis steht im Kontext; die Aussage leitet das erschütterte Bedürfnis nach Berechenbarkeit ab (K7 Kontrolle/Orientierung)."
        },
        {
          fieldId: "o_ga",
          pct: 40,
          pro: "Aus dem Vertrauensverlust entsteht leicht die Grundannahme «Mein Körper ist unzuverlässig».",
          con: "Hier wird das verletzte Grundbedürfnis nach Orientierung/Steuerbarkeit abgeleitet, noch kein Glaubenssatz."
        }
      ]
    },
    {
      id: "kvt_gb_kon_05",
      fieldId: "gb_kon",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung) · In ihrer Entwicklung fehlte Anleitung im Umgang mit intensiven Gefühlen.",
      statement: "Mira erlebt sich der eigenen inneren Anspannung gegenüber als weitgehend steuerungsunfähig und ohne verlässliche innere Orientierung.",
      hint: "Denke an Folie 15 des Prüfungsbeispiels («defizitäre Selbstregulation» unter Kontrolle/Orientierung!).",
      whyRight: "Genau wie auf Folie 15 des offiziellen Prüfungsbeispiels beeinträchtigt das Erleben mangelnder Steuerbarkeit eigener Affekte das Grundbedürfnis nach Kontrolle/Orientierung (K7).",
      traps: {
        pf_psy: "Zwar besteht auch ein Regulationsdefizit (K5), die Aussage betont hier aber gezielt das Erleben von Steuerungsunfähigkeit und fehlender Orientierung (K7).",
        gb_aut: "Es geht um innere Steuerbarkeit der Anspannung (Kontrolle), nicht um Abgrenzung von fremder Bevormundung."
      },
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 55,
          pro: "Defizitäre Emotionsregulation lässt sich auch als psychologischer Personenfaktor (K5) einordnen.",
          con: "Die Betonung auf «steuerungsunfähig» und «fehlende Orientierung» entspricht exakt der ZHAW-Zuordnung auf Folie 15 (K7 Kontrolle/Orientierung)."
        },
        {
          fieldId: "o_ga",
          pct: 35,
          pro: "Erlebte Steuerungsunfähigkeit liegt nah an der Grundannahme «Ich halte die Anspannung nicht aus».",
          con: "Es wird kein wörtlicher Glaubenssatz formuliert, sondern das frustrierte Kontroll-/Orientierungsbedürfnis."
        }
      ]
    },
    {
      id: "kvt_gb_kon_06",
      fieldId: "gb_kon",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping) · Ihre Eltern wechselten zwischen völligem Gewährenlassen und plötzlichen harten Verboten.",
      statement: "Durch die widersprüchlichen Reaktionen konnte Alina nie verlässlich einschätzen, welche Konsequenzen ihr Verhalten nach sich zieht.",
      hint: "Inkonsequentes Erziehungsverhalten – welches Grundbedürfnis wird dadurch laut Prüfungsbeispiel verletzt?",
      whyRight: "Wie auf Folie 15 des Prüfungsbeispiels verletzt inkonsequente Erziehung ohne verlässliche Einschätzbarkeit von Konsequenzen das Grundbedürfnis nach Kontrolle/Orientierung (K7).",
      traps: {
        uf_fam: "Das inkonsequente Elternverhalten steht im Kontext; die Aussage benennt die innere Folge («nie verlässlich einschätzen» = K7 Kontrolle/Orientierung).",
        gb_aut: "Wechselnde, unklare Regeln zerstören primär Vorhersagbarkeit und Orientierung (Kontrolle), nicht Autonomie."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 50,
          pro: "Die inkonsequente Erziehung ist der familiäre Auslöser im Hintergrund.",
          con: "Das Elternverhalten wurde bereits im Fallkontext genannt; die Aussage fokussiert Alinas fehlende Einschätzbarkeit (K7 Kontrolle/Orientierung)."
        },
        {
          fieldId: "gb_aut",
          pct: 30,
          pro: "Plötzliche harte Verbote schränken kurzfristig auch Freiheiten ein.",
          con: "Kernproblem ist die Widersprüchlichkeit («nie verlässlich einschätzen»), also mangelnde Orientierung/Kontrolle."
        }
      ]
    },

    // =========================================================================
    // K7 · GRUNDBEDÜRFNISSE – AUTONOMIE (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_gb_aut_01",
      fieldId: "gb_aut",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung) · Ihre überbehütende Mutter nahm ihr fast alle Entscheidungen und Alltagsprobleme sofort ab.",
      statement: "Dadurch fehlte Lea in ihrer Entwicklung der Raum, eigenständige Selbstwirksamkeit und persönliche Unabhängigkeit zu erleben.",
      hint: "Überbehütung blockiert eigenständiges Handeln – welches Grundbedürfnis wird verletzt?",
      whyRight: "Fehlender Raum für eigenständige Selbstwirksamkeit und Unabhängigkeit benennt direkt die Verletzung des Grundbedürfnisses nach Autonomie (K7 Autonomie).",
      traps: {
        uf_fam: "Die Überbehütung der Mutter steht im Kontext; die Aussage leitet die Verletzung von Eigenständigkeit und Unabhängigkeit ab (K7 Autonomie).",
        gb_kon: "Hier mangelte es nicht an Struktur oder Schutz, sondern an Raum für eigene Entscheidungen (Autonomie)."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Der Hintergrund ist das überbehütende Erziehungsverhalten der Mutter im Kontext.",
          con: "Die Aussage selbst fokussiert das verletzte innere Erleben («eigenständige Selbstwirksamkeit und Unabhängigkeit» = K7 Autonomie)."
        },
        {
          fieldId: "gb_sw",
          pct: 35,
          pro: "Fehlende Selbstwirksamkeitserfahrungen können sekundär auch das Selbstvertrauen schwächen.",
          con: "Unabhängigkeit und eigener Entscheidungsraum bilden das Kernkriterium von Autonomie (K7)."
        }
      ]
    },
    {
      id: "kvt_gb_aut_02",
      fieldId: "gb_aut",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein) · Ab dem 10. Lebensjahr übernahm sie Haushalt und Betreuung der jüngeren Geschwister.",
      statement: "In dieser frühen Pflichtrolle blieb für Frau B. kaum Raum für eigene Wünsche, freie Zeit oder selbstbestimmte Entwicklungsschritte.",
      hint: "Fehlender Raum für eigene Wünsche und Selbstbestimmung – welches Grundbedürfnis?",
      whyRight: "Das dauerhafte Zurückstellen eigener Wünsche und fehlende Selbstbestimmung verletzen zentral das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        uf_fam: "Die Parentifizierung steht im Kontext; die Aussage benennt konkret das fehlende Erleben von Selbstbestimmung (K7 Autonomie).",
        gb_bin: "Im Fokus steht ausdrücklich fehlende Selbstbestimmung (Autonomie), nicht Beziehungsabbruch."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Die frühe Pflichtrolle entstand im familiären Kontext.",
          con: "Hier wird gezielt abgeleitet, welches psychische Grundbedürfnis dabei zu kurz kam (eigene Wünsche und Selbstbestimmung = K7 Autonomie)."
        },
        {
          fieldId: "gb_sw",
          pct: 25,
          pro: "Das Zurückstellen eigener Bedürfnisse kann langfristig das Selbstwertgefühl belasten.",
          con: "Leistung wurde oft sogar anerkannt – verletzt wurde spezifisch die Selbstbestimmung (Autonomie)."
        }
      ]
    },
    {
      id: "kvt_gb_aut_03",
      fieldId: "gb_aut",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium) · Seine Eltern gaben Bildungsweg und Freizeitaktivitäten strikt vor.",
      statement: "Eigene Vorlieben und Neigungen ausserhalb der vorgegebenen Fächer wurden übergangen, sodass Timon kaum selbstbestimmt über seinen Weg mitentscheiden konnte.",
      hint: "Wenn Lebensweg und Neigungen fremdbestimmt werden, welches Grundbedürfnis leidet?",
      whyRight: "Fremdbestimmung und das Übergehen eigener Vorlieben ohne Mitentscheidung verletzen klar das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        gb_kon: "Die Eltern geben sogar sehr viel Struktur vor – verletzt wird daher nicht Orientierung, sondern Autonomie.",
        uf_fam: "Das elterliche Vorgeben steht im Kontext; die Aussage fokussiert die blockierte Selbstbestimmung (K7 Autonomie)."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 50,
          pro: "Elterliche Vorgaben zu Bildungsweg und Hobbys sind familiäre Rahmenbedingungen.",
          con: "Der Schwerpunkt liegt auf dem Effekt für Timons Bedürfnis («kaum selbstbestimmt mitentscheiden» = K7 Autonomie)."
        },
        {
          fieldId: "gb_sw",
          pct: 30,
          pro: "Das Übergehen eigener Interessen kann auch als fehlende Wertschätzung erlebt werden.",
          con: "Fremdbestimmung vs. Mitentscheidung ist der klassische Kern von Autonomie (K7)."
        }
      ]
    },
    {
      id: "kvt_gb_aut_04",
      fieldId: "gb_aut",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag) · Aus Angst vor Ablehnung stimmt sie im Kontakt fast immer anderen zu.",
      statement: "Durch die chronische Unterwerfung unter fremde Meinungen bleiben Nadias eigene Standpunkte und Abgrenzungswünsche dauerhaft unterdrückt.",
      hint: "Vergleiche mit Folie 15 des Prüfungsbeispiels («Unterwerfung aufgrund Angst, Beziehungen zu verlieren»).",
      whyRight: "Genau wie auf Folie 15 des Prüfungsbeispiels führt chronische Unterwerfung zu einer anhaltenden Frustration des Grundbedürfnisses nach Autonomie (K7 Autonomie).",
      traps: {
        o_bs: "Unterwerfung als aktives Schutzmuster wäre K4 (O-Bewältigungsstrategie); hier steht das dauerhafte Unterdrücktbleiben eigener Standpunkte im Zentrum (K7 Autonomie).",
        gb_bin: "Bindungsangst motiviert zwar die Anpassung, das dadurch frustrierte Bedürfnis (eigene Standpunkte) ist aber Autonomie."
      },
      ranking: [
        {
          fieldId: "o_bs",
          pct: 65,
          pro: "Chronische Unterwerfung lässt sich im Fallkonzept durchaus auch als Freeze-/Fawn-Bewältigungsstrategie (O) diskutieren.",
          con: "Die Aussage betont ausdrücklich die Folge «eigene Standpunkte bleiben dauerhaft unterdrückt» – exakt wie auf Folie 15 unter K7 Autonomie."
        },
        {
          fieldId: "gb_bin",
          pct: 40,
          pro: "Die Angst vor Ablehnung im Kontext verweist auf ein verletzliches Bindungsbedürfnis.",
          con: "Das hier konkret frustrierte Grundbedürfnis (eigene Meinung/Abgrenzung) ist Autonomie."
        }
      ]
    },
    {
      id: "kvt_gb_aut_05",
      fieldId: "gb_aut",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge) · Im strengen Elternhaus war jeder Widerspruch verboten und Abweichungen wurden sofort unterbunden.",
      statement: "Dadurch erlebte Herr M. in seiner Entwicklung kaum Spielraum für eigenständige Urteile, freies Ausprobieren oder abweichende Entscheidungen.",
      hint: "Fehlender Spielraum für eigene Urteile und Ausprobieren – Kontrolle oder Autonomie?",
      whyRight: "Das Fehlen von Spielraum für eigene Urteile, Ausprobieren und eigene Entscheidungen verletzt zentral das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        gb_kon: "Die Regeln waren starr und eindeutig; verletzt wurde daher nicht Orientierung, sondern der eigene Handlungsspielraum (Autonomie).",
        uf_fam: "Das elterliche Verbot steht im Kontext; die Aussage benennt das verletzte Bedürfnis nach eigenem Spielraum (K7 Autonomie)."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 50,
          pro: "Das strenge Elternhaus im Kontext ist die Ursache dieser Einschränkung.",
          con: "Die Aussage leitet gezielt das fehlende Erleben von Spielraum und eigenen Entscheidungen ab (K7 Autonomie)."
        },
        {
          fieldId: "gb_kon",
          pct: 30,
          pro: "Strenge Fremdkontrolle enthält das Wort «Kontrolle».",
          con: "Zu viel Fremdkontrolle verletzt nicht Orientierung/Struktur, sondern das Bedürfnis nach Selbstbestimmung (Autonomie)."
        }
      ]
    },
    {
      id: "kvt_gb_aut_06",
      fieldId: "gb_aut",
      difficulty: "ableiten",
      context: "Sandro (31 J., Flug- und Höhenangst) · In seiner Kindheit wurde er bei jedem kleineren Risiko sofort zurückgepfiffen («Das schaffst du nicht allein!»).",
      statement: "Durch das ständige Zurückpfeifen blieb ihm kaum Raum, Risiken eigenständig zu erproben und sich als selbstständig handlungsfähig zu erleben.",
      hint: "Welches Grundbedürfnis wird blockiert, wenn eigene Bewältigungsversuche systematisch unterbunden werden?",
      whyRight: "Fehlender Raum für eigenständiges Erproben und das blockierte Erleben von Selbstständigkeit verletzen zentral das Grundbedürfnis nach Autonomie (K7 Autonomie).",
      traps: {
        uf_fam: "Das elterliche Zurückpfeifen («Das schaffst du nicht allein!») steht im Fallkontext; die Aussage leitet die innere Autonomie-Verletzung ab (K7).",
        o_ga: "Aus dieser Erfahrung kann später eine Grundannahme entstehen («Ich schaffe nichts allein»), die Aussage beschreibt aber die biografische Bedürfnisblockade (K7).",
        gb_sw: "Auch Kompetenzerleben schwingt mit, doch der Fokus auf eigenständiges Erproben und Selbstständigkeit trifft primär Autonomie."
      },
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 60,
          pro: "Das elterliche Zurückpfeifen im Kontext ist ein klassischer familiärer Erziehungsfaktor und in der Prüfung oft direkt daneben zu nennen.",
          con: "Die Aussage selbst fokussiert nicht das Elternverhalten, sondern Sandros blockierten Spielraum für Selbstständigkeit – also das verletzte Bedürfnis (K7 Autonomie)."
        },
        {
          fieldId: "o_ga",
          pct: 45,
          pro: "Wenn ein Kind sich nicht als handlungsfähig erlebt, wächst daraus oft eine Grundannahme («Ich schaffe Herausforderungen nicht allein»).",
          con: "Hier wird noch kein überdauernder kognitiver Glaubenssatz auf Ebene O formuliert, sondern der entwicklungsgeschichtliche Entzug von Eigenständigkeit (K7)."
        },
        {
          fieldId: "gb_sw",
          pct: 40,
          pro: "Sich wenig zuzutrauen berührt neben Selbstständigkeit auch das Kompetenz- und Werterleben.",
          con: "Leitmotiv ist hier nicht Abwertung oder Beschämung, sondern mangelnder Raum zum eigenständigen Erproben (Autonomie)."
        }
      ]
    },

    // =========================================================================
    // K8 · AUSLÖSENDER FAKTOR – AKUTER STRESSOR / LEBENSEREIGNIS (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_af_01",
      fieldId: "af_akut",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung) · Bisher psychisch stabil bei hoher Identifikation mit dem Beruf.",
      statement: "Vor vier Monaten wurde Frau S. nach 35 Dienstjahren pensioniert; unmittelbar danach brach ihre Tagesstruktur weg und der depressive Rückzug setzte erstmals voll ein.",
      hint: "Welches zeitnahe kritische Lebensereignis markiert den Beginn der aktuellen Episode?",
      whyRight: "Die Pensionierung vor vier Monaten als zeitnahes kritisches Lebensereignis, das die aktuelle Symptomatik auslöste, gehört direkt zu K8 «Akuter Stressor / Ereignis».",
      traps: {
        af_chron: "Hier handelt es sich nicht um eine langjährige Chronifizierung bestehender Symptome, sondern um ein konkretes zeitnahes Lebensereignis (Pensionierung).",
        s_ext: "S-external beschreibt wiederkehrende Alltagstrigger in einzelnen Szenen; die Pensionierung ist der makroanalytische Störungsauslöser (K8)."
      },
      ranking: [
        {
          fieldId: "af_chron",
          pct: 30,
          pro: "Liegt ebenfalls in Kachel 8 (Auslösender Faktor).",
          con: "Die Symptomatik setzte erstmals nach einem klar datierten Lebensereignis (Pensionierung) ein – keine schleichende Chronifizierung."
        },
        {
          fieldId: "uf_soz",
          pct: 25,
          pro: "Der Beruf gehört zum sozialen Lebensumfeld.",
          con: "K6 umfasst frühere, prädisponierende Entstehungsbedingungen; das akute Übergangsereignis vor vier Monaten ist K8 akut."
        }
      ]
    },
    {
      id: "kvt_af_02",
      fieldId: "af_akut",
      difficulty: "direkt",
      context: "Herr R. (58 J., Herzangst & Schonverhalten) · Bei familiärer Hypertonie bislang unauffällig und körperlich aktiv.",
      statement: "Vor sieben Monaten erlitt Herr R. einen unerwarteten, glimpflich verlaufenen Herzinfarkt, seit dem er trotz kardiologischer Freigabe jede Belastung fürchtet.",
      hint: "Warum gehört der Herzinfarkt vor sieben Monaten in K8 (akuter Stressor) und nicht in K5 bio?",
      whyRight: "Der unerwartete Herzinfarkt vor sieben Monaten ist das akute Schlüsselereignis, mit dem die aktuelle Herzangst begann (K8 akuter Stressor / Ereignis).",
      traps: {
        pf_bio: "Angeborene Gefässschwäche oder familiäre Hypertonie gehören in K5 bio; der akute Infarkt als unmittelbarer Startpunkt der aktuellen Störung ist K8 akut.",
        s_ext: "Das Treppensteigen im Alltag wäre S-external; der Infarkt vor sieben Monaten ist der übergeordnete Störungsauslöser."
      },
      ranking: [
        {
          fieldId: "pf_bio",
          pct: 45,
          pro: "Ein Herzinfarkt ist ein reales medizinisch-somatisches Ereignis.",
          con: "Im Vulnerabilitäts-Stress-Modell markiert der akute Infarkt vor sieben Monaten den konkreten Störungsbeginn («seit dem er ... fürchtet» = K8 akut)."
        },
        {
          fieldId: "gb_kon",
          pct: 30,
          pro: "Der unerwartete Infarkt erschüttert sekundär auch das Kontrollbedürfnis.",
          con: "Hier wird das faktische Auslöseereignis benannt, noch nicht die innere Bedürfnisverletzung."
        }
      ]
    },
    {
      id: "kvt_af_03",
      fieldId: "af_akut",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag) · Bislang konnte sie im Team weitgehend schriftlich arbeiten.",
      statement: "Vor drei Monaten wurde Nadia zur stellvertretenden Projektleiterin befördert und muss seither wöchentlich vor der Geschäftsleitung präsentieren.",
      hint: "Auch ein äusserlich «positives» Lebensereignis kann eine Krise auslösen – wohin gehört der Rollenwechsel?",
      whyRight: "Ein zeitnaher Rollenwechsel mit stark erhöhten sozialen Anforderungen (Beförderung vor drei Monaten) ist ein klassischer aktueller Stressor / Auslöser (K8 akut).",
      traps: {
        s_ext: "Eine einzelne Teamsitzung ist S-external; der berufliche Rollenwechsel vor drei Monaten ist der übergeordnete Auslöser der Dekompensation (K8 akut).",
        res_s: "Die Beförderung wirkt hier primär als akuter Schwellenübertritt und Überforderungsauslöser (K8 akut)."
      },
      ranking: [
        {
          fieldId: "s_ext",
          pct: 45,
          pro: "Wöchentliche Präsentationen vor der Geschäftsleitung sind zugleich konkrete Auslösesituationen.",
          con: "Die Zeitmarkierung «Vor drei Monaten befördert ... seither» kennzeichnet den übergeordneten Rollenwechsel als Auslöser der Episode (K8 akut)."
        },
        {
          fieldId: "af_chron",
          pct: 30,
          pro: "Ihre soziale Unsicherheit bestand latent schon länger.",
          con: "Ausgelöst wurde die akute Verschlechterung durch ein konkret datiertes äusseres Ereignis (Beförderung = K8 akut)."
        }
      ]
    },
    {
      id: "kvt_af_04",
      fieldId: "af_akut",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung) · Trotz ängstlichem Temperament besuchte sie die Primar- und frühe Oberstufe regelmässig.",
      statement: "Mit dem Übertritt ins neue Schulhaus nach den Sommerferien, bei dem ihre einzige enge Freundin in eine andere Klasse kam, begannen die morgendlichen Schulabsenzen.",
      hint: "Welcher aktuelle Übergang liess die latente Verletzlichkeit manifest werden?",
      whyRight: "Der zeitnahe Schulhauswechsel samt Trennung von der wichtigsten Bezugsperson in der Klasse ist der akute Auslöser der Symptomatik (K8 akut).",
      traps: {
        uf_soz: "Langfristige Ausgrenzung über Jahre wäre K6; der konkrete aktuelle Übergang unmittelbar vor Symptombeginn gehört in K8 akut.",
        s_ext: "Der Wecker am Montagmorgen ist S-external; der Schulwechsel als Startpunkt der Gesamtproblematik ist K8 akut."
      },
      ranking: [
        {
          fieldId: "uf_soz",
          pct: 40,
          pro: "Schulwechsel und Klassenzuteilung betreffen das schulische Umfeld.",
          con: "Es handelt sich um das unmittelbare Übergangsereignis, mit dem die Absenzen erstmals begannen (K8 akut)."
        },
        {
          fieldId: "gb_bin",
          pct: 35,
          pro: "Die Trennung von der einzigen engen Freundin berührt auch Bindung.",
          con: "Beschrieben wird das konkrete auslösende Lebensereignis (K8 akut), nicht die tiefere Bindungsanalyse."
        }
      ]
    },
    {
      id: "kvt_af_06",
      fieldId: "af_akut",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein) · Jahrelanges Pflichtbewusstsein war bislang knapp kompensierbar.",
      statement: "Als vor zwei Monaten zusätzlich zum Personalmangel im Büro ihr Vater plötzlich pflegebedürftig wurde, kippte die Belastung schlagartig in Erschöpfung mit Krankschreibung.",
      hint: "Wohin gehört der akute «Tropfen, der das Fass zum Überlaufen brachte»?",
      whyRight: "Die doppelte akute Mehrbelastung vor zwei Monaten (Personalmangel + plötzliche Pflegebedürftigkeit des Vaters) fungierte als akuter Schwellenauslöser (K8 akut).",
      traps: {
        af_chron: "Zwar bestand eine Grundüberlastung, den akuten Kipp-Punkt löste jedoch ein klar datiertes Doppelereignis vor zwei Monaten aus (K8 akut).",
        uf_fam: "Die frühe Parentifizierung als Kind gehört in K6; die plötzliche Pflegebedürftigkeit vor zwei Monaten ist K8 akut."
      },
      ranking: [
        {
          fieldId: "af_chron",
          pct: 60,
          pro: "Die langjährige Grundüberlastung spielte als Hintergrund deutlich mit in die Dekompensation hinein.",
          con: "Der entscheidende Umschlagpunkt («vor zwei Monaten plötzlich pflegebedürftig ... schlagartig») ist ein akuter äusserer Stressor (K8 akut)."
        },
        {
          fieldId: "uf_fam",
          pct: 25,
          pro: "Die Pflegebedürftigkeit betrifft den Vater als Familienmitglied.",
          con: "K6 erfasst biografische Entstehungsbedingungen; das Ereignis vor zwei Monaten ist der aktuelle Stressor (K8 akut)."
        }
      ]
    },
    {
      id: "kvt_af_07",
      fieldId: "af_akut",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle) · Leichte Eifersucht schwelte schon länger, blieb aber bislang im Rahmen.",
      statement: "Seit seine Partnerin vor sechs Wochen eine neue Stelle mit häufigen mehrtägigen Geschäftsreisen antrat, spitzte sich Fabians Kontrollverhalten schlagartig zu.",
      hint: "Was hat ein latent vorhandenes Muster aktuell akut eskalieren lassen?",
      whyRight: "Der zeitnahe Stellenwechsel der Partnerin mit häufigen Geschäftsreisen vor sechs Wochen fungierte als akuter äusserer Auslöser (K8 akut).",
      traps: {
        af_chron: "Trotz latenter Eifersucht ist der konkrete Startpunkt der Zuspitzung ein klares äusseres Ereignis vor sechs Wochen (K8 akut).",
        s_ext: "Ein einzelnes entsperrtes Handy auf dem Tisch ist S-external; die veränderte Berufssituation seit sechs Wochen ist K8 akut."
      },
      ranking: [
        {
          fieldId: "af_chron",
          pct: 50,
          pro: "Die Eifersucht war bereits latent vorhanden und verstärkte sich nun.",
          con: "Benannt wird ein präzise datiertes äusseres Ereignis vor sechs Wochen (Stellenwechsel mit Geschäftsreisen = K8 akut)."
        },
        {
          fieldId: "s_ext",
          pct: 35,
          pro: "Abwesenheiten der Partnerin wirken im Alltag auch als äussere Auslöser.",
          con: "Die neue Stelle seit sechs Wochen ist die übergeordnete makroanalytische Veränderung (K8 akut), nicht eine einzelne Szene."
        }
      ]
    },

    // =========================================================================
    // K8 · AUSLÖSENDER FAKTOR – CHRONIFIZIERUNG / ESKALATION (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_af_05",
      fieldId: "af_chron",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum) · Bisher meldete er sich trotz jahrelangem Feierabendkonsum nicht an.",
      statement: "Die seit Jahren bestehende Trinkgewohnheit eskalierte über Monate hinweg stetig, bis nach zwei Vorfällen eine betriebliche Alkoholkontrolle und Kündigung drohten.",
      hint: "Vergleiche mit Folie 16 des Prüfungsbeispiels: Was gilt bei länger bestehenden Störungen als Auslöser der Krise/Anmeldung?",
      whyRight: "Wie auf Folie 16 (Chronifizierung + äussere Zuspitzung) markiert die schleichende Eskalation der Trinkgewohnheit bis zur akuten Kündigungsandrohung eine Chronifizierungs-/Eskalationsschwelle (K8 Chronifizierung).",
      traps: {
        af_akut: "Es gab kein einmaliges plötzliches Lebensereignis als Startpunkt, sondern eine über Monate eskalierende Chronifizierung eines langjährigen Musters (K8 Chronifizierung).",
        c_le_n: "Wenn die Eskalation gezielt erklärt, warum das Muster jetzt in Behandlung/Krise mündet, gehört sie analog Folie 16 in K8."
      },
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 60,
          pro: "Drohende betriebliche Konsequenzen lassen sich auch als langfristige externe negative Folge (C) lesen.",
          con: "Im Prüfungsbeispiel (Folie 16) steht genau diese Eskalation mit äusserer Androhung als Auslöser der aktuellen Krise/Anmeldung in K8 (Chronifizierung/Eskalation)."
        },
        {
          fieldId: "af_akut",
          pct: 50,
          pro: "Die Androhung der Kündigung stellt eine akute Zuspitzung dar.",
          con: "Der Satz betont den schleichenden Verlauf («seit Jahren bestehende ... eskalierte über Monate»), also klar Chronifizierung/Eskalation."
        }
      ]
    },
    {
      id: "kvt_af_08",
      fieldId: "af_chron",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium) · Schon in den ersten Semestern schob er Aufgaben knapp vor Fristende auf.",
      statement: "Durch den Wegfall letzter äusserer Strukturen bei der freien Bachelorarbeit und dem Auszug seines Mitbewohners eskalierte das langjährige Aufschieben bis zur völligen Blockade.",
      hint: "Welche Form des K8-Auslösers zeigt sich, wenn letzte Schutzstrukturen wegfallen und ein altes Muster kippt?",
      whyRight: "Das schrittweise Wegfallen kompensierender Strukturen mit Eskalation eines vorbestehenden Musters bis zur Blockade entspricht K8 «Chronifizierung / Eskalation».",
      traps: {
        af_akut: "Zwar fällt der Auszug zeitlich mit rein, im Fokus steht aber die Eskalation eines vorbestehenden Musters durch Wegfall letzter Kompensationsstrukturen (K8 Chronifizierung).",
        pf_psy: "Jonas' generelle Organisationsschwäche ist K5 psy; das akute Kippen in die Blockade gehört in K8."
      },
      ranking: [
        {
          fieldId: "af_akut",
          pct: 60,
          pro: "Der Auszug des Mitbewohners und der Start der Bachelorarbeit sind auch als konkrete Übergangsereignisse argumentierbar.",
          con: "Der Schwerpunkt liegt auf dem Umschlag eines bereits langjährigen Aufschiebemusters bis zur völligen Blockade (K8 Chronifizierung/Eskalation)."
        },
        {
          fieldId: "pf_psy",
          pct: 35,
          pro: "Schwache Selbstorganisation bildet die zugrunde liegende Vulnerabilität.",
          con: "Beschrieben wird der aktuelle Wendepunkt in die Dekompensation (K8), nicht nur die Vorgeschichte."
        }
      ]
    },
    {
      id: "kvt_af_chron_03",
      fieldId: "af_chron",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge) · Seit über zehn Jahren kontrollierte er abends kurz den Herd.",
      statement: "In den letzten acht Monaten weiteten sich die Kontrollrituale schleichend auf über zwei Stunden täglich aus, sodass Herr M. morgens kaum noch rechtzeitig zur Arbeit gelangt.",
      hint: "Vergleiche mit Folie 16: Zunahme von Schweregrad und Chronifizierung als Anmeldeauslöser.",
      whyRight: "Die schleichende Ausweitung und Chronifizierung der Rituale bis zur Alltags- und Arbeitsbeeinträchtigung ist der klassische Fall von K8 «Chronifizierung / Eskalation».",
      traps: {
        c_li_n: "Zwar ist Zeitverlust auch eine langfristige Folge, hier markiert die schleichende Ausweitung auf zwei Stunden täglich den aktuellen Krisen- und Anmeldeauslöser (K8).",
        af_akut: "Es gibt kein einmaliges äusseres Ereignis, sondern eine kontinuierliche Schweregradzunahme."
      },
      ranking: [
        {
          fieldId: "c_li_n",
          pct: 60,
          pro: "Die Zunahme der Zwangsdauer lässt sich im SORKC auch als langfristige interne negative Folge betrachten.",
          con: "Analog zu Folie 16 («Chronifizierung ...») erklärt diese Eskalationsschwelle in der Makroanalyse, warum die Behandlung gerade jetzt ausgelöst wird (K8 Chronifizierung)."
        },
        {
          fieldId: "r_mot",
          pct: 25,
          pro: "Kontrollrituale sind ein beobachtbares motorisches Verhalten.",
          con: "Beschrieben wird keine Einzelszene, sondern der achtmonatige Eskalationsverlauf."
        }
      ]
    },
    {
      id: "kvt_af_chron_04",
      fieldId: "af_chron",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen) · Vereinzelte schlechte Nächte kannte sie schon seit Jahren.",
      statement: "Durch die über Monate anhaltende Chronifizierung des Schlafdefizits kam es zuletzt zu wiederkehrenden Erschöpfungszusammenbrüchen und einer drohenden Krankschreibung.",
      hint: "Wohin gehört die Chronifizierung einer Symptomatik bis zur akuten Dekompensation?",
      whyRight: "Die über Monate fortgeschrittene Chronifizierung mit wiederholten Erschöpfungszusammenbrüchen entspricht exakt K8 «Chronifizierung / Eskalation».",
      traps: {
        c_li_n: "Erschöpfung ist auch langfristige Folge; im Rahmen der aktuellen Krisenentstehung und Anmeldeschwelle bildet die Chronifizierung jedoch K8.",
        af_akut: "Kein isoliertes Einzelereignis, sondern die kumulative Chronifizierungsschwelle löste den Zusammenbruch aus."
      },
      ranking: [
        {
          fieldId: "c_li_n",
          pct: 55,
          pro: "Chronische Erschöpfung lässt sich ebenfalls als langfristige interne negative Konsequenz von Schlafstörungen einordnen.",
          con: "Die Aussage hebt ausdrücklich die «Chronifizierung ... bis zu Erschöpfungszusammenbrüchen» als akuten Wendepunkt hervor (K8 Chronifizierung)."
        },
        {
          fieldId: "pf_bio",
          pct: 20,
          pro: "Körperliche Erschöpfung hat somatische Auswirkungen.",
          con: "Es handelt sich nicht um eine angeborene Disposition, sondern um die aktuelle Eskalationsschwelle."
        }
      ]
    },
    {
      id: "kvt_af_chron_05",
      fieldId: "af_chron",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung) · Seit der Oberstufe riss sie in Stressphasen gelegentlich einzelne Haare aus.",
      statement: "Seit einem halben Jahr nahmen Häufigkeit und Ausmass des Ausreissens trotz eigener Stoppversuche stetig zu, bis erstmals grössere kahle Stellen sichtbar wurden und sie Hilfe suchte.",
      hint: "Kein einmaliges Ereignis, sondern eine stetige Schweregradzunahme bis zur Leidensgrenze – welches K8-Feld?",
      whyRight: "Die stetige Zunahme von Häufigkeit und Schweregrad bis zum Überschreiten der persönlichen Leidens- und Sichtbarkeitsschwelle ist K8 «Chronifizierung / Eskalation».",
      traps: {
        c_li_n: "Kahle Stellen allein wären C lang intern –; im Gesamtsatz erklärt die zunehmende Eskalation über ein halbes Jahr, was die aktuelle Behandlungsanmeldung auslöste (K8).",
        af_akut: "Es trat kein plötzlicher äusserer Stressor auf, sondern eine innere Verfestigung und Zuspitzung."
      },
      ranking: [
        {
          fieldId: "c_li_n",
          pct: 60,
          pro: "Kahle Stellen und Zunahme des Schweregrads treten im Prüfungsbeispiel (Folie 11) auch unter C lang intern – auf.",
          con: "Da hier explizit die stetige Eskalation bis zum Hilfesuchen als Krisenauslöser fokussiert wird, greift analog Folie 16 K8 Chronifizierung."
        },
        {
          fieldId: "af_akut",
          pct: 30,
          pro: "Das erstmalige Sichtbarwerden kahler Stellen wirkt wie ein akuter Schockmoment.",
          con: "Entscheidend ist der halbjährige schleichende Zuspitzungsprozess (Chronifizierung/Eskalation)."
        }
      ]
    },
    {
      id: "kvt_af_chron_06",
      fieldId: "af_chron",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping) · Impulsive Einkäufe begleiten sie schon seit Beginn des Berufslebens.",
      statement: "Nach drei gescheiterten eigenen Sparversuchen und immer kürzeren Abständen zwischen den Kaufepisoden erreichten ihre Rückstände ein Ausmass, das sie allein nicht mehr bewältigen konnte.",
      hint: "Wiederholte erfolglose Bewältigungsversuche und immer kürzere Abstände – welches K8-Feld?",
      whyRight: "Immer kürzere Episodenabstände, gescheiterte Eigenversuche und das Überschreiten der Bewältigungsgrenze beschreiben klassisch K8 «Chronifizierung / Eskalation».",
      traps: {
        c_le_n: "Offene Schulden allein sind C lang extern –; die Gesamtdynamik aus verkürzten Abständen und Überschreiten der Belastungsgrenze bildet den aktuellen Krisenauslöser (K8 Chronifizierung).",
        af_akut: "Es handelt sich nicht um ein einzelnes unerwartetes Lebensereignis, sondern um die Zuspitzung eines chronifizierten Verlaufs."
      },
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 55,
          pro: "Wachsende finanzielle Rückstände sind zugleich eine langfristige externe negative Folge.",
          con: "Die Aussage beschreibt den Eskalationsverlauf (verkürzte Abstände, gescheiterte Eigenversuche bis zur Überforderungsgrenze = K8 Chronifizierung)."
        },
        {
          fieldId: "af_akut",
          pct: 30,
          pro: "Das Erreichen der Zahlungsgrenze markiert einen akuten Moment.",
          con: "Ursächlich ist die fortschreitende Chronifizierung über zahlreiche Episoden hinweg."
        }
      ]
    }
  ];
})();
