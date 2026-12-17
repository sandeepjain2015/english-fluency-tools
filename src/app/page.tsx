import Link from "next/link";
import { tools } from "@/data/tools";
import { ToolCard } from "@/components/tool-card";
import { Icon } from "@/components/icon";
const siteUrl = "https://englishfluencytool.in";
const steps = [
  { number: "01", title: "Choose your practice", body: "Pick a quick exercise that fits your goals and your day." },
  { number: "02", title: "Speak a little every day", body: "Use short, focused prompts to make English feel more natural." },
  { number: "03", title: "Find your flow", body: "Build a steady habit and feel more ready for real conversations." },
];
const benefits = ["Practical exercises for everyday English", "Short sessions that fit into your routine", "A comfortable space to practise at your pace", "Clear prompts that help you get started"];
const faqs = [
  { q: "Do I need to be an advanced English speaker?", a: "Not at all. FluentDay includes beginner-friendly activities as well as challenges for learners who want to stretch their skills." },
  { q: "How much time should I practise each day?", a: "A few focused minutes can make practice easier to stick with. Choose a tool and spend as much time as feels comfortable." },
  { q: "Do I need to create an account?", a: "No account is needed to explore the tools. Practice activities are being prepared for a future update." },
];
const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "Organization", "@id": `${siteUrl}/#organization`, name: "FluentDay", url: siteUrl, description: "A practical English fluency practice platform with speaking challenges, vocabulary exercises, and interactive tools.", contactPoint: { "@type": "ContactPoint", contactType: "customer support", url: `${siteUrl}/contact` } },
    { "@type": "WebSite", "@id": `${siteUrl}/#website`, name: "FluentDay", url: siteUrl, publisher: { "@id": `${siteUrl}/#organization` }, inLanguage: "en" },
    { "@type": "WebPage", "@id": `${siteUrl}/#webpage`, name: "FluentDay — Speak English with confidence", url: siteUrl, description: "Build your English fluency through daily speaking challenges, vocabulary exercises, and interactive practice tools.", isPartOf: { "@id": `${siteUrl}/#website` }, about: { "@id": `${siteUrl}/#organization` }, inLanguage: "en" },
    { "@type": "ItemList", name: "English practice tools", itemListElement: tools.map((tool, index) => ({ "@type": "ListItem", position: index + 1, name: tool.name, description: tool.description, url: `${siteUrl}/tools/${tool.slug}` })) },
    { "@type": "FAQPage", mainEntity: faqs.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
  ],
};

