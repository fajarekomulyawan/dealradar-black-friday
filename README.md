# dealradar-black-friday

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/fajarekomulyawan/dealradar-black-friday/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/fajarekomulyawan/dealradar-black-friday/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

**DealRadar** — a Black Friday & Cyber Monday 2026 deal finder with 54 real deals that were found and price-checked one by one against the stores' own listings on Saturday 28 November 2026. Every card shows the product, its store, a link to the listing, the sale price, the usual price, the saving, and the time the price was checked. Search the whole list, filter by category (TVs, Audio, Computing, Gaming, Smart Home, Home & Kitchen, Phones & Wearables, Toys & LEGO), by store (Amazon, Best Buy, Walmart, Steam, LEGO, Sonos, Newegg, B&H Photo, Motorola, Samsung) and by discount depth, and sort by discount, saving or price. Each deal carries a verdict badge — REAL DEAL (40%+ off), SOLID (25–39%) or MILD (under 25%) — so a dressed-up discount cannot hide. The site is plain static files under `app/` with no build step and no network requests, and it works on desktop and phone sizes.

## Run it

```sh
node main.ts
```

That copies `app/` and `screenshots/` into the output directory and writes `dossier.json`. To just look at the site, open `app/index.html` in any browser (or serve `app/` with any static file server).

---

<sub>Entered on [make.fun](https://make.fun/?ref=cxst033q&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
