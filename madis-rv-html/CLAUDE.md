# MADIS RV — Build Guide for Claude

Static **HTML + Tailwind CSS v4** marketing site, built page-by-page from a Figma
file. Phase 2 will migrate to **Next.js**, so write every page component-first.

> **Read this whole file before building a new page.** Match the Figma exactly —
> the client is design-conscious. Reuse existing patterns; do not reinvent them.

---

## 1. Tech stack & commands

- **Tailwind CSS v4 via CLI (NOT the CDN).** Config is CSS-first in `assets/css/input.css`
  (`@theme`); there is no `tailwind.config.js`.
- **Font:** Manrope (Google Fonts `@import` in `input.css`), set as `--font-sans` → `font-sans` is the default everywhere.
- **Sliders:** Owl Carousel + jQuery, both **local** in `assets/js/`. Init in `assets/js/main.js`.
- **No custom CSS.** Style only with Tailwind utilities (use arbitrary values like
  `text-[40px]`, `leading-[48px]`, `tracking-[-0.05em]`, `w-[200px]`). All responsive
  behaviour via Tailwind breakpoints (`sm: md: lg: xl:`) — never custom media queries.
  The only things allowed in `input.css` are the `@import`s and the `@theme` tokens.

```bash
npm run dev      # Tailwind watch (input.css -> output.css)
npm run build    # minified production CSS  (RUN AFTER EDITING HTML so new classes compile)
npm run serve    # optional static server on :3000
```

Pages work by **double-click (file://)** — header/footer are inlined into each page,
NOT fetched. So always run `npm run build` after adding classes, then open the `.html`.

---

## 2. Project layout

```
home.html  service.html  storage.html  crew.html  bio.html  brand.html
assets/
  css/   input.css (@theme tokens) · output.css (compiled) · owl.*.css
  js/    jquery.min.js · owl.carousel.min.js · main.js
  images/<page>/   one folder per page (home, service, storage, crew, team-bio, brand-page, …)
  fonts/ videos/
scripts/ serve.mjs (zero-dep server) · shot.mjs (Playwright screenshot for verification)
```

Header and footer markup is **copied identically** into every page (between
`<!-- Component: Header -->` / `<!-- Component: Footer -->` markers). When building a
new page, **copy an existing page** (e.g. `cp service.html newpage.html`) to inherit
the exact header/footer/scaffold, then replace the `<main>` content.

---

## 3. Design tokens (already in `input.css` @theme)

| Token (utility)        | Hex       | Use                                  |
|------------------------|-----------|--------------------------------------|
| `green`                | `#2d4739` | primary brand / buttons / headings   |
| `blackish`             | `#22201f` | body text, dark bars, overlays       |
| `warm-white`           | `#f5f5f1` | section/card backgrounds             |
| `beige`                | `#d8d8cd` | footer headers, soft cards           |
| `slate-blue`           | `#546e7a` | eyebrows, links, muted text          |
| `orange`               | `#e67e22` | sale badges / discounted price       |
| `gray-e6`              | `#e6e6e6` | borders/dividers                     |
| `gray-d9`              | `#d9d9d9` | form-field borders, gray placeholders|

Page base background is **white**; cards/sections use `warm-white`.

### Type scale (all Manrope; apply per-element with arbitrary utilities)

| Figma style   | size/line-height | weight            | tracking         |
|---------------|------------------|-------------------|------------------|
| H1            | `120/128`        | `font-extrabold`  | `tracking-[-0.05em]` |
| h2            | `64/68`          | extrabold         | `-0.05em`        |
| h3            | `40/48`          | extrabold         | `-0.02em`        |
| Listing Title | `30/32`          | `font-bold`       | `-0.02em`        |
| h5            | `24/32`          | `font-medium`     | `0`              |
| h4 (eyebrow)  | `22/22`          | extrabold UPPER   | `tracking-[0.1em]` |
| h6            | `16/22`          | extrabold         | `0`              |
| Paragraph     | `16/24`          | `font-normal`     | `0`              |
| h7 (label)    | `14/24`          | extrabold UPPER   | `tracking-[0.1em]` |
| Button Text   | `18/22`          | extrabold         | `-0.05em`        |

**Figma letterSpacing values are PERCENTAGES → convert to `em`** (e.g. Figma `-5` =
`tracking-[-0.05em]`, Figma `10` = `tracking-[0.1em]`). Big headings scale down on mobile,
e.g. `text-[40px] sm:text-[64px] sm:leading-[68px]`.

---

## 4. Reusable component patterns (copy these verbatim)

Mark every section with `<!-- Component: Name -->` … `<!-- /Name -->` for the Next.js migration.

**Primary button (green):**
```html
<a href="#" class="inline-flex h-16 w-[200px] items-center justify-center rounded-lg bg-green text-[18px] font-extrabold tracking-[-0.05em] text-white transition-colors hover:bg-green/90">Label</a>
```
Variants: slate-blue (`bg-slate-blue`), glass over imagery
(`border-[0.5px] border-white bg-white/[0.08] backdrop-blur-[5px] text-white`),
dark (`bg-blackish`, square corners — used for the bio SUBMIT button).

**Arrow link** (slate-blue on light, white over dark imagery):
```html
<a href="#" class="inline-flex items-center gap-2 text-[18px] font-extrabold tracking-[-0.05em] text-slate-blue transition-colors hover:text-green">
  Label
  <svg class="h-4 w-4" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 8h12M9 3l5 5-5 5" /></svg>
</a>
```

**Eyebrow** (section label): `text-[18px] font-extrabold uppercase leading-[22px] tracking-[0.1em] text-slate-blue sm:text-[22px]` (white over dark heroes).

**Image card with bottom gradient** (services/new-used): image + overlay
`bg-gradient-to-b from-transparent to-[#22201f] opacity-80 mix-blend-multiply` + white text.

**Listing card** (home New In-Stock, bio My Listings, brand Available Inventory):
white card, `aspect-[480/380]` image, NEW/USED tag (`text-slate-blue uppercase`),
Listing Title (`text-[30px] font-bold`), price (green; discounted = orange in
`bg-orange/10` box + original `line-through`; optional `$15k OFF!` orange badge bottom-left
of image), specs row (`Sleeps 4` / `22 ft` with `assets/images/home/icon-sleeps.svg` &
`icon-length.svg`), full-width green **View Details** button.

**Request form** (service/storage): warm-white card, white fields
`h-16 rounded border border-gray-d9`, centered green Send Request. Contact rows = beige
`rounded-lg` icon box (green inline-SVG) + bold label + value.

**Header / Footer:** copy identically from any existing page. Footer cross-links already
wired: `service.html`, `storage.html`, `crew.html`. Set the active nav link to `text-green`.

---

## 5. Carousels (Owl)

Wrap slides in `<div class="owl-carousel <name>">`. Add an init block in `main.js`.
For custom Tailwind nav arrows, set `nav:false` and use buttons:
`data-carousel-prev="<name>"` / `data-carousel-next="<name>"` (already wired generically).
Existing carousels: `.rv-type-carousel`, `.brand-carousel`, `.specials-carousel`,
`.brand-gallery`, `.series-carousel`.

---

## 6. Layout & gutters

Container: `mx-auto w-full max-w-[1920px] px-6 lg:px-[N]`. **Side gutters vary per
section — match Figma's x-coordinate** (`120` standard, `200` for inventory grids,
`260`/`max-w-[1400px]` for narrow content, `40`/`px-10` for break-out bento, full-bleed
for hero/gallery). Heading vs cards in the same section can have different gutters.

