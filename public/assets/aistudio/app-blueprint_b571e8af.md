# App Blueprint: Universelle Interaktive Lernwebanwendung

Diese Referenz beschreibt die verbindliche Architektur, UX-Muster und Spielmechaniken für jede Lern-App, die mit `lernapp-coach` erstellt wird. Passe Bezeichnungen, Datenmodell und Aufgabeninhalte an das jeweilige Fach und die Prüfungsmodalität an. **Erstelle den Aufbau immer schrittweise eins nach dem anderen** (z. B. zuerst Grundgerüst + Datenmodell + Startbildschirm + Kernmodule, danach weitere Spielmechaniken sowie 30er-Prüfungsmodus + Auswertung/Verlauf), damit nichts abbricht oder crasht.

## 1. Startbildschirm mit 3 Pflicht-Optionen

Beim ersten Öffnen der App erscheint ein übersichtlicher Startbildschirm (jederzeit über einen "Start"-Button im Header wieder erreichbar) mit genau 3 klar gestalteten Einstiegskarten:

### Option 1: Direkt zur App

- Führt ohne Umweg direkt in die Hauptansicht mit allen Tabs und dem gewohnten freien Lernmodus.
- Zeigt auf der Karte kurz den aktuellen Gesamtfortschritt (z. B. "X von Y Elementen sicher") und erlaubt sofortiges Weitermachen.

### Option 2: Was / wie will ich heute lernen?

- Öffnet eine zielorientierte Auswahlansicht statt abstrakter Spieltitel.
- Gliedert die Lernangebote nach konkreten Lernzielen / Aussagen, angepasst an das Fach, zum Beispiel:

  - **Struktur & Überblick gewinnen:** Alle passenden Ansichten (z. B. Gruppen- & Radial-Übersicht) mit je 1 kurzem Satz zur Mechanik.
  - **Begriffe, Definitionen & Kernwissen aktiv abrufen:** Z. B. Definitions-Check mit eigenen Worten, Freitext-Erkennung.
  - **Systematik, Codes & Zuordnungen vertiefen:** Z. B. Linien-Verbinden, Sortierer, Stufen-Matrix mit Dropdowns.
  - **Typische Verwechslungen sicher abgrenzen:** Z. B. Abgrenzungs-Duelle mit direkter Gegenüberstellung.
  - **Angewandte Beispiele & Praxisfälle lösen:** Z. B. Sequenzielles Fall-/Praxislabor mit Belegstellen-Analyse.
  - **Tempo, Fakten & Prüfungsfragen testen:** Z. B. Voll-Deck-Sprint, Prüfungsfragen-Pool.

- Jedes aufgeführte Modul hat genau 1 knappen Satz zur Erklärung der Mechanik, zeigt den aktuellen Modul-Fortschritt und startet per Klick direkt in den entsprechenden Tab/Untermodus.

### Option 3: Random- / Prüfungsmodus (30 Aufgaben + Sum-Up + Verlauf)

- Startet eine gemischte Sitzung aus genau **30 zufällig zugeteilten Aufgaben** quer durch alle geeigneten Spielmechaniken und Themenblöcke der App (z. B. gemischt aus Definitions-/Konzept-Check, Zuordnung, Matrix/Dropdown, Abgrenzungs-Duell, Kurzfall, Sprint-Fakt und Prüfungsfrage).
- **Ausgewogene Ziehung:** Zieht Aufgaben möglichst gleichmässig über alle Themenbereiche und vermeidet Duplikate innerhalb einer 30er-Runde.
- **Ablauf:** Klare Fortschrittsanzeige (`Aufgabe X von 30`), optionaler Button "Hinweis einblenden" (wird für die Auswertung gezählt), Prüfen + kurzes Feedback + "Weiter". Der aktuelle Lauf wird in `localStorage` zwischengespeichert, sodass man pausieren und weitermachen kann.
- **Sum-Up nach Aufgabe 30:**

  - Gesamtpunktzahl, Genauigkeit in %, erhaltene XP, Anzahl genutzter Hinweise und Benötigte Zeit.
  - **Schwächenanalyse:** Aufschlüsselung der Trefferquote pro Themenbereich UND pro Aufgabentyp (farbcodierte Balken: Grün >= 80%, Gelb 50-79%, Rot < 50%), mit klarer Liste der schwächsten Bereiche und Direkt-Button, um gezielt diese Schwächen zu üben.
  - **Vergleich mit früheren Versuchen:** Persistente Historie aller abgeschlossenen 30er-Prüfungsläufe in `localStorage`. Zeigt die Entwicklung über die letzten Versuche (z. B. Tabelle oder kompakte Balkengrafik: Versuch Nr., Datum, Gesamt-%, Delta zum letzten Versuch wie `+10%`, sowie Veränderung in den einzelnen Themenbereichen).

