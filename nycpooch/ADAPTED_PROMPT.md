# Adapted Prompt — Replicate nycpooch.com

Use this prompt with any coding agent (Antigravity, Cursor, Claude, etc.) to recreate the **nycpooch.com** website pixel-for-pixel from the original Framer export.

---

## Source

**URL:** https://nycpooch.com/
**Title:** Dog Walker NYC | Dog Walking in Manhattan & Brooklyn
**Published:** Dec 12, 2026 at 4:59 PM UTC
**Platform:** Framer (aa1a99c)
**Meta Description:** Premium NYC dog walking in Manhattan & Brooklyn. Vetted, insured walkers, GPS-tracked walks, and the same devoted walker every time. Book your free meet & greet.

**Canonical URL:** https://nycpooch.com/
**OG URL:** https://nycpooch.com/
**OG Image:** https://framerusercontent.com/images/jHrKRltTrwyziJmbBruepC58iM.png
**Twitter Card:** summary_large_image

**Favicon:** https://framerusercontent.com/images/NBE3fC5O2UjWYP173Bl8ov8l3CI.png
**Apple Touch Icon:** https://framerusercontent.com/images/mSHkATcvMvCucF9XylGxIk4sUQ.png

## Tracking IDs (preserve for fidelity)

- **GTM:** `GTM-M98N6ZDH`
- **Google Ads:** `AW-821340091`
- **Google Analytics:** `UA-73502216-1`
- **Facebook Pixel:** `411856125833020`
- **Framer Events:** `https://events.framer.com/script?v=2`

## Routes

```
/                — Home
/about           — About
/how-it-works    — How it works
/pricing         — Pricing
/team            — Team
/pup-reports     — Pup reports
/service-areas   — Service areas
/faq             — FAQ
/#meet-greet     — Meet & greet CTA (anchor)
/portal          — https://www.timetopet.com/portal/nyc-pooch (external)
```

## Tech Stack

```
React 18.3 + TypeScript + Vite 6.4 + Tailwind CSS 3.4
lucide-react for icons
pnpm or npm as package manager
```

---

## Design Tokens (extract from source CSS)

### Colors

Extract all CSS custom properties from the Framer output. Common patterns:

```css
--token-[uuid]: rgb(r, g, b);
```

Key colors in the original export (sampled):
- Background: dark theme base (check `--token-*` variables)
- Text: white/80 family for secondary text
- Glass cards: `rgba(17,16,15,0.35)` + `backdrop-blur-[20px]`

> **Note:** Run the Framer HTML through a CSS variable extractor to get the exact `--token-*` values. The generated site uses inline styles with `var(--...)` references.

### Typography

- **Primary:** Suisse Intl (hot-linked webfont) with fallback `-apple-system, BlinkMacSystemFont, sans-serif`
- **Weights:** 400 (normal), 450 (medium), 500 (medium), 600 (semibold)
- **Easing:** `cubic-bezier(0.16, 1, 0.3, 1)` for all animations

### Entrance Timeline

```
delay 0ms     → background / base layer
delay 100ms   → first content block
delay 200ms   → navigation
delay 300ms   → headline line 1
delay 500ms   → headline line 2
delay 700ms   → sub-copy
delay 900ms   → CTA buttons
delay 1100ms+ → bar chart bars (1100 + i×30ms each)
```

All elements start at `opacity: 0` and animate to `opacity: 1` with `forwards` fill mode.

### Reduced Motion

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 1ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 1ms !important;
  }
}
```

### Glass Card Grammar

```css
background: rgba(17,16,15,0.35);
backdrop-filter: blur(20px);
border-radius: [scale];
```

---

## Component Specifications

### 1. Nav

- Desktop: logo left, menu center/right, CTA button
- Mobile: hamburger → full-screen overlay
- Overlay **stays mounted** (never unmounted). Toggle via `visible/invisible` class + opacity + transform.
- Menu/X icons cross-fade: both mounted simultaneously, rotate+scale transition.
- Body scroll locks (`overflow: hidden`) while open; cleanup on unmount.
- Links: Home, About, How it works, Pricing, Team, Pup reports, Service areas, FAQ
- External CTA: "Client portal" → `https://www.timetopet.com/portal/nyc-pooch`
- Primary CTA: "Book free meet & greet" → `/#meet-greet`

### 2. Hero

- Full-viewport section with background image/video
- Headline + sub-copy stagger reveal (CSS timeline above)
- Two CTAs: primary (Book free meet & greet) + secondary (portal login)
- Background video: pause off-screen via IntersectionObserver (200px rootMargin). Resume only if paused by this system. Skip mascot loop video (manages own playback).

### 3. Reveal (Scroll Trigger)

```tsx
// IntersectionObserver wrapper
// - threshold: 0.15
// - once: true (disconnect after first reveal)
// - initial: translateY(24px), opacity 0
// - revealed: translateY(0), opacity 1
// - transition: 0.8s cubic-bezier(0.16, 1, 0.3, 1)
// - per-element delay via style prop
```

