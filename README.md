# NusaStat — Statistik Indonesia dalam Angka

[![Competition](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Hanafynst/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Hanafynst/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

NusaStat is a national statistics website for Indonesia: population, economy, health, education, environment and all 38 provinces, with every figure carrying the year it was published and the office that published it. Charts are hand-built inline SVG, the provincial table is searchable and sortable, and the whole site runs from static files with no network requests at all.

## Run it locally

```sh
python3 -m http.server 8080 --directory app
```

Then open `http://127.0.0.1:8080/` in a browser. Pages are hash-routed: `#/`, `#/population`, `#/economy`, `#/health`, `#/education`, `#/environment`, `#/provinces`, `#/sources`.

## Files

- `app/index.html` — page shell: header, navigation, footer.
- `app/style.css` — all styling, original green/amber/paper palette, responsive.
- `app/data.js` — every figure, with source and year beside each dataset.
- `app/charts.js` — the SVG chart builders (bar, line, donut, horizontal bars).
- `app/views.js` — one render function per page, plus its controls.
- `app/main.js` — the hash router.

## Data sources

- World Bank, World Development Indicators (most series to 2024; renewable electricity to 2021, adult literacy to 2020, causes of death to 2019, primary/secondary enrolment to 2018).
- UNDP, Human Development Report 2023–24 (mean and expected years of schooling, data for 2022).
- Statistics Indonesia (BPS): provincial population estimates, mid-2025, and GRDP per capita by province, 2024.

Every figure on the site is shown as published, with its year beside it. See the Sources page in the site for the full dataset list.
