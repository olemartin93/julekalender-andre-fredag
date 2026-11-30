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
