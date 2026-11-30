export type ImageAttribution = {
  source: "original" | "generated" | "licensed" | "illustrative";
  credit?: string;
  license?: string;
};

export type ResortImage = {
  id: string;
  src: string;
  alt: string;
  width: number;
  height: number;
  attribution: ImageAttribution;
};

export type Accommodation = {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  nightlyRatePHP: number;
  maxGuests: number;
  amenities: string[];
  images: ResortImage[];
};

export type Amenity = {
  id: string;
  title: string;
  description: string;
  iconName: "sun" | "waves" | "leaf" | "utensils";
  image?: ResortImage;
};

export type EntranceRate = {
  category: "adult" | "child";
  label: string;
  pricePHP: number;
};

export type GalleryImage = ResortImage & {
  category: "shoreline" | "stays" | "slow-days";
};

export type EventPackage = {
  id: string;
  title: string;
  description: string;
  pricePHP?: number;
  priceUnit?: "per day" | "per package";
  features: string[];
};

export type FAQ = {
  id: string;
  question: string;
  answer: string;
};

export type ReservationDraft = {
  checkIn: string;
  checkOut: string;
  accommodationId: string;
  adults: number;
  children: number;
};

export type ValidationIssue = {
  field: keyof ReservationDraft | "guests";
  message: string;
};