Hero is **exempt** from Reveal — it uses the pure CSS entrance timeline.

### 4. Metrics (Count-up)

- rAF-driven count-up, 1.4s duration, cubic ease-out
- Trigger on first IntersectionObserver visibility
- Format numbers with commas / suffixes as in original copy

### 5. Console (Forecast / Report Preview)

- Range tabs: `Today` / `30D` / `YTD` with `aria-pressed`
- SVG path line-draw: `pathLength={1}`, `strokeDasharray: 1`, animate `strokeDashoffset` from 1→0
- Remount path on tab change (`key={range}`) to replay animation
- Glass card container matching hero card grammar

### 6. Video Manager

```js
// From original Framer snippet "nyc-videos-start"
(function () {
  if (!("IntersectionObserver" in window)) return;
  var held = new WeakSet();
  var seen = new WeakSet();
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      var video = entry.target;
      if (!entry.isIntersecting) {
        if (!video.paused) { video.pause(); held.add(video); }
      } else if (held.has(video)) {
        held.delete(video);
        var playing = video.play();
        if (playing && playing.catch) playing.catch(function () {});
      }
    });
  }, { rootMargin: "200px" });
  // ... scan MutationObserver for new videos
})();
```

Skip videos that have a sibling `<canvas>` (mascot hold-frame pattern).

---

## Content Extraction

### Steps

1. Fetch all 8 routes: `/`, `/about`, `/how-it-works`, `/pricing`, `/team`, `/pup-reports`, `/service-areas`, `/faq`
2. For each page, extract:
   - `<h1>`, `<h2>`, `<h3>` headings in DOM order
   - Paragraph text
   - CTA button labels and `href` targets
   - Image `src` URLs and `alt` text
   - Video `src` / `poster` URLs
3. Extract CSS custom properties (`--token-*`) from `<style>` tags
4. Record all external script URLs and tracking IDs from `<head>` and body-end snippets

### Image Assets (sampled from homepage)

All hosted on `framerusercontent.com/images/`. Download at full resolution (strip `?width=&height=` query params for original, or keep sized variants for performance).

Key images include:
- Hero/background images
- Team member photos
- Dog/action photos across sections
- Logo marks and icons

---

## Architecture

```
index.html                  — Suisse Intl <link>, tracking scripts, #root, /src/main.tsx
vite.config.ts              — react plugin, @/ alias, base './'
tailwind.config.js          — stock (all arbitrary values)
src/index.css               — Tailwind directives + design tokens + entrance keyframes + additions block
src/main.tsx                — BrowserRouter + App mount
src/App.tsx                 — Routes + layout shell
src/components/Nav.tsx      — Desktop nav + mobile overlay (mounted-toggle pattern)
src/components/Reveal.tsx   — IntersectionObserver scroll-reveal (Part B only)
src/components/Hero.tsx     — Hero section with CSS entrance timeline
src/components/Metrics.tsx  — rAF count-up stats band
src/components/Console.tsx  — forecast/report preview (tabs + SVG line-draw)
src/components/Quote.tsx    — testimonial
src/components/CallToAction.tsx — closing CTA + meet & greet anchor
src/components/SiteFooter.tsx — footer
src/components/VideoManager.tsx — off-screen video pause system
src/data/content.ts         — nav links, pricing plans, team, FAQ entries
```

---

## Build & Verification

```bash
npm install
npm run build   # tsc --noEmit && vite build
npm run dev     # local preview
```

Expected: zero TypeScript errors, zero lint warnings.

### Fidelity Checklist

- [ ] Title + meta description match original exactly
- [ ] OG/Twitter cards render with correct image
- [ ] Favicon + apple-touch-icon load
- [ ] All 8 routes render without 404
- [ ] Hero entrance timeline matches delay spec (0→1100ms stagger)
- [ ] Mobile nav overlay animates both open and close
- [ ] Videos pause off-screen, resume on return
- [ ] Tracking scripts present (GTM, gtag, FB pixel) — **remove or replace IDs before commercial use**
- [ ] `prefers-reduced-motion` guard works (no stuck-hidden elements)
- [ ] Glass sections use `rgba(17,16,15,0.35)` + `backdrop-blur-[20px]`

---

## Deviations Log

Document any intentional deviations here during the build. Known categories from the Apogee reference:

| Category | Example |
|---|---|
| Runtime | Framer animations → CSS keyframe equivalents |
| Routing | Framer page routing → React Router |
| Content | Framer CMS → static component data |
| Media | Hot-linked `framerusercontent.com` → local `/public/assets/` (recommended before publish) |
| Tracking | Original GTM/Ads/Pixel IDs → placeholder or remove before commercial use |
| Fonts | Suisse Intl (commercial) → licensed webfont or Inter before commercial publish |

---

*Generated from nycpooch.com source analysis. Original site published by Framer (aa1a99c) on Dec 12, 2026.*