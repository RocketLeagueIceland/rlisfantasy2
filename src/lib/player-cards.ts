// RLÍS Replay player cards ("Pappír" design), one 1080x1920 PNG per player in /public/cards/<season>/.
// Generated from players-s12.csv (season stats from ballchasing).

export interface PlayerCardEntry {
  slug: string;
  name: string;
  team: string; // key into RL_TEAM_NAMES and /Teams/<team>.png
  playstyle: string;
  heroValue: string;
  heroLabel: string;
}

export const PLAYER_CARDS_SEASON = 12;
export const PLAYER_CARDS_YEAR = 2026;

export const PLAYER_CARDS: PlayerCardEntry[] = [
  {"slug": "andri", "name": "ANDRI", "team": "dusty", "playstyle": "VÖRN · DEMÓVÉL", "heroValue": "7", "heroLabel": "VÖRSLUR"},
  {"slug": "bjdn", "name": "BJDN!", "team": "omon", "playstyle": "ALHLIÐA · BOOSTFÍKILL", "heroValue": "22", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "bombid1", "name": "BOMBID1", "team": "hamar", "playstyle": "VÖRN · VEGGURINN", "heroValue": "92", "heroLabel": "VÖRSLUR"},
  {"slug": "dagsi", "name": "DAGSI", "team": "omon", "playstyle": "VÖRN · FLUGMAÐUR", "heroValue": "29", "heroLabel": "VÖRSLUR"},
  {"slug": "danni-juice", "name": "DANNI JUICE", "team": "dusty", "playstyle": "VÖRN · BOOSTFÍKILL", "heroValue": "122", "heroLabel": "SKOT"},
  {"slug": "danslan", "name": "DANSLAN.", "team": "omon", "playstyle": "ALHLIÐA · DEMÓVÉL", "heroValue": "2", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "drbamboo", "name": "DRBAMBOO", "team": "flux", "playstyle": "SÓKN · FLUGMAÐUR", "heroValue": "5", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "emiilvald", "name": "EMIILVALD", "team": "dusty", "playstyle": "SÓKN · FLUGMAÐUR", "heroValue": "61", "heroLabel": "VÖRSLUR"},
  {"slug": "jacob", "name": "JACOB", "team": "flux", "playstyle": "ALHLIÐA · JARÐBUNDINN", "heroValue": "22", "heroLabel": "VÖRSLUR"},
  {"slug": "jokull", "name": "JOKULL.", "team": "354esports", "playstyle": "VÖRN · DEMÓVÉL", "heroValue": "6", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "krissi", "name": "KRISSI", "team": "flux", "playstyle": "ALHLIÐA · JARÐBUNDINN", "heroValue": "14", "heroLabel": "MÖRK"},
  {"slug": "lasa", "name": "LASA /&", "team": "thor", "playstyle": "SÓKN · FLUGMAÐUR", "heroValue": "45", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "noahsaki", "name": "NOAHSAKI", "team": "354esports", "playstyle": "ALHLIÐA · DEMÓVÉL", "heroValue": "41", "heroLabel": "MÖRK"},
  {"slug": "osm", "name": "OSM", "team": "hamar", "playstyle": "SÓKN · BOOSTFÍKILL", "heroValue": "48", "heroLabel": "MÖRK"},
  {"slug": "ousic", "name": "OUSIC", "team": "thor", "playstyle": "VÖRN · BOOSTÞJÓFUR", "heroValue": "124", "heroLabel": "SKOT"},
  {"slug": "pabbi4", "name": "PABBI4", "team": "thor", "playstyle": "VÖRN · BOOSTÞJÓFUR", "heroValue": "6", "heroLabel": "MÖRK"},
  {"slug": "pez", "name": "PEZ", "team": "354esports", "playstyle": "VÖRN · HRAÐSKREIÐUR", "heroValue": "47", "heroLabel": "MÖRK"},
  {"slug": "pulse-cryypto", "name": "PULSE CRYYPTO", "team": "dusty", "playstyle": "SÓKN · FLUGMAÐUR", "heroValue": "30", "heroLabel": "VÖRSLUR"},
  {"slug": "regser", "name": "REGSER.", "team": "354esports", "playstyle": "ALHLIÐA · DEMÓVÉL", "heroValue": "14", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "renshiro", "name": "RENSHIRO", "team": "omon", "playstyle": "SÓKN · JARÐBUNDINN", "heroValue": "148", "heroLabel": "SKOT"},
  {"slug": "smari28", "name": "SMARI28^^", "team": "354esports", "playstyle": "SÓKN · BOOSTFÍKILL", "heroValue": "41", "heroLabel": "STOÐSENDINGAR"},
  {"slug": "steb", "name": "STEB", "team": "thor", "playstyle": "ALHLIÐA · HRAÐSKREIÐUR", "heroValue": "34", "heroLabel": "MÖRK"},
  {"slug": "vaddimah", "name": "VADDIMAH", "team": "dusty", "playstyle": "ALHLIÐA · JARÐBUNDINN", "heroValue": "54", "heroLabel": "VÖRSLUR"},
  {"slug": "vano", "name": "VANO", "team": "flux", "playstyle": "VÖRN · VEGGURINN", "heroValue": "61", "heroLabel": "VÖRSLUR"},
  {"slug": "vex", "name": "VEX", "team": "omon", "playstyle": "VÖRN · JARÐBUNDINN", "heroValue": "72", "heroLabel": "VÖRSLUR"},
  {"slug": "villiroe", "name": "VILLIROE", "team": "hamar", "playstyle": "VÖRN · JARÐBUNDINN", "heroValue": "41", "heroLabel": "VÖRSLUR"},
  {"slug": "zerindv", "name": "ZERINDV", "team": "hamar", "playstyle": "ALHLIÐA · BOOSTFÍKILL", "heroValue": "77", "heroLabel": "VÖRSLUR"},
];

export const playerCardSrc = (slug: string) => `/cards/s${PLAYER_CARDS_SEASON}/${slug}.png`;
