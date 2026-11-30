import Link from "next/link";

export default function NotFound() {
  return <div className="not-found site-container"><p className="type-eyebrow">A quiet wrong turn</p><h1 className="editorial-heading">That place is not on our map.</h1><p>The sample page you are looking for does not exist in this fictional resort concept.</p><Link className="button button--primary" href="/accommodations">Return to stays</Link></div>;
}