**Responsive caution:** never let a fixed-width column (e.g. a `350px` form) + large
fixed padding/gap exceed its track at mid widths — it causes horizontal scroll between
breakpoints. Use `minmax(0,Npx)` columns and defer side-by-side splits to `lg`/`xl`.

---

## 7. Assets

- One folder per page: `assets/images/<page>/`. Use the filenames as given (they map to
  Figma layer names; spaces are fine — the browser encodes them).
- Missing images can be downloaded from the Figma `get_design_context` asset URLs with
  `curl` into the page's folder.
- **Vector icons from Figma download as SVG** — save them with a `.svg` extension (NOT
  `.png`) or the server serves them as `image/png` and they break. Prefer inline `<svg>`
  with `currentColor` for anything that needs recoloring (white on green, green on light).
- Gray boxes in Figma are **placeholders** — reproduce with a colored div
  (`bg-gray-d9` `#d9d9d9`, or `bg-[#c4c4c4]`), not an image.

---

## 8. Workflow for a new page (Figma file key: `CSmpoJV7fLIuwAe7L5rBQj`)

1. `get_metadata` on the node → understand structure & section Y-order.
2. `get_screenshot` of the whole frame → see the visual; download with curl to inspect.
3. `cp <existing>.html <new>.html` to inherit header/footer/scaffold; set `<title>` & active nav.
4. For each section: `get_design_context` on its node (gives exact colors, fonts, asset
   URLs, a screenshot) → build it, reusing the patterns above. Section nodes are often
   loose (not grouped) — pull the key text/rectangle nodes for fills & styles.
5. `npm run build`, then verify with Playwright:
   `PAGE=<new>.html node scripts/shot.mjs out.png [clipTop] [clipHeight] [width]`
   and compare against the Figma screenshot. Fix spacing/color/type mismatches.
6. Check for horizontal overflow at 390 / 768 / 1024 / 1280 / 1920 px.
7. Wire any new cross-page links in the footers of all pages.

Persisted project memory also lives in
`~/.claude/projects/C--Users-hp-Desktop-madis-rv-html/memory/` (MEMORY.md index).
