import Image from "next/image";
import Link from "next/link";
import { LeafIcon } from "@solar-icons/react/linear/leaf";
import { ForkKnifeIcon } from "@solar-icons/react/linear/fork-knife";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { WaterIcon } from "@solar-icons/react/linear/water";
import { accommodations, amenities, entranceRates, galleryImages, heroImage } from "@/data/resort";
import { formatPHP } from "@/lib/currency";

const amenityIcons = { sun: SunIcon, waves: WaterIcon, leaf: LeafIcon, utensils: ForkKnifeIcon } as const;

export default function Home() {
  return (
    <>
      <section className="home-hero">
        <Image
          className="home-hero__image"
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          priority
          loading="eager"
          sizes="100vw"
        />
        <div className="home-hero__scrim" />
        <div className="site-container home-hero__content">
          <p className="type-eyebrow home-hero__eyebrow">A coastal escape · Davao, Philippines</p>
          <h1 className="home-hero__title">Where the ocean meets tranquility.</h1>
          <p className="type-lead home-hero__copy">
            Discover slow mornings, tropical surroundings and moments worth remembering.
          </p>
          <div className="home-hero__actions">
            <Link className="button button--light" href="/accommodations">
              Explore your stay
            </Link>
            <Link className="home-hero__text-link" href="/about">
              Our story <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>
        <p className="home-hero__caption">Illustrative image · Dumaluna portfolio demo</p>
      </section>

      <section className="section home-intro">
        <div className="site-container home-intro__grid">
          <div className="home-intro__copy-block">
            <p className="type-eyebrow">A little further from the rush</p>
            <h2 className="editorial-heading">Find your own kind of escape.</h2>
            <p className="type-lead">
              Dumaluna is a fictional coastal retreat shaped around the good things that happen when
              the day has room to breathe.
            </p>
            <Link className="text-link" href="/about">
              Discover Dumaluna <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <figure className="home-intro__image media-frame">
            <Image
              src="/images/ocean-breeze-room.png"
              alt="Illustrative coastal room with woven textures and an open garden view"
              width={1448}
              height={1086}
              loading="eager"
              sizes="(min-width: 768px) 50vw, 100vw"
            />
            <figcaption>Illustrative accommodation concept</figcaption>
          </figure>
        </div>
      </section>

      <section className="section home-stays">
        <div className="site-container">
          <div className="section-heading-row">
            <div>
              <p className="type-eyebrow">Stay a while</p>
              <h2 className="editorial-heading">Rooms for slower days.</h2>
            </div>
            <Link className="text-link" href="/accommodations">
              View all stays <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="stay-grid">
            {accommodations.map((stay) => (
              <article className="stay-card" key={stay.id}>
                <Link className="stay-card__image media-frame" href={`/accommodations/${stay.slug}`}>
                  <Image
                    src={stay.images[0].src}
                    alt={stay.images[0].alt}
                    width={stay.images[0].width}
                    height={stay.images[0].height}
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                </Link>
                <div className="stay-card__body">
                  <div>
                    <p className="stay-card__eyebrow">Up to {stay.maxGuests} guests</p>
                    <h3>{stay.name}</h3>
                  </div>
                  <p className="stay-card__price">
                    {formatPHP(stay.nightlyRatePHP)} <span>/ night</span>
                  </p>
                </div>
                <p className="stay-card__description">{stay.shortDescription}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section home-experiences">
        <div className="site-container home-experiences__grid">
          <div>
            <p className="type-eyebrow">Make space for the day</p>
            <h2 className="editorial-heading">The simple pleasures.</h2>
            <p className="home-experiences__intro">
              From first light to the last warm hour, the best parts of a stay are often the ones
              that ask nothing of you.
            </p>
            <Link className="button button--outline" href="/amenities">
              See experiences
            </Link>
          </div>
          <div className="amenity-list">
            {amenities.map((amenity) => {
              const Icon = amenityIcons[amenity.iconName];
              return (
                <article className="amenity-row" key={amenity.id}>
                  <Icon aria-hidden="true" color="currentColor" size={24} strokeWidth={1.5} />
                  <div>
                    <h3>{amenity.title}</h3>
                    <p>{amenity.description}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="home-rates">
        <div className="site-container home-rates__grid">
          <div>
            <p className="type-eyebrow">A small beginning</p>
            <h2 className="editorial-heading">Come for the coast.</h2>
            <p>
              Sample entrance rates for this fictional resort concept, kept simple and transparent.
            </p>
          </div>
          <div className="rate-list">
            {entranceRates.map((rate) => (
              <div className="rate-row" key={rate.category}>
                <span>{rate.label}</span>
                <strong>{formatPHP(rate.pricePHP)}</strong>
              </div>
            ))}
            <p className="rate-note">Sample estimate only · No ticket or payment is generated.</p>
          </div>
          <Link className="button button--light" href="/rates">
            Explore sample rates
          </Link>
        </div>
      </section>

      <section className="section home-gallery">
        <div className="site-container">
          <div className="section-heading-row">
            <div>
              <p className="type-eyebrow">A glimpse of the feeling</p>
              <h2 className="editorial-heading">A place to look up.</h2>
            </div>
            <Link className="text-link" href="/gallery">
              Open the gallery <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="gallery-strip">
            {galleryImages.slice(0, 3).map((image, index) => (
              <Link className={`gallery-strip__item gallery-strip__item--${index + 1}`} href="/gallery" key={image.id}>
                <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes="(min-width: 1024px) 33vw, 100vw" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta">
        <div className="site-container home-cta__inner">
          <p className="type-eyebrow">Whenever you are ready</p>
          <h2 className="editorial-heading">Plan a little more time for yourself.</h2>
          <Link className="button button--primary" href="/reservations">
            Start a sample inquiry
          </Link>
        </div>
      </section>
    </>
  );
}
