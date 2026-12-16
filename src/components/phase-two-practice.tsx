"use client";

import Link from "next/link";
import { FormEvent, useEffect, useMemo, useRef, useState } from "react";
import { PracticePrompt, phaseTwoContent } from "@/data/phase-two";
import { tools } from "@/data/tools";
import { useCountdown } from "@/hooks/use-countdown";
import { Icon } from "@/components/icon";
import { ShareMenu } from "@/components/share-menu";

type Props = { slug: string };
type Result = { prompt: string; response: string; correct?: boolean; sample?: string; explanation?: string };
type SpeechRecognitionAlternative = { transcript: string };
type SpeechRecognitionResult = ArrayLike<SpeechRecognitionAlternative>;
type SpeechRecognitionEvent = { results: ArrayLike<SpeechRecognitionResult> };
type SpeechRecognitionErrorEvent = { error: string };
type SpeechRecognitionLike = {
  lang: string; interimResults: boolean; continuous: boolean;
  onresult: ((event: SpeechRecognitionEvent) => void) | null;
  onerror: ((event: SpeechRecognitionErrorEvent) => void) | null;
  onend: (() => void) | null;
  start: () => void; stop: () => void; abort: () => void;
};
type SpeechRecognitionConstructor = new () => SpeechRecognitionLike;
type SpeechWindow = Window & { SpeechRecognition?: SpeechRecognitionConstructor; webkitSpeechRecognition?: SpeechRecognitionConstructor };
const durations = [30, 60, 120];

