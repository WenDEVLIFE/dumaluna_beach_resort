# Dumaluna Beach Resort — Typography System

## 1. Typography Direction

Use an editorial serif for destination storytelling and a contemporary sans-serif for clear interface text. The combination should convey the calm, premium atmosphere of a tropical hospitality brand without compromising readability.

| Role | Family | Weights |
| --- | --- | --- |
| Display and headings | Instrument Serif | 400 |
| Body and UI | Instrument Sans | 400, 500, 600, 700 |

Use Instrument Serif regular for hero headlines, page titles, major section headings and selected editorial quotations. Use Instrument Sans for navigation, descriptions, prices, labels, controls, captions and metadata. Avoid using serif type for small interactive labels. Use italic sparingly.

## 2. Next.js Font Configuration

Self-host the two families through Fontsource. Use only the needed weights: Instrument Serif regular (optional italic only if an editorial quote needs it), Instrument Sans 400–700 via its variable font. Remove default Next.js starter font imports and any obsolete CSS font variables. Do not load remote runtime font stylesheets.

```bash
npm install @fontsource/instrument-serif @fontsource-variable/instrument-sans
```

```tsx
// src/app/layout.tsx — merge with actual app metadata and layout
import '@fontsource/instrument-serif/400.css';
import '@fontsource-variable/instrument-sans';
import './globals.css';
```

```css
:root {
  --font-body: 'Instrument Sans Variable', Arial, sans-serif;
  --font-display: 'Instrument Serif', Georgia, 'Times New Roman', serif;
}
body {
  font-family: var(--font-body);
  font-size: 1rem;
  line-height: 1.65;
  color: var(--color-ink, #182D2A);
}
h1, h2, h3 {
  font-family: var(--font-display);
  font-weight: 400;
}
```

Check the installed packages and actual emitted font-family names. If using existing licensed local copies instead, do not install duplicate font packages. Avoid synthetic bold on the display serif. Configure Tailwind `font-display` and `font-body` against these tokens; no default font stack may reintroduce Inter, Space Grotesk, Poppins or Geist. The two named packages are proposed implementation dependencies, not installed by this documentation change.

## 3. Responsive Type Scale

Sizes below are CSS pixel equivalents at the default root size of 16px. Use rem-based tokens and fluid scaling so browser text settings remain effective.

| Role | Mobile | Tablet | Desktop | Weight | Line height | Tracking |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Hero display | 40px | 56px | 80px | 400 | 1.08 | normal |
| H1 page title | 36px | 48px | 64px | 400 | 1.12 | normal |
| H2 section | 30px | 38px | 48px | 400 | 1.18 | normal |
| H3 card title | 24px | 26px | 30px | 400 | 1.25 | normal |
| H4 subsection | 20px | 20px | 22px | 600 | 1.35 | normal |
| Lead paragraph | 18px | 18px | 20px | 400 | 1.65 | normal |
| Body | 16px | 16px | 16px | 400 | 1.65 | normal |
| Small body | 14px | 14px | 14px | 400 | 1.55 | normal |
| Navigation / button | 14px | 14px | 15px | 600 | 1.4 | normal |
| Form label | 14px | 14px | 14px | 500 | 1.5 | normal |
| Price / numeric total | 24px | 28px | 32px | 600 | 1.2 | normal |
| Eyebrow / caption | 12px | 12px | 12px | 600 / 400 | 1.5 | normal |

H4, pricing and UI text use Instrument Sans. Use tabular numerals for entrance fee totals and price comparisons. Form input text should be at least 16px on mobile to preserve readability and avoid common mobile browser zoom behavior.

## 4. Reusable CSS Classes

These fluid classes are recommended; they may be translated into Tailwind utilities. Fluid sizes approximate the scale above and cap at the desktop maximum.

