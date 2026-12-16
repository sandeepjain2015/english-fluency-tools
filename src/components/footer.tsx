import Link from "next/link";

export function Footer() {
  return <footer className="site-footer"><div className="footer-inner"><div><Link href="/" className="brand footer-brand"><span className="brand-mark">f<span>.</span></span><span>Fluent<span className="brand-light">Day</span></span></Link><p>Small steps. More confident conversations.</p></div><div className="footer-links"><Link href="/tools">Explore tools</Link><Link href="/speaking">Speaking practice</Link><Link href="/vocabulary">Vocabulary</Link><Link href="/progress">My progress</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/terms">Terms</Link></div><div className="footer-bottom"><span>© 2026 FluentDay</span><span>Made for your next conversation.</span></div></div></footer>;
}
