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
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Er hat sich vorgenommen, am Abend endlich eine Übungsaufgabe zu beginnen.",
      statement: "Noch bevor Jonas das Lernportal überhaupt öffnet, kreisen seine Gedanken diffus um einen möglichen Studienabbruch, und eine wachsende innere Beklemmung baut sich auf.",
      hint: "Achte auf die zeitliche Position und den Ort des Reizes: Was geschieht innerlich unmittelbar VOR dem eigentlichen Problemverhalten?",
      whyRight: "Diffuses Grübeln und die sich aufbauende innere Beklemmung treten bereits vor dem Aufschiebeverhalten auf und sind nur subjektiv innen erlebbar (S-internal – nicht S-external).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 50,
          pro: "Gedanken an einen möglichen Studienabbruch sind inhaltlich kognitive Prozesse.",
          con: "Das klare Zeitsignal «Noch bevor ... überhaupt öffnet» zeigt jedoch den vorgelagerten inneren Ausgangszustand (S-internal), noch nicht die akute Reaktion R."
        },
        {
          fieldId: "r_emo",
          pct: 40,
          pro: "Innere Beklemmung benennt einen emotional gefärbten Zustand.",
          con: "Im SORKC-Ablauf geht diese Beklemmung dem Problemverhalten voraus und wirkt als interner Auslöser (S-internal)."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Beide Felder gehören zu Kachel 1 (vorausgehende Bedingungen).",
          con: "Das Lernportal ist noch gar nicht geöffnet – der wirksame Auslöser entsteht rein innerlich (Grübeln & Beklemmung), nicht in der äusseren Umgebung."
        }
      ],
      traps: {
        s_ext: "Das Lernportal ist noch nicht einmal geöffnet – der eigentliche Auslöser liegt hier im Inneren (Grübeln und innere Beklemmung), nicht in einem äusseren Umgebungsreiz.",
        r_kog: "R-kognitiv erfasst die konkreten automatischen Gedanken während der Problemreaktion selbst, nicht den bereits vorgelagerten inneren Ausgangszustand.",
        r_emo: "Emotionen in R gehören zur abhängigen Reaktion auf den Auslöser; hier beschreibt die Aussage explizit den Vorlauf («Noch bevor ... überhaupt öffnet»)."
      }
    },
    {
      id: "kvt_s_int_02",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste & Symptom-Checken). Sie kommt nach einem langen Arbeitstag nach Hause und setzt sich aufs Sofa.",
      statement: "Céline nimmt ein leichtes Ziehen in der linken Brust wahr, woraufhin ihr innerer Drang, sofort medizinische Foren zu durchsuchen, rasch ansteigt.",
      hint: "Wodurch wird das anschliessende Verhalten (Symptom-Checken) aus dem Inneren der Person angestossen?",
      whyRight: "Die wahrgenommene Körperempfindung und der ansteigende Drang sind interne vorausgehende Bedingungen (S-internal), keine von aussen beobachtbaren Umweltreize (S-external).",
      ranking: [
        {
          fieldId: "r_phy",
          pct: 55,
          pro: "Ein Ziehen in der Brust ist eine körperliche Empfindung.",
          con: "Hier fungiert das leichte Ziehen samt steigendem Drang als vorgelagerter Auslösereiz (Trigger), der das Symptom-Checken erst in Gang setzt (S-internal)."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Liegt ebenfalls in Kachel 1 als Auslösebedingung.",
          con: "Weder das innere Brustziehen noch der steigende Suchdrang sind von aussen beobachtbare Umweltreize."
        }
      ],
      traps: {
        r_phy: "Ein vorangehender Körperreiz, der die Problemkette erst in Gang setzt, zählt als S-internal; R-physiologisch beschreibt die körperliche Stressreaktion innerhalb der Problemreaktion.",
        s_ext: "Der unmittelbare Auslöser ist das innere Ziehen und der steigende Drang (internal, nicht external)."
      }
    },
    {
      id: "kvt_s_int_03",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Nach Feierabend sitzt er allein in der Wohnung und versucht zunächst, sich mit einer Serie abzulenken.",
      statement: "Eine bleierne innere Leere macht sich breit; die Ablenkung greift nicht, und der Konsumdrang nimmt Minute für Minute weiter zu.",
      hint: "Vergleiche mit Folie 8 des Prüfungsbeispiels: Welche inneren Zustände gehen dem Konsum direkt voraus?",
      whyRight: "Bleierne innere Leere, ungenügende innere Ablenkung und steigender Konsumdrang sind klassische interne vorausgehende Bedingungen (S-internal).",
      ranking: [
        {
          fieldId: "r_emo",
          pct: 45,
          pro: "Innere Leere hat eine deutlich emotionale Qualität.",
          con: "Zusammen mit der gescheiterten Vorab-Ablenkung und dem steigenden Drang beschreibt die Aussage genau den internen Vorlauf vor dem Trinken (Folie 8: S-internal)."
        },
        {
          fieldId: "s_ext",
          pct: 25,
          pro: "Das Alleinsein und die Serie aus dem Kontext gehören zur äusseren Situation.",
          con: "Die Aussage selbst fokussiert ausschliesslich auf innere Leere, misslingende Ablenkung und ansteigenden Drang (S-internal)."
        }
      ],
      traps: {
        s_ext: "Der wirksame Auslöser in dieser Aussage sind innere Leere, ungenügende Emotionsregulation und steigender Suchtdruck – also S-internal, nicht S-external.",
        r_emo: "Hier geht es nicht um die akute emotionale Reaktion während des Trinkens, sondern um den vorgelagerten inneren Ausgangszustand inklusive steigendem Drang.",
        c_ki_p: "Die Erleichterung nach dem Trinken wäre C kurzfristig intern positiv; der steigende Drang davor ist S-internal."
      }
    },
    {
      id: "kvt_s_int_04",
      fieldId: "s_int",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Sie sitzt am späten Nachmittag ohne feste Aufgabe vor dem Laptop.",
      statement: "Aus der Langeweile heraus spürt Mira ein zunehmendes Kribbeln an der Kopfhaut und eine innere Ruhelosigkeit, die sie kaum noch ignorieren kann.",
      hint: "Wann tritt dieses Kribbeln auf – und ist es von aussen sichtbar oder rein innerlich spürbar?",
      whyRight: "Langeweile, Kribbeln an der Kopfhaut und wachsende innere Ruhelosigkeit sind rein subjektiv erlebte innere Reize vor der Handlung (S-internal).",
      ranking: [
        {
          fieldId: "r_phy",
          pct: 50,
          pro: "Kribbeln an der Kopfhaut ist eine körperliche Wahrnehmung.",
          con: "Es handelt sich um den vorausgehenden sensorischen Trigger vor dem Zupfen (S-internal), noch nicht um eine vegetative Folgereaktion innerhalb von R."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Beide Felder erfassen Auslösereize vor dem Verhalten.",
          con: "Langeweile, Kribbeln und innere Ruhelosigkeit sind von aussen nicht beobachtbar – sie entspringen rein dem inneren Erleben."
        }
      ],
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
      context: "Herr M. (47 J., Kontrollzwänge). Er steht im Flur, zieht seine Schuhe an und will zur Arbeit gehen.",
      statement: "Plötzlich drängt sich ein nagendes Zweifelgefühl auf, begleitet vom inneren Bild einer glühend heissen Herdplatte.",
      hint: "Welcher innere Reiz startet das anschliessende Kontrollritual?",
      whyRight: "Das aufdrängende Zweifelgefühl und das innere Vorstellungsbild wirken als interne auslösende Reize (S-internal) – im Unterschied zu einer real brennenden Platte (S-external).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 55,
          pro: "Ein mentales Bild einer heissen Herdplatte ist ein kognitives Phänomen.",
          con: "Im SORKC-Schema der Zwangsstörung fungiert das plötzlich einschiessende Bild/Zweifelgefühl als innerer Auslöser (S-internal), der das Kontrollritual erst anstösst."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Die Herdplatte ist grundsätzlich ein reales Objekt in der Wohnung.",
          con: "Sie glüht hier nicht objektiv sichtbar, sondern taucht rein als mentales Vorstellungsbild im Kopf auf (S-internal)."
        }
      ],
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
      context: "Alina (27 J., Impulsives Online-Shopping). Nach einem eintönigen Tag liegt sie abends auf dem Bett und blättert kurz in einer News-App.",
      statement: "Sie fühlt sich innerlich unterstimuliert und einsam; das kurze Scrollen dämpft das Unbehagen nicht, sodass ihre innere Unruhe weiter wächst.",
      hint: "Was zeigt die Bemerkung an, dass der erste Ablenkungsversuch nicht ausreicht?",
      whyRight: "Wie auf Folie 8 des Prüfungsbeispiels zählt eine ungenügende Vorab-Ablenkung bei ansteigendem innerem Unbehagen zu den internen vorausgehenden Bedingungen (S-internal).",
      ranking: [
        {
          fieldId: "r_emo",
          pct: 45,
          pro: "Einsamkeit und innere Unruhe sind deutlich emotionale Zustände.",
          con: "Sie bestehen schon vor dem eigentlichen Online-Shopping und treiben den Kaufimpuls an – das kennzeichnet S-internal."
        },
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "Ablenkung über das Handy könnte wie eine Bewältigungsstrategie wirken.",
          con: "Hier wird kein überdauerndes Coping-Muster analysiert, sondern das situative Scheitern der Vorab-Ablenkung vor dem Kaufakt (Folie 8: S-internal)."
        },
        {
          fieldId: "s_ext",
          pct: 25,
          pro: "Das Smartphone liegt als äusseres Gerät im Kontext vor.",
          con: "Der wirksame Kaufauslöser in dieser Aussage ist nicht eine Push-Werbung, sondern Einsamkeit und wachsende innere Unruhe (S-internal)."
        }
      ],
      traps: {
        o_bs: "Eine Bewältigungsstrategie in O wäre ein überdauerndes Muster; hier wird der situative Anstieg von Unruhe unmittelbar vor dem Kauf beschrieben.",
        s_ext: "Die News-App ist nicht der äussere Kaufauslöser, sondern das Misslingen der inneren Emotionsregulation bei Einsamkeit und wachsender Unruhe (S-internal)."
      }
    },
    {
      id: "kvt_s_int_07",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Sie macht sich gegen 23 Uhr bettfertig und greift zum Lichtschalter.",
      statement: "Noch bevor das Licht aus ist, bemerkt sie eine quälende gedankliche Vorwegnahme des nächsten Arbeitstages und die gespannte Erwartung, wieder hellwach zu liegen.",
      hint: "Abgrenzung zu S-External, O und R: Ist dies ein äusserer Raumreiz, eine dauerhafte Überzeugung oder der innere situative Vorlauf?",
      whyRight: "Gedankliche Vorwegnahme und innere Erwartungsspannung vor dem Zubettgehen sind rein interne Ausgangsbedingungen (S-internal).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 50,
          pro: "Gedankliche Vorwegnahme des nächsten Tages ist ein kognitiver Vorgang.",
          con: "Die klare zeitliche Einordnung «Noch bevor das Licht aus ist» weist den Zustand als vorausgehende Bedingung vor dem nächtlichen Wachliegen aus (S-internal)."
        },
        {
          fieldId: "o_ga",
          pct: 30,
          pro: "Die Erwartung, nicht schlafen zu können, klingt wie eine feste Überzeugung.",
          con: "Die Vorwegnahme des morgigen Arbeitstages ist konkret situativ gebunden, keine lebensübergreifende Grundannahme."
        },
        {
          fieldId: "s_ext",
          pct: 15,
          pro: "Das Schlafzimmer und der Lichtschalter sind äussere Bedingungen.",
          con: "Die Aussage selbst beschreibt ausschliesslich innere gedankliche und körperliche Erwartungsspannung."
        }
      ],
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
      context: "Fabian (36 J., Eifersuchtskontrolle in der Partnerschaft). Er sitzt abends ruhig allein auf dem Sofa, während seine Partnerin bei einer Freundin ist.",
      statement: "Plötzlich schiessen ihm Erinnerungen an die frühere Untreue einer Ex-Partnerin in den Kopf, und sofort steigt der Impuls, nach Beweisen zu suchen.",
      hint: "Ist eine plötzlich auftauchende Erinnerung ein biografischer Kontextfaktor, ein äusserer Trigger oder ein innerer Auslösereiz?",
      whyRight: "Auch wenn der Inhalt biografisch ist, wirkt die plötzlich hochkommende Erinnerung im aktuellen Moment als rein interner Auslösereiz (S-internal) – ohne jeden äusseren Trigger.",
      ranking: [
        {
          fieldId: "uf_soz",
          pct: 45,
          pro: "Die damalige Untreue der Ex-Partnerin ist inhaltlich eine belastende Beziehungserfahrung aus der Vorgeschichte.",
          con: "Hier wird nicht die Biografie erhoben, sondern der akute situative Moment («Plötzlich schiessen ... hoch» + sofortiger Kontrollimpuls) = S-internal."
        },
        {
          fieldId: "r_mot",
          pct: 25,
          pro: "Es wird das Suchen nach Beweisen erwähnt.",
          con: "Der ansteigende Impuls geht der Handlung noch voraus – beschrieben wird der Drang (S-internal), noch keine ausgeführte Kontrollhandlung."
        },
        {
          fieldId: "s_ext",
          pct: 15,
          pro: "Gehört ebenfalls zu Kachel 1.",
          con: "Im Aussen passiert gar nichts (keine Nachricht, kein Streit); der Auslöser entsteht rein innerlich."
        }
      ],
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
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant). Sie sitzt mit Freundinnen beim Abendessen und hat gerade die Vorspeise begonnen.",
      statement: "Nach dem ersten Bissen registriert Noemi ein leichtes Völlegefühl im Magen und beginnt sofort, ihren Körper angespannt nach Anzeichen von Übelkeit abzuscannen.",
      hint: "Welche Rolle spielt die frühe Körperwahrnehmung im Störungskreislauf – und ist sie internal oder external?",
      whyRight: "Das leichte Völlegefühl und die einsetzende interozeptive Aufmerksamkeit sind innere Wahrnehmungen (S-internal), die die akute Panikreaktion erst antriggern.",
      ranking: [
        {
          fieldId: "r_phy",
          pct: 55,
          pro: "Ein Völlegefühl im Magen ist eine körperliche Empfindung.",
          con: "Das normale leichte Völlegefühl löst die Angstspirale erst als innerer Trigger aus (S-internal); die vegetativen Paniksymptome folgen erst danach in R-physiologisch."
        },
        {
          fieldId: "r_kog",
          pct: 40,
          pro: "Das angespannte Körperscannen beinhaltet fokussierte Aufmerksamkeitsprozesse.",
          con: "Im Teufelskreis der Angst markiert diese frühe interozeptive Wahrnehmung den internen Startreiz vor der eigentlichen Panik- und Fluchtreaktion."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Das Restaurant und das Essen gehören zum äusseren Setting.",
          con: "Auslösend sind in dieser Aussage nicht Raum oder Geruch, sondern das innere Magengefühl und Körperscannen (S-internal)."
        }
      ],
      traps: {
        r_phy: "Ein normales Völlegefühl als Auslöser (Trigger) unterscheidet sich von den eigentlichen vegetativen Angstsymptomen in R-physiologisch.",
        s_ext: "Das Restaurant oder der Teller wären S-external; die hier beschriebene innere Magenempfindung und das Körperscannen sind eindeutig S-internal."
      }
    },
    {
      id: "kvt_s_int_10",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche in der Partnerschaft). Er kommt nach einem hektischen Arbeitstag im Treppenhaus vor seiner Wohnungstür an.",
      statement: "Marco trägt bereits eine gereizte innere Grundanspannung mit sich und grübelt noch im Gehen weiter über empfundene Ungerechtigkeiten im Team.",
      hint: "Achte auf die Abgrenzung S-internal vs. S-external und K8: Was trägt Marco in sich selbst mit?",
      whyRight: "Die mitgebrachte gereizte Grundanspannung und das Grübeln vor der Konfliktsituation sind interne situative Vorbedingungen (S-internal).",
      ranking: [
        {
          fieldId: "r_emo",
          pct: 45,
          pro: "Gereizte Grundanspannung klingt nach einer emotionalen Reaktion.",
          con: "Sie besteht bereits vor dem eigentlichen Streit zu Hause und wirkt als innere Ausgangslage (S-internal), nicht erst als akute Reaktion auf seine Partnerin."
        },
        {
          fieldId: "af_akut",
          pct: 30,
          pro: "Ärger im Team ist ein äusserer Alltagsstressor.",
          con: "K8 erfasst das kritische Lebensereignis der gesamten Störungsepisode – nicht die mitgebrachte Tagesanspannung vor einem einzelnen Streit."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Der Arbeitstag im Kontext liegt aussen.",
          con: "Die Aussage selbst beschreibt Marcos innere Anspannung und sein Grübeln (S-internal)."
        }
      ],
      traps: {
        s_ext: "Das Treppenhaus ist nur der beiläufige Ort; der eigentliche Auslöser ist Marcos innere Grundanspannung und sein Grübeln (S-internal, nicht S-external).",
        af_akut: "K8 (Auslösender Faktor) meint den lebensgeschichtlichen Wendepunkt der aktuellen Störungsepisode, nicht die situative Anspannung vor einem einzelnen Wutausbruch.",
        r_emo: "Die gereizte Grundanspannung besteht schon vor dem eigentlichen Streit und fungiert als S-internal-Vorbedingung."
      }
    },
    {
      id: "kvt_s_int_11",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Sandro (31 J., Höhen- und Flugangst). Er hat gerade seinen Sitzplatz im Flugzeug eingenommen; die Maschine steht noch ruhig am Gate.",
      statement: "Allein beim Gedanken an mögliche Turbulenzen bekommt Sandro ein flaues Gefühl im Bauch und spürt den wachsenden Impuls, sofort wieder auszusteigen.",
      hint: "Abgrenzung S-internal vs. S-external: Löst hier ein reales äusseres Ereignis oder eine innere Vorwegnahme den Drang aus?",
      whyRight: "Draussen geschieht noch nichts Besonderes; der Auslöser sind die gedankliche Vorwegnahme, das flaue Bauchgefühl und der steigende Fluchtimpuls – klar S-internal.",
      ranking: [
        {
          fieldId: "r_emo",
          pct: 45,
          pro: "Flaues Gefühl und Fluchtimpuls hängen eng mit Angst zusammen.",
          con: "Der Zustand geht dem eigentlichen Problemverhalten (Panik/Aussteigen) als innerer Vorlauf voraus – daher S-internal."
        },
        {
          fieldId: "s_ext",
          pct: 25,
          pro: "Der Aufenthalt im Flugzeug ist eine äussere Umgebung.",
          con: "Die Maschine steht noch ruhig am Gate – erst die innere Vorwegnahme von Turbulenzen und der wachsende Drang starten die Kette (S-internal)."
        }
      ],
      traps: {
        s_ext: "Eine schliessende Tür oder reale Turbulenzen wären S-external; hier betont die Aussage ausdrücklich, dass der Reiz aus Gedanken, Bauchgefühl und innerem Drang entsteht (S-internal).",
        r_emo: "Der beschriebene Zustand geht dem eigentlichen Problemverhalten (Panik/Verlassen des Flugzeugs) als innerer Auslöser unmittelbar voraus (S-internal)."
      }
    },
    {
      id: "kvt_s_int_12",
      fieldId: "s_int",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Nach drei Fehltagen wacht sie morgens im eigenen Bett auf, noch bevor jemand ins Zimmer kommt.",
      statement: "Sie fühlt sich innerlich wie gelähmt vor Erschöpfung und stellt sich in lebhaften Bildern vor, wie alle in der Klasse sie nach drei Fehltagen anstarren.",
      hint: "Abgrenzung S-internal vs. S-external: Ist die morgendliche Umgebung das Thema oder ihr inneres Erleben?",
      whyRight: "Gefühlte Erschöpfung und lebhafte mentale Vorstellungsbilder vor dem Aufstehen sind rein subjektive innere Auslösebedingungen (S-internal).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 50,
          pro: "Lebhafte Vorstellungsbilder vom Angestarrtwerden sind kognitive Bilder.",
          con: "Sie treten bereits beim Aufwachen als innerer Vorlauf auf, der das anschliessende Vermeiden der Schule überhaupt erst auslöst (S-internal)."
        },
        {
          fieldId: "s_ext",
          pct: 15,
          pro: "Liegt ebenfalls in Kachel 1.",
          con: "Im Unterschied zu Wecker, Dunkelheit oder Stundenplan werden hier ausschliesslich innere Zustände beschrieben (S-internal)."
        }
      ],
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
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Am Sonntagnachmittag will er für eine wichtige Prüfung lernen.",
      statement: "Jonas sitzt allein in seinem WG-Zimmer, der Schreibtisch ist voller unordentlicher Skripte, und das entsperrte Smartphone liegt direkt neben der Tastatur.",
      hint: "Welche objektiv beobachtbaren Umgebungsbedingungen liegen unmittelbar vor dem Problemverhalten vor?",
      whyRight: "Alleinsein im Zimmer, unordentliche Unterlagen und das griffbereite Smartphone sind objektiv von aussen beobachtbare äussere Auslösebedingungen (S-external).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 20,
          pro: "Beide Felder gehören zu den vorausgehenden Bedingungen in Kachel 1.",
          con: "Hier wird kein einziger Gedanke und kein Gefühl genannt – nur objektiv sichtbare Raum- und Objektreize (S-external)."
        },
        {
          fieldId: "w1",
          pct: 20,
          pro: "Das Handy neben der Tastatur wäre ein klassischer Ansatzpunkt für Stimuluskontrolle.",
          con: "Die Aussage analysiert den gegebenen Auslösezustand (S-external), noch keine therapeutische Intervention."
        }
      ],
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
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Sie nimmt still an der wöchentlichen Besprechung ihrer Abteilung teil.",
      statement: "Der Abteilungsleiter richtet unerwartet das Wort an Nadia und bittet sie vor zwölf Kolleg:innen um eine spontane Einschätzung.",
      hint: "Was genau geschieht im äusseren Umfeld, das Nadias Problemreaktion anstösst?",
      whyRight: "Die unerwartete Ansprache durch den Vorgesetzten vor der gesamten Gruppe ist ein objektiv beobachtbarer äusserer sozialer Auslöser (S-external).",
      ranking: [
        {
          fieldId: "af_akut",
          pct: 30,
          pro: "Die Situation wirkt wie ein akuter Stressor am Arbeitsplatz.",
          con: "Eine wiederkehrende Alltagssituation (Teamsitzung) ist ein situativer S-external-Trigger, kein lebensgeschichtlicher Krisenauslöser (K8)."
        },
        {
          fieldId: "s_int",
          pct: 15,
          pro: "Gehört ebenfalls zu Kachel 1.",
          con: "Die Ansprache durch den Chef vor zwölf Personen ist ein reales Ereignis im Aussen (S-external), kein innerer Zustand."
        }
      ],
      traps: {
        s_int: "Die Ansprache durch den Vorgesetzten vor zwölf Personen ist ein reales Ereignis im Aussen (S-external), kein innerer Gedanke oder Körperreiz (S-internal).",
        af_akut: "Eine einzelne wiederkehrende Alltagssituation (Teamsitzung) ist ein situativer S-external-Trigger, kein lebensgeschichtlicher Auslöser der Gesamtstörung.",
        c_ke_n: "Es handelt sich um die Situation VOR Nadias Reaktion, nicht um eine Konsequenz danach."
      }
    },
    {
      id: "kvt_s_ext_03",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Die Arbeitswoche ist vorbei und er kehrt in seine Wohnung zurück.",
      statement: "Im Kühlschrank stehen mehrere gekühlte Bierflaschen griffbereit, und Tobias verbringt den Freitagabend allein in seiner Wohnung.",
      hint: "Welche konkreten Umweltreize begünstigen das Problemverhalten unmittelbar?",
      whyRight: "Griffbereiter Alkohol im Kühlschrank und das objektive Alleinsein am Freitagabend sind äussere situative Bedingungen (S-external).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 25,
          pro: "Alleinsein wird oft mit dem inneren Gefühl von Einsamkeit verwechselt.",
          con: "Faktisches Alleinsein in der Wohnung und verfügbare Flaschen sind objektiv von aussen beobachtbare Bedingungen (Folie 8: S-external)."
        },
        {
          fieldId: "uf_fam",
          pct: 15,
          pro: "Betrifft die häusliche Situation.",
          con: "Beschrieben wird der akute abendliche Auslösekontext (S-external), keine prädisponierende Familiengeschichte."
        }
      ],
      traps: {
        s_int: "Alleinsein in der Wohnung und verfügbare Flaschen sind objektiv von aussen beobachtbare Bedingungen (S-external), nicht innere Gefühle wie Einsamkeit oder Suchtdruck (S-internal).",
        uf_fam: "Es wird die konkrete abendliche Auslösesituation beschrieben, keine familiäre Entwicklungsgeschichte."
      }
    },
    {
      id: "kvt_s_ext_04",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung). Eine neue Schulwoche beginnt.",
      statement: "Montagmorgen um 06:45 Uhr klingelt der Wecker, draussen ist es noch dunkel, und auf dem Pult liegt der Stundenplan mit der doppelten Mathematiklektion.",
      hint: "Achte auf Ort, Zeit und konkrete äussere Hinweisreize.",
      whyRight: "Uhrzeit, Dunkelheit und der sichtbare Stundenplan sind objektiv beobachtbare äussere Hinweisreize (S-external), die Leas Vermeidungsreaktion triggern.",
      ranking: [
        {
          fieldId: "af_akut",
          pct: 25,
          pro: "Der Wochenbeginn mit Doppelstunde wirkt belastend.",
          con: "Der Montagmorgen wiederholt sich wöchentlich als situativer Trigger (S-external) und ist kein übergeordneter Auslöser der Störung (K8)."
        },
        {
          fieldId: "s_int",
          pct: 15,
          pro: "Liegt ebenfalls in Kachel 1.",
          con: "Es werden ausschliesslich äussere Fakten (Uhrzeit, Licht, Stundenplan) benannt, keine inneren Gedanken oder Gefühle."
        }
      ],
      traps: {
        s_int: "Hier werden ausschliesslich äussere Fakten (Uhrzeit, Dunkelheit, Stundenplan) benannt, keine inneren Gedanken, Bilder oder Empfindungen (S-internal).",
        af_akut: "Der Montagmorgen wiederholt sich wöchentlich als situativer Trigger (S-external) und ist kein übergeordneter Auslöser der Störung (K8)."
      }
    },
    {
      id: "kvt_s_ext_05",
      fieldId: "s_ext",
      difficulty: "direkt",
      context: "Sandro (31 J., Höhen- und Flugangst). Alle Passagiere haben angeschnallt auf ihren Plätzen Platz genommen.",
      statement: "Die Crew schliesst die Flugzeugtür mit einem lauten Klacken, und die Sicherheitsdurchsage ertönt aus den Lautsprechern.",
      hint: "Wodurch wird die akute Angstreaktion im äusseren Kontext unmittelbar getriggert?",
      whyRight: "Das Schliessen der Tür und die Durchsage sind konkrete äussere akustische und räumliche Reize (S-external), die das Angsterleben von aussen antriggern.",
      ranking: [
        {
          fieldId: "s_int",
          pct: 20,
          pro: "Beide Felder gehören zu den Auslösern vor der Reaktion.",
          con: "Türklacken und Lautsprecherdurchsage sind objektiv messbare Ereignisse der Umgebung (S-external), keine inneren Vorstellungen."
        },
        {
          fieldId: "r_phy",
          pct: 15,
          pro: "Steht im Ablauf direkt neben der beginnenden Panik.",
          con: "Hier wird noch keine körperliche Reaktion von Sandro beschrieben, sondern rein das äussere Signal."
        }
      ],
      traps: {
        r_phy: "Die Aussage beschreibt akustische und räumliche Umweltreize, noch keine körperliche Reaktion von Sandro.",
        s_int: "Geräusche und die geschlossene Tür sind von aussen messbare Situationsmerkmale (S-external), keine inneren Vorstellungen oder Körperempfindungen (S-internal)."
      }
    },
    {
      id: "kvt_s_ext_06",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping). Abends liegt ihr Smartphone neben ihr auf dem Sofa.",
      statement: "Auf dem Sperrbildschirm ploppen mehrere Push-Meldungen mit zeitlich begrenzten Rabattcodes auf, während ihre Kreditkartendaten im Browser bereits gespeichert sind.",
      hint: "Warum gehören Push-Meldungen und gespeicherte Kreditkartendaten in S-External statt S-Internal?",
      whyRight: "Push-Benachrichtigungen und sofort verfügbare Zahlungsdaten wirken analog zu gehorteten Objekten (Folie 8) als äussere situative Verfügbarkeits- und Auslösebedingungen (S-external).",
      ranking: [
        {
          fieldId: "w1",
          pct: 30,
          pro: "Push-Meldungen und gespeicherte Karten sind der ideale Ansatzpunkt für Stimuluskontrolle.",
          con: "Die Aussage beschreibt die aktuell wirksamen Reize in der Verhaltensanalyse (S-external), noch keine therapeutische Veränderung."
        },
        {
          fieldId: "s_int",
          pct: 20,
          pro: "Die Rabattcodes lösen unmittelbar inneren Kaufdruck aus.",
          con: "Benannt sind jedoch objektiv existierende äussere Reize auf dem Gerät (S-external), nicht Alinas inneres Gefühl."
        }
      ],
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
      context: "Marco (39 J., Impulsive Wutausbrüche in der Partnerschaft). Beide bereiten in der Küche gemeinsam das Abendessen vor.",
      statement: "Seine Partnerin bemerkt in beiläufigem Ton, dass die Steuererklärung immer noch unerledigt auf dem Sideboard liegt.",
      hint: "Handelt es sich um einen inneren Reiz, eine Konsequenz (C) oder den äusseren Auslöser (S-external)?",
      whyRight: "Die hörbare Bemerkung der Partnerin geht dem Wutausbruch unmittelbar voraus und ist ein interpersoneller äusserer Auslöser (S-external).",
      ranking: [
        {
          fieldId: "c_ke_n",
          pct: 35,
          pro: "Eine kritisch klingende Bemerkung der Partnerin könnte auch wie eine soziale Konsequenz wirken.",
          con: "Im Handlungsablauf steht die Bemerkung VOR Marcos Ausbruch und löst diesen erst aus (S-external, nicht C)."
        },
        {
          fieldId: "s_int",
          pct: 20,
          pro: "Marco erlebt die Bemerkung innerlich sofort als Vorwurf.",
          con: "Beschrieben ist hier ausschliesslich das objektiv hörbare Verhalten der Partnerin (S-external)."
        }
      ],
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
      context: "David (19 J., Exzessives Online-Gaming). Am Abend vor der Berufsschule sitzt er noch am Schreibtisch.",
      statement: "Um 22:30 Uhr schickt seine Online-Gilde eine Einladung für einen nächtlichen Gruppen-Raid, während seine Eltern im Nebenzimmer bereits schlafen.",
      hint: "Welche Rolle spielen Einladung und fehlende soziale Kontrolle am Abend – internal oder external?",
      whyRight: "Eingehende Einladung, späte Uhrzeit und fehlende elterliche Kontrolle bilden die objektiv beobachtbare äussere Gelegenheits- und Auslösestruktur (S-external).",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 35,
          pro: "Eine Einladung durch die Gilde fühlt sich sozial anerkennend an.",
          con: "Sie geht dem nächtlichen Spielen zeitlich voraus und stösst es erst an (S-external); erst das Feiern während/nach dem Raid wäre C kurz extern +."
        },
        {
          fieldId: "uf_soz",
          pct: 30,
          pro: "Die Online-Gilde gehört zu Davids sozialem Umfeld.",
          con: "Hier wird die konkrete situative Abendkonstellation um 22:30 Uhr beschrieben (S-external), nicht die langfristige Sozialanamnese."
        }
      ],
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
      context: "Fabian (36 J., Eifersuchtskontrolle in der Partnerschaft). Seine Partnerin geht nach dem gemeinsamen Abendessen duschen.",
      statement: "Ihr Smartphone liegt entsperrt auf dem Küchentisch, und kurz darauf leuchtet eine Nachricht eines männlichen Arbeitskollegen auf dem Display auf.",
      hint: "Welche Funktion hat diese konkrete Konstellation im SORKC-Schema?",
      whyRight: "Das entsperrte Handy und die aufleuchtende Nachricht sind unmittelbar vorausgehende, objektiv beobachtbare äussere Reize (S-external), die Fabians Kontrollverhalten triggern.",
      ranking: [
        {
          fieldId: "s_int",
          pct: 20,
          pro: "Löst sofort starke Eifersucht im Inneren aus.",
          con: "In der Aussage selbst werden ausschliesslich äussere, sichtbare Reize (entsperrtes Gerät, aufleuchtende Nachricht) geschildert."
        },
        {
          fieldId: "r_mot",
          pct: 15,
          pro: "Steht unmittelbar vor dem Griff zum Handy.",
          con: "Fabian handelt hier noch nicht – es liegt erst die auslösende äussere Gelegenheit vor."
        }
      ],
      traps: {
        s_int: "Zwar löst die Szene gleich Eifersucht aus, beschrieben sind hier jedoch rein äussere, objektiv beobachtbare Reize (S-external), keine inneren Gedanken oder Erinnerungen (S-internal).",
        r_mot: "Es wird noch nicht beschrieben, dass Fabian das Handy tatsächlich in die Hand nimmt."
      }
    },
    {
      id: "kvt_s_ext_10",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Sie versucht nachts um 2 Uhr, wieder einzuschlafen.",
      statement: "Auf dem Nachttisch leuchtet ein digitaler Wecker mit grossen roten Ziffern direkt in ihr Blickfeld, während das Zimmer durch eine Strassenlaterne nur halb abgedunkelt ist.",
      hint: "Sind Schlafumgebung und leuchtender Wecker ein innerer Reiz, ein Personenfaktor oder eine äussere Bedingung?",
      whyRight: "Der sichtbare digitale Wecker und die fehlende Abdunkelung sind physikalisch messbare äussere Situationsbedingungen (S-external), die das Wachliegen und Zeitprüfen triggern.",
      ranking: [
        {
          fieldId: "s_int",
          pct: 20,
          pro: "Beide gehören zu den vorausgehenden Bedingungen in Kachel 1.",
          con: "Laternenlicht und rote Weckerziffern sind reale Umweltreize im Raum (S-external), keine inneren Sorgen."
        },
        {
          fieldId: "w1",
          pct: 20,
          pro: "Das Entfernen des Weckers wäre später eine 1.-Welle-Stimuluskontrolle.",
          con: "Hier wird der problematische Ist-Zustand im Schlafzimmer beschrieben (S-external), keine Intervention."
        }
      ],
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
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant). Sie betritt an einem Freitagabend ein gut besuchtes Lokal mit Freundinnen.",
      statement: "Der Speisesaal ist eng bestuhlt, ihr Tisch liegt weit weg von der Toilette, und vom Nachbartisch zieht starker Geruch nach fettigem Essen herüber.",
      hint: "Abgrenzung S-external vs. S-internal: Was genau löst hier die Anspannung aus – Körperempfindungen oder Raumreize?",
      whyRight: "Enge Bestuhlung, grosse Distanz zur Toilette und intensiver Essensgeruch sind objektiv feststellbare Umgebungsreize (S-external) – abzugrenzen vom inneren Völlegefühl (S-internal).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 25,
          pro: "Gerüche werden subjektiv unangenehm erlebt und können rasch Übelkeit antriggern.",
          con: "Sitzplatz, Raumenge und Essensgeruch sind reale Merkmale der äusseren Umgebung (S-external), keine körpereigenen Reize."
        },
        {
          fieldId: "r_phy",
          pct: 15,
          pro: "Fettiger Geruch ruft rasch körperliche Reaktionen hervor.",
          con: "Noemis körperliche Reaktion wird hier noch gar nicht beschrieben – nur die äussere Situation."
        }
      ],
      traps: {
        s_int: "Im Unterschied zu einem inneren Völlegefühl (S-internal) sind Sitzplatz, Raumenge und Essensgeruch reale Merkmale der äusseren Umgebung (S-external).",
        r_phy: "Es werden ausschliesslich Merkmale des Restaurants beschrieben, noch keine körperliche Angstreaktion Noemis."
      }
    },
    {
      id: "kvt_s_ext_12",
      fieldId: "s_ext",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Er unternimmt am Samstagnachmittag einen Spaziergang durch die Innenstadt.",
      statement: "Ein Rettungswagen fährt mit lautem Martinshorn direkt an ihm vorbei, und kurz darauf erscheint auf seinem Handy eine Eilmeldung über einen plötzlichen Herztod.",
      hint: "Abgrenzung S-external vs. S-internal und K8: Woher stammen Martinshorn und Eilmeldung?",
      whyRight: "Der vorbeifahrende Rettungswagen und die sichtbare Eilmeldung sind eindeutige äussere Auslösereize (S-external), die die akute Angstspirale von aussen anstossen.",
      ranking: [
        {
          fieldId: "af_akut",
          pct: 30,
          pro: "Ein plötzliches Schreckereignis erinnert oberflächlich an einen akuten Stressor (K8).",
          con: "Ein einzelner Spaziergangs-Trigger löst eine situative Angstattacke aus (S-external), nicht den übergeordneten Beginn der gesamten Störung (K8)."
        },
        {
          fieldId: "s_int",
          pct: 15,
          pro: "Gehört ebenfalls zu Kachel 1.",
          con: "Martinshorn und Eilmeldung treffen von aussen auf Herrn R. ein und entstehen nicht erst in seinem Inneren."
        }
      ],
      traps: {
        s_int: "Martinshorn und Eilmeldung treffen von aussen auf Herrn R. ein (S-external) und entstehen nicht erst in seinem Körper oder seinen Gedanken (S-internal).",
        af_akut: "Ein einzelnes Ereignis auf einem Spaziergang ist ein situativer S-external-Trigger, nicht der lebensgeschichtliche Störungsauslöser (K8)."
      }
    },

    // =========================================================================
    // K2 · R-KOGNITIV (6 Aussagen: 3 direkt, 3 ableiten)
    // =========================================================================
    {
      id: "kvt_r_kog_01",
      fieldId: "r_kog",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Ihr Vorgesetzter hat ihr in der Teamsitzung eben das Wort erteilt und alle Kolleg:innen schauen sie an.",
      statement: "Ihr schiesst sofort durch den Kopf: «Gleich verliere ich den Faden, dann merken alle, dass ich völlig inkompetent bin.»",
      hint: "Steht hier ein konkreter automatischer Gedanke in der Akutsituation oder eine überdauernde Kernüberzeugung?",
      whyRight: "Der wörtliche, katastrophisierende Gedanke mitten in der Teamsitzung gehört eindeutig zur kognitiven Ebene der Problemreaktion (R-kognitiv).",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 55,
          pro: "Der Gedanke spiegelt inhaltlich Nadias zugrunde liegendes Inkompetenz-Schema wider.",
          con: "Durch die konkrete Situationsbindung («Gleich verliere ich den Faden...») liegt ein akuter automatischer Gedanke vor (R-kognitiv), keine allgemeine Lebensregel (O)."
        },
        {
          fieldId: "s_int",
          pct: 25,
          pro: "Gedanken können vor einer Situation auch als innerer Auslöser wirken.",
          con: "Hier reagiert Nadia unmittelbar auf das Angesprochenwerden (S-external) – der Gedanke ist daher Teil von R."
        }
      ],
      traps: {
        o_ga: "O-Grundannahmen sind allgemeine, situationsübergreifende Kernsätze («Ich bin unfähig»); hier handelt es sich um einen konkreten situativen Gedanken («Gleich verliere ich den Faden...»).",
        s_int: "Der Gedanke tritt während der bereits laufenden Konfrontation als Reaktion auf den Auslöser auf, nicht als Vorlauf."
      }
    },
    {
      id: "kvt_r_kog_02",
      fieldId: "r_kog",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Er steht kurz vor dem Verlassen der Wohnung im Flur und hat bereits einmal abgeschlossen.",
      statement: "Vor der Wohnungstür denkt Herr M. zwingend: «Wenn ich jetzt nicht nochmals den Stecker überprüfe und es brennt, bin ich allein schuld am Tod der Nachbarn.»",
      hint: "Achte auf die unmittelbare situative Bewertung in der Handlungssituation.",
      whyRight: "Die konkrete Wenn-dann-Katastrophisierung in der akuten Situation vor der Tür ist eine kognitive Reaktion (R-kognitiv).",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 55,
          pro: "Überhöhte Verantwortung gehört auch zu Herrn M.s überdauernden Grundannahmen.",
          con: "Hier ist der Gedanke konkret an den Stecker im jetzigen Moment («jetzt nicht nochmals») geknüpft = situative Kognition (R-kognitiv)."
        },
        {
          fieldId: "r_emo",
          pct: 20,
          pro: "Der Gedanke ist stark von Angst und Schuldgefühl getrieben.",
          con: "Ausformuliert wird ein konkreter gedanklicher Satz, kein benanntes Gefühl."
        }
      ],
      traps: {
        o_ga: "Auch wenn überhöhte Verantwortung dahintersteht, ist dieser spezifische Gedanke an den Stecker eine situative Kognition (R-kognitiv).",
        r_emo: "Es wird ein konkreter gedanklicher Inhalt zitiert, kein benanntes Gefühl."
      }
    },
    {
      id: "kvt_r_kog_03",
      fieldId: "r_kog",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste). Nach einem leichten Brustziehen liest sie auf dem Sofa in einem Medizinforum.",
      statement: "Beim Lesen eines Forenbeitrags schiesst Céline der Satz durch den Kopf: «Das sind genau meine Symptome – die Ärztin hat letzte Woche etwas übersehen!»",
      hint: "Welche der vier Reaktionsebenen (kognitiv, emotional, physiologisch, motorisch) ist hier direkt abgebildet?",
      whyRight: "Die unmittelbare gedankliche Schlussfolgerung beim Lesen ist ein situativer automatischer Gedanke auf der kognitiven Reaktionsebene (R-kognitiv).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 30,
          pro: "Ein ängstlicher Gedanke kann die Spirale weiter befeuern.",
          con: "Das Brustziehen war der Auslöser; dieser konkrete Gedanke entsteht als Reaktion während des Recherchierens (R-kognitiv)."
        },
        {
          fieldId: "o_ga",
          pct: 30,
          pro: "Passt zu ihrem überdauernden Krankheitsschema.",
          con: "Der Bezug auf «die Ärztin letzte Woche» zeigt klar eine konkrete situative Kognition, keine zeitlose Grundregel."
        }
      ],
      traps: {
        s_int: "Das Ziehen in der Brust war der Auslöser; diese gedankliche Zuspitzung entsteht als Reaktion während des Checkens.",
        r_emo: "Angst schwingt mit, aber formuliert ist ein expliziter innerer Satz (R-kognitiv)."
      }
    },
    {
      id: "kvt_r_kog_04",
      fieldId: "r_kog",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Er hat am Schreibtisch das leere Word-Dokument für seine Seminararbeit geöffnet.",
      statement: "Blitzschnell ist Jonas überzeugt: «Heute bringe ich ohnehin keinen einzigen brauchbaren Satz zustande – morgen habe ich sicher einen klareren Kopf.»",
      hint: "Prüfe genau: Rechtfertigender Gedanke in der Situation (R) oder stabile Grundannahme (O)?",
      whyRight: "Dieser situative Erlaubnis- und Abwertungsgedanke («Heute ... morgen ...») tritt unmittelbar beim Anblick der Aufgabe auf und ist daher R-kognitiv.",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 50,
          pro: "Die Selbstabwertung («keinen brauchbaren Satz») berührt sein Leistungsschema.",
          con: "Die klare zeitliche Bindung («Heute ... morgen») kennzeichnet einen typischen situativen Erlaubnisgedanken in R-kognitiv."
        },
        {
          fieldId: "c_ki_p",
          pct: 25,
          pro: "Der Gedanke bahnt das erleichternde Wegklicken an.",
          con: "Er tritt noch vor bzw. während der Vermeidung als Kognition auf, nicht erst als nachgelagerte Erleichterung (C)."
        }
      ],
      traps: {
        o_ga: "Die zeitliche Bindung an «Heute» und «morgen» zeigt klar einen situativen automatischen Gedanken statt einer lebensgeschichtlich stabilen Grundannahme.",
        c_ki_p: "Der Gedanke geht dem Wegklicken als Kognition voraus bzw. begleitet es; die spätere Erleichterung wäre C kurz intern +."
      }
    },
    {
      id: "kvt_r_kog_05",
      fieldId: "r_kog",
      difficulty: "ableiten",
      context: "Sandro (31 J., Höhen- und Flugangst). Soeben hat die Crew die Kabinentür geschlossen und die Triebwerke starten.",
      statement: "Sandro rechnet innerlich jedes kleine Rütteln als Vorboten eines Absturzes hoch und zählt im Kopf zwanghaft die Sitzreihen bis zum Notausgang durch.",
      hint: "Welche Reaktionsebene umfasst katastrophisierendes Hochrechnen und rein mentales Durchzählen?",
      whyRight: "Sowohl das katastrophisierende Interpretieren als auch das rein mentale Durchzählen sind kognitive Prozesse innerhalb der Angstreaktion (R-kognitiv).",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 35,
          pro: "Zwanghaftes Durchzählen klingt zunächst nach einer Sicherheits-Handlung.",
          con: "Das Zählen findet ausschliesslich im Kopf (mental/verdeckt) statt und ist kein von aussen beobachtbares motorisches Verhalten."
        },
        {
          fieldId: "r_emo",
          pct: 25,
          pro: "Dahinter steht starke Panik.",
          con: "Die Emotion wird nicht direkt benannt – beschrieben sind konkrete mentale Rechen- und Bewertungsprozesse (R-kognitiv)."
        }
      ],
      traps: {
        r_mot: "Das Zählen findet rein im Kopf (mental) statt und ist kein von aussen beobachtbares motorisches Verhalten.",
        r_emo: "Die Emotion (Panik) ist nur implizit; beschrieben sind konkrete kognitive Vorgänge."
      }
    },
    {
      id: "kvt_r_kog_06",
      fieldId: "r_kog",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Seine Partnerin hat eben beiläufig die noch unerledigte Steuererklärung erwähnt.",
      statement: "Sofort schiesst Marco die Deutung ein: «Sie will mich absichtlich vorführen und macht mir schon wieder Vorwürfe!»",
      hint: "Warum ist diese feindselige Zuschreibung R-kognitiv und nicht S-internal oder O?",
      whyRight: "Die sofortige feindselige Attribution erfolgt als Reaktion AUF die Bemerkung der Partnerin (S-external) und liegt damit auf der kognitiven Ebene von R.",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 50,
          pro: "Spiegelt Marcos generelle Empfindlichkeit gegenüber Kritik und Respektlosigkeit wider.",
          con: "Formuliert ist die akute Situationsdeutung gegenüber seiner Partnerin («Sie will mich ... schon wieder») = R-kognitiv, nicht die allgemeine Grundregel."
        },
        {
          fieldId: "s_int",
          pct: 30,
          pro: "Gereizte Gedanken könnten auch einen Streit auslösen.",
          con: "Diese Deutung entsteht erst ALS Reaktion auf die Bemerkung der Partnerin (S-external) – daher R-kognitiv."
        }
      ],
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
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). In der Teamsitzung richten sich plötzlich alle Blicke auf sie.",
      statement: "Nadia wird von einer heftigen Welle aus intensiver Scham, starker Angst und akuter Hilflosigkeit überrollt.",
      hint: "Welche Ebene der Reaktion beschreibt benannte Gefühlsqualitäten?",
      whyRight: "Scham, Angst und Hilflosigkeit als unmittelbare Reaktion auf den sozialen Auslöser gehören direkt zur emotionalen Ebene (R-emotional).",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 30,
          pro: "Scham tritt oft auch nach Vermeidungsverhalten als negative Folge auf.",
          con: "Hier entstehen Scham, Angst und Hilflosigkeit mitten in der Auslösesituation als Teil der Problemreaktion R."
        },
        {
          fieldId: "r_phy",
          pct: 20,
          pro: "Solche heftigen Affekte gehen meist mit Körperreaktionen einher.",
          con: "Es werden ausschliesslich Gefühlsqualitäten benannt, keine vegetativen Symptome."
        }
      ],
      traps: {
        r_phy: "Es werden Gefühle genannt, keine vegetativen oder körperlichen Symptome.",
        c_ki_n: "Die Gefühle entstehen mitten in der Auslösesituation als Teil der Problemreaktion, nicht erst als Folge des eigenen Problemverhaltens."
      }
    },
    {
      id: "kvt_r_emo_02",
      fieldId: "r_emo",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche). Seine Partnerin spricht ihn in der Küche auf eine unerledigte Aufgabe an.",
      statement: "Innert Sekunden schlägt Marcos Anspannung in brennende Wut und ein stechendes Gefühl tiefer Kränkung um.",
      hint: "Welche Ebene der Problemreaktion steht hier im Fokus?",
      whyRight: "Brennende Wut und tiefe Kränkung sind klar benannte Affekte innerhalb der akuten Reaktion (R-emotional).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 35,
          pro: "Die mitgebrachte Grundanspannung vor dem Gespräch gehört zu S-internal.",
          con: "Das plötzliche Umschlagen in akute Wut und Kränkung auf den Reiz hin ist Teil der abhängigen Reaktion R-emotional."
        },
        {
          fieldId: "r_mot",
          pct: 20,
          pro: "Wut mündet bei Marco rasch in lautes Brüllen.",
          con: "Hier wird noch keine äussere Handlung beschrieben, sondern rein das innere Gefühlserleben."
        }
      ],
      traps: {
        s_int: "Die allgemeine Gereiztheit vorher wäre S-internal; das plötzliche Umschlagen in akute Wut und Kränkung auf den Reiz hin ist R-emotional.",
        r_mot: "Es wird noch keine aggressive Handlung (Schreien, Türenknallen) beschrieben."
      }
    },
    {
      id: "kvt_r_emo_03",
      fieldId: "r_emo",
      difficulty: "direkt",
      context: "Noemi (29 J., Angst vor Erbrechen). Im engen Restaurant zieht fettiger Essensgeruch vom Nachbartisch herüber.",
      statement: "Schlagartig breiten sich in Noemi blanke Panik und ein überwältigendes Gefühl des Ekels aus.",
      hint: "Ordne Panik und Ekel der passenden Reaktionsebene zu.",
      whyRight: "Panik und Ekel sind unmittelbare affektive Qualitäten in der Problemsituation (R-emotional).",
      ranking: [
        {
          fieldId: "r_phy",
          pct: 30,
          pro: "Ekel und Panik gehen oft mit Übelkeit oder Herzrasen einher.",
          con: "Benannt sind hier klar emotionale Zustände (Panik, Ekel), keine messbaren Körpersymptome."
        },
        {
          fieldId: "r_kog",
          pct: 15,
          pro: "Beide gehören zur akuten Problemreaktion in Kachel 2.",
          con: "Es wird kein ausformulierter Gedanke beschrieben, sondern reines Gefühlserleben."
        }
      ],
      traps: {
        r_phy: "Panik und Ekel sind emotionale Zustände; körperliche Begleiterscheinungen wie Übelkeit oder Schweissausbruch wären R-physiologisch.",
        r_kog: "Es wird kein Gedanke, sondern reines Gefühlserleben beschrieben."
      }
    },
    {
      id: "kvt_r_emo_04",
      fieldId: "r_emo",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Ihre Chefin fragt sie kurz vor Feierabend nach der Übernahme zweier weiterer Dossiers.",
      statement: "Als Frau B. eigentlich ablehnen möchte, steigt sofort ein beklemmendes Gemisch aus Schuldgefühl und diffuser Versagensangst in ihr auf.",
      hint: "Achte auf den Zeitpunkt: Treten die Schuldgefühle NACH einer Handlung auf oder bereits ALS Reaktion auf die Anfrage?",
      whyRight: "Hier treten Schuldgefühl und Versagensangst bereits als unmittelbare emotionale Reaktion auf die Anfrage auf (R-emotional) und blockieren das Nein-Sagen.",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 50,
          pro: "Schuldgefühle sind auf Folie 10 ein klassisches Beispiel für C kurz intern –.",
          con: "Entscheidend ist der Zeitpunkt: Hier folgen die Schuldgefühle NICHT nach dem Problemverhalten, sondern treten unmittelbar bei der Anfrage als Teil von R-emotional auf."
        },
        {
          fieldId: "s_int",
          pct: 35,
          pro: "Die Gefühle gehen dem schliesslichen Ja-Sagen um Sekunden voraus.",
          con: "Sie entstehen erst ALS Reaktion auf die konkrete Anfrage der Chefin (S-external) und gehören damit in R-emotional."
        }
      ],
      traps: {
        c_ki_n: "Wichtiges Unterscheidungsmerkmal: Schuldgefühle nach dem Problemverhalten wären C kurz intern –; hier sind sie Teil der akuten Reaktion R vor/bei der Entscheidung.",
        r_kog: "Es werden affektive Zustände beschrieben, keine ausformulierten Kognitionen."
      }
    },
    {
      id: "kvt_r_emo_05",
      fieldId: "r_emo",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Die innere Unruhe am Schreibtisch hat sich immer weiter hochgeschaukelt.",
      statement: "Kurz vor dem Griff ins Haar kippt ihr Erleben in quälende Verzweiflung, unerträglichen Selbstärger und emotionale Überforderung.",
      hint: "Welche der 4 Ebenen umfasst Verzweiflung, Selbstärger und emotionale Anspannung auf Folie 9?",
      whyRight: "Genau wie auf Folie 9 des Prüfungsbeispiels zählen akute Verzweiflung, Selbstärger und emotional erlebte Überforderung zur emotionalen Reaktionsebene (R-emotional).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 45,
          pro: "«Kurz vor dem Griff ins Haar» liegt zeitlich direkt vor der motorischen Handlung.",
          con: "Die vorausgehende Langeweile/Ruhelosigkeit war S-internal; diese akute affektive Eskalation (Verzweiflung, Selbstärger) gehört laut Folie 9 zu R-emotional."
        },
        {
          fieldId: "r_phy",
          pct: 20,
          pro: "Starke Anspannung hat oft körperliche Anteile.",
          con: "Es werden keine körperlich-vegetativen Symptome genannt, sondern reine Gefühlszustände."
        }
      ],
      traps: {
        s_int: "Die Ausgangs-Langeweile wäre S-internal; die akute affektive Zuspitzung in Verzweiflung und Wut gehört zur emotionalen Ebene von R.",
        r_phy: "Es werden keine körperlich-vegetativen Symptome wie Zittern oder Herzrasen genannt."
      }
    },
    {
      id: "kvt_r_emo_06",
      fieldId: "r_emo",
      difficulty: "ableiten",
      context: "Fabian (36 J., Eifersuchtskontrolle). Auf dem entsperrten Handy seiner Partnerin leuchtet soeben die Nachricht eines Arbeitskollegen auf.",
      statement: "Schlagartig empfindet Fabian stechende Eifersucht, beklemmendes Misstrauen und akute Verlustangst.",
      hint: "Grenze die akute Reaktion vom dahinterliegenden verletzten Grundbedürfnis ab.",
      whyRight: "Stechende Eifersucht und akute Verlustangst beim Anblick der Nachricht bilden die unmittelbare emotionale Reaktion (R-emotional).",
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 35,
          pro: "Verlustangst hängt inhaltlich eng mit dem Grundbedürfnis nach Bindung zusammen.",
          con: "K7 erfasst biografische Verletzungen der Bindung in der Lerngeschichte – hier wird die akute Gefühlsreaktion in der Küche beschrieben (R-emotional)."
        },
        {
          fieldId: "r_kog",
          pct: 30,
          pro: "Misstrauen beinhaltet oft auch zweifelnde Gedanken.",
          con: "Die Aussage benennt explizit drei akute Gefühlsqualitäten (Eifersucht, Misstrauen, Verlustangst) ohne ausformulierte Kognition."
        }
      ],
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
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Der Abteilungsleiter hat sie unerwartet um ihre Einschätzung gebeten.",
      statement: "Sofort schiesst Nadia Hitze ins Gesicht, ihre Hände beginnen zu zittern, der Puls rast und ihr Mund wird schlagartig trocken.",
      hint: "Welche Ebene der Reaktion erfasst vegetative und körperliche Symptome?",
      whyRight: "Erröten/Hitze, Zittern, Herzrasen und Mundtrockenheit sind klassische autonome Symptome auf der physiologischen Reaktionsebene (R-physiologisch).",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 25,
          pro: "Zitternde Hände sind von aussen sichtbar.",
          con: "Unwillkürliches Zittern ist eine autonome körperliche Reaktion (R-physiologisch), keine willentliche motorische Handlung."
        },
        {
          fieldId: "r_emo",
          pct: 20,
          pro: "Begleitet typischerweise akute Angst und Scham.",
          con: "Genannt sind ausschliesslich körperlich-vegetative Reaktionen, keine Gefühlsbegriffe."
        }
      ],
      traps: {
        r_emo: "Dies sind messbare körperliche Reaktionen, keine Gefühlsbegriffe.",
        r_mot: "Unwillkürliches Zittern ist eine physiologische Reaktion, keine willentliche Handlung (R-motorisch)."
      }
    },
    {
      id: "kvt_r_phy_02",
      fieldId: "r_phy",
      difficulty: "direkt",
      context: "Sandro (31 J., Flug- und Höhenangst). Das Flugzeug rollt auf die Startbahn und beschleunigt spürbar.",
      statement: "Sandros Brustkorb verkrampft sich, seine Atmung wird flach und schnell, und kalter Schweiss bricht auf seiner Stirn aus.",
      hint: "Ordne die körperlichen Begleitreaktionen der entsprechenden Ebene zu.",
      whyRight: "Brustenge, Hyperventilation und Schweissausbruch bilden die vegetative Aktivierung auf der physiologischen Ebene (R-physiologisch).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 25,
          pro: "Körperempfindungen können eine Angstspirale auch antriggern.",
          con: "Hier treten die Symptome erst nach dem Auslöser (Start) als akute vegetative Reaktion auf (R-physiologisch)."
        },
        {
          fieldId: "pf_bio",
          pct: 15,
          pro: "Betrifft körperlich-biologische Abläufe.",
          con: "K5 erfasst überdauernde biologische Vulnerabilitäten, nicht akute situative Stresssymptome."
        }
      ],
      traps: {
        s_int: "Die Symptome treten erst nach dem Auslöser (Start) als Teil der Angstreaktion auf, nicht als vorgelagerter Reiz.",
        pf_bio: "Es handelt sich um eine akute Stressreaktion in der Situation, nicht um eine dauerhafte biologische Vulnerabilität."
      }
    },
    {
      id: "kvt_r_phy_03",
      fieldId: "r_phy",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung). Am Montagmorgen rückt die Abfahrtszeit zur ersten Schulstunde näher.",
      statement: "Lea bekommt krampfartige Bauchschmerzen, leichten Schwindel und eine stark aufsteigende Übelkeit.",
      hint: "Auf welcher Ebene von R zeigen sich Schwindel, Übelkeit und Bauchkrämpfe?",
      whyRight: "Krampfartige Bauchschmerzen, Schwindel und Übelkeit als unmittelbare Reaktion auf den bevorstehenden Schulbesuch sind R-physiologisch.",
      ranking: [
        {
          fieldId: "pf_bio",
          pct: 25,
          pro: "Bauchschmerzen und Schwindel klingen zunächst nach somatischen Beschwerden.",
          con: "Es handelt sich nicht um eine angeborene Grunderkrankung (K5), sondern um situative psychovegetative Angstsymptome (R-physiologisch)."
        },
        {
          fieldId: "s_int",
          pct: 25,
          pro: "Körperliche Beschwerden können im Verlauf das Zuhausebleiben bestärken.",
          con: "Hier reagieren Magen und Kreislauf unmittelbar auf die bevorstehende Schule als Teil von R-physiologisch."
        }
      ],
      traps: {
        pf_bio: "Es ist keine angeborene organische Erkrankung, sondern eine situative psychovegetative Reaktion in R.",
        r_mot: "Im Bett liegen zu bleiben wäre motorisch; die körperlichen Beschwerden sind physiologisch."
      }
    },
    {
      id: "kvt_r_phy_04",
      fieldId: "r_phy",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Im Streit mit seiner Partnerin schiesst seine Erregung schlagartig in die Höhe.",
      statement: "Marcos Kiefer- und Schultermuskeln spannen sich massiv an, sein Blutdruck schiesst hoch, und er nimmt die Stimme seiner Partnerin plötzlich nur noch wie durch Watte wahr.",
      hint: "Wohin gehört ein plötzlich auftretendes «Wie-durch-Watte»-Erleben (Dissoziation/Übererregung) gemäss Folie 9?",
      whyRight: "Sowohl starke muskuläre Anspannung und Blutdruckanstieg als auch dissoziative Übererregungsphänomene zählen gemäss Folie 9 zu R-physiologisch.",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 40,
          pro: "Veränderte Wahrnehmung («wie durch Watte») wird manchmal irrtümlich kognitiv eingeordnet.",
          con: "Auf Folie 9 des ZHAW-Schemas sind Übererregung bis hin zur Dissoziation klar der physiologischen Ebene zugeordnet."
        },
        {
          fieldId: "r_mot",
          pct: 25,
          pro: "Kiefer- und Schulteranspannung betrifft die Muskulatur.",
          con: "Es handelt sich um unwillkürliche vegetative Muskelspannung, keine zielgerichtete offene Handlung (R-motorisch)."
        }
      ],
      traps: {
        r_kog: "Das Wahrnehmen «wie durch Watte» ist keine inhaltliche Kognition, sondern ein neurovegetatives bzw. dissoziatives Phänomen auf der physiologischen Ebene.",
        r_mot: "Unwillkürliche Kieferanspannung ist eine physiologische Reaktion, keine zielgerichtete motorische Handlung."
      }
    },
    {
      id: "kvt_r_phy_05",
      fieldId: "r_phy",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Obwohl sie auf dem Sofa müde war, hat sie sich nun ins Bett gelegt.",
      statement: "Kaum liegt sie unter der Decke, steigt ihr Ruhepuls spürbar an, ihre Beine fühlen sich unruhig und elektrisch aufgeladen an, und jede Müdigkeit ist körperlich wie weggeblasen.",
      hint: "Unterscheide körperliches Hyperarousal in der Situation von langfristiger Erschöpfung (C).",
      whyRight: "Der sofortige Pulsanstieg und die körperliche Übererregung (Hyperarousal) beim Hinlegen gehören zur physiologischen Ebene der Problemreaktion (R-physiologisch).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 40,
          pro: "Unruhige Beine gehen dem langen Wachliegen unmittelbar voraus.",
          con: "Das akute körperliche Aufdrehen erfolgt erst ALS konditionierte Reaktion auf das Hinlegen im Bett (S-external) = R-physiologisch."
        },
        {
          fieldId: "c_li_n",
          pct: 20,
          pro: "Schlafstörungen erzeugen langfristig körperliche Belastung.",
          con: "Beschrieben wird kein monatelanger Folgeschaden, sondern das akute Hyperarousal in der Einschlafsituation."
        }
      ],
      traps: {
        c_li_n: "Tagesmüdigkeit am nächsten Tag wäre eine Konsequenz; das akute körperliche Aufdrehen im Bett ist Teil von R-physiologisch.",
        s_int: "Die Reaktion tritt erst als Antwort auf das Hinlegen im Bett (konditionierter Auslöser) auf."
      }
    },
    {
      id: "kvt_r_phy_06",
      fieldId: "r_phy",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Nach einem überstandenen Herzinfarkt steigt er erstmals wieder zügig eine Treppe hinauf.",
      statement: "Herr R. erlebt plötzlich stolperndes Herzklopfen, ein Engegefühl im Hals und weiche Knie.",
      hint: "Welcher Ebene gehört das akute körperliche Symptombild während der Angstattacke an?",
      whyRight: "Herzklopfen, Halsenge und weiche Knie sind akute körperlich-vegetative Reaktionen auf der physiologischen Ebene (R-physiologisch).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 45,
          pro: "Ein erstes Herzklopfen beim Treppensteigen kann auch als innerer Auslösereiz der Angstspirale wirken.",
          con: "Zusammen mit Halsenge und weichen Knien beschreibt die Aussage das volle akute körperliche Angstreaktionsbild (R-physiologisch)."
        },
        {
          fieldId: "pf_bio",
          pct: 25,
          pro: "Die Vorgeschichte umfasst einen realen Herzinfarkt.",
          con: "Der frühere Infarkt gehört als Vulnerabilität in K5; das akute vegetative Symptombild auf der Treppe gehört in R-physiologisch."
        }
      ],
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
      context: "Herr M. (47 J., Kontrollzwänge). Nach einem aufdrängenden Zweifelbild im Flur wendet er sich wieder um.",
      statement: "Herr M. kehrt dreimal vom Treppenhaus in die Küche zurück, drückt alle Herdknöpfe laut zählend ab und fotografiert das Kochfeld mit seinem Handy.",
      hint: "Was wäre auf einer Videoaufnahme der Situation direkt sichtbar?",
      whyRight: "Zurückkehren, Drücken der Knöpfe und Fotografieren sind offen beobachtbare Handlungen in der Einzelsituation = R-motorisch.",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 50,
          pro: "Kontrollieren und Absichern entspricht auch Herrn M.s überdauernder Bewältigungsstrategie.",
          con: "Hier wird eine konkrete, beobachtbare Handlungskette in einer einzelnen Szene beschrieben (dreimal zurück, Foto machen) = R-motorisch, nicht das allgemeine Muster in O."
        },
        {
          fieldId: "c_ki_p",
          pct: 15,
          pro: "Das Ritual dient kurzfristig der Beruhigung.",
          con: "Das Ritual selbst ist das gezeigte Problemverhalten (R); erst die danach eintretende Ruhe ist C."
        }
      ],
      traps: {
        o_bs: "Die übergeordnete Strategie («Kontrolle zur Sicherheit») gehört zu O; die konkrete beobachtbare Handlungskette in der Situation ist R-motorisch.",
        c_ki_p: "Das Ritual ist das Problemverhalten selbst (R), nicht dessen Folge (C)."
      }
    },
    {
      id: "kvt_r_mot_02",
      fieldId: "r_mot",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Nach dem Öffnen des Prüfungsdokuments steigt seine Versagensangst stark an.",
      statement: "Jonas minimiert das Dokument, räumt stattdessen seinen Kleiderschrank auf und schaut anschliessend zwei Stunden lang Kurzvideos.",
      hint: "Welche Ebene beschreibt das konkret gezeigte Verhalten?",
      whyRight: "Dokument minimieren, Aufräumen als Ersatzhandlung und zweistündiges Videoschauen sind beobachtbares Problemverhalten auf der Handlungsebene (R-motorisch).",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 45,
          pro: "Ausweichen ist auch Jonas' übergreifende Flight-Strategie.",
          con: "Die Aussage schildert die konkrete Handlungskette an diesem Nachmittag (R-motorisch), nicht das abstrakte Muster über alle Situationen (O)."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Das Smartphone lag bereits als äusserer Reiz bereit.",
          con: "Aktives Wegklicken, Aufräumen und Videoschauen sind gezeigte Handlungen (R-motorisch), keine Vorbedingungen."
        }
      ],
      traps: {
        s_ext: "Das Smartphone auf dem Tisch war der Auslöser; das aktive Wegklicken und Videoschauen ist die motorische Reaktion.",
        c_li_n: "Dass später Zeit fehlt, wäre eine langfristige Folge; das Ausweichverhalten selbst ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_03",
      fieldId: "r_mot",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche). Im Küchenstreit mit seiner Partnerin übernimmt die Wut völlig die Kontrolle.",
      statement: "Marco brüllt seine Partnerin an, schleudert den Schlüsselbund gegen die Wand und verlässt mit lautem Türenknallen die Wohnung.",
      hint: "Ordne dieses direkt beobachtbare Verhalten zu.",
      whyRight: "Brüllen, Werfen von Gegenständen und Türenknallen sind offene motorische Verhaltensweisen (R-motorisch).",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 40,
          pro: "Lautes Ausagieren entspricht auch seinem wiederkehrenden Fight-Muster.",
          con: "Es wird eine einzelne, konkret beobachtbare Episode (Schlüsselbund, Türenknallen) geschildert = R-motorisch."
        },
        {
          fieldId: "r_emo",
          pct: 20,
          pro: "Wut treibt das Verhalten unmittelbar an.",
          con: "Beschrieben sind hier ausschliesslich hör- und sichtbare Handlungen, kein Gefühlswort."
        }
      ],
      traps: {
        r_emo: "Wut ist das Gefühl dahinter; beschrieben sind hier ausschliesslich sichtbare Handlungen (R-motorisch).",
        c_ke_n: "Die Reaktion der Partnerin darauf wäre C extern; Marcos eigenes Verhalten ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_04",
      fieldId: "r_mot",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Der Abteilungsleiter hat sie in der Sitzung nach ihrer Meinung gefragt.",
      statement: "Nadia senkt sofort den Blick auf ihren Notizblock, antwortet nur mit einem knappen «Da stimme ich zu» und meidet für den Rest der Sitzung jede Wortmeldung.",
      hint: "Zählen auch Vermeidung und «Nichts-Tun» (Blick abwenden, Schweigen) zur motorischen Ebene?",
      whyRight: "Auch offenes Sicherheits- und Vermeidungsverhalten wie Blickkontakt abbrechen, knappes Antworten und Schweigen zählt zur Handlungsebene (R-motorisch).",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 55,
          pro: "Sich still zurückzunehmen ist auch Nadias überdauernde Bewältigungsstrategie.",
          con: "Hier wird exakt ihr konkretes beobachtbares Verhalten in dieser einen Teamsitzung («knappes Da stimme ich zu») beschrieben = R-motorisch."
        },
        {
          fieldId: "c_ki_p",
          pct: 20,
          pro: "Das kurze Antworten schützt sie rasch vor weiterer Aufmerksamkeit.",
          con: "Die Erleichterung folgt erst danach (C); das Blicksenken und Schweigen ist die Handlung selbst (R-motorisch)."
        }
      ],
      traps: {
        o_bs: "Hier geht es um das konkrete, beobachtbare Verhalten in genau dieser Teamsitzung (R-motorisch), nicht um das abstrakte biografische Muster in O.",
        c_ki_p: "Das Vermeidungsverhalten erzeugt erst die kurzfristige Erleichterung (C); das Verhalten selbst ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_05",
      fieldId: "r_mot",
      difficulty: "ableiten",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Ihre Vorgesetzte bittet sie trotz übervoller Agenda um die Übernahme zweier Zusatzdossiers.",
      statement: "Frau B. lächelt automatisch, nickt zustimmend und nimmt die beiden Dossiers entgegen, ohne nach einer Fristverlängerung zu fragen.",
      hint: "Welcher Ebene gehört das sichtbare Nachgeben und Übernehmen der Aufgabe an?",
      whyRight: "Lächeln, Nicken und das aktive Übernehmen der Dossiers bilden das beobachtbare Problemverhalten auf der motorischen/Handlungsebene (R-motorisch).",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 55,
          pro: "Automatisches Ja-Sagen bildet auch ihre allgemeine Überanpassungs-Strategie in O.",
          con: "Die Aussage beschreibt konkret die beobachtbare Szene im Büro («die beiden Dossiers entgegennehmen») = R-motorisch."
        },
        {
          fieldId: "c_ke_p",
          pct: 20,
          pro: "Führt unmittelbar darauf zu Lob durch die Chefin.",
          con: "Die Reaktion der Chefin kommt erst danach; Lächeln, Nicken und Übernehmen sind Frau B.s Handlung (R-motorisch)."
        }
      ],
      traps: {
        o_bs: "Überangepasstheit als generelle Strategie gehört zu O-Bewältigungsstrategien; die konkrete Handlung im Gespräch ist R-motorisch.",
        c_ke_p: "Erst das anschliessende Lob der Chefin wäre eine externe Konsequenz; das Übernehmen selbst ist R-motorisch."
      }
    },
    {
      id: "kvt_r_mot_06",
      fieldId: "r_mot",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst nach Infarkt). Beim zügigen Treppensteigen bemerkt er plötzlich starkes Herzklopfen.",
      statement: "Mitten auf der Treppe bleibt Herr R. abrupt stehen, tastet mit zwei Fingern seinen Halspuls ab und ruft seine Ehefrau an, damit sie ihn mit dem Auto abholt.",
      hint: "Unterscheide zwischen körperlichem Symptom und aktivem Sicherheitsverhalten.",
      whyRight: "Stehenbleiben, Pulstasten und das Anrufen der Ehefrau sind willentliche motorische Handlungen bzw. Sicherheitsverhalten (R-motorisch).",
      ranking: [
        {
          fieldId: "r_phy",
          pct: 30,
          pro: "Das Thema Puls liegt nahe an körperlichen Symptomen.",
          con: "Herzklopfen wäre physiologisch – das aktive Abtasten mit zwei Fingern, Stehenbleiben und Telefonieren sind offene motorische Handlungen (R-motorisch)."
        },
        {
          fieldId: "c_ke_p",
          pct: 25,
          pro: "Das spätere Abholen durch die Ehefrau verstärkt das Verhalten extern positiv.",
          con: "Hier wird noch nicht beschrieben, dass die Ehefrau tatsächlich eintrifft, sondern Herrn R.s eigenes Handeln (R-motorisch)."
        }
      ],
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
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Nach Feierabend hat er allein in der Wohnung rasch die ersten beiden Biere getrunken.",
      statement: "Bereits zwanzig Minuten später flaut Tobias' innere Anspannung spürbar ab und macht einer warmen Gleichgültigkeit Platz.",
      hint: "Achte auf die 3 Dimensionen: Zeithorizont (kurz/lang), Ort (intern/extern) und Bewertung aus Sicht des Verstärkungslernens (+/–).",
      whyRight: "Der rasche Spannungsabbau wirkt sofort (kurzfristig), findet in Tobias statt (intern) und ist entlastend/verstärkend (positiv im Sinne der Funktionalität / C–).",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 25,
          pro: "Alkohol wird moralisch und gesundheitlich oft als «negativ» bewertet.",
          con: "In der Verhaltensanalyse gilt die subjektive Verstärkungslogik: Sofortige Entlastung von Anspannung wirkt kurzfristig positiv/funktional (+)."
        },
        {
          fieldId: "c_li_p",
          pct: 20,
          pro: "Gehört ebenfalls zu den intern positiven Konsequenzen.",
          con: "Der Effekt tritt bereits nach zwanzig Minuten ein (kurzfristig), nicht erst über Monate."
        }
      ],
      traps: {
        c_ki_n: "Obwohl Alkohol langfristig schadet, ist der unmittelbare Spannungsabbau für das Gehirn kurzfristig positiv/funktional (negative Verstärkung).",
        c_li_p: "Der Effekt tritt bereits nach zwanzig Minuten ein (kurzfristig), nicht über Monate."
      }
    },
    {
      id: "kvt_c_ki_p_02",
      fieldId: "c_ki_p",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Er ist nochmals in die Küche zurückgekehrt und hat ein Foto des ausgeschalteten Herdes gemacht.",
      statement: "Unmittelbar beim Blick auf das Display fällt die drückende innere Unruhe schlagartig von ihm ab.",
      hint: "Welche unmittelbare Funktion erfüllt das Kontrollritual im Inneren?",
      whyRight: "Die schlagartige Entlastung von der Unruhe tritt sofort (kurzfristig), im eigenen Erleben (intern) und angenehm/verstärkend (positiv) auf.",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 20,
          pro: "Gehört ebenfalls zu den kurzfristig verstärkenden Folgen.",
          con: "Es reagiert keine andere Person; die Entlastung findet rein in Herrn M.s eigenem Erleben (intern) statt."
        },
        {
          fieldId: "c_ki_n",
          pct: 15,
          pro: "Spielt sich ebenfalls unmittelbar im Inneren ab.",
          con: "Der Wegfall eines unangenehmen Gefühls (Unruhe) ist funktional positiv/verstärkend (C–), nicht negativ."
        }
      ],
      traps: {
        c_ke_p: "Es reagiert keine andere Person; die Erleichterung findet rein innerlich (intern) statt.",
        c_ki_n: "Der Wegfall eines unangenehmen Gefühls (Unruhe) ist lernpsychologisch eine positive/funktionale Konsequenz (negative Verstärkung)."
      }
    },
    {
      id: "kvt_c_ki_p_03",
      fieldId: "c_ki_p",
      difficulty: "direkt",
      context: "Alina (27 J., Impulsives Online-Shopping). Aus abendlicher Unruhe heraus schliesst sie eine spontane Bestellung ab.",
      statement: "Im Moment des Klicks auf «Jetzt kaufen» erlebt Alina einen kurzen Glückskick und das angenehme Gefühl, sich etwas Besonderes gegönnt zu haben.",
      hint: "Wann tritt dieses Gefühl auf, wo entsteht es, und wirkt es belohnend?",
      whyRight: "Der sofortige Glückskick entsteht unmittelbar nach dem Verhalten (kurzfristig), im eigenen Erleben (intern) und ist subjektiv angenehm (positiv).",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 20,
          pro: "Das bestellte Produkt stammt äusserlich aus dem Online-Shop.",
          con: "Beschrieben wird der unmittelbare innere Glückskick beim Klick – eine interne Folge."
        },
        {
          fieldId: "c_li_p",
          pct: 15,
          pro: "Zählt ebenfalls zu den intern positiven Folgen.",
          con: "Der Glückskick hält nur kurz im Moment des Kaufs an (kurzfristig)."
        }
      ],
      traps: {
        c_ke_p: "Der Glückskick ist ein innerer Zustand (intern), keine Rückmeldung aus dem sozialen Umfeld.",
        c_li_p: "Es handelt sich um einen sehr kurzen, unmittelbaren Effekt (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ki_p_04",
      fieldId: "c_ki_p",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Ihre Mutter hat sie soeben telefonisch in der Schule krankgemeldet.",
      statement: "Kaum ist das Telefonat beendet, verschwinden Leas Bauchkrämpfe fast vollständig, und sie fühlt sich wieder sicher und geschützt.",
      hint: "Führt das Verschwinden von Schmerz zu einer positiven oder negativen Konsequenz in der C-Matrix?",
      whyRight: "Das sofortige Abklingen der Bauchschmerzen und das Sicherheitsgefühl sind kurzfristig intern positiv – dieser Wegfall von Aversion (C–) hält die Schulvermeidung aufrecht.",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 40,
          pro: "Das Abmelden durch die Mutter ist ein hilfreiches Verhalten von aussen.",
          con: "Die Aussage selbst beschreibt jedoch Leas inneres Sicherheitsgefühl und das Verschwinden der Bauchschmerzen (intern)."
        },
        {
          fieldId: "r_phy",
          pct: 15,
          pro: "Bauchkrämpfe sind körperliche Symptome.",
          con: "Hier geht es um das Abklingen der Beschwerden ALS Folge nach dem Vermeidungsverhalten (C), nicht um die Angstreaktion R."
        }
      ],
      traps: {
        c_ke_p: "Das Abmelden durch die Mutter löst es aus, aber beschrieben sind hier Leas inneres Sicherheitsgefühl und das Abklingen der Schmerzen (intern).",
        r_phy: "Es geht um die Folge NACH dem Vermeidungsverhalten (Abklingen der Symptome), nicht um die ursprüngliche Angstreaktion."
      }
    },
    {
      id: "kvt_c_ki_p_05",
      fieldId: "c_ki_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Im Küchenstreit hat er seine Partnerin eben angeschrien und die Tür zugeschlagen.",
      statement: "Direkt danach spürt Marco für einige Minuten ein starkes Gefühl von Handlungsfähigkeit und Luft-gemacht-Haben.",
      hint: "Auch wenn Wutausbrüche sozial problematisch sind: Was ist ihre unmittelbare innere Funktionalität?",
      whyRight: "Das kurzzeitige Erleben von Druckablass und Handlungsfähigkeit erklärt die unmittelbare innere Funktionalität (C kurz intern +).",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 25,
          pro: "Nach Wutausbrüchen folgen häufig Scham und Reue.",
          con: "Hier wird ausdrücklich der kurzzeitige innere Druckablass beschrieben – funktional wirkt dieser positiv/verstärkend (+)."
        },
        {
          fieldId: "o_bed",
          pct: 25,
          pro: "Handlungsfähigkeit berührt das Bedürfnis nach Kontrolle.",
          con: "Beschrieben wird die konkrete Minuten-Folge nach einem einzelnen Ausbruch (C kurz intern +), nicht das überdauernde Schema-Bedürfnis (O)."
        }
      ],
      traps: {
        c_ki_n: "Reue und Scham folgen oft später; das hier beschriebene Gefühl von Druckablass und Kontrolle ist kurzfristig intern positiv.",
        c_ke_p: "Es wird keine Reaktion der Partnerin beschrieben, sondern Marcos eigenes inneres Erleben."
      }
    },
    {
      id: "kvt_c_ki_p_06",
      fieldId: "c_ki_p",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Nach minutenlangem Starren schliesst er das Prüfungsdokument und startet Videos.",
      statement: "Sofort rückt die Angst vor dem Durchfallen in den Hintergrund, und Jonas fühlt sich momentweise erstaunlich unbeschwert.",
      hint: "Warum ist Prokrastination kurzfristig so wirksam?",
      whyRight: "Das sofortige Ausblenden der Versagensangst und die momentane Unbeschwertheit wirken als kurzfristige interne positive Konsequenz (negative Verstärkung).",
      ranking: [
        {
          fieldId: "c_li_p",
          pct: 25,
          pro: "Prokrastination kann auch langfristig den Selbstwert vor direkter Prüfung schützen.",
          con: "«Sofort» und «momentweise» markieren hier eindeutig den kurzfristigen Zeithorizont."
        },
        {
          fieldId: "r_emo",
          pct: 15,
          pro: "Unbeschwertheit ist ein Gefühlszustand.",
          con: "Sie tritt erst NACH dem Wegklicken als entlastende Folge ein (C), nicht als Problemreaktion R."
        }
      ],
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
      context: "Alina (27 J., Impulsives Online-Shopping). Der kurze Glückskick nach dem Absenden der Bestellung ist rasch verflogen.",
      statement: "Nur eine Viertelstunde nach der Bestellbestätigung überkommen Alina heftige Schuldgefühle und Ärger über ihre eigene Disziplinlosigkeit.",
      hint: "Achte auf Zeitabstand (15 Minuten), Ort (in Alina) und Qualität (Schuld/Ärger).",
      whyRight: "Heftige Schuldgefühle und Selbstärger kurz nach dem Kauf sind eine kurzfristige, interne und unangenehme Folge (C kurz intern –).",
      ranking: [
        {
          fieldId: "c_li_n",
          pct: 25,
          pro: "Auch langfristig entstehen Belastungen durch das Shopping.",
          con: "Fünfzehn Minuten nach dem Kauf ist eindeutig die kurzfristige Ebene."
        },
        {
          fieldId: "r_emo",
          pct: 20,
          pro: "Schuld und Ärger sind Gefühlsqualitäten.",
          con: "Sie entstehen erst NACH der Bestellung als unangenehme Konsequenz (C), nicht während der Auslösesituation (R)."
        }
      ],
      traps: {
        c_li_n: "Fünfzehn Minuten nach dem Kauf ist klar kurzfristig; Überschuldung über Monate wäre langfristig.",
        r_emo: "Die Schuldgefühle entstehen erst NACH dem Kauf als Konsequenz (C), nicht als auslösende Reaktion."
      }
    },
    {
      id: "kvt_c_ki_n_02",
      fieldId: "c_ki_n",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche). Nach dem lautstarken Streit hat er die Wohnung verlassen und sich ins Auto gesetzt.",
      statement: "Kaum sitzt Marco am Steuer, schämt er sich zutiefst für seinen Kontrollverlust und ist innerlich von sich selbst angewidert.",
      hint: "Folgt diese Scham unmittelbar auf das Verhalten und spielt sie sich im Inneren ab?",
      whyRight: "Unmittelbare Scham und Selbstekel direkt nach dem Ausbruch sind eine kurzfristige interne negative Konsequenz (C kurz intern –).",
      ranking: [
        {
          fieldId: "c_ke_n",
          pct: 15,
          pro: "Gehört ebenfalls zu den unmittelbaren negativen Folgen.",
          con: "Es wird keine Reaktion seiner Partnerin geschildert, sondern Marcos eigenes inneres Erleben (intern)."
        },
        {
          fieldId: "c_li_n",
          pct: 20,
          pro: "Selbstabwertung kann sich über die Jahre auch verfestigen.",
          con: "«Kaum sitzt Marco am Steuer» verortet die Scham unmittelbar nach der Einzelepisode (kurzfristig)."
        }
      ],
      traps: {
        c_ke_n: "Es wird keine Reaktion der Partnerin beschrieben, sondern Marcos eigenes inneres Erleben.",
        c_ki_p: "Scham und Ekel über sich selbst sind klar aversiv/negativ, nicht entlastend."
      }
    },
    {
      id: "kvt_c_ki_n_03",
      fieldId: "c_ki_n",
      difficulty: "direkt",
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Am Vorabend hat er wieder allein vor dem Fernseher getrunken.",
      statement: "Am nächsten Morgen wacht Tobias mit dröhnenden Kopfschmerzen, Übelkeit und einem dumpfen Gefühl von Selbstenttäuschung auf.",
      hint: "Ordne den Kater am nächsten Morgen nach Zeithorizont, Ort und Valenz ein.",
      whyRight: "Körperlicher Kater und Selbstenttäuschung am nächsten Morgen sind direkte/kurzfristige interne negative Folgen der Konsumepisode (C kurz intern –).",
      ranking: [
        {
          fieldId: "c_li_n",
          pct: 35,
          pro: "Wiederholtes Kater-Erleben kann auf den ersten Blick nach einem Folgeschaden klingen.",
          con: "Der Kater am Folgemorgen ist noch die unmittelbare Nachwirkung einer einzelnen Episode (kurzfristig); Toleranzentwicklung oder Organschäden wären langfristig."
        },
        {
          fieldId: "r_phy",
          pct: 15,
          pro: "Kopfschmerzen und Übelkeit sind körperliche Symptome.",
          con: "Sie treten erst als Folge NACH dem Trinken auf (C), nicht als Reaktion in der Auslösesituation (R)."
        }
      ],
      traps: {
        c_li_n: "Ein Kater am Folgemorgen ist noch eine direkte, kurzfristige Folge einer einzelnen Episode; Leberschäden oder Abhängigkeit wären langfristig.",
        r_phy: "Kopfschmerzen und Übelkeit treten erst als Folge NACH dem Trinken auf (C), nicht als auslösende Reaktion (R)."
      }
    },
    {
      id: "kvt_c_ki_n_04",
      fieldId: "c_ki_n",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). In der Teamsitzung hat sie eben wieder geschwiegen und sich weggeduckt.",
      statement: "Noch auf dem Rückweg an ihren Arbeitsplatz grübelt Nadia beschämt darüber nach, wie «klein und unsichtbar» sie sich gerade wieder gemacht hat.",
      hint: "Unterscheide Grübeln VOR der Situation (S) von beschämtem Nachgrübeln DIREKT NACH der Vermeidung (C).",
      whyRight: "Das sofortige selbstabwertende Nachgrübeln direkt im Anschluss an ihr Schweigen ist eine kurzfristige interne negative Konsequenz (C kurz intern –).",
      ranking: [
        {
          fieldId: "s_int",
          pct: 35,
          pro: "Grübeln erscheint im Prüfungsbeispiel oft unter S-internal.",
          con: "Entscheidend ist der Zeitpunkt: Dieses Nachgrübeln folgt direkt AUF ihr Vermeidungsverhalten in der Sitzung (C kurz intern –), nicht davor."
        },
        {
          fieldId: "r_kog",
          pct: 25,
          pro: "Enthält selbstabwertende Gedanken.",
          con: "Sie treten erst auf dem Rückweg nach beendeter Situation als aversive Folge auf (C)."
        }
      ],
      traps: {
        s_int: "Dieses Grübeln folgt direkt auf ihr Verhalten in der Sitzung und ist daher eine Konsequenz (C), kein Auslöser (S).",
        c_li_n: "Es geschieht unmittelbar auf dem Rückweg von genau dieser Sitzung (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ki_n_05",
      fieldId: "c_ki_n",
      difficulty: "ableiten",
      context: "Céline (25 J., Krankheitsängste). Um sich zu beruhigen, hat sie eine Stunde lang nach seltenen Herzerkrankungen gegoogelt.",
      statement: "Durch die immer bedrohlicheren Fallberichte im Netz ist ihre innere Panik am Ende der Recherche sogar noch höher als zuvor.",
      hint: "Was passiert, wenn ein Beruhigungsversuch noch in derselben Stunde nach hinten losgeht?",
      whyRight: "Die unmittelbar aus dem Googeln resultierende Zuspitzung der eigenen Panik ist eine kurzfristige interne negative Konsequenz (C kurz intern –).",
      ranking: [
        {
          fieldId: "r_emo",
          pct: 40,
          pro: "Innere Panik ist ein starker emotionaler Zustand.",
          con: "Der Text beschreibt ausdrücklich das Ergebnis NACH dem einstündigen Googeln («am Ende der Recherche noch höher») = Konsequenz C."
        },
        {
          fieldId: "c_ki_p",
          pct: 20,
          pro: "Recherchieren soll eigentlich kurzfristig beruhigen.",
          con: "Hier schlägt der Versuch ins Gegenteil um und verschlechtert ihr inneres Befinden sofort (negativ)."
        }
      ],
      traps: {
        c_ki_p: "Anders als erhofft tritt hier keine Entlastung ein, sondern eine sofortige Verschlechterung im eigenen Erleben (negativ).",
        r_emo: "Der Text beschreibt ausdrücklich das Ergebnis NACH einer Stunde Googeln («am Ende noch höher»)."
      }
    },
    {
      id: "kvt_c_ki_n_06",
      fieldId: "c_ki_n",
      difficulty: "ableiten",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Nach zehn Minuten am Schreibtisch hat sie endlich aufgehört zu zupfen.",
      statement: "Beim Blick auf die ausgerissenen Haare spürt Mira sofort ein schmerzendes Brennen an der Kopfhaut und fühlt sich völlig machtlos.",
      hint: "Welche beiden Konsequenzen treffen hier sofort nach dem Verhalten zusammen?",
      whyRight: "Das sofortige körperliche Brennen und das Gefühl von Machtlosigkeit sind unmittelbare interne negative Konsequenzen (C kurz intern –).",
      ranking: [
        {
          fieldId: "c_li_n",
          pct: 25,
          pro: "Körperliche Schäden am Haar zählen über Monate zu den langfristigen Folgen.",
          con: "Hier werden das akute Brennen und das sofortige Erschrecken direkt nach einer Episode geschildert (kurzfristig)."
        },
        {
          fieldId: "r_phy",
          pct: 20,
          pro: "Brennen an der Kopfhaut ist eine körperliche Wahrnehmung.",
          con: "Es tritt erst NACH dem Zupfen als dessen unangenehme Folge auf (C), nicht als begleitende Problemreaktion (R)."
        }
      ],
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
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Sie hat soeben trotz voller Agenda zwei Zusatzdossiers übernommen.",
      statement: "Ihre Vorgesetzte bedankt sich sofort überschwänglich und lobt sie direkt vor dem Team als «unverzichtbare Stütze».",
      hint: "Von wem kommt diese Reaktion, wann kommt sie, und verstärkt sie das Verhalten?",
      whyRight: "Das sofortige Lob der Vorgesetzten stammt aus dem Umfeld (extern), folgt unmittelbar (kurzfristig) und wirkt sozial belohnend (positiv).",
      ranking: [
        {
          fieldId: "c_le_p",
          pct: 25,
          pro: "Anerkennung kann sich über Jahre auch verfestigen.",
          con: "Es handelt sich um das unmittelbare Dankeschön direkt im Gespräch (kurzfristig)."
        },
        {
          fieldId: "c_ki_p",
          pct: 20,
          pro: "Das Lob löst in Frau B. auch ein gutes Gefühl aus.",
          con: "Beschrieben wird explizit die sichtbare soziale Reaktion der Vorgesetzten (extern)."
        }
      ],
      traps: {
        c_ki_p: "Das Lob kommt von aussen (Vorgesetzte), nicht aus dem eigenen inneren Erleben.",
        c_le_p: "Es handelt sich um die unmittelbare Reaktion direkt im Gespräch (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_p_02",
      fieldId: "c_ke_p",
      difficulty: "direkt",
      context: "Lea (16 J., Schulvermeidung). Am Montagmorgen klagt sie unter Tränen über starke Bauchschmerzen und weigert sich aufzustehen.",
      statement: "Ihre Mutter lässt sofort die Arbeit liegen, kocht ihr Tee und bleibt tröstend bei ihr am Bett sitzen.",
      hint: "Welche unmittelbare soziale Verstärkung erhält das Problemverhalten?",
      whyRight: "Sofortige Fürsorge, Tee und ungeteilte Zuwendung der Mutter sind eine kurzfristige externe positive Konsequenz (C kurz extern +).",
      ranking: [
        {
          fieldId: "c_le_p",
          pct: 30,
          pro: "Dauerhaft vermehrte Zeit mit der Mutter wäre langfristig extern positiv.",
          con: "Tee kochen und am Bett bleiben passiert unmittelbar an genau diesem Morgen (kurzfristig)."
        },
        {
          fieldId: "uf_fam",
          pct: 25,
          pro: "Zeigt ein fürsorglich-schützendes Verhalten der Mutter.",
          con: "Hier wird keine allgemeine biografische Erziehungsgeschichte erhoben (K6), sondern die direkte situative Folge auf das Problemverhalten (C)."
        }
      ],
      traps: {
        uf_fam: "Hier geht es um die konkrete unmittelbare Folgereaktion auf ein akutes Verhalten (C), nicht um die allgemeine biografische Erziehung.",
        c_le_p: "Das Kochen von Tee und Sitzenbleiben passiert unmittelbar am selben Morgen (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_p_03",
      fieldId: "c_ke_p",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming). Mitten in der Nacht schaltet er trotz morgiger Berufsschule den PC ein und tritt dem Raid bei.",
      statement: "Sofort jubeln seine Online-Mitspieler im Voice-Chat und feiern ihn lautstark als «Retter der Runde».",
      hint: "Achte auf Quelle (Mitspieler), Zeitpunkt (sofort) und Wirkung (Anerkennung).",
      whyRight: "Sofortiger Jubel und soziale Anerkennung durch die Gilde sind eine kurzfristige externe positive Konsequenz (C kurz extern +).",
      ranking: [
        {
          fieldId: "c_le_p",
          pct: 25,
          pro: "Langfristige Zugehörigkeit zur Gilde gehört ebenfalls zu den extern positiven Folgen.",
          con: "Der Jubel im Voice-Chat erfolgt unmittelbar in dieser Spielrunde (kurzfristig)."
        },
        {
          fieldId: "s_ext",
          pct: 20,
          pro: "Die Einladung der Gilde vorher war S-external.",
          con: "Das Feiern folgt erst NACH Davids Beitritt als Belohnung (C kurz extern +)."
        }
      ],
      traps: {
        s_ext: "Die Einladung vorher war S-external; das Feiern nach seinem Beitritt ist die nachfolgende Konsequenz (C kurz extern +).",
        c_ki_p: "Der Jubel kommt als sichtbare Reaktion von aussen (extern)."
      }
    },
    {
      id: "kvt_c_ke_p_04",
      fieldId: "c_ke_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Auf die Frage nach der Steuererklärung hat er seine Partnerin eben laut angebrüllt.",
      statement: "Erschrocken über seine Lautstärke bricht seine Partnerin das Gespräch sofort ab und zieht sich still ins Wohnzimmer zurück.",
      hint: "Warum ist das Verstummen der Partnerin für das Verhalten lernpsychologisch «positiv»?",
      whyRight: "Aus Sicht der Verstärkungslogik beendet der Wutausbruch die unliebsame Forderung sofort – eine klassische kurzfristige externe positive Konsequenz (Wegfall von äusserem Druck / C–).",
      ranking: [
        {
          fieldId: "c_ke_n",
          pct: 55,
          pro: "Dass die Partnerin erschrickt und sich zurückzieht, ist beziehungsmässig klar belastend und unangenehm.",
          con: "In der funktionalen Verhaltensanalyse zählt jedoch die unmittelbare Verstärkungswirkung: Das Brüllen beseitigt sofort die unliebsame Forderung (funktional verstärkend = C kurz extern +)."
        },
        {
          fieldId: "c_le_n",
          pct: 25,
          pro: "Auf Dauer führt dies zu Entfremdung in der Ehe.",
          con: "Hier wird die sofortige Reaktion in dieser einen Szene beschrieben (kurzfristig)."
        }
      ],
      traps: {
        c_ke_n: "Obwohl die Beziehung darunter leidet, erreicht das Brüllen unmittelbar, dass die unliebsame Forderung verstummt – funktional wirkt dies kurzfristig verstärkend (+).",
        c_le_n: "Eine langfristige Entfremdung wäre C lang extern –; der sofortige Gesprächsabbruch wirkt unmittelbar als Entlastung von aussen."
      }
    },
    {
      id: "kvt_c_ke_p_05",
      fieldId: "c_ke_p",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Nach Herzklopfen auf der Treppe hat er besorgt seine Ehefrau angerufen.",
      statement: "Seine Ehefrau lässt sofort alles stehen, holt ihn mit dem Auto ab und übernimmt für den Rest des Tages alle Einkäufe und Erledigungen.",
      hint: "Was geschieht unmittelbar im äusseren Umfeld als Folge des Sicherheitsverhaltens?",
      whyRight: "Die sofortige Entlastung von Alltagsaufgaben und fürsorgliche Präsenz der Ehefrau wirken als kurzfristige externe positive Konsequenz (C kurz extern +).",
      ranking: [
        {
          fieldId: "res_s",
          pct: 45,
          pro: "Eine engagierte, hilfsbereite Ehefrau ist grundsätzlich eine wichtige soziale Ressource.",
          con: "In dieser Situation verstärkt das sofortige Abnehmen aller Pflichten jedoch direkt das problematische Schonverhalten (C kurz extern +)."
        },
        {
          fieldId: "c_le_p",
          pct: 30,
          pro: "Langfristige familiäre Schonung gehört ebenfalls zu extern +.",
          con: "Die Aussage beschreibt den unmittelbaren Ablauf an diesem einzelnen Nachmittag (kurzfristig)."
        }
      ],
      traps: {
        res_s: "Eine unterstützende Partnerin kann zwar eine Ressource sein, hier wird jedoch konkret die problematisch verstärkende Folge auf das Schonverhalten beschrieben (C kurz extern +).",
        c_ki_p: "Abholen und Einkäufe-Übernehmen sind Handlungen einer anderen Person (extern)."
      }
    },
    {
      id: "kvt_c_ke_p_06",
      fieldId: "c_ke_p",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). In der Teamsitzung hat sie rasch nur «Da stimme ich zu» geantwortet und den Blick gesenkt.",
      statement: "Der Abteilungsleiter wendet sich sofort dem nächsten Kollegen zu und stellt Nadia für den Rest der Sitzung keine Rückfragen mehr.",
      hint: "Warum wirkt das Wegwenden des Chefs wie eine unmittelbare Verstärkung von aussen?",
      whyRight: "Dass der Vorgesetzte sofort von ihr ablässt und sie in Ruhe lässt, ist eine unmittelbare äussere Entlastung (negative Verstärkung aus dem Umfeld = C kurz extern +).",
      ranking: [
        {
          fieldId: "c_ki_p",
          pct: 30,
          pro: "Das Wegwenden löst in Nadia sofort innere Erleichterung aus.",
          con: "Beschrieben wird ausdrücklich das beobachtbare Verhalten des Abteilungsleiters (extern), nicht Nadias inneres Aufatmen."
        },
        {
          fieldId: "s_ext",
          pct: 15,
          pro: "Bezieht sich ebenfalls auf das Verhalten des Chefs in der Sitzung.",
          con: "Das Ansprechen vorher war S-external; das sofortige Weitergehen NACH ihrer knappen Antwort ist eine Konsequenz (C)."
        }
      ],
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
      context: "Fabian (36 J., Eifersuchtskontrolle). Er hat das entsperrte Smartphone seiner Partnerin heimlich durchsucht, als sie aus dem Bad kommt.",
      statement: "Sie reagiert sofort empört und wirft ihm wütend vor, dass er ihr überhaupt nicht vertraue.",
      hint: "Wer reagiert hier, wann, und ist die Rückmeldung angenehm oder unangenehm?",
      whyRight: "Die sofortige Empörung und der Vertrauensvorwurf der Partnerin sind eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 25,
          pro: "Dauerhafte Trennungsgedanken wären langfristig extern negativ.",
          con: "Es handelt sich um die unmittelbare Reaktion im Moment des Erwischtwerdens (kurzfristig)."
        },
        {
          fieldId: "s_ext",
          pct: 15,
          pro: "Beide erfassen sichtbares Verhalten einer Bezugsperson.",
          con: "Die Empörung folgt zeitlich NACH dem Kontrollverhalten als Reaktion darauf (C), nicht vorher."
        }
      ],
      traps: {
        s_ext: "Die Empörung erfolgt NACH dem Kontrollverhalten als Reaktion darauf (C), nicht vorher.",
        c_le_n: "Es handelt sich um die unmittelbare Reaktion direkt im Moment des Erwischtwerdens (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_n_02",
      fieldId: "c_ke_n",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Wegen dreimaliger Rückkehr zur Herdplatte verpasst er seinen Bus zur Arbeit.",
      statement: "Er kommt zwanzig Minuten zu spät zum Kundenmeeting und fängt sich sofort einen genervten Seitenblick seines Chefs ein.",
      hint: "Beachte Zeithorizont (direkt beim Termin) und Quelle (Chef).",
      whyRight: "Die unmittelbare Verspätung mit genervter Reaktion des Vorgesetzten ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 25,
          pro: "Wiederholte Verspätungen können langfristig zu einer Abmahnung führen.",
          con: "Hier geht es um den unmittelbaren genervten Blick beim einzelnen Meeting (kurzfristig)."
        },
        {
          fieldId: "c_ki_n",
          pct: 15,
          pro: "Die Situation ist Herrn M. auch innerlich peinlich.",
          con: "Der genervte Seitenblick des Chefs ist eine äussere soziale Rückmeldung (extern)."
        }
      ],
      traps: {
        c_ki_n: "Ein genervter Seitenblick des Chefs ist eine äussere soziale Rückmeldung (extern), kein inneres Gefühl.",
        c_le_n: "Eine Abmahnung nach Monaten wäre langfristig; die unmittelbare Reaktion beim einzelnen Meeting ist kurzfristig."
      }
    },
    {
      id: "kvt_c_ke_n_03",
      fieldId: "c_ke_n",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Statt seinen Teil für das Gruppenreferat zu schreiben, hat er erneut Videos geschaut.",
      statement: "Da sein Abschnitt am Abend nicht vorliegt, schreiben ihm die anderen Studierenden sofort verärgerte Nachrichten im Gruppenchat.",
      hint: "Welche Dimensionen treffen auf verärgerte Nachrichten noch am selben Abend zu?",
      whyRight: "Die sofortige Verärgerung der Gruppenmitglieder im Chat ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 25,
          pro: "Auf Dauer könnte niemand mehr mit ihm zusammenarbeiten wollen.",
          con: "Beschrieben wird die direkte Rückmeldung noch am selben Abend (kurzfristig)."
        },
        {
          fieldId: "c_ki_n",
          pct: 15,
          pro: "Gehört ebenfalls zu den kurzfristigen negativen Folgen.",
          con: "Die Nachrichten kommen von den Mitstudierenden (extern), nicht aus Jonas' Innerem."
        }
      ],
      traps: {
        c_ki_n: "Die Nachrichten kommen von aussen (extern), nicht aus Jonas' innerem Erleben.",
        c_le_n: "Es handelt sich um die direkte Rückmeldung am selben Abend (kurzfristig)."
      }
    },
    {
      id: "kvt_c_ke_n_04",
      fieldId: "c_ke_n",
      difficulty: "ableiten",
      context: "Céline (25 J., Krankheitsängste). Am Abend bittet sie ihren Mitbewohner bereits zum dritten Mal um eine Einschätzung zu ihrem Puls.",
      statement: "Ihr Mitbewohner winkt spürbar gereizt ab und sagt, er wolle das Thema heute nicht mehr hören.",
      hint: "Warum ist diese Abfuhr ein wichtiger Baustein in der C-Matrix?",
      whyRight: "Das gereizte Abblocken des Mitbewohners direkt auf das Rückversicherungsfragen hin ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 25,
          pro: "Normalerweise sucht Rückversicherung nach beruhigender Zuwendung (extern +).",
          con: "Hier kippt die Reaktion des Mitbewohners ins Gereizte und Abweisende (extern –)."
        },
        {
          fieldId: "c_le_n",
          pct: 25,
          pro: "Langfristig droht eine dauerhafte Belastung der WG-Beziehung.",
          con: "Es wird das akute Abwinken an diesem einen Abend geschildert (kurzfristig)."
        }
      ],
      traps: {
        c_ke_p: "Manchmal beruhigt das Umfeld (extern +); hier jedoch weist der Mitbewohner sie gereizt ab (extern –).",
        uf_soz: "Es ist eine direkte situative Folge auf das Rückversicherungsverhalten, kein biografischer Hintergrundfaktor."
      }
    },
    {
      id: "kvt_c_ke_n_05",
      fieldId: "c_ke_n",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming). Nach einem nächtlichen Raid verschläft er am nächsten Morgen erneut die Berufsschule.",
      statement: "Am Frühstückstisch bricht sofort ein heftiger Streit mit seinem Vater über die verpasste Schule aus.",
      hint: "Wann tritt dieser Streit auf und von wem geht er aus?",
      whyRight: "Der sofortige morgendliche Streit mit dem Vater als direkte Folge der durchgespielten Nacht ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 35,
          pro: "Wiederholte Konflikte gefährden längerfristig das Familienklima und die Lehre.",
          con: "Beschrieben wird die unmittelbare Konfrontation am nächsten Morgen nach einer Spielnacht (kurzfristig)."
        },
        {
          fieldId: "af_akut",
          pct: 25,
          pro: "Ein heftiger Familienkonflikt kann in anderen Fällen eine akute Krise auslösen.",
          con: "Hier ist der Streit die unmittelbare wiederkehrende Folge (C) nach dem nächtlichen Spielen, nicht der einmalige Störungsauslöser (K8)."
        }
      ],
      traps: {
        af_akut: "Ein wiederkehrender morgendlicher Streit nach einer Gaming-Nacht ist eine situative Konsequenz (C), nicht der übergeordnete Störungsauslöser (K8).",
        c_le_n: "Es geht um die unmittelbare Konfrontation am nächsten Morgen (kurzfristig), nicht um den drohenden Lehrabbruch."
      }
    },
    {
      id: "kvt_c_ke_n_06",
      fieldId: "c_ke_n",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant). Mitten während der Vorspeise verlässt sie fluchtartig das Lokal.",
      statement: "Ihre Freundinnen reagieren irritiert und schreiben ihr noch am selben Abend verwirrt, ob sie etwas Falsches gesagt hätten.",
      hint: "Handelt es sich um eine kurz- oder langfristige, interne oder externe Folge?",
      whyRight: "Die sofortige Irritation und Verwirrung der Freundinnen beim fluchtartigen Verlassen ist eine kurzfristige externe negative Konsequenz (C kurz extern –).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 30,
          pro: "Aus wiederholten Absagen entsteht längerfristig soziale Distanz.",
          con: "Hier wird ausdrücklich die unmittelbare Reaktion noch am selben Abend beschrieben (kurzfristig)."
        },
        {
          fieldId: "c_ki_n",
          pct: 15,
          pro: "Noemi empfindet vermutlich auch Scham über die Situation.",
          con: "Dargestellt wird jedoch die irritierte Rückmeldung der Freundinnen (extern)."
        }
      ],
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
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Über mehrere Semester hinweg verschiebt er schwierige Prüfungen immer wieder kurz vor dem Termin.",
      statement: "So hält er über Semester hinweg die schützende innere Überzeugung aufrecht, er hätte es «mit genügend Vorbereitung locker geschafft».",
      hint: "Warum kann ein problematisches Verhalten über lange Zeit einen inneren «Gewinn» (Selbstwertschutz) bringen?",
      whyRight: "Der anhaltende innere Selbstwertschutz durch Self-Handicapping über Semester hinweg ist eine klassische langfristige interne positive Konsequenz (C lang intern +).",
      ranking: [
        {
          fieldId: "c_ki_p",
          pct: 40,
          pro: "Auch direkt beim Verschieben entsteht kurzfristige Erleichterung.",
          con: "«Über Semester hinweg» beschreibt klar den stabilisierten Langzeiteffekt auf das Selbstkonzept (langfristig)."
        },
        {
          fieldId: "o_ga",
          pct: 35,
          pro: "Der zitierte Satz klingt zunächst nach einer Überzeugung über die eigene Leistungsfähigkeit.",
          con: "Es handelt sich nicht um eine dysfunktionale Kernannahme, sondern um den schützenden inneren Effekt, der durch das Aufschieben aufrechterhalten wird (C lang intern +)."
        }
      ],
      traps: {
        c_ki_p: "«Über Semester hinweg» zeigt den langfristigen Effekt auf das Selbstkonzept, nicht bloss eine momentane Erleichterung.",
        o_ga: "Es beschreibt die funktionale Folge des Aufschiebens über die Zeit, keine Grundannahme."
      }
    },
    {
      id: "kvt_c_li_p_02",
      fieldId: "c_li_p",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming). Seit drei Jahren verbringt er fast seine gesamte Freizeit in einer virtuellen Spielwelt.",
      statement: "Über die Jahre hat er sich dort ein stabiles inneres Gefühl von Kompetenz bewahrt, ohne sich den unsicheren Entwicklungsaufgaben des Erwachsenwerdens stellen zu müssen.",
      hint: "Denke an Folie 11 des Prüfungsbeispiels: Wohin gehört die langfristige Vermeidung von Entwicklungsaufgaben?",
      whyRight: "Wie im Prüfungsbeispiel gehören anhaltendes inneres Kompetenzerleben in einer Nische und die langfristige Vermeidung anspruchsvoller Entwicklungsaufgaben zu C langfristig intern positiv.",
      ranking: [
        {
          fieldId: "c_le_p",
          pct: 40,
          pro: "Die Spielwelt bietet zugleich äusseren Status innerhalb der Online-Gruppe.",
          con: "Im Satz stehen Davids inneres Kompetenzgefühl und das Vermeiden von Überforderung im Mittelpunkt (intern)."
        },
        {
          fieldId: "c_li_n",
          pct: 35,
          pro: "Objektiv bremst die Vermeidung von Entwicklungsaufgaben seine Reifung.",
          con: "Funktional wirkt das dauerhafte Verschontbleiben von Unsicherheit als langfristiger interner Gewinn (+)."
        }
      ],
      traps: {
        c_le_p: "Hier steht Davids inneres Kompetenz- und Entlastungserleben im Fokus (intern), nicht konkrete Reaktionen Dritter.",
        c_li_n: "Objektiv schadet die Entwicklungsverzögerung zwar, psychologisch wirkt die dauerhafte Vermeidung von Überforderung jedoch als langfristiger interner Gewinn (+)."
      }
    },
    {
      id: "kvt_c_li_p_03",
      fieldId: "c_li_p",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Seit vielen Jahren übernimmt sie jede Zusatzaufgabe und stellt eigene Grenzen zurück.",
      statement: "Dadurch bewahrt sie sich dauerhaft das innere Selbstbild, ein besonders wertvoller und moralisch tadelloser Mensch zu sein.",
      hint: "Welcher langfristige innere Gewinn stabilisiert ihre Überlastung?",
      whyRight: "Die jahrelange Aufrechterhaltung eines positiven inneren Selbstbildes als Folge ihrer Überanpassung ist eine langfristige interne positive Konsequenz (C lang intern +).",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 45,
          pro: "Das Selbstbild hängt eng mit ihrer Grundregel («Nur wenn ich alles gebe, bin ich wertvoll») zusammen.",
          con: "Die Aussage benennt nicht die bedingte Grundannahme, sondern den dauerhaften inneren Gewinn als Folge ihres Verhaltens (C lang intern +)."
        },
        {
          fieldId: "c_le_p",
          pct: 25,
          pro: "Im Team erhält sie parallel häufig Lob.",
          con: "Beschrieben wird hier ausdrücklich das innere Selbstbild (intern), nicht äussere Rückmeldungen."
        }
      ],
      traps: {
        o_ga: "Die Grundannahme wäre «Nur wenn ich alles gebe, bin ich wertvoll»; der Satz beschreibt die langfristige Folge/Belohnung des Verhaltens (C lang intern +).",
        c_le_p: "Das innere Selbstbild spielt sich in Frau B. ab (intern), nicht als äussere Belohnung."
      }
    },
    {
      id: "kvt_c_li_p_04",
      fieldId: "c_li_p",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Seit vier Monaten bleibt sie fast täglich dem Unterricht fern.",
      statement: "So entgeht sie dauerhaft jeder schulischen Leistungsbewertung und muss sich ihren Befürchtungen vor Ablehnung in der Klasse nicht aussetzen.",
      hint: "Ist dauerhaftes Entgehen von Leistungs- und Bewertungsdruck eine kurz- oder langfristige interne Funktion?",
      whyRight: "Die über Monate hinweg aufrechterhaltene innere Entlastung durch Vermeidung von Bewertungs- und Ablehnungsrisiken ist ein langfristiger interner funktionaler Gewinn (C lang intern +).",
      ranking: [
        {
          fieldId: "c_ki_p",
          pct: 45,
          pro: "Das Fernbleiben lindert die Angst auch jeden einzelnen Morgen sofort.",
          con: "«Dauerhaft» über vier Monate kennzeichnet die langfristig stabilisierte Vermeidungsfunktion (C lang intern +)."
        },
        {
          fieldId: "c_li_n",
          pct: 30,
          pro: "Langfristig führt das Fernbleiben auch zu Stofflücken.",
          con: "Die Aussage fokussiert ausdrücklich den Schutz vor Bewertung und Angst (positive/verstärkende Funktion)."
        }
      ],
      traps: {
        c_li_n: "Notenabfall wäre C lang intern/extern –; das dauerhafte Verschontbleiben von Angst und Bewertung erklärt hingegen die langfristige Aufrechterhaltung (+).",
        c_ki_p: "«Monatelang» und «dauerhaft» kennzeichnen klar die langfristige Ebene."
      }
    },
    {
      id: "kvt_c_li_p_05",
      fieldId: "c_li_p",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Seit einem leichten Herzinfarkt vermeidet er konsequent jede körperliche Anstrengung.",
      statement: "Über die Monate gibt ihm dies das subjektive Gefühl, sein Herz selbst aktiv zu schützen und die Kontrolle über ein Rückfallrisiko zu behalten.",
      hint: "Welche langfristige innere Funktion stabilisiert sein Schonverhalten trotz aller Nachteile?",
      whyRight: "Das über Monate empfundene innere Kontroll- und Sicherheitsgefühl als Folge des Schonverhaltens gehört zu C langfristig intern positiv.",
      ranking: [
        {
          fieldId: "c_ki_p",
          pct: 40,
          pro: "Auch beim einzelnen Vermeiden von Treppen entsteht kurzfristige Beruhigung.",
          con: "«Über die Monate» verweist klar auf ein anhaltendes Sicherheitsgefühl (langfristig)."
        },
        {
          fieldId: "o_bed",
          pct: 45,
          pro: "Das Bedürfnis nach Kontrolle und Sicherheit klingt inhaltlich deutlich mit.",
          con: "Die Aussage beschreibt die langfristige subjektive Belohnung/Folge des Schonverhaltens in der C-Matrix, nicht das abstrakte Grundbedürfnis in O."
        }
      ],
      traps: {
        c_ki_p: "Es geht nicht um die Erleichterung in einer einzelnen Minute, sondern um ein über Monate anhaltendes subjektives Kontrollgefühl (langfristig).",
        c_le_p: "Subjektives Sicherheits- und Kontrollgefühl ist ein rein innerer Zustand (intern)."
      }
    },
    {
      id: "kvt_c_li_p_06",
      fieldId: "c_li_p",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Über Jahre hinweg bleibt sie im Hintergrund und lehnt Leitungsaufgaben konsequent ab.",
      statement: "Damit schützt sie sich dauerhaft vor der inneren Belastung, für Fehlentscheidungen persönlich geradestehen zu müssen.",
      hint: "Wohin gehört dauerhafter Schutz vor Verantwortungsdruck im eigenen Erleben?",
      whyRight: "Die über Jahre bestehende innere Entlastung von Verantwortungs- und Fehlerdruck ist eine langfristige interne positive Konsequenz (C lang intern +).",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 45,
          pro: "Das konsequente Ablehnen von Leitung gehört als Strategie in O-Bewältigungsstrategien.",
          con: "Der Zielsatz beschreibt jedoch nicht das Verhalten selbst (steht im Kontext), sondern den dauerhaften inneren Schutzgewinn danach (C lang intern +)."
        },
        {
          fieldId: "c_li_n",
          pct: 25,
          pro: "Karrieremässig bremst das Verhalten sie aus.",
          con: "Inhaltlich steht hier der anhaltende innere Schutz vor Belastung im Fokus (intern positiv)."
        }
      ],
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
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Seit über einem Jahr trinkt er fast jeden Abend mehrere Gläser Wein zur Entspannung.",
      statement: "Über das letzte Jahr hat sich eine deutliche Toleranzentwicklung eingestellt, seine körperliche Fitness ist gesunken und sein Selbstvertrauen bröckelt zusehends.",
      hint: "Achte auf den Zeitraum (über das letzte Jahr) und den Ort der Schäden (Körper & Selbstbild).",
      whyRight: "Toleranzentwicklung, nachlassende Fitness und sinkendes Selbstvertrauen als Folgen des fortgesetzten Konsums sind langfristige interne negative Konsequenzen (C lang intern –).",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 30,
          pro: "Auch am nächsten Morgen spürt Tobias körperliche Folgen wie Kater.",
          con: "Toleranzentwicklung und bröckelndes Selbstvertrauen entstehen erst über das ganze Jahr hinweg (langfristig)."
        },
        {
          fieldId: "pf_bio",
          pct: 25,
          pro: "Körperliche Fitness und Toleranz betreffen die biologische Ebene.",
          con: "Es sind keine ursprünglichen Vulnerabilitäten vor Störungsbeginn (K5), sondern direkte Folgen des anhaltenden Konsums (C)."
        }
      ],
      traps: {
        c_ki_n: "Toleranzentwicklung und anhaltender Selbstvertrauensverlust entstehen erst über lange Zeit (langfristig).",
        pf_bio: "Dies ist keine biografische Ursache vor Störungsbeginn, sondern eine Folge des fortgesetzten Konsums (C)."
      }
    },
    {
      id: "kvt_c_li_n_02",
      fieldId: "c_li_n",
      difficulty: "direkt",
      context: "Mira (23 J., Haareausreissen bei Anspannung). Seit Monaten zupft sie abends bei innerem Druck wiederholt Haare am Scheitel aus.",
      statement: "Inzwischen haben sich deutlich sichtbare kahle Stellen gebildet, und sie erlebt anhaltende Niedergeschlagenheit sowie chronische Scham über ihr Aussehen.",
      hint: "Ordne dauerhafte körperliche Folgen und anhaltende Scham in die C-Matrix ein.",
      whyRight: "Bleibende kahle Stellen (analog zu Narben im Prüfungsbeispiel) sowie anhaltende Niedergeschlagenheit und chronische Scham sind C langfristig intern negativ.",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 35,
          pro: "Scham tritt oft auch unmittelbar nach dem Zupfen auf.",
          con: "Kahle Stellen und «anhaltende/chronische» Belastung entwickeln sich erst über Monate (langfristig)."
        },
        {
          fieldId: "c_le_n",
          pct: 25,
          pro: "Sichtbare kahle Stellen könnten später auch soziale Reaktionen auslösen.",
          con: "Hier werden ausschliesslich Folgen am eigenen Körper und im eigenen Erleben genannt (intern)."
        }
      ],
      traps: {
        c_ki_n: "Kahle Stellen und chronische Scham entwickeln sich erst über Monate (langfristig).",
        c_le_n: "Es sind Folgen am eigenen Körper und im eigenen Erleben (intern), noch keine Reaktionen anderer."
      }
    },
    {
      id: "kvt_c_li_n_03",
      fieldId: "c_li_n",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Seit Jahren kontrolliert er vor dem Verlassen der Wohnung Herd, Fenster und Schlösser immer häufiger.",
      statement: "Mit den Jahren haben sich die Kontrollrituale immer weiter ausgedehnt, sodass er heute über zwei Stunden täglich dafür aufwendet und dauerhaft erschöpft ist.",
      hint: "Wohin gehört die langfristige Ausweitung eines Symptoms und anhaltende Erschöpfung?",
      whyRight: "Die zunehmende Ausprägung der Zwänge über Jahre (analog zu «Zunahme der Ausprägung» auf Folie 11) und chronische Erschöpfung gehören zu C langfristig intern negativ.",
      ranking: [
        {
          fieldId: "af_chron",
          pct: 55,
          pro: "Die schleichende Ausweitung der Zwänge beschreibt eine Chronifizierung, die auch eine Anmeldung mitauslösen kann.",
          con: "Da hier kein konkreter Anmeldeanlass oder eine akute Krisenschwelle benannt wird, sondern die direkte Folge jahrelanger negativer Verstärkung (Zeitaufwand & Erschöpfung), passt C langfristig intern negativ am präzisesten."
        },
        {
          fieldId: "c_ki_n",
          pct: 25,
          pro: "Auch nach einer einzelnen Kontrolle fühlt er sich angespannt.",
          con: "Die Ausdehnung auf zwei Stunden täglich und dauerhafte Erschöpfung sind klar langfristige Folgen."
        }
      ],
      traps: {
        af_chron: "Die Ausweitung der Zwänge und chronische Erschöpfung stehen hier als direkte langfristige Folge des Verhaltens (C lang intern –), nicht als aktueller Anmeldeauslöser (K8).",
        c_ki_n: "Die Ausweitung auf zwei Stunden täglich ist ein langfristiger Prozess."
      }
    },
    {
      id: "kvt_c_li_n_04",
      fieldId: "c_li_n",
      difficulty: "ableiten",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Nach einem leichten Infarkt schont er sich über viele Monate hinweg körperlich extrem.",
      statement: "Dadurch baut sich seine Muskel- und Ausdauerleistung stark ab, sodass sein Herz schon bei kleinster Belastung schneller schlägt und seine Angst weiter wächst.",
      hint: "Dekonditionierung und wachsende Angst über Monate – Personenfaktor (K5) oder C-Matrix?",
      whyRight: "Die körperliche Dekonditionierung und die daraus entstehende Verstärkung der Herzangst sind direkte langfristige interne negative Folgen des Schonverhaltens (C lang intern –).",
      ranking: [
        {
          fieldId: "pf_bio",
          pct: 35,
          pro: "Verminderte Herz-Kreislauf-Belastbarkeit ist ein somatisch-biologischer Zustand.",
          con: "Die Dekonditionierung war keine prädisponierende Ursache vor dem Problem (K5), sondern entsteht erst als Folge des monatelangen Schonens (C)."
        },
        {
          fieldId: "r_phy",
          pct: 30,
          pro: "Schnellerer Herzschlag kommt auch als akute physiologische Reaktion in R vor.",
          con: "Die Aussage beschreibt keinen einzelnen Angstmoment, sondern den monatelangen Abbau- und Aufschaukelungsprozess (C lang intern –)."
        }
      ],
      traps: {
        pf_bio: "Die Dekonditionierung ist nicht Ursache vor dem Problem, sondern entsteht erst als Folge des monatelangen Schonverhaltens.",
        r_phy: "Es beschreibt keinen einzelnen Angstmoment, sondern einen monatelangen Abbauprozess (C lang intern –)."
      }
    },
    {
      id: "kvt_c_li_n_05",
      fieldId: "c_li_n",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen). Seit einem Jahr streicht sie aus Angst vor Übelkeit immer mehr Speisen und Restaurantbesuche.",
      statement: "In diesem Jahr hat sie sieben Kilogramm abgenommen und verliert zunehmend das Vertrauen in die Belastbarkeit ihres eigenen Körpers.",
      hint: "Welcher Zeithorizont und welcher Wirkort liegen hier vor?",
      whyRight: "Anhaltender Gewichtsverlust und der schleichende Verlust von Körpervertrauen über ein Jahr hinweg sind langfristige interne negative Folgen (C lang intern –).",
      ranking: [
        {
          fieldId: "pf_psy",
          pct: 35,
          pro: "Fehlendes Körpervertrauen wirkt wie ein psychologischer Belastungsfaktor.",
          con: "Es entsteht hier ausdrücklich erst im Verlauf des Jahres als Folge der Essens-Tabus (C), nicht als biografische Vorgeschichte (K5)."
        },
        {
          fieldId: "c_le_n",
          pct: 20,
          pro: "Ein Gewichtsverlust fällt eventuell auch dem Umfeld auf.",
          con: "Genannt werden jedoch ausschliesslich körperliche und psychische Folgen bei Noemi selbst (intern)."
        }
      ],
      traps: {
        c_le_n: "Gewichtsverlust und sinkendes Körpervertrauen betreffen direkt Noemis Körper und Psyche (intern).",
        pf_psy: "Der Vertrauensverlust entsteht hier als Folge der anhaltenden Vermeidung, nicht als ursprüngliche Vulnerabilität."
      }
    },
    {
      id: "kvt_c_li_n_06",
      fieldId: "c_li_n",
      difficulty: "ableiten",
      context: "Frau K. (52 J., Chronische Schlafstörungen). Über Monate hinweg bleibt sie nachts grübelnd im Bett liegen und kontrolliert laufend die Uhr.",
      statement: "Dadurch verknüpft ihr Gehirn das Bett immer stärker mit Wachheit, und ihre Konzentrationsfähigkeit baut über Monate hinweg merklich ab.",
      hint: "Wohin gehören chronische Konzentrationsdefizite und sich verfestigende Konditionierung?",
      whyRight: "Die sich über Monate verfestigende Schlafstörung und nachlassende kognitive Leistungsfähigkeit sind langfristige interne negative Konsequenzen (C lang intern –).",
      ranking: [
        {
          fieldId: "c_ki_n",
          pct: 30,
          pro: "Müdigkeit zeigt sich auch bereits am nächsten Morgen.",
          con: "Die gelernte Wachheits-Verknüpfung und der merkliche Abbau über Monate sind klar langfristige interne Schäden."
        },
        {
          fieldId: "r_kog",
          pct: 20,
          pro: "Konzentrationsfähigkeit betrifft kognitive Prozesse.",
          con: "Es wird kein einzelner situativer Gedanke beschrieben, sondern das langfristige Resultat des nächtlichen Verhaltens (C)."
        }
      ],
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
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Seit Jahren übernimmt sie stillschweigend Überstunden und springt für Kolleginnen ein.",
      statement: "Über die Jahre gilt sie in der gesamten Abteilung als äusserst loyal, und ihr Vorgesetzter spricht ihr bei jedem Jahresgespräch höchste Anerkennung aus.",
      hint: "Welche langfristige soziale Belohnung aus dem Umfeld stabilisiert ihr Verhalten?",
      whyRight: "Dauerhafter Ruf als loyal und regelmässige Anerkennung in Jahresgesprächen sind langfristige externe positive Konsequenzen (C lang extern +).",
      ranking: [
        {
          fieldId: "c_ke_p",
          pct: 35,
          pro: "Lob durch Vorgesetzte tritt manchmal auch direkt nach einer Überstunde auf.",
          con: "«Über die Jahre» und «bei jedem Jahresgespräch» belegen klar die langfristige Ebene."
        },
        {
          fieldId: "res_s",
          pct: 30,
          pro: "Anerkennung im Team wirkt oberflächlich wie ein positives Arbeitsumfeld.",
          con: "Hier verstärkt das Lob systematisch das krankmachende Überlastungsverhalten – funktional also C langfristig extern positiv."
        }
      ],
      traps: {
        c_ke_p: "«Über die Jahre» und «bei jedem Jahresgespräch» verweisen eindeutig auf die langfristige Ebene.",
        c_li_p: "Beliebtheit und Lob in Gesprächen kommen vom sozialen Umfeld (extern)."
      }
    },
    {
      id: "kvt_c_le_p_02",
      fieldId: "c_le_p",
      difficulty: "direkt",
      context: "Herr R. (58 J., Herzangst & Schonverhalten). Seit dem Infarkt vor einem Jahr zieht er sich von fast allen körperlichen Tätigkeiten zurück.",
      statement: "Seither nehmen seine erwachsenen Kinder und seine Ehefrau dauerhaft Rücksicht, besuchen ihn deutlich häufiger und halten ihm alle anstrengenden Arbeiten vom Leib.",
      hint: "Achte auf Zeithorizont (dauerhaft), Quelle (Familie) und Wirkung (Zuwendung & Entlastung).",
      whyRight: "Anhaltende Rücksichtnahme, häufigere Besuche und dauerhafte Aufgabenabnahme durch die Familie bilden langfristige externe positive Konsequenzen (C lang extern +).",
      ranking: [
        {
          fieldId: "res_s",
          pct: 50,
          pro: "Eine engagierte, besuchende Familie kann in der Therapie durchaus als soziale Ressource mitgedacht werden.",
          con: "In der Aussage steht das «alle anstrengenden Arbeiten vom Leib halten» als dauerhafter sekundärer Krankheitsgewinn infolge des Schonens im Zentrum – daher primär C langfristig extern positiv."
        },
        {
          fieldId: "c_ke_p",
          pct: 30,
          pro: "Entlastung geschieht auch in einzelnen Alltagssituationen direkt.",
          con: "«Seither ... dauerhaft» kennzeichnet das langfristig eingespielte Familienmuster."
        }
      ],
      traps: {
        c_ke_p: "Es geht nicht um eine einmalige Hilfsaktion an einem Nachmittag, sondern um ein dauerhaft verändertes Muster der Familie (langfristig).",
        res_s: "Die Aussage hebt hier die funktionale Aufrechterhaltung des Schonverhaltens durch sekundären Krankheitsgewinn hervor (C lang extern +)."
      }
    },
    {
      id: "kvt_c_le_p_03",
      fieldId: "c_le_p",
      difficulty: "direkt",
      context: "David (19 J., Exzessives Online-Gaming). Durch seine tägliche nächtliche Dauerpräsenz vernachlässigt er Schule und Alltag.",
      statement: "Über Monate hinweg ist er dadurch zum festen Anführer seiner Online-Gilde aufgestiegen und erfährt von der Gruppe verlässliche Zugehörigkeit.",
      hint: "Vergleiche mit Folie 11 des Prüfungsbeispiels («Kontakt zu Peers / Sicherung von Zugehörigkeit»).",
      whyRight: "Der über Monate erworbene formelle Status als Gildenanführer und verlässliche Einbindung durch die Online-Gruppe sind eine langfristige externe positive Konsequenz (C lang extern +).",
      ranking: [
        {
          fieldId: "c_li_p",
          pct: 45,
          pro: "Zugehörigkeit löst in David zugleich ein inneres Gefühl von Wert aus.",
          con: "Der Status als fester Anführer und die fortlaufende Einbindung kommen aktiv von aussen durch die Gilde (extern)."
        },
        {
          fieldId: "c_ke_p",
          pct: 25,
          pro: "Lob im Chat tritt auch während einzelner Spielabende kurzfristig auf.",
          con: "Der Aufstieg zum festen Anführer vollzieht sich ausdrücklich über Monate hinweg (langfristig)."
        }
      ],
      traps: {
        c_li_p: "Der formelle Status als Anführer und die fortlaufende Einbindung durch die Gruppe stammen aus dem äusseren (virtuellen) sozialen Umfeld (extern).",
        c_ke_p: "Der Aufstieg zum festen Anführer vollzieht sich über Monate hinweg (langfristig)."
      }
    },
    {
      id: "kvt_c_le_p_04",
      fieldId: "c_le_p",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Seit Jahren reagiert er bei Meinungsverschiedenheiten zu Hause rasch mit lautem Schreien.",
      statement: "Im Laufe der Ehe hat sich eingespielt, dass seine Partnerin heikle Themen wie Finanzen kaum noch anspricht und besonders vorsichtig um ihn herumgeht.",
      hint: "Welche langfristige Veränderung im Verhalten der Partnerin stabilisiert Marcos Muster indirekt?",
      whyRight: "Dass die Partnerin dauerhaft heikle Themen meidet und auf Zehenspitzen geht, sichert Marco langfristig Ruhe vor unliebsamen Forderungen von aussen (C lang extern +).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 45,
          pro: "Für die Ehequalität ist das vorsichtige Ausweichen der Partnerin objektiv eine belastende Entwicklung.",
          con: "In der Verhaltensanalyse zählt die funktionale Wirkung auf das Problemverhalten: Das dauerhafte Ausbleiben von Forderungen verstärkt Marcos Wutausbrüche indirekt (C lang extern +)."
        },
        {
          fieldId: "uf_fam",
          pct: 30,
          pro: "Es beschreibt ein familiäres Interaktionsmuster in der Partnerschaft.",
          con: "Dieses Muster entstand nicht vor der Störung in der Herkunftsfamilie (K6), sondern erst als langfristige Folge seiner Ausbrüche (C)."
        }
      ],
      traps: {
        c_le_n: "Zwar ist das für die Beziehungsqualität tragisch, aus Sicht des Problemverhaltens sichert es Marco aber dauerhaft Ruhe vor Konfrontationen (extern positiv/verstärkend).",
        uf_fam: "Dieses Muster ist erst als langfristige Folge seiner Ausbrüche entstanden (C), nicht als Herkunftsbedingung."
      }
    },
    {
      id: "kvt_c_le_p_05",
      fieldId: "c_le_p",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Seit Beginn ihrer Schulvermeidung fürchten ihre Eltern bei jedem Druck eine erneute Krise.",
      statement: "Deshalb wurden zu Hause fast alle häuslichen Pflichten gestrichen, und sie verbringt dauerhaft deutlich mehr exklusive Zeit mit ihrer Mutter als früher.",
      hint: "Warum ist diese anhaltende Sonderbehandlung zu Hause eine C-Variable?",
      whyRight: "Dauerhafter Wegfall von Pflichten und konstant erhöhte elterliche Zuwendung infolge der Vermeidung bilden eine langfristige externe positive Konsequenz (C lang extern +).",
      ranking: [
        {
          fieldId: "uf_fam",
          pct: 45,
          pro: "Nachgiebiges Elternverhalten kann auch als familiärer Umweltfaktor diskutiert werden.",
          con: "Hier ist das Streichen der Pflichten ausdrücklich eine Folge («Deshalb ...») auf die bestehende Schulvermeidung – damit primär C langfristig extern positiv."
        },
        {
          fieldId: "c_ke_p",
          pct: 30,
          pro: "Auch an einzelnen Tagen erlebt Lea sofortige Zuwendung.",
          con: "«Fast alle Pflichten gestrichen» und «dauerhaft» bezeichnen ein verfestigtes Langzeitmuster."
        }
      ],
      traps: {
        c_ke_p: "«Fast alle Pflichten gestrichen» und «dauerhaft» zeigen ein verfestigtes langfristiges Muster, keine Einzelreaktion.",
        uf_fam: "Es handelt sich um die Reaktion des Umfelds AUF das bestehende Problemverhalten (C), nicht um die ursprüngliche Ursache."
      }
    },
    {
      id: "kvt_c_le_p_06",
      fieldId: "c_le_p",
      difficulty: "ableiten",
      context: "Sandro (31 J., Flug- und Höhenangst). Im Betrieb ist bekannt, dass er Flugreisen strikt ablehnt.",
      statement: "Seit zwei Jahren übernimmt ein Kollege automatisch alle internationalen Kundentermine, während Sandro die ruhigeren Inlandsrouten behalten darf.",
      hint: "Welcher langfristige äussere Effekt entlastet Sandro dauerhaft vom Konfrontationsdruck?",
      whyRight: "Die seit zwei Jahren automatisierte Übernahme der Flugreisen durch den Kollegen entlastet Sandro dauerhaft von aussen (C lang extern +).",
      ranking: [
        {
          fieldId: "c_le_n",
          pct: 30,
          pro: "Langfristig könnten Sandro dadurch internationale Karrierechancen entgehen.",
          con: "Die Aussage beschreibt jedoch keine Sanktion oder Einbusse, sondern die dauerhafte praktische Entlastung von aussen (+)."
        },
        {
          fieldId: "c_li_p",
          pct: 25,
          pro: "Innerlich fühlt Sandro sich durch die Regelung natürlich erleichtert.",
          con: "Der Schwerpunkt liegt auf der konkreten, automatisierten Übernahme durch den Kollegen (extern)."
        }
      ],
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
      context: "Alina (27 J., Impulsives Online-Shopping). Seit über einem Jahr bestellt sie bei innerer Unruhe fast wöchentlich Kleidung auf Rechnung.",
      statement: "Inzwischen haben sich hohe Kreditkartenschulden angesammelt, zwei Inkassobüros mahnen sie an, und ihre Eltern leihen ihr kein Geld mehr.",
      hint: "Achte auf Zeithorizont (inzwischen angesammelt) und sichtbare Folgen in der Aussenwelt.",
      whyRight: "Hohe Schulden, Inkassomahnungen und die Geldverweigerung der Eltern sind langfristige externe negative Konsequenzen (C lang extern –).",
      ranking: [
        {
          fieldId: "c_ke_n",
          pct: 25,
          pro: "Einzelne Rechnungen sorgen auch kurzfristig für Ärger.",
          con: "Schuldenberge, Inkasso und erschöpftes Elternvertrauen bauen sich erst über Monate auf (langfristig)."
        },
        {
          fieldId: "af_chron",
          pct: 40,
          pro: "Inkassomahnungen können später auch den Ausschlag für eine Therapieanmeldung geben.",
          con: "Hier werden sie nicht als aktueller Anmeldeanlass, sondern als kumulierte materielle und soziale Folgen des Einkaufens beschrieben (C lang extern –)."
        }
      ],
      traps: {
        c_ke_n: "Schuldenberge und Inkasso entstehen erst über Monate wiederholten Konsums (langfristig).",
        c_li_n: "Mahnungen und Geldverweigerung der Eltern sind äussere, materielle und soziale Folgen (extern)."
      }
    },
    {
      id: "kvt_c_le_n_02",
      fieldId: "c_le_n",
      difficulty: "direkt",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Weil er wichtige Klausuren wiederholt verschoben oder unvorbereitet angetreten hat, greift nun das Prüfungsreglement.",
      statement: "Nach zwei nicht bestandenen Prüfungsperioden hat die Hochschule ihm schriftlich die definitive Exmatrikulation bei einem weiteren Fehlversuch angedroht.",
      hint: "Vergleiche mit Folie 11 des Prüfungsbeispiels («Schule droht mit Sanktionen»).",
      whyRight: "Institutionelle Sanktionen wie die angedrohte Exmatrikulation nach mehreren Semestern sind – genau wie auf Folie 11 – langfristige externe negative Konsequenzen (C lang extern –).",
      ranking: [
        {
          fieldId: "af_chron",
          pct: 55,
          pro: "Eine drohende Exmatrikulation lässt sich auch als Zuspitzung bzw. akuter Handlungsdruck (K8) argumentieren.",
          con: "Im Prüfungsschema (Folie 11: «Schule droht mit Sanktionen») wird die institutionelle Sanktion infolge wiederholten Fehlverhaltens primär als C langfristig extern negativ eingeordnet."
        },
        {
          fieldId: "c_ke_n",
          pct: 25,
          pro: "Der Brief löst im Moment des Öffnens sofortigen Schrecken aus.",
          con: "Die Sanktion resultiert ausdrücklich aus zwei ganzen Prüfungsperioden (langfristig)."
        }
      ],
      traps: {
        af_chron: "Zwar kann eine Sanktionsdrohung Druck erzeugen, im Prüfungsschema (Folie 11) steht «Schule droht mit Sanktionen» jedoch explizit als langfristige Folge des Problemverhaltens unter C lang extern –.",
        c_ke_n: "Der Verlust des Studienplatzes baut sich über mehrere Prüfungsperioden auf (langfristig)."
      }
    },
    {
      id: "kvt_c_le_n_03",
      fieldId: "c_le_n",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle). Seit Monaten durchsucht er regelmässig das Handy seiner Partnerin und stellt sie bei jeder Verspätung zur Rede.",
      statement: "Über die Monate hat sich seine Partnerin emotional stark von ihm distanziert und erwägt mittlerweile ernsthaft eine Trennung.",
      hint: "Welche langfristige soziale Konsequenz entsteht in der Beziehung?",
      whyRight: "Zunehmende emotionale Distanzierung der Partnerin und drohende Trennung über Monate hinweg sind langfristige externe negative Folgen (C lang extern –).",
      ranking: [
        {
          fieldId: "c_ke_n",
          pct: 30,
          pro: "Einzelne Vorwürfe führen auch unmittelbar zu Streit.",
          con: "Die gewachsene Distanz und Trennungsüberlegung entstehen erst über Monate (langfristig)."
        },
        {
          fieldId: "af_akut",
          pct: 40,
          pro: "Eine drohende Trennung kann als akuter Auslöser einer Krise wirken.",
          con: "Im Kontext wird sie klar als schleichende Konsequenz der monatelangen Kontrollen dargestellt (C lang extern –)."
        }
      ],
      traps: {
        c_ke_n: "Es handelt sich um eine über Monate gewachsene Entwicklung der Beziehung, nicht um einen einzelnen Streit.",
        c_li_n: "Die Distanzierung und Trennungsüberlegung betreffen das Verhalten der Partnerin (extern)."
      }
    },
    {
      id: "kvt_c_le_n_04",
      fieldId: "c_le_n",
      difficulty: "ableiten",
      context: "Noemi (29 J., Angst vor Erbrechen im Restaurant). In den letzten Monaten hat sie aus Angst fast alle Einladungen zum Abendessen abgesagt.",
      statement: "Mittlerweile fragen ihre Freundinnen sie gar nicht mehr an, sodass ihr soziales Netz merklich ausgedünnt ist.",
      hint: "Soziale Isolation als Folge von Vermeidung – Umweltfaktor (K6) oder langfristige Konsequenz (C)?",
      whyRight: "Das Ausbleiben von Einladungen infolge der wiederholten Absagen ist eine direkte langfristige soziale Folge des Problemverhaltens – somit C langfristig extern negativ.",
      ranking: [
        {
          fieldId: "uf_soz",
          pct: 50,
          pro: "Ein dünnes soziales Netz wird oft intuitiv unter soziale Umweltfaktoren (K6) eingeordnet.",
          con: "K6 erfasst prädisponierende Belastungen in der Vorgeschichte; hier entsteht die Distanzierung der Freundinnen jedoch direkt als langfristige Folge der aktuellen Vermeidung (C lang extern –)."
        },
        {
          fieldId: "c_li_n",
          pct: 20,
          pro: "Innerlich erlebt Noemi dadurch natürlich Einsamkeit.",
          con: "Konkret beschrieben wird das veränderte Verhalten der Freundinnen (extern)."
        }
      ],
      traps: {
        uf_soz: "Wäre die Isolation schon vor der Störung in der Kindheit entstanden, wäre sie K6; hier ist sie eine direkte Folge der aktuellen Vermeidung (C lang extern –).",
        c_li_n: "Das Ausbleiben von Einladungen durch andere ist eine äussere soziale Konsequenz (extern)."
      }
    },
    {
      id: "kvt_c_le_n_05",
      fieldId: "c_le_n",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Trotz hoher Fachkompetenz hält sie sich in Sitzungen seit Jahren konsequent im Hintergrund.",
      statement: "Bei den letzten beiden Beförderungsrunden wurde sie übergangen, weil die Geschäftsleitung sie als «zu wenig sichtbar» einschätzte.",
      hint: "Welcher langfristige äussere Preis entsteht durch jahrelanges Sich-Zurückhalten?",
      whyRight: "Das wiederholte Übergehen bei Beförderungen durch die Geschäftsleitung ist eine langfristige externe negative Folge ihres Vermeidungsverhaltens (C lang extern –).",
      ranking: [
        {
          fieldId: "c_ke_n",
          pct: 25,
          pro: "Die Absage in einem einzelnen Gespräch schmerzt unmittelbar.",
          con: "Zwei Beförderungsrunden spiegeln den langfristigen beruflichen Preis ihres Verhaltens wider."
        },
        {
          fieldId: "c_li_n",
          pct: 20,
          pro: "Das Übergehen nagt sicher auch an ihrem Selbstwert.",
          con: "Die Entscheidung der Geschäftsleitung ist eine klar äussere berufliche Konsequenz (extern)."
        }
      ],
      traps: {
        c_li_n: "Die Entscheidung der Geschäftsleitung ist eine äussere berufliche Konsequenz (extern), kein innerer Zustand.",
        c_ke_n: "Zwei Beförderungsrunden erstrecken sich über einen längeren Zeitraum (langfristig)."
      }
    },
    {
      id: "kvt_c_le_n_06",
      fieldId: "c_le_n",
      difficulty: "ableiten",
      context: "David (19 J., Exzessives Online-Gaming). Wegen nächtlichen Spielens verschläft er wiederholt und fehlt unentschuldigt in der Lehre.",
      statement: "Nach mehreren ermahnenden Gesprächen hat ihm der Lehrbetrieb nun eine letzte schriftliche Verwarnung ausgesprochen.",
      hint: "Ordne diese betriebliche Konsequenz exakt in die 8-Felder-Matrix ein.",
      whyRight: "Die letzte schriftliche Verwarnung nach wiederholten Absenzen ist eine langfristige externe negative Konsequenz (C lang extern –).",
      ranking: [
        {
          fieldId: "af_akut",
          pct: 45,
          pro: "Eine letzte Verwarnung könnte in einem Falltext auch als akuter Druck zur Anmeldung auftreten.",
          con: "Im Zusammenhang mit wiederholten Absenzen und mehreren Vorgesprächen steht sie hier primär als langfristige äussere Sanktion des Problemverhaltens (C lang extern –)."
        },
        {
          fieldId: "c_ke_n",
          pct: 30,
          pro: "Einzelne Verspätungen führen auch sofort zu Kritik am Morgen.",
          con: "«Nach mehreren Gesprächen» und «letzte Verwarnung» markieren klar die langfristige Eskalationsfolge."
        }
      ],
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
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Über verschiedene Arbeitsstellen und private Gruppen hinweg begleitet sie dieselbe innere Grundhaltung.",
      statement: "Tief in sich ist sie überzeugt: «Wenn andere meine Schwächen entdecken, werde ich sofort blossgestellt und abgelehnt.»",
      hint: "Ist das ein einmaliger Situationsgedanke oder eine überdauernde Kernüberzeugung?",
      whyRight: "Diese situationsübergreifende, stabile Kernüberzeugung über sich selbst und andere gehört zu den Grundannahmen in der Organismusvariable (O-Grundannahme).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 50,
          pro: "Der Satz ist wie ein wörtlicher Gedanke formuliert, der auch in einer akuten Sitzung aufblitzen kann.",
          con: "Der Kontext («über verschiedene Arbeitsstellen hinweg») und «Tief in sich überzeugt» markieren klar ein überdauerndes Schema (O-Grundannahme), keinen flüchtigen Einzelgedanken."
        },
        {
          fieldId: "o_bs",
          pct: 20,
          pro: "Die Überzeugung legt ein Vermeidungsverhalten nahe.",
          con: "Formuliert wird jedoch die kognitive Regel selbst, noch keine Verhaltensstrategie."
        }
      ],
      traps: {
        r_kog: "R-kognitiv beschreibt konkrete Gedanken in einer einzelnen Akutsituation; hier liegt eine überdauernde Überzeugung («Tief in sich ...») vor.",
        o_bs: "Es wird eine kognitive Grundüberzeugung formuliert, noch keine daraus abgeleitete Verhaltensstrategie."
      }
    },
    {
      id: "kvt_o_ga_02",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Sowohl im Beruf als auch in Familie und Freundeskreis folgt sie seit Jahrzehnten demselben inneren Massstab.",
      statement: "Ihr zentrales inneres Leitmotiv lautet: «Ich bin nur dann etwas wert, wenn ich für andere nützlich bin und niemandem zur Last falle.»",
      hint: "Achte auf die absolut und konditional formulierte Selbstwertregel über alle Lebensbereiche hinweg.",
      whyRight: "Diese kontextübergreifende, konditionale Kernüberzeugung über den eigenen Wert ist eine klassische O-Grundannahme.",
      ranking: [
        {
          fieldId: "gb_sw",
          pct: 45,
          pro: "Inhaltlich kreist der Satz direkt um das Thema Selbstwert.",
          con: "K7 erfasst biografische Verletzungen des Selbstwerts in der Lerngeschichte; der daraus entstandene, heute wirksame Glaubenssatz steht in O-Grundannahme."
        },
        {
          fieldId: "r_kog",
          pct: 35,
          pro: "Ein ähnlicher Gedanke kann auch akut bei einer Bitte um Hilfe auftreten.",
          con: "«Seit Jahrzehnten» und «zentrales inneres Leitmotiv» kennzeichnen eine überdauernde Grundannahme (O)."
        }
      ],
      traps: {
        r_kog: "Es handelt sich um ein stabiles Schema über alle Lebensbereiche hinweg, nicht um einen einzelnen situativen Gedanken.",
        gb_sw: "Die historische Verletzung des Selbstwerts wäre K7; der daraus gewachsene verinnerlichte Glaubenssatz ist O-Grundannahme."
      }
    },
    {
      id: "kvt_o_ga_03",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle). In all seinen bisherigen Partnerschaften prägte ihn dieselbe misstrauische Grundhaltung.",
      statement: "Er trägt die stabile Überzeugung in sich: «Früher oder später werde ich betrogen – man kann niemandem wirklich trauen.»",
      hint: "Welcher Bestandteil der Organismusvariable erfasst generelle Überzeugungen über andere?",
      whyRight: "Generelle, zeitstabile Überzeugungen über die Unzuverlässigkeit anderer Menschen sind klassische O-Grundannahmen.",
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 45,
          pro: "Das tiefe Misstrauen verweist thematisch auf verletzte Bindungserfahrungen.",
          con: "K7 benennt das historisch verletzte Grundbedürfnis; der daraus gebildete generelle Glaubenssatz über Beziehungen gehört in O-Grundannahme."
        },
        {
          fieldId: "r_kog",
          pct: 35,
          pro: "In konkreten Eifersuchtssituationen denkt Fabian Ähnliches.",
          con: "«Man kann niemandem wirklich trauen» gilt personen- und situationsübergreifend (O)."
        }
      ],
      traps: {
        r_kog: "Der Satz bezieht sich allgemein auf alle Beziehungen («man kann niemandem...»), nicht nur auf eine einzelne SMS.",
        gb_bin: "K7 benennt das verletzte Grundbedürfnis in der Biografie; die daraus gebildete kognitive Grundregel steht in O-Grundannahmen."
      }
    },
    {
      id: "kvt_o_ga_04",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Unabhängig davon, ob es um Herd, Wasserhahn oder Dienstunterlagen geht, leitet ihn stets dieselbe innere Regel.",
      statement: "Tief in ihm ist verankert: «Wenn ich auch nur die kleinste Unachtsamkeit zulasse, bin ich für jedes Unglück voll verantwortlich.»",
      hint: "Situationsgedanke vor der Tür oder überdauernde Grundregel?",
      whyRight: "Diese absolut und generalisiert formulierte Verantwortlichkeitsregel bildet eine zentrale Grundannahme auf Ebene der Organismusvariable (O-Grundannahme).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 45,
          pro: "Bei Zwangsstörungen tauchen Verantwortungsgedanken auch akut vor der Haustür auf.",
          con: "Hier wird ausdrücklich eine bereichsübergreifende, tief verankerte Lebensregel (Herd, Wasser, Arbeit) formuliert – klar O-Grundannahme."
        },
        {
          fieldId: "o_bs",
          pct: 25,
          pro: "Aus der Regel leitet sich direkt sein Kontrollmuster ab.",
          con: "Die Aussage benennt die kognitive Überzeugung, noch nicht das Kontrollverhalten selbst."
        }
      ],
      traps: {
        r_kog: "Hier wird nicht ein einzelner Herdknopf genannt, sondern die allgemeine tief verankerte Lebensregel (O).",
        o_bs: "Die Regel ist die kognitive Grundannahme; das dreimalige Kontrollieren zur Umsetzung wäre die Bewältigungsstrategie."
      }
    },
    {
      id: "kvt_o_ga_05",
      fieldId: "o_ga",
      difficulty: "direkt",
      context: "Céline (25 J., Krankheitsängste). Obwohl alle ärztlichen Befunde unauffällig sind, blickt sie seit Jahren mit derselben Grundannahme auf ihre Gesundheit.",
      statement: "Ihr Weltbild lautet: «Mein Körper ist zerbrechlich, und jedes unklare Zeichen bedeutet eine verborgene Lebensgefahr.»",
      hint: "Ordne diese generalisierte Überzeugung über den eigenen Körper zu.",
      whyRight: "Eine stabile, generalisierte Überzeugung über die eigene Verwundbarkeit gehört zu den Grundannahmen in Kachel 4 (O-Grundannahme).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 40,
          pro: "Der Gedanke erinnert an akutes Katastrophisieren bei einem konkreten Stechen.",
          con: "Formuliert wird kein Einzelmoment, sondern ihr generelles, jahrelanges Weltbild (O-Grundannahme)."
        },
        {
          fieldId: "pf_bio",
          pct: 20,
          pro: "Das Wort «Körper» könnte vorschnell an biologische Faktoren denken lassen.",
          con: "Laut Kontext sind alle Befunde unauffällig – es handelt sich um eine rein kognitive Überzeugung."
        }
      ],
      traps: {
        pf_bio: "Es handelt sich um eine kognitive Überzeugung über den Körper, nicht um einen objektiven biologischen Befund.",
        r_kog: "Es ist ihr generelles Weltbild, nicht bloss ein einzelner Gedanke beim Lesen eines Artikels."
      }
    },
    {
      id: "kvt_o_ga_06",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Schon eine mittelmässige Note stellt für ihn in der Anamnese seinen gesamten Wert als Person infrage.",
      statement: "Daraus lässt sich die innere Regel ableiten: «Entweder ich liefere etwas Makelloses ab, oder ich bin ein kompletter Versager.»",
      hint: "Im Prüfungsbeispiel werden Grundannahmen oft aus dem Falltext abgeleitet – erkennst du diese Struktur?",
      whyRight: "Das dichotome, überdauernde Leistungsschema («Entweder makellos oder kompletter Versager») ist eine abgeleitete Grundannahme in der Organismusvariable (O-Grundannahme).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 45,
          pro: "Schwarz-Weiss-Bewertungen treten auch als automatische Gedanken vor Klausuren auf.",
          con: "Die übergeordnete «Entweder-oder»-Identitätsregel gilt als abgeleitete Kernüberzeugung auf Schema-Ebene (O-Grundannahme)."
        },
        {
          fieldId: "pf_psy",
          pct: 40,
          pro: "Perfektionismus wird manchmal allgemein als persönliches Merkmal (K5) erwogen.",
          con: "Sobald die innere Regel als wörtlicher Glaubenssatz («Entweder... oder...») formuliert wird, gehört sie präzise in O-Grundannahmen (K4)."
        }
      ],
      traps: {
        r_kog: "Auch wenn sich diese Regel in Klausuren zeigt, ist die übergeordnete «Entweder-oder»-Identitätsregel eine O-Grundannahme.",
        pf_psy: "Perfektionistische Grundüberzeugungen werden im 10-Kachel-Schema gezielt als Grundannahmen in K4 (O) formuliert."
      }
    },
    {
      id: "kvt_o_ga_07",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Marco (39 J., Impulsive Wutausbrüche). Egal ob von Vorgesetzten, Partnerin oder Fremden – schon kleine Hinweise erlebt er sofort als Demütigung.",
      statement: "Dahinter steht die generalisierte Deutungsregel: «Wer mich kritisiert, respektiert mich nicht und will mich kleinmachen.»",
      hint: "Prüfe: Geht es um eine konkrete Person heute oder um ein überdauerndes Beziehungsmuster?",
      whyRight: "Diese generalisierte Deutungsregel über Kritik und Respekt («Wer mich kritisiert...») ist eine aus dem Fall abgeleitete Grundannahme (O-Grundannahme).",
      ranking: [
        {
          fieldId: "r_kog",
          pct: 45,
          pro: "Im Streit blitzt ein sehr ähnlicher Vorwurfsgedanke gegenüber dem Gegenüber auf.",
          con: "Im Gegensatz zu «Sie will mich gerade vorführen» ist dieser Satz zeit- und personenübergreifend («Wer mich kritisiert...») formuliert (O-Grundannahme)."
        },
        {
          fieldId: "gb_sw",
          pct: 40,
          pro: "Angst vor Demütigung berührt thematisch den Selbstwert.",
          con: "K7 beschreibt biografische Selbstwertverletzungen; hier steht die generalisierte kognitive Deutungsregel im Fokus (O)."
        }
      ],
      traps: {
        r_kog: "Im Gegensatz zu «Sie will mich gerade vorführen» ist dieser Satz zeit- und personenübergreifend formuliert (O-Grundannahme).",
        gb_sw: "Das verletzte Selbstwertbedürfnis ist der biografische Nährboden (K7); der daraus resultierende Glaubenssatz gehört in O."
      }
    },
    {
      id: "kvt_o_ga_08",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Alina (27 J., Impulsives Online-Shopping). Immer wenn es still um sie wird, greift sie sofort nach äusserer Ablenkung.",
      statement: "Dahinter wirkt die stabile Überzeugung: «Allein mit meinen Gefühlen halte ich diese Leere nicht aus – ich brauche von aussen etwas, das mich füllt.»",
      hint: "Vergleiche mit Folie 12 des Prüfungsbeispiels («Ich kann diese Gefühle/Anspannung nicht ertragen»).",
      whyRight: "Wie auf Folie 12 des Prüfungsbeispiels gehören generelle Überzeugungen zur eigenen Emotions- und Spannungstoleranz («Ich halte diese Leere nicht aus») zu den O-Grundannahmen.",
      ranking: [
        {
          fieldId: "s_int",
          pct: 40,
          pro: "Das akute Gefühl innerer Leere am Abend wäre ein internaler Auslöser (S-internal).",
          con: "Die Aussage benennt nicht einen einzelnen Abend, sondern die stabile Grundüberzeugung über die eigene Unfähigkeit, Gefühle auszuhalten (O-Grundannahme)."
        },
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "Der zweite Halbsatz («brauche von aussen etwas») deutet bereits auf das Kaufen als Coping hin.",
          con: "Formuliert wird die kognitive Grundannahme in Ich-Form, noch nicht das konkrete Bewältigungsverhalten."
        }
      ],
      traps: {
        s_int: "Die akute abendliche Leere wäre S-internal; die generelle Überzeugung über die eigene Unfähigkeit, Leere auszuhalten, ist O-Grundannahme.",
        o_bs: "Die Aussage formuliert den zugrunde liegenden Glaubenssatz, noch nicht das Kaufverhalten als Bewältigungsstrategie."
      }
    },
    {
      id: "kvt_o_ga_09",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Lea (16 J., Schulvermeidung). Ausserhalb der Wohnung fühlt sie sich in jeder neuen Umgebung rasch hilflos und überfordert.",
      statement: "Daraus lässt sich ihr implizites Schema ableiten: «Die Welt draussen ist unberechenbar und überfordernd – nur zu Hause bin ich geschützt.»",
      hint: "Welches Feld erfasst abgeleitete Grundannahmen über die Welt und eigene Sicherheit?",
      whyRight: "Überdauernde, implizite Schemata über eine bedrohliche Aussenwelt und eigene Hilflosigkeit sind klassische O-Grundannahmen.",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "«Nur zu Hause bin ich geschützt» motiviert direkt ihre Rückzugsstrategie.",
          con: "Benannt wird das verinnerlichte Weltbild (Grundannahme), nicht das aktive Zu-Hause-Bleiben als Strategie."
        },
        {
          fieldId: "uf_fam",
          pct: 30,
          pro: "Ein solches Weltbild entsteht oft in überbehütenden Familienkontexten.",
          con: "Die Aussage beschreibt nicht das Elternverhalten (K6), sondern das von Lea verinnerlichte Schema (O-Grundannahme)."
        }
      ],
      traps: {
        uf_fam: "Eine überbehütende Umgebung wäre K6; das von Lea verinnerlichte Weltbild gehört in K4 (O-Grundannahme).",
        o_bs: "Das Zu-Hause-Bleiben wäre die Bewältigungsstrategie; die zugrunde liegende Weltannahme ist O-Grundannahme."
      }
    },
    {
      id: "kvt_o_ga_10",
      fieldId: "o_ga",
      difficulty: "ableiten",
      context: "Frau S. (61 J., Rückzug nach Pensionierung). Erst seit dem Wegfall ihrer Berufsrolle zeigen sich depressive Symptome; in der Biografie war Leistung immer ihr Anker.",
      statement: "Durch den Wegfall der Arbeit wird ihre lebenslang wirksame Überzeugung sichtbar: «Ohne berufliche Aufgabe bin ich überflüssig.»",
      hint: "Unterscheide zwischen dem Ereignis (Pensionierung = Kontext) und der dadurch aktivierten Kernüberzeugung.",
      whyRight: "Die lebenslang wirksame Selbstwertregel («Ohne berufliche Aufgabe bin ich überflüssig») ist eine O-Grundannahme, die durch die Pensionierung lediglich aktiviert wurde.",
      ranking: [
        {
          fieldId: "af_akut",
          pct: 45,
          pro: "Der Wegfall der Arbeit (Pensionierung) ist im Fall tatsächlich der akute Auslöser (K8).",
          con: "Im Satz dient er jedoch nur als Rahmen – das zu klassifizierende Kernelement ist die zitierte «lebenslang wirksame Überzeugung» (O-Grundannahme)."
        },
        {
          fieldId: "r_kog",
          pct: 35,
          pro: "Der Gedanke taucht nach der Pensionierung sicher auch im Alltag auf.",
          con: "Ausdrücklich beschrieben wird ein lebenslang wirksames Schema (O), kein situativer Momentgedanke."
        }
      ],
      traps: {
        af_akut: "Die Pensionierung selbst ist der aktuelle Auslöser (K8); der hier zitierte tiefsitzende Glaubenssatz ist die O-Grundannahme.",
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
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Sowohl im Büro als auch im privaten Umfeld zeigt sie seit Jahren dasselbe Schutzmuster.",
      statement: "Überangepasstes Ja-Sagen, Konfliktvermeidung und ständiges Zurückstellen eigener Grenzen, um Zurückweisung abzuwenden.",
      hint: "Steht hier das überdauernde Verhaltensmuster (Strategie) oder das abstrakte Grundbedürfnis im Vordergrund?",
      whyRight: "Überangepasstes Ja-Sagen und Konfliktvermeidung als transsituational stabiles Schutzmuster gehören exakt zu den O-Bewältigungsstrategien (analog Folie 13).",
      ranking: [
        {
          fieldId: "o_bed",
          pct: 50,
          pro: "«Um Zurückweisung abzuwenden» lässt das dahinterstehende Bindungsbedürfnis mitklingen.",
          con: "Im Fokus stehen jedoch die konkreten habituellen Verhaltensmuster (Ja-Sagen, Konfliktvermeidung) – also die Bewältigungsstrategie (O)."
        },
        {
          fieldId: "r_mot",
          pct: 40,
          pro: "Ja-Sagen ist auch als beobachtbares Verhalten in einer einzelnen Szene denkbar.",
          con: "Hier wird keine Einzelszene, sondern das generelle, lebensbereichsübergreifende Muster in O benannt."
        }
      ],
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
      context: "Herr M. (47 J., Kontrollzwänge). In allen unsicheren Alltagssituationen greift er auf dasselbe eingeübte Sicherheitsmuster zurück.",
      statement: "Wiederholtes Überprüfen, Absichern und Nachkontrollieren möglicher Gefahrenquellen als überdauerndes Verhaltensmuster.",
      hint: "Einzelne Handlung in R oder übergeordnete Bewältigungsstrategie in O?",
      whyRight: "Die allgemeine Strategie des wiederholten Überprüfens und Absicherns als situationsübergreifendes Coping-Muster gehört exakt in O-Bewältigungsstrategien.",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 50,
          pro: "Kontrollieren ist ein offenes motorisches Verhalten und taucht in einer konkreten Szene auch in R-motorisch auf.",
          con: "Hier wird keine konkrete Einzelszene (z. B. dreimal Herd prüfen vor der Arbeit) geschildert, sondern das überdauernde Muster auf O-Ebene."
        },
        {
          fieldId: "o_bed",
          pct: 35,
          pro: "Dahinter steht das Bedürfnis nach Kontrolle und Orientierung.",
          con: "Benannt wird nicht das Bedürfnis, sondern die aktive Schutz- und Absicherungsstrategie."
        }
      ],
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
      context: "Tobias (28 J., Abendlicher Alkoholkonsum). Über verschiedene Belastungen hinweg nutzt er seit Jahren dasselbe Mittel zur Gefühlsregulation.",
      statement: "Regelmässiger Einsatz von Alkohol als überdauernde Regulationsstrategie zur raschen Dämpfung unangenehmer Gefühle.",
      hint: "Welche Kachel ordnet ein Verhaltensmuster als zeitstabile Bewältigungsstrategie ein?",
      whyRight: "Die Einordnung des Konsums als überdauernde Regulationsstrategie (analog Folie 13: selbstverletzendes Verhalten zur Spannungsreduktion) gehört zu O-Bewältigungsstrategien.",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 45,
          pro: "Alkoholkonsum ist zugleich das sichtbare Problemverhalten auf Handlungsebene.",
          con: "Die Abstraktion als «überdauernde Regulationsstrategie» über Situationen hinweg gehört auf die Schema-Ebene O (Bewältigungsstrategie)."
        },
        {
          fieldId: "c_ki_p",
          pct: 40,
          pro: "Rasche Dämpfung unangenehmer Gefühle tritt nach einer Einzelepisode als C kurz intern + auf.",
          con: "Die Aussage benennt hier aber das überdauernde Verhaltensmuster selbst (Strategie), nicht die unmittelbare Nachfolgebedingung einer Szene."
        }
      ],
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
      context: "Fabian (36 J., Eifersuchtskontrolle). In jeder Partnerschaft wiederholt sich bei Unsicherheit dasselbe interaktionelle Schutzmuster.",
      statement: "Kontrollierendes Nachforschen und wiederholtes Einfordern von Treuebeweisen, um ein mögliches Verlassenwerden frühzeitig abzuwenden.",
      hint: "Welcher Teil von Kachel 4 erfasst dieses wiederkehrende aktive Beziehungsverhalten?",
      whyRight: "Das wiederkehrende Kontroll- und Rückversicherungsmuster (analog Folie 13: «Suche nach Liebesbestätigungen») ist eine klassische O-Bewältigungsstrategie.",
      ranking: [
        {
          fieldId: "o_bed",
          pct: 45,
          pro: "«Verlassenwerden abzuwenden» verweist auf das dahinterliegende Bindungs- und Kontrollbedürfnis.",
          con: "Im Zentrum steht das aktive, wiederkehrende Beziehungsverhalten (Nachforschen & Einfordern = Bewältigungsstrategie)."
        },
        {
          fieldId: "r_mot",
          pct: 40,
          pro: "Nachforschen und Fragen stellen sind beobachtbare Handlungen.",
          con: "Sie werden hier nicht als Einzelszene, sondern als partnerschaftsübergreifendes Coping-Muster in O formuliert."
        }
      ],
      traps: {
        o_bed: "Das dahinterstehende Bindungs- und Kontrollbedürfnis wäre O-Bedürfnis; hier wird die aktive Handlungsstrategie (Nachforschen/Einfordern) beschrieben.",
        o_ga: "Die Annahme «Niemand ist treu» wäre O-Grundannahme; das aktive Nachforschen und Einfordern ist die Bewältigungsstrategie.",
        gb_bin: "K7 beschreibt, wie Bindung früher verletzt wurde; K4 (O) beschreibt Fabians heutiges Schutzmuster."
      }
    },
    {
      id: "kvt_o_bs_05",
      fieldId: "o_bs",
      difficulty: "direkt",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Über Meetings, Schulungen und Team-Events hinweg zeigt sie stets dieselbe Linie.",
      statement: "Stilles Zurücknehmen, Perfektionieren schriftlicher Beiträge im Voraus und Meiden spontaner Auftritte als durchgängige Schutzstrategie.",
      hint: "Achte auf die Bündelung mehrerer allgemeiner, situationsübergreifender Schutzstrategien.",
      whyRight: "Diese stabilen Schutz- und Vermeidungsstrategien über Situationen hinweg gehören zu O-Bewältigungsstrategien.",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 45,
          pro: "Sich zurücknehmen und Auftritte meiden sind beobachtbare Verhaltensweisen.",
          con: "Die Bündelung als «durchgängige Schutzstrategie» abstrahiert von einer Einzelsitzung auf die Organismusvariable O."
        },
        {
          fieldId: "o_bed",
          pct: 30,
          pro: "Hinter dem Schutzmuster stehen Selbstwert und Kontrolle.",
          con: "Die Aussage zählt ausschliesslich die konkreten Verhaltensstrategien auf."
        }
      ],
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
      context: "Marco (39 J., Impulsive Wutausbrüche). Egal ob im Beruf oder in der Partnerschaft – sobald er sich unterlegen fühlt, greift derselbe Reflex.",
      statement: "Er geht gewohnheitsmässig sofort in den lauten Gegenangriff über, um sich Respekt zu verschaffen und Ohnmacht abzuwehren.",
      hint: "Gegenangriff als wiederkehrendes Schutzmuster (Fight) – R-motorisch oder O-Bewältigungsstrategie?",
      whyRight: "Die Beschreibung als gewohnheitsmässiges Muster über Situationen hinweg kennzeichnet eine überdauernde Fight-Bewältigungsstrategie auf O-Ebene (analog Folie 13).",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 50,
          pro: "Lauter Gegenangriff ist auch auf Handlungsebene R in einer akuten Szene sichtbar.",
          con: "«Gewohnheitsmässig» und der kontextübergreifende Rahmen (Beruf & Partnerschaft) weisen klar auf die Organismusvariable O (Bewältigungsstrategie)."
        },
        {
          fieldId: "o_bed",
          pct: 40,
          pro: "Respekt und Schutz vor Ohnmacht berühren die Bedürfnisse nach Selbstwert und Kontrolle.",
          con: "Im Satz steht jedoch das aktive Gegenangriffsmuster (Fight-Strategie) als Handlungsmuster im Vordergrund."
        }
      ],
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
      context: "Jonas (21 J., Aufschiebeverhalten im Studium). Über alle Semester und Fächer hinweg zeigt sich vor Leistungsnachweisen dasselbe Muster.",
      statement: "Wann immer Leistungsbewertungen drohen, weicht er systematisch auf nebensächliche Beschäftigungen aus, um Kritik aus dem Weg zu gehen.",
      hint: "Ist «systematisches Ausweichen» ein R-Verhalten oder eine überdauernde O-Strategie?",
      whyRight: "Das situationsübergreifende («Wann immer...») systematische Ausweichen beschreibt eine typische Flight-/Vermeidungs-Bewältigungsstrategie auf O-Ebene.",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 45,
          pro: "Ausweichen auf Nebensächliches zeigt sich konkret im täglichen Verhalten.",
          con: "Eine einzelne Szene (z. B. Wohnung putzen statt lernen) wäre R-motorisch; das generelle «Wann immer ... systematisch» ist O-Bewältigungsstrategie."
        },
        {
          fieldId: "c_li_p",
          pct: 30,
          pro: "Langfristig bewahrt ihn das Vermeiden vor direkter Bewertung.",
          con: "Hier wird das aktive Vermeidungsmuster selbst beschrieben, nicht bloss die langfristige Folge."
        }
      ],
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
      context: "Céline (25 J., Krankheitsängste). Über Monate hinweg löst jede noch so leichte körperliche Veränderung denselben Ablauf aus.",
      statement: "Bei jeder ungewohnten Körperempfindung sucht sie habituell nach sofortiger medizinischer Rückversicherung durch Recherchen und Bezugspersonen.",
      hint: "Wodurch unterscheidet sich diese Aussage von einem situativen S- oder R-Eintrag?",
      whyRight: "Die habituelle Suche nach Rückversicherung bei jeder Unsicherheit ist eine klassische O-Bewältigungsstrategie.",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 50,
          pro: "Symptome googeln und Partner fragen sind beobachtbare Handlungen in einer konkreten Episode.",
          con: "«Bei jeder ... habituell» abstrahiert über alle Einzelepisoden hinweg auf die überdauernde Strategie in O."
        },
        {
          fieldId: "o_bed",
          pct: 35,
          pro: "Dahinter steht deutlich das Bedürfnis nach Sicherheit und Orientierung.",
          con: "Im Satz wird die aktive Handlungstrategie (Rückversicherung suchen) beschrieben, nicht isoliert das Bedürfnis."
        }
      ],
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
      context: "David (19 J., Exzessives Online-Gaming). Sowohl nach Konflikten mit Eltern als auch nach Misserfolgen in der Berufsschule reagiert er gleich.",
      statement: "Bei Frustrationen im realen Alltag zieht er sich regelmässig in klar strukturierte Spielwelten zurück, um unangenehmen Anforderungen zu entkommen.",
      hint: "Welche Kachel erfasst dieses regelmässige Rückzugsmuster auf Ebene O?",
      whyRight: "Der regelmässige Rückzug in strukturierte Spielwelten bei Frustrationen ist eine überdauernde Flight-Bewältigungsstrategie (O).",
      ranking: [
        {
          fieldId: "c_li_p",
          pct: 40,
          pro: "Das Entkommen aus Anforderungen beschreibt auch einen langfristigen Vermeidungsgewinn.",
          con: "Der Zielsatz beschreibt jedoch Davids aktives, regelmässiges Rückzugsmuster in Frustrationslagen – primär O-Bewältigungsstrategie."
        },
        {
          fieldId: "r_mot",
          pct: 40,
          pro: "Sich vor den Computer setzen ist im Einzelfall motorisches Verhalten.",
          con: "Über Elternkonflikte und Berufsschule hinweg ist dies seine generelle Coping-Strategie (O)."
        }
      ],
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
      context: "Timon (15 J., Leistungsdruck im Gymnasium). In allen Fächern reagiert er schon auf kleinste Unsicherheiten nach demselben Muster.",
      statement: "Sobald Stofflücken drohen, kompensiert er jede Unsicherheit durch exzessives nächtliches Auswendiglernen und strenge Selbstdisziplinierung.",
      hint: "Wohin gehört ein kompensatorisches Leistungs- und Selbstdisziplinierungsmuster?",
      whyRight: "Das überkompensierende Leistungs- und Lernmuster ist eine klassische O-Bewältigungsstrategie (Überkompensation).",
      ranking: [
        {
          fieldId: "r_mot",
          pct: 45,
          pro: "Nächtliches Auswendiglernen lässt sich als Handlung beobachten.",
          con: "«Sobald ... kompensiert er jede Unsicherheit» benennt nicht eine einzelne Nacht, sondern das situationsübergreifende Überkompensationsmuster (O)."
        },
        {
          fieldId: "pf_psy",
          pct: 30,
          pro: "Strenge Selbstdisziplin wirkt wie ein Persönlichkeitszug.",
          con: "Im KVT-Modell wird aktives Überkompensieren von Unsicherheit gezielt als Bewältigungsstrategie in K4 (O) verortet."
        }
      ],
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
      context: "Frau B. (44 J., Burnout & Pflichtbewusstsein). Auf Schema-Ebene O zeigt sie überangepasstes Ja-Sagen und ständige Konfliktvermeidung.",
      statement: "Hinter dieser Bewältigungsstrategie steht das leitende Bedürfnis nach Bindung und Selbstwert – bei gleichzeitiger Frustration des Autonomiebedürfnisses.",
      hint: "Vergleiche mit Folie 13 des Prüfungsbeispiels: Welches Element in K4 benennt das Zielmotiv hinter der Bewältigungsstrategie?",
      whyRight: "Analog zu Folie 13 benennt diese Aussage das dahinterstehende Grundbedürfnis (Bindung & Selbstwert bei Frustration von Autonomie), das die O-Bewältigungsstrategie antreibt (K4 Bedürfnis in O).",
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 55,
          pro: "Bindung (und Autonomie) gehören auch zu den vier Grundbedürfnissen in Kachel 7.",
          con: "K7 erfasst biografische Verletzungen der Grundbedürfnisse in der Lerngeschichte; hier wird ausdrücklich das leitende Bedürfnis hinter einer aktuellen O-Strategie (Folie 13 = K4) bestimmt."
        },
        {
          fieldId: "o_bs",
          pct: 40,
          pro: "Die Aussage knüpft direkt an Frau B.s Bewältigungsstrategie an.",
          con: "Die Strategie steht bereits im Kontext – der Zielsatz benennt ausschliesslich die dahinterstehenden Bedürfnisse in O."
        }
      ],
      traps: {
        o_bs: "Die Bewältigungsstrategie (Ja-Sagen) steht im Kontext; Kern der Aussage ist die Bestimmung des dahinterstehenden Grundbedürfnisses in O.",
        gb_bin: "K7 beschreibt biografische Verletzungen der Grundbedürfnisse in der Lerngeschichte; hier geht es um das leitende Bedürfnis hinter einer aktuellen O-Strategie (K4).",
        gb_aut: "Die gleichzeitige Autonomiefrustration durch Überanpassung gehört gemäss Folie 13 direkt zur Bedürfnisanalyse der O-Strategie in K4."
      }
    },
    {
      id: "kvt_o_bed_02",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Herr M. (47 J., Kontrollzwänge). Seine überdauernde Strategie in O ist wiederholtes Absichern und Nachkontrollieren.",
      statement: "Diese Bewältigungsstrategie wird auf Ebene O primär vom Bedürfnis nach Kontrolle und Orientierung gesteuert.",
      hint: "Hier wird nicht das Verhalten selbst beschrieben, sondern was es auf Schema-Ebene O antreibt.",
      whyRight: "Die Zuordnung des leitenden Grundbedürfnisses nach Kontrolle/Orientierung zu einer Bewältigungsstrategie gehört exakt ins Feld «Dahinterstehendes Bedürfnis (O)» in Kachel 4.",
      ranking: [
        {
          fieldId: "gb_kon",
          pct: 55,
          pro: "Es wird dasselbe Grundbedürfnis (Kontrolle/Orientierung) genannt wie in K7.",
          con: "K7 fragt nach der historischen Verletzung des Kontrollbedürfnisses in der Biografie; K4 ordnet der aktuellen O-Strategie ihr Zielbedürfnis zu."
        },
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "Die Aussage bezieht sich direkt auf seine Kontrollstrategie.",
          con: "Die Strategie selbst wird im Kontext vorausgesetzt; die Aussage benennt das steuernde Bedürfnis."
        }
      ],
      traps: {
        o_bs: "Das Kontrollieren ist die Strategie; die zentrale Aussage benennt das steuernde Bedürfnis dahinter (O-Bedürfnis).",
        gb_kon: "K7 fragt nach der biografischen Verletzung des Kontrollbedürfnisses; K4 ordnet das aktuell wirksame Grundbedürfnis der O-Strategie zu."
      }
    },
    {
      id: "kvt_o_bed_03",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Fabian (36 J., Eifersuchtskontrolle). Auf O-Ebene setzt er kontrollierendes Nachforschen und Treuebeweise ein.",
      statement: "Als treibende Motive hinter dieser Strategie wirken auf O-Ebene das Bedürfnis nach sicherer Bindung sowie nach Kontrolle und Orientierung.",
      hint: "Achte auf die Prüfungsfrage auf Folie 13: «Bewältigungsstrategie + dahinterstehendes Grundbedürfnis».",
      whyRight: "Bindung sowie Kontrolle/Orientierung als treibende Motive hinter der Bewältigungsstrategie gehören direkt in K4 «Bedürfnis (O)».",
      ranking: [
        {
          fieldId: "gb_bin",
          pct: 55,
          pro: "Bindung ist zentrales Thema – man könnte an K7 denken.",
          con: "Es wird keine frühkindliche Bindungsverletzung aus der Anamnese (K7) genannt, sondern das aktuell antreibende Bedürfnis in der Organismusvariable O (K4)."
        },
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "Die Aussage knüpft an Fabians Nachforschungsstrategie an.",
          con: "Inhaltlich werden explizit die dahinterstehenden Grundbedürfnisse bestimmt."
        }
      ],
      traps: {
        o_bs: "Die Aussage erklärt ausdrücklich die dahinterstehenden Grundbedürfnisse (Bindung & Kontrolle/Orientierung), nicht primär das sichtbare Verhalten.",
        gb_bin: "Hier wird keine frühkindliche Bindungsverletzung aus der Anamnese (K7) genannt, sondern das aktuell antreibende Bedürfnis in der Organismusvariable O (K4)."
      }
    },
    {
      id: "kvt_o_bed_04",
      fieldId: "o_bed",
      difficulty: "direkt",
      context: "Marco (39 J., Impulsive Wutausbrüche). Seine Bewältigungsstrategie in O ist sofortiges lautes Gegenangreifen.",
      statement: "Auf Ebene der Organismusvariable versucht er dadurch vor allem sein Bedürfnis nach Kontrolle/Orientierung und nach Autonomie zu schützen.",
      hint: "Vergleiche mit Folie 13 («agierendes Verhalten -> Bedürfnis nach Kontrolle/Orientierung und Autonomie»).",
      whyRight: "Die funktionale Rückführung von agierendem Verhalten auf die geschützten Grundbedürfnisse Kontrolle/Orientierung und Autonomie gehört genau ins Feld «Bedürfnis (O)» in Kachel 4.",
      ranking: [
        {
          fieldId: "gb_aut",
          pct: 50,
          pro: "Autonomie (neben Kontrolle) ist auch ein Feld in K7.",
          con: "K7 analysiert biografische Verletzungen; K4 benennt das aktuell durch die O-Strategie geschützte Bedürfnis."
        },
        {
          fieldId: "o_bs",
          pct: 35,
          pro: "Die Aussage erklärt die Funktion seines Gegenangriffs.",
          con: "Der Gegenangriff steht im Kontext – klassifiziert wird das geschützte Bedürfnis in O."
        }
      ],
      traps: {
        o_bs: "Das Gegenangreifen dient nur als Bezugspunkt; das zu klassifizierende Kernelement sind die dahinterstehenden Grundbedürfnisse (Kontrolle/Orientierung & Autonomie).",
        gb_aut: "K7 analysiert die biografische Entstehung/Verletzung; K4 benennt das aktuell durch die O-Strategie geschützte Bedürfnis."
      }
    },
    {
      id: "kvt_o_bed_05",
      fieldId: "o_bed",
      difficulty: "ableiten",
      context: "Nadia (34 J., Soziale Ängste im Berufsalltag). Ihre Bewältigungsstrategie besteht darin, spontane Wortmeldungen zu meiden und Texte bis spät in die Nacht zu perfektionieren.",
      statement: "Innerlich versucht sie damit vor allem, ihr Erleben von eigenem Wert und Vorhersagbarkeit aufrechtzuerhalten.",
      hint: "Welches Element von K4 muss hier aus «Erleben von eigenem Wert und Vorhersagbarkeit» abgeleitet werden?",
      whyRight: "Aus dem Ringen um eigenen Wert und Vorhersagbarkeit hinter ihrer Vermeidungsstrategie lassen sich die dahinterstehenden O-Grundbedürfnisse nach Selbstwert und Kontrolle/Orientierung ableiten (K4 Bedürfnis in O).",
      ranking: [
        {
          fieldId: "o_bs",
          pct: 50,
          pro: "Im Fallzusammenhang steht das Motiv unmittelbar neben ihrer Strategie des Meidens und Perfektionierens.",
          con: "Da die Strategien im Kontext stehen, zielt der Zielsatz rein auf das innere Motiv dahinter (Selbstwert & Kontrolle/Orientierung = O-Bedürfnis)."
        },
        {
          fieldId: "gb_sw",
          pct: 45,
          pro: "«Eigener Wert» verweist thematisch auf das Grundbedürfnis Selbstwert.",
          con: "Hier wird keine biografische Verletzung (K7), sondern die aktuelle Schutzfunktion auf Ebene O (K4) beschrieben."
        }
      ],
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
      context: "David (19 J., Exzessives Online-Gaming). Seine Rückzugsstrategie in O besteht in nächtlichen Gilden-Raids.",
      statement: "Im Kern sucht er damit genau das, was ihm im Alltag fehlt: das Gefühl, dazuzugehören, wirksam steuern zu können und für seine Leistung geschätzt zu werden.",
      hint: "Leite ab: Welche psychischen Grundbedürfnisse stehen hier hinter seinem aktuellen Bewältigungsmuster?",
      whyRight: "Dazugehören (Bindung), wirksam steuern (Kontrolle/Orientierung) und geschätzt werden (Selbstwert) sind die dahinterstehenden Grundbedürfnisse auf Ebene O, die Davids Gaming-Strategie speisen (K4 Bedürfnis in O).",
      ranking: [
        {
          fieldId: "c_li_p",
          pct: 50,
          pro: "In der C-Matrix kann Kompetenz- und Zugehörigkeitserleben auch als langfristiger innerer Gewinn auftauchen.",
          con: "«Im Kern sucht er damit...» benennt jedoch nicht die eingetretene Folge, sondern die zugrunde liegenden Zielbedürfnisse (Bindung, Kontrolle, Selbstwert) hinter der O-Strategie."
        },
        {
          fieldId: "gb_sw",
          pct: 40,
          pro: "Selbstwert und Bindung sind Grundbedürfnisse aus dem Grawe-Modell.",
          con: "K7 fragt nach der biografischen Verletzung; K4 fragt, welche Bedürfnisse durch die heutige O-Strategie befriedigt werden sollen."
        }
      ],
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
      context: "Timon (15 J., Leistungsdruck im Gymnasium). Als O-Bewältigungsstrategie paukt er nächtelang bis zur Erschöpfung.",
      statement: "Tief darunter liegt der stille Wunsch, durch Bestnoten die emotionale Nähe der Eltern zu sichern und sich überhaupt als genügend erleben zu dürfen.",
      hint: "Was liegt «tief unter» der Bewältigungsstrategie – eine Grundannahme, ein Umweltfaktor oder das dahinterstehende Grundbedürfnis in O?",
      whyRight: "Der Wunsch nach emotionaler Nähe (Bindung) und nach dem Gefühl zu genügen (Selbstwert) benennt exakt die dahinterstehenden Grundbedürfnisse hinter Timons Leistungsstrategie (K4 Bedürfnis in O).",
      ranking: [
        {
          fieldId: "o_ga",
          pct: 45,
          pro: "Der Gedanke erinnert nahe an die Grundannahme «Nur mit Bestnoten werde ich geliebt».",
          con: "Es wird jedoch keine kognitive Wenn-Dann-Regel zitiert, sondern die darunterliegende Bedürfnisebene (Bindung & Selbstwert in O)."
        },
        {
          fieldId: "gb_bin",
          pct: 45,
          pro: "Emotionale Nähe der Eltern verweist stark auf das Thema Bindung.",
          con: "Hier wird keine biografische Verletzungsepisode (K7), sondern das aktuell handlungsleitende Zielbedürfnis hinter der O-Strategie (K4) beschrieben."
        }
      ],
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
      context: "Alina (27 J., Impulsives Online-Shopping). Ihre Bewältigungsstrategie auf O-Ebene ist nächtliches Bestellen bei Ohnmachtsgefühlen.",
      statement: "Im Kern dient ihr dieses Muster dem Versuch, wieder das Gefühl von Eigenständigkeit und innerer Steuerbarkeit herzustellen.",
      hint: "Abgrenzung zu C und O-Strategie: Welche beiden Grundbedürfnisse schimmern hinter «Eigenständigkeit und innerer Steuerbarkeit» durch?",
      whyRight: "Eigenständigkeit (Autonomie) und innere Steuerbarkeit (Kontrolle/Orientierung) sind die zentralen psychischen Grundbedürfnisse hinter Alinas Shopping-Bewältigungsstrategie (K4 Bedürfnis in O).",
      ranking: [
        {
          fieldId: "c_ki_p",
          pct: 50,
          pro: "Das Erleben von Steuerbarkeit kann direkt nach dem Bestellklick auch kurzfristig verstärkend wirken (C kurz intern +).",
          con: "«Im Kern dient ihr dieses Muster dem Versuch...» formuliert jedoch nicht die akute Einzelfolge, sondern die übergeordneten psychischen Grundbedürfnisse (Autonomie & Kontrolle) auf Ebene O."
        },
        {
          fieldId: "gb_aut",
          pct: 40,
          pro: "Eigenständigkeit entspricht dem Grundbedürfnis Autonomie.",
          con: "K7 beschreibt historische Verletzungen; K4 ordnet der aktuellen O-Strategie das leitende Zielbedürfnis zu."
        }
      ],
      traps: {
        c_ki_p: "Während C kurz intern + den unmittelbaren Spannungsabfall nach einem Klick erfasst, benennt diese Aussage die überdauernden Grundbedürfnisse (Autonomie & Kontrolle/Orientierung) hinter dem Muster auf O-Ebene.",
        o_bs: "Die Aussage beantwortet nicht das Wie (Strategie), sondern das Wozu auf Bedürfnisebene (Autonomie & Kontrolle in O).",
        gb_kon: "K7 betrachtet biografische Verletzungen; K4 ordnet der aktuellen O-Strategie das leitende Grundbedürfnis zu."
      }
    }
  ];
})();
