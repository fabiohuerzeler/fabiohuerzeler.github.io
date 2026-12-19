/* ICD-10 Voll-Diagnostik (F00–F99) — Globale Symptom-, Zeit-, Ausschluss- & Komorbiditäts-Matrix (de-CH) */
(function () {
  window.ICD10_FULL_DATA = window.ICD10_FULL_DATA || {
    blocks: [],
    substances: [],
    disorders: []
  };

  /* 1. Diagnosefreie, mehrstufige Befund- & Symptom-Taxonomie (AMDP- & Selbstbericht-orientiert, ohne ICD-Codes/Diagnose-Priming) */
  var CRITERIA_TREE = [
    {
      id: "dom_affekt",
      title: "🎭 Stimmung, Affekt, Angst & Antrieb",
      subtitle: "Niedergeschlagenheit, Hochstimmung, Ängste, Sorgen & Affektausdruck",
      color: "#2563EB",
      openDefault: true,
      subgroups: [
        {
          id: "sg_mood_low",
          title: "Gedrückte Stimmung, Freudlosigkeit & Antriebsmangel",
          items: [
            { id: "f3_mood", label: "Anhaltend gedrückte, traurige oder niedergeschlagene Stimmung", hint: "Meiste Zeit des Tages, fast täglich und kaum durch äussere Umstände aufhellbar" },
            { id: "f3_anhed", label: "Interessenverlust und Freudlosigkeit (Anhedonie)", hint: "Aktivitäten, Hobbys oder Kontakte, die sonst Freude bereiten, lassen emotional kalt" },
            { id: "f3_energ", label: "Verminderter Antrieb und gesteigerte Ermüdbarkeit", hint: "Rasche Erschöpfung schon nach geringer Anstrengung, schwerfälliges In-Gang-Kommen" },
            { id: "f3_add_cog", label: "Konzentrationsmangel, Selbstwertverlust, Schuldgefühle oder Pessimismus", hint: "Selbstzweifel, Gefühl der Wertlosigkeit, übertriebene Selbstvorwürfe, düstere Zukunftssicht" },
            { id: "f3_sev_imp", label: "Schwere Alltagsunfähigkeit (Beruf/Haushalt kaum fortführbar)", hint: "Tägliche Aufgaben, Arbeit oder soziale Kontakte sind kaum noch oder gar nicht mehr möglich" },
            { id: "f3_chron_mild", label: "Über Jahre anhaltende leichte Verstimmung oder leichte Höhen & Tiefs", hint: "Langjährig gedrückte Grundstimmung oder wiederkehrende milde Stimmungsschwankungen" },
            { id: "f4_mixad", label: "Gleichzeitige leichte Ängstlichkeit und leichte Niedergeschlagenheit", hint: "Beide Gefühlsbereiche bestehen nebeneinander, ohne dass einer klar überwiegt" },
            { id: "f3_suic", label: "Suizidgedanken, Lebensüberdruss, Selbstverletzung oder Suizidhandlungen", hint: "Todeswünsche, konkrete Suizidpläne oder wiederholtes absichtliches Selbstverletzen" }
          ]
        },
        {
          id: "sg_mood_high",
          title: "Gehobene/gereizte Stimmung, Steigerung & Mischzustände",
          items: [
            { id: "f3_hypo", label: "Anhaltend leicht gehobene oder gereizte Stimmung mit erhöhter Energie", hint: "Gesteigerter Rededrang, Geselligkeit, reduzierter Schlafbedarf — Alltag bleibt noch intakt" },
            { id: "f3_mania", label: "Ausgeprägte Hochstimmung/Gereiztheit mit Ideenflucht & Enthemmung", hint: "Massiver Rededrang, kaum Schlafbedarf, Grössenideen, riskantes Verhalten, deutlicher Funktionsbruch" },
            { id: "f3_mixed", label: "Gleichzeitige oder rasch wechselnde gegensätzliche Stimmungspole", hint: "Starker Antrieb/Gereiztheit treten parallel oder im Stundenwechsel mit tiefer Verzweiflung auf" }
          ]
        },
        {
          id: "sg_anx",
          title: "Angst, Panik, Sorgen & Vermeidung",
          subgroups: [
            {
              id: "sg_anx_pan",
              title: "Akute Angstanfälle & diffuse Sorgen",
              items: [
                { id: "f4_panic", label: "Plötzliche, unvorhersehbare Angstanfälle mit starken Körperzeichen", hint: "Aus dem Nichts: Herzrasen, Atemnot, Brustenge, Schwindel, Zittern, Todes- oder Kontrollverlustangst" },
                { id: "f4_gas", label: "Anhaltende, frei flottierende Sorgen mit Anspannung und Unruhe", hint: "Ständiges Sich-Sorgen über Alltagsthemen, Muskelspannung, Nervosität, vegetative Übererregung" }
              ]
            },
            {
              id: "sg_anx_situ",
              title: "Situations-, Objekt- & Trennungsängste",
              items: [
                { id: "f4_agora", label: "Angst und Vermeidung von Menschenmengen, öffentlichen Plätzen oder Reisen", hint: "Furcht, nicht rasch fliehen oder keine Hilfe erreichen zu können (ÖV, Geschäfte, allein unterwegs)" },
                { id: "f4_socph", label: "Angst vor kritischer Bewertung oder Blamage in sozialen Situationen", hint: "Furcht im Mittelpunkt zu stehen, Erröten, Zittern, Übelkeit oder Vermeidung sozialer Begegnungen" },
                { id: "f4_specph", label: "Isolierte, starke Angst vor einem konkreten Objekt oder einer Situation", hint: "Sofortige Angstreaktion und Vermeidung (z.B. Tiere, Höhe, Blut/Spritzen, Fliegen, enge Räume)" },
                { id: "f9_sep", label: "Aussergewöhnlich starke Trennungsangst von engen Bezugspersonen im Kindesalter", hint: "Heftige Angst vor Trennung oder Verlust der Eltern, z.B. anhaltende Schul- oder Schlafverweigerung" }
              ]
            }
          ]
        },
        {
          id: "sg_aff_expr",
          title: "Affektausdruck & emotionale Schwingungsfähigkeit",
          items: [
            { id: "f2_neg", label: "Affektverflachung, Interessenlosigkeit, Sprachverarmung und Rückzug", hint: "Verminderte Mimik/Gestik, verarmte Sprache, Antriebsverlust und Rückzug aus Beziehungen" },
            { id: "f2_heb", label: "Läppischer, unpassender Affekt mit Kichern, Manierismen & ziellosem Handeln", hint: "Unangemessene emotionale Reaktionen, Grimassieren, oberflächliches Kichern, fehlende Zielrichtung" }
          ]
        }
      ]
    },
    {
      id: "dom_denken",
      title: "💭 Denken, Wahrnehmung & Realitätsbezug",
      subtitle: "Denkablauf, aufdringliche Gedanken, Überzeugungen, Sinnestäuschungen & Entfremdung",
      color: "#DC2626",
      openDefault: false,
      subgroups: [
        {
          id: "sg_formal",
          title: "Denkablauf & Erleben der eigenen Gedankengrenzen",
          items: [
            { id: "f2_formal", label: "Zerfahrenheit, Gedankenabreissen, Danebenreden oder Wortneubildungen", hint: "Sprachlicher Zusammenhang geht verloren, Sätze brechen ab oder bleiben schwer verständlich" },
            { id: "f2_ich", label: "Fremdbeeinflussung eigener Gedanken (Lautwerden, Eingebung, Entzug, Ausbreitung)", hint: "Gefühl, eigene Gedanken seien hörbar, von aussen eingegeben, entzogen oder für andere zugänglich" }
          ]
        },
        {
          id: "sg_zwang",
          title: "Aufdringliche Gedanken & sich wiederholende Rituale",
          items: [
            { id: "f4_obs", label: "Aufdringliche, als quälend und unsinnig erlebte Gedanken oder Grübeln", hint: "Wiederkehrende unerwünschte Vorstellungen/Impulse, gegen die innerer Widerstand geleistet wird" },
            { id: "f4_comp", label: "Wiederholte, stereotype Handlungen oder Rituale (Waschen, Kontrollieren, Ordnen)", hint: "Drang, Handlungen nach starren Regeln auszuführen, um Unbehagen oder befürchtetes Unheil abzuwenden" }
          ]
        },
        {
          id: "sg_wahn",
          title: "Unkorrigierbare Überzeugungen & Realitätsverkennung",
          items: [
            { id: "f2_ctrl", label: "Gefühl des Gemachten/Kontrolliertwerdens oder eigenartige Bedeutungszuschreibung", hint: "Bewegungen, Gefühle oder Impulse wirken fremdgesteuert; neutrale Wahrnehmungen erhalten zwingende Sonderbedeutung" },
            { id: "f2_delus", label: "Feste Verfolgungs-, Beziehungs-, Eifersuchts- oder Grössenüberzeugungen", hint: "Unerschütterliche Gewissheit trotz gegenteiliger Belege (z.B. beobachtet, bedroht oder besonders auserwählt zu sein)" },
            { id: "f2_bizarre", label: "Kulturell völlig unmögliche oder physikalisch ausgeschlossene Überzeugungen", hint: "Überzeugungen jenseits jeder realen Möglichkeit (z.B. Wetter kontrollieren, Kontakt zu fremden Welten)" },
            { id: "f3_dep_psy", label: "Schwere Schuld-, Verarmungs- oder Katastrophenüberzeugungen", hint: "Unkorrigierbare Überzeugung völliger Schuld, finanziellen Ruins oder unmittelbar drohenden Unheils" },
            { id: "f2_folie", label: "Geteilte unkorrigierbare Überzeugung mit einer eng verbundenen Bezugsperson", hint: "Zwei eng isoliert lebende Personen teilen dieselbe realitätsferne Überzeugung" },
            { id: "f2_styp", label: "Überdauernde Exzentrik, magisches Denken, Misstrauen & eigenartige Wahrnehmungen", hint: "Sonderbares Erscheinungsbild, ungewöhnliche Überzeugungen (Telepathie, sechster Sinn) ohne dauerhafte floride Realitätsverkennung" }
          ]
        },
        {
          id: "sg_wahrn",
          title: "Sinnestäuschungen & gekoppelte Zustände",
          items: [
            { id: "f2_voices", label: "Hören kommentierender oder miteinander sprechender Stimmen", hint: "Stimmen ohne äussere Schallquelle, die Handlungen laufend kommentieren oder über die Person diskutieren" },
            { id: "f2_hall", label: "Anhaltende Sinnestäuschungen in beliebiger Sinnesmodalität", hint: "Hören, Sehen, Riechen, Schmecken oder körperliches Spüren ohne äusseren Reiz" },
            { id: "f2_poly", label: "Rasch von Stunde zu Stunde oder Tag zu Tag wechselnde Sinnestäuschungen & Überzeugungen", hint: "Hochdynamisches, rasch umschlagendes Bild mit stark schwankender affektiver Beteiligung" },
            { id: "f2_saff", label: "Gleichzeitig ausgeprägte Sinnestäuschungen/Realitätsverkennung UND starke Stimmungspole", hint: "Beide Symptombereiche treten innerhalb derselben Phase deutlich ausgeprägt nebeneinander auf" }
          ]
        },
        {
          id: "sg_entfr",
          title: "Entfremdungserleben & Abspaltung (Dissoziation)",
          items: [
            { id: "f4_dpdr", label: "Unwirklichkeits- oder Entfremdungsgefühl gegenüber sich selbst oder der Umwelt", hint: "Gefühl, wie im Film, hinter Glas oder wie fremdgesteuert zu sein — bei voller Einsicht, dass es nur ein Gefühl ist" },
            { id: "f4_diss_mem", label: "Umschriebene Erinnerungslücke, plötzliches Wegreisen oder bewegungslose Erstarrung", hint: "Verlust von Erinnerungen an belastende Ereignisse, unerwartetes Fortgehen oder fehlende Reaktion auf Ansprache" },
            { id: "f4_diss_id", label: "Vorbeireden oder Wechsel getrennter Identitätszustände mit Erinnerungslücken", hint: "Auffallend knapp danebenliegende Antworten oder deutlich voneinander getrennte Erlebens-/Verhaltenszustände" }
          ]
        }
      ]
    },
    {
      id: "dom_kogn",
      title: "🧠 Bewusstsein, Kognition, Sprache & Entwicklung",
      subtitle: "Orientierung, Gedächtnis, Aufmerksamkeit, Intelligenz, Sprache & Frühentwicklung",
      color: "#7C3AED",
      openDefault: false,
      subgroups: [
        {
          id: "sg_bewusst",
          title: "Bewusstseinsklarheit, Orientierung & Tagesfluktuation",
          items: [
            { id: "x_delir_consc", label: "Bewusstseinstrübung und akute Desorientiertheit", hint: "Eingeschränkte Klarheit/Wachheit, Verwirrtheit bezüglich Zeit, Ort oder Situation" },
            { id: "f0_fluct", label: "Rascher Beginn mit stark schwankendem Tagesverlauf & Schlaf-Wach-Umkehr", hint: "Symptome wechseln über den Tag hinweg stark, typischerweise abends/nachts deutlich verschlechtert" }
          ]
        },
        {
          id: "sg_gedaecht",
          title: "Gedächtnis, höhere Hirnleistungen & Alltagskompetenz",
          items: [
            { id: "f0_mem", label: "Zunehmende Gedächtnisabnahme (v.a. Neugedächtnis) & kognitive Einbussen", hint: "Vergessen neuer Informationen, nachlassende Urteils-, Planungs- oder Informationsverarbeitungsfähigkeit" },
            { id: "f0_mci", label: "Objektive leichte Gedächtnis-/Konzentrationsschwäche bei erhaltenem Alltag", hint: "Testpsychologisch fassbare leichte kognitive Einbussen ohne umfassenden Verlust der Selbstständigkeit" },
            { id: "f0_adl", label: "Verlust alltäglicher Selbstständigkeit + Veränderung von Affekt oder Sozialverhalten", hint: "Zunehmende Hilfe nötig bei Ankleiden, Haushalt, Finanzen; Reizbarkeit, Apathie oder Vergröberung" },
            { id: "f0_amnes", label: "Isolierte Merkfähigkeitsstörung mit Ausfüllen von Erinnerungslücken", hint: "Neues kann kaum behalten werden, häufig verbunden mit Konfabulationen, bei sonst erhaltenem Denken" },
            { id: "f0_cort", label: "Frühe Ausfälle von Sprache, Handlungsplanung oder Schreiben im mittleren Alter", hint: "Wortfindungsstörungen, Ungeschicklichkeit bei vertrauten Handlungen oder Schreibverlust vor dem 65. Lebensjahr" },
            { id: "f0_front", label: "Frühe soziale Enthemmung, Taktlosigkeit oder Wesensänderung", hint: "Verlust sozialer Hemmungen, unangemessene Scherzhaftigkeit, Abstumpfung oder Antriebsverlust" }
          ]
        },
        {
          id: "sg_aufm_entw",
          title: "Aufmerksamkeit, Intelligenz, Sprache & soziale Entwicklung",
          items: [
            { id: "f9_adhd", label: "Situationsübergreifende Unaufmerksamkeit, motorische Unruhe & Impulsivität seit Kindheit", hint: "Leichte Ablenkbarkeit, vorzeitiger Aufgabenabbruch, ständiges Zappeln/Umherlaufen, Hineinplatzen in ≥ 2 Lebensbereichen" },
            { id: "f7_iq", label: "Deutlich verminderte geistige Leistungsfähigkeit & Alltagskompetenzen seit Kindheit", hint: "Anhaltende globale Entwicklungs- und Lernbeeinträchtigung (kognitiv, sprachlich, sozial und praktisch)" },
            { id: "f8_lang", label: "Umschriebene Sprach- oder Artikulationsverzögerung bei normaler sonstiger Entwicklung", hint: "Verzögerter Spracherwerb, Aussprachefehler oder Sprachverständnisprobleme bei guter nonverbaler Leistung" },
            { id: "f8_sch", label: "Isolierte ausgeprägte Lese-, Rechtschreib- oder Rechenschwäche", hint: "Deutliche schulische Teilleistungsprobleme trotz normaler allgemeiner Intelligenz und ausreichender Beschulung" },
            { id: "f8_mot", label: "Ausgeprägte motorische Koordinationsschwäche und Ungeschicklichkeit", hint: "Deutliche Schwierigkeiten beim Balancieren, Ballfangen, Schreiben, Basteln oder Schuhebinden" },
            { id: "f8_aut", label: "Besonderheiten in sozialer Gegenseitigkeit, Kommunikation & engen Sonderinteressen", hint: "Erschwertes Lesen sozialer Signale/Blickkontakt, starre Routinen, wiederkehrende Stereotypien" },
            { id: "f8_asp", label: "Soziale Interaktionsbesonderheiten & enge Sonderinteressen ohne frühe Sprachverzögerung", hint: "Auffällige soziale Gegenseitigkeit und intensive Spezialinteressen bei altersgerechter Sprachentwicklung" },
            { id: "f8_reg", label: "Verlust bereits erworbener Hand-, Sprach- oder Spielfertigkeiten nach normalem Start", hint: "Deutlicher Rückschritt zuvor normal entwickelter Fähigkeiten (z.B. Verlust gezielter Handbewegungen/Sprache)" },
            { id: "f9_stut", label: "Redeflussstörungen (Stottern/Poltern), stereotype Bewegungen oder reine Unaufmerksamkeit", hint: "Häufiges Stocken/Wiederholen von Silben, überhastetes Sprechen oder rhythmische Bewegungen ohne soziale Störung" },
            { id: "f9_mut", label: "Verlässliches Sprechen in vertrautem Umfeld, aber konsequentes Schweigen in bestimmten Situationen", hint: "Sprachfähigkeit ist voll vorhanden, wird aber z.B. in Schule oder gegenüber Fremden anhaltend blockiert" }
          ]
        }
      ]
    },
    {
      id: "dom_koerper",
      title: "🩺 Körper, Schlaf, Essen, Motorik & Vegetativum",
      subtitle: "Schlaf, Essverhalten, Körperbeschwerden, Schmerz, Erschöpfung, Motorik & Sexualität",
      color: "#0D9488",
      openDefault: false,
      subgroups: [
        {
          id: "sg_sleep",
          title: "Schlaf-Wach-Verhalten & nächtliche Phänomene",
          items: [
            { id: "f3_sleep_app", label: "Schlafstörungen und/oder Appetit- bzw. Gewichtsverlust", hint: "Schlechtes Ein-/Durchschlafen oder deutliche Veränderung von Hunger und Körpergewicht" },
            { id: "f5_insom", label: "Anhaltende Ein- oder Durchschlafstörung (≥ 3×/Woche) mit starker Besorgnis", hint: "Übermässiges Kreisen um die Schlaflosigkeit und spürbare Erschöpfung oder Leistungseinbusse am Tag" },
            { id: "f5_hyper", label: "Ausgeprägte Tagesschläfrigkeit, Schlafanfälle oder erschwertes Aufwachen", hint: "Starkes Schlafbedürfnis tagsüber trotz ausreichender Nachtschlafdauer" },
            { id: "f5_circ", label: "Dauerhaft verschobener oder umgekehrter Tag-Nacht-Schlafrhythmus", hint: "Innerer Schlafrhythmus weicht anhaltend von den sozialen/beruflichen Schlafzeiten ab" },
            { id: "f5_para", label: "Schlafwandeln, nächtliches panisches Aufschrecken oder wiederkehrende Albträume", hint: "Nächtliches Umhergehen, plötzliches Aufschreien ohne Erinnerung oder wiederholtes Erwachen aus lebhaften Angstträumen" }
          ]
        },
        {
          id: "sg_eat",
          title: "Essverhalten, Körperbild & Ausscheidung",
          items: [
            { id: "f5_anor", label: "Aktiv herbeigeführtes deutliches Untergewicht, Körperschemastörung & Gewichtsfurcht", hint: "Ausgeprägtes Untergewicht, Angst vor Zunahme trotz Magerkeit, häufig hormonelle Veränderungen/Ausbleiben der Periode" },
            { id: "f5_bul", label: "Wiederholte Essanfälle mit Kontrollverlust und Gegenmassnahmen", hint: "Verschlingen grosser Nahrungsmengen gefolgt von Erbrechen, Abführmitteln, Fasten oder extremem Sport" },
            { id: "f9_feed", label: "Anhaltende Nahrungsverweigerung im Kleinkindalter oder Essen ungeniessbarer Dinge", hint: "Ausgeprägte Fütterprobleme ohne organische Ursache oder wiederholtes Essen von Erde, Papier, Farbe" },
            { id: "f9_elim", label: "Wiederholtes unwillkürliches Einnässen oder Einkoten nach dem Kleinkindalter", hint: "Unfreiwilliges oder absichtliches Einnässen/Einkoten ohne körperliche Ursache" }
          ]
        },
        {
          id: "sg_somat",
          title: "Körperbeschwerden, Schmerz, Erschöpfung & Vegetativum",
          items: [
            { id: "f3_som", label: "Vegetativ-körperliche Begleitsymptome (Morgentief, Früherwachen ≥ 2 Std., Libidoverlust)", hint: "Deutliche Tagesschwankung, frühmorgendliches Erwachen, sichtbare Hemmung oder Unruhe, Appetit-/Gewichtsverlust" },
            { id: "f4_somat", label: "Viele wechselnde körperliche Beschwerden ohne Befund + Zweifel an ärztlicher Entwarnung", hint: "Vielfältige, wechselnde Organbeschwerden über längere Zeit trotz wiederholter unauffälliger Abklärungen" },
            { id: "f4_hypo", label: "Hartnäckige Überzeugung einer schweren Krankheit oder körperlichen Entstellung", hint: "Anhaltende Angst/Überzeugung trotz normaler Befunde; normale Körperempfindungen werden bedrohlich gedeutet" },
            { id: "f4_auton", label: "Vegetative Beschwerden fixiert auf ein einzelnes Organsystem", hint: "Herzklopfen, Schwitzen, Zittern, Magen-Darm-Beschwerden oder Luftnot bezogen auf Herz, Magen, Darm oder Atmung" },
            { id: "f4_pain", label: "Langanhaltender, schwerer, medizinisch nicht voll erklärbarer Schmerz", hint: "Quälender Schmerz im Zusammenhang mit emotionalen Konflikten oder psychosozialen Belastungen" },
            { id: "f4_neura", label: "Quälende geistige oder körperliche Erschöpfbarkeit ohne Erholung durch Ruhe", hint: "Rasche Ermüdung nach minimaler Anstrengung, Muskelschmerzen, Schwindel, Reizbarkeit und Schlafprobleme" },
            { id: "f5_f54", label: "Nachgewiesene körperliche Erkrankung, stark durch psychische Faktoren beeinflusst", hint: "Körperliche Befunde (z.B. Atemwege, Magen-Darm, Haut) verschlechtern sich eindeutig bei psychischer Belastung" },
            { id: "f5_sex", label: "Anhaltende Beeinträchtigung sexuellen Verlangens, Erregung, Orgasmus oder Schmerz", hint: "Ausbleibende Libido, Erektions-/Lubrikationsprobleme, vorzeitiger/ausbleibender Orgasmus oder Verkrampfung ohne Organbefund" }
          ]
        },
        {
          id: "sg_motor",
          title: "Psychomotorik, neurologisch anmutende Ausfälle & Tics",
          items: [
            { id: "f2_catat", label: "Erstarrung, Schweigen, aktiver Widerstand, Haltungsstereotypien oder plötzliche Erregung", hint: "Wechsel zwischen Bewegungslosigkeit/Verharren in ungewöhnlichen Positionen und sinnloser motorischer Erregung" },
            { id: "f4_diss_mot", label: "Plötzliche Lähmung, Stimmverlust, Krampfanfälle oder Gefühlsausfälle ohne Organbefund", hint: "Ausfälle von Bewegung, Stimme oder Sensibilität, die nicht mit neurologischen Bahnen vereinbar sind" },
            { id: "f9_tic", label: "Unwillkürliche, rasche, wiederkehrende motorische Zuckungen und/oder vokale Laute", hint: "Plötzliches Blinzeln, Kopfschütteln, Grimassieren, Räuspern, Schniefen oder Ausstossen von Lauten/Wörtern" }
          ]
        }
      ]
    },
    {
      id: "dom_beziehung",
      title: "🤝 Persönlichkeit, Beziehungen, Verhalten & Impulse",
      subtitle: "Überdauernde Interaktionsmuster, Selbstbild, Bindung, Regelverstösse & Impulskontrolle",
      color: "#9333EA",
      openDefault: false,
      subgroups: [
        {
          id: "sg_pers_base",
          title: "Überdauerndes Grundmuster vs. spätere Wesensänderung",
          items: [
            { id: "f6_base", label: "Seit Jugend durchgängiges, unflexibles Erlebens- und Verhaltensmuster", hint: "Betrifft mehrere Bereiche (Affekt, Impulskontrolle, Wahrnehmung, Beziehungen) über verschiedenste Situationen hinweg" },
            { id: "f6_chg", label: "Dauerhafte Wesensveränderung erst im Erwachsenenalter nach Extrembelastung oder Krankheit", hint: "Zuvor unauffällige Persönlichkeit verändert sich anhaltend (z.B. feindselig-misstrauisch, Rückzug, chronische Anspannung)" }
          ]
        },
        {
          id: "sg_pers_social",
          title: "Misstrauen, Rückzug, Unterordnung & Bindungsverhalten",
          items: [
            { id: "f6_para", label: "Durchgängiges Misstrauen, Nachtragendsein, Streitsucht & feindselige Deutungen", hint: "Neutrale oder freundliche Handlungen anderer werden rasch als abwertend, feindselig oder verräterisch erlebt" },
            { id: "f6_schiz", label: "Emotionale Kühle, Einzelgängertendenz & kaum Wunsch nach engen Beziehungen", hint: "Wenig Genussfähigkeit, Gleichgültigkeit gegenüber Lob oder Kritik, starke Bevorzugung einsamer Aktivitäten" },
            { id: "f6_avoi", label: "Minderwertigkeitsgefühl, starke Angst vor Kritik/Ablehnung & Rückzug trotz Nähe-Wunsch", hint: "Vermeidung beruflicher oder sozialer Kontakte aus Angst vor Beschämung, obwohl Sehnsucht nach Akzeptanz besteht" },
            { id: "f6_dep", label: "Passive Unterordnung, Abgeben von Entscheidungen & starke Angst vor Alleinsein", hint: "Eigene Bedürfnisse werden zurückgestellt, starke Hilflosigkeit und Verlassensangst beim Alleinsein" },
            { id: "f9_att_inh", label: "Stark gehemmtes, überwachsames oder widersprüchliches Kontaktverhalten im Kleinkindalter", hint: "Vermeidung oder Ambivalenz gegenüber Bezugspersonen nach schwerer Vernachlässigung oder Misshandlung" },
            { id: "f9_att_dis", label: "Distanzloses, wahllos freundliches Anklammern an fremde Personen im Kleinkindalter", hint: "Fehlende normale Fremdelgrenzen nach häufigen Bezugspersonenwechseln in den ersten Lebensjahren" }
          ]
        },
        {
          id: "sg_pers_emot",
          title: "Emotionale Instabilität, Dramatisierung, Perfektionismus & Selbstbild",
          items: [
            { id: "f6_imp", label: "Impulsives Handeln ohne Konsequenzdenken, rasche Wutausbrüche & launenhafte Stimmung", hint: "Heftige emotionale Entladungen besonders bei Kritik oder Behinderung eigener Impulse" },
            { id: "f6_bps", label: "Brüchiges Selbstbild, chronische innere Leere, Verlassensangst & instabile Beziehungen", hint: "Intensive aber krisenhafte Beziehungen, Verzweiflung bei drohendem Verlassenwerden, Selbstschädigung" },
            { id: "f6_hist", label: "Dramatisierung, Theatralik, rasche Beeinflussbarkeit & Bedürfnis im Mittelpunkt zu stehen", hint: "Übertriebener Gefühlsausdruck, oberflächliche wechselhafte Affekte, starke Suche nach Aufmerksamkeit" },
            { id: "f6_anan", label: "Starrer Perfektionismus, Pedanterie, Detailkontrolle & übermässige Entscheidungszweifel", hint: "Fixierung auf Regeln, Listen und Ordnung, Schwierigkeiten Aufgaben abzugeben, geringe Flexibilität" },
            { id: "f6_narc", label: "Überhöhtes Selbstbild, starkes Bewunderungsbedürfnis, geringe Einfühlung oder passiver Widerstand", hint: "Anspruchsdenken, Kränkbarkeit bei fehlender Anerkennung oder hartnäckiges verdecktes Aufschieben/Blockieren" }
          ]
        },
        {
          id: "sg_behav_imp",
          title: "Regelverstösse, Impulskontrolle & Sonderverhalten",
          items: [
            { id: "f6_diss", label: "Chronische Normverletzung, Herzlosigkeit, Aggression & fehlendes Schuldbewusstsein", hint: "Geringe Frustrationstoleranz, Verantwortungslosigkeit, mangelnde Empathie und fehlendes Lernen aus Konsequenzen" },
            { id: "f9_cd", label: "Anhaltend aggressives, bedrohliches oder schwer regelverletzendes Verhalten (Kindheit/Jugend)", hint: "Wiederholtes Schlagen, Einschüchtern, Stehlen, Zerstören von Eigentum, Weglaufen oder Schuleschwänzen" },
            { id: "f9_odd", label: "Häufiges aufsässiges, trotziges und provokantes Verhalten ohne schwere Gewalt", hint: "Anhaltendes Streiten mit Erwachsenen, aktive Regelverweigerung und rasche Gereiztheit" },
            { id: "f6_ic", label: "Wiederholtes Nicht-Widerstehen-Können von Impulsen (Spielen, Feuer, Stehlen, Haareausreissen)", hint: "Steigende innere Anspannung vor der Handlung, gefolgt von kurzfristiger Erleichterung während/nach der Ausführung" },
            { id: "f6_fact", label: "Absichtliches Erzeugen oder Vortäuschen von Symptomen ohne äusseren Anreiz", hint: "Wiederholtes Hervorrufen oder Darstellen körperlicher/psychischer Beschwerden zur Einnahme der Krankenrolle" },
            { id: "f6_para_sex", label: "Anhaltende ungewöhnliche sexuelle Impulse oder Handlungen mit Leidensdruck/Gefährdung", hint: "Wiederkehrende intensive sexuelle Fantasien oder Handlungen, die Betroffene belasten oder andere gefährden" },
            { id: "f6_gid", label: "Anhaltende Nichtübereinstimmung zwischen erlebtem und zugewiesenem Geschlecht", hint: "Dauerhafter Wunsch, als Angehörige:r des erlebten Geschlechts zu leben und anerkannt zu werden" }
          ]
        }
      ]
    },
    {
      id: "dom_substanz",
      title: "⚗️ Substanzen, Medikamente & Konsummuster",
      subtitle: "Akute Wirkung, Entzugszeichen, Kontrollverlust, Toleranz & Folgeschäden",
      color: "#EA580C",
      openDefault: false,
      showSubstancePicker: true,
      subgroups: [
        {
          id: "sg_sub_akut",
          title: "Akute Wirkung & Absetz-/Entzugszustand",
          items: [
            { id: "x_substance", label: "Aktuelle Substanzwirkung oder -entzug steht im Zusammenhang mit den Beschwerden", hint: "Symptome treten während oder unmittelbar nach Konsum bzw. nach Reduktion/Absetzen auf" },
            { id: "f1_intox", label: "Akuter Rausch mit veränderter Wahrnehmung, Bewusstsein, Affekt oder Verhalten", hint: "Vorübergehende Beeinträchtigung von Koordination, Urteilsvermögen, Stimmung oder Bewusstsein nach Einnahme" },
            { id: "f1_withd", label: "Körperliche Entzugszeichen nach Absetzen oder Reduktion", hint: "Zittern, starkes Schwitzen, Pulsanstieg, Übelkeit, Unruhe, Schlaflosigkeit nach Konsumpause" },
            { id: "f1_dt", label: "Schwerer Entzugszustand mit Verwirrtheit, Desorientiertheit & lebhaften Sinnestäuschungen", hint: "Akute Bewusstseinstrübung, motorische Unruhe, vegetatives Beben und eindrückliche optische/taktile Täuschungen" }
          ]
        },
        {
          id: "sg_sub_muster",
          title: "Konsummuster, Kontrollverlust & Folgeschäden",
          items: [
            { id: "f1_harm", label: "Dokumentierter körperlicher oder psychischer Gesundheitsschaden durch Konsum", hint: "Konkrete organische (z.B. Leber, Infektion) oder psychische Folgeschäden infolge des Konsums" },
            { id: "f1_crav", label: "Starkes Verlangen (Craving) oder Kontrollverlust bezüglich Beginn, Menge oder Ende", hint: "Kaum beherrschbarer Konsumdrang; es wird häufiger oder länger konsumiert als beabsichtigt" },
            { id: "f1_tol", label: "Toleranzentwicklung (Dosissteigerung) & Vernachlässigung anderer Interessen", hint: "Immer höhere Mengen nötig für gleiche Wirkung; Hobbys, Arbeit und Beziehungen treten in den Hintergrund" },
            { id: "f1_psy", label: "Sinnestäuschungen oder Realitätsverkennung während oder ≤ 2 Wochen nach Konsum", hint: "Stimmenhören, optische Täuschungen oder Verfolgungserleben in engem zeitlichem Zusammenhang mit Substanzkonsum" },
            { id: "f1_res", label: "Nachhallzustände (Flashbacks) oder anhaltender kognitiver/emotionaler Restzustand", hint: "Wiederaufleben früherer Rauscherlebnisse oder überdauernde Gedächtnis-/Wesensveränderungen nach Konsum" },
            { id: "f55_nondep", label: "Übermässige Einnahme nicht-abhängigkeitserzeugender Mittel", hint: "Anhaltender, schwer kontrollierbarer Gebrauch von z.B. Schmerzmitteln, Abführmitteln, Vitaminen oder Hormonen" }
          ]
        }
      ]
    },
    {
      id: "dom_kontext",
      title: "⚡ Auslöser, Belastungen & körperlich-organische Faktoren",
      subtitle: "Akute Ereignisse, Traumata, Lebensveränderungen, Wochenbett & medizinische Ursachen",
      color: "#0891B2",
      openDefault: false,
      subgroups: [
        {
          id: "sg_stress",
          title: "Psychosoziale Belastungen, Traumata & besondere Lebensphasen",
          items: [
            { id: "f4_asr", label: "Unmittelbare Betäubung, Einengung oder Schock direkt nach einer Extrembelastung", hint: "Beginn innerhalb von Minuten bis Stunden nach einem aussergewöhnlichen bedrohlichen Ereignis" },
            { id: "f4_ptsd", label: "Nach bedrohlichem Ereignis: Intrusionen/Alpträume, Vermeidung & Übererregbarkeit", hint: "Ungewolltes Wiedererleben (Bilder, Nachhallerinnerungen), Meiden von Auslösern, Schreckhaftigkeit, Wachsamkeit" },
            { id: "f4_adj", label: "Emotionale oder Verhaltensreaktion auf eine belastende Lebensveränderung", hint: "Beginn innert 1 Monats nach einschneidendem Ereignis (Trennung, Verlust, Konflikt, Umzug, Diagnose)" },
            { id: "c_puerp", label: "Beginn innerhalb von 6 Wochen nach einer Entbindung (Wochenbett)", hint: "Beschwerden entwickeln sich zeitnah nach Geburt eines Kindes" }
          ]
        },
        {
          id: "sg_somat_cause",
          title: "Körperliche / neurologische Erkrankungen & Kopfverletzungen",
          items: [
            { id: "x_organic", label: "Nachweisbare Hirn- oder körperliche Erkrankung als direkte Ursache der Beschwerden", hint: "Zeitlicher und ursächlicher Zusammenhang mit einer medizinischen, metabolischen oder zerebralen Erkrankung" },
            { id: "f0_vasc", label: "Stufenweise oder plötzliche Verschlechterung nach Durchblutungsstörung + fokale Zeichen", hint: "Vorgeschichte von Schlaganfall/TIA oder Bluthochdruck, ungleichmässige Ausfälle, neurologische Herdzeichen" },
            { id: "f0_neuro", label: "Bekannte spezifische neurologische oder systemische Grunderkrankung", hint: "z.B. extrapyramidale Bewegungsstörung, Chorea, rasch fortschreitende Myoklonien, schwere Infektion" },
            { id: "f0_sht", label: "Nach Kopfverletzung oder Hirnentzündung: Kopfschmerz, Schwindel, Erschöpfung, Reizbarkeit", hint: "Beschwerdebild entwickelt sich im direkten Anschluss an ein Schädel-Hirn-Trauma oder eine ZNS-Entzündung" }
          ]
        }
      ]
    },
    {
      id: "dom_zeit",
      title: "⏱️ Zeitdauer, Beginn & Vorgeschichte",
      subtitle: "Wie lange bestehen die Beschwerden, wann begannen sie erstmals, gab es frühere Phasen?",
      color: "#4F46E5",
      openDefault: true,
      subgroups: [
        {
          id: "sg_dauer",
          title: "Aktuelle Beschwerdedauer",
          items: [
            { id: "t_acute_days", label: "Sehr kurz / akut · Minuten bis max. 3–5 Tage", hint: "Rasch einsetzendes Zustandsbild von wenigen Stunden bis wenigen Tagen", isTime: true },
            { id: "t_few_days", label: "Mehrere Tage (ca. 4–13 Tage, unter 2 Wochen)", hint: "Länger als ein ganz flüchtiger Zustand, aber noch unter zwei vollen Wochen", isTime: true },
            { id: "t_1w", label: "Mindestens 1 Woche anhaltend", hint: "Symptome bestehen seit einer Woche oder länger durchgehend", isTime: true },
            { id: "t_2w", label: "Mindestens 2 Wochen anhaltend", hint: "Symptome bestehen mindestens 14 Tage am Stück", isTime: true },
            { id: "t_lt1m", label: "Insgesamt kürzer als 1 Monat", hint: "Gesamtdauer der aktuellen Symptomatik liegt klar unter vier Wochen", isTime: true },
            { id: "t_1m", label: "Mindestens 1 Monat anhaltend", hint: "Symptome halten über mindestens vier Wochen an", isTime: true },
            { id: "t_3m", label: "Mindestens 3 Monate anhaltend", hint: "Längere Phase von einem Vierteljahr oder mehr", isTime: true },
            { id: "t_6m", label: "Mindestens 6 Monate anhaltend", hint: "Anhaltender Verlauf über ein halbes Jahr oder länger", isTime: true },
            { id: "t_1y", label: "Mindestens 1 Jahr (12 Monate) anhaltend", hint: "Beschwerden oder Muster bestehen mindestens über ein ganzes Jahr", isTime: true },
            { id: "t_2y", label: "Chronisch · mindestens 2 Jahre anhaltend", hint: "Langjähriger, überdauernder Verlauf von zwei Jahren oder mehr", isTime: true }
          ]
        },
        {
          id: "sg_onset",
          title: "Lebensalter bei Erstbeginn",
          items: [
            { id: "o_early3", label: "Erste Auffälligkeiten bereits vor dem 3. Lebensjahr", hint: "Frühkindlicher Beginn in den ersten drei Lebensjahren dokumentiert" },
            { id: "o_child", label: "Beginn in Kindheit oder Jugend (vor dem 18. Lebensjahr)", hint: "Erste Ausprägungen bereits im Kindes- oder Jugendalter erkennbar" },
            { id: "o_late65", label: "Erstbeginn im höheren Lebensalter (ab ca. 65 Jahren)", hint: "Erstmaliges Auftreten ab dem Senium / späten Erwachsenenalter" }
          ]
        },
        {
          id: "sg_history",
          title: "Frühere Phasen in der Vorgeschichte",
          items: [
            { id: "c_prev_aff", label: "Frühere ähnlich gedrückte oder emotionale Episode bekannt", hint: "In der Vergangenheit gab es bereits mindestens eine klar abgrenzbare frühere Episode" },
            { id: "c_prev_man", label: "Frühere Phase mit deutlich gehobener/gereizter Stimmung & hohem Antrieb bekannt", hint: "In der Vorgeschichte trat bereits mindestens einmal eine anhaltende Phase mit stark gesteigerter Energie/Stimmung auf" },
            { id: "c_prev_psy", label: "Frühere akute Phase mit Sinnestäuschungen oder Realitätsverkennung bekannt", hint: "Vorgeschichte einer früheren ausgeprägten Episode mit Wahn oder Halluzinationen" }
          ]
        }
      ]
    }
  ];

  // Flattened helper for backwards compatibility
  var CRITERIA_SECTIONS = CRITERIA_TREE.map(function (dom) {
    var flat = [];
    function collect(node) {
      if (node.items) {
        for (var i = 0; i < node.items.length; i++) flat.push(node.items[i]);
      }
      if (node.subgroups) {
        for (var j = 0; j < node.subgroups.length; j++) collect(node.subgroups[j]);
      }
    }
    collect(dom);
    return {
      id: dom.id,
      title: dom.title,
      color: dom.color,
      openDefault: dom.openDefault,
      items: flat
    };
  });

  /* 2. Klinische Profile für ALLE 164 WHO ICD-10 Störungen (match / must / forbid / noSupports / times) */
  var PROFILES = {
    // F00–F09 Organisch
    "F00.0": { match: ["x_organic", "f0_mem", "f0_adl", "f0_cort", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc", "o_late65"], times: ["t_6m", "t_1y", "t_2y"] },
    "F00.1": { match: ["x_organic", "f0_mem", "f0_adl", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F00.2": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F01.0": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_vasc"], forbid: ["x_delir_consc"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F01.1": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_vasc"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F01.2": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F01.3": { match: ["x_organic", "f0_mem", "f0_adl", "f0_vasc", "o_late65", "t_6m"], must: ["f0_vasc"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.0": { match: ["x_organic", "f0_mem", "f0_adl", "f0_front", "t_6m"], must: ["f0_front"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.1": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_3m", "t_6m"], must: ["f0_neuro"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F02.2": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_6m"], must: ["f0_neuro"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.3": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "o_late65", "t_6m"], must: ["f0_neuro"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.4": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_6m"], must: ["f0_neuro"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F02.8": { match: ["x_organic", "f0_mem", "f0_adl", "f0_neuro", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F03":   { match: ["x_organic", "f0_mem", "f0_adl", "o_late65", "t_6m"], must: ["f0_mem"], forbid: ["x_delir_consc"], times: ["t_6m", "t_1y", "t_2y"] },
    "F04":   { match: ["x_organic", "f0_mem", "f0_amnes"], must: ["f0_amnes"], forbid: ["x_substance", "x_delir_consc"], times: [] },
    "F05.0": { match: ["x_organic", "x_delir_consc", "f0_fluct", "f2_hall", "t_acute_days"], must: ["x_delir_consc"], forbid: ["x_substance"], times: ["t_acute_days", "t_few_days", "t_1w", "t_lt1m"] },
    "F05.1": { match: ["x_organic", "x_delir_consc", "f0_fluct", "f0_mem", "f0_adl", "t_acute_days"], must: ["x_delir_consc", "f0_mem"], forbid: ["x_substance"], times: ["t_acute_days", "t_few_days", "t_1w", "t_lt1m"] },
    "F06.0": { match: ["x_organic", "f2_hall"], must: ["x_organic", "f2_hall"], forbid: ["x_substance", "x_delir_consc"], times: [] },
    "F06.1": { match: ["x_organic", "f2_catat"], must: ["x_organic", "f2_catat"], forbid: ["x_substance"], times: [] },
    "F06.2": { match: ["x_organic", "f2_delus", "f2_hall", "f2_ich"], must: ["x_organic", "f2_delus"], forbid: ["x_substance", "x_delir_consc"], times: [] },
    "F06.3": { match: ["x_organic", "f3_mood", "f3_anhed", "f3_energ", "f3_mania", "f3_hypo"], must: ["x_organic"], forbid: ["x_substance"], times: [] },
    "F06.4": { match: ["x_organic", "f4_panic", "f4_gas"], must: ["x_organic"], forbid: ["x_substance"], times: [] },
    "F06.5": { match: ["x_organic", "f4_diss_mem", "f4_diss_mot"], must: ["x_organic"], forbid: ["x_substance"], times: [] },
    "F06.6": { match: ["x_organic", "f4_neura", "f0_vasc"], must: ["x_organic"], forbid: [], times: [] },
    "F06.7": { match: ["x_organic", "f0_mem", "f0_mci"], must: ["x_organic", "f0_mci"], forbid: ["x_delir_consc"], times: [] },
    "F07.0": { match: ["x_organic", "f0_front", "f6_imp", "f6_diss", "f2_neg"], must: ["x_organic"], forbid: ["o_child"], times: ["t_6m", "t_1y", "t_2y"] },
    "F07.1": { match: ["x_organic", "f0_sht", "f4_neura"], must: ["x_organic"], forbid: [], times: [] },
    "F07.2": { match: ["x_organic", "f0_sht", "f4_neura", "f3_sleep_app"], must: ["f0_sht"], forbid: [], times: [] },
    "F09":   { match: ["x_organic"], must: ["x_organic"], forbid: [], times: [] },

    // F10–F19 Substanzen
    "F1x.0": { match: ["x_substance", "f1_intox", "t_acute_days"], must: ["f1_intox"], forbid: [], times: ["t_acute_days"] },
    "F1x.1": { match: ["x_substance", "f1_harm", "f3_mood"], must: ["f1_harm"], forbid: ["f1_crav", "f1_tol", "f1_withd"], times: [] },
    "F1x.2": { match: ["x_substance", "f1_crav", "f1_tol", "f1_withd", "f1_harm", "t_1y"], must: [], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F1x.3": { match: ["x_substance", "f1_withd", "t_acute_days", "t_few_days"], must: ["f1_withd"], forbid: ["x_delir_consc", "f1_dt"], times: ["t_acute_days", "t_few_days", "t_1w"] },
    "F1x.4": { match: ["x_substance", "f1_withd", "f1_dt", "x_delir_consc", "f0_fluct", "f2_hall", "t_acute_days"], must: ["f1_dt"], forbid: [], times: ["t_acute_days", "t_few_days", "t_1w"] },
    "F1x.5": { match: ["x_substance", "f1_psy", "f2_hall", "f2_delus", "t_1w", "t_2w", "t_1m"], must: ["f1_psy"], forbid: ["t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m", "t_1m", "t_3m"] },
    "F1x.6": { match: ["x_substance", "f0_amnes", "f0_mem", "t_6m"], must: ["f0_amnes"], forbid: ["x_delir_consc"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F1x.7": { match: ["x_substance", "f1_res", "f0_mem", "t_3m", "t_6m"], must: ["f1_res"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F1x.8": { match: ["x_substance"], must: ["x_substance"], forbid: [], times: [] },

    // F20–F29 Schizophrenie & Wahn
    "F20.0": { match: ["f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre", "f2_delus", "f2_hall", "t_1m"], must: [], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_acute_days", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.1": { match: ["f2_heb", "f2_formal", "f2_neg", "f2_ich", "f2_voices", "t_1m"], must: ["f2_heb"], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.2": { match: ["f2_catat", "f2_ich", "f2_voices", "f2_neg", "t_1m"], must: ["f2_catat"], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.3": { match: ["f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre", "f2_formal", "f2_neg", "f2_hall", "t_1m"], must: [], forbid: ["x_organic", "x_substance", "x_delir_consc", "t_lt1m"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F20.4": { match: ["c_prev_psy", "f3_mood", "f3_anhed", "f3_energ", "f2_neg", "t_2w"], must: ["c_prev_psy", "f3_mood"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F20.5": { match: ["c_prev_psy", "f2_neg", "t_1y"], must: ["c_prev_psy", "f2_neg"], forbid: ["x_organic", "x_substance"], times: ["t_1y", "t_2y"] },
    "F20.6": { match: ["f2_neg", "t_1y"], must: ["f2_neg"], forbid: ["c_prev_psy", "f2_voices", "f2_delus", "f2_hall", "x_organic"], noSupports: ["c_prev_psy"], times: ["t_1y", "t_2y"] },
    "F21":   { match: ["f2_styp", "f2_neg", "f4_dpdr", "t_2y"], must: ["f2_styp"], forbid: ["f2_ich", "f2_ctrl", "x_organic"], times: ["t_2y"] },
    "F22.0": { match: ["f2_delus", "t_3m"], must: ["f2_delus"], forbid: ["f2_ich", "f2_ctrl", "f2_voices", "f2_neg", "x_organic", "x_substance", "t_acute_days", "t_lt1m"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F22.8": { match: ["f2_delus", "f4_hypo", "t_3m"], must: ["f2_delus"], forbid: ["x_organic", "x_substance"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F23.0": { match: ["f2_poly", "f2_hall", "f2_delus", "t_acute_days", "t_few_days", "t_1w", "t_lt1m"], must: ["f2_poly"], forbid: ["f2_ich", "x_organic", "x_substance", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m", "t_1m"] },
    "F23.1": { match: ["f2_poly", "f2_ich", "f2_voices", "f2_delus", "t_acute_days", "t_few_days", "t_1w", "t_lt1m"], must: ["f2_poly"], forbid: ["x_organic", "x_substance", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m"] },
    "F23.2": { match: ["f2_ich", "f2_ctrl", "f2_voices", "f2_delus", "t_acute_days", "t_few_days", "t_1w", "t_lt1m"], must: [], forbid: ["f2_poly", "x_organic", "x_substance", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m"] },
    "F23.3": { match: ["f2_delus", "f2_hall", "t_acute_days", "t_1w", "t_2w", "t_lt1m"], must: ["f2_delus"], forbid: ["x_organic", "x_substance", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days", "t_few_days", "t_1w", "t_2w", "t_lt1m", "t_1m"] },
    "F24":   { match: ["f2_folie", "f2_delus"], must: ["f2_folie"], forbid: ["x_organic"], times: [] },
    "F25.0": { match: ["f2_saff", "f3_mania", "f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre"], must: ["f3_mania"], forbid: ["x_organic", "x_substance"], times: ["t_1w", "t_2w", "t_1m", "t_3m"] },
    "F25.1": { match: ["f2_saff", "f3_mood", "f3_anhed", "f2_ich", "f2_ctrl", "f2_voices", "f2_bizarre"], must: ["f3_mood"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F25.2": { match: ["f2_saff", "f3_mixed", "f2_ich", "f2_voices"], must: ["f3_mixed"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F28":   { match: ["f2_hall", "f2_delus"], must: [], forbid: ["x_organic", "x_substance"], times: [] },

    // F30–F39 Affektiv
    "F30.0": { match: ["f3_hypo", "t_few_days"], must: ["f3_hypo"], forbid: ["c_prev_aff", "c_prev_man", "f2_delus", "f2_hall", "x_organic", "x_substance"], noSupports: ["c_prev_aff"], times: ["t_few_days", "t_1w", "t_lt1m"] },
    "F30.1": { match: ["f3_mania", "t_1w"], must: ["f3_mania"], forbid: ["c_prev_aff", "c_prev_man", "f2_delus", "f2_hall", "x_organic", "x_substance"], noSupports: ["f2_delus", "c_prev_aff"], times: ["t_1w", "t_2w", "t_1m"] },
    "F30.2": { match: ["f3_mania", "f2_delus", "f2_hall", "t_1w"], must: ["f3_mania"], forbid: ["c_prev_aff", "c_prev_man", "x_organic", "x_substance"], times: ["t_1w", "t_2w", "t_1m"] },
    "F31.0": { match: ["f3_hypo", "c_prev_aff", "c_prev_man", "t_few_days"], must: ["f3_hypo"], forbid: ["x_organic", "x_substance"], times: ["t_few_days", "t_1w", "t_lt1m"] },
    "F31.1": { match: ["f3_mania", "c_prev_aff", "c_prev_man", "t_1w"], must: ["f3_mania"], forbid: ["f2_delus", "f2_hall", "x_organic", "x_substance"], noSupports: ["f2_delus"], times: ["t_1w", "t_2w", "t_1m"] },
    "F31.2": { match: ["f3_mania", "f2_delus", "f2_hall", "c_prev_aff", "c_prev_man", "t_1w"], must: ["f3_mania"], forbid: ["x_organic", "x_substance"], times: ["t_1w", "t_2w", "t_1m"] },
    "F31.3": { match: ["c_prev_man", "c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_sleep_app", "f3_som", "t_2w"], must: ["c_prev_man", "f3_mood"], forbid: ["f3_dep_psy", "x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F31.4": { match: ["c_prev_man", "c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "f3_sev_imp", "t_2w"], must: ["c_prev_man", "f3_mood", "f3_sev_imp"], forbid: ["f3_dep_psy", "x_organic"], noSupports: ["f3_dep_psy"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F31.5": { match: ["c_prev_man", "c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_dep_psy", "f3_suic", "f3_sev_imp", "t_2w"], must: ["c_prev_man", "f3_dep_psy"], forbid: ["x_organic"], times: ["t_2w", "t_1m", "t_3m"] },
    "F31.6": { match: ["f3_mixed", "c_prev_aff", "c_prev_man", "t_2w"], must: ["f3_mixed"], forbid: ["x_organic", "x_substance"], times: ["t_2w", "t_1m", "t_3m"] },
    "F31.7": { match: ["c_prev_man", "c_prev_aff"], must: ["c_prev_man"], forbid: ["f3_mood", "f3_mania", "f3_hypo"], times: [] },
    "F32.0": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_sleep_app", "f3_som", "t_2w"], must: ["f3_mood"], forbid: ["c_prev_aff", "c_prev_man", "f3_sev_imp", "f3_dep_psy", "x_organic", "t_acute_days"], noSupports: ["c_prev_aff", "c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F32.1": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "t_2w"], must: ["f3_mood"], forbid: ["c_prev_aff", "c_prev_man", "f3_dep_psy", "x_organic", "t_acute_days"], noSupports: ["c_prev_aff", "c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F32.2": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "f3_sev_imp", "t_2w"], must: ["f3_mood", "f3_anhed", "f3_energ"], forbid: ["c_prev_aff", "c_prev_man", "f3_dep_psy", "f2_delus", "x_organic"], noSupports: ["f3_dep_psy", "c_prev_aff"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F32.3": { match: ["f3_mood", "f3_anhed", "f3_energ", "f3_dep_psy", "f3_suic", "f3_sev_imp", "f2_delus", "f2_hall", "t_2w"], must: ["f3_mood", "f3_dep_psy"], forbid: ["c_prev_aff", "c_prev_man", "x_organic"], times: ["t_2w", "t_1m", "t_3m"] },
    "F33.0": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_sleep_app", "f3_som", "t_2w"], must: ["c_prev_aff", "f3_mood"], forbid: ["c_prev_man", "f3_sev_imp", "f3_dep_psy", "x_organic"], noSupports: ["c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F33.1": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "t_2w"], must: ["c_prev_aff", "f3_mood"], forbid: ["c_prev_man", "f3_dep_psy", "x_organic"], noSupports: ["c_prev_man"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F33.2": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_add_cog", "f3_suic", "f3_sleep_app", "f3_som", "f3_sev_imp", "t_2w"], must: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ"], forbid: ["c_prev_man", "f3_dep_psy", "x_organic"], noSupports: ["c_prev_man", "f3_dep_psy"], times: ["t_2w", "t_1m", "t_3m", "t_6m"] },
    "F33.3": { match: ["c_prev_aff", "f3_mood", "f3_anhed", "f3_energ", "f3_dep_psy", "f3_suic", "f3_sev_imp", "t_2w"], must: ["c_prev_aff", "f3_dep_psy"], forbid: ["c_prev_man", "x_organic"], times: ["t_2w", "t_1m", "t_3m"] },
    "F33.4": { match: ["c_prev_aff"], must: ["c_prev_aff"], forbid: ["c_prev_man", "f3_mood"], times: [] },
    "F34.0": { match: ["f3_chron_mild", "f3_hypo", "f3_mood", "t_2y"], must: ["f3_chron_mild"], forbid: ["f3_mania", "f3_sev_imp", "x_organic"], times: ["t_2y"] },
    "F34.1": { match: ["f3_chron_mild", "f3_mood", "f3_energ", "f3_add_cog", "t_2y"], must: ["f3_chron_mild"], forbid: ["c_prev_man", "f3_mania", "f3_hypo", "x_organic"], times: ["t_2y"] },
    "F38.1": { match: ["f3_mood", "f3_anhed", "f3_energ", "t_few_days", "t_1y"], must: ["f3_mood"], forbid: ["c_prev_man"], times: ["t_few_days", "t_1y"] },

    // F40–F48 Neurotisch/Belastung/Somatoform
    "F40.0": { match: ["f4_agora", "f4_panic"], must: ["f4_agora"], forbid: ["x_organic"], times: [] },
    "F40.1": { match: ["f4_socph", "f4_panic"], must: ["f4_socph"], forbid: ["x_organic"], times: [] },
    "F40.2": { match: ["f4_specph"], must: ["f4_specph"], forbid: ["x_organic"], times: [] },
    "F41.0": { match: ["f4_panic", "t_1m"], must: ["f4_panic"], forbid: ["f4_agora", "x_organic", "x_substance"], noSupports: ["f4_agora"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F41.1": { match: ["f4_gas", "f3_sleep_app", "t_1m", "t_3m", "t_6m"], must: ["f4_gas"], forbid: ["x_organic", "x_substance"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F41.2": { match: ["f4_mixad", "f3_mood", "f4_gas"], must: ["f4_mixad"], forbid: ["f3_sev_imp", "f4_panic"], times: [] },
    "F42.0": { match: ["f4_obs", "t_2w"], must: ["f4_obs"], forbid: ["f4_comp", "x_organic"], noSupports: ["f4_comp"], times: ["t_2w", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F42.1": { match: ["f4_comp", "t_2w"], must: ["f4_comp"], forbid: ["f4_obs", "x_organic"], noSupports: ["f4_obs"], times: ["t_2w", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F42.2": { match: ["f4_obs", "f4_comp", "t_2w"], must: ["f4_obs", "f4_comp"], forbid: ["x_organic"], times: ["t_2w", "t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F43.0": { match: ["f4_asr", "t_acute_days"], must: ["f4_asr"], forbid: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"], times: ["t_acute_days"] },
    "F43.1": { match: ["f4_ptsd", "f3_sleep_app", "f4_dpdr", "t_1m", "t_3m", "t_6m"], must: ["f4_ptsd"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F43.2": { match: ["f4_adj", "f3_mood", "f4_gas", "t_1m", "t_3m", "t_6m"], must: ["f4_adj"], forbid: ["f4_ptsd", "f3_sev_imp"], times: ["t_1w", "t_2w", "t_lt1m", "t_1m", "t_3m", "t_6m"] },
    "F44.0": { match: ["f4_diss_mem", "f4_adj", "f4_ptsd"], must: ["f4_diss_mem"], forbid: ["x_organic", "x_substance"], times: [] },
    "F44.1": { match: ["f4_diss_mem", "f4_adj"], must: ["f4_diss_mem"], forbid: ["x_organic"], times: [] },
    "F44.2": { match: ["f4_diss_mem", "f2_catat"], must: ["f4_diss_mem"], forbid: ["x_organic"], times: [] },
    "F44.4": { match: ["f4_diss_mot", "f4_adj"], must: ["f4_diss_mot"], forbid: ["x_organic"], times: [] },
    "F44.8": { match: ["f4_diss_id", "f4_diss_mem", "f4_ptsd"], must: ["f4_diss_id"], forbid: ["x_organic"], times: [] },
    "F45.0": { match: ["f4_somat", "f4_pain", "t_2y"], must: ["f4_somat"], forbid: ["x_organic"], times: ["t_2y"] },
    "F45.1": { match: ["f4_somat", "t_6m"], must: ["f4_somat"], forbid: ["x_organic"], times: ["t_3m", "t_6m", "t_1y"] },
    "F45.2": { match: ["f4_hypo", "f4_somat"], must: ["f4_hypo"], forbid: ["f2_bizarre", "x_organic"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F45.3": { match: ["f4_auton", "f4_gas"], must: ["f4_auton"], forbid: ["x_organic"], times: [] },
    "F45.4": { match: ["f4_pain", "t_6m"], must: ["f4_pain"], forbid: ["x_organic"], times: ["t_6m", "t_1y", "t_2y"] },
    "F48.0": { match: ["f4_neura", "f3_energ", "f3_sleep_app", "t_3m"], must: ["f4_neura"], forbid: ["x_organic", "f3_sev_imp"], times: ["t_3m", "t_6m", "t_1y"] },
    "F48.1": { match: ["f4_dpdr"], must: ["f4_dpdr"], forbid: ["x_organic", "f2_ich"], times: [] },

    // F50–F59 Essen/Schlaf/Sexual/Wochenbett
    "F50.0": { match: ["f5_anor", "f3_sleep_app"], must: ["f5_anor"], forbid: ["x_organic"], times: [] },
    "F50.1": { match: ["f5_anor"], must: ["f5_anor"], forbid: ["x_organic"], times: [] },
    "F50.2": { match: ["f5_bul", "t_3m"], must: ["f5_bul"], forbid: ["f5_anor"], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F50.3": { match: ["f5_bul"], must: ["f5_bul"], forbid: [], times: [] },
    "F51.0": { match: ["f5_insom", "f3_sleep_app", "t_1m"], must: ["f5_insom"], forbid: ["x_organic", "x_substance"], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F51.1": { match: ["f5_hyper", "t_1m"], must: ["f5_hyper"], forbid: ["x_organic", "x_substance"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F51.2": { match: ["f5_circ", "f3_sleep_app", "t_1m"], must: ["f5_circ"], forbid: ["x_organic"], times: ["t_1m", "t_3m", "t_6m"] },
    "F51.3": { match: ["f5_para"], must: ["f5_para"], forbid: ["x_organic"], times: [] },
    "F52.0": { match: ["f5_sex"], must: ["f5_sex"], forbid: ["x_organic", "x_substance"], times: [] },
    "F53.0": { match: ["c_puerp", "f3_mood", "f2_hall"], must: ["c_puerp"], forbid: [], times: ["t_1w", "t_2w", "t_lt1m", "t_1m"] },
    "F54":   { match: ["f5_f54", "x_organic"], must: ["f5_f54"], forbid: [], times: [] },
    "F55":   { match: ["f55_nondep"], must: ["f55_nondep"], forbid: ["f1_crav", "f1_withd"], times: [] },

    // F60–F69 Persönlichkeit & Impulskontrolle
    "F60.0":  { match: ["f6_base", "f6_para", "o_child", "t_2y"], must: ["f6_para"], forbid: ["x_organic", "f2_voices"], times: ["t_2y"] },
    "F60.1":  { match: ["f6_base", "f6_schiz", "o_child", "t_2y"], must: ["f6_schiz"], forbid: ["x_organic", "f8_asp"], times: ["t_2y"] },
    "F60.2":  { match: ["f6_base", "f6_diss", "f6_imp", "o_child", "t_2y"], must: ["f6_diss"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.30": { match: ["f6_base", "f6_imp", "o_child", "t_2y"], must: ["f6_imp"], forbid: ["x_organic", "f6_bps"], noSupports: ["f6_bps"], times: ["t_2y"] },
    "F60.31": { match: ["f6_base", "f6_imp", "f6_bps", "f3_suic", "o_child", "t_2y"], must: ["f6_bps"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.4":  { match: ["f6_base", "f6_hist", "o_child", "t_2y"], must: ["f6_hist"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.5":  { match: ["f6_base", "f6_anan", "o_child", "t_2y"], must: ["f6_anan"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.6":  { match: ["f6_base", "f6_avoi", "f4_socph", "o_child", "t_2y"], must: ["f6_avoi"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.7":  { match: ["f6_base", "f6_dep", "o_child", "t_2y"], must: ["f6_dep"], forbid: ["x_organic"], times: ["t_2y"] },
    "F60.8":  { match: ["f6_base", "f6_narc", "o_child", "t_2y"], must: ["f6_narc"], forbid: ["x_organic"], times: ["t_2y"] },
    "F61.0":  { match: ["f6_base", "f6_para", "f6_bps", "f6_avoi", "f6_narc", "f6_anan", "o_child", "t_2y"], must: ["f6_base"], forbid: ["x_organic"], times: ["t_2y"] },
    "F62.0":  { match: ["f6_chg", "f4_ptsd", "t_2y"], must: ["f6_chg"], forbid: ["f6_base", "x_organic"], times: ["t_2y"] },
    "F62.1":  { match: ["f6_chg", "c_prev_psy", "t_2y"], must: ["f6_chg"], forbid: ["f6_base", "x_organic"], times: ["t_2y"] },
    "F63.0":  { match: ["f6_ic", "t_1y"], must: ["f6_ic"], forbid: ["f3_mania"], times: ["t_1y", "t_2y"] },
    "F63.1":  { match: ["f6_ic"], must: ["f6_ic"], forbid: [], times: [] },
    "F63.2":  { match: ["f6_ic"], must: ["f6_ic"], forbid: [], times: [] },
    "F63.3":  { match: ["f6_ic"], must: ["f6_ic"], forbid: [], times: [] },
    "F64.0":  { match: ["f6_gid", "t_2y"], must: ["f6_gid"], forbid: [], times: ["t_2y"] },
    "F65.0":  { match: ["f6_para_sex", "t_6m"], must: ["f6_para_sex"], forbid: [], times: ["t_6m", "t_1y", "t_2y"] },
    "F68.1":  { match: ["f6_fact"], must: ["f6_fact"], forbid: [], times: [] },

    // F70–F79 Intelligenzminderung
    "F70": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },
    "F71": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },
    "F72": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },
    "F73": { match: ["f7_iq", "o_child"], must: ["f7_iq"], forbid: [], times: [] },

    // F80–F89 Entwicklung
    "F80.0": { match: ["f8_lang", "o_child"], must: ["f8_lang"], forbid: ["f7_iq", "f8_aut"], times: [] },
    "F81.0": { match: ["f8_sch", "o_child"], must: ["f8_sch"], forbid: ["f7_iq"], times: [] },
    "F82":   { match: ["f8_mot", "o_child"], must: ["f8_mot"], forbid: ["f7_iq"], times: [] },
    "F84.0": { match: ["f8_aut", "o_early3", "o_child", "f7_iq"], must: ["f8_aut"], forbid: ["f8_asp", "f8_reg"], times: [] },
    "F84.1": { match: ["f8_aut", "o_child", "f7_iq"], must: ["f8_aut"], forbid: [], times: [] },
    "F84.2": { match: ["f8_reg", "o_early3", "f7_iq"], must: ["f8_reg"], forbid: [], times: [] },
    "F84.3": { match: ["f8_reg", "f8_aut", "o_child"], must: ["f8_reg"], forbid: [], times: [] },
    "F84.5": { match: ["f8_asp", "f8_aut", "o_child"], must: ["f8_asp"], forbid: ["f7_iq"], times: [] },

    // F90–F99 Kinder- & Jugendpsychiatrie
    "F90.0": { match: ["f9_adhd", "o_child", "t_6m"], must: ["f9_adhd"], forbid: ["f9_cd"], noSupports: ["f9_cd"], times: ["t_6m", "t_1y", "t_2y"] },
    "F90.1": { match: ["f9_adhd", "f9_cd", "o_child", "t_6m"], must: ["f9_adhd", "f9_cd"], forbid: [], times: ["t_6m", "t_1y", "t_2y"] },
    "F91.0": { match: ["f9_cd", "o_child", "t_6m"], must: ["f9_cd"], forbid: ["f9_adhd"], times: ["t_6m", "t_1y", "t_2y"] },
    "F91.3": { match: ["f9_odd", "o_child", "t_6m"], must: ["f9_odd"], forbid: ["f9_cd"], times: ["t_6m", "t_1y", "t_2y"] },
    "F92.0": { match: ["f9_cd", "f3_mood", "f4_gas", "o_child", "t_6m"], must: ["f9_cd"], forbid: [], times: ["t_6m", "t_1y", "t_2y"] },
    "F93.0": { match: ["f9_sep", "o_child", "t_1m"], must: ["f9_sep"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F94.0": { match: ["f9_mut", "f4_socph", "o_child", "t_1m"], must: ["f9_mut"], forbid: ["f8_aut"], times: ["t_1m", "t_3m", "t_6m", "t_1y"] },
    "F94.1": { match: ["f9_att_inh", "o_child"], must: ["f9_att_inh"], forbid: ["f8_aut", "f9_att_dis"], times: [] },
    "F94.2": { match: ["f9_att_dis", "o_child"], must: ["f9_att_dis"], forbid: ["f8_aut", "f9_att_inh"], times: [] },
    "F95.0": { match: ["f9_tic", "o_child"], must: ["f9_tic"], forbid: [], times: ["t_1m", "t_3m", "t_6m", "t_1y", "t_2y"] },
    "F95.2": { match: ["f9_tic", "o_child", "t_1y", "f4_comp", "f9_adhd"], must: ["f9_tic"], forbid: ["t_acute_days", "t_lt1m"], times: ["t_1y", "t_2y"] },
    "F98.0": { match: ["f9_elim", "o_child", "t_3m"], must: ["f9_elim"], forbid: ["x_organic"], times: ["t_3m", "t_6m", "t_1y"] },
    "F98.1": { match: ["f9_elim", "o_child", "t_6m"], must: ["f9_elim"], forbid: ["x_organic"], times: ["t_6m", "t_1y"] },
    "F98.2": { match: ["f9_feed", "o_child", "t_1m"], must: ["f9_feed"], forbid: ["x_organic", "f5_anor"], times: ["t_1m", "t_3m", "t_6m"] },
    "F98.5": { match: ["f9_stut", "o_child", "t_3m"], must: ["f9_stut"], forbid: [], times: ["t_3m", "t_6m", "t_1y", "t_2y"] },
    "F99":   { match: [], must: [], forbid: ["x_organic"], times: [] }
  };

  /* 3. Klinische Komorbiditäten pro ICD-10-Block und spezifischen Kerndiagnosen */
  var COMORB_BY_BLOCK = {
    "F00-F09": [
      { code: "F05.1", note: "Sehr hohes Risiko für akutes Delir bei vorbestehender Demenz (Infekt, Exsikkose, Medikation)." },
      { code: "F32.1", note: "Depressive Episoden treten häufig im Frühstadium von Demenzen oder nach Schlaganfall/SHT auf." },
      { code: "F41.1", note: "Angst- und Unruhezustände begleiten kognitive Abbauprozesse häufig." }
    ],
    "F10-F19": [
      { code: "F32.1", note: "Sehr hohe Komorbidität mit depressiven Episoden (gegenseitige Verstärkung / Selbstmedikation)." },
      { code: "F41.1", note: "Angststörungen (GAS, Soziale Phobie, Panikstörung) sind häufige Begleitstörungen bei Substanzkonsum." },
      { code: "F43.1", note: "PTBS häufig komorbid bei Alkohol-, Opioid- oder Sedativakonsum." },
      { code: "F60.2", note: "Dissoziale oder emotional instabile (F60.31) Persönlichkeitsstörungen treten überzufällig oft gemeinsam auf." }
    ],
    "F20-F29": [
      { code: "F1x.2", note: "Sehr häufiger komorbider Substanzkonsum (v.a. Tabak F17, Cannabis F12, Alkohol F10 — «Doppeldiagnose»)." },
      { code: "F20.4", note: "Depressive Episoden / postschizophrene Depression mit erhöhtem Suizidrisiko." },
      { code: "F40.1", note: "Soziale Ängste und Zwangssymptome (F42) begleiten schizophrene Störungen häufig." }
    ],
    "F30-F39": [
      { code: "F41.1", note: "Angststörungen (GAS, Panikstörung F41.0, Soziale Phobie F40.1) sind die häufigsten Komorbiditäten bei Depression." },
      { code: "F1x.2", note: "Substanzabhängigkeit / schädlicher Gebrauch (v.a. Alkohol F10 bei Depression und Bipolaren Störungen)." },
      { code: "F34.1", note: "Überlagerung von Dysthymia + depressiver Episode («Double Depression» — beide codieren!)." },
      { code: "F60.31", note: "Persönlichkeitsstörungen (z.B. Borderline, ängstlich-vermeidend, abhängig) erhöhen Chronifizierungsrisiko." }
    ],
    "F40-F48": [
      { code: "F32.1", note: "Sekundäre depressive Episoden entwickeln sich bei Angst-, Zwangs-, PTBS- und somatoformen Störungen sehr häufig." },
      { code: "F1x.1", note: "Schädlicher Gebrauch/Abhängigkeit von Alkohol oder Benzodiazepinen (F10/F13) als Selbstmedikation." },
      { code: "F40.0", note: "Hohe Komorbidität innerhalb der Angst- und Belastungsstörungen (z.B. Panik, Agoraphobie, Soziale Phobie)." },
      { code: "F51.0", note: "Anhaltende nichtorganische Schlafstörungen begleiten GAS, PTBS und Somatisierung häufig." }
    ],
    "F50-F59": [
      { code: "F32.1", note: "Depressive Episoden sind bei Essstörungen (F50) und chronischer Insomnie (F51.0) extrem häufig." },
      { code: "F42.2", note: "Zwangsstörungen und anankastische Züge (F60.5) besonders häufig bei Anorexia nervosa." },
      { code: "F60.31", note: "Borderline-Persönlichkeitsstörung und Impulskontroll-/Substanzprobleme (F1x) besonders häufig bei Bulimia nervosa." }
    ],
    "F60-F69": [
      { code: "F32.1", note: "Depressive Episoden / rezidivierende Depressionen treten bei fast allen Persönlichkeitsstörungen gehäuft auf." },
      { code: "F43.1", note: "PTBS und komplexe Traumafolgestörungen sind insbesondere bei Borderline-Persönlichkeitsstörung (F60.31) hochkomorbid." },
      { code: "F1x.2", note: "Substanzstörungen sind besonders häufig bei Cluster-B-Störungen (F60.2, F60.31)." },
      { code: "F40.1", note: "Soziale Phobie und Angststörungen hochkomorbid bei ängstlich-vermeidender/abhängiger Persönlichkeitsstörung (F60.6/.7)." }
    ],
    "F70-F79": [
      { code: "F84.0", note: "Tiefgreifende Entwicklungsstörungen / Autismus treten bei Intelligenzminderung deutlich häufiger auf." },
      { code: "F90.0", note: "Hyperkinetische Störungen (ADHS) und Verhaltensauffälligkeiten häufig komorbid." },
      { code: "F32.1", note: "Affektive und Angststörungen werden bei Intelligenzminderung oft übersehen (diagnostisches Overshadowing)." }
    ],
    "F80-F89": [
      { code: "F90.0", note: "ADHS tritt sehr häufig gemeinsam mit Autismus-Spektrum (F84) und LRS/Dyskalkulie (F81) auf." },
      { code: "F40.1", note: "Angststörungen (v.a. Soziale Phobie) und Depressionen (F32) sind häufige Begleiter bei Asperger/Autismus." },
      { code: "F70", note: "Intelligenzminderung bei frühkindlichem Autismus (F84.0) und Rett-Syndrom (F84.2) häufig komorbid." }
    ],
    "F90-F99": [
      { code: "F81.0", note: "Teilleistungsstörungen (LRS, Dyskalkulie) sehr häufig komorbid bei ADHS (F90) und F91." },
      { code: "F95.2", note: "Ticstörungen / Tourette-Syndrom und Zwangsstörungen (F42) treten oft gemeinsam mit ADHS auf." },
      { code: "F32.1", note: "Depressive und Angststörungen entwickeln sich häufig sekundär bei ADHS, Mutismus und Störungen des Sozialverhaltens." },
      { code: "F1x.1", note: "Erhöhtes Risiko für jugendlichen Substanzkonsum bei unbehandelter ADHS oder Störung des Sozialverhaltens." }
    ]
  };

  var COMORB_EXACT = {
    "F43.1": [
      { code: "F32.1", note: "Schwere/mittelgradige Depression ist die häufigste Begleitstörung bei PTBS." },
      { code: "F1x.2", note: "Alkohol-/Sedativa-Abhängigkeit zur Symptomdämpfung (Alpträume, Hyperarousal)." },
      { code: "F44.0", note: "Dissoziative Symptome/Störungen treten bei schweren Traumata häufig parallel auf." },
      { code: "F60.31", note: "Hohe Komorbidität bei frühen interpersonalen Traumatisierungen." }
    ],
    "F60.31": [
      { code: "F32.1", note: "Episodische Depressionen sind bei Borderline-Persönlichkeitsstörung sehr häufig." },
      { code: "F43.1", note: "PTBS liegt bei einem grossen Teil der Patient:innen mit Borderline-Persönlichkeitsstörung zusätzlich vor." },
      { code: "F50.2", note: "Bulimia nervosa / Essanfälle als dysfunktionale Emotionsregulation." },
      { code: "F1x.2", note: "Substanzmissbrauch/-abhängigkeit häufig komorbid." }
    ],
    "F95.2": [
      { code: "F90.0", note: "ADHS ist bei Tourette-Syndrom die häufigste Begleitstörung (ca. 50 %)." },
      { code: "F42.2", note: "Zwangsstörungen / Zwangssymptome treten bei Tourette sehr häufig auf." },
      { code: "F32.0", note: "Depressive Verstimmungen und Angststörungen infolge sozialer Belastung." }
    ]
  };

  window.ICD10_FULL_DATA.criteriaTree = CRITERIA_TREE;
  window.ICD10_FULL_DATA.criteriaSections = CRITERIA_SECTIONS;
  window.ICD10_FULL_DATA.profiles = PROFILES;
  window.ICD10_FULL_DATA.comorbByBlock = COMORB_BY_BLOCK;
  window.ICD10_FULL_DATA.comorbExact = COMORB_EXACT;
})();
