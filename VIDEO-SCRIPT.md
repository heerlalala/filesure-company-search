# FileSure video script (≤10 minutes, face + voice + screen)

Record with your face in a corner (Loom / phone + screen record / Zoom local
recording all work). Aim ~6–7 minutes. Speak in your own words — this is a
run-sheet, not a script to read.

## 0:00–0:40 — Intro
- "Hi, I'm Heer Shah. This is my company search page for the FileSure
  project."
- One line on the problem: "CAs, lawyers and owners often have a slightly
  wrong name — an old name, a spelling mistake, or just a CIN. The page has
  to find the right company anyway, and prove it's the right one."

## 0:40–3:30 — Demo (live page)
1. Search a company by its **current name** → point at the "Matched:
   Company name" badge, status, state, CIN on the card.
2. Search the same company by its **old name** → badge flips to "Old name".
3. Search with a **deliberate spelling mistake** (swap two letters) → still
   found, exact matches still rank above fuzzy ones.
4. Search by **partial CIN** → one exact result.
5. Use **state + status filters**; then filter everything out on purpose →
   show the "matches exist without your filters" recovery.
6. Open a company → full details + **"Similar companies — check you have
   the right one"**.
7. Search gibberish → **no-match guidance** (old name / CIN / drop
   "Private Limited").
8. Shrink the window / show on phone width briefly.

## 3:30–5:00 — One design decision
- "One job on the first screen": one search box, two filters, examples —
  no instructions needed. And every card shows *why* it matched plus the
  distinguishing details immediately, because picking the wrong of two
  similar companies is the real risk for a CA.
- Mention FileSure purple + clean type so it could sit on filesure.in.

## 5:00–6:30 — What was hard / what changed
- Ranking: first version let a company whose *current* name matched the
  words outrank the company whose *old* name matched exactly. Fixed by
  giving exact full-field matches priority and blending average + weakest
  word score so one wrong word can't hide.
- Spelling variants: added transposition-aware edit distance and a phonetic
  fold (ph/f, v/w) after testing misspellings.
- Be honest that AI wrote code with you and you tested/steered it — the
  brief expects AI use; show one test (`node test.js`) if time allows.

## 6:30–7:15 — With another day
- Highlight matched letters, "Did you mean…?" chip, shareable search URLs.

## Close (15 seconds)
- "Live link and GitHub repo are in the submission. Thank you."
