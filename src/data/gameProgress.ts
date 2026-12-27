const SCORES_KEY = 'playverse_scores';
const FAVORITES_KEY = 'playverse_favorites';
const PROGRESS_KEY = 'playverse_progress';
const HISTORY_KEY = 'playverse_history';

export interface GameScore {
  gameId: string;
  highScore: number;
  totalPlays: number;
  lastPlayed: string;
}

export interface GameProgress {
  gameId: string;
  level: number;
  state: Record<string, unknown>;
  savedAt: string;
}

export function getHighScore(gameId: string): number {
  try {
    const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || '{}');
    return scores[gameId]?.highScore || 0;
  } catch { return 0; }
}

export function setHighScore(gameId: string, score: number): void {
  try {
    const scores = JSON.parse(localStorage.getItem(SCORES_KEY) || '{}');
    const current = scores[gameId] || { highScore: 0, totalPlays: 0 };
    scores[gameId] = {
      highScore: Math.max(current.highScore, score),
      totalPlays: current.totalPlays + 1,
      lastPlayed: new Date().toISOString(),
    };
    localStorage.setItem(SCORES_KEY, JSON.stringify(scores));
  } catch {}
}

export function getAllScores(): Record<string, GameScore> {
  try {
    return JSON.parse(localStorage.getItem(SCORES_KEY) || '{}');
  } catch { return {}; }
}

export function isFavorite(gameId: string): boolean {
  try {
    const favs: string[] = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    return favs.includes(gameId);
  } catch { return false; }
}

export function toggleFavorite(gameId: string): boolean {
  try {
    const favs: string[] = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
    const idx = favs.indexOf(gameId);
    if (idx >= 0) { favs.splice(idx, 1); } else { favs.push(gameId); }
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
    return idx < 0;
  } catch { return false; }
}

export function getFavorites(): string[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
  } catch { return []; }
}

export function saveProgress(gameId: string, level: number, state: Record<string, unknown>): void {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    all[gameId] = { gameId, level, state, savedAt: new Date().toISOString() };
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(all));
  } catch {}
}

export function getProgress(gameId: string): GameProgress | null {
  try {
    const all = JSON.parse(localStorage.getItem(PROGRESS_KEY) || '{}');
    return all[gameId] || null;
  } catch { return null; }
}

export function addToHistory(gameId: string): void {
  try {
    const history: string[] = JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
    const filtered = history.filter(id => id !== gameId);
    filtered.unshift(gameId);
    localStorage.setItem(HISTORY_KEY, JSON.stringify(filtered.slice(0, 20)));
  } catch {}
}

export function getHistory(): string[] {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]');
  } catch { return []; }
}
