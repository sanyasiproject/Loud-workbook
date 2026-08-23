# The Out Loud Workbook

A twenty-four week spoken-English course for working engineers. 120 sessions, fifteen minutes each,
built around the mistakes Indian English speakers actually make at work.

Plain HTML, CSS and JavaScript. No framework, no build step, no dependencies, no backend.
All progress lives in the browser's `localStorage`, so every visitor gets their own course and
nothing is ever sent anywhere.

## What's in it

| Content | Count |
|---|---|
| Grammar patterns | 24 |
| Correction drills | 408 (17 per pattern) |
| Phrasebook situations | 34, holding 408 sentences |
| Read-aloud scripts | 30, holding 305 lines of dialogue |
| Collocation flashcards | 400 |
| Speaking prompts | 300, ordered easy to hard |
| Warm-ups | 60 |
| **Course sessions** | **120** |

## The course

Twenty-four weeks, five sessions per week, one grammar pattern per week:

| Week | Pattern | Week | Pattern |
|---|---|---|---|
| 1 | Stop adding -ing (state verbs) | 13 | -ing or to (gerunds) |
| 2 | A, an, the | 14 | Could, should, would |
| 3 | Since, for, and still true | 15 | Who did it (passive voice) |
| 4 | Prepositions that shouldn't be there | 16 | Better, best, worse |
| 5 | Who gets what (explain to / share with) | 17 | Words that get swapped |
| 6 | Finished time, finished tense | 18 | Phrasal verbs |
| 7 | Things you cannot count | 19 | Asking properly |
| 8 | Questions inside sentences | 20 | How much, how many |
| 9 | If and when | 21 | Who, which, that |
| 10 | What they said (reported speech) | 22 | Will, going to, or -ing |
| 11 | Phrases that don't travel | 23 | Under pressure (mixed) |
| 12 | Subject and verb | 24 | Sounding senior |

Each week runs the same five session types — **Learn, Drill, Apply, Shadow, Review** — and gives
one *mission*: a specific thing to do at work with real people that week.

Three things make it a course rather than a shuffle:

- **It follows sessions completed, not the calendar.** Miss a month and you resume on the exact
  session you stopped at. Nothing is ever skipped.
- **Difficulty climbs.** The speaking turn grows 90s → 2 min → 2.5 min → 3 min, and the 300 prompts
  are ordered from "describe your morning" to "summarise your entire career in ninety seconds".
- **Older patterns keep coming back.** Learn/Drill/Apply days stay on the week's own pattern;
  Shadow and Review days deliberately mix in earlier weeks. That spacing is what makes it stick.

### Pacing

Finishing a session immediately loads the next one. Do one a day, or six in an evening — it's your
call. The **streak** counter still counts distinct calendar days, so it rewards showing up daily
without ever blocking you from carrying on. **Previous session** steps back if you moved on too fast.

After session 120 the app switches to **maintenance mode**: mixed drills from every week, cycling
through the phrasebook and scripts. It does not run out — a year of maintenance produces 365
distinct sessions.

## Deploying to Vercel

Static site, no build step. `vercel.json` is already configured with clean URLs, cache headers and
a content security policy.

**From the dashboard** — push to GitHub, then *Add New → Project*, import the repo and press
Deploy. Leave every build setting empty: **Framework preset: Other**, **Build command: none**,
**Output directory: `.`**

**From the CLI**

```bash
npx vercel
```

Then, when the preview looks right:

```bash
npx vercel --prod
```

There is deliberately no `package.json` — that keeps Vercel from trying to run a build.

### After each deploy

Bump `CACHE` in `sw.js` (`out-loud-v6` → `out-loud-v7`) whenever you change any file. Otherwise
returning visitors keep getting the old version out of the offline cache.

## Running it locally

```bash
./serve.sh
```

Then open http://localhost:5173

Double-clicking `index.html` also works, but offline support and installing need a real
`http://` origin.

## Installing it on your phone

Once deployed:

- **Android / Chrome** — menu → *Add to Home screen*
- **iPhone / Safari** — share button → *Add to Home Screen*

It then opens full-screen like an app and works with no internet.

## Editing the content

Content lives in `data/`, split by type. Everything is a plain array — no schema, no build.

| File | Holds |
|---|---|
| `data/course.js` | `WEEKS` (the 24-week plan) and `WEEKDAYS` (the five session types) |
| `data/patterns.js` | The 24 grammar patterns: `{id, short, name, rule, ex}` |
| `data/drills-1..3.js` | 408 drills: `{w: wrong, r: right, y: why, t: pattern id}` |
| `data/phrases-1..2.js` | The phrasebook, grouped by situation |
| `data/scripts-1..2.js` | Dialogues; any turn labelled `YOU` is highlighted |
| `data/words-1..3.js` | Collocation flashcards: `[term, meaning, example]` |
| `data/prompts.js` | Speaking prompts — session N uses `PROMPTS[N-1]` |
| `data/warmups.js` | Two-minute openers |

Add your own as you collect them — especially drills (mistakes someone corrected you on) and
phrases (sentences you heard a colleague use). Tag a new drill with an existing pattern id and the
relevant week picks it up automatically. The filter chips and all the counts on the page are
generated from the data, so nothing else needs changing.

Two rules if you edit:

- Keep at least **8 drills per pattern tag**, or the three focus days in that week start repeating.
- Keep at least **one prompt per session** (currently 300 for 120 sessions).
- If you add a file, add it to both `index.html` and the `SHELL` list in `sw.js`.

## Files

```
index.html            markup
styles.css            design tokens and all styling; light and dark themes
app.js                course engine, rendering, routing, timer, scoring, flashcards
data/                 all content — thirteen modules, edit these
sw.js                 offline caching
manifest.webmanifest  makes it installable
vercel.json           headers, caching, CSP
assets/               icons
serve.sh              local server
```

## Notes

- The ▶ buttons in the phrasebook use the browser's built-in speech synthesis. No network call,
  no API key. They hide themselves if the browser does not support it.
- Theme follows your system setting; the **Theme** button in the sidebar overrides it.
- **Reset progress** clears the course, streak, drill scores and known words.
- In *The course*, tapping any session previews it without recording anything.
- Ten phrasebook situations aren't assigned to a week — they're there to browse when you need them
  (resigning, job hunting, salary conversations, networking, apologising, difficult conversations).