## 2. Kernmodule & Spielmechaniken (Baukasten)

Wähle und benenne die Tabs passend zum Fach, aber behalte diese bewährte Struktur bei:

### Modul A: Überblick (Gruppen + Radial) & Definitions-/Konzept-Check

1. **Unteransicht "Überblick":**

   - Alle fachlichen Informationen zu jedem Konzept sind direkt einsehbar.
   - Umschaltbar zwischen **Kachel-/Gruppenansicht** und **interaktiver Radial-Mindmap** (SVG/HTML mit farbcodierten Themenzweigen).
   - Live-Suche, Filter (Themenblock, Tiefenstufe, Lernstatus) und Status-Buttons (`Sicher`, `Unsicher`, `Wiederholen`).

2. **Unteransicht "Definitions- / Konzept-Check":**

   - Zeigt zufällig einen Begriff / ein Konzept aus dem gesamten Pool.
   - Nutzer beschreibt es stichwortartig in eigenen Worten in einer Textbox (optionaler Hinweis-Button vorhanden).
   - Automatische Stichwort-/Toleranz-Auswertung stuft das Ergebnis in `Sicher`, `Unsicher` oder `Wiederholen` ein (jederzeit manuell korrigierbar) und zeigt erkannte sowie verpasste Schlüsselbegriffe.
   - **Spaced-Repetition-Ablauf:** Einmal den gesamten Pool durcharbeiten (Weitermachen ab letzter Position gespeichert). Danach lässt der Modus "Nur Unsichere & Wiederholen repetieren" alle als `Sicher` markierten Einträge aus. Reset-Button jederzeit verfügbar.

### Modul B: Verbinden, Zuordnen & Stufen-Matrix

- **Linien-Verbinden:** 6 zufällige Paare links und rechts mit echtem SVG-Linien-Overlay per Klick verbinden, prüfen und filtern (Alle / Nur Unsichere & Wiederholen / Themenblock).
- **Kategorien-Sortierer:** Karten per Drag & Drop UND per Klick (mobile-/trackpad-freundlich) in Kategorien oder Cluster sortieren.
- **3-Stufen-Matrix-Trainer (wenn Systematik, Codes, Formeln oder Hierarchien vorkommen):**

  - **Leicht:** Begriff/Item ohne Code -> Auswahl der passenden Kategorie im Klartext.
  - **Mittel:** Begriff/Item -> Auswahl der abstrakten Gruppe (z. B. Code-Bereich, Prinzip, Epoche, Schicht).
  - **Schwer:** Begriff/Item -> exakte Konstruktion über mehrere Dropdowns (z. B. Stelle 1, Stelle 2, Stelle 3) oder präzise Zusammensetzung mit stellenweiser grün/rot-Rückmeldung.

### Modul C: Abgrenzungs-Duell & Freitext-Erkennung

- **Option A (Abgrenzungs-Duell):** Realistische Aussagen oder Kurzszenarien zu den wichtigsten Verwechslungspaaren (Auswahl aus 2-3 nahen Kandidaten). Erst NACH der Antwort erscheint eine kompakte Gegenüberstellungs-Box der exakten Trennkriterien.
- **Option B (Aussage / Szenario -> Konzept per Freitext):** Zeigt nur die Beschreibung/Aussage (ohne Namen/Code). Nutzer tippt die Lösung frei ein. Tolerante Auswertung (Normalisierung, Synonyme, Levenshtein-Tippfehlertoleranz), automatische Einteilung in `Sicher` / `Unsicher` / `Wiederholen`, Repetitions-Modus und eigener Speicherstand.

