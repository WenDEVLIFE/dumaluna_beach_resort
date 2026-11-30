"use client";

import { useState } from "react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "success">("idle");
  const [error, setError] = useState("");

  if (status === "success") return <div className="state-success" role="status"><strong>Thanks — your demo message is acknowledged locally.</strong><p>No message was sent or stored. This is a portfolio interaction only.</p><button className="button button--outline" type="button" onClick={() => setStatus("idle")}>Write another sample</button></div>;

  return <form className="contact-form" onSubmit={(event) => { event.preventDefault(); const form = new FormData(event.currentTarget); const name = String(form.get("name") ?? "").trim(); const email = String(form.get("email") ?? "").trim(); const message = String(form.get("message") ?? "").trim(); if (!name || !email.includes("@") || !message) { setError("Add your name, a valid sample email, and a short message."); return; } setError(""); setStatus("success"); }} noValidate>
    <label>Name<input name="name" autoComplete="name" /></label>
    <label>Email<input name="email" type="email" autoComplete="email" /></label>
    <label>Message<textarea name="message" rows={5} /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    <p className="form-note">Demo only · nothing will be sent or stored.</p>
    <button className="button button--primary" type="submit">Send sample inquiry</button>
  </form>;
}
