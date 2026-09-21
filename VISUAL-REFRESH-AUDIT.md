# Joyce Cleaning — Visual & Motion Refresh: §1 Audit Report
**No code written. Stopping for confirmation per §1.**

---

## 1. Project tree

```
app/                              components/              lib/
  layout.tsx                        Breadcrumbs.tsx          areas.ts      (479 lines, 11 areas)
  page.tsx                          CTASection.tsx           blog.ts       (206 lines, 18 posts)
  globals.css        (35 lines)     FAQ.tsx        ["use client"]  business.ts   (40 lines)
  not-found.tsx                     Footer.tsx               jsonld.ts     (101 lines)
  robots.ts                         GHLForm.tsx              og.tsx        (62 lines)
  sitemap.ts                        Header.tsx     ["use client"]  reviews.ts    (61 lines)
  favicon.ico                       JsonLd.tsx               services.ts   (508 lines, 6 services)
  opengraph-image.tsx               ReviewCard.tsx           types.ts      (59 lines)
  about/          page + og         RichText.tsx
  areas/[city]/   page + og         ServiceAreasGrid.tsx   public/
  blog/           page + og         ServicesGrid.tsx         llms.txt
  blog/[slug]/    page + og         TrustBar.tsx             pexels-artbovich-6957083.webp
  contact/        page + og                                  .DS_Store
  reviews/        page + og
  services/[slug]/page + og
  specials/       page + og
```

**There is no `content/` directory and no MDX anywhere.** All content is TypeScript data arrays in `lib/`.

---

## 2. Design tokens — current state

**Tailwind v4.** There is **no `tailwind.config.*` file at all.** Tokens live in `app/globals.css` (35 lines total) via `@theme inline`. `postcss.config.mjs` loads only `@tailwindcss/postcss`.

Everything currently defined:

| Category | Defined |
|---|---|
| Colors | `charcoal #21262c`, `charcoal-deep #181f25`, `sage #c3cbb3`, `offwhite #ecebe8`, `slate #67737e`, `white #ffffff` |
| Fonts | `--font-heading: var(--font-dm-sans)`, `--font-body: var(--font-inter)` — loaded via `next/font/google` in `layout.tsx` |
| Type scale | **none** — Tailwind defaults only |
| Spacing | **none** — Tailwind defaults only |
| Radius | **none** — Tailwind defaults only |
| Shadows | **none** — Tailwind defaults only |

Two notes for step 2:
- The six colors are declared **twice** — once in `:root` and again in `@theme inline`. `offwhite` and `white` are missing from the `@theme` block, so `bg-offwhite` currently resolves through the `:root` declaration rather than a Tailwind token. Worth consolidating into one `@theme` block.
- §2.2 says "define this scale once in the Tailwind config." There is no config file. The v4-correct location is `@theme` in `globals.css`. Proceeding there unless you'd rather I create a config file.

### Radius audit

The prompt predicted stray `3px`/`12px` values. Actual usage across all of `app/` and `components/`:

| Class | Count | Resolves to | Verdict against the approved scale (8 / 16 / 24 / 9999) |
|---|---|---|---|
| `rounded-2xl` | 17 | 16px | keep |
| `rounded-full` | 14 | 9999px | keep |
| `rounded-xl` | 4 | **12px** | **off-scale — normalize** |
| `rounded-lg` | 3 | 8px | keep |

Only **4 instances** to normalize, not a sprawl. There are no arbitrary radius values. The only arbitrary values in the entire codebase are `min-h-[646px]` (GHL form iframe) and `min-h-[60vh]` (404 page).

Hardcoded hex outside `globals.css`: two instances, both `#21262C` as an SVG `stroke` (`Header.tsx:115`, `FAQ.tsx:49`). Will become `currentColor`.

---

## 3. Route → template map

**43 built routes; 41 public pages** (the two extras are `/robots.txt` and `/sitemap.xml`; there are also 41 `opengraph-image` routes that generate OG PNGs, not pages).

| Template | Count | Routes | Source file |
|---|---|---|---|
| Home | 1 | `/` | `app/page.tsx` |
| Service | 6 | `/services/[slug]` | one file, 6 SSG params |
| Service Area | 11 | `/areas/[city]` | one file, 11 SSG params |
| Blog Post | 18 | `/blog/[slug]` | one file, 18 SSG params |
| Blog Index | 1 | `/blog` | `app/blog/page.tsx` |
| Standalone | 4 | `/about`, `/reviews`, `/specials`, `/contact` | four files |

