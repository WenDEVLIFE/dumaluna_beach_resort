"use client";

import { useEffect, useState } from "react";
import type { Accommodation, ReservationDraft, ValidationIssue } from "@/data/types";
import { addCalendarDays, getTodayInManila, validateReservationDraft } from "@/lib/reservation";
import { formatPHP } from "@/lib/currency";

type ReservationStatus = "editing" | "review" | "confirmed";

export function ReservationForm({ accommodations }: { accommodations: Accommodation[] }) {
  const [today, setToday] = useState("");
  const [draft, setDraft] = useState<ReservationDraft>({ checkIn: "", checkOut: "", accommodationId: accommodations[0]?.id ?? "", adults: 2, children: 0 });
  const [issues, setIssues] = useState<ValidationIssue[]>([]);
  const [status, setStatus] = useState<ReservationStatus>("editing");
  const [confirmationCode, setConfirmationCode] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const current = getTodayInManila();
      setToday(current);
      setDraft((existing) => ({ ...existing, checkIn: existing.checkIn || current, checkOut: existing.checkOut || addCalendarDays(current, 2) }));
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const setField = <K extends keyof ReservationDraft>(field: K, value: ReservationDraft[K]) => {
    setDraft((current) => ({ ...current, [field]: value }));
    setIssues((current) => current.filter((issue) => issue.field !== field && issue.field !== "guests"));
  };
  const fieldMessage = (field: ValidationIssue["field"]) => issues.find((issue) => issue.field === field)?.message;
  const accommodation = accommodations.find((item) => item.id === draft.accommodationId);
  const nights = accommodation && draft.checkIn && draft.checkOut ? Math.max(0, Math.round((Date.parse(`${draft.checkOut}T00:00:00Z`) - Date.parse(`${draft.checkIn}T00:00:00Z`)) / 86_400_000)) : 0;
  const subtotal = accommodation ? nights * accommodation.nightlyRatePHP : 0;

  function handleReview(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextIssues = validateReservationDraft(draft);
    setIssues(nextIssues);
    if (nextIssues.length === 0) setStatus("review");
  }

  function confirmDemo() {
    setConfirmationCode(`DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
    setStatus("confirmed");
  }

  if (status === "confirmed") {
    return <div className="state-success reservation-confirmation" role="status"><p className="type-eyebrow">Simulated confirmation</p><h2>Your sample inquiry is ready.</h2><p>No room has been reserved and no information was sent or stored.</p><strong>{confirmationCode}</strong><button className="button button--outline" type="button" onClick={() => setStatus("editing")}>Start another sample</button></div>;
  }

  if (status === "review" && accommodation) {
    return <div className="reservation-review"><p className="type-eyebrow">Review your sample inquiry</p><h2>{accommodation.name}</h2><dl className="review-list"><div><dt>Dates</dt><dd>{draft.checkIn} → {draft.checkOut} · {nights} nights</dd></div><div><dt>Guests</dt><dd>{draft.adults} adults · {draft.children} children</dd></div><div><dt>Illustrative room subtotal</dt><dd>{formatPHP(subtotal)}</dd></div></dl><p className="form-note">This is a fictional estimate. Entrance charges are separate and no availability is checked.</p><div className="form-actions"><button className="button button--primary" type="button" onClick={confirmDemo}>Confirm sample inquiry</button><button className="button button--outline" type="button" onClick={() => setStatus("editing")}>Edit details</button></div></div>;
  }

  return <form className="reservation-form" onSubmit={handleReview} noValidate>
    <div className="form-grid">
      <label>Check-in<input id="check-in" type="date" min={today || undefined} value={draft.checkIn} onChange={(event) => setField("checkIn", event.target.value)} aria-invalid={Boolean(fieldMessage("checkIn"))} aria-describedby={fieldMessage("checkIn") ? "check-in-error" : undefined} />{fieldMessage("checkIn") && <span id="check-in-error" className="form-error">{fieldMessage("checkIn")}</span>}</label>
      <label>Check-out<input id="check-out" type="date" min={today || undefined} value={draft.checkOut} onChange={(event) => setField("checkOut", event.target.value)} aria-invalid={Boolean(fieldMessage("checkOut"))} aria-describedby={fieldMessage("checkOut") ? "check-out-error" : undefined} />{fieldMessage("checkOut") && <span id="check-out-error" className="form-error">{fieldMessage("checkOut")}</span>}</label>
      <label className="form-grid__wide">Accommodation<select id="accommodation" value={draft.accommodationId} onChange={(event) => setField("accommodationId", event.target.value)} aria-invalid={Boolean(fieldMessage("accommodationId"))} aria-describedby={fieldMessage("accommodationId") ? "accommodation-error" : undefined}>{accommodations.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}</select>{fieldMessage("accommodationId") && <span id="accommodation-error" className="form-error">{fieldMessage("accommodationId")}</span>}</label>
      <label>Adults<input id="adults" type="number" min="0" max="99" inputMode="numeric" value={draft.adults} onChange={(event) => setField("adults", Number(event.target.value))} aria-invalid={Boolean(fieldMessage("adults") || fieldMessage("guests"))} aria-describedby={fieldMessage("adults") || fieldMessage("guests") ? "adults-error" : undefined} />{(fieldMessage("adults") || fieldMessage("guests")) && <span id="adults-error" className="form-error">{fieldMessage("adults") ?? fieldMessage("guests")}</span>}</label>
      <label>Children<input id="children" type="number" min="0" max="99" inputMode="numeric" value={draft.children} onChange={(event) => setField("children", Number(event.target.value))} aria-invalid={Boolean(fieldMessage("children"))} aria-describedby={fieldMessage("children") ? "children-error" : undefined} />{fieldMessage("children") && <span id="children-error" className="form-error">{fieldMessage("children")}</span>}</label>
    </div>
    <p className="form-note">Demo only · no inventory check, payment, email, or data storage.</p>
    <button className="button button--primary" type="submit">Review sample inquiry</button>
  </form>;
}