export function PhaseTwoPractice({ slug }: Props) {
  const tool = tools.find(item => item.slug === slug)!;
  const prompts = phaseTwoContent[slug] ?? [];
  const [phase, setPhase] = useState<"settings" | "active" | "summary">("settings");
  const [seconds, setSeconds] = useState(60);
  const [items, setItems] = useState<PracticePrompt[]>([]);
  const [index, setIndex] = useState(0);
  const [response, setResponse] = useState("");
  const [results, setResults] = useState<Result[]>([]);
  const [feedback, setFeedback] = useState("");
  const [speechSupported, setSpeechSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const [speechError, setSpeechError] = useState("");
  const [selectedWords, setSelectedWords] = useState<string[]>([]);
  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const startAt = useRef(0);
  const prompt = items[index];
  const isBuilder = slug === "sentence-builder";
  const isHindi = slug === "hindi-to-english";
  const isTimed = !isBuilder && !isHindi;
  const timer = useCountdown(seconds, () => advance("Time is up"));
  const availableWords = useMemo(() => prompt?.words?.filter((_, wordIndex) => {
    const used = selectedWords.filter(word => word === prompt.words?.[wordIndex]).length;
    const total = prompt.words?.slice(0, wordIndex + 1).filter(word => word === prompt.words?.[wordIndex]).length ?? 0;
    return total > used;
  }) ?? [], [prompt, selectedWords]);

  useEffect(() => {
    const speechWindow = window as SpeechWindow;
    setSpeechSupported(Boolean(speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition));
    return () => { recognitionRef.current?.abort(); window.speechSynthesis?.cancel(); };
  }, []);

  function begin() {
    const chosen = [...prompts].sort(() => Math.random() - 0.5).slice(0, Math.min(5, prompts.length));
    setItems(chosen); setIndex(0); setResponse(""); setResults([]); setFeedback(""); setSelectedWords([]);
    startAt.current = Date.now(); setPhase("active");
    if (isTimed) window.setTimeout(() => timer.start(), 0);
  }

  function advance(message?: string, correct?: boolean) {
    if (!prompt || phase !== "active") return;
    timer.pause();
    recognitionRef.current?.stop(); setListening(false);
    const answer = isBuilder ? `${selectedWords.join(" ")}.` : response.trim();
    const nextResults = [...results, { prompt: prompt.prompt, response: answer, ...(correct === undefined ? {} : { correct }), ...(prompt.answers?.[0] ? { sample: prompt.answers[0] } : {}), ...(prompt.explanation ? { explanation: prompt.explanation } : {}) }];
    setResults(nextResults); setFeedback("");
    if (index + 1 >= items.length) {
      setPhase("summary");
      try {
        const key = "fluentday.phase-two.sessions.v1";
        const previous: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
        const sessions = Array.isArray(previous) ? previous : [];
        localStorage.setItem(key, JSON.stringify([{ slug, date: new Date().toISOString(), completed: nextResults.length, durationSeconds: Math.max(0, Math.round((Date.now() - startAt.current) / 1000)) }, ...sessions].slice(0, 50)));
      } catch { /* Storage may be unavailable; the session still completes. */ }
      return;
    }
    setIndex(index + 1); setResponse(""); setSelectedWords([]);
    if (isTimed) window.setTimeout(() => timer.start(), 0);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    if (isBuilder) {
      const answer = `${selectedWords.join(" ")}.`;
      const normalized = answer.toLowerCase().replace(/[.!?]+$/, "").trim();
      const correct = Boolean(selectedWords.length && prompt?.answers?.some(item => item.toLowerCase().replace(/[.!?]+$/, "").trim() === normalized));
      setFeedback(correct ? "That sentence is correct." : "Check the word order, then compare with the sample answer.");
      if (prompt?.answers?.length) setFeedback(`${correct ? "Correct!" : "One possible answer:"} ${prompt.answers[0]}`);
      advance(undefined, correct);
      return;
    }
    if (isHindi && !response.trim()) { setFeedback("Speak your translation or type it below before checking."); return; }
    if (isHindi) {
      const norm = response.toLowerCase().replace(/[.!?,'’]/g, "").replace(/\s+/g, " ").trim();
      const correct = Boolean(prompt?.answers?.some(item => item.toLowerCase().replace(/[.!?,'’]/g, "").replace(/\s+/g, " ").trim() === norm));
      advance(correct ? "This matches a sample translation." : "This does not match the sample answers exactly.", correct);
    } else advance();
  }

  function startRecognition() {
    const speechWindow = window as SpeechWindow;
    const Recognition = speechWindow.SpeechRecognition || speechWindow.webkitSpeechRecognition;
    if (!Recognition) { setSpeechError("Speech recognition is unavailable in this browser. You can still practise aloud and continue, or type a response."); return; }
    setSpeechError(""); recognitionRef.current?.abort();
    const recognition = new Recognition();
    recognition.lang = "en-IN";
    recognition.interimResults = true; recognition.continuous = false;
    recognition.onresult = event => {
      const transcript = Array.from(event.results).map(result => result[0]?.transcript ?? "").join(" ").trim();
      if (transcript) setResponse(transcript);
    };
    recognition.onerror = event => {
      setListening(false);
      setSpeechError(event.error === "not-allowed" || event.error === "service-not-allowed" ? "Microphone permission was denied. Practise aloud and continue, or type your response." : event.error === "no-speech" ? "No speech was detected. Try again or type your response." : "Speech recognition stopped. You can still practise aloud or type your response.");
    };
    recognition.onend = () => setListening(false);
    recognitionRef.current = recognition;
    try { recognition.start(); setListening(true); }
    catch { setSpeechError("Could not start speech recognition. You can still practise aloud or type your response."); setListening(false); }
  }

  function speakPrompt() {
    if (!("speechSynthesis" in window)) { setFeedback("Speech playback is unavailable in this browser."); return; }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(prompt?.prompt ?? "");
    utterance.lang = slug === "hindi-to-english" ? "hi-IN" : "en-IN";
    window.speechSynthesis.speak(utterance);
  }

  function restart() { timer.reset(seconds); setPhase("settings"); setItems([]); setIndex(0); setResults([]); setResponse(""); setFeedback(""); }

  return <div className="practice-page">
    <div className="practice-topline"><Link href="/tools" className="practice-back">← All tools</Link><span>{tool.name.toUpperCase()}</span></div>
    {phase === "settings" && <section className="practice-settings"><div className="eyebrow eyebrow-muted">PHASE 2 PRACTICE</div><h1>{titleFor(slug)}<br/><em>{subtitleFor(slug)}</em></h1><p className="practice-lede">{tool.description} Work through a short set of prompts at your own pace.</p>
      {isTimed && <div className="setting-group"><h2>Speaking time</h2><div className="choice-options">{durations.map(value => <button key={value} className={seconds === value ? "selected" : ""} onClick={() => setSeconds(value)}>{value < 60 ? value : value / 60}<small>{value < 60 ? "sec" : "min"}</small></button>)}</div></div>}
      {slug === "tongue-twisters" && <p className="speech-note">Speech playback uses the voices available on your device. This tool does not score pronunciation.</p>}
      {slug === "picture-description" && <p className="speech-note">Each prompt includes a locally written scene description to imagine; no external images or services are used.</p>}
      <button className="button button-primary start-challenge" onClick={begin}>Start Practice <Icon name="arrow" size={17}/></button>
    </section>}

    {phase === "active" && prompt && <section className="challenge-shell"><div className="challenge-header"><div><div className="eyebrow eyebrow-muted">PROMPT {index + 1} OF {items.length}</div><h1>{tool.name}</h1></div><button className="end-practice" onClick={() => { timer.pause(); setPhase("summary"); }}>End Practice <span>×</span></button></div><div className="challenge-progress"><div style={{ width: `${(index / items.length) * 100}%` }}/></div>
      <div className="phase-prompt"><div className="word-kicker">{isHindi ? "TRANSLATE INTO ENGLISH" : isBuilder ? "BUILD A NATURAL SENTENCE" : slug === "tongue-twisters" ? "SAY IT ALOUD" : slug === "picture-description" ? "LOOK CLOSELY AND DESCRIBE" : "YOUR PROMPT"}</div><h2 lang={isHindi ? "hi" : "en"}>{prompt.prompt}</h2>{prompt.detail && <p>{prompt.detail}</p>}
        {prompt.hints && <ul className="phase-hints">{prompt.hints.map(hint => <li key={hint}>{hint}</li>)}</ul>}
      {slug === "tongue-twisters" && <button type="button" className="quiet-button" onClick={speakPrompt}>▶ Hear this phrase</button>}
      {slug === "picture-description" && <SceneIllustration id={prompt.id} description={prompt.detail ?? prompt.prompt} />}
        {isTimed && <div className="phase-timer"><span>{timer.remaining > 0 ? "TIME REMAINING" : "TIME IS UP"}</span><strong className={timer.remaining <= 5 ? "urgent" : ""}>{formatTime(timer.remaining)}</strong><div className="timer-track"><span style={{ width: `${timer.remaining / seconds * 100}%` }}/></div></div>}
      </div>
      <form className="sentence-form" onSubmit={submit}>
        {isBuilder ? <><label>Tap words in order, then say the finished sentence aloud. Tap a chosen word to remove it.</label><div className="word-bank" aria-label="Available words">{availableWords.map((word, i) => <button type="button" key={`${word}-${i}`} onClick={() => setSelectedWords(current => [...current, word])}>{word}</button>)}</div><div className="constructed-sentence" aria-live="polite">{selectedWords.length ? selectedWords.map((word, i) => <button type="button" key={`${word}-${i}`} onClick={() => setSelectedWords(current => current.filter((_, at) => at !== i))}>{word}</button>) : <span>Your sentence will appear here</span>}</div></> : <><div className="voice-first"><strong>{isHindi ? "Say the English translation" : slug === "tongue-twisters" ? "Practise saying the phrase aloud" : "Speak your response aloud"}</strong><span>{isHindi ? "Use the mic to capture words for the sample answer check, or speak without transcription." : "You can capture a transcript or practise aloud without saving words."}</span><button type="button" className={listening ? "button button-primary voice-button listening" : "button button-primary voice-button"} onClick={listening ? () => recognitionRef.current?.stop() : startRecognition} disabled={!speechSupported}>{listening ? "Stop listening" : speechSupported ? "🎙 Speak now" : "Speech recognition unavailable"}</button>{!speechSupported && <small>Practise aloud, then continue below. Type only if you want a written record.</small>}{speechError && <p className="speech-error" role="status">{speechError}</p>}</div><details className="optional-writing"><summary>{isHindi ? "Or type your translation" : "Add optional written notes or transcript"}</summary><label htmlFor="phase-response">{isHindi ? "English translation" : "Written notes (optional)"}</label><div className="sentence-input-wrap"><textarea id="phase-response" rows={3} value={response} onChange={event => setResponse(event.target.value)} placeholder={isHindi ? "Type your translation…" : "Add a note if you like…"}/></div></details></>}
        {feedback && <p className="phase-feedback" role="status">{feedback}</p>}
        <div className="sentence-actions"><button className="button button-primary submit-sentence" type="submit">{isHindi ? "Check spoken translation" : isBuilder ? "I said it — check sentence" : "Done speaking — continue"} <Icon name="arrow" size={17}/></button><div className="secondary-actions">{isTimed && <button type="button" className="quiet-button" onClick={() => timer.running ? timer.pause() : timer.resume()}>{timer.running ? "Ⅱ Pause" : "▶ Resume"}</button>}<button type="button" className="quiet-button" onClick={() => advance("Skipped")}>Skip</button></div></div>
      </form>
    </section>}

    {phase === "summary" && <section className="summary-shell"><div className="summary-top"><div className="summary-icon"><Icon name="spark" size={22}/></div><div className="eyebrow eyebrow-muted">PRACTICE COMPLETE</div><h1>You made time<br/><em>to practise.</em></h1><p>{tool.name}: {results.length} prompt{results.length === 1 ? "" : "s"} completed.</p></div><div className="summary-results"><h2>Your practice</h2>{results.map((item, i) => <div className="summary-result" key={`${item.prompt}-${i}`}><div><strong>{i + 1}. {item.prompt}</strong><span>{item.response || "Practised aloud"}</span>{item.sample && <small>Sample answer: {item.sample}</small>}{item.explanation && <small>{item.explanation}</small>}</div><div className="result-meta"><span>{item.correct === undefined ? "Practised" : item.correct ? "Sample match" : "Keep practising"}</span></div></div>)}</div><p className="storage-message">Practice history is stored locally on this device when browser storage is available.</p><div className="summary-actions"><ShareMenu text={`I completed ${results.length} ${tool.name} prompts on FluentDay. ${results.map((item, index) => `${index + 1}. ${item.prompt}${item.response ? ` My response: ${item.response}` : " (practised aloud)"}`).join("; ")}`} path={`/tools/${slug}`} label="Share this session"/><button className="button button-primary" onClick={restart}>Practise again <Icon name="arrow" size={17}/></button><Link className="button button-outline" href="/tools">Back to all tools</Link></div></section>}
  </div>;
}

function titleFor(slug: string) { return slug === "sentence-builder" ? "Put the words" : slug === "hindi-to-english" ? "Translate a thought" : slug === "tongue-twisters" ? "Warm up your" : slug === "picture-description" ? "Bring a scene" : "Find your words"; }
function subtitleFor(slug: string) { return slug === "sentence-builder" ? "in the right order." : slug === "hindi-to-english" ? "into natural English." : slug === "tongue-twisters" ? "speaking voice." : slug === "picture-description" ? "to life." : "and speak freely."; }
function formatTime(value: number) { return `${String(Math.floor(value / 60)).padStart(2, "0")}:${String(value % 60).padStart(2, "0")}`; }
function SceneIllustration({ id, description }: { id: string; description: string }) {
  const cafe = id.includes("cafe"); const market = id.includes("market");
  return <svg className="scene-illustration" viewBox="0 0 640 230" role="img" aria-label={description}>
    <rect width="640" height="230" rx="12" fill={cafe ? "#f2e9e0" : market ? "#f5f0dc" : "#e9f3ed"}/>
    {cafe ? <><rect x="0" y="0" width="640" height="150" fill="#f1e4d8"/><rect x="420" y="18" width="180" height="115" rx="5" fill="#cce4ee"/><path d="M510 18v115m-90-58h180" stroke="#fff" strokeWidth="8"/><rect x="65" y="112" width="190" height="12" rx="6" fill="#936b50"/><circle cx="110" cy="86" r="21" fill="#d89d78"/><path d="M84 115h53v45H84z" fill="#747db2"/><circle cx="206" cy="86" r="21" fill="#b9825e"/><path d="M180 115h53v45h-53z" fill="#80a889"/><path d="M60 185h225" stroke="#936b50" strokeWidth="9" strokeLinecap="round"/><rect y="160" width="640" height="70" fill="#c49a76"/></> : market ? <><rect y="163" width="640" height="67" fill="#c9a27a"/><path d="M55 70h230l-18 93H75z" fill="#e5a36d"/><path d="M45 70h250l-28-42H72z" fill="#bd6d61"/><path d="M365 85h220l-16 78h-190z" fill="#81ad82"/><path d="M350 85h250l-27-38h-196z" fill="#e4bc69"/><circle cx="117" cy="126" r="15" fill="#cd6659"/><circle cx="163" cy="123" r="16" fill="#e8c04f"/><circle cx="211" cy="127" r="14" fill="#76a96c"/><circle cx="420" cy="122" r="13" fill="#db7190"/><circle cx="464" cy="120" r="14" fill="#f4d66c"/><circle cx="510" cy="122" r="13" fill="#e48a57"/><path d="M313 53v110" stroke="#6f8290" strokeWidth="8"/><circle cx="313" cy="35" r="19" fill="#d49a72"/><path d="M292 62h43v70h-43z" fill="#6682a0"/></> : <><rect y="166" width="640" height="64" fill="#a6c99e"/><circle cx="103" cy="66" r="42" fill="#8fbd83"/><circle cx="101" cy="52" r="30" fill="#78ab75"/><path d="M101 81v93" stroke="#806348" strokeWidth="11"/><path d="M0 180q155-90 320 0t320 0" fill="none" stroke="#e3d4b5" strokeWidth="34"/><rect x="375" y="136" width="122" height="9" rx="4" fill="#8f6648"/><path d="M389 145v31m94-31v31" stroke="#8f6648" strokeWidth="7"/><circle cx="427" cy="119" r="18" fill="#d69a76"/><path d="M406 139h45v40h-45z" fill="#7d88b7"/><ellipse cx="202" cy="154" rx="16" ry="9" fill="#fff"/><circle cx="219" cy="153" r="7" fill="#e9a15f"/><ellipse cx="253" cy="173" rx="17" ry="9" fill="#fff"/><circle cx="270" cy="172" r="7" fill="#e9a15f"/></>}
  </svg>;
}
