import { ForkKnifeIcon } from "@solar-icons/react/linear/fork-knife";
import { LeafIcon } from "@solar-icons/react/linear/leaf";
import { SunIcon } from "@solar-icons/react/linear/sun";
import { WaterIcon } from "@solar-icons/react/linear/water";
import { PageIntro } from "@/components/resort/page-intro";
import { amenities } from "@/data/resort";

export const metadata = { title: "Experiences", description: "Fictional facilities and coastal experiences imagined for Dumaluna Beach Resort." };
const amenityIcons = { sun: SunIcon, waves: WaterIcon, leaf: LeafIcon, utensils: ForkKnifeIcon } as const;

export default function AmenitiesPage() {
  return (
    <>
      <PageIntro eyebrow="Experiences" title="Make space for the day." description="A collection of simple, illustrative experiences for mornings, afternoons and the warm hour before dinner." />
      <section className="section page-section"><div className="site-container discovery-list">{amenities.map((amenity) => { const Icon = amenityIcons[amenity.iconName]; return <article className="discovery-row" key={amenity.id}><Icon aria-hidden="true" color="var(--color-ocean-dark)" size={30} strokeWidth={1.5} /><div><h2>{amenity.title}</h2><p>{amenity.description}</p></div></article>; })}</div></section>
    </>
  );
}
