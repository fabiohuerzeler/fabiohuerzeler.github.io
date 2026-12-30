import type { ModuleId } from '../types/platform';

export interface DuelVariantOption {
  /** Safe slug matching ^[a-zA-Z0-9_\-:]+$ (max 60 chars) */
  id: string;
  /** Full button label shown in DuelGamePicker */
  label: string;
  /** Compact suffix shown in the Duel Header Bar / gameTitle */
  shortLabel: string;
}

export interface DuelVariantGroup {
  /** Heading for the Level-4 (or Level-3 when no subTabs) selector */
  stepLabel: string;
  options: DuelVariantOption[];
}

const DEF_DIR_KONZEPT: DuelVariantGroup = {
  stepLabel: 'Abfragerichtung',
  options: [
    { id: 'dir:fwd', label: '📝 Konzept → Definition', shortLabel: 'Konzept → Definition' },
    { id: 'dir:rev', label: '🔄 Definition → Konzept', shortLabel: 'Definition → Konzept' },
    { id: 'dir:cloze', label: '🧩 Lückentext', shortLabel: 'Lückentext' },
  ],
};

const MATRIX_LEICHT_MITTEL: DuelVariantGroup = {
  stepLabel: 'Schwierigkeitsstufe',
  options: [
    { id: 'mx:easy', label: '🟢 Leicht', shortLabel: 'Leicht' },
    { id: 'mx:mid', label: '🟡 Mittel', shortLabel: 'Mittel' },
  ],
};

const MC_POOL_TYPES: DuelVariantGroup = {
  stepLabel: 'Fragetyp',
  options: [
    { id: 'mctype:all', label: 'Alle Formate', shortLabel: 'Alle Formate' },
    { id: 'mctype:atyp', label: 'Typ A+', shortLabel: 'Typ A+' },
    { id: 'mctype:a-', label: 'Typ A-', shortLabel: 'Typ A-' },
    { id: 'mctype:multi', label: 'Typ N / Multi', shortLabel: 'Typ N' },
    { id: 'mctype:kprim', label: 'Kprim', shortLabel: 'Kprim' },
  ],
};

const KP1_LERNZIELE_GROUP: DuelVariantGroup = {
  stepLabel: 'Reihenfolge & Fragetyp',
  options: [
    { id: 'lz:skript:all', label: 'Linear (Skript 1–6) · Alle Typen', shortLabel: 'Linear · Alle' },
    { id: 'lz:unit:all', label: 'Nach Störungsbild · Alle Typen', shortLabel: 'Störungsbild · Alle' },
    { id: 'lz:skript:single', label: 'Typ A (Single Choice)', shortLabel: 'Typ A' },
    { id: 'lz:skript:kprim', label: 'Kprim (4 Aussagen R/F)', shortLabel: 'Kprim' },
    { id: 'lz:skript:match', label: 'Dropdown / Zuordnung', shortLabel: 'Zuordnung' },
    { id: 'lz:skript:orig', label: 'Nur Original-Vorlesungsfragen', shortLabel: 'Original-Fragen' },
  ],
};

/**
 * Lookup key format: `${moduleId}:${tabId}:${subIndex}`
 * (use subIndex = -1 for modes without Level-3 subTabs, such as Lernziele).
 */
