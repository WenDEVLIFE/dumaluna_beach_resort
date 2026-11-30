import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageIntro } from "@/components/resort/page-intro";
import { accommodations } from "@/data/resort";
import { getAccommodationBySlug } from "@/lib/accommodations";
import { formatPHP } from "@/lib/currency";

export function generateStaticParams() {
  return accommodations.map((accommodation) => ({ slug: accommodation.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const accommodation = getAccommodationBySlug(slug);
  return accommodation ? { title: accommodation.name, description: accommodation.shortDescription } : { title: "Stay" };
}

export default async function AccommodationDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const accommodation = getAccommodationBySlug(slug);
  if (!accommodation) notFound();

  return (
    <>
      <PageIntro eyebrow={`Stay · Up to ${accommodation.maxGuests} guests`} title={accommodation.name} description={accommodation.shortDescription} />
      <section className="section page-section">
        <div className="site-container detail-grid">
          <div className="detail-gallery media-frame"><Image src={accommodation.images[0].src} alt={accommodation.images[0].alt} width={accommodation.images[0].width} height={accommodation.images[0].height} sizes="(min-width: 768px) 60vw, 100vw" /></div>
          <div className="detail-copy">
            <p>{accommodation.description}</p>
            <div className="detail-price"><span>Illustrative rate</span><strong>{formatPHP(accommodation.nightlyRatePHP)} <small>/ night</small></strong></div>
            <h2>Included in the concept</h2>
            <ul className="feature-list">{accommodation.amenities.map((amenity) => <li key={amenity}>{amenity}</li>)}</ul>
            <Link className="button button--primary" href="/reservations">Ask about this stay</Link>
          </div>
        </div>
      </section>
    </>
  );
}
