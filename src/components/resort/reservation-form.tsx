"use client";

import { useEffect, useState } from "react";
import type { Accommodation, ReservationDraft, ValidationIssue } from "@/data/types";
import { addCalendarDays, getTodayInManila, validateReservationDraft } from "@/lib/reservation";
import { formatPHP } from "@/lib/currency";

type ReservationStatus = "editing" | "review" | "payment" | "processing" | "confirmed";

type PaymentDraft = {
  cardholderName: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
};

type PaymentIssue = keyof PaymentDraft;

export function ReservationForm({ accommodations }: { accommodations: Accommodation[] }) {
  const [today, setToday] = useState("");
  const [draft, setDraft] = useState<ReservationDraft>({ checkIn: "", checkOut: "", accommodationId: accommodations[0]?.id ?? "", adults: 2, children: 0 });
  const [issues, setIssues] = useState<ValidationIssue[]>([]);
  const [status, setStatus] = useState<ReservationStatus>("editing");
  const [confirmationCode, setConfirmationCode] = useState("");
  const [payment, setPayment] = useState<PaymentDraft>({ cardholderName: "", cardNumber: "", expiry: "", cvc: "" });
  const [paymentIssues, setPaymentIssues] = useState<Partial<Record<PaymentIssue, string>>>({});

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

  const setPaymentField = <K extends keyof PaymentDraft>(field: K, value: PaymentDraft[K]) => {
    setPayment((current) => ({ ...current, [field]: value }));
    setPaymentIssues((current) => ({ ...current, [field]: undefined }));
  };

  function startPayment() {
    setPaymentIssues({});
    setStatus("payment");
  }

  function handlePayment(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextIssues: Partial<Record<PaymentIssue, string>> = {};
    const cardDigits = payment.cardNumber.replace(/\D/g, "");
    if (payment.cardholderName.trim().length < 2) nextIssues.cardholderName = "Enter a demo cardholder name.";
    if (cardDigits.length !== 16) nextIssues.cardNumber = "Use 16 digits, for example 4242 4242 4242 4242.";
    if (!/^\d{2}\/\d{2}$/.test(payment.expiry)) nextIssues.expiry = "Use the demo format MM/YY.";
    if (!/^\d{3,4}$/.test(payment.cvc)) nextIssues.cvc = "Use a 3 or 4 digit demo CVC.";
    setPaymentIssues(nextIssues);
    if (Object.keys(nextIssues).length > 0) return;

    setStatus("processing");
    window.setTimeout(() => {
      setConfirmationCode(`DEMO-${Math.random().toString(36).slice(2, 6).toUpperCase()}`);
      setStatus("confirmed");
    }, 900);
  }

  if (status === "confirmed") {
    return <div className="state-success reservation-confirmation" role="status"><p className="type-eyebrow">Simulated payment complete</p><h2>Your sample stay is confirmed.</h2><p>No money moved, no card was charged, and no information was sent or stored.</p><strong>{confirmationCode}</strong><button className="button button--outline" type="button" onClick={() => { setStatus("editing"); setPayment({ cardholderName: "", cardNumber: "", expiry: "", cvc: "" }); }}>Start another sample</button></div>;
  }

  if (status === "processing") {
    return <div className="state-success payment-processing" role="status" aria-live="polite" aria-busy="true"><span className="demo-spinner" aria-hidden="true" /><strong>Simulating secure payment…</strong><p>This demo is processing locally. No payment provider is connected.</p></div>;
  }

  if (status === "review" && accommodation) {
    return <div className="reservation-review"><p className="type-eyebrow">Review your sample inquiry</p><h2>{accommodation.name}</h2><dl className="review-list"><div><dt>Dates</dt><dd>{draft.checkIn} → {draft.checkOut} · {nights} nights</dd></div><div><dt>Guests</dt><dd>{draft.adults} adults · {draft.children} children</dd></div><div><dt>Illustrative room subtotal</dt><dd>{formatPHP(subtotal)}</dd></div></dl><p className="form-note">This is a fictional estimate. Entrance charges are separate and no availability is checked.</p><div className="form-actions"><button className="button button--primary" type="button" onClick={startPayment}>Continue to demo payment</button><button className="button button--outline" type="button" onClick={() => setStatus("editing")}>Edit details</button></div></div>;
  }

  if (status === "payment" && accommodation) {
    const paymentError = (field: PaymentIssue) => paymentIssues[field];
    return <form className="payment-panel" onSubmit={handlePayment} noValidate>
      <div className="payment-panel__heading"><p className="type-eyebrow">Demo payment</p><h2>Make it feel real, safely.</h2><p>Use any fictional details. This browser-only simulation never contacts a payment provider.</p></div>
      <div className="payment-summary"><span>{accommodation.name} · {nights} nights</span><strong>{formatPHP(subtotal)}</strong></div>
      <div className="payment-grid">
        <label className="payment-grid__wide">Demo cardholder name<input value={payment.cardholderName} onChange={(event) => setPaymentField("cardholderName", event.target.value)} aria-invalid={Boolean(paymentError("cardholderName"))} aria-describedby={paymentError("cardholderName") ? "cardholder-error" : undefined} autoComplete="off" />{paymentError("cardholderName") && <span id="cardholder-error" className="form-error">{paymentError("cardholderName")}</span>}</label>
        <label className="payment-grid__wide">Demo card number<input inputMode="numeric" value={payment.cardNumber} onChange={(event) => setPaymentField("cardNumber", event.target.value.replace(/[^\d ]/g, "").slice(0, 19))} aria-invalid={Boolean(paymentError("cardNumber"))} aria-describedby={paymentError("cardNumber") ? "card-number-error" : "card-number-note"} autoComplete="off" placeholder="4242 4242 4242 4242" />{paymentError("cardNumber") ? <span id="card-number-error" className="form-error">{paymentError("cardNumber")}</span> : <span id="card-number-note" className="form-note">Demo only · do not enter real card details.</span>}</label>
        <label>Expiry<input inputMode="numeric" value={payment.expiry} onChange={(event) => setPaymentField("expiry", event.target.value.replace(/[^\d/]/g, "").slice(0, 5))} aria-invalid={Boolean(paymentError("expiry"))} aria-describedby={paymentError("expiry") ? "expiry-error" : undefined} autoComplete="off" placeholder="MM/YY" />{paymentError("expiry") && <span id="expiry-error" className="form-error">{paymentError("expiry")}</span>}</label>
        <label>Demo CVC<input inputMode="numeric" value={payment.cvc} onChange={(event) => setPaymentField("cvc", event.target.value.replace(/\D/g, "").slice(0, 4))} aria-invalid={Boolean(paymentError("cvc"))} aria-describedby={paymentError("cvc") ? "cvc-error" : undefined} autoComplete="off" placeholder="123" />{paymentError("cvc") && <span id="cvc-error" className="form-error">{paymentError("cvc")}</span>}</label>
      </div>
      <p className="payment-disclaimer">Simulated checkout · no charge, inventory check, email, storage, or external request.</p>
      <div className="form-actions"><button className="button button--primary" type="submit">Simulate payment</button><button className="button button--outline" type="button" onClick={() => setStatus("review")}>Back to review</button></div>
    </form>;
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