const DUEL_VARIANTS_MAP: Record<string, DuelVariantGroup> = {
  // ==================== AMDPdle ====================
  'amdpdle:mindmap:1': {
    stepLabel: 'Abfragerichtung',
    options: [
      { id: 'dir:fwd', label: '📝 Symptom → Definition', shortLabel: 'Symptom → Definition' },
      { id: 'dir:rev', label: '🔄 Definition → Symptom', shortLabel: 'Definition → Symptom' },
      { id: 'dir:cloze', label: '🧩 Lückentext', shortLabel: 'Lückentext' },
    ],
  },
  'amdpdle:lernziele:-1': KP1_LERNZIELE_GROUP,

  // ==================== ICDdle ====================
  'icddle:mindmap:1': {
    stepLabel: 'Abfragerichtung',
    options: [
      { id: 'dir:fwd', label: '📝 Diagnose → Kriterien', shortLabel: 'Diagnose → Kriterien' },
      { id: 'dir:rev', label: '🔄 Kriterien → Diagnose', shortLabel: 'Kriterien → Diagnose' },
      { id: 'dir:cloze', label: '🧩 Lückentext', shortLabel: 'Lückentext' },
    ],
  },
  'icddle:connect:2': {
    stepLabel: 'Schwierigkeitsstufe',
    options: [
      { id: 'mx:easy', label: '🟢 Leicht · Gruppenname', shortLabel: 'Leicht' },
      { id: 'mx:med', label: '🟡 Mittel · Gruppencode', shortLabel: 'Mittel' },
      { id: 'mx:hard', label: '🔴 Schwer · Code-Baukasten', shortLabel: 'Schwer' },
    ],
  },
  'icddle:lernziele:-1': KP1_LERNZIELE_GROUP,

  // ==================== KVTdle ====================
  'kvtdle:board:1': DEF_DIR_KONZEPT,
  'kvtdle:sys:0': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:motive', label: 'Beziehungsmotiv ↔ Grundbedürfnis (Sachse)', shortLabel: 'Sachse-Motive' },
      { id: 'deck:ttmc', label: 'TTMC-Phase ↔ Therapeutenrolle', shortLabel: 'TTMC-Phasen' },
      { id: 'deck:wellen', label: 'Intervention ↔ KVT-Welle', shortLabel: 'KVT-Wellen' },
      { id: 'deck:fehler', label: 'Logischer Fehler (Beck) ↔ Beispiel', shortLabel: 'Beck-Fehler' },
      { id: 'deck:strategien', label: '4F-Strategie / Schema ↔ Beschreibung', shortLabel: '4F-Strategien' },
    ],
  },
  'kvtdle:sys:1': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:wellen', label: 'Interventionen den 3 Wellen zuordnen', shortLabel: '3 Wellen' },
      { id: 'deck:sorkc', label: 'Bausteine in S, O, R und C sortieren', shortLabel: 'SORCK' },
      { id: 'deck:vsm', label: 'Vulnerabilitäts-Stress-Modell (4 Faktoren)', shortLabel: 'VSM' },
      { id: 'deck:rebenen', label: 'Problemverhalten (R) auf 4 Ebenen verteilen', shortLabel: '4 R-Ebenen' },
    ],
  },
  'kvtdle:sys:2': {
    stepLabel: 'Schwierigkeitsstufe',
    options: [
      { id: 'mx:easy', label: '🟢 Leicht (Kachel)', shortLabel: 'Leicht' },
      { id: 'mx:mid', label: '🟡 Mittel (Modell/Theorie)', shortLabel: 'Mittel' },
      { id: 'mx:hard', label: '🔴 Schwer (3-Spalten-Matrix)', shortLabel: 'Schwer' },
    ],
  },
  'kvtdle:lernziele:-1': {
    stepLabel: 'Trainingsmodus',
    options: [
      { id: 'lz:train', label: '🎯 240 Fall-Aussagen trainieren', shortLabel: 'Fall-Aussagen' },
    ],
  },

  // ==================== FREUDdle ====================
  'freuddle:tab1:1': {
    stepLabel: 'Abfragerichtung',
    options: [
      { id: 'dir:fwd', label: '📝 Konzept → Erklärung', shortLabel: 'Konzept → Erklärung' },
      { id: 'dir:rev', label: '🔄 Erklärung → Konzept', shortLabel: 'Erklärung → Konzept' },
      { id: 'dir:cloze', label: '🧩 Lückentext', shortLabel: 'Lückentext' },
    ],
  },
  'freuddle:tab2:1': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:epochs', label: 'Deck 1: Epochen & Strömungen (12 Karten)', shortLabel: 'Epochen' },
      { id: 'deck:technique', label: 'Deck 2: Die 4 Säulen der Technik (12 Karten)', shortLabel: 'Technik-Säulen' },
      { id: 'deck:defense', label: 'Deck 3: Abwehr-Ebenen & Strukturniveau (9 Karten)', shortLabel: 'Abwehr & Struktur' },
    ],
  },
  'freuddle:tab2:2': {
    stepLabel: 'Schwierigkeitsstufe',
    options: [
      { id: 'mx:1', label: '🟢 Stufe 1: Leicht (Epoche/Schule)', shortLabel: 'Stufe 1' },
      { id: 'mx:2', label: '🟡 Stufe 2: Mittel (Tabellen-Spalte)', shortLabel: 'Stufe 2' },
      { id: 'mx:3', label: '🔴 Stufe 3: Schwer (4-Dropdown-Matrix)', shortLabel: 'Stufe 3' },
    ],
  },
  'freuddle:lernziele:-1': {
    stepLabel: 'Reihenfolge & Fragetyp',
    options: [
      { id: 'lz:unit:all', label: 'Nach Themenblock · Alle Typen', shortLabel: 'Themenblock · Alle' },
      { id: 'lz:skript:all', label: 'Nach Mikroscript · Alle Typen', shortLabel: 'Mikroscript · Alle' },
      { id: 'lz:unit:single', label: 'Typ A+ / A- (Single Choice)', shortLabel: 'Typ A+/A-' },
      { id: 'lz:unit:kprim', label: 'Kprim (4 Aussagen R/F)', shortLabel: 'Kprim' },
      { id: 'lz:unit:match', label: 'Dropdown / Zuordnung', shortLabel: 'Zuordnung' },
    ],
  },

  // ==================== HUMANdle ====================
  'humandle:tab1:1': DEF_DIR_KONZEPT,
  'humandle:tab2:0': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:0', label: 'Begründer & Humanistische Ansätze', shortLabel: 'Begründer' },
      { id: 'deck:1', label: 'Arbeitsfoki («Arbeit mit…») & Ansätze', shortLabel: 'Arbeitsfoki' },
      { id: 'deck:2', label: 'Philosophische Wurzeln & Kernprinzipien', shortLabel: 'Wurzeln' },
      { id: 'deck:3', label: 'Psychotherapieforschung: Studien & Kennzahlen', shortLabel: 'Forschung' },
    ],
  },
  'humandle:tab2:1': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:0', label: 'Die vier Kräfte der Psychotherapie', shortLabel: 'Vier Kräfte' },
      { id: 'deck:1', label: 'Phasen des humanistischen Therapieprozesses', shortLabel: 'Therapiephasen' },
      { id: 'deck:2', label: 'Kontextuelle vs. Spezifische Wirkfaktoren (Strauss)', shortLabel: 'Wirkfaktoren' },
      { id: 'deck:3', label: 'Die 4 Grundmotivationen (Längle)', shortLabel: '4 Grundmotivationen' },
    ],
  },
  'humandle:tab2:2': MATRIX_LEICHT_MITTEL,
  'humandle:tab5:2': MC_POOL_TYPES,
  'humandle:lernziele:-1': {
    stepLabel: 'Reihenfolge & Fragetyp',
    options: [
      { id: 'lz:unit:all', label: 'Nach Prüfungsblock · Alle Typen', shortLabel: 'Prüfungsblock · Alle' },
      { id: 'lz:skript:all', label: 'Nach Foliensatz · Alle Typen', shortLabel: 'Foliensatz · Alle' },
      { id: 'lz:unit:single', label: 'Typ A+ / A- (Single Choice)', shortLabel: 'Typ A+/A-' },
      { id: 'lz:unit:multi', label: 'Typ N (Mehrfachauswahl)', shortLabel: 'Typ N' },
      { id: 'lz:unit:kprim', label: 'Kprim (4 Aussagen R/F)', shortLabel: 'Kprim' },
      { id: 'lz:unit:match', label: 'Dropdown / Zuordnung', shortLabel: 'Zuordnung' },
      { id: 'lz:unit:orig', label: 'Nur Original-Beispielfragen', shortLabel: 'Original-Fragen' },
    ],
  },

  // ==================== SYSTEMdle ====================
  'systemdle:tab1:1': DEF_DIR_KONZEPT,
  'systemdle:tab2:0': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:0', label: 'Systemische Schulen & Leitmethoden', shortLabel: 'Schulen' },
      { id: 'deck:1', label: 'Diagnostik, Genogramm & Praxiskonzepte', shortLabel: 'Diagnostik' },
      { id: 'deck:2', label: 'Theoretiker:innen & Schlüsselkonzepte', shortLabel: 'Theoretiker:innen' },
    ],
  },
  'systemdle:tab2:1': {
    stepLabel: 'Deck wählen',
    options: [
      { id: 'deck:0', label: 'Die 4 Arten Systemischen Fragens', shortLabel: '4 Fragearten' },
      { id: 'deck:1', label: '4 Dimensionen der Systemdiagnostik (Davidson)', shortLabel: 'Systemdiagnostik' },
      { id: 'deck:2', label: "Die 4 A's der Auftragsklärung", shortLabel: "4 A's" },
      { id: 'deck:3', label: 'Kybernetik 1. vs. 2. Ordnung', shortLabel: 'Kybernetik' },
      { id: 'deck:4', label: 'Mechanistisches vs. Systemisches Weltbild', shortLabel: 'Weltbild' },
    ],
  },
  'systemdle:tab2:2': MATRIX_LEICHT_MITTEL,
  'systemdle:tab5:2': MC_POOL_TYPES,
  'systemdle:lernziele:-1': {
    stepLabel: 'Reihenfolge & Fragetyp',
    options: [
      { id: 'lz:skript:all', label: 'Linear (Foliensatz) · Alle Typen', shortLabel: 'Foliensatz · Alle' },
      { id: 'lz:unit:all', label: 'Nach Themenblock · Alle Typen', shortLabel: 'Themenblock · Alle' },
      { id: 'lz:skript:single', label: 'Typ A (Single Choice)', shortLabel: 'Typ A' },
      { id: 'lz:skript:kprim', label: 'Kprim (4 Aussagen R/F)', shortLabel: 'Kprim' },
      { id: 'lz:skript:match', label: 'Dropdown / Zuordnung', shortLabel: 'Zuordnung' },
      { id: 'lz:skript:orig', label: 'Nur Original-Mentimeter', shortLabel: 'Original-Mentimeter' },
    ],
  },
};

