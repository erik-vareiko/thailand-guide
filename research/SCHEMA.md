# Place schema for the Thailand guide

A personal Russian-language travel app (map + list + filters, like a Tokyo guide that already exists).
Trip: 11 Dec 2026 – 22 Jan 2027. Reader: a Russian-speaking adult traveller, first time in Thailand.

Each research file is a JSON array of objects:

```jsonc
{
  "city": "bkk",          // bkk Bangkok | pty Pattaya | hkt Phuket | cnx Chiang Mai | kbv Krabi/Ao Nang | usm Koh Samui & Koh Phangan
  "cat": "food",          // food | sights | beach | market | massage | bars | adult | event | trip
  "name": "Jay Fai",      // Latin name as commonly written
  "th": "เจ๊ไฝ",           // Thai name ("" if none)
  "type": "street food",  // short English kind: "street food", "khao soi", "seafood", "temple", "rooftop bar", "night market", "go-go bar area"...
  "area": "Пхра Након",   // neighbourhood in Russian
  "addr": "327 Maha Chai Rd, Samran Rat, Phra Nakhon, Bangkok 10200", // English address
  "lat": 13.75266, "lng": 100.50473,  // REQUIRED, 5 decimals, must be the real spot (see Coordinates)
  "price": "฿500–1,500",  // what one person typically spends, in baht
  "hours": "ср–сб 9:00–19:00; вс–вт закрыто", // Russian, human readable
  "dates": "",            // Russian, only for events: "24–25 дек"
  "url": "https://…",     // official site, Google Maps place, TripAdvisor or Wongnai page you actually used
  "desc": "…",            // Russian, 1–3 sentences: what it is and what to order / see
  "tip": "…",             // Russian, 1 sentence: the practical trick (queue, dress code, scam, best time)
  "oh": "We-Sa 09:00-19:00", // simplified OSM opening_hours; past midnight use 26:00 style ("Mo-Su 18:00-26:00"); omit if unknown or 24/7 use "Mo-Su 00:00-24:00"
  "d0": "2026-12-31", "d1": "2027-01-01", // events only: active date range
  "pl": 2,                // spend per person: 1 ≤ ฿200, 2 ≤ ฿500, 3 ≤ ฿1,500, 4 ≤ ฿4,000, omit if more or n/a
  "pay": "cash",          // cash = cash only | qr = Thai QR / PromptPay but no cards | card = cards OK. Omit if unknown.
  "src": "where the facts came from, short"   // dropped before shipping, for checking
}
```

## Rules

- Facts only from sources you actually opened in this run (official sites, Google Maps listings, Wongnai, TripAdvisor, Michelin Guide, Time Out, reputable travel guides, recent forum reports for prices). Do not invent hours, prices or addresses: leave a field empty or omit it rather than guess.
- Prefer places that are well reviewed AND still open in late 2026. Skip anything reported permanently closed.
- Mix of budgets; street food and local spots matter as much as famous ones.
- Russian text: plain, concrete, no marketing fluff. Prices in baht.
- Coordinates: get them from OpenStreetMap Nominatim (`https://nominatim.openstreetmap.org/search?format=jsonv2&q=...`, send header `User-Agent: thailand-guide-research/1.0`, max 1 request per second) or from a Google Maps / Wongnai page you opened. If the venue itself is not found, geocode its street address and say so in `src`. Sanity check: the point must fall inside the right city.
- Write valid JSON (UTF-8, no comments, no trailing commas). Validate with `python3 -c "import json,sys;json.load(open(sys.argv[1]))" FILE` before finishing.
