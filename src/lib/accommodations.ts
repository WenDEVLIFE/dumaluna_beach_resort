import { accommodations } from "@/data/resort";

export function getAccommodationBySlug(slug: string) {
  return accommodations.find((accommodation) => accommodation.slug === slug);
}

export function getAccommodationById(id: string) {
  return accommodations.find((accommodation) => accommodation.id === id);
}
