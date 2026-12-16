export type AttemptStatus = "submitted" | "skipped" | "timed-out";
export type WordAttempt = {
  wordId: string;
  word: string;
  sentence: string;
  status: AttemptStatus;
  timeTakenSeconds: number;
};
export type WordChallengeSession = {
  sessionId: string;
  date: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  timePerWordSeconds: number;
  numberOfWords: number;
  attempts: WordAttempt[];
  completionStatus: "completed" | "ended-early";
  totalPracticeTimeSeconds: number;
};

const STORAGE_KEY = "fluentday.word-to-sentence.sessions.v1";

export function readWordSessions(storage?: Storage): WordChallengeSession[] {
  try {
    const target = storage ?? (typeof window === "undefined" ? undefined : window.localStorage);
    const raw = target?.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter(isSession) : [];
  } catch {
    return [];
  }
}

export function saveWordSession(session: WordChallengeSession, storage?: Storage): boolean {
  try {
    const target = storage ?? (typeof window === "undefined" ? undefined : window.localStorage);
    if (!target) return false;
    const sessions = readWordSessions(target);
    target.setItem(STORAGE_KEY, JSON.stringify([session, ...sessions].slice(0, 50)));
    return true;
  } catch {
    return false;
  }
}

function isSession(value: unknown): value is WordChallengeSession {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<WordChallengeSession>;
  return typeof item.sessionId === "string" && typeof item.date === "string" && Array.isArray(item.attempts) &&
    (item.completionStatus === "completed" || item.completionStatus === "ended-early");
}
