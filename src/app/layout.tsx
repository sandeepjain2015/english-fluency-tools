import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { GoogleAnalytics } from "@/components/google-analytics";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://englishfluencytool.in"),
  title: "FluentDay — Speak English with confidence",
  description: "Build your English fluency through daily speaking challenges, vocabulary exercises, and interactive practice tools.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "FluentDay",
    title: "FluentDay — Speak English with confidence",
    description: "Build your English fluency through daily speaking challenges, vocabulary exercises, and interactive practice tools.",
    url: "https://englishfluencytool.in",
    images: [{ url: "/fluentday-social.png", width: 1200, height: 630, alt: "FluentDay — Speak English with confidence" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "FluentDay — Speak English with confidence",
    description: "Build your English fluency through daily speaking challenges, vocabulary exercises, and interactive practice tools.",
    images: ["/fluentday-social.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header/><main>{children}</main><Footer/><GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID ?? ""} tagManagerId={process.env.NEXT_PUBLIC_GTM_ID ?? ""}/></body></html>;
}
