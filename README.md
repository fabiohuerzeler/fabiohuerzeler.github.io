# Psychdle Hub · Prüfungsvorbereitung Angewandte Psychologie (ZHAW VZ25)

Einheitliche Web-Lernplattform, die **AMDPdle**, **ICDdle**, **KVTdle** und **FREUDdle** unter einer gemeinsamen Mobile-First-Oberfläche mit Firebase-Synchronisierung, Gamification (XP, Level, Tages-Streak, Abzeichen) und Top-20-/Wochen-Leaderboard vereint.

## Module & Routen
- `/` – Hub mit Gesamtfortschritt, KPIs und Modul-Kacheln
- `/amdpdle` – AMDPdle (Psychischer Befund, 100 Symptome, 20 Fallvignetten)
- `/icddle` – ICDdle (ICD-10 & ICD-11, 60 Diagnosen, 15 Diagnose-Fälle)
- `/kvtdle` – KVTdle (KVT-Fallkonzeption, 10-Kachel-Board, 6 Fall-Nachweise)
- `/freuddle` – FREUDdle (Psychodynamische Ansätze, 81 Konzepte, 12 Fälle, A-Typ/Kprim)
- `/leaderboard` – Rangliste (Gesamt-XP & Woche, Top 20 + eigene Platzierung, nur Pseudonyme)
- `/profil` – Pseudonym-Verwaltung, Abzeichen & Modul-Übersicht

## Entwicklung
```bash
npm install
npm run dev
npm run build
```