# Design Brief — Ejbdha Mansaf (إجبدها منسف)

## 1. Archetype

**Restaurant, menu-led with food-photography hero.** Category is literally "Restaurant," there are 12 real photos (almost certainly food/interior shots typical of a mansaf house), a 4.8 rating across 1,758 reviews, and review text that fixates on specific dishes (mansaf, jameed, chai iraqi). This is a food-first sensory sell, not a services-booking or portfolio site — the job of the homepage is to make someone hungry and get them to call or WhatsApp for a table/order within seconds.

**Layout geometry devices:**
- **Bento mosaic gallery** — 12 photos is enough to build an asymmetric grid (mix of large hero-weight tiles and smaller supporting tiles, uneven column spans) rather than a generic 3-across grid or a slideshow. This becomes the site's visual backbone, reused at smaller scale in the about section.
- **Off-bleed angled hero split** — a diagonal-cut image panel (one strong food photo bleeding off the right edge at a slight rotation/skew) against a solid-color text panel on the left, instead of a centered hero. Gives the "richly designed" instruction a concrete non-default shape to build.

## 2. Palette

| Token | Hex | Role |
|---|---|---|
| Background | `#1C1410` | deep espresso-charcoal, evokes roasted lamb/smoked jameed, richer than flat black |
| Surface | `#2A211B` | card/section panels, one step up from background |
| Text | `#F2E9DE` | warm bone/cream, soft off-white |
| Accent | `#C98A34` | toasted saffron-gold — rice, ghee, warmth, the "gold" of a mansaf platter |
| Accent-2 | `#8E2F27` | deep pomegranate/paprika red — used sparingly for CTAs, urgency accents |

Reasoning: mansaf's visual identity is warm neutrals (rice, yogurt, bread) plus toasted gold and browned meat — a warm charcoal-and-gold palette reads as an upscale traditional Levantine dining room, not a generic red-checkered-tablecloth restaurant cliché.

Contrast check: Text `#F2E9DE` on Background `#1C1410` ≈ 13.9:1 (AA/AAA pass). Accent `#C98A34` on Background `#1C1410` ≈ 5.4:1 (AA pass for normal text). Body copy uses Text-on-Background; Accent is reserved for headlines, labels, and CTA fills (with Text-colored label on Accent-2 buttons, ≈ 8.6:1, safe).

## 3. Type pair

- **Display (Latin):** Fraunces — a warm, high-contrast serif with soft ink-trap-like curves, reads as "traditional hospitality," not corporate.
- **Body (Latin):** Inter — neutral, highly legible workhorse for menu lists, hours, addresses.
- **Arabic:** **Tajawal** — a humanist Arabic sans with warm, rounded terminals that pairs naturally with a serif display without clashing in weight; more approachable/hospitable in register than the more geometric Cairo, and less severe than IBM Plex Sans Arabic. Use Tajawal Bold for Arabic display headlines and Tajawal Regular for Arabic body copy, sized to visually match Fraunces/Inter's optical weight.

Hero typographic decision: an oversized bold serif display word ("Mansaf" / "منسف") sits beside a thin-weight Inter companion word ("Ejbdha"), with a small, wide-tracked, all-caps eyebrow label ("AMMAN · WASFI AT-TALL ST.") in Accent gold above both.

## 4. Offering / services content

`menuOrServices` is empty in facts.json, so no verified dish/price list exists. Three dish/drink names are corroborated by real review text (mansaf, jameed sauce, chai iraqi) but carry no prices. The remaining items below are category-typical for a dedicated Jordanian mansaf restaurant.

**[GENERIC — CATEGORY-TYPICAL, NOT VERIFIED PER-BUSINESS FACTS, NO PRICES]**
1. Classic Mansaf (lamb, jameed yogurt sauce, rice, shrak bread) — *dish/sauce names corroborated by real review text; no price available*
2. Mansaf with Chicken
3. Extra Jameed Sauce on the side
4. Iraqi-Style Chai (Chai Iraqi) — *corroborated by real review text*
5. Arabic Salad
6. Grilled Lamb Platter
7. Rice with Toasted Almonds & Ghee
8. Fresh-Baked Shrak / Arabic Bread

Present this list on-site as illustrative kitchen categories ("Our Kitchen"), not a priced menu, and invite calls/WhatsApp for current offerings and pricing.

