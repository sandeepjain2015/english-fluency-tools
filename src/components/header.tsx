"use client";

import Link from "next/link";
import { useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/tools", label: "All Tools" },
  { href: "/speaking", label: "Speaking Practice" },
  { href: "/vocabulary", label: "Vocabulary" },
  { href: "/progress", label: "My Progress" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  return <header className="site-header"><div className="nav-wrap">
    <Link href="/" className="brand" aria-label="FluentDay home"><span className="brand-mark">f<span>.</span></span><span>Fluent<span className="brand-light">Day</span></span></Link>
    <button className="menu-toggle" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}><span/><span/><span/></button>
    <nav className={open ? "main-nav open" : "main-nav"} aria-label="Main navigation">{links.map(link => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}<Link className="nav-cta" href="/tools" onClick={() => setOpen(false)}>Start practicing <span>↗</span></Link></nav>
  </div></header>;
}
