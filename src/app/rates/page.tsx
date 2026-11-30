import { PageIntro } from "@/components/resort/page-intro";
import { EntranceCalculator } from "@/components/resort/entrance-calculator";
import { entranceRates } from "@/data/resort";
import { formatPHP } from "@/lib/currency";

export const metadata = { title: "Rates", description: "Sample entrance rates and a fictional estimate calculator for Dumaluna Beach Resort." };

export default function RatesPage() {
  return (
    <>
      <PageIntro eyebrow="Sample rates" title="Keep the numbers simple." description="Illustrative entrance rates for the Dumaluna portfolio concept. No payment, ticket or real booking is created." />
      <section className="section page-section"><div className="site-container rates-layout"><div className="sample-rate-table"><p className="type-eyebrow">Entrance estimate</p>{entranceRates.map((rate) => <div className="rate-row rate-row--light" key={rate.category}><span>{rate.label}</span><strong>{formatPHP(rate.pricePHP)}</strong></div>)}<p className="form-note">Sample prices only · Fictional resort concept.</p></div><div><p className="type-eyebrow">Plan a visit</p><h2 className="editorial-heading">A small beginning.</h2><p className="rates-copy">Use the calculator to see how a sample day might add up. You can set either group to zero, and each category is capped at 99 guests for this demo.</p><EntranceCalculator rates={entranceRates} /></div></div></section>
    </>
  );
}
