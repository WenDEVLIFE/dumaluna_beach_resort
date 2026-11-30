import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PrimaryNav } from "@/components/layout/primary-nav";
import "@fontsource/instrument-serif/400.css";
import "@fontsource-variable/instrument-sans";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Dumaluna Beach Resort · Portfolio demo",
    template: "%s · Dumaluna Beach Resort",
  },
  description:
    "Dumaluna Beach Resort is a fictional coastal hospitality website concept created for portfolio demonstration.",
  robots: { index: false, follow: false },
  openGraph: {
    title: "Dumaluna Beach Resort · Portfolio demo",
    description:
      "A fictional coastal hospitality website concept created for portfolio demonstration.",
    type: "website",
    images: [{ url: "/images/dumaluna-shoreline-hero.png", alt: "Illustrative Dumaluna shoreline" }],
  },
};

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Stay", href: "/accommodations" },
  { label: "Experiences", href: "/amenities" },
  { label: "Rates", href: "/rates" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

function DemoNotice() {
  return (
    <p className="demo-notice">
      <span aria-hidden="true" className="demo-notice__dot" />
      Fictional resort · Portfolio demo
    </p>
  );
}

function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-container site-header__inner">
        <Link className="wordmark" href="/" aria-label="Dumaluna Beach Resort home">
          <Image src="/icon.svg" alt="" width={36} height={36} priority />
          <span>
            <strong>Dumaluna</strong>
            <small>Beach resort</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Primary navigation">
          <PrimaryNav items={navigation} />
        </nav>

        <Link className="header-action button button--primary" href="/reservations">
          Plan your stay
        </Link>

        <details className="mobile-nav">
          <summary aria-label="Open navigation menu">
            <span aria-hidden="true" />
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </summary>
          <nav aria-label="Mobile navigation">
            <PrimaryNav items={navigation} mobile />
          </nav>
        </details>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer__grid">
        <div>
          <p className="footer-wordmark">Dumaluna</p>
          <p className="footer-tagline">Where the ocean meets tranquility.</p>
        </div>
        <div>
          <p className="footer-label">Explore</p>
          <div className="footer-links">
            <Link href="/accommodations">Stay</Link>
            <Link href="/amenities">Experiences</Link>
            <Link href="/gallery">Gallery</Link>
            <Link href="/contact">Contact</Link>
          </div>
        </div>
        <p className="footer-disclaimer">
          Dumaluna Beach Resort is a fictional hospitality website concept created for portfolio
          demonstration. Images, prices, facilities and reservations are illustrative. No real
          resort services or payments are offered.
        </p>
      </div>
    </footer>
  );
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <DemoNotice />
        <SiteHeader />
        <main id="main-content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
