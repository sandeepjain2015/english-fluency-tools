"use client";

import { useState } from "react";

type Props = { text: string; path: string; label: string; compact?: boolean };

export function ShareMenu({ text, path, label, compact = false }: Props) {
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState("");
  const url = typeof window === "undefined" ? path : `${window.location.origin}${path}`;
  const encodedUrl = encodeURIComponent(url);
  const encodedText = encodeURIComponent(`${text} ${url}`);
  const links = [
    { name: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}` },
    { name: "WhatsApp", href: `https://wa.me/?text=${encodedText}` },
    { name: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}` },
    { name: "X (Twitter)", href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodedUrl}` },
  ];

  async function copyText() {
    try { await navigator.clipboard.writeText(`${text} ${url}`); setMessage("Share text copied."); }
    catch { setMessage("Copy is unavailable here. Select a social network to share."); }
  }

  async function nativeShare() {
    if (!navigator.share) { setMessage("Use one of the networks below."); return; }
    try { await navigator.share({ title: "My English practice on FluentDay", text, url }); setOpen(false); }
    catch (error) { if (error instanceof Error && error.name !== "AbortError") setMessage("Sharing could not be opened."); }
  }

  return <div className={`share-menu${compact ? " compact" : ""}`}>
    <button className={compact ? "share-trigger compact-trigger" : "button button-outline share-trigger"} type="button" aria-expanded={open} onClick={() => { setOpen(value => !value); setMessage(""); }}><span aria-hidden="true">↗</span>{compact ? <span className="visually-hidden">{label}</span> : label}</button>
    {open && <div className="share-popover" role="group" aria-label={label}>
      <div className="share-popover-heading"><strong>Share this practice</strong><button type="button" className="share-close" aria-label="Close share menu" onClick={() => { setOpen(false); setMessage(""); }}>×</button></div>
      <button type="button" onClick={nativeShare}>More sharing options</button>
      {links.map(link => <a href={link.href} key={link.name} target="_blank" rel="noopener noreferrer">{link.name}</a>)}
      <button type="button" onClick={copyText}>Copy share text</button>
      {message && <span role="status">{message}</span>}
    </div>}
  </div>;
}
