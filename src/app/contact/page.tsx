import { PageIntro } from "@/components/resort/page-intro";
import { ContactForm } from "@/components/resort/contact-form";
import { faqs } from "@/data/resort";

export const metadata = { title: "Contact", description: "Fictional location context, FAQs and a local inquiry demo for Dumaluna Beach Resort." };

export default function ContactPage() {
  return (
    <>
      <PageIntro eyebrow="Questions, imagined" title="Let’s keep in touch with the idea." description="Dumaluna is a fictional resort concept set in a broad coastal setting near Davao, Philippines." />
      <section className="section page-section"><div className="site-container contact-layout"><div className="contact-context"><p className="type-eyebrow">A fictional coastal setting</p><h2 className="editorial-heading">Near the edge of the day.</h2><p>There is no real address, phone number or email behind this concept. The setting is intentionally broad so the design can focus on hospitality, place and clarity without implying a real business.</p><div className="contact-note state-empty"><strong>Portfolio demo</strong><span>All contact details and responses are simulated locally.</span></div></div><ContactForm /></div></section>
      <section className="section page-section page-section--surface"><div className="site-container faq-section"><p className="type-eyebrow">Common questions</p><h2 className="editorial-heading">A few clear answers.</h2><div className="faq-list">{faqs.map((faq) => <details key={faq.id}><summary>{faq.question}</summary><p>{faq.answer}</p></details>)}</div></div></section>
    </>
  );
}
