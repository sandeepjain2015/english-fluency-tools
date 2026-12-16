import Link from "next/link";
import { Tool } from "@/data/tools";
import { Icon } from "@/components/icon";

export function ToolCard({ tool }: { tool: Tool }) {
  return <article className="tool-card"><div className={`tool-icon ${tool.accent}`}><Icon name={tool.icon}/></div><div className="tool-card-title"><h3>{tool.name}</h3><span className="card-arrow"><Icon name="arrow" size={17}/></span></div><p>{tool.description}</p><div className="tool-meta"><span><i/> {tool.difficulty}</span><span>{tool.duration}</span></div><Link href={`/tools/${tool.slug}`} className="card-action">Start practice <Icon name="arrow" size={16}/></Link></article>;
}
