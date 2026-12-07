# Psychdle Hub · ZHAW Design- & Control-Standard

Dieses Dokument definiert den verbindlichen visuellen Stil (**Klares akademisches Hell-Design / ZHAW-Studienlook**) sowie die einheitliche Steuerung für alle bestehenden und künftigen Lernmodule in **Psychdle Hub**.

## 1. Visuelle Leitlinien (ZHAW-Studienlook)

- **Farben (Hell-Modus, hohe Lesbarkeit):**
  - Seiten-Hintergrund: `#F8FAFC`
  - Kartenfläche: `#FFFFFF` mit `1px solid #E2E8F0` (flach, ohne schwere Schatten, keine dicken linken Balken)
  - Primärtext: `#0F172A`, Sekundärtext: `#475569`, Hilfstext: `#64748B`
  - ZHAW-Primärakzent (Buttons, aktive Tabs, Fortschrittsbalken): `#005A9C` (Hover `#004377`, Soft `#EBF4FB`)
  - Semantik: Sicher `#047857` / `#ECFDF5`, Unsicher/Hinweis `#B45309` / `#FFFBEB`, Wiederholen/Fehler `#BE123C` / `#FFF1F2`
- **Typografie:**
  - Überschriften: `Plus Jakarta Sans` (600–800)
  - Fliesstext & Controls: `DM Sans` (400–700)
  - Zahlen, Codes & Timer: `IBM Plex Mono` (`font-variant-numeric: tabular-nums`)
- **Kein doppelter Rahmen / kein Start-Screen im Modul:**
  - Die **Übersicht («Was möchtest du heute trainieren?»)**, die obere Fach-Navigation und die Tab-Leiste werden zentral von Psychdle Hub gerendert.
  - Module sollen deshalb **keinen** eigenen Startbildschirm («Direkt zur App») und keinen dunklen Header mitbringen; beim Einbau blendet `/modules/zhaw-theme.css` interne Header/Startscreens automatisch aus.
- **Formulierungen & Orientierungs-Emojis:**
  - Konsistente Begriffe: **Fach / Modul**, **Übersicht**, **Trainingsbereich**, **Direkt starten** (nie «Direkt zur App» oder «Unterapp»).
  - Einheitliche Navigations-Emojis für schnelles Scannen: `🏠` Übersicht, `🗺️` Mindmap/Board, `✍️` Definitionen, `🧩` Matrix, `🔗` Verbinden & Zuordnen, `⚔️` Abgrenzung/Duell, `🩺` Klinische Fälle/Labor, `⚡` Sprint & Prüfung.
  - Schweizer Rechtschreibung (`ss` statt `ß`).

## 2. Einheitliche Controls & feste Positionen

In jedem Modul und jeder Übungskarte gelten **dieselben Beschriftungen** und **dieselbe Reihenfolge von links nach rechts** in einer Aktionsleiste (`.zhaw-action-bar`):

| Position | Rolle | Einheitliche Beschriftung | Stil |
| :--- | :--- | :--- | :--- |
| 1 (ganz links) | Zurücksetzen | `Zurücksetzen` | Weiss mit rotem Rand (`#BE123C`) |
| 2 (links) | Vorheriges Element | `← Zurück` | Weiss mit neutralem Rand (`#CBD5E1`) |
| 3 (links) | Hilfestellung | `Hinweis anzeigen` / `Hinweis ausblenden` | Warmes Gelb (`#FFFBEB`, `#92400E`) |
| 4 (rechts) | Lösung kontrollieren | `Prüfen` | ZHAW-Blau (`#005A9C`, weisser Text) |
| 5 (ganz rechts) | Nächstes Element | `Weiter →` | ZHAW-Blau (`#005A9C`, weisser Text) |

Alle Touch-Ziele haben mindestens `40px`–`44px` Höhe und bleiben einzeilig (`whitespace-nowrap`).

## 3. Technische Schnittstelle für neue Module

1. Direkt nach `<head>` im Modul-HTML einfügen:
   ```html
   <script src="/modules/psychdle-bridge.js" data-module="<modul-id>"></script>
   ```
2. Tab-Wechsel von der zentralen ZHAW-Tab-Leiste unterstützen:
   - Entweder `window.switchTab(tabId)` bereitstellen oder Tab-Buttons mit `data-tab="<tabId>"` versehen.
3. Spielstand per `localStorage.setItem('<modul-id>_v1_state', JSON.stringify(state))` speichern – die Bridge sichert ihn automatisch update-sicher unter `psychdle_canonical_state_<modul-id>` und synchronisiert ihn mit Firestore.
4. Komplexitätsgewichtete XP in **jeder** Übung direkt vor `localStorage.setItem(...)` melden:
   ```js
   if (window.psychdleAwardXp) {
     window.psychdleAwardXp(xp, 'Übungsname', { correctDelta: 1, casesDelta: 0 });
   }
   ```
   Richtwerte nach Komplexität: Sortier-Karte `6 XP` (+`15 XP` Runden-Bonus), Quick-Check / Matrix Leicht / Sprint `10–12 XP`, Duell / Matrix Mittel / Vergleich `15 XP`, Freitext / Definition / Prüfungsfrage `20 XP`, Code-Baukasten / 3–4-Spalten-Matrix / Kprim `25–30 XP` (inkl. Teilpunkte), Linien-Verbinden `5 XP` pro Treffer (+`10 XP` Perfekt-Bonus), Fallvignette / Diagnose-Labor `15–20 XP` pro Treffer + `45 XP` Fallabschluss, 30er-Prüfung `30–120 XP` Abschluss-Bonus.

## 4. Kopiervorlage für künftige Gemini-Chats

Wenn du ein neues Lernmodul in Gemini generierst, kannst du diesen Absatz direkt in deinen Prompt kopieren:

> Gestalte das Modul strikt im klaren akademischen Hell-Design (ZHAW-Studienlook): Hintergrund `#F8FAFC`, flache weisse Karten `#FFFFFF` mit `1px solid #E2E8F0` (Radius `14px`), Primärfarbe ZHAW-Blau `#005A9C`, Schriften `Plus Jakarta Sans` (Titel), `DM Sans` (Text) und `IBM Plex Mono` (Zahlen/Codes, `tabular-nums`). Baue keinen separaten Startbildschirm («Direkt zur App») und keinen dunklen Header ein – beginne direkt mit den Trainings-Tabs und stelle eine globale Funktion `window.switchTab(tabId)` bereit. Verwende in allen Übungen einheitliche Buttons an fester Position von links nach rechts: links `Zurücksetzen`, `← Zurück`, `Hinweis anzeigen`, rechts `Prüfen` und `Weiter →`. Verwende Schweizer Rechtschreibung (`ss` statt `ß`) und speichere den Lernstand in einem einzigen JSON-Objekt im `localStorage`.
