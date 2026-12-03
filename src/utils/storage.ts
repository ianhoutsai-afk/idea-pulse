import { BoardSnapshot, Idea } from '../types';
import { SEED_IDEAS } from '../data/seedIdeas';

const IDEAS_KEY = 'ideapulse_ideas_v1';
const VOTED_IDEAS_KEY = 'ideapulse_voted_ideas_v1';
const LIKED_COMMENTS_KEY = 'ideapulse_liked_comments_v1';
const AUTHOR_KEY = 'ideapulse_author_v1';
const THEME_KEY = 'ideapulse_theme_v1';

export function loadIdeas(): Idea[] {
  try {
    const raw = localStorage.getItem(IDEAS_KEY);
    if (!raw) return SEED_IDEAS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed) && parsed.length > 0) {
      return parsed;
    }
    return SEED_IDEAS;
  } catch {
    return SEED_IDEAS;
  }
}

export function saveIdeas(ideas: Idea[]): void {
  localStorage.setItem(IDEAS_KEY, JSON.stringify(ideas));
}

export function loadVotedIds(): Set<string> {
  try {
    const raw = localStorage.getItem(VOTED_IDEAS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function saveVotedIds(ids: Set<string>): void {
  localStorage.setItem(VOTED_IDEAS_KEY, JSON.stringify([...ids]));
}

export function loadLikedCommentIds(): Set<string> {
  try {
    const raw = localStorage.getItem(LIKED_COMMENTS_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

export function saveLikedCommentIds(ids: Set<string>): void {
  localStorage.setItem(LIKED_COMMENTS_KEY, JSON.stringify([...ids]));
}

export function loadAuthorName(): string {
  return localStorage.getItem(AUTHOR_KEY) ?? '';
}

export function saveAuthorName(name: string): void {
  localStorage.setItem(AUTHOR_KEY, name);
}

export function loadTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'light' || saved === 'dark') return saved;
  if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    return 'dark';
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  localStorage.setItem(THEME_KEY, theme);
}

export function resetBoardData(): Idea[] {
  localStorage.removeItem(IDEAS_KEY);
  localStorage.removeItem(VOTED_IDEAS_KEY);
  localStorage.removeItem(LIKED_COMMENTS_KEY);
  return SEED_IDEAS;
}

export function exportBoardSnapshot(ideas: Idea[]): string {
  const snapshot: BoardSnapshot = {
    version: 1,
    exportedAt: Date.now(),
    ideas,
  };
  return JSON.stringify(snapshot, null, 2);
}

export function parseBoardSnapshot(jsonText: string): Idea[] {
  const parsed = JSON.parse(jsonText);
  const ideas = Array.isArray(parsed) ? parsed : parsed?.ideas;
  if (!Array.isArray(ideas)) {
    throw new Error('格式不正確，找不到點子清單');
  }
  return ideas;
}

export function formatRelativeTime(timestamp: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - timestamp) / 1000));
  if (diffSec < 60) return '剛剛';
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin} 分鐘前`;
  const diffHour = Math.floor(diffMin / 60);
  if (diffHour < 24) return `${diffHour} 小時前`;
  const diffDay = Math.floor(diffHour / 24);
  if (diffDay < 30) return `${diffDay} 天前`;
  return new Date(timestamp).toLocaleDateString('zh-TW');
}
