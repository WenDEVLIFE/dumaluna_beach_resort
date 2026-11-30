# Dumaluna Beach Resort — Project Specification

## 1. Overview

Dumaluna Beach Resort is a fictional, premium tropical beach resort website concept inspired by the coastal atmosphere of Davao, Philippines. It is a portfolio project that demonstrates commercial-quality resort website development to prospective hospitality and tourism clients. It does not represent an operating business.

**Tagline:** Where the ocean meets tranquility.

**Project type:** Responsive, frontend-only portfolio demonstration.

## 2. Objectives

- Present a polished, memorable hospitality brand with a mobile-first experience.
- Demonstrate accommodation discovery, amenity browsing, gallery navigation, transparent sample pricing and a reservation inquiry flow.
- Provide a reusable frontend foundation for future resort clients.
- Deliver accessible, performant, SEO-conscious pages using free-tier infrastructure where practical.
- Clearly communicate that all resort details and transactions are fictional or simulated.

## 3. Audience

Families, couples, groups, local travelers and prospective hospitality clients evaluating the developer's work. All visitor-facing copy should feel warm, calm and concise.

## 4. Technology Stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js (App Router) |
| Language | TypeScript, strict mode |
| Styling | Tailwind CSS and CSS custom properties |
| Motion | CSS transitions and keyframes first; Motion only if a justified interaction requires it |
| Icons | Lucide React |
| Typography | Instrument Serif and Instrument Sans; self-host through Fontsource |
| Data | Typed local mock data (TypeScript or JSON) |
| Deployment | Vercel, subject to applicable plan terms |

No backend, database, authentication, payment gateway, transactional email or real booking integration in this version. Use installed package versions and their compatible APIs; do not assume a particular Tailwind major version.

## 5. Routes and Features

| Route | Purpose |
| --- | --- |
| `/` | Hero, introduction, featured stays, amenities, rates preview, gallery preview, reservation CTA |
| `/about` | Fictional resort story, values and coastal experience |
| `/accommodations` | Room, villa and cottage cards with example capacities, features and nightly rates |
| `/accommodations/[slug]` | Accommodation details, gallery, sample pricing and inquiry CTA |
| `/amenities` | Example resort facilities, beach activities and guest experiences |
| `/rates` | Sample entrance rates, accommodation pricing and interactive entrance fee calculator |
| `/gallery` | Responsive photo collection, categories and accessible lightbox |
| `/events` | Example private events, reunions and corporate retreat packages |
| `/reservations` | Interactive demo reservation form and simulated confirmation |
| `/contact` | Fictional location context, FAQs and non-sending demo inquiry form |

Global navigation: Home, About, Stay, Experiences, Rates, Gallery, Contact; primary action: Plan Your Stay. Events may be linked under Experiences or in the footer. Include a mobile menu, consistent footer, skip link and visible demo disclosure on every route.

### 5.1 Homepage

1. Full-width resort imagery, a flat contrast scrim where needed, left-aligned editorial headline, short supporting copy and primary CTA.
2. Resort introduction with editorial image and a brief story.
3. Featured accommodations with sample prices and capacity.
4. Amenity and experience highlights.
5. Entrance rates preview and link to calculator.
6. Gallery preview and link to full gallery.
7. Final inquiry CTA and footer.

Avoid fake testimonials, ratings, awards, scarcity messages or real-world claims. Show example offerings as illustrative.

### 5.2 Entrance Fee Calculator

Use the following **fictional sample prices**, not verified rates of any real resort:

| Category | Price (PHP) |
| --- | ---: |
| Adult | 50 |
| Child | 25 |

- Start at one adult and zero children; allow zero in either category.
- Accept nonnegative integers only; cap each category at 99 guests for the demo.
- Compute `total = adults * 50 + children * 25` from shared pricing data; format using `Intl.NumberFormat('en-PH', { style: 'currency', currency: 'PHP' })`.
- Show a zero total when both counts are zero; disable any onward inquiry action until at least one guest is selected.
- No payment or ticket generation. Label the total as a sample estimate.

### 5.3 Accommodations and Events

Use original fictional names such as Coastal Garden Cottage, Ocean Breeze Room and Dumaluna Family Villa. Include illustrative capacities, amenities and PHP rates in the mock dataset. Provide a clear price unit (per night, per day or per package). Never imply actual availability. Prices for accommodations and events are to be set as fictional examples during implementation, not sourced from a real establishment.

### 5.4 Reservation Demo

- Inputs: check-in, check-out, accommodation, adults and children. Contact details are not required; if demonstrated, use placeholders or explicitly marked test values.
- Validate required values, dates (check-in today or later, check-out after check-in), accommodation capacity and guest counts. Use local date strings and the Asia/Manila calendar for resort date rules.
- Show a review step with an illustrative room subtotal based on nights and selected room rate. Entrance charges are separate unless the sample policy explicitly says otherwise.
- On submit, show a **simulated confirmation**, e.g., `DEMO-XXXX`. No network submission, real booking, payment, email or personal-data persistence.
- Clearly label all booking controls and confirmations as demo-only. Do not claim inventory is checked or a room is reserved.

### 5.5 Contact and Location

- Use the broad fictional setting of coastal Davao, Philippines; no real street address, pin, phone number or email implying affiliation with a real business.
- An illustrated location section is acceptable; do not create a misleading real map listing or directions.
- Contact form may validate and display a local simulated acknowledgment, but must not send or store personal information.

