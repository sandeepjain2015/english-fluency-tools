import Link from "next/link";
import { tools } from "@/data/tools";
import { ToolCard } from "@/components/tool-card";

export default function VocabularyPage() {
  const vocabulary = tools.filter(tool => tool.category === "Vocabulary");
  return <div className="page-shell"><section className="page-heading"><div className="eyebrow eyebrow-muted">VOCABULARY PRACTICE</div><h1>Make new words <em>your own.</em></h1><p>Build a more active vocabulary through playful, practical exercises.</p><Link href="/tools" className="back-link">← All tools</Link></section><section className="library-grid">{vocabulary.map(tool => <ToolCard key={tool.slug} tool={tool}/>)}</section></div>;
}
