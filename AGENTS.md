<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Front-end superpowers

Use these project skills for every front-end task:

- `.agents/skills/nextjs-stack/SKILL.md` — Next.js 16, React 19, Tailwind 4, and server-first architecture.
- `.agents/skills/ui-design-principles/SKILL.md` — hierarchy, spacing, typography, interaction states, and accessibility.
- `.agents/skills/anti-ai-slop/SKILL.md` — distinctive visual direction, intentional tokens, responsive behavior, reduced motion, and visual QA.

### Front-end workflow

1. Inspect the existing route, components, assets, tokens, and content before editing.
2. Read the relevant Next.js guide from `node_modules/next/dist/docs/` before changing framework behavior.
3. Define the visual system first: type, color, spacing, shape, shadows, and motion.
4. Prefer semantic HTML, Server Components, platform CSS, and existing dependencies before adding packages.
5. Every interactive element must have keyboard access, visible `:focus-visible`, hover, active, disabled, loading, empty, error, and success states as applicable.
6. Keep responsive behavior intentional at narrow, medium, and wide viewports; respect `prefers-reduced-motion`.
7. Avoid generic gradients, stock component-library styling, excessive pills/cards, emoji icons, and banned fonts (`Inter`, `Space Grotesk`, `Poppins`, `Geist`).
8. Before handoff, re-read the diff and run `npm run lint`, `npm run build`, and any relevant typecheck/tests. Report actual results and any viewport/state that could not be inspected.
