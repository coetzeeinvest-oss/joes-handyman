# Joe's Handyman: launch checklist

Static site, no build step. Website built and donated by LSC Software, https://liftme.co.za

## Find & replace
Search the whole folder (all `.html`, plus `assets/js/main.js`).

| What | Placeholder | Lives in |
|---|---|---|
| Phone (display) | `082 000 0000` | every page (header, hero, footer, CTAs), `contact/`, JSON-LD |
| Phone (tel link) | `tel:+27820000000` and `+27820000000` | every page, JSON-LD (`telephone`), `main.js` `CONFIG.phoneIntl` |
| WhatsApp number | `27820000000` (in `https://wa.me/27820000000`) | every page, `main.js` `CONFIG.whatsapp` |
| Email | `hello@joeshandyman.co.za` | footer, `contact/`, `privacy/`, JSON-LD |
| Google review link | `https://g.page/r/REPLACE_ME/review` | homepage reviews section |
| Form endpoint | `CONFIG.formEndpoint = ''` | top of `assets/js/main.js` |
| Hours | `Mon–Fri 07:30–17:00, Sat 08:00–13:00` | footer, `contact/`, sidebars, FAQ, JSON-LD (`openingHoursSpecification`) |
| GA4 ID | `G-XXXXXXXXXX` | commented snippet in every page `<head>` |

## Confirm with Joe
- Opening hours (the `(to confirm)` comments next to them).
- Whether he supplies materials and includes them in quotes (FAQ, plumbing page).
- Process promises: clear quote before starting, tidy-up after, telling the customer before any extra work.
- Privacy page: how long he keeps customer details.
- The About text on the homepage (add a personal line only if true; no years or job counts unless confirmed).
- That he is happy to serve all 10 listed suburbs.
- Suburb pages mention rust treatment on steel window frames and burglar bars, re-sealing wooden decks, and sending a photo when a job is done. Keep these only if he offers them.
- Any claims about insurance, guarantees, prices or call-out fees: none are on the site, keep it that way unless confirmed.

## Photos to take
Each spot has a `<!-- PHOTO: ... -->` comment; swap the illustrated SVG for an `<img>`.
- Joe's portrait, 4:5 (homepage About, comment "Joe portrait"; the frame is round, so also keep the face centred).
- 3 to 6 before/after job photos (homepage hero, area and service pages).
- His bakkie or van with signage, if he has any.
- Export as WebP, under 150KB each, about 1200px wide, with `width`/`height` and a descriptive `alt`.

## Reviews
The homepage has a commented-out template for three review cards under `<!-- REAL REVIEWS TEMPLATE -->`. Once real Google reviews exist, paste the genuine text, remove the "I'm new online" card and uncomment the grid. Never add made-up reviews.

## Lead form
1. Create a free form at formspree.io pointing to Joe's email.
2. Paste its endpoint into `CONFIG.formEndpoint` in `assets/js/main.js`.
Without an endpoint the form opens a prefilled WhatsApp message instead.

## Tracking
Uncomment the GA4 snippet in each page `<head>` and add the real ID. In GA4, mark `lead_click` and `lead_form_submit` as key events. Compare lead volume month by month.

## Deploy (GitHub Pages)
Every push to `main` deploys automatically via `.github/workflows/pages.yml`. The build (`.github/scripts/build_site.py`) publishes only the public site files: README, BRIEF and tooling are never served.

**Preview mode (now):** the site runs at `https://<github-user>.github.io/<repo>/`. The build rewrites links for that sub-folder and adds `noindex`, so Google doesn't index the placeholder version.

**Going live on joeshandyman.co.za:**
1. Swap in the real phone, WhatsApp, email and hours first (see Find & replace).
2. Register joeshandyman.co.za at any ZA registrar.
3. At the registrar's DNS, add four `A` records for `@` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`, and a `CNAME` for `www` → `<github-user>.github.io`.
4. Add a file named `CNAME` (no extension) to the repo root containing `joeshandyman.co.za`, and push. The build then stops rewriting links and drops `noindex`.
5. In the repo: Settings → Pages → Custom domain → `joeshandyman.co.za`, save, and tick "Enforce HTTPS" once the certificate is ready.
`404.html` is picked up automatically.

## After launch: biggest lead drivers
- Set up and verify a Google Business Profile (service-area business, Milnerton plus suburbs, same phone number, link to the site).
- Ask every happy customer for a Google review using the review link.
- Submit `https://joeshandyman.co.za/sitemap.xml` in Google Search Console.
- Put the website and WhatsApp link on the bakkie and business cards.
- Post in local Facebook groups and community pages.

## Credits
Website built and donated by LSC Software, https://liftme.co.za