**Pages that do not fit a template — flagged per §1.3:**

1. **`/_not-found`** (`app/not-found.tsx`) — a real rendered page (125 words) that the six-template model doesn't cover. It has its own centered layout, no header context, no CTA band. I propose treating it as a seventh micro-template: `<PageHeader>`-less, but with the global chrome and a `<CTABand>`. **Confirm.**
2. **41 `opengraph-image.tsx` routes** — not pages, but they render brand visuals via `lib/og.tsx` (charcoal bg, sage wordmark, white title). They're the social-share face of the refresh and will look stale beside a refreshed site. §7 doesn't mention them. **Out of scope unless you say otherwise.**

---

## 4. Shared vs. duplicated components

Everything is already shared — there is **no per-page duplication to untangle**. This is the best news in the audit; the six-template model already holds structurally.

| Component | Client? | Used by |
|---|---|---|
| `Header` | **yes** | `layout.tsx` |
| `Footer` | no | `layout.tsx` |
| `JsonLd` | no | layout, home, service, area, blog post |
| `Breadcrumbs` | no | **8 page files** — every page except home |
| `CTASection` | no | home, service, area, about, reviews |
| `GHLForm` | no | home, service, area, blog post, contact |
| `ServicesGrid` | no | home, service, area (**the §2.7 duplicate block**) |
| `ServiceAreasGrid` | no | home only |
| `ReviewCard` | no | home, area, reviews |
| `FAQ` | **yes** | service, area |
| `RichText` | no | service only |
| `TrustBar` | no | home only |

Only two client components exist today: `Header` (nav state) and `FAQ` (accordion).

**Mapping to §2.5:** `Breadcrumbs` already exists and is listed as "new" in the prompt — it exists, works, and emits `BreadcrumbList` JSON-LD. I'll restyle it and leave its schema untouched (§7). `CTASection` → becomes `CTABand`. `ServicesGrid`/`ServiceAreasGrid`/`ReviewCard`/`TrustBar` get rebuilt on top of `Card`/`Pill`/`StatCounter`.

---

## 5. Stack facts

| | |
|---|---|
| Next.js | **16.2.10** (App Router, Turbopack) |
| React | 19.2.4 |
| Tailwind | v4 (`@tailwindcss/postcss`) |
| `motion` / `framer-motion` | **not installed** — absent from `package.json` and `node_modules`. Will add `motion`. |
| `public/` | `llms.txt`, one hero photo, `.DS_Store`. **No `images/` directory.** |
| Blog content | `lib/blog.ts`, a plain data array. **The `BlogPost` type has no body field.** Not MDX, not a CMS. |
| Site chrome | `app/layout.tsx` + `components/Header.tsx` + `components/Footer.tsx` — confirmed |
| Third-party JS | GHL form embed (`form_embed.js`, lazyOnload) + **LeadConnector chat widget** (`loader.js`, afterInteractive) |

### Baseline measurements (captured before any changes, for the §9 delta)

```
Build:                  87 static pages, clean, 0 errors
Client JS, all chunks:  215,753 bytes gzipped
Largest chunk:           70,725 bytes gzipped
CSS:                      6,324 bytes gzipped
```

---

## 6. Blocking conflicts — I need decisions on these before step 2

### 6.1 `--color-sage-deep: #8a9678` fails the requirement §2.1 sets for it

§2.1 specifies the value *and* says it "MUST pass 4.5:1 on `#fff` and `#ecebe8` — verify programmatically and darken if it fails." Verified:

| Foreground | Background | Ratio | AA body (4.5) | AA large (3.0) |
|---|---|---|---|---|
| `#8a9678` | `#ffffff` white | **3.13** | FAIL | pass |
| `#8a9678` | `#ecebe8` offwhite | **2.62** | FAIL | **FAIL** |
| `#8a9678` | `#eef1e9` sage-tint | **2.74** | FAIL | **FAIL** |

It fails everywhere, and on the two tinted backgrounds it fails even the 3:1 large-text floor. This matters because §2.2 puts the `<Eyebrow>` — **12px** text — in this color, above every section heading on every template, including sections on `offwhite` and `sage-tint`.

Darkening along the same hue, first value that clears 4.5:1 on all three:

| Candidate | white | offwhite | sage-tint | |
|---|---|---|---|---|
| `#636c56` | 5.51 | 4.62 | 4.83 | minimum passing — thin margin on offwhite |
| **`#5f6a4e`** | **5.74** | **4.82** | **5.03** | **recommended** — real headroom, still reads sage |
| `#5d6a4a` | 5.79 | 4.86 | 5.07 | slightly more olive |

**Recommendation: `--color-sage-deep: #5f6a4e`.** It's noticeably deeper than the spec value — closer to olive than to sage. If that's too far from the brand for text use, the alternative is to keep `#8a9678` strictly for non-text use (icons and borders on white only, where it clears 3:1) and render eyebrows in `charcoal` at 70% opacity instead. **Your call — I won't guess.**

### 6.2 The existing `--color-slate` already fails AA, and three sections of the prompt collide over it

| Foreground | Background | Ratio | AA body |
|---|---|---|---|
| `#67737e` | `#ffffff` | 4.85 | pass |
| `#67737e` | `#ecebe8` offwhite | **4.07** | **FAIL** |
| `#67737e` | `#eef1e9` sage-tint | **4.25** | **FAIL** |

Three instructions can't all hold at once:
- **§2.1** — the six existing colors "are the brand. Do not replace them."
- **§2.2** — body copy is slate.
- **§4.0 + §6** — every page runs `white → offwhite → white → sage-tint → charcoal`, and AA is blocking on every template.

This is pre-existing, not something the refresh introduces — slate body copy already sits on `offwhite` today on the home page and `/about`. Options:

- **(a) Darken the token** to `#5c6771` (5.78 / 4.85 / 5.06 — passes everywhere). Visually near-identical; technically a brand-color change, which §2.1 forbids.
- **(b) Keep `#67737e`, restrict it to white backgrounds,** and use `charcoal` at ~78% on `offwhite`/`sage-tint` sections. No token change, but two body colors to keep straight.
- **(c) Accept the failure** and drop the Accessibility ≥ 95 / WCAG AA requirement on tinted sections.

**Recommendation: (a).** One token, one change, everything downstream passes. **Need your decision.**

### 6.3 `priority` does not exist in Next.js 16

§3 specifies "`priority` on above-fold images only." Per `node_modules/next/dist/docs/01-app/03-api-reference/02-components/image.md:291`:

> Starting with Next.js 16, the `priority` property has been deprecated in favor of the `preload` property.

The codebase already uses `preload` correctly on the hero. I'll use `preload` throughout and follow the doc's further guidance (`loading="eager"` / `fetchPriority="high"` for most cases). **Flagging, not asking** — there's no ambiguity.

Related, for `<ImageSlot>`: Next 16 generates `blurDataURL` automatically **only for static imports**. The hero currently uses a string path, so it has no blur placeholder. To meet §3's blur requirement I'll build `<ImageSlot>` around static imports where the file exists.

### 6.4 The hero photo is 7342 × 4900 and 2.0 MB

§3 says keep it "exactly as it is — same image, same crop, same position." It's the LCP element on the home page, and §6 requires LCP < 2.0s. I read "keep exactly as is" as *visually* — same photograph, same crop — and intend to generate a downscaled, optimized source (~2560px wide) to replace the 36-megapixel original. **Confirm that's the right reading.**

### 6.5 The mobile sticky CTA bar will collide with the LeadConnector chat widget

§4.0 item 6 mandates a sticky bottom CTA bar below 768px. `layout.tsx` loads the LeadConnector chat widget (`data-widget-id="69c1bc027f7ca8c420e52e4d"`), which renders a floating launcher pinned bottom-right on mobile — directly on top of that bar. §7 puts the CRM integration out of scope.

Options: offset the chat launcher upward with CSS, reposition the CTA bar's right edge, or hide the launcher below 768px. All three touch a third-party widget's presentation. **Which do you want?**

### 6.6 Execution order — the copy addendum and this prompt specify different ones

The copy addendum explicitly "replaces §7's do-not-change-copy restriction," amends §4.4, and its §5 "replaces Main Prompt §8, Steps 5–9." So the two documents interleave rather than stack. Concretely, §4.4's "do not invent or rewrite copy" is now superseded, and the service-template restructure depends on copy blocks that don't exist yet.

My proposed merged order, for your approval:

1. This audit ✓ → **you confirm**
2. Tokens (§8.2)
3. Primitives + `/dev/kitchen-sink` (§8.3) → **you confirm**
4. Global chrome (§8.4)
5. `COPY-INPUTS-NEEDED.md` (addendum §5.2) → **you return Joyce's answers**
6. Home template (§8.5) — no copy dependency, runs while you're collecting answers
7. Service template + copy together (§8.6 + addendum §5.3–5.4)
8. Area, Blog, Standalone (§8.7–8.9 + addendum §5.5–5.6)
9. Motion pass (§8.10)
10. `IMAGE-BRIEF.md` (§8.11)
11. Blog consolidation (addendum §5.7)
12. Verification (§8.12 + addendum §5.8)

Building the service template before the copy blocks exist would mean building it twice. **Confirm or reorder.**

---

## 7. Non-blocking findings worth acting on

### 7.1 FAQ answers are missing from the server-rendered HTML

`components/FAQ.tsx` renders answers with `{open && ...}`, and `openIndex` defaults to `0`. Verified against the built output for `/services/house-cleaning`: answer #1 is present; answer #5 is absent from the HTML entirely except inside the JSON-LD blob.

That's roughly **180 words per service page and 9 of 10 answers** not in the initial HTML, across 17 pages.

§5.2 item 11 has me rebuilding the accordion anyway. I'll render every answer into the DOM and collapse with the `hidden` attribute + CSS height animation, which keeps the text crawlable and fixes an a11y gap at the same time. No copy, no schema changes. **In scope via §5.2.11 — flagging so it's a deliberate choice.**

### 7.2 Blog post word counts, as found (§9 asks for this)

§4.6 estimated 37–70 words. Measured from the built HTML — **full page including header, footer, breadcrumbs, and the auto-generated related-links sections**:

| Post | Words | Post | Words |
|---|---|---|---|
| `eco-friendly-cleaning-products-guide` | 145 | `how-often-deep-clean-home` | 157 |
| `recurring-cleaning-marysville` | 151 | `reliable-house-cleaners-everett` | 157 |
| `commercial-cleaning-marysville-arlington` | 152 | `airbnb-turnover-cleaning-tips` | 159 |
| `move-out-cleaning-everett` | 153 | `snohomish-county-winter-cleaning` | 159 |
| `airbnb-cleaning-snohomish-county` | 155 | `choosing-commercial-cleaning-service` | 160 |
| `cleaning-lynnwood-bothell` | 155 | `weekly-vs-biweekly-cleaning` | 161 |
| `house-cleaning-vs-deep-cleaning` | 156 | `house-cleaning-lake-stevens` | 162 |
| `move-out-cleaning-checklist-washington` | 156 | `house-cleaning-marysville-guide` | 165 |
| | | `deep-cleaning-monroe-lake-stevens` | 169 |
| | | `pnw-mildew-moisture-tips` | 171 |

**Article body word count: 0 on all 18.** Every post renders this literal string in place of content:

> *"Draft body pending — final article copy for '{title}' will be supplied separately and placed here."*

So §4.6's read is correct and if anything understated. The honest-empty-state approach is right. Separately — and outside this prompt's scope, but you should know: all 18 are in `sitemap.ts` and none is `noindex`, so 18 URLs are currently indexable with a placeholder sentence as their body.

### 7.3 `/dev/kitchen-sink` adds a route, which §7 puts out of scope

§8.3 requires it; §7 says don't change routes. `sitemap.ts` is a hardcoded list so it won't be submitted, but it will be crawlable. I'll add `robots: { index: false, follow: false }` to its metadata. Flagging the contradiction; proceeding unless you object.

---

## 8. What I need from you to start step 2

| # | Decision | My recommendation |
|---|---|---|
| 1 | `sage-deep` value (§6.1) | `#5f6a4e` |
| 2 | `slate` on tinted backgrounds (§6.2) | darken token to `#5c6771` |
| 3 | Hero photo — may I re-encode at lower resolution? (§6.4) | yes, same crop |
| 4 | Chat widget vs. sticky CTA bar (§6.5) | offset the launcher above the bar |
| 5 | Merged execution order (§6.6) | as listed |
| 6 | `/_not-found` as a 7th micro-template (§3) | yes |
| 7 | OG images in or out of scope (§3) | out, for now |

Items 3–7 I'll take silence as assent on. **Items 1 and 2 I won't guess at** — they change every text color on the site.
