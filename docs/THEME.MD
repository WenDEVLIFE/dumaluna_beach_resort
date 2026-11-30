# Dumaluna Beach Resort — Theme and Design System

## 1. Creative Direction

Premium tropical minimalism: calm, warm, editorial and nature-led. The visual language combines deep forest teal, muted ocean tones, sand gold, warm ivory and generous whitespace. The website should resemble a bespoke hospitality brand, not a generic admin template.

Art direction: a quiet coastal editorial, with generous image-led compositions, asymmetric layouts, natural typography, flat ivory surfaces and restrained dark-teal accents. Use architectural, mostly rectangular geometry, intentional whitespace, fine rules and authentic-looking illustrative imagery. Let photography supply texture and depth. Use no CSS gradients (including gradient text), glow blobs, glass cards, generic pill navigation or arbitrary positive tracking. Avoid repetitive card grids where an editorial list or image-and-copy composition would work better.

## 2. Color Tokens

| Token | Hex | Usage |
| --- | --- | --- |
| `brand` | `#103D38` | Primary brand, navigation, primary buttons, dark sections |
| `brand-hover` | `#0B302C` | Primary button hover |
| `ocean` | `#007F86` | Ocean accent, decorative details |
| `ocean-dark` | `#00676D` | Accessible accent text and links on light surfaces |
| `sand` | `#DEC79B` | Gold accents, dark-section buttons, decorative rules |
| `ivory` | `#F8F3E7` | Main page background |
| `surface` | `#FFFFFF` | Cards, dialogs, forms |
| `ink` | `#182D2A` | Main body text |
| `muted` | `#4F625B` | Supporting copy and secondary text |
| `border` | `#D9DED5` | Decorative borders and dividers |
| `control-border` | `#75847C` | Visible input outlines |
| `success` | `#246443` | Simulated success feedback |
| `warning` | `#8A520B` | Notices |
| `error` | `#B42318` | Validation errors |
| `focus` | `#00676D` | Keyboard focus on light surfaces |

Use white on deep forest teal and deep forest teal on sand. Sand is decorative on ivory, not a low-contrast body-text color. Prefer ocean-dark for text links on light backgrounds. Validate all actual foreground/background combinations and image overlays.

```css
:root {
  --color-brand: #103D38;
  --color-brand-hover: #0B302C;
  --color-ocean: #007F86;
  --color-ocean-dark: #00676D;
  --color-sand: #DEC79B;
  --color-ivory: #F8F3E7;
  --color-surface: #FFFFFF;
  --color-ink: #182D2A;
  --color-muted: #4F625B;
  --color-border: #D9DED5;
  --color-control-border: #75847C;
  --color-success: #246443;
  --color-warning: #8A520B;
  --color-error: #B42318;
  --color-focus: #00676D;
  --radius-sm: 4px;
  --radius-md: 8px;
  --radius-lg: 12px; /* dialogs only, if needed */
  --shadow-card: none;
  --shadow-overlay: 0 16px 48px rgb(16 61 56 / 0.16);
  --content-max: 1280px;
  --motion-fast: 160ms;
  --motion-normal: 240ms;
  --motion-reveal: 400ms;
  --ease-ui: cubic-bezier(0.2, 0.65, 0.3, 1);
}
```

Map these variables to the installed Tailwind version's theme configuration. Use semantic utilities and avoid scattering raw hex codes across components. Light theme is the default; dark brand sections are intentional accents, not a separate dark-mode feature.

## 3. Layout and Spacing

- Base spacing unit: 4px. Prefer 4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96 and 120px.
- Content max width: 1280px; centered. Reading copy max width: approximately 65 characters.
- Horizontal gutters: 16px mobile, 32px tablet, 48px desktop.
- Vertical section padding: 56–64px mobile, 80px tablet, 96–120px desktop.
- Breakpoints: 640px (`sm`), 768px (`md`), 1024px (`lg`), 1280px (`xl`), 1536px (`2xl`).
- Grid: 1 column mobile, 2 columns tablet, up to 3 columns desktop for accommodation cards; editorial sections may use a 12-column layout.
- Hero: full-bleed image; approximately 70–85svh on desktop with a sensible min/max height. Allow mobile content to grow; never clip text or CTA. Use a flat dark scrim behind text only where needed; no gradients. Ensure contrast against the actual image crop.
- Header: approximately 72–80px desktop, 64px mobile. Demo notice should remain visible and must not obscure content or focus targets.

## 4. Components

