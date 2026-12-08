# Thailand guide

Mobile-first personal trip guide for 11 December 2026 – 22 January 2027 (Russian): Bangkok, Pattaya,
Phuket, Chiang Mai, Krabi, Koh Samui and Koh Phangan. A map with live location and a city switcher,
~200 curated places, 7-Eleven / exchange / pharmacy / hospital layers, city overviews, an 18+ nightlife
briefing, Thai phrases, a budget tracker in baht and practical info. No analytics.

## Develop

```bash
npm install
npm run dev
```

## Data

Research lives in `research/` (one JSON per region, `practical.json`, `adult-guide.md`,
`types-ru.json` for Russian place types). Merge and check it into `src/data/`:

```bash
npm run data
```

The script drops places outside their city, bad opening-hours strings and duplicates, and lists
what it dropped.

## Update 7-Eleven, exchanges, pharmacies, hospitals

```bash
uv run scripts/fetch_poi.py
```

Data © OpenStreetMap contributors, map tiles by OpenFreeMap.