export function getDuelVariantGroup(
  moduleId: ModuleId,
  tabId: string,
  subIndex: number,
): DuelVariantGroup | null {
  const key = `${moduleId}:${tabId}:${subIndex}`;
  return DUEL_VARIANTS_MAP[key] ?? null;
}

export function getDefaultDuelSubMode(
  moduleId: ModuleId,
  tabId: string,
  subIndex: number,
): string {
  const group = getDuelVariantGroup(moduleId, tabId, subIndex);
  return group?.options[0]?.id ?? '';
}

export function resolveDuelSubMode(
  moduleId: ModuleId,
  tabId: string,
  subIndex: number,
  candidate?: string | null,
): string {
  const group = getDuelVariantGroup(moduleId, tabId, subIndex);
  if (!group) return '';
  if (candidate && group.options.some((o) => o.id === candidate)) {
    return candidate;
  }
  return group.options[0]?.id ?? '';
}

export function getDuelVariantShortLabel(
  moduleId: ModuleId,
  tabId: string,
  subIndex: number,
  subMode?: string | null,
): string {
  if (!subMode) return '';
  const group = getDuelVariantGroup(moduleId, tabId, subIndex);
  if (!group) return '';
  const found = group.options.find((o) => o.id === subMode);
  return found ? found.shortLabel : '';
}