## 5. Trust / why-choose-us

Real stat block: **4.8★ average, 1,758 Google reviews** — display as a large animated number counter with a filling rating-ring around the "4.8."

Pair with 3 generic, category-appropriate craft-pride lines (no unverifiable specific claims):
- "Slow-cooked the traditional way — jameed and lamb, done right."
- "A neighborhood favorite on Wasfi At-Tall St., open every day into the early morning."
- "Generous portions, made for sharing around one plate."

## 6. Signature moment(s)

**Primary:** The **bento mosaic gallery** as a **scroll-scrubbed reveal** — as the user scrolls past the gallery section, tiles animate in with staggered scale/opacity and a slight parallax depth offset per tile (foreground tiles move faster than background tiles). Justified by the 12-photo count being the richest real data asset in facts.json — deeper than the review set of 3, deeper than the empty menu — so the photos deserve to be the site's centerpiece motion event.

**Supporting motion beats:**
1. **Animated stat counter + rating-ring** on the trust section — the "4.8" ticks up from 0 and the ring fills to 96% (4.8/5) on scroll-into-view, with "1,758 reviews" counting up alongside. Justified by having a strong real rating/reviewCount pair that's otherwise just static text.
2. **Magnetic/tilt CTA cluster** for the Call + WhatsApp buttons — buttons subtly follow cursor position on desktop and depress with a spring on tap on mobile, reserved for the two real, high-confidence contact actions (phoneIntl, whatsappNumber) so the site's most important conversion action gets outsized tactile attention.

## 7. Section list

1. **Hero** — off-bleed angled split; name, category, address eyebrow, Call/WhatsApp CTAs. Fields: `name`, `category`, `address`, `phoneIntl`, `whatsappNumber`, one hero photo from `photos`.
2. **About / story** — short, grounded copy: category + neighborhood + rating signal only, no invented founding story. Fields: `category`, `address`, `rating`, `reviewCount`.
3. **Bento mosaic gallery** — scroll-scrubbed reveal of the 12 photos. Fields: `photos`.
4. **Offering ("Our Kitchen")** — from section 4 above, real corroborated dish names + generic category fill, clearly framed as illustrative, no prices shown. Fields: `menuOrServices` (empty, generic fallback used), review text corroboration for mansaf/jameed/chai iraqi.
5. **Trust / why-choose-us** — animated stat counter + rating-ring + 3 craft-pride lines. Fields: `rating`, `reviewCount`.
6. **Social proof** — real review quote cards for the 3 reviews present (author, text, relativeTime; omit star display for Abdalrahman Farajat since `stars` is null there — show stars only for Shak and Alex Ballout). Fields: `reviews`.
7. **Location** — embedded map pinned at real `lat`/`lng`, address text, plus a link out to `mapsUrl` and `plusCode` for directions. Fields: `lat`, `lng`, `address`, `plusCode`, `mapsUrl`.
8. **Contact** — Call and WhatsApp CTA cluster with magnetic/tilt motion. Fields: `phoneLocal`, `phoneIntl`, `whatsappNumber`.
9. **Footer** — full weekly hours, address, phone repeat. Fields: `hoursRaw`, `address`, `phoneLocal`.

Omitted/flagged narrow elements: no Instagram/Facebook links (both null — omit social icons rather than fabricate handles); no `nameAr`/`categoryAr`/`addressAr` (use natural Arabic transliteration/standard terminology per section 8, not invented alternate names); the `website` field (a Snapchat share link) is not used as an outbound "our website" link since it would be confusing/off-brand.

## 8. Tone of voice

English copy should read like a warm, food-proud local writing to a friend, not a hospitality-industry brochure — short, confident sentences, occasional Arabic loanwords used naturally (mansaf, jameed) without over-explaining them. Arabic copy should be written as a native Ammani would actually speak/write it for a neighborhood restaurant — colloquial warmth over Modern Standard Arabic formality, short punchy lines, no stiff MSA phrasing that would read as machine-translated.

Example hero headline:
- Arabic: **"منسف بيوصلك على قد الشوق"**
- English equivalent: **"Mansaf worth the trip."**

Since `nameAr`/`categoryAr`/`addressAr` are null, render the business name in Arabic as a natural transliteration — **إجبدها منسف** — and use the standard Arabic restaurant-category term **مطعم** throughout, rather than inventing an alternate brand name.
