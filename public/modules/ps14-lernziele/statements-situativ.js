/**
 * PS1-4 KVTdle Lernziele – Block I: Situative Verhaltensanalyse (Kacheln 1–4)
 * 124 Aussagen (s_int:12, s_ext:12, r_kog..r_mot:6x4=24, c_ki_p..c_le_n:6x8=48, o_ga:10, o_bs:10, o_bed:8)
 * Null Ueberlappung mit den 6 Faellen im Fall-Nachweis-Labor.
 */
(function () {
  "use strict";

  window.PS14_LZ_STATEMENTS_SITUATIV = [
    // =========================================================================
    // K1 · S-INTERNAL (12 Aussagen: 5 direkt, 7 ableiten – inkl. Abgrenzung zu S-External)
    // =========================================================================
    {
      id: "kvt_s_int_01",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Bevor Jonas das Lernportal überhaupt öffnet, kreisen seine Gedanken bereits diffus um den möglichen Studienabbruch, und ein wachsendes Gefühl innerer Beklemmung baut sich auf.",
      hint: "Achte auf die zeitliche Position und den Ort des Reizes: Was geschieht innerlich unmittelbar VOR dem eigentlichen Problemverhalten?",
      whyRight: "Diffuses Grübeln und die sich aufbauende innere Beklemmung treten bereits vor dem Aufschiebeverhalten auf und sind nur subjektiv innen erlebbar (S-internal – nicht S-external).",
      traps: {
        s_ext: "Das Lernportal ist noch nicht einmal geöffnet – der eigentliche Auslöser liegt hier im Inneren (Grübeln und innere Beklemmung), nicht in einem äusseren Umgebungsreiz.",
        r_kog: "R-kognitiv erfasst die konkreten automatischen Gedanken während der Problemreaktion selbst, nicht den bereits vorgelagerten inneren Ausgangszustand.",
        r_emo: "Emotionen in R gehören zur abhängigen Reaktion auf den Auslöser; hier beschreibt die Aussage explizit den Vorlauf («Bevor ... überhaupt öffnet»)."
      }
    },
    {
      id: "kvt_s_int_02",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste & Symptom-Checken)",
      statement: "Nach einem anstrengenden Arbeitstag nimmt Céline ein leichtes Ziehen in der linken Brust wahr; ihr innerer Drang, sofort medizinische Foren zu durchsuchen, steigt rasch an.",
      hint: "Wodurch wird das anschliessende Verhalten (Symptom-Checken) aus dem Inneren der Person angestossen?",
      whyRight: "Die wahrgenommene Körperempfindung (leichtes Ziehen) und der ansteigende Drang sind interne vorausgehende Bedingungen (S-internal), keine von aussen beobachtbaren Umweltreize (S-external).",
      traps: {
        r_phy: "Ein vorangehender Körperreiz, der die Problemkette erst in Gang setzt, zählt als S-internal; R-physiologisch beschreibt die körperliche Stressreaktion innerhalb der Problemreaktion.",
        s_ext: "Der anstrengende Arbeitstag ist nur der Rahmen; der unmittelbare Auslöser ist das innere Ziehen und der steigende Drang (internal, nicht external)."
      }
    },
    {
      id: "kvt_s_int_03",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Nach Feierabend macht sich bei Tobias eine bleierne innere Leere breit; sein Versuch, sich mit einer Serie abzulenken, reicht nicht aus, und der Suchtdruck nimmt stetig zu.",
      hint: "Vergleiche mit der Leitfrage zu S: Welche inneren Zustände gehen dem Konsum direkt voraus?",
      whyRight: "Bleierne innere Leere, gescheiterte interne Ablenkung und steigender Konsumdrang sind klassische interne vorausgehende Bedingungen (S-internal) und klar von äusseren Reizen wie griffbereiten Flaschen (S-external) abzugrenzen.",
      traps: {
        s_ext: "Zwar wird eine Serie erwähnt, doch der wirksame Auslöser sind innere Leere, ungenügende Emotionsregulation und steigender Suchtdruck – also S-internal, nicht S-external.",
        r_emo: "Hier geht es nicht um die akute emotionale Reaktion während des Trinkens, sondern um den vorgelagerten inneren Ausgangszustand inklusive steigendem Drang.",
        c_ki_p: "Die Erleichterung nach dem Trinken wäre C kurzfristig intern positiv; der steigende Drang davor ist S-internal."
      }
    },
    {
      id: "kvt_s_int_04",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Während längerer Phasen der Langeweile spürt Mira ein zunehmendes Kribbeln an der Kopfhaut und eine innere Ruhelosigkeit, die sie kaum noch ignorieren kann.",
      hint: "Wann tritt dieses Kribbeln auf – und ist es von aussen sichtbar oder rein innerlich spürbar?",
      whyRight: "Kribbeln an der Kopfhaut und wachsende Ruhelosigkeit sind rein subjektiv erlebte innere Reize vor der Handlung und bilden die interne Auslösebedingung (S-internal, nicht S-external).",
      traps: {
        s_ext: "Langeweile, Kribbeln und innere Ruhelosigkeit sind von aussen nicht als Umweltreize beobachtbar – sie entspringen dem inneren Erleben (S-internal, nicht S-external).",
        r_phy: "Obwohl es körperlich spürbar ist, fungiert das Kribbeln hier als vorausgehender innerer Reiz (Trigger), nicht als Folge- oder Begleitreaktion R.",
        r_mot: "Es wird noch keine Handlung (Haareausreissen) beschrieben, sondern der innere Vorlauf."
      }
    },
    {
      id: "kvt_s_int_05",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge beim Verlassen der Wohnung)",
      statement: "Schon beim Anziehen der Schuhe drängt sich bei Herrn M. ein unsicheres Zweifelgefühl auf, begleitet vom vagen Bild einer brennenden Herdplatte.",
      hint: "Welcher innere Reiz startet das anschliessende Kontrollritual?",
      whyRight: "Das aufdrängende Zweifelgefühl und das innere Bild einer brennenden Herdplatte wirken als interne auslösende Reize (S-internal) – im Unterschied zu einer tatsächlich sichtbaren Herdplatte (S-external).",
      traps: {
        s_ext: "Die Herdplatte brennt nicht real in der Umgebung, sondern taucht als mentales Vorstellungsbild samt Zweifelgefühl im Kopf auf – daher S-internal, nicht S-external.",
        r_kog: "Ein vorgelagertes aufdrängendes Bild bzw. Zweifelsgefühl, das die Zwangshandlung überhaupt erst anstösst, gehört im SORCK-Modell zu S-internal.",
        o_ga: "Es handelt sich um ein situativ auftauchendes inneres Bild, nicht um eine zeitstabile Grundannahme über sich oder die Welt."
      }
    },
    {
      id: "kvt_s_int_06",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Abends nach einem eintönigen Tag fühlt sich Alina innerlich unterstimuliert und einsam; das kurze Scrollen in News-Apps dämpft das Unbehagen nicht, sodass die Unruhe weiter wächst.",
      hint: "Was zeigt die Bemerkung an, dass der erste Ablenkungsversuch nicht ausreicht?",
      whyRight: "Wie im Prüfungsbeispiel zählt eine ungenügende Vorab-Ablenkung bei ansteigendem innerem Unbehagen zu den internen vorausgehenden Bedingungen (S-internal), weil der Auslöser in ihrem inneren Zustand liegt und nicht in äusseren Kaufreizen (S-external).",
      traps: {
        o_bs: "Eine Bewältigungsstrategie in O wäre ein überdauerndes Muster; hier wird der situative Anstieg von Unruhe unmittelbar vor dem Kauf beschrieben.",
        s_ext: "Die News-App ist nicht der äussere Kaufauslöser, sondern das Misslingen der inneren Emotionsregulation bei Einsamkeit und wachsender Unruhe (S-internal)."
      }
    },
    {
      id: "kvt_s_int_07",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Noch bevor Frau K. das Licht löscht, bemerkt sie eine quälende gedankliche Vorwegnahme des nächsten Arbeitstages und die körperliche Erwartung, wieder hellwach zu liegen.",
      hint: "Abgrenzung zu S-External, O und R: Ist dies ein äusserer Raumreiz, eine dauerhafte Überzeugung oder der innere situative Vorlauf?",
      whyRight: "Die gedankliche Vorwegnahme und innere Erwartungsspannung vor dem Zubettgehen sind rein interne Ausgangsbedingungen (S-internal) – abzugrenzen von äusseren Schlafzimmerreizen wie Licht oder Wecker (S-external).",
      traps: {
        s_ext: "Das Lichtlöschen markiert nur den Zeitpunkt; der eigentliche Auslöser sind die innere gedankliche Vorwegnahme und Erwartungsspannung (S-internal, nicht S-external).",
        o_ga: "Die konkrete Vorwegnahme des morgigen Tages ist situativ gebunden und keine generelle Grundannahme über den eigenen Wert oder andere Menschen.",
        r_kog: "Die zeitliche Markierung «Noch bevor ...» verweist klar auf die vorausgehende Bedingung (S-internal) und noch nicht auf die akute Reaktion im Bett."
      }
    },
    {
      id: "kvt_s_int_08",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle in der Partnerschaft)",
      statement: "Als ihm plötzlich Erinnerungen an die frühere Untreue einer Ex-Partnerin hochkommen, verspürt Fabian einen rasch steigenden Impuls, nach Beweisen zu suchen.",
      hint: "Ist eine plötzlich auftauchende Erinnerung ein biografischer Kontextfaktor, ein äusserer Trigger oder ein innerer Auslösereiz?",
      whyRight: "Auch wenn der Inhalt biografisch ist, wirkt die plötzlich hochkommende Erinnerung im aktuellen Moment als rein interner Auslösereiz (S-internal) – ganz ohne äusseren Reiz in der Umgebung (S-external).",
      traps: {
        s_ext: "Es passiert hier gar nichts im äusseren Umfeld (keine Nachricht, kein Streit); der Auslöser entsteht rein innerlich durch Erinnerungen und steigenden Kontrollimpuls (S-internal).",
        uf_soz: "Die damalige Untreue als Lebensereignis gehört zur Anamnese (Kontext); das akute Hochkommen der Erinnerung samt Kontrollimpuls ist der situative S-internal-Auslöser.",
        r_mot: "Der Impuls zu suchen ist noch nicht die ausgeführte motorische Handlung, sondern der innere Auslösedrang."
      }
    },
    {
      id: "kvt_s_int_09",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant)",
      statement: "Nach dem ersten Bissen registriert Noemi ein leichtes Völlegefühl im Magen und scannt daraufhin intensiv ihren Körper nach Anzeichen von Übelkeit.",
      hint: "Welche Rolle spielt die frühe Körperwahrnehmung im Störungskreislauf – und ist sie internal oder external?",
      whyRight: "Das leichte Völlegefühl und die einsetzende interozeptive Aufmerksamkeit sind innere Wahrnehmungen (S-internal), die die Angstreaktion erst antriggern – abzugrenzen vom äusseren Setting Restaurant (S-external).",
      traps: {
        r_phy: "Ein normales Völlegefühl als Auslöser (Trigger) unterscheidet sich von den eigentlichen vegetativen Angstsymptomen in R-physiologisch.",
        s_ext: "Das Restaurant oder der Teller wären S-external; die hier beschriebene innere Magenempfindung und das Körperscannen sind eindeutig S-internal."
      }
    },
    {
      id: "kvt_s_int_10",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche in der Partnerschaft)",
      statement: "Nach einem stressigen Tag schleppt Marco bereits eine gereizte innere Grundanspannung mit nach Hause und grübelt noch im Treppenhaus über empfundene Ungerechtigkeiten im Team.",
      hint: "Achte auf die Abgrenzung S-internal vs. S-external und K8: Was trägt Marco in sich selbst mit?",
      whyRight: "Die mitgebrachte gereizte innere Grundanspannung und das Grübeln vor der Konfliktsituation sind interne situative Vorbedingungen (S-internal) – nicht der Ort Treppenhaus (S-external) und keine übergeordnete Lebenskrise (K8).",
      traps: {
        s_ext: "Das Treppenhaus ist nur der beiläufige Ort; der eigentliche Auslöser ist Marcos innere Grundanspannung und sein Grübeln (S-internal, nicht S-external).",
        af: "K8 (Auslösender Faktor) meint den lebensgeschichtlichen Wendepunkt der aktuellen Störungsepisode, nicht die situative Anspannung vor einem einzelnen Wutausbruch.",
        r_emo: "Die gereizte Grundanspannung besteht schon vor dem eigentlichen Streit und fungiert als S-internal-Vorbedingung."
      }
    },
    {
      id: "kvt_s_int_11",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Sandro (31 J., Höhen- und Flugangst)",
      statement: "Obwohl das Flugzeug noch ruhig am Gate steht, spürt Sandro beim Gedanken an mögliche Turbulenzen ein flaues Gefühl im Bauch und den wachsenden Wunsch, sofort wieder auszusteigen.",
      hint: "Abgrenzung S-internal vs. S-external: Löst hier ein reales äusseres Ereignis oder eine innere Vorwegnahme den Drang aus?",
      whyRight: "Entscheidend für die Abgrenzung: Draussen geschieht noch nichts Besonderes (das Flugzeug steht ruhig); der Auslöser sind die gedankliche Vorwegnahme von Turbulenzen, das flaue Bauchgefühl und der steigende Fluchtimpuls – also klar S-internal.",
      traps: {
        s_ext: "Eine schliessende Tür oder reale Turbulenzen wären S-external; hier betont die Aussage ausdrücklich, dass das Flugzeug ruhig steht und der Reiz aus Gedanken, Bauchgefühl und innerem Drang entsteht (S-internal).",
        r_emo: "Der beschriebene Zustand geht dem eigentlichen Problemverhalten (Panik/Verlassen des Flugzeugs) als innerer Auslöser unmittelbar voraus (S-internal)."
      }
    },
    {
      id: "kvt_s_int_12",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Bereits beim Aufwachen fühlt sich Lea innerlich wie gelähmt vor Erschöpfung und stellt sich in lebhaften Bildern vor, wie alle in der Klasse sie nach drei Fehltagen anstarren.",
      hint: "Abgrenzung S-internal vs. S-external: Ist die morgendliche Uhrzeit das Thema oder ihr inneres Erleben?",
      whyRight: "Gefühlte Erschöpfung und lebhafte mentale Vorstellungsbilder vor dem Aufstehen sind rein subjektive innere Auslösebedingungen (S-internal) – abzugrenzen von äusseren Morgenreizen wie Wecker oder Stundenplan (S-external).",
      traps: {
        s_ext: "Im Gegensatz zu Wecker, Dunkelheit oder Stundenplan (S-external) beschreibt diese Aussage ausschliesslich innere Zustände (Erschöpfungsgefühl und Vorstellungsbilder = S-internal).",
        r_kog: "Die Vorstellungsbilder beim Aufwachen bilden den unmittelbaren inneren Vorlauf, der das anschliessende Fernbleiben von der Schule überhaupt erst auslöst (S-internal)."
      }
    },

    // =========================================================================
    // K1 · S-EXTERNAL (12 Aussagen: 5 direkt, 7 ableiten – inkl. Abgrenzung zu S-Internal)
    // =========================================================================
    {
      id: "kvt_s_ext_01",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Jonas sitzt allein in seinem WG-Zimmer, der Schreibtisch ist voller unordentlicher Skripte, und das entsperrte Smartphone liegt direkt neben der Tastatur.",
      hint: "Welche objektiv beobachtbaren Umgebungsbedingungen liegen unmittelbar vor dem Problemverhalten vor?",
      whyRight: "Alleinsein im Zimmer, unordentliche Unterlagen und das griffbereite Smartphone sind objektiv von aussen beobachtbare äussere Rahmen- und Auslösebedingungen (S-external, nicht S-internal).",
      traps: {
        s_int: "Hier wird kein einziger innerer Gedanke und kein Gefühl genannt, sondern ausschliesslich objektiv sichtbare Raum- und Objektreize (S-external, nicht S-internal).",
        uf_soz: "Umweltfaktoren (K6) betreffen die biografische Entstehung; die konkrete Schreibtischsituation unmittelbar vor dem Prokrastinieren ist S-external.",
        w1: "Die Aussage beschreibt den vorhandenen äusseren Reiz, nicht eine therapeutische Massnahme zur Stimuluskontrolle."
      }
    },
    {
      id: "kvt_s_ext_02",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "In der wöchentlichen Teamsitzung richtet der Abteilungsleiter unerwartet das Wort an Nadia und bittet sie vor zwölf Kolleg:innen um eine spontane Einschätzung.",
      hint: "Was genau geschieht im äusseren Umfeld, das Nadias Problemreaktion anstösst?",
      whyRight: "Die unerwartete Ansprache durch den Vorgesetzten vor der gesamten Gruppe ist ein objektiv beobachtbarer äusserer sozialer Auslöser (S-external, abzugrenzen von inneren Befürchtungen in S-internal).",
      traps: {
        s_int: "Die Ansprache durch den Vorgesetzten vor zwölf Personen ist ein reales Ereignis im Aussen (S-external), kein innerer Gedanke oder Körperreiz (S-internal).",
        af: "Eine einzelne wiederkehrende Alltagssituation (Teamsitzung) ist ein situativer S-external-Trigger, kein lebensgeschichtlicher Auslöser der Gesamtstörung.",
        c_ke_n: "Es handelt sich um die Situation VOR Nadias Reaktion, nicht um eine Konsequenz danach."
      }
    },
    {
      id: "kvt_s_ext_03",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Im Kühlschrank stehen stets mehrere gekühlte Bierflaschen griffbereit, und Tobias verbringt den Freitagabend allein in seiner Wohnung.",
      hint: "Welche konkreten Umweltreize begünstigen das Problemverhalten unmittelbar?",
      whyRight: "Griffbereiter Alkohol im Kühlschrank und das Alleinsein am Freitagabend sind äussere situative Bedingungen (S-external) – im Unterschied zum subjektiven Einsamkeitsgefühl (S-internal).",
      traps: {
        s_int: "Alleinsein in der Wohnung und verfügbare Flaschen sind objektiv von aussen beobachtbare Bedingungen (S-external), nicht innere Gefühle wie Einsamkeit oder Suchtdruck (S-internal).",
        uf_fam: "Es wird die konkrete abendliche Auslösesituation beschrieben, keine familiäre Entwicklungsgeschichte."
      }
    },
    {
      id: "kvt_s_ext_04",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Montagmorgen um 06:45 Uhr klingelt der Wecker, draussen ist es noch dunkel, und auf dem Pult liegt der Stundenplan mit der doppelten Mathematiklektion.",
      hint: "Achte auf Ort, Zeit und konkrete äussere Hinweisreize.",
      whyRight: "Uhrzeit, Wochenbeginn und der sichtbare Stundenplan sind objektiv beobachtbare äussere Hinweisreize (S-external), die Leas Vermeidungsreaktion auslösen – ohne dass innere Zustände (S-internal) beschrieben werden.",
      traps: {
        s_int: "Hier werden ausschliesslich äussere Fakten (Uhrzeit, Dunkelheit, Stundenplan) benannt, keine inneren Gedanken, Bilder oder Empfindungen (S-internal).",
        af: "Der Montagmorgen wiederholt sich wöchentlich als situativer Trigger (S-external) und ist kein übergeordneter Auslöser der Störung (K8)."
      }
    },
    {
      id: "kvt_s_ext_05",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Sandro (31 J., Höhen- und Flugangst)",
      statement: "Nach dem Einsteigen schliesst die Crew die Flugzeugtür mit einem lauten Klacken, und die Sicherheitsdurchsage ertönt aus den Lautsprechern.",
      hint: "Wodurch wird die akute Angstreaktion im äusseren Kontext unmittelbar getriggert?",
      whyRight: "Das Schliessen der Tür und die Durchsage sind konkrete äussere akustische und räumliche Reize (S-external), die das Angsterleben von aussen antriggern.",
      traps: {
        r_phy: "Die Aussage beschreibt akustische und räumliche Umweltreize, noch keine körperliche Reaktion von Sandro.",
        s_int: "Geräusche und die geschlossene Tür sind von aussen messbare Situationsmerkmale (S-external), keine inneren Vorstellungen oder Körperempfindungen (S-internal)."
      }
    },
    {
      id: "kvt_s_ext_06",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Auf Alinas Sperrbildschirm ploppen abends mehrere Push-Meldungen mit zeitlich begrenzten Rabattcodes auf, während ihre Kreditkartendaten im Browser automatisch gespeichert sind.",
      hint: "Warum gehören Push-Meldungen und gespeicherte Kreditkartendaten in S-External statt S-Internal?",
      whyRight: "Push-Benachrichtigungen und die sofortige Verfügbarkeit der Zahlungsdaten wirken analog zu gehorteten Objekten als äussere situative Verfügbarkeits- und Auslösebedingungen (S-external, nicht S-internal).",
      traps: {
        s_int: "Die Push-Meldungen auf dem Display und gespeicherte Kreditkartendaten existieren objektiv im Aussen (Gerät/Umgebung) und sind damit S-external, nicht innere Unruhe (S-internal).",
        r_mot: "Das Speichern der Daten und die Push-Meldungen bestehen schon vor dem aktuellen Kaufakt und erleichtern ihn als S-external.",
        w1: "Eine Sperrung dieser Trigger wäre Stimuluskontrolle (1. Welle); das Vorhandensein der Trigger in der Analyse ist S-external."
      }
    },
    {
      id: "kvt_s_ext_07",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche in der Partnerschaft)",
      statement: "Kurz vor dem Abendessen bemerkt seine Partnerin in beiläufigem Ton, dass die Steuererklärung immer noch unerledigt auf dem Sideboard liegt.",
      hint: "Handelt es sich um einen inneren Reiz, eine Konsequenz (C) oder den äusseren Auslöser (S-external)?",
      whyRight: "Die hörbare Bemerkung der Partnerin geht dem Wutausbruch unmittelbar voraus und ist damit ein interpersoneller äusserer Auslöser (S-external) – im Unterschied zu Marcos eigenem Grübeln davor (S-internal).",
      traps: {
        s_int: "Hier wird das beobachtbare Verhalten einer anderen Person (die Bemerkung der Partnerin) beschrieben – ein interpersoneller äusserer Reiz (S-external), kein innerer Zustand (S-internal).",
        c_ke_n: "Konsequenzen (C) folgen zeitlich NACH dem Problemverhalten; diese Bemerkung löst die Eskalation erst aus.",
        uf_fam: "Es geht um den unmittelbaren Auslösemoment einer Episode, nicht um die langfristige Familienanamnese."
      }
    },
    {
      id: "kvt_s_ext_08",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Um 22:30 Uhr schickt seine Online-Gilde eine Einladung für einen nächtlichen Gruppen-Raid, während seine Eltern bereits im Nebenzimmer schlafen.",
      hint: "Welche Rolle spielen Einladung und fehlende soziale Kontrolle am Abend – internal oder external?",
      whyRight: "Die eingehende Nachricht der Gilde, die späte Uhrzeit und die Abwesenheit elterlicher Kontrolle bilden die objektiv beobachtbare äussere Gelegenheits- und Auslösestruktur (S-external).",
      traps: {
        s_int: "Nachricht der Gilde, Uhrzeit und schlafende Eltern sind rein äussere Umgebungsfaktoren (S-external) – nicht Davids innere Lust oder Anspannung (S-internal).",
        c_ke_p: "Die Einladung steht vor dem Spielen als Auslöser (S-external); erst das gemeinsame Lob während/nach dem Raid wäre eine positive externe Konsequenz.",
        uf_soz: "Die konkrete abendliche Einladung gehört zur situativen Mikroanalyse (S-external), nicht zur allgemeinen biografischen Sozialanamnese."
      }
    },
    {
      id: "kvt_s_ext_09",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle in der Partnerschaft)",
      statement: "Seine Partnerin legt ihr Smartphone kurz entsperrt auf den Küchentisch, geht duschen, und kurz darauf leuchtet eine Nachricht eines männlichen Arbeitskollegen auf.",
      hint: "Welche Funktion hat diese konkrete Konstellation im SORCK-Schema?",
      whyRight: "Das entsperrte Handy und die aufleuchtende Nachricht sind unmittelbar vorausgehende, objektiv beobachtbare äussere Reize (S-external), die Fabians Kontrollverhalten triggern.",
      traps: {
        s_int: "Zwar löst die Szene gleich Eifersucht aus, beschrieben sind hier jedoch rein äussere, objektiv beobachtbare Reize (S-external), keine inneren Gedanken oder Erinnerungen (S-internal).",
        r_mot: "Es wird noch nicht beschrieben, dass Fabian das Handy tatsächlich in die Hand nimmt."
      }
    },
    {
      id: "kvt_s_ext_10",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Auf dem Nachttisch leuchtet ein digitaler Wecker mit grossen roten Ziffern direkt in ihr Blickfeld, während das Schlafzimmer durch eine Strassenlaterne nur halb abgedunkelt ist.",
      hint: "Sind Schlafumgebung und leuchtender Wecker ein innerer Reiz, ein Personenfaktor oder eine äussere Bedingung?",
      whyRight: "Der sichtbare digitale Wecker und die fehlende Abdunkelung sind physikalisch messbare äussere Situationsbedingungen (S-external), die das nächtliche Wachliegen und Zeitprüfen triggern.",
      traps: {
        s_int: "Licht der Strassenlaterne und rote Weckerziffern sind reale Umweltreize im Raum (S-external) – abzugrenzen von inneren Sorgen oder Erwartungsspannung (S-internal).",
        pf_bio: "Es handelt sich um Umgebungsreize im Raum, nicht um biologische Personenmerkmale.",
        c_li_n: "Dies sind keine langfristigen Folgen des Schlafproblems, sondern direkte situative Auslösebedingungen."
      }
    },
    {
      id: "kvt_s_ext_11",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant)",
      statement: "Das gut besuchte Restaurant ist eng bestuhlt, der Tisch liegt weit weg von der Toilette, und vom Nachbartisch zieht starker Geruch nach fettigem Essen herüber.",
      hint: "Abgrenzung S-external vs. S-internal: Was genau löst hier die Anspannung aus – Körperempfindungen oder Raumreize?",
      whyRight: "Enge Bestuhlung, grosse Distanz zur Toilette und intensiver Essensgeruch sind allesamt objektiv von aussen feststellbare Umgebungsreize (S-external) – klar abzugrenzen vom inneren Völlegefühl oder Körperscannen (S-internal).",
      traps: {
        s_int: "Im Unterschied zu einem inneren Völlegefühl (S-internal) sind Sitzplatz, Raumenge und Essensgeruch reale Merkmale der äusseren Umgebung (S-external).",
        r_phy: "Es werden ausschliesslich Merkmale des Restaurants beschrieben, noch keine körperliche Angstreaktion Noemis."
      }
    },
    {
      id: "kvt_s_ext_12",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Beim Spaziergang durch die Innenstadt fährt mit lautem Martinshorn ein Rettungswagen direkt an Herrn R. vorbei, und auf dem Smartphone erscheint eine Eilmeldung über einen plötzlichen Herztod.",
      hint: "Abgrenzung S-external vs. S-internal: Woher stammen Martinshorn und Eilmeldung?",
      whyRight: "Der vorbeifahrende Rettungswagen und die sichtbare Eilmeldung sind eindeutige äussere Auslösereize (S-external), die die Angstspirale von aussen anstossen – abzugrenzen von inneren Körperwahrnehmungen oder Grübeln (S-internal).",
      traps: {
        s_int: "Martinshorn und Eilmeldung treffen von aussen auf Herrn R. ein (S-external) und entstehen nicht erst in seinem Körper oder seinen Gedanken (S-internal).",
        af: "Ein einzelnes Ereignis auf einem Spaziergang ist ein situativer S-external-Trigger, nicht der lebensgeschichtliche Störungsauslöser (K8)."
      }
    },

    // =========================================================================
    // K2 · R-KOGNITIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_r_kog_01",
      fieldId: "r_kog",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Während alle Kolleg:innen sie anschauen, schiesst Nadia durch den Kopf: «Gleich verliere ich den Faden, dann merken alle, dass ich völlig inkompetent bin.»",
      hint: "Steht hier ein konkreter automatischer Gedanke in der Akutsituation oder eine überdauernde Kernüberzeugung?",
      whyRight: "Der wörtliche, katastrophisierende Gedanke mitten in der Teamsitzung gehört eindeutig zur kognitiven Ebene der Problemreaktion (R-kognitiv).",
      traps: {
        o_ga: "O-Grundannahmen sind allgemeine, situationsübergreifende Kernsätze («Ich bin unfähig»); hier handelt es sich um einen konkreten situativen Gedanken («Gleich verliere ich den Faden...»).",
        s_int: "Der Gedanke tritt während der bereits laufenden Konfrontation als Reaktion auf den Auslöser auf, nicht als Vorlauf."
      }
    },
    {
      id: "kvt_r_kog_02",
      fieldId: "r_kog",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Vor der Wohnungstür denkt Herr M. zwingend: «Wenn ich jetzt nicht nochmals den Stecker überprüfe und es brennt, bin ich allein schuld am Tod der Nachbarn.»",
      hint: "Achte auf die unmittelbare situative Bewertung in der Handlungssituation.",
      whyRight: "Die konkrete Wenn-dann-Katastrophisierung in der akuten Situation vor der Tür ist eine kognitive Reaktion (R-kognitiv).",
      traps: {
        o_ga: "Auch wenn überhöhte Verantwortung dahintersteht, ist dieser spezifische Gedanke an den Stecker eine situative Kognition (R-kognitiv).",
        r_emo: "Es wird ein konkreter gedanklicher Inhalt zitiert, kein benanntes Gefühl."
      }
    },
    {
      id: "kvt_r_kog_03",
      fieldId: "r_kog",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Beim Lesen eines Forenbeitrags geht Céline sofort der Satz durch den Kopf: «Das sind genau meine Symptome – die Ärztin hat letzte Woche etwas übersehen!»",
      hint: "Welche der vier Reaktionsebenen (kognitiv, emotional, physiologisch, motorisch) ist hier direkt abgebildet?",
      whyRight: "Die unmittelbare gedankliche Schlussfolgerung beim Lesen ist ein situativer automatischer Gedanke auf der kognitiven Reaktionsebene (R-kognitiv).",
      traps: {
        s_int: "Das Ziehen in der Brust war der Auslöser; diese gedankliche Zuspitzung entsteht als Reaktion während des Checkens.",
        r_emo: "Angst schwingt mit, aber formuliert ist ein expliziter innerer Satz (R-kognitiv)."
      }
    },
    {
      id: "kvt_r_kog_04",
      fieldId: "r_kog",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Beim Blick auf die leere Word-Seite ist Jonas blitzschnell überzeugt: «Heute bringe ich ohnehin keinen einzigen brauchbaren Satz zustande – morgen habe ich sicher einen klareren Kopf.»",
      hint: "Prüfe genau: Rechtfertigender Gedanke in der Situation (R) oder stabile Grundannahme (O)?",
      whyRight: "Dieser situative Erlaubnis- und Abwertungsgedanke («Heute ... morgen ...») tritt unmittelbar beim Anblick der Aufgabe auf und ist daher R-kognitiv.",
      traps: {
        o_ga: "Die zeitliche Bindung an «Heute» und «morgen» zeigt klar einen situativen automatischen Gedanken statt einer lebensgeschichtlich stabilen Grundannahme.",
        c_ki_p: "Der Gedanke geht dem Wegklicken als Kognition voraus bzw. begleitet es; die spätere Erleichterung wäre C kurz intern +."
      }
    },
    {
      id: "kvt_r_kog_05",
      fieldId: "r_kog",
      difficulty: "ableiten",
      context: "Sandro (31 J., Höhen- und Flugangst)",
      statement: "Sobald die Kabinentür einrastet, rechnet Sandro innerlich jede Turbulenz als Vorboten eines Absturzes hoch und zählt zwanghaft die Sitzreihen bis zum Notausgang durch.",
      hint: "Welche Reaktionsebene umfasst katastrophisierendes Hochrechnen und mentales Durchzählen?",
      whyRight: "Sowohl das katastrophisierende Interpretieren als auch das rein mentale Durchzählen sind kognitive Prozesse innerhalb der Angstreaktion (R-kognitiv).",
      traps: {
        r_mot: "Das Zählen findet rein im Kopf (mental) statt und ist kein von aussen beobachtbares motorisches Verhalten.",
        r_emo: "Die Emotion (Panik) ist nur implizit; beschrieben sind konkrete kognitive Vorgänge."
      }
    },
    {
      id: "kvt_r_kog_06",
      fieldId: "r_kog",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche in der Partnerschaft)",
      statement: "Auf die beiläufige Frage seiner Partnerin hin schiesst Marco die Deutung ein: «Sie will mich absichtlich vorführen und macht mir schon wieder Vorwürfe!»",
      hint: "Warum ist diese feindselige Zuschreibung R-kognitiv und nicht S-internal?",
      whyRight: "Die sofortige feindselige Attribution erfolgt als Reaktion AUF die Bemerkung der Partnerin (S-external) und liegt damit auf der kognitiven Ebene von R.",
      traps: {
        s_int: "Da die Deutung erst durch die Bemerkung der Partnerin ausgelöst wird, ist sie Teil der abhängigen Reaktion R, nicht der vorausgehenden Bedingung S.",
        o_ga: "Es ist eine akute Situationsdeutung («Sie will mich ... schon wieder»), nicht eine generelle Grundannahme über Menschen insgesamt."
      }
    },

    // =========================================================================
    // K2 · R-EMOTIONAL (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_r_emo_01",
      fieldId: "r_emo",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Als alle Blicke auf ihr ruhen, überrollt Nadia eine Welle aus intensiver Scham, starker Angst und akuter Hilflosigkeit.",
      hint: "Welche Ebene der Reaktion beschreibt benannte Gefühlsqualitäten?",
      whyRight: "Scham, Angst und Hilflosigkeit als unmittelbare Reaktion auf den sozialen Auslöser gehören direkt zur emotionalen Ebene (R-emotional).",
      traps: {
        r_phy: "Es werden Gefühle genannt, keine vegetativen oder körperlichen Symptome.",
        c_ki_n: "Die Gefühle entstehen mitten in der Auslösesituation als Teil der Problemreaktion, nicht erst als Folge des eigenen Problemverhaltens."
      }
    },
    {
      id: "kvt_r_emo_02",
      fieldId: "r_emo",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Innerhalb von Sekunden schlägt Marcos Gereiztheit in brennende Wut und ein Gefühl tiefer Kränkung um.",
      hint: "Welche Ebene der Problemreaktion steht hier im Fokus?",
      whyRight: "Brennende Wut und Kränkung sind klar benannte Affekte innerhalb der akuten Reaktion (R-emotional).",
      traps: {
        s_int: "Die allgemeine Gereiztheit vorher wäre S-internal; das plötzliche Umschlagen in akute Wut und Kränkung auf den Reiz hin ist R-emotional.",
        r_mot: "Es wird noch keine aggressive Handlung (Schreien, Türenknallen) beschrieben."
      }
    },
    {
      id: "kvt_r_emo_03",
      fieldId: "r_emo",
      difficulty: "direkt",
      context: "Noemi (29 J., Angst vor Erbrechen)",
      statement: "Im Restaurant breiten sich bei Noemi schlagartig blanke Panik und ein intensives Gefühl des Ekels aus.",
      hint: "Ordne Panik und Ekel der passenden Reaktionsebene zu.",
      whyRight: "Panik und Ekel sind unmittelbare affektive Qualitäten in der Problemsituation (R-emotional).",
      traps: {
        r_phy: "Panik und Ekel sind emotionale Zustände; körperliche Begleiterscheinungen wie Übelkeit oder Schweissausbruch wären R-physiologisch.",
        r_kog: "Es wird kein Gedanke, sondern reines Gefühlserleben beschrieben."
      }
    },
    {
      id: "kvt_r_emo_04",
      fieldId: "r_emo",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & übermässiges Pflichtbewusstsein)",
      statement: "Wenn sie im Büro eine Zusatzaufgabe eigentlich ablehnen möchte, steigt sofort ein beklemmendes Gemisch aus Schuldgefühl und diffuser Versagensangst in ihr auf.",
      hint: "Achte auf den Zeitpunkt: Treten die Schuldgefühle NACH einer Handlung auf oder bereits ALS Reaktion auf die Anfrage?",
      whyRight: "Hier treten Schuldgefühl und Versagensangst bereits als unmittelbare emotionale Reaktion auf die Anforderung auf (R-emotional) und verhindern das Nein-Sagen.",
      traps: {
        c_ki_n: "Wichtiges Unterscheidungsmerkmal: Schuldgefühle nach dem Problemverhalten wären C kurz intern –; hier sind sie Teil der akuten Reaktion R vor/bei der Entscheidung.",
        r_kog: "Es werden affektive Zustände beschrieben, keine ausformulierten Kognitionen."
      }
    },
    {
      id: "kvt_r_emo_05",
      fieldId: "r_emo",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Kurz vor dem Griff ins Haar kippt ihre innere Anspannung in quälende Verzweiflung und unerträglichen Ärger über sich selbst.",
      hint: "Welche der 4 Ebenen umfasst Anspannung, Verzweiflung und Selbstärger im Prüfungsbeispiel?",
      whyRight: "Genau wie im Prüfungsbeispiel zählen akute Verzweiflung, Selbstärger und emotional erlebte Anspannung zur emotionalen Reaktionsebene (R-emotional).",
      traps: {
        s_int: "Die Ausgangs-Langeweile wäre S-internal; die akute affektive Zuspitzung in Verzweiflung und Wut gehört zur emotionalen Ebene von R.",
        r_phy: "Es werden keine körperlich-vegetativen Symptome wie Zittern oder Herzrasen genannt."
      }
    },
    {
      id: "kvt_r_emo_06",
      fieldId: "r_emo",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Beim Anblick der aufleuchtenden Nachricht auf dem Handy seiner Partnerin empfindet Fabian schlagartig stechende Eifersucht, Misstrauen und Verlustangst.",
      hint: "Grenze die akute Reaktion vom dahinterliegenden verletzten Grundbedürfnis ab.",
      whyRight: "Stechende Eifersucht und akute Verlustangst beim Anblick der Nachricht bilden die unmittelbare emotionale Reaktion (R-emotional).",
      traps: {
        gb_bin: "Eine biografische Bindungsverletzung gehört in K7 (Kontext); die situativ ausgelöste Verlustangst in der Küche ist R-emotional.",
        r_kog: "Misstrauische Gedanken wären R-kognitiv; hier stehen die akuten Gefühlszustände im Vordergrund."
      }
    },

    // =========================================================================
    // K2 · R-PHYSIOLOGISCH (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_r_phy_01",
      fieldId: "r_phy",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Sofort schiesst Nadia Hitze ins Gesicht, ihre Hände beginnen zu zittern, der Puls rast und ihr Mund wird schlagartig trocken.",
      hint: "Welche Ebene der Reaktion erfasst vegetative und körperliche Symptome?",
      whyRight: "Erröten/Hitze, Zittern, Herzrasen und Mundtrockenheit sind klassische autonome Symptome auf der physiologischen Reaktionsebene (R-physiologisch).",
      traps: {
        r_emo: "Dies sind messbare körperliche Reaktionen, keine Gefühlsbegriffe.",
        r_mot: "Unwillkürliches Zittern ist eine physiologische Reaktion, keine willentliche Handlung (R-motorisch)."
      }
    },
    {
      id: "kvt_r_phy_02",
      fieldId: "r_phy",
      difficulty: "direkt",
      context: "Sandro (31 J., Flug- und Höhenangst)",
      statement: "Beim Start des Flugzeugs verkrampft sich Sandros Brustkorb, seine Atmung wird flach und schnell, und kalter Schweiss bricht auf seiner Stirn aus.",
      hint: "Ordne die körperlichen Begleitreaktionen der entsprechenden Ebene zu.",
      whyRight: "Brustenge, Hyperventilation und Schweissausbruch bilden die vegetative Aktivierung auf der physiologischen Ebene (R-physiologisch).",
      traps: {
        s_int: "Die Symptome treten erst nach dem Auslöser (Start) als Teil der Angstreaktion auf, nicht als vorgelagerter Reiz.",
        pf_bio: "Es handelt sich um eine akute Stressreaktion in der Situation, nicht um eine dauerhafte biologische Vulnerabilität."
      }
    },
    {
      id: "kvt_r_phy_03",
      fieldId: "r_phy",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Beim Gedanken an die erste Schulstunde bekommt Lea krampfartige Bauchschmerzen, leichten Schwindel und eine spürbare Übelkeit.",
      hint: "Auf welcher Ebene von R zeigen sich Schwindel, Übelkeit und Bauchkrämpfe?",
      whyRight: "Krampfartige Bauchschmerzen, Schwindel und Übelkeit als unmittelbare Reaktion auf die bevorstehende Schule sind R-physiologisch.",
      traps: {
        pf_bio: "Es ist keine angeborene organische Erkrankung, sondern eine situative psychovegetative Reaktion in R.",
        r_mot: "Im Bett liegen zu bleiben wäre motorisch; die körperlichen Beschwerden sind physiologisch."
      }
    },
    {
      id: "kvt_r_phy_04",
      fieldId: "r_phy",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Während des Streits spannen sich Marcos Kiefer- und Schultermuskeln massiv an, sein Blutdruck schiesst hoch, und er nimmt die Stimme seiner Partnerin plötzlich nur noch wie durch Watte wahr.",
      hint: "Wohin gehört ein plötzlich auftretendes «Wie-durch-Watte»-Erleben (Dissoziation/Übererregung) gemäss Prüfungsbeispiel?",
      whyRight: "Sowohl starke muskuläre Anspannung und Blutdruckanstieg als auch dissoziative Übererregungsphänomene zählen gemäss PS1-4-Schema zu R-physiologisch.",
      traps: {
        r_kog: "Das Wahrnehmen «wie durch Watte» ist keine inhaltliche Kognition, sondern ein neurovegetatives bzw. dissoziatives Phänomen auf der physiologischen Ebene.",
        r_mot: "Unwillkürliche Kieferanspannung ist eine physiologische Reaktion, keine zielgerichtete motorische Handlung."
      }
    },
    {
      id: "kvt_r_phy_05",
      fieldId: "r_phy",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Kaum liegt sie im Bett, steigt ihr Ruhepuls spürbar an, ihre Beine fühlen sich unruhig und elektrisch aufgeladen an, und jede Müdigkeit ist körperlich wie weggeblasen.",
      hint: "Unterscheide körperliches Hyperarousal in der Situation von langfristiger Erschöpfung (C).",
      whyRight: "Der sofortige Pulsanstieg und die körperliche Übererregung (Hyperarousal) beim Hinlegen gehören zur physiologischen Ebene der Problemreaktion (R-physiologisch).",
      traps: {
        c_li_n: "Tagesmüdigkeit am nächsten Tag wäre eine Konsequenz; das akute körperliche Aufdrehen im Bett ist Teil von R-physiologisch.",
        s_int: "Die Reaktion tritt erst als Antwort auf das Hinlegen im Bett (konditionierter Auslöser) auf."
      }
    },
    {
      id: "kvt_r_phy_06",
      fieldId: "r_phy",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten nach Herzinfarkt)",
      statement: "Beim zügigen Treppensteigen bemerkt Herr R. ein stolperndes Herzklopfen, ein Engegefühl im Hals und weiche Knie.",
      hint: "Welcher Ebene gehört das körperliche Symptombild während der Angstattacke an?",
      whyRight: "Herzklopfen, Halsenge und weiche Knie sind körperlich-vegetative Reaktionen auf der physiologischen Ebene (R-physiologisch).",
      traps: {
        pf_bio: "Der frühere Herzinfarkt wäre ein biologischer Kontextfaktor (K5); die akute vegetative Angstreaktion beim Treppensteigen ist R-physiologisch.",
        r_mot: "Das sofortige Stehenbleiben wäre motorisch; die beschriebenen Körperreaktionen sind physiologisch."
      }
    },

    // =========================================================================
    // K2 · R-MOTORISCH (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_r_mot_01",
      fieldId: "r_mot",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Herr M. kehrt dreimal vom Treppenhaus in die Küche zurück, drückt alle Herdknöpfe laut zählend ab und fotografiert das Kochfeld mit seinem Handy.",
      hint: "Was wäre auf einer Videoaufnahme der Situation direkt sichtbar?",
      whyRight: "Zurückkehren, Drücken der Knöpfe und Fotografieren sind offen beobachtbare Handlungen und gehören zu R-motorisch.",
      traps: {
        o_bs: "Die übergeordnete Strategie («Kontrolle zur Sicherheit») gehört zu O; die konkrete beobachtbare Handlungskette in der Situation ist R-motorisch.",
        c_ki_p: "Das Ritual ist das Problemverhalten selbst (R), nicht dessen Folge (C)."
      }
    },
    {
      id: "kvt_r_mot_02",
      fieldId: "r_mot",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Jonas minimiert das geöffnete Prüfungsdokument, räumt stattdessen seinen Kleiderschrank auf und schaut anschliessend zwei Stunden lang Kurzvideos.",
      hint: "Welche Ebene beschreibt das konkret gezeigte Verhalten?",
      whyRight: "Dokument minimieren, Aufräumen als Ersatzhandlung und zweistündiges Videoschauen sind beobachtbares Problemverhalten auf der motorischen/Handlungsebene (R-motorisch).",
      traps: {
        s_ext: "Das Smartphone auf dem Tisch war der Auslöser; das aktive Wegklicken und Videoschauen ist die motorische Reaktion.",
        c_li_n: "Dass später Zeit fehlt, wäre eine langfristige Folge; das Ausweichverhalten selbst ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_03",
      fieldId: "r_mot",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Marco brüllt seine Partnerin an, schleudert den Schlüsselbund gegen die Wand und verlässt mit lautem Türenknallen die Wohnung.",
      hint: "Ordne dieses direkt beobachtbare Verhalten zu.",
      whyRight: "Brüllen, Werfen von Gegenständen und Türenknallen sind offene motorische Verhaltensweisen (R-motorisch).",
      traps: {
        r_emo: "Wut ist das Gefühl dahinter; beschrieben sind hier ausschliesslich sichtbare Handlungen (R-motorisch).",
        c_ke_n: "Die Reaktion der Partnerin darauf wäre C extern; Marcos eigenes Verhalten ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_04",
      fieldId: "r_mot",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Nadia senkt sofort den Blick auf ihren Notizblock, antwortet nur mit einem knappen «Da stimme ich zu» und meidet für den Rest der Sitzung jede Wortmeldung.",
      hint: "Zählen auch Vermeidung und «Nichts-Tun» (Blick abwenden, Schweigen) zur motorischen Ebene?",
      whyRight: "Ja! Auch offenes Sicherheits- und Vermeidungsverhalten wie Blickkontakt abbrechen, knappes Antworten und Schweigen zählt zur Handlungs-/motorischen Ebene (R-motorisch).",
      traps: {
        o_bs: "Hier geht es um das konkrete, beobachtbare Verhalten in genau dieser Teamsitzung (R-motorisch), nicht um das abstrakte biografische Muster in O.",
        c_ki_p: "Das Vermeidungsverhalten erzeugt erst die kurzfristige Erleichterung (C); das Verhalten selbst ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_05",
      fieldId: "r_mot",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Trotz übervoller Agenda lächelt Frau B. automatisch, nickt zustimmend und übernimmt die zwei zusätzlichen Dossiers, ohne nach einer Fristverlängerung zu fragen.",
      hint: "Welcher Ebene gehört das sichtbare Nachgeben und Übernehmen der Aufgabe an?",
      whyRight: "Lächeln, Nicken und das aktive Übernehmen der Dossiers bilden das beobachtbare Problemverhalten auf der motorischen/Handlungsebene (R-motorisch).",
      traps: {
        o_bs: "Überangepasstheit als generelle Strategie gehört zu O-Bewältigungsstrategien; die konkrete Handlung im Gespräch ist R-motorisch.",
        c_ke_p: "Erst das anschliessende Lob der Chefin wäre eine externe Konsequenz; das Übernehmen selbst ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_06",
      fieldId: "r_mot",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst nach Infarkt)",
      statement: "Mitten auf der Treppe bleibt Herr R. abrupt stehen, tastet mit zwei Fingern seinen Halspuls ab und ruft seine Ehefrau an, damit sie ihn mit dem Auto abholt.",
      hint: "Unterscheide zwischen körperlichem Symptom und aktivem Sicherheitsverhalten.",
      whyRight: "Stehenbleiben, Pulstasten und das Anrufen der Ehefrau sind willentliche motorische Handlungen bzw. Sicherheitsverhalten (R-motorisch).",
      traps: {
        r_phy: "Herzklopfen wäre physiologisch; das aktive Abtasten des Pulses und Telefonieren ist eine motorische Handlung (R-motorisch).",
        c_ke_p: "Dass die Frau tatsächlich kommt und beruhigt, wäre C extern +; der Anruf selbst gehört zu R-motorisch."
      }
    },

    // =========================================================================
    // K3 · C KURZFRISTIG INTERN POSITIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_ki_p_01",
      fieldId: "c_ki_p",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Bereits zwanzig Minuten nach den ersten beiden Bieren flaut Tobias' innere Anspannung spürbar ab und macht einer warmen Gleichgültigkeit Platz.",
      hint: "Achte auf die 3 Dimensionen: Zeithorizont (kurz/lang), Ort (intern/extern) und Bewertung aus Sicht des Verstärkungslernens (+/–).",
      whyRight: "Der rasche Spannungsabbau wirkt sofort (kurzfristig), findet in Tobias statt (intern) und ist entlastend/verstärkend (positiv im Sinne der Funktionalität / C–).",
      traps: {
        c_ki_n: "Obwohl Alkohol langfristig schadet, ist der unmittelbare Spannungsabbau für das Gehirn kurzfristig positiv/funktional (negative Verstärkung).",
        c_li_p: "Der Effekt tritt bereits nach zwanzig Minuten ein (kurzfristig), nicht über Monate."
      }
    },
    {
      id: "kvt_c_ki_p_02",
      fieldId: "c_ki_p",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Unmittelbar nachdem Herr M. das Foto des ausgeschalteten Herdes auf seinem Display gesehen hat, fällt die drückende Unruhe schlagartig von ihm ab.",
      hint: "Welche unmittelbare Funktion erfüllt das Kontrollritual im Inneren?",
      whyRight: "Die schlagartige Entlastung von der Unruhe tritt sofort (kurzfristig), im eigenen Erleben (intern) und angenehm/verstärkend (positiv) auf.",
      traps: {
        c_ke_p: "Es reagiert keine andere Person; die Erleichterung findet rein innerlich (intern) statt.",
        c_ki_n: "Der Wegfall eines unangenehmen Gefühls (Unruhe) ist lernpsychologisch eine positive/funktionale Konsequenz (negative Verstärkung)."
      }
    },
    {
      id: "kvt_c_ki_p_03",
      fieldId: "c_ki_p",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Im Moment des Klicks auf «Jetzt kaufen» erlebt Alina einen kurzen Glückskick und das angenehme Gefühl, sich etwas Besonderes gegönnt zu haben.",
      hint: "Wann tritt dieses Gefühl auf, wo entsteht es, und wirkt es belohnend?",
      whyRight: "Der sofortige Glückskick entsteht unmittelbar nach dem Verhalten (kurzfristig), im eigenen Erleben (intern) und ist subjektiv angenehm (positiv).",
      traps: {
        c_ke_p: "Der Glückskick ist ein innerer Zustand (intern), keine Rückmeldung aus dem sozialen Umfeld.",
        c_li_p: "Es handelt sich um einen sehr kurzen, unmittelbaren Effekt (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ki_p_04",
      fieldId: "c_ki_p",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Kaum hat ihre Mutter sie telefonisch krankgemeldet, verschwinden Leas Bauchkrämpfe fast vollständig, und sie fühlt sich wieder sicher und geschützt.",
      hint: "Führt das Verschwinden von Schmerz zu einer positiven oder negativen Konsequenz in der C-Matrix?",
      whyRight: "Das sofortige Abklingen der Bauchschmerzen und das Sicherheitsgefühl sind kurzfristig intern positiv – genau dieser Wegfall von Aversion (C–) hält die Schulvermeidung aufrecht.",
      traps: {
        c_ke_p: "Das Abmelden durch die Mutter löst es aus, aber beschrieben sind hier Leas inneres Sicherheitsgefühl und das Abklingen der Schmerzen (intern).",
        r_phy: "Es geht um die Folge NACH dem Vermeidungsverhalten (Abklingen der Symptome), nicht um die ursprüngliche Angstreaktion."
      }
    },
    {
      id: "kvt_c_ki_p_05",
      fieldId: "c_ki_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Direkt nach dem Brüllen und Türenknallen spürt Marco für einige Minuten ein starkes Gefühl von Handlungsfähigkeit und Luft-gemacht-Haben.",
      hint: "Auch wenn Wutausbrüche sozial problematisch sind: Was ist ihre unmittelbare innere Funktionalität?",
      whyRight: "Das kurzzeitige Erleben von Druckablass und Handlungsfähigkeit erklärt die unmittelbare innere Funktionalität (C kurz intern +).",
      traps: {
        c_ki_n: "Reue und Scham folgen oft später; das hier beschriebene Gefühl von Druckablass und Kontrolle ist kurzfristig intern positiv.",
        c_ke_p: "Es wird keine Reaktion der Partnerin beschrieben, sondern Marcos eigenes inneres Erleben."
      }
    },
    {
      id: "kvt_c_ki_p_06",
      fieldId: "c_ki_p",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Sobald Jonas das Prüfungsdokument schliesst und die Videos startet, rückt die Angst vor dem Durchfallen sofort in den Hintergrund und er fühlt sich momentweise unbeschwert.",
      hint: "Warum ist Prokrastination kurzfristig so wirksam?",
      whyRight: "Das sofortige Ausblenden der Versagensangst und die momentane Unbeschwertheit wirken als kurzfristige interne positive Konsequenz (negative Verstärkung).",
      traps: {
        c_li_p: "«Sofort» und «momentweise» markieren eindeutig den kurzfristigen Zeithorizont.",
        r_emo: "Die Unbeschwertheit entsteht erst als Folge des Wegklickens (C), nicht als ursprüngliche Reaktion auf die Lernaufgabe."
      }
    },

    // =========================================================================
    // K3 · C KURZFRISTIG INTERN NEGATIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_ki_n_01",
      fieldId: "c_ki_n",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Nur eine Viertelstunde nach der Bestellbestätigung überkommen Alina sofort heftige Schuldgefühle und Ärger über die eigene Disziplinlosigkeit.",
      hint: "Achte auf Zeitabstand (15 Minuten), Ort (in Alina) und Qualität (Schuld/Ärger).",
      whyRight: "Heftige Schuldgefühle und Selbstärger kurz nach dem Kauf sind eine kurzfristige, interne und unangenehme Folge (C kurz intern –).",
      traps: {
        c_li_n: "Fünfzehn Minuten nach dem Kauf ist klar kurzfristig; Überschuldung über Monate wäre langfristig.",
        r_emo: "Die Schuldgefühle entstehen erst NACH dem Kauf als Konsequenz (C), nicht als auslösende Reaktion."
      }
    },
    {
      id: "kvt_c_ki_n_02",
      fieldId: "c_ki_n",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Kaum sitzt Marco nach dem Türenknallen im Auto, schämt er sich zutiefst für seinen Kontrollverlust und ist innerlich von sich selbst angewidert.",
      hint: "Folgt diese Scham unmittelbar auf das Verhalten und spielt sie sich im Inneren ab?",
      whyRight: "Unmittelbare Scham und Selbstekel direkt nach dem Ausbruch sind eine kurzfristige interne negative Konsequenz (C kurz intern –).",
      traps: {
        c_ke_n: "Es wird keine Reaktion der Partnerin beschrieben, sondern Marcos eigenes inneres Erleben.",
        c_ki_p: "Scham und Ekel über sich selbst sind klar aversiv/negativ, nicht entlastend."
      }
    },
    {
      id: "kvt_c_ki_n_03",
      fieldId: "c_ki_n",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Am nächsten Morgen wacht Tobias mit dröhnenden Kopfschmerzen, Übelkeit und einem dumpfen Gefühl von Selbstenttäuschung auf.",
      hint: "Ordne den Kater am nächsten Morgen nach Zeithorizont, Ort und Valenz ein.",
      whyRight: "Körperlicher Kater und Selbstenttäuschung am nächsten Morgen sind unmittelbare/kurzfristige interne negative Folgen des abendlichen Konsums (C kurz intern –).",
      traps: {
        c_li_n: "Ein Kater am Folgemorgen ist noch eine direkte, kurzfristige Folge einer einzelnen Episode; Leberschäden oder Abhängigkeit wären langfristig.",
        r_phy: "Kopfschmerzen und Übelkeit treten erst als Folge NACH dem Trinken auf (C), nicht als auslösende Reaktion (R)."
      }
    },
    {
      id: "kvt_c_ki_n_04",
      fieldId: "c_ki_n",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Noch auf dem Rückweg von der Teamsitzung an ihren Arbeitsplatz grübelt Nadia beschämt darüber nach, wie «klein und unsichtbar» sie sich gerade wieder gemacht hat.",
      hint: "Unterscheide Grübeln VOR der Situation (S) von beschämtem Nachgrübeln DIREKT NACH der Vermeidung (C).",
      whyRight: "Das sofortige selbstabwertende Nachgrübeln direkt im Anschluss an ihr Schweigen ist eine kurzfristige interne negative Konsequenz (C kurz intern –).",
      traps: {
        s_int: "Dieses Grübeln folgt direkt auf ihr Verhalten in der Sitzung und ist daher eine Konsequenz (C), kein Auslöser (S).",
        c_li_n: "Es geschieht unmittelbar auf dem Rückweg von genau dieser Sitzung (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ki_n_05",
      fieldId: "c_ki_n",
      difficulty: "ableiten",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Nachdem Céline eine Stunde lang seltene Herzerkrankungen gegoogelt hat, stösst sie auf immer bedrohlichere Fallberichte, sodass ihre innere Panik am Ende noch höher ist als zuvor.",
      hint: "Was passiert, wenn ein Beruhigungsversuch noch in derselben Stunde nach hinten losgeht?",
      whyRight: "Die unmittelbar aus dem Googeln resultierende Zuspitzung der eigenen Panik ist eine kurzfristige interne negative Konsequenz (C kurz intern –).",
      traps: {
        c_ki_p: "Anders als erhofft tritt hier keine Entlastung ein, sondern eine sofortige Verschlechterung im eigenen Erleben (negativ).",
        r_emo: "Der Text beschreibt ausdrücklich das Ergebnis NACH einer Stunde Googeln («am Ende noch höher»)."
      }
    },
    {
      id: "kvt_c_ki_n_06",
      fieldId: "c_ki_n",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Direkt nachdem sie aufgehört hat zu zupfen, blickt Mira auf die Haare auf ihrem Schreibtisch, spürt ein schmerzendes Brennen an der Kopfhaut und fühlt sich machtlos.",
      hint: "Welche beiden Konsequenzen treffen hier sofort nach dem Verhalten zusammen?",
      whyRight: "Das sofortige körperliche Brennen und das Gefühl von Machtlosigkeit sind unmittelbare interne negative Konsequenzen (C kurz intern –).",
      traps: {
        c_li_n: "Sichtbare kahle Stellen über Monate wären langfristig; das akute Brennen und Erschrecken direkt nach der Episode ist kurzfristig.",
        r_phy: "Das Brennen tritt nach dem Zupfen als dessen Folge auf (C), nicht als vorausgehendes Symptom."
      }
    },

    // =========================================================================
    // K3 · C KURZFRISTIG EXTERN POSITIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_ke_p_01",
      fieldId: "c_ke_p",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Als Frau B. die zusätzlichen Dossiers übernimmt, bedankt sich ihre Vorgesetzte sofort überschwänglich und lobt sie vor dem Team als «unverzichtbare Stütze».",
      hint: "Von wem kommt diese Reaktion, wann kommt sie, und verstärkt sie das Verhalten?",
      whyRight: "Das sofortige Lob der Vorgesetzten stammt aus dem Umfeld (extern), folgt unmittelbar (kurzfristig) und wirkt sozial belohnend (positiv).",
      traps: {
        c_ki_p: "Das Lob kommt von aussen (Vorgesetzte), nicht aus dem eigenen inneren Erleben.",
        c_le_p: "Es handelt sich um die unmittelbare Reaktion direkt im Gespräch (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_p_02",
      fieldId: "c_ke_p",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Nachdem Lea unter Tränen über Bauchschmerzen geklagt hat, lässt ihre Mutter die Arbeit kurz liegen, kocht ihr sofort Tee und bleibt tröstend bei ihr am Bett sitzen.",
      hint: "Welche unmittelbare soziale Verstärkung erhält das Problemverhalten?",
      whyRight: "Sofortige Fürsorge, Tee und ungeteilte Zuwendung der Mutter sind eine kurzfristige externe positive Konsequenz (C kurz extern +).",
      traps: {
        uf_fam: "Hier geht es um die konkrete unmittelbare Folgereaktion auf ein akutes Verhalten (C), nicht um die allgemeine biografische Erziehung.",
        c_le_p: "Das Kochen von Tee und Sitzenbleiben passiert unmittelbar am selben Morgen (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_p_03",
      fieldId: "c_ke_p",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Als David mitten in der Nacht doch noch zum Raid dazustösst, jubeln seine Online-Mitspieler im Voice-Chat und feiern ihn als «Retter der Runde».",
      hint: "Achte auf Quelle (Mitspieler), Zeitpunkt (sofort) und Wirkung (Anerkennung).",
      whyRight: "Sofortiger Jubel und soziale Anerkennung durch die Gilde sind eine kurzfristige externe positive Konsequenz (C kurz extern +).",
      traps: {
        s_ext: "Die Einladung vorher war S-external; das Feiern nach seinem Beitritt ist die nachfolgende Konsequenz (C kurz extern +).",
        c_ki_p: "Der Jubel kommt als sichtbare Reaktion von aussen (extern)."
      }
    },
    {
      id: "kvt_c_ke_p_04",
      fieldId: "c_ke_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Erschrocken über Marcos Lautstärke bricht seine Partnerin das Gespräch über die Steuererklärung sofort ab und zieht sich still ins Wohnzimmer zurück.",
      hint: "Warum ist das Verstummen der Partnerin für das Verhalten lernpsychologisch «positiv»?",
      whyRight: "Aus Sicht der Verstärkungslogik beendet der Wutausbruch die unliebsame Forderung der Partnerin sofort – eine klassische kurzfristige externe positive Konsequenz (Wegfall eines äusseren Drucks / C–).",
      traps: {
        c_ke_n: "Obwohl die Beziehung darunter leidet, erreicht das Brüllen unmittelbar, dass die unliebsame Forderung verstummt – funktional wirkt dies kurzfristig verstärkend (+).",
        c_le_n: "Eine langfristige Entfremdung wäre C lang extern –; der sofortige Gesprächsabbruch wirkt unmittelbar als Entlastung von aussen."
      }
    },
    {
      id: "kvt_c_ke_p_05",
      fieldId: "c_ke_p",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Nach seinem besorgten Anruf lässt seine Ehefrau sofort alles stehen, holt ihn mit dem Auto ab und übernimmt für den Rest des Tages alle Einkäufe und Erledigungen.",
      hint: "Was geschieht unmittelbar im äusseren Umfeld als Folge des Sicherheitsverhaltens?",
      whyRight: "Die sofortige Entlastung von Alltagsaufgaben und fürsorgliche Präsenz der Ehefrau wirken als kurzfristige externe positive Konsequenz (C kurz extern +).",
      traps: {
        res_s: "Eine unterstützende Partnerin kann zwar eine Ressource sein, hier wird jedoch konkret die problematisch verstärkende Folge auf das Schonverhalten beschrieben (C kurz extern +).",
        c_ki_p: "Abholen und Einkäufe-Übernehmen sind Handlungen einer anderen Person (extern)."
      }
    },
    {
      id: "kvt_c_ke_p_06",
      fieldId: "c_ke_p",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Durch ihr knappes «Da stimme ich zu» wendet sich der Abteilungsleiter sofort dem nächsten Kollegen zu und stellt Nadia für den Rest der Sitzung keine Rückfragen mehr.",
      hint: "Warum wirkt das Wegwenden des Chefs wie eine unmittelbare Verstärkung von aussen?",
      whyRight: "Dass der Vorgesetzte sofort von ihr ablässt und sie in Ruhe lässt, ist eine unmittelbare äussere Entlastung (negative Verstärkung aus dem Umfeld = C kurz extern +).",
      traps: {
        c_ki_p: "Das Aufatmen in Nadia wäre intern; hier ist explizit das Verhalten des Abteilungsleiters beschrieben (extern).",
        s_ext: "Das Ansprechen war S-external; das sofortige Weitergehen nach ihrer knappen Antwort ist C kurz extern +."
      }
    },

    // =========================================================================
    // K3 · C KURZFRISTIG EXTERN NEGATIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_ke_n_01",
      fieldId: "c_ke_n",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Als seine Partnerin ihn mit ihrem entsperrten Handy in der Hand erwischt, reagiert sie sofort empört und wirft ihm wütend vor, er habe kein Vertrauen zu ihr.",
      hint: "Wer reagiert hier, wann, und ist die Rückmeldung angenehm oder unangenehm?",
      whyRight: "Die sofortige Empörung und der Vertrauensvorwurf der Partnerin sind eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      traps: {
        s_ext: "Die Empörung erfolgt NACH dem Kontrollverhalten als Reaktion darauf (C), nicht vorher.",
        c_le_n: "Es handelt sich um die unmittelbare Reaktion direkt im Moment des Erwischtwerdens (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_n_02",
      fieldId: "c_ke_n",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Weil Herr M. nochmals dreimal in die Wohnung zurückkehrt, kommt er zwanzig Minuten zu spät zum Kundenmeeting und fängt sich einen genervten Seitenblick seines Chefs ein.",
      hint: "Beachte Zeithorizont (direkt beim Termin) und Quelle (Chef).",
      whyRight: "Die unmittelbare Verspätung mit genervter Reaktion des Vorgesetzten ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      traps: {
        c_ki_n: "Ein genervter Seitenblick des Chefs ist eine äussere soziale Rückmeldung (extern), kein inneres Gefühl.",
        c_le_n: "Eine Abmahnung nach Monaten wäre langfristig; die unmittelbare Reaktion beim einzelnen Meeting ist kurzfristig."
      }
    },
    {
      id: "kvt_c_ke_n_03",
      fieldId: "c_ke_n",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Da Jonas seinen Abschnitt für das Gruppenreferat nicht rechtzeitig liefert, schreiben ihm die anderen Studierenden am Abend verärgerte Nachrichten im Gruppenchat.",
      hint: "Welche Dimensionen treffen auf verärgerte Nachrichten noch am selben Abend zu?",
      whyRight: "Die sofortige Verärgerung der Gruppenmitglieder im Chat ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      traps: {
        c_ki_n: "Die Nachrichten kommen von aussen (extern), nicht aus Jonas' innerem Erleben.",
        c_le_n: "Es handelt sich um die direkte Rückmeldung am selben Abend (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_n_04",
      fieldId: "c_ke_n",
      difficulty: "ableiten",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Als Céline am Abend zum dritten Mal dieselbe Frage zu ihrem Puls stellt, winkt ihr Mitbewohner spürbar gereizt ab und sagt, er wolle das Thema heute nicht mehr hören.",
      hint: "Warum ist diese Abfuhr ein wichtiger Baustein in der C-Matrix?",
      whyRight: "Das gereizte Abblocken des Mitbewohners direkt auf das Rückversicherungsfragen hin ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      traps: {
        c_ke_p: "Manchmal beruhigt das Umfeld (extern +); hier jedoch weist der Mitbewohner sie gereizt ab (extern –).",
        uf_soz: "Es ist eine direkte situative Folge auf das Rückversicherungsverhalten, kein biografischer Hintergrundfaktor."
      }
    },
    {
      id: "kvt_c_ke_n_05",
      fieldId: "c_ke_n",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Am nächsten Morgen entsteht am Frühstückstisch sofort ein heftiger Streit mit seinem Vater, weil David erneut verschlafen und die Berufsschule verpasst hat.",
      hint: "Wann tritt dieser Streit auf und von wem geht er aus?",
      whyRight: "Der sofortige morgendliche Streit mit dem Vater als direkte Folge der durchgespielten Nacht ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      traps: {
        af: "Ein wiederkehrender morgendlicher Streit nach einer Gaming-Nacht ist eine situative Konsequenz (C), nicht der übergeordnete Störungsauslöser (K8).",
        c_le_n: "Es geht um die unmittelbare Konfrontation am nächsten Morgen (kurzfristig), nicht um den drohenden Lehrabbruch."
      }
    },
    {
      id: "kvt_c_ke_n_06",
      fieldId: "c_ke_n",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant)",
      statement: "Als Noemi mitten während der Vorspeise fluchtartig das Lokal verlässt, reagieren ihre Freundinnen irritiert und schreiben ihr verwirrt, ob sie etwas Falsches gesagt hätten.",
      hint: "Handelt es sich um eine kurz- oder langfristige, interne oder externe Folge?",
      whyRight: "Die sofortige Irritation und Verwirrung der Freundinnen beim fluchtartigen Verlassen ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      traps: {
        c_le_n: "Dass sie künftig nicht mehr eingeladen wird, wäre langfristig; die unmittelbare Irritation am Abend selbst ist kurzfristig.",
        c_ki_n: "Die irritierte Reaktion kommt aus dem sozialen Umfeld (extern)."
      }
    },

    // =========================================================================
    // K3 · C LANGFRISTIG INTERN POSITIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_li_p_01",
      fieldId: "c_li_p",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Indem Jonas schwierige Prüfungen immer wieder verschiebt, hält er über Semester hinweg die schützende Überzeugung aufrecht, er hätte es «mit genügend Vorbereitung locker geschafft».",
      hint: "Warum kann ein problematisches Verhalten über lange Zeit einen inneren «Gewinn» (Selbstwertschutz) bringen?",
      whyRight: "Der anhaltende Selbstwertschutz durch Self-Handicapping über Semester hinweg ist eine klassische langfristige interne positive Konsequenz (C lang intern +).",
      traps: {
        c_ki_p: "«Über Semester hinweg» zeigt den langfristigen Effekt auf das Selbstkonzept, nicht bloss eine momentane Erleichterung.",
        o_ga: "Es beschreibt die funktionale Folge des Aufschiebens über die Zeit, keine Grundannahme."
      }
    },
    {
      id: "kvt_c_li_p_02",
      fieldId: "c_li_p",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Über die letzten Jahre hat David sich durch die virtuelle Spielwelt ein stabiles Gefühl von Kompetenz und Status aufgebaut, ohne sich den unsicheren Entwicklungsaufgaben des Erwachsenwerdens stellen zu müssen.",
      hint: "Denke an Folie 11 des Prüfungsbeispiels: Wohin gehört die langfristige Vermeidung von Entwicklungsaufgaben?",
      whyRight: "Wie im Prüfungsbeispiel gehören anhaltendes Kompetenzerleben in einer Nische und die Vermeidung anspruchsvoller Entwicklungsaufgaben zu C langfristig intern positiv.",
      traps: {
        c_le_p: "Hier steht Davids inneres Kompetenz- und Entlastungserleben im Fokus (intern), nicht konkrete Reaktionen Dritter.",
        c_li_n: "Objektiv schadet die Entwicklungsverzögerung zwar, psychologisch wirkt die dauerhafte Vermeidung von Überforderung jedoch als langfristiger interner Gewinn (+)."
      }
    },
    {
      id: "kvt_c_li_p_03",
      fieldId: "c_li_p",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Durch ihre jahrelange ständige Verfügbarkeit bewahrt sich Frau B. dauerhaft das innere Selbstbild, ein besonders wertvoller und moralisch tadelloser Mensch zu sein.",
      hint: "Welcher langfristige innere Gewinn stabilisiert ihre Überlastung?",
      whyRight: "Die jahrelange Aufrechterhaltung eines positiven Selbstbildes ist eine langfristige interne positive Konsequenz (C lang intern +).",
      traps: {
        o_ga: "Die Grundannahme wäre «Nur wenn ich alles gebe, bin ich wertvoll»; der Satz beschreibt die langfristige Folge/Belohnung des Verhaltens (C lang intern +).",
        c_le_p: "Das innere Selbstbild spielt sich in Frau B. ab (intern), nicht als äussere Belohnung."
      }
    },
    {
      id: "kvt_c_li_p_04",
      fieldId: "c_li_p",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Durch das monatelange Fernbleiben entgeht Lea dauerhaft jeder schulischen Leistungsbewertung und muss sich ihren Befürchtungen vor sozialer Ablehnung in der Klasse nicht aussetzen.",
      hint: "Ist dauerhaftes Entgehen von Leistungs- und Bewertungsdruck eine kurz- oder langfristige interne Funktion?",
      whyRight: "Die über Monate hinweg aufrechterhaltene Vermeidung von Leistungs- und Ablehnungsrisiken ist ein langfristiger interner funktionaler Gewinn (C lang intern +).",
      traps: {
        c_li_n: "Notenabfall wäre C lang intern/extern –; das dauerhafte Verschontbleiben von Angst und Bewertung erklärt hingegen die langfristige Aufrechterhaltung (+).",
        c_ki_p: "«Monatelang» und «dauerhaft» kennzeichnen klar die langfristige Ebene."
      }
    },
    {
      id: "kvt_c_li_p_05",
      fieldId: "c_li_p",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Über die Monate gibt ihm das konsequente Vermeiden körperlicher Anstrengung das subjektive Gefühl, sein Herz selbst aktiv zu schützen und die Kontrolle über ein mögliches Rückfallrisiko zu behalten.",
      hint: "Welche langfristige innere Funktion stabilisiert sein Schonverhalten trotz aller Nachteile?",
      whyRight: "Das über Monate empfundene innere Kontroll- und Sicherheitsgefühl durch das Schonverhalten gehört zu C langfristig intern positiv.",
      traps: {
        c_ki_p: "Es geht nicht um die Erleichterung in einer einzelnen Minute, sondern um ein über Monate anhaltendes subjektives Kontrollgefühl (langfristig).",
        c_le_p: "Subjektives Sicherheits- und Kontrollgefühl ist ein rein innerer Zustand (intern)."
      }
    },
    {
      id: "kvt_c_li_p_06",
      fieldId: "c_li_p",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Indem Nadia über Jahre hinweg im Hintergrund bleibt und Leitungsaufgaben ablehnt, schützt sie sich dauerhaft vor der inneren Belastung, für Fehlentscheidungen persönlich geradestehen zu müssen.",
      hint: "Wohin gehört dauerhafter Schutz vor Verantwortungsdruck im eigenen Erleben?",
      whyRight: "Die über Jahre hinweg bestehende innere Entlastung von Verantwortungs- und Fehlerdruck ist eine langfristige interne positive Konsequenz (C lang intern +).",
      traps: {
        c_li_n: "Verpasste Karrierechancen wären C lang extern/intern –; der anhaltende innere Schutz vor Fehlerdruck ist die aufrechterhaltende positive Funktion (+).",
        o_bs: "Die Aussage benennt die langfristige Folge (Schutz vor Belastung), nicht die Strategie selbst."
      }
    },

    // =========================================================================
    // K3 · C LANGFRISTIG INTERN NEGATIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_li_n_01",
      fieldId: "c_li_n",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Über das letzte Jahr hat sich bei Tobias eine deutliche Toleranzentwicklung eingestellt, seine körperliche Fitness ist stark gesunken und sein Selbstvertrauen bröckelt zusehends.",
      hint: "Achte auf den Zeitraum (über das letzte Jahr) und den Ort der Schäden (Körper & Selbstbild).",
      whyRight: "Toleranzentwicklung, nachlassende Fitness und sinkendes Selbstvertrauen sind langfristige interne negative Konsequenzen (C lang intern –).",
      traps: {
        c_ki_n: "Toleranzentwicklung und anhaltender Selbstvertrauensverlust entstehen erst über lange Zeit (langfristig).",
        pf_bio: "Dies ist keine biografische Ursache vor Störungsbeginn, sondern eine Folge des fortgesetzten Konsums (C)."
      }
    },
    {
      id: "kvt_c_li_n_02",
      fieldId: "c_li_n",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung)",
      statement: "Nach Monaten des Zupfens haben sich deutlich sichtbare kahle Stellen gebildet, und Mira erlebt eine anhaltende gedrückte Stimmung sowie chronische Scham über ihr Aussehen.",
      hint: "Ordne dauerhafte körperliche Folgen und anhaltende Scham in die C-Matrix ein.",
      whyRight: "Bleibende kahle Stellen (analog zu Narben im Prüfungsbeispiel) sowie anhaltende Niedergeschlagenheit und Scham sind C langfristig intern negativ.",
      traps: {
        c_ki_n: "Kahle Stellen und chronische Scham entwickeln sich erst über Monate (langfristig).",
        c_le_n: "Es sind Folgen am eigenen Körper und im eigenen Erleben (intern), noch keine Reaktionen anderer."
      }
    },
    {
      id: "kvt_c_li_n_03",
      fieldId: "c_li_n",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Mit den Jahren haben sich die Kontrollrituale immer weiter ausgedehnt, sodass Herr M. heute über zwei Stunden täglich dafür aufwendet und dauerhaft erschöpft ist.",
      hint: "Wohin gehört die langfristige Ausweitung und Chronifizierung eines Symptoms?",
      whyRight: "Die zunehmende Ausprägung der Zwänge über Jahre und chronische Erschöpfung gehören zu C langfristig intern negativ.",
      traps: {
        af: "Die Ausweitung der Zwänge ist eine Folge der ständigen negativen Verstärkung (C lang intern –), kein externer Auslöser.",
        c_ki_n: "Die Ausweitung auf zwei Stunden täglich ist ein langfristiger Prozess."
      }
    },
    {
      id: "kvt_c_li_n_04",
      fieldId: "c_li_n",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Durch das monatelange körperliche Schonen baut sich seine Muskel- und Ausdauerleistung stark ab, sodass sein Herz schon bei kleinster Belastung schneller schlägt und seine Angst weiter wächst.",
      hint: "Dekonditionierung und wachsende Angst über Monate – K5 (Personenfaktor) oder C-Matrix?",
      whyRight: "Die körperliche Dekonditionierung und die daraus resultierende Verstärkung der Herzangst sind direkte langfristige Folgen des Schonverhaltens (C lang intern –).",
      traps: {
        pf_bio: "Die Dekonditionierung ist nicht Ursache vor dem Problem, sondern entsteht erst als Folge des monatelangen Schonverhaltens.",
        r_phy: "Es beschreibt keinen einzelnen Angstmoment, sondern einen monatelangen Abbauprozess (C lang intern –)."
      }
    },
    {
      id: "kvt_c_li_n_05",
      fieldId: "c_li_n",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen)",
      statement: "Durch die immer strengeren Essens- und Restauranttabus hat Noemi in einem Jahr sieben Kilogramm abgenommen und verliert zunehmend das Vertrauen in die Belastbarkeit ihres eigenen Körpers.",
      hint: "Welcher Zeithorizont und welcher Wirkort liegen hier vor?",
      whyRight: "Anhaltender Gewichtsverlust und der schleichende Verlust von Körpervertrauen über ein Jahr hinweg sind langfristige interne negative Folgen (C lang intern –).",
      traps: {
        c_le_n: "Gewichtsverlust und sinkendes Körpervertrauen betreffen direkt Noemis Körper und Psyche (intern).",
        pf_psy: "Der Vertrauensverlust entsteht hier als Folge der anhaltenden Vermeidung, nicht als ursprüngliche Vulnerabilität."
      }
    },
    {
      id: "kvt_c_li_n_06",
      fieldId: "c_li_n",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen)",
      statement: "Durch das anhaltende nächtliche Grübeln und Prüfen der Uhr verknüpft ihr Gehirn das Bett immer stärker mit Wachheit, und ihre Konzentrationsfähigkeit baut über Monate hinweg merklich ab.",
      hint: "Wohin gehören chronische Konzentrationsdefizite und sich verfestigende Konditionierung?",
      whyRight: "Die sich über Monate verfestigende Schlafstörung und nachlassende kognitive Leistungsfähigkeit sind langfristige interne negative Konsequenzen (C lang intern –).",
      traps: {
        c_ki_n: "Es handelt sich nicht um Müdigkeit nach einer einzelnen Nacht, sondern um einen über Monate fortschreitenden Abbau (langfristig).",
        r_kog: "Es wird keine einzelne situative Kognition beschrieben, sondern das langfristige Resultat des Verhaltens."
      }
    },

    // =========================================================================
    // K3 · C LANGFRISTIG EXTERN POSITIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_le_p_01",
      fieldId: "c_le_p",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Über die Jahre hinweg gilt Frau B. in der gesamten Abteilung als äusserst beliebt und loyal, und ihr Vorgesetzter spricht ihr bei jedem Jahresgespräch höchste Anerkennung aus.",
      hint: "Welche langfristige soziale Belohnung aus dem Umfeld stabilisiert ihr Verhalten?",
      whyRight: "Dauerhafte Beliebtheit im Team und regelmässige Anerkennung in Jahresgesprächen sind langfristige externe positive Konsequenzen (C lang extern +).",
      traps: {
        c_ke_p: "«Über die Jahre» und «bei jedem Jahresgespräch» verweisen eindeutig auf die langfristige Ebene.",
        c_li_p: "Beliebtheit und Lob in Gesprächen kommen vom sozialen Umfeld (extern)."
      }
    },
    {
      id: "kvt_c_le_p_02",
      fieldId: "c_le_p",
      difficulty: "direkt",
      context: "Herr R. (58 J., Herzangst & Schonverhalten)",
      statement: "Seit dem Infarkt nehmen seine erwachsenen Kinder und seine Ehefrau dauerhaft Rücksicht, besuchen ihn deutlich häufiger als früher und halten ihm alle anstrengenden Arbeiten vom Leib.",
      hint: "Achte auf Zeithorizont (dauerhaft), Quelle (Familie) und Wirkung (Zuwendung & Entlastung).",
      whyRight: "Anhaltende Rücksichtnahme, häufigere Besuche und dauerhafte Aufgabenabnahme durch die Familie sind langfristige externe positive Konsequenzen (C lang extern +).",
      traps: {
        c_ke_p: "Es geht nicht um eine einmalige Hilfsaktion an einem Nachmittag, sondern um ein dauerhaft verändertes Muster der Familie (langfristig).",
        res_s: "Die Aussage hebt hier die funktionale Aufrechterhaltung des Schonverhaltens durch sekundären Krankheitsgewinn hervor (C lang extern +)."
      }
    },
    {
      id: "kvt_c_le_p_03",
      fieldId: "c_le_p",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Durch seine nächtliche Dauerpräsenz ist David über Monate hinweg zum festen Anführer seiner Online-Gilde aufgestiegen und erfährt dort verlässliche Zugehörigkeit.",
      hint: "Vergleiche mit Folie 11 des Prüfungsbeispiels («Kontakt zu Peers / Sicherung von Zugehörigkeit»).",
      whyRight: "Der langfristig erworbene Status als Gildenanführer und verlässlicher Kontakt zur Online-Gruppe sind eine langfristige externe positive Konsequenz (C lang extern +).",
      traps: {
        c_li_p: "Der formelle Status als Anführer und die fortlaufende Einbindung durch die Gruppe stammen aus dem äusseren (virtuellen) sozialen Umfeld (extern).",
        c_ke_p: "Der Aufstieg zum festen Anführer vollzieht sich über Monate hinweg (langfristig)."
      }
    },
    {
      id: "kvt_c_le_p_04",
      fieldId: "c_le_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Im Laufe der Ehe hat sich eingespielt, dass seine Partnerin heikle Themen wie Finanzen oder Hausarbeit kaum noch anspricht und besonders vorsichtig um ihn herumgeht.",
      hint: "Welche langfristige Veränderung im Verhalten der Partnerin stabilisiert Marcos Muster indirekt?",
      whyRight: "Dass die Partnerin dauerhaft auf Zehenspitzen geht und unliebsame Forderungen ganz vermeidet, wirkt über die Jahre als langfristige externe positive Konsequenz (C lang extern +).",
      traps: {
        c_le_n: "Zwar ist das für die Beziehungsqualität tragisch, aus Sicht des Problemverhaltens sichert es Marco aber dauerhaft Ruhe vor Konfrontationen (extern positiv/verstärkend).",
        uf_fam: "Dieses Muster ist erst als langfristige Folge seiner Ausbrüche entstanden (C), nicht als Herkunftsbedingung."
      }
    },
    {
      id: "kvt_c_le_p_05",
      fieldId: "c_le_p",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Weil die Eltern grosse Angst vor einer erneuten Krise haben, wurden zu Hause fast alle häuslichen Pflichten gestrichen, und Lea darf dauerhaft mehr Zeit als früher mit ihrer Mutter verbringen.",
      hint: "Warum ist die anhaltende Sonderbehandlung zu Hause eine C-Variable?",
      whyRight: "Dauerhafter Wegfall von Pflichten und konstant erhöhte elterliche Zuwendung bilden eine langfristige externe positive Konsequenz (C lang extern +).",
      traps: {
        c_ke_p: "«Fast alle Pflichten gestrichen» und «dauerhaft» zeigen ein verfestigtes langfristiges Muster, keine Einzelreaktion.",
        uf_fam: "Es handelt sich um die Reaktion des Umfelds AUF das bestehende Problemverhalten (C), nicht um die ursprüngliche Ursache."
      }
    },
    {
      id: "kvt_c_le_p_06",
      fieldId: "c_le_p",
      difficulty: "ableiten",
      context: "Sandro (31 J., Flug- und Höhenangst)",
      statement: "Aufgrund seiner bekannten Flugangst übernimmt ein Kollege seit zwei Jahren automatisch alle internationalen Kundentermine, während Sandro die ruhigeren Inlandsrouten behalten darf.",
      hint: "Welcher langfristige äussere Effekt entlastet Sandro dauerhaft vom Konfrontationsdruck?",
      whyRight: "Die seit zwei Jahren automatisierte Übernahme der Flugreisen durch den Kollegen schützt Sandro dauerhaft von aussen vor Konfrontation (C lang extern +).",
      traps: {
        c_le_n: "Ein Karriereknick wäre extern negativ; die dauerhafte Abnahme unangenehmer Auslandsreisen wirkt hingegen als langfristige Entlastung von aussen (+).",
        c_li_p: "Das Abnehmen der Termine ist eine konkrete Handlung des Kollegen bzw. Betriebs (extern)."
      }
    },

    // =========================================================================
    // K3 · C LANGFRISTIG EXTERN NEGATIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_c_le_n_01",
      fieldId: "c_le_n",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Inzwischen haben sich hohe Kreditkartenschulden angesammelt, zwei Inkassobüros haben Mahnungen geschickt und ihre Eltern weigern sich, ihr weiter Geld zu leihen.",
      hint: "Achte auf Zeithorizont (inzwischen angesammelt) und sichtbare Folgen in der Aussenwelt.",
      whyRight: "Hohe Schulden, Inkassomahnungen und der Vertrauensverlust bei den Eltern sind langfristige externe negative Konsequenzen (C lang extern –).",
      traps: {
        c_ke_n: "Schuldenberge und Inkasso entstehen erst über Monate wiederholten Konsums (langfristig).",
        c_li_n: "Mahnungen und Geldverweigerung der Eltern sind äussere, materielle und soziale Folgen (extern)."
      }
    },
    {
      id: "kvt_c_le_n_02",
      fieldId: "c_le_n",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Nach zwei nicht bestandenen Prüfungsperioden hat die Hochschule Jonas schriftlich die definitive Exmatrikulation bei einem weiteren Fehlversuch angedroht.",
      hint: "Vergleiche mit Folie 11 des Prüfungsbeispiels («Schule droht mit Sanktionen»).",
      whyRight: "Institutionelle Sanktionen wie die angedrohte Exmatrikulation nach mehreren Semestern sind klassische langfristige externe negative Konsequenzen (C lang extern –).",
      traps: {
        af: "Falls die Drohung der Grund für die Anmeldung heute ist, muss man prüfen: Hier steht klar «Nach zwei nicht bestandenen Prüfungsperioden» als direkte langfristige Folge des Aufschiebens (C lang extern –).",
        c_ke_n: "Der Verlust des Studienplatzes baut sich über mehrere Prüfungsperioden auf (langfristig)."
      }
    },
    {
      id: "kvt_c_le_n_03",
      fieldId: "c_le_n",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Über die letzten Monate hat sich seine Partnerin emotional stark von ihm distanziert und erwägt mittlerweile ernsthaft, sich von Fabian zu trennen.",
      hint: "Welche langfristige soziale Konsequenz entsteht in der Beziehung?",
      whyRight: "Zunehmende emotionale Distanzierung der Partnerin und drohende Trennung über Monate hinweg sind langfristige externe negative Folgen (C lang extern –).",
      traps: {
        c_ke_n: "Es handelt sich um eine über Monate gewachsene Entwicklung der Beziehung, nicht um einen einzelnen Streit.",
        c_li_n: "Die Distanzierung und Trennungsüberlegung betreffen das Verhalten der Partnerin (extern)."
      }
    },
    {
      id: "kvt_c_le_n_04",
      fieldId: "c_le_n",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant)",
      statement: "Da Noemi wiederholt Einladungen zum Abendessen abgesagt hat, fragen ihre Freundinnen sie mittlerweile gar nicht mehr an, sodass ihr soziales Netz merklich ausgedünnt ist.",
      hint: "Soziale Isolation als Folge von Vermeidung – Kontextfaktor (K6) oder langfristige Konsequenz (C)?",
      whyRight: "Hier wird ausdrücklich der Ursache-Wirkungs-Zusammenhang («Da Noemi wiederholt ... abgesagt hat») als Folge des Problemverhaltens beschrieben – somit C langfristig extern negativ.",
      traps: {
        uf_soz: "Wäre die Isolation schon vor der Störung in der Kindheit entstanden, wäre sie K6; hier ist sie eine direkte Folge der aktuellen Vermeidung (C lang extern –).",
        c_li_n: "Das Ausbleiben von Einladungen durch andere ist eine äussere soziale Konsequenz (extern)."
      }
    },
    {
      id: "kvt_c_le_n_05",
      fieldId: "c_le_n",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Obwohl Nadia fachlich sehr stark ist, wurde sie bei den letzten beiden Beförderungsrunden übergangen, weil die Geschäftsleitung sie als «zu wenig sichtbar» einschätzte.",
      hint: "Welcher langfristige äussere Preis entsteht durch jahrelanges Sich-Zurückhalten?",
      whyRight: "Das wiederholte Übergehen bei Beförderungen durch die Geschäftsleitung ist eine langfristige externe negative Folge ihres Vermeidungsverhaltens (C lang extern –).",
      traps: {
        c_li_n: "Die Entscheidung der Geschäftsleitung ist eine äussere berufliche Konsequenz (extern), kein innerer Zustand.",
        c_ke_n: "Zwei Beförderungsrunden erstrecken sich über einen längeren Zeitraum (langfristig)."
      }
    },
    {
      id: "kvt_c_le_n_06",
      fieldId: "c_le_n",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Wegen seiner häufigen unentschuldigten Absenzen hat ihm der Lehrbetrieb nach mehreren Gesprächen eine letzte schriftliche Verwarnung ausgesprochen.",
      hint: "Ordne diese betriebliche Konsequenz exakt in die 8-Felder-Matrix ein.",
      whyRight: "Die letzte schriftliche Verwarnung nach wiederholten Absenzen ist eine langfristige externe negative Konsequenz (C lang extern –).",
      traps: {
        c_ke_n: "Sie erfolgt erst nach «häufigen Absenzen» und «mehreren Gesprächen» – das kennzeichnet den langfristigen Verlauf.",
        c_li_n: "Die Verwarnung kommt vom Ausbildungsbetrieb (extern)."
      }
    },

    // =========================================================================
    // K4 · O-GRUNDANNAHMEN (10 Aussagen: 5 direkt, 5 ableiten)
    // =========================================================================
    {
      id: "kvt_o_ga_01",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Tief in sich ist Nadia überzeugt: «Wenn andere meine Schwächen entdecken, werde ich sofort blossgestellt und abgelehnt.»",
      hint: "Ist das ein einmaliger Situationsgedanke oder eine überdauernde Kernüberzeugung?",
      whyRight: "Diese situationsübergreifende, stabile Kernüberzeugung über sich selbst und andere Menschen gehört zu den Grundannahmen in der Organismusvariable (O-Grundannahme).",
      traps: {
        r_kog: "R-kognitiv beschreibt konkrete Gedanken in einer einzelnen Akutsituation; hier liegt eine überdauernde Überzeugung («Tief in sich ...») vor.",
        o_bs: "Es wird eine kognitive Grundüberzeugung formuliert, noch keine daraus abgeleitete Verhaltensstrategie."
      }
    },
    {
      id: "kvt_o_ga_02",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Über verschiedene Lebensbereiche hinweg prägt sie das innere Leitmotiv: «Ich bin nur dann etwas wert, wenn ich für andere nützlich bin und niemandem zur Last falle.»",
      hint: "Achte auf die Formel «über verschiedene Lebensbereiche hinweg» und die absolut formulierte Selbstwertregel.",
      whyRight: "Diese kontextübergreifende, konditionale Kernüberzeugung über den eigenen Wert ist eine klassische O-Grundannahme.",
      traps: {
        r_kog: "Es handelt sich um ein stabiles Schema über alle Lebensbereiche hinweg, nicht um einen einzelnen situativen Gedanken.",
        gb_sw: "Die historische Verletzung des Selbstwerts wäre K7; der daraus gewachsene verinnerlichte Glaubenssatz ist O-Grundannahme."
      }
    },
    {
      id: "kvt_o_ga_03",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Als zentrale Überzeugung über Beziehungen trägt Fabian den Satz in sich: «Früher oder später werde ich betrogen – man kann niemandem wirklich trauen.»",
      hint: "Welcher Bestandteil der Organismusvariable erfasst generelle Überzeugungen über andere?",
      whyRight: "Generelle, zeitstabile Überzeugungen über die Unzuverlässigkeit anderer Menschen sind klassische O-Grundannahmen.",
      traps: {
        r_kog: "Der Satz bezieht sich allgemein auf alle Beziehungen («man kann niemandem...»), nicht nur auf eine einzelne SMS.",
        gb_bin: "K7 benennt das verletzte Grundbedürfnis in der Biografie; die daraus gebildete kognitive Grundregel steht in O-Grundannahmen."
      }
    },
    {
      id: "kvt_o_ga_04",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Hinter seinen Zwängen steht die tief verankerte Regel: «Wenn ich auch nur die kleinste Unachtsamkeit zulasse, bin ich für jedes Unglück voll verantwortlich.»",
      hint: "Situationsgedanke vor der Tür oder überdauernde Grundregel?",
      whyRight: "Diese absolut und generalisiert formulierte Verantwortlichkeitsregel bildet eine zentrale Grundannahme auf Ebene der Organismusvariable (O-Grundannahme).",
      traps: {
        r_kog: "Hier wird nicht ein einzelner Herdknopf genannt, sondern die allgemeine tief verankerte Lebensregel (O).",
        o_bs: "Die Regel ist die kognitive Grundannahme; das dreimalige Kontrollieren zur Umsetzung wäre die Bewältigungsstrategie."
      }
    },
    {
      id: "kvt_o_ga_05",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Célines Weltbild ist durch die Grundüberzeugung geprägt: «Mein Körper ist zerbrechlich, und jedes unklare Zeichen bedeutet eine verborgene Lebensgefahr.»",
      hint: "Ordne diese generalisierte Überzeugung über den eigenen Körper zu.",
      whyRight: "Eine stabile, generalisierte Überzeugung über die eigene Verwundbarkeit gehört zu den Grundannahmen in Kachel 4 (O-Grundannahme).",
      traps: {
        pf_bio: "Es handelt sich um eine kognitive Überzeugung über den Körper, nicht um einen objektiven biologischen Befund.",
        r_kog: "Es ist ihr generelles Weltbild, nicht bloss ein einzelner Gedanke beim Lesen eines Artikels."
      }
    },
    {
      id: "kvt_o_ga_06",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Aus seiner Angst vor jedem mittelmässigen Ergebnis lässt sich ableiten: «Entweder ich liefere etwas Makelloses ab, oder ich bin ein kompletter Versager.»",
      hint: "Im Prüfungsbeispiel werden Grundannahmen oft aus dem Falltext abgeleitet – erkennst du diese Struktur?",
      whyRight: "Das dichotome, überdauernde Leistungsschema («Entweder makellos oder kompletter Versager») ist eine abgeleitete Grundannahme in der Organismusvariable (O-Grundannahme).",
      traps: {
        r_kog: "Auch wenn sich diese Regel in Klausuren zeigt, ist die übergeordnete «Entweder-oder»-Identitätsregel eine O-Grundannahme.",
        pf_psy: "Perfektionistische Grundüberzeugungen werden im 10-Kachel-Schema gezielt als Grundannahmen in K4 (O) formuliert."
      }
    },
    {
      id: "kvt_o_ga_07",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Aus seiner extremen Empfindlichkeit gegenüber jeder noch so kleinen Rückmeldung lässt sich die Kernüberzeugung ableiten: «Wer mich kritisiert, respektiert mich nicht und will mich kleinmachen.»",
      hint: "Prüfe: Geht es um eine konkrete Person heute oder um ein überdauerndes Beziehungsmuster?",
      whyRight: "Diese generalisierte Deutungsregel über Kritik und Respekt («Wer mich kritisiert...») ist eine aus dem Fall abgeleitete Grundannahme (O-Grundannahme).",
      traps: {
        r_kog: "Im Gegensatz zu «Sie will mich gerade vorführen» ist dieser Satz zeit- und personenübergreifend formuliert (O-Grundannahme).",
        gb_sw: "Das verletzte Selbstwertbedürfnis ist der biografische Nährboden (K7); der daraus resultierende Glaubenssatz gehört in O."
      }
    },
    {
      id: "kvt_o_ga_08",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Alinas ständige Suche nach äusseren Reizen verweist auf die innere Überzeugung: «Allein mit meinen Gefühlen halte ich diese Leere nicht aus – ich brauche von aussen etwas, das mich füllt.»",
      hint: "Vergleiche mit Folie 12 des Prüfungsbeispiels («Ich kann diese Gefühle/Anspannung nicht ertragen»).",
      whyRight: "Wie im offiziellen Prüfungsbeispiel gehören generelle Überzeugungen zur eigenen Emotions- und Spannungstoleranz («Ich halte diese Leere nicht aus») zu den O-Grundannahmen.",
      traps: {
        s_int: "Die akute abendliche Leere wäre S-internal; die generelle Überzeugung über die eigene Unfähigkeit, Leere auszuhalten, ist O-Grundannahme.",
        o_bs: "Die Aussage formuliert den zugrunde liegenden Glaubenssatz, noch nicht das Kaufverhalten als Bewältigungsstrategie."
      }
    },
    {
      id: "kvt_o_ga_09",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung)",
      statement: "Aus ihrem engen Rückzug zur Mutter lässt sich das implizite Schema ableiten: «Die Welt draussen ist unberechenbar und überfordernd – nur zu Hause bin ich geschützt.»",
      hint: "Welches Feld erfasst abgeleitete Grundannahmen über die Welt und eigene Sicherheit?",
      whyRight: "Überdauernde, implizite Schemata über eine bedrohliche Aussenwelt und eigene Hilflosigkeit sind klassische O-Grundannahmen.",
      traps: {
        uf_fam: "Eine überbehütende Umgebung wäre K6; das von Lea verinnerlichte Weltbild gehört in K4 (O-Grundannahme).",
        o_bs: "Das Zu-Hause-Bleiben wäre die Bewältigungsstrategie; die zugrunde liegende Weltannahme ist O-Grundannahme."
      }
    },
    {
      id: "kvt_o_ga_10",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung)",
      statement: "Nach dem Ende ihrer Erwerbstätigkeit tritt eine lebenslang wirksame Überzeugung zutage: «Ohne berufliche Aufgabe bin ich überflüssig und falle niemandem mehr auf.»",
      hint: "Unterscheide zwischen dem Ereignis (Pensionierung = K8) und der dadurch aktivierten Kernüberzeugung (O).",
      whyRight: "Die lebenslang wirksame Selbstwertregel («Ohne Aufgabe bin ich überflüssig») ist eine O-Grundannahme, die durch die Pensionierung lediglich aktiviert wurde.",
      traps: {
        af: "Die Pensionierung selbst ist der aktuelle Auslöser (K8); der hier zitierte tiefsitzende Glaubenssatz ist die O-Grundannahme.",
        r_kog: "Es wird ausdrücklich eine «lebenslang wirksame Überzeugung» beschrieben (O), kein flüchtiger Momentgedanke."
      }
    },

    // =========================================================================
    // K4 · O-BEWÄLTIGUNGSSTRATEGIEN (10 Aussagen: 5 direkt, 5 ableiten)
    // =========================================================================
    {
      id: "kvt_o_bs_01",
      fieldId: "o_bs",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Überangepasstes Ja-Sagen, Konfliktvermeidung und ständiges Zurückstellen eigener Grenzen im Berufs- und Privatleben, um Zurückweisung abzuwenden.",
      hint: "Steht hier das überdauernde Verhaltensmuster (Strategie) oder das abstrakte Grundbedürfnis im Vordergrund?",
      whyRight: "Überangepasstes Ja-Sagen und Konfliktvermeidung als transsituational stabiles Schutzmuster gehören exakt zu den O-Bewältigungsstrategien.",
      traps: {
        o_bed: "Hier wird konkret das habituelle Schutzverhalten (Überanpassung/Ja-Sagen) beschrieben – also die Bewältigungsstrategie (O), nicht das dahinterstehende Grundbedürfnis allein.",
        r_mot: "R-motorisch beschreibt eine konkrete einzelne Handlung in einer Szene; hier geht es um das allgemeine, situationsübergreifende Bewältigungsmuster (O).",
        gb_aut: "K7 betrachtet biografische Verletzungen der Grundbedürfnisse; hier steht die aktive Bewältigungsstrategie in O im Fokus."
      }
    },
    {
      id: "kvt_o_bs_02",
      fieldId: "o_bs",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Wiederholtes Überprüfen, Absichern und Nachkontrollieren möglicher Gefahrenquellen als überdauerndes Verhaltensmuster in unsicheren Alltagssituationen.",
      hint: "Einzelne Handlung in R oder übergeordnete Bewältigungsstrategie in O?",
      whyRight: "Die allgemeine Strategie des wiederholten Überprüfens und Absicherns als situationsübergreifendes Coping-Muster gehört exakt in O-Bewältigungsstrategien.",
      traps: {
        o_bed: "Das dahinterstehende Kontrollbedürfnis wäre O-Bedürfnis; hier steht das aktive Schutz- und Absicherungsverhalten (Bewältigungsstrategie) im Mittelpunkt.",
        r_mot: "Hier wird keine konkrete Einzelhandlung (z. B. Foto vom Herd) beschrieben, sondern das übergeordnete Coping-Muster in O.",
        o_ga: "Es beschreibt eine Verhaltensstrategie, keine kognitive Grundannahme."
      }
    },
    {
      id: "kvt_o_bs_03",
      fieldId: "o_bs",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum)",
      statement: "Regelmässiger Einsatz von Alkohol als überdauernde Regulationsstrategie zur raschen Dämpfung unangenehmer Gefühle und innerer Leere.",
      hint: "Welche Kachel ordnet ein Verhaltensmuster als zeitstabile Bewältigungsstrategie ein?",
      whyRight: "Die Einordnung des Konsums als überdauernde Regulationsstrategie gehört zu O-Bewältigungsstrategien.",
      traps: {
        o_bed: "Im Fokus steht die konkrete Strategie (Einsatz von Alkohol zur Gefühlsregulation), nicht das abstrakte Grundbedürfnis dahinter.",
        c_ki_p: "C kurz intern + beschreibt die unmittelbare Folge nach einer einzelnen Episode; O-Bewältigungsstrategien benennen die zeitstabile Strategie der Person.",
        r_mot: "Das einzelne Trinken am Freitagabend wäre R-motorisch; das generelle Bewältigungsmuster gehört in O."
      }
    },
    {
      id: "kvt_o_bs_04",
      fieldId: "o_bs",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Kontrollierendes Nachforschen und wiederholtes Einfordern von Treuebeweisen in Partnerschaften, um ein mögliches Verlassenwerden frühzeitig abzuwenden.",
      hint: "Welcher Teil von Kachel 4 erfasst dieses wiederkehrende aktive Beziehungsverhalten?",
      whyRight: "Das wiederkehrende Kontroll- und Rückversicherungsmuster ist eine klassische O-Bewältigungsstrategie.",
      traps: {
        o_bed: "Das dahinterstehende Bindungs- und Kontrollbedürfnis wäre O-Bedürfnis; hier wird die aktive Handlungstrategie (Nachforschen/Einfordern) beschrieben.",
        o_ga: "Die Annahme «Niemand ist treu» wäre O-Grundannahme; das aktive Nachforschen und Einfordern ist die Bewältigungsstrategie.",
        gb_bin: "K7 beschreibt, wie Bindung früher verletzt wurde; K4 (O) beschreibt Fabians heutiges Schutzmuster."
      }
    },
    {
      id: "kvt_o_bs_05",
      fieldId: "o_bs",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Stilles Zurücknehmen, Perfektionieren schriftlicher Beiträge im Voraus und Meiden spontaner Auftritte als durchgängige Schutzstrategie gegen Blossstellung.",
      hint: "Achte auf die Kombination mehrerer allgemeiner Schutzstrategien.",
      whyRight: "Diese stabilen Schutz- und Vermeidungsstrategien gehören zu O-Bewältigungsstrategien.",
      traps: {
        o_bed: "Die Aussage benennt Nadias konkrete Schutzhandlungen (Zurücknehmen, Perfektionieren, Meiden) – also die Bewältigungsstrategie, nicht das Bedürfnis allein.",
        r_mot: "Hier geht es nicht um eine einzelne Sitzung, sondern um ihr übergreifendes Repertoire an Bewältigungsstrategien (O).",
        w1: "Dies sind Nadias problematische Schutzstrategien, keine therapeutischen Interventionen."
      }
    },
    {
      id: "kvt_o_bs_06",
      fieldId: "o_bs",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "In Gesprächen, in denen er sich unterlegen fühlt, geht Marco gewohnheitsmässig sofort in den lauten Gegenangriff über, um sich Respekt zu verschaffen und Ohnmacht abzuwehren.",
      hint: "Gegenangriff als wiederkehrendes Schutzmuster (Fight) – R-motorisch oder O-Bewältigungsstrategie?",
      whyRight: "Die Beschreibung als gewohnheitsmässiges Muster («geht ... gewohnheitsmässig ... über») kennzeichnet eine überdauernde Fight-Bewältigungsstrategie auf O-Ebene.",
      traps: {
        o_bed: "Der Kern der Aussage ist das aktive Gegenangriffsmuster (Bewältigungsstrategie), nicht die isolierte Bestimmung des dahinterstehenden Grundbedürfnisses.",
        r_mot: "Das Wort «gewohnheitsmässig» verweist auf die Organismusvariable O, nicht auf eine Einzelszene.",
        o_ga: "Es wird ein gewohnheitsmässiges Handlungsmuster beschrieben, keine kognitive Grundannahme."
      }
    },
    {
      id: "kvt_o_bs_07",
      fieldId: "o_bs",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium)",
      statement: "Wann immer Leistungsbewertungen drohen, weicht Jonas systematisch auf nebensächliche Beschäftigungen aus, um sich keiner Kritik auszusetzen.",
      hint: "Ist «systematisches Ausweichen» ein aktueller Auslöser, ein R-Verhalten oder eine O-Strategie?",
      whyRight: "Das situationsübergreifende («Wann immer...») systematische Ausweichen beschreibt eine typische Flight-/Vermeidungs-Bewältigungsstrategie auf O-Ebene.",
      traps: {
        o_bed: "Beschrieben wird die konkrete Vermeidungsstrategie (Ausweichen auf Nebensächliches), nicht primär das dahinterliegende Selbstwertbedürfnis.",
        r_mot: "Ein einzelner Nachmittag mit Kurzvideos wäre R-motorisch; das generelle Muster gehört in O-Bewältigungsstrategien.",
        c_li_p: "Hier steht die aktive Strategie des Ausweichens im Zentrum, nicht bloss deren spätere Auswirkung."
      }
    },
    {
      id: "kvt_o_bs_08",
      fieldId: "o_bs",
      difficulty: "ableiten",
      context: "Céline (25 J., Krankheitsängste)",
      statement: "Bei jeder ungewohnten Körperempfindung sucht Céline habituell nach sofortiger medizinischer Rückversicherung durch Recherchen und Bezugspersonen.",
      hint: "Wodurch unterscheidet sich diese Aussage von einem situativen S- oder R-Eintrag?",
      whyRight: "Die habituelle Suche nach Rückversicherung bei jeder Unsicherheit ist eine klassische O-Bewältigungsstrategie.",
      traps: {
        o_bed: "Das Kontroll-/Orientierungsbedürfnis steht dahinter, aber die Aussage fokussiert das habituelle Rückversicherungsverhalten (Bewältigungsstrategie).",
        r_mot: "Die Formulierung «Bei jeder ... habituell» abstrahiert über Einzelsituationen hinweg auf die überdauernde Strategie in O.",
        o_ga: "Es handelt sich um ein aktives Bewältigungsverhalten, nicht um eine Grundannahme."
      }
    },
    {
      id: "kvt_o_bs_09",
      fieldId: "o_bs",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "Bei Frustrationen im realen Alltag zieht sich David regelmässig in klar strukturierte Spielwelten zurück, um unangenehmen Anforderungen zu entkommen.",
      hint: "Welche Kachel erfasst dieses regelmässige Rückzugsmuster auf Ebene O?",
      whyRight: "Der regelmässige Rückzug in strukturierte Spielwelten bei Frustrationen ist eine überdauernde Flight-Bewältigungsstrategie (O).",
      traps: {
        o_bed: "Im Zentrum steht die aktive Rückzugsstrategie; das dahinterstehende Grundbedürfnis (Selbstwert/Kontrolle) ist ein eigenes Feld in K4.",
        c_li_p: "Die Formulierung beschreibt das aktive, regelmässige Coping-Verhalten Davids bei Frustrationen (O-Bewältigungsstrategie).",
        res_p: "Der gewohnheitsmässige Fluchtrückzug ist hier als maladaptive Bewältigungsstrategie (O) einzuordnen."
      }
    },
    {
      id: "kvt_o_bs_10",
      fieldId: "o_bs",
      difficulty: "ableiten",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Sobald Stofflücken drohen, kompensiert Timon jede Unsicherheit durch exzessives nächtliches Auswendiglernen und strenge Selbstdisziplinierung.",
      hint: "Wohin gehört ein kompensatorisches Leistungs- und Selbstdisziplinierungsmuster?",
      whyRight: "Das überkompensierende Leistungs- und Lernmuster ist eine klassische O-Bewältigungsstrategie (Überkompensation).",
      traps: {
        o_bed: "Hier wird das aktive Überkompensationsverhalten beschrieben (O-Bewältigungsstrategie), nicht das dahinterstehende Bedürfnis nach Bindung und Selbstwert.",
        pf_psy: "Hier geht es nicht um eine frühe Entwicklungsauffälligkeit, sondern um die aktive Bewältigungsstrategie (O).",
        o_ga: "Exzessives Lernen und Selbstdisziplinierung sind Bewältigungsstrategien, die auf einer Grundannahme aufbauen."
      }
    },

    // =========================================================================
    // K4 · DAHINTERSTEHENDES BEDÜRFNIS IN O (8 Aussagen: 4 direkt, 4 ableiten)
    // =========================================================================
    {
      id: "kvt_o_bed_01",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein)",
      statement: "Hinter Frau B.s überangepasstem Ja-Sagen und ihrer ständigen Konfliktvermeidung steht das leitende Bedürfnis nach Bindung und Selbstwert – bei gleichzeitiger Frustration des Autonomiebedürfnisses.",
      hint: "Vergleiche mit Folie 13 des Prüfungsbeispiels: Welches Element in K4 benennt das Zielmotiv hinter der Bewältigungsstrategie?",
      whyRight: "Analog zu Folie 13 benennt diese Aussage das dahinterstehende Grundbedürfnis (Bindung & Selbstwert bei Frustration von Autonomie), das die O-Bewältigungsstrategie antreibt (K4 Bedürfnis in O).",
      traps: {
        o_bs: "Die Bewältigungsstrategie (Ja-Sagen) wird nur als Ausgangspunkt erwähnt; Kern der Aussage ist die Bestimmung des dahinterstehenden Grundbedürfnisses in O.",
        gb_bin: "K7 beschreibt biografische Verletzungen der Grundbedürfnisse in der Lerngeschichte; hier geht es um das leitende Bedürfnis hinter einer aktuellen O-Strategie (K4).",
        gb_aut: "Die gleichzeitige Autonomiefrustration durch Überanpassung gehört gemäss Folie 13 direkt zur Bedürfnisanalyse der O-Strategie in K4."
      }
    },
    {
      id: "kvt_o_bed_02",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge)",
      statement: "Die überdauernde Strategie des wiederholten Absicherns und Kontrollierens wird auf Ebene O primär vom Bedürfnis nach Kontrolle und Orientierung gesteuert.",
      hint: "Hier wird nicht das Verhalten selbst beschrieben, sondern was es auf Schema-Ebene O antreibt.",
      whyRight: "Die Zuordnung des leitenden Grundbedürfnisses nach Kontrolle/Orientierung zu einer Bewältigungsstrategie gehört exakt ins Feld «Dahinterstehendes Bedürfnis (O)» in Kachel 4.",
      traps: {
        o_bs: "Das Kontrollieren ist die Strategie; die zentrale Aussage benennt das steuernde Bedürfnis dahinter (O-Bedürfnis).",
        gb_kon: "K7 fragt nach der biografischen Verletzung des Kontrollbedürfnisses; K4 ordnet das aktuell wirksame Grundbedürfnis der O-Strategie zu."
      }
    },
    {
      id: "kvt_o_bed_03",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle)",
      statement: "Als treibende Motive hinter Fabians Eifersuchtskontrolle und seiner Suche nach Treuebeweisen wirken auf O-Ebene das Bedürfnis nach sicherer Bindung sowie das Bedürfnis nach Kontrolle und Orientierung.",
      hint: "Achte auf die Prüfungsfrage auf Folie 13: «Bewältigungsstrategie + dahinterstehendes Grundbedürfnis».",
      whyRight: "Bindung sowie Kontrolle/Orientierung als treibende Motive hinter der Bewältigungsstrategie gehören direkt in K4 «Bedürfnis (O)».",
      traps: {
        o_bs: "Die Aussage erklärt ausdrücklich die dahinterstehenden Grundbedürfnisse (Bindung & Kontrolle/Orientierung), nicht primär das sichtbare Verhalten.",
        gb_bin: "Hier wird keine frühkindliche Bindungsverletzung aus der Anamnese (K7) genannt, sondern das aktuell antreibende Bedürfnis in der Organismusvariable O (K4)."
      }
    },
    {
      id: "kvt_o_bed_04",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche)",
      statement: "Durch sein agierendes, lautes Gegenangreifen versucht Marco auf Ebene der Organismusvariable vor allem sein Bedürfnis nach Kontrolle/Orientierung und nach Autonomie zu schützen.",
      hint: "Vergleiche mit Folie 13 («agierendes Verhalten -> Bedürfnis nach Kontrolle/Orientierung und Autonomie»).",
      whyRight: "Die funktionale Rückführung von agierendem Verhalten auf die geschützten Grundbedürfnisse Kontrolle/Orientierung und Autonomie gehört genau ins Feld «Bedürfnis (O)» in Kachel 4.",
      traps: {
        o_bs: "Das Gegenangreifen dient nur als Bezugspunkt; das zu klassifizierende Kernelement sind die dahinterstehenden Grundbedürfnisse (Kontrolle/Orientierung & Autonomie).",
        gb_aut: "K7 analysiert die biografische Entstehung/Verletzung; K4 benennt das aktuell durch die O-Strategie geschützte Bedürfnis."
      }
    },
    {
      id: "kvt_o_bed_05",
      fieldId: "o_bed",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag)",
      statement: "Indem Nadia jede spontane Wortmeldung meidet und Texte bis spät in die Nacht perfektioniert, versucht sie innerlich vor allem, nicht als unfähig entlarvt zu werden und ihr Erleben von eigenem Wert und Vorhersagbarkeit aufrechtzuerhalten.",
      hint: "Welches Element von K4 muss hier aus dem Satz «Erleben von eigenem Wert und Vorhersagbarkeit aufrechtzuerhalten» abgeleitet werden?",
      whyRight: "Aus dem Schutz vor Entlarvung und dem Ringen um Wert und Vorhersagbarkeit lassen sich die dahinterstehenden O-Grundbedürfnisse nach Selbstwert und Kontrolle/Orientierung ableiten (K4 Bedürfnis in O).",
      traps: {
        o_bs: "Meiden und Perfektionieren sind die Strategien; der Kern der Aussage zielt aber auf das innere Motiv dahinter (Selbstwert & Kontrolle/Orientierung = O-Bedürfnis).",
        o_ga: "Es wird keine wörtliche Grundannahme («Ich bin unfähig») formuliert, sondern das zugrunde liegende Schutzbedürfnis (O-Bedürfnis).",
        gb_sw: "Hier geht es um die aktuelle Schutzfunktion in der Organismusvariable O, nicht um ein biografisches Verletzungsereignis in K7."
      }
    },
    {
      id: "kvt_o_bed_06",
      fieldId: "o_bed",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming)",
      statement: "In den nächtlichen Gilden-Raids sucht David im Kern genau das, was ihm im realen Alltag fehlt: das Gefühl, dazuzugehören, wirksam steuern zu können und für seine Leistung geschätzt zu werden.",
      hint: "Leite ab: Welche psychischen Grundbedürfnisse stehen hier hinter seinem aktuellen Bewältigungsmuster?",
      whyRight: "Dazugehören (Bindung), wirksam steuern (Kontrolle/Orientierung) und geschätzt werden (Selbstwert) sind die dahinterstehenden Grundbedürfnisse auf Ebene O, die Davids Gaming-Strategie speisen (K4 Bedürfnis in O).",
      traps: {
        c_ki_p: "C kurz intern + erfasst die akute Erleichterung nach einer Einzelsitzung; hier werden die tief liegenden Grundbedürfnisse hinter dem gesamten Muster auf O-Ebene herausgearbeitet.",
        o_bs: "Die Gilden-Raids sind nur der Kontext – inhaltlich benennt die Aussage die gesuchten Grundbedürfnisse (Bindung, Kontrolle, Selbstwert).",
        gb_sw: "K7 fragt, wodurch Bedürfnisse biografisch verletzt wurden; K4 fragt, welche Bedürfnisse durch die heutige O-Strategie befriedigt werden sollen."
      }
    },
    {
      id: "kvt_o_bed_07",
      fieldId: "o_bed",
      difficulty: "ableiten",
      context: "Timon (15 J., Leistungsdruck im Gymnasium)",
      statement: "Tief unter Timons pausenlosem Pauken liegt der stille Wunsch, durch Bestnoten die emotionale Nähe der Eltern zu sichern und sich überhaupt als genügend erleben zu dürfen.",
      hint: "Was liegt «tief unter» der Bewältigungsstrategie – eine Grundannahme, ein Umweltfaktor oder das dahinterstehende Grundbedürfnis in O?",
      whyRight: "Der Wunsch nach emotionaler Nähe (Bindung) und nach dem Gefühl zu genügen (Selbstwert) benennt exakt die dahinterstehenden Grundbedürfnisse hinter Timons Leistungsstrategie (K4 Bedürfnis in O).",
      traps: {
        o_ga: "Es wird keine kognitive Regel («Nur mit einer 6 bin ich etwas wert») zitiert, sondern die tieferliegende Bedürfnisebene (Bindung und Selbstwert).",
        o_bs: "Das pausenlose Pauken ist die Bewältigungsstrategie; die Aussage arbeitet explizit das darunterliegende Bedürfnis heraus.",
        gb_bin: "Hier wird keine biografische Verletzungsepisode (K7), sondern das aktuell handlungsleitende Grundbedürfnis in O (K4) beschrieben."
      }
    },
    {
      id: "kvt_o_bed_08",
      fieldId: "o_bed",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping)",
      statement: "Im Kern dient Alinas nächtliches Bestellen dem Versuch, über schnelle Kaufentscheidungen wenigstens für kurze Zeit wieder das Gefühl von Eigenständigkeit und innerer Steuerbarkeit herzustellen.",
      hint: "Abgrenzung zu C und O-Strategie: Welche beiden Grundbedürfnisse schimmern hinter «Eigenständigkeit und innerer Steuerbarkeit» durch?",
      whyRight: "Eigenständigkeit (Autonomie) und innere Steuerbarkeit (Kontrolle/Orientierung) sind die zentralen psychischen Grundbedürfnisse hinter Alinas Shopping-Bewältigungsstrategie (K4 Bedürfnis in O).",
      traps: {
        c_ki_p: "Während C kurz intern + den unmittelbaren Spannungsabfall nach einem Klick erfasst, benennt diese Aussage die überdauernden Grundbedürfnisse (Autonomie & Kontrolle/Orientierung) hinter dem Muster auf O-Ebene.",
        o_bs: "Die Aussage beantwortet nicht das Wie (Strategie), sondern das Wozu auf Bedürfnisebene (Autonomie & Kontrolle in O).",
        gb_kon: "K7 betrachtet biografische Verletzungen; K4 ordnet der aktuellen O-Strategie das leitende Grundbedürfnis zu."
      }
    }
  ];
})();
