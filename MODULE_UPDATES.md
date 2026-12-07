# Modul-Updates & neue Lernmodule einbinden (Update-Guide)

**Psychdle Hub** ist so aufgebaut, dass Spielstände bei jedem Modul-Update erhalten bleiben – sowohl lokal im Browser als auch geräteübergreifend in Firestore.

## 1. Ein bestehendes Modul aktualisieren (z. B. AMDPdle v2)
1. Lege die getestete Einzel-HTML-Datei über die bestehende Datei unter `public/modules/<modul-id>/index.html` (z. B. `public/modules/amdpdle/index.html`).
2. Füge direkt nach `<head>` diese eine Zeile ein (oder lass sie im Chat automatisch einfügen):
   ```html
   <script src="/modules/psychdle-bridge.js" data-module="amdpdle"></script>
   ```
3. **Spielstand-Schutz:** Selbst wenn die neue Version intern einen neuen `localStorage`-Schlüssel verwendet (z. B. `amdpdle_beta_v2_state` statt `v1`), überträgt die Bridge den bestehenden kanonischen Spielstand (`psychdle_canonical_state_<modul-id>`) automatisch vor dem Modulstart. Bereits gesetzte `sicher`-Markierungen, Fälle, XP, Level, Streak und Abzeichen bleiben vollständig erhalten.

## 2. Ein brandneues Modul hinzufügen (z. B. `sozdle` oder `statdle`)
1. Speichere die HTML-Datei unter `public/modules/<neue-id>/index.html` mit dem Bridge-Tag `<script src="/modules/psychdle-bridge.js" data-module="<neue-id>"></script>` im `<head>`.
2. Ergänze genau **einen Eintrag** im Array `MODULES` in `src/data/modules.ts` (ID, Route, Titel, Kurskürzel, Umfang, Akzentfarbe).
3. Hub-Kachel, Route (`/<neue-id>`), Modul-Umschalter, Profil-Fortschrittstabelle, Gamification-Auswertung und Firestore-Cloud-Sync (`users/{uid}/modules/<neue-id>`) funktionieren danach automatisch ohne Änderungen an den Firestore Security Rules.
