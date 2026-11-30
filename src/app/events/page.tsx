import Link from "next/link";
import { PageIntro } from "@/components/resort/page-intro";
import { eventPackages } from "@/data/resort";
import { formatPHP } from "@/lib/currency";

export const metadata = { title: "Events", description: "Fictional private gathering and retreat packages imagined for Dumaluna." };

export default function EventsPage() {
  return (
    <>
      <PageIntro eyebrow="Gather differently" title="A setting for the good kind of together." description="Illustrative event concepts for private celebrations, reunions and quieter team retreats." />
      <section className="section page-section"><div className="site-container event-grid">{eventPackages.map((event) => <article className="event-card" key={event.id}><p className="type-eyebrow">Illustrative package</p><h2>{event.title}</h2><p>{event.description}</p><ul className="feature-list">{event.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>{event.pricePHP && <p className="event-card__price">{formatPHP(event.pricePHP)} <span>{event.priceUnit}</span></p>}</article>)}</div></section>
      <section className="section page-section page-section--surface"><div className="site-container page-cta-row"><p>Planning something that needs a little more room?</p><Link className="button button--primary" href="/contact">Start a sample inquiry</Link></div></section>
    </>
  );
}
