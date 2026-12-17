import type { Metadata } from "next";
import ContactForm from "./contact-form";

export const metadata: Metadata = {
  title: "Contact FluentDay",
  description: "Get in touch with the FluentDay team.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <article className="page-shell">
      <header className="page-heading">
        <div className="eyebrow eyebrow-muted">CONTACT</div>
        <h1>Get in <em>touch.</em></h1>
        <p>Questions or feedback about FluentDay? Send us a message and we’ll be happy to hear from you.</p>
      </header>
      <section className="section-narrow contact-section" aria-labelledby="contact-title">
        <div className="contact-intro">
          <h2 id="contact-title">Send us a message</h2>
          <p>We’ll prepare an email addressed to our team. You can also write to us directly at <a href="mailto:info@englishfluencytool.in">info@englishfluencytool.in</a>.</p>
        </div>
        <ContactForm />
      </section>
    </article>
  );
}
