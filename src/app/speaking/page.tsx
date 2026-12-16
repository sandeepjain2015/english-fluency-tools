import Link from "next/link";
import { tools } from "@/data/tools";
import { ToolCard } from "@/components/tool-card";

export default function SpeakingPage() {
  const speaking = tools.filter(tool => tool.category === "Speaking");
  return <div className="page-shell"><section className="page-heading"><div className="eyebrow eyebrow-muted">SPEAKING PRACTICE</div><h1>Find your <em>speaking flow.</em></h1><p>Low-pressure ways to put your thoughts into words and feel more at ease speaking English.</p><Link href="/tools" className="back-link">← All tools</Link></section><section className="library-grid">{speaking.map(tool => <ToolCard key={tool.slug} tool={tool}/>)}</section></div>;
}
