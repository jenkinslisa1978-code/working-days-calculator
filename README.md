# Working Days Calculator UK

Static Next.js site — UK working-day calculator + bank holiday landing pages.

## Stack

- Next.js 16 (App Router, static export)
- React 19
- Tailwind CSS 4
- TypeScript (strict)
- Vitest (33 tests covering the working-day math)

Bank holiday data is vendored from gov.uk and refreshed via a script. Calculations run in UTC throughout (no DST bugs). Output is plain static HTML in `out/`.

## Local development

```bash
npm install
npm run dev        # http://localhost:3000
npm test           # vitest, 33 tests
npm run build      # static export → ./out
```

`npm run build` runs the prebuild hook which (a) fails if `data/bank-holidays.json` is older than 90 days, and (b) runs the test suite. Refresh the data with `npm run refresh:bank-holidays`.

## Deploying to Render

A `render.yaml` blueprint is included.

1. Push this repo to GitHub.
2. Render → New → Blueprint → connect the repo.
3. Set the `NEXT_PUBLIC_SITE_URL` environment variable to the live URL (e.g. `https://workingdayscalculator.co.uk`).
4. Add the custom domain in Render's dashboard. Point your DNS at the values Render shows you — typically an A/AAAA pair for the apex and a CNAME for `www`.

The build runs `npm ci && npm run build` and Render serves the `out/` directory as a static site with the cache headers configured in `render.yaml`.

## Launch checklist

- [ ] Buy the domain (preferred: `.co.uk` for UK signal).
- [ ] Deploy to Render with `NEXT_PUBLIC_SITE_URL` set.
- [ ] Verify ownership in Google Search Console; submit `/sitemap.xml`.
- [ ] Add the property to Bing Webmaster Tools while you're at it.
- [ ] Add Plausible (or GA4) — currently no analytics script is shipped.
- [ ] After 7–10 days of indexed content, apply for Google AdSense.
- [ ] When AdSense is approved, flip `ENABLE_ADS` in `components/Layout/AdSlot.tsx` and add the AdSense script tag to `app/layout.tsx`.

## Project layout

```
app/
  layout.tsx                          # root layout, metadata, fonts
  page.tsx                            # homepage (main calculator)
  business-days-calculator/           # SEO alias targeting "business days"
  days-between-dates/                 # between-dates calculator
  add-working-days/                   # SEO alias targeting "add working days"
  working-days-in-year/[year]/        # 2024–2028
  working-days-in-month/[year]/[month]/  # 60 month/year combos
  bank-holidays/
    page.tsx                          # hub
    [year]/                           # 2024–2028
    scotland/
    northern-ireland/
  about/  privacy/  contact/          # required for AdSense
  sitemap.ts  robots.ts               # auto-generated
components/
  Calculator/                         # AddSubtract, BetweenDates, RegionToggle, useRegion hook
  Layout/                             # Header, Footer, AdSlot
  BankHolidays/                       # HolidayTable
  FAQ.tsx                             # with FAQPage schema
lib/
  workingDays.ts                      # core math (UTC, well-tested)
  bankHolidays.ts                     # data loader + region helpers
  format.ts                           # Intl-based date formatting
  faqs.ts                             # page-specific FAQ content
  site.ts                             # SITE_URL, SITE_NAME, nav
  config.ts                           # SUPPORTED_YEARS = 2024–2028
data/
  bank-holidays.json                  # vendored from gov.uk
scripts/
  check-bank-holidays.mjs             # prebuild staleness gate (90 days)
  refresh-bank-holidays.mjs           # pull fresh data from gov.uk
```

## Notes on correctness

- All date arithmetic is UTC. Day-of-week and date comparisons use `getUTCDay()` etc., never local time.
- Substitute bank holidays (when a holiday lands at a weekend) are inherited directly from gov.uk's JSON, which is the authoritative source.
- The test suite covers the spec's mandatory cases plus year boundaries, region differences, inclusive/exclusive counting, and round-trip add→subtract identity.

## Data updates

Bank holiday data must be re-fetched when gov.uk publishes future-year additions or corrections. The prebuild check enforces a 90-day staleness window — if you see it fail, run:

```bash
npm run refresh:bank-holidays
```

and commit the updated JSON.
