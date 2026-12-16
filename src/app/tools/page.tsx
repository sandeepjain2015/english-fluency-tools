import { tools } from "@/data/tools";
import { ToolCard } from "@/components/tool-card";

export default function ToolsPage() {
  return <div className="page-shell"><section className="page-heading"><div className="eyebrow eyebrow-muted">YOUR PRACTICE LIBRARY</div><h1>Find your way <em>to fluency.</em></h1><p>Eight simple ways to practise speaking and vocabulary. Pick one that feels right for today.</p><div className="library-meta"><span>8 PRACTICE TOOLS</span><span>·</span><span>3–10 MINUTES EACH</span></div></section><section className="library-grid">{tools.map(tool => <ToolCard key={tool.slug} tool={tool}/>)}</section></div>;
}