## 6. Mock Data Model

Maintain one source of truth under `src/data/`. Suggested interfaces:

- `Accommodation`: id, slug, name, description, nightlyRatePHP, maxGuests, amenities, images.
- `Amenity`: id, title, description, iconKey, image (optional).
- `EntranceRate`: category, label, pricePHP.
- `GalleryImage`: id, src, alt, category, width, height, credit (when required).
- `EventPackage`: id, title, description, pricePHP (optional), priceUnit (optional), features.
- `FAQ`: id, question, answer.
- `ReservationDraft`: checkIn, checkOut, accommodationId, adults, children.

Use integer PHP amounts for the sample rates. Keep content, currency formatting and validation separate from presentation. No sensitive or actual guest records in mock files.

## 7. Recommended Project Structure

```text
src/
  app/
    layout.tsx
    page.tsx
    globals.css
    about/page.tsx
    accommodations/page.tsx
    accommodations/[slug]/page.tsx
    amenities/page.tsx
    rates/page.tsx
    gallery/page.tsx
    events/page.tsx
    reservations/page.tsx
    contact/page.tsx
  components/
    layout/          # Header, navigation, footer, demo notice
    ui/              # Button, input, card, badge, dialog
    sections/        # Reusable page sections
    resort/          # Accommodation cards, gallery, calculator, reservation form
  data/              # Typed fictional resort content
  lib/               # Currency, date, validation helpers
  types/             # Domain types
public/
  images/            # Original, licensed or clearly illustrative assets
PROJECT.MD
THEME.MD
TYPOGRAPHY.MD
```

Use server components by default and client components only for interactivity. Avoid duplicate layouts, repeated pricing constants and unnecessary global state. Resolve missing routes and invalid slugs with appropriate not-found UI.

## 8. Quality Requirements

- Mobile-first layouts, keyboard navigation, visible focus, semantic landmarks, descriptive alt text, labeled controls and accessible dialog behavior.
- Respect reduced-motion settings. Aim for WCAG 2.2 AA contrast and accessibility, and validate rather than assume compliance.
- Use optimized responsive images, reserve image dimensions, lazy-load below-fold media and prioritize the hero image only when necessary.
- Avoid heavy client bundles and unnecessary dependencies. Target Lighthouse performance and accessibility scores of 90+ on representative mobile tests; these are goals, not measured outcomes.
- Add unique page titles, descriptions, Open Graph metadata and favicon. Identify the fictional concept in metadata. Use `noindex` for the fictional public demo by default to reduce confusion with actual businesses; do not publish real-business structured data or listings. The demo can still demonstrate SEO techniques.
- Validate at 320, 375, 768, 1024 and 1440 CSS pixels; no horizontal overflow.
- Verify calculator arithmetic, booking validation, navigation, gallery keyboard controls, contact simulation and responsive behavior.
- Run lint, TypeScript checks, tests and production build before deployment; record exact commands and results. Inspect narrow, medium and wide rendered layouts and hover, focus-visible, active, keyboard and reduced-motion behavior.

## 8.1 Anti-template Implementation Rules

- Treat THEME.MD and TYPOGRAPHY.MD as the visual source of truth. Use an editorial hospitality composition, not a generic component-library template.
- No CSS gradients, gradient text, glow blobs, glassmorphism, blanket positive tracking or uniformly oversized corner radii. A solid image scrim is acceptable when needed for readability. No decorative monospace or emoji icons.
- Use Instrument Serif and Instrument Sans only, with appropriate system fallbacks. Do not allow Inter, Space Grotesk, Poppins or Geist to return via framework or component defaults.
- Use semantic controls, pointer cursors for clickable controls, visible focus, clear state feedback and reduced-motion support. Use CSS first for motion; never add an animation engine merely for decoration.
- Before editing an existing implementation, inspect repository instructions, routes, components, tokens, assets and content; preserve working behavior. Document dependencies, environment and config changes, review the final diff and remove temporary artifacts.
- Verify compiled styles, real rendered pages and interaction states, not just source CSS. Report what changed, evidence (commands and outcomes), gaps and deferred work. Never report an unrun check as passed.

## 9. Brand, Content and Legal Boundaries

- Use an original wordmark and imagery that is original, properly licensed or generated for illustrative use. Do not copy resort logos or photographs from social media.
- Verify that the proposed name and branding do not conflict with existing businesses before publishing; availability has not yet been checked.
- Persistent header notice: `Fictional resort · Portfolio demo`.
- Footer: `Dumaluna Beach Resort is a fictional hospitality website concept created for portfolio demonstration. Images, prices, facilities and reservations are illustrative. No real resort services or payments are offered.`
- Avoid misrepresenting AI-generated imagery as photos of an actual property. Keep attribution records for third-party assets.

## 10. Definition of Done

All specified routes are navigable; the experience is consistent with THEME.MD and TYPOGRAPHY.MD; mock content is clearly identified; calculator and reservation demo work; responsive and keyboard interactions are verified; no real transactions occur; and a production build succeeds. Hosting costs should remain zero only if the selected deployment and usage qualify under applicable plan terms.

## 11. Future Scope (Not Included)

Real booking inventory, authenticated management dashboard, payment processing, automated email, CMS, database, guest accounts and business-specific integrations require separate scoping and authorization.