```css
.type-hero {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 1.65rem + 4vw, 5rem);
  line-height: 1.08;
  font-weight: 400;
  letter-spacing: normal;
  text-wrap: balance;
}
.type-h1 {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 1.65rem + 2.8vw, 4rem);
  line-height: 1.12;
  font-weight: 400;
  letter-spacing: normal;
  text-wrap: balance;
}
.type-h2 {
  font-family: var(--font-display);
  font-size: clamp(1.875rem, 1.45rem + 2vw, 3rem);
  line-height: 1.18;
  font-weight: 400;
  letter-spacing: normal;
  text-wrap: balance;
}
.type-h3 {
  font-family: var(--font-display);
  font-size: clamp(1.5rem, 1.35rem + 0.65vw, 1.875rem);
  line-height: 1.25;
  font-weight: 400;
  letter-spacing: normal;
}
.type-h4 {
  font-family: var(--font-body);
  font-size: clamp(1.25rem, 1.2rem + 0.2vw, 1.375rem);
  line-height: 1.35;
  font-weight: 600;
}
.type-lead { font-size: clamp(1.125rem, 1.08rem + 0.2vw, 1.25rem); line-height: 1.65; }
.type-body { font-size: 1rem; line-height: 1.65; }
.type-small { font-size: 0.875rem; line-height: 1.55; }
.type-ui { font-size: clamp(0.875rem, 0.85rem + 0.1vw, 0.9375rem); font-weight: 600; line-height: 1.4; }
.type-label { font-size: 0.875rem; font-weight: 500; line-height: 1.5; }
.type-eyebrow { font-size: 0.75rem; font-weight: 600; line-height: 1.5; letter-spacing: normal; }
.type-caption { font-size: 0.75rem; font-weight: 400; line-height: 1.5; }
.type-price {
  font-family: var(--font-body);
  font-size: clamp(1.5rem, 1.3rem + 0.9vw, 2rem);
  font-weight: 600;
  font-variant-numeric: tabular-nums;
  line-height: 1.2;
  letter-spacing: normal;
}
```

## 5. Hierarchy and Copy Patterns

Example homepage:

- Eyebrow: `A coastal escape · Davao, Philippines`
- H1: `Where the ocean meets tranquility.`
- Lead: `Discover slow mornings, tropical surroundings and moments worth remembering.`
- Primary action: `Plan Your Stay` (with the demo context clearly visible).
- H2: `Find your own kind of escape.`
- Card heading: `Ocean Breeze Room`
- Price: `₱2,500 / night` (illustrative example, not an actual rate).

Use sentence case for headings and body copy. Use sentence case for eyebrows and UI labels by default. Uppercase is reserved for deliberate short wordmark treatments; do not apply blanket positive tracking. Prefer warm, concrete language to exaggerated claims. Do not invent guest reviews, awards or actual operating policies.

## 6. Readability and Accessibility

- One primary H1 per route; use H2–H4 in logical order and choose semantic heading levels independently of visual sizes.
- Left-align longer paragraphs; center short editorial headlines where it suits the composition.
- Keep normal copy around 45–75 characters per line, ideally approximately 65.
- Paragraph separation: 16–24px. Heading-to-copy spacing: 12–20px. Use whitespace rather than extra font weights.
- Use strong contrast: target at least 4.5:1 for normal text and 3:1 for qualifying large text under WCAG AA. Verify actual color combinations against THEME.MD.
- Never place important text directly over busy images without a sufficient scrim or separate surface.
- Support 200% text resizing and reflow at narrow widths; avoid fixed-height text containers, truncation of essential content, justified paragraphs and excessive tracking.
- Keep disclosure text and form errors readable; do not hide them in tiny captions. Use persistent labels, not placeholder-only forms.

## 7. Typography Acceptance Checklist

All routes use the two designated font families and shared scale. Check computed styles and loaded font faces for forbidden fonts (including fallbacks), unintended synthetic weights and blanket tracking. Check narrow, medium and wide layouts, zoom and keyboard interaction before handoff. Visual hierarchy is consistent, semantic headings are correct, pricing is formatted consistently in PHP, form text is legible, and the UI remains usable at increased text sizes and on narrow viewports.
