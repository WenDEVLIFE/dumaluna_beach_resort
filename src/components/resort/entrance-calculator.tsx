"use client";

import Link from "next/link";
import { useState } from "react";
import type { EntranceRate } from "@/data/types";
import { formatPHP } from "@/lib/currency";

export function EntranceCalculator({ rates }: { rates: EntranceRate[] }) {
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const adultRate = rates.find((rate) => rate.category === "adult")?.pricePHP ?? 0;
  const childRate = rates.find((rate) => rate.category === "child")?.pricePHP ?? 0;
  const totalPHP = adults * adultRate + children * childRate;
  const hasGuests = adults + children > 0;

  return (
    <div className="calculator" aria-label="Sample entrance fee calculator">
      <div className="calculator__rows">
        {[
          { label: "Adults", hint: formatPHP(adultRate), value: adults, setValue: setAdults },
          { label: "Children", hint: formatPHP(childRate), value: children, setValue: setChildren },
        ].map((guest) => (
          <div className="stepper-row" key={guest.label}>
            <div><strong>{guest.label}</strong><span>{guest.hint} each</span></div>
            <div className="stepper" aria-label={`${guest.label} count`}>
              <button type="button" onClick={() => guest.setValue(Math.max(0, guest.value - 1))} disabled={guest.value === 0} aria-label={`Remove one ${guest.label.toLowerCase()}`}>−</button>
              <output aria-live="polite">{guest.value}</output>
              <button type="button" onClick={() => guest.setValue(Math.min(99, guest.value + 1))} disabled={guest.value === 99} aria-label={`Add one ${guest.label.toLowerCase()}`}>+</button>
            </div>
          </div>
        ))}
      </div>
      <div className="calculator__total">
        <div><span>Sample estimate</span><strong>{formatPHP(totalPHP)}</strong></div>
        <p>Illustrative entrance estimate only. No ticket or payment is generated.</p>
      </div>
      <Link className={`button button--primary ${!hasGuests ? "button--disabled" : ""}`} href="/reservations" aria-disabled={!hasGuests} tabIndex={hasGuests ? 0 : -1} onClick={(event) => { if (!hasGuests) event.preventDefault(); }}>
        Continue to sample inquiry
      </Link>
    </div>
  );
}
