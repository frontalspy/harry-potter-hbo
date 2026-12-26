# Owl Post Bingo

Unofficial fan bingo for season 1 of HBO's *Harry Potter* series
(*The Philosopher's Stone*). Not affiliated with HBO, Warner Bros. or
J.K. Rowling. Adapted from `gameawards-bingo`.

Play it: <https://frontalspy.github.io/harry-potter-hbo>

## Decks

Whole season, Premiere (episodes 1–2), Any Episode Night, Finale, and The
Discourse (online sentiment). Every deck mixes in the shared pool.

## Run it

```sh
npm ci
npm run dev
npm test && npm run check && npm run build
```

## Editing squares

Pools live in `src/features/events/data/pools/`. Share links store pool indexes,
so reordering or removing entries changes what old links show.

## Deploy

`.github/workflows/deploy.yml` publishes to GitHub Pages from `main` once the
repo is on GitHub with Pages set to "GitHub Actions".
