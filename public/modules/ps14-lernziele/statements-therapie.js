/**
 * PS1-4 KVTdle Lernziele – Block III: Ressourcen, Therapieplanung & Beziehungsgestaltung (Kacheln 9–10)
 * 56 Aussagen (res_p:6, res_s:6, w1:8, w2:8, w3:8, ther_ziel:8, bez_m:6, bez_r:6)
 * Ausbalancierter Fallkontext vs. fokussierte Aussage + explizite Passungs-Rangliste (Fit-% mit Dafür/Dagegen).
 * Null Überlappung mit den 6 Fällen im Fall-Nachweis-Labor. Schweizer Hochdeutsch (konsequent «ss»).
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
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Trotz starker Prüfungsangst wirkt er im Erstgespräch aufgeweckt und sprachlich differenziert.",
      statement: "Jonas verfügt über eine rasche Auffassungsgabe, spielt seit zehn Jahren begeistert Gitarre in einer Band und drückt sich sehr klar aus.",
      hint: "Wohin gehören individuelle Stärken, Talente und Interessen einer Person?",
      whyRight: "Kognitive Stärke (Auffassungsgabe), musikalische Interessen und Ausdrucksfähigkeit sind klassische personale Ressourcen (K9).",
      ranking: [
        {
          fieldId: "res_s",
          pct: 40,
          pro: "Die Mitgliedschaft in einer Band deutet auf einen möglichen sozialen Anker im Umfeld hin.",
          con: "Im Zentrum der Aussage stehen jedoch seine eigenen Fähigkeiten und Interessen (Auffassungsgabe, Gitarre, Sprache) und nicht die Unterstützung durch andere."
        },
        {
          fieldId: "pf_psy",
          pct: 15,
          pro: "Beschreibt ebenfalls überdauernde psychische Eigenschaften innerhalb der Person.",
          con: "K5 erfasst prädisponierende Belastungs- und Risikofaktoren – Stärken und Interessen gehören in K9 (personale Ressourcen)."
        }
      ],
      traps: {
        res_s: "Zwar spielt er in einer Band, hier stehen aber seine eigenen Fähigkeiten und Interessen (Auffassungsgabe, Gitarre, Sprache) im Vordergrund (personal).",
        pf_psy: "K5 erfasst Belastungs- und Risikofaktoren; Stärken und Interessen gehören in die Therapieplanung unter personale Ressourcen (K9)."
      }
    },
    {
      id: "kvt_res_p_02",
      fieldId: "res_p",
      difficulty: "direkt",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Seit einem harmlosen Schwindelanfall meidet er Sport, bleibt im Erstgespräch aber auffallend wissbegierig.",
      statement: "Herr R. beschreibt sich als ausdauernd und zielstrebig, hat grosse Freude am Gärtnern und zeigt hohe Neugier auf medizinisch-psychologische Zusammenhänge.",
      hint: "Welche Ressourcen liegen direkt in der Person selbst?",
      whyRight: "Ausdauer, Freude an einem Hobby (Gärtnern) und Lernbereitschaft sind wertvolle personale Ressourcen (K9).",
      ranking: [
        {
          fieldId: "w2",
          pct: 35,
          pro: "Neugier auf Zusammenhänge bildet eine ideale Grundlage für Psychoedukation in der 2. Welle.",
          con: "Die Neugier ist eine mitgebrachte persönliche Stärke (Ressource), noch keine geplante therapeutische Methode."
        },
        {
          fieldId: "res_s",
          pct: 15,
          pro: "Liegt ebenfalls im Ressourcenbereich von Kachel 9.",
          con: "Es wird keine andere Person genannt – sämtliche genannten Stärken liegen in Herrn R. selbst."
        }
      ],
      traps: {
        res_s: "Es wird keine andere Person genannt – alle genannten Stärken liegen in Herrn R. selbst (personal).",
        w2: "Neugier auf Zusammenhänge ist eine mitgebrachte Ressource (K9), noch keine durchgeführte Intervention."
      }
    },
    {
      id: "kvt_res_p_03",
      fieldId: "res_p",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Trotz grosser Scham über ihre Symptomatik bringt sie ein Skizzenbuch ins Gespräch mit.",
      statement: "Mira zeichnet leidenschaftlich gern, ist kreativ, sehr empathisch und trägt die klare Vision in sich, eines Tages selbstständig zu illustrieren.",
      hint: "Vergleiche mit Folie 17 des Prüfungsbeispiels («Interessen, Visionen, soziale Kompetenzen»).",
      whyRight: "Genau wie auf Folie 17 des Prüfungsbeispiels zählen kreative Hobbys, Empathie und eine eigene Zukunftsvision zu den personalen Ressourcen (K9).",
      ranking: [
        {
          fieldId: "ther_ziel",
          pct: 45,
          pro: "Die Zukunftsvision als selbstständige Illustratorin klingt auf den ersten Blick wie ein Ziel.",
          con: "Es handelt sich um eine bereits mitgebrachte persönliche Lebensvision (Folie 17: personale Ressource), nicht um ein vereinbartes psychotherapeutisches Behandlungsziel."
        },
        {
          fieldId: "res_s",
          pct: 30,
          pro: "Empathie zeigt sich im Kontakt mit anderen Menschen.",
          con: "Empathie ist eine eigene soziale Kompetenz der Klientin (personal), keine Ressource aus dem äusseren Netzwerk."
        },
        {
          fieldId: "w3",
          pct: 25,
          pro: "Eine Lebensvision lässt sich später in der Wertearbeit (ACT) aufgreifen.",
          con: "Hier wird noch keine 3.-Welle-Intervention beschrieben, sondern vorhandenes Potenzial der Person."
        }
      ],
      traps: {
        res_s: "Empathie ist eine persönliche soziale Kompetenz der Klientin (personal), keine Ressource aus dem äusseren Netzwerk.",
        w3: "Eine persönliche Zukunftsvision ist zunächst eine mitgebrachte personale Ressource (K9); erst das therapeutische Arbeiten damit wäre 3. Welle.",
        ther_ziel: "Eine mitgebrachte Lebensvision (wie «Vision zu Reisen» auf Folie 17) zählt zu den personalen Ressourcen, nicht zum vereinbarten Behandlungsziel."
      }
    },
    {
      id: "kvt_res_p_04",
      fieldId: "res_p",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). In grösseren Meetings zittert ihre Stimme, weshalb sie sich oft klein fühlt.",
      statement: "Trotz ihrer grossen Sprechangst schloss Nadia ihr Masterstudium erfolgreich ab, überzeugt durch hohe schriftliche Fachkompetenz und besitzt trockenen Humor im Zweierkontakt.",
      hint: "Woran erkennt man im Falltext verdeckte personale Stärken mitten in der Belastungsbeschreibung?",
      whyRight: "Erfolgreicher Studienabschluss, hohe Fachkompetenz und Humor sind wichtige personale Ressourcen (K9), an die die Therapie gezielt anknüpfen kann.",
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 30,
          pro: "Die grosse Sprechangst wird im Nebensatz mitgenannt.",
          con: "Die Kernaussage arbeitet gezielt bewiesene Kompetenzen und Erfolge heraus – das sind personale Ressourcen, keine Vulnerabilitäten."
        },
        {
          fieldId: "bez_m",
          pct: 25,
          pro: "Humor im Zweierkontakt kann die therapeutische Allianz beleben.",
          con: "Humor ist hier eine Eigenschaft der Klientin (Ressource), keine geplante Beziehungsgestaltung der Therapeut:in."
        }
      ],
      traps: {
        pf_psy: "Obwohl die Sprechangst erwähnt wird, benennt die Aussage gezielt ihre bewiesenen Stärken und Erfolge (personale Ressourcen).",
        bez_m: "Humor der Klientin ist ihre eigene personale Ressource, noch keine therapeutische Beziehungsgestaltung."
      }
    },
    {
      id: "kvt_res_p_05",
      fieldId: "res_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Früher gab er nach Streitigkeiten ausschliesslich anderen die Schuld.",
      statement: "Inzwischen erkennt Marco nach Konflikten rasch seinen eigenen Anteil, treibt regelmässig Ausdauersport und möchte unbedingt ein verlässlicher Vater sein.",
      hint: "Warum zählen Einsichtsfähigkeit, Sportlichkeit und ein positiver Wunsch zu K9?",
      whyRight: "Reflexionsfähigkeit, körperliche Aktivität und positive innere Werte/Wünsche sind starke personale Ressourcen (K9).",
      ranking: [
        {
          fieldId: "bez_r",
          pct: 45,
          pro: "Der Wunsch, ein verlässlicher Vater zu sein, spricht für eine hohe Veränderungsmotivation.",
          con: "K10 Rolle/Motivation beschreibt das Verhalten der Therapeut:in passend zum Stadium – hier werden jedoch Marcos eigene Fähigkeiten und Motive als Ressourcen erfasst."
        },
        {
          fieldId: "ther_ziel",
          pct: 40,
          pro: "Ein verlässlicher Vater zu sein, weist in Richtung eines möglichen Therapieziels.",
          con: "Zusammen mit Reflexionsfähigkeit und Ausdauersport beschreibt die Aussage bereits vorhandene personale Ressourcen, noch kein operationalisiertes Behandlungsziel."
        },
        {
          fieldId: "res_s",
          pct: 20,
          pro: "Die Vaterrolle verweist auf den familiären Kontext.",
          con: "Es geht um Marcos eigene Kompetenzen und seinen inneren Antrieb (personal), nicht um Hilfe aus dem Umfeld."
        }
      ],
      traps: {
        bez_r: "K10 beschreibt die Rolle der Therapeut:in im Umgang mit der Motivation; die vom Klienten mitgebrachte Einsichtsfähigkeit und Sportlichkeit sind personale Ressourcen.",
        res_s: "Es geht um Marcos eigene Fähigkeiten und inneren Antrieb (personal), nicht um Unterstützung durch andere."
      }
    },
    {
      id: "kvt_res_p_06",
      fieldId: "res_p",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming). In seiner Lehre droht der Abbruch, weil er nächtelang spielt.",
      statement: "Bei der Koordination seiner zwanzigköpfigen Online-Gilde beweist David Organisationstalent, strategisches Denken und ruhiges Moderationsgeschick bei Teamkonflikten.",
      hint: "Lässt sich auch aus dem Problemfeld selbst eine verdeckte personale Ressource ableiten?",
      whyRight: "Strategisches Denken, Organisationstalent und Moderationsgeschick sind übertragbare personale Ressourcen (K9), auch wenn sie bisher nur im Gaming sichtbar wurden.",
      ranking: [
        {
          fieldId: "c_le_p",
          pct: 50,
          pro: "Die anerkannte Leitungsrolle in der Gilde kann langfristig den Gaming-Konsum extern positiv verstärken.",
          con: "Die Aussage benennt jedoch keine Anerkennung von aussen, sondern Davids eigene übertragbare Fähigkeiten (Organisation, Strategie, Moderation) = personale Ressourcen."
        },
        {
          fieldId: "o_bs",
          pct: 30,
          pro: "Das Gaming dient im Gesamtbild auch als Bewältigungsstrategie (Flucht).",
          con: "Hier steht nicht das Problem-Coping im Fokus, sondern die klinisch nutzbaren Kompetenzen für die Therapieplanung."
        }
      ],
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
      context: "Sandro (31 J., Flug- und Höhenangst). Er möchte bald mit ersten Expositionen beginnen und spricht offen über sein Umfeld.",
      statement: "Sandro hat zwei langjährige Freunde für offene Gespräche und eine verständnisvolle Partnerin, die ihn gern zu ersten Übungsfahrten begleitet.",
      hint: "Kommen diese Unterstützungsquellen aus Sandro selbst oder aus seinem Umfeld?",
      whyRight: "Vertrauensvolle Freundschaften und eine kooperative Partnerin sind klassische soziale Ressourcen (K9).",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 35,
          pro: "Begleitung durch die Partnerin könnte im akuten Vermeidungsverhalten als Sicherheitsfaktor wirken.",
          con: "Hier unterstützt sie gezielt therapeutische Übungsfahrten statt Vermeidung – es handelt sich um eine nutzbare soziale Ressource."
        },
        {
          fieldId: "res_p",
          pct: 20,
          pro: "Offen über Ängste sprechen zu können, erfordert auch eigene Kompetenz.",
          con: "Im Vordergrund stehen ausdrücklich die beiden Freunde und die Partnerin als äusseres Unterstützungsnetz (sozial)."
        }
      ],
      traps: {
        res_p: "Freunde und Partnerin gehören zum sozialen Umfeld (sozial), nicht zu inneren Persönlichkeitsmerkmalen.",
        c_ke_p: "Die Bereitschaft, ihn zu therapeutischen Übungsfahrten zu begleiten, wirkt nicht störungsaufrechterhaltend, sondern als soziale Ressource (K9)."
      }
    },
    {
      id: "kvt_res_s_02",
      fieldId: "res_s",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Nach dem Auszug ihrer Kinder fühlt sie sich abends oft allein.",
      statement: "Frau K. pflegt eine warme, verlässliche Beziehung zu ihrer Schwester in der Nachbarschaft und fühlt sich in ihrem wöchentlichen Chor herzlich eingebunden.",
      hint: "Ordne familiären Rückhalt und Vereinszugehörigkeit richtig ein.",
      whyRight: "Die verlässliche Beziehung zur Schwester und die Einbindung im Chor stellen tragfähige soziale Ressourcen dar (K9).",
      ranking: [
        {
          fieldId: "res_p",
          pct: 35,
          pro: "Das Singen im Chor verweist am Rande auf ein persönliches Interesse.",
          con: "Hervorgehoben werden die warme Beziehung zur Schwester und die herzliche Einbindung im Chor – also soziale Stützen im Umfeld."
        },
        {
          fieldId: "uf_soz",
          pct: 15,
          pro: "Bezieht sich ebenfalls auf das soziale Umfeld ausserhalb der Kernfamilie.",
          con: "K6 erfasst belastende Entstehungsfaktoren; tragfähige Kontakte gehören in K9 (soziale Ressourcen)."
        }
      ],
      traps: {
        uf_soz: "K6 sammelt Belastungs- und Risikofaktoren der Entstehung; tragfähige Kontakte für die Therapie gehören unter soziale Ressourcen (K9).",
        res_p: "Die Schwester und der Chor sind äussere soziale Stützen (sozial)."
      }
    },
    {
      id: "kvt_res_s_03",
      fieldId: "res_s",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium). Zu Hause drehen sich fast alle Gespräche um seine Noten.",
      statement: "Sein Grossvater lebt im selben Quartier, nimmt Timon ganz ohne Leistungsdruck an und bietet ihm einen geschützten Rückzugsort zum gemeinsamen Werken.",
      hint: "Welches Feld erfasst hilfreiche, entlastende Bezugspersonen im Umfeld?",
      whyRight: "Ein wohlwollender Grossvater ohne Leistungsdruck ist eine wertvolle soziale Ressource im familiären Umfeld (K9).",
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 25,
          pro: "Gehört zum familiären System rund um Timon.",
          con: "K6 familiär erfasst belastende Entstehungsbedingungen; der entlastende Grossvater ist ein Schutzfaktor bzw. eine soziale Ressource (K9)."
        },
        {
          fieldId: "res_p",
          pct: 20,
          pro: "Das Werken deutet auf ein mögliches eigenes Interesse hin.",
          con: "Kern der Aussage ist die verlässliche, druckfreie Bezugsperson im Umfeld (soziale Ressource)."
        }
      ],
      traps: {
        uf_fam: "K6 familiär beschreibt belastende Entstehungsbedingungen; der entlastende Grossvater ist eine nutzbare soziale Ressource (K9).",
        res_p: "Es wird eine unterstützende Bezugsperson aus dem Umfeld beschrieben (sozial)."
      }
    },
    {
      id: "kvt_res_s_04",
      fieldId: "res_s",
      difficulty: "ableiten",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Nach einer früheren Verwarnung suchte er das offene Gespräch mit seinem Vorgesetzten.",
      statement: "Sein Ausbildungsleiter reagierte lösungsorientiert, sicherte ihm bei regulärer Therapie die Stelle zu und ermöglicht flexible Randzeiten für Sitzungen.",
      hint: "Kann auch ein konstruktiver Arbeitgeber eine soziale Ressource in der Therapieplanung sein?",
      whyRight: "Die kooperative Haltung des Arbeitgebers (Stellensicherung und Zeitflexibilität) ist eine sehr konkrete soziale/institutionelle Ressource (K9).",
      ranking: [
        {
          fieldId: "af_akut",
          pct: 30,
          pro: "Das berufliche Umfeld war zuvor über die Verwarnung am Krisenauslöser beteiligt.",
          con: "Die Aussage beschreibt keinen aktuellen Stressor mehr, sondern konstruktive Rahmenbedingungen, die die Therapie tragen (soziale Ressource)."
        },
        {
          fieldId: "w1",
          pct: 20,
          pro: "Flexible Randzeiten erleichtern die praktische Umsetzung der Behandlung.",
          con: "Das Entgegenkommen des Betriebs ist eine bestehende Umweltressource, keine verhaltenstherapeutische Technik."
        }
      ],
      traps: {
        af_akut: "Die frühere Kündigungsandrohung war der Krisenauslöser (K8); die nun angebotene konstruktive Unterstützung für die Therapie ist eine soziale Ressource (K9).",
        w1: "Die Terminflexibilität des Betriebs ist eine äussere Ressource, keine therapeutische Methode."
      }
    },
    {
      id: "kvt_res_s_05",
      fieldId: "res_s",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Die Eltern waren lange überfordert und entschuldigten Lea oft vorschnell.",
      statement: "Trotz hoher eigener Belastung erscheinen die Eltern pünktlich zu allen Gesprächen und sind bereit, ihr eigenes Schutzverhalten kritisch zu reflektieren.",
      hint: "Vergleiche mit Folie 17 des Prüfungsbeispiels («Engagement der Eltern, genügend gute Erziehungskompetenzen»).",
      whyRight: "Genau wie auf Folie 17 des Prüfungsbeispiels zählt das Engagement und die Veränderungsbereitschaft der Eltern zu den sozialen Ressourcen (K9).",
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 40,
          pro: "Die Belastung und das frühere Schutzverhalten der Eltern spielen in der familiären Entstehung eine Rolle.",
          con: "Die Aussage betont ausdrücklich ihre aktuelle Kooperations- und Reflexionsbereitschaft – genau das bildet gemäss Folie 17 eine soziale Ressource."
        },
        {
          fieldId: "w2",
          pct: 30,
          pro: "Mit engagierten Eltern lässt sich gut psychoedukativ arbeiten (2. Welle).",
          con: "Es wird noch keine therapeutische Intervention beschrieben, sondern die mitgebrachte Bereitschaft der Bezugspersonen."
        },
        {
          fieldId: "bez_r",
          pct: 20,
          pro: "Hohe Bereitschaft erinnert an das Thema Veränderungsmotivation.",
          con: "K10 Rolle/Motivation beschreibt die Anpassung der Therapeut:innenrolle, nicht das elterliche Engagement."
        }
      ],
      traps: {
        uf_fam: "Die frühere Überbehütung gehört in K6; die aktuelle Kooperations- und Reflexionsbereitschaft der Eltern ist eine zentrale soziale Ressource (K9).",
        bez_r: "Hier wird das Engagement der Eltern beschrieben (soziale Ressource), nicht die therapeutische Rolle."
      }
    },
    {
      id: "kvt_res_s_06",
      fieldId: "res_s",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung). Seit Monaten sagt sie Einladungen ab und bleibt meist in der Wohnung.",
      statement: "Zwei ehemalige Kolleginnen melden sich trotz ihres Rückzugs weiterhin regelmässig telefonisch und haben ihr eine Mitarbeit im Quartiertreff angeboten.",
      hint: "Wohin gehören bestehende Kontaktangebote aus dem Umfeld?",
      whyRight: "Hartnäckig zugewandte frühere Kolleginnen und das konkrete Angebot zur Einbindung sind aktivierbare soziale Ressourcen (K9).",
      ranking: [
        {
          fieldId: "w1",
          pct: 35,
          pro: "Der Quartiertreff eignet sich später hervorragend für den verhaltenstherapeutischen Aktivitätsaufbau.",
          con: "Das Kontaktangebot besteht bereits im Umfeld als Ressource – erst ein therapeutisch geplanter Wochenplan wäre 1. Welle."
        },
        {
          fieldId: "c_le_p",
          pct: 30,
          pro: "Die Anrufe könnten wie eine wohlwollende Reaktion auf ihren Rückzug wirken.",
          con: "Die Kolleginnen belohnen nicht das Zurückziehen, sondern öffnen eine reale Brücke zurück in die Aktivität (soziale Ressource)."
        }
      ],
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
      context: "Herr M. (47 J., Kontrollzwänge). Bislang fotografiert er vor jedem Verlassen der Wohnung Herd und Türschloss.",
      statement: "Mittels Exposition mit Reaktionsverhinderung (ERP) verlässt Herr M. die Wohnung nach einmaligem Abschliessen ohne Foto-Kontrolle und bleibt bis zur deutlichen Angst-Habituation draussen.",
      hint: "Exposition, Reaktionsverhinderung und Habituation – welcher VT-Welle entspricht diese Methode?",
      whyRight: "Exposition mit Reaktionsverhinderung (ERP) zur Habituation und Löschung konditionierter Ängste ist eine Kernintervention der 1. Welle.",
      ranking: [
        {
          fieldId: "ther_ziel",
          pct: 45,
          pro: "Die Habituation der Angst klingt auch nach einem Behandlungsziel.",
          con: "Im Zentrum steht die konkret benannte verhaltenstherapeutische Methode (ERP mit festgelegtem Ablauf) – klar 1. Welle."
        },
        {
          fieldId: "w2",
          pct: 30,
          pro: "Exposition korrigiert indirekt auch Erwartungen über Gefahren.",
          con: "ERP mit klassischem Habituationsfokus basiert lerntheoretisch auf der 1. Welle, nicht auf sokratischer Umstrukturierung."
        },
        {
          fieldId: "w3",
          pct: 25,
          pro: "Das Aushalten der Angst berührt am Rande auch Akzeptanzprozesse.",
          con: "In der PS1-4-Systematik (Folie 18) zählt Exposition/Habituation eindeutig zur 1. Welle."
        }
      ],
      traps: {
        ther_ziel: "Hier wird eine konkrete psychotherapeutische Methode (ERP) beschrieben, die der 1. Welle zuzuordnen ist – nicht bloss das isolierte Behandlungsziel.",
        w2: "Kognitive Umstrukturierung gehört zur 2. Welle; Exposition mit Reaktionsverhinderung und Habituation ist klassisch 1. Welle.",
        w3: "Zwar erfordert Exposition auch Aushalten, ERP mit Habituationsziel zählt in der PS1-4-Systematik eindeutig zur 1. Welle."
      }
    },
    {
      id: "kvt_w1_02",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping). Abends kauft sie nach Push-Mitteilungen innert Sekunden auf Rechnung ein.",
      statement: "Im Rahmen einer Stimuluskontrolle werden alle Shopping-Apps und Kreditkartendaten gelöscht, Newsletter abbestellt und eine 48-Stunden-Sperrliste eingerichtet.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Stimuluskontrolle»).",
      whyRight: "Stimuluskontrolle (systematisches Entfernen oder Modifizieren äusserer Auslösereize) gehört gemäss Folie 18 eindeutig zur 1. Welle.",
      ranking: [
        {
          fieldId: "s_ext",
          pct: 35,
          pro: "Apps und Newsletter sind in der SORKC-Analyse äussere Auslösebedingungen.",
          con: "Hier wird nicht die Ausgangssituation analysiert, sondern deren gezielte therapeutische Veränderung geplant (Intervention 1. Welle)."
        },
        {
          fieldId: "ther_ziel",
          pct: 30,
          pro: "Die Massnahmen zielen auf weniger Spontankäufe.",
          con: "Die Aussage benennt konkrete verhaltenstherapeutische Eingriffe (Löschen, Sperrliste) – nicht das abstrakte Therapieziel."
        },
        {
          fieldId: "w2",
          pct: 15,
          pro: "Die 48-Stunden-Regel schafft zeitlichen Raum zum Nachdenken.",
          con: "Das Wirkprinzip ist die äussere Reiz- und Zugangsbeschränkung (1. Welle), keine kognitive Umstrukturierung."
        }
      ],
      traps: {
        ther_ziel: "Die Aussage benennt konkrete verhaltenstherapeutische Massnahmen (Stimuluskontrolle = 1. Welle), nicht das übergeordnete Behandlungsziel allein.",
        s_ext: "Das Vorhandensein der Apps in der Analyse war S-external; das gezielte therapeutische Entfernen ist eine Intervention der 1. Welle.",
        w2: "Es werden äussere Auslösebedingungen (Stimuli) modifiziert, nicht kognitive Bewertungen hinterfragt."
      }
    },
    {
      id: "kvt_w1_03",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Sobald die Kopfhaut kribbelt, wandert ihre Hand automatisch zu den Haaren.",
      statement: "Im Habit-Reversal- und Skillstraining übt Mira, beim ersten Kribbeln sofort eine konkurrierende motorische Handlung (Fäuste ballen oder Igelball kneten) einzusetzen.",
      hint: "Welcher Welle werden Habit-Reversal und konkretes Verhaltens-/Skillstraining zugeordnet?",
      whyRight: "Das systematische Einüben konkurrierender motorischer Alternativhandlungen (Habit Reversal / Skillstraining bei Drang) gehört gemäss Folie 18 zur 1. Welle.",
      ranking: [
        {
          fieldId: "w3",
          pct: 50,
          pro: "Der Begriff «Skillstraining» wird oft mit DBT assoziiert, die zur 3. Welle zählt.",
          con: "Im offiziellen ZHAW-Prüfungsbeispiel (Folie 18) ist verhaltensorientiertes Skillstraining gegen akuten Drang ausdrücklich der 1. Welle zugeordnet."
        },
        {
          fieldId: "ther_ziel",
          pct: 35,
          pro: "Konkurrierendes Verhalten reduziert langfristig das Haareausreissen.",
          con: "Beschrieben wird das konkrete Trainingsverfahren (Habit Reversal), nicht bloss das übergeordnete Ziel."
        }
      ],
      traps: {
        ther_ziel: "Es wird eine spezifische Trainingsmethode der 1. Welle benannt (Habit-Reversal / Skillstraining), nicht nur ein abstraktes Therapieziel.",
        w3: "DBT-Achtsamkeit oder Akzeptanz wäre 3. Welle; konkretes verhaltensorientiertes Skillstraining gegen akuten Drang wird in PS1-4 (Folie 18) der 1. Welle zugeordnet.",
        w2: "Der Ansatz setzt direkt am offenen motorischen Verhalten an, nicht an kognitiven Überzeugungen."
      }
    },
    {
      id: "kvt_w1_04",
      fieldId: "w1",
      difficulty: "direkt",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Nachts liegt sie oft stundenlang angespannt im Bett und starrt auf den Wecker.",
      statement: "Frau K. wendet Schlaf-Stimuluskontrolle an (verlässt das Bett nach 20 Minuten Wachliegen, entfernt den Wecker) und trainiert abends Progressive Muskelrelaxation (PMR).",
      hint: "Rekonditionierung des Bettes und physiologische Entspannung (PMR) – welche Welle?",
      whyRight: "Stimuluskontrolle (klassische Konditionierung) und Progressive Muskelrelaxation zur direkten Arousal-Reduktion sind typische Interventionen der 1. Welle.",
      ranking: [
        {
          fieldId: "w3",
          pct: 35,
          pro: "Abendliche Entspannungsübungen werden manchmal mit Achtsamkeit verwechselt.",
          con: "PMR zielt auf direkte physiologische Muskelentspannung und Bett-Stimuluskontrolle auf Konditionierung – beides ist klassisch 1. Welle."
        },
        {
          fieldId: "ther_ziel",
          pct: 30,
          pro: "Ziel ist indirekt wieder besseres Einschlafen.",
          con: "Hier stehen die beiden konkreten Methoden (Stimuluskontrolle & PMR) im Vordergrund."
        }
      ],
      traps: {
        ther_ziel: "Stimuluskontrolle und PMR sind konkrete verhaltenstherapeutische Methoden der 1. Welle, nicht das Feld Behandlungsziel.",
        w3: "Achtsamkeitsmeditation wäre 3. Welle; PMR und verhaltenstherapeutische Schlaf-Stimuluskontrolle gehören zur 1. Welle.",
        w2: "Es geht hier nicht um kognitive Umstrukturierung nächtlicher Gedanken, sondern um Konditionierung und Körperentspannung."
      }
    },
    {
      id: "kvt_w1_05",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung). Seit dem Wegfall ihrer Arbeitsroutine fehlt ihr jede Tagesstruktur.",
      statement: "Mit einem Wochenplan und gezielter Selbstverstärkung plant Frau S. täglich zwei kleine angenehme Aktivitäten ein und protokolliert danach ihre Stimmung.",
      hint: "Verhaltensaktivierung nach Lewinsohn basiert auf operanter Verstärkung – welche Welle?",
      whyRight: "Der systematische Aktivitätsaufbau zur Erhöhung der Verstärkerrate (Verhaltensaktivierung nach Lewinsohn) stammt aus der lerntheoretischen 1. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 45,
          pro: "Das Stimmungsprotokoll und positive Erfahrungen stärken auch das Selbstbild (Nähe zur Ressourcenaktivierung, Folie 18).",
          con: "Der Wochenplan mit systematischer Selbstverstärkung folgt primär dem operanten Verstärkerprinzip der Verhaltensaktivierung = 1. Welle."
        },
        {
          fieldId: "w3",
          pct: 35,
          pro: "Angenehme Aktivitäten können später auch an persönlichen Werten (ACT) ausgerichtet werden.",
          con: "Hier geht es nicht um Werteklärung, sondern um operante Verstärkungsraten über einen strukturierten Wochenplan."
        },
        {
          fieldId: "ther_ziel",
          pct: 25,
          pro: "Mehr Tagesstruktur ist ein erwünschtes Ergebnis.",
          con: "Im Fokus steht die konkrete Methode (Wochenplan + Selbstverstärkung)."
        }
      ],
      traps: {
        ther_ziel: "Im Vordergrund steht die konkrete Methode (Wochenplan + Selbstverstärkung = 1. Welle), nicht die blosse Zielformulierung.",
        w2: "Ressourcenaktivierung über Selbstwertkognitionen wäre 2. Welle; gezielter Aktivitätsaufbau zur Erhöhung positiver Verstärker ist 1. Welle.",
        res_s: "Der Wochenplan ist eine gezielte therapeutische Intervention, keine blosse Bestandsaufnahme."
      }
    },
    {
      id: "kvt_w1_06",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Nach kardiologischer Freigabe soll die Angst vor normalem Herzklopfen abgebaut werden.",
      statement: "In der Sitzung erzeugt Herr R. durch zügiges Treppensteigen gezielt Herzklopfen und lässt die Reaktion abklingen, ohne den Puls zu tasten oder abzubrechen.",
      hint: "Gezieltes Hervorrufen von Körperreizen ohne Sicherheitsverhalten (Habituation) – welche Welle?",
      whyRight: "Interozeptive Exposition mit Abbau von Sicherheitsverhalten zur Habituation und Löschung konditionierter Angstreaktionen gehört zur 1. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 55,
          pro: "Eine körperliche Provokation kann auch als Verhaltensexperiment zum Testen der Infarkt-Hypothese (2. Welle) eingesetzt werden.",
          con: "Hier wird keine kognitive Vorhersage explizit formuliert und geprüft, sondern das Abklingen ohne Sicherheitsverhalten (Habituation/Löschung) geübt = 1. Welle."
        },
        {
          fieldId: "r_phy",
          pct: 20,
          pro: "Herzklopfen ist ein körperliches Symptom.",
          con: "Es handelt sich um eine geplante therapeutische Übung in der Sitzung, nicht um die spontane Problemreaktion."
        }
      ],
      traps: {
        ther_ziel: "Hier wird die konkrete Konfrontationsübung (interozeptive Exposition) beschrieben – das gehört zur 1. Welle.",
        w2: "Wird der Fokus primär auf Habituation und Löschung ohne Sicherheitsverhalten gelegt, zählt die Exposition zur 1. Welle (als gezieltes Hypothesenprüfen wäre sie ein Verhaltensexperiment der 2. Welle).",
        r_phy: "Es handelt sich um eine geplante therapeutische Übung, nicht um die spontane Problemsituation."
      }
    },
    {
      id: "kvt_w1_07",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). In Besprechungen senkt sie den Blick und spricht kaum hörbar.",
      statement: "In strukturierten Rollenspielen mit Videofeedback trainiert Nadia konkretes Blickkontakthalten, eine tragfähige Stimme und kurze Wortmeldungen.",
      hint: "Einüben offener sozialer Verhaltensweisen über Rollenspiel und Feedback – welche Welle?",
      whyRight: "Kompetenz- und Selbstsicherheitstraining über Verhaltensübungen, Rollenspiele und konkretes Feedback gehört zu den verhaltensorientierten Verfahren der 1. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 45,
          pro: "Videofeedback kann nebenbei auch verzerrte Selbstwahrnehmungen korrigieren.",
          con: "Im Zentrum steht das direkte verhaltensnahe Einüben offener Fertigkeiten (Blickkontakt, Stimme, Wortmeldung) via Rollenspiel = 1. Welle."
        },
        {
          fieldId: "ther_ziel",
          pct: 30,
          pro: "Sicheres Auftreten ist langfristig angestrebt.",
          con: "Rollenspiel und Videofeedback benennen die konkrete Methode, nicht nur das Behandlungsziel."
        }
      ],
      traps: {
        ther_ziel: "Rollenspiel und Videofeedback benennen konkrete Verfahren der 1. Welle, nicht das Behandlungsziel allein.",
        w2: "Hier steht der konkrete Verhaltensaufbau (Blickkontakt, Stimme, Üben) im Zentrum, nicht das sokratische Hinterfragen von Grundannahmen.",
        bez_m: "Das Rollenspiel ist eine spezifische Trainingsmethode (K9), keine generelle Haltung der Beziehungsgestaltung (K10)."
      }
    },
    {
      id: "kvt_w1_08",
      fieldId: "w1",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Bislang darf sie an Fehltagen unbegrenzt Serien schauen, während Schulbesuch kaum gewürdigt wird.",
      statement: "Für die gestufte Rückkehr in die Schule wird zu Hause ein Kontingenzplan vereinbart: Tagsüber entfallen Unterhaltungsmedien bei Fehlen, jeder besuchte Halbtag wird unmittelbar belohnt.",
      hint: "Kontingenzmanagement (operante Verstärkungspläne) und gestufte Konfrontation – welche Welle?",
      whyRight: "Operantes Kontingenzmanagement (gezielte Umstellung von Verstärkungsbedingungen) und gestufte Konfrontation sind klassische Verfahren der 1. Welle.",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 35,
          pro: "Es geht ausdrücklich um unmittelbare positive Konsequenzen durch die Eltern.",
          con: "K3 beschreibt bestehende aufrechterhaltende Folgen im Problemverhalten – hier wird die Verstärkung therapeutisch umgestellt (1. Welle)."
        },
        {
          fieldId: "w2",
          pct: 30,
          pro: "Eltern werden in die Umsetzung einbezogen.",
          con: "Anders als bei psychoedukativer Elternberatung (2. Welle) liegt der Wirkmechanismus hier direkt im operanten Verstärkungsplan (1. Welle)."
        }
      ],
      traps: {
        ther_ziel: "Die Aussage beschreibt den konkreten operanten Verstärkungsplan (1. Welle), nicht bloss das übergeordnete Therapieziel.",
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
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Ihre zentrale Angst kreist um die Überzeugung, bei kleinster Unsicherheit als inkompetent zu gelten.",
      statement: "Im sokratischen Dialog prüft Nadia gemeinsam mit der Therapeut:in Belege und Gegenbelege für den Satz «Wenn ich unsicher wirke, halten mich alle für unfähig».",
      hint: "Sokratischer Dialog und Überprüfen von Grundannahmen – welche VT-Welle?",
      whyRight: "Das gezielte Hinterfragen und Realitätsprüfen dysfunktionaler Gedanken und Grundannahmen (Beck / Ellis) ist der Kern der 2. Welle.",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 45,
          pro: "Der zitierte Satz ist inhaltlich eine dysfunktionale Grundannahme.",
          con: "Die Aussage beschreibt nicht bloss das Vorhandensein der Grundannahme (K4), sondern deren therapeutische Bearbeitung im sokratischen Dialog (2. Welle)."
        },
        {
          fieldId: "w3",
          pct: 25,
          pro: "Beide Wellen arbeiten mit belastenden Gedanken.",
          con: "Die 3. Welle fördert Abstand/Defusion statt inhaltlicher Prüfung; das Abwägen von Belegen und Gegenbelegen ist klassisch 2. Welle."
        }
      ],
      traps: {
        ther_ziel: "Sokratischer Dialog und Realitätsprüfung sind konkrete kognitive Methoden der 2. Welle, nicht das isolierte Behandlungsziel.",
        w3: "Die 3. Welle zielt auf Akzeptanz und Defusion (Abstand statt inhaltliche Korrektur); das inhaltliche Überprüfen auf Realitätsgehalt ist klassisch 2. Welle.",
        o_ga: "Die Grundannahme allein wäre K4; das therapeutische Hinterfragen ist eine Intervention der 2. Welle."
      }
    },
    {
      id: "kvt_w2_02",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Schon kleine Fehler beim Schreiben wertet er als totales Scheitern.",
      statement: "Mittels strukturiertem Gedankenprotokoll entkatastrophisiert Jonas sein Schwarz-Weiss-Denken («Entweder makellos oder Totalversager») und entwickelt realistischere Alternativgedanken.",
      hint: "Arbeit an kognitiven Verzerrungen (Schwarz-Weiss-Denken) mit Gedankenprotokoll – welche Welle?",
      whyRight: "Das Identifizieren und Korrigieren kognitiver Verzerrungen mittels Gedankenprotokoll gehört direkt zur 2. Welle.",
      ranking: [
        {
          fieldId: "ther_ziel",
          pct: 35,
          pro: "Realistischere Gedanken bilden auch ein erwünschtes Zwischenziel.",
          con: "Die konkrete Technik (Gedankenprotokoll + Entkatastrophisierung) steht im Vordergrund = 2. Welle."
        },
        {
          fieldId: "w3",
          pct: 25,
          pro: "Achtsame Distanzierung bearbeitet ebenfalls Perfektionismusgedanken.",
          con: "Hier wird die Denkverzerrung inhaltlich entkräftet und umformuliert – genau das unterscheidet die 2. von der 3. Welle."
        }
      ],
      traps: {
        ther_ziel: "Entkatastrophisierung und Gedankenprotokoll sind konkrete Interventionen der 2. Welle, kein isoliertes Behandlungsziel.",
        w1: "Ein Gedankenprotokoll zur Korrektur von Denkverzerrungen ist eine kognitive Intervention (2. Welle), keine reine Verhaltensübung.",
        w3: "Es geht um das inhaltliche Entkräften einer Denkverzerrung (2. Welle), nicht um achtsames Vorbeiziehenlassen (3. Welle)."
      }
    },
    {
      id: "kvt_w2_03",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste). Sie versteht zunächst nicht, warum ihr ständiges Beobachten von Körperempfindungen die Angst immer weiter anheizt.",
      statement: "Anhand eines individuellen Erklärungsmodells erfolgt Psychoedukation zum Teufelskreis der Krankheitsangst und zur selektiven Aufmerksamkeitslenkung.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Psychoedukation um Problemeinsicht und Bewusstsein zu stärken»).",
      whyRight: "Psychoedukation zum kognitiv-emotionalen Störungsmodell wird im PS1-4-Schema (Folie 18) explizit der 2. Welle zugeordnet.",
      ranking: [
        {
          fieldId: "w1",
          pct: 35,
          pro: "Erklärungsmodelle werden oft auch vor einer 1.-Welle-Exposition erstellt.",
          con: "Im ZHAW-Prüfungsbeispiel (Folie 18) steht Psychoedukation zur Stärkung von Problemeinsicht ausdrücklich unter den kognitiven Interventionen der 2. Welle."
        },
        {
          fieldId: "ther_ziel",
          pct: 30,
          pro: "Mehr Einsicht in den Teufelskreis wäre ein mögliches Teilziel.",
          con: "Benannt wird das konkrete Verfahren (Psychoedukation anhand eines Erklärungsmodells), nicht nur das Ziel."
        }
      ],
      traps: {
        ther_ziel: "Psychoedukation anhand eines Erklärungsmodells ist eine benannte Intervention der 2. Welle (Folie 18), nicht bloss das Ziel.",
        w1: "Im offiziellen Prüfungsbeispiel (Folie 18) steht Psychoedukation klar unter den kognitiven Interventionen der 2. Welle.",
        bez_r: "Psychoedukation vermittelt Störungswissen (K9 2. Welle) und ist nicht mit der Motivationsrolle in K10 zu verwechseln."
      }
    },
    {
      id: "kvt_w2_04",
      fieldId: "w2",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Er fühlt sich zu 100 Prozent verantwortlich, falls im Mehrfamilienhaus je ein Brand ausbrechen sollte.",
      statement: "Mit der Kuchenstück-Technik verteilt Herr M. grafisch, welche anderen Faktoren neben ihm selbst zu einem allfälligen Wohnungsbrand beitragen würden.",
      hint: "Grafische Relativierung einer überhöhten Verantwortungsannahme – welche Welle?",
      whyRight: "Die Kuchenstück-Technik zur gezielten Modifikation überhöhter Verantwortlichkeitskognitionen ist eine klassische kognitive Intervention der 2. Welle.",
      ranking: [
        {
          fieldId: "w1",
          pct: 25,
          pro: "Beide Ansätze werden häufig in der Zwangstherapie kombiniert.",
          con: "Hier wird nicht exponiert, sondern eine verzerrte Verantwortungszuschreibung kognitiv relativiert (2. Welle)."
        },
        {
          fieldId: "ther_ziel",
          pct: 25,
          pro: "Realistischere Verantwortungsverteilung ist das angestrebte Ergebnis.",
          con: "Die Kuchenstück-Technik benennt explizit die kognitive Methode der 2. Welle."
        }
      ],
      traps: {
        ther_ziel: "Die Kuchenstück-Technik ist eine konkrete kognitive Methode (2. Welle), nicht die Formulierung des Behandlungsziels.",
        w1: "Hier wird nicht exponiert, sondern eine kognitive Grundannahme über Verantwortung gezielt umstrukturiert (2. Welle).",
        w3: "Es handelt sich um eine kognitive Korrekturtechnik nach Beck/Salkovskis (2. Welle), nicht um Akzeptanz- oder Achtsamkeitsarbeit."
      }
    },
    {
      id: "kvt_w2_05",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Sie sagt voraus, dass das Team sie sofort auslacht, wenn sie im Meeting kurz stockt.",
      statement: "In einem gezielten Verhaltensexperiment baut Nadia in einer Besprechung bewusst eine kurze Denkpause ein und überprüft danach empirisch ihre Katastrophen-Vorhersage.",
      hint: "Warum gehört ein hypothesenprüfendes Verhaltensexperiment in die 2. Welle statt in die 1. Welle?",
      whyRight: "Obwohl Verhalten gezeigt wird, dient das Verhaltensexperiment primär dem empirischen Testen und Widerlegen einer kognitiven Vorhersage (nicht blosser Habituation) – daher 2. Welle.",
      ranking: [
        {
          fieldId: "w1",
          pct: 65,
          pro: "Nadia setzt sich aktiv einer gefürchteten Situation aus – das ähnelt einer verhaltenstherapeutischen Exposition (1. Welle).",
          con: "Entscheidend für die Prüfungsabgrenzung: Der Fokus liegt ausdrücklich auf der empirischen Hypothesenprüfung einer Vorhersage (kognitives Verhaltensexperiment = 2. Welle), nicht auf Habituation."
        },
        {
          fieldId: "ther_ziel",
          pct: 25,
          pro: "Die Erfahrung soll längerfristig ihre Sicherheit im Meeting stärken.",
          con: "Es wird ein konkret geplantes Experiment als Methode beschrieben, kein abstraktes Ziel."
        }
      ],
      traps: {
        ther_ziel: "Das Verhaltensexperiment ist die therapeutische Intervention (2. Welle), nicht das isolierte Behandlungsziel.",
        w1: "Reine Exposition mit Habituationsziel ist 1. Welle; ein Verhaltensexperiment zur gezielten Überprüfung einer kognitiven Hypothese gehört zur 2. Welle!",
        w3: "Der Fokus liegt auf der kognitiven Erwartungskorrektur (2. Welle), nicht auf Defusion oder Werteorientierung."
      }
    },
    {
      id: "kvt_w2_06",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Ihren eigenen Wert bemisst sie bislang ausschliesslich an geleisteten Überstunden.",
      statement: "Durch systematische Ressourcenaktivierung erarbeitet Frau B. in den Sitzungen eine realistische Selbstwertbilanz jenseits reiner Arbeitsleistung.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels: Welcher Welle wird «Ressourcenaktivierung» dort zugeordnet?",
      whyRight: "Wie auf Folie 18 des Prüfungsbeispiels werden Ressourcenaktivierung und die kognitive Neuausrichtung des Selbstwerts der 2. Welle zugeordnet.",
      ranking: [
        {
          fieldId: "res_p",
          pct: 55,
          pro: "Das Stichwort «Ressourcen» verweist auf vorhandene Stärken der Klientin.",
          con: "Die blosse Bestandsaufnahme wäre K9 personale Ressourcen – hier wird jedoch die aktive therapeutische Intervention «Ressourcenaktivierung» + Selbstwertbilanz (Folie 18: 2. Welle) geplant."
        },
        {
          fieldId: "w3",
          pct: 35,
          pro: "Sich jenseits von Leistung zu definieren, berührt auch persönliche Werte.",
          con: "Das Erstellen einer realistischen Selbstwertbilanz arbeitet kognitiv-umstrukturierend (2. Welle)."
        }
      ],
      traps: {
        ther_ziel: "Ressourcenaktivierung und Selbstwertbilanz sind konkrete Interventionen der 2. Welle (Folie 18), nicht nur ein allgemeines Therapieziel.",
        res_p: "Die blosse Auflistung von Stärken ist K9 personale Ressourcen; die gezielte therapeutische Intervention «Ressourcenaktivierung» gehört laut Folie 18 in die 2. Welle.",
        w3: "Die Arbeit an einer realistischen Selbstwertbilanz ist kognitiv-umstrukturierend (2. Welle)."
      }
    },
    {
      id: "kvt_w2_07",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Neutrale Rückfragen seiner Partnerin deutet er blitzschnell als bewusste Respektlosigkeit.",
      statement: "Marco trainiert strukturiertes Problemlösen und kognitives Perspektivenwechseln, indem er vor einer Reaktion systematisch harmlosere Alternativerklärungen für Bemerkungen sammelt.",
      hint: "Perspektivenwechsel gegen feindselige Attributionen und Problemlösetraining – welche Welle?",
      whyRight: "Reattributionstraining (alternative Erklärungen prüfen) und kognitives Problemlösetraining gehören klassisch zur 2. Welle.",
      ranking: [
        {
          fieldId: "w1",
          pct: 40,
          pro: "Strukturiertes Training neuer Reaktionsschritte hat auch eine verhaltensnahe Komponente.",
          con: "Der zentrale Ansatzpunkt liegt in der kognitiven Umdeutung (Reattribution / Perspektivenwechsel) – klar 2. Welle."
        },
        {
          fieldId: "w3",
          pct: 30,
          pro: "Innezuhalten vor einer Reaktion berührt am Rande auch Achtsamkeit.",
          con: "Es geht um das aktive inhaltliche Korrigieren verzerrter Zuschreibungen (2. Welle), nicht um nicht-bewertendes Beobachten."
        }
      ],
      traps: {
        ther_ziel: "Problemlösetraining und Perspektivenwechsel sind konkrete kognitive Verfahren (2. Welle), nicht bloss das Behandlungsziel.",
        w1: "Hier wird kognitiv an alternativen Deutungen und Problemlöseschritten gearbeitet (2. Welle), nicht über klassische Konditionierung.",
        w3: "Es geht um die inhaltliche Korrektur einer verzerrten Zuschreibung (2. Welle), nicht blosses achtsames Beobachten."
      }
    },
    {
      id: "kvt_w2_08",
      fieldId: "w2",
      difficulty: "ableiten",
      context: "Timon (15 J., Leistungsdruck im Gymnasium). Seine Eltern reagieren auf schwächere Prüfungen bislang mit strengen Lernkontrollen.",
      statement: "Die Eltern werden über Psychoedukation und Beratung einbezogen, um einen druckentlastenden, hilfreichen Umgang mit schulischen Rückschlägen zu entwickeln.",
      hint: "Schau auf Folie 18 des Prüfungsbeispiels: Wo steht «mehr Unterstützung durch Eltern im Umgang mit dem Problemverhalten»?",
      whyRight: "Genau wie auf Folie 18 des Prüfungsbeispiels wird die psychoedukative Elternunterstützung im Umgang mit der Symptomatik den kognitiv-edukativen Interventionen der 2. Welle zugeordnet.",
      ranking: [
        {
          fieldId: "res_s",
          pct: 50,
          pro: "Die Mitarbeit der Eltern berührt das soziale Umfeld als mögliche Ressource.",
          con: "Es wird kein bereits bestehender Schutzfaktor beschrieben, sondern eine geplante therapeutische Intervention (Eltern-Psychoedukation = Folie 18, 2. Welle)."
        },
        {
          fieldId: "w1",
          pct: 35,
          pro: "Verändertes Elternverhalten beeinflusst auch die Verstärkungsbedingungen zu Hause.",
          con: "Die Intervention setzt auf Einsicht, Verständnis und kommunikative Beratung (2. Welle), nicht auf einen operanten Token-Plan."
        }
      ],
      traps: {
        ther_ziel: "Psychoedukation und Elternberatung benennen die therapeutische Intervention (2. Welle), nicht nur das angestrebte Ziel.",
        res_s: "Das geplante therapeutische Elterncoaching ist eine Intervention (2. Welle), nicht bloss eine bereits gegebene Ressource.",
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
      context: "Céline (25 J., Krankheitsängste). Selbst nach ärztlicher Entwarnung drängt sich immer wieder der Gedanke an eine schwere Krankheit auf.",
      statement: "In einer ACT-Übung zur kognitiven Defusion benennt Céline den Satz «Ich habe eine unentdeckte Krankheit» als blossen Gedanken und lässt ihn wie eine Wolke weiterziehen.",
      hint: "Kognitive Defusion, Achtsamkeit und Abstand statt inhaltlichem Streit – welche Welle?",
      whyRight: "Kognitive Defusion und achtsame Distanzierung von Gedanken (ACT) sind Paradebeispiele für die 3. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 40,
          pro: "Auch die 2. Welle arbeitet gezielt mit belastenden Angstgedanken.",
          con: "Die 2. Welle prüft den Wahrheitsgehalt des Gedankens – Defusion verändert die Beziehung zum Gedanken (Abstand statt Diskussion) = 3. Welle."
        },
        {
          fieldId: "ther_ziel",
          pct: 25,
          pro: "Abstand zu Gedanken ist langfristig auch ein Therapieziel.",
          con: "Hier wird eine konkrete ACT-Methode (Defusionsübung) beschrieben."
        }
      ],
      traps: {
        ther_ziel: "Hier wird die spezifische ACT-Übung (kognitive Defusion) als Methode der 3. Welle beschrieben, nicht das Behandlungsziel allein.",
        w2: "Die 2. Welle würde den Gedanken inhaltlich auf Wahrheitsgehalt prüfen; die 3. Welle verändert die Beziehung zum Gedanken (Defusion/Distanzierung).",
        w1: "Es handelt sich nicht um Exposition oder Konditionierung, sondern um Achtsamkeit und Defusion (3. Welle)."
      }
    },
    {
      id: "kvt_w3_02",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Sobald nach Feierabend Suchtdruck aufkommt, kämpft er innerlich dagegen an oder trinkt sofort.",
      statement: "Mit «Urge Surfing» übt Tobias, aufkommenden Suchtdruck wie eine Welle neugierig und nicht-bewertend zu beobachten, bis er von selbst wieder abebbt.",
      hint: "Wohin gehört nicht-bewertendes Beobachten und Akzeptieren von Drang («Urge Surfing»)?",
      whyRight: "Urge Surfing basiert auf Achtsamkeit und Akzeptanz unangenehmer innerer Zustände und gehört eindeutig zur 3. Welle.",
      ranking: [
        {
          fieldId: "w1",
          pct: 45,
          pro: "Das Aushalten von Suchtdruck ohne Konsum führt indirekt auch zu Habituation (1. Welle).",
          con: "Der zentrale Wirkmechanismus von Urge Surfing ist das achtsame, nicht-bewertende Beobachten und Akzeptieren – klar 3. Welle."
        },
        {
          fieldId: "ther_ziel",
          pct: 25,
          pro: "Drang aushalten zu können, ist ein erwünschtes Ziel.",
          con: "Urge Surfing benennt ausdrücklich die konkrete Achtsamkeitsmethode."
        }
      ],
      traps: {
        ther_ziel: "Urge Surfing ist eine konkrete Achtsamkeits- und Akzeptanzintervention (3. Welle), nicht das isolierte Feld Behandlungsziel.",
        w1: "Ablenkung oder Stimuluskontrolle wären 1. Welle; achtsam-akzeptierendes «Mitschwimmen» ohne Kampf ist 3. Welle.",
        w2: "Der Suchtdruck wird nicht kognitiv wegdiskutiert, sondern achtsam akzeptiert (3. Welle)."
      }
    },
    {
      id: "kvt_w3_03",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung). Ohne ihren Beruf fragt sie sich, wofür sie morgens überhaupt aufstehen soll.",
      statement: "In der ACT-Werteklärung arbeitet Frau S. heraus, wofür sie im neuen Lebensabschnitt stehen möchte (Verbundenheit, Kreativität), und richtet konkrete Handlungsschritte daran aus.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Orientierung an eigenen Werten»).",
      whyRight: "Werteklärung und engagiertes Handeln nach ACT sind gemäss Folie 18 zentrale Interventionen der 3. Welle.",
      ranking: [
        {
          fieldId: "ther_ziel",
          pct: 50,
          pro: "Persönliche Lebenswerte klingen stark nach übergeordneten Therapiezielen.",
          con: "Die Aussage benennt explizit die therapeutische Methode («ACT-Werteklärung» mit Ableitung von Schritten) = 3. Welle."
        },
        {
          fieldId: "w1",
          pct: 35,
          pro: "Konkrete Handlungsschritte erinnern an Verhaltensaktivierung (1. Welle).",
          con: "Massgebend ist hier die sinnstiftende Werteorientierung nach ACT (3. Welle), nicht ein operanter Verstärkerplan."
        }
      ],
      traps: {
        ther_ziel: "Werteklärung nach ACT benennt die konkrete therapeutische Methode (3. Welle), nicht bloss ein abstraktes Behandlungsziel.",
        w1: "Im Gegensatz zu reinem Aktivitätsaufbau nach Verstärkerprinzip (1. Welle) steht hier die sinnstiftende Werteorientierung (ACT, 3. Welle) im Mittelpunkt.",
        w2: "Es geht nicht um kognitive Umstrukturierung einer Denkverzerrung, sondern um persönliche Lebenswerte (3. Welle)."
      }
    },
    {
      id: "kvt_w3_04",
      fieldId: "w3",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Nach jedem Rückfall beschimpft sie sich stundenlang selbst.",
      statement: "Mit Übungen aus der Compassion-Focused Therapy lernt Mira, auf Scham nach einem Rückfall nicht mit Selbsthass, sondern mit einer mitfühlenden inneren Stimme zu reagieren.",
      hint: "Selbstmitgefühl (CFT / Mindful Self-Compassion) – welcher VT-Welle gehört das an?",
      whyRight: "Die gezielte Kultivierung von Selbstmitgefühl (Compassion-Focused Therapy) ist ein etablierter Ansatz der 3. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 40,
          pro: "Eine neue innere Stimme erinnert oberflächlich an Selbstverbalisation (2. Welle).",
          con: "CFT arbeitet nicht mit rationalen Gegenbeweisen, sondern mit emotionalem Mitgefühl und Akzeptanz gegenüber eigenem Leid = 3. Welle."
        },
        {
          fieldId: "bez_r",
          pct: 25,
          pro: "Wohlwollender Umgang mit Scham berührt das Thema Validierung.",
          con: "Validierung durch die Therapeut:in gehört in K10; Selbstmitgefühl als geübte Klient:innen-Methode gehört in K9 (3. Welle)."
        }
      ],
      traps: {
        ther_ziel: "Compassion-Focused Therapy ist ein spezifisches Verfahren der 3. Welle, kein isoliertes Behandlungsziel.",
        w2: "Statt rationaler Gegenbeweise (2. Welle) steht hier eine mitfühlende, akzeptierende Haltung gegenüber eigenem Leid im Zentrum (3. Welle).",
        bez_r: "Validierung durch die Therapeut:in wäre K10; das gezielte Einüben von Selbstmitgefühl als Therapiemethode gehört in K9 (3. Welle)."
      }
    },
    {
      id: "kvt_w3_05",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Je krampfhafter sie versucht, sofort einzuschlafen, desto wacher wird sie.",
      statement: "Statt gegen das nächtliche Wachliegen anzukämpfen, übt Frau K. radikale Akzeptanz: Sie nimmt Wachphasen ohne innere Gegenwehr an und lenkt ihre Aufmerksamkeit achtsam auf den Atem.",
      hint: "Aufgeben des inneren Kampfes zugunsten bewusster Akzeptanz – 1., 2. oder 3. Welle?",
      whyRight: "Radikale Akzeptanz und das Loslassen von Kontrollkämpfen über nicht erzwingbare innere Zustände sind Kernprinzipien der 3. Welle (DBT/ACT).",
      ranking: [
        {
          fieldId: "w1",
          pct: 35,
          pro: "Atemlenkung wird gelegentlich mit klassischen Entspannungsverfahren (1. Welle) verwechselt.",
          con: "Entscheidend ist nicht physiologisches Herunterregulieren auf Knopfdruck, sondern radikale Akzeptanz und achtsames Loslassen des Kampfes = 3. Welle."
        },
        {
          fieldId: "w2",
          pct: 25,
          pro: "Verändert indirekt auch den Druck im Denken.",
          con: "Es wird kein Gedanke logisch widerlegt, sondern eine akzeptierende innere Haltung kultiviert."
        }
      ],
      traps: {
        ther_ziel: "Radikale Akzeptanz und Atemachtsamkeit benennen das spezifische Verfahren der 3. Welle, nicht das Feld Behandlungsziel.",
        w1: "Das Verlassen des Bettes nach 20 Minuten wäre Stimuluskontrolle (1. Welle); das innere Loslassen des Kampfes durch Akzeptanz ist 3. Welle.",
        w2: "Es wird kein Gedanke logisch widerlegt, sondern eine akzeptierende Haltung kultiviert (3. Welle)."
      }
    },
    {
      id: "kvt_w3_06",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Hinter seiner Wut verbirgt sich meist ein rasch gekränkter, verletzlicher Anteil.",
      statement: "In einem schematherapeutischen Stuhldialog unterscheidet Marco seinen «wütenden Beschützer-Modus» vom «verletzten Kind-Modus» und spricht aus dem «gesunden Erwachsenen» für sich.",
      hint: "Welcher Welle der Verhaltenstherapie wird die Schematherapie mit Modus- und Stuhlarbeit zugeordnet?",
      whyRight: "Die Schematherapie (Young) mit erlebnisorientierter Modus- und Stuhlarbeit zählt zu den zentralen Verfahren der 3. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 50,
          pro: "Der Begriff «Schema» stammt historisch auch aus Becks kognitiver Therapie (2. Welle).",
          con: "Die emotions- und erlebnisorientierte Modus- und Stuhlarbeit nach Young ist klar ein integratives Verfahren der 3. Welle."
        },
        {
          fieldId: "bez_m",
          pct: 25,
          pro: "Schematherapie betont auch eine warme Beziehungsgestaltung.",
          con: "Der Stuhldialog ist eine spezifische therapeutische Intervention (K9 3. Welle), nicht die allgemeine Beziehungshaltung (K10)."
        }
      ],
      traps: {
        ther_ziel: "Schematherapeutische Modus- und Stuhlarbeit ist eine konkrete Intervention der 3. Welle, kein isoliertes Behandlungsziel.",
        w2: "Während klassische kognitive Schemata nach Beck (2. Welle) rational hinterfragt werden, gehört die emotions- und modusorientierte Schematherapie (Stuhldialog) zur 3. Welle.",
        bez_m: "Stuhldialoge zur Modusarbeit sind eine spezifische Methode der Therapieplanung (K9 3. Welle), nicht die allgemeine Beziehungshaltung (K10)."
      }
    },
    {
      id: "kvt_w3_07",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Er wartet bislang vergeblich darauf, sich vor dem Lernen völlig sicher und zweifelsfrei zu fühlen.",
      statement: "In einer Bereitschaftsübung (Willingness) trainiert Jonas, das unangenehme Gefühl von Unvollkommenheit bewusst «mit an den Schreibtisch zu nehmen», statt auf dessen Verschwinden zu warten.",
      hint: "Psychische Flexibilität und Handeln MIT statt OHNE unangenehme Gefühle – welche Welle?",
      whyRight: "Psychische Flexibilität und Bereitschaft (Willingness), trotz unangenehmer Gefühle wertegeleitet zu handeln, stammen direkt aus der ACT (3. Welle).",
      ranking: [
        {
          fieldId: "w1",
          pct: 40,
          pro: "Das Anfangen trotz Unbehagen hat Ähnlichkeit mit Verhaltensaktivierung oder Exposition.",
          con: "Ziel ist nicht das Wegüben der Angst (Habituation), sondern die innere Bereitschaft, Gefühle anzunehmen und dennoch zu handeln = 3. Welle."
        },
        {
          fieldId: "w2",
          pct: 30,
          pro: "Wendet sich gegen den Perfektionismus beim Lernen.",
          con: "Die 2. Welle korrigiert Gedanken zur Symptomreduktion; die 3. Welle fördert Handlungsfähigkeit trotz anwesender Gefühle."
        }
      ],
      traps: {
        ther_ziel: "Willingness nach ACT ist eine spezifische Methode der 3. Welle, nicht bloss die Formulierung des Therapieziels.",
        w2: "Die 2. Welle versucht, unangenehme Gefühle durch veränderte Gedanken zu reduzieren; die 3. Welle fördert Handlungsfähigkeit trotz anwesender Gefühle.",
        w1: "Hier geht es nicht um Stimuluskontrolle, sondern um eine veränderte innere Haltung (Akzeptanz/Bereitschaft) gegenüber Unvollkommenheit."
      }
    },
    {
      id: "kvt_w3_08",
      fieldId: "w3",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge). Selbst wenn er weiss, dass der Herd aus ist, verstrickt er sich stundenlang in innere Zweifelsdebatten.",
      statement: "Mittels Detached Mindfulness (MCT) übt Herr M., den Zweifelgedanken an den Herd wie ein Hintergrundradio laufen zu lassen, ohne ihn zu bewerten, zu prüfen oder wegzudrücken.",
      hint: "Detached Mindfulness – den Gedanken wie ein Hintergrundradio laufen lassen, ohne ihn zu diskutieren.",
      whyRight: "Detached Mindfulness (metakognitive Distanzierung ohne inhaltliche Auseinandersetzung) gehört klar zu den Ansätzen der 3. Welle.",
      ranking: [
        {
          fieldId: "w2",
          pct: 45,
          pro: "Der Begriff «metakognitiv» enthält das Wort «kognitiv».",
          con: "Anders als die 2. Welle diskutiert MCT nicht den Gedankeninhalt, sondern trainiert achtsam-distanzierte Nicht-Reaktion = 3. Welle."
        },
        {
          fieldId: "w1",
          pct: 30,
          pro: "Auf Kontrollprüfen zu verzichten, erinnert an Reaktionsverhinderung.",
          con: "Im Fokus steht die innere metakognitive Haltung gegenüber dem Gedankenfluss (Detached Mindfulness)."
        }
      ],
      traps: {
        ther_ziel: "Detached Mindfulness (MCT) ist eine konkrete Methode der 3. Welle, nicht nur das Behandlungsziel.",
        w2: "Die 2. Welle diskutiert den Inhalt des Gedankens (Wahrscheinlichkeit eines Brandes); die 3. Welle verändert den Umgang mit dem Denken selbst (Detached Mindfulness).",
        w1: "Der Fokus liegt auf der inneren metakognitiven Haltung gegenüber dem Gedanken, nicht auf klassischer Habituation."
      }
    },

    // =========================================================================
    // K9 · THERAPIEPLANUNG – BEHANDLUNGSZIEL / ZIEL (8 Aussagen: 4 direkt, 4 ableiten)
    // =========================================================================
    {
      id: "kvt_ther_ziel_01",
      fieldId: "ther_ziel",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Im Erstgespräch klären Therapeut:in und Klient, was am Ende der Therapie anders sein soll.",
      statement: "Tobias soll nach Feierabend ein besseres Coping mit dem Konsumdrang entwickeln und innere Leere bewältigen können, ohne zur Bierflasche zu greifen.",
      hint: "Vergleiche mit Folie 18 des Prüfungsbeispiels («Was wäre jeweils das Behandlungsziel der Intervention?»).",
      whyRight: "Es wird keine spezifische Methode (1.–3. Welle) benannt, sondern klar das angestrebte Veränderungsergebnis (besseres Coping mit Drang ohne Alkohol) – exakt das Behandlungsziel in K9.",
      ranking: [
        {
          fieldId: "w1",
          pct: 45,
          pro: "«Besseres Coping mit Drang» lässt sich gut über 1.-Welle-Skillstraining oder Habituation erreichen.",
          con: "Die Aussage beschreibt jedoch nicht das Verfahren, sondern ausschliesslich das angestrebte Ergebnis (Wozu? = Behandlungsziel)."
        },
        {
          fieldId: "w3",
          pct: 40,
          pro: "Auch Urge Surfing (3. Welle) verfolgt einen besseren Umgang mit Konsumdrang.",
          con: "Gerade weil mehrere Wellen infrage kämen und keine Technik genannt wird, liegt eindeutig das Behandlungsziel vor."
        },
        {
          fieldId: "res_p",
          pct: 15,
          pro: "Spricht persönliche Bewältigungskompetenz an.",
          con: "Diese Fähigkeit ist noch nicht vorhanden, sondern soll erst erarbeitet werden."
        }
      ],
      traps: {
        w1: "Es wird keine konkrete 1.-Welle-Methode (wie Stimuluskontrolle oder PMR) benannt, sondern das angestrebte Behandlungsziel formuliert.",
        w3: "Zwar passt das Ziel auch zu Achtsamkeit, die Aussage formuliert jedoch rein das gewünschte Veränderungsergebnis (Behandlungsziel), nicht das Verfahren.",
        res_p: "Das gewünschte künftige Coping ist noch keine bestehende Ressource, sondern das therapeutische Behandlungsziel (K9)."
      }
    },
    {
      id: "kvt_ther_ziel_02",
      fieldId: "ther_ziel",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Zu Therapiebeginn wird festgehalten, woran ein Erfolg im Berufsalltag messbar wäre.",
      statement: "Nadia soll ihre katastrophisierenden Bewertungen in Teamsitzungen realistischer einschätzen und sich mindestens einmal pro Woche aktiv zu Wort melden können.",
      hint: "Wozu wird interveniert? Achte auf die Trennung zwischen Methode (Welle) und angestrebtem Ergebnis (Ziel).",
      whyRight: "Die messbare Zielvereinbarung (realistischere Bewertung + aktive Wortmeldung) beschreibt das therapeutische Behandlungsziel in K9, nicht eine bestimmte Interventionstechnik.",
      ranking: [
        {
          fieldId: "w2",
          pct: 50,
          pro: "«Katastrophisierende Bewertungen realistischer einschätzen» entspricht inhaltlich der 2. Welle.",
          con: "Es wird keine Methode (z. B. Sokratischer Dialog, Gedankenprotokoll) genannt, sondern der gewünschte Zielzustand definiert."
        },
        {
          fieldId: "w1",
          pct: 40,
          pro: "Aktive Wortmeldungen lassen sich über Rollenspiel/Selbstsicherheitstraining (1. Welle) üben.",
          con: "Die wöchentliche Wortmeldung steht hier als operationalisiertes Erfolgskriterium (Behandlungsziel), nicht als Übungsanleitung."
        }
      ],
      traps: {
        w2: "Zwar zielt «realistischer einschätzen» inhaltlich auf Kognitionen, es wird jedoch keine Methode (z. B. Sokratischer Dialog, Protokoll) benannt, sondern das vereinbarte Behandlungsziel.",
        w1: "Eine aktive Wortmeldung ist hier als künftiger Zielzustand formuliert, nicht als konkrete Trainingsmethode (z. B. Rollenspiel)."
      }
    },
    {
      id: "kvt_ther_ziel_03",
      fieldId: "ther_ziel",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Nach der Problemanalyse wird die Richtung der Behandlung abgestimmt.",
      statement: "Angestrebt werden der Aufbau alternativer, nicht-schädigender Verhaltensweisen bei innerer Unruhe sowie eine spürbare Reduktion der wöchentlichen Zupf-Episoden.",
      hint: "Vergleiche mit Folie 18: «alternative Verhaltensweisen im Kontext Drang einsetzen» als Behandlungsziel.",
      whyRight: "Der Aufbau funktionaler Alternativhandlungen und die messbare Symptomreduktion formulieren exakt das Behandlungsziel in K9.",
      ranking: [
        {
          fieldId: "w1",
          pct: 50,
          pro: "Alternative Verhaltensweisen gegen Drang werden typischerweise mit 1.-Welle-Skillstraining erarbeitet.",
          con: "Die konkrete Trainingsmethode (z. B. Habit Reversal, Igelball) fehlt – formuliert ist rein das übergeordnete Behandlungsziel."
        },
        {
          fieldId: "o_bs",
          pct: 20,
          pro: "Spricht Bewältigungsverhalten bei innerer Unruhe an.",
          con: "K4 erfasst das bisherige maladaptive Muster, nicht den angestrebten therapeutischen Zielzustand."
        }
      ],
      traps: {
        w1: "Es wird noch keine spezifische Methode (wie Habit Reversal oder Igelball-Übung) beschrieben, sondern das übergeordnete Behandlungsziel.",
        o_bs: "Hier geht es nicht um Miras bisheriges maladaptives Bewältigungsmuster (O), sondern um das künftige Behandlungsziel in der Therapieplanung (K9)."
      }
    },
    {
      id: "kvt_ther_ziel_04",
      fieldId: "ther_ziel",
      difficulty: "direkt",
      context: "Frau S. (61 J., Rückzug nach Pensionierung). Für die langfristige Perspektive wird vereinbart, wohin sich ihr Alltag entwickeln soll.",
      statement: "Langfristig soll Frau S. ihren Alltag nach der Pensionierung wieder sinnstiftend an persönlichen Werten ausrichten und verlässliche soziale Kontakte pflegen.",
      hint: "Sinnstiftende Orientierung an eigenen Werten und Kontaktpflege als angestrebter Endzustand – welches Feld in K9?",
      whyRight: "Die Aussage beschreibt das gewünschte langfristige Therapieergebnis (Werteorientierung und gelebte soziale Einbindung) = Behandlungsziel in K9.",
      ranking: [
        {
          fieldId: "w3",
          pct: 50,
          pro: "Werteorientierung ist ein zentrales Thema der 3. Welle (ACT).",
          con: "Es wird keine konkrete ACT-Übung beschrieben, sondern das langfristige Ergebnis («soll ... ausrichten») = Behandlungsziel."
        },
        {
          fieldId: "res_s",
          pct: 25,
          pro: "Verlässliche soziale Kontakte stellen grundsätzlich eine soziale Ressource dar.",
          con: "Hier werden sie als künftig anzustrebender Zielzustand formuliert, nicht als bereits ausgeschöpfter Ist-Zustand."
        }
      ],
      traps: {
        w3: "Es wird keine konkrete ACT-Übung beschrieben, sondern das langfristige Behandlungsziel benannt.",
        res_s: "Verlässliche soziale Kontakte werden hier als künftiges Ziel formuliert, nicht als bereits ausgeschöpfte Ressource."
      }
    },
    {
      id: "kvt_ther_ziel_05",
      fieldId: "ther_ziel",
      difficulty: "ableiten",
      context: "Herr M. (47 J., Kontrollzwänge). Im Therapievertrag wird ein konkretes Abschlusskriterium festgehalten.",
      statement: "Am Ende der Behandlung soll Herr M. das Haus nach einmaligem Abschliessen verlassen und eine Restunsicherheit aushalten können, ohne ein Kontrollfoto zu machen.",
      hint: "Woran erkennst du, dass diese Aussage das Behandlungsziel und nicht eine einzelne Expositionsübung beschreibt?",
      whyRight: "«Am Ende der Behandlung soll ... können» definiert präzise den angestrebten Zielzustand (Verhaltenskriterium + Unsicherheitstoleranz) = Behandlungsziel (K9).",
      ranking: [
        {
          fieldId: "w1",
          pct: 55,
          pro: "Einmaliges Abschliessen ohne Foto ist auch Kernbestandteil einer ERP-Übung (1. Welle).",
          con: "Die Aussage schildert keinen Übungsablauf in der Therapie, sondern das abschliessende Erfolgskriterium am Behandlungsende (Behandlungsziel)."
        },
        {
          fieldId: "r_mot",
          pct: 15,
          pro: "Beschreibt ein konkretes beobachtbares Verhalten an der Wohnungstür.",
          con: "Es handelt sich um das erwünschte Zielverhalten, nicht um das aktuelle Problemverhalten (R)."
        }
      ],
      traps: {
        w1: "Hier wird nicht der Ablauf einer ERP-Übung (Methode der 1. Welle) erklärt, sondern das abschliessende Erfolgskriterium der Therapie (Behandlungsziel).",
        r_mot: "Das Verlassen ohne Foto ist kein aktuelles Problemverhalten (R), sondern das angestrebte Zielverhalten."
      }
    },
    {
      id: "kvt_ther_ziel_06",
      fieldId: "ther_ziel",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Gemeinsam mit Lea und ihren Eltern wird ein realistischer Meilenstein festgelegt.",
      statement: "Bis zu den kommenden Herbstferien soll Lea wieder an mindestens vier von fünf Tagen selbstständig die Schule besuchen und die morgendliche Anspannung ohne elterliche Entschuldigung bewältigen.",
      hint: "Zeitlich fixiertes, beobachtbares Veränderungsergebnis – Methode, Ressource oder Behandlungsziel?",
      whyRight: "Ein zeitlich und inhaltlich konkret operationalisierter Zielzustand («Bis zu den Herbstferien ... mindestens vier von fünf Tagen») ist der Prototyp eines Behandlungsziels (K9).",
      ranking: [
        {
          fieldId: "w1",
          pct: 45,
          pro: "Der schrittweise Schulbesuch wird in der Umsetzung meist über 1.-Welle-Verfahren gestützt.",
          con: "Wie der Weg dorthin methodisch gestaltet wird, bleibt bewusst offen – benannt wird ausschliesslich der Zielzustand."
        },
        {
          fieldId: "bez_r",
          pct: 20,
          pro: "Gemeinsame Zielklärung unterstützt auch die Motivation.",
          con: "Die Aussage definiert ein messbares Ergebniskriterium (K9), keine Therapeut:innenrolle (K10)."
        }
      ],
      traps: {
        w1: "Wie der Weg dorthin gestaltet wird (z. B. gestufte Annäherung, Verstärkerplan), bleibt offen – benannt wird ausschliesslich das Behandlungsziel.",
        bez_r: "Die Aussage legt das konkrete Zielkriterium fest (K9), nicht die therapeutische Rolle im Umgang mit Ambivalenz (K10)."
      }
    },
    {
      id: "kvt_ther_ziel_07",
      fieldId: "ther_ziel",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Vor Beginn der eigentlichen Interventionen wird geklärt, woran Veränderung im Alltag erkennbar wird.",
      statement: "Marco soll künftig erste körperliche Warnsignale von Wut rechtzeitig bemerken, eine Eskalation unterbrechen und Konflikte mit seiner Partnerin ohne Anschreien klären können.",
      hint: "Fehlt hier die Methode – und was genau wird stattdessen festgehalten?",
      whyRight: "Das erwünschte künftige Können (Frühwarnzeichen bemerken, Eskalation stoppen, sachlich klären) beschreibt das vereinbarte Behandlungsziel (K9), unabhängig von der gewählten Welle.",
      ranking: [
        {
          fieldId: "w1",
          pct: 45,
          pro: "Eskalationen rechtzeitig unterbrechen erinnert an verhaltensorientiertes Time-out-Skillstraining.",
          con: "Es wird keine konkrete Trainingsmethode benannt, sondern der angestrebte Zielzustand im Alltag formuliert."
        },
        {
          fieldId: "w3",
          pct: 40,
          pro: "Körperliche Warnsignale früh bemerken lässt sich auch durch Achtsamkeit (3. Welle) fördern.",
          con: "Gerade weil verschiedene Wellen zu diesem Ergebnis führen können, beschreibt die Aussage das Behandlungsziel."
        },
        {
          fieldId: "w2",
          pct: 30,
          pro: "Sachliche Konfliktklärung berührt kognitives Problemlösen.",
          con: "Wiederum fehlt die Methode – im Zentrum steht das gewünschte Veränderungsergebnis."
        }
      ],
      traps: {
        w2: "Es wird keine kognitive Methode (wie Reattribution oder Problemlösetraining) benannt, sondern das angestrebte Endergebnis im Alltag (Behandlungsziel).",
        w3: "Auch ohne Nennung von Stuhlarbeit oder Achtsamkeit steht hier das reine Veränderungsergebnis (Behandlungsziel) im Zentrum."
      }
    },
    {
      id: "kvt_ther_ziel_08",
      fieldId: "ther_ziel",
      difficulty: "ableiten",
      context: "Céline (25 J., Krankheitsängste). Nach der gemeinsamen Modellbildung wird die übergeordnete Richtung der Therapie formuliert.",
      statement: "Céline soll harmlose Körperempfindungen wieder ohne stundenlanges Online-Recherchieren einordnen können und mehr innere Distanz zu Katastrophengedanken gewinnen.",
      hint: "Wird hier das Wie (Methode) oder das Wozu (angestrebtes Ergebnis) formuliert?",
      whyRight: "Die Aussage benennt das übergeordnete Wozu der Behandlung (Distanz zu Katastrophengedanken, Verzicht auf Recherchezwang) = Behandlungsziel in K9.",
      ranking: [
        {
          fieldId: "w3",
          pct: 50,
          pro: "«Mehr innere Distanz zu Gedanken» entspricht dem zentralen Effekt von Defusion (3. Welle).",
          con: "Es wird keine Defusions- oder Achtsamkeitsübung benannt, sondern das angestrebte Behandlungsergebnis formuliert."
        },
        {
          fieldId: "w2",
          pct: 45,
          pro: "«Harmlose Körperempfindungen realistischer einordnen» berührt kognitive Neubewertung.",
          con: "Ohne Angabe einer Methode (z. B. Psychoedukation oder Gedankenprotokoll) bleibt es das Behandlungsziel."
        }
      ],
      traps: {
        w3: "«Distanz gewinnen» nennt das angestrebte Zielergebnis, ohne eine spezifische 3.-Welle-Technik (wie Defusion oder Urge Surfing) auszuführen.",
        w2: "Ebenso wird keine 2.-Welle-Technik beschrieben; im Fokus steht rein das formulierte Behandlungsziel."
      }
    },

    // =========================================================================
    // K10 · BEZIEHUNGSGESTALTUNG – SCHEMA- / MOTIVORIENTIERT (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_bez_m_01",
      fieldId: "bez_m",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping). In ihrer Biografie erlebte sie häufig Unzuverlässigkeit und das Gefühl, übersehen zu werden.",
      statement: "Die Therapeut:in macht Wichtigkeit und Verlässlichkeit erfahrbar: Sie hält Termine strikt pünktlich ein, vermeidet kurzfristige Absagen und erinnert zentrale Details aus Alinas Alltag.",
      hint: "Vergleiche mit Folie 19 des Prüfungsbeispiels («Wichtigkeit» und «Verlässlichkeit»).",
      whyRight: "Pünktlichkeit, Verlässlichkeit und aufmerksames Erinnern bedienen komplementär Alinas verletztes Bindungs- und Wichtigkeitsmotiv – klassische motivorientierte Beziehungsgestaltung (K10).",
      ranking: [
        {
          fieldId: "bez_r",
          pct: 45,
          pro: "Gehört ebenfalls zu Kachel 10 und stabilisiert die Arbeitsbeziehung.",
          con: "K10 Rolle/Motivation adressiert Veränderungsstadien und Ambivalenz (TTMC) – hier werden gezielt zentrale Beziehungsmotive (Wichtigkeit/Verlässlichkeit) nach Sachse bedient."
        },
        {
          fieldId: "gb_bin",
          pct: 20,
          pro: "Reagiert auf eine frühere Bindungsverletzung.",
          con: "K7 beschreibt die Verletzung in der Vorgeschichte; hier wird die therapeutische Antwort in der Beziehung gestaltet."
        }
      ],
      traps: {
        bez_r: "K10 Rolle/Motivation bezieht sich auf die Veränderungsmotivation (Ambivalenz, Widerstand); hier werden gezielt zentrale Beziehungsmotive (Bindung/Wichtigkeit) komplementär bedient.",
        gb_bin: "K7 beschreibt die frühere Verletzung; hier wird die therapeutische Antwort in der Beziehungsgestaltung geplant (K10)."
      }
    },
    {
      id: "kvt_bez_m_02",
      fieldId: "bez_m",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Sie erwartet bei jedem Kontakt, kritisch geprüft oder abgewertet zu werden.",
      statement: "Die Therapeut:in lebt konsequent Anerkennung: Sie würdigt selbst kleine mutige Schritte aufrichtig, verzichtet auf belehrende Korrekturen und benennt fachliche Stärken sichtbar.",
      hint: "Komplementäre Bedienung des verletzten Selbstwertmotivs in der Therapiebeziehung – welches Feld?",
      whyRight: "Bewusste, aufrichtige Anerkennung und selbstwertstärkende Interaktionen sind ein Kernbaustein der schema-/motivorientierten Beziehungsgestaltung (K10, Folie 19).",
      ranking: [
        {
          fieldId: "bez_r",
          pct: 45,
          pro: "Anerkennung fördert auch das Vertrauen und reduziert Widerstand.",
          con: "Im Zentrum steht die komplementäre Bedienung des Selbstwertmotivs (Sachse/Folie 19: Anerkennung), nicht eine bestimmte Motivationsphase."
        },
        {
          fieldId: "w2",
          pct: 30,
          pro: "Stärken sichtbar machen berührt am Rande die Ressourcenaktivierung.",
          con: "Hier wird keine isolierte Methode beschrieben, sondern die durchgängige interaktionelle Haltung der Therapeut:in (K10)."
        }
      ],
      traps: {
        w2: "Es geht hier nicht um eine einzelne Technik (z. B. Protokoll), sondern um die durchgängige interaktionelle Haltung der Therapeut:in (K10).",
        bez_r: "Der Fokus liegt auf dem komplementären Bedienen des Selbstwertbedürfnisses (Sachse/Grawe), nicht auf Veränderungsstadien."
      }
    },
    {
      id: "kvt_bez_m_03",
      fieldId: "bez_m",
      difficulty: "direkt",
      context: "Timon (15 J., Leistungsdruck im Gymnasium). Zu Hause erlebt er starke Fremdbestimmung und ständige Leistungsbewertung.",
      statement: "Im therapeutischen Setting schützt die Therapeut:in aktiv Autonomie und Freiwilligkeit: Timon entscheidet bei Themen, Tempo und Übungen konsequent mit, ohne Leistungsbewertung.",
      hint: "Wie reagiert man in der Beziehungsgestaltung komplementär auf ein verletztes Autonomiebedürfnis?",
      whyRight: "Gezielte Mitbestimmung und der Verzicht auf Leistungsdruck bedienen komplementär Timons verletztes Autonomiemotiv (K10 motivorientiert).",
      ranking: [
        {
          fieldId: "bez_r",
          pct: 55,
          pro: "Freiwilligkeit und Tempoanpassung verhindern bei Jugendlichen auch Widerstand.",
          con: "Der zentrale Ansatzpunkt ist das komplementäre Bedienen des verletzten Autonomie-Grundbedürfnisses (Sachse) als Gegenpol zur Fremdbestimmung = motivorientiert."
        },
        {
          fieldId: "gb_aut",
          pct: 20,
          pro: "Greift direkt das Thema Autonomie auf.",
          con: "K7 erfasst die biografische Verletzung; hier geht es um das therapeutische Beziehungsangebot (K10)."
        }
      ],
      traps: {
        gb_aut: "Die biografische Verletzung von Autonomie gehört in K7; das komplementäre therapeutische Verhalten in der Sitzung ist K10 motivorientiert.",
        bez_r: "Hier steht die konkrete komplementäre Antwort auf das Grundbedürfnis nach Autonomie im Vordergrund."
      }
    },
    {
      id: "kvt_bez_m_04",
      fieldId: "bez_m",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Bei unangekündigter Kritik fühlt er sich sofort überrumpelt und von oben herab behandelt.",
      statement: "Die Therapeut:in sorgt für maximale Transparenz und Berechenbarkeit: Sie kündigt jeden Sitzungsschritt an, begründet ihr Vorgehen und gibt Rückmeldungen konsequent auf Augenhöhe.",
      hint: "Welches Grundbedürfnis und welches Schema werden durch Transparenz und Augenhöhe gezielt berücksichtigt?",
      whyRight: "Hohe Transparenz (Kontrolle/Orientierung) und Respekt auf Augenhöhe (Selbstwert/Autonomie) verhindern eine Schemaaktivierung und sind klassische motivorientierte Beziehungsgestaltung (K10).",
      ranking: [
        {
          fieldId: "bez_r",
          pct: 50,
          pro: "Begegnung auf Augenhöhe beugt auch Widerstand im Therapieprozess vor.",
          con: "Transparenz und Berechenbarkeit richten sich gezielt komplementär an Marcos Kontroll- und Kränkungsschema (motivorientiert), nicht an ein Motivationsstadium."
        },
        {
          fieldId: "w2",
          pct: 20,
          pro: "Strukturiertes Vorgehen ist typisch für die KVT.",
          con: "Es geht nicht um eine kognitive Interventionstechnik, sondern um die übergeordnete Beziehungsgestaltung."
        }
      ],
      traps: {
        bez_r: "Transparenz und Respekt auf Augenhöhe richten sich hier gezielt gegen Marcos Kränkungs- und Kontrollschema (motivorientiert), nicht spezifisch an eine Motivationsstufe.",
        w2: "Dies ist keine isolierte Intervention, sondern die übergeordnete Art der Beziehungsgestaltung über alle Sitzungen hinweg."
      }
    },
    {
      id: "kvt_bez_m_05",
      fieldId: "bez_m",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Sie fürchtet, bei kleinstem Widerspruch sofort abgelehnt zu werden.",
      statement: "In der Therapiebeziehung schafft die Therapeut:in bewusst Raum für Frau B.s eigene Bedürfnisse und ermutigt sie, kleine Unstimmigkeiten anzusprechen, die wohlwollend aufgenommen werden.",
      hint: "Warum ist das wohlwollende Aufnehmen von Widerspruch eine korrigierende Beziehungserfahrung?",
      whyRight: "Das Ermutigen zu eigenen Grenzen bei stabiler Beziehung bietet eine korrigierende Erfahrung für ihr Autonomie- und Bindungsschema (K10 motivorientiert).",
      ranking: [
        {
          fieldId: "w1",
          pct: 40,
          pro: "Grenzen ansprechen erinnert an ein Selbstsicherheitstraining (1. Welle).",
          con: "Es handelt sich nicht um ein Rollenspiel für aussen, sondern um die reale, komplementäre therapeutische Beziehungsgestaltung (K10)."
        },
        {
          fieldId: "bez_r",
          pct: 35,
          pro: "Wohlwollendes Aufnehmen von Kritik schützt die Zusammenarbeit.",
          con: "Im Zentrum steht die korrigierende Befriedigung der Grundmotive (Autonomie + sichere Bindung), nicht das Motivationsstadium."
        }
      ],
      traps: {
        w1: "Es handelt sich nicht um ein technisches Rollenspiel für den Arbeitsplatz, sondern um die reale therapeutische Beziehungsgestaltung (K10).",
        bez_r: "Im Zentrum steht die korrigierende Befriedigung der Grundmotive (Grenzen setzen dürfen, ohne Bindung zu verlieren)."
      }
    },
    {
      id: "kvt_bez_m_06",
      fieldId: "bez_m",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle). Er bringt ein tiefes Misstrauensschema mit und rechnet überall mit verdeckten Absichten.",
      statement: "Die Therapeut:in wahrt strikte Vertraulichkeit, kommuniziert alle Rahmenbedingungen offen und handelt absolut kongruent und wortgetreu.",
      hint: "Wortgetreues Verhalten als Gegenpol zum Misstrauensschema – welches Feld in Kachel 10?",
      whyRight: "Kongruenz, strikte Vertraulichkeit und Verlässlichkeit setzen dem Misstrauensschema gezielt eine sichere, verlässliche Beziehungserfahrung entgegen (K10 motivorientiert).",
      ranking: [
        {
          fieldId: "bez_r",
          pct: 40,
          pro: "Verlässlichkeit ist allgemein eine gute Basis für Zusammenarbeit.",
          con: "Die Massnahme zielt spezifisch komplementär auf das Misstrauensschema (Verlässlichkeit/Solidarität nach Sachse), nicht auf eine TTMC-Motivationsstufe."
        },
        {
          fieldId: "o_ga",
          pct: 20,
          pro: "Bezieht sich inhaltlich auf das Misstrauensschema.",
          con: "Das Schema selbst gehört in K4; hier wird das abgeleitete therapeutische Beziehungsverhalten geplant."
        }
      ],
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
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Er schwankt stark zwischen dem Wunsch nach Ruhe und der Angst, sein Entlastungsmittel zu verlieren.",
      statement: "Die Therapeut:in nimmt angesichts dieser Ambivalenz eine offene, nicht-drängende Rolle ein und exploriert beide Seiten wertfrei, bevor konkrete Schritte geplant werden.",
      hint: "Achte auf die Leitfrage zu K10 Teil 2: Umgang mit Ambivalenz und Vermeidung von Widerstand!",
      whyRight: "Das wertfreie Explorieren von Ambivalenz ohne Drängen entspricht der motivationsangepassten Rolle (Absichtsbildung / Contemplation) zur Vermeidung von Widerstand (K10 Rolle/Motivation).",
      ranking: [
        {
          fieldId: "bez_m",
          pct: 45,
          pro: "Eine nicht-drängende Haltung respektiert indirekt auch das Autonomiemotiv.",
          con: "Der direkte Bezug auf Ambivalenz und das Vermeiden von Widerstand verweist spezifisch auf K10 Rolle nach Veränderungsmotivation (TTMC, Folie 19)."
        },
        {
          fieldId: "w2",
          pct: 25,
          pro: "Vor- und Nachteile besprechen hat eine kognitive Komponente.",
          con: "Im Fokus steht die therapeutische Rollenwahl bei Ambivalenz (K10), keine Störungsintervention (K9)."
        }
      ],
      traps: {
        bez_m: "Während motivorientierte Beziehungsgestaltung Grundbedürfnisse (Bindung, Selbstwert etc.) bedient, adressiert diese Aussage gezielt die Veränderungsmotivation und Ambivalenz (TTMC).",
        w2: "Das Einnehmen einer nicht-drängenden Haltung bei Ambivalenz gehört zur Beziehungsgestaltung/Rolle in K10."
      }
    },
    {
      id: "kvt_bez_r_02",
      fieldId: "bez_r",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming). Er erscheint ausschliesslich auf Druck seiner Eltern und des Lehrbetriebs (Absichtslosigkeit).",
      statement: "Die Therapeut:in verzichtet bewusst auf vorschnelle Spielverbote und begegnet David zunächst als neugierige, entlastende Gesprächspartnerin ohne moralische Belehrung.",
      hint: "Klient kommt auf äusseren Druck (Absichtslosigkeit) – welche Rolle verhindert sofortigen Widerstand?",
      whyRight: "Bei geringer Eigenmotivation (Absichtslosigkeit / Precontemplation) schützt eine neugierige, nicht-belehrende Rolle vor Reaktanz und Therapieabbruch (K10 Rolle/Motivation).",
      ranking: [
        {
          fieldId: "bez_m",
          pct: 50,
          pro: "Keine Belehrung zu geben schont auch Autonomie und Selbstwert des Jugendlichen.",
          con: "Der Schlüsselkontext «nur auf Druck / Absichtslosigkeit» macht die stadiengerechte Anpassung an das TTMC-Motivationsstadium zum Kern (K10 Rolle)."
        },
        {
          fieldId: "w1",
          pct: 15,
          pro: "Spielverbote wären eine Form äusserer Stimuluskontrolle.",
          con: "Gerade der bewusste Verzicht darauf zugunsten der passenden Haltung gehört in K10 Rolle/Motivation."
        }
      ],
      traps: {
        bez_m: "Der Schlüsselbegriff «nur auf Druck ... Absichtslosigkeit» verweist direkt auf das Transtheoretische Modell (Veränderungsmotivation) in K10 Rolle.",
        w1: "Gerade weil zunächst auf Verhaltensverbote verzichtet wird, geht es hier nicht um eine 1.-Welle-Intervention, sondern um die passende Motivationsrolle."
      }
    },
    {
      id: "kvt_bez_r_03",
      fieldId: "bez_r",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Er schämt sich für seine Rituale, fürchtet aber zugleich, ohne sie völlig schutzlos zu sein.",
      statement: "Die Therapeut:in validiert ausdrücklich seine schwierige Gefühlslage und würdigt, wie viel Schutz und Sicherheit die Kontrollrituale ihm jahrelang geboten haben, bevor Veränderungen geplant werden.",
      hint: "Vergleiche mit Folie 19 des Prüfungsbeispiels («Validierung der schwierigen Gefühlslagen, Bewältigungsversuche anerkennen»).",
      whyRight: "Validierung schwieriger Gefühlslagen und Anerkennung bisheriger Bewältigungsversuche sind auf Folie 19 explizit Teil der Rolle unter Berücksichtigung der Veränderungsmotivation (K10).",
      ranking: [
        {
          fieldId: "bez_m",
          pct: 60,
          pro: "Wertschätzung und Anerkennung spielen auch in der motivorientierten Beziehungsgestaltung eine grosse Rolle.",
          con: "Auf Folie 19 des offiziellen ZHAW-Schemas ist das Validieren schwieriger Gefühlslagen und Anerkennen von Bewältigungsversuchen klar der Rolle/Veränderungsmotivation zugeordnet."
        },
        {
          fieldId: "w3",
          pct: 25,
          pro: "Validierung ist auch ein zentrales Prinzip in der DBT (3. Welle).",
          con: "Hier beschreibt es die therapeutische Grundhaltung zur Widerstandsvermeidung (K10), keine Klient:innen-Übung (K9)."
        }
      ],
      traps: {
        bez_m: "Auf Folie 19 des Prüfungsbeispiels ist das Validieren schwieriger Gefühlslagen und Anerkennen von Bewältigungsversuchen klar dem zweiten Block (Rolle/Veränderungsmotivation) zugeordnet.",
        w3: "Validierung durch die Therapeut:in zur Vermeidung von Widerstand gehört in K10, nicht in die Methodenliste K9."
      }
    },
    {
      id: "kvt_bez_r_04",
      fieldId: "bez_r",
      difficulty: "ableiten",
      context: "Sandro (31 J., Flug- und Höhenangst). Er ist hochmotiviert, hat sich bereits informiert und drängt auf rasche konkrete Übungsschritte (Handlungsphase).",
      statement: "Die Therapeut:in wechselt bewusst von einer rein abwartend-explorierenden Haltung in die Rolle eines aktiven, klar strukturierenden Coaches.",
      hint: "Auch hohe Veränderungsmotivation (Handlungsphase) erfordert eine spezifische Therapeut:innenrolle!",
      whyRight: "Im Stadienmodell der Veränderung (TTMC) passt die Therapeut:in ihre Rolle der aktuellen Motivationsstufe an – in der Handlungsphase als aktiver, strukturierender Coach (K10 Rolle/Motivation).",
      ranking: [
        {
          fieldId: "bez_m",
          pct: 40,
          pro: "Klare Struktur kann auch dem Bedürfnis nach Orientierung entgegenkommen.",
          con: "Das ausdrückliche Kriterium für den Rollenwechsel ist das Veränderungsstadium (Handlungsphase), nicht ein biografisches Schema."
        },
        {
          fieldId: "w1",
          pct: 30,
          pro: "Ein aktiver Coach begleitet oft Expositionen der 1. Welle.",
          con: "Es wird keine konkrete Intervention benannt, sondern die stadiengerechte therapeutische Rolle (K10)."
        }
      ],
      traps: {
        w1: "Es wird keine einzelne Intervention benannt, sondern die stadiengerechte Anpassung der therapeutischen Rolle (K10).",
        bez_m: "Das Kriterium für die Rollenwahl ist hier ausdrücklich das Veränderungsstadium (Handlungsphase), nicht ein biografisches Grundschema."
      }
    },
    {
      id: "kvt_bez_r_05",
      fieldId: "bez_r",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Bei Druck zum sofortigen Schulbesuch macht sie sofort innerlich dicht.",
      statement: "Um Widerstand zu vermeiden, benennt die Therapeut:in offen, wie verständlich Leas Wunsch nach dem sicheren Zuhause ist, und wägt mit ihr ohne Zeitdruck Vor- und Nachteile eines schrittweisen Schulbesuchs ab.",
      hint: "Verständnis für die Funktion des Vermeidens + gemeinsame Vor-/Nachteile-Bilanz – welche K10-Facette?",
      whyRight: "Das Validieren der Schutzfunktion und die gemeinsame Entscheidungsbalance (Pro/Contra) fördern gezielt die Veränderungsmotivation und verhindern Widerstand (K10 Rolle/Motivation).",
      ranking: [
        {
          fieldId: "w2",
          pct: 45,
          pro: "Eine Pro/Contra-Bilanz wirkt strukturell wie eine kognitive Übung (2. Welle).",
          con: "Im Vordergrund stehen ausdrücklich Verständnis für das Vermeiden, kein Zeitdruck und Widerstandsvermeidung = Motivationsarbeit in K10 Rolle."
        },
        {
          fieldId: "bez_m",
          pct: 40,
          pro: "Kein Druck schützt auch ihr Autonomiebedürfnis.",
          con: "Der Schwerpunkt liegt auf der Auflösung der Veränderungsambivalenz gemäss TTMC (K10 Rolle)."
        }
      ],
      traps: {
        w2: "Zwar ähnelt die Pro/Contra-Liste einer kognitiven Übung, der Fokus auf Verständnis, kein Zeitdruck und Widerstandsvermeidung verweist klar auf K10 Rolle/Veränderungsmotivation.",
        bez_m: "Es geht gezielt um die Auflösung der Ambivalenz bezüglich Veränderung (K10 Rolle)."
      }
    },
    {
      id: "kvt_bez_r_06",
      fieldId: "bez_r",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Wenn ihm jemand rasch versichert, sein Herz sei gesund, fühlt er sich nicht ernst genommen und blockt ab.",
      statement: "Statt seine Befürchtungen mit raschen Statistiken wegzudiskutieren, bleibt die Therapeut:in behutsam-neugierig und arbeitet in seinem Tempo heraus, welche Lebensqualität er zurückgewinnen möchte.",
      hint: "Warum löst rasches «Wegargumentieren» Widerstand aus, und wohin gehört diese Haltungsregel?",
      whyRight: "Der Verzicht auf konfrontatives Überreden zugunsten von Tempoanpassung und Aktivierung eigener Veränderungsgründe schützt vor Widerstand in der Motivationsarbeit (K10 Rolle/Motivation).",
      ranking: [
        {
          fieldId: "bez_m",
          pct: 45,
          pro: "Ernst genommen werden berührt auch Anerkennung und Autonomie.",
          con: "Zentral ist hier die klassische Motivationsregel (kein Überreden/Widerstand vermeiden, eigene Veränderungsgründe wecken = K10 Rolle)."
        },
        {
          fieldId: "w2",
          pct: 25,
          pro: "Statistiken wären ein kognitives Argument.",
          con: "Gerade der bewusste Verzicht auf voreilige kognitive Gegenargumente zugunsten motivationsgerechter Haltung kennzeichnet K10 Rolle."
        }
      ],
      traps: {
        w2: "Gerade der Verzicht auf voreilige kognitive Gegenargumente zugunsten motivationsgerechter Haltung kennzeichnet K10 Rolle/Motivation.",
        bez_m: "Der Schwerpunkt liegt auf dem Vermeiden von Widerstand und dem Herausarbeiten eigener Veränderungsmotivation."
      }
    }
  ];
})();
