import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { tools } from "@/data/tools";
import { WordToSentencePractice } from "@/components/word-to-sentence-practice";
import { PhaseTwoPractice } from "@/components/phase-two-practice";

export function generateStaticParams() { return tools.map(tool => ({ slug: tool.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const tool = tools.find(item => item.slug === slug);
  if (!tool) return {};

  const title = `${tool.name} | FluentDay`;
  const description = `${tool.description} Practise English with FluentDay.`;
  const url = `https://englishfluencytool.in/tools/${tool.slug}`;
  const image = { url: "/fluentday-social.png", width: 1200, height: 630, alt: "FluentDay — Speak English with confidence" };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: "FluentDay", title, description, images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export default async function ToolPlaceholderPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tool = tools.find(item => item.slug === slug);
  if (!tool) notFound();
  if (slug === "word-to-sentence") return <WordToSentencePractice />;
  return <PhaseTwoPractice slug={slug} />;
}
