# Joe's Handyman — Website Brief

Domain: **https://joeshandyman.co.za** (available, not yet registered)
Business: Joe's Handyman. Owner: Joe. Base: Milnerton, Cape Town. Serves Milnerton and the surrounding northern suburbs / Blouberg coast.
Goal: turn the site into Joe's main lead machine. Every page exists to get a visitor to **WhatsApp, call, or send the quote form**.

Credit: the site is donated and built by **LSC Software** (https://liftme.co.za). Credit it subtly (details in section 9).

---

## 1. Feel & voice

- **Cozy, warm, neighbourly.** It should feel like a friendly neighbour with a toolbox, not a corporate contractor and not a cheap template.
- Warm cream backgrounds, terracotta and deep forest green, soft shadows, generous rounded corners, a faint paper-grain texture, a hand-drawn SVG underline or scribble on 1–2 key words. Gentle and confident, not loud.
- Copy speaks partly in Joe's first person ("I'll pop round…", "Send me a photo…"). Plain South African English with en-ZA spelling (colour, neighbour, organise). A touch of local flavour is fine, but don't overdo slang.
- Short sentences. Benefits over features. Scannable.

## 2. Design tokens (use exactly)

```
--cream:      #FBF5EC  page background
--sand:       #F3E7D3  alternate section background
--paper:      #FFFDF9  cards
--ink:        #2B2420  body text (warm near-black)
--ink-soft:   #5E534B  secondary text
--forest:     #2F4A3A  headings, dark sections, footer
--forest-2:   #3D5E4A
--terracotta: #B8492F  primary CTA (white text passes AA)
--terracotta-dark: #9E3D27  hover
--honey:      #E9B44C  accents, highlights, stars (never as text on cream)
--wa:         #1A7F4B  WhatsApp button bg (white text)
--line:       #E6D9C4  borders
radius: 14px cards, 999px pills/buttons; shadow: 0 10px 30px -12px rgba(60,40,20,.25)
```

Fonts (Google Fonts, `display=swap`, with preconnect): **Fraunces** for headings (600, 700; soft optical serif) and **Nunito Sans** for body (400, 600, 700, 800). Body 17–18px, line-height 1.6. Fluid headings with clamp().

## 3. Conversion system (the part that has to beat his current leads 5–10x)

1. **Above the fold on a phone (375×700):** H1, one-line subhead, **two big buttons** ("WhatsApp Joe" primary-green, "Call 082 000 0000" terracotta), and 3–4 trust chips. Nothing else pushes these below the fold.
2. **Sticky mobile action bar** at the bottom on <768px, on every page: `Call | WhatsApp | Free quote` (anchor to form). Respect `env(safe-area-inset-bottom)`. Add bottom padding to body so it never covers content.
3. **Desktop header:** logo, nav (Services, Areas, How it works, About, FAQ), phone number visible, "Get a free quote" button. Header sticks on scroll (compact). Mobile: logo + call icon + menu toggle (accessible).
4. **WhatsApp everywhere:** `https://wa.me/27820000000?text=` + URL-encoded prefilled text, e.g. "Hi Joe, I found you on joeshandyman.co.za. I need help with: ". On service and area pages, put the service or suburb in the prefilled text.
5. **"Send Joe a photo" angle:** the lowest-friction ask. Repeat it: "Snap a photo, WhatsApp it, get a clear quote."
6. **Quick quote form** (homepage section `#quote` and `/contact/`): job type as tappable chips (multi-select), suburb (select with the area list plus "Other"), timing (ASAP / this week / this month / flexible), name, phone, optional details. Hidden honeypot field. Large touch targets.
   - Submit behaviour (in main.js): if `CONFIG.formEndpoint` is set (Formspree-compatible), POST JSON with fetch and show an inline thank-you state. If it's empty, compose a WhatsApp message from the fields and open wa.me. The thank-you state also offers "Send photos on WhatsApp". Validate an SA phone loosely (10 digits starting with 0, or +27).
7. **Repeat CTAs** after every major section (a slim CTA band, alternating wording).
8. **Risk reducers** (as chips or icons): "Clear quote before I start", "Small jobs welcome", "I clean up after myself", "Local to Milnerton". Do not invent numbers.
9. **"Got a list of little jobs?"** block: send the list, Joe knocks it out in one visit (half-day / full-day bookings). This is a strong positioning hook for handymen.
10. **Landlords, agents & body corporates** band: one reliable guy for rentals, move-in/move-out fixes, snag lists, and Century City / Milnerton apartments. CTA to WhatsApp. This brings repeat B2B leads.
11. **How it works:** 3 steps (Send a photo or call → Get a clear quote → Job done, tidy).
12. **Reviews: no fake reviews, ever.** Build the section honestly for launch: heading "What neighbours say", a warm card that says Joe is new online, and if you've had work done by him, please leave a Google review (link `https://g.page/r/REPLACE_ME/review`). Include a commented-out HTML template for 3 real review cards, ready to paste once real Google reviews exist.
13. **FAQ** with `<details>` accordions and FAQPage JSON-LD: small jobs? which areas? do you supply materials? how do quotes work? weekends? how to pay? what you don't do (electrical CoC work, gas, geyser installs go to registered pros). Keep answers friendly and non-specific where facts are unknown. No made-up prices, fees, or years.
14. **Click tracking:** main.js pushes `window.dataLayer.push({event:'lead_click', method:'call'|'whatsapp'|'email', location:<section id or page>})` on tel:/wa.me/mailto clicks, and `{event:'lead_form_submit'}` on the form. Include a commented-out GA4 snippet placeholder in `<head>`. This is how we prove the 5–10x.

## 4. Honesty & compliance rules (non-negotiable)

- **No invented facts:** no years of experience, job counts, star ratings, review text, prices, call-out fees, insurance or guarantees. Where a claim needs Joe's confirmation, phrase it as a process promise and list it in README under "Confirm with Joe".
- **SA compliance:** a handyman can't do electrical installation work needing a Certificate of Compliance, gas work, or geyser installs (registered plumber). Say Joe handles the small stuff and refers those to registered pros. Mounting a TV, shelves, rails, and blinds is fine. Plumbing = minor repairs (dripping taps, running toilets, washers, shower heads, minor blockages, silicone).
- **POPIA:** the form collects personal info. Add a one-line consent note under the form linking to `/privacy/`, and a short, plain privacy page.

## 5. Placeholders (use these exact strings so they can be find-and-replaced)

| What | Placeholder |
|---|---|
| Phone (display) | `082 000 0000` |
| Phone (tel link) | `tel:+27820000000` |
| WhatsApp number | `27820000000` (in `https://wa.me/27820000000`) |
| Email | `hello@joeshandyman.co.za` |
| Google review link | `https://g.page/r/REPLACE_ME/review` |
| Form endpoint | `CONFIG.formEndpoint = ''` at the top of main.js |
| Hours | Mon–Fri 07:30–17:00, Sat 08:00–13:00 (to confirm) |

Photos: there are no real photos yet. Use **warm, intentional illustrated placeholders** (inline SVG or CSS art: a friendly toolbox, a little house, a hand-drawn Joe avatar in a circle) so the site looks finished. Mark each spot with `<!-- PHOTO: description, aspect ratio -->` so real photos can drop in later. No external image URLs, no stock-photo hotlinks.

## 6. Pages & URLs (clean folder URLs, root-relative links like `/assets/css/styles.css`)

```
/                               Homepage
/contact/                       Contact + full quote form
/privacy/                       POPIA privacy notice
/404.html
/services/                      Services hub
/services/small-jobs/           Odd jobs & "honey-do" lists
/services/plumbing-repairs/
/services/painting/
/services/tiling/
/services/doors-and-carpentry/
/services/mounting-and-assembly/   TV mounting, shelves, rails, blinds, flat-pack
/services/gutters-and-waterproofing/
/services/gates-and-outdoor/       gates, fences, paving touch-ups, rust treatment
/areas/                         Areas hub
/areas/milnerton/
/areas/table-view/
/areas/bloubergstrand/
/areas/parklands/
/areas/sunningdale/
/areas/century-city/
/areas/edgemead/
/areas/bothasig/
/areas/plattekloof/
/areas/monte-vista/
```

The header, footer, sticky bar, and `<head>` boilerplate must be **identical** on every page (copy from the homepage), apart from title, description, canonical, active nav state, and JSON-LD.

## 7. Local SEO

- Homepage `<title>`: "Handyman in Milnerton, Cape Town | Joe's Handyman — Free Quotes". H1 includes "handyman" and "Milnerton".
- Each page: unique title (≤60 chars), meta description (≤155 chars), canonical `https://joeshandyman.co.za/...`, OG and Twitter tags, `theme-color` #2F4A3A, `lang="en-ZA"`.
- JSON-LD on the homepage: `HomeAndConstructionBusiness` with name, url, telephone, email, address (addressLocality Milnerton, addressRegion Western Cape, postalCode 7441, addressCountry ZA; **no street**), geo (-33.8696, 18.4994), areaServed (all 10 suburbs as `Place`), openingHoursSpecification, sameAs []. Plus `FAQPage`. Inner pages get `BreadcrumbList`, and service pages get `Service` with provider → the business and areaServed.
- **Area pages must be genuinely different from each other** (no doorway-page spinning). Each page names the typical homes and problems in that suburb (coastal salt air rusting gates and burglar bars in Blouberg; sectional-title apartments and body-corporate rules in Century City; new-build snags and settlement cracks in Sunningdale/Parklands; older 1970s–80s homes with timber windows and tired plumbing in Edgemead/Bothasig; bigger homes on slopes in Plattekloof; winter north-westerly wind-driven rain everywhere; the summer south-easter). Mention nearby suburbs and link to them. 350–600 words each. No made-up stats or street-level claims you aren't sure of.
- Service pages: what's included, common jobs (bulleted), what Joe doesn't do and who to call instead, a mini FAQ (FAQPage JSON-LD), the suburbs served, CTAs. 400–700 words.
- Internal links: services ↔ areas cross-link. Footer lists all services and areas.
- `sitemap.xml`, `robots.txt` (pointing to the sitemap), `site.webmanifest`, `favicon.svg`.

## 8. Tech & quality bar

- Plain HTML5, one CSS file, one small vanilla JS file (deferred). No frameworks, no build step, no jQuery.
- Mobile-first, looks great at 360, 390, 768, 1024, and 1440px. No horizontal scroll.
- Fast: no images over ~60KB (there shouldn't be any raster images at all), inline SVG icons, `font-display: swap`, minimal JS. Aim for Lighthouse 95+.
- Accessible: skip link, landmarks, one H1 per page, visible focus rings, AA contrast, `prefers-reduced-motion` respected, labelled form fields, buttons ≥44px.
- Subtle motion only (fade-up on scroll via IntersectionObserver, gentle hover lifts).

## 9. LSC Software credit (subtle)

- Footer bottom line on every page, small and muted: "Website built & donated by [LSC Software](https://liftme.co.za) ♥". A normal link (no `nofollow`), `target="_blank" rel="noopener"`.
- An HTML comment at the top of every page: `<!-- Website built & donated by LSC Software — https://liftme.co.za -->`
- `/humans.txt` crediting LSC Software with a link, and `<link rel="author" href="/humans.txt">` in the head.
- The 404 page gets a small friendly line with the credit too.
- Keep it to that. It is a quiet thank-you, not an ad.