### Modul D: Angewandtes Fall- / Praxislabor (streng sequenziell)

- Zeigt immer nur **genau einen Fall aufs Mal** (`Fall X von N`, Fortschrittsbalken, keine Auswahlleiste zum Überspringen).
- Realistisches Arbeitsblatt / Auswahlbogen mit dem vollständigen relevanten Konzept-Pool (in auf-/zuklappbaren Gruppen, mit Live-Suche und Zähler der gewählten Elemente), passend zur Prüfungsmodalität (z. B. Diagnose-/Befundbogen, Analyse-Checkliste, Schrittfolge).
- **2-Stufen-Pflicht pro Fall:**

  - Stufe 1: Lösung prüfen -> Trefferanalyse + automatisches farbliches Markieren der relevanten Belegstellen direkt im Falltext.
  - Stufe 2: 1-2 gezielte Vertiefungs- oder Transferfragen zum Fall (z. B. Folgefragen, Ausnahmen, Querverbindungen, Exploration).
  - Erst nach Abschluss beider Stufen wird "Nächster Fall" freigeschaltet.

### Modul E: Voll-Deck-Sprint, Vergleichskarten & Prüfungsfragen

- **Voll-Deck-Sprint:** Trainiert eine zentrale Querschnittsdimension (z. B. Datenquellen, Zeitkriterien, Formeln, Grenzwerte, Zuständigkeiten) immer über **alle** prüfungsrelevanten Elemente ohne künstliche 10er/20er-Begrenzung, mit Tastaturkürzeln (`1`-`4`) und "Nur Fehler wiederholen".
- **Vergleichs- / Wandelkarten (optional, z. B. alt vs. neu, Theorie A vs. B):** Zuerst nur eine aktive Quick-Check-Frage zeigen; die beiden Vergleichskästchen mit der Lösung erst NACH Beantwortung einblenden.
- **Prüfungsfragen-Pool:** Realistische Aufgaben im Stil der echten Prüfung zu allen Lernzielen, mit Themenfilter, ausführlicher Erklärung und Fehler-Wiederholung.

## 3. UX, Gamification & Technische Standards

- **Hinweis-System:** Jede aktive Aufgabe bietet einen dezenten Button "Hinweis einblenden" (gibt einen hilfreichen Denkanstoss oder eine Merkhilfe, ohne die Lösung direkt zu verraten).
- **Gamification & Übersicht:** Permanenter Header mit Gesamtfortschrittsbalken, XP-Zähler, aktueller Serie (Streak), Genauigkeitsanzeige, Status-Zählern (`Sicher` / `Unsicher` / `Wiederholen`) und Button zurück zum 3-Wege-Startbildschirm.
- **Persistenz (`localStorage`):** Eindeutiges Prefix pro App und Version (z. B. `appname_v1_`). Speichert Lernstatus, Position in sequenziellen Modi, XP/Streak, laufenden 30er-Prüfungslauf und die komplette Prüfungshistorie. Jedes Modul hat einen klaren Reset-Button (mit Sicherheitsabfrage).
- **Single-File & Zero-Dependency:** Eine einzige HTML-Datei mit eingebettetem CSS und sauberem Vanilla JS. Keine externen CDNs, Fonts oder Frameworks, damit die App sofort offline und im Preview funktioniert.
- **Light-Mode-Kontrastschutz:** Setze für alle `<input>`, `<textarea>`, `<select>` und `<option>` explizit `background-color: #ffffff; color: #0f172a; border: 1.5px solid #cbd5e1;` und `color-scheme: light;`, damit niemals unlesbare dunkle Felder entstehen.
- **Sprache:** Passe Sprache und Orthografie an den Nutzer an (bei Deutsch in der Schweiz konsequent "ss" statt Eszett, natürliche Fachterminologie aus den Unterlagen).
