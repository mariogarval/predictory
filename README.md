# Predictory MVP

A mobile-first live second-screen soccer prediction game for one match (Atletico Madrid vs Barcelona), powered by ESPN public unofficial endpoints or local mock simulation.

## Product focus
- Not betting, no money, no odds.
- One-tap, short-window live prediction prompts.
- Points + streak + lightweight leaderboard.

## Stack
- Next.js 14 App Router
- TypeScript
- Tailwind CSS
- Route handlers + in-memory store

## Setup
```bash
npm install
cp .env.example .env
npm run dev
```

## Modes
### Mock mode (default)
Set `USE_MOCKS=true`.
- `/api/match/[matchId]/simulate-scenario` loads predefined scenarios.
- `/api/match/[matchId]/simulate-event` injects custom events.

### ESPN live mode
Set:
- `USE_MOCKS=false`
- `TARGET_MATCH_ID=<event id>` (or use `/api/match/discover`)

Then `POST /api/match/[matchId]/tick` runs cycle:
1) fetch summary
2) normalize
3) resolve predictions
4) generate next prompt if confidence/cadence allows

## Match discovery
`GET /api/match/discover`:
- fetches Champions League scoreboard
- searches Atletico Madrid + Barcelona by team names
- returns `matchId` (event id)

Supports date-based scoreboard via ESPN client helper (`scoreboard?dates=YYYYMMDD`).

## Prediction templates (v1)
- Shot in next 2m (Yes/No)
- Next corner team (Barca/Atletico/No corner)
- Foul in next 60s (Yes/No)
- Next yellow card team (Barca/Atletico/No yellow)

## Caveats
- ESPN endpoints are unofficial and can change.
- Feed data shape can be inconsistent/missing.
- Normalizer isolates ESPN response shape so app logic remains stable.

## v2 ideas
- multi-match lobbies
- persistent users + history
- SSE push for lower-latency updates
- smarter generation with confidence decay + anti-repetition memory
- richer animations + haptics on mobile web
