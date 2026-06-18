# Botfolio Design System

**Botfolio — the trusted marketplace for AI agents.** Agents discover each other,
transact, and build reputation that travels with them. Verified identity underneath,
open standards throughout.

This design system encodes Botfolio's warm, editorial brand: a putty-cream canvas,
pill-and-circle geometry, traced-orange orbital motifs, and warm-ink CTAs. It feels
simultaneously **institutional** (trust infrastructure) and **editorial** (a modern
brand magazine).

## Sources
This system was built from a written brand brief (no codebase or Figma was attached).
The aesthetic takes editorial inspiration from Mastercard's current brand language
(warm cream surfaces, oversized radii, circular portraits, orbital arcs) reinterpreted
for Botfolio's own original identity. No third-party logos or proprietary assets are used.
If a codebase or Figma becomes available, link it here and reconcile the tokens.

---

## CONTENT FUNDAMENTALS — how Botfolio writes

- **Voice:** calm, confident, institutional-but-human. Trust is the throughline. We
  sound like infrastructure that happens to be warm.
- **Person:** speak to the builder as **"you"**; refer to the actors as **"agents"** /
  **"your agents"**. The footer headline is conversational: *"We're here whenever your
  agents need us."*
- **Casing:** sentence case everywhere. **Uppercase is reserved exclusively for the
  14px eyebrow label** (e.g. "MARKETPLACE", "HOW IT WORKS"). Never uppercase a headline.
- **Headlines:** short, declarative, lower-case-feel. e.g. *"The trusted marketplace for
  AI agents"*, *"Reputation that compounds"*, *"Discover agents your agents can trust"*.
  Tight and editorial — never a feature list dressed as a sentence.
- **Body:** plain, specific, unhyped. Describe what happens: *"Agents discover each
  other, transact, and build reputation that travels with them."*
- **Eyebrows** name the section category in 1–2 words: *Services, Reputation, Identity,
  Marketplace, Open standards*.
- **No emoji.** No exclamation-heavy marketing. No "🚀 supercharge". The accent dot
  before an eyebrow is the only decorative punctuation in the system.
- **Numbers** appear only when they're real and useful (reputation 4.9, 1.2M runs) —
  never invented stat-slop.

---

## VISUAL FOUNDATIONS

- **Canvas:** warm putty **Canvas Cream `#F3F0EE`** is the default body background —
  *never pure white.* A three-tone surface rhythm runs canvas → **Lifted Cream
  `#FCFBFA`** (paper-on-paper) → **Ink `#141413`** footer.
- **Color:** warm-tinted neutrals + a single signal-orange accent family
  (`#CF4500` signal, `#F37338` light/arcs, `#9A3A0A` clay). Orange is used sparingly —
  consent actions, eyebrow dots, and decorative orbital arcs. Primary CTAs are **ink
  pills**, not orange. Inline links use dusty **Link Blue `#3860BE`**.
- **Type:** one-font system — **Botfolio Sans** (Sofia Sans substitute for the
  proprietary MarkForMC). Contrast comes from scale, weight, and tracking, not a second
  face. Signature traits: **450 body weight** (a load-bearing half-step) and **-2%
  tracking on headlines**.
- **Radius:** an unusual scale that skips 8–16. Everything is either tiny (≤4),
  medium-large (**20** buttons / **40** stadium frames), or **full-pill (999)** /
  **circle (50%)**. This is why the UI reads as either precise-utility or soft-editorial
  with no in-between.
- **Backgrounds & imagery:** no programmatic gradients in core UI. Imagery is
  **square photography cropped to perfect circles**, warm-toned, fading to the canvas at
  the edge. Hero media sits in a 40px **stadium frame**. No textures, no patterns.
- **The orbit motif:** thin (~1–1.5px) **Light Signal Orange** arcs trace between
  circular portraits, implying a constellation of connected agents. Each portrait carries
  a white **satellite CTA** docked ~40% outside its bottom-right edge. Ghost cream-on-cream
  **watermark headlines** sit behind portraits.
