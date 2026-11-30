import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/resort/page-intro";

export const metadata = {
  title: "About",
  description: "The fictional story and coastal point of view behind Dumaluna Beach Resort.",
};

const values = [
  ["Make room for quiet", "A stay should leave space for the moments that cannot be scheduled."],
  ["Keep it close to nature", "Natural textures, open air and a gentle relationship with the shoreline shape the experience."],
  ["Welcome without ceremony", "Warm, clear and unhurried — the feeling matters as much as the details."],
];

export default function AboutPage() {
  return (
    <>
      <PageIntro eyebrow="The Dumaluna point of view" title="A softer way to be away." description="Dumaluna Beach Resort is a fictional coastal hospitality concept inspired by the quiet edges of Davao, Philippines." />
      <section className="section page-section">
        <div className="site-container split-story">
          <div className="split-story__image media-frame">
            <Image src="/images/coastal-garden-cottage.png" alt="Illustrative coastal garden cottage surrounded by tropical planting" width={1448} height={1086} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
          <div className="split-story__copy">
            <p className="type-eyebrow">A fictional place, thoughtfully imagined</p>
            <h2 className="editorial-heading">Close enough to feel far away.</h2>
            <p>We imagined Dumaluna as a place where the day does not need to prove anything. A place for salt on your skin, shade on the veranda and a little more time around the table.</p>
            <p>Everything you see here — the rooms, prices, facilities and reservations — is illustrative, created to demonstrate a considered hospitality experience.</p>
          </div>
        </div>
      </section>
      <section className="section page-section page-section--surface">
        <div className="site-container">
          <p className="type-eyebrow">What guides the stay</p>
          <h2 className="editorial-heading">The details can stay simple.</h2>
          <div className="value-grid">
            {values.map(([title, description]) => <article className="value-card" key={title}><h3>{title}</h3><p>{description}</p></article>)}
          </div>
        </div>
      </section>
      <section className="section page-section">
        <div className="site-container page-cta-row"><p>Ready to explore the imagined coast?</p><Link className="button button--primary" href="/accommodations">Find your stay</Link></div>
      </section>
    </>
  );
}
