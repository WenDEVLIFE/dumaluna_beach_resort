import { getAccommodationById } from "@/lib/accommodations";
import type { ReservationDraft, ValidationIssue } from "@/data/types";

const MAX_GUESTS_PER_CATEGORY = 99;

function isDateString(value: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [year, month, day] = value.split("-").map(Number);
  const timestamp = Date.UTC(year, month - 1, day);
  const date = new Date(timestamp);
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day;
}

export function getTodayInManila(): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

export function addCalendarDays(value: string, days: number): string {
  const [year, month, day] = value.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day + days));
  return [date.getUTCFullYear(), date.getUTCMonth() + 1, date.getUTCDate()]
    .map((part) => String(part).padStart(2, "0"))
    .join("-");
}

export function calculateNights(checkIn: string, checkOut: string): number {
  if (!isDateString(checkIn) || !isDateString(checkOut)) return 0;
  const start = Date.parse(`${checkIn}T00:00:00Z`);
  const end = Date.parse(`${checkOut}T00:00:00Z`);
  return end > start ? Math.round((end - start) / 86_400_000) : 0;
}

export function validateReservationDraft(draft: ReservationDraft): ValidationIssue[] {
  const issues: ValidationIssue[] = [];
  const accommodation = getAccommodationById(draft.accommodationId);
  const today = getTodayInManila();

  if (!isDateString(draft.checkIn) || draft.checkIn < today) {
    issues.push({ field: "checkIn", message: "Choose today or a later check-in date." });
  }
  if (!isDateString(draft.checkOut) || calculateNights(draft.checkIn, draft.checkOut) < 1) {
    issues.push({ field: "checkOut", message: "Check-out must be after check-in." });
  }
  if (!accommodation) {
    issues.push({ field: "accommodationId", message: "Choose one of the sample accommodations." });
  }

  for (const field of ["adults", "children"] as const) {
    const value = draft[field];
    if (!Number.isInteger(value) || value < 0 || value > MAX_GUESTS_PER_CATEGORY) {
      issues.push({ field, message: "Enter a whole number from 0 to 99." });
    }
  }

  const totalGuests = draft.adults + draft.children;
  if (totalGuests < 1) {
    issues.push({ field: "guests", message: "Select at least one guest for this demo." });
  }
  if (accommodation && totalGuests > accommodation.maxGuests) {
    issues.push({ field: "guests", message: `This sample stay allows up to ${accommodation.maxGuests} guests.` });
  }

  return issues;
}
