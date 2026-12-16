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
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body><Header/><main>{children}</main><Footer/><GoogleAnalytics measurementId={process.env.NEXT_PUBLIC_GA_ID ?? ""} tagManagerId={process.env.NEXT_PUBLIC_GTM_ID ?? ""}/></body></html>;
}