export default function HomePage() {
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
    <section className="hero"><div className="hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-dot"/> YOUR DAILY ENGLISH PRACTICE</div><h1>Speak English<br/><span>Confidently,</span> Every Day.</h1><p className="hero-lede">Build your English fluency through daily speaking challenges, vocabulary exercises, and interactive practice tools.</p><div className="hero-actions"><Link href="/tools" className="button button-primary">Start Practicing <Icon name="arrow" size={17}/></Link><Link href="/tools" className="button button-outline">Explore All Tools</Link></div><div className="hero-note"><div className="avatar-stack"><span>A</span><span>R</span><span>M</span></div><span><strong>Small steps, real progress.</strong><br/>Practice at your own pace</span></div></div>
      <div className="hero-art" aria-label="A calm, welcoming space for daily English practice"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-sun"/><div className="art-card art-card-main"><div className="art-card-top"><span className="live-dot"/> TODAY’S PRACTICE</div><p className="prompt-label">SAY IT YOUR WAY</p><div className="prompt-word">Curious<span>.</span></div><div className="prompt-divider"/><p className="prompt-hint">What’s something you’ve always wanted to learn?</p><div className="art-controls"><span className="control-circle"><Icon name="audio" size={19}/></span><span className="control-line"/><span className="control-time">01:24</span></div></div><div className="floating-note"><span className="note-icon"><Icon name="spark" size={17}/></span><span><strong>One prompt at a time</strong><br/>Find your words, your way.</span></div><div className="hero-caption">A little practice goes a long way.</div></div></div><div className="hero-bottom"><span>MADE FOR REAL LIFE</span><div/><span>THOUGHTFUL. SIMPLE. YOURS.</span></div></section>

    <section className="section tools-section" id="tools"><div className="section-heading"><div><div className="eyebrow eyebrow-muted">FIND YOUR STARTING POINT</div><h2>Practice that meets you <em>where you are.</em></h2></div><Link href="/tools" className="text-link">View all tools <Icon name="arrow" size={17}/></Link></div><p className="section-intro">No pressure, no perfect answers. Just useful ways to make English a little more yours.</p><div className="tools-grid">{tools.slice(0, 4).map(tool => <ToolCard key={tool.slug} tool={tool}/>)}</div><div className="all-tools-strip"><span><strong>8 thoughtful ways to practise</strong><br/>Find the exercise that feels right today.</span><Link href="/tools" className="button button-dark">Explore all 8 tools <Icon name="arrow" size={16}/></Link></div></section>

    <section className="how-section"><div className="section-narrow"><div className="eyebrow eyebrow-light">A SIMPLE RHYTHM</div><h2>Better fluency, one<br/>small moment at a time.</h2><p className="how-intro">Consistency feels easier when getting started is simple.</p><div className="steps-grid">{steps.map(step => <div className="step" key={step.number}><span className="step-number">{step.number}</span><h3>{step.title}</h3><p>{step.body}</p></div>)}</div></div><div className="how-decoration">ENGLISH, AT YOUR PACE <span>✳</span></div></section>

    <section className="benefits-section"><div className="benefit-visual"><div className="benefit-paper"><div className="benefit-paper-top"><span>YOUR PRACTICE SPACE</span><span>✳</span></div><div className="benefit-quote">“I’m getting<br/>more comfortable<br/><em>speaking up.”</em></div><div className="benefit-mark">f<span>.</span></div><div className="benefit-scribble">one day at a time</div></div><div className="benefit-badge"><Icon name="spark" size={18}/> YOUR PACE, YOUR PROGRESS</div></div><div className="benefit-copy"><div className="eyebrow eyebrow-muted">MADE TO FEEL DOABLE</div><h2>More confidence<br/>starts with <em>showing up.</em></h2><p>English gets easier when you use it. FluentDay makes room for low-pressure practice that fits into the life you already have.</p><ul>{benefits.map(item => <li key={item}><span className="check-icon"><Icon name="check" size={14}/></span>{item}</li>)}</ul><Link href="/tools" className="text-link">Find your first exercise <Icon name="arrow" size={17}/></Link></div></section>

    <section className="faq-section"><div className="faq-heading"><div className="eyebrow eyebrow-muted">GOOD TO KNOW</div><h2>A few things you<br/>might be wondering.</h2><p>Curious about how FluentDay works? Here are a few helpful details.</p><Link href="/tools" className="text-link">Explore the tools <Icon name="arrow" size={17}/></Link></div><div className="faq-list">{faqs.map((faq, index) => <details key={faq.q} open={index === 0}><summary>{faq.q}<span>+</span></summary><p>{faq.a}</p></details>)}</div></section>

    <section className="review-ask" aria-labelledby="review-ask-title"><div><div className="eyebrow eyebrow-muted">A SMALL FAVOUR</div><h2 id="review-ask-title">Do you like EnglishFluencyTool?</h2><p>Please write a short review to support us. Your email app will open with a message addressed to our team.</p></div><a className="button button-outline" href="mailto:info@englishfluencytool.in?subject=My%20EnglishFluencyTool%20review&amp;body=I%20like%20EnglishFluencyTool%20because%20...">Write a short review <Icon name="arrow" size={17}/></a></section>
    <section className="closing-cta"><div className="closing-spark"><Icon name="spark" size={25}/></div><div><div className="eyebrow eyebrow-light">YOUR NEXT CONVERSATION STARTS HERE</div><h2>Ready when you are.</h2><p>Choose a prompt. Take a breath. Give it a go.</p></div><Link href="/tools" className="button button-white">Find your practice <Icon name="arrow" size={17}/></Link></section>
    <nav aria-label="About FluentDay" className="home-info-links"><Link href="/about">About</Link><Link href="/contact">Contact</Link><Link href="/terms">Terms</Link></nav>
  </>;
}
