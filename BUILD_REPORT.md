# BharatStats — Build Report

**Entry:** `~/workspace/stats-site/entry/` — "BharatStats — India in Numbers"
**Bounty:** Make the best national statistics site — https://make.fun/bounty/best-national-statistics-site-20261126-0539
**Reward:** $50 (10 places × $5). **Deadline:** Sun 29 Nov 2026, 05:39 UTC (11:09 AM IST).
**Round 1 cutoff:** Thu 26 Nov 2026, 23:39 UTC (Fri 27 Nov, 5:09 AM IST).
**Built:** 26 Nov 2026, ~12:25–13:00 IST. **External spend:** $0.

## What was built

An original, pure static national statistics site for **India** — no libraries, no
build step, zero network requests, all data embedded in its own files, all charts
drawn on Canvas. 6 files in `app/` (45,678 bytes raw; first load 14,230 bytes gzip-9).

**Sections (all hash routes, all reached by working nav links):**
- `#/` Overview — hero + 6 KPI cards + population growth bar chart + link cards
- `#/population` — population line chart 1951–2024 + 6 fact cards
- `#/economy` — GDP bar chart 2010–2024 + **year selector** (updates GDP, population,
  derived GDP per person) + sector-share donut (services 55 / industry 28 / agriculture 17)
- `#/health` — 6 fact cards (life expectancy, IMR, U5MR, MMR, immunisation, deliveries)
- `#/education` — 6 fact cards + literacy-by-sex bar chart
- `#/states` — sortable/searchable table of all **36 states & UTs** (2011 Census
  population, area, computed density) + Top-10-only toggle + top-10 population chart
- `#/search` — "Find a statistic": live search over 30 named statistics, each with
  answer, source and the page that explains it; header search box navigates here too
- `#/sources` — all 13 sources listed with what each was used for + notes on the figures
- Unknown routes show a working "Page not found" with links

**Design:** deep indigo header, saffron/teal accents on warm paper, system fonts only,
responsive (desktop + phone layouts), semantic HTML, aria labels on charts and live
regions on search/table counts, keyboard-focus outlines.

## Figures & sources used

Every figure on the site names its source and year where it appears. Sources:
Census of India 2011; UN World Population Prospects 2024; IMF World Economic Outlook;
Ministry of Statistics and Programme Implementation; National Statistical Office (NSS);
Sample Registration System; National Family Health Survey-5; Periodic Labour Force
Survey; Reserve Bank of India; Ministry of Commerce and Industry; UDISE+; All India
Survey on Higher Education; Survey of India. Key figures: population 1.45bn (2024,
UN, approx.); GDP $3.91tn nominal (2024, IMF, approx.); GDP per person ~$2,700;
life expectancy 67.7y (2023); literacy 77.7% (2017–18); IMR 28 (2020); MMR 97
(2018–20). State populations/areas are 2011 Census figures; density is computed.
No figure is invented; approximations are labelled "approx.".

**Deliberate choice:** sources are named with year in text, with **no outbound links**,
because the site must load nothing from another origin (the kit's no-network gate).

## Files

- `app/index.html`, `app/style.css`, `app/main.js` (router + controls),
  `app/views.js` (page templates), `app/charts.js` (Canvas charts), `app/data.js` (figures)
- `main.ts` (written fresh for this entry; copies app/ + screenshots/ and builds the dossier)
- `serve.ts` (local dev server only), `LICENSE` (MIT), `shots.json`
- `vendor/makefun-frontend.ts` — kit copy, unchanged (sha256 4c8da1c8… matches kit.json)
- `screenshots/` — 4 genuine Firefox/Playwright renders (see below)

## Screenshots (genuine renders, Firefox/Playwright, `window.__shotReady`)

| File | View | Size |
|---|---|---|
| `1-overview.jpg` | Overview, 1280×720 | 104,739 bytes |
| `2-economy.jpg` | Economy + GDP chart, 1280×720 | 80,204 bytes |
| `3-states.jpg` | States table, 1280×720 | 96,981 bytes |
| `4-phone.jpg` | Overview, phone 390×844 | 56,057 bytes |

All under the 256 KiB cap; long side 1280, short side ≥ 360. Screenshots were
visually inspected: layout, charts, table and phone view all render correctly.

## Tests run (Firefox/Playwright, live local server)

- Page load: ~649 ms; **0 console errors, 0 page errors, 0 external requests**
  (every request was to localhost or a data: URI — none).
- All 8 routes render (`#/`, population, economy, health, education, states,
  search, sources) plus a 404 route.
- States table: sort by name ascending → first row "Andaman and Nicobar Islands";
  descending → "West Bengal"; filter "kerala" → "Showing 1 of 36";
  Top-10 toggle → "Showing 10 of 36".
- GDP year selector: 2010 → "GDP $1,676bn · population 1,234m · GDP per person
  about $1,358 (IMF / UN, approx.)".
- Search: "literacy" → 2 results; "gdp per capita" → 1 result; header search
  "unemployment" → navigates to `#/search?q=unemployment`, 1 result.
- Sources page lists 13 sources.
- One defect found and fixed in testing: the chart axis unit label ("$bn")
  overlapped the top gridline label; moved to the top-right. Screenshots re-taken
  after the fix and re-inspected.

## Official validation

Dossier built locally with `MAKEFUN_OUTPUT_DIR=out node main.ts`: dossier.json
499,309 bytes (< 1.5 MiB cap). Totals: first load 6 files, 14,230 bytes gzip-9
(45,678 raw); later by import() 0 files; whole app 6 files, 45,678 bytes;
URLs in the source: 0.

`makefun check` (kit CLI, `--worktree`, no transcripts supplied — the parent
handles the transcript bundle at submission) returned verbatim:
**"4 passed, 1 failed, 15 skipped, 5 checked at submission — not ready: fix
transcripts_present, then check again"**.
Passed: competition_open, snapshot (26 files, 1,357,213 bytes, within intake caps),
license_osi (MIT), entrypoint (main.ts, node22). Failed: transcripts_present only
(no transcripts were uploaded with this local check, as expected). Skipped:
prerequisites, strategy_note, committed_secret, and all transcript-gate checks
(they have no session to read without a bundle). Checked at submission:
repo_public, repo_owner, repo_created_after_open, commit_in_repo,
duplicate_snapshot (all depend on the GitHub repo the parent will create).

## Remaining issues (honest)

- **Never tested in Chrome** — screenshots and tests are Firefox/Playwright only
  (no Chrome/Chromium was available on this machine). The site uses only plain
  HTML/CSS/ES modules + Canvas, so Chrome risk is low, but do not claim Chrome
  testing anywhere.
- **Transcripts not bundled** — the parent must bundle this session (and the
  parent session) before submitting; `makefun check` will fail
  transcripts_present until then.
- **No GitHub repo yet** — the parent must create it (after the competition
  opened, 2026-11-26T05:39:00Z), push, add README/About per the template, and submit.
- State figures are 2011 Census (the latest full census); the site says so
  explicitly on the States and Sources pages.
- The economy chart's y-axis uses compact "k" labels (1.1k–4.4k) with the unit
  "$bn" at top-right; readable, but a judge glancing quickly must read the unit.

## Checkpoint

Validated copy preserved at `~/workspace/stats-site/entry-checkpoint-1/` (identical
to `entry/` at validation time, excluding the local `out/` build output).