| Component | Specification |
| --- | --- |
| Primary button | Forest teal background, white text, 4px radius, 48px minimum height, horizontal padding 24px |
| Dark-section CTA | Sand background, forest teal text; hover uses a slightly lighter or darker accessible sand shade |
| Secondary button | Transparent/light surface, forest teal border and text; 48px minimum height |
| Text link | Ocean-dark, underline on hover and clear keyboard focus; underline body-copy links by default |
| Accommodation card | Image-led, rectangular 4:3 image, no outer shadow or enclosing card by default; text below with 16–24px spacing and optional thin divider |
| Amenity card | Photography or Lucide icon, short heading, concise body; favor an editorial list, not boxed icon tiles |
| Form control | White surface, control-border outline, 48px min height, persistent label, validation text |
| Stepper | 44px minimum button target, readable count, labeled plus/minus buttons, disabled at limits |
| Dialog/lightbox | Accessible modal semantics, focus trapping, Escape dismiss, focus restoration, visible close control |
| Notice | Neutral clear demo message; not styled as an emergency alert |
| Footer | Deep forest teal, ivory body copy, sand accents and visible fictional-project disclaimer |

Use semantic HTML buttons/links, not clickable divs. Apply `cursor: pointer` to enabled clickable controls; `not-allowed` to disabled controls where applicable; keep noninteractive content at the normal cursor. States: default, hover, focus-visible, active, disabled, loading, empty, error and success where applicable. Pills are reserved for functional filters or statuses, never decorative chrome. Never indicate error or success by color alone. Use a 2–3px visible focus ring with offset; on dark surfaces use a contrasting sand or ivory ring.

## 5. Imagery and Iconography

- Hero: wide coastal sunset, beachfront or tropical shoreline illustration/photo; ideal source aspect ratio 16:9 or wider.
- Accommodation cards: 4:3; gallery: mixed 4:3, 3:4 and 16:9 with stable dimensions.
- Mood: warm natural daylight, soft shadows, muted blues and lush greens; avoid over-saturated stock imagery.
- Use `next/image` with correct sizes and meaningful alt text; decorative images use empty alt text.
- Store original/licensed/generated assets locally where appropriate; record credits and licenses; identify illustrative content. No real resort assets without permission.
- Lucide icons: 18–24px, consistent stroke width around 1.75–2px. Icon-only controls require accessible names.
- Wordmark: original text-based Dumaluna identity in Instrument Serif, with Instrument Sans descriptor. A custom sun/wave motif is optional, not copied from any real business.

## 6. Motion

Use native CSS transitions and keyframes first. Use one motion engine only if a specific interaction cannot be implemented adequately with CSS; record the justification. Never use `transition: all`.

| Interaction | Token | Treatment |
| --- | --- | --- |
| Link, button, input, focus and active feedback | 160ms | Explicit color, border-color, background-color or opacity transitions |
| Mobile menu, accordion and dialog | 240ms | Fade and short translate; preserve accessible keyboard behavior |
| Section reveal (optional) | 400ms | Opacity and up to 12px translate; content visible without JS |
| Image-link hover | 240ms | Optional restrained image scale inside a stable crop; no card lift |
| Validation, loading, success and empty states | 160–240ms | Clear text/icon feedback and subtle opacity when appropriate |

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    scroll-behavior: auto !important;
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
```

Reduced-motion layouts must also remove nonessential movement and reveal transforms explicitly, and show content immediately. Do not rely on animation completion for state changes. Avoid autoplay, perpetual motion and aggressive parallax.

## 7. Page Composition

Home uses a cinematic left-aligned hero, asymmetric introduction, image-led accommodation listings, alternating experience features, a flat rates section, an editorial gallery and a closing CTA. Avoid repeating the same three-column card composition across sections. Inner pages use a compact editorial hero, breadcrumbs where helpful, and consistent content spacing. Reservation and rates pages prioritize legibility and usability over decorative imagery; use a two-column form/summary on desktop and a stacked layout on mobile.

## 8. Design Acceptance Checklist

- Every page uses shared tokens, consistent buttons and typography.
- Layout is responsive without clipped text, overflow or tiny controls.
- Contrast and focus tested on actual rendered surfaces, including hero overlays.
- Photography is optimized and appropriately licensed or illustrative.
- Demo status is visible; no misleading business claims or fake availability.
- No unnecessary motion, visual clutter or conflicting accent colors.
- Inspect compiled output for banned fonts, gradients, default palette hues, large radii, blanket tracking, mixed icons and library styling. Prefer semantic brand tokens over stock utility colors. Use the established hex palette as the canonical brand reference; OKLCH color mixing may derive tonal variants where needed, with verified contrast.
- Test default, hover, focus-visible, active, disabled, loading, empty, error and success states where relevant at narrow, medium and wide widths. Include keyboard and reduced-motion checks.