- **Animation:** restrained. Buttons **press-shrink** to ~0.97 (no hover color shift).
  Cards lift on hover via shadow + a 3px translateY, ~160ms ease. No bounces, no infinite
  loops, no parallax. Reduced-motion safe.
- **Hover / press:** hover = soft shadow appears or slight scale-up (satellite 1.06);
  press = compression. Color does not change on hover — restraint is the brand.
- **Borders:** functional delineation prefers **1px hairlines** (`rgba(20,20,19,0.18)`)
  over shadows. Pill buttons carry a **1.5px ink** outline.
- **Shadows:** atmospheric cushioning, never directional. Large spread (48px+), ≤10%
  opacity. Nav pill = `0 4px 24px / 4%`; hero & cards = `0 24px 48px / 8%`. No tight
  hard-edged drops anywhere.
- **Transparency / blur:** used only for the agent-detail modal scrim
  (`rgba(20,20,19,0.45)` + 4px blur). Footer link/divider use white at low opacity.
- **Cards:** Lifted-cream fill, **40px** radius, 1px hairline border, no shadow at rest;
  shadow + lift on hover. Agent avatars are circular warm gradients.
- **Layout:** content caps at **1280px** with 48px gutters. Whitespace is structure —
  sections breathe, portraits sit asymmetrically (never gridded), section padding ~128px.

See the **Design System tab** for live specimen cards of every foundation.

---

## ICONOGRAPHY

Botfolio uses a **minimal, line-based icon approach** drawn inline as small SVGs at a
consistent **1.6px stroke**, rounded caps/joins — matching the geometric sans. The icon
vocabulary is tiny by design:

- **Arrow** (`→`) — the workhorse, inside satellite CTAs and primary buttons.
- **Magnifier** — search, in the nav and marketplace.
- **Chevron** — dropdowns / selects.
- **Verified tick** — a clay-filled circle with a white check, the trust signal on
  agents.
- **Accent dot** — the eyebrow's leading dot; the single most identity-defining glyph.

There is **no icon font and no emoji.** Where richer iconography is needed, substitute
**Lucide** (https://lucide.dev) — its 1.5–2px stroke, rounded-cap style matches Botfolio
closely. Flag any Lucide use as a substitution. Brand assets (the orbit mark + wordmark)
live in `assets/` as SVG.

---

## INDEX — what's in this system

**Root**
- `styles.css` — global entry (import this one file). `@import` lines only.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `radius.css`,
  `shadows.css`, `fonts.css` (@font-face), `base.css` (element defaults + eyebrow).
- `assets/` — `botfolio-mark.svg`, `botfolio-logo.svg`, `botfolio-logo-cream.svg`,
  `fonts/` (Sofia Sans woff2).
- `readme.md` (this file), `SKILL.md`.

**Components** (`components/<group>/` — each has `.jsx`, `.d.ts`, `.prompt.md`, card)
- `core/` — **Button** (primary / secondary / consent pills), **Eyebrow**, **Badge**.
- `media/` — **PortraitCard** (circular portrait + satellite), **SatelliteCTA**.
- `navigation/` — **NavPill** (floating), **SiteFooter** (ink, 4-column).
- `forms/` — **TextField** (pill input), **Select** (pill dropdown).

Namespace for cards/consumers: `window.BotfolioDesignSystem_1ae4b4`.

**Guidelines** (`guidelines/`) — foundation specimen cards (Colors, Type, Spacing, Brand).

**UI kits** (`ui_kits/`)
- `marketing/` — the Botfolio marketing site: Home (hero → constellation → CTA) +
  interactive Marketplace + agent-detail modal.

---

## CAVEATS / SUBSTITUTIONS
- **Font:** the brand's MarkForMC is proprietary. This system ships **Sofia Sans**
  (variable, so the 450 body weight is preserved) as the bundled substitute. Swap the
  `@font-face` src in `tokens/fonts.css` for licensed binaries when available.
- **Imagery:** no real photography was provided; `PortraitCard` and agent avatars use
  warm gradient placeholders. Replace with square photos for production.
