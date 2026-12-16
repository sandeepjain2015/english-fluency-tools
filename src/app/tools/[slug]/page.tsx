import { notFound } from "next/navigation";
import { tools } from "@/data/tools";
import { WordToSentencePractice } from "@/components/word-to-sentence-practice";
import { PhaseTwoPractice } from "@/components/phase-two-practice";

export function generateStaticParams() { return tools.map(tool => ({ slug: tool.slug })); }

export default async function ToolPlaceholderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = tools.find(item => item.slug === slug);
  if (!tool) notFound();
  if (slug === "word-to-sentence") return <WordToSentencePractice />;
  return <PhaseTwoPractice slug={slug} />;
}
