# Joyce Cleaning — Content Inventory
**Step 1 of the Copy Expansion Addendum. 41 pages audited. No copy changed yet.**

---

## How to read the word counts

Counts below are **body copy only** — the unique prose that lives on that URL. They exclude the
header nav, footer, breadcrumbs, CTA block, estimate form, and the repeated `ServicesGrid`.

This is why my numbers are lower than the addendum's §0 table (e.g. house-cleaning: **716**, not
994). The 994 figure counted page chrome. On a service page the chrome adds roughly:

| Chrome element | Words |
|---|---|
| `ServicesGrid` — the §2.7 duplicate block | 134–142 |
| `CTASection` heading + body + buttons | ~30 |
| Breadcrumbs + section headings | ~15 |
| Footer tagline + 23 link labels | ~37 |

716 + 142 + 30 + 15 + ~90 ≈ 994. The addendum's table and this one describe the same pages.
Everything downstream in this document uses the body-only number, because that's the number the
copy work moves.

The **6 H2 sections** in the addendum's table also resolves: 3 real content sections + "Choose the
Right Service" + "Frequently Asked Questions" + "Our Services". Only three are substantive.

---

## 1. Architecture

The site is fully data-driven. There are **five templates** and three data files:

| Template | Data source | URLs |
|---|---|---|
| `app/services/[slug]/page.tsx` | `lib/services.ts` (508 lines) | 6 |
| `app/areas/[city]/page.tsx` | `lib/areas.ts` (479 lines) | 11 |
| `app/blog/[slug]/page.tsx` | `lib/blog.ts` (206 lines) | 18 |
| `app/page.tsx` + 5 standalone files | inline JSX | 6 |

**Consequence for this project: almost no copy work touches JSX.** Service and area copy is edited
in `lib/services.ts` and `lib/areas.ts`. The new blocks in §2.1–2.5 of the addendum need new fields
on the `Service` type in `lib/types.ts` plus rendering in the service template — that's the only
real component work on the service side.

`lib/types.ts` currently offers exactly one content shape: `Section = { heading?, paragraphs?, list? }`.
It cannot express a table, a numbered process, or a priced card. The new blocks will need typed
fields rather than being stuffed into `sections[]`.

---

## 2. Service pages (6)

| Page | Body words | Content H2s | FAQs | Unique value it carries |
|---|---|---|---|---|
| `/services/house-cleaning` | **716** | 3 | 10 | Room-by-room scope list; color-coded microfiber protocol; top-down method; HEPA + low-VOC; names the four local conditions (hard water, tracked mud, pet hair, forced-air dust) |
| `/services/deep-cleaning` | **751** | 3 | 10 | Clean-delta list vs. standard; degreaser/descaler/grout-brush specificity; correct cleaning-vs-disinfecting distinction with CDC cite; PNW winter mildew |
| `/services/move-in-out-cleaning` | **673** | 3 | 10 | **The strongest page on the site.** RCW 59.18.280 + HB 1074 30-day deposit rule, correctly stated, with the wear-vs-negligence distinction and an explicit not-a-law-firm disclaimer. Landlord-checklist offer. Carpet-shampoo honesty. |
| `/services/recurring-cleaning` | **583** | 3 | 10 | Frequency decision framework (weekly/biweekly/monthly with reasons); "no contract"; priority scheduling; names the competitor failure mode (ghosting, rotating crews) |
| `/services/commercial-cleaning` | **582** | 4 | 9 | Vertical list (clinics, salons, retail, property mgmt) with the point that scope differs per vertical; COI on request; after-hours; janitorial-vs-one-time |
| `/services/airbnb-turnover-cleaning` | **615** | 3 | 9 | "Cleaning is the product" framing; the spare-linen-set operational tip; damage/left-behind photo reporting; honest "we'll tell you if your gap doesn't work" |

**Voice:** consistent and good. Short declarative sentences, second person, dry. Opens cold
("A clean house shouldn't cost you a Saturday"). Concedes limits instead of overclaiming. No hype,
no exclamation points. This is the register to match — the addendum is right that padding it is the
main risk.

**Gaps, ranked by how much they cost a visitor:**

