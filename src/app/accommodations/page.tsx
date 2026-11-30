import Image from "next/image";
import Link from "next/link";
import { PageIntro } from "@/components/resort/page-intro";
import { accommodations } from "@/data/resort";
import { formatPHP } from "@/lib/currency";

export const metadata = {
  title: "Accommodations",
  description: "Explore fictional rooms, cottages and villas at Dumaluna Beach Resort.",
};

export default function AccommodationsPage() {
  return (
    <>
      <PageIntro eyebrow="Stay a while" title="Rooms for slower days." description="Choose from illustrative rooms, cottages and villas imagined for the Dumaluna coastal retreat concept." />
      <section className="section page-section">
        <div className="site-container discovery-grid">
          {accommodations.map((stay) => (
            <article className="discovery-card" key={stay.id}>
              <Link className="discovery-card__image media-frame" href={`/accommodations/${stay.slug}`}><Image src={stay.images[0].src} alt={stay.images[0].alt} width={stay.images[0].width} height={stay.images[0].height} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" /></Link>
              <p className="type-eyebrow">Up to {stay.maxGuests} guests · Sample stay</p>
              <h2><Link href={`/accommodations/${stay.slug}`}>{stay.name}</Link></h2>
              <p>{stay.description}</p>
              <div className="discovery-card__meta"><strong>{formatPHP(stay.nightlyRatePHP)}</strong><span>/ night · illustrative rate</span></div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
