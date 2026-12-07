const STORAGE_KEY = 'bwl_studio_v1';

const DEFAULT_STATE = {
  completedChapters: [],
  quizStats: {},
  flashcardMastery: {},
  theme: 'light',
  lastChapterId: 'ch-01',
};

let state = loadState();
const listeners = new Set();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_STATE,
      ...parsed,
      completedChapters: Array.isArray(parsed.completedChapters) ? parsed.completedChapters : [],
      quizStats: parsed.quizStats && typeof parsed.quizStats === 'object' ? parsed.quizStats : {},
      flashcardMastery:
        parsed.flashcardMastery && typeof parsed.flashcardMastery === 'object'
          ? parsed.flashcardMastery
          : {},
    };
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
  for (const fn of listeners) {
    fn(state);
  }
}

export function subscribeState(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getState() {
  return state;
}

export function isChapterCompleted(chapterId) {
  return state.completedChapters.includes(chapterId);
}

export function toggleChapterDone(chapterId) {
  const idx = state.completedChapters.indexOf(chapterId);
  if (idx >= 0) {
    state.completedChapters.splice(idx, 1);
  } else {
    state.completedChapters.push(chapterId);
  }
  saveState();
  return idx < 0;
}

export function setLastChapter(chapterId) {
  if (state.lastChapterId !== chapterId) {
    state.lastChapterId = chapterId;
    saveState();
  }
}

export function recordQuizAnswer(questionId, isCorrect) {
  const prev = state.quizStats[questionId] || { attempts: 0, correct: 0, lastCorrect: false };
  state.quizStats[questionId] = {
    attempts: prev.attempts + 1,
    correct: prev.correct + (isCorrect ? 1 : 0),
    lastCorrect: Boolean(isCorrect),
  };
  saveState();
}

export function setCardStatus(cardId, status) {
  if (!status) {
    delete state.flashcardMastery[cardId];
  } else {
    state.flashcardMastery[cardId] = status; // 'known' | 'learning'
  }
  saveState();
}

export function setTheme(theme) {
  state.theme = theme === 'dark' ? 'dark' : 'light';
  document.documentElement.setAttribute('data-theme', state.theme);
  saveState();
}

export function toggleTheme() {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
  return state.theme;
}

export function resetProgress() {
  const currentTheme = state.theme;
  state = structuredClone(DEFAULT_STATE);
  state.theme = currentTheme;
  saveState();
}

export function getOverallProgress(totalChapters = 19) {
  const done = state.completedChapters.length;
  const pct = totalChapters > 0 ? Math.round((done / totalChapters) * 100) : 0;
  const answeredIds = Object.keys(state.quizStats);
  const quizCorrect = answeredIds.filter((id) => state.quizStats[id].lastCorrect).length;
  const knownCards = Object.values(state.flashcardMastery).filter((s) => s === 'known').length;
  return {
    done,
    totalChapters,
    pct,
    quizAnswered: answeredIds.length,
    quizCorrect,
    knownCards,
  };
}