1. **Price signal: absent on all six.** No model, no range, no minimum, no statement of what moves
   the number. Four of six FAQs deflect the cost question to "request an estimate."
2. **Duration: absent.** "It depends on home size and condition" appears three times across the six
   pages and resolves to nothing.
3. **Exclusions: scattered.** House-cleaning has a partial list buried in FAQ #7; the rest have
   nothing systematic.
4. **Process: absent.** Nothing tells a visitor what happens between form submit and clean day.
5. **Preparation: absent on all six.**
6. **Guarantee mechanics: claimed, never specified.** "We'll come back and re-clean" appears on four
   pages with no window to report and no re-clean turnaround.

**FAQ counts already meet the 8–10 target** (9–10 per page). The addendum's §2.6 asks for expansion
to 8–10 — that's already satisfied numerically. The work there is **replacing the four FAQs per page
that answer nothing** (cost, duration, "how do I start") with ones that carry a real fact, not adding
volume. FAQ JSON-LD is already emitted correctly by `components/FAQ.tsx`, strips markdown links from
the schema text, and matches visible text — so §2.6's schema requirement is met by construction and
will stay met as long as edits go through `faqs[]`.

---

## 3. Area pages (11)

| Page | Body words | Local content that is genuinely city-specific |
|---|---|---|
| `/areas/marysville` | 286 | Downtown, Smokey Point, Lakewood, Sunnyside, Kellogg Marsh, Quil Ceda/Tulalip; I-5 corridor new builds; home base |
| `/areas/everett` | 301 | North Everett early-1900s stock vs. downtown/waterfront rentals; Boeing + Naval Station workforce; Bayside, Port Gardner, Silver Lake, Harborview, Lowell |
| `/areas/snohomish` | 253 | Historic downtown/antique district; Pilchuck, Riverview, toward Machias; river moisture |
| `/areas/monroe` | 250 | Sky Valley, Skykomish River; Fryelands, Chain Lake; foothill mud |
| `/areas/lake-stevens` | 241 | Frontier Village, Soper Hill, lakefront; newer construction; lake-day indoor-outdoor traffic |
| `/areas/arlington` | 238 | Old Town/Olympic Ave, Smokey Point, Gleneagle, Kent Prairie; Stillaguamish valley |
| `/areas/stanwood` | 229 | Scandinavian-rooted, Camano Island gateway, East Stanwood, Church Creek, Silvana; farmhouse stock; STR demand |
| `/areas/granite-falls` | 236 | Mountain Loop Highway gateway; woodstove ash; eastern edge of service area |
| `/areas/mukilteo` | 231 | Harbour Pointe, Old Town, Picnic Point; ferry/waterfront; saltwater air on glass |
| `/areas/lynnwood` | 239 | Alderwood, City Center light rail, Meadowdale; highest apartment/condo density in county |
| `/areas/bothell` | 254 | County line; Canyon Park/North Creek corridor, UW Bothell/Cascadia, Thrashers Corner |

**This is better than the addendum assumed.** Every one of the 11 already carries 80–130 words of
non-transferable local content in `localLead` + `localAngle` — real neighborhoods, real housing
stock, a real reason each city's cleaning need differs. The shingle check found **no** cross-city
duplication in that prose. These are not doorway pages today.

What's templated and thin:
- `coverage` — one line, and three cities share the near-identical "…from our base; most requests
  booked within 24 hours."
