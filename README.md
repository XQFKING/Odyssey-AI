# Odyssey AI 2.1 - Worldwide Travel Studio + optional Live AI

This update replaces the five-city restriction with a worldwide location search and adds a real Groq server integration. This repository contains the complete standalone studio and can run independently of the original Java backend. The original inherited source is not included.

## Screenshots & demo

**[Watch / download the 27-second captioned walkthrough (MP4)](https://raw.githubusercontent.com/XQFKING/Odyssey-AI/main/docs/media/odyssey-demo.mp4)**

The walkthrough uses the actual running Odyssey interface: search Kyoto, Japan, fetch nearby places, generate a two-day local itinerary, inspect route and estimated costs, record a sample expense, and ask the local travel assistant. No API key, real payment, or private account information appears. Live Groq mode is optional and is not shown as active.

### Travel intelligence overview

![Odyssey AI overview dashboard](docs/media/overview.jpg)

### Worldwide itinerary planner and route diagram

![Odyssey AI route explorer and trip planner](docs/media/itinerary.jpg)

### Expense ledger and equal-share settlement

![Odyssey AI expense tracking and group split](docs/media/budget.jpg)

*Screenshots show sample traveler data and illustrative INR estimates, not live prices or bookings.*

## Start on Windows (Node.js 22+ installed)
1. Extract this ZIP to a new folder.
2. Double-click START-LIVE.cmd.
3. Open http://localhost:4173 in Chrome or Edge. Leave the terminal open.
4. In Trip planner, type any city/town name and click Search. Pick the correct country/region and wait for nearby places to load. Generate the itinerary.
5. Use the Budget lab, saved journeys, and travel assistant as before.

The server needs internet for worldwide search. Open START-ODYSSEY.html directly for the offline examples without Node; the standalone file cannot call the local live APIs. There are 18 offline examples, while worldwide search supports the locations returned by Open-Meteo and GeoNames. Nearby points are linked Wikipedia geosearch articles, not verified tourist attraction availability. Estimated INR costs and activity times are illustrative, not live rates. Check real details before travel.

## Enable real AI
1. Sign in at https://console.groq.com/keys and create your own API key. Review provider limits and pricing; this project does not purchase API credits.
2. In the extracted folder, copy .env.example to a file called .env.local (no .txt extension). In that file, set GROQ_API_KEY to the key you generated:
   GROQ_API_KEY=YOUR_OWN_KEY
   GROQ_MODEL=openai/gpt-oss-20b
3. Stop START-LIVE.cmd if running (Ctrl+C) and reopen it. Navigate to http://localhost:4173. It will show Live AI available once a key is configured. Enable the Live AI checkbox and generate your itinerary or ask the Travel assistant.
4. Do not share your key in chat, screenshots, GitHub, frontend code, or VITE_ variables. The key is read only by the server. The current private hosted demo requires its own runtime secret before hosted AI inference can be enabled; no key is supplied in this release.

The real AI route submits the selected catalog, destination, preferences and travel budget to Groq, validates returned IDs and day count, then uses the same route metrics. Live AI assistant sends trip context plus your typed question. It cannot verify actual hotel inventory, today's weather, current prices, entry requirements or opening hours. If inference fails, it visibly falls back to the deterministic planner.

## Development
Run in VS Code terminal:
```powershell
npm.cmd ci
npm.cmd test
npm.cmd run dev
```
For a fresh production build: npm.cmd run build. Run npm.cmd start to serve the built embedded HTML and APIs. The developer Vite server also handles the API routes and reads .env.local server-side.

## Proof and limitations
- 18 automated tests passed (model, worldwide API handling, custom destination persistence, validation, mocked Groq plan/chat, absent-key and anonymous access guards).
- Browser-tested live city search for Kyoto, Japan and 24 georeferenced nearby places from Wikipedia, then a two-day itinerary.
- No real Groq inference was executed: a user-owned key was not supplied. Mocked provider calls passed.
- Source: https://open-meteo.com/en/docs/geocoding-api (GeoNames data), https://www.mediawiki.org/wiki/API:Geosearch, and https://console.groq.com/docs/structured-outputs.
- Local browser storage is not a secure user account database.
- The standalone studio uses newly created source and CSS artwork. The inherited project and its image are excluded.

## Architecture

![Odyssey AI architecture diagram](docs/architecture.svg)

### Technology stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, CSS, Lucide React, SVG |
| Server | Node.js, Fetch API, REST/JSON |
| AI | Groq chat completions, GPT-OSS 20B (optional user-configured key) |
| Algorithms | Haversine distance, nearest-neighbor routing, preference ranking, equal-share settlement |
| Location data | Open-Meteo / GeoNames and Wikipedia GeoSearch |
| Persistence | Browser localStorage |
| Tests | Node.js test runner, 18 automated tests |

### Portfolio summary
Odyssey AI turns a destination, travel pace, interests and budget into an editable route plan. It demonstrates external data integration, structured model-output validation, comparison of route orderings, explainable cost estimates, and responsive user interfaces. It is an AI-assisted educational project, not a travel booking engine.

This repository contains the standalone redesigned studio. The originally supplied Java/Spring Boot project and its image assets are not included. All live geographic data comes from the named services. The dashboard uses original CSS artwork; do not infer production accuracy or verified real-world prices from illustrative estimates.
