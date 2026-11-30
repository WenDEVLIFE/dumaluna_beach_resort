import type {
  Accommodation,
  Amenity,
  EntranceRate,
  EventPackage,
  FAQ,
  GalleryImage,
} from "@/data/types";

const illustrativeImage = (
  id: string,
  src: string,
  alt: string,
  width: number,
  height: number,
): GalleryImage => ({
  id,
  src,
  alt,
  width,
  height,
  category: "shoreline",
  attribution: { source: "illustrative", credit: "Fictional portfolio asset" },
});

export const heroImage: GalleryImage = {
  id: "dumaluna-shoreline-hero",
  src: "/images/dumaluna-shoreline-hero.png",
  alt: "Illustrative tropical shoreline at dawn with calm water and warm coastal light",
  width: 1672,
  height: 941,
  category: "shoreline",
  attribution: { source: "generated", credit: "Generated for the Dumaluna portfolio concept" },
};

export const accommodations: Accommodation[] = [
  {
    id: "ocean-breeze-room",
    slug: "ocean-breeze-room",
    name: "Ocean Breeze Room",
    shortDescription: "A bright retreat for two, shaped by salt air and slow mornings.",
    description:
      "A calm, light-filled room with a private sitting corner and an easy path to the shoreline. Every detail is illustrative for this portfolio concept.",
    nightlyRatePHP: 2500,
    maxGuests: 2,
    amenities: ["Queen bed", "Garden outlook", "Private veranda"],
    images: [
      illustrativeImage("ocean-breeze-room-1", "/images/ocean-breeze-room.png", "Illustrative ocean breeze room with a quiet coastal outlook", 1448, 1086),
    ],
  },
  {
    id: "coastal-garden-cottage",
    slug: "coastal-garden-cottage",
    name: "Coastal Garden Cottage",
    shortDescription: "A tucked-away cottage for couples or a small family.",
    description:
      "Set among imagined tropical planting, this generous cottage pairs a restful interior with a shaded outdoor corner for unhurried afternoons.",
    nightlyRatePHP: 4200,
    maxGuests: 4,
    amenities: ["King bed", "Sofa bed", "Outdoor shower"],
    images: [
      illustrativeImage("coastal-garden-cottage-1", "/images/coastal-garden-cottage.png", "Illustrative coastal garden cottage surrounded by tropical greenery", 1448, 1086),
    ],
  },
  {
    id: "dumaluna-family-villa",
    slug: "dumaluna-family-villa",
    name: "Dumaluna Family Villa",
    shortDescription: "Room to gather, rest and make a few easy memories.",
    description:
      "A fictional family villa concept with connected sleeping spaces, a generous shared area and a shaded terrace made for long conversations.",
    nightlyRatePHP: 6800,
    maxGuests: 6,
    amenities: ["Two bedrooms", "Living room", "Shaded terrace"],
    images: [
      illustrativeImage("dumaluna-family-villa-1", "/images/dumaluna-family-villa.png", "Illustrative family villa with a shaded tropical terrace", 1448, 1086),
    ],
  },
];

export const entranceRates: EntranceRate[] = [
  { category: "adult", label: "Adult", pricePHP: 50 },
  { category: "child", label: "Child", pricePHP: 25 },
];

export const amenities: Amenity[] = [
  { id: "shoreline-mornings", title: "Shoreline mornings", description: "A quiet edge of water for early walks, reading and watching the light change.", iconName: "waves" },
  { id: "garden-rest", title: "Garden rest", description: "Tropical planting and shaded corners designed for a slower kind of afternoon.", iconName: "leaf" },
  { id: "sunlit-swims", title: "Sunlit swims", description: "A fictional swimming area for easy laps, cool water and unhurried play.", iconName: "sun" },
  { id: "shared-table", title: "The shared table", description: "Simple coastal-inspired meals imagined for gathering, lingering and sharing stories.", iconName: "utensils" },
];

export const galleryImages: GalleryImage[] = [
  heroImage,
  { ...illustrativeImage("ocean-breeze-room-gallery", "/images/ocean-breeze-room.png", "Illustrative coastal room with woven textures and an open garden view", 1448, 1086), category: "stays" },
  { ...illustrativeImage("coastal-garden-cottage-gallery", "/images/coastal-garden-cottage.png", "Illustrative coastal garden cottage framed by tropical planting", 1448, 1086), category: "stays" },
  { ...illustrativeImage("dumaluna-family-villa-gallery", "/images/dumaluna-family-villa.png", "Illustrative family villa terrace with tropical garden beyond", 1448, 1086), category: "stays" },
];

export const eventPackages: EventPackage[] = [
  { id: "gather-by-the-sea", title: "Gather by the sea", description: "A fictional intimate gathering package for reunions, birthdays and small celebrations.", pricePHP: 18000, priceUnit: "per package", features: ["Private gathering area", "Shared table setup", "Coastal welcome detail"] },
  { id: "slow-retreat", title: "The slow retreat", description: "A flexible concept for teams who want a quieter setting for reflection and connection.", pricePHP: 9500, priceUnit: "per day", features: ["Meeting shelter", "Garden breakouts", "Simple refreshment service"] },
];

export const faqs: FAQ[] = [
  { id: "fictional-status", question: "Is Dumaluna Beach Resort a real property?", answer: "No. Dumaluna is a fictional hospitality website concept created for portfolio demonstration." },
  { id: "sample-rates", question: "Are the prices real?", answer: "No. All rates and packages are illustrative examples used to demonstrate a resort website experience." },
  { id: "real-booking", question: "Can I make a reservation here?", answer: "No. The reservation flow is a local interactive demo and does not check inventory, send data or process payments." },
];
