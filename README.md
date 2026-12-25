# Odyssey AI 2.1 - Worldwide Travel Studio + optional Live AI

**[Public live demo](https://odyssey-ai-travel-studio.orangehamster8.chatgpt.site)** — Live worldwide search, local itinerary planning and budget tools. Optional Groq inference remains disabled without a key.

A **React and Node.js travel intelligence application** with worldwide destination search, route optimization, budget modeling, saved trips and optional Groq AI generation. The frontend is authored in React JSX and modern JavaScript; Vite's small `index.html` is only the React mount point. The original inherited Java backend is not included.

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
1. Clone this repository or choose **Code → Download ZIP**, then extract it to a new folder.
2. Double-click `START-LIVE.cmd` to serve the prebuilt React app, or run `npm.cmd start` in the repository folder.
3. Open http://localhost:4173 in Chrome or Edge. Leave the terminal open.
4. In Trip planner, type any city/town name and click Search. Pick the correct country/region and wait for nearby places to load. Generate the itinerary.
5. Use the Budget lab, saved journeys, and travel assistant as before.

The server needs internet for worldwide search. For a no-install offline demonstration only, [download the offline archive](release/Odyssey-Offline.zip), extract it and open the generated React bundle inside. It cannot call the local live APIs. There are 18 offline examples, while worldwide search supports the locations returned by Open-Meteo and GeoNames. Nearby points are linked Wikipedia geosearch articles, not verified tourist attraction availability. Estimated INR costs and activity times are illustrative, not live rates. Check real details before travel.

## Enable real AI
1. Sign in at https://console.groq.com/keys and create your own API key. Review provider limits and pricing; this project does not purchase API credits.
2. In the extracted folder, copy `.env.example` to `.env.local` (no `.txt` extension), then add your own key:

   ```dotenv
   GROQ_API_KEY=YOUR_OWN_KEY
   GROQ_MODEL=openai/gpt-oss-20b
   ```
3. Stop START-LIVE.cmd if running (Ctrl+C) and reopen it. Navigate to http://localhost:4173. It will show Live AI available once a key is configured. Enable the Live AI checkbox and generate your itinerary or ask the Travel assistant.
4. Do not share your key in chat, screenshots, GitHub, frontend code, or VITE_ variables. The key is read only by the server. The current private hosted demo requires its own runtime secret before hosted AI inference can be enabled; no key is supplied in this release.

The real AI route submits the selected catalog, destination, preferences and travel budget to Groq, validates returned IDs and day count, then uses the same route metrics. Live AI assistant sends trip context plus your typed question. It cannot verify actual hotel inventory, today's weather, current prices, entry requirements or opening hours. If inference fails, it visibly falls back to the deterministic planner.

## React frontend development

The frontend lives in `src/main.jsx` (React components, hooks, state and interactive dashboard), `src/model.js` (itinerary and budget logic), `src/world.js` (offline destination data) and `src/style.css` (responsive UI). The Node.js APIs live in `server/`. Run in the VS Code terminal:
```powershell
npm.cmd ci
npm.cmd test
npm.cmd run dev
```
For a fresh production build, run `npm.cmd run build`. `npm.cmd start` serves the built React app and APIs. The developer Vite server handles the API routes and reads `.env.local` server-side. The prebuilt bundle is distributed separately under `release/`, so generated code does not dominate the repository's source-language statistics.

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
| Frontend | React 18, JSX, JavaScript (ES modules), Vite, CSS, Lucide React, SVG |
| Server | Node.js, Fetch API, REST/JSON |
| AI | Groq chat completions, GPT-OSS 20B (optional user-configured key) |
| Algorithms | Haversine distance, nearest-neighbor routing, preference ranking, equal-share settlement |
| Location data | Open-Meteo / GeoNames and Wikipedia GeoSearch |
| Persistence | Browser localStorage |
| Tests | Node.js test runner, 18 automated tests |

### Portfolio summary
Odyssey AI turns a destination, travel pace, interests and budget into an editable route plan. It demonstrates external data integration, structured model-output validation, comparison of route orderings, explainable cost estimates, and responsive user interfaces. It is an AI-assisted educational project, not a travel booking engine.

This repository contains the standalone redesigned studio. The originally supplied Java/Spring Boot project and its image assets are not included. All live geographic data comes from the named services. The dashboard uses original CSS artwork; do not infer production accuracy or verified real-world prices from illustrative estimates.
