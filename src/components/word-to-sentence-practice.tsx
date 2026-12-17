"use client";

import Link from "next/link";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { ChallengeWord, Difficulty, selectSessionWords } from "@/data/word-challenge";
import { AttemptStatus, WordAttempt, WordChallengeSession, readWordSessions, saveWordSession } from "@/lib/practice-storage";
import { useCountdown } from "@/hooks/use-countdown";
import { Icon } from "@/components/icon";
import { ShareMenu } from "@/components/share-menu";

type Mode = "type" | "speak";
type SpeechRecognitionAlternative = { transcript: string };
type SpeechRecognitionResult = ArrayLike<SpeechRecognitionAlternative>;
type SpeechRecognitionEvent = { results: ArrayLike<SpeechRecognitionResult> };
type SpeechRecognitionErrorEvent = { error: string };
type SpeechRecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void;
  stop: () => void;
  abort: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
type SpeechWindow = Window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor };

const timeOptions = [15, 30, 60];
const wordOptions = [5, 10, 15, 20];

export function WordToSentencePractice() {
  const [difficulty, setDifficulty] = useState<Difficulty>("Beginner");
  const [timeSetting, setTimeSetting] = useState(30);
  const [wordCount, setWordCount] = useState(5);
  const [mode, setMode] = useState<Mode>("speak");
  const [autoNext, setAutoNext] = useState(true);
  const [words, setWords] = useState<ChallengeWord[]>([]);
  const [index, setIndex] = useState(0);
  const [sentence, setSentence] = useState("");
  const [attempts, setAttempts] = useState<WordAttempt[]>([]);
  const [phase, setPhase] = useState<"settings" | "active" | "paused" | "between" | "summary">("settings");
  const [lastAttempt, setLastAttempt] = useState<WordAttempt | null>(null);
  const [notice, setNotice] = useState("");
  const [speechSupported, setSpeechSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [storageMessage, setStorageMessage] = useState("");
  const [sessionStartedAt, setSessionStartedAt] = useState<number | null>(null);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const transitionLock = useRef(false);
  const activeWord = words[index];

  const finishAttempt = useCallback((status: AttemptStatus, remaining: number) => {
    if (!activeWord || transitionLock.current) return;
    transitionLock.current = true;
    recognitionRef.current?.stop();
    setListening(false);
    const attempt: WordAttempt = {
      wordId: activeWord.id,
      word: activeWord.word,
      sentence: status === "skipped" ? "" : sentence.trim() || (mode === "speak" ? "Practised aloud" : ""),
      status,
      timeTakenSeconds: Math.max(0, timeSetting - remaining),
    };
    const updated = [...attempts, attempt];
    setAttempts(updated);
    setLastAttempt(attempt);
    setSentence("");
    setNotice(status === "timed-out" ? "Time is up for this word." : status === "skipped" ? "Word skipped." : "Sentence saved.");
    if (index + 1 >= words.length) {
      setPhase("summary");
      return;
    }
    if (status === "skipped" || autoNext) {
      setIndex(current => current + 1);
      setNotice(status === "timed-out" ? "Time is up. Here’s your next word." : "");
      transitionLock.current = false;
      return;
    }
    setPhase("between");
  }, [activeWord, sentence, mode, timeSetting, attempts, index, words.length, autoNext]);

  const onExpire = useCallback(() => finishAttempt("timed-out", 0), [finishAttempt]);
  const timer = useCountdown(timeSetting, onExpire);
  const currentTimer = useRef(timer);
  currentTimer.current = timer;

  useEffect(() => {
    const speechWindow = window as SpeechWindow;
    setSpeechSupported(Boolean(speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition));
    return () => { recognitionRef.current?.abort(); };
  }, []);

  useEffect(() => {
    transitionLock.current = false;
  }, [index]);

  useEffect(() => {
    if (!notice) return undefined;
    const timeout = window.setTimeout(() => setNotice(""), 3500);
    return () => window.clearTimeout(timeout);
  }, [notice]);

  useEffect(() => {
    if (index > 0 && sessionStartedAt && phase === "active") currentTimer.current.start();
  }, [index, sessionStartedAt, phase]);

  const startSession = () => {
    const previouslyUsedIds = readWordSessions().flatMap(session => session.attempts.map(attempt => attempt.wordId));
    const selected = selectSessionWords(difficulty, wordCount, Math.random, previouslyUsedIds);
    if (selected.length < wordCount) {
      setNotice("There are not enough words in this level for that session size yet.");
      return;
    }
    setWords(selected);
    setIndex(0);
    setAttempts([]);
    setLastAttempt(null);
    setSentence("");
    setStorageMessage("");
    setSessionStartedAt(Date.now());
    setPhase("active");
    transitionLock.current = false;
    window.setTimeout(() => currentTimer.current.start(), 0);
  };

  const submitSentence = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!sentence.trim() && mode !== "speak") { setNotice("Write or say a sentence before submitting."); return; }
    finishAttempt("submitted", timer.remaining);
    timer.pause();
  };

  const skipWord = () => { timer.pause(); finishAttempt("skipped", timer.remaining); };
  const nextWord = () => {
    if (index + 1 >= words.length) { setPhase("summary"); return; }
    setIndex(current => current + 1);
    setPhase("active");
    transitionLock.current = false;
    window.setTimeout(() => currentTimer.current.start(), 0);
  };

  const pausePractice = () => { recognitionRef.current?.stop(); setListening(false); timer.pause(); setPhase("paused"); };
  const resumePractice = () => { setPhase("active"); timer.resume(); };

  const endSession = () => {
    timer.pause();
    recognitionRef.current?.abort();
    setListening(false);
    setPhase("summary");
  };

  useEffect(() => {
    if (phase !== "summary" || !sessionStartedAt) return;
    const session: WordChallengeSession = {
      sessionId: typeof crypto !== "undefined" && "randomUUID" in crypto ? crypto.randomUUID() : `session-${sessionStartedAt}`,
      date: new Date(sessionStartedAt).toISOString(),
      difficulty,
      timePerWordSeconds: timeSetting,
      numberOfWords: wordCount,
      attempts,
      completionStatus: attempts.length === wordCount ? "completed" : "ended-early",
      totalPracticeTimeSeconds: attempts.reduce((total, attempt) => total + attempt.timeTakenSeconds, 0),
    };
    setStorageMessage(saveWordSession(session) ? "This session was saved on this device." : "This session could not be saved in this browser.");
    setSessionStartedAt(null);
  }, [phase, sessionStartedAt, difficulty, timeSetting, wordCount, attempts]);

  const startRecognition = () => {
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) { setSpeechError("Speech recognition is unavailable here. You can still type your sentence."); return; }
    setSpeechError("");
    recognitionRef.current?.abort();
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = true;
    recognition.continuous = true;
    recognition.onresult = event => {
      const transcript = Array.from(event.results).map(result => result[0]?.transcript ?? "").join(" ").trim();
      if (transcript) setSentence(transcript);
    };
    recognition.onerror = event => {
      setListening(false);
      setSpeechError(event.error === "not-allowed" || event.error === "service-not-allowed" ? "Microphone permission was denied. Type your sentence instead." : event.error === "no-speech" ? "No speech was detected. Try again or type your sentence." : "Speech recognition stopped. You can type your sentence instead.");
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    try { recognition.start(); setListening(true); }
    catch { setSpeechError("Could not start speech recognition. You can type your sentence instead."); setListening(false); }
  };

  const restart = () => { timer.reset(timeSetting); setPhase("settings"); setAttempts([]); setWords([]); setIndex(0); setSessionStartedAt(null); setNotice(""); setStorageMessage(""); setSentence(""); };

  const attempted = attempts.length;
  const submittedCount = attempts.filter(item => item.status === "submitted").length;
  const skippedCount = attempts.filter(item => item.status === "skipped").length;
  const timeoutCount = attempts.filter(item => item.status === "timed-out").length;
  const completion = wordCount ? Math.round((attempted / wordCount) * 100) : 0;

  return <div className="practice-page">
    <div className="practice-topline"><Link href="/tools" className="practice-back">← All tools</Link><span>WORD TO SENTENCE CHALLENGE</span></div>
    {phase === "settings" && <section className="practice-settings"><div className="eyebrow eyebrow-muted">A FEW MINUTES FOR YOU</div><h1>Make a sentence.<br/><em>Make it yours.</em></h1><p className="practice-lede">Take one word at a time and turn it into a sentence. There are no perfect answers here.</p>
      <div className="setting-group"><h2>Choose your level</h2><div className="segmented-options">{(["Beginner", "Intermediate", "Advanced"] as Difficulty[]).map(option => <button key={option} className={difficulty === option ? "selected" : ""} onClick={() => setDifficulty(option)}>{option}</button>)}</div></div>
      <div className="settings-row"><div className="setting-group"><h2>Time per word</h2><div className="choice-options">{timeOptions.map(option => <button key={option} className={timeSetting === option ? "selected" : ""} onClick={() => setTimeSetting(option)}>{option}<small>sec</small></button>)}</div></div><div className="setting-group"><h2>Number of words</h2><div className="choice-options">{wordOptions.map(option => <button key={option} className={wordCount === option ? "selected" : ""} onClick={() => setWordCount(option)}>{option}<small>words</small></button>)}</div></div></div>
      <div className="setting-group"><h2>How would you like to practise?</h2><div className="mode-options"><button className={mode === "speak" ? "mode-card selected" : "mode-card"} onClick={() => setMode("speak")}><span className="mode-icon"><Icon name="mic"/></span><span><strong>Speak a sentence</strong><small>{speechSupported ? "Speak aloud; transcript is optional" : "Speak aloud; typing is available"}</small></span><i/></button><button className={mode === "type" ? "mode-card selected" : "mode-card"} onClick={() => setMode("type")}><span className="mode-icon"><Icon name="type"/></span><span><strong>Type a sentence</strong><small>Use writing as an alternative</small></span><i/></button></div></div>
      <label className="auto-next-setting"><input type="checkbox" checked={autoNext} onChange={event => setAutoNext(event.target.checked)}/><span><strong>Auto Next</strong><small>Move to the next word after submitting or when time runs out.</small></span></label>
      <button className="button button-primary start-challenge" onClick={startSession}>Start Practice <Icon name="arrow" size={17}/></button>
    </section>}

    {(phase === "active" || phase === "paused" || phase === "between") && activeWord && <section className="challenge-shell"><div className="challenge-header"><div><div className="eyebrow eyebrow-muted">{difficulty.toUpperCase()} PRACTICE</div><h1>Word <span>{index + 1}</span> <small>of {words.length}</small></h1></div><button className="end-practice" onClick={endSession}>End Practice <span>×</span></button></div><div className="challenge-progress"><div style={{ width: `${((index + (phase === "between" ? 1 : 0)) / words.length) * 100}%` }}/></div>
      {phase === "between" ? <div className="between-panel"><div className="result-mark"><Icon name={lastAttempt?.status === "submitted" ? "check" : "audio"}/></div><div className="eyebrow eyebrow-muted">{lastAttempt?.status === "timed-out" ? "TIME IS UP" : "NICE WORK"}</div><h2>{lastAttempt?.status === "timed-out" ? "That’s your time." : "Your sentence is saved."}</h2><p><strong>{lastAttempt?.word}</strong>{lastAttempt?.sentence ? ` — “${lastAttempt.sentence}”` : " — no sentence recorded this time."}</p><button className="button button-primary" onClick={nextWord}>Next word <Icon name="arrow" size={17}/></button></div> : <>
        <div className="challenge-body"><div className="word-focus"><div className="word-kicker">MAKE A SENTENCE WITH</div><div className="challenge-word">{activeWord.word}<span>.</span></div><details className="hint-details"><summary>Need a little inspiration? <span>+</span></summary><p className="word-meaning">Meaning: {activeWord.meaningHi}</p><p>{activeWord.example}</p></details></div>
          <div className="timer-panel"><div className="timer-label">{phase === "paused" ? "PAUSED" : "TIME REMAINING"}</div><div className={timer.remaining <= 5 ? "timer-value urgent" : "timer-value"}>{formatTime(timer.remaining)}</div><div className="timer-caption">{phase === "paused" ? "Take a breath. Resume when you’re ready." : "One thought at a time."}</div><div className="timer-track"><span style={{ width: `${(timer.remaining / timeSetting) * 100}%` }}/></div></div>
        </div>
        <form className="sentence-form" onSubmit={submitSentence}>{mode === "speak" && <div className="voice-first"><strong>Say a sentence with “{activeWord.word}”</strong><span>Speak aloud, with or without a transcript. Keep going even if speech recognition is unavailable.</span><button className={listening ? "button button-primary voice-button listening" : "button button-primary voice-button"} type="button" onClick={listening ? () => recognitionRef.current?.stop() : startRecognition} disabled={phase === "paused" || !speechSupported}>{listening ? "Stop listening" : speechSupported ? "🎙 Speak now" : "Speech recognition unavailable"}</button></div>}<details className={mode === "speak" ? "optional-writing" : "optional-writing"} open={mode === "type"}><summary>{mode === "speak" ? "Add an optional transcript or type instead" : "Your sentence"}</summary><label htmlFor="sentence-entry">{mode === "speak" ? "Optional transcript" : "Your sentence"}</label><div className="sentence-input-wrap"><textarea id="sentence-entry" value={sentence} onChange={event => setSentence(event.target.value)} placeholder={`Write a sentence using “${activeWord.word}”…`} disabled={phase === "paused"} rows={3}/></div></details>
          {mode === "speak" && <p className="speech-note">{!speechSupported ? "Speech recognition isn’t available in this browser. You can type your sentence instead." : "Speech recognition availability varies by browser and device. Your audio isn’t stored."}</p>}{speechError && <p className="speech-error" role="status">{speechError}</p>}
          <div className="sentence-actions"><button className="button button-primary submit-sentence" type="submit" disabled={phase === "paused"}>{mode === "speak" ? "Done speaking — continue" : "Submit sentence"} <Icon name="arrow" size={17}/></button><div className="secondary-actions"><button type="button" className="quiet-button" onClick={skipWord}><Icon name="arrow" size={16}/> Skip word</button>{phase === "paused" ? <button type="button" className="quiet-button" onClick={resumePractice}>▶ Resume</button> : <button type="button" className="quiet-button" onClick={pausePractice}>Ⅱ Pause</button>}</div></div>
        </form></>}
      {notice && phase !== "between" && <p className="practice-notice" role="status">{notice}</p>}
      <div className="recent-attempts"><div className="recent-heading">THIS SESSION <span>{attempted} completed</span></div>{attempts.slice(-3).reverse().map((attempt, attemptIndex) => <div className="attempt-row" key={`${attempt.wordId}-${attemptIndex}`}><span className={`attempt-status ${attempt.status}`}>{attempt.status === "submitted" ? "✓" : attempt.status === "skipped" ? "↷" : "◷"}</span><strong>{attempt.word}</strong><span className="attempt-sentence">{attempt.sentence || statusLabel(attempt.status)}</span><span>{attempt.timeTakenSeconds}s</span></div>)}</div>
    </section>}

    {phase === "summary" && <section className="summary-shell"><div className="summary-top"><div className="summary-icon"><Icon name="spark" size={22}/></div><div className="eyebrow eyebrow-muted">PRACTICE COMPLETE</div><h1>You showed up.<br/><em>That’s what counts.</em></h1><p>{attempts.length === wordCount ? "You completed every word in this session." : "Your session ended early. Every bit of practice counts."}</p></div><div className="summary-stats"><div><strong>{attempted}<small>/{wordCount}</small></strong><span>Words attempted</span></div><div><strong>{submittedCount}</strong><span>Sentences submitted</span></div><div><strong>{skippedCount}</strong><span>Words skipped</span></div><div><strong>{timeoutCount}</strong><span>Times up</span></div><div><strong>{formatTime(attempts.reduce((sum, attempt) => sum + attempt.timeTakenSeconds, 0))}</strong><span>Active practice time</span></div><div><strong>{completion}%</strong><span>Session completed</span></div></div><div className="summary-results"><h2>Your words</h2>{attempts.length === 0 ? <p className="empty-results">No words were attempted this time. Start a new session whenever you’re ready.</p> : attempts.map((attempt, resultIndex) => <div className="summary-result" key={`${attempt.wordId}-${resultIndex}`}><div><strong>{resultIndex + 1}. {attempt.word}</strong><span>{attempt.sentence || statusLabel(attempt.status)}</span></div><div className="result-meta"><span className={`status-pill ${attempt.status}`}>{statusLabel(attempt.status)}</span><span>{attempt.timeTakenSeconds}s</span></div></div>)}</div><p className="storage-message" role="status">{storageMessage}</p><div className="summary-actions"><ShareMenu text={`I completed a FluentDay Word to Sentence session: ${attempted} of ${wordCount} words attempted, ${submittedCount} sentences submitted, ${skippedCount} skipped, and ${formatTime(attempts.reduce((sum, attempt) => sum + attempt.timeTakenSeconds, 0))} of speaking practice. ${attempts.filter(attempt => attempt.sentence && attempt.sentence !== "Practised aloud").map(attempt => `${attempt.word}: ${attempt.sentence}`).join("; ")}`} path="/tools/word-to-sentence" label="Share this session"/><button className="button button-primary" onClick={restart}>Practise again <Icon name="arrow" size={17}/></button><Link className="button button-outline" href="/tools">Back to all tools</Link></div></section>}
  </div>;
}

function formatTime(seconds: number) { const safe = Math.max(0, seconds); return `${String(Math.floor(safe / 60)).padStart(2, "0")}:${String(safe % 60).padStart(2, "0")}`; }
function statusLabel(status: AttemptStatus) { return status === "timed-out" ? "Time expired" : status === "skipped" ? "Skipped" : "Submitted"; }
