import { PageIntro } from "@/components/resort/page-intro";
import { ReservationForm } from "@/components/resort/reservation-form";
import { accommodations } from "@/data/resort";

export const metadata = { title: "Reservations", description: "A local, fictional reservation inquiry demo for Dumaluna Beach Resort." };

export default function ReservationsPage() {
  return (
    <>
      <PageIntro eyebrow="Plan your stay · Demo only" title="Start with a little imagining." description="Review a sample stay using fictional dates, accommodation details and guest counts. Nothing is reserved, sent or stored." />
      <section className="section page-section"><div className="site-container reservation-layout"><div className="reservation-panel"><p className="type-eyebrow">Sample inquiry</p><h2 className="editorial-heading">A calm plan, on paper.</h2><p className="reservation-intro">Choose a fictional room, dates and guest count. The next step only reviews your choices and shows an illustrative room subtotal.</p><ReservationForm accommodations={accommodations} /></div><aside className="reservation-aside"><p className="type-eyebrow">Please note</p><h2>No availability is checked.</h2><p>This interactive flow is a portfolio demonstration. It does not submit data, send email, process payments, check inventory or create a reservation.</p></aside></div></section>
    </>
  );
}
