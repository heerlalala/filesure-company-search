# Company Search — FileSure project

A company search page over the 600-company list supplied with the FileSure
AI Builder Internship brief. Built by Heer Shah with AI assistance (chats
submitted separately, as the brief asks).

## What it does

- **Finds companies three ways** — current name, old (former) name, and
  company number (CIN), including partial CINs.
- **Tolerates spelling mistakes** — Damerau–Levenshtein edit distance
  (transposed letters cost 1), prefix matching, subsequence matching, and a
  loose phonetic fold for common spelling variants (ph/f, v/w, z/j, doubled
  letters, dropped vowels).
- **Shows why each result matched** — a "Matched: Company name / Old name /
  Company number" badge, plus status, state and CIN on every card, so two
  similar companies can be told apart at a glance.
- **Full detail view** — every field from the dataset, plus a "Similar
  companies — check you have the right one" list for near-identical names.
- **Filters** by state and by status, with live counts; if filters hide all
  matches, the empty state says so and offers one-click filter clearing.
- **No-match guidance** — suggests checking spelling, trying the old name,
  pasting part of the CIN, or dropping "Private Limited".
- **States handled**: first visit (example searches), empty, no match,
  filtered-out, very long input (capped), keyboard (`/` focuses search),
  phone and laptop layouts, reduced motion.

## How it works

No build step, no dependencies, no backend.

- `index.html` — page, styling (FileSure purple, Geist-style type), UI logic.
- `search.js` — pure search engine (CSV parsing with column-alias mapping,
  normalisation, scoring). Runs in the browser and in Node, so it is
  unit-testable: `node test.js`.
- `companies.csv` — the dataset, loaded at runtime. Column names are mapped
  through aliases, so a differently-headed CSV still works; you can also
  drag-and-drop a replacement CSV onto the page to search another list
  (parsed locally, nothing is uploaded).

Scoring: each query word is scored against each name word (exact > prefix >
edit-distance > phonetic > subsequence); a field's score blends the average
word score with the weakest word, so one wrong word cannot hide behind the
others. Exact full-name / old-name / CIN matches always rank first.

## Run locally

```bash
python3 -m http.server 8000   # then open http://localhost:8000
node test.js                  # search-engine checks
```

## Design decisions

1. **One job on the first screen.** A CA or business owner should not need
   instructions: one search box, two filters, example chips. Everything else
   (detail, similar companies) appears only after a search.
2. **Trust through transparency.** Every card states *why* it matched and
   shows status/state/CIN immediately — the distinguishing details are never
   hidden behind a click.
3. **Forgiving, not magic.** Misspellings still find the company, but exact
   matches always outrank fuzzy ones, and the no-match state teaches the
   next step instead of dead-ending.

## With another day

- Highlight the matched letters inside each result name.
- "Did you mean…?" suggestion chip on the no-match screen.
- Shareable URLs (`?q=…&state=…`) so a search can be sent to a client.
