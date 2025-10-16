# Omnishelf

Omnishelf consolidates your media activity across many services into a single, privacy-first view. Instead of storing your watchlists, listening history, or reading logs itself, Omnishelf connects to your existing accounts (IMDb, Letterboxd, Spotify, Goodreads, Steam, and more) to build a holistic profile of what you consume — movies, TV, anime, manga, books, audiobooks, music & albums, games, and more.

This unified profile can be used to:

- Generate personalized recommendations that pull from multiple platforms.
- Produce cross-service recaps and timelines (monthly, yearly, or custom ranges).
- Surface trends (most-watched directors, favorite authors, listening streaks).
- Create sharable summaries and exportable overviews without duplicating your data.

## Key ideas / contract

- Inputs: OAuth or API credentials (read-only) from connected services (IMDb, Letterboxd, Spotify, Goodreads, Steam, etc.). Optionally, user-provided account mappings for platforms that don't share a single identifier.
- Outputs: Aggregated profile, recommendations, insights, and exports (CSV/JSON) shown in-app or downloadable.
- Error modes: Missing/expired tokens, rate limits from third-party APIs, partial data coverage across services.
- Success criteria: Correctly link items from multiple services (e.g. same movie across IMDb and Letterboxd), show meaningful cross-service recommendations, and never store raw third-party data without user consent.

## Features

- Connect multiple accounts via OAuth or API keys.
- Aggregate consumption across categories: movies, TV, anime, manga, books, audiobooks, music & albums, games.
- Cross-platform linking and de-duplication (where possible).
- Smart recommendations that use combined behaviour signals.
- Time-based recaps (monthly / yearly) and trend visualizations.
- Export data summary (CSV / JSON) and sharable reports.
- Privacy-first: data is only pulled from your accounts and will not be stored unless explicitly opted-in.

## Supported Integrations (examples)

- IMDb (ratings, watch history)
- Letterboxd (ratings, diaries, lists)
- Spotify (listening history, playlists)
- Goodreads (bookshelves, ratings)
- Steam (game library, playtime)
- AniList / MyAnimeList (anime/manga tracking)
- Other platforms: Apple Music, Last.fm, Plex, Trakt, Kobo, Audible — via API or user-provided exports

Note: Platform availability depends on API access and user permissions. Integrations can be extended via adapters.

## Architecture overview

Omnishelf is designed as a modular aggregator with the following high-level components:

- Connectors / Adapters: Small, isolated modules that fetch normalized data from each platform. Each adapter is responsible for auth, pagination, rate-limit handling, and mapping platform-specific fields to internal types.
- Normalizer: Deduplicates and links items across providers (title matching, external IDs like IMDb/ASIN/Spotify/Goodreads where available).
- Profile Store (optional): A lightweight store for derived summaries, caches, and user preferences. By default, Omnishelf can operate without persistent storage — fetching on-demand and showing results client-side.
- Recommendation Engine: Combines cross-platform signals to produce suggestions. Can be rule-based or ML-powered (plugins supported).
- UI / API: The frontend or API layer that displays aggregated views, recaps, and exports.

A recommended implementation approach is to keep connectors stateless and cache normalized results with short TTLs to reduce API calls.

## Privacy & Data handling

Omnishelf is built with privacy in mind:

- The app does not store your third-party service credentials in plaintext. Use recommended secure storage (server-side encrypted vaults or browser session storage for single-user deployments).
- By default, Omnishelf does not persist raw fetched data. It can cache derived summaries and indices for speed, but storing identifiable data should be an explicit opt-in.
- You can delete any cached or stored data at any time via the settings / account page.
- If you self-host, you control where data lives and how long it's kept.

## Quickstart — Developer setup

These are general steps; adjust according to the repo's language and structure.

1. Clone the repo

   git clone <repo-url>
   cd omnishelf

2. Install dependencies

   - For Node.js: npm install or yarn
   - For Python: python -m venv .venv; source .venv/bin/activate; pip install -r requirements.txt

3. Create developer credentials

   - Register apps at third-party providers (Spotify, Goodreads, etc.) and get client IDs/secrets.
   - Create a `.env` (or equivalent) from `.env.example` and paste keys there.

4. Run locally

   - For the Expo React Native app included in this repo (skeleton):

     ```bash
     # install dependencies
     npm install

     # start the Expo dev tools
     npm start

     # open on Android emulator
     npm run android

     # open on iOS simulator (macOS)
     npm run ios
     ```

   - Backend: npm start or python ./app.py (check project-specific start command)
   - Frontend (web/other): npm run dev or similar

5. Connect accounts via the UI and validate that adapters fetch and show normalized items.

## Usage

- Connect your accounts in Settings -> Integrations.
- Wait for initial sync — progress and status will be shown per integration.
- Browse the unified timeline, insights, and recommendation feed.
- Export or share a recap from the recap page.

## Extending Omnishelf — Writing an adapter

- Create an adapter module that implements the adapter interface (auth, fetch, normalize, error handling).
- Add tests that mock provider endpoints and cover pagination and rate-limiting edge cases.
- Ensure normalized item schema: { id, type, title, externalIds: { imdb, goodreads, spotify }, metadata: { year, authors, duration, platform } }

## Edge cases & considerations

- Partial data: Users may have accounts on some but not all platforms. Recommendations should degrade gracefully.
- Different identifiers: The same media might have different titles or missing external IDs. Use fuzzy matching and external metadata services where possible.
- Rate limiting: Backoff and retry for connectors; cache frequently-requested endpoints.
- Privacy: Provide UI for data removal and clear guidance on what is cached vs stored.

## Testing

- Unit tests for adapters and normalizer.
- Integration tests with mocked third-party APIs.
- Simple end-to-end (E2E) flow: connect a fake/test account, fetch sample data, render a recap.

## Contribution

Contributions welcome. Please:

1. Open an issue to discuss large changes.
2. Fork the repo and create a topic branch.
3. Add tests for new behavior and keep changes minimal.
4. Submit a pull request and reference related issues.

Follow the project's code style and run linters/tests before opening a PR.

## License

Choose an appropriate license for the project (MIT, Apache-2.0, GPL). Add a `LICENSE` file to the repo.

## A short note for users

Omnishelf aims to give you perspective on your media life without becoming another walled garden. It connects the dots between services you already use and gives you insights while keeping your privacy first.

---

If you'd like, I can:

- Tailor the README to a specific tech stack (Node.js + Next.js, Python + FastAPI, etc.).
- Generate a `.env.example` and minimal adapter template for one provider (e.g., Spotify) to get started.

Tell me which of these you'd like next.