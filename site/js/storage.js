// Fremdrift per rom lagres i localStorage. Alle kall er pakket i try/catch,
// slik at siden fortsatt fungerer i privat modus (fremdriften glemmes da ved omlasting).

const PREFIX = 'julegaate:';
const memory = new Map();

export function emptyProgress() {
  return { solved: 0, answers: {}, start: null, end: null, hints: {}, wrong: 0 };
}

export function loadProgress(roomId) {
  try {
    const raw = localStorage.getItem(PREFIX + roomId);
    if (raw) return { ...emptyProgress(), ...JSON.parse(raw) };
  } catch {
    /* ignorer */
  }
  return memory.get(roomId) ?? emptyProgress();
}

export function saveProgress(roomId, progress) {
  memory.set(roomId, progress);
  try {
    localStorage.setItem(PREFIX + roomId, JSON.stringify(progress));
  } catch {
    /* ignorer */
  }
}

export function resetProgress(roomId) {
  memory.delete(roomId);
  try {
    localStorage.removeItem(PREFIX + roomId);
  } catch {
    /* ignorer */
  }
}

// Luker som er skrapt opp før tiden (liste med dagnummer).
const SCRATCH_KEY = PREFIX + 'skrapt';

export function loadScratched() {
  try {
    const raw = localStorage.getItem(SCRATCH_KEY);
    if (raw) return new Set(JSON.parse(raw));
  } catch {
    /* ignorer */
  }
  return new Set(memory.get(SCRATCH_KEY) ?? []);
}

export function saveScratched(days) {
  const list = [...days].sort((a, b) => a - b);
  memory.set(SCRATCH_KEY, list);
  try {
    localStorage.setItem(SCRATCH_KEY, JSON.stringify(list));
  } catch {
    /* ignorer */
  }
}

export function resetScratched() {
  memory.delete(SCRATCH_KEY);
  try {
    localStorage.removeItem(SCRATCH_KEY);
  } catch {
    /* ignorer */
  }
}
