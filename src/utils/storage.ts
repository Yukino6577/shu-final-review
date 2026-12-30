import { MockRecord, StudyStatus, UserProgress } from '../types';

const STORAGE_KEY = 'shu-final-review-progress-v1';
const THEME_KEY = 'shu-final-review-theme-v1';

export const DEFAULT_PROGRESS: UserProgress = {
  status: {},
  bookmarks: {},
  answers: {},
  notes: {},
  readChapters: {},
  mockHistory: [],
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      status: parsed.status ?? {},
      bookmarks: parsed.bookmarks ?? {},
      answers: parsed.answers ?? {},
      notes: parsed.notes ?? {},
      readChapters: parsed.readChapters ?? {},
      mockHistory: Array.isArray(parsed.mockHistory) ? parsed.mockHistory : [],
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // ignore quota errors
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const raw = localStorage.getItem(THEME_KEY);
    return raw === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}

export function toggleStatus(
  prev: UserProgress,
  questionId: string,
  target: StudyStatus
): UserProgress {
  const nextStatus = prev.status[questionId] === target ? 'none' : target;
  return {
    ...prev,
    status: {
      ...prev.status,
      [questionId]: nextStatus,
    },
  };
}

export function addMockRecord(prev: UserProgress, record: MockRecord): UserProgress {
  return {
    ...prev,
    mockHistory: [record, ...prev.mockHistory].slice(0, 20),
  };
}