- `faqs` — 4 per page, mechanically derived from `localLead` ("Do you serve X and Y?" → "Yes — X, Y,
  and surrounding areas"). Low value.
- `serviceFraming` — 6 entries per page, and **8 of 11 pages repeat the same framing string twice in
  a visible list** (see §6.2 below). This is a live bug, not a copy-quality issue.

**Priority for §3.1 work: the 11 pages don't need 150–250 new words each. They need the FAQ block
and the coverage line replaced with something local, and the serviceFraming bug fixed.** Expanding
`localLead`/`localAngle` further is optional and depends entirely on whether the owner supplies real
neighborhood and drive-time detail.

---

## 4. Blog (18)

**All 18 are worse than "empty shells."** They are not 37–70 words of thin copy — the body is a
literal placeholder rendered on the live page:

> *Draft body pending — final article copy for "{title}" will be supplied separately and placed here.*

`lib/blog.ts` carries title, meta, keyword, category, and related-link slugs. There is no body field
on the `BlogPost` type at all. Every one of the 18 is in `app/sitemap.ts` and none is `noindex`.

**18 indexable URLs currently serve a placeholder sentence to Google.** On a domain this small that
is the single largest SEO liability on the site, larger than anything in the copy brief.

Cannibalization groups, confirmed by keyword:

| Group | Slugs | Intent |
|---|---|---|
| Marysville house cleaning | `house-cleaning-marysville-guide`, `recurring-cleaning-marysville` | Both = "house cleaning marysville" |
| Generic local "find a cleaner" | `reliable-house-cleaners-everett`, `house-cleaning-lake-stevens`, `cleaning-lynnwood-bothell` | Identical intent, three cities; all three compete with the area pages that already rank for it |
| Move-out | `move-out-cleaning-checklist-washington`, `move-out-cleaning-everett` | Checklist post is the keeper |
| Deep clean frequency | `how-often-deep-clean-home`, `deep-cleaning-monroe-lake-stevens` | Overlapping |
| PNW moisture | `pnw-mildew-moisture-tips`, `snohomish-county-winter-cleaning` | Near-identical |
| Airbnb | `airbnb-turnover-cleaning-tips`, `airbnb-cleaning-snohomish-county` | Near-identical |

The five "Service × Location" posts compete directly with the area pages and the service pages for
the same queries. My read: **all five should be dropped, not rewritten** — the service and area pages
already own those intents and are far better than a blog post would be.

Non-cannibalizing and worth writing: `move-out-cleaning-checklist-washington`,
`pnw-mildew-moisture-tips`, `house-cleaning-vs-deep-cleaning`, `weekly-vs-biweekly-cleaning`,
`choosing-commercial-cleaning-service`, `eco-friendly-cleaning-products-guide`.

That's 6 keepers, not 8–10. I'll bring a consolidation plan with 301 targets at step 7 as the
addendum requires.

---

## 5. Standalone pages (6)

| Page | Body words | State |
|---|---|---|
| `/` | ~400 | Hero + form above fold; TrustBar; ServicesGrid; 4 trust cards; areas grid; 3 reviews; specials teaser; CTA. Structurally fine. Every factual claim on it is unverified (see §6.1). |
| `/about` | **~145** | Three paragraphs of pure filler. Opens "At our company, we take pride in…" — the exact register the addendum forbids and the only page on the site that breaks voice. No Joyce, no founding, no team, no process. Weakest page relative to its job. |
| `/reviews` | **~199** | Eight review cards, zero framing prose. No intro, no rating context, no service/city tagging, no cross-links. Every review is a placeholder. |
| `/specials` | **~91** | Three offers, one sentence each. No eligibility, no expiry, no claim mechanism, no value stated in dollars or scope. |
| `/contact` | **~26** unique | H1, form, four cards (phone/email/location/response time), one service-area line. No hours, no what-happens-next, no phone-vs-form guidance. |
| `/blog` | ~40 | Index page. Fine as a shell; will change when the 18 are consolidated. |

---

## 6. Blocking findings — things to resolve before writing copy

### 6.1 Every review on the site is fabricated, and the disclaimer is public

`lib/reviews.ts` line 3: `// PLACEHOLDER reviews — replace with real Google Business Profile reviews before launch.`

All 8 reviews on `/` and `/reviews`, and all 11 area-page reviews, are invented. Worse, the area
template renders this to visitors:

> *Placeholder review — to be replaced with a verified Google Business Profile review before launch.*

That line is live on 11 pages. The addendum's §4 rule "never write a review" means I cannot fix
these — they need Joyce's actual Google review text. **Until then, the honest move is to remove the
review blocks rather than ship invented testimonials with an apology attached.** Flagging for your
call; I haven't touched them.

### 6.2 Testimonial identities collide across pages

Independent of the placeholder problem, the same named person appears as a different customer in a
different city:

| Name | Appears as |
|---|---|
| David L. | Lake Stevens (area), Bothell (area), Bothell (reviews.ts) |
| Linda H. | Arlington (area), Mukilteo (area), Arlington (reviews.ts) |
| Michelle R. | Granite Falls (area), Lynnwood (area), Lynnwood (reviews.ts) |
| Karen W. | Monroe (area) vs. Lake Stevens (reviews.ts) |
| Chris B. | Stanwood (area) vs. Mukilteo (reviews.ts) |

Five reviewers give contradictory testimony in two cities each. This resolves itself when real
reviews replace them.

### 6.3 Unverified numeric claims on the homepage

`components/TrustBar.tsx` appears on `/` and states: **5.0 ★ Google Rating**, **200+ Customers
Served**, **100% Satisfaction Guarantee**, **24hr Response Time**. The homepage separately claims
**"100% Satisfaction Rate — across every job we've completed."** None of these is sourced. The
addendum's non-negotiables forbid me extending guarantee claims; these four need owner confirmation
or removal. They're in `COPY-INPUTS-NEEDED.md`.

### 6.4 The main prompt referenced in the addendum is not in the repo

`joyce-cleaning-sitewide-visual-refresh-prompt.md` doesn't exist here, and neither does
`IMAGE-BRIEF.md` (referenced in Appendix item 21). I have the addendum only. I know §4.4 describes a
numbered-step visual component and §7 restricts schema changes, because the addendum quotes them —
but I don't have the visual system spec the new Level-1 cards and step components are supposed to
match. **I need that file before building §2.1's "Level-1 card" or §2.5's numbered-step component.**

### 6.5 Existing duplicate-content state: clean

Ran an 8-gram shingle check across all service and area body copy. Only 24 overlapping shingles
site-wide, and **nothing over 25 words repeats across pages** — the addendum's §4 threshold is
currently met. The overlaps that exist are trivial and mostly correct:

- `/services/house-cleaning` ↔ `/services/recurring-cleaning` — 13 shingles, the "same team each
  visit" answer. Worth differentiating.
- Four exact-duplicate FAQ questions (`"Do you bring your own supplies and equipment?"`,
  `"Is there a contract?"`) across two pages each. Fine as questions, but the answers should diverge.
- Three area pages share the coverage line `"…from our base; most requests booked within 24 hours."`
- The CDC URL appears on three service pages — correct and intentional.

**The real duplication is the §2.7 block, exactly as the addendum says.** `ServicesGrid` renders
5–6 cards of identical `metaDescription` text on the homepage, all 6 service pages, and all 11 area
pages — **134–166 words repeated across 18 URLs.** Killing it is the single highest-leverage
structural change in the brief.

### 6.6 `llms-full.txt` doesn't exist

`public/llms.txt` exists (25 lines, accurate, well-formed). There is no `llms-full.txt`. The
addendum's §4 asks me to update both — I'll create the second one.

---

## 7. What I'd change about the addendum's plan, based on what's actually here

Three things, for your call at this checkpoint:

1. **The service pages don't need to reach 900–1,400 words; they need six facts.** Price model,
   duration, crew size, exclusions, guarantee window, and cancellation policy. Add those six as
   structured blocks and every page lands in range naturally. If Joyce can't supply them, adding
   words instead would make these pages worse, and I'd rather ship them short.

2. **The blog is the emergency, not the service pages.** 18 indexed URLs serving a placeholder
   sentence is actively harming a small domain right now. Removing 12 from the sitemap and
   `noindex`-ing the rest is a 20-minute change with more SEO value than everything else in the
   brief combined. I'd like to do that in step 2, ahead of the service-page work, rather than
   waiting for step 7.

3. **Area pages are step-5-optional, as written.** They already have real local content. Their
   actual defects are a rendering bug (§6.2) and four dead FAQs each. That's a smaller, different
   job than "150–250 words of local content," and most of it needs no owner input.

---

## 8. Page count reconciliation

6 services + 11 areas + 18 blog posts + `/blog` index + `/` + `/about` + `/reviews` + `/specials` +
`/contact` = **41**. All read.

---

*Next per the addendum's execution order: `COPY-INPUTS-NEEDED.md` (step 2). Stopping here for your
review.*
