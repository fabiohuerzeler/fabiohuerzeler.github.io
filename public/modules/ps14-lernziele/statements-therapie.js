/**
 * PS1-4 KVTdle Lernziele – Block III: Therapieplanung & Beziehungsgestaltung (Kacheln 9–10)
 * 48 Aussagen (res_p:6, res_s:6, w1:8, w2:8, w3:8, bez_m:6, bez_r:6)
 * Null Ueberlappung mit den 6 Faellen im Fall-Nachweis-Labor.
 */
(function () {
  "use strict";

  window.PS14_LZ_STATEMENTS_THERAPIE = [
    // =========================================================================
    // K9 · PERSONALE RESSOURCEN (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_res_p_01",
      fieldId: "res_p",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Jonas verfügt über eine rasche Auffassungsgabe, spielt seit zehn Jahren begeistert Gitarre in einer Band und bringt eine gute sprachliche Ausdrucksfähigkeit mit.",
      hint: "Wohin gehören individuelle Stärken, Talente und Interessen einer Person?",
      whyRight: "Kognitive Stärke (Auffassungsgabe), musikalische Interessen und Ausdrucksfähigkeit sind klassische personale Ressourcen (K9 personale Ressourcen).",
      traps: {
        res_s: "Zwar spielt er in einer Band, hier stehen aber seine eigenen Fähigkeiten und Interessen (Auffassungsgabe, Gitarre, Sprache) im Vordergrund (personal).",
        pf_psy: "K5 erfasst Belastungs- und Risikofaktoren; Stärken und Interessen gehören in die Therapieplanung unter personale Ressourcen (K9)."
      }
    },
    {
      id: "kvt_res_p_02",
      fieldId: "res_p",
      difficulty: "direkt",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Herr R. beschreibt sich als ausdauernd und zielstrebig, hat Freude am Gärtnern und zeigt im Erstgespräch eine hohe Neugier auf medizinisch-psychologische Zusammenhänge.",
      hint: "Welche Ressourcen liegen direkt in der Person selbst?",
      whyRight: "Ausdauer, Freude an einem Hobby (Gärtnern) und Reflexions-/Lernbereitschaft sind wertvolle personale Ressourcen (K9 personale Ressourcen).",
      traps: {
        res_s: "Es wird keine andere Person genannt – alle genannten Stärken liegen in Herrn R. selbst (personal).",
        w2: "Neugier auf Zusammenhänge ist eine mitgebrachte Ressource (K9), noch keine durchgeführte Intervention."
      }
    },
    {
      id: "kvt_res_p_03",
      fieldId: "res_p",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Mira zeichnet leidenschaftlich gern, ist kreativ, sehr empathisch im Umgang mit anderen und formuliert das klare Lebensziel, eines Tages als Illustratorin selbstständig zu arbeiten.",
      hint: "Vergleiche mit Folie 17 des Prüfungsbeispiels («Interessen, Visionen, soziale Kompetenzen»).",
      whyRight: "Genau wie auf Folie 17 des Prüfungsbeispiels zählen kreative Hobbys, Empathie und eine eigene Zukunftsvision (Autonomie) zu den personalen Ressourcen (K9).",
      traps: {
        res_s: "Empathie ist eine persönliche soziale Kompetenz der Klientin (personal), keine Ressource aus dem äusseren Netzwerk.",
        w3: "Eine persönliche Zukunftsvision ist zunächst eine mitgebrachte personale Ressource (K9); erst das therapeutische Arbeiten damit wäre 3. Welle."
      }
    },
    {
      id: "kvt_res_p_04",
      fieldId: "res_p",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Trotz ihrer grossen Sprechangst hat Nadia ihr Masterstudium erfolgreich abgeschlossen, besitzt eine hervorragende schriftliche Fachkompetenz und verfügt über trockenen Humor im geschützten Zweierkontakt.",
      hint: "Woran erkennt man im Falltext verdeckte personale Stärken mitten in der Belastungsbeschreibung?",
      whyRight: "Erfolgreicher Studienabschluss, hohe Fachkompetenz und Humor sind wichtige personale Ressourcen (K9), an die in der Therapie gezielt angeknüpft werden kann.",
      traps: {
        pf_psy: "Obwohl die Sprechangst erwähnt wird, benennt die Aussage gezielt ihre bewiesenen Stärken und Erfolge (personale Ressourcen).",
        bez_m: "Humor der Klientin ist ihre eigene personale Ressource, noch keine therapeutische Beziehungsgestaltung."
      }
    },
    {
      id: "kvt_res_p_05",
      fieldId: "res_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Im Unterschied zu früher erkennt Marco inzwischen rasch nach einem Konflikt seinen eigenen Anteil, ist sportlich sehr aktiv (Laufen) und zeigt einen ausgeprägten Wunsch, ein verlässlicher Vater zu sein.",
      hint: "Warum zählen Einsichtsfähigkeit, Sportlichkeit und der Wunsch nach Veränderung zu K9?",
      whyRight: "Reflexionsfähigkeit (eigenen Anteil erkennen), körperliche Aktivität und positive Werte/Wünsche sind starke personale Ressourcen (K9 personale Ressourcen).",
      traps: {
        bez_r: "K10 beschreibt die Rolle der Therapeut:in im Umgang mit der Motivation; die vom Klienten mitgebrachte Einsichtsfähigkeit und Sportlichkeit sind personale Ressourcen.",
        res_s: "Es geht um Marcos eigene Fähigkeiten und inneren Antrieb (personal), nicht um Unterstützung durch andere."
      }
    },
    {
      id: "kvt_res_p_06",
      fieldId: "res_p",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Bei der Koordination seiner zwanzigköpfigen Online-Gilde beweist David erstaunliches Organisationstalent, strategisches Denken und die Fähigkeit, Konflikte im Team ruhig zu moderieren.",
      hint: "Lässt sich auch aus dem Problemfeld selbst eine verdeckte personale Ressource ableiten?",
      whyRight: "Ja! Strategisches Denken, Organisationstalent und Moderationsgeschick sind übertragbare personale Ressourcen (K9), auch wenn sie bislang nur im Gaming sichtbar wurden.",
      traps: {
        c_le_p: "Der Status als Gildenanführer wäre C lang extern +; die hier herausgearbeiteten übertragbaren Fähigkeiten (Organisation, Moderation) sind personale Ressourcen (K9).",
        o_bs: "Es geht hier nicht um Flucht als Coping, sondern um die nutzbaren persönlichen Kompetenzen für die Therapie."
      }
    },

    // =========================================================================
    // K9 · SOZIALE RESSOURCEN (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_res_s_01",
      fieldId: "res_s",
      difficulty: "direkt",
      context: "Sandro (31 J., Flug- und Höhenangst)",
      statement: "Sandro hat zwei langjährige enge Freunde, mit denen er offen über seine Ängste sprechen kann, sowie eine verständnisvolle Partnerin, die ihn gerne zu ersten Übungsfahrten begleiten möchte.",
      hint: "Kommen diese Unterstützungsquellen aus Sandro selbst oder aus seinem Umfeld?",
      whyRight: "Vertrauensvolle Freundschaften und eine unterstützende, kooperative Partnerin sind klassische soziale Ressourcen (K9 soziale Ressourcen).",
      traps: {
        res_p: "Freunde und Partnerin gehören zum sozialen Umfeld (sozial), nicht zu inneren Persönlichkeitsmerkmalen.",
        c_ke_p: "Die Bereitschaft, ihn zu therapeutischen Übungsfahrten zu begleiten, wirkt nicht störungsaufrechterhaltend, sondern als soziale Ressource (K9)."
      }
    },
    {
      id: "kvt_res_s_02",
      fieldId: "res_s",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Frau K. pflegt eine warme, verlässliche Beziehung zu ihrer Schwester in der Nachbarschaft und fühlt sich in ihrem wöchentlichen Chor herzlich eingebunden.",
      hint: "Ordne familiären Rückhalt und Vereinszugehörigkeit richtig ein.",
      whyRight: "Die verlässliche Beziehung zur Schwester und die Einbindung im Chor stellen tragfähige soziale Ressourcen dar (K9 soziale Ressourcen).",
      traps: {
        uf_soz: "K6 sammelt Belastungs- und Risikofaktoren der Entstehung; tragfähige Kontakte für die Therapie gehören unter soziale Ressourcen (K9).",
        res_p: "Die Schwester und der Chor sind äussere soziale Stützen (sozial)."
      }
    },
    {
      id: "kvt_res_s_03",
      fieldId: "res_s",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Sein Grossvater lebt im selben Quartier, nimmt Timon ganz ohne Leistungsdruck an und bietet ihm einen geschützten Rückzugsort zum gemeinsamen Werken.",
      hint: "Welches Feld erfasst hilfreiche, entlastende Bezugspersonen im Umfeld?",
      whyRight: "Ein wohlwollender Grossvater ohne Leistungsdruck ist eine wertvolle soziale Ressource im familiären Umfeld (K9 soziale Ressourcen).",
      traps: {
        uf_fam: "K6 familiär beschreibt belastende Entstehungsbedingungen; der entlastende Grossvater ist eine nutzbare soziale Ressource (K9).",
        res_p: "Es wird eine unterstützende Bezugsperson aus dem Umfeld beschrieben (sozial)."
      }
    },
    {
      id: "kvt_res_s_04",
      fieldId: "res_s",
      difficulty: "ableiten",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Nach einem ehrlichen Gespräch zeigte sich sein Ausbildungsleiter überraschend lösungsorientiert, sicherte ihm bei regulärer Therapie seine Stelle zu und ermöglichte flexible Randzeiten für Termine.",
      hint: "Kann auch ein konstruktiver Arbeitgeber eine soziale Ressource in der Therapieplanung sein?",
      whyRight: "Ja! Die kooperative Haltung des Arbeitgebers (Stellensicherung und Zeitflexibilität für Therapie) ist eine sehr konkrete soziale/institutionelle Ressource (K9 soziale Ressourcen).",
      traps: {
        af: "Die frühere Kündigungsandrohung war der Krisenauslöser (K8); die nun angebotene konstruktive Unterstützung für die Therapie ist eine soziale Ressource (K9).",
        w1: "Die Terminflexibilität des Betriebs ist eine äussere Ressource, keine therapeutische Methode."
      }
    },
    {
      id: "kvt_res_s_05",
      fieldId: "res_s",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Obwohl die Eltern stark belastet sind, zeigen sie sich ausgesprochen engagiert, nehmen pünktlich alle Gesprächstermine wahr und sind bereit, ihr eigenes Schutzverhalten zu reflektieren.",
      hint: "Vergleiche mit Folie 17 des Prüfungsbeispiels («Engagement der Eltern, genügend gute Erziehungskompetenzen»).",
      whyRight: "Genau wie auf Folie 17 des Prüfungsbeispiels zählt das hohe Engagement und die Veränderungsbereitschaft der Eltern zu den sozialen Ressourcen (K9 soziale Ressourcen).",
      traps: {
        uf_fam: "Die frühere Überbehütung gehört in K6; die aktuelle Kooperations- und Reflexionsbereitschaft der Eltern ist eine zentrale soziale Ressource (K9).",
        bez_r: "Hier wird das Engagement der Eltern beschrieben (soziale Ressource), nicht die therapeutische Rolle."
      }
    },
    {
      id: "kvt_res_s_06",
      fieldId: "res_s",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Zwei ehemalige Kolleginnen melden sich trotz ihres Rückzugs weiterhin regelmässig telefonisch und haben ihr eine ehrenamtliche Mitarbeit im Quartiertreff vorgeschlagen.",
      hint: "Wohin gehören bestehende Kontaktangebote aus dem Umfeld?",
      whyRight: "Hartnäckig zugewandte frühere Kolleginnen und das konkrete Angebot zur Einbindung im Quartiertreff sind aktivierbare soziale Ressourcen (K9 soziale Ressourcen).",
      traps: {
        w1: "Das Angebot der Kolleginnen besteht bereits als Umweltressource (K9); erst ein systematischer Aktivitätsplan der Therapeut:in wäre 1. Welle.",
        c_le_p: "Die Anrufe verstärken nicht den Rückzug, sondern bieten einen tragfähigen Anschluss für die Therapieplanung (K9)."
      }
    },

    // =========================================================================
    // K9 · INTERVENTIONEN 1. WELLE (8 Aussagen: 4 direkt, 4 ableiten)
    // =========================================================================
    {
      id: "kvt_w1_01",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Exposition mit Reaktionsverhinderung (ERP): Herr M. verlässt die Wohnung nach nur einmaligem Abschliessen ohne Foto-Kontrolle und erlebt die Angst bis zur deutlichen Habituation aus. Ziel: Abbau des Zwangsrituals und Löschung der Angstreaktion.",
      hint: "Exposition, Reaktionsverhinderung und Habituation – welcher VT-Welle entspricht das?",
      whyRight: "Exposition mit Reaktionsverhinderung (ERP) zur Habituation und Löschung konditionierter Ängste ist eine klassische Kernintervention der 1. Welle (Verhaltenstherapie / Lerntheorie).",
      traps: {
        w2: "Kognitive Umstrukturierung gehört zur 2. Welle; Exposition mit Reaktionsverhinderung und Habituation ist klassisch 1. Welle.",
        w3: "Zwar erfordert Exposition auch Aushalten, ERP mit Habituationsziel zählt in der PS1-4-Systematik eindeutig zur 1. Welle."
      }
    },
    {
      id: "kvt_w1_02",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Stimuluskontrolle: Alle Shopping-Apps und gespeicherten Kreditkartendaten werden gelöscht, Newsletter abbestellt und eine 48-Stunden-Sperrliste vor jedem Kauf eingeführt. Ziel: Unterbrechung der unmittelbaren Kaufauslöser.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Stimuluskontrolle»).",
      whyRight: "Stimuluskontrolle (systematische Veränderung oder Entfernung äusserer Auslösereize) gehört gemäss Folie 18 eindeutig zur 1. Welle.",
      traps: {
        s_ext: "Das Vorhandensein der Apps in der Analyse war S-external; das gezielte therapeutische Entfernen inkl. Behandlungsziel ist eine Intervention der 1. Welle.",
        w2: "Es werden äussere Auslösebedingungen (Stimuli) modifiziert, nicht kognitive Bewertungen hinterfragt."
      }
    },
    {
      id: "kvt_w1_03",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Habit-Reversal-Training & Skillstraining: Bei erstem Kribbeln an der Kopfhaut wendet Mira sofort eine konkurrierende motorische Reaktion (Fäuste ballen / Igelball kneten) an. Ziel: Einüben alternativer Verhaltensweisen bei Anspannung.",
      hint: "Welcher Welle werden Habit-Reversal und konkretes Verhaltens-/Skillstraining zugeordnet?",
      whyRight: "Das systematische Einüben konkurrierender motorischer Alternativhandlungen (Habit Reversal / Skillstraining bei Drang) gehört gemäss Folie 18 zur 1. Welle.",
      traps: {
        w3: "DBT-Achtsamkeit oder Akzeptanz wäre 3. Welle; konkretes verhaltensorientiertes Skillstraining gegen akuten Drang wird in PS1-4 (Folie 18) der 1. Welle zugeordnet.",
        w2: "Der Ansatz setzt direkt am offenen motorischen Verhalten an, nicht an kognitiven Überzeugungen."
      }
    },
    {
      id: "kvt_w1_04",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Schlaf-Stimuluskontrolle und Progressive Muskelrelaxation (PMR): Frau K. verlässt das Bett konsequent, wenn sie länger als 20 Minuten wach liegt, entfernt den roten Wecker aus dem Blickfeld und übt PMR. Ziel: Wiederverknüpfung des Bettes mit Schlaf und Senkung des körperlichen Arousals.",
      hint: "Rekonditionierung des Bettes und physiologische Entspannung (PMR) – welche Welle?",
      whyRight: "Stimuluskontrolle (klassische Konditionierung) und Progressive Muskelrelaxation zur direkten physiologischen Arousal-Reduktion sind typische Interventionen der 1. Welle.",
      traps: {
        w3: "Achtsamkeitsmeditation wäre 3. Welle; PMR und verhaltenstherapeutische Schlaf-Stimuluskontrolle gehören zur 1. Welle.",
        w2: "Es geht hier nicht um kognitive Umstrukturierung nächtlicher Gedanken, sondern um Konditionierung und Körperentspannung."
      }
    },
    {
      id: "kvt_w1_05",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Systematischer Aktivitätsaufbau mit Wochenplan und Selbstverstärkung: Frau S. plant täglich zwei kleine angenehme Aktivitäten ein (z. B. Spaziergang, Quartiertreff) und protokolliert ihre Stimmung danach. Ziel: Steigerung der Rate positiver Verstärker im Alltag.",
      hint: "Verhaltensaktivierung nach Lewinsohn basiert auf operanter Verstärkung – welche Welle?",
      whyRight: "Der systematische Aufbau positiver Aktivitäten zur Erhöhung der Verstärkerrate (Verhaltensaktivierung nach Lewinsohn) stammt aus der lerntheoretischen 1. Welle.",
      traps: {
        w2: "Ressourcenaktivierung über Selbstwertkognitionen wäre 2. Welle; gezielter Aktivitätsaufbau zur Erhöhung positiver Verstärker ist 1. Welle.",
        res_s: "Der Wochenplan ist eine gezielte therapeutische Intervention mit Behandlungsziel, keine blosse Bestandsaufnahme."
      }
    },
    {
      id: "kvt_w1_06",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Interozeptive Exposition nach kardiologischer Freigabe: In der Sitzung erzeugt Herr R. durch zügiges Treppensteigen gezielt Herzklopfen, ohne seinen Puls zu tasten oder abzubrechen. Ziel: Habituation an ungefährliche Körperempfindungen und Abbau von Sicherheitsverhalten.",
      hint: "Gezieltes Hervorrufen von Körperreizen ohne Sicherheitsverhalten (Habituation) – welche Welle?",
      whyRight: "Interozeptive Exposition mit Abbau von Sicherheitsverhalten zur Habituation und Korrektur klassisch konditionierter Angstreaktionen gehört zur 1. Welle.",
      traps: {
        w2: "Wird der Fokus primär auf Habituation und Löschung ohne Sicherheitsverhalten gelegt, zählt die Exposition zur 1. Welle (als gezieltes Hypothesenprüfen wäre sie ein Verhaltensexperiment der 2. Welle).",
        r_phy: "Es handelt sich um eine geplante therapeutische Übung mit Ziel, nicht um die spontane Problemsituation."
      }
    },
    {
      id: "kvt_w1_07",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Rollenspiel und gestuftes Selbstsicherheitstraining mit Videofeedback: Nadia übt konkretes Blickkontakthalten, lautes Sprechen und das Einbringen kurzer Wortmeldungen. Ziel: Aufbau konkreter sozialer Verhaltenskompetenzen durch Modelllernen und Übung.",
      hint: "Einüben offener sozialer Verhaltensweisen über Rollenspiel und Übung – welche Welle?",
      whyRight: "Kompetenz- und Selbstsicherheitstraining über Verhaltensübungen, Rollenspiele und konkretes Feedback gehört zu den verhaltensorientierten Verfahren der 1. Welle.",
      traps: {
        w2: "Hier steht der konkrete Verhaltensaufbau (Blickkontakt, Stimme, Üben) im Zentrum, nicht das sokratische Hinterfragen von Grundannahmen.",
        bez_m: "Das Rollenspiel ist eine spezifische Trainingsmethode (K9), keine generelle Haltung der Beziehungsgestaltung (K10)."
      }
    },
    {
      id: "kvt_w1_08",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Gestufte Wiederannäherung an die Schule mit klarem Kontingenzmanagement zu Hause: An Schultagen entfallen tagsüber Unterhaltungsmedien zu Hause, während jeder besuchte Schulhalbtag direkt verstärkt wird. Ziel: Beendigung der Vermeidung und Abbau der sekundären Verstärkung.",
      hint: "Kontingenzmanagement (operante Verstärkungspläne) und gestufte Konfrontation – welche Welle?",
      whyRight: "Operantes Kontingenzmanagement (Veränderung von C-Konsequenzen) und gestufte schulische Konfrontation sind klassische Verfahren der 1. Welle.",
      traps: {
        c_ke_p: "C kurz extern + beschreibt den problematischen Ist-Zustand; das gezielte Umstellen der Verstärkungsbedingungen als Therapieplan ist 1. Welle.",
        w2: "Der Ansatz arbeitet über operante Verstärkungspläne und gestufte Exposition, nicht über kognitive Umstrukturierung."
      }
    },

    // =========================================================================
    // K9 · INTERVENTIONEN 2. WELLE (8 Aussagen: 4 direkt, 4 ableiten)
    // =========================================================================
    {
      id: "kvt_w2_01",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Kognitive Umstrukturierung im sokratischen Dialog: Die Grundannahme «Wenn ich unsicher wirke, halten mich alle für völlig inkompetent» wird gemeinsam anhand von Belegen und Gegenbelegen überprüft. Ziel: Entwicklung realistischerer und hilfreicherer Bewertungen.",
      hint: "Sokratischer Dialog und Überprüfen von Grundannahmen – welche VT-Welle?",
      whyRight: "Das gezielte Hinterfragen und Realitätsprüfen dysfunktionaler Gedanken und Grundannahmen (Beck / Ellis) ist der Kern der 2. Welle (kognitive Wende).",
      traps: {
        w3: "Die 3. Welle zielt auf Akzeptanz und Defusion (Abstand statt inhaltliche Korrektur); das inhaltliche Überprüfen auf Realitätsgehalt ist klassisch 2. Welle.",
        o_ga: "Die Grundannahme allein wäre K4; das therapeutische Hinterfragen samt Behandlungsziel ist eine Intervention der 2. Welle."
      }
    },
    {
      id: "kvt_w2_02",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Entkatastrophisierung und Überprüfung von Schwarz-Weiss-Denken («Entweder makellos oder Totalversager») mittels Gedankenprotokoll. Ziel: Abbau perfektionistischer Denkverzerrungen und Reduktion von Versagensangst.",
      hint: "Arbeit an kognitiven Verzerrungen (Schwarz-Weiss-Denken) mit Gedankenprotokoll – welche Welle?",
      whyRight: "Das Identifizieren und Korrigieren kognitiver Verzerrungen (wie dichotomes Denken) mittels Gedankenprotokoll gehört direkt zur 2. Welle.",
      traps: {
        w1: "Ein Gedankenprotokoll zur Korrektur von Denkverzerrungen ist eine kognitive Intervention (2. Welle), keine reine Verhaltensübung.",
        w3: "Es geht um das inhaltliche Entkräften einer Denkverzerrung (2. Welle), nicht um achtsames Vorbeiziehenlassen (3. Welle)."
      }
    },
    {
      id: "kvt_w2_03",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Psychoedukation zum Teufelskreis der Krankheitsangst und zur selektiven Aufmerksamkeitslenkung auf Körperempfindungen. Ziel: Aufbau eines plausiblen psychologischen Störungsmodells und Stärkung der Problemeinsicht.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Psychoedukation um Problemeinsicht und Bewusstsein zu stärken»).",
      whyRight: "Psychoedukation zum kognitiv-emotionalen Störungsmodell zur Stärkung von Problemeinsicht und Bewusstsein wird im PS1-4-Schema (Folie 18) explizit der 2. Welle zugeordnet.",
      traps: {
        w1: "Im offiziellen Prüfungsbeispiel (Folie 18) steht Psychoedukation klar unter den kognitiven Interventionen der 2. Welle.",
        bez_r: "Psychoedukation vermittelt Störungswissen (K9 2. Welle) und ist nicht mit der Motivationsrolle in K10 zu verwechseln."
      }
    },
    {
      id: "kvt_w2_04",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Kuchenstück-Technik (Verantwortlichkeitsverteilung): Herr M. schätzt grafisch ein, welche anderen Faktoren neben ihm selbst zu einem allfälligen Wohnungsbrand beitragen würden. Ziel: Relativierung der überhöhten Verantwortlichkeitsüberzeugung.",
      hint: "Grafische Relativierung einer überhöhten Verantwortungsannahme – welche Welle?",
      whyRight: "Die Kuchenstück-Technik zur gezielten Modifikation überhöhter Verantwortlichkeitskognitionen ist eine klassische kognitive Intervention der 2. Welle.",
      traps: {
        w1: "Hier wird nicht exponiert, sondern eine kognitive Grundannahme über Verantwortung gezielt umstrukturiert (2. Welle).",
        w3: "Es handelt sich um eine kognitive Korrekturtechnik nach Beck/Salkovskis (2. Welle), nicht um Akzeptanz- oder Achtsamkeitsarbeit."
      }
    },
    {
      id: "kvt_w2_05",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Gezieltes Verhaltensexperiment zur Hypothesenprüfung: Nadia macht in einer Besprechung bewusst eine kleine Denkpause und überprüft anschliessend ihre Vorhersage («Alle lachen mich aus oder halten mich für unfähig»). Ziel: Korrektur katastrophisierender Erwartungen durch neue Erfahrung.",
      hint: "Achtung Klassiker! Warum gehört ein hypothesenprüfendes Verhaltensexperiment in die 2. Welle statt in die 1. Welle?",
      whyRight: "Obwohl Verhalten gezeigt wird, dient das Verhaltensexperiment primär dem empirischen Testen und Widerlegen einer konkreten kognitiven Vorhersage (nicht blosser Habituation) – deshalb zählt es zur 2. Welle.",
      traps: {
        w1: "Reine Exposition mit Habituationsziel ist 1. Welle; ein Verhaltensexperiment zur gezielten Überprüfung einer kognitiven Hypothese gehört zur 2. Welle!",
        w3: "Der Fokus liegt auf der kognitiven Erwartungskorrektur (2. Welle), nicht auf Defusion oder Werteorientierung."
      }
    },
    {
      id: "kvt_w2_06",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Systematische Ressourcenaktivierung und Erarbeitung einer realistischen Selbstwertbilanz jenseits reiner Arbeitsleistung. Ziel: Stärkung eines unabhängigeren Selbstwertgefühls und Aufbau von Selbstwirksamkeit.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels: Welcher Welle wird «Ressourcenaktivierung» dort zugeordnet?",
      whyRight: "Wie auf Folie 18 des Prüfungsbeispiels werden Ressourcenaktivierung und die kognitive Neuausrichtung des Selbstwerts der 2. Welle zugeordnet.",
      traps: {
        res_p: "Die blosse Auflistung von Stärken ist K9 personale Ressourcen; die gezielte therapeutische Intervention «Ressourcenaktivierung + Ziel» gehört laut Folie 18 in die 2. Welle.",
        w3: "Die Arbeit an einer realistischen Selbstwertbilanz ist kognitiv-umstrukturierend (2. Welle)."
      }
    },
    {
      id: "kvt_w2_07",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Strukturiertes Problemlösetraining und kognitives Perspektivenwechseln («Welche harmloseren Gründe könnte die Bemerkung meiner Partnerin noch haben?»). Ziel: Abbau feindseliger Zuschreibungen und Erweiterung konstruktiver Konfliktlösungen.",
      hint: "Perspektivenwechsel gegen feindselige Attributionen und Problemlösetraining – welche Welle?",
      whyRight: "Reattributionstraining (alternative Erklärungen prüfen) und kognitives Problemlösetraining gehören klassisch zur 2. Welle.",
      traps: {
        w1: "Hier wird kognitiv an alternativen Deutungen und Problemlöseschritten gearbeitet (2. Welle), nicht über klassische Konditionierung.",
        w3: "Ziel ist die inhaltliche Korrektur einer verzerrten Zuschreibung (2. Welle), nicht blosses achtsames Beobachten."
      }
    },
    {
      id: "kvt_w2_08",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Einbezug der Eltern mittels Psychoedukation und Beratung zum hilfreichen, druckentlastenden Umgang mit schulischen Rückschlägen. Ziel: Veränderung leistungsbezogener Interaktionsmuster und Stärkung familiärer Unterstützung.",
      hint: "Schau auf Folie 18 des Prüfungsbeispiels: Wo steht «mehr Unterstützung durch Eltern im Umgang mit dem Problemverhalten»?",
      whyRight: "Genau wie auf Folie 18 des offiziellen Prüfungsbeispiels wird die gezielte psychoedukative Elternunterstützung im Umgang mit der Symptomatik den kognitiv-edukativen Interventionen der 2. Welle zugeordnet.",
      traps: {
        res_s: "Das geplante therapeutische Elterncoaching mit Ziel ist eine Intervention (2. Welle), nicht bloss eine bereits gegebene Ressource.",
        w1: "Die Arbeit zielt hier auf Einsicht, Verständnis und kommunikative Unterstützung (2. Welle), nicht auf einen operanten Token-Plan."
      }
    },

    // =========================================================================
    // K9 · INTERVENTIONEN 3. WELLE (8 Aussagen: 4 direkt, 4 ableiten)
    // =========================================================================
    {
      id: "kvt_w3_01",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Achtsamkeitsbasierte Übung zur kognitiven Defusion (ACT): Céline übt, den Satz «Ich habe eine unentdeckte Krankheit» als blossen Gedanken zu benennen («Ich bemerke den Gedanken, dass...») und wie eine Wolke weiterziehen zu lassen. Ziel: Distanzierung von angstauslösenden Gedanken ohne inhaltliche Diskussion.",
      hint: "Kognitive Defusion, Achtsamkeit und Abstand statt inhaltlichem Streit – welche Welle?",
      whyRight: "Kognitive Defusion und achtsame Distanzierung von Gedanken (ACT) sind Paradebeispiele für die 3. Welle der Verhaltenstherapie.",
      traps: {
        w2: "Die 2. Welle würde den Gedanken inhaltlich auf Wahrheitsgehalt prüfen; die 3. Welle verändert die Beziehung zum Gedanken (Defusion/Distanzierung).",
        w1: "Es handelt sich nicht um Exposition oder Konditionierung, sondern um Achtsamkeit und Defusion (3. Welle)."
      }
    },
    {
      id: "kvt_w3_02",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "«Urge Surfing» (Achtsamkeits- und Akzeptanzübung): Tobias lernt, aufkommenden Suchtdruck wie eine Welle neugierig und nicht-bewertend zu beobachten, bis dieser von selbst abebbt. Ziel: Erhöhung der Akzeptanz unangenehmer innerer Zustände ohne impulsives Gegensteuern.",
      hint: "Wohin gehört nicht-bewertendes Beobachten und Akzeptieren von Drang («Urge Surfing»)?",
      whyRight: "Urge Surfing basiert auf Achtsamkeit und Akzeptanz unangenehmer innerer Zustände und gehört eindeutig zur 3. Welle.",
      traps: {
        w1: "Ablenkung oder Stimuluskontrolle wären 1. Welle; achtsam-akzeptierendes «Mitschwimmen» ohne Kampf ist 3. Welle.",
        w2: "Der Suchtdruck wird nicht kognitiv wegdiskutiert, sondern achtsam akzeptiert (3. Welle)."
      }
    },
    {
      id: "kvt_w3_03",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Werteklärung und engagiertes Handeln nach ACT: Unabhängig von ihrer früheren Berufsrolle klärt Frau S., wofür sie im nächsten Lebensabschnitt stehen möchte (z. B. Verbundenheit, Kreativität), und richtet konkrete Schritte daran aus. Ziel: Sinnstiftende Orientierung an persönlichen Werten.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Orientierung an eigenen Werten»).",
      whyRight: "Werteklärung und wertorientiertes Handeln (ACT) sind gemäss Folie 18 zentrale Interventionen der 3. Welle.",
      traps: {
        w1: "Im Gegensatz zu reinem Aktivitätsaufbau nach Verstärkerprinzip (1. Welle) steht hier die sinnstiftende Werteorientierung (ACT, 3. Welle) im Mittelpunkt.",
        w2: "Es geht nicht um kognitive Umstrukturierung einer Denkverzerrung, sondern um persönliche Lebenswerte (3. Welle)."
      }
    },
    {
      id: "kvt_w3_04",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Übungen zur Entwicklung von Selbstmitgefühl (Compassion-Focused Therapy): Mira lernt, auf ihre Scham nach einem Rückfall nicht mit Selbsthass, sondern mit einer wohlwollenden, mitfühlenden inneren Stimme zu reagieren. Ziel: Abbau chronischer Selbstabwertung und Förderung emotionaler Sicherheit.",
      hint: "Selbstmitgefühl (CFT / Mindful Self-Compassion) – welcher VT-Welle gehört das an?",
      whyRight: "Die gezielte Kultivierung von Selbstmitgefühl (Compassion-Focused Therapy) ist ein etablierter Ansatz der 3. Welle.",
      traps: {
        w2: "Statt rationaler Gegenbeweise (2. Welle) steht hier eine mitfühlende, akzeptierende Haltung gegenüber eigenem Leid im Zentrum (3. Welle).",
        bez_r: "Validierung durch die Therapeut:in wäre K10; das gezielte Einüben von Selbstmitgefühl als Therapiemethode gehört in K9 (3. Welle)."
      }
    },
    {
      id: "kvt_w3_05",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Radikale Akzeptanz nächtlicher Wachphasen: Statt krampfhaft einzuschlafen und gegen das Wachliegen anzukämpfen, übt Frau K., das nächtliche Wachsein ohne innere Gegenwehr anzunehmen und den Atem achtsam wahrzunehmen. Ziel: Durchbrechung des anspannungsverstärkenden Kampfes gegen die Schlaflosigkeit.",
      hint: "Aufgeben des inneren Kampfes zugunsten bewusster Akzeptanz – 1., 2. oder 3. Welle?",
      whyRight: "Radikale Akzeptanz und das Loslassen von Kontrollkämpfen über nicht erzwingbare innere Zustände sind typische Prinzipien der 3. Welle (DBT/ACT).",
      traps: {
        w1: "Das Verlassen des Bettes nach 20 Minuten wäre Stimuluskontrolle (1. Welle); das innere Loslassen des Kampfes durch Akzeptanz ist 3. Welle.",
        w2: "Es wird kein Gedanke logisch widerlegt, sondern eine akzeptierende Haltung kultiviert (3. Welle)."
      }
    },
    {
      id: "kvt_w3_06",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Schematherapeutische Modusarbeit (Stuhldialog): Marco lernt, seinen «wütenden Beschützer-Modus» von seinem dahinterliegenden «verletzten Kind-Modus» zu unterscheiden und aus dem «gesunden Erwachsenen» heraus für sich zu sorgen. Ziel: Integration abgespaltener emotionaler Bedürfnisse und nachhaltige Impulskontrolle.",
      hint: "Welcher Welle der Verhaltenstherapie wird die Schematherapie mit Modusarbeit zugeordnet?",
      whyRight: "Die Schematherapie (Young) mit erlebnisorientierter Modus- und Stuhlarbeit zählt zu den zentralen Verfahren der 3. Welle.",
      traps: {
        w2: "Während klassische kognitive Schemata nach Beck (2. Welle) rational hinterfragt werden, gehört die emotions- und modusorientierte Schematherapie (Stuhldialog) zur 3. Welle.",
        bez_m: "Stuhldialoge zur Modusarbeit sind eine spezifische Methode der Therapieplanung (K9 3. Welle), nicht die allgemeine Beziehungshaltung (K10)."
      }
    },
    {
      id: "kvt_w3_07",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Bereitschaftsübung (Willingness nach ACT): Jonas lernt, das unangenehme Gefühl von Unvollkommenheit bewusst «mit an den Schreibtisch zu nehmen», statt erst anzufangen, wenn alle Zweifel verschwunden sind. Ziel: Erhöhung der psychischen Flexibilität trotz unangenehmer Gefühle.",
      hint: "Psychische Flexibilität und Handeln MIT statt OHNE unangenehme Gefühle – welche Welle?",
      whyRight: "Das Konzept der psychischen Flexibilität und Bereitschaft (Willingness), trotz unangenehmer Gefühle wertegeleitet zu handeln, stammt direkt aus der ACT (3. Welle).",
      traps: {
        w2: "Die 2. Welle versucht, unangenehme Gefühle durch veränderte Gedanken zu reduzieren; die 3. Welle fördert Handlungsfähigkeit trotz anwesender Gefühle.",
        w1: "Hier geht es nicht um Stimuluskontrolle, sondern um eine veränderte innere Haltung (Akzeptanz/Bereitschaft) gegenüber Unvollkommenheit."
      }
    },
    {
      id: "kvt_w3_08",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Metakognitive Distanzierung (MCT / Detached Mindfulness): Herr M. übt, den auftauchenden Zweifelgedanken an den Herd wie ein Hintergrundradio laufen zu lassen, ohne ihn zu bewerten, zu prüfen oder wegzudrücken. Ziel: Veränderung der Reaktion auf Zweifelgedanken statt inhaltlicher Klärung.",
      hint: "Detached Mindfulness – den Gedanken wie ein Hintergrundradio laufen lassen, ohne ihn zu diskutieren.",
      whyRight: "Detached Mindfulness (metakognitive Distanzierung ohne inhaltliche Auseinandersetzung) gehört klar zu den Ansätzen der 3. Welle.",
      traps: {
        w2: "Die 2. Welle diskutiert den Inhalt des Gedankens (Wahrscheinlichkeit eines Brandes); die 3. Welle verändert den Umgang mit dem Denken selbst (Detached Mindfulness).",
        w1: "Der Fokus liegt auf der inneren metakognitiven Haltung gegenüber dem Gedanken, nicht auf klassischer Habituation."
      }
    },

    // =========================================================================
    // K10 · BEZIEHUNGSGESTALTUNG – SCHEMA- / MOTIVORIENTIERT (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_bez_m_01",
      fieldId: "bez_m",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Wichtigkeit und Verlässlichkeit in der therapeutischen Beziehung gezielt erfahrbar machen: Termine stets pünktlich einhalten, kurzfristige Absagen vermeiden und zentrale Details aus Alinas Alltag aufmerksam erinnern.",
      hint: "Vergleiche mit Folie 19 des Prüfungsbeispiels («Wichtigkeit» und «Verlässlichkeit»).",
      whyRight: "Pünktlichkeit, Verlässlichkeit und aufmerksames Erinnern bedienen komplementär Alinas verletztes Bindungs- und Wichtigkeitsmotiv – klassische schema-/motivorientierte Beziehungsgestaltung (K10 motivorientiert).",
      traps: {
        bez_r: "K10 Rolle/Motivation bezieht sich auf die Veränderungsmotivation (Ambivalenz, Widerstand); hier werden gezielt zentrale Beziehungsmotive (Bindung/Wichtigkeit) komplementär bedient.",
        gb_bin: "K7 beschreibt die frühere Verletzung; hier wird die therapeutische Antwort in der Beziehungsgestaltung geplant (K10)."
      }
    },
    {
      id: "kvt_bez_m_02",
      fieldId: "bez_m",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Anerkennung und Selbstwertstärkung konsequent leben: Selbst kleine mutige Schritte Nadias aufrichtig würdigen, auf jede belehrende oder abwertende Rückmeldung verzichten und fachliche Kompetenzen sichtbar anerkennen.",
      hint: "Komplementäre Bedienung des verletzten Selbstwertmotivs in der Therapiebeziehung – welches Feld?",
      whyRight: "Bewusste, aufrichtige Anerkennung und selbstwertstärkende Interaktionen sind ein Kernbaustein der schema-/motivorientierten Beziehungsgestaltung (K10 motivorientiert, vgl. Folie 19).",
      traps: {
        w2: "Es geht hier nicht um eine einzelne Technik (z. B. Protokoll), sondern um die durchgängige interaktionelle Haltung der Therapeut:in (K10).",
        bez_r: "Der Fokus liegt auf dem komplementären Bedienen des Selbstwertbedürfnisses (Sachse/Grawe), nicht auf Veränderungsstadien."
      }
    },
    {
      id: "kvt_bez_m_03",
      fieldId: "bez_m",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Autonomie und Freiwilligkeit im therapeutischen Setting aktiv schützen: Timon konsequent bei der Wahl von Themen, Tempo und Übungen mitentscheiden lassen und jede Leistungsbewertung in der Stunde vermeiden.",
      hint: "Wie reagiert man in der Beziehungsgestaltung komplementär auf ein verletztes Autonomiebedürfnis?",
      whyRight: "Das gezielte Einräumen von Mitbestimmung und der Verzicht auf Leistungsdruck bedienen komplementär Timons verletztes Autonomiemotiv (K10 motivorientiert).",
      traps: {
        gb_aut: "Die biografische Verletzung von Autonomie gehört in K7; das komplementäre therapeutische Verhalten in der Sitzung ist K10 motivorientiert.",
        bez_r: "Hier steht die konkrete komplementäre Antwort auf das Grundbedürfnis nach Autonomie im Vordergrund."
      }
    },
    {
      id: "kvt_bez_m_04",
      fieldId: "bez_m",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Maximale Transparenz und Berechenbarkeit im Ablauf: Jede Sitzung klar ankündigen, Vorgehen begründen und Rückmeldungen auf Augenhöhe formulieren, damit Marco sich weder überrumpelt noch von oben herab kritisiert fühlt.",
      hint: "Welches Grundbedürfnis und welches Schema werden durch Transparenz und Begegnung auf Augenhöhe gezielt berücksichtigt?",
      whyRight: "Hohe Transparenz (Kontrolle/Orientierung) und Respekt auf Augenhöhe (Selbstwert/Autonomie) verhindern eine Schemaaktivierung («Ich werde kritisiert/kontrolliert») und sind klassische motivorientierte Beziehungsgestaltung (K10 motivorientiert).",
      traps: {
        bez_r: "Transparenz und Respekt auf Augenhöhe richten sich hier gezielt gegen Marcos Kränkungs- und Kontrollschema (motivorientiert), nicht spezifisch an eine Motivationsstufe.",
        w2: "Dies ist keine isolierte Intervention, sondern die übergeordnete Art der Beziehungsgestaltung über alle Sitzungen hinweg."
      }
    },
    {
      id: "kvt_bez_m_05",
      fieldId: "bez_m",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "In der Therapiebeziehung bewusst Raum für Frau B.s eigene Bedürfnisse schaffen, sie aktiv zum Aussprechen kleiner Unstimmigkeiten mit der Therapeut:in ermutigen und diese wohlwollend aufnehmen, ohne beleidigt zu reagieren.",
      hint: "Warum ist das wohlwollende Aufnehmen von Widerspruch eine korrigierende Beziehungserfahrung?",
      whyRight: "Das Ermutigen zu eigenen Grenzen in der Therapiebeziehung bei gleichzeitiger Beziehungsstabilität bietet eine korrigierende Erfahrung für ihr Autonomie- und Bindungsschema (K10 motivorientiert).",
      traps: {
        w1: "Es handelt sich nicht um ein technisches Rollenspiel für den Arbeitsplatz, sondern um die reale therapeutische Beziehungsgestaltung (K10).",
        bez_r: "Im Zentrum steht die korrigierende Befriedigung der Grundmotive (Grenzen setzen dürfen, ohne Bindung zu verlieren)."
      }
    },
    {
      id: "kvt_bez_m_06",
      fieldId: "bez_m",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Strikte Vertraulichkeit, offene Kommunikation über alle Rahmenbedingungen und absolut kongruentes, wortgetreues Verhalten der Therapeut:in, um Fabians tiefem Misstrauensschema eine verlässliche Erfahrung entgegenzusetzen.",
      hint: "Wortgetreues Verhalten als Gegenpol zum Misstrauensschema – welches Feld in Kachel 10?",
      whyRight: "Kongruenz, strikte Vertraulichkeit und Verlässlichkeit setzen dem biografischen Misstrauensschema gezielt eine sichere Beziehungserfahrung entgegen (K10 motivorientiert).",
      traps: {
        o_ga: "Das Misstrauensschema selbst gehört in K4; das abgeleitete therapeutische Beziehungsverhalten gehört in K10 motivorientiert.",
        bez_r: "Es geht um komplementäre Schemabearbeitung in der Beziehung, nicht um die Rolle bei fehlender Veränderungsmotivation."
      }
    },

    // =========================================================================
    // K10 · BEZIEHUNGSGESTALTUNG – ROLLE / VERÄNDERUNGSMOTIVATION (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_bez_r_01",
      fieldId: "bez_r",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Da Tobias zwischen dem Wunsch nach Ruhe und dem Verlust seines Feierabend-Entlastungsmittels stark hin- und hergerissen ist, nimmt die Therapeut:in eine offene, nicht-drängende Rolle ein und exploriert seine Ambivalenz wertfrei.",
      hint: "Achte auf die Leitfrage zu K10 Teil 2: Umgang mit Ambivalenz und Vermeidung von Widerstand!",
      whyRight: "Das wertfreie Explorieren von Ambivalenz ohne Drängen entspricht der motivationsangepassten Therapeut:innenrolle (Absichtsbildung / Contemplation) zur Vermeidung von Widerstand (K10 Rolle/Motivation).",
      traps: {
        bez_m: "Während motivorientierte Beziehungsgestaltung Grundbedürfnisse (Bindung, Selbstwert etc.) bedient, adressiert diese Aussage gezielt die Veränderungsmotivation und Ambivalenz (TTMC).",
        w2: "Das Einnehmen einer nicht-drängenden Haltung bei Ambivalenz gehört zur Beziehungsgestaltung/Rolle in K10."
      }
    },
    {
      id: "kvt_bez_r_02",
      fieldId: "bez_r",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Weil David nur auf Druck seiner Eltern und des Lehrbetriebs erschienen ist (Absichtslosigkeit), verzichtet die Therapeut:in bewusst auf vorschnelle Spielverbote und begegnet ihm zunächst als neugierige, entlastende Gesprächspartnerin ohne moralische Belehrung.",
      hint: "Klient kommt auf äusseren Druck (Absichtslosigkeit) – welche Rolle verhindert sofortigen Widerstand?",
      whyRight: "Bei geringer Eigenmotivation (Absichtslosigkeit / Precontemplation) schützt eine neugierige, nicht-belehrende Rolle vor Reaktanz und Therapieabbruch (K10 Rolle/Motivation).",
      traps: {
        bez_m: "Der Schlüsselbegriff «nur auf Druck ... Absichtslosigkeit» verweist direkt auf das Transtheoretische Modell (Veränderungsmotivation) in K10 Rolle.",
        w1: "Gerade weil zunächst auf Verhaltensverbote verzichtet wird, geht es hier nicht um eine 1.-Welle-Intervention, sondern um die passende Motivationsrolle."
      }
    },
    {
      id: "kvt_bez_r_03",
      fieldId: "bez_r",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Validierung der schwierigen Gefühlslage: Die Therapeut:in würdigt ausdrücklich, wie viel Schutz und Sicherheit die Kontrollrituale Herrn M. jahrelang gegeben haben, bevor gemeinsame Veränderungsschritte geplant werden.",
      hint: "Vergleiche mit Folie 19 des Prüfungsbeispiels («Validierung der schwierigen Gefühlslagen, Bewältigungsversuche anerkennen»).",
      whyRight: "Das Validieren der emotionalen Not und das Anerkennen der bisherigen Bewältigungsversuche sind auf Folie 19 explizit Teil der Rolle unter Berücksichtigung der Veränderungsmotivation (K10 Rolle/Motivation).",
      traps: {
        bez_m: "Auf Folie 19 des Prüfungsbeispiels ist das Validieren schwieriger Gefühlslagen und Anerkennen von Bewältigungsversuchen klar dem zweiten Block (Rolle/Veränderungsmotivation) zugeordnet.",
        w3: "Validierung durch die Therapeut:in zur Vermeidung von Widerstand gehört in K10, nicht in die Methodenliste K9."
      }
    },
    {
      id: "kvt_bez_r_04",
      fieldId: "bez_r",
      difficulty: "ableiten",
      context: "Sandro (31 J., Flug- und Höhenangst)",
      statement: "Da Sandro hochmotiviert ist und rasch konkrete Schritte umsetzen möchte (Handlungsphase), wechselt die Therapeut:in von einer rein explorierenden Haltung in die Rolle eines aktiven, strukturierenden Coaches.",
      hint: "Auch hohe Veränderungsmotivation (Handlungsphase) erfordert eine spezifische Therapeut:innenrolle!",
      whyRight: "Im Stadienmodell der Veränderung (TTMC) passt die Therapeut:in ihre Rolle der aktuellen Motivationsstufe an – in der Handlungsphase als aktiver, strukturierender Coach (K10 Rolle/Motivation).",
      traps: {
        w1: "Es wird keine einzelne Intervention benannt, sondern die stadiengerechte Anpassung der therapeutischen Rolle (K10).",
        bez_m: "Das Kriterium für die Rollenwahl ist hier ausdrücklich das Veränderungsstadium (Handlungsphase), nicht ein biografisches Grundschema."
      }
    },
    {
      id: "kvt_bez_r_05",
      fieldId: "bez_r",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Um Widerstand zu vermeiden, benennt die Therapeut:in offen, wie verständlich Leas Wunsch nach dem sicheren Zuhause ist, und stellt gemeinsam mit ihr die Vor- und Nachteile eines schrittweisen Schulbesuchs ohne Zeitdruck gegenüber.",
      hint: "Verständnis für die Funktion des Vermeidens + gemeinsame Vor-/Nachteile-Bilanz – welche K10-Facette?",
      whyRight: "Das Validieren der bisherigen Schutzfunktion und die gemeinsame Entscheidungsbalance (Pro/Contra) fördern gezielt die Veränderungsmotivation und verhindern Widerstand (K10 Rolle/Motivation).",
      traps: {
        w2: "Zwar ähnelt die Pro/Contra-Liste einer kognitiven Übung, der Fokus auf Verständnis, kein Zeitdruck und Widerstandsvermeidung verweist klar auf K10 Rolle/Veränderungsmotivation.",
        bez_m: "Es geht gezielt um die Auflösung der Ambivalenz bezüglich Veränderung (K10 Rolle)."
      }
    },
    {
      id: "kvt_bez_r_06",
      fieldId: "bez_r",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Statt Herrn R.s Befürchtungen mit raschen ärztlichen Statistiken «wegzuargumentieren», nimmt die Therapeut:in zunächst eine behutsame, neugierige Haltung ein und erarbeitet in seinem Tempo, welche Lebensqualität er zurückgewinnen möchte.",
      hint: "Warum löst rasches «Wegargumentieren» Widerstand aus, und wohin gehört diese Haltungsregel?",
      whyRight: "Der Verzicht auf konfrontatives Überreden zugunsten von Tempoanpassung und Aktivierung eigener Veränderungsgründe schützt vor Widerstand in der Motivationsarbeit (K10 Rolle/Motivation).",
      traps: {
        w2: "Gerade der Verzicht auf voreilige kognitive Gegenargumente zugunsten motivationsgerechter Haltung kennzeichnet K10 Rolle/Motivation.",
        bez_m: "Der Schwerpunkt liegt auf dem Vermeiden von Widerstand und dem Herausarbeiten eigener Veränderungsmotivation."
      }
    }
  ];
})();
