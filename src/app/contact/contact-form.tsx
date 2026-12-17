"use client";

import { FormEvent } from "react";

const CONTACT_EMAIL = "info@englishfluencytool.in";

export default function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const email = String(formData.get("email") ?? "").trim();
    const subject = String(formData.get("subject") ?? "").trim();
    const message = String(formData.get("message") ?? "").trim();
    const body = [`Name: ${name}`, `Reply email: ${email}`, "", message].join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-fields">
        <label>
          Your name
          <input name="name" type="text" autoComplete="name" required maxLength={100} />
        </label>
        <label>
          Email address
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
      </div>
      <label>
        Subject
        <input name="subject" type="text" required maxLength={150} />
      </label>
      <label>
        Message
        <textarea name="message" rows={6} required maxLength={5000} />
      </label>
      <div className="contact-submit-row">
        <button className="button button-primary" type="submit">Open email to send</button>
        <span>Your message stays in your email app until you send it.</span>
      </div>
    </form>
  );
}
