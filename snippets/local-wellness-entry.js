/**
 * Representative Space Care local wellness entry snippet.
 *
 * This is simplified portfolio code. It does not include private app code,
 * analytics identifiers, credentials, or App Store configuration.
 */

const JOURNAL_KEY = "spaceCare.journalEntries";

export function saveMoodEntry({ moodRating, note }) {
  const entries = loadEntries();

  const entry = {
    id: crypto.randomUUID(),
    moodRating: Number(moodRating),
    note: String(note || "").trim(),
    createdAt: new Date().toISOString(),
  };

  localStorage.setItem(JOURNAL_KEY, JSON.stringify([...entries, entry]));
  return entry;
}

export function loadEntries() {
  try {
    return JSON.parse(localStorage.getItem(JOURNAL_KEY) || "[]");
  } catch {
    return [];
  }
}

export function todaysEntryExists(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  return loadEntries().some((entry) => entry.createdAt.startsWith(today));
}

