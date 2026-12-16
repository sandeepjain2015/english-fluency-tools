"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Icon } from "@/components/icon";
import { ShareMenu } from "@/components/share-menu";
import { tools } from "@/data/tools";

type ProgressSession = { slug: string; date: string; durationSeconds: number; completed: number };
const phaseTwoKey = "fluentday.phase-two.sessions.v1";
const wordSessionKey = "fluentday.word-to-sentence.sessions.v1";

export default function ProgressPage() {
  const [sessions, setSessions] = useState<ProgressSession[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const phaseTwoRaw: unknown = JSON.parse(localStorage.getItem(phaseTwoKey) ?? "[]");
      const wordsRaw: unknown = JSON.parse(localStorage.getItem(wordSessionKey) ?? "[]");
      const phaseTwo = Array.isArray(phaseTwoRaw) ? phaseTwoRaw.filter(isPhaseTwoSession) : [];
      const words = Array.isArray(wordsRaw) ? wordsRaw.filter(isWordSession) : [];
      setSessions([
        ...phaseTwo,
        ...words.map(session => ({ slug: "word-to-sentence", date: session.date, durationSeconds: session.totalPracticeTimeSeconds, completed: session.attempts.length })),
      ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date)));
    } catch {
      setSessions([]);
    }
    setLoaded(true);
  }, []);

  const stats = useMemo(() => {
    const totalSeconds = sessions.reduce((sum, session) => sum + session.durationSeconds, 0);
    const today = dateKey(new Date());
    const activeDays = new Set(sessions.map(session => dateKey(new Date(session.date)))).size;
    return {
      totalSeconds,
      activeDays,
      prompts: sessions.reduce((sum, session) => sum + session.completed, 0),
      todayCount: sessions.filter(session => dateKey(new Date(session.date)) === today).length,
    };
  }, [sessions]);

  const week = useMemo(() => {
    const days = Array.from({ length: 7 }, (_, offset) => {
      const date = new Date(); date.setHours(0, 0, 0, 0); date.setDate(date.getDate() - (6 - offset));
      const key = dateKey(date);
      const seconds = sessions.filter(session => dateKey(new Date(session.date)) === key).reduce((sum, session) => sum + session.durationSeconds, 0);
      return { key, label: new Intl.DateTimeFormat(undefined, { weekday: "short" }).format(date), seconds };
    });
    return days;
  }, [sessions]);
  const maxWeekSeconds = Math.max(60, ...week.map(day => day.seconds));

  if (!loaded) return <main className="progress-page"><div className="progress-loading" role="status">Loading your practice history…</div></main>;

  if (sessions.length === 0) return <main className="progress-page"><section className="progress-empty"><div className="tool-icon blue"><Icon name="spark"/></div><div className="eyebrow eyebrow-muted">MY PROGRESS</div><h1>Your practice story<br/>starts soon.</h1><p>Your completed practice sessions will appear here. Choose a tool, speak out loud, and your history will build on this device.</p><Link href="/tools" className="button button-primary">Explore practice tools <Icon name="arrow" size={17}/></Link></section></main>;

  return <main className="progress-page">
    <header className="progress-heading"><div><div className="eyebrow eyebrow-muted">MY PROGRESS</div><h1>Your practice story.</h1><p>A record of the time you have spent practising English.</p></div><div className="progress-heading-actions"><ShareMenu text={`I have completed ${sessions.length} English practice sessions on FluentDay, spending ${formatDuration(stats.totalSeconds)} practising and completing ${stats.prompts} prompts. Keep practising with me:`} path="/progress" label="Share progress"/><Link href="/tools" className="button button-primary">Practise now <Icon name="arrow" size={17}/></Link></div></header>
    <section className="progress-stats" aria-label="Practice summary">
      <ProgressStat label="Practice sessions" value={String(sessions.length)} detail={`${stats.todayCount} today`} icon="spark" />
      <ProgressStat label="Time practised" value={formatDuration(stats.totalSeconds)} detail="Across all tools" icon="audio" />
      <ProgressStat label="Prompts completed" value={String(stats.prompts)} detail="Keep speaking regularly" icon="check" />
      <ProgressStat label="Active days" value={String(stats.activeDays)} detail="Days with practice" icon="messages" />
    </section>
    <div className="progress-columns">
      <section className="progress-panel"><div className="progress-panel-heading"><div><h2>This week</h2><p>Practice time by day</p></div><span>LAST 7 DAYS</span></div>
        <div className="week-chart" role="img" aria-label={`Practice minutes this week: ${week.map(day => `${day.label}, ${Math.round(day.seconds / 60)} minutes`).join("; ")}`}>
          {week.map(day => <div className="week-day" key={day.key}><span className="week-bar-value">{day.seconds >= 60 ? `${Math.round(day.seconds / 60)}m` : day.seconds ? "<1m" : ""}</span><div className="week-bar-track"><div className={day.seconds ? "week-bar has-practice" : "week-bar"} style={{ height: `${day.seconds ? Math.max(8, Math.round(day.seconds / maxWeekSeconds * 100)) : 0}%` }}/></div><span className="week-day-label">{day.label}</span></div>)}
        </div>
      </section>
      <section className="progress-panel progress-tools"><div className="progress-panel-heading"><div><h2>Tools you’ve used</h2><p>Your completed sessions by tool</p></div></div>
        {tools.map(tool => {
          const count = sessions.filter(session => session.slug === tool.slug).length;
          return count ? <Link className="progress-tool-row" href={`/tools/${tool.slug}`} key={tool.slug}><span className={`tool-icon ${tool.accent}`}><Icon name={tool.icon} size={18}/></span><span className="progress-tool-name">{tool.name}</span><strong>{count}</strong></Link> : null;
        })}
      </section>
    </div>
    <section className="progress-panel progress-recent"><div className="progress-panel-heading"><div><h2>Recent practice</h2><p>Your latest completed sessions</p></div></div>
      {sessions.slice(0, 10).map((session, index) => {
        const tool = tools.find(item => item.slug === session.slug);
        return <div className="recent-session" key={`${session.slug}-${session.date}-${index}`}><span className={`tool-icon ${tool?.accent ?? "lavender"}`}><Icon name={tool?.icon ?? "spark"} size={18}/></span><div className="recent-session-main"><strong>{tool?.name ?? "Practice session"}</strong><span>{new Date(session.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</span></div><div className="recent-session-meta"><strong>{session.completed} prompts</strong><span>{formatDuration(session.durationSeconds)}</span></div></div>;
      })}
    </section>
    <p className="progress-footnote">History is saved in this browser on this device.</p>
  </main>;
}

function ProgressStat({ label, value, detail, icon }: { label: string; value: string; detail: string; icon: string }) {
  return <article className="progress-stat"><span className="progress-stat-icon"><Icon name={icon} size={19}/></span><span className="progress-stat-label">{label}</span><strong>{value}</strong><small>{detail}</small></article>;
}

function isPhaseTwoSession(value: unknown): value is ProgressSession {
  if (!value || typeof value !== "object") return false;
  const item = value as Partial<ProgressSession>;
  return typeof item.slug === "string" && tools.some(tool => tool.slug === item.slug) && typeof item.date === "string" && Number.isFinite(Date.parse(item.date)) && Number.isFinite(item.durationSeconds) && Number.isFinite(item.completed);
}

function isWordSession(value: unknown): value is { date: string; totalPracticeTimeSeconds: number; attempts: unknown[] } {
  if (!value || typeof value !== "object") return false;
  const item = value as { date?: unknown; totalPracticeTimeSeconds?: unknown; attempts?: unknown };
  return typeof item.date === "string" && Number.isFinite(Date.parse(item.date)) && typeof item.totalPracticeTimeSeconds === "number" && Array.isArray(item.attempts);
}

function dateKey(date: Date) { return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`; }
function formatDuration(seconds: number) {
  const minutes = Math.max(0, Math.round(seconds / 60));
  if (minutes < 60) return `${minutes} min`;
  const hours = Math.floor(minutes / 60);
  return `${hours} hr${hours === 1 ? "" : "s"}${minutes % 60 ? ` ${minutes % 60} min` : ""}`;
}
