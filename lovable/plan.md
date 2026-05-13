# PopWrists.com — Landing Page Plan

A single-scroll landing page with a playful Pop Art / accessible-luxury vibe, driven by the 8 Royal Pop colorways used as color blocks, gradients, and octagonal geometric accents (a nod to the Royal Oak bezel). Built on the existing TanStack Start + Tailwind v4 stack (the brief says Next.js, but we'll use the project's stack — same React/Tailwind result).

## Design system (src/styles.css)

Add 8 colorway tokens used throughout the page:

- `--cw-black`, `--cw-white`
- `--cw-navy`, `--cw-orange`
- `--cw-pink`, `--cw-red`
- `--cw-yellow`, `--cw-teal`
- `--cw-lightblue`, `--cw-blue`
- `--cw-multi` (white base for the multicolor)
- `--cw-yellowgreen`, `--cw-grey`
- `--cw-green`

Plus refreshed semantic tokens: ink-black background accents, off-white background, hot pink/red as primary CTA. All in oklch.

Typography (loaded via Google Fonts link in `__root.tsx` head):
- Display: **Bricolage Grotesque** (or **Space Grotesk** as fallback) — bold, characterful, modern
- Body: **Inter Tight** — clean, readable
- Big confident sizes: hero headline ~clamp(3rem, 8vw, 7rem), tight tracking

## Sections (single route: `src/routes/index.tsx`)

1. **Sticky Nav** — small, minimal: PopWrists wordmark left, "Waitlist" CTA right.
2. **Hero**
   - Headline: "The Royal Pop. Now on your wrist."
   - Sub: "The wrist adapter the collab forgot to include."
   - Email input + "Join the Waitlist" button
   - Background: layered octagonal SVG shapes in the 8 colorways, soft gradient blobs, subtle grain. No product photos.
3. **Problem / Solution** — two-column split
   - Left (dark panel): "It's beautiful. It's a pocket watch. Nobody wants a pocket watch."
   - Right (bright panel): "We built the fix."
   - Decorative octagon outlines.
4. **Products** — 3 cards
   - Adapter Only · Adapter + Strap Bundle · Strap Only
   - Each: octagonal placeholder graphic (SVG, colored), name, 1–2 line description, "Notify Me" button (scrolls to waitlist).
5. **Mix & Match**
   - 8 large colorway swatches (dual-tone circles showing case + strap colors).
   - Click to "select" — visual ring + bottom bar showing chosen combo. Pure local state.
   - Copy: "8 colorways. Infinite combinations. Your Royal Pop, your way."
6. **Waitlist CTA** — full-width bold color block (hot pink → red gradient with octagon pattern overlay).
   - Email input + submit. Copy: "Be first. We're building this now."
   - On submit: `console.log`, show success toast/state.
7. **Footer** — wordmark, Instagram icon link, popwrists.com, small print.

## Animations

- Use **framer-motion** (already common in stack; will `bun add` if missing).
- Scroll-reveal: fade + slight Y on each section via `whileInView`.
- Hero octagons: slow drift / rotate loop.
- Colorway swatches: scale on hover, spring on select.

## SEO / metadata

`head()` on the index route:
- title: "PopWrists — Wear the Royal Pop on your wrist"
- description: "A 3D-printed adapter and strap system that turns the AP × Swatch Royal Pop pocket watch into a wristwatch."
- og:title / og:description / twitter:card

## File changes

- `src/styles.css` — add colorway tokens, font imports
- `src/routes/__root.tsx` — Google Fonts link, updated default meta
- `src/routes/index.tsx` — full landing page (replaces placeholder)
- `src/components/landing/` — small components: `Nav.tsx`, `Hero.tsx`, `ProblemSolution.tsx`, `Products.tsx`, `MixMatch.tsx`, `WaitlistCTA.tsx`, `SiteFooter.tsx`, `Octagon.tsx` (reusable SVG)
- `bun add framer-motion` if not present

## Out of scope

- No backend / no email persistence (console.log only, per brief)
- No real product photos (decorative geometry instead)
- No multi-page routing

Ready to build on approval.